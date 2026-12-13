-- Pijarumi school features only. Run once through the migration workflow.
create schema if not exists pijarumi_private;
revoke all on schema pijarumi_private from public, anon;
grant usage on schema pijarumi_private to authenticated;
alter default privileges in schema pijarumi_private revoke execute on functions from public;
create table public.pijarumi_admins(user_id uuid primary key references auth.users(id) on delete cascade,created_at timestamptz not null default now());
create table public.pijarumi_classes(id uuid primary key default gen_random_uuid(),teacher_id uuid not null default auth.uid() references auth.users(id),title text not null check(char_length(btrim(title)) between 1 and 80 and title !~ '[<>]'),join_code text not null unique default upper(substr(replace(gen_random_uuid()::text,'-',''),1,12)),archived boolean not null default false,created_at timestamptz not null default now());
create index pijarumi_classes_teacher_idx on public.pijarumi_classes(teacher_id);
create table public.pijarumi_members(class_id uuid not null references public.pijarumi_classes(id) on delete cascade,user_id uuid not null references auth.users(id) on delete cascade,display_name text not null check(char_length(btrim(display_name)) between 1 and 60 and display_name !~ '[<>]'),joined_at timestamptz not null default now(),primary key(class_id,user_id));
create index pijarumi_members_user_idx on public.pijarumi_members(user_id,class_id);
create function pijarumi_private.is_admin() returns boolean language sql stable security invoker set search_path='' as $$select auth.uid() is not null and exists(select 1 from public.pijarumi_admins where user_id=auth.uid())$$;
create function pijarumi_private.owns_class(p_id uuid) returns boolean language sql stable security definer set search_path='' as $$select auth.uid() is not null and pijarumi_private.is_admin() and exists(select 1 from public.pijarumi_classes where id=p_id and teacher_id=auth.uid())$$;
create function pijarumi_private.is_member(p_id uuid) returns boolean language sql stable security definer set search_path='' as $$select auth.uid() is not null and exists(select 1 from public.pijarumi_members where class_id=p_id and user_id=auth.uid())$$;
create function pijarumi_private.can_view_student(p_user uuid) returns boolean language sql stable security definer set search_path='' as $$select auth.uid() is not null and pijarumi_private.is_admin() and exists(select 1 from public.pijarumi_members m join public.pijarumi_classes c on c.id=m.class_id where m.user_id=p_user and c.teacher_id=auth.uid())$$;
alter table public.pijarumi_admins enable row level security;
alter table public.pijarumi_classes enable row level security;
alter table public.pijarumi_members enable row level security;
revoke all on public.pijarumi_admins,public.pijarumi_classes,public.pijarumi_members from anon,authenticated;
grant select on public.pijarumi_admins,public.pijarumi_classes,public.pijarumi_members to authenticated;
grant insert(title) on public.pijarumi_classes to authenticated;
grant update(title,archived) on public.pijarumi_classes to authenticated;
grant delete on public.pijarumi_members to authenticated;
create policy "Pijarumi read own administrator status" on public.pijarumi_admins for select to authenticated using(user_id=(select auth.uid()));
create policy "Pijarumi read joined or owned classes" on public.pijarumi_classes for select to authenticated using((teacher_id=(select auth.uid()) and (select pijarumi_private.is_admin())) or pijarumi_private.is_member(id));
create policy "Pijarumi admins create own classes" on public.pijarumi_classes for insert to authenticated with check(teacher_id=(select auth.uid()) and (select pijarumi_private.is_admin()));
create policy "Pijarumi teachers edit own classes" on public.pijarumi_classes for update to authenticated using(pijarumi_private.owns_class(id)) with check(teacher_id=(select auth.uid()) and (select pijarumi_private.is_admin()));
create policy "Pijarumi members or teacher read membership" on public.pijarumi_members for select to authenticated using(user_id=(select auth.uid()) or pijarumi_private.owns_class(class_id));
create policy "Pijarumi learners leave own class" on public.pijarumi_members for delete to authenticated using(user_id=(select auth.uid()));
create policy "Pijarumi teachers read consenting learners" on public.pijarumi_events for select to authenticated using(pijarumi_private.can_view_student(user_id));
create function pijarumi_private.join_class(p_code text,p_name text) returns uuid language plpgsql security definer set search_path='' as $$declare v_class uuid;begin
 if auth.uid() is null then raise exception 'Masuk akun dulu.' using errcode='42501';end if;
 if p_name is null or char_length(btrim(p_name)) not between 1 and 60 or p_name ~ '[<>]' or p_code is null or upper(btrim(p_code)) !~ '^[0-9A-F]{12}$' then raise exception 'Kode kelas atau nama belum sesuai.' using errcode='22023';end if;
 select id into v_class from public.pijarumi_classes where join_code=upper(btrim(p_code)) and not archived for update;
 if not found then raise exception 'Kode tidak ditemukan atau kelas sudah ditutup.' using errcode='22023';end if;
 insert into public.pijarumi_members(class_id,user_id,display_name) values(v_class,auth.uid(),btrim(p_name)) on conflict(class_id,user_id) do update set display_name=excluded.display_name;
 return v_class;end$$;
create function public.pijarumi_join_class(p_code text,p_name text) returns uuid language sql security invoker set search_path='' as $$select pijarumi_private.join_class(p_code,p_name)$$;
create function pijarumi_private.valid_text(v jsonb,n integer) returns boolean language sql immutable security invoker set search_path='' as $$select coalesce(jsonb_typeof(v)='string' and char_length(btrim(v#>>'{}')) between 1 and n and (v#>>'{}') !~ '[<>]',false)$$;
create function pijarumi_private.valid_content(k text,content_key text,p jsonb) returns boolean language plpgsql immutable security invoker set search_path='' as $$declare x jsonb;e jsonb;begin
 if p is null or jsonb_typeof(p)<>'object' or octet_length(p::text)>50000 or p::text ~ '[<>]' or not pijarumi_private.valid_text(p->'title',80) then return false;end if;
 if k='book' and content_key=any(array['greetings','introductions','colors','numbers','food','pronouns','to-be','articles']) then
  if jsonb_typeof(p->'pages') is distinct from 'array' or jsonb_array_length(p->'pages')<>3 then return false;end if;
  for x in select value from jsonb_array_elements(p->'pages') loop
   if not pijarumi_private.valid_text(x->'title',100) or not pijarumi_private.valid_text(x->'text',4000) or not pijarumi_private.valid_text(x->'tip',2000) or jsonb_typeof(x->'examples') is distinct from 'array' then return false;end if;
   if jsonb_array_length(x->'examples') not between 3 and 8 then return false;end if;
   for e in select value from jsonb_array_elements(x->'examples') loop
    if jsonb_typeof(e) is distinct from 'array' or jsonb_array_length(e)<>2 or not pijarumi_private.valid_text(e->0,250) or not pijarumi_private.valid_text(e->1,250) then return false;end if;
   end loop;
  end loop;return true;
 elsif k='lesson' and content_key ~ '^[0-4]$' then
  if not pijarumi_private.valid_text(p->'subtitle',120) or jsonb_typeof(p->'questions') is distinct from 'array' or jsonb_array_length(p->'questions')<>5 then return false;end if;
  for x in select value from jsonb_array_elements(p->'questions') loop
   if not pijarumi_private.valid_text(x->'word',200) or not pijarumi_private.valid_text(x->'meaning',200) or jsonb_typeof(x->'options') is distinct from 'array' or jsonb_array_length(x->'options')<>4 or not (x->'options' ? (x->>'meaning')) then return false;end if;
   if (select count(distinct value) from jsonb_array_elements_text(x->'options'))<>4 then return false;end if;
   for e in select value from jsonb_array_elements(x->'options') loop if not pijarumi_private.valid_text(e,200) then return false;end if;end loop;
  end loop;return true;
 end if;return false;end$$;
create table public.pijarumi_content(kind text not null,content_key text not null,payload jsonb not null,revision integer not null default 1 check(revision>0),updated_at timestamptz not null default now(),updated_by uuid not null references auth.users(id),primary key(kind,content_key),constraint pijarumi_content_valid check(pijarumi_private.valid_content(kind,content_key,payload)));
alter table public.pijarumi_content enable row level security;
revoke all on public.pijarumi_content from anon,authenticated;
grant select on public.pijarumi_content to authenticated;
create policy "Pijarumi learners read published content" on public.pijarumi_content for select to authenticated using(true);
create function pijarumi_private.publish_content(p_kind text,p_key text,p_payload jsonb,p_revision integer) returns integer language plpgsql security definer set search_path='' as $$declare v_revision integer;begin
 if auth.uid() is null or not pijarumi_private.is_admin() then raise exception 'Hanya admin Pijarumi yang dapat menerbitkan materi.' using errcode='42501';end if;
 if not pijarumi_private.valid_content(p_kind,p_key,p_payload) or p_revision is null or p_revision<0 then raise exception 'Isi materi belum sesuai format.' using errcode='22023';end if;
 if p_revision=0 then insert into public.pijarumi_content(kind,content_key,payload,updated_by) values(p_kind,p_key,p_payload,auth.uid()) on conflict do nothing returning revision into v_revision;
 else update public.pijarumi_content set payload=p_payload,revision=revision+1,updated_at=clock_timestamp(),updated_by=auth.uid() where kind=p_kind and content_key=p_key and revision=p_revision returning revision into v_revision;end if;
 if v_revision is null then raise exception 'Materi sudah diubah. Muat ulang sebelum menyimpan.' using errcode='40001';end if;return v_revision;end$$;
create function public.pijarumi_publish_content(p_kind text,p_key text,p_payload jsonb,p_revision integer) returns integer language sql security invoker set search_path='' as $$select pijarumi_private.publish_content(p_kind,p_key,p_payload,p_revision)$$;
revoke all on all functions in schema pijarumi_private from public,anon;
grant execute on all functions in schema pijarumi_private to authenticated;
revoke all on function public.pijarumi_join_class(text,text),public.pijarumi_publish_content(text,text,jsonb,integer) from public,anon;
grant execute on function public.pijarumi_join_class(text,text),public.pijarumi_publish_content(text,text,jsonb,integer) to authenticated;
comment on table public.pijarumi_members is 'Joining shares Pijarumi lesson history with the owning teacher until the learner leaves. No Auth emails are exposed.';
notify pgrst,'reload schema';

(() => {
  'use strict';
  const dialog=document.querySelector('#auth-dialog');
  const content=document.querySelector('#auth-content');
  const welcomeDialog=document.querySelector('#welcome-dialog');
  let welcomeTimer;
  function closeWelcome(){clearTimeout(welcomeTimer);if(welcomeDialog.open)welcomeDialog.close();}
  function showWelcome(){
    closeWelcome();welcomeDialog.showModal();
    welcomeTimer=setTimeout(closeWelcome,3200);
  }
  document.querySelector('#welcome-continue').addEventListener('click',closeWelcome);
  welcomeDialog.addEventListener('close',()=>clearTimeout(welcomeTimer));
  const config=window.PIJARUMI_CONFIG||{};
  const emailRedirectTo=new URL('./',location.href).href;
  let client=null,user=null,mode='login',busy=false,importGuest=false;
  let signupInProgress=false,verificationEmail='',resendAfter=0,verificationTimer;
  const pendingKey='pijarumi-pending-verification-v1';
  const entryKey='pijarumi-entry-role-v1',googleIntentKey='pijarumi-google-intent-v1';
  let entryRole='student';
  try{if(sessionStorage.getItem(entryKey)==='teacher')entryRole='teacher';}catch{}
  // This is a navigation preference. Only pijarumi_admins grants teacher access.
  function chooseEntry(role){entryRole=role==='teacher'?'teacher':'student';try{sessionStorage.setItem(entryKey,entryRole);}catch{}}
  function clearGoogleIntent(){try{sessionStorage.removeItem(googleIntentKey);}catch{}}
  function consumeGoogleIntent(next){
    let saved;try{saved=JSON.parse(sessionStorage.getItem(googleIntentKey)||'null');}catch{}
    if(!saved)return false;
    clearGoogleIntent();
    const age=Date.now()-saved.createdAt;
    if(!next?.email_confirmed_at||!Array.isArray(next.app_metadata?.providers)||!next.app_metadata.providers.includes('google')||!Number.isFinite(age)||age<0||age>600000)return false;
    chooseEntry(saved.role);return saved.carryGuest===true;
  }
  let syncRunning=false,syncAgain=false,accountGeneration=0;
  const resetCooldowns=new Map();
  let status='Progres disimpan di perangkat ini.';
  if(/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(config.supabaseUrl||'')&&config.supabasePublishableKey){
    try{client=window.PijarumiSupabase?.createClient(config.supabaseUrl,config.supabasePublishableKey)||null;}catch{/* Keep the login gate usable if initialization fails. */}
  }
  const escape=text=>String(text).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function updateAccess(){
    const gated=!user||mode==='recovery';
    const wasGated=document.body.classList.contains('auth-gated');
    document.body.classList.toggle('auth-gated',gated);
    document.querySelector('.sidebar').inert=gated;
    document.querySelector('main').inert=gated;
    if(gated){if(!dialog.open)dialog.showModal();}
    else if(wasGated&&dialog.open)dialog.close();
  }
  function message(text,error=false){const el=document.querySelector('#auth-message');if(el){el.textContent=text;el.classList.toggle('error',error);if(error&&text)el.scrollIntoView?.({block:'nearest',behavior:'instant'});}}
  function updateProfile(){
    document.querySelector('#profile-name').textContent=user?'Teman belajar Lumi':'Penjelajah baru';
    document.querySelector('#profile-status').textContent=user?'Akun terhubung':'Mode tamu · Masuk akun';
    document.querySelector('.avatar').textContent=user?(user.email||'A').slice(0,1).toUpperCase():'K';
    const sync=document.querySelector('#sync-status');if(sync)sync.textContent=status;
  }
  function setStatus(text){status=text;updateProfile();}

  function clearPendingVerification(){try{sessionStorage.removeItem(pendingKey);}catch{}}
  function rememberVerification(){try{sessionStorage.setItem(pendingKey,JSON.stringify({email:verificationEmail,createdAt:Date.now(),resendAfter}));}catch{}}
  try{
    const pending=JSON.parse(sessionStorage.getItem(pendingKey)||'null');
    if(pending&&typeof pending.email==='string'&&pending.email.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pending.email)&&Number.isFinite(pending.createdAt)&&Date.now()-pending.createdAt>=0&&Date.now()-pending.createdAt<1800000){verificationEmail=pending.email;resendAfter=Number.isFinite(pending.resendAfter)?Math.min(pending.resendAfter,Date.now()+60000):0;mode='verify';}
    else clearPendingVerification();
  }catch{/* Storage is optional and never provides authentication. */}
  function verificationCooldown(){
    clearTimeout(verificationTimer);if(mode!=='verify'||user)return;
    const button=document.querySelector('#resend-verification');if(!button)return;
    const seconds=Math.max(0,Math.ceil((resendAfter-Date.now())/1000));button.disabled=busy||seconds>0;
    button.textContent=seconds?'Kirim ulang dalam '+seconds+' detik':'Kirim ulang email verifikasi';
    const hint=document.querySelector('#verification-cooldown');if(hint)hint.textContent=seconds?'Tunggu hitung mundur selesai sebelum meminta tautan baru.':'Belum menerima? Kamu bisa meminta satu tautan baru.';
    if(seconds>0){verificationTimer=setTimeout(verificationCooldown,1000);verificationTimer?.unref?.();}
  }
  function renderAuth(){
    clearTimeout(verificationTimer);
    content.setAttribute('data-auth-mode',mode);
    content.setAttribute('data-auth-entry-role',entryRole);
    if(mode==='verify'&&!user){

      content.innerHTML=`<div class="verify-illustration" aria-hidden="true"><svg viewBox="0 0 160 120"><rect x="25" y="34" width="110" height="73" rx="17" fill="#e9ddf5"/><path d="m30 42 50 37 50-37" fill="none" stroke="#b59bce" stroke-width="4" stroke-linecap="round"/><circle cx="119" cy="28" r="24" fill="#dceac8"/><path d="M109 28h20m-7-7 7 7-7 7" fill="none" stroke="#6d8a4e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="auth-stepper" aria-label="Langkah 2 dari 3: Verifikasi email"><span class="done">1 Akun</span><span class="current" aria-current="step">2 Verifikasi</span><span>3 Belajar</span></div><h2 id="auth-title" tabindex="-1" autofocus>Verifikasi emailmu dulu.</h2><p class="verify-lead">Verifikasi memakai tautan di email, bukan kode angka.</p><div class="verify-destination"><span>Alamat email yang kamu daftarkan</span><strong>${escape(verificationEmail)}</strong></div><a class="primary full-width gmail-link" href="https://mail.google.com/" target="_blank" rel="noopener noreferrer">Buka Gmail <span aria-hidden="true">↗</span></a><ol class="verify-steps"><li><span class="verify-step-number" aria-hidden="true">1</span><strong>Buka Gmail yang sesuai</strong><span>Pastikan akun Gmail sesuai alamat di atas. Cari <b>Pijarumi</b> di Semua Email, Spam, dan Promosi.</span></li><li><span class="verify-step-number" aria-hidden="true">2</span><strong>Tekan tautan verifikasi</strong><span>Periksa juga folder Spam dan Promosi jika belum terlihat.</span></li><li><span class="verify-step-number" aria-hidden="true">3</span><strong>Kembali dan masuk</strong><span>Gunakan alamat email serta kata sandi yang baru kamu buat.</span></li></ol><p class="verify-delivery-note">Tautan dikirim jika alamat ini berhasil didaftarkan dan masih menunggu verifikasi. Jika akunmu sudah aktif, langsung masuk atau gunakan lupa kata sandi.</p><div id="auth-message" class="auth-message" role="status" aria-live="polite"></div><button class="secondary full-width" id="verification-login">Sudah verifikasi? Masuk</button><div class="verify-resend"><button class="text-button" id="resend-verification">Kirim ulang email verifikasi</button><p id="verification-cooldown"></p></div><p class="auth-note"><button class="text-button" id="verification-forgot-password">Sudah punya akun? Pulihkan kata sandi</button></p><p class="auth-note"><button class="text-button" id="change-email">Perbaiki alamat email</button></p>`;
      document.querySelector('#verification-login').addEventListener('click',()=>{if(busy)return;clearPendingVerification();mode='login';renderAuth();document.querySelector('#auth-email').value=verificationEmail;});
      document.querySelector('#change-email').addEventListener('click',()=>{if(busy)return;clearPendingVerification();mode='signup';renderAuth();document.querySelector('#auth-email').value=verificationEmail;});
      document.querySelector('#resend-verification').addEventListener('click',resendVerification);
      document.querySelector('#verification-forgot-password').addEventListener('click',()=>{if(busy)return;clearPendingVerification();mode='reset';renderAuth();document.querySelector('#auth-email').value=verificationEmail;});
      verificationCooldown();document.querySelector('#auth-title').focus?.();return;
    }
    if(user&&mode!=='recovery'){
      content.innerHTML=`<div class="account-panel"><span class="account-avatar">${escape((user.email||'A').slice(0,1).toUpperCase())}</span><h2 id="auth-title">Pijarmu punya rumah.</h2><p>${escape(user.email||'Akun Pijarumi')}</p><p class="sync-status" id="sync-status">${escape(status)}</p><p class="account-entry">Mode ${entryRole==='teacher'?'Guru':'Siswa'}</p><div class="account-actions"><button class="primary full-width" id="open-entry-space">${entryRole==='teacher'?'Buka ruang guru':'Lanjut belajar'}</button><button class="secondary full-width" id="switch-entry-space">${entryRole==='teacher'?'Belajar sebagai siswa':'Masuk ruang guru'}</button><button class="secondary full-width" id="sync-now">Sinkronkan</button><button class="secondary full-width" id="logout-button">Keluar akun</button></div><p class="auth-footer">Progres akun tersimpan terpisah dari progres tamu. Login di perangkat lain untuk melanjutkan.</p></div>`;
      function openEntry(){dialog.close();location.hash=entryRole==='teacher'?'admin':'belajar';window.dispatchEvent?.(new CustomEvent('pijarumi:auth'));}
      document.querySelector('#open-entry-space').addEventListener('click',openEntry);
      document.querySelector('#switch-entry-space').addEventListener('click',()=>{if(busy)return;chooseEntry(entryRole==='teacher'?'student':'teacher');openEntry();});
      document.querySelector('#sync-now').addEventListener('click',()=>sync());
      document.querySelector('#logout-button').addEventListener('click',logout);return;
    }
    const signup=mode==='signup',reset=mode==='reset',recovery=mode==='recovery';
    const entryOptions=!reset&&!recovery?`<div class="auth-entry-options" role="group" aria-label="Masuk sebagai"><button type="button" id="auth-student" aria-pressed="${entryRole==='student'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6c2 0 2 2 2 2s0-2 2-2h6v15h-6c-2 0-2 1-2 1s0-1-2-1H4zM12 6v14"/></svg>Siswa</button><button type="button" id="auth-teacher" aria-pressed="${entryRole==='teacher'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h12v12h-9M14 8h3M14 11h3M3 20v-5c0-3 7-3 7 0v5M9 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z"/></svg>Guru</button></div>${entryRole==='teacher'?'<div class="teacher-entry-note">Kelola kelas, progres murid, dan materi. Akses guru harus diaktifkan pengelola.</div>':''}<button type="button" class="google-signin full-width" id="google-signin"><span class="google-letter" aria-hidden="true">G</span>Masuk dengan Google</button><div class="auth-email-divider"><span>atau dengan email</span></div>`:'';
    content.innerHTML=`<span class="dialog-symbol"><svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true"><use href="#pijarumi-mark"/></svg></span><div class="eyebrow">${signup?'MULAI PETUALANGANMU':'SELAMAT DATANG'}</div>${signup?'<div class="auth-stepper" aria-label="Langkah 1 dari 3: Buat akun"><span class="current" aria-current="step">1 Akun</span><span>2 Verifikasi</span><span>3 Belajar</span></div>':''}<h2 id="auth-title">${signup?'Belajar dimulai di sini.':reset?'Lupa kata sandi?':recovery?'Buat kata sandi baru.':'Masuk ke Pijarumi'}</h2><p>${signup?'Daftar dengan email aktif. Kami kirim tautan verifikasi sebelum kamu bisa masuk.':reset?'Kami kirim tautan untuk membuat kata sandi baru.':recovery?'Pilih kata sandi baru untuk akunmu.':(entryRole==='teacher'?'Masuk untuk menyiapkan kelasmu.':'Lanjut belajar dan simpan progresmu.')}</p>${entryOptions}<form id="auth-form">${recovery?'':`<label class="field" for="auth-email">${signup?'Email untuk verifikasi':'Email'}</label><input id="auth-email" type="email" name="email" placeholder="nama@gmail.com" autocomplete="email" autocapitalize="none" spellcheck="false" required maxlength="254">`}${reset?'':`<label class="field" for="auth-password">${recovery?'Kata sandi baru':'Kata sandi'}</label><div class="password-field"><input id="auth-password" type="password" name="password" placeholder="${signup||recovery?'Minimal 8 karakter':'Kata sandimu'}" autocomplete="${signup||recovery?'new-password':'current-password'}" minlength="${signup||recovery?'8':'1'}" required maxlength="128"><button type="button" id="toggle-password" aria-label="Tampilkan kata sandi">Lihat</button></div>`}${!reset&&!recovery?'<label class="checkbox-label"><input type="checkbox" id="import-guest">Bawa progres tamu di perangkat ini ke akun saya.</label>':''}<div id="auth-message" class="auth-message" role="status" aria-live="polite"></div><button class="primary full-width" type="submit" id="auth-submit">${signup?'Daftar & kirim verifikasi':reset?'Kirim tautan pemulihan':recovery?'Simpan kata sandi':'Masuk'}</button></form><p class="auth-note">${signup?'Sudah punya akun? <button class="text-button" id="switch-auth">Masuk</button>':reset||recovery?'<button class="text-button" id="switch-auth">Kembali masuk</button>':'Belum punya akun? <button class="text-button" id="switch-auth">Daftar gratis</button>'}</p>${!signup&&!reset&&!recovery?'<button class="text-button forgot-password" id="forgot-password">Lupa kata sandi?</button>':''}<p class="auth-privacy">${signup?'Gmail dan email aktif lainnya bisa digunakan. Jangan bagikan kata sandi atau tautan verifikasimu.':'Materi, cerita, dan teman belajar menunggumu di dalam.'}</p>`;
    if(!client){const google=document.querySelector('#google-signin');if(google)google.disabled=true;message('Layanan login belum tersedia. Periksa koneksi, lalu muat ulang halaman.');document.querySelector('#auth-submit').disabled=true;}
    for(const [selector,role] of [['#auth-student','student'],['#auth-teacher','teacher']])document.querySelector(selector)?.addEventListener('click',()=>{
      if(busy||entryRole===role)return;
      const email=document.querySelector('#auth-email')?.value||'';
      chooseEntry(role);renderAuth();const field=document.querySelector('#auth-email');if(field)field.value=email;
    });
    document.querySelector('#google-signin')?.addEventListener('click',googleSignIn);
    document.querySelector('#auth-form').addEventListener('submit',submit);
    document.querySelector('#switch-auth').addEventListener('click',()=>{if(busy)return;mode=signup||reset||recovery?'login':'signup';updateAccess();renderAuth();});
    document.querySelector('#forgot-password')?.addEventListener('click',()=>{if(busy)return;mode='reset';renderAuth();});
    document.querySelector('#toggle-password')?.addEventListener('click',()=>{
      const input=document.querySelector('#auth-password'),button=document.querySelector('#toggle-password');
      const show=input.type==='password';input.type=show?'text':'password';button.textContent=show?'Sembunyi':'Lihat';button.setAttribute('aria-label',show?'Sembunyikan kata sandi':'Tampilkan kata sandi');
    });
  }
  async function googleSignIn(){
    if(!client||busy)return;
    if(!navigator.onLine){message('Sambungkan internet untuk masuk dengan Google.',true);return;}
    clearGoogleIntent();busy=true;const button=document.querySelector('#google-signin'),submit=document.querySelector('#auth-submit');
    button.disabled=true;button.textContent='Menghubungkan Google…';submit.disabled=true;message('');
    try{
      const response=await fetch(config.supabaseUrl+'/auth/v1/settings',{headers:{apikey:config.supabasePublishableKey},cache:'no-store',signal:typeof AbortSignal!=='undefined'&&AbortSignal.timeout?AbortSignal.timeout(8000):undefined});
      if(!response.ok)throw new Error('Provider settings unavailable');
      const settings=await response.json();
      if(settings.external?.google!==true){message('Masuk Google belum diaktifkan. Gunakan email dan kata sandi dulu.',true);return;}
      const carryGuest=Boolean(document.querySelector('#import-guest')?.checked);
      try{sessionStorage.setItem(googleIntentKey,JSON.stringify({role:entryRole,carryGuest,createdAt:Date.now()}));}catch{}
      const password=document.querySelector('#auth-password');if(password)password.value='';
      const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:emailRedirectTo,scopes:'openid email profile',queryParams:{prompt:'select_account'}}});
      if(error)throw error;
    }catch(error){clearGoogleIntent();message(friendlyError(error),true);}
    finally{busy=false;button.disabled=!client;button.innerHTML='<span class="google-letter" aria-hidden="true">G</span>Masuk dengan Google';submit.disabled=!client;}
  }
  function friendlyError(error){
    if(['provider_disabled','provider_not_enabled'].includes(error?.code))return 'Masuk Google belum diaktifkan. Gunakan email dan kata sandi dulu.';
    if(error?.code==='over_email_send_rate_limit')return 'Batas pengiriman email sementara tercapai. Tunggu beberapa menit sebelum kirim ulang; jangan daftar berulang kali.';
    if(error?.code==='email_address_invalid')return 'Alamat email belum valid. Periksa ejaan dan gunakan alamat lengkap, misalnya nama@gmail.com.';
    if(error?.code==='email_address_not_authorized')return 'Layanan email belum mengizinkan pengiriman ke alamat ini. Hubungi pengelola Pijarumi; pendaftaran belum berhasil.';
    if(error?.code==='signup_disabled')return 'Pendaftaran sedang tidak tersedia. Coba lagi nanti atau hubungi pengelola Pijarumi.';
    if(error?.status>=500)return 'Layanan akun gagal memproses permintaan. Email belum dapat dipastikan terkirim. Coba lagi beberapa menit lagi; jika berulang, hubungi pengelola Pijarumi.';
    if(error?.status===429)return 'Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.';
    if(error?.code==='email_not_confirmed')return 'Verifikasi emailmu dulu lewat tautan di kotak masuk.';
    if(error?.code==='invalid_credentials')return 'Email atau kata sandi belum sesuai. Coba periksa lagi.';
    if(error?.code==='weak_password')return 'Kata sandi terlalu mudah ditebak. Pilih minimal 8 karakter yang lebih kuat.';
    if(error?.code==='user_already_exists')return 'Email sudah terdaftar. Coba masuk atau pulihkan kata sandimu.';
    return navigator.onLine?'Belum berhasil terhubung. Coba lagi sebentar.':'Kamu sedang offline. Login membutuhkan koneksi internet.';
  }
  function showExistingSignup(email){
    clearPendingVerification();clearTimeout(verificationTimer);mode='login';renderAuth();
    document.querySelector('#auth-email').value=email;
    document.querySelector('#auth-password').value='';
    message('Pendaftaran ini tidak membuat akun baru. Coba masuk dengan email ini, atau pilih Lupa kata sandi. Jika belum pernah mendaftar, periksa kembali alamat emailmu.');
  }
  async function resendVerification(){
    if(!client||busy||!verificationEmail)return;
    if(Date.now()<resendAfter){message('Tunggu sebentar sebelum meminta email lagi. Periksa juga folder Spam.');return;}
    if(!navigator.onLine){message('Sambungkan internet untuk mengirim ulang email verifikasi.',true);return;}
    busy=true;const button=document.querySelector('#resend-verification');button.disabled=true;
    try{
      const {error}=await client.auth.resend({type:'signup',email:verificationEmail,options:{emailRedirectTo:emailRedirectTo}});if(error)throw error;
      resendAfter=Date.now()+60000;rememberVerification();message('Jika akun menunggu verifikasi, email akan dikirim ulang. Periksa Gmail dan folder Spam.');
    }catch(error){if(error?.status===429||error?.code==='over_email_send_rate_limit'){resendAfter=Date.now()+60000;rememberVerification();}message(friendlyError(error),true);}finally{busy=false;verificationCooldown();}
  }
  async function submit(event){
    event.preventDefault();if(!client||busy)return;
    if(!navigator.onLine){message('Login membutuhkan internet. Materi tetap bisa dipakai offline.',true);return;}
    busy=true;const generation=accountGeneration;
    const button=document.querySelector('#auth-submit');button.disabled=true;button.textContent='Sebentar, ya…';message('');
    const email=document.querySelector('#auth-email')?.value.trim();
    const password=document.querySelector('#auth-password')?.value;
    importGuest=mode==='login'&&Boolean(document.querySelector('#import-guest')?.checked);
    try{
      if(mode==='reset'){
        if(Date.now()<(resetCooldowns.get(email)||0)){message('Tunggu satu menit sebelum meminta tautan pemulihan lagi. Periksa juga Spam.');return;}
        const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:emailRedirectTo});if(error)throw error;
        resetCooldowns.set(email,Date.now()+60000);
        message('Jika emailmu terdaftar, tautan pemulihan akan dikirim. Periksa kotak masuk dan spam.');
      }else if(mode==='recovery'){
        const {error}=await client.auth.updateUser({password});if(error)throw error;
        mode='login';updateAccess();renderAuth();window.dispatchEvent?.(new CustomEvent('pijarumi:auth'));window.pijarumi.notify('Kata sandi berhasil diperbarui.');
      }else if(mode==='signup'){
        signupInProgress=true;
        const result=await client.auth.signUp({email,password,options:{emailRedirectTo:emailRedirectTo}});
        if(result.error)throw result.error;
        if(!result.data?.user){throw {status:502};}
        // An obfuscated duplicate-signup response does not mean an email was sent.
        if(!result.data?.session&&Array.isArray(result.data?.user?.identities)&&result.data.user.identities.length===0){showExistingSignup(email);return;}
        verificationEmail=email;resendAfter=Date.now()+60000;rememberVerification();mode='verify';
        // A sign-up response never opens learning, even if the server returns a session.
        if(result.data.session)await client.auth.signOut({scope:'local'});
        await setUser(null);renderAuth();
      }else{
        const result=await client.auth.signInWithPassword({email,password});if(result.error)throw result.error;
        if(result.data.session&&result.data.user?.email_confirmed_at){await setUser(result.data.user,importGuest,true);dialog.close();}
        else{verificationEmail=email;mode='verify';rememberVerification();await setUser(null);renderAuth();}
      }
    }catch(error){if(generation===accountGeneration){if(error?.code==='user_already_exists'||error?.code==='email_exists'){showExistingSignup(email);}else if(error?.code==='email_not_confirmed'){verificationEmail=email;mode='verify';rememberVerification();renderAuth();}else message(friendlyError(error),true);}}
    finally{signupInProgress=false;busy=false;importGuest=false;if(mode==='verify')verificationCooldown();const current=document.querySelector('#auth-submit');if(current){current.disabled=!client;current.textContent={login:'Masuk',signup:'Daftar & kirim verifikasi',reset:'Kirim tautan pemulihan',recovery:'Simpan kata sandi'}[mode];}}
  }
  async function setUser(next,carry=false,celebrate=false){
    if(next&&!next.email_confirmed_at){verificationEmail=next.email||verificationEmail;mode='verify';next=null;}
    const nextId=next?.id||'guest';const changed=nextId!==window.pijarumi.getAccount();
    user=next||null;
    if(user){clearTimeout(verificationTimer);clearPendingVerification();}
    if(changed){accountGeneration++;window.pijarumi.switchAccount(nextId,carry);}
    updateProfile();updateAccess();if(!user){closeWelcome();renderAuth();}
    if(user&&changed&&mode!=='recovery'){if(entryRole==='teacher')location.hash='admin';else if(location.hash==='#admin')location.hash='belajar';if(celebrate)showWelcome();}
    if(changed||!user||mode==='recovery')window.dispatchEvent?.(new CustomEvent('pijarumi:auth'));
    if(user)await sync();
  }
  async function logout(){
    if(busy)return;
    if(!navigator.onLine){window.pijarumi.notify('Sambungkan internet dulu agar sesi akun bisa ditutup dengan aman.');return;}
    busy=true;
    try{
      await sync();const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;
      clearGoogleIntent();await setUser(null);mode='login';setStatus('Progres disimpan di perangkat ini.');renderAuth();
      window.pijarumi.notify('Sudah keluar. Progres akunmu tetap tersimpan.');
    }catch(error){window.pijarumi.notify(friendlyError(error));}finally{busy=false;}
  }
  async function sync(){
    if(!client||!user)return;
    if(!navigator.onLine){setStatus('Offline · perubahan tersimpan di perangkat dan menunggu koneksi.');return;}
    if(syncRunning){syncAgain=true;return;}
    syncRunning=true;
    const owner=user.id,generation=accountGeneration;
    const current=()=>user?.id===owner&&accountGeneration===generation&&window.pijarumi.getAccount()===owner;
    setStatus('Menyinkronkan pijarmu…');
    try{
      const remote=[];let offset=0;
      while(current()){
        const {data,error}=await client.from('pijarumi_events').select('id,payload').eq('user_id',owner).order('id').range(offset,offset+999);
        if(error)throw error;
        remote.push(...data);if(data.length<1000)break;offset+=1000;
      }
      if(!current())return;
      window.pijarumi.mergeCloud(owner,{events:remote.map(row=>({...row.payload,id:row.id}))});
      const seen=new Set(remote.map(row=>row.id));
      const missing=window.pijarumi.getLedger().events.filter(event=>!seen.has(event.id));
      for(let i=0;i<missing.length&&current();i+=100){
        const rows=missing.slice(i,i+100).map(event=>({id:event.id,user_id:owner,payload:event}));
        const {error}=await client.from('pijarumi_events').upsert(rows,{onConflict:'user_id,id',ignoreDuplicates:true});if(error)throw error;
      }
      if(current())setStatus('Tersinkron · progresmu siap di perangkat lain.');
    }catch(error){
      if(current())setStatus(error?.code==='42P01'||error?.code==='PGRST205'?'Penyimpanan akun sedang disiapkan. Progres tetap aman di perangkat.':'Belum tersinkron · progres tersimpan di perangkat. Coba lagi saat koneksi stabil.');
    }finally{
      syncRunning=false;
      if(syncAgain){syncAgain=false;if(user)queueMicrotask(()=>sync());}
    }
  }
  document.querySelectorAll('[data-account]').forEach(button=>button.addEventListener('click',()=>{if(busy)return;mode='login';renderAuth();if(!dialog.open)dialog.showModal();}));
  dialog.addEventListener('cancel',event=>{if(document.body.classList.contains('auth-gated'))event.preventDefault();});
  // Password fields leave the DOM immediately when the dialog is dismissed.
  dialog.addEventListener('close',()=>{content.querySelectorAll('input').forEach(input=>{input.value='';});});
  window.addEventListener('pijarumi:progress',()=>{if(user)sync();});
  window.addEventListener('online',()=>sync());
  window.addEventListener('offline',()=>{if(user)setStatus('Offline · perubahan tersimpan di perangkat dan menunggu koneksi.');});
  if(client){
    client.auth.onAuthStateChange((event,session)=>{
      if(signupInProgress&&event==='SIGNED_IN')return;
      // Run outside the auth callback to avoid a session-lock deadlock.
      setTimeout(async()=>{
        if(event==='PASSWORD_RECOVERY'){
          mode='recovery';await setUser(session?.user||null);renderAuth();if(!dialog.open)dialog.showModal();
        }else if(['SIGNED_IN','SIGNED_OUT','TOKEN_REFRESHED','INITIAL_SESSION'].includes(event)){
          const googleCarry=session?.user?consumeGoogleIntent(session.user):false;
          await setUser(session?.user||null,importGuest||googleCarry,event==='SIGNED_IN');importGuest=false;
          if(dialog.open&&event==='SIGNED_OUT')renderAuth();
        }
      },0);
    });
  }
  window.pijarumiAuth={getClient:()=>client,getUser:()=>mode==='recovery'?null:user,getEntryRole:()=>entryRole};
  document.addEventListener?.('visibilitychange',()=>{
    if(!document.hidden)return;
    const input=document.querySelector('#auth-password'),button=document.querySelector('#toggle-password');
    if(input){input.type='password';if(button){button.textContent='Lihat';button.setAttribute('aria-label','Tampilkan kata sandi');}}
  });
  renderAuth();updateProfile();updateAccess();
  const callback=new URL(location.href),fragment=new URLSearchParams(callback.hash.slice(1));
  if(callback.searchParams.has('error')||fragment.has('error')){
    let googleAttempt=false;try{googleAttempt=Boolean(sessionStorage.getItem(googleIntentKey));}catch{}
    clearGoogleIntent();
    message(googleAttempt?'Masuk Google dibatalkan atau belum berhasil. Coba lagi, atau masuk dengan email dan kata sandi.':'Tautan akun tidak berlaku atau sudah kedaluwarsa. Minta tautan baru melalui kirim ulang verifikasi atau Lupa kata sandi.',true);
    for(const key of ['error','error_code','error_description']){callback.searchParams.delete(key);fragment.delete(key);}
    callback.hash=fragment.toString();window.history?.replaceState(null,'',callback.href);
  }
})();

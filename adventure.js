(() => {
  'use strict';
  const content=window.PijarumiAdventureContent,core=window.PijarumiAdventureCore,mascots=window.PijarumiMascots;
  const $=s=>document.querySelector(s),escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dialog=$('#adventure-dialog'),body=$('#adventure-body');
  let account=window.pijarumi.getAccount(),state=load(),level=content.levels[0].id,tab='lesson',active=null,translated=false;
  function load(){try{return core.clean(JSON.parse(localStorage.getItem(core.keyFor(account))||'null'),content);}catch{return core.clean(null,content);}}
  function save(){try{localStorage.setItem(core.keyFor(account),JSON.stringify(state));}catch{window.pijarumi.notify('Latihan selesai, tetapi progres petualangan belum tersimpan. Periksa penyimpanan perangkat.');}}
  const label={lesson:'Materi',dialogue:'Percakapan',story:'Dongeng'};

  let speechSequence=0;
  function speechState(speaking){dialog.setAttribute('data-speaking',String(speaking));$('#adventure-stop-speech').hidden=!speaking;}
  function stopVoice(){speechSequence++;speechState(false);if('speechSynthesis' in window)window.speechSynthesis.cancel();}


  function speak(text){
    if(!('speechSynthesis' in window)){window.pijarumi.notify('Suara belum tersedia di browser ini. Teks tetap bisa dibaca.');return;}
    stopVoice();const sequence=speechSequence,voice=new SpeechSynthesisUtterance(text);voice.lang='en-GB';voice.rate=.85;
    voice.onstart=()=>{if(sequence===speechSequence&&dialog.open)speechState(true);};
    voice.onend=()=>{if(sequence===speechSequence)speechState(false);};
    voice.onerror=event=>{if(sequence!==speechSequence)return;speechState(false);if(!['canceled','interrupted'].includes(event.error))window.pijarumi.notify('Suara Inggris belum tersedia di perangkat ini.');};
    try{window.speechSynthesis.speak(voice);}catch{speechState(false);window.pijarumi.notify('Suara belum bisa diputar. Kamu tetap bisa membaca teksnya.');}
  }
  function show(){
    const result=core.summary(state,content),rank=result.ranks[result.current];
    $('#adventure-overview').textContent=result.completed+' dari '+result.total+' latihan tuntas';
    $('#adventure-current').textContent=result.allDone?'Semua jenjang tuntas':rank.name+' · '+rank.completed+'/'+rank.total+' latihan';
    $('#adventure-meter').max=result.total;$('#adventure-meter').value=result.completed;
    $('#adventure-next-title').textContent=result.allDone?'Petualanganmu lengkap. Ulangi favoritmu!':result.next.title;
    $('#adventure-next').textContent=result.allDone?'Ulangi dari awal':'Lanjutkan petualangan';
    $('#rank-list').innerHTML=result.ranks.map((r,i)=>'<button type="button" class="rank-chip '+r.color+'" data-rank="'+r.id+'" aria-pressed="'+(r.id===level)+'"><span class="rank-number">'+(r.done?'✓':i+1)+'</span><span><strong>'+r.name+'</strong><small>'+r.completed+'/'+r.total+' tuntas</small></span></button>').join('');
    const selected=content.levels.find(r=>r.id===level);$('#adventure-rank-title').textContent=selected.name+' · '+selected.tag;$('#adventure-rank-description').textContent=selected.description;
    document.querySelectorAll('[data-adventure-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.adventureTab===tab)));
    const collection={lesson:content.lessons,dialogue:content.dialogues,story:content.stories}[tab];
    $('#adventure-cards').innerHTML=collection.filter(item=>item.level===level).map((item,i)=>{
      const score=state.scores[tab+':'+item.id],done=core.passed(score,item.questions.length);
      const photo=({'fable-hare-tortoise':'rabbit','fable-lion-mouse':'lion','fable-ant-grasshopper':'grasshopper'})[item.id]||(/food|shopping/.test(item.id)?'food':tab==='dialogue'?'classroom':tab==='story'?'globe':['pencils','classroom','globe','library'][i%4]);
      return '<article class="adventure-card '+selected.color+'"><div class="adventure-card-art"><img class="adventure-photo" src="images/'+photo+'.webp" width="900" height="675" alt="" loading="lazy" decoding="async"><span>'+label[tab]+' '+(i+1)+'</span></div><div class="adventure-card-copy"><small>'+selected.name+' · '+item.questions.length+' soal pemahaman</small><h3>'+escape(item.title)+'</h3><p>'+escape(item.goal||item.setting||item.subtitle)+'</p><span class="adventure-status">'+(done?'✓ Tuntas':score!==undefined?'Skor terbaik '+score+'/'+item.questions.length:'Siap dijelajahi')+'</span><button type="button" class="secondary" data-open-adventure="'+item.id+'">'+(done?'Buka lagi':'Buka '+label[tab].toLowerCase())+'</button></div></article>';
    }).join('');
    $('#adventure-home-progress').textContent=result.completed+'/'+result.total+' latihan · '+rank.name;
  }
  function open(type,id,opener){
    const item=core.items(content).find(item=>item.type===type&&item.id===id);if(!item)return;
    if(type!=='lesson'&&!renderers[type])return;
    stopVoice();active={item,type,step:0,mode:'read',question:0,score:0,checked:false,opener};translated=false;
    $('#adventure-title').textContent=item.title;$('#adventure-dialog-kind').textContent=label[type]+' · '+content.levels.find(l=>l.id===item.level).name;
    dialog.showModal();render();
  }
  function render(){
    if(!active)return;const {item}=active;
    if(active.mode==='quiz'){renderQuiz();return;}if(active.mode==='result'){renderResult();return;}
    const total=active.type==='lesson'?3:active.type==='dialogue'?item.lines.length:item.paragraphs.length;
    $('#adventure-reading-position').textContent='Bagian '+(active.step+1)+' / '+total;
    $('#adventure-reading-meter').max=total;$('#adventure-reading-meter').value=active.step+1;
    $('#adventure-prev').hidden=false;$('#adventure-next-step').hidden=false;
    $('#adventure-prev').disabled=active.step===0;$('#adventure-next-step').textContent=active.step===total-1?'Coba latihan pemahaman':'Lanjut membaca';
    if(active.type==='lesson')renderLesson();else renderers[active.type](item);
    body.scrollTop=0;$('#adventure-title').focus();
  }
  function renderLesson(){
    const {item,step}=active;
    body.innerHTML=step===0?'<div class="reader-character">'+mascots.render('lumi','thinking')+'<span>Lumi menjelaskan</span></div><span class="section-kicker">PAHAMI DULU</span><h3>'+escape(item.goal)+'</h3><p class="adventure-prose">'+escape(item.rule)+'</p>':step===1?'<span class="section-kicker">DARI ATURAN KE KALIMAT</span><h3>Contoh yang bisa kamu pakai</h3><div class="adventure-examples">'+item.examples.map(([en,id])=>'<div><p lang="en">'+escape(en)+'</p><p>'+escape(id)+'</p><button type="button" class="adventure-voice" data-adventure-speak="'+escape(en)+'" aria-label="Dengarkan '+escape(en)+'">Dengarkan</button></div>').join('')+'</div>':'<div class="reader-character">'+mascots.render('nara')+'<span>Nara mengajak mencoba</span></div><span class="section-kicker">GILIRANMU</span><h3>Ucapkan atau tuliskan</h3><p class="adventure-prose">'+escape(item.challenge)+'</p><aside class="adventure-note">Latihan bebas ini tidak direkam atau dinilai otomatis. Setelah mencoba, lanjutkan ke soal pemahaman.</aside>';
  }
  const renderers={};
  function renderQuiz(){
    const q=active.item.questions[active.question];
    $('#adventure-reading-position').textContent='Soal '+(active.question+1)+' / '+active.item.questions.length;
    $('#adventure-reading-meter').max=active.item.questions.length;$('#adventure-reading-meter').value=active.question;
    $('#adventure-prev').hidden=true;$('#adventure-next-step').hidden=true;
    body.innerHTML='<span class="section-kicker">CEK PEMAHAMANMU</span><h3>'+escape(q.prompt)+'</h3><div class="adventure-answers">'+q.options.map((option,i)=>'<button type="button" class="adventure-answer" data-adventure-answer="'+i+'">'+escape(option)+'</button>').join('')+'</div><div id="adventure-feedback" role="status" aria-live="polite"></div>';
    $('#adventure-title').focus();
  }
  function answer(index){
    if(!active||active.mode!=='quiz'||active.checked)return;const q=active.item.questions[active.question];if(!q.options[index])return;
    active.checked=true;const correct=index===q.answer;if(correct)active.score++;
    body.querySelectorAll('[data-adventure-answer]').forEach(b=>{b.disabled=true;const n=Number(b.dataset.adventureAnswer);b.classList.toggle('is-correct',n===q.answer);b.classList.toggle('is-wrong',n===index&&!correct);});
    $('#adventure-feedback').innerHTML='<div class="adventure-feedback '+(correct?'good':'retry')+'" data-lumi-outcome="'+(correct?'correct':'retry')+'">'+mascots.render('lumi',correct?'happy':'thinking')+'<div><strong>'+(correct?'Tepat!':'Belum tepat. Yuk, pahami alasannya.')+'</strong><p>'+escape(q.why)+'</p><p>Jawaban: '+escape(q.options[q.answer])+'</p><button type="button" class="primary" data-next-question>'+(active.question===active.item.questions.length-1?'Lihat hasil':'Soal berikutnya')+'</button></div></div>';
    body.querySelector('[data-next-question]')?.focus();
  }
  function finish(){
    const before=core.summary(state,content);state=core.record(state,active.type,active.item.id,active.score,content);save();window.dispatchEvent?.(new CustomEvent('pijarumi:adventure'));
    const after=core.summary(state,content);active.promoted=after.current>before.current||after.allDone&&!before.allDone;active.mode='result';show();renderResult();
  }
  function renderResult(){
    const passed=core.passed(active.score,active.item.questions.length);$('#adventure-prev').hidden=true;$('#adventure-next-step').hidden=true;
    $('#adventure-reading-position').textContent='Latihan selesai';$('#adventure-reading-meter').value=$('#adventure-reading-meter').max;
    body.innerHTML='<div class="adventure-result '+(passed?'is-passed':'')+'" data-lumi-outcome="complete">'+mascots.render('lumi')+'<span class="section-kicker">'+(active.promoted?'JENJANG BARU TERCAPAI':passed?'SATU LANGKAH LAGI TUNTAS':'TERUS BELAJAR, TANPA BURU-BURU')+'</span><h3>'+active.score+' dari '+active.item.questions.length+' jawaban tepat</h3><p>'+(passed?'Pemahaman ini tercatat. Kamu boleh mengulang kapan saja.':'Baca kembali materinya, lalu coba lagi. Skor terbaikmu tetap disimpan.')+'</p><div class="adventure-result-actions"><button type="button" class="secondary" data-restart-adventure>Baca ulang</button><button type="button" class="primary" data-close-adventure>Kembali ke petualangan</button></div><small>Progres petualangan tersimpan untuk akun ini di perangkat ini.</small></div>';
    $('#adventure-title').focus();
  }
  window.addEventListener('pijarumi:open-story',event=>{const item=content.stories.find(s=>s.id===event.detail?.id);if(!item)return;level=item.level;tab='story';location.hash='petualangan';show();if(dialog.open)dialog.close();open('story',item.id,$('#adventure-next'));});
  window.addEventListener('pijarumi:open-practice',event=>{const item=content.lessons.find(l=>l.id===event.detail?.id);if(!item)return;level=item.level;tab='lesson';location.hash='petualangan';show();if(dialog.open)dialog.close();open('lesson',item.id,$('#adventure-next'));});
  $('#rank-list').addEventListener('click',event=>{const b=event.target.closest('[data-rank]');if(b){level=b.dataset.rank;show();}});
  document.querySelectorAll('[data-adventure-tab]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.adventureTab;show();}));
  $('#adventure-cards').addEventListener('click',event=>{const b=event.target.closest('[data-open-adventure]');if(b)open(tab,b.dataset.openAdventure,b);});
  $('#adventure-next').addEventListener('click',event=>{const next=core.summary(state,content).next;open(next.type,next.id,event.currentTarget);});
  $('#adventure-prev').addEventListener('click',()=>{if(active?.mode==='read'&&active.step>0){stopVoice();active.step--;render();}});
  $('#adventure-next-step').addEventListener('click',()=>{if(!active||active.mode!=='read')return;stopVoice();const total=active.type==='lesson'?3:active.type==='dialogue'?active.item.lines.length:active.item.paragraphs.length;if(active.step<total-1)active.step++;else{active.mode='quiz';active.question=0;active.checked=false;}render();});
  $('#adventure-stop-speech').addEventListener('click',()=>{stopVoice();$('#adventure-title').focus();});
  $('#adventure-close').addEventListener('click',()=>dialog.close());
  body.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.hasAttribute('data-adventure-answer'))answer(Number(button.dataset.adventureAnswer));
    if(button.hasAttribute('data-next-question')&&active?.checked){if(++active.question===active.item.questions.length)finish();else{active.checked=false;renderQuiz();}body.scrollTop=0;}
    if(button.hasAttribute('data-adventure-speak'))speak(button.dataset.adventureSpeak);
    if(button.hasAttribute('data-close-adventure'))dialog.close();
    if(button.hasAttribute('data-restart-adventure')){active.step=0;active.mode='read';active.score=0;active.question=0;active.checked=false;render();}
  });
  dialog.addEventListener('close',()=>{stopVoice();const opener=active?.opener;active=null;body.replaceChildren();if(opener?.isConnected)opener.focus();else if(location.hash==='#petualangan')$('#adventure-next').focus();});
  window.addEventListener('pijarumi:progress',()=>{const next=window.pijarumi.getAccount();if(next===account)return;dialog.close();body.replaceChildren();account=next;state=load();level=content.levels[core.summary(state,content).current].id;show();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice();});
  const heroAvatar=$('.hero-art .lumi-large');if(heroAvatar)heroAvatar.outerHTML='<button type="button" id="hero-greet" class="hero-greet" aria-label="Sapa Lumi">'+mascots.render('lumi').replace('class="character-art','class="lumi-large character-art')+'<span class="hero-greet-hint" aria-hidden="true">Sapa Lumi</span></button><span id="hero-lumi-message" class="lumi-reaction-message" role="status" aria-live="polite"></span>';
  $('#adventure-home-mascot').innerHTML=mascots.render('lumi');
  $('#adventure-heading-mascot').innerHTML='<button type="button" id="adventure-heading-greet" class="companion-greet" aria-label="Sapa Lumi, teman belajarmu">'+mascots.render('lumi')+'</button>';
  
  renderers.dialogue=item=>{
    const line=item.lines[active.step],character=content.characters.find(c=>c.id===line.who),history=item.lines.slice(0,active.step);
    body.innerHTML='<p class="scene-setting">'+escape(item.setting)+'</p><div class="dialogue-history">'+history.map(l=>'<p><strong>'+content.characters.find(c=>c.id===l.who).name+':</strong> <span lang="en">'+escape(l.en)+'</span></p>').join('')+'</div><div class="dialogue-stage '+character.color+'">'+mascots.render(character.id)+'<div class="dialogue-bubble"><strong>'+character.name+'</strong><p lang="en">'+escape(line.en)+'</p><p class="dialogue-translation"'+(translated?'':' hidden')+'>'+escape(line.id)+'</p><div class="dialogue-tools"><button type="button" class="adventure-voice" data-adventure-speak="'+escape(line.en)+'">Dengarkan '+character.name+'</button><button type="button" class="adventure-voice" data-translation aria-pressed="'+translated+'">'+(translated?'Sembunyikan arti':'Tampilkan arti')+'</button></div></div></div><aside class="adventure-note"><strong>Perhatikan pola ini</strong><p>'+escape(item.focus)+'</p></aside>';
  };
  body.addEventListener('click',event=>{if(event.target.closest('[data-translation]')&&active?.mode==='read'){translated=!translated;stopVoice();render();}});
  
  renderers.story=item=>{
    const paragraph=item.paragraphs[active.step],last=active.step===item.paragraphs.length-1;
    body.innerHTML='<div class="story-scene story-scene-'+active.step+'" aria-hidden="true"><span class="story-moon"></span><span class="story-hill"></span>'+mascots.render(active.step===0?'lumi':active.step===1?'nara':'bimo')+'</div><span class="section-kicker">CHAPTER '+(active.step+1)+'</span><p class="story-english" lang="en">'+escape(paragraph.en)+'</p><div class="dialogue-tools"><button type="button" class="adventure-voice" data-adventure-speak="'+escape(paragraph.en)+'">Dengarkan bagian ini</button><button type="button" class="adventure-voice" data-translation aria-pressed="'+translated+'">'+(translated?'Sembunyikan terjemahan':'Tampilkan terjemahan')+'</button></div><p class="story-translation"'+(translated?'':' hidden')+'>'+escape(paragraph.id)+'</p><details class="story-vocabulary"><summary>Kata bekal ceritamu</summary><dl>'+item.vocabulary.map(([en,id])=>'<div><dt lang="en">'+escape(en)+'</dt><dd>'+escape(id)+'</dd></div>').join('')+'</dl></details>'+(last?'<aside class="adventure-note"><strong>Untuk direnungkan</strong><p>'+escape(item.moral)+'</p></aside>':'');
  };
  
  let motionPreference='system';try{const stored=localStorage.getItem('pijarumi-motion');if(['reduce','full'].includes(stored))motionPreference=stored;}catch{}
  const motionMedia=window.matchMedia('(prefers-reduced-motion: reduce)');
  function applyMotion(){const reduced=motionPreference==='reduce'||motionPreference==='system'&&motionMedia.matches;document.documentElement.dataset.pijarumiMotion=reduced?'reduce':'full';$('#adventure-motion').setAttribute('aria-pressed',String(reduced));$('#adventure-motion').textContent=reduced?'Aktifkan animasi':'Jeda animasi';}
  $('#adventure-motion').addEventListener('click',()=>{motionPreference=document.documentElement.dataset.pijarumiMotion==='reduce'?'full':'reduce';try{localStorage.setItem('pijarumi-motion',motionPreference);}catch{}applyMotion();});
  motionMedia.addEventListener('change',applyMotion);applyMotion();
  const greetings=['Hai! Aku Lumi. Mau mulai dari satu materi pendek?','Kalau jawabanmu belum tepat, baca alasannya lalu coba lagi.','Dengarkan satu kalimat, lalu tirukan pelan-pelan.'];let greeting=0;
  $('#adventure-home-mascot').innerHTML='<button type="button" id="adventure-greet" aria-label="Sapa Lumi, maskot Pijarumi">'+mascots.render('lumi')+'</button>';

  const shortGreetings=['Satu materi dulu? Aku temani.','Belum tepat? Kita coba lagi.','Dengar, lalu tirukan perlahan.'];
  function greet(event){const index=greeting++%greetings.length,message=greetings[index];$('#companion-message').textContent=shortGreetings[index];const el=event.currentTarget;if(el.id==='hero-greet')$('#hero-lumi-message').textContent=shortGreetings[index];if(el.id==='adventure-greet')window.pijarumi.notify(message);}
  $('#hero-greet')?.addEventListener('click',greet);
  $('#adventure-greet').addEventListener('click',greet);
  $('#adventure-heading-greet').addEventListener('click',greet);


  $('#adventure-cast').innerHTML=content.characters.map(c=>'<div class="cast-member">'+mascots.render(c.id)+'<strong>'+c.name+'</strong><small>'+c.role+'</small></div>').join('');
  level=content.levels[core.summary(state,content).current].id;show();
})();

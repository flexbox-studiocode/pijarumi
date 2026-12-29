(() => {
  'use strict';
  const {books,topics}=window.PijarumiContent,play=window.PijarumiPlay;
  const $=selector=>document.querySelector(selector);
  const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon=name=>`<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
  let account=window.pijarumi.getAccount(),saved=load(),category='Semua',query='',reading=null,game=null;
  function key(){return 'pijarumi-library-v1:'+encodeURIComponent(account);}
  function load(){
    const clean={positions:{},completed:[],wins:0};
    try{
      const data=JSON.parse(localStorage.getItem(key())||'null');
      if(!data||typeof data!=='object')return clean;
      for(const book of books){const n=data.positions?.[book.id];if(Number.isInteger(n)&&n>=0&&n<book.pages.length)clean.positions[book.id]=n;}
      clean.completed=books.filter(b=>Array.isArray(data.completed)&&data.completed.includes(b.id)).map(b=>b.id);
      clean.wins=Number.isSafeInteger(data.wins)&&data.wins>=0?data.wins:0;
    }catch{/* A fresh library remains usable when storage is unavailable. */}
    return clean;
  }
  function save(){try{localStorage.setItem(key(),JSON.stringify(saved));}catch{window.pijarumi.notify('Bacaan tetap bisa dibuka. Penanda halaman belum tersimpan di perangkat ini.');}}
  function renderLibrary(){
    const filtered=books.filter(book=>(category==='Semua'||book.category===category)&&(`${book.title} ${book.description} ${book.category} ${book.tag} ${book.pages.map(p=>p.title+' '+p.text).join(' ')}`).toLocaleLowerCase('id').includes(query));
    $('#library-count').textContent=`${filtered.length} buku saku`;
    $('#books-read-count').textContent=`${saved.completed.length} dari ${books.length} buku selesai`;
    $('#games-won-count').textContent=`${saved.wins} ronde selesai di perangkat ini`;
    $('#book-grid').innerHTML=filtered.length?filtered.map(book=>{
      const done=saved.completed.includes(book.id),position=saved.positions[book.id],photo=({greetings:'globe',introductions:'classroom',food:'food',colors:'pencils',numbers:'pencils'})[book.id]||(/food|shopping|quantity/.test(book.id)?'food':({'SD 1–3':'pencils','SD 4–6':'globe','SMP':'globe','SMA':'classroom','SMK':'classroom','Kuliah':'library'})[book.category]||'library');
      return `<button type="button" class="book-card ${book.color}" data-book="${book.id}" aria-label="Baca ${escape(book.title)}"><span class="book-cover" aria-hidden="true"><img class="book-cover-photo" src="images/${photo}.webp" width="1200" height="800" alt="" loading="lazy" decoding="async"><span class="book-series">PIJARUMI · ${escape(book.stage||'Dasar')}</span><strong>${escape(book.cover)}</strong>${icon('book')}<small>${escape(book.tag)}</small></span><span class="book-details"><small>${escape(book.category)} · ${book.pages.length} halaman</small><strong>${escape(book.title)}</strong><span>${escape(book.description)}</span><span class="book-status">${done?'✓ Selesai dibaca':position!==undefined?`Lanjut halaman ${position+1}`:'Buka buku'}</span></span></button>`;
    }).join(''):'<div class="library-empty"><h2>Belum ada buku yang cocok.</h2><p>Coba kata lain, misalnya “sapaan”, “angka”, atau “grammar”.</p><button type="button" class="secondary" id="clear-book-search">Reset pencarian</button></div>';
  }
  function openBook(id){const book=books.find(b=>b.id===id);if(!book)return;reading={book:JSON.parse(JSON.stringify(book)),page:saved.positions[id]??0};$('#reader-dialog').showModal();renderReader();}
  function renderReader(){
    const {book,page}=reading,chapter=book.pages[page];
    $('#reader-level').textContent=book.stage||'Dasar';
    $('#reader-practice').hidden=!window.PijarumiAdventureContent?.lessons.some(item=>item.id===book.id);
    $('#reader-series').textContent=book.stage?book.title:`${book.category} · ${book.title}`;
    $('#reader-title').textContent=chapter.title;
    $('#reader-position').textContent=`${page+1} / ${book.pages.length}`;
    $('#reader-progress').value=page+1;$('#reader-progress').max=book.pages.length;
    $('#reader-body').innerHTML=`<p class="reader-lead">${escape(chapter.text)}</p><h3>Contoh yang bisa kamu pakai</h3><div class="example-list">${chapter.examples.map(([en,id])=>`<div class="reader-example"><div><strong lang="en">${escape(en)}</strong><span>${escape(id)}</span></div><button type="button" class="listen-example" data-pronounce="${escape(en)}" aria-label="Dengarkan ${escape(en)}">${icon('sound')}</button></div>`).join('')}</div><aside class="reading-note"><strong>Ingat, ya</strong><p>${escape(chapter.tip)}</p></aside><p class="reader-storage-note">Halaman terakhir dan tanda selesai disimpan di perangkat ini untuk akunmu.</p>`;
    $('#reader-prev').disabled=page===0;
    $('#reader-next').textContent=page===book.pages.length-1?'Tandai selesai':'Halaman berikutnya';
    document.querySelector('.reader-scroll').scrollTop=0;
    saved.positions[book.id]=page;save();renderLibrary();
  }
  function nextPage(){
    if(!reading)return;
    if(reading.page<reading.book.pages.length-1){reading.page++;renderReader();$('#reader-title').focus();}
    else{
      if(!saved.completed.includes(reading.book.id))saved.completed.push(reading.book.id);
      save();renderLibrary();$('#reader-dialog').close();window.pijarumi.notify('Buku selesai. Lanjutkan soal pemahaman di Petualangan pada jenjang yang sama.');
    }
  }
  $('#book-grid').addEventListener('click',event=>{
    const book=event.target.closest('[data-book]');if(book)openBook(book.dataset.book);
    if(event.target.closest('#clear-book-search')){category='Semua';query='';$('#book-search').value='';document.querySelectorAll('[data-book-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.bookCategory==='Semua')));renderLibrary();}
  });
  $('#book-search').addEventListener('input',event=>{query=event.target.value.trim().toLocaleLowerCase('id');renderLibrary();});
  document.querySelectorAll('[data-book-category]').forEach(button=>button.addEventListener('click',()=>{category=button.dataset.bookCategory;document.querySelectorAll('[data-book-category]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderLibrary();}));
  $('#reader-practice').addEventListener('click',()=>{if(!reading)return;const id=reading.book.id;$('#reader-dialog').close();window.dispatchEvent(new CustomEvent('pijarumi:open-practice',{detail:{id}}));});
  $('#reader-close').addEventListener('click',()=>$('#reader-dialog').close());
  $('#reader-prev').addEventListener('click',()=>{if(reading&&reading.page>0){reading.page--;renderReader();$('#reader-title').focus();}});
  $('#reader-next').addEventListener('click',nextPage);
  $('#reader-font').addEventListener('click',()=>{const large=$('#reader-body').classList.toggle('large-text');$('#reader-font').setAttribute('aria-pressed',String(large));});
  $('#reader-body').addEventListener('click',event=>{const button=event.target.closest('[data-pronounce]');if(button)speak(button.dataset.pronounce);});
  function speak(text){
    if(!('speechSynthesis' in window)){window.pijarumi.notify('Suara belum tersedia di browser ini.');return;}
    window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.lang='en-GB';utterance.rate=.8;utterance.onerror=event=>{if(!['canceled','interrupted'].includes(event.error))window.pijarumi.notify('Suara Inggris belum tersedia di perangkat ini.');};try{window.speechSynthesis.speak(utterance);}catch{window.pijarumi.notify('Suara belum bisa diputar. Teks tetap bisa dibaca.');}
  }
  document.addEventListener?.('visibilitychange',()=>{if(document.hidden&&'speechSynthesis' in window)window.speechSynthesis.cancel();});
  $('#reader-dialog').addEventListener('close',()=>{reading=null;if('speechSynthesis' in window)window.speechSynthesis.cancel();});
  $('#game-topic').innerHTML=topics.map((topic,i)=>`<option value="${i}">${escape(topic.name)}</option>`).join('');
  function startGame(type){
    const selected=Number($('#game-topic').value),topic=Number.isInteger(selected)&&selected>=0&&selected<topics.length?selected:0;
    game={type,topic,finished:false,message:'',attempts:0,round:0,chosen:[],checked:false};
    if(type==='match')game.match=play.createMatch(topics[topic].pairs);
    else game.tokens=play.shuffle(topics[topic].sentences[0].words.map((word,id)=>({word,id})));
    $('#game-title').textContent=type==='match'?'Cocok Kata':'Susun Kalimat';
    renderGame();
  }
  function openGame(type){if(!['match','sentence'].includes(type))return;$('#game-dialog').showModal();startGame(type);}
  function finishGame(){if(!game.finished){game.finished=true;saved.wins++;save();renderLibrary();}}
  function renderGame(){
    if(game.finished){$('#game-content').innerHTML=`<div class="game-result"><span class="result-medal">${icon('award')}</span><span class="section-kicker">RONDE SELESAI</span><h3>${game.type==='match'?'Semua kata bertemu pasangannya!':'Kalimatmu sudah tersusun!'}</h3><p>${game.type==='match'?`${game.match.cards.length/2} pasangan ditemukan dalam ${game.match.attempts} percobaan.`:`${topics[game.topic].sentences.length} kalimat selesai dalam ${game.attempts} pemeriksaan.`}</p><p>Ulangi, atau pilih topik lain di atas.</p><button type="button" class="primary" data-game-action="restart">Main lagi</button><button type="button" class="text-button" data-game-action="books">Baca materi topik ini</button><small>Latihan santai · hasil game tersimpan di perangkat ini</small></div>`;return;}
    if(game.type==='match')renderMatch();else renderSentence();
  }
  function renderMatch(){
    const state=game.match;
    $('#game-content').innerHTML=`<div class="game-instruction"><p>Ketuk satu kata Inggris dan pasangkan dengan artinya.</p><div class="game-counter"><strong>${state.matched.length/2} / ${state.cards.length/2} pasangan</strong><span>${state.attempts} percobaan</span></div></div><div class="match-board">${state.cards.map(card=>{const matched=state.matched.includes(card.id),selected=state.selected.includes(card.id);return `<button type="button" class="match-card ${matched?'matched':selected?(state.mismatch?'mismatch':'selected'):''}" data-match="${card.id}" aria-pressed="${selected}" ${matched?'disabled':''}><small>${card.language==='en'?'ENGLISH':'INDONESIA'}</small><strong lang="${card.language==='en'?'en':'id'}">${escape(card.text)}</strong>${matched?'<span aria-hidden="true">✓</span>':''}</button>`;}).join('')}</div><p id="game-feedback" class="game-feedback ${state.mismatch?'retry':''}" role="status" aria-live="polite">${escape(game.message||'Mulai dari kata mana saja. Tidak ada batas waktu.')}</p><button type="button" class="text-button" data-game-action="restart">Ulangi ronde</button>`;
  }
  function renderSentence(){
    const sentence=topics[game.topic].sentences[game.round];
    $('#game-content').innerHTML=`<div class="game-instruction"><p>Susun kata menjadi kalimat Inggris yang sesuai.</p><div class="game-counter"><strong>Kalimat ${game.round+1} / ${topics[game.topic].sentences.length}</strong><span>${game.attempts} pemeriksaan</span></div></div><div class="sentence-prompt"><span>ARTINYA</span><h3>${escape(sentence.meaning)}</h3></div><div class="sentence-answer ${game.checked?'sentence-correct':''}" aria-label="Kalimat yang kamu susun">${game.chosen.length?game.chosen.map((id,i)=>`<button type="button" data-remove-word="${i}" ${game.checked?'disabled':''} aria-label="Hapus kata ${escape(sentence.words[id])}">${escape(sentence.words[id])}</button>`).join(''):'<span>Ketuk kata di bawah untuk mulai…</span>'}</div><div class="word-bank" aria-label="Pilihan kata">${game.tokens.map(token=>`<button type="button" data-word="${token.id}" ${game.checked||game.chosen.includes(token.id)?'disabled':''}>${escape(token.word)}</button>`).join('')}</div><p id="game-feedback" class="game-feedback" role="status" aria-live="polite">${escape(game.message||'Baca kalimatnya lagi sebelum memeriksa.')}</p><div class="sentence-actions"><button type="button" class="secondary" data-game-action="clear" ${!game.chosen.length||game.checked?'disabled':''}>Susun ulang</button><button type="button" class="primary" data-game-action="${game.checked?'next':'check'}" ${!game.checked&&game.chosen.length!==sentence.words.length?'disabled':''}>${game.checked?(game.round===topics[game.topic].sentences.length-1?'Lihat hasil':'Kalimat berikutnya'):'Periksa'}</button></div>`;
  }
  $('#game-content').addEventListener('click',event=>{
    if(!game)return;
    const match=event.target.closest('[data-match]'),word=event.target.closest('[data-word]'),remove=event.target.closest('[data-remove-word]'),action=event.target.closest('[data-game-action]')?.dataset.gameAction;
    if(match&&!game.finished&&game.type==='match'){
      const result=play.pick(game.match,match.dataset.match);if(result==='ignored')return;
      game.message={selected:'Sekarang pilih artinya.',match:'Cocok! Temukan pasangan berikutnya.',mismatch:'Belum cocok. Pilih kata lagi untuk mencoba.'}[result]||'';
      if(result==='complete')finishGame();renderGame();
      if(!game.finished)document.querySelector(`[data-match="${match.dataset.match}"]:not(:disabled)`)?.focus();
    }else if(word&&!game.finished&&!game.checked&&game.type==='sentence'){
      const id=Number(word.dataset.word);if(game.chosen.includes(id))return;game.chosen.push(id);game.message='';renderGame();document.querySelector('.word-bank button:not(:disabled)')?.focus();
    }else if(remove&&!game.checked){game.chosen.splice(Number(remove.dataset.removeWord),1);game.message='';renderGame();}
    else if(action==='restart')startGame(game.type);
    else if(action==='clear'&&!game.checked){game.chosen=[];game.message='';renderGame();}
    else if(action==='check'&&!game.checked&&!game.finished){
      const sentence=topics[game.topic].sentences[game.round];if(game.chosen.length!==sentence.words.length)return;
      game.attempts++;game.checked=play.sentenceCorrect(sentence.words,game.chosen.map(id=>sentence.words[id]));game.message=game.checked?'Tepat! Kalimatmu sudah sesuai.':'Urutannya belum tepat. Ketuk kata di jawaban untuk menghapusnya, lalu coba lagi.';renderGame();
    }else if(action==='next'&&game.checked){
      if(game.round===topics[game.topic].sentences.length-1)finishGame();else{game.round++;game.chosen=[];game.checked=false;game.message='';game.tokens=play.shuffle(topics[game.topic].sentences[game.round].words.map((word,id)=>({word,id})));}renderGame();
    }else if(action==='books'){
      const book=books.find(b=>b.topic===game.topic);$('#game-dialog').close();location.hash='materi';openBook(book.id);
    }
  });
  document.querySelectorAll('[data-game]').forEach(button=>button.addEventListener('click',()=>openGame(button.dataset.game)));
  $('#game-topic').addEventListener('change',()=>{if(game)startGame(game.type);});
  $('#game-close').addEventListener('click',()=>$('#game-dialog').close());
  $('#game-dialog').addEventListener('close',()=>{game=null;});
  window.addEventListener('pijarumi:progress',()=>{
    const next=window.pijarumi.getAccount();if(next===account)return;
    $('#reader-dialog').close();$('#game-dialog').close();account=next;saved=load();renderLibrary();
  });
  window.addEventListener('pijarumi:content',renderLibrary);
  renderLibrary();
})();

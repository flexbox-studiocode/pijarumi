(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PijarumiSchoolCore=api;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
  'use strict';
  const keys=['greetings','introductions','colors','numbers','food','pronouns','to-be','articles'];
  const text=(v,n)=>typeof v==='string'&&v.trim().length>0&&v.length<=n&&!/[<>]/.test(v);
  function valid(kind,key,p){
    if(!p||typeof p!=='object'||Array.isArray(p)||!text(p.title,80))return false;
    try{if(JSON.stringify(p).length>50000)return false;}catch{return false;}
    if(kind==='book')return keys.includes(key)&&Array.isArray(p.pages)&&p.pages.length===3&&p.pages.every(x=>x&&text(x.title,100)&&text(x.text,4000)&&text(x.tip,2000)&&Array.isArray(x.examples)&&x.examples.length>=3&&x.examples.length<=8&&x.examples.every(e=>Array.isArray(e)&&e.length===2&&e.every(t=>text(t,250))));
    return kind==='lesson'&&/^[0-4]$/.test(key)&&text(p.subtitle,120)&&Array.isArray(p.questions)&&p.questions.length===5&&p.questions.every(q=>q&&text(q.word,200)&&text(q.meaning,200)&&Array.isArray(q.options)&&q.options.length===4&&new Set(q.options.map(v=>typeof v==='string'?v.trim():v)).size===4&&q.options.every(t=>text(t,200))&&q.options.includes(q.meaning));
  }
  function roster(members,events,summarize,normalize=ledger=>ledger){
    const grouped=new Map();for(const event of events){if(!grouped.has(event.user_id))grouped.set(event.user_id,[]);grouped.get(event.user_id).push({...event.payload,id:event.id});}
    return members.map(member=>{const own=normalize({events:grouped.get(member.user_id)||[]}).events,summary=summarize({events:own});return {...member,completed:summary.completed.length,xp:summary.xp,attempts:own.filter(e=>e.kind==='attempt').length,lastDay:Object.keys(summary.days).sort().at(-1)||'Belum belajar'};});
  }
  function csv(rows){const cell=value=>{let s=String(value??'');if(/^\s*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};return '\ufeff'+[['Nama','Pelajaran selesai','Total XP','Jumlah latihan','Terakhir belajar'],...rows.map(r=>[r.display_name,r.completed,r.xp,r.attempts,r.lastDay])].map(row=>row.map(cell).join(',')).join('\r\n');}
  return {valid,roster,csv,bookKeys:Object.freeze([...keys])};
});

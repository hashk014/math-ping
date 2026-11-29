const reservations=JSON.parse(localStorage.getItem('annales-dates-v2') || '{}');
let interests=Courses.selection(JSON.parse(localStorage.getItem('interests-v1') || 'null') || [localStorage.getItem('course-v1')]);
let activePool=Courses.combine(interests);
function courseKey(key){const mix=interests.join('+');return mix==='geipi'?key:key+':'+mix;}
function coursePool(){return activePool;}
function courseNames(){return interests.map(id=>id==='geipi'?'Geipi Polytech':Courses.labels[id]).join(' + ');}
function defaultCollection(){return interests.length===1 && interests[0]==='geipi'?2026:'auto';}
let libraryYear=defaultCollection(), libraryId=null, libraryTopic=null;
function persistReservations(){localStorage.setItem('annales-dates-v2',JSON.stringify(reservations));}
function importLegacy(history) {
  const mapped=['2021-I-2','2025-III-3','2022-III-5',null,null,null,null,'2024-VI-A','2025-IV-B','2026-II-3','2022-III-2','2023-I-B'];
  let changed=false;
  for(const date of Object.keys(history)){
    if(reservations[date] || !Exercises.forDay(date).archive)continue;
    const index=Core.mod(Math.floor((Core.ordinal(date)-Core.ordinal('2026-11-28'))/32),12);
    if(mapped[index]){reservations[date]={id:mapped[index],round:1,legacy:true};changed=true;}
  }
  if(changed)persistReservations();
}
function legacyDate(date){
  if(reservations[date])return !!reservations[date].legacy;
  if(historyDays[date] || localStorage.getItem('draft:'+date))return true;
  return JSON.parse(localStorage.getItem('answer-v1')||'{}').day===date;
}
let previews=JSON.parse(localStorage.getItem(courseKey('annales-previews')) || '{}');
function allocation(date){
  if(reservations[date]) return {...reservations[date],date};
  const pick=Catalog.next(date,mixReservations(),historyDays,previews,coursePool());
  if(date===day && pick.date===date && !reservations[date]){
    if(previews.round!==pick.round) previews={round:pick.round,seen:{}};
    if(previews.seen[pick.id]!==date){
      previews.seen[pick.id]=date;
      localStorage.setItem(courseKey('annales-previews'),JSON.stringify(previews));
    }
  }
  return pick;
}
function mixReservations(){
  const mix=interests.join('+');
  return Object.fromEntries(Object.entries(reservations).filter(([,r])=>
    (r.mix || Catalog.items.get(r.id)?.level || 'geipi')===mix));
}
function exerciseFor(date){
  if(legacyDate(date))return Exercises.forDay(date);
  return Catalog.items.get(allocation(date).id);
}
function reserve(date){
  if(legacyDate(date))return date;
  const pick=allocation(date);
  if(!reservations[pick.date]){reservations[pick.date]={id:pick.id,round:pick.round,mix:interests.join('+')};persistReservations();}
  return pick.date;
}
function progressCard(){
  const pool=coursePool(), {round,done}=Catalog.session(mixReservations(),historyDays,pool);
  return '<section class="collection-progress"><div><span>'+esc(courseNames())+'</span><strong>'+done.size+' / '+pool.size+'</strong></div><progress value="'+done.size+'" max="'+pool.size+'"></progress><small>Tour '+round+' · '+(interests.includes('geipi')?'Annales et automatismes':'Automatismes')+'</small><button class="assist-action" data-go="courses">Modifier mes parcours</button></section>';
}
function libraryRows(items){
  const done=new Set(Object.entries(reservations).filter(([date])=>historyDays[date]).map(([,entry])=>entry.id));
  return items.map(ex=>{
    const level=ex.level && ex.level!=='geipi'?Courses.labels[ex.level]:'Geipi';
    const origin=interests.length>1 && !ex.archive?'<small>'+level+'</small>':'';
    return '<button data-paper="'+ex.id+'"><b>'+origin+ex.ref+'</b><span>'+mathText(ex.ask)+'</span>'+icon(done.has(ex.id)?'check':'right',15)+'</button>';
  }).join('');
}
function library(){
  const all=[...coursePool().values()];
  if(libraryId){
    const ex=Catalog.items.get(libraryId);
    return '<button data-act="library-back" class="text-btn">'+icon('left',15)+(ex.archive?' Session '+ex.year:' Automatismes')+'</button>'+questionBlock(ex)+reviewOptions(ex)+
      '<details class="model"><summary>Consulter le corrigé</summary>'+correction(ex)+'</details>'+sourceLink(ex);
  }
  const done=new Set(Object.entries(reservations).filter(([d])=>historyDays[d]).map(([,r])=>r.id));
  const rows=all.filter(ex=>libraryYear==='auto'?!ex.archive:ex.year===libraryYear);
  const groups=new Map();
  for(const ex of rows){
    if(!groups.has(ex.topic)) groups.set(ex.topic,[]);
    groups.get(ex.topic).push(ex);
  }
  const topics=[...groups].map(([topic,items])=>'<details name="topics" class="fold topic-list" '+(topic===libraryTopic?'open':'')+'><summary data-topic="'+esc(topic)+'">'+esc(topic)+'<small>'+items.length+'</small></summary><div class="archive-list">'+(topic===libraryTopic?libraryRows(items):'')+'</div></details>').join('');
  return (interests.includes('geipi')?'<h1>'+(interests.length===1?'Annales':'Exercices')+'</h1><label for="session-year">Collection</label><select id="session-year">'+[2026,2025,2024,2023,2022,2021].map(y=>'<option '+(y===libraryYear?'selected':'')+'>'+y+'</option>').join('')+'<option value="auto" '+(libraryYear==='auto'?'selected':'')+'>Automatismes Math-Ping</option></select>':'<div class="page-date">'+esc(courseNames())+'</div><h1>Automatismes</h1>')+
    '<div class="section-line"><h2>Par thème</h2><small>'+rows.filter(e=>done.has(e.id)).length+' / '+rows.length+' terminées</small></div>'+topics;
}
function sourceLink(ex){
  if(!ex.archive || !ex.id)return '';
  return '<button class="assist-action" data-source="papers/'+ex.year+'-'+ex.page+'.webp">'+icon('book',16)+' Sujet original · page '+ex.page+'</button>';
}
function reviewPrompt(ex){
  return '<details class="fold"><summary>Revoir l’énoncé</summary>'+questionBlock(ex)+reviewOptions(ex)+sourceLink(ex)+'</details>';
}
function figure(ex){
  const map={'2022-III-8':'graphs','2024-I-1-b':'iteration'};
  const file=map[ex.id]||(ex.year===2022 && ex.ref.startsWith('II-')?'roof':'');
  return file?'<button type="button" class="inline-figure" data-source="papers/'+file+'.webp"><img src="papers/'+file+'.webp" alt="Figure de la question '+ex.ref+', toucher pour agrandir"></button>':'';
}
function openSource(path){
  const box=$('#overlay');box.innerHTML='<section class="sheet scan" role="dialog" aria-modal="true" aria-label="Sujet original"><div class="sheet-head"><h2>Sujet original</h2><button id="sheet-close" class="round" aria-label="Fermer">'+icon('close')+'</button></div><div class="scan-view"><img src="'+path+'" alt="Fac-similé du concours"></div><div class="tools"><button id="scan-out" aria-label="Réduire">−</button><button id="scan-in" aria-label="Agrandir">+</button></div></section>';
  $('#shell').inert=true;
  let scale=1;
  const resize=f=>{scale=Math.max(1,Math.min(8,scale*f));box.querySelector('img').style.width=(scale*100)+'%';};
  $('#scan-in').onclick=()=>resize(1.5);$('#scan-out').onclick=()=>resize(1/1.5);
  closeSheet=()=>{box.replaceChildren();$('#shell').inert=false;closeSheet=null;document.querySelector('[data-source="'+path+'"]')?.focus();};
  $('#sheet-close').onclick=closeSheet;$('#sheet-close').focus();
}
function correction(ex){
  const answer=ex.mode==='letters'?[...ex.answer].map(letter=>letter+' · '+ex.choices[letter.charCodeAt(0)-65]).join(' / '):ex.answer;
  const [method,...application]=ex.steps;
  return '<section class="steps"><h2>La méthode</h2><p class="method-start">'+mathText(method)+'</p>'+
    '<h3>Dans cet exercice</h3>'+application.map(step=>'<p>'+mathText(step)+'</p>').join('')+
    '<div class="solution"><span>Conclusion</span><strong>'+mathText(answer)+'</strong></div></section>';
}
function reviewOptions(ex){
  if(!ex.choices || ex.choices[0]==='Vrai')return '';
  return '<ol type="A" class="review-options">'+ex.choices.map(c=>'<li>'+mathText(c)+'</li>').join('')+'</ol>';
}
function answerInput(ex,d){
  if(ex.mode==='written')return '<label class="answer-label" for="answer">Ton raisonnement</label><textarea id="answer" rows="4" aria-describedby="written-hint" placeholder="Écris ta réponse ou résume tes calculs.">'+esc(d.value)+'</textarea><p id="written-hint" class="note">Si tu as travaillé au brouillon, tu peux comparer directement.</p>';
  if(ex.choices){
    const multi=ex.mode==='letters';
    return '<fieldset class="choices"><legend>'+(multi?'Sélectionne toutes les réponses justes':'Ta réponse')+'</legend>'+ex.choices.map((c,i)=>{
      const v=multi?String.fromCharCode(65+i):c;
      return '<label><input type="'+(multi?'checkbox':'radio')+'" name="option" value="'+esc(v)+'" '+((multi?d.value.includes(v):d.value===v)?'checked':'')+'><span>'+(multi?v+' · ':'')+mathText(c)+'</span></label>';
    }).join('')+'</fieldset>';
  }
  return '<label class="answer-label" for="answer">Ta réponse</label><input id="answer" value="'+esc(d.value)+'" maxlength="90" autocomplete="off" placeholder="Un nombre ou une fraction">';
}

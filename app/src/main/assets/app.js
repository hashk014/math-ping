const $ = selector => document.querySelector(selector);
const native = window.MathPing;
let day = Core.key(new Date()), screen = 'home', reviewed = day, calendar = day.slice(0,7);
let historyDays = {}, closeSheet = null, feedback = '', showConfirm = false;
const dateText = (s, options) => Core.local(s).toLocaleDateString('fr-FR', options);
const fullDate = s => dateText(s,{weekday:'long',day:'numeric',month:'long'});
const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function loadHistory() {
  historyDays = JSON.parse(native ? native.history() : localStorage.getItem('history-v1') || '{}');
}
function settings() {
  return JSON.parse(native ? native.settings() : localStorage.getItem('settings-v1') || '{"hour":18,"minute":30,"enabled":false,"permitted":true}');
}
function draft() {
  return practicing() ? practice.session.item : dailyDraft();
}
function currentExercise() {
  return practicing() ? Catalog.items.get(practice.session.item.id) : exerciseFor(reviewed);
}
function dailyDraft() {
  const saved = JSON.parse(localStorage.getItem('draft:'+reviewed) || localStorage.getItem('answer-v1') || '{}');
  return saved.day === reviewed ? saved : {day:reviewed, value:'', attempts:0};
}
function saveDraft(data) {
  if(data.day) localStorage.setItem('draft:'+data.day, JSON.stringify(data));
  else { practice.session.item=data; persistPractice(); }
}
function unfinished() {
  return Object.keys(localStorage).filter(k=>k.startsWith('draft:')).map(k=>k.slice(6))
    .filter(k=>k<day && !historyDays[k]).sort().pop();
}
function navTo(next) {
  screen = next; feedback=''; showConfirm=false;
  if (next === 'stats') calendar=day.slice(0,7);
  render(); animatePage(); window.scrollTo(0,0);
}
function start(date=day) {
  date=reserve(date); reviewed=date;
  if(!historyDays[date]) {
    if(native && date===day) native.begin(date);
    saveDraft(dailyDraft());
  }
  navTo(historyDays[date] ? 'result' : 'exercise');
}
function header(s) {
  return '<div class="wordmark"><img src="badge.webp" alt="">Math-Ping</div><button class="streak" data-go="stats" aria-label="Série de '+s.streak+' jours">'+icon('fire',19)+' '+s.streak+'</button>';
}
function navigation() {
  return [['home','today','Aujourd’hui'],['library','book','Annales'],['stats','stats','Statistiques'],['reminders','bell','Rappels']].map(([id,img,label])=>
    '<button data-go="'+id+'" '+(screen===id?'aria-current="page"':'')+'>'+icon(img,22)+'<span>'+label+'</span></button>').join('');
}
function week() {
  const start = Core.ordinal(day)-(Core.local(day).getDay()+6)%7;
  let count = 0;
  const items = Array.from({length:7},(_,i)=>{
    const d=Core.fromOrdinal(start+i), done=!!historyDays[d];
    if (done) count++;
    return '<div class="week-day '+(d===day?'current ':'')+(done?'done':'')+'" aria-label="'+fullDate(d)+(done?', terminé':'')+'"><span>'+['L','M','M','J','V','S','D'][i]+'</span><b>'+(done?icon('check',17):Number(d.slice(-2)))+'</b></div>';
  }).join('');
  return '<section class="week"><div class="section-line"><h2>Ma semaine</h2><button class="text-btn" data-go="stats" aria-label="Ouvrir le calendrier">'+count+' / 7 '+icon('right',15)+'</button></div><div class="seven">'+items+'</div></section>';
}
function home() {
  const ex = exerciseFor(day), done=historyDays[day], conf=settings();
  const active=conf.enabled && conf.permitted;
  const previous=unfinished();
  return '<div class="page-date">'+icon('calendar',15)+cap(fullDate(day))+'</div><h1>Le défi du jour</h1>'+
    '<article class="hero"><div class="figure"><span class="figure-label">'+icon('mark',13)+(ex.archive?' Annale '+ex.source.slice(0,4):' Automatisme')+'</span><span class="figure-no">'+day.slice(8)+' / '+day.slice(5,7)+'</span></div><div class="hero-body"><div class="topic"><i></i>'+ex.topic+'</div><h2>'+ex.title+'</h2><div class="facts"><span>'+icon('calc',15)+'Sans calculatrice</span><span>'+icon('time',16)+'Sans chrono</span></div><button class="primary" data-act="start">'+(done?'Revoir mon défi':'Commencer le défi')+icon(done?'book':'arrow',19)+'</button></div></article>'+
    (previous?'<button class="board-btn" data-act="resume">'+icon('pen',18)+'Reprendre le défi du '+dateText(previous,{day:'numeric',month:'long'})+icon('right',16)+'</button>':'')+
    practiceEntry()+week()+progressCard()+'<button class="settings-row" data-go="reminders"><i>'+icon('bell',20)+'</i><span><strong>Rappel quotidien</strong><small>'+(active?'Vers '+Core.pad(conf.hour)+' h '+Core.pad(conf.minute):'Choisir mon heure')+'</small></span>'+icon('right',17)+'</button>';
}
function statsPage() {
  const s=Core.stats(historyDays,day), first=calendar+'-01', offset=(Core.local(first).getDay()+6)%7;
  const length = new Date(Number(calendar.slice(0,4)),Number(calendar.slice(5)),0).getDate();
  const tiles = Array.from({length:offset},()=>'<i></i>');
  for(let n=1;n<=length;n++) {
    const d=calendar+'-'+Core.pad(n), item=historyDays[d];
    tiles.push('<button class="date-cell '+(item?item.status:'')+' '+(d===day?'is-today':'')+'" '+(item?'data-review="'+d+'"':d===day?'data-act="start"':'disabled')+' aria-label="'+fullDate(d)+(item?(item.status==='solved'?', résolu':', avec corrigé'):'')+'">'+n+'</button>');
  }
  return '<div class="page-date">'+icon('stats',15)+'Mon entraînement</div><h1>Statistiques</h1><section class="streak-panel"><div class="flame">'+icon('fire',34)+'</div><div><span>Série actuelle</span><h2>'+s.streak+' jour'+(s.streak>1?'s':'')+'</h2></div></section>'+
    '<div class="numbers">'+[['trophy',s.best,'Record en jours'],['book',s.total,'Défis terminés'],['target',s.solved,'Résolus seul']].map(([i,v,t])=>'<div>'+icon(i,19)+'<b>'+v+'</b><small>'+t+'</small></div>').join('')+'</div>'+
    (practice.total?'<p class="session-count">Révision libre · '+practice.total+' question'+(practice.total>1?'s':'')+' travaillée'+(practice.total>1?'s':'')+', dont '+practice.solved+' sans aide</p>':'')+
    '<section class="calendar"><div class="section-line"><h2>'+cap(dateText(first,{month:'long',year:'numeric'}))+'</h2><div><button class="round" data-month="-1" aria-label="Mois précédent">'+icon('left',17)+'</button><button class="round" data-month="1" aria-label="Mois suivant" '+(calendar>=day.slice(0,7)?'disabled':'')+'>'+icon('right',17)+'</button></div></div><div class="calendar-grid">'+['L','M','M','J','V','S','D'].map(n=>'<small>'+n+'</small>').join('')+tiles.join('')+'</div><div class="legend"><span><i></i>Résolu seul</span><span><i></i>Avec corrigé</span></div></section><p class="note">'+(s.total?'Touche un jour terminé pour retrouver son corrigé.':'Ton premier défi terminé apparaîtra dans le calendrier.')+'</p>';
}
function reminders() {
  const conf=settings(), enabled=conf.enabled && conf.permitted;
  return '<div class="page-date">'+icon('clock',15)+'Mon rythme</div><h1>Rappels</h1><section class="reminder-art"><div class="bell-art">'+icon('bell',44)+'</div><h2>Le ping du jour</h2><p>Un ping quotidien, puis des relances si tu as encore une question à terminer.</p></section><div class="prefs"><div><label id="remind-label">Rappel quotidien</label><button id="toggle" role="switch" aria-labelledby="remind-label" aria-checked="'+enabled+'" class="switch"><i></i></button></div><div><label for="hour">Heure du rappel</label><input id="hour" type="time" value="'+Core.pad(conf.hour)+':'+Core.pad(conf.minute)+'"></div></div><p class="note">'+(conf.enabled&&!conf.permitted?'Les notifications sont bloquées dans Android. Touche le bouton pour les autoriser.':'Le premier ping arrive vers l’heure choisie. Si le défi reste à faire, deux relances sont prévues 1 h et 2 h 30 plus tard, jusqu’à 22 h, heure locale.')+'</p>';
}
function changeReminder(enabled,hour,minute) {
  if(native) native.configure(enabled,hour,minute);
  else { localStorage.setItem('settings-v1',JSON.stringify({enabled,hour,minute,permitted:true})); render(); }
}
function questionBlock(ex) {
  const tag=ex.id?(ex.archive?ex.year:'Automatisme')+' · '+ex.ref+' · '+ex.topic:ex.topic;
  return '<div class="topic"><i></i>'+esc(tag)+'</div><h1 class="exercise-title">'+esc(ex.title)+'</h1><section class="problem"><p>'+mathText(ex.lead)+'</p>'+(ex.formula?'<div class="formula">'+mathText(ex.formula)+'</div>':'')+figure(ex)+questionHeading(ex.ask)+'</section>'+originalPage(ex);
}
function exercise() {
  const ex=currentExercise(), d=draft();
  const input=answerInput(ex,d);
  if(ex.mode==='written' && d.comparing)return questionBlock(ex)+'<section class="written-review"><h2>Ta réponse</h2><p>'+esc(d.value)+'</p></section>'+correction(ex)+'<button class="primary" data-act="self-solved">Mon raisonnement est correct '+icon('check',18)+'</button><button class="plain" data-act="reveal">Terminer avec le corrigé</button>';
  return questionBlock(ex)+'<button class="board-btn" data-act="board">'+icon('pen',19)+'Ouvrir le brouillon'+icon('right',15)+'</button><form id="form">'+input+'<p class="feedback" role="status">'+esc(feedback)+'</p><button class="primary" type="submit">'+(ex.mode==='written'?'Comparer au corrigé':'Vérifier ma réponse')+icon('check',19)+'</button></form>'+
    (showConfirm?'<div class="reveal"><strong>Terminer avec le corrigé ?</strong><p>'+(practicing()?'Cette question comptera comme travaillée avec aide dans ta session.':'La journée comptera dans ta série comme un défi travaillé avec aide.')+'</p><button class="primary" data-act="reveal">Lire le corrigé</button><button class="plain" data-act="continue">Continuer à chercher</button></div>':'<button class="plain" data-act="ask-correction">'+icon('book',17)+'Voir le corrigé</button>');
}
let returnPage='home';
function result() {
  const ex=exerciseFor(reviewed), item=historyDays[reviewed], solved=item.status==='solved';
  return '<div class="result-banner '+(solved?'success':'guided')+'">'+icon(solved?'check':'book',21)+'<b>'+(solved?'Défi résolu !':'Défi travaillé avec le corrigé')+'</b></div>'+questionBlock(ex)+
    (localStorage.getItem('writing:'+reviewed)?'<section class="written-review"><h2>Ta réponse</h2><p>'+esc(localStorage.getItem('writing:'+reviewed))+'</p></section>':'')+correction(ex)+'<p class="note">'+(ex.archive?'Sujet · Geipi Polytech ':'')+esc(ex.source)+'</p>'+practiceEntry()+'<button class="primary" data-go="stats">Voir mes statistiques'+icon('stats',18)+'</button>';
}
function refreshUpdate() {
  const version=screen==='home' ? native?.updateVersion?.() : '';
  $('#app-update').hidden=!version;
  if(version) $('#app-update-version').textContent='Math-Ping '+version+' · Téléchargée en Wi-Fi';
}
function render() {
  refreshUpdate();
  const isTask=screen==='exercise'||screen==='result'||practicing();
  $('#header').innerHTML=isTask?'<button class="round" data-act="back" aria-label="Retour">'+icon('left',20)+'</button><b>'+(practicing()?'Révision libre · '+(practice.session.count+(screen==='practice'?1:0)):cap(fullDate(reviewed)))+'</b><span class="header-spacer"></span>':header(Core.stats(historyDays,day));
  $('#header').className=isTask?'task-head':'';
  $('#main').innerHTML=({home,library,stats:statsPage,reminders,exercise,result,practice:exercise,practiceResult}[screen])();
  $('#nav').hidden=isTask; $('#nav').innerHTML=isTask?'':navigation();
  $('#main').classList.toggle('task',isTask);
  if(screen==='library' && $('#session-year')) $('#session-year').onchange=e=>{libraryYear=e.target.value==='auto'?'auto':Number(e.target.value);render();};
  if(screen==='reminders') {
    $('#toggle').onclick=()=>{const c=settings();changeReminder(!(c.enabled&&c.permitted),c.hour,c.minute);};
    $('#hour').onchange=e=>{if(!e.target.value)return;const [h,m]=e.target.value.split(':').map(Number);changeReminder(settings().enabled,h,m);};
  }
  if((screen==='exercise' || screen==='practice') && $('#form')) {
    const field=$('#answer');
    if(field) field.oninput=()=>{saveDraft({...draft(),value:field.value});$('#main .feedback').textContent='';};
    else document.querySelectorAll('input[name=option]').forEach(r=>r.onchange=()=>{const value=r.type==='checkbox'?[...document.querySelectorAll('input[name=option]:checked')].map(n=>n.value).join(''):r.value;saveDraft({...draft(),value});$('#main .feedback').textContent='';});
    $('#form').onsubmit=e=>{e.preventDefault();submit();};
  }
}
function finish(status) {
  if(practicing()){ finishPractice(status); return; }
  const d=draft();
  if(native && !native.finish(reviewed,status,d.attempts)) {feedback='Enregistrement impossible. Réessaie.';render();return;}
  if(!native) {historyDays[reviewed] ??= {status,attempts:d.attempts};localStorage.setItem('history-v1',JSON.stringify(historyDays));}
  if(exerciseFor(reviewed).mode==='written' && d.value)localStorage.setItem('writing:'+reviewed,d.value);
  localStorage.removeItem('draft:'+reviewed); localStorage.removeItem('sheet:'+reviewed);
  loadHistory(); importLegacy(historyDays); returnPage='home'; navTo('result');
}
function submit() {
  const ex=currentExercise(), d=draft();
  if(!d.value.trim()) feedback='Saisis ou choisis une réponse pour vérifier.';
  else if(ex.mode==='written'){saveDraft({...d,attempts:d.attempts+1,comparing:true});render();animatePage();return;}
  else if(!ex.choices && !Core.ratio(d.value)) feedback='Écris un nombre, par exemple −2 ou 3/4.';
  else {
    d.attempts++; saveDraft(d);
    if(Core.check(ex,d.value)){finish('solved');return;}
    feedback='Pas encore. Reprends ton calcul ou consulte le corrigé.';
  }
  $('#main .feedback').textContent=feedback;
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('button'); if(!btn || btn.disabled)return;
  if(btn.dataset.source){openSource(btn.dataset.source);return;}
  if(btn.dataset.paper){libraryId=btn.dataset.paper;navTo('library');return;}
  if(btn.dataset.go){if(btn.dataset.go==='library')libraryId=null;navTo(btn.dataset.go);return;}
  if(btn.dataset.review){reviewed=btn.dataset.review;returnPage='stats';navTo('result');return;}
  if(btn.dataset.month){const d=Core.local(calendar+'-01');d.setMonth(d.getMonth()+Number(btn.dataset.month));calendar=Core.key(d).slice(0,7);render();return;}
  if(btn.dataset.key){const f=$('#answer');f.setRangeText(btn.dataset.key,f.selectionStart,f.selectionEnd,'end');f.dispatchEvent(new Event('input'));f.focus();return;}
  switch(btn.dataset.act){
    case 'install-update': native?.installReadyUpdate?.();break;
    case 'library-back': libraryId=null;navTo('library');break;
    case 'practice': startPractice();break;
    case 'practice-next': startPractice(true);break;
    case 'practice-end': practice.session=null;persistPractice();navTo('home');break;
    case 'self-solved': finish('solved');break;
    case 'start': returnPage='home';start();break;
    case 'resume': {const previous=unfinished();if(previous){returnPage='home';start(previous);}break;}
    case 'back': goBack();break;
    case 'board': closeSheet=openBoard(practicing()?'free:'+practice.total:reviewed,()=>{closeSheet=null;document.querySelector('[data-act=board]')?.focus();});break;
    case 'ask-correction': showConfirm=true;render();document.querySelector('.reveal').scrollIntoView({block:'center'});break;
    case 'continue': showConfirm=false;render();break;
    case 'reveal': finish('guided');break;
  }
});
function goBack(){
  if(closeSheet){closeSheet();return true;}
  if(screen==='library' && libraryId){libraryId=null;navTo('library');return true;}
  if(screen==='home') return false;
  navTo(screen==='result'?returnPage:'home');return true;
}
function refreshDay(){
  const now=Core.key(new Date());
  if(now!==day){day=now;calendar=now.slice(0,7);loadHistory();if(screen!=='exercise' && screen!=='result' && !practicing())render();return;}
  loadHistory();if(!closeSheet && screen!=='exercise' && screen!=='practice')render();
}
function openDaily(){refreshDay();if(closeSheet)closeSheet();returnPage='home';start();}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDay();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')goBack();});
function animatePage(){
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) $('#main').animate([{opacity:.75,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:170,easing:'ease-out'});
}
function watchMidnight(){
  const next=new Date();next.setHours(24,0,0,80);
  setTimeout(()=>{refreshDay();watchMidnight();},Math.max(100,next-Date.now()));
}
watchMidnight();
loadHistory();importLegacy(historyDays);render();


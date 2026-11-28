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
  const saved = JSON.parse(localStorage.getItem('draft:'+reviewed) || localStorage.getItem('answer-v1') || '{}');
  return saved.day === reviewed ? saved : {day:reviewed, value:'', attempts:0};
}
function saveDraft(data) { localStorage.setItem('draft:'+data.day, JSON.stringify(data)); }
function unfinished() {
  return Object.keys(localStorage).filter(k=>k.startsWith('draft:')).map(k=>k.slice(6))
    .filter(k=>k<day && !historyDays[k]).sort().pop();
}
function navTo(next) {
  screen = next; feedback=''; showConfirm=false;
  if (next === 'stats') calendar=day.slice(0,7);
  render(); window.scrollTo(0,0);
}
function start(date=day) {
  reviewed=date;
  if(!historyDays[date]) {
    if(native && date===day) native.begin(date);
    saveDraft(draft());
  }
  navTo(historyDays[date] ? 'result' : 'exercise');
}
function header(s) {
  return '<div class="wordmark"><i>'+icon('mark',25)+'</i>Math-Ping</div><button class="streak" data-go="stats" aria-label="Série de '+s.streak+' jours">'+icon('fire',19)+' '+s.streak+'</button>';
}
function navigation() {
  return [['home','today','Aujourd’hui'],['stats','stats','Statistiques'],['reminders','bell','Rappels']].map(([id,img,label])=>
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
  const ex = Exercises.forDay(day), done=historyDays[day], conf=settings();
  const active=conf.enabled && conf.permitted;
  const previous=unfinished();
  return '<div class="page-date">'+icon('calendar',15)+cap(fullDate(day))+'</div><h1>Le défi du jour</h1>'+
    '<article class="hero"><div class="figure"><span class="figure-label">'+icon('mark',13)+(ex.archive?' Annale '+ex.source.slice(0,4):' Geipi Polytech')+'</span><span class="figure-no">'+day.slice(8)+' / '+day.slice(5,7)+'</span></div><div class="hero-body"><div class="topic"><i></i>'+ex.topic+'</div><h2>'+ex.title+'</h2><div class="facts"><span>'+icon('calc',15)+'Sans calculatrice</span><span>'+icon('time',16)+'Sans chrono</span></div><button class="primary" data-act="start">'+(done?'Revoir mon défi':'Commencer le défi')+icon(done?'book':'arrow',19)+'</button></div></article>'+
    (previous?'<button class="board-btn" data-act="resume">'+icon('pen',18)+'Reprendre le défi du '+dateText(previous,{day:'numeric',month:'long'})+icon('right',16)+'</button>':'')+
    week()+'<button class="settings-row" data-go="reminders"><i>'+icon('bell',20)+'</i><span><strong>Rappel quotidien</strong><small>'+(active?'Vers '+Core.pad(conf.hour)+' h '+Core.pad(conf.minute):'Choisir mon heure')+'</small></span>'+icon('right',17)+'</button>';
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
    '<section class="calendar"><div class="section-line"><h2>'+cap(dateText(first,{month:'long',year:'numeric'}))+'</h2><div><button class="round" data-month="-1" aria-label="Mois précédent">'+icon('left',17)+'</button><button class="round" data-month="1" aria-label="Mois suivant" '+(calendar>=day.slice(0,7)?'disabled':'')+'>'+icon('right',17)+'</button></div></div><div class="calendar-grid">'+['L','M','M','J','V','S','D'].map(n=>'<small>'+n+'</small>').join('')+tiles.join('')+'</div><div class="legend"><span><i></i>Résolu seul</span><span><i></i>Avec corrigé</span></div></section><p class="note">'+(s.total?'Touche un jour terminé pour retrouver son corrigé.':'Ton premier défi terminé apparaîtra dans le calendrier.')+'</p>';
}
function reminders() {
  const conf=settings(), enabled=conf.enabled && conf.permitted;
  return '<div class="page-date">'+icon('clock',15)+'Mon rythme</div><h1>Rappels</h1><section class="reminder-art"><div class="bell-art">'+icon('bell',44)+'</div><h2>Le ping du jour</h2><p>Un rappel si ton défi du jour t’attend encore.</p></section><div class="prefs"><div><label id="remind-label">Rappel quotidien</label><button id="toggle" role="switch" aria-labelledby="remind-label" aria-checked="'+enabled+'" class="switch"><i></i></button></div><div><label for="hour">Heure du rappel</label><input id="hour" type="time" value="'+Core.pad(conf.hour)+':'+Core.pad(conf.minute)+'"></div></div><p class="note">'+(conf.enabled&&!conf.permitted?'Les notifications sont bloquées dans Android. Touche le bouton pour les autoriser.':'Le rappel suit l’heure locale de ton téléphone. Une fois le défi terminé, le prochain ping attend demain.')+'</p>';
}
function changeReminder(enabled,hour,minute) {
  if(native) native.configure(enabled,hour,minute);
  else { localStorage.setItem('settings-v1',JSON.stringify({enabled,hour,minute,permitted:true})); render(); }
}
function questionBlock(ex) {
  return '<div class="topic"><i></i>'+ex.topic+'</div><h1 class="exercise-title">'+ex.title+'</h1><section class="problem"><p>'+esc(ex.lead)+'</p><div class="formula">'+esc(ex.formula)+'</div><h2>'+esc(ex.ask)+'</h2></section>';
}
function exercise() {
  const ex=Exercises.forDay(reviewed), d=draft();
  const input=ex.choices ? '<fieldset class="choices"><legend>Ta réponse</legend>'+ex.choices.map((c,i)=>'<label><input type="radio" name="option" value="'+esc(c)+'" '+(d.value===c?'checked':'')+'><span>'+esc(c)+'</span></label>').join('')+'</fieldset>'
    : '<label class="answer-label" for="answer">Ta réponse</label><input id="answer" value="'+esc(d.value)+'" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Un nombre ou une fraction"><div class="keys">'+['−','/'].map(k=>'<button type="button" data-key="'+k+'" aria-label="'+(k==='/'?'Insérer une barre de fraction':'Insérer un signe moins')+'">'+k+'</button>').join('')+'</div>';
  return questionBlock(ex)+'<button class="board-btn" data-act="board">'+icon('pen',19)+'Ouvrir le brouillon'+icon('right',15)+'</button><form id="form">'+input+'<p class="feedback" role="status">'+esc(feedback)+'</p><button class="primary" type="submit">Vérifier ma réponse'+icon('check',19)+'</button></form>'+
    (showConfirm?'<div class="reveal"><strong>Terminer avec le corrigé ?</strong><p>La journée comptera dans ta série comme un défi travaillé avec aide.</p><button class="primary" data-act="reveal">Lire le corrigé</button><button class="plain" data-act="continue">Continuer à chercher</button></div>':'<button class="plain" data-act="ask-correction">'+icon('book',17)+'Voir le corrigé</button>');
}
let returnPage='home';
function result() {
  const ex=Exercises.forDay(reviewed), item=historyDays[reviewed], solved=item.status==='solved';
  return '<div class="result-banner '+(solved?'success':'guided')+'">'+icon(solved?'check':'book',21)+'<b>'+(solved?'Défi résolu !':'Défi travaillé avec le corrigé')+'</b></div>'+questionBlock(ex)+
    '<div class="solution"><span>Réponse</span><strong>'+esc(ex.answer)+'</strong></div><section class="steps"><h2>Le raisonnement</h2><ol>'+ex.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol></section><p class="note">'+(ex.archive?'Adapté du sujet':'Inspiration')+' · Geipi Polytech '+esc(ex.source)+'</p><button class="primary" data-go="stats">Voir mes statistiques'+icon('stats',18)+'</button>';
}
function render() {
  const isTask=screen==='exercise'||screen==='result';
  $('#header').innerHTML=isTask?'<button class="round" data-act="back" aria-label="Retour">'+icon('left',20)+'</button><b>'+cap(fullDate(reviewed))+'</b><span class="header-spacer"></span>':header(Core.stats(historyDays,day));
  $('#header').className=isTask?'task-head':'';
  $('#main').innerHTML=({home,stats:statsPage,reminders,exercise,result}[screen])();
  $('#nav').hidden=isTask; $('#nav').innerHTML=isTask?'':navigation();
  $('#main').classList.toggle('task',isTask);
  if(screen==='reminders') {
    $('#toggle').onclick=()=>{const c=settings();changeReminder(!(c.enabled&&c.permitted),c.hour,c.minute);};
    $('#hour').onchange=e=>{if(!e.target.value)return;const [h,m]=e.target.value.split(':').map(Number);changeReminder(settings().enabled,h,m);};
  }
  if(screen==='exercise') {
    const field=$('#answer');
    if(field) field.oninput=()=>{saveDraft({...draft(),value:field.value});$('#main .feedback').textContent='';};
    else document.querySelectorAll('input[name=option]').forEach(r=>r.onchange=()=>saveDraft({...draft(),value:r.value}));
    $('#form').onsubmit=e=>{e.preventDefault();submit();};
  }
}
function finish(status) {
  const d=draft();
  if(native && !native.finish(reviewed,status,d.attempts)) {feedback='Enregistrement impossible. Réessaie.';render();return;}
  if(!native) {historyDays[reviewed] ??= {status,attempts:d.attempts};localStorage.setItem('history-v1',JSON.stringify(historyDays));}
  localStorage.removeItem('draft:'+reviewed); localStorage.removeItem('sheet:'+reviewed);
  loadHistory(); returnPage='home'; navTo('result');
}
function submit() {
  const ex=Exercises.forDay(reviewed), d=draft();
  if(!d.value.trim()) feedback='Saisis ou choisis une réponse pour vérifier.';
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
  if(btn.dataset.go){navTo(btn.dataset.go);return;}
  if(btn.dataset.review){reviewed=btn.dataset.review;returnPage='stats';navTo('result');return;}
  if(btn.dataset.month){const d=Core.local(calendar+'-01');d.setMonth(d.getMonth()+Number(btn.dataset.month));calendar=Core.key(d).slice(0,7);render();return;}
  if(btn.dataset.key){const f=$('#answer');f.setRangeText(btn.dataset.key,f.selectionStart,f.selectionEnd,'end');f.dispatchEvent(new Event('input'));f.focus();return;}
  switch(btn.dataset.act){
    case 'start': returnPage='home';start();break;
    case 'resume': {const previous=unfinished();if(previous){returnPage='home';start(previous);}break;}
    case 'back': goBack();break;
    case 'board': closeSheet=openBoard(reviewed,()=>{closeSheet=null;document.querySelector('[data-act=board]')?.focus();});break;
    case 'ask-correction': showConfirm=true;render();document.querySelector('.reveal').scrollIntoView({block:'center'});break;
    case 'continue': showConfirm=false;render();break;
    case 'reveal': finish('guided');break;
  }
});
function goBack(){
  if(closeSheet){closeSheet();return true;}
  if(screen==='home') return false;
  navTo(screen==='result'?returnPage:'home');return true;
}
function refreshDay(){
  const now=Core.key(new Date());
  if(now!==day){day=now;calendar=now.slice(0,7);loadHistory();if(screen!=='exercise' && screen!=='result')render();return;}
  loadHistory();if(!closeSheet && screen!=='exercise')render();
}
function openDaily(){refreshDay();if(closeSheet)closeSheet();returnPage='home';start();}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDay();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')goBack();});
setInterval(()=>{if(Core.key(new Date())!==day)refreshDay();},1000);
loadHistory();render();


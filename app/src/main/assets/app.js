const $ = selector => document.querySelector(selector);
const native = window.MathPing;
let day = Core.key(new Date()), screen = interests.length?'home':'courses', reviewed = day, calendar = day.slice(0,7);
let pendingInterests=[...interests];
let dailyAfterChoice=false;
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
  if(next==='courses') pendingInterests=[...interests];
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
  return '<div class="wordmark"><img src="badge.webp" alt="">Math-Ping</div><span class="streak" role="img" aria-label="Série de '+s.streak+' jours">'+icon('fire',19)+' '+s.streak+'</span>';
}
function navigation() {
  return [['home','today','Aujourd’hui'],['library','book',defaultCollection()===2026?'Annales':'Exercices'],['stats','stats','Statistiques']].map(([id,img,label])=>
    '<button data-go="'+id+'" '+(screen===id?'aria-current="page"':'')+'>'+icon(img,22)+'<span>'+label+'</span></button>').join('');
}
function coursePicker() {
  const descriptions={
    seconde:['½','Calcul, fonctions et géométrie'],
    premiere:['Δ','Spécialité maths · Suites et dérivation'],
    terminale:['∫','Spécialité maths · Analyse et probabilités'],
    geipi:['π','Automatismes et annales du concours']
  };
  return '<h1>Qu’est-ce que tu veux réviser ?</h1><p class="course-intro">Coche un ou plusieurs parcours. Chaque jour, une question est tirée au sort parmi ta sélection.</p><fieldset class="course-list"><legend class="sr">Mes parcours</legend>'+
    Object.entries(Courses.labels).map(([id,label])=>'<label class="course-option"><input type="checkbox" data-course="'+id+'" '+(pendingInterests.includes(id)?'checked':'')+'><span class="course-symbol" aria-hidden="true">'+descriptions[id][0]+'</span><span class="course-copy"><b>'+esc(label)+'</b><small>'+descriptions[id][1]+'</small></span><span class="course-tick" aria-hidden="true">'+icon('check',15)+'</span></label>').join('')+'</fieldset>'+
    (reservations[day] || legacyDate(day)?'<p class="note">Le défi déjà commencé est conservé.</p>':'')+
    '<button class="primary course-save" data-act="save-interests" '+(!pendingInterests.length?'disabled':'')+'>'+(interests.length?'Enregistrer ma sélection':'Découvrir mon défi')+icon('arrow',18)+'</button>';
}
function saveInterests() {
  if(!pendingInterests.length) return;
  Feedback.sound('enter');
  interests=Courses.selection(pendingInterests);
  localStorage.setItem('interests-v1',JSON.stringify(interests));
  activePool=Courses.combine(interests);
  practice=loadPractice();
  previews=JSON.parse(localStorage.getItem(courseKey('annales-previews')) || '{}');
  libraryYear=defaultCollection();libraryId=null;libraryTopic=null;
  if(dailyAfterChoice){dailyAfterChoice=false;start();} else navTo('home');
}
function week() {
  const start = Core.ordinal(day)-(Core.local(day).getDay()+6)%7;
  let count = 0;
  const items = Array.from({length:7},(_,i)=>{
    const d=Core.fromOrdinal(start+i), done=!!historyDays[d];
    if (done) count++;
    return '<div class="week-day '+(d===day?'current ':'')+(done?'done':'')+'" aria-label="'+fullDate(d)+(done?', terminé':'')+'"><span>'+['L','M','M','J','V','S','D'][i]+'</span><b>'+(done?icon('check',17):Number(d.slice(-2)))+'</b></div>';
  }).join('');
  return '<section class="week"><div class="section-line"><h2>Ma semaine</h2><small>'+count+' / 7</small></div><div class="seven">'+items+'</div></section>';
}
function home() {
  const ex=exerciseFor(day), done=!!historyDays[day], previous=unfinished();
  const practiceLabel=practice.session?'Reprendre ma session':'Révision libre';
  const dailyLabel=done?'Revoir mon défi':localStorage.getItem('draft:'+day)?'Reprendre le défi':'Commencer le défi';
  const mainAction=done?'practice':'start', secondAction=done?'start':'practice';
  const origin=ex.archive?'Annale '+ex.source.slice(0,4):ex.level && ex.level!=='geipi'?Courses.labels[ex.level]:'Geipi Polytech';
  return '<div class="page-date">'+cap(fullDate(day))+'</div><h1>'+(done?'Défi terminé !':'Le défi du jour')+'</h1>'+
    '<article class="hero"><div class="figure"><span class="paper-tab">'+icon(ex.archive?'book':'pen',14)+esc(origin)+'</span></div><div class="hero-body"><p class="hero-topic">'+esc(ex.topic)+'</p><h2>'+esc(ex.title)+'</h2>'+
    '<button class="primary" data-act="'+mainAction+'">'+(done?practiceLabel:dailyLabel)+icon('arrow',18)+'</button>'+
    '<button class="quiet-action" data-act="'+secondAction+'">'+(done?dailyLabel:practiceLabel)+'</button></div></article>'+
    (previous?'<button class="quiet-action" data-act="resume">Reprendre le défi du '+dateText(previous,{day:'numeric',month:'long'})+'</button>':'')+week();
}
let manualUpdateStatus='';
function updateSettings() {
  if(!native?.checkForUpdate) return '';
  return '<details id="update-prefs" class="fold"><summary>Mises à jour</summary><p id="update-status" class="note" role="status"></p><button id="update-action" class="assist-action"></button></details>';
}
function soundSettings(){
  return '<div class="sound-pref"><span id="sound-label">'+icon('sound',18)+'Sons de l’application</span><button data-act="sound" class="switch" role="switch" aria-labelledby="sound-label" aria-checked="'+Feedback.enabled()+'"><i></i></button></div>';
}
function manualUpdateFinished(status) {
  manualUpdateStatus=status;
  refreshUpdate();
}
function statsPage() {
  const s=Core.stats(historyDays,day), first=calendar+'-01', offset=(Core.local(first).getDay()+6)%7;
  const length = new Date(Number(calendar.slice(0,4)),Number(calendar.slice(5)),0).getDate();
  const tiles = Array.from({length:offset},()=>'<i></i>');
  for(let n=1;n<=length;n++) {
    const d=calendar+'-'+Core.pad(n), item=historyDays[d];
    if(!item && d!==day){tiles.push('<span class="date-cell">'+n+'</span>');continue;}
    tiles.push('<button class="date-cell '+(item?item.status:'')+' '+(d===day?'is-today':'')+'" '+(item?'data-review="'+d+'"':d===day?'data-act="start"':'disabled')+' aria-label="'+fullDate(d)+(item?(item.status==='solved'?', résolu':', avec corrigé'):'')+'">'+n+'</button>');
  }
  return '<div class="page-date">'+icon('stats',15)+'Mon entraînement</div><h1>Statistiques</h1><section class="streak-panel"><div class="flame">'+icon('fire',34)+'</div><div><span>Série actuelle</span><h2>'+s.streak+' jour'+(s.streak>1?'s':'')+'</h2></div></section>'+
    '<div class="numbers">'+[['trophy',s.best,'Record en jours'],['book',s.total,'Défis terminés'],['target',s.solved,'Résolus seul']].map(([i,v,t])=>'<div>'+icon(i,19)+'<b>'+v+'</b><small>'+t+'</small></div>').join('')+'</div>'+
    (practice.total?'<p class="session-count">Révision libre · '+practice.total+' question'+(practice.total>1?'s':'')+' travaillée'+(practice.total>1?'s':'')+', dont '+practice.solved+' sans aide</p>':'')+
    '<section class="calendar"><div class="section-line"><h2>'+cap(dateText(first,{month:'long',year:'numeric'}))+'</h2><div><button class="round" data-month="-1" aria-label="Mois précédent">'+icon('left',17)+'</button><button class="round" data-month="1" aria-label="Mois suivant" '+(calendar>=day.slice(0,7)?'disabled':'')+'>'+icon('right',17)+'</button></div></div><div class="calendar-grid">'+['L','M','M','J','V','S','D'].map(n=>'<small>'+n+'</small>').join('')+tiles.join('')+'</div><div class="legend"><span><i></i>Résolu seul</span><span><i></i>Avec corrigé</span></div></section><p class="note">'+(s.total?'Touche un jour terminé pour retrouver son corrigé.':'Ton premier défi terminé apparaîtra dans le calendrier.')+'</p>'+progressCard()+reminders()+soundSettings()+updateSettings();
}
function reminders() {
  const conf=settings(), enabled=conf.enabled && conf.permitted;
  const hour=Core.pad(conf.hour)+':'+Core.pad(conf.minute);
  return '<details id="reminder-prefs" class="fold"><summary>'+icon('bell',18)+'Rappel quotidien <small>'+(enabled?hour:'Désactivé')+'</small></summary>'+
    '<div class="prefs"><div><label id="remind-label">Recevoir un rappel</label><button id="toggle" role="switch" aria-labelledby="remind-label" aria-checked="'+enabled+'" class="switch"><i></i></button></div><div><label for="hour">Heure du rappel</label><input id="hour" type="time" value="'+hour+'"></div></div>'+
    '<p class="note">'+(conf.enabled&&!conf.permitted?'Les notifications sont bloquées dans Android. Touche le bouton pour les autoriser.':'Si le défi reste à faire, tu seras relancé 1 h et 2 h 30 plus tard, jusqu’à 22 h.')+'</p></details>';
}
function changeReminder(enabled,hour,minute) {
  if(native) native.configure(enabled,hour,minute);
  else { localStorage.setItem('settings-v1',JSON.stringify({enabled,hour,minute,permitted:true})); render(); }
}
function questionBlock(ex) {
  const tag=ex.id?(ex.archive?ex.year:'Automatisme')+' · '+ex.ref+' · '+ex.topic:ex.topic;
  return '<div class="topic"><i></i>'+esc(tag)+'</div><h1 class="exercise-title">'+esc(ex.title)+'</h1><section class="problem"><p>'+mathText(ex.lead)+'</p>'+(ex.formula?'<div class="formula">'+mathText(ex.formula)+'</div>':'')+figure(ex)+questionHeading(ex.ask)+'</section>';
}
function exercise() {
  const ex=currentExercise(), d=draft();
  if(ex.mode==='written' && d.comparing){
    return '<h1 id="compare-title" class="exercise-title" tabindex="-1">Compare ton raisonnement</h1>'+
      (d.value.trim()?'<section class="written-review"><h2>Ta réponse</h2><p>'+esc(d.value)+'</p></section>':'<p class="note">Tu peux rouvrir ton brouillon pour relire tes calculs.</p>')+
      correction(ex)+reviewPrompt(ex)+'<h2>Avais-tu justifié le résultat ?</h2>'+
      '<p class="note">Une autre méthode peut aussi être correcte.</p><p class="feedback" role="status">'+esc(feedback)+'</p>'+
      '<button class="primary" data-act="self-solved">Oui, j’avais justifié ma réponse</button><button class="plain" data-act="reveal">J’ai eu besoin du corrigé</button>';
  }
  if(showConfirm)return '<section class="reveal"><h1>Voir le corrigé ?</h1><p>'+(practicing()?'Cette question comptera comme travaillée avec aide.':'Ce défi comptera dans ta série comme travaillé avec aide.')+'</p><button class="primary" data-act="reveal">Lire le corrigé</button><button class="quiet-action" data-act="continue">Continuer à chercher</button></section>';
  return questionBlock(ex)+'<form id="form">'+answerInput(ex,d)+'<p class="feedback" role="status">'+esc(feedback)+'</p><button class="primary" type="submit">'+(ex.mode==='written'?'Comparer au corrigé':'Vérifier')+'</button></form>'+
    '<details class="fold assistance"><summary>Aide et documents</summary><button class="assist-action" data-act="ask-correction">Voir le corrigé</button>'+sourceLink(ex)+'</details>';
}
let returnPage='home';
function result() {
  const ex=exerciseFor(reviewed), item=historyDays[reviewed], solved=item.status==='solved';
  return '<div class="result-banner '+(solved?'success':'guided')+'">'+icon(solved?'check':'book',21)+'<b>'+(solved?'Défi résolu !':'Défi travaillé avec le corrigé')+'</b></div>'+
    (localStorage.getItem('writing:'+reviewed)?'<section class="written-review"><h2>Ta réponse</h2><p>'+esc(localStorage.getItem('writing:'+reviewed))+'</p></section>':'')+correction(ex)+'<p class="note">'+(ex.archive?'Sujet · Geipi Polytech ':'')+esc(ex.source)+'</p>'+reviewPrompt(ex)+'<button class="primary" data-go="'+returnPage+'">'+(returnPage==='stats'?'Retour au calendrier':'Terminer')+'</button>';
}
function refreshUpdate() {
  const version=native?.updateVersion?.();
  $('#app-update').hidden=!(version && (screen==='home' || screen==='courses'));
  if(version) $('#app-update-version').textContent='Math-Ping '+version+' · Téléchargée en Wi-Fi';
  const button=$('#update-action');
  if(!button) return;
  const messages={checking:'Recherche en cours sur le Wi-Fi…',current:'Tu as la dernière version.',wifi:'Connecte-toi à un réseau Wi-Fi avec accès à Internet, puis réessaie.',error:'La vérification a échoué. Tu peux réessayer.'};
  $('#update-status').textContent=version?'Math-Ping '+version+' est prête à installer.':messages[manualUpdateStatus] || 'La recherche et le téléchargement utilisent le Wi-Fi.';
  button.dataset.act=version?'install-update':'check-update';
  button.textContent=version?'Installer la mise à jour':'Vérifier maintenant';
  button.disabled=!version && manualUpdateStatus==='checking';
}
function render() {
  const reminderOpen=screen==='stats' && $('#reminder-prefs')?.open;
  const updatesOpen=screen==='stats' && $('#update-prefs')?.open;
  const isTask=screen==='exercise'||screen==='result'||practicing();
  $('#header').innerHTML=isTask?'<button class="round" data-act="back" aria-label="Retour">'+icon('left',20)+'</button><b>'+(practicing()?'Révision libre · '+(practice.session.count+(screen==='practice'?1:0)):cap(fullDate(reviewed)))+'</b>'+((screen==='exercise' || screen==='practice') && !showConfirm?'<button class="scratch-shortcut" data-act="board" aria-label="Ouvrir le brouillon">'+icon('pen',18)+'<span>Brouillon</span></button>':'<span class="header-spacer"></span>'):header(Core.stats(historyDays,day));
  $('#header').className=isTask?'task-head':'';
  $('#main').innerHTML=({home,courses:coursePicker,library,stats:statsPage,exercise,result,practice:exercise,practiceResult}[screen])();
  if($('#update-prefs')) $('#update-prefs').open=!!updatesOpen;
  refreshUpdate();
  $('#nav').hidden=isTask || screen==='courses'; $('#nav').innerHTML=$('#nav').hidden?'':navigation();
  $('#main').classList.toggle('task',isTask);
  $('#main').dataset.screen=screen;
  if(screen==='courses') $('.course-list').onchange=e=>{
    pendingInterests=[...document.querySelectorAll('[data-course]:checked')].map(input=>input.dataset.course);
    $('.course-save').disabled=!pendingInterests.length;
    Feedback.sound(e.target.checked?'select':'deselect');
  };
  if(screen==='library' && $('#session-year')) $('#session-year').onchange=e=>{libraryTopic=null;libraryYear=e.target.value==='auto'?'auto':Number(e.target.value);render();};
  if(screen==='stats') {
    $('#reminder-prefs').open=!!reminderOpen;
    $('#toggle').onclick=()=>{const c=settings();changeReminder(!(c.enabled&&c.permitted),c.hour,c.minute);};
    $('#hour').onchange=e=>{if(!e.target.value)return;const [h,m]=e.target.value.split(':').map(Number);changeReminder(settings().enabled,h,m);};
  }
  if((screen==='exercise' || screen==='practice') && $('#form')) {
    const field=$('#answer'), verify=$('#form [type=submit]');
    const requiresAnswer=currentExercise().mode!=='written';
    verify.disabled=requiresAnswer && !draft().value.trim();
    const updateAnswer=value=>{
      saveDraft({...draft(),value});
      verify.disabled=requiresAnswer && !value.trim();
      $('#main .feedback').textContent='';
    };
    if(field) field.oninput=()=>updateAnswer(field.value);
    else document.querySelectorAll('input[name=option]').forEach(r=>r.onchange=()=>{const value=r.type==='checkbox'?[...document.querySelectorAll('input[name=option]:checked')].map(n=>n.value).join(''):r.value;updateAnswer(value);});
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
  Feedback.result(status==='solved'?'daily':'guided');
}
function submit() {
  const ex=currentExercise(), d=draft();
  if(ex.mode==='written'){
    saveDraft({...d,value:$('#answer').value,attempts:d.attempts+1,comparing:true});
    document.activeElement?.blur();
    navTo(screen);
    $('#compare-title').focus({preventScroll:true});
    return;
  }
  if(!d.value.trim()) feedback='Saisis ou choisis une réponse pour vérifier.';
  else if(!ex.choices && !Core.ratio(d.value)) feedback='Écris un nombre, par exemple −2 ou 3/4.';
  else {
    d.attempts++; saveDraft(d);
    if(Core.check(ex,d.value)){finish('solved');return;}
    feedback='Pas encore. Reprends ton calcul ou consulte le corrigé.';
  }
  $('#main .feedback').textContent=feedback;
  Feedback.retry();
}
document.addEventListener('click',e=>{
  const topic=e.target.closest('summary[data-topic]');
  if(topic && !topic.nextElementSibling.childElementCount){
    const rows=[...coursePool().values()].filter(ex=>ex.topic===topic.dataset.topic && (libraryYear==='auto'?!ex.archive:ex.year===libraryYear));
    topic.nextElementSibling.innerHTML=libraryRows(rows);
  }
  const btn=e.target.closest('button'); if(!btn || btn.disabled)return;
  if(btn.dataset.source){openSource(btn.dataset.source);return;}
  if(btn.dataset.paper){libraryId=btn.dataset.paper;libraryTopic=Catalog.items.get(libraryId).topic;navTo('library');return;}
  if(btn.dataset.go){if(btn.dataset.go==='library')libraryId=null;navTo(btn.dataset.go);return;}
  if(btn.dataset.review){reviewed=btn.dataset.review;returnPage='stats';navTo('result');return;}
  if(btn.dataset.month){const d=Core.local(calendar+'-01');d.setMonth(d.getMonth()+Number(btn.dataset.month));calendar=Core.key(d).slice(0,7);render();return;}
  switch(btn.dataset.act){
    case 'sound': {
      const enable=!Feedback.enabled();
      localStorage.setItem('sounds-v1',enable?'on':'off');
      btn.setAttribute('aria-checked',String(enable));
      if(enable) Feedback.sound('select');
      break;
    }
    case 'save-interests': saveInterests();break;
    case 'check-update': manualUpdateStatus='checking';refreshUpdate();native.checkForUpdate();break;
    case 'install-update': native?.installReadyUpdate?.();break;
    case 'library-back': libraryId=null;navTo('library');break;
    case 'practice': startPractice();break;
    case 'practice-next': startPractice(true);break;
    case 'practice-end': practice.session=null;persistPractice();navTo('home');break;
    case 'self-solved': finish('solved');break;
    case 'start': returnPage='home';start();break;
    case 'resume': {const previous=unfinished();if(previous){returnPage='home';start(previous);}break;}
    case 'back': goBack();break;
    case 'board': closeSheet=openBoard(practicing()?courseKey('free')+':'+practice.total:reviewed,()=>{closeSheet=null;document.querySelector('[data-act=board]')?.focus();});break;
    case 'ask-correction': showConfirm=true;render();window.scrollTo(0,0);document.querySelector('[data-act=reveal]').focus();break;
    case 'continue': showConfirm=false;render();document.querySelector('.assistance summary')?.focus();break;
    case 'reveal': finish('guided');break;
  }
});
function goBack(){
  const moreTools=$('#more-tools');
  if(moreTools?.open){moreTools.open=false;moreTools.querySelector('summary').focus();return true;}
  if(closeSheet){closeSheet();return true;}
  if(screen==='library' && libraryId){libraryId=null;navTo('library');return true;}
  if(showConfirm){showConfirm=false;render();return true;}
  if((screen==='exercise' || screen==='practice') && draft().comparing){
    saveDraft({...draft(),comparing:false});
    navTo(screen);
    $('#form')?.scrollIntoView({block:'center'});
    return true;
  }
  if(screen==='courses'){
    if(!interests.length) return false;
    navTo('stats');return true;
  }
  if(screen==='home') return false;
  navTo(screen==='result'?returnPage:'home');return true;
}
function refreshDay(){
  const now=Core.key(new Date());
  if(now!==day){day=now;calendar=now.slice(0,7);loadHistory();if(screen!=='exercise' && screen!=='result' && !practicing())render();return;}
  loadHistory();if(!closeSheet && screen!=='exercise' && screen!=='practice')render();
}
function openDaily(){refreshDay();if(closeSheet)closeSheet();returnPage='home';if(!interests.length){dailyAfterChoice=true;return;}start();}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDay();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')goBack();});
function animatePage(){
  if(!Feedback.reduced()) $('#main').animate([{opacity:.75,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:170,easing:'ease-out'});
}
function watchMidnight(){
  const next=new Date();next.setHours(24,0,0,80);
  setTimeout(()=>{refreshDay();watchMidnight();},Math.max(100,next-Date.now()));
}
watchMidnight();
loadHistory();importLegacy(historyDays);render();


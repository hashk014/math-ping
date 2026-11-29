// One snapshot keeps the question, answer, deck and counters consistent across restarts.
function loadPractice() {
  const saved=JSON.parse(localStorage.getItem(courseKey('practice-v1')) || 'null');
  if(!saved) return {remaining:[],total:0,solved:0,session:null,courseDeck:true};
  if(interests.length===1 && interests[0]==='geipi' && !saved.courseDeck){
    if(saved.remaining.length){
      for(const ex of coursePool().values()){
        if(ex.level || (!ex.archive && !saved.hasAutomatismes)) saved.remaining.push(ex.id);
      }
    }
    saved.courseDeck=true;
    localStorage.setItem(courseKey('practice-v1'),JSON.stringify(saved));
  }
  return saved;
}
let practice=interests.length?loadPractice():null;

function persistPractice() {
  localStorage.setItem(courseKey('practice-v1'), JSON.stringify(practice));
}
function practicing() {
  return screen==='practice' || screen==='practiceResult';
}
function dealPractice() {
  const daily = exerciseFor(day).id;
  const previous = practice.session.item?.id;
  const fresh=!practice.remaining.length;
  if(fresh) practice.remaining=[...coursePool().keys()];
  let available=practice.remaining.filter(id=>id!==daily && (!fresh || id!==previous));
  if(!available.length) available=practice.remaining;
  const id=Catalog.draw(available);
  practice.remaining.splice(practice.remaining.indexOf(id),1);
  practice.session.item = {id, value:'', attempts:0, status:null};
  persistPractice();
}
function startPractice(next=false) {
  if (!practice.session) practice.session = {count:0, solved:0, item:null};
  if (!practice.session.item || (next && practice.session.item.status)) dealPractice();
  navTo(practice.session.item.status ? 'practiceResult' : 'practice');
}
function finishPractice(status) {
  const session = practice.session;
  if (!session.item.status) {
    session.item.status=status;
    session.count++;
    practice.total++;
    if (status==='solved') { session.solved++; practice.solved++; }
    persistPractice();
  }
  navTo('practiceResult');
  Feedback.result(status==='solved'?'solved':'guided');
}
function practiceResult() {
  const {item,count,solved}=practice.session;
  const ex=Catalog.items.get(item.id), alone=item.status==='solved';
  return '<div class="result-banner '+(alone?'success':'guided')+'">'+icon(alone?'check':'book',20)+'<b>'+(alone?'Question résolue !':'Question travaillée avec aide')+'</b></div>'+
    '<p class="session-count">'+count+' question'+(count>1?'s':'')+' dans cette session · '+solved+' sans aide</p>'+
    (ex.mode==='written' && item.value?'<section class="written-review"><h2>Ta réponse</h2><p>'+esc(item.value)+'</p></section>':'')+correction(ex)+reviewPrompt(ex)+'<button class="primary" data-act="practice-next">Question suivante</button><button class="quiet-action" data-act="practice-end">Terminer ma session</button>';
}

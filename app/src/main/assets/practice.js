// One snapshot keeps the question, answer, deck and counters consistent across restarts.
const practice = JSON.parse(localStorage.getItem('practice-v1') || 'null') ||
  {remaining:[], total:0, solved:0, session:null};
// Extend an existing 1.2 deck without changing its current question or replaying old ones.
if (!practice.hasAutomatismes) {
  if(practice.remaining.length) {
    for(const ex of Catalog.items.values()) if(!ex.archive) practice.remaining.push(ex.id);
  }
  practice.hasAutomatismes=true;
  persistPractice();
}

function persistPractice() {
  localStorage.setItem('practice-v1', JSON.stringify(practice));
}
function practicing() {
  return screen==='practice' || screen==='practiceResult';
}
function dealPractice() {
  const daily = exerciseFor(day).id;
  const previous = practice.session.item?.id;
  let available = practice.remaining.filter(id=>id!==daily);
  if (!available.length) {
    practice.remaining = [...Catalog.items.keys()].filter(id=>id!==daily);
    available = practice.remaining.filter(id=>id!==previous);
  }
  const id = available[Math.floor(Math.random()*available.length)];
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
}
function practiceEntry() {
  const label=practice.session?'Reprendre ma session':'Révision libre';
  return '<button class="settings-row practice-entry" data-act="practice"><i>'+icon('book',20)+'</i><span><strong>'+label+'</strong><small>Enchaîner les questions à mon rythme</small></span>'+icon('right',17)+'</button>';
}
function practiceResult() {
  const {item,count,solved}=practice.session;
  const ex=Catalog.items.get(item.id), alone=item.status==='solved';
  return '<div class="result-banner '+(alone?'success':'guided')+'">'+icon(alone?'check':'book',20)+'<b>'+(alone?'Question résolue !':'Question travaillée avec aide')+'</b></div>'+
    '<p class="session-count">'+count+' question'+(count>1?'s':'')+' dans cette session · '+solved+' sans aide</p>'+
    '<button class="primary" data-act="practice-next">Question suivante'+icon('arrow',19)+'</button>'+
    '<button class="plain" data-act="practice-end">Terminer ma session</button>'+questionBlock(ex)+
    (ex.mode==='written' && item.value?'<section class="written-review"><h2>Ta réponse</h2><p>'+esc(item.value)+'</p></section>':'')+correction(ex);
}

const {test}=require('node:test');
const assert=require('node:assert/strict');
global.Catalog=require('../app/src/main/assets/catalog.js');
const Core=require('../app/src/main/assets/core.js');
const Paper=require('../app/src/main/assets/paper-space.js');
const counts=[49,35,57,51,51,51];
for(let year=2021;year<=2026;year++) require('../app/src/main/assets/bank/'+year+'.js');
require('../app/src/main/assets/bank/automatismes.js');
test('every numbered answerable item has its own source, prompt and worked correction',()=>{
  const all=[...Catalog.items.values()].filter(ex=>ex.archive);
  assert.deepEqual(counts,counts.map((_,i)=>all.filter(ex=>ex.year===2021+i).length));
  assert.equal(all.length,294);
  for(const ex of Catalog.items.values()){
    assert.ok(ex.steps.length>=2 && ex.steps.every(step=>step.trim()),ex.id);
    assert.notEqual(ex.steps[0],ex.steps[1],ex.id);
  }
  for(const ex of all){
    assert.ok(ex.ask && ex.lead && ex.steps[0].trim() && ex.page>=2 && ex.page<=5,ex.id);
    if(ex.mode==='letters') for(const letter of ex.answer) assert.ok(ex.choices[letter.charCodeAt(0)-65],ex.id);
    if(ex.mode==='choice')assert.ok(ex.choices.includes(ex.answer),ex.id);
    if(ex.mode==='number')assert.ok(Core.ratio(ex.answer),ex.id);
  }
});
test('unanswered work stays reserved, missed dates consume nothing and two complete rounds do not repeat',()=>{
  const dates={}, history={};
  const date=i=>Core.fromOrdinal(Core.ordinal('2026-11-28')+i*3);
  for(let round=1;round<=2;round++){
    const size=Catalog.items.size, seen=new Set(),offset=(round-1)*(size+6);
    for(let i=0;i<size;i++){
      const day=date(offset+i),choice=Catalog.next(day,dates,history,'a');
      assert.equal(choice.round,round);
      assert.ok(!seen.has(choice.id));seen.add(choice.id);
      dates[day]={round,id:choice.id};
      assert.deepEqual(Catalog.next(day,dates,history,'a'),choice);
      if(i)history[day]={status:i%2?'solved':'guided'};
    }
    const pending=Catalog.next(date(offset+size+5),dates,history,'a');
    assert.equal(pending.date,date(offset));
    history[pending.date]={status:'guided'};
    assert.equal(Catalog.session(dates,history).round,round+1);
  }
});
test('daily previews stay stable and visit every unseen question before recycling unstarted previews',()=>{
  const previews={round:1,seen:{}};
  let firstId;
  for(let i=0;i<Catalog.items.size;i++){
    const day=Core.fromOrdinal(Core.ordinal('2026-11-28')+i);
    const pick=Catalog.next(day,{},{},'preview',previews);
    if(!i) firstId=pick.id;
    assert.equal(previews.seen[pick.id],undefined);
    previews.seen[pick.id]=day;
    assert.deepEqual(Catalog.next(day,{},{},'preview',previews),pick);
  }
  assert.equal(Catalog.next('2028-01-01',{},{},'preview',previews).id,firstId);
});
test('all published formulae compile offline with accessible MathML',()=>{
  const katex=require('../app/src/main/assets/katex/katex.min.js');
  const unique=new Set();
  for(const ex of Catalog.items.values()){
    for(const text of [ex.lead,ex.ask,ex.answer,...ex.steps,...(ex.choices||[])]){
      const parts=text.split('$');
      assert.equal(parts.length%2,1,ex.id);
      for(let i=1;i<parts.length;i+=2) unique.add(parts[i]);
    }
  }
  assert.ok(unique.size>1000);
  for(const tex of unique) assert.match(katex.renderToString(tex,{strict:'error'}),/<math\b/);
});
test('the 24 no-calculator methods each have four distinct prompts and exact answers',()=>{
  const keys=[
    [99,399,899,2499],['1/6','1/12','1/20','1/30'],[3,4,5,6],[3,4,5,6],
    [1,4,9,16],[10,13,16,19],[2,3,4,5],[2,3,5,7],[4,5,6,7],[6,9,12,15],
    [5,7,9,11],[1,-1,0,'3/2'],[4,5,6,7],[8,9,10,11],[6,8,10,12],
    [6,8,10,12],[3,2,1,0],[8,12,16,20],[30,45,60,75],['1/6','1/4','1/3','5/12'],
    ['3/4','7/8','15/16','31/32'],['1/6','1/10','1/15','1/21'],[0,1,2,3],[5,7,9,11]
  ].flat();
  const added=[...Catalog.items.values()].filter(ex=>!ex.archive);
  assert.equal(added.length,keys.length);
  assert.equal(new Set(added.map(ex=>ex.ask)).size,keys.length);
  added.forEach((ex,i)=>assert.ok(ex.steps[0] && Core.check(ex,String(keys[i])),ex.id));
});
test('vector camera preserves new pen movements at 1500 successive binary zoom levels',()=>{
  let view=Paper.origin();
  for(let i=0;i<1500;i++)view=Paper.transform(view,87,63,87,63,2);
  assert.equal(view.level,1500);
  const mark=Paper.at(view,95.25,-31.5);
  assert.equal(Paper.displacement(mark,view,'x'),95.25);
  assert.equal(Paper.displacement(mark,view,'y'),-31.5);
  view=Paper.transform(view,95.25,-31.5,120.25,-55.5,1);
  assert.equal(Paper.displacement(mark,view,'x'),120.25);
  assert.equal(Paper.displacement(mark,view,'y'),-55.5);
});

const {test}=require('node:test');
const assert=require('node:assert/strict');
const Core=require('../app/src/main/assets/core.js');
const katex=require('../app/src/main/assets/katex/katex.min.js');
global.Catalog=require('../app/src/main/assets/catalog.js');
for(let y=2021;y<=2026;y++) require('../app/src/main/assets/bank/'+y+'.js');
require('../app/src/main/assets/bank/automatismes.js');
global.Courses=require('../app/src/main/assets/courses.js');
for(const level of Courses.pools.keys()) require('../app/src/main/assets/bank/'+level+'.js');

const expected={
  seconde:(n,a,b)=>[(2*a+1)+'/'+(2*b), n+3*a, a-b, n+2, b+1, -a*b, b-2*a, n,
    (b-a)+'/2', -(a+b), a*b, a*b, n+4, n+3, b+'/'+(a+b), a+b],
  premiere:(n,a,b)=>[a*a-4*b,-n,a-b,2*a*b+1,a+2*b,2*n+2,n-3*b,b,b,n-1,2*a-b,
    a*a+b*b,a+'/'+(a+b),'1/'+(a*b),(a-b)+'/2',[1,0,-1,0][n%4]],
  terminale:(n,a,b)=>[a-b,b-a,a+b,6*b-2*a,2*(a+b),a+b,a+b,a+'/'+b,(a*b)+'/'+(a-1),
    b,n,(n+2)*(n+1)/2,10-a-2*b,a*b,b,(a*b)+'/'+(b-1)],
  geipi:(n,a,b)=>[(10*a-b)*(10*a+b),b+'/'+(a+b),(b+1)+'/'+(a*(a+b+1)),3*a-2*b,
    1+a*b,a+'/'+b,2*a*b,b+'/'+(a+b),(a*b)+'/'+((a+b)*(a+b-1)),b,-(a+2*b),b]
};
test('mixed interests draw from the union, with no duplicate course or exercise',()=>{
  const pool=Courses.combine(['geipi','terminale','geipi']);
  assert.equal(pool.size,1062);
  assert.deepEqual(Courses.selection(['geipi','terminale']),['terminale','geipi']);
  const entries={}, history={}, seen=new Set();
  for(let i=0;i<pool.size;i++){
    const day=Core.fromOrdinal(22000+i), pick=Catalog.next(day,entries,history,{},pool);
    assert.ok(pool.has(pick.id) && !seen.has(pick.id));
    seen.add(pick.id); entries[day]=pick; history[day]={status:'solved'};
  }
  assert.equal(Catalog.session(entries,history,pool).round,2);
});
for(const [level,pool] of Courses.pools){
  test(level+' contains 384 distinct automatismes with exact corrections and offline maths',()=>{
    const autos=[...pool.values()].filter(ex=>!ex.archive);
    assert.equal(autos.length,384);
    assert.equal(new Set(autos.map(ex=>ex.ask)).size,384);
    const tex=new Set();
    autos.filter(ex=>ex.level).forEach((ex,index)=>{
      const i=index%24;
      assert.ok(Core.check(ex,String(expected[level](i+1,2+i%6,2+Math.floor(i/6))[Math.floor(index/24)])),ex.id);
      assert.ok(ex.steps.length===2 && ex.steps.every(Boolean));
      for(const text of [ex.ask,...ex.steps]){
        const parts=text.split('$');
        assert.equal(parts.length%2,1,ex.id);
        for(let j=1;j<parts.length;j+=2) tex.add(parts[j]);
      }
    });
    for(const formula of tex) katex.renderToString(formula,{strict:'error'});
  });
  test(level+' completes its own daily round even with history from a different course',()=>{
    const foreign=[...Courses.pools.get(level==='seconde'?'premiere':'seconde').keys()][0];
    const entries={'2025-01-01':{id:foreign,round:7}}, history={'2025-01-01':{status:'solved'}};
    const seen=new Set();
    for(let n=0;n<pool.size;n++){
      const date=Core.fromOrdinal(Core.ordinal('2026-01-01')+n);
      const pick=Catalog.next(date,entries,history,{},pool);
      assert.ok(pool.has(pick.id) && !seen.has(pick.id));
      assert.equal(pick.round,1);
      seen.add(pick.id);entries[date]=pick;history[date]={status:'solved'};
    }
    assert.equal(Catalog.session(entries,history,pool).round,2);
  });
}

const {test} = require('node:test');
const assert = require('node:assert/strict');
global.Core = require('../app/src/main/assets/core.js');
const Exercises = require('../app/src/main/assets/exercises.js');
const base = Core.ordinal('2026-11-28');

test('the full v1 rotation has valid, answerable questions and weekly variety', () => {
  const topics = new Set(), prompts = new Set(), years = new Set();
  for (let i = 0; i < 24*Exercises.families; i++) {
    const day = Core.fromOrdinal(base+i), ex = Exercises.forDay(day);
    assert.deepEqual(ex, Exercises.forDay(day));
    assert.ok(ex.steps.length >= 2 && ex.ask && ex.lead);
    assert.ok(Core.check(ex, ex.answer));
    assert.ok(!Core.check(ex, ''));
    if(ex.choices) {
      assert.equal(new Set(ex.choices).size, ex.choices.length);
      assert.ok(ex.choices.includes(ex.answer));
    }
    assert.ok(!JSON.stringify(ex).match(/NaN|undefined|Infinity/));
    topics.add(ex.topic); years.add(ex.source.slice(0,4));
    prompts.add([ex.lead,ex.formula,ex.ask].join(' '));
    assert.notEqual(ex.title, Exercises.forDay(Core.fromOrdinal(base+i+1)).title);
  }
  assert.equal(years.size, 6); assert.equal(topics.size,5);
  assert.ok(prompts.size >= 365, 'at least one year of distinct questions');
});
test('grading understands French numbers, equivalent fractions and signed values', () => {
  for(const x of ['−0,5','-1 / 2','2/-4']) assert.ok(Core.check({answer:'-1/2'},x));
  for(const x of ['1/0','','1+1','a','-0.51','Infinity']) assert.ok(!Core.check({answer:'-1/2'},x));
  assert.ok(!Core.check({answer:'1/3'},'0,3333333333333333'));
  assert.ok(!Core.check({answer:'0'},'0,0000000000001'));
});
test('the twelve adapted papers retain their exact worked answers', () => {
  const expected = ['48','1/2','1','9/8','11/6','1/2','-1','1/5','-1','3/5','0','0'];
  expected.forEach((answer, i) => {
    const exercise = Exercises.forDay(Core.fromOrdinal(base + 32*i));
    assert.equal(exercise.archive, true);
    assert.equal(exercise.answer, answer);
  });
});
test('streaks span months, leap day and clock changes and survive until tonight', () => {
  const days={'2024-02-28':{status:'guided'},'2024-02-29':{status:'solved'},'2024-03-01':{status:'solved'}};
  assert.deepEqual(Core.stats(days,'2024-03-02'),{total:3,solved:2,best:3,streak:3});
  assert.equal(Core.stats(days,'2024-03-03').streak,0);
  assert.equal(Core.ordinal('2026-03-30')-Core.ordinal('2026-03-28'),2);
  assert.equal(Core.stats({},'2026-11-28').streak,0);
});


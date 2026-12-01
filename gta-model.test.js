const test=require('node:test');
const assert=require('node:assert/strict');
const {calculate,defaults}=require('./gta-model.js');

test('default city results match the original model',()=>{
  const expected=[
    [454124,190803,50],
    [482614,217128,200],
    [596288,194852,1066],
    [593558,201803,1006]
  ];
  defaults.cities.forEach((city,i)=>{
    const result=calculate(defaults.global,city);
    assert.deepEqual([result.fair,result.needed,result.monthly.left].map(Math.round),expected[i]);
  });
  const scarborough=calculate(defaults.global,defaults.cities[0]);
  assert.deepEqual(scarborough.sensitivity.map(item=>Math.round(item.price)),[490276,454124,421470,392021]);
  assert.deepEqual(scarborough.projection.map(item=>Math.round(item.price)),[454124,476318,499421,523472,548508,574572]);
});

test('zero income produces a zero supported price without losing fixed costs',()=>{
  const result=calculate(defaults.global,{...defaults.cities[0],income:0});
  assert.equal(result.fair,0);
  assert.equal(result.monthly.housing,defaults.global.fixed);
  assert.ok(Number.isFinite(result.needed));
});

test('other debt constrains the price while groceries affect only cash left',()=>{
  const city=defaults.cities[0],base=calculate(defaults.global,city);
  const debt=calculate({...defaults.global,debt:1500},city);
  const groceries=calculate({...defaults.global,grocery:defaults.global.grocery+100},city);
  assert.equal(debt.binding,'total debt limit');
  assert.ok(debt.fair<base.fair);
  assert.equal(groceries.fair,base.fair);
  assert.equal(groceries.monthly.left,base.monthly.left-100);
});

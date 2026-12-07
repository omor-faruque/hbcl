const test=require('node:test');
const assert=require('node:assert/strict');
const {rank}=require('./compare-model.js');

test('ranks by price by default, then includes tax and optional condo fees over time',()=>{
  const homes=[
    {address:'Detached',price:'500000',tax:'6000'},
    {address:'Semi',price:'510000',tax:'2000',condo:'100'},
    {address:'Townhouse',price:'520000',tax:'0'}
  ];
  assert.deepEqual(rank(homes,0).map(x=>x.index),[0,1,2]);
  const results=rank(homes,5);
  assert.deepEqual(results.map(x=>x.index),[2,1,0]);
  assert.deepEqual(results.map(x=>x.total),[520000,526000,530000]);
  assert.equal(results[1].annual,3200);
});

test('excludes incomplete or invalid homes instead of treating missing tax as zero',()=>{
  const homes=[
    {address:'A',price:'500000',tax:'0'},
    {address:'B',price:'400000',tax:''},
    {address:' ',price:'400000',tax:'1000'},
    {address:'D',price:'0',tax:'1000'},
    {address:'E',price:'400000',tax:'1000',condo:'-1'},
    {address:'F',price:'Infinity',tax:'1000'}
  ];
  assert.deepEqual(rank(homes,0).map(x=>x.index),[0]);
});

test('ties share a rank and invalid horizons do not produce results',()=>{
  const homes=[
    {address:'A',price:'100',tax:'0'},
    {address:'B',price:'100',tax:'0'},
    {address:'C',price:'200',tax:'0'}
  ];
  assert.deepEqual(rank(homes,0).map(x=>x.rank),[1,1,3]);
  for(const years of [-1,1.5,51,NaN])assert.equal(rank(homes,years),null);
});

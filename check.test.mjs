import assert from 'node:assert/strict'
import test from 'node:test'
import {quote,checkBreaks} from './check.mjs'
const config={unit:6500,threshold:10,discount:1500}
test('all units discount drops by £32.50 at ten',()=>{
  assert.deepEqual(checkBreaks(n=>quote(n,config),[10]),[{at:10,before:58500,on:55250,after:60775,drop:3250}])
})
test('marginal price discounts only unit ten onwards',()=>{
  assert.equal(quote(10,{...config,mode:'marginal'}),64025)
  assert.equal(quote(11,{...config,mode:'marginal'}),69550)
})
test('flat delivery, exact tie, 100% discount and half penny rounding',()=>{
  assert.equal(quote(10,{...config,delivery:700,discount:1000}),59200)
  assert.equal(quote(10,{...config,delivery:700,discount:10000}),700)
  assert.equal(quote(3,{unit:1,threshold:2,discount:5000}),2)
})
test('a later delivery cliff and duplicate thresholds',()=>{
  assert.deepEqual(checkBreaks(n=>n*100+(n<=5?800:0),[5,5,6]).map(x=>x.drop),[700,700])
})
test('rejects unsafe money and malformed input',()=>{
  for(const discount of [-1,10001,0.5,NaN]) assert.throws(()=>quote(10,{...config,discount}))
  assert.throws(()=>checkBreaks(()=>undefined,[10]))
  assert.throws(()=>checkBreaks(()=>1,[1]))
  assert.throws(()=>quote(Number.MAX_SAFE_INTEGER,config))
})

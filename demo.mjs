import {quote,checkBreaks} from './check.mjs'
const order={unit:6500,threshold:10,discount:1500}
console.table(['all','marginal'].map(mode=>({mode,...checkBreaks(n=>quote(n,{...order,mode}),[10])[0]})))

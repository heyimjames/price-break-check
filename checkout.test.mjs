import test from 'node:test'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {quote} from './check.mjs'
const script=readFileSync(new URL('checkout.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0]
test('print sheet agrees with the reference calculator',()=>{
for(const [price,q,r] of [[65,10,15],[0.01,2,50],[97.18,6,0],[99999,9999,99.99],[4,8,100],[55,4,25]]){
 const data=[], output={}
 const elements={form:{checkValidity:()=>true,querySelectorAll:()=>[price,q,r].map(valueAsNumber=>({valueAsNumber}))},output,tbody:{insertRow(){let row=[];data.push(row);return {insertCell(){let cell={};row.push(cell);return cell}}}}}
 runInNewContext(script,{document:{querySelector:key=>elements[key]}})
 assert.deepEqual(data.map(row=>row.map(c=>c.textContent)),[q-1,q,q+1].map(n=>[n,...['all','marginal'].map(mode=>'£'+(quote(n,{unit:Math.round(price*100),threshold:q,discount:Math.round(r*100),mode})/100).toFixed(2))]))
}
})

// Values are integer minor units. A discount of 1500 basis points means 15%.
export function quote(units, {unit, threshold, discount, delivery=0, mode='all'}) {
  for (const n of [units,unit,threshold,discount,delivery]) {
    if (!Number.isSafeInteger(n) || n < 0) throw new RangeError('Expected non-negative safe integers')
  }
  if (units<1 || threshold<2 || unit<1 || discount>10000 || !['all','marginal'].includes(mode))
    throw new RangeError('Invalid quantity, threshold, discount, price or mode')
  const full = mode==='all' ? (units<threshold?units:0) : Math.min(units,threshold-1)
  const subtotal = BigInt(unit) * (BigInt(full)*10000n + BigInt(units-full)*BigInt(10000-discount))
  const total = (subtotal+5000n)/10000n + BigInt(delivery)
  if (total>BigInt(Number.MAX_SAFE_INTEGER)) throw new RangeError('Quote exceeds safe integer limit')
  return Number(total)
}

// Pass your actual checkout function here. Any delivery or tax rules belong inside it.
export function checkBreaks(total, thresholds) {
  const rows=[]
  for(const at of new Set(thresholds)) {
    if (!Number.isSafeInteger(at) || at<2 || at>=Number.MAX_SAFE_INTEGER) throw new RangeError('Invalid break')
    const amounts=[at-1,at,at+1].map(q=>total(q))
    if(!amounts.every(n=>Number.isSafeInteger(n)&&n>=0)) throw new TypeError('Return a non-negative total in minor units')
    const [before,on,after]=amounts
    rows.push({at,before,on,after,drop:Math.max(0,before-on,on-after)})
  }
  return rows
}

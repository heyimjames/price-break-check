# When ten costs less than nine

A web studio quoting a bulk order at £65 per item gets a curious result. At ten items, the client wants 15% off. Ask which of these they intend before you ship the calculator.

| Quantity | Discount on the whole basket | Discount from unit ten onwards |
| ---: | ---: | ---: |
| 9 | £585.00 | £585.00 |
| 10 | £552.50 | £640.25 |
| 11 | £607.75 | £695.50 |

[Try the numbers in your browser and export a CSV](https://tallyandspine-tools.vercel.app/bulk-discount-calculator/?utm_source=github&utm_medium=readme&utm_campaign=price_break). No account needed.

## Test your own checkout

Run `node demo.mjs` and `node --test *.test.mjs` with Node 20 or newer. No packages to install. All values are integer pennies or cents.

In your own tests, pass a synchronous function that returns the final cost for a quantity. Include delivery, discounts and taxes if they affect the final bill.

```js
import { checkBreaks } from './check.mjs'
import assert from 'node:assert/strict'

const checkout = n => n * 6500 + (n < 10 ? 750 : 0)
for (const row of checkBreaks(checkout, [10, 25, 50])) {
  assert.equal(row.drop, 0, JSON.stringify(row))
}
```

Each check covers the quantity before, at and after the break. A positive drop is the largest decrease between adjacent totals in that window. An intentional promotion may be fine. Get the client to approve it explicitly. This is a boundary test, not proof that every quantity is correct.

## Two-minute client handover

1. Send the three quantities and both interpretations of the discount.
2. Confirm whether delivery changes with quantity and whether VAT is included.
3. Agree how fractions of a penny are rounded. The example rounds the discounted subtotal half up once, then adds flat delivery.
4. Keep the agreed totals as regression tests.

Built by Tally & Spine. [See a working florist quote calculator](https://tallyandspine-tools.vercel.app/website-quote-calculator/?utm_source=github&utm_medium=readme&utm_campaign=florist) or [commission a custom website calculator on Fiverr](https://www.fiverr.com/s/NedzwpZ).

## Client review sheet

[Download checkout.html](https://github.com/heyimjames/price-break-check/releases/latest/download/checkout.html) and open it in any modern browser. Change the three inputs, print the comparison and mark the rule you want. The calculation works offline. Nothing is sent to a server. The optional delivery link opens a separate online example with default values.

[Run the boundary test against a Django quote endpoint or a Python function](python/README.md).

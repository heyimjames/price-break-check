# A checkout test for the customer who saves £32.50 by buying one more

A print studio charges £65 per poster and offers 15% off at ten. Nine posters cost £585. Ten cost £552.50 if every poster gets the discount, or £640.25 if only the tenth does. Both implementations can pass a test that checks the discount percentage.

Before launch, ask the shop owner which total to honour. [Compare both rules with your own prices](https://tallyandspine-tools.vercel.app/bulk-discount-calculator/?utm_source=python-guide&utm_medium=example). A deliberate price drop is worth recording in the tests too.

## Three requests per threshold

From this folder run `python -m unittest -v` with Python 3.10 or newer. The helper has no dependencies. Pass a read-only quote function returning the final price in integer pennies.

```python
from breaks import drops

def delivered(quantity):
    return quantity * 100 + (800 if quantity <= 5 else 0)

print(drops(delivered, [5, 6]))
# [Drop(quantity=6, before=1300, after=600)]
```

A £1 item and £8 delivery make five cost £13. At six, free delivery cuts the bill to £6. The helper checks the steps into and out of a threshold, so it catches the drop even if the brief says “above five” and you pass only 5. Overlapping windows share results. A 5 and a 6 together need four calls.

## Test the Django quote endpoint

Run `python django_example.py` with Django 5.2 installed. The example runs entirely in process. It includes a minimal view for these test inputs only. For an existing shop, adapt this method inside a Django TestCase with a fixed test catalogue and customer.

```python
def test_price_breaks(self):
    def total(q):
        response = self.client.get("/quote/", {"quantity": q})
        self.assertEqual(response.status_code, 200)
        return response.json()["total_pence"]

    self.assertEqual(drops(total, [10, 25, 50]), [])
```

If the shop approves the whole-order rule, replace the empty list with `[Drop(10, 58500, 55250)]` and import Drop. That pins the amount and the quantity. A larger accidental drop will still fail.

Use a deterministic quote endpoint with no cart mutations. Freeze delivery zone, currency, tax and time for each case. Repeat with different customer groups. A clean result only covers the requested windows. Keep separate assertions for the approved absolute totals, since a consistently overpriced basket also passes a monotonicity check.

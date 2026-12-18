import unittest
from breaks import Drop, drops


def basket(n):
    return n * 6500 if n < 10 else n * 5525


class Pricing(unittest.TestCase):
    def test_all_items(self):
        self.assertEqual(drops(basket, [10]), [Drop(10, 58500, 55250)])

    def test_marginal(self):
        def tiered(n):
            return min(n, 9) * 6500 + max(n - 9, 0) * 5525
        self.assertEqual(drops(tiered, [10]), [])
        self.assertEqual(tiered(10), 64025)

    def test_delivery_and_overlapping_windows(self):
        calls = []
        def delivered(q):
            calls.append(q)
            return 100 * q + (800 if q <= 5 else 0)
        self.assertEqual(drops(delivered, [6, 5, 5]), [Drop(6, 1300, 600)])
        self.assertEqual(calls, [4, 5, 6, 7])

    def test_reject_ambiguous_values(self):
        for bad in [None, True, -1, 5.5]:
            with self.assertRaises(ValueError):
                drops(lambda n: bad, [2])
        with self.assertRaises(ValueError):
            drops(basket, [1])

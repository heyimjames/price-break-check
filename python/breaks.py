"""Test the total customers actually pay, in integer minor units."""
from dataclasses import dataclass
from typing import Callable, Iterable


@dataclass(frozen=True)
class Drop:
    quantity: int
    before: int
    after: int

    @property
    def saving(self):
        return self.before - self.after


def drops(total: Callable[[int], int], thresholds: Iterable[int]) -> list[Drop]:
    """Inspect both sides of every threshold. Evaluate each quantity once."""
    edges = set()
    for n in thresholds:
        if type(n) is not int or n < 2:
            raise ValueError("Thresholds must be whole quantities of two or more")
        edges.update((n, n + 1))
    amounts = {}
    for q in sorted(edges | {n - 1 for n in edges}):
        amount = total(q)
        if type(amount) is not int or amount < 0:
            raise ValueError(f"Expected nonnegative integer minor units at {q}")
        amounts[q] = amount
    return [Drop(q, amounts[q - 1], amounts[q]) for q in sorted(edges)
            if amounts[q] < amounts[q - 1]]

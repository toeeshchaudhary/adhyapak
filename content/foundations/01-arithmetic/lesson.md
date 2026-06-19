# Numbers & Arithmetic

> Every equation you will ever solve for JEE — every projectile, every mole, every integral — bottoms out in four operations you learned as a child: **add, subtract, multiply, divide**. This chapter makes them *automatic and fast*, because speed here buys you minutes in the exam hall.

**Prerequisites:** _none — this is the ground floor._

## The big idea

A **number** is just an answer to the question *"how many?"* Start by counting on your fingers: $1, 2, 3, \dots$ These are the **natural numbers** $\mathbb{N}$. Add $0$ (the count of nothing) and you get the **whole numbers**. Allow "owing" — debts, temperatures below zero, steps backward — and you get the **negative** numbers too. Together:

$$\mathbb{Z} = \{\dots, -3, -2, -1, 0, 1, 2, 3, \dots\}$$

the **integers**. Picture them as evenly spaced points on an infinite line, $0$ in the middle, positives marching right, negatives left. **Almost all of arithmetic is just *moving along this line*.**

## Build-up

### Addition — moving right

$a + b$ means: start at $a$, take $b$ steps to the **right**. $3 + 4$: start at 3, step to 4, 5, 6, 7. Done.

Two properties you'll use without thinking (but should *name*, because they justify every rearrangement you'll ever do):

- **Commutative:** $a + b = b + a$ — order doesn't matter.
- **Associative:** $(a+b)+c = a+(b+c)$ — grouping doesn't matter.

These are *why* you can add a long column in any order. Smart adders pair to tens: $7 + 8 + 3 = (7+3) + 8 = 10 + 8 = 18$.

### Subtraction — moving left

$a - b$ means: start at $a$, take $b$ steps **left**. $5 - 8$ walks past zero into the negatives: $5 - 8 = -3$.

The key unlock: **subtracting is adding the opposite.**

$$a - b = a + (-b)$$

So $5 - 8 = 5 + (-8) = -3$. Once you believe this, signs stop being scary — everything is addition on the number line.

> **Sign rules** (memorise once, then *feel* them):
> $(+)+(+) = +$, $\;(-)+(-) = -$ (same signs: add, keep sign).
> $(+)+(-)$: subtract the smaller size, keep the sign of the bigger. $-9 + 4 = -5$.

### Multiplication — repeated addition

$a \times b$ is "$a$, added to itself $b$ times": $3 \times 4 = 3+3+3+3 = 12$. It's also the **area** of a $3$-by-$4$ grid — that picture explains why $a \times b = b \times a$ (rotate the grid).

Sign rule, and *why* it's true: a negative flips direction. Flip twice and you're back:

$$(-)\times(-) = (+), \qquad (-)\times(+) = (-)$$

$(-2)\times(-3) = +6$. ("The enemy of my enemy is my friend.")

### Division — splitting equally

$a \div b$ asks *"how many groups of $b$ fit into $a$?"* It's the **inverse** of multiplication: $12 \div 4 = 3$ because $3 \times 4 = 12$.

One sacred rule: **you can never divide by $0$.** $a \div 0$ asks "how many zeros add up to $a$?" — no answer exists. This single fact is the seed of *limits, asymptotes, and "not defined"* answers throughout calculus.

### The order of operations — BODMAS

When operations mix, ambiguity is the enemy. The agreed order:

$$\textbf{B}\text{rackets} \to \textbf{O}\text{rders (powers, roots)} \to \textbf{D}\text{ivision/}\textbf{M}\text{ultiplication} \to \textbf{A}\text{ddition/}\textbf{S}\text{ubtraction}$$

So $2 + 3 \times 4 = 2 + 12 = 14$ — **not** $20$. And $2 \times (3+4)^2 = 2 \times 49 = 98$. Division and multiplication share a rank (left to right); same for addition and subtraction.

This connects forward to **factors, primes and the [[found-04-exponents-roots]]** that power everything from $\log$ tables to significant figures.

## Worked examples

**Example 1 — signed arithmetic.** Compute $-7 + 12 - 4 - (-5)$.

Convert every subtraction to "add the opposite":
$$-7 + 12 - 4 + 5 = (12 + 5) - (7 + 4) = 17 - 11 = 6.$$

**Example 2 — BODMAS.** Evaluate $20 - 2 \times (3 + 4) + 6 \div 3$.

Brackets: $3+4 = 7$. Then $\times,\div$: $2\times 7 = 14$, $6\div 3 = 2$. Then left to right:
$$20 - 14 + 2 = 8.$$

**Example 3 — speed trick (pairing).** $\;48 + 27 + 52 + 73 = (48+52) + (27+73) = 100 + 100 = 200.$ Spotting complements-to-100 is a real time-saver in calculation-heavy chapters like [[chem-01-mole-concept]].

## Common traps

- **Sign on subtraction of a negative.** $3 - (-5) = 3 + 5 = 8$, not $-2$. Two minuses make a plus.
- **BODMAS with a leading minus / powers:** $-3^2 = -(3^2) = -9$, but $(-3)^2 = 9$. The bracket decides whether the sign is squared.
- **Dropping a sign while pairing.** When you regroup, every term keeps its own sign — write them out until it's automatic.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Compute $-12 - (-7) + 3$.</summary>

$-12 + 7 + 3 = -2$. (Subtracting $-7$ adds $7$.)

</details>

<details class="check"><summary>Checkpoint 2 — Evaluate $6 + 12 \div 2 \times 3 - 4$.</summary>

$\div,\times$ left to right: $12\div 2 = 6$, $6\times 3 = 18$. Then $6 + 18 - 4 = 20$.

</details>

<details class="check"><summary>Checkpoint 3 — Why is $(-4)\times(-4) = 16$ but $-4^2 = -16$?</summary>

In $(-4)\times(-4)$ both factors are negative → product positive. In $-4^2$, BODMAS does the power *first* ($4^2=16$) then applies the minus → $-16$. The bracket is everything.

</details>

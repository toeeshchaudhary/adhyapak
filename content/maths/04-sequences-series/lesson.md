# Sequences & Series

> When a bank compounds your money, when a ball bounces to ever-smaller heights, when an antibiotic colony doubles every hour — the same machinery is running underneath: a *list of numbers with a rule*, and the art of **adding that list up fast**. That machinery is sequences and series, and it is one of the most reliably scored topics in JEE.

**Prerequisites:** [[found-04-exponents-roots]]

## The big idea

A **sequence** is just an ordered list of numbers: $2, 4, 8, 16, \dots$ — a first term, a second term, a third, each in its place. Formally it's a *function* whose input is the position ($1, 2, 3, \dots$) and whose output is the term, so we write $a_n$ for "the term in position $n$." That single idea connects this chapter to [[math-01-sets-relations-functions]]: a sequence is a function on the natural numbers.

A **series** is what you get when you *add the terms up*: $2 + 4 + 8 + 16 + \cdots$. The whole game of this chapter is two questions:

1. **What is the rule?** Given the pattern, find $a_n$, the general term.
2. **What is the sum?** Add the first $n$ terms (and sometimes *all* of them, to infinity) using a *closed formula* instead of grinding term by term.

Almost everything reduces to two beautiful patterns — adding a fixed amount each step (**arithmetic**), or multiplying by a fixed amount each step (**geometric**) — plus a toolkit of "special sums." Get fluent in those and you can demolish a huge fraction of the exam's algebra.

## Build-up

### Sequences, series, and sigma notation

The terms are $a_1, a_2, a_3, \dots, a_n, \dots$, where $a_n$ is the **general (n-th) term**. A sequence with finitely many terms is **finite**; otherwise **infinite**. The associated series is compressed using the summation symbol $\sum$ (sigma):

$$a_1 + a_2 + \cdots + a_n = \sum_{k=1}^{n} a_k.$$

Read $\sum_{k=1}^{n} a_k$ as "add $a_k$ as $k$ runs from $1$ to $n$." Two properties make sums easy to handle — they're just regrouping (see [[found-01-arithmetic]]):

$$\sum_{k=1}^{n} (a_k + b_k) = \sum a_k + \sum b_k, \qquad \sum_{k=1}^{n} c\,a_k = c\sum a_k.$$

A constant pulls out; a sum splits apart. We'll lean on this constantly.

### Arithmetic Progression (A.P.) — add the same step each time

An **A.P.** adds a fixed number $d$ (the **common difference**) to get from one term to the next. With first term $a$:

$$a,\; a+d,\; a+2d,\; a+3d,\; \dots$$

The $n$-th term is the start plus $(n-1)$ steps:

$$\boxed{\,a_n = a + (n-1)d\,}$$

**Sum of the first $n$ terms.** Here's the trick Gauss spotted as a child. Write the sum forwards and backwards and add the two rows column by column:

$$
\begin{aligned}
S_n &= a + (a+d) + \cdots + \big(a+(n-1)d\big)\\
S_n &= \big(a+(n-1)d\big) + \cdots + (a+d) + a
\end{aligned}
$$

Every column sums to $a + \big(a+(n-1)d\big) = 2a+(n-1)d$, and there are $n$ columns, so $2S_n = n\big(2a+(n-1)d\big)$. Hence

$$\boxed{\,S_n = \frac{n}{2}\big(2a + (n-1)d\big) = \frac{n}{2}(a + \ell)\,}$$

where $\ell = a_n$ is the last term. The second form — *(number of terms) × (average of first and last)* — is the one to *feel*: the sum equals the count times the middle value.

**Arithmetic Mean (A.M.).** If $a, A, b$ are in A.P., then $A - a = b - A$, so

$$A = \frac{a+b}{2}.$$

To insert $n$ arithmetic means between $a$ and $b$, treat $a$ and $b$ as the $1$st and $(n+2)$th terms of an A.P.: then $b = a + (n+1)d$, so $d = \dfrac{b-a}{n+1}$, and the means are $a+d, a+2d, \dots, a+nd$.

> **Symmetry trick.** When a problem gives you the *sum* of terms in A.P., choose them symmetrically about the middle so the $d$'s cancel:
> three terms → $a-d,\ a,\ a+d$ (sum $=3a$);
> four terms → $a-3d,\ a-d,\ a+d,\ a+3d$ (common difference $2d$, sum $=4a$).
> This turns two unknowns into one and is a JEE workhorse.

### Geometric Progression (G.P.) — multiply by the same factor each time

A **G.P.** *multiplies* by a fixed nonzero ratio $r$ (the **common ratio**) each step. With first term $a$:

$$a,\; ar,\; ar^2,\; ar^3,\; \dots \qquad\Rightarrow\qquad \boxed{\,a_n = a\,r^{\,n-1}\,}$$

(This is where [[found-04-exponents-roots]] pays off — every term is the first scaled by a power of $r$.) Equivalently, the defining property is $\dfrac{a_{k+1}}{a_k}=r$, constant.

**Sum of the first $n$ terms.** Write $S_n$ and $r S_n$ and subtract — the middle terms cancel in pairs (they "telescope away," like a collapsing telescope), leaving only the ends:

$$
\begin{aligned}
S_n &= a + ar + ar^2 + \cdots + ar^{n-1}\\
rS_n &= \qquad\; ar + ar^2 + \cdots + ar^{n-1} + ar^{n}
\end{aligned}
$$

Subtracting, $(1-r)S_n = a - ar^n = a(1-r^n)$, so for $r\neq 1$:

$$\boxed{\,S_n = \frac{a(1-r^n)}{1-r} = \frac{a(r^n-1)}{r-1}\,}\qquad(r\neq1),$$

and $S_n = na$ when $r=1$. Use the left form when $|r|<1$, the right when $|r|>1$ — both are identical, just sign-flipped top and bottom to keep things positive.

**Infinite geometric series.** If $|r|<1$, then $r^n \to 0$ as $n\to\infty$ (multiplying by a fraction shrinks it to nothing), so the sum *converges*:

$$\boxed{\,S_\infty = \frac{a}{1-r}\,}\qquad(|r|<1).$$

This is why $0.\overline{3} = \tfrac{3}{10}+\tfrac{3}{100}+\cdots = \dfrac{3/10}{1-1/10} = \dfrac{1}{3}$ — every repeating decimal is secretly an infinite G.P. If $|r|\ge 1$ the terms don't shrink and the infinite sum has no finite value.

**Geometric Mean (G.M.).** If $a, G, b$ are in G.P. (all positive), then $\dfrac{G}{a}=\dfrac{b}{G}$, so $G^2 = ab$ and

$$G = \sqrt{ab}.$$

To insert $n$ geometric means between positive $a$ and $b$: $b$ is the $(n+2)$th term, so $b = a\,r^{n+1}$, giving $r=\left(\frac{b}{a}\right)^{1/(n+1)}$, and the means are $ar, ar^2, \dots, ar^n$.

### The A.M.–G.M. inequality

For two positive numbers, the arithmetic mean is *never smaller* than the geometric mean:

$$\frac{a+b}{2} \;\ge\; \sqrt{ab}, \qquad\text{i.e.}\qquad A \ge G.$$

The proof is one line and worth knowing: $A - G = \dfrac{a+b}{2} - \sqrt{ab} = \dfrac{a - 2\sqrt{ab} + b}{2} = \dfrac{(\sqrt a - \sqrt b)^2}{2} \ge 0.$ Equality holds *only* when $a=b$. This inequality is a quiet powerhouse for "find the minimum value" problems and ties into [[math-03-quadratic-equations]] (a sum-and-product pair $a,b$ are the roots of $t^2 - (a+b)t + ab=0$, with $A$ and $G$ controlling that quadratic). The general $n$-term form, $\dfrac{a_1+\cdots+a_n}{n}\ge \sqrt[n]{a_1\cdots a_n}$, is fair game in JEE Advanced.

### Harmonic Progression (H.P.) and the A.M.–G.M.–H.M. chain

A sequence is in **H.P.** if the *reciprocals* are in A.P. So $a_1, a_2, \dots$ are in H.P. iff $\frac1{a_1}, \frac1{a_2}, \dots$ are in A.P. The **harmonic mean** of $a,b$ is

$$H = \frac{2ab}{a+b}\quad\Big(\text{since } \tfrac1H = \tfrac12\big(\tfrac1a+\tfrac1b\big)\Big).$$

Three elegant facts knit the three means together (for positive $a,b$):

$$G^2 = A\cdot H, \qquad A \ge G \ge H,$$

with equality everywhere iff $a=b$. The relation $G=\sqrt{AH}$ means $A, G, H$ are themselves in G.P. — a fact JEE loves to test.

### Special series — the standard sums you must memorise

To handle series whose general term is a polynomial in $n$, you need three building blocks:

$$\sum_{k=1}^{n} k = \frac{n(n+1)}{2},\qquad \sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6},\qquad \sum_{k=1}^{n} k^3 = \left(\frac{n(n+1)}{2}\right)^2.$$

The first is just an A.P. The notable third one says **the sum of the first $n$ cubes is the square of the sum of the first $n$ naturals** — i.e. $\sum k^3 = \left(\sum k\right)^2$. Also handy: $\sum_{k=1}^n c = nc$ (adding a constant $n$ times).

**Method of differences (telescoping).** When $a_k = f(k) - f(k+1)$, almost everything cancels:

$$\sum_{k=1}^{n} \big(f(k)-f(k+1)\big) = f(1) - f(n+1).$$

For example $\dfrac{1}{k(k+1)} = \dfrac1k - \dfrac1{k+1}$ gives $\displaystyle\sum_{k=1}^n \frac{1}{k(k+1)} = 1 - \frac{1}{n+1} = \frac{n}{n+1}$. The general strategy: split the $n$-th term, then watch the interior collapse.

### Arithmetico–geometric series (A.G.P.)

When each term is (an A.P. term) $\times$ (a G.P. term) — e.g. $1 + 2x + 3x^2 + 4x^3 + \cdots$ — use the *same* "multiply by $r$ and subtract" trick as the G.P. sum. With general term $\big(a+(k-1)d\big)r^{k-1}$, computing $S_n - rS_n$ leaves a plain G.P. in the middle that you can sum. For $|r|<1$ the infinite version converges to

$$S_\infty = \frac{a}{1-r} + \frac{dr}{(1-r)^2}.$$

You rarely need to memorise this — *memorise the method* (subtract $rS$) and you can rederive any case under pressure.

## Worked examples

**Example 1 — A.P. basics (term + sum).** The $7$th term of an A.P. is $34$ and the $13$th is $64$. Find $a$, $d$, and $S_{20}$.

From $a_7 = a+6d = 34$ and $a_{13} = a+12d = 64$, subtract: $6d = 30 \Rightarrow d = 5$, then $a = 34 - 30 = 4$. So
$$S_{20} = \frac{20}{2}\big(2(4) + 19(5)\big) = 10\,(8 + 95) = 1030.$$

**Example 2 — symmetric trick + G.M.** Three numbers in G.P. have product $-1$ and sum $\tfrac{13}{12}$. Find them.

Take the terms as $\frac{a}{r}, a, ar$ (symmetric form for G.P.). Product $= a^3 = -1 \Rightarrow a = -1$. Sum: $-\frac1r - 1 - r = \frac{13}{12}$, i.e. $\frac1r + r = -\frac{25}{12}$, giving $12r^2 + 25r + 12 = 0$. By the [[math-03-quadratic-equations]] formula, $r = -\tfrac34$ or $-\tfrac43$. The three numbers are $\tfrac43, -1, \tfrac34$ (in some order).

**Example 3 — infinite G.P. and a repeating decimal.** Evaluate $S = 7 + 77 + 777 + \cdots$ to $n$ terms.

This isn't a G.P., but factor a $\tfrac79$ to *make* one:
$$S = \frac79\big[9 + 99 + 999 + \cdots\big] = \frac79\big[(10-1)+(10^2-1)+\cdots+(10^n-1)\big].$$
Split into a G.P. minus $n$ ones:
$$S = \frac79\left[\frac{10(10^n - 1)}{9} - n\right] = \frac{7}{81}\big(10^{n+1} - 10 - 9n\big).$$

**Example 4 — special series + telescoping.** Find $\displaystyle\sum_{k=1}^{n} k(k+1)$, then $\displaystyle\sum_{k=1}^{n}\frac{1}{k(k+1)}$.

For the first, expand the term: $k(k+1) = k^2 + k$, so use the standard sums:
$$\sum k^2 + \sum k = \frac{n(n+1)(2n+1)}{6} + \frac{n(n+1)}{2} = \frac{n(n+1)(2n+1) + 3n(n+1)}{6} = \frac{n(n+1)(n+2)}{3}.$$
For the second, telescope via $\frac{1}{k(k+1)} = \frac1k - \frac1{k+1}$:
$$\sum_{k=1}^n\left(\frac1k - \frac1{k+1}\right) = 1 - \frac{1}{n+1} = \frac{n}{n+1}.$$
Same series, two completely different tools — recognising *which* the term invites is half the battle.

## Common traps

- **Counting terms off by one.** The $n$-th term uses $(n-1)d$ or $r^{n-1}$, *not* $nd$ or $r^n$. The number of terms from $a_p$ to $a_q$ inclusive is $q-p+1$.
- **Applying $S_\infty = \frac{a}{1-r}$ when $|r|\ge 1$.** It only converges for $|r|<1$. If $|r|\ge1$ the infinite sum doesn't exist — check the ratio *first*.
- **Forgetting both roots / both signs.** G.P. and G.M. problems often give $r=\pm$ something or $r$ from a quadratic with two valid answers. Insertion of means with even index can produce a negative $r$; positive-number conventions only force $G=+\sqrt{ab}$.
- **A.M.–G.M. on non-positive numbers.** $A\ge G$ requires the numbers to be positive. Don't apply it blindly, and remember equality *only* at $a=b$ — that equality condition is usually the whole point of a minimisation question.
- **Confusing "sequence" with "series."** $a_n$ is one term; $S_n$ is the running sum. Note $a_n = S_n - S_{n-1}$ (for $n\ge 2$) — a clean way to recover terms from a given sum formula.
- **Mismatched sum formula.** Use $\frac{a(1-r^n)}{1-r}$ for $|r|<1$ and $\frac{a(r^n-1)}{r-1}$ for $|r|>1$ to avoid sign slips; both are correct but one keeps numerator and denominator positive.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — The sum of the first $n$ terms of a series is $S_n = 3n^2 + 2n$. What is the $10$th term?</summary>

$a_{10} = S_{10} - S_9 = (300+20) - (243+18) = 320 - 261 = 59$. (Use $a_n = S_n - S_{n-1}$ to pull a single term out of a sum formula.)

</details>

<details class="check"><summary>Checkpoint 2 — Evaluate $0.\overline{6} = 0.6 + 0.06 + 0.006 + \cdots$.</summary>

It's an infinite G.P. with $a = 0.6$, $r = 0.1$ ($|r|<1$): $S_\infty = \dfrac{0.6}{1-0.1} = \dfrac{0.6}{0.9} = \dfrac{2}{3}$. Every repeating decimal is a geometric series in disguise.

</details>

<details class="check"><summary>Checkpoint 3 — For positive $a,b$ with $a+b = 10$, what is the largest possible value of $ab$?</summary>

By A.M.–G.M., $\sqrt{ab}\le \frac{a+b}{2}=5$, so $ab\le 25$, with equality when $a=b=5$. Maximum is $25$. (A.M.–G.M. turns "maximise a product given a fixed sum" into one line.)

</details>

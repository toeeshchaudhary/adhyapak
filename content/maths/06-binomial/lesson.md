# Binomial Theorem

> Multiplying $(1+x)$ by itself $50$ times by hand is a nightmare — but the binomial theorem writes the entire $51$-term answer in one line, and the same machine that does it also tells you the chance of getting exactly $30$ heads in $50$ coin tosses and why $7^{100}$ ends in a $1$.

**Prerequisites:** [[math-05-permutations-combinations]]

## The big idea

You already know $(a+b)^2 = a^2 + 2ab + b^2$. Where does that middle $2ab$ come from? When you expand $(a+b)(a+b)$, every term in the product is built by **picking one letter from each bracket**. To get $ab$ you can pick $a$ from the first bracket and $b$ from the second, *or* $b$ from the first and $a$ from the second — **two** ways. So the coefficient of $ab$ is $2$, exactly the number of ways to *choose* which bracket donates the $b$.

That is the whole secret. In $(a+b)^n$ you have $n$ identical brackets. To form the term $a^{n-r}b^r$ you must pick $b$ from **exactly $r$ of the $n$ brackets** (and $a$ from the rest). The number of ways to do that is $\binom{n}{r}$ — a count straight out of [[math-05-permutations-combinations]]. So the coefficient of $a^{n-r}b^r$ *is* a combination. The binomial theorem is just **combinatorics wearing an algebra costume**:

$$(a+b)^n = \sum_{r=0}^{n} \binom{n}{r}\, a^{n-r}\, b^{r}.$$

Once you see expansion as *counting choices*, you never have to memorise an expansion again — you generate it.

## Build-up

### The theorem and its anatomy

For any positive integer $n$,

$$\boxed{(a+b)^n = \binom{n}{0}a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \cdots + \binom{n}{n}b^n = \sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r.}$$

Read off its structure:

- **$n+1$ terms** in total (one more than the index).
- The power of $a$ **starts at $n$ and falls** to $0$; the power of $b$ **starts at $0$ and rises** to $n$.
- In every term the **exponents sum to $n$** (this is your built-in error check).
- The numbers $\binom{n}{r}$ are the **binomial coefficients**.

The coefficients $\binom{n}{0},\binom{n}{1},\dots,\binom{n}{n}$ for successive $n$ form **Pascal's triangle** (called *Meru Prastara* by Pingala, c. 200 BC):

$$
\begin{array}{ccccccc}
&&&1&&&\\
&&1&&1&&\\
&1&&2&&1&\\
1&&3&&3&&1
\end{array}
$$

Each entry is the sum of the two directly above it — this **is** the identity $\binom{n}{r-1}+\binom{n}{r}=\binom{n+1}{r}$ (Pascal's rule), which you may recall from [[math-05-permutations-combinations]]. That rule is exactly what powers the induction proof of the theorem: assuming the expansion for $(a+b)^k$, multiplying once more by $(a+b)$ merges adjacent coefficients via Pascal's rule into the row for $k+1$.

### Sign and special cases

Replace $b\to -b$ to expand a difference — the signs **alternate**:

$$(a-b)^n = \sum_{r=0}^{n}(-1)^r\binom{n}{r}a^{n-r}b^r = a^n - \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 - \cdots$$

Setting $a=1,\,b=x$ gives the workhorse form you will use constantly:

$$(1+x)^n = \binom{n}{0} + \binom{n}{1}x + \binom{n}{2}x^2 + \cdots + \binom{n}{n}x^n.$$

### The general term — the single most useful formula

You almost never need the *whole* expansion. You need *one* term — "the coefficient of $x^7$", "the constant term", "the term independent of $x$". So work with the **general $(r+1)$-th term**:

$$\boxed{T_{r+1} = \binom{n}{r}\,a^{n-r}\,b^{r}}, \qquad r=0,1,\dots,n.$$

Note $T_{r+1}$ carries index $r$ (not $r+1$) — $r=0$ gives the first term $T_1$. To hunt a specific term you write $T_{r+1}$, collect the power of the variable, set that power equal to the target, and solve for $r$.

**Example pattern.** In $\left(x^2 + \tfrac{1}{x}\right)^{15}$,
$$T_{r+1} = \binom{15}{r}(x^2)^{15-r}\left(\tfrac1x\right)^r = \binom{15}{r}x^{30-3r}.$$
The term independent of $x$ needs $30-3r=0\Rightarrow r=10$, giving $\binom{15}{10}=3003$.

### Middle term(s)

Because there are $n+1$ terms:

- If $n$ is **even**, there is **one** middle term: $T_{\frac{n}{2}+1}$.
- If $n$ is **odd**, there are **two** middle terms: $T_{\frac{n+1}{2}}$ and $T_{\frac{n+3}{2}}$.

The middle term carries the **largest** binomial coefficient, which is why it matters.

### Greatest binomial coefficient

Among $\binom{n}{0},\dots,\binom{n}{n}$, the largest is the **middle one(s)**:

- $n$ even: the single greatest coefficient is $\binom{n}{n/2}$.
- $n$ odd: two equal greatest coefficients, $\binom{n}{(n-1)/2}=\binom{n}{(n+1)/2}$.

This is distinct from the **greatest *term***, which depends on the *values* of $a,b$, not just the coefficients.

### Numerically greatest term

The biggest *term* in $(a+b)^n$ (for given numbers $a,b$) is found by looking at the **ratio of consecutive terms**:

$$\frac{T_{r+1}}{T_r} = \frac{\binom{n}{r}}{\binom{n}{r-1}}\cdot\frac{b}{a} = \frac{n-r+1}{r}\cdot\frac{b}{a}.$$

Terms increase while this ratio $>1$ and decrease once it drops below $1$. So compute the critical value

$$\frac{T_{r+1}}{T_r} \ge 1 \;\Longleftrightarrow\; r \le \frac{(n+1)\,|b/a|}{1+|b/a|}.$$

Let $m=\dfrac{(n+1)|b/a|}{1+|b/a|}$. If $m$ is **not** an integer, the greatest term is $T_{\lfloor m\rfloor+1}$. If $m$ **is** an integer, $T_m$ and $T_{m+1}$ are equal and both greatest. (Practical recipe: form $\frac{T_{r+1}}{T_r}$, set $\ge 1$, solve for $r$.)

### Properties of binomial coefficients

Write $C_r=\binom{n}{r}$. Plugging clever values of $x$ into $(1+x)^n=\sum C_r x^r$ harvests identities for free:

- **Sum of all coefficients** ($x=1$): $\;C_0+C_1+\cdots+C_n = 2^n.$
- **Alternating sum** ($x=-1$): $\;C_0-C_1+C_2-\cdots = 0.$
- Adding/subtracting the two: sum of **even-indexed** $=$ sum of **odd-indexed** $= 2^{n-1}$.
- **Symmetry:** $\binom{n}{r}=\binom{n}{n-r}$ (choosing what to leave out).
- **Absorption:** $r\binom{n}{r}=n\binom{n-1}{r-1}$, equivalently $\dfrac{C_r}{C_{r-1}}=\dfrac{n-r+1}{r}$.
- **Vandermonde / sum of products** ($\sum_r \binom{m}{r}\binom{n}{p-r}=\binom{m+n}{p}$). A key special case: comparing the $x^n$ coefficient on both sides of $(1+x)^n(1+x)^n=(1+x)^{2n}$ gives
$$\sum_{r=0}^{n}\binom{n}{r}^2 = \binom{2n}{n}.$$

Two more identities come from **calculus tricks** (you will meet these tools in [[math-14-differentiation-aod]] and [[math-15-integrals]]):

- **Differentiate** $(1+x)^n$ and set $x=1$: $\displaystyle\sum_{r=1}^{n} rC_r = n\,2^{n-1}.$
- **Integrate** $(1+x)^n$ from $0$ to $1$: $\displaystyle\sum_{r=0}^{n}\frac{C_r}{r+1} = \frac{2^{n+1}-1}{n+1}.$

These "operate then substitute" moves are the heart of JEE coefficient problems.

### Divisibility and remainders

Because $(1+x)^n=1+nx+\binom{n}{2}x^2+\cdots$, choosing $x$ to be a multiple of some number $k$ makes **every term past the first few** divisible by a power of $k$. This turns hard remainder questions into one-liners.

To find the remainder of $a^n$ on division by $m$, write $a = (\text{nearby multiple of } m) \pm \varepsilon$ and expand: every term then carries a factor of that multiple of $m$ except the last, $(\pm\varepsilon)^n$, so the remainder is just whatever $(\pm\varepsilon)^n$ leaves. For instance $7^{100}=49^{50}=(50-1)^{50}$ — here the multiple of $m$ is $50$, and only the final term $(-1)^{50}=1$ escapes a factor of $50$. (Worked Example 3 does this fully.) The same idea proves statements like "$9^{n+1}-8n-9$ is divisible by $64$" (write $9^{n+1}=(1+8)^{n+1}$, expand, and watch the leading terms cancel $8n+9$ while the rest carry $8^2=64$).

### Beyond positive integers — the binomial *series*

When $n$ is **not** a positive integer (negative or fractional), $(1+x)^n$ no longer terminates — it becomes an **infinite series**, valid only when $|x|<1$:

$$(1+x)^n = 1 + nx + \frac{n(n-1)}{2!}x^2 + \frac{n(n-1)(n-2)}{3!}x^3 + \cdots, \qquad |x|<1.$$

Here $n$ is any real number and the coefficients use the *generalized* form $\frac{n(n-1)\cdots(n-r+1)}{r!}$ (no $\binom{n}{r}$ factorial because $n$ isn't a whole number). Memorize the staple expansions ($|x|<1$):

$$(1-x)^{-1}=1+x+x^2+\cdots,\qquad (1+x)^{-1}=1-x+x^2-\cdots,$$
$$(1-x)^{-2}=1+2x+3x^2+4x^3+\cdots,\qquad (1+x)^{-2}=1-2x+3x^2-\cdots.$$

These power **approximations**: for tiny $x$, $(1+x)^n\approx 1+nx$, the binomial cousin of the small-error approximations used in [[phy-01-units-errors]]. The $|x|<1$ convergence condition is a [[math-04-sequences-series]] idea (a geometric-type series only sums when terms shrink).

### Multinomial glimpse

For three or more terms, the same "count the choices" logic generalizes:

$$(x_1+x_2+\cdots+x_k)^n = \sum \frac{n!}{n_1!\,n_2!\cdots n_k!}\,x_1^{n_1}x_2^{n_2}\cdots x_k^{n_k},$$

summed over all $n_1+\cdots+n_k=n$. The number of distinct terms is $\binom{n+k-1}{k-1}$ — a stars-and-bars count from [[math-05-permutations-combinations]].

## Worked examples

**Example 1 — find a specific term.** Find the coefficient of $x^9$ in $\left(2x^2 - \dfrac{3}{x}\right)^{12}$.

General term:
$$T_{r+1} = \binom{12}{r}(2x^2)^{12-r}\left(-\frac{3}{x}\right)^r = \binom{12}{r}2^{12-r}(-3)^r\, x^{2(12-r)-r}.$$
Power of $x$: $24-3r$. Set $24-3r=9\Rightarrow r=5$.
$$\text{coeff} = \binom{12}{5}2^{7}(-3)^5 = 792\cdot 128\cdot(-243) = -24{,}634{,}368.$$
The sign tracks $(-3)^5<0$, so the coefficient is negative — a quick sanity check.

**Example 2 — middle term / term independent of $x$.** Find the term independent of $x$ in $\left(\sqrt{\dfrac{x}{3}} + \dfrac{\sqrt{3}}{2x^2}\right)^{10}$.

$$T_{r+1}=\binom{10}{r}\left(\frac{x^{1/2}}{3^{1/2}}\right)^{10-r}\left(\frac{3^{1/2}}{2}x^{-2}\right)^{r} = \binom{10}{r}\,\frac{3^{(r-(10-r))/2}}{2^{r}}\;x^{\frac{10-r}{2}-2r}.$$
(The $3$-power just collects the $3^{-1/2}$ from the first bracket and the $3^{1/2}$ from the second: $3^{-(10-r)/2}\cdot 3^{r/2}=3^{(r-(10-r))/2}$.) Since we want the term *independent of $x$*, we only need the $x$-exponent to vanish — Power of $x$: $\dfrac{10-r}{2}-2r = \dfrac{10-5r}{2}$. Set $=0\Rightarrow r=2$.
$$T_3=\binom{10}{2}\frac{3^{(2-8)/2}}{2^{2}} = 45\cdot\frac{3^{-3}}{4} = \frac{45}{4\cdot 27}=\frac{45}{108}=\frac{5}{12}.$$

**Example 3 — remainder.** Find the remainder when $7^{103}$ is divided by $25$.

Write $7^{103}=7\cdot 7^{102}=7\cdot 49^{51}=7\cdot(50-1)^{51}$. Expand $(50-1)^{51}$:
$$(50-1)^{51}=\binom{51}{0}50^{51}-\cdots+\binom{51}{50}50\,(-1)^{50}+\binom{51}{51}(-1)^{51}.$$
Every term except the last carries a factor $50$ (hence $25$), so modulo $25$ only the last term survives:
$$(50-1)^{51}\equiv (-1)^{51}=-1 \pmod{25}.$$
Thus $7^{103}\equiv 7\cdot(-1)=-7\equiv 18\pmod{25}$. **Remainder $=18$.**

**Example 4 — a coefficient identity by the calculus trick.** Evaluate $\displaystyle\sum_{r=0}^{n}(r+1)\binom{n}{r}$.

Start from $(1+x)^n=\sum_{r=0}^n C_r x^r$. Multiply by $x$: $x(1+x)^n=\sum C_r x^{r+1}$. Differentiate:
$$(1+x)^n + nx(1+x)^{n-1} = \sum_{r=0}^n (r+1)C_r x^{r}.$$
Set $x=1$:
$$2^n + n\cdot 2^{n-1} = \sum_{r=0}^{n}(r+1)C_r \;=\; 2^{n-1}(n+2).$$
So the sum is $\boxed{2^{n-1}(n+2)}$ — derived, not memorised.

## Common traps

- **Index confusion.** The general term is $T_{r+1}=\binom{n}{r}a^{n-r}b^r$. For "the $7$th term", set $r+1=7\Rightarrow r=6$, **not** $r=7$.
- **Forgetting inner coefficients.** In $\left(2x-\frac{3}{x}\right)^n$, the $2$ and the $-3$ get raised to powers too: the term is $\binom{n}{r}(2)^{n-r}(-3)^r x^{\dots}$, not just $\binom{n}{r}x^{\dots}$.
- **Sign of $(-1)^r$.** In $(a-b)^n$ the sign alternates; lose track of one $(-1)^r$ and the whole answer flips.
- **"Greatest coefficient" vs "greatest term".** The greatest *binomial coefficient* is the middle one always; the greatest *term* depends on the actual values of $a,b$ and needs the ratio test.
- **Using the infinite series without $|x|<1$.** $(1+x)^{-1}=1-x+x^2-\cdots$ only sums when $|x|<1$. For $|x|\ge 1$ it diverges and the expansion is meaningless.
- **Mixing $\binom{n}{r}$ into fractional-$n$ series.** When $n$ is fractional/negative there is no $\binom{n}{r}$ factorial form — use $\frac{n(n-1)\cdots(n-r+1)}{r!}$.
- **Middle-term miscount for odd $n$.** Odd index $\Rightarrow$ **two** middle terms, not one.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — How many terms are in the expansion of $(2x-5y)^{17}$, and which term(s) carry the greatest binomial coefficient?</summary>

$n=17\Rightarrow 18$ terms. Since $17$ is odd, the two middle terms $T_9$ and $T_{10}$ carry the equal greatest coefficients $\binom{17}{8}=\binom{17}{9}$.

</details>

<details class="check"><summary>Checkpoint 2 — Find the constant term in $\left(x - \dfrac{1}{x}\right)^{8}$.</summary>

$T_{r+1}=\binom{8}{r}x^{8-r}(-1/x)^r=(-1)^r\binom{8}{r}x^{8-2r}$. Constant needs $8-2r=0\Rightarrow r=4$, giving $(-1)^4\binom{8}{4}=70$. The exponent must hit $0$ — that is the whole job.

</details>

<details class="check"><summary>Checkpoint 3 — Without expanding, what is $\binom{10}{0}+\binom{10}{1}+\cdots+\binom{10}{10}$, and what is $\binom{10}{0}-\binom{10}{1}+\cdots+\binom{10}{10}$?</summary>

Put $x=1$ in $(1+x)^{10}$: the first sum is $2^{10}=1024$. Put $x=-1$: the alternating sum is $(1-1)^{10}=0$. Substitution into $(1+x)^n$ is the fastest tool for coefficient sums.

</details>

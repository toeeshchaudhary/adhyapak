# Quadratic Equations

> When a cricket ball leaves the bat, the path it traces, the time it spends in the air, the exact spot it lands — all of it is locked inside one equation of the form $ax^2 + bx + c = 0$. Master quadratics and you hold the key that unlocks projectiles, optimisation, conic sections, and half of JEE algebra.

**Prerequisites:** [[found-07-quadratics-intuition]]

## The big idea

A **quadratic equation** is any equation you can write as

$$ax^2 + bx + c = 0, \qquad a \neq 0,$$

where $a, b, c$ are given numbers (the **coefficients**) and $x$ is the unknown we hunt for. The condition $a \neq 0$ is sacred — drop it and the $x^2$ term vanishes, leaving a mere *linear* equation. The presence of that $x^2$ is what gives the equation its whole personality: a quadratic always has **exactly two roots** (counting repeats, and allowing complex numbers), no more, no fewer.

Here is the single picture to carry in your head. The function $y = ax^2 + bx + c$ draws a **parabola**. Solving $ax^2+bx+c=0$ means asking: *where does this parabola cross the $x$-axis?* A parabola can cross the axis at two points, just touch it at one, or float entirely above or below it. Those three pictures are the **three natures of roots** — and almost every quadratic question is secretly a question about that picture.

## Build-up

### Solving by factorisation

The fastest route, when the numbers are friendly. If you can write the quadratic as a product

$$a(x - \alpha)(x - \beta) = 0,$$

then the **zero-product rule** ("a product is zero only if a factor is zero") hands you the roots $x = \alpha$ and $x = \beta$ instantly. To factor $x^2 + bx + c$, split the middle: find two numbers whose **sum is $b$** and **product is $c$**. For $x^2 - 5x + 6$: two numbers summing to $-5$, multiplying to $6$ are $-2, -3$, so $(x-2)(x-3)=0$ and $x = 2, 3$. This rests on the algebra of [[found-06-basic-algebra]].

### Completing the square — the master move

Factorisation fails when the numbers aren't tidy. The universal trick is to force a perfect square. Take $ax^2+bx+c=0$, divide by $a$, and bend the $x$-terms into a square:

$$x^2 + \frac{b}{a}x = -\frac{c}{a} \;\Longrightarrow\; \left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a} = \frac{b^2 - 4ac}{4a^2}.$$

Take square roots and isolate $x$:

$$x + \frac{b}{2a} = \pm\frac{\sqrt{b^2-4ac}}{2a} \;\Longrightarrow\; \boxed{\,x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\,}.$$

This is the **quadratic formula** (Sridharacharya's formula), and we just *derived* it — it is not a magic spell, it is "complete the square, once and for all." It works on **every** quadratic.

### The discriminant — reading the nature of the roots

Everything interesting hides under the square root. Define the **discriminant**

$$D = b^2 - 4ac.$$

Assume real coefficients $a,b,c$. Then:

- $D > 0$: $\sqrt{D}$ is a real positive number — **two distinct real roots**. The parabola cuts the $x$-axis twice.
- $D = 0$: the $\pm$ collapses — **one repeated real root** $x = -\frac{b}{2a}$ (also called equal roots). The parabola *touches* the axis (its vertex sits on it).
- $D < 0$: $\sqrt{D}$ is imaginary — **two complex conjugate roots** $\frac{-b \pm i\sqrt{|D|}}{2a}$. The parabola never meets the axis. (This is exactly where [[math-02-complex-numbers]] is born; see [[found-04-exponents-roots]] for the square-root machinery.)

A sharp refinement: if $a,b,c$ are **rational** and $D$ is a **perfect square**, the roots are rational; if $D>0$ but is not a perfect square, the roots are irrational and come as a conjugate surd pair $p \pm \sqrt{q}$. **Surd roots and complex roots always arrive in conjugate pairs when the coefficients are rational/real** — a fact you will reuse constantly.

### Sum and product of roots (Vieta's relations)

You rarely need the roots themselves — you need *functions* of them, and those you can read straight off the coefficients. If $\alpha, \beta$ are the roots of $ax^2+bx+c=0$, then $ax^2+bx+c = a(x-\alpha)(x-\beta)$. Expand the right side:

$$a x^2 - a(\alpha+\beta)x + a\alpha\beta.$$

Match coefficients:

$$\boxed{\;\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}.\;}$$

These two relations are the workhorses of the whole chapter. Memorise them as "sum $= -\frac{b}{a}$, product $= \frac{c}{a}$." A handy companion:

$$\alpha - \beta = \pm\frac{\sqrt{D}}{a}, \qquad |\alpha - \beta| = \frac{\sqrt{D}}{|a|}.$$

### Symmetric functions of the roots

A **symmetric function** is any expression in $\alpha, \beta$ that is unchanged if you swap them — e.g. $\alpha^2+\beta^2$, $\alpha^3+\beta^3$, $\frac1\alpha + \frac1\beta$. Every symmetric function can be rebuilt from just the **sum** $s=\alpha+\beta$ and **product** $p=\alpha\beta$, so you never need the roots. The two identities to know cold:

$$\alpha^2 + \beta^2 = (\alpha+\beta)^2 - 2\alpha\beta = s^2 - 2p,$$
$$\alpha^3 + \beta^3 = (\alpha+\beta)^3 - 3\alpha\beta(\alpha+\beta) = s^3 - 3ps.$$

And the small but vital ones:

$$\frac{1}{\alpha}+\frac{1}{\beta} = \frac{s}{p}, \qquad \frac{\alpha}{\beta}+\frac{\beta}{\alpha} = \frac{s^2-2p}{p}, \qquad \alpha^2-\beta^2 = (\alpha+\beta)(\alpha-\beta) = s\cdot\frac{\sqrt D}{a}.$$

### Forming a quadratic from its roots

Run Vieta's in reverse. If you want a quadratic whose roots are $\alpha, \beta$, simply write

$$x^2 - (\alpha+\beta)x + \alpha\beta = 0, \quad\text{i.e.}\quad x^2 - (\text{sum})x + (\text{product}) = 0.$$

This is how you build new quadratics out of old: given the roots of one equation, you find the sum and product of the *transformed* roots (say $\alpha+1, \beta+1$, or $\frac1\alpha, \frac1\beta$) and assemble the new equation. No need to ever solve for $\alpha,\beta$ individually.

### Sign of a quadratic — the graph's "above/below" story

For real $x$, the quadratic $f(x)=ax^2+bx+c$ keeps a definite sign once you know the roots and the leading coefficient:

- If $D<0$, $f(x)$ has the **same sign as $a$ for all $x$** (the parabola never crosses the axis). So $ax^2+bx+c>0\ \forall x \iff a>0$ and $D<0$.
- If $D>0$ with roots $\alpha<\beta$, then $f(x)$ has the **sign opposite to $a$ between the roots** ($\alpha<x<\beta$) and the **same sign as $a$ outside** them.
- If $D=0$, $f(x)$ has the sign of $a$ everywhere except at the double root, where it is $0$.

The vertex sits at $x = -\frac{b}{2a}$ with extreme value $f\!\left(-\frac{b}{2a}\right) = -\frac{D}{4a}$ — a **minimum** if $a>0$, a **maximum** if $a<0$. This is the algebra behind range-finding and optimisation, the same logic you will revisit in [[math-14-differentiation-aod]] and [[math-12-conics]].

### Common roots

Two quadratics can share roots. Suppose

$$a_1x^2+b_1x+c_1=0 \quad\text{and}\quad a_2x^2+b_2x+c_2=0.$$

**Exactly one common root.** Solving the two by cross-multiplication gives the condition

$$(a_1c_2 - a_2c_1)^2 = (b_1c_2 - b_2c_1)(a_1b_2 - a_2b_1),$$

and the common root is $x = \dfrac{b_1c_2 - b_2c_1}{a_1b_2 - a_2b_1} = \dfrac{a_1c_2-a_2c_1}{a_2b_1-a_1b_2}$.

**Both roots common** (the equations are proportional):

$$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}.$$

A clean shortcut: if two quadratics with **real coefficients** share *one* irrational or complex root, they must share the **other** too (conjugate pairs travel together), so they are actually proportional.

### Location of roots relative to a number

Many JEE problems ask *"for what values of the parameter do both roots exceed $k$?"* or *"does $k$ lie between the roots?"* Think graphically — a parabola $f(x)=ax^2+bx+c$ ($a>0$ for concreteness):

- **Both roots real:** need $D \ge 0$.
- **A number $k$ lies between the roots** ($\alpha<k<\beta$): $a\cdot f(k) < 0$ (the parabola dips below the axis at $k$).
- **Both roots greater than $k$:** $D\ge 0$, $a\cdot f(k) > 0$, and the vertex on the correct side, $-\frac{b}{2a} > k$.
- **Both roots less than $k$:** $D\ge 0$, $a\cdot f(k) > 0$, and $-\frac{b}{2a} < k$.
- **Both roots in an interval $(k_1,k_2)$:** $D\ge 0$, $a\cdot f(k_1)>0$, $a\cdot f(k_2)>0$, and $k_1 < -\frac{b}{2a} < k_2$.
- **Exactly one root in $(k_1,k_2)$:** $f(k_1)\cdot f(k_2) < 0$.

These three knobs — **discriminant** (real?), **sign of $f(k)$** (which side of the axis?), **vertex position** (which side of $k$?) — settle every location problem. This is the algebraic cousin of [[found-09-intro-coordinate]] thinking.

### Maximum/minimum values and range

Because $f(x) = a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a}$, the squared term is $\ge 0$, so:

$$f(x) \ge -\frac{D}{4a}\ \ (a>0), \qquad f(x) \le -\frac{D}{4a}\ \ (a<0).$$

That instantly gives the **range** of a quadratic and is the backbone of "find the maximum area" word problems. For a rational function $y = \frac{a_1x^2+b_1x+c_1}{a_2x^2+b_2x+c_2}$, you clear the denominator to get a quadratic in $x$, then demand $D \ge 0$ for real $x$ — turning a range question into a discriminant inequality.

### Higher-degree equations and the theory of equations

The story generalises. The **Fundamental Theorem of Algebra** says a polynomial of degree $n$ has exactly $n$ roots (real or complex, counted with multiplicity). For a cubic $ax^3+bx^2+cx+d=0$ with roots $\alpha,\beta,\gamma$, Vieta's relations become

$$\alpha+\beta+\gamma = -\frac{b}{a}, \quad \alpha\beta+\beta\gamma+\gamma\alpha = \frac{c}{a}, \quad \alpha\beta\gamma = -\frac{d}{a}.$$

Polynomial roots with real coefficients still come in **complex-conjugate pairs**, so an odd-degree real polynomial always has at least one real root. These ideas feed forward into [[math-04-sequences-series]] (when roots are in AP/GP) and [[math-07-matrices-determinants]] (characteristic equations).

## Worked examples

**Example 1 — nature and the discriminant.** For what value(s) of $k$ does $kx^2 - 2\sqrt{5}\,x + 4 = 0$ have equal roots?

Equal roots demand $D = 0$. Here $a=k,\ b=-2\sqrt5,\ c=4$:
$$D = b^2 - 4ac = (-2\sqrt5)^2 - 4(k)(4) = 20 - 16k = 0 \implies k = \tfrac{5}{4}.$$
(Check $k\neq 0$ so it stays quadratic — fine.) The repeated root is $x = -\frac{b}{2a} = \frac{2\sqrt5}{2k} = \frac{\sqrt5}{5/4}=\frac{4}{\sqrt5}.$

**Example 2 — symmetric functions, no roots needed.** If $\alpha, \beta$ are the roots of $2x^2 - 3x - 4 = 0$, find $\alpha^2 + \beta^2$ and $\frac{1}{\alpha}+\frac{1}{\beta}$.

From Vieta: $s = \alpha+\beta = -\frac{b}{a} = \frac{3}{2}$, $p=\alpha\beta = \frac{c}{a} = -2$. Then
$$\alpha^2+\beta^2 = s^2 - 2p = \tfrac94 - 2(-2) = \tfrac94 + 4 = \tfrac{25}{4}, \qquad \frac1\alpha+\frac1\beta = \frac{s}{p} = \frac{3/2}{-2} = -\tfrac34.$$
We never computed $\alpha$ or $\beta$ — that is the whole point.

**Example 3 — forming a transformed quadratic.** If $\alpha,\beta$ are the roots of $x^2 - p x + q = 0$, find the equation whose roots are $\alpha^2\beta$ and $\alpha\beta^2$.

Here $\alpha+\beta = p$, $\alpha\beta = q$. The new roots are $\alpha^2\beta = (\alpha\beta)\alpha$ and $\alpha\beta^2 = (\alpha\beta)\beta$, i.e. $q\alpha$ and $q\beta$.
- New sum $= q\alpha + q\beta = q(\alpha+\beta) = pq$.
- New product $= q\alpha \cdot q\beta = q^2(\alpha\beta) = q^3$.

So the required equation is $x^2 - (\text{sum})x + (\text{product}) = 0$:
$$x^2 - pq\,x + q^3 = 0.$$

**Example 4 — location of roots (parameter hunt).** Find all $m$ for which both roots of $x^2 - 2mx + (m^2 - 1) = 0$ lie strictly between $-2$ and $4$.

Let $f(x) = x^2 - 2mx + m^2 - 1$. Here $a=1>0$, vertex at $x = -\frac{b}{2a} = m$. Notice $f(x) = (x-m)^2 - 1$, so the roots are $m\pm 1$ — distinct, $D = 4 > 0$ always. Apply the four conditions for both roots in $(-2,4)$:

1. $D \ge 0$: automatic ($D=4>0$). ✓
2. $a\,f(-2) > 0$: $f(-2) = 4 + 4m + m^2 - 1 = m^2 + 4m + 3 = (m+1)(m+3) > 0 \Rightarrow m < -3$ or $m > -1$.
3. $a\,f(4) > 0$: $f(4) = 16 - 8m + m^2 - 1 = m^2 - 8m + 15 = (m-3)(m-5) > 0 \Rightarrow m < 3$ or $m > 5$.
4. Vertex inside: $-2 < m < 4$.

Intersect all: from (2) and (4): $-1 < m < 4$. Combine with (3) ($m<3$ or $m>5$): gives $-1 < m < 3$. So
$$\boxed{m \in (-1,\,3)}.$$
(Sanity check $m=0$: roots are $\pm 1$, both inside $(-2,4)$. ✓)

## Common traps

- **Forgetting $a \neq 0$.** If a coefficient like $k$ multiplies $x^2$, you must separately handle $k=0$ (the equation degenerates to linear) and $k\neq 0$. Parameter problems love this gap.
- **"Real and equal" vs "real and distinct."** Equal roots need $D=0$, **not** $D \ge 0$. "Two real roots" usually means *distinct*, so $D>0$. Read the wording precisely.
- **Conjugate pairs only with real/rational coefficients.** $2 + \sqrt3$ forces its partner $2-\sqrt3$ **only because** the coefficients are rational. If the coefficients are themselves irrational or complex, the partner need not appear — don't auto-pair.
- **Sign error in $\alpha+\beta$.** It is $-\frac{b}{a}$, not $\frac{b}{a}$. The product is $+\frac{c}{a}$. Mixing the minus sign in is the single most common slip.
- **Using $\frac{D}{4a}$ with the wrong sign.** The vertex value is $-\frac{D}{4a}$; a minimum when $a>0$. Watch the leading minus.
- **Location problems without the vertex condition.** Sign of $f(k)$ alone is not enough to force *both* roots on one side of $k$ — you also need the vertex (axis of symmetry) on the correct side and $D\ge 0$. Drop any of the three and you over-count.
- **Squaring while solving radical/modulus equations** introduces extraneous roots — always substitute back into the original equation.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Without solving, find $\alpha^3+\beta^3$ if $\alpha,\beta$ are roots of $x^2 - 4x + 1 = 0$.</summary>

$s = 4$, $p = 1$. So $\alpha^3+\beta^3 = s^3 - 3ps = 64 - 3(1)(4) = 52$.
Why: every symmetric function reduces to sum $s$ and product $p$ via Vieta — no roots required.

</details>

<details class="check"><summary>Checkpoint 2 — For which $k$ is $x^2 + kx + 9 = 0$ having two distinct *real* roots?</summary>

Need $D = k^2 - 36 > 0 \Rightarrow k < -6$ or $k > 6$, i.e. $|k| > 6$.
Why: distinct real roots require $D>0$ (strict); $D=0$ would give equal roots, $D<0$ complex ones.

</details>

<details class="check"><summary>Checkpoint 3 — Does $x = 1$ lie between the roots of $f(x) = x^2 - 5x + 4$?</summary>

$f(1) = 1 - 5 + 4 = 0$, and with $a=1>0$ we'd need $a\,f(1)<0$ for "between." Since $f(1)=0$, $x=1$ is itself a **root** (the roots are $1$ and $4$), so it lies *on* the boundary, not strictly between.
Why: $a\,f(k)<0$ tests strictly-between; $f(k)=0$ means $k$ is a root.

</details>

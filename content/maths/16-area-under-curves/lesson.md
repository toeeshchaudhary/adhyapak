# Area Under Curves

> When a designer measures the exact glass area of a parabolic skylight, or an engineer finds the cross-section of a curved dam, no rectangle formula will do — they slice the shape into infinitely many razor-thin strips and add them up with an integral. That single idea, $A=\int y\,dx$, is the whole chapter.

**Prerequisites:** [[math-15-integrals]]

## The big idea

You already know the area of a rectangle: width $\times$ height. The trouble is that real regions are bounded by **curves**, where the "height" keeps changing as you move sideways. So the height isn't one number — it's a *function* $y=f(x)$.

The trick is beautifully simple. Cut the region into a huge number of **vertical strips**, each so thin (width $dx$) that its top is essentially flat. One strip is a tiny rectangle of height $y=f(x)$ and width $dx$, so its area is

$$dA = y\,dx = f(x)\,dx.$$

Now **add up every strip** from $x=a$ to $x=b$. "Adding up infinitely many infinitesimals" is exactly what a definite integral *is* (you met it in [[math-15-integrals]] as the limit of a sum), so

$$A=\int_a^b f(x)\,dx.$$

That's the entire chapter in one line. Everything else — circles, ellipses, areas between two curves, regions below the axis, horizontal strips — is just *bookkeeping* on top of this one idea: **slice, find the height of a strip, integrate.**

## Build-up

### Area bounded by a curve and the x-axis

The region trapped between the curve $y=f(x)$, the **x-axis**, and the vertical lines (ordinates) $x=a$ and $x=b$, with $b>a$, has area

$$A=\int_a^b y\,dx=\int_a^b f(x)\,dx,$$

**provided $f(x)\ge 0$** throughout $[a,b]$ (the curve sits on or above the axis). This is just the limit-of-a-sum result from [[math-15-integrals]] read geometrically.

Think of $dx$ as the width of a strip and $y$ as its height. The integral sweeps the strip from $a$ to $b$, summing all the little $y\,dx$ areas.

### When the curve dips below the axis — the sign issue

Here is the single most common mistake in this chapter. If $f(x)<0$ on part of the interval, the integral $\int f\,dx$ comes out **negative** there, because the strip height $y$ is negative. But *physical area is never negative.*

So **area is the integral of the absolute height:**

$$A=\int_a^b |f(x)|\,dx.$$

In practice: find where $f$ changes sign (the roots), split the integral at those points, and **take the modulus of each piece** before adding.

If the region is above the axis on $[a,c]$ ($A_1>0$) and below on $[c,b]$ ($A_2<0$), the true geometric area is

$$A=A_1+|A_2|=\int_a^c f\,dx-\int_c^b f\,dx.$$

> **Why this matters:** $\int_0^{2\pi}\sin x\,dx = 0$ (the positive hump cancels the negative one), but the *area* swept by $y=\sin x$ over $[0,2\pi]$ is $\int_0^{2\pi}|\sin x|\,dx = 4$. Same integrand, completely different answers — always ask whether the problem wants the **signed integral** or the **geometric area**.

### Horizontal strips — integrating with respect to $y$

Sometimes the region is described more naturally as bounded by a curve $x=g(y)$, the **y-axis**, and the horizontal lines $y=c$, $y=d$. Then slice with **horizontal strips** of height $dy$ and width $x=g(y)$:

$$A=\int_c^d x\,dy=\int_c^d g(y)\,dy.$$

This is the mirror image of the vertical-strip formula. **Choose whichever variable makes the limits and the height clean.** A region bounded by $y^2=4ax$ and the line $y=$ const is almost always easier in horizontal strips, because $x=\frac{y^2}{4a}$ is a single-valued function of $y$ (whereas $y=\pm 2\sqrt{ax}$ forces you to track two branches).

### Area between two curves

Now the powerhouse formula for JEE. Suppose two curves $y=f(x)$ (upper) and $y=g(x)$ (lower) enclose a region between their intersection points $x=a$ and $x=b$. A vertical strip there runs from the lower curve up to the upper curve, so its **height is the gap** $f(x)-g(x)$:

$$\boxed{\,A=\int_a^b\big(y_{\text{top}}-y_{\text{bottom}}\big)\,dx=\int_a^b\big(f(x)-g(x)\big)\,dx\,}$$

The beauty: **you never worry about the x-axis at all.** Even if both curves are below the axis, $\text{top}-\text{bottom}$ is still the positive strip height, so the answer is automatically the true area — as long as you've correctly identified which curve is on top. (If they cross inside $[a,b]$, split at the crossing and use $|f-g|$ on each piece.)

The limits $a,b$ are the **x-coordinates of the intersection points**, found by solving $f(x)=g(x)$.

The horizontal-strip version, when curves are written as $x=$ functions of $y$:

$$A=\int_c^d\big(x_{\text{right}}-x_{\text{left}}\big)\,dy.$$

### Standard regions you must know cold

These appear directly or as building blocks. Each is derived by the slice-and-integrate method; the symmetry shortcut (compute one quadrant, multiply) saves enormous time.

**Circle $x^2+y^2=a^2$.** By symmetry, area $=4\times$ (first-quadrant area):

$$A=4\int_0^a\sqrt{a^2-x^2}\,dx=4\left[\frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac{x}{a}\right]_0^a=4\cdot\frac{a^2}{2}\cdot\frac{\pi}{2}=\pi a^2.$$

The integral $\int\sqrt{a^2-x^2}\,dx=\frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac{x}{a}$ is a standard result from [[math-15-integrals]] — memorise it, you'll reuse it constantly for circles and ellipses (see [[math-11-circles]] for the geometry).

**Ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$.** Here $y=\frac{b}{a}\sqrt{a^2-x^2}$ in the first quadrant, so

$$A=4\int_0^a\frac{b}{a}\sqrt{a^2-x^2}\,dx=\frac{4b}{a}\cdot\frac{\pi a^2}{4}=\pi ab.$$

Notice: setting $b=a$ recovers $\pi a^2$, the circle. The whole ellipse is just a stretched circle, and stretching by $b/a$ in one direction scales area by $b/a$. (More on these shapes in [[math-12-conics]].)

**Parabola.** The area of $y^2=4ax$ bounded by its latus rectum $x=a$ (the *latus rectum* is just the vertical chord through the focus — here the line $x=a$, see [[math-12-conics]]; for this problem all you need is "the region between the curve and the vertical line $x=a$"): a horizontal strip of width $x=\frac{y^2}{4a}$ from the axis out to the curve, doubled for symmetry,

$$A=2\int_0^{2a}\Big(a-\frac{y^2}{4a}\Big)\,dy=2\Big[ay-\frac{y^3}{12a}\Big]_0^{2a}=\frac{8a^2}{3}.$$

A useful general fact: a parabolic segment fills exactly $\frac{2}{3}$ of its bounding rectangle (Archimedes knew this 2000 years before calculus).

### Curves with modulus and piecewise definitions

When $y=|f(x)|$ or $y=x|x|$ appears, **resolve the modulus into pieces first**, sketch, then integrate piece by piece. For example $y=x|x|$ means $y=x^2$ for $x\ge 0$ and $y=-x^2$ for $x<0$ — the curve sits below the axis on the left, so over $[-1,1]$ the geometric area is $\int_{-1}^0 x^2\,dx+\int_0^1 x^2\,dx=\frac{2}{3}$. Forgetting the modulus and computing $\int_{-1}^1 x|x|\,dx=0$ (odd function) gives the *signed* answer, not the area.

### A reliable JEE recipe

For any "find the area" problem:

1. **Sketch** the curves — rough is fine, but get the relative positions and intersections right.
2. **Find intersection points** (solve the equations simultaneously) — these are your limits.
3. **Choose strips:** vertical ($dx$) or horizontal ($dy$), whichever gives a single clean height/width and clean limits. Exploit symmetry to integrate one piece and multiply.
4. **Write the strip height:** $y_{\text{top}}-y_{\text{bottom}}$ (between curves) or $|f(x)|$ (against an axis).
5. **Integrate, take moduli where the region crosses, and add.**

Step 1 is non-negotiable: almost every wrong answer in this chapter comes from an un-drawn or mis-drawn picture.

## Worked examples

**Example 1 — basic area against the axis.** Find the area bounded by $y=x^2$, the x-axis, and the lines $x=1$, $x=2$.

The parabola is above the axis on $[1,2]$, so no sign trouble:
$$A=\int_1^2 x^2\,dx=\Big[\frac{x^3}{3}\Big]_1^2=\frac{8}{3}-\frac{1}{3}=\frac{7}{3}.$$

**Example 2 — sign change (curve crosses the axis).** Find the area bounded by the line $y=3x+2$, the x-axis, and the ordinates $x=-1$ and $x=1$.

The line hits the x-axis where $3x+2=0\Rightarrow x=-\frac{2}{3}$. On $[-1,-\tfrac23]$ it is **below** the axis; on $[-\tfrac23,1]$ it is **above**. Split and take moduli:
$$A=\left|\int_{-1}^{-2/3}(3x+2)\,dx\right|+\int_{-2/3}^{1}(3x+2)\,dx.$$
With antiderivative $\frac{3x^2}{2}+2x$:
$$\text{Left piece}=\left[\tfrac{3x^2}{2}+2x\right]_{-1}^{-2/3}=\Big(\tfrac{2}{3}-\tfrac{4}{3}\Big)-\Big(\tfrac{3}{2}-2\Big)=-\tfrac{2}{3}+\tfrac{1}{2}=-\tfrac{1}{6}\;\Rightarrow\;\tfrac{1}{6}.$$
$$\text{Right piece}=\left[\tfrac{3x^2}{2}+2x\right]_{-2/3}^{1}=\Big(\tfrac{3}{2}+2\Big)-\Big(-\tfrac{2}{3}\Big)=\tfrac{7}{2}+\tfrac{2}{3}=\tfrac{25}{6}.$$
$$A=\frac{1}{6}+\frac{25}{6}=\frac{26}{6}=\frac{13}{3}.$$
(Blindly computing $\int_{-1}^1(3x+2)\,dx=4$ would be wrong — that's the signed integral.)

**Example 3 — area between a parabola and a line.** Find the area enclosed between $y^2=4x$ and the line $y=2x-4$.

Substitute the line into the parabola. From the line, $x=\frac{y+4}{2}$; plug into $y^2=4x$:
$$y^2=4\cdot\frac{y+4}{2}=2y+8\;\Rightarrow\;y^2-2y-8=0\;\Rightarrow\;(y-4)(y+2)=0,$$
so $y=4$ (at $x=4$) and $y=-2$ (at $x=1$). **Horizontal strips are cleaner** here, since both curves give $x$ in terms of $y$: the line $x_{\text{right}}=\frac{y+4}{2}$ lies to the right of the parabola $x_{\text{left}}=\frac{y^2}{4}$ between $y=-2$ and $y=4$.
$$A=\int_{-2}^{4}\Big(\frac{y+4}{2}-\frac{y^2}{4}\Big)dy=\left[\frac{y^2}{4}+2y-\frac{y^3}{12}\right]_{-2}^{4}.$$
At $y=4$: $4+8-\frac{64}{12}=12-\frac{16}{3}=\frac{20}{3}$. At $y=-2$: $1-4+\frac{8}{12}=-3+\frac{2}{3}=-\frac{7}{3}$.
$$A=\frac{20}{3}-\Big(-\frac{7}{3}\Big)=\frac{27}{3}=9.$$

**Example 4 — region bounded by two parabolas (symmetry + intersection).** Find the area common to $y^2=4ax$ and $x^2=4ay$ (with $a>0$).

Solve simultaneously. From the second, $y=\frac{x^2}{4a}$; substitute into the first:
$$\Big(\frac{x^2}{4a}\Big)^2=4ax\;\Rightarrow\;\frac{x^4}{16a^2}=4ax\;\Rightarrow\;x^4=64a^3 x\;\Rightarrow\;x(x^3-64a^3)=0,$$
giving $x=0$ and $x=4a$. Between these, the upper boundary is $y=\sqrt{4ax}=2\sqrt{a}\,\sqrt{x}$ and the lower is $y=\frac{x^2}{4a}$ (check at, say, $x=a$: $\sqrt{4a\cdot a}=2a$ vs $\frac{a^2}{4a}=\frac{a}{4}$ — yes, the sideways parabola is on top). So
$$A=\int_0^{4a}\Big(2\sqrt a\,x^{1/2}-\frac{x^2}{4a}\Big)dx=\left[2\sqrt a\cdot\frac{2}{3}x^{3/2}-\frac{x^3}{12a}\right]_0^{4a}.$$
At $x=4a$: $\frac{4\sqrt a}{3}(4a)^{3/2}-\frac{(4a)^3}{12a}=\frac{4\sqrt a}{3}\cdot 8a^{3/2}-\frac{64a^3}{12a}=\frac{32a^2}{3}-\frac{16a^2}{3}=\frac{16a^2}{3}.$
$$A=\frac{16a^2}{3}.$$

## Common traps

- **Forgetting the modulus when the curve dips below the axis.** $\int f\,dx$ can be negative or can cancel — that is the *signed* integral, not the area. Always locate sign changes, split, and take $|\cdot|$ of each piece.
- **Not sketching.** Without a picture you can't tell which curve is on top, where they cross, or whether the region is above/below an axis. Almost every avoidable error traces back to a missing or wrong diagram.
- **Wrong "top minus bottom."** In the between-curves formula it's always $y_{\text{upper}}-y_{\text{lower}}$ (or $x_{\text{right}}-x_{\text{left}}$). If the curves swap which is on top inside the interval, split at the crossing — don't integrate straight through.
- **Limits = intersection points, not the axis intercepts.** For area *between curves*, the limits come from solving $f(x)=g(x)$, not from where a curve meets an axis.
- **Choosing the harder strip.** A region bounded by a sideways parabola $y^2=4ax$ and a slanted line is usually trivial with $dy$-strips and a nightmare with $dx$-strips (two branches). Pick the variable that makes the boundary single-valued.
- **Mixing up $a$ (semi-axis) factors in the ellipse/circle integral.** Keep $\sqrt{a^2-x^2}$ and the $\frac{b}{a}$ stretch factor straight; lost constants are the usual culprit in $\pi ab$ derivations.
- **Squaring/substituting without checking sign of the root.** $y=\pm\sqrt{\cdots}$ — in the first quadrant take the $+$ branch; track which branch bounds your region.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Find the area bounded by $y=\sin x$ and the x-axis between $x=0$ and $x=2\pi$.</summary>

$4$. The sine is positive on $[0,\pi]$ and negative on $[\pi,2\pi]$, so $A=\int_0^\pi\sin x\,dx+\big|\int_\pi^{2\pi}\sin x\,dx\big|=2+2=4$ — you must take the modulus, since the raw integral over $[0,2\pi]$ is $0$.

</details>

<details class="check"><summary>Checkpoint 2 — Set up (don't fully evaluate) the area between $y=x^2$ and $y=x$. Which is on top, and what are the limits?</summary>

Intersections: $x^2=x\Rightarrow x=0,1$. On $(0,1)$, $x>x^2$, so the line $y=x$ is on top: $A=\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$. Top is the curve with the larger $y$ on the interval — test a point like $x=\tfrac12$.

</details>

<details class="check"><summary>Checkpoint 3 — Why is the area enclosed by the ellipse $\frac{x^2}{16}+\frac{y^2}{9}=1$ equal to $12\pi$?</summary>

Here $a^2=16,\ b^2=9$, so $a=4,\ b=3$, and the ellipse area is $\pi ab=\pi\cdot4\cdot3=12\pi$. It's a circle of "radius mix" $a,b$: $\pi ab$ generalises $\pi r^2$.

</details>

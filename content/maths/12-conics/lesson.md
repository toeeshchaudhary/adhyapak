# Conic Sections

> Slice a cone with a plane and you get a curve — a parabola, an ellipse, or a hyperbola — and the *same* three curves trace the path of a thrown ball, the orbit of a planet, and the beam of a flashlight on a wall. Master them once and you've described the geometry of the entire universe.

**Prerequisites:** [[math-11-circles]]

## The big idea

Take an ice-cream cone — really, two cones tip-to-tip — and slice it with a flat blade. Tilt the blade a little and you get an **ellipse** (a squashed circle). Tilt it until it runs parallel to the cone's side and the curve opens up and never closes: a **parabola**. Tilt it steeper still, so it cuts *both* cones, and you get the two branches of a **hyperbola**. A horizontal slice gives a plain circle. These four — circle, ellipse, parabola, hyperbola — are the **conic sections**, and that's literally where the name comes from.

That's the geometric origin, but for JEE we need an *algebraic* handle. Here's the unifying idea that ties all of them together:

> A conic is the set of points $P$ whose distance from a fixed point (the **focus** $S$) is a constant multiple $e$ of its distance from a fixed line (the **directrix**).

$$\frac{SP}{PM} = e \qquad (PM = \text{distance from } P \text{ to the directrix})$$

That single ratio $e$ — the **eccentricity** — controls *which* conic you get:

- $e = 0$ → **circle** (focus and centre coincide),
- $0 < e < 1$ → **ellipse** (closed, "not quite a circle"),
- $e = 1$ → **parabola** (the knife-edge case),
- $e > 1$ → **hyperbola** (two branches).

So a conic is "a point trying to stay loyal to a focus and a directrix in fixed proportion." Everything else in this chapter is just working out what that loyalty looks like as an equation. This is the next chapter in the coordinate-geometry story after [[math-10-straight-lines]] and [[math-11-circles]] — same toolkit ([[found-09-intro-coordinate]]), richer curves.

## Build-up

### The general second-degree equation

Every conic, however rotated or shifted, is a **second-degree equation in two variables**:

$$ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0.$$

The cross-term $2hxy$ measures rotation; if $h = 0$ the axes are parallel to the coordinate axes. For JEE you mostly meet the *standard* (un-rotated, centred) forms below, but it's worth knowing the **discriminant test** $\Delta = h^2 - ab$ that classifies a non-degenerate conic:

- $h^2 - ab < 0$ → **ellipse** (and a circle when $a=b,\,h=0$),
- $h^2 - ab = 0$ → **parabola**,
- $h^2 - ab > 0$ → **hyperbola**.

(A circle is just $a=b$, $h=0$ — exactly the special second-degree curve you studied in [[math-11-circles]].) Let's derive each standard form from the focus–directrix definition.

### The parabola ($e = 1$)

Put the focus at $S=(a,0)$ and the directrix at $x=-a$. A point $P=(x,y)$ on the parabola satisfies $SP = PM$:

$$\sqrt{(x-a)^2 + y^2} = x + a.$$

Square both sides: $(x-a)^2 + y^2 = (x+a)^2$, which collapses (the $x^2$ and $a^2$ cancel) to

$$\boxed{y^2 = 4ax} \qquad (a>0).$$

This is the **standard right-opening parabola**. Read everything off it:

- **Vertex** $(0,0)$, **axis** the $x$-axis, **focus** $(a,0)$, **directrix** $x=-a$.
- **Latus rectum** — the focal chord perpendicular to the axis — has length $4a$ (the coefficient of $x$ is literally "the latus rectum"). Its endpoints are $(a,\pm 2a)$.
- **Parametric form:** $(at^2,\,2at)$. One real number $t$ sweeps the whole curve.

The four sister forms (just swap signs / variables):

| Equation | Opens | Focus | Directrix |
|---|---|---|---|
| $y^2=4ax$ | right | $(a,0)$ | $x=-a$ |
| $y^2=-4ax$ | left | $(-a,0)$ | $x=a$ |
| $x^2=4ay$ | up | $(0,a)$ | $y=-a$ |
| $x^2=-4ay$ | down | $(0,-a)$ | $y=a$ |

**Tangent and normal.** For $y^2=4ax$:
- Tangent at $(x_1,y_1)$: replace $y^2 \to yy_1$, $x \to \tfrac{x+x_1}{2}$ to get $yy_1 = 2a(x+x_1)$.
- Tangent at parameter $t$: $ty = x + at^2$, slope $1/t$.
- Tangent of slope $m$: $y = mx + \dfrac{a}{m}$ — always touches the parabola (condition $c = a/m$).
- Normal at $t$: $y = -tx + 2at + at^3$, slope $-t$.

A lovely **reflection property**: every ray parallel to the axis reflects off the parabola straight to the focus. That's why satellite dishes, car headlights and the parabolic mirrors of telescopes ([[phy-23-ray-optics]]) are parabolic.

### The ellipse ($0 < e < 1$)

Now the curve closes. The cleanest definition is the **two-focus** one:

> An ellipse is the set of points the **sum** of whose distances from two fixed foci is constant: $SP + S'P = 2a$.

Place foci at $(\pm c, 0)$ and demand $SP+S'P=2a$. Grinding through the algebra (square, isolate, square again) gives

$$\boxed{\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1}, \qquad b^2 = a^2(1-e^2),\quad c = ae.$$

Take $a>b$ so the **major axis** is along $x$. Then:

- **Vertices** $(\pm a,0)$; major axis length $2a$, minor axis length $2b$.
- **Foci** $(\pm c, 0) = (\pm ae, 0)$, with $c^2 = a^2 - b^2$.
- **Eccentricity** $e = \dfrac{c}{a} = \sqrt{1 - \dfrac{b^2}{a^2}}$ — closer to $0$ means rounder, closer to $1$ means more cigar-shaped.
- **Directrices** $x = \pm \dfrac{a}{e}$.
- **Latus rectum** length $\dfrac{2b^2}{a}$, endpoints $\left(\pm ae,\ \pm \dfrac{b^2}{a}\right)$.
- **Parametric form:** $(a\cos\theta,\ b\sin\theta)$, where $\theta$ is the **eccentric angle** (the angle on the auxiliary circle $x^2+y^2=a^2$, not the polar angle).

If instead $b>a$, the major axis is along $y$, foci at $(0,\pm be)$ with $a^2=b^2(1-e^2)$ — *always test which denominator is bigger first.*

**Tangent** to $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$:
- At $(x_1,y_1)$: $\dfrac{xx_1}{a^2}+\dfrac{yy_1}{b^2}=1$ (the "$T=0$" rule: replace $x^2\to xx_1$, $y^2\to yy_1$).
- At angle $\theta$: $\dfrac{x\cos\theta}{a}+\dfrac{y\sin\theta}{b}=1$.
- Slope form: $y = mx \pm \sqrt{a^2m^2 + b^2}$ — the **condition of tangency** $c^2 = a^2m^2+b^2$.

**Normal** (the line through the point, perpendicular to the tangent there):
- At $(x_1,y_1)$: $\dfrac{a^2 x}{x_1} - \dfrac{b^2 y}{y_1} = a^2 - b^2$. (Quick way to remember: in the tangent $\frac{xx_1}{a^2}+\frac{yy_1}{b^2}=1$, flip each coefficient and change the inner $+$ to a $-$.)
- At angle $\theta$: $ax\sec\theta - by\csc\theta = a^2 - b^2$.

The reflection property here sends a ray from one focus to the *other* focus — the principle behind "whispering galleries." An ellipse is also exactly the orbit of a planet, with the Sun at one focus ([[phy-07-gravitation]], Kepler's first law).

### The hyperbola ($e > 1$)

Flip the sign and the curve opens into two branches. The two-focus definition uses a **difference**:

> A hyperbola is the set of points the absolute **difference** of whose distances from two foci is constant: $|SP - S'P| = 2a$.

Standard form:

$$\boxed{\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1}, \qquad b^2 = a^2(e^2-1),\quad c = ae.$$

- **Vertices** $(\pm a,0)$; **transverse axis** $2a$ (the axis that cuts the curve), **conjugate axis** $2b$ (the one that doesn't).
- **Foci** $(\pm ae,0)$ with $c^2 = a^2 + b^2$; **eccentricity** $e = \sqrt{1 + \dfrac{b^2}{a^2}} > 1$.
- **Directrices** $x = \pm \dfrac{a}{e}$; **latus rectum** $\dfrac{2b^2}{a}$.
- **Asymptotes:** the lines the branches hug at infinity, $y = \pm \dfrac{b}{a}x$, i.e. $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=0$. The hyperbola and its asymptotes differ only by the constant on the right.
- **Conjugate hyperbola:** $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=-1$ shares the *same* asymptotes; if $e,e'$ are the two eccentricities then $\dfrac{1}{e^2}+\dfrac{1}{e'^2}=1$.
- **Parametric form:** $(a\sec\theta,\ b\tan\theta)$.

**Tangent** at $(x_1,y_1)$: $\dfrac{xx_1}{a^2}-\dfrac{yy_1}{b^2}=1$; slope form $y=mx\pm\sqrt{a^2m^2-b^2}$ (tangency $c^2=a^2m^2-b^2$).

**Normal** at $(x_1,y_1)$: $\dfrac{a^2 x}{x_1} + \dfrac{b^2 y}{y_1} = a^2 + b^2$ (same flip-the-coefficients trick as the ellipse, but with the signs landing as $+$ on the left and $+$ on the right because of the hyperbola's own sign pattern). At parameter $\theta$: $ax\cos\theta + by\cot\theta = a^2 + b^2$.

**Rectangular (equilateral) hyperbola:** when $a=b$, the asymptotes are perpendicular and $e=\sqrt2$. Rotating $x^2-y^2=a^2$ by $45^\circ$ puts the asymptotes on the axes and gives the friendly form

$$xy = c^2,\qquad \text{parametric } \left(ct,\ \tfrac{c}{t}\right),\quad \text{tangent at } t:\ \frac{x}{t}+yt = 2c.$$

This $xy=c^2$ shape is the inverse-proportion curve — exactly Boyle's law $PV=\text{const}$ ([[phy-12-kinetic-theory]]).

### One toolkit for all three (the $T$, $S_1$ machinery)

A huge time-saver: write any conic as $S=0$. For a point $P=(x_1,y_1)$ define
$$S_1 = (\text{plug } P \text{ into } S),\qquad T = (\text{the "split" form: } x^2\to xx_1,\ y^2\to yy_1,\ x\to \tfrac{x+x_1}{2}).$$

Then, uniformly across parabola/ellipse/hyperbola (and circle):

- **Tangent at $P$ on the curve:** $T = 0$.
- **Chord of contact** from an external point $P$: $T = 0$.
- **Polar** of $P$: $T = 0$.
- **Chord bisected at $P$:** $T = S_1$.
- **Position of a point:** $S_1>0$ outside, $=0$ on, $<0$ inside (sign convention per conic).
- **Pair of tangents** from $P$: $SS_1 = T^2$.

This is the same $T$-and-$S_1$ algebra you already met for the circle in [[math-11-circles]] — conics just reuse it.

### Director circle and other loci

The **director circle** is the locus of points from which two *perpendicular* tangents can be drawn:
- Ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$: director circle $x^2+y^2=a^2+b^2$.
- Hyperbola: $x^2+y^2=a^2-b^2$ (exists only if $a>b$).
- Parabola: the directrix itself ($x=-a$) — a degenerate "circle of infinite radius."

The **auxiliary circle** of an ellipse is $x^2+y^2=a^2$ (the circle on the major axis); the parametric point $(a\cos\theta,b\sin\theta)$ is the vertical projection of $(a\cos\theta,a\sin\theta)$ on it. Many JEE problems are pure **locus** problems — set up the defining condition, eliminate the parameter, and a conic falls out (the toolkit of [[found-09-intro-coordinate]]).

## Worked examples

**Example 1 — read a parabola (JEE Main level).** Find the focus, directrix and latus-rectum length of $x^2 = -12y$.

Compare with $x^2 = -4ay$: $4a = 12 \Rightarrow a = 3$. It opens **downward**, so vertex $(0,0)$, **focus** $(0,-3)$, **directrix** $y = 3$, **latus rectum** $= 4a = 12$. Endpoints of the latus rectum: $(\pm 6, -3)$.

**Example 2 — ellipse with a tangency condition.** For what $c$ is $y = 2x + c$ tangent to $\dfrac{x^2}{4}+\dfrac{y^2}{9}=1$?

Here the major axis is along $y$ ($b^2=9>a^2=4$). The tangency condition for $\frac{x^2}{A^2}+\frac{y^2}{B^2}=1$ with line $y=mx+c$ is $c^2 = A^2m^2 + B^2$, with $A^2=4,\ B^2=9,\ m=2$:
$$c^2 = 4(4) + 9 = 25 \;\Rightarrow\; c = \pm 5.$$
So the two tangents of slope $2$ are $y = 2x \pm 5$.

**Example 3 — chord of contact + a parameter (JEE Advanced).** From the point $P(1,4)$, tangents are drawn to the parabola $y^2 = 4x$. Find the chord of contact and the area of the triangle formed by the two tangents and the chord of contact.

Here $S: y^2 - 4x = 0$, $a=1$. Chord of contact is $T=0$: $yy_1 = 2a(x+x_1)$, i.e.
$$4y = 2(x+1)\;\Rightarrow\; 2y = x + 1.$$
Find where the tangents touch: substitute $x = 2y-1$ into $y^2 = 4x$: $y^2 = 8y - 4 \Rightarrow y^2 - 8y + 4 = 0$. The touch-points have $y = 4 \pm 2\sqrt3$, so chord-of-contact length and the apex $P$ give the triangle. Using the standard result, the area of the triangle formed by the pair of tangents and the chord of contact of $y^2=4ax$ from $(x_1,y_1)$ is
$$\text{Area} = \frac{(y_1^2 - 4ax_1)^{3/2}}{2a}.$$
Here $y_1^2 - 4ax_1 = 16 - 4 = 12$, $a=1$, so $\text{Area} = \dfrac{12^{3/2}}{2} = \dfrac{12\sqrt{12}}{2} = 6\cdot 2\sqrt3 = 12\sqrt3$ square units.

**Example 4 — hyperbola eccentricity from foci/asymptote (JEE Advanced).** A hyperbola has its transverse axis along the $x$-axis, passes through $(3, 0)$, and one asymptote is $y = \dfrac{4}{3}x$. Find its eccentricity and the distance between the foci.

Vertex $(3,0)$ gives $a = 3$. The asymptote slope is $\dfrac{b}{a} = \dfrac{4}{3} \Rightarrow b = 4$. Then
$$c = \sqrt{a^2 + b^2} = \sqrt{9 + 16} = 5,\qquad e = \frac{c}{a} = \frac{5}{3}.$$
Distance between foci $= 2c = 10$. (Check $e>1$ — yes, it's a hyperbola.) The equation is $\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$.

## Common traps

- **Which axis is major/transverse?** For an ellipse, the **larger denominator** carries $a^2$ and sets the major axis. Compute $e$ from the *right* relation: $b^2=a^2(1-e^2)$ for an ellipse but $b^2=a^2(e^2-1)$ for a hyperbola. Mixing these is the single most common error.
- **$c^2$ sign flips.** Ellipse: $c^2 = a^2 - b^2$. Hyperbola: $c^2 = a^2 + b^2$. The plus/minus is *not* interchangeable.
- **Eccentric angle $\ne$ polar angle.** The $\theta$ in $(a\cos\theta, b\sin\theta)$ lives on the auxiliary circle. The actual angle the radius makes at the origin is generally different.
- **Tangency condition is conic-specific.** $c^2 = a^2m^2 + b^2$ (ellipse) vs $c^2 = a^2m^2 - b^2$ (hyperbola) vs $c = a/m$ (parabola). Don't transplant one onto another.
- **"$T=0$" needs the point *on* the relevant side.** $T=0$ is a tangent only if $P$ lies *on* the conic; from an external point the very same equation $T=0$ is the **chord of contact**, not a tangent. Same algebra, different meaning.
- **Latus rectum vs semi-latus rectum.** Full latus rectum of an ellipse/hyperbola is $\dfrac{2b^2}{a}$; for a parabola it's $4a$. Halving by accident loses marks.
- **Don't assume a second-degree equation is a circle.** Only $a=b$, $h=0$ (and no $xy$) gives a circle; otherwise classify with $h^2-ab$.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — The ellipse $\frac{x^2}{25}+\frac{y^2}{16}=1$ has what eccentricity and foci?</summary>

$a^2=25,\ b^2=16$, so $c^2 = 25-16 = 9 \Rightarrow c=3$. Eccentricity $e = c/a = 3/5$. Foci $(\pm 3, 0)$.

Why: major axis is along $x$ (larger denominator), and for an ellipse $c^2=a^2-b^2$.

</details>

<details class="check"><summary>Checkpoint 2 — Is the line $y = x + 3$ a tangent to $y^2 = 4x$?</summary>

Slope-form tangent is $y = mx + a/m$ with $a=1$. For $m=1$ the tangent is $y = x + 1$. Since the constant is $3 \ne 1$, the line $y=x+3$ is **not** tangent (it's a secant — it cuts the parabola twice).

Why: a line of slope $m$ touches $y^2=4ax$ only when $c = a/m$.

</details>

<details class="check"><summary>Checkpoint 3 — Why do a hyperbola and its conjugate share the same asymptotes?</summary>

$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$ and $\frac{x^2}{a^2}-\frac{y^2}{b^2}=-1$ differ only in the constant on the right; both approach $\frac{x^2}{a^2}-\frac{y^2}{b^2}=0$, i.e. $y=\pm\frac{b}{a}x$, as $x,y\to\infty$. The $\pm 1$ becomes negligible at infinity, so the limiting lines — the asymptotes — are identical.

</details>

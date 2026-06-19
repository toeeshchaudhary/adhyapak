# Circles

> A GPS satellite knows *only* its distance to you — so the set of all places you *could* be is a circle around it; pin down three satellites and the three circles cross at exactly one point: you. A circle is nothing more than "all points at a fixed distance from a centre," and turning that one sentence into algebra unlocks an entire JEE chapter.

**Prerequisites:** [[math-10-straight-lines]]

## The big idea

Take a point $C$ — the **centre** — and a length $r$ — the **radius**. The **circle** is the set of *every* point in the plane whose distance from $C$ equals $r$. That's it. No more, no less.

The whole chapter is just this definition translated into coordinates using one tool you already own: the **distance formula** from [[math-09-intro-coordinate]]. If $P(x,y)$ is on the circle and $C(h,k)$ is the centre, then "distance $PC$ equals $r$" becomes

$$\sqrt{(x-h)^2 + (y-k)^2} = r \quad\Longrightarrow\quad (x-h)^2 + (y-k)^2 = r^2.$$

Every other formula you'll meet — tangents, chords, the general equation, families of circles — is a *consequence* of squeezing this one statement. Master the definition geometrically and the algebra becomes bookkeeping. The recurring superpower is this: **whenever you're stuck, drop back to "distance from the centre" and compare it to $r$.** Inside means distance $< r$, on the circle means $= r$, outside means $> r$.

## Build-up

### The standard equation

From the definition, the circle with centre $C(h,k)$ and radius $r$ is

$$\boxed{(x-h)^2 + (y-k)^2 = r^2.}$$

Special case — centre at the origin: $x^2 + y^2 = r^2$. The simplest circle of all.

### The general equation

Expand the standard form and collect terms:

$$x^2 + y^2 - 2hx - 2ky + (h^2 + k^2 - r^2) = 0.$$

Rename the constants $-2h = 2g$, $-2k = 2f$, $h^2+k^2-r^2 = c$. Then every circle can be written in the **general form**

$$\boxed{x^2 + y^2 + 2gx + 2fy + c = 0,}$$

from which we read off

$$\text{centre} = (-g,\,-f), \qquad r = \sqrt{g^2 + f^2 - c}.$$

Three things this teaches you to *recognise* a circle instantly:

- **Coefficients of $x^2$ and $y^2$ are equal** (here both $1$). If a problem gives $ax^2+ay^2+\dots=0$, divide by $a$ first.
- **No $xy$ term.** An $xy$ term means it's a rotated conic, not a circle.
- The radius is **real** only if $g^2+f^2-c > 0$. If it equals $0$ the "circle" is a single **point circle**; if it's negative the equation describes nothing real (an **imaginary circle**).

### Circle on a diameter

If $A(x_1,y_1)$ and $B(x_2,y_2)$ are the *ends of a diameter*, any point $P$ on the circle sees the diameter at a right angle (angle in a semicircle, from [[found-08-geometry-mensuration]]). So $PA \perp PB$. Writing out "the displacement from $A$ to $P$ is perpendicular to the displacement from $B$ to $P$" coordinate-by-coordinate gives the compact form:

$$\boxed{(x-x_1)(x-x_2) + (y-y_1)(y-y_2) = 0.}$$

A clean, memorable form — no need to find the centre and radius first.

### Position of a point — the power of a point

Define, for any circle $S \equiv x^2+y^2+2gx+2fy+c$, the quantity you get by *plugging in* a point $P(x_1,y_1)$:

$$S_1 \equiv x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c.$$

Then $S_1$ is exactly $CP^2 - r^2$, the **power of the point** $P$. Hence

$$S_1 > 0 \Rightarrow P \text{ outside}, \quad S_1 = 0 \Rightarrow P \text{ on}, \quad S_1 < 0 \Rightarrow P \text{ inside}.$$

When $P$ is outside, $\sqrt{S_1}$ is the **length of the tangent** from $P$ to the circle (Pythagoras on the right triangle centre–$P$–point of contact):

$$\boxed{\ell_{\text{tangent}} = \sqrt{S_1} = \sqrt{x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c}.}$$

### Line meets circle: secant, tangent, or miss

Take a line $L$ and a circle with centre $C$, radius $r$. Let $d$ = perpendicular distance from $C$ to $L$ (the distance-from-a-line formula in [[math-10-straight-lines]]). Compare $d$ with $r$:

- $d < r$ — line cuts the circle in **two** points (a **secant** / chord).
- $d = r$ — line just touches: **tangent**, one point.
- $d > r$ — line **misses** entirely.

This single comparison answers "how many intersection points?" without solving the quadratic. The **tangency condition** $d = r$ is one of the most-used tools in the chapter.

For the line $y = mx + c$ and circle $x^2+y^2=a^2$: distance from origin is $\frac{|c|}{\sqrt{1+m^2}}$, so the line is tangent iff $c^2 = a^2(1+m^2)$, i.e. $c = \pm a\sqrt{1+m^2}$. Hence

$$\boxed{y = mx \pm a\sqrt{1+m^2}}$$

is tangent to $x^2+y^2=a^2$ for **every** slope $m$ — a ready-made tangent line.

### Tangent and normal at a point — the "$T = 0$" machine

The tangent to $x^2+y^2=a^2$ at the point $(x_1,y_1)$ on it is

$$x x_1 + y y_1 = a^2.$$

The pattern: **replace $x^2 \to xx_1$, $y^2 \to yy_1$** (and, in the general circle, $2gx \to g(x+x_1)$, $2fy \to f(y+y_1)$, $c\to c$). For the general circle this gives the master formula, written $T = 0$:

$$\boxed{T \equiv x x_1 + y y_1 + g(x+x_1) + f(y+y_1) + c = 0.}$$

- If $(x_1,y_1)$ lies **on** the circle, $T=0$ is the **tangent** at that point.
- If $(x_1,y_1)$ lies **outside**, $T=0$ is the **chord of contact** — the line joining the two points where the tangents from $(x_1,y_1)$ touch.
- For a general internal point, $T = S_1$ is the **equation of the chord bisected at $(x_1,y_1)$** (the chord whose midpoint is that point).

The **normal** at a point on a circle always passes through the **centre** (the radius is perpendicular to the tangent). So the normal at $(x_1,y_1)$ on $x^2+y^2+2gx+2fy+c=0$ is simply the line through $(x_1,y_1)$ and $(-g,-f)$.

### Parametric form

Because a point at distance $r$ from $C(h,k)$ at angle $\theta$ has coordinates $(h+r\cos\theta,\,k+r\sin\theta)$, the circle $(x-h)^2+(y-k)^2=r^2$ is traced by

$$\boxed{x = h + r\cos\theta, \qquad y = k + r\sin\theta, \qquad \theta\in[0,2\pi).}$$

This is just the unit-circle definition of [[math-08-trigonometry]] scaled and shifted. Parametrising kills constraints: any point on the circle is *one* number $\theta$, turning two-variable problems into one-variable ones. The chord joining parameters $\alpha$ and $\beta$ on $x^2+y^2=a^2$ is

$$x\cos\tfrac{\alpha+\beta}{2} + y\sin\tfrac{\alpha+\beta}{2} = a\cos\tfrac{\alpha-\beta}{2}.$$

### Two circles: the radical axis and family of circles

Given two circles $S_1=0$ and $S_2=0$ (both in general form with unit $x^2,y^2$ coefficients), subtract them. The second-degree terms cancel and you're left with a **line**:

$$S_1 - S_2 = 0 \quad\Longrightarrow\quad \text{the \textbf{radical axis}.}$$

Every point on the radical axis has *equal tangent lengths* to both circles. If the circles intersect, the radical axis is precisely their **common chord**. The radical axis is always perpendicular to the line joining the two centres.

**Family of circles** — the workhorse for "circle through the intersection of...":

- Through the intersections of $S=0$ and a line $L=0$: $\;S + \lambda L = 0$.
- Through the intersections of two circles $S_1=0$ and $S_2=0$: $\;S_1 + \lambda S_2 = 0$ (for $\lambda \ne -1$; at $\lambda=-1$ it degenerates to the radical axis/common chord).

Pick $\lambda$ to satisfy one extra condition (passes through a point, has a given radius, centre on a line). This avoids ever solving for the intersection points explicitly.

### Angle of intersection and orthogonality

Two circles meet at an angle; with centres distance $d$ apart and radii $r_1,r_2$, the angle $\theta$ between them at a crossing point satisfies

$$\cos\theta = \frac{r_1^2 + r_2^2 - d^2}{2 r_1 r_2}.$$

They cut **orthogonally** (at $90^\circ$) when $d^2 = r_1^2 + r_2^2$, which in general-form constants is the elegant condition

$$\boxed{2g_1 g_2 + 2f_1 f_2 = c_1 + c_2.}$$

### How two circles sit relative to each other

Let $d$ = distance between centres, radii $r_1 \ge r_2$. Compare $d$ with $r_1\pm r_2$ to count common tangents:

- $d > r_1+r_2$ — separate, outside each other: **4** common tangents.
- $d = r_1+r_2$ — touch **externally**: **3** tangents.
- $|r_1-r_2| < d < r_1+r_2$ — intersect at two points: **2** tangents.
- $d = |r_1-r_2|$ — touch **internally**: **1** tangent.
- $d < |r_1-r_2|$ — one inside the other: **0** tangents.

The number of common tangents is a favourite quick-fire JEE question — just compute $d$ and compare.

## Worked examples

**Example 1 — centre, radius, and a point's position.**
Find the centre and radius of $2x^2 + 2y^2 - 8x + 12y - 6 = 0$, and decide where $(1,1)$ lies.

First make the $x^2,y^2$ coefficients $1$: divide by $2$:
$$x^2 + y^2 - 4x + 6y - 3 = 0.$$
So $2g=-4,\,2f=6,\,c=-3 \Rightarrow g=-2,\,f=3,\,c=-3$. Centre $(-g,-f)=(2,-3)$, radius $\sqrt{g^2+f^2-c}=\sqrt{4+9+3}=\sqrt{16}=4$.
Power of $(1,1)$: $S_1 = 1+1-4+6-3 = 1 > 0$, so $(1,1)$ is **outside**, and the tangent length from it is $\sqrt{1}=1$.

**Example 2 — tangency fixes a parameter.**
For what $c$ is the line $3x + 4y = c$ tangent to $x^2+y^2-2x-4y-20=0$?

Centre $(1,2)$, radius $\sqrt{1+4+20}=5$. Distance from $(1,2)$ to $3x+4y-c=0$:
$$d = \frac{|3(1)+4(2)-c|}{\sqrt{9+16}} = \frac{|11-c|}{5}.$$
Tangency demands $d=r=5$: $|11-c|=25 \Rightarrow c = 36$ or $c = -14$.

**Example 3 — chord of contact and circle on a diameter.**
From $P(4,3)$, tangents are drawn to $x^2+y^2=9$. Find the chord of contact, then the circle on the chord-of-contact endpoints... actually find the circle through $P$ and the two contact points.

Chord of contact ($T=0$ with $(x_1,y_1)=(4,3)$): $\;4x + 3y = 9$.
The two contact points $A,B$ together with $P$ form a triangle, and since each radius is $\perp$ to a tangent, $\angle OAP = \angle OBP = 90^\circ$ where $O$ is the centre. So $A,B$ lie on the circle with diameter $OP$. With $O(0,0)$ and $P(4,3)$, the circle on diameter $OP$ is
$$(x-0)(x-4) + (y-0)(y-3) = 0 \;\Rightarrow\; x^2+y^2-4x-3y=0,$$
which passes through $O$, $A$, $B$, and $P$ — a tidy way to capture all the contact geometry at once.

**Example 4 — family of circles through an intersection.**
Find the circle passing through the intersection points of $x^2+y^2-6x=0$ and $x^2+y^2-4y=0$ that also passes through $(1,1)$.

Use the family $S_1 + \lambda S_2 = 0$:
$$(x^2+y^2-6x) + \lambda(x^2+y^2-4y) = 0.$$
Substitute $(1,1)$: $(1+1-6) + \lambda(1+1-4) = -4 + \lambda(-2) = 0 \Rightarrow \lambda = -2.$
Then $(1+\lambda) = -1$, so the equation $-(x^2+y^2) -6x +8y = 0$, i.e. dividing by $-1$:
$$x^2 + y^2 + 6x - 8y = 0.$$
Centre $(-3,4)$, radius $\sqrt{9+16}=5$. (Check: $(1,1)$ gives $1+1+6-8=0$. ✓)

## Common traps

- **Forgetting to normalise.** In the general form, the radius formula and centre only work when the coefficients of $x^2$ and $y^2$ are **$1$**. Always divide through first (Example 1).
- **Sign slips in centre.** Centre is $(-g,-f)$, *not* $(g,f)$. With $2gx = -4x$ you have $g=-2$, so the $x$-coordinate of the centre is $+2$.
- **Imaginary radius.** If $g^2+f^2-c < 0$ there is *no real circle* — don't blindly report a radius. Check the discriminant.
- **Using $T=0$ for a point not on the circle and calling it a tangent.** $T=0$ is the tangent *only* when $(x_1,y_1)$ lies on the circle; off the circle (outside) it's the chord of contact, not a tangent line.
- **Tangent-line slope form, both signs.** $y=mx\pm a\sqrt{1+m^2}$ has **two** tangents per slope — don't drop the $\pm$.
- **Counting common tangents off the radius difference.** Compare $d$ with both $r_1+r_2$ *and* $|r_1-r_2|$; internal tangency ($d=|r_1-r_2|$) gives $1$ tangent, not $3$.
- **Radical axis only after normalising.** $S_1-S_2$ gives a line only when both circles have unit $x^2,y^2$ coefficients; otherwise the quadratic terms don't cancel.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Does $x^2 + y^2 + 4x - 6y + 15 = 0$ represent a real circle?</summary>

$g=2,\,f=-3,\,c=15$, so $g^2+f^2-c = 4+9-15 = -2 < 0$. The radius is imaginary, so it is **not** a real circle.

</details>

<details class="check"><summary>Checkpoint 2 — Length of the tangent from $(6,8)$ to $x^2+y^2=25$.</summary>

$\ell = \sqrt{S_1} = \sqrt{36+64-25} = \sqrt{75} = 5\sqrt{3}$. Because $S_1 = 75 > 0$, the point is outside, so a real tangent exists.

</details>

<details class="check"><summary>Checkpoint 3 — How many common tangents do $x^2+y^2=4$ and $(x-5)^2+y^2=9$ have?</summary>

$r_1=2,\,r_2=3,\,d=5$. Since $d = r_1+r_2 = 5$, the circles touch **externally**, giving **3** common tangents.

</details>

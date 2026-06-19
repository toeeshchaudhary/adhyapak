# Straight Lines

> Every GPS route, every ruled notebook line, every "best-fit" trend through scattered data, and half of JEE coordinate geometry comes down to one humble object: a line you can pin down with just a slope and a point — like aiming a laser by choosing where it sits and how steeply it tilts.

**Prerequisites:** [[found-09-intro-coordinate]]

## The big idea

A **straight line** is the set of all points that march in one fixed direction forever. The genius of coordinate geometry — Descartes' idea from 1637 — is that we can capture this *infinite* set of points with one *finite* algebraic equation. Feed a point $(x,y)$ into the equation: if it's satisfied, the point is **on** the line; if not, it's **off**.

Two numbers completely nail down any non-vertical line:

- **where** it sits (one point it passes through), and
- **how steep** it is (its **slope**).

That's it. Two pieces of information, and the whole infinite line is determined. Everything in this chapter — the five "forms" of a line's equation, angles, distances, the special points of a triangle — is just clever bookkeeping built on top of *slope* and *a point*. Master slope and you've half-mastered the chapter.

## Build-up

### Slope — the single most important number

Imagine walking along a line from left to right. The **slope** $m$ measures *how much you climb (rise) for every step you take to the right (run)*:

$$m = \frac{\text{rise}}{\text{run}} = \frac{y_2 - y_1}{x_2 - x_1} \quad (x_1 \neq x_2)$$

A positive slope climbs uphill; negative goes downhill; zero is flat (horizontal); and a **vertical** line has $x_2 = x_1$, so the run is $0$ — division by zero — its slope is **undefined**. (That "undefined" is exactly the kind of edge case from [[found-01-arithmetic]] that trips people up.)

Slope is also tied to the **angle of inclination** $\theta$, the angle the line makes with the positive $x$-axis, measured anticlockwise, $0° \le \theta < 180°$:

$$m = \tan\theta, \qquad \theta \neq 90°$$

This connects straight lines straight into [[found-10-intro-trig]] and [[math-08-trigonometry]] — a line that rises at $45°$ has slope $\tan 45° = 1$; a line at $60°$ has slope $\sqrt{3}$.

**Two lines, related by slope:**

- **Parallel** $\iff$ equal slopes: $m_1 = m_2$ (same tilt, never meet).
- **Perpendicular** $\iff$ slopes are negative reciprocals: $m_1 m_2 = -1$.

The perpendicular rule is worth deriving: if line 1 has inclination $\alpha$, a perpendicular line has inclination $\alpha + 90°$, so its slope is
$$\tan(\alpha + 90°) = -\cot\alpha = -\frac{1}{\tan\alpha} = -\frac{1}{m_1},$$
hence $m_1 m_2 = -1$. (Memory hook: flip the fraction, flip the sign.)

**Collinearity.** Three points $A,B,C$ lie on one line $\iff$ slope of $AB$ = slope of $BC$. Equivalently, the triangle they form has **zero area** — a fact we'll use shortly.

### The five forms of a line's equation

There's no single "the" equation of a line — you pick the form that matches the data you're given. They are all the same line wearing different clothes.

**1. Point–slope form** — *you know one point $(x_0,y_0)$ and the slope $m$.* Every other point $(x,y)$ must give the same slope back to $(x_0,y_0)$:
$$\boxed{\,y - y_0 = m(x - x_0)\,}$$
This is the master form — the other four are special cases of it.

**2. Slope–intercept form** — *you know the slope $m$ and the $y$-intercept $c$* (where the line crosses the $y$-axis, point $(0,c)$). Plug into point–slope:
$$\boxed{\,y = mx + c\,}$$
Reading off a line's slope and intercept by rearranging into this form is a reflex you'll use constantly.

**3. Two-point form** — *you know two points $(x_1,y_1)$ and $(x_2,y_2)$.* Compute the slope, then use point–slope:
$$\boxed{\,y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)\,}$$

**4. Intercept form** — *you know the $x$-intercept $a$ and $y$-intercept $b$* (the line cuts the axes at $(a,0)$ and $(0,b)$):
$$\boxed{\,\frac{x}{a} + \frac{y}{b} = 1\,}$$
Beautifully symmetric — and instantly tells you where the line meets each axis.

**5. Normal (perpendicular) form** — *you know the length $p$ of the perpendicular from the origin to the line, and the angle $\omega$ that perpendicular makes with the positive $x$-axis* ($p \ge 0$):
$$\boxed{\,x\cos\omega + y\sin\omega = p\,}$$
This is the form that shines when distances-from-origin matter.

**Horizontal & vertical special cases:** a horizontal line is $y = k$ (slope $0$); a vertical line is $x = k$ (slope undefined — it has *no* slope–intercept form, the classic trap).

### General form — and how to extract everything from it

Any line can be written as the **general linear equation**
$$Ax + By + C = 0 \qquad (A, B \text{ not both } 0).$$

From this single form you can read off everything by rearranging:

- **Slope:** $m = -\dfrac{A}{B}$ (provided $B \neq 0$).
- **$x$-intercept:** $-\dfrac{C}{A}$; **$y$-intercept:** $-\dfrac{C}{B}$.
- **Normal form:** divide through by $\pm\sqrt{A^2+B^2}$ (choose the sign making the constant side positive).

Being fluent at converting *general $\leftrightarrow$ slope-intercept $\leftrightarrow$ intercept* is half the battle in exam problems.

### Angle between two lines

Two intersecting lines make two angles (supplementary). If their slopes are $m_1, m_2$, the **acute** angle $\theta$ between them satisfies
$$\tan\theta = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right|.$$

This comes straight from the trig identity $\tan(\alpha_2 - \alpha_1) = \dfrac{\tan\alpha_2 - \tan\alpha_1}{1 + \tan\alpha_1\tan\alpha_2}$ with $m_i = \tan\alpha_i$ (see [[math-08-trigonometry]]). The absolute value just picks out the acute angle. Two consistency checks fall out instantly: if $m_1 = m_2$ the numerator is $0$ ($\theta = 0$, parallel); if $1 + m_1 m_2 = 0$ the expression blows up ($\theta = 90°$, perpendicular).

### Distance of a point from a line

The distance from a point $P(x_1, y_1)$ to the line $Ax + By + C = 0$ is the length of the perpendicular dropped from $P$:
$$\boxed{\,d = \frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}}\,}$$

Just plug the point into the left side of the equation and divide by $\sqrt{A^2+B^2}$. The absolute value reflects that distance is never negative — but the **sign** of $Ax_1 + By_1 + C$ (before taking $|\cdot|$) tells you *which side* of the line $P$ is on. Two points are on the **same side** iff that expression has the same sign for both — a fact you'll reuse in [[math-12-conics]] and optimisation.

**Distance between two parallel lines** $Ax + By + C_1 = 0$ and $Ax + By + C_2 = 0$ (note: identical $A, B$):
$$d = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}.$$
Derivation: take any point on the first line, measure its distance to the second using the formula above. If the lines are given with different coefficients, scale one until the $A,B$ match.

**Foot of perpendicular & image (reflection).** To find the foot $M$ of the perpendicular from $P(x_1,y_1)$ to $Ax+By+C=0$, and the mirror image $Q$ of $P$ across the line, use:
$$\frac{x_1 - x'}{A} = \frac{y_1 - y'}{B} = -\frac{Ax_1 + By_1 + C}{A^2 + B^2}.$$
With the right-hand factor $\lambda = -\dfrac{Ax_1+By_1+C}{A^2+B^2}$, the **foot** is $M = (x_1 + A\lambda,\ y_1 + B\lambda)$ and the **image** (double the displacement) is $Q = (x_1 + 2A\lambda,\ y_1 + 2B\lambda)$. This single tool handles "reflection in a mirror" and "image of a point" problems — and underlies how light bounces off surfaces in [[phy-23-ray-optics]].

### Point of intersection, concurrency, and the family of lines

Two non-parallel lines meet at exactly one point — found by **solving the two equations simultaneously** (substitution or cross-multiplication, a skill from [[found-06-basic-algebra]]).

**Concurrency of three lines.** Three lines are *concurrent* (pass through a common point) iff the determinant of their coefficients vanishes:
$$\begin{vmatrix} A_1 & B_1 & C_1 \\ A_2 & B_2 & C_2 \\ A_3 & B_3 & C_3 \end{vmatrix} = 0.$$
This determinant test (from [[math-07-matrices-determinants]]) is far faster than finding the intersection of two lines and checking the third. (It's necessary, plus a non-parallel condition for sufficiency.)

**Family of lines through an intersection point.** Here's a slick trick. If $L_1 \equiv A_1x + B_1y + C_1 = 0$ and $L_2 \equiv A_2x + B_2y + C_2 = 0$ meet at point $P$, then for *any* constant $\lambda$,
$$L_1 + \lambda L_2 = 0$$
is a line that **also passes through $P$** (because at $P$ both $L_1$ and $L_2$ are $0$). So instead of computing $P$, you carry $\lambda$ as an unknown and impose one more condition (a point it passes through, a slope, an intercept) to solve for $\lambda$. This "pencil of lines" idea generalises beautifully to circles and conics later.

### The angle bisectors of two lines

Given $L_1: A_1x + B_1y + C_1 = 0$ and $L_2: A_2x + B_2y + C_2 = 0$, the locus of points **equidistant** from both lines is the pair of **angle bisectors**:
$$\frac{A_1x + B_1y + C_1}{\sqrt{A_1^2 + B_1^2}} = \pm\, \frac{A_2x + B_2y + C_2}{\sqrt{A_2^2 + B_2^2}}.$$
The two signs give the two bisectors (which are perpendicular to each other). Taking $+$ vs $-$ distinguishes the bisector of the angle *containing the origin* from the other — a detail JEE loves to test.

### Pair of straight lines (a second-degree equation)

A single second-degree equation can secretly be **two straight lines**. The homogeneous equation
$$ax^2 + 2hxy + by^2 = 0$$
represents two lines **through the origin** with slopes $m_1, m_2$ satisfying $m_1 + m_2 = -\dfrac{2h}{b}$ and $m_1 m_2 = \dfrac{a}{b}$ (just divide by $x^2$ and read it as a quadratic in $m = y/x$ — see [[math-03-quadratic-equations]]). The **angle** between them is
$$\tan\theta = \left|\frac{2\sqrt{h^2 - ab}}{a + b}\right|,$$
so the lines are **perpendicular** iff $a + b = 0$, and **coincident** iff $h^2 = ab$. The general second-degree $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represents a pair of lines iff its determinant
$$\begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix} = 0.$$

### Special points of a triangle

With the line tools above, you can locate a triangle's four "centres" given vertices $A(x_1,y_1),\ B(x_2,y_2),\ C(x_3,y_3)$:

- **Centroid** (intersection of medians): the simple average
$$G = \left(\frac{x_1+x_2+x_3}{3}, \frac{y_1+y_2+y_3}{3}\right).$$
- **Incentre** (intersection of angle bisectors, centre of inscribed circle): weighted by opposite side lengths $a = BC,\ b = CA,\ c = AB$:
$$I = \left(\frac{ax_1 + bx_2 + cx_3}{a+b+c}, \frac{ay_1 + by_2 + cy_3}{a+b+c}\right).$$
- **Circumcentre** (intersection of perpendicular bisectors, centre of circumscribed circle): equidistant from all three vertices — find it by intersecting two perpendicular bisectors.
- **Orthocentre** (intersection of altitudes): each altitude passes through a vertex perpendicular to the opposite side.

A gorgeous bonus result — the **Euler line**: the orthocentre $H$, centroid $G$, and circumcentre $O$ are always collinear, with $G$ dividing $OH$ in ratio $OG:GH = 1:2$. So $G = \dfrac{O + 2H}{3}$ — knowing any two of these three points instantly gives the third.

**Area of a triangle** from vertices (the same determinant that detects collinearity):
$$\text{Area} = \frac{1}{2}\,\big|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\big|.$$
Area $= 0 \iff$ the three points are collinear.

## Worked examples

**Example 1 — Picking the right form.** Find the equation of the line through $(2, -1)$ that is perpendicular to $3x - 4y + 7 = 0$.

The given line has slope $m = -\dfrac{A}{B} = -\dfrac{3}{-4} = \dfrac{3}{4}$. A perpendicular line has slope $m' = -\dfrac{1}{m} = -\dfrac{4}{3}$. Now use **point–slope** with $(2,-1)$:
$$y - (-1) = -\frac{4}{3}(x - 2) \implies 3(y + 1) = -4(x - 2) \implies 4x + 3y - 5 = 0.$$

**Example 2 — Angle between lines.** Find the acute angle between the lines $\sqrt{3}\,x + y = 1$ and $x + \sqrt{3}\,y = 1$.

Slopes: $m_1 = -\sqrt{3}$, $m_2 = -\dfrac{1}{\sqrt{3}}$. Then
$$\tan\theta = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right| = \left|\frac{-\frac{1}{\sqrt3} + \sqrt3}{1 + \sqrt3 \cdot \frac{1}{\sqrt3}}\right| = \left|\frac{\frac{-1 + 3}{\sqrt3}}{2}\right| = \left|\frac{2/\sqrt3}{2}\right| = \frac{1}{\sqrt3}.$$
So $\theta = 30°$.

**Example 3 — Image of a point (reflection).** Find the image of $(1, 2)$ in the line $x - 3y + 4 = 0$.

Here $A = 1,\ B = -3,\ C = 4$, and $(x_1,y_1) = (1,2)$. Compute
$$\lambda = -\frac{Ax_1 + By_1 + C}{A^2 + B^2} = -\frac{1(1) + (-3)(2) + 4}{1 + 9} = -\frac{1 - 6 + 4}{10} = -\frac{-1}{10} = \frac{1}{10}.$$
The image is
$$Q = (x_1 + 2A\lambda,\ y_1 + 2B\lambda) = \left(1 + 2(1)\tfrac{1}{10},\ 2 + 2(-3)\tfrac{1}{10}\right) = \left(\frac{6}{5}, \frac{7}{5}\right).$$
(Sanity check: the midpoint $\left(\tfrac{11}{10},\tfrac{17}{10}\right)$ does lie on the line, and $PQ \perp$ the line.)

**Example 4 — Family of lines.** Find the line through the intersection of $2x + 3y - 5 = 0$ and $3x - y - 2 = 0$ that has equal intercepts on the axes.

Use the **family** $L_1 + \lambda L_2 = 0$:
$$(2x + 3y - 5) + \lambda(3x - y - 2) = 0 \implies (2 + 3\lambda)x + (3 - \lambda)y - (5 + 2\lambda) = 0.$$
Equal intercepts means $x$-intercept $=$ $y$-intercept, i.e. $-\dfrac{C}{A} = -\dfrac{C}{B}$, so (assuming $C \neq 0$) we need $A = B$:
$$2 + 3\lambda = 3 - \lambda \implies 4\lambda = 1 \implies \lambda = \frac{1}{4}.$$
Substitute back: $(2 + \tfrac34)x + (3 - \tfrac14)y - (5 + \tfrac12) = 0 \implies \tfrac{11}{4}x + \tfrac{11}{4}y - \tfrac{11}{2} = 0$, i.e.
$$x + y = 2.$$

## Common traps

- **Vertical lines have no slope.** $x = 5$ has *undefined* slope — never write it as $y = mx + c$. Always check whether a "perpendicular" case forces a vertical line (slope of original $= 0$).
- **Forgetting the absolute value / sign** in the distance and angle formulas. Distance is $\ge 0$; the *acute* angle uses $|\cdot|$. But when you need *which side* of a line a point lies on, use the **signed** value of $Ax_1 + By_1 + C$.
- **Mismatched coefficients in the parallel-line distance formula.** $3x + 4y + 5 = 0$ and $6x + 8y + 1 = 0$ are parallel, but you must first scale the second to $3x + 4y + \tfrac12 = 0$ before using $\dfrac{|C_1 - C_2|}{\sqrt{A^2+B^2}}$.
- **Slope from general form sign error.** $m = -\dfrac{A}{B}$, *not* $\dfrac{A}{B}$. The minus sign is the most-dropped sign in the chapter.
- **Two angle bisectors, picked wrong.** The $\pm$ gives two perpendicular bisectors; the one of the angle containing the origin requires the constant terms $C_1, C_2$ to be made **positive** before equating. Read the question carefully.
- **Concurrency determinant is necessary, not always sufficient.** It also vanishes if two of the lines are parallel (then they never share a point). Confirm the lines actually meet.
- **Pair-of-lines slopes:** $m_1 + m_2 = -\dfrac{2h}{b}$ and $m_1 m_2 = \dfrac{a}{b}$ — the factor of $2$ on $h$ and the $b$ (not $a$) in the denominators are routinely misremembered.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A line has equation $4x - 3y + 12 = 0$. What is its slope and its $y$-intercept?</summary>

Slope $m = -\dfrac{A}{B} = -\dfrac{4}{-3} = \dfrac{4}{3}$; rearranging to $y = \tfrac43 x + 4$ gives $y$-intercept $= 4$. We use $m = -A/B$ because the general form rearranges to $y = -\tfrac{A}{B}x - \tfrac{C}{B}$.

</details>

<details class="check"><summary>Checkpoint 2 — Find the distance between the parallel lines $3x + 4y - 9 = 0$ and $3x + 4y + 6 = 0$.</summary>

$d = \dfrac{|C_1 - C_2|}{\sqrt{A^2+B^2}} = \dfrac{|-9 - 6|}{\sqrt{9 + 16}} = \dfrac{15}{5} = 3$. The coefficients $A=3, B=4$ already match, so we apply the formula directly.

</details>

<details class="check"><summary>Checkpoint 3 — Why must the line $(2x + y - 1) + \lambda(x - 3y + 4) = 0$ pass through the intersection of $2x + y - 1 = 0$ and $x - 3y + 4 = 0$ for every $\lambda$?</summary>

At the intersection point both bracketed expressions equal $0$, so the whole left side is $0 + \lambda\cdot 0 = 0$ — satisfied no matter what $\lambda$ is. That's why the entire family pivots about that fixed point.

</details>

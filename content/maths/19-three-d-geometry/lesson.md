# 3D Geometry

> A drone hovering in a warehouse, a fault line slicing through rock, the shortest cable between two pipes that never meet — all of these are lines and planes floating in space, and this chapter gives you the exact equations to pin them down, measure angles between them, and find the gap between two paths that never cross.

**Prerequisites:** [[math-18-vectors]]

## The big idea

In 2D you needed two numbers $(x, y)$ to name a point and one equation to describe a line. Step into **space** and a point needs three numbers $(x, y, z)$ — and here's the twist that trips everyone up: **a single linear equation in 3D no longer gives a line, it gives a plane.** A line in space is the *intersection of two planes*, so describing it needs more machinery.

The cleanest way to handle all of this is to think like [[math-18-vectors]]. A line is "a point you sit at, plus a direction you walk in." A plane is "a point on it, plus the direction sticking straight out of it (the normal)." Once you carry those two pictures in your head — **point + direction** for a line, **point + normal** for a plane — every formula in this chapter is just that picture written in symbols. The cross product, dot product, and scalar triple product from vectors do almost all the heavy lifting.

So the whole chapter is really three questions, asked over and over: *Where is it? Which way does it point? How far / what angle is it from something else?*

## Build-up

### Points, distance, and the section formula

Set up three mutually perpendicular axes through an origin $O$. A point is $P(x, y, z)$. The three coordinate planes ($xy$, $yz$, $zx$) slice space into **eight octants** (the 3D cousins of the four quadrants from [[found-09-intro-coordinate]]).

The **distance** between $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$ is just Pythagoras applied twice:

$$PQ = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}.$$

The **section formula** — the point $R$ dividing $PQ$ in ratio $m:n$ — works coordinate-by-coordinate exactly as in 2D:

$$R = \left(\frac{mx_2 + nx_1}{m+n},\; \frac{my_2 + ny_1}{m+n},\; \frac{mz_2 + nz_1}{m+n}\right).$$

Midpoint is the $1:1$ case; the **centroid** of a triangle is the average of its three vertices.

### Direction cosines and direction ratios

A line in space has a *direction*. Suppose a directed line makes angles $\alpha, \beta, \gamma$ with the positive $x$-, $y$-, $z$-axes. The cosines of those angles are the **direction cosines** (d.c.'s):

$$l = \cos\alpha, \quad m = \cos\beta, \quad n = \cos\gamma.$$

These are nothing but the components of the **unit vector** along the line — which is why they obey the master identity:

$$\boxed{l^2 + m^2 + n^2 = 1}.$$

(Reverse the line's direction and all three flip sign, so a line has *two* sets of d.c.'s; a directed line has one.)

Any triple $(a, b, c)$ *proportional* to $(l, m, n)$ are **direction ratios** (d.r.'s) — usually whatever raw components you happen to have, before normalising. To convert d.r.'s back to d.c.'s, just divide by the length:

$$l = \frac{a}{\sqrt{a^2+b^2+c^2}}, \quad m = \frac{b}{\sqrt{a^2+b^2+c^2}}, \quad n = \frac{c}{\sqrt{a^2+b^2+c^2}}.$$

The $\pm$ ambiguity is just the two directions. The d.r.'s of the line **through** $P$ and $Q$ are simply $(x_2-x_1,\; y_2-y_1,\; z_2-z_1)$ — no normalising needed if you only care about direction.

### Equation of a line

**Point + direction.** Let the line pass through $\vec a = (x_1,y_1,z_1)$ with direction vector $\vec b = (a,b,c)$. Any point $\vec r$ on it is reachable by walking $\lambda$ steps along $\vec b$:

$$\vec r = \vec a + \lambda \vec b \quad (\lambda \in \mathbb{R}) \qquad \text{(vector form)}.$$

Splitting into components and eliminating the parameter $\lambda$ gives the **symmetric Cartesian form**:

$$\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}.$$

The three denominators are the direction ratios — read them straight off. (If you use d.c.'s $l,m,n$ as the denominators, you get the same line in normalised form.)

**Through two points** $\vec a$ and $\vec b$: take direction $\vec b - \vec a$, so $\vec r = \vec a + \lambda(\vec b - \vec a)$.

> **Watch the zeros.** If a denominator is $0$, say $\frac{x-1}{2} = \frac{y-3}{0} = \frac{z}{5}$, you do **not** divide by zero — it means that coordinate is *constant*: here $y = 3$ always, and only $x$ and $z$ vary together.

### Angle between two lines

Two lines with directions $\vec b_1=(a_1,b_1,c_1)$ and $\vec b_2=(a_2,b_2,c_2)$. The angle between them is just the angle between their direction vectors (slide one parallel to the origin if they don't meet). Using the dot product from [[math-18-vectors]]:

$$\cos\theta = \frac{|\vec b_1 \cdot \vec b_2|}{|\vec b_1|\,|\vec b_2|} = \frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\sqrt{a_1^2+b_1^2+c_1^2}\,\sqrt{a_2^2+b_2^2+c_2^2}}.$$

The absolute value gives the **acute** angle. Two clean special cases:

- **Perpendicular:** $\;a_1a_2 + b_1b_2 + c_1c_2 = 0$ (dot product zero).
- **Parallel:** $\;\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$ (proportional d.r.'s).

In d.c. form it's even tidier: $\cos\theta = |l_1l_2 + m_1m_2 + n_1n_2|$.

### Shortest distance between two lines

This is the chapter's signature problem. In space, two lines generically **never meet and aren't parallel** — these are **skew lines** (think of one cable running along the ceiling and another down a wall). The shortest distance between them runs along the *common perpendicular*, whose direction is $\vec b_1 \times \vec b_2$.

The shortest distance is the projection of the gap vector $(\vec a_2 - \vec a_1)$ onto that common-perpendicular direction. That's exactly a **scalar triple product** over the magnitude of the cross product:

$$\boxed{\;d = \frac{\big|(\vec b_1 \times \vec b_2)\cdot(\vec a_2 - \vec a_1)\big|}{|\vec b_1 \times \vec b_2|}\;}$$

A beautiful corollary: the **lines intersect (are coplanar)** exactly when $d = 0$, i.e. when the scalar triple product vanishes:

$$\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix} = 0.$$

This determinant test for coplanarity is a JEE favourite (the determinant machinery is from [[math-07-matrices-determinants]]).

**Parallel lines** ($\vec b_1 = \vec b_2 = \vec b$): the cross product is zero, so use the perpendicular-distance formula instead:

$$d = \frac{|\vec b \times (\vec a_2 - \vec a_1)|}{|\vec b|}.$$

### Equation of a plane

Now the other star object. A plane is fixed by **a point on it plus its normal direction** $\vec n=(A,B,C)$ — the direction sticking straight out. If $\vec r$ is any point on the plane and $\vec a$ is the known point, then $\vec r - \vec a$ lies *in* the plane, so it's perpendicular to $\vec n$:

$$\vec n \cdot (\vec r - \vec a) = 0 \quad\Longrightarrow\quad \vec n \cdot \vec r = \vec n \cdot \vec a.$$

In Cartesian form this is the famous **general equation of a plane**:

$$\boxed{Ax + By + Cz + D = 0}$$

where $(A, B, C)$ are *literally the direction ratios of the normal* — that single fact unlocks almost every plane problem. Useful specialised forms:

- **Normal form:** if $\hat n=(l,m,n)$ is the unit normal and $p$ the perpendicular distance from the origin, then $lx + my + nz = p$.
- **Intercept form:** a plane cutting the axes at $a, b, c$ is $\dfrac{x}{a} + \dfrac{y}{b} + \dfrac{z}{c} = 1$.
- **Through three points** $\vec a, \vec b, \vec c$: the normal is $(\vec b - \vec a)\times(\vec c - \vec a)$; or write the determinant $\begin{vmatrix} x-x_1 & y-y_1 & z-z_1 \\ x_2-x_1 & y_2-y_1 & z_2-z_1 \\ x_3-x_1 & y_3-y_1 & z_3-z_1\end{vmatrix} = 0$.

### Distances and angles involving planes

**Distance of a point $(x_0,y_0,z_0)$ from a plane** $Ax+By+Cz+D=0$ — drop a perpendicular along the normal:

$$d = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2+B^2+C^2}}.$$

**Angle between two planes** = angle between their normals $\vec n_1, \vec n_2$:

$$\cos\theta = \frac{|\vec n_1 \cdot \vec n_2|}{|\vec n_1|\,|\vec n_2|}.$$

So planes are parallel when normals are proportional, perpendicular when $\vec n_1 \cdot \vec n_2 = 0$.

**Angle between a line and a plane.** The line's direction $\vec b$ makes some angle with the *normal* $\vec n$; the angle $\phi$ with the plane itself is the complement of that:

$$\sin\phi = \frac{|\vec b \cdot \vec n|}{|\vec b|\,|\vec n|}.$$

(Note the **sine**, not cosine — because we measured against the normal and took the complement.) A line is **parallel to the plane** when $\vec b \cdot \vec n = 0$, and **perpendicular to the plane** when $\vec b \parallel \vec n$.

**Plane through the line of intersection of two planes.** If $P_1 = 0$ and $P_2 = 0$ are two planes, then for any $\lambda$,

$$P_1 + \lambda P_2 = 0$$

is a plane passing through their common line. Choose $\lambda$ to force a third condition (pass through a point, be perpendicular to another plane, etc.) — this *family of planes* trick saves enormous algebra. It's the same pencil-of-curves idea you met with circles in [[math-11-circles]] and lines in [[math-10-straight-lines]].

### Image and foot of perpendicular

To find the **foot of the perpendicular** from a point $P$ to a plane (or line), parametrise the perpendicular and solve for where it meets the surface; the **image** $P'$ is then twice as far ($P'$ such that the foot is the midpoint of $PP'$). The same parametrise-then-intersect method finds where a **line pierces a plane**: plug the line's parametric point into the plane equation, solve for $\lambda$.

## Worked examples

**Example 1 — line through two points, then a collinearity check.**
Find the Cartesian equation of the line through $A(2,-1,3)$ and $B(4,2,1)$, and check whether $C(8,8,-3)$ lies on it.

Direction ratios $\vec{AB} = (4-2,\,2-(-1),\,1-3) = (2,3,-2)$. Using point $A$:

$$\frac{x-2}{2} = \frac{y+1}{3} = \frac{z-3}{-2}.$$

For $C(8,8,-3)$: $\frac{8-2}{2}=3$, $\frac{8+1}{3}=3$, $\frac{-3-3}{-2}=3$. All three equal $3$, so $C$ is on the line (at $\lambda=3$) — $A, B, C$ are collinear.

**Example 2 — shortest distance between skew lines.**
Find the shortest distance between
$$\vec r = (\hat i + \hat j) + \lambda(2\hat i - \hat j + \hat k), \qquad \vec r = (2\hat i + \hat j - \hat k) + \mu(3\hat i - 5\hat j + 2\hat k).$$

Here $\vec a_1=(1,1,0),\,\vec b_1=(2,-1,1),\,\vec a_2=(2,1,-1),\,\vec b_2=(3,-5,2)$.

$$\vec b_1 \times \vec b_2 = \begin{vmatrix}\hat i & \hat j & \hat k\\ 2 & -1 & 1\\ 3 & -5 & 2\end{vmatrix} = (-2+5)\hat i - (4-3)\hat j + (-10+3)\hat k = 3\hat i - \hat j - 7\hat k.$$

Magnitude $|\vec b_1\times\vec b_2| = \sqrt{9+1+49} = \sqrt{59}$. Gap $\vec a_2 - \vec a_1 = (1,0,-1)$, so

$$(\vec b_1\times\vec b_2)\cdot(\vec a_2-\vec a_1) = 3(1) + (-1)(0) + (-7)(-1) = 10.$$

$$d = \frac{|10|}{\sqrt{59}} = \frac{10}{\sqrt{59}}.$$

**Example 3 — plane through three points + distance of a point.**
Find the plane through $A(1,1,0)$, $B(1,2,1)$, $C(-2,2,-1)$, and the distance of the origin from it.

Normal $\vec n = \vec{AB}\times\vec{AC}$ with $\vec{AB}=(0,1,1)$, $\vec{AC}=(-3,1,-1)$:

$$\vec n = \begin{vmatrix}\hat i & \hat j & \hat k\\ 0 & 1 & 1\\ -3 & 1 & -1\end{vmatrix} = (-1-1)\hat i - (0+3)\hat j + (0+3)\hat k = -2\hat i - 3\hat j + 3\hat k.$$

Plane: $-2(x-1) - 3(y-1) + 3(z-0)=0 \Rightarrow -2x - 3y + 3z + 5 = 0$. Distance of origin:

$$d = \frac{|-2(0) - 3(0) + 3(0) + 5|}{\sqrt{4+9+9}} = \frac{5}{\sqrt{22}}.$$

**Example 4 — line piercing a plane, then angle.**
Where does the line $\dfrac{x-1}{2} = \dfrac{y+1}{-1} = \dfrac{z}{3}$ meet the plane $x + 2y - z = 5$, and at what angle?

Parametrise: $x = 1+2\lambda,\; y = -1-\lambda,\; z = 3\lambda$. Substitute into the plane:

$$(1+2\lambda) + 2(-1-\lambda) - 3\lambda = 5 \;\Rightarrow\; 1 + 2\lambda - 2 - 2\lambda - 3\lambda = 5 \;\Rightarrow\; -1 - 3\lambda = 5 \;\Rightarrow\; \lambda = -2.$$

Piercing point: $(1-4,\,-1+2,\,-6) = (-3, 1, -6)$. For the angle, $\vec b=(2,-1,3)$, $\vec n=(1,2,-1)$:

$$\sin\phi = \frac{|2(1) + (-1)(2) + 3(-1)|}{\sqrt{4+1+9}\,\sqrt{1+4+1}} = \frac{|2-2-3|}{\sqrt{14}\,\sqrt 6} = \frac{3}{\sqrt{84}} = \frac{3}{2\sqrt{21}}.$$

So $\phi = \sin^{-1}\!\dfrac{3}{2\sqrt{21}}$.

## Common traps

- **One linear equation is a *plane*, not a line.** A line in space needs the symmetric form (two equations bundled) or a vector parametrisation. Writing "the line $2x+y-z=3$" is meaningless.
- **Sine vs cosine for line–plane angle.** The line–plane angle uses $\sin\phi = \dfrac{|\vec b\cdot\vec n|}{|\vec b||\vec n|}$ (measured against the normal). Use cosine and you've found the angle with the normal instead — the complement of what was asked.
- **Zero denominator in symmetric form.** $\frac{y-3}{0}$ means $y=3$ is fixed, not "divide by zero." Don't cross-multiply blindly.
- **Direction ratios are *not* unique.** $(2,3,-2)$ and $(4,6,-4)$ describe the same direction. Only **direction cosines** (the normalised version with $l^2+m^2+n^2=1$) are essentially unique up to overall sign.
- **Forgetting $|\cdot|$ in angle formulas.** Without the absolute value you may get an obtuse angle; JEE almost always wants the *acute* angle between lines/planes.
- **Coplanar $\ne$ parallel.** Two skew lines are *not* coplanar; intersecting lines *are*. Use the scalar-triple-product determinant $=0$ test, not a "directions proportional" check.
- **Distance-from-plane sign.** Always take the modulus of $Ax_0+By_0+Cz_0+D$; distance is non-negative. (The sign, if you keep it, only tells you which side of the plane the point is on.)
- **Different parameters for two lines.** When intersecting two lines, use *different* parameters $\lambda$ and $\mu$ — reusing the same symbol forces a false constraint.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A line has direction ratios $(1, -2, 2)$. What are its direction cosines?</summary>

Length $=\sqrt{1+4+4}=3$, so d.c.'s are $\left(\tfrac{1}{3}, -\tfrac{2}{3}, \tfrac{2}{3}\right)$. Why: divide each ratio by the magnitude so that $l^2+m^2+n^2=1$.

</details>

<details class="check"><summary>Checkpoint 2 — Is the line with direction $(1,2,3)$ parallel, perpendicular, or neither to the plane $2x - 4y + 2z = 7$?</summary>

Plane normal is $(2,-4,2)$. Dot with $(1,2,3)$: $2 - 8 + 6 = 0$, so the line is **parallel to the plane**. Why: a zero dot product with the normal means the direction lies *in* the plane's tilt, so the line never tilts toward it.

</details>

<details class="check"><summary>Checkpoint 3 — Two lines have $\vec b_1\times\vec b_2 \ne \vec 0$ and $(\vec b_1\times\vec b_2)\cdot(\vec a_2-\vec a_1)=0$. Do they meet?</summary>

Yes — they are coplanar and intersecting (shortest distance $d=0$). Why: $d = \dfrac{|(\vec b_1\times\vec b_2)\cdot(\vec a_2-\vec a_1)|}{|\vec b_1\times\vec b_2|}=0$, and since they aren't parallel ($\vec b_1\times\vec b_2\ne\vec 0$), zero distance forces a genuine intersection.

</details>

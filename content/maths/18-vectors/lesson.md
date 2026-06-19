# Vectors

> When a pilot fights a crosswind, when a charge feels a magnetic force, when three forces hold a bridge in balance — the answer is never "how much" alone, it's "how much *and which way*." Vectors are the language of magnitude-with-direction, and once you speak it, geometry and physics collapse into a few lines of arrow-arithmetic.

**Prerequisites:** [[found-10-intro-trig]]

## The big idea

Some quantities are just a number: your height ($1.6$ m), the time on a clock ($5$ s), a temperature ($300$ K). These are **scalars** — one value, done.

But "the wind is blowing $20$ m/s" is only half a story. Toward where? A football pass needs strength *and* a target. A force pushes *in a direction*. Quantities that carry both a **magnitude** and a **direction** are **vectors**, and we draw them as **arrows**: length = magnitude, arrowhead = direction.

The magic is this: instead of dragging around angles and trigonometry forever, we can **encode an arrow as a triple of numbers** — its components along $x$, $y$, $z$ — and then *all* the geometry (lengths, angles, areas, volumes, "is this point on that line?") becomes plain algebra on those numbers. That is the whole game. We build a small toolkit of operations (add, scale, dot, cross, triple-product) and each one computes a different geometric fact for almost no effort.

A crucial liberation: a vector doesn't care *where* it starts. The arrow from $(0,0)$ to $(3,4)$ and the arrow from $(1,1)$ to $(4,5)$ are the **same vector** — same length, same direction. We're free to slide arrows around (parallel displacement) without changing them. These are called **free vectors**, and that freedom is what makes the triangle and parallelogram laws work.

## Build-up

### Anatomy of a vector

A vector $\vec{AB}$ runs from **initial point** $A$ to **terminal point** $B$. Its **magnitude** (length) is written $|\vec{AB}|$ or $|\vec{a}|$ or just $a$ — and it is **never negative** (the notation $|\vec a| < 0$ is meaningless).

A handful of special types you must recognise instantly:

- **Zero (null) vector** $\vec{0}$: initial and terminal points coincide. Magnitude $0$, no definite direction.
- **Unit vector** $\hat a$: magnitude exactly $1$. Used to carry pure *direction*.
- **Equal vectors**: same magnitude *and* same direction (positions irrelevant).
- **Negative** $-\vec a$: same magnitude, opposite direction.
- **Collinear / parallel vectors**: parallel to one common line, regardless of magnitude or sense.
- **Coinitial vectors**: share the same initial point.

### Position vectors and the bridge to coordinates

Fix an origin $O$. Any point $P(x,y,z)$ gets a **position vector** $\vec{OP} = \vec r$, the arrow from $O$ to $P$. Building on [[found-09-intro-coordinate]], its magnitude is just the distance formula:

$$|\vec r| = \sqrt{x^2 + y^2 + z^2}$$

We name the three **unit vectors along the axes** $\hat i, \hat j, \hat k$ (pointing along $+x, +y, +z$). Then *every* vector decomposes uniquely into **components**:

$$\vec r = x\hat i + y\hat j + z\hat k$$

Here $x,y,z$ are the **scalar components** and $x\hat i, y\hat j, z\hat k$ the **vector components**. This is the single most useful idea in the chapter: an arrow ↔ a number-triple $(x,y,z)$. Connecting to [[math-19-three-d-geometry]], this is exactly how points, lines and planes in 3D get written.

### Direction cosines and direction ratios

The angles $\alpha, \beta, \gamma$ that $\vec r$ makes with the $+x, +y, +z$ axes have cosines

$$l = \cos\alpha = \frac{x}{r}, \quad m = \cos\beta = \frac{y}{r}, \quad n = \cos\gamma = \frac{z}{r}$$

called **direction cosines** (DCs). Because $x^2+y^2+z^2 = r^2$, they obey the master identity

$$l^2 + m^2 + n^2 = 1$$

Any triple **proportional** to $(l,m,n)$ — e.g. the raw components $(x,y,z)$ — are **direction ratios** (DRs). DRs are *not* generally summing to $1$; you normalise to get DCs. A unit vector is precisely $l\hat i + m\hat j + n\hat k$.

### Adding and subtracting vectors

**Triangle law:** walk $\vec{AB}$ then $\vec{BC}$; your net displacement is $\vec{AC} = \vec{AB} + \vec{BC}$. Place arrows head-to-tail; the closing side is the sum.

**Parallelogram law:** two coinitial vectors form two sides of a parallelogram; the diagonal through their common point is the sum. (Same thing as the triangle law — physicists use this for resultant forces and velocities, exactly as in [[phy-02-kinematics]] and [[phy-03-laws-of-motion]].)

Addition obeys the familiar laws (just like ordinary [[found-01-arithmetic]]):
- **Commutative:** $\vec a + \vec b = \vec b + \vec a$
- **Associative:** $(\vec a + \vec b) + \vec c = \vec a + (\vec b + \vec c)$
- **Identity:** $\vec a + \vec 0 = \vec a$

To **subtract**, add the negative: $\vec a - \vec b = \vec a + (-\vec b)$. In components everything is dead simple — add or subtract coordinate-wise:

$$\vec a \pm \vec b = (a_1 \pm b_1)\hat i + (a_2 \pm b_2)\hat j + (a_3 \pm b_3)\hat k$$

### Scaling a vector

Multiply $\vec a$ by a scalar $\lambda$: the result $\lambda\vec a$ is collinear with $\vec a$, with magnitude $|\lambda||\vec a|$, same direction if $\lambda>0$, opposite if $\lambda<0$:

$$\lambda \vec a = (\lambda a_1)\hat i + (\lambda a_2)\hat j + (\lambda a_3)\hat k$$

This gives the **unit vector** recipe (divide a vector by its own length):

$$\hat a = \frac{\vec a}{|\vec a|}, \qquad |\vec a| \ne 0$$

and a clean **collinearity test**: $\vec a \parallel \vec b \iff \vec b = \lambda \vec a$ for some scalar $\lambda$, i.e. their components are proportional $\frac{b_1}{a_1} = \frac{b_2}{a_2} = \frac{b_3}{a_3}$.

### Vector joining two points & the section formula

For points $P_1(x_1,y_1,z_1)$ and $P_2(x_2,y_2,z_2)$, "tip minus tail":

$$\vec{P_1P_2} = (x_2-x_1)\hat i + (y_2-y_1)\hat j + (z_2-z_1)\hat k$$

If $R$ divides the segment $PQ$ (position vectors $\vec a, \vec b$) in ratio $m:n$:

$$\text{internally: } \vec r = \frac{m\vec b + n\vec a}{m+n}, \qquad \text{externally: } \vec r = \frac{m\vec b - n\vec a}{m-n}$$

Midpoint ($m=n$): $\vec r = \dfrac{\vec a + \vec b}{2}$. (This is the vector version of the section formula from [[found-09-intro-coordinate]].)

### The scalar (dot) product — for angles and projections

The **dot product** of $\vec a, \vec b$ separated by angle $\theta$ ($0 \le \theta \le \pi$) is a **scalar**:

$$\vec a \cdot \vec b = |\vec a||\vec b|\cos\theta$$

In components it is gorgeously simple:

$$\vec a \cdot \vec b = a_1 b_1 + a_2 b_2 + a_3 b_3$$

(The two formulas together let you *solve for the angle* $\cos\theta = \dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$.) Key facts:

- $\vec a \cdot \vec a = |\vec a|^2$ — the dot product of a vector with itself is its length squared.
- $\vec a \cdot \vec b = 0 \iff \vec a \perp \vec b$ (for nonzero vectors). **Perpendicularity test.**
- Commutative: $\vec a \cdot \vec b = \vec b \cdot \vec a$. Distributive over addition: $\vec a \cdot(\vec b + \vec c) = \vec a\cdot\vec b + \vec a\cdot\vec c$.
- Basis: $\hat i\cdot\hat i = \hat j\cdot\hat j = \hat k\cdot\hat k = 1$, and $\hat i\cdot\hat j = \hat j\cdot\hat k = \hat k\cdot\hat i = 0$.

**Projection.** The (scalar) projection of $\vec a$ onto a direction $\hat b$ is $\vec a\cdot\hat b = \dfrac{\vec a\cdot\vec b}{|\vec b|}$ — "how much of $\vec a$ lies along $\vec b$." This is exactly **work** in physics: $W = \vec F\cdot\vec d$ (see [[phy-04-work-energy-power]]).

The dot product also delivers two famous inequalities for free:
- **Cauchy–Schwarz:** $|\vec a\cdot\vec b| \le |\vec a||\vec b|$ (since $|\cos\theta|\le 1$).
- **Triangle inequality:** $|\vec a + \vec b| \le |\vec a| + |\vec b|$, with equality iff $\vec a, \vec b$ point the same way.

### The vector (cross) product — for areas and perpendiculars

The **cross product** of $\vec a, \vec b$ is a **vector**:

$$\vec a \times \vec b = |\vec a||\vec b|\sin\theta\,\hat n$$

where $\hat n$ is the unit vector **perpendicular to both**, pointing the way a right-handed screw advances as you turn $\vec a$ into $\vec b$ (right-hand rule). In components, a determinant:

$$\vec a \times \vec b = \begin{vmatrix} \hat i & \hat j & \hat k \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix} = (a_2 b_3 - a_3 b_2)\hat i - (a_1 b_3 - a_3 b_1)\hat j + (a_1 b_2 - a_2 b_1)\hat k$$

(determinant expansion uses the same machinery as [[math-07-matrices-determinants]]). Key facts:

- $\vec a \times \vec b = \vec 0 \iff \vec a \parallel \vec b$ (for nonzero vectors). **Parallelism test.**
- **Anti-commutative:** $\vec a \times \vec b = -\,\vec b \times \vec a$ (order matters — flips $\hat n$).
- Distributive: $\vec a\times(\vec b + \vec c) = \vec a\times\vec b + \vec a\times\vec c$. **Not associative** in general.
- Basis cycle: $\hat i\times\hat j = \hat k,\; \hat j\times\hat k = \hat i,\; \hat k\times\hat i = \hat j$ (and reverse order gives a minus). Each axis crossed with itself is $\vec 0$.

**Geometry payoff:**
- Area of the parallelogram on adjacent sides $\vec a, \vec b$ is $|\vec a\times\vec b|$.
- Area of the triangle on those sides is $\frac12|\vec a\times\vec b|$.
- A **unit vector perpendicular** to both is $\hat n = \dfrac{\vec a\times\vec b}{|\vec a\times\vec b|}$ (the other choice is its negative).

In physics this is **torque** $\vec\tau = \vec r\times\vec F$ ([[phy-06-rotation]]) and the **magnetic force** $\vec F = q\vec v\times\vec B$ ([[phy-18-moving-charges-magnetism]]).

### The scalar triple product — for volumes and coplanarity

Combine both products: $[\vec a\ \vec b\ \vec c] = \vec a\cdot(\vec b\times\vec c)$. It is a **scalar** equal to the signed volume of the parallelepiped on the three edges:

$$[\vec a\ \vec b\ \vec c] = \vec a\cdot(\vec b\times\vec c) = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}$$

Crucial properties:
- **Cyclic invariance:** $[\vec a\ \vec b\ \vec c] = [\vec b\ \vec c\ \vec a] = [\vec c\ \vec a\ \vec b]$; swapping any two flips the sign.
- $\vec a\cdot(\vec b\times\vec c) = (\vec a\times\vec b)\cdot\vec c$ — dot and cross may be interchanged.
- **Coplanarity test:** $[\vec a\ \vec b\ \vec c] = 0 \iff$ the three vectors are coplanar (zero volume). Any repeated vector ⇒ value $0$.
- Volume of a **tetrahedron** on edges $\vec a, \vec b, \vec c$ is $\frac16\,|[\vec a\ \vec b\ \vec c]|$.

### The vector triple product

Triple cross product $\vec a\times(\vec b\times\vec c)$ lies in the plane of $\vec b$ and $\vec c$, and expands by the **BAC–CAB rule**:

$$\vec a\times(\vec b\times\vec c) = (\vec a\cdot\vec c)\,\vec b - (\vec a\cdot\vec b)\,\vec c$$

Watch the brackets: the product is **not associative**, so $(\vec a\times\vec b)\times\vec c = (\vec a\cdot\vec c)\vec b - (\vec b\cdot\vec c)\vec a \neq \vec a\times(\vec b\times\vec c)$ in general. Where the bracket sits changes the answer.

## Worked examples

**Example 1 — unit vector, projection, angle.** Given $\vec a = 2\hat i + 3\hat j + \hat k$ and $\vec b = \hat i + 2\hat j + \hat k$, find $\hat a$, the projection of $\vec a$ on $\vec b$, and the angle between them.

$|\vec a| = \sqrt{4+9+1} = \sqrt{14}$, so $\hat a = \frac{1}{\sqrt{14}}(2\hat i + 3\hat j + \hat k)$.
$\vec a\cdot\vec b = 2(1)+3(2)+1(1) = 10$, and $|\vec b| = \sqrt{1+4+1}=\sqrt 6$.
Projection of $\vec a$ on $\vec b = \dfrac{\vec a\cdot\vec b}{|\vec b|} = \dfrac{10}{\sqrt 6} = \dfrac{5\sqrt 6}{3}$.
Angle: $\cos\theta = \dfrac{10}{\sqrt{14}\sqrt 6} = \dfrac{10}{\sqrt{84}} = \dfrac{5}{\sqrt{21}}$, so $\theta = \cos^{-1}\!\frac{5}{\sqrt{21}}$.

**Example 2 — area of a triangle in 3D.** Find the area of the triangle with vertices $A(1,1,1)$, $B(1,2,3)$, $C(2,3,1)$.

Side vectors: $\vec{AB} = (0,1,2)$, $\vec{AC} = (1,2,0)$.
$$\vec{AB}\times\vec{AC} = \begin{vmatrix}\hat i & \hat j & \hat k\\ 0 & 1 & 2\\ 1 & 2 & 0\end{vmatrix} = \hat i(1\cdot 0 - 2\cdot 2) - \hat j(0\cdot 0 - 2\cdot 1) + \hat k(0\cdot 2 - 1\cdot 1) = -4\hat i + 2\hat j - \hat k.$$
$|\vec{AB}\times\vec{AC}| = \sqrt{16+4+1} = \sqrt{21}$. Area $= \frac12\sqrt{21}$ square units.

**Example 3 — coplanarity via scalar triple product.** Are $\vec a = \hat i + 2\hat j - \hat k$, $\vec b = 2\hat i - \hat j + \hat k$, $\vec c = 3\hat i + \hat j$ coplanar?

$$[\vec a\ \vec b\ \vec c] = \begin{vmatrix} 1 & 2 & -1\\ 2 & -1 & 1\\ 3 & 1 & 0\end{vmatrix} = 1(-1\cdot 0 - 1\cdot 1) - 2(2\cdot 0 - 1\cdot 3) + (-1)(2\cdot 1 - (-1)\cdot 3).$$
$= 1(-1) - 2(-3) - 1(2+3) = -1 + 6 - 5 = 0.$
The volume is $0$, so the three vectors **are coplanar**.

**Example 4 — resolving a vector (parallel + perpendicular components).** Write $\vec\beta = 2\hat i + \hat j - 3\hat k$ as $\vec\beta_1 + \vec\beta_2$ where $\vec\beta_1$ is parallel to $\vec\alpha = 3\hat i - \hat j$ and $\vec\beta_2 \perp \vec\alpha$.

Since $\vec\beta_1 \parallel \vec\alpha$, write $\vec\beta_1 = \lambda\vec\alpha = (3\lambda, -\lambda, 0)$. Then $\vec\beta_2 = \vec\beta - \vec\beta_1 = (2-3\lambda,\,1+\lambda,\,-3)$.
Require $\vec\beta_2\cdot\vec\alpha = 0$: $3(2-3\lambda) - 1(1+\lambda) + 0 = 0 \Rightarrow 6 - 9\lambda - 1 - \lambda = 0 \Rightarrow 5 = 10\lambda \Rightarrow \lambda = \tfrac12$.
So $\vec\beta_1 = \frac32\hat i - \frac12\hat j$ and $\vec\beta_2 = \frac12\hat i + \frac32\hat j - 3\hat k$. (This "project onto $\vec\alpha$, subtract" trick is the workhorse of vector resolution.)

## Common traps

- **A cross product is a vector, a dot product is a scalar.** Writing $|\vec a \times \vec b|$ when you needed the vector $\vec a\times\vec b$ (or vice versa) — and trying to "add" a scalar to a vector — is the classic blunder.
- **Order matters for the cross product** ($\vec a\times\vec b = -\vec b\times\vec a$) but *not* for the dot product. Don't carry dot-product habits into cross products.
- **$\vec a\cdot\vec b = 0$ does NOT mean $\vec a = \vec 0$ or $\vec b = \vec 0$** — it means they're perpendicular. Likewise $\vec a\times\vec b = \vec 0$ means *parallel*, not zero. You cannot "cancel" a common vector from $\vec a\cdot\vec c = \vec b\cdot\vec c$.
- **Triple products are not associative.** $\vec a\times(\vec b\times\vec c) \neq (\vec a\times\vec b)\times\vec c$. Always honour the brackets and use the right BAC–CAB form.
- **Direction ratios vs direction cosines:** DRs are *any* proportional triple; DCs are the *normalised* ones with $l^2+m^2+n^2=1$. Forgetting to normalise is a frequent slip.
- **External section formula sign:** it's $\frac{m\vec b - n\vec a}{m-n}$, not $m+n$. Getting internal/external mixed up flips your point to the wrong side.
- **Coplanarity needs the scalar triple product** $[\vec a\ \vec b\ \vec c]=0$; collinearity of *vectors* needs $\vec a\times\vec b=\vec 0$. Don't confuse the two tests.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — If $\vec a\cdot\vec b = 0$ and neither vector is zero, what is the angle between them? And if instead $\vec a\times\vec b = \vec 0$?</summary>

$\vec a\cdot\vec b = 0 \Rightarrow \cos\theta = 0 \Rightarrow \theta = 90^\circ$ (perpendicular). $\vec a\times\vec b = \vec 0 \Rightarrow \sin\theta = 0 \Rightarrow \theta = 0^\circ$ or $180^\circ$ (parallel/collinear). Dot kills parallel, cross kills perpendicular.

</details>

<details class="check"><summary>Checkpoint 2 — Find the area of the parallelogram with adjacent sides $\vec a = 3\hat i + \hat j + 4\hat k$ and $\vec b = \hat i - \hat j + \hat k$.</summary>

$\vec a\times\vec b = \begin{vmatrix}\hat i&\hat j&\hat k\\3&1&4\\1&-1&1\end{vmatrix} = (1+4)\hat i - (3-4)\hat j + (-3-1)\hat k = 5\hat i + \hat j - 4\hat k$. Area $= |\vec a\times\vec b| = \sqrt{25+1+16} = \sqrt{42}$ square units. The cross-product magnitude is the parallelogram area.

</details>

<details class="check"><summary>Checkpoint 3 — Why does $[\vec a\ \vec b\ \vec c] = 0$ mean the three vectors are coplanar?</summary>

$[\vec a\ \vec b\ \vec c]$ is the signed volume of the parallelepiped they span. Zero volume means the box is flat — all three arrows lie in a single plane. Equivalently, the $3\times 3$ determinant of their components is zero, so the rows are linearly dependent.

</details>

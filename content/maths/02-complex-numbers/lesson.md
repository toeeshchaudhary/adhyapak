# Complex Numbers

> The equation $x^2 = -1$ has no real answer — yet pretend it does, call that answer $i$, and an entire second dimension of numbers opens up that engineers use to describe AC current, that physicists use for quantum wavefunctions, and that turns ugly trigonometry into one-line algebra. JEE loves it because a single idea (numbers as points and arrows in a plane) replaces dozens of separate formulas.

**Prerequisites:** [[found-07-quadratics-intuition]]

## The big idea

You already met the [[found-01-arithmetic]] number line: every real number is a point on it. But that line is *cramped*. Ask it for $\sqrt{-1}$ and it shrugs — no point on the line squares to a negative.

So we do the boldest trick in mathematics: **invent** a new number, name it $i$, and *define* it by the one property we want:

$$i^2 = -1.$$

That's it. $i$ is not "imaginary" in any spooky sense — it's just a symbol obeying a rule, exactly like $-1$ was once a scandalous invention ("how can you have less than nothing?"). Once you allow $i$, a **complex number** is anything of the form

$$z = a + ib, \qquad a, b \in \mathbb{R}.$$

Here $a = \operatorname{Re}(z)$ is the **real part** and $b = \operatorname{Im}(z)$ is the **imaginary part** (note: $\operatorname{Im}(z) = b$ is a *real* number, not $ib$).

The magic: a complex number is really an **ordered pair** $(a, b)$ — two real numbers glued together. So instead of living on a line, complex numbers live on a **plane**: plot $a$ horizontally, $b$ vertically. This is the **Argand plane**, and almost everything in this chapter is just *geometry on that plane wearing an algebra costume*. Addition becomes putting arrows tip-to-tail; multiplication becomes rotating and stretching. Hold that picture — it's the whole chapter.

## Build-up

### The set $\mathbb{C}$ and equality

The complex numbers form a set $\mathbb{C} \supset \mathbb{R}$ (a real number $a$ is just $a + i0$). Two complex numbers are equal **only when both parts match**:

$$a + ib = c + id \iff a = c \text{ and } b = d.$$

This is secretly *two* real equations in one — a workhorse for solving problems ("equate real and imaginary parts").

### Algebra: add, multiply, divide

Addition is componentwise, like vectors:

$$(a+ib) + (c+id) = (a+c) + i(b+d).$$

Multiplication: just expand and use $i^2 = -1$:

$$(a+ib)(c+id) = ac + iad + ibc + i^2 bd = (ac - bd) + i(ad + bc).$$

These operations satisfy all the friendly laws of [[found-06-basic-algebra]] — commutative, associative, distributive — so you manipulate complex numbers exactly like ordinary algebraic expressions, *treating $i$ as a variable and replacing $i^2$ by $-1$* whenever it appears.

**Powers of $i$ cycle with period 4:**

$$i^1 = i,\quad i^2 = -1,\quad i^3 = -i,\quad i^4 = 1,\quad i^5 = i, \dots$$

So $i^n = i^{\,n \bmod 4}$. To compute $i^{2027}$: $2027 = 4\cdot 506 + 3$, so $i^{2027} = i^3 = -i$. Note also $i + i^2 + i^3 + i^4 = 0$, so any four consecutive powers of $i$ sum to zero.

### The conjugate $\bar z$

Flip the sign of the imaginary part:

$$\bar z = a - ib.$$

Geometrically, $\bar z$ is the **mirror image of $z$ across the real axis**. The conjugate is the key to division, because $z\bar z$ is always real and non-negative:

$$z\,\bar z = (a+ib)(a-ib) = a^2 + b^2 \ge 0.$$

To **divide**, multiply top and bottom by the conjugate of the denominator (this "realizes" the denominator):

$$\frac{z_1}{z_2} = \frac{z_1 \,\bar z_2}{z_2 \,\bar z_2} = \frac{z_1 \,\bar z_2}{|z_2|^2}.$$

Useful conjugate identities (each provable by writing out parts):

$$\overline{z_1 \pm z_2} = \bar z_1 \pm \bar z_2,\quad \overline{z_1 z_2} = \bar z_1\,\bar z_2,\quad \overline{\left(\tfrac{z_1}{z_2}\right)} = \frac{\bar z_1}{\bar z_2},\quad \overline{\bar z} = z.$$

Two beautiful extraction formulas:

$$\operatorname{Re}(z) = \frac{z + \bar z}{2}, \qquad \operatorname{Im}(z) = \frac{z - \bar z}{2i}.$$

And $z$ is **real** $\iff z = \bar z$; $z$ is **purely imaginary** $\iff z = -\bar z$ (with $z \ne 0$).

### Modulus $|z|$ — the distance

The **modulus** is the length of the arrow from the origin to $z$ — by Pythagoras (see [[found-09-intro-coordinate]]):

$$|z| = \sqrt{a^2 + b^2} = \sqrt{z\,\bar z}.$$

So $|z|^2 = z\bar z$ — memorize this, it converts modulus problems into algebra. Key properties:

$$|z_1 z_2| = |z_1||z_2|,\qquad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|},\qquad |z| = |\bar z| = |-z|,\qquad |z^n| = |z|^n.$$

Crucially $|z_1 + z_2| \ne |z_1| + |z_2|$ in general — that's the triangle inequality below.

Since $|z_1 - z_2|$ is the **distance between the points** $z_1$ and $z_2$, geometric loci become trivial:
- $|z - z_0| = r$ is a **circle** of radius $r$ centred at $z_0$ — links to [[math-11-circles]].
- $|z - z_1| = |z - z_2|$ is the **perpendicular bisector** of the segment joining $z_1, z_2$.
- $|z - z_1| + |z - z_2| = k$ (constant $> |z_1 - z_2|$) is an **ellipse** with foci $z_1, z_2$ — see [[math-12-conics]].

### Polar form — the rotation viewpoint

Drop the Cartesian pair and instead describe $z$ by **how far** and **in what direction**. Let $r = |z|$ and let $\theta$ be the angle the arrow makes with the positive real axis. Then (using [[found-10-intro-trig]]) $a = r\cos\theta$, $b = r\sin\theta$, so

$$z = r(\cos\theta + i\sin\theta).$$

$\theta$ is the **argument** $\arg z$. It's only defined up to multiples of $2\pi$; the unique value in $(-\pi, \pi]$ is the **principal argument**, $\operatorname{Arg} z$. To find it, *never* blindly write $\theta = \tan^{-1}(b/a)$ — that ignores the quadrant. Instead find the reference angle $\alpha = \tan^{-1}|b/a|$ and place it by the quadrant of $(a,b)$:

$$\operatorname{Arg} z = \begin{cases} \alpha & (a>0,\ b>0) \\ \pi - \alpha & (a<0,\ b>0) \\ -(\pi - \alpha) & (a<0,\ b<0) \\ -\alpha & (a>0,\ b<0) \end{cases}$$

Argument rules (the reason polar form is so powerful):

$$\arg(z_1 z_2) = \arg z_1 + \arg z_2,\qquad \arg\!\left(\frac{z_1}{z_2}\right) = \arg z_1 - \arg z_2$$

(both modulo $2\pi$). In words: **multiplying multiplies the lengths and adds the angles.** So multiplying by $z$ of modulus 1 is a *pure rotation*. Multiplying by $i$ (modulus 1, argument $\pi/2$) rotates a point $90^\circ$ anticlockwise — that's why $i\cdot i = -1$, a $180^\circ$ turn.

### Euler's form and De Moivre's theorem

Define $e^{i\theta} = \cos\theta + i\sin\theta$ (Euler). Then $z = r e^{i\theta}$, and the multiply-rule becomes obvious from exponent laws: $r_1 e^{i\theta_1}\cdot r_2 e^{i\theta_2} = r_1 r_2\, e^{i(\theta_1+\theta_2)}$. Raising to a power $n$ gives **De Moivre's theorem**:

$$\big(\cos\theta + i\sin\theta\big)^n = \cos n\theta + i\sin n\theta, \qquad z^n = r^n e^{in\theta}.$$

This is a *machine* for trig identities: expand $(\cos\theta+i\sin\theta)^3$ by the binomial theorem ([[math-06-binomial]]) and match parts to read off $\cos 3\theta$ and $\sin 3\theta$ instantly. It connects deeply to [[math-08-trigonometry]].

### Triangle inequality

Because $z_1, z_2, z_1+z_2$ form a triangle (tip-to-tail arrows):

$$\big|\,|z_1| - |z_2|\,\big| \le |z_1 \pm z_2| \le |z_1| + |z_2|.$$

Equality on the right ($|z_1+z_2| = |z_1|+|z_2|$) holds **iff $z_1, z_2$ point the same way**, i.e. $\arg z_1 = \arg z_2$ (one is a non-negative real multiple of the other). This is a JEE favourite for finding maxima/minima of $|z|$ on a locus.

### $n$th roots and roots of unity

Solving $z^n = 1$: write $1 = e^{i\cdot 2k\pi}$, so $z = e^{i\,2k\pi/n}$ for $k = 0, 1, \dots, n-1$. These $n$ **$n$th roots of unity** sit equally spaced on the unit circle, forming a regular $n$-gon. Writing $\omega = e^{i2\pi/n}$, they are $1, \omega, \omega^2, \dots, \omega^{n-1}$, and:

$$1 + \omega + \omega^2 + \cdots + \omega^{n-1} = 0$$

(sum of a geometric series, or: the polygon's vertices balance around the origin).

**Cube roots of unity** are the JEE star. Solving $z^3 = 1$ gives $z^3 - 1 = (z-1)(z^2+z+1)=0$, so the non-real roots come from $z^2+z+1=0$:

$$\omega = \frac{-1 + i\sqrt{3}}{2} = e^{i2\pi/3}, \qquad \omega^2 = \frac{-1 - i\sqrt{3}}{2} = e^{-i2\pi/3}.$$

Memorize these three facts cold:

$$\boxed{\;1 + \omega + \omega^2 = 0, \qquad \omega^3 = 1, \qquad \bar\omega = \omega^2.\;}$$

So any power $\omega^n$ reduces by $n \bmod 3$. Classic use: factorize $a^3 + b^3 + c^3 - 3abc = (a+b+c)(a+\omega b+\omega^2 c)(a+\omega^2 b + \omega c)$.

For a general **square root of a complex number** $a+ib$ without polar form: if $\sqrt{a+ib} = x+iy$ then $x^2 - y^2 = a$ and $2xy = b$; combined with $x^2+y^2 = \sqrt{a^2+b^2}$ you solve for $x, y$. A clean closed form:

$$\sqrt{a+ib} = \pm\left(\sqrt{\tfrac{|z|+a}{2}} + i\,\operatorname{sgn}(b)\sqrt{\tfrac{|z|-a}{2}}\right), \quad |z|=\sqrt{a^2+b^2}.$$

### Roots of quadratics with real coefficients

This closes the loop with [[found-07-quadratics-intuition]] and [[math-03-quadratic-equations]]: when the discriminant $D = b^2 - 4ac < 0$, the quadratic $ax^2+bx+c=0$ has **complex conjugate roots**

$$x = \frac{-b \pm i\sqrt{4ac - b^2}}{2a}.$$

They come in conjugate pairs *precisely because* the coefficients are real — taking the conjugate of the whole equation maps one root to the other. Every polynomial of degree $n$ now has exactly $n$ roots (Fundamental Theorem of Algebra) — the original motivation for inventing $i$ at all.

## Worked examples

**Example 1 — algebra + standard form.** Express $\dfrac{5+2i}{1 - 2i}$ in the form $a+ib$.

Multiply by the conjugate $\overline{1-2i} = 1+2i$:
$$\frac{5+2i}{1-2i}\cdot\frac{1+2i}{1+2i} = \frac{(5+2i)(1+2i)}{1^2 + 2^2} = \frac{5 + 10i + 2i + 4i^2}{5} = \frac{1 + 12i}{5} = \frac{1}{5} + \frac{12}{5}i.$$

**Example 2 — modulus & argument (polar form).** Write $z = -1 - i\sqrt 3$ in polar form and find $\operatorname{Arg} z$.

Modulus: $|z| = \sqrt{(-1)^2 + (-\sqrt3)^2} = \sqrt{1+3} = 2$. The point $(-1,-\sqrt3)$ is in the **third quadrant**. Reference angle $\alpha = \tan^{-1}\!\frac{\sqrt3}{1} = \frac{\pi}{3}$, so $\operatorname{Arg} z = -(\pi - \tfrac{\pi}{3}) = -\frac{2\pi}{3}$. Thus
$$z = 2\left(\cos\tfrac{-2\pi}{3} + i\sin\tfrac{-2\pi}{3}\right) = 2e^{-i2\pi/3}.$$
(Sanity check: blindly using $\tan^{-1}(\sqrt3) = \pi/3$ would wrongly land in quadrant 1 — always check the quadrant.)

**Example 3 — cube roots of unity power.** Evaluate $(1 + \omega)^7 - (1 + \omega^2)^7$ where $\omega$ is a non-real cube root of unity.

Since $1 + \omega + \omega^2 = 0$: $1+\omega = -\omega^2$ and $1+\omega^2 = -\omega$. So
$$(-\omega^2)^7 - (-\omega)^7 = -\omega^{14} + \omega^{7} = -\omega^{14} + \omega^{7}.$$
Reduce exponents mod 3: $14 \equiv 2$, $7 \equiv 1$, so $= -\omega^2 + \omega = \omega - \omega^2$. Now $\omega - \omega^2 = \frac{-1+i\sqrt3}{2} - \frac{-1-i\sqrt3}{2} = i\sqrt3$. Answer: $\,i\sqrt3$.

**Example 4 — De Moivre + locus.** (a) Find the least positive integer $m$ with $\left(\dfrac{1+i}{1-i}\right)^m = 1$. (b) Describe the locus of $z$ satisfying $|z - 2| = |z + 2|$.

(a) Simplify the base: $\dfrac{1+i}{1-i}\cdot\dfrac{1+i}{1+i} = \dfrac{(1+i)^2}{2} = \dfrac{2i}{2} = i$. So we need $i^m = 1$, true when $m$ is a multiple of $4$. Least positive $m = 4$.

(b) $|z-2|$ is the distance from $z$ to the point $2$ (i.e. $(2,0)$); $|z+2|$ is the distance to $-2$. Points equidistant from $(2,0)$ and $(-2,0)$ form the **perpendicular bisector** of that segment — the imaginary axis, $\operatorname{Re}(z) = 0$. (Algebra check: $(x-2)^2+y^2 = (x+2)^2+y^2 \Rightarrow -4x = 4x \Rightarrow x = 0$.)

## Common traps

- **$\sqrt{a}\sqrt{b} = \sqrt{ab}$ fails when both are negative.** $\sqrt{-2}\,\sqrt{-3} \ne \sqrt{6}$. Correctly: $\sqrt{-2}\sqrt{-3} = (i\sqrt2)(i\sqrt3) = i^2\sqrt6 = -\sqrt6$. Always convert $\sqrt{-a}$ to $i\sqrt a$ *first*.
- **$\operatorname{Im}(z)$ is real.** For $z = 3 + 5i$, $\operatorname{Im}(z) = 5$, not $5i$.
- **Argument by raw $\tan^{-1}(b/a)$ ignores the quadrant.** $\tan^{-1}$ only returns values in $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$; you must adjust for quadrants 2 and 3. Sketch the point.
- **$|z|^2 = z\bar z$, NOT $z^2$.** $z^2$ is generally complex; $z\bar z$ is real. Confusing them wrecks modulus problems.
- **Triangle inequality direction.** $|z_1 + z_2| \le |z_1| + |z_2|$ is an upper bound; to *minimize* $|z|$ on a locus use the lower bound $\big||z_1|-|z_2|\big|$ and know equality needs aligned (or anti-aligned) arguments.
- **$\omega$ powers — reduce mod 3, not mod 4.** $\omega^{100} = \omega^{100 \bmod 3} = \omega^1 = \omega$ (cube root, period 3), unlike $i$ which has period 4.
- **Conjugate of a product is the product of conjugates** ($\overline{z_1 z_2}=\bar z_1\bar z_2$) — don't accidentally use the modulus rule shape and flip a sign.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Compute $i^{2027} + i^{2028}$.</summary>

$2027 = 4(506)+3 \Rightarrow i^{2027} = i^3 = -i$; $\;2028 \equiv 0 \Rightarrow i^{2028} = 1$. Sum $= 1 - i$. (Powers of $i$ cycle with period 4.)

</details>

<details class="check"><summary>Checkpoint 2 — If $|z| = 1$ and $z \ne 1$, show $\dfrac{1}{z} = \bar z$.</summary>

$|z|^2 = z\bar z = 1$, so $\bar z = 1/z$ directly. Geometrically, conjugating a point on the unit circle and inverting it give the same point. (The condition $z\ne1$ isn't even needed — any $z$ on the unit circle works.)

</details>

<details class="check"><summary>Checkpoint 3 — What curve does $|z - i| = 3$ describe, and where is its centre?</summary>

A **circle** of radius $3$ centred at $z = i$, i.e. the point $(0,1)$. ($|z - z_0| = r$ is always a circle of radius $r$ about $z_0$, since $|z-z_0|$ is the distance from $z$ to $z_0$.)

</details>

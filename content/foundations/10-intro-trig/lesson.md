# Intro Trigonometry

> Trigonometry is the bridge between **angles** and **lengths**. Tilt a ramp by some angle and trig tells you exactly how high it climbs. It's how physicists resolve a force into its sideways and upward pulls, how we describe waves and oscillations, and how vectors get split into components. Master this and a huge slice of JEE physics suddenly becomes *just arithmetic with sines and cosines*.

**Prerequisites:** [[found-08-geometry-mensuration]]

## The big idea

Take a right-angled triangle. Now imagine *shrinking* or *blowing it up* — keeping all three angles exactly the same. Every such triangle is a scaled copy of the original (this is **similarity**, from [[found-08-geometry-mensuration]]). The sides all change size, but the *ratios* between any two sides stay frozen.

That is the whole secret:

> **In a right triangle, fixing an angle fixes the ratios of the sides — no matter how big the triangle is.**

So a ratio like $\dfrac{\text{height}}{\text{slope}}$ depends *only* on the angle, not on the size. We can tabulate that ratio once and reuse it forever. Trigonometry is just the study of these angle-locked ratios, and the names we give them: **sine, cosine, tangent**.

## Build-up

### Naming the sides

Pick one of the two non-right angles in a right triangle and call it $\theta$ (Greek "theta"). Relative to $\theta$ the three sides get names:

- **Hypotenuse** ($H$) — the longest side, always opposite the right angle.
- **Opposite** ($O$) — the side *across from* $\theta$.
- **Adjacent** ($A$) — the side *next to* $\theta$ (the one that isn't the hypotenuse).

Move to the *other* angle and "opposite" and "adjacent" swap. The hypotenuse never moves.

### The three ratios

From those three sides we build three ratios:

$$\sin\theta = \frac{O}{H}, \qquad \cos\theta = \frac{A}{H}, \qquad \tan\theta = \frac{O}{A}$$

Remember them with **SOH-CAH-TOA**:

$$\textbf{S}\text{in}=\frac{\textbf{O}}{\textbf{H}}, \quad \textbf{C}\text{os}=\frac{\textbf{A}}{\textbf{H}}, \quad \textbf{T}\text{an}=\frac{\textbf{O}}{\textbf{A}}$$

Notice that $\tan$ is built from the other two:

$$\tan\theta = \frac{O}{A} = \frac{O/H}{A/H} = \frac{\sin\theta}{\cos\theta}$$

So if you ever forget $\tan$, divide sine by cosine.

### The reciprocal ratios

Flip each ratio upside-down and you get three more, used constantly later:

$$\csc\theta = \frac{1}{\sin\theta} = \frac{H}{O}, \qquad \sec\theta = \frac{1}{\cos\theta} = \frac{H}{A}, \qquad \cot\theta = \frac{1}{\tan\theta} = \frac{A}{O}$$

(read "cosec", "sec", "cot"). A tiny memory aid for the pairings: the one with the *co-* prefix that flips $\sin$ is **cosec**, the one that flips $\cos$ is **sec** — they cross over, $\sin\leftrightarrow\csc$ but $\cos\leftrightarrow\sec$. And $\cot = \cos/\sin$.

### Values at the standard angles

A handful of angles show up everywhere because their triangles are "nice" (the $45$-$45$-$90$ and $30$-$60$-$90$ set-squares from your geometry box). Memorise this table — it is the single most useful thing in the whole chapter:

| $\theta$ | $0°$ | $30°$ | $45°$ | $60°$ | $90°$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\tfrac{1}{2}$ | $\tfrac{1}{\sqrt2}$ | $\tfrac{\sqrt3}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\tfrac{\sqrt3}{2}$ | $\tfrac{1}{\sqrt2}$ | $\tfrac{1}{2}$ | $0$ |
| $\tan\theta$ | $0$ | $\tfrac{1}{\sqrt3}$ | $1$ | $\sqrt3$ | $\infty$ |

A trick to *never* forget the sine row: write $0,1,2,3,4$ under the angles, divide by $4$, then take the square root:

$$\sin\theta = \sqrt{\tfrac{0}{4}},\ \sqrt{\tfrac{1}{4}},\ \sqrt{\tfrac{2}{4}},\ \sqrt{\tfrac{3}{4}},\ \sqrt{\tfrac{4}{4}} \;=\; 0,\ \tfrac12,\ \tfrac{1}{\sqrt2},\ \tfrac{\sqrt3}{2},\ 1.$$

The cosine row is the *same list read backwards* (because $\cos\theta = \sin(90°-\theta)$), and $\tan = \sin/\cos$ fills itself in.

### The Pythagorean identity

Here is where Pythagoras pays off. In our right triangle, $O^2 + A^2 = H^2$. Divide every term by $H^2$:

$$\frac{O^2}{H^2} + \frac{A^2}{H^2} = \frac{H^2}{H^2} \;\;\Longrightarrow\;\; \left(\frac{O}{H}\right)^2 + \left(\frac{A}{H}\right)^2 = 1.$$

But $O/H = \sin\theta$ and $A/H = \cos\theta$, so

$$\boxed{\;\sin^2\theta + \cos^2\theta = 1\;}$$

This is the **Pythagorean identity** — Pythagoras's theorem in disguise. It lets you find $\cos\theta$ from $\sin\theta$ (and vice versa) without ever drawing a triangle. Two siblings drop out by dividing through by $\cos^2\theta$ or $\sin^2\theta$ (you'll meet them in [[math-08-trigonometry]]): $1 + \tan^2\theta = \sec^2\theta$ and $1 + \cot^2\theta = \csc^2\theta$.

### Degrees vs radians

Degrees ($360°$ to a full turn) are a human convention — $360$ is just a convenient highly-divisible number the Babylonians liked. Mathematics prefers **radians**, which measure an angle by the *arc length it cuts on a unit circle*. A full circle has circumference $2\pi$, so:

$$360° = 2\pi \text{ rad} \qquad\Longrightarrow\qquad 180° = \pi \text{ rad}.$$

Convert by multiplying by the right form of $1$:

$$\text{degrees}\to\text{radians:}\ \times\frac{\pi}{180°}, \qquad \text{radians}\to\text{degrees:}\ \times\frac{180°}{\pi}.$$

So $90° = 90\cdot\frac{\pi}{180} = \frac{\pi}{2}$, $\;60° = \frac{\pi}{3}$, $\;45° = \frac{\pi}{4}$, $\;30° = \frac{\pi}{6}$. From here on, calculus and physics will quietly expect radians — get comfortable now.

### Beyond the right triangle

A right triangle only houses angles between $0°$ and $90°$. But we want $\sin 120°$ or $\cos 210°$ too. The fix: put the angle at the centre of a **unit circle** (radius $1$) and let a point ride around it. The point's coordinates *are* $(\cos\theta, \sin\theta)$. As $\theta$ sweeps past $90°$, the point moves into other quadrants where $x$ or $y$ go negative — so the ratios pick up signs.

The quick mnemonic is **"All Students Take Calculus"** (ASTC), naming which ratios are *positive* in each quadrant, going anticlockwise from the first:

- **Q1** ($0°$–$90°$): **A**ll positive.
- **Q2** ($90°$–$180°$): **S**ine (and cosec) positive.
- **Q3** ($180°$–$270°$): **T**angent (and cot) positive.
- **Q4** ($270°$–$360°$): **C**osine (and sec) positive.

That's all the depth you need for now — the full machinery lives in [[math-08-trigonometry]]. The point is just: *sines and cosines exist for every angle, and their sign depends on the quadrant.*

### Two everyday uses

**Heights & distances.** Stand $20\text{ m}$ from a tower and measure the angle up to its top as $30°$ (the **angle of elevation**). The tower height $h$ is the opposite side, your distance the adjacent, so $\tan 30° = \frac{h}{20}$, giving $h = 20\tan 30° = \frac{20}{\sqrt3}\approx 11.5\text{ m}$. No ladder required.

**Resolving a vector.** A force (or velocity) $F$ pointing at angle $\theta$ above the horizontal splits into a horizontal part and a vertical part — the two legs of a right triangle whose hypotenuse is $F$:

$$F_x = F\cos\theta, \qquad F_y = F\sin\theta.$$

This single move is the workhorse of [[phy-02-kinematics]] and the foundation of [[math-18-vectors]]. Whenever something points "at an angle", trig turns it into horizontal and vertical numbers you can actually add.

## Worked examples

**Example 1 — read the ratios off a triangle.** A right triangle has $O = 3$, $A = 4$ relative to angle $\theta$. Find all six ratios.

First the hypotenuse, by Pythagoras: $H = \sqrt{3^2+4^2} = \sqrt{25} = 5$. Then
$$\sin\theta = \tfrac{3}{5},\quad \cos\theta = \tfrac{4}{5},\quad \tan\theta = \tfrac{3}{4},$$
and the reciprocals flip them:
$$\csc\theta = \tfrac{5}{3},\quad \sec\theta = \tfrac{5}{4},\quad \cot\theta = \tfrac{4}{3}.$$
Quick check: $\sin^2\theta+\cos^2\theta = \tfrac{9}{25}+\tfrac{16}{25} = \tfrac{25}{25} = 1.$ ✓

**Example 2 — standard-angle evaluation.** Compute $\;\sin 30°\cos 60° + \cos 30°\sin 60°$.

Read each value from the table: $\sin 30° = \tfrac12$, $\cos 60° = \tfrac12$, $\cos 30° = \tfrac{\sqrt3}{2}$, $\sin 60° = \tfrac{\sqrt3}{2}$.
$$\tfrac12\cdot\tfrac12 + \tfrac{\sqrt3}{2}\cdot\tfrac{\sqrt3}{2} = \tfrac14 + \tfrac34 = 1.$$
(That equals $\sin(30°+60°) = \sin 90° = 1$ — a preview of the addition formulas in [[math-08-trigonometry]].)

**Example 3 — heights & distances.** From a point on level ground the angle of elevation of a kite is $60°$, and the taut string is $50\text{ m}$ long. How high is the kite?

The string is the hypotenuse, the height is the opposite side, so $\sin 60° = \frac{h}{50}$:
$$h = 50\sin 60° = 50\cdot\tfrac{\sqrt3}{2} = 25\sqrt3 \approx 43.3\text{ m}.$$

**Example 4 — resolving a force into components.** A box is pulled by a $100\text{ N}$ force directed $37°$ above the horizontal. Find the horizontal and vertical components. (Use $\sin 37°\approx 0.6$, $\cos 37°\approx 0.8$.)

$$F_x = 100\cos 37° \approx 100(0.8) = 80\text{ N (horizontal)},$$
$$F_y = 100\sin 37° \approx 100(0.6) = 60\text{ N (vertical)}.$$
Sanity check with Pythagoras: $\sqrt{80^2+60^2} = \sqrt{6400+3600} = \sqrt{10000} = 100\text{ N}$ — back to the original force. ✓ This is exactly the move you'll make on every inclined-plane problem in [[phy-02-kinematics]].

## Common traps

- **Calculator in the wrong mode.** A calculator set to **radians** will give $\sin 30 \approx -0.99$ instead of $\sin 30° = 0.5$. Always check the DEG/RAD indicator matches your angle's units.
- **$\sin^2\theta$ means $(\sin\theta)^2$**, *not* $\sin(\theta^2)$ and *not* $\sin(\sin\theta)$. The exponent is parked between "sin" and the angle purely by convention: $\sin^2\theta = (\sin\theta)\cdot(\sin\theta)$.
- **Mixing up opposite and adjacent.** "Opposite" is across from your angle; "adjacent" touches it. If you pick the *other* acute angle, they swap — re-label before writing ratios.
- **Forgetting the hypotenuse is the longest side.** $\sin\theta$ and $\cos\theta$ are ratios of a leg to the hypotenuse, so they're always between $-1$ and $1$. An answer like $\sin\theta = 1.4$ is impossible — recheck.
- **Dropping the degree symbol when converting.** $\pi$ radians is $180°$, so $\pi$ on its own is *not* a small number near $3°$; it's half a turn.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — In a right triangle, $\cos\theta = \tfrac{5}{13}$. Find $\sin\theta$ and $\tan\theta$ (with $\theta$ acute).</summary>

Use the Pythagorean identity: $\sin^2\theta = 1 - \cos^2\theta = 1 - \tfrac{25}{169} = \tfrac{144}{169}$, so $\sin\theta = \tfrac{12}{13}$ (positive, since $\theta$ is acute). Then
$$\tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{12/13}{5/13} = \frac{12}{5}.$$
(The triangle is the $5$-$12$-$13$ right triangle.)

</details>

<details class="check"><summary>Checkpoint 2 — Convert $135°$ to radians, and convert $\tfrac{2\pi}{3}$ rad to degrees.</summary>

$135° = 135\cdot\dfrac{\pi}{180} = \dfrac{135}{180}\pi = \dfrac{3\pi}{4}$ rad.

$\dfrac{2\pi}{3}$ rad $= \dfrac{2\pi}{3}\cdot\dfrac{180°}{\pi} = \dfrac{2\cdot180°}{3} = 120°.$

</details>

<details class="check"><summary>Checkpoint 3 — A ladder leans against a wall at $60°$ to the ground. Its foot is $2\text{ m}$ from the wall. How long is the ladder, and how high up the wall does it reach?</summary>

The distance from the wall ($2\text{ m}$) is **adjacent** to the $60°$ angle; the ladder is the **hypotenuse** $L$; the height $h$ is **opposite**.

Length: $\cos 60° = \dfrac{2}{L}\Rightarrow L = \dfrac{2}{\cos 60°} = \dfrac{2}{1/2} = 4\text{ m}.$

Height: $\tan 60° = \dfrac{h}{2}\Rightarrow h = 2\tan 60° = 2\sqrt3 \approx 3.46\text{ m}.$

Check: $2^2 + (2\sqrt3)^2 = 4 + 12 = 16 = 4^2$. ✓

</details>

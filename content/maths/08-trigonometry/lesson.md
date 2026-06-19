# Trigonometry

> A spinning wheel, a vibrating guitar string, an AC voltage in a wall socket, a planet on its orbit — all of them trace out the *same* shape as a point going round a circle, and that shape has a name: **sine**. Trigonometry is the algebra of that endlessly repeating motion, and it is the secret engine behind half of the physics in JEE.

**Prerequisites:** [[found-10-intro-trig]]

## The big idea

In school you met $\sin$, $\cos$, $\tan$ as **ratios of sides of a right triangle** — "opposite over hypotenuse" and friends. That definition is fine, but it has a fatal weakness: a right triangle can only hold an *acute* angle. What is $\sin 200^\circ$? There is no triangle with a $200^\circ$ angle inside it. We need a bigger idea.

The bigger idea is the **unit circle**: a circle of radius $1$ centred at the origin. Stand a point $P$ on it and let the radius $OP$ sweep round, making an angle $x$ with the positive $x$-axis (measured anticlockwise). Then we simply **define**

$$\cos x = (\text{the } x\text{-coordinate of } P), \qquad \sin x = (\text{the } y\text{-coordinate of } P).$$

Now $x$ can be *anything* — $200^\circ$, $1000^\circ$, even negative. As $P$ marches round and round, its coordinates rise and fall, rise and fall, forever. That endless wobble is what makes trigonometry the language of **everything that repeats**: waves ([[phy-14-waves]]), oscillations ([[phy-13-shm]]), alternating current ([[phy-21-ac]]), and circular motion. Master the unit circle and the triangle ratios become just the first-quadrant special case.

## Build-up

### Measuring angles: radians

Degrees ($360^\circ$ in a full turn) are a human convention. Mathematics prefers a unit baked into the circle itself: the **radian**. One radian is the angle subtended at the centre by an arc whose length equals the radius. Since the full circumference is $2\pi r$, a full turn is $2\pi$ radians. So

$$\boxed{\;\pi \text{ radians} = 180^\circ\;}\qquad 1\text{ rad}=\frac{180^\circ}{\pi}\approx 57.3^\circ.$$

Convert by multiplying: degrees $\to$ radians, times $\dfrac{\pi}{180}$; radians $\to$ degrees, times $\dfrac{180}{\pi}$.

The payoff of radians is the **arc-length formula**. In a circle of radius $r$, an arc that subtends angle $\theta$ (in radians) has length

$$\ell = r\theta,$$

and the sector it cuts has area $\;A=\tfrac12 r^2\theta$. (Both fail if you use degrees — another reason radians are the "true" unit.) These show up constantly in [[phy-06-rotation]], where angular displacement, velocity and acceleration are all in radians.

From here on, **assume radians** unless a degree sign is written.

### The six functions and the Pythagorean identities

From $\cos x$ and $\sin x$ we build the other four:

$$\tan x = \frac{\sin x}{\cos x},\quad \cot x = \frac{\cos x}{\sin x},\quad \sec x = \frac{1}{\cos x},\quad \csc x = \frac{1}{\sin x}.$$

Because $P=(\cos x,\sin x)$ lies on the unit circle $x^2+y^2=1$, we get the **mother identity**:

$$\cos^2 x + \sin^2 x = 1.$$

Divide it by $\cos^2 x$ and by $\sin^2 x$ to get its two children:

$$1 + \tan^2 x = \sec^2 x, \qquad 1 + \cot^2 x = \csc^2 x.$$

These three are the most-used lines in all of trigonometry — they let you convert any one function into any other (up to sign).

### Signs by quadrant — "All Silver Tea Cups"

The signs of $\cos$ and $\sin$ are just the signs of $P$'s coordinates, so they flip quadrant by quadrant:

| Quadrant | $x$-range | $\sin$ | $\cos$ | $\tan$ | which are $+$ |
|---|---|---|---|---|---|
| I | $0$ to $\tfrac{\pi}{2}$ | $+$ | $+$ | $+$ | **A**ll |
| II | $\tfrac{\pi}{2}$ to $\pi$ | $+$ | $-$ | $-$ | **S**ine |
| III | $\pi$ to $\tfrac{3\pi}{2}$ | $-$ | $-$ | $+$ | **T**an |
| IV | $\tfrac{3\pi}{2}$ to $2\pi$ | $-$ | $+$ | $-$ | **C**os |

Mnemonic for which function is positive: **A**dd **S**ugar **T**o **C**offee (quadrants I, II, III, IV). This is how you fix the sign after a Pythagorean step.

### Domain, range, periodicity, graphs

$\sin$ and $\cos$ are defined for *all* real $x$, and since $|\,$coordinate$\,|\le 1$,

$$-1 \le \sin x \le 1, \qquad -1 \le \cos x \le 1.$$

One full lap brings $P$ back where it started, so $\sin$ and $\cos$ repeat every $2\pi$:

$$\sin(x+2\pi)=\sin x,\qquad \cos(x+2\pi)=\cos x \quad(\text{period }2\pi).$$

- $\sin x$: starts at $0$, the smooth "S"-wave, zero at every $x=n\pi$.
- $\cos x$: same wave shifted left by $\tfrac{\pi}{2}$ (so $\cos x = \sin(x+\tfrac{\pi}{2})$), starts at $1$.
- $\tan x = \frac{\sin x}{\cos x}$: blows up to $\pm\infty$ wherever $\cos x = 0$, i.e. at $x=(2n+1)\tfrac{\pi}{2}$ (vertical asymptotes there), range **all reals**, and it repeats *every $\pi$* — period $\pi$, not $2\pi$.
- $\cot$ has period $\pi$; $\sec$ and $\csc$ have period $2\pi$ and range $(-\infty,-1]\cup[1,\infty)$.

General rule: $\sin(ax+b)$ has period $\dfrac{2\pi}{|a|}$, and $\tan(ax+b)$ has period $\dfrac{\pi}{|a|}$. **Parity:** $\cos$ is even ($\cos(-x)=\cos x$), while $\sin,\tan,\cot,\csc$ are odd. Understanding these graphs is the foundation for [[math-09-inverse-trig]], where we read the graphs *backwards*.

### Allied angles — the reflection rules

"Allied angles" are $x$ shifted by quarter- and half-turns: $\tfrac{\pi}{2}\pm x$, $\pi\pm x$, $\tfrac{3\pi}{2}\pm x$, $2\pi\pm x$. Two clean rules generate *all* of them:

1. **Shift by an even multiple of $\tfrac{\pi}{2}$** ($\pi$, $2\pi$): the function **stays itself**.
   **Shift by an odd multiple** ($\tfrac{\pi}{2}$, $\tfrac{3\pi}{2}$): the function **changes co-function** ($\sin\leftrightarrow\cos$, $\tan\leftrightarrow\cot$, $\sec\leftrightarrow\csc$).
2. **The sign** is whatever the *original* function's sign is in the quadrant the new angle lands in (use ASTC, treating $x$ as small and positive).

Examples: $\cos(\tfrac{\pi}{2}-x)=\sin x$, $\sin(\pi-x)=\sin x$, $\cos(\pi+x)=-\cos x$, $\tan(2\pi-x)=-\tan x$. The "$\cos(\tfrac{\pi}{2}-x)=\sin x$" pair is *why* they're called co-functions.

### Addition and subtraction formulae — the heart of the chapter

Everything below is forced by one master pair (proved via the distance formula on the unit circle, or via rotation):

$$\cos(x\pm y) = \cos x\cos y \mp \sin x\sin y,$$
$$\sin(x\pm y) = \sin x\cos y \pm \cos x\sin y.$$

(Note the **flipped sign** in the cosine formula — that's the #1 thing students get wrong.) Dividing gives

$$\tan(x\pm y)=\frac{\tan x \pm \tan y}{1 \mp \tan x\tan y}, \qquad \cot(x\pm y)=\frac{\cot x\cot y \mp 1}{\cot y \pm \cot x}.$$

From these, instantly:
$$\sin 15^\circ=\sin(45^\circ-30^\circ)=\frac{\sqrt6-\sqrt2}{4},\qquad \tan\frac{\pi}{12}=\tan 15^\circ = 2-\sqrt3.$$

A frequently-used corollary:
$$\sin(x+y)\sin(x-y)=\sin^2 x-\sin^2 y, \qquad \cos(x+y)\cos(x-y)=\cos^2 x-\sin^2 y.$$

### Double, triple and half angles

Set $y=x$ in the sum formulae:

$$\sin 2x = 2\sin x\cos x, \qquad \cos 2x = \cos^2 x-\sin^2 x = 2\cos^2 x-1 = 1-2\sin^2 x.$$

The last two forms are gold for integration ([[math-15-integrals]]): $\cos^2 x=\tfrac{1+\cos 2x}{2}$, $\sin^2 x=\tfrac{1-\cos 2x}{2}$ ("power reduction"). In terms of $t=\tan x$:

$$\sin 2x=\frac{2t}{1+t^2},\quad \cos 2x=\frac{1-t^2}{1+t^2},\quad \tan 2x=\frac{2t}{1-t^2}.$$

Push to $3x$ (set $2x+x$):

$$\sin 3x = 3\sin x - 4\sin^3 x,\qquad \cos 3x = 4\cos^3 x - 3\cos x,\qquad \tan 3x=\frac{3\tan x-\tan^3 x}{1-3\tan^2 x}.$$

**Half-angle** (sub-multiple) forms come from putting $x\to \tfrac{x}{2}$ in the double-angle results, e.g. $\sin^2\tfrac{x}{2}=\tfrac{1-\cos x}{2}$ (just read $\cos 2x=1-2\sin^2 x$ with $x$ playing the role of $\tfrac{x}{2}$). The substitution $t=\tan\tfrac{x}{2}$ writes *every* trig function rationally in $t$ — meaning a messy trig equation becomes an ordinary algebra-in-$t$ problem with no trig left. It is the engine behind solving $a\cos x+b\sin x=c$ and many integrals.

### Product–sum and sum–product (the "C–D" formulae)

Adding/subtracting the sum formulae turns **products into sums**:

$$2\cos x\cos y=\cos(x-y)+\cos(x+y),\quad 2\sin x\cos y=\sin(x+y)+\sin(x-y),$$
$$2\sin x\sin y=\cos(x-y)-\cos(x+y).$$

Read backwards (let $x+y=C$, $x-y=D$) they turn **sums into products** — essential for factorising and for solving equations:

$$\sin C+\sin D = 2\sin\frac{C+D}{2}\cos\frac{C-D}{2},\quad \sin C-\sin D = 2\cos\frac{C+D}{2}\sin\frac{C-D}{2},$$
$$\cos C+\cos D = 2\cos\frac{C+D}{2}\cos\frac{C-D}{2},\quad \cos C-\cos D = -2\sin\frac{C+D}{2}\sin\frac{C-D}{2}.$$

### The $a\sin x + b\cos x$ trick — and maxima/minima

Any linear combination of $\sin$ and $\cos$ collapses to a **single sinusoid**:

$$a\sin x + b\cos x = R\sin(x+\phi),\qquad R=\sqrt{a^2+b^2},\ \ \tan\phi=\frac{b}{a}.$$

(Why it works: expand $R\sin(x+\phi)=R\cos\phi\sin x+R\sin\phi\cos x$ and match coefficients — $R\cos\phi=a$ and $R\sin\phi=b$. Squaring and adding gives $R=\sqrt{a^2+b^2}$; dividing gives $\tan\phi=b/a$. In plain words: you're rewriting two separate waves as one bigger wave whose height is $R$.) Because $\sin(\cdot)$ only ranges over $[-1,1]$, this hands you a free range:

$$-\sqrt{a^2+b^2}\ \le\ a\sin x+b\cos x\ \le\ \sqrt{a^2+b^2}.$$

This single fact answers a huge fraction of "find the maximum value" JEE questions. In physics it's how two waves of the same frequency superpose ([[phy-14-waves]], [[phy-21-ac]] phasors).

### Trigonometric equations and their general solutions

A trig equation has *infinitely many* solutions (the functions repeat), so we report a **general solution** — a formula covering all of them, with $n\in\mathbb{Z}$:

$$\sin\theta=\sin\alpha \ \Rightarrow\ \theta = n\pi + (-1)^n\alpha,$$
$$\cos\theta=\cos\alpha \ \Rightarrow\ \theta = 2n\pi \pm \alpha,$$
$$\tan\theta=\tan\alpha \ \Rightarrow\ \theta = n\pi + \alpha.$$

Special cases worth memorising: $\sin\theta=0\Rightarrow\theta=n\pi$; $\cos\theta=0\Rightarrow\theta=(2n+1)\tfrac{\pi}{2}$; $\tan\theta=0\Rightarrow\theta=n\pi$; and $\sin\theta=1\Rightarrow\theta=2n\pi+\tfrac{\pi}{2}$. The standard playbook: simplify to a *single* function on one side, factor (turning a sum of zeros into a product equal to zero), apply the formula above to each factor, then **discard roots that violate the domain** (e.g. roots making a $\tan$ or $\sec$ undefined, or extraneous roots introduced by squaring). The algebra of "factor and set each piece to zero" is exactly the [[math-03-quadratic-equations]] mindset applied to trig.

### Where it plugs into the rest of JEE

Trig is rarely a topic on its own in the harder questions — it's the *connective tissue*. It feeds [[math-09-inverse-trig]] directly; it powers the polar/Euler form of [[math-02-complex-numbers]] (where $e^{i\theta}=\cos\theta+i\sin\theta$ makes the addition formulae *fall out* of $e^{i(x+y)}=e^{ix}e^{iy}$); it sets up every trig substitution in [[math-15-integrals]]; and it is the resolution of vectors and the phase algebra running through all of mechanics and waves.

## Worked examples

**Example 1 — Pythagorean + quadrant (sign discipline).**
Given $\sin x = \tfrac{3}{5}$ with $x$ in the **second** quadrant, find $\cos x$ and $\tan x$.

From $\cos^2 x = 1-\sin^2 x = 1-\tfrac{9}{25}=\tfrac{16}{25}$, so $\cos x=\pm\tfrac{4}{5}$. In quadrant II cosine is **negative**, so $\cos x = -\tfrac45$ and
$$\tan x=\frac{\sin x}{\cos x}=\frac{3/5}{-4/5}=-\frac34.$$
The Pythagorean step gives the magnitude; the **quadrant** fixes the sign. Always do both.

**Example 2 — addition formula for an exact value.**
Find $\cos 75^\circ$.
$$\cos 75^\circ=\cos(45^\circ+30^\circ)=\cos45^\circ\cos30^\circ-\sin45^\circ\sin30^\circ=\frac{1}{\sqrt2}\cdot\frac{\sqrt3}{2}-\frac{1}{\sqrt2}\cdot\frac12=\frac{\sqrt3-1}{2\sqrt2}=\frac{\sqrt6-\sqrt2}{4}.$$
Note the **minus** sign came from the cosine rule's flipped sign — the trap to watch.

**Example 3 — maximum value via $R\sin(x+\phi)$.**
Find the maximum and minimum of $f(x)=3\sin x + 4\cos x$, and the general $x$ where the max occurs.

Here $R=\sqrt{3^2+4^2}=5$, so $f(x)=5\sin(x+\phi)$ with $\tan\phi=\tfrac43$. Since $\sin(\cdot)\in[-1,1]$,
$$\boxed{f_{\max}=5,\quad f_{\min}=-5.}$$
The max occurs when $\sin(x+\phi)=1$, i.e. $x+\phi=2n\pi+\tfrac{\pi}{2}$, giving $x=2n\pi+\tfrac{\pi}{2}-\phi$ where $\phi=\tan^{-1}\tfrac43$. No calculus needed — the amplitude $R$ does the work.

**Example 4 — solving a trig equation (general solution).**
Solve $\;\sin x + \sin 3x = 0$.

Use sum-to-product on the left: $\sin x+\sin 3x = 2\sin\!\big(\tfrac{x+3x}{2}\big)\cos\!\big(\tfrac{3x-x}{2}\big)=2\sin 2x\cos x$. So
$$2\sin 2x\cos x = 0 \ \Rightarrow\ \sin 2x = 0 \ \text{ or }\ \cos x = 0.$$
- $\sin 2x=0 \Rightarrow 2x=n\pi \Rightarrow x=\dfrac{n\pi}{2}$.
- $\cos x = 0 \Rightarrow x=(2k+1)\dfrac{\pi}{2}$.

But $x=(2k+1)\tfrac{\pi}{2}$ is *already inside* $x=\tfrac{n\pi}{2}$ (the odd-multiple cases), so the second family adds nothing new. The complete solution is
$$\boxed{x=\frac{n\pi}{2},\quad n\in\mathbb{Z}.}$$
Lesson: after factoring, **check whether one family is a subset of another** before stating the final answer.

## Common traps

- **The flipped sign in $\cos(x\pm y)$.** It is $\cos x\cos y \mp \sin x\sin y$ — the cosine formula's inner sign is the *opposite* of the bracket's. Sine keeps the same sign. Mixing these up is the most common error in the chapter.
- **Forgetting the quadrant after a square root.** $\cos^2 x = \tfrac{16}{25}$ gives $\cos x = \pm\tfrac45$, not $+\tfrac45$. The "$\pm$" is settled only by the quadrant (ASTC). Losing a sign here cascades into every later step.
- **Degrees vs radians.** $\ell=r\theta$, $A=\tfrac12 r^2\theta$, periods, and calculus limits all need $\theta$ in **radians**. A degree sign hiding in the problem can wreck a sector-area answer.
- **$\tan$ has period $\pi$, not $2\pi$.** So $\tan\theta=\tan\alpha\Rightarrow\theta=n\pi+\alpha$ (one $n\pi$, not $2n\pi$). Likewise $\cot$.
- **Squaring an equation creates extra roots.** $\sin x = \cos x$ squared becomes $\sin^2 x=\cos^2 x$, which also captures $\sin x=-\cos x$. After squaring, **substitute roots back** and discard the impostors.
- **Cancelling instead of factoring.** Never divide an equation by $\cos x$ (you may delete the roots where $\cos x=0$). Move everything to one side and **factor** so every root survives.
- **Wrong domain in the general solution.** Roots that make a $\tan/\sec/\cot/\csc$ in the *original* equation undefined must be thrown out, even if your formula produced them.

## Checkpoints

<details class="check"><summary>If $\tan x = \tfrac{1}{\sqrt3}$ and $x$ lies in the third quadrant, what is $x$ in $[0,2\pi)$?</summary>

$x=\dfrac{7\pi}{6}$. Reference angle has $\tan=\tfrac{1}{\sqrt3}$, i.e. $\tfrac{\pi}{6}$; in quadrant III ($\tan$ positive) the angle is $\pi+\tfrac{\pi}{6}=\tfrac{7\pi}{6}$.

</details>

<details class="check"><summary>What is the maximum value of $\sin x - \cos x$?</summary>

$\sqrt2$. Here $R=\sqrt{1^2+(-1)^2}=\sqrt2$, and $a\sin x+b\cos x\le\sqrt{a^2+b^2}$.

</details>

<details class="check"><summary>Write the general solution of $\cos 2x = \tfrac12$.</summary>

$\cos 2x=\cos\tfrac{\pi}{3}\Rightarrow 2x=2n\pi\pm\tfrac{\pi}{3}\Rightarrow x = n\pi \pm \dfrac{\pi}{6},\ n\in\mathbb{Z}$. Because $\cos\theta=\cos\alpha$ gives $\theta=2n\pi\pm\alpha$, then halve.

</details>

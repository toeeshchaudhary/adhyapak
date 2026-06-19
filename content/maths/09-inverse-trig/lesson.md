# Inverse Trigonometric Functions

> When a robot arm must bend its elbow to exactly the right angle to grab a cup, the controller knows the *coordinates* and must work backward to the *angle* — that "work the angle back from the ratio" step is literally $\tan^{-1}$, and inverse trig is the machinery that makes it single-valued and safe.

**Prerequisites:** [[math-08-trigonometry]]

## The big idea

Ordinary trig is a *forward* machine: feed it an **angle**, it hands you a **ratio**. $\sin 30^\circ = \tfrac12$. Inverse trig runs the machine **backward**: feed it the ratio $\tfrac12$, it hands you the angle. $\sin^{-1}\tfrac12 = 30^\circ$.

There's a catch that makes this whole chapter exist. The forward machine is *many-to-one*: $\sin 30^\circ$, $\sin 150^\circ$, $\sin 390^\circ$ all equal $\tfrac12$. So "the angle whose sine is $\tfrac12$" has **infinitely many** answers. A function is only allowed **one** output per input. So we make a deal: we **restrict the domain** of each trig function to a slice where it hits every value exactly once, and *only on that slice* do we define the inverse. That chosen slice is the **principal value branch**, and its output is the **principal value**.

That single idea — *chop the input down to a one-one piece, then flip it* — drives every formula, every graph, and every trap in this chapter.

> **Heads-up notation.** $\sin^{-1}x$ means "the angle whose sine is $x$" (also written $\arcsin x$). It is **NOT** $\dfrac{1}{\sin x}$. That reciprocal is $(\sin x)^{-1}=\csc x$. JEE loves this confusion.

## Build-up

### Why we restrict, made precise

A function $f$ has an inverse only if it is **one-one** (no two inputs share an output) and **onto** its target. From [[math-01-sets-relations-functions]] you know $\sin:\mathbb{R}\to[-1,1]$ is onto but wildly *not* one-one. So we surgically restrict the domain to the largest convenient interval on which $\sin$ is one-one **and** still covers all of $[-1,1]$. The standard, universally agreed choices give the **principal branches**:

$$
\begin{array}{llll}
\sin^{-1}: & [-1,1] & \to & \left[-\tfrac{\pi}{2},\tfrac{\pi}{2}\right]\\[4pt]
\cos^{-1}: & [-1,1] & \to & [0,\pi]\\[4pt]
\tan^{-1}: & \mathbb{R} & \to & \left(-\tfrac{\pi}{2},\tfrac{\pi}{2}\right)\\[4pt]
\cot^{-1}: & \mathbb{R} & \to & (0,\pi)\\[4pt]
\sec^{-1}: & \mathbb{R}\setminus(-1,1) & \to & [0,\pi]\setminus\{\tfrac{\pi}{2}\}\\[4pt]
\csc^{-1}: & \mathbb{R}\setminus(-1,1) & \to & \left[-\tfrac{\pi}{2},\tfrac{\pi}{2}\right]\setminus\{0\}
\end{array}
$$

**Memorise the ranges by feel:** the "co-functions of the first row" ($\cos,\cot,\sec$) all live in $[0,\pi]$ (the *upper* half-plane, no negatives); the "non-co" ($\sin,\tan,\csc$) live around $[-\tfrac\pi2,\tfrac\pi2]$ (symmetric about $0$). The open vs closed brackets matter: $\tan^{-1}$ and $\cot^{-1}$ never reach $\pm\tfrac\pi2$ or $0,\pi$ because $\tan,\cot$ blow up there.

### Reading off principal values

To compute $\sin^{-1}x$, ask "*which* angle **in the principal range** has this sine?" Example: $\cos^{-1}\!\left(-\tfrac12\right)$. We need an angle in $[0,\pi]$ with cosine $-\tfrac12$. That's $\tfrac{2\pi}{3}$ (not $-\tfrac{\pi}{3}$, which is outside the range). The negative-argument rule that follows handles signs cleanly.

### Negative arguments (the sign-folding identities)

These come straight from the **odd/even symmetry** of trig and the chosen ranges:

$$\sin^{-1}(-x)=-\sin^{-1}x,\quad \tan^{-1}(-x)=-\tan^{-1}x,\quad \csc^{-1}(-x)=-\csc^{-1}x$$
$$\cos^{-1}(-x)=\pi-\cos^{-1}x,\quad \cot^{-1}(-x)=\pi-\cot^{-1}x,\quad \sec^{-1}(-x)=\pi-\sec^{-1}x$$

The split is exactly the "$[-\tfrac\pi2,\tfrac\pi2]$ vs $[0,\pi]$" split: odd-symmetric ranges flip the *sign*; the $[0,\pi]$ ranges reflect through $\tfrac\pi2$, i.e. subtract from $\pi$.

### Cancellation laws — the order matters!

$$f\big(f^{-1}(x)\big)=x \quad\text{always (for $x$ in the domain).}$$

So $\sin(\sin^{-1}x)=x$ for all $x\in[-1,1]$, $\;\cos(\cos^{-1}x)=x$ for $x\in[-1,1]$, $\;\tan(\tan^{-1}x)=x$ for all $x\in\mathbb{R}$. **No restriction surprises here.**

But the *other* order is dangerous:

$$f^{-1}\big(f(x)\big)=x \quad\textbf{only if } x \text{ already lies in the principal range.}$$

$\sin^{-1}(\sin x)=x$ **only** for $x\in[-\tfrac\pi2,\tfrac\pi2]$. For other $x$ you must **reduce** the angle into the principal range first using identities. E.g. $\sin^{-1}\!\left(\sin\tfrac{3\pi}{5}\right)$: since $\tfrac{3\pi}{5}\notin[-\tfrac\pi2,\tfrac\pi2]$, write $\sin\tfrac{3\pi}{5}=\sin\!\left(\pi-\tfrac{3\pi}{5}\right)=\sin\tfrac{2\pi}{5}$, and $\tfrac{2\pi}{5}\in[-\tfrac\pi2,\tfrac\pi2]$, so the answer is $\tfrac{2\pi}{5}$, **not** $\tfrac{3\pi}{5}$. This is the single most-tested idea in the chapter.

### Reciprocal identities

For $|x|\ge 1$, the reciprocal functions fold onto the principal $\sin^{-1},\cos^{-1},\tan^{-1}$:

$$\csc^{-1}x=\sin^{-1}\!\frac1x,\qquad \sec^{-1}x=\cos^{-1}\!\frac1x \quad (|x|\ge1)$$
$$\cot^{-1}x=\tan^{-1}\!\frac1x \;\;(x>0),\qquad \cot^{-1}x=\pi+\tan^{-1}\!\frac1x \;\;(x<0)$$

That last sign-split trips people: $\cot^{-1}$ must land in $(0,\pi)$, but $\tan^{-1}\tfrac1x$ is negative when $x<0$, so you add $\pi$ to lift it into range.

### Complementary identities (sum to $\tfrac\pi2$)

Because $\sin\theta=\cos(\tfrac\pi2-\theta)$ etc., the inverses of a function and its co-function add to a right angle:

$$\sin^{-1}x+\cos^{-1}x=\frac{\pi}{2}\;\;(x\in[-1,1]),\quad \tan^{-1}x+\cot^{-1}x=\frac{\pi}{2}\;\;(x\in\mathbb{R}),\quad \sec^{-1}x+\csc^{-1}x=\frac{\pi}{2}\;\;(|x|\ge1)$$

These let you swap any inverse for its complement instantly — a huge simplifier.

### Converting between inverse functions (the right-triangle trick)

To turn $\sin^{-1}x$ into, say, a $\tan^{-1}$, **draw a right triangle.** If $\theta=\sin^{-1}x$, then $\sin\theta=\dfrac{x}{1}$: opposite $=x$, hypotenuse $=1$, so adjacent $=\sqrt{1-x^2}$. Read off any ratio:

$$\sin^{-1}x=\cos^{-1}\!\sqrt{1-x^2}=\tan^{-1}\!\frac{x}{\sqrt{1-x^2}}=\sec^{-1}\!\frac{1}{\sqrt{1-x^2}}\quad (0\le x\le 1).$$

This is the workhorse for "express in simplest form" problems. The geometry of the triangle comes from [[math-08-trigonometry]] and the distance idea in [[found-09-intro-coordinate]].

### Sum and difference formulas for $\tan^{-1}$

These are the heaviest-hitting JEE formulas. From $\tan(A+B)=\dfrac{\tan A+\tan B}{1-\tan A\tan B}$:

$$\tan^{-1}x+\tan^{-1}y=\tan^{-1}\!\frac{x+y}{1-xy}\quad\text{if } xy<1.$$

If $xy>1$ the raw formula lands outside $(-\tfrac\pi2,\tfrac\pi2)$, so you **add a correction**:

$$\tan^{-1}x+\tan^{-1}y=\pi+\tan^{-1}\!\frac{x+y}{1-xy}\;(x,y>0,\,xy>1),\qquad =-\pi+\tan^{-1}\!\frac{x+y}{1-xy}\;(x,y<0,\,xy>1).$$

Difference (always safe in range when $xy>-1$):

$$\tan^{-1}x-\tan^{-1}y=\tan^{-1}\!\frac{x-y}{1+xy}\quad (xy>-1).$$

The $xy<1$ / $xy>1$ guard is **the** classic trap — never apply the clean formula blind.

### Double- and triple-angle (multiple-angle) formulas

Set $x=\sin\theta$ or $x=\tan\theta$ and use the multiple-angle identities, then read off the *valid range* of $x$ (these are conditional!):

$$2\tan^{-1}x=\sin^{-1}\!\frac{2x}{1+x^2}=\cos^{-1}\!\frac{1-x^2}{1+x^2}=\tan^{-1}\!\frac{2x}{1-x^2}$$

valid (in the clean form) respectively for $|x|\le1$, $\;x\ge0$, and $\;-1<x<1$. Outside those, a $\pi$ or sign correction is needed. Also:

$$2\sin^{-1}x=\sin^{-1}\!\big(2x\sqrt{1-x^2}\big)\;\;\Big(|x|\le\tfrac{1}{\sqrt2}\Big),\qquad 3\sin^{-1}x=\sin^{-1}(3x-4x^3)\;\;\Big(|x|\le\tfrac12\Big)$$
$$2\cos^{-1}x=\cos^{-1}(2x^2-1)\;\;(0\le x\le1),\qquad 3\cos^{-1}x=\cos^{-1}(4x^3-3x)\;\;\Big(\tfrac12\le x\le1\Big)$$

### Graphs and a calculus preview

Each inverse graph is the reflection of the (restricted) trig graph across the line $y=x$. Key shapes to picture: $\sin^{-1}x$ rises from $\left(-1,-\tfrac\pi2\right)$ to $\left(1,\tfrac\pi2\right)$; $\cos^{-1}x$ falls from $(-1,\pi)$ to $(1,0)$; $\tan^{-1}x$ is an increasing S-curve with horizontal **asymptotes** at $\pm\tfrac\pi2$. These shapes anticipate their derivatives (you'll meet these again in [[math-14-differentiation-aod]] and they're the source of many integrals in [[math-15-integrals]]):

$$\frac{d}{dx}\sin^{-1}x=\frac{1}{\sqrt{1-x^2}},\qquad \frac{d}{dx}\tan^{-1}x=\frac{1}{1+x^2},\qquad \frac{d}{dx}\cos^{-1}x=-\frac{1}{\sqrt{1-x^2}}.$$

The fact that $\sin^{-1}$ and $\cos^{-1}$ have *opposite-sign* derivatives is just the complementary identity $\sin^{-1}x+\cos^{-1}x=\tfrac\pi2$ differentiated.

## Worked examples

**Example 1 — principal value with a sign.** Find $\tan^{-1}(-1)+\cot^{-1}(-\sqrt3)$.

$\tan^{-1}(-1)=-\tan^{-1}1=-\tfrac\pi4$. For $\cot^{-1}(-\sqrt3)$ use $\cot^{-1}(-x)=\pi-\cot^{-1}x=\pi-\tfrac\pi6=\tfrac{5\pi}{6}$. Sum:
$$-\frac\pi4+\frac{5\pi}{6}=\frac{-3\pi+10\pi}{12}=\frac{7\pi}{12}.$$

**Example 2 — the $f^{-1}(f(x))$ reduction trap.** Evaluate $\cos^{-1}\!\left(\cos\tfrac{13\pi}{6}\right)$.

$\tfrac{13\pi}{6}=2\pi+\tfrac{\pi}{6}$, so $\cos\tfrac{13\pi}{6}=\cos\tfrac\pi6$. Now $\tfrac\pi6\in[0,\pi]$ (the $\cos^{-1}$ range), so the answer is simply $\boxed{\tfrac{\pi}{6}}$. (Had it reduced to a negative angle, we'd use $\cos(-\alpha)=\cos\alpha$ to bounce it back into $[0,\pi]$.)

**Example 3 — $\tan^{-1}$ sum with the $xy>1$ correction.** Evaluate $\tan^{-1}2+\tan^{-1}3$.

Here $xy=6>1$ and both terms positive, so we use the corrected form:
$$\tan^{-1}2+\tan^{-1}3=\pi+\tan^{-1}\!\frac{2+3}{1-6}=\pi+\tan^{-1}\!\frac{5}{-5}=\pi+\tan^{-1}(-1)=\pi-\frac\pi4=\frac{3\pi}{4}.$$
Sanity check: both $\tan^{-1}2$ and $\tan^{-1}3$ exceed $\tfrac\pi4$, so the sum exceeds $\tfrac\pi2$ — consistent with $\tfrac{3\pi}{4}$, and **inconsistent** with the un-corrected $-\tfrac\pi4$. That's why the correction is non-negotiable.

**Example 4 — simplify, then differentiate.** Simplify $y=\tan^{-1}\!\dfrac{\sqrt{1+x^2}-1}{x}$ for $x\neq0$, then state $\tfrac{dy}{dx}$.

Substitute $x=\tan\theta$ (so $\theta=\tan^{-1}x$). Then $\sqrt{1+x^2}=\sec\theta$ and
$$\frac{\sec\theta-1}{\tan\theta}=\frac{\frac{1}{\cos\theta}-1}{\frac{\sin\theta}{\cos\theta}}=\frac{1-\cos\theta}{\sin\theta}=\frac{2\sin^2(\theta/2)}{2\sin(\theta/2)\cos(\theta/2)}=\tan\frac\theta2.$$
So $y=\tan^{-1}\!\left(\tan\tfrac\theta2\right)=\tfrac\theta2=\tfrac12\tan^{-1}x$. Then
$$\frac{dy}{dx}=\frac12\cdot\frac{1}{1+x^2}.$$
A messy expression collapses to a clean half-angle — the half-angle identities from [[math-08-trigonometry]] are doing all the work.

## Common traps

- **$\sin^{-1}x \neq (\sin x)^{-1}$.** The superscript $-1$ means *inverse function*, not reciprocal. Reciprocal is $\csc x$.
- **Blindly cancelling $\sin^{-1}(\sin x)=x$.** Only valid when $x$ is already in the principal range. Otherwise reduce the inner angle first — this is the #1 mistake.
- **Ignoring the $xy<1$ condition** in $\tan^{-1}x+\tan^{-1}y$. When $xy>1$ you must add $\pm\pi$; a "clean" answer that's out of range is a wrong answer.
- **Wrong range for $\cot^{-1}$ of negatives.** $\cot^{-1}$ lives in $(0,\pi)$, so $\cot^{-1}(\text{negative})$ is an *obtuse* angle. Don't return a negative value, and remember $\cot^{-1}x=\pi+\tan^{-1}\tfrac1x$ for $x<0$ (not just $\tan^{-1}\tfrac1x$).
- **Forgetting $\sec^{-1}$/$\csc^{-1}$ have domain $|x|\ge1$.** There is no $\sec^{-1}(0.5)$.
- **Dropping the validity interval in multiple-angle identities.** $2\sin^{-1}x=\sin^{-1}(2x\sqrt{1-x^2})$ holds only for $|x|\le\tfrac1{\sqrt2}$; outside that, the right side needs a $\pi$-correction.
- **Closed vs open brackets.** $\sin^{-1}$ can equal $\pm\tfrac\pi2$; $\tan^{-1}$ can **never** equal $\pm\tfrac\pi2$ (asymptote).

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Find the principal value of $\sin^{-1}\!\left(\sin\tfrac{2\pi}{3}\right)$.</summary>

$\tfrac{2\pi}{3}\notin[-\tfrac\pi2,\tfrac\pi2]$, so reduce: $\sin\tfrac{2\pi}{3}=\sin\!\left(\pi-\tfrac{2\pi}{3}\right)=\sin\tfrac\pi3$, and $\tfrac\pi3$ is in range. Answer $\tfrac\pi3$ — because we must land inside the principal range, not just echo the input.

</details>

<details class="check"><summary>Checkpoint 2 — Evaluate $\tan^{-1}\tfrac12+\tan^{-1}\tfrac13$.</summary>

Here $xy=\tfrac16<1$, so use the clean formula: $\tan^{-1}\dfrac{\frac12+\frac13}{1-\frac16}=\tan^{-1}\dfrac{5/6}{5/6}=\tan^{-1}1=\tfrac\pi4$. The condition $xy<1$ holds, so no correction is needed.

</details>

<details class="check"><summary>Checkpoint 3 — Simplify $\sin^{-1}x+\cos^{-1}x$ and explain why it's constant.</summary>

It equals $\tfrac\pi2$ for every $x\in[-1,1]$. Because if $\theta=\sin^{-1}x$ then $\cos\!\left(\tfrac\pi2-\theta\right)=\sin\theta=x$ with $\tfrac\pi2-\theta\in[0,\pi]$, so $\cos^{-1}x=\tfrac\pi2-\theta$. The complementary-angle identity makes the sum a fixed right angle — its derivative is $0$.

</details>

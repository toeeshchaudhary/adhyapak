# Differentiation & Applications

> When a rocket's distance is $s(t)$, its *speedometer* reads $s'(t)$ — the derivative is the universal "rate-of-change" machine that turns position into velocity, cost into marginal cost, and a curve into its steepness at every single point. Master it and you can find the fastest, the cheapest, the tallest, the shortest — the entire art of optimisation.

**Prerequisites:** [[math-13-limits-continuity]]

## The big idea

Zoom into any smooth curve far enough and it looks **straight**. That straight line is the **tangent**, and its slope is the **derivative**. That's the whole concept in one sentence: the derivative $f'(x)$ is *how steeply $f$ is rising or falling at the instant $x$* — the slope of the curve under a microscope.

Formally it's a limit (built on everything from [[math-13-limits-continuity]]):

$$f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$$

The numerator is "rise," the denominator is "run," and the limit shrinks the run to a single point. Once you have this slope as a *function*, two superpowers open up:

1. **Description** — where is the curve going up, going down, curving like a cup or a cap, levelling off?
2. **Optimisation** — the highest and lowest points of a curve are exactly where the slope is *flat* ($f'(x)=0$). That single observation is how engineers minimise material, traders maximise profit, and physicists find equilibrium.

We'll first build a toolkit to differentiate *anything* fast, then spend the second half spending that derivative on real problems.

## Build-up

### From slope to derivative

The slope of the line through two points $(x, f(x))$ and $(x+h, f(x+h))$ is the **average rate of change** $\frac{f(x+h)-f(x)}{h}$. Let $h\to 0$ and the secant line pivots into the **tangent**, giving the **instantaneous rate of change** $f'(x)$. We write it as $f'(x)$, $\dfrac{dy}{dx}$, $\dfrac{d}{dx}f(x)$, or $Df$ — all the same object.

A function is **differentiable** at $x=a$ if this limit exists. A sharp corner (like $|x|$ at $0$) has different left and right slopes, so the limit fails — **differentiability requires both continuity *and* smoothness**. Key one-way street: *differentiable $\Rightarrow$ continuous*, but **not** the reverse ($|x|$ is continuous at $0$ yet not differentiable). Drawing on [[math-13-limits-continuity]]: a function is differentiable at $a$ iff $\displaystyle\lim_{h\to0^-}\frac{f(a+h)-f(a)}{h}=\lim_{h\to0^+}\frac{f(a+h)-f(a)}{h}$ (LHD $=$ RHD).

### The power rule and first derivatives from scratch

Differentiate $f(x)=x^n$ from first principles using the [[math-06-binomial]] expansion of $(x+h)^n$:

$$\frac{(x+h)^n - x^n}{h} = nx^{n-1} + \binom{n}{2}x^{n-2}h + \cdots \xrightarrow{h\to0} nx^{n-1}.$$

$$\boxed{\frac{d}{dx}x^n = nx^{n-1}}$$

This holds for *every* real $n$ (negative, fractional too). Constants differentiate to zero ($\frac{d}{dx}c=0$): a horizontal line has zero slope.

### Algebra of derivatives

Differentiation is **linear**, and products/quotients have their own rules:

- **Sum/difference:** $(f\pm g)' = f' \pm g'$
- **Constant multiple:** $(cf)' = cf'$
- **Product rule:** $(fg)' = f'g + fg'$ — *"first times derivative of second, plus second times derivative of first."*
- **Quotient rule:** $\left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}$ — *"low d-high minus high d-low, over low squared."*

The product rule comes straight from the limit: add and subtract $f(x+h)g(x)$ in the numerator and split.

### The chain rule — the workhorse

For a composite $y = f(g(x))$, the slopes *multiply*:

$$\frac{dy}{dx} = f'(g(x))\cdot g'(x) \qquad\text{or}\qquad \frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}.$$

Intuition: if $y$ changes $3\times$ as fast as $u$, and $u$ changes $2\times$ as fast as $x$, then $y$ changes $6\times$ as fast as $x$. *Differentiate outer, keep inner, times derivative of inner* — peel the onion layer by layer. E.g. $\frac{d}{dx}\sin(x^2) = \cos(x^2)\cdot 2x$.

### Standard derivatives you must own

Trigonometric (slopes come from the limits $\frac{\sin h}{h}\to1$, see [[math-08-trigonometry]]):

$$\frac{d}{dx}\sin x = \cos x,\quad \frac{d}{dx}\cos x = -\sin x,\quad \frac{d}{dx}\tan x = \sec^2 x,$$
$$\frac{d}{dx}\cot x = -\csc^2 x,\quad \frac{d}{dx}\sec x = \sec x\tan x,\quad \frac{d}{dx}\csc x = -\csc x\cot x.$$

Exponential & logarithmic (built on [[found-05-logarithms]]):

$$\frac{d}{dx}e^x = e^x,\quad \frac{d}{dx}a^x = a^x\ln a,\quad \frac{d}{dx}\ln x = \frac1x,\quad \frac{d}{dx}\log_a x = \frac{1}{x\ln a}.$$

Inverse trigonometric (from [[math-09-inverse-trig]]) — derive $\frac{d}{dx}\sin^{-1}x$ by differentiating $\sin y = x$ implicitly:

$$\frac{d}{dx}\sin^{-1}x = \frac{1}{\sqrt{1-x^2}},\quad \frac{d}{dx}\tan^{-1}x = \frac{1}{1+x^2},\quad \frac{d}{dx}\sec^{-1}x = \frac{1}{|x|\sqrt{x^2-1}}.$$

### Implicit and logarithmic differentiation

When $y$ is tangled with $x$ (e.g. $x^2 + y^2 = 25$, or [[math-11-circles]] and [[math-12-conics]] in general), don't solve for $y$ — just differentiate both sides treating $y$ as a function of $x$ and applying the chain rule to every $y$-term:

$$2x + 2y\frac{dy}{dx} = 0 \;\Rightarrow\; \frac{dy}{dx} = -\frac{x}{y}.$$

**Logarithmic differentiation** rescues two nasty cases: (i) a *variable raised to a variable* like $y=x^x$, and (ii) ugly products/quotients. Take $\ln$ of both sides first:

$$y=x^x \Rightarrow \ln y = x\ln x \Rightarrow \frac{1}{y}\frac{dy}{dx} = \ln x + 1 \Rightarrow \frac{dy}{dx} = x^x(\ln x + 1).$$

**Second derivative of an implicit function.** The JEE syllabus asks for *implicit derivatives up to order two* — so once you have $\frac{dy}{dx}$, differentiate *again*, still treating $y$ as a function of $x$. The trick: every time a $\frac{dy}{dx}$ appears in your second differentiation, substitute the first-derivative expression you already found. Take the circle $x^2+y^2=25$, where we got $\frac{dy}{dx}=-\frac{x}{y}$. Differentiate that quotient (using the quotient rule, remembering $\frac{d}{dx}y=\frac{dy}{dx}$):

$$\frac{d^2y}{dx^2} = -\frac{(1)\,y - x\,\frac{dy}{dx}}{y^2} = -\frac{y - x\left(-\frac{x}{y}\right)}{y^2} = -\frac{y + \frac{x^2}{y}}{y^2} = -\frac{y^2 + x^2}{y^3} = -\frac{25}{y^3},$$

using $x^2+y^2=25$ at the last step. So you substitute *both* $\frac{dy}{dx}$ and the original relation to leave the answer in clean $x,y$ form.

### Parametric differentiation

If $x=f(t)$ and $y=g(t)$ (parametric curves, common in [[math-12-conics]]), then

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{g'(t)}{f'(t)}.$$

### Higher-order derivatives

Differentiate the derivative: $f''(x) = \frac{d}{dx}f'(x)$, written $\frac{d^2y}{dx^2}$. The second derivative is the *rate of change of the slope* — the **curvature/concavity**, and physically the **acceleration** if $f$ is position (see [[phy-02-kinematics]]). For parametric forms be careful: $\dfrac{d^2y}{dx^2} = \dfrac{d}{dx}\!\left(\dfrac{dy}{dx}\right) = \dfrac{\frac{d}{dt}(dy/dx)}{dx/dt}$ — *not* $\frac{d^2y/dt^2}{d^2x/dt^2}$.

---

Now we **spend** the derivative.

### Application 1 — Rates of change & related rates

$\frac{dy}{dx}$ *is* a rate. If a quantity depends on time, $\frac{dQ}{dt}$ is its speed of change. **Related rates** chain two such rates through a geometric relation. E.g. a balloon's volume $V=\frac43\pi r^3$ grows; then $\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$ links the two rates. This is the calculus engine behind kinematics in [[phy-02-kinematics]] and reaction rates in [[chem-10-kinetics]].

### Application 2 — Tangents and normals

At a point $(x_0,y_0)$ on a curve, the tangent has slope $m = f'(x_0)$ and the **normal** (perpendicular) has slope $-1/m$. Using point-slope from [[math-10-straight-lines]]:

$$\text{Tangent: } y - y_0 = f'(x_0)(x-x_0),\qquad \text{Normal: } y - y_0 = -\frac{1}{f'(x_0)}(x-x_0).$$

Special cases: $f'(x_0)=0$ gives a **horizontal** tangent; $f'(x_0)$ undefined (vertical tangent) makes the normal horizontal. The **angle between two curves** at an intersection is the angle between their tangents: $\tan\theta = \left|\dfrac{m_1-m_2}{1+m_1m_2}\right|$.

### Application 3 — Increasing & decreasing functions

The sign of $f'$ tells the *direction* of the curve:

- $f'(x) > 0$ on an interval $\Rightarrow$ $f$ is **strictly increasing** there.
- $f'(x) < 0$ $\Rightarrow$ **strictly decreasing**.
- $f'(x) = 0$ on a whole interval $\Rightarrow$ constant.

This follows from the Mean Value Theorem (below). To find where $f$ rises or falls: compute $f'(x)$, find its zeros (**critical points**), and test the sign of $f'$ on each interval between them — a sign chart.

### Application 4 — Maxima and minima (the crown jewel)

A **local maximum** is a peak, a **local minimum** a valley. **Fermat's idea:** at an interior peak or valley the tangent is flat, so $f'(x)=0$. Points where $f'(x)=0$ or $f'$ is undefined are **critical points** — the *only* candidates for local extrema.

**First Derivative Test** — watch the sign of $f'$ as $x$ passes a critical point $c$:
- $+\to-$ : local **maximum**.
- $-\to+$ : local **minimum**.
- no sign change: neither (a saddle/inflection-type point, e.g. $x=0$ for $x^3$).

**Second Derivative Test** — at a critical point $c$ with $f'(c)=0$:
- $f''(c) < 0 \Rightarrow$ local **maximum** (curve is a cap, concave down).
- $f''(c) > 0 \Rightarrow$ local **minimum** (curve is a cup, concave up).
- $f''(c) = 0 \Rightarrow$ test **fails**; fall back to the first-derivative test.

**Absolute (global) extrema on a closed interval $[a,b]$:** the max/min is attained either at a critical point *inside* $(a,b)$ or at an **endpoint** $a$ or $b$. So: list all critical points in $(a,b)$, add $a$ and $b$, evaluate $f$ at each, pick the largest and smallest. (Endpoints are easy to forget — and JEE loves to punish that.)

**Concavity & inflection:** $f''>0$ is concave up, $f''<0$ concave down; a point where concavity flips (and $f''=0$ changing sign) is an **inflection point**.

### Application 5 — Rolle's & Lagrange's Mean Value Theorems

**Rolle's Theorem:** if $f$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$, then there exists $c\in(a,b)$ with $f'(c)=0$. *Picture:* a smooth path starting and ending at the same height must turn around — a flat spot in between.

**Lagrange's Mean Value Theorem (MVT):** drop the equal-heights condition; then there exists $c\in(a,b)$ with

$$f'(c) = \frac{f(b)-f(a)}{b-a}.$$

*Picture:* somewhere your instantaneous speed equals your average speed. Geometrically, the tangent at $c$ is parallel to the chord joining the endpoints. Rolle is just MVT with $f(a)=f(b)$. MVT is the engine that *proves* the increasing/decreasing test and underlies inequalities like $|\sin a - \sin b|\le |a-b|$.

### Application 6 — Approximations & differentials

For small $\Delta x$, the curve $\approx$ its tangent line, so

$$\Delta y \approx dy = f'(x)\,\Delta x,\qquad f(x+\Delta x) \approx f(x) + f'(x)\,\Delta x.$$

This **linear approximation** estimates $\sqrt{37}\approx\sqrt{36}+\frac{1}{2\sqrt{36}}(1)=6.0833$ without a calculator, and quantifies error propagation in measurement (the differential underlies error analysis in [[phy-01-units-errors]]).

## Worked examples

**Example 1 — chain + product + quotient combined.** Differentiate $y = \dfrac{x^2\sin x}{e^{x}}$.

Logarithmic differentiation is cleanest. $\ln y = 2\ln x + \ln(\sin x) - x$. Differentiate:
$$\frac{1}{y}\frac{dy}{dx} = \frac{2}{x} + \frac{\cos x}{\sin x} - 1 = \frac2x + \cot x - 1.$$
$$\frac{dy}{dx} = \frac{x^2\sin x}{e^x}\left(\frac2x + \cot x - 1\right).$$

**Example 2 — tangent & normal.** Find the equation of the tangent to $y = x^3 - 3x + 2$ at $x=2$.

$f(2) = 8-6+2 = 4$, so the point is $(2,4)$. $f'(x)=3x^2-3$, so $m=f'(2)=12-3=9$.
$$\text{Tangent: } y - 4 = 9(x-2) \Rightarrow y = 9x - 14.$$
The normal there: $y - 4 = -\frac19(x-2)$.

**Example 3 — optimisation (a real JEE favourite).** A rectangle is inscribed with its base on the $x$-axis and its top two corners on the parabola $y = 12 - x^2$. Find the maximum area.

By symmetry the base runs from $-x$ to $x$ at height $y=12-x^2$, so width $=2x$, height $=12-x^2$:
$$A(x) = 2x(12 - x^2) = 24x - 2x^3,\quad 0<x<\sqrt{12}.$$
$A'(x) = 24 - 6x^2 = 0 \Rightarrow x^2 = 4 \Rightarrow x = 2$. Check: $A''(x) = -12x$, and $A''(2) = -24 < 0$, so it's a **maximum**.
$$A(2) = 2(2)(12-4) = 4\cdot 8 = 32.$$

**Example 4 — related rates + MVT-style reasoning.** Sand falls forming a cone whose height always equals its base radius. If volume grows at $\frac{dV}{dt} = 12\ \text{cm}^3/\text{s}$, how fast is the height rising when $h = 4\ \text{cm}$?

With $r=h$, $V = \frac13\pi r^2 h = \frac13\pi h^3$. Differentiate w.r.t. $t$ (chain rule):
$$\frac{dV}{dt} = \pi h^2\frac{dh}{dt} \Rightarrow 12 = \pi(4)^2\frac{dh}{dt} \Rightarrow \frac{dh}{dt} = \frac{12}{16\pi} = \frac{3}{4\pi}\ \text{cm/s}.$$

## Common traps

- **Forgetting endpoints in absolute extrema.** On a closed interval, the global max/min can sit at $a$ or $b$ even when no interior critical point does — always test the endpoints.
- **Second Derivative Test fails when $f''(c)=0$** — it gives *no* conclusion (not "neither"). Switch to the first-derivative sign test ($x^4$ at $0$ has $f''=0$ but is a clear minimum).
- **Critical points include where $f'$ is *undefined*,** not just where $f'=0$ (e.g. $|x|$ has its minimum at the corner $x=0$).
- **Chain rule "inside" derivative dropped:** $\frac{d}{dx}\sin(3x) = 3\cos(3x)$, not $\cos(3x)$. Every layer multiplies.
- **Checking Rolle/MVT hypotheses.** The theorems demand continuity on $[a,b]$ **and** differentiability on $(a,b)$. On $|x|$ over $[-1,1]$ Rolle's conclusion fails because differentiability breaks at $0$ — the hypothesis isn't met.
- **Parametric second derivative.** $\frac{d^2y}{dx^2} \ne \frac{d^2y/dt^2}{d^2x/dt^2}$. Differentiate $\frac{dy}{dx}$ w.r.t. $t$, then divide by $\frac{dx}{dt}$.
- **"Strictly increasing" vs $f'\ge 0$.** $f'>0$ guarantees strictly increasing, but a function can still be strictly increasing with $f'=0$ at isolated points (like $x^3$ at $0$).
- **Confusing "maximum value" with "point of maximum."** The $x$ is where; the $f(x)$ is the value. JEE phrasing distinguishes them.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Find $\dfrac{dy}{dx}$ for $y = (\ln x)^{\cos x}$.</summary>

Logarithmic differentiation: $\ln y = \cos x\,\ln(\ln x)$. Differentiate:
$\frac{1}{y}\frac{dy}{dx} = -\sin x\,\ln(\ln x) + \cos x\cdot\frac{1}{\ln x}\cdot\frac1x$. So
$\frac{dy}{dx} = (\ln x)^{\cos x}\left[\dfrac{\cos x}{x\ln x} - \sin x\,\ln(\ln x)\right]$.

Why: variable-to-a-variable power $\Rightarrow$ take $\ln$ first; then product + chain rule.

</details>

<details class="check"><summary>Checkpoint 2 — On what interval is $f(x) = x^3 - 6x^2 + 9x + 1$ decreasing?</summary>

$f'(x) = 3x^2 - 12x + 9 = 3(x-1)(x-3)$. This is $<0$ between its roots, so $f$ is **decreasing on $(1,3)$** (increasing outside).

Why: $f'<0 \Rightarrow$ decreasing; a downward parabola-shaped $f'$ is negative between its zeros.

</details>

<details class="check"><summary>Checkpoint 3 — Does Rolle's theorem apply to $f(x)=|x-1|$ on $[0,2]$, and is its conclusion true?</summary>

$f$ is continuous and $f(0)=f(2)=1$, but it is **not differentiable at $x=1$** (a corner), so a hypothesis fails — Rolle's theorem does **not** apply, and indeed there is no $c$ with $f'(c)=0$.

Why: Rolle needs differentiability on the *whole* open interval; one corner is enough to break it.

</details>

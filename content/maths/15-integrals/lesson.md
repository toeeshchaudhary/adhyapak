# Integrals

> When you brake a car, your speedometer tells you the speed at each instant — but how far did you actually travel? Integration is the machine that **adds up infinitely many tiny pieces** to answer exactly that: the distance from the speed, the area under a curve, the charge from a current, the work from a force.

**Prerequisites:** [[math-14-differentiation-aod]]

## The big idea

Differentiation takes a function and gives you its **rate of change** — its slope, its velocity. Integration runs the movie **backwards**. It asks two questions that turn out to be secretly the same:

1. **The undo question (indefinite integral):** "I know the slope. What was the original function?" If $\frac{d}{dx}F(x) = f(x)$, then $F$ is an **antiderivative** of $f$, and we write
$$\int f(x)\,dx = F(x) + C.$$

2. **The accumulation question (definite integral):** "If I add up the function's value over tiny slices from $a$ to $b$, what total do I get?" Geometrically this is the **signed area** under the graph of $f$ between $x=a$ and $x=b$, written $\int_a^b f(x)\,dx$.

The shocking punchline — the **Fundamental Theorem of Calculus** — is that these two completely different questions have the *same answer*. To find the area (a sum of infinitely many slivers), you just find an antiderivative (an undo) and subtract its values at the endpoints. That bridge is one of the most beautiful facts in all of mathematics, and JEE leans on it constantly.

The integral sign $\int$ is a stretched-out "S" — it stands for **Sum**. Keep that in your gut: an integral is always, deep down, a sum of tiny things.

## Build-up

### Antiderivatives and the arbitrary constant

Since $\frac{d}{dx}(x^2) = 2x$, an antiderivative of $2x$ is $x^2$. But so is $x^2 + 5$, and $x^2 - 7$ — the derivative of any constant is $0$. So antiderivatives come in **families** differing by a constant:
$$\int 2x\,dx = x^2 + C.$$
That $+C$ is not optional decoration. Two functions with the same derivative differ by a constant (a consequence of the Mean Value Theorem from [[math-14-differentiation-aod]]), so the *whole* family is the answer. Forgetting $C$ in an indefinite integral is a marked-wrong error.

**Linearity.** Integration is linear, inherited directly from differentiation:
$$\int \big[k_1 f(x) + k_2 g(x)\big]\,dx = k_1\!\int f(x)\,dx + k_2\!\int g(x)\,dx.$$
You may split sums and pull constants out — but **never** a product or quotient ($\int fg \ne \int f \int g$).

### The standard antiderivatives — your alphabet

Every integration problem is a puzzle that reduces to these. Memorise them cold; they are just the derivative table read in reverse.

$$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \;\;(n\ne -1), \qquad \int \frac{1}{x}\,dx = \ln|x| + C.$$

That $n=-1$ exception is *why* the logarithm exists — it's the one power $x^n$ has no power-rule antiderivative, so $\ln|x|$ steps in (note the absolute value, defined for $x<0$ too). Logs power everything from [[found-05-logarithms]] to reaction kinetics.

$$\int e^x\,dx = e^x + C, \qquad \int a^x\,dx = \frac{a^x}{\ln a} + C.$$

The trig family (read off the derivatives from [[math-08-trigonometry]]):
$$\int \cos x\,dx = \sin x + C, \qquad \int \sin x\,dx = -\cos x + C,$$
$$\int \sec^2 x\,dx = \tan x + C, \qquad \int \csc^2 x\,dx = -\cot x + C,$$
$$\int \sec x\tan x\,dx = \sec x + C, \qquad \int \csc x \cot x\,dx = -\csc x + C.$$

And the ones that produce **inverse trig** (the bridge to [[math-09-inverse-trig]]):
$$\int \frac{dx}{\sqrt{1-x^2}} = \sin^{-1}x + C, \qquad \int \frac{dx}{1+x^2} = \tan^{-1}x + C, \qquad \int \frac{dx}{|x|\sqrt{x^2-1}} = \sec^{-1}x + C.$$

Two more that everyone forgets but JEE loves:
$$\int \tan x\,dx = \ln|\sec x| + C, \qquad \int \cot x\,dx = \ln|\sin x| + C,$$
$$\int \sec x\,dx = \ln|\sec x + \tan x| + C, \qquad \int \csc x\,dx = \ln|\csc x - \cot x| + C.$$

### Method 1 — Integration by substitution

This is the **chain rule run backwards**. If an integrand contains a function $g(x)$ *and its derivative $g'(x)$*, substitute $t = g(x)$, so $dt = g'(x)\,dx$, and the whole integral collapses:
$$\int f\big(g(x)\big)\,g'(x)\,dx = \int f(t)\,dt.$$

For example $\int 2x\,e^{x^2}\,dx$: spot that $\frac{d}{dx}(x^2)=2x$ is sitting right there. Let $t=x^2$, $dt=2x\,dx$:
$$\int e^{t}\,dt = e^{t}+C = e^{x^2}+C.$$

A workhorse special case — when the numerator is the derivative of the denominator:
$$\int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C.$$
This is exactly how $\int \tan x\,dx = \int \frac{\sin x}{\cos x}dx = -\ln|\cos x| = \ln|\sec x|$ falls out.

### Method 2 — Integration using trigonometric identities

When the integrand is a trig product or a power, **rewrite it first** using identities, then integrate term by term.

- Powers via double-angle: $\sin^2 x = \frac{1-\cos 2x}{2}$, $\;\cos^2 x = \frac{1+\cos 2x}{2}$.
- Products via product-to-sum: $2\sin A\cos B = \sin(A+B)+\sin(A-B)$, etc.
- Odd powers: peel one factor for the substitution, e.g. $\int \sin^3 x\,dx = \int(1-\cos^2 x)\sin x\,dx$, let $t=\cos x$.

So $\int \sin^2 x\,dx = \int \frac{1-\cos 2x}{2}dx = \frac{x}{2} - \frac{\sin 2x}{4} + C.$ All the machinery here comes straight from [[math-08-trigonometry]].

### Some particular standard integrals

These six are derived by completing the square and substitution, and you should *quote* them in the exam:
$$\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C, \qquad \int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right| + C,$$
$$\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\tan^{-1}\frac{x}{a} + C, \qquad \int \frac{dx}{\sqrt{x^2 - a^2}} = \ln\left|x+\sqrt{x^2-a^2}\right| + C,$$
$$\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\frac{x}{a} + C, \qquad \int \frac{dx}{\sqrt{x^2 + a^2}} = \ln\left|x+\sqrt{x^2+a^2}\right| + C.$$

For a general quadratic $ax^2+bx+c$ in the denominator (or under a root), **complete the square** to turn it into one of the forms above. For $\int \frac{px+q}{ax^2+bx+c}\,dx$, write the numerator as $\lambda\frac{d}{dx}(ax^2+bx+c) + \mu$: the $\lambda$ part integrates to a log, the $\mu$ part to a standard form.

And three "root" integrals from later (used so often they deserve a slot):
$$\int \sqrt{x^2 \pm a^2}\,dx = \frac{x}{2}\sqrt{x^2\pm a^2} \pm \frac{a^2}{2}\ln\left|x+\sqrt{x^2\pm a^2}\right| + C,$$
$$\int \sqrt{a^2 - x^2}\,dx = \frac{x}{2}\sqrt{a^2-x^2} + \frac{a^2}{2}\sin^{-1}\frac{x}{a} + C.$$

### Method 3 — Integration by partial fractions

To integrate a **rational function** $\frac{P(x)}{Q(x)}$ (with $\deg P < \deg Q$ — if not, divide first), break $Q$ into linear/quadratic factors and split the fraction into simpler pieces:

| Factor in $Q(x)$ | Piece in the decomposition |
|---|---|
| $(x-a)$ | $\dfrac{A}{x-a}$ |
| $(x-a)^2$ | $\dfrac{A}{x-a} + \dfrac{B}{(x-a)^2}$ |
| $(x^2+bx+c)$ irreducible | $\dfrac{Ax+B}{x^2+bx+c}$ |

Each piece integrates to a log or an arctan. For instance,
$$\int \frac{dx}{(x-1)(x-2)} = \int\left(\frac{-1}{x-1}+\frac{1}{x-2}\right)dx = \ln\left|\frac{x-2}{x-1}\right| + C.$$

### Method 4 — Integration by parts

The **product rule run backwards**. From $\frac{d}{dx}(uv)=u'v+uv'$, integrate both sides and rearrange:
$$\boxed{\int u\,dv = uv - \int v\,du} \qquad\text{i.e.}\qquad \int u\,v'\,dx = u\,v - \int u'\,v\,dx.$$
You trade your integral for a (hopefully easier) one. Pick which factor is $u$ (to differentiate) with **ILATE** — choose $u$ as whichever comes first: **I**nverse trig, **L**og, **A**lgebraic, **T**rig, **E**xponential. The rest becomes $dv$.

Example $\int x\,e^x\,dx$: $u=x$ (Algebraic, before Exponential), $dv=e^x dx$:
$$x e^x - \int 1\cdot e^x\,dx = xe^x - e^x + C = e^x(x-1)+C.$$

A golden special case JEE adores:
$$\int e^x\big[f(x)+f'(x)\big]\,dx = e^x f(x) + C.$$
Spot a function plus its own derivative multiplied by $e^x$, and write the answer in one line. (E.g. $\int e^x\!\left(\tan^{-1}x + \frac{1}{1+x^2}\right)dx = e^x\tan^{-1}x + C$.)

### The Definite integral — area as a limit of sums

Now the accumulation side. Slice $[a,b]$ into $n$ thin strips of width $h=\frac{b-a}{n}$, approximate each strip's area by a rectangle of height $f(a+rh)$, add them, and let the strips shrink ($n\to\infty$). This **limit of a sum** *is* the definite integral:
$$\int_a^b f(x)\,dx = \lim_{n\to\infty} h\sum_{r=1}^{n} f(a+rh), \qquad h=\frac{b-a}{n}.$$
This first-principles definition is exactly the [[math-13-limits-continuity]] idea of a limit applied to a sum. JEE turns it the other way: a scary-looking limit like $\lim_{n\to\infty}\frac{1}{n}\sum_{r=1}^{n} f\!\left(\frac{r}{n}\right)$ is just $\int_0^1 f(x)\,dx$ in disguise.

### The Fundamental Theorem of Calculus — the bridge

Define the **area function** $A(x) = \int_a^x f(t)\,dt$. The **First** Fundamental Theorem says its derivative gives back $f$:
$$\frac{d}{dx}\int_a^x f(t)\,dt = f(x).$$
So accumulating then differentiating undoes itself — accumulation *is* an antiderivative. The **Second** Fundamental Theorem then cashes this out into the formula you'll use a thousand times: if $F$ is any antiderivative of $f$,
$$\int_a^b f(x)\,dx = F(b) - F(a) = \Big[F(x)\Big]_a^b.$$
No $+C$ is needed — it cancels in the subtraction. This is why finding an antiderivative (an undo) instantly gives you an area (a sum). For instance $\int_0^{\pi/2}\cos x\,dx = [\sin x]_0^{\pi/2} = 1-0 = 1.$

### Definite integral by substitution

When you substitute in a *definite* integral, you have two honest choices: either back-substitute to $x$ before plugging in the original limits, **or** — cleaner — **change the limits** to the new variable. If $t=g(x)$, then as $x$ goes $a\to b$, $t$ goes $g(a)\to g(b)$:
$$\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt.$$

### Properties of definite integrals — the time-savers

These convert brutal integrals into one-liners. Let me list the JEE-critical ones and the ideas behind them.

- **$\displaystyle\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$**, and $\int_a^a f = 0$. (Reversing limits flips sign.)
- **Splitting:** $\displaystyle\int_a^b f = \int_a^c f + \int_c^b f$ — essential when $f$ changes formula (e.g. $|x|$) at $c$.
- **King's property (the star):** $\displaystyle\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx.$ Reflecting the interval. Adding the integral to its reflected twin often kills the integrand.
- **Special case:** $\displaystyle\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx.$
- **Even/odd:** $\displaystyle\int_{-a}^{a} f(x)\,dx = \begin{cases} 2\int_0^a f(x)\,dx & f \text{ even } (f(-x)=f(x))\\[2pt] 0 & f \text{ odd } (f(-x)=-f(x)).\end{cases}$ Spotting an odd integrand over a symmetric interval saves you the whole computation.
- **Double-angle:** $\displaystyle\int_0^{2a} f(x)\,dx = 2\int_0^a f(x)\,dx$ if $f(2a-x)=f(x)$, and $0$ if $f(2a-x)=-f(x)$.

These integrals feed directly into [[math-16-area-under-curves]] (areas between curves) and supply the antiderivatives that solve [[math-17-differential-equations]]. In physics they *are* the machinery behind work $\int \vec F\cdot d\vec r$ in [[phy-04-work-energy-power]] and center of mass in [[phy-05-com-momentum-collisions]].

## Worked examples

**Example 1 — substitution + standard form.** Evaluate $\displaystyle\int \frac{x}{x^4+1}\,dx$.

Notice $x^4 = (x^2)^2$ and the numerator $x\,dx$ is half of $d(x^2)$. Let $t=x^2$, $dt=2x\,dx$:
$$\int \frac{x\,dx}{(x^2)^2+1} = \frac12\int \frac{dt}{t^2+1} = \frac12\tan^{-1}t + C = \frac12\tan^{-1}(x^2) + C.$$

**Example 2 — by parts, twice (the loop trick).** Evaluate $I=\displaystyle\int e^x\cos x\,dx$.

Take $u=\cos x$, $dv=e^x dx$: $I = e^x\cos x + \int e^x\sin x\,dx$. Apply parts again to the new integral with $u=\sin x$:
$$\int e^x\sin x\,dx = e^x\sin x - \int e^x\cos x\,dx = e^x\sin x - I.$$
So $I = e^x\cos x + e^x\sin x - I \Rightarrow 2I = e^x(\sin x+\cos x)$, giving
$$I = \frac{e^x(\sin x + \cos x)}{2} + C.$$
When parts loops back to the original integral, solve for it algebraically — don't keep going forever.

**Example 3 — King's property.** Evaluate $\displaystyle I = \int_0^{\pi/2} \frac{\sqrt{\sin x}}{\sqrt{\sin x}+\sqrt{\cos x}}\,dx.$

Apply $\int_0^a f(x)dx = \int_0^a f(a-x)dx$ with $a=\frac{\pi}{2}$ (so $\sin x\leftrightarrow\cos x$):
$$I = \int_0^{\pi/2} \frac{\sqrt{\cos x}}{\sqrt{\cos x}+\sqrt{\sin x}}\,dx.$$
Add the two expressions for $I$ — the denominators match, numerators sum to the denominator:
$$2I = \int_0^{\pi/2} \frac{\sqrt{\sin x}+\sqrt{\cos x}}{\sqrt{\sin x}+\sqrt{\cos x}}\,dx = \int_0^{\pi/2} 1\,dx = \frac{\pi}{2} \;\Rightarrow\; I = \frac{\pi}{4}.$$

**Example 4 — limit of a sum recognised as an integral.** Evaluate $\displaystyle L = \lim_{n\to\infty}\sum_{r=1}^{n}\frac{n}{n^2+r^2}.$

Factor $\frac1n$ out to match the Riemann pattern $\frac1n\sum f\!\left(\frac{r}{n}\right)$:
$$L = \lim_{n\to\infty}\frac1n\sum_{r=1}^{n}\frac{1}{1+(r/n)^2} = \int_0^1 \frac{dx}{1+x^2} = \big[\tan^{-1}x\big]_0^1 = \frac{\pi}{4}.$$

## Common traps

- **Dropping the $+C$** in an indefinite integral, or **leaving it in** for a definite one. Indefinite: always $+C$. Definite: never.
- **$\int x^n dx$ at $n=-1$.** The power rule explodes ($n+1=0$); the answer is $\ln|x|$, not $\frac{x^0}{0}$.
- **Absolute value in log antiderivatives.** It's $\ln|x|$ and $\ln|\sec x|$, not $\ln x$ — the integrand is defined for negatives too.
- **Forgetting to update limits after substitution.** If you switch to $t$ in a definite integral, you *must* either change the limits to $t$-values or back-substitute to $x$ first. Plugging $x$-limits into a $t$-expression is a classic blunder.
- **Treating $|x|$ or piecewise integrands as smooth.** Split the integral at the kink (e.g. $\int_{-1}^{2}|x|\,dx$ splits at $0$); the single-antiderivative shortcut is wrong across a sign change.
- **Assuming odd ⇒ zero blindly.** $\int_{-a}^a f = 0$ needs $f$ odd *and* the integral to exist on the whole symmetric interval (no blowups inside).
- **$\int fg \ne (\int f)(\int g)$** and $\int \frac{f}{g}\ne \frac{\int f}{\int g}$. There is no product/quotient rule for integration — use parts or partial fractions.
- **ILATE is a guide, not a law.** It usually picks the right $u$, but always sanity-check that the new integral is actually simpler.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Find $\displaystyle\int \frac{\sec^2 x}{\sqrt{\tan x}}\,dx$.</summary>

Let $t=\tan x$, so $dt=\sec^2 x\,dx$. Then $\int t^{-1/2}dt = 2\sqrt{t}+C = 2\sqrt{\tan x}+C$. The integrand is "a function and its derivative," so substitution is the move.

</details>

<details class="check"><summary>Checkpoint 2 — Evaluate $\displaystyle\int_{-\pi/2}^{\pi/2} x^3\cos x\,dx$ without computing an antiderivative.</summary>

$x^3$ is odd, $\cos x$ is even, so the product is odd. The interval $[-\tfrac\pi2,\tfrac\pi2]$ is symmetric, so the integral is $0$. (Odd $\times$ even $=$ odd; odd over symmetric limits vanishes.)

</details>

<details class="check"><summary>Checkpoint 3 — Why does $\displaystyle\int_a^b f(x)\,dx = F(b)-F(a)$ need no constant of integration?</summary>

Any two antiderivatives differ by a constant, $F(x)+C$. In the subtraction $\big(F(b)+C\big)-\big(F(a)+C\big)$ the $C$ cancels, so the definite integral is independent of which antiderivative you pick. That cancellation is the whole convenience of the Second Fundamental Theorem.

</details>

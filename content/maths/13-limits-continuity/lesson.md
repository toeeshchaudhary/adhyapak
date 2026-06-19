# Limits, Continuity & Differentiability

> When a GPS says you're moving at $60$ km/h *right now*, it can't divide distance by time — at a single instant both are zero. The trick it secretly uses is the **limit**: zoom in on shorter and shorter intervals and watch what the ratio *approaches*. That single idea — "what value is a function heading toward?" — is the engine under all of calculus.

**Prerequisites:** [[math-01-sets-relations-functions]]

## The big idea

Ask not *"what is $f$ AT the point $a$?"* but *"what value is $f$ HEADING TOWARD as $x$ creeps up on $a$?"* Those two questions usually have the same answer — but the magic happens exactly when they **disagree**, or when the first question has no answer at all.

Take $f(x) = \dfrac{x^2 - 1}{x - 1}$. At $x = 1$ this is $\frac{0}{0}$ — genuinely **undefined**, a forbidden division. But for *every other* $x$, $\dfrac{x^2-1}{x-1} = \dfrac{(x-1)(x+1)}{x-1} = x+1$. So as $x$ slides toward $1$ — from $0.9, 0.99, 0.999$ on the left and $1.1, 1.01, 1.001$ on the right — $f(x)$ marches straight toward $2$, even though it never *is* anything at $x=1$. We write

$$\lim_{x \to 1} \frac{x^2-1}{x-1} = 2.$$

The limit doesn't care what happens AT the point — only what happens **arbitrarily close to it**. That gap between "approaching" and "arriving" is the whole story. **Continuity** is when they agree. **Differentiability** is a limit of a special kind that measures slope. Master limits and the rest are just specialised limits with names.

## Build-up

### Left, right, and the existence of a limit

A point $a$ can be approached from two sides. The **left-hand limit** (LHL), written $\lim_{x\to a^-} f(x)$, watches $f$ as $x$ rises toward $a$ from below; the **right-hand limit** (RHL) $\lim_{x\to a^+} f(x)$ watches it descend toward $a$ from above. The two-sided limit exists **iff they're equal**:

$$\lim_{x\to a} f(x) = L \iff \lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x) = L.$$

This is your first and most-used existence test. Classic failure: $f(x) = \dfrac{|x|}{x}$. For $x>0$ it's $+1$; for $x<0$ it's $-1$. So $\text{RHL} = 1 \neq -1 = \text{LHL}$, and $\lim_{x\to 0} f(x)$ **does not exist** — there's a jump.

> Intuition: the function's value can be anything (or nothing) at $a$ itself — a limit is about the *neighbourhood*, the deleted disk around $a$, not the point.

### The $\varepsilon$–$\delta$ idea (why "approaches" is rigorous)

"Heads toward $L$" is made precise like this: $\lim_{x\to a}f(x) = L$ means *for every tolerance $\varepsilon > 0$ you demand, I can find a closeness $\delta > 0$ such that whenever $0 < |x-a| < \delta$, we get $|f(x) - L| < \varepsilon$.* You name how close to $L$ you want to land; I name how close to $a$ you must stand. You won't compute many $\varepsilon$–$\delta$ proofs for JEE, but the definition is *why* the algebra below is legal.

### Algebra of limits

If $\lim_{x\to a} f(x) = L$ and $\lim_{x\to a} g(x) = M$ (both existing, finite), then limits respect every operation:

$$\lim (f \pm g) = L \pm M, \quad \lim (fg) = LM, \quad \lim \frac{f}{g} = \frac{L}{M}\ (M\neq 0), \quad \lim (k f) = kL.$$

So for a "nice" function you just **substitute**: $\lim_{x\to 2}(x^2 + 3x) = 4 + 6 = 10$. Direct substitution works whenever the function is continuous there — which polynomials, $\sin$, $\cos$, $e^x$ always are. The interesting cases are when substitution gives an **indeterminate form**.

### Indeterminate forms — the seven faces of "it depends"

Substitution sometimes yields a symbol that carries *no* information on its own:

$$\frac{0}{0}, \quad \frac{\infty}{\infty}, \quad \infty - \infty, \quad 0\cdot\infty, \quad 1^{\infty}, \quad 0^0, \quad \infty^0.$$

These are **indeterminate**: the answer could be anything until you do real work to resolve them. (Contrast a *determinate* form like $\frac{5}{0^+} = +\infty$ or $0^{\infty}=0$ — those have forced answers.) Every limit technique below is a tool for cracking one of these seven.

### Technique 1 — Factor and cancel ($\tfrac00$ rational)

The opening example. Whenever a rational gives $\frac00$, the trouble factor $(x-a)$ lives in *both* numerator and denominator — factor it out and cancel:

$$\lim_{x\to 2}\frac{x^2 - 5x + 6}{x^2 - 4} = \lim_{x\to 2}\frac{(x-2)(x-3)}{(x-2)(x+2)} = \lim_{x\to 2}\frac{x-3}{x+2} = \frac{-1}{4}.$$

### Technique 2 — Rationalise (surds with $\tfrac00$)

Multiply by the conjugate to kill the troublesome root:

$$\lim_{x\to 0}\frac{\sqrt{1+x} - 1}{x} = \lim_{x\to 0}\frac{(\sqrt{1+x}-1)(\sqrt{1+x}+1)}{x(\sqrt{1+x}+1)} = \lim_{x\to 0}\frac{x}{x(\sqrt{1+x}+1)} = \frac{1}{2}.$$

### Technique 3 — The standard algebraic limit

For any rational power $n$ (proven via factoring / binomial expansion):

$$\boxed{\lim_{x\to a}\frac{x^n - a^n}{x - a} = n\,a^{n-1}.}$$

This is the workhorse for $\tfrac00$ forms with powers, and it's secretly the derivative of $x^n$ at $x=a$.

### Technique 4 — Trigonometric standard limits (the Sandwich Theorem)

The **Sandwich (Squeeze) Theorem:** if $g(x) \le f(x) \le h(x)$ near $a$ and $\lim_{x\to a} g = \lim_{x\to a} h = L$, then $\lim_{x\to a} f = L$ — the middle is trapped. Using the geometric inequality $\sin x < x < \tan x$ for small positive $x$, sandwiching gives the cornerstone limit:

$$\boxed{\lim_{x\to 0}\frac{\sin x}{x} = 1} \qquad (x \text{ in radians!})$$

From it tumble its whole family:

$$\lim_{x\to 0}\frac{\tan x}{x} = 1, \quad \lim_{x\to 0}\frac{1-\cos x}{x^2} = \frac{1}{2}, \quad \lim_{x\to 0}\frac{\sin^{-1}x}{x} = 1, \quad \lim_{x\to 0}\frac{\tan^{-1}x}{x} = 1.$$

The radian warning matters: if $x$ were in degrees, $\lim \frac{\sin x}{x} = \frac{\pi}{180}$. These feed straight into [[math-08-trigonometry]] manipulations and [[math-09-inverse-trig]].

### Technique 5 — Exponential & logarithmic standard limits

$$\boxed{\lim_{x\to 0}\frac{e^x - 1}{x} = 1}, \quad \lim_{x\to 0}\frac{a^x - 1}{x} = \ln a, \quad \lim_{x\to 0}\frac{\ln(1+x)}{x} = 1, \quad \lim_{x\to 0}\frac{(1+x)^n - 1}{x} = n.$$

And the definition of $e$ itself, in its two limit disguises:

$$\lim_{x\to\infty}\left(1 + \frac{1}{x}\right)^x = e = \lim_{x\to 0}(1+x)^{1/x}.$$

These rely on [[found-05-logarithms]]; the small-$x$ expansions $e^x \approx 1+x$, $\ln(1+x)\approx x$, $\sin x \approx x$ are the same facts in "approximation" clothing.

### Technique 6 — The $1^{\infty}$ form

For limits looking like $\big(f(x)\big)^{g(x)}$ where $f\to 1$ and $g\to\infty$, the exponent of $0\cdot\infty$ is what survives:

$$\lim \big(f\big)^{g} = e^{\,\lim\, g(x)\,(f(x)-1)} \qquad (\text{when } f\to 1,\ g\to\infty).$$

This comes from writing $f^g = e^{g\ln f}$ and using $\ln f = \ln(1+(f-1)) \approx (f-1)$. Example: $\lim_{x\to 0}(1+\sin x)^{1/x} = e^{\lim \frac{\sin x}{x}} = e^1 = e$.

### Technique 7 — Limits at infinity

For $x\to\pm\infty$, the largest-growing term dominates. Divide top and bottom by the highest power:

$$\lim_{x\to\infty}\frac{3x^2 - x + 5}{2x^2 + 7} = \lim_{x\to\infty}\frac{3 - \frac1x + \frac{5}{x^2}}{2 + \frac{7}{x^2}} = \frac{3}{2}.$$

For a rational $\frac{P}{Q}$: the limit is $0$ if $\deg P < \deg Q$, the ratio of leading coefficients if equal, and $\pm\infty$ if $\deg P > \deg Q$. Watch the **$\infty-\infty$** trap: $\lim_{x\to\infty}(\sqrt{x^2+x} - x)$ needs rationalising to give $\tfrac12$, not $0$.

### Technique 8 — L'Hôpital's Rule

When a limit is genuinely $\frac00$ or $\frac{\infty}{\infty}$ and both functions are differentiable, you may differentiate top and bottom **separately**:

$$\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)} \qquad \left(\text{form } \tfrac00 \text{ or } \tfrac{\infty}{\infty}\right).$$

E.g. $\lim_{x\to 0}\frac{\sin x}{x} \overset{\text{L'H}}{=} \lim_{x\to 0}\frac{\cos x}{1} = 1$. Apply repeatedly if still indeterminate. **Caveat:** only for $\frac00$/$\frac\infty\infty$ — convert other forms first (write $0\cdot\infty$ as $\frac{0}{1/\infty}$, take $\ln$ of $1^\infty$/$0^0$/$\infty^0$). Differentiation here uses everything from [[math-14-differentiation-aod]].

### Continuity — when the pen never lifts

A function $f$ is **continuous at $a$** if all three hold:

$$\textbf{(1) } f(a) \text{ exists}, \qquad \textbf{(2) } \lim_{x\to a} f(x) \text{ exists}, \qquad \textbf{(3) } \lim_{x\to a} f(x) = f(a).$$

All three in one line: the limit equals the value. Intuitively, you can draw the graph through $a$ without lifting your pen. Failures come in flavours:

- **Removable discontinuity:** limit exists but $\neq f(a)$ (or $f(a)$ undefined) — a single "hole" you could plug. E.g. $\frac{\sin x}{x}$ at $0$ if you forget to define it as $1$.
- **Jump discontinuity:** LHL and RHL both exist but differ — like $\frac{|x|}{x}$ at $0$.
- **Infinite / essential discontinuity:** a limit blows up or oscillates, e.g. $\frac1x$ or $\sin\frac1x$ at $0$.

**Algebra of continuity:** sums, differences, products, and quotients (where the denominator $\neq 0$) of continuous functions are continuous; and the **composite** $f\circ g$ is continuous wherever $g$ is continuous and $f$ is continuous at $g(c)$. Polynomials, $|x|$, $\sin$, $\cos$, $e^x$ are continuous everywhere; $\tan x$, $\frac1x$, $\ln x$ are continuous on their domains.

### Intermediate Value Theorem (IVT)

If $f$ is continuous on $[a,b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for some $c\in(a,b)$. **Use:** to prove a root exists, show $f(a)$ and $f(b)$ have **opposite signs** — continuity forces a crossing at zero somewhere between. This is how you guarantee $x^3 - x - 1 = 0$ has a real root without solving it.

### Differentiability — the limit that measures slope

The **derivative** is itself a limit — the slope of the tangent, obtained by squeezing a chord:

$$f'(a) = \lim_{h\to 0}\frac{f(a+h) - f(a)}{h} = \lim_{x\to a}\frac{f(x) - f(a)}{x - a}.$$

$f$ is **differentiable at $a$** iff this limit exists — equivalently, the **left derivative** equals the **right derivative**:

$$L f'(a) = \lim_{h\to 0^-}\frac{f(a+h)-f(a)}{h} \;=\; \lim_{h\to 0^+}\frac{f(a+h)-f(a)}{h} = R f'(a).$$

Geometrically: a unique, non-vertical tangent line exists. A **sharp corner** (like $|x|$ at $0$: left slope $-1$, right slope $+1$) or a **vertical tangent** (like $x^{1/3}$ at $0$) kills differentiability even though the function is perfectly continuous there.

### The golden one-way street: differentiable $\Rightarrow$ continuous

**Theorem.** If $f$ is differentiable at $a$, it is continuous at $a$.

*Proof.* $\displaystyle f(x)-f(a) = \frac{f(x)-f(a)}{x-a}\cdot(x-a) \to f'(a)\cdot 0 = 0$ as $x\to a$, so $\lim_{x\to a}f(x)=f(a)$. $\blacksquare$

The converse is **false**: $|x|$ is continuous everywhere but not differentiable at $0$. Memorise the implication chain:

$$\text{differentiable} \;\Rightarrow\; \text{continuous} \;\Rightarrow\; \text{limit exists}.$$

No arrow runs backward. This single hierarchy answers a huge share of JEE multiple-correct questions.

### Rolle's Theorem and the Mean Value Theorem

These promise a special point exists, given continuity + differentiability:

- **Rolle's Theorem:** if $f$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$, then there is $c\in(a,b)$ with $f'(c)=0$. (If you start and end at the same height, somewhere your slope must flatten out.)
- **Lagrange's Mean Value Theorem (MVT):** drop the $f(a)=f(b)$ condition and you get $c\in(a,b)$ with

$$f'(c) = \frac{f(b) - f(a)}{b - a}.$$

(Somewhere your *instantaneous* speed equals your *average* speed — exactly the GPS idea from the hook.) Geometrically the tangent at $c$ is parallel to the chord joining the endpoints. Rolle is just MVT with a horizontal chord. These power the inequality- and root-counting problems in [[math-14-differentiation-aod]].

## Worked examples

**Example 1 — a trig $\tfrac00$ limit.** Evaluate $\displaystyle\lim_{x\to 0}\frac{1-\cos 4x}{x^2}$.

Use $1-\cos\theta = 2\sin^2\frac\theta2$, so $1-\cos 4x = 2\sin^2 2x$:

$$\lim_{x\to 0}\frac{2\sin^2 2x}{x^2} = \lim_{x\to 0} 2\left(\frac{\sin 2x}{2x}\right)^2 \cdot \frac{(2x)^2}{x^2} = 2 \cdot 1^2 \cdot 4 = 8.$$

(Or quote $\frac{1-\cos 4x}{(4x)^2}\to\frac12$, giving $\frac12\cdot 16 = 8$.)

**Example 2 — a $1^{\infty}$ form.** Evaluate $\displaystyle\lim_{x\to 0}\left(\frac{1 + \tan x}{1 + \sin x}\right)^{1/x^3}$... let's do the cleaner standard one: $\displaystyle\lim_{x\to 0}\big(\cos x\big)^{1/x^2}$.

Base $\to 1$, exponent $\to\infty$: a $1^\infty$ form. Apply $f^g \to e^{\,g(f-1)}$:

$$\exp\!\left(\lim_{x\to 0}\frac{\cos x - 1}{x^2}\right) = \exp\!\left(-\frac12\right) = \frac{1}{\sqrt{e}}.$$

**Example 3 — make a piecewise function continuous *and* differentiable.** Find $a,b$ so that

$$f(x) = \begin{cases} x^2, & x \le 1 \\ ax + b, & x > 1 \end{cases}$$

is differentiable at $x=1$.

*Continuity at $1$:* LHL $= 1^2 = 1$, RHL $= a + b$, so $a + b = 1$. *Differentiability:* left derivative is $\frac{d}{dx}x^2\big|_1 = 2$; right derivative is $a$. Matching slopes gives $a = 2$. Then $b = 1 - a = -1$. So $\boxed{a=2,\ b=-1}$. (Always force continuity first, then slope — a function can't be differentiable where it isn't even continuous.)

**Example 4 — Mean Value Theorem in action.** Show $\displaystyle |\sin x - \sin y| \le |x - y|$ for all real $x,y$.

Take $f(t) = \sin t$ on the interval between $y$ and $x$. It's continuous and differentiable everywhere, so by MVT there is a $c$ with

$$\frac{\sin x - \sin y}{x - y} = f'(c) = \cos c.$$

Since $|\cos c| \le 1$, taking absolute values gives $\dfrac{|\sin x - \sin y|}{|x-y|} = |\cos c| \le 1$, i.e. $|\sin x - \sin y| \le |x-y|$. $\blacksquare$ This is the standard MVT-as-inequality template.

## Common traps

- **Treating $\tfrac00$ as $0$ or $1$.** It's *indeterminate* — it commits to nothing. You must factor, rationalise, use a standard limit, or L'Hôpital. Likewise $1^\infty \neq 1$ and $\infty - \infty \neq 0$.
- **Degrees vs radians.** $\lim_{x\to 0}\frac{\sin x}{x} = 1$ **only** in radians. Every trig limit silently assumes radians.
- **A limit existing $\neq$ the function being defined.** $\lim_{x\to 1}\frac{x^2-1}{x-1}=2$ even though $f(1)$ doesn't exist. Conversely $f(a)$ can exist while the limit doesn't (a jump).
- **"Continuous $\Rightarrow$ differentiable" — false.** $|x|$, $|x-2|+|x+1|$, $x^{1/3}$ are continuous but have corners/vertical tangents. The arrow only runs differentiable $\Rightarrow$ continuous.
- **L'Hôpital on the wrong form.** It's licensed *only* for $\frac00$ and $\frac\infty\infty$. Blindly applying it to $\frac{\sin x}{x}$ at $x\to\pi$ (which is just $0/\pi = 0$, determinate) gives nonsense.
- **Forgetting to check *both* one-sided limits / one-sided derivatives** at junction points of piecewise (especially modulus and greatest-integer) functions — that's exactly where examiners plant discontinuities.
- **The greatest-integer function $[x]$** is discontinuous at every integer (jumps of $1$); $\lim_{x\to n}[x]$ never exists for integer $n$. A favourite trap.
- **MVT/Rolle hypotheses.** Both need continuity on the *closed* $[a,b]$ AND differentiability on the *open* $(a,b)$. Drop either and the conclusion can fail.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Evaluate $\displaystyle\lim_{x\to 0}\frac{\tan x - \sin x}{x^3}$.</summary>

$\tan x - \sin x = \sin x\left(\frac{1}{\cos x} - 1\right) = \sin x \cdot \frac{1-\cos x}{\cos x}$. So the limit is $\lim \frac{\sin x}{x}\cdot\frac{1-\cos x}{x^2}\cdot\frac{1}{\cos x} = 1\cdot\frac12\cdot 1 = \boxed{\tfrac12}$.

Why: break it into the three standard limits $\frac{\sin x}{x}\to1$, $\frac{1-\cos x}{x^2}\to\frac12$, $\frac{1}{\cos x}\to1$.

</details>

<details class="check"><summary>Checkpoint 2 — Is $f(x)=|x|$ differentiable at $x=0$? Is it continuous there?</summary>

Continuous (LHL $=$ RHL $= 0 = f(0)$) but **not** differentiable: left derivative $-1$, right derivative $+1$ disagree — a corner.

Why: continuity needs only the limit to match the value; differentiability needs the *one-sided slopes* to match too.

</details>

<details class="check"><summary>Checkpoint 3 — Does $x^5 - 3x + 1 = 0$ have a root in $(0,1)$?</summary>

Let $f(x)=x^5-3x+1$. $f(0)=1>0$, $f(1)=-1<0$. $f$ is continuous (polynomial), so by the IVT it takes the value $0$ somewhere in $(0,1)$. **Yes.**

Why: opposite signs at the endpoints of a continuous function force a crossing through $0$.

</details>

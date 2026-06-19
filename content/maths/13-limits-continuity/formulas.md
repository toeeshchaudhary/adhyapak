# Limits, Continuity & Differentiability — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $\lim_{x\to a} f = L \iff \lim_{x\to a^-} f = \lim_{x\to a^+} f = L$ | Existence test (LHL $=$ RHL) |
| 2 | $\lim(f\pm g)=L\pm M,\ \lim(fg)=LM,\ \lim\frac fg=\frac LM\ (M\neq0)$ | Algebra of limits / direct substitution |
| 3 | Indeterminate forms: $\frac00,\frac\infty\infty,\infty-\infty,0\cdot\infty,1^\infty,0^0,\infty^0$ | Spot when real work is needed |
| 4 | $\lim_{x\to a}\frac{x^n-a^n}{x-a}=n\,a^{n-1}$ | $\frac00$ with powers; basic derivative of $x^n$ |
| 5 | $\lim_{x\to 0}\frac{\sin x}{x}=1$ (radians) | Cornerstone trig limit |
| 6 | $\lim_{x\to0}\frac{\tan x}{x}=1,\ \lim_{x\to0}\frac{\sin^{-1}x}{x}=1,\ \lim_{x\to0}\frac{\tan^{-1}x}{x}=1$ | Trig / inverse-trig $\frac00$ |
| 7 | $\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$ | $1-\cos$ type limits |
| 8 | Sandwich: $g\le f\le h,\ \lim g=\lim h=L\Rightarrow \lim f=L$ | Trap an oscillating/awkward $f$ |
| 9 | $\lim_{x\to0}\frac{e^x-1}{x}=1,\ \lim_{x\to0}\frac{a^x-1}{x}=\ln a$ | Exponential $\frac00$ |
| 10 | $\lim_{x\to0}\frac{\ln(1+x)}{x}=1,\ \lim_{x\to0}\frac{(1+x)^n-1}{x}=n$ | Log / binomial $\frac00$ |
| 11 | $\lim_{x\to\infty}\!\big(1+\frac1x\big)^x=e=\lim_{x\to0}(1+x)^{1/x}$ | Definition of $e$ |
| 12 | $\lim f^{g}=e^{\lim g(f-1)}$ when $f\to1,\ g\to\infty$ | $1^\infty$ form |
| 13 | Take $\ln$ first for $0^0$ and $\infty^0$ forms | Power-tower indeterminates |
| 14 | Rational at $\infty$: $0$ if $\deg P<\deg Q$; lead-coeff ratio if equal; $\pm\infty$ if greater | Limits as $x\to\pm\infty$ |
| 15 | L'Hôpital: $\lim\frac fg=\lim\frac{f'}{g'}$ (only $\frac00$ or $\frac\infty\infty$) | Differentiable indeterminates |
| 16 | Continuous at $a$: $f(a)$ exists, $\lim_{x\to a}f$ exists, and $\lim_{x\to a}f=f(a)$ | Three-part continuity test |
| 17 | Sums/products/quotients ($\neq0$) and composites of continuous fns are continuous | Build/check continuity |
| 18 | IVT: $f$ continuous on $[a,b]$, $f(a),f(b)$ opposite signs $\Rightarrow$ a root in $(a,b)$ | Prove a root exists |
| 19 | $f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$ | Derivative as a limit |
| 20 | Differentiable at $a$ $\iff$ $Lf'(a)=Rf'(a)$ | One-sided derivative test (corners) |
| 21 | Differentiable $\Rightarrow$ continuous $\Rightarrow$ limit exists (no reverse) | Implication hierarchy |
| 22 | Rolle: $f$ cont. $[a,b]$, diff. $(a,b)$, $f(a)=f(b)\Rightarrow f'(c)=0$ for some $c$ | Guarantee a stationary point |
| 23 | MVT: $f'(c)=\frac{f(b)-f(a)}{b-a}$ for some $c\in(a,b)$ | Average $=$ instantaneous; inequalities |

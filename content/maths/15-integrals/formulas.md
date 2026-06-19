# Integrals — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $\int f(x)\,dx = F(x)+C$ where $F'(x)=f(x)$ | Definition: integral = antiderivative + arbitrary constant |
| 2 | $\int [k_1 f + k_2 g]\,dx = k_1\!\int f\,dx + k_2\!\int g\,dx$ | Linearity: split sums, pull out constants (never products) |
| 3 | $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}+C,\;\; n\ne -1$ | Power rule for any power except $-1$ |
| 4 | $\int \dfrac{1}{x}\,dx = \ln\lvert x\rvert + C$ | The $n=-1$ case |
| 5 | $\int e^x\,dx = e^x+C,\quad \int a^x\,dx = \dfrac{a^x}{\ln a}+C$ | Exponentials |
| 6 | $\int \cos x\,dx=\sin x+C,\;\;\int \sin x\,dx=-\cos x+C$ | Basic trig |
| 7 | $\int \sec^2x\,dx=\tan x+C,\;\;\int \csc^2x\,dx=-\cot x+C$ | Trig (secant/cosecant squared) |
| 8 | $\int \sec x\tan x\,dx=\sec x+C,\;\;\int \csc x\cot x\,dx=-\csc x+C$ | Trig products |
| 9 | $\int \tan x\,dx=\ln\lvert\sec x\rvert+C,\;\;\int \cot x\,dx=\ln\lvert\sin x\rvert+C$ | Tangent / cotangent |
| 10 | $\int \sec x\,dx=\ln\lvert\sec x+\tan x\rvert+C,\;\;\int \csc x\,dx=\ln\lvert\csc x-\cot x\rvert+C$ | Secant / cosecant |
| 11 | $\int \dfrac{dx}{\sqrt{1-x^2}}=\sin^{-1}x+C$ | Produces arcsine |
| 12 | $\int \dfrac{dx}{1+x^2}=\tan^{-1}x+C$ | Produces arctan |
| 13 | $\int \dfrac{dx}{\lvert x\rvert\sqrt{x^2-1}}=\sec^{-1}x+C$ | Produces arcsec |
| 14 | $\int f(g(x))g'(x)\,dx=\int f(t)\,dt,\;\;t=g(x)$ | Substitution (chain rule reversed) |
| 15 | $\int \dfrac{g'(x)}{g(x)}\,dx=\ln\lvert g(x)\rvert+C$ | Numerator = derivative of denominator |
| 16 | $\sin^2x=\tfrac{1-\cos2x}{2},\;\cos^2x=\tfrac{1+\cos2x}{2}$ | Reduce even powers of sin/cos before integrating |
| 17 | $\int \dfrac{dx}{x^2-a^2}=\dfrac{1}{2a}\ln\left\lvert\dfrac{x-a}{x+a}\right\rvert+C$ | Quadratic denominator (difference) |
| 18 | $\int \dfrac{dx}{a^2-x^2}=\dfrac{1}{2a}\ln\left\lvert\dfrac{a+x}{a-x}\right\rvert+C$ | Quadratic denominator (difference, reversed) |
| 19 | $\int \dfrac{dx}{x^2+a^2}=\dfrac{1}{a}\tan^{-1}\dfrac{x}{a}+C$ | Quadratic denominator (sum) → arctan |
| 20 | $\int \dfrac{dx}{\sqrt{x^2\pm a^2}}=\ln\left\lvert x+\sqrt{x^2\pm a^2}\right\rvert+C$ | Root of quadratic in denominator |
| 21 | $\int \dfrac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\dfrac{x}{a}+C$ | Root of $a^2-x^2$ |
| 22 | For $\dfrac{px+q}{ax^2+bx+c}$: write $px+q=\lambda(2ax+b)+\mu$ | Linear over quadratic: split into log + standard form |
| 23 | $\int \sqrt{a^2-x^2}\,dx=\tfrac{x}{2}\sqrt{a^2-x^2}+\tfrac{a^2}{2}\sin^{-1}\tfrac{x}{a}+C$ | Integrating a root directly |
| 24 | $\int \sqrt{x^2\pm a^2}\,dx=\tfrac{x}{2}\sqrt{x^2\pm a^2}\pm\tfrac{a^2}{2}\ln\lvert x+\sqrt{x^2\pm a^2}\rvert+C$ | Integrating a root directly |
| 25 | Partial fractions: $\tfrac{1}{(x-a)(x-b)},\;\tfrac{Ax+B}{x^2+bx+c}$ etc. | Rational functions ($\deg P<\deg Q$); else divide first |
| 26 | $\int u\,dv = uv-\int v\,du$ (choose $u$ by ILATE) | Integration by parts (product rule reversed) |
| 27 | $\int e^x[f(x)+f'(x)]\,dx=e^x f(x)+C$ | $e^x$ times (function + its derivative) |
| 28 | $\int_a^b f(x)\,dx=\lim_{n\to\infty}h\sum_{r=1}^{n}f(a+rh),\;h=\tfrac{b-a}{n}$ | Definite integral as a limit of sums; recognise Riemann sums |
| 29 | $\dfrac{d}{dx}\int_a^x f(t)\,dt=f(x)$ | First Fundamental Theorem of Calculus |
| 30 | $\int_a^b f(x)\,dx=F(b)-F(a)$ | Second FTC: evaluate via any antiderivative (no $+C$) |
| 31 | $\int_a^b f(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(t)\,dt$ | Definite integral by substitution: change the limits |
| 32 | $\int_a^b f\,dx=-\int_b^a f\,dx,\quad \int_a^a f=0$ | Reversing/equal limits |
| 33 | $\int_a^b f\,dx=\int_a^c f\,dx+\int_c^b f\,dx$ | Split at a point (piecewise/modulus integrands) |
| 34 | $\int_a^b f(x)\,dx=\int_a^b f(a+b-x)\,dx$ | King's property; reflect the interval |
| 35 | $\int_0^a f(x)\,dx=\int_0^a f(a-x)\,dx$ | King's property special case |
| 36 | $\int_{-a}^{a} f\,dx=2\int_0^a f\,dx$ ($f$ even), $=0$ ($f$ odd) | Symmetric limits + parity |
| 37 | $\int_0^{2a} f\,dx=2\int_0^a f\,dx$ if $f(2a-x)=f(x)$, else $0$ if $f(2a-x)=-f(x)$ | Double-interval symmetry |

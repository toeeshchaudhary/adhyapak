# Differentiation & Applications — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $f'(x) = \lim_{h\to0}\dfrac{f(x+h)-f(x)}{h}$ | Derivative from first principles; definition of slope/rate |
| 2 | $\dfrac{d}{dx}x^n = nx^{n-1}$ | Power rule (any real $n$); $\frac{d}{dx}c=0$ |
| 3 | $(f\pm g)'=f'\pm g',\;(cf)'=cf'$ | Linearity of differentiation |
| 4 | $(fg)' = f'g + fg'$ | Product rule |
| 5 | $\left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}$ | Quotient rule |
| 6 | $\dfrac{dy}{dx} = \dfrac{dy}{du}\cdot\dfrac{du}{dx}$ | Chain rule for composites $f(g(x))$ |
| 7 | $\dfrac{d}{dx}\sin x=\cos x,\;\dfrac{d}{dx}\cos x=-\sin x,\;\dfrac{d}{dx}\tan x=\sec^2 x$ | Standard trig derivatives |
| 8 | $\dfrac{d}{dx}\cot x=-\csc^2 x,\;\dfrac{d}{dx}\sec x=\sec x\tan x,\;\dfrac{d}{dx}\csc x=-\csc x\cot x$ | Reciprocal trig derivatives |
| 9 | $\dfrac{d}{dx}e^x=e^x,\;\dfrac{d}{dx}a^x=a^x\ln a$ | Exponential derivatives |
| 10 | $\dfrac{d}{dx}\ln x=\dfrac1x,\;\dfrac{d}{dx}\log_a x=\dfrac{1}{x\ln a}$ | Logarithmic derivatives |
| 11 | $\dfrac{d}{dx}\sin^{-1}x=\dfrac{1}{\sqrt{1-x^2}},\;\dfrac{d}{dx}\cos^{-1}x=\dfrac{-1}{\sqrt{1-x^2}}$ | Inverse trig derivatives |
| 12 | $\dfrac{d}{dx}\tan^{-1}x=\dfrac{1}{1+x^2},\;\dfrac{d}{dx}\sec^{-1}x=\dfrac{1}{|x|\sqrt{x^2-1}}$ | Inverse trig derivatives |
| 13 | Differentiate both sides, treat $y=y(x)$, chain-rule every $y$-term | Implicit differentiation |
| 14 | $\ln y$ first, then differentiate | Logarithmic differentiation ($x^x$, ugly products) |
| 15 | $\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}$ | Parametric differentiation |
| 16 | $\dfrac{d^2y}{dx^2}=\dfrac{d}{dx}\!\left(\dfrac{dy}{dx}\right)=\dfrac{\frac{d}{dt}(dy/dx)}{dx/dt}$ | Second derivative (incl. parametric) |
| 17 | $\dfrac{dQ}{dt}$; chain two rates via geometry, e.g. $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$ | Rates of change / related rates |
| 18 | Tangent: $y-y_0=f'(x_0)(x-x_0)$; Normal: $y-y_0=-\frac{1}{f'(x_0)}(x-x_0)$ | Tangents & normals to a curve |
| 19 | $\tan\theta=\left|\dfrac{m_1-m_2}{1+m_1m_2}\right|$ | Angle between two curves (tangent slopes) |
| 20 | $f'>0\Rightarrow$ increasing; $f'<0\Rightarrow$ decreasing | Monotonicity via sign chart |
| 21 | Critical points: $f'(x)=0$ or $f'$ undefined | Candidates for local extrema |
| 22 | First derivative test: $+\to-$ max, $-\to+$ min, no change neither | Classify critical points |
| 23 | $f''(c)<0\Rightarrow$ max, $f''(c)>0\Rightarrow$ min, $f''(c)=0\Rightarrow$ test fails | Second derivative test |
| 24 | Compare $f$ at interior critical points **and** endpoints $a,b$ | Absolute extrema on $[a,b]$ |
| 25 | $f''>0$ concave up, $f''<0$ concave down; sign flip $=$ inflection | Concavity & inflection points |
| 26 | $f(a)=f(b)\Rightarrow \exists c\in(a,b):f'(c)=0$ | Rolle's Theorem |
| 27 | $f'(c)=\dfrac{f(b)-f(a)}{b-a}$ for some $c\in(a,b)$ | Lagrange's Mean Value Theorem |
| 28 | $f(x+\Delta x)\approx f(x)+f'(x)\,\Delta x,\;\;\Delta y\approx dy=f'(x)\,\Delta x$ | Linear approximation & differentials |

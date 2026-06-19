# Area Under Curves — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $A=\int_a^b y\,dx=\int_a^b f(x)\,dx$ | Area between $y=f(x)\ge0$, the x-axis, and $x=a,\ x=b$ (vertical strips) |
| 2 | $A=\int_a^b\lvert f(x)\rvert\,dx$ | Area against the x-axis when the curve crosses it; split at roots, mod each piece |
| 3 | $A=\lvert A_1\rvert+A_2=\int_a^c f\,dx-\int_c^b f\,dx$ | Region partly below ($A_1<0$ on $[a,c]$) and partly above the axis |
| 4 | $A=\int_c^d x\,dy=\int_c^d g(y)\,dy$ | Area between $x=g(y)$, the y-axis, and $y=c,\ y=d$ (horizontal strips) |
| 5 | $A=\int_a^b\big(y_{\text{top}}-y_{\text{bottom}}\big)\,dx=\int_a^b\big(f-g\big)\,dx$ | Area between two curves; limits = x-coords of intersections |
| 6 | $A=\int_c^d\big(x_{\text{right}}-x_{\text{left}}\big)\,dy$ | Area between two curves using horizontal strips (sideways parabolas/lines) |
| 7 | $\int\sqrt{a^2-x^2}\,dx=\dfrac{x}{2}\sqrt{a^2-x^2}+\dfrac{a^2}{2}\sin^{-1}\dfrac{x}{a}$ | Standard antiderivative for circle/ellipse area integrals |
| 8 | $A_{\text{circle}}=\pi a^2$ for $x^2+y^2=a^2$ | Full area enclosed by a circle of radius $a$ |
| 9 | $A_{\text{ellipse}}=\pi ab$ for $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ | Full area enclosed by an ellipse (semi-axes $a,b$) |
| 10 | $A=2\int_0^{2a}\!\big(a-\tfrac{y^2}{4a}\big)dy=\dfrac{8a^2}{3}$ | Area of $y^2=4ax$ cut off by its latus rectum $x=a$ |
| 11 | Parabolic segment $=\dfrac{2}{3}\times$ bounding rectangle | Quick check / shortcut for parabola-and-chord regions |
| 12 | $y=x\lvert x\rvert:\ y=x^2\,(x\ge0),\ y=-x^2\,(x<0)$ | Resolve modulus/piecewise curves before integrating, then mod for area |

# Differential Equations — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | Order = order of highest derivative present | Classifying any ODE |
| 2 | Degree = power of highest-order derivative, *after* writing as a polynomial in derivatives; else undefined | Classifying; clear roots/fractions first |
| 3 | $n$-th order ODE $\Rightarrow$ general solution has exactly $n$ arbitrary constants | Counting constants / forming equations |
| 4 | Formation: differentiate the family $n$ times, eliminate the $n$ constants | Family of curves $\to$ its ODE |
| 5 | $\dfrac{dy}{dx}=g(x)\,h(y)\Rightarrow \displaystyle\int\frac{dy}{h(y)}=\int g(x)\,dx + C$ | Variables separable (try this first) |
| 6 | $\dfrac{dy}{dx}=f(ax+by+c)$: put $v=ax+by+c$ | Reducible to separable |
| 7 | $F(\lambda x,\lambda y)=\lambda^n F(x,y)$ defines homogeneous of degree $n$ | Testing homogeneity |
| 8 | Homogeneous $\dfrac{dy}{dx}=g\!\left(\tfrac{y}{x}\right)$: put $y=vx,\ \dfrac{dy}{dx}=v+x\dfrac{dv}{dx}$ | Same-degree top & bottom |
| 9 | After substitution: $\dfrac{dv}{g(v)-v}=\dfrac{dx}{x}$, then $v=\tfrac{y}{x}$ | Solving a homogeneous ODE |
| 10 | Mixed-up case: $\dfrac{dx}{dy}=h\!\left(\tfrac{x}{y}\right)$, put $x=vy$ | $x$ is the messier variable |
| 11 | Linear form: $\dfrac{dy}{dx}+P(x)\,y=Q(x)$ | Recognising linear first-order |
| 12 | Integrating factor $\ \mu = e^{\int P\,dx}$ | Solving any linear first-order ODE |
| 13 | Solution: $y\,e^{\int P\,dx}=\displaystyle\int Q\,e^{\int P\,dx}\,dx + C$ | After finding the I.F. |
| 14 | Linear in $x$: $\dfrac{dx}{dy}+P_1 x=Q_1$, $\ \mu=e^{\int P_1\,dy}$, $\ x\,\mu=\int Q_1\mu\,dy+C$ | Equation nonlinear in $y$ but linear in $x$ |
| 15 | Growth/decay: $\dfrac{dN}{dt}=kN\Rightarrow N=N_0e^{kt}$ | "Rate proportional to amount" |
| 16 | Newton cooling: $\dfrac{dT}{dt}=-k(T-T_s)\Rightarrow T=T_s+(T_0-T_s)e^{-kt}$ | Cooling/heating problems |
| 17 | "Slope of tangent at $(x,y)$ is $m(x,y)$" $\Rightarrow \dfrac{dy}{dx}=m(x,y)$ | Curve-finding / geometric ODEs |

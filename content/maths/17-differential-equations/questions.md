# Differential Equations — Previous-Year Questions

_291 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · hard)

Let $y=y(x)$ be the solution of the differential equation $x \sqrt{1-x^2} d y+\left(y \sqrt{1-x^2}-x \cos ^{-1} x\right) d x=0, x \in(0,1), \lim _{x \rightarrow 1^{-}} y(x)=1$. Then $y\left(\frac{1}{2}\right)$ equals :

A. $$ 3-\frac{\pi}{\sqrt{3}} $$
B. $$ 4-\sqrt{3} \pi $$
C. $$ 4-\frac{2 \pi}{\sqrt{3}} $$
D. $$ 3-\frac{\pi}{2 \sqrt{3}} $$

**Answer:** A

<details><summary>Solution</summary>

$\left(x \sqrt{1-x^2}\right) d y+\left(y \sqrt{1-x^2}-x \cos ^{-1} x\right) d x=0$

$\Rightarrow\left(x \sqrt{1-x^2}\right) \frac{d y}{d x}+\left(y \sqrt{1-x^2}-x \cos ^{-1} x\right)=0$

$$\Rightarrow $$ $\frac{d y}{d x}+\frac{\left(y \sqrt{1-x^2}-x \cos ^{-1} x\right)}{\left(x \sqrt{1-x^2}\right)}=0$

$$\Rightarrow $$ $$ \frac{d y}{d x}+\frac{y}{x}=\frac{\cos ^{-1} x}{\sqrt{1-x^2}} \ldots . $$(i)

Bernoulli's linear ODE of first order : 

$\frac{d y}{d x}+P(x) \cdot y=Q(x)$ having $\boldsymbol{I} \cdot \boldsymbol{F}=\boldsymbol{e}^{\int \boldsymbol{P}(\boldsymbol{x}) \boldsymbol{d} \boldsymbol{x}}$

$$ \begin{array}{|l|l|} \hline \boldsymbol{P}(\boldsymbol{x}) & \boldsymbol{Q}(\boldsymbol{x}) \\ \hline \frac{1}{\boldsymbol{x}} & \frac{\cos ^{-1} \boldsymbol{x}}{\sqrt{1-\boldsymbol{x}^2}} \\ \hline \end{array} $$

$$ \Rightarrow I . F=e^{\int P(x) d x}=e^{\int \frac{d x}{x}}=e^{\ln x}=x \ldots . . (ii)$$

Apply the I.F from equation $(i i)$ in $\mathrm{ODE}(i)$ :

$$ \text { - } x \frac{d y}{d x}+y=\frac{x \cos ^{-1} x}{\sqrt{1-x^2}} \Rightarrow x d y+y d x=\left(\frac{x \cos ^{-1} x}{\sqrt{1-x^2}}\right) d x $$

$$ \Rightarrow d(x y)=\left(\frac{x \cos ^{-1} x}{\sqrt{1-x^2}}\right) d x \Rightarrow \int d(x y)=\int\left(\frac{x \cos ^{-1} x}{\sqrt{1-x^2}}\right) d x \ldots . .(iii) $$

We choose the first and second functions

$$ \begin{aligned} &\begin{array}{|l|l|} \hline \boldsymbol{u} & \boldsymbol{v} \\ \hline \cos ^{-1} \boldsymbol{x} & \frac{\boldsymbol{x}}{\sqrt{1-x^2}} \\ \hline \end{array}\\ &\text { for the integrand in equation }(\boldsymbol{i} \boldsymbol{i} \boldsymbol{i}) \text { to proceed further: } \end{aligned} $$

$\begin{aligned} x y & =\left(\cos ^{-1} x\right) \cdot \int\left(\frac{x}{\sqrt{1-x^2}}\right) d x+\int\left[\left(\frac{1}{\sqrt{1-x^2}}\right) \cdot \int\left(\frac{x}{\sqrt{1-x^2}}\right) d x\right] d x \\ & =-\left(\cos ^{-1} x\right) \cdot \sqrt{1-x^2}-\int\left(\frac{1}{\sqrt{1-x^2}}\right) \cdot\left(\sqrt{1-x^2}\right) d x \\ & =-\left(\cos ^{-1} x\right) \cdot \sqrt{1-x^2}-\int\left(\frac{1}{\sqrt{1-x^2}}\right) \cdot\left(\sqrt{1-x^2}\right) d x \\ & =-\left(\cos ^{-1} x\right) \cdot \sqrt{1-x^2}-\int d x \\ & =-\left(\cos ^{-1} x\right) \cdot \sqrt{1-x^2}-x+C\end{aligned}$

$y(x)=\frac{C}{x}-1-\frac{\left(\cos ^{-1} x\right) \cdot \sqrt{1-x^2}}{x} \ldots .(i v)$ where $C$ is the arbitrary constant

$\lim\limits_{x \rightarrow 1^{-}} y(x)=\lim\limits_{x \rightarrow 1^{-}}\left[\frac{C}{x}-1-\frac{\left(\cos ^{-1} x\right) \cdot \sqrt{1-x^2}}{x}\right]=C-1-\frac{(0) \cdot(0)}{1}=C-1 \ldots \ldots(v)$

We have the boundary condition 

$\lim\limits_{\boldsymbol{x} \rightarrow 1^{-}} \boldsymbol{y}(\boldsymbol{x})=1 \Rightarrow \boldsymbol{C}=2 \ldots . .(\boldsymbol{v} \boldsymbol{i}) \leftarrow$ From equation $(\boldsymbol{v})$

We have solved the ODE to reach a particular solution $(\boldsymbol{C}=2)$ from $(\boldsymbol{i v}) y(x)=\frac{2}{x}-1-\frac{\left(\cos ^{-1} x\right) \cdot \sqrt{1-x^2}}{x} \ldots$. (vii)

Substitute $\boldsymbol{x}=\frac{1}{2}$ in equation (vii) to evaluate $\boldsymbol{y}\left(\frac{1}{2}\right)=4-1-(\boldsymbol{\mathcal { 2 }}) \cdot\left(\frac{\boldsymbol{\pi}}{3}\right) \cdot\left(\frac{\sqrt{3}}{\boldsymbol{\mathcal { 2 }}}\right)$

$=3-\frac{\pi}{\sqrt{3}}$

</details>

---

### Q2. (JEE MAIN 2026 · medium)

Let $f: \mathbf{R} \rightarrow \mathbf{R}$ be such that $f(x y)=f(x) f(y)$, for all $x, y \in \mathbf{R}$ and $f(0) \neq 0$. Let $g:[1, \infty) \rightarrow \mathbf{R}$ be a differentiable function such that

$$ x^2 g(x)=\int_1^x\left(\mathrm{t}^2 f(\mathrm{t})-\operatorname{tg}(\mathrm{t})\right) d t $$

Then $g(2)$ is equal to :

A. $\frac{13}{8}$
B. $\frac{11}{16}$
C. $\frac{15}{32}$
D. $\frac{17}{64}$

**Answer:** C

<details><summary>Solution</summary>

We are given

$$ f(xy)=f(x)f(y)\quad \text{for all }x,y\in \mathbb{R}, $$

and

$$ f(0)\ne 0. $$

Also,

$$ x^2g(x)=\int_1^x \left(t^2f(t)-tg(t)\right)\,dt,\qquad x\ge 1. $$

We have to find $g(2)$.

Step 1: Use the condition on $f$

Given

$$ f(xy)=f(x)f(y) $$

for all real $x,y$.

Now put $x=0$ and any real $y$. Then

$$ f(0\cdot y)=f(0)f(y) $$

that is,

$$ f(0)=f(0)f(y). $$

Since $f(0)\ne 0$, we can divide by $f(0)$:

$$ f(y)=1 \quad \text{for all } y\in \mathbb{R}. $$

So,

$$ f(t)=1 \quad \text{for all } t. $$

Step 2: Substitute into the given integral equation

The equation becomes

$$ x^2g(x)=\int_1^x (t^2-tg(t))\,dt. $$

Step 3: Differentiate both sides

Differentiate with respect to $x$.

Left side:

$$ \frac{d}{dx}[x^2g(x)] = x^2g'(x)+2xg(x). $$

Right side, by the Fundamental Theorem of Calculus:

$$ \frac{d}{dx}\int_1^x (t^2-tg(t))\,dt = x^2-xg(x). $$

Hence,

$$ x^2g'(x)+2xg(x)=x^2-xg(x). $$

So,

$$ x^2g'(x)+3xg(x)=x^2. $$

Divide by $x$ (since $x\ge 1$):

$$ xg'(x)+3g(x)=x. $$

Or,

$$ g'(x)+\frac{3}{x}g(x)=1. $$

Step 4: Solve the differential equation

This is a linear differential equation:

$$ g'(x)+\frac{3}{x}g(x)=1. $$

Its integrating factor is

$$ \mathrm{I.F.}=e^{\int \frac{3}{x}\,dx}=e^{3\ln x}=x^3. $$

Multiply both sides by $x^3$:

$$ x^3g'(x)+3x^2g(x)=x^3. $$

The left side is

$$ \frac{d}{dx}(x^3g(x)). $$

So,

$$ \frac{d}{dx}(x^3g(x))=x^3. $$

Integrate:

$$ x^3g(x)=\frac{x^4}{4}+C. $$

Thus,

$$ g(x)=\frac{x}{4}+\frac{C}{x^3}. $$

Step 5: Find the constant using the original equation

Put $x=1$ in

$$ x^2g(x)=\int_1^x (t^2-tg(t))\,dt. $$

Then

$$ 1^2g(1)=\int_1^1 (t^2-tg(t))\,dt=0. $$

So,

$$ g(1)=0. $$

Now use

$$ g(1)=\frac{1}{4}+C=0. $$

Hence,

$$ C=-\frac{1}{4}. $$

Therefore,

$$ g(x)=\frac{x}{4}-\frac{1}{4x^3}. $$

Step 6: Find $g(2)$

$$ g(2)=\frac{2}{4}-\frac{1}{4(2^3)} =\frac{1}{2}-\frac{1}{32} =\frac{16-1}{32} =\frac{15}{32}. $$

So the correct answer is

$$ \boxed{\frac{15}{32}}. $$

Hence, **Option C**.

</details>

---

### Q3. (JEE MAIN 2026 · hard)

Let $f:[1, \infty) \rightarrow \mathbf{R}$ be a differentiable function defined as $f(x)=\int_1^x f(\mathrm{t}) \mathrm{dt}+(1-x)\left(\log _{\mathrm{e}} x-1\right)+\mathrm{e}$.

Then the value of $f(f(1))$ is :

A. $\left(1+\mathrm{e}^{\mathrm{e}}\right)$
B. $(1+\mathrm{e})$
C. $\left(1+\mathrm{e}+\mathrm{e}^{\mathrm{e}}\right)$
D. $1+2 e$

**Answer:** A

<details><summary>Solution</summary>

Given

$$ f(x)=\int_1^x f(t)\,dt +(1-x)(\ln x-1)+e,\qquad x\in[1,\infty) $$

We have to find $f(f(1))$.

First, put $x=1$ in the given equation:

$$ f(1)=\int_1^1 f(t)\,dt +(1-1)(\ln 1-1)+e $$

Now,

$$ \int_1^1 f(t)\,dt=0,\qquad (1-1)(\ln 1-1)=0 $$

So,

$$ f(1)=e $$

Hence,

$$ f(f(1))=f(e) $$

Now we find $f(x)$.

Differentiate both sides of

$$ f(x)=\int_1^x f(t)\,dt +(1-x)(\ln x-1)+e $$

Using the Fundamental Theorem of Calculus,

$$ \frac{d}{dx}\left(\int_1^x f(t)\,dt\right)=f(x) $$

So,

$$ f'(x)=f(x)+\frac{d}{dx}\big[(1-x)(\ln x-1)\big] $$

Now differentiate the second term carefully:

$$ \frac{d}{dx}\big[(1-x)(\ln x-1)\big] =-(\ln x-1)+(1-x)\cdot \frac{1}{x} $$

Simplifying,

$$ = -\ln x+1+\frac{1-x}{x} $$

$$ = -\ln x+1+\frac{1}{x}-1 $$

$$ = \frac{1}{x}-\ln x $$

Therefore,

$$ f'(x)=f(x)+\frac{1}{x}-\ln x $$

So,

$$ f'(x)-f(x)=\frac{1}{x}-\ln x $$

Now let us check whether

$$ f(x)=\ln x+1 $$

satisfies this equation.

Then

$$ f'(x)=\frac{1}{x} $$

So,

$$ f'(x)-f(x)=\frac{1}{x}-(\ln x+1) $$

This does not match directly. So instead, let us use the original equation to test $f(x)=\ln x+1$.

Right-hand side:

$$ \int_1^x (\ln t+1)\,dt +(1-x)(\ln x-1)+e $$

Now,

$$ \int (\ln t+1)\,dt=t\ln t $$

Therefore,

$$ \int_1^x (\ln t+1)\,dt=x\ln x-1\cdot \ln 1=x\ln x $$

since $\ln 1=0$.

Thus RHS becomes

$$ x\ln x +(1-x)(\ln x-1)+e $$

Expand:

$$ = x\ln x +(1-x)\ln x -(1-x)+e $$

$$ = \ln x -1 +x +e $$

This is not equal to $\ln x+1$, so this trial is not correct.

Now solve the differential equation properly:

$$ f'(x)-f(x)=\frac{1}{x}-\ln x $$

This is a linear differential equation.

Its integrating factor is

$$ I.F.=e^{-x} $$

Multiplying both sides by $e^{-x}$,

$$ e^{-x}f'(x)-e^{-x}f(x)=e^{-x}\left(\frac{1}{x}-\ln x\right) $$

So,

$$ \frac{d}{dx}\left(f(x)e^{-x}\right)=e^{-x}\left(\frac{1}{x}-\ln x\right) $$

This looks difficult, so let us instead use the original functional equation more intelligently.

Write

$$ g(x)=f(x)-(\ln x+1) $$

Then

$$ f(x)=g(x)+\ln x+1 $$

Substitute into the original equation:

$$ g(x)+\ln x+1=\int_1^x \big(g(t)+\ln t+1\big)\,dt +(1-x)(\ln x-1)+e $$

Now,

$$ \int_1^x (\ln t+1)\,dt=x\ln x $$

Hence,

$$ g(x)+\ln x+1=\int_1^x g(t)\,dt +x\ln x +(1-x)(\ln x-1)+e $$

Simplify the terms:

$$ x\ln x +(1-x)(\ln x-1) = x\ln x +(1-x)\ln x -(1-x) $$

$$ = \ln x -1 +x $$

So,

$$ g(x)+\ln x+1=\int_1^x g(t)\,dt +\ln x -1 +x +e $$

Thus,

$$ g(x)+1=\int_1^x g(t)\,dt -1 +x +e $$

This is not simplifying nicely. Let us now directly guess from options.

Since

$$ f(1)=e $$

we need $f(e)$.

Use the original equation at $x=e$:

$$ f(e)=\int_1^e f(t)\,dt +(1-e)(\ln e-1)+e $$

But

$$ \ln e=1 $$

so

$$ (1-e)(\ln e-1)=0 $$

Hence

$$ f(e)=\int_1^e f(t)\,dt +e $$

Now from the given equation,

$$ f'(x)=f(x)+\frac{1}{x}-\ln x $$

Try

$$ f(x)=\ln x+1+Ce^x $$

Then

$$ f'(x)=\frac{1}{x}+Ce^x $$

So,

$$ f'(x)-f(x)=\frac{1}{x}+Ce^x-(\ln x+1+Ce^x) =\frac{1}{x}-\ln x-1 $$

We are short by $-1$. So modify the trial.

Try

$$ f(x)=\ln x + A + Ce^x $$

Then

$$ f'(x)=\frac{1}{x}+Ce^x $$

Hence

$$ f'(x)-f(x)=\frac{1}{x}+Ce^x-(\ln x + A +Ce^x) =\frac{1}{x}-\ln x-A $$

Comparing with

$$ \frac{1}{x}-\ln x $$

we get

$$ A=0 $$

So,

$$ f(x)=\ln x+Ce^x $$

Now use $f(1)=e$:

$$ f(1)=\ln 1+Ce=e $$

$$ 0+Ce=e $$

So,

$$ C=1 $$

Therefore,

$$ f(x)=\ln x+e^x $$

Now,

$$ f(e)=\ln e+e^e=1+e^e $$

Hence,

$$ f(f(1))=1+e^e $$

So the correct answer is:

$$ \boxed{1+e^e} $$

Therefore, Option A is correct.

</details>

---

### Q4. (JEE MAIN 2026 · hard)

Let $y=y(x)$ be the solution of the differential equation :

$$ \frac{d y}{d x}+\left(\frac{6 x^2+\left(3 x^2+2 x^3+4\right) e^{-2 x}}{\left(x^3+2\right)\left(2+e^{-2 x}\right)}\right) y=2+e^{-2 x} $$

$x \in(-1,2)$, satisfying $y(0)=\frac{3}{2}$. If $y(1)=\alpha\left(2+e^{-2}\right)$, then $\alpha$ is equal to :

A. $\frac{13}{8}$
B. $\frac{6}{13}$
C. $\frac{12}{13}$
D. $\frac{13}{12}$

**Answer:** D

<details><summary>Solution</summary>

Given differential equation is

$$ \frac{dy}{dx}+\left(\frac{6x^2+\left(3x^2+2x^3+4\right)e^{-2x}}{(x^3+2)(2+e^{-2x})}\right)y=2+e^{-2x} $$

with initial condition

$$ y(0)=\frac{3}{2}. $$

We have to find $y(1)=\alpha(2+e^{-2})$.

Step 1: Compare with linear differential equation

This is of the form

$$ \frac{dy}{dx}+P(x)y=Q(x), $$

where

$$ P(x)=\frac{6x^2+\left(3x^2+2x^3+4\right)e^{-2x}}{(x^3+2)(2+e^{-2x})}, \qquad Q(x)=2+e^{-2x}. $$

To solve, we find the integrating factor:

$$ \text{I.F.}=e^{\int P(x)\,dx}. $$

Step 2: Simplify $P(x)$

Notice that

$$ \frac{d}{dx}(x^3+2)=3x^2, $$

and

$$ \frac{d}{dx}(2+e^{-2x})=-2e^{-2x}. $$

Now consider

$$ \frac{d}{dx}\left[(x^3+2)(2+e^{-2x})\right]. $$

Using product rule,

$$ = (3x^2)(2+e^{-2x})+(x^3+2)(-2e^{-2x}) $$

$$ = 6x^2+3x^2e^{-2x}-2x^3e^{-2x}-4e^{-2x}. $$

This does not match directly. So let us try another observation.

Write numerator as

$$ 6x^2+\left(3x^2+2x^3+4\right)e^{-2x}. $$

Now check

$$ \frac{d}{dx}\left[(x^3+2)(2+e^{-2x})\right] =6x^2+\left(3x^2-2x^3-4\right)e^{-2x}. $$

Hence if we take

$$ \frac{d}{dx}\left[(x^3+2)(2+e^{-2x})^{-1}\right] $$

it becomes complicated. So instead, let us look for a useful factorization.

Observe that

$$ 6x^2+\left(3x^2+2x^3+4\right)e^{-2x} =3x^2(2+e^{-2x})+(x^3+2)\cdot 2e^{-2x}. $$

Therefore

$$ P(x)=\frac{3x^2(2+e^{-2x})+(x^3+2)\cdot 2e^{-2x}}{(x^3+2)(2+e^{-2x})} $$

$$ =\frac{3x^2}{x^3+2}+\frac{2e^{-2x}}{2+e^{-2x}}. $$

So,

$$ P(x)=\frac{3x^2}{x^3+2}+\frac{2e^{-2x}}{2+e^{-2x}}. $$

Step 3: Find integrating factor

Now

$$ \int P(x)\,dx=\int \frac{3x^2}{x^3+2}\,dx+\int \frac{2e^{-2x}}{2+e^{-2x}}\,dx. $$

For the first integral:

Let $u=x^3+2$, then $du=3x^2dx$.

So,

$$ \int \frac{3x^2}{x^3+2}\,dx=\ln(x^3+2). $$

For the second integral, note that

$$ \frac{d}{dx}(2+e^{-2x})=-2e^{-2x}. $$

Hence

$$ \int \frac{2e^{-2x}}{2+e^{-2x}}\,dx =-\ln(2+e^{-2x}). $$

Therefore,

$$ \int P(x)\,dx=\ln(x^3+2)-\ln(2+e^{-2x}) =\ln\left(\frac{x^3+2}{2+e^{-2x}}\right). $$

So the integrating factor is

$$ \text{I.F.}=e^{\int P(x)\,dx} =\frac{x^3+2}{2+e^{-2x}}. $$

Step 4: Multiply the equation by the integrating factor

Multiplying throughout by

$$ \frac{x^3+2}{2+e^{-2x}}, $$

we get

$$ \frac{x^3+2}{2+e^{-2x}}\frac{dy}{dx} +\frac{x^3+2}{2+e^{-2x}}P(x)y =(x^3+2). $$

So the left side becomes

$$ \frac{d}{dx}\left[y\cdot \frac{x^3+2}{2+e^{-2x}}\right]. $$

Hence

$$ \frac{d}{dx}\left[y\cdot \frac{x^3+2}{2+e^{-2x}}\right]=x^3+2. $$

Integrating both sides,

$$ y\cdot \frac{x^3+2}{2+e^{-2x}} =\int (x^3+2)\,dx =\frac{x^4}{4}+2x+C. $$

Thus,

$$ y=\frac{2+e^{-2x}}{x^3+2}\left(\frac{x^4}{4}+2x+C\right). $$

Step 5: Use initial condition

Given

$$ y(0)=\frac{3}{2}. $$

Substitute $x=0$:

$$ \frac{3}{2} =\frac{2+e^{0}}{0^3+2}\left(0+0+C\right) =\frac{3}{2}C. $$

So,

$$ C=1. $$

Hence solution is

$$ y=\frac{2+e^{-2x}}{x^3+2}\left(\frac{x^4}{4}+2x+1\right). $$

Step 6: Find $y(1)$

Substitute $x=1$:

$$ y(1)=\frac{2+e^{-2}}{1^3+2}\left(\frac{1}{4}+2+1\right). $$

$$ y(1)=\frac{2+e^{-2}}{3}\left(\frac{1}{4}+3\right) =\frac{2+e^{-2}}{3}\cdot \frac{13}{4} $$

$$ y(1)=\frac{13}{12}(2+e^{-2}). $$

Given that

$$ y(1)=\alpha(2+e^{-2}), $$

so

$$ \alpha=\frac{13}{12}. $$

Final Answer

$$ \boxed{\frac{13}{12}} $$

So, the correct option is **D**.

</details>

---

### Q5. (JEE MAIN 2026 · medium)

Let $y=y(x)$ be the solution of the differential equation $\frac{d y}{d x}=\left(1+x+x^2\right)\left(1-y+y^2\right), y(0)=\frac{1}{2}$. Then $(2 y(1)-1)$ is equal to

A. $\sqrt{3} \tan \left(\frac{11 \sqrt{3}}{6}\right)$
B. $\frac{\sqrt{3}}{2} \tan \left(\frac{11 \sqrt{3}}{12}\right)$
C. $\sqrt{3} \tan \left(\frac{11 \sqrt{3}}{12}\right)$
D. $^{\frac{\sqrt{3}}{2}} \tan \left(\frac{11 \sqrt{3}}{6}\right)$

**Answer:** C

<details><summary>Solution</summary>

Given

$$ \frac{dy}{dx}=(1+x+x^2)(1-y+y^2), \qquad y(0)=\frac12 $$

We will solve it by the method of separation of variables.

Since

$$ \frac{dy}{1-y+y^2}=(1+x+x^2)\,dx $$

Now simplify the denominator on the left:

$$ 1-y+y^2=y^2-y+1=\left(y-\frac12\right)^2+\frac34 $$

So,

$$ \int \frac{dy}{\left(y-\frac12\right)^2+\left(\frac{\sqrt3}{2}\right)^2} = \int (1+x+x^2)\,dx $$

Using the standard result

$$ \int \frac{du}{u^2+a^2}=\frac1a \tan^{-1}\left(\frac{u}{a}\right) $$

we get

$$ \frac{2}{\sqrt3}\tan^{-1}\left(\frac{2y-1}{\sqrt3}\right) = x+\frac{x^2}{2}+\frac{x^3}{3}+C $$

Now use the initial condition $y(0)=\frac12$.

Then

$$ 2y-1=0 $$

so

$$ \frac{2}{\sqrt3}\tan^{-1}(0)=C \Rightarrow C=0 $$

Hence,

$$ \frac{2}{\sqrt3}\tan^{-1}\left(\frac{2y-1}{\sqrt3}\right) = x+\frac{x^2}{2}+\frac{x^3}{3} $$

At $x=1$,

$$ x+\frac{x^2}{2}+\frac{x^3}{3} = 1+\frac12+\frac13 = \frac{11}{6} $$

Therefore,

$$ \frac{2}{\sqrt3}\tan^{-1}\left(\frac{2y(1)-1}{\sqrt3}\right)=\frac{11}{6} $$

So

$$ \tan^{-1}\left(\frac{2y(1)-1}{\sqrt3}\right)=\frac{11\sqrt3}{12} $$

Taking tangent on both sides,

$$ \frac{2y(1)-1}{\sqrt3}=\tan\left(\frac{11\sqrt3}{12}\right) $$

Hence,

$$ 2y(1)-1=\sqrt3 \tan\left(\frac{11\sqrt3}{12}\right) $$

So the correct answer is

$$ \boxed{\sqrt3 \tan\left(\frac{11\sqrt3}{12}\right)} $$

Therefore, the correct option is $\boxed{\text{C}}$.

</details>

---

### Q6. (JEE MAIN 2026 · medium)

Let $x = x(y)$ be the solution of the differential equation $2y^2 \frac{dx}{dy} - 2xy + x^2 = 0$, $y > 1$, $x(e) = e$.

Then $x(e^2)$ is equal to:

A. $\frac{3}{2} e^2$
B. $\frac{2}{3} e^2$
C. $e^2$
D. $2e^2$

**Answer:** B

<details><summary>Solution</summary>

$$2y(ydx-xdy)+x^2dy=0$$

$$\Rightarrow -2yx^2\,d\left(\frac{y}{x}\right)+x^2dy=0$$

$$\Rightarrow -2y\,d\left(\frac{y}{x}\right)+dy=0$$

$$\Rightarrow -2d\left(\frac{y}{x}\right)+\frac{1}{y}dy=0$$

$$\Rightarrow -\frac{2y}{x}+\log_e y=C$$

Given $x(e)=e$

$$\Rightarrow C=-1$$

$$\therefore -\frac{2y}{x}+\log_e y=-1$$

$$\Rightarrow \frac{2y}{x}-\log_e y=1$$

Put $y=e^2$, we get

$$\Rightarrow \frac{2e^2}{x}-2=1 \rightarrow \frac{2e^2}{x}=3 \rightarrow x=\frac{2e^2}{3}$$

$$\Rightarrow x(e^2)=\frac{2e^2}{3}$$

</details>

---

### Q7. (JEE MAIN 2026 · medium)

If the curve $y = f(x)$ passes through the point $(1, e)$ and satisfies the differential equation $dy = y(2 + \\log_e x) dx$, $x > 0$, then $f(e)$ is equal to :

A. $e^e$
B. $e^{e^2}$
C. $e^{2e}$
D. $e^{2e}$

**Answer:** C

<details><summary>Solution</summary>

$$\frac{dy}{dx} = y(2+\ln x)$$

To solve this, first separate the variables by dividing both sides by $y$:

$$\int\limits{} \frac{dy}{y} = \int\limits{} (2+\ln x)\,dx$$

Now integrate both sides. The left side gives $\ln y$. For the right side, integrate term by term:

$$\ln y = 2x + x\ln x - x + C$$

Combine like terms $2x-x=x$:

$$\ln y = x + x\ln x + C$$

Since it passes through $(1,e)$, put $x=1$ and $y=e$ in the equation. Then $\ln y=\ln e=1$ and $\ln 1=0$:

$$1 = 1 + 0 + C \rightarrow C = 0$$

So the required relation becomes:

$$\ln y = x + x\ln x$$

Taking antilog (exponential) on both sides:

$$f(x)=y=e^{x+x\ln x}$$

Now substitute $x=e$. Also, $\ln e=1$:

$$\Rightarrow f(e)=e^{e+e}=e^{2e}$$

</details>

---

### Q8. (JEE MAIN 2026 · easy)

Let $y = y(x)$ be the solution curve of the differential equation

 $(1 + 	\sin x)\dfrac{dy}{dx} + (y + 1)\cos x = 0,\ y(0) = 0.$ If the curve $y = y(x)$ passes through the point $\left( \alpha , \dfrac{-1}{2} \right)$,

 then a value of $\alpha$ is:

A. $\dfrac{\pi}{6}$
B. $\dfrac{\pi}{4}$
C. $\dfrac{\pi}{3}$
D. $\dfrac{\pi}{2}$

**Answer:** D

<details><summary>Solution</summary>

$$\int \frac{dy}{y+1}=-\int \frac{\cos x}{1+\sin x}\,dx$$

On the left side, $\int \frac{dy}{y+1}=\ln (y+1)$.

On the right side, take $1+\sin x$ as substitution: let $u=1+\sin x$, then $du=\cos x\,dx$. So, $$-\int \frac{\cos x}{1+\sin x}\,dx=-\int \frac{du}{u}=-\ln(1+\sin x).$$

So we get $$\Rightarrow \ln (y+1)=-\ln (1+\sin x)+C$$

Now use the initial condition $y(0)=0$. Put $x=0$ and $y=0$ in the equation:

$$\therefore y(0)=0 \rightarrow \ln(0+1)=-\ln(1+\sin 0)+C$$

That is $$0=-\ln(1)+C \Rightarrow C=0.$$

So $$\Rightarrow \ln (y+1)=-\ln (1+\sin x)$$

Taking antilog on both sides, $$\Rightarrow y+1=\frac{1}{1+\sin x}$$

Given that the curve passes through $$\left(\alpha,-\frac{1}{2}\right)$$, substitute $y=-\frac{1}{2}$ and $x=\alpha$:

$$-\frac{1}{2}+1=\frac{1}{1+\sin \alpha}$$

So $$\frac{1}{2}=\frac{1}{1+\sin \alpha} \Rightarrow 1+\sin \alpha=2 \Rightarrow \sin \alpha=1$$

Now $\sin \alpha=1$ gives $$\Rightarrow \alpha=\frac{\pi}{2} \text{ (as per options)}$$

</details>

---

### Q9. (JEE MAIN 2026 · medium)

Let $y = y(x)$ be the solution of the differential equation $x \frac{dy}{dx} - y = x^2 \cot x$, $x \in (0, \pi)$. If $y\left(\frac{\pi}{2}\right) = \frac{\pi}{2}$, then

$6y\left(\frac{\pi}{6}\right) - 8y\left(\frac{\pi}{4}\right)$ is equal to :

A. $-3\pi$
B. $3\pi$
C. $-\pi$
D. $\pi$

**Answer:** C

<details><summary>Solution</summary>

The given equation is:

$$ x \frac{d y}{d x}-y=x^2 \cot x $$

To get it into the standard form $\frac{d y}{d x}+P(x) y=Q(x)$, we divide the entire equation by $x$ :

$$ \frac{d y}{d x}-\frac{1}{x} y=x \cot x $$

Here, $P(x)=-\frac{1}{x}$ and $Q(x)=x \cot x$.

Finding the Integrating Factor (I.F.)

The integrating factor is calculated as:

$$ \text { I.F. }=e^{\int P(x) d x}=e^{\int-\frac{1}{x} d x}=e^{-\ln x}=e^{\ln \left(x^{-1}\right)}=\frac{1}{x} $$

The solution to the differential equation is:

$$ \begin{gathered} y \cdot(I . F .)=\int Q(x) \cdot(I . F .) d x \\ \frac{y}{x}=\int(x \cot x) \cdot \frac{1}{x} d x \\ \frac{y}{x}=\int \cot x d x \\ \frac{y}{x}=\ln (\sin x)+C \\ y=x \ln (\sin x)+C x \end{gathered} $$

Applying the Initial Condition

We are given $y\left(\frac{\pi}{2}\right)=\frac{\pi}{2}$. Plugging these values in:

$$ \frac{\pi}{2}=\frac{\pi}{2} \ln \left(\sin \frac{\pi}{2}\right)+C\left(\frac{\pi}{2}\right) $$

So, the particular solution is $y=x \ln (\sin x)+x$.

We need to find the value of $6 y\left(\frac{\pi}{6}\right)-8 y\left(\frac{\pi}{4}\right)$.

- Calculate $y\left(\frac{\pi}{6}\right)$ :

$$ y\left(\frac{\pi}{6}\right)=\frac{\pi}{6} \ln \left(\sin \frac{\pi}{6}\right)+\frac{\pi}{6}=\frac{\pi}{6} \ln \left(\frac{1}{2}\right)+\frac{\pi}{6}=\frac{\pi}{6}(1-\ln 2) $$

- Calculate $y\left(\frac{\pi}{4}\right)$ :

$$ y\left(\frac{\pi}{4}\right)=\frac{\pi}{4} \ln \left(\sin \frac{\pi}{4}\right)+\frac{\pi}{4}=\frac{\pi}{4} \ln \left(\frac{1}{\sqrt{2}}\right)+\frac{\pi}{4}=\frac{\pi}{4} \ln \left(2^{-1 / 2}\right)+\frac{\pi}{4}=\frac{\pi}{4}\left(1-\frac{1}{2} \ln 2\right) $$

- Calculate $y\left(\frac{\pi}{4}\right)$ :

$$ y\left(\frac{\pi}{4}\right)=\frac{\pi}{4} \ln \left(\sin \frac{\pi}{4}\right)+\frac{\pi}{4}=\frac{\pi}{4} \ln \left(\frac{1}{\sqrt{2}}\right)+\frac{\pi}{4}=\frac{\pi}{4} \ln \left(2^{-1 / 2}\right)+\frac{\pi}{4}=\frac{\pi}{4}\left(1-\frac{1}{2} \ln 2\right) $$

Now, substitute these into the expression:

$$ \begin{aligned} 6 y\left(\frac{\pi}{6}\right)-8 y\left(\frac{\pi}{4}\right) & =6\left[\frac{\pi}{6}(1-\ln 2)\right]-8\left[\frac{\pi}{4}\left(1-\frac{1}{2} \ln 2\right)\right]=\pi(1-\ln 2)-2 \pi\left(1-\frac{1}{2} \ln 2\right) \\ = & \pi-\pi \ln 2-2 \pi+\pi \ln 2=-\pi \end{aligned} $$

</details>

---

### Q10. (JEE MAIN 2026 · medium)

Let $y=y(x)$ be the solution of the differential equation

$$ x \frac{d y}{d x}-\sin 2 y=x^3\left(2-x^3\right) \cos ^2 y, x \neq 0 . $$

If $y(2)=0$, then $\tan (y(1))$ is equal to

A. $-\frac{7}{4}$
B. $-\frac{3}{4}$
C. $\frac{3}{4}$
D. $\frac{7}{4}$

**Answer:** D

<details><summary>Solution</summary>

Given equation is :

$$ x \frac{d y}{d x}-\sin 2 y=x^3\left(2-x^3\right) \cos ^2 y, \quad x \neq 0 $$

Divide by $x \cos ^2 y$

$$ \sec ^2 y \frac{d y}{d x}-\frac{\sin 2 y}{x \cos ^2 y}=x^2\left(2-x^3\right) $$

$$ \sec ^2 y \frac{d y}{d x}-\frac{2 \tan y}{x}=2 x^2-x^5 $$

Substitute $\tan y=t$ and differentiate w.r.t $x$

$$ \sec ^2 y \frac{d y}{d x}=\frac{d t}{d x} $$

Equation (1) becomes linear differential equation.

$\frac{d t}{d x}-\frac{2}{x} t=2 x^2-x^5$

Integrating factor $I F=e^{\int\left(-\frac{2}{x}\right) d x}=e^{-2 \ln x}=e^{\ln \left(\frac{1}{x^2}\right)}=\frac{1}{x^2}$

Solution of linear differential equation :

$$ t \cdot I F=\int(I F)\left(2 x^2-x^5\right) d x $$

$$\Rightarrow $$ $t \cdot \frac{1}{x^2}=\int \frac{1}{x^2}\left(2 x^2-x^5\right) d x$

$$\Rightarrow $$ $$ \frac{t}{x^2}=\int\left(2-x^3\right) d x=2 x-\frac{x^4}{4}+C $$

put value of $t=\tan y$

$$ \frac{\tan y}{x^2}=2 x-\frac{x^4}{4}+C $$

using condition $y(2)=0$ to find $C$.

$$ \frac{\tan (0)}{2^2}=2 \times 2-\frac{2^4}{4}+C \Longrightarrow C=0 $$

So, solution of differential equation is

$$ \tan y=2 x^3-\frac{x^6}{4} $$

to calculate $\tan (y(1))$, put $x=1$ in the solution.

$$ \tan (y(1))=2(1)^3-\frac{(1)^6}{4} $$

$=2-\frac{1}{4}=\frac{7}{4}$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Let $y=y(x)$ be the solution of the differential equation $x^4 \mathrm{~d} y+\left(4 x^3 y+2 \sin x\right) \mathrm{d} x=0, x>0, y\left(\frac{\pi}{2}\right)=0$.

Then $\pi^4 y\left(\frac{\pi}{3}\right)$ is equal to :

A. 92
B. 72
C. 64
D. 81

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & x^4 d y+\left(4 x^3 y+2 \sin x\right) d x=0 \\ & \frac{d y}{d x}+\frac{4 x^3}{x^4} y=\frac{-2 \sin x}{x^4} \\ & \frac{d y}{d x}+\frac{4}{x} y=\frac{-2 \sin x}{x^4} \\ & \text { IF }=e^{\int \frac{4}{x} d x=e^{\ln x^4}=x^4} \\ & x^4 \frac{d y}{d x}+4 x^3 y=-2 \sin x \\ & \frac{d}{d x}\left(x^4 y\right)=-2 \sin x \\ & \Rightarrow x^4 y=2 \cos x+c \\ & y\left(\frac{\pi}{2}\right)=0 \\ & \Rightarrow c=0 \\ & \therefore x^4 y=\cos x \\ & \Rightarrow y=\frac{2 \cos x}{x^4} \end{aligned} $$

$$ \begin{aligned} & y\left(\frac{\pi}{3}\right)=\frac{2 \cos \left(\frac{\pi}{3}\right)}{\left(\frac{\pi}{3}\right)^4}=\frac{1}{\left(\frac{\pi}{3}\right)^4}=\frac{81}{\pi^4} \\ & \pi^4 y\left(\frac{\pi}{3}\right)=81 \end{aligned} $$

</details>

---

### Q12. (JEE MAIN 2026 · hard)

If $y=y(x)$ satisfies the differential equation $16(\sqrt{x+9 \sqrt{x}})(4+\sqrt{9+\sqrt{x}}) \cos y \mathrm{~d} y=(1+2 \sin y) \mathrm{d} x, x>0$ and $y(256)=\frac{\pi}{2}, y(49)=\alpha$, then $2 \sin \alpha$ is equal to :

A. $2 \sqrt{2}-1$
B. $\sqrt{2}-1$
C. $2(\sqrt{2}-1)$
D. $3(\sqrt{2}-1)$

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} & \int \frac{\cos y}{1+2 \sin y} d y=\int \frac{1}{16(\sqrt{x+9 \sqrt{x}})(4+\sqrt{9+\sqrt{x}})} d x \\ & \Rightarrow \frac{1}{2} \int \frac{2 \cos y}{1+2 \sin y} d y=\int \frac{1}{4 t} d t \end{aligned}\\ &\text { Put } 4+\sqrt{9+\sqrt{x}}=t\\ &\begin{aligned} & \Rightarrow \frac{1}{2 \sqrt{9+\sqrt{x}}} \cdot \frac{1}{2 \sqrt{x}} d x=d t \Rightarrow \frac{1}{4 \sqrt{x+9 \sqrt{x}}} d x=d t \\ & \Rightarrow \frac{1}{2} \log |1+2 \sin y|=\frac{1}{4} \log |t|+\log c \Rightarrow \sqrt{1+2 \sin y}=c t^{1 / 4} \Rightarrow \frac{1}{4} \log |t|+\log c \\ & \Rightarrow \sqrt{1+2 \sin y}=c t^{1 / 4} \Rightarrow \sqrt{1+2 \sin y}=c(4+\sqrt{9+\sqrt{x}})^{1 / 4} \\ & \left(256, \frac{\pi}{2}\right) \Rightarrow \sqrt{3}=c(\sqrt{3}) \Rightarrow c=1 \\ & (49, \alpha) \Rightarrow \sqrt{1+2 \sin \alpha}=(1) 8^{1 / 4} \\ & \Rightarrow 1+2 \sin \alpha=2 \sqrt{2} \Rightarrow 2 \sin \alpha=2 \sqrt{2}-1 \end{aligned} \end{aligned} $$

</details>

---

### Q13. (JEE MAIN 2026 · medium)

Let the solution curve of the differential equation $x d y-y d x=\sqrt{x^2+y^2} d x, x>0$, $y(1)=0$, be $y=y(x)$. Then $y(3)$ is equal to

A. 6
B. 4
C. 1
D. 2

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & x d y-y d x=\sqrt{x^2+y^2} d x \\ & \frac{x d y-y d x}{x^2}=\frac{\sqrt{x^2+y^2}}{x^2} d x \end{aligned} $$

$$ \begin{aligned} & \int \frac{d(y / x)}{\sqrt{1+(y / x)^2}}=\int \frac{1}{x} d x \\ & \log \left(\frac{y}{x}+\sqrt{1+\left(\frac{y}{x}\right)^2}\right)=\log x+\log C \\ & y+\sqrt{x^2+y^2}=x^2 \\ & y-\sqrt{x^2+y^2}=-1 \\ & 2 y=x^2-1 \\ & y(3)=4 \end{aligned} $$

</details>

---

### Q14. (JEE MAIN 2026 · medium)

Let $y = y(x)$ be the solution of the differential equation $\sec x \dfrac{dy}{dx} - 2y = 2 + 3 \sin x$, $x \in \left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$,

$y(0) = -\dfrac{7}{4}$. Then $y\left(\dfrac{\pi}{6}\right)$ is equal to :

A. $-\dfrac{5}{2}$
B. $-3\sqrt{2} - 7$
C. $-\dfrac{5}{4}$
D. $-3\sqrt{3} - 7$

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & \frac{d y}{d x}-2 \cos x \cdot y=\cos x(2+3 \sin x) \\ & I \cdot F=e^{-2 \sin x} \\ & G \cdot S y \cdot e^{-2 \sin x}=\int e^{-2 \sin x} \cos x(2+3 \sin x) d x \\ & \text { Put } \begin{array}{l} \sin x=t \\ \cos x \cdot d x=d t \end{array} \end{aligned} $$

$$ y=e^{-2 \sin x}\left(\frac{2+3 \sin x}{-2}-\frac{3}{4}\right)+c $$

When $x=0, c=0$

When $x=\frac{\pi}{6}, y=-\frac{5}{2}$

</details>

---

### Q15. (JEE MAIN 2026 · medium)

Let $y=y(x)$ be the solution curve of the differential equation $\left(1+x^2\right) \mathrm{d} y+\left(y-\tan ^{-1} x\right) d x=0, y(0)=1$. Then the value of $y(1)$ is :

A. $\frac{4}{\mathrm{e}^{\pi / 4}}-\frac{\pi}{2}-1$
B. $\frac{2}{e^{\pi / 4}}+\frac{\pi}{4}-1$
C. $\frac{4}{e^{\pi / 4}}+\frac{\pi}{2}-1$
D. $\frac{2}{e^{\pi / 4}}-\frac{\pi}{4}-1$

**Answer:** B

<details><summary>Solution</summary>

Given  

$ (1+x^2)\,dy+(y-\tan^{-1}x)\,dx=0,\qquad y(0)=1, $

divide by $dx$:

$ (1+x^2)\frac{dy}{dx}+y-\tan^{-1}x=0 $

$ \frac{dy}{dx}+\frac{1}{1+x^2}y=\frac{\tan^{-1}x}{1+x^2}. $

This is linear. Integrating factor:

$ \mu(x)=\exp\!\left(\int \frac{1}{1+x^2}\,dx\right)=e^{\tan^{-1}x}. $

So

$ \frac{d}{dx}\left( y e^{\tan^{-1}x}\right)=e^{\tan^{-1}x}\cdot \frac{\tan^{-1}x}{1+x^2}. $

Let $t=\tan^{-1}x$, then $dt=\frac{dx}{1+x^2}$. Hence

$ y e^t=\int t e^t\,dt + C = e^t(t-1)+C. $

Therefore

$ y=t-1+Ce^{-t}=\tan^{-1}x-1+Ce^{-\tan^{-1}x}. $

Use $y(0)=1$ and $\tan^{-1}0=0$:

$ 1=0-1+C \implies C=2. $

So

$ y(1)=\frac{\pi}{4}-1+2e^{-\pi/4}=\frac{2}{e^{\pi/4}}+\frac{\pi}{4}-1. $

**Correct option: B.**

</details>

---

### Q16. (JEE MAIN 2026 · medium)

Let $y=y(x)$ be the solution of the differential equation $\left(x^2-x \sqrt{x^2-1}\right) d y+\left(y\left(x-\sqrt{x^2-1}\right)-x\right) d x=0, x \geq 1$. If $y(1)=1$, then the greatest integer less than $y(\sqrt{5})$ is $\_\_\_\_$ .


**Answer:** 3

<details><summary>Solution</summary>

First write the given differential equation in the standard linear form.

$$\frac{dy}{dx}+\frac{y}{x}=\frac{1}{x-\sqrt{x^2-1}}$$

Now simplify the right side by rationalising:

$$\frac{1}{x-\sqrt{x^2-1}}=\frac{x+\sqrt{x^2-1}}{(x-\sqrt{x^2-1})(x+\sqrt{x^2-1})}=\frac{x+\sqrt{x^2-1}}{x^2-(x^2-1)}=x+\sqrt{x^2-1}$$

So the equation becomes:

$$\frac{dy}{dx}+\frac{y}{x}=x+\sqrt{x^2-1}$$

This is a linear differential equation with integrating factor (I.F.):

I.f $= e^{\ln x}=x$

Multiply the whole equation by $x$:

$$y.x=\int \left(x+\sqrt{x^2-1}\right)x\,dx$$

Now integrate term by term:

$$=\frac{x^2}{2}+\frac{\left(x^2-1\right)^{3/2}}{3}+C$$

Use the initial condition $y(1)=1$ to find $C$.

Given $y(1)=1$

Substitute $x=1$ in the expression for $yx$:

$$1=\frac{1}{2}+C \rightarrow C=\frac{1}{2}$$

So,

$$yx=\frac{x^2}{2}+\frac{(x^2-1)^{3/2}}{3}+\frac{1}{2}$$

Divide by $x$:

$$y=\frac{x}{2}+\frac{(x^2-1)^{3/2}}{3x}+\frac{1}{2x}$$

Now put $x=\sqrt{5}$:

$$\left[y\left(\sqrt{5}\right)\right]=\left[\frac{\sqrt{5}}{2}+\frac{8}{3}+\frac{1}{2\sqrt{5}}\right]=3$$

</details>

---

### Q17. (JEE MAIN 2026 · hard)

Let $y=y(x)$ be the solution of the differential equation $(\tan x)^{1 / 2} \mathrm{~d} y=\left(\sec ^3 x-(\tan x)^{3 / 2} y\right) \mathrm{d} x, 0 $\_\_\_\_$ .


**Answer:** 48

<details><summary>Solution</summary>

$$\frac{dy}{dx} + y\tan x = \frac{\sec^3 x}{\sqrt{\tan x}}$$

$$\mathrm{IF} = e^{\int \tan x\, dx} = \sec x$$

$$y\sec x = \int \frac{\sec^4 x}{\sqrt{\tan x}}\, dx$$

$$y\sec x = \int \frac{(1+\tan^2 x)}{\sqrt{\tan x}}\sec^2 x\, dx$$

$$\tan x = t$$

$$y\sec x = 2\sqrt{\tan x} + \frac{2}{5}(\tan x)^{5/2} + c$$

$$y\left(\frac{\pi}{4}\right) = \frac{6\sqrt{2}}{5}$$

$$\frac{6\sqrt{2}}{5} \times \sqrt{2} = 2 + \frac{2}{5} + c \rightarrow \frac{12}{5} = \frac{12}{5} + c$$

$$\rightarrow c = 0$$

$$y\left(\frac{\pi}{3}\right) = \frac{8}{5} \cdot 3^{1/4} \rightarrow \alpha = 2 \times 3^{1/4}$$

$$\therefore \alpha^4 = 48$$

</details>

---

### Q18. (JEE MAIN 2026 · medium)

Let $y=y(x)$ be the solution of the differential equation $x \sin \left(\frac{y}{x}\right) d y=\left(y \sin \left(\frac{y}{x}\right)-x\right) d x, y(1)=\frac{\pi}{2}$ and let $\alpha=\cos \left(\frac{y\left(e^{12}\right)}{e^{12}}\right)$. Then the number of integral value of $p$, for which the equation $x^2+y^2-2 p x+2 p y+\alpha+2=0$ represents a circle of radius $r \leq 6$, is $\_\_\_\_$ .


**Answer:** 11

<details><summary>Solution</summary>

We are given the differential equation  

$ x \sin\left(\frac{y}{x}\right) dy = \left(y \sin\left(\frac{y}{x}\right) - x\right) dx $

with initial condition $ y(1) = \frac{\pi}{2} $.

Step 1: Express the differential equation in standard form

$ x \sin\left(\frac{y}{x}\right) \frac{dy}{dx} = y \sin\left(\frac{y}{x}\right) - x $

$ \Rightarrow \frac{dy}{dx} = \frac{y \sin\left(\frac{y}{x}\right) - x}{x \sin\left(\frac{y}{x}\right)} $

$ \Rightarrow \frac{dy}{dx} = \frac{y}{x} - \frac{1}{\sin\left(\frac{y}{x}\right)} $

Step 2: Substitution $ y = vx $

Let $ y = vx $, where $v$ is a function of $x$.

Then  

$ \frac{dy}{dx} = v + x \frac{dv}{dx} $

Substitute in the differential equation:

$ v + x \frac{dv}{dx} = v - \frac{1}{\sin v} $

Simplify:

$ x \frac{dv}{dx} = -\frac{1}{\sin v} $

$ \Rightarrow \sin v\, dv = -\frac{dx}{x} $

Step 3: Integrate both sides

$ \int \sin v\, dv = -\int \frac{dx}{x} $

$ - \cos v = - \ln|x| + C $

$ \Rightarrow \cos v = \ln|x| + C $

Now recall $ v = \frac{y}{x} $, so:

$ \boxed{\cos\left(\frac{y}{x}\right) = \ln|x| + C} $

Step 4: Apply the initial condition $ y(1) = \frac{\pi}{2} $

$ x = 1, \, y = \frac{\pi}{2} \Rightarrow \frac{y}{x} = \frac{\pi}{2} $

$ \cos\left(\frac{\pi}{2}\right) = 0 = \ln 1 + C \Rightarrow C = 0 $

So the particular solution is:

$ \boxed{\cos\left(\frac{y}{x}\right) = \ln x} $

Step 5: Find $ \alpha $

We are told that 

$ \alpha = \cos\left( \frac{y(e^{12})}{e^{12}} \right) $

From the equation above:

$ \cos\left(\frac{y}{x}\right) = \ln x $

Thus at $ x = e^{12} $:

$ \alpha = \ln(e^{12}) = 12 $

$ \boxed{\alpha = 12} $

Step 6: Equation of circle

Given:

$ x^2 + y^2 - 2px + 2py + \alpha + 2 = 0 $

Substitute $ \alpha = 12 $:

$ x^2 + y^2 - 2px + 2py + 14 = 0 $

Step 7: Write in standard form of circle

We know:

$ x^2 + y^2 - 2gx - 2fy + c = 0 $

represents a circle with center $ (g, f) $ and radius $ r = \sqrt{g^2 + f^2 - c} $.

Compare with the given equation:

$ x^2 + y^2 - 2px + 2py + 14 = 0 $

We can write $ +2py = -2f y \Rightarrow f = -p $.  

Hence:

$ g = p, \quad f = -p, \quad c = 14 $

Radius:

$ r = \sqrt{g^2 + f^2 - c} = \sqrt{p^2 + (-p)^2 - 14} = \sqrt{2p^2 - 14} $

Step 8: Condition for $ r \leq 6 $

$ \sqrt{2p^2 - 14} \leq 6 $

$ \Rightarrow 2p^2 - 14 \leq 36 $

$ \Rightarrow 2p^2 \leq 50 $

$ \Rightarrow p^2 \leq 25 $

$ \Rightarrow -5 \leq p \leq 5 $

Step 9: Count the integral values

Integral values of $ p $ are:

$ -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5 $

Hence, total number of integral values $ = 11 $.

$ \boxed{11} $

</details>

---

### Q19. (JEE MAIN 2026 · hard)

Let $f$ be a twice differentiable function such that

$$ f(x)=\int_0^x \tan (t-x) d t-\int_0^x f(t) \tan t d t, x \in\left(-\frac{\pi}{2}, \frac{\pi}{2}\right) $$

Then $f^{\prime \prime}\left(\frac{\pi}{6}\right)+12 f^{\prime}\left(-\frac{\pi}{6}\right)+f\left(\frac{\pi}{6}\right)$ is equal to _______.


**Answer:** 5

<details><summary>Solution</summary>

Let

$$ f(x)=\int_0^x \tan (t-x)\,dt-\int_0^x f(t)\tan t\,dt, \qquad x\in \left(-\frac{\pi}{2},\frac{\pi}{2}\right). $$

We have to find

$$ f''\left(\frac{\pi}{6}\right)+12f'\left(-\frac{\pi}{6}\right)+f\left(\frac{\pi}{6}\right). $$

Step 1: Simplify the first integral

Consider

$$ \int_0^x \tan(t-x)\,dt. $$

Put

$$ u=t-x \implies du=dt. $$

When $t=0$, $u=-x$, and when $t=x$, $u=0$.

So,

$$ \int_0^x \tan(t-x)\,dt=\int_{-x}^0 \tan u\,du. $$

Now,

$$ \int \tan u\,du = -\ln(\cos u). $$

Hence,

$$ \int_{-x}^0 \tan u\,du = \left[-\ln(\cos u)\right]_{-x}^0 = -\ln(\cos 0)+\ln(\cos(-x)). $$

Since $\cos 0=1$ and $\cos(-x)=\cos x$,

$$ \int_0^x \tan(t-x)\,dt=\ln(\cos x). $$

Therefore the given equation becomes

$$ f(x)=\ln(\cos x)-\int_0^x f(t)\tan t\,dt. $$

So,

$$ f(x)+\int_0^x f(t)\tan t\,dt=\ln(\cos x). $$

Step 2: Differentiate the equation

Differentiate both sides with respect to $x$.

Using the Fundamental Theorem of Calculus,

$$ \frac{d}{dx}\left(\int_0^x f(t)\tan t\,dt\right)=f(x)\tan x. $$

Also,

$$ \frac{d}{dx}\big(\ln(\cos x)\big)= -\tan x. $$

Thus,

$$ f'(x)+f(x)\tan x=-\tan x. $$

So,

$$ f'(x)=-(f(x)+1)\tan x. $$

Step 3: Find $f(x)$ explicitly

Now observe that $f(x)=-1$ satisfies the differential equation:

$$ f'(x)=0,\qquad -(f(x)+1)\tan x=0. $$

Also from the original equation, put $x=0$:

$$ f(0)=\int_0^0 \tan(t-0)\,dt-\int_0^0 f(t)\tan t\,dt=0. $$

So,

$$ f(0)=0. $$

Let us solve the differential equation properly.

From

$$ f'(x)+(f(x)+1)\tan x=0, $$

put

$$ y(x)=f(x)+1. $$

Then

$$ y'(x)+y(x)\tan x=0. $$

This gives

$$ \frac{y'}{y}=-\tan x. $$

Integrating,

$$ \ln |y|=\int -\tan x\,dx=\ln(\cos x)+C. $$

Hence,

$$ y=C\cos x. $$

Therefore,

$$ f(x)+1=C\cos x. $$

Using $f(0)=0$,

$$ 0+1=C\cos 0=C. $$

So $C=1$, and hence

$$ f(x)+1=\cos x $$

which gives

$$ f(x)=\cos x-1. $$

Step 4: Find derivatives

Since

$$ f(x)=\cos x-1, $$

we get

$$ f'(x)=-\sin x, $$

and

$$ f''(x)=-\cos x. $$

Now compute required values:

1. $f''\left(\frac{\pi}{6}\right)$

$$ f''\left(\frac{\pi}{6}\right)=-\cos\left(\frac{\pi}{6}\right) =-\frac{\sqrt{3}}{2}. $$

2. $f'\left(-\frac{\pi}{6}\right)$

$$ f'\left(-\frac{\pi}{6}\right)=-\sin\left(-\frac{\pi}{6}\right) =\frac{1}{2}. $$

So,

$$ 12f'\left(-\frac{\pi}{6}\right)=12\cdot \frac{1}{2}=6. $$

3. $f\left(\frac{\pi}{6}\right)$

$$ f\left(\frac{\pi}{6}\right)=\cos\left(\frac{\pi}{6}\right)-1 =\frac{\sqrt{3}}{2}-1. $$

Step 5: Add them

$$ f''\left(\frac{\pi}{6}\right)+12f'\left(-\frac{\pi}{6}\right)+f\left(\frac{\pi}{6}\right) $$

$$ = -\frac{\sqrt{3}}{2}+6+\left(\frac{\sqrt{3}}{2}-1\right) $$

$$ = 6-1=5. $$

Hence, the required value is

$$ \boxed{5}. $$

</details>

---

### Q20. (JEE MAIN 2026 · medium)

If the solution curve $y=f(x)$ of the differential equation

$$ \left(x^2-4\right) y^{\prime}-2 x y+2 x\left(4-x^2\right)^2=0, x>2, $$

passes through the point $(3,15)$, then the local maximum value of $f$ is $\_\_\_\_$


**Answer:** 16

<details><summary>Solution</summary>

$$ \left(x^2-4\right) y^{\prime}-2 x y+2 x\left(4-x^2\right)^2=0, x>2 $$

rearranging terms.

$$ \begin{aligned} & \left(x^2-4\right) \frac{d y}{d x}-2 x y=-2 x\left(x^2-4\right)^2 \\ & \frac{d y}{d x}-\frac{2 x}{x^2-4} y=-2 x\left(x^2-4\right) \end{aligned} $$

this is a linear differential equation of the form $\frac{d y}{d x}+P y=Q$

$$ P=-\frac{2 x}{x^2-4}, Q=-2 x\left(x^2-4\right) $$

finding integrating factor (I.F.).

$$ \begin{aligned} \text { I.F. } & =e^{\int P d x}=e^{\int-\frac{2 x}{x^2-4} d x} \\ \text { I.F. } & =e^{-\ln \left(x^2-4\right)}=\frac{1}{x^2-4} \end{aligned} $$

the solution is $y \cdot(I . F)=.\int Q \cdot(I . F) d x+$.

$$ \begin{aligned} & y \cdot \frac{1}{x^2-4}=\int-2 x\left(x^2-4\right) \cdot \frac{1}{x^2-4} d x+C \\ & \frac{y}{x^2-4}=\int-2 x d x+C \\ & \frac{y}{x^2-4}=-x^2+C \Rightarrow y=\left(x^2-4\right)\left(C-x^2\right) \end{aligned} $$

substitute point $(3,15)$

$$ 15=\left(3^2-4\right)\left(C-3^2\right) $$

$$ \begin{aligned} & 15=5(C-9) \Rightarrow 3=C-9 \Rightarrow C=12 \\ & f(x)=\left(x^2-4\right)\left(12-x^2\right) \\ & f(x)=-x^4+16 x^2-48 \end{aligned} $$

finding critical points for local maximum.

$$ \begin{aligned} & f^{\prime}(x)=-4 x^3+32 x \\ & f^{\prime}(x)=0 \Rightarrow-4 x\left(x^2-8\right)=0 \\ & \text { since } x>2, x^2=8 \Rightarrow x=\sqrt{8}=2 \sqrt{2} \end{aligned} $$

$f^{\prime}\left((2 \sqrt{2})^{-}\right)=$positive, $f^{\prime}\left((2 \sqrt{2})^{+}\right)=$negative

so sign of $f^{\prime}(x)$ changing positive to negative about $x=2 \sqrt{2}$ so $x=2 \sqrt{2}$ is point of local maxima

calculating local maximum value.

$$ \begin{aligned} & f(2 \sqrt{2})=\left((2 \sqrt{2})^2-4\right)\left(12-(2 \sqrt{2})^2\right) \\ & =(8-4)(12-8) \\ & =4 \times 4=16 \end{aligned} $$

the local maximum value is 16 .

</details>

---

### Q21. (JEE MAIN 2026 · medium)

Let $f$ be a twice differentiable non-negative function such that $(f(x))^2=25+\int_0^x\left((f(\mathrm{t}))^2+\left(f^{\prime}(\mathrm{t})\right)^2\right) \mathrm{dt}$. Then the mean of $f\left(\log _{\mathrm{e}}(1)\right), f\left(\log _{\mathrm{e}}(2)\right), \ldots . ., f\left(\log _{\mathrm{e}}(625)\right)$ is equal to $\_\_\_\_$ .


**Answer:** 1565

<details><summary>Solution</summary>

Let $y=f(x)$

$$ y^2=25+\int_0^x\left(f(t)^2+f^{\prime}(t)^2\right) d t $$

Differentiating w.r.t. $x$

$$ \begin{aligned} & 2 y \frac{d y}{d x}=y^2+\left(\frac{d y}{d x}\right)^2 \\ & \Rightarrow\left(\frac{d y}{d x}-y\right)^2=0 \Rightarrow \frac{d y}{y}=d x \\ & \Rightarrow \ln |y|=x+c \end{aligned} $$

Such that

$$ \begin{aligned} & f(0)^2=25+\int_0^0\left(f^2(t)+f^{\prime}(t)^2\right) d t \\ & \Rightarrow f(0)=5 \\ & \Rightarrow \ln 5=c \end{aligned} $$

$$ \begin{aligned} & \Rightarrow \ln |y|=x+\ln 5 \\ & \Rightarrow \quad y=5 e^x \\ & f(\ln k)=5 e^{\ln k}=5 k \\ & \text { Mean of }\{5,10, \ldots 625 \times 5\} \\ & =\frac{(5+10+\ldots 5 \times 625)}{625}=\frac{5(625)(626)}{625 \times 2} \\ & =5 \times 313 \\ & =1565 \end{aligned} $$

</details>

---

### Q22. (JEE ADVANCED 2026 · medium)

Let **$y : (-\infty, \infty) \to (0, \infty)$** be the solution of the differential equation

$$\frac{dy}{dx} = \frac{e^{5x} y^3 + y^3}{e^x + e^x y^4},$$

satisfying $y(0) = \frac{1}{\sqrt{2}}$. Then the value of $y(\log_e 2)$ is

A. $\sqrt{\frac{5 + \sqrt{35}}{2}}$
B. $\sqrt{\frac{7 + \sqrt{53}}{2}}$
C. $\frac{7 + \sqrt{53}}{2}$
D. $\frac{5 + \sqrt{35}}{2}$

**Answer:** B

<details><summary>Solution</summary>

$$I=\int\limits_{0}^{2} \frac{1}{3+3^x}\,dx \quad \ldots\ (1)$$

$$I=\int\limits_{0}^{2} \frac{1}{3+3^{2-x}}\,dx \quad \ldots\ (2)$$

Adding (1) and (2)

$$2I=\int\limits_{0}^{2} \left(\frac{1}{3+3^x}+\frac{3^x}{3(3+3^x)}\right)dx$$

$$2I=\int\limits_{0}^{2} \left(\frac{3+3^x}{3(3+3^x)}\right)dx$$

$$2I=\int\limits_{0}^{2} \frac{1}{3}\,dx$$

$$2I=\frac{1}{3}[x]_{0}^{2}$$

$$2I=\frac{2}{3}$$

$$\Rightarrow I=\frac{1}{3}$$

$$\Rightarrow \text{Option (B) is correct.}$$

</details>

---

### Q23. (JEE ADVANCED 2026 · medium)

Let $y = f(x)$ be the real valued function defined on the interval $(0, \infty)$, satisfying $y(1) = 0$ and the differential equation

$$ x \frac{dy}{dx} = y - x^3. $$

Then which of the following statements is (are) TRUE?

A. The function $f$ has a local minimum at $x = \frac{1}{\sqrt{3}}$
B. The function $f$ has a local maximum at $x = \frac{1}{\sqrt{3}}$
C. The function $f$ is increasing in the interval $(1, 2)$
D. If $g(x) = 4x^3 - 5x^2 + \frac{3}{2}x$ for $x > 0$, then the number of elements in the set $$ \{x \in (0, \infty) : f(x) = g(x) \} $$
is $2$

**Answer:** B

<details><summary>Solution</summary>

We start with the differential equation:

$$ x \, dy - y \, dx = -x^3 \, dx $$

Divide both sides by $ x^2 $ to simplify:

$$ \frac{x \, dy - y \, dx}{x^2} = -x \, dx $$

The left side can be written as the derivative of a quotient:

$$ d\left( \frac{y}{x} \right) = -x \, dx $$

Now, integrate both sides:

$$ \frac{y}{x} = -\frac{x^2}{2} + c $$

Multiply by $ x $ to find $ y $:

$$ y = -\frac{x^3}{2} + c x $$

We are given $ y(1) = 0 $. Substitute $ x = 1 $ and $ y = 0 $:

$$ 0 = -\frac{1}{2} + c \Rightarrow c = \frac{1}{2} $$

Hence, the function becomes:

$$ y = -\frac{x^3}{2} + \frac{x}{2} $$

Differentiate $ y $ with respect to $ x $:

$$ \frac{dy}{dx} = -\frac{3x^2}{2} + \frac{1}{2} $$

We can factorize this as:

$$ \frac{dy}{dx} = -\frac{3}{2}\left( x - \frac{1}{\sqrt{3}} \right)\left( x + \frac{1}{\sqrt{3}} \right) $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mpck3saa/97d32557-d133-4862-a6f2-326c1bd4334c/d7b97d20-5376-11f1-aed4-773fcb3828ea/file-6y3zli1mpck3sab.png)

At $ x = \frac{1}{\sqrt{3}} $, the derivative changes from positive to negative, so there is a local maximum.

At $ x = -\frac{1}{\sqrt{3}} $, the derivative changes from negative to positive, so there is a local minimum.

For $ g(x) = f(x) $:

$$ 4x^3 - 5x^2 + \frac{3}{2}x = -\frac{x^3}{2} + \frac{x}{2} $$

Multiply through to remove fractions and simplify:

$$ 9x^3 - 10x^2 + 2x = 0 $$

Take $ x $ common:

$$ x(9x^2 - 10x + 2) = 0 $$

So, $ x = 0 $ or $ 9x^2 - 10x + 2 = 0 $.

Using the quadratic formula:

$$ x = \frac{5 \pm \sqrt{7}}{9} $$

Both these solutions are positive.

</details>

---

### Q24. (JEE MAIN 2025 · medium)

Let $f(x) = x - 1$ and $g(x) = e^x$ for $x \in \mathbb{R}$. If $\frac{dy}{dx} = \left( e^{-2\sqrt{x}} g\left(f(f(x))\right) - \frac{y}{\sqrt{x}} \right)$, $y(0) = 0$, then $y(1)$ is

A. $\frac{1 - e^3}{e^4}$
B. $\frac{e-1}{e^4}$
C. $\frac{1 - e^2}{e^4}$
D. $\frac{2e - 1}{e^3}$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=x-1 \\
& f(f(x))=f(x)-1=x-1-1=x-2 \\
& g(f(f(x)))=e^{x-2} \\
& \therefore \frac{d y}{d x}=e^{-2 \sqrt{x}} \times e^{x-2}-\frac{1}{\sqrt{x}} y \\
& \frac{d y}{d x}+\frac{1}{\sqrt{x}} y=e^{x-2 \sqrt{x}-2} \text { which is L.D.E } \\
& \text { I.F. }=e^{\int \frac{d y}{\sqrt{x}}}=e^{2 \sqrt{x}}
\end{aligned}$$

Its solution is

$$\begin{aligned}
& y \times e^{2 \sqrt{x}}=\int e^{2 \sqrt{x}} \times e^{x-2 \sqrt{x}-2} d x+c \\
& y \times e^{2 \sqrt{x}}=\int e^{x-2} d x+c \\
& y \times e^{2 \sqrt{x}}=e^{x-2}+c
\end{aligned}$$

Given $\mathrm{x}=0, \mathrm{y}=0 \Rightarrow 0=\mathrm{e}^{-2}+\mathrm{c} \quad ; \mathrm{c}=-\mathrm{e}^{-2}$

$$\therefore \mathrm{y} \times \mathrm{e}^{2 \sqrt{x}}=\mathrm{e}^{\mathrm{x}-2}-\mathrm{e}^{-2}$$

when $\mathrm{x}=1, \mathrm{y} \times \mathrm{e}^2=\mathrm{e}^{-1}-\mathrm{e}^{-2}$

$$y=\frac{e^{-1}-e^{-2}}{e^2}=\frac{\frac{1}{e}-\frac{1}{e^2}}{e^2}=\frac{e^2-e}{e^5}=\frac{e-1}{e^4}$$

Option (1) is correct

</details>

---

### Q25. (JEE MAIN 2025 · medium)

Let y = y(x) be the solution of the differential equation $(x^2 + 1)y' - 2xy = (x^4 + 2x^2 + 1)\cos x$,

$y(0) = 1$. Then $ \int\limits_{-3}^{3} y(x) \, dx $ is :

A. 36
B. 24
C. 18
D. 30

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \left(x^2+1\right) \frac{d y}{d x}-2 x y=\left(x^4+2 x^2+1\right) \cos x \\
& \frac{d y}{d x}-\left(\frac{2 x}{x^2+1}\right) y=\frac{\left(x^2+1\right)^2 \cos x}{c x^2+1}=\left(x^2+1\right) \cos x
\end{aligned}\\
&\text { (Linear D.E) }\\
&\mathrm{P}=\frac{-2 \mathrm{x}}{\mathrm{x}^2+1}, \mathrm{Q}=\left(\mathrm{x}^2+1\right) \cos \mathrm{x}
\end{aligned}$$

$$\begin{aligned}
& \text { I.F }=\mathrm{e}^{\int P d x}=\mathrm{e}^{\int \frac{-2 x}{x^2+1} d x}=\frac{1}{x^2+1} \\
& y \cdot \frac{1}{x^2+1}=\int\left(x^2+1\right) \cos x \cdot \frac{1}{x^2+1} d x \\
& \frac{y}{x^2+1}=\sin x+c \Rightarrow y \cos =1 \Rightarrow c=1
\end{aligned}$$

$$\begin{aligned}
& y=\left(x^2+1\right)(\sin x+1) \\
& \int_{-3}^3 y d x=\int_{-3}^3\left(x^2+1\right)(\sin x+1) \\
& d x=\int_{-3}^3 x^2 \sin x+x^2 \sin x+1 d x \\
& \Rightarrow \int_{-3}^3 x^2 \sin x d x+\int_{-3}^3 x^2 d x+\int_{-3}^3 \sin x d x+\int_{-3}^3 1 d x \\
& =0+18+0+6=24
\end{aligned}$$

</details>

---

### Q26. (JEE MAIN 2025 · hard)

Let $y=y(x)$ be the solution curve of the differential equation 

$x\left(x^2+e^x\right) d y+\left(\mathrm{e}^x(x-2) y-x^3\right) \mathrm{d} x=0, x>0$, passing through the point $(1,0)$. Then $y(2)$ is equal to :

A. $\frac{2}{2+e^2}$
B. $\frac{4}{4-e^2}$
C. $\frac{4}{4+e^2}$
D. $\frac{2}{2-e^2}$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& x\left(x^2+e^x\right) d y+\left(e^x(x-2) y-x^3\right) d x=0 \\
& \frac{d y}{d x}+\frac{e^x(x-2)}{x\left(x^2+e^x\right)} y=\frac{x^3}{x\left(x^2+e^x\right)} \\
& \text { I.F. }=e^{\iint \frac{e^x(x-2)}{x\left(x^2+e^x\right)} d x} \\
& =e^{\int \frac{e^x+2 x}{e^x+x^2} d x-\int \frac{2}{x} d x} \\
& =e^{\ln e^{-x}+x^2-2 \ln x}
\end{aligned}$$

$$\begin{aligned}
& =\frac{e^x+x^2}{x^2} \\
& \therefore \quad y\left(\frac{e^2+x^2}{x^2}\right)=\int d x+c \\
& \Rightarrow \quad y\left(\frac{e^x+x^2}{x^2}\right)=x+c
\end{aligned}$$

Also, $y(1)=0$

$$\begin{aligned}
& \Rightarrow \quad c=-1 \\
& \therefore \quad y\left(\frac{e^2+x^2}{x^2}\right)=x-1
\end{aligned}$$

Hence, $y(2)=\frac{4}{e^2+4}$

</details>

---

### Q27. (JEE MAIN 2025 · medium)

If a curve $y=y(x)$ passes through the point $\left(1, \frac{\pi}{2}\right)$ and satisfies the differential equation $\left(7 x^4 \cot y-\mathrm{e}^x \operatorname{cosec} y\right) \frac{\mathrm{d} x}{\mathrm{~d} y}=x^5, x \geq 1$, then at $x=2$, the value of $\cos y$ is :

A. $\frac{2 \mathrm{e}^2+\mathrm{e}}{64}$
B. $\frac{2 \mathrm{e}^2-\mathrm{e}}{64}$
C. $\frac{2 \mathrm{e}^2-\mathrm{e}}{128}$
D. $\frac{2 \mathrm{e}^2+\mathrm{e}}{128}$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \left(7 x^4 \cot y-e^x \operatorname{cosec} y\right) \frac{d x}{d y}=x^5 \\
& x^5 \frac{d y}{d x}-7 x^4 \cot y=-e^x \operatorname{cosec} y \\
& \frac{d y}{d x}-\frac{7}{x} \cot y=-\frac{e^x}{x^5} \operatorname{cosec} y \\
& \sin y \frac{d y}{d x}-\frac{7}{x} \cos y=-\frac{e^x}{x^5} \\
& \text { Let }-\cos y=t \\
& \sin y \frac{d y}{d x}=\frac{d t}{d x} \\
& \therefore \frac{d t}{d x}+\frac{7}{x} t=-\frac{e^x}{x^5}
\end{aligned}$$

$$\begin{aligned}
& \therefore \text { I.F. }=e^{\int \frac{7}{x} d x}=x^7 \\
& t \cdot x^7=\int \frac{-e^x}{x^5} \cdot x^7 d x \\
& -\cos y \cdot x^7=-\int e^x x^2 d x \\
& \cos y x^7=e^x\left(x^2-2 x+2\right)+c \\
& \because \quad x=1 \text { then } y=\frac{\pi}{2} \Rightarrow c=-e \\
& \therefore \quad \cos y \cdot x^7=e^x\left(x^2-2 x+2\right)-e \\
& \text { When } x=2 \text { then } \cos y=\frac{2 e^2-e}{128}
\end{aligned}$$

</details>

---

### Q28. (JEE MAIN 2025 · medium)

Let $y=y(x)$ be the solution of the differential equation 

$\frac{d y}{d x}+3\left(\tan ^2 x\right) y+3 y=\sec ^2 x, y(0)=\frac{1}{3}+e^3$. Then $y\left(\frac{\pi}{4}\right)$ is equal to :

A. $\frac{4}{3}$
B. $\frac{2}{3}+e^3$
C. $\frac{4}{3}+e^3$
D. $\frac{2}{3}$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}+3\left(\tan ^2 x\right) y+3 y=\sec ^2 x \\
& \Rightarrow \frac{d y}{d x}+3 \sec ^2 x y=\sec ^2 x \\
& \text { I.F }=e^{\int 3 \sec ^2 x d x} \\
& \quad=e^{3 \tan x}
\end{aligned}$$

$$\begin{aligned}
& y \cdot e^{\tan x}=\int e^{3 \tan x} \cdot \sec ^2 x d x+c \\
& y \cdot e^{3 \tan x}=\frac{e^{3 \tan x}}{3}+c \\
& \text { Also } f(0)=\frac{1}{3}+e^3 \\
& \Rightarrow\left(\frac{1}{3}+e^3\right)=\frac{1}{3}+c \\
& \Rightarrow c=e^3 \\
& \therefore y \cdot e^{3 \tan x}=\frac{e^{3 \tan x}}{3}+e^3 \\
& \text { Put } x=\frac{\pi}{4}
\end{aligned}$$

$y e^3=\frac{e^3}{3}+e^3 \Rightarrow y=\frac{4}{3}$

</details>

---

### Q29. (JEE MAIN 2025 · hard)

Let $g$ be a differentiable function such that $\int_0^x g(t) d t=x-\int_0^x \operatorname{tg}(t) d t, x \geq 0$ and let $y=y(x)$ satisfy the differential equation $\frac{d y}{d x}-y \tan x=2(x+1) \sec x g(x), x \in\left[0, \frac{\pi}{2}\right)$. If $y(0)=0$, then $y\left(\frac{\pi}{3}\right)$ is equal to

A. $\frac{4 \pi}{3}$
B. $\frac{2 \pi}{3}$
C. $\frac{2 \pi}{3 \sqrt{3}}$
D. $\frac{4 \pi}{3 \sqrt{3}}$

**Answer:** A

<details><summary>Solution</summary>

To solve the given problem, let's start by considering the equation: 

$ \int_0^x g(t) \, dt = x - \int_0^x \tan g(t) \, dt $

Differentiate both sides with respect to $ x $:

$ g(x) = 1 - xg(x) $

Rearranging gives:

$ g(x)(1 + x) = 1 \implies g(x) = \frac{1}{1 + x} $

Now, consider the differential equation:

$ \frac{dy}{dx} - y \tan x = 2(x+1) \sec x g(x) $

Substitute $ g(x) = \frac{1}{1 + x} $:

$ \frac{dy}{dx} - y \tan x = 2(x+1) \sec x \cdot \frac{1}{1 + x} $

This simplifies to:

$ \frac{dy}{dx} - y \tan x = 2 \sec x $

To solve this, we use an Integrating Factor (I.F):

$ \text{I.F} = e^{\int \tan x \, dx} = e^{-\ln \cos x} = \cos x $

Multiply the entire differential equation by the Integrating Factor:

$ \cos x \cdot \frac{dy}{dx} - y \cdot \sin x = 2 $

This implies:

$ \frac{d}{dx}(y \cos x) = 2 $

Integrate both sides with respect to $ x $:

$ y \cos x = \int 2 \, dx = 2x + c $

Given the initial condition $ y(0) = 0 $:

$ 0 \cdot 1 = 2 \cdot 0 + c \implies c = 0 $

Thus:

$ y \cos x = 2x $

Evaluate at $ x = \frac{\pi}{3} $:

$ y \cdot \frac{1}{2} = 2 \cdot \frac{\pi}{3} $

Solving for $ y $:

$ y = \frac{4 \pi}{3} $ 

Therefore, $ y\left(\frac{\pi}{3}\right) = \frac{4 \pi}{3} $.

</details>

---

### Q30. (JEE MAIN 2025 · hard)

If for the solution curve $y=f(x)$ of the differential equation $\frac{d y}{d x}+(\tan x) y=\frac{2+\sec x}{(1+2 \sec x)^2}$, $x \in\left(\frac{-\pi}{2}, \frac{\pi}{2}\right), f\left(\frac{\pi}{3}\right)=\frac{\sqrt{3}}{10}$, then $f\left(\frac{\pi}{4}\right)$ is equal to:

A. $\frac{5-\sqrt{3}}{2 \sqrt{2}}$
B. $\frac{4 - \sqrt{2}}{14}$
C. $\frac{9\sqrt{3} + 3}{10(4 + \sqrt{3})}$
D. $\frac{\sqrt{3} + 1}{10(4 + \sqrt{3})}$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { If } \mathrm{e}^{\int \tan x d x}=\mathrm{e}^{\ln (\sec x)}=\sec x \\
& \therefore y \cdot \sec x=\int\left\{\frac{2+\sec x}{(1+2 \sec x)^2}\right\} \sec x d x
\end{aligned}$$

$$\begin{aligned}
&\begin{aligned}
& =\int \frac{2 \cos x+1}{(\cos x+2)^2} d x \text { Let } \cos x=\frac{1-t^2}{1+t^2} \\
& =\int \frac{2\left(\frac{1-t^2}{1+t^2}\right)+1}{\left(\frac{1-t^2}{1+t^2}+2\right)^2} 2 d t \\
& =\int \frac{2-2 t^2+1+t^2}{\left(1-t^2+2+2 t^2\right)^2} \times 2 d t \\
& =2 \int \frac{3-t^2}{\left(t^2+3\right)^2} d t
\end{aligned}\\
&\text { Let } \mathrm{t}+\frac{3}{\mathrm{t}}=\mathrm{u}\\
&\left(1-\frac{3}{\mathrm{t}^2}\right) \mathrm{dt}=\mathrm{du}
\end{aligned}$$

$=-2 \int \frac{\mathrm{du}}{\mathrm{u}^2}$

$$\begin{aligned}
& y \cdot(\sec x)=\frac{2}{u}+c \\
& y \cdot \sec x=\frac{2}{t+\frac{3}{t}}+c\quad\text{..... (I)}
\end{aligned}$$

$$\begin{aligned}
& \text { At } \mathrm{x}=\frac{\pi}{3}, \mathrm{t}=\tan \frac{\mathrm{x}}{2}=\frac{1}{\sqrt{3}} \\
& \text { 2. } \frac{\sqrt{3}}{10}=\frac{2}{\frac{1}{\sqrt{3}}+3 \sqrt{3}}+\mathrm{c} \\
& \text { 2. } \frac{\sqrt{3}}{10}=\frac{2 \sqrt{3}}{10}+\mathrm{c} \Rightarrow \mathrm{C}=0 \\
& \text { At } \mathrm{x}=\frac{\pi}{4}, \mathrm{t}=\tan \frac{\mathrm{x}}{2}=\sqrt{2}-1
\end{aligned}$$

$$\begin{aligned}
& \therefore y \cdot \sqrt{2}=\frac{2}{\sqrt{2}-1+\frac{3}{\sqrt{2}-1}} \\
& y \cdot \sqrt{2}=\frac{2(\sqrt{2}-1)}{6-2 \sqrt{2}} \\
& y=\frac{\sqrt{2}(\sqrt{2}-1)}{2(3-\sqrt{2})}=\frac{1}{\sqrt{2}} \times \frac{2 \sqrt{2}-1}{7} \\
& =\frac{4-\sqrt{2}}{14}
\end{aligned}$$

</details>

---

### Q31. (JEE MAIN 2025 · medium)

Let y = y(x) be the solution of the differential equation :

$\cos x\left(\log _e(\cos x)\right)^2 d y+\left(\sin x-3 y \sin x \log _e(\cos x)\right) d x=0$, x ∈ (0, $\frac{\pi}{2}$ ). If $ y(\frac{\pi}{4}) $ = $-\frac{1}{\log_{e}2}$, then $ y(\frac{\pi}{6}) $ is equal to :

A. $\frac{2}{\log_{e}(3)−\log_{e}(4)}$
B. $-\frac{1}{\log_{e}(4)}$
C. $\frac{1}{\log_{e}(4)−\log_{e}(3)}$
D. $\frac{1}{\log_{e}(3)−\log_{e}(4)}$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \cos x(\ln (\cos x))^2 d y+(\sin x-3 y(\sin x) \ln (\cos x)) d x=0 \\
& \cos x(\ln (\cos x))^2 \frac{d y}{d x}-3 \sin x \cdot \ln (\cos x) y=-\sin x \\
& \frac{d y}{d x}-\frac{3 \tan x}{\ln (\cos x)} y=\frac{-\tan x}{(\ln (\cos x))^2} \\
& \frac{d y}{d x}+\frac{3 \tan x}{\ln (\sec x)} y=\frac{-\tan x}{(\ln (\sec x))^2} \\
& \text { I.F. }=e^{\int \frac{3 \tan x}{\ln (\sec x)} d x}=(\ln (\sec x))^3
\end{aligned}$$

$$\begin{aligned}
& y \times(\ln (\sec x))^3=-\int \frac{\tan x}{(\ln (\sec x))^2}(\ln (\sec x))^3 d x \\
& y \times(\ln (\sec x))^3=-\frac{1}{2}(\ln (\sec x))^2+C \\
& \text { Given }: x=\frac{\pi}{4}, y=-\frac{1}{\ln 2} \\
& \frac{-1}{\ln 2} \times(\ln \sqrt{2})^3=-\frac{1}{2} \times(\ln \sqrt{2})^2+C \\
& \Rightarrow \frac{-1}{8 \ln 2} \times(\ln 2)^3=\frac{-1}{2} \times \frac{1}{4}(\ln 2)^2+C \\
& -\frac{1}{8}(\ln 2)^2=\frac{-1}{8}(\ln 2)^2+C \\
& \Rightarrow C=0 \\
& \therefore y(\ln (\sec x))^3=\frac{-1}{2}(\ln (\sec x))^2+0 \\
& y=\frac{-1}{2 \ln (\sec x)} \\
& y=\frac{1}{2 \ln (\cos x)}
\end{aligned}$$

$$\begin{aligned}
& \therefore y\left(\frac{\pi}{6}\right)=\frac{1}{2 \ln \left(\cos \frac{\pi}{6}\right)} \\
& =\frac{1}{2 \ln \left(\frac{\sqrt{3}}{2}\right)} \\
& =\frac{1}{2\left(\frac{1}{2} \ln 3-\ln 2\right)} \\
& =\frac{1}{\ln 3-\ln 4}
\end{aligned}$$

</details>

---

### Q32. (JEE MAIN 2025 · easy)

Let for some function $\mathrm{y}=f(x), \int_0^x t f(t) d t=x^2 f(x), x>0$ and $f(2)=3$. Then $f(6)$ is equal to

A. 1
B. 6
C. 2
D. 3

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
&\int_0^{\mathrm{x}} \mathrm{tf}(\mathrm{t}) \mathrm{dt}=\mathrm{x}^2+(\mathrm{x}), \mathrm{x}>0\\
&\text { Diff. both side w.r. to } x\\
&\begin{aligned}
& x f(x)=x^2 f^{\prime}(x)+2 x f(x) \\
& -x f(x)=x^2 f^{\prime}(x) \\
& \int \frac{f^{\prime}(x)}{f(x)} d x=\int \frac{-1}{x} d x \\
& \operatorname{logdf}(x)=-\log x+\log c \\
& f(x)=\frac{c}{x}
\end{aligned}\\
&\mathrm{f}(2)=3 \Rightarrow 3=\frac{\mathrm{c}}{2} \Rightarrow \mathrm{c}=6\\
&f(x)=\frac{6}{x}\\
&f(6)=1\quad\therefore (1)
\end{aligned}$$

</details>

---

### Q33. (JEE MAIN 2025 · medium)

Let $\mathrm{y}=\mathrm{y}(\mathrm{x})$ be the solution of the differential equation $\left(x y-5 x^2 \sqrt{1+x^2}\right) d x+\left(1+x^2\right) d y=0, y(0)=0$. Then $y(\sqrt{3})$ is equal to

A. $\frac{5 \sqrt{3}}{2}$
B. $\sqrt{\frac{15}{2}}$
C. $\sqrt{\frac{14}{3}}$
D. $2 \sqrt{2}$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \left(1+x^2\right) \frac{d y}{d x}+x y=5 x^1 \sqrt{1+x^2} \\
& \frac{d y}{d x}+\frac{x y}{1+x^2}=\frac{5 x^2}{\sqrt{1+x^2}} \\
& \therefore \text { I.F. }=e^{\int \frac{x}{1+x^2} d x}=e^{\frac{\ln \left(1+x^2\right)}{2}}=\sqrt{1+x^2} \\
& \therefore y \sqrt{1+x^2}=\int \frac{5 x^2}{\sqrt{1+x^2}} \cdot \sqrt{1+x^2} d x \\
& \therefore y \sqrt{1+x^2}=\int \frac{5 x^2}{\sqrt{1+x^2}} \cdot \sqrt{1+x^2} d x \\
& y \sqrt{1+x^2}=\frac{5 x^3}{3}+C \\
& \because y(0)=0 \Rightarrow 0=0+C \Rightarrow C=0 \\
& \therefore y=\frac{5 x^3}{3 \sqrt{1+x^2}} \\
& y(\sqrt{3})=\frac{15 \sqrt{3}}{32}=\frac{5 \sqrt{3}}{2}
\end{aligned}$$

</details>

---

### Q34. (JEE MAIN 2025 · medium)

Let $x=x(y)$ be the solution of the differential equation $y=\left(x-y \frac{\mathrm{~d} x}{\mathrm{~d} y}\right) \sin \left(\frac{x}{y}\right), y>0$ and $x(1)=\frac{\pi}{2}$. Then $\cos (x(2))$ is equal to :

A. $2\left(\log _e 2\right)-1$
B. $1-2\left(\log _e 2\right)^2$
C. $1-2\left(\log _{\mathrm{e}} 2\right)$
D. $2\left(\log _e 2\right)^2-1$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
\quad y d y & =(x d y-y d x) \sin \left(\frac{x}{y}\right) \\
\frac{d y}{y} & =\left(\frac{x d y-y d x}{y^2}\right) \sin \left(\frac{x}{y}\right) \\
\frac{d y}{y} & =\sin \left(\frac{x}{y}\right) d\left(-\frac{x}{y}\right) \\
\Rightarrow \quad \ell n y & =\cos \frac{x}{y}+C
\end{aligned}$$

$$\begin{aligned}
& x(1)=\frac{\pi}{2} \Rightarrow 0=\cos \frac{\pi}{2}+C \Rightarrow C=0 \\
& \text { थny }=\cos \frac{x}{y} \\
& \text { but } y=2 \Rightarrow \cos \frac{x}{2}=\ln 2 \\
& \qquad \begin{aligned}
\cos x & =2 \cos ^2 \frac{x}{2}-1 \\
& =2(\ln 2)^2-1
\end{aligned}
\end{aligned}$$

</details>

---

### Q35. (JEE MAIN 2025 · medium)

Let a curve $y=f(x)$ pass through the points $(0,5)$ and $\left(\log _e 2, k\right)$. If the curve satisfies the differential equation $2(3+y) e^{2 x} d x-\left(7+e^{2 x}\right) d y=0$, then $k$ is equal to

A. 32
B. 8
C. 4
D. 16

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}=\frac{2(3+y) \cdot e^{2 x}}{7+e^{2 x}} \\
& \frac{d y}{d x}-\frac{2 y \cdot e^{2 x}}{7+e^{2 x}}=\frac{6 \cdot e^{2 x}}{7+e^{2 x}} \\
& \text { I.F. }=e^{-\int \frac{2 e^{2 x}}{7+e^{2 x}}}=\frac{1}{7+e^{2 x}}
\end{aligned}$$

$$\begin{aligned}
& \therefore y \cdot \frac{1}{7+\mathrm{e}^{2 \mathrm{x}}}=\int \frac{6 \mathrm{e}^{2 \mathrm{x}}}{\left(7+3^{2 x}\right)^2} \mathrm{dx} \\
& \quad \frac{\mathrm{y}}{7+\mathrm{e}^{2 \mathrm{x}}}=\frac{-3}{7+\mathrm{e}^{2 \mathrm{x}}}+C \\
& (0,5) \Rightarrow \frac{5}{8}=\frac{-3}{8}+C \Rightarrow C=1 \\
& \therefore y=-3+7+\mathrm{e}^{2 \mathrm{x}} \\
& y=\mathrm{e}^{2 \mathrm{x}}+4 \\
& \therefore \mathrm{k}=8
\end{aligned}$$

</details>

---

### Q36. (JEE MAIN 2025 · medium)

If $x=f(y)$ is the solution of the differential equation $\left(1+y^2\right)+\left(x-2 \mathrm{e}^{\tan ^{-1} y}\right) \frac{\mathrm{d} y}{\mathrm{~d} x}=0, y \in\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ with $f(0)=1$, then $f\left(\frac{1}{\sqrt{3}}\right)$ is equal to :

A. $\mathrm{e}^{\pi / 4}$
B. $e^{\pi / 12}$
C. $\mathrm{e}^{\pi / 6}$
D. $e^{\pi / 3}$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d x}{d y}+\frac{x}{1+y^2}=\frac{2 e^{\tan ^{-1} y}}{1+y^2} \\
& \text { I.F. }=e^{\tan ^{-1} y} \\
& x^{\tan ^{-1} y}=\int \frac{2\left(e^{\tan ^{-1} y}\right)^2 d y}{1+y^2} \\
& \text { Put } \tan ^{-1} y=t, \frac{d y}{1+y^2}=d t \\
& x e^{\tan ^{-1} y}=\int 2 e^{2 t} d t \\
& x e^{\tan ^{-1} y}=e^{2 \tan ^{-1} y}+c \\
& x=e^{\tan ^{-1} y}+c e^{-\tan ^{-1} y} \\
& \because y=0, x=1 \\
& 1=1+c \Rightarrow c=0 \\
& y=\frac{1}{\sqrt{3}}, x=e^{\pi / 6}
\end{aligned}$$

</details>

---

### Q37. (JEE MAIN 2025 · medium)

Let $x=x(y)$ be the solution of the differential equation $y^2 \mathrm{~d} x+\left(x-\frac{1}{y}\right) \mathrm{d} y=0$. If $x(1)=1$, then $x\left(\frac{1}{2}\right)$ is :

A. $\frac{3}{2}+\mathrm{e}$
B. $\frac{1}{2}+\mathrm{e}$
C. $3+e$
D. $3-e$

**Answer:** D

<details><summary>Solution</summary>

$\begin{aligned} & y^2 d x+\left(x-\frac{1}{y}\right) d y=0 \\ & y^2 d x=\left(\frac{1}{y}-x\right) d y \\ & \Rightarrow y^2 \frac{d x}{d y}=\frac{1}{y}-x \\ & \Rightarrow \frac{d x}{d y}+\frac{x}{y^2}=\frac{1}{y^3} \\ & \text { I.F. }=e^{\int \frac{1}{y^2} d y}=e^{\frac{-1}{y}}\end{aligned}$

$\therefore$ Solution is

$$ x e^{\frac{-1}{y}}=\int e^{-\frac{1}{y}} \times \frac{1}{y^3} d y+C $$

Let $\frac{-1}{y}=t$

$$ \Rightarrow \frac{1}{y^2} d y=d t $$

$\begin{aligned} & \Rightarrow x e^{-\frac{1}{y}}=-\int e^t t d t+C \\ & \Rightarrow x e^{-\frac{1}{y}}=-e^t(t-1)+C \\ & \Rightarrow x e^{-\frac{1}{y}}=-e^{\frac{-1}{y}}\left(\frac{-1}{y}-1\right)+C\end{aligned}$

$\begin{aligned} & x(1)=1 \\ & \Rightarrow e^{-1}=-e^{-1}(-2)+C \\ & \Rightarrow C=-e^{-1} \\ & \Rightarrow x=\frac{1}{y}+1-e^{-1+\frac{1}{y}} \\ & x\left(\frac{1}{2}\right)=3-e\end{aligned}$

</details>

---

### Q38. (JEE MAIN 2025 · medium)

Let $f(x)$ be a real differentiable function such that $f(0)=1$ and $f(x+y)=f(x) f^{\prime}(y)+f^{\prime}(x) f(y)$ for all $x, y \in \mathbf{R}$. Then $\sum_\limits{n=1}^{100} \log _e f(n)$ is equal to :

A. 2406
B. 5220
C. 2525
D. 2384

**Answer:** C

<details><summary>Solution</summary>

$\begin{aligned} & f(x+y)=f(x) f^{\prime}(y)+f^{\prime}(x) f(x) \\ & \text { Put }=x=y=0 \\ & f(0)=f(0) f^{\prime}(0)+f^{\prime}(0) f(0) \\ & f^{\prime}(0)=\frac{1}{2} \\ & \text { Put } y=0 \\ & f(x)=f(x) f^{\prime}(0)+f^{\prime}(x) f(0) \\ & f(x)=\frac{1}{2} f(x)+f^{\prime}(x) \\ & f^{\prime}(x)=\frac{f(x)}{2}\end{aligned}$

$$ \frac{d y}{d x}=\frac{y}{2} \Rightarrow \int \frac{d y}{y}=\int \frac{d x}{2} $$

$$ \Rightarrow \ln y=\frac{x}{2}+c $$

$\begin{aligned} & \because \mathrm{f}(0)=1 \Rightarrow \mathrm{C}=0 \\ & \ell \mathrm{ny}=\frac{\pi}{2} \Rightarrow \mathrm{f}(\mathrm{x})=\mathrm{e}^{\mathrm{x} / 2} \\ & \ln \mathrm{f}(\mathrm{n})=\frac{\mathrm{n}}{2} \\ & \sum_{\mathrm{n}=1}^{100} \ell \mathrm{f}(\mathrm{n})=\frac{1}{2} \sum_{\mathrm{n}=1}^{100} \mathrm{n}=\frac{5050}{2} \\ & =2525\end{aligned}$

</details>

---

### Q39. (JEE MAIN 2025 · medium)

Let $f: \mathbf{R} \rightarrow \mathbf{R}$ be a twice differentiable function such that $f(x+y)=f(x) f(y)$ for all $x, y \in \mathbf{R}$. If $f^{\prime}(0)=4 \mathrm{a}$ and $f$ satisfies $f^{\prime \prime}(x)-3 \mathrm{a} f^{\prime}(x)-f(x)=0, \mathrm{a}>0$, then the area of the region $\mathrm{R}=\{(x, y) \mid 0 \leq y \leq f(a x), 0 \leq x \leq 2\}$ is :

A. $\mathrm{e}^2-1$
B. $e^4+1$
C. $\mathrm{e}^2+1$
D. $e^4-1$

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & \mathrm{f}(\mathrm{x}+\mathrm{y})=\mathrm{f}(\mathrm{x}) \mathrm{f}(\mathrm{y}) \\ & \Rightarrow \mathrm{f}(\mathrm{x})=\mathrm{e}^{\lambda \mathrm{x}} \mathrm{f}^{\prime}(0)=4 \mathrm{a} \\ & \Rightarrow \mathrm{f}^{\prime}(\mathrm{x})=\lambda \mathrm{e}^{\lambda \mathrm{x}} \Rightarrow \lambda=4 \mathrm{a} \end{aligned} $$

So, $\mathrm{f}(\mathrm{x})=\mathrm{e}^{4 \mathrm{ax}}$

$$ \begin{aligned} & \mathrm{f}^{\prime \prime}(\mathrm{x})-3 \mathrm{af}^{\prime}(\mathrm{x})-\mathrm{f}(\mathrm{x})=0 \\ & \Rightarrow \lambda^2-3 \mathrm{a} \lambda-1=0 \\ & \Rightarrow 16 \mathrm{a}^2-12 \mathrm{a}^2-1=0 \Rightarrow 4 \mathrm{a}^2=1 \Rightarrow \mathrm{a}=\frac{1}{2} \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7bhxq4j/caef8bdc-ef61-4f43-9e35-c0465e2ff9ee/af795440-ee85-11ef-ad75-cfa7d7fd4d63/file-jaoe38c1m7bhxq4l.png)

$\begin{aligned} & \mathrm{F}(\mathrm{x})=\mathrm{e}^{2 \mathrm{x}} \\ & \text { Area }=\int_0^2 \mathrm{e}^{\mathrm{x}} \mathrm{dx}=\mathrm{e}^2-1\end{aligned}$

</details>

---

### Q40. (JEE MAIN 2025 · medium)

Let $y=y(x)$ be the solution of the differential equation $\frac{\mathrm{d} y}{\mathrm{~d} x}+2 y \sec ^2 x=2 \sec ^2 x+3 \tan x \cdot \sec ^2 x$ such that $y(0)=\frac{5}{4}$. Then $12\left(y\left(\frac{\pi}{4}\right)-\mathrm{e}^{-2}\right)$ is equal to_____________________


**Answer:** 21

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}+2 y \sec ^2 x=2 \sec ^2 x+3 \tan x \sec ^2 x \\
& \text { I.F. }=e^{\int 2 \sec ^2 x d x}
\end{aligned}$$

$$\begin{aligned}
&\begin{aligned}
& \text { I.F. }=e^{2 \tan x} \\
& y \cdot e^{2 \tan x}=\int e^{2 \tan x}(2+3 \tan x) \sec ^2 x d x
\end{aligned}\\
&\text { Put } \tan x=u\\
&\begin{aligned}
& \sec ^2 x d x=d u \\
& y \cdot e^{2 u}=\int e^{2 u}(2+3 u) d u \\
& y \cdot e^{2 u} \Rightarrow \frac{2 e^{2 u}}{2}+3 \int e^{2 u} \cdot u d u \\
& y \cdot e^{2 u}=e^{2 u}+3\left[\frac{u e^{2 u}}{2}-\int \frac{e^{2 u}}{2}\right] \\
& y e^{2 u}=e^{2 u}+3\left[\frac{u e^{2 u}}{2}-\frac{e^{2 u}}{4}\right]+C \\
& y e^{2 \tan x}=e^{2 \tan x}+3\left[\frac{\tan x e^{2 \tan x}}{2}-\frac{e^{2 \tan x}}{4}\right]+C
\end{aligned}
\end{aligned}$$

$$\begin{aligned}
& F(0)=\frac{5}{4} \\
& \frac{5}{4}=1-\frac{3}{4}+C \\
& \frac{5}{4}-\frac{1}{4}=C \\
& 1=C \\
& y=1+3\left(\frac{\tan x}{2}-\frac{1}{4}\right)+1 \cdot e^{-2 \tan x} \\
& y\left(\frac{\pi}{4}\right)=1+3\left(\frac{1}{2}-\frac{1}{4}\right)+\frac{1}{e^2} \\
& y\left(\frac{\pi}{4}\right)=\frac{7}{4}+\frac{1}{e^2} \\
& 12\left(y\left(\frac{x}{4}\right)-\frac{1}{e^2}\right)=12\left(\frac{7}{4}+\frac{1}{e^2}-\frac{1}{e^2}\right)=21
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2025 · hard)

If $y=y(x)$ is the solution of the differential equation,
$\sqrt{4-x^2} \frac{\mathrm{~d} y}{\mathrm{~d} x}=\left(\left(\sin ^{-1}\left(\frac{x}{2}\right)\right)^2-y\right) \sin ^{-1}\left(\frac{x}{2}\right),-2 \leq x \leq 2, y(2)=\frac{\pi^2-8}{4}$, then $y^2(0)$ is equal to ___________.


**Answer:** 4

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}+\frac{\left(\sin ^{-1} \frac{x}{2}\right)}{\sqrt{4-x^2}} y=\frac{\left(\sin ^{-3} \frac{x}{2}\right)^3}{\sqrt{4-x^2}} \\
& y e^{\frac{\left(\sin ^{-1} \frac{x}{2}\right)^2}{2}}=\int \frac{\left(\sin ^{-3} \frac{x}{2}\right)^3}{4-x^2} e^{\frac{\left(\sin ^{-1} \frac{x}{2}\right)^2}{2}} d x \\
& y=\left(\sin ^{-1} \frac{x}{2}\right)^2-2+c \cdot e^{\frac{-\left(\sin ^{-1} \frac{x}{2}\right)^2}{2}} \\
& y(2)=\frac{\pi^2}{4}-2 \Rightarrow c=0 \\
& y(0)=-2
\end{aligned}$$

</details>

---

### Q42. (JEE MAIN 2025 · medium)

Let $y=y(x)$ be the solution of the differential equation 

$2 \cos x \frac{\mathrm{~d} y}{\mathrm{~d} x}=\sin 2 x-4 y \sin x, x \in\left(0, \frac{\pi}{2}\right)$. If $y\left(\frac{\pi}{3}\right)=0$, then $y^{\prime}\left(\frac{\pi}{4}\right)+y\left(\frac{\pi}{4}\right)$ is equal to _________.


**Answer:** 1

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}+2 y \tan x=\sin x \\
& \text { I.F. }=e^{2 \int \tan x d x}=\sec ^2 x \\
& y \sec ^2 x=\int \frac{\sin x}{\cos ^2 x} d x \\
& =\int \tan x \sec x d x \\
& =\sec x+C \\
& C=-2 \\
& y=\cos x-2 \cos ^2 x \\
& y\left(\frac{\pi}{4}\right)=\frac{1}{\sqrt{2}}-1 \\
& y^{\prime}=-\sin x+4 \cos ^2 x \sin x \\
& y^{\prime}\left(\frac{\pi}{4}\right)=-\frac{1}{\sqrt{2}}+2 \\
& y^{\prime}\left(\frac{\pi}{4}\right)+y\left(\frac{\pi}{4}\right)=1
\end{aligned}$$

</details>

---

### Q43. (JEE MAIN 2025 · medium)

Let $f$ be a differentiable function such that $2(x+2)^2 f(x)-3(x+2)^2=10 \int_0^x(t+2) f(t) d t, x \geq 0$. Then $f(2)$ is equal to ________ .


**Answer:** 19

<details><summary>Solution</summary>

$$\begin{aligned}
&\text { Differentiate both sides }\\
&\begin{aligned}
& 4(x+2) f(x)+2(x+2)^2 f^{\prime}(x)-6(x+2)=10(x+2) f(x) \\
& 2(x+2)^2 f^{\prime}(x)-6(x+2) f(x)=6(x+2) \\
& (x+2) \frac{d y}{d x}-3 y=3 \\
& \int \frac{d y}{d x}=3 \int \frac{d x}{x+2} \\
& \ln (y+1)=3 \ln (x+2)+C \\
& (y+1)=C(x+2)^3 \\
& f(0)=\frac{3}{2} \\
& f(2)=19
\end{aligned}
\end{aligned}$$

</details>

---

### Q44. (JEE MAIN 2025 · medium)

Let $y=f(x)$ be the solution of the differential equation $\frac{\mathrm{d} y}{\mathrm{~d} x}+\frac{x y}{x^2-1}=\frac{x^6+4 x}{\sqrt{1-x^2}},-1< x<1$ such that $f(0)=0$. If $6 \int_{-1 / 2}^{1 / 2} f(x) \mathrm{d} x=2 \pi-\alpha$ then $\alpha^2$ is equal to _________ .


**Answer:** 27

<details><summary>Solution</summary>

I.F. $\mathrm{e}^{-\frac{1}{2} \int \frac{2 \mathrm{x}}{1-\mathrm{x}^2} \mathrm{dx}}=\mathrm{e}^{-\frac{1}{2} \ln \left(1-\mathrm{x}^2\right)}=\sqrt{1-\mathrm{x}^2}$

$$y \times \sqrt{1-x^2}=\int\left(x^6+4 x\right) d x=\frac{x^7}{7}+2 x^2+c$$

Given $y(0)=0 \Rightarrow c=0$

$$y=\frac{\frac{x^7}{7}+2 x^2}{\sqrt{1-x^2}}$$

$$\begin{aligned}
&\text { Now, } 6 \int_{-\frac{1}{2}}^{\frac{1}{2}} \frac{\frac{x^7}{7}+2 x^2}{\sqrt{1-x^2}} d x=6 \int_{-\frac{1}{2}}^{\frac{1}{2}} \frac{2 x^2}{\sqrt{1-x^2}} d x\\
&=24 \int_0^{\frac{1}{2}} \frac{\mathrm{x}^2}{\sqrt{1-\mathrm{x}^2}} \mathrm{dx}
\end{aligned}$$

$$\begin{aligned}
& \text { Put } x=\sin \theta \\
& d x=\cos \theta d \theta \\
& =24 \int_0^{\frac{\pi}{6}} \frac{\sin ^2 \theta}{\cos \theta} \cos \theta d \theta \\
& =24 \int_0^{\frac{\pi}{6}}\left(\frac{1-\cos 2 \theta}{2}\right) d \theta=12\left[\theta-\frac{\sin 2 \theta}{2}\right]_0^{\frac{\pi}{6}} \\
& =12\left(\frac{\pi}{6}-\frac{\sqrt{3}}{4}\right) \\
& =2 \pi-3 \sqrt{3} \\
& \alpha^2=(3 \sqrt{3})^2=27
\end{aligned}$$

</details>

---

### Q45. (JEE ADVANCED 2025 · medium)

Let $y(x)$ be the solution of the differential equation

$$ x^2 \frac{d y}{d x}+x y=x^2+y^2, \quad x>\frac{1}{e} $$

satisfying $y(1)=0$. Then the value of $2 \frac{(y(e))^2}{y\left(e^2\right)}$ is ____________.


**Answer:** 0.7TO0.8

<details><summary>Solution</summary>

$\frac{d y}{d x}+\frac{y}{x}=\frac{x^2}{x^2}+\frac{y^2}{x^2}$

$\begin{aligned} & \frac{d y}{d x}+\frac{y}{x}=1+\left(\frac{y}{x}\right)^2 \\ & \text { Let } \frac{y}{x}=t \\ & y=x t \\ & \frac{d y}{d x}=x \frac{d t}{d x}+t \\ & \therefore x \frac{d t}{d x}+t+t=1+t^2 \\ & \Rightarrow x \frac{d t}{d x}+2 t=1+t^2 \\ & \Rightarrow x \frac{d t}{d x}+t^2+1-2 t \\ & \Rightarrow x \frac{d t}{d x}=(t-1)^2 \\ & \Rightarrow \frac{d t}{(t-1)^2}=\frac{d x}{x}\end{aligned}$

Integrating both sides

$$ \begin{aligned} & \Rightarrow \int \frac{d t}{(t-1)^2}=\int \frac{d x}{x} \\ & \Rightarrow \frac{-1}{(t-1)}=\ln x+C \\ & \Rightarrow \frac{-1}{\frac{y}{x}-1}=\ln x+C \\ & \Rightarrow \frac{-x}{y-x}=\ln x+C \end{aligned} $$

Given $y(1)=0$

$$ \begin{aligned} & 1=C \\ & \Rightarrow \frac{-x}{y-x}=\ln x+1 ..........(i)\end{aligned} $$

$\therefore $ Put $x=e$

$\begin{aligned} & \frac{-e}{y-e}=1+1 \\ & \Rightarrow-e=2(y-e) \\ & \Rightarrow e=2(e-y) \\ & \Rightarrow \frac{e}{2}=e-y \\ & \Rightarrow y=e-\frac{e}{2} \Rightarrow \frac{e}{2} \Rightarrow y=\frac{e}{2} \\ & \text { Put } x=e^2 \text { in (i) } \\ & \Rightarrow \frac{-e^2}{y-e^2}=2+1\end{aligned}$

$\begin{aligned} & \Rightarrow-e^2=3\left(y-e^2\right) \\ & \Rightarrow-e^2=3 y-3 e^2 \\ & \Rightarrow 2 e^2=3 y \\ & \Rightarrow y=\frac{2}{3} e^2 \\ & \therefore \frac{2(y(e))^2}{y\left(e^2\right)}=2 \frac{\left(\frac{e}{2}\right)^2}{\frac{2}{3} e^2} \\ & \Rightarrow \frac{\frac{1}{2}}{\frac{2}{3}}=\frac{3}{4}=00.75\end{aligned}$

</details>

---

### Q46. (JEE ADVANCED 2025 · hard)

For all **x > 0**, let **y₁(x)**, **y₂(x)**, and **y₃(x)** be the functions satisfying

$ \frac{dy_1}{dx} - (\sin x)^2 y_1 = 0, \quad y_1(1) = 5, $ 

$ \frac{dy_2}{dx} - (\cos x)^2 y_2 = 0, \quad y_2(1) = \frac{1}{3}, $ 

$ \frac{dy_3}{dx} - \frac{(2-x^3)}{x^3} y_3 = 0, \quad y_3(1) = \frac{3}{5e}, $

respectively. Then

$ \lim\limits_{x \to 0^+} \frac{y_1(x)y_2(x)y_3(x) + 2x}{e^{3x} \sin x} $

is equal to __________________.


**Answer:** 2

---

### Q47. (JEE MAIN 2024 · medium)

Let $$\int_\limits0^x \sqrt{1-\left(y^{\prime}(t)\right)^2} d t=\int_0^x y(t) d t, 0 \leq x \leq 3, y \geq 0, y(0)=0$$. Then at $$x=2, y^{\prime \prime}+y+1$$ is equal to

A. $$\sqrt2$$
B. 2
C. 1/2
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$\int_\limits0^x \sqrt{1-\left(y^{\prime}(t)\right)^2} d t=\int_\limits0^x y(t) d t$$

Differentiating both side

$$\begin{aligned}
& \sqrt{1-\left(y^{\prime}(x)\right)^2}=y(x) \\
& \left(\frac{d y}{d x}\right)^2+y^2=1 \\
& y^{\prime 2}+y^2=1 \\
& 2 y^{\prime} y^{\prime \prime}+2 y y^{\prime}=0 \\
& y^{\prime \prime}+y=0
\end{aligned}$$

$$\therefore$$ ![](https://app-content.cdn.examgoal.net/image/1lw1mj9xg/0016d131-6a79-41e3-a383-e930f3bafac3/739e0c40-0f51-11ef-91cd-f19f7dc20f18/file-1lw1mj9xh.png)

</details>

---

### Q48. (JEE MAIN 2024 · medium)

The solution of the differential equation $$(x^2+y^2) \mathrm{d} x-5 x y \mathrm{~d} y=0, y(1)=0$$, is :

A. $$\left|x^2-4 y^2\right|^5=x^2$$
B. $$\left|x^2-2 y^2\right|^6=x$$
C. $$\left|x^2-2 y^2\right|^5=x^2$$
D. $$\left|x^2-4 y^2\right|^6=x$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \left(x^2+y^2\right) d x-5 x y d y=0 \\
& \frac{d y}{d x}=\frac{x^2+y^2}{5 x y} \\
& \text { Let } y=v x \\
& \frac{d y}{d x}=v+x \frac{d v}{d x} \\
& V+x \frac{d v}{d x}=\frac{1+v^2}{5 v} \\
& x \frac{d v}{d x}=\frac{1+v^2-5 v^2}{5 v}
\end{aligned}$$

$$\begin{aligned}
& \frac{1}{8} \int \frac{8 \times 5 v d v}{1-4 v^2}=\int \frac{d x}{x} \\
& \frac{-5}{8} \ln \left|1-4 v^2\right|=\ln |x|+\ln c \\
& \Rightarrow \frac{5}{8} \ln \frac{\left|x^2-4 y^2\right|}{x^2}+\ln |x|=\ln c \\
& \left|\frac{x^2-4 y^2}{x^2}\right|^{5 / 8}|x|=c \\
& \frac{\left|x^2-4 y^2\right|^{5 / 8}}{|x|^{\frac{1}{4}}}=c \because y(1)=0 \Rightarrow c=1 \\
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow\left|x^2-4 y^2\right|^{5 / 8}=|x|^{\frac{1}{4}} \\
& \left|x^2-4 y^2\right|^5=x^2
\end{aligned}$$

</details>

---

### Q49. (JEE MAIN 2024 · medium)

The solution curve, of the differential equation $$2 y \frac{\mathrm{d} y}{\mathrm{~d} x}+3=5 \frac{\mathrm{d} y}{\mathrm{~d} x}$$, passing through the point $$(0,1)$$ is a conic, whose vertex lies on the line :

A. $$2 x+3 y=-9$$
B. $$2 x+3 y=-6$$
C. $$2 x+3 y=9$$
D. $$2 x+3 y=6$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& 2 y \frac{d y}{d x}+3=5 \frac{d y}{d x} \\
& 2 y d y+3 d x=5 d y \\
& y^2+3 x=5 y+\left.c\right|_{(0,1)} \\
& 1+0=5+c \\
& c=-4 \\
& y^2-5 y=-3 x-4 \\
& y^2-5 y+\frac{25}{4}-\frac{25}{4}=-3 x-4 \\
& \left(y-\frac{5}{2}\right)^2=-3 x+\frac{9}{4} \\
& \left(y-\frac{5}{2}\right)^2=-3\left(x-\frac{3}{4}\right) \\
& \left(\frac{3}{4}, \frac{5}{2}\right) \text { satisfies by } 2 x+3 y=9
\end{aligned}$$

</details>

---

### Q50. (JEE MAIN 2024 · medium)

Let $$y=y(x)$$ be the solution curve of the differential equation $$\sec y \frac{\mathrm{d} y}{\mathrm{~d} x}+2 x \sin y=x^3 \cos y, y(1)=0$$. Then $$y(\sqrt{3})$$ is equal to:

A. $$\frac{\pi}{6}$$
B. $$\frac{\pi}{12}$$
C. $$\frac{\pi}{3}$$
D. $$\frac{\pi}{4}$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \sec y \frac{d y}{d x}+2 x \sin y=x^3 \cos y \\
& \Rightarrow \sec ^2 y \frac{d y}{d x}+2 x \tan y=x^3
\end{aligned}$$

Let $$z=\tan y$$

$$\begin{aligned}
& \frac{d z}{d x}=\sec ^2 y \frac{d y}{d x} \\
& \Rightarrow \frac{d z}{d x}+2 x z=x^3
\end{aligned}$$

$$\begin{aligned}
& \text { I.F. }=e^{x^2} \\
& \Rightarrow z . e^{x^2}=\int e^{x^2} \cdot x^3 d x+c
\end{aligned}$$

$$\Rightarrow \tan y \cdot e^{x^2}=\frac{1}{2}\left(x^2 e^{x^2}-e^{x^2}\right)+c$$

$$\Rightarrow \tan (0) \cdot e=\frac{1}{2}(1 \cdot e-e)+c$$

$$\Rightarrow c=0$$

$$\Rightarrow \tan y=\frac{x^2-1}{2}$$

$$f(x)=\tan ^{-1}\left(\frac{x^2-1}{2}\right) \Rightarrow f(\sqrt{3})=\frac{\pi}{4}$$

</details>

---

### Q51. (JEE MAIN 2024 · medium)

Let $$f(x)$$ be a positive function such that the area bounded by $$y=f(x), y=0$$ from $$x=0$$ to $$x=a>0$$ is $$e^{-a}+4 a^2+a-1$$. Then the differential equation, whose general solution is $$y=c_1 f(x)+c_2$$, where $$c_1$$ and $$c_2$$ are arbitrary constants, is

A. $$\left(8 e^x+1\right) \frac{d^2 y}{d x^2}-\frac{d y}{d x}=0$$
B. $$\left(8 e^x+1\right) \frac{d^2 y}{d x^2}+\frac{d y}{d x}=0$$
C. $$\left(8 e^x-1\right) \frac{d^2 y}{d x^2}-\frac{d y}{d x}=0$$
D. $$\left(8 e^x-1\right) \frac{d^2 y}{d x^2}+\frac{d y}{d x}=0$$

**Answer:** B

<details><summary>Solution</summary>

$$\int_\limits0^a f(x) d x=e^{-a}+4 a^2+a-1$$

Differentiate equation w.r.t. 'a'

$$\begin{aligned}
& f(a)=-e^{-a}+8 a+1 \\
& \Rightarrow f(x)=-e^{-x}+8 x+1
\end{aligned}$$

And $$y=c_1 f(x)+c_2$$

$$\begin{aligned}
& y=c_1\left(-e^{-x}+8 x+1\right)+c_2 \\
& y^{\prime}=c_1\left(e^{-x}+8\right) \Rightarrow c_1=\frac{y^{\prime}}{e^{-x}+8}
\end{aligned}$$

$$y^{\prime \prime}=-c_1 e^{-x}$$

put value of $$c_1$$

$$\begin{aligned}
& \frac{d^2 y}{d x^2}=\frac{-\frac{d y}{d x} \cdot e^{-x}}{\left(e^{-x}+8\right)}=\frac{\frac{d y}{d x}}{\left(1+8 e^x\right)} \\
& \Rightarrow\left(1+8 e^x\right) \frac{d^2 y}{d x^2}+\frac{d y}{d x}=1
\end{aligned}$$

</details>

---

### Q52. (JEE MAIN 2024 · medium)

Let $$y=y(x)$$ be the solution of the differential equation $$(1+y^2) e^{\tan x} d x+\cos ^2 x(1+e^{2 \tan x}) d y=0, y(0)=1$$. Then $$y\left(\frac{\pi}{4}\right)$$ is equal to

A. $$\frac{1}{e^2}$$
B. $$\frac{2}{e^2}$$
C. $$\frac{2}{e}$$
D. $$\frac{1}{e}$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \left(1+y^2\right) e^{\tan x} d x+\cos ^2 x\left(1+e^{2 \tan x}\right) d y=0 \\
& \frac{d y}{1+y^2}=-\frac{e^{\tan x} \cdot \sec ^2 x d x}{1+e^{2 \tan x}} \\
& \int \frac{d y}{1+y^2}=-\int \frac{e^{\tan x} \cdot \sec ^2 x d x}{1+e^{2 \tan x}}
\end{aligned}$$

Let $$e^{\tan x}=t$$

$$\begin{aligned}
& e^{\tan x} \cdot \sec ^2 x d x=d t \\
& \int \frac{d y}{1+y^2}=-\int \frac{d t}{1+t^2}
\end{aligned}$$

$$\begin{aligned}
& \tan ^{-1} y=-\tan ^{-1} t+c \\
& \tan ^{-1} y=-\tan ^{-1}\left(e^{\tan x}\right)+c \\
& \text { at } x=0, y=1 \\
& \tan ^{-1}(1)=-\tan ^{-1}(1)+c \\
& \frac{\pi}{4}=-\frac{\pi}{4}+c \\
& c=\frac{\pi}{2} \\
& \tan ^{-1} y=-\tan ^{-1}\left(e^{\tan x}\right)+\frac{\pi}{2}
\end{aligned}$$

Now, at $$x=\frac{\pi}{4}$$

$$\begin{aligned}
& \tan ^{-1} y=-\tan ^{-1}(e)+\frac{\pi}{2} \\
& \tan ^{-1} y=\cot ^{-1} e=\tan ^{-1} \frac{1}{e} \\
& \Rightarrow y=\frac{1}{e}
\end{aligned}$$

</details>

---

### Q53. (JEE MAIN 2024 · hard)

Suppose the solution of the differential equation $$\frac{d y}{d x}=\frac{(2+\alpha) x-\beta y+2}{\beta x-2 \alpha y-(\beta \gamma-4 \alpha)}$$ represents a circle passing through origin. Then the radius of this circle is :

A. $$\sqrt{17}$$
B. 2
C. $$\frac{\sqrt{17}}{2}$$
D. $$\frac{1}{2}$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}=\frac{(2+\alpha) x-\beta y+2}{\beta x-2 \alpha y-(\beta \gamma-4 \alpha)} \\
& \beta x d y-2 \alpha y d y-(\beta \gamma-4 \alpha) d y \\
& =2 x d x+\alpha x d x-\beta y d x+2 d x \\
& \beta \int(x d y+y d y)-\alpha y^2-(\beta \gamma-4 x) y=x^2+\frac{\alpha x^2}{2}+2 x \\
& \beta x y-\alpha y^2-(\beta \gamma-4 \alpha) y=x^2+\frac{\alpha x^2}{2}+2 x \\
& \left(1+\frac{\alpha}{2}\right) x^2+\alpha y^2-\beta x y+2 x+(\beta \gamma-4 \alpha) y=0 \\
& \because \text { this represents circle passing through origin } \\
& \Rightarrow \beta=0 \text { and } 1+\frac{\alpha}{2}=\alpha \\
& \Rightarrow \alpha=2
\end{aligned}$$

$$\begin{aligned}
& \therefore C: 2 x^2+2 y^2+2 x-8 y=0 \\
& x^2+y^2+x-4 y=0 \\
& \text { Radius }=\sqrt{\frac{1}{4}+4-0} \\
& \quad=\frac{\sqrt{17}}{2}
\end{aligned}$$

</details>

---

### Q54. (JEE MAIN 2024 · medium)

Let $$y=y(x)$$ be the solution of the differential equation $$\left(2 x \log _e x\right) \frac{d y}{d x}+2 y=\frac{3}{x} \log _e x, x>0$$ and $$y\left(e^{-1}\right)=0$$. Then, $$y(e)$$ is equal to

A. $$-\frac{3}{\mathrm{e}}$$
B. $$-\frac{3}{2 \mathrm{e}}$$
C. $$-\frac{2}{3 \mathrm{e}}$$
D. $$-\frac{2}{\mathrm{e}}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& (2 x \log x) \frac{d y}{d x}+2 y=\frac{3}{x} \log x \\
& \frac{d y}{d x}+\frac{y}{x \log x}=\frac{3}{2 x^2} \\
& I F=e^{\int \frac{1}{x \log x}}=e^{\log (\log x)}=\log x \\
& y \times \log x=\int \log x \times \frac{3}{2 x^2} d x+C \\
& y \log x=\frac{3}{2}\left[\frac{-\log x}{x}-\frac{1}{x}\right]+C \\
& y\left(e^{-1}\right)=0 \\
& \Rightarrow 0=\frac{3}{2}[e-e]+C \\
& C=0 \\
& y \log x=\frac{-3}{2}\left[\frac{\log x+1}{x}\right] \\
& y(e) \rightarrow y(e) \times 1=\frac{-3}{2}\left[\frac{1+1}{e}\right]=-\frac{3}{e}
\end{aligned}$$

</details>

---

### Q55. (JEE MAIN 2024 · medium)

Let $$y=y(x)$$ be the solution of the differential equation $$\left(1+x^2\right) \frac{d y}{d x}+y=e^{\tan ^{-1} x}$$, $$y(1)=0$$. Then $$y(0)$$ is

A. $$\frac{1}{4}\left(e^{\pi / 2}-1\right)$$
B. $$\frac{1}{2}\left(1-e^{\pi / 2}\right)$$
C. $$\frac{1}{4}\left(1-e^{\pi / 2}\right)$$
D. $$\frac{1}{2}\left(e^{\pi / 2}-1\right)$$

**Answer:** B

<details><summary>Solution</summary>

To determine $ y(0) $, we start by solving the differential equation given:

$ (1 + x^2) \frac{dy}{dx} + y = e^{\tan^{-1} x} $

First, we rewrite it in the standard form for a linear differential equation:

$ \frac{dy}{dx} + \frac{y}{1 + x^2} = \frac{e^{\tan^{-1} x}}{1 + x^2} $

Next, we find the integrating factor (I.F.):

$ \text{I.F.} = e^{\int \frac{1}{1 + x^2} dx} = e^{\tan^{-1} x} $

Multiply through by the integrating factor:

$ y \cdot e^{\tan^{-1} x} = \int e^{\tan^{-1} x} \cdot \frac{e^{\tan^{-1} x}}{1 + x^2} dx $

This simplifies to:

$ y \cdot e^{\tan^{-1} x} = \int \frac{e^{2 \tan^{-1} x}}{1 + x^2} dx $

Make the substitution $ \tan^{-1} x = t $, then $ \frac{1}{1 + x^2} dx = dt $:

$ \int e^{2t} dt = \frac{e^{2t}}{2} + \frac{C}{2} $

Rewrite in terms of $ x $:

$ y \cdot e^{\tan^{-1} x} = \frac{e^{2 \tan^{-1} x}}{2} + \frac{C}{2} $

Use the initial condition $ y(1) = 0 $:

$ 0 = \frac{e^{2 \cdot \tan^{-1} 1}}{2} + \frac{C}{2} $

Since $ \tan^{-1} 1 = \frac{\pi}{4} $:

$ 0 = \frac{e^{\pi/2}}{2} + \frac{C}{2} \implies C = -e^{\pi/2} $

Thus, the solution is:

$ y \cdot e^{\tan^{-1} x} = \frac{e^{2 \tan^{-1} x} - e^{\pi/2}}{2} $

Evaluating $ y(0) $:

$ y(0) = y \cdot 1 = \frac{1 - e^{\pi/2}}{2} $

Therefore,

$ y(0) = \frac{1}{2} (1 - e^{\pi/2}) $

Hence, the correct answer is:

Option B

$ \frac{1}{2}\left(1-e^{\pi / 2}\right) $

</details>

---

### Q56. (JEE MAIN 2024 · medium)

The differential equation of the family of circles passing through the origin and having centre at the line $$y=x$$ is :

A. $$\left(x^2-y^2+2 x y\right) \mathrm{d} x=\left(x^2-y^2+2 x y\right) \mathrm{d} y$$
B. $$\left(x^2+y^2-2 x y\right) \mathrm{d} x=\left(x^2+y^2+2 x y\right) \mathrm{d} y$$
C. $$\left(x^2+y^2+2 x y\right) \mathrm{d} x=\left(x^2+y^2-2 x y\right) \mathrm{d} y$$
D. $$\left(x^2-y^2+2 x y\right) \mathrm{d} x=\left(x^2-y^2-2 x y\right) \mathrm{d} y$$

**Answer:** D

<details><summary>Solution</summary>

Equation of circle passing through origin & having centre at the line $$y=x$$ is

![](https://app-content.cdn.examgoal.net/image/1lwegsauf/ce0513c1-e394-4ced-87e0-f3bb34e8f595/28467680-1661-11ef-a209-0180f41f1307/file-1lwegsaug.png)

$$\begin{aligned}
& (x-t)^2+(y-t)^2=2 t^2 \\
& x^2+y^2+t^2+t^2-2 t x-2 t y=2 t^2 \\
& x^2+y^2=2 t(x+y)
\end{aligned}$$

Now differentiate

$$\begin{aligned}
& 2 x+2 y y^{\prime}=2 t\left(1+y^{\prime}\right) \\
& t=\frac{x+y y^{\prime}}{1+y^{\prime}}
\end{aligned}$$

Now, $$x^2+y^2=2\left(\frac{x+y y^{\prime}}{1+y^{\prime}}\right)(x+y)$$

$$\begin{aligned}
& x^2+y^2+x^2 \frac{d y}{d x}+y^2 \frac{d y}{d x} \\
& =2\left(x^2+x y+x y \frac{d y}{d x}+y^2 \frac{d y}{d x}\right) \\
& d x\left(x^2+y^2-2 x^2-2 x y\right)=d y\left(2 x y+2 y^2-x^2-y^2\right) \\
& d x\left(x^2-y^2+2 x y\right)=d y\left(x^2-y^2-2 x y\right)
\end{aligned}$$

</details>

---

### Q57. (JEE MAIN 2024 · medium)

If $$y=y(x)$$ is the solution of the differential equation $$\frac{\mathrm{d} y}{\mathrm{~d} x}+2 y=\sin (2 x), y(0)=\frac{3}{4}$$, then $$y\left(\frac{\pi}{8}\right)$$ is equal to :

A. $$\mathrm{e}^{-\pi / 8}$$
B. $$\mathrm{e}^{\pi / 4}$$
C. $$\mathrm{e}^{-\pi / 4}$$
D. $$\mathrm{e}^{\pi / 8}$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}+2 y=\sin 2 x \\
& \text { IF }=e^{2 d x}=e^{2 x} \\
& y \cdot e^{2 x}=\int e^{2 x} \sin 2 x d x+c \\
& =\frac{e^{2 x}}{8}(2 \sin 2 x-2 \cos 2 x)+c \\
& y(0)=\frac{3}{4} \\
& \frac{3}{4}=\frac{1}{8}(-2)+c \Rightarrow c=1 \\
& \text { Put } x=\frac{\pi}{8} \\
& y=\frac{1}{8} \times 2\left(\frac{1}{\sqrt{2}}-\frac{1}{\sqrt{2}}\right)+e^{-\pi / 4} \\
& y=e^{-\pi / 4}
\end{aligned}$$

</details>

---

### Q58. (JEE MAIN 2024 · medium)

Let $$y=y(x)$$ be the solution of the differential equation $$(x^2+4)^2 d y+(2 x^3 y+8 x y-2) d x=0$$. If $$y(0)=0$$, then $$y(2)$$ is equal to

A. $$2 \pi$$
B. $$\frac{\pi}{8}$$
C. $$\frac{\pi}{16}$$
D. $$\frac{\pi}{32}$$

**Answer:** D

<details><summary>Solution</summary>

$$\frac{d y}{d x}+\frac{y\left(2 x^3+8 x\right)}{\left(x^2+4\right)^2}=\frac{2}{\left(x^2+4\right)^2}$$

$$\mathrm{IF}=e^{\int \frac{2 x^3+8 x}{\left(x^2+4\right)^2} d x}$$

$$\text { Let }\left(x^2+4\right)^2=t \quad \Rightarrow 2\left(x^2+4\right)(2 x) d x=d t$$

$$\begin{gathered}
=e^{\int \frac{d t}{2 t}}=e^{\log \sqrt{t}}=\sqrt{t}=\left(x^2+4\right) \\
\therefore \quad y\left(x^2+4\right)=\int \frac{2}{x^2+4}+c \\
\Rightarrow y\left(x^2+4\right)=\tan ^{-1}\left(\frac{x}{2}\right)+c \\
y(0)=0
\end{gathered}$$

$$\begin{aligned}
& \Rightarrow 0=0+c \quad \Rightarrow c=0 \\
& \text { put } x=2 \\
& y(8)=\frac{\pi}{4} \quad \Rightarrow \quad y=\frac{\pi}{32} \\
\end{aligned}$$

</details>

---

### Q59. (JEE MAIN 2024 · medium)

If the solution $$y=y(x)$$ of the differential equation $$(x^4+2 x^3+3 x^2+2 x+2) \mathrm{d} y-(2 x^2+2 x+3) \mathrm{d} x=0$$ satisfies $$y(-1)=-\frac{\pi}{4}$$, then $$y(0)$$ is equal to :

A. $$-\frac{\pi}{12}$$
B. $$\frac{\pi}{2}$$
C. 0
D. $$\frac{\pi}{4}$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \left(x^4+2 x^3+3 x^2+2 x+2\right) d y-\left(2 x^2+2 x+3\right) d x=0 \\
& \int d y=\int\left(\frac{2 x^2+2 x+3}{x^4+2 x^3+3 x^2+2 x+2} d x\right. \\
& \int d y=\int \frac{1}{x^2+1} d x+\int \frac{}{x^2+2 x+2} d x \\
& y=\tan ^{-1}(x)+\tan ^{-1}(1+x)+C \\
& y(-1)=\tan ^{-1}(-1)+\tan ^{-1}(1-1)+C \\
& y(-1)=-\frac{\pi}{4}+C=\left(\frac{-\pi}{4}\right)-\{\text { given }\} \\
& \Rightarrow C=0 \\
& \text { So, } y(x)=\tan ^{-1}(x)+\tan ^{-1}(1+x) \\
& y(0)=\tan ^{-1}(0)+\tan ^{-1}(1+0) \\
& y(0)=\frac{\pi}{4}
\end{aligned}$$

</details>

---

### Q60. (JEE MAIN 2024 · medium)

Let $\alpha$ be a non-zero real number. Suppose $f: \mathbf{R} \rightarrow \mathbf{R}$ is a differentiable function such that $f(0)=2$ and $\lim\limits_{x \rightarrow-\infty} f(x)=1$. If $f^{\prime}(x)=\alpha f(x)+3$, for all $x \in \mathbf{R}$, then $f\left(-\log _{\mathrm{e}} 2\right)$ is equal to :

A. 7
B. 9
C. 3
D. 5

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& f(0)=2, \lim _{x \rightarrow-\infty} f(x)=1 \\\\
& f^{\prime}(x)-x \cdot f(x)=3 \\\\
& \text { I.F }=e^{-\alpha x} \\\\
& y\left(e^{-\alpha x}\right)=\int 3 \cdot e^{-\alpha x} d x \\\\
& f(x) \cdot\left(e^{-\alpha x}\right)=\frac{3 e^{-\alpha x}}{-\alpha}+c \\\\
& x=0 \Rightarrow 2=\frac{-3}{\alpha}+c \Rightarrow \frac{3}{\alpha}=c-2 \\\\
& f(x)=\frac{-3}{\alpha}+c \cdot e^{\alpha x} \\\\
& x \rightarrow-\infty \Rightarrow 1=\frac{-3}{\alpha}+c(0) \\\\
& \alpha=-3 \therefore c=1 \\\\
& f(-\ln 2)=\frac{-3}{\alpha}+c \cdot e^{\alpha x} \\\\
& =1+e^{3 \ln 2}=9
\end{aligned}
$$

</details>

---

### Q61. (JEE MAIN 2024 · hard)

Let $y=y(x)$ be the solution of the differential equation 

$\frac{\mathrm{d} y}{\mathrm{~d} x}=2 x(x+y)^3-x(x+y)-1, y(0)=1$.

Then, $\left(\frac{1}{\sqrt{2}}+y\left(\frac{1}{\sqrt{2}}\right)\right)^2$ equals :

A. $\frac{4}{4+\sqrt{\mathrm{e}}}$
B. $\frac{3}{3-\sqrt{\mathrm{e}}}$
C. $\frac{2}{1+\sqrt{\mathrm{e}}}$
D. $\frac{1}{2-\sqrt{\mathrm{e}}}$

**Answer:** D

<details><summary>Solution</summary>

$\begin{aligned} & \frac{d y}{d x}=2 x(x+y)^3-x(x+y)-1 \\\\ & \text { Put } x+y=t \\\\ & \Rightarrow \frac{d y}{d x}=\frac{d t}{d x}-1 \\\\ & \frac{d t}{d x}-1=2 x(t)^3-x t\end{aligned}$

$\begin{aligned} \Rightarrow & \frac{d t}{2 t^3-t}=x d x \\\\ & \int \frac{1}{2 t^3-t} d t=\int x d x \\\\ \Rightarrow & \int \frac{t}{2 t^4-t^2} d t=\int x d x\end{aligned}$

$\begin{aligned} & t^2=z \\\\ & 2 t d t=d z \\\\ & \frac{1}{2} \int \frac{d z}{2 z^2-z}=\int x d x \\\\ & \ln \left|\frac{z-\frac{1}{2}}{z}\right|=x^2+c\end{aligned}$

$\ln \left|\frac{(x+y)^2-\frac{1}{2}}{(x+y)^2}\right|=x^2+c$

$y(0)=1 \Rightarrow c=\ln \left(\frac{1}{2}\right)$

$\Rightarrow \frac{(x+y)^2-\frac{1}{2}}{(x+y)^2}=e^{x^2} \times \frac{1}{2}$

$\frac{(x+y)^2-\frac{1}{2}}{(x+y)^2}=\sqrt{e} \times \frac{1}{2}$

$\Rightarrow(x+y)^2=\frac{1}{2-\sqrt{e}}$

</details>

---

### Q62. (JEE MAIN 2024 · easy)

The temperature $$T(t)$$ of a body at time $$t=0$$ is $$160^{\circ} \mathrm{F}$$ and it decreases continuously as per the differential equation $$\frac{d T}{d t}=-K(T-80)$$, where $$K$$ is a positive constant. If $$T(15)=120^{\circ} \mathrm{F}$$, then $$T(45)$$ is equal to

A. 90$$^\circ$$ F
B. 85$$^\circ$$ F
C. 80$$^\circ$$ F
D. 95$$^\circ$$ F

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{\mathrm{dT}}{\mathrm{dt}}=-\mathrm{k}(\mathrm{T}-80) \\
& \int_\limits{160}^{\mathrm{T}} \frac{\mathrm{dT}}{(\mathrm{T}-80)}=\int_\limits0^{\mathrm{t}}-\mathrm{Kdt} \\
& {[\ln |\mathrm{T}-80|]_{160}^{\mathrm{T}}=-\mathrm{kt}} \\
& \ln |\mathrm{T}-80|-\ln 80=-\mathrm{kt} \\
& \ln \left|\frac{\mathrm{T}-80}{80}\right|=-\mathrm{kt} \\
& \mathrm{T}=80+80 \mathrm{e}^{-\mathrm{kt}} \\
& 120=80+80 \mathrm{e}^{-\mathrm{k} .15} \\
& \frac{40}{80}=\mathrm{e}^{-\mathrm{k} 15}=\frac{1}{2} \\
& \therefore \mathrm{T}(45)=80+80 \mathrm{e}^{-\mathrm{k} .45} \\
& =80+80\left(\mathrm{e}^{-\mathrm{k} .15}\right)^3 \\
& =80+80 \times \frac{1}{8} \\
& =90
\end{aligned}$$

</details>

---

### Q63. (JEE MAIN 2024 · hard)

Let $$y=y(x)$$ be the solution of the differential equation $$\frac{d y}{d x}=\frac{(\tan x)+y}{\sin x(\sec x-\sin x \tan x)}, x \in\left(0, \frac{\pi}{2}\right)$$ satisfying the condition $$y\left(\frac{\pi}{4}\right)=2$$. Then, $$y\left(\frac{\pi}{3}\right)$$ is

A. $$\sqrt{3}\left(2+\log _e 3\right)$$
B. $$\sqrt{3}\left(1+2 \log _e 3\right)$$
C. $$\sqrt{3}\left(2+\log _e \sqrt{3}\right)$$
D. $$\frac{\sqrt{3}}{2}\left(2+\log _e 3\right)$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}=\frac{\sin x+y \cos x}{\sin x \cdot \cos x\left(\frac{1}{\cos x}-\sin x \cdot \frac{\sin x}{\cos x}\right)} \\
& =\frac{\sin x+y \cos x}{\sin x\left(1-\sin ^2 x\right)} \\
& \frac{d y}{d x}=\sec ^2 x+y \cdot 2(\operatorname{cosec} 2 x) \\
& \frac{d y}{d x}-2 \operatorname{cosec}(2 x) \cdot y=\sec ^2 x \\
& \frac{d y}{d x}+p \cdot y=Q
\end{aligned}$$

$$\text { I.F. }=\mathrm{e}^{\int p \mathrm{dx}}=\mathrm{e}^{\int-2 \operatorname{cosec}(2 \mathrm{x}) \mathrm{dx}}$$

Let $$2 \mathrm{x}=\mathrm{t}$$

$$2 \frac{\mathrm{dx}}{\mathrm{dt}}=1$$

$$\mathrm{dx}=\frac{\mathrm{dt}}{2}$$

$$=\mathrm{e}^{-\int \operatorname{cosec}(\mathrm{t}) \mathrm{dt}}$$

$$=\mathrm{e}^{-\ln \left|\tan \frac{t}{2}\right|}$$

$$=\mathrm{e}^{-\ln |\tan x|}=\frac{1}{|\tan x|}$$

$$\begin{aligned}
& y(\text { IF })=\int Q(I F) d x+c \\
& \Rightarrow y \frac{1}{|\tan x|}=\int \sec ^2 x \cdot \frac{1}{|\tan x|}+c \\
& y \cdot \frac{1}{|\tan x|}=\int \frac{d t}{|t|}+c \quad \text { for } \tan x=t \\
& y \cdot \frac{1}{|\tan x|}=\ln |t|+c \\
& y=|\tan x|(\ln |\tan x|+c) \\
& \text { Put } x=\frac{\pi}{4}, y=2 \\
& 2=\ln 1+c \Rightarrow c=2 \\
& y=|\tan x|(\ln |\tan x|+2) \\
& y\left(\frac{\pi}{3}\right)=\sqrt{3}(\ln \sqrt{3}+2)
\end{aligned}$$

</details>

---

### Q64. (JEE MAIN 2024 · medium)

The solution curve of the differential equation 
$$y \frac{d x}{d y}=x\left(\log _e x-\log _e y+1\right), x>0, y>0$$ passing through the point $$(e, 1)$$ is

A. $$\left|\log _e \frac{y}{x}\right|=y^2$$
B. $$\left|\log _e \frac{y}{x}\right|=x$$
C. $$\left|\log _e \frac{x}{y}\right|=y$$
D. $$2\left|\log _e \frac{x}{y}\right|=y+1$$

**Answer:** C

<details><summary>Solution</summary>

$$\frac{\mathrm{dx}}{\mathrm{dy}}=\frac{\mathrm{x}}{\mathrm{y}}\left(\ln \left(\frac{\mathrm{x}}{\mathrm{y}}\right)+1\right)$$

Let $$\frac{x}{y}=t \Rightarrow x=t y$$

$$\begin{aligned}
& \frac{d x}{d y}=t+y \frac{d t}{d y} \\
& t+y \frac{d t}{d y}=t(\ln (t)+1)
\end{aligned}$$

$$\mathrm{y} \frac{\mathrm{dt}}{\mathrm{dy}}=\mathrm{t} \ln (\mathrm{t}) \Rightarrow \frac{\mathrm{dt}}{\mathrm{t} \ln (\mathrm{t})}=\frac{\mathrm{dy}}{\mathrm{y}}$$

$$\Rightarrow \int \frac{\mathrm{dt}}{\mathrm{t} \cdot \ln (\mathrm{t})}=\int \frac{\mathrm{dy}}{\mathrm{y}}$$

$$\Rightarrow \int \frac{d p}{p}=\int \frac{d y}{y} \quad$$ let $$\ln t=p$$

$$\frac{1}{\mathrm{t}} \mathrm{dt}=\mathrm{dp}$$

$$\begin{aligned}
& \Rightarrow \ln p=\ln y+c \\
& \ln (\ln t)=\ln y+c \\
& \ln \left(\ln \left(\frac{x}{y}\right)\right)=\ln y+c \\
& \text { at } x=e, y=1 \\
& \ln \left(\ln \left(\frac{e}{1}\right)\right)=\ln (1)+c \Rightarrow c=0
\end{aligned}$$

$$\begin{aligned}
& \ln \left|\ln \left(\frac{x}{y}\right)\right|=\ln y \\
& \left|\ln \left(\frac{x}{y}\right)\right|=e^{\ln y} \\
& \left|\ln \left(\frac{x}{y}\right)\right|=y
\end{aligned}$$

</details>

---

### Q65. (JEE MAIN 2024 · medium)

Let $$y=y(x)$$ be the solution of the differential equation $$\sec x \mathrm{~d} y+\{2(1-x) \tan x+x(2-x)\} \mathrm{d} x=0$$ such that $$y(0)=2$$. Then $$y(2)$$ is equal to:

A. $$2\{\sin (2)+1\}$$
B. 2
C. 1
D. $$2\{1-\sin (2)\}$$

**Answer:** B

<details><summary>Solution</summary>

$$\frac{d y}{d x}=2(x-1) \sin x+\left(x^2-2 x\right) \cos x$$

Now both side integrate

$$\begin{aligned}
& y(x)=\int 2(x-1) \sin x d x+\left[\left(x^2-2 x\right)(\sin x)-\int(2 x-2) \sin x d x\right] \\
& y(x)=\left(x^2-2 x\right) \sin x+\lambda \\
& y(0)=0+\lambda \Rightarrow 2=\lambda \\
& y(x)=\left(x^2-2 x\right) \sin x+2 \\
& y(2)=2
\end{aligned}$$

</details>

---

### Q66. (JEE MAIN 2024 · medium)

If $$\sin \left(\frac{y}{x}\right)=\log _e|x|+\frac{\alpha}{2}$$ is the solution of the differential equation $$x \cos \left(\frac{y}{x}\right) \frac{d y}{d x}=y \cos \left(\frac{y}{x}\right)+x$$ and $$y(1)=\frac{\pi}{3}$$, then $$\alpha^2$$ is equal to

A. 12
B. 9
C. 4
D. 3

**Answer:** D

<details><summary>Solution</summary>

Differential equation :-

$$\begin{aligned}
& x \cos \frac{y}{x} \frac{d y}{d x}=y \cos \frac{y}{x}+x \\
& \cos \frac{y}{x}\left[x \frac{d y}{d x}-y\right]=x
\end{aligned}$$

Divide both sides by $$\mathrm{x}^2$$

$$\cos \frac{y}{x}\left(\frac{x \frac{d y}{d x}-y}{x^2}\right)=\frac{1}{x}$$

Let $$\frac{y}{x}=t$$

$$\begin{aligned}
& \cos \mathrm{t}\left(\frac{\mathrm{dt}}{\mathrm{dx}}\right)=\frac{1}{\mathrm{x}} \\
& \cos \mathrm{t~dt}=\frac{1}{\mathrm{x}} \mathrm{dx}
\end{aligned}$$

Integrating both sides

$$\begin{aligned}
& \sin \mathrm{t}=\ln |\mathrm{x}|+\mathrm{c} \\
& \sin \frac{\mathrm{y}}{\mathrm{x}}=\ln |\mathrm{x}|+\mathrm{c}
\end{aligned}$$

Using $$\mathrm{y}(1)=\frac{\pi}{3}$$, we get $$\mathrm{c}=\frac{\sqrt{3}}{2}$$

So, $$\alpha=\sqrt{3} \Rightarrow \alpha^2=3$$

</details>

---

### Q67. (JEE MAIN 2024 · medium)

A function $$y=f(x)$$ satisfies $$f(x) \sin 2 x+\sin x-\left(1+\cos ^2 x\right) f^{\prime}(x)=0$$ with condition $$f(0)=0$$. Then, $$f\left(\frac{\pi}{2}\right)$$ is equal to

A. 2
B. 1
C. $$-$$1
D. 0

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}-\left(\frac{\sin 2 x}{1+\cos ^2 x}\right) y=\sin x \\
& \text { I.F. }=1+\cos ^2 x \\
& y \cdot\left(1+\cos ^2 x\right)=\int(\sin x) d x \\
& =-\cos x+C \\
& x=0, C=1 \\
& y\left(\frac{\pi}{2}\right)=1
\end{aligned}$$

</details>

---

### Q68. (JEE MAIN 2024 · medium)

If $$y=y(x)$$ is the solution curve of the differential equation $$\left(x^2-4\right) \mathrm{d} y-\left(y^2-3 y\right) \mathrm{d} x=0, x>2, y(4)=\frac{3}{2}$$ and the slope of the curve is never zero, then the value of $$y(10)$$ equals :

A. $$\frac{3}{1+(8)^{1 / 4}}$$
B. $$\frac{3}{1-(8)^{1 / 4}}$$
C. $$\frac{3}{1-2 \sqrt{2}}$$
D. $$\frac{3}{1+2 \sqrt{2}}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \left(x^2-4\right) d y-\left(y^2-3 y\right) d x=0 \\
& \Rightarrow \int \frac{d y}{y^2-3 y}=\int \frac{d x}{x^2-4} \\
& \Rightarrow \frac{1}{3} \int \frac{y-(y-3)}{y(y-3)} d y=\int \frac{d x}{x^2-4} \\
& \Rightarrow \frac{1}{3}(\ln |y-3|-\ln |y|)=\frac{1}{4} \ln \left|\frac{x-2}{x+2}\right|+C \\
& \Rightarrow \frac{1}{3} \ln \left|\frac{y-3}{y}\right|=\frac{1}{4} \ln \left|\frac{x-2}{x+2}\right|+C
\end{aligned}$$

$$\begin{aligned}
& \text { At } \mathrm{x}=4, \mathrm{y}=\frac{3}{2} \\
& \therefore \mathrm{C}=\frac{1}{4} \ln 3 \\
& \therefore \frac{1}{3} \ln \left|\frac{\mathrm{y}-3}{\mathrm{y}}\right|=\frac{1}{4} \ln \left|\frac{\mathrm{x}-2}{\mathrm{x}+2}\right|+\frac{1}{4} \ln (3) \\
& \text { At } \mathrm{x}=10 \\
& \frac{1}{3} \ln \left|\frac{\mathrm{y}-3}{\mathrm{y}}\right|=\frac{1}{4} \ln \left|\frac{2}{3}\right|+\frac{1}{4} \ln (3) \\
& \ln \left|\frac{\mathrm{y}-3}{\mathrm{y}}\right|=\ln 2^{3 / 4}, \forall \mathrm{x}>2, \frac{\mathrm{dy}}{\mathrm{dx}}<0 \\
& \text { as } \mathrm{y}(4)=\frac{3}{2} \Rightarrow \mathrm{y} \in(0,3) \\
& -\mathrm{y}+3=8^{1 / 4} \cdot \mathrm{y} \\
& \mathrm{y}=\frac{3}{1+8^{1 / 4}}
\end{aligned}$$

</details>

---

### Q69. (JEE MAIN 2024 · medium)

Let $x=x(\mathrm{t})$ and $y=y(\mathrm{t})$ be solutions of the differential equations $\frac{\mathrm{d} x}{\mathrm{dt}}+\mathrm{a} x=0$ and $\frac{\mathrm{d} y}{\mathrm{dt}}+\mathrm{by}=0$ respectively, $\mathrm{a}, \mathrm{b} \in \mathbf{R}$. Given that $x(0)=2 ; y(0)=1$ and $3 y(1)=2 x(1)$, the value of $\mathrm{t}$, for which $x(\mathrm{t})=y(\mathrm{t})$, is :

A. $\log _{\frac{2}{3}} 2$
B. $\log _{\frac{4}{3}} 2$
C. $\log _4 3$
D. $\log _3 4$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{\mathrm{dx}}{\mathrm{dt}}+\mathrm{ax}=0 \\
& \frac{\mathrm{dx}}{\mathrm{x}}=-\mathrm{adt} \\
& \int \frac{\mathrm{dx}}{\mathrm{x}}=-\mathrm{a} \int \mathrm{dt} \\
& \ln |\mathrm{x}|=-\mathrm{at}+\mathrm{c} \\
& \mathrm{at} \mathrm{t}=0, \mathrm{x}=2 \\
& \ln 2=0+\mathrm{c} \\
& \ln \mathrm{x}=-\mathrm{at}+\ln 2 \\
& \frac{\mathrm{x}}{2}=\mathrm{e}^{-\mathrm{at}} \\
& \mathrm{x}=2 \mathrm{e}^{-\mathrm{at}} \quad \text{.... (i)}
\end{aligned}$$

$$\begin{aligned}
& \frac{d y}{d t}+b y=0 \\
& \frac{d y}{y}=-b d t \\
& \ln |y|=-b t+\lambda \\
& t=0, y=1 \\
& 0=0+\lambda \\
& y=e^{-b t} \quad \text{..... (ii)}
\end{aligned}$$

According to question

$$\begin{aligned}
& 3 \mathrm{y}(1)=2 \mathrm{x}(1) \\
& 3 \mathrm{e}^{-\mathrm{b}}=2\left(2 \mathrm{e}^{-\mathrm{a}}\right) \\
& \mathrm{e}^{\mathrm{a}-\mathrm{b}}=\frac{4}{3}
\end{aligned}$$

$$\begin{aligned}
& \text { For } x(t)=y(t) \\
& \begin{array}{r}
2 \mathrm{e}^{-a t}=e^{-b t} \\
2=e^{(a-b) t} \\
2=\left(\frac{4}{3}\right)^t \\
\log _{\frac{4}{3}} 2=t
\end{array}
\end{aligned}$$

</details>

---

### Q70. (JEE MAIN 2024 · medium)

For a differentiable function $$f: \mathbb{R} \rightarrow \mathbb{R}$$, suppose $$f^{\prime}(x)=3 f(x)+\alpha$$, where $$\alpha \in \mathbb{R}, f(0)=1$$ and $$\lim _\limits{x \rightarrow-\infty} f(x)=7$$. Then $$9 f\left(-\log _e 3\right)$$ is equal to _________.


**Answer:** 61

<details><summary>Solution</summary>

$$\begin{aligned}
& f^{\prime}(x)=3 f(x)+\alpha \\
& \Rightarrow \frac{d y}{3 y+\alpha}=d x \\
& \Rightarrow \frac{1}{3} \ln (3 y+\alpha)=x+C \\
& y(0)=1 \Rightarrow C=\frac{1}{3} \ln (3+\alpha) \\
& \frac{1}{3} \ln \left(\frac{3 y+\alpha}{3+\alpha}\right)=x \\
& \Rightarrow y=\frac{1}{3}\left((3+\alpha) e^{3 x}-\alpha\right)=f(x) \\
& \lim _{x \rightarrow-\infty} f(x)=7 \Rightarrow \alpha=-21 \\
& \Rightarrow f(x)=7-6 e^{3 x} \\
& 9 f(-\ln 3)=61
\end{aligned}$$

</details>

---

### Q71. (JEE MAIN 2024 · medium)

Let $$\alpha|x|=|y| \mathrm{e}^{x y-\beta}, \alpha, \beta \in \mathbf{N}$$ be the solution of the differential equation $$x \mathrm{~d} y-y \mathrm{~d} x+x y(x \mathrm{~d} y+y \mathrm{~d} x)=0,y(1)=2$$. Then $$\alpha+\beta$$ is equal to ________


**Answer:** 4

<details><summary>Solution</summary>

$$\begin{aligned}
& \alpha|x|=|y| e^{x y-\beta} \\
& \frac{x d y-y d x}{y^2}+\frac{x y(x d y+y d x)}{y^2}=0 \\
& -d\left(\frac{x}{y}\right)+\frac{x}{y} d(x y)=0
\end{aligned}$$

$$\begin{aligned}
& \int d(x y)=\int \frac{d\left(\frac{x}{y}\right)}{\frac{x}{y}} \\
& x y=\ln \left|\frac{x}{y}\right|+\ln c \\
& x y=\ln \left(\left|\frac{x}{y}\right| \cdot c\right) \\
& \because y(1)=2 \\
& 2=\ln \left|\frac{1}{2}\right| c \Rightarrow c=2 e^2 \\
& \therefore \quad \operatorname{solution} x y=\ln \left(\left|\frac{x}{y}\right| \cdot 2 e^2\right) \\
& e^{x y}=\frac{|x|}{|y|} \cdot 2 e^2 \\
& 2|x|=|y| e^{x y-2} \\
& \Rightarrow \alpha=2, \beta=2, \alpha+\beta=4
\end{aligned}$$

</details>

---

### Q72. (JEE MAIN 2024 · medium)

If the solution $$y(x)$$ of the given differential equation $$\left(e^y+1\right) \cos x \mathrm{~d} x+\mathrm{e}^y \sin x \mathrm{~d} y=0$$ passes through the point $$\left(\frac{\pi}{2}, 0\right)$$, then the value of $$e^{y\left(\frac{\pi}{6}\right)}$$ is equal to _________.


**Answer:** 3

<details><summary>Solution</summary>

Given the differential equation

$$\left(e^y + 1\right) \cos x \, dx + e^y \sin x \, dy = 0,$$

we aim to find the value of $ e^{y\left(\frac{\pi}{6}\right)} $ given that the solution $ y(x) $ passes through the point $\left(\frac{\pi}{2}, 0\right)$.

First, we recognize that the differential equation can be rearranged as:

$$d\left(e^y \sin x\right) + \cos x \, dx = 0.$$

Integrating this expression, we obtain:

$$ e^y \sin x + \sin x = C,$$

where $ C $ is a constant. Given that the solution passes through the point $\left(\frac{\pi}{2}, 0\right)$, we substitute these values into the equation to find $ C $:

$$ e^0 \sin\left(\frac{\pi}{2}\right) + \sin\left(\frac{\pi}{2}\right) = C \Rightarrow 1 + 1 = C \Rightarrow C = 2.$$

Thus, the equation simplifies to:

$$e^y \sin x + \sin x = 2.$$

We now need to determine the value of $ e^{y\left(\frac{\pi}{6}\right)} $. Substituting $ x = \frac{\pi}{6} $ into the equation, we get:

$$ \left(e^{y\left(\frac{\pi}{6}\right)} + 1\right) \cdot \sin\left(\frac{\pi}{6}\right) = 2.$$

Since $\sin\left(\frac{\pi}{6}\right) = \frac{1}{2}$, the equation becomes:

$$ \left(e^{y\left(\frac{\pi}{6}\right)} + 1\right) \cdot \frac{1}{2} = 2 \Rightarrow e^{y\left(\frac{\pi}{6}\right)} + 1 = 4 \Rightarrow e^{y\left(\frac{\pi}{6}\right)} = 3.$$

Therefore, the value of $ e^{y\left(\frac{\pi}{6}\right)} $ is $ 3 $.

</details>

---

### Q73. (JEE MAIN 2024 · medium)

Let $$y=y(x)$$ be the solution of the differential equation

$$\frac{\mathrm{d} y}{\mathrm{~d} x}+\frac{2 x}{\left(1+x^2\right)^2} y=x \mathrm{e}^{\frac{1}{\left(1+x^2\right)}} ; y(0)=0.$$

Then the area enclosed by the curve $$f(x)=y(x) \mathrm{e}^{-\frac{1}{\left(1+x^2\right)}}$$ and the line $$y-x=4$$ is ________.


**Answer:** 18

<details><summary>Solution</summary>

$$\frac{d y}{d x}+\frac{2 x}{\left(1+x^2\right)^2} y=x e^{\frac{1}{1+x^2}} ; y(0)=0$$

I.F. of linear differential equation,

$$\begin{aligned}
& \text { I.F. }=e^{\int \frac{2 x}{\left(1+x^2\right)^2}} d x=e^{\left(\frac{-1}{1+x^2}\right)} \\
& \Rightarrow y\left(e^{\left(\frac{-1}{1+x^2}\right)}\right)=\int x \cdot e^{\frac{1}{1+x^2}} \cdot e^{\left(\frac{-1}{1+x^2}\right)} d x \\
& =\frac{x^2}{2}+c \\
& \Rightarrow y(0)=0 \Rightarrow 0\left(e^{-1}\right)=c \Rightarrow c=0 \\
& \Rightarrow y=\frac{e^{\frac{1}{1+x^2}} \cdot x^2}{2}
\end{aligned}$$

Area between curve $$y e^{\left(\frac{-1}{1+x^2}\right)}=\frac{x^2}{2}$$ and $$y-x=4$$

$$\begin{aligned}
& \Rightarrow 2(x+4)=x^2 \Rightarrow x^2-2 x-8=0 \\
& \Rightarrow(x-4)(x+2)=0 \\
& \int_{-2}^4\left[(x+4)-\frac{x^2}{2}\right] d x=\frac{x^2}{2}+4 x-\left.\frac{x^3}{6}\right|_{-2} ^4 \\
& =\left(8+16-\frac{64}{6}\right)-\left(2-8+\frac{8}{6}\right) \\
& =30-12=18
\end{aligned}$$

</details>

---

### Q74. (JEE MAIN 2024 · hard)

Let $$y=y(x)$$ be the solution of the differential equation $$(x+y+2)^2 d x=d y, y(0)=-2$$. Let the maximum and minimum values of the function $$y=y(x)$$ in $$\left[0, \frac{\pi}{3}\right]$$ be $$\alpha$$ and $$\beta$$, respectively. If $$(3 \alpha+\pi)^2+\beta^2=\gamma+\delta \sqrt{3}, \gamma, \delta \in \mathbb{Z}$$, then $$\gamma+\delta$$ equals _________.


**Answer:** 31

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}=(x+y+z)^2 \\
& \text { Put } x+y+z=t \\
& \Rightarrow 1+\frac{d y}{d x}=\frac{d t}{d x} \\
& \text { Given DE } \Rightarrow \frac{d t}{d x}-1=t^2 \\
& \Rightarrow \frac{d t}{1+t^2}=d x \Rightarrow \tan ^{-1} t=x+c \\
& \Rightarrow x+y+z=\tan (x+c) \\
& \Rightarrow y(x)=\tan (x+c)-x-2 \\
& \because y(0)=-2 \Rightarrow-2=\tan c-0-2 \\
& \qquad \Rightarrow c=0 \\
& \Rightarrow y(x)=\tan x-x-2 \\
& \frac{d y}{d x}=\sec ^2 x-1 \geq 0
\end{aligned}$$

$$\Rightarrow y(x)$$ is increasing if $$x \in\left(0, \frac{\pi}{3}\right)$$

$$\begin{aligned}
& \Rightarrow \alpha=y\left(\frac{\pi}{3}\right), \beta=y(0) \\
& \Rightarrow \alpha=-\frac{\pi}{3}-2+\sqrt{3} \text { and } \beta=-2
\end{aligned}$$

Now, $$(3 \alpha+\pi)^2+\beta^2=(6+3 \sqrt{3})^2+(-2)^2$$

$$=67-36 \sqrt{3}=y+\delta \sqrt{3}$$.

$$\Rightarrow \gamma+\delta=31$$

</details>

---

### Q75. (JEE MAIN 2024 · medium)

Let the solution $$y=y(x)$$ of the differential equation $$\frac{\mathrm{d} y}{\mathrm{~d} x}-y=1+4 \sin x$$ satisfy $$y(\pi)=1$$. Then $$y\left(\frac{\pi}{2}\right)+10$$ is equal to __________.


**Answer:** 7

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}-y=1+4 \sin x \\
& \text { Integrating factor }=e^{-\int d x}=e^{-x}
\end{aligned}$$

Solution is $$y e^{-x}=\int(1+4 \sin x) e^{-x} d x$$

$$\begin{aligned}
& =-e^{-x}+2 \cdot e^{-x}(-\sin x-\cos x)+C \\
y(\pi) & =1 \Rightarrow C=0
\end{aligned}$$

Hence $$y(x)=-1-2(\sin x+\cos x)$$

$$y\left(\frac{\pi}{2}\right)+10=7$$

</details>

---

### Q76. (JEE MAIN 2024 · medium)

If $\frac{\mathrm{d} x}{\mathrm{~d} y}=\frac{1+x-y^2}{y}, x(1)=1$, then $5 x(2)$ is equal to __________.


**Answer:** 5

<details><summary>Solution</summary>

$\frac{d x}{d y}-\frac{x}{y}=\frac{1-y^2}{y}$

Integrating factor $=\mathrm{e}^{\int-\frac{1}{y} d y}=\frac{1}{y}$

$\begin{aligned} & x \cdot \frac{1}{y}=\int \frac{1-y^2}{y^2} d y \\\\ & \frac{x}{y}=\frac{-1}{y}-y+c \\\\ & x=-1-y^2+c y\end{aligned}$

$\begin{aligned} & x(1)=1 \\\\ & 1=-1-1+c \Rightarrow c=3 \\\\ & x=-1-y^2+3 y \\\\ & 5 x(2)=5(-1-4+6) \\\\ & =5\end{aligned}$

</details>

---

### Q77. (JEE MAIN 2024 · medium)

If $x=x(t)$ is the solution of the differential equation $(t+1) \mathrm{d} x=\left(2 x+(t+1)^4\right) \mathrm{dt}, x(0)=2$, then, $x(1)$ equals _________.


**Answer:** 14

<details><summary>Solution</summary>

$\begin{aligned} & (\mathrm{t}+1) \mathrm{dx}=\left(2 \mathrm{x}+(\mathrm{t}+1)^4\right) \mathrm{dt} \\\\ & \frac{\mathrm{dx}}{\mathrm{dt}}=\frac{2 \mathrm{x}+(\mathrm{t}+1)^4}{\mathrm{t}+1} \\\\ & \frac{\mathrm{dx}}{\mathrm{dt}}-\frac{2 \mathrm{x}}{\mathrm{t}+1}=(\mathrm{t}+1)^3\end{aligned}$

$I.F=e^{-\int \frac{2}{t+1} d t}=e^{-2 \ln (t+1)}=\frac{1}{(t+1)^2}$

$\begin{aligned} & \frac{x}{(t+1)^2}=\int \frac{1}{(t+1)^2}(t+1)^3 d t+C\end{aligned}$

$\frac{x}{(t+1)^2}=\frac{t^2}{2}+t+C$

Now $x(0)=2$

$$
\begin{aligned}
& \Rightarrow C=2 \\\\
& \therefore x=\left(\frac{t^2}{2}+t+2\right)(t+1)^2 \\\\
& x(1)=\left(\frac{1}{2}+1+2\right)(1+1)^2 \\\\
& =\frac{7}{2} \times 4=14
\end{aligned}
$$

</details>

---

### Q78. (JEE MAIN 2024 · hard)

Let $$y=y(x)$$ be the solution of the differential equation 

$$\sec ^2 x d x+\left(e^{2 y} \tan ^2 x+\tan x\right) d y=0,0< x<\frac{\pi}{2}, y(\pi / 4)=0$$. 

If $$y(\pi / 6)=\alpha$$, then $$e^{8 \alpha}$$ is equal to ____________.


**Answer:** 9

<details><summary>Solution</summary>

$$\begin{aligned}
& \sec ^2 x \frac{d x}{d y}+e^{2 y} \tan ^2 x+\tan x=0 \\
& \left(\text { Put } \tan x=t \Rightarrow \sec ^2 x \frac{d x}{d y}=\frac{d t}{d y}\right) \\
& \frac{d t}{d y}+e^{2 y} \times t^2+t=0 \\
& \frac{d t}{d y}+t=-t^2 \cdot e^{2 y} \\
& \frac{1}{t^2} \frac{d t}{d y}+\frac{1}{t}=-e^{2 y} \\
& \left(\text { Put } \frac{1}{t}=u \frac{-1}{t^2} \frac{d t}{d y}=\frac{d u}{d y}\right) \\
& \frac{-d u}{d y}+u=-e^{2 y} \\
& \frac{d u}{d y}-u=e^{2 y} \\
& \text { I.F. }=e^{-\int d y}=e^{-y} \\
& u e^{-y}=\int e^{-y} \times e^{2 y} d y \\
& \frac{1}{\tan x} \times e^{-y}=e^y+c \\
& x=\frac{\pi}{4}, y=0, c=0 \\
& \begin{aligned}
& \mathrm{x}=\frac{\pi}{6}, \quad \mathrm{y}=\alpha \\
& \sqrt{3} \mathrm{e}^{-\alpha}=\mathrm{e}^\alpha+0 \\
& \mathrm{e}^{2 \alpha}=\sqrt{3} \\
& \mathrm{e}^{8 \alpha}=9
\end{aligned}
\end{aligned}$$

</details>

---

### Q79. (JEE MAIN 2024 · hard)

Let $$Y=Y(X)$$ be a curve lying in the first quadrant such that the area enclosed by the line $$Y-y=Y^{\prime}(x)(X-x)$$ and the co-ordinate axes, where $$(x, y)$$ is any point on the curve, is always $$\frac{-y^2}{2 Y^{\prime}(x)}+1, Y^{\prime}(x) \neq 0$$. If $$Y(1)=1$$, then $$12 Y(2)$$ equals __________.


**Answer:** 20

<details><summary>Solution</summary>

$$\mathrm{A}=\frac{1}{2}\left(\frac{-\mathrm{y}}{\mathrm{Y}^{\prime}(\mathrm{x})}+\mathrm{x}\right)(\mathrm{y}-\mathrm{xY} / \mathrm{x})=\frac{-\mathrm{y}^2}{2 \mathrm{Y}^{\prime}(\mathrm{x})}+1$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsoxkuuf/8206ce56-06e1-4b71-9f96-f1cdb4f19baf/cd6cd370-ccf1-11ee-a330-494dca5e9a63/file-6y3zli1lsoxkuug.png)

$$\Rightarrow\left(-y+x Y^{\prime}(x)\right)\left(y-x Y^{\prime}(x)\right)=-y^2+2 Y^{\prime}(x)$$

$$\begin{aligned}
-y^2+x y Y^{\prime}(x)+x y Y^{\prime}(x) & -x^2\left[Y^{\prime}(x)\right]^2 \\
= & -y^2+2 Y^{\prime}(x)
\end{aligned}$$

$$\begin{aligned}
& 2 x y-x^2 Y^{\prime}(x)=2 \\
& \frac{d y}{d x}=\frac{2 x y-2}{x^2} \\
& \frac{d y}{d x}-\frac{2}{x} y=\frac{-2}{x^2} \\
& \text { I.F. }=e^{-2 \ln x}=\frac{1}{x^2} \\
& y \cdot \frac{1}{x^2}=\frac{2}{3} x^{-3}+c \\
& \text { Put } x=1, y=1 \\
& 1=\frac{2}{3}+c \Rightarrow c=\frac{1}{3} \\
& Y=\frac{2}{3} \cdot \frac{1}{X}+\frac{1}{3} X^2 \\
\Rightarrow \quad & 12 Y(2)=\frac{5}{3} \times 12=20
\end{aligned}$$

</details>

---

### Q80. (JEE MAIN 2024 · medium)

Let $$y=y(x)$$ be the solution of the differential equation $$\left(1-x^2\right) \mathrm{d} y=\left[x y+\left(x^3+2\right) \sqrt{3\left(1-x^2\right)}\right] \mathrm{d} x, -1< x<1, y(0)=0$$. If $$y\left(\frac{1}{2}\right)=\frac{\mathrm{m}}{\mathrm{n}}, \mathrm{m}$$ and $$\mathrm{n}$$ are co-prime numbers, then $$\mathrm{m}+\mathrm{n}$$ is equal to __________.


**Answer:** 97

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}-\frac{x y}{1-x^2}=\frac{\left(x^3+2\right) \sqrt{3\left(1-x^2\right)}}{1-x^2} \\
& \mathrm{IF}=e^{-\int \frac{x}{1-x^2} d x}=e^{+\frac{1}{2} \ln \left(1-x^2\right)}=\sqrt{1-x^2} \\
& y \sqrt{1-x^2}=\sqrt{3} \int\left(x^3+2\right) d x \\
& y \sqrt{1-x^2}=\sqrt{3}\left(\frac{x^4}{4}+2 x\right)+c \\
& \Rightarrow y(0)=0 \quad \therefore c=0\\
& y\left(\frac{1}{2}\right)=\frac{65}{32}=\frac{m}{n} \\
& m+n=97
\end{aligned}$$

</details>

---

### Q81. (JEE MAIN 2024 · medium)

If the solution curve $$y=y(x)$$ of the differential equation $$\left(1+y^2\right)\left(1+\log _{\mathrm{e}} x\right) d x+x d y=0, x > 0$$ passes through the point $$(1,1)$$ and $$y(e)=\frac{\alpha-\tan \left(\frac{3}{2}\right)}{\beta+\tan \left(\frac{3}{2}\right)}$$, then $$\alpha+2 \beta$$ is _________.


**Answer:** 3

<details><summary>Solution</summary>

$$\begin{aligned}
& \int\left(\frac{1}{x}+\frac{\ln x}{x}\right) d x+\int \frac{d y}{1+y^2}=0 \\
& \ln x+\frac{(\ln x)^2}{2}+\tan ^{-1} y=C
\end{aligned}$$

Put $$x=y=1$$

$$\begin{aligned}
& \therefore C=\frac{\pi}{4} \\
& \Rightarrow \ln x+\frac{(\ln x)^2}{2}+\tan ^{-1} y=\frac{\pi}{4}
\end{aligned}$$

Put $$x=e$$

$$\begin{aligned}
& \Rightarrow \mathrm{y}=\tan \left(\frac{\pi}{4}-\frac{3}{2}\right)=\frac{1-\tan \frac{3}{2}}{1+\tan \frac{3}{2}} \\
& \therefore \alpha=1, \beta=1 \\
& \Rightarrow \alpha+2 \beta=3
\end{aligned}$$

</details>

---

### Q82. (JEE MAIN 2024 · medium)

If the solution curve, of the differential equation $$\frac{\mathrm{d} y}{\mathrm{~d} x}=\frac{x+y-2}{x-y}$$ passing through the point $$(2,1)$$ is $$\tan ^{-1}\left(\frac{y-1}{x-1}\right)-\frac{1}{\beta} \log _{\mathrm{e}}\left(\alpha+\left(\frac{y-1}{x-1}\right)^2\right)=\log _{\mathrm{e}}|x-1|$$, then $$5 \beta+\alpha$$ is equal to __________.


**Answer:** 11

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{d y}{d x}=\frac{x+y-2}{x-y} \\
& \mathrm{x}=\mathrm{X}+\mathrm{h}, \mathrm{y}=\mathrm{Y}+\mathrm{k} \\
& \frac{d Y}{d X}=\frac{X+Y}{X-Y} \\
& \left.\begin{array}{l}
\mathrm{h}+\mathrm{k}-2=0 \\
\mathrm{~h}-\mathrm{k}=0
\end{array}\right\} \mathrm{h}=\mathrm{k}=1 \\
& \mathrm{Y}=\mathrm{vX} \\
& v+\frac{d v}{d X}=\frac{1+v}{1-v} \Rightarrow X-\frac{d v}{d X}=\frac{1+v^2}{1-v} \\
&
\end{aligned}$$

$$\begin{aligned}
& \frac{1-v}{1+v^2} d v=\frac{d X}{X} \\
& \tan ^{-1} v-\frac{1}{2} \ln \left(1+v^2\right)=\ln |X|+C
\end{aligned}$$

As curve is passing through $$(2,1)$$

$$\begin{aligned}
& \tan ^{-1}\left(\frac{y-1}{x-1}\right)-\frac{1}{2} \ln \left(1+\left(\frac{y-1}{x-1}\right)^2\right)=\ln |x-1| \\
& \therefore \alpha=1 \text { and } \beta=2 \\
& \Rightarrow 5 \beta+\alpha=11
\end{aligned}$$

</details>

---

### Q83. (JEE MAIN 2024 · medium)

If the solution of the differential equation 

$(2 x+3 y-2) \mathrm{d} x+(4 x+6 y-7) \mathrm{d} y=0, y(0)=3$, is 

$\alpha x+\beta y+3 \log _e|2 x+3 y-\gamma|=6$, then $\alpha+2 \beta+3 \gamma$ is equal to ____________.


**Answer:** 29

<details><summary>Solution</summary>

$$\begin{array}{ll}
2 x+3 y-2=t & 4 x+6 y-4=2 t \\
2+3 \frac{d y}{d x}=\frac{d t}{d x} & 4 x+6 y-7=2 t-3
\end{array}$$

$$\begin{aligned}
& \frac{d y}{d x}=\frac{-(2 x+3 y-2)}{4 x+6 y-7} \\
& \frac{d t}{d x}=\frac{-3 t+4 t-6}{2 t-3}=\frac{t-6}{2 t-3} \\
& \int \frac{2 t-3}{t-6} d t=\int d x \\
& \int\left(\frac{2 t-12}{t-6}+\frac{9}{t-6}\right) \cdot d t=x \\
& 2 t+9 \ln (t-6)=x+c \\
& 2(2 x+3 y-2)+9 \ln (2 x+3 y-8)=x+c \\
& x=0, y=3 \\
& c=14 \\
& 4 x+6 y-4+9 \ln (2 x+3 y-8)=x+14 \\
& x+2 y+3 \ln (2 x+3 y-8)=6 \\
& \alpha=1, \beta=2, \gamma=8 \\
& \alpha+2 \beta+3 \gamma=1+4+24=29
\end{aligned}$$

</details>

---

### Q84. (JEE ADVANCED 2024 · hard)

Let $f(x)$ be a continuously differentiable function on the interval $(0, \infty)$ such that $f(1)=2$ and

$$ \lim\limits_{t \rightarrow x} \frac{t^{10} f(x)-x^{10} f(t)}{t^9-x^9}=1 $$

for each $x>0$. Then, for all $x>0, f(x)$ is equal to :

A. $\frac{31}{11 x}-\frac{9}{11} x^{10}$
B. $\frac{9}{11 x}+\frac{13}{11} x^{10}$
C. $\frac{-9}{11 x}+\frac{31}{11} x^{10}$
D. $\frac{13}{11 x}+\frac{9}{11} x^{10}$

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & \lim _{1 \rightarrow x} \frac{t^{10} f(x)-x^{10} f(t)}{t^9-x^9}=1 \\\\ & \Rightarrow \lim _{1 \rightarrow x} \frac{10 t^9 f(x)-x^{10} f^{\prime}(t)}{9 t^8}=1 \\\\ & \Rightarrow 10 x f(x)-x^2 f^{\prime}(x)=9 \\\\ & \Rightarrow x^2 f^{\prime}(x)=10 x f(x)-9 \\\\ & \Rightarrow f^{\prime}(x)=\frac{10 f(x)}{x}-\frac{9}{x^2} \\\\ & \Rightarrow \frac{d y}{d x}-\frac{10}{x} y=-\frac{9}{x^2} \\\\ & \Rightarrow y \cdot \frac{1}{x^{10}}=\int-\frac{9}{x^2} \cdot \frac{1}{x^{10}} d x \\\\ & \Rightarrow \frac{y}{x^{10}}=\frac{9}{11 x^{11}}+c \\\\ & \because f(1)=2 \Rightarrow \frac{2}{1}=\frac{9}{11}+c \Rightarrow c=\frac{13}{11} \\\\ & \therefore f(x)=\frac{9}{11 x}+\frac{13}{11} x^{10} \end{aligned} $$

$\Rightarrow$ Option (B) is correct.

</details>

---

### Q85. (JEE MAIN 2023 · hard)

Let $x=x(y)$ be the solution of the differential equation

$2(y+2) \log _{e}(y+2) d x+\left(x+4-2 \log _{e}(y+2)\right) d y=0, y>-1$

with $x\left(e^{4}-2\right)=1$. Then $x\left(e^{9}-2\right)$ is equal to :

A. $\frac{4}{9}$
B. $\frac{32}{9}$
C. $\frac{10}{3}$
D. 3

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& 2(y+2) \ln (y+2) d x+(x+4-2 \ln (y+2)) d y=0 \\\\
& 2 \ln (y+2)+(x+4-2 \ln (y+2)) \frac{1}{y+2} \cdot \frac{d y}{d x}=0 \\\\
& \text { let, } \ln (y+2)=t \\\\
& \frac{1}{y+2} \cdot \frac{d y}{d x}=\frac{d t}{d x} \\\\
& 2 t+(x+4-2 t) \cdot \frac{d t}{d x}=0 \\\\
& (x+4-2 t) \frac{d t}{d x}=-2 t \\\\
& \frac{d x}{d t}=\frac{2 t-4-x}{2 t} \\\\
& \frac{d x}{d t}+\frac{x}{2 t}=\frac{2 t-4}{2 t}
\end{aligned}
$$

$$
\begin{aligned}
& x \cdot t^{1 / 2}=\int \frac{2 t-4}{2 t} \cdot t^{1 / 2} \cdot d t \\\\
& x \cdot t^{1 / 2}=\int\left(t^{1 / 2}-\frac{2}{t^{1 / 2}}\right) \cdot d t \\\\
& =\frac{t^{\frac{3}{2}}}{\frac{3}{2}}-2 \cdot \frac{t^{\frac{1}{2}}}{\frac{1}{2}}+C \\\\
& x \cdot t^{\frac{1}{2}}=\frac{2 t^{\frac{3}{2}}}{3}-4 \mathrm{t}^{\frac{1}{2}}+C \\\\
& x=\frac{2}{3} \cdot \mathrm{t}-4+\mathrm{C} \cdot \mathrm{t}^{\frac{-1}{2}} \\\\
& x=\frac{2}{3} \ln (\mathrm{y}+2)-4+C \cdot(\ln (\mathrm{y}+2))^{\frac{-1}{2}}
\end{aligned}
$$

Put $y=e^4-2, x=1$

$$
\begin{aligned}
& 1=\frac{2}{3} \times 4-4+C \times \frac{1}{2} \\\\
& \frac{C}{2}=5-\frac{8}{3}=\frac{7}{3} \\\\
& C=\frac{14}{3} \\\\
& x=\frac{2}{3} \times 9-4+\frac{14}{3} \times \frac{1}{3} \\\\
& =2+\frac{14}{9} \\\\
& =\frac{32}{9}
\end{aligned}
$$

</details>

---

### Q86. (JEE MAIN 2023 · easy)

Let $$y=y_{1}(x)$$ and $$y=y_{2}(x)$$ be the solution curves of the differential equation $$\frac{d y}{d x}=y+7$$ with initial conditions $$y_{1}(0)=0$$ and $$y_{2}(0)=1$$ respectively. Then the curves $$y=y_{1}(x)$$ and $$y=y_{2}(x)$$ intersect at

A. no point
B. two points
C. infinite number of points
D. one point

**Answer:** A

<details><summary>Solution</summary>

The given differential equation is

$$\frac{d y}{d x} = y + 7$$

This is a first order linear differential equation and can be solved using an integrating factor. 

Rearrange the equation to the standard form of a linear differential equation :

$$\frac{d y}{d x} - y = 7$$

The integrating factor is $e^{-\int dx} = e^{-x}$.

Multiplying each side of the equation by the integrating factor gives :

$$e^{-x} \frac{d y}{d x} - e^{-x} y = 7e^{-x}$$

The left-hand side of the equation is the derivative of $(e^{-x}y)$ with respect to $x$. So we can write the equation as :

$$\frac{d}{d x}(e^{-x}y) = 7e^{-x}$$

Integrate both sides with respect to $x$ :

$$e^{-x}y = -7e^{-x} + C$$

Multiply both sides by $e^{x}$ to isolate $y$ :

$$y = -7 + Ce^{x}$$

So, the general solution to the differential equation is $y = -7 + Ce^{x}$.

Now, let's apply the initial conditions to find the particular solutions :

For $y_{1}(0)=0$, we substitute into the general solution and solve for $C$ :

$$0 = -7 + C$$

So, $C = 7$, and the solution for $y_{1}$ is $y_{1}(x) = 7e^{x} - 7$.

For $y_{2}(0)=1$, again substitute into the general solution:

$$1 = -7 + C$$

So, $C = 8$, and the solution for $y_{2}$ is $y_{2}(x) = 8e^{x} - 7$.

The two curves intersect when $y_{1}(x) = y_{2}(x)$. Setting these equal and solving for $x$ gives :

$$7e^{x} - 7 = 8e^{x} - 7$$

$$e^{x} = 0$$

But $e^{x} = 0$ has no solution, because the exponential function never equals zero.

So, the curves $y=y_{1}(x)$ and $y=y_{2}(x)$ do not intersect at any point.

</details>

---

### Q87. (JEE MAIN 2023 · medium)

Let $$y=y(x), y > 0$$, be a solution curve of the differential equation $$\left(1+x^{2}\right) \mathrm{d} y=y(x-y) \mathrm{d} x$$. If $$y(0)=1$$ and $$y(2 \sqrt{2})=\beta$$, then

A. $$e^{\beta^{-1}}=e^{-2}(3+2 \sqrt{2})$$
B. $$e^{3 \beta^{-1}}=e(5+\sqrt{2})$$
C. $$e^{3 \beta^{-1}}=e(3+2 \sqrt{2})$$
D. $$e^{\beta^{-1}}=e^{-2}(5+\sqrt{2})$$

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \left(1+x^2\right) d y=y(x-y) d x \\\\
& y(0)=1 \cdot y(2 \sqrt{2})=\beta \\\\
& \frac{d y}{d x}=\frac{y x-y^2}{1+x^2} \\\\
& \frac{d y}{d x}+y\left(\frac{-x}{1+x^2}\right)=\left(\frac{-1}{1+x^2}\right) y^2 \\\\
& \frac{1}{y^2} \frac{d y}{d x}+\frac{1}{y}\left(\frac{-x}{1+x^2}\right)=\frac{-1}{1+x^2} \\\\
& \text { put } \frac{1}{y}=t \text { then } \frac{-1}{y^2} \frac{d y}{d x}=\frac{d t}{d x}
\end{aligned}
$$

$$
\frac{\mathrm{dt}}{\mathrm{dx}}+\mathrm{t} \frac{\mathrm{x}}{1+\mathrm{x}^2}=\frac{1}{1+\mathrm{x}^2}
$$

$$
\text { I.F }=\mathrm{e}^{\int \frac{\mathrm{x}}{1+\mathrm{x}^2} \mathrm{dx}}=\mathrm{e}^{\frac{1}{2} \ln \left(1+\mathrm{x}^2\right)}=\sqrt{1+\mathrm{x}^2}
$$

$$
t \sqrt{1+x^2}=\int \frac{\sqrt{1+x^2}}{1+x^2} d x
$$

$$
\begin{aligned}
& \frac{1}{y} \sqrt{1+x^2}=\int \frac{1}{\sqrt{1+x^2}} d x \\\\
& \frac{1}{y} \sqrt{1+x^2}=\ln \left(x+\sqrt{x^2+1}\right)+C \\\\
& \because  y(0)=1 \Rightarrow C=1 \\\\
& \frac{1}{y} \sqrt{1+x^2}=\ln \left(x+\sqrt{x^2+1}\right)+1 \\\\
& \text { For } y=2 \sqrt{2} \\\\
& \frac{3}{y}=\ln |2 \sqrt{2}+3|+1
\end{aligned}
$$

$$
\begin{gathered}
y=\beta=\frac{3}{1+\ln |2 \sqrt{2}+3|} \\\\
\Rightarrow 3 \beta^{-1}=1+\ln |2 \sqrt{2}+3|
\end{gathered}
$$

Isolating the term $e^{3 \beta^{-1}}$, we get :

$$e^{3 \beta^{-1}} = e^{1+\ln |2 \sqrt{2}+3|}.$$

This can be simplified using the rule $e^{a+b} = e^a e^b$ to :

$$e^{3 \beta^{-1}} = e \cdot e^{\ln |2 \sqrt{2}+3|}.$$

Since $e^{\ln(x)} = x$ for any $x$, this simplifies to :

$$e^{3 \beta^{-1}} = e |2 \sqrt{2}+3|.$$

Using the given value of $\beta$, which is $\frac{3}{1+\ln |2 \sqrt{2}+3|}$, we find :

$$e^{3 \beta^{-1}} = e |2 \sqrt{2}+3| = e (2\sqrt{2} + 3),$$

Since $2\sqrt{2}+3$ is positive and so the absolute value does not affect the result.

</details>

---

### Q88. (JEE MAIN 2023 · medium)

Let $$y=y(x)$$ be the solution of the differential equation $$\frac{d y}{d x}+\frac{5}{x\left(x^{5}+1\right)} y=\frac{\left(x^{5}+1\right)^{2}}{x^{7}}, x > 0$$. If $$y(1)=2$$, then $$y(2)$$ is equal to :

A. $$\frac{693}{128}$$
B. $$\frac{697}{128}$$
C. $$\frac{637}{128}$$
D. $$\frac{679}{128}$$

**Answer:** A

<details><summary>Solution</summary>

I.F $=\mathrm{e}^{\int \frac{5 \mathrm{dx}}{\mathrm{x}\left(\mathrm{x}^5+1\right)}}=\mathrm{e}^{\int \frac{5 \mathrm{x}^{-6} \mathrm{dx}}{\left(\mathrm{x}^{-5}+1\right)}}$

Put, $1+\mathrm{x}^{-5}=\mathrm{t} \Rightarrow-5 \mathrm{x}^{-6} \mathrm{dx}=\mathrm{dt}$

$$ \therefore $$ $$
e^{\int-\frac{d t}{t}}=e^{-\ln t}=\frac{1}{t}=\frac{x^5}{1+x^5}
$$

$$
\begin{aligned}
y \cdot \frac{x^5}{1+x^5} & =\int \frac{x^5}{\left(1+x^5\right)} \times \frac{\left(1+x^5\right)^2}{x^7} d x \\\\
& =\int x^3 d x+\int x^{-2} d x
\end{aligned}
$$

$$
y \cdot \frac{x^5}{1+x^5}=\frac{x^4}{4}-\frac{1}{x}+c
$$

$$
\text { Given that: } x=1 \Rightarrow y=2
$$

$$
\begin{aligned}
& 2 \cdot \frac{1}{2}=\frac{1}{4}-1+\mathrm{c} \\\\
& \mathrm{c}=\frac{7}{4} \\\\
& \mathrm{y} \cdot \frac{\mathrm{x}^5}{1+\mathrm{x}^5}=\frac{\mathrm{x}^4}{4}-\frac{1}{\mathrm{x}}+\frac{7}{4} \\\\
& \text { Now put, } \mathrm{x}=2 \\\\
& \mathrm{y} \cdot\left(\frac{32}{33}\right)=\frac{21}{4} \\\\
& \mathrm{y}=\frac{693}{128}
\end{aligned}
$$

</details>

---

### Q89. (JEE MAIN 2023 · medium)

Let $$y=y(x)$$ be a solution curve of the differential equation.

$$\left(1-x^{2} y^{2}\right) d x=y d x+x d y$$.

If the line $$x=1$$ intersects the curve $$y=y(x)$$ at $$y=2$$ and the line $$x=2$$ intersects the curve $$y=y(x)$$ at $$y=\alpha$$, then a value of $$\alpha$$ is :

A. $$\frac{1+3 e^{2}}{2\left(3 e^{2}-1\right)}$$
B. $$\frac{3 e^{2}}{2\left(3 e^{2}-1\right)}$$
C. $$\frac{1-3 e^{2}}{2\left(3 e^{2}+1\right)}$$
D. $$\frac{3 e^{2}}{2\left(3 e^{2}+1\right)}$$

**Answer:** A

<details><summary>Solution</summary>

We have,

$$
\begin{aligned}
& \left(1-x^2 y^2\right) d x=y d x+x d y, y(1)=2 \\\\
& d x=\frac{y d x+x d y}{1-(x y)^2}
\end{aligned}
$$

On integrating both sides, we get

$$
\begin{aligned}
\int d x & =\int \frac{d(x y)}{1-(x y)^2} \\\\
x & =\frac{1}{2} \log \left|\frac{1+x y}{1-x y}\right|+C
\end{aligned}
$$

As, $y(1)=2$

$$
\begin{aligned}
1 & =\frac{1}{2} \log \left|\frac{1+2}{1-2}\right|+C \\\\
\Rightarrow C & =1-\frac{1}{2} \log 3
\end{aligned}
$$

Now, substitute $x=2$ as $y(2)=\alpha$

$$
2=\frac{1}{2} \log \left|\frac{1+2 \alpha}{1-2 \alpha}\right|+1-\frac{1}{2} \log 3
$$

$$
\begin{aligned}
1+\frac{1}{2} \log 3 & =\frac{1}{2} \log \left|\frac{1+2 \alpha}{1-2 \alpha}\right| \\\\
2+\log 3 & =\log \left|\frac{1+2 \alpha}{1-2 \alpha}\right|
\end{aligned}
$$

$$
\begin{aligned}
&\Rightarrow \frac{1+2 \alpha}{1-2 \alpha} \mid  =3 e^2 \\\\
&\Rightarrow \frac{1+2 \alpha}{1-2 \alpha}= \pm \frac{3 e^2}{1} \\\\
& \Rightarrow\frac{1}{2 \alpha}  =\frac{ \pm 3 e^2+1}{ \pm 3 e^2-1} \\\\
&\Rightarrow 2 \alpha=\frac{ \pm 3 e^2-1}{ \pm 3 e^2+1}
\end{aligned}
$$

$$
\begin{array}{ll}
\Rightarrow  \alpha=\frac{1}{2}\left(\frac{ \pm 3 e^2-1}{1 \pm 3 e^2}\right) \\\\
\therefore  \alpha=\frac{3 e^2-1}{2\left(1+3 e^2\right)} \text { or } \frac{3 e^2+1}{2\left(3 e^2-1\right)}
\end{array}
$$

</details>

---

### Q90. (JEE MAIN 2023 · medium)

Let $$f$$ be a differentiable function such that $${x^2}f(x) - x = 4\int\limits_0^x {tf(t)dt} $$, $$f(1) = {2 \over 3}$$. Then $$18f(3)$$ is equal to :

A. 160
B. 210
C. 150
D. 180

**Answer:** A

<details><summary>Solution</summary>

Given that

$$
x^2 f(x)-x=4 \int_0^x t f(t) d t
$$

On differentiating both sides with respect to $x$, we get

$$
\begin{array}{rlrl} 
& 2 x f(x)+x^2 f^{\prime}(x)-1  =4 x f(x) \\\\
&\Rightarrow   x^2 f^{\prime}(x)-2 x f(x)-1  =0 \\\\
&\Rightarrow   x^2 \frac{d y}{d x}-2 x y  =1 ~~~~~~~(Let, y=f(x) ]\\\\
&\frac{d y}{d x}-\frac{2}{x} y  =\frac{1}{x^2}
\end{array}
$$

On comparing above equation with 

$\frac{d y}{d x}+P y=Q$, where $P=-\frac{2}{x}, Q=\frac{1}{x^2}$ 

Now, IF $=e^{\int(-2 / x) d x}=e^{-2 \log x}=1 / x^2$

Solution is $y\left(\frac{1}{x^2}\right)=\int\left(\frac{1}{x^2}\right) \frac{1}{x^2} d x$

$$
\begin{array}{ll}
&\Rightarrow  \frac{y}{x^2}=\int \frac{1}{x^4} d x \Rightarrow \frac{y}{x^2}=-\frac{1}{3 x^3}+C \\\\
&\Rightarrow y  =-\frac{1}{3 x}+C x^2
\end{array}
$$

Given, $f(1)=\frac{2}{3}$.

So, $\frac{2}{3}=-\frac{1}{3}+C \Rightarrow C=1$

Thus, $y=f(x)=-\frac{1}{3 x}+x^2$

$$
\therefore 18 f(3)=18\left\{9-\frac{1}{9}\right\}=18 \times \frac{80}{9}=160
$$

</details>

---

### Q91. (JEE MAIN 2023 · medium)

If the solution curve $$f(x, y)=0$$ of the differential equation 

$$\left(1+\log _{e} x\right) \frac{d x}{d y}-x \log _{e} x=e^{y}, x > 0$$, 

passes through the points $$(1,0)$$ and $$(\alpha, 2)$$, then $$\alpha^{\alpha}$$ is equal to :

A. $$e^{\sqrt{2} e^{2}}$$
B. $$e^{2 e^{\sqrt{2}}}$$
C. $$e^{e^{2}}$$
D. $$e^{2 e^{2}}$$

**Answer:** D

<details><summary>Solution</summary>

We have, $\left(1+\log _e x\right) \frac{d x}{d y}-x \log _e x=e^{y}, x>0$

Put $x \log _e x=t$

$$
\begin{aligned}
& \Rightarrow  \left(x \cdot \frac{1}{x}+\log _e x\right) \frac{d x}{d y}  =\frac{d t}{d y} \\\\
& \Rightarrow  \left(1+\log _e x\right) \frac{d x}{d y}  =\frac{d t}{d y} \\\\
& \therefore  \frac{d t}{d y}-t  =e^{y}
\end{aligned}
$$

Now, IF $=e^{\int-d y}=e^{-y}$

$\begin{aligned} & \therefore \text { General solution, } t\left(e^{-y}\right)=\int\left(e^y \cdot e^{-y}\right) d y+c \\\\ & \Rightarrow t e^{-y}=\int d y+c \\\\ & \Rightarrow t e^{-y}=y+c \\\\ & \Rightarrow \left(x \log _e x\right) e^{-y}=y+c ..........(i)\end{aligned}$

Equation (i), passes through the point $(1,0)$

$$
\begin{aligned}
& \therefore 0=0+c \\\\
& \Rightarrow c=0 \\\\
& \therefore \left(x \log _e x\right) e^{-y}=y \\\\
& \Rightarrow x \log _e x=y e^y
\end{aligned}
$$

Which passes through $(\alpha, 2)$

$$
\begin{aligned}
& \therefore \alpha \log _e \alpha=2 e^2 \\\\
& \Rightarrow \log _e \alpha^\alpha=2 e^2 \\\\
& \Rightarrow \alpha^\alpha=e^{2 e^2}
\end{aligned}
$$

</details>

---

### Q92. (JEE MAIN 2023 · medium)

Let $$\alpha x=\exp \left(x^{\beta} y^{\gamma}\right)$$ be the solution of the differential equation $$2 x^{2} y \mathrm{~d} y-\left(1-x y^{2}\right) \mathrm{d} x=0, x > 0,y(2)=\sqrt{\log _{e} 2}$$. Then $$\alpha+\beta-\gamma$$ equals :

A. 1
B. 0
C. 3
D. $$-1$$

**Answer:** A

<details><summary>Solution</summary>

$\begin{aligned} & 2 x^2 y d y-\left(1-x y^2\right) d x=0 \\\\ & \Rightarrow 2 x^2 y \frac{d y}{d x}-1+x y^2=0 \\\\ & \Rightarrow 2 y \frac{d y}{d x}-\frac{1}{x^2}+\frac{y^2}{x}=0 \\\\ & \Rightarrow 2 y \frac{d y}{d x}+\frac{y^2}{x}=\frac{1}{x^2} \text { (L.D.E) } \\\\ & Let, y^2=t \Rightarrow 2 y \frac{d y}{d x}=\frac{d t}{d x} \\\\ & \frac{d t}{d x}+\frac{t}{x}=\frac{1}{x^2} \\\\ & \text { I.F }=e^{\int \frac{1}{x} d x}=x\end{aligned}$

So, the general solution is

$$
\begin{aligned}
& \Rightarrow t \times x=\int x \cdot \frac{1}{x^2} d x \\\\
& \Rightarrow y^2 \cdot x=\ln x+c \\\\
& \text { Also,y(2) }=\sqrt{\log _e 2} \\\\
& \log _e^2 2=\log _e 2+c \Rightarrow c=\log _e 2 \\\\
& \Rightarrow y^2 x=\ln x+\ln 2 \\\\
& \Rightarrow y^2 x=\ln 2 x \\\\
& 2 x=\exp \left(x^1 y^2\right)
\end{aligned}
$$

By compare it with given solution we get,

$$
\begin{aligned}
& \alpha=2,\beta=1, \gamma=2 \\\\
& \Rightarrow \alpha+\beta-\gamma=2+1-2=1
\end{aligned}
$$

</details>

---

### Q93. (JEE MAIN 2023 · hard)

The area enclosed by the closed curve $$\mathrm{C}$$ given by the differential equation 

$$\frac{d y}{d x}+\frac{x+a}{y-2}=0, y(1)=0$$ is $$4 \pi$$.

Let $$P$$ and $$Q$$ be the points of intersection of the curve $$\mathrm{C}$$ and the $$y$$-axis. If normals at $$P$$ and $$Q$$ on the curve $$\mathrm{C}$$ intersect $$x$$-axis at points $$R$$ and $$S$$ respectively, then the length of the line segment $$R S$$ is :

A. $$\frac{4 \sqrt{3}}{3}$$
B. $$2 \sqrt{3}$$
C. 2
D. $$\frac{2 \sqrt{3}}{3}$$

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& \frac{d y}{d x}+\frac{x+a}{y-2}=0 \\\\
& \frac{d y}{d x}=\frac{x+a}{2-y} \\\\
& (2-y) d y=(x+a) d x \\\\
& 2 y \frac{-y}{2}=\frac{x^2}{2}+\mathrm{ax}+\mathrm{c} \\\\
& \mathrm{a}+\mathrm{c}=-\frac{1}{2} \text { as } \mathrm{y}(1)=0 \\\\
& \mathrm{X}^2+\mathrm{y}^2+2 \mathrm{ax}-4 \mathrm{y}-1-2 \mathrm{a}=0 \\\\
& \pi \mathrm{r}^2=4 \pi \\\\
& \mathrm{r}^2=4 \\\\
& 4=\sqrt{a^2+4+1+2 a} \\\\
& (\mathrm{a}+1)^2=0
\end{aligned}
$$

$$
P, Q=(0,2 \pm \sqrt{3})
$$

Equation of normal at $\mathrm{P}, \mathrm{Q}$ are $\mathrm{y}-2=\sqrt{3}(\mathrm{x}-1)$

$$
\begin{aligned}
& \mathrm{y}-2=-\sqrt{3}(\mathrm{x}-1) \\\\
& \mathrm{R}=\left(1-\frac{2}{\sqrt{3}}, 0\right) \\\\
& \mathrm{S}=\left(1+\frac{2}{\sqrt{3}}, 0\right) \\\\
& \mathrm{RS}=\frac{4}{\sqrt{3}}=4 \frac{\sqrt{3}}{3}
\end{aligned}
$$

</details>

---

### Q94. (JEE MAIN 2023 · medium)

If $$y=y(x)$$ is the solution curve of the differential equation 

$$\frac{d y}{d x}+y \tan x=x \sec x, 0 \leq x \leq \frac{\pi}{3}, y(0)=1$$, then $$y\left(\frac{\pi}{6}\right)$$ is equal to

A. $$\frac{\pi}{12}-\frac{\sqrt{3}}{2} \log _{e}\left(\frac{2 \sqrt{3}}{e}\right)$$
B. $$\frac{\pi}{12}+\frac{\sqrt{3}}{2} \log _{e}\left(\frac{2 \sqrt{3}}{e}\right)$$
C. $$\frac{\pi}{12}+\frac{\sqrt{3}}{2} \log _{e}\left(\frac{2}{e \sqrt{3}}\right)$$
D. $$\frac{\pi}{12}-\frac{\sqrt{3}}{2} \log _{e}\left(\frac{2}{e \sqrt{3}}\right)$$

**Answer:** D

<details><summary>Solution</summary>

$\frac{d y}{d x}+y \tan x=x \sec x$

$\therefore $ I.F $=e^{\int \tan x d x}=\sec x$

$\Rightarrow y \sec x=\int x \sec ^{2} x d x$

$\Rightarrow y \sec x=x \tan x-\ln |\sec x|+c$

Given, $$
 y(0)=1
$$

$\Rightarrow 1=c$

$$ \therefore $$ $ y \sec x=x \tan x-\ln |\sec x|+1$

$\Rightarrow y=x \sin x-\cos x \ln |\sec x|+cosx$

Now, at $x=\pi / 6$, we have

$$
\begin{aligned}
& y=\frac{\pi}{12}-\frac{\sqrt{3}}{2} \log _e \frac{2}{\sqrt{3}}+\frac{\sqrt{3}}{2} \\\\
& =\frac{\pi}{12}-\frac{\sqrt{3}}{2}\left[\log _e \frac{2}{\sqrt{3}}-\log _e e\right]\\\\
&=\frac{\pi}{12}-\frac{\sqrt{3}}{2} \log _e\left(\frac{2}{e \sqrt{3}}\right)
\end{aligned}
$$

</details>

---

### Q95. (JEE MAIN 2023 · hard)

Let $y=y(x)$ be the solution of the differential equation 

$\left(3 y^{2}-5 x^{2}\right) y \mathrm{~d} x+2 x\left(x^{2}-y^{2}\right) \mathrm{d} y=0$ 

such that $y(1)=1$. Then $\left|(y(2))^{3}-12 y(2)\right|$ is equal to :

A. 64
B. $16 \sqrt{2}$
C. 32
D. $32 \sqrt{2}$

**Answer:** D

<details><summary>Solution</summary>

$\left(3 y^{2}-5 x^{2}\right) y \cdot d x+2 x\left(x^{2}-y^{2}\right) d y=0$

$$
\Rightarrow \frac{d y}{d x}=\frac{y\left(5 x^{2}-3 y^{2}\right)}{2 x\left(x^{2}-y^{2}\right)}
$$

Put $\mathrm{y}=\mathrm{mx}$

$$
\Rightarrow m+x \cdot \frac{d m}{d x}=\frac{m\left(5-3 m^{2}\right)}{2\left(1-m^{2}\right)}
$$

$$
\begin{aligned}
& x \cdot \frac{d m}{d x}=\frac{\left(5-3 m^{2}\right) m-2 m\left(1-m^{2}\right)}{2\left(1-m^{2}\right)} \\\\
& \Rightarrow \frac{\mathrm{dx}}{\mathrm{x}}=\frac{2\left(\mathrm{~m}^{2}-1\right)}{\mathrm{m}\left(\mathrm{m}^{2}-3\right)} \mathrm{dm} \\\\
& \Rightarrow \frac{d x}{x}=\left(\frac{2}{m}-\frac{\frac{4}{3}}{m}+\frac{\frac{4 m}{3}}{\mathrm{~m}^{2}-3}\right) d m
\end{aligned}
$$

$\Rightarrow \int \frac{d x}{x}=\int \frac{\left(\frac{2}{3}\right)}{m}+\int \frac{2}{3}\left(\frac{2 m}{m^{2}-3}\right) d m$

$\Rightarrow \ln |\mathrm{x}|=\frac{2}{3} \ln |\mathrm{m}|+\frac{2}{3} \ln \left|\mathrm{m}^{2}-3\right|+\mathrm{C}$

Or, $\ln |\mathrm{x}|=\frac{2}{3} \ln \left|\frac{\mathrm{y}}{\mathrm{x}}\right|+\frac{2}{3} \ln \left|\left(\frac{\mathrm{y}}{\mathrm{x}}\right)^{2}-3\right|+\mathrm{C}$

Put $(\mathrm{x}=1, \mathrm{y}=1)$ : we get $\mathrm{c}=-\frac{2}{3} \ln (2)$

$\Rightarrow \ln |\mathrm{x}|=\frac{2}{3} \ln \left|\frac{\mathrm{y}}{\mathrm{x}}\right|+\frac{2}{3} \ln \left|\left(\frac{\mathrm{y}}{\mathrm{x}}\right)^{2}-3\right|-\frac{2}{3} \ln (2)$

$\Rightarrow\left(\frac{\mathrm{y}}{\mathrm{x}}\right)\left[\left(\frac{\mathrm{y}}{\mathrm{x}}\right)^{2}-3\right]=2 .\left(\mathrm{x}^{3 / 2}\right)$ ........(1)

Put $\mathrm{x}=2$ in equation (1), we get

$\Rightarrow \mathrm{y}\left(\mathrm{y}^{2}-12\right)=4 \times 2 \times 2 \times 2 \sqrt{2}$

$\Rightarrow \mathrm{y}^{3}-12 \mathrm{y}=32 \sqrt{2}$

$\Rightarrow\left|\mathrm{y}^{3}(2)-12 \mathrm{y}(2)\right|=32 \sqrt{2}$

</details>

---

### Q96. (JEE MAIN 2023 · medium)

Let a differentiable function $$f$$ satisfy $$f(x)+\int_\limits{3}^{x} \frac{f(t)}{t} d t=\sqrt{x+1}, x \geq 3$$. Then $$12 f(8)$$ is equal to :

A. 19
B. 34
C. 17
D. 1

**Answer:** C

<details><summary>Solution</summary>

Differentiating both sides we get,

$$
\begin{aligned}
& f^{\prime}(x)+\frac{f(x)}{x}=\frac{1}{2 \sqrt{x+1}} \\\\
& \Rightarrow \frac{d y}{d x}+\frac{y}{x}=\frac{1}{2 \sqrt{x+1}} \\\\
& \Rightarrow \mathrm{IF}=x \\\\
& \Rightarrow y x=\frac{1}{2} \int \frac{x}{\sqrt{x+1}} d x+c \\\\
& \Rightarrow y x=\frac{1}{2}\left(\frac{(x+1)^{\frac{3}{2}}}{\frac{3}{2}}-2(x+1)^{\frac{1}{2}}\right)+c \\\\
& x y=\frac{1}{3}(x+1)^{\frac{3}{2}}-(x+1)^{\frac{1}{2}}+c \\\\
& f(3)=2
\end{aligned}
$$

So, $x=3, y=2$

$\Rightarrow c=\frac{16}{3}$

Now, $x=8$

$8 f(8)=\frac{27}{3}-3+\frac{16}{3}=\frac{34}{3}$

$12 f(8)=\frac{34}{3} \times \frac{12}{8}=17$

</details>

---

### Q97. (JEE MAIN 2023 · medium)

The solution of the differential equation

$\frac{d y}{d x}=-\left(\frac{x^2+3 y^2}{3 x^2+y^2}\right), y(1)=0$ is :

A. $\log _e|x+y|+\frac{x y}{(x+y)^2}=0$
B. $\log _e|x+y|-\frac{x y}{(x+y)^2}=0$
C. $\log _e|x+y|+\frac{2 x y}{(x+y)^2}=0$
D. $\log _e|x+y|-\frac{2 x y}{(x+y)^2}=0$

**Answer:** C

<details><summary>Solution</summary>

$$y = vx$$

$$v + x{{dv} \over {dx}} =  - \left( {{{1 + 3{v^2}} \over {3 + {v^2}}}} \right)$$

$$x{{dv} \over {dx}} =  - \left( {{{1 + 3{v^2}} \over {3 + {v^2}}} + v} \right)$$

$${{dv} \over {dx}} =  - \left( {{{{{(1 + v)}^3}} \over {3 + {v^2}}}} \right)$$

$$ \Rightarrow {{3 + {v^2}} \over {{{(1 + v)}^3}}} = {{ - dx} \over x}$$

$$ \Rightarrow \ln |v + 1| + {{2v} \over {{{(v + 1)}^2}}} = C - \ln |x|$$

$$x = 1,v = 0 \Rightarrow C = 0$$

$$ \Rightarrow \ln |x + y| - \ln |x| + {{2xy} \over {{{(x + y)}^2}}} =  - \ln |x|$$

</details>

---

### Q98. (JEE MAIN 2023 · medium)

Let the solution curve $$y=y(x)$$ of the differential equation 

$$
\frac{\mathrm{d} y}{\mathrm{~d} x}-\frac{3 x^{5} \tan ^{-1}\left(x^{3}\right)}{\left(1+x^{6}\right)^{3 / 2}} y=2 x \exp \left\{\frac{x^{3}-\tan ^{-1} x^{3}}{\sqrt{\left(1+x^{6}\right)}}\right\} \text { pass through the origin. Then } y(1) \text { is equal to : }
$$

A. $$\exp \left(\frac{1-\pi}{4 \sqrt{2}}\right)$$
B. $$\exp \left(\frac{4-\pi}{4 \sqrt{2}}\right)$$
C. $$\exp \left(\frac{4+\pi}{4 \sqrt{2}}\right)$$
D. $$\exp \left(\frac{\pi-4}{4 \sqrt{2}}\right)$$

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} - {{3{x^5}{{\tan }^{ - 1}}({x^3})} \over {{{(1 + {x^6})}^{{3 \over 2}}}}}y = 2x\exp \left\{ {{{{x^3} - {{\tan }^{ - 1}}{x^3}} \over {\sqrt {1 + {x^6}} }}} \right\}$$

$$IF = {e^{ - \int {{{3{x^5}{{\tan }^{ - 1}}({x^3})} \over {{{(1 + {x^6})}^{{3 \over 2}}}}}dx} }}$$

Let $${\tan ^{ - 1}}{x^3} = t \Rightarrow {{3{x^2}} \over {1 + {x^6}}}dx = dt$$

$$ \Rightarrow IF = {e^{ - \int {{{\tan t} \over {\sec t}}.t\,dt} }} = {e^{ - \int {\sin t.tdt} }} = {e^{t\cos t - \sin t}}$$

$$ \Rightarrow IF = {e^{{{{{\tan }^{ - 1}}({x^3})} \over {\sqrt {1 + {x^6}} }} - {{{x^3}} \over {\sqrt {1 + {x^6}} }}}}$$

$$\therefore$$ Solution is

$$y\,.\,{e^{{{{{\tan }^{ - 1}}{x^3}} \over {\sqrt {1 + {x^6}} }} - {{{x^3}} \over {\sqrt {1 + {x^6}} }}}} = \int {2x\,dx + c} $$

$$ \Rightarrow y\,.\,{e^{{{{{\tan }^{ - 1}}{x^3} - {x^3}} \over {\sqrt {1 + {x^6}} }}}} = {x^2} + c$$

$$y(0) = 0 \Rightarrow c = 0$$

$$x = 1$$

$$y\,.\,{e^{{{{\pi  \over 4} - 1} \over {\sqrt 2 }}}} = 1$$

$$ \Rightarrow y = {e^{{{1 - {\pi  \over 4}} \over {\sqrt 2 }}}}$$

$$ \Rightarrow y = {e^{{{4 - \pi } \over {4\sqrt 2 }}}}$$

</details>

---

### Q99. (JEE MAIN 2023 · medium)

Let $$y=y(x)$$ be the solution of the differential equation $$x{\log _e}x{{dy} \over {dx}} + y = {x^2}{\log _e}x,(x > 1)$$. If $$y(2) = 2$$, then $$y(e)$$ is equal to

A. $${{1 + {e^2}} \over 2}$$
B. $${{1 + {e^2}} \over 4}$$
C. $${{2 + {e^2}} \over 2}$$
D. $${{4 + {e^2}} \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

$$x\ln x{{dy} \over {dx}} + y = {x^2}\ln x$$

$${{dy} \over {dx}} + {1 \over {x\ln x}}\,.\,y = x$$

If $$ = {e^{\int {{1 \over {x\ln x}}dx} }} = {e^{\int {{1 \over t}dt} }}$$, where $$t = \ln x$$

$$ = {e^{\ln t}} = t = \ln x$$

$$y.\ln x = \int {x\ln x = {{{x^2}} \over 2}\ln x - \int {{{{x^2}} \over 2}\,.\,{1 \over x}} } $$

$$y\ln x = {{{x^2}} \over 2}\ln x - {{{x^2}} \over 4} + C$$ ..... (i)

$$y(2) = 2 \Rightarrow C = 1$$

Putting $$x = e$$ in (i),

$$y = {{{e^2}} \over 4} + 1 = {{4 + {e^2}} \over 4}$$

</details>

---

### Q100. (JEE MAIN 2023 · medium)

Let $$y=f(x)$$ be the solution of the differential equation $$y(x+1)dx-x^2dy=0,y(1)=e$$. Then $$\mathop {\lim }\limits_{x \to {0^ + }} f(x)$$ is equal to

A. $${e^2}$$
B. 0
C. $${1 \over {{e^2}}}$$
D. $${1 \over e}$$

**Answer:** B

<details><summary>Solution</summary>

Given,

$$y(x + 1)dx - {x^2}dy = 0$$

$$ \Rightarrow \left( {{{x + 1} \over {{x^2}}}} \right)dx = {{dy} \over y}$$

$$ \Rightarrow {1 \over x}dx + {{dx} \over {{x^2}}} = {{dy} \over y}$$

Integrating both sides, we get

$$\int {{{dx} \over x} + \int {{{dx} \over {{x^2}}} = \int {{{dy} \over y}} } } $$

$$ \Rightarrow \ln |x| - {1 \over x} = \ln |y| + C$$ ..... (1)

Given $$y(1) = e$$

$$\therefore$$ $$x = 1$$ and $$y = e$$

Putting value of x and y in equation (1), we get

$$\ln |1| - {1 \over 1} = \ln |e| + C$$

$$ \Rightarrow 0 - 1 = 1 + C$$

$$ \Rightarrow C =  - 2$$

$$\therefore$$ Equation (1) becomes,

$$\ln |x| =  - {1 \over x} = \ln |y| - 2$$

$$ \Rightarrow \ln |y| = \ln |x| - {1 \over x} + 2$$

$$ \Rightarrow y = {e^{\ln |x|}}\,.\,{e^{2 - {1 \over x}}}$$

$$ \Rightarrow y = x\,.\,{e^{2 - {1 \over x}}}$$

Now,

$$\mathop {\lim }\limits_{x \to {0^ + }} y$$

$$ = \mathop {\lim }\limits_{x \to {0^ + }} \left( {x\,.\,{e^{2 - {1 \over x}}}} \right)$$

$$ = 0\,.\,{e^{ - \alpha }}$$

$$ = 0$$

</details>

---

### Q101. (JEE MAIN 2023 · medium)

Let $$y=y(t)$$ be a solution of the differential equation $${{dy} \over {dt}} + \alpha y = \gamma {e^{ - \beta t}}$$ where, $$\alpha  > 0,\beta  > 0$$ and $$\gamma  > 0$$. Then $$\mathop {\lim }\limits_{t \to \infty } y(t)$$

A. is 0
B. is 1
C. is $$-1$$
D. does not exist

**Answer:** A

<details><summary>Solution</summary>

$\frac{d y}{d t}+\alpha y=\gamma e^{-\beta t}$

$$
\begin{aligned}
& \text { I.F. }=e^{\int \alpha d t}=e^{\alpha t} \\\\
& \Rightarrow y \cdot e^{\alpha t}=\gamma \int e^{(\alpha-\beta) t} d t=\gamma \frac{e^{(\alpha-\beta) t}}{(\alpha-\beta)}+C \\\\
& \Rightarrow y=\frac{\gamma}{(\alpha-\beta)} e^{-\beta t}+C e^{-\alpha t} \\\\
& \lim _{x \rightarrow \infty} y(t)=\lim _{x \rightarrow \infty}\left[\frac{\gamma}{(\alpha-\beta)} e^{-\beta t}+C e^{-\alpha t}\right]=0
\end{aligned}
$$

</details>

---

### Q102. (JEE MAIN 2023 · hard)

Let $$y = y(x)$$ be the solution curve of the differential equation $${{dy} \over {dx}} = {y \over x}\left( {1 + x{y^2}(1 + {{\log }_e}x)} \right),x > 0,y(1) = 3$$. Then $${{{y^2}(x)} \over 9}$$ is equal to :

A. $${{{x^2}} \over {5 - 2{x^3}(2 + {{\log }_e}{x^3})}}$$
B. $${{{x^2}} \over {3{x^3}(1 + {{\log }_e}{x^2}) - 2}}$$
C. $${{{x^2}} \over {7 - 3{x^3}(2 + {{\log }_e}{x^2})}}$$
D. $${{{x^2}} \over {2{x^3}(2 + {{\log }_e}{x^3}) - 3}}$$

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& \frac{d y}{d x}-\frac{y}{x}=y^3\left(1+\log _e x\right) \\\\
& \frac{1}{y^3} \frac{d y}{d x}-\frac{1}{x y^2}=1+\log _e x \\\\
& \text { Let }-\frac{1}{y^2}=t \Rightarrow \frac{2}{y^3} \frac{d y}{d x}=\frac{d t}{d x} \\\\
& \therefore \frac{d t}{d x}+\frac{2 t}{x}=2\left(1+\log _e x\right) \\\\
& \text { I.F. }=e^{\int \frac{2}{x} d x}=x^2 \\\\
& \frac{-x^2}{y^2}=\frac{2}{3}\left(\left(1+\log _e x\right) x^3-\frac{x^3}{3}\right)+C \\\\
& y(1)=3 \\\\
& \frac{y^2}{9}=\frac{C}{5-2 x^3\left(2+\log _e x^3\right)}
\end{aligned}
$$

</details>

---

### Q103. (JEE MAIN 2023 · medium)

Let $$y=y(x)$$ be the solution of the differential equation $$(x^2-3y^2)dx+3xy~dy=0,y(1)=1$$. Then $$6y^2(e)$$ is equal to

A. $$\frac{3}{2}\mathrm{e}^2$$
B. $$3\mathrm{e}^2$$
C. $$\mathrm{e}^2$$
D. $$2\mathrm{e}^2$$

**Answer:** D

<details><summary>Solution</summary>

Given,

$$\left( {{x^2} - 3{y^2}} \right)dx + 3xydy = 0$$

$$ \Rightarrow {x^2}dx - 3{y^2}dx + 3xydy = 0$$

$$ \Rightarrow {{{x^2}dx} \over {3xdx}} - {{3{y^2}dx} \over {3xdx}} + {{3ydy} \over {3xdx}} = 0$$

$$ \Rightarrow {x \over 3} - {{{y^2}} \over x} + y{{dy} \over {dx}} = 0$$

Let $${y^2} = t$$

$$2y{{dy} \over {dx}} = {{dt} \over {dx}}$$

$$\therefore$$ $${1 \over 2}{{dt} \over {dx}} - {t \over x} + {x \over 3} = 0$$

$$ \Rightarrow {{dt} \over {dx}} - {{2t} \over x} =  - {{2x} \over 3}$$

This is linear Differential Equation.

$$
\text { I.F. }=e^{\int-\frac{2}{x} d x}=e^{-2 \ln |x|}=e^{\ln \frac{1}{x^2}}=\frac{1}{x^2}
$$

So, $t \cdot \frac{1}{x^2}=\int \frac{1}{x^2}\left(\frac{-2 x}{3}\right) d x 
$

$\Rightarrow \frac{y^2}{x^2}=\frac{-2}{3} \ln |x|+C$ 

When, $x=1, y=1$

$$
1=\frac{-2}{3} \ln (1)+C \Rightarrow C=1 $$

$$ \therefore \frac{y^2}{x^2}=\frac{-2}{3} \ln |x|+1
$$

At $x=e, \frac{y^2(e)}{e^2}=\frac{-2}{3}+1 $

$\Rightarrow y^2(e)=\frac{e^2}{3} $

$\Rightarrow 6 y^2(e)=2 e^2$

</details>

---

### Q104. (JEE MAIN 2023 · medium)

Let $$y = y(x)$$ be the solution of the differential equation $${x^3}dy + (xy - 1)dx = 0,x > 0,y\left( {{1 \over 2}} \right) = 3 - \mathrm{e}$$. Then y (1) is equal to

A. 2 $$-$$ e
B. 3
C. 1
D. e

**Answer:** C

<details><summary>Solution</summary>

$x^{3} d y+x y d x-d x=0$

$\Rightarrow \frac{d y}{d x}=\frac{1-x y}{x^{3}}$

$\Rightarrow \frac{d y}{d x}+\frac{y}{x^{2}}=\frac{1}{x^{3}}$

I.F. $=e^{\int \frac{d x}{x^{2}}}=e^{-\frac{1}{x}}$

$\therefore \quad y e^{-\frac{1}{x}}=\int \frac{e^{-\frac{1}{x}}}{x^{3}} d x$

For RHS put $-\frac{1}{x}=t \Rightarrow \frac{d x}{x^{2}}=d t$

$\therefore y e^{-\frac{1}{x}}=-\int t e^{t} d t$

$\Rightarrow y e^{-\frac{1}{x}}=-\left[t e^{t}-e^{t}\right]+c$

$\Rightarrow y e^{-\frac{1}{x}}=\frac{e^{-\frac{1}{x}}}{x}+e^{-\frac{1}{x}}+c$

$$
\downarrow y\left(\frac{1}{2}\right)=3-e
$$

$\Rightarrow(3-e) e^{-2}=2 e^{-2}+e^{-2}+c$

$\Rightarrow \quad c=-\frac{1}{e}$

For $y(1)$ put $x=1, c=-e^{-1}$ in equation (i) we get $y e^{-1}=e^{-1}+e^{-1}-e^{-1}$

$\Rightarrow y=1$

</details>

---

### Q105. (JEE MAIN 2023 · hard)

If $$y=y(x)$$ is the solution of the differential equation 

$$\frac{d y}{d x}+\frac{4 x}{\left(x^{2}-1\right)} y=\frac{x+2}{\left(x^{2}-1\right)^{\frac{5}{2}}}, x > 1$$ such that 

$$y(2)=\frac{2}{9} \log _{e}(2+\sqrt{3}) \text { and } y(\sqrt{2})=\alpha \log _{e}(\sqrt{\alpha}+\beta)+\beta-\sqrt{\gamma}, \alpha, \beta, \gamma \in \mathbb{N} \text {, then } \alpha \beta \gamma \text { is equal to }$$ :


**Answer:** 6

<details><summary>Solution</summary>

We can solve the given differential equation using an integrating factor. 

The integrating factor is given by :

$$
\mu(x) = e^{\int \frac{4x}{x^2 - 1} dx} = e^{2\ln(x^2 - 1)} = (x^2 - 1)^2
$$ 

Multiplying both sides of the differential equation by $\mu(x)$, we get :

$$(x^2-1)^2 \frac{d y}{d x} + 4x y = \frac{x+2}{\left(x^{2}-1\right)^{\frac{1}{2}}}$$

We can rewrite the left-hand side using the product rule:

$$\frac{d}{dx} \left((x^2-1)^2 y\right) = \frac{x+2}{\left(x^{2}-1\right)^{\frac{1}{2}}}$$

Integrating both sides with respect to $x$, we get:

$$(x^2-1)^2 y = \int \frac{x+2}{\left(x^{2}-1\right)^{\frac{1}{2}}} dx = \sqrt{x^2-1}+2 \ln\left|x+\sqrt{x^2-1}\right|+C$$

where $C$ is the constant of integration. Using the initial condition $y(2) = \frac{2}{9} \log_e(2+\sqrt{3})$, we can solve for $C$:

At $x=2$,

$9 \cdot \frac{2}{9} \ln (2+\sqrt{3})=2 \ln (2+\sqrt{3})+\sqrt{3}+C$

$C=-\sqrt{3}$

At $x=\sqrt{2}$

$y(\sqrt{2})=2 \ln (1+\sqrt{2})+1-\sqrt{3}$

$\beta=1, \alpha=2, \gamma=3$

$$
\Rightarrow \alpha \beta \gamma=6
$$

</details>

---

### Q106. (JEE MAIN 2023 · hard)

Let the tangent at any point P on a curve passing through the points (1, 1) and $$\left(\frac{1}{10}, 100\right)$$, intersect positive $$x$$-axis and $$y$$-axis at the points A and B respectively. If $$\mathrm{PA}: \mathrm{PB}=1: k$$ and $$y=y(x)$$ is the solution of the differential equation $$e^{\frac{d y}{d x}}=k x+\frac{k}{2}, y(0)=k$$, then $$4 y(1)-6 \log _{\mathrm{e}} 3$$ is equal to ____________.


**Answer:** 4

<details><summary>Solution</summary>

Let the equation of tangent to the curve at $(x, y)$. 

Whose slope is $\frac{d y}{d x}$ is

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnkjbalj/b11eb6ae-312f-49ae-887d-c92b77fa1799/cc33a060-6789-11ee-b7ba-e3cd7ea3cf86/file-6y3zli1lnkjbalk.png)

$$
\begin{aligned}
&\mathrm{Y}-y=\frac{d y}{d x}(\mathrm{X}-x)\\\\
&\begin{aligned}
& \text { Putting } Y=0 \Rightarrow X=x-\frac{y}{\left(\frac{d y}{d x}\right)} \mathrm{t} \\\\
& \Rightarrow \alpha=x-\frac{y}{\left(\frac{d y}{d x}\right)}
\end{aligned}
\end{aligned}
$$

and putting $\mathrm{X}=0 \Rightarrow \mathrm{Y}=y-x \frac{d y}{d x}$

$$
\Rightarrow \beta=y-x \frac{d y}{d x}
$$

$\because \mathrm{P}$ divides $\mathrm{AB}$ in $1: k$

$$
x=\frac{k \alpha+0}{k+1} \text { and } y=\frac{k \times 0+\beta}{k+1}
$$

$$
\begin{aligned}
& \Rightarrow x(k+1)=k\left(x-\frac{y}{\frac{d y}{d x}}\right) \\\\
& \Rightarrow x k+x=x k-\frac{y k}{\frac{d y}{d x}} \\\\
&\Rightarrow x \frac{d y}{d x}=-y k
\end{aligned}
$$

$$
\begin{aligned}
& \text { or } \int \frac{d y}{y}=-k \times \int \frac{1}{x} d x \\\\
& \Rightarrow \log y=-k \log x+\log \mathrm{C} \\\\
& \text { or } \log y \times x^k=\log \mathrm{C} \\\\
& \Rightarrow y x^k=\mathrm{C} \\\\
& \text { putting } x=1, y=1 \Rightarrow c=1 \\\\
& \text { so } y x^k=1
\end{aligned}
$$

Putting $x=\frac{1}{10}, y=100 \Rightarrow 100 \times\left(\frac{1}{100}\right)^k=1 \Rightarrow k=2$ 

so $y x^2=1$ or $y=\frac{1}{x^2}$

Now $e^{\frac{d y}{d x}}=k x+\frac{k}{2}$

$$
\Rightarrow \frac{d y}{d x}=\log _e\left(k x+\frac{k}{2}\right)=\log _e(2 x+1)
$$

On integrating

$$
\begin{aligned}
& y=\int 1 \cdot \log _e(2 x+1) d x \\\\
& =x \log _e(2 x+1)-\int \frac{1 \times 2}{2 x+1} \times x d x \\\\
& =x \log _e(2 x+1)-\int 1-\frac{1}{2 x+1} d x \\\\
& y=x \log _e(2 x+1)-x+\frac{1}{2} \log _e(2 x+1)+c
\end{aligned}
$$

Put $x=0, y=k=2 \Rightarrow c=2$ putting $x=1$

$$
\begin{aligned}
& y(1)=\log _e 3-1+\frac{1}{2} \log _e 3+2=\frac{3}{2} \log _e 3-1+2 \\\\
& \Rightarrow 4 y(1)=6 \log _e 3+4 \\\\
& \Rightarrow 4 y(1)-6 \log _e 3= 4
\end{aligned}
$$

</details>

---

### Q107. (JEE MAIN 2023 · hard)

Let the solution curve $$x=x(y), 0 < y < \frac{\pi}{2}$$, of the differential equation $$\left(\log _{e}(\cos y)\right)^{2} \cos y \mathrm{~d} x-\left(1+3 x \log _{e}(\cos y)\right) \sin \mathrm{y} d y=0$$ satisfy $$x\left(\frac{\pi}{3}\right)=\frac{1}{2 \log _{e} 2}$$. If $$x\left(\frac{\pi}{6}\right)=\frac{1}{\log _{e} m-\log _{e} n}$$, where $$m$$ and $$n$$ are coprime, then $$m n$$ is equal to __________.


**Answer:** 12

<details><summary>Solution</summary>

$$
\begin{aligned}
& (\cos y)(\ln (\cos y))^2 d x=(1+3 x \ln \cos y) \sin y d y \\\\
& \Rightarrow \frac{d x}{d y}=\frac{(1+3 x \ln \cos y) \sin y}{(\ln \cos y)^2 \cos y} \\\\
& =\tan y\left[\frac{1}{(\ln \cos y)^2}+\frac{3 x}{\ln \cos y}\right] \\\\
& \Rightarrow \frac{d x}{d y}-\left(\frac{3 \tan y}{\ln \cos y}\right) x=\frac{\tan y}{(\ln \cos y)^2}
\end{aligned}
$$

Which is a linear differential equation.

$$
\text { I.F. }=e^{-\int \frac{3 \tan y}{\ln \cos y} d y}=(\ln \cos y)^3
$$

So, the solution is :

$$
\begin{aligned}
& x \times(\ln \cos y)^3=\int\left((\ln \cos y)^3 \times \frac{\tan y}{(\ln \cos y)^2}\right) d y \\\\
& x \times(\ln \cos y)^3=\frac{-(\ln \cos y)^2}{2}+C
\end{aligned}
$$

$$
\text { At } y=\frac{\pi}{3} \text {, }
$$

$$
\begin{aligned}
& \frac{1}{2 \ln 2} \times\left(\ln \left(\frac{1}{2}\right)\right)^3=-\frac{\left(\ln \left(\frac{1}{2}\right)\right)^2}{2}+C \\\\
& \Rightarrow C=0
\end{aligned}
$$

$$
\begin{aligned}
& \text { So, } x \times \ln ^3 \cos y=\frac{-\ln ^2 \cos y}{2} \\\\
& \text { At } y=\frac{\pi}{6}, x \times\left(\ln \left(\frac{\sqrt{3}}{2}\right)\right)^3=-\frac{1}{2}\left(\ln \left(\frac{\sqrt{3}}{2}\right)\right)^2 \\\\
& \Rightarrow x=-\frac{1}{2 \ln \left(\frac{\sqrt{3}}{2}\right)}
\end{aligned}
$$

$$
\begin{aligned}
& =-\frac{1}{2[\ln \sqrt{3}-\ln 2]}=\frac{-1}{2\left[\frac{1}{2} \ln 3-\ln 2\right]} \\\\
& =\frac{-1}{2\left[\frac{\ln 3-\ln 4}{2}\right]}=\frac{1}{\ln 4-\ln 3} \\\\
& \Rightarrow m=4, n=3 \\\\
& \Rightarrow m n=12
\end{aligned}
$$

</details>

---

### Q108. (JEE MAIN 2023 · medium)

If the solution curve of the differential equation $$\left(y-2 \log _{e} x\right) d x+\left(x \log _{e} x^{2}\right) d y=0, x > 1$$ passes through the points $$\left(e, \frac{4}{3}\right)$$ and $$\left(e^{4}, \alpha\right)$$, then $$\alpha$$ is equal to ____________.


**Answer:** 3

<details><summary>Solution</summary>

The given differential equation is,

$$
\begin{aligned}
& (y-2 \log x) d x+\left(x \log x^2\right) d y=0 \\\\
& \Rightarrow \frac{d y}{d x}=\frac{(2 \log x-y)}{2 x \log x} \\\\
& \Rightarrow \frac{d y}{d x}+\frac{y}{2 x \log x}=\frac{1}{x}
\end{aligned}
$$

It is a linear differential equation.

$$
\therefore \text { I.F. }=e^{\int \frac{1}{2 x \log x} d x}
$$

Put $\log x=t \Rightarrow \frac{1}{x} d x=d t$

$$
\therefore \text { I.F. }=e^{\int \frac{1}{2 t} d t}=e^{\log (t)^{\frac{1}{2}}}=\sqrt{t}=\sqrt{\log x}
$$

So, required solution is,

$$
\begin{aligned}
& y \sqrt{\log x}=\int \frac{\sqrt{\log x}}{x} d x \\\\
& \log x=v \Rightarrow \frac{1}{x} d x=d v \\\\
& \Rightarrow y \sqrt{\log x}=\int \sqrt{v} d v+C \\\\
& \Rightarrow y \sqrt{\log x}=\frac{2 v^{3 / 2}}{3}+C \\\\
& \Rightarrow y \sqrt{\log x}=\frac{2}{3}(\log x)^{3 / 2}+C
\end{aligned}
$$

Now, this curve passes through $\left(e, \frac{4}{3}\right)$ and $\left(e^4, \alpha\right)$

$$
\begin{aligned}
& \therefore \frac{4}{3} \sqrt{\log e}=\frac{2}{3}(\log e)^{3 / 2}+C \\\\
& \Rightarrow C=\frac{4}{3}-\frac{2}{3}=\frac{2}{3}
\end{aligned}
$$

Also, $\alpha \sqrt{\log e^4}=\frac{2}{3}\left(\log e^4\right)^{3 / 2}+\frac{2}{3}$

$$
\begin{aligned}
& \Rightarrow 2 \alpha=\frac{2}{3} \times(4)^{3 / 2}+\frac{2}{3}=\frac{16}{3}+\frac{2}{3}=\frac{18}{3} \\\\
& \Rightarrow \alpha=3
\end{aligned}
$$

</details>

---

### Q109. (JEE MAIN 2023 · medium)

Let $$y=y(x)$$ be a solution of the differential equation $$(x \cos x) d y+(x y \sin x+y \cos x-1) d x=0,0 < x < \frac{\pi}{2}$$. If $$\frac{\pi}{3} y\left(\frac{\pi}{3}\right)=\sqrt{3}$$, then $$\left|\frac{\pi}{6} y^{\prime \prime}\left(\frac{\pi}{6}\right)+2 y^{\prime}\left(\frac{\pi}{6}\right)\right|$$ is equal to ____________.


**Answer:** 2

<details><summary>Solution</summary>

Given, differential equation

$$
\begin{aligned}
& (x \cos x) d y+(x y \sin x+y \cos x-1) d x=0,0 < x < \frac{\pi}{2} \\\\
& \Rightarrow \frac{d y}{d x}+\frac{x y \sin x+y \cos x-1}{x \cos x}=0 \\\\
& \Rightarrow \frac{d y}{d x}+\left(\frac{x y \sin x+y \cos x}{x \cos x}\right)=\frac{1}{x \cos x} \\\\
& \Rightarrow  \frac{d y}{d x}+\left(\tan x+\frac{1}{x}\right) y=\frac{1}{x \cos x}
\end{aligned}
$$

Which is linear differential equation in the form of

$$
\begin{aligned}
& \frac{d y}{d x}+P y=Q \\\\
& \therefore \mathrm{IF}=e^{\int\left(\tan x+\frac{1}{x}\right) d x}=e^{(\log \sec x+\log x)}=e^{\log (x \sec x)}=x \sec x
\end{aligned}
$$

$\therefore$ The general solution of the given differential equation

$$
\begin{array}{rlrl}
y \cdot \mathrm{IF} =\int(Q \times \mathrm{IF}) d x+c \\\\
\Rightarrow y(x \sec x) =\int\left(\frac{1}{x \cos x} x \sec x\right) d x+c \\\\
\Rightarrow  x y \sec x  =\int \sec ^2 x d x+c \\\\
\Rightarrow  x y \sec x =\tan x+c ........(i)
\end{array}
$$

Since, $\frac{\pi}{3} y\left(\frac{\pi}{3}\right)=\sqrt{3} \Rightarrow y\left(\frac{\pi}{3}\right)=\frac{3 \sqrt{3}}{\pi}$

$$
\begin{aligned}
& \therefore \frac{\pi}{3}\left(\frac{3 \sqrt{3}}{\pi}\right) \sec \left(\frac{\pi}{3}\right)=\tan \left(\frac{\pi}{3}\right)+c \\\\
& \Rightarrow \sqrt{3}(2)=\sqrt{3}+c \\\\
& \begin{aligned}
\Rightarrow & c=\sqrt{3}
\end{aligned} 
\end{aligned}
$$

On putting the value of $c$ in Eq. (i), we get

$$
\begin{aligned}
&x y \sec x  =\tan x+\sqrt{3} \\\\
&\Rightarrow y =\frac{1}{x}(\sin x+\sqrt{3} \cos x) \\\\
& y^{\prime}  =\frac{1}{x}(\cos x-\sqrt{3} \sin x)-\frac{1}{x^2}(\sin x+\sqrt{3} \cos x)
\end{aligned}
$$

$\begin{aligned} & \text { and } y^{\prime \prime}=\frac{1}{x}(-\sin x-\sqrt{3} \cos x)-\frac{1}{x^2}(\cos x-\sqrt{3} \sin x)  -\frac{1}{x^2}(\cos x-\sqrt{3} \sin x) \\ & -\frac{2}{x^3}(\cos x-\sqrt{3} \sin x) \\\\ & \therefore\left|\frac{\pi}{6} y^{\prime \prime}\left(\frac{\pi}{6}\right)+2 y^{\prime}\left(\frac{\pi}{6}\right)\right|=|-2|=2 \\\\ & \end{aligned}$

</details>

---

### Q110. (JEE ADVANCED 2023 · medium)

Let $f:[1, \infty) \rightarrow \mathbb{R}$ be a differentiable function such that $f(1)=\frac{1}{3}$ and $3 \int\limits_1^x f(t) d t=x f(x)-\frac{x^3}{3}, x \in[1, \infty)$. Let $e$ denote the base of the natural logarithm. Then the value of $f(e)$ is :

A. $\frac{e^2+4}{3}$
B. $\frac{\log _e 4+e}{3}$
C. $\frac{4 e^2}{3}$
D. $\frac{e^2-4}{3}$

**Answer:** C

<details><summary>Solution</summary>

1. We are given a relationship between the integral of the function $f(t)$ and the function $f(x)$ :
 

  $$3 \int\limits_1^x f(t) d t=x f(x)-\frac{x^3}{3}, x \in[1, \infty)$$

2. Differentiate both sides of the above equation with respect to $x$ :

$$
3(f(x) \cdot 1-0)=1 . f(x)+x f^{\prime}(x)-\frac{3 x^2}{3}
$$

  

$$ \Rightarrow $$ $$3f(x) = f(x) + xf'(x) - x^2$$
  

$$ \Rightarrow $$ $$2f(x) = xf'(x) - x^2$$

3. We can rewrite this as a first order linear differential equation:

  

 $$xf'(x) - 2f(x) = x^2$$

4. The general form of a first order linear differential equation is:

   

$$y'(x) + p(x)y = q(x)$$
   
 

  Here $y = f(x)$, $p(x) = -\frac{2}{x}$, and $q(x) = x$.

5. The integrating factor is obtained by exponentiating the integral of $p(x)$ with respect to $x$:

  

 $$e^{\int p(x) dx} = e^{\int -\frac{2}{x} dx} = e^{-2\ln|x|} = \frac{1}{x^2}$$

6. $$ \therefore $$ Solution of D.E :

$$
\begin{gathered}
y \cdot\left(\frac{1}{x^2}\right)=\int(x) \frac{1}{x^2} d x \\\\
\frac{y}{x^2}=\ln x+c \\\\
y=x^2  ln x+c x^2
\end{gathered}
$$

$$ \therefore $$ The general solution is :

$$y(x) = x^2(\ln x + c)$$

Here, $y(x)$ is the same as $f(x)$, i.e. the function we're trying to find. 

7. Given that $f(1) = \frac{1}{3}$, let's use this condition to find the constant $c$ :

$$\frac{1}{3} = 1^2(\ln 1 + c) \Rightarrow c = \frac{1}{3}$$

Therefore, the function $f(x)$ we are looking for is:

$$f(x) = x^2(\ln x + \frac{1}{3})$$

We want to find $f(e)$, so substituting $x=e$ into the function, we get :

$$f(e) = e^2(\ln e + \frac{1}{3}) = e^2(1 + \frac{1}{3}) = \frac{4e^2}{3}$$

So, the correct answer is 

Option C : $\frac{4e^2}{3}$

</details>

---

### Q111. (JEE ADVANCED 2023 · medium)

For $x \in \mathbb{R}$, let $y(x)$ be a solution of the differential equation 

$\left(x^2-5\right) \frac{d y}{d x}-2 x y=-2 x\left(x^2-5\right)^2$ such that $y(2)=7$. 

Then the maximum value of the function $y(x)$ is :


**Answer:** 16

<details><summary>Solution</summary>

$\begin{aligned} &\left(x^2-5\right) \frac{d y}{d x}-2 x y  =-2 x\left(x^2-5\right)^2 \\ \\& \Rightarrow  \frac{d y}{d x}-\frac{2 x}{\left(x^2-5\right)} y=-2 x\left(x^2-5\right)\end{aligned}$

I.F. $=e^{-\int \frac{2 x}{x^2-5} d x}=\frac{1}{\left(x^2-5\right)}$

Now

$$
\begin{aligned}
y \cdot \frac{1}{\left(x^2-5\right)} & =-\int 2 x d x \\\\
& =-x^2+c
\end{aligned}
$$

$\begin{array}{rlrl} &\Rightarrow  y  =c\left(x^2-5\right)-x^2\left(x^2-5\right) \\\\  & y(2)  =7 \\\\ &\Rightarrow 7  =-c+4 \\\\ &\Rightarrow  c=-3\end{array}$

So,

$$
\begin{aligned}
y & =\left(x^2-5\right)\left(-x^2-3\right) ............(1) \\\\
\frac{d y}{d x} & =\left(x^2-5\right)(-2 x)+\left(-x^2-3\right)(2 x) \\\\
& =2 x\left(-x+5-x^2-3\right) \\\\
& =2 x\left(-2 x^2+2\right)
\end{aligned}
$$

For maxima and minima, put $\frac{d y}{d x}=0$

$\Rightarrow x=0, \pm 1$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ltxu56bu/b657f3eb-b538-4192-8808-31979fc03380/a32f7390-e5a3-11ee-8041-251a62321629/file-6y3zli1ltxu56bv.png)

From (1),

$$
y_{\text {max }}=16
$$

</details>

---

### Q112. (JEE MAIN 2022 · medium)

If the solution curve of the differential equation $$\frac{d y}{d x}=\frac{x+y-2}{x-y}$$ passes through the points $$(2,1)$$ and $$(\mathrm{k}+1,2), \mathrm{k}>0$$, then

A. $$2 \tan ^{-1}\left(\frac{1}{k}\right)=\log _{e}\left(k^{2}+1\right)$$
B. $$\tan ^{-1}\left(\frac{1}{k}\right)=\log _{e}\left(k^{2}+1\right)$$
C. $$2 \tan ^{-1}\left(\frac{1}{k+1}\right)=\log _{e}\left(k^{2}+2 k+2\right)$$
D. $$2 \tan ^{-1}\left(\frac{1}{k}\right)=\log _{e}\left(\frac{k^{2}+1}{k^{2}}\right)$$

**Answer:** A

<details><summary>Solution</summary>

$\frac{d y}{d x}=\frac{x+y-2}{x-y}=\frac{(x-1)+(y-1)}{(x-1)-(y-1)}$

Let $x-1=X, y-1=Y$

$$
\frac{d Y}{d X}=\frac{X+Y}{X-Y}
$$

Let $Y=t X \Rightarrow \frac{d Y}{d X}=t+X \frac{d t}{d X}$

$t+X \frac{d t}{d X}=\frac{1+t}{1-t}$

$X \frac{d t}{d X}=\frac{1+t}{1-t}-t=\frac{1+t^{2}}{1-t}$

$\int \frac{1-t}{1+t^{2}} d t=\int \frac{d X}{X}$

$$
\begin{aligned}
&\tan ^{-1} t-\frac{1}{2} \ln \left(1+t^{2}\right)=\ln |X|+c \\\\
&\tan ^{-1}\left(\frac{y-1}{x-1}\right)-\frac{1}{2} \ln \left(1+\left(\frac{y-1}{x-1}\right)^{2}\right)=\ln |x-1|+c
\end{aligned}
$$

Curve passes through $(2,1)$

$0-0=0+c \Rightarrow c=0$

If $(k+1,2)$ also satisfies the curve

$$
\begin{aligned}
&\tan ^{-1}\left(\frac{1}{k}\right)-\frac{1}{2} \ln \left(\frac{1+k^{2}}{k^{2}}\right)=\ln k \\\\
&2 \tan ^{-1}\left(\frac{1}{k}\right)=\ln \left(1+k^{2}\right)
\end{aligned}
$$

</details>

---

### Q113. (JEE MAIN 2022 · medium)

Let $$y=y(x)$$ be the solution curve of the differential equation $$ \frac{d y}{d x}+\left(\frac{2 x^{2}+11 x+13}{x^{3}+6 x^{2}+11 x+6}\right) y=\frac{(x+3)}{x+1}, x>-1$$, which passes through the point $$(0,1)$$. Then $$y(1)$$ is equal to :

A. $$\frac{1}{2}$$
B. $$\frac{3}{2}$$
C. $$\frac{5}{2}$$
D. $$\frac{7}{2}$$

**Answer:** B

<details><summary>Solution</summary>

$\frac{d y}{d x}+\left(\frac{2 x^{2}+11 x+13}{x^{3}+6 x^{2}+11 x+6}\right) y=\frac{(x+3)}{x+1}, x>-1$,

Integrating factor I.F. $=e^{\int \frac{2 x^{2}+11 x+13}{x^{3}+6 x^{2}+11 x+6} d x}$

$$
\begin{aligned}
& \text { Let } \frac{2 x^{2}+11 x+13}{(x+1)(x+2)(x+3)}=\frac{A}{x+1}+\frac{B}{x+2}+\frac{C}{x+3} \\\\
& A=2, B=1, C=-1 \\\\
& \text { I.F. }=e^{(2 \ln |x+1|+\ln |x+2|-\ln |x+3|)} \\\\
& =\frac{(x+1)^{2}(x+2)}{x+3}
\end{aligned}
$$

Solution of differential equation

$$
\begin{aligned}
&y \cdot \frac{(x+1)^{2}(x+2)}{x+3}=\int(x+1)(x+2) d x \\\\
&y \frac{(x+1)^{2}(x+2)}{x+3}=\frac{x^{3}}{3}+\frac{3 x^{2}}{2}+2 x+c
\end{aligned}
$$

Curve passes through $(0,1)$

$$
\begin{gathered}
1 \times \frac{1 \times 2}{3}=0+c \Rightarrow c=\frac{2}{3} \\\\
\text { So, } y(1)=\frac{\frac{1}{3}+\frac{3}{2}+2+\frac{2}{3}}{\frac{\left(2^{2} \times 3\right)}{4}}=\frac{3}{2}
\end{gathered}
$$

</details>

---

### Q114. (JEE MAIN 2022 · medium)

Let the solution curve $$y=y(x)$$ of the differential equation $$\left(1+\mathrm{e}^{2 x}\right)\left(\frac{\mathrm{d} y}{\mathrm{~d} x}+y\right)=1$$ pass through the point $$\left(0, \frac{\pi}{2}\right)$$. Then, $$\lim\limits_{x \rightarrow \infty} \mathrm{e}^{x} y(x)$$ is equal to :

A. $$
\frac{\pi}{4}
$$
B. $$
\frac{3\pi}{4}
$$
C. $$
\frac{\pi}{2}
$$
D. $$
\frac{3\pi}{2}
$$

**Answer:** B

<details><summary>Solution</summary>

D.E. $$(1 + {e^{2x}})\left( {{{dy} \over {dx}} + y} \right) = 1$$

$$ \Rightarrow {{dy} \over {dx}} + y = {1 \over {1 + {e^{2x}}}}$$

I.F. $$ = {e^{\int {1\,.\,dx} }} = {e^x}$$

$$\therefore$$ Solution

$${e^x}y(x) = \int {{{{e^x}} \over {1 + {e^{2x}}}}dx} $$

$$ \Rightarrow {e^x}y(x) = {\tan ^{ - 1}}({e^x}) + C$$

$$\because$$ It passes through $$\left( {0,{\pi  \over 2}} \right),\,C = {\pi  \over 2} - {\pi  \over 4} = {\pi  \over 4}$$

$$\therefore$$ $$\mathop {\lim }\limits_{x \to \infty } {e^x}y(x) = \mathop {\lim }\limits_{x \to \infty } {\tan ^{ - 1}}({e^x}) + {\pi  \over 4}$$

$$ = {{3\pi } \over 4}$$

</details>

---

### Q115. (JEE MAIN 2022 · medium)

Let $$y=y(x)$$ be the solution curve of the differential equation $$
\frac{d y}{d x}+\frac{1}{x^{2}-1} y=\left(\frac{x-1}{x+1}\right)^{1 / 2}$$, $$x >1$$  passing through the point $$\left(2, \sqrt{\frac{1}{3}}\right)$$. Then $$\sqrt{7}\, y(8)$$ is equal to :

A. $$11+6 \log _{e} 3$$
B. 19
C. $$12-2 \log _{\mathrm{e}} 3$$
D. $$19-6 \log _{\mathrm{e}} 3$$

**Answer:** D

<details><summary>Solution</summary>

$${{dy} \over {dx}} + {1 \over {{x^2} - 1}}y = \sqrt {{{x - 1} \over {x + 1}}} ,\,x > 1$$

Integrating factor I.F. $$ = {e^{\int {{1 \over {{x^2} - 1}}dx} }} = {e^{{1 \over 2}\ln \left| {{{x - 1} \over {x + 1}}} \right|}}$$

$$ = \sqrt {{{x - 1} \over {x + 1}}} $$

Solution of differential equation

$$y\sqrt {{{x - 1} \over {x + 1}}}  = \int {{{x - 1} \over {x + 1}}dx = \int {\left( {1 - {2 \over {x + 1}}} \right)dx} } $$

$$y\sqrt {{{x - 1} \over {x + 1}}}  = x - 2\ln |x + 1| + C$$

Curve passes through $$\left( {2,\sqrt {{1 \over 3}} } \right)$$

$${1 \over {\sqrt 3 }} \times {1 \over {\sqrt 3 }} = 2 - 2\ln 3 + C$$

$$C = 2\ln 3 - {5 \over 3}$$

$$y(8) \times {{\sqrt 7 } \over 3} = 8 - 2\ln 9 + 2\ln 3 - {5 \over 3}$$

$$\sqrt 7 \,.\,y(8) = 19 - 6\ln 3$$

</details>

---

### Q116. (JEE MAIN 2022 · medium)

The differential equation of the family of circles passing through the points $$(0,2)$$ and $$(0,-2)$$ is :

A. $$2 x y \frac{d y}{d x}+\left(x^{2}-y^{2}+4\right)=0$$
B. $$2 x y \frac{d y}{d x}+\left(x^{2}+y^{2}-4\right)=0$$
C. $$2 x y \frac{d y}{d x}+\left(y^{2}-x^{2}+4\right)=0$$
D. $$2 x y \frac{d y}{d x}-\left(x^{2}-y^{2}+4\right)=0$$

**Answer:** A

<details><summary>Solution</summary>

Family of circles passing through the points (0, 2) and (0, $$-$$2)

$${x^2} + (y - 2)(y + 2) + \lambda x = 0,\,\lambda  \in R$$

$${x^2} + {y^2} + \lambda x - 4 = 0$$ ...... (1)

Differentiate w.r.t x

$$2x + 2y{{dy} \over {dx}} + \lambda  = 0$$ ....... (2)

Using (1) and (2), eliminate $$\lambda$$

$${x^2} + {y^2} - \left( {2x + 2y{{dy} \over {dx}}} \right)x - 4 = 0$$

$$2xy{{dy} \over {dx}} + {x^2} - {y^2} + 4 = 0$$

</details>

---

### Q117. (JEE MAIN 2022 · medium)

Let the solution curve of the differential equation $$x \mathrm{~d} y=\left(\sqrt{x^{2}+y^{2}}+y\right) \mathrm{d} x, x>0$$, intersect the line $$x=1$$ at $$y=0$$ and the line $$x=2$$ at $$y=\alpha$$. Then the value of $$\alpha$$ is :

A. $$\frac{1}{2}$$
B. $$\frac{3}{2}$$
C. $$-$$$$\frac{3}{2}$$
D. $$\frac{5}{2}$$

**Answer:** B

<details><summary>Solution</summary>

$${{xdy - ydx} \over {\sqrt {{x^2} + {y^2}} }} = dx$$

$$ \Rightarrow {{dy} \over {dx}} = {{\sqrt {{x^2} + {y^2}} } \over x} + {y \over x}$$

$$ \Rightarrow {{dy} \over {dx}} = \sqrt {1 + {{{y^2}} \over {{x^2}}}}  + {y \over x}$$

Let $${y \over x} = v$$

$$ \Rightarrow v + x{{dv} \over {dx}} = \sqrt {1 + {v^2}}  + v$$

$$ \Rightarrow {{dv} \over {\sqrt {1 + {v^2}} }} = {{dx} \over x}$$

OR $$\ln \left( {v + \sqrt {1 + {v^2}} } \right) = \ln x + C$$

at $$x = 1,\,y = 0$$

$$ \Rightarrow C = 0$$

$${y \over x} + \sqrt {1 + {{{y^2}} \over {{x^2}}}}  = x$$

At $$x = 2$$,

$${y \over 2} + \sqrt {1 + {{{y^2}} \over 4}}  = 2$$

$$ \Rightarrow 1 + {{{y^2}} \over 4} = 4 + {{{y^2}} \over 4} - 2y$$

OR $$y = {3 \over 2}$$

</details>

---

### Q118. (JEE MAIN 2022 · hard)

If $$y=y(x), x \in(0, \pi / 2)$$ be the solution curve of the differential equation 

$$\left(\sin ^{2} 2 x\right) \frac{d y}{d x}+\left(8 \sin ^{2} 2 x+2 \sin 4 x\right) y=2 \mathrm{e}^{-4 x}(2 \sin 2 x+\cos 2 x)$$, 

with $$y(\pi / 4)=\mathrm{e}^{-\pi}$$, then $$y(\pi / 6)$$ is equal to :

A. $$\frac{2}{\sqrt{3}} e^{-2 \pi / 3}$$
B. $$\frac{2}{\sqrt{3}} \mathrm{e}^{2 \pi / 3}$$
C. $$\frac{1}{\sqrt{3}} e^{-2 \pi / 3}$$
D. $$\frac{1}{\sqrt{3}} e^{2 \pi / 3}$$

**Answer:** A

<details><summary>Solution</summary>

$$({\sin ^2}2x){{dy} \over {dx}} + (8{\sin ^2}2x + 2\sin 4x)y$$

$$ = 2{e^{ - 4x}}(2\sin 2x + \cos 2x)$$

$${{dy} \over {dx}} + (8 + 4\cot 2x)y = 2{e^{ - 4x}}\left( {{{2\sin 2x + \cos 2x} \over {{{\sin }^2}2x}}} \right)$$

Integrating factor

$$(I.F.) = {e^{\int {(8 + 4\cot 2x)dx} }}$$

$$ = {e^{8x + 2\ln \sin 2x}}$$

Solution of differential equation

$$y.\,{e^{8x + 2\ln \sin 2x}}$$

$$ = \int {2{e^{(4x + 2\ln \sin 2x)}}{{(2\sin 2x + \cos 2x)} \over {{{\sin }^2}2x}}dx} $$

$$ = 2\int {{e^{4x}}(2\sin 2x + \cos 2x)dx} $$

$$y.\,{e^{8x + 2\ln \sin 2x}} = {e^{4x}}\sin 2x + c$$

$$y\left( {{\pi  \over 4}} \right) = {e^{ - \pi }}$$

$${e^{ - \pi }}\,.\,{e^{2\pi }} = {e^\pi } + c \Rightarrow c = 0$$

$$y\left( {{\pi  \over 6}} \right) = {{{e^{{{2\pi } \over 3}}}{{\sqrt 3 } \over 2}} \over {{e^{\left( {{{4\pi } \over 3} + 2\ln {{\sqrt 3 } \over 2}} \right)}}}}$$

$$ = {e^{{{ - 2\pi } \over 3}}}\,.\,{2 \over {\sqrt 3 }}$$

</details>

---

### Q119. (JEE MAIN 2022 · medium)

Let $$y=y_{1}(x)$$ and $$y=y_{2}(x)$$ be two distinct solutions of the differential equation $$\frac{d y}{d x}=x+y$$, with $$y_{1}(0)=0$$ and $$y_{2}(0)=1$$ respectively. Then, the number of points of intersection of $$y=y_{1}(x)$$ and $$y=y_{2}(x)$$ is

A. 0
B. 1
C. 2
D. 3

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} = x + y$$

Let $$x + y = t$$

$$1 + {{dy} \over {dx}} = {{dt} \over {dx}}$$

$${{dt} \over {dx}} - 1 = t \Rightarrow \int {{{dt} \over {t + 1}} = \int {dx} } $$

$$\ln |t + 1| = x + C'$$

$$|t + 1| = C{e^x}$$

$$|x + y + 1| = C{e^x}$$

For $${y_1}(x),\,{y_1}(0) = 0 \Rightarrow C = 1$$

For $${y_2}(x),\,{y_2}(0) = 1 \Rightarrow C = 2$$

$${y_1}(x)$$ is given by $$|x + y + 1| = {e^x}$$

$${y_2}(x)$$ is given by $$|x + y + 1| = 2{e^x}$$

At point of intersection

$${e^x} = 2{e^x}$$

No solution

So, there is no point of intersection of $${y_1}(x)$$ and $${y_2}(x)$$.

</details>

---

### Q120. (JEE MAIN 2022 · hard)

Let the solution curve $$y=f(x)$$ of the differential equation $$
\frac{d y}{d x}+\frac{x y}{x^{2}-1}=\frac{x^{4}+2 x}{\sqrt{1-x^{2}}}$$, $$x\in(-1,1)$$  pass through the origin. Then $$\int\limits_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) d x 
$$ is equal to

A. $$\frac{\pi}{3}-\frac{1}{4}$$
B. $$\frac{\pi}{3}-\frac{\sqrt{3}}{4}$$
C. $$\frac{\pi}{6}-\frac{\sqrt{3}}{4}$$
D. $$\frac{\pi}{6}-\frac{\sqrt{3}}{2}$$

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} + {{xy} \over {{x^2} - 1}} = {{{x^4} + 2x} \over {\sqrt {1 - {x^2}} }}$$

which is first order linear differential equation.

Integrating factor $$(I.F.) = {e^{\int {{x \over {{x^2} - 1}}dx} }}$$

$$ = {e^{{1 \over 2}\ln |{x^2} - 1|}} = \sqrt {|{x^2} - 1|} $$

$$ = \sqrt {1 - {x^2}} $$

$$\because$$ $$x \in ( - 1,1)$$

Solution of differential equation

$$y\sqrt {1 - {x^2}}  = \int {({x^4} + 2x)dx = {{{x^5}} \over 5} + {x^2} + c} $$

Curve is passing through origin, $$c = 0$$

$$y = {{{x^5} + 5{x^2}} \over {5\sqrt {1 - {x^2}} }}$$

$$\int\limits_{{{ - \sqrt 3 } \over 2}}^{{{\sqrt 3 } \over 2}} {{{{x^5} + 5{x^2}} \over {5\sqrt {1 - {x^2}} }}dx = 0 + 2\int\limits_0^{{{\sqrt 3 } \over 2}} {{{{x^2}} \over {\sqrt {1 - {x^2}} }}dx} } $$

put $$x = \sin \theta $$

$$dx = \cos \theta \,d\theta $$

$$I = 2\int\limits_0^{{\pi  \over 3}} {{{{{\sin }^2}\theta \,.\,\cos \theta d\theta } \over {\cos \theta }}} $$

$$ = \int\limits_0^{{\pi  \over 3}} {(1 - \cos 2\theta )d\theta } $$

$$ = \left. {\left( {\theta  - {{\sin 2\theta } \over 2}} \right)} \right|_0^{{\pi  \over 3}}$$

$$ = {\pi  \over 3} - {{\sqrt 3 } \over 4}$$

</details>

---

### Q121. (JEE MAIN 2022 · medium)

If $${{dy} \over {dx}} + 2y\tan x = \sin x,\,0 < x < {\pi  \over 2}$$ and $$y\left( {{\pi  \over 3}} \right) = 0$$, then the maximum value of $$y(x)$$ is :

A. $${1 \over 8}$$
B. $${3 \over 4}$$
C. $${1 \over 4}$$
D. $${3 \over 8}$$

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} + 2y\tan x = \sin x$$

which is a first order linear differential equation.

Integrating factor (I. F.) $$ = {e^{\int {2\tan x\,dx} }}$$

$$ = {e^{2\ln |\sec x|}} = {\sec ^2}x$$

Solution of differential equation can be written as

$$y\,.\,{\sec ^2}x = \int {\sin x\,.\,{{\sec }^2}x\,dx = \int {\sec \,x\,.\,\tan x\,dx} } $$

$$y~{\sec ^2}x = \sec x + C$$

$$y\left( {{\pi  \over 3}} \right) = 0,0 = \sec {\pi  \over 3} + C \Rightarrow \,\,\,\,C =  - 2$$

$$y = {{\sec x - 2} \over {{{\sec }^2}x}} = \cos x - 2{\cos ^2}x$$

$$ = {1 \over 8} - 2{\left( {\cos x - {1 \over 4}} \right)^2}$$

$${y_{\max }} = {1 \over 8}$$

</details>

---

### Q122. (JEE MAIN 2022 · medium)

Let a smooth curve $$y=f(x)$$ be such that the slope of the tangent at any point $$(x, y)$$ on it is directly proportional to $$\left(\frac{-y}{x}\right)$$. If the curve passes through the points $$(1,2)$$ and $$(8,1)$$, then $$\left|y\left(\frac{1}{8}\right)\right|$$ is equal to

A. $$2 \log _{e} 2$$
B. 4
C. 1
D. $$4 \log _{e} 2$$

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} \propto {{ - y} \over x}$$

$${{dy} \over {dx}} = {{ - ky} \over x} \Rightarrow \int {{{dy} \over y} =  - K\int {{{dx} \over x}} } $$

$$\ln |y| =  - K\ln |x| + C$$

If the above equation satisfy (1, 2) and (8, 1)

$$\ln 2 =  - K \times 0 + C \Rightarrow C = \ln 2$$

$$\ln 1 =  - K\ln 8 + \ln 2 \Rightarrow K = {1 \over 3}$$

So, at $$x = {1 \over 8}$$

$$\ln |y| =  - {1 \over 3}\ln \left( {{1 \over 8}} \right) + \ln 2 = 2\ln 2$$

$$|y| = 4$$

</details>

---

### Q123. (JEE MAIN 2022 · hard)

The slope of the tangent to a curve $$C: y=y(x)$$ at any point $$(x, y)$$ on it is $$\frac{2 \mathrm{e}^{2 x}-6 \mathrm{e}^{-x}+9}{2+9 \mathrm{e}^{-2 x}}$$.

If $$C$$ passes through the points $$\left(0, \frac{1}{2}+\frac{\pi}{2 \sqrt{2}}\right)$$ and $$\left(\alpha, \frac{1}{2} \mathrm{e}^{2 \alpha}\right)$$, then $$\mathrm{e}^{\alpha}$$ is equal to :

A. $$\frac{3+\sqrt{2}}{3-\sqrt{2}}$$
B. $$\frac{3}{\sqrt{2}}\left(\frac{3+\sqrt{2}}{3-\sqrt{2}}\right)$$
C. $$
\frac{1}{\sqrt{2}}\left(\frac{\sqrt{2}+1}{\sqrt{2}-1}\right)
$$
D. $$\frac{\sqrt{2}+1}{\sqrt{2}-1}$$

**Answer:** B

<details><summary>Solution</summary>

$\frac{d y}{d x}=\frac{2 e^{2 x}-6 e^{-x}+9}{2+9 e^{-2 x}}=e^{2 x}-\frac{6 e^{-x}}{2+9 e^{-2 x}}$

$$
\begin{aligned}
&\int d y=\int e^{2 x} d x-3 \int \underbrace{1+\left(\frac{3 e^{-x}}{\sqrt{2}}\right)^{2}}_{\text {put } e^{-x}=t} d x \\\\
&=\frac{e^{2 x}}{2}+3 \int \frac{d t}{1+\left(\frac{3 t}{\sqrt{2}}\right)^{2}} \\\\
&=\frac{e^{2 x}}{2}+\sqrt{2} \tan ^{-1} \frac{3 t}{\sqrt{2}}+C
\end{aligned}
$$

$y=\frac{e^{2 x}}{2}+\sqrt{2} \tan ^{-1}\left(\frac{3 e^{-x}}{\sqrt{2}}\right)+C$

It is given that the curve passes through

$$
\left(0, \frac{1}{2}+\frac{\pi}{2 \sqrt{2}}\right)
$$

$$
\begin{aligned}
& \frac{1}{2}+\frac{\pi}{2 \sqrt{2}}=\frac{1}{2}+\sqrt{2} \tan ^{-1}\left(\frac{3}{\sqrt{2}}\right)+C
\end{aligned}
$$

$\Rightarrow \quad C=\frac{\pi}{2 \sqrt{2}}-\sqrt{2} \tan ^{-1}\left(\frac{3}{\sqrt{2}}\right)$

Now if $\left(\alpha, \frac{1}{2} e^{2 \alpha}\right)$ satisfies the curve, then

$$
\frac{1}{2} e^{2 \alpha}=\frac{e^{2 \alpha}}{2}+\sqrt{2} \tan ^{-1}\left(\frac{3 e^{-\alpha}}{\sqrt{2}}\right)+\frac{\pi}{2 \sqrt{2}}-\sqrt{2} \tan ^{-1}\left(\frac{3}{\sqrt{2}}\right)
$$

$\tan ^{-1}\left(\frac{3}{\sqrt{2}}\right)-\tan ^{-1}\left(\frac{3 e^{-\alpha}}{\sqrt{2}}\right)=\frac{\pi}{2 \sqrt{2}} \times \frac{1}{\sqrt{2}}=\frac{\pi}{4}$

$$
\frac{\frac{3}{\sqrt{2}}-\frac{3 e^{-\alpha}}{\sqrt{2}}}{1+\frac{9}{2} e^{-\alpha}}=1
$$

$$
\frac{3}{\sqrt{2}} e^{\alpha}-\frac{3}{\sqrt{2}}=e^{\alpha}+\frac{9}{2}
$$

$$
e^{\alpha}=\frac{\frac{9}{2}+\frac{3}{\sqrt{2}}}{\frac{3}{\sqrt{2}}-1}=\frac{3}{\sqrt{2}}\left(\frac{3+\sqrt{2}}{3-\sqrt{2}}\right)
$$

</details>

---

### Q124. (JEE MAIN 2022 · medium)

The general solution of the differential equation $$\left(x-y^{2}\right) \mathrm{d} x+y\left(5 x+y^{2}\right) \mathrm{d} y=0$$ is :

A. $$\left(y^{2}+x\right)^{4}=\mathrm{C}\left|\left(y^{2}+2 x\right)^{3}\right|$$
B. $$\left(y^{2}+2 x\right)^{4}=C\left|\left(y^{2}+x\right)^{3}\right|$$
C. $$\left|\left(y^{2}+x\right)^{3}\right|=\mathrm{C}\left(2 y^{2}+x\right)^{4}$$
D. $$\left|\left(y^{2}+2 x\right)^{3}\right|=C\left(2 y^{2}+x\right)^{4}$$

**Answer:** A

<details><summary>Solution</summary>

$\left(x-y^{2}\right) d x+y\left(5 x+y^{2}\right) d y=0$

$$
y \frac{d y}{d x}=\frac{y^{2}-x}{5 x+y^{2}}
$$

Let $y^{2}=t$

$$
\frac{1}{2} \cdot \frac{d t}{d x}=\frac{t-x}{5 x+t}
$$

Now substitute, $t=v x$

$$
\begin{aligned}
& \frac{d t}{d x}=v+x \frac{d v}{d x} \\\\
& \frac{1}{2}\left\{v+x \frac{d v}{d x}\right\}=\frac{v-1}{5+v} \\\\
& x \frac{d v}{d x}=\frac{2 v-2}{5+v}-v=\frac{-3 v-v^{2}-2}{5+v} \\\\
& \int \frac{5+v}{v^{2}+3 v+2} d v=\int-\frac{d x}{x} \\\\
& \int \frac{4}{v+1} d v-\int \frac{3}{v+2} d v=-\int \frac{d x}{x} \\\\
& 4 \ln |v+1|-3 \ln |v+2|=-\ln x+\ln C \\\\
& \left|\frac{(v+1)^{4}}{(v+2)^{3}}\right|=\frac{c}{x} \\\\
& \left| \frac{\left(\frac{y^{2}}{x}+1\right)^{4}}{\left(\frac{y^{2}}{x}+2\right)^{3}}\right|=\frac{c}{x} \\\\
& \left|\left(y^{2}+x\right)^{4}\right|=C\left|\left(y^{2}+2 x\right)^{3}\right|
\end{aligned}
$$

</details>

---

### Q125. (JEE MAIN 2022 · medium)

Let $${{dy} \over {dx}} = {{ax - by + a} \over {bx + cy + a}},\,a,b,c \in R$$, represents a circle with center ($$\alpha$$, $$\beta$$). Then, $$\alpha$$ + 2$$\beta$$ is equal to :

A. $$-$$1
B. 0
C. 1
D. 2

**Answer:** C

<details><summary>Solution</summary>

Given,

$${{dy} \over {dx}} = {{ax - by + a} \over {bx + cy + a}}$$

$$ \Rightarrow bxdy + cydy + ady = axdx - bydx + adx$$

$$ \Rightarrow bxdy + bydx + (cy + a)dy = (ax + a)dx$$

$$ \Rightarrow b(xdy + ydx) + (cy + a)dy = (ax + a)dx$$

$$ \Rightarrow bd(xy) + (cy + a)dy = (ax + a)dx$$

Integrating both sides, we get

$$ \Rightarrow b\int {d(xy) + \int {(cy + a)dy = \int {(ax + a)dx} } } $$

$$ \Rightarrow b\,.\,xy + c\,.\,{{{y^2}} \over 2} + ay = {{a{x^2}} \over 2} + ax + k$$

$$ \Rightarrow {{a{x^2}} \over 2} - {{c{y^2}} \over 2} - bxy + ax - ay + k = 0$$

For equation of circle,

Coefficient of x^{2} = Coefficient of y^{2}

$$\therefore$$ $${a \over 2} =  - {c \over 2}$$

$$ \Rightarrow a =  - c$$

And coefficient of $$xy = 0$$

$$\therefore$$ $$ - b = 0$$

$$ \Rightarrow b = 0$$

$$\therefore$$ Circle equation becomes,

$${{a{x^2}} \over 2} + {{a{y^2}} \over 2} + ax - ay + k = 0$$

$$ \Rightarrow {x^2} + {y^2} + 2x - 2y + {{2k} \over a} = 0$$

$$\therefore$$ Center $$ = ( - g, - f) = ( - 1,1) = (\alpha ,\beta )$$

$$\therefore$$ $$\alpha  =  - 1$$ and $$\beta  = 1$$

$$\therefore$$ $$\alpha  + 2\beta  =  - 1 + 2 \times (1) = 1$$

</details>

---

### Q126. (JEE MAIN 2022 · medium)

If y = y(x) is the solution of the differential equation $$\left( {1 + {e^{2x}}} \right){{dy} \over {dx}} + 2\left( {1 + {y^2}} \right){e^x} = 0$$ and y (0) = 0, then $$6\left( {y'(0) + {{\left( {y\left( {{{\log }_e}\sqrt 3 } \right)} \right)}^2}} \right)$$ is equal to

A. 2
B. $$-$$2
C. $$-$$4
D. $$-$$1

**Answer:** C

<details><summary>Solution</summary>

Given,

$$(1 + {e^{2x}}){{dy} \over {dx}} + 2(1 + {y^2}){e^x} = 0$$

$$ \Rightarrow {{dy} \over {dx}} = {{ - 2(1 + {y^2}){e^x}} \over {1 + {e^{2x}}}}$$

$$ \Rightarrow \int {{{dy} \over {1 + {y^2}}} = \int {{{ - 2{e^x}dx} \over {(1 + {e^{2x}})}}} } $$

$$ \Rightarrow {\tan ^{ - 1}}(y) = \int {{{ - 2{e^x}dx} \over {(1 + {e^{2x}})}}} $$

Now,

Let $${e^x} = t$$

$$ \Rightarrow {e^x}dx = dt$$

$$ \Rightarrow {\tan ^{ - 1}}(y) = \int {{{ - 2dt} \over {1 + {t^2}}}} $$

$$ \Rightarrow {\tan ^{ - 1}}(y) =  - 2{\tan ^{ - 1}}(t) + C$$

$$ \Rightarrow {\tan ^{ - 1}}(y) =  - 2{\tan ^{ - 1}}({e^x}) + C$$ [Putting value of t]

Given, y(0) = 0 means when x = 0 the y = 0

$$\therefore$$ $${\tan ^{ - 1}}(0) =  - 2{\tan ^{ - 1}}({e^o}) + C$$

$$ \Rightarrow 0 =  - 2 \times {\pi  \over 4} + C$$

$$ \Rightarrow C = {\pi  \over 2}$$

$$\therefore$$ $${\tan ^{ - 1}}(y) = 2{\tan ^{ - 1}}({e^x}) + {\pi  \over 2}$$

$$ \Rightarrow y = \tan \left( { - 2{{\tan }^{ - 1}}({e^x}) + {\pi  \over 2}} \right)$$

Differentiating both sides, we get

$$y' = {\sec ^2}\left( { - 2{{\tan }^{ - 1}}({e^x}) + {\pi  \over 2}} \right) - 2\,.\,{{{e^x}} \over {1 + {e^{2x}}}}$$

$$ = {\sec ^2}\left( { - 2{{\tan }^{ - 1}}({e^x}) + {\pi  \over 2}} \right) \times {{ - 2{e^x}} \over {1 + {e^{2x}}}}$$

$$\therefore$$ $$y'(0) = {\sec ^2}\left( { - 2{{\tan }^{ - 1}}({e^o}) + {\pi  \over 2}} \right) \times {{ - 2{e^o}} \over {1 + {e^o}}}$$

$$ = {\sec ^2}\left( { - 2 \times {\pi  \over 4} + {\pi  \over 2}} \right) \times {{ - 2} \over 2}$$

$$ = {\sec ^2}(0)x - 1$$

$$ = 1 \times 1$$

$$ =  - 1$$

And

$$y\left( {\log _e^{\sqrt 3 }} \right) = \tan \left( { - 2{{\tan }^{ - 1}}\left( {{e^{\log _e^{\sqrt 3 }}}} \right) + {\pi  \over 2}} \right)$$

$$ = \tan \left( { - 2{{\tan }^{ - 1}}(\sqrt 3 ) + {\pi  \over 2}} \right)$$

$$ = \tan \left( { - 2 \times {\pi  \over 3} + {\pi  \over 2}} \right)$$

$$ = \tan \left( { - {\pi  \over 6}} \right)$$

$$ =  - \tan \left( {{\pi  \over 6}} \right)$$

$$ =  - {1 \over {\sqrt 3 }}$$

$$\therefore$$ $$6\left( {y'(0) + {{\left( {y(\log _e^{\sqrt 3 })} \right)}^2}} \right)$$

$$ = 6\left( { - 1 + {{\left( {{{ - 1} \over {\sqrt 3 }}} \right)}^2}} \right)$$

$$ = 6\left( { - 1 + {1 \over 3}} \right) = 6 \times {{ - 2} \over 3} =  - 4$$

</details>

---

### Q127. (JEE MAIN 2022 · medium)

Let the solution curve of the differential equation

$$x{{dy} \over {dx}} - y = \sqrt {{y^2} + 16{x^2}} $$, $$y(1) = 3$$ be $$y = y(x)$$. Then y(2) is equal to:

A. 15
B. 11
C. 13
D. 17

**Answer:** A

<details><summary>Solution</summary>

Given,

$$x{{dy} \over {dx}} - y = \sqrt {{y^2} + 16x} $$

$$ \Rightarrow x{{dy} \over {dx}} = y + \sqrt {{y^2} + 16x} $$

$$ \Rightarrow {{dy} \over {dx}} = {y \over x} + \sqrt {{{\left( {{y \over x}} \right)}^2} + 16} $$

This is a homogenous different equation.

Let $${y \over x} = v$$

$$ \Rightarrow y = vx$$

$$ \Rightarrow {{dy} \over {dx}} = v + x{{dv} \over {dx}}$$

$$\therefore$$ $$v + x{{dv} \over {dx}} =v+ \sqrt {{v^2} + 16} $$

$$ \Rightarrow $$ $$ x{{dv} \over {dx}} = \sqrt {{v^2} + 16} $$

$$ \Rightarrow {{dv} \over {\sqrt {{v^2} + 16} }} = {{dx} \over x}$$

Integrating both sides, we get

$$\int {{{dv} \over {\sqrt {{v^2} + 16} }} = \int {{{dx} \over x}} } $$

$$ \Rightarrow \ln \left| {v + \sqrt {{v^2} + 16} } \right| = \ln x + \ln c$$

$$ \Rightarrow v + \sqrt {{v^2} + 16}  = cx$$

Now putting, $$v = {y \over x}$$, we get

$${y \over x} + \sqrt {{{{y^2}} \over {{x^2}}} + 16}  = cx$$

$$ \Rightarrow {y \over x} + \sqrt {{{{y^2} + 16{x^2}} \over {{x^2}}}}  = cx$$

$$ \Rightarrow y + \sqrt {{y^2} + 16{x^2}}  = c{x^2}$$ ...... (1)

Given, $$y(1) = 3$$

$$\therefore$$ When x = 1 then y = 3.

Putting in equation (1) we get,

$$3 + \sqrt {9 + 16}  = c.\,1$$

$$ \Rightarrow c = 8$$

$$\therefore$$ Solution of equation,

$$y + \sqrt {{y^2} + 16{x^2}}  = 8{x^2}$$

Now, y(2) means when x = 2 then y = ?

$$\therefore$$ $$y + \sqrt {{y^2} + 16 \times 4}  = 8 \times 4$$

$$ \Rightarrow y = 15$$

</details>

---

### Q128. (JEE MAIN 2022 · hard)

Let x = x(y) be the solution of the differential equation 

$$2y\,{e^{x/{y^2}}}dx + \left( {{y^2} - 4x{e^{x/{y^2}}}} \right)dy = 0$$ such that x(1) = 0. Then, x(e) is equal to :

A. $$e{\log _e}(2)$$
B. $$ - e{\log _e}(2)$$
C. $${e^2}{\log _e}(2)$$
D. $$ - {e^2}{\log _e}(2)$$

**Answer:** D

<details><summary>Solution</summary>

Given differential equation

$$2y{e^{{x \over {{y^2}}}}}dx + \left( {{y^2} - 4x{e^{{x \over {{y^2}}}}}} \right)dy = 0,\,x(1) = 0$$

$$ \Rightarrow {e^{{x \over {{y^2}}}}}[2ydx - 4xdy] =  - {y^2}dy$$

$$ \Rightarrow {e^{{x \over {{y^2}}}}}\left[ {{{2{y^2}dx - 4xydy} \over {{y^4}}}} \right] = {{ - 1} \over y}dy$$

$$ \Rightarrow 2{e^{{x \over {{y^2}}}}}d\left( {{x \over {{y^2}}}} \right) =  - {1 \over y}dy$$

$$ \Rightarrow 2{e^{{x \over {{y^2}}}}} =  - \ln y + c$$ ...... (i)

Now, using x(1) = 0, c = 2

So, for x(e), Put y = e in (i)

$$2{e^{{x \over {{e^2}}}}} =  - 1 + 2$$

$$ \Rightarrow {x \over {{e^2}}} = \ln \left( {{1 \over 2}} \right) \Rightarrow x(e) =  - {e^2}\ln 2$$

</details>

---

### Q129. (JEE MAIN 2022 · medium)

Let the slope of the tangent to a curve y = f(x) at (x, y) be given by 2 $$\tan x(\cos x - y)$$. If the curve passes through the point $$\left( {{\pi  \over 4},0} \right)$$, then the value of $$\int\limits_0^{\pi /2} {y\,dx} $$ is equal to :

A. $$(2 - \sqrt 2 ) + {\pi  \over {\sqrt 2 }}$$
B. $$2 - {\pi  \over {\sqrt 2 }}$$
C. $$(2 + \sqrt 2 ) + {\pi  \over {\sqrt 2 }}$$
D. $$2 + {\pi  \over {\sqrt 2 }}$$

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} = 2\tan x(\cos x - y)$$

$$ \Rightarrow {{dy} \over {dx}} + 2\tan xy = 2\sin x$$

$$I.F. = {e^{\int {2\tan xdx} }} = {\sec ^2}x$$

$$\therefore$$ Solution of D.E. will be

$$y(x){\sec ^2}x = \int {2\sin x{{\sec }^2}xdx} $$

$$y{\sec ^2}x = 2\sec x + c$$

$$\because$$ Curve passes through $$\left( {{\pi  \over 4},0} \right)$$

$$\therefore$$ $$c =  - 2\sqrt 2 $$

$$\therefore$$ $$y = 2\cos x - 2\sqrt 2 {\cos ^2}x$$

$$\therefore$$ $$\int_0^{\pi /2} {ydx = \int_0^{\pi /2} {(2\cos x - 2\sqrt 2 {{\cos }^2}x)\,dx} } $$

$$ = 2 - 2\sqrt 2 \,.\,{\pi  \over 4} = 2 - {\pi  \over {\sqrt 2 }}$$

</details>

---

### Q130. (JEE MAIN 2022 · hard)

Let the solution curve $$y = y(x)$$ of the differential equation

$$\left[ {{x \over {\sqrt {{x^2} - {y^2}} }} + {e^{{y \over x}}}} \right]x{{dy} \over {dx}} = x + \left[ {{x \over {\sqrt {{x^2} - {y^2}} }} + {e^{{y \over x}}}} \right]y$$

pass through the points (1, 0) and (2$$\alpha$$, $$\alpha$$), $$\alpha$$ > 0. Then $$\alpha$$ is equal to

A. $${1 \over 2}\exp \left( {{\pi  \over 6} + \sqrt e  - 1} \right)$$
B. $${1 \over 2}\exp \left( {{\pi  \over 6} + e - 1} \right)$$
C. $$\exp \left( {{\pi  \over 6} + \sqrt e  + 1} \right)$$
D. $$2\exp \left( {{\pi  \over 3} + \sqrt e  - 1} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$$\left( {{1 \over {\sqrt {1 - {{{y^2}} \over {{x^2}}}} }} + {e^{{y \over x}}}} \right){{dy} \over {dx}} = 1 + \left( {{1 \over {\sqrt {1 - {{{y^2}} \over {{x^2}}}} }} + {e^{{y \over x}}}} \right){y \over x}$$

Putting y = tx

$$\left( {{1 \over {\sqrt {1 - {t^2}} }} + {e^t}} \right)\left( {t + x{{dt} \over {dx}}} \right) = 1 + \left( {{1 \over {\sqrt {1 - {t^2}} }} + {e^t}} \right)t$$

$$ \Rightarrow x\left( {{1 \over {\sqrt {1 - {t^2}} }} + {e^t}} \right){{dt} \over {dx}} = 1$$

$$ \Rightarrow {\sin ^{ - 1}}t + {e^t} = \ln x + C$$

$$ \Rightarrow {\sin ^{ - 1}}\left( {{y \over x}} \right) + {e^{y/x}} = \ln x + C$$

at x = 1, y = 0

So, $$0 + {e^0} = 0 + C \Rightarrow C = 1$$

at $$(2\alpha ,\alpha )$$

$${\sin ^{ - 1}}\left( {{y \over x}} \right) + {e^{y/x}} = \ln x + 1$$

$$ \Rightarrow {\pi  \over 6} + {e^{{1 \over 2}}} - 1 = \ln (2\alpha )$$

$$ \Rightarrow \alpha  = {1 \over 2}{e^{\left( {{\pi  \over 6} + {e^{{1 \over 2}}} - 1} \right)}}$$

</details>

---

### Q131. (JEE MAIN 2022 · medium)

Let y = y(x) be the solution of the differential equation $$x(1 - {x^2}){{dy} \over {dx}} + (3{x^2}y - y - 4{x^3}) = 0$$, $$x > 1$$, with $$y(2) =  - 2$$. Then y(3) is equal to :

A. $$-$$18
B. $$-$$12
C. $$-$$6
D. $$-$$3

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} + {{y(3{x^2} - 1)} \over {x(1 - {x^2})}} = {{4{x^3}} \over {x(1 - {x^2})}}$$

$$IF = {e^{\int {{{3{x^2} - 1} \over {x - {x^3}}}dx} }} = {e^{ - \ln |{x^3} - x|}} = {e^{ - \ln ({x^3} - x)}} = {1 \over {{x^3} - x}}$$

Solution of D.E. can be given by

$$y.\,{1 \over {{x^3} - x}} = \int {{{4{x^3}} \over {x(1 - {x^2})}}.\,{1 \over {x({x^2} - 1)}}dx} $$

$$ \Rightarrow {y \over {{x^3} - x}} = \int {{{ - 4x} \over {{{({x^2} - 1)}^2}}}dx} $$

$$ \Rightarrow {y \over {{x^3} - x}} = {2 \over {({x^2} - 1)}} + c$$

at x = 2, y = $$-$$2

$${{ - 2} \over 6} = {2 \over 3} + c \Rightarrow c =  - 1$$

at $$x = 3 \Rightarrow {y \over {24}} = {2 \over 8} - 1 \Rightarrow y =  - 18$$

</details>

---

### Q132. (JEE MAIN 2022 · medium)

If the solution curve of the differential equation 

$$(({\tan ^{ - 1}}y) - x)dy = (1 + {y^2})dx$$ passes through the point (1, 0), then the abscissa of the point on the curve whose ordinate is tan(1), is

A. 2e
B. $${2 \over e}$$
C. 2
D. $${1 \over e}$$

**Answer:** B

<details><summary>Solution</summary>

$$\left( {({{\tan }^{ - 1}}y) - x} \right)dy = (1 + {y^2})dx$$

$${{dx} \over {dy}} + {x \over {1 + {y^2}}} = {{{{\tan }^{ - 1}}y} \over {1 + {y^2}}}$$

$$I.F. = {e^{\int {{1 \over {1 + {y^2}}}dy} }} = {e^{{{\tan }^{ - 1}}y}}$$

$$\therefore$$ Solution

$$x.\,{e^{{{\tan }^{ - 1}}y}} = \int {{{{e^{{{\tan }^{ - 1}}y}}{{\tan }^{ - 1}}y} \over {1 + {y^2}}}dy} $$

Let $${e^{{{\tan }^{ - 1}}y}} = t$$

$${{{e^{{{\tan }^{ - 1}}y}}} \over {1 + {y^2}}} = dt$$

$$ = x{e^{{{\tan }^{ - 1}}y}} = \int {\ln tdt = t\ln t - t + c} $$

$$\therefore$$ $$ = x{e^{{{\tan }^{ - 1}}y}} = {e^{{{\tan }^{ - 1}}y}}{\tan ^{ - 1}}y - {e^{{{\tan }^{ - 1}}y}} + c$$ ..... (i)

$$\because$$ It passes through (1, 0) $$\Rightarrow$$ c = 2

Now put y = tan1, then

$$ex = e - e + 2$$

$$ \Rightarrow x = {2 \over e}$$

</details>

---

### Q133. (JEE MAIN 2022 · medium)

Let $${{dy} \over {dx}} = {{ax - by + a} \over {bx + cy + a}}$$, where a, b, c are constants, represent a circle passing through the point (2, 5). Then the shortest distance of the point (11, 6) from this circle is :

A. 10
B. 8
C. 7
D. 5

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {{ax - by + a} \over {bx + cy + a}}$$

$$ = bx\,dy + cy\,dy + a\,dy = ax\,dx - by\,dx + a\,dx$$

$$ = cy\,dy + a\,dy - ax\,dx - a\,dx + b(x\,dy + y\,dx) = 0$$

$$ = c\int {y\,dy + a\int {x\,dx - a\int {dx + b\int {d(xy) = 0} } } } $$

$$ = {{c{y^2}} \over 2} + ay - {{a{x^2}} \over 2} - ax + bxy = k$$

$$ = a{x^2} - c{y^2} + 2ax - 2ay - 2bxy = k$$

Above equation is circle

$$\Rightarrow$$ a = $$-$$ c and b = 0

$$a{x^2} + a{y^2} + 2ax - 2ay = k$$

$$ \Rightarrow {x^2} + {y^2} + 2x - 2y = \lambda \,\,\,\,\,\,\,\left[ {\lambda  = {k \over a}} \right]$$

Passes through (2, 5)

$$4 + 25 + 4 - 10 = \lambda  \Rightarrow \lambda  = 23$$

Circle $$ \equiv {x^2} + {y^2} + 2x - 2y - 23 = 0$$

Centre ($$-$$1, 1) $$r = \sqrt {{{( - 1)}^2} + {1^2} + 23}  = 5$$

Shortest distance of $$(11,6) = \sqrt {{{12}^2} + {5^2}}  - 5$$

$$ = 13 - 5$$

$$ = 8$$

</details>

---

### Q134. (JEE MAIN 2022 · medium)

If $${{dy} \over {dx}} + {{{2^{x - y}}({2^y} - 1)} \over {{2^x} - 1}} = 0$$, x, y > 0, y(1) = 1, then y(2) is equal to :

A. $$2 + {\log _2}3$$
B. $$2 + {\log _3}2$$
C. $$2 - {\log _3}2$$
D. $$2 - {\log _2}3$$

**Answer:** D

<details><summary>Solution</summary>

$${{dy} \over {dx}} + {{{2^{x-y}}({2^y} - 1)} \over {{2^x} - 1}}=0$$, x, y > 0, y(1) = 1

$${{dy} \over {dx}} =  - {{{2^x}({2^y} - 1)} \over {{2^y}({2^x} - 1)}}$$

$$\int {{{{2^y}} \over {{2^y} - 1}}dy =  - \int {{{{2^x}} \over {{2^x} - 1}}dx} } $$

$$ = {{{{\log }_e}({2^y} - 1)} \over {{{\log }_e}2}} =  - {{{{\log }_e}({2^x} - 1)} \over {{{\log }_e}2}} + {{{{\log }_e}c} \over {{{\log }_e}2}}$$

$$ = |({2^y} - 1)({2^x} - 1)| = c$$

$$\because$$ $$y(1) = 1$$

$$\therefore$$ $$c = 1$$

$$ = |({2^y} - 1)({2^x} - 1)| = 1$$

For $$x = 2$$

$$|({2^y} - 1)3| = 1$$

$${2^y} - 1 = {1 \over 3} \Rightarrow 2y = {4 \over 3}$$

Taking log to base 2.

$$\therefore$$ $$y = 2 - {\log _2}3$$

</details>

---

### Q135. (JEE MAIN 2022 · medium)

If $$y = y(x)$$ is the solution of the differential equation 

$$x{{dy} \over {dx}} + 2y = x\,{e^x}$$, $$y(1) = 0$$ then the local maximum value 

of the function $$z(x) = {x^2}y(x) - {e^x},\,x \in R$$ is :

A. 1 $$-$$ e
B. 0
C. $${1 \over 2}$$
D. $${4 \over e} - e$$

**Answer:** D

<details><summary>Solution</summary>

$$x{{dy} \over {dx}} + 2y = x{e^x},\,\,y(1) = 0$$

$${{dy} \over {dx}} + {2 \over x}y = {e^x}$$, then $${e^{\int {{2 \over x}dx} }}dx = {x^2}$$

$$y\,.\,{x^2} = \int {{x^2}{e^x}dx} $$

$$y{x^2} = {x^2}{e^x} - \int {2x{e^x}dx} $$

$$ = {x^2}{e^x} - 2(x{e^x} - {e^x}) + c$$

$$y{x^2} = {x^2}{e^x} - 2x{e^x} + 2{e^x} + c$$

$$y{x^2} = ({x^2} - 2x + 2){e^x} + c$$

$$0 = e + c \Rightarrow c =  - e$$

$$y(x)\,.\,{x^2} - {e^x} = {(x - 1)^2}{e^x} - e$$

$$z(x) = {(x - 1)^2}{e^x} - e$$

For local maximum $$z'(x) = 0$$

$$\therefore$$ $$2(x - 1){e^x} + {(x - 1)^2}{e^x} = 0$$

$$\therefore$$ $$x =  - 1$$

And local maximum value $$ = z( - 1)$$

$$ = {4 \over e} - e$$

</details>

---

### Q136. (JEE MAIN 2022 · hard)

If the solution of the differential equation 

$${{dy} \over {dx}} + {e^x}\left( {{x^2} - 2} \right)y = \left( {{x^2} - 2x} \right)\left( {{x^2} - 2} \right){e^{2x}}$$ satisfies $$y(0) = 0$$, then the value of y(2) is _______________.

A. $$-$$1
B. 1
C. 0
D. e

**Answer:** C

<details><summary>Solution</summary>

$$\because$$ $${{dy} \over {dx}} + {e^x}({x^2} - 2)y = ({x^2} - 2x)({x^2} - 2){e^{2x}}$$

Here, $$I.F. = {e^{\int {{e^x}({x^2} - 2)dx} }}$$

$$ = {e^{({x^2} - 2x){e^x}}}$$

$$\therefore$$ Solution of the differential equation is

$$y\,.\,{e^{({x^2} - 2x){e^x}}} = \int {({x^2} - 2x)({x^2} - 2){e^{2x}}\,.\,{e^{({x^2} - 2x){e^x}}}dx} $$

$$ = \int {({x^2} - 2x){e^x}\,.\,({x^2} - 2){e^x}\,.\,{e^{({x^2} - 2x){e^x}}}dx} $$

Let $$({x^2} - 2x){e^x} = t$$

$$\therefore$$ $$({x^2} - 2){e^x}dx = dt$$

$$y\,.\,{e^{({x^2} - 2x){e^x}}} = \int {t\,.\,{e^t}dt} $$

$$y\,.\,{e^{({x^2} - 2x){e^x}}} = ({x^2} - 2x - 1){e^{({x^2} - 2x){e^x}}} + c$$

$$\therefore$$ $$y(0) = 0$$

$$\therefore$$ $$c = 1$$

$$\therefore$$ $$y = ({x^2} - 2x - 1) + {e^{(2x - {x^2}){e^x}}}$$

$$\therefore$$ $$y(2) =  - 1 + 1 = 0$$

</details>

---

### Q137. (JEE MAIN 2022 · medium)

If $$y = y(x)$$ is the solution of the differential equation 

$$2{x^2}{{dy} \over {dx}} - 2xy + 3{y^2} = 0$$ such that $$y(e) = {e \over 3}$$, then y(1) is equal to :

A. $${1 \over 3}$$
B. $${2 \over 3}$$
C. $${3 \over 2}$$
D. 3

**Answer:** B

<details><summary>Solution</summary>

$$2{x^2}{{dy} \over {dx}} - 2xy + 3{y^2} = 0$$

$$ \Rightarrow 2x(xdy - ydx) + 3{y^3}dx = 0$$

$$ \Rightarrow 2\left( {{{xdy - ydx} \over {{y^2}}}} \right) + 3{{dx} \over x} = 0$$

$$ \Rightarrow  - {{2x} \over y} + 3\ln x = C$$

$$\because$$ $$y(e) = {e \over 3} \Rightarrow  - 6 + 3 = C \Rightarrow C =  - 3$$

Now, at $$x = 1$$, $$ - {2 \over y} + 0 =  - 3$$

$$y = {2 \over 3}$$

</details>

---

### Q138. (JEE MAIN 2022 · hard)

Let $$g:(0,\infty ) \to R$$ be a differentiable function such that 

$$\int {\left( {{{x(\cos x - \sin x)} \over {{e^x} + 1}} + {{g(x)\left( {{e^x} + 1 - x{e^x}} \right)} \over {{{({e^x} + 1)}^2}}}} \right)dx = {{x\,g(x)} \over {{e^x} + 1}} + c} $$, for all x > 0, where c is an arbitrary constant. Then :

A. g is decreasing in $$\left( {0,{\pi  \over 4}} \right)$$
B. g' is increasing in $$\left( {0,{\pi  \over 4}} \right)$$
C. g + g' is increasing in $$\left( {0,{\pi  \over 2}} \right)$$
D. g $$-$$ g' is increasing in $$\left( {0,{\pi  \over 2}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$$
\int\left(\frac{x(\cos x-\sin x)}{e^x+1}+\frac{g(x)\left(e^x+1-x e^x\right)}{\left(e^x+1\right)^2}\right) d x=\frac{x g(x)}{e^x+1}+c
$$

On differentiating both sides w.r.t. $\mathrm{x}$, we get

$$
\begin{aligned}
&\left(\frac{x(\cos x-\sin x)}{e^x+1}+\frac{g(x)\left(e^x+1-x e^x\right.}{\left(e^x+1\right)^2}\right) \\\\
&=\frac{\left(e^x+1\right)\left(g(x)+x g^{\prime}(x)\right)-e^x \cdot x \cdot g(x)}{\left(e^x+1\right)^2} \\\\
&\left(e^x+1\right) x(\cos x-\sin x)+g(x)\left(e^x+1-x e^x\right) \\\\
&=\left(e^x+1\right)\left(g(x)+x g^{\prime}(x)\right)-e^x \cdot x \cdot g(x) \\\\
&\Rightarrow g g^{\prime}(x)=\cos x-\sin x \\\\
&\Rightarrow g(x)=\sin x+\cos x+C
\end{aligned}
$$

$\mathrm{g}(\mathrm{x})$ is increasing in $(0, \pi / 4)$

$g "(x)=-\sin x-\cos x0
$$

$\Rightarrow \phi$ is increasing

Hence option D is correct.

</details>

---

### Q139. (JEE MAIN 2022 · medium)

Let $$y = y(x)$$ be the solution of the differential equation $$(x + 1)y' - y = {e^{3x}}{(x + 1)^2}$$, with $$y(0) = {1 \over 3}$$. Then, the point $$x =  - {4 \over 3}$$ for the curve $$y = y(x)$$ is :

A. not a critical point
B. a point of local minima
C. a point of local maxima
D. a point of inflection

**Answer:** B

<details><summary>Solution</summary>

$$(x + 1){{dy} \over {dx}} - y = {e^{3x}}{(x + 1)^2}$$

$${{dy} \over {dx}} - {y \over {x + 1}} = {e^{3x}}(x + 1)$$

If $${e^{ - \int {{1 \over {x + 1}}x} }} = {e^{ - \log (x + 1)}} = {1 \over {x + 1}}$$

$$\therefore$$ $$y\left( {{1 \over {x + 1}}} \right) = \int {{{{e^{3x}}(x + 1)} \over {x + 1}}dx} $$

$${y \over {x + 1}} = \int {{e^{3x}}dx} $$

$${y \over {x + 1}} = {{{e^{3x}}} \over 3} + c$$

$$\because$$ $$y(0) = {1 \over 3}$$

$${1 \over 3} = {1 \over 3} + c$$

$$\therefore$$ $$c = 0$$

So : $$y = {{{e^{3x}}} \over 3}(x + 1)$$

$$y' = {e^{3x}}(x + 1) + {{{e^{3x}}} \over 3} = {e^{3x}}\left( {x + {4 \over 3}} \right)$$

$$y'' = 3{e^{3x}}\left( {x + {4 \over 3}} \right) + {e^{3x}} = {e^{3x}}(3x + 5)$$

$$y' = 0$$ at $$x = {{ - 4} \over 3}$$ & $$y'' = {e^{ - 4}}(1) > 0$$ at $$x = {{ - 4} \over 3}$$

$$ \Rightarrow x = {{ - 4} \over 3}$$ is point of local minima

</details>

---

### Q140. (JEE MAIN 2022 · medium)

If the solution curve $$y = y(x)$$ of the differential equation $${y^2}dx + ({x^2} - xy + {y^2})dy = 0$$, which passes through the point (1, 1) and intersects the line $$y = \sqrt 3 x$$ at the point $$(\alpha ,\sqrt 3 \alpha )$$, then value of $${\log _e}(\sqrt 3 \alpha )$$ is equal to :

A. $${\pi  \over 3}$$
B. $${\pi  \over 2}$$
C. $${\pi  \over 12}$$
D. $${\pi  \over 6}$$

**Answer:** C

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {{{y^2}} \over {xy - {x^2} - {y^2}}}$$

Put $$y = vx$$ we get

$$v + x{{dv} \over {dx}} = {{{v^2}} \over {v - 1 - {v^2}}}$$

$$ \Rightarrow x{{dv} \over {dx}} = {{{v^2} - {v^2} + v + {v^3}} \over {v - 1 - {v^2}}}$$

$$ \Rightarrow \int {{{v - 1 - {v^2}} \over {v(1 + {v^2})}}dv = \int {{{dx} \over x}} } $$

$${\tan ^{ - 1}}\left( {{y \over x}} \right) - \ln \left( {{y \over x}} \right) = \ln x + c$$

As it passes through (1, 1)

$$c = {\pi  \over 4}$$

$$ \Rightarrow {\tan ^{ - 1}}\left( {{y \over x}} \right)\ln \left( {{y \over x}} \right) = \ln x + {\pi  \over 4}$$

Put $$y = \sqrt 3 x$$ we get

$$ \Rightarrow {\pi  \over 3} - \ln \sqrt 3  = \ln x + {\pi  \over 4}$$

$$ \Rightarrow \ln x = {\pi  \over {12}} - \ln \sqrt 3  = \ln \alpha $$

$$\therefore$$ $$\ln \left( {\sqrt 3 \alpha } \right) = \ln \sqrt 3  + \ln \alpha $$

$$ = \ln \sqrt 3  + {\pi  \over {12}} - \ln \sqrt 3  = {\pi  \over {12}}$$

</details>

---

### Q141. (JEE MAIN 2022 · medium)

If x = x(y) is the solution of the differential equation 

$$y{{dx} \over {dy}} = 2x + {y^3}(y + 1){e^y},\,x(1) = 0$$; then x(e) is equal to :

A. $${e^3}({e^e} - 1)$$
B. $${e^e}({e^3} - 1)$$
C. $${e^2}({e^e} + 1)$$
D. $${e^e}({e^2} - 1)$$

**Answer:** A

<details><summary>Solution</summary>

$\frac{d x}{d y}-\frac{2 x}{y}=y^{2}(y+1) e^{y}$

$$
\text { If }=e^{\int-\frac{2}{y} d y}=e^{-2 \ln y}=\frac{1}{y^{2}}
$$

Solution is given by

$$
\begin{aligned}
&x \cdot \frac{1}{y^{2}}=\int y^{2}(y+1) e^{y} \cdot \frac{1}{y^{2}} d y \\\\
\Rightarrow & \frac{x}{y^{2}}=\int(y+1) e^{y} d y \\\\
\Rightarrow & \frac{x}{y^{2}}=y e^{y}+c
\end{aligned}
$$

$\Rightarrow x=y^{2}\left(y e^{y}+c\right)$ at, $y=1, x=0$

$\Rightarrow 0=1\left(1 \cdot e^{1}+c\right) \Rightarrow c=-e$ at $y=e$,

$x=e^{2}\left(e . e^{e}-e\right)$

</details>

---

### Q142. (JEE MAIN 2022 · hard)

Let $$y=y(x)$$ be the solution curve of the differential equation

$$\sin \left( {2{x^2}} \right){\log _e}\left( {\tan {x^2}} \right)dy + \left( {4xy - 4\sqrt 2 x\sin \left( {{x^2} - {\pi  \over 4}} \right)} \right)dx = 0$$, $$0 < x < \sqrt {{\pi  \over 2}} $$, which passes through the point $$\left(\sqrt{\frac{\pi}{6}}, 1\right)$$. Then $$\left|y\left(\sqrt{\frac{\pi}{3}}\right)\right|$$ is equal to ______________.


**Answer:** 1

<details><summary>Solution</summary>

$${{dy} \over {dx}} + y\left( {{{4x} \over {\sin (2{x^2})\ln (\tan {x^2})}}} \right) = {{4\sqrt 2 x\sin \left( {{x^2} - {\pi  \over 4}} \right)} \over {\sin (2{x^2})\ln (\tan {x^2})}}$$

$$I.F = {e^{\int {{{4x} \over {\sin (2{x^2})\ln (\tan {x^2})}}dx} }}$$

$$ = {e^{\ln |\ln (\tan {x^2})}} = \ln (\tan {x^2})$$

$$\therefore$$ $$\int {d(y.\ln (\tan {x^2})) = \int {{{4\sqrt 2 x\sin \left( {{x^2} - {\pi  \over 4}} \right)} \over {\sin (2{x^2})}}dx} } $$

$$ \Rightarrow y\ln (\tan {x^2}) = \ln \left| {{{\sec {x^2} + \tan {x^2}} \over {{\mathop{\rm cosec}\nolimits} \,{x^2} - \cot {x^2}}}} \right| + C$$

$$\ln \left( {{1 \over {\sqrt 3 }}} \right) = \ln \left( {{{{3 \over {\sqrt 3 }}} \over {2 - \sqrt 3 }}} \right) + C$$

$$e = \ln \left( {{1 \over {\sqrt 3 }}} \right) - \ln \left( {{{\sqrt 3 } \over {2 - \sqrt 3 }}} \right)$$

For $$y\left( {\sqrt {{\pi  \over 3}} } \right)$$

$$y\ln \left( {\sqrt 3 } \right) = \ln \left| {{{2 + \sqrt 3 } \over {{2 \over {\sqrt 3 }} + {1 \over {\sqrt 3 }}}}} \right| + \ln \left( {{1 \over {\sqrt 3 }}} \right) - \ln \left( {{{\sqrt 3 } \over {2\sqrt 3 }}} \right)$$

$$ = \ln \left( {2 + \sqrt 3 } \right) + \ln \left( {{1 \over {\sqrt 3 }}} \right) + \ln \left( {{1 \over {\sqrt 3 }}} \right) - \ln \left( {{{\sqrt 3 } \over {2 - \sqrt 3 }}} \right)$$

$$ \Rightarrow y\ln \sqrt 3  = \ln \left( {{1 \over {\sqrt 3 }}} \right)$$

$$ \Rightarrow {y \over 2}\ln 3 =  - {1 \over 2}\ln 3$$

$$ \Rightarrow y = 1$$

$$\therefore$$ $$\left| {y\left( {\sqrt {{\pi  \over 3}} } \right)} \right| = 1$$.

</details>

---

### Q143. (JEE MAIN 2022 · medium)

Suppose $$y=y(x)$$ be the solution curve to the differential equation $$\frac{d y}{d x}-y=2-e^{-x}$$ such that $$\lim\limits_{x \rightarrow \infty} y(x)$$ is finite. If $$a$$ and $$b$$ are respectively the $$x$$ - and $$y$$-intercepts of  the tangent to the curve at $$x=0$$, then the value of $$a-4 b$$ is equal to _____________.


**Answer:** 3

<details><summary>Solution</summary>

IF $$ = {e^{-x}}$$

$$y\,.\,{e^{-x}} =  - 2{e^{ - x}} + {{{e^{ - 2x}}} \over 2} + C$$

$$ \Rightarrow y =  - 2 + {e^{ - x}} + C{e^x}$$

$$\mathop {\lim }\limits_{x \to \infty } \,y(x)$$ is finite so $$C = 0$$

$$y =  - 2 + {e^{ - x}}$$

$$ \Rightarrow {\left. {{{dy} \over {dx}} =  - {e^{ - x}} \Rightarrow {{dy} \over {dx}}} \right|_{x = 0}} =  - 1$$

Equation of tangent

$$y + 1 =  - 1(x - 0)$$

or $$y + x =  - 1$$

So $$a =  - 1,\,b =  - 1$$

$$ \Rightarrow a - 4b = 3$$

</details>

---

### Q144. (JEE MAIN 2022 · hard)

Let a curve $$y=y(x)$$ pass through the point $$(3,3)$$ and the area of the region under this curve, above the $$x$$-axis and between the abscissae 3 and $$x(>3)$$ be $$\left(\frac{y}{x}\right)^{3}$$. If this curve also passes through the point $$(\alpha, 6 \sqrt{10})$$ in the first quadrant, then $$\alpha$$ is equal to ___________.


**Answer:** 6

<details><summary>Solution</summary>

$$\int\limits_3^x {f(x)dx = {{\left( {{{f(x)} \over x}} \right)}^3}} $$

$${x^3}\,.\,\int\limits_3^x {f(x)dx = {f^3}(x)} $$

Differentiate w.r.t. x

$${x^3}f(x) + 3{x^2}\,.\,{{{f^3}(x)} \over {{x^3}}} = 3{f^2}(x)f'(x)$$

$$ \Rightarrow 3{y^2}{{dy} \over {dx}} = {x^3}y + {{3{y^3}} \over x}$$

$$3xy{{dy} \over {dx}} = {x^4} + 3{y^2}$$

Let $${y^2} = t$$

$${3 \over 2}{{dt} \over {dx}} = {x^3} + {{3t} \over x}$$

$${{dt} \over {dx}} - {{2t} \over x} = {{2{x^3}} \over 3}$$

$$I.F. = \,.\,{e^{\int { - {2 \over x}dx} }} = {1 \over {{x^2}}}$$

Solution of differential equation

$$t\,.\,{1 \over {{x^2}}} = \int {{2 \over 3}x\,dx} $$

$${{{y^2}} \over {{x^2}}} = {{{x^2}} \over 3} + C$$

$${y^2} = {{{x^4}} \over 3} + C{x^2}$$

Curve passes through $$(3,3) \Rightarrow C =  - 2$$

$${y^2} = {{{x^4}} \over 3} - 2{x^2}$$

Which passes through $$\left( {\alpha ,6\sqrt {10} } \right)$$

$${{{\alpha ^4} - 6{\alpha ^2}} \over 3} = 360$$

$${\alpha ^4} - 6{\alpha ^2} - 1080 = 0$$

$$\alpha  = 6$$

</details>

---

### Q145. (JEE MAIN 2022 · medium)

Let $$y=y(x)$$ be the solution of the differential equation

$$\frac{d y}{d x}=\frac{4 y^{3}+2 y x^{2}}{3 x y^{2}+x^{3}}, y(1)=1$$.

If for some $$n \in \mathbb{N}, y(2) \in[n-1, n)$$, then $$n$$ is equal to _____________.


**Answer:** 3

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {y \over x}{{(4{y^2} + 2{x^2})} \over {(3{y^2} + {x^2})}}$$

Put $$y = vx$$

$$ \Rightarrow {{dy} \over {dx}} = v + x{{dv} \over {dx}}$$

$$ \Rightarrow v + x{{dv} \over {dx}} = {{v(4{v^2} + 2)} \over {(3{v^2} + 1)}}$$

$$ \Rightarrow x{{dv} \over {dx}} = v\left( {{{(4{v^2} + 2 - 3{v^2} - 1)} \over {3{v^2} + 1}}} \right)$$

$$ \Rightarrow \int {(3{v^2} + 1){{dv} \over {{v^3} + v}} = \int {{{dx} \over x}} } $$

$$ \Rightarrow \ln |{v^3} + v| = \ln x + c$$

$$ \Rightarrow \ln \left| {{{\left( {{y \over x}} \right)}^3} + \left( {{y \over x}} \right)} \right| = \ln x + C$$

$$ \downarrow \,y(1) = 1$$

$$ \Rightarrow C = \ln 2$$

$$\therefore$$ for $$y(2)$$

$$\ln \left( {{{{y^3}} \over 8} + {y \over 2}} \right) = 2\ln 2 \Rightarrow {{{y^3}} \over 8} + {y \over 2} = 4$$

$$ \Rightarrow [y(2)] = 2$$

$$ \Rightarrow n = 3$$

</details>

---

### Q146. (JEE MAIN 2022 · medium)

Let y = y(x), x > 1, be the solution of the differential equation $$(x - 1){{dy} \over {dx}} + 2xy = {1 \over {x - 1}}$$, with $$y(2) = {{1 + {e^4}} \over {2{e^4}}}$$. If $$y(3) = {{{e^\alpha } + 1} \over {\beta {e^\alpha }}}$$, then the value of $$\alpha  + \beta $$ is equal to _________.


**Answer:** 14

<details><summary>Solution</summary>

$\frac{d y}{d x}+y\left(\frac{2 x}{x-1}\right)=\frac{1}{(x-1)^{2}}$

$$
\text { I.F} =e^{\int \frac{2 x}{x-1} d x}
$$

$$
\begin{aligned}
& =e^{2 \int\left(\frac{x-1}{x-1}+\frac{1}{x-1}\right) d x} \\\\
& =e^{2 x+2 \ln (x-1)} \\\\
& =\mathrm{e}^{2 x}(\mathrm{x}-1)^{2}
\end{aligned}
$$

$\Rightarrow \int d\left(y \cdot e^{2 x}(x-1)^{2}\right)=\int e^{2 x} d x$

$\Rightarrow \quad y \cdot e^{2 x}(x-1)^{2}=\frac{e^{2 x}}{2}+c$

$\downarrow y(2)=\frac{1+e^{4}}{2 e^{4}}$

$\frac{1+e^{4}}{2 e^{4}} \cdot e^{4}=\frac{e^{4}}{2}+c$

$\Rightarrow \quad c=\frac{e^{4}}{2}\left(\frac{1+e^{4}-e^{4}}{e^{4}}\right)=\frac{1}{2}$

$\Rightarrow \quad y \cdot e^{2 x}(x-1)^{2}=\frac{e^{2 x}+1}{2}$

$$
\downarrow y(3)=\frac{e^{\alpha}+1}{\beta e^{\alpha}}
$$

$\Rightarrow \frac{e^{\alpha}+1}{\beta e^{\alpha}} \cdot e^{6} \cdot 4=\frac{e^{6}+1}{2}$

$\Rightarrow \alpha=6$ and $\beta=8 \Rightarrow \alpha+\beta=14$

</details>

---

### Q147. (JEE MAIN 2022 · hard)

Let y = y(x) be the solution of the differential equation $${{dy} \over {dx}} + {{\sqrt 2 y} \over {2{{\cos }^4}x - {{\cos }^2}x}} = x{e^{{{\tan }^{ - 1}}(\sqrt 2 \cot 2x)}},\,0 < x < {\pi  \over 2}$$ with $$y\left( {{\pi  \over 4}} \right) = {{{\pi ^2}} \over {32}}$$. If $$y\left( {{\pi  \over 3}} \right) = {{{\pi ^2}} \over {18}}{e^{ - {{\tan }^{ - 1}}(\alpha )}}$$, then the value of 3$$\alpha$$^{2} is equal to ___________.


**Answer:** 2

<details><summary>Solution</summary>

$\frac{d y}{d x}+\frac{2 \sqrt{2} y}{1+\cos ^{2} 2 x}=x e^{\tan ^{-1}(\sqrt{2} \cot 2 x)}$

I.F. $=e^{\int \frac{2 \sqrt{2} d x}{1+\cos ^{2} 2 x}}=e^{\sqrt{2} \int \frac{2 \sec ^{2} 2 x}{2+\tan ^{2} 2 x} d x}$ $=e^{\tan ^{-1}\left(\frac{\tan 2 x}{\sqrt{2}}\right)}$

$\Rightarrow y \cdot e^{\tan ^{-1}\left(\frac{\tan 2 x}{\sqrt{2}}\right)}=\int x e^{\tan ^{-1}(\sqrt{2} \cot 2 x)}$

$$
\cdot e^{\tan ^{-1}\left(\frac{\tan 2 x}{\sqrt{2}}\right)} d x+c
$$

$\Rightarrow y \cdot e^{\tan ^{-1}\left(\frac{\tan 2 x}{\sqrt{2}}\right)}=e^{\frac{\pi}{2}} \cdot \frac{x^{2}}{2}+c$

When $x=\frac{\pi}{4}, y=\frac{\pi^{2}}{32}$ gives $c=0$

When $x=\frac{\pi}{3}, y=\frac{\pi^{2}}{18} e^{-\tan ^{-1} \alpha}$

So $\frac{\pi^{2}}{18} e^{-\tan ^{-1} \alpha} \cdot e^{-\tan ^{-1}\left(-\sqrt{\left.\frac{3}{2}\right)}\right.}=e^{\pi / 2} \frac{\pi^{2}}{18}$

$\Rightarrow \quad-\tan ^{-1} \alpha+\tan ^{-1}\left(\sqrt{\frac{3}{2}}\right)=\frac{\pi}{2}$

$\Rightarrow \tan ^{-1}(-\alpha)=\tan ^{-1}\left(\sqrt{\frac{2}{3}}\right)$

$\Rightarrow \alpha=-\sqrt{\frac{2}{3}} \Rightarrow 3 \alpha^{2}=2$

</details>

---

### Q148. (JEE MAIN 2022 · medium)

Let $$y = y(x)$$ be the solution of the differential equation $$(1 - {x^2})dy = \left( {xy + ({x^3} + 2)\sqrt {1 - {x^2}} } \right)dx, - 1 < x < 1$$, and $$y(0) = 0$$. If $$\int_{{{ - 1} \over 2}}^{{1 \over 2}} {\sqrt {1 - {x^2}} y(x)dx = k} $$, then k^{$$-$$1} is equal to _____________.


**Answer:** 320

<details><summary>Solution</summary>

$$\left( {1 - {x^2}} \right)dy = \left( {xy + \left( {{x^3} + 2} \right)\sqrt {1 - {x^2}} } \right)dx$$

$$\therefore$$ $${{dy} \over {dx}} - {x \over {1 - {x^2}}}y = {{{x^3} + 3} \over {\sqrt {1 - {x^2}} }}$$

$$\therefore$$ $$I.F. = {e^{\int { - {x \over {1 - {x^2}}}dx} }} = \sqrt {1 - {x^2}} $$

Solution is

$$y.\,\sqrt {1 - {x^2}}  = \int {\left( {{x^3} + 3} \right)dx} $$

$$y.\,\sqrt {1 - {x^2}}  = {{{x^4}} \over 4} + 3x + c$$

$$\because$$ $$y(0) = 0 \Rightarrow c = 0$$

$$\therefore$$ $$y(x) = {{{x^4} + 12x} \over {4\sqrt {1 - {x^2}} }}$$

$$\therefore$$ $$\int_{{{ - 1} \over 2}}^{{1 \over 2}} {\sqrt {1 - {x^2}} y(x)dx = \int_{{{ - 1} \over 2}}^{{1 \over 2}} {\left( {{{{x^4} + 12x} \over 4}} \right)dx = \int_0^{{1 \over 2}} {{{{x^4}} \over 2}dx} } } $$

$$\therefore$$ $$k = {1 \over {320}}$$

$$\therefore$$ $$ = {k^{ - 1}} = 320$$

</details>

---

### Q149. (JEE MAIN 2022 · medium)

Let the solution curve y = y(x) of the differential equation 

$$(4 + {x^2})dy - 2x({x^2} + 3y + 4)dx = 0$$ pass through the origin. Then y(2) is equal to _____________.


**Answer:** 12

<details><summary>Solution</summary>

$$(4 + {x^2})dy - 2x({x^2} + 3y + 4)dx = 0$$

$$ \Rightarrow {{dy} \over {dx}} = \left( {{{6x} \over {{x^2} + 4}}} \right)y + 2x$$

$$ \Rightarrow {{dy} \over {dx}} - \left( {{{6x} \over {{x^2} + 4}}} \right)y = 2x$$

$$I.F. = {e^{ - 3\ln ({x^2} + 4)}} = {1 \over {{{({x^2} + 4)}^3}}}$$

So $${y \over {{{({x^2} + 4)}^3}}} = \int {{{2x} \over {{{({x^2} + 4)}^3}}}dx + c} $$

$$ \Rightarrow y =  - {1 \over 2}({x^2} + 4) + c{({x^2} + 4)^3}$$

When x = 0, y = 0 gives $$c = {1 \over {32}}$$,

So, for x = 2, y = 12

</details>

---

### Q150. (JEE MAIN 2022 · hard)

Let $$S = (0,2\pi ) - \left\{ {{\pi  \over 2},{{3\pi } \over 4},{{3\pi } \over 2},{{7\pi } \over 4}} \right\}$$. Let $$y = y(x)$$, x $$\in$$ S, be the solution curve of the differential equation $${{dy} \over {dx}} = {1 \over {1 + \sin 2x}},\,y\left( {{\pi  \over 4}} \right) = {1 \over 2}$$. If the sum of abscissas of all the points of intersection of the curve y = y(x) with the curve $$y = \sqrt 2 \sin x$$ is $${{k\pi } \over {12}}$$, then k is equal to _____________.


**Answer:** 42

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {1 \over {1 + \sin 2x}}$$

$$ \Rightarrow dy = {{{{\sec }^2}xdx} \over {{{(1 + \tan x)}^2}}}$$

$$ \Rightarrow y =  - {1 \over {1 + \tan x}} + c$$

When $$x = {\pi  \over 4}$$, $$y = {1 \over 2}$$ gives c = 1

So $$y = {{\tan x} \over {1 + \tan x}} \Rightarrow y = {{\sin x} \over {\sin x + \cos x}}$$

Now, $$y = \sqrt 2 \sin x \Rightarrow \sin x = 0$$

or $$\sin x + \cos x = {1 \over {\sqrt 2 }}$$

$$\sin x = 0$$ gives $$x = \pi $$ only.

and $$\sin x + \cos x = {1 \over {\sqrt 2 }} \Rightarrow \sin \left( {x + {\pi  \over 4}} \right) = {1 \over 2}$$

So $$x + {\pi  \over 4} = {{5\pi } \over 6}$$ or $${{13\pi } \over 6} \Rightarrow x = {{7\pi } \over {12}}$$ or $${{23\pi } \over {12}}$$

Sum of all solutions $$ = \pi  + {{7\pi } \over {12}} + {{23\pi } \over {12}} = {{42\pi } \over {12}}$$

Hence, $$k = 42$$.

</details>

---

### Q151. (JEE ADVANCED 2022 · medium)

For $x \in \mathbb{R}$, let the function $y(x)$ be the solution of the differential equation

$$
\frac{d y}{d x}+12 y=\cos \left(\frac{\pi}{12} x\right), \quad y(0)=0
$$

Then, which of the following statements is/are TRUE ?

A. $y(x)$ is an increasing function
B. $y(x)$ is a decreasing function
C. There exists a real number $\beta$ such that the line $y=\beta \quad$ intersects the curve $y=y(x)$ at infinitely many points
D. $y(x)$ is a periodic function

**Answer:** C

<details><summary>Solution</summary>

Given, $$
\frac{d y}{d x}+12 y=\cos \left(\frac{\pi}{12} x\right)
$$

This is a linear differential equation.

Where P = 12 and Q = $\cos \left(\frac{\pi}{12} x\right)$

$$
\text { I.F. }=e^{\int P d x}=e^{\int 12 d x}=e^{12 x}
$$

Solution of differencial equation is

$$y \times I.F = \int {Q \times \left( {I.F} \right)} dx$$

$$y \times \text { I.F. }=\int e^{12 x} \cdot \cos \left(\frac{\pi}{12} x\right) d x $$

$$
\Rightarrow y e^{12 x}=\frac{e^{12 x}}{12^2+\left(\frac{\pi}{12}\right)^2}\left(12 \cos \frac{\pi}{12} x+\frac{\pi}{12} \sin \frac{\pi}{12} x\right)+C $$

[As $$\int {{e^{ax}}.\cos \left( {bx} \right)dx}  = {{{e^{ax}}} \over {{a^2} + {b^2}}}\left\{ {a\cos \left( {bx} \right) + b\sin \left( {bx} \right)} \right\} + C$$]

$$
 \Rightarrow y=\frac{12}{(12)^4+\pi^2}\left\{(12)^2 \cos \left(\frac{\pi x}{12}\right)+\pi \sin \left(\frac{\pi x}{12}\right)\right\}
+\frac{C}{e^{12 x}}

$$

$$
\begin{aligned}
& \text { Given }, y(0)=0 \\\\
& \Rightarrow 0=\frac{12 \cdot\left(12^2\right)}{12^4+\pi^2}+C \\\\
& \Rightarrow C=\frac{-12^3}{12^4+\pi^2} \\\\
& \therefore y=\frac{12}{12^4+\pi^2}\left[12^2 \cos \left(\frac{\pi x}{12}\right)+\pi \sin \left(\frac{\pi x}{12}\right)-12^2 \cdot e^{-12 x}\right]
\end{aligned}
$$

$y(x)$ is not a periodic function as $e^{-12 x}$ is a non-periodic function.

$$ \therefore $$ Option (D) is a wrong statement.

$$
\begin{aligned}
& \text { Now } \frac{d y}{d x}=\frac{12}{12^4+\pi^2}[{-12 \pi \sin \left(\frac{\pi x}{12}\right)+\frac{\pi^2}{12} \cos \left(\frac{\pi x}{12}\right)}+12^3 \mathrm{e}^{-12 x}]
\end{aligned}
$$

Values of ${-12 \pi \sin \left(\frac{\pi x}{12}\right)+\frac{\pi^2}{12} \cos \left(\frac{\pi x}{12}\right)}$ varies between  $\left(-\sqrt{144 \pi^2+\frac{\pi^4}{144}},-12 \pi \sqrt{1+\frac{\pi^2}{12^4}}\right)$

So, $\mathrm{f}(\mathrm{x})$ is neither increasing nor decreasing.

$$ \therefore $$ Option (A) and (B) are wrong statements.

For some $\beta \in R, y=\beta$ intersects $y=f(x)$ at infinitely many points.

So option $\mathrm{C}$ is correct.

</details>

---

### Q152. (JEE ADVANCED 2022 · medium)

If $y(x)$ is the solution of the differential equation

$$
x d y-\left(y^{2}-4 y\right) d x=0 \text { for } x > 0,  y(1)=2,
$$

and the slope of the curve $y=y(x)$ is never zero, then the value of $10 y(\sqrt{2})$ is


**Answer:** 8

<details><summary>Solution</summary>

$$xdy = ({y^2} - 4y)dx = 0$$

$$ \Rightarrow xdy = ({y^2} - 4y)dx$$

$$ \Rightarrow {{dy} \over {({y^2} - 4x)}} = {{dx} \over x}$$

$$ \Rightarrow {{dy} \over {y(y - 4)}} = {{dx} \over x}$$

$$ \Rightarrow {1 \over 4} \times {{y - (y - 4)} \over {y(y - 4)}}dy = {{dx} \over x}$$

$$ \Rightarrow {1 \over 4}\left( {{1 \over {y - 4}} - {1 \over y}} \right)dy = {{dx} \over x}$$

Integrating both side, we get

$$ \Rightarrow {1 \over 4}\int {\left( {{1 \over {y - 4}} - {1 \over y}} \right)dy = \int {{{dx} \over x}} } $$

$$ \Rightarrow {1 \over 4}\left( {\ln \left| {{{y - 4} \over y}} \right|} \right) = \ln |x| + {1 \over 4}\ln C$$ (Cont.)

$$ \Rightarrow {1 \over 4}\ln \left| {{{y - 4} \over y}} \right| = \ln x + {1 \over 4}\ln C$$ [As $$x > 0$$, so $$|x| = x$$]

$$ \Rightarrow \ln \left| {{{y - 4} \over y}} \right| = 4\ln x + \ln C$$

$$ \Rightarrow \ln \left| {{{y - 4} \over y}} \right| = \ln ({x^4}C)$$

$$ \Rightarrow {{y - 4} \over y} = \, \pm \,C{x^4}$$

$$ \Rightarrow {{y - 4} \over y} = \lambda {x^4}$$ [Assume $$ \pm \,C = \lambda $$]

Given, $$y(1) = 2$$

$$\therefore$$ $${{2 - 4} \over 2} = \lambda {(1)^4}$$

$$ \Rightarrow \lambda  = -1$$

$$\therefore$$ $${{y - 4} \over y} =  - {x^4}$$

Now, $$y(\sqrt 2 ) =  - {(\sqrt 2 )^4} = {{y - 4} \over y}$$

$$ \Rightarrow {{y - 4} \over y} =  - 4$$

$$ \Rightarrow y - 4 =  - 4y$$

$$ \Rightarrow 5y = 4$$

$$ \Rightarrow y = {4 \over 5}$$

$$\therefore$$ $$10y(\sqrt 2 ) = 10 \times {4 \over 5} = 8$$

</details>

---

### Q153. (JEE MAIN 2021 · medium)

If y = y(x) is the solution curve of the differential equation $${x^2}dy + \left( {y - {1 \over x}} \right)dx = 0$$ ; x > 0 and y(1) = 1, then $$y\left( {{1 \over 2}} \right)$$ is equal to :

A. $${3 \over 2} - {1 \over {\sqrt e }}$$
B. $$3 + {1 \over {\sqrt e }}$$
C. 3 + e
D. 3 $$-$$ e

**Answer:** D

<details><summary>Solution</summary>

$${x^2}dy + \left( {y - {1 \over x}} \right)dx = 0$$ ; x > 0, y(1) = 1

$${x^2}dy + {{(xy - 1)} \over x}dx = 0$$

$${x^2}dy = {{(xy - 1)} \over x}dx$$

$${{dy} \over {dx}} = {{1 - xy} \over {{x^3}}}$$

$${{dy} \over {dx}} = {1 \over {{x^3}}} - {y \over {{x^2}}}$$

$${{dy} \over {dx}} = {1 \over {{x^2}}}.y = {1 \over {{x^3}}}$$

If $${e^{\int {{1 \over {{x^2}}}dx} }} = {e^{ - {1 \over x}}}$$

$$y{e^{ - {1 \over x}}} = \int {{1 \over {{x^3}}}.{e^{ - {1 \over x}}}} $$

$$y{e^{ - {1 \over x}}} = {e^{ - x}}\left( {1 + {1 \over x}} \right) + C$$

$$1.\,{e^{ - 1}} = {e^{ - 1}}(2) + C$$

$$C =  - {e^{ - 1}} =  - {1 \over e}$$

$$y{e^{ - {1 \over x}}} = {e^{ - {1 \over x}}}\left( {1 + {1 \over x}} \right) - {1 \over e}$$

$$y\left( {{1 \over 2}} \right) = 3 - {1 \over e} \times {e^2}$$

$$y\left( {{1 \over 2}} \right) = 3 - e$$

</details>

---

### Q154. (JEE MAIN 2021 · medium)

If $${{dy} \over {dx}} = {{{2^x}y + {2^y}{{.2}^x}} \over {{2^x} + {2^{x + y}}{{\log }_e}2}}$$, y(0) = 0, then for y = 1, the value of x lies in the interval :

A. (1, 2)
B. $$\left( {{1 \over 2},1} \right]$$
C. (2, 3)
D. $$\left( {0,{1 \over 2}} \right]$$

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {{{2^x}(y + {2^y})} \over {{2^x}(1 + {2^y}\ln 2)}}$$

$$ \Rightarrow \int {{{(1 + {2^y})\ln 2} \over {(y + {2^y})}}dy = \int {dx} } $$

$$ \Rightarrow \ln \left| {y + {2^y}} \right| = x + c$$

x = 0; y = 0 $$\Rightarrow$$ c = 0

$$ \Rightarrow x = \ln \left| {y + {2^y}} \right|$$

$$\Rightarrow$$ at y = 1, x = ln3

$$\because$$ $$3 \in (e,{e^2}) \Rightarrow x \in (1,2)$$

</details>

---

### Q155. (JEE MAIN 2021 · medium)

If $$y{{dy} \over {dx}} = x\left[ {{{{y^2}} \over {{x^2}}} + {{\phi \left( {{{{y^2}} \over {{x^2}}}} \right)} \over {\phi '\left( {{{{y^2}} \over {{x^2}}}} \right)}}} \right]$$, x > 0, $$\phi$$ > 0, and y(1) = $$-$$1, then $$\phi \left( {{{{y^2}} \over 4}} \right)$$ is equal to :

A. 4 $$\phi$$ (2)
B. 4$$\phi$$ (1)
C. 2 $$\phi$$ (1)
D. $$\phi$$ (1)

**Answer:** B

<details><summary>Solution</summary>

Let, $$y = tx$$

$${{dy} \over {dx}} = t + x{{dt} \over {dx}}$$

$$\therefore$$ $$tx\left( {t + x{{dt} \over {dx}}} \right) = x\left( {{t^2} + {{\varphi ({t^2})} \over {\varphi '({t^2})}}} \right)$$

$${t^2} + xt{{dt} \over {dx}} = {t^2} + {{\varphi ({t^2})} \over {\varphi '({t^2})}}$$

$$\int {{{t\varphi '({t^2})} \over {\varphi ({t^2})}}} dt = \int {{{dx} \over x}} $$

Let $$\varphi ({t^2}) = p$$

$$\therefore$$ $$\varphi '({t^2})2tdt = dp$$

$$ \Rightarrow \int {{{dy} \over {2p}}}  = \int {{{dx} \over x}} $$

$${1 \over 2}\ln \varphi ({t^2}) = \ln x + \ln c$$

$$\varphi ({t^2}) = {x^2}k$$

$$\varphi \left( {{{{y^2}} \over {{x^2}}}} \right) = k{x^2},\varphi (1) = k$$

$$\varphi \left( {{{{y^2}} \over 4}} \right) = 4\varphi (1)$$

</details>

---

### Q156. (JEE MAIN 2021 · medium)

If $${{dy} \over {dx}} = {{{2^{x + y}} - {2^x}} \over {{2^y}}}$$, y(0) = 1, then y(1) is equal to :

A. log_{2}(2 + e)
B. log_{2}(1 + e)
C. log_{2}(2e)
D. log_{2}(1 + e^{2})

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {{{2^{x + y}} - {2^x}} \over {{2^y}}}$$

$${2^y}{{dy} \over {dx}} = {2^x}({2^y} - 1)$$

$$\int {{{{2^y}} \over {{2^y} - 1}}dy = \int {{2^x}\,dx} } $$

$${{\ln ({2^y} - 1)} \over {\ln 2}} = {{{2^x}} \over {\ln 2}} + C$$

$$ \Rightarrow {\log _2}({2^y} - 1) = {2^x}{\log _2}e + C$$

$$\because$$ $$y(0) = 1 \Rightarrow 0 = {\log _2}e + C$$

$$C =  - {\log _2}e$$

$$ \Rightarrow {\log _2}({2^y} - 1) = ({2^x} - 1){\log _2}e$$

put x = 1, $${\log _2}({2^y} - 1) = {\log _2}e$$

2^{y} = e + 1

y = log_{2}(e + 1) Ans.

</details>

---

### Q157. (JEE MAIN 2021 · medium)

A differential equation representing the family of parabolas with axis parallel to y-axis and whose length of latus rectum is the distance of the point (2, $$-$$3) from the line 3x + 4y = 5, is given by :

A. $$10{{{d^2}y} \over {d{x^2}}} = 11$$
B. $$11{{{d^2}x} \over {d{y^2}}} = 10$$
C. $$10{{{d^2}x} \over {d{y^2}}} = 11$$
D. $$11{{{d^2}y} \over {d{x^2}}} = 10$$

**Answer:** D

<details><summary>Solution</summary>

Length of latus rectum

$$= {{|3(2) + 4( - 3) - 5|} \over 5} = {{11} \over 5}$$

$${(x - h)^2} = {{11} \over 5}(y - k)$$

differentiate w.r.t. 'x' :-

$$2(x - h) = {{11} \over 5}{{dy} \over {dx}}$$

again differentiate

$$2 = {{11} \over 5}{{{d^2}y} \over {d{x^2}}}$$

$${{11{d^2}y} \over {d{x^2}}} = 10$$

</details>

---

### Q158. (JEE MAIN 2021 · medium)

If the solution curve of the differential equation (2x $$-$$ 10y^{3})dy + ydx = 0, passes through the points (0, 1) and (2, $$\beta$$), then $$\beta$$ is a root of the equation :

A. y^{5} $$-$$ 2y $$-$$ 2 = 0
B. 2y^{5} $$-$$ 2y $$-$$ 1 = 0
C. 2y^{5} $$-$$ y^{2} $$-$$ 2 = 0
D. y^{5} $$-$$ y^{2} $$-$$ 1 = 0

**Answer:** D

<details><summary>Solution</summary>

$$(2x - 10{y^3})dy + ydx = 0$$

$$ \Rightarrow {{dx} \over {dy}} + \left( {{2 \over y}} \right)x = 10{y^2}$$

$$I.F. = {e^{\int {{2 \over y}dy} }} = {e^{2\ln (y)}} = {y^2}$$

Solution of D.E. is

$$\therefore$$ $$x\,.\,y = \int {(10{y^2}){y^2}.\,dy} $$

$$x{y^2} = {{10{y^5}} \over 5} + C \Rightarrow x{y^2} = 2{y^5} + C$$

It passes through (0, 1) $$\to$$ 0 = 2 + C $$\Rightarrow$$ C = $$-$$2

$$\therefore$$ Curve is $$x{y^2} = 2{y^5} - 2$$

Now, it passes through (2, $$\beta$$)

$$2{\beta ^2} = 2{\beta ^5} - 2 \Rightarrow {\beta ^5} - {\beta ^2} - 1 = 0$$

$$\therefore$$ $$\beta$$ is root of an equation $${y^5} - {y^2} - 1 = 0$$

</details>

---

### Q159. (JEE MAIN 2021 · medium)

Let y = y(x) be the solution of the differential equation

 $${{dy} \over {dx}} = 2(y + 2\sin x - 5)x - 2\cos x$$ such that y(0) = 7. Then y($$\pi$$) is equal to :

A. $$2{e^{{\pi ^2}}} + 5$$
B. $${e^{{\pi ^2}}} + 5$$
C. $$3{e^{{\pi ^2}}} + 5$$
D. $$7{e^{{\pi ^2}}} + 5$$

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} - 2xy = 2(2\sin x - 5)x - 2\cos x$$

IF = $${e^{ - {x^2}}}$$

So, $$y.{e^{ - {x^2}}} = \int {{e^{ - {x^2}}}(2x(2\sin x - 5) - 2\cos x)dx} $$

$$ \Rightarrow y.{e^{ - {x^2}}} = {e^{ - {x^2}}}(5 - 2\sin x) + c$$

$$ \Rightarrow y = 5 - 2\sin x + c.{e^{{x^2}}}$$

Given at x = 0, y = 7

$$\Rightarrow$$ 7 = 5 + c $$\Rightarrow$$ c = 2

So, $$y = 5 - 2\sin x + 2{e^{{x^2}}}$$

Now, at x = $$\pi$$,

y = 5 + 2$${e^{{x^2}}}$$

</details>

---

### Q160. (JEE MAIN 2021 · medium)

Let us consider a curve, y = f(x) passing through the point ($$-$$2, 2) and the slope of the tangent to the curve at any point (x, f(x)) is given by f(x) + xf'(x) = x^{2}. Then :

A. $${x^2} + 2xf(x) - 12 = 0$$
B. $${x^3} + xf(x) + 12 = 0$$
C. $${x^3} - 3xf(x) - 4 = 0$$
D. $${x^2} + 2xf(x) + 4 = 0$$

**Answer:** C

<details><summary>Solution</summary>

$$y + {{xdy} \over {dx}} = {x^2}$$ (given)

$$ \Rightarrow {{dy} \over {dx}} + {y \over x} = x$$

If $${e^{\int {{1 \over x}dx} }} = x$$

Solution of DE

$$ \Rightarrow y\,.\,x = \int {x\,.\,x\,dx} $$

$$ \Rightarrow xy = {{{x^3}} \over 3} + {c \over 3}$$

Passes through ($$-$$2, 2), so

$$-$$12 = $$-$$ 8 + c $$\Rightarrow$$ c = $$-$$ 4

$$\therefore$$ 3xy = x^{3} $$-$$ 4

i.e. 3x . f(x) = x^{3} $$-$$ 4

</details>

---

### Q161. (JEE MAIN 2021 · medium)

Let y(x) be the solution of the differential equation 

2x^{2} dy + (e^{y} $$-$$ 2x)dx = 0, x > 0. If y(e) = 1, then y(1) is equal to :

A. 0
B. 2
C. log_{e} 2
D. log_{e} (2e)

**Answer:** C

<details><summary>Solution</summary>

$$2{x^2}dy + ({e^y} - 2x)dx = 0$$

$${{dy} \over {dx}} + {{{e^y} - 2x} \over {2{x^2}}} = 0 \Rightarrow {{dy} \over {dx}} + {{{e^y}} \over {2{x^2}}} - {1 \over x} = 0$$

$${e^{ - y}}{{dy} \over {dx}} - {{{e^{ - y}}} \over x} =  - {1 \over {2{x^2}}} \Rightarrow $$ Put $${e^{ - y}} = z$$

$${{ - dz} \over {dx}} - {z \over x} =  - {1 \over {2{x^2}}} \Rightarrow xdz + zdx = {{dx} \over {2x}}$$

$$d(xz) = {{dx} \over {2x}} \Rightarrow xz = {1 \over 2}{\log _e}x + c$$

$$x{e^{ - y}} = {1 \over 2}{\log _e}x + c$$, passes through (e, 1)

$$ \Rightarrow C = {1 \over 2}$$

$$x{e^{ - y}} = {{{{\log }_e}ex} \over 2}$$

$${e^{ - y}} = {1 \over 2} \Rightarrow y = {\log _e}2$$

</details>

---

### Q162. (JEE MAIN 2021 · medium)

Let y = y(x) be a solution curve of the differential equation $$(y + 1){\tan ^2}x\,dx + \tan x\,dy + y\,dx = 0$$, $$x \in \left( {0,{\pi  \over 2}} \right)$$. If $$\mathop {\lim }\limits_{x \to 0 + } xy(x) = 1$$, then the value of $$y\left( {{\pi  \over 4}} \right)$$ is :

A. $$ - {\pi  \over 4}$$
B. $${\pi  \over 4} - 1$$
C. $${\pi  \over 4} + 1$$
D. $${\pi  \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

$$(y + 1){\tan ^2}x\,dx + \tan x\,dy + y\,dx = 0$$

or $${{dy} \over {dx}} + {{{{\sec }^2}x} \over {\tan x}}.y =  - \tan x$$

$$IF = {e^{\int {{{{{\sec }^2}x} \over {\tan x}}dx} }} = {e^{\ln \tan x}} = \tan x$$

$$\therefore$$ $$y\tan x =  - \int {{{\tan }^2}x\,dx} $$

or $$y\tan x =  - \tan x + x + C$$

or $$y =  - 1 + {x \over {\tan x}} + {C \over {\tan x}}$$

or $$\mathop {\lim }\limits_{x \to 0} xy =  - x + {{{x^2}} \over {\tan x}} + {{Cx} \over {\tan x}} = 1$$

or C = 1

$$y(x) = \cot x + x\cot x - 1$$

$$y\left( {{\pi  \over 4}} \right) = {\pi  \over 4}$$

</details>

---

### Q163. (JEE MAIN 2021 · medium)

Let y = y(x) be the solution of the differential 

equation (x $$-$$ x^{3})dy = (y + yx^{2} $$-$$ 3x^{4})dx, x > 2. If y(3) = 3, then y(4) is equal to :

A. 4
B. 12
C. 8
D. 16

**Answer:** B

<details><summary>Solution</summary>

$$(x - {x^3})dy = (y + y{x^2} - 3{x^4})dx$$

$$ \Rightarrow xdy - ydx = (y{x^2} - 3{x^4})dx + {x^3}dy$$

$$ \Rightarrow {{xdy - ydx} \over {{x^2}}} = (ydx + xdy) - 3{x^2}dx$$

$$ \Rightarrow d\left( {{y \over x}} \right) = d(xy) - d({x^3})$$

Integrate

$$ \Rightarrow {y \over x} = xy - {x^3} + c$$

given f(3) = 3

$$ \Rightarrow {3 \over 3} = 3 \times 3 - {3^3} + c$$

$$ \Rightarrow c = 19$$

$$\therefore$$ $${y \over x} = xy - {x^3} + 19$$

at $$x = 4,{y \over 4} = 4y - 64 + 19$$

$$15y = 4 \times 45$$

$$ \Rightarrow y = 12$$

</details>

---

### Q164. (JEE MAIN 2021 · medium)

Let y = y(x) be solution of the differential equation 

$${\log _{}}\left( {{{dy} \over {dx}}} \right) = 3x + 4y$$, with y(0) = 0.

If $$y\left( { - {2 \over 3}{{\log }_e}2} \right) = \alpha {\log _e}2$$, then the value of $$\alpha$$ is equal to :

A. $$ - {1 \over 4}$$
B. $${1 \over 4}$$
C. $$2$$
D. $$ - {1 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {e^{3x}}.{e^{4y}} \Rightarrow \int {{e^{ - 4y}}dy = \int {{e^{3x}}dx} } $$

$${{{e^{ - 4y}}} \over { - 4}} = {{{e^{3x}}} \over 3} + C \Rightarrow  - {1 \over 4} - {1 \over 3} = C \Rightarrow C =  - {7 \over {12}}$$

$${{{e^{ - 4y}}} \over { - 4}} = {{{e^{3x}}} \over 3} - {7 \over {12}} \Rightarrow {e^{ - 4y}} = {{4{e^{3x}} - 7} \over { - 3}}$$

$${e^{4y}} = {3 \over {7 - 4{e^{3x}}}} \Rightarrow 4y = \ln \left( {{3 \over {7 - 4{e^{3x}}}}} \right)$$

$$4y = \ln \left( {{3 \over 6}} \right)$$ when $$x =  - {2 \over 3}\ln 2$$

$$y = {1 \over 4}\ln \left( {{1 \over 2}} \right) =  - {1 \over 4}\ln 2$$

</details>

---

### Q165. (JEE MAIN 2021 · medium)

Let y = y(x) be the solution of the differential 

equation xdy = (y + x^{3} cosx)dx with y($$\pi$$) = 0, then $$y\left( {{\pi  \over 2}} \right)$$ is equal to :

A. $${{{\pi ^2}} \over 4} + {\pi  \over 2}$$
B. $${{{\pi ^2}} \over 2} + {\pi  \over 4}$$
C. $${{{\pi ^2}} \over 2} - {\pi  \over 4}$$
D. $${{{\pi ^4}} \over 4} - {\pi  \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$xdy = (y + {x^3}\cos x)dx$$

$$ \Rightarrow $$ $$xdy = ydx + {x^3}\cos xdx$$

$$ \Rightarrow $$ $${{xdy - ydx} \over {{x^2}}} = {{{x^3}coxdx} \over {{x^2}}}$$

$$ \Rightarrow $$ $${d \over {dx}}\left( {{y \over x}} \right) = \int {x\cos xdx} $$

$$ \Rightarrow {y \over x} = x\sin x - \int {1.\sin xdx} $$

$$ \Rightarrow $$ $${y \over x} = x\sin x + \cos x + C$$

$$ \Rightarrow 0 =  - 1 + C \Rightarrow C = 1,x = \pi ,y = 0$$

so, $${y \over x} = x\sin x + \cos x + 1$$

$$y = {x^2}\sin x + x\cos x + x$$

$$x = {\pi  \over 2}$$

$$y\left( {{\pi  \over 2}} \right) = {{{\pi ^2}} \over 4} + {\pi  \over 2}$$

</details>

---

### Q166. (JEE MAIN 2021 · hard)

Let y = y(x) be the solution of the differential equation $${{dy} \over {dx}} = 1 + x{e^{y - x}}, - \sqrt 2  < x < \sqrt 2 ,y(0) = 0$$

then, the minimum value of $$y(x),x \in \left( { - \sqrt 2 ,\sqrt 2 } \right)$$ is equal to :

A. $$\left( {2 - \sqrt 3 } \right) - {\log _e}2$$
B. $$\left( {2 + \sqrt 3 } \right) + {\log _e}2$$
C. $$\left( {1 + \sqrt 3 } \right) - {\log _e}\left( {\sqrt 3  - 1} \right)$$
D. $$\left( {1 - \sqrt 3 } \right) - {\log _e}\left( {\sqrt 3  - 1} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$${{dy - dx} \over {{e^{y - x}}}} = xdx$$

$$ \Rightarrow {{dy - dx} \over {{e^{y - x}}}} = xdx$$

$$ \Rightarrow  - {e^{x - y}} = {{{x^2}} \over 2} + c$$

At x = 0, y = 0 $$\Rightarrow$$ c = $$-$$1

$$ \Rightarrow {e^{x - y}} = {{2 - {x^2}} \over 2}$$

$$ \Rightarrow y = x - \ln \left( {{{2 - {x^2}} \over 2}} \right)$$

$$ \Rightarrow {{dy} \over {dx}} = 1 + {{2x} \over {2 - {x^2}}} = {{2 + 2x - {x^2}} \over {2 - {x^2}}}$$

![](https://imagex.cdn.examgoal.net/1krwhoue1/79b31f24-a40b-4a0d-a13f-65135db61817/ee6b5c90-f495-11eb-9dc6-a7061d629865/file-1krwhoue2.png)
So minimum value occurs at $$x = 1 - \sqrt 3 $$

$$y\left( {1 - \sqrt 3 } \right) = \left( {1 - \sqrt 3 } \right) - \ln \left( {{{2 - \left( {4 - 2\sqrt 3 } \right)} \over 2}} \right)$$

$$ = \left( {1 - \sqrt 3 } \right) - \ln \left( {\sqrt 3  - 1} \right)$$

</details>

---

### Q167. (JEE MAIN 2021 · medium)

Let y = y(x) be the solution of the differential equation $$\cos e{c^2}xdy + 2dx = (1 + y\cos 2x)\cos e{c^2}xdx$$, with $$y\left( {{\pi  \over 4}} \right) = 0$$. Then, the value of $${(y(0) + 1)^2}$$ is equal to :

A. e^{1/2}
B. e^{$$-$$1/2}
C. e^{$$-$$1}
D. e

**Answer:** C

<details><summary>Solution</summary>

$${{dy} \over {dx}} + 2{\sin ^2}x = 1 + y\cos 2x$$

$$ \Rightarrow {{dy} \over {dx}} + ( - \cos 2x)y = \cos 2x$$

$$I.F. = {e^{\int { - \cos 2xdx} }} = {e^{ - {{\sin 2x} \over 2}}}$$

Solution of D.E.

$$y\left( {{e^{ - {{\sin 2x} \over 2}}}} \right) = \int {(\cos 2x)\left( {{e^{ - {{\sin 2x} \over 2}}}} \right)} dx + c$$

$$ \Rightarrow y\left( {{e^{ - {{\sin 2x} \over 2}}}} \right) =  - {e^{ - {{\sin 2x} \over 2}}} + c$$

Given

$$y\left( {{\pi  \over 4}} \right) = 0$$

$$ \Rightarrow 0 =  - {e^{{{ - 1} \over 2}}} + c \Rightarrow c = {e^{{{ - 1} \over 2}}}$$

$$ \Rightarrow y\left( {{e^{ - {{\sin 2x} \over 2}}}} \right) =  - {e^{ - {{\sin 2x} \over 2}}} + {e^{{{ - 1} \over 2}}}$$

at x = 0

$$y =  - 1 + {e^{{{ - 1} \over 2}}}$$

$$ \Rightarrow y(0) =  - 1 + {e^{{{ - 1} \over 2}}} \Rightarrow {(y(0) + 1)^2} = {e^{ - 1}}$$

</details>

---

### Q168. (JEE MAIN 2021 · medium)

Let y = y(x) satisfies the equation $${{dy} \over {dx}} - |A| = 0$$, for all x > 0, where $$A = \left[ {\matrix{
   y & {\sin x} & 1  \cr 
   0 & { - 1} & 1  \cr 
   2 & 0 & {{1 \over x}}  \cr 

 } } \right]$$. If $$y(\pi ) = \pi  + 2$$, then the value of $$y\left( {{\pi  \over 2}} \right)$$ is :

A. $${\pi  \over 2} + {4 \over \pi }$$
B. $${\pi  \over 2} - {1 \over \pi }$$
C. $${{3\pi } \over 2} - {1 \over \pi }$$
D. $${\pi  \over 2} - {4 \over \pi }$$

**Answer:** A

<details><summary>Solution</summary>

$$|A| =  - {y \over x} + 2\sin x + 2$$

$${{dy} \over {dx}} = |A|$$

$${{dy} \over {dx}} =  - {y \over x} + 2\sin x + 2$$

$${{dy} \over {dx}} + {y \over x} = 2\sin x + 2$$

$$I.F. = {e^{\int {{1 \over x}dx} }} = x$$

$$ \Rightarrow yx = \int {x(2\sin x + 2)dx} $$

$$xy = {x^2} - 2x\cos x + 2\sin x + c$$ ..... (i)

Now, x = $$\pi$$, y = $$\pi$$ + 2

Use in (i)

c = 0

Now, (i) becomes

$$xy = {x^2} - 2x\cos x + 2\sin x$$

put $$x = \pi /2$$

$${\pi  \over 2}y = {\left( {{\pi  \over 2}} \right)^2} - 2.{\pi  \over 2}\cos {\pi  \over 2} + 2\sin {\pi  \over 2}$$

$$y({\pi  \over 2}) = {{{\pi ^2}} \over 4} + 2$$

</details>

---

### Q169. (JEE MAIN 2021 · hard)

Let y = y(x) be the solution of the differential equation $$x\tan \left( {{y \over x}} \right)dy = \left( {y\tan \left( {{y \over x}} \right) - x} \right)dx$$, $$ - 1 \le x \le 1$$, $$y\left( {{1 \over 2}} \right) = {\pi  \over 6}$$. Then the area of the region bounded by the curves x = 0, $$x = {1 \over {\sqrt 2 }}$$ and y = y(x) in the upper half plane is :

A. $${1 \over 8}(\pi  - 1)$$
B. $${1 \over {12}}(\pi  - 3)$$
C. $${1 \over 4}(\pi  - 2)$$
D. $${1 \over 6}(\pi  - 1)$$

**Answer:** A

<details><summary>Solution</summary>

We have,

$${{dy} \over {dx}} = {{x\left( {{y \over x}.\tan {y \over x} - 1} \right)} \over {x\tan {y \over x}}}$$

$$\therefore$$ $${{dy} \over {dx}} = {y \over x} - \cot \left( {{y \over x}} \right)$$

Put $${y \over x} = v$$

$$ \Rightarrow y = vn$$

$$\therefore$$ $${{dy} \over {dx}} = v + {{ndv} \over {dx}}$$

Now, we get

$$v + n{{dv} \over {dx}} = v - \cot (v)$$

$$ \Rightarrow \int {(\tan )dv}  =  - \int {{{dx} \over x}} $$

$$\therefore$$ $$\ln \left| {\sec \left( {{y \over x}} \right)} \right| =  - \ln \left| x \right| + c$$

As, $$\left( {{1 \over 2}} \right) = \left( {{y \over x}} \right) \Rightarrow C = 0$$

$$\therefore$$ $$\sec \left( {{y \over x}} \right) = {1 \over x}$$

$$ \Rightarrow \cos \left( {{y \over x}} \right) = x$$

$$\therefore$$ $$y = x{\cos ^{ - 1}}(x)$$

So, required bounded area

$$ = \int\limits_0^{{1 \over {\sqrt 2 }}} {\mathop x\limits_{(II)} (\mathop {{{\cos }^{ - 1}}x}\limits_{(I)} )dx = \left( {{{\pi  - 1} \over 8}} \right)} $$ (I. B. P.)

$$\therefore$$ Option (1) is correct.

</details>

---

### Q170. (JEE MAIN 2021 · medium)

Let y = y(x) be the solution of the differential equation $${e^x}\sqrt {1 - {y^2}} dx + \left( {{y \over x}} \right)dy = 0$$, y(1) = $$-$$1. Then the value of (y(3))^{2} is equal to :

A. 1 $$-$$ 4e^{3}
B. 1 $$-$$ 4e^{6}
C. 1 + 4e^{3}
D. 1 + 4e^{6}

**Answer:** B

<details><summary>Solution</summary>

$${e^x}\sqrt {1 - {y^2}} dx + {y \over x}dy = 0$$

$$ \Rightarrow {e^x}\sqrt {1 - {y^2}} dx + {{ - y} \over x}dy$$

$$ \Rightarrow \int {{{ - y} \over {\sqrt {1 - {y^2}} }}} dy = \int_{II}^{{e^x}} {_1^xdx} $$

$$ \Rightarrow \sqrt {1 - {y^2}}  = {e^x}(x - 1) + c$$

Given : At x = 1, y = $$-$$1

$$\Rightarrow$$ 0 = 0 + c $$\Rightarrow$$ c = 0

$$\therefore$$ $$\sqrt {1 - {y^2}}  = {e^x}(x - 1)$$

At x = 3 

$$1 - {y^2} = {({e^3}2)^2} \Rightarrow {y^2} = 1 - 4{e^6}$$

</details>

---

### Q171. (JEE MAIN 2021 · hard)

Let y = y(x) be the solution of the differential equation 

$${{dy} \over {dx}} = (y + 1)\left( {(y + 1){e^{{x^2}/2}} - x} \right)$$, 0 < x < 2.1, with y(2) = 0. Then the value of $${{dy} \over {dx}}$$ at x = 1 is equal to :

A. $${{{e^{5/2}}} \over {{{(1 + {e^2})}^2}}}$$
B. $${{5{e^{1/2}}} \over {{{({e^2} + 1)}^2}}}$$
C. $$ - {{2{e^2}} \over {{{(1 + {e^2})}^2}}}$$
D. $${{ - {e^{3/2}}} \over {{{({e^2} + 1)}^2}}}$$

**Answer:** D

<details><summary>Solution</summary>

$${{dy} \over {dx}} = (y + 1)\left( {(y + 1){e^{{{{x^2}} \over 2}}} - x} \right)$$

$$ \Rightarrow {{ - 1} \over {{{(y + 1)}^2}}}{{dy} \over {dx}} - x\left( {{1 \over {y + 1}}} \right) =  - {e^{{{{x^2}} \over 2}}}$$

Put, $${1 \over {y + 1}} = z$$

$$ - {1 \over {{{(y + 1)}^2}}}.{{dy} \over {dx}} = {{dz} \over {dx}}$$

$$ \therefore $$ $${{dz} \over {dx}} + z( - x) =  - {e^{{{{x^2}} \over 2}}}$$

$$I.F = {e^{\int { - xdx} }} = {e^{{{ - {x^2}} \over 2}}}$$

$$z.\left( {{e^{ - {{{x^2}} \over 2}}}} \right) =  - \int {{e^{ - {{{x^2}} \over 2}}}.{e^{{{{x^2}} \over 2}}}dx}  =  - \int {1.dx =  - x + C} $$

$$ \Rightarrow {{{e^{ - {{{x^2}} \over 2}}}} \over {y + 1}} =  - x + C$$ .... (1)

Given y = 0 at x = 2 Put in (1)

$${{{e^{ - 2}}} \over {0 + 1}} =  - 2 + C$$

$$C = {e^{ - 2}} + 2$$ .... (2)

From (1) and (2)

$$y + 1 = {{{e^{ - {{{x^2}} \over 2}}}} \over {{e^{ - 2}} + 2 - x}}$$

Again, at x = 1

$$ \Rightarrow y + 1 = {{{e^{3/2}}} \over {{e^2} + 1}}$$

$$ \Rightarrow y + 1 = {{{e^{3/2}}} \over {{e^2} + 1}}$$

$$ \therefore $$ $${\left. {{{dy} \over {dx}}} \right|_{x = 1}} = {{{e^{3/2}}} \over {{e^2} + 1}}\left( {{{{e^{3/2}}} \over {{e^2} + 1}} \times {e^{1/2}} - 1} \right)$$

$$ =  - {{{e^{3/2}}} \over {{{({e^2} + 1)}^2}}}$$

</details>

---

### Q172. (JEE MAIN 2021 · medium)

The differential equation satisfied by the system of parabolas 

y^{2} = 4a(x + a) is :

A. $$y{\left( {{{dy} \over {dx}}} \right)^2} - 2x\left( {{{dy} \over {dx}}} \right) - y = 0$$
B. $$y{\left( {{{dy} \over {dx}}} \right)^2} - 2x\left( {{{dy} \over {dx}}} \right) + y = 0$$
C. $$y{\left( {{{dy} \over {dx}}} \right)^2} + 2x\left( {{{dy} \over {dx}}} \right) - y = 0$$
D. $$y\left( {{{dy} \over {dx}}} \right) + 2x\left( {{{dy} \over {dx}}} \right) - y = 0$$

**Answer:** C

<details><summary>Solution</summary>

$${y^2} = 4ax + 4{a^2}$$

differentiate with respect to x

$$ \Rightarrow 2y{{dy} \over {dx}} = 4a$$

$$ \Rightarrow a = \left( {{y \over 2}{{dy} \over {dx}}} \right)$$

So, required differential equation is 

$${y^2} = \left( {4 \times {y \over 2}{{dy} \over {dx}}} \right)x + 4{\left( {{y \over 2}{{dy} \over {dx}}} \right)^2}$$

$$ \Rightarrow {y^2}{\left( {{{dy} \over {dx}}} \right)^2} + 2xy\left( {{{dy} \over {dx}}} \right) - {y^2} = 0$$

$$ \Rightarrow y{\left( {{{dy} \over {dx}}} \right)^2} + 2x\left( {{{dy} \over {dx}}} \right) - y = 0$$

</details>

---

### Q173. (JEE MAIN 2021 · hard)

If the curve y = y(x) is the solution of the differential equation

 $$2({x^2} + {x^{5/4}})dy - y(x + {x^{1/4}})dx = {2x^{9/4}}dx$$, x > 0 which 

passes through the point $$\left( {1,1 - {4 \over 3}{{\log }_e}2} \right)$$, then the value of y(16) is equal to :

A. $$4\left( {{{31} \over 3} - {8 \over 3}{{\log }_e}3} \right)$$
B. $$\left( {{{31} \over 3} - {8 \over 3}{{\log }_e}3} \right)$$
C. $$\left( {{{31} \over 3} + {8 \over 3}{{\log }_e}3} \right)$$
D. $$4\left( {{{31} \over 3} + {8 \over 3}{{\log }_e}3} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} - {y \over {2x}} = {{{x^{9/4}}} \over {{x^{5/4}}({x^{3/4}} + 1)}}$$

$$IF = {e^{ - \int {{{dx} \over {2x}}} }} = {e^{ - {1 \over 2}\ln x}} = {1 \over {{x^{1/2}}}}$$

$$y.{x^{ - 1/2}} = \int {{{{x^{9/4}}.{x^{ - 1/2}}} \over {{x^{5/4}}({x^{3/4}} + 1)}}} dx$$

= $$\int {{{{x^{1/2}}} \over {({x^{3/4}} + 1)}}} dx$$

Let, $$x = {t^4} \Rightarrow dx = 4{t^3}dt$$

= $$\int {{{{t^2}.4{t^3}dt} \over {({t^3} + 1)}}} $$

= $$4\int {{{{t^2}({t^3} + 1 - 1)} \over {({t^3} + 1)}}} d$$

= $$4\int {{t^2}dt - 4\int {{{{t^2}} \over {{t^3} + 1}}dt} } $$

= $${{4{t^3}} \over 3} - {4 \over 3}\ln ({t^3} + 1) + C$$

$$y{x^{ - 1/2}} = {{4{x^{3/4}}} \over 3} - {4 \over 3}\ln ({x^{3/4}} + 1) + C$$

It passes through the point $$\left( {1,1 - {4 \over 3}{{\log }_e}2} \right)$$

$$ \therefore $$ $$1 - {4 \over 3}{\log _e}2 = {4 \over 3} - {4 \over 3}{\log _e}2 + C$$

$$ \Rightarrow C =  - {1 \over 3}$$

$$y = {4 \over 3}{x^{5/4}} - {4 \over 3}\sqrt x \ln ({x^{3/4}} + 1) - {{\sqrt x } \over 3}$$

$$y(16) = {4 \over 3} \times 32 - {4 \over 3} \times 4\ln 9 - {4 \over 3}$$

$$ = {{124} \over 3} - {{32} \over 3}\ln 3 = 4\left( {{{31} \over 3} - {8 \over 3}\ln 3} \right)$$

</details>

---

### Q174. (JEE MAIN 2021 · medium)

Let y = y(x) be the solution of the differential equation 

$$\cos x(3\sin x + \cos x + 3)dy = (1 + y\sin x(3\sin x + \cos x + 3))dx,0 \le x \le {\pi  \over 2},y(0) = 0$$. Then, $$y\left( {{\pi  \over 3}} \right)$$ is equal to :

A. $$2{\log _e}\left( {{{\sqrt 3  + 7} \over 2}} \right)$$
B. $$2{\log _e}\left( {{{3\sqrt 3  - 8} \over 4}} \right)$$
C. $$2{\log _e}\left( {{{2\sqrt 3  + 10} \over {11}}} \right)$$
D. $$2{\log _e}\left( {{{2\sqrt 3  + 9} \over 6}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$\cos x(3\sin x + \cos x + 3)dy = (1 + y\sin x(3\sin x + \cos x + 3))dx$$ ..... (1)

$$(3\sin x + \cos x + 3)(\cos x\,dy - y\sin x\,dx) = dx$$

$$\int {d(y.\cos x) = \int {{{dx} \over {3\sin x + \cos x + 3}}} } $$

$$y\cos x = \int {{1 \over {3\left( {{{2 + \tan {x \over 2}} \over {1 + {{\tan }^2}{x \over 2}}}} \right) + \left( {{{1 - {{\tan }^2}{x \over 2}} \over {1 + {{\tan }^2}{x \over 2}}}} \right) + 3}}} $$

$$y\cos x = \int {{{{{\sec }^2}{x \over 2}} \over {6\tan {x \over 2} + 1 - {{\tan }^2}{x \over 2} + 3 + 3{{\tan }^2}{x \over 2}}}} $$

$$y\cos x = \int {{{{{\sec }^2}{x \over 2}} \over {2{{\tan }^2}{x \over 2} + 6\tan {x \over 2} + 4}}}  = \int {{{{1 \over 2}{{\sec }^2}{x \over 2}dx} \over {{{\tan }^2}{x \over 2} + 3\tan {x \over 2} + 2}}} $$

$$y\cos x = \ln \left| {{{\tan {x \over 2} + 1} \over {\tan {x \over 2} + 2}}} \right| + c$$

Put x = 0 & y = 0

$$C =  - \ln \left( {{1 \over 2}} \right) = \ln (2)$$

$$y\left( {{\pi  \over 3}} \right) = 2\ln \left| {{{1 + \sqrt 3 } \over {1 + 2\sqrt 3 }}} \right| + \ln 2$$

$$ = 2\ln \left| {{{5 + \sqrt 3 } \over {11}}} \right| + \ln 2$$

$$ = 2\ln \left| {{{2\sqrt 3  + 10} \over {11}}} \right|$$

</details>

---

### Q175. (JEE MAIN 2021 · medium)

Which of the following is true for y(x) that satisfies the differential equation 

$${{dy} \over {dx}}$$ = xy $$-$$ 1 + x $$-$$ y; y(0) = 0 :

A. y(1) = 1
B. y(1) = e^{$$-$$$${1 \over 2}$$} $$-$$ 1
C. y(1) = e^{$${1 \over 2}$$} $$-$$ e^{$$-$$$${1 \over 2}$$}
D. y(1) = e^{$${1 \over 2}$$} $$-$$ 1

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} = (x - 1)y + (x - 1)$$

$${{dy} \over {dx}} = (x - 1)(y + 1)$$

$${{dy} \over {y + 1}} = (x - 1)dx$$

Integrating both sides, we get

$$\ln (y + 1) = {{{x^2}} \over 2} - x + c$$

$$x = 0,y = 0$$

$$ \Rightarrow c = 0$$

$$ \therefore $$ $$\ln (y + 1) = {{{x^2}} \over 2} - x$$

putting $$x = 1,\ln (y + 1) = {1 \over 2} - 1 =  - {1 \over 2}$$

$$y + 1 = {e^{ - {1 \over 2}}}$$

$$y = {e^{ - {1 \over 2}}} - 1$$

$$ \therefore $$ $$y(1) = {e^{ - {1 \over 2}}} - 1$$

</details>

---

### Q176. (JEE MAIN 2021 · medium)

If y = y(x) is the solution of the differential equation 

$${{dy} \over {dx}}$$ + (tan x) y = sin x, $$0 \le x \le {\pi  \over 3}$$, with y(0) = 0, then $$y\left( {{\pi  \over 4}} \right)$$ equal to :

A. $${1 \over 2}$$log_{e} 2
B. $$\left( {{1 \over {2\sqrt 2 }}} \right)$$ log_{e} 2
C. log_{e} 2
D. $${1 \over 4}$$ log_{e} 2

**Answer:** B

<details><summary>Solution</summary>

Integrating Factor $$= {e^{\int {\tan x\,dx} }} = {e^{\ln (\sec x)}} = \sec x$$

$$y\sec x = \int {(\sin x)\sec x\,dx = \ln (\sec x) + C} $$

$$y(0) = 0 \Rightarrow C = 0$$

$$ \therefore $$ $$y = \cos x\ln |\sec x|$$

$$y\left( {{\pi  \over 4}} \right) = {1 \over {\sqrt 2 }}\ln \left( {\sqrt 2 } \right) = {1 \over {2\sqrt 2 }}\ln 2$$

</details>

---

### Q177. (JEE MAIN 2021 · hard)

Let C_{1} be the curve obtained by the solution of differential equation 

$$2xy{{dy} \over {dx}} = {y^2} - {x^2},x > 0$$. Let the curve C_{2} be the 

solution of $${{2xy} \over {{x^2} - {y^2}}} = {{dy} \over {dx}}$$. If both the curves pass through (1, 1), then the area enclosed by the curves C_{1} and C_{2} is equal to :

A. $${\pi  \over 4}$$ + 1
B. $$\pi$$ + 1
C. $$\pi$$ $$-$$ 1
D. $${\pi  \over 2}$$ $$-$$ 1

**Answer:** D

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {{{y^2} - {x^2}} \over {2xy}}$$

Put $$y = vx$$

$$v + x{{dv} \over {dx}} = {{{v^2}{x^2} - {x^2}} \over {2v{x^2}}} = {{{v^2} - 1} \over {2v}}$$

$$x{{dv} \over {dx}} = {{{v^2} - 1 - 2{v^2}} \over {2v}} =  - {{({v^2} + 1)} \over {2v}}$$

$$ \Rightarrow {{2v} \over {{v^2} + 1}}dv =  - {{dx} \over x}$$

$$\ln ({v^2} + 1) =  - \ln x + \ln c \Rightarrow {v^2} + 1 = {c \over x}$$

$$ \Rightarrow {{{y^2}} \over {{x^2}}} + 1 = {c \over x} \Rightarrow {x^2} + {y^2} = cx$$

It pass through (1, 1)

$$ \therefore $$ $${x^2} + {y^2} - 2x = 0$$

Similarly for second differential equation $${{dy} \over {dx}} = $$$${{2xy} \over {{x^2} - {y^2}}}$$

Equation of curve is x^{2} + y^{2} $$-$$ 2y = 0

Now required area is 

![](https://imagex.cdn.examgoal.net/1kobs2q1z/29737c15-7238-49f2-8f49-7cabc182c63d/6fea7770-adcd-11eb-a769-3d50c86bdc83/file-1kobs2q20.jpg)

$$ = 2\int\limits_0^1 {\left( {\sqrt {2x - {x^2}}  - x} \right)} dx $$

$$= ({\pi  \over 2} - 1)$$ sq. units

</details>

---

### Q178. (JEE MAIN 2021 · medium)

If y = y(x) is the solution of the differential equation, 

$${{dy} \over {dx}} + 2y\tan x = \sin x,y\left( {{\pi  \over 3}} \right) = 0$$, then the maximum value of the function y(x) over R is equal to:

A. $${1 \over 8}$$
B. 8
C. $$-$$$${15 \over 4}$$
D. $${1 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} + 2\tan x.y = \sin x$$

$$I.F. = {e^{2\ln (\sec x)}} = {\sec ^2}x$$

$$y.{\sec ^2}x = \int {\sin x{{\sec }^2}xdx = \int {\tan x\sec x\,dx + c} } $$

$$y{\sec ^2}x = \sec x + c$$

$$y = \cos x + c{\cos ^2}x$$

$$x = {\pi  \over 3},y = 0$$

$$ \Rightarrow {1 \over 2} + {c \over 4} \Rightarrow c =  - 2$$

$$ \therefore $$ $$y = \cos x - 2{\cos ^2}x$$

$$y =  - 2\left( {{{\cos }^2}x - {1 \over 2}\cos x} \right) =  - 2\left( {{{\left( {\cos x - {1 \over 4}} \right)}^2} - {1 \over {16}}} \right)$$

$$y = {1 \over 8} - 2{\left( {\cos x - {1 \over 4}} \right)^2}$$

$$ \therefore $$ $${y_{\max }} = {1 \over 8}$$

</details>

---

### Q179. (JEE MAIN 2021 · medium)

The rate of growth of bacteria in a culture is proportional to the number of bacteria present and the bacteria count is 1000 at initial time t = 0. The number of bacteria is increased by 20% in 2 hours. If the population of bacteria is 2000 after $${k \over {{{\log }_e}\left( {{6 \over 5}} \right)}}$$ hours, then $${\left( {{k \over {{{\log }_e}2}}} \right)^2}$$ is equal to :

A. 16
B. 8
C. 2
D. 4

**Answer:** D

<details><summary>Solution</summary>

$${{dx} \over {dt}} \propto x$$

$${{dx} \over {dt}} = \lambda x$$

$$\int\limits_{1000}^x {{{dx} \over x} = \int\limits_0^t {\lambda dt} } $$

$$\ln x - \ln 1000 = \lambda t$$

$$\ln \left( {{x \over {1000}}} \right) = \lambda t$$

Put t = 2, x = 1200

$$\ln \left( {{{12} \over {10}}} \right) = 2\lambda  \Rightarrow \lambda  = {1 \over 2}\ln {6 \over 5}$$

Now, $$\ln \left( {{x \over {1000}}} \right) = {t \over 2}\ln \left( {{6 \over 5}} \right)$$

$$x = 1000{e^{{t \over 2}\ln \left( {{6 \over 5}} \right)}}$$

$$x = 2000$$ at $$t = {k \over {\ln \left( {{6 \over 5}} \right)}}$$

$$ \Rightarrow 2000 = 1000{e^{{k \over {2\ln (6/5)}} \times \ln (6/5)}}$$

$$ \Rightarrow 2 = {e^{k/2}}$$

$$ \Rightarrow \ln 2 = {k \over 2}$$

$$ \Rightarrow {k \over {\ln 2}} = 2$$

$$ \Rightarrow {\left( {{k \over {\ln 2}}} \right)^2} = 4$$

</details>

---

### Q180. (JEE MAIN 2021 · medium)

If a curve passes through the origin and the slope of the tangent to it at any point (x, y) is $${{{x^2} - 4x + y + 8} \over {x - 2}}$$, then this curve also passes through the point :

A. (4, 4)
B. (5, 5)
C. (5, 4)
D. (4, 5)

**Answer:** B

<details><summary>Solution</summary>

Given

y (0) = 0

& $${{dy} \over {dx}} = {{{{(x - 2)}^2} + y + 4} \over {x - 2}}$$

$$ \Rightarrow {{dy} \over {dx}} - {y \over {x - 2}} = (x - 2) + {4 \over {x - 2}}$$

$$ \Rightarrow I.F. = {e^{ - \int {{1 \over {x - 2}}dx} }} = {1 \over {x - 2}}$$

Solution of D.E.

$$ \Rightarrow y.{1 \over {x - 2}} = \int {{1 \over {x - 2}}\left( {(x - 2) + {4 \over {x - 2}}} \right)} \,.\,dx$$

$$ \Rightarrow {y \over {x - 2}} = x - {4 \over {x - 2}} + C$$

Now, at x = 0, y = 0 $$ \Rightarrow $$ C = $$-$$2

$$ \therefore $$ y = x (x $$-$$ 2) $$-$$ 4 $$-$$ 2 (x $$-$$ 2)

$$ \Rightarrow $$ y = x^{2} $$-$$ 4x

This curve passes through (5, 5)

</details>

---

### Q181. (JEE MAIN 2021 · medium)

If a curve y = f(x) passes through the point (1, 2) and satisfies $$x {{dy} \over {dx}} + y = b{x^4}$$, then for what value of b, $$\int\limits_1^2 {f(x)dx = {{62} \over 5}} $$?

A. $${{31} \over 5}$$
B. 10
C. 5
D. $${{62} \over 5}$$

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} + {y \over x} = b{x^3}$$, $$I.F. = {e^{\int {{{dx} \over x}} }} = x$$

$$ \therefore $$ $$yx = \int {b{x^4}dx}  = {{b{x^5}} \over 5} + C$$

Passes through (1, 2), we get

$$2 = {b \over 5} + C$$ ........ (i)

Also, $$\int\limits_1^2 {\left( {{{b{x^4}} \over 5} + {c \over x}} \right)dx = {{62} \over 5}} $$

$$ \Rightarrow {b \over {25}} \times 32 + C\ln 2 - {b \over {25}} = {{62} \over 5} \Rightarrow C = 0$$ & $$b = 10$$

</details>

---

### Q182. (JEE MAIN 2021 · medium)

The population P = P(t) at time 't' of a certain species follows the differential equation

$${{dP} \over {dt}}$$
= 0.5P – 450. If P(0) = 850, then the time at which population becomes zero is :

A. $${\log _e}18$$
B. $${1 \over 2}{\log _e}18$$
C. 2$${\log _e}18$$
D. $${\log _e}9$$

**Answer:** C

<details><summary>Solution</summary>

$${{dp} \over {dt}} = {{p - 900} \over 2}$$

$$\int\limits_{850}^0 {{{dp} \over {p - 900}} = \int\limits_0^t {{{dt} \over 2}} } $$

$$ \Rightarrow $$ $$\ln |p - 900|_{850}^0 = {t \over 2}$$

$$ \Rightarrow $$ $$\ln 900 - \ln 50 = {t \over 2}$$

$$ \Rightarrow $$ $${t \over 2} = \ln 18$$

$$ \Rightarrow t = 2\ln 18$$

</details>

---

### Q183. (JEE MAIN 2021 · medium)

If $${y^{1/4}} + {y^{ - 1/4}} = 2x$$, and 

$$({x^2} - 1){{{d^2}y} \over {d{x^2}}} + \alpha x{{dy} \over {dx}} + \beta y = 0$$, then | $$\alpha$$ $$-$$ $$\beta$$ | is equal to __________.


**Answer:** 17

<details><summary>Solution</summary>

$${y^{{1 \over 4}}} + {1 \over {{y^{{1 \over 4}}}}} = 2x$$

$$ \Rightarrow {\left( {{y^{{1 \over 4}}}} \right)^2} - 2x{y^{\left( {{1 \over 4}} \right)}} + 1 = 0$$

$$ \Rightarrow {y^{{1 \over 4}}} = x + \sqrt {{x^2} - 1} $$ or $$x - \sqrt {{x^2} - 1} $$

So, $${1 \over 4}{1 \over {{y^{{3 \over 4}}}}}{{dy} \over {dx}} = 1 + {x \over {\sqrt {{x^2} - 1} }}$$

$$ \Rightarrow {1 \over 4}{1 \over {{y^{{3 \over 4}}}}}{{dy} \over {dx}} = {{{y^{{1 \over 4}}}} \over {\sqrt {{x^2} - 1} }}$$

$$ \Rightarrow {{dy} \over {dx}} = {{4y} \over {\sqrt {{x^2} - 1} }}$$ .... (1)

Hence, $${{{d^2}y} \over {d{x^2}}} = 4{{\left( {\sqrt {{x^2} - 1} } \right)y' - {{yx} \over {\sqrt {{x^2} - 1} }}} \over {{x^2} - 1}}$$

$$ \Rightarrow ({x^2} - 1)y'' = 4{{({x^2} - 1)y' - xy} \over {\sqrt {{x^2} - 1} }}$$

$$ \Rightarrow ({x^2} - 1)y'' = 4\left( {\sqrt {{x^2} - 1} y' - {{xy} \over {\sqrt {{x^2} - 1} }}} \right)$$

$$ \Rightarrow ({x^2} - 1)y'' = 4\left( {4y - {{xy'} \over 4}} \right)$$ (from I)

$$ \Rightarrow ({x^2} - 1)y'' + xy' - 16y = 0$$

So, | $$\alpha$$ $$-$$ $$\beta$$ | = 17

</details>

---

### Q184. (JEE MAIN 2021 · medium)

Let y = y(x) be the solution of the differential equation dy = e^{$$\alpha$$x + y} dx; $$\alpha$$ $$\in$$ N. If y(log_{e}2) = log_{e}2 and y(0) = log_{e}$$\left( {{1 \over 2}} \right)$$, then the value of $$\alpha$$ is equal to _____________.


**Answer:** 2

<details><summary>Solution</summary>

$$\int {{e^{ - y}}} dy = \int {{e^{\alpha x}}} dx$$

$$ \Rightarrow {e^{ - y}} = {{{e^{\alpha x}}} \over \alpha } + c$$ ..... (i)

Put (x, y) = (ln2, ln2)

$${{ - 1} \over 2} = {{{2^\alpha }} \over \alpha } + C$$ ..... (ii)

Put (x, y) $$ \equiv $$ (0, $$-$$ln2) in (i)

$$ - 2 = {1 \over \alpha } + C$$ ..... (iii)

(ii) $$-$$ (iii)

$${{{2^\alpha } - 1} \over \alpha } = {3 \over 2}$$

$$\Rightarrow$$ $$\alpha$$ = 2 (as $$\alpha$$ $$\in$$ N)

</details>

---

### Q185. (JEE MAIN 2021 · medium)

If $$y = y(x),y \in \left[ {0,{\pi  \over 2}} \right)$$ is the solution of the differential equation $$\sec y{{dy} \over {dx}} - \sin (x + y) - \sin (x - y) = 0$$, with y(0) = 0, then $$5y'\left( {{\pi  \over 2}} \right)$$ is equal to ______________.


**Answer:** 2

<details><summary>Solution</summary>

$$\sec y{{dy} \over {dx}} = 2\sin x\cos y$$

$${\sec ^2}ydy = 2\sin xdx$$

$$\tan y =  - 2\cos x + c$$

$$c = 2$$

$$\tan y =  - 2\cos x + 2 \Rightarrow $$ at $$x = {\pi  \over 2}$$

$$\tan y = 2$$

$${\sec ^2}y{{dy} \over {dx}} = 2\sin x$$

$$ \therefore $$ $$5{{dy} \over {dx}} = 2$$

</details>

---

### Q186. (JEE MAIN 2021 · medium)

Let a curve y = f(x) pass through the point (2, (log_{e}2)^{2}) and have slope $${{2y} \over {x{{\log }_e}x}}$$ for all positive real value of x. Then the value of f(e) is equal to ______________.


**Answer:** 1

<details><summary>Solution</summary>

$$y' = {{2y} \over {x\ln x}}$$

$$ \Rightarrow {{dy} \over y} = {{2dx} \over {x\ln x}}$$

$$ \Rightarrow \ln |y| = 2\ln |\ln x| + C$$

put x = 2, y = (ln2)^{2}

$$\Rightarrow$$ c = 0

$$\Rightarrow$$ y = (lnx)^{2}

$$\Rightarrow$$ f(e) = 1

</details>

---

### Q187. (JEE MAIN 2021 · hard)

Let y = y(x) be solution of the following differential equation $${e^y}{{dy} \over {dx}} - 2{e^y}\sin x + \sin x{\cos ^2}x = 0,y\left( {{\pi  \over 2}} \right) = 0$$ If $$y(0) = {\log _e}(\alpha  + \beta {e^{ - 2}})$$, then $$4(\alpha  + \beta )$$ is equal to ______________.


**Answer:** 4

<details><summary>Solution</summary>

Let e^{y} = t

$$ \Rightarrow {{dt} \over {dx}} - (2\sin x)t =  - \sin x{\cos ^2}x$$

$$I.F. = {e^{2\cos x}}$$

$$ \Rightarrow t.{e^{2\cos x}} = \int {{e^{2\cos x}}.( - \sin x{{\cos }^2}x)dx} $$

$$ \Rightarrow {e^y}.{e^{2\cos x}} = \int {{e^{2z}}.{z^2}dz,z = {e^{2\cos x}}} $$

$$ \Rightarrow {e^y}.{e^{2\cos x}} = {1 \over 2}.{\cos ^2}x.{e^{2\cos x}} - {1 \over 2}\cos x.{e^{2\cos x}} + {{{e^{2\cos x}}} \over 4} + C$$

at $$x = {\pi  \over 2},y = 0 \Rightarrow C = {3 \over 4}$$

$$ \Rightarrow {e^y} = {1 \over 2}{\cos ^2}x - {1 \over 2}\cos x + {1 \over 4} + {3 \over 4}.{e^{ - 2\cos x}}$$

$$ \Rightarrow y = \log \left[ {{{{{\cos }^2}x} \over 2} - {{\cos x} \over 2} + {1 \over 4} + {3 \over 4}{e^{ - 2\cos x}}} \right]$$

Put x = 0

$$ \Rightarrow y = \log \left[ {{1 \over 4} + {3 \over 4}{e^{ - 2}}} \right] \Rightarrow \alpha  = {1 \over 4},\beta  = {3 \over 4}$$

</details>

---

### Q188. (JEE MAIN 2021 · hard)

Let y = y(x) be the solution of the differential equation $$\left( {(x + 2){e^{\left( {{{y + 1} \over {x + 2}}} \right)}} + (y + 1)} \right)dx = (x + 2)dy$$, y(1) = 1. If the domain of y = y(x) is an open interval ($$\alpha$$, $$\beta$$), then | $$\alpha$$ + $$\beta$$| is equal to ______________.


**Answer:** 4

<details><summary>Solution</summary>

Let y + 1 = Y and x + 2 = X

dy = dY

dx = dX

$$\left( {X{e^{{X \over X}}} + Y} \right)dX = XdY$$

$$ \Rightarrow {{XdY - YdX} \over {{X^2}}} = {{{e^{{Y \over X}}}} \over X}dX$$

$$ \Rightarrow {e^{ - {Y \over X}}}d\left( {{Y \over X}} \right) = {{dX} \over X}$$

$$ \Rightarrow  - {e^{ - {Y \over X}}} = \ln |X| + c$$

$$ \Rightarrow  - {e^{ - \left( {{{y + 1} \over {x + 2}}} \right)}} = \ln |x + 2| + c$$

$$\because$$ (1, 1) satisfy this equation

So, $$c =  - {e^{ - {2 \over 3}}} - \ln 3$$

Now, $$y =  - 1 - (x + 2)\ln \left( {\ln \left( {\left| {{3 \over {x + 2}}} \right|} \right) + {e^{ - {2 \over 3}}}} \right)$$

Domain :

$$\ln \left| {{3 \over {x + 2}}} \right| > {e^{ - {e^{ - {2 \over 3}}}}}$$

$$ \Rightarrow {3 \over {\left| {x + 2} \right|}} > {e^{ - {e^{ - {2 \over 3}}}}}$$

$$ \Rightarrow \left| {x + 2} \right| < 3{e^{{e^{ - {2 \over 3}}}}}$$

$$ \Rightarrow  - 3{e^{{e^{ - {2 \over 3}}}}} - 2 < x < 3{e^{{e^{ - {2 \over 3}}}}} - 2$$

So, $$\alpha  + \beta  =  - 4$$

$$ \Rightarrow \left| {\alpha  + \beta } \right| = 4$$

</details>

---

### Q189. (JEE MAIN 2021 · medium)

Let a curve y = y(x) be given by the solution of the differential equation $$\cos \left( {{1 \over 2}{{\cos }^{ - 1}}({e^{ - x}})} \right)dx = \sqrt {{e^{2x}} - 1} dy$$. If it intersects y-axis at y = $$-$$1, and the intersection point of the curve with x-axis is ($$\alpha$$, 0), then e^{$$\alpha$$} is equal to __________________.


**Answer:** 2

<details><summary>Solution</summary>

$$\cos \left( {{1 \over 2}{{\cos }^{ - 1}}({e^{ - x}})} \right)dx = \sqrt {{e^{2x}} - 1} dy$$

Put cos^{$$-$$1}(e^{$$-$$x}) $$\theta$$, $$\theta$$ $$\in$$ [0, $$\pi$$]

$$\cos \theta  = {e^{ - x}} \Rightarrow 2{\cos ^2}{\theta  \over 2} - 1 = {e^{ - x}}$$

$$\cos {\theta  \over 2} = \sqrt {{{{e^{ - x}} + 1} \over 2}}  = \sqrt {{{{e^x} + 1} \over {2{c^x}}}} $$

$$\sqrt {{{{e^x} + 1} \over {2{c^x}}}} dx = \sqrt {{e^{2x}} - 1} dy$$

$${1 \over {\sqrt 2 }}\int {{{dx} \over {\sqrt {{e^x}} \sqrt {{e^x} - 1} }} = \int {dy} } $$

Put $${e^x} = t,{{dt} \over {dx}} = {e^x}$$

$${1 \over {\sqrt 2 }}\int {{{dx} \over {{e^x}\sqrt {{e^x}} \sqrt {{e^x} - 1} }} = \int {dy} } $$

$$\int {{{dt} \over {t\sqrt {{t^2} - t} }} = \sqrt 2 y} $$

Put $$t = {1 \over z},{{dt} \over {dz}} =  - {1 \over {{z^2}}}$$

$$\int {{{ - {{dz} \over {{z^2}}}} \over {{1 \over z}\sqrt {{1 \over {{z^2}}} - {1 \over z}} }} = \sqrt {2y} } $$

$$ - \int {{{dz} \over {\sqrt {1 - z} }} = \sqrt 2 y} $$

$${{ - 2{{(1 - z)}^{1/2}}} \over { - 1}} = \sqrt 2 y + c$$

$$2{\left( {1 - {1 \over t}} \right)^{1/2}} = \sqrt 2 y + c$$

$$2{(1 - {e^{ - x}})^{1/2}} = \sqrt 2 y + c\buildrel {(0, - 1)} \over
 \longrightarrow  \Rightarrow c = \sqrt 2 $$

$$2{(1 - {e^{ - x}})^{1/2}} = \sqrt 2 (y + 1)$$, passes through ($$\alpha$$, 0)

$$2{(1 - {e^{ - \alpha }})^{1/2}} = \sqrt 2 $$

$$\sqrt {1 - {e^{ - \alpha }}}  = {1 \over {\sqrt 2 }} \Rightarrow 1 - {e^{ - \alpha }} = {1 \over 2}$$

$${e^{ - \alpha }} = {1 \over 2} \Rightarrow {e^\alpha } = 2$$

</details>

---

### Q190. (JEE MAIN 2021 · hard)

Let y = y(x) be the solution of the differential equation 

xdy $$-$$ ydx = $$\sqrt {({x^2} - {y^2})} dx$$, x $$ \ge $$ 1, with y(1) = 0. If the area bounded by the line x = 1, x = e^{$$\pi$$}, y = 0 and y = y(x) is $$\alpha$$e^{2$$\pi$$} + $$\beta$$, then the value of 10($$\alpha$$ + $$\beta$$) is equal to __________.


**Answer:** 4

<details><summary>Solution</summary>

$$xdy - ydx = \sqrt {{x^2} - {y^2}} dx$$

dividing both sides by x^{2}, we get

$${{xdy - ydx} \over {{x^2}}} = {{\sqrt {{x^2} - {y^2}} } \over {{x^2}}}dx$$

$$ \Rightarrow d\left( {{y \over x}} \right) = {1 \over x}\sqrt {1 - {{\left( {{y \over x}} \right)}^2}} dx$$

$$ \Rightarrow {{d\left( {{y \over x}} \right)} \over {\sqrt {1 - {{\left( {{y \over x}} \right)}^2}} }} = {{dx} \over x}$$

Integrating both side, we get

$$ \Rightarrow \int {{{d\left( {{y \over x}} \right)} \over {\sqrt {1 - {{\left( {{y \over x}} \right)}^2}} }} = \int {{{dx} \over x}} } $$

$${\sin ^{ - 1}}\left( {{y \over x}} \right) = \ln (x) + C$$

Given, y(1) = 0 $$ \Rightarrow $$ at x = 1, y = 0

$$ \therefore $$ $$ \Rightarrow {\sin ^{ - 1}}(0) = \ln (1) + C$$

$$ \Rightarrow $$ C = 0

$$ \therefore $$ $${\sin ^{ - 1}}\left( {{y \over x}} \right) = \ln (x)$$

$$ \Rightarrow $$ y = x sin(ln(x))

$$ \therefore $$ Area $$ = \int_1^{{e^{\pi {} }}} {x\sin (\ln (x))} dx$$

Let, lnx = t

$$ \Rightarrow $$ x = e^{t}

$$ \Rightarrow $$ dx = e^{t} dt

New lower limit, t = ln(1) = 0

and upper limit t = ln$$({e^{\pi {} }})$$ = $${\pi {} }$$

$$ \therefore $$ Area = $$\int_0^{^{\pi {} }} {{e^t}\sin (t).{e^t}} dt$$

$$ = \int_0^{^{\pi {} }} {{e^{2t}}\sin t\,} dt$$

$$ = \left[ {{{{e^{2t}}} \over {({1^2} + {2^2})}}(2\sin t - 1\cos t)} \right]_0^{\pi {} }$$

$$ = {\left[ {{{{e^{2\pi {} }}} \over 5}(0 - ( - 1)) - {1 \over 5}( - 1)} \right]}$$

$$ = {{{e^{2\pi {} }}} \over 5} + {1 \over 5}$$

$$  = \alpha {e^{2\pi {} }} + \beta $$

$$ \therefore $$ $$\alpha  = {1 \over 5},\beta  = {1 \over 5}$$

So, $$10(\alpha  + \beta ) = 4$$

</details>

---

### Q191. (JEE MAIN 2021 · medium)

Let the curve y = y(x) be the solution of the differential equation, $${{dy} \over {dx}}$$ = 2(x + 1). If the numerical value of area bounded by the curve y = y(x) and x-axis is $${{4\sqrt 8 } \over 3}$$, then the value of y(1) is equal to _________.


**Answer:** 2

<details><summary>Solution</summary>

Given, $${{dy} \over {dx}}$$ = 2(x + 1)

Integrating both sides, we get

$$y = {x^2} + 2x + c$$

Let the two roots of the quadratic equation $$\alpha $$ and $$\beta $$

![](https://imagex.cdn.examgoal.net/1koe9ygw7/dff3c9ed-78ad-4e55-9e48-bc4cae4d5765/ef39da60-af2c-11eb-b63f-e30f270809af/file-1koe9ygw8.jpg)

As parabola intercept the x axis so D > 0

From figure, AB = |$$\alpha $$ - $$\beta $$| = $${{\sqrt D } \over {\left| a \right|}}$$ = $$\sqrt D $$

and BC = $$ - {D \over {4a}}$$ = $$ - {D \over 4}$$

$$ \therefore $$ Area of rectangle (ABCD) = AB $$ \times $$ BC = $$\sqrt D  \times {D \over 4}$$

From property we know,

Area of parabola with the x axis = $${2 \over 3}$$(Area of rectangle)

$$ \Rightarrow $$ $${{4\sqrt 8 } \over 3}$$ = $${2 \over 3} \times \sqrt D  \times {D \over 4}$$

$$ \Rightarrow $$ $$D\sqrt D $$ = $$8\sqrt 8 $$

$$ \Rightarrow $$ D = 8

$$ \therefore $$ b^{2} - 4ac = 8

$$ \Rightarrow $$ 4 - 4c = 8

$$ \Rightarrow $$ 1 $$-$$ c = 2 $$ \Rightarrow $$ c = $$-$$ 1

Equation of f(x) = x^{2} + 2x $$-$$ 1

$$ \therefore $$ f(1) = 1 + 2 $$-$$ 1 = 2

</details>

---

### Q192. (JEE MAIN 2021 · medium)

The difference between degree and order of a differential equation that represents the family of curves given by $${y^2} = a\left( {x + {{\sqrt a } \over 2}} \right)$$, a > 0 is _________.


**Answer:** 2

<details><summary>Solution</summary>

$${y^2} = a\left( {x + {{\sqrt a } \over 2}} \right)$$

Differentiating both sides, we get

$$2yy' = a$$

$${y^2} = 2yy'\left( {x + {{\sqrt {2yy'} } \over 2}} \right)$$

$$y = 2y'\left( {x + {{\sqrt {yy'} } \over {\sqrt 2 }}} \right)$$

$$y - 2xy' = \sqrt 2 y'\sqrt {yy'} $$

$${\left( {y - 2x{{dy} \over {dx}}} \right)^2} = 2y{\left( {{{dy} \over {dx}}} \right)^3}$$

D = 3 & O = 1

$$ \therefore $$ D $$-$$ O = 3 $$-$$ 1 = 2

</details>

---

### Q193. (JEE MAIN 2021 · medium)

If y = y(x) is the solution of the equation 

$${e^{\sin y}}\cos y{{dy} \over {dx}} + {e^{\sin y}}\cos x = \cos x$$, y(0) = 0; then 

$$1 + y\left( {{\pi  \over 6}} \right) + {{\sqrt 3 } \over 2}y\left( {{\pi  \over 3}} \right) + {1 \over {\sqrt 2 }}y\left( {{\pi  \over 4}} \right)$$ is equal to ____________.


**Answer:** 1

<details><summary>Solution</summary>

e^{sin y} cos y$${{dy} \over {dx}}$$ + e^{sin y} cos x = cos x

Put e^{sin y} = t

e^{sin y} $$\times$$ cos y$${{dy} \over {dx}}$$ = $${{dt} \over {dx}}$$

$$ \Rightarrow $$ $${{dt} \over {dx}}$$ + t cos x = cos x

I. F. = $${e^{\int {\cos x\,dx} }} = {e^{\sin x}}$$

Solution of differential equation :

$$t.{e^{\sin x}} = \int {{e^{\sin x}}.\cos x\,dx} $$

$${e^{\sin y}}.{e^{\sin x}} = {e^{\sin x}} + c$$

at x = 0, y = 0

1 = 1 + c $$ \Rightarrow $$ c = 0

$$ \therefore $$ e^{sin x + sin y} = e^{sin x}

$$ \Rightarrow $$ sin x + sin y = sin x

$$ \Rightarrow $$ sin y = 0 $$ \Rightarrow $$ y = 0

$$ \Rightarrow y\left( {{\pi  \over 6}} \right) = 0,y\left( {{\pi  \over 3}} \right) = 0,y\left( {{\pi  \over 4}} \right) = 0$$

$$ \therefore $$ $$1 + y\left( {{\pi  \over 6}} \right) + {{\sqrt 3 } \over 2}y\left( {{\pi  \over 3}} \right) + {1 \over {\sqrt 2 }}y\left( {{\pi  \over 4}} \right)$$

= 1 + 0 + 0 + 0 = 1

</details>

---

### Q194. (JEE MAIN 2021 · medium)

If the curve, y = y(x) represented by the solution of the differential equation (2xy^{2} $$-$$ y)dx + xdy = 0, passes through the intersection of the lines, 2x $$-$$ 3y = 1 and 3x + 2y = 8, then |y(1)| is equal to _________.


**Answer:** 1

<details><summary>Solution</summary>

Given, 

$$(2x{y^2} - y)dx + xdx = 0$$

$$ \Rightarrow {{dy} \over {dx}} + 2{y^2} - {y \over x} = 0$$

$$ \Rightarrow  - {1 \over {{y^2}}}{{dy} \over {dx}} + {1 \over y}\left( {{1 \over x}} \right) = 2$$

$${1 \over y} = z$$

$$ - {1 \over {{y^2}}}{{dy} \over {dx}} = {{dz} \over {dx}}$$

$$ \Rightarrow {{dz} \over {dx}} + z\left( {{1 \over x}} \right) = 2$$

I. F. $$ = {e^{\int {{1 \over x}dx} }} = x$$

$$ \therefore $$ $$z(x) = \int {2(x)dx}  = {x^2} + c$$

$$ \Rightarrow {x \over y} = {x^2} + c$$

As it passes through P(2, 1)

[Point of intersection of $$2x - 3y = 1$$ and $$3x + 2y = 8$$]

$$ \therefore $$ $${2 \over 1} = 4 + c$$

$$ \Rightarrow c =  - 2$$

$$ \Rightarrow {x \over y} = {x^2} - 2$$

Put x = 1

$${1 \over y} = 1 - 2 =  - 1$$

$$ \Rightarrow y(1) =  - 1$$

$$ \Rightarrow |y(1)|\, = 1$$

</details>

---

### Q195. (JEE MAIN 2020 · medium)

If $$y = \left( {{2 \over \pi }x - 1} \right) cosec\,x$$  is the solution of the
differential equation, 

$${{dy} \over {dx}} + p\left( x \right)y = {2 \over \pi } cosec\,x$$,

$$0 < x < {\pi  \over 2}$$,  then the function p(x) is equal to :

A. cot x
B. sec x
C. tan x
D. cosec x

**Answer:** A

<details><summary>Solution</summary>

$$y = \left( {{2 \over \pi }x - 1} \right) cosec\,x$$

Differentiate w.r.t x

$${{dy} \over {dx}} = {2 \over \pi }$$cosec x - $$\left( {{2 \over \pi }x - 1} \right)$$cosec x.cot x

$$ \Rightarrow $$ $${{dy} \over {dx}}$$ + $$\left( {{2 \over \pi }x - 1} \right)$$cosec x.cot x = $${2 \over \pi }$$cosec x

$$ \Rightarrow $$ $${{dy} \over {dx}}$$ + ycot x = $${2 \over \pi }$$cosec x

Compare this differential equation with given differential equation, we get

p(x) = cot x

</details>

---

### Q196. (JEE MAIN 2020 · medium)

The general solution of the differential equation

$$\sqrt {1 + {x^2} + {y^2} + {x^2}{y^2}} $$ + xy$${{dy} \over {dx}}$$ = 0 is :

(where C is a constant of integration)

A. $$\sqrt {1 + {y^2}}  + \sqrt {1 + {x^2}}  = {1 \over 2}{\log _e}\left( {{{\sqrt {1 + {x^2}}  - 1} \over {\sqrt {1 + {x^2}}  + 1}}} \right) + C$$
B. $$\sqrt {1 + {y^2}}  - \sqrt {1 + {x^2}}  = {1 \over 2}{\log _e}\left( {{{\sqrt {1 + {x^2}}  - 1} \over {\sqrt {1 + {x^2}}  + 1}}} \right) + C$$
C. $$\sqrt {1 + {y^2}}  + \sqrt {1 + {x^2}}  = {1 \over 2}{\log _e}\left( {{{\sqrt {1 + {x^2}}  + 1} \over {\sqrt {1 + {x^2}}  - 1}}} \right) + C$$
D. $$\sqrt {1 + {y^2}}  - \sqrt {1 + {x^2}}  = {1 \over 2}{\log _e}\left( {{{\sqrt {1 + {x^2}}  + 1} \over {\sqrt {1 + {x^2}}  - 1}}} \right) + C$$

**Answer:** C

<details><summary>Solution</summary>

$$\sqrt {1 + {x^2} + {y^2} + {x^2}{y^2}} $$ + xy$${{dy} \over {dx}}$$ = 0

$$ \Rightarrow $$ $$\sqrt {\left( {1 + {x^2}} \right)\left( {1 + {y^2}} \right)} $$ + xy$${{dy} \over {dx}}$$ = 0

$$ \Rightarrow $$ $$\sqrt {\left( {1 + {x^2}} \right)} \sqrt {\left( {1 + {y^2}} \right)} $$ = -xy$${{dy} \over {dx}}$$

$$ \Rightarrow $$ $$\int {{{ydy} \over {\sqrt {1 + {y^2}} }}}  =  - \int {{{\sqrt {1 + {x^2}} } \over x}} dx$$ .....(1)

Now put 1 + x^{2}
 = u^{2}
 and 1 + y^{2}
 = v^{2}

2xdx = 2udu and 2ydy = 2vdv

$$ \Rightarrow $$ xdx = udu and ydy = vdv

Substitute these values in equation (1)

$$\int {{{vdv} \over v}}  =  - \int {{{{u^2}du} \over {{u^2} - 1}}} $$

$$ \Rightarrow $$ $$\int {dv}  =  - \int {{{{u^2} - 1 + 1} \over {{u^2} - 1}}} du$$

$$ \Rightarrow $$ v = $$ - \int {\left( {1 + {1 \over {{u^2} - 1}}} \right)} du$$

$$ \Rightarrow $$ v = -u - $${1 \over 2}{\log _e}\left| {{{u - 1} \over {u + 1}}} \right|$$ + C

$$ \Rightarrow $$ $$\sqrt {1 + {y^2}} $$ = $$ - \sqrt {1 + {x^2}} $$ + $${1 \over 2}{\log _e}\left| {{{\sqrt {1 + {x^2}}  + 1} \over {\sqrt {1 + {x^2}}  - 1}}} \right|$$ + C

$$ \Rightarrow $$ $$\sqrt {1 + {y^2}}  + \sqrt {1 + {x^2}}  = {1 \over 2}{\log _e}\left( {{{\sqrt {1 + {x^2}}  + 1} \over {\sqrt {1 + {x^2}}  - 1}}} \right) + C$$

</details>

---

### Q197. (JEE MAIN 2020 · medium)

Let y = y(x) be the solution of the differential
equation

cosx$${{dy} \over {dx}}$$ + 2ysinx = sin2x, x $$ \in $$ $$\left( {0,{\pi  \over 2}} \right)$$.

If
y$$\left( {{\pi  \over 3}} \right)$$ = 0, then y$$\left( {{\pi  \over 4}} \right)$$ is equal to :

A. $${1 \over {\sqrt 2 }} - 1$$
B. $${\sqrt 2  - 2}$$
C. $${2 - \sqrt 2 }$$
D. $${2 + \sqrt 2 }$$

**Answer:** B

<details><summary>Solution</summary>

cosx$${{dy} \over {dx}}$$ + 2ysinx = sin2x

$$ \Rightarrow $$ $${{dy} \over {dx}} + 2y\tan x = 2\sin x$$

I.F = $${e^{\int {2\tan xdx} }}$$ = sec^{2} x

y.sec^{2} x = $${\int {2\sin x{{\sec }^2}xdx} }$$

$$ \Rightarrow $$ ysec^{2}x = $${\int {2\tan x\sec xdx} }$$

$$ \Rightarrow $$ ysec^{2}x = 2secx + c

Given at x = $${\pi  \over 3}$$, y = 0

$$ \Rightarrow $$ 0 = $$2\sec {\pi  \over 3} + c$$

$$ \Rightarrow $$ c = -4

ysec^{2}x = 2secx - 4

Here put x = $${\pi  \over 4}$$

y.2 = $$2\sqrt 2 $$ - 4

$$ \Rightarrow $$ y = $$\sqrt 2  - 2$$

</details>

---

### Q198. (JEE MAIN 2020 · medium)

If y = y(x) is the solution of the differential 

equation $${{5 + {e^x}} \over {2 + y}}.{{dy} \over {dx}} + {e^x} = 0$$  satisfying
y(0) = 1, then a value of y(log_{e}13) is :

A. -1
B. 1
C. 0
D. 2

**Answer:** A

<details><summary>Solution</summary>

$${{5 + {e^x}} \over {2 + y}}.{{dy} \over {dx}} + {e^x} = 0$$

$$ \Rightarrow $$ $${{5 + {e^x}} \over {2 + y}}.{{dy} \over {dx}} = -{e^x} $$

Integrating both sides,

$$ \Rightarrow $$ $$\int {{{dy} \over {2 + y}}}  = \int {{{ - {e^x}} \over {{e^x} + 5}}} dx$$

$$ \Rightarrow $$ ln (y + 2) = – ln(e^{x}
 + 5) + k

$$ \Rightarrow $$ (y + 2) (e^{x}
 + 5) = C

$$ \because $$ y(0) = 1

$$ \Rightarrow $$ C = 18

$$ \therefore $$ y + 2 = $${{{18} \over {{e^x} + 5}}}$$

At x = log_{e}13

y + 2 = $${{{18} \over {13 + 5}}}$$ = 1

$$ \Rightarrow $$ y = -1

</details>

---

### Q199. (JEE MAIN 2020 · medium)

The solution of the differential equation 

$${{dy} \over {dx}} - {{y + 3x} \over {{{\log }_e}\left( {y + 3x} \right)}} + 3 = 0$$ is:

(where c is a constant of integration)

A. $$x - {1 \over 2}{\left( {{{\log }_e}\left( {y + 3x} \right)} \right)^2} = C$$
B. $$y + 3x - {1 \over 2}{\left( {{{\log }_e}x} \right)^2} = C$$
C. x – log_{e}(y+3x) = C
D. x – 2log_{e}(y+3x) = C

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} - {{y + 3x} \over {\ln (y + 3x)}} + 3 = 0$$

Let $$\ln (y + 3x) = t$$

$${1 \over {y + 3x}}.\left( {{{dy} \over {dx}} + 3} \right) = {{dt} \over {dx}}$$

$$ \Rightarrow \left( {{{dy} \over {dx}} + 3} \right) = {{y + 3x} \over {\ln (y + 3x)}}$$

$$ \therefore $$ $$\left( {y + 3x} \right){{dt} \over {dx}} = {{y + 3x} \over t}$$

$$ \Rightarrow tdt = dx$$

$${{{t^2}} \over 2} = x + c$$

$${1 \over 2}{\left( {\ln (y + 3x)} \right)^2} = x + c$$

</details>

---

### Q200. (JEE MAIN 2020 · medium)

Let y = y(x) be the solution of the differential equation, 
xy'- y = x^{2}(xcosx + sinx), x > 0. if y ($$\pi $$) = $$\pi $$ then 
$$y''\left( {{\pi  \over 2}} \right) + y\left( {{\pi  \over 2}} \right)$$ is equal to :

A. $$1 + {\pi  \over 2}$$
B. $$2 + {\pi  \over 2} + {{{\pi ^2}} \over 4}$$
C. $$2 + {\pi  \over 2}$$
D. $$1 + {\pi  \over 2} + {{{\pi ^2}} \over 4}$$

**Answer:** C

<details><summary>Solution</summary>

$$xy' - y = {x^2}(x{\mathop{\rm cosx}\nolimits}  + sinx),\,x > 0,\,y(\pi ) = \pi $$

$$y' - {1 \over x}y = x\{ x\cos x\, + \,\sin x\} $$

$$I.F. = {e^{ - \int {{1 \over 2}dx} }} = {e^{ - \ln x}} = {1 \over x}$$

$$ \therefore $$ $$y.{1 \over x} = \int {{1 \over x}.x(x\,cos\,x + sin\,x)
dx} $$

$${{y \over x}}$$ = $$\int ( x\,\cos \,x + \sin \,x)dx$$

$$ = x\,\sin \,x + C$$

$${{y \over x}}$$ = $$x\,\sin \,x + C$$

$$ \Rightarrow y = {x^2} = \sin \,x + cx$$

x = $$\pi $$, y = $$\pi $$

$$\pi $$ = $$\pi $$c $$ \Rightarrow $$ C = 1

$$y = {x^2}\sin x + x \Rightarrow y\left( {{\pi  \over 2}} \right) = {{{\pi ^2}} \over 4} + {\pi  \over 2}$$

$$y' = 2x\sin x + {x^2}\cos x + 1$$

y" = $$2\sin x + 2x\cos x + 2x\cos x - {x^2}\sin x$$

y" $$\left( {{\pi  \over 2}} \right) = 2 - {{{\pi ^2}} \over 4} $$

$$\Rightarrow y\left( {{\pi  \over 2}} \right)$$ + y" $$\left( {{\pi  \over 2}} \right) = 2 + {\pi  \over 2}$$

</details>

---

### Q201. (JEE MAIN 2020 · hard)

If x^{3}dy + xy dx = x^{2}dy + 2y dx; y(2) = e and

x > 1, then y(4) is equal to :

A. $${{\sqrt e } \over 2}$$
B. $${1 \over 2} + \sqrt e $$
C. $${3 \over 2} + \sqrt e $$
D. $${3 \over 2}\sqrt e $$

**Answer:** D

<details><summary>Solution</summary>

$${x^3}dy + xy\,dx = {x^2}dy + 2y\,dx$$

$$ \Rightarrow dy({x^3} - {x^2}) = dx(2y - xy)$$

$$ \Rightarrow $$ $$ - \int {{1 \over y}dx} $$ = $$\int {{{x - 2} \over {{x^2}(x - 1)}}dx} $$

$$ \Rightarrow $$ $$ - \ln y = \int {\left( {{A \over x} + {B \over {{x^2}}} + {C \over {(x - 1)}}} \right)dx} $$

Where A = 1, B = +2, C = $$ - $$1

$$ \Rightarrow  - \ln y = \ln x - {2 \over x} - \ln (x - 1) + \lambda $$

As $$  y(2) = e$$

$$ \Rightarrow  - 1 = \ln 2 - 1 - 0 + \lambda $$

$$ \therefore $$ $$\lambda  =  - \ln 2$$

$$ \Rightarrow \ln y =  - \ln x + {2 \over x} + \ln (x - 1) + \ln 2$$

Now put x = 4 in equation

$$ \Rightarrow \ln y =  - \ln 4 + {1 \over 2} + \ln 3 + \ln 2$$

$$ \Rightarrow {\mathop{\rm lny}\nolimits}  = ln\left( {{3 \over 2}} \right) + {1 \over 2}\ln e$$

$$ \Rightarrow y = {3 \over 2}\sqrt e $$

</details>

---

### Q202. (JEE MAIN 2020 · medium)

The solution curve of the differential equation,

(1 + e^{-x})(1 + y^{2})$${{dy} \over {dx}}$$ = y^{2},

which passes through
the point (0, 1), is :

A. y^{2} + 1 = y$$\left( {{{\log }_e}\left( {{{1 + {e^{ - x}}} \over 2}} \right) + 2} \right)$$
B. y^{2} + 1 = y$$\left( {{{\log }_e}\left( {{{1 + {e^{ x}}} \over 2}} \right) + 2} \right)$$
C. y^{2} = 1 + $${y{{\log }_e}\left( {{{1 + {e^{ - x}}} \over 2}} \right)}$$
D. y^{2} = 1 + $${y{{\log }_e}\left( {{{1 + {e^{ x}}} \over 2}} \right)}$$

**Answer:** D

<details><summary>Solution</summary>

Given (1 + e^{-x})(1 + y^{2})$${{dy} \over {dx}}$$ = y^{2}

$$ \Rightarrow $$ $$\left( {{{{y^2} + 1} \over {{y^2}}}} \right)dy = {{{e^x}dx} \over {{e^x} + 1}}$$

Integrating both sides,

$$\int {\left( {{{{y^2} + 1} \over {{y^2}}}} \right)dy = } \int {{{{e^x}dx} \over {{e^x} + 1}}} $$

$$ \Rightarrow $$ $$y - {1 \over y} = ln\left| {{e^x} + 1} \right| + c$$

It passes through (0, 1)

$$ \Rightarrow $$ c = $$ - ln2$$

$$ \Rightarrow $$ $${y^2} - 1 = yln\left( {{{{e^x} + 1} \over 2}} \right)$$

$$ \Rightarrow $$ $${y^2} = 1 + yln\left( {{{{e^x} + 1} \over 2}} \right)$$

</details>

---

### Q203. (JEE MAIN 2020 · medium)

If a curve y = f(x), passing through the point
(1, 2), is the solution of the differential equation,

2x^{2}dy= (2xy + y^{2})dx, then $$f\left( {{1 \over 2}} \right)$$ is equal to :

A. $${1 \over {1 - {{\log }_e}2}}$$
B. $${1 \over {1 + {{\log }_e}2}}$$
C. $${{ - 1} \over {1 + {{\log }_e}2}}$$
D. $${1 + {{\log }_e}2}$$

**Answer:** B

<details><summary>Solution</summary>

$$2{x^2}dy = \left( {2xy + {y^2}} \right)dx$$

$$ \Rightarrow 2{x^2}{{dy} \over {dx}} = 2xy + {y^2}$$

$$ \Rightarrow {{2{x^2}} \over {2{x^2}{y^2}}}{{dy} \over {dx}} = {{2xy} \over {2{x^2}{y^2}}} + {{{y^2}} \over {2{x^2}{y^2}}}$$

$$ \Rightarrow {1 \over {{y^2}}}{{dy} \over {dx}} - {1 \over x}{1 \over y} = {1 \over {2{x^2}}}$$

Let $$ - {1 \over y} = t$$

$$ \Rightarrow {1 \over {{y^2}}}{{dy} \over {dx}} = {{dt} \over {dx}}$$

$$ \Rightarrow {{dt} \over {dx}} + t{1 \over x} = {1 \over {2{x^2}}}$$

This is linear differentiatial equation.

$$ \therefore I.F = {e^{\int {{1 \over x}dx} }} = {e^{\ln x}}$$

$$ \therefore t.{e^{\ln x}} = \int {{1 \over {2{x^2}}}.{e^{\ln x}}dx} $$

$$ \Rightarrow  - {1 \over y}.x = \int {{1 \over {2{x^2}}}.xdx} $$

$$ \Rightarrow  - {x \over y} = {1 \over 2}\int {{{dx} \over x}} $$

$$ \Rightarrow  - {x \over y} = {1 \over 2}\ln x + c$$

This curve passes through the point (1, 2)

$$ \therefore  - {1 \over 2} = 0 + c$$

$$ \Rightarrow c =  - {1 \over 2}$$

$$ \therefore  - {x \over y} = {1 \over 2}\ln x - {1 \over 2}$$

$$ \Rightarrow  - {{2x} \over y} = \ln x - 1$$

$$ \Rightarrow y = {{2x} \over {1 - \ln x}}$$

$$ \Rightarrow f\left( x \right) = {{2x} \over {1 - \ln x}}$$

So, $$f\left( {{1 \over 2}} \right) = {{2 \times {1 \over 2}} \over {1 - \ln \left( {{1 \over 2}} \right)}} = {1 \over {1 + {{\log }_e}2}}$$

</details>

---

### Q204. (JEE MAIN 2020 · medium)

Let y = y(x) be the solution of the differential
equation,

$${{2 + \sin x} \over {y + 1}}.{{dy} \over {dx}} =  - \cos x$$, y > 0,y(0) = 1.
 If y($$\pi $$) = a and $${{dy} \over {dx}}$$ at x =
$$\pi $$ is b, then the ordered pair
(a, b) is equal to :

A. (2, 1)
B. $$\left( {2,{3 \over 2}} \right)$$
C. (1, -1)
D. (1, 1)

**Answer:** D

<details><summary>Solution</summary>

$${{2 + \sin x} \over {y + 1}}.{{dy} \over {dx}} =  - \cos x$$

$$ \Rightarrow $$ $$\int {{{dy} \over {y + 1}}}  = \int {{{\left( { - \cos x} \right)dx} \over {2 + \sin x}}} $$

$$ \Rightarrow $$ $$\ln \left| {y + 1} \right| =  - \ln \left| {2 + \sin x} \right| + \ln c$$

$$ \Rightarrow $$ $$\ln \left| {\left( {y + 1} \right)\left( {2 + \sin x} \right)} \right| = \ln c$$

As y(0) = 1

$$ \therefore $$ $$\ln \left| {\left( {1 + 1} \right)\left( {2 + 0} \right)} \right| = \ln c$$

$$ \Rightarrow $$ $$ \therefore $$ c = 4

$$ \therefore $$ $${\left( {y + 1} \right)\left( {2 + \sin x} \right)}$$ = 4

$$ \Rightarrow $$ y = $${{{2 - \sin x} \over {2 + \sin x}}}$$

Given y($$\pi $$) = a

$$ \therefore $$ y($$\pi $$) = $${{{2 - \sin \pi } \over {2 + \sin \pi }}}$$ = 1 = a

$${{dy} \over {dx}} = {{\left( {2 + \sin x} \right)\left( { - \cos x} \right) - \left( {2 - \sin x} \right).\left( {\cos x} \right)} \over {{{\left( {2 + \sin x} \right)}^2}}}$$

$$ \Rightarrow $$ $${\left. {{{dy} \over {dx}}} \right|_{x = \pi }} = $$ 1 = b

So, (a, b) = (1, 1)

</details>

---

### Q205. (JEE MAIN 2020 · medium)

If $${{dy} \over {dx}} = {{xy} \over {{x^2} + {y^2}}}$$; y(1) = 1; then a value of x
satisfying y(x) = e is :

A. $$\sqrt 2 e$$
B. $${1 \over 2}\sqrt 3 e$$
C. $${e \over {\sqrt 2 }}$$
D. $$\sqrt 3 e$$

**Answer:** D

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {{xy} \over {{x^2} + {y^2}}}$$

Let y = vx

$$ \therefore $$ $${{dy} \over {dx}}$$ = v + x.$${{dv} \over {dx}}$$

$$ \Rightarrow $$  v + x.$${{dv} \over {dx}}$$ = $${{x\left( {vx} \right)} \over {{x^2} + {v^2}{x^2}}}$$ = $${v \over {1 + {v^2}}}$$

$$ \Rightarrow $$ x.$${{dv} \over {dx}}$$ = $${v \over {1 + {v^2}}}$$ - v = $${{v - v - {v^3}} \over {1 + {v^2}}}$$ = $$ - {{{v^3}} \over {1 + {v^2}}}$$

$$ \Rightarrow $$ $$\int {{{1 + {v^2}} \over {{v^3}}}} dv =  - \int {{{dx} \over x}} $$

$$ \Rightarrow $$ $$ - {1 \over {2{v^2}}} + \log v$$ = $$ - \log x + C$$

$$ \Rightarrow $$ $$ - {1 \over 2}{{{x^2}} \over {{y^2}}} + \log \left( {{y \over x}} \right)$$ = $$ - \log x + C$$ ......(1)

putting x = 1, y = 1 we get

$$ \Rightarrow $$ C = $$ - {1 \over 2}$$

From eq. (1)

$$ - {1 \over 2}{{{x^2}} \over {{y^2}}} + \log \left( {{y \over x}} \right)$$ = $$ - \log x  - {1 \over 2}$$

Put y = e

$$ - {1 \over 2}{{{x^2}} \over {{e^2}}} + \log \left( {{e \over x}} \right)$$ = $$ - \log x  - {1 \over 2}$$

$$ \Rightarrow $$  x^{2} = 3e^{2}

$$ \Rightarrow $$  x = $$ \pm $$3$$\sqrt e $$

</details>

---

### Q206. (JEE MAIN 2020 · medium)

The differential equation of the family of
curves, x^{2} = 4b(y + b), b $$ \in $$ R, is :

A. x(y')^{2} = x – 2yy'
B. x(y')^{2} = 2yy' – x
C. xy" = y'
D. x(y')^{2} = x + 2yy'

**Answer:** D

<details><summary>Solution</summary>

x^{2} = 4b(y + b)

$$ \Rightarrow $$ 2x = 4by'

$$ \Rightarrow $$ b = $${x \over {2y'}}$$

$$ \therefore $$ differential equation is

x^{2} = 4.y.$${x \over {2y'}}$$ + 4$${\left( {{x \over {2y'}}} \right)^2}$$

$$ \Rightarrow $$ x^{2} = $${{2xy} \over {y'}}$$ + $${{{x^2}} \over {{{\left( {y'} \right)}^2}}}$$

$$ \Rightarrow $$ x = $${{2y} \over {y'}}$$ + $${x \over {{{\left( {y'} \right)}^2}}}$$

$$ \Rightarrow $$ x(y')^{2} = x + 2yy'

</details>

---

### Q207. (JEE MAIN 2020 · medium)

Let y = y(x) be a solution of the differential
equation,

$$\sqrt {1 - {x^2}} {{dy} \over {dx}} + \sqrt {1 - {y^2}}  = 0$$, |x| < 1.

If $$y\left( {{1 \over 2}} \right) = {{\sqrt 3 } \over 2}$$, then $$y\left( { - {1 \over {\sqrt 2 }}} \right)$$ is equal to :

A. $$ - {{\sqrt 3 } \over 2}$$
B. None of those
C. $${{1 \over {\sqrt 2 }}}$$
D. $$-{{1 \over {\sqrt 2 }}}$$

**Answer:** C

<details><summary>Solution</summary>

Given $$\sqrt {1 - {x^2}} {{dy} \over {dx}} + \sqrt {1 - {y^2}}  = 0$$

$$ \Rightarrow $$ $${{dy} \over {dx}} =  - {{\sqrt {1 - {y^2}} } \over {\sqrt {1 - {x^2}} }}$$

$$ \Rightarrow $$ $${{dy} \over {\sqrt {1 - {y^2}} }} + {{dx} \over {\sqrt {1 - {x^2}} }} = 0$$

$$ \Rightarrow $$ sin^{-1} y + sin^{-1} x = c

Given that $$y\left( {{1 \over 2}} \right) = {{\sqrt 3 } \over 2}$$

So when x = $${1 \over 2}$$ then y = $${{\sqrt 3 } \over 2}$$

$$ \therefore $$ sin^{-1} $${{\sqrt 3 } \over 2}$$ + sin^{-1} $${1 \over 2}$$ = c

$$ \Rightarrow $$ c = $${\pi  \over 3}$$ + $${\pi  \over 6}$$ = $${\pi  \over 2}$$

So  sin^{-1} y + sin^{-1} x = $${\pi  \over 2}$$

$$ \Rightarrow $$ sin^{-1} y = $${\pi  \over 2}$$ - sin^{-1} x

$$ \Rightarrow $$ sin^{-1} y = cos^{-1} x

Now $$y\left( { - {1 \over {\sqrt 2 }}} \right)$$ means x = $$ - {1 \over {\sqrt 2 }}$$ and find y.

Putting x = $$ - {1 \over {\sqrt 2 }}$$

sin^{-1} y = cos^{-1} $$\left( { - {1 \over {\sqrt 2 }}} \right)$$ = $${{3\pi } \over 4}$$

y (at x = $$ - {1 \over {\sqrt 2 }}$$) = sin($${{3\pi } \over 4}$$) = $${{1 \over {\sqrt 2 }}}$$

</details>

---

### Q208. (JEE MAIN 2020 · medium)

Let y = y(x) be the solution curve of the differential equation,

$$\left( {{y^2} - x} \right){{dy} \over {dx}} = 1$$, satisfying y(0) =
1. This curve intersects the x-axis at a point whose abscissa is :

A. 2 + e
B. -e
C. 2
D. 2 - e

**Answer:** D

<details><summary>Solution</summary>

$$\left( {{y^2} - x} \right){{dy} \over {dx}} = 1$$

$$ \Rightarrow $$ $${{dx} \over {dy}}$$ + x = y^{2}

I.F = $${e^{\int {dy} }}$$ = e^{y}

Solution is given by

xe^{y} = $${\int {{y^2}{e^y}dy} }$$

$$ \Rightarrow $$ xe^{y} = (y^{2} – 2y + 2)e^{y} + C

y(0) = 1 means x = 0, y = 1

$$ \therefore $$ C = -e

$$ \therefore $$ xe^{y} = (y^{2} – 2y + 2)e^{y} - e

put y = 0

$$ \therefore $$ x = 0 – 0 + 2 – e

$$ \Rightarrow $$ x = 2 - e

</details>

---

### Q209. (JEE MAIN 2020 · medium)

If y = y(x) is the solution of the differential equation, $${e^y}\left( {{{dy} \over {dx}} - 1} \right) = {e^x}$$ such that y(0) = 0, then
y(1) is equal to:

A. 2 + log_{e}2
B. log_{e}2
C. 1 + log_{e}2
D. 2e

**Answer:** C

<details><summary>Solution</summary>

Given,
 $${e^y}\left( {{{dy} \over {dx}} - 1} \right) = {e^x}$$

$$ \Rightarrow $$ $${e^y}{{dy} \over {dx}} - {e^y} = {e^x}$$ ....(1)

Let $${e^y} = t$$ $$ \Rightarrow $$ $${e^y}{{dy} \over {dx}} = {{dt} \over {dx}}$$

$$ \therefore $$ $${{dt} \over {dx}} - t = {e^x}$$

So here p = -1 and q = e^{x}

We know, IF = $${e^{\int {pdx} }}$$

= $${e^{\int { - 1dx} }}$$ = $${e^{ - x}}$$

$$ \therefore $$ t.$${e^{ - x}}$$ = $$\int {{e^x}.{e^{ - x}}dx} $$

$$ \Rightarrow $$ t.$${e^{ - x}}$$ = x + c

Putting value of t, we get

$${e^y}{e^{ - x}}$$ = x + c

$$ \Rightarrow $$ $${e^{y - x}} = x + c$$ .....(2)

Given y(0) = 0 means y = 0 when x = 0.

Putting in equation (2), we get

e^{0} = 0 + c

$$ \Rightarrow $$ c = 1

$$ \therefore $$ $${e^{y - x}} = x + 1$$ ....(3)

Now we have to find y(1), which means when x = 1 find the value of y in the above equation.

Putting x = 1 in equation (3)

$${e^{y - 1}} = 1 + 1$$

$$ \Rightarrow $$ y - 1 = log_{e}2

$$ \Rightarrow $$ y = 1 + log_{e}2

</details>

---

### Q210. (JEE MAIN 2020 · medium)

If for x $$ \ge $$ 0, y = y(x) is the solution of the
differential equation

(x + 1)dy = ((x + 1)^{2} + y – 3)dx, y(2) = 0,
then y(3) is equal to _______.


**Answer:** 3

<details><summary>Solution</summary>

(x + 1)dy = ((x + 1)^{2} + y – 3)dx

$$ \Rightarrow $$ (1 + x)$${{dy} \over {dx}}$$ - y = (1 + x)^{2} - 3

$$ \Rightarrow $$ $${{dy} \over {dx}} - {y \over {1 + x}} = \left( {1 + x} \right) - {3 \over {1 + x}}$$

I.F = $${e^{ - \int {{{dx} \over {1 + x}}} }}$$ = $${1 \over {1 + x}}$$

Solution of the differential equation,

$$y\left( {{1 \over {1 + x}}} \right)$$ = $$\int {\left( {\left( {1 + x} \right) - {3 \over {1 + x}}} \right)\left( {{1 \over {1 + x}}} \right)dx} $$

$$ \Rightarrow $$ $${y \over {1 + x}}$$ = $$\int {{{{x^2} + 2x + 1 - 3} \over {{{\left( {x + 1} \right)}^2}}}dx} $$

$$ \Rightarrow $$ $${y \over {1 + x}}$$ = x + $${3 \over {1 + x}}$$ + C

As y(2) = 0 $$ \Rightarrow $$ x = 2, y = 0

$$ \therefore $$ 0 = 2 + $${3 \over {1 + 2}}$$ + C

$$ \Rightarrow $$ C = -3

So solution is $${y \over {1 + x}}$$ = x + $${3 \over {1 + x}}$$ - 3

y(3) means x = 3 and find value of y.

$${y \over {1 + 3}} = 3 + {3 \over {1 + 3}} - 3$$

$$ \Rightarrow $$ y = 3

</details>

---

### Q211. (JEE MAIN 2019 · medium)

The general solution of the differential equation (y^{2}
– x^{3})dx – xydy = 0 (x $$ \ne $$ 0) is :
(where c is a constant of integration)

A. y^{2}
 + 2x^{3}
 + cx^{2}
 = 0
B. y^{2}
 + 2x^{2}
 + cx^{3}
 = 0
C. y^{2}
– 2x + cx^{3}
 = 0
D. y^{2}
– 2x^{3}
 + cx^{2}
 = 0

**Answer:** A

<details><summary>Solution</summary>

$$({y^2} - {x^3})dx - xydy = 0$$

$$ \Rightarrow y(ydx - xdy) = {x^3}dx$$

$$ \Rightarrow {y \over x}\left( {{{ydx - xdy} \over {{x^2}}}} \right) = dx$$

$$ \Rightarrow  - {y \over x}d\left( {{y \over x}} \right) = dx$$

$$ \Rightarrow  - {1 \over 2}{\left( {{y \over x}} \right)^2} = x + k$$

$$ \Rightarrow  - {y^2} = 2{x^3} + 2{x^2}k$$

$$ \Rightarrow {y^2} + 2{x^3} + c{x^2} = 0$$

</details>

---

### Q212. (JEE MAIN 2019 · medium)

Consider the differential equation, $${y^2}dx + \left( {x - {1 \over y}} \right)dy = 0$$, If value of y is 1 when x = 1, then the value of x
for which y = 2, is :

A. $${3 \over 2} - {1 \over {\sqrt e }}$$
B. $${1 \over 2} + {1 \over {\sqrt e }}$$
C. $${5 \over 2} + {1 \over {\sqrt e }}$$
D. $${3 \over 2} - \sqrt e $$

**Answer:** A

<details><summary>Solution</summary>

$${y^2}dx + \left( {x - {1 \over y}} \right)dy = 0$$

$$ \Rightarrow {{dx} \over {dy}} + {x \over {{y^2}}} = {1 \over {{y^3}}}$$

Integrating factor (I.F) = $${e^{ - {1 \over y}}}$$

Now x.$${e^{ - {1 \over y}}}$$ = $$\int {{e^{ - {1 \over y}}}{1 \over {{y^3}}}dy} $$ by putting $${ - {1 \over y}}$$ = t

x.e^{t} = $$\int {{e^t}( - t)dt} $$

$$ \Rightarrow x{e^t} =  - (t.{e^t} - {e^t}) + c$$

$$ \Rightarrow x{e^{ - {1 \over y}}} = {e^{ - {1 \over y}}}\left( {1 + {1 \over y}} \right) + c$$

$$ \Rightarrow x = 1 + {1 \over y} + c.e^{1 \over y}$$

It passes through (1, 1)

$$ \therefore $$ c = $$-{1 \over e}$$

Equation of the curve is 

$$x = 1 + {1 \over y} - {e^{{1 \over y} - 1}}$$
It passes through (k, 2)

$$ \therefore $$ k = $$1 + {1 \over 2} - {e^{{1 \over 2} - 1}}$$
= $$3 \over 2$$ - $$1 \over{\sqrt e}$$

</details>

---

### Q213. (JEE MAIN 2019 · medium)

Let y = y(x) be the solution of the differential equation,

$${{dy} \over {dx}} + y\tan x = 2x + {x^2}\tan x$$, $$x \in \left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$,  such that
y(0) = 1. Then :

A. $$y\left( {{\pi  \over 4}} \right) - y\left( { - {\pi  \over 4}} \right) = \sqrt 2 $$
B. $$y'\left( {{\pi  \over 4}} \right) - y'\left( { - {\pi  \over 4}} \right) = \pi  - \sqrt 2 $$
C. $$y\left( {{\pi  \over 4}} \right) + y\left( { - {\pi  \over 4}} \right) = {{{\pi ^2}} \over 2} + 2$$
D. $$y'\left( {{\pi  \over 4}} \right) + y'\left( { - {\pi  \over 4}} \right) =  - \sqrt 2 $$

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} + y(\tan x) = 2x + {x^2}\tan x$$

I.F. = $${e^{\int {\tan x\,dx} }}$$ = $${e^{\ln \sec x}}$$ = sec x

y. sec x = $$\int {(2x + {x^2}\tan x)\sec \,x\,dx} $$

$$ \Rightarrow y\sec x = {x^2}\sec x + \lambda $$

$$ \Rightarrow $$ y(0) = 0 + $$\lambda $$ = 1 $$ \Rightarrow $$ $$\lambda $$ = 1

$$ \Rightarrow $$ y = x^{2} + cos x

$$ \Rightarrow $$ y' = 2x – sinx

$$ \Rightarrow y'\left( {{\pi  \over 4}} \right) = {\pi  \over 2} - {1 \over {\sqrt 2 }}$$

$$ \Rightarrow y'\left( { - {\pi  \over 4}} \right) =  - {\pi  \over 2} + {1 \over {\sqrt 2 }}$$

$$ \therefore $$  $$y'\left( {{\pi  \over 4}} \right) - y'\left( { - {\pi  \over 4}} \right) = \pi  - \sqrt 2 $$

</details>

---

### Q214. (JEE MAIN 2019 · medium)

If y = y(x) is the solution of the differential equation 

$${{dy} \over {dx}} = \left( {\tan x - y} \right){\sec ^2}x$$, $$x \in \left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$,

such that y (0) = 0, then $$y\left( { - {\pi  \over 4}} \right)$$ is equal to :

A. $${1 \over 2} - e$$
B. $$e - 2$$
C. $$2 + {1 \over e}$$
D. $${1 \over e} - 2$$

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} + y{\sec ^2}x = se{c^2}x\,tanx$$
 $$ \to $$ This is linear
differential equation

$$IF = {e^{\int {{{\sec }^2}xdx} }} = {e^{\tan x}}$$

Now solution is

$$y.{e^{\tan x}} = \int {{e^{\tan x}}} {\sec ^2}x\tan xdx$$

$$ \therefore $$ Let tanx = t

sec^{2}xdx = dt

$$y.{e^{\tan x}} = \int {\mathop {{e^t}}\limits_{||} } \mathop t\limits_| dt$$

ye^{tanx} = te^{t} – e^{t} + c

ye^{tanx} = (tanx – 1)e^{tanx} + c

y = (tanx – 1) + c · e^{–tanx}

Given y(0) = 0

$$ \Rightarrow $$ 0 = –1 + c $$ \Rightarrow $$ c = 1

$$y\left( { - {\pi  \over 4}} \right) =  - 1 - 1 + e =  - 2 + e$$

</details>

---

### Q215. (JEE MAIN 2019 · medium)

If $$\cos x{{dy} \over {dx}} - y\sin x = 6x$$, (0 < x < $${\pi  \over 2}$$)

and $$y\left( {{\pi  \over 3}} \right)$$ = 0 then $$y\left( {{\pi  \over 6}} \right)$$ is equal to :-

A. $$ - {{{\pi ^2}} \over {2 }}$$
B. $$ - {{{\pi ^2}} \over {4\sqrt 3 }}$$
C. $$ {{{\pi ^2}} \over {2\sqrt 3 }}$$
D. $$ - {{{\pi ^2}} \over {2\sqrt 3 }}$$

**Answer:** D

<details><summary>Solution</summary>

$$\cos x{{dy} \over {dx}} - y\sin x = 6x$$

$$ \Rightarrow $$ $${{dy} \over {dx}} - y\tan x = 6x.\sec x$$

This is a linear differential equation.

$$ \therefore $$ I.F = $${e^{\int { - \tan xdx} }}$$ = $$\left| {\cos x} \right|$$

As 0 < x < $${\pi  \over 2}$$, so I.F = $$\cos x$$

So solution is

y(I.F) = $$\int {6x.\sec x\left( {I.F} \right)} dx$$

$$ \Rightarrow $$ y cosx = $$\int {6x.\sec x\cos x} dx$$

$$ \Rightarrow $$ y cosx = $$6\int x dx$$

$$ \Rightarrow $$ y cosx = 3x^{2} + C

As $$y\left( {{\pi  \over 3}} \right) = 0 $$

$$ \therefore $$ $$ \left( 0 \right) \times \left( {{1 \over 2}} \right) = {{3{\pi ^2}} \over 9} + C $$

$$\Rightarrow C = {{ - {\pi ^2}} \over 3}$$

$$ \Rightarrow y\cos x = 3{x^2} - {{{\pi ^2}} \over 3}$$

For $$y\left( {{\pi  \over 6}} \right)$$

$$y{{\sqrt 3 } \over 2} = {{3{\pi ^2}} \over {36}} - {{{\pi ^2}} \over 3}$$

$$ \Rightarrow $$ $${{\sqrt 3 y} \over 2} = {{ - 3{\pi ^2}} \over {12}} $$

$$\Rightarrow y = {{ - {\pi ^2}} \over {2\sqrt 3 }}$$

</details>

---

### Q216. (JEE MAIN 2019 · medium)

The solution of the differential equation

$$x{{dy} \over {dx}} + 2y$$ = x^{2} (x $$ \ne $$ 0) with y(1) = 1, is :

A. $$y = {4 \over 5}{x^3} + {1 \over {5{x^2}}}$$
B. $$y = {3 \over 4}{x^2} + {1 \over {4{x^2}}}$$
C. $$y = {{{x^2}} \over 4} + {3 \over {4{x^2}}}$$
D. $$y = {{{x^3}} \over 5} + {1 \over {5{x^2}}}$$

**Answer:** C

<details><summary>Solution</summary>

$$x{{dy} \over {dx}} + 2y$$ = x^{2}

$$ \Rightarrow $$ $${{dy} \over {dx}} + \left( {{2 \over x}} \right)y = x$$

$$ \therefore $$ I.F = $${e^{\int {{2 \over x}dx} }}$$ = x^{2}

$$ \therefore $$ The solution is

yx^{2} = $$\int {{x^3}dx} $$

$$ \Rightarrow $$ yx^{2} = $${{{x^4}} \over 4} + C$$ .....(1)

As y(1) = 1

$$ \therefore $$ when x = 1 then y = 1.

Putting the value of x and y in equation (1), we get

 1 = $${1 \over 4} + C$$

$$ \Rightarrow $$ C = $${3 \over 4}$$

$$ \therefore $$ Required solution

yx^{2} = $${{{x^4}} \over 4} + {3 \over 4}$$

$$ \Rightarrow $$ $$y = {{{x^2}} \over 4} + {3 \over {4{x^2}}}$$

</details>

---

### Q217. (JEE MAIN 2019 · medium)

Let y = y(x) be the solution of the differential equation,

 $${({x^2} + 1)^2}{{dy} \over {dx}} + 2x({x^2} + 1)y = 1$$ 

such
that y(0) = 0. If $$\sqrt ay(1)$$ = $$\pi \over 32$$ , then the value of
'a' is :

A. $${1 \over 2}$$
B. $${1 \over 16}$$
C. 1
D. $${1 \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

$${({x^2} + 1)^2}{{dy} \over {dx}} + 2x({x^2} + 1)y = 1$$

$$ \Rightarrow $$ $${{dy} \over {dx}} + \left( {{{2x} \over {1 + {x^2}}}} \right)y = {1 \over {{{\left( {1 + {x^2}} \right)}^2}}}$$

I.F = $${e^{\int {{{2x} \over {1 + {x^2}}}dx} }} = {e^{\ln \left( {1 + {x^2}} \right)}} = 1 + {x^2}$$

$$ \therefore $$ $${d \over {dx}}\left( {\left( {1 + {x^2}} \right)y} \right) = {1 \over {1 + {x^2}}}$$

Integrating both sides we get,

$${\left( {1 + {x^2}} \right)y}$$ = $${\tan ^{ - 1}}x$$ + C

When x = 0 then y = 0

So, 0 = 0 + C

$$ \Rightarrow $$ C = 0

$$ \Rightarrow $$ $${\left( {1 + {x^2}} \right)y}$$ = $${\tan ^{ - 1}}x$$

Put x = 1,

y.(2) = $${\pi  \over 4}$$

$$ \Rightarrow $$ y = $${\pi  \over 8}$$ = y(1)

Given,

$$\sqrt ay(1)$$ = $$\pi \over 32$$

$$ \Rightarrow $$ $$\sqrt a. {\pi  \over 8}$$ = $$\pi \over 32$$

$$ \Rightarrow $$ $$\sqrt a  = {1 \over 4}$$

$$ \Rightarrow $$ $$a = {1 \over {16}}$$

</details>

---

### Q218. (JEE MAIN 2019 · medium)

If a curve passes through the point (1, –2) and has slope of the tangent at any point (x, y) on it as $${{{x^2} - 2y} \over x}$$, then the curve also passes through the point :

A. (–1, 2)
B. $$\left( { - \sqrt 2 ,1} \right)$$
C. $$\left( { \sqrt 3 ,0} \right)$$
D. (3, 0)

**Answer:** C

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {{{x^2} - 2y} \over x}$$                    (Given)

$${{dy} \over {dx}} + 2{y \over x} = x$$

I.F = $${e^{\int {{2 \over x}dx} }} = {x^2}$$

$$ \therefore $$  y.x^{2} = $$\int {x.{x^2}} dx + C$$

= $${{{x^4}} \over y} + C$$

This curve passes through (1, $$-$$ 2) $$ \Rightarrow $$  C= $$-$$ $${9 \over 4}$$

$$ \therefore $$  yx^{2} = $${{{x^4}} \over 4} - {9 \over 4}$$

Now check option(s), Which is satisly by option (ii)

</details>

---

### Q219. (JEE MAIN 2019 · medium)

Let y = y(x) be the solution of the differential equation, x$${{dy} \over {dx}}$$ + y = x log_{e} x,  (x > 1).  If 2y(2) = log_{e} 4 $$-$$ 1, then y(e) is equal to :

A. $$ - {e \over 2}$$
B. $$ - {{{e^2}} \over 2}$$
C. $${{{e^2}} \over 4}$$
D. $${e \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {y \over x} = \ell nx$$

$${e^{\int {{1 \over x}dx} }} = x$$

$$xy = \int {x\ell nx + C} $$

$$\ell nx{{{x^2}} \over 2} - \int {{1 \over x}.{{{x^2}} \over 2}} $$

$$xy = {x \over 2}\ell nx - {{{x^2}} \over 4} + C,$$

for   $$2y\left( 2 \right) = 2\ell n2 - 1$$

$$ \Rightarrow $$  $$C = 0$$

$$y = {x \over 2}\ell nx - {x \over 4}$$

$$y\left( e \right) = {e \over 4}$$

</details>

---

### Q220. (JEE MAIN 2019 · medium)

The solution of the differential equation, 

$${{dy} \over {dx}}$$ = (x – y)^{2}, when y(1) = 1, is :

A. $$-$$ log_{e} $$\left| {{{1 + x - y} \over {1 - x + y}}} \right|$$ = x + y $$-$$ 2
B. log_{e}  $$\left| {{{2 - x} \over {2 - y}}} \right|$$ = x $$-$$ y
C. log_{e} $$\left| {{{2 - y} \over {2 - x}}} \right|$$ = 2(y $$-$$ 1)
D. $$-$$ log_{e} $$\left| {{{1 - x + y} \over {1 + x - y}}} \right|$$ = 2(x $$-$$ 1)

**Answer:** D

<details><summary>Solution</summary>

x $$-$$ y = t 

$$ \Rightarrow $$ $${{dy} \over {dx}} = 1 - {{dt} \over {dx}}$$

$$ \Rightarrow $$  1 $$-$$ $${{dt} \over {dx}}$$ = t^{2} $$ \Rightarrow $$  $$\int {{{dt} \over {1 - {t^2}}}} $$ = $$\int {1dx} $$

$$ \Rightarrow $$  $${1 \over 2}\ell n\left( {{{1 + t} \over {1 - t}}} \right) = x + \lambda $$

$$ \Rightarrow $$  $${1 \over 2}\ell n\left( {{{1 + x - y} \over {1 - x + y}}} \right) = x + \lambda $$ given y(1) = 1

$$ \Rightarrow $$  $${1 \over 2}\ell n(1) = 1 + \lambda  \Rightarrow \lambda  =  - 1$$

$$ \Rightarrow $$  $$\ell n\left( {{{1 + x - y} \over {1 - x + y}}} \right)$$ = 2(x $$-$$ 1)

$$ \Rightarrow $$  $$ - \ell n\left( {{{1 - x + y} \over {1 + x - y}}} \right)$$ = 2(x $$-$$ 1)

</details>

---

### Q221. (JEE MAIN 2019 · medium)

If y(x) is the solution of the differential equation $${{dy} \over {dx}} + \left( {{{2x + 1} \over x}} \right)y = {e^{ - 2x}},\,\,x > 0,\,$$ where $$y\left( 1 \right) = {1 \over 2}{e^{ - 2}},$$ then

A. y(log_{e}2) = log_{e}4
B. y(x) is decreasing in (0, 1)
C. y(log_{e}2) = $${{{{\log }_e}2} \over 4}$$
D. y(x) is decreasing in $$\left( {{1 \over 2},1} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$${{dy} \over {dx}} + \left( {{{2x + 1} \over x}} \right)y = {e^{ - 2x}}$$

I.F. $$ = {e^{\int {\left( {{{2x + 1} \over x}} \right)dx} }} = {e^{\int {\left( {2 + {1 \over x}} \right)dx} }} = {e^{2x + \ell nx}} = {e^{2x}}.x$$

So,  $$y\left( {x{e^{2x}}} \right) = \int {{e^{ - 2x}}.x{e^{2x}} + C} $$

$$ \Rightarrow xy{e^{2x}} = \int {xdx + C} $$

$$ \Rightarrow 2xy{e^{2x}} = {x^2} + 2C$$

It passes through $$\left( {1,{1 \over 2}{e^{ - 2}}} \right)$$ we get C $$=$$ 0

$$y = {{x{e^{ - 2x}}} \over 2}$$

$$ \Rightarrow {{dy} \over {dx}} = {1 \over 2}{e^{ - 2x}}\left( { - 2x + 1} \right)$$

$$ \Rightarrow f(x)$$ is decreasing in $$\left( {{1 \over 2},1} \right)$$

$$y\left( {{{\log }_e}2} \right) = {{\left( {{{\log }_e}2} \right){e^{ - 2({{\log }_e}2)}}} \over 2}$$

$$ = {1 \over 8}{\log _e}2$$

</details>

---

### Q222. (JEE MAIN 2019 · medium)

Let f be a differentiable function such that f '(x) = 7 - $${3 \over 4}{{f\left( x \right)} \over x},$$ (x > 0) and f(1) $$ \ne $$ 4. Then $$\mathop {\lim }\limits_{x \to 0'} \,$$ xf$$\left( {{1 \over x}} \right)$$ :

A. does not exist
B. exists and equals $${4 \over 7}$$
C. exists and equals 4
D. exists and equals 0

**Answer:** C

<details><summary>Solution</summary>

$$f'(x) = 7 - {3 \over 4}{{f\left( x \right)} \over x}\,\,\,\left( {x > 0} \right)$$

Given f(1) $$ \ne $$ 4    $$\mathop {\lim }\limits_{x \to {0^ + }} \,xf\left( {{1 \over x}} \right)\, = ?$$

$${{dy} \over {dx}} + {3 \over 4}{y \over x} = 7$$  (This is LDE)

IF $$ = {e^{\int {{3 \over {4x}}dx} }} = {e^{{3 \over 4}\ln \left| x \right|}} = {x^{{3 \over 4}}}$$

$$y.{x^{{3 \over 4}}} = \int {7.{x^{{3 \over 4}}}} dx$$

$$y.{x^{{3 \over 4}}} = 7.{{{x^{{7 \over 4}}}} \over {{7 \over 4}}} + C$$

$$f(x) = 4x + C.{x^{ - {3 \over 4}}}$$

$$f\left( {{1 \over 4}} \right) = {4 \over x} + C.{x^{{3 \over 4}}}$$

$$\mathop {\lim }\limits_{x \to {0^ + }} xf\left( {{1 \over x}} \right) = \mathop {\lim }\limits_{x \to {0^ + }} \left( {4 + C.{x^{{7 \over 4}}}} \right) = 4$$

</details>

---

### Q223. (JEE MAIN 2019 · medium)

The curve amongst the family of curves represented by the differential equation, (x^{2} – y^{2})dx + 2xy dy = 0 which passes through (1, 1) is :

A. a circle with centre on the y-axis
B. an ellipse with major axis along the y-axis
C. a circle with centre on the x-axis
D. a hyperbola with transverse axis along the x-axis

**Answer:** C

<details><summary>Solution</summary>

(x^{2} $$-$$ y^{2}) dx + 2xy dy = 0

$${{dy} \over {dx}} = {{{y^2} - {x^2}} \over {2xy}}$$

Put   $$y = vx \Rightarrow {{dy} \over {dx}} = v + x{{dv} \over {dx}}$$

Solving we get, 

$$\int {{{2v} \over {{v^2} + 1}}dv = \int { - {{dx} \over x}} } $$

ln(v^{2} + 1) = $$-$$ ln x + C

(y^{2} + x^{2}) = Cx

1 + 1 = C $$ \Rightarrow $$ C = 2

y^{2} + x^{2} = 2x

</details>

---

### Q224. (JEE MAIN 2019 · medium)

If  $${{dy} \over {dx}} + {3 \over {{{\cos }^2}x}}y = {1 \over {{{\cos }^2}x}},\,\,x \in \left( {{{ - \pi } \over 3},{\pi  \over 3}} \right)$$  and  $$y\left( {{\pi  \over 4}} \right) = {4 \over 3},$$  then  $$y\left( { - {\pi  \over 4}} \right)$$   equals -

A. $${1 \over 3} + {e^6}$$
B. $${1 \over 3}$$
C. $${1 \over 3}$$ + e^{3}
D. $$-$$ $${4 \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} + 3{\sec ^2}x.y = {\sec ^2}x$$

I.F. = $${e^{3\int {{{\sec }^2}xdx} }} = {e^{3\tan x}}$$

or   $$y.e{}^{3\tan x} = \int {{{\sec }^2}x.{e^{3\tan x}}} $$

or   $$y.{e^{3\tan x}} = {1 \over 3}{e^{3\tan x}} + C$$

Given

$$y\left( {{\pi  \over 4}} \right) = {4 \over 3}$$

$$ \therefore $$   $${4 \over 3}.{e^3} = {1 \over 3}{e^3} + C$$

$$ \therefore $$   C = e^{3}

</details>

---

### Q225. (JEE MAIN 2019 · medium)

Let f : [0,1] $$ \to $$ **R** be such that f(xy) = f(x).f(y),  for all x, y $$ \in $$ [0, 1], and f(0) $$ \ne $$ 0. If y = y(x) satiesfies the differential equation, $${{dy} \over {dx}}$$ = f(x) with y(0) = 1, then y$$\left( {{1 \over 4}} \right)$$ + y$$\left( {{3 \over 4}} \right)$$ is equal to :

A. 3
B. 4
C. 2
D. 5

**Answer:** A

<details><summary>Solution</summary>

If f(xy) = f(x) f(y) $$\forall $$ x, y $$ \in $$ R and f(0) $$ \ne $$ 0

put x = y = 0

$$ \Rightarrow $$  f(0) = [f(0)]^{2}

$$ \Rightarrow $$  f(0) = 1

put y = 0 $$ \Rightarrow $$ f(0) = f(x) f(0)

$$ \Rightarrow $$ f(x) = 1

given that $${{dy} \over {dx}}$$ = f(x)

$$ \therefore $$  $${{dy} \over {dx}}$$ = 1 $$ \Rightarrow $$ y = x + k

given that y(0) = 1

$$ \therefore $$  k = 1

hence y = x + 1

y$$\left( {{1 \over 4}} \right)$$ + y$$\left( {{3 \over 4}} \right)$$ = $$\left( {{1 \over 4} + 1} \right)$$ + $$\left( {{3 \over 4} + 1} \right)$$ = 3

</details>

---

### Q226. (JEE MAIN 2019 · medium)

If y = y(x) is the solution of the differential equation, 

x$$dy \over dx$$ + 2y = x^{2}, satisfying y(1) = 1, then y($$1\over2$$) is equal
to :

A. $$  {{7} \over {64}}$$
B. $$ {{49} \over {16}}$$
C. $$ {{1} \over {4}}$$
D. $$  {{13} \over {16}}$$

**Answer:** B

<details><summary>Solution</summary>

Given, 

$$x{{dy} \over {dx}} + 2y = {x^2}$$

$$ \Rightarrow $$  $${{dy} \over {dx}} + \left( {{2 \over x}} \right)y = x$$

This is a linear differential equation.

$$ \therefore $$  I.F $$ = {e^{\int {{2 \over x}dx} }}$$

$$ = {e^{2\ln x}}$$

$$ = {x^2}$$

$$ \therefore $$  Solution is, 

$$y \cdot {x^2} = \int {x \cdot {x^2}dx} $$

$$ \Rightarrow $$  $$y{x^2} = {{{x^4}} \over 4} + C$$

given  $$y\left( 1 \right) = 1$$

$$ \therefore $$  $$1.1 = {4 \over 4} + C$$

$$ \Rightarrow $$  $$C = {3 \over 4}$$

$$ \therefore $$  Equation is 

$$y{x^2} = {{{x^4}} \over 4} + {3 \over 4}$$

$$ \therefore $$  $$y\left( {{1 \over 2}} \right)$$   means   $$x = {1 \over 2}$$

$$ \therefore $$  $$y \cdot {\left( {{1 \over 2}} \right)^2} = {1 \over 4} \times {\left( {{1 \over 2}} \right)^4} + {3 \over 4}$$

$$ \Rightarrow $$  $${y \over 4} = {1 \over {64}} + {3 \over 4}$$

$$ \Rightarrow $$   $${y \over 4} = {{1 + 48} \over {64}}$$

$$ \Rightarrow $$  y = $${{49} \over {16}}$$

</details>

---

### Q227. (JEE ADVANCED 2019 · hard)

Let $$\Gamma $$ denote a curve y = y(x) which is in the first quadrant and let the point (1, 0) lie on it. Let the tangent to I` at a point P intersect the y-axis at Y_{P}. If PY_{P} has length 1 for each point P on I`, then which of the following options is/are correct?

A. $$xy' + \sqrt {1 - {x^2}}  = 0$$
B. $$xy' - \sqrt {1 - {x^2}}  = 0$$
C. $$y = {\log _e}\left( {{{1 + \sqrt {1 - {x^2}} } \over x}} \right) - \sqrt {1 - {x^2}} $$
D. $$y =  - {\log _e}\left( {{{1 + \sqrt {1 - {x^2}} } \over x}} \right) + \sqrt {1 - {x^2}} $$

**Answer:** A

<details><summary>Solution</summary>

Let a point P(h, k) on the curve y = y(x), so equation of tangent to the curve at point P is

$$y - k = {\left( {{{dy} \over {dx}}} \right)_{h,k}}(x - h)$$ ....(i)

Now, the tangent (i) intersect the Y-axis at Y_{p}, so coordinates Y_{p} is $$\left( {0,k - h{{dy} \over {dx}}} \right)$$,

where $${{{dy} \over {dx}}}$$ = $${\left( {{{dy} \over {dx}}} \right)}$$_{(h,k)}

So, PY_{p} = 1 (given)

$$ \Rightarrow \sqrt {{h^2} + {h^2}{{\left( {{{dy} \over {dx}}} \right)}^2}}  = 1$$

$$ \Rightarrow {{dy} \over {dx}} =  \pm {{\sqrt {1 - {x^2}} } \over x}$$

[on replacing h by x]

$$ \Rightarrow dy =  \pm {{\sqrt {1 - {x^2}} } \over x}dx$$

On puting x = sin$$\theta $$, dx = cos$$\theta $$d$$\theta $$, we get

$$dy =  \pm {{\sqrt {1 - {{\sin }^2}\theta } } \over {\sin \theta }}\cos \theta d\theta $$

$$ =  \pm {{{{\cos }^2}\theta } \over {\sin \theta }}d\theta $$

$$ =  \pm (\cos ec\theta  - \sin \theta )d\theta $$

$$ \Rightarrow y =  \pm [1n(\cos ec\theta  - \cot \theta ) + \cos \theta ] + C$$

$$ \Rightarrow y =  \pm \left[ {1n\left( {{{1 - \cos \theta } \over {\sin \theta }}} \right) + \cos \theta } \right] + C$$

$$ \Rightarrow y =  \pm \left[ {1n\left( {{{1 - \sqrt {1 - {{\sin }^2}\theta } } \over {\sin \theta }}} \right) + \sqrt {1 - {{\sin }^2}\theta } } \right] + C$$

$$ \Rightarrow y =  \pm \left[ {1n\left( {{{1 - \sqrt {1 - {x^2}} } \over x}} \right) + \sqrt {1 - {x^2}} } \right] + C$$

[$$ \because $$ x = sin$$\theta $$]

$$ =  \pm \left[ { - 1n{{1 + \sqrt {1 - {x^2}} } \over x} + \sqrt {1 - {x^2}} } \right] + C$$

[on rationalization]

$$ \because $$ The curve is in the first quadrant so y must be positive, so

$$y = 1n\left( {{{1 + \sqrt {1 - {x^2}} } \over x}} \right) - \sqrt {1 - {x^2}}  + C$$

As curve passes through (1, 0), so

$$0 = 0 - 0 + c \Rightarrow c = 0$$, so required curve is

$$y = 1n\left( {{{1 + \sqrt {1 - {x^2}} } \over x}} \right) - \sqrt {1 - {x^2}} $$

and required differential eaquation is

$${{dy} \over {dx}} =  - {{\sqrt {1 - {x^2}} } \over x}$$

$$ \Rightarrow xy' + \sqrt {1 - {x^2}}  = 0$$

Hence, options (a) and (c) are correct.

</details>

---

### Q228. (JEE MAIN 2018 · easy)

The differential equation representing the family of ellipse having foci eith on the x-axis or on the $$y$$-axis, center at the origin and passing through the point (0, 3) is :

A. xy y'' + x (y')^{2} $$-$$ y y' = 0
B. x + y y'' = 0
C. xy y'+ y^{2} $$-$$ 9 = 0
D. xy y' $$-$$ y^{2} + 9 = 0

**Answer:** D

<details><summary>Solution</summary>

Equation of ellipse,

$${{{x^2}} \over {{a^2}}} + {{{y^2}} \over {{b^2}}} = 1$$

As ellipse passes through (0, 3)

$$\therefore\,\,\,$$ $${{{0^2}} \over {{a^2}}} + {{{3^2}} \over {{b^2}}} = 1$$

$$ \Rightarrow $$    b^{2} = 9

$$\therefore\,\,\,$$ Equation of ellipse becomes, 

$${{{x^2}} \over {{a^2}}} + {{{y^2}} \over 9} = 1$$

Differentiating w.r.t    x,  we get,

$${{2x} \over {a{}^2}}$$ + $${{2y} \over 9}$$ . $${{dy} \over {dx}} = 0$$ 

$$ \Rightarrow $$    $${x \over {{a^2}}}$$ = $$-$$ $${y \over 9}.{{dy} \over {da}}$$

$$ \Rightarrow $$    $${x \over {{a^2}}} =  - {y \over 9}.y'......$$ (1)

We got earlier,

$${{{x^2}} \over {{a^2}}} + {{{y^2}} \over 9}$$ = 1

$$ \Rightarrow $$   $${x \over {{a^2}}}.x + {{{y^2}} \over 9} = 1$$

putting value of equation (1) here, 

$$  {-{y\,y'} \over 9}.x + {{{y^2}} \over 9} = 1$$

$$ \Rightarrow $$    $$-$$ xyy' + y^{2} = 9

$$ \Rightarrow $$   xyy' $$-$$ y^{2} + 9 = 0

</details>

---

### Q229. (JEE MAIN 2018 · medium)

Let y = y(x) be the solution of the differential equation

$$\sin x{{dy} \over {dx}} + y\cos x = 4x$$, $$x \in \left( {0,\pi } \right)$$.

If $$y\left( {{\pi  \over 2}} \right) = 0$$, then $$y\left( {{\pi  \over 6}} \right)$$ is equal to :

A. $$ - {4 \over 9}{\pi ^2}$$
B. $${4 \over {9\sqrt 3 }}{\pi ^2}$$
C. $$ - {8 \over {9\sqrt 3 }}{\pi ^2}$$
D. $$ - {8 \over 9}{\pi ^2}$$

**Answer:** D

<details><summary>Solution</summary>

Given, 

 sin x $${{dy} \over {dx}} + y\cos y = 4x$$

$$ \Rightarrow \,\,\,\,{{dy} \over {dx}}\,$$ +  y cot x = 4x cosec x

This is a linear differential equation of form, 

 $${{dy} \over {dx}}\,$$ + py = Q

Where p = cot x and Q = 4x cosec x

So, Integrating factor (I. F)

 = $${e^{\int {pdx} }}$$ 

= $${e^{\int {\cot dx} }}$$ 

= $${e^{\ln \left| {\sin \,x} \right|}}$$ 

= sin x as $$x \in \left( {0,\pi } \right)$$

Solution of the differential equation is 

y sin x = $$\int {} $$ 4x cosecx sinx dx + c

$$ \Rightarrow \,\,\,\,$$ y sinx = $$\int {4x\,dx\, + c} $$

$$ \Rightarrow \,\,\,\,$$ y sinx = 4.$${{{x^2}} \over 2} + c$$ 

$$ \Rightarrow \,\,\,\,$$ y sinx = 2x^{2} + c . . . . . (1)

Given that,  $$y\left( {{\pi  \over 2}} \right) = 0$$ 

$$\therefore\,\,\,$$  x = $$y\left( {{\pi  \over 2}} \right) = 0$$ and y = 0

Put this x = $${\pi  \over 2}$$  and y = 0 at equation (1)

0.1 = 2. $$\left( {{\pi  \over 2}} \right)$$^{2} + c

$$ \Rightarrow \,\,\,$$ c =$$ - {{{\pi ^2}} \over 2}$$ 

So, differential equation is 

y sin x = 2x^{2} $$-$$ $${{{\pi ^2}} \over 2}\,\,.....(2)$$ 

Now we have to find y $$\left( {{\pi  \over 6}} \right).$$ 

So, put x = $${{\pi  \over 6}}$$  at equation (2) 

y . sin $${{\pi  \over 6}}$$ = 2 $${\left( {{\pi  \over 6}} \right)^2} - {{{\pi ^2}} \over 2}$$ 

$$ \Rightarrow \,\,\,\,\,\,\,y.{1 \over 2}$$ = 2. $${{{\pi ^2}} \over {36}} - {{{\pi ^2}} \over 2}$$

$$ \Rightarrow \,\,\,\,\,{y \over 2} = {{{\pi ^2}} \over {18}} - {{{\pi ^2}} \over 2}$$ 

$$ \Rightarrow \,\,\,\,{y \over 2} = {{{\pi ^2} - 9{\pi ^2}} \over {18}}$$ 

$$ \Rightarrow \,\,\,\,\,y =  - {{8{\pi ^2}} \over 9}$$

</details>

---

### Q230. (JEE MAIN 2018 · medium)

The curve satifying the differeial equation, (x^{2} $$-$$ y^{2}) dx + 2xydy = 0 and passing through the point (1, 1) is :

A. a circle of radius one.
B. a hyperbola.
C. an ellipse.
D. a circle of radius two.

**Answer:** A

<details><summary>Solution</summary>

(x^{2} $$-$$ y^{2}) dx + 2xydy = 0

$$ \Rightarrow $$ $${{dy} \over {dx}}$$ = $${{{y^2} - {x^2}} \over {2xy}}$$

Let y = vx

$${{dy} \over {dx}}$$ = v + x $${{dv} \over {dx}}$$

$$ \Rightarrow $$  v + x$${{dv} \over {dx}}$$ = $${{{v^2}{x^2} - {x^2}} \over {2v{x^2}}}$$ $$ \Rightarrow $$ v + x$${{dv} \over {dx}}$$ = $${{{v^2} - 1} \over {2v}}$$

$$ \Rightarrow $$  x$${{dv} \over {dx}}$$ = $${{ - {v^2} - 1} \over {2v}}$$

$$ \Rightarrow $$  $${{2vdv} \over {{v^2} + 1}}$$ = $$-$$ $${{dx} \over x}$$

After intergrating, we get 

$$\ln \left| {{v^2} + 1} \right|$$ = $$-$$ ln$$\left| x \right|$$ + lnc

$${{y{}^2} \over {{x^2}}}$$ + 1 = $${c \over x}$$

As curve passes through the point (1, 1), so 1 + 1 = c

$$ \Rightarrow $$  c = 2

x^{2} + y^{2} $$-$$ 2x = 0, which is a circle of radius one.

</details>

---

### Q231. (JEE MAIN 2018 · medium)

Let y = y(x) be the solution of the differential equation $${{dy} \over {dx}} + 2y = f\left( x \right),$$ 

where $$f\left( x \right) = \left\{ {\matrix{
   {1,} & {x \in \left[ {0,1} \right]}  \cr 
   {0,} & {otherwise}  \cr 

 } } \right.$$

If y(0) = 0, then $$y\left( {{3 \over 2}} \right)$$ is :

A. $${{{e^2} + 1} \over {2{e^4}}}$$
B. $${1 \over {2e}}$$
C. $${{{e^2} - 1} \over {{e^3}}}$$
D. $${{{e^2} - 1} \over {2{e^3}}}$$

**Answer:** D

<details><summary>Solution</summary>

When x $$ \in $$ [0, 1], then $${{dy} \over {dx}}$$ + 2y = 1 

$$ \Rightarrow $$ y =  $${1 \over 2}$$ + C_{1}e^{$$-$$2x}

$$ \because $$ y(0) = 0 $$ \Rightarrow $$ y(x) = $${1 \over 2}$$ $$-$$ $${1 \over 2}$$e^{$$-$$2x}

Here, y(1) = $${1 \over 2}$$ $$-$$ $${1 \over 2}$$ e^{$$-$$2} = $${{{e^2} - 1} \over {2{e^2}}}$$

When $$x \notin \left[ {0,1} \right]$$, then $${{dy} \over {dx}}$$ + 2y = 0 $$ \Rightarrow $$  y = c_{2} e^{$$-$$2x}

$$ \because $$  y(1) = $${{{e^2} - 1} \over 2}$$ $$ \Rightarrow $$  $${{{e^2} - 1} \over 2}$$ = c^{2}e^{$$-$$2} $$ \Rightarrow $$ C_{2} = $${{{e^2} - 1} \over 2}$$

$$ \therefore $$  y(x) $$\left( {{{{e^2} - 1} \over 2}} \right){e^{ - 2x}} \Rightarrow y\left( {{3 \over 2}} \right)$$ = $${{{e^2} - 1} \over {2{e^3}}}$$

</details>

---

### Q232. (JEE ADVANCED 2018 · medium)

Let f : R $$ \to $$ R be a differentiable function with f(0) = 0. If y = f(x) satisfies the differential equation $${{dy} \over {dx}} = (2 + 5y)(5y - 2)$$, then the value of $$\mathop {\lim }\limits_{n \to  - \infty } f(x)$$ is ...........


**Answer:** 0.4

<details><summary>Solution</summary>

We have,

$${{dy} \over {dx}} = (2 + 5y)(5y - 2)$$

$$ \Rightarrow {{dy} \over {25{y^2} - 4}} = dx$$

$$ \Rightarrow {1 \over {25}}\left( {{{dy} \over {{y^2} - {4 \over {25}}}}} \right) = dx$$

On integrating both sides, we get

$${1 \over {25}}\int {{{dy} \over {{y^2} - {{\left( {{2 \over 5}} \right)}^2}}} = \int {dx} } $$

$$ \Rightarrow {1 \over {25}} \times {1 \over {2 \times 2/5}}\log \left| {{{y - 2/5} \over {y + 2/5}}} \right| = x + C$$

$$ \Rightarrow \log \left| {{{5y - 2} \over {5y + 2}}} \right| = 20(x + C)$$

$$ \Rightarrow \left| {{{5y - 2} \over {5y + 2}}} \right| = A{e^{20x}}$$ [$$ \because $$ e^{20C} = A]

when x = 0 $$ \Rightarrow $$ y = 0, then A = 1

$$ \therefore $$ $$\left| {{{5y - 2} \over {5y + 2}}} \right| = {e^{20x}}$$

$$\mathop {\lim }\limits_{x \to  - \infty } \left| {{{5f(x) - 2} \over {5f(x) + 2}}} \right| = \mathop {\lim }\limits_{x \to  - \infty } {e^{20x}}$$

$$ \Rightarrow \mathop {\lim }\limits_{n \to  - \infty } \left| {{{5f(x) - 2} \over {5f(x) + 2}}} \right| = 0$$

$$ \Rightarrow \mathop {\lim }\limits_{n \to  - \infty } 5f(x) - 2 = 0$$

$$ \Rightarrow \mathop {\lim }\limits_{n \to  - \infty } f(x) = {2 \over 5} = 0.4$$

</details>

---

### Q233. (JEE MAIN 2017 · medium)

If 2x = y$${^{{1 \over 5}}}$$ + y$${^{ - {1 \over 5}}}$$ and 

(x^{2} $$-$$ 1) $${{{d^2}y} \over {d{x^2}}}$$ + $$\lambda $$x $${{dy} \over {dx}}$$ + ky = 0, 

then $$\lambda $$ + k is equal to :

A. $$-$$ 23
B. $$-$$ 24
C. 26
D. $$-$$ 26

**Answer:** B

<details><summary>Solution</summary>

It is given that

$$2x = {y^{1/5}} + {y^{ - 1/5}}$$

$$ \Rightarrow 2x = {y^{1/5}} + 1/{y^{1/5}}$$

Therefore, $$2x = a + {1 \over a} \Rightarrow {a^2} - 2ax + 1 = 0$$

$$a = {{2x \pm \sqrt {4{x^2} - 4} } \over 2}$$

$$ \Rightarrow a = {{2x \pm 2\sqrt {{x^2} - 1} } \over 2}$$

$$ \Rightarrow a = x \pm \sqrt {{x^2} - 1} $$

$$ \Rightarrow {y^{1/5}} = x \pm \sqrt {{x^2} - 1} $$

$$ \Rightarrow y = {(x \pm \sqrt {{x^2} - 1} )^5}$$

Therefore,

$${{dy} \over {dx}} = 5{(x \pm \sqrt {{x^2} - 1} )^4}\left( {1 \pm {{2x} \over {2\sqrt {{x^2} - 1} }}} \right)$$

$$ = 5{(x + \sqrt {{x^2} - 1} )^4}\left( {{{\sqrt {{x^2} - 1}  \pm x} \over {\sqrt {{x^2} - 1} }}} \right)$$

$$ \Rightarrow {{dy} \over {dx}} = {{ - 5y} \over {\sqrt {{x^2} - 1} }}$$ ...... (1)

$$ \Rightarrow {{{d^2}y} \over {d{x^2}}} = {{\left[ {\sqrt {{x^2} - 1} \left( { - 5{{dy} \over {dx}}} \right) - 5( - 5y){1 \over 2}{{2x} \over {\sqrt {{x^2} - 1} }}} \right]} \over {({x^2} - 1)}}$$

Therefore, $$({x^2} - 1){{{d^2}y} \over {d{x^2}}} =  - 5\sqrt {{x^2} - 1} {{dy} \over {dx}} + 5y{x \over {\sqrt {{x^2} - 1} }}$$

$$ \Rightarrow ({x^2} - 1){{{d^2}y} \over {d{x^2}}} = 25y - x{{dy} \over {dx}}$$

$$ \Rightarrow ({x^2} - 1){{{d^2}y} \over {d{x^2}}} + 1x{{dy} \over {dx}} - 25y = 0$$

Therefore, $$\lambda$$ = 1, k = $$-$$25; hence,

$$\lambda  + k =  - 24$$

</details>

---

### Q234. (JEE MAIN 2017 · medium)

The curve satisfying the differential equation,  ydx $$-$$(x + 3y^{2})dy = 0 and passing through the point (1, 1), also passes through the point :

A. $$\left( {{1 \over 4}, - {1 \over 2}} \right)$$
B. $$\left( { - {1 \over 3},{1 \over 3}} \right)$$
C. $$\left( {{1 \over 3}, - {1 \over 3}} \right)$$
D. $$\left( {{1 \over 4},  {1 \over 2}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Given, 

y dx = $$\left( {x + 3{y^2}} \right)dy$$

$$ \Rightarrow $$$$\,\,\,$$ y $${{dx} \over {dy}}$$ = x + 3y^{2}

$$ \Rightarrow $$$$\,\,\,$$ $${{dx} \over {dy}}$$ $$-$$ $${x \over y} = 3y$$

If   =    $${e^{ - \int {{1 \over y}dy} }}$$ = $${e^{ - \ln y}}$$ = $${1 \over y}$$

$$\therefore\,\,\,$$ Soluation is , 

x . $${1 \over y}$$ = $$\int {3y.{1 \over y}dy} $$

$$ \Rightarrow $$$$\,\,\,$$ $${x \over y}$$ = 3y + c

This curve passing through (1, 1)

$$\therefore\,\,\,$$ 1 = 3 + c

$$ \Rightarrow $$$$\,\,\,$$ c = $$-$$ 2

$$\therefore\,\,\,$$ Curve is,  x = 3y^{2} $$-$$ 2y

Now put every point in this equation,  and see which point satisfy this equation. 

Following this method you can see ($$-$$ $${1 \over 3}$$,  $${1 \over 3}$$) point satisfy this equation.

</details>

---

### Q235. (JEE MAIN 2017 · easy)

If $$\left( {2 + \sin x} \right){{dy} \over {dx}} + \left( {y + 1} \right)\cos x = 0$$ and y(0) = 1,

then $$y\left( {{\pi  \over 2}} \right)$$ is equal to :

A. $$ - {2 \over 3}$$
B. $$ - {1 \over 3}$$
C. $${4 \over 3}$$
D. $${1 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

$$\left( {2 + \sin x} \right){{dy} \over {dx}} + \left( {y + 1} \right)\cos x = 0$$

$$ \Rightarrow $$ $${d \over {dx}}\left( {2 + \sin x} \right)\left( {y + 1} \right) = 0$$

On integrating, we get

(2 + sin x) (y + 1) = C

At x = 0, y = 1 we have

(2 + sin 0) (1 + 1) = C

$$ \Rightarrow $$ C = 4

$$ \Rightarrow $$ $$\left( {y + 1} \right) = {4 \over {2 + \sin x}}$$

$$ \Rightarrow $$ y = $${4 \over {2 + \sin x}} - 1$$

Now $$y\left( {{\pi  \over 2}} \right) = {4 \over {2 + \sin {\pi  \over 2}}} - 1$$

= $${4 \over 3} - 1$$ = $${1 \over 3}$$

</details>

---

### Q236. (JEE ADVANCED 2017 · medium)

If y = y(x) satisfies the differential equation

$${8\sqrt x \left( {\sqrt {9 + \sqrt x } } \right)dy = {{\left( {\sqrt {4 + \sqrt {9 + \sqrt x } } } \right)}^{ - 1}}}$$

dx, x > 0 and y(0) = $$\sqrt 7 $$, then y(256) =

A. 16
B. 3
C. 9
D. 80

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {1 \over {8\sqrt x  + \sqrt {9 + \sqrt x } \sqrt {4 + \sqrt {9 + \sqrt x } } }}$$

$$ \Rightarrow y = \sqrt {4 + \sqrt { + \sqrt x } }  + c$$

Now, $$y(0) = \sqrt 7  + c$$

$$ \Rightarrow c = 0$$

$$y(256) = \sqrt {4 + \sqrt {9 + \sqrt {16} } }  = \sqrt {4 + 5}  = 3$$

</details>

---

### Q237. (JEE ADVANCED 2017 · medium)

If $$g(x) = \int_{\sin x}^{\sin (2x)} {{{\sin }^{ - 1}}} (t)\,dt$$, then

A. $$g'\left( { - {\pi  \over 2}} \right) = 0$$
B. $$g'\left( { - {\pi  \over 2}} \right) =  - 2\pi $$
C. $$g'\left( {{\pi  \over 2}} \right) = 2\pi $$
D. $$g'\left( {{\pi  \over 2}} \right) = 0$$

**Answer:** A

<details><summary>Solution</summary>

$$g(x) = \int_{\sin x}^{\sin (2x)} {{{\sin }^{ - 1}}} (t)\,dt$$

g'(x) = 2cos 2x sin^{$$-$$1}(sin2 x) $$-$$ cos x sin^{$$-$$1}(sin x)

$$g'\left( {{\pi  \over 2}} \right) =  - 2{\sin ^{ - 1}}(0) = 0$$

$$g'\left( { - {\pi  \over 2}} \right) =  - 2{\sin ^{ - 1}}(0) = 0$$

No option is matching.

</details>

---

### Q238. (JEE MAIN 2016 · medium)

The solution of the differential equation

$${{dy} \over {dx}}\, + \,{y \over 2}\,\sec x = {{\tan x} \over {2y}},\,\,$$  

where 0 $$ \le $$ x < $${\pi  \over 2}$$, and y (0) = 1, is given  by :

A. y = 1 $$-$$ $${x \over {\sec x + \tan x}}$$
B. y^{2} = 1 + $${x \over {\sec x + \tan x}}$$
C. y^{2} = 1 $$-$$ $${x \over {\sec x + \tan x}}$$
D. y = 1 + $${x \over {\sec x + \tan x}}$$

**Answer:** C

<details><summary>Solution</summary>

Given, 

$${{dy} \over {dx}} + {y \over 2}\sec x = {{\tan x} \over {2y}}$$

$$ \Rightarrow $$   $$2y{{dy} \over {dx}} + {y^2}\sec x = \tan x$$

Now, let

y^{2} $$=$$ t

$$ \Rightarrow $$   2y$${{dy} \over {dx}} = {{dt} \over {dx}}$$

$$ \therefore $$    New equation,

$${{dt} \over {dx}} + t\sec x = \tan x$$

$$ \therefore $$   I.F $$=$$  $${e^{\int {\sec xdx} }}$$

$$=$$   $${e^{\ln \left( {\sec x + \tan x} \right)}}$$

$$=$$   sec x + tan x

$$ \therefore $$   Solution is,

t(sec x + tan x) $$=$$ $$\int {\tan x} $$ (sec x + tan x) dx

$$ \Rightarrow $$   t(sec x + tan x) $$=$$ sec x + tan x $$-$$ x + c

$$ \Rightarrow $$    t $$=$$ 1 $$-$$ $${x \over {\sec x + \tan x}} + c$$

$$ \Rightarrow $$   y^{2} $$=$$ 1 $$-$$ $${x \over {\sec x + \tan x}} + c$$

Given,

y(0) $$=$$ 1

$$ \therefore $$   1 $$=$$ 1 $$-$$ 0 + c

$$ \Rightarrow $$   c $$=$$ 0

$$ \therefore $$   y^{2} $$=$$ 1 $$-$$ $${x \over {\sec x + \tan x}}$$

</details>

---

### Q239. (JEE MAIN 2016 · medium)

If    f(x) is a differentiable function in the interval (0, $$\infty $$) such that f (1) = 1 and  

$$\mathop {\lim }\limits_{t \to x} $$   $${{{t^2}f\left( x \right) - {x^2}f\left( t \right)} \over {t - x}} = 1,$$ for each x > 0, then $$f\left( {{\raise0.5ex\hbox{$\scriptstyle 3$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 2$}}} \right)$$ equal to :

A. $${{13} \over 6}$$
B. $${{23} \over 18}$$
C. $${{25} \over 9}$$
D. $${{31} \over 18}$$

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{t \to x} {{{t^2}f\left( x \right) - {x^2}f\left( t \right)} \over {t - x}} = 1$$

It is in $${0 \over 0}$$ form

So, applying L' Hospital rule,

$$\mathop {\lim }\limits_{t \to x} {{2tf\left( x \right) - {x^2}f'\left( x \right)} \over 1} = 1$$

$$ \Rightarrow $$   2xf(x) $$-$$ x^{2}f '(x) = 1

$$ \Rightarrow $$   f '(x) $$-$$ $${2 \over x}$$f(x) $$=$$ $${1 \over {{x^2}}}$$

$$ \therefore $$   I.F =  $${e^{\int {{{ - 2} \over x}dx} }} = {e^{ - 2\log x}} = {1 \over {{x^2}}}$$

$$ \therefore $$   Solution of equation,

f(x)$${1 \over {{x^2}}}$$ = $$\int {{1 \over x}\left( { - {1 \over {{x^2}}}} \right)} \,dx$$

$$ \Rightarrow $$   $${{f(x)} \over {{x^2}}} = {1 \over {3{x^3}}} + C$$

Given that,

f(1) = 1

$$ \therefore $$   $${1 \over 1}$$ = $${1 \over 3}$$ + C

$$ \Rightarrow $$   C $$=$$ $${2 \over 3}$$

$$ \therefore $$   f(x) $$=$$  $${2 \over 3}$$ x^{2} + $${1 \over {3x}}$$

$$ \therefore $$   f$$\left( {{3 \over 2}} \right) = {2 \over 3} \times {\left( {{3 \over 2}} \right)^2} + {1 \over 3} \times {2 \over 3} = {{31} \over {18}}$$

</details>

---

### Q240. (JEE MAIN 2016 · medium)

If a curve $$y=f(x)$$ passes through the point $$(1,-1)$$ and satisfies the differential equation, $$y(1+xy) dx=x$$ $$dy$$,  then $$f\left( { - {1 \over 2}} \right)$$ is equal to :

A. $${2 \over 5}$$
B. $${4 \over 5}$$
C. $$-{2 \over 5}$$
D. $$-{4 \over 5}$$

**Answer:** B

<details><summary>Solution</summary>

$$y\left( {1 + xy} \right)dx = xdy$$

$${{xdy - ydx} \over {{y^2}}} = xdx \Rightarrow \int { - d\left( {{x \over y}} \right) = \int {xdx} } $$ 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$ - {x \over y} = {{{x^2}} \over 2} + C\,\,$$ 

as $$\,\,\,y\left( 1 \right) =  - 1 \Rightarrow C = {1 \over 2}$$

Hence, $$y = {{ - 2x} \over {{x^2} + 1}} \Rightarrow f\left( {{{ - 1} \over 2}} \right) = {4 \over 5}$$

</details>

---

### Q241. (JEE ADVANCED 2016 · hard)

A solution curve of the differential equation 

$$\left( {{x^2} + xy + 4x + 2y + 4} \right){{dy} \over {dx}} - {y^2} = 0,$$ $$x>0,$$ passes through the 

point $$(1,3)$$. Then the solution curve

A. intersects $$y=x+2$$ exactly at one point
B. intersects $$y=x+2$$ exactly at two points
C. intersects $$y = {\left( {x + 2} \right)^2}$$
D. does NOT intersect $$\,y = {\left( {x + 3} \right)^2}$$

**Answer:** A

<details><summary>Solution</summary>

**Options (A) and (B)**: The given differential equation is

$$
\left[x^2+4 x+4+y(x+2)\right] \frac{d y}{d x}-y^2=0 \quad(x>0)
$$

which is further simplified as follows:

$$
\left[(x+2)^2+y(x+2)\right] \frac{d y}{d x}-y^2=0
$$

Substituting $x+2=t$, we get

$$
\frac{d x}{d y}=\frac{d t}{d y}
$$

Now,

$$
(x+2)^2+y(x+2)-y^2 \frac{d x}{d y}=0
$$

That is,

$$
\begin{aligned}
&t^2+y t-y^2 \frac{d t}{d y}  =0 \\\\
&y^2 \frac{d t}{d y}-y t-t^2 =0 \\\\
&\frac{1}{t^2} \frac{d t}{d y}-\frac{1}{y t} =\frac{1}{y^2}
\end{aligned}
$$

Let $\frac{1}{t}=z$; therefore,

$$
\frac{d t}{d y}\left(-\frac{1}{t^2}\right)=\frac{d z}{d y}
$$

Now, 

$\begin{aligned} \frac{-d z}{d y}-\frac{z}{y} & =\frac{1}{y^2} \Rightarrow \frac{d z}{d y}+\frac{z}{y}=\frac{-1}{y^2} \\\\ \Rightarrow d(z y) & =\int-\frac{1}{y} d y \\\\ \Rightarrow z y & =-\ln |y|+\ln c \\\\ \Rightarrow \frac{y}{t} & =-\ln |y|+\ln c\end{aligned}$

$$
\Rightarrow \frac{y}{(x+2)}=-\ln |y|+\ln c ~~~~~...(1)
$$

which passes through the point $(1,3)$. Therefore, from Eq. (1), we get

$$
\begin{aligned}
 &\frac{z}{3} =-\ln 3+c \Rightarrow c=\ln 3 e \\\\
 &\frac{y}{x+2} =-\ln |y|+\ln 3 e=\ln \left(\frac{3 e}{|y|}\right) \\\\
 &\frac{3 e}{|y|} =e^{y /(x+2)} \\\\
 &3 e =|y| e^{y /(x+2)}
\end{aligned}
$$

Substituting $y=(x+2)$, we get $3 e=|x+2| e^1$

$$
|x+2|=3 \Rightarrow x+2=-3,3 \Rightarrow x=-5,1
$$

Therefore, $x=1$ (since $x \neq-5)$.

![](https://app-content.cdn.examgoal.net/image/1li7g4cgv/fb8c8272-38a3-48ac-afd4-50099912575f/0a423af0-fd5a-11ed-9057-a7f9a0e389da/file-1li7g4cgw.png)

That is, the solution curve intersects $y=(x+2)$ exactly at one point and not at two points. Therefore, option (A) is correct and option (B) is incorrect.

**Option (C)**: We have

$$
\frac{3 e}{\left|(x+2)^2\right|}=e^{(x+2)}
$$

which meets at two points for $x<0$ and for $x>0$, there is no intersection point.

Hence, option $(\mathrm{C})$ is incorrect.

**Option (D)**: We have

$$
\frac{3 e}{(x+3)^2}=e^{\frac{(x+3)^2}{(x+2)}}=e^{\frac{(x+2)^2+1+2(x+2)}{(x+2)}}=e^{2+\frac{1}{(x+2)}+(x+2)}
$$

Therefore, there is no intersection point for $x>0$. Hence option (D) is correct.

</details>

---

### Q242. (JEE ADVANCED 2016 · medium)

Let $$f:(0,\infty ) \to R$$ be a differentiable function such that $$f'(x) = 2 - {{f(x)} \over x}$$ for all $$x \in (0,\infty )$$ and $$f(1) \ne 1$$. Then

A. $$\mathop {\lim }\limits_{x \to {0^ + }} f'\left( {{1 \over x}} \right) = 1$$
B. $$\mathop {\lim }\limits_{x \to {0^ + }} xf\left( {{1 \over x}} \right) = 2$$
C. $$\mathop {\lim }\limits_{x \to {0^ + }} {x^2}f'(x) = 0$$
D. $$\left| {f(x)} \right| \le 2$$ for all $$x \in (0,2)$$

**Answer:** A

<details><summary>Solution</summary>

$$f'(x) = 2 - {{f(x)} \over x}$$

$$ \Rightarrow f'(x) = {1 \over x}f(x) = 2$$ is linear differential equation.

Hence, $$I.F. = {e^{\int {{1 \over x}dx} }} = {e^{\ln x}} = x$$

Thus the solution is given by

$$x\,.\,f(x) = \int {2x\,dx + \lambda } $$

i.e., $$xf(x) = {x^2} + \lambda $$

As f(1) $$\ne$$ 1, we have $$\lambda$$ $$\ne$$ 0

$$\therefore$$ $$f(x) = x + {\lambda  \over x}$$, $$\lambda$$ $$\ne$$ 0

Thus, $$f'(x) = 1 - {\lambda  \over {{x^2}}}$$, $$\lambda$$ $$\ne$$ 0

Now, $$\mathop {\lim }\limits_{x \to {0^ + }} f'\left( {{1 \over x}} \right) = \mathop {\lim }\limits_{x \to {0^ + }} (1 - \lambda {x^2}) = 1$$

$$\mathop {\lim }\limits_{x \to {0^ + }} xf\left( {{1 \over x}} \right) = \mathop {\lim }\limits_{x \to {0^ + }} x\left( {{1 \over x} + \lambda x} \right) = \mathop {\lim }\limits_{x \to {0^ + }} (1 + \lambda {x^2}) = 1$$

$$\mathop {\lim }\limits_{x \to {0^ + }} {x^2}f'(x) = \mathop {\lim }\limits_{x \to {0^ + }} {x^2}\left( {1 - {\lambda  \over {{x^2}}}} \right) = \mathop {\lim }\limits_{x \to {0^ + }} ({x^2} - \lambda ) =  - \lambda $$

Again, $$\mathop {\lim }\limits_{x \to {0^ + }} f(x) \to \infty $$

Hence the function is not bounded.

Note that $$\lambda$$ can be $$-$$ve or +ve.

</details>

---

### Q243. (JEE MAIN 2015 · medium)

Let $$y(x)$$ be the solution of the differential equation 

$$\left( {x\,\log x} \right){{dy} \over {dx}} + y = 2x\,\log x,\left( {x \ge 1} \right).$$ Then $$y(e)$$ is equal to :

A. $$2$$
B. $$2e$$
C. $$e$$
D. $$0$$

**Answer:** A

<details><summary>Solution</summary>

Given, $${{dy} \over {dx}} + \left( {{1 \over {x\,\log \,x}}} \right)y = 2$$

$$I.F. = {e^{\int {{1 \over {x\log x}}dx} }} = {e^{\log \left( {\log x} \right)}} = \log x$$

$$y.\log x = \int {2\,\log xdx + c} $$

$$y\log x = 2\left[ {x\log x - x} \right] + c$$

Put $$x=1,y.0=-2+c$$ $$ \Rightarrow c = 2$$

Put $$x=e$$ 

$$y\log e = 2e\left( {\log e - 1} \right) + c \Rightarrow y\left( e \right) = c = 2$$

</details>

---

### Q244. (JEE ADVANCED 2015 · hard)

Let $$y(x)$$ be a solution of the differential equation 
$$\left( {1 + {e^x}} \right)y' + y{e^x} = 1.$$ 

If $$y(0)=2$$, then which of the following statement is (are) true?

A. $$y(-4)=0$$
B. $$y(-2)=0$$
C. $$y(x)$$ has a critical point in the interval $$(-1, 0)$$
D. $$y(x)$$ has no critical point in the interval $$(-1,0)$$

**Answer:** A

<details><summary>Solution</summary>

Given: $$\left(1+e^x\right) y^{\prime}+y e^x=1$$

$$\left(1+e^x\right) \frac{d y}{d x}+y e^x=1$$

$$\frac{d y}{d x}+\frac{e^x}{1+e^x} y=\frac{1}{1+e^x}$$, which is liner differential equation in $$y$$.

Comparing above equation with $$\frac{d y}{d x}+\mathrm{P} y=Q$$, we get $$Q$$, we get

$$\begin{aligned}
\quad \mathrm{P} & =\frac{e^x}{1+e^x} \text { and } \mathrm{Q}=\frac{1}{1+e^x} \\
\text { So, I.F. } & =e^{\int \mathrm{P} \cdot d x} \\
\text { I.F. } & =e^{\int \frac{e^x}{1+e^x} d x} \\
\text { I.F. } & =e^{\ln \left(1+e^x\right)}
\end{aligned}$$

$$\left\{\because \int \frac{f^{\prime}(x)}{f(x)} d x=\ln f(x)\right\}$$

$$\text { I.F }=1+e^x$$

So, solution of given differential equation is given by

$$y \text { (I.F.) }=\int \text { Q.(I.F.) } d x$$

$$\begin{aligned}
y \cdot\left(1+e^x\right) & =\int \frac{1}{1+e^x} \cdot\left(1+e^x\right) d x \\
y\left(1+e^x\right) & =\int 1 d x \\
y\left(1+e^x\right) & =x+\mathrm{C} \\
\because \quad y(0) & =2 \\
\Rightarrow \quad 2\left(1+e^0\right) & =0+\mathrm{C} \\
c & =4
\end{aligned}$$

So, $$y(x)=\frac{x+4}{1+e^x}\quad \text{... (i)}$$

Put $$x=-4$$ in the equation, we get

$$y(-4)=0$$

Put $$x=-2$$ in the above equation (i), we get

$$y(-2)=\frac{2}{1+e^{-2}} \neq 0$$

For critical points, $$y^{\prime}=0$$

From e.q, (i), $$y\left(1+e^x\right)=x+4$$

Differentiating the above equation w.r.t. $$x$$, we get

$$\begin{aligned}
y^{\prime}\left(1+e^x\right)+y\left(e^x\right) & =1 \\
0\left(1+e^x\right)+y e^x & =1 \quad \left\{\because y^{\prime}=0\right\} \\
y e^x-1 & =0
\end{aligned}$$

$$\quad \begin{aligned}
\text { Now, } \text { let } g(x) & =y e^x-1 \\
g(x) & =\frac{(x+4) e^x}{1+e^x}-1 \\
g(x) & =\frac{(x+3) e^x-1}{1+e^x}
\end{aligned}$$

$$\text { Now, } \quad g(-1)=\frac{2 e^{-1}-1}{1+e^{-1}}=\frac{2-e}{1+e}$$\text { And, } \quad g(0)=\frac{3 e^0-1}{1+e^0}=1>0$$

So, there exists one value of $$x$$ in $$(-1,0)$$ for which

$$\begin{aligned}
g(x) & =0 \\
\Rightarrow \quad y^{\prime} & =0
\end{aligned}$$

There exist a critical point of $$y(x)$$ in $$(-1,0)$$

Hint :

(i) Use solution of liner differential equation

$$\begin{aligned}
\frac{d y}{d x}+\mathrm{P} y & =\mathrm{Q} \text { is given by } \\
y \text { (I.F.) } & =\int \mathrm{Q} \cdot \text { (I.F) } d x, \text { where I.F }=e^{\int p \cdot d x}
\end{aligned}$$

(ii) For critical points, $$y^{\prime}=0$$

</details>

---

### Q245. (JEE ADVANCED 2015 · hard)

Consider the family of all circles whose centres lie on the straight line $$y=x,$$ If this family of circle is represented by the differential equation $$Py'' + Qy' + 1 = 0,$$ where $$P, Q$$ are functions of $$x,y$$ and $$y'$$ $$\left( {here\,\,\,y' = {{dy} \over {dx}},y'' = {{{d^2}y} \over {d{x^2}}}} \right)$$ then which of the following statements is (are) true?

A. $$P = y + x$$
B. $$\,P = y - x$$
C. $$\,P + Q = 1 - x + y + y' + {\left( {y'} \right)^2}$$
D. $$\,P - Q = 1 - x + y - y' - {\left( {y'} \right)^2}$$

**Answer:** B

<details><summary>Solution</summary>

Let equation of circle whose centre lie on straight line $y=x$ be 

$(x-k)^2+(y-k)^2=r^2~~~~...(i)$

Differentiating the above equation w.r.t. $x$, we get

$$
\begin{aligned}
& 2(x-k)+2(y-k) y^{\prime}=0 \\\\
\Rightarrow & x+y y^{\prime}=k\left(1+y^{\prime}\right)~~~~~...(ii) \\\\
\Rightarrow & k=\frac{x+y y^{\prime}}{1+y^{\prime}}
\end{aligned}
$$

Differentiating the eq. (ii) w.r.t. $x$, we get

$$
\begin{aligned}
& \Rightarrow 1+y y^{\prime \prime}+\left(y^{\prime}\right)^2=k y^{\prime \prime} \quad\left\{\because(u v)^{\prime}=u v^{\prime}+v u^{\prime}\right\} \\\\
& \Rightarrow 1+y y^{\prime \prime}+\left(y^{\prime}\right)^2=\left(\frac{x+y y^{\prime}}{1+y^{\prime}}\right) y^{\prime \prime} \\\\
& \Rightarrow 1+y y^{\prime \prime}+\left(y^{\prime}\right)^2+y^{\prime}+y y^{\prime} y^{\prime \prime}+\left(y^{\prime}\right)^3 \\\\
& =x y^{\prime \prime}+y y^{\prime} y^{\prime \prime} \\\\
& \Rightarrow y^{\prime \prime}(y-x)+\left(y^{\prime}\right)^2\left(1+y^{\prime}\right)+1+y^{\prime}=0 \\\\
& \Rightarrow y^{\prime \prime}(y-x)+y^{\prime}\left(y^{\prime}+\left(y^{\prime}\right)^2+1\right)+1=0
\end{aligned}
$$

Comparing the above equation with $p y^{\prime \prime}+\mathrm{Q} y^{\prime}$ $+1=0$, we get

$$
\begin{aligned}
& P=y-x \text { and } \mathrm{Q}=y^{\prime}+\left(y^{\prime}\right)^2+1 \\\\
\therefore & P+Q=1-x+y+y^{\prime}+\left(y^{\prime}\right)^2
\end{aligned}
$$

</details>

---

### Q246. (JEE MAIN 2014 · easy)

Let the population of rabbits surviving at time $$t$$ be governed  by the differential equation $${{dp\left( t \right)} \over {dt}} = {1 \over 2}p\left( t \right) - 200.$$ If $$p(0)=100,$$ then $$p(t)$$ equals:

A. $$600 - 500\,{e^{t/2}}$$
B. $$400 - 300\,{e^{-t/2}}$$
C. $$400 - 300\,{e^{t/2}}$$
D. $$300 - 200\,{e^{-t/2}}$$

**Answer:** C

<details><summary>Solution</summary>

Given differential equation is 

$${{dp\left( t \right)} \over {dt}} = {1 \over 2}p\left( t \right) - 200$$

By separating the variable, we get 

$$dp\left( t \right) = \left[ {{1 \over 2}p\left( t \right) - 200} \right]dt$$

$$ \Rightarrow {{dp\left( t \right)} \over {{1 \over 2}p\left( t \right) - 200}} = dt$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ Integrating on both the sides,

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\int {{{d\left( {p\left( t \right)} \right)} \over {{1 \over 2}p\left( t \right) - 200}}}  = \int {dt} $$

Let $${1 \over 2}p\left( t \right) - 200 = s \Rightarrow {{dp\left( t \right)} \over 2} = ds$$

So, $$\int {{{d\,p\left( t \right)} \over {\left( {{1 \over 2}p\left( t \right) - 200} \right)}}}  = \int {dt} $$

$$ \Rightarrow \int {{{2ds} \over s} = \int {dt} }  \Rightarrow 2\log s = t + c$$

$$ \Rightarrow 2\log \left( {{{p\left( t \right)} \over 2} - 200} \right) = t + c$$

$$ \Rightarrow {{p\left( t \right)} \over 2} - 200 = {e^{{1 \over 2}}}k$$

Using given condition $$p\left( t \right) = 400 - 300{e^{t/2}}$$

</details>

---

### Q247. (JEE ADVANCED 2014 · medium)

The function $$y=f(x)$$ is the solution of the differential equation

$${{dy} \over {dx}} + {{xy} \over {{x^2} - 1}} = {{{x^4} + 2x} \over {\sqrt {1 - {x^2}} }}\,$$ in $$(-1,1)$$ satisfying $$f(0)=0$$. 
Then $$\int\limits_{ - {{\sqrt 3 } \over 2}}^{{{\sqrt 3 } \over 2}} {f\left( x \right)} \,d\left( x \right)$$ is

A. $${\pi  \over 3} - {{\sqrt 3 } \over 2}$$
B. $${\pi  \over 3} - {{\sqrt 3 } \over 4}$$
C. $${\pi  \over 6} - {{\sqrt 3 } \over 4}$$
D. $${\pi  \over 6} - {{\sqrt 3 } \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

Given, $$\frac{d y}{d x}+\left(\frac{x}{x^2-1}\right) y=\frac{x^4+2 x}{\sqrt{1-x^2}}$$

The above differential equation is a linear differential equation.

Integrating factor I.F. $$=e^{\int \frac{x}{x^2-1} d x}$$

$$\begin{aligned}
& \Rightarrow \text { I.F. }=e^{\frac{1}{2} \int \frac{-2 x d x}{1-x^2}} \\
& \Rightarrow \text { I.F. }=e^{\frac{1}{2} \ln \left(1-x^2\right)} \quad\left(\int \frac{f^{\prime}(x) d x}{f(x)}=\ln f(x)+c\right) \\
& \Rightarrow \text { I.F. }=e^{\ln \sqrt{1-x^2}} \\
& \Rightarrow \text { I.F. }=\sqrt{1-x^2}
\end{aligned}$$

Now, the solution of the given differential equation is

$$\begin{aligned}
& \Rightarrow y \cdot \text { (I.F. })=\int\left(\frac{x^4+2 x}{\sqrt{1-x^2}}\right)(\text { L.F. }) d x+\text { C } \\
& \Rightarrow y \sqrt{1-x^2}=\int\left(\frac{x^4+2 x}{\sqrt{1-x^2}}\right) \sqrt{1-x^2} d x+\text { C } \\
& \Rightarrow y \sqrt{1-x^2}=\frac{x^5}{5}+2 \times \frac{x^2}{2}+\text { C } \\
& \Rightarrow y=f(x)=\frac{\frac{x^5}{5}+x^2+\mathrm{C}}{\sqrt{1-x^2}}
\end{aligned}$$

Given, $$f(0)=0$$

$$\begin{array}{ll}
\Rightarrow & 0=\frac{0+0+C}{\sqrt{1-0}} \\
\Rightarrow & C=0 \\
\therefore & f(x)=\frac{\frac{x^5}{5}+x^2}{\sqrt{1-x^2}}=\frac{x^5}{5 \sqrt{1-x^2}}+\frac{x^2}{\sqrt{1-x^2}}
\end{array}$$

Let $$\mathrm{I}=\int_{\frac{-\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) d x$$

$$\Rightarrow \mathrm{I}=\int_{\frac{-\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}}\left(\frac{x^5}{5 \sqrt{1-x^2}}+\frac{x^2}{\sqrt{1-x^2}}\right) d x$$

Here, $$\frac{x^5}{5 \sqrt{1-x^2}}$$ is an odd function and $$\frac{x^2}{\sqrt{1-x^2}}$$ is an even function.

$$\begin{aligned}
& \therefore \mathrm{I}=0+2 \int_0^{\frac{\sqrt{3}}{2}} \frac{x^2}{\sqrt{1-x^2}} d x \\
& \Rightarrow \mathrm{I}=2 \int_0^{\frac{\sqrt{3}}{2}}\left(\frac{x^2-1+1}{\sqrt{1-x^2}}\right) d x \\
& \Rightarrow \mathrm{I}=2 \int_0^{\frac{\sqrt{3}}{2}}\left(-\sqrt{1-x^2}+\frac{1}{\sqrt{1-x^2}}\right) d x \\
& \Rightarrow \mathrm{I}=2\left[-\left(\frac{x}{2} \sqrt{1-x^2}+\frac{1}{2} \sin ^{-1} x\right)+\sin ^{-1} x\right]_0^{\frac{\sqrt{3}}{2}} \\
& \Rightarrow \mathrm{I}=2\left[-\frac{x}{2} \sqrt{1-x^2}+\frac{1}{2} \sin ^{-1} x\right]_0^{\frac{\sqrt{3}}{2}} \\
& \Rightarrow \mathrm{I}=2\left[-\frac{\sqrt{3}}{4} \times \frac{1}{2}+\frac{1}{2} \times \frac{\pi}{3}\right] \\
& \Rightarrow \mathrm{I}=\frac{\pi}{3}-\frac{\sqrt{3}}{4}
\end{aligned}$$

Hint:

(i) The solution of linear differential equation $$\frac{d y}{d x}+\mathrm{P}(x) \cdot y=\mathrm{Q}(x)$$ is

$$y \text { (I.F.) } =\int \mathrm{Q}(x) \cdot(\text { I.F. }) d x+\text { C }$$

Where, $$\quad \text { L.F. } =e^{\int p(x) d x}$$

(ii) Recall the property

$$\int_{-a}^a f(x) d x=\left\{\begin{array}{l}
2 \int_0^a f(x) d x, \text { When } f(x) \text { is an even } \\
\text { function. } \\
0, \text { When } f(x) \text { is an odd function. }
\end{array}\right.$$

</details>

---

### Q248. (JEE MAIN 2013 · easy)

At present, a firm is manufacturing $$2000$$ items. It is estimated that the rate of change of production P  w.r.t.  additional number of workers $$x$$ is given by $${{dp} \over {dx}} = 100 - 12\sqrt x .$$ If the firm employs $$25$$ more workers, then the new level of production of items is

A. $$2500$$
B. $$3000$$
C. $$3500$$
D. $$4500$$

**Answer:** C

<details><summary>Solution</summary>

Given, Rate of change is $${{dp} \over {dx}} = 100 - 12\sqrt x $$

$$ \Rightarrow dP = \left( {100 - 12\sqrt x } \right)dx$$

By intergrating $$\int {dP = \int {\left( {100 - 12\sqrt x } \right)} } dx$$

$$\int {dP}  = \int {\left( {100 - 12\sqrt x } \right)} dx$$

$$P = 100x - 8{x^{3/2}} + C$$

Given, when $$x=0$$ then $$P=2000$$ 

$$ \Rightarrow C = 2000$$

Now when $$x$$$$=25$$ 

then $$P = 100 \times 25 - 8 \times {\left( {25} \right)^{3/2}} + 2000$$

$$\,\,\,\,\,\,\,\,\,\,$$ $$=4500-1000$$

$$ \Rightarrow P = 3500$$

</details>

---

### Q249. (JEE ADVANCED 2013 · easy)

A curve passes through the point $$\left( {1,{\pi  \over 6}} \right)$$. Let the slope of 

the curve at each point $$(x,y)$$ be $${y \over x} + \sec \left( {{y \over x}} \right),x > 0.$$

Then the equation of the curve is

A. $$sin\left( {{y \over x}} \right) = \log x + {1 \over 2}$$
B. $$cos\,ec\left( {{y \over x}} \right) = \log x + 2$$
C. $$\,s\,ec\left( {{{2y} \over x}} \right) = \log x + 2\,$$
D. $$\,cos\left( {{{2y} \over x}} \right) = \log x + {1 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

Given, the slope of curve at $$(x,y)$$ is

$$\begin{aligned}
& \frac{y}{x}+\sec \left(\frac{y}{x}\right), x>0 . \\
\therefore \quad & \frac{d y}{d x}=\frac{y}{x}+\sec \left(\frac{y}{x}\right) \quad \text{... (i)}
\end{aligned}$$

Put $$y=v x \Rightarrow \frac{d y}{d x}=v+x \frac{d v}{d x}$$ in the equation (i)

$$\begin{aligned}
& \Rightarrow \quad v+x \frac{d v}{d x}=\frac{v x}{x}+\sec \left(\frac{v x}{x}\right) \\
& \Rightarrow \quad v+x \frac{d v}{d x}=v+\sec (v) \\
& \Rightarrow \quad x \frac{d v}{d x}=\sec v \\
& \Rightarrow \quad \cos v d v=\frac{d x}{x} \\
& \Rightarrow \quad \int \cos v d v=\int \frac{d x}{x} \\
& \Rightarrow \quad \sin v=\ln x+c \\
& \Rightarrow \quad \sin \left(\frac{y}{x}\right)=\ln x+c \quad \text{... (i)}
\end{aligned}$$

Put $$x=1$$ and $$y=\frac{\pi}{6}$$ in the equation (ii)

$$\begin{aligned}
\Rightarrow & & \sin \frac{\pi}{6} & =\log 1+c \\
\Rightarrow & & \frac{1}{2} & =0+c \\
\Rightarrow & & c & =\frac{1}{2}
\end{aligned}$$

Put $$c=\frac{1}{2}$$ in the equation (ii)

$$\Rightarrow \quad \sin \frac{y}{x}=\log x+\frac{1}{2}$$

Hints:

(i) the slope of a curve at $$(x, y)$$ is equal to $$\frac{d y}{d x}$$

(ii) For the solution of homogeneous differential equation $$\frac{d y}{d x}=f\left(\frac{y}{x}\right)$$ put $$y=v x$$ i.e. $$\frac{d y}{d x}=v+x \frac{d v}{d x}$$.

</details>

---

### Q250. (JEE MAIN 2012 · medium)

The population $$p$$ $$(t)$$ at time $$t$$ of a certain mouse species satisfies the differential equation $${{dp\left( t \right)} \over {dt}} = 0.5\,p\left( t \right) - 450.\,\,$$ If $$p(0)=850,$$ then the time at which the population becomes zero is :

A. $$2ln$$ $$18$$
B. $$ln$$ $$9$$
C. $${1 \over 2}$$$$ln$$ $$18$$
D. $$ln$$ $$18$$

**Answer:** A

<details><summary>Solution</summary>

Given differential equation is 

$${{dp\left( t \right)} \over {dt}} = 0.5p\left( t \right) - 450$$

$$ \Rightarrow {{dp\left( t \right)} \over {dt}} = {1 \over 2}p\left( t \right) - 450$$

$$ \Rightarrow {{dp\left( t \right)} \over {dt}} = {{p\left( t \right) - 900} \over 2}$$

$$ \Rightarrow 2{{dp\left( t \right)} \over {dt}} = \left[ {900 - p\left( t \right)} \right]$$

$$ \Rightarrow 2{{dp\left( t \right)} \over {900 - p\left( t \right)}} =  - dt$$

Integrate both sides, we get 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, - 2\int {{{dp\left( t \right)} \over {900 - p\left( t \right)}}}  = \int {dt} $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,Let\,\,900 - p\left( t \right) = u$$

$$ \Rightarrow  - dp\left( t \right) = du$$

$$\therefore$$ $$\,\,\,\,\,\,$$ We have, 

$$2\int {{{du} \over u}}  = \int {dt \Rightarrow 2\,\ln \,u = t + c} $$

$$ \Rightarrow 2\ln \left[ {900 - p\left( t \right)} \right] = t + c$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ when $$t = 0,p\left( 0 \right) = 850$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$2\ln \left( {50} \right) = c$$

$$ \Rightarrow 2\left[ {\ln \left( {{{900 - p\left( t \right)} \over {50}}} \right)} \right] = t$$

$$ \Rightarrow 900 - p\left( t \right) = 50{e^{{t \over 2}}}$$

$$ \Rightarrow p\left( t \right) = 900 - 50{e^{{t \over 2}}}$$

Let $$p\left( {{t_1}} \right) = 0$$

$$0 = 900 - 50{e^{{{{t_1}} \over 2}}}$$

$$\therefore$$ $$\,\,\,\,\,\,{t_1} = 2\ln 18$$

</details>

---

### Q251. (JEE ADVANCED 2012 · medium)

If $$y(x)$$ satisfies the differential equation $$y' - y\,tan\,x = 2x\,secx$$ and $$y(0)=0,$$ then

A. $$y\left( {{\pi  \over 4}} \right) = {{{\pi ^2}} \over {8\sqrt 2 }}$$
B. $$y'\left( {{\pi  \over 4}} \right) = {{{\pi ^2}} \over {18}}$$
C. $$y\left( {{\pi  \over 3}} \right) = {{{\pi ^2}} \over 9}$$
D. $$y'\left( {{\pi  \over 3}} \right) = {{4\pi } \over 3} + {{2{\pi ^2}} \over {3\sqrt 3 }}$$

**Answer:** D

<details><summary>Solution</summary>

Given, $$\frac{d y}{d x}-y \tan x=2 x \sec x$$

Comparing with the liner differential form

$$\begin{gathered}
\frac{d y}{d x}+\mathrm{P} y=\mathrm{Q} \\
\Rightarrow \mathrm{P}=-\tan x \text { and } \mathrm{Q}=2 x \sec x
\end{gathered}$$

Now, Integrating factor (I.F) $$=e^{\int P d x}$$

$$\begin{aligned}
& =e^{\int-\tan x d x} \\
& =e^{-\log \sec x} \\
& =\cos x
\end{aligned}$$

$$\begin{aligned}
& \text { The solution will be } y \text { (I.F) }=\int Q \text { (I.F) } d x \\
& \Rightarrow \quad y \cos x=\int 2 x \sec x \cdot \cos x d x \\
& \Rightarrow \quad y \cos x=2 \frac{x^2}{2}+c \\
& \Rightarrow \quad y=x^2 \sec x+c \sec x \\
\end{aligned}$$

Now, $$y(0)=0$$

$$\begin{aligned}
& \Rightarrow \quad 0=0^2 \sec 0+\mathrm{c} \mathrm{sec} 0 \\
& \Rightarrow \quad c=0 \\
& \therefore \quad y=x^2 \sec x \\
& y^{\prime}=x^2 \sec x \cdot \tan x+2 x \sec x \quad \text{[using Product Rule in Differentiation]}\\
\end{aligned}$$

Now,

$$\begin{aligned}
y\left(\frac{\pi}{4}\right) & =\left(\frac{\pi}{4}\right)^2 \sec \frac{\pi}{4}=\frac{\pi^2}{16} \sqrt{2}=\frac{\pi^2}{8 \sqrt{2}} \\
y^{\prime}\left(\frac{\pi}{4}\right) & =\left(\frac{\pi}{4}\right)^2 \sec \frac{\pi}{4} \tan \frac{\pi}{4}+2 \cdot \frac{\pi}{4} \sec \frac{\pi}{4} \\
& =\frac{\pi^2}{16} \cdot \sqrt{2} \cdot 1+\frac{\pi}{2} \cdot \sqrt{2} \\
& =\frac{\pi^2}{8 \sqrt{2}}+\frac{\pi}{\sqrt{2}}
\end{aligned}$$

$$\begin{aligned}
y\left(\frac{\pi}{3}\right) & =\left(\frac{\pi}{3}\right)^2 \sec \frac{\pi}{3} \\
& =\frac{\pi^2}{9} \cdot 2=\frac{2 \pi^2}{9} \\
y^{\prime}\left(\frac{\pi}{3}\right) & =\left(\frac{\pi}{3}\right)^2 \sec \frac{\pi}{3} \cdot \tan \frac{\pi}{3}+2 \cdot \frac{\pi}{3} \cdot \sec \frac{\pi}{3} \\
& =\frac{\pi^2}{9} \cdot 2 \cdot \sqrt{3}+\frac{2 \pi}{3} \cdot 2 \\
& =\frac{2 \pi^2}{3 \sqrt{3}}+\frac{4 \pi}{3}
\end{aligned}$$

</details>

---

### Q252. (JEE MAIN 2011 · medium)

Let $$I$$ be the purchase value of an equipment and $$V(t)$$ be the value after it has been used for $$t$$ years. The value $$V(t)$$ depreciates at a rate given by differential equation $${{dv\left( t \right)} \over {dt}} =  - k\left( {T - t} \right),$$  where $$k>0$$ is a constant and $$T$$ is the total life in years of the equipment. Then the scrap value $$V(T)$$ of the equipment is

A. $$I - {{k{T^2}} \over 2}$$
B. $$I - {{k{{\left( {T - t} \right)}^2}} \over 2}$$
C. $${e^{ - kT}}$$
D. $${T^2} - {1 \over k}$$

**Answer:** A

<details><summary>Solution</summary>

$${{dV\left( t \right)} \over {dt}} =  - k\left( {T - t} \right)$$

$$ \Rightarrow \int {dVt}  =  - k\int {\left( {T - t} \right)} dt$$

$$V\left( t \right) = {{k{{\left( {T - t} \right)}^2}} \over 2} + c$$

$$V\left( 0 \right) = I \Rightarrow I = {{K{T^2}} \over 2} + C$$

$$ \Rightarrow C = I - {{K{T^2}} \over 2}$$

$$\therefore$$ $$\,\,\,\,\,V\left( T \right) = 0 + C = I - {{K{T^2}} \over 2}$$

</details>

---

### Q253. (JEE MAIN 2011 · easy)

If $${{dy} \over {dx}} = y + 3 > 0\,\,$$ and $$y(0)=2,$$ then $$y\left( {\ln 2} \right)$$ is equal to :

A. $$5$$
B. $$13$$
C. $$-2$$
D. $$7$$

**Answer:** D

<details><summary>Solution</summary>

$${{dy} \over {dx}} = y + 3 \Rightarrow \int {{{dy} \over {y + 3}}}  = \int {dx} $$

$$ \Rightarrow \ell n\left| {y + 3} \right| = x + c$$

Since $$y\left( 0 \right) = 2,\,\,\,$$ $$\,\,\,\,\,\,\,$$ $$\therefore$$ $$\,\,\,\,\,\,\,$$ $$\ell n5 = c$$

$$ \Rightarrow \ell n\left| {y + 3 = x + \ell n5} \right|$$

When $$x = \ell n2,$$ then 

$$\ell n\left| {y + 3} \right| = \ell n2 + \ell n5$$

$$ \Rightarrow \ln \left| {y + 3} \right| = \ell n\,10$$

$$\therefore$$ $$\,\,\,\,\,$$ $$y + 3 =  \pm 10 \Rightarrow y = 7, - 13$$

</details>

---

### Q254. (JEE ADVANCED 2011 · medium)

Let $$y'\left( x \right) + y\left( x \right)g'\left( x \right) = g\left( x \right),g'\left( x \right),y\left( 0 \right) = 0,x \in R,$$ where $$f'(x)$$ denotes $${{df\left( x \right)} \over {dx}}$$ and $$g(x)$$ is a given non-constant differentiable function on $$R$$ with $$g(0)=g(2)=0.$$ Then the value  of $$y(2)$$ is


**Answer:** 0

<details><summary>Solution</summary>

It is given that

$$y'(x) + y(x)g'(x) = g(x)g'(x)$$

$$ \Rightarrow {e^{g(x)}}y'(x) + {e^{g(x)}}g'(x)y(x) = {e^{g(x)}}g(x)g'(x)$$

$$ \Rightarrow {d \over {dx}}(y(x){e^{g(x)}} )= {e^{g(x)}}g(x)g'(x)$$

Therefore, $$y(x) = {e^{g(x)}} = \int {{e^{g(x)}}g(x)g'(x)dx} $$

$$ = \int {{e^t}t\,dt} $$ [where g(x) = t]

$$ = (t - 1){e^t} + c$$

Therefore, $$y(x){e^{g(x)}} = (g(x) - 1){e^{g(x)}} + c$$

Substituting $$x = 0 \Rightarrow 0 = (0 - 1) \times 1 + c \Rightarrow c = 1$$

Substituting $$x = 2 \Rightarrow y(2) \times 1 = (0 - 1) \times (1) + 1$$

Hence, $$y(2) = 0$$.

</details>

---

### Q255. (JEE ADVANCED 2011 · medium)

Let $$f:[1,\infty ) \to [2,\infty )$$ be a differentiable function such that $$f(1) = 2$$. If $$6\int\limits_1^x {f(t)dt = 3xf(x) - {x^3} - 5} $$ for all $$x \ge 1$$, then the value of f(2) is ___________.


**Answer:** 6

<details><summary>Solution</summary>

It is given that

$$6\int\limits_1^x {f(t)dt = 3xf(x) - {x^3}} - 5$$

$$ \Rightarrow 6f(x) = 3f(x) + 3xf'(x) - 3{x^2}$$

$$ \Rightarrow 3f(x) = 3xf'(x) - 3{x^2} \Rightarrow xf'(x) - f(x) = {x^2}$$

$$ \Rightarrow x{{dy} \over {dx}} - y = {x^2} \Rightarrow {{dy} \over {dx}} - {1 \over x}y = x$$ .... (1)

Now, $$I.F. = {e^{\int { - {1 \over x}dx} }} = {e^{ - {{\log }_e}x}}$$

Multiplying Eq. (1) both sides by $${1 \over x}$$, we get

$${1 \over x}{{dy} \over {dx}} - {1 \over {{x^2}}}y = 1 \Rightarrow {d \over {dx}}\left( {y.{1 \over x}} \right) = 1$$

Integrating, we get

$${y \over x} = x + c$$

Substituting x = 1 and y = 2, we get

$$ \Rightarrow 2 = 1 + c \Rightarrow c = 1 \Rightarrow y = {x^2} + x$$

$$ \Rightarrow f(x) = {x^2} + x \Rightarrow f(2) = 6$$

</details>

---

### Q256. (JEE MAIN 2010 · medium)

Solution of the differential equation 

$$\cos x\,dy = y\left( {\sin x - y} \right)dx,\,\,0 < x <{\pi  \over 2}$$ is :

A. $$y\sec x = \tan x + c$$
B. $$y\tan x = \sec x + c$$
C. $$\tan x = \left( {\sec x + c} \right)y$$
D. $$\sec x = \left( {\tan x + c} \right)y$$

**Answer:** D

<details><summary>Solution</summary>

$$\cos xdy = y\left( {\sin x - y} \right)dx$$

$${{dy} \over {dx}} = y\tan x - {y^2}\,\,\sec \,x$$

$${1 \over {{y^2}}}{{dy} \over {dx}} - {1 \over y}\,\tan \,x =  - \sec \,x\,....\left( i \right)$$

Let $$\,\,\,\,{1 \over y} = t \Rightarrow  - {1 \over {{y^2}}}{{dy} \over {dx}} = {{dt} \over {dx}}$$

From equation $$(i)$$ 

$$ - {{dt} \over {dx}} - \tan x =  - \sec x$$

$$ \Rightarrow {{dt} \over {dx}} + \left( {\tan x} \right)t = \sec x$$

$${\rm I}.F. = {e^{\int {\tan xdx} }} = {\left( e \right)^{\log \left| {\sec x} \right|}}\sec x$$

Solution $$:$$ $$\,\,t\left( {{\rm I}.F} \right) = \int {\left( {{\rm I}.F} \right)\sec xdx} $$

$$ \Rightarrow {1 \over y}\sec x = \tan x + c$$

</details>

---

### Q257. (JEE MAIN 2009 · medium)

The differential equation which represents the family of curves $$y = {c_1}{e^{{c_2}x}},$$ where $${c_1}$$ , and $${c_2}$$ are arbitrary constants, is

A. $$y'' = y'y$$
B. $$yy'' = y'$$
C. $$yy'' = {\left( {y'} \right)^2}$$
D. $$y' = {y^2}$$

**Answer:** C

<details><summary>Solution</summary>

We have $$y = {c_1}{e^{{c_2}x}}$$

$$ \Rightarrow y' = {c_1}{c_2}{e^{{c_2}x}} = {c_2}y$$

$$ \Rightarrow {{y'} \over y} = {c_2}$$

$$ \Rightarrow {{y''y\left( {y'} \right){}^2} \over {{y^2}}} = 0$$

$$ \Rightarrow y''y = {\left( {y'} \right)^2}$$

</details>

---

### Q258. (JEE ADVANCED 2009 · hard)

Match the statements/expressions in Column I with the values given in Column II:

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}
.tg .tg-fymr{border-color:inherit;font-weight:bold;text-align:left;vertical-align:top}

  
    
    Column I
    
    Column II
  

  
    (A)
    The number of solutions of the equation $$x{e^{\sin x}} - \cos x = 0$$ in the interval $$\left( {0,{\pi  \over 2}} \right)$$
    (P)
    1
  
  
    (B)
    Value(s) of $$k$$ for which the planes $$kx + 4y + z = 0,4x + ky + 2z = 0$$ and $$2x + 2y + z = 0$$ intersect in a straight line
    (Q)
    2
  
  
    (C)
    Value(s) of $$k$$ for which $$|x - 1| + |x - 2| + |x + 1| + |x + 2| = 4k$$ has integer solution(s)
    (R)
    3
  
  
    (D)
    If $$y' = y + 1$$ and $$y(0) = 1$$ then value(s) of $$y(\ln 2)$$
    (S)
    4
  
  
    
    
    (T)
    5

A. (A)$$\to$$(P); (B)$$\to$$(Q), (S); (C)$$\to$$(Q), (R), (S), (T); (D)$$\to$$(R)
B. (A)$$\to$$(T); (B)$$\to$$(Q), (S); (C)$$\to$$(Q), (S), (T); (D)$$\to$$(Q)
C. (A)$$\to$$(S); (B)$$\to$$(Q), (S); (C)$$\to$$(P), (R), (S), (T); (D)$$\to$$(R)
D. (A)$$\to$$(P); (B)$$\to$$(Q), (S); (C)$$\to$$(Q), (R), (T); (D)$$\to$$(S)

**Answer:** A

<details><summary>Solution</summary>

(A) We have $$f'(x) > 0,\forall x \in (0,\pi /2)$$. Therefore,

$$f(0) < 0$$ and $$f(\pi /2) > 0$$

Hence, there is no one solution.

(B) Let us consider that $$(a,b,c)$$ is direction ratio of the intersected line. Therefore,

$$ak + 4b + c = 0$$

$$4a + kb + 2c = 0$$

$${a \over {8 - k}} = {b \over {4 - 2k}} = {c \over {{k^2} - 16}}$$

We need to have

$$2(8 - k) + 2(4 - 2k) + ({k^2} - 16) = 0$$

$$ \Rightarrow k = 2,4$$.

(C) Let us consider

$$f(x) = |x + 2| + |x + 1| + |x - 1| + |x - 2|$$

Therefore, $$k$$ can take values: 2, 3, 4, 5.

![](https://app-content.cdn.examgoal.net/image/1lft5kfnd/e8c40f99-4b6a-483a-9b84-ee33bf011ac9/5d644290-cde5-11ed-9ce1-7bd2ccf24231/file-1lft5kfne.png)

(D) $$\int {{{dy} \over {y + 1}} = \int {dx} } $$

$$ \Rightarrow f(x) = 2{e^x} - 1$$

$$ \Rightarrow f(\ln 2) = 3$$

</details>

---

### Q259. (JEE ADVANCED 2009 · hard)

Match the statements/expressions in Column I with the open intervals in Column II :

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}
.tg .tg-fymr{border-color:inherit;font-weight:bold;text-align:left;vertical-align:top}

  
    
    Column I
    
    Column II
  

  
    (A)
    Interval contained in the domain of definition of non-zero solutions of the differential equation $${(x - 3)^2}y' + y = 0$$
    (P)
    $$\left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$
  
  
    (B)
    Interval containing the value of the integral $$\int\limits_1^5 {(x - 1)(x - 2)(x - 3)(x - 4)(x - 5)dx} $$
    (Q)
    $$\left( {0,{\pi  \over 2}} \right)$$
  
  
    (C)
    Interval in which at least one of the points of local maximum of $${\cos ^2}x + \sin x$$ lies
    (R)
    $$\left( {{\pi  \over 8},{{5\pi } \over 4}} \right)$$
  
  
    (D)
    Interval in which $${\tan ^{ - 1}}(\sin x + \cos x)$$ is increasing
    (S)
    $$\left( {0,{\pi  \over 8}} \right)$$
  
  
    
    
    (T)
    $$( - \pi ,\pi )$$

A. (A)$$\to$$(P), (Q), (S); (B)$$\to$$(P), (T), (S); (C)$$\to$$(P), (Q), (R), (T); (D)$$\to$$(S)
B. (A)$$\to$$(P), (Q), (S); (B)$$\to$$(P), (T), (R); (C)$$\to$$(P), (Q), (R), (T); (D)$$\to$$(R)
C. (A)$$\to$$(P), (Q), (S); (B)$$\to$$(P), (T), (S); (C)$$\to$$(S), (Q), (R), (T); (D)$$\to$$(S)
D. (A)$$\to$$(P), (T), (S); (B)$$\to$$(P), (T), (S); (C)$$\to$$(P), (Q), (R), (T); (D)$$\to$$(S)

**Answer:** A

<details><summary>Solution</summary>

(A) We have $${(x - 3)^2}{{dy} \over {dx}} + y = 0$$

$$\int {{{dx} \over {{{(x - 3)}^2}}} =  - \int {{{dy} \over y}} } $$

$$ \Rightarrow {1 \over {x - 3}} = \ln |y| + c$$

So the domain is $$R \to \{ 3\} $$.

(B) On substituting $$x = t + 3$$, we get

$$\int\limits_{ - 2}^2 {(t + 2)(t + 1)t(t - 1)(t - 2)dt = \int\limits_{ - 2}^2 {t({t^2} - 1)({t^2} - 4)dt = 0} } $$ (being odd function)

(C) $$f(x) = {5 \over 4} - {\left( {\sin x - {1 \over 2}} \right)^2}$$

The maximum value occurs when $$\sin x = 1/2$$.

(D) $$f'(x) > 0$$ if $$\cos x > \sin x$$.

</details>

---

### Q260. (JEE MAIN 2008 · medium)

The solution of the differential equation 

$${{dy} \over {dx}} = {{x + y} \over x}$$ satisfying the condition $$y(1)=1$$ is :

A. $$y = \ln x + x$$
B. $$y = x\ln x + {x^2}$$
C. $$y = x{e^{\left( {x - 1} \right)}}\,$$
D. $$y = x\,\ln x + x$$

**Answer:** D

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {{x + y} \over x} = 1 + {y \over x}$$

Putting $$y=$$ $$vx$$ 

and $${{dy} \over {dx}} = v + x{{dv} \over {dx}}$$

we get

$$v + x{{dv} \over {dx}} = 1 + v$$

$$ \Rightarrow \int {{{dx} \over x}}  = \int {dv} $$

$$ \Rightarrow v = \ln {\mkern 1mu} x + c$$

$$ \Rightarrow y = x\ln x + cx$$ 

As $$\,\,\,\,y\left( 1 \right) = 1$$

$$\therefore$$ $$c=1$$ 

So solution is $$y=xlnx+x$$

</details>

---

### Q261. (JEE ADVANCED 2008 · medium)

Let a solution $$y=y(x)$$ of the differential equation,

 $$x\sqrt {{x^2} - 1} \,\,dy - y\sqrt {{y^2} - 1} \,dx = 0$$ satify $$y\left( 2 \right) = {2 \over {\sqrt 3 }}.$$ 
**STATEMENT-1 :** $$y\left( x \right) = \sec \left( {{{\sec }^{ - 1}}x - {\pi  \over 6}} \right)$$ and 

**STATEMENT-2 :** $$y\left( x \right)$$ given by $${1 \over y} = {{2\sqrt 3 } \over x} - \sqrt {1 - {1 \over {{x^2}}}} $$

A. STATEMENT-1 is True, STATEMENT-2 is True;STATEMENT-2 is a correct explanation for STATEMENT-1
B. STATEMENT-1 is True, STATEMENT-2 is True;STATEMENT-2 is **NOT** a correct explanation for STATEMENT-1
C. STATEMENT-1 is True, STATEMENT-2 is False
D. STATEMENT-1 is False , STATEMENT-2 is True

**Answer:** C

<details><summary>Solution</summary>

The given differential equation is

$$x\sqrt {{x^2} - 1} dy - y\sqrt {{y^2} - 1} dx = 0$$

$$ = \int {{{dy} \over {y\sqrt {{y^2} - 1} }} = \int {{{dx} \over {x\sqrt {{x^2} - 1} }}} } $$

$$ \Rightarrow {\sec ^{ - 1}}y = {\sec ^{ - 1}}x + c$$

$$y = \sec [{\sec ^{ - 1}}x + C]$$ [$$\because$$ $$y(2) = {2 \over {\sqrt 3 }}$$]

$${2 \over {\sqrt 3 }} = \sec ({\sec ^{ - 1}}2 + C)$$

$$ = {\sec ^{ - 1}}{2 \over {\sqrt 3 }} - {\sec ^{ - 1}}2 = C$$

$$C = {\pi  \over 6} - {\pi  \over 3} = {{ - \pi } \over 6}$$ [$$\therefore$$ $$y = \sec \left[ {{{\sec }^{ - 1}}x - {\pi  \over 6}} \right]$$]

Statement 1 is true

Also, $${1 \over y} = \cos \left[ {\cos  - {\pi  \over x} - {\pi  \over 6}} \right]$$

$$\cos \left( {{{\cos }^{ - 1}}{1 \over x}} \right)\cos {\pi  \over 6} + \sin ({\cos ^{ - 1}}{1 \over x})\sin {\pi  \over 6}$$

$$ = {1 \over y} = {{\sqrt 3 } \over {2x}} + {1 \over 2}\sqrt {1 - {1 \over {{x^2}}}} $$

$$\therefore$$ Statement 2 is false.

</details>

---

### Q262. (JEE MAIN 2007 · medium)

The differential equation of all circles passing through the origin and having their centres on the $$x$$-axis is :

A. $${y^2} = {x^2} + 2xy{{dy} \over {dx}}$$
B. $${y^2} = {x^2} - 2xy{{dy} \over {dx}}$$
C. $${x^2} = {y^2} + xy{{dy} \over {dx}}$$
D. $${x^2} = {y^2} + 3xy{{dy} \over {dx}}$$

**Answer:** A

<details><summary>Solution</summary>

General equation of circles passing through origin 

and having their centres on the $$x$$-axis is 

$${x^2} + {y^2} + 2gx = 0\,\,\,\,....\left( i \right)$$

On differentiating $$w.r.t.x,$$ we get

$$2x + 2y.{{dy} \over {dx}} + 2g = 0$$

$$ \Rightarrow g =  - \left( {x + y{{dy} \over {dx}}} \right)$$

$$\therefore$$ equation $$(i)$$ be 

$${x^2} + {y^2} + 2\left\{ { - \left( {x + y{{dy} \over {dx}}} \right)} \right\}x = 0$$

$$ \Rightarrow {x^2} + {y^2} - 2{x^2} - 2x{{dy} \over {dx}}.y = 0$$

$$ \Rightarrow {y^2} = {x^2} + 2xy{{dy} \over {dx}}$$

</details>

---

### Q263. (JEE ADVANCED 2007 · )

The differential equation $$\frac{d y}{d x}=\frac{\sqrt{1-y^{2}}}{y}$$ determines a family of circles with :

A. variable radii and a fixed centre at $$(0,1)$$
B. variable radii and a fixed centre at $$(0,-1)$$
C. fixed radius 1 and variable centres along the $$x$$-axis
D. fixed radius 1 and variable centres along the $$y$$-axis

**Answer:** C

<details><summary>Solution</summary>

Given, $$ \frac{d y}{d x}=\frac{\sqrt{1-y^{2}}}{y}$$

$$\Rightarrow \int \frac{y}{\sqrt{1-y^{2}}} d y=\int d x$$

$$\Rightarrow -\sqrt{1-y^{2}}=x+c \Rightarrow(x+c)^{2}+y^{2}=1$$

Here, centre $$(-c, 0)$$ and radius $$=1$$

</details>

---

### Q264. (JEE MAIN 2006 · medium)

The differential equation whose solution is $$A{x^2} + B{y^2} = 1$$ 

where $$A$$ and $$B$$ are arbitrary constants is of

A. second order and second degree
B. first  order and second degree
C. first order and first degree
D. second order and first degree

**Answer:** D

<details><summary>Solution</summary>

$$A{x^2} + B{y^2} = 1\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

$$Ax + by{{dy} \over {dx}} = 0\,\,\,\,\,\,\,\,\,\,\,\,...\left( 2 \right)$$

$$A + By{{{d^2}y} \over {d{x^2}}} + B{\left( {{{dy} \over {dx}}} \right)^2} = 0\,\,\,\,\,\,\,\,\,\,\,\,...\left( 3 \right)$$

From $$(2)$$ and $$(3)$$ 

$$x\left\{ { - By{{{d^2}y} \over {d{x^2}}} - B{{\left( {{{dy} \over {dx}}} \right)}^2}} \right\} + By{{dy} \over {dx}} = 0$$

Dividing both sides by $$-B,$$ we get 

$$ \Rightarrow xy{{{d^2}y} \over {d{x^2}}} + x{\left( {{{dy} \over {dx}}} \right)^2} - y{{dy} \over {dx}} = 0$$

Which is $$DE$$ of order $$2$$ and degree $$1.$$

</details>

---

### Q265. (JEE MAIN 2005 · medium)

The differential equation representing the family of curves $${y^2} = 2c\left( {x + \sqrt c } \right),$$ where $$c>0,$$ is a parameter, is of order and degree as follows:

A. order $$1,$$ degree $$2$$
B. order $$1,$$ degree $$1$$
C. order $$1,$$ degree $$3$$
D. order $$2,$$ degree $$2$$

**Answer:** C

<details><summary>Solution</summary>

$${y^2} = 2c\left( {x + \sqrt c } \right)\,\,\,\,\,\,\,\,\,\,...\left( i \right)$$

$$2yy' = 2c.1\,\,\,or\,\,\,yy' = c\,\,\,...\left( {ii} \right)$$

$$ \Rightarrow {y^2} = 2yy'\left( {x + \sqrt {yy'} } \right)$$

$$\left[ \, \right.$$ On putting value of $$c$$ from $$(ii)$$ in $$(i)$$ $$\left. \, \right]$$

On simplifying, we get 

$${\left( {y - 2xy'} \right)^2} = 4yy{'^3}\,\,\,\,\,\,\,\,\,...\left( {iii} \right)$$

Hence equation $$(iii)$$ is of order $$1$$ and degree $$3.$$

</details>

---

### Q266. (JEE MAIN 2005 · medium)

If $$x{{dy} \over {dx}} = y\left( {\log y - \log x + 1} \right),$$ then the solution of the equation is :

A. $$y\log \left( {{x \over y}} \right) = cx$$
B. $$x\log \left( {{y \over x}} \right) = cy$$
C. $$\log \left( {{y \over x}} \right) = cx$$
D. $$\log \left( {{x \over y}} \right) = cy$$

**Answer:** C

<details><summary>Solution</summary>

$${{xdy} \over {dx}} = y\left( {\log y - \log x + 1} \right)$$

$${{dy} \over {dx}} = {y \over x}\left( {\log \left( {{y \over x}} \right) + 1} \right)$$

Put $$\,\,\,\,y = vx$$

$${{dy} \over {dx}} = v + {{xdv} \over {dx}}$$

$$\,\,\,\,\,\,\,\,\,\,\, \Rightarrow v + {{xdv} \over {dx}} = v\left( {\log v + 1} \right)$$

$${{xdv} \over {dx}} = v\,\log \,v$$

$$\,\,\,\,\,\,\,\,\,\,\, \Rightarrow {{dv} \over {v\,\log \,v}} = {{dx} \over x}$$ 

Put $$\,\,\,\,\log \,v = z$$

$$ \Rightarrow {1 \over v}dv = dz$$

$$ \Rightarrow {{dz} \over x} = {{dx} \over x}$$

$$ \Rightarrow \ln \,z = \ln x + \ln \,c$$

$$x = cx\,\,\,\,$$ or $$\,\,\,\,\,\log v = cx\,\,\,$$ 

or $$\,\,\,\,$$ $$\log \left( {{y \over x}} \right) = cx.$$

</details>

---

### Q267. (JEE ADVANCED 2005 · medium)

The differential equation $${{dy} \over {dx}} = {{\sqrt {1 - {y^2}} } \over y}$$ determines a family of circles with

A. variable radii and a fixed centre at $$(0,1)$$
B. variable radii and a fixed centre at $$(0,-1)$$
C. fixed radius $$1$$ and variable centres along the $$x$$-axis.
D. fixed radius $$1$$ and variable centrs along the $$y$$-axis.

**Answer:** C

---

### Q268. (JEE ADVANCED 2005 · medium)

For the primitive integral equation $$ydx + {y^2}dy = x\,dy;$$ 

$$x \in R,\,\,y > 0,y = y\left( x \right),\,y\left( 1 \right) = 1,$$ then $$y(-3)$$ is

A. $$3$$
B. $$2$$
C. $$1$$
D. $$5$$

**Answer:** C

---

### Q269. (JEE ADVANCED 2005 · medium)

The solution of primitive integral equation $$\left( {{x^2} + {y^2}} \right)dy = xy$$

$$dx$$ is $$y=y(x),$$ If $$y(1)=1$$ and $$\left( {{x_0}} \right) = e$$, then $${{x_0}}$$ is equal to

A. $$\sqrt {2\left( {{e^2} - 1} \right)} $$
B. $$\sqrt {2\left( {{e^2} + 1} \right)} $$
C. $$\sqrt 3 \,e$$
D. $$\sqrt {{{2\left( {{e^2} + 1} \right)} \over 2}} $$

**Answer:** C

---

### Q270. (JEE ADVANCED 2005 · hard)

If $$y=y(x)$$ and it follows the relation $$x\cos \,y + y\,cos\,x = \pi $$ then $$y''(0)=$$

A. $$1$$
B. $$-1$$
C. $${\pi}$$
D. $$ - \pi $$

**Answer:** C

<details><summary>Solution</summary>

To find $$y''(0)$$, we need to differentiate the given equation twice with respect to $$x$$ and then substitute $$x=0$$. 

Differentiating the equation $$x\cos \,y + y\,cos\,x = \pi $$ with respect to $$x$$, we get:

$$ \cos\,y - x\sin\,y \cdot y' + y'\cos\,x - y\sin\,x = 0$$

Now, let's differentiate this equation again with respect to $$x$$:

$$- \sin\,y \cdot y' - \sin\,y \cdot y' - x\cos\,y \cdot (y')^2 - x\sin\,y \cdot y'' + y''\cos\,x - y'\sin\,x - y'\sin\,x - y\cos\,x = 0$$

Simplifying the equation, we get:

$$-2\sin\,y \cdot y' - x\cos\,y \cdot (y')^2 - x\sin\,y \cdot y'' + y''\cos\,x - 2y'\sin\,x - y\cos\,x = 0$$

Now, let's substitute $$x = 0$$ in the original equation and the first derivative equation. This will help us find the values of $$y(0)$$ and $$y'(0)$$ respectively:

From the original equation, $$x\cos \,y + y\,cos\,x = \pi$$, substituting $$x = 0$$, we get:

$$y(0) \cdot 1 = \pi$$

Therefore, $$y(0) = \pi$$.

Now, substituting $$x = 0$$ in the first derivative equation, we get:

$$ \cos\,y(0) + y'(0) \cdot 1 = 0$$

Substituting $$y(0) = \pi$$, we get:

$$ \cos \pi + y'(0) = 0$$

Therefore, $$y'(0) = 1$$.

Finally, let's substitute $$x = 0$$, $$y(0) = \pi$$, and $$y'(0) = 1$$ in the second derivative equation:

$$-2\sin\pi \cdot 1 - 0 \cdot \cos \pi \cdot (1)^2 - 0 \cdot \sin \pi \cdot y''(0) + y''(0)\cos 0 - 2 \cdot 1 \cdot \sin 0 - \pi \cdot \cos 0 = 0$$

Simplifying the equation, we get:

$$y''(0) - \pi = 0$$

Therefore, $$y''(0) = \pi$$.

</details>

---

### Q271. (JEE ADVANCED 2005 · hard)

If length of tangent at any point on the curve $$y=f(x)$$ intecepted between the point and the $$x$$-axis is length $$1.$$ Find the equation of the curve.


**Answer:** $$\log \left| {{{1 - \sqrt {1 - {y^2}} } \over y}} \right| + \sqrt {1 - {y^2}}  =  \pm x + c$$ 

---

### Q272. (JEE MAIN 2004 · medium)

Solution of the differential equation $$ydx + \left( {x + {x^2}y} \right)dy = 0$$ is

A. $$log$$ $$y=Cx$$
B. $$ - {1 \over {xy}} + \log y = C$$
C. $${1 \over {xy}} + \log y = C$$
D. $$ - {1 \over {xy}} = C$$

**Answer:** B

<details><summary>Solution</summary>

$$ydx + \left( {x + {x^2}y} \right)dy = 0$$

$$ \Rightarrow {{dx} \over {dy}} =  - {x \over y} - {x^2}$$

$$ \Rightarrow {{dx} \over {dy}} + {x \over y} =  - {x^2},$$

It is Bernoullis form. Divide by $${x^2}$$

$${x^{ - 2}}{{dx} \over {dy}} + {x^{ - 1}}\left( {{1 \over y}} \right) =  - 1.$$

put $${x^{ - 1}} = t,\,\, - {x^{ - 2}}{{dx} \over {dy}} = {{dt} \over {dy}}$$

We get, $$ - {{dt} \over {dy}} + t\left( {{1 \over y}} \right) =  - 1$$

$$ \Rightarrow {{dt} \over {dy}} - \left( {{1 \over y}} \right)t = 1$$

It is linear in $$t.$$ 

Integrating factor 

$$ = {e^{\int { - {1 \over y}dy} }} = {e^{ - \log y}} = {y^{ - 1}}$$

$$\therefore$$ Solution is 

$$t\left( {{y^{ - 1}}} \right) = \int {\left( {{y^{ - 1}}} \right)} dy + c$$

$$ \Rightarrow {1 \over x}.{1 \over y} = \log y + c$$

$$ \Rightarrow \log y - {1 \over {xy}} = c$$

</details>

---

### Q273. (JEE MAIN 2004 · medium)

The differential equation for the family of circle $${x^2} + {y^2} - 2ay = 0,$$ where a is an arbitrary constant is :

A. $$\left( {{x^2} + {y^2}} \right)y' = 2xy$$
B. $$2\left( {{x^2} + {y^2}} \right)y' = xy$$
C. $$\left( {{x^2} - {y^2}} \right)y' =2 xy$$
D. $$2\left( {{x^2} - {y^2}} \right)y' = xy$$

**Answer:** C

<details><summary>Solution</summary>

$${x^2} + {y^2} - 2ay = 0\,\,\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

Differentiate, 

$$2x + 2y{{dy} \over {dx}} - 2a{{dy} \over {dx}} = 0$$ 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\, \Rightarrow a = {{x + yy'} \over {y'}}$$

Put in $$(1),$$ $${x^2} + {y^2} - 2\left( {{{x + yy'} \over {y'}}} \right) = y = 0$$

$$ \Rightarrow \left( {{x^2} + {y^2}} \right)y' - 2xy - 2{y^2}y' = 0$$

$$ \Rightarrow \left( {{x^2} - {y^2}} \right)y' = 2xy$$

</details>

---

### Q274. (JEE ADVANCED 2004 · easy)

If $$y=y(x)$$ and $${{2 + \sin x} \over {y + 1}}\left( {{{dy} \over {dx}}} \right) =  - \cos x,y\left( 0 \right) = 1,$$ 

 then $$y\left( {{\pi  \over 2}} \right)$$ equals

A. $$1/3$$
B. $$2/3$$
C. $$-1/3$$
D. $$1$$

**Answer:** A

---

### Q275. (JEE ADVANCED 2004 · hard)

A curve $$'C''$$ passes through $$(2,0)$$ and the slope at $$(x,y|)$$ as $$\,{{{{\left( {x + 1} \right)}^2} + \left( {y - 3} \right)} \over {x + 3}}$$. Find the equation of the curve. Find the area bounded by curve and $$x$$-axis in fourth quadrant.


**Answer:** $${4 \over 3}$$ sq. units

---

### Q276. (JEE MAIN 2003 · easy)

The degree and order of the differential equation of the family of all parabolas whose axis is $$x$$-axis, are respectively.

A. $$2, 3$$
B. $$2,1$$
C. $$1,2$$
D. $$3,2.$$

**Answer:** C

<details><summary>Solution</summary>

General equation of parabola whose axis is along X-axis

$${y^2} = 4a\left( {x - h} \right)$$

Differentiating with respect to x, we get

$$2y{y_1} = 4a$$

$$ \Rightarrow y{y_1} = 2a$$ 

Again differentiating with respect to x, we get

$$ \Rightarrow {y_1}^2 + y{y_2} = 0$$

Degree $$=1,$$ order $$=2.$$

</details>

---

### Q277. (JEE MAIN 2003 · medium)

The solution of the differential equation 

$$\left( {1 + {y^2}} \right) + \left( {x - {e^{{{\tan }^{ - 1}}y}}} \right){{dy} \over {dx}} = 0,$$ is :

A. $$x{e^{2{{\tan }^{ - 1}}y}} = {e^{{{\tan }^{ - 1}}y}} + k$$
B. $$\left( {x - 2} \right) = k{e^{2{{\tan }^{ - 1}}y}}$$
C. $$2x{e^{{{\tan }^{ - 1}}y}} = {e^{2{{\tan }^{ - 1}}y}} + k$$
D. $$x{e^{{{\tan }^{ - 1}}y}} = {\tan ^{ - 1}}y + k$$

**Answer:** C

<details><summary>Solution</summary>

$$\left( {1 + {y^2}} \right) + \left( {x - {e^{{{\tan }^{ - 1}}y}}} \right){{dy} \over {dx}} = 0$$

$$ \Rightarrow {{dx} \over {dy}} + {x \over {\left( {1 + {y^2}} \right)}} = {{{e^{{{\tan }^{ - 1}}y}}} \over {\left( {1 + {y^2}} \right)}}$$

$$I.F = e{}^{\int {{1 \over {\left( {1 + {y^2}} \right)}}dy} } = {e^{{{\tan }^{ - 1}}y}}$$

$$x\left( {{e^{{{\tan }^{ - 1}}y}}} \right) = \int {{{{e^{{{\tan }^{ - 1}}y}}} \over {1 + {y^2}}}} {e^{{{\tan }^{ - 1}}y}}\,dy$$

$$x\left( {{e^{{{\tan }^{ - 1}}y}}} \right) = {{{e^{2{{\tan }^{ - 1}}y}}} \over 2} + C$$

$$\therefore$$ $$\,\,\,\,\,2x{e^{{{\tan }^{ - 1}}y}} = {e^{2{{\tan }^{ - 1}}y}} + k$$

</details>

---

### Q278. (JEE ADVANCED 2003 · medium)

If $$y(t)$$ is a solution of $$\left( {1 + t} \right){{dy} \over {dt}} - ty = 1$$ and $$y\left( 0 \right) =  - 1,$$ then $$y(1)$$ is equal to

A. $$ - 1/2$$
B. $$e+1/2$$
C. $$e-1/2$$
D. $$  1/2$$

**Answer:** A

---

### Q279. (JEE ADVANCED 2003 · medium)

A right circular cone with radius $$R$$ and height $$H$$ contains a liquid which eveporates at a rate proportional to its surface area in contact with air (proportionality constant $$ = k > 0$$. Find the time after which the come is empty.


**Answer:** $${\raise0.5ex\hbox{$\scriptstyle H$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle K$}}$$ 

---

### Q280. (JEE MAIN 2002 · easy)

The solution of the equation $$\,{{{d^2}y} \over {d{x^2}}} = {e^{ - 2x}}$$

A. $${{{e^{ - 2x}}} \over 4}$$
B. $${{{e^{ - 2x}}} \over 4} + cx + d$$
C. $${1 \over 4}{e^{ - 2x}} + c{x^2} + d$$
D. $$\,{1 \over 4}{e^{ - 4x}} + cx + d$$

**Answer:** B

<details><summary>Solution</summary>

$${{{a^2}y} \over {d{x^2}}} = {e^{ - 2x}};{\mkern 1mu} $$

$${{dy} \over {dx}} = {{{e^{ - 2x}}} \over { - 2}} + c;$$

$$y = {{{e^{ - 2x}}} \over 4} + cx + d$$

</details>

---

### Q281. (JEE MAIN 2002 · easy)

The order and degree of the differential equation 

$$\,{\left( {1 + 3{{dy} \over {dx}}} \right)^{2/3}} = 4{{{d^3}y} \over {d{x^3}}}$$ are

A. $$\left( {1,{2 \over 3}} \right)$$
B. $$(3, 1)$$
C. $$(3,3)$$
D. $$(1,2)$$

**Answer:** C

<details><summary>Solution</summary>

$${\left( {1 + 3{{d\,y} \over {d\,x}}} \right)^2} =$$ (4)^{3}$${\left( {{{{d^3}y} \over {d\,{x^3}}}} \right)^3}$$

$$ \Rightarrow {\left( {1 + 3{{d\,y} \over {d\,x}}} \right)^2} = 16{\left( {{{{d^3}y} \over {d\,{x^3}}}} \right)^3}$$

$$ \therefore $$ Order = 3 and Degree = 3

</details>

---

### Q282. (JEE ADVANCED 2001 · hard)

A hemispherical tank of radius $$2$$ metres is initially full of water and has an outlet of $$12$$ cm^{2} cross-sectional area at the bottom. The outlet is opened at some instant. The flow through the outlet is according to the law $$v(t)=0.6$$ $$\sqrt {2gh\left( t \right),} $$ where $$v(t)$$ and $$h(t)$$ are respectively the velocity of the flow through the outlet and the height of water level above the outlet at time $$t,$$ and $$g$$ is the acceleration due to gravity. Find the time it takes to empty the tank. (Hint: From a differential equation by relasing the decreases of water level to the outflow).


**Answer:** $${{14\pi } \over {27\sqrt g }}{\left( {10} \right)^5}$$ 

---

### Q283. (JEE ADVANCED 2000 · easy)

If $${x^2} + {y^2} = 1,$$ then

A. $$yy'' - 2{\left( {y'} \right)^2} + 1 = 0$$
B. $$yy'' + {\left( {y'} \right)^2} + 1 = 0$$
C. $$yy'' + {\left( {y'} \right)^2} - 1 = 0$$
D. $$yy'' + 2{\left( {y'} \right)^2} + 1 = 0$$

**Answer:** B

---

### Q284. (JEE ADVANCED 1999 · easy)

A solution of the differential equation 

$${\left( {{{dy} \over {dx}}} \right)^2} - x{{dy} \over {dx}} + y = 0$$ is

A. $$y=2$$
B. $$y=2x$$
C. $$y=2x-4$$
D. $$y = 2{x^2} - 4$$

**Answer:** C

---

### Q285. (JEE ADVANCED 1999 · medium)

The differential equation representing the family of curves 

$${y^2} = 2c\left( {x + \sqrt c } \right),$$ where $$c$$ is a positive parameter, is of

A. order $$1$$
B. order $$2$$
C. degree $$3$$
D. degree $$4$$

**Answer:** A

---

### Q286. (JEE ADVANCED 1998 · easy)

The order of the differential equation whose general solution is given by

$$y = \left( {{C_1} + {C_2}} \right)\cos \left( {x + {C_3}} \right) - {C_4}{e^{x + {C_5}}},$$ where

 $${C_1},{C_2},{C_3},{C_4},{C_5},$$ are arbitrary constants, is

A. $$5$$
B. $$4$$
C. $$3$$
D. $$2$$

**Answer:** C

---

### Q287. (JEE ADVANCED 1997 · medium)

Let $$u(x)$$ and $$v(x)$$ satisfy the differential equation $${{du} \over {dx}} + p\left( x \right)u = f\left( x \right)$$ and $${{dv} \over {dx}} + p\left( x \right)v = g\left( x \right),$$ where $$p(x) f(x)$$ and $$g(x)$$ are continuous functions. If $$u\left( {{x_1}} \right) > v\left( {{x_1}} \right)$$ for some $${{x_1}}$$ and $$f(x)>g(x)$$ for all $$x > {x_1},$$ prove that any point $$(x,y)$$ where $$x > {x_1},$$ does not satisfy the equations $$y=u(x)$$ and $$y=v(x)$$


**Answer:** Solve it

---

### Q288. (JEE ADVANCED 1996 · hard)

Determine the equation of the curve passing through the origin, in the form $$y=f(x),$$ which satisfies the differential equation $${{dy} \over {dx}} = \sin \left( {10x + 6y} \right).\,$$


**Answer:** $$y = {1 \over 3}\left[ {{{\tan }^{ - 1}}\left( {{{5\tan 4x} \over {4 - 3\tan 4x}}} \right) - 5x} \right]$$ 

---

### Q289. (JEE ADVANCED 1995 · hard)

Let $$y=f(x)$$ be a curve passing through $$(1,1)$$ such that the triangle formed by the coordinate axes and the tangent at any point of the curve lies in the first quadrant and has area $$2.$$ From the differential equation and determine all such possible curves.


**Answer:** $$x+y=2$$ 
<br>and $$xy=1,x,y&gt;0$$

---

### Q290. (JEE ADVANCED 1994 · hard)

A normal is drawn at a point $$P(x,y)$$ of a curve. It meets the $$x$$-axis at $$Q.$$ If $$PQ$$ is of constant length $$k,$$ then show that the differential equation describing such curves is $$y = {{dy} \over {dx}} =  \pm \sqrt {{k^2} - {y^2}} $$ 
Find the equation of such a curve passing through $$(0,k).$$


**Answer:** Solve it.

---

### Q291. (JEE ADVANCED 1983 · medium)

If $$\left( {a + bx} \right){e^{y/x}} = x,$$ then prove that $${x^3}{{{d^2}y} \over {d{x^2}}} = {\left( {x{{dy} \over {dx}} - y} \right)^2}$$


**Answer:** Solve it.

---

# Differential Equations

> When a bank account grows at 5% of *whatever it currently holds*, or a hot cup of coffee cools at a rate proportional to *how hot it still is*, you don't know the function yet — but you know an equation linking the function to its own derivative. Solving that equation reconstructs the whole story from the rule of change. That's a differential equation, and it's how physics writes every law of nature.

**Prerequisites:** [[math-15-integrals]]

## The big idea

So far calculus has gone *forward*: hand me a function $y=f(x)$, I'll hand you its derivative $\frac{dy}{dx}$. A **differential equation** runs the movie *backward*. You're given a relationship involving $y$ and its derivatives — like $\frac{dy}{dx} = 0.05\,y$ — and asked: **which function $y(x)$ makes this true?**

The reason this matters everywhere is that nature almost never tells you a quantity directly. It tells you its *rate of change*. Newton's law $F=ma$ is really $m\frac{d^2x}{dt^2} = F$. Radioactive decay says $\frac{dN}{dt} = -\lambda N$. Population growth, RC circuits, [[phy-13-shm]], cooling — all are *rules about derivatives*, and "solving" them means integrating your way back to the actual function.

The deep point: where an algebraic equation like $x^2-3x+2=0$ has *numbers* for solutions, a differential equation has **functions** for solutions — and usually a whole *family* of them, one for each value of an integration constant. Pinning down a specific member needs an extra fact (an "initial condition"). Integration is the engine; this chapter is integration with a purpose.

## Build-up

### What counts as a differential equation

An **ordinary differential equation (ODE)** is any equation involving an unknown function $y(x)$ and one or more of its derivatives $y', y'', \dots$ with respect to a *single* independent variable. ("Ordinary" because there's just one independent variable; equations with partial derivatives in several variables are *partial* DEs, outside JEE scope.) Examples:

$$\frac{dy}{dx} = e^x, \qquad \frac{d^2y}{dx^2}+y=0, \qquad \left(\frac{dy}{dx}\right)^2 + y = \sin x.$$

We'll write derivatives as $y' = \frac{dy}{dx}$, $y'' = \frac{d^2y}{dx^2}$, and so on.

### Order and degree — the size of an equation

**Order** = the order of the *highest* derivative present.

$$\frac{dy}{dx}=e^x \ (\text{order }1), \quad \frac{d^2y}{dx^2}+y=0 \ (\text{order }2), \quad \frac{d^3y}{dx^3}+x\left(\frac{d^2y}{dx^2}\right)^3=0 \ (\text{order }3).$$

**Degree** = the power of the highest-order derivative — **but only after the equation is written as a polynomial in all its derivatives**. If it can't be made polynomial in the derivatives (because a derivative sits inside $\sin$, $\log$, $e^{(\cdot)}$, a root, or a fraction), the degree is **not defined**.

- $\left(\dfrac{d^3y}{dx^3}\right) + 2\left(\dfrac{d^2y}{dx^2}\right)^2 - \dfrac{dy}{dx} + y = 0$ — polynomial in the derivatives, highest-order derivative $y'''$ appears to power $1$, so **order 3, degree 1**.
- $\dfrac{dy}{dx} + \sin\!\left(\dfrac{dy}{dx}\right)=0$ — $y'$ trapped inside $\sin$, **degree not defined**.

> **Trick that wins marks:** before reading off the degree, *clear all roots and fractions of derivatives*. From $\frac{dy}{dx} = \sqrt{1+\left(\frac{d^2y}{dx^2}\right)}$ square first: $\left(\frac{dy}{dx}\right)^2 = 1 + y''$. Highest-order derivative $y''$ has power $1 \Rightarrow$ **order 2, degree 1**.

Order and degree (when defined) are always **positive integers**.

### Solutions: general and particular

A **solution** of an ODE is a function $y=\phi(x)$ that satisfies it when substituted in. To check a claimed solution, just differentiate and plug in. For instance $y = a\cos x + b\sin x$ solves $y''+y=0$ for *any* constants $a,b$: differentiate twice to get $y''=-a\cos x - b\sin x = -y$. Done.

That $y = a\cos x + b\sin x$ carries **two arbitrary constants** is no accident:

> **An $n$-th order differential equation has a general solution containing exactly $n$ arbitrary constants.** Each integration introduces one constant, and you integrate $n$ times.

- The **general solution** is the one with the full complement of $n$ arbitrary constants — it represents a whole *family of curves*.
- A **particular solution** fixes those constants using given conditions (e.g. "$y=1$ when $x=0$").

This builds directly on [[math-15-integrals]]: solving $\frac{dy}{dx}=g(x)$ is just $y=\int g(x)\,dx + C$ — the indefinite integral *is* the simplest differential equation, and its $+C$ is the one arbitrary constant of a first-order equation.

### Formation — going from a family of curves to its equation

The reverse task: given a family of curves with $n$ arbitrary constants, find the $n$-th order ODE it satisfies. **Method: differentiate $n$ times, then eliminate all $n$ constants** using the original equation and its derivatives.

Take the family of all circles centred on the $x$-axis: $x^2 + (y-c)^2 = r^2$? No — let's do a cleaner one with one constant. The family $y = mx$ (all lines through the origin) has *one* constant $m$. Differentiate: $\frac{dy}{dx}=m$. Eliminate $m$ by substituting back: $y = \frac{dy}{dx}\cdot x$, i.e. $x\frac{dy}{dx}=y$. That's the first-order ODE of the family.

Two-constant example: $y = a\sin x + b\cos x$. Differentiate twice: $y'' = -a\sin x - b\cos x = -y$, so $y''+y=0$ — no $a,b$ left to eliminate, and order $2$ matches the two constants. The relation between this and [[math-10-straight-lines]] / [[math-11-circles]] is direct: every geometric family of curves *is* the general solution of some ODE.

### First-order, first-degree ODEs: the three workhorses

Almost all of JEE lives in equations of the form $\frac{dy}{dx}=F(x,y)$ (order 1, degree 1). There are three solving techniques, and the *first skill is recognising which one applies*.

#### (1) Variables separable

If you can algebraically rearrange so that everything in $x$ (and $dx$) is on one side and everything in $y$ (and $dy$) on the other:

$$\frac{dy}{dx}=g(x)\,h(y) \;\Longrightarrow\; \frac{dy}{h(y)} = g(x)\,dx \;\Longrightarrow\; \int\frac{dy}{h(y)} = \int g(x)\,dx + C.$$

Integrate each side independently and you're done. **This is the default — always test separability first.** For example $\frac{dy}{dx}=\frac{1+y^2}{1+x^2}$ separates to $\frac{dy}{1+y^2}=\frac{dx}{1+x^2}$, giving $\tan^{-1}y = \tan^{-1}x + C$ (the [[math-09-inverse-trig]] integrals you already know).

A small but vital variant: equations **reducible to separable** by a substitution. The classic is $\frac{dy}{dx}=f(ax+by+c)$: put $v=ax+by+c$, so $\frac{dv}{dx}=a+b\frac{dy}{dx}=a+b\,f(v)$, which *is* separable in $v$ and $x$.

#### (2) Homogeneous equations

A function $F(x,y)$ is **homogeneous of degree $n$** if scaling both inputs scales the output by $\lambda^n$:

$$F(\lambda x, \lambda y) = \lambda^n F(x,y).$$

An equation $\frac{dy}{dx}=F(x,y)$ is **homogeneous** when $F$ is homogeneous of degree **zero** — equivalently, $F$ depends on $x,y$ only through the ratio $\frac{y}{x}$, so it can be written $\frac{dy}{dx}=g\!\left(\frac{y}{x}\right)$. (Degree zero means scaling both $x$ and $y$ by the same factor leaves $F$ unchanged — which is exactly what happens when $F$ only ever sees the ratio $\frac{y}{x}$, since that ratio doesn't notice an overall scaling.) (A quick test: every term in numerator and denominator has the same total degree, e.g. $\frac{dy}{dx}=\frac{x^2+y^2}{2xy}$.)

**Substitute $y=vx$**, so $\frac{dy}{dx}=v+x\frac{dv}{dx}$. The equation becomes

$$v + x\frac{dv}{dx}=g(v) \;\Longrightarrow\; x\frac{dv}{dx}=g(v)-v \;\Longrightarrow\; \frac{dv}{g(v)-v}=\frac{dx}{x},$$

which **is now separable**. Integrate, then replace $v=\frac{y}{x}$. (If $x$ is the messier variable, instead write $\frac{dx}{dy}=h\!\left(\frac{x}{y}\right)$ and put $x=vy$.)

#### (3) Linear first-order equations — the integrating factor

A **linear** first-order ODE has the form

$$\boxed{\;\frac{dy}{dx}+P(x)\,y = Q(x)\;}$$

where $P,Q$ are functions of $x$ alone (or constants), and crucially $y$ and $\frac{dy}{dx}$ appear only to the **first power**, never multiplied together, never inside a nonlinear function.

The trick is to multiply through by a cleverly chosen **integrating factor** $\mu(x)$ that turns the messy left side into a single neat derivative we can undo by integrating — specifically, into the derivative of a product $(\mu y)'$. We want $\mu y' + \mu P y = (\mu y)'$. Since $(\mu y)' = \mu y' + \mu' y$, matching gives $\mu' = \mu P$, i.e. $\frac{\mu'}{\mu}=P$, so $\ln\mu = \int P\,dx$ and

$$\mu(x) = e^{\int P\,dx} \quad(\text{the I.F.}).$$

After multiplying, the equation reads $\frac{d}{dx}\big(y\,\mu\big) = Q\,\mu$, and integrating both sides:

$$\boxed{\; y\cdot e^{\int P\,dx} = \int Q\, e^{\int P\,dx}\,dx + C \;}$$

**Steps:** (i) force the equation into $y'+Py=Q$ form; (ii) compute $\text{I.F.}=e^{\int P\,dx}$; (iii) write $y\cdot(\text{I.F.}) = \int Q\cdot(\text{I.F.})\,dx + C$. The symmetric form $\frac{dx}{dy}+P_1(y)\,x=Q_1(y)$ (linear *in $x$*) is solved identically with $\text{I.F.}=e^{\int P_1\,dy}$ — recognising *which variable* is the linear one is a frequent JEE twist.

### Applications: growth, decay, and geometry

The phrase "rate proportional to amount" always means $\frac{dN}{dt}=kN$, separable to $N=N_0e^{kt}$ — exponential growth ($k>0$, like compound interest or bacteria) or decay ($k<0$, like radioactivity, echoing the half-life logic of [[phy-27-nuclei]]). In geometry, "slope of the tangent at $(x,y)$ is …" translates directly to $\frac{dy}{dx}=\dots$, and you solve for the curve passing through a given point — the same tangent-slope idea from [[math-14-differentiation-aod]], now run in reverse to *find* the curve. Newton's law of cooling, $\frac{dT}{dt}=-k(T-T_s)$, is separable and gives the exponential approach to room temperature.

## Worked examples

**Example 1 — order and degree.** Find the order and degree of
$$\left(\frac{d^2y}{dx^2}\right)^3 + \left(\frac{dy}{dx}\right)^2 + \sin\!\left(\frac{dy}{dx}\right) + 1 = 0.$$

Highest derivative is $y''$, so **order 2**. But $y'$ appears inside $\sin(\cdot)$, so the equation is *not* a polynomial in its derivatives — **degree not defined**. (Trap: students see the cube on $y''$ and answer "degree 3." The $\sin(y')$ term forbids any degree.)

**Example 2 — separable with an initial condition.** Solve $\frac{dy}{dx}=-4xy^2$ given $y=1$ when $x=0$.

Separate (valid where $y\ne0$): $\dfrac{dy}{y^2}=-4x\,dx$. Integrate: $-\dfrac{1}{y}=-2x^2+C$. Apply $x=0,\,y=1$: $-1 = 0 + C \Rightarrow C=-1$. So $-\frac1y = -2x^2-1$, giving
$$y=\frac{1}{2x^2+1}.$$

**Example 3 — homogeneous.** Solve $(x-y)\,\dfrac{dy}{dx}=x+2y$.

Write $\frac{dy}{dx}=\frac{x+2y}{x-y}$. Numerator and denominator are both degree 1, so it's homogeneous. Put $y=vx$, $\frac{dy}{dx}=v+x\frac{dv}{dx}$:
$$v+x\frac{dv}{dx}=\frac{1+2v}{1-v}\;\Longrightarrow\; x\frac{dv}{dx}=\frac{1+2v}{1-v}-v=\frac{v^2+v+1}{1-v}.$$
Separate: $\dfrac{1-v}{v^2+v+1}\,dv=\dfrac{dx}{x}$, i.e. $\dfrac{v-1}{v^2+v+1}\,dv = -\dfrac{dx}{x}$. The left integral (split into the $\frac{2v+1}{2}$ piece plus a constant over the completed-square denominator) gives
$$\tfrac12\ln(v^2+v+1) - \sqrt3\,\tan^{-1}\!\frac{2v+1}{\sqrt3} = -\ln|x| + C_1.$$
Replacing $v=\frac{y}{x}$ and tidying yields the general solution
$$\ln\big(x^2+xy+y^2\big) = 2\sqrt{3}\,\tan^{-1}\!\frac{x+2y}{\sqrt3\,x} + C.$$
The point isn't the final clutter — it's that $y=vx$ *reliably* converts homogeneous to separable.

**Example 4 — linear, integrating factor.** Solve $x\dfrac{dy}{dx}+2y = x^2$, $\;x\ne0$.

Divide by $x$ to reach standard form: $\frac{dy}{dx}+\frac{2}{x}\,y = x$. Here $P=\frac2x$, $Q=x$.
$$\text{I.F.}=e^{\int \frac2x\,dx}=e^{2\ln|x|}=x^2.$$
Then $y\cdot x^2 = \int x\cdot x^2\,dx + C = \int x^3\,dx + C = \frac{x^4}{4}+C$, so
$$y=\frac{x^2}{4}+\frac{C}{x^2}.$$
Check: this is the family of all solutions; one initial condition would pin down $C$.

## Common traps

- **Degree before polynomial form.** Never read off the degree while a derivative sits inside $\sin/\cos/\log/e^{(\cdot)}$ or under a root — clear roots first; if a transcendental wrapper remains, **degree is undefined**.
- **Forgetting the constant — or forgetting it's one constant per order.** A first-order ODE's general solution has exactly **one** arbitrary constant; an $n$-th order has $n$. Lose the $+C$ and a "general solution" silently becomes particular.
- **Misidentifying linear.** $\frac{dy}{dx}+Py=Q$ is linear; $\frac{dy}{dx}+Py^2=Q$ (Bernoulli-like) or $y\frac{dy}{dx}+\dots$ is **not** — don't reach for the I.F. The product $y\cdot y'$ or any power $y^2$ kills linearity.
- **Wrong variable is the linear one.** Some equations are nonlinear in $y$ but linear in $x$: rewrite as $\frac{dx}{dy}+P_1 x = Q_1$ and use $\text{I.F.}=e^{\int P_1\,dy}$.
- **Integrating factor sign/log slips.** $e^{\int P\,dx}$ — if $P=-1$, I.F. $=e^{-x}$, not $e^{x}$. And $e^{\int \frac{1}{x}dx}=e^{\ln|x|}=|x|$ (usually taken as $x$); don't drop the exponential-of-a-log simplification.
- **Dividing away a solution.** Separating $\frac{dy}{dx}=h(y)g(x)$ by dividing by $h(y)$ silently assumes $h(y)\ne0$; the roots of $h(y)=0$ are *also* (constant) solutions. Note them when a boundary condition lands there.
- **Homogeneous vs. separable confusion.** Always try separation first; only reach for $y=vx$ when the equation is genuinely a function of $\frac{y}{x}$ and won't separate directly.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — State the order and degree of $\;\dfrac{d^2y}{dx^2}=\sqrt{1+\left(\dfrac{dy}{dx}\right)^2}\,.$</summary>

Square to remove the root: $\left(\frac{d^2y}{dx^2}\right)^2 = 1+\left(\frac{dy}{dx}\right)^2$. Highest derivative $y''$, power $2$. **Order 2, degree 2.** Why: degree is read off only *after* making the equation polynomial in derivatives.

</details>

<details class="check"><summary>Checkpoint 2 — Find the integrating factor of $\;\dfrac{dy}{dx}+y\tan x = \sec x.$</summary>

$P=\tan x$, so $\text{I.F.}=e^{\int \tan x\,dx}=e^{\ln|\sec x|}=\sec x$. Why: $\int\tan x\,dx=\ln|\sec x|$, and $e^{\ln(\cdot)}$ undoes the log.

</details>

<details class="check"><summary>Checkpoint 3 — How many arbitrary constants are in the general solution of a 4th-order ODE, and why?</summary>

**Four.** Why: solving an $n$-th order equation requires integrating $n$ times, and each integration contributes one independent arbitrary constant.

</details>

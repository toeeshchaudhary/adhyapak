# Area Under Curves — Previous-Year Questions

_170 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · hard)

Let $f:(1, \infty) \rightarrow \mathbf{R}$ be a function defined as $f(x)=\frac{x-1}{x+1}$. Let $f^{i+1}(x)=f\left(f^i(x)\right), i=1,2, \ldots, 25$, where $f^1(x)=f(x)$. If $g(x)+f^{26}(x)=0, x \in(1, \infty)$, then the area of the region bounded by the curves $y=g(x), 2 y=2 x-3, y=0$ and $x=4$ is :

A. $\frac{1}{8}+\log _{\mathrm{e}} 2$
B. $\frac{1}{4}+\log _{\mathrm{e}} 2$
C. $\frac{5}{6}+3 \log _e 2$
D. $\frac{5}{6}+\log _e 2$

**Answer:** A

<details><summary>Solution</summary>

We first focus on the orbit periodicity of $f^n(\boldsymbol{x})$ :

$$  f^1(x)=f(x)=\frac{x-1}{x+1} ; x \in(1, \infty) \ldots . . (i)  $$

$f^2(x)=f\left\{f^1(x)\right\}=f\{f(x)\}=f\left(\frac{x-1}{x+1}\right)=\frac{\left(\frac{x-1}{x+1}\right)-1}{\left(\frac{x-1}{x+1}\right)+1}=-\frac{2}{2 x}=-\frac{1}{x} ; x \in(1, \infty) \ldots . .(i i)$

$\boldsymbol{f}^3(\boldsymbol{x})=f\left\{\boldsymbol{f}^2(\boldsymbol{x})\right\}=f\left(-\frac{1}{\boldsymbol{x}}\right)=\frac{\left(-\frac{1}{\boldsymbol{x}}\right)-1}{\left(-\frac{1}{\boldsymbol{x}}\right)+1}=\frac{1+\boldsymbol{x}}{1-\boldsymbol{x}} ; \boldsymbol{x} \in(1, \infty) \ldots . .(\boldsymbol{i \boldsymbol { i i }})$

$f^4(x)=f\left\{f^3(x)\right\}=f\left(\frac{1+x}{1-x}\right)=\frac{\left(\frac{1+x}{1-x}\right)-1}{\left(\frac{1+x}{1-x}\right)+1}=\frac{2 x}{2}=x ; x \in(1, \infty) \ldots . .(i v)$

$$ f^5(x)=f\left\{f^4(x)\right\}=f(x)=\frac{x-1}{x+1} ; x \in(1, \infty) \ldots . . (v)$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mox97pa6/23a2aff3-bd8f-4df1-b208-d9fa3bf37610/7e7abde0-4b0c-11f1-8353-79c9d062302a/file-6y3zli1mox97pa7.png)

From the nature of table which completes the 25 iterations in 6 cycles with orbit periodicity 4 :

$$ f^{25}(x)=f(x)=f^1(x) \Rightarrow f^{26}(x)=f^2(x)=-\frac{1}{x} \ldots \ldots(v i) $$

Equation (vi) exactly identifies the function $\boldsymbol{g}(\boldsymbol{x})$ defined under SOW :

$$ \boldsymbol{g}(\boldsymbol{x})+\boldsymbol{f}^{26}(\boldsymbol{x})=0 \Rightarrow \boldsymbol{g}(\boldsymbol{x})=-\boldsymbol{f}^{26}(\boldsymbol{x})=\frac{1}{\boldsymbol{x}} \ldots \ldots(v i i) $$

Equation (vii) has identified the function $\boldsymbol{g}(\boldsymbol{x})$ and we can mathematically plot the bounded area between the curves :

![](https://app-content.cdn.examgoal.net/image/6y3zli1mox9affr/c1ed27dc-0ef6-4afe-8a0d-e143ca97ff39/ca4d4b70-4b0c-11f1-8353-79c9d062302a/file-6y3zli1mox9affs.png)

$$ \begin{array}{|l|l|l|l|} \hline g(x) & \text { Slant line } & \text { Horizontal line } & \text { Vertical line } \\ \hline \frac{1}{x} & y=x-\left(\frac{3}{2}\right) & X \text {-axis } & x=4 \\ \hline \end{array} $$

$$ \begin{array}{|l|l|l|l|l|} \hline \text { Pair } & \boldsymbol{g}(\boldsymbol{x}) & \text { Slant line } & \text { Feasible } & \text { Intersection Points } \\ \hline 1 & \frac{1}{\boldsymbol{x}} & \boldsymbol{y}=\boldsymbol{x}-\left(\frac{3}{2}\right) & \text { Yes } & \boldsymbol{A}, \boldsymbol{K} \\ \hline \end{array} $$

$\Rightarrow \frac{1}{x}=x-\left(\frac{3}{2}\right) \Rightarrow 2 x^2-3 x-2=0 \Rightarrow x=\left(2,-\frac{1}{2}\right) \Rightarrow y=\left(\frac{1}{2},-2\right)$

$$ \begin{array}{|l|l|l|l|l|} \hline \text { Intersections } & \boldsymbol{A} & \boldsymbol{K} & \text { Discarded point } & \text { Reason } \\ \hline \text { Coordinates } & \left(2, \frac{1}{2}\right) & \left(-\frac{1}{2},-2\right) & \boldsymbol{K} & \text { Falls outside the scope of bounded area } \\ \hline \end{array} $$

$$ \begin{array}{|l|l|l|l|l|} \hline \text { Pair } & \boldsymbol{g}(\boldsymbol{x}) & \text { Vertical line } & \text { Feasible } & \text { Intersection Points } \\ \hline 2 & \frac{1}{\boldsymbol{x}} & \boldsymbol{x}=4 & \text { Yes } & \boldsymbol{B} \\ \hline \end{array} $$

$\Rightarrow x=4 \Rightarrow y=0.25$

$$ \begin{array}{|l|l|} \hline \text { Intersection } & \boldsymbol{B} \\ \hline \text { Coordinate } & (4,0.25) \\ \hline \end{array} $$

$$ \begin{array}{|l|l|l|l|l|} \hline \text { Pair } & \text { Horizontal line } & \text { Vertical line } & \text { Feasible } & \text { Intersection point } \\ \hline 3 & \boldsymbol{X} \text {-axis } & \boldsymbol{x}=4 & \text { Yes } & \boldsymbol{C} \\ \hline \end{array} $$

$\Rightarrow x=4, y=0$

$$ \begin{array}{|l|l|} \hline \text { Intersection } & \boldsymbol{C} \\ \hline \text { Coordinate } & (4,0) \\ \hline \end{array} $$

$$ \begin{array}{|l|l|l|l|l|} \hline \text { Pair } & \text { Slant line } & \text { Horizontal line } & \text { Feasible } & \text { Intersection point } \\ \hline 4 & \boldsymbol{y}=x-\left(\frac{3}{2}\right) & X \text {-axis } & \text { Yes } & D \\ \hline \end{array} $$

$\Rightarrow \boldsymbol{y}=0 \Rightarrow \boldsymbol{x}=\frac{3}{2}$

$$ \begin{array}{|l|l|} \hline \text { Intersection } & \boldsymbol{D} \\ \hline \text { Coordinate } & \left(\frac{3}{2}, 0\right) \\ \hline \end{array} $$

  

    g(x)

    X-axis

    Feasible

    Intersection point

    Reason

  

  

    1/x

    y = 0

    No

    None

    X-axis is a horizontal asymptote to g(x)

  

  

    Slant line

    Vertical line

    Feasible

    Intersection point

    Reason

  

  

    y = x − (3/2)

    x = 4

    No

    (4, 5/2)

    Intersects much above B and outside the scope of bounded area

  

  

    Sides

    Left boundary

    Equation

    Top boundary

    Equation

    Right boundary

    Equation

    Bottom boundary

    Equation

  

  

    Curves

    Slant line

    y = x − (3/2)

    Rectangular Hyperbola

    y = 1/x

    Vertical line

    x = 4

    X-axis

    y = 0

  

  

    Vertices

    Top left

    Coordinates

    Top right

    Coordinates

    Bottom right

    Coordinates

    Bottom left

    Coordinates

  

  

    Points

    A

    A (2, 1/2)

    B

    B (4, 1/4)

    C

    C (4, 0)

    D

    D (3/2, 0)

  

We can visualize that both $\boldsymbol{A}$ and $\boldsymbol{D}$ lie on the slant line but $\boldsymbol{A}$ is ahead of $\boldsymbol{D}$ along the $\boldsymbol{X}$-axis. From $\boldsymbol{A}$ we can drop a ⟂ on the $\boldsymbol{X}$-axis at $\boldsymbol{M}$ to form a right angled $\boldsymbol{\Delta} \boldsymbol{A} \boldsymbol{M} \boldsymbol{D}$. From $\boldsymbol{A}$ and $\boldsymbol{D}$ the remaining area upto the vertical $\boldsymbol{x}=4$ lies under the rectangular hyperbola $g(x)=\frac{1}{x}$ :

$\begin{aligned} {\text { Area }}=\left(\frac{1}{2}\right) \cdot(\boldsymbol{D} \boldsymbol{M}) \cdot(\boldsymbol{A} \boldsymbol{M})+\int_2^4 \boldsymbol{g}(\boldsymbol{x}) \boldsymbol{d} \boldsymbol{x} & =\left(\frac{1}{2}\right) \cdot(2-1 \cdot 5) \cdot\left(\frac{1}{2}\right)+\int_2^4\left(\frac{1}{x}\right) d \boldsymbol{x} \\ & =\frac{1}{8}+[\ln |\boldsymbol{x}|]_2^4 \\ & =\frac{1}{8}+\ln 2\end{aligned}$

</details>

---

### Q2. (JEE MAIN 2026 · easy)

The area of the region $\left\{(x, y): x^2-8 x \leq y \leq-x\right\}$ is :

A. $\frac{343}{6}$
B. $\frac{637}{6}$
C. $ \frac{437}{6}$
D. $\frac{523}{6}$

**Answer:** A

<details><summary>Solution</summary>

For the region

$$ \{(x,y): x^2-8x \le y \le -x\}, $$

the lower curve is

$$ y=x^2-8x $$

and the upper curve is

$$ y=-x. $$

To find the area between the curves, we first find their points of intersection.

Set

$$ x^2-8x=-x $$

$$ x^2-7x=0 $$

$$ x(x-7)=0 $$

So, the curves intersect at

$$ x=0 \quad \text{and} \quad x=7. $$

Now, on the interval $[0,7]$, the line $y=-x$ lies above the parabola $y=x^2-8x$.

Hence, the required area is

$$ \text{Area}=\int_0^7 \left[(-x)-(x^2-8x)\right]dx. $$

Simplify the integrand:

$$ (-x)-(x^2-8x)=-x-x^2+8x=7x-x^2. $$

Therefore,

$$ \text{Area}=\int_0^7 (7x-x^2)\,dx. $$

Now integrate:

$$ \int (7x-x^2)\,dx=\frac{7x^2}{2}-\frac{x^3}{3}. $$

Applying the limits from $0$ to $7$:

$$ \text{Area}=\left[\frac{7x^2}{2}-\frac{x^3}{3}\right]_0^7 $$

$$ =\left(\frac{7\cdot 49}{2}-\frac{343}{3}\right)-0 $$

$$ =\frac{343}{2}-\frac{343}{3} $$

Taking LCM $6$:

$$ =\frac{1029-686}{6} =\frac{343}{6}. $$

Hence, the correct answer is

$$ \boxed{\frac{343}{6}} $$

So, the correct option is **A**.

</details>

---

### Q3. (JEE MAIN 2026 · medium)

The area of the region $\left\{(x, y): 0 \leq y \leq 6-x, y^2 \geq 4 x-3, x \geq 0\right\}$ is :

A. 8
B. 9
C. 12
D. 15

**Answer:** B

<details><summary>Solution</summary>

We need to find the area of the region

$$ \{(x,y): 0 \le y \le 6-x,\; y^2 \ge 4x-3,\; x \ge 0\}. $$

Let us understand each condition carefully.

1. From $0 \le y \le 6-x$

This means:

- $y \ge 0$, so the region lies above the $x$-axis.

- $y \le 6-x$, or

$$ x+y \le 6, $$

so the region lies below the line

$$ y=6-x. $$

2. From $y^2 \ge 4x-3$

Rewrite it in terms of $x$:

$$ 4x-3 \le y^2 $$

$$ 4x \le y^2+3 $$

$$ x \le \frac{y^2+3}{4}. $$

So the region lies to the left of the parabola

$$ x=\frac{y^2+3}{4}. $$

Also, we are given

$$ x \ge 0. $$

So for a fixed $y$, $x$ lies between $0$ and whichever is smaller:

$$ x=\frac{y^2+3}{4} \quad \text{and} \quad x=6-y. $$

So the horizontal width is

$$ 0 \le x \le \min\left(\frac{y^2+3}{4},\,6-y\right). $$

Now we find where these two curves intersect.

3. Point of intersection

Set

$$ \frac{y^2+3}{4}=6-y. $$

Multiply by $4$:

$$ y^2+3=24-4y $$

$$ y^2+4y-21=0 $$

$$ (y+7)(y-3)=0. $$

So,

$$ y=3 \quad \text{or} \quad y=-7. $$

Since $y \ge 0$, we take

$$ y=3. $$

Now compare the two right boundaries:

- For $0 \le y \le 3$, we have

$$ \frac{y^2+3}{4} \le 6-y, $$

so width is

$$ \frac{y^2+3}{4}. $$

- For $3 \le y \le 6$, we have

$$ 6-y \le \frac{y^2+3}{4}, $$

so width is

$$ 6-y. $$

Hence area is

$$ A=\int_0^3 \frac{y^2+3}{4}\,dy+\int_3^6 (6-y)\,dy. $$

4. Evaluate the integrals

First integral:

$$ \int_0^3 \frac{y^2+3}{4}\,dy = \frac14 \int_0^3 (y^2+3)\,dy $$

$$ = \frac14 \left[\frac{y^3}{3}+3y\right]_0^3 = \frac14 \left(\frac{27}{3}+9\right) = \frac14 (9+9) = \frac{18}{4} = \frac92. $$

Second integral:

$$ \int_3^6 (6-y)\,dy = \left[6y-\frac{y^2}{2}\right]_3^6 $$

$$ = \left(36-18\right)-\left(18-\frac92\right) = 18-\frac{27}{2} = \frac{9}{2}. $$

So total area is

$$ A=\frac92+\frac92=9. $$

Therefore, the correct answer is:

$$ \boxed{9} $$

So, **Option B** is correct.

</details>

---

### Q4. (JEE MAIN 2026 · hard)

Let $e$ be the base of natural logarithm and let $f:\{1,2,3,4\} \rightarrow\left\{1, e, e^2, e^3\right\}$ and $\mathrm{g}:\left\{1, e, e^2, e^3\right\} \rightarrow\left\{1, \frac{1}{2}, \frac{1}{3}, \frac{1}{4}\right\}$ be two bijective functions such that $f$ is strictly decreasing and $g$ is strictly increasing. If $\phi(x)=\left[f^{-1}\left\{g^{-1}\left(\frac{1}{2}\right)\right\}\right]^x$, then the area of the region $\mathrm{R}=\left\{(x, y): x^2 \leq y \leq \phi(x), 0 \leq x \leq 1\right\}$ is :

A. $\frac{3-\log _e(2)}{3 \log _e(2)}$
B. $$ \frac{1}{3 \log _e(2)} $$
C. $$ 3+\log _e(2) $$
D. $$ \frac{3+\log _e(2)}{2+\log _e(3)} $$

**Answer:** A

<details><summary>Solution</summary>

Since $f:\{1,2,3,4\}\to \{1,e,e^2,e^3\}$ is bijective and strictly decreasing, we match the largest element of the domain to the smallest element of the codomain.

So,

$$ f(1)=e^3,\quad f(2)=e^2,\quad f(3)=e,\quad f(4)=1 $$

Hence,

$$ f^{-1}(1)=4,\quad f^{-1}(e)=3,\quad f^{-1}(e^2)=2,\quad f^{-1}(e^3)=1 $$

Now $g:\{1,e,e^2,e^3\}\to \left\{1,\frac12,\frac13,\frac14\right\}$ is bijective and strictly increasing.

Since

$$ 1and

$$ \frac14for $g$ to be strictly increasing, we must assign:

$$ g(1)=\frac14,\quad g(e)=\frac13,\quad g(e^2)=\frac12,\quad g(e^3)=1 $$

Therefore,

$$ g^{-1}\left(\frac12\right)=e^2 $$

Now,

$$ f^{-1}\left(g^{-1}\left(\frac12\right)\right)=f^{-1}(e^2)=2 $$

So,

$$ \phi(x)=\left[f^{-1}\left\{g^{-1}\left(\frac12\right)\right\}\right]^x=2^x $$

Thus the region is

$$ R=\{(x,y):x^2\le y\le 2^x,\ 0\le x\le 1\} $$

Its area is

$$ \int_0^1 (2^x-x^2)\,dx $$

Now,

$$ \int 2^x\,dx=\frac{2^x}{\ln 2} $$

So,

$$ \int_0^1 2^x\,dx=\left[\frac{2^x}{\ln 2}\right]_0^1=\frac{2-1}{\ln 2}=\frac{1}{\ln 2} $$

Also,

$$ \int_0^1 x^2\,dx=\left[\frac{x^3}{3}\right]_0^1=\frac13 $$

Hence area

$$ =\frac{1}{\ln 2}-\frac13 $$

Taking LCM,

$$ =\frac{3-\ln 2}{3\ln 2} $$

Therefore, the required area is

$$ \boxed{\frac{3-\log_e 2}{3\log_e 2}} $$

So the correct option is $\boxed{\text{A}}$.

</details>

---

### Q5. (JEE MAIN 2026 · medium)

The area of the region $\mathrm{R}=\left\{(x, y): x y \leq 27,1 \leq y \leq x^2\right\}$ is equal to :

A. $$ 78 \log _e 3-\frac{52}{3} $$
B. $$ 54 \log _e 3-\frac{52}{3} $$
C. $$ 54 \log _e 3-\frac{26}{3} $$
D. $$ 54 \log _e 3+\frac{26}{3} $$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1moyspnf4/666c6217-f9b7-4e0c-8984-1debd41809d6/87b55d00-4be5-11f1-8fb3-c983dfb09edf/file-6y3zli1moyspnf5.png)

$\begin{aligned} & \text { Area }=\int_1^3\left(x^2-1\right) d x+\int_3^{27}\left(\frac{27}{x}-1\right) d x \\ & =\left[\frac{x^3}{3}-x\right]_1^3+[27 \ell n x-x]_3^{27} \\ & =\frac{26}{3}-2+27 \ln 9-24 \\ & =27 \ln 9-\frac{26 \times 2}{3} \\ & =54 \ln 3-\frac{52}{3}\end{aligned}$

</details>

---

### Q6. (JEE MAIN 2026 · easy)

The area of the region bounded by the curves $x+3 y^2=0$ and $x+4 y^2=1$ is equal to :

A. $\frac{1}{3}$
B. $\frac{2}{3}$
C. $\frac{4}{3}$
D. $\frac{5}{3}$

**Answer:** C

<details><summary>Solution</summary>

Given curves are

$$ x+3y^2=0 \quad \text{and} \quad x+4y^2=1 $$

First, write them in the form $x=$:

$$ x=-3y^2 $$

and

$$ x=1-4y^2 $$

To find the bounded area, we first find their points of intersection.

Set the two values of $x$ equal:

$$ -3y^2=1-4y^2 $$

$$ y^2=1 $$

$$ y=\pm 1 $$

So the curves intersect at $y=-1$ and $y=1$.

Now, for a fixed value of $y$, the right curve is

$$ x=1-4y^2 $$

and the left curve is

$$ x=-3y^2 $$

So the horizontal width of the region is

$$ (1-4y^2)-(-3y^2)=1-y^2 $$

Hence, area of the enclosed region is

$$ A=\int_{-1}^{1}(1-y^2)\,dy $$

Now evaluate:

$$ A=\left[y-\frac{y^3}{3}\right]_{-1}^{1} $$

$$ A=\left(1-\frac{1}{3}\right)-\left(-1+\frac{1}{3}\right) $$

$$ A=\frac{2}{3}-\left(-\frac{2}{3}\right) $$

$$ A=\frac{4}{3} $$

Therefore, the required area is

$$ \boxed{\frac{4}{3}} $$

So, the correct option is:

$$ \boxed{\text{Option C}} $$

</details>

---

### Q7. (JEE MAIN 2026 · hard)

The area of the region $\{(x, y): y \leq \pi-|x|, y \leq|x \sin x|, y \geq 0\}$ is:

A. $1+\frac{\pi^2}{8}$
B. $$ 2+\frac{\pi^2}{4} $$
C. $$ \frac{\pi^2}{8}-1 $$
D. $$ 4+\frac{\pi^2}{2} $$

**Answer:** B

<details><summary>Solution</summary>

We need the area of the region

$$ \{(x,y): y\le \pi-|x|,\; y\le |x\sin x|,\; y\ge 0\}. $$

This means the required area is the area under the curve

$$ y=\min(\pi-|x|,\; |x\sin x|) $$

and above the $x$-axis.

So the area is

$$ A=\int \min(\pi-|x|,\; |x\sin x|)\,dx $$

over the values of $x$ where the region exists.

Since $y\ge 0$ and $y\le \pi-|x|$, we must have

$$ \pi-|x|\ge 0 \implies |x|\le \pi. $$

Hence the region lies in $[-\pi,\pi]$.

Also, both functions $\pi-|x|$ and $|x\sin x|$ are even functions, so the region is symmetric about the $y$-axis. Therefore,

$$ A=2\int_0^\pi \min(\pi-x,\; x\sin x)\,dx. $$

Now for $0\le x\le \pi$, we have $\sin x\ge 0$, so

$$ |x\sin x|=x\sin x. $$

Thus,

$$ A=2\int_0^\pi \min(\pi-x,\; x\sin x)\,dx. $$

Now compare $\pi-x$ and $x\sin x$ on $[0,\pi]$.

At $x=0$,

$$ \pi-x=\pi,\qquad x\sin x=0. $$

At $x=\pi$,

$$ \pi-x=0,\qquad x\sin x=0. $$

Check where they meet:

$$ x\sin x=\pi-x. $$

It is easy to see that $x=\dfrac{\pi}{2}$ satisfies this, because

$$ \frac{\pi}{2}\sin\frac{\pi}{2}=\frac{\pi}{2}=\pi-\frac{\pi}{2}. $$

Also, on $[0,\pi/2]$, we have $x\sin x\le \pi-x$, and on $[\pi/2,\pi]$, we have $\pi-x\le x\sin x$.

So,

$$ A=2\left[\int_0^{\pi/2} x\sin x\,dx+\int_{\pi/2}^\pi (\pi-x)\,dx\right]. $$

Now evaluate each integral.

First,

$$ \int x\sin x\,dx=-x\cos x+\int \cos x\,dx=-x\cos x+\sin x. $$

Therefore,

$$ \int_0^{\pi/2} x\sin x\,dx =\left[-x\cos x+\sin x\right]_0^{\pi/2} =1. $$

Next,

$$ \int_{\pi/2}^\pi (\pi-x)\,dx. $$

Let $u=\pi-x$. Then as $x$ goes from $\pi/2$ to $\pi$, $u$ goes from $\pi/2$ to $0$. Or directly,

$$ \int_{\pi/2}^\pi (\pi-x)\,dx =\left[\pi x-\frac{x^2}{2}\right]_{\pi/2}^{\pi}. $$

Compute:

At $x=\pi$,

$$ \pi^2-\frac{\pi^2}{2}=\frac{\pi^2}{2}. $$

At $x=\frac{\pi}{2}$,

$$ \pi\cdot \frac{\pi}{2}-\frac{1}{2}\left(\frac{\pi}{2}\right)^2 =\frac{\pi^2}{2}-\frac{\pi^2}{8} =\frac{3\pi^2}{8}. $$

So,

$$ \int_{\pi/2}^\pi (\pi-x)\,dx =\frac{\pi^2}{2}-\frac{3\pi^2}{8} =\frac{\pi^2}{8}. $$

Hence,

$$ A=2\left(1+\frac{\pi^2}{8}\right) =2+\frac{\pi^2}{4}. $$

Therefore, the correct answer is

$$ \boxed{2+\frac{\pi^2}{4}} $$

So, Option B is correct.

</details>

---

### Q8. (JEE MAIN 2026 · medium)

Let $P_1 : y = 4x^2$ and $P_2 : y = x^2 + 27$ be two parabolas. If the area of the bounded region enclosed between $P_1$ and $P_2$ is six times the area of the bounded region enclosed between the line $y = \alpha x$, $\alpha > 0$ and $P_1$, then $\alpha$ is equal to :

A. 12
B. 15
C. 8
D. 6

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlarsz1k/62200fda-8827-4bb5-94d0-73f59a78b56f/85434e80-034a-11f1-ad15-bf2e39b6c423/file-6y3zli1mlarsz1l.webp)

- Calculate the Area $A_1$ between $P_1$ and $P_2$

The two parabolas are given by:

- $P_1: y=4 x^2$

- $P_2: y=x^2+27$

Find the intersection points: Setting the equations equal to each other:

$$ 4 x^2=x^2+27 $$

$$\Rightarrow $$$$ 3 x^2=27 $$

 $$\Rightarrow $$ $$ x^2=9 \Rightarrow x= \pm 3 $$

$$ \begin{aligned} &\text { Find the intersection points : Setting the equations equal to each other : }\\ &\begin{aligned} & 4 x^2=x^2+27 \\ & 3 x^2=27 \quad, \quad x^2=9 \Rightarrow x= \pm 3 \end{aligned} \end{aligned} $$

Calculate the area: On the interval $[-3,3]$, the parabola $P_2$ lies above $P_1$. The area $A_1$ is:

$$ \begin{gathered} A_1=\int_{-3}^3\left(x^2+27-4 x^2\right) d x=\int_{-3}^3\left(27-3 x^2\right) d x \\ A_1=\left[27 x-x^3\right]_{-3}^3 \\ A_1=\left(27(3)-3^3\right)-\left(27(-3)-(-3)^3\right) \\ A_1=(81-27)-(-81+27)=54-(-54)=108 \end{gathered} $$

Calculate the Area $A_2$ between $P_1$ and the line $y=\alpha x$

Find the intersection points:

$$ 4 x^2=\alpha x \Longrightarrow x(4 x-\alpha)=0 $$

The points are $x=0$ and $x=\frac{\alpha}{4}$.

Calculate the area: On the interval $\left[0, \frac{\alpha}{4}\right]$, the line $y=\alpha x$ lies above $y=4 x^2$. The area $A_2$ is:

$$ \begin{aligned} A_2 & =\int_0^{\alpha / 4}\left(\alpha x-4 x^2\right) d x \\ A_2 & =\left[\frac{\alpha x^2}{2}-\frac{4 x^3}{3}\right]_0^{\alpha / 4} \\ A_2 & =\frac{\alpha}{2}\left(\frac{\alpha}{4}\right)^2-\frac{4}{3}\left(\frac{\alpha}{4}\right)^3 \\ A_2 & =\frac{\alpha^3}{32}-\frac{4 \alpha^3}{192}=\frac{\alpha^3}{32}-\frac{\alpha^3}{48}=\frac{3 \alpha^3-2 \alpha^3}{96}=\frac{\alpha^3}{96} \end{aligned} $$

The problem states that $A_1$ is six times $A_2$ :

$$ \begin{gathered} A_1=6 \times A_2 \\ 108=6 \times\left(\frac{\alpha^3}{96}\right) \\ 108=\frac{\alpha^3}{16} \\ \alpha^3=108 \times 16=1728 \\ \alpha=\sqrt[3]{1728}=12\end{gathered} $$

</details>

---

### Q9. (JEE MAIN 2026 · medium)

The area of the region $\mathrm{R}=\left\{(x, y): x y \leq 8,1 \leq y \leq x^2, x \geq 0\right\}$ is

A. $\frac{2}{3}\left(20 \log _e(2)+9\right)$
B. $\frac{1}{3}\left(40 \log _e(2)+27\right)$
C. $\frac{1}{3}\left(49 \log _e(2)-15\right)$
D. $\frac{2}{3}\left(24 \log _e(2)-7\right)$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlcc1abt/e2dc73a3-8941-4fcb-9e5d-574917796adf/6baf8790-0426-11f1-b905-e3cf04b12e1d/file-6y3zli1mlcc1abu.webp)

The region is bounded by three curves in the first quadrant ( $x \geq 0$ ) :

- 1. $y=1$ : A horizontal line.

- 2. $y=x^2$ : A parabola opening upwards.

- 3. $y=\frac{8}{x}$ : A rectangular hyperbola.

**Find the Intersection Points**

We need to know where these curves meet to set our integration limits:

- Parabola and Line $\left(y=x^2\right.$ and $\left.y=1\right)$ : $x^2=1 \Longrightarrow x=1$ (since $x \geq 0$ ). Point: $(1,1)$.

- Parabola and Hyperbola $\left(y=x^2\right.$ and $\left.y=\frac{8}{x}\right): x^2=\frac{8}{x} \Longrightarrow x^3=8 \Longrightarrow x=2$. Point: $(2,4)$.

- Hyperbola and Line $\left(y=\frac{8}{x}\right.$ and $\left.y=1\right): \frac{8}{x}=1 \Longrightarrow x=8$. Point: $(8,1)$.

**Understanding the Inequalities**

- $x \geq 0$ : The region is located in the first and fourth quadrants (but limited to the first quadrant by $1 \leq y$ ).

- $1 \leq y \leq x^2$ : This gives us a lower bound of the horizontal line $y=1$ and an upper bound of the parabola $y=x^2$.

- $x y \leq 8$ : This can be rewritten as $y \leq \frac{8}{x}$. This represents the area below the rectangular hyperbola.

Setting up the Integrals

The region starts at $x=1$ and ends at $x=8$. Because the "upper" boundary changes at $x=2$, we must split the area into two parts:

- Part 1 (from $x=1$ to $x=2$ ): Bounded above by the parabola $y=x^2$ and below by $y=1$.

- Part 2 (from $x=2$ to $x=8$ ): Bounded above by the hyperbola $y=\frac{8}{x}$ and below by $y=1$.

Area $=\int\limits_1^2\left(x^2-1\right) d x+\int\limits_2^8\left(\frac{8}{x}-1\right) d x$

$=\left[\frac{x^3}{3}-x\right]_1^2+[8 \ln x-x]_2^8$

$=\left[\frac{8}{3}-2-\left\{\frac{1}{3}-1\right\}\right]+[(8 \ln 8-8)-\{8 \ln 2-2\}]$

$=\frac{7}{3}-1+8 \ln 2^3-8 \ln 2-6$

$=\frac{7}{3}-7+24 \ln 2-8 \ln 2 \quad\left\{\ln a^m=m \ln a\right\}$

$=-\frac{14}{3}+16 \ln 2$

$=\frac{2}{3}[24 \ln 2-7]$

</details>

---

### Q10. (JEE MAIN 2026 · hard)

Let $f(\alpha)$ denote the area of the region in the first quadrant bounded by $x=0, x=1, y^2=x$ and $y=|\alpha x-5|-|1-\alpha x|+\alpha x^2$. Then $(f(0)+f(1))$ is equal to

A. 12
B. 14
C. 9
D. 7

**Answer:** D

<details><summary>Solution</summary>

Given Curves $y^2=x, y=|\alpha x-5|-|1-\alpha x|+\alpha x^2 x=0$ and $x=1$

The area of region bounded by these curve is $f(\alpha)$.

To find $f(0)+f(1)$.

for $\alpha=0$

$$ \begin{aligned} & y=|0 \times x-5|-|1-0 \times x|+0 \times x^2 \\ & y=5-1=4 \end{aligned} $$

so the region bounded by $x=0, x=1, y=\sqrt{x}$

$$ \begin{aligned} &\text { and } y=4 \text { is shown in graph. }\\ &\begin{gathered} f(0)=\int_0^1(4-\sqrt{x}) d x \\ f(0)=\left[4 x-\frac{2}{3} x^{3 / 2}\right]_0^1=4-\frac{2}{3}=\frac{10}{3} \end{gathered} \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mm7u6m4h/783bede3-65e2-4294-9183-d043e3664932/b04cdf10-1579-11f1-a7a1-2599034a96f0/file-6y3zli1mm7u6m4i.webp)
If, When $\alpha=1$, the second equation becomes:

$$ y=|x-5|-|1-x|+x^2 $$

For the interval $0 \leq x \leq 1$ :

$$ \begin{aligned} & |x-5|=-(x-5)=5-x \\ & |1-x|=1-x \\ & y=(5-x)-(1-x)+x^2=4+x^2 \end{aligned} $$

The region is bounded by $x=0, x=1, y=\sqrt{x}$, and $y=4+x^2$ as shown in graph is.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mm7u9re1/c5778151-932c-44c3-8385-3ee940f22f23/07cb8d90-157a-11f1-a7a1-2599034a96f0/file-6y3zli1mm7u9re2.webp)
$$ \begin{gathered} f(1)=\int_0^1\left(4+x^2-\sqrt{x}\right) d x \\ f(1)=\left[4 x+\frac{x^3}{3}-\frac{2}{3} x^{3 / 2}\right]_0^1=4+\frac{1}{3}-\frac{2}{3}=4-\frac{1}{3}=\frac{11}{3} \end{gathered} $$

So, $(f(0)+f(1))=\frac{10}{3}+\frac{11}{3}=\frac{21}{3}=7$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Let $\mathrm{A}_1$ be the bounded area enclosed by the curves $y=x^2+2, x+y=8$ and $y$-axis that lies in the first quadrant. Let $\mathrm{A}_2$ be the bounded area enclosed by the curves $y=x^2+2, y^2=x, x=2$, and $y$-axis that lies in the first quadrant. Then $\mathrm{A}_1-\mathrm{A}_2$ is equal to

A. $\frac{2}{3}(2 \sqrt{2}+1)$
B. $\frac{2}{3}(3 \sqrt{2}+1)$
C. $\frac{2}{3}(\sqrt{2}+1)$
D. $\frac{2}{3}(4 \sqrt{2}+1)$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mm61whe5/6441735f-e616-4075-8a4d-0ab12c59e2d6/4e49cbd0-147e-11f1-9f24-1f330577f9d9/file-6y3zli1mm61whe6.webp)Area $A_1$ enclosed by curves

$y=x^2+2, x+y=8, y$-axis in first quadrant as shown in graph.

Solve $y=x^2+2$ and $x+y=8$ to find point of intersection.

Substituting $y=8-x$ in $y=x^2+2$

$$ \begin{aligned} & 8-x=x^2+2 \\ & x^2+x-6=0 \\ & x^2+3 x-2 x-6=0 \\ & x(x+3)-2(x+3)=0 \\ & (x+3)(x-2)=0 \\ & x=-3,2 \end{aligned} $$

$$ \text { Since area in first quadrant, point of intersection at } x=2, y=8-2=6 \Rightarrow(2,6) \text {. } $$

$$ \begin{aligned} & A_1=\int_0^2\left[(8-x)-\left(x^2+2\right)\right] d x \\ & =\int_0^2\left(-x^2-x+6\right) d x \\ & =\left[-\frac{x^3}{3}-\frac{x^2}{2}+6 x\right]_0^2 \\ & =\left[-\frac{8}{3}-\frac{4}{2}+12-\{0-0-0\}\right] \\ & =\frac{-16-12+72}{6}=\frac{72-28}{6}=\frac{44}{6} \\ & A_1=\frac{22}{3} \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mm61y0zf/79f711d1-29b8-47e4-a784-03301cf10c93/793b24b0-147e-11f1-9f24-1f330577f9d9/file-6y3zli1mm61y0zg.webp)
Now, $A_2$ is area enclosed by curves

$$ y=x^2+2, y^2=x, x=2 $$

Solve $y=x^2+2$ and $y=\sqrt{x}$

$$ y=y^4+2 $$

$$ y^4-y+2=0 $$

$$ D=(-1)^2-4 \times 1 \times 2=1-8=-7 $$

discriminant (D) is negative. This means curves do not intersect.

$$ \begin{aligned} &\text { So } A_2 \text { is bounded by curves y-axis, } x=2, y=x^2+2 \text { and } y=\sqrt{x} \text { in first quadrant is: }\\ &\begin{aligned} & A_2=\int_0^2\left(x^2+2-\sqrt{x}\right) d x \\ & =\left[\frac{x^3}{3}+2 x-\frac{2 x^{3 / 2}}{3}\right]_0^2 \\ & =\left[\frac{8}{3}+2 \times 2-\frac{2 \times 2 \sqrt{2}}{3}-\{0+0-0\}\right] \\ & =\left[\frac{8}{3}+4-\frac{4 \sqrt{2}}{3}\right]=\left[\frac{20}{3}-\frac{4 \sqrt{2}}{3}\right] \\ & A_1-A_2=\frac{22}{3}-\left(\frac{20}{3}-\frac{4 \sqrt{2}}{3}\right) \\ & =\frac{22}{3}-\frac{20}{3}+\frac{4 \sqrt{2}}{3}=\frac{2}{3}+\frac{4 \sqrt{2}}{3} \\ & =\frac{2}{3}(2 \sqrt{2}+1)\end{aligned} \end{aligned} $$

</details>

---

### Q12. (JEE MAIN 2026 · medium)

The area of the region enclosed between the circles $x^2+y^2=4$ and $x^2+(y-2)^2=4$ is:

A. $\frac{2}{3}(4 \pi-3 \sqrt{3})$
B. $\frac{4}{3}(2 \pi-\sqrt{3})$
C. $\frac{4}{3}(2 \pi-3 \sqrt{3})$
D. $\frac{2}{3}(2 \pi-3 \sqrt{3})$

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & x^2+y^2=4 \Longrightarrow C_1(0,0), r=2 \\ & x^2+(y-2)^2=4 \Longrightarrow C_2(0,2), r=2 \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mmao8j8d/44c3f050-db38-42c1-8550-8854268bc8bf/c8dba0d0-1708-11f1-a55e-8fc0a6e2251b/file-6y3zli1mmao8j8e.webp)
Intersection points:

$$ \begin{aligned} & x^2+y^2=x^2+(y-2)^2 \\ & y^2=y^2-4 y+4 \Longrightarrow 4 y=4 \Longrightarrow y=1 \\ & x^2+1=4 \Longrightarrow x^2=3 \Longrightarrow x= \pm \sqrt{3} \end{aligned} $$

Points are $(\sqrt{3}, 1)$ and $(-\sqrt{3}, 1)$

For the region between $y=0$ and $y=2$ :

$$ \begin{aligned} & y_{\text {upper }}=\sqrt{4-x^2}\left(\text { from } x^2+y^2=4\right) \\ & y_{\text {lower }}=2-\sqrt{4-x^2}\left(\text { from } x^2+(y-2)^2=4\right) \end{aligned} $$

$$ \begin{aligned} & \text { Area }=\int_{-\sqrt{3}}^{\sqrt{3}}\left(y_{\text {upper }}-y_{\text {lower }}\right) d x \\ & \text { Area }=\int_{-\sqrt{3}}^{\sqrt{3}}\left(\sqrt{4-x^2}-\left(2-\sqrt{4-x^2}\right)\right) d x \\ & \text { Area }=\int_{-\sqrt{3}}^{\sqrt{3}}\left(2 \sqrt{4-x^2}-2\right) d x \end{aligned} $$

Property: $\int_{-a}^a f(x) d x=2 \int_0^a f(x) d x$ (for even functions)

$$ \begin{aligned} & \text { Area }=2 \int_0^{\sqrt{3}}\left(2 \sqrt{4-x^2}-2\right) d x \\ & \text { Area }=4 \int_0^{\sqrt{3}}\left(\sqrt{4-x^2}-1\right) d x \\ & \int \sqrt{a^2-x^2} d x=\frac{x}{2} \sqrt{a^2-x^2}+\frac{a^2}{2} \sin ^{-1}\left(\frac{x}{a}\right) \\ & \text { Area }=4\left[\frac{x}{2} \sqrt{4-x^2}+2 \sin ^{-1}\left(\frac{x}{2}\right)-x\right]_0^{\sqrt{3}} \\ & \text { Area }=4\left[\frac{\sqrt{3}}{2}(1)+2\left(\frac{\pi}{3}\right)-\sqrt{3}\right] \\ & \text { Area }=4\left[\frac{2 \pi}{3}-\frac{\sqrt{3}}{2}\right] \\ & \text { Area }=\frac{8 \pi}{3}-2 \sqrt{3}=\frac{2}{3}(4 \pi-3 \sqrt{3}) \end{aligned} $$

</details>

---

### Q13. (JEE MAIN 2026 · medium)

The area of the region $\mathrm{A}=\left\{(x, y): 4 x^2+y^2 \leqslant 8\right.$ and $\left.y^2 \leqslant 4 x\right\}$ is:

A. $\pi+\frac{2}{3}$
B. $\frac{\pi}{2}+2$
C. $\pi+4$
D. $\frac{\pi}{2}+\frac{1}{3}$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm50mi55/1dcec889-cef3-458e-b7f0-820844eafd6d/86ff6490-13ec-11f1-a2a6-97d36b991243/file-jaoe38c1mm50mi56.png)$$ A=2 \int_0^1 2 \sqrt{x} d x+2 \int_1^{\sqrt{2}} \sqrt{8-4 x^2} d x=\frac{8}{3}\left(X^{\frac{3}{2}}\right)_0^1+4 \int_1^{\sqrt{2}} \sqrt{2-x^2} d x $$

$$ \begin{aligned} &\frac{8}{3}+4 \times \frac{1}{2}\left[x \sqrt{2-x^2}+2 \sin ^{-1}\left(\frac{x}{\sqrt{2}}\right)\right]_1^{\sqrt{2}}\\ &\frac{8}{3}+2\left[2 \times \frac{\pi}{2}-1-2 \times \frac{\pi}{4}\right]=\frac{8}{3}+2 \pi-2-\pi=\pi+\frac{2}{3} \text { Sq. unit } \end{aligned} $$

</details>

---

### Q14. (JEE MAIN 2026 · medium)

Let the line $x=-1$ divide the area of the region $\left\{(x, y): 1+x^2 \leq y \leq 3-x\right\}$ in the ratio $m: n, \operatorname{gcd}(m, n)=1$. Then $m+n$ is equal to

A. 27
B. 28
C. 25
D. 26

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & m=\int_{-2}^{-1}(3-x)-\left(1+x^2\right) d x \\ & m=2+\frac{3}{2}-\frac{7}{3}=\frac{7}{6} \quad M=\int_{-1}^1(3-x)-\left(1+x^2\right) d x=4-\frac{1}{2}(0)-\frac{1}{3}(1+1)=4-\frac{2}{3}=\frac{10}{3} \\ & m: M=\frac{7}{6}: \frac{10}{3}=\frac{7}{20} \\ & m+n=27 \end{aligned} $$

</details>

---

### Q15. (JEE MAIN 2026 · medium)

If the area of the region $\{(x, y) : 1-2x \leq y \leq 4-x^2,\; x \geq 0,\; y \geq 0 \}$ is $\dfrac{\alpha}{\beta}$, $\alpha, \beta \in \mathbb{N}, \gcd(\alpha,\beta)=1$, then the value of $(\alpha+\beta)$ is:

A. 73
B. 85
C. 67
D. 91

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm2elc1b/cd32dff6-3316-4a8c-a0de-8adc03d96f1a/cc54cbf0-127c-11f1-9713-0b51d8aa583a/file-jaoe38c1mm2elc1c.png)

$$ \int_0^2\left(4-x^2\right) d x-\frac{1}{2} \times 1 \times \frac{1}{2} $$

</details>

---

### Q16. (JEE MAIN 2026 · medium)

The area of the region, inside the ellipse $x^2+4 y^2=4$ and outside the region bounded by the curves $y=|x|-1$ and $y=1-|x|$, is :

A. $2 \pi-1$
B. $3(\pi-1)$
C. $2(\pi-1)$
D. $2 \pi-\frac{1}{2}$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm0s5ftw/8c76387d-8702-421d-a53c-f503ef13132d/40d35950-1198-11f1-991d-6b24cf51586e/file-jaoe38c1mm0s5ftx.png)$$ \begin{aligned} & E: \frac{x^2}{4}+\frac{y^2}{1}=1 \\ & \text { Area inside } E=2 \pi \\ & \begin{aligned} \text { Area } P Q R S= & (\sqrt{2})^2 \\ & =2 \\ \text { Required area } & =2 \pi-2 \\ & =2(\pi-1) \end{aligned} \end{aligned} $$

</details>

---

### Q17. (JEE MAIN 2026 · hard)

Let $f: \mathbf{R} \rightarrow \mathbf{R}$ be a function such that $f(x)+3 f\left(\frac{\pi}{2}-x\right)=\sin x, x \in \mathbf{R}$. Let the maximum value of $f$ on $\mathbf{R}$ be $\alpha$. If the area of the region bounded by the curves $g(x)=x^2$ and $h(x)=\beta x^3, \beta>0$, is $\alpha^2$, then $30 \beta^3$ is equal to $\_\_\_\_$ .


**Answer:** 16

<details><summary>Solution</summary>

$$f(x)+3f\left(\frac{\pi}{2}-x\right)=\sin x \qquad \ldots(1)$$

Now replace $x$ by $\frac{\pi}{2}-x$ in (1). This is a standard NCERT step to get a second equation in the same two terms.

$$\Rightarrow f\left(\frac{\pi}{2}-x\right)+3f(x)=\cos x \qquad \ldots(2)$$

Now we solve the two linear equations (1) and (2) to find $f(x)$.

Multiply (1) by $3$:

$$3f(x)+9f\left(\frac{\pi}{2}-x\right)=3\sin x \qquad \ldots(3)$$

Subtract (2) from (3):

$$\big(3f(x)-3f(x)\big)+\big(9-1\big)f\left(\frac{\pi}{2}-x\right)=3\sin x-\cos x$$

$$8f\left(\frac{\pi}{2}-x\right)=3\sin x-\cos x$$

Now put $x \rightarrow \frac{\pi}{2}-x$ in this result to get $f(x)$:

$$8f(x)=3\cos x-\sin x$$

$$f(x)=\frac{1}{8}(3\cos x-\sin x)$$

To find the maximum value, write $3\cos x-\sin x$ in the form $R\cos(x+\phi)$, where $R=\sqrt{3^2+(-1)^2}=\sqrt{10}$. So the maximum value of $3\cos x-\sin x$ is $\sqrt{10}$.

$$f_{\max}=\frac{\sqrt{10}}{8}$$

$\mathrm{y}=\mathrm{g}(\mathrm{x}) \& \mathrm{y}=\mathrm{h}(\mathrm{x})$ intersect as shown in the figure

![](https://app-content.cdn.examgoal.net/image/6y3zli1mozwyvjy/f552cd26-0e77-4c2d-8790-3fffa136ca8f/f570b5e0-4c82-11f1-999e-c37a02c95833/file-6y3zli1mozwyvjz.png)

The curves are $g(x)=x^2$ and $h(x)=\beta x^3$ with $\beta>0$. Their points of intersection come from $x^2=\beta x^3$:

$$x^2=\beta x^3 \Rightarrow x^2(1-\beta x)=0 \Rightarrow x=0 \text{ and } x=\frac{1}{\beta}$$

For $0\beta x^3$ (since $\beta x<1$), so the area between the curves is the integral of $(x^2-\beta x^3)$ from $0$ to $\frac{1}{\beta}$.

$\begin{aligned} & \therefore \text { Area bounded }=\Delta=\left|\int_0^{\frac{1}{\beta}}\left(\beta \mathrm{x}^3-\mathrm{x}^2\right) \mathrm{dx}\right| \\ & =\left|\left[\frac{\beta x^4}{4}-\frac{x^3}{3}\right]_0^{1/\beta}\right| \\ & =\left|\left(\frac{\beta}{4}\cdot\frac{1}{\beta^4}-\frac{1}{3}\cdot\frac{1}{\beta^3}\right)\right| \\ & =\left|\left(\frac{1}{4\beta^3}-\frac{1}{3\beta^3}\right)\right|=\frac{1}{12 \beta^3}=\alpha^2 \text { (given) } \\ & \Rightarrow \frac{1}{12\beta^3}=\left(\frac{\sqrt{10}}{8}\right)^2=\frac{10}{64}=\frac{5}{32} \\ & \Rightarrow \beta^3=\frac{1}{12}\cdot\frac{32}{5}=\frac{8}{15} \\ & \Rightarrow 30 \beta^3=30\cdot\frac{8}{15}=16\end{aligned}$

</details>

---

### Q18. (JEE MAIN 2026 · medium)

If the area of the region bounded by $16x^2 - 9y^2 = 144$ and $8x - 3y = 24$ is $A$, then $3(A + 6 \log_e(3))$ is equal to ________.


**Answer:** 24

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mozyhaoi/cc7a2ffd-6349-4985-9624-51f0d34bc976/ded1a320-4c88-11f1-8557-21d2ff4ed907/file-6y3zli1mozyhaoj.png)
$$16x^2-9y^2=144$$

$$16x^2-(8x-24)^2=144$$

$$16x^2-64(x-3)^2=144 \rightarrow x^2-4(x-3)^2=9$$

$$3x^2-24x+45 \rightarrow x^2-8x+15=0$$

$$x=3,5$$

$$\mathrm{Area}=\int\limits_{3}^{5}\sqrt{\frac{16x^2-144}{9}}-\frac{1}{2}\cdot 2\cdot \frac{16}{3}$$

$$=\frac{4}{3}\int\limits_{3}^{5}\sqrt{x^2-9}-\frac{16}{3}$$

$$=\frac{4}{3}\left(\frac{x}{2}\sqrt{x^2-9}-\frac{9}{2}\log_e\left(x+\sqrt{x^2-9}\right)\right)_{3}^{5}-\frac{16}{3}$$

$$=\frac{4}{3}\left(\frac{5}{2}\cdot 4-\frac{9}{2}\log_e 9-\frac{3}{2}\cdot 0+\frac{9}{2}\log_e 3\right)-\frac{16}{3}$$

$$\mathrm{Area}=8-6\log_e 3=A$$

$$\therefore A+6\ell n3=8$$

$$\Rightarrow 3(A+6\ell n3)=24$$

</details>

---

### Q19. (JEE MAIN 2026 · medium)

Let the area of the region bounded by the curve $y=\max \{\sin x, \cos x\}$, lines $x=0, x=\frac{3 \pi}{2}$, and the $x$-axis be A . Then, $\mathrm{A}+\mathrm{A}^2$ is equal to $\_\_\_\_$。


**Answer:** 12

<details><summary>Solution</summary>

$$ \begin{aligned} & f(x)=\max (\sin x, \cos x) \\ & =\left\{\begin{array}{c} \cos x, x \in\left(0, \frac{\pi}{4}\right) \\ \sin x, x \in\left(\frac{\pi}{4}, \frac{5 \pi}{4}\right) \\ \cos x, x \in\left(\frac{5 \pi}{4}, \frac{3 \pi}{2}\right) \end{array}\right. \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm52fj1r/2fdd2073-9e89-4575-99b0-7363b5065947/974a84e0-13f3-11f1-aa54-7f1abaf3df53/file-jaoe38c1mm52fj1s.png)
$$ \begin{aligned} & \Rightarrow \int_0^{\frac{3 \pi}{4}}|f(x)| d x=\int_0^{\frac{\pi}{4}}(\cos x) d x+\int_{\frac{\pi}{4}}^{\frac{5 \pi}{4}}(\sin x) d x +\int_{\frac{5 \pi}{4}}^{\frac{3 \pi}{2}}(\cos x) d x \\ & =3 \Rightarrow \mathrm{~A}=3 \\ & A+A^2=12 \end{aligned} $$

</details>

---

### Q20. (JEE MAIN 2025 · medium)

If the area of the region $ \{(x, y) : 1 + x^2 \leq y \leq \min \{x+7, 11-3x\}\} $ is $ A $, then $ 3A $ is equal to :

A. 50
B. 46
C. 49
D. 47

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9jh8go9/b67da466-8039-4c60-8dd9-4e792866acb3/a4e59ca0-1a81-11f0-b2bf-61e6e294e88a/file-jaoe38c1m9jh8goa.png)

$$\begin{aligned}
& A=\int_{-2}^1\left(x+7-x^2-1\right) d x+\int_1^2\left(11+3 x-x^2-1\right) d x \\
& =\left[\frac{x^2}{2}+6 x-\frac{x^3}{3}\right]_{-2}^1+\left[10 x-\frac{3 x^2}{2}-\frac{x^3}{3}\right]_1^2 \\
& =\frac{50}{3} \Rightarrow 3 A=50 \quad \text { Option (1) }
\end{aligned}$$

</details>

---

### Q21. (JEE MAIN 2025 · medium)

If the area of the region bounded by the curves $y=4-\frac{x^2}{4}$ and $y=\frac{x-4}{2}$ is equal to $\alpha$, then $6 \alpha$. equals

A. 210
B. 250
C. 240
D. 220

**Answer:** B

<details><summary>Solution</summary>

$y=4-\frac{x^2}{4}$ and $y=\frac{x-4}{2}$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9kzove6/345142c1-83bd-4150-b033-9eb5d10dd6c3/9a3027f0-1b56-11f0-9511-1dff36e0d350/file-jaoe38c1m9kzove7.png)

$$\begin{aligned}
& \text { Area }=\int_\limits{-6}^4\left(4-\frac{x^2}{4}-\frac{x}{2}+2\right) d x \\
& =\left[6 x-\frac{x^3}{12}-\frac{x^2}{4}\right]_{-6}^4 \\
& =6(4+6)-\left(\frac{64}{12}+\frac{216}{12}\right)-\left(\frac{16}{4}-\frac{36}{4}\right) \\
& =60-\frac{70}{3}+5 \\
& \alpha=\frac{125}{3} \\
& 6 \alpha=6 \times \frac{125}{3}=250
\end{aligned}$$

</details>

---

### Q22. (JEE MAIN 2025 · medium)

Let $f:[0, \infty) \rightarrow \mathbb{R}$ be a differentiable function such that

$f(x)=1-2 x+\int_0^x e^{x-t} f(t) d t$ for all $x \in[0, \infty)$.

Then the area of the region bounded by $y=f(x)$ and the coordinate axes is

A. $\sqrt5$
B. 2
C. $\sqrt2$
D. $\frac{1}{2}$

**Answer:** D

<details><summary>Solution</summary>

$$\because f(x)=1-2 x+\int_0^x e^{x-t} f(t) d t$$

or, $f(x)=1-2 x+e^x \int_0^x e^{-t} f(t) d t$

on differentiating both sides w.r.t. $x$ we get

$$\begin{aligned}
& f^{\prime}(x)=-2+e^x \int_0^x e^{-t} f(t) d t+e^x \cdot e^{-x} f(x) \\
& f^{\prime}(x)=-2+f(x)+2 x-1+f(x)\{\text { from eq. (1) \}}
\end{aligned}$$

$$\begin{aligned}
& \therefore \quad f(x)-2 f(x)=2 x-3 \\
& \text { I.F. }=e^{\int-2 d x}=e^{-2 x} \\
& \therefore \quad e^{-2 x} \cdot f(x)=\int e^{-2 x}(2 x-3) d x \\
& e^{-2 x} \cdot f(x)=(2 x-3) \cdot \frac{e^{-2 x}}{-2}-\int 2 \cdot \frac{e^{-2 x}}{-2} d x \\
& e^{-2 x} \cdot f(x)=\frac{(2 x-3) e^{-2 x}}{-2}+\frac{e^{-2 x}}{-2}+c \\
& f(x)=-x+1+c^{\prime} e^{2 x} \\
& \because \quad f(x)=1 \text { from eq. (1) } \\
& \therefore \quad 1=0+1+c^{\prime} \Rightarrow c^{\prime}=0 \\
& \therefore \quad f(x)=-x+1
\end{aligned}$$

$\Rightarrow \quad$ Area $=\frac{1}{2}$

</details>

---

### Q23. (JEE MAIN 2025 · medium)

The area of the region $\{(x, y):|x-y| \leq y \leq 4 \sqrt{x}\}$ is

A. $\frac{512}{3}$
B. $\frac{2048}{3}$
C. 512
D. $\frac{1024}{3}$

**Answer:** D

<details><summary>Solution</summary>

$|x-y| \leq y \leq 4 \sqrt{x}$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9z8ryuu/70144256-859e-47e3-9f8e-df5ee6654f2e/1b8b7470-232d-11f0-99e8-5f2c09d57200/file-jaoe38c1m9z8ryuv.png)

$$\begin{aligned}
& \text { Area }=\int_0^{64}\left(4 \sqrt{x}-\frac{x}{2}\right) d x \\
& \left.=\frac{4 x^{3 / 2}}{\frac{3}{2}}-\frac{x^2}{4}\right]_0^{64}
\end{aligned}$$

</details>

---

### Q24. (JEE MAIN 2025 · medium)

Let the area enclosed between the curves $|y| = 1 - x^2$ and $x^2 + y^2 = 1$ be $\alpha$. If $9\alpha = \beta \pi + \gamma; \beta, \gamma$ are integers, then the value of $|\beta - \gamma|$ equals:

A. 15
B. 18
C. 33
D. 27

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& C_1:|y|=1-x^2 \\
& C_2: x^2+y^2=1
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m70ikbx9/4b3d8df0-1516-4fa4-8cb2-9637484452bd/84f820d0-e87b-11ef-8704-49f6273ff5bd/file-jaoe38c1m70ikbxa.png)

$\therefore$ Required Area

$=\alpha=4\left[\right.$ Area of circle in $1^{\text {st }}$ quad. $\left.-\int_0^1\left(1-\mathrm{x}^2\right) \mathrm{dx}\right]$

$$\begin{aligned}
& =4\left[\frac{\pi}{4}-\left[\mathrm{x}-\frac{\mathrm{x}^3}{3}\right]_0^1\right] \\
& \alpha=\pi-\frac{8}{3} \\
& \therefore 3 \alpha=3 \pi-8 \\
& \therefore 9 \alpha=9 \pi-24 \\
& \therefore \beta=9, \gamma=-24 \\
& \therefore|\beta-\gamma|=33
\end{aligned}$$

</details>

---

### Q25. (JEE MAIN 2025 · medium)

Let the area of the region 

$ (x, y) : 2y \leq x^2 + 3,\  y + |x| \leq 3, \  y \geq |x - 1| $ be $ A $. Then $ 6A $ is equal to :

A. 14
B. 18
C. 16
D. 12

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m74bqyyx/d901b3d8-7b77-4b69-8351-116b91f891e6/0051e080-ea94-11ef-9a6c-273d8ddd60c1/file-jaoe38c1m74bqyyy.png)

$A \Rightarrow$ Rectangle ABDE $-$ Area of region EDC

$$\begin{aligned}
& A \Rightarrow 4-2 \int_0^1(3-x)-\left(\frac{x^2+3}{2}\right) d x \\
& A \Rightarrow 4-2\left\{3 x-\frac{x^2}{2}-\frac{x^3}{6}-\frac{3}{2} x\right\}_0^1 \\
& A \Rightarrow 4-2\left\{3-\frac{1}{2}-\frac{1}{6}-\frac{3}{2}\right\}=\frac{7}{3}
\end{aligned}$$

So $6 \mathrm{~A}=14$

</details>

---

### Q26. (JEE MAIN 2025 · medium)

The area of the region bounded by the curves $x(1+y^2)=1$ and $y^2=2x$ is:

A. $\frac{\pi}{4} - \frac{1}{3}$
B. $\frac{\pi}{2} - \frac{1}{3}$
C. $2\left(\frac{\pi}{2} - \frac{1}{3}\right)$
D. $\frac{1}{2}\left(\frac{\pi}{2} - \frac{1}{3}\right)$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& x\left(1+y^2\right)=1 \quad\text{..... (1)}\\
& y^2=2 x\quad\text{..... (2)}
\end{aligned}$$

$$\begin{aligned}
&\text { From equation (1) & (2) }\\
&\begin{aligned}
x(1+2 x)=1 & \Rightarrow 2 x^2+x-1=0 \\
& \Rightarrow x=\frac{1}{2}, x=-1 \text { (Reject) } \\
& \Rightarrow y^2=2\left(\frac{1}{2}\right) \\
& \Rightarrow y= \pm 1
\end{aligned}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m74wdjp4/3500703f-95cb-4630-992d-8496b9442793/aab75780-eae4-11ef-b903-374a4031b0cb/file-jaoe38c1m74wdjp5.png)

$$\begin{aligned}
\text { Area bounded } & =\int_{-1}^1\left(\frac{1}{1+y^2}-\frac{y^2}{2}\right) d y \\
& =\left.\left(\tan ^{-1} y-\frac{y^3}{6}\right)\right|_{-1} ^1 \\
& =\frac{\pi}{2}-\frac{1}{3}
\end{aligned}$$

</details>

---

### Q27. (JEE MAIN 2025 · medium)

The area (in sq. units) of the region $\left\{(x, \mathrm{y}): 0 \leq \mathrm{y} \leq 2|x|+1,0 \leq \mathrm{y} \leq x^2+1,|x| \leq 3\right\}$ is

A. $\frac{32}{3}$
B. $\frac{64}{3}$
C. $\frac{17}{3}$
D. $\frac{80}{3}$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m77pp4ta/de48bca9-8827-4c60-a7d2-2d1deeb764f8/e6f8ebe0-ec70-11ef-a7f5-ed1df7ab36a3/file-jaoe38c1m77pp4tb.png)

$$\begin{aligned}
& \text { Area }=2\left[\int_0^2\left(\mathrm{x}^2+1\right) \mathrm{dx}+\int_2^3(2 \mathrm{x}+1) \mathrm{dx}\right] \\
& \Rightarrow \frac{64}{3} \quad \therefore(2)
\end{aligned}$$

</details>

---

### Q28. (JEE MAIN 2025 · medium)

The area of the region enclosed by the curves $y=\mathrm{e}^x, y=\left|\mathrm{e}^x-1\right|$ and $y$-axis is :

A. $1+\log _{\mathrm{e}} 2$
B. $\log _{\mathrm{e}} 2$
C. $1-\log _{\mathrm{e}} 2$
D. $2 \log _{\mathrm{e}} 2-1$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7c2lmv8/21ede015-e91c-4c22-abc3-1926ff2e6d09/7ef59350-eed6-11ef-81d9-610d814056f7/file-jaoe38c1m7c2lmv9.png)

$$\begin{aligned}
&\text { For Area } \int_{-\ln 2}^0\left[e^x-\left(1-e^x\right)\right] d x\\
&\begin{aligned}
& \int_{-\operatorname{nn} 2}^0\left(2 \mathrm{e}^{\mathrm{x}}-1\right) \mathrm{dx}=\left[2 \mathrm{e}^{\mathrm{x}}-\mathrm{x}\right]_{-\ln 2}^0 \\
& =(2-(1+\ell \mathrm{n} 2)) \\
& =1-\ell \mathrm{n} 2
\end{aligned}
\end{aligned}$$

</details>

---

### Q29. (JEE MAIN 2025 · medium)

The area of the region $\left\{(x, y): x^2+4 x+2 \leq y \leq|x+2|\right\}$ is equal to

A. 7
B. 24/5
C. 20/3
D. 5

**Answer:** C

<details><summary>Solution</summary>

$$x^2+4 x+2 \leq y \leq|x+2|$$

The area bounded between

$$y=x^2+4 x+2=(x+2)^2-2$$

and $y=|x+2|$ is same as area bounded between $y=x^2-2$ and $y=|x|$

For P.O.I $|x|^2-2=|x|$

$$\begin{aligned}
& \Rightarrow|x|=2 \Rightarrow x= \pm 2 \\
& \therefore \text { Required area }=-\int_{-2}^2\left(x^2-2\right) d x+\int_{-2}^2|x| d x \\
& =-2 \int_0^2\left(x^2-2\right) d x+2 \int_0^2 x \cdot d x \\
& =-2\left[\frac{x^3}{3}-2 x\right]_0^2+2\left[\frac{x^2}{2}\right]_0^2 \\
& =--2\left[\frac{8}{3}-4\right]+2\left[\frac{4}{2}\right] \\
& =-2 \times\left(\frac{-4}{3}\right)+4 \\
& =\frac{20}{3}
\end{aligned}$$

</details>

---

### Q30. (JEE MAIN 2025 · medium)

If the area of the region $\left\{(x, y):-1 \leq x \leq 1,0 \leq y \leq \mathrm{a}+\mathrm{e}^{|x|}-\mathrm{e}^{-x}, \mathrm{a}>0\right\}$ is $\frac{\mathrm{e}^2+8 \mathrm{e}+1}{\mathrm{e}}$, then the value of $a$ is :

A. 7
B. 5
C. 6
D. 8

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7j72whj/70583b71-5dea-4de5-9cf0-c8f76972dc89/80352070-f2c1-11ef-839d-2d40708f8cbd/file-jaoe38c1m7j72whk.png)

$$\begin{aligned}
& \text { required area is } a+\int_\limits0^1\left(a+e^x-e^{-x}\right) d x \\
& a+\left[a+e^x+e^{-x}\right]_0^1 \\
& 2 a+e-1+e^{-1}-1=e+8+\frac{1}{e} \\
& 2 a=10 \Rightarrow a=5
\end{aligned}$$

</details>

---

### Q31. (JEE MAIN 2025 · medium)

The area of the region enclosed by the curves $y=x^2-4 x+4$ and $y^2=16-8 x$ is :

A. $\frac{8}{3}$
B. $5$
C. $8$
D. $\frac{4}{3}$

**Answer:** A

<details><summary>Solution</summary>

Consider the curves

$$ y = x^2 - 4x + 4 = (x-2)^2 $$

and

$$ y^2 = 16 - 8x. $$

Notice that the second equation can be rewritten in terms of $$x$$:

$$ 8x = 16 - y^2 \quad \Longrightarrow \quad x = 2 - \frac{y^2}{8}. $$

**Step 1. Find the Intersection Points**

To find the points where the curves intersect, substitute

$$ y = (x-2)^2 $$

into

$$ y^2 = 16 - 8x. $$

Let

$$ u = x - 2 \quad \text{so that} \quad y = u^2. $$

Then

$$ y^2 = u^4 $$

and

$$ x = u + 2. $$

Substitute into the second curve:

$$ u^4 = 16 - 8(u+2). $$

Simplify the right side:

$$ 16 - 8(u+2) = 16 - 8u - 16 = -8u. $$

Thus, the equation becomes

$$ u^4 + 8u = 0 \quad \Longrightarrow \quad u(u^4/ u? \,\, **{correcting factor}**). $$

In fact, factor by taking out a common factor $$u$$:

$$ u(u^3 + 8) = 0. $$

Thus, either

$$ u = 0 \quad \text{or} \quad u^3 = -8. $$

For $$u = 0$$:

$$ x = u + 2 = 2, \quad y = u^2 = 0. $$

For $$u^3 = -8$$:

$$ u = -2, \quad \text{so} \quad x = -2 + 2 = 0, \quad y = (-2)^2 = 4. $$

The curves intersect at the points $$ (2, 0) $$ and $$ (0, 4). $$

**Step 2. Express the Curves in Terms of $$y$$**

It is easier to integrate horizontally by expressing $$x$$ as a function of $$y$$.

From the second curve:

$$ x = 2 - \frac{y^2}{8}. $$

From the first curve, solving

$$ y = (x-2)^2 $$

for $$x$$ gives

$$ x-2 = \pm\sqrt{y}. $$

Since at the intersection $$ (0, 4) $$ the $$x$$–value is less than 2, we take the negative branch:

$$ x = 2 - \sqrt{y}. $$

Thus, for a fixed $$y$$ between 0 and 4, the left boundary is

$$ x_{\text{left}} = 2 - \sqrt{y}, $$

and the right boundary is

$$ x_{\text{right}} = 2 - \frac{y^2}{8}. $$

**Step 3. Set Up the Integral for the Area**

The horizontal distance between the curves at a given $$y$$ is

$$ \Delta x = x_{\text{right}} - x_{\text{left}} = \left(2 - \frac{y^2}{8}\right) - \left(2 - \sqrt{y}\right) = \sqrt{y} - \frac{y^2}{8}. $$

Integrate with respect to $$y$$ from $$y = 0$$ to $$y = 4$$:

$$ A = \int_{0}^{4} \left(\sqrt{y} - \frac{y^2}{8}\right) \, dy. $$

**Step 4. Evaluate the Integral**

Write the integral as

$$ A = \int_{0}^{4} y^{1/2}\, dy - \frac{1}{8} \int_{0}^{4} y^2\, dy. $$

Compute each term:

For the first integral:

$$ \int y^{1/2}\, dy = \frac{2}{3} y^{3/2}. $$

For the second integral:

$$ \int y^2\, dy = \frac{y^3}{3}. $$

Thus,

$$ A = \left[\frac{2}{3} y^{3/2}\right]_0^4 - \frac{1}{8}\left[\frac{y^3}{3}\right]_0^4. $$

Substitute $$y = 4$$ (note that at $$y = 0$$ both terms vanish):

Compute $$4^{3/2}$$:

$$ 4^{3/2} = \left( \sqrt{4} \right)^3 = 2^3 = 8. $$

Compute the first term:

$$ \frac{2}{3} \times 8 = \frac{16}{3}. $$

Compute the second term:

$$ \frac{1}{8} \cdot \frac{64}{3} = \frac{64}{24} = \frac{8}{3}. $$

Therefore, the area is

$$ A = \frac{16}{3} - \frac{8}{3} = \frac{8}{3}. $$

**Final Answer**

The area of the region enclosed by the curves is

$$ \frac{8}{3}. $$

</details>

---

### Q32. (JEE MAIN 2025 · medium)

The area of the region, inside the circle $(x-2 \sqrt{3})^2+y^2=12$ and outside the parabola $y^2=2 \sqrt{3} x$ is :

A. $3 \pi-8$
B. $6 \pi-8$
C. $3 \pi+8$
D. $6 \pi-16$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7bjplin/9c39a16d-f72a-4a53-802c-a7e8852000eb/9fb2ebf0-ee8c-11ef-a27a-976df0f68c87/file-jaoe38c1m7bjplio.png)

$\begin{aligned} & \text { Required area }=2 \int_0^{2 \sqrt{3}}\left(\sqrt{4 \sqrt{3} x-x^2}-\sqrt{2 \sqrt{3} x}\right) d x \\\\ & =2 \int_0^{2 \sqrt{3}}\left(\sqrt{12-(x-2 \sqrt{3})^2}-\sqrt{2 \sqrt{3} x}\right) d x\end{aligned}$

$\begin{array}{r}=2\left[\frac{x-2 \sqrt{3}}{2} \sqrt{12-(x-2 \sqrt{3})^2}+\frac{12}{2} \sin ^{-1}\left(\frac{x-2 \sqrt{3}}{2 \sqrt{3}}\right)\right. \left.-\frac{\sqrt{2 \sqrt{3}} x^{\frac{3}{2}}}{\frac{3}{2}}\right]_0^{2 \sqrt{3}}\end{array}$

$\begin{aligned} & =2\{3 \pi-8\} \\\\ & =6 \pi-16 \text { sq. units. }\end{aligned}$

</details>

---

### Q33. (JEE MAIN 2025 · medium)

Let the area of the bounded region $\left\{(x, y): 0 \leq 9 x \leq y^2, y \geq 3 x-6\right\}$ be $A$. Then $6 A$ is equal to _________.


**Answer:** 15

<details><summary>Solution</summary>

$0 \leq 9 x \leq y^2 ~\&~ y \geq 3 x-6$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9h0wt6v/9c64e46d-c5a2-438f-9e64-429a1b2be296/3d7d8d70-1928-11f0-aa66-05ee025e30bb/file-jaoe38c1m9h0wt6w.png)

$$\begin{aligned}
& A=\text { Required Area }=\left[\int_0^1(-3 \sqrt{x}) d x-\int_0^1(3 x-6) d x\right] \\
& A=-\left.3\left(\frac{x^{\frac{3}{2}}}{\frac{3}{2}}\right)\right|_0 ^1-\left.\left(\frac{3 x^2}{2}-6 x\right)\right|_0 ^1 \\
& A=-2[1-0]\left[\frac{3}{2}-6\right] \\
& A=-2-\frac{3}{2}+6=\frac{5}{2} \text { Sq. unit } \\
& \therefore 6 A=6 \times \frac{5}{2}=15
\end{aligned}$$

</details>

---

### Q34. (JEE MAIN 2025 · medium)

If the area of the region $\{(x, y):|x-5| \leq y \leq 4 \sqrt{x}\}$ is $A$, then $3 A$ is equal to _________.


**Answer:** 368

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9u1nwn5/eba6d394-55ab-436b-be4c-de37416390d4/5f724710-2051-11f0-be7b-f5fd66d532bf/file-jaoe38c1m9u1nwn6.png)

$$\begin{aligned}
& \text { Area }=\int_1^{25} 4 \sqrt{x} d x-\frac{1}{2} \times(5-1) \cdot 4-\frac{1}{2} \times(25-5) \times 20 \\
& =4\left[\frac{2}{3} x^{\frac{3}{2}}\right]_1^{25}-8-200=\frac{368}{3} \\
& \Rightarrow 3 A=368
\end{aligned}$$

</details>

---

### Q35. (JEE MAIN 2025 · medium)

The area of the region bounded by the curve $y=\max \{|x|, x|x-2|\}$, the $x$-axis and the lines $x=-2$ and $x=4$ is equal to__________


**Answer:** 12

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9zrvty2/6161a6bb-a347-47b8-bd91-5a6dabdfc85a/d470d490-2377-11f0-9fdc-17e650126248/file-jaoe38c1m9zrvty3.png)

Area =

$$\begin{aligned}
& \frac{1}{2} \times 2 \times 2+\int_0^1\left(2 x-x^2\right) d x+\int_1^3 x d x+\int_3^4\left(x^2-2 x\right) d x \\
& =2+\left[\frac{2 x^2}{2}-\frac{x^3}{3}\right]_0^1+\left[\frac{x^2}{2}\right]_1^3+\left[\frac{x^3}{3}-\frac{2 x^2}{2}\right]_3^4
\end{aligned}$$

= 12 square units

</details>

---

### Q36. (JEE MAIN 2025 · medium)

If the area of the region $\left\{(x, y):\left|4-x^2\right| \leq y \leq x^2, y \leq 4, x \geq 0\right\}$ is $\left(\frac{80 \sqrt{2}}{\alpha}-\beta\right), \alpha, \beta \in \mathbf{N}$, then $\alpha+\beta$ is equal to _________.


**Answer:** 22

<details><summary>Solution</summary>

$$\begin{aligned}
&\text { Area = }\\
&\int_{\sqrt{2}}^2\left(x^2-\left(4-x^2\right)\right) d x+(2 \sqrt{2}-2) \times 4-\int_2^{2 \sqrt{2}}\left(x^2-4\right) d x
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1maht2bkk/703c597d-abd6-4ec4-a0e4-b43017b045af/8dbacd40-2d62-11f0-8626-437cf7e3192a/file-jaoe38c1maht2bkl.png)

$$\begin{aligned}
& =\left[\frac{2 x^3}{3}-4 x\right]_{\sqrt{2}}^2+8 \sqrt{2}-8-\left[\frac{x^3}{3}-4 x\right]_2^{2 \sqrt{2}} \\
& =\frac{40 \sqrt{2}}{3}-16 \\
& \Rightarrow \alpha=6, \beta=16 \Rightarrow \alpha+\beta=22
\end{aligned}$$

</details>

---

### Q37. (JEE MAIN 2025 · hard)

If the area of the larger portion bounded between the curves $x^2+y^2=25$ and $\mathrm{y}=|\mathrm{x}-1|$ is $\frac{1}{4}(\mathrm{~b} \pi+\mathrm{c}), \mathrm{b}, \mathrm{c} \in N$, then $\mathrm{b}+\mathrm{c}$ is equal to _________


**Answer:** 77

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7een0ou/c66cadb3-7dd9-46f0-afa4-2fdb502b7f46/244b45e0-f01f-11ef-8bab-8f0dfe24a41b/file-jaoe38c1m7een0ov.png)

$$\begin{aligned}
& \mathrm{x}^2+\mathrm{y}^2=5 \\
& \mathrm{x}^2+(\mathrm{x}-1)^2=25 \Rightarrow \mathrm{x}=4 \\
& \mathrm{x}^2+(-\mathrm{x}+1)^2=5 \Rightarrow \mathrm{x}=-3 \\
& \mathrm{~A}=25 \pi-\int_{-3}^4 \sqrt{25-\mathrm{x}^2} \mathrm{dx}+\frac{1}{2} \times 4 \times 4+\frac{1}{2} \times 3 \times 3 \\
& \mathrm{~A}=25 \pi+\frac{25}{2}-\left[\frac{\mathrm{x}}{2} \sqrt{25-\mathrm{x}^2}+\frac{25}{2} \sin ^{-1} \frac{\mathrm{x}}{5}\right]_{-3}^4 \\
& \mathrm{~A}=25 \pi+\frac{25}{2}-\left[6+\frac{25}{2} \sin ^{-1} \frac{4}{5}+6+\frac{25}{2} \sin ^{-1} \frac{3}{5}\right] \\
& \mathrm{A}=25 \pi+\frac{1}{2}-\frac{25}{2} \cdot \frac{\pi}{2} \\
& \mathrm{~A}=\frac{75 \pi}{4}+\frac{1}{2} \\
& \mathrm{~A}=\frac{1}{4}(75 \pi+2) \\
& \mathrm{b}=75, \mathrm{c}=2 \\
& \mathrm{~b}+\mathrm{c}=75+2=77
\end{aligned}$$

</details>

---

### Q38. (JEE MAIN 2024 · medium)

The area (in square units) of the region enclosed by the ellipse $$x^2+3 y^2=18$$ in the first quadrant below the line $$y=x$$ is

A. $$\sqrt{3} \pi+1$$
B. $$\sqrt{3} \pi$$
C. $$\sqrt{3} \pi-\frac{3}{4}$$
D. $$\sqrt{3} \pi+\frac{3}{4}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lw1i51n7/b27b05e5-86d3-44de-bbce-888961f304b0/435f7e30-0f40-11ef-a754-b58ce0eab988/file-1lw1i51n8.png)

$$\begin{aligned}
& \text { Area }=\int_\limits0^{3 \sqrt{2}} x d x+\int_\limits{3 / \sqrt{2}}^{3 \sqrt{2}} \sqrt{\frac{18-x^2}{3}} d x \\
& =\frac{1}{2}\left(x^2\right)_0^{3 \sqrt{2}}+\frac{1}{\sqrt{3}}\left[\frac{x}{2} \sqrt{18-x^2}+9 \sin ^{-1}\left(\frac{x}{3 \sqrt{2}}\right)\right]_{\frac{3}{\sqrt{2}}}^{3 \sqrt{2}} \\
& =\frac{1}{2}\left(\frac{9}{2}\right)+\frac{1}{\sqrt{3}}\left[9 \sin ^{-1}(1)-\frac{3}{2 \sqrt{2}} \cdot \frac{3 \sqrt{3}}{\sqrt{2}}-9 \sin ^{-1}\left(\frac{1}{2}\right)\right] \\
& =\frac{9}{4}+\frac{1}{\sqrt{3}}\left(\frac{9 \pi}{2}-\frac{9 \sqrt{3}}{4}-\frac{9 \pi}{6}\right)=\sqrt{3} \pi
\end{aligned}$$

</details>

---

### Q39. (JEE MAIN 2024 · medium)

The parabola $$y^2=4 x$$ divides the area of the circle $$x^2+y^2=5$$ in two parts. The area of the smaller part is equal to :

A. $$\frac{2}{3}+5 \sin ^{-1}\left(\frac{2}{\sqrt{5}}\right)$$
B. $$\frac{2}{3}+\sqrt{5} \sin ^{-1}\left(\frac{2}{\sqrt{5}}\right)$$
C. $$\frac{1}{3}+5 \sin ^{-1}\left(\frac{2}{\sqrt{5}}\right)$$
D. $$\frac{1}{3}+\sqrt{5} \sin ^{-1}\left(\frac{2}{\sqrt{5}}\right)$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lw36wee0/c97c824c-882e-4206-aafc-00ef66493663/dfd02e70-102d-11ef-a47a-5f0284b5aece/file-1lw36wee1.png)

The point of intersection of $$y^2=4 x$$ and $$x^2+y^2=5$$ are $$(1,2)$$ and $$(1,-2)$$.

$$\because$$ Area of smaller region bounded by $$y^2=4 x$$ and
$$x^2+y^2=5$$

$$=2\{\text {area of } O A C O+\text { area of } C A B C\}$$

$$\begin{aligned}
& =2\left[\int_\limits0^1 2 \sqrt{x} d x+\int_\limits1^{\sqrt{5}} \sqrt{5-x^2} d x\right. \\
& =2\left[\left|\frac{4}{3} x^{\frac{3}{2}}\right|_0^1+\left(\frac{1}{2} x \sqrt{5-x^2}+\frac{5}{2} \sin ^{-1} \frac{x}{\sqrt{5}}\right)\right]_1^{\sqrt{5}} \\
& =2\left[\left(\frac{4}{3}-0\right)+\left(0+\frac{5 \pi}{4}\right)-\left(1+\frac{5}{2} \sin ^{-1} \frac{1}{\sqrt{5}}\right)\right] \\
& =2\left[\frac{1}{3}+\frac{5 \pi}{4}-\frac{5}{2} \sin ^{-1} \frac{1}{\sqrt{5}}\right]=\frac{2}{3}+\frac{5 \pi}{2}-5 \sin ^{-1} \frac{1}{\sqrt{5}} \\
& =\frac{2}{3}+5 \cos ^{-1}\left(\frac{1}{\sqrt{5}}\right)=\frac{2}{3}+5 \sin ^{-1}\left(\frac{2}{\sqrt{5}}\right)
\end{aligned}$$

</details>

---

### Q40. (JEE MAIN 2024 · medium)

The area of the region in the first quadrant inside the circle $$x^2+y^2=8$$ and outside the parabola $$y^2=2 x$$ is equal to :

A. $$\frac{\pi}{2}-\frac{1}{3}$$
B. $$\pi-\frac{1}{3}$$
C. $$\pi-\frac{2}{3}$$
D. $$\frac{\pi}{2}-\frac{2}{3}$$

**Answer:** C

<details><summary>Solution</summary>

We have, $$x^2+y^2=8$$ and $$y^2=2 x$$

![](https://app-content.cdn.examgoal.net/image/1lw4imme9/55025775-792e-443b-a53e-cd7d760a7686/861b5510-10e8-11ef-8bc0-edb751127fbd/file-1lw4immea.png)

Area of shaded region

$$\begin{aligned}
& =\int_\limits0^2 \frac{y^2}{2} d y+\int_\limits2^{2 \sqrt{2}} \sqrt{8-y^2} d y \\
& =\frac{1}{6}\left[y^3\right]_0^2+\left[\frac{y}{2} \sqrt{8-y^2}+4 \sin ^{-1}\left(\frac{y}{2 \sqrt{2}}\right)\right]_2^{2 \sqrt{2}} \\
& =\frac{4}{3}+\pi-2=\pi-\frac{2}{3}
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2024 · medium)

If the area of the region $$\left\{(x, y): \frac{\mathrm{a}}{x^2} \leq y \leq \frac{1}{x}, 1 \leq x \leq 2,0<\mathrm{a}<1\right\}$$ is $$\left(\log _{\mathrm{e}} 2\right)-\frac{1}{7}$$ then the value of $$7 \mathrm{a}-3$$ is equal to :

A. 1
B. 0
C. 2
D. $$-$$1

**Answer:** D

<details><summary>Solution</summary>

$$\left\{(x, y): \frac{a}{x^2} \leq y \leq \frac{1}{x}, 1 \leq x \leq 2,0$$ \Rightarrow \int\limits_1^2 {\left( {{1 \over x} - {a \over {{x^2}}}} \right)dx = \left| {\ln |x| + {a \over x}} \right|_1^2} $$

$$\begin{aligned}
& \left(\ln 2+\frac{a}{2}\right)-(\ln 1+a)=\ln 2-\frac{a}{2} \\
& \Rightarrow \quad \frac{a}{2}=\frac{1}{7} \\
& \Rightarrow \quad a=\frac{2}{7} \\
& \quad 7 a-3=\frac{2}{7} \times 7-3=-1
\end{aligned}$$

</details>

---

### Q42. (JEE MAIN 2024 · medium)

Let the area of the region enclosed by the curves $$y=3 x, 2 y=27-3 x$$ and $$y=3 x-x \sqrt{x}$$ be $$A$$. Then $$10 A$$ is equal to

A. 172
B. 154
C. 162
D. 184

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lwcyt7aa/3fbcb7c5-4c8c-4aaa-876a-5ac80c7dce41/145c0910-158e-11ef-bb3a-95d759b5a950/file-1lwcyt7ab.png)

$$\begin{aligned}
& y^{\prime}=3-\frac{3}{2} \sqrt{x} \\
& y^{\prime}=3\left(1-\frac{\sqrt{x}}{2}\right)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lwcyxj07/0b18439b-a031-4a45-9320-e6c48137f34f/8ca66870-158e-11ef-bb3a-95d759b5a950/file-1lwcyxj08.png)

$$\begin{aligned}
& \text { Area }=\int_\limits0^3\left(3 x-\left(3 x-x^{3 / 2}\right)\right) d x+\int_\limits3^9 \frac{27-3 x}{2}-\left(3 x-x^{3 / 2}\right) d x \\
& =\int_\limits0^3 x^{3 / 2} d x+\frac{1}{2} \int_\limits3^9\left(27-9 x+2 x^{3 / 2}\right) d x \\
& =\left[\frac{2}{5} x^{5 / 2}\right]_0^3+\frac{1}{2}\left[27 x-\frac{9 x^2}{2}+2 \times \frac{2}{5} x^{5 / 2}\right]_3^9 \\
& =\frac{2}{5} \times 9 \sqrt{3}+\frac{1}{2}\left[243-\frac{729}{2}+\frac{4}{5} \times 81 \times 3-81+\frac{81}{2}-\frac{4}{5} \times 9 \sqrt{3}\right] \\
& =\frac{1}{2}\left[\frac{486-729-81}{2}+\frac{972}{5}\right]=\frac{81}{5} \\
& A=\frac{81}{5} \\
& \therefore 10 A=10 \times \frac{81}{5}=162
\end{aligned}$$

</details>

---

### Q43. (JEE MAIN 2024 · medium)

The area enclosed between the curves $$y=x|x|$$ and $$y=x-|x|$$ is :

A. $$\frac{8}{3}$$
B. $$\frac{2}{3}$$
C. $$\frac{4}{3}$$
D. 1

**Answer:** C

<details><summary>Solution</summary>

$$y=x|x|$$ & $$y=x-|x|$$

![](https://app-content.cdn.examgoal.net/image/1lweeutim/25a3e531-aad5-453f-b0c9-bc32519834c1/9c0ef0e0-1659-11ef-b26b-2993e9de41b8/file-1lweeutin.png)

$$\begin{aligned}
& y=x|x|= \begin{cases}x^2, & x>0 \\
-x^2, & x<0\end{cases} \\
& y=x-|x|= \begin{cases}0, & x>0 \\
2 x, & x<0\end{cases}
\end{aligned}$$

Point of intersections are $$(0,0)$$ & $$(-2,4)$$.

$$\begin{aligned}
\therefore \quad & \text { Area }=\int_\limits{-2}^0\left(-x^2-2 x\right) d x \\
& =\left[\frac{-x^3}{3}-\frac{2 x^2}{2}\right]_{-2}^0 \\
& =-\left[\frac{8}{3}-4\right]=\frac{4}{3} \text { sq. unit }
\end{aligned}$$

</details>

---

### Q44. (JEE MAIN 2024 · medium)

The area (in sq. units) of the region described by $$
\left\{(x, y): y^2 \leq 2 x \text {, and } y \geq 4 x-1\right\}
$$ is

A. $$\frac{9}{32}$$
B. $$\frac{11}{12}$$
C. $$\frac{8}{9}$$
D. $$\frac{11}{32}$$

**Answer:** A

<details><summary>Solution</summary>

$$\text { Area }=\int_\limits{-\frac{1}{2}}^1\left(\frac{y+1}{4}-\frac{y^2}{2}\right) d y$$

![](https://app-content.cdn.examgoal.net/image/1lwhbnwbo/8e96ed5b-9608-42df-8bc6-dc691e8b1a15/7a1fa240-17f3-11ef-b996-7dd2f40f5f82/file-1lwhbnwbp.png)

$$\begin{aligned}
& =\left[\frac{y^2}{8}+\frac{y}{4}-\frac{y^3}{6}\right]_{-\frac{1}{2}}^1 \\
& =\left(\frac{1}{8}+\frac{1}{4}-\frac{1}{6}\right)-\left(\frac{1}{32}-\frac{1}{8}+\frac{1}{48}\right) \\
& =\frac{5}{24}+\frac{7}{96} \\
& =\frac{27}{96} \\
& =\frac{9}{32}
\end{aligned}$$

</details>

---

### Q45. (JEE MAIN 2024 · hard)

One of the points of intersection of the curves $$y=1+3 x-2 x^2$$ and $$y=\frac{1}{x}$$ is $$\left(\frac{1}{2}, 2\right)$$. Let the area of the region enclosed by these curves be $$\frac{1}{24}(l \sqrt{5}+\mathrm{m})-\mathrm{n} \log _{\mathrm{e}}(1+\sqrt{5})$$, where $$l, \mathrm{~m}, \mathrm{n} \in \mathbf{N}$$. Then $$l+\mathrm{m}+\mathrm{n}$$ is equal to

A. 30
B. 29
C. 31
D. 32

**Answer:** A

<details><summary>Solution</summary>

Solving curves $$y=1+3 x-2 x^2 ~\& ~y=\frac{1}{x}$$

$$\begin{aligned}
& 2 x^3-3 x^2-x+1=0 \\
& \Rightarrow \quad(2 x-1)\left(x^2-x-1\right)=0 \\
& \Rightarrow \quad x=\frac{1}{2}, x=\frac{1 \pm \sqrt{5}}{2}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lwk3rf0n/84c1aefe-3dc9-416a-bb2f-8c36b5773026/ece80d70-197a-11ef-8f7b-89e146e4f804/file-jaoe38c1lwk3rf0o.png)

Area $$ = \int\limits_{{1 \over 2}}^{{{1 + \sqrt 5 } \over 2}} {\left( {1 + 3x - 2{x^2} - {1 \over x}dx} \right)} $$

$$ = \left[ {x + {{3{x^2}} \over 2} - {{2x} \over 3} - \ln x} \right]$$

$$ = {{\sqrt 5  + 1} \over 2} + {3 \over 8}{(\sqrt 5  + 1)^2} - {1 \over {12}}(\sqrt 5  + 1) - \ln \left( {{{\sqrt 5  + 1} \over 2}} \right) - \left( {{1 \over 2} + {3 \over 8} - {1 \over {12}} - \ln {1 \over 2}} \right)$$

$$ = {1 \over {24}}\left[ {12(\sqrt 5  + 1) + 9{{(\sqrt 5  + 1)}^2} - 2(\sqrt 5  + 1) - 12 - 9 + 2] - \ln \left( {{{\sqrt 5  + 1} \over 2} \times 2} \right)} \right]$$

$$\begin{aligned}
= & \frac{1}{24}[12(\sqrt{5}+1)+9(6+2 \sqrt{5})- \\
& 2(5 \sqrt{5}+1+3 \sqrt{5}(\sqrt{5}+1)-19)]-\ln (\sqrt{5}+1) \\
= & \frac{1}{24}[14 \sqrt{5}+15]-\ln (\sqrt{5}+1) \\
\therefore \quad & \quad l=14, m=15, n=1 \\
& \quad I+m+n=30
\end{aligned}$$

</details>

---

### Q46. (JEE MAIN 2024 · medium)

The area enclosed by the curves $x y+4 y=16$ and $x+y=6$ is equal to :

A. $28-30 \log _{\mathrm{e}} 2$
B. $30-28 \log _{\mathrm{e}} 2$
C. $30-32 \log _{\mathrm{e}} 2$
D. $32-30 \log _{\mathrm{e}} 2$

**Answer:** C

<details><summary>Solution</summary>

To find the enclosed area between the two curves $ x y+4 y=16 $ and $ x+y=6 $, we need to determine the region of intersection and integrate the difference of the functions over the interval where they intersect.

First, let's solve the equations simultaneously to find the points of intersection.

The second curve $ x+y=6 $ can be rewritten as $ y=6-x $.

Substitute $ y=6-x $ into the first equation:

$ x(6-x) + 4(6-x) = 16$

$ 6x - x^2 + 24 - 4x = 16 $

$ -x^2 + 2x + 8 = 0 $

This can be simplified to:

$ x^2 - 2x - 8 = 0 $

Using the quadratic formula, we can find the roots of this equation:

$ x = \frac{-(-2) \pm \sqrt{(-2)^2 - 4(1)(-8)}}{2(1)} $

$ x = \frac{2 \pm \sqrt{4 + 32}}{2} $

$ x = \frac{2 \pm \sqrt{36}}{2} $

$ x = \frac{2 \pm 6}{2} $

So we have two solutions:

$ x_1 = \frac{2 + 6}{2} = 4 $

$ x_2 = \frac{2 - 6}{2} = -2 $

For $ x_1 = 4 $, substitute this back into the line equation $ x+y=6 $:

$ 4+y=6 $

$ y=2 $

For $ x_2 = -2 $, do the same:

$ -2+y=6 $

$ y=8 $

So we have two points of intersection: $ (4,2) $ and $ (-2,8) $.

![](https://app-content.cdn.examgoal.net/image/6y3zli1ltaoieus/c5d8f2a6-f8e6-40bf-901f-208d94d79f63/95946740-d8e7-11ee-a868-79761dafd483/file-6y3zli1ltaoieut.png)

Now, to find the area between $ x y + 4y = 16 $ and $ x + y = 6 $, we'll integrate the top function minus the bottom function from $ x = -2 $ to $ x = 4 $. First, we need to express $ y $ from both equations in terms of $ x $:

For $ x y + 4 y = 16 $, express $ y $ in terms of $ x $:

$ y(x+4) = 16 $

$ y = \frac{16}{x+4} $

For $ x + y = 6 $, we have:

$ y = 6 - x $

The area $ A $ is therefore given by:

$ A = \int\limits_{-2}^{4}\left( 6 - x - \frac{16}{x+4} \right) dx $

Now, we integrate:

$ A = \int\limits_{-2}^{4} (6 - x) dx - \int_{-2}^{4} \frac{16}{x + 4} dx $

$ A = \left[6x - \frac{x^2}{2}\right]_{-2}^{4} - \left[16 \ln|x + 4|\right]_{-2}^{4} $

$ A = \left( 6 \times 4 - \frac{1}{2} \times 4^2 \right) - \left( 6 \times -2 - \frac{1}{2} \times -2^2 \right) - 16 \left( \ln|4+4| - \ln|-2+4| \right) $

$ A = \left( 24 - 8 \right) - \left( -12 - 2 \right) - 16 \left( \ln 8 - \ln 2 \right) $

$ A = 16 + 14 - 16 \left( \ln (2^3) - \ln 2 \right) $

$ A = 30 - 16 \left( 3 \ln 2 - \ln 2 \right) $

$ A = 30 - 16 (2 \ln 2) $

$ A = 30- 32 \ln 2 $

</details>

---

### Q47. (JEE MAIN 2024 · medium)

The area of the region enclosed by the parabolas $$y=4 x-x^2$$ and $$3 y=(x-4)^2$$ is equal to :

A. $$\frac{32}{9}$$
B. $$\frac{14}{3}$$
C. 4
D. 6

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsjwhl5f/5e904568-fdcb-45b9-b0dc-a84be5bf8837/9e21fa30-ca2d-11ee-8854-3b5a6c9e9092/file-6y3zli1lsjwhl5g.png)

$$\begin{aligned}
& \text { Area }=\left\lvert\, \int_\limits1^4\left[\left(4 x-x^2\right)-\frac{(x-4)^2}{3}\right] d x\right. \\
& \text { Area }=\left|\frac{4 x^2}{2}-\frac{x^3}{3}-\frac{(x-4)^3}{9}\right|_1^4 \\
& =\left|\left(\frac{64}{2}-\frac{64}{3}-\frac{4}{2}+\frac{1}{3}-\frac{27}{9}\right)\right| \\
& \Rightarrow(27-21)=6
\end{aligned}$$

</details>

---

### Q48. (JEE MAIN 2024 · medium)

The area of the region $$\left\{(x, y): y^2 \leq 4 x, x0, x \neq 3\right\}$$ is

A. $$\frac{32}{3}$$
B. $$\frac{16}{3}$$
C. $$\frac{8}{3}$$
D. $$\frac{64}{3}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& y^2 \leq 4 x, x<4 \\
& \frac{x y(x-1)(x-2)}{(x-3)(x-4)}>0 \\
& \text { Case - I}: y>0 \\
& \frac{x(x-1)(x-2)}{(x-3)(x-4)}>0 \\
& x \in(0,1) \cup(2,3) \\
& \text { Case }- \text { II : y<0 } \\
& \frac{x(x-1)(x-2)}{(x-3)(x-4)}<0, x \in(1,2) \cup(3,4)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsnjpfob/e2731f55-b6f3-45cf-bfd6-95a36d5f1043/c44b86b0-cc2e-11ee-b20d-39b621d226e3/file-6y3zli1lsnjpfoc.png)

$$\begin{aligned}
& \text { Area }=2 \int_\limits0^4 \sqrt{x} d x \\
& =2 \cdot \frac{2}{3}\left[x^{3 / 2}\right]_0^4=\frac{32}{3}
\end{aligned}$$

</details>

---

### Q49. (JEE MAIN 2024 · medium)

The area (in square units) of the region bounded by the parabola $$y^2=4(x-2)$$ and the line $$y=2 x-8$$, is :

A. 7
B. 8
C. 9
D. 6

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsqnpz3w/f37f9151-5383-482a-a0a5-619fb7183b76/d1c573c0-cde4-11ee-a0d3-7b75c4537559/file-6y3zli1lsqnpz3x.png)

Area along $y$-axis

$$
\begin{aligned}
& \int\limits_{-2}^4\left[\left(\frac{y+8}{2}\right)-\left(\frac{y^2+8}{4}\right)\right] d y \\\\
& =\frac{y^2}{4}+4 y-\frac{y^3}{12}-\left.2 y\right|_{-2} ^4
\end{aligned}
$$

$\begin{aligned} & =\left(4+16-\frac{16}{3}-8\right)-\left(1-8+\frac{8}{12}+4\right) \\\\ & =\left(12-\frac{16}{3}\right)-\left(\frac{8}{12}-3\right)=15-\left(\frac{64+8}{12}\right) \\\\ & =15-6=9 \text { sq. unit }\end{aligned}$

</details>

---

### Q50. (JEE MAIN 2024 · medium)

Let the area of the region enclosed by the curve $$y=\min \{\sin x, \cos x\}$$ and the $$x$$ axis between $$x=-\pi$$ to $$x=\pi$$ be $$A$$. Then $$A^2$$ is equal to __________.


**Answer:** 16

<details><summary>Solution</summary>

$$y=f(x)=\min \{\sin x, \cos x\}$$

![](https://app-content.cdn.examgoal.net/image/1lw8v4grs/3efd55a7-6040-4108-bf47-c4327f08c8f1/86796680-134c-11ef-8bbe-1b4949638519/file-1lw8v4grt.png)

$$\begin{aligned}
& A=-\int_\limits{-\pi}^{\frac{-3 \pi}{4}} \cos x d x-\int_\limits{\frac{-3 \pi}{4}}^0 \sin x d x+\int_\limits0^{\frac{\pi}{4}} \sin x d x+\int_\limits{\frac{\pi}{4}}^{\frac{\pi}{2}} \cos x d x \\
& -\int_\limits{\frac{\pi}{2}}^\pi \cos x d x \\
& A=4 \\
& A^2=16
\end{aligned}$$

</details>

---

### Q51. (JEE MAIN 2024 · easy)

The area of the region enclosed by the parabolas $$y=x^2-5 x$$ and $$y=7 x-x^2$$ is ________.


**Answer:** 198

<details><summary>Solution</summary>

$$\begin{aligned}
y=x^2-5 x, y=7 x-x^2 & \Rightarrow \quad x^2-5 x=7 x-x^2 \\
& \Rightarrow \quad x=0, x=6
\end{aligned}$$

$$\text { Area }=\int_\limits0^6\left[\left(7 x-x^2\right)-(x-5 x)\right] d x$$

$$=\int_\limits0^6\left(12 x-2 x^2\right) d x=6 x-\left.\frac{2 x^3}{3}\right|_0 ^6$$

$$=216-144=72 \text { sq. unit }$$

But answer is 198 as per NTA.

</details>

---

### Q52. (JEE MAIN 2024 · medium)

Three points $\mathrm{O}(0,0), \mathrm{P}\left(\mathrm{a}, \mathrm{a}^2\right), \mathrm{Q}\left(-\mathrm{b}, \mathrm{b}^2\right), \mathrm{a}>0, \mathrm{~b}>0$, are on the parabola $y=x^2$. Let $\mathrm{S}_1$ be the area of the region bounded by the line $\mathrm{PQ}$ and the parabola, and $\mathrm{S}_2$ be the area of the triangle $\mathrm{OPQ}$. If the minimum value of $\frac{\mathrm{S}_1}{\mathrm{~S}_2}$ is $\frac{\mathrm{m}}{\mathrm{n}}, \operatorname{gcd}(\mathrm{m}, \mathrm{n})=1$, then $\mathrm{m}+\mathrm{n}$ is equal to __________.


**Answer:** 7

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsogvt13/49cb1ddc-aaf9-4143-8cc4-b6d4940befaa/82ba6c70-ccb0-11ee-aa98-13f456b8f7af/file-6y3zli1lsogvt14.png)

Equation of $P Q$

$$
\begin{aligned}
& y+b=\frac{a^2-b^2}{a+b}\left(x-b^2\right) \\\\
& \Rightarrow y=(a-b) x+a b
\end{aligned}
$$

$\begin{aligned} & S_1=\int\limits_{-b}^a\left((a-b) x+a b-x^2\right) d x \\\\ & =\left(\frac{(a-b)}{2} x^2+a b x-\frac{x^3}{3}\right)_{-b}^a \\\\ & =\frac{1}{6}(a+b)^3\end{aligned}$

$S_2=\frac{1}{2}\left|\begin{array}{ccc}-b & b^2 & 1 \\ 0 & 0 & 1 \\ a & a^2 & 1\end{array}\right|=\frac{1}{2} a b(a+b)$

$\begin{aligned} \frac{S_1}{S_2} & =\frac{\frac{1}{6}(a+b)^3}{\frac{1}{2} \cdot a b(a+b)} \\\\ & =\frac{1}{3} \frac{(a+b)^2}{a b}=\frac{1}{3}\left(\frac{a}{b}+\frac{b}{a}+2\right)\end{aligned}$

$\begin{aligned} & \because \frac{b}{a}+\frac{a}{b} \geq 2 \\\\ & \Rightarrow\left(\frac{S_1}{S_2}\right)_{\min }=\frac{4}{3}=\frac{m}{n} \\\\ & \Rightarrow m+n=7\end{aligned}$

</details>

---

### Q53. (JEE MAIN 2024 · medium)

The sum of squares of all possible values of $k$, for which area of the region bounded by the parabolas $2 y^2=\mathrm{k} x$ and $\mathrm{ky}^2=2(y-x)$ is maximum, is equal to :


**Answer:** 8

<details><summary>Solution</summary>

Given $k y^2=2(y-x)$ .........(i)

$$
2 y^2=k x
$$ .........(ii)

Point of intersection of (i) and (ii)

$$
\begin{aligned}
& k y^2=2\left(y-\frac{2 y^2}{k}\right) \\\\
& \Rightarrow y=0, k y=2\left(1-\frac{2 y}{k}\right)
\end{aligned}
$$

$\begin{aligned} & k y+\frac{4 y}{k}=2 \\\\ & y=\frac{2}{k+\frac{4}{k}}=\frac{2 k}{k^2+4}\end{aligned}$

$\begin{aligned} & A=\int\limits_6^{\frac{2 k}{k^2+4}}\left(\left(y-\frac{k y^2}{2}\right)-\frac{2 y^2}{k}\right) d y \\\\ & A=\left[\frac{y^2}{2}-\left(\frac{k}{2}+\frac{2}{k}\right) \frac{y^3}{3}\right]_0^{\frac{2 k}{k^2+4}}\end{aligned}$

$\begin{aligned} & =\left(\frac{2 k}{k^2+4}\right)^2\left[\frac{1}{2}-\frac{k^2+4}{2 k}\left(\frac{1}{3}\right)\left(\frac{2 k}{k^2+4}\right)\right] \\\\ & =\frac{1}{6} \times 4 \times\left(\frac{1}{k+\frac{4}{k}}\right)^2\end{aligned}$

$\begin{aligned} & \text { A.M. } \geq \text { G.M. } \\\\ & \frac{\left(k+\frac{4}{k}\right)}{2} \geq 2 \\\\ & k+\frac{4}{k} \geq 4\end{aligned}$

$\therefore$ Area is maximum when $k=\frac{4}{k}$

$$
\begin{aligned}
& \therefore k^2=4 \\\\
& k= \pm 2 \\\\
& k_1=2, k_2=-2 \\\\
& \therefore k_1^2+k_2^2=(+2)^2+(-2)^2 \\\\
& =4+4 \\\\
& =08
\end{aligned}
$$

</details>

---

### Q54. (JEE MAIN 2024 · medium)

The area of the region enclosed by the parabola $$(y-2)^2=x-1$$, the line $$x-2 y+4=0$$ and the positive coordinate axes is _________.


**Answer:** 5

<details><summary>Solution</summary>

Solving the equations

$$\begin{array}{r}
(y-2)^2=x-1 \text { and } x-2 y+4=0 \\
x=2(y-2)
\end{array}$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsoxplac/f4bdc645-97cb-4588-be1e-e674c4cd7e92/51166c40-ccf2-11ee-a330-494dca5e9a63/file-6y3zli1lsoxplad.png)

$$\begin{aligned}
& \frac{x^2}{4}=x-1 \\
& x^2-4 x+4=0 \\
& (x-2)^2=0 \\
& x=2
\end{aligned}$$

Exclose area (w.r.t. y-axis) $$=\int_\limits0^3 x d y-\text { Area of } \Delta$$.

$$\begin{aligned}
& =\int_\limits0^3\left((y-2)^2+1\right) d y-\frac{1}{2} \times 1 \times 2 \\
& =\int_\limits0^3\left(y^2-4 y+5\right) d y-1 \\
& =\left[\frac{y^3}{3}-2 y^2+5 y\right]_0^3-1 \\
& =9-18+15-1=5
\end{aligned}$$

</details>

---

### Q55. (JEE MAIN 2024 · medium)

Let the area of the region $$\left\{(x, y): 0 \leq x \leq 3,0 \leq y \leq \min \left\{x^2+2,2 x+2\right\}\right\}$$ be A. Then $$12 \mathrm{~A}$$ is equal to __________.


**Answer:** 164

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsr8vkvl/77732020-1aec-484b-950e-aed3c54f53c2/8d586e10-ce37-11ee-9412-cd4f9c6f2c40/file-6y3zli1lsr8vkvm.png)

$$\begin{aligned}
& y=2 x+2 \\
& A=\int_\limits0^2\left(x^2+2\right) d x+\int_\limits2^3(2 x+2) d x \\
& A=\frac{41}{3} \\
& 12 A=41 \times 4=164
\end{aligned}$$

</details>

---

### Q56. (JEE MAIN 2024 · medium)

The area (in sq. units) of the part of the circle $$x^2+y^2=169$$ which is below the line $$5 x-y=13$$ is $$\frac{\pi \alpha}{2 \beta}-\frac{65}{2}+\frac{\alpha}{\beta} \sin ^{-1}\left(\frac{12}{13}\right)$$, where $$\alpha, \beta$$ are coprime numbers. Then $$\alpha+\beta$$ is equal to __________.


**Answer:** 171

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lt30icn5/b76421b2-6e9f-4b5a-94e8-92add4114de7/3c39af10-d4b0-11ee-8384-811001421c41/file-1lt30icn6.png)

$$\begin{aligned}
& \text { Area }=\int_\limits{-13}^{12} \sqrt{169-y^2} d y-\frac{1}{2} \times 25 \times 5 \\
& =\frac{\pi}{2} \times \frac{169}{2}-\frac{65}{2}+\frac{169}{2} \sin ^{-1} \frac{12}{13} \\
& \therefore \alpha+\beta=171
\end{aligned}$$

</details>

---

### Q57. (JEE MAIN 2024 · medium)

If the points of intersection of two distinct conics $$x^2+y^2=4 b$$ and $$\frac{x^2}{16}+\frac{y^2}{b^2}=1$$ lie on the curve $$y^2=3 x^2$$, then $$3 \sqrt{3}$$ times the area of the rectangle formed by the intersection points is _________.


**Answer:** 432

<details><summary>Solution</summary>

Putting $$y^2=3 x^2$$ in both the conics

We get $$x^2=b$$ and $$\frac{b}{16}+\frac{3}{b}=1$$

$$\Rightarrow \mathrm{b}=4,12 \quad(\mathrm{b}=4$$ is rejected because curves coincide)

$$\therefore \mathrm{b}=12$$

Hence points of intersection are

$$( \pm \sqrt{12}, \pm 6) \Rightarrow \text { area of rectangle }=432$$

</details>

---

### Q58. (JEE MAIN 2024 · medium)

If the area of the region $$\left\{(x, y): 0 \leq y \leq \min \left\{2 x, 6 x-x^2\right\}\right\}$$ is $$\mathrm{A}$$, then $$12 \mathrm{~A}$$ is equal to ________.


**Answer:** 304

<details><summary>Solution</summary>

We have

![](https://app-content.cdn.examgoal.net/image/1lt1wj8og/d813b308-3b51-4315-93b6-2504383585b1/e7ce7b00-d413-11ee-b9d5-0585032231f0/file-1lt1wj8oh.png)

$$\begin{aligned}
& A=\frac{1}{2} \times 4 \times 8+\int_\limits4^6\left(6 x-x^2\right) d x \\
& A=\frac{76}{3} \\
& 12 A=304
\end{aligned}$$

</details>

---

### Q59. (JEE MAIN 2024 · hard)

Let the area of the region $\left\{(x, y): x-2 y+4 \geqslant 0, x+2 y^2 \geqslant 0, x+4 y^2 \leq 8, y \geqslant 0\right\}$ be $\frac{\mathrm{m}}{\mathrm{n}}$, where $\mathrm{m}$ and $\mathrm{n}$ are coprime numbers. Then $\mathrm{m}+\mathrm{n}$ is equal to _____________.


**Answer:** 119

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lt1g6xtj/f303b300-000e-4c93-be80-f4117fb2f938/ffa44560-d3d3-11ee-a874-bd0f61840084/file-1lt1g6xtk.png)

$$\begin{aligned}
& A=\int_\limits0^1\left[\left(8-4 y^2\right)-\left(-2 y^2\right)\right] d y+ \\
& \int_\limits1^{3 / 2}\left[\left(8-4 y^2\right)-(2 y-4)\right] d y \\
& =\left[8 y-\frac{2 y^3}{3}\right]_0^1+\left[12 y-y^2-\frac{4 y^3}{3}\right]_1^{3 / 2}=\frac{107}{12}=\frac{m}{n} \\
& \therefore m+n=119
\end{aligned}$$

</details>

---

### Q60. (JEE MAIN 2023 · medium)

The area of the region $$\left\{(x, y): x^{2} \leq y \leq\left|x^{2}-4\right|, y \geq 1\right\}$$ is

A. $$\frac{4}{3}(4 \sqrt{2}+1)$$
B. $$\frac{3}{4}(4 \sqrt{2}+1)$$
C. $$\frac{4}{3}(4 \sqrt{2}-1)$$
D. $$\frac{3}{4}(4 \sqrt{2}-1)$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lh2jl21d/1eaa8b9f-d025-4054-8bc8-91786b0e9ad1/73b7e010-e6db-11ed-948f-4b963ec65c15/file-1lh2jl21e.png)

$$
\begin{aligned}
& \text { Required area }=2\left[\int_1^2 \sqrt{y} d y+\int_4^2 \sqrt{4-y} d y\right] \\\\
& \left.\left.=2\left[\frac{y^{3 / 2}}{\frac{3}{2}}\right]_1^2-\frac{2(4-y)^{3 / 2}}{3}\right]_2^4\right] \\\\
& =\frac{4}{3}(4 \sqrt{2}-1)
\end{aligned}
$$

</details>

---

### Q61. (JEE MAIN 2023 · medium)

The area of the region enclosed by the curve
$$f(x)=\max \{\sin x, \cos x\},-\pi \leq x \leq \pi$$ and the $$x$$-axis is

A. $$2 \sqrt{2}(\sqrt{2}+1)$$
B. 4
C. $$2(\sqrt{2}+1)$$
D. $$4(\sqrt{2})$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lh3urauz/df812b2b-41d3-412b-9523-6e99a63e5a07/ee7558b0-e793-11ed-9b1f-65ec4fb7911b/file-1lh3urav0.png)

Area =

= $$
\begin{aligned}
&\left|\int_{-\pi}^{-3 \pi / 4} \sin x d x\right|+\left|\int_{\pi / 4}^\pi \sin x d x\right|+\left|\int_{-3 \pi / 4}^{-\pi / 2} \cos x d x\right| 
+\left|\int_{-\pi / 2}^{\pi / 4} \cos x d x\right|
\end{aligned}
$$

$$
\begin{aligned}
& =\left|\frac{1}{\sqrt{2}}-1\right|+\left|1+\frac{1}{\sqrt{2}}\right|+\left|-1+\frac{1}{\sqrt{2}}\right|+\left|\frac{1}{\sqrt{2}}+1\right| \\\\
& = 2+\frac{2}{\sqrt{2}}+2-\frac{2}{\sqrt{2}}=4
\end{aligned}
$$

</details>

---

### Q62. (JEE MAIN 2023 · medium)

The area of the region enclosed by the curve $$y=x^{3}$$ and its tangent at the point $$(-1,-1)$$ is :

A. $$\frac{23}{4}$$
B. $$\frac{19}{4}$$
C. $$\frac{27}{4}$$
D. $$\frac{31}{4}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1li62ldz6/e3e1ec7b-7f4a-4711-90a5-23ea1380cf4d/5bb8a710-fc98-11ed-bb91-ad55392bec91/file-1li62ldz7.png)

Given $y=x^3$

$$
\begin{aligned}
& \Rightarrow \frac{d y}{d x}=3 x^2 \\\\
& \left(\frac{d y}{d x}\right)_{(-1,-1)}=3
\end{aligned}
$$

Equation of tangent at $(-1,-1)$

$$
\begin{aligned}
& (y+1)=3(x+1) \\\\
& y=3 x+2
\end{aligned}
$$

Solving (i) and (ii)

$$
x^3=3 x+2
$$

We can rewrite this as $x^3 - 3x - 2 = 0$. This equation will give us the x-coordinates of the points where the line $y = 3x + 2$ intersects the curve $y = x^3$. We already know that one point of intersection is $(-1, -1)$ (as it's a point of tangency).

To find the other points of intersection, we can solve the cubic equation $x^3 - 3x - 2 = 0$. 

Let's factor this equation: 

$x^3 - 3x - 2 = 0 \Rightarrow (x + 1)(x + 1)(x - 2) = 0$. 

Setting each factor equal to zero gives the solutions $x = -1, -1, 2$.

$$ \therefore $$ Other point is $Q(2,8)$.

We have the required area as

$$
\int_{-1}^{2} (3x + 2 - x^3) \, dx = \left[ \frac{3}{2}x^2 + 2x - \frac{1}{4}x^4 \right]_{-1}^{2}.
$$

Evaluating this at $x = 2$ and $x = -1$ gives

$$
\left[ \frac{3}{2} \cdot (2)^2 + 2 \cdot 2 - \frac{1}{4} \cdot (2)^4 \right] - \left[ \frac{3}{2} \cdot (-1)^2 + 2 \cdot (-1) - \frac{1}{4} \cdot (-1)^4 \right] $$

$$
= \left[ 6 + 4 - 4 \right] - \left[ \frac{3}{2} - 2 - \frac{1}{4} \right] $$

$$
= 6 - \left( \frac{1}{4} \right) $$

$$
= \frac{27}{4}
$$

</details>

---

### Q63. (JEE MAIN 2023 · medium)

Area of the region $$\left\{(x, y): x^{2}+(y-2)^{2} \leq 4, x^{2} \geq 2 y\right\}$$ is

A. $$2 \pi+\frac{16}{3}$$
B. $$\pi-\frac{8}{3}$$
C. $$\pi+\frac{8}{3}$$
D. $$2 \pi-\frac{16}{3}$$

**Answer:** D

<details><summary>Solution</summary>

We have,

$$
x^2+(y-2)^2 \leq 2^2 \text { and } x^2 \geq 2 y
$$

On solving the given equation of parabola and circle, we get

$$
\begin{aligned}
2 y+(y-2)^2 & =4 \\\\
\Rightarrow y =0 \text { or } 2
\end{aligned}
$$

If $y=0$, then $x=0$ and

If $y=2$, then $x= \pm 2$

$\therefore$ The intersecting point of circle and parabola are $(0,0),(-2,2),(2,2)$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ln5indhw/a6c6d162-df13-4d2e-9e8e-b7936ef392f6/714f6750-5f47-11ee-8783-9144a2081c14/file-6y3zli1ln5indj9.png)

![](https://app-content.cdn.examgoal.net/image/6y3zli1ln5jlzv2/c746028e-399f-4439-a1c3-68cff047545d/34119ee0-5f4b-11ee-8f55-db3179c35b35/file-6y3zli1ln5jlzv3.png)

Area of the shaded region = $$
=2 \times 2-\frac{1}{4} \cdot \pi \cdot 2^2=4-\pi
$$

$$
\begin{aligned}
\text { Required area } & =2\left[\int\limits_0^2 \frac{x^2}{2} d x-(4-\pi)\right] \\\\
& =2\left[\left.\frac{x^3}{6}\right|_0 ^2-4+\pi\right] \\\\
& =2\left[\frac{4}{3}+\pi-4\right] \\\\
& =2\left[\pi-\frac{8}{3}\right] \\\\
& =2 \pi-\frac{16}{6}
\end{aligned}
$$

</details>

---

### Q64. (JEE MAIN 2023 · medium)

The area of the region $$\left\{(x, y): x^{2} \leq y \leq 8-x^{2}, y \leq 7\right\}$$ is :

A. 18
B. 24
C. 20
D. 21

**Answer:** C

<details><summary>Solution</summary>

The given curves are 

$x^2 \leq y, y \leq 8-x^2 ; y \leq 7$ 

On solving, we get $x^2=8-x^2$

$$
\begin{aligned}
& \Rightarrow x^2=4 \\\\
& \Rightarrow x= \pm 2
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ljg19fl1/2d19d263-28f7-4e45-975b-04e64a691566/33ff3e40-15df-11ee-bf54-2dbadff89573/file-6y3zli1ljg19fl2.png)

$$
\text { So, area }=2\left[\int_0^4 \sqrt{y} d y+\int_4^7 \sqrt{8-y} d y\right]
$$

$$
=2\left\{\left[\frac{y^{\frac{3}{2}}}{\frac{3}{2}}\right]_0^4+\left[\frac{-(8-y)^{\frac{3}{2}}}{\frac{3}{2}}\right]_4^7\right\}
$$

$$
\begin{aligned}
& =2 \times \frac{2}{3}\left\{\left[4^{3 / 2}-0\right]+\left(-(1)^{3 / 2}+(4)^{3 / 2}\right)\right\} \\\\
& =\frac{4}{3}\{8-1+8\}=\frac{4}{3} \times 15=20 \text { sq. units }
\end{aligned}
$$

</details>

---

### Q65. (JEE MAIN 2023 · medium)

The area bounded by the curves $$y=|x-1|+|x-2|$$ and $$y=3$$ is equal to :

A. 5
B. 4
C. 6
D. 3

**Answer:** B

<details><summary>Solution</summary>

Given equation of curve $y=|x-1|+|x-2|$ and $y=3$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lo8c5sm6/ed381416-4cb6-4a32-b174-452035f058cf/a2f26cd0-74a0-11ee-8723-4d48ce392782/file-6y3zli1lo8c5sm7.png)

When, $x-1=0 \Rightarrow x=1$, then $y=1$ 

and when, $x-2=0 \Rightarrow x=2$, then $y=1$ 

Equation of curve passing through point $(1,1)$ and $(2,1)$ and $(0,3),(3,3)$

$\therefore$ Area bounded by given curves

$$
=\frac{1}{2}(1+3) \times 2(\text { Area of trapezium })=4
$$

</details>

---

### Q66. (JEE MAIN 2023 · medium)

The area of the region given by $$\{ (x,y):xy \le 8,1 \le y \le {x^2}\} $$ is :

A. $$16{\log _e}2 - {{14} \over 3}$$
B. $$8{\log _e}2 - {{13} \over 3}$$
C. $$16{\log _e}2 + {7 \over 3}$$
D. $$8{\log _e}2 + {7 \over 6}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1le5fqsjf/90c628e8-42f9-49e3-ac52-f0f944e1d31e/2287dcb0-ad0e-11ed-a86d-8dfe0389db88/file-1le5fqsjg.png)

$\begin{aligned} & \text { Required area }=\int_1^2\left(x^2-1\right) d x+\int_2^8\left(\frac{8}{x}-1\right) d x \\\\ & =\left.\left(\frac{x^3}{3}-x\right)\right|_1 ^2+\left.(8 \ln x-x)\right|_2 ^8 \\\\ & =\left[\left(\frac{8}{3}-2\right)-\left(\frac{1}{3}-1\right)\right]+[8 \ln 8-8-(8 \ln 2-2)] \\\\ & =\frac{4}{3}+8 \ln 4-6 \\\\ & =8 \ln 4-\frac{14}{3} \\\\ & =16 \ln 2-\frac{14}{3}\end{aligned}$

</details>

---

### Q67. (JEE MAIN 2023 · medium)

Let $q$ be the maximum integral value of $p$ in $[0,10]$ for which the roots of the equation $x^2-p x+\frac{5}{4} p=0$ are rational. Then the area of the region $\left\{(x, y): 0 \leq y \leq(x-q)^2, 0 \leq x \leq q\right\}$ is :

A. $\frac{125}{3}$
B. 243
C. 164
D. 25

**Answer:** B

<details><summary>Solution</summary>

Given equation : $$4{x^2} - 4px + 5p = 0$$

![](https://app-content.cdn.examgoal.net/image/1leolev6m/9d2f1ed0-3ff3-4daa-b4d0-ae63d5dd71a4/31fa37e0-b797-11ed-b103-ed967fad3dff/file-1leolev6n.png)

for rational roots, D must be perfect square

$$D = 16{p^2} - 4 \times 4 \times 5p = 16p(p - 5)$$

So, max. Integral value of $$p = 9$$ for making D is perfect square

$$\therefore$$ $$q = 9$$

Area of shared region

$$ = \int\limits_0^9 {{{(x - 9)}^2}dx} $$

$$ = \left. {{{{{(x - 9)}^3}} \over 3}} \right|_0^9 = {{{9^3}} \over 3} = 243$$ sq. units

</details>

---

### Q68. (JEE MAIN 2023 · hard)

The area of the region $$A = \left\{ {(x,y):\left| {\cos x - \sin x} \right| \le y \le \sin x,0 \le x \le {\pi  \over 2}} \right\}$$ is

A. $$\sqrt 5  + 2\sqrt 2  - 4.5$$
B. $$1 - {3 \over {\sqrt 2 }} + {4 \over {\sqrt 5 }}$$
C. $$\sqrt 5  - 2\sqrt 2  + 1$$
D. $${3 \over {\sqrt 5 }} - {3 \over {\sqrt 2 }} + 1$$

**Answer:** C

<details><summary>Solution</summary>

$$
|\cos x-\sin x| \leq y \leq \sin x
$$

Intersection point of $\cos x-\sin x=\sin x$

$$
\Rightarrow \tan x=\frac{1}{2}
$$

Let $\psi=\tan ^{-1} \frac{1}{2}$

So, $\tan \psi=\frac{1}{2}, \sin \psi=\frac{1}{\sqrt{5}}, \cos \psi=\frac{2}{\sqrt{5}}$

![](https://app-content.cdn.examgoal.net/image/1let7mhvc/30704cc1-9134-44fb-84c5-b2ca232ae1f5/319af780-ba21-11ed-b1c7-2f0d4a78b053/file-1let7mhvd.png)

Area $$ = \int\limits_{{{\tan }^{ - 1}}{1 \over 2}}^{{\pi  \over 4}} {(\sin x - (\cos x - \sin x))dx + \int\limits_{{\pi  \over 4}}^{{\pi  \over 2}} {(\sin x - (\sin x - \cos x))dx} } $$

$$ =\int\limits_{{{\tan }^{ - 1}}{1 \over 2}}^{\pi / 4}(2 \sin x-\cos x) d x+\int\limits_{\pi / 4}^{\pi / 2} \cos x d x $$

$$ =[-2 \cos x-\sin x]_{{{\tan }^{ - 1}}{1 \over 2}}^{\pi / 4}+[\sin x]_{\pi / 4}^{\pi / 2} $$

$$ =-\sqrt{2}-\frac{1}{\sqrt{2}}+2 \cos ({{{\tan }^{ - 1}}{1 \over 2}}) +\sin ({{{\tan }^{ - 1}}{1 \over 2}})+\left(1-\frac{1}{\sqrt{2}}\right)$$

$=-\sqrt{2}-\frac{1}{\sqrt{2}}+2\left(\frac{2}{\sqrt{5}}\right)+\left(\frac{1}{\sqrt{5}}\right)+1-\frac{1}{\sqrt{2}}$

$$ = \sqrt 5  - 2\sqrt 2  + 1$$

</details>

---

### Q69. (JEE MAIN 2023 · medium)

Let $$\Delta$$ be the area of the region $$\left\{ {(x,y) \in {R^2}:{x^2} + {y^2} \le 21,{y^2} \le 4x,x \ge 1} \right\}$$. Then $${1 \over 2}\left( {\Delta  - 21{{\sin }^{ - 1}}{2 \over {\sqrt 7 }}} \right)$$ is equal to

A. $$2\sqrt 3  - {1 \over 3}$$
B. $$2\sqrt 3  - {2 \over 3}$$
C. $$\sqrt 3  - {4 \over 3}$$
D. $$\sqrt 3  - {2 \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1leksols2/a3491772-b199-41ab-9761-0d39a13abce7/7e1c5220-b580-11ed-b843-fd540edb80bf/file-1leksols3.png)

Required area $=2 \int\limits_{1}^{3} 2 \sqrt{x} d x+\int_{3}^{\sqrt{21}} \sqrt{\left(21-x^{2}\right)} d x$

$=2\left(\left[\left.2\left(\frac{x^{3 / 2}}{3 / 2}\right)\right|_{1} ^{3}\right]+\left[\frac{x}{2} \sqrt{21-x^{2}}+\frac{21}{2} \sin ^{-1}\left(\frac{x}{\sqrt{21}}\right)\right]_{3}^{\sqrt{21}}\right)$

$=2 \sqrt{3}+\frac{21 \pi}{2}-\frac{8}{3}-21 \sin ^{-1} \sqrt{\frac{3}{7}}=\Delta$

$\therefore \frac{1}{2}\left(\Delta-21 \sin ^{-1}\left(\frac{2}{\sqrt{7}}\right)\right)=\sqrt{3}-\frac{4}{3}$

</details>

---

### Q70. (JEE MAIN 2023 · medium)

Let $$[x]$$ denote the greatest integer $$\le x$$. Consider the function $$f(x) = \max \left\{ {{x^2},1 + [x]} \right\}$$. Then the value of the integral $$\int\limits_0^2 {f(x)dx} $$ is

A. $${{5 + 4\sqrt 2 } \over 3}$$
B. $${{4 + 5\sqrt 2 } \over 3}$$
C. $${{8 + 4\sqrt 2 } \over 3}$$
D. $${{1 + 5\sqrt 2 } \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1ldt0ucjn/f3408cd8-1181-40fe-aecc-1f2a69b3243c/74ae7e20-a63a-11ed-a341-61f046f8f7d7/file-1ldt0ucjo.png)

![](https://app-content.cdn.examgoal.net/image/1ldt0xhxy/b01c4c6d-ed94-4045-ae7d-51c181e8b9a2/cc476b60-a63a-11ed-8e98-03be028140e9/file-1ldt0xhxz.png)
Combining both the graph we get,

![](https://app-content.cdn.examgoal.net/image/1ldt1346q/f2c4d820-3596-4684-af86-b7ffd222c8ce/6881ed20-a63b-11ed-8e98-03be028140e9/file-1ldt1346r.png)

Both graph cuts each other at $$y=2$$ and $$y=1$$

$$\therefore x^2=2$$

$$\Rightarrow x=\sqrt2$$

Two graphs cuts each other at $$x=1$$ and $$x=\sqrt2$$

In 0 to 1, $$f(x) = \max ({x^2},1 + [x]) = 1$$

In 1 to $$\sqrt2$$, $$f(x) = \max ({x^2},1 + [x]) = 2$$

In $$\sqrt2$$ to 2, $$f(x) = \max ({x^2},1 + [x]) = {x^2}$$

$$\therefore$$ $$\int\limits_0^2 {f(x)dx} $$

$$ = \int\limits_0^1 {1\,dx + \int\limits_1^{\sqrt 2 } {2\,dx + \int\limits_{\sqrt 2 }^2 {{x^2}\,dx} } } $$

$$ = \left[ x \right]_0^1 + 2\left[ x \right]_1^{\sqrt 2 } + \left[ {{{{x^3}} \over 3}} \right]_{\sqrt 2 }^2$$

$$ = 1 + 2(\sqrt 2  - 1) + {8 \over 3} - {{2\sqrt 2 } \over 3}$$

$$ = {8 \over 3} - 1 + 2\sqrt 2  - {{2\sqrt 2 } \over 3}$$

$$ = {5 \over 3} + {{6\sqrt 2  - 2\sqrt 2 } \over 3}$$

$$ = {5 \over 3} + {{4\sqrt 2 } \over 3}$$

$$ = {{5 + 4\sqrt 2 } \over 3}$$

</details>

---

### Q71. (JEE MAIN 2023 · medium)

Let $$A=\left\{(x, y) \in \mathbb{R}^{2}: y \geq 0,2 x \leq y \leq \sqrt{4-(x-1)^{2}}\right\}$$ and

 $$
B=\left\{(x, y) \in \mathbb{R} \times \mathbb{R}: 0 \leq y \leq \min \left\{2 x, \sqrt{4-(x-1)^{2}}\right\}\right\} \text {. }
$$.

Then the ratio of the area of A to the area of B is

A. $$\frac{\pi}{\pi+1}$$
B. $$\frac{\pi-1}{\pi+1}$$
C. $$\frac{\pi}{\pi-1}$$
D. $$\frac{\pi+1}{\pi-1}$$

**Answer:** B

<details><summary>Solution</summary>

$y^{2}+(x-1)^{2}=4$

![](https://app-content.cdn.examgoal.net/image/1lekro7yb/473e481f-1c3a-4e67-a338-a22cacc1490d/8a4d0930-b57c-11ed-9ad9-3b1cedbe69d8/file-1lekro7yc.png)

shaded portion $=$ circular $(\mathrm{OABC})$

$$
\begin{aligned}
& -\operatorname{Ar}(\Delta \mathrm{OAB}) \\\\
& =\frac{\pi(4)}{4}-\frac{1}{2}(2)(1) \\\\
& \mathrm{A}=(\pi-1)
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1lekrqfr8/c116d1fd-fb30-46f1-8aaa-33c69069d967/c7f29750-b57c-11ed-860d-ed3e7068b1ec/file-1lekrqfr9.png)

Area $B=\operatorname{Ar}(\triangle \mathrm{AOB})+$ Area of arc of circle $(\mathrm{ABC})$

$$
=\frac{1}{2}(1)(2)+\frac{\pi(2)^{2}}{4}=\pi+1
$$

$$
\frac{\mathrm{A}}{\mathrm{B}}=\frac{\pi-1}{\pi+1}
$$

</details>

---

### Q72. (JEE MAIN 2023 · medium)

The area enclosed by the curves $${y^2} + 4x = 4$$ and $$y - 2x = 2$$ is :

A. $${{22} \over 3}$$
B. 9
C. $${{23} \over 3}$$
D. $${{25} \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1le1yf9t4/b18e1d13-83c3-4532-94a6-9b8efbcd5fcf/0d044770-ab24-11ed-b3ea-6525e5fb1f1e/file-1le1yf9t5.png)

Required area $=\int_{-4}^{2}\left(\frac{4-y^{2}}{4}-\frac{y-2}{2}\right) d y$

$=\int_{-4}^{2} \frac{8-2 y-y^{2}}{4} d y$

$=\frac{1}{4}\left\{8 y-y^{2}-\frac{y^{3}}{3}\right\}_{-4}^{2}$

$=9$ square units

</details>

---

### Q73. (JEE MAIN 2023 · hard)

If the area bounded by the curve $2 y^{2}=3 x$, lines $x+y=3, y=0$ and outside the circle $(x-3)^{2}+y^{2}=2$ is $\mathrm{A}$, then $4(\pi+4 A)$ is equal to ____________.


**Answer:** 42

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lgrn6cu8/fb34c18c-fa58-4f6a-a195-c84349a81234/e04c5800-e0dc-11ed-9ecd-e999028462e7/file-1lgrn6cu9.png)

$$
\begin{aligned}
& y^2=\frac{3 x}{2}, x+y=3, y=0 \\\\
& 2 y^2=3(3-y) \\\\
& 2 y^2+3 y-9=0 \\\\
& 2 y^2-3 y+6 y-9=0 \\\\
& (2 y-3)(y+2)=0 ; y=3 / 2 \\\\
& \text { Area }\left(\int_0^{\frac{3}{2}}\left(x_R-x_2\right) d y\right)-A_1 \\\\
& =\int_0^{\frac{3}{2}}\left((3-y)-\frac{2 y^2}{3}\right) d y-\frac{\pi}{8}(2) \\\\
& A=\left(3 y-\frac{y^2}{2}-\frac{2 y^3}{9}\right)_0^{\frac{3}{2}}-\frac{\pi}{4} \\\\
& 4 \mathrm{~A}+\pi=4\left[\frac{9}{2}-\frac{9}{8}-\frac{3}{4}\right]=\frac{21}{2}=10.50 \\\\
& \therefore 4(4 \mathrm{~A}+\pi)=42
\end{aligned}
$$

</details>

---

### Q74. (JEE MAIN 2023 · medium)

If A is the area in the first quadrant enclosed by the curve $$\mathrm{C: 2 x^{2}-y+1=0}$$, the tangent to $$\mathrm{C}$$ at the point $$(1,3)$$ and the line $$\mathrm{x}+\mathrm{y}=1$$, then the value of $$60 \mathrm{~A}$$ is _________.


**Answer:** 16

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lie8i8gh/9671b86e-ee06-496d-abb6-609a695b7ace/c0004c10-0115-11ee-9f57-5de63d0f488b/file-1lie8i8gi.png)

$$
y=2 x^2+1
$$

Tangent at (1, 3) : $y-3=4(x-1)$

$$
y=4 x-1
$$

$\mathrm{A}=\int\limits_0^1\left(2 \mathrm{x}^2+1\right) \mathrm{dx}-$ area of $(\Delta \mathrm{QOT})-$ area of $(\Delta \mathrm{PQR})+$ area of $(\Delta \mathrm{QRS})$

$$
\mathrm{A}=\left(\frac{2}{3}+1\right)-\frac{1}{2}-\frac{9}{8}+\frac{9}{40}=\frac{16}{60}
$$

$$ \therefore $$ $$ 60 A=16 $$

</details>

---

### Q75. (JEE MAIN 2023 · medium)

If the area of the region $$\left\{(x, \mathrm{y}):\left|x^{2}-2\right| \leq y \leq x\right\}$$ is $$\mathrm{A}$$, then $$6 \mathrm{A}+16 \sqrt{2}$$ is equal to __________.


**Answer:** 27

<details><summary>Solution</summary>

$$
\text { We have, }\left\{(x, y):\left|x^2-2\right| \leq y \leq x\right\}
$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnk7a0xn/c3e34f25-2aa9-4803-b342-54bfe7409450/bb60e0b0-675a-11ee-a06a-699a057b80c4/file-6y3zli1lnk7a0xo.png)

On solving, $\left|x^2-2\right|=y$ and $y=x$, we get $(1,1)$ and $(2,2)$

$$
\begin{aligned}
& A=\int\limits_1^{\sqrt{2}}\left(x-\left(2-x^2\right)\right) d x+\int\limits_{\sqrt{2}}^2\left(x-\left(x^2-2\right)\right) d x \\\\
& A=\left[\frac{x^2}{2}-2 x+\frac{x^3}{3}\right]_1^{\sqrt{2}}+\left[\frac{x^2}{2}-\frac{x^3}{3}+2 x\right]_{\sqrt{2}}^2
\end{aligned}
$$

$$
\begin{aligned}
A=\left(1-2 \sqrt{2}+\frac{2 \sqrt{2}}{3}\right)-\left(\frac{1}{2}-2+\frac{1}{3}\right)+ & \left(2-\frac{8}{3}+4\right) \\
& -\left(1-\frac{2 \sqrt{2}}{3}+2 \sqrt{2}\right)
\end{aligned}
$$

$$
\begin{aligned}
& A=-4 \sqrt{2}+\frac{4 \sqrt{2}}{3}+\frac{7}{6}+\frac{10}{3} \\\\
& A=\frac{-8 \sqrt{2}}{3}+\frac{9}{2} \Rightarrow A=\frac{-16 \sqrt{2}+27}{6} \\\\
& 6 A=-16 \sqrt{2}+27 \\\\
& 6 A+16 \sqrt{2}=27
\end{aligned}
$$

</details>

---

### Q76. (JEE MAIN 2023 · hard)

Let $$y = p(x)$$ be the parabola passing through the points $$( - 1,0),(0,1)$$ and $$(1,0)$$. If the area of the region $$\{ (x,y):{(x + 1)^2} + {(y - 1)^2} \le 1,y \le p(x)\} $$ is A, then $$12(\pi  - 4A)$$ is equal to ___________.


**Answer:** 16

<details><summary>Solution</summary>

Let, $y=p(x)$ be the parabola passing through the points $(-1,0)(0,1)(1,0)$.

Now, to find the area of the region

$$
\left\{(x, y) ;(x+1)^2+(y-1)^2 \leq 1, y \leq p(x)\right\}
$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnda9au3/d6943506-1c0a-4dc0-87a7-f279a28202cc/e60f2eb0-638c-11ee-9778-43ae0741eedc/file-6y3zli1lnda9au4.png)

Thus, area of shaded region is

$$
\begin{aligned}
& A  =\int\limits_{-1}^0\left\{\left(1-x^2\right)-\left(1-\sqrt{1-(x+1)^2}\right\} d x\right. \\\\
& =\int\limits_{-1}^0\left\{-x^2+\sqrt{1-(x+1)^2}\right\} d x \\\\
& =\int\limits_{-1}^0-x^2 d x+\int_{-1}^0 \sqrt{1-(x+1)^2} d x \\\\
& =-\left(\frac{x^3}{3}\right)_{-1}^0+\left[\frac{\sqrt{1-(x+1)^2}}{2}+\frac{1}{2} \sin ^{-1}(x+1)\right]_{-1}^0 \\\\
& =-\frac{1}{3}+\left[\frac{1}{2}+\frac{\pi}{4}-\frac{1}{2}\right] \\\\
& A =\frac{\pi}{4}-\frac{1}{3}
\end{aligned}
$$

Now, $12(\pi-4 A)$

$$
\begin{aligned}
& =12\left[\pi-4\left(\frac{\pi}{4}-\frac{1}{3}\right)\right] \\\\
& =12\left(\pi-\pi+\frac{4}{3}\right)=16
\end{aligned}
$$

</details>

---

### Q77. (JEE MAIN 2023 · medium)

Let the area enclosed by the lines $$x+y=2, \mathrm{y}=0, x=0$$ and the curve $$f(x)=\min \left\{x^{2}+\frac{3}{4}, 1+[x]\right\}$$ where $$[x]$$ 
denotes the greatest integer $$\leq x$$, be $$\mathrm{A}$$. Then the value of $$12 \mathrm{~A}$$ is _____________.


**Answer:** 17

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lmyue4ph/cd17397d-b57f-4fb7-a489-8f746007324f/e1368850-5b9b-11ee-83da-a3f80d422da4/file-6y3zli1lmyue4pi.png)

$$
\text { Required area }=\left[\int\limits_0^{\frac{1}{2}}\left(x^2+\frac{3}{4}\right) d x\right]+\left[\frac{1}{2}\left(\frac{3}{2}+\frac{1}{2}\right) \times 1\right]
$$

$$
\begin{aligned}
& =\left[\frac{x^3}{3}+\frac{3 x}{4}\right]_0^{\frac{1}{2}}+1 \\\\
& =\frac{1}{24}+\frac{3}{8}-0+1=\frac{1+9+24}{24}=\frac{34}{24}=\frac{17}{12}
\end{aligned}
$$

$$
\text { So, } 12 \mathrm{~A}=12 \times \frac{17}{12}=17
$$

</details>

---

### Q78. (JEE MAIN 2023 · hard)

If the area of the region $$S=\left\{(x, y): 2 y-y^{2} \leq x^{2} \leq 2 y, x \geq y\right\}$$ is equal to $$\frac{n+2}{n+1}-\frac{\pi}{n-1}$$, then the natural number $$n$$ is equal to ___________.


**Answer:** 5

<details><summary>Solution</summary>

Given region,

$$
S=\left\{(x, y): 2 y-y^2 \leq x^2 \leq 2 y, x \geq y\right\}
$$

Here, we have three curves

$$
\begin{aligned}
&2 y-y^2  =x^2 ..........(i)\\\\
&x^2  =2 y  ..........(2)\\\\
&\text {and}~~ x  = y ...........(3)
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnuiszjt/77b5ee73-13d9-423b-bb94-fc3ea2d14833/a598d780-6d07-11ee-a732-754c539ba542/file-6y3zli1lnuiszju.png)

From Eq. (i),

$$
x^2+y^2-2 y=0
$$

$\Rightarrow x^2+(y-1)^2=1$ is a circle with centre $(0,1)$ and radius is 1.

Intersection points of Equations (i) and (iii) are,

$$
\begin{array}{rlrl} 
& 2 x-x^2  =x^2 \\\\
&\Rightarrow  2 x^2  =2 x \\\\
&\Rightarrow  x(x-1)  =0 \\\\
&\Rightarrow  x  =0,1 \\\\
& \text { When, } x=0 \text {, then } y=0  \\\\
& \text { and when } x=1 \text {, then } y=1
\end{array}
$$

$\therefore$ Required points are $(0,0)$ and $(1,1)$.

Also, intersection points of (ii) and (iii)

$$
\begin{aligned}
& \quad x^2=2 x \\\\
& \Rightarrow x(x-2)=0 \\\\
& \Rightarrow x=0,2 \\\\
& \text { When, } x=0 \text {, then } y=0 \\\\
& \text { and when } x=2 \text {, then } y=2 \\\\
& \therefore \text { Required points are }(0,0) \text { and }(2,2)
\end{aligned}
$$

$\therefore$ Required area $=$ Area of triangle - Area of part I - Area of part II

$$
=\frac{1}{2} \times 2 \times 2-\int\limits_0^2 \frac{x^2}{2}-\left(\frac{\pi}{4}-\frac{1}{2}\right)
$$

$$
\begin{aligned}
& =2-\frac{1}{2}\left(\frac{x^3}{3}\right)_0^2-\frac{\pi}{4}+\frac{1}{2} \\\\
& =2-\frac{1}{2} \times \frac{8}{3}-\frac{\pi}{4}+\frac{1}{2} \\\\
& =\frac{7}{6}-\frac{\pi}{4} \\\\
& =\frac{5+2}{5+1}-\frac{\pi}{5-1} \\\\
& \therefore n =5
\end{aligned}
$$

</details>

---

### Q79. (JEE MAIN 2023 · medium)

Let $$A$$ be the area bounded by the curve $$y=x|x-3|$$, the $$x$$-axis and the ordinates $$x=-1$$ and $$x=2$$. Then $$12 A$$ is equal to ____________.


**Answer:** 62

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1le9xvce9/cce9188c-fc73-4ab5-a87d-33da42a11b53/28073f10-af88-11ed-bd02-1d2a2a7b6687/file-1le9xvcea.png)

$=\int\limits_{-1}^{2}\left|3 x-x^{2}\right|$

$A=\int\limits_{-1}^{0} x^{2}-3 x d x+\int\limits_{0}^{2} 3 x-x^{2} d x$

$\left.\left.=\frac{x^{3}}{3}-\frac{3 x^{2}}{2}\right]_{-1}^{0}+\frac{3 x^{2}}{2}-\frac{x^{3}}{3}\right]_{0}^{2}$

$=0-\left(\frac{-1}{3}-\frac{3}{2}\right)+\left(6-\frac{8}{3}\right)-0$

$=\frac{31}{6}$

$\therefore 12 A=62$

</details>

---

### Q80. (JEE MAIN 2023 · hard)

Let the area of the region

$\left\{(x, y):|2 x-1| \leq y \leq\left|x^{2}-x\right|, 0 \leq x \leq 1\right\}$ be $\mathrm{A}$.

Then $(6 \mathrm{~A}+11)^{2}$ is equal to


**Answer:** 125

<details><summary>Solution</summary>

For $B$,

$$
\begin{aligned}
& x-x^{2}=2 x-1 \\\\
& x^{2}+x-1=0 \\\\
& x=\frac{-1+\sqrt{5}}{2}
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1leeiutst/47959be2-54bf-4c50-8327-bce6176bbe32/5bf957e0-b20d-11ed-9c9a-c3bd979bc154/file-1leeiutsu.png)

Area $=2($ area of $B C E)$

$A=2 \int_{\frac{1}{2}}^{\frac{\sqrt{5}-1}{2}}\left(x-x^{2}\right)-(2 x-1) d x$

$=2 \int_{\frac{1}{2}}^{\frac{\sqrt{5}-1}{2}} (1-x-x^{2}) d x=\left.2\left(x-\frac{x^{2}}{2}-\frac{x^{3}}{3}\right)\right|_{\frac{1}{2}} ^{]_{5}^{\frac{\sqrt{5}-1}{2}}}$ 

$$
\begin{aligned}
=2\left\{\left(\frac{\sqrt{5}-1}{2}-\frac{1}{2}\right)-\left\{\left(\frac{\sqrt{5}-1}{2}\right)^{2}\right.\right. & \left.-\frac{1}{4}\right\} \frac{1}{2} \\\\
& \left.-\left[\left(\frac{\sqrt{5}-1}{2}\right)^{3}-\frac{1}{8}\right] \frac{1}{3}\right\}
\end{aligned}
$$

$$
A=\frac{-11+5 \sqrt{5}}{6}
$$

$\Rightarrow(6 A+11)^{2}=125$

</details>

---

### Q81. (JEE MAIN 2023 · medium)

Let for $$x \in \mathbb{R}$$,

$$
f(x)=\frac{x+|x|}{2} \text { and } g(x)=\left\{\begin{array}{cc}
x, & xThen area bounded by the curve $$y=(f \circ g)(x)$$ and the lines $$y=0,2 y-x=15$$ is equal to __________.


**Answer:** 72

<details><summary>Solution</summary>

$f(x)=\frac{x+|x|}{2}=\left[\begin{array}{ll}x & x \geq 0 \\ 0 & x<0\end{array}\right.$

$g(x)=\left[\begin{array}{cc}x^{2} & x \geq 0 \\ x & x<0\end{array}\right.$

$f(x)=f[g(x)]=\left[\begin{array}{cl}g(x), & g(x) \geq 0 \\ 0, & g(x)<0\end{array}\right.$

$\operatorname{fog}(x)=\left[\begin{array}{cc}x^{2}, & x \geq 0 \\ 0, & x<0\end{array}\right.$

$2 y-x=15$

![](https://app-content.cdn.examgoal.net/image/1lelnbcxl/c11e6b70-de76-422b-8148-ab95b681cbde/48c30290-b5f8-11ed-bc05-1be7a3b49a67/file-1lelnbcxm.png)

$\mathrm{A}=\int_{0}^{3}\left(\frac{\mathrm{x}+15}{2}-\mathrm{x}^{2}\right) \mathrm{dx}+\frac{1}{2} \times \frac{15}{2} \times 15$

= $\frac{x^{2}}{4}+\frac{15 x}{2}-\left.\frac{x^{3}}{3}\right|_{0} ^{3}+\frac{225}{4}$

$=\frac{9}{4}+\frac{45}{2}-9+\frac{225}{4}=\frac{99-36+225}{4}$

$=\frac{288}{4}=72$

</details>

---

### Q82. (JEE MAIN 2023 · medium)

Let $A$ be the area of the region

$\left\{(x, y): y \geq x^2, y \geq(1-x)^2, y \leq 2 x(1-x)\right\}$.

Then $540 \mathrm{~A}$ is equal to :


**Answer:** 25

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1leol5gd1/d39e5f85-8fa2-457b-8f2b-aa98ad9bb499/2c3ee450-b796-11ed-b103-ed967fad3dff/file-1leol5gd2.png)

$$y = {x^2}$$ and $$y = 2x(1 - x)$$

$$ \Rightarrow {x^2} = 2x - 2{x^2}$$

$$ \Rightarrow x = 0,x = {2 \over 3}$$

Now,

$$y = {(1 - x)^2}$$ and $$y = 2x(1 - x)$$

$$ \Rightarrow 1 + {x^2} - 2x = 2x - 2{x^2}$$

$$ \Rightarrow 3{x^2} - 4x + 1 = 0$$

$$x = 1,x = {1 \over 3}$$

$$\therefore$$ $$A = \int\limits_{{1 \over 3}}^{{2 \over 3}} {(2x - 2{x^2})dx - \left\{ {\int\limits_{{1 \over 3}}^{{1 \over 2}} {{{(1 - x)}^2}dx + \int\limits_{{1 \over 2}}^{{2 \over 3}} {{x^2}dx} } } \right\}} $$

= $$\left( {{x^2} - {{2{x^3}} \over 3}} \right)_{{1 \over 3}}^{{2 \over 3}} - \left\{ {\left( {{{{{\left( {x - 1} \right)}^3}} \over 3}} \right)_{{1 \over 3}}^{{1 \over 2}} + \left( {{{{x^3}} \over 3}} \right)_{{1 \over 2}}^{{2 \over 3}}} \right\}$$

$$ = {5 \over {108}}$$

$$\therefore$$ $$540A = 25$$

</details>

---

### Q83. (JEE MAIN 2023 · medium)

Let $$\alpha$$ be the area of the larger region bounded by the curve $$y^{2}=8 x$$ and the lines $$y=x$$ and $$x=2$$, which lies in the first quadrant. Then the value of $$3 \alpha$$ is equal to ___________.


**Answer:** 22

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1leq0fubs/f2abef4a-3124-4350-839e-3e7bfc1aa857/beb62c80-b85e-11ed-9fed-b1659a6c339b/file-1leq0fubt.png)

$${A_1} = \int\limits_0^2 {2\sqrt 2 \sqrt x  - xdx} $$

$$ = \left. {2\sqrt 2  \times {2 \over 3}\,.\,{x^{{3 \over 2}}} - {{{x^2}} \over 2}} \right]_0^2$$

$$ = {{4\sqrt 2 } \over 3} \times 2\sqrt 2  - 2$$

$$ = {{16} \over 3} - 2 = {{10} \over 3}$$

$${A_2} = \left. {\int\limits_2^8 {2\sqrt 2 \sqrt x  - xdx = {{4\sqrt 2 } \over 3}\,.\,{x^{{3 \over 2}}} - {{{x^2}} \over 2}} } \right]_2^8$$

$$ = {{4\sqrt 2 } \over 3}(16\sqrt 2  - 2\sqrt 2 ) - 30$$

$$ = {{112} \over 3} - 30 = {{22} \over 3}$$

$${A_2} > {A_1} \Rightarrow 3\alpha  = 22$$

</details>

---

### Q84. (JEE MAIN 2023 · medium)

If the area enclosed by the parabolas $$\mathrm{P_1:2y=5x^2}$$ and $$\mathrm{P_2:x^2-y+6=0}$$ is equal to the area enclosed by $$\mathrm{P_1}$$ and $$\mathrm{y=\alpha x,\alpha > 0}$$, then $$\alpha^3$$ is equal to ____________.


**Answer:** 600

<details><summary>Solution</summary>

$x^{2}+6=\frac{5}{2} x^{2} \Rightarrow x=\pm 2$

$$
\begin{aligned}
& \text { Area between } P_{1} \text { and } P_{2} \quad \text  { [Say } \left.A_{1}\right] \\\\
& =\int\limits_{-2}^{2}\left(x^{2}+6\right)-\frac{5}{2} x^{2} d x \\\\
& =2 \int\limits_{0}^{2}\left(6-\frac{3}{2} x^{2}\right) d x=2\left[6 x-\frac{x^{3}}{2}\right]_{0}^{2}=16
\end{aligned}
$$

$$
\begin{aligned}
& a x=\frac{5}{2} x^2 \Rightarrow x=0, \frac{2 a}{5} \\\\
& \text { Area between } P_1 \text { and } y=a x \quad \text { [Say } A_2 \text { ] } \\\\
& =\int\limits_0^{\frac{2 \alpha}{5}} a x-\frac{5}{2} x^2 d x \\\\
& \left.=\frac{a x^2}{2}-\frac{5}{6} x^3\right]_0^{\frac{2 a}{5}}: \frac{2 a^3}{75} \\\\
& A_1=A_2 \Rightarrow \frac{2 a^3}{75}=16 \\\\
& a^3=600
\end{aligned}
$$

</details>

---

### Q85. (JEE MAIN 2023 · medium)

If the area of the region bounded by the curves $$y^2-2y=-x,x+y=0$$ is A, then 8 A is equal to __________


**Answer:** 36

<details><summary>Solution</summary>

Area enclosed by

$$
\begin{aligned}
& y^{2}-2 y=-x \\\\
& x+y=0
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1le5i5l5v/1c86c1a0-48dd-4e1e-9be0-6401a21b507d/903a5b30-ad17-11ed-8a8c-4d67f5492755/file-1le5i5l5w.png)

Area $=\int_{0}^{3}\left(2 y-y^{2}\right)-(-y) d y$

$$
=\int_{0}^{3}\left(3 y-y^{2}\right) d y
$$

$$
\begin{aligned}
& \left.=\frac{3 y^{2}}{2}-\frac{y^{3}}{3}\right]_{0}^{3} \\\\
& =\frac{27}{2}-9 \\\\
& =\frac{27-18}{2}=\frac{9}{2}=A
\end{aligned}
$$

$8 A=\frac{9}{2} \times 8=36$ sq. units

</details>

---

### Q86. (JEE MAIN 2022 · medium)

The area of the region

$$\left\{(x, y):|x-1| \leq y \leq \sqrt{5-x^{2}}\right\}$$ is equal to :

A. $$\frac{5}{2} \sin ^{-1}\left(\frac{3}{5}\right)-\frac{1}{2}$$
B. $$\frac{5 \pi}{4}-\frac{3}{2}$$
C. $$\frac{3 \pi}{4}+\frac{3}{2}$$
D. $$\frac{5 \pi}{4}-\frac{1}{2}$$

**Answer:** D

<details><summary>Solution</summary>

$$A = \int\limits_{ - 1}^1 {\left( {\sqrt {5 - {x^2}}  - (1 - x)} \right)dx + \int\limits_1^2 {\left( {\sqrt {5 - {x^2}}  - (x - 1)} \right)dx} } $$

![](https://app-content.cdn.examgoal.net/image/1l7ssldo3/57b8d8ee-cd1f-4f78-8605-15da9040ba0e/e5f60c30-2f50-11ed-85dd-19dc023e9ad1/file-1l7ssldo4.png)

$$\left. {A = 2\left( {{x \over 2}\sqrt {5 - {x^2}}  + {5 \over 2}{{\sin }^{ - 1}}{x \over {\sqrt 5 }}} \right) - 2x} \right|_0^1 + \left. {{x \over 2}\sqrt {5 - {x^2}}  + {5 \over 2}{{\sin }^{ - 1}}{x \over {\sqrt 5 }} - {{{x^2}} \over 2} + x} \right|_1^2$$

$$ = \left( {{{5\pi } \over 4} - {1 \over 2}} \right)$$ sq. units

</details>

---

### Q87. (JEE MAIN 2022 · hard)

The area enclosed by the curves $$y=\log _{e}\left(x+\mathrm{e}^{2}\right), x=\log _{e}\left(\frac{2}{y}\right)$$ and $$x=\log _{\mathrm{e}} 2$$, above the line $$y=1$$ is:

A. $$2+\mathrm{e}-\log _{\mathrm{e}} 2$$
B. $$1+e-\log _{e} 2$$
C. $$e-\log _{e} 2$$
D. $$1+\log _{e} 2$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l97u3d0g/088f2998-8bd4-4720-8b55-fa1efe186501/bc448a00-4b62-11ed-80b9-4154b7faa509/file-1l97u3d0h.png)

According to NTA, the required region $A_2$ which is shaded in crossed lines and comes out to be

$$
A_2=\int_1^2\left(\ln \frac{2}{y}-e^y+e^2\right) d y=1+e-\ln 2
$$

But according to us the required region $A_1$ comes out to be shaded in parallel lines, which can be obtained as

$$
\begin{aligned}
A_1 &=\int_0^{\ln 2}\left(\ln \left(x+e^2\right)-2 e^{-x}\right) d x \\\\
&=\left.\left\{\left(x+e^2\right) \ln \left(x+e^2\right)-x+2 e^{-x}\right\}\right|_0 ^{\ln 2} \\\\
&=\left(\ln 2+e^2\right) \ln \left(\ln 2+e^2\right)-\ln 2+1 \\\\
& \quad-2 e^2-2 \\\\
&=\left(\ln 2+e^2\right) \ln \left(\ln 2+e^2\right)-\ln 2-2 e^2-1
\end{aligned}
$$

Not given in any option.

The region asked in the question is bounded by three curves

$$
\begin{aligned}
&y=\ln \left(x+e^2\right) \\\\
&x=\ln \left(\frac{2}{y}\right) \\\\
&x=\ln 2
\end{aligned}
$$

There is only one region which satisfies above requirement and which also lies above line $y=1$

 Line $y=1$ may or may not be the boundary of the region.

</details>

---

### Q88. (JEE MAIN 2022 · medium)

The area of the region enclosed by $$y \leq 4 x^{2}, x^{2} \leq 9 y$$ and $$y \leq 4$$, is equal to :

A. $$\frac{40}{3}$$
B. $$\frac{56}{3}$$
C. $$\frac{112}{3}$$
D. $$\frac{80}{3}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7q9zzgg/929f9d9b-01c4-4a4d-8457-02912d2b4071/9d5df400-2dee-11ed-a744-1fb8f3709cfa/file-1l7q9zzgh.png)

$$y \le 4{x^2},\,{x^2} \le 9y,\,y \le 4$$

So, required area

$$A = 2\int_0^4 {\left( {3\sqrt y  - {1 \over 2}\sqrt y } \right)dy} $$

$$ = 2\,.\,{5 \over 2}\,\,\,\,\,\,\,\,\left[ {{2 \over 3}{y^{{3 \over 2}}}} \right]_0^4$$

$$ = {{10} \over 3}\,\,\,\,\,\,\,\,\,\,\left[ {{4^{{3 \over 2}}} - 0} \right] = {{80} \over 3}$$

</details>

---

### Q89. (JEE MAIN 2022 · hard)

Consider a curve $$y=y(x)$$ in the first quadrant as shown in the figure. Let the area $$\mathrm{A}_{1}$$ is twice the area $$\mathrm{A}_{2}$$. Then the normal to the curve perpendicular to the line $$2 x-12 y=15$$ does NOT pass through the point.

![](https://app-content.cdn.examgoal.net/image/1l6ou8r1g/e72a8fa6-4236-4233-b47c-487ffb0c7011/ff0d8a40-1957-11ed-8f2a-2be009977168/file-1l6ou8r1h.png)

A. (6, 21)
B. (8, 9)
C. (10, $$-$$4)
D. (12, $$-$$15)

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7qa2cbj/f16ef20a-d0a5-47f2-a99e-77b83471fd40/deec2e00-2dee-11ed-a744-1fb8f3709cfa/file-1l7qa2cbk.png)

$${A_1} + {A_2} = xy - 8$$ & $${A_1} = 2{A_2}$$

$${A_1} + {{{A_1}} \over 2} = xy - 8$$

$${A_1} = {2 \over 3}(xy - 8)$$

$$\int\limits_4^x {f(x)dx = {2 \over 3}(xf(x) - 8)} $$

Differentiate w.r.t. x

$$f(x) = {2 \over 3}\{ xf'(x) + f(x)\} $$

$${2 \over 3}xf'(x) = {1 \over 3}f(x)$$

$$2\int {{{f'(x)} \over {f(x)}}dx = \int {{{dx} \over x}} } $$

$$2\ln f(x) = \ln x + \ln c$$

$${f^2}(x) = cx$$

Which passes through (4, 2)

$$4 = c \times 4 \Rightarrow c = 1$$

Equation of required curve

$${y^2} = x$$

Equation of normal having slope ($$-$$6) is

$$y =  - 6x - 2\left( {{1 \over 4}} \right)( - 6) - {1 \over 4}{( - 6)^3}$$

$$y =  - 6x + 57$$

Which does not pass through $$(10,\, - 4)$$

</details>

---

### Q90. (JEE MAIN 2022 · hard)

The area of the smaller region enclosed by the curves $$y^{2}=8 x+4$$ and  $$x^{2}+y^{2}+4 \sqrt{3} x-4=0$$ is equal to

A. $$\frac{1}{3}(2-12 \sqrt{3}+8 \pi)$$
B. $$\frac{1}{3}(2-12 \sqrt{3}+6 \pi)$$
C. $$\frac{1}{3}(4-12 \sqrt{3}+8 \pi)$$
D. $$\frac{1}{3}(4-12 \sqrt{3}+6 \pi)$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7ps543w/90436956-c0bb-4a4d-b417-ec2e224aeb75/c7ae54c0-2da8-11ed-8542-f96181a425b5/file-1l7ps543x.png)

$$\cos \theta  = {{2\sqrt 3 } \over 4} = {{\sqrt 3 } \over 2} \Rightarrow \theta  = 30^\circ $$

Area of the required region

$$ = {2 \over 3}\left( {4 \times {1 \over 2}} \right) + {4^2} \times {\pi  \over 6} - {1 \over 2} \times 4 \times 2\sqrt 3 $$

$$ = {4 \over 3} + {{8\pi } \over 3} - 4\sqrt 3  = {1 \over 3}\left\{ {4 - 12\sqrt 3  + 8\pi } \right\}$$

</details>

---

### Q91. (JEE MAIN 2022 · medium)

The area bounded by the curves $$y=\left|x^{2}-1\right|$$ and $$y=1$$ is

A. $$\frac{2}{3}(\sqrt{2}+1)$$
B. $$\frac{4}{3}(\sqrt{2}-1)$$
C. $$2(\sqrt{2}-1)$$
D. $$\frac{8}{3}(\sqrt{2}-1)$$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7nnzsdz/1978812c-886a-41da-a99e-ba9650919e28/fdc43870-2c7e-11ed-a18d-5933e4fde865/file-1l7nnzse0.png) 

Area $$ = 2\int\limits_0^{\sqrt 2 } {(1 - |{x^2} - 1|)dx} $$

$$2\left[ {\int\limits_0^1 {\left( {1 - (1 - {x^2})} \right)dx + \int\limits_1^{\sqrt 2 } {\left( {2 - {x^2}} \right)dx} } } \right]$$

$$ = 2\left[ {\left. {\left[ {{{{x^3}} \over 3}} \right]_0^1 + \left[ {2x - {{{x^3}} \over 3}} \right]_1^{\sqrt 2 }} \right]} \right]$$

$$ = 2\left( {{{4\sqrt 2  - 4} \over 3}} \right) = {8 \over 3}\left( {\sqrt 2  - 1} \right)$$

</details>

---

### Q92. (JEE MAIN 2022 · medium)

The odd natural number a, such that the area of the region bounded by y = 1, y = 3, x = 0, x = y^{a} is $${{364} \over 3}$$, is equal to :

A. 3
B. 5
C. 7
D. 9

**Answer:** B

<details><summary>Solution</summary>

$$\mathrm{a}$$ is a odd natural number and

$$\left| {\int\limits_1^3 {{y^a}dy} } \right| = {{364} \over 3}$$

$$ \Rightarrow \left| {{1 \over {a + 1}}\left( {{y^{a + 1}}} \right)_1^3} \right| = {{364} \over 3}$$

$$ \Rightarrow {{{3^{a + 1}} - 1} \over {a + 1}} = \, \pm \,{{364} \over 3}$$

Solving with $$( - )$$ sign,

$${{{3^{a + 1}} - 1} \over {a + 1}} = {{364} \over 3} \Rightarrow (a = 5)$$

Solving with $$( + )$$ sign,

$${{{3^{a + 1}} - 1} \over {a + 1}} = {{ - 364} \over 3}$$, No a exist

$$\therefore$$ $$(a = 5)$$

</details>

---

### Q93. (JEE MAIN 2022 · medium)

The area of the region given by

$$A=\left\{(x, y): x^{2} \leq y \leq \min \{x+2,4-3 x\}\right\}$$ is :

A. $$\frac{31}{8}$$
B. $$\frac{17}{6}$$
C. $$\frac{19}{6}$$
D. $$\frac{27}{8}$$

**Answer:** B

<details><summary>Solution</summary>

$A=\left\{(x, y): x^{2} \leq y \leq \min \{x+2,4-3 x\}\right.$

![](https://app-content.cdn.examgoal.net/image/1l97rmv56/3d3d2137-f038-407b-8cca-4933b5be4cbf/1f426190-4b59-11ed-bfde-e1cb3fafe700/file-1l97rmv57.png)

So area of required region

$$
\begin{aligned}
&A=\int_{-1}^{\frac{1}{2}}\left(x+2-x^{2}\right) d x+\int_{\frac{1}{2}}^{1}\left(4-3 x-x^{2}\right) d x \\\\
&=\left[\frac{x^{2}}{2}+2 x-\frac{x^{3}}{3}\right]_{-1}^{\frac{1}{2}}+\left[4 x-\frac{3 x^{2}}{2}-\frac{x^{3}}{3}\right]_{\frac{1}{2}}^{1} \\\\
&=\left(\frac{1}{8}+1-\frac{1}{24}\right)-\left(\frac{1}{2}-2+\frac{1}{3}\right)+\left(4-\frac{3}{2}-\frac{1}{3}\right)-\left(2-\frac{3}{8}-\frac{1}{24}\right) \\\\
&=\frac{17}{6}
\end{aligned}
$$

</details>

---

### Q94. (JEE MAIN 2022 · medium)

Let the locus of the centre $$(\alpha, \beta), \beta>0$$, of the circle which touches the circle $$x^{2}+(y-1)^{2}=1$$ externally and also touches the $$x$$-axis be $$\mathrm{L}$$. Then the area bounded by $$\mathrm{L}$$ and the line $$y=4$$ is:

A. $$
\frac{32 \sqrt{2}}{3}
$$
B. $$
\frac{40 \sqrt{2}}{3}
$$
C. $$\frac{64}{3}$$
D. $$
\frac{32}{3}
$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l97rzcly/4fa8a86d-de28-44c0-be52-7dde80194483/7a763360-4b5a-11ed-bfde-e1cb3fafe700/file-1l97rzclz.png)

Radius of circle $S$ touching $x$-axis and centre $(\alpha, \beta)$ is $|\beta|$. According to given conditions

$$
\begin{aligned}
&\alpha^{2}+(\beta-1)^{2}=(|\beta|+1)^{2} \\\\
&\alpha^{2}+\beta^{2}-2 \beta+1=\beta^{2}+1+2|\beta| \\\\
&\alpha^{2}=4 \beta \text { as } \beta>0
\end{aligned}
$$

$\therefore \quad$ Required louse is $L: x^{2}=4 y$

![](https://app-content.cdn.examgoal.net/image/1l97s0prs/1a087718-c94f-41f2-86cd-76314c7ef4ef/a0702f80-4b5a-11ed-bfde-e1cb3fafe700/file-1l97s0prt.png)

The area of shaded region $=2 \int_{0}^{4} 2 \sqrt{y} d y$

$$
\begin{aligned}
&=4 . {\left[\frac{y^{\frac{3}{2}}}{\frac{3}{2}}\right]_{0}^{4} } \\\\
&=\frac{64}{3} \text { square units. }
\end{aligned}
$$

</details>

---

### Q95. (JEE MAIN 2022 · medium)

The area enclosed by y^{2} = 8x and y = $$\sqrt2$$ x that lies outside the triangle formed by y = $$\sqrt2$$ x, x = 1, y = 2$$\sqrt2$$, is equal to:

A. $${{16\sqrt 2 } \over 6}$$
B. $${{11\sqrt 2 } \over 6}$$
C. $${{13\sqrt 2 } \over 6}$$
D. $${{5\sqrt 2 } \over 6}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5niit1g/6da14760-cb2e-4c6b-b5f6-e80807f5e0ce/291c7440-04d1-11ed-93b8-936002ac8631/file-1l5niit1h.png)

$$A\left( {2,2\sqrt 2 } \right),B\left( {1,2\sqrt 2 } \right),C\left( {1,\sqrt 2 } \right)$$

Area $$ = \int\limits_0^{4\sqrt 2 } {\left( {{y \over {\sqrt 2 }} - {{{y^2}} \over 8}} \right)dy - } $$ area ($$\Delta$$BAC)

$$ = \left[ {{{{y^2}} \over {2\sqrt 2 }} - {{{y^3}} \over {24}}} \right]_0^{4\sqrt 2 } - {1 \over 2} \times AB \times BC$$

$$ = 8\sqrt 2  - {{32 \times 4\sqrt 2 } \over {24}} - {1 \over 2} \times 1 \times \sqrt 2 $$

$$ = 8\sqrt 2  - {{16\sqrt 2 } \over 3} - {{\sqrt 2 } \over 2}$$

$$ = {{\sqrt 2 } \over 6}(48 - 32 - 3) = {{13\sqrt 2 } \over 6}$$

</details>

---

### Q96. (JEE MAIN 2022 · medium)

The area of the bounded region enclosed by the curve 

$$y = 3 - \left| {x - {1 \over 2}} \right| - |x + 1|$$ and the x-axis is :

A. $${9 \over 4}$$
B. $${45 \over 16}$$
C. $${27 \over 8}$$
D. $${63 \over 16}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l99thyns/e3d7926f-e2f7-4b54-82b0-67049b426481/fa7cf380-4c79-11ed-b94d-45a8040c2a81/file-1l99thynt.png)

$$
y=\left\{\begin{array}{cc}
2 x-\frac{7}{2} & x<-1 \\\\
\frac{3}{2} & -1 \leq x \leq \frac{1}{2} \\\\
\frac{5}{2}-2 x & x>\frac{1}{2}
\end{array}\right.
$$

$$
y=3-\left|x-\frac{1}{2}\right|-|x+1|
$$

Area of shaded region (required area)

$$
=\frac{1}{2}\left(3+\frac{3}{2}\right) \cdot \frac{3}{2}=\frac{27}{8}
$$

</details>

---

### Q97. (JEE MAIN 2022 · medium)

The area of the region S = {(x, y) : y^{2} $$\le$$ 8x, y $$\ge$$ $$\sqrt2$$x, x $$\ge$$ 1} is

A. $${{13\sqrt 2 } \over 6}$$
B. $${{11\sqrt 2 } \over 6}$$
C. $${{5\sqrt 2 } \over 6}$$
D. $${{19\sqrt 2 } \over 6}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5obth1c/3674f2a1-bb5f-42c5-bcda-0e644fc0ece5/ba7c4f10-0543-11ed-987f-3938cfc0f7f1/file-1l5obth1d.png) 

Required area

$$ = \int\limits_1^4 {\left( {\sqrt {8x}  - \sqrt 2 x} \right)dx} $$

$$ = \left. {{{2\sqrt 8 } \over 3}{x^{{3 \over 2}}} - {{{x^2}} \over {\sqrt 2 }}} \right|_1^4$$

$$ = {{16\sqrt 3 } \over 3} - {{16} \over {\sqrt 2 }} - {{2\sqrt 8 } \over 3} + {1 \over {\sqrt 2 }}$$

$$ = {{11\sqrt 2 } \over 6}$$ sq. units

</details>

---

### Q98. (JEE MAIN 2022 · medium)

The area of the region bounded by y^{2} = 8x and y^{2} = 16(3 $$-$$ x) is equal to:

A. $${{32} \over 3}$$
B. $${{40} \over 3}$$
C. 16
D. 19

**Answer:** C

<details><summary>Solution</summary>

$${c_1}:{y^2} = 8x$$

$${c_2}:{y^2} = 16(3 - x)$$

 ![](https://app-content.cdn.examgoal.net/image/1l5qp2am3/c5e50fc7-f237-4ff6-b8a1-b5d6a9b181f3/17c870b0-0691-11ed-93bf-f57702a71509/file-1l5qp2am4.png)

Solving c_{1} and c_{2}

$$48 - 16x = 8x$$

$$x = 2$$

$$\therefore$$ $$y =  \pm \,4$$

$$\therefore$$ Area of shaded region

$$ = 2\int\limits_0^4 {\left\{ {\left( {{{48 - {y^2}} \over {16}}} \right) - \left( {{{{y^2}} \over 8}} \right)} \right\}dy} $$

$$ = {1 \over 8}\left[ {48y - {y^3}} \right]_0^4 = 16$$

</details>

---

### Q99. (JEE MAIN 2022 · medium)

The area bounded by the curve y = |x^{2} $$-$$ 9| and the line y = 3 is :

A. $$4(2\sqrt 3  + \sqrt 6  - 4)$$
B. $$4(4\sqrt 3  + \sqrt 6  - 4)$$
C. $$8(4\sqrt 3  + 3\sqrt 6  - 9)$$
D. $$8(4\sqrt 3  + 2\sqrt 6  - 9)$$

**Answer:** D

<details><summary>Solution</summary>

$$y = 3$$ and $$y = |{x^2} - 9|$$

Intersect in first quadrant at $$x = \sqrt 6 $$ and $$x = \sqrt {12} $$

![](https://app-content.cdn.examgoal.net/image/1l5rh7hff/4ef2bdc8-3288-4017-9611-a67305104639/27b58cb0-06ff-11ed-b821-f5ba0940c0a2/file-1l5rh7hfg.png)

Required area

$$ = 2\left[ {{2 \over 3}\left( {6 \times \sqrt 6 } \right) + \int\limits_{\sqrt 6 }^3 {\left( {3 - \left( {9 - {x^2}} \right)} \right)dx + \int\limits_3^{\sqrt {12} } {\left( {3 - \left( {{x^2} - 9} \right)} \right)dx} } } \right]$$

$$ = 2\left[ {4\sqrt 6  + \left. {\left( {{{{x^3}} \over 3} - 6x} \right)} \right|_{\sqrt 6 }^3 + \left. {\left( {12x - {{{x^3}} \over 3}} \right)} \right|_3^{\sqrt {12} }} \right]$$

$$ = 2\left[ {4\sqrt 6  + \left( {4\sqrt 6  - 9} \right) + \left( {8\sqrt {12}  - 27} \right)} \right]$$

$$ = 2\left[ {8\sqrt 6  + 16\sqrt 3  - 36} \right] = 8\left[ {2\sqrt 6  + 4\sqrt 3  - 9} \right]$$

</details>

---

### Q100. (JEE MAIN 2022 · medium)

The area of the region enclosed between the parabolas y^{2} = 2x $$-$$ 1 and y^{2} = 4x $$-$$ 3 is

A. $${1 \over {3}}$$
B. $${1 \over {6}}$$
C. $${2 \over {3}}$$
D. $${3 \over {4}}$$

**Answer:** A

<details><summary>Solution</summary>

Area of the shaded region

![](https://app-content.cdn.examgoal.net/image/1l5th819e/347b9698-98c3-43fc-baeb-9ed9884fb187/c8540420-0818-11ed-98aa-f9038709a939/file-1l5th819f.png)

$$ = 2\int_0^1 {\left( {{{{y^2} + 3} \over 4} - {{{y^2} + 1} \over 2}} \right)dy} $$

$$ = 2\int_0^1 {\left( {{1 \over 4} - {{{y^2}} \over 4}} \right)dy} $$

$$ = 2\left[ {{1 \over 4} - {1 \over {12}}} \right] = {1 \over 3}$$

</details>

---

### Q101. (JEE MAIN 2022 · medium)

Let the area enclosed by the x-axis, and the tangent and normal drawn to the curve $$4{x^3} - 3x{y^2} + 6{x^2} - 5xy - 8{y^2} + 9x + 14 = 0$$ at the point ($$-$$2, 3) be A. Then 8A is equal to ______________.


**Answer:** 170

<details><summary>Solution</summary>

$$
\begin{aligned}
& 4 x^3-3 x y^2+6 x^2-5 x y-8 y^2+9 x+14=0 \text { at }  P(-2,3) \\\\
& 12 x^2-3\left(y^2+2 y x y^{\prime}\right)+12 x-5\left(x y^{\prime}+y\right)-16 y y^{\prime}  + 9=0 \\\\
& 48-3\left(9-12 y^{\prime}\right)-24-5\left(-2 y^{\prime}+3\right)-48 y^{\prime}+9 =0 \\\\
& y^{\prime}=-9 / 2 \\\\
& \text { Tangent } y-3=-\frac{9}{2}(x+2) \Rightarrow 9 x+2 y=-12 \\\\
& \text { Normal : } y-3=\frac{2}{9}(x+2) \Rightarrow 9 y-2 x=31
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1lc3zqoek/4bbf8e50-e22c-45d7-936b-72d7ce06a9e2/55dcbdb0-84aa-11ed-bd29-d15f3a725cdf/file-1lc3zqoel.png)

$$
\begin{aligned}
& \text { Area }=\frac{1}{2}\left(\frac{31}{2}-4\right) \times 3=\frac{85}{4} \\\\
& 8 \mathrm{~A}=170
\end{aligned}
$$

</details>

---

### Q102. (JEE MAIN 2022 · hard)

If for some $$\alpha$$ > 0, the area of the region $$\{ (x,y):|x + \alpha | \le y \le 2 - |x|\} $$ is equal to $${3 \over 2}$$, then the area of the region $$\{ (x,y):0 \le y \le x + 2\alpha ,\,|x| \le 1\} $$ is equal to ____________.


**Answer:** 4

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l65usgec/bd118792-9d01-40fb-b8a3-8435f69bbadb/3ead1c40-0ee7-11ed-a7de-eff776fdb55c/file-1l65usged.png)

Point A is the intersection of y = x + $$\alpha$$ and y = 2 $$-$$ x lines.

$$\therefore$$ $$y = 2 - y + \alpha $$

$$ \Rightarrow 2y = 2 + \alpha $$

$$ \Rightarrow y = {{2 + \alpha } \over 2}$$

and $$x = 2 - {{2 + \alpha } \over 2} = {{2 - \alpha } \over 2}$$

$$\therefore$$ Point $$A = \left( {{{2 - \alpha } \over 2},{{2 + \alpha } \over 2}} \right)$$

$$\therefore$$ AN = y-coordinate of point $$A = {{2 + \alpha } \over 2}$$

Point B is the intersection of $$y = 2 + x$$ and $$y =  - x - \alpha $$ lines.

$$\therefore$$ $$y = 2 - y - \alpha $$

$$ \Rightarrow 2y = 2 - \alpha $$

$$ \Rightarrow y = {{2 - \alpha } \over 2}$$

$$\therefore$$ $$x = {{2 - \alpha } \over 2} - 2 = {{2 - \alpha  - 4} \over 2} = {{ - \alpha  - 2} \over 2}$$

$$\therefore$$ Point $$B = \left( {{{ - \alpha  - 2} \over 2},{{2 - \alpha } \over 2}} \right)$$

$$\therefore$$ $$BM = y - $$coordinate of point $$B = {{2 - \alpha } \over 2}$$

Area of the common region $$BRAE$$

$$ = \Delta CDE - \left( {\Delta BCR + \Delta ARD} \right)$$

$$ = {1 \over 2} \times 4 \times 2 - \left( {{1 \over 2}( - \alpha  + 2) \times BM + {1 \over 2} \times (2 + \alpha ) \times AN} \right)$$

$$ = 4 - \left( {{1 \over 2} \times (2 - \alpha ) \times {{(2 - \alpha )} \over 2} + {1 \over 2} \times (2 + \alpha ) \times {{2 + \alpha } \over 2}} \right)$$

$$ = 4 - \left[ {{{{{(2 - \alpha )}^2}} \over 4} + {{{{(2 + \alpha )}^2}} \over 4}} \right]$$

Given, $$4 - \left[ {{{{{(2 - \alpha )}^2}} \over 4} + {{{{(2 + \alpha )}^2}} \over 4}} \right] = {3 \over 2}$$

$$ \Rightarrow {{{{(2 - \alpha )}^2}} \over 4} + {{{{(2 + \alpha )}^2}} \over 4} = {5 \over 2}$$

$$ \Rightarrow {(2 - \alpha )^2} + {(2 + \alpha )^2} = 10$$

$$ \Rightarrow 4 + {\alpha ^2} - 4\alpha  + 4 + {\alpha ^2} + 4\alpha  = 10$$

$$ \Rightarrow 2{\alpha ^2} + 8 = 10$$

$$ \Rightarrow 2{\alpha ^2} = 2$$

$$ \Rightarrow {\alpha ^2} = 1$$

$$ \Rightarrow \alpha  = \, \pm \,1$$

Given that $$\alpha  > 0$$ so accepted value of $$\alpha  =  + \,1$$.

Now, $$0 \le y \le x + 2\alpha $$ and $$|x| \le 1$$

$$ \Rightarrow 0 \le y \le x + 2$$ and $$ - 1 \le x \le 1$$

![](https://app-content.cdn.examgoal.net/image/1l65uu2u5/3cd72241-ee42-4674-8663-b746043011c3/6bd1a8d0-0ee7-11ed-a7de-eff776fdb55c/file-1l65uu2u6.png)

Area of $$ABCD = {1 \over 2}(1 + 3) \times (1 - ( - 1))$$

$$ = {1 \over 2} \times 4 \times 2$$

$$ = 4$$ sq. unit

</details>

---

### Q103. (JEE MAIN 2022 · hard)

For real numbers a, b (a > b > 0), let

Area $$\left\{ {(x,y):{x^2} + {y^2} \le {a^2}\,and\,{{{x^2}} \over {{a^2}}} + {{{y^2}} \over {{b^2}}} \ge 1} \right\} = 30\pi $$ 

and

Area $$\left\{ {(x,y):{x^2} + {y^2} \le {b^2}\,and\,{{{x^2}} \over {{a^2}}} + {{{y^2}} \over {{b^2}}} \le 1} \right\} = 18\pi $$

Then, the value of (a $$-$$ b)^{2} is equal to ___________.


**Answer:** 12

<details><summary>Solution</summary>

$x^{2}+y^{2} \leq a^{2}$ is interior of circle

and $\frac{x^{2}}{a^{2}}+\frac{y^{2}}{b^{2}} \geq 1$ is exterior of ellipse

![](https://app-content.cdn.examgoal.net/image/1lc5rg14e/3ec2057b-efed-4095-9156-11e5f06f21d7/760d25d0-85a3-11ed-b688-91788a069596/file-1lc5rg14f.png)

$\therefore$ Area $=\pi a^{2}-\pi a b=30 \pi$

Similarly $x^{2}+y^{2} \geq b^{2}$ and $\frac{x^{2}}{a^{2}}+\frac{y^{2}}{b^{2}} \leq 1$ gives

$\pi a b-\pi b^{2}=18 \pi$

By (1) and (2), $\frac{a}{b}=\frac{5}{3} \Rightarrow a=\frac{5 b}{3}$

$\Rightarrow \pi \cdot \frac{25 b^{2}}{9}-\pi \cdot \frac{5 b^{2}}{3}=30 \pi$

$\Rightarrow\left(\frac{25}{9}-\frac{5}{3}\right) b^{2}=30$

$\Rightarrow \frac{10}{9} b^{2}=30 \Rightarrow b^{2}=27$

and $a^{2}=\frac{25}{9} \cdot 27=75$

$(a-b)^{2}=(5 \sqrt{3}-3 \sqrt{3})^{2}=3 \cdot 4=12$

</details>

---

### Q104. (JEE MAIN 2022 · hard)

If the area of the region $$\left\{ {(x,y):{x^{{2 \over 3}}} + {y^{{2 \over 3}}} \le 1,\,x + y \ge 0,\,y \ge 0} \right\}$$ is A, then $${{256A} \over \pi }$$ is equal to __________.


**Answer:** 36

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5p7lae4/469ec989-bde2-4216-be88-8dbb75d383c8/fb02f1c0-05bf-11ed-8617-d71e6444d1a0/file-1l5p7lae5.png)

$$\therefore$$ Area of shaded region

$$ = \int\limits_{ - {{\left( {{1 \over 2}} \right)}^{{3 \over 2}}}}^0 {\left( {{{\left( {1 - {x^{{2 \over 3}}}} \right)}^{{3 \over 2}}} + x} \right)dx + \int\limits_0^1 {{{\left( {1 - {x^{{2 \over 3}}}} \right)}^{{3 \over 2}}}dx} } $$

$$ = \int\limits_{ - {{\left( {{1 \over 2}} \right)}^{{3 \over 2}}}}^0 {{{\left( {1 - {x^{{2 \over 3}}}} \right)}^{{3 \over 2}}}dx + \int\limits_{ - {{\left( {{1 \over 2}} \right)}^{{3 \over 2}}}}^0 {xdx} } $$

Let $$x = {\sin ^3}\theta $$

$$\therefore$$ $$dx = 3{\sin ^2}\theta \cos \theta d\theta $$

$$ = \int\limits_{ - {\pi  \over 4}}^{{\pi  \over 2}} {3{{\sin }^2}\theta {{\cos }^4}\theta d\theta  + \left( {0 + {1 \over {16}}} \right)} $$

$$ = {{9\pi } \over {64}} + {1 \over {16}} - {1 \over {16}} = {{36\pi } \over {256}} = A$$

$$\therefore$$ $${{256A} \over \pi } = 36$$

</details>

---

### Q105. (JEE MAIN 2022 · hard)

Let

$${A_1} = \left\{ {(x,y):|x| \le {y^2},|x| + 2y \le 8} \right\}$$ and

$${A_2} = \left\{ {(x,y):|x| + |y| \le k} \right\}$$. If 27 (Area A_{1}) = 5 (Area A_{2}), then k is equal to :


**Answer:** 6

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5q9zfw8/6cdd28b7-2353-4e56-94fa-08f93a22752d/1f7f8b80-0656-11ed-903e-c9687588b3f3/file-1l5q9zfw9.png)

Required area (above x-axis)

$${A_1} = 2\int\limits_0^4 {\left( {{{8 - x} \over 2} - \sqrt x } \right)dx} $$

$$ = 2\left( {16 - {{16} \over 4} - {8 \over {3/2}}} \right) = {{40} \over 3}$$

and $${A_2} = 4\left( {{1 \over 2}\,.\,{k^2}} \right) = 2{k^2}$$

![](https://app-content.cdn.examgoal.net/image/1l5qa0x8z/b3f515b6-b4dd-4a2e-b38c-8edeeca6de75/48b68a30-0656-11ed-903e-c9687588b3f3/file-1l5qa0x90.png)

$$\therefore$$ $$27\,.\,{{40} \over 3} = 5\,.\,(2{k^2})$$

$$\Rightarrow$$ k = 6

</details>

---

### Q106. (JEE MAIN 2022 · medium)

The area (in sq. units) of the region enclosed between the parabola y^{2} = 2x and the line x + y = 4 is __________.


**Answer:** 18

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5v6294y/2f8c41d0-8e8c-4db4-b12e-8da89b735e16/b46f9a20-0906-11ed-a790-b11fa70c8a36/file-1l5v6294z.png)

The required area $$ = \int_{ - 4}^2 {\left( {4 - y - {{{y^2}} \over 2}} \right)dy} $$

$$ = \left[ {4y - {{{y^2}} \over 2} - {{{y^3}} \over 6}} \right]_{ - 4}^2$$

$$ = 18$$ square units

</details>

---

### Q107. (JEE MAIN 2022 · medium)

Let S be the region bounded by the curves y = x^{3} and y^{2} = x. The curve y = 2|x| divides S into two regions of areas R_{1}, R_{2}. If max {R_{1}, R_{2}} = R_{2}, then $${{{R_2}} \over {{R_1}}}$$ is equal to ______________.


**Answer:** 19

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l8lc1nby/e7dc3cf8-3c01-44b7-9f93-5093bb7a6fcf/ea0230d0-3f02-11ed-8d74-051dc2e154aa/file-1l8lc1nbz.png)
$C_{1}: y=x^{3}$

 $C_{2}: y^{2}=x$

and $C_{3}=y=2|x|$

$C_{1}$ and $C_{2}$ intersect at $(1,1)$

$C_{2}$ and $C_{3}$ intersect at $\left(\frac{1}{4}, \frac{1}{2}\right)$

Clearly $R_{1}=\int_{0}^{1 / 4}(\sqrt{x}-2 x) d x=\frac{2}{3}\left(\frac{1}{8}\right)-\frac{1}{16}=\frac{1}{48}$

and $R_{1}+R_{2}=\int_{0}^{1}\left(\sqrt{x}-x^{3}\right) d x=\frac{2}{3}-\frac{1}{4}=\frac{5}{12}$

So, $\frac{R_{1}+R_{2}}{R_{1}}=\frac{5 / 12}{1 / 48} \Rightarrow 1+\frac{R_{2}}{R_{1}}=20$

$\Rightarrow \frac{R_{2}}{R_{1}}=19$

</details>

---

### Q108. (JEE MAIN 2021 · medium)

The area, enclosed by the curves $$y = \sin x + \cos x$$ and $$y = \left| {\cos x - \sin x} \right|$$ and the lines $$x = 0,x = {\pi  \over 2}$$, is :

A. $$2\sqrt 2 (\sqrt 2  - 1)$$
B. $$2(\sqrt 2  + 1)$$
C. $$4(\sqrt 2  - 1)$$
D. $$2\sqrt 2 (\sqrt 2  + 1)$$

**Answer:** A

<details><summary>Solution</summary>

$$A = \int_0^{{\pi  \over 2}} {\left( {(\sin x + \cos x) - \left| {\cos x - \sin x} \right|} \right)\,dx} $$

$$A = \int_0^{{\pi  \over 2}} {\left( {(\sin x + \cos x) - (\cos x - \sin x)} \right)\,dx}  + \int_{{\pi  \over 4}}^{{\pi  \over 2}} {\left( {(\sin x + \cos x) - (\sin x - \cos x)} \right)\,dx} $$

$$A = 2\int_0^{{\pi  \over 2}} {\sin x\,dx + 2\int_{{\pi  \over 4}}^{{\pi  \over 2}} {\cos x\,dx} } $$

$$A =  - 2\left( {{1 \over {\sqrt 2 }} - 1} \right) + \left( {1 - {1 \over {\sqrt 2 }}} \right)$$

$$A = 4 - 2\sqrt 2  = 2\sqrt 2 (\sqrt 2  - 1)$$

Option (a)

</details>

---

### Q109. (JEE MAIN 2021 · medium)

The area of the region bounded by the parabola (y $$-$$ 2)^{2} = (x $$-$$ 1), the tangent to it at the point whose ordinate is 3 and the x-axis is :

A. 9
B. 10
C. 4
D. 6

**Answer:** A

<details><summary>Solution</summary>

y = 3 $$\Rightarrow$$ x = 2

Point is (2, 3)

Diff. w.r.t x

2 (y $$-$$ 2) y' = 1

$$\Rightarrow$$ $$y' = {1 \over {2(y - 2)}}$$

$$ \Rightarrow y{'_{(2,3)}} = {1 \over 2}$$

$$ \Rightarrow {{y - 3} \over {x - 2}} = {1 \over 2} \Rightarrow x - 2y + 4 = 0$$

Area $$ = \int\limits_0^3 {\left( {{{(y - 2)}^2} + 1 - (2y - 4)} \right)} \,dy$$

= 9 sq. units

 ![](https://imagex.cdn.examgoal.net/1ktsrje3y/a6cbd40e-25c1-42b9-b0fa-9811d29a1747/be3ffbf0-1a21-11ec-a0b7-9b5a0860a9f1/file-1ktsrje3z.jpeg)

</details>

---

### Q110. (JEE MAIN 2021 · medium)

The area of the region bounded by y $$-$$ x = 2 and x^{2} = y is equal to :

A. $${{16} \over 3}$$
B. $${{2} \over 3}$$
C. $${{9} \over 2}$$
D. $${{4} \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ks2r5qt3/1b93a478-621f-4a11-ba06-e8666a1c1250/aa77a780-f807-11eb-8e1b-d9252ac0b96d/file-1ks2r5qt4.png)

y $$-$$ x = 2, x^{2} = y

Now, x^{2} = 2 + x

$$\Rightarrow$$ x^{2} $$-$$ x $$-$$ 2 = 0

$$\Rightarrow$$ (x + 1)(x $$-$$ 2) = 0

Area = $$\int\limits_{ - 1}^2 {(2 + x - {x^2})} $$

$$ = \left| {2x + {{{x^2}} \over 2} - {{{x^3}} \over 3}} \right|_{ - 1}^2$$

$$ = \left( {4 + 2 - {8 \over 3}} \right) - \left( { - 2 + {1 \over 2} + {1 \over 3}} \right)$$

$$ = 6 - 3 + 2 - {1 \over 2} = {9 \over 2}$$

</details>

---

### Q111. (JEE MAIN 2021 · medium)

If the area of the bounded region 
$$R = \left\{ {(x,y):\max \{ 0,{{\log }_e}x\}  \le y \le {2^x},{1 \over 2} \le x \le 2} \right\}$$ is , 
$$\alpha {({\log _e}2)^{ - 1}} + \beta ({\log _e}2) + \gamma $$, then the value of $${(\alpha  + \beta  - 2\lambda )^2}$$ is equal to :

A. 8
B. 2
C. 4
D. 1

**Answer:** B

<details><summary>Solution</summary>

$$R = \left\{ {(x,y):\max \{ 0,{{\log }_e}x\}  \le y \le {2^x},{1 \over 2} \le x \le 2} \right\}$$

![](https://imagex.cdn.examgoal.net/1ks21g79m/5516a92b-8bf3-40ca-a1a4-b04ed38ce916/1fea22a0-f7a3-11eb-92c1-6d24961c245f/file-1ks21g79n.png)

$$\int\limits_{{1 \over 2}}^2 {{2^x}dx}  - \int\limits_1^2 {\ln xdx} $$

$$ \Rightarrow \left[ {{{{2^x}} \over {\ln 2}}} \right]_{1/2}^2 - [x\ln x - x]_1^2$$

$$ \Rightarrow {{({2^2}) - {2^{1/2}}} \over {{{\log }_e}2}} - (2\ln 2 - 1)$$

$$ \Rightarrow {{\left( {{2^2} - \sqrt 2 } \right)} \over {{{\log }_e}2}} - 2\ln 2 + 1$$

$$\therefore$$ $$\alpha  = {2^2} - \sqrt 2 $$, $$\beta  =  - 2$$, $$\gamma  = 1$$

$$ \therefore {(\alpha  + \beta  + 2\gamma )^2}$$

$$ = {({2^2} - \sqrt 2  - 2 - 2)^2}$$

$$ = {(\sqrt 2 )^2} = 2$$

</details>

---

### Q112. (JEE MAIN 2021 · medium)

The area (in sq. units) of the region, given by the set $$\{ (x,y) \in R \times R|x \ge 0,2{x^2} \le y \le 4 - 2x\} $$ is :

A. $${8 \over 3}$$
B. $${{17} \over 3}$$
C. $${{13} \over 3}$$
D. $${7 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krwhr9yh/133b4b7e-d942-4862-a75d-37ff56c8c5d5/32104190-f496-11eb-9dc6-a7061d629865/file-1krwhr9yi.png)
Required area = $$\left. {\int\limits_0^1 {\left( {4 - 2x - 2{x^2}} \right)dx = 4x - {x^2} - {{2{x^3}} \over 3}} } \right|_0^1$$

$$ = 4 - 1 - {2 \over 3} = {7 \over 3}$$

</details>

---

### Q113. (JEE MAIN 2021 · hard)

The area bounded by the curve 4y^{2} = x^{2}(4 $$-$$ x)(x $$-$$ 2) is equal to :

A. $${\pi  \over {16}}$$
B. $${\pi  \over {8}}$$
C. $${3\pi  \over {2}}$$
D. $${3\pi  \over {8}}$$

**Answer:** C

<details><summary>Solution</summary>

Given,

4y^{2} = x^{2}(4 $$-$$ x)(x $$-$$ 2) ..... (1)

Here, Left hand side 4y^{2} is always positive. So Right hand side should also be positive.

In x$$\in$$ [2, 4] Right hand side is positive.

By putting y = $$-$$y in equation (1), equation remains same. So, graph is symmetric about x axis.

 ![](https://imagex.cdn.examgoal.net/1kmtidhla/863be248-9825-44b0-aaf6-7a22a9778d83/2ceb4df0-8ff5-11eb-8dc2-2d770738b30d/file-1kmtidhlb-1400w.jpeg) 

Required Area = 2A_{1}

$$ = 2\int_2^4 y dx$$

$$ = \int_2^4 {x\sqrt {(x - 2)(4 - x)} } dx$$

put $$x = 4{\sin ^2}\theta  + 2{\cos ^2}\theta $$

$$ \Rightarrow dx = \left[ {4(2\sin \theta \cos \theta  - 4\sin \theta \cos \theta )} \right]d\theta $$

$$ \Rightarrow dx = 4\sin \theta \cos \theta d\theta $$

When lower limit = 2 then 

$$2 = 4{\sin ^2}\theta  + 2{\cos ^2}\theta $$

$$ \Rightarrow 4(1 - {\cos ^2}\theta ) + 2{\cos ^2}\theta  = 2$$

$$ \Rightarrow 4 - 4{\cos ^2}\theta  + 2{\cos ^2}\theta  = 2$$

$$ \Rightarrow 2{\cos ^2}\theta  = 2$$

$$ \Rightarrow \cos \theta  =  \pm 1$$

$$ \Rightarrow \theta  = 0,\pi {} $$

When upper limit = 4 then

$$4 = 4{\sin ^2}\theta  + 2{\cos ^2}\theta $$

$$ \Rightarrow  - 2{\cos ^2}\theta  = 0$$

$$ \Rightarrow \theta  = {{\pi {} } \over 2}$$

$$ \therefore $$ Range of $$\theta$$ = 0 to $${{{\pi {} } \over 2}}$$

$$ \therefore $$ Area = $$ \int_0^{{{\pi {} } \over 2}} {(4{{\sin }^2}\theta  + 2{{\cos }^2}\theta )\sqrt {(2{{\sin }^2}\theta )(2{{\cos }^2}\theta )} (4\sin \theta \cos \theta )d\theta } $$

$$ = \int_0^{{{\pi {} } \over 2}} {(4{{\sin }^2}\theta  + 2{{\cos }^2}\theta )8{{\sin }^2}\theta {{\cos }^2}\theta d\theta } $$

$$ = 32\int_0^{{{\pi {} } \over 2}} {{{\sin }^4}\theta {{\cos }^2}\theta d\theta }  + 16\int_0^{{{\pi {} } \over 2}} {{{\sin }^2}\theta {{\cos }^2}\theta d\theta } $$

Using Wallis formula,

$$ = 32.{{3.1.1} \over {6.4.2}}.{{\pi {} } \over 2} + 16.{{1.3.1} \over {6.4.2}}.{{\pi {} } \over 2}$$

$$ = \pi {}  + {{\pi {} } \over 2}$$

$$ = {{3\pi {} } \over 2}$$

</details>

---

### Q114. (JEE MAIN 2021 · medium)

Let A_{1} be the area of the region bounded by the curves y = sinx, y = cosx and y-axis in the first quadrant. Also, let A_{2} be the area of the region bounded by the curves y = sinx, y = cosx, x-axis and x = $${\pi  \over 2}$$ in the first quadrant. Then,

A. $${A_1}:{A_2} = 1:\sqrt 2 $$ and $${A_1} + {A_2} = 1$$
B. $${A_1} = {A_2}$$ and $${A_1} + {A_2} = \sqrt 2 $$
C. $$2{A_1} = {A_2}$$ and $${A_1} + {A_2} = 1 + \sqrt 2 $$
D. $${A_1}:{A_2} = 1:2$$ and $${A_1} + {A_2} = 1$$

**Answer:** A

<details><summary>Solution</summary>

$${A_1} + {A_2} = \int\limits_0^{\pi /2} {\cos x.\,dx = \left. {\sin x} \right|_0^{\pi /2}}  = 1$$

![](https://imagex.cdn.examgoal.net/1km0gd2un/482af6c4-5f60-43fd-8e38-cd2131cd634e/9470e3f0-7ffa-11eb-adeb-e52fb42eec70/file-1km0gd2uo-320w.png)

$${A_1} = \left. {\int\limits_0^{\pi /4} {(\cos x - \sin x)dx = (\sin x + \cos x)} } \right|_0^{\pi /4} = \sqrt 2  - 1$$

$$ \therefore $$ $${A_2} = 1 - \left( {\sqrt 2  - 1} \right) = 2 - \sqrt 2 $$

$$ \therefore $$ $${{{A_1}} \over {{A_2}}} = {{\sqrt 2  - 1} \over {\sqrt 2 \left( {\sqrt 2  - 1} \right)}} = {1 \over {\sqrt 2 }}$$

</details>

---

### Q115. (JEE MAIN 2021 · easy)

The area of the region : $$R = \{ (x,y):5{x^2} \le y \le 2{x^2} + 9\} $$ is :

A. $$6\sqrt 3 $$ square units
B. $$12\sqrt 3 $$ square units
C. $$11\sqrt 3 $$ square units
D. $$9\sqrt 3 $$ square units

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kr03oyfu/dd3d5cb8-ec35-49e2-85ef-136d2a8819cb/1cf592b0-e2c6-11eb-9ee2-a3835bbcf002/file-1kr03oyfv.png)

Required area

$$ = 2\int\limits_0^{\sqrt 3 } {\left( {2{x^2} + 9 - 5{x^2}} \right)} dx$$

$$ = 2\int\limits_0^{\sqrt 3 } {\left( {9 - 3{x^2}} \right)dx} $$

$$ = 2|\,9x - {x^3}\,|_0^{\sqrt 3 } = 12\sqrt 3 $$

</details>

---

### Q116. (JEE MAIN 2021 · medium)

The area (in sq. units) of the part of the circle x^{2} + y^{2} = 36, which is outside the parabola
y^{2} = 9x, is :

A. $$12\pi  - 3\sqrt 3 $$
B. $$24\pi  + 3\sqrt 3 $$
C. $$24\pi  - 3\sqrt 3 $$
D. $$12\pi  + 3\sqrt 3 $$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1klrnxckd/120ae824-f6d9-46d4-88d2-fb0bd333ed18/1a301fe0-7b25-11eb-820e-bd55b11f3484/file-1klrnxcke-1040w.jpeg) 
$${x^2} + {y^2} = 36$$ and $${y^2} = 9x$$

$$ \therefore $$ $${x^2} + 9x - 36 = 0$$

$$ \Rightarrow x = 3, - 12$$

Required Area, 

$$A = \pi  {{{(6)}^2}}  - 2\left[ {{A_1} + {A_2}} \right]$$

$$A = \pi {{{(6)}^2} - 2\left[ {\int_0^3 {\sqrt {9x} dx + \int_3^6 {\sqrt {36 - {x^2}} } dx} } \right]} $$

$$ = 36\pi -  $$$$2\left[ {\left[ {3 \times {2 \over 3}{x^{{3 \over 2}}}} \right]_0^3 + \left[ {{x \over 2}\sqrt {36 - {x^2}}  + {{36} \over 2}{{\sin }^{ - 1}}{x \over 6}} \right]_3^6} \right]$$

$$ = 36\pi -  $$$$2\left[ {\left[ {2{x^{{3 \over 2}}}} \right]_0^3 + \left[ {{x \over 2}\sqrt {36 - {x^2}}  + 18{{\sin }^{ - 1}}{x \over 6}} \right]_3^6} \right]$$

$$ = 36\pi -  $$$$2\left[ {\left[ {6\sqrt 3  - 0} \right] + \left[ {\left( {0 + 18{{\sin }^{ - 1}}{6 \over 6}} \right) - \left( {{3 \over 2} \times 3\sqrt 3  + 18{{\sin }^{ - 1}}{3 \over 6}} \right)} \right]} \right]$$

$$ = 36\pi -  $$$$2\left[ {\left[ {6\sqrt 3 } \right] + \left[ {\left( {{{18\pi } \over 2}} \right) - \left( {{3 \over 2} \times 3\sqrt 3  + {{18\pi } \over 6}} \right)} \right]} \right]$$

$$ = 36\pi -  $$ $$\left( {12\sqrt 3  + 18\pi  - 9\sqrt 3  - 6\pi } \right)$$

= $$24\pi  - 3\sqrt 3 $$

**Note :**

(i) $$\int {\sqrt {{x^2} + {a^2}} dx = {1 \over 2}\left[ {x\sqrt {{x^2} + {a^2}}  + {a^2}\log |x + \sqrt {{x^2} + {a^2}} |} \right]}  + C$$

(ii) $$\int {\sqrt {{a^2} - {x^2}} dx = {1 \over 2}\left[ {x\sqrt {{a^2} - {x^2}}  + {a^2}{{\sin }^{ - 1}}\left( {{x \over a}} \right)} \right]}  + C$$

(iii) $$\int {\sqrt {{x^2} - {a^2}} dx = {1 \over 2}\left[ {x\sqrt {{x^2} - {a^2}}  - {a^2}\log |x + \sqrt {{x^2} - {a^2}} |} \right]}  + C$$

</details>

---

### Q117. (JEE MAIN 2021 · medium)

If the line y = mx bisects the area enclosed by the lines x = 0, y = 0, x = $${3 \over 2}$$ and the curve y = 1 + 4x $$-$$ x^{2}, then 12 m is equal to _____________.


**Answer:** 26

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1kxvqwyud/3b08f599-748b-4dc3-95b3-f0ac0c10ea2e/861eb060-6af6-11ec-b350-33e20cd86462/file-1kxvqwyue.png) 

According to the question,

$${1 \over 2}\int_0^{3/2} {(1 + 4x - {x^2})dx = \int_0^{3/2} {mx\,dx} } $$

$$ \Rightarrow {1 \over 2}\left[ {\left( {x + 2{x^2} - {{{x^3}} \over 3}} \right)} \right]_0^{3/2} = {m \over 2}[x]_0^{3/2} \Rightarrow {3 \over 2} + {9 \over 2} - {9 \over 8} = {{9m} \over 4}$$

$$\Rightarrow$$ m = 39/18 $$\Rightarrow$$ 12m = 26

</details>

---

### Q118. (JEE MAIN 2021 · medium)

Let a and b respectively be the points of local maximum and local minimum of the function f(x) = 2x^{3} $$-$$ 3x^{2} $$-$$ 12x. If A is the total area of the region bounded by y = f(x), the x-axis and the lines x = a and x = b, then 4A is equal to ______________.


**Answer:** 114

<details><summary>Solution</summary>

f'(x) = 6x^{2} $$-$$ 6x $$-$$ 12 = 6(x $$-$$ 2) (x + 1)

Point = (2, $$-$$20) & ($$-$$1, 7)

![](https://imagex.cdn.examgoal.net/1ktkxwoma/98d3200d-e76b-4640-82e8-9c7d4b5a57d7/61774820-15d4-11ec-91e9-c738901c8293/file-1ktkxwomb.png)
$$A = \int\limits_{ - 1}^0 {(2{x^3} - 3{x^2} - 12x)dx + \int\limits_0^2 {(12x + 3{x^2} - 2{x^3})\,dx} } $$

$$A = \left( {{{{x^4}} \over 2} - {x^3} - 6{x^2}} \right)_{ - 1}^0 + \left( {6{x^2} + {x^3} - {{{x^4}} \over 2}} \right)_0^2$$

4A = 114

</details>

---

### Q119. (JEE MAIN 2021 · medium)

The area of the region $$S = \{ (x,y):3{x^2} \le 4y \le 6x + 24\} $$ is ____________.


**Answer:** 27

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ktcsg3cd/1ed86c78-60f7-45c1-b20b-cdaab85cab73/c13e42c0-1158-11ec-9e37-4f17600f489e/file-1ktcsg3ce.jpeg) 

For A & B

3x^{2} = 6x + 24 $$\Rightarrow$$ x^{2} $$-$$ 2x $$-$$ 8 = 0

$$\Rightarrow$$ x = $$-$$2, 4

Area $$ = \int\limits_{ - 2}^4 {\left( {{3 \over 2}x + 6 - {3 \over 4}{x^2}} \right)dx} $$

$$ = \left[ {{{3{x^2}} \over 4} + 6x - {{{x^3}} \over 4}} \right]_{ - 2}^4 = 27$$

</details>

---

### Q120. (JEE MAIN 2021 · medium)

The area (in sq. units) of the region bounded by the curves x^{2} + 2y $$-$$ 1 = 0, y^{2} + 4x $$-$$ 4 = 0 and y^{2} $$-$$ 4x $$-$$ 4 = 0, in the upper half plane is _______________.


**Answer:** 2

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kruv1nwl/6c61407b-cc9a-435b-90c0-549269dbc2ba/984f2750-f3b0-11eb-a605-b34dacb82f1b/file-1kruv1nwm.png)
Required area (shaded)

$$ = 2\left[ {\int\limits_0^2 {\left( {{{4 - {y^2}} \over 4}} \right)dy - \int\limits_0^1 {\left( {{{1 - {x^2}} \over 2}} \right)dx} } } \right]$$

$$ = 2\left[ {{4 \over 3} - {1 \over 3}} \right] = (2)$$

</details>

---

### Q121. (JEE MAIN 2021 · hard)

Let T be the tangent to the ellipse E : x^{2} + 4y^{2} = 5 at the point P(1, 1). If the area of the region bounded by the tangent T, ellipse E, lines x = 1 and x = $$\sqrt 5 $$ is $$\alpha$$$$\sqrt 5 $$ + $$\beta$$ + $$\gamma$$ cos^{$$-$$1}$$\left( {{1 \over {\sqrt 5 }}} \right)$$, then |$$\alpha$$  + $$\beta$$ + $$\gamma$$| is equal to ______________.


**Answer:** 1.25

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krqomywx/54be6a05-592c-44b4-aca2-6674b91acfb0/664dcb10-f164-11eb-b7a7-49e2584e0c57/file-1krqomywy.png)
E : x^{2} + 4y^{2} = 5

Tangent at P : x + 4y = 5

Required area

$$ = \int\limits_1^{\sqrt 5 } {\left( {{{5 - x} \over 4} - {{\sqrt {5 - {x^2}} } \over 2}} \right)dx} $$

$$ = \left[ {{{5x} \over 4} - {{{x^2}} \over 8} - {x \over 4}\sqrt {5 - {x^2}}  - {5 \over 2}{{\sin }^{ - 1}}{x \over {\sqrt 5 }}} \right]_1^{\sqrt 5 }$$

$$ = {5 \over 4}\sqrt 5  - {5 \over 4} - {5 \over 4}{\cos ^{ - 1}}\left( {{1 \over {\sqrt 5 }}} \right)$$

If we assume $$\alpha$$, $$\beta$$, $$\gamma$$, $$\in$$ Q (Not given in question) then $$\alpha$$ = $${5 \over 4}$$, $$\beta$$ = $$-$$$${5 \over 4}$$ & $$\gamma$$ = $$-$$$${5 \over 4}$$

|$$\alpha$$ + $$\beta$$ + $$\gamma$$| = 1.25

</details>

---

### Q122. (JEE MAIN 2021 · medium)

Let f : [$$-$$3, 1] $$ \to $$ R be given as 

$$f(x) = \left\{ \matrix{
  \min \,\{ (x + 6),{x^2}\}, - 3 \le x \le 0 \hfill \cr 
  \max \,\{ \sqrt x ,{x^2}\} ,\,0 \le x \le 1. \hfill \cr}  \right.$$

If the area bounded by y = f(x) and x-axis is A, then the value of 6A is equal to ___________.


**Answer:** 41

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kq2rx4rs/1ee21154-4aa8-4147-9eee-18218268ad50/3557ae80-d072-11eb-8311-f721a3ade249/file-1kq2rx4rt.png)

Area is $$\int\limits_{ - 3}^{ - 2} {(x + 6)dx + \int\limits_{ - 2}^0 {{x^2}dx + \int\limits_0^1 {\sqrt {x}dx  = A} } } $$

$$ = {7 \over 2} + \left[ {{{{x^3}} \over 3}} \right]_{ - 2}^0 + \left[ {{2 \over 3}{x^{3/2}}} \right]_0^1$$

$$ = {7 \over 2} + {8 \over 3} + {2 \over 3} = {{41} \over 6}$$

So, 6A = 41

</details>

---

### Q123. (JEE MAIN 2021 · medium)

The area bounded by the lines y = || x $$-$$ 1 | $$-$$ 2 | is ___________.


**Answer:** 8

<details><summary>Solution</summary>

Question is incomplete it should be area bounded
by y = || x $$-$$ 1 | $$-$$ 2 | and y = 2.

</details>

---

### Q124. (JEE MAIN 2021 · medium)

The graphs of sine and cosine functions, intersect each other at a number of points and between two consecutive points of intersection, the two graphs enclose the same area A. Then A^{4} is equal to __________.


**Answer:** 64

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kmh7v5od/b3ba5d50-7548-47c3-8ffe-f83e5469e87b/ac1109e0-8932-11eb-a6f6-bb819fa65375/file-1kmh7v5oe.png)

$$A = \int\limits_{{\pi  \over 4}}^{{{5\pi } \over 4}} {(\sin x - \cos x)dx}  $$

$$= [ - \cos x - \sin x]_{\pi /4}^{5\pi /4}$$

$$ =  - \left[ {\left( {\cos {{5\pi } \over 4} + \sin {5\pi  \over 4}} \right) - \left( {\cos {\pi  \over 4} + \sin {\pi  \over 4}} \right)} \right]$$

$$ =  - \left[ {\left( { - {1 \over {\sqrt 2 }} - {1 \over {\sqrt 2 }}} \right) - \left( {{1 \over {\sqrt 2 }} + {1 \over {\sqrt 2 }}} \right)} \right]$$

$$ = {4 \over {\sqrt 2 }} = 2\sqrt 2 $$

$$ \Rightarrow {A^4} = {\left( {2\sqrt 2 } \right)^4} = 64$$

</details>

---

### Q125. (JEE MAIN 2020 · easy)

The area (in sq. units) of the region enclosed

by the curves y = x^{2} – 1 and y = 1 – x^{2} is equal to :

A. $${8 \over 3}$$
B. $${4 \over 3}$$
C. $${7 \over 2}$$
D. $${{16} \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jgy2xukgj9akyh/f2968a1d-6fff-48cf-b86f-240a5c30ef64/87296890-1388-11eb-8293-3b6cc591631c/file-jgy2xukgj9akyi-454w.png)

A = $$\int\limits_{ - 1}^1 {\left( {\left( {1 - {x^2}} \right) - \left( {{x^2} - 1} \right)} \right)dx} $$

= $$\int\limits_{ - 1}^1 {\left( {2 - 2{x^2}} \right)dx} $$

= $$4\int\limits_0^1 {\left( {1 - {x^2}} \right)dx} $$

= $$4\left( {x - {{{x^3}} \over 3}} \right)_0^1$$

= $$4\left( {{2 \over 3}} \right)$$ = $${8 \over 3}$$

</details>

---

### Q126. (JEE MAIN 2020 · medium)

The area (in sq. units) of the region 
A = {(x, y) : |x| + |y| $$ \le $$ 1, 2y^{2} $$ \ge $$ |x|}

A. $${1 \over 6}$$
B. $${5 \over 6}$$
C. $${1 \over 3}$$
D. $${7 \over 6}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jgy2xukgrg9ydx/6d484d92-33ea-4e08-b095-3b17c02fe979/1ad35850-180a-11eb-8293-3b6cc591631c/file-jgy2xukgrg9ydy-320w.png)
For point of intersection 

x + y = 1 $$ \Rightarrow $$ x = 1 – y

y^{2} = $${x \over 2}$$ $$ \Rightarrow $$ 2y^{2}
 = x

2y^{2}
 = 1 – y $$ \Rightarrow $$ 2y^{2}
 + y – 1 = 0

$$ \Rightarrow $$ (2y – 1) (y + 1) = 0

$$ \Rightarrow $$ y = $${1 \over 2}$$ or -1

Total area = $$4\int\limits_0^{{1 \over 2}} {\left[ {\left( {1 - x} \right) - \left( {\sqrt {{x \over 2}} } \right)} \right]} dx$$

= $$4\left[ {x - {{{x^2}} \over 2} - {1 \over {\sqrt 2 }}{{{x^{3/2}}} \over {3/2}}} \right]_0^{{1 \over 2}}$$

= $$4\left[ {{1 \over 2} - {1 \over 8} - {{\sqrt 2 } \over 3}{{\left( {{1 \over 2}} \right)}^{3/2}}} \right]$$

= 4 $$ \times $$ $${5 \over {24}}$$ = $${5 \over 6}$$

</details>

---

### Q127. (JEE MAIN 2020 · medium)

The area (in sq. units) of the region 

A = {(x, y) : (x – 1)[x] $$ \le $$ y $$ \le $$ 2$$\sqrt x $$, 0 $$ \le $$ x $$ \le $$ 2}, where [t]

denotes the greatest integer function, is :

A. $${8 \over 3}\sqrt 2  - 1$$
B. $${4 \over 3}\sqrt 2  + 1$$
C. $${8 \over 3}\sqrt 2  - {1 \over 2}$$
D. $${4 \over 3}\sqrt 2  - {1 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

y =  (x – 1)[x] = $$\left\{ {\matrix{
   {0,} & {0 \le x < 1}  \cr 
   {x - 1,} & {1 \le x < 2}  \cr 
   {2,} & {x = 2}  \cr 

 } } \right.$$

![](https://imagex.cdn.examgoal.net/jgy2xukh0vpjlu/491c02ed-5785-4f16-aecd-8155bb7a7f1c/8322f620-1d39-11eb-8293-3b6cc591631c/file-jgy2xukh0vpjlv-473w.png)

A = $$\int\limits_0^2 {2\sqrt x } dx - {1 \over 2}.1.1$$

= 2$$\left[ {{{{x^{3/2}}} \over {{3 \over 2}}}} \right]_0^2$$ - $${1 \over 2}$$

= $${{8\sqrt 2 } \over 3} - {1 \over 2}$$

</details>

---

### Q128. (JEE MAIN 2020 · medium)

The area (in sq. units) of the region

{ (x, y) : 0 $$ \le $$ y $$ \le $$ x^{2} + 1, 0 $$ \le $$ y $$ \le $$ x + 1,

 $${1 \over 2}$$ $$ \le $$ x $$ \le $$ 2 } is :

A. $${{79} \over {16}}$$
B. $${{79} \over {24}}$$
C. $${{23} \over {6}}$$
D. $${{23} \over {16}}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kj09mx9v/b4da50bc-0c6d-4036-914f-cef11cb59cac/a02f1b40-447b-11eb-9226-01176bd98b9b/file-1kj09mx9w-422w.png)
$$A = \int\limits_{{1 \over 2}}^1 {({x^2} + 1)dx + } $$$$\int\limits_1^2 {} $$$${(x + 1)dx}$$

= $${\left[ {{{{x^3}} \over 3} + x} \right]_{{1 \over 2}}^1 + \left[ {{{{x^2}} \over 2} + x} \right]_1^2}$$

$${ = \left( {{4 \over 3} - {{13} \over {24}}} \right) + \left( {4 - {3 \over 2}} \right)}$$

$${ = {{19} \over {24}} + {5 \over 2}}$$

$${ = {{79} \over {24}}}$$

</details>

---

### Q129. (JEE MAIN 2020 · medium)

Consider a region R = {(x, y) $$ \in $$ R : x^{2} $$ \le $$ y $$ \le $$ 2x}.
if a line y = $$\alpha $$ divides the area of region R into
two equal parts, then which of the following is
true?

A. 3$$\alpha $$^{2} - 8$$\alpha $$ + 8 = 0
B. $$\alpha $$^{3} - 6$$\alpha $$^{3/2} - 16 = 0
C. 3$$\alpha $$^{2} - 8$$\alpha $$^{3/2} + 8 = 0
D. $$\alpha $$^{3} - 6$$\alpha $$^{2} + 16 = 0

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kifkit3t/ab56b5da-2f31-4199-97a4-1980f48d4039/bc828c90-3919-11eb-9a38-998b80cb682e/file-1kifkit3u-860w.jpeg)

 y $$ \ge $$ x^{2} $$ \Rightarrow $$ upper region of y = x^{2}

y $$ \le $$ 2x $$ \Rightarrow $$ lower region of y = 2x

 According to question, area of OABC = 2 $$ \times $$ area of OAC

$$ \Rightarrow $$ $$\int\limits^{4}_{0} \left( \sqrt{y} -\frac{y}{2} \right)  dy$$ = 2$$\int\limits^{\alpha }_{0} \left( \sqrt{y} -\frac{y}{2} \right)  dy$$

$$\Rightarrow \left[ {{2 \over 3}{y^{{3 \over 2}}} - {{{y^2}} \over 4}} \right]_0^4 = 2\left[ {{2 \over 3}{y^{{3 \over 2}}} - {{{y^2}} \over 4}} \right]_0^\alpha $$

$$ \Rightarrow {{16} \over 3} - 4 = 2\left[ {{2 \over 3}{{\left( \alpha  \right)}^{{3 \over 2}}} - {{{\alpha ^2}} \over 4}} \right]$$

$$ \Rightarrow {4 \over 3} = 2\left[ {{2 \over 3}{\alpha ^{{3 \over 2}}} - {{{\alpha ^2}} \over 4}} \right]$$

$$ \Rightarrow {2 \over 3} = {2 \over 3}{\alpha ^{{3 \over 2}}} - {{{\alpha ^2}} \over 4}$$

$$ \Rightarrow 8 = 8{\alpha ^{{3 \over 2}}} - 3{\alpha ^2}$$

$$ \Rightarrow 3{\alpha ^2} - 8{\alpha ^{{3 \over 2}}} + 8 = 0$$

</details>

---

### Q130. (JEE MAIN 2020 · medium)

Area (in sq. units) of the region outside

$${{\left| x \right|} \over 2} + {{\left| y \right|} \over 3} = 1$$ and inside the ellipse $${{{x^2}} \over 4} + {{{y^2}} \over 9} = 1$$ is :

A. $$6\left( {4 - \pi } \right)$$
B. $$3\left( {4 - \pi } \right)$$
C. $$6\left( {\pi  - 2} \right)$$
D. $$3\left( {\pi  - 2} \right)$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1khx8dpr3/bebd8baa-9898-458e-aac8-d98bee333a8e/25a272f0-2f04-11eb-bfc3-9f9f01de6787/file-1khx8dpr4-398w.png)

Area of Ellipse = $$\pi $$ab = 6$$\pi $$

$$ \therefore $$ Required area = Area of ellipse
– 4 (Area of triangle OAB)

= 6$$\pi $$ - $$4\left( {{1 \over 2} \times 2 \times 3} \right)$$

= 6$$\pi $$ - 12

= $$6\left( {\pi  - 2} \right)$$ sq.units

</details>

---

### Q131. (JEE MAIN 2020 · medium)

Given : $$f(x) = \left\{ {\matrix{
   {x\,\,\,\,\,,} & {0 \le x < {1 \over 2}}  \cr 
   {{1 \over 2}\,\,\,\,,} & {x = {1 \over 2}}  \cr 
   {1 - x\,\,\,,} & {{1 \over 2} < x \le 1}  \cr 

 } } \right.$$

and $$g(x) = \left( {x - {1 \over 2}} \right)^2,x \in R$$ 

Then the area
(in sq. units) of the region bounded by the
curves, y = ƒ(x) and y = g(x) between the lines,
2x = 1 and 2x = $$\sqrt 3 $$, is :

A. $${1 \over 2} + {{\sqrt 3 } \over 4}$$
B. $${1 \over 2} - {{\sqrt 3 } \over 4}$$
C. $${1 \over 3} + {{\sqrt 3 } \over 4}$$
D. $${{\sqrt 3 } \over 4} - {1 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk5wrhtpw/c44dd60a-7c5e-4aa4-8c8b-23f6ccc19636/84316740-412f-11ea-b62d-51ccc5d4afb6/file-7kd4dk5wrhtpx-320w.jpg)

Required area = Area of trepezium ABCD –
Area of parabola between x = $${1 \over 2}$$ and x = $${{\sqrt 3 } \over 2}$$

= Area of trepezium ABCD - $$\int\limits_{{1 \over 2}}^{{{\sqrt 3 } \over 2}} {{{\left( {x - {1 \over 2}} \right)}^2}dx} $$

= $${1 \over 2}\left( {{{\sqrt 3 } \over 2} - {1 \over 2}} \right)\left( {{1 \over 2} + 1 - {{\sqrt 3 } \over 2}} \right)$$ - $${1 \over 3}\left[ {{{\left( {x - {1 \over 2}} \right)}^3}} \right]_{{1 \over 2}}^{{{\sqrt 3 } \over 2}}$$

= $${1 \over 2}\left( {{{\sqrt 3  - 1} \over 2}} \right)\left( {{{3 - \sqrt 3 } \over 2}} \right)$$ $$ - {1 \over 3}\left[ {{{\left( {{{\sqrt 3  - 1} \over 2}} \right)}^3} - 0} \right]$$

= $${{\sqrt 3 } \over 4} - {1 \over 3}$$

</details>

---

### Q132. (JEE MAIN 2020 · medium)

The area (in sq. units) of the region

{(x,y) $$ \in $$ R^{2} : x^{2} $$ \le $$ y $$ \le $$ 3 – 2x}, is :

A. $${{34} \over 3}$$
B. $${{29} \over 3}$$
C. $${{31} \over 3}$$
D. $${{32} \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk71vndz8/e72cebb5-34d0-4a07-9bcf-07cbbfffec58/e607f440-57cb-11ea-b62d-51ccc5d4afb6/file-7kd4dk71vndz9-369w.png)

x^{2} $$ \le $$ y $$ \le $$ – 2x + 3

$$ \Rightarrow $$ x^{2}
 = – 2x + 3

$$ \Rightarrow $$ x^{2}
 + 2x – 3 = 0
 

$$ \Rightarrow $$ (x + 3) (x – 1) = 0
 

$$ \Rightarrow $$ x = – 3, x = 1

Area = $$\int\limits_{ - 3}^1 {\left( { - 2x + 3 - {x^2}} \right)dx} $$

= $$\left( { - {x^2} + 3x - {{{x^3}} \over 3}} \right)_{ - 3}^1$$

= $$\left( { - 1 + 3 - {1 \over 3} + 9 + 9 - 9} \right)$$

= 11 - $${{1 \over 3}}$$

= $${{{32} \over 3}}$$ sq. unit

</details>

---

### Q133. (JEE MAIN 2020 · hard)

For a > 0, let the curves C_{1} : y^{2} = ax and
C_{2} : x^{2} = ay intersect at origin O and a point P.
Let the line x = b (0 < b < a) intersect the chord
OP and the x-axis at points Q and R,
respectively. If the line x = b bisects the area
bounded by the curves, C_{1} and C_{2}, and the area of

$$\Delta $$OQR = $${1 \over 2}$$, then 'a' satisfies the equation :

A. x^{6} – 12x^{3} + 4 = 0
B. x^{6} – 12x^{3} – 4 = 0
C. x^{6} + 6x^{3} – 4 = 0
D. x^{6} – 6x^{3} + 4 = 0

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk6yxr71u/145d52a0-3498-44d9-b24c-8bece7c62167/c839f520-562d-11ea-b62d-51ccc5d4afb6/file-7kd4dk6yxr71v-467w.jpg)
C_{1} : y^{2}
 = ax, C_{2} : x^{2}
 = ay (a > 0)

P : intersection point of y^{2}
 = ax and x^{2}
 = ay

$$ \Rightarrow $$ x^{4}
 = a^{2}
 y^{2}

$$ \Rightarrow $$ x^{4}
 = a^{2}ax 

$$ \Rightarrow $$ x = a, y = a

$$ \therefore $$ Point P : (a, a)

Line OP : y = x

$$ \Rightarrow $$ Point Q = (b, b)

Area $$\Delta $$OQR = $${1 \over 2}$$

$$ \Rightarrow $$ $${1 \over 2} \times b \times b$$ = $${1 \over 2}$$

$$ \Rightarrow $$ b = 1

As line x = b bisect the area between curve

$$ \therefore $$ $${1 \over 2}\int\limits_0^a {\left( {\sqrt {ax}  - {{{x^2}} \over a}} \right)} dx$$ = $$\int\limits_0^1 {\left( {\sqrt {ax}  - {{{x^2}} \over a}} \right)} dx$$

$$ \Rightarrow $$ $$\left[ {{1 \over 2}\sqrt a {x^{{3 \over 2}}} \times {2 \over 3} - {1 \over 2}{{{x^3}} \over {3a}}} \right]_0^a$$ = $$\left[ {\sqrt a {x^{{3 \over 2}}} \times {2 \over 3} - {{{x^3}} \over {3a}}} \right]_0^1$$

$$ \Rightarrow $$ $${{{a^2}} \over 3} - {1 \over 2}{{{a^2}} \over 3}$$ - 0 = $${{2\sqrt a } \over 3} - {1 \over {3a}}$$ - 0

$$ \Rightarrow $$ $${{{a^2}} \over 2} + {1 \over a} = 2\sqrt a $$

$$ \Rightarrow $$ $${a^3} + 2 = 4a\sqrt a $$

Squareing both sides, we get

$$ \Rightarrow $$ $${a^6} + 4{a^3} + 4 = 16{a^3}$$

$$ \Rightarrow $$ $${a^6} - 12{a^3} + 4 = $$ 0

 Hence $$a$$ satisfy x^{6} – 12x^{3} + 4 = 0.

</details>

---

### Q134. (JEE MAIN 2020 · medium)

The area (in sq. units) of the region

{(x, y) $$ \in $$ R^{2} | 4x^{2} $$ \le $$ y $$ \le $$ 8x + 12} is :

A. $${{125} \over 3}$$
B. $${{128} \over 3}$$
C. $${{127} \over 3}$$
D. $${{124} \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

For point of intersection
 4x^{2}
 = 8x + 12

$$ \Rightarrow $$ x^{2} - 2x - 3 = 0

$$ \Rightarrow $$ x = –1, 3 
![](https://imagex.cdn.examgoal.net/7kd4dk6ur9007/47221e29-5f07-424b-b881-a8b0847f8b79/34d8c570-53e1-11ea-b62d-51ccc5d4afb6/file-7kd4dk6ur9008-427w.jpg)

Required area = area of the shaded region

= $$\int\limits_{ - 1}^3 {\left( {8x + 12 - 4{x^2}} \right)dx} $$

= $$4\left[ {2.{{{x^2}} \over 2} + 3x - {{{x^3}} \over 3}} \right]_{ - 1}^3$$

= (36 + 36 – 36) – (4 – 12 + $${4 \over 3}$$)

= $${{128} \over 3}$$

</details>

---

### Q135. (JEE MAIN 2020 · medium)

The area of the region, enclosed by the circle x^{2} + y^{2} = 2 which is not common to the region bounded by the parabola y^{2} = x and the straight line y = x, is:

A. $${1 \over 6}\left( {24\pi  - 1} \right)$$
B. $${1 \over 3}\left( {12\pi  - 1} \right)$$
C. $${1 \over 3}\left( {6\pi  - 1} \right)$$
D. $${1 \over 6}\left( {12\pi  - 1} \right)$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk6r8wnob/bc2e6df4-1ca4-46fc-96a2-dd5dabda701f/1f56dab0-51f3-11ea-b62d-51ccc5d4afb6/file-7kd4dk6r8wnoc-491w.png)

Required area = Area of circle – $$\int\limits_0^1 {\left( {\sqrt x  - x} \right)dx} $$

= $$\pi $$r^{2} - $$\left( {{{2{x^{3/2}}} \over 3} - {{{x^2}} \over 2}} \right)_0^1$$

= $$\pi {\left( {\sqrt 2 } \right)^2}$$ - $${1 \over 6}$$

= $${1 \over 6}\left( {12\pi  - 1} \right)$$

</details>

---

### Q136. (JEE MAIN 2019 · medium)

If the area (in sq. units) bounded by the parabola y^{2}
 = 4$$\lambda $$x and the line y = $$\lambda $$x, $$\lambda $$ > 0, is $${1 \over 9}$$
, then $$\lambda $$ is equal to :

A. $$4\sqrt 3 $$
B. 2$$\sqrt 6 $$
C. 48
D. 24

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/3rsa0w4kejxi2spx3/461ef66c-a47b-4100-9727-40eee39bb01e/3ace6470-9aba-11e9-a4ff-cd603c22e5ad/file-3rsa0w4kejxi2spx4.jpg)
y^{2} = 4$$\lambda $$x and  y = $$\lambda x$$

If $$\lambda $$ > 0  then

Hence $$\int\limits_0^{4/\lambda } {(2\sqrt \lambda  \sqrt x }  - \lambda x)dx = {1 \over 9}$$

$$ \Rightarrow $$ $${\left( {{{2\sqrt \lambda  {x^{3/2}}} \over {3/2}} - {{\lambda {x^2}} \over 2}} \right)^{{4 \over \lambda }}} = {1 \over 9}$$

$$ \Rightarrow $$ $${4 \over 3}\sqrt \lambda  {8 \over {{\lambda ^{3/2}}}} - \lambda {8 \over {{\lambda ^2}}} = {1 \over 9}$$

$$ \Rightarrow $$ $${{32} \over {3\lambda }} - {8 \over \lambda } = {1 \over 9}$$

$$ \Rightarrow $$ $$ {8 \over 3\lambda } = {1 \over 9}$$

$$ \Rightarrow $$ $$\lambda $$ = 24

</details>

---

### Q137. (JEE MAIN 2019 · hard)

If the area (in sq. units) of the region {(x, y) : y^{2}
$$ \le $$ 4x, x + y $$ \le $$ 1, x $$ \ge $$ 0, y $$ \ge $$ 0} is a $$\sqrt 2 $$ + b, then a – b is equal
to :

A. $${8 \over 3}$$
B. $$ - {2 \over 3}$$
C. 6
D. $${{10} \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/3rsa0w4kejxtcdoyy/3dcaedbf-4eb5-4183-a555-23df199a3285/535f20a0-a0ec-11e9-a4ff-cd603c22e5ad/file-3rsa0w4kejxtcdoyz.jpg)
Let P be the point common to x + y = 1 and y^{2} = 4x

Then y^{2} = 4(1-y) $$ \Rightarrow $$ y^{2} - 4y - 4 = 0 

$$ \Rightarrow y = {{ - 4 \pm \sqrt {16 + 16} } \over 2}$$

$$ \Rightarrow y =  - 2 + 2\sqrt 2 $$

Then P is (3 - $$ 2\sqrt 2$$, -2 + $$ 2\sqrt 2$$).

Hence shaded area = Area of region (OPN) + area of ($$\Delta OPQ$$)

$$ \Rightarrow {\int\limits_0^{3 - 2\sqrt 2 } {2\sqrt {xdx}  + {1 \over 2}\left[ {1 - (3 - 2\sqrt 2 )} \right]} ^2}$$

$$ \Rightarrow {2 \over 3}2\left( {\sqrt 2  - 1} \right)\left( {3 - 2\sqrt 2 } \right) + {1 \over 2}{\left[ {2(\sqrt 2  - 1)} \right]^2}$$

$$ \Rightarrow {4 \over 3}\left\{ { - 7 + 5\sqrt 2 } \right\} + 2\left( {3 - 2\sqrt 2 } \right)$$

$$ \Rightarrow \left( {{{20} \over 3} - 4} \right)\sqrt 2  + 6 - {{28} \over 3}$$

$$ \Rightarrow {8 \over 3}\sqrt 2  - {{10} \over 3}$$

Then a = $${8 \over 3}$$ and b = $${-10 \over 3}$$, so a - b = 6

</details>

---

### Q138. (JEE MAIN 2019 · medium)

The area (in sq.units) of the region bounded by the curves y = 2^{x}
 and y = |x + 1|, in the first quadrant is :

A. $${1 \over 2}$$
B. $${3 \over 2}$$
C. $${3 \over 2} - {1 \over {\log _e^2}}$$
D. $$\log _e^2 + {3 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jf762wkjy3kwqe0/49ef6d3d-9d27-4c2c-81a1-def56a6c29ba/845e4180-a68d-11e9-902e-23ffedc9804e/file-jf762wkjy3kwqe1.jpg)

Required area = $$\int\limits_0^1 {((x + 1) - {2^x})dx} $$

$$ \Rightarrow \left( {{{{x^2}} \over 2} + x - {{{2^x}} \over {{{\log }_e}2}}} \right)_0^1$$

$$ \Rightarrow {3 \over 2} - {1 \over {{{\log }_e}2}}$$

</details>

---

### Q139. (JEE MAIN 2019 · medium)

The area (in sq. units) of the region

A = {(x, y) : $${{y{}^2} \over 2}$$ $$ \le $$ x $$ \le $$ y + 4} is :-

A. 30
B. 18
C. $${{53} \over 3}$$
D. 16

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek1vj8bur/826be710-b39c-45e9-9a40-94c01a166695/8ce98530-f151-11e9-a7bc-b7b08ce8d541/file-7kejek1vj8bus-680w.jpg)

y^{2} = 2x ...........(1)

and x = y + 4 .............(2)

Solving (1) and (2)

(x - 4)^{2} = 2x

$$ \Rightarrow $$ x^{2} - 10x + 16 = 0

$$ \Rightarrow $$ x = 8, 2 and y = 4, -2

Integrating in y direction from A to B

Required area (A) = $$\int\limits_{ - 2}^4 {\left( {y + 4 - {{{y^2}} \over 2}} \right)dy} $$

= $$\left[ {{{{y^2}} \over 2} + 4y - {{{y^3}} \over 6}} \right]_{ - 2}^4$$

= $${\left( {{{16} \over 2} + 16 - {{64} \over 6}} \right)}$$ - $${\left( {{4 \over 2} - 8 + {8 \over 6}} \right)}$$

= 30 - 12 sq. unit

= 18 sq. unit

</details>

---

### Q140. (JEE MAIN 2019 · medium)

The area (in sq. units) of the region

A = {(x, y) : x^{2} $$ \le $$ y $$ \le $$ x + 2} is

A. $${{31 \over 6}}$$
B. $${{10 \over 3}}$$
C. $${{13 \over 6}}$$
D. $${{9 \over 2}}$$

**Answer:** D

<details><summary>Solution</summary>

Parabola : x^{2} = y 

Straight line : y = x + 2

$$ \therefore $$ x^{2} = x + 2

$$ \Rightarrow $$ x^{2} - x - 2 = 0

x = -1, 2

$$ \therefore $$ y = 1, 4

![](https://imagex.cdn.examgoal.net/7kejek1ikmhoe/bf055a52-bdef-410a-a8b6-e88c442da130/cf6ce1e0-ea30-11e9-a7bc-b7b08ce8d541/file-7kejek1ikmhof-680w.jpg)

Required area = $$\int\limits_{ - 1}^2 {\left[ {\left( {x + 2} \right) - {x^2}} \right]} dx$$

= $$\left[ {{{{x^2}} \over 2} + 2x - {{{x^3}} \over 3}} \right]_{ - 1}^2$$

= $$\left( {2 + 4 - {8 \over 3}} \right) - \left( {{1 \over 2} - 2 + {1 \over 3}} \right)$$

= $${{9 \over 2}}$$

</details>

---

### Q141. (JEE MAIN 2019 · medium)

Let S($$\alpha $$) = {(x, y) : y^{2}
 $$ \le $$ x, 0 $$ \le $$ x $$ \le $$ $$\alpha $$} and A($$\alpha $$)
is area of the region S($$\alpha $$). If for a $$\lambda $$, 0 < $$\lambda $$ < 4,
 A($$\lambda $$) :  A(4) = 2 : 5, then $$\lambda $$ equals

A. $$2{\left( {{4 \over {25}}} \right)^{{1 \over 3}}}$$
B. $$2{\left( {{2 \over {5}}} \right)^{{1 \over 3}}}$$
C. $$4{\left( {{4 \over {25}}} \right)^{{1 \over 3}}}$$
D. $$4{\left( {{2 \over {5}}} \right)^{{1 \over 3}}}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek159im17/be47e2dd-57c8-40f6-94be-872e0d57c578/2eb0bdb0-e2df-11e9-a7bc-b7b08ce8d541/file-7kejek159im18-680w.jpg)

A($$\lambda $$) = $$2\int\limits_0^\lambda  {\sqrt x } dx$$

= $$2\left[ {{{{x^{{3 \over 2}}}} \over {{3 \over 2}}}} \right]_0^\lambda $$

= $${4 \over 3}{\lambda ^{{3 \over 2}}}$$

$$ \therefore $$ A(4) = $${4 \over 3}{\left( 4 \right)^{{3 \over 2}}}$$

Given, $${{A\left( \lambda  \right)} \over {A\left( 4 \right)}} = {2 \over 5}$$

$$ \Rightarrow $$ $${{{4 \over 3}{{\left( \lambda  \right)}^{{3 \over 2}}}} \over {{4 \over 3}{{\left( 4 \right)}^{{3 \over 2}}}}} = {2 \over 5}$$

$$ \Rightarrow $$ $${\lambda ^{{3 \over 2}}} = {2 \over 5} \times 8$$

$$ \Rightarrow $$ $$\lambda $$ = $${\left( {{{16} \over 5}} \right)^{{2 \over 3}}}$$

$$ \Rightarrow $$ $$\lambda $$ = $${\left( {{{256} \over {25}}} \right)^{{1 \over 3}}}$$

$$ \Rightarrow $$ $$\lambda $$ = $${\left( {{{{4^3} \times 4} \over {25}}} \right)^{{1 \over 3}}}$$

= $$4{\left( {{4 \over {25}}} \right)^{{1 \over 3}}}$$

</details>

---

### Q142. (JEE MAIN 2019 · easy)

The area (in sq. units) of the region

A = { (x, y) $$ \in $$ R × R|  0 $$ \le $$ x $$ \le $$ 3, 0 $$ \le $$ y $$ \le $$ 4,
 y $$ \le $$  x^{2} + 3x} is :

A. $${{59} \over 6}$$
B. $${{26} \over 3}$$
C. 8
D. $${{53} \over 6}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7km5fk0p9d6lg/af215d7c-59be-4739-9875-e5967e238d2c/0d545d50-da12-11e9-acf6-6d09a288f7f2/file-7km5fk0p9d6lh-680w.jpg)

When y = 4 then,

x^{2} + 3x = 4

$$ \Rightarrow $$ x^{2} + 3x - 4 = 0

$$ \Rightarrow $$ x^{2} + 4x - x - 4 = 0

$$ \Rightarrow $$ x(x + 4) - (x + 4) = 0

$$ \Rightarrow $$ (x + 4)(x - 1) = 0

$$ \Rightarrow $$ x = 1, - 4

As 0 $$ \le $$ x $$ \le $$ 3,

so possible value of x = 1.

$$ \therefore $$ y = x^{2} + 3x parabola cut the line y = 4 at x = 1.

Required area

= $$\int\limits_0^1 {\left( {{x^2} + 3x} \right)} dx$$ + 2 $$ \times $$ 4

= $$\left[ {{{{x^3}} \over 3} + 3\left( {{{{x^2}} \over 2}} \right)} \right]_0^1$$ + 8

= $${\left( {{1 \over 3} + {3 \over 2}} \right)}$$ + 8

= $${{11} \over 6} + 8$$ 

= $${{59} \over 6}$$

</details>

---

### Q143. (JEE MAIN 2019 · easy)

The area (in sq. units) of the region bounded by the parabola, y = x^{2} + 2 and the lines, y = x + 1, x = 0 and x = 3, is

A. $${{15} \over 4}$$
B. $${{15} \over 2}$$
C. $${{21} \over 2}$$
D. $${{17} \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/bolvFqwsk0ujbcLrx/b0k3Mlay8bFQweF0fCY9DBphQ2DP4/SNoHO2g8DHtBFzyECEpMfF/image.png)

Required area 

$$ = \int\limits_0^3 {\left( {{x^2} + 2} \right)dx - {1 \over 2}.5.3 = 9 + 6 - {{15} \over 2}}   {}$$

$$ = {{15} \over 2}$$

</details>

---

### Q144. (JEE MAIN 2019 · medium)

The area (in sq. units) in the first quadrant bounded by the parabola, y = x^{2} + 1, the tangent to it at the point (2, 5) and the coordinate axes is :

A. $${8 \over 3}$$
B. $${{14} \over 3}$$
C. $${{187} \over {24}}$$
D. $${{37} \over {24}}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/o3BUQg07nnX7hmn6H/ozVrmFlWRzi412zyBxypVGhGRyfZD/CN1g1bmEvhnOXmE8eEmzWR/image.png)

Area $$ = \int\limits_0^2 {\left( {{x^2} + 1} \right)dx - {1 \over 2}} \left( {{5 \over 4}} \right)\left( 5 \right) = {{37} \over {24}}$$

</details>

---

### Q145. (JEE MAIN 2019 · easy)

The area (in sq. units) of the region bounded by the curve x^{2} = 4y and the straight line x = 4y – 2 is :

A. $${3 \over 4}$$
B. $${5 \over 4}$$
C. $${7 \over 8}$$
D. $${9 \over 8}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/G7bog5Hte1qYJelw8/CFsN8OA52JPuPV8tikDAQ5AU5n47A/FSov53wvyQU9qgZuwHJ2wB/image.png)

x = 4y $$-$$ 2 & x^{2} = 4y

$$ \Rightarrow $$  x^{2} = x + 2 $$ \Rightarrow $$ x^{2} $$-$$ x $$-$$ 2 = 0

x = 2, $$-$$ 1

So,   $$\int\limits_{ - 1}^2 {\left( {{{x + 2} \over 4} - {{{x^2}} \over 4}} \right)\,dx = {9 \over 8}} $$

</details>

---

### Q146. (JEE MAIN 2019 · medium)

If the area enclosed between the curves y = kx^{2} and x = ky^{2}, (k > 0), is 1 square unit. Then k is -

A. $$\sqrt 3 $$
B. $${{\sqrt 3 } \over 2}$$
C. $${2 \over {\sqrt 3 }}$$
D. $${1 \over {\sqrt 3 }}$$

**Answer:** D

<details><summary>Solution</summary>

Area bounded by 

y^{2} = 4ax & x^{2} = 4by, a, b $$ \ne $$ 0

is $$\left| {{{16ab} \over 3}} \right|$$

by using formula : 

4a $$=$$ $${1 \over k} = 4b,k > 0$$

Area $$ = \left| {{{16.{1 \over {4k}}.{1 \over {4k}}} \over 3}} \right| = 1$$

$$ \Rightarrow $$  k^{2} $$ = {1 \over 3}$$

$$ \Rightarrow $$  k $$ = {1 \over {\sqrt 3 }}$$

</details>

---

### Q147. (JEE MAIN 2019 · medium)

The area of the region 

A = {(x, y) : 0 $$ \le $$ y $$ \le $$x |x| + 1  and  $$-$$1 $$ \le $$ x $$ \le $$1} in sq. units, is :

A. $${2 \over 3}$$
B. 2
C. $${4 \over 3}$$
D. $${1 \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/yL1DYRgf2bnHNKmZc/h6Ifpz8I5NtgGwfyO9pWMbmSVcYm6/PwvYSl0188JTQhjc3zDAzl/image.png)

Required area

$$ = \int\limits_{ - 1}^1 {\left( {x\left| x \right| + 1} \right)} dx$$

$$ = 0 + \left( x \right)_{ - 1}^1 = 2$$

</details>

---

### Q148. (JEE MAIN 2019 · medium)

The area (in sq. units) bounded by the parabolae y = x^{2} – 1, the tangent at the point (2, 3) to it and the y-axis is :

A. $$56\over3$$
B. $$32\over3$$
C. $$8\over3$$
D. $$14\over3$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/WDV8BTVDUTuGU9GGc/9xks391tW6SkqxJI4GbDpAT9xEhII/3lTtlw8e8W5WEqbUNsbBPx/image.png)

Equation of tangent at (2, 3) on the parabola y = x^{2} $$-$$ 1 is 

$${{y + 3} \over 2} = 2x - 1$$

$$ \Rightarrow $$  y + 3 = 4x $$-$$ 2

$$ \Rightarrow $$   y = 4x $$-$$ 5

When x = 0 then for the tangent y = $$-$$ 5

$$ \therefore $$  Tangent cuts x y axis at (0, $$-$$ 5) point. 

$$ \therefore $$  Area of the bounded region is 

=  $$\int\limits_{ - 5}^3 {{{y + 5} \over 4}} \,\,\,dy - \int\limits_{ - 1}^3 {\sqrt {y + 1} } \,\,\,dy$$

=  $${1 \over 4}\left[ {{{{y^2}} \over 2} + 5y} \right]_{ - 5}^3 - \left[ {{2 \over 3} \times {{\left( {y + 1} \right)}^{{3 \over 2}}}} \right]_{ - 1}^3$$

$${1 \over 4}\left[ {\left( {{9 \over 2} + 15} \right) - \left( {{{25} \over 2} - 25} \right)} \right] - {2 \over 3}{\left( 4 \right)^{{3 \over 2}}}$$

=  $${1 \over 4}\left[ {{{93} \over 2} + {{25} \over 2}} \right] - {2 \over 3} \times 8$$

=  $${1 \over 4} \times {{64} \over 2} - {{16} \over 3}$$

=  $$8 - {{16} \over 3}$$

=  $${8 \over 3}$$

</details>

---

### Q149. (JEE MAIN 2018 · medium)

If the area of the region bounded by the curves, $$y = {x^2},y = {1 \over x}$$ and the lines y = 0 and x= t (t >1) is 1 sq.  unit,  then t is equal to :

A. $${e^{{3 \over 2}}}$$
B. $${4 \over 3}$$
C. $${3 \over 2}$$
D. $${e^{{2 \over 3}}}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/LOd5iQ3SMigxWIj4f/ADmFiqYSChw6KtAd1AF4bSu7PzdLt/FYYFxCsAT00q2r5WAXA0sM/image.png)

Point of intersection of y = x^{2} and y = $${1 \over x}$$. 

put y = $${1 \over x}$$ in y = x^{2}, then we get,  

$${1 \over x} = {x^2}$$ 

$$ \Rightarrow $$ $$\,\,\,$$ x^{3} $$-$$ 1 = 0

$$ \Rightarrow $$ $$\,\,\,$$  x = 1 

$$\therefore\,\,\,$$ y = 1

$$\therefore\,\,\,$$ point B = (1, 1)

Area of region ABCDA

= $$\int\limits_0^1 {{x^2}} $$ dx + $$\int\limits_1^t {{1 \over x}} $$ dx

$$=$$ $$\left[ {{{{x^3}} \over 3}} \right]_0^1$$ + $$\left[ {\ell n\,x} \right]_1^t$$ 

= $${1 \over 3}$$ + $$\ell n\,t$$ $$-$$ $$\ell n$$ 1

= $${1 \over 3}$$ + $$\ell n\,t$$     [ as    $$\ell n$$ 1 = 0]

given this Area = 1 sq unit. 

$$\therefore\,\,\,$$ $${1 \over 3}$$ + $$\ell n\,t$$ = 1

$$ \Rightarrow $$    $$\ell n\,t$$ = $${2 \over 3}$$

$$ \Rightarrow $$    t = e$${^{{2 \over 3}}}$$

</details>

---

### Q150. (JEE MAIN 2018 · medium)

Let g(x) = cosx^{2}, f(x) = $$\sqrt x $$ and $$\alpha ,\beta \left( {\alpha  < \beta } \right)$$ be the roots of the quadratic equation 18x^{2} - 9$$\pi $$x + $${\pi ^2}$$ = 0. Then the area (in sq. units) bounded by the curve

y = (gof)(x) and the lines $$x = \alpha $$, $$x = \beta $$ and y = 0 is :

A. $${1 \over 2}\left( {\sqrt 2  - 1} \right)$$
B. $${1 \over 2}\left( {\sqrt 3  - 1} \right)$$
C. $${1 \over 2}\left( {\sqrt 3  + 1} \right)$$
D. $${1 \over 2}\left( {\sqrt 3  - \sqrt 2 } \right)$$

**Answer:** B

<details><summary>Solution</summary>

Given quadratic equation, 

$$18{x^2} - 9\pi x + {\pi ^2} = 0$$

$$ \Rightarrow \,\,\,18{x^2} - 6\pi x - 3\pi x + {\pi ^2} = 0$$

$$ \Rightarrow \,\,\,\,6x\left( {3x - \pi } \right) - \pi \left( {3x - \pi } \right) = 0$$

$$ \Rightarrow \,\,\,\,\left( {3x - \pi } \right)\left( {6x - \pi } \right) = 0$$

$$\therefore$$ $$\,\,\,\,x = {\pi  \over 3},{\pi  \over 6}$$

as $$\,\,\,\, \propto  < B$$

$$\therefore$$ $$\,\,\,\, \propto  = {\pi  \over 6}$$ $$\,\,\,\,$$ and $$\,\,\,\,$$ $$\beta  = {\pi  \over 3}$$

Given, $$g\left( x \right) = \cos {x^2}$$ and $$ + \left( x \right) = \sqrt x $$

$$y = \left( {gof} \right)x$$

$$ = \,\,\,\,\,g\left( {f\left( x \right)} \right)$$

$$ = \,\,\,\,\cos \left( {f{{\left( x \right)}^2}} \right)$$

$$ = \,\,\,\,\cos {\left( {\sqrt x} \right)^2}$$

$$ = \,\,\,\,\cos x$$

So, the required area in the curve is 

![](https://imagex.cdn.examgoal.net/thyXWfrL4oEmTwCJO/WIJW4YRFHVSEWY9EFycqOkJ2dIo1o/s5lSkQnjCzG0Vu5q9iXC5s/image.png) 

Area  $$ = \int\limits_{{\pi  \over 6}}^{{\pi  \over 3}} {\cos \,\,dx} $$

$$ = \left[ {\sin x} \right]_{{\pi  \over 6}}^{{\pi  \over 3}}$$

$$ = \sin {\pi  \over 3} - \sin {\pi  \over 6}$$

$$ = {{\sqrt 3} \over 2} - {1 \over 2}$$

$$ = {{\sqrt 3 - 1} \over 2}$$

</details>

---

### Q151. (JEE MAIN 2018 · medium)

The area (in sq. units) of the region 

{x $$ \in $$ **R** : x $$ \ge $$ 0,  y $$ \ge $$ 0, y $$ \ge $$ x $$-$$ 2  and y $$ \le $$ $$\sqrt x $$}, is :

A. $${{13} \over 3}$$
B. $${{8} \over 3}$$
C. $${{10} \over 3}$$
D. $${{5} \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

y = $$\sqrt x $$

y = x $$-$$ 2

$$\therefore\,\,\,$$ $$\sqrt x $$ = x $$-$$ 2

$$ \Rightarrow $$$$\,\,\,$$ x = x^{2} $$-$$ 4x + 4

x^{2} $$-$$ 5x + 4 = 0

x^{2} $$-$$ 4x $$-$$ x + 4 = 0

$$ \Rightarrow $$$$\,\,\,$$ x(x $$-$$ 4) $$-$$ (x $$-$$ 4) = 0

$$ \Rightarrow $$$$\,\,\,$$ (x $$-$$ 4) (x $$-$$ 1) = 0

$$\therefore\,\,\,$$ x = 4, 1

and y = 2, $$-$$ 1

$$\therefore\,\,\,$$ Their point of intersection (4, 2) and (1, $$-$$ 1)

![](https://imagex.cdn.examgoal.net/lee7aB8gM6GajJ01v/7dINvNbCkgm0cLbJEv66Jg50wXnxb/MAWa6oCcyyOFLsUFLRR5vz/image.png)

Required area is shown in the shaded figure. 

$$\therefore\,\,\,$$ Required area 

= $$\int\limits_0^2 {\sqrt x \,dx + \int\limits_2^4 {\left( {\sqrt x  - x + 2} \right)\,dx} } $$

= $$\int\limits_0^4 {\sqrt x \,dx + \int\limits_2^4 {\left( {2 - x} \right)\,dx} } $$

= $$\left[ {{2 \over 3}{x^{{3 \over 2}}}} \right]_0^4 + \left[ {2x - {{{x^2}} \over 2}} \right]_2^4$$

= $${2 \over 3}\left( 8 \right)$$ + 2$$\left( {4 - 2} \right)$$ $$-$$ $${1 \over 2}$$ (16 $$-$$ 4)

= $${{16} \over 3}$$ + 4 $$-$$ 6

= $${{10} \over 3}$$

</details>

---

### Q152. (JEE MAIN 2017 · medium)

The area (in sq. units) of the smaller portion enclosed between the curves,  x^{2} + y^{2} = 4 and y^{2} = 3x,  is :

A. $${1 \over {2\sqrt 3 }} + {\pi  \over 3}$$
B. $${1 \over {\sqrt 3 }} + {{2\pi } \over 3}$$
C. $${1 \over {2\sqrt 3 }} + {{2\pi } \over 3}$$
D. $${1 \over {\sqrt 3 }} + {{4\pi } \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

The given equation $${x^2} + {y^2} = 4$$ is equation of circle of radius 2 centred at origin and equation $${y^2} = 3x$$ is the equation of parabola.

![](https://app-content.cdn.examgoal.net/image/1l3bio1x7/04a063ba-ee8e-4754-b8f8-b564026e9f6e/e47771a0-d69f-11ec-a354-cb09522b689a/file-1l3bio1x8.png)

$${x^2} + {y^2} = 4$$ ..... (1)

$${y^2} = 3x$$ ..... (2)

Substituting Eq. (2) in Eq. (1), we get

$${x^2} + 3x - 4 = 0$$

$$ \Rightarrow {x^2} + 4x - x - 4 = 0$$

$$ \Rightarrow x(x + 4) - 1(x + 4) = 0$$

$$ \Rightarrow (x - 1)(x + 4) = 0$$

$$ \Rightarrow (x - 1) = 0$$ and $$(x + 4) = 0$$

Therefore, x = 1, $$-$$4. Considering x = 1, then from Eq. (2), we get $$y = \sqrt 3 , - \sqrt 3 $$.

Therefore $$(1,\sqrt 3 )$$ and $$(1, - \sqrt 3 )$$ are the points of intersection of parabola and circle.

The required area (A) is the area of the shaded region shown in the figure. Therefore,

$$A = 2\left[ {\int\limits_0^1 {{y_2}dx + \int\limits_1^2 {{y_1}dx} } } \right]$$

From Eq. (1), we get $${y_1} = \sqrt {4 - {x^2}} $$

From Eq. (2), we get $${y_2} = \sqrt {3x} $$

Therefore, $$A = 2\left[ {\int\limits_0^1 {\sqrt {3x} dx + \int\limits_1^2 {\sqrt {4 - {x^2}} dx} } } \right]$$

$$ = 2\left[ {\int\limits_0^1 {\sqrt 3 {x^{1/2}}dx + \int\limits_1^2 {\sqrt {{2^2} - {x^2}} dx} } } \right]$$

Using standard integral : $$\int {{x^n}dx = {{{x^{n - 1}}} \over {n + 1}}} $$, we have

$$\int {\sqrt {{a^2} - {x^2}} dx = {x \over 2}\sqrt {{a^2} - {x^2}}  + {{{a^2}} \over 2}{{\tan }^{ - 1}}{x \over {\sqrt {{a^2} - {x^2}} }}} $$

Therefore,

$$A = 2\left[ {\left. {\left( {\sqrt 3 {{{x^{3/2}}} \over {3/2}}} \right)} \right|_0^1 + \left. {\left( {{x \over 2}\sqrt {4 - {x^2}}  + {4 \over 2}{{\tan }^{ - 1}}{x \over {\sqrt {4 - {x^2}} }}} \right)} \right|_1^2} \right]$$

$$ = 2\left[ {\sqrt 3 .{1 \over {3/2}} - 0 + {2 \over 2}\sqrt {4 - 4}  + 2{{\tan }^{ - 1}}{2 \over {\sqrt {4 - 4} }} - {1 \over 2}\sqrt {4 - 1}  - 2{{\tan }^{ - 1}}{1 \over {\sqrt {4 - 1} }}} \right]$$

$$ = 2\left[ {{{2\sqrt 3 } \over 3} + {{\tan }^{ - 1}}(\infty ) - {{\sqrt 3 } \over 2} - 2{{\tan }^{ - 1}}\left( {{1 \over {\sqrt 3 }}} \right)} \right]$$

Now, $$\tan {\pi  \over 2} = \infty $$ and $$\tan {\pi  \over 6} = {1 \over {\sqrt 3 }}$$. Therefore, the area of the smaller portion enclosed between the two curves is obtained as follows:

$$A = 2\left[ {{{2\sqrt 3 } \over 3} - {{\sqrt 3 } \over 2} + 2{{\tan }^{ - 1}}\left( {\tan {\pi  \over 2}} \right) - 2{{\tan }^{ - 1}}\left( {\tan {\pi  \over 6}} \right)} \right]$$

$$ = 2\left[ {\sqrt 3 {1 \over 6} + 2{\pi  \over 2} - 2{\pi  \over 6}} \right]$$

$$ = 2\left[ {\sqrt 3  + {1 \over 6} + 2{{2\pi } \over 6}} \right] = 2\left[ {{{\sqrt 3 } \over 6} + {{4\pi } \over 6}} \right]$$

$$ = {{\sqrt 3 } \over 3} + {{4\pi } \over 3} = \left( {{1 \over {\sqrt 3 }} + {{4\pi } \over 3}} \right)$$ sq. units

</details>

---

### Q153. (JEE MAIN 2017 · medium)

The area (in sq. units) of the region

$$\left\{ {\left( {x,y} \right):x \ge 0,x + y \le 3,{x^2} \le 4y\,and\,y \le 1 + \sqrt x } \right\}$$ is

A. $${3 \over 2}$$
B. $${7 \over 3}$$
C. $${5 \over 2}$$
D. $${59 \over 12}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek2x6vtxe/c6599008-beb6-4ca7-8994-c3693155fbb5/0c7b8220-0607-11ea-a7bc-b7b08ce8d541/file-7kejek2x6vtxf-320w.jpg)

Area of shaded region

= $$\int\limits_0^1 {\left( {1 + \sqrt x } \right)dx}  + \int\limits_1^2 {\left( {3 - x} \right)dx}  - \int\limits_0^2 {{{{x^2}} \over 4}dx} $$

= $$\left[ x \right]_0^1 + \left[ {{{{x^{{3 \over 2}}}} \over {{3 \over 2}}}} \right]_0^1$$ + $$3\left[ x \right]_1^2 - \left[ {{{{x^2}} \over 2}} \right]_1^2 - \left[ {{{{x^3}} \over {12}}} \right]_0^2$$

= $${5 \over 2}$$ sq. unit

</details>

---

### Q154. (JEE MAIN 2016 · medium)

The area (in sq. units) of the region described by

A= {(x, y) $$\left| {} \right.$$y$$ \ge $$ x^{2} $$-$$ 5x + 4, x + y $$ \ge $$ 1, y $$ \le $$ 0} is :

A. $${7 \over 2}$$
B. $${{19} \over 6}$$
C. $${{13} \over 6}$$
D. $${{17} \over 6}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/z09HFWTFqd58FZsBk/QbA6BVk8iEqWNrjCdz15OPVQcZUOt/Kq6f9UQflBBnZu1IhoUoB9/image.png)

Required Area

= A_{1}  + A_{2}

= $$\left| {\int\limits_1^3 {\left( {1 - x} \right)} dx} \right| + \left| {\int\limits_3^4 {\left( {{x^2} - 5x + 4} \right)dx} } \right|$$

= $$\left| {\left[ {x - {{{x^2}} \over 2}} \right]_1^3} \right| + \left| {\left[ {{{{x^3}} \over 3} - {5 \over 2}{x^2} + 4x} \right]_3^4} \right|$$

= $$\left| {\left[ {\left( {3 - {9 \over 2}} \right) - \left( {1 - {1 \over 2}} \right)} \right]} \right| + \left| {\left[ {\left( {{{64} \over 3} - 40 + 16} \right) - \left( {9 - {{45} \over 2} + 12} \right)} \right]} \right|$$

= $$\left| {\left( {2 - 4} \right)} \right| + \left| {\left( {{{ - 8} \over 3} + {3 \over 2}} \right)} \right|$$

= 2 + $${7 \over 6}$$

= $${{19} \over 6}$$ sq. unit.

</details>

---

### Q155. (JEE MAIN 2016 · medium)

The area (in sq. units) of the region $$\left\{ {\left( {x,y} \right):{y^2} \ge 2x\,\,\,and\,\,\,{x^2} + {y^2} \le 4x,x \ge 0,y \ge 0} \right\}$$ is :

A. $$\pi  - {{4\sqrt 2 } \over 3}$$
B. $${\pi  \over 2} - {{2\sqrt 2 } \over 3}$$
C. $$\pi  - {4 \over 3}$$
D. $$\pi  - {8 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/80eYW8RGhTvNp3Dww/4nmp1yL56AwgTlQRDDsgachXIEvMA/ZCH4NWW1BBgGmz6Ywbf72n/image.png)

Points of intersection of the two curves are $$\left( {0,0} \right),\left( {2,2} \right)$$ and $$\left( {2, - 2} \right)$$

Area $$=$$ Area $$(OAB)-$$ area under parabola ($$0$$ to $$2$$ ) 

$$ = {{\pi  \times {{\left( 2 \right)}^2}} \over 4} - \int\limits_0^2 {\sqrt 2 \sqrt x } \,dx$$

$$ = \pi  - {8 \over 3}$$

</details>

---

### Q156. (JEE MAIN 2015 · medium)

The area (in sq. units) of the region described by 

$$\left\{ {\left( {x,y} \right):{y^2} \le 2x} \right.$$ and $$\left. {y \ge 4x - 1} \right\}$$ is :

A. $${{15} \over {64}}$$
B. $${{9} \over {32}}$$
C. $${{7} \over {32}}$$
D. $${{5} \over {64}}$$

**Answer:** B

<details><summary>Solution</summary>

Required area

![](https://app-content.cdn.examgoal.net/image/1l91nf3yh/b4e886d1-7f41-4b72-ab7a-245bf94417c9/ef2e8480-47fb-11ed-8757-0f869593f41f/file-1l91nf3yi.png)
$$ = $$ Area of $$ABCD$$ $$-$$ $$ar$$ $$(ABOCD)$$

$$ = {1 \over 4}\left[ {{{{y^2}} \over 2} + y} \right]_{ - 1/2}^1\,\, - {1 \over 2}\left[ {{{{y^3}} \over 3}} \right]_{ - 1}^1$$

$$ = {1 \over 4}\left[ {{3 \over 2} + {3 \over 8}} \right] - {9 \over {48}}$$

$$ = {{15} \over {32}} - {9 \over {48}} = {{27} \over {96}} = {9 \over {32}}$$

</details>

---

### Q157. (JEE MAIN 2014 · medium)

The area of the region described by 

$$A = \left\{ {\left( {x,y} \right):{x^2} + {y^2} \le 1} \right.$$ and $$\left. {{y^2} \le 1 - x} \right\}$$ is :

A. $${\pi  \over 2} - {2 \over 3}$$
B. $${\pi  \over 2} + {2 \over 3}$$
C. $${\pi  \over 2} + {4 \over 3}$$
D. $${\pi  \over 2} - {4 \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

Given curves are $${x^2} + {y^2} = 1$$ and $${y^2} = 1 - x.$$ 

Intersection points are $$x = 0,1$$ 

Area of shaded portion is the required area. 

So,  Required Area $$=$$ Area of semi-circle $$+$$ Area bounded by parabola

$$ = {{\pi {r^2}} \over 2} + 2\int\limits_0^1 {\sqrt {1 - x} dx} $$

$$ = {\pi  \over 2} + 2\int\limits_0^1 {\sqrt {1 - x} \,dx} $$

( As radius of circle $$=1$$ )

$$ = {\pi  \over 2} + 2\left[ {{{{{\left( {1 - x} \right)}^{{\raise0.5ex\hbox{$\scriptstyle 3$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 2$}}}}} \over { - {\raise0.5ex\hbox{$\scriptstyle 3$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 2$}}}}} \right]_0^1$$ 

$$ = {\pi  \over 2} - {4 \over 3}\left( { - 1} \right) = {\pi  \over 2} + {4 \over 3}$$ Sq. unit

</details>

---

### Q158. (JEE MAIN 2013 · medium)

The area (in square units) bounded by the curves $$y = \sqrt {x,}  $$ $$2y - x + 3 = 0,$$ $$x$$-axis, and lying in the first quadrant is :

A. $$9$$
B. $$36$$
C. $$18$$
D. $${{27} \over 4}$$

**Answer:** A

<details><summary>Solution</summary>

Given curves are 

$$y = \sqrt x $$ $$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

and $$2y - x + 3 = 0\,\,\,\,\,\,\,\,\,...\left( 2 \right)$$

On solving both we get $$y=-1,3$$

![](https://imagex.cdn.examgoal.net/icMRqpLtskg1EnmRd/kK9aQqfVQbrbLTrmV3g80MrwkXbXQ/eUiQl706BKPjrSfp7CIi2v/image.png)

Required area $$ = \int\limits_0^3 {\left\{ {\left( {2y + 3} \right) - {y^2}} \right\}} dy$$

$$\left. {\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = {y^2} + 3y - {{{y^3}} \over 3}} \right|_0^3 = 9.$$

</details>

---

### Q159. (JEE MAIN 2012 · medium)

The area between the parabolas $${x^2} = {y \over 4}$$ and $${x^2} = 9y$$  and the straight line $$y=2$$ is :

A. $$20\sqrt 2 $$
B. $${{10\sqrt 2 } \over 3}$$
C. $${{20\sqrt 2 } \over 3}$$
D. $$10\sqrt 2 $$

**Answer:** C

<details><summary>Solution</summary>

Given curves $${x^2} = {y \over 4}$$ and $${x^2} = 9y$$ are the parabolas  whose equations can be written as $$y = 4{x^2}$$ and $$y = {1 \over 9}{x^2}.$$

Also, given $$y=2.$$ 

Now, shaded portion shows the required area which is symmetric.

![](https://imagex.cdn.examgoal.net/lXe2LZGDWXfZqC3IE/nmorI39No9N2Re4X08m3Et6kMnhGg/TJFItEsYq7LaUrflPqiVR7/image.png) 

$$\therefore$$ Area $$ = 2\int\limits_0^2 {\left( {\sqrt {9y}  - \sqrt {{y \over 4}} } \right)} dy$$

Area $$ = 2\int\limits_0^2 {\left( {3\sqrt y  - {{\sqrt y } \over 2}} \right)} dy$$

$$ = 2\left[ {{2 \over 3} \times 3.{y^{{3 \over 2}}} - {1 \over 2} \times {2 \over 3}.{y^{{3 \over 2}}}} \right]_0^2$$

$$ = 2\left[ {2{y^{{3 \over 2}}} - {1 \over 3}{y^{{3 \over 2}}}} \right] = \left. {2 \times {5 \over 3}{y^{{3 \over 2}}}} \right|_0^2$$ 

$$ = 2.{5 \over 3}2\sqrt 2  = {{20\sqrt 2 } \over 3}$$

</details>

---

### Q160. (JEE MAIN 2011 · easy)

The area of the region enclosed by the curves $$y = x,x = e,y = {1 \over x}$$ and the positive $$x$$-axis is :

A. $$1$$ square unit
B. $${3 \over 2}$$ square units
C. $${5 \over 2}$$ square units
D. $${1 \over 2}$$ square unit

**Answer:** B

<details><summary>Solution</summary>

Area of required region $$AOCB$$

$$ = \int\limits_0^1 {xdx}  + \int\limits_1^e {{1 \over x}dx = {1 \over 2}}  + 1 = {3 \over 2}$$ sq. units

![](https://imagex.cdn.examgoal.net/vurmqqRCKquNWblhL/KgFZWOpZKuvxzpcdlVQ52LmVrJagO/2poyBfIfdBg0v3Vkr6AE7o/image.png)

</details>

---

### Q161. (JEE MAIN 2010 · medium)

The area bounded by the curves $$y = \cos x$$ and $$y = \sin x$$ between the ordinates $$x=0$$ and $$x = {{3\pi } \over 2}$$ is

A. $$4\sqrt 2  + 2$$
B. $$4\sqrt 2  - 1$$
C. $$4\sqrt 2  + 1$$
D. $$4\sqrt 2  - 2$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/vl03sSzdUiK2ekKXK/ZrFAZMSW6b8NLzcEDAsbrAv6qX6MY/rTp4CC7DCwO9uGJDFhuK7r/image.png) 

$$\therefore$$ Required area

$$ = \left[ {\int\limits_0^{{\pi  \over 4}} {\left( {\cos \,x - \sin x} \right)dx + } } \right.$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\int\limits_{{\pi  \over 4}}^{{5\pi  \over 4}} {\left( {\sin x - \cos x} \right)dx + } $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\int\limits_{{5\pi  \over 4}}^{{3\pi  \over 2}} {\left( {\cos x - \sin x} \right)dx  } $$

$$ = 4\sqrt 2  - 2$$

</details>

---

### Q162. (JEE MAIN 2009 · medium)

The area of the region bounded by the parabola $${\left( {y - 2} \right)^2} = x - 1,$$ the tangent of the parabola at the point $$(2, 3)$$ and the $$x$$-axis is :

A. $$6$$
B. $$9$$
C. $$12$$
D. $$3$$

**Answer:** B

<details><summary>Solution</summary>

The given parabola is $${\left( {y - 2} \right)^2} = x - 1$$

Vertex $$\left( {1,2} \right)$$ and it meets $$x$$-axis at $$\left( {5,0} \right)$$

Also it gives $${y^2} - 4y - x + 5 = 0$$

So, that equation of tangent to the parabola at $$\left( {2,3} \right)$$ is 

$$y.3 - 2\left( {y + 3} \right) - {1 \over 2}\left( {x + 2} \right) + 5 = 0$$

or $$x - 2y + 4 = 0$$

which meets $$x$$-axis at $$\left( { - 4,0} \right).$$ 

In the figure shaded  area is the required area. 

Let us draw $$PD$$ perpendicular to $$y$$-axis.

![](https://imagex.cdn.examgoal.net/AM5bXoG020lpLmywY/JtPQJTLpFoRXGjYcXgOHFaVaz0r0F/1YSfSwXHv9CuQdWSwRikpa/image.png)

Then required area 

$$ = Ar\,\,\Delta BOA + Ar\,\,\left( {OCPD} \right)\, - \,Ar\left( {\Delta APD} \right)$$

$$ = {1 \over 2} \times 4 \times 2 + \int_0^3 {xdy - {1 \over 2}}  \times 2 \times 1$$

$$ = 3 + \int_0^3 {{{\left( {y - 2} \right)}^2} + 1\,dy} $$

$$ = 3 + \left[ {{{{{\left( {y - 2} \right)}^3}} \over 3} + y} \right]_0^3$$

$$ = 3 + \left[ {{1 \over 3} + 3 + {8 \over 3}} \right] = 3 + 6 = 9$$ Sq. units

</details>

---

### Q163. (JEE MAIN 2008 · medium)

The area of the plane region bounded by the curves $$x + 2{y^2} = 0$$ and $$\,x + 3{y^2} = 1$$ is equal to :

A. $${5 \over 3}$$
B. $${1 \over 3}$$
C. $${2 \over 3}$$
D. $${4 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

$$x + 2{y^2} = 0 \Rightarrow {y^2} =  - {x \over 2}$$ 

$$\left[ {} \right.$$ Left handed parabola with vertex at $$\left( {0,0} \right)$$ $$\left. {} \right]$$

$$x + 3{y^2} = 1 \Rightarrow {y^2} =  - {1 \over 3}\left( {x - 1} \right)$$

$$\left[ {} \right.$$ Left handed parabola with vertex at $$\left( {1,0} \right)$$ $$\left. {} \right]$$

Solving the two equations we get the points of  intersection 

as $$\left( { - 2,1} \right),\left( { - 2, - 1} \right)$$

![](https://imagex.cdn.examgoal.net/7xPxl4dx1QuBImzM2/Te9roEbCeRRR1KNSC5W8SDSKgAhcZ/NYp98zjqpYgZzXFNyA3dZW/image.png)

The required area is $$ACBDA,$$ given by

$$ = \left| {\int\limits_{ - 1}^1 {\left( {1 - 3{y^2} - 2{y^2}} \right)dy} } \right|$$

$$ = \left| {\left[ {y - {{5{y^3}} \over 3}} \right]_{ - 1}^1} \right|$$

$$ = \left| {\left( {1 - {5 \over 3}} \right) - \left( { - 1 + {5 \over 3}} \right)} \right|$$

$$ = 2 \times {2 \over 3} = {4 \over 3}\,\,$$ sq. units.

</details>

---

### Q164. (JEE MAIN 2007 · easy)

The area enclosed between the curves $${y^2} = x$$ and $$y = \left| x \right|$$ is :

A. $$1/6$$
B. $$1/3$$
C. $$2/3$$
D. $$1$$

**Answer:** A

<details><summary>Solution</summary>

The area enclosed between the curves

$${y^2} = x$$ and $$y = \left| x \right|$$

From the figure, area lies between 

$${y^2} = x$$ and $$y = x$$

![](https://imagex.cdn.examgoal.net/TfRDr9SFeHSaKnV3Z/Y3xOSZNr72ajIizs4RP0dfwRvOX62/MD65tKxAsAsFN4VxAXWfWd/image.png) 

$$\therefore$$  Required area $$ = \int_0^1 {\left( {{y_2} - {y_1}} \right)} dx$$

$$ = \int_0^1 {\left( {\sqrt x  - x} \right)dx = \left[ {{{{x^{3/2}}} \over {3/2}} - {{{x^2}} \over 2}} \right]} _0^1$$

$$\therefore$$ Required area $$ = {2 \over 3}\left[ {{x^{3/2}}} \right]_0^1 - {1 \over 2}\left[ {{x^2}} \right]_0^1$$

$$ = {2 \over 3} - {1 \over 2} = {1 \over 6}$$

</details>

---

### Q165. (JEE MAIN 2005 · medium)

The area enclosed between the curve $$y = {\log _e}\left( {x + e} \right)$$ and the coordinate axes is :

A. $$1$$
B. $$2$$
C. $$3$$
D. $$4$$

**Answer:** A

<details><summary>Solution</summary>

The graph of the curve $$y = {\log _e}\left( {x + e} \right)$$ is as shown in the fig.

![](https://imagex.cdn.examgoal.net/qRBC0p0qWgadMfx1J/L9ACfidrRjv05IgnVECrgrkf7dAnB/3puEOe7zAMZ4zlRMilZJqy/image.png) 

Required area 

$$A = \int\limits_{1 - e}^0 {ydx}  = \int\limits_{1 - e}^0 {{{\log }_e}} \left( {x + e} \right)dx$$

put $$x + e = t \Rightarrow dx = dt$$

also At $$x = 1 - e,t = 1$$

At $$x = 0,\,\,t = e$$ 

$$\therefore$$  $$A = \int\limits_1^e {{{\log }_e}} \,tdt = \left[ {t\,{{\log }_e}t - t_1^e} \right]$$

$$e - e - 0 + 1 = 1$$

Hence the required area is $$1$$ square unit.

</details>

---

### Q166. (JEE MAIN 2005 · medium)

The parabolas $${y^2} = 4x$$ and $${x^2} = 4y$$ divide the square region bounded by the lines $$x=4,$$ $$y=4$$ and the coordinate axes. If $${S_1},{S_2},{S_3}$$ are respectively the areas of these parts numbered from top to bottom ; then $${S_1},{S_2},{S_3}$$ is :

A. $$1:2:1$$
B. $$1:2:3$$
C. $$2:1:2$$
D. $$1:1:1$$

**Answer:** D

<details><summary>Solution</summary>

Intersection points of $${x^2} = 4y$$ and $${y^2} = 4x$$ are $$\left( {0,0} \right)$$ and $$\left( {4,4} \right).$$ The graph is as shown in the figure. 

![](https://imagex.cdn.examgoal.net/J5LWj1zqJAdZUkjwC/WUrLiaA5pYY0ZekmTvdTR9WhbZFlc/GCgBuradYHgqmG5XRSv7fL/image.png) 

By symmetry, we observe 

$${S_1} = {S_3} = \int\limits_0^4 {ydx = \int\limits_0^4 {{{{x^2}} \over 4}dx} } $$

$$ = \left[ {{{{x^3}} \over {12}}} \right]_0^4 = {{16} \over 3}$$ sq. unit

Also $${S_2} = \int\limits_0^4 {\left( {2\sqrt x  - {{{x^2}} \over 4}} \right)} dx$$

$$\,\,\,\,\,\,\,\,\,\,\,\,$$ $$ = \left[ {{{2{x^{{3 \over 2}}}} \over {{3 \over 2}}} - {{{x^3}} \over {12}}} \right]_0^4$$

$$\,\,\,\,\,\,\,\,\,\,\,\,$$ $$ = {4 \over 3} \times 8 - {{16} \over 3} = {{16} \over 3}$$

$$\therefore$$ $${S_1}:{S_2}:{S_3} = 1:1:1$$

</details>

---

### Q167. (JEE MAIN 2005 · medium)

Let $$f(x)$$ be a non - negative  continuous function such that the area bounded by the curve $$y=f(x),$$ $$x$$-axis and the ordinates $$x = {\pi  \over 4}$$ and $$x = \beta  > {\pi  \over 4}$$ is $$\left( {\beta \sin \beta  + {\pi  \over 4}\cos \beta  + \sqrt 2 \beta } \right).$$ Then $$f\left( {{\pi  \over 2}} \right)$$ is

A. $$\left( {{\pi  \over 4} + \sqrt 2  - 1} \right)$$
B. $$\left( {{\pi  \over 4} - \sqrt 2  + 1} \right)$$
C. $$\left( {1 - {\pi  \over 4} - \sqrt 2 } \right)$$
D. $$\left( {1 - {\pi  \over 4} + \sqrt 2 } \right)$$

**Answer:** D

<details><summary>Solution</summary>

Given that

$$\int\limits_{\pi /4}^\beta  {f\left( x \right)} dx = \beta \sin \beta  + {\pi  \over 4}\cos \,\beta  + \sqrt 2 \beta $$

Differentiating $$w.r.t$$ $$\beta $$

$$f\left( \beta  \right) = \beta \cos \beta  + \sin \beta  - {\pi  \over 4}\sin \beta  + \sqrt 2 $$

$$f\left( {{\pi  \over 2}} \right) = \left( {1 - {\pi  \over 4}} \right)\sin {\pi  \over 2} + \sqrt 2 $$

$$ = 1 - {\pi  \over 4} + \sqrt 2 $$

</details>

---

### Q168. (JEE MAIN 2004 · easy)

The area of the region bounded by the curves

$$y = \left| {x - 2} \right|,x = 1,x = 3$$ and the $$x$$-axis is :

A. $$4$$
B. $$2$$
C. $$3$$
D. $$1$$

**Answer:** D

<details><summary>Solution</summary>

The required area is shown by shaded region 

![](https://imagex.cdn.examgoal.net/3F13CkK5uEWrIMREA/L4d2RuZfZtldZSwjMxRD7UkhH4IRI/Z3OlbRBredpDfEL3KfuqVI/image.png) 

$$A = \int\limits_1^3 {\left| {x - 2} \right|dx = 2\int\limits_2^3 {\left( {x - 2} \right)} } dx$$

$$ = 2\left[ {{{{x^2}} \over 2} - 2x} \right]_2^3 = 1$$

</details>

---

### Q169. (JEE MAIN 2003 · medium)

The area of the region bounded by the curves $$y = \left| {x - 1} \right|$$ and $$y = 3 - \left| x \right|$$ is :

A. $$6$$ sq. units
B. $$2$$ sq. units
C. $$3$$ sq. units
D. $$4$$ sq. units

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/Ag9YyAJ0rJyH06jOU/PMyBmzcF009ZaLaLveGPIi1Hu5GaD/Ovua4FKGFsICIGPe8QSNUM/image.png)

$$A = \int\limits_{ - 1}^0 {\left\{ {\left( {3 + x} \right) - \left( { - x + 1} \right)} \right\}dx + } $$

$$\,\,\,\,\,\,\,\,\,\,\,\,$$ $$\int\limits_0^1 {\left\{ {\left( {3 - x} \right) - \left( { - x + 1} \right)} \right\}dx + } $$

$$\,\,\,\,\,\,\,\,\,\,\,\,$$ $$\int\limits_1^2 {\left\{ {\left( {3 - x} \right) - \left( {x - 1} \right)} \right\}dx} $$

$$ = \int\limits_{ - 1}^0 {\left( {2 + 2x} \right)dx + \int\limits_0^1 {2dx + \int\limits_1^2 {\left( {4 - 2x} \right)dx} } } $$

$$ = \left[ {2x - {x^2}} \right]_{ - 1}^0 + \left[ {2x} \right]_0^1 + \left[ {4x - {x^2}} \right]_1^2$$

$$ = 0 - \left( { - 2 + 1} \right) + \left( {2 - 0} \right) + \left( {8 - 4} \right) - \left( {4 - 1} \right)$$

$$ = 1 + 2 + 4 - 3 = 4$$ sq. units

</details>

---

### Q170. (JEE MAIN 2002 · medium)

The area bounded by the curves $$y = \ln x,y = \ln \left| x \right|,y = \left| {\ln {\mkern 1mu} x} \right|$$ and $$y = \left| {\ln \left| x \right|} \right|$$ is :

A. $$4$$sq. units
B. $$6$$sq. units
C. $$10$$sq. units
D. none of these

**Answer:** A

<details><summary>Solution</summary>

First we draw each curve as separate graph

![](https://imagex.cdn.examgoal.net/n29eoTEdHs2LLK6gp/P18qfwNIkg3lT4vMrqQpKXd6HM723/LnZ86Vz0F4aap4y3c2QppH/image.png) 

**NOTE :** Graph of $$y = \left| {f\left( x \right)} \right|$$ can  be obtained from the graph of the curve $$y = f\left( x \right)$$  by drawing the mirror image of the portion of the graph below $$x$$-axis, with respect to $$x$$-axis. 

Clearly the bounded area is as shown in the following figure. 

![](https://imagex.cdn.examgoal.net/qMF9E1JI3DsL7DLaR/64FutxIsmujoclcLlIIrceByHj5fL/i2H5XMt5CwHACbc596JNUg/image.png) 

Required area $$ = 4\int\limits_0^1 {\left( { - \ln x} \right)} dx$$

$$ =  - 4\left[ {x\,\ln x +  - x_0^1} \right] = 4\,\,$$ sq. units

</details>

---

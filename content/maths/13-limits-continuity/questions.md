# Limits, Continuity & Differentiability — Previous-Year Questions

_341 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

For the function $f(x)=\mathrm{e}^{\sin |x|}-|x|, x \in \mathbf{R}$, consider the following statements :

**Statement I :** $ f$ is differentiable for all $x \in \mathbf{R}$.

**Statement II :** $ f$ is increasing in $\left(-\pi,-\frac{\pi}{2}\right)$.

In the light of the above statements, choose the correct answer from the options given below :

A. Both Statement I and Statement II are true
B. Both Statement I and Statement II are false
C. Statement I is true but Statement II is false
D. Statement I is false but Statement II is true

**Answer:** D

<details><summary>Solution</summary>

Here $f(x)=\mathrm{e}^{\sin |x|}-|x|$. Since $|x|$ is not differentiable at $x=0$, and also $\sin|x|$ has a “kink” at $x=0$, the function $f$ is not differentiable at $x=0$. So, **Statement I is false**.

Now take $x \in\left(-\pi,-\frac{\pi}{2}\right)$. Here $x$$ \begin{aligned} & f(x)=e^{-\sin x}+x \\\\ & f^{\prime}(x)=-e^{-\sin x} \cos x+1 \\\\ & \text { for } x \in\left(-\pi, \frac{-\pi}{2}\right) \quad \cos x0 \\\\ & \therefore f(x) \text { is increasing } \end{aligned} $$

Since $\cos x0$, we get $-e^{-\sin x}\cos x>0$, so $f'(x)>0$ on this interval. Hence, **Statement II is true**.

</details>

---

### Q2. (JEE MAIN 2026 · medium)

$$ \text { The value of } \lim\limits_{x \rightarrow 0}\left(\frac{x^2 \sin ^2 x}{x^2-\sin ^2 x}\right) \text { is : } $$

A. 2
B. 3
C. 4
D. 6

**Answer:** B

<details><summary>Solution</summary>

$$ \lim\limits_{x \rightarrow 0} \frac{x^2 \sin ^2 x}{x^2-\sin ^2 x} $$

Applying expansion

$$ \begin{aligned} & \lim _{x \rightarrow 0} \frac{x^2 \sin ^2 x}{x^2-\left(x-\frac{x^3}{3!}+\ldots\right)^2} \\ & \lim _{x \rightarrow 0} \frac{x^2 \sin ^2 x}{x^2-x^2+\frac{2 x^4}{3!} \ldots}=\frac{3!}{2}=3 \end{aligned} $$

</details>

---

### Q3. (JEE MAIN 2026 · medium)

Let $f(x)=\lim \limits_{y \rightarrow 0} \frac{(1-\cos (x y)) \tan (x y)}{y^3}$. Then the number of solutions of the equation $f(x)=\sin x$, $x \in \mathbf{R}$ is :

A. 0
B. 2
C. 3
D. 1

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} & f(x)=\lim _{y \rightarrow 0} \frac{1-\cos (x y)}{(x y)^2} \cdot \frac{\tan x y}{x y} \frac{(x y)^3}{y^3} \\ & f(x)=\frac{x^3}{2} \\ & f(x)=\sin x \\ & \frac{x^3}{2}=\sin x \end{aligned} $$

3 points of intersection

</details>

---

### Q4. (JEE MAIN 2026 · easy)

Let $f(x)$ and $g(x)$ be twice differentiable functions satisfying $f^{\prime \prime}(x)=g^{\prime \prime}(x)$ for all $x \in \mathbf{R}, f^{\prime}(1)=2 g^{\prime}(1)=4$ and $g(2)=3 f(2)=9$. Then $f(25)-g(25)$ is equal to :

A. 20
B. 40
C. -20
D. -40

**Answer:** B

<details><summary>Solution</summary>

Let us define a new function $h(x)$ taking the difference between $f(x)$ and $g(x)$. 

$$h(x) = f(x) - g(x)$$

Differentiating this function twice with respect to $x$, we get:

$$h^{\prime \prime}(x) = f^{\prime \prime}(x) - g^{\prime \prime}(x)$$

We are given that $f^{\prime \prime}(x) = g^{\prime \prime}(x)$ for all $x \in \mathbf{R}$. Therefore, their difference is zero:

$$h^{\prime \prime}(x) = 0$$

Now, let us integrate both sides with respect to $x$ to find $h^{\prime}(x)$:

$$h^{\prime}(x) = \int 0 \,dx = c_1$$

where $c_1$ is a constant of integration. 

We are given the values of the first derivatives at $x = 1$. Let us simplify them:

$$f^{\prime}(1) = 4$$

$$2g^{\prime}(1) = 4 \implies g^{\prime}(1) = 2$$

Using these values, we can find the exact value of $h^{\prime}(1)$:

$$h^{\prime}(1) = f^{\prime}(1) - g^{\prime}(1) = 4 - 2 = 2$$

Since $h^{\prime}(x) = c_1$ for all values of $x$, it follows that:

$$c_1 = 2$$

Substituting this back, we get our first derivative equation:

$$h^{\prime}(x) = 2$$

Next, we need the original function $h(x)$. We find it by integrating $h^{\prime}(x)$ with respect to $x$:

$$h(x) = \int 2 \,dx = 2x + c_2$$

where $c_2$ is another constant of integration.

We are given the values of the functions at $x = 2$. Let us simplify these values as well:

$$g(2) = 9$$

$$3f(2) = 9 \implies f(2) = 3$$

Using these values, we can find the value of $h(2)$:

$$h(2) = f(2) - g(2) = 3 - 9 = -6$$

Now, substitute $x = 2$ and $h(2) = -6$ into our integrated equation for $h(x)$:

$$h(2) = 2(2) + c_2$$

$$-6 = 4 + c_2$$

$$c_2 = -6 - 4$$

$$c_2 = -10$$

Substituting the value of $c_2$ back into the equation for $h(x)$, we have the completed function rule:

$$h(x) = 2x - 10$$

The question asks for the value of $f(25) - g(25)$, which is represented directly by $h(25)$. Let us substitute $x = 25$ into our function $h(x)$:

$$h(25) = 2(25) - 10$$

$$h(25) = 50 - 10$$

$$h(25) = 40$$

Therefore, $f(25) - g(25) = 40$.

The correct answer is Option B.

</details>

---

### Q5. (JEE MAIN 2026 · medium)

The product of all possible values of $\alpha$, for which 

$\lim \limits_{x \rightarrow 0}\left(\frac{1-\cos (\alpha x) \cos ((\alpha+1) x) \cos ((\alpha+2) x)}{\sin ^2((\alpha+1) x)}\right)=2$, is :

A. -2
B. 1
C. -1
D. ${\frac{5}{4}}$

**Answer:** C

<details><summary>Solution</summary>

$$ \lim\limits_{x \rightarrow 0} \frac{1-\cos \alpha x \cdot \cos ((\alpha+1) x) \cos ((\alpha+2) x)}{(\alpha+1)^2 x^2} $$

By using L.H. Rule we get

$$ \begin{aligned} & \Rightarrow \frac{1}{2}(\alpha+1)^2\left[\alpha^2+(\alpha+1)^2+(\alpha+2)^2\right]=2 \\ & \alpha^2+(\alpha+1)^2+(\alpha+2)^2=4(\alpha+1)^2 \\ & \alpha^2+(\alpha+2)^2=3(\alpha+1)^2 \\ & \Rightarrow \alpha^2+2 \alpha-1=0 \\ & \text { Product }=-1 \end{aligned} $$

</details>

---

### Q6. (JEE MAIN 2026 · hard)

If $ \lim\limits_{x\to 2} \frac{\sin\left(x^3 - 5x^2 + ax + b\right)}{\left(\sqrt{x-1}-1\right) \log_e(x-1)} = m $, then $a + b + m$ is equal to :

A. 5
B. 6
C. 8
D. 10

**Answer:** B

<details><summary>Solution</summary>

$\therefore$ Denominator $=0$ at $x=2$

$\Rightarrow$ Numerator $=0$ at $x=2$

$$2^3-5(2)^2+a(2)+b=0$$

$$\Rightarrow 2a+b=12 \quad \ldots (1)$$

$$\therefore \; m=\lim\limits_{x\rightarrow 2}\frac{\dfrac{\sin\left(x^3-5x^2+ax+b\right)}{x^3-5x^2+ax+b}\cdot \left(x^3-5x^2+ax+b\right)}{\left(\dfrac{x-1-1}{\sqrt{x-1}+1}\right)\cdot \dfrac{\log_e\left(1+(x-2)\right)}{x-2}\cdot (x-2)}$$

$$\Rightarrow m=\lim\limits_{x\rightarrow 2} 2\left(\frac{x^3-5x^2+ax+b}{(x-2)^2}\right)$$

$$\Rightarrow m=\lim\limits_{x\rightarrow 2} 2\left(\frac{3x^2-10x+a}{2(x-2)}\right)$$

$\therefore$ Denominator $=0$ at $x=2$

$\Rightarrow$ Numerator $=0$ at $x=2$

$$\Rightarrow 3(2)^2-10(2)+a=0 \rightarrow a=8$$

put $a=8$ in (1), we get $b=-4$

$$\therefore \; m=\lim\limits_{x\rightarrow 2} 2\left(\frac{6x-10}{2}\right) \rightarrow m=2$$

$\therefore \; a+b+m=6$

</details>

---

### Q7. (JEE MAIN 2026 · medium)

Let $f(x) = \lim\limits_{\theta \to 0} \left( \frac{\cos \pi x - x^\left( \frac{2}{\theta} \right) \sin(x-1)}{1 + x^\left( \frac{2}{\theta} \right) (x-1)} \right),\ x \in \mathbb{R}$. Consider the following two statements :

(I) $f(x)$ is discontinuous at $x=1$.

(II) $f(x)$ is continuous at $x = -1$.

Then,

A. Neither (I) nor (II) is True
B. Only (II) is True
C. Only (I) is True
D. Both (I) and (II) are True

**Answer:** A

<details><summary>Solution</summary>

The function is defined as :

$$ f(x)=\lim\limits_{\theta \rightarrow 0}\left(\frac{\cos \pi x-x^{\left(\frac{2}{\theta}\right)} \sin (x-1)}{1+x^{\left(\frac{2}{\theta}\right)}(x-1)}\right) $$

Let $n=\frac{2}{\theta}$. As $\theta \rightarrow 0, n \rightarrow \infty$ (specifically, let's consider $\theta$ approaching 0 such that the power grows). The behavior of the function depends on the value of $x$ because of the term $x^n$.

- **Case 1 :** $|x|$$ f(x)=\frac{\cos \pi x-0}{1+0}=\cos \pi x $$

- **Case 2 :** $|x|>1$ As $n \rightarrow \infty, x^n \rightarrow \infty$. We divide the numerator and denominator by $x^n$ :

$$ f(x)=\lim\limits_{n \rightarrow \infty} \frac{\frac{\cos \pi x}{x^n}-\sin (x-1)}{\frac{1}{x^n}+(x-1)}=\frac{0-\sin (x-1)}{0+(x-1)}=\frac{-\sin (x-1)}{x-1} $$

- **Case 3 :** $x=1$ If $x=1$, then $\cos (\pi)=-1$ and $\sin (0)=0$.

$$ f(1)=\frac{-1-\left(1^n \cdot 0\right)}{1+\left(1^n \cdot 0\right)}=-1 $$

- **Case 4 :** $x=-1$ If $x=-1$, then $\cos (-\pi)=-1$ and $\sin (-2)=-\sin (2)$. Since $n= 2 / \theta$ is even, $(-1)^n=1$.

$$ f(-1)=\frac{-1-(1 \cdot \sin (-2))}{1+(1 \cdot-2)}=\frac{-1+\sin 2}{-1}=1-\sin 2 $$

So $\mathrm{f}(\mathrm{x})$ become

$$ f(x)= \begin{cases}\frac{-\sin (x-1)}{x-1} & \text { if } x \in(-\infty,-1) \cup(1, \infty) \\ \cos \pi x & \text { if } x \in(-1,1) \\ 0 & \text { if } x=1 \\ 1-\sin 2 & \text { if } x=-1\end{cases} $$

Analyze the Statements

**Statement (I) :** $f(x)$ is discontinuous at $x=1$.

- Value at $x=1$ : $f(1)=-1$.

- Left-hand limit ( $x \rightarrow 1^{-}$) : Uses the $|x|Right-hand limit $\left(x \rightarrow 1^{+}\right)$ : Uses the $|x|>1$ definition: $\lim\limits_{x \rightarrow 1^{+}} \frac{-\sin (x-1)}{x-1}$. Using the standard limit $\lim\limits_{u \rightarrow 0} \frac{\sin u}{u}=1$, this equals -1. Since $L H L=R H L=f(1)$, the function is continuous at $x=1$. 

Conclusion : Statement (I) is False.

**Statement (II) :** $f(x)$ is continuous at $x=-1$.

- Value at $x=-1$ : $f(-1)=1-\sin 2$.

- Left-hand limit $\left(x \rightarrow-1^{-}\right)$: Uses $|x|>1$ definition : $\frac{-\sin (-1-1)}{-1-1}=\frac{-\sin (-2)}{-2}=\frac{\sin 2}{-2}$.

- Right-hand limit ( $x \rightarrow-1^{+}$): Uses $|x|<1$ definition : $\cos (-\pi)=-1$. 

Since the limits do not match, the function is discontinuous at $x=-1$. 

Conclusion : Statement (II) is False.

</details>

---

### Q8. (JEE MAIN 2026 · hard)

The value of

$$ \lim\limits_{x \rightarrow 0} \frac{\log _e\left(\sec (e x) \cdot \sec \left(e^2 x\right) \cdot \ldots \cdot \sec \left(e^{10} x\right)\right)}{e^2-e^{2 \cos x}} $$

is equal to

A. $$ \frac{\left(e^{10}-1\right)}{2 e^2\left(e^2-1\right)} $$
B. $$ \frac{\left(e^{20}-1\right)}{2 e^2\left(e^2-1\right)} $$
C. $$ \frac{\left(e^{10}-1\right)}{2\left(e^2-1\right)} $$
D. $$ \frac{\left(e^{20}-1\right)}{2\left(e^2-1\right)} $$

**Answer:** D

<details><summary>Solution</summary>

Let $L=\lim\limits_{x \rightarrow 0} \frac{\ln \left(\sec (e x) \cdot \sec \left(e^2 x\right) \cdots \cdots \sec \left(e^{10} x\right)\right)}{e^2-e^{2 \cos x}}$

Simplify : we use $\ln (a b c \ldots)=\ln (a)+\ln (b)+\ln (c) \ldots$ and take $e^2$ common in denominator

$$ L=\lim\limits_{x \rightarrow 0} \frac{\ln \sec (e x)+\ln \sec \left(e^2 x\right)+\cdots+\ln \sec \left(e^{10} x\right)}{e^2\left[1-e^{2 \cos x-2}\right]} $$ ........(1)

Now understanding dominating term

- If $A \rightarrow 1 \Rightarrow \ln A \approx A-1$

- as $x \rightarrow 0 \Rightarrow \sec (e x) \rightarrow 1 \Rightarrow \ln \sec (e x) \approx \sec (e x)-1$

- so generalized $x \rightarrow 0 \Rightarrow \ln \sec \left(e^k x\right) \approx \sec \left(e^k x\right)-1$

- If $A \rightarrow 0 \Rightarrow e^A-1 \approx A$

- so in denominator as $x \rightarrow 0 \Rightarrow 2(\cos x-1)=0$

- so, $e^{2(\cos x-1)}-1 \approx 2(\cos x-1)$

Substituting this dominating term in equation (1)

$$ \begin{aligned} & L=\lim\limits_{x \rightarrow 0} \frac{(\sec (e x)-1)+\left(\sec \left(e^2 x\right)-1\right)+\cdots+\left(\sec \left(e^{10} x\right)-1\right)}{-e^2 \cdot 2(\cos x-1)} \\ = & \lim _{x \rightarrow 0} \frac{\left(\frac{1}{\cos (e x)}-1\right)+\left(\frac{1}{\cos \left(e^2 x\right)}-1\right)+\cdots+\left(\frac{1}{\cos \left(e^{10} x\right)}-1\right)}{2 e^2(1-\cos x)}=\lim _{x \rightarrow 0} \frac{\frac{1-\cos (e x)}{\cos (e x)}+\frac{1-\cos \left(e^2 x\right)}{\cos \left(e^2 x\right)}+\cdots+\frac{1-\cos \left(e^{10} x\right)}{\cos \left(e^{10} x\right)}}{2 e^2(1-\cos x)} \\ = & \lim _{x \rightarrow 0} \frac{1-\cos (e x)}{\cos (e x) \cdot 2 e^2(1-\cos x)}+\lim _{x \rightarrow 0} \frac{1-\cos \left(e^2 x\right)}{\cos \left(e^2 x\right) \cdot 2 e^2(1-\cos x)}+\cdots+\frac{1-\cos \left(e^{10} x\right)}{\cos \left(e^{10} x\right) \cdot 2 e^2(1-\cos x)} ........(2) \end{aligned} $$

Again using dominating term

at $x \rightarrow 0, \cos \left(e^k x\right)=1, k=\{1,2, \ldots, 10\}$

$$ \begin{aligned} L & =\lim _{x \rightarrow 0} \frac{1-\cos (e x)}{2 e^2(1-\cos x)}+\lim _{x \rightarrow 0} \frac{1-\cos \left(e^2 x\right)}{2 e^2(1-\cos x)}+\cdots+\frac{1-\cos \left(e^{10} x\right)}{2 e^2(1-\cos x)} \end{aligned} $$

Understanding dominating term again

If $A \rightarrow 0 \Rightarrow 1-\cos A \approx \frac{A^2}{2}$ So $1-\cos \left(e^k x\right) \approx \frac{\left(e^k x\right)^2}{2}, k \in\{1,2, \ldots, 10\}$

Substitute this value in equation (2) : 

$L=\frac{\lim\limits_{x \rightarrow 0} \frac{(e x)^2}{2}}{2 e^{2}{\cdot \frac{x^2}{2}}}+\frac{\lim\limits_{x \rightarrow 0} \frac{\left(e^2 x\right)^2}{2}}{2 e^{2}{ \cdot \frac{x^2}{2}}}+\cdots+\frac{\lim\limits_{x \rightarrow 0} \frac{\left(e^{10} x\right)^2}{2}}{2 e^{2}{ \cdot \frac{x^2}{2}}}$

$x^2$ and $\frac{1}{2}$ get cancelled so $L$ becomes : 

$L=\frac{e^2}{2 e^2}+\frac{\left(e^2\right)^2}{2 e^2}+\cdots+\frac{\left(e^{10}\right)^2}{2 e^2}$

take $\frac{1}{2 e^2}$ common $L=\frac{1}{2 e^2}\left[e^2+e^4+e^6+\cdots+e^{20}\right]$

$e^2+e^4+\cdots+e^{20}$ is a G.P. whose first term is $e^2$ common ratio is $e^2$ so sum of G.P. is $a \frac{\left(r^n-1\right)}{r-1}$ where $a$ is first term and $r$ is common ratio.

$L=\frac{1}{2 e^2} \times e^2\left[\frac{\left(e^2\right)^{10}-1}{e^2-1}\right] L=\frac{e^{20}-1}{2\left(e^2-1\right)}$

</details>

---

### Q9. (JEE MAIN 2026 · medium)

Let $y=y(x)$ be a differentiable function in the interval $(0, \infty)$ such that $y(1)=2$, and $\lim\limits_{t \rightarrow x}\left(\frac{t^2 y(x)-x^2 y(t)}{x-t}\right)=3$ for each $x > 0$. Then $2 y(2)$ is equal to :

A. 27
B. 18
C. 23
D. 12

**Answer:** C

<details><summary>Solution</summary>

$$ \lim\limits_{t \rightarrow x} \frac{t^2 y(x)-x^2 y(t)}{x-t}=3 $$

Substituting

$$ t \rightarrow x+h \Rightarrow h \rightarrow 0 $$

$\lim\limits_{h \rightarrow 0} \frac{(x+h)^2 y(x)-x^2 y(x+h)}{-h}=3$

$f^{\prime}(x)=\lim\limits_{h \rightarrow 0} \frac{f(x+h)-f(x)}{h}$

$$\Rightarrow $$ $\lim\limits_{h \rightarrow 0} \frac{x^2 y(x)+h^2 y(x)+2 x h y(x)-x^2 y(x+h)}{-h}=3$

$$\Rightarrow $$ $\lim\limits_{h \rightarrow 0} \frac{-x^2[y(x+h)-y(x)]+y(x)\left(h^2+2 x h\right)}{-h}=3$

$$\Rightarrow $$ $\lim\limits_{h \rightarrow 0} \frac{x^2[y(x+h)-y(x)]}{h}-\lim\limits_{h \rightarrow 0} \frac{y(x)(h+2 x) h}{h}=3$

Use

$$ f^{\prime}(x)=\lim\limits_{h \rightarrow 0} \frac{f(x+h)-f(x)}{h} $$

$$ x^2 y^{\prime}(x)-2 x y(x)=3 $$

Equation (1) is differential equation can be written by replacing

$$ y^{\prime}(x)=\frac{d y}{d x} \quad \text { and } \quad y(x)=y $$

$$\Rightarrow $$ $x^2 \frac{d y}{d x}-2 x y=3$

$$\Rightarrow $$ $\frac{d y}{d x}-\frac{2}{x} y=\frac{3}{x^2}$ (Linear differential equation)

Integrating factor

$$ \text { I.F }=e^{\int-\frac{2}{x} d x}=e^{-2 \ln x}=e^{\ln \left(\frac{1}{x^2}\right)}=\frac{1}{x^2} $$

$$\therefore $$ Solution of linear differential equation

$$ y \cdot(\text { I.F })=\int(\text { I.F }) \cdot \frac{3}{x^2} d x $$

$$\Rightarrow $$ $y \cdot \frac{1}{x^2}=\int \frac{1}{x^2} \cdot \frac{3}{x^2} d x=\int \frac{3}{x^4} d x$

$$\Rightarrow $$ $\frac{y}{x^2}=3 \times \frac{x^{-4+1}}{-4+1}=-\frac{1}{x^3}+C$

$$\Rightarrow $$ $$ y=-\frac{1}{x}+C x^2 $$ (General solution)

Apply initial condition

$$ y(1)=2 $$

$$\Rightarrow $$$$ 2=-\frac{1}{1}+C(1) \Rightarrow C=3 $$

So particular solution is : $ y(x)=-\frac{1}{x}+3 x^2$

$$\therefore $$ $y(2)=-\frac{1}{2}+3(2)^2=12-\frac{1}{2}=\frac{23}{2}$

$$\Rightarrow $$ $2 y(2)=23$

</details>

---

### Q10. (JEE MAIN 2026 · hard)

Let $[t]$ denote the greatest integer less than or equal to $t$. If the function

$$ f(x)=\left\{\begin{array}{cl} b^2 \sin \left(\frac{\pi}{2}\left[\frac{\pi}{2}(\cos x+\sin x) \cos x\right]\right), & x0 \\ a & , x=0 \end{array}\right. $$

is continuous at $x=0$, then $a^2+b^2$ is equal to :

A. $\frac{1}{2}$
B. $\frac{5}{8}$
C. $\frac{3}{4}$
D. $\frac{9}{16}$

**Answer:** C

<details><summary>Solution</summary>

It is given that $f(x)$ is continuous at $x=0$

This mean at $x=0$

L.H.L = R.H.L = f(0) = a

Calculating L.H.L using the definition of $f(x)$ for $x$$ \lim\limits_{x \rightarrow 0^{-}} f(x)=\lim\limits_{x \rightarrow 0} b^2 \sin \left(\frac{\pi}{2}\left[\frac{\pi}{2}(\cos x+\sin x) \cos x\right]\right)=a $$

$$\Rightarrow $$ $\lim\limits_{x \rightarrow 0} b^2 \sin \left(\frac{\pi}{2}\left[\frac{\pi}{2}\left(\cos ^2 x+\frac{\sin 2 x}{2}\right)\right]\right)=a$

$\begin{gathered}\cos ^2\left(0^{-}\right)=1^{-} \text {Les than } 1 \\ \sin 2\left(0^{-}\right)=0^{-} \text {Less than } 0 \\ \Rightarrow a=b^2 \sin \left(\frac{\pi}{2}\left[\frac{3.14}{2}\left(1^{-}+0^{-}\right)\right]\right)\end{gathered}$

$$\Rightarrow $$ $a=b^2 \sin \left(\frac{\pi}{2}\left[1.57\left(1^{-}\right)\right]\right)$

$$\Rightarrow $$ $a=b^2 \sin \left(\frac{\pi}{2}\left[1.57^{-}\right]\right),\left[1.57^{-}\right]=1\{[t] \rightarrow$ G.I.F $\}$

$$\Rightarrow $$ $$ a=b^2 \sin \left(\frac{\pi}{2} \times 1\right)=b^2 $$

Calculating R.H.L using the function definition for $x>0$

$$ \lim\limits_{x \rightarrow 0^{+}} f(x)=\lim\limits_{x \rightarrow 0^{+}} \frac{\sin x-\frac{1}{2} \sin 2 x}{x^3}=a $$

$$\Rightarrow $$ $\lim\limits_{x \rightarrow 0^{+}} \frac{\sin x-\frac{1}{2} \times 2 \sin x \cos x}{x^3}=a$

$$\Rightarrow $$ $\lim\limits_{x \rightarrow 0^{+}} \frac{\sin x(1-\cos x)}{x \cdot x^2}=a$

Using limits result $\lim _{x \rightarrow 0} \frac{\sin x}{x}=1$ and $\lim _{x \rightarrow 0} \frac{1-\cos x}{x^2}=\frac{1}{2}$

Putting these result

Using limits result $\lim _{x \rightarrow 0} \frac{\sin x}{x}=1$ and $\lim _{x \rightarrow 0} \frac{1-\cos x}{x^2}=\frac{1}{2}$

Putting these result

$$ a=1 \cdot \frac{1}{2}=\frac{1}{2} $$

So $a^2+b^2=a^2+a\left\{b^2=a\right.$ from $\left.L . H . L\right\}$

$$ =\frac{1}{4}+\frac{1}{2}=\frac{3}{4} $$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Let $\alpha, \beta \in \mathbb{R}$ be such that the function $f(x)= \begin{cases}2 \alpha\left(x^2-2\right)+2 \beta x & , x<1 \\ (\alpha+3) x+(\alpha-\beta) & , x \geq 1\end{cases}$ be differentiable at all $x \in \mathbb{R}$. Then $34(\alpha+\beta)$ is equal to

A. 48
B. 84
C. 36
D. 24

**Answer:** A

<details><summary>Solution</summary>

$$ f(x)= \begin{cases}2 \alpha\left(x^2-2\right)+2 \beta x, & xGiven $f(x)$ is differentiable at all $x \in \mathbb{R}$.

This means $f(x)$ is continuous and differentiable at $x=1$.

- Continuity at $x=1$

$$ \begin{aligned} & \text { L.H.L }=\text { R.H.L }=f(1) \\ & \lim _{x \rightarrow 1^{-}} f(x)=\lim _{x \rightarrow 1^{+}} f(x) \\ & \lim _{x \rightarrow 1^{-}}\left[2 \alpha\left(x^2-2\right)+2 \beta x\right]=\lim _{x \rightarrow 1^{+}}[(\alpha+3) x+(\alpha-\beta)] \\ & 2 \alpha(1-2)+2 \beta(1)=\alpha+3+\alpha-\beta \\ & -2 \alpha+2 \beta=2 \alpha-\beta+3 \\ & 3 \beta-4 \alpha=3-(1) \end{aligned} $$

- Differentiability at $x=1$

$$ \begin{gathered} f^{\prime}(x)= \begin{cases}2 \alpha(2 x)+2 \beta, & x1\end{cases} \\ \text { L.H.D }=\text { R.H.D } \\ f^{\prime}\left(1^{-}\right)=f^{\prime}\left(1^{+}\right) \\ 2 \alpha(2 \cdot 1)+2 \beta=\alpha+3 \\ 3 \alpha+2 \beta=3-(2) \end{gathered} $$

Solving equation (1) and (2)

$$ \begin{gathered} \text { eqn }(1) \times 2-\text { eqn }(2) \times 3 \\ -8 \alpha-9 \alpha=-3 \Longrightarrow \alpha=\frac{3}{17} \end{gathered} $$

Substitute $\alpha=\frac{3}{17}$ in equation (1):

$$ \begin{gathered} 3 \beta-4 \times \frac{3}{17}=3 \\ 3 \beta=3+\frac{12}{17}=\frac{63}{17} \end{gathered} $$

$$ \beta=\frac{21}{17} $$

Value of $34(\alpha+\beta)=34\left(\frac{3}{17}+\frac{21}{17}\right)=6+42=48$

</details>

---

### Q12. (JEE MAIN 2026 · medium)

If the function $f(x)=\frac{e^x\left(e^{\tan x-x}-1\right)+\log _e(\sec x+\tan x)-x}{\tan x-x}$ is continuous at $x=0$, then the value of $f(0)$ is equal to

A. $\frac{2}{3}$
B. $\frac{1}{2}$
C. 2
D. $\frac{3}{2}$

**Answer:** D

<details><summary>Solution</summary>

Given that $f(x)$ is continuous at $x=0$ means $\lim\limits_{x \rightarrow 0} f(x)=f(0)$

$f(0)=\lim\limits_{x \rightarrow 0} \frac{e^x\left(e^{\tan x-x}-1\right)+\log _e(\sec x+\tan x)-x}{\tan x-x}$

$f(0)=\lim\limits_{x \rightarrow 0} \frac{e^x\left(e^{\tan x-x}-1\right)}{\tan x-x}+\lim\limits_{x \rightarrow 0} \frac{\log _e(\sec x+\tan x)-x}{\tan x-x}$

Using standard limit $\frac{e^{f(x)}-1}{f(x)}=1$ if $f(x) \rightarrow 0$

Let $f(x)=\tan x-x$, then $\lim\limits_{x \rightarrow 0} \frac{e^{\tan x-x}-1}{\tan x-x}=1$

Second limit is $\frac{0}{0}$ form use L'Hopital Rule

$$ f(0)=1+\lim\limits_{x \rightarrow 0} \frac{\frac{d}{d x}(\log (\sec x+\tan x)-x)}{\frac{d}{d x}(\tan x-x)} $$

$\begin{aligned} & =1+\lim _{x \rightarrow 0} \frac{\frac{1}{\sec x+\tan x}\left(\sec x \tan x+\sec ^2 x\right)-1}{\sec ^2 x-1} \\ & =1+\lim _{x \rightarrow 0} \frac{\sec x \tan x+\sec ^2 x-\sec x-\tan x}{(\sec x+\tan x)\left(\sec ^2 x-1\right)} \\ & =1+\lim _{x \rightarrow 0} \frac{\tan x(\sec x-1)+\sec x(\sec x-1)}{(\sec x+\tan x)\left(\sec ^2 x-1\right)} \\ & =1+\lim _{x \rightarrow 0} \frac{(\sec x-1)(\sec x+\tan x)}{(\sec x+\tan x)\left(\sec ^2 x-1\right)} \\ & =1+\lim _{x \rightarrow 0} \frac{1}{\sec x+1}\end{aligned}$

$$\Rightarrow $$ $f(0)=1+\frac{1}{2}=\frac{3}{2}$

</details>

---

### Q13. (JEE MAIN 2026 · medium)

If $f(x)=\left\{\begin{array}{cc}\frac{a|x|+x^2-2(\sin |x|)(\cos |x|)}{x} & , x \neq 0 \\ b & , x=0\end{array}\right.$ 

is continuous at $x=0$, then $a+b$ is equal to :

A. 1
B. 2
C. 0
D. 4

**Answer:** B

<details><summary>Solution</summary>

Refunctioning the given function.

$$ \begin{aligned} & f(x)= \begin{cases}\frac{a x+x^2-\sin 2 x}{x} & , x>0 \\ \frac{-a x+x^2+\sin 2 x}{x} & , xFor continuity:

$$ \begin{aligned} & L H L=R H L \Rightarrow a-2=-a+2 \Rightarrow a=2 \\ & b=f(0)=R H L=2-2=0 \\ & a+b=2+0=2  \end{aligned} $$

</details>

---

### Q14. (JEE MAIN 2026 · hard)

Let $f(x)= \begin{cases}\frac{\mathrm{a} x^2+2 \mathrm{a} x+3}{4 x^2+4 x-3} & , x \neq-\frac{3}{2}, \frac{1}{2} \\ \mathrm{~b} & , x=-\frac{3}{2}, \frac{1}{2}\end{cases}$ be continuous at $x=-\frac{3}{2}$. If $f \circ f(x)=\frac{7}{5}$, then $x$ is equal to:

A. 1.4
B. 2
C. 1
D. 0

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} & \lim _{x \rightarrow \frac{-3}{2}} \frac{a x^2+2 a x+3}{4 x^2+4 x-3}=b \\ & a x^2+2 a x+3=0 \quad \text { at } n=\frac{-3}{2} \\ & \Rightarrow \frac{9 a}{4}-3 a+3=0 \\ & \Rightarrow \frac{3 a}{4}=3 \\ & \Rightarrow a=4 \\ & \lim _{x \rightarrow \frac{-3}{2}} \frac{4 x^2+8 a x+3}{4 x^2+4 x-3} \end{aligned} $$

$$ \begin{aligned} & =\lim _{x \rightarrow \frac{-3}{2}} \frac{(2 x+1)(2 x+3)}{(2 x-1)(2 x+3)} \\ & =\frac{-2}{-4}=\frac{1}{2}=b \\ & \therefore f(x)=\frac{2 x+1}{2 x-1} \\ & f(f(x))=\frac{7}{5} \\ & \therefore \quad \frac{2 f(x)+1}{2 f(x)-1}=\frac{7}{5} \\ & \Rightarrow f(x)=3 \\ & \frac{2 x+1}{2 x-1}=3 \\ & \Rightarrow x=1 \end{aligned} $$

</details>

---

### Q15. (JEE MAIN 2026 · medium)

If $\lim\limits_{x \rightarrow 0} \frac{\mathrm{e}^{(\mathrm{a}-1) x}+2 \cos \mathrm{~b} x+(\mathrm{c}-2) \mathrm{e}^{-x}}{x \cos x-\log _{\mathrm{e}}(1+x)}=2$, then $\mathrm{a}^2+\mathrm{b}^2+\mathrm{c}^2$ is equal to :

A. 3
B. 5
C. 9
D. 7

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & \lim _{x \rightarrow 0}\left[1+\frac{(a-1)}{1!} x+\frac{(a-1)^2}{2!} x^2+\ldots \ldots \ldots \infty\right] \\ & \frac{+2\left[1-\frac{(b x)^2}{2!}+\ldots \ldots \infty\right]+(c-2)\left[1-\frac{x^1}{1!}+\frac{x^2}{2!}-\ldots \ldots \infty\right]}{x\left(1-\frac{x^2}{2!}+\ldots \ldots \infty\right)-\left(x-\frac{x^2}{2}+\ldots \ldots \ldots \infty\right)} \\ & \Rightarrow \lim _{x \rightarrow 0} \frac{(c+1)+(a-c+1) x+\left[\frac{(a-1)^2}{2}-b^2+\frac{(c-2)}{2}\right] x^2+\ldots \ldots \ldots \infty}{\left(\frac{x^2}{2}-\frac{x^3}{2}+\ldots \ldots \ldots \ldots \infty\right)}=2 \\ & \begin{array}{l} c+1=0 \Rightarrow c=-1 \\ a-c+1=0 \Rightarrow a+1+1=0 \Rightarrow a=-2 \\ \left.\frac{(a-1)^2}{2}-b^2+\frac{(c-2)}{2}\right) \\ \left(\frac{1}{2}\right) \\ \Rightarrow 9-2 b^2-3=2 \Rightarrow 2 b^2=4 \Rightarrow b^2=2 \\ \therefore a^2+b^2+c^2=4+2+1=7 \end{array} \end{aligned} $$

</details>

---

### Q16. (JEE MAIN 2026 · hard)

Let $[\cdot]$ denote the greatest integer function, and let $f(x)=\min \left\{\sqrt{2} x, x^2\right\}$.

Let $\mathrm{S}=\left\{x \in(-2,2)\right.$ : the function $\mathrm{g}(x)=|x|\left[x^2\right]$ is discontinuous at $\left.x\right\}$.

Then $\sum\limits_{x \in \mathrm{~S}} f(x)$ equals

A. $2-\sqrt{2}$
B. $2 \sqrt{6}-3 \sqrt{2}$
C. $1-\sqrt{2}$
D. $\sqrt{6}-2 \sqrt{2}$

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} &g(x)=|x|\left[x^2\right]\\ &\text { Points of discontinuity of } \mathrm{g}(\mathrm{x}) \text { in (-2,2) are }( \pm 1, \pm \sqrt{2}, \pm \sqrt{3})\\ &\begin{aligned} & \therefore S=\{-1,1,-\sqrt{2}, \sqrt{2} \cdot-\sqrt{3}, \sqrt{3}\} \\ & \because f(x)=\min \left\{\sqrt{2 x}, x^2\right\} \\ & \therefore \sum_{x \in S} f(x)=-\sqrt{2}+1-2+2-\sqrt{6}+\sqrt{6}=1-\sqrt{2} \end{aligned} \end{aligned} $$

</details>

---

### Q17. (JEE MAIN 2026 · medium)

Let $f: \mathbf{R} \rightarrow(0, \infty)$ be a twice differentiable function such that $f(3)=18, f^{\prime}(3)=0$ and $f^{\prime \prime}(3)=4$. 

Then $\lim\limits _{x \rightarrow 1}\left(\log _e\left(\frac{f(2+x)}{f(3)}\right)^{\frac{18}{(x-1)^2}}\right)$ is equal to :

A. 9
B. 18
C. 1
D. 2

**Answer:** D

<details><summary>Solution</summary>

$$ \ln \left(\lim\limits _{x \rightarrow 1}\left(\frac{f(x+2)}{f(3)}\right)^{\frac{18}{(x-1)^2}}\right)\left(1^{\infty}\right) $$

$$In\left( {{e^{\mathop {\lim }\limits_{x \to 1} }}{{18} \over {{{(x - 1)}^2}}}\left( {{{f(x + 2)} \over {f(3)}} - 1} \right)} \right)$$

$$In\left( {{e^{\mathop {\lim }\limits_{x \to 1} }}{{f'(x + 2)} \over {2(X - 1)}}} \right)$$

$$In\left( {{e^{\mathop {\lim }\limits_{x \to 1} }}{{f''(x + 2)} \over 2}} \right)$$

$$\mathop {\lim }\limits_{x \to 1} {{f''(3)} \over 2} = {4 \over 2} = 2$$

</details>

---

### Q18. (JEE MAIN 2026 · medium)

Let $f(x)=\left\{\begin{array}{ll}x^3+8 ; & xThen the number of points, where the function $g \circ f$ is discontinuous, is $\_\_\_\_$ .


**Answer:** 3

<details><summary>Solution</summary>

We need to find the points where the composite function $g \circ f$ is discontinuous.

That means we first find

$$ (g \circ f)(x)=g(f(x)). $$

So we must see, for each value of $x$, which branch of $g$ will be used.

1. Given functions

$$ f(x)= \begin{cases} x^3+8, & xand

$$ g(x)= \begin{cases} (x-8)^{1/3}, & xNow,

$$ (g\circ f)(x)=g(f(x)). $$

The definition of $g$ depends on whether its input is negative or non-negative. So we must check the sign of $f(x)$.

2. Find where $f(x)Case 1: $xThen

$$ f(x)=x^3+8. $$

We check when this is negative:

$$ x^3+8So for $xif $xif $-2\le xCase 2: $x\ge 0$

Then

$$ f(x)=x^2-4. $$

We check when this is negative:

$$ x^2-4But here $x\ge 0$, so this becomes

$$ 0\le xThus for $x\ge 0$:

- if $0\le xif $x\ge 2$, then $f(x)\ge 0$.

3. Write $(g\circ f)(x)$ piecewise

Now use the correct branch of $g$.

(i) When $xHere $f(x)$$ g(y)=(y-8)^{1/3}. $$

Thus

$$ (g\circ f)(x)=\big((x^3+8)-8\big)^{1/3}=(x^3)^{1/3}=x. $$

So for $x$$ (g\circ f)(x)=x. $$

(ii) When $-2\le xHere $f(x)\ge 0$, so use

$$ g(y)=\sqrt{y+4}. $$

Thus

$$ (g\circ f)(x)=\sqrt{(x^3+8)+4}=\sqrt{x^3+12}. $$

So for $-2\le x$$ (g\circ f)(x)=\sqrt{x^3+12}. $$

(iii) When $0\le xHere $f(x)$$ g(y)=(y-8)^{1/3}. $$

Thus

$$ (g\circ f)(x)=\big((x^2-4)-8\big)^{1/3}=(x^2-12)^{1/3}. $$

So for $0\le x$$ (g\circ f)(x)=(x^2-12)^{1/3}. $$

(iv) When $x\ge 2$

Here $f(x)\ge 0$, so use

$$ g(y)=\sqrt{y+4}. $$

Thus

$$ (g\circ f)(x)=\sqrt{(x^2-4)+4}=\sqrt{x^2}=x $$

since $x\ge 2$.

So for $x\ge 2$,

$$ (g\circ f)(x)=x. $$

4. Check continuity at possible boundary points

Each expression is continuous in its own interval. So we only check the joining points:

$$ x=-2,\quad x=0,\quad x=2. $$

At $x=-2$

Left-hand limit:

for $x$$ \lim_{x\to -2^-}(g\circ f)(x)=-2. $$

Right-hand limit:

for $-2\le x$$ \lim_{x\to -2^+}(g\circ f)(x)=\sqrt{(-2)^3+12}=\sqrt{4}=2. $$

Since

$$ -2\ne 2, $$

the function is discontinuous at $x=-2$.

At $x=0$

Left-hand limit:

$$ \lim_{x\to 0^-}(g\circ f)(x)=\sqrt{0^3+12}=\sqrt{12}. $$

Right-hand limit:

$$ \lim_{x\to 0^+}(g\circ f)(x)=(0^2-12)^{1/3}=(-12)^{1/3}. $$

These are not equal, so discontinuous at $x=0$.

At $x=2$

Left-hand limit:

$$ \lim_{x\to 2^-}(g\circ f)(x)=(2^2-12)^{1/3}=(-8)^{1/3}=-2. $$

Right-hand limit:

$$ \lim_{x\to 2^+}(g\circ f)(x)=2. $$

These are not equal, so discontinuous at $x=2$.

5. Conclusion

The function $g\circ f$ is discontinuous at

$$ x=-2,\quad x=0,\quad x=2. $$

Hence, the number of points of discontinuity is

$$ \boxed{3}. $$

</details>

---

### Q19. (JEE MAIN 2026 · medium)

Let $f(x)=\left\{\begin{array}{cc}e^{x-1} & , x<0 \\ x^2-5 x+6 & , x \geq 0\end{array}\right.$ and $g(x)=f(|x|)+|f(x)|$. If the number of points where $g$ is not continuous and is not differentiable are $\alpha$ and $\beta$ respectively, then $\alpha+\beta$ is equal to $\_\_\_\_$


**Answer:** 4

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mozxwiua/744d7216-1f6a-4e6f-a13e-29dcff3e4259/9d217420-4c86-11f1-8557-21d2ff4ed907/file-6y3zli1mozxwiub.png)

First look at $|f(x)|$.

For $x<0$, we have $f(x)=e^{x-1}$, which is always positive, so $|f(x)|=e^{x-1}$. This part is continuous and differentiable for all $x<0$.

For $x\\ge 0$, $f(x)=x^2-5x+6=(x-2)(x-3)$. This becomes $0$ at $x=2$ and $x=3$, and it changes sign between $2$ and $3$. So when we take absolute value, $|f(x)|$ gets a “sharp corner” at $x=2$ and $x=3$, hence it is not differentiable at $x=2,3$.

At $x=0$, check continuity of $|f(x)|$: left value tends to $|e^{-1}|=e^{-1}$, but right value is $|f(0)|=|6|=6$. Since these are not equal, $|f(x)|$ is discontinuous at $x=0$ (and therefore also not differentiable at $x=0$).

Now consider $g(x)=f(|x|)+|f(x)|$.

Here $f(|x|)$ always uses the $x\\ge 0$ definition because $|x|\\ge 0$. So $f(|x|)$ is continuous for all $x$, but it is not differentiable at $x=0$ because of $|x|$.

So, discontinuity in $g$ can only come from $|f(x)|$, which happens at $x=0$ only. Also, $g$ will be non-differentiable where either term is non-differentiable, i.e., at $x=0,2,3$.

$\begin{aligned} & |\mathrm{f}(\mathrm{x})| \text { is discontinuous at } \mathrm{x}=0 \\ & |\mathrm{f}(\mathrm{x})| \text { is non-diff. at } \mathrm{x}=0,2,3 \\ & \mathrm{~g}(\mathrm{x})=\mathrm{f}(|\mathrm{x}|)+|\mathrm{f}(\mathrm{x})| \\ & \mathrm{g}(\mathrm{x}) \text { will be discontinuous at } \mathrm{x}=0 \\ & \mathrm{~g}(\mathrm{x}) \text { will be non diff at } \mathrm{x}=0,2,3 \\ & \alpha=1, \beta=3 \\ & \alpha+\beta=1+3=4\end{aligned}$

</details>

---

### Q20. (JEE MAIN 2026 · medium)

The number of points, at which the function $f(x)=\max \left\{6 x, 2+3 x^2\right\}+|x-1| \cos \left|x^2-\frac{1}{4}\right|, x \in(-\pi, \pi)$, is not differentiable, is

$\_\_\_\_$ .


**Answer:** 3

<details><summary>Solution</summary>

For the part $\max \left\{6 x, 2+3 x^2\right\}$, the function can change its “active” expression only at those points where the two inside expressions become equal.

$2+3 x^2=6 x \Rightarrow 3 x^2-6 x+2=0$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mozy12q9/a9789f93-5cff-4667-8de7-10f35ca3fd63/1bbaf810-4c87-11f1-8557-21d2ff4ed907/file-6y3zli1mozy12qa.png)

$$ \mathrm{x}=\frac{6 \pm \sqrt{12}}{6}=\frac{3 \pm \sqrt{2}}{3} $$

At these two values of $x$, the max function switches between $6x$ and $2+3x^2$. Also, the derivatives of the two expressions are different there (since $\frac{d}{dx}(6x)=6$ and $\frac{d}{dx}(2+3x^2)=6x$), so $\max \left\{6 x, 2+3 x^2\right\}$ is not differentiable at both points.

Now look at the second part $|x-1| \cos \left|x^2-\frac{1}{4}\right|$. The factor $\cos \left|x^2-\frac{1}{4}\right|$ is continuous for all $x$, and at $x=1$ it becomes $\cos \left|1-\frac{1}{4}\right|=\cos \left(\frac{3}{4}\right)\neq 0$.

Because $\cos \left|x^2-\frac{1}{4}\right|$ is nonzero at $x=1$, multiplying it by $|x-1|$ does not remove the “corner” of $|x-1|$. So $|x-1| \cos \left|x^2-\frac{1}{4}\right|$ is not differentiable at $x=1$.

Total number of points where $f(x)$ is nonDifferentiable is 3

</details>

---

### Q21. (JEE MAIN 2026 · medium)

The number of points in the interval $[2, 4]$, at which the function $f(x) = \left[ x^2 - x - \frac{1}{2} \right]$, where $[ \cdot ]$ denotes the greatest integer function, is discontinuous, is ________.


**Answer:** 10

<details><summary>Solution</summary>

For the greatest integer function

$$ f(x)=\left[x^2-x-\frac12\right], $$

the function is discontinuous at those points where

$$ x^2-x-\frac12 $$

takes an integer value.

So, let

$$ x^2-x-\frac12=n, $$

where $n$ is an integer.

We need to find how many such points lie in the interval $[2,4]$.

First, consider

$$ g(x)=x^2-x-\frac12. $$

Now check its values at the endpoints:

At $x=2$,

$$ g(2)=4-2-\frac12=\frac32. $$

At $x=4$,

$$ g(4)=16-4-\frac12=\frac{23}{2}=11.5. $$

Also,

$$ g'(x)=2x-1. $$

For $x\in[2,4]$, we have $2x-1>0$, so $g(x)$ is strictly increasing on $[2,4]$.

Hence, as $x$ goes from $2$ to $4$, $g(x)$ takes every value from $\frac32$ to $\frac{23}{2}$ exactly once.

Now count the integers in the interval

$$ \left[\frac32,\frac{23}{2}\right]=[1.5,11.5]. $$

These integers are

$$ 2,3,4,5,6,7,8,9,10,11. $$

There are $10$ integers.

Since each integer value corresponds to exactly one $x\in[2,4]$, the function $f(x)$ is discontinuous at exactly $10$ points.

Therefore, the required number of points is

$$ \boxed{10}. $$

</details>

---

### Q22. (JEE ADVANCED 2026 · hard)

For a real number $\alpha$, let $[\alpha]$ denote the greatest integer less than or equal to $\alpha$. For a finite set $S$, let $|S|$ denote the number of elements in the set $S$.

Consider the functions $f:(-3,3) \rightarrow(-\infty, \infty)$ and $g:(-3,3) \rightarrow(-\infty, \infty)$ defined by

$$ f(x)=\left[x^3\right] \log _e\left(1+\sin ^2(\pi(x-[x]))\right) $$

and

$$ g(x)=x^3 \sin ^2\left(\pi \log _e(1+x-[x])\right) . $$

Let

$$ A=\{x \in(-3,3): f \text { is discontinuous at } x\} $$

and

$$ B=\{x \in(-3,3): g \text { is discontinuous at } x\} . $$

Then the value of $|A|+2|B|-|A \cap B|$ is $\_\_\_\_$ .


**Answer:** 56

<details><summary>Solution</summary>

We are given:

$$ f(x) = [x^3] \log \left(1 + \sin^2(\pi(x - [x]))\right) $$

and

$$ g(x) = x^3 \sin^2\left(\pi \log_e(1 + x - [x])\right) ,$$

for $x \in (-3,3)$.

**Simplify the expressions**

Since $(x - [x])$ represents the fractional part of $x$, we can replace it by $\{x\}$. Then, because $\sin(\pi(x - [x])) = \sin(\pi x)$, we have

$$ f(x) = [x^3] \log(1 + \sin^2 \pi x). $$

Here, $[x^3]$ is the greatest integer less than or equal to $x^3$, and the fraction part repeats every integer shift in $x$. So $f(x)$ behaves differently in each interval between consecutive integers.

**Determine where $f(x)$ is discontinuous**

The expression $\log(1 + \sin^2 \pi x)$ is always continuous and periodic. The only chance of discontinuity comes from $[x^3]$ because it jumps whenever $x^3$ crosses an integer.

Since $x \in (-3,3)$, $x^3$ takes values from $-27$ to $27$. The integers in this range are from $-26$ to $26$, a total of $53$ integers. Whenever $x^3$ equals one of these integers, $[x^3]$ changes value.

At points where $x^3$ is an integer, $f(x)$ is likely discontinuous, except possibly where $\log(1 + \sin^2 \pi x) = 0$. That happens when $\sin \pi x = 0$, i.e., when $x$ is an integer.

Therefore, $f(x)$ is continuous at $x = -2, -1, 0, 1, 2$ but discontinuous where $x^3$ is an integer and $x$ is not an integer. So, out of 53 points, 5 are continuous, giving:

$$ |A| = 53 - 5 = 48. $$

**Determine where $g(x)$ is discontinuous**

We have

$$ g(x) = x^3 \sin^2\left(\pi \log(1 + \{x\})\right). $$

Here $\{x\} = x - [x]$, which is continuous everywhere except at integers. The function $\log(1 + \{x\})$ is defined for $\{x\} \in [0,1)$, so it is continuous within all open intervals between integers.

At integer values of $x$, $\{x\}$ jumps from $1^-$ to $0$, leading to discontinuities. So $g(x)$ is discontinuous only at integer points within $(-3,3)$, i.e., $x = -2, -1, 0, 1, 2$.

However, checking $x=0$, we find $g(0) = 0$, and the limit from both sides is also $0$, making it continuous at $x=0$. Hence, discontinuities are at $x = \pm 1, \pm 2$.

Thus, $|B| = 4$.

**Intersection of discontinuities**

Since $f(x)$ is continuous at $x = \pm 1, \pm 2$, none of these belong to both $A$ and $B$.

Hence, $|A \cap B| = 0.$

**Final computation**

$$ |A| + 2|B| - |A \cap B| = 48 + 8 - 0 = 56. $$

</details>

---

### Q23. (JEE ADVANCED 2026 · medium)

Consider the function $f:\left(-\frac{\pi}{2},\frac{\pi}{2}\right) \to (-\infty, \infty)$ defined by

$$f(x) = (|x| + |x-1|) \sin x + \left[ x \sin x \right],$$

where $\left[ x \sin x \right]$ is the greatest integer less than or equal to $x \sin x$.

Let $\alpha$ be the total number of points in the interval $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ at which $f$ is **NOT** continuous, and let $\beta$ be the total number of points in the interval $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ at which $f$ is **NOT** differentiable.

Then the value of $\alpha + \beta$ is ____________.


**Answer:** 5

<details><summary>Solution</summary>

Let us write the function as $ f(x) = g(x) + h(x) $, where

 $ g(x) = (|x| + |x - 1|)\sin x $ and $ h(x) = [x \sin x] $.

**Check continuity of $ g(x) $**

The expression $ |x| + |x - 1| $ is made up of absolute value functions. Absolute value functions are always continuous, and sine is also continuous. Therefore, $ g(x) $ is continuous for all $ x $ in $ \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) $.

**Check continuity of $ h(x) = [x \sin x] $**

The greatest integer function $ [x \sin x] $ is discontinuous whenever $ x \sin x $ takes an integer value, because the value jumps at those points. So we must find where $ x \sin x $ equals an integer.

**Case (i):** $ x \sin x = 0 \Rightarrow x = 0 $

At $ x = 0 $, the function $ h(x) = [x \sin x] $ does not actually jump, so it is continuous at $ x = 0 $. Hence, $ f(x) $ is continuous there.

**Case (ii):** $ x \sin x = 1 \Rightarrow x = x_1 $ and because $ x \sin x $ is even, we also have another point $ x = -x_1 $.

Just before $ x_1 $, $ [x \sin x] = 0 $; just after $ x_1 $, $ [x \sin x] = 1 $. So there is a jump at $ x = x_1 $ and at $ x = -x_1 $.

Therefore, $ f(x) $ is **not continuous** at $ x = x_1 $ and $ x = -x_1 $.

Hence, $ \alpha = 2 $.

**Check differentiability**

We already know $ f(x) $ is not continuous at $ x = x_1, -x_1 $, so it cannot be differentiable there either.

We must also test $ x = 0 $ and $ x = 1 $, since $ g(x) $ involves absolute values and these points can cause problems with slope.

At $ x = 0 $:

 $ f'(0^-) = f'(0^+) = 1 $, hence $ f(x) $ is differentiable at $ x = 0 $.

At $ x = 1 $:

 $ f'(1^-) = \cos 1 $ and $ f'(1^+) = \cos 1 + 2\sin 1 $

Since these two are not equal, $ f(x) $ is **not differentiable** at $ x = 1 $.

Therefore, the points of non-differentiability are $ x = x_1, -x_1 $, and $ 1 $.

Hence, $ \beta = 3 $.

**Final Answer:**

$$ \alpha + \beta = 5 $$

</details>

---

### Q24. (JEE ADVANCED 2026 · hard)

Let $\mathbb{R}$ denote the set of all real numbers. Let $f : \mathbb{R} \to \mathbb{R}$ be an arbitrary function and let $g : \mathbb{R} \to \mathbb{R}$ be the function defined by

$$g(x) = x f(x), \quad \text{for all } x \in \mathbb{R}.$$

Then which of the following statements is (are) TRUE?

A. The function $g$ is always continuous at $x = 0$
B. If $f$ is continuous at $x = 0$, then $g$ is differentiable at $x = 0$
C. If $g$ is differentiable at $x = 0$, then $f$ is continuous at $x = 0$
D. If $g$ is differentiable at $x = 0$, then $\lim_\limits{x \to 0} f(x)$ exists

**Answer:** B

<details><summary>Solution</summary>

**(A)**

Let

$$f(x)=\begin{cases} \dfrac{1}{x}\sin\left(\dfrac{1}{x}\right), & x\neq 0\\\\ 0, & x=0 \end{cases}$$

Now,

$$g(x)=x f(x)=\begin{cases} \sin\left(\dfrac{1}{x}\right), & x\neq 0\\\\ 0, & x=0 \end{cases}$$

When $x \neq 0$, the function $g(x)$ is $\sin\left(\dfrac{1}{x}\right)$, which keeps oscillating between $-1$ and $1$ as $x \to 0$. So, $\lim\limits_{x \to 0} g(x)$ does not exist. Therefore, $g(x)$ is **not continuous** at $x=0$.

**(B)**

Assume that $f(x)$ is continuous at $x=0$. This means $f(0^-) = f(0^+) = f(0)$.

Now consider the derivative of $g(x)$ at $x=0$:

$$g'(0)=\lim\limits_{h\to 0}\dfrac{g(h)-g(0)}{h}$$

Since $g(0)=0$, this becomes

$$g'(0)=\lim\limits_{h\to 0}\dfrac{g(h)}{h}=\lim\limits_{h\to 0}\dfrac{h f(h)}{h}$$

$$g'(0)=\lim\limits_{h\to 0} f(h)=f(0)$$

This limit exists and is finite because $f(x)$ is continuous at $x=0$. Hence, $g(x)$ is **differentiable** at $x=0$.

**(C)**

From the above, if $g(x)$ is differentiable at $x=0$, then

$$g'(0)=\lim\limits_{h\to 0} f(h)$$

This shows that the limit of $f(h)$ as $h \to 0$ exists. However, we cannot say anything about the value of $f(0)$. So, even if $g(x)$ is differentiable at $x=0$, we cannot conclude that $f(x)$ is continuous at $x=0$.

**(D)**

This statement is correct and follows from the reasoning in option (C).

</details>

---

### Q25. (JEE MAIN 2025 · hard)

Given below are two statements:

**Statement I:** $ \lim\limits_{x \to 0} \left( \frac{\tan^{-1} x + \log_e \sqrt{\frac{1+x}{1-x}} - 2x}{x^5} \right) = \frac{2}{5} $

**Statement II:** $ \lim\limits_{x \to 1} \left( x^{\frac{2}{1-x}} \right) = \frac{1}{e^2} $

In the light of the above statements, choose the **correct** answer from the options given below:

A. Statement I is false but Statement II is true
B. Both Statement I and Statement II are false
C. Both Statement I and Statement II are true
D. Statement I is true but Statement II is false

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \lim _{x \rightarrow 0} \frac{\tan ^{-1} x+\frac{1}{2}[\ln (1+x)-\ln (1-x)]-2 x}{x^5} \\
& =\lim _{x \rightarrow 0} \frac{\left(x-\frac{x^3}{3}+\frac{x^5}{5} \ldots\right)+\frac{1}{2}\left[x-\frac{x^2}{2}+\frac{x^3}{3} \ldots-\left(-x-\frac{x^2}{2}-\frac{x^3}{3} \ldots\right)\right]-2 x}{x^5} \\
& =\lim _{x \rightarrow 0} \frac{2 x+\frac{2 x^5}{5} \ldots .-2 x}{x^5}=\frac{2}{5} \\
& \lim _{x \rightarrow 1} x^{\frac{2}{(1-x)}}=e^{\lim _{x \rightarrow 1}\left(\frac{2}{1-x}\right)(x-1)}=e^{-2}
\end{aligned}\\
&\Rightarrow \text { Both statements correct }
\end{aligned}$$

</details>

---

### Q26. (JEE MAIN 2025 · medium)

$\lim _\limits{x \rightarrow 0^{+}} \frac{\tan \left(5(x)^{\frac{1}{3}}\right) \log _e\left(1+3 x^2\right)}{\left(\tan ^{-1} 3 \sqrt{x}\right)^2\left(e^{5(x)^{\frac{4}{3}}}-1\right)}$ is equal to

A. $\frac{5}{3}$
B. 1
C. $\frac{1}{3}$
D. $\frac{1}{15}$

**Answer:** C

<details><summary>Solution</summary>

$\lim _{x \rightarrow 0^{+}} \frac{\tan \left(5(x)^{\frac{1}{3}}\right) \ln \left(1+3 x^3\right)}{\left(\tan ^{-1}(3 \sqrt{x})\right)^2\left(e^{5 x^{\frac{4}{3}}}-1\right)}$

$$\mathop {\lim }\limits_{x \to {0^ + }} {{{{\tan \left( {5{{(x)}^{{1 \over 3}}}} \right)} \over {5{{(x)}^{{1 \over 3}}}}}{{\ln (1 + 3{x^2})} \over {3{x^2}}} \times 5{{(x)}^{{1 \over 3}}}(3{x^2})} \over {{{{{\left( {{{\tan }^2}\left( {3\sqrt x } \right)} \right)}^2}} \over {{{\left( {3\sqrt x } \right)}^2}}}{{\left( {{e^{5x{4 \over 3}}} - 1} \right)} \over {5{x^{{1 \over 3}}}}} \times 9x \times 5{x^{{4 \over 3}}}}}$$

$$\mathop {\lim }\limits_{x \to {0^ + }} {{{{\tan \left( {5{{(x)}^{{1 \over 3}}}} \right)} \over {5{{(x)}^{{1 \over 3}}}}}{{\ln (1 + 3{x^3})} \over {3{x^2}}} \times 15{x^{{7 \over 3}}}} \over {{{{{\left( {{{\tan }^2}\left( {3\sqrt x } \right)} \right)}^2}} \over {{{\left( {3\sqrt x } \right)}^2}}}{{\left( {{e^{5(x){4 \over 3}}} - 1} \right)} \over {5{x^{{1 \over 3}}}}} \times 45{x^{{7 \over 3}}}}}$$

$$ = {1 \over 3}$$

</details>

---

### Q27. (JEE MAIN 2025 · medium)

Let $f$ be a differentiable function on $\mathbf{R}$ such that $f(2)=1, f^{\prime}(2)=4$. Let $\lim \limits_{x \rightarrow 0}(f(2+x))^{3 / x}=\mathrm{e}^\alpha$. Then the number of times the curve $y=4 x^3-4 x^2-4(\alpha-7) x-\alpha$ meets $x$-axis is :

A. 3
B. 1
C. 2
D. 0

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \lim _{x \rightarrow 0}(f(2+x))^{3 / x}=\left(1^{\infty} \text { form }\right) \\
& e^{\lim _{x \rightarrow 0 x}^3(f(2+x)-1)}=e^{\lim _{x \rightarrow} 3 f^{\prime}(2+x)} \\
& =e^{3 f^{\prime}(2)} \\
& =e^{12} \\
& \Rightarrow \alpha=12 \\
& y=4 x^3-4 x^2-4(12-7) x-12 \\
& y=4 x^3-4 x^2-20 x-12 \\
& y=4\left(x^3-x^2-5 x-3\right) \\
& =4(x+1)^2(x-3)
\end{aligned}\\
&\text { It meets the } x \text {-axis at two points }
\end{aligned}$$

</details>

---

### Q28. (JEE MAIN 2025 · medium)

Let $f: \mathbb{R} \rightarrow \mathbb{R}$ be a continuous function satisfying $f(0)=1$ and $f(2 x)-f(x)=x$ for all $x \in \mathbb{R}$. If $\lim _\limits{n \rightarrow \infty}\left\{f(x)-f\left(\frac{x}{2^n}\right)\right\}=G(x)$, then $\sum_\limits{r=1}^{10} G\left(r^2\right)$ is equal to

A. 215
B. 420
C. 385
D. 540

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& f(0)=1, f(2 x)-f(x)=x \\
& \text { Replace } x \rightarrow \frac{x}{2} \\
& f(x)-f\left(\frac{x}{2}\right)=\frac{x}{2}\quad\text{..... (1)}
\end{aligned}$$

Again, Replace $x \rightarrow \frac{x}{2}$

$f\left(\frac{x}{2}\right)-f\left(\frac{x}{2^2}\right)=\frac{x}{2^2}\quad\text{...... (2)}$

: $\qquad$ : $\qquad$ :

: $\qquad$ : $\qquad$ :

: $\qquad$ : $\qquad$ :

$$\begin{aligned}
& f\left(\frac{x}{2^{n-1}}\right)-f\left(\frac{x}{2^n}\right)=\frac{x}{2^n} \\
& \text { Adding }(1)+(2)+(3)+\ldots+(\mathrm{n}) \\
& \text { We get } f(x)-f\left(\frac{x}{2^n}\right)=\frac{x}{2}+\frac{x}{2^2}+\ldots .+\frac{x}{2^n} \\
& \lim _{n \rightarrow \infty}\left(f(x)-f\left(\frac{x}{2^n}\right)\right)=\lim _{n \rightarrow \infty}\left(\frac{x}{2}+\frac{x}{2^n}+\ldots+\frac{x}{2^n}\right)
\end{aligned}$$

$$\begin{aligned}
& f(x)-f(0)=\frac{\frac{x}{2}}{\frac{1}{2}} \\
& \Rightarrow G(x)=x \\
& \Rightarrow G\left(r^2\right)=r^2 \\
& \Rightarrow \sum_{r=1}^{10} G\left(r^2\right)=\sum_{r=1}^{10} G\left(r^2\right) \\
& =\frac{(10)(11)(21)}{6}=(55) 7 \\
& \Rightarrow 385
\end{aligned}$$

</details>

---

### Q29. (JEE MAIN 2025 · medium)

If $\lim _\limits{x \rightarrow 1^{+}} \frac{(x-1)(6+\lambda \cos (x-1))+\mu \sin (1-x)}{(x-1)^3}=-1$, where $\lambda, \mu \in \mathbb{R}$, then $\lambda+\mu$ is equal to

A. 20
B. 19
C. 18
D. 17

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\lim _{x \rightarrow 1^{+}} \frac{(x-1)(6+\lambda \cos (x-1))+\mu \sin (1-x)}{(x-1)^3}=-1\\
&\text { Let } x-1=t\\
&\lim _{t \rightarrow 0^{+}} \frac{6 t+\lambda t \cos t-\mu \sin t}{t^3}=-1
\end{aligned}$$

$$\begin{aligned}
& =\lim _{t \rightarrow 0^{+}} \frac{6 t+\lambda t\left(1-\frac{t^2}{2!}+\frac{t^4}{4!}+\cdots\right)-\mu\left(t-\frac{t^3}{3!}+\cdots\right)}{t^3}=-1 \\
& =\lim _{t \rightarrow 0^{+}} \frac{t(6+\lambda-\mu)+t^3\left(-\frac{\lambda}{2}+\frac{\mu}{6}\right)+\cdots}{t^3}=-1
\end{aligned}$$

$$\begin{aligned}
&\begin{aligned}
\therefore\quad & \lambda-\mu+6=0 \quad\text{..... (i)}\\
& \frac{\mu}{6}-\frac{\lambda}{2}=-1 \quad\text{..... (ii)}
\end{aligned}\\
&\text { Solving (i) and (ii) }\\
&\begin{aligned}
& \lambda=6, \mu=12 \\
& \lambda+\mu=18
\end{aligned}
\end{aligned}$$

</details>

---

### Q30. (JEE MAIN 2025 · medium)

Let $\quad f(x)= \begin{cases}(1+a x)^{1 / x} & , x0\end{cases}$ be continuous at $x=0$. Then $e^a b c$ is equal to:

A. 64
B. 48
C. 36
D. 72

**Answer:** B

<details><summary>Solution</summary>

$f(x)= \begin{cases}(1+a x)^{1 / x} & , x0\end{cases}$

$$\begin{aligned}
&\text { Hence, } f(0)=1+6\\
&\mathrm{RHL}=\lim _{x \rightarrow 0^{+}} \frac{(x+4)^{1 / 2}-2}{(x+c)^{1 / 3}-2} \quad\left[\text { For } \frac{0}{0} \text { form, } c=8\right]
\end{aligned}$$

$$\begin{aligned}
& =\lim _{x \rightarrow 0} \frac{2\left(1+\frac{x}{4}\right)^{1 / 2}-2}{\left(1+\frac{x}{8}\right)^{1 / 3}-2} \\
& =\lim _{x \rightarrow 0} \frac{1+\frac{x}{8}-1}{1+\frac{x}{8} \cdot \frac{1}{3}-1}=\frac{\frac{1}{8}}{\frac{1}{8} \cdot \frac{1}{3}}=3 \\
& \therefore 1+b=3 \\
& \Rightarrow b=2
\end{aligned}$$

$$\begin{aligned}
& \mathrm{LHL}=\lim _{x \rightarrow 0}(1+a x)^{1 / x}=\lim _{x \rightarrow 0} e^{\frac{1+a x-1}{x}}=e^a=3 \\
& \therefore \quad e^a \cdot b c=3 \cdot 2.8=48
\end{aligned}$$

</details>

---

### Q31. (JEE MAIN 2025 · medium)

$$If\,\mathop {\lim }\limits_{x \to 0} {{\cos (2x) + a\cos (4x) - b} \over {{x^4}}}is\,finite,\,then\,(a + b)\,is\,equal\,to:$$

A. 0
B. $\frac{3}{4}$
C. -1
D. $\frac{1}{2}$

**Answer:** D

<details><summary>Solution</summary>

To find the value of $a + b$ for which the following limit is finite:

$ \lim\limits_{x \to 0} \frac{\cos(2x) + a \cos(4x) - b}{x^4} $

we start by expanding the cosine functions using their Taylor series:

$ \cos(2x) = 1 - \frac{(2x)^2}{2!} + \frac{(2x)^4}{4!} - \ldots $

$ \cos(4x) = 1 - \frac{(4x)^2}{2!} + \frac{(4x)^4}{4!} - \ldots $

Substitute these expansions into the limit expression:

$ \lim\limits_{x \to 0} \frac{\left(1 - \frac{4x^2}{2!} + \frac{(2x)^4}{4!} - \ldots \right) + a\left(1 - \frac{(4x)^2}{2!} + \frac{(4x)^4}{4!} - \ldots\right) - b}{x^4} $

To ensure that the limit is finite, the linear and quadratic terms must sum to zero. Let's equate the constant terms first:

For the limit to be finite: 

$    1 + a - b = 0    $

Equating the coefficients of $x^2$:

$    -2 - 8a = 0    $

Solving the second equation, we have:

$ 8a = -2 \\ a = \frac{-1}{4} $

Substitute $a$ back into the first equation to find $b$:

$ 1 + \frac{-1}{4} - b = 0 \\ b = 1 - \frac{1}{4} \\ b = \frac{3}{4} $

Thus, the sum of $a$ and $b$ is:

$ a + b = \frac{-1}{4} + \frac{3}{4} = \frac{1}{2} $

Therefore, the correct value of $a + b$ is $\frac{1}{2}$.

</details>

---

### Q32. (JEE MAIN 2025 · medium)

For $\alpha, \beta, \gamma \in \mathbf{R}$, if $\lim _\limits{x \rightarrow 0} \frac{x^2 \sin \alpha x+(\gamma-1) \mathrm{e}^{x^2}}{\sin 2 x-\beta x}=3$, then $\beta+\gamma-\alpha$ is equal to :

A. $-$1
B. 4
C. 6
D. 7

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { At } x \rightarrow 0 \\
& \sin 2 x-\beta x \rightarrow 0 \\
& \Rightarrow \quad \frac{0}{0} \text { form } \\
& \Rightarrow \quad(\gamma-1) e^0+0 \sin (\alpha x) \rightarrow 0 \\
& \Rightarrow \quad(\gamma-1)=0 \\
& \Rightarrow \quad \gamma=1 \\
& \Rightarrow \quad \lim _{x \rightarrow 0} \frac{x^2 \sin (\alpha x)}{(\sin 2 x-\beta x)}=3
\end{aligned}$$

$\Rightarrow \lim _{x \rightarrow 0} \frac{x^2\left[\alpha x-\frac{(\alpha x)^3}{3!}+\frac{(\alpha x)^5}{5!}-\cdots\right]}{\left[(2 x)-\frac{(2 x)^3}{3!}+\frac{(2 x)^5}{5!}\right]-\beta x}$

$\Rightarrow \lim _{x \rightarrow 0} \frac{\alpha x^3-\frac{\alpha^3 x^5}{3!}+\frac{\alpha^5 x^7}{5!}-\cdots}{x(2-\beta)-\frac{8 x^3}{6}+\frac{2^5 \cdot x^5}{5!}-\cdots}=3$

$$\begin{aligned}
\Rightarrow & 2-\beta=0 \text { and } \frac{\alpha}{\frac{-8}{6}}=3 \\
\Rightarrow & \beta=2 \\
& \alpha=3\left(-\frac{8}{6}\right)=-4 \\
\Rightarrow & \gamma=1, \beta=2, \alpha=-4 \\
\Rightarrow & \beta+\gamma-\alpha=7
\end{aligned}$$

</details>

---

### Q33. (JEE MAIN 2025 · medium)

Let the function $f(x)=\left(x^2-1\right)\left|x^2-a x+2\right|+\cos |x|$ be not differentiable at the two points $x=\alpha=2$ and $x=\beta$. Then the distance of the point $(\alpha, \beta)$ from the line $12 x+5 y+10=0$ is equal to :

A. 5
B. 2
C. 4
D. 3

**Answer:** D

<details><summary>Solution</summary>

$\cos |\mathrm{x}|$ is always differentiable

$\therefore$ we have to check only for $\left|\mathrm{x}^2-\mathrm{ax}+2\right|$

$\therefore$ Not differentiable at

$$x^2-a x+2=0$$

One root is given, $\alpha=2$

$$\begin{aligned}
\therefore \quad 4 & -2 a+2=0 \\
& a=3
\end{aligned}$$

$\therefore$ other root $\beta=1$

but for $x=1 f(x)$ is differentiable

(Drop)

</details>

---

### Q34. (JEE MAIN 2025 · medium)

The value of $\lim \limits_{n \rightarrow \infty}\left(\sum\limits_{k=1}^n \frac{k^3+6 k^2+11 k+5}{(k+3)!}\right)$ is :

A. 5/3
B. 2
C. 4/3
D. 7/3

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{n \rightarrow \infty} \sum_{k=1}^n \frac{k^3+6 k^2+11 k+5}{(k+3)!} \\
& =\lim _{n \rightarrow \infty} \sum_{k=1}^n \frac{k^3+6 k^2+11 k+6-1}{(k+3)!} \\
& =\lim _{n \rightarrow \infty} \sum_{k=1}^n \frac{(k+1)(k+2)(k+3)-1}{(k+3)!} \\
& =\lim _{n \rightarrow \infty} \sum_{k=1}^n \frac{(k+1)(k+2)(k+3)}{(k+3)!}-\frac{1}{(k+3)!} \\
& =\lim _{n \rightarrow \infty} \sum_{k=1}^n\left(\frac{1}{k!}-\frac{1}{(k+3)!}\right)
\end{aligned}$$

$$\begin{aligned}
& =\lim _{\mathrm{n} \rightarrow \infty}\left(\frac{1}{1!}+\frac{1}{2!}+\frac{1}{3!}+\frac{1}{4!} \ldots+\frac{1}{\mathrm{n!}}-\frac{1}{4!}-\frac{1}{5!}-\frac{1}{6!} \ldots-\frac{1}{(\mathrm{n}+3)!}\right) \\
& \quad=\frac{1}{1}+\frac{1}{2}+\frac{1}{6}=\frac{10}{6}=\frac{5}{3}
\end{aligned}$$

</details>

---

### Q35. (JEE MAIN 2025 · medium)

Let $[x]$ denote the greatest integer function, and let m and n respectively be the numbers of the points, where the function $f(x)=[x]+|x-2|,-2< x<3$, is not continuous and not differentiable. Then $\mathrm{m}+\mathrm{n}$ is equal to :

A. 6
B. 9
C. 8
D. 7

**Answer:** C

<details><summary>Solution</summary>

$$f(x)=[x]+|x-2| \quad-2$$f(x)=\left\{\begin{array}{cc}
-x, & -2So $f(x)$ is not continuous at 4 points and not differentiable at 4 point

So $\mathrm{m}+\mathrm{n}=4+4=8$

</details>

---

### Q36. (JEE MAIN 2025 · medium)

$\lim _\limits{x \rightarrow 0} \operatorname{cosec} x\left(\sqrt{2 \cos ^2 x+3 \cos x}-\sqrt{\cos ^2 x+\sin x+4}\right)$ is:

A. $\frac{1}{\sqrt{15}}$
B. $\frac{1}{2 \sqrt{5}}$
C. $0$
D. $-\frac{1}{2 \sqrt{5}}$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{x \rightarrow 0} \operatorname{cosec} x\left(\sqrt{2 \cos ^2 x+3 \cos x}-\sqrt{\cos ^2 x+\sin x+4}\right) \\
& \lim _{x \rightarrow 0} \frac{\operatorname{cosec}\left(\cos ^2 x+3 \cos x-\sin x-4\right)}{\left(\sqrt{2 \cos ^2 x+3 \cos x}+\sqrt{\cos ^2 x+\sin x+4}\right)} \\
& \lim _{x \rightarrow 0} \frac{1}{\sin x} \frac{\left(\cos ^2 x+3 \cos x-4\right)-\sin x}{\left(\sqrt{2 \cos ^2 x+3 \cos x}+\sqrt{\cos ^2 x+\sin x+4}\right)} \\
& \lim _{x \rightarrow 0} \frac{\left(\cos ^x+4\right)(\cos x-1)-\sin x}{\sin x\left(\sqrt{2 \cos ^2 x+3 \cos x}+\sqrt{\cos ^2 x+\sin x+4}\right)} \\
& \lim _{x \rightarrow 0} \frac{-2 \sin ^2 \frac{x}{2}(\cos x+4)-2 \sin \frac{x}{2} \cos \frac{x}{2}}{2 \sin \frac{x}{2} \cos \frac{x}{2}\left(\sqrt{2 \cos ^2 x+3 \cos x}+\sqrt{\cos ^2 x+\sin x+4}\right)} \\
& \lim _{x \rightarrow 0} \frac{-\left(\sin ^x \frac{x}{2}(\cos x+4)+\cos \frac{x}{2}\right)}{\cos \frac{x}{2}\left(\sqrt{2 \cos ^2 x+3 \cos x}+\sqrt{\cos ^2 x+\sin x+4}\right)} \\
& -\frac{1}{2 \sqrt{5}}
\end{aligned}$$

</details>

---

### Q37. (JEE MAIN 2025 · medium)

Let $f: \mathbb{R}-\{0\} \rightarrow \mathbb{R}$ be a function such that $f(x)-6 f\left(\frac{1}{x}\right)=\frac{35}{3 x}-\frac{5}{2}$. If the $\lim\limits _{x \rightarrow 0}\left(\frac{1}{\alpha x}+f(x)\right)=\beta ; \alpha, \beta \in \mathbb{R}$, then $\alpha+2 \beta$ is equal to

A. 6
B. 5
C. 3
D. 4

**Answer:** D

<details><summary>Solution</summary>

$F(x)-6 f(1 / x)=\frac{35}{3 x}-\frac{5}{2}\quad\text{..... (1)}$

$$\begin{aligned}
&\begin{aligned}
& \text { Replace } x \rightarrow \frac{1}{x} \\
& F(1 / x)-6(x)=\frac{35 x}{3}-\frac{5}{2}\quad\text{..... (2)}
\end{aligned}\\
&\text { Using (1) & (2) }\\
&\begin{aligned}
& f(x)=-2 x-\frac{1}{3 x}+\frac{1}{2} \\
& B=\lim _{x \rightarrow 0}\left(\frac{1}{\alpha x}+f(x)\right)
\end{aligned}
\end{aligned}$$

$$\begin{aligned}
&= \lim _{x \rightarrow 0}\left(\frac{1}{\alpha x}-2 x-\frac{1}{3 x}+\frac{1}{2}\right) \\
& \alpha=3, \quad B=1 / 2 \\
& \text { So, } \alpha+2 B=3+1=4
\end{aligned}$$

</details>

---

### Q38. (JEE MAIN 2025 · medium)

$\lim \limits_{x \rightarrow \infty} \frac{\left(2 x^2-3 x+5\right)(3 x-1)^{\frac{x}{2}}}{\left(3 x^2+5 x+4\right) \sqrt{(3 x+2)^x}}$ is equal to :

A. $\frac{2 e}{3}$
B. $\frac{2}{3 \sqrt{\mathrm{e}}}$
C. $\frac{2 \mathrm{e}}{\sqrt{3}}$
D. $\frac{2}{\sqrt{3 \mathrm{e}}}$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{x \rightarrow \infty} \frac{\left(2-\frac{3}{x}+\frac{5}{x^2}\right)\left(1-\frac{1}{3 x}\right)^{x / 2}}{\left(3+\frac{5}{x}+\frac{4}{x^2}\right)\left(1+\frac{2}{3 x}\right)^{x / 2}} \\
& =\lim _{x \rightarrow \infty} \frac{2}{3} \cdot \frac{e^{\frac{x}{2}\left(1-\frac{1}{3 x}-1\right)}}{e^{\frac{x}{2}\left(1+\frac{2}{3 x}-1\right)}} \\
& =\frac{2}{3} \cdot \frac{e^{-\frac{1}{6}}}{e^{1 / 3}}=\frac{2}{3} e^{-\frac{1}{2}}
\end{aligned}$$

</details>

---

### Q39. (JEE MAIN 2025 · medium)

If the function

$$
f(x)=\left\{\begin{array}{l}
\frac{2}{x}\left\{\sin \left(k_1+1\right) x+\sin \left(k_2-1\right) x\right\}, \quad x0
\end{array}\right.
$$

is continuous at $x=0$, then $k_1^2+k_2^2$ is equal to :

A. 5
B. 10
C. 20
D. 8

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{x \rightarrow 0^{-}} \frac{2}{\mathrm{x}}\left\{\sin \left(\mathrm{k}_1+1\right) \mathrm{x}+\sin \left(\mathrm{k}_2-1\right) \mathrm{x}\right\}=4 \\
& \Rightarrow 2\left(\mathrm{k}_1+1\right)+2\left(\mathrm{k}_2-1\right)=4 \\
& \Rightarrow \mathrm{k}_1+\mathrm{k}_2=2 \\
& \Rightarrow \lim _{\mathrm{x} \rightarrow 0^{+}} \frac{2}{\mathrm{x}} \ln \left(\frac{2+\mathrm{k}_1 \mathrm{x}}{2+\mathrm{k}_2 \mathrm{x}}\right)=4 \\
& \Rightarrow \lim _{\mathrm{x} \rightarrow 0^{+}} \frac{1}{\mathrm{x}} \ln \left(1+\frac{\left(\mathrm{k}_1-\mathrm{k}_2\right) \mathrm{x}}{2+\mathrm{k}_2 \mathrm{x}}\right)=2 \\
& \Rightarrow \frac{\mathrm{k}_1-\mathrm{k}_2}{2}=2 \\
& \Rightarrow \mathrm{k}_1-\mathrm{k}_2=4 \\
& \therefore \mathrm{k}_1=3, \mathrm{k}_2=-1 \\
& \mathrm{k}_1^2+\mathrm{k}_2^2=9+1=10
\end{aligned}$$

</details>

---

### Q40. (JEE MAIN 2025 · medium)

If $\lim _\limits{x \rightarrow \infty}\left(\left(\frac{\mathrm{e}}{1-\mathrm{e}}\right)\left(\frac{1}{\mathrm{e}}-\frac{x}{1+x}\right)\right)^x=\alpha$, then the value of $\frac{\log _{\mathrm{e}} \alpha}{1+\log _{\mathrm{e}} \alpha}$ equals :

A. $e^{-2}$
B. $\mathrm{e}^2$
C. $e$
D. $e^{-1}$

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} \alpha &= \lim_{x \to \infty} \left[\left(\frac{e}{1-e}\right)\left(\frac{1}{e}-\frac{x}{1+x}\right)\right]^x. \end{aligned} $$

Begin by rewriting the expression inside the limit. Notice that

$$ \frac{x}{1+x} = 1 - \frac{1}{1+x}, $$

so

$$ \frac{1}{e} - \frac{x}{1+x} = \frac{1}{e} - \left(1 - \frac{1}{1+x}\right) = \frac{1}{e} - 1 + \frac{1}{1+x}. $$

Express the constant part as

$$ 1 - \frac{1}{e} = \frac{e-1}{e}, $$

to obtain

$$ \frac{1}{e} - \frac{x}{1+x} = -\frac{e-1}{e} + \frac{1}{1+x}. $$

Multiplying by the prefactor, we have

$$ \left(\frac{e}{1-e}\right)\left(\frac{1}{e} - \frac{x}{1+x}\right) = \frac{e}{1-e}\left[-\frac{e-1}{e} + \frac{1}{1+x}\right]. $$

Split the expression:

$$ \frac{e}{1-e}\cdot\left(-\frac{e-1}{e}\right) + \frac{e}{1-e}\cdot\frac{1}{1+x} = -\frac{e-1}{1-e} + \frac{e}{(1-e)(1+x)}. $$

Since

$$ 1-e = -(e-1), $$

it follows that

$$ -\frac{e-1}{1-e} = -\frac{e-1}{-(e-1)} = 1. $$

Hence, the expression simplifies to

$$ 1 + \frac{e}{(1-e)(1+x)}. $$

Again, replacing $1-e$ by $-(e-1)$,

$$ 1 + \frac{e}{-(e-1)(1+x)} = 1 - \frac{e}{(e-1)(1+x)}. $$

Thus, the limit becomes

$$ \alpha = \lim_{x \to \infty} \left(1 - \frac{e}{(e-1)(1+x)}\right)^x. $$

For large $x$, note that

$$ 1+x \sim x, $$

so we approximate

$$ \alpha = \lim_{x \to \infty} \left(1 - \frac{e}{(e-1)x}\right)^x. $$

Recall the limit

$$ \lim_{x \to \infty} \left(1 - \frac{a}{x}\right)^x = e^{-a}, $$

with

$$ a = \frac{e}{e-1}. $$

Therefore,

$$ \alpha = e^{-\frac{e}{e-1}}. $$

Taking the natural logarithm,

$$ \ln \alpha = -\frac{e}{e-1}. $$

Now, compute

$$ \frac{\ln \alpha}{1 + \ln \alpha} = \frac{-\frac{e}{e-1}}{1 - \frac{e}{e-1}}. $$

Express the denominator with a common denominator:

$$ 1 - \frac{e}{e-1} = \frac{e-1}{e-1} - \frac{e}{e-1} = -\frac{1}{e-1}. $$

Thus,

$$ \frac{-\frac{e}{e-1}}{-\frac{1}{e-1}} = \frac{e}{1} = e. $$

The final result is

$$ \frac{\ln\alpha}{1+\ln\alpha} = e. $$

</details>

---

### Q41. (JEE MAIN 2025 · hard)

If $\sum_\limits{r=1}^n T_r=\frac{(2 n-1)(2 n+1)(2 n+3)(2 n+5)}{64}$, then $\lim _\limits{n \rightarrow \infty} \sum_\limits{r=1}^n\left(\frac{1}{T_r}\right)$ is equal to :

A. $\frac{2}{3}$
B. $\frac{1}{3}$
C. 1
D. 0

**Answer:** A

<details><summary>Solution</summary>

$\begin{aligned} & T_n=S_n-S_{n-1} \\\\ & \Rightarrow T_n=\frac{1}{8}(2 \mathrm{n}-1)(2 \mathrm{n}+1)(2 \mathrm{n}+3) \\\\ & \Rightarrow \frac{1}{T_{\mathrm{n}}}=\frac{8}{(2 \mathrm{n}-1)(2 \mathrm{n}+1)(2 \mathrm{n}+3)} \\\\ & \lim _{\mathrm{n} \rightarrow \infty} \sum_{\mathrm{r}=1}^{\mathrm{n}} \frac{1}{T_{\mathrm{r}}}=\lim _{\mathrm{n} \rightarrow \infty} 8 \sum_{\mathrm{r}=1}^{\mathrm{n}} \frac{1}{(2 \mathrm{n}-1)(2 \mathrm{n}+1)(2 \mathrm{n}+3)} \\\\ & =\lim _{\mathrm{n} \rightarrow \infty} \frac{8}{4} \sum\left(\frac{1}{(2 \mathrm{n}-1)(2 \mathrm{n}+1)}-\frac{1}{(2 \mathrm{n}+1)(2 \mathrm{n}+3)}\right) \\\\ & =\lim _{\mathrm{n} \rightarrow \infty} 2\left[\left(\frac{1}{1.3}-\frac{1}{3.5}\right)+\left(\frac{1}{3.5}-\frac{1}{5.7}\right)+\ldots\right] \\\\ & =\frac{2}{3}\end{aligned}$

</details>

---

### Q42. (JEE MAIN 2025 · hard)

If the function $f(x)=\frac{\tan (\tan x)-\sin (\sin x)}{\tan x-\sin x}$ is continuous at $x=0$, then $f(0)$ is equal to ____________.


**Answer:** 2

<details><summary>Solution</summary>

$\lim _\limits{x \rightarrow 0} \frac{\frac{\tan (\tan x)-\tan x}{\tan ^3 x} \frac{\tan ^3 x}{x^3}+\frac{\tan x-\sin x}{x^3}+\frac{\sin x-\sin (\sin x)}{\sin ^3 x} \frac{\sin ^3 x}{x^3}}{\frac{\tan x-\sin x}{x^3}}$

$=\frac{\frac{1}{3}+\frac{1}{2}+\frac{1}{6}}{\frac{1}{2}}=2$

</details>

---

### Q43. (JEE MAIN 2025 · medium)

For $\mathrm{t}>-1$, let $\alpha_{\mathrm{t}}$ and $\beta_{\mathrm{t}}$ be the roots of the equation

$$ \left((\mathrm{t}+2)^{1 / 7}-1\right) x^2+\left((\mathrm{t}+2)^{1 / 6}-1\right) x+\left((\mathrm{t}+2)^{1 / 21}-1\right)=0 \text {. If } \lim \limits_{\mathrm{t} \rightarrow-1^{+}} \alpha_{\mathrm{t}}=\mathrm{a} \text { and } \lim \limits_{\mathrm{t} \rightarrow-1^{+}} \beta_{\mathrm{t}}=\mathrm{b} \text {, } $$

then $72(a+b)^2$ is equal to ___________.


**Answer:** 98

<details><summary>Solution</summary>

$$\begin{aligned}
&a+b=\lim _{t \rightarrow-1^{+}}(\alpha+\beta)=\lim _{t \rightarrow-1^{+}}-\frac{(t+2)^{\frac{1}{6}}-1}{(t+2)^{\frac{1}{7}}-1}\\
&\begin{aligned}
& \text { let } t+2=y \\
& a+b=\lim _{y \rightarrow 1^{+}} \frac{y^{1 / 6}-1}{y^{1 / 7}-1}=\frac{7}{6} \\
& 72(a+b)^2=72 \frac{49}{36}=98
\end{aligned}
\end{aligned}$$

</details>

---

### Q44. (JEE MAIN 2025 · hard)

The number of points of discontinuity of the function $f(x)=\left[\frac{x^2}{2}\right]-[\sqrt{x}], x \in[0,4]$, where $[\cdot]$ denotes the greatest integer function, is ________.


**Answer:** 8

<details><summary>Solution</summary>

To determine the points of discontinuity of the function $ f(x) = \left[\frac{x^2}{2}\right] - [\sqrt{x}] $, where $[\cdot]$ denotes the greatest integer function, we need to identify possible values of $ x $ where discontinuities might occur within the interval $[0,4]$.

Discontinuity Analysis

**For the term $\left[\frac{x^2}{2}\right]$:**  

The probable values of $ x $ that could cause discontinuities are the roots or specific values where the integer part changes between consecutive integers. The transitions happen when: 

$    \begin{aligned}    & = 1, 2, 3, 4, 5, 6, 7, 8 \\    & \implies x = \sqrt{2}, 2, \sqrt{6}, 2\sqrt{2}, \sqrt{10}, 2\sqrt{3}, \sqrt{14}, 4    \end{aligned}    $

**For the term $[\sqrt{x}]$:**  

The values of $ x $ where $[\sqrt{x}]$ changes are straightforward. They occur at:

$    x = 1, 2    $

Discontinuity Check

By evaluating $ f(x) $ at all these potential points, we find the function is indeed discontinuous at:

$ x = 1, \sqrt{2}, 2, \sqrt{6}, 2\sqrt{2}, \sqrt{10}, 2\sqrt{3}, \sqrt{14} $

Thus, the function $ f(x) $ has 8 discontinuities on the interval $[0,4]$.

</details>

---

### Q45. (JEE MAIN 2025 · medium)

Let $m$ and $n$ be the number of points at which the function $f(x)=\max \left\{x, x^3, x^5, \ldots x^{21}\right\}, x \in \mathbb{R}$, is not differentiable and not continuous, respectively. Then $m+n$ is equal to _________.


**Answer:** 3

<details><summary>Solution</summary>

$$\begin{aligned}
&\text { for } x \geq 1, x^{21} \geq x^{19} \geq \ldots \geq x \text {. }\\
&f(x)=\left\{\begin{array}{lr}
x & x<-1 \\
x^{21} & -1 \leq x \leq 0 \\
x & 0< x<1 \\
x^{21} & x \geq 1
\end{array}\right.
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9u1llxf/8c7379b3-0833-420d-9217-593f0f49a3e2/1f8d5040-2051-11f0-be7b-f5fd66d532bf/file-jaoe38c1m9u1llxg.png)

$$\begin{aligned}
&\text { Clearly, } f(x) \text { is continuous everywhere. }\\
&\begin{aligned}
& \Rightarrow \alpha=0 \\
& f^{\prime}(x)=\left\{\begin{array}{cl}
1 & ; x<-1 \\
21 x^{20} & ;-1 \leq x \leq 0 \\
1 & ; 0< x<1 \\
21 \cdot x^{20} & ; x \geq 1
\end{array}\right. \\
& \Rightarrow \beta=3 \\
& \Rightarrow \alpha+\beta=3
\end{aligned}
\end{aligned}$$

</details>

---

### Q46. (JEE MAIN 2025 · medium)

$$If\,\,\mathop {\lim }\limits_{x \to 0} \left(\frac{\tan x}{x}\right)^{\frac{1}{x^2}}=p \text {, then } 96 \log _{\mathrm{e}} p \text { is equal to____________ }$$


**Answer:** 32

<details><summary>Solution</summary>

To solve the given limit problem, we start by analyzing the expression:

$ \lim\limits_{x \rightarrow 0}\left(\frac{\tan x}{x}\right)^{\frac{1}{x^2}} = p $

This limit exhibits the indeterminate form $1^{\infty}$. To handle this form, we use the transformation:

$ p = e^{\lim_{x \to 0} \left( \frac{\tan x}{x} - 1 \right) \frac{1}{x^2}} $

Expanding $\tan x$ using its Taylor series near $x = 0$, we have:

$ \tan x = x + \frac{x^3}{3} + \frac{2}{15}x^5 + \ldots $

Substituting this expansion into the limit, we get:

$ \frac{\tan x - x}{x^3} = \frac{\left(x + \frac{x^3}{3} + \frac{2}{15}x^5 + \ldots - x\right)}{x^3} = \frac{\frac{x^3}{3} + \frac{2}{15}x^5 + \ldots}{x^3} $

This simplifies to:

$ \frac{x^3}{3x^3} = \frac{1}{3} $

Thus, the limit becomes:

$ p = e^{\frac{1}{3}} $

Therefore, the expression for $\log_e p$ is:

$ \log_e p = \frac{1}{3} $

Finally, computing $96 \log_e p$:

$ 96 \log_e p = 96 \cdot \frac{1}{3} = 32 $

</details>

---

### Q47. (JEE MAIN 2025 · hard)

Let [t] be the greatest integer less than or equal to t. Then the least value of p ∈ N for which

$ \lim\limits_{x \to 0^+} \left( x (\left[ \frac{1}{x} \right] + \left[ \frac{2}{x} \right] + \ldots + \left[ \frac{p}{x} \right] \right) - x^2 \left( \left[ \frac{1}{x^2} \right] + \left[ \frac{2^2}{x^2} \right] + \ldots + \left[ \frac{9^2}{x^2} \right] \right) \geq 1 $ is equal to _______.


**Answer:** 24

<details><summary>Solution</summary>

To find the least natural number $ p $ for which the following inequality holds:

$ \lim \limits_{x \rightarrow 0^{+}}\left(x\left(\left[\frac{1}{x}\right]+\left[\frac{2}{x}\right]+\ldots+\left[\frac{p}{x}\right]\right)-x^2\left(\left[\frac{1}{x^2}\right]+\left[\frac{2^2}{x^2}\right]+\ldots+\left[\frac{9^2}{x^2}\right]\right)\right) \geq 1 $

we simplify the expression inside the limit. 

As $ x \to 0^+ $, $ \left[\frac{n}{x}\right] $ approximates to $ \frac{n}{x} $. Thus, the problem becomes finding:

$ \left(1 + 2 + \ldots + p\right) - \left(1^2 + 2^2 + \ldots + 9^2\right) \geq 1 $

The sum of the first $ p $ natural numbers is given by:

$ \frac{p(p+1)}{2} $

And the sum of the squares of the first 9 natural numbers is:

$ 1^2 + 2^2 + \ldots + 9^2 = \frac{9 \cdot 10 \cdot 19}{6} $

Thus, the inequality becomes:

$ \frac{p(p+1)}{2} - \frac{9 \cdot 10 \cdot 19}{6} \geq 1 $

Solving this, we rewrite:

$ p(p+1) \geq 572 $

The least natural number $ p $ satisfying this condition is $ 24 $.

</details>

---

### Q48. (JEE MAIN 2025 · hard)

Let $f(x)=\lim \limits_{n \rightarrow \infty} \sum\limits_{r=0}^n\left(\frac{\tan \left(x / 2^{r+1}\right)+\tan ^3\left(x / 2^{r+1}\right)}{1-\tan ^2\left(x / 2^{r+1}\right)}\right)$ Then $\lim\limits_{x \rightarrow 0} \frac{e^x-e^{f(x)}}{(x-f(x))}$ is equal to ___________.


**Answer:** 1

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\lim _{n \rightarrow \infty} \sum_{r=0}^n\left(\tan \frac{x}{2^r}-\tan \frac{x}{2^{r+1}}\right)=\tan x \\
& \lim _{x \rightarrow 0}\left(\frac{e^x-e^{\tan x}}{x-\tan x}\right)=\lim _{x \rightarrow 0} e^{\tan x} \frac{\left(e^{x-\tan x}-1\right)}{(x-\tan x)} \\
& =1
\end{aligned}$$

</details>

---

### Q49. (JEE MAIN 2025 · medium)

Let $\mathrm{f}(x)=\left\{\begin{array}{lc}3 x, & x2\end{array}\right.$ 

where [.] denotes greatest integer function. If $\alpha$ and $\beta$ are the number of points, where $f$ is not continuous and is not differentiable, respectively, then $\alpha+\beta$ equals _______ .


**Answer:** 5

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\left\{\begin{array}{ccc}
3 x & ; & x<0 \\
\min \{1+x, x\} & ; & 0 \leq x<1 \\
\min \{2+x, x+2\} & ; & 1 \leq x<2 \\
5 & ; & x>2
\end{array}\right. \\
& f(x)=\left\{\begin{array}{ccl}
3 \mathrm{x} & ; & x<0 \\
\mathrm{x} & ; & 0 \leq x<1 \\
\mathrm{x}+2 & ; & 1 \leq x<2 \\
5 & ; & x>2
\end{array}\right.
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m77q8ics/97279290-3bdb-44b6-8387-12f1c44ddc29/01ce82c0-ec73-11ef-a7f5-ed1df7ab36a3/file-jaoe38c1m77q8ict.png)

Not continuous at $\mathrm{x} \in\{1,2\} \Rightarrow \alpha=2$

Not diff. at $\mathrm{x} \in\{0,1,2\} \Rightarrow \beta=3$

$$\alpha+\beta=5$$

</details>

---

### Q50. (JEE MAIN 2025 · medium)

Let the function,

$$f(x)= \begin{cases}-3 \mathrm{ax}^2-2, & xbe differentiable for all $x \in \mathbf{R}$, where $\mathrm{a}>1, \mathrm{~b} \in \mathbf{R}$. If the area of the region enclosed by $y=f(x)$ and the line $y=-20$ is $\alpha+\beta \sqrt{3}, \alpha, \beta \in Z$, then the value of $\alpha+\beta$ is ___________ .


**Answer:** 34

<details><summary>Solution</summary>

$\mathrm{f}(\mathrm{x})$ is continuous and differentiable

$$ \begin{array}{ll} \text { at } x=1 ; & \text { LHL }=\text { RHL, LHD }=\text { RHD } \\ & -3 a-2=a^2+b,-6 a=b \\ & a=2,1 ; b=-12 \end{array} $$

$f(x)=\left\{\begin{array}{cc}-6 x^2-2, & x<1 \\ 4-12 x, & x \geq 1\end{array}\right.$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7bv0v0l/2fd78c2e-7cb1-4b2c-931d-08a772ae7f49/dd5b8350-eeb8-11ef-baef-2dd92b974f3e/file-jaoe38c1m7bv0v0m.png)

$\begin{aligned} & \left.\text { Area }=\int_{-\sqrt{3}}^1\left(-6 x^2-2+20\right) d x+\int_1^2(4-12 x+20) d x\right] \\\\ & =16+12 \sqrt{3}+6=22+12 \sqrt{3} \\\\ & \therefore \quad \alpha+\beta=34\end{aligned}$

</details>

---

### Q51. (JEE ADVANCED 2025 · hard)

Let **α** and **β** be the real numbers such that

$ \lim\limits_{x \to 0} \frac{1}{x^3} \left( \frac{\alpha}{2} \int\limits_0^x \frac{1}{1-t^2} \, dt + \beta x \cos x \right) = 2. $

Then the value of **α + β** is ___________.


**Answer:** 2.35TO2.45

---

### Q52. (JEE ADVANCED 2025 · hard)

Let $x_0$ be the real number such that $e^{x_0} + x_0 = 0$. For a given real number $\alpha$, define

 $$g(x) = \frac{3x e^x + 3x - \alpha e^x - \alpha x}{3(e^x + 1)}$$

 for all real numbers $x$.

 Then which one of the following statements is TRUE?

A. For $\alpha = 2$, $\displaystyle \lim_{x \to x_0} \left| \frac{g(x) + e^{x_0}}{x - x_0} \right| = 0$
B. For $\alpha = 2$, $\displaystyle \lim_{x \to x_0} \left| \frac{g(x) + e^{x_0}}{x - x_0} \right| = 1$
C. For $\alpha = 3$, $\displaystyle \lim_{x \to x_0} \left| \frac{g(x) + e^{x_0}}{x - x_0} \right| = 0$
D. For $\alpha = 3$, $\displaystyle \lim_{x \to x_0} \left| \frac{g(x) + e^{x_0}}{x - x_0} \right| = \frac{2}{3}$

**Answer:** C

<details><summary>Solution</summary>

$$ \mathrm{e}^{\mathrm{x}_0}+\mathrm{x}_0=0 $$

$$ \begin{aligned} & g(x)=\frac{3 x e^x+3 x-\alpha e^x-\alpha x}{3\left(e^x+1\right)} \\ & g(x)=x-\frac{\alpha\left(e^x+x\right)}{3\left(e^x+1\right)}, g(x)+e^{x_0}=x+e^{x_0}-\frac{\alpha}{3}\left(\frac{e^x+x}{e^x+1}\right) \end{aligned} $$

$$ g(x)+e^{x_0}=\left(x-x_0\right)-\frac{\alpha}{3}\left(\frac{e^x+x}{e^x+1}\right) $$

$\Rightarrow$ As very clear $\mathrm{g}\left(\mathrm{x}_0\right)+\mathrm{x}_0 \Rightarrow 0$

$$ \lim \limits_{x \rightarrow x_0}\left|\frac{g(x)+e^{x_0}}{x-x_0}\right| \frac{0 \uparrow}{0 \uparrow}=\lim \limits_{x \rightarrow x_0}\left|\frac{g^{\prime}(x)}{1}\right|=\left|g^{\prime}\left(x_0\right)\right| $$

$$ \mathrm{g}^{\prime}(\mathrm{x})=1-\frac{\alpha}{3}\left(\frac{\left(\mathrm{e}^{\mathrm{x}}+1\right)\left(\mathrm{e}^{\mathrm{x}}+1\right)-\left(\mathrm{e}^{\mathrm{x}}+\mathrm{x}\right) \mathrm{e}^{\mathrm{x}}}{\left(\mathrm{e}^{\mathrm{x}}+1\right)^2}\right) $$

$$ \mathrm{g}^{\prime}\left(\mathrm{x}_0\right)=1-\frac{\alpha}{3}\left(\frac{\left(\mathrm{e}^{\mathrm{x}_0}+1\right)^2}{\left(\mathrm{e}^{\mathrm{x}_0}+1\right)^2}\right)=1-\frac{\alpha}{3} $$

$$ \Rightarrow \lim \limits_{x \rightarrow x_0}\left|\frac{g(x)+e^{x_0}}{x-x_0}\right|=\left|g^{\prime}\left(x_0\right)\right|=\left|1-\frac{\alpha}{3}\right| $$

</details>

---

### Q53. (JEE ADVANCED 2025 · medium)

Let $\mathbb{R}$ denote the set of all real numbers. Define the function $f : \mathbb{R} \to \mathbb{R}$ by

$f(x)=\left\{\begin{array}{cc}2-2 x^2-x^2 \sin \frac{1}{x} & \text { if } x \neq 0, \\ 2 & \text { if } x=0 .\end{array}\right.$

Then which one of the following statements is TRUE?

A. The function $f$ is **NOT** differentiable at $x = 0$
B. There is a positive real number $\delta$, such that $f$ is a decreasing function on the interval $(0, \delta)$
C. For any positive real number $\delta$, the function $f$ is **NOT** an increasing function on the interval $(-\delta, 0)$
D. $x = 0$ is a point of local minima of $f$

**Answer:** C

<details><summary>Solution</summary>

The function $ f : \mathbb{R} \to \mathbb{R} $ is defined by:

$ f(x) =  \begin{cases}  2 - 2x^2 - x^2 \sin \frac{1}{x}, & \text{if } x \neq 0, \\ 2, & \text{if } x = 0. \end{cases} $

**Explanation:**

(A) To determine differentiability at $ x = 0 $, consider the right-hand derivative (RHD):

$ \lim\limits_{h \rightarrow 0} \frac{(2 - 2h^2 - h^2 \sin \frac{1}{h}) - 2}{h} = 0 $

Similarly, for the left-hand derivative (LHD) at $ x = 0 $, we also find it equals 0. Therefore, $ f $ is differentiable at $ x = 0 $.

(B) For $ x \in (0, \delta) $, the derivative of $ f $ is:

$ f^{\prime}(x) = -\left(4x + 2x \sin \frac{1}{x}\right) + \cos \frac{1}{x} $

Thus:

$ f^{\prime}(x) = -\left(2x\left(4 - \sin \frac{1}{x}\right)\right) + \cos \frac{1}{x} $

Since $\cos \frac{1}{x}$ oscillates, we cannot assert that $ f(x) $ is strictly decreasing on $ (0, \delta) $.

(C) For $ x \in (-\delta, 0) $ and any $ \delta > 0 $, $ f(x) $ is not increasing since $\cos \frac{1}{x}$ oscillates between -1 and 1.

(D) Evaluating at $ x = 0 $:

$ f(0) = 2 $

For small $ h $:

$ f(0 + h) Therefore, $ x = 0 $ is a local maximum, not a local minimum.

</details>

---

### Q54. (JEE ADVANCED 2025 · hard)

Let $\mathbb{R}$ denote the set of all real numbers. For a real number $x$, let [ x ] denote the greatest integer less than or equal to $x$. Let $n$ denote a natural number.

Match each entry in List-I to the correct entry in List-II and choose the correct option.

  

    List–I

    List–II

  

  

    (P) The minimum value of $n$ for which the function

$$
f(x)=\left[\frac{10 x^3-45 x^2+60 x+35}{n}\right]
$$

is continuous on the interval $[1,2]$, is

    (1) 8

  

  

    (Q) The minimum value of $n$ for which $g(x)=\left(2 n^2-13 n-15\right)\left(x^3+3 x\right)$, $x \in \mathbb{R}$, is an increasing function on $\mathbb{R}$, is

    (2) 9

  

  

    (R) The smallest natural number $n$ which is greater than 5 , such that $x=3$ is a point of local minima of

$$
h(x)=\left(x^2-9\right)^n\left(x^2+2 x+3\right)
$$
 is

    (3) 5

  

  

    (S) Number of $x_0 \in \mathbb{R}$ such that

$$
l(x)=\sum\limits_{k=0}^4\left(\sin |x-k|+\cos \left|x-k+\frac{1}{2}\right|\right)
$$

$x \in \mathbb{R}$, is NOT differentiable at $x_0$, is

    (4) 6

  

  

    

    (5) 10

A. (P) &rarr; (1)   (Q) &rarr; (3)   (R) &rarr; (2)   (S) &rarr; (5)
B. (P) &rarr; (2)   (Q) &rarr; (1)   (R) &rarr; (4)   (S) &rarr; (3)
C. (P) &rarr; (5)   (Q) &rarr; (1)   (R) &rarr; (4)   (S) &rarr; (3)
D. (P) &rarr; (2)   (Q) &rarr; (3)   (R) &rarr; (1)   (S) &rarr; (5)

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} & \text { (P) Let } g(x)=10 x^3-45 x^2+60 x+35 \\\\ & g^{\prime}(x)=30\left(x^2-3 x+2\right)=30(x-1)(x-2)\end{aligned}$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mbdk4k02/fe558ae5-3030-447c-aa48-1553d93d6b71/ae7ab220-3ed8-11f0-a83c-090ddc267f1c/file-jaoe38c1mbdk4k03.png)

$\Rightarrow g(x)$ is decreasing in $[1,2]$

Now, $f(1)=\left[\frac{g(1)}{n}\right]=\left[\frac{60}{n}\right], f(2)=\left[\frac{55}{n}\right]$

For $f(x)$ to be continuous in $[1,2]$ its integral value should remain same in whole interval for $n=9, f(1)=6, f(2)=6$

$(P) \rightarrow(2)$

(Q)

$$ \begin{aligned} & g^{\prime}(x)=\left(2 n^2-13 n-15\right)\left(3 x^2+3\right) \\ & =(2 n-15)(n+1)\left(3 x^2+3\right)>0 \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mbdkb5if/89b8c443-302a-47e2-8f33-f5957c05badd/65f33b70-3ed9-11f0-a83c-090ddc267f1c/file-jaoe38c1mbdkb5ig.png)

for $g(x)$ to be increasing $\min n=8$

$\Rightarrow Q \rightarrow 1$ matching

(R) $h(x)=\left(x^2-9\right)^n\left(x^2+2 x+3\right)$

$h(3)=0$ for $n>5$

at $n=6 \Rightarrow n(3+\delta)>h(3)$

$$ n(3-\delta)>n(3) $$

$\Rightarrow h(x)$ has local minima at $x=3$ for $n=6$

$R \rightarrow 4$ matching

(S) $\quad I(x)=\sin |x|+\cos \left|x+\frac{1}{2}\right|+\sin |x-1|+\cos \left|x-\frac{1}{2}\right|$ $+\ldots \ldots+\sin |x-4|+\cos \left|x-\frac{7}{2}\right|$ 

as $\sin |x-a|$ is non differentiable at $x=a$ 

but $\cos |x-a|$ remains differentiable at $x=a$ 

$\Rightarrow$ given $I(x)$ is non-differentiable at

$\begin{aligned} & x_0=0,1,2,3,4(5 \text { points }) \\\\ & (S) \rightarrow(3) \text { matching } \\\\ & (P) \rightarrow(2)(Q) \rightarrow(1)(R) \rightarrow(4)(S) \rightarrow(3)\end{aligned}$

</details>

---

### Q55. (JEE MAIN 2024 · medium)

$$\lim _\limits{x \rightarrow 0} \frac{e-(1+2 x)^{\frac{1}{2 x}}}{x}$$ is equal to

A. $$\frac{-2}{e}$$
B. $$e-e^2$$
C. 0
D. $$e$$

**Answer:** D

<details><summary>Solution</summary>

$$\lim _\limits{x \rightarrow 0} \frac{e-(1+2 x)^{\frac{1}{2 x}}}{x}$$

Using expansion

$$\begin{aligned}
& =\lim _\limits{x \rightarrow 0} \frac{e-e\left[1-\frac{2 x}{2}+\frac{11 \times 4 x^2}{24}+\ldots\right]}{x} \\
& =\lim _\limits{x \rightarrow 0}\left(e-\frac{11 x}{6} e+\ldots\right)=e
\end{aligned}$$

</details>

---

### Q56. (JEE MAIN 2024 · medium)

For $$\mathrm{a}, \mathrm{b}>0$$, let $$f(x)= \begin{cases}\frac{\tan ((\mathrm{a}+1) x)+\mathrm{b} \tan x}{x}, & x 0\end{cases}$$
be a continuous function at $$x=0$$. Then $$\frac{\mathrm{b}}{\mathrm{a}}$$ is equal to :

A. 4
B. 5
C. 8
D. 6

**Answer:** D

<details><summary>Solution</summary>

$$f(x)=\left\{\begin{array}{cc}
\frac{\tan ((a+1) x)+b \tan x}{x}, & x0
\end{array}\right.$$

$$f(x)$$ is continuous at $$x=0$$

$$\begin{aligned}
& \Rightarrow \lim _{x \rightarrow 0^{-}} f(x)=f(0)=\lim _{x \rightarrow 0^{+}} f(x) \\
& \lim _{x \rightarrow 0^{-}} f(x)=3 \\
& \Rightarrow \lim _{x \rightarrow 0^{-}} \frac{\tan ((a+1) x)+b+a x}{x}=3 \\
& \Rightarrow a+1+b=3 \\
& \Rightarrow a+b=2 \quad \text{..... (1)}
\end{aligned}$$

also, $$\lim _\limits{x \rightarrow 0^{+}} \frac{\sqrt{a x+b^2 x^2}-\sqrt{a x}}{b \sqrt{a} x \sqrt{x}}=3$$

$$\begin{aligned}
& =\lim _{x \rightarrow 0^{+}} \frac{\sqrt{a h+b^2 h^2}-\sqrt{a h}}{b \sqrt{a} \times h \sqrt{h}}=3 \\
& =\lim _{h \rightarrow 0} \frac{\sqrt{a+b^2 h^2}-\sqrt{a}}{b \sqrt{a} h} \times \frac{\sqrt{a+b^2 h}+\sqrt{a}}{\sqrt{a+b^2 h}+\sqrt{a}}=3 \\
& =\lim _{h \rightarrow 0} \frac{a+b^2 h-a}{b \sqrt{a} h\left(\sqrt{a+b^2 h}+\sqrt{a}\right)}=3 \\
& \Rightarrow \frac{b^2}{b \sqrt{a}(2 \sqrt{a})}=3 \\
& \Rightarrow \frac{b}{2 a}=3 \\
& \Rightarrow \frac{b}{a}=6 \quad \text{..... (2)}
\end{aligned}$$

</details>

---

### Q57. (JEE MAIN 2024 · medium)

$$\lim _\limits{n \rightarrow \infty} \frac{\left(1^2-1\right)(n-1)+\left(2^2-2\right)(n-2)+\cdots+\left((n-1)^2-(n-1)\right) \cdot 1}{\left(1^3+2^3+\cdots \cdots+n^3\right)-\left(1^2+2^2+\cdots \cdots+n^2\right)}$$ is equal to :

A. $$\frac{2}{3}$$
B. $$\frac{1}{2}$$
C. $$\frac{3}{4}$$
D. $$\frac{1}{3}$$

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } {{({1^2} - 1)(n - 1) + ({2^2} - 2)(n - 2) + ... + \left( {{{(n - 1)}^2} - (n - 1)} \right) \times 1} \over {({1^3} + {2^3} + ... + {n^3}) - ({1^2} + {2^2} + ... + {n^2})}}$$

$$\begin{aligned}
& \text { Numerator }=\sum_{r=1}^{n-1}\left((r-1)^2-(r-1)\right)(n-r) \\
& =\sum_{r=1}^{n-1}(r-1)-(r-2)(n-r) \\
& =\sum_{r=1}^{n-1}-r^3+(n+3) r^2-(2+3 n) r+2 n
\end{aligned}$$

We will take term with the greatest power of $$n$$

$$=\frac{-1}{4} n^4+\frac{1}{3} n^4=\frac{1}{12} n^4$$

$$\begin{aligned}
& \text { Denominator }=\sum_{r=1}^n r^3-\sum_{r=1}^n r^2 \\
& =\left(\frac{n(n+1)}{2}\right)^2-\left(\frac{n(n+1)(2 n+1)}{6}\right)
\end{aligned}$$

Greatest power of $$n$$ is $$\frac{n^4}{4}$$

$$\lim _\limits{n \rightarrow \infty} \frac{\frac{1}{12} n^4}{\frac{n^4}{4}}=\frac{1}{3}$$

</details>

---

### Q58. (JEE MAIN 2024 · medium)

Let ,$$f:[-1,2] \rightarrow \mathbf{R}$$ be given by $$f(x)=2 x^2+x+\left[x^2\right]-[x]$$, where $$[t]$$ denotes the greatest integer less than or equal to $$t$$. The number of points, where $$f$$ is not continuous, is :

A. 5
B. 6
C. 4
D. 3

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=2 x^2+x+\left[x^2\right]-[x]=2 x^2+\left[x^2\right]+\{x\} \\
& f(-1)=2+1+0=3 \\
& f\left(-1^{+}\right)=2+0+0=2 \\
& f\left(0^{-}\right)=0+1=1 \\
& f\left(0^{+}\right)=0+0+0=0 \\
& f\left(1^{+}\right)=2+1+0=3
\end{aligned}$$

$$\begin{aligned}
& f\left(1^{-}\right)=2+0+1=3 \\
& f\left(2^{-}\right)=8+3+1=12 \\
& f\left(2^{+}\right)=8+4+0=12
\end{aligned}$$

$$\therefore$$ discontinuous at $$x=0, \sqrt{2}, \sqrt{3},-1$$

</details>

---

### Q59. (JEE MAIN 2024 · medium)

If the function $$f(x)=\frac{\sin 3 x+\alpha \sin x-\beta \cos 3 x}{x^3}, x \in \mathbf{R}$$, is continuous at $$x=0$$, then $$f(0)$$ is equal to :

A. 4
B. $$-$$2
C. $$-$$4
D. 2

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _\limits{x \rightarrow 0} f(x)=f(0) \quad \text { (continuous at } x=0) \\
& \lim _{x \rightarrow 0} \frac{\sin 3 x+\alpha \sin x-\beta \cos 3 x}{x^3}
\end{aligned}$$

For limit to exist $$\beta=0$$

$$\begin{aligned}
& \Rightarrow \lim _{x \rightarrow 0} \frac{\sin 3 x+\alpha \sin x}{x^3} \\
& \Rightarrow \lim _{x \rightarrow 0} \frac{(3+\alpha) \sin x-4 \sin ^3 x}{x^3}
\end{aligned}$$

For limit to exist $$\alpha+3=0 \Rightarrow \alpha=-3$$

$$\Rightarrow \lim _\limits{x \rightarrow 0} \frac{-4 \sin ^3 x}{x^3}=-4=f(0)$$

</details>

---

### Q60. (JEE MAIN 2024 · hard)

If the function

$$f(x)= \begin{cases}\frac{72^x-9^x-8^x+1}{\sqrt{2}-\sqrt{1+\cos x}}, & x \neq 0 \\ a \log _e 2 \log _e 3 & , x=0\end{cases}$$

is continuous at $$x=0$$, then the value of $$a^2$$ is equal to

A. 968
B. 1250
C. 1152
D. 746

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \left\{ \matrix{
  {{{{72}^x} - {9^x} - {8^x} + 1} \over {\sqrt 2  - \sqrt {1 + \cos x} }},\,x \ne 0 \hfill \cr 
  a{\log _e}2{\log _e}3\,\,\,\,\,\,,\,\,x = 0 \hfill \cr}  \right.$$

$$\because f(x)$$ is continuous at $$x=0$$

$$\begin{aligned}
& \Rightarrow \lim _{x \rightarrow 0} \frac{72^x-9^x-8^x+1}{\sqrt{2}-\sqrt{1+\cos x}} \\
& \lim _{x \rightarrow 0} \frac{\left(9^x-1\right)\left(8^x-1\right)(\sqrt{2}+\sqrt{1+\cos x})}{\frac{(1-\cos x)}{x^2} \times x^2} \\
& =(\ln 9 \cdot \ln 8)(2 \sqrt{2}) \times 2 \\
& =4 \sqrt{2} \times 2 \times 3 \ln 2 \cdot \ln 3 \\
& 24 \sqrt{2} \cdot \ln 2 \cdot \ln 3 \\
& \Rightarrow \quad a=24 \sqrt{2} \\
& \quad a^2=1152
\end{aligned}$$

</details>

---

### Q61. (JEE MAIN 2024 · medium)

Let $$f: \mathbf{R} \rightarrow \mathbf{R}$$ be a function given by

$$f(x)= \begin{cases}\frac{1-\cos 2 x}{x^2}, & x 0\end{cases}$$

where $$\alpha, \beta \in \mathbf{R}$$. If $$f$$ is continuous at $$x=0$$, then $$\alpha^2+\beta^2$$ is equal to :

A. 48
B. 6
C. 3
D. 12

**Answer:** D

<details><summary>Solution</summary>

$$f(x)=\left\{\begin{array}{cl}
\frac{1-\cos 2 x}{x^2}, & x0
\end{array}\right.$$

$$f(x)$$ is continuous at $$x=0$$

$$\Rightarrow f(0)=\lim _\limits{x \rightarrow 0^{-}} f(x)=\lim _\limits{x \rightarrow 0^{+}} f(x)$$

$$\begin{aligned}
&\begin{aligned}
& \lim _{x \rightarrow 0^{-}} f(x)=\alpha \\
& \lim _{x \rightarrow 0^{-}}\left(\frac{1-\cos 2 x}{x^2}\right)=\alpha \\
& \Rightarrow \lim _{x \rightarrow 0^{-}} \frac{2 \sin ^2 h}{x^2}=\alpha \\
& \Rightarrow \lim _{h \rightarrow 0} \frac{2 \sin ^2}{h^2} h=\alpha \\
& \Rightarrow \alpha=2 \\
&
\end{aligned}\\
&\begin{aligned}
& \text { Also, } \lim _{x \rightarrow 0^{+}} f(x)=f(0) \\
& \Rightarrow \quad \lim _{x \rightarrow 0^{+}} \frac{\beta \sqrt{1-\cos x}}{x}=2
\end{aligned}
\end{aligned}$$

$$\Rightarrow \lim _\limits{h \rightarrow 0} \frac{\beta \sqrt{\frac{1-\cos h}{h^2}} h^2}{h}=2$$

$$\begin{aligned}
& \Rightarrow \quad \frac{\beta}{\sqrt{2}}=2 \\
& \Rightarrow \quad \beta=2 \sqrt{2} \\
& \Rightarrow \quad \alpha^2+\beta^2=4+8 \\
& \quad=12
\end{aligned}$$

$$\therefore$$ Option (1) is correct

</details>

---

### Q62. (JEE MAIN 2024 · medium)

Let $f(x)=\left|2 x^2+5\right| x|-3|, x \in \mathbf{R}$. If $\mathrm{m}$ and $\mathrm{n}$ denote the number of points where $f$ is not continuous and not differentiable respectively, then $\mathrm{m}+\mathrm{n}$ is equal to :

A. 5
B. 3
C. 2
D. 0

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} & f(x)=\left|2 x^2+5\right| x|-3| \\\\ & \text { Graph of } y=\left|2 x^2+5 x-3\right|\end{aligned}$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsq9xozp/ba71121b-98fa-43fb-8b6d-a25522270b09/e89ef840-cdae-11ee-8e42-2f10126c4c2c/file-6y3zli1lsq9xozq.png)

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsqa8zwn/f12f5f83-13c0-4aa6-8f79-7a22074474aa/22f45480-cdb0-11ee-8e42-2f10126c4c2c/file-6y3zli1lsqa8zwo.png)

Now $f(x)$ is continuous $\forall x \in R$ 

but non- differentiable at $x=\frac{-1}{2}, \frac{1}{2}, 0$

$$
\begin{aligned}
\therefore m & =0 \\\\
n & =3 \\\\
m+n & =3
\end{aligned}
$$

</details>

---

### Q63. (JEE MAIN 2024 · medium)

Let $f(x)=\left\{\begin{array}{l}x-1, x \text { is even, } \\ 2 x, \quad x \text { is odd, }\end{array} x \in \mathbf{N}\right.$.

 If for some $\mathrm{a} \in \mathbf{N}, f(f(f(\mathrm{a})))=21$, then $\lim\limits_{x \rightarrow \mathrm{a}^{-}}\left\{\frac{|x|^3}{\mathrm{a}}-\left[\frac{x}{\mathrm{a}}\right]\right\}$, where $[t]$ denotes the greatest integer less than or equal to $t$, is equal to :

A. 169
B. 121
C. 225
D. 144

**Answer:** D

<details><summary>Solution</summary>

$f(x)=\left\{\begin{array}{l}x-1, x \text { is even, } \\ 2 x, \quad x \text { is odd, }\end{array} x \in \mathbf{N}\right.$

Let $a$ is odd

$$
\begin{aligned}
& \Rightarrow f(a)=2 a \\\\
& \Rightarrow f(f(a))=2 a-1 \\\\
& \Rightarrow f(f(f(a)))=2(2 a-1)
\end{aligned}
$$

$2(2 a-1)=21$ Not possible for any $a \in N$

Let $a$ is even

$$
\begin{aligned}
& \Rightarrow f(a)=a-1 \\\\
& \Rightarrow f(f(a))=2(a-1) \\\\
& \Rightarrow f(f(f(a)))=2(a-1)-1=2 a-3 \\\\
& 2 a-3=21 \quad \Rightarrow a=12
\end{aligned}
$$

Now

$$
\begin{aligned}
& \lim _{x \rightarrow 12^{-}}\left(\frac{|x|^3}{2}-\left[\frac{x}{12}\right]\right) \\\\
& =\lim _{x \rightarrow 12^{-}} \frac{|x|^3}{12}-\lim _{x \rightarrow 12^{-}}\left[\frac{x}{12}\right] \\\\
& =144-0=144 .
\end{aligned}
$$

</details>

---

### Q64. (JEE MAIN 2024 · medium)

Let $f: \mathbf{R} \rightarrow \mathbf{R}$ be defined as :

$$
f(x)= \begin{cases}\frac{a-b \cos 2 x}{x^2} ; & x1\end{cases}
$$

If $f$ is continuous everywhere in $\mathbf{R}$ and $m$ is the number of points where $f$ is NOT differential then $\mathrm{m}+\mathrm{a}+\mathrm{b}+\mathrm{c}$ equals :

A. 1
B. 4
C. 3
D. 2

**Answer:** D

<details><summary>Solution</summary>

At $\mathrm{x}=1, \mathrm{f}(\mathrm{x})$ is continuous therefore, 

$\mathrm{f}\left(1^{-}\right)=\mathrm{f}(1)=\mathrm{f}\left(1^{+}\right)$

$$
f(1)=3+c
$$ .........(1)

$$
\begin{aligned}
& \mathrm{f}\left(1^{+}\right)=\lim _{h \rightarrow 0} 2(1+\mathrm{h})+1 \\\\
& \mathrm{f}\left(1^{+}\right)=\lim _{h \rightarrow 0} 3+2 \mathrm{~h}=3 .........(2)
\end{aligned}
$$

from (1) and (2)

$$
\mathrm{c}=0
$$

at $\mathrm{x}=0, \mathrm{f}(\mathrm{x})$ is continuous therefore,

$$
\begin{aligned}
& \mathrm{f}\left(0^{-}\right)=\mathrm{f}(0)=\mathrm{f}\left(0^{+}\right) ........(3) \\\\
& \mathrm{f}(0)=\mathrm{f}\left(0^{+}\right)=2 ...........(4)
\end{aligned}
$$

$\mathrm{f}\left(0^{-}\right)$has to be equal to 2

$\lim\limits_{h \rightarrow 0} \frac{a-b \cos (2 h)}{h^2}$

= $\lim\limits_{h \rightarrow 0} \frac{a-b\left\{1-\frac{4 h^2}{2 !}+\frac{16 h^4}{4 !}+\ldots\right\}}{h^2}$

= $\lim\limits_{h \rightarrow 0} \frac{a-b+b\left\{2 h^2-\frac{2}{3} h^4 \ldots\right\}}{h^2}$

for limit to exist $a-b=0$ and limit is $2 b$ from (3), (4) and (5)

$$
\mathrm{a}=\mathrm{b}=1
$$

checking differentiability at $\mathrm{x}=0$

$$
\begin{aligned}
& \text { LHD : } \lim _{h \rightarrow 0} \frac{\frac{1-\cos 2 h}{h^2}-2}{-h} \\\\
& \lim _{h \rightarrow 0} \frac{1-\left(1-\frac{4 h^2}{2 !}+\frac{16 h^4}{4 !} \ldots\right)-2 h^2}{-h^3}=0 \\\\
& \text { RHD : } \lim _{h \rightarrow 0} \frac{(0+h)^2+2-2}{h}=0
\end{aligned}
$$

Function is differentiable at every point in its domain

$$
\therefore \mathrm{m}=0
$$

m + a + b + c = 0 + 1 + 1 + 0 = 2

</details>

---

### Q65. (JEE MAIN 2024 · medium)

Consider the function $$f:(0, \infty) \rightarrow \mathbb{R}$$ defined by $$f(x)=e^{-\left|\log _e x\right|}$$. If $$m$$ and $$n$$ be respectively the number of points at which $$f$$ is not continuous and $$f$$ is not differentiable, then $$m+n$$ is

A. 0
B. 1
C. 2
D. 3

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& f:(0, \infty) \rightarrow R \\
& f(x)=e^{-\left|\log _e x\right|}
\end{aligned}$$

$$\mathrm{f}(\mathrm{x})=\frac{1}{\mathrm{e}^{|\ln \mathrm{x}|}}=\left\{\begin{array}{l}
\frac{1}{\mathrm{e}^{-\ln \mathrm{x}}} ; 0<\mathrm{x}<1 \\
\frac{1}{\mathrm{e}^{\ln \mathrm{x}}} ; \mathrm{x} \geq 1
\end{array}\right.$$

$$\left\{\begin{array}{l}
\frac{1}{\frac{1}{x}}=x ; 0< x<1 \\
\frac{1}{x}, x \geq 1
\end{array}\right.$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsjwnla3/94c1149f-a7b9-41cc-b180-4bf0cc496ba7/451674b0-ca2e-11ee-8854-3b5a6c9e9092/file-6y3zli1lsjwnla4.png)

$$\mathrm{m}=0$$ (No point at which function is not continuous)

$$\mathrm{n}=1$$ (Not differentiable)

$$\therefore \mathrm{m}+\mathrm{n}=1$$

</details>

---

### Q66. (JEE MAIN 2024 · medium)

$$\lim _\limits{x \rightarrow 0} \frac{e^{2|\sin x|}-2|\sin x|-1}{x^2}$$

A. is equal to 1
B. does not exist
C. is equal to $$-1$$
D. is equal to 2

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{x \rightarrow 0} \frac{e^{2|\sin x|}-2|\sin x|-1}{x^2} \\
& \lim _{x \rightarrow 0} \frac{e^{2|\sin x|}-2|\sin x|-1}{|\sin x|^2} \times \frac{\sin ^2 x}{x^2}
\end{aligned}$$

Let $$|\sin \mathrm{x}|=\mathrm{t}$$

$$\begin{aligned}
& \lim _{t \rightarrow 0} \frac{e^{2 t}-2 t-1}{t^2} \times \lim _{x \rightarrow 0} \frac{\sin ^2 x}{x^2} \\
& =\lim _{t \rightarrow 0} \frac{2 e^{2 t}-2}{2 t} \times 1=2 \times 1=2
\end{aligned}
$$

</details>

---

### Q67. (JEE MAIN 2024 · medium)

Let $$g(x)$$ be a linear function and $$f(x)=\left\{\begin{array}{cl}g(x) & , x \leq 0 \\ \left(\frac{1+x}{2+x}\right)^{\frac{1}{x}} & , x>0\end{array}\right.$$, is continuous at $$x=0$$. If $$f^{\prime}(1)=f(-1)$$, then the value $$g(3)$$ is

A. $$\log _e\left(\frac{4}{9}\right)-1$$
B. $$\frac{1}{3} \log _e\left(\frac{4}{9 e^{1 / 3}}\right)$$
C. $$\log _e\left(\frac{4}{9 e^{1 / 3}}\right)$$
D. $$\frac{1}{3} \log _e\left(\frac{4}{9}\right)+1$$

**Answer:** C

<details><summary>Solution</summary>

Let $$g(x)=a x+b$$

Now function $$\mathrm{f}(\mathrm{x})$$ in continuous at $$\mathrm{x}=0$$

$$\begin{aligned}
& \therefore \lim _\limits{\mathrm{x} \rightarrow 0^{+}} \mathrm{f}(\mathrm{x})=\mathrm{f}(0) \\
& \Rightarrow \lim _\limits{\mathrm{x} \rightarrow 0}\left(\frac{1+\mathrm{x}}{2+\mathrm{x}}\right)^{\frac{1}{\mathrm{x}}}=\mathrm{b} \\
& \Rightarrow 0=\mathrm{b} \\
& \therefore \mathrm{g}(\mathrm{x})=\mathrm{ax}
\end{aligned}$$

Now, for $$\mathrm{x}>0$$

$$\begin{aligned}
& \mathrm{f}^{\prime}(\mathrm{x})=\frac{1}{\mathrm{x}} \cdot\left(\frac{1+\mathrm{x}}{2+\mathrm{x}}\right)^{\frac{1}{\mathrm{x}}-1} \cdot \frac{1}{(2+\mathrm{x})^2} \\
& +\left(\frac{1+\mathrm{x}}{2+\mathrm{x}}\right)^{\frac{1}{\mathrm{x}}} \cdot \ln \left(\frac{1+\mathrm{x}}{2+\mathrm{x}}\right) \cdot\left(-\frac{1}{\mathrm{x}^2}\right) \\
& \therefore \mathrm{f}^{\prime}(1)=\frac{1}{9}-\frac{2}{3} \cdot \ln \left(\frac{2}{3}\right) \\
& \text { And } \mathrm{f}(-1)=\mathrm{g}(-1)=-\mathrm{a} \\
& \therefore \mathrm{a}=\frac{2}{3} \ln \left(\frac{2}{3}\right)-\frac{1}{9} \\
& \therefore \mathrm{g}(3)=2 \ln \left(\frac{2}{3}\right)-\frac{1}{3} \\
& =\ln \left(\frac{4}{9 \cdot \mathrm{e}^{1 / 3}}\right)
\end{aligned}$$

</details>

---

### Q68. (JEE MAIN 2024 · medium)

Consider the function $$f:(0,2) \rightarrow \mathbf{R}$$ defined by $$f(x)=\frac{x}{2}+\frac{2}{x}$$ and the function $$g(x)$$ defined by

$$g(x)=\left\{\begin{array}{ll}
\min \lfloor f(t)\}, & 0<\mathrm{t} \leq x \text { and } 0 < x \leq 1 \\
\frac{3}{2}+x, & 1 < x < 2
\end{array} .\right. \text { Then, }$$

A. $$g$$ is continuous but not differentiable at $$x=1$$
B. $$g$$ is continuous and differentiable for all $$x \in(0,2)$$
C. $$g$$ is not continuous for all $$x \in(0,2)$$
D. $$g$$ is neither continuous nor differentiable at $$x=1$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& f:(0,2) \rightarrow R ; f(x)=\frac{x}{2}+\frac{2}{x} \\
& f^{\prime}(x)=\frac{1}{2}-\frac{2}{x^2}
\end{aligned}$$

$$\therefore \mathrm{f}(\mathrm{x})$$ is decreasing in domain.

![](https://app-content.cdn.examgoal.net/image/1lt1qvsrr/82daf6e5-d235-46d9-8017-461f6f164b34/ce430770-d3fd-11ee-acd6-03dea0d2c848/file-1lt1qvsrs.png)

$$g(x)= \begin{cases}\frac{x}{2}+\frac{2}{x} & 0 < x \leq 1 \\ \frac{3}{2}+x & 1 < x < 2\end{cases}$$

![](https://app-content.cdn.examgoal.net/image/1lt1qwxt1/0909b125-954a-4e40-9ed4-1383ae43484b/edf5f550-d3fd-11ee-acd6-03dea0d2c848/file-1lt1qwxt2.png)

</details>

---

### Q69. (JEE MAIN 2024 · medium)

$$\text { If } \lim _\limits{x \rightarrow 0} \frac{3+\alpha \sin x+\beta \cos x+\log _e(1-x)}{3 \tan ^2 x}=\frac{1}{3} \text {, then } 2 \alpha-\beta \text { is equal to : }$$

A. 2
B. 1
C. 5
D. 7

**Answer:** C

<details><summary>Solution</summary>

$$\lim _\limits{x \rightarrow 0} \frac{3+\alpha \sin x+\beta \cos x+\log _e(1-x)}{3 \tan ^2 x}=\frac{1}{3}$$

$$\Rightarrow \lim _\limits{x \rightarrow 0} \frac{3+\alpha\left[x-\frac{x^3}{3 !}+\ldots .\right]+\beta\left[1-\frac{x^2}{2 !}+\frac{x^4}{4 !} \ldots .\right]+\left(-x-\frac{x^2}{2}-\frac{x^3}{3} \ldots\right)}{3 \tan ^2 x}=\frac{1}{3}$$

$$\Rightarrow \lim _\limits{x \rightarrow 0} \frac{(3+\beta)+(\alpha-1) x+\left(-\frac{1}{2}-\frac{\beta}{2}\right) x^2+\ldots .}{3 x^2} \times \frac{x^2}{\tan ^2 x}=\frac{1}{3}$$

$$\begin{aligned}
& \Rightarrow \beta+3=0, \alpha-1=0 \text { and } \frac{-\frac{1}{2}-\frac{\beta}{2}}{3}=\frac{1}{3} \\
& \Rightarrow \beta=-3, \alpha=1 \\
& \Rightarrow 2 \alpha-\beta=2+3=5
\end{aligned}$$

</details>

---

### Q70. (JEE MAIN 2024 · medium)

Consider the function.

$$
f(x)=\left\{\begin{array}{cc}
\frac{\mathrm{a}\left(7 x-12-x^2\right)}{\mathrm{b}\left|x^2-7 x+12\right|} & , x3 \\\\
\mathrm{~b} & , x=3,
\end{array}\right.
$$

where $[x]$ denotes the greatest integer less than or equal to $x$. If $\mathrm{S}$ denotes the set of all ordered pairs (a, b) such that $f(x)$ is continuous at $x=3$, then the number of elements in $\mathrm{S}$ is :

A. Infinitely many
B. 4
C. 2
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$f\left(3^{-}\right)=\frac{a}{b} \frac{\left(7 x-12-x^2\right)}{\left|x^2-7 x+12\right|} \quad$$ (for $$f(x)$$ to be cont.)

$$\Rightarrow \mathrm{f}\left(3^{-}\right)=\frac{-\mathrm{a}}{\mathrm{b}} \frac{(\mathrm{x}-3)(\mathrm{x}-4)}{(\mathrm{x}-3)(\mathrm{x}-4)} ; \mathrm{x}Hence $$f\left(3^{-}\right)=\frac{-a}{b}$$

Then $$f\left(3^{+}\right)=2^{\lim _\limits{x \rightarrow 3^{+}}\left(\frac{\sin (x-3)}{x-3}\right)}=2$$ and $$f(3)=b$$.

Hence $$\mathrm{f}(3)=\mathrm{f}\left(3^{+}\right)=\mathrm{f}\left(3^{-}\right)$$

$$\begin{aligned}
& \Rightarrow \mathrm{b}=2=-\frac{\mathrm{a}}{\mathrm{b}} \\
& \mathrm{b}=2, \mathrm{a}=-4
\end{aligned}$$

Hence only 1 ordered pair $$(-4,2)$$.

</details>

---

### Q71. (JEE MAIN 2024 · medium)

If $\mathrm{a}=\lim\limits_{x \rightarrow 0} \frac{\sqrt{1+\sqrt{1+x^4}}-\sqrt{2}}{x^4}$ and $\mathrm{b}=\lim\limits _{x \rightarrow 0} \frac{\sin ^2 x}{\sqrt{2}-\sqrt{1+\cos x}}$, then the value of $a b^3$ is :

A. 36
B. 25
C. 32
D. 30

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
a= & \lim _{x \rightarrow 0} \frac{\sqrt{1+\sqrt{1+x^4}}-\sqrt{2}}{x^4} \\
& =\lim _{x \rightarrow 0} \frac{\sqrt{1+x^4}-1}{x^4\left(\sqrt{1+\sqrt{1+x^4}}+\sqrt{2}\right)} \\
& =\lim _{x \rightarrow 0} \frac{x^4}{x^4\left(\sqrt{1+\sqrt{1+x^4}}+\sqrt{2}\right)\left(\sqrt{1+x^4}+1\right)}
\end{aligned}$$

Applying limit $$\mathrm{a}=\frac{1}{4 \sqrt{2}}$$

$$\begin{aligned}
& b=\lim _{x \rightarrow 0} \frac{\sin ^2 x}{\sqrt{2}-\sqrt{1+\cos x}} \\
& =\lim _{x \rightarrow 0} \frac{\left(1-\cos ^2 x\right)(\sqrt{2}+\sqrt{1+\cos x})}{2-(1+\cos x)} \\
& b=\lim _{x \rightarrow 0}(1+\cos x)(\sqrt{2}+\sqrt{1+\cos x})
\end{aligned}$$

Applying limits $$b=2(\sqrt{2}+\sqrt{2})=4 \sqrt{2}$$

Now, $$a b^3=\frac{1}{4 \sqrt{2}} \times(4 \sqrt{2})^3=32$$

</details>

---

### Q72. (JEE MAIN 2024 · hard)

Let $$f:(0, \pi) \rightarrow \mathbf{R}$$ be a function given by $$f(x)=\left\{\begin{array}{cc}\left(\frac{8}{7}\right)^{\frac{\tan 8 x}{\tan 7 x}}, & 0where $$\mathrm{a}, \mathrm{b} \in \mathbf{Z}$$. If $$f$$ is continuous at $$x=\frac{\pi}{2}$$, then $$\mathrm{a}^2+\mathrm{b}^2$$ is equal to _________.


**Answer:** 81

<details><summary>Solution</summary>

$$\lim _\limits{x \rightarrow \frac{\pi^{-}}{2}} f(x)=f\left(\frac{\pi}{2}\right)=\lim _\limits{x \rightarrow \frac{\pi^{+}}{2}} f(x) \text { for continuity at } x=\frac{\pi}{2}$$

$$\begin{aligned}
& \Rightarrow \quad \lim _{x \rightarrow \frac{\pi^{-}}{2}}\left(\frac{8}{7}\right)^{\left(\frac{\tan 8 x}{\tan 7 x}\right)} \quad \text { Let } x=\frac{\pi}{2}-h \\
& \Rightarrow \quad \lim _{h \rightarrow 0}\left(\frac{8}{7}\right)^{\frac{\tan (4 \pi-8 h)}{\tan \left(3 \pi+\frac{\pi}{2}-7 h\right)}}=\lim _{h \rightarrow 0}\left(\frac{8}{7}\right)^{\frac{\tan (-8 h)}{\cot (7 h)}}=\left(\frac{8}{7}\right)^0=1 \\
& \Rightarrow \quad a-8=1 \Rightarrow a=9
\end{aligned}$$

$$\lim _\limits{x \rightarrow \frac{\pi^{+}}{2}}(1+|\cot x|)^{\frac{b}{a}|\tan x|}, x=\frac{\pi}{2}+h$$

$$\lim _\limits{h \rightarrow 0}(1-\tan h)^{-\frac{b}{9} \cot h}=\lim _\limits{h \rightarrow 0}(1-\tan h)^{-\frac{b}{9} \cot h}$$

$$\begin{aligned}
& =\lim _\limits{h \rightarrow 0}(1-\tan h)^{\left(\frac{-1}{\tan h}\right) \cdot(-\tan h) \cdot\left(\frac{-b}{9} \cot h\right)} \\
& =e^{\frac{b}{9}}=1 \quad \Rightarrow b=0 \\
& \Rightarrow a^2+b^2=81+0=81
\end{aligned}$$

</details>

---

### Q73. (JEE MAIN 2024 · hard)

If $$\alpha=\lim _\limits{x \rightarrow 0^{+}}\left(\frac{\mathrm{e}^{\sqrt{\tan x}}-\mathrm{e}^{\sqrt{x}}}{\sqrt{\tan x}-\sqrt{x}}\right)$$ and $$\beta=\lim _\limits{x \rightarrow 0}(1+\sin x)^{\frac{1}{2} \cot x}$$ are the roots of the quadratic equation $$\mathrm{a} x^2+\mathrm{b} x-\sqrt{\mathrm{e}}=0$$, then $$12 \log _{\mathrm{e}}(\mathrm{a}+\mathrm{b})$$ is equal to _________.


**Answer:** 6

<details><summary>Solution</summary>

$$\begin{aligned}
\alpha & =\lim _{x \rightarrow 0^{+}} \frac{e^{\sqrt{\tan x}}-e^{\sqrt{x}}}{(\sqrt{\tan x}-\sqrt{x})} \\
& =\lim _{x \rightarrow 0} \frac{e^{\sqrt{x}}\left(e^{\sqrt{\tan x}-\sqrt{x}}-1\right)}{(\sqrt{\tan x}-\sqrt{x})}=1 \\
\beta & =\lim _{x \rightarrow 0}(1+\sin x)^{\frac{1}{2} \cot x}=\lim _{x \rightarrow 0} e^{(\sin x)\left(\frac{1}{2} \cot x\right)} \\
& =\lim _{x \rightarrow 0} e^{\frac{1}{2} \cos x}=e^{1 / 2}
\end{aligned}$$

$$\begin{aligned}
& \text { Product of roots }=\sqrt{e}=\frac{-\sqrt{e}}{a} \Rightarrow a=-1 \\
& \text { Sum of roots }=\frac{-b}{a}=1+\sqrt{e} \\
& \qquad=b=\sqrt{e}+1 \\
& \Rightarrow 12 \ln (a+b)=12 \ln (\sqrt{e}+1-1)=12 \ln \left(e^{1 / 2}\right)=6
\end{aligned}$$

</details>

---

### Q74. (JEE MAIN 2024 · medium)

The value of $$\lim _\limits{x \rightarrow 0} 2\left(\frac{1-\cos x \sqrt{\cos 2 x} \sqrt[3]{\cos 3 x} \ldots \ldots . \sqrt[10]{\cos 10 x}}{x^2}\right)$$ is __________.


**Answer:** 55

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} 2\left( {{{1 - \cos x{{(\cos 2x)}^{{1 \over 2}}}{{(\cos 3x)}^{{1 \over 3}}}\,...\,{{(\cos 10x)}^{{1 \over {10}}}}} \over {{x^2}}}} \right)$$ $$\left(\frac{0}{0} \text { form }\right)$$

Using L' hospital

$$2 \lim _\limits{x \rightarrow 0} \frac{\sin x(\cos 2 x)^{\frac{1}{2}} \ldots(\cos 10 x)^{\frac{1}{10}} \ldots(\sin 2 x)(\cos x)(\cos 3 x)^{\frac{1}{3}}+\ldots}{2 x}$$

$$\begin{aligned}
\Rightarrow & \lim _{x \rightarrow 0}\left(\frac{\sin x}{x}+\frac{\sin 2 x}{x}+\ldots+\frac{\sin 10 x}{x}\right) \\
\quad & =1+2+\ldots+10=55
\end{aligned}$$

</details>

---

### Q75. (JEE MAIN 2024 · medium)

Let $$[t]$$ denote the greatest integer less than or equal to $$t$$. Let $$f:[0, \infty) \rightarrow \mathbf{R}$$ be a function defined by $$f(x)=\left[\frac{x}{2}+3\right]-[\sqrt{x}]$$. Let $$\mathrm{S}$$ be the set of all points in the interval $$[0,8]$$ at which $$f$$ is not continuous. Then $$\sum_\limits{\text {aes }} a$$ is equal to __________.


**Answer:** 17

<details><summary>Solution</summary>

$$\begin{aligned}
f(x) & =\left[\frac{x}{3}+3\right]-[\sqrt{x}] \\
& =\left[\frac{x}{2}\right]-[\sqrt{x}]+3
\end{aligned}$$

Critical points where $$f(x)$$ might change behaviours when $$\frac{x}{2} \in$$ integer and $$\sqrt{x} \in$$ integer

$$\Rightarrow$$ Critical points,

$$\begin{aligned}
& f(0)=3 \\
& f\left(0^{+}\right)=3 \\
& f\left(1^{-}\right)=3 \\
& f\left(1^{+}\right)=2 \\
& f\left(2^{-}\right)=2 \\
& f\left(2^{+}\right)=3 \\
& f\left(3^{+}\right)=f\left(3^{-}\right)=3=f\left(4^{+}\right)=f\left(4^{-}\right)=f\left(5^{+}\right)=f\left(5^{-}\right) \\
& f\left(6^{-}\right)=3 \\
& f\left(6^{+}\right)=4 \\
& f\left(7^{-}\right)=f\left(7^{+}\right)=4 \\
& f\left(8^{-}\right)=4 \\
& f(8)=5
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow f(x) \text { is not continuous at } \\
& x=1,2,6,8 \\
& \Rightarrow \sum_{a \in s} a=1+2+6+8 \\
& \quad=17
\end{aligned}$$

</details>

---

### Q76. (JEE MAIN 2024 · hard)

Let $$\mathrm{a}>0$$ be a root of the equation $$2 x^2+x-2=0$$. If $$\lim _\limits{x \rightarrow \frac{1}{a}} \frac{16\left(1-\cos \left(2+x-2 x^2\right)\right)}{(1-a x)^2}=\alpha+\beta \sqrt{17}$$, where $$\alpha, \beta \in Z$$, then $$\alpha+\beta$$ is equal to _________.


**Answer:** 170

<details><summary>Solution</summary>

$$\because 2 x^2+x-2=0$$ has two roots where 
$$a=\frac{\sqrt{17}-1}{4}$$ and another root is $$\frac{-\sqrt{17}-1}{4}$$

And $$2+x-2 x^2=-2\left(x-\frac{1}{a}\right)\left(x+\frac{4}{\sqrt{17}+1}\right)$$

Now $$\lim _\limits{x \rightarrow \frac{1}{a}} \frac{16\left(1-\cos \left(2+x-2 x^2\right)\right)}{(1-a x)^2}$$

$$\begin{aligned}
& =\lim _{x \rightarrow \frac{1}{a}} \frac{32 \sin ^2\left(\frac{2+x-2 x^2}{2}\right)}{a^2\left(\frac{1}{a}-x\right)^2} \\
& =\lim _{x \rightarrow \frac{1}{a}} \frac{\left(x+\frac{4}{\sqrt{17}+1}\right)^2 32 \cdot\left(\sin \left(\frac{1}{2} \cdot(-2)\right)\left(x-\frac{1}{a}\right)\left(x+\frac{4}{\sqrt{17}+1}\right)\right)^2}{a^2\left(\left(x-\frac{1}{a}\right)\left(x+\frac{4}{\sqrt{17}+1}\right)\right)^2} \\
& =2 \cdot\left(\frac{1}{a}+\frac{4}{\sqrt{17}+1}\right)^2 \cdot\left(\frac{4}{\sqrt{17}-1}\right)^2 \\
& =2\left(\frac{4}{\sqrt{17}-1}+\frac{4}{\sqrt{17}+1}\right)^2 \cdot\left(\frac{4}{\sqrt{17}-1}\right)^2 \\
& =\frac{17 \times 4}{18-2 \sqrt{17}}=\frac{68}{9-\sqrt{17}} \\
& =17(9+\sqrt{17}) \\
& \alpha+\beta=170
\end{aligned}$$

</details>

---

### Q77. (JEE MAIN 2024 · medium)

Let $$f$$ be a differentiable function in the interval $$(0, \infty)$$ such that $$f(1)=1$$ and $$\lim _\limits{t \rightarrow x} \frac{t^2 f(x)-x^2 f(t)}{t-x}=1$$ for each $$x>0$$. Then $$2 f(2)+3 f(3)$$ is equal to _________.


**Answer:** 24

<details><summary>Solution</summary>

$$\lim _\limits{t \rightarrow x} \frac{t^2 f(x)-x^2 f(t)}{(t-x)}=1 \quad\left(\frac{0}{0} \text { form }\right)$$

$$\begin{aligned}
& \lim _{t \rightarrow x} \frac{2 \operatorname{tf}(x)-x^2 f^{\prime}(t)}{1}=1 \\
& \Rightarrow 2 x f(x)-x^2 f'(x)=1 \\
& \frac{d y}{d x}-\frac{2 x y}{x^2}=\frac{-1}{x^2} \\
& \Rightarrow \frac{d y}{d x}-\left(\frac{2}{x}\right) y=\frac{-1}{x^2} \\
& \Rightarrow \text { I.F. }=e^{\int \frac{-2}{x} d x}=e^{-2 \ln x}=x^{-2}=\frac{1}{x^2}
\end{aligned}$$

$$\begin{aligned}
\Rightarrow & y\left(\frac{1}{x^2}\right)=\int\left(\frac{-1}{x^2}\right)\left(\frac{1}{x^2}\right) d x+C \\
& \frac{y}{x^2}=\frac{1}{3 x^3}+C \text { at } x=1, y=1 \\
\Rightarrow & 1=\frac{1}{3}+C \Rightarrow C=\frac{2}{3} \\
\Rightarrow & y=\frac{1}{3 x}+\frac{2}{3} x^2=f(x) \\
\Rightarrow & 2 f(2)+3 f(3)=24
\end{aligned}$$

</details>

---

### Q78. (JEE MAIN 2024 · medium)

If $$\lim _\limits{x \rightarrow 1} \frac{(5 x+1)^{1 / 3}-(x+5)^{1 / 3}}{(2 x+3)^{1 / 2}-(x+4)^{1 / 2}}=\frac{\mathrm{m} \sqrt{5}}{\mathrm{n}(2 \mathrm{n})^{2 / 3}}$$, where $$\operatorname{gcd}(\mathrm{m}, \mathrm{n})=1$$, then $$8 \mathrm{~m}+12 \mathrm{n}$$ is equal to _______.


**Answer:** 100

<details><summary>Solution</summary>

$$I=\lim _\limits{x \rightarrow 1} \frac{(5 x+1)^{1 / 3}-(+5)^{1 /}}{(2 x+3)^{1 / 2}-(x+4)^{1 / 2}}$$

From: $$\frac{0}{0}$$, using $$\mathrm{L}-\mathrm{H}$$ rule

$$\begin{aligned}
& I=\lim _{x \rightarrow 1} \frac{\frac{1}{3} \times 5(5 x+1)^{-2 / 3}--(+5)}{\frac{1}{2} \times 2(2 x+3)^{-1 / 2}-\frac{1}{2}(x+4)^{-1 / 2}} \\
& =\frac{\left(\left.\frac{5}{3}-\frac{1}{3} \right\rvert\, 6^{-2 / 3}\right.}{\frac{1}{2} 5^{-1 / 2}}=\frac{8}{3} \times \frac{5^{1 / 2}}{6^{2 / 3}}=\frac{m \sqrt{5}}{n(2 n)^{2 / 3}} \\
& \Rightarrow m=8, n=3 \\
& \Rightarrow 8 m+12 n=100
\end{aligned}$$

</details>

---

### Q79. (JEE MAIN 2024 · hard)

Let $\{x\}$ denote the fractional part of $x$ and $f(x)=\frac{\cos ^{-1}\left(1-\{x\}^2\right) \sin ^{-1}(1-\{x\})}{\{x\}-\{x\}^3}, x \neq 0$. If $\mathrm{L}$ and $\mathrm{R}$ respectively denotes the left hand limit and the right hand limit of $f(x)$ at $x=0$, then $\frac{32}{\pi^2}\left(\mathrm{~L}^2+\mathrm{R}^2\right)$ is equal to ___________.


**Answer:** 18

<details><summary>Solution</summary>

Finding right hand limit

R = $$
\begin{gathered}
\lim _{x \rightarrow 0^{+}} f(x)=\lim _{h \rightarrow 0} f(0+h)
=\lim _{h \rightarrow 0} f(h)
\end{gathered}
$$

$\begin{aligned} & =\lim _{h \rightarrow 0} \frac{\cos ^{-1}\left(1-h^2\right) \sin ^{-1}(1-h)}{h\left(1-h^2\right)} \\\\ & =\lim _{\mathrm{h} \rightarrow 0} \frac{\cos ^{-1}\left(1-\mathrm{h}^2\right)}{\mathrm{h}}\left(\frac{\sin ^{-1} 1}{1}\right)\end{aligned}$

Let $\cos ^{-1}\left(1-h^2\right)=\theta \Rightarrow \cos \theta=1-h^2$

$$
\begin{aligned}
& =\frac{\pi}{2} \lim _{\theta \rightarrow 0} \frac{\theta}{\sqrt{1-\cos \theta}} \\\\
& =\frac{\pi}{2} \lim _{\theta \rightarrow 0} \frac{1}{\sqrt{\frac{1-\cos \theta}{\theta^2}}} \\\\
& =\frac{\pi}{2} \frac{1}{\sqrt{1 / 2}} \\\\
& \therefore \mathrm{R}=\frac{\pi}{\sqrt{2}}
\end{aligned}
$$

Now finding left hand limit

$$
\begin{aligned}
& L=\lim _{x \rightarrow 0^{-}} f(x) =\lim _{h \rightarrow 0} f(-h)
\end{aligned}
$$

$\begin{aligned} & =\lim _{h \rightarrow 0} \frac{\cos ^{-1}\left(1-\{-h\}^2\right) \sin ^{-1}(1-\{-h\})}{\{-h\}-\{-h\}^3} \\\\ & =\lim _{h \rightarrow 0} \frac{\cos ^{-1}\left(1-(-h+1)^2\right) \sin ^{-1}(1-(-h+1))}{(-h+1)-(-h+1)^3} \\\\ & =\lim _{h \rightarrow 0} \frac{\cos ^{-1}\left(-h^2+2 h\right) \sin ^{-1} h}{(1-h)\left(1-(1-h)^2\right)}\end{aligned}$

$\begin{aligned} & =\lim _{h \rightarrow 0}\left(\frac{\pi}{2}\right) \frac{\sin ^{-1} h}{\left(1-(1-h)^2\right)} \\\\ & =\frac{\pi}{2} \lim _{h \rightarrow 0}\left(\frac{\sin ^{-1} h}{-h^2+2 h}\right) \\\\ & =\frac{\pi}{2} \lim _{h \rightarrow 0}\left(\frac{\sin ^{-1} h}{h}\right)\left(\frac{1}{-h+2}\right) \\\\ & \quad L=\frac{\pi}{4}\end{aligned}$

$\begin{aligned} & \frac{32}{\pi^2}\left(\mathrm{~L}^2+\mathrm{R}^2\right)=\frac{32}{\pi^2}\left(\frac{\pi^2}{2}+\frac{\pi^2}{16}\right) \\\\ & =16+2 \\\\ & =18\end{aligned}$

</details>

---

### Q80. (JEE MAIN 2024 · medium)

If $$\lim _\limits{x \rightarrow 0} \frac{a x^2 e^x-b \log _e(1+x)+c x e^{-x}}{x^2 \sin x}=1$$, then $$16\left(a^2+b^2+c^2\right)$$ is equal to ________.


**Answer:** 81

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{a{x^2}\left( {1 + x + {{{x^2}} \over {2!}} + {{{x^3}} \over {3!}} + ....} \right) - b\left( {x - {{{x^2}} \over 2} + {{{x^3}} \over 3} - .....} \right) + cx\left( {1 - x + {{{x^2}} \over {x!}} - {{{x^3}} \over {3!}} + .....} \right)} \over {{x^3}\,.\,{{\sin x} \over x}}}$$

$$=\lim _\limits{x \rightarrow \infty} \frac{(c-b) x+\left(\frac{b}{2}-c+a\right) x^2+\left(a-\frac{b}{3}+\frac{c}{2}\right) x^3+\ldots \ldots}{x^3}=1$$

$$\begin{aligned}
& \mathrm{c}-\mathrm{b}=0, \quad \frac{\mathrm{b}}{2}-\mathrm{c}+\mathrm{a}=0 \\
& \mathrm{a}-\frac{\mathrm{b}}{3}+\frac{\mathrm{c}}{2}=1 \quad \mathrm{a}=\frac{3}{4} \quad \mathrm{~b}=\mathrm{c}=\frac{3}{2} \\
& \mathrm{a}^2+\mathrm{b}^2+\mathrm{c}^2=\frac{9}{16}+\frac{9}{4}+\frac{9}{4} \\
& 16\left(\mathrm{a}^2+\mathrm{b}^2+\mathrm{c}^2\right)=81
\end{aligned}$$

</details>

---

### Q81. (JEE MAIN 2024 · medium)

If the function

$$f(x)= \begin{cases}\frac{1}{|x|}, & |x| \geqslant 2 \\ \mathrm{a} x^2+2 \mathrm{~b}, & |x|is differentiable on $$\mathbf{R}$$, then $$48(a+b)$$ is equal to __________.


**Answer:** 15

<details><summary>Solution</summary>

$$\mathrm{f}(\mathrm{x})\left\{\begin{array}{c}
\frac{1}{\mathrm{x}} ; \mathrm{x} \geq 2 \\
\mathrm{ax}^2+2 \mathrm{~b} ;-2Continuous at $$\mathrm{x}=2 \quad \Rightarrow \frac{1}{2}=\frac{\mathrm{a}}{4}+2 \mathrm{~b}$$

Continuous at $$\mathrm{x}=-2 \quad \Rightarrow \frac{1}{2}=\frac{\mathrm{a}}{4}+2 \mathrm{~b}$$

Since, it is differentiable at $$\mathrm{x}=2$$

$$-\frac{1}{x^2}=2 \mathrm{ax}$$

Differentiable at $$x=2 \quad \Rightarrow \frac{-1}{4}=4 a \Rightarrow a=\frac{-1}{16}, b =\frac{3}{8}$$

</details>

---

### Q82. (JEE MAIN 2024 · hard)

Let $$f(x)=\sqrt{\lim _\limits{r \rightarrow x}\left\{\frac{2 r^2\left[(f(r))^2-f(x) f(r)\right]}{r^2-x^2}-r^3 e^{\frac{f(r)}{r}}\right\}}$$ be differentiable in $$(-\infty, 0) \cup(0, \infty)$$ and $$f(1)=1$$. Then the value of ea, such that $$f(a)=0$$, is equal to _________.


**Answer:** 2

<details><summary>Solution</summary>

$$\begin{aligned}
& f(1)=1, f(a)=0 \\
& {f^2}(x) = \mathop {\lim }\limits_{r \to x} \left( {{{2{r^2}({f^2}(r) - f(x)f(r))} \over {{r^2} - {x^2}}} - {r^3}{e^{{{f(r)} \over r}}}} \right) \\
& = \mathop {\lim }\limits_{r \to x} \left( {{{2{r^2}f(r)} \over {r + x}}{{(f(r) - f(x))} \over {r - x}} - {r^3}{e^{{{f(r)} \over r}}}} \right) \\
& f^2(x)=\frac{2 x^2 f(x)}{2 x} f^{\prime}(x)-x^3 e^{\frac{f(x)}{x}} \\
& y^2=x y \frac{d y}{d x}-x^3 e^{\frac{y}{x}} \\
& \frac{y}{x}=\frac{d y}{d x}-\frac{x^2}{y} e^{\frac{y}{x}}
\end{aligned}$$

Put $$y=v x \Rightarrow \frac{d y}{d x}=v+x \frac{d v}{d x}$$

$$\begin{aligned}
& v=v+x \frac{d v}{d x}-\frac{x}{v} e^v \\
& \frac{d v}{d x}=\frac{e^v}{v} \Rightarrow e^{-v} v d v=d x
\end{aligned}$$

Integrating both side

$$\begin{aligned}
& \mathrm{e}^{\mathrm{v}}(\mathrm{x}+\mathrm{c})+1+\mathrm{v}=0 \\
& \mathrm{f}(1)=1 \Rightarrow \mathrm{x}=1, \mathrm{y}=1
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow c=-1-\frac{2}{e} \\
& e^v\left(-1-\frac{2}{e}+x\right)+1+v=0 \\
& e^{\frac{y}{x}}\left(-1-\frac{2}{e}+x\right)+1+\frac{y}{x}=0 \\
& x=a, y=0 \Rightarrow a=\frac{2}{e} \\
& a e=2
\end{aligned}$$

</details>

---

### Q83. (JEE ADVANCED 2024 · hard)

Let $S$ be the set of all $(\alpha, \beta) \in \mathbb{R} \times \mathbb{R}$ such that

$$ \lim\limits_{x \rightarrow \infty} \frac{\sin \left(x^2\right)\left(\log _e x\right)^\alpha \sin \left(\frac{1}{x^2}\right)}{x^{\alpha \beta}\left(\log _e(1+x)\right)^\beta}=0 . $$

Then which of the following is (are) correct?

A. $(-1,3) \in S$
B. $(-1,1) \in S$
C. $(1,-1) \in S$
D. $(1,-2) \in S$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{x \rightarrow \infty} \frac{\sin x^2 \cdot\left(\log _e x\right)^\alpha \cdot \sin \frac{1}{x^2}}{x^{\alpha \beta} \cdot\left(\log _c(1+x)\right)^\beta}=0 \\
& \lim _{x \rightarrow \infty} \frac{\left(\log _e x\right)^\alpha}{\left(\log _e(x+1)\right)^\beta \cdot x^{\alpha \beta+2}}=0
\end{aligned}$$

$$\begin{aligned}
& \lim _{x \rightarrow \infty}\left(\frac{\log _c x}{\log _e(x+1)}\right)^\beta \cdot \frac{\left(\log _e x\right)^{\alpha-\beta}}{x^{\alpha \beta+2}}=0 \\
& \lim _{x \rightarrow \infty} \frac{\left(\log _e x\right)^{\alpha-\beta}}{x^{\alpha \beta+2}}=0 \quad \text { Put } \log _e x=t \\
& \lim _{t \rightarrow \infty} \frac{t^{\alpha-\beta}}{\left(e^t\right)^{\alpha \beta+2}}=0
\end{aligned}$$

As we know $$\lim _\limits{x \rightarrow \infty} \frac{x}{e^x}=0$$

$$\alpha \beta+2>0 \Rightarrow \alpha \beta>-2$$

</details>

---

### Q84. (JEE ADVANCED 2024 · medium)

Let $k \in \mathbb{R}$. If $\lim \limits_{x \rightarrow 0+}(\sin (\sin k x)+\cos x+x)^{\frac{2}{x}}=e^6$, then the value of $k$ is

A. 1
B. 2
C. 3
D. 4

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{x \rightarrow 0} \frac{2}{x}(\sin (\sin k x)+\cos x+x-1)=6 \\
& \lim _{x \rightarrow 0} \frac{\sin (\sin k x) \cdot \sin k x}{(\sin k x) k x} \cdot k+1-\lim _{x \rightarrow 0} \frac{1-\cos x}{x^2} \cdot x=3 \\
& k+1=3 \Rightarrow k=2
\end{aligned}$$

</details>

---

### Q85. (JEE ADVANCED 2024 · medium)

Let $f: \mathbb{R} \rightarrow \mathbb{R}$ be a function defined by

$$ f(x)=\left\{\begin{array}{cc} x^2 \sin \left(\frac{\pi}{x^2}\right), & \text { if } x \neq 0, \\ 0, & \text { if } x=0 . \end{array}\right. $$

Then which of the following statements is TRUE?

A. $f(x)=0$ has infinitely many solutions in the interval $\left[\frac{1}{10^{10}}, \infty\right)$.
B. $f(x)=0$ has no solutions in the interval $\left[\frac{1}{\pi}, \infty\right)$.
C. The set of solutions of $f(x)=0$ in the interval $\left(0, \frac{1}{10^{10}}\right)$ is finite.
D. $f(x)=0$ has more than 25 solutions in the interval $\left(\frac{1}{\pi^2}, \frac{1}{\pi}\right)$.

**Answer:** D

<details><summary>Solution</summary>

Option-A : $$\mathrm{f}(\mathrm{x})=\mathrm{x}^2 \sin \frac{\pi}{\mathrm{x}^2}$$

$$\mathrm{f}(\mathrm{x})=0 \Rightarrow \sin \frac{\pi}{\mathrm{x}^2}=0 \Rightarrow \frac{\pi}{\mathrm{x}^2}=\mathrm{n} \pi, \mathrm{n} \in \mathrm{N}$$

$$\mathrm{x}^2=\frac{1}{\mathrm{n}} \Rightarrow \mathrm{x}=\frac{1}{\sqrt{\mathrm{n}}}$$

$$\frac{1}{\sqrt{\mathrm{n}}} \geq \frac{1}{10^{10}} \Rightarrow 10^{10} \geq \sqrt{\mathrm{n}} \Rightarrow \mathrm{n} \leq 10^{20}$$, finite number of solutions

Option-B : $$\mathrm{x}=\frac{1}{\sqrt{\mathrm{n}}} \Rightarrow \frac{1}{\sqrt{\mathrm{n}}}>\frac{1}{\pi} \Rightarrow \pi>\sqrt{\mathrm{n}} \Rightarrow \mathrm{n}Option-C : $$\mathrm{x}=\frac{1}{\sqrt{\mathrm{n}}}, \frac{1}{\sqrt{\mathrm{n}}}10^{10} \Rightarrow \mathrm{n}>10^{20}$$, Infinite number of solutions

Option-D : $$\frac{1}{\pi^2}<\frac{1}{\sqrt{\mathrm{n}}}<\frac{1}{\pi} \Rightarrow \sqrt{\mathrm{n}} \in\left(\pi, \pi^2\right) \Rightarrow \mathrm{n} \in\left(\pi^2, \pi^4\right)$$, Definitely more than 25 solutions

</details>

---

### Q86. (JEE ADVANCED 2024 · hard)

Let $f: \mathbb{R} \rightarrow \mathbb{R}$ and $g: \mathbb{R} \rightarrow \mathbb{R}$ be functions defined by

$$ f(x)=\left\{\begin{array}{ll} x|x| \sin \left(\frac{1}{x}\right), & x \neq 0, \\ 0, & x=0, \end{array} \quad \text { and } g(x)= \begin{cases}1-2 x, & 0 \leq x \leq \frac{1}{2}, \\ 0, & \text { otherwise } .\end{cases}\right. $$

Let $a, b, c, d \in \mathbb{R}$. Define the function $h: \mathbb{R} \rightarrow \mathbb{R}$ by

$$ h(x)=a f(x)+b\left(g(x)+g\left(\frac{1}{2}-x\right)\right)+c(x-g(x))+d g(x), x \in \mathbb{R} . $$

Match each entry in **List-I** to the correct entry in **List-II**.

 
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th {
            background-color: #1E90FF;
            color: white;
        }
        th, td {
            border: 1px solid lightgrey;
            padding: 8px;
            text-align: left;
        }
        body[data-theme='dark'] th, body[data-theme='dark'] td {
            border: 1px solid white;
        }
    

    
        
            List-I
            List-II
        
    
    
        
            (P) If $a = 0$, $b = 1$, $c = 0$, and $d = 0$, then
            (1) $h$ is one-one.
        
        
            (Q) If $a = 1$, $b = 0$, $c = 0$, and $d = 0$, then
            (2) $h$ is onto.
        
        
            (R) If $a = 0$, $b = 0$, $c = 1$, and $d = 0$, then
            (3) $h$ is differentiable on $\mathbb{R}$.
        
        
            (S) If $a = 0$, $b = 0$, $c = 0$, and $d = 1$, then
            (4) the range of $h$ is $[0, 1]$.
        
        
            
            (5) the range of $h$ is $\{0, 1\}$.
        
    

The correct option is

A. $(\mathrm{P}) \rightarrow(4)$
$(\mathrm{Q}) \rightarrow(3)$
$(\mathrm{R}) \rightarrow(1)$
(S) $\rightarrow$ (2)
B. $(\mathrm{P}) \rightarrow(5)$
$(\mathrm{Q}) \rightarrow(2)$
$(\mathrm{R}) \rightarrow(4)$
(S) $\rightarrow(3)$
C. $(\mathrm{P}) \rightarrow(5)$
$(\mathrm{Q}) \rightarrow(3)$
$(\mathrm{R}) \rightarrow(2)$
$(\mathrm{S}) \rightarrow(4)$
D. $(\mathrm{P}) \rightarrow(4)$
$(\mathrm{Q}) \rightarrow(2)$
$(\mathrm{R}) \rightarrow(1)$
$(\mathrm{S}) \rightarrow(3)$

**Answer:** C

<details><summary>Solution</summary>

$$f(x)=\left\{\begin{array}{cc}
x|x| \sin \frac{1}{x} & ; x \neq 0 \\
0 & ; \quad x=0
\end{array} \quad g(x)=\left\{\begin{array}{cc}
1-2 x & 0 \leq x \leq \frac{1}{2} \\
0 ; & \text { otherwise }
\end{array}\right.\right.$$

$$g\left(\frac{1}{2}-x\right)=\left\{\begin{array}{cc}
2 x & ; \quad 0 \leq \frac{1}{2}-x \leq \frac{1}{2} \\
0 ; & \text { otherwise }
\end{array}=\left\{\begin{array}{cc}
2 x ; & 0 \leq x \leq \frac{1}{2} \\
0 ; & \text { otherwise }
\end{array}\right\}\right.$$

$$g(x)+g\left(\frac{1}{2}-x\right)=\left\{\begin{array}{ll}
1 ; & 0 \leq x \leq \frac{1}{2} \\
0 & ; \text { otherwise }
\end{array}\right\}$$

(P) $$\quad$$ Now $$a=0, b=1, c=0, d=0$$

$$\because h(x)=g(x)+g\left(\frac{1}{2}-x\right)= \begin{cases}1 ; & 0 \leq x \leq \frac{1}{2} \\ 0 ; & \text { otherwise }\end{cases}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lze621rc/d346313b-1008-49e1-b8b0-a32d17be6844/d9102770-519b-11ef-a2f6-f5c78832fa84/file-jaoe38c1lze621rd.png)

Hence Range of h(x) is {0, 1}

(Q) $$\mathrm{a}=1, \mathrm{~b}=0, \mathrm{c}=0, \mathrm{~d}=0$$

$$h(x)=f(x)=\left\{\begin{array}{cc}
x|x| \sin \frac{1}{x} & ; x \neq 0 \\
0 & ; x=0
\end{array}\right.$$

$$\begin{aligned}
& R H D=\lim _{x \rightarrow 0} \frac{x^2 \sin \frac{1}{x}-0}{x}=0 \\
& \text { LHD }=\lim _{x \rightarrow 0} \frac{-x^2 \sin \frac{1}{x}-0}{x}=0
\end{aligned}$$

Hence $$h(x)$$ is differentiable on $$R$$

(R) $$\mathrm{a}=0, \mathrm{~b}=0, \mathrm{c}=1, \mathrm{~d}=0$$

$$h(x)=x-g(x)=\left\{\begin{array}{cl}
3 x-1 & ; 0 \leq x \leq \frac{1}{2} \\
0 ; & \text { otherwise }
\end{array}\right.$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lze68xwo/5c355578-4f2e-445c-9034-a5cd71ebbe67/98c09280-519c-11ef-a2f6-f5c78832fa84/file-jaoe38c1lze68xwp.png)

$$\therefore \mathrm{h}(\mathrm{x}) \text { is ONTO }$$

(S) $$a=0, b=0, c=0, d=1$$

$$h(x)=g(x)=\left\{\begin{array}{cl}
1-2 x & ; 0 \leq x \leq \frac{1}{2} \\
0 ; & \text { otherwise }
\end{array}\right.$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lze6ahgw/d853e4fc-0824-4c9c-9c99-64835399a521/c3ac1f00-519c-11ef-a2f6-f5c78832fa84/file-jaoe38c1lze6ahgx.png)

Range of h(x) is [0, 1]

</details>

---

### Q87. (JEE MAIN 2023 · medium)

Let $[x]$ denote the greatest integer function and 

$f(x)=\max \{1+x+[x], 2+x, x+2[x]\}, 0 \leq x \leq 2$. Let $m$ be the number of 

points in $[0,2]$, where $f$ is not continuous and $n$ be the number of points in 

$(0,2)$, where $f$ is not differentiable. Then $(m+n)^{2}+2$ is equal to :

A. 3
B. 6
C. 2
D. 11

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Let } g(x)=1+x+[x]=\left\{\begin{array}{cc}
1+x ; & x \in[0,1) \\\
2+x ; & x \in[1,2) \\
5 ; & x=2
\end{array}\right. \\\\
& \lambda(x)=x+2[x]=\left\{\begin{array}{cc}
x ; & x \in[0,1) \\
x+2 ; & x \in[1,2) \\
6 ; & x=2
\end{array}\right. \\\\
& r(x)=2+x \\\\
& f(x)=\left\{\begin{array}{cc}
2+x ; & x \in[0,2) \\
6 ; & x=2
\end{array}\right.
\end{aligned}
$$

$\mathrm{f}(\mathrm{x})$ is discontinuous only at $x=2 \Rightarrow \mathrm{m}=1$ 

$\mathrm{f}(\mathrm{x})$ is differentiable in $(0,2) \Rightarrow \mathrm{n}=0$

$$
(m+n)^2+2=3
$$

</details>

---

### Q88. (JEE MAIN 2023 · hard)

If $$\lim_\limits{x \rightarrow 0} \frac{e^{a x}-\cos (b x)-\frac{cx e^{-c x}}{2}}{1-\cos (2 x)}=17$$, then $$5 a^{2}+b^{2}$$ is equal to

A. 64
B. 68
C. 72
D. 76

**Answer:** B

<details><summary>Solution</summary>

The Taylor series for $e^x$, $\cos x$, and $e^{-x}$ around $x=0$ are:

$$e^{ax} = 1 + ax + \frac{(ax)^2}{2!} + \ldots,$$

$$\cos(bx) = 1 - \frac{(bx)^2}{2!} + \ldots,$$

$$e^{-cx} = 1 - cx + \frac{(cx)^2}{2!} - \ldots.$$

Substituting these into the limit and simplifying:

$$\lim\limits_{x \rightarrow 0} \frac{(1+ax+\frac{(ax)^2}{2!})-(1-\frac{(bx)^2}{2!})-\frac{cx}{2}(1-(cx)+\frac{(cx)^2}{2!})}{1-\cos 2x}.$$

This simplifies to:

$$\lim\limits _{x \rightarrow 0} \frac{(a-\frac{c}{2})x + (\frac{a^2+b^2+c^2}{2})x^2 + \ldots}{\left(\frac{1-\cos 2 x}{(2 x)^2}\right) \times 4 x^2}.$$

Let's evaluate this expression:

$$(\frac{1-\cos 2x}{(2x)^2}) \times 4x^2.$$

We know that $1 - \cos 2x$ can be rewritten using the double-angle formula for cosine, which is $\cos 2x = 1 - 2\sin^2x$. So, $1 - \cos 2x = 2\sin^2x$.

Substituting this into our expression we get:

$$(\frac{2\sin^2x}{(2x)^2}) \times 4x^2.$$

This simplifies to:

$${1 \over 2}$$$$(\frac{\sin x}{x})^2 \times 4x^2 = {1 \over 2} \times 4x^2 = 2x^2.$$

So, 

$$(\frac{1-\cos 2x}{(2x)^2}) \times 4x^2 = 2x^2.$$ 

$$ \therefore $$ $$\lim _{x \rightarrow 0} \frac{(a-\frac{c}{2})x + (\frac{a^2+b^2+c^2}{2})x^2 + \ldots}{2x^2} = 17.$$

Now, for the limit to exist, the coefficient of $x$ in the numerator must be zero, as the limit would be undefined otherwise. This gives us the equation:

$$a-\frac{c}{2} = 0 \Rightarrow c=2a.$$

Then, for the limit to equal $17$, the coefficient of $x^2$ in the numerator must equal $17 \times 2 = 34$. This gives us the equation:

$$\frac{a^2+b^2+c^2}{2} = 34 \Rightarrow a^2+b^2+c^2 = 68.$$

Since $c=2a$, we can substitute $c$ in the equation to get:

$$a^2 + b^2 + (2a)^2 = 68 \Rightarrow 5a^2 + b^2 = 68.$$

</details>

---

### Q89. (JEE MAIN 2023 · medium)

Let $$f$$ and $$g$$ be two functions defined by

$$f(x)=\left\{\begin{array}{cc}x+1, & x Then $$(g \circ f)(x)$$ is :

A. continuous everywhere but not differentiable at $$x=1$$
B. differentiable everywhere
C. not continuous at $$x=-1$$
D. continuous everywhere but not differentiable exactly at one point

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Sol. } f(x)=\left\{\begin{array}{c}
x+1, x<0 \\\
1-x, 0 \leq x<1 \\
x-1,1 \leq x
\end{array}\right. \\\\
& g(x)=\left\{\begin{array}{c}
x+1, x<0 \\
1, x \geq 0
\end{array}\right. \\\\
& g(f(x))=\left\{\begin{array}{c}
x+2, x<-1 \\
1, x \geq-1
\end{array}\right.
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1lifi9pn2/0d3d2e66-f8f7-4969-8143-a77c378e96f7/b6eee2e0-01c8-11ee-91de-e7d2360ea0c8/file-1lifi9pn3.png)

$\therefore \mathrm{g}(\mathrm{f}(\mathrm{x}))$ is continuous everywhere

$\mathrm{g}(\mathrm{f}(\mathrm{x}))$ is not differentiable at $\mathrm{x}=-1$
Differentiable everywhere else.

</details>

---

### Q90. (JEE MAIN 2023 · medium)

Let $$f(x)=\left[x^{2}-x\right]+|-x+[x]|$$, where $$x \in \mathbb{R}$$ and $$[t]$$ denotes the greatest integer less than or equal to $$t$$. Then, $$f$$ is :

A. continuous at $$x=0$$, but not continuous at $$x=1$$
B. continuous at $$x=0$$ and $$x=1$$
C. continuous at $$x=1$$, but not continuous at $$x=0$$
D. not continuous at $$x=0$$ and $$x=1$$

**Answer:** C

<details><summary>Solution</summary>

We have,

$$\begin{aligned}
f(x) & =\left[x^2-x\right]+|-x+[x]| \\\\
& =[x(x-1)]+\{x\}
\end{aligned}
$$

$$
f(x)=\left\{\begin{array}{ccc}
x+1 & ; & -0.5 < x < 0 \\
0 & ; & x=0 \\
-1+x & ; & 0 < x <1 \\
0 & ; & x=1 \\
x-1 & ; & 1 < x < 1.5
\end{array}\right.
$$

At $x=0$,

$$
\begin{array}{r}
\text { LHL }=\lim\limits_{x \rightarrow 0^{-}} f(x)=1 \\\\
\text { RHL } \lim\limits_{x \rightarrow 0^{+}} f(x)=-1 \\\\
f(0)=0
\end{array}
$$

$\therefore f(x)$ is not continuous at $x=0$

At $x=1$

$$
\begin{aligned}
\mathrm{LHL} & =\lim _{x \rightarrow 1^{-}} f(x)=-1+1=0 \\\\
\mathrm{RHL} & =\lim _{x \rightarrow 1^{+}} f(x)=1-1=0 \\\\
f(1) & =0
\end{aligned}
$$

$\therefore f(x)$ is continuous at $x=1$

Hence, $f(x)$ is continuous at $x=1$, but not continuous at $x=0$.

</details>

---

### Q91. (JEE MAIN 2023 · hard)

If $$\alpha > \beta > 0$$ are the roots of the equation $$a x^{2}+b x+1=0$$, and $$\lim_\limits{x \rightarrow \frac{1}{\alpha}}\left(\frac{1-\cos \left(x^{2}+b x+a\right)}{2(1-\alpha x)^{2}}\right)^{\frac{1}{2}}=\frac{1}{k}\left(\frac{1}{\beta}-\frac{1}{\alpha}\right), \text { then } \mathrm{k} \text { is equal to }$$ :

A. $$2 \beta$$
B. $$\beta$$
C. $$\alpha$$
D. $$2 \alpha$$

**Answer:** D

<details><summary>Solution</summary>

Since, $\alpha, \beta$ are roots of $a x^2+b x+1=0$

Replace $x \rightarrow \frac{1}{x}$

$$
\frac{a}{x^2}+\frac{b}{x}+1=0 \Rightarrow x^2+b x+a=0
$$

So, $\frac{1}{\alpha}, \frac{1}{\beta}$ are the roots.

Now, $\lim\limits_{x \rightarrow \frac{1}{\alpha}}\left[\frac{1-\cos \left(x^2+b x+a\right)}{2(1-\alpha x)^2}\right]^{\frac{1}{2}}$

$$
=\lim\limits_{x \rightarrow \frac{1}{\alpha}}\left[\frac{2 \sin ^2\left(\frac{x^2+b x+a}{2}\right)}{2(1-\alpha x)^2}\right]^{\frac{1}{2}}
$$

$$
\begin{aligned}
& =\lim _{x \rightarrow \frac{1}{\alpha}}\left[\frac{2 \sin ^2 \frac{\left(x-\frac{1}{\alpha}\right)\left(x-\frac{1}{\beta}\right)}{2}}{4 \times 2 \alpha^2 \frac{\left(x-\frac{1}{\alpha}\right)^2\left(x-\frac{1}{\beta}\right)^2}{4}\left(x-\frac{1}{\beta}\right)^2}\right]^{\frac{1}{2}} \\\\
& =\lim _{x \rightarrow \frac{1}{\alpha}}\left[ \pm \frac{1}{2} \frac{\sin \frac{\left(x-\frac{1}{\alpha}\right)\left(x-\frac{1}{\beta}\right)}{2}}{\alpha \frac{\left(x-\frac{1}{\alpha}\right)\left(x-\frac{1}{\beta}\right)}{2}}\left(x-\frac{1}{\beta}\right)\right] \\\\
& =\frac{1}{2 \alpha}\left[\frac{-1}{\alpha}+\frac{1}{\beta}\right) \\\\
& \Rightarrow \frac{1}{k}\left[\frac{1}{\beta}-\frac{1}{\alpha}\right]=\frac{1}{2 \alpha}\left[\frac{1}{\beta}-\frac{1}{\alpha}\right] \\\\
& \Rightarrow k=2 \alpha
\end{aligned}
$$

</details>

---

### Q92. (JEE MAIN 2023 · medium)

$$\lim_\limits{x \rightarrow 0}\left(\left(\frac{\left(1-\cos ^{2}(3 x)\right.}{\cos ^{3}(4 x)}\right)\left(\frac{\sin ^{3}(4 x)}{\left(\log _{e}(2 x+1)\right)^{5}}\right)\right)$$ is equal to _____________.

A. 15
B. 18
C. 9
D. 24

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& \lim _{x \rightarrow 0}\left[\left(\frac{1-\cos ^2(3 x)}{\cos ^3(4 x)}\right)\left(\frac{\sin ^3(4 x)}{\left(\log _e(2 x+1)\right)^5}\right)\right] \\\\
& =\lim _{x \rightarrow 0}\left[\frac{1-\cos ^2(3 x)}{9 x^2} \times \frac{9 x^2}{\cos ^3(4 x)}\right]  \times \frac{\frac{\sin ^3 4 x}{(4 x)^3} \times 64 x^3}{\left[\frac{\log _e(2 x+1)}{2 x}\right]^5 \times(2 x)^5} \\\\
& =\left[\frac{1 \times 9 \times 1}{(1)}\right] \times\left[\frac{1 \times 64}{1 \times 32}\right] \\\\
& =9 \times 2=18
\end{aligned}
$$

</details>

---

### Q93. (JEE MAIN 2023 · medium)

Let $$a_{1}, a_{2}, a_{3}, \ldots, a_{\mathrm{n}}$$ be $$\mathrm{n}$$ positive consecutive terms of an arithmetic progression. If $$\mathrm{d} > 0$$ is its common difference, then

$$\lim_\limits{n \rightarrow \infty} \sqrt{\frac{d}{n}}\left(\frac{1}{\sqrt{a_{1}}+\sqrt{a_{2}}}+\frac{1}{\sqrt{a_{2}}+\sqrt{a_{3}}}+\ldots \ldots \ldots+\frac{1}{\sqrt{a_{n-1}}+\sqrt{a_{n}}}\right)$$ is

A. $$\frac{1}{\sqrt{d}}$$
B. 1
C. 0
D. $$\sqrt{d}$$

**Answer:** B

<details><summary>Solution</summary>

$$\lim_\limits{n \rightarrow \infty} \sqrt{\frac{d}{n}}\left(\frac{1}{\sqrt{a_{1}}+\sqrt{a_{2}}}+\frac{1}{\sqrt{a_{2}}+\sqrt{a_{3}}}+\ldots \ldots \ldots+\frac{1}{\sqrt{a_{n-1}}+\sqrt{a_{n}}}\right)$$

Now, 

$\begin{aligned} & \frac{1}{\sqrt{a_1}+\sqrt{a_2}}+\frac{1}{\sqrt{a_2}+\sqrt{a_3}}+\ldots+\frac{1}{\sqrt{a_{n-1}}+\sqrt{a_n}} \\\\ = & \frac{\sqrt{a_2}-\sqrt{a_1}}{a_2-a_1}+\frac{\sqrt{a_3}-\sqrt{a_2}}{a_3-a_2}+\ldots+\frac{\sqrt{a_n}-\sqrt{a_{n-1}}}{a_n-a_{n-1}} \\\\ = & \frac{\sqrt{a_2}-\sqrt{a_1}+\sqrt{a_3}-\sqrt{a_2}+. .+\sqrt{a_n}-\sqrt{a_{n-1}}}{d}\end{aligned}$

$\left(\because a_2-a_1=a_3-a_2=\ldots a_n-a_{n-1}=d\right)$

$\begin{aligned} & =\frac{\sqrt{a_n}-\sqrt{a_1}}{d} \\\\ & =\frac{\sqrt{a_1+(n-1) d}-\sqrt{a_1}}{d}\end{aligned}$

$\therefore \lim\limits_{n \rightarrow \infty} \sqrt{\frac{d}{n}}\left(\frac{\sqrt{a_1+(n-1) d}-\sqrt{a_1}}{d}\right)$

$\begin{aligned} & =\lim _{n \rightarrow \infty}\left[\frac{1}{\sqrt{d}}\left(\frac{\sqrt{a_1+(n-1) d}-\sqrt{a_1}}{\sqrt{n}}\right)\right] \\\\ & =\lim _{n \rightarrow \infty}\left[\frac{1}{\sqrt{d}}\left(\sqrt{\frac{a_1}{n}+\left(d-\frac{d}{n}\right)}-\sqrt{\frac{a_1}{n}}\right)\right] \\\\ & =\frac{1}{\sqrt{d}}(\sqrt{0+d-0}-\sqrt{0})=\frac{\sqrt{d}}{\sqrt{d}}=1\end{aligned}$

</details>

---

### Q94. (JEE MAIN 2023 · medium)

$$
\lim\limits_{x \rightarrow \infty} \frac{(\sqrt{3 x+1}+\sqrt{3 x-1})^6+(\sqrt{3 x+1}-\sqrt{3 x-1})^6}{\left(x+\sqrt{x^2-1}\right)^6+\left(x-\sqrt{x^2-1}\right)^6} x^3
$$

A. is equal to 9
B. is equal to $\frac{27}{2}$
C. does not exist
D. is equal to 27

**Answer:** D

<details><summary>Solution</summary>

$\lim \limits_{x \rightarrow \infty} \frac{(\sqrt{3 x+1}+\sqrt{3 x-1})^{6}+(\sqrt{3 x+1}-\sqrt{3 x-1})^{6}}{\left(x+\sqrt{x^{2}-1}\right)^{6}+\left(x-\sqrt{x^{2}-1}\right)^{6}} x^{3}$

$$
\begin{aligned}
& = \lim \limits_{x \rightarrow \infty} x^{3} \times\left\{\frac{x^{3}\left\{\left(\sqrt{3+\frac{1}{x}}+\sqrt{3-\frac{1}{x}}\right)^{6}+\left(\sqrt{3+\frac{1}{x}}-\sqrt{3-\frac{1}{x}}\right)^{6}\right\}}{x^{6}\left\{\left(1+\sqrt{1-\frac{1}{x^{2}}}\right)^{6}+\left(1-\sqrt{1-\frac{1}{x^{2}}}\right)^{6}\right\}}\right\} \\\\
& =\frac{(2 \sqrt{3})^{6}+0}{2^{6}+0}=3^{3}=27
\end{aligned}
$$

</details>

---

### Q95. (JEE MAIN 2023 · medium)

Let $f, g$ and $h$ be the real valued functions defined on $\mathbb{R}$ as

$f(x)=\left\{\begin{array}{cc}\frac{x}{|x|}, & x \neq 0 \\ 1, & x=0\end{array}\right.$

$g(x)=\left\{\begin{array}{cc}\frac{\sin (x+1)}{(x+1)}, & x \neq-1 \\ 1, & x=-1\end{array}\right.$

and $h(x)=2[x]-f(x)$, where $[x]$ is the greatest integer $\leq x$.
Then the 

value of $\lim\limits_{x \rightarrow 1} g(h(x-1))$ is :

A. 1
B. $-1$
C. $\sin (1)$
D. 0

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = {\mathop{\rm sgn}} (x)$$

$$h(x) = 2[x] - {\mathop{\rm sgn}} (x)$$

If $$x \to {1^ + }$$ then $$h(x - 1) = 2[x] - 2 - {\mathop{\rm sgn}} (x - 1)$$

$$ = 0 - 1 =  - 1$$

& if $$x \to {1^ - }$$ then $$h(x - 1) = 2[x] - 2 - {\mathop{\rm sgn}} (x - 1)$$

$$ =  - 2 + 1 =  - 1$$

$$\therefore$$ $$\mathop {\lim }\limits_{x \to {1^ + }} g(h(x - 1)) = \mathop {\lim }\limits_{x \to {1^ + }} {{\sin (h(x + 1) + 1)} \over {h(x - 1) + 1}} = 1$$

$$\mathop {\lim }\limits_{x \to {1^ - }} g(h(x - 1)) = \mathop {\lim }\limits_{x \to {1^ - }} {{\sin (h(x - 1) + 1)} \over {h(x - 1) + 1}} = 1$$

</details>

---

### Q96. (JEE MAIN 2023 · medium)

Suppose $$f: \mathbb{R} \rightarrow(0, \infty)$$ be a differentiable function such that $$5 f(x+y)=f(x) \cdot f(y), \forall x, y \in \mathbb{R}$$. If $$f(3)=320$$, then $$\sum_\limits{n=0}^{5} f(n)$$ is equal to :

A. 6875
B. 6525
C. 6575
D. 6825

**Answer:** D

<details><summary>Solution</summary>

$$5f(x + y) = f(x).f(y)$$

$$5f(3) = f(1).f(2)$$

$$5f(2) = {(f(1))^2}$$

$$f(10) = 5$$

$$f(1) = 20$$

$$ \Rightarrow f(1).{{{{(f(1))}^2}} \over 5} = 1600$$

$$\sum\limits_{n = 0}^5 {f(n) = f(0) + 20 + 80 + 320 + 1280 + 5120} $$

$$ = 1750 + 5120 = 6825$$

</details>

---

### Q97. (JEE MAIN 2023 · medium)

Let $$x=2$$ be a root of the equation $$x^2+px+q=0$$ and $$f(x) = \left\{ {\matrix{
   {{{1 - \cos ({x^2} - 4px + {q^2} + 8q + 16)} \over {{{(x - 2p)}^4}}},} & {x \ne 2p}  \cr 
   {0,} & {x = 2p}  \cr 

 } } \right.$$

Then $$\mathop {\lim }\limits_{x \to 2{p^ + }} [f(x)]$$, where $$\left[ . \right]$$ denotes greatest integer function, is

A. 2
B. 1
C. 0
D. $$-1$$

**Answer:** C

<details><summary>Solution</summary>

$\lim \limits_{x \rightarrow 2^{+}}\left(\frac{1-\cos \left(x^{2}-4 p x+q^{2}+8 q+16\right)}{\left(x^{2}-4 p x+q^{2}+8 q+16\right)^{2}}\right)\left(\frac{\left(x^{2}-4 p x+q^{2}+8 q+16\right)^{2}}{(x-2 p)^{2}}\right)$

$\lim \limits_{h \rightarrow 0} \frac{1}{2}\left(\frac{(2 p+h)^{2}-4 p(2 p+h)+q^{2}+82+16}{h^{2}}\right)^{2}=\frac{1}{2}$

Using L'Hospital's

$\lim _{x \rightarrow 2 p^{+}}[f(x)]=0$

</details>

---

### Q98. (JEE MAIN 2023 · medium)

If the function $$f(x) = \left\{ {\matrix{
   {(1 + |\cos x|)^{\lambda  \over {|\cos x|}}} & , & {0 is continuous at $$x = {\pi  \over 2}$$, then $$9\lambda  + 6{\log _e}\mu  + {\mu ^6} - {e^{6\lambda }}$$ is equal to

A. 11
B. 10
C. 8
D. 2e$$^4$$ + 8

**Answer:** B

<details><summary>Solution</summary>

$$
\mathop {\lim }\limits_{x \rightarrow \frac{\pi^{-}}{2}}(1+|\cos x|)^ \frac{\lambda}{|\cos x|}=e^\lambda
$$

And, 

$$
\begin{aligned}
&\mathop {\lim }\limits_{x \rightarrow \frac{\pi^{+}}{2}} e^{\frac{\cot 6 x}{\cot 4 x}}\\\\ &= \mathop {\lim }\limits_{x \to {{{\pi ^ + }} \over 2}} {e^{{{\sin 4x.\cos 6x} \over {\sin 6x.\cos 4x}}}} \\\\
& =e^{\frac{2}{3}}
\end{aligned}
$$

Also, $$
 f(\pi / 2)=\mu
$$

For continuous function,

$ \mathrm{e}^{2 / 3}=\mathrm{e}^\lambda=\mu$

$$
\lambda=\frac{2}{3}, \mu=\mathrm{e}^{2 / 3}
$$

$$ \therefore $$ $9 \lambda+6 \ln \mu+\mu^{6}-e^{6 \lambda}$

$=6+4+e^{4}-e^{4}=10$

</details>

---

### Q99. (JEE MAIN 2023 · medium)

The value of $$\mathop {\lim }\limits_{n \to \infty } {{1 + 2 - 3 + 4 + 5 - 6\, + \,.....\, + \,(3n - 2) + (3n - 1) - 3n} \over {\sqrt {2{n^4} + 4n + 3}  - \sqrt {{n^4} + 5n + 4} }}$$ is :

A. $${3 \over {2\sqrt 2 }}$$
B. $${3 \over 2}(\sqrt 2  + 1)$$
C. $$3(\sqrt 2  + 1)$$
D. $${{\sqrt 2  + 1} \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& I=\lim _{n \rightarrow \infty} \frac{(1+2+3+\ldots+3 n)-2(3+6+9+. .+3 n)}{\sqrt{2 n^4+4 n+3}-\sqrt{n^4+5 n+4}} \\\\
& =\lim _{n \rightarrow \infty} \frac{\frac{3 n(3 n+1)}{2}-6 \frac{n(n+1)}{2}}{\left(\sqrt{2 n^4+4 n+3}-\sqrt{n^4+5 n+4}\right)} \\\\
& =\lim _{n \rightarrow \infty} \frac{3 n(n-1)\left[\sqrt{2 n^4+4 n+3}+\sqrt{n^4+5 n+4}\right]}{2 \cdot\left[\left(2 n^4+4 n-3\right)-\left(n^4+5 n+4\right)\right]} \\\\
& =\lim _{n \rightarrow \infty} \frac{3 \cdot 1 \cdot\left(1-\frac{1}{n}\right)\left[\sqrt{2+\frac{4}{n^3}+\frac{3}{n^4}}+\sqrt{1+\frac{5}{n^3}+\frac{4}{n^4}}\right]}{2\left[1-\frac{1}{n^3}-\frac{7}{n^4}\right]} \\\\
& =\frac{3(\sqrt{2}+1)}{2} \\
&
\end{aligned}
$$

</details>

---

### Q100. (JEE MAIN 2023 · hard)

The set of all values of $$a$$ for which $$\mathop {\lim }\limits_{x \to a} ([x - 5] - [2x + 2]) = 0$$, where [$$\alpha$$] denotes the greatest integer less than or equal to $$\alpha$$ is equal to

A. $$[-7.5,-6.5]$$
B. $$(-7.5,-6.5]$$
C. $$[-7.5,-6.5)$$
D. $$(-7.5,-6.5)$$

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to a} \left( {[x - 5] - [2x + 2]} \right) = 0$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to a} \left( {[x] - 5 - [2x] - 2} \right) = 0$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to a} [x] - [2x] - 7 = 0$$

Case 1 :

If $$a \in \left[ {n,n + {1 \over 2}} \right)$$

then $$\mathop {\lim }\limits_{x \to a} \left( {[x] - [2x] - 7} \right) = 0$$

$$ \Rightarrow n - 2n - 7 = 0$$

$$ \Rightarrow n =  - 7$$

$$\therefore$$ $$a \in \left[ { - 7, - 6.5} \right)$$

Case 2 :

If $$a \in \left[ {n + {1 \over 2},n + 1} \right)$$

then $$\mathop {\lim }\limits_{x \to a} \left( {[x] - [2x] - 7} \right) = 0$$

$$ \Rightarrow n - (2n + 1) - 7 = 0$$

$$ \Rightarrow  - n - 8 = 0$$

$$ \Rightarrow n =  - 8$$

$$\therefore$$ $$a \in \left[ { - 7.5, - 7} \right)$$

$$R.H.L = \mathop {\lim }\limits_{x \to  - {{7.5}^ + }} \left( {\left[ x \right] - \left[ {2x} \right] - 7} \right)$$

$$ =  - 8 - \left( { - 15} \right) - 7$$

$$ =  - 8 + 15 - 7 = 0$$

$$\eqalign{
  & L.H.L = \mathop {\lim }\limits_{x \to  - {{7.5}^ - }} \left( {\left[ x \right] - \left[ {2x} \right] - 7} \right)  \cr \\
  &  =  - 8 - \left( { - 16} \right) - 7  \cr \\
  &  =  - 8 + 16 - 7 = 1 \cr} $$

$$ \therefore $$ R.H.L $$ \ne $$ L.H.L

$$ \therefore $$ At x = -7.5, limit does not exists.

$$\therefore$$ $$a \in \left( { - 7.5, - 6.5} \right)$$

</details>

---

### Q101. (JEE MAIN 2023 · medium)

$$\mathop {\lim }\limits_{t \to 0} {\left( {{1^{{1 \over {{{\sin }^2}t}}}} + {2^{{1 \over {{{\sin }^2}t}}}}\, + \,...\, + \,{n^{{1 \over {{{\sin }^2}t}}}}} \right)^{{{\sin }^2}t}}$$ is equal to

A. $${{n(n + 1)} \over 2}$$
B. n
C. n$$^2$$ + n
D. n$$^2$$

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& \lim _{t \rightarrow 0}\left(1^{\operatorname{cosec}^2 t}+2^{\operatorname{cosec}^2 t}+\ldots \ldots . .+n^{\operatorname{cosec}^2 t}\right)^{\sin ^2 t} \\\\
& =\lim _{t \rightarrow 0} n\left(\left(\frac{1}{n}\right)^{\operatorname{cosec}^2 t}+\left(\frac{2}{n}\right)^{\operatorname{cosec}^2 t}+\ldots \ldots . .+1\right)^{\sin ^2 t} \\\\
& =\mathrm{n}
\end{aligned}
$$

</details>

---

### Q102. (JEE MAIN 2023 · medium)

Let $$f(x) = \left\{ {\matrix{
   {{x^2}\sin \left( {{1 \over x}} \right)} & {,\,x \ne 0}  \cr 
   0 & {,\,x = 0}  \cr 

 } } \right.$$

Then at $$x=0$$

A. $$f$$ is continuous but $$f'$$ is not continuous
B. $$f$$ and $$f'$$ both are continuous
C. $$f$$ is continuous but not differentiable
D. $$f'$$ is continuous but not differentiable

**Answer:** A

<details><summary>Solution</summary>

Given,

$$f(x) = \left\{ {\matrix{
   {{x^2}\sin \left( {{1 \over x}} \right),} & {x \ne 0}  \cr 
   {0,} & {x = 0}  \cr 

 } } \right.$$

$$\therefore$$ $$f'(x) = 2x\sin \left( {{1 \over x}} \right) - \cos \left( {{1 \over x}} \right)$$

Now,

$$\mathop {\lim }\limits_{x \to 0} f'(x) = \mathop {\lim }\limits_{x \to 0} \left[ {2x\sin \left( {{1 \over x}} \right) - \cos \left( {{1 \over x}} \right)} \right]$$

$$ = 0 - \mathop {\lim }\limits_{x \to 0} \cos \left( {{1 \over x}} \right)$$

= Does not exist

$$\therefore$$ $$f'(x)$$ is discontinuous function at $$x = 0$$.

L.H.D. $$ = \mathop {\lim }\limits_{h \to {0^ + }} {{f(0 - h) - f(0)} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to {0^ + }} {{f( - h)} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to {0^ + }} {{ - {h^2}\sin \left( {{1 \over h}} \right)} \over { - h}} = 0$$

R.H.D. $$ = \mathop {\lim }\limits_{h \to {0^ + }} {{f(0 + h) - f(0)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to {0^ + }} {{f(h)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to {0^ + }} {{{h^2}\sin \left( {{1 \over h}} \right)} \over h} = 0$$

$$\therefore$$ L.H.D. = R.H.D.

$$ \Rightarrow f(x)$$ is differentiable at $$x = 0$$. So, f(x) is continuous.

</details>

---

### Q103. (JEE MAIN 2023 · medium)

Let $$[x]$$ be the greatest integer $$\leq x$$. Then the number of points in the interval $$(-2,1)$$, where the function $$f(x)=|[x]|+\sqrt{x-[x]}$$ is discontinuous, is ___________.


**Answer:** 2

<details><summary>Solution</summary>

The function $f(x) = |[x]| + \sqrt{x-[x]}$ is composed of two parts : the greatest integer function $[x]$, and the fractional part function $x-[x]$. 

1. The greatest integer function $[x]$ is discontinuous at every integer, since it jumps from one integer to the next without taking any values in between. The absolute value does not affect where this function is continuous or discontinuous. So within the interval $(-2,1)$, $[x]$ is discontinuous at $-2, -1, 0$ and $1$. However, because the interval is open $(-2,1)$, the endpoints $-2$ and $1$ are not included.

2. The function $\sqrt{x-[x]}$ is the square root of the fractional part of $x$. The fractional part function $x-[x]$ is continuous everywhere, as it always takes a value between $0$ and $1$ (inclusive of $0$, exclusive of $1$). However, the square root function $\sqrt{x}$ is only defined for $x \geq 0$, and so $\sqrt{x-[x]}$ is discontinuous wherever $x-[x] < 0$. This happens exactly at the points where $x$ is a negative integer, as the fractional part of a negative integer is $1$ (considering that the "fractional part" is defined as the part of the number to the right of the decimal point, which for negative numbers works a bit differently). Within the interval $(-2,1)$, this is the case for $-2$ and $-1$. However, since the interval is open $(-2,1)$, the endpoint $-2$ is not included.

Now, let's analyze the discontinuities within the given interval $(-2,1)$:

At $x=-1$: $f(-1^{+})=1+0=1$ and $f(-1^{-})=2+1=3$. Since these two values are different, $f(x)$ is discontinuous at $x=-1$.

At $x=0$: $f(0^{+})=0+0=0$ and $f(0^{-})=1+1=2$. Again, these two values are different, so $f(x)$ is discontinuous at $x=0$.

At $x=1$: $f(1^{+})=1+0=1$ and $f(1^{-})=0+1=1$. These two values are the same, so $f(x)$ is continuous at $x=1$. However, this point is not within the open interval $(-2,1)$.

So within the interval $(-2,1)$, the function $f(x) = |[x]| + \sqrt{x-[x]}$ is discontinuous at the points $-1$ and $0$ (2 points in total).

</details>

---

### Q104. (JEE MAIN 2023 · medium)

Let $$f:( - 2,2) \to R$$ be defined by $$f(x) = \left\{ {\matrix{
   {x[x],} & { - 2 < x < 0}  \cr 
   {(x - 1)[x],} & {0 \le x \le 2}  \cr 

 } } \right.$$ where $$[x]$$ denotes the greatest integer function. If m and n respectively are the number of points in $$( - 2,2)$$ at which $$y = |f(x)|$$ is not continuous and not differentiable, then $$m + n$$ is equal to ____________.


**Answer:** 4

<details><summary>Solution</summary>

Given function is $f(x)=\left\{\begin{array}{cc}x[x], & -2 < x < 0 \\ (x-1)[x], & 0 \leq x<2\end{array}\right.$ 

When $[x]$ is denotes greatest integer function

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnd9enbh/f19f578f-55e0-486b-a43d-c6ee1891f168/919e63d0-6389-11ee-b38e-7becbda30131/file-6y3zli1lnd9enbi.png)

Clearly, $|f(x)|$ remains same.

Given that, $m$ and $n$ respectively are the number points in $(-2,2)$ at which $y=|f(x)|$ is not continuous and not differentiable

So, $m=1$ where $y=|f(x)|$ not continuous

and $n=3$ where $|f(x)|$ is not differentiable.

Thus, $m+n=4$

</details>

---

### Q105. (JEE MAIN 2023 · medium)

Let $$\mathrm{k}$$ and $$\mathrm{m}$$ be positive real numbers such that the function $$f(x)=\left\{\begin{array}{cc}3 x^{2}+k \sqrt{x+1}, & 0  0$$. Then $$\frac{8 f^{\prime}(8)}{f^{\prime}\left(\frac{1}{8}\right)}$$ is equal to ____________.


**Answer:** 309

<details><summary>Solution</summary>

Here, $$f(x)=\left\{\begin{array}{cc}3 x^{2}+k \sqrt{x+1}, & 0 0$

So, $f(x)$ is differentiable at $x=1$

$$
\begin{gathered}
f\left(1^{-}\right)=f(1)=f\left(1^{+}\right) \\\\
3+k \sqrt{2}=m+k^2 ......(i)
\end{gathered}
$$

$$
\begin{aligned}
& f^{\prime}\left(1^{-}\right)=f^{\prime}\left(1^{+}\right) \\\\
& 6(1)+\frac{k}{2 \sqrt{1+1}}=2 m(1) \\\\
& \Rightarrow 6+\frac{k}{2 \sqrt{2}}=2 m ......(ii)
\end{aligned}
$$

Using (i) and (ii),

$$
\begin{aligned}
& 3+k \sqrt{2}=3+\frac{k}{4 \sqrt{2}}+k^2 \\\\
& \Rightarrow k^2+k\left[\frac{1}{4 \sqrt{2}}-\sqrt{2}\right]=0
\end{aligned}
$$

$$
\Rightarrow k\left[k+\frac{1-8}{4 \sqrt{2}}\right]=0 \Rightarrow k=0, \frac{7}{4 \sqrt{2}}
$$

As the problem specifies k to be a positive real number, we can rule out k = 0. Hence, k = $\frac{7}{4 \sqrt{2}}$

$$
\begin{aligned}
& \text { for } k=\frac{7}{4 \sqrt{2}}, m=3+\frac{\frac{7}{4 \sqrt{2}}}{4 \sqrt{2}} \\\\
& =3+\frac{7}{32}=\frac{96+7}{32}=\frac{103}{32}
\end{aligned}
$$

$$
\text { So, } \frac{8 f^{\prime}(8)}{f^{\prime}\left(\frac{1}{8}\right)}=\frac{8 \times\left[2 \times \frac{103}{32} \times 8\right]}{6 \times \frac{1}{8}+\frac{7}{4 \sqrt{2}} \times 2 \sqrt{918}}
$$

$$
=\frac{412}{\frac{3}{4}+\frac{7}{12}}=\frac{412}{\frac{9+7}{12}}=\frac{412 \times 12}{16}=309
$$

**Concept :**

$f(x)$ is differentiable at $x=a$, if $f^{\prime}\left(a^{-}\right)=f'\left(a^{+}\right)$

</details>

---

### Q106. (JEE MAIN 2023 · medium)

Let $$a \in \mathbb{Z}$$ and $$[\mathrm{t}]$$ be the greatest integer $$\leq \mathrm{t}$$. Then the number of points, where the function $$f(x)=[a+13 \sin x], x \in(0, \pi)$$ is not differentiable, is __________.


**Answer:** 25

<details><summary>Solution</summary>

Given that $ f(x) = [a + 13\sin(x)] $, where $[t]$ is the greatest integer function and $ x \in (0, \pi) $.

The function $[t]$ is not differentiable wherever $ t $ is an integer because at these points, the function has a jump discontinuity.

For $ f(x) $ to have a point of non-differentiability, the value inside the greatest integer function, i.e., $ a + 13\sin(x) $, should be an integer. 

So, we need to find the values of $ x $ in the interval $ (0, \pi) $ for which $ a + 13\sin(x) $ is an integer.

Now, $ \sin(x) $ varies from 0 to 1 in the interval $ (0, \pi) $, so the maximum value of $ 13\sin(x) $ in this interval is 13.

For each integer value of $ 13\sin(x) $ between 0 and 13, we'll have a corresponding value of $ x $. There will be two such values of $ x $ for each value of $ 13\sin(x) $ (because of the periodic and symmetric nature of sine function over the interval $ (0, \pi) $), except for the maximum value, 13, which will have only one corresponding value of $ x $ (namely $ x = \frac{\pi}{2} $).

Thus, the total number of integer values of $ 13\sin(x) $ between 0 and 13 is 13. Excluding the maximum value, we have 12 integer values, each giving rise to two values of $ x $. Including the maximum value, which gives one value of $ x $, we have :

$ 12 \times 2 + 1 = 25 $

Thus, $ f(x) $ is not differentiable at 25 points in the interval $ (0, \pi) $.

</details>

---

### Q107. (JEE ADVANCED 2023 · hard)

Let $f:(0,1) \rightarrow \mathbb{R}$ be the function defined as $f(x)=[4 x]\left(x-\frac{1}{4}\right)^2\left(x-\frac{1}{2}\right)$, where $[x]$ denotes the greatest integer less than or equal to $x$. Then which of the following statements is(are) true?

A. The function $f$ is discontinuous exactly at one point in $(0,1)$
B. There is exactly one point in $(0,1)$ at which the function $f$ is continuous but NOT differentiable
C. The function $f$ is NOT differentiable at more than three points in $(0,1)$
D. The minimum value of the function $f$ is $-\frac{1}{512}$

**Answer:** A

<details><summary>Solution</summary>

$$
f(x)=\left\{\begin{array}{cc}
0 & ; 0 < x  <\frac{1}{4} \\\\
\left(x-\frac{1}{4}\right)^2\left(x-\frac{1}{2}\right) ; & \frac{1}{4} \leq x<\frac{1}{2} \\\\
2\left(x-\frac{1}{4}\right)^2\left(x-\frac{1}{2}\right) ; & \frac{1}{2} \leq x<\frac{3}{4} \\\\
3\left(x-\frac{1}{4}\right)^2\left(x-\frac{1}{2}\right) ; & \frac{3}{4} \leq x<1
\end{array}\right.
$$

$$
f(x) \text { is discontinuous at } x=\frac{3}{4} \text { only }
$$

$$
f^{\prime}(x)=\left\{\begin{array}{cc}
0 & ; 0 < x <\frac{1}{4} \\\\
2\left(x-\frac{1}{4}\right)\left(x-\frac{1}{2}\right)+\left(x-\frac{1}{4}\right)^2 & ; \quad \frac{1}{4}< x <\frac{1}{2} \\\\
4\left(x-\frac{1}{4}\right)\left(x-\frac{1}{2}\right)+2\left(x-\frac{1}{4}\right)^2 & ; \frac{1}{2} < x <\frac{3}{4} \\\\
6\left(x-\frac{1}{4}\right)\left(x-\frac{1}{2}\right)+3\left(x-\frac{1}{4}\right)^2 & ; \frac{3}{4} < x < 1
\end{array}\right.
$$

$f(x)$ is non-differentiable at $x=\frac{1}{2}$ and $\frac{3}{4}$

Minimum values of $f(x)$ occur at $x=\frac{5}{12}$ whose value is $-\frac{1}{432}$

</details>

---

### Q108. (JEE MAIN 2022 · medium)

$$
\text { Let the function } f(x)=\left\{\begin{array}{cl}
\frac{\log _{e}(1+5 x)-\log _{e}(1+\alpha x)}{x} & ;\text { if } x \neq 0 \\
10 & ; \text { if } x=0
\end{array} \text { be continuous at } x=0 .\right.
$$

Then $$\alpha$$ is equal to

A. 10
B. $$-$$10
C. 5
D. $$-$$5

**Answer:** D

<details><summary>Solution</summary>

$$f(x)$$ is continuous at $$x = 0$$

$$\therefore$$ $$f(0) = \mathop {\lim }\limits_{x \to 0} f(x)$$

$$ \Rightarrow 10 = \mathop {\lim }\limits_{x \to 0} {{{{\log }_e}(1 + 5x) - {{\log }_e}(1 + \alpha x)} \over x}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{\log (1 + 5x)} \over {5x}} \times 5 - {{{{\log }_e}(1 + \alpha x)} \over {\alpha x}} \times \alpha $$

$$ = 1 \times 5 - \alpha $$

$$ \Rightarrow \alpha  = 5 - 10 =  - 5$$

</details>

---

### Q109. (JEE MAIN 2022 · medium)

If $$\lim\limits_{x \rightarrow 0} \frac{\alpha \mathrm{e}^{x}+\beta \mathrm{e}^{-x}+\gamma \sin x}{x \sin ^{2} x}=\frac{2}{3}$$, where $$\alpha, \beta, \gamma \in \mathbf{R}$$, then which of the following is NOT correct?

A. $$\alpha^{2}+\beta^{2}+\gamma^{2}=6$$
B. $$\alpha \beta+\beta \gamma+\gamma \alpha+1=0$$
C. $$\alpha\beta^{2}+\beta \gamma^{2}+\gamma \alpha^{2}+3=0$$
D. $$\alpha^{2}-\beta^{2}+\gamma^{2}=4$$

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{\alpha {e^x} + \beta {e^{ - x}} + \gamma \sin x} \over {x{{\sin }^2}x}} = {2 \over 3}$$

$$ \Rightarrow \alpha  + \beta  = 0$$ (to make indeterminant form) ...... (i)

Now,

$$\mathop {\lim }\limits_{x \to 0} {{\alpha {e^x} - \beta {e^{ - x}} + \gamma \cos x} \over {3{x^2}}} = {2 \over 3}$$ (Using L-H Rule)

$$ \Rightarrow \alpha  - \beta  + \gamma  = 0$$ (to make indeterminant form) ...... (ii)

Now,

$$\mathop {\lim }\limits_{x \to 0} {{\alpha {e^x} + \beta {e^{ - x}} - \gamma \sin x} \over {6x}} = {2 \over 3}$$ (Using L-H Rule)

$$ \Rightarrow {{\alpha  - \beta  + \gamma } \over 6} = {2 \over 3}$$

$$ \Rightarrow \alpha  - \beta  + \gamma  = 4$$ ...... (iii)

$$ \Rightarrow \gamma  =  - 2$$

and (i) + (ii)

$$2\alpha  =  - \gamma $$

$$ \Rightarrow \alpha  = 1$$ and $$\beta  =  - 1$$

and $$\alpha {\beta ^2} + \beta {\gamma ^2} + \gamma {\alpha ^2} + 3 = 1 - 4 - 2 + 3 =  - 2$$

</details>

---

### Q110. (JEE MAIN 2022 · medium)

The number of points, where the function $$f: \mathbf{R} \rightarrow \mathbf{R}$$,

$$f(x)=|x-1| \cos |x-2| \sin |x-1|+(x-3)\left|x^{2}-5 x+4\right|$$, is NOT differentiable, is :

A. 1
B. 2
C. 3
D. 4

**Answer:** B

<details><summary>Solution</summary>

$$f:R \to R$$.

$$f(x) = |x - 1|\cos |x - 2|\sin |x - 1| + (x - 3)|{x^2} - 5x + 4|$$

$$ = |x - 1|\cos |x - 2|\sin |x - 1| + (x - 3)|x - 1||x - 4|$$

$$ = |x - 1|[\cos |x - 2|\sin |x - 1| + (x - 3)|x - 4|]$$

Sharp edges at $$x = 1$$ and $$x = 4$$

$$\therefore$$ Non-differentiable at $$x = 1$$ and $$x = 4$$

</details>

---

### Q111. (JEE MAIN 2022 · hard)

The function $$f: \mathbb{R} \rightarrow \mathbb{R}$$ defined by 

$$f(x)=\lim\limits_{n \rightarrow \infty} \frac{\cos (2 \pi x)-x^{2 n} \sin (x-1)}{1+x^{2 n+1}-x^{2 n}}$$ is continuous for all x in :

A. $$R-\{-1\}$$
B. $$ \mathbb{R}-\{-1,1\}$$
C. $$R-\{1\}$$
D. $$R-\{0\}$$

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = \mathop {\lim }\limits_{n \to \infty } {{\cos (2\pi x) - {x^{2n}}\sin (x - 1)} \over {1 + {x^{2n + 1}} - {x^{2n}}}}$$

For $$|x| $$|x| > 1,\,f(x) = \mathop {\lim }\limits_{n \to \infty } {{{1 \over {{x^{2n}}}}\cos 2\pi x - \sin (x - 1)} \over {{1 \over {{x^{2n}}}} + x - 1}}$$

$$ = {{ - \sin (x - 1)} \over {x - 1}}$$, continuous

For $$|x| = 1,\,f(x) = \left\{ {\matrix{
   1 & {\mathrm{if}} & {x = 1}  \cr 
   { - (1 + \sin 2)} & {\mathrm{if}} & {x =  - 1}  \cr 

 } } \right.$$

Now,

$$\mathop {\lim }\limits_{x \to {1^ + }} f(x) =  - 1,\,\mathop {\lim }\limits_{x \to {1^ - }} f(x) = 1$$, so discontinuous at $$x = 1$$

$$\mathop {\lim }\limits_{x \to {1^ + }} f(x) = 1,\,\mathop {\lim }\limits_{x \to  - {1^ - }} f(x) =  - {{\sin 2} \over 2}$$, so discontinuous at $$x =  - 1$$

$$\therefore$$ $$f(x)$$ is continuous for all $$x \in R - \{  - 1,1\} $$

</details>

---

### Q112. (JEE MAIN 2022 · medium)

If for $$\mathrm{p} \neq \mathrm{q} \neq 0$$, the function $$f(x)=\frac{\sqrt[7]{\mathrm{p}(729+x)}-3}{\sqrt[3]{729+\mathrm{q} x}-9}$$ is continuous at $$x=0$$, then :

A. $$7 p q \,f(0)-1=0$$
B. $$63 q \,f(0)-\mathrm{p}^{2}=0$$
C. $$21 q \,f(0)-\mathrm{p}^{2}=0$$
D. $$7 p q \,f(0)-9=0$$

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = {{\root 7 \of {p(729 + x)}  - 3} \over {\root 3 \of {729 + qx}  - 9}}$$

for continuity at $$x = 0$$, $$\mathop {\lim }\limits_{x \to 0} f(x) = f(0)$$

Now, $$\therefore$$ $$\mathop {\lim }\limits_{x \to 0} f(x) = \mathop {\lim }\limits_{x \to 0} {{\root 7 \of {p(729 + x)}  - 3} \over {\root 3 \of {729 + qx}  - 9}}$$

$$ \Rightarrow p = 3$$ (To make indeterminant form)

So, $$\mathop {\lim }\limits_{x \to 0} f(x) = \mathop {\lim }\limits_{x \to 0} {{{{\left( {{3^7} + 3x} \right)}^{{1 \over 7}}} - 3} \over {{{\left( {729 + qx} \right)}^{{1 \over 3}}} - 9}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{3\left[ {{{\left( {1 + {x \over {{3^6}}}} \right)}^{{1 \over 7}}} - 1} \right]} \over {9\left[ {{{\left( {1 + {q \over {729}}x} \right)}^{{1 \over 3}}} - 1} \right]}} = {1 \over 3}\,.\,{{{1 \over 7}\,.\,{1 \over {{3^6}}}} \over {{1 \over 3}\,.\,{q \over {729}}}}$$

$$\therefore$$ $$f(0) = {1 \over {7q}}$$

$$\therefore$$ Option (B) is correct.

</details>

---

### Q113. (JEE MAIN 2022 · medium)

Let $$\beta=\mathop {\lim }\limits_{x \to 0} \frac{\alpha x-\left(e^{3 x}-1\right)}{\alpha x\left(e^{3 x}-1\right)}$$ for some $$\alpha \in \mathbb{R}$$. Then the value of $$\alpha+\beta$$ is :

A. $$\frac{14}{5}$$
B. $$\frac{3}{2}$$
C. $$\frac{5}{2}$$
D. $$\frac{7}{2}$$

**Answer:** C

<details><summary>Solution</summary>

$$\beta  = \mathop {\lim }\limits_{x \to 0} {{\alpha x - ({e^{3x}} - 1)} \over {\alpha x({e^{3x}} - 1)}},\,\alpha  \in R$$

$$ = \mathop {\lim }\limits_{x \to 0} {{{\alpha  \over 3} - \left( {{{{e^{3x}} - 1} \over {3x}}} \right)} \over {\alpha x\left( {{{{e^{3x - 1}}} \over {3x}}} \right)}}$$

So, $$\alpha  = 3$$ (to make independent form)

$$\beta  = \mathop {\lim }\limits_{x \to 0} {{1 - \left( {{{{e^{3x}} - 1} \over {3x}}} \right)} \over {3x}} = {{1 - {{\left( {3x + {{9{x^2}} \over 2}\, + \,......} \right)} \over {3x}}} \over {3x}}$$

$$ = {{ - \left( {{9 \over 2}{x^2} + {{{{(3x)}^3}} \over {31}}\, + \,....} \right)} \over {9{x^2}}} = {{ - 1} \over 2}$$

$$\therefore$$ $$\alpha  + \beta  = 3 - {1 \over 2} = {5 \over 2}$$

</details>

---

### Q114. (JEE MAIN 2022 · medium)

Let f : R $$\to$$ R be a continuous function such that $$f(3x) - f(x) = x$$. If $$f(8) = 7$$, then $$f(14)$$ is equal to :

A. 4
B. 10
C. 11
D. 16

**Answer:** B

<details><summary>Solution</summary>

$$f(3x) - f(x) = x$$ ...... (1)

$$x \to {x \over 3}$$

$$f(x) - f\left( {{x \over 3}} \right) = {x \over 3}$$ ....... (2)

Again $$x \to {x \over 3}$$

$$f\left( {{x \over 3}} \right) - f\left( {{x \over 9}} \right) = {x \over {{3^2}}}$$ ...... (3)

Similarly

$$f\left( {{x \over {{3^{n - 2}}}}} \right) - f\left( {{x \over {{3^{n - 1}}}}} \right) = {x \over {{3^{n - 1}}}}\,.....\,(n)$$
Adding all these and applying $$n \to \infty $$

$$\mathop {\lim }\limits_{n \to \infty } \left( {f(3x) - f\left( {{x \over {{3^{n - 1}}}}} \right)} \right) = x\left( {1 + {1 \over 3} + {1 \over {{3^2}}}\, + \,....} \right)$$

$$f(3x) - f(0) = {{3x} \over 2}$$

Putting $$x = {8 \over 3}$$

$$f(8) - f(0) = 4$$

$$ \Rightarrow f(0) = 3$$

Putting $$x = {{14} \over 3}$$

$$f(14) - 3 = 7 \Rightarrow f(14) = 10$$

</details>

---

### Q115. (JEE MAIN 2022 · medium)

If the function $$f(x) = \left\{ {\matrix{
   {{{{{\log }_e}(1 - x + {x^2}) + {{\log }_e}(1 + x + {x^2})} \over {\sec x - \cos x}}} & , & {x \in \left( {{{ - \pi } \over 2},{\pi  \over 2}} \right) - \{ 0\} }  \cr 
   k & , & {x = 0}  \cr 

 } } \right.$$ is continuous at x = 0, then k is equal to:

A. 1
B. $$-$$1
C. e
D. 0

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   {{{{{\log }_e}(1 - x + {x^2}) + {{\log }_e}(1 + x + {x^2})} \over {\sec x - \cos x}}} & , & {x \in \left( {{{ - \pi } \over 2},{\pi  \over 2}} \right) - \{ 0\} }  \cr 
   k & , & {x = 0}  \cr 

 } } \right.$$

for continuity at $$x = 0$$

$$\mathop {\lim }\limits_{x \to 0} f(x) = k$$

$$\therefore$$ $$k = \mathop {\lim }\limits_{x \to 0} {{{{\log }_e}({x^4} + {x^2} + 1)} \over {\sec x - \cos x}}\left( {{0 \over 0}\,\mathrm{form}} \right)$$

$$ = \mathop {\lim }\limits_{x \to 0} {{\cos x{{\log }_e}({x^4} + {x^2} + 1)} \over {{{\sin }^2}x}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{{{\log }_e}({x^4} + {x^2} + 1)} \over {{x^2}}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{\ln (1 + {x^2} + {x^4})} \over {{x^2} + {x^4}}}\,.\,{{{x^2} + {x^4}} \over {{x^2}}}$$

$$ = 1$$

</details>

---

### Q116. (JEE MAIN 2022 · medium)

If $$f(x) = \left\{ {\matrix{
   {x + a} & , & {x \le 0}  \cr 
   {|x - 4|} & , & {x > 0}  \cr 

 } } \right.$$ and $$g(x) = \left\{ {\matrix{
   {x + 1} & , & {x < 0}  \cr 
   {{{(x - 4)}^2} + b} & , & {x \ge 0}  \cr 

 } } \right.$$ are continuous on R, then $$(gof)(2) + (fog)( - 2)$$ is equal to :

A. $$-$$10
B. 10
C. 8
D. $$-$$8

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   {x + a} & , & {x \le 0}  \cr 
   {|x - 4|} & , & {x > 0}  \cr 

 } } \right.$$ and $$g(x) = \left\{ {\matrix{
   {x + 1} & , & {x $$\because$$ $$f(x)$$ and $$g(x)$$ are continuous on R

$$\therefore$$ $$a = 4$$ and $$b = 1 - 16 =  - 15$$

then $$(gof)(2) + (fog)( - 2)$$

$$ = g(2) + f( - 1)$$

$$ =  - 11 + 3 =  - 8$$

</details>

---

### Q117. (JEE MAIN 2022 · medium)

Let $$f(x) = \left\{ {\matrix{
   {{x^3} - {x^2} + 10x - 7,} & {x \le 1}  \cr 
   { - 2x + {{\log }_2}({b^2} - 4),} & {x > 1}  \cr 

 } } \right.$$.

Then the set of all values of b, for which f(x) has maximum value at x = 1, is :

A. ($$-$$6, $$-$$2)
B. (2, 6)
C. $$[ - 6, - 2) \cup (2,6]$$
D. $$\left[ {-\sqrt 6 , - 2} \right) \cup \left( {2,\sqrt 6 } \right]$$

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   {{x^3} - {x^2} + 10x - 7,} & {x \le 1}  \cr 
   { - 2x + {{\log }_2}({b^2} - 4),} & {x > 1}  \cr 

 } } \right.$$

If $$f(x)$$ has maximum value at $$x = 1$$ then $$f(1 + ) \le f(1)$$

$$ - 2 + {\log _2}({b^2} - 4) \le 1 - 1 + 10 - 7$$

$${\log _2}({b^2} - 4) \le 5$$

$$0 (i) $${b^2} - 4 > 0 \Rightarrow b \in ( - \infty , - 2) \cup (2,\infty )$$

(ii) $${b^2} - 36 \le 0 \Rightarrow b \in [ - 6,6]$$

Intersection of above two sets

$$b \in [ - 6, - 2) \cup (2,6]$$

</details>

---

### Q118. (JEE MAIN 2022 · medium)

$$\lim\limits_{x \rightarrow \frac{\pi}{4}} \frac{8 \sqrt{2}-(\cos x+\sin x)^{7}}{\sqrt{2}-\sqrt{2} \sin 2 x}$$ is equal to

A. 14
B. 7
C. 14$$\sqrt2$$
D. 7$$\sqrt2$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{8\sqrt 2  - {{(\cos x + \sin x)}^7}} \over {\sqrt 2  - \sqrt 2 \sin 2x}}\,\,\,\,\,\,\,\,\,\,\,\,\,\,\left( {{0 \over 0}\,\mathrm{form}} \right)$$

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 4}} {{ - 7{{(\cos x + \sin x)}^6}( - \sin x + \cos x)} \over { - 2\sqrt 2 \cos 2x}}$$ using $$\mathrm{L-H}$$ Rule

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 4}} {{56(\cos x - \sin x)} \over {2\sqrt 2 \cos 2x}}\,\,\left( {{0 \over 0}} \right)$$

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 4}} {{ - 56(\sin x + \cos x)} \over { - 4\sqrt 2 \sin 2x}}$$ using $$\mathrm{L-H}$$ Rule

$$ = 7\sqrt 2 \,.\,\sqrt 2  = 14$$

</details>

---

### Q119. (JEE MAIN 2022 · medium)

If $$\mathop {\lim }\limits_{n \to \infty } \left( {\sqrt {{n^2} - n - 1}  + n\alpha  + \beta } \right) = 0$$, then $$8(\alpha+\beta)$$ is equal to :

A. 4
B. $$-$$8
C. $$-$$4
D. 8

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \alpha } \left( {\sqrt {{n^2} - n - 1}  + n\alpha  + \beta } \right) = 0$$

[ This limit will be zero when $$\alpha$$  0 then overall limit will be $$\infty $$. ]

$$ \Rightarrow \mathop {\lim }\limits_{n \to \alpha } {{\left( {\sqrt {{n^2} - n - 1}  + n\alpha  + \beta } \right)\left( {\sqrt {{n^2} - n - 1}  - \left( {n\alpha  + \beta } \right)} \right)} \over {\sqrt {{n^2} - n - 1}  - \left( {n\alpha  + \beta } \right)}} = 0$$

$$ \Rightarrow \mathop {\lim }\limits_{n \to \alpha } {{\left( {{n^2} - n - 1} \right) - {{\left( {n\alpha  + \beta } \right)}^2}} \over {\sqrt {{n^2} - n - 1}  - \left( {n\alpha  + \beta } \right)}} = 0$$

$$ \Rightarrow \mathop {\lim }\limits_{n \to \alpha } {{{n^2} - n - 1 - {n^2}{\alpha ^2} - 2n\alpha\beta  - {\beta ^2}} \over {\sqrt {{n^2} - n - 1}  - \left( {n\alpha  + \beta } \right)}} = 0$$

$$ \Rightarrow \mathop {\lim }\limits_{n \to \alpha } {{{n^2}\left( {1 - {\alpha ^2}} \right) - n\left( {1 + 2\alpha \beta } \right) - \left( {1 + {\beta ^2}} \right)} \over {\sqrt {{n^2} - n - 1}  - \left( {n\alpha  + \beta } \right)}}$$

Here power of "n" in the numerator is 2 and power of "n" in the denominator  is 1.

To get the value of limit equal to zero power of "n" should be equal in both numerator and denominator, otherwise value of limit will be infinite ($$\infty $$).

$$\therefore$$ Coefficient of n^{2} should be 0 in this case.

$$\therefore$$ $$1 - {\alpha ^2} = 0$$

$$ \Rightarrow \alpha  = \, \pm \,1$$

But $$\alpha$$ should be $$\therefore$$ $$\alpha  = \, + \,1$$ not possible

$$\therefore$$ $$\alpha  =  - 1$$.

$$ \Rightarrow \mathop {\lim }\limits_{n \to \alpha } {{0 - n\left( {1 + 2\alpha \beta } \right) - \left( {1 + \beta } \right)} \over {n\left[ {\sqrt {1 - {1 \over n} - {1 \over {{n^2}}}}  - \alpha  - {\beta  \over n}} \right]}} = 0$$

Divide numerator and denominator by n then we get,

$$ \Rightarrow \mathop {\lim }\limits_{n \to \alpha } {{ - \left( {1 + 2\alpha \beta } \right) - {{(1 + \beta )} \over n}} \over {\sqrt {1 - {1 \over n} - {1 \over {{n^2}}}}  - \alpha  - {\beta  \over n}}} = 0$$

$$ \Rightarrow {{ - \left( {1 + 2\alpha \beta } \right) - 0} \over {\sqrt {1 - 0 - 0}  - \alpha  - 0}} = 0$$

$$ \Rightarrow {{ - \left( {1 + 2\alpha \beta } \right)} \over {1 - \alpha }} = 0$$

$$ \Rightarrow  - \left( {1 + 2\alpha \beta } \right) = 0$$

$$ \Rightarrow 1 + 2\alpha \beta  = 0$$

$$ \Rightarrow 2\alpha \beta  =  - 1$$

$$ \Rightarrow \beta  =  - {1 \over {2\alpha }} =  - {1 \over {2( - 1)}} = {1 \over 2}$$

$$\therefore$$ $$8\left( {\alpha  + \beta } \right)$$

$$ = 8\left( { - 1 + {1 \over 2}} \right)$$

$$ = 8 \times  - {1 \over 2}$$

$$ =  - 4$$

</details>

---

### Q120. (JEE MAIN 2022 · medium)

The value of $$\mathop {\lim }\limits_{x \to 1} {{({x^2} - 1){{\sin }^2}(\pi x)} \over {{x^4} - 2{x^3} + 2x - 1}}$$ is equal to:

A. $${{{\pi ^2}} \over 6}$$
B. $${{{\pi ^2}} \over 3}$$
C. $${{{\pi ^2}} \over 2}$$
D. $$\pi$$^{2}

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 1} {{({x^2} - 1){{\sin }^2}(\pi x)} \over {{x^4} - 2{x^2} + 2x - 1}}$$

$$ = \mathop {\lim }\limits_{x \to 1} {{({x^2} - 1)si{n^2}(\pi x)} \over {({x^2} - 1){{(x - 1)}^2}}}$$

$$ = \mathop {\lim }\limits_{x \to 1} {{{{\sin }^2}(\pi x)} \over {{{(x - 1)}^2}}}$$

Let $$x = 1 + h$$

$$\therefore$$ when x $$\to$$ 1 then h $$\to$$ 0

$$ = \mathop {\lim }\limits_{h \to 0} {{{{\sin }^2}(\pi (1 + h))} \over {{{(1 + h - 1)}^2}}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{{\sin }^2}(\pi h)} \over {{h^2}}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {\pi ^2} \times {{{{\sin }^2}(\pi h)} \over {{{(\pi h)}^2}}}$$

$$ = {\pi ^2} \times 1$$

$$ = {\pi ^2}$$

</details>

---

### Q121. (JEE MAIN 2022 · hard)

Let f, g : R $$\to$$ R be functions defined by

$$f(x) = \left\{ {\matrix{
   {[x]} & , & {x < 0}  \cr 
   {|1 - x|} & , & {x \ge 0}  \cr 

 } } \right.$$ and $$g(x) = \left\{ {\matrix{
   {{e^x} - x} & , & {x < 0}  \cr 
   {{{(x - 1)}^2} - 1} & , & {x \ge 0}  \cr 

 } } \right.$$ where [x] denote the greatest integer less than or equal to x. Then, the function fog is discontinuous at exactly :

A. one point
B. two points
C. three points
D. four points

**Answer:** B

<details><summary>Solution</summary>

$f(x)=\left\{\begin{array}{ll}{[x],} & x<0 \\ |1-x|, & x \geq 0\end{array}\right.$ and $g(x)= \begin{cases}e^{x}-x, & x<0 \\ (x-1)^{2}-1, & x \geq 0\end{cases}$

$$
f \circ g(x)= \begin{cases}{[g(x)],} & g(x)<0 \\ |1-g(x)|, & g(x) \geq 0\end{cases}
$$

![](https://app-content.cdn.examgoal.net/image/1l99t3fun/ee0d4d39-3197-4ca1-984e-cfb744e32a27/66a131e0-4c78-11ed-b94d-45a8040c2a81/file-1l99t3fuo.png)

$$
=\left\{\begin{array}{cc}
\left|1+x-e^{x}\right|, & x<0 \\
1, & x=0 \\
{\left[(x-1)^{2}-1\right],} & 0 < x < 2 \\
\left|2-(x-1)^{2}\right|, & x \geq 2
\end{array}\right.
$$

So, $x=0,2$ are the two points where fog is discontinuous.

</details>

---

### Q122. (JEE MAIN 2022 · medium)

The value of 

$$\mathop {\lim }\limits_{n \to \infty } 6\tan \left\{ {\sum\limits_{r = 1}^n {{{\tan }^{ - 1}}\left( {{1 \over {{r^2} + 3r + 3}}} \right)} } \right\}$$ is equal to :

A. 1
B. 2
C. 3
D. 6

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } 6\tan \left\{ {\sum\limits_{r = 1}^n {{{\tan }^{ - 1}}\left( {{1 \over {{r^2} + 3r + 3}}} \right)} } \right\}$$

$$ = \mathop {\lim }\limits_{n \to \infty } 6\tan \left\{ {\sum\limits_{r = 1}^n {{{\tan }^{ - 1}}\left( {{{(r + 2) - (r + 1)} \over {1 + (r + 2)(r + 1)}}} \right)} } \right\}$$

$$ = \mathop {\lim }\limits_{n \to \infty } 6\tan \left\{ {\sum\limits_{r = 1}^n {({{\tan }^{ - 1}}(r + 2) - {{\tan }^{ - 1}}(r + 1))} } \right\}$$

$$ = \mathop {\lim }\limits_{n \to \infty } 6\tan \left\{ {{{\tan }^{ - 1}}(n + 2) - {{\tan }^{ - 1}}2} \right\}$$

$$ = 6\tan \left\{ {{\pi  \over 2} - {{\cot }^{ - 1}}\left( {{1 \over 2}} \right)} \right\}$$

$$ = 6\tan \left( {{{\tan }^{ - 1}}\left( {{1 \over 2}} \right)} \right)$$

$$ = 3$$

</details>

---

### Q123. (JEE MAIN 2022 · hard)

Let f : R $$\to$$ R be defined as

$$f(x) = \left[ {\matrix{
   {[{e^x}],} & {x where a, b, c $$\in$$ R and [t] denotes greatest integer less than or equal to t. Then, which of the following statements is true?

A. There exists a, b, c $$\in$$ R such that f is continuous on R.
B. If f is discontinuous at exactly one point, then a + b + c = 1
C. If f is discontinuous at exactly one point, then a + b + c $$\ne$$ 1
D. f is discontinuous at at least two points, for any values of a, b and c

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   0 & {x To be continuous at x = 0

a $$-$$ 1 = 0

to be continuous at x = 1

ae $$-$$ 1 = b = b $$-$$ 1 $$\Rightarrow$$ not possible

to be continuous at x = 2

b $$-$$ 1 = $$-$$ c $$\Rightarrow$$ b + c = 1

If a = 1 and b + c = 1 then f(x) is discontinuous at exactly one point.

</details>

---

### Q124. (JEE MAIN 2022 · medium)

Let a be an integer such that $$\mathop {\lim }\limits_{x \to 7} {{18 - [1 - x]} \over {[x - 3a]}}$$ exists, where [t] is greatest integer $$\le$$ t. Then a is equal to :

A. $$-$$6
B. $$-$$2
C. 2
D. 6

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 7} {{18 - [1 - x]} \over {[x - 3a]}}$$ exist & $$a \in I$$.

$$ = \mathop {\lim }\limits_{x \to 7} {{17 - [ - x]} \over {[x] - 3a}}$$ exist

$$RHL = \mathop {\lim }\limits_{x \to {7^ + }} {{17 - [ - x]} \over {[x] - 3a}} = {{25} \over {7 - 3a}}$$ $$\left[ {a \ne {7 \over 3}} \right]$$

$$LHL = \mathop {\lim }\limits_{x \to {7^ - }} {{17 - [ - x]} \over {[x] - 3a}} = {{24} \over {6 - 3a}}$$ $$\left[ {a \ne 2} \right]$$

For limit to exist

$$LHL = RHL$$

$${{25} \over {7 - 3a}} = {{24} \over {6 - 3a}}$$

$$ \Rightarrow {{25} \over {7 - 3a}} = {8 \over {2 - a}}$$

$$\therefore$$ $$a =  - 6$$

</details>

---

### Q125. (JEE MAIN 2022 · hard)

$$\mathop {\lim }\limits_{x \to 0} {{\cos (\sin x) - \cos x} \over {{x^4}}}$$ is equal to :

A. $${1 \over 3}$$
B. $${1 \over 4}$$
C. $${1 \over 6}$$
D. $${1 \over 12}$$

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{\cos (\sin x) - \cos x} \over {{x^4}}} = \mathop {\lim }\limits_{x \to 0} {{2\sin (x + \sin x)\,.\,\sin \left( {{{x - \sin x} \over 2}} \right)} \over {{x^4}}}$$

$$ = \mathop {\lim }\limits_{x \to 0} 2\,.\,\left( {{{\left( {{{x + \sin x} \over 2}} \right)\left( {{{x - \sin x} \over 2}} \right)} \over {{x^4}}}} \right)$$

$$ = \mathop {\lim }\limits_{x \to 0} {1 \over 2}\,.\,\left( {{{\left( {x + x - {{{x^3}} \over {3!}} + {{{x^5}} \over {5!}}...} \right)\left( {x - x + {{{x^3}} \over {3!}}...} \right)} \over {{x^4}}}} \right)$$

$$ = \mathop {\lim }\limits_{x \to 0} {1 \over 2}\,.\,\left( {2 - {{{x^2}} \over {3!}} + {{{x^4}} \over {5!}}...} \right)\left( {{1 \over {3!}} - {{{x^2}} \over {5!}} - 1} \right)$$

$$ = {1 \over 6}$$

</details>

---

### Q126. (JEE MAIN 2022 · medium)

Let f(x) = min {1, 1 + x sin x}, 0 $$\le$$ x $$\le$$ 2$$\pi $$. If m is the number of points, where f is not differentiable and n is the number of points, where f is not continuous, then the ordered pair (m, n) is equal to

A. (2, 0)
B. (1, 0)
C. (1, 1)
D. (2, 1)

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = \min \{ 1,\,1 + x\sin x\} $$, $$0 \le x \le x$$

$$f(x) = \left\{ {\matrix{
   {1,} & {0 \le x Now at $$x = \pi ,\,\,\mathop {\lim }\limits_{x \to {\pi ^ - }} f(x) = 1 = \mathop {\lim }\limits_{x \to {\pi ^ + }} f(x)$$

$$\therefore$$ f(x) is continuous in [0, 2$$\pi$$]

Now, at x = $$\pi$$ $$L.H.D = \mathop {\lim }\limits_{h \to 0} {{f(\pi  - h) - f(\pi )} \over { - h}} = 0$$

$$R.H.D = \mathop {\lim }\limits_{h \to 0} {{f(\pi  + h) - f(\pi )} \over h} = 1 - {{(\pi  + h)\sin \,h - 1} \over h} =  - \pi $$

$$\therefore$$ f(x) is not differentiable at x = $$\pi$$

$$\therefore$$ (m, n) = (1, 0)

</details>

---

### Q127. (JEE MAIN 2022 · medium)

$$\mathop {\lim }\limits_{x \to {1 \over {\sqrt 2 }}} {{\sin ({{\cos }^{ - 1}}x) - x} \over {1 - \tan ({{\cos }^{ - 1}}x)}}$$ is equal to :

A. $$\sqrt 2 $$
B. $$ - \sqrt 2 $$
C. $${1 \over {\sqrt 2 }}$$
D. $$ - {1 \over {\sqrt 2 }}$$

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {1 \over {\sqrt 2 }}} {{\sin ({{\cos }^{ - 1}}x) - x} \over {1 - \tan ({{\cos }^{ - 1}}x)}}$$

Let $${\cos ^{ - 1}}x = t$$

$$ \Rightarrow x = \cos t$$

When $$x \to {1 \over {\sqrt 2 }}$$, then $$t \to {\cos ^{ - 1}}\left( {{1 \over {\sqrt 2 }}} \right) \to {\pi  \over 4}$$

$$\therefore$$ $$\mathop {\lim }\limits_{t \to {\pi  \over 4}} {{\sin t - \cos t} \over {1 - \tan (t)}}$$

$$ = \mathop {\lim }\limits_{t \to {\pi  \over 4}} {{\sin t - \cos t} \over {1 - {{\sin t} \over {\cos t}}}}$$

$$ = \mathop {\lim }\limits_{t \to {\pi  \over 4}} {{(\sin t - \cos t)(\cos t)} \over {(\cos t - \sin t)}}$$

$$ = \mathop {\lim }\limits_{t \to {\pi  \over 4}}  - \cos t$$

$$ =  - \mathop {\lim }\limits_{t \to {\pi  \over 4}} \cos t$$

$$ =  - {1 \over {\sqrt 2 }}$$

</details>

---

### Q128. (JEE MAIN 2022 · hard)

Let f, g : R $$\to$$ R be two real valued functions defined as $$f(x) = \left\{ {\matrix{
   { - |x + 3|} & , & {x < 0}  \cr 
   {{e^x}} & , & {x \ge 0}  \cr 

 } } \right.$$ and $$g(x) = \left\{ {\matrix{
   {{x^2} + {k_1}x} & , & {x < 0}  \cr 
   {4x + {k_2}} & , & {x \ge 0}  \cr 

 } } \right.$$, where k_{1} and k_{2} are real constants. If (gof) is differentiable at x = 0, then (gof) ($$-$$ 4) + (gof) (4) is equal to :

A. $$4({e^4} + 1)$$
B. $$2(2{e^4} + 1)$$
C. $$4{e^4}$$
D. $$2(2{e^4} - 1)$$

**Answer:** D

<details><summary>Solution</summary>

$$\because$$ gof is differentiable at x = 0

So R.H.D = L.H.D

$${d \over {dx}}(4{e^x} + {k_2}) = {d \over {dx}}\left( {{{( - |x + 3|)}^2} - {k_1}|x + 3|} \right)$$

$$ \Rightarrow 4 = 6 - {k_1} \Rightarrow {k_1} = 2$$

Also $$f(f({0^ + })) = g(f({0^ - }))$$

$$ \Rightarrow 4 + {k_2} = 9 - 3{k_1} \Rightarrow {k_2} =  - 1$$

Now $$g(f( - 4)) + g(f(4))$$

$$ = g( - 1) + g({e^4}) = (1 - {k_1}) + (4{e^4} + {k_2})$$

$$ = 4{e^4} - 2$$

$$ = 2(2{e^4} - 1)$$

</details>

---

### Q129. (JEE MAIN 2022 · medium)

$$\mathop {\lim }\limits_{x \to {\pi  \over 2}} \left( {{{\tan }^2}x\left( {{{(2{{\sin }^2}x + 3\sin x + 4)}^{{1 \over 2}}} - {{({{\sin }^2}x + 6\sin x + 2)}^{{1 \over 2}}}} \right)} \right)$$ is equal to

A. $${1 \over {12}}$$
B. $$-$$$${1 \over {18}}$$
C. $$-$$$${1 \over {12}}$$
D. $${1 \over {6}}$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {\pi  \over 2}} {\tan ^2}x\left\{ {\sqrt {2{{\sin }^2}x + 3\sin x + 4}  - \sqrt {{{\sin }^2}x + 6\sin x + 2} } \right\}$$

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 2}} {{{{\tan }^2}x({{\sin }^2}x - 3\sin x + 2)} \over {\sqrt {2{{\sin }^2}x + 3\sin x + 4}  + \sqrt {{{\sin }^2}x + 6\sin x + 2} }}$$

$$ = {1 \over 6}\mathop {\lim }\limits_{x \to {\pi  \over 2}} {{(1 - \sin x)(2 - \sin x)} \over {{{\cos }^2}x}}\,.\,{\sin ^2}x$$

$$ = {1 \over 6}\mathop {\lim }\limits_{x \to {\pi  \over 2}} {{(2 - \sin x){{\sin }^2}x} \over {1 + \sin x}}$$

$$ = {1 \over {12}}$$

</details>

---

### Q130. (JEE MAIN 2022 · medium)

Let f(x) be a polynomial function such that $$f(x) + f'(x) + f''(x) = {x^5} + 64$$. Then, the value of $$\mathop {\lim }\limits_{x \to 1} {{f(x)} \over {x - 1}}$$ is equal to:

A. $$-$$15
B. $$-$$60
C. 60
D. 15

**Answer:** A

<details><summary>Solution</summary>

Given, $$f(x) + f'(x) + f''(x) = {x^5} + 64$$ .........(i)

$\Rightarrow f(x)$ is a polynomial in $x$ whose degree is 5.

Let $$f(x) = {x^5} + a{x^4} + b{x^3} + c{x^2} + dx + e$$

$$f'(x) = 5{x^4} + 4a{x^3} + 3b{x^2} + 2cx + d$$

$$f''(x) = 20{x^3} + 12a{x^2} + 6bx + 2c$$

On substituting the value of $f(x), f^{\prime}(x)$ and $f^{\prime \prime}(x)$ in Eq. (i), we get

$${x^5}+(a + 5){x^4} + (b + 4a + 20){x^3} + (c + 3b + 12a){x^2} + (d + 2c + 6b)x + e + d + 2c = {x^5} + 64$$

Now, equating the coefficient, we get

$$ \Rightarrow a + 5 = 0$$

$$b + 4a + 20 = 0$$

$$c + 3b + 12a = 0$$

$$d + 2c + 6b = 0$$

$$e + d + 2c = 64$$

$$\therefore$$ $$a =  - 5,\,b = 0,\,c = 60,\,d =  - 120,\,e = 64$$

$$\therefore$$ $$f(x) = {x^5} - 5{x^4} + 60{x^2} - 120x + 64$$

Now, $$\mathop {\lim }\limits_{x \to 1} {{{x^5} - 5{x^4} + 60{x^2} - 120x + 64} \over {x - 1}}$$ is ($${0 \over 0}$$ form)

By L' Hospital rule

$$\mathop {\lim }\limits_{x \to 1} {{5{x^4} - 20{x^3} + 120x - 120} \over 1}$$

$$ =  - 15$$

</details>

---

### Q131. (JEE MAIN 2022 · medium)

Let $$f(x) = \left\{ {\matrix{
   {{{\sin (x - [x])} \over {x - [x]}}} & {,\,x \in ( - 2, - 1)}  \cr 
   {\max \{ 2x,3[|x|]\} } & {,\,|x| where [t] denotes greatest integer $$\le$$ t. If m is the number of points where $$f$$ is not continuous and n is the number of points where $$f$$ is not differentiable, then the ordered pair (m, n) is :

A. (3, 3)
B. (2, 4)
C. (2, 3)
D. (3, 4)

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   {{{\sin (x - [x])} \over {x[x]}}} & , & {x \in ( - 2, - 1)}  \cr 
   {\max \{ 2x,3[|x|]\} } & , & {|x| $$f(x) = \left\{ {\matrix{
   {{{\sin (x + 2)} \over {x + 2}}} & , & {x \in ( - 2, - 1)}  \cr 
   0 & , & {x \in ( - 1,0]}  \cr 
   {2x} & , & {x \in (0,1)}  \cr 
   1 & , & {otherwise}  \cr 

 } } \right.$$

It clearly shows that f(x) is discontinuous

At x = $$-$$1, 1 also non differentiable

and at $$x = 0$$, $$L.H.D = \mathop {\lim }\limits_{h \to 0} {{f(0 - h) - f(0)} \over { - h}} = 0$$

$$R.H.D = \mathop {\lim }\limits_{h \to 0} {{f(0 + h) - f(0)} \over h} = 2$$

$$\therefore$$ f(x) is not differentiable at x = 0

$$\therefore$$ m = 2, n = 3

</details>

---

### Q132. (JEE MAIN 2022 · hard)

If $$[t]$$ denotes the greatest integer $$\leq t$$, then the number of points, at which the function $$f(x)=4|2 x+3|+9\left[x+\frac{1}{2}\right]-12[x+20]$$ is not differentiable in the open interval $$(-20,20)$$, is __________.


**Answer:** 79

<details><summary>Solution</summary>

$f(x)=4|2 x+3|+9\left[x+\frac{1}{2}\right]-12[x+20]$

$$
=4|2 x+3|+9\left[x+\frac{1}{2}\right]-12[x]-240
$$

$f(x)$ is non differentiable at $x=-\frac{3}{2}$

and $f(x)$ is discontinuous at $\{-19,-18, \ldots ., 18,19\}$ 

as well as $\left\{-\frac{39}{2},-\frac{37}{2}, \ldots,-\frac{3}{2},-\frac{1}{2}, \frac{1}{2}, \ldots, \frac{39}{2}\right\}$, 

at same point they are also non differentiable

$$
\begin{aligned}
\therefore & \text { Total number of points of non differentiability } \\
&=39+40 \\
&=79
\end{aligned}
$$

</details>

---

### Q133. (JEE MAIN 2022 · hard)

Let $$f:[0,1] \rightarrow \mathbf{R}$$ be a twice differentiable function in $$(0,1)$$ such that $$f(0)=3$$ and $$f(1)=5$$. If the line $$y=2 x+3$$ intersects the graph of $$f$$ at only two distinct points in $$(0,1)$$, then the least number of points $$x \in(0,1)$$, at which $$f^{\prime \prime}(x)=0$$, is ____________.


**Answer:** 2

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7rb5odf/8441c3d2-e56e-4faa-a526-4c7b6253ae3c/ed702f30-2e7f-11ed-8702-156c00ced081/file-1l7rb5odg.png)

If a graph cuts $$y = 2x + 5$$ in (0, 1) twice then its concavity changes twice.

$$\therefore$$ $$f'(x) = 0$$ at at least two points.

</details>

---

### Q134. (JEE MAIN 2022 · medium)

$$\lim\limits_{x \rightarrow 0}\left(\frac{(x+2 \cos x)^{3}+2(x+2 \cos x)^{2}+3 \sin (x+2 \cos x)}{(x+2)^{3}+2(x+2)^{2}+3 \sin (x+2)}\right)^{\frac{100}{x}}$$ is equal to ___________.


**Answer:** 1

<details><summary>Solution</summary>

Let $$x + 2\cos x = a$$

$$x + 2 = b$$

as $$x \to 0$$, $$a \to 2$$ and $$b \to 2$$

$$\mathop {\lim }\limits_{x \to 0} {\left( {{{{a^3} + 2{a^2} + 3\sin a} \over {{b^3} + 2{b^2} + 3\sin b}}} \right)^{{{100} \over x}}}$$

$$ = {e^{\mathop {\lim }\limits_{x \to 0} \,.\,{{100} \over x}\,.\,{{({a^3} - {b^3}) + 2({a^2} - {b^2}) + 3(\sin a - \sin b)} \over {{b^3} + 2{b^2} + 3\sin b}}}}$$

$$\because$$ $$\mathop {\lim }\limits_{x \to 0} {{a - b} \over x} = \mathop {\lim }\limits_{x \to 0} {{2(\cos x - 1)} \over x} = 0$$

$$ = {e^0}$$

$$ = 1$$

</details>

---

### Q135. (JEE MAIN 2022 · hard)

Let $$f(x)=\left\{\begin{array}{l}\left|4 x^{2}-8 x+5\right|, \text { if } 8 x^{2}-6 x+1 \geqslant 0 \\ {\left[4 x^{2}-8 x+5\right], \text { if } 8 x^{2}-6 x+1<0,}\end{array}\right.$$ where $$[\alpha]$$ denotes the greatest integer less than or equal to $$\alpha$$. Then the number of points in $$\mathbf{R}$$ where $$f$$ is not differentiable is ___________.


**Answer:** 3

<details><summary>Solution</summary>

$f(x)= \begin{cases}\left|4 x^{2}-8 x+5\right|, & \text { if } 8 x^{2}-6 x+1 \geq 0 \\ {\left[4 x^{2}-8 x+5\right],} & \text { if } 8 x^{2}-6 x+1<0\end{cases}$

$$
= \begin{cases}4 x^{2}-8 x+5, & \text { if } x \in\left[-\infty, \frac{1}{4}\right] \cup\left[\frac{1}{2}, \infty\right) \\ {\left[4 x^{2}-8 x+5\right]} & \text { if } x \in\left(\frac{1}{4}, \frac{1}{2}\right)\end{cases}
$$

$$f(x)=\left\{\begin{array}{cc}
4 x^2-8 x+5 & \text { if } x \in\left(-\infty, \frac{1}{4}\right] \cup\left[\frac{1}{2}, \infty\right) \\
3 & x \in\left(\frac{1}{4}, \frac{2-\sqrt{2}}{2}\right) \\
2 & x \in\left[\frac{2-\sqrt{2}}{2}, \frac{1}{2}\right)
\end{array}\right.$$

![](https://app-content.cdn.examgoal.net/image/1l97st8z9/f16176cf-a04a-4df8-9ae6-30f66a17f773/b9ee7e50-4b5d-11ed-bfde-e1cb3fafe700/file-1l97st8za.png)

$\therefore \quad$ Non-diff at $x=\frac{1}{4}, \frac{2-\sqrt{2}}{2}, \frac{1}{2}$

</details>

---

### Q136. (JEE MAIN 2022 · hard)

Suppose $$\mathop {\lim }\limits_{x \to 0} {{F(x)} \over {{x^3}}}$$ exists and is equal to L, where

$$F(x) = \left| {\matrix{
   {a + \sin {x \over 2}} & { - b\cos x} & 0  \cr 
   { - b\cos x} & 0 & {a + \sin {x \over 2}}  \cr 
   0 & {a + \sin {x \over 2}} & { - b\cos x}  \cr 

 } } \right|$$.

Then, $$-$$112 L is equal to ___________.


**Answer:** 14

<details><summary>Solution</summary>

Given,

$$F(x) = \left| {\matrix{
   {a + \sin {x \over 2}} & { - b\cos x} & 0  \cr 
   { - b\cos x} & 0 & {a + \sin {x \over 2}}  \cr 
   0 & {a + \sin {x \over 2}} & { - b\cos x}  \cr 

 } } \right|$$

$$ = \left( {a + \sin {x \over 2}} \right)\left( { - {{\left( {a + \sin {x \over 2}} \right)}^2}} \right) + b\cos x \times {b^2}{\cos ^2}x$$

$$ =  - {\left( {a + \sin {x \over 2}} \right)^3} - {b^3}{\cos ^3}x$$

Now,

$$\mathop {\lim }\limits_{x \to 0} {{F(x)} \over {{x^3}}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{ - {{\left( {a + \sin {x \over 2}} \right)}^3} - {b^3}{{\cos }^3}x} \over {{x^3}}}$$

Given limit exists, it only possible when a = 0 and b = 0.

$$ = \mathop {\lim }\limits_{x \to 0} {{ - {{\left( {\sin {x \over 2}} \right)}^3}} \over {{x^3}}}$$

$$ = \mathop {\lim }\limits_{x \to 0}  - {\left( {{1 \over 2} \times \left( {{{\sin {x \over 2}} \over {{x \over 2}}}} \right)} \right)^3}$$

$$ = \mathop {\lim }\limits_{x \to 0}  - {\left( {{1 \over 2}} \right)^3} \times {\left( {{{\sin {x \over 2}} \over {{x \over 2}}}} \right)^3}$$

$$ =  - {1 \over 8} \times 1 = L$$

$$\therefore$$ $$ - 112L =  - 112 \times  - {1 \over 8} = 14$$

</details>

---

### Q137. (JEE MAIN 2022 · medium)

If $$\mathop {\lim }\limits_{x \to 1} {{\sin (3{x^2} - 4x + 1) - {x^2} + 1} \over {2{x^3} - 7{x^2} + ax + b}} =  - 2$$, then the value of (a $$-$$ b) is equal to ___________.


**Answer:** 11

<details><summary>Solution</summary>

$$
\begin{aligned}
& \lim _{x \rightarrow 1} \frac{\left(\frac{\sin \left(3 x^{2}-4 x+1\right)}{3 x^{2}-4 x+1}\right)\left(3 x^{2}-4 x+1\right)-x^{2}+1}{2 x^{3}-7 x^{2}+a x+b}=-2 \\\\
\Rightarrow & \lim _{x \rightarrow 1} \frac{3 x^{2}-4 x+1-x^{2}+1}{2 x^{3}-7 x^{2}+a x+b}=-2 \\\\
\Rightarrow & \lim _{x \rightarrow 1} \frac{2(x-1)^{2}}{2 x^{3}-7 x^{2}+a x+b}=-2
\end{aligned}
$$

So $f(x)=2 x^{3}-7 x^{2}+a x+b=0$ has $x=1$ as repeated root, therefore $f(1)=0$ and $f^{\prime}(1)=0$ gives

$$
a+b+5 \text { and } a=8
$$

So, $a-b=11$

</details>

---

### Q138. (JEE MAIN 2022 · hard)

Let [t] denote the greatest integer $$\le$$ t and {t} denote the fractional part of t. The integral value of $$\alpha$$ for which the left hand limit of the function

$$f(x) = [1 + x] + {{{\alpha ^{2[x] + {\{x\}}}} + [x] - 1} \over {2[x] + \{ x\} }}$$ at x = 0 is equal to $$\alpha  - {4 \over 3}$$, is _____________.


**Answer:** 3

<details><summary>Solution</summary>

$$f(x) = [1 + x] + {{{a^{2[x] + \{ x\} }} + [x] - 1} \over {2[x] + \{ x\} }}$$

$$\mathop {\lim }\limits_{x \to {0^ - }} f(x) = \alpha  - {4 \over 3}$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to {0^ - }} 1 + [x] + {{{\alpha ^{x + [x]}} + [x] - 1} \over {x + [x]}} = \alpha  - {4 \over 3}$$

$$ \Rightarrow \mathop {\lim }\limits_{h \to {0^ - }} 1 - 1 + {{{\alpha ^{ - h - 1}} - 1 - 1} \over { - h - 1}} = \alpha  - {4 \over 3}$$

$$\therefore$$ $${{{\alpha ^{ - 1}} - 2} \over { - 1}} = \alpha  - {4 \over 3}$$

$$ \Rightarrow 3{\alpha ^2} - 10\alpha  + 3 = 0$$

$$\therefore$$ $$\alpha  = 3$$ or $${1 \over 3}$$

$$\because$$ $$\alpha$$ in integer, hence $$\alpha$$ = 3

</details>

---

### Q139. (JEE MAIN 2022 · hard)

Let $$f(x) = \left[ {2{x^2} + 1} \right]$$ and $$g(x) = \left\{ {\matrix{
   {2x - 3,} & {x < 0}  \cr 
   {2x + 3,} & {x \ge 0}  \cr 

 } } \right.$$, where [t] is the greatest integer $$\le$$ t. Then, in the open interval ($$-$$1, 1), the number of points where fog is discontinuous is equal to ______________.


**Answer:** 62

<details><summary>Solution</summary>

$$
\mathrm{f}(\mathrm{g}(\mathrm{x}))=\left[2 \mathrm{~g}^2(\mathrm{x})\right]+1
$$

$$
=\left\{\begin{array}{l}
{\left[2(2 x-3)^2\right]+1 ; x<0} \\
{\left[2(2 x+3)^2\right]+1 ; x \geq 0}
\end{array}\right.
$$

$\therefore$ fog is discontinuous whenever $2(2 x-3)^2$ or $2(2 x+3)^2$ belongs to integer except $x=0$

$\therefore 62$ points of discontinuity.

</details>

---

### Q140. (JEE MAIN 2022 · hard)

The number of points where the function

$$f(x) = \left\{ {\matrix{
   {|2{x^2} - 3x - 7|} & {if} & {x \le  - 1}  \cr 
   {[4{x^2} - 1]} & {if} & { - 1 [t] denotes the greatest integer $$\le$$ t, is discontinuous is _____________.


**Answer:** 7

<details><summary>Solution</summary>

$\because f(-1)=2$ and $f(1)=3$

For $x \in(-1,1),\left(4 x^{2}-1\right) \in[-1,3)$

hence $f(x)$ will be discontinuous at $x=1$ and also

whenever $4 x^{2}-1=0,1$ or 2

$$
\Rightarrow x=\pm \frac{1}{2}, \pm \frac{1}{\sqrt{2}} \text { and } \pm \frac{\sqrt{3}}{2}
$$

So there are total 7 points of discontinuity.

</details>

---

### Q141. (JEE ADVANCED 2022 · medium)

If

$$
\beta=\lim \limits_{x \to 0} \frac{e^{x^{3}}-\left(1-x^{3}\right)^{\frac{1}{3}}+\left(\left(1-x^{2}\right)^{\frac{1}{2}}-1\right) \sin x}{x \sin ^{2} x},
$$

then the value of $6 \beta$ is ___________.


**Answer:** 5

<details><summary>Solution</summary>

Given,

$$\beta  = \mathop {\lim }\limits_{x \to 0} {{{e^{{x^3}}} - {{(1 - {x^3})}^{{1 \over 3}}} + ({{(1 - {x^2})}^{{1 \over 2}}} - 1)\sin x} \over {x{{\sin }^2}x}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{(1 + {x^3}\, + \,...) - \left( {1 - {{{x^3}} \over 3}\, + \,...} \right) + \left( {\left( {1 - {1 \over 2}{x^2}\, + \,...} \right) - 1} \right)x} \over {x\,.\,{{{{\sin }^2}x} \over {{x^2}}}\,.\,{x^2}}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{\left( {{x^3} + {{{x^3}} \over 3} - {{{x^3}} \over 2}} \right) + {x^4}(......)} \over {{x^3}}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{{x^3}\left( {1 + {1 \over 3} - {1 \over 2}} \right)} \over {{x^3}}}$$ [Neglecting higher power of x]

$$ = 1 + {1 \over 3} - {1 \over 2} = {5 \over 6}$$

$$\therefore$$ $$6\beta  = 6 \times {5 \over 6} = 5$$

</details>

---

### Q142. (JEE ADVANCED 2022 · hard)

Let $$\alpha$$ be a positive real number. Let $$f: \mathbb{R} \rightarrow \mathbb{R}$$ and $$g:(\alpha, \infty) \rightarrow \mathbb{R}$$ be the functions defined by

$$
f(x)=\sin \left(\frac{\pi x}{12}\right) \quad \text { and } \quad g(x)=\frac{2 \log _{\mathrm{e}}(\sqrt{x}-\sqrt{\alpha})}{\log _{\mathrm{e}}\left(e^{\sqrt{x}}-e^{\sqrt{\alpha}}\right)} .
$$

Then the value of $$\lim \limits_{x \rightarrow \alpha^{+}} f(g(x))$$ is


**Answer:** 0.49TO0.51

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {\alpha ^ + }} f(g(x)) = f\left( {\mathop {\lim }\limits_{x \to {\alpha ^ + }} g(x)} \right)$$ [As $$f(x)$$ is continuous function so we can write this]

Now,

$$\mathop {\lim }\limits_{x \to {\alpha ^ + }} g(x)$$

$$ = \mathop {\lim }\limits_{x \to {\alpha ^ + }} {{2{{\log }_e}(\sqrt x  - \sqrt \alpha  )} \over {{{\log }_e}\left( {{e^{\sqrt x }} - {e^{\sqrt \alpha  }}} \right)}}$$

$$ = \mathop {\lim }\limits_{x \to {\alpha ^ + }} {{2{{\log }_e}(\sqrt x  - \sqrt \alpha  )} \over {{{\log }_e}\left( {{e^{\sqrt \alpha  }}\left( {{{{e^{\sqrt x }}} \over {{e^{\sqrt \alpha  }}}} - 1} \right)} \right)}}$$

$$ = \mathop {\lim }\limits_{x \to {\alpha ^ + }} {{2{{\log }_e}(\sqrt x  - \sqrt \alpha  )} \over {{{\log }_e}\left[ {{e^{\sqrt \alpha  }}({e^{\sqrt x  - \sqrt \alpha  }} - 1)} \right]}}$$

$$ = \mathop {\lim }\limits_{x \to {\alpha ^ + }} {{2{{\log }_e}(\sqrt x  - \sqrt \alpha  )} \over {{{\log }_e}{e^{\sqrt \alpha  }} + {{\log }_e}({e^{\sqrt x  - \sqrt \alpha  }} - 1)}}$$

$$ = \mathop {\lim }\limits_{x \to {\alpha ^ + }} {{2{{\log }_e}(\sqrt x  - \sqrt \alpha  )} \over {\sqrt \alpha   + {{\log }_e}\left[ {{{{e^{\sqrt x  - \sqrt \alpha  }} - 1} \over {(\sqrt x  - \sqrt \alpha  )}} \times (\sqrt x  - \sqrt \alpha  )} \right]}}$$

$$ = \mathop {\lim }\limits_{x \to {\alpha ^ + }} {{2{{\log }_e}(\sqrt x  - \sqrt \alpha  )} \over {\sqrt \alpha   + {{\log }_e}\left[ {\mathop {\lim }\limits_{x \to {\alpha ^ + }} \left( {{{{e^{\sqrt x  - \sqrt \alpha  }} - 1} \over {(\sqrt x  - \sqrt \alpha  )}} \times (\sqrt x  - \sqrt \alpha  )} \right)} \right]}}$$

$$ = \mathop {\lim }\limits_{x \to {\alpha ^ + }} {{2{{\log }_e}(\sqrt x  - \sqrt \alpha  )} \over {\sqrt \alpha   + {{\log }_e}(1 \times \sqrt x  - \sqrt \alpha  )}}$$ [using $$\mathop {\lim }\limits_{x \to 0} {{{e^2} - 1} \over x} = 1$$]

$$ = \mathop {\lim }\limits_{x \to {\alpha ^ + }} {{2{{\log }_e}(\sqrt x  - \sqrt \alpha  )} \over {\sqrt \alpha   + {{\log }_e}(\sqrt x  - \sqrt \alpha  )}}$$

$$ = \mathop {\lim }\limits_{x \to {\alpha ^ + }} {2 \over {{{\sqrt \alpha  } \over {{{\log }_e}(\sqrt x  - \sqrt \alpha  )}} + 1}}$$

![](https://app-content.cdn.examgoal.net/image/1l7upwekm/4c3bacbb-665d-418a-bf38-8432fd08740d/ee789660-305f-11ed-be02-29ec3fdd6583/file-1l7upwekn.png)

From graph you can see $$\log _e^{{0^ + }} \to \, - \alpha $$

$$\therefore$$ $$\mathop {\lim }\limits_{x \to {\alpha ^ + }} {\log _e}(\sqrt x  - \sqrt \alpha  ) = \log _e^{{0^ + }} =  - \alpha $$

$$ = \mathop {\lim }\limits_{x \to {\alpha ^ + }} {2 \over {{{\sqrt \alpha  } \over { - \alpha }} + 1}}$$

$$ = {2 \over {0 + 1}}$$

$$ = 2$$

$$\therefore$$ $$f\left( {\mathop {\lim }\limits_{x \to {\alpha ^ + }} g(x)} \right) = f(2) = \sin \left( {{{\pi  \times 2} \over {12}}} \right) = \sin {\pi  \over 6} = {1 \over 2}$$

</details>

---

### Q143. (JEE ADVANCED 2022 · hard)

For positive integer $n$, define

$$
f(n)=n+\frac{16+5 n-3 n^{2}}{4 n+3 n^{2}}+\frac{32+n-3 n^{2}}{8 n+3 n^{2}}+\frac{48-3 n-3 n^{2}}{12 n+3 n^{2}}+\cdots+\frac{25 n-7 n^{2}}{7 n^{2}} .
$$

Then, the value of $$\mathop {\lim }\limits_{n \to \infty } f\left( n \right)$$ is equal to :

A. $3+\frac{4}{3} \log _{e} 7$
B. $4-\frac{3}{4} \log _{e}\left(\frac{7}{3}\right)$
C. $4-\frac{4}{3} \log _{e}\left(\frac{7}{3}\right)$
D. $3+\frac{3}{4} \log _{e} 7$

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& f(n)=n+\frac{16+5 n-3 n^{2}}{4 n+3 n^{2}}+\frac{32+n-3 n^{2}}{8 n+3 n^{2}}+\ldots .+\frac{25 n-7 n^{2}}{7 n^{2}} \\\\
& =\left(\frac{16+5 n-3 n^{2}}{4 n+3 n^{2}}+1\right)+\left(\frac{32+n-3 n^{2}}{8 n+3 n^{2}}+1\right)+\ldots \ldots+\left(\frac{25 n-7 n^{2}}{7 n^{2}}+1\right) \\\\
& f(n)=\frac{9 n+16}{4 n+3 n^{2}}+\frac{9 n+32}{8 n+3 n^{2}}+\ldots . .+\frac{25 n}{7 n^{2}} \\\\
& =\sum_{r=1}^{n} \frac{9 n+16 r}{4 r n+3 n^{2}}=\frac{1}{n} \sum_{r=1}^{n} \frac{9+16\left(\frac{r}{n}\right)}{4\left(\frac{r}{n}\right)+3} \\\\
& \lim _{n \rightarrow \infty} f(n)=\int_{0}^{1} \frac{9+16 x}{4 x+3} d x \\\\
& =\int_{0}^{1} \frac{(16 x+12)-3}{4 x+3} d x \\\\
& =\left.\left(4 x-\frac{3}{4} \ln |4 x+3|\right)\right|_{0} ^{1} \\\\
& =4-\frac{3}{4} \ln \frac{7}{3}
\end{aligned}
$$

</details>

---

### Q144. (JEE MAIN 2021 · hard)

If $$\alpha  = \mathop {\lim }\limits_{x \to {\pi  \over 4}} {{{{\tan }^3}x - \tan x} \over {\cos \left( {x + {\pi  \over 4}} \right)}}$$ and $$\beta  = \mathop {\lim }\limits_{x \to 0 } {(\cos x)^{\cot x}}$$ are the roots of the equation, ax^{2} + bx $$-$$ 4 = 0, then the ordered pair (a, b) is :

A. (1, $$-$$3)
B. ($$-$$1, 3)
C. ($$-$$1, $$-$$3)
D. (1, 3)

**Answer:** D

<details><summary>Solution</summary>

$$\alpha  = \mathop {\lim }\limits_{x \to {\pi  \over 4}} {{{{\tan }^3}x - \tan x} \over {\cos \left( {x + {\pi  \over 4}} \right)}};{0 \over 0}$$ form

Using L Hospital rule

$$\alpha  = \mathop {\lim }\limits_{x \to {\pi  \over 4}} {{3{{\tan }^2}x{{\sec }^2}x - {{\sec }^2}x} \over { - \sin \left( {x + {\pi  \over 4}} \right)}}$$

$$\alpha$$ = $$-$$4

$$\beta  = \mathop {\lim }\limits_{x \to 0} {(\cos x)^{\cot x}} = {e^{\mathop {\lim }\limits_{x \to 0} {{(\cos x - 1)} \over {\tan x}}}}$$

$$\beta  = {e^{\mathop {\lim }\limits_{x \to 0} {{ - (1 - \cos x)} \over {{x^2}}}.{{{x^2}} \over {{{\left( {{{\tan x} \over x}} \right)}^x}}}}}$$

$$\beta  = {e^{\mathop {\lim }\limits_{x \to 0} \left( {{{ - 1} \over 2}} \right).{x \over 1}}} = {e^0} \Rightarrow \beta  = 1$$

$$\alpha$$ = $$-$$4; $$\beta$$ = 1

If ax^{2} + bx $$-$$ 4 = 0 are the roots then

16a $$-$$ 4b $$-$$ 4 = 0 & a + b $$-$$ 4 = 0

$$\Rightarrow$$ a = 1 & b = 3

</details>

---

### Q145. (JEE MAIN 2021 · medium)

Let f be any continuous function on [0, 2] and twice differentiable on (0, 2). If f(0) = 0, f(1) = 1 and f(2) = 2, then

A. f''(x) = 0 for all x $$\in$$ (0, 2)
B. f''(x) = 0 for some x $$\in$$ (0, 2)
C. f'(x) = 0 for some x $$\in$$ [0, 2]
D. f''(x) > 0 for all x $$\in$$ (0, 2)

**Answer:** B

<details><summary>Solution</summary>

f(0) = 0, f(1) = 1 and f(2) = 2

Let h(x) = f(x) $$-$$ x

Clearly h(x) is continuous and twice differentiable on (0, 2)

Also, h(0) = h(1) = h(2) = 0

$$\therefore$$ h(x) satisfies all the condition of Rolle's theorem.

$$\therefore$$ there exist C_{1} $$\in$$(0, 1) such that h'(c_{1}) = 0

$$\Rightarrow$$ f'(_{1}) $$-$$ 1 = 0 $$\Rightarrow$$ f'(c_{1}) = 1

also there exist c_{2} $$\in$$(1, 2) such that h'(c_{2}) = 0

$$\Rightarrow$$ f'(c_{2}) = 1

Now, using Rolle's theorem on [c_{1}, c_{2}] for f'(x)

We have f''(c) = 0, c$$\in$$(c_{1}, c_{2})

Hence, f''(x) = 0 for some x$$\in$$(0, 2).

</details>

---

### Q146. (JEE MAIN 2021 · medium)

The function 

$$f(x) = \left| {{x^2} - 2x - 3} \right|\,.\,{e^{\left| {9{x^2} - 12x + 4} \right|}}$$ is not differentiable at exactly :

A. four points
B. three points
C. two points
D. one point

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \left| {(x - 3)(x + 1)} \right|\,.\,{e^{{{(3x - 2)}^2}}}$$

$$f(x) = \left\{ {\matrix{
   {(x - 3)(x + 1).\,{e^{{{(3x - 2)}^2}}}} & ; & {x \in (3,\infty )}  \cr 
   { - (x - 3)(x + 1).\,{e^{{{(3x - 2)}^2}}}} & ; & {x \in [ - 1,3]}  \cr 
   {(x - 3)\,.\,(x + 1).\,{e^{{{(3x - 2)}^2}}}} & ; & {x \in ( - \infty , - 1)}  \cr 

 } } \right.$$

Clearly, non-differentiable at x = $$-$$1 & x = 3.

</details>

---

### Q147. (JEE MAIN 2021 · medium)

If the function 
$$f(x) = \left\{ {\matrix{
   {{1 \over x}{{\log }_e}\left( {{{1 + {x \over a}} \over {1 - {x \over b}}}} \right)} & , & {x < 0}  \cr 
   k & , & {x = 0}  \cr 
   {{{{{\cos }^2}x - {{\sin }^2}x - 1} \over {\sqrt {{x^2} + 1}  - 1}}} & , & {x > 0}  \cr 

 } } \right.$$ is continuous 

at x = 0, then $${1 \over a} + {1 \over b} + {4 \over k}$$ is equal to :

A. $$-$$5
B. 5
C. $$-$$4
D. 4

**Answer:** A

<details><summary>Solution</summary>

If f(x) is continuous at x = 0, RHL = LHL = f(0)

$$\mathop {\lim }\limits_{x \to {0^ + }} f(x) = \mathop {\lim }\limits_{x \to {0^ + }} {{{{\cos }^2}x - {{\sin }^2}x - 1} \over {\sqrt {{x^2} + 1}  - 1}}.{{\sqrt {{x^2} + 1}  + 1} \over {\sqrt {{x^2} + 1}  + 1}}$$ (Rationalisation)

$$\mathop {\lim }\limits_{x \to {0^ + }}  - {{2{{\sin }^2}x} \over {{x^2}}}.\left( {\sqrt {{x^2} + 1}  + 1} \right) =  - 4$$

$$\mathop {\lim }\limits_{x \to {0^ - }} f(x) = \mathop {\lim }\limits_{x \to {0^ - }} {1 \over x}\ln \left( {{{1 + {x \over a}} \over {1 - {x \over b}}}} \right)$$

$$\mathop {\lim }\limits_{x \to {0^ - }} {{\ln \left( {1{x \over a}} \right)} \over {\left( {{x \over a}} \right).\,a}} + {{\ln \left( {1 - {x \over b}} \right)} \over {\left( { - {x \over b}} \right)\,.\,b}}$$$$ = {1 \over a} + {1 \over b}$$

So, $${1 \over a} + {1 \over b} =  - 4 = k$$

$$ \Rightarrow {1 \over a} + {1 \over b} + {4 \over k} =  - 4 - 1 =  - 5$$

</details>

---

### Q148. (JEE MAIN 2021 · medium)

$$\mathop {\lim }\limits_{x \to 0} {{{{\sin }^2}\left( {\pi {{\cos }^4}x} \right)} \over {{x^4}}}$$ is equal to :

A. $${\pi ^2}$$
B. $$2{\pi ^2}$$
C. $$4{\pi ^2}$$
D. $$4\pi $$

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{{{\sin }^2}\left( {\pi {{\cos }^4}x} \right)} \over {{x^4}}}$$

= $$\mathop {\lim }\limits_{x \to 0} {{1 - \cos \left( {2\pi {{\cos }^4}x} \right)} \over {2{x^4}}}$$

= $$\mathop {\lim }\limits_{x \to 0} {{1 - \cos \left( {2\pi  - 2\pi {{\cos }^4}x} \right)} \over {{{\left[ {2\pi (1 - {{\cos }^4}x)} \right]}^2}}}4{\pi ^2}.{{{{\sin }^4}x} \over {2{x^4}}}{\left( {1 + {{\cos }^2}x} \right)^2}$$

$$ = {1 \over 2}.4{\pi ^2}.{1 \over 2}{(2)^2} = 4{\pi ^2}$$

</details>

---

### Q149. (JEE MAIN 2021 · medium)

If $$\mathop {\lim }\limits_{x \to \infty } \left( {\sqrt {{x^2} - x + 1}  - ax} \right) = b$$, then the ordered pair (a, b) is :

A. $$\left( {1,{1 \over 2}} \right)$$
B. $$\left( {1, - {1 \over 2}} \right)$$
C. $$\left( { - 1,{1 \over 2}} \right)$$
D. $$\left( { - 1, - {1 \over 2}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to \infty } \left( {\sqrt {{x^2} - x + 1} } \right) - ax = b$$ ($$\infty$$ $$-$$ $$\infty$$)

Now, $$\mathop {\lim }\limits_{x \to \infty } {{({x^2} - x + 1 - {a^2}{x^2}}) \over {\sqrt {{x^2} - x + 1}  + ax}} = b$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to \infty } {{(1 - {a^2}){x^2} - x + 1} \over {\sqrt {{x^2} - x + 1}  + ax}} = b$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to \infty } {{(1 - {a^2}){x^2} - x + 1} \over {x\left( {\sqrt {1 - {1 \over x} + {1 \over {{x^2}}}}  + a} \right)}} = b$$

$$ \Rightarrow 1 - {a^2} = 0 \Rightarrow a = 1$$

Now, $$\mathop {\lim }\limits_{x \to \infty } {{ - x + 1} \over {x\left( {\sqrt {1 - {1 \over x} + {1 \over {{x^2}}}}  + a} \right)}} = b$$

$$ \Rightarrow {{ - 1} \over {1 + a}} = b \Rightarrow b =  - {1 \over 2}$$

$$(a,b) = \left( {1, - {1 \over 2}} \right)$$

</details>

---

### Q150. (JEE MAIN 2021 · medium)

If $$\alpha$$, $$\beta$$ are the distinct roots of x^{2} + bx + c = 0, then 

$$\mathop {\lim }\limits_{x \to \beta } {{{e^{2({x^2} + bx + c)}} - 1 - 2({x^2} + bx + c)} \over {{{(x - \beta )}^2}}}$$ is equal to :

A. b^{2} + 4c
B. 2(b^{2} + 4c)
C. 2(b^{2} $$-$$ 4c)
D. b^{2} $$-$$ 4c

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to \beta } {{{e^{2({x^2} + bx + c)}} - 1 - 2({x^2} + bx + c)} \over {{{(x - \beta )}^2}}}$$

$$ = \mathop {\lim }\limits_{x \to \beta } {{1\left( {1 + {{2({x^2} + bx + c)} \over {1!}} + {{{2^2}{{({x^2} + bx + c)}^2}} \over {2!}} + ...} \right) - 1 - 2({x^2} + bx + c)} \over {{{(x - \beta )}^2}}}$$

$$ = \mathop {\lim }\limits_{x \to \beta } {{2{{({x^2} + bx + 1)}^2}} \over {{{(x - \beta )}^2}}}$$

$$ = \mathop {\lim }\limits_{x \to \beta } {{2{{(x - \alpha )}^2}{{(x - \beta )}^2}} \over {{{(x - \beta )}^2}}}$$

$$ = 2{(\beta  - \alpha )^2} = 2({b^2} - 4c)$$

</details>

---

### Q151. (JEE MAIN 2021 · hard)

Let [t] denote the greatest integer less than or equal to t. Let 
f(x) = x $$-$$ [x], g(x) = 1 $$-$$ x + [x], and h(x) = min{f(x), g(x)}, x $$\in$$ [$$-$$2, 2]. Then h is :

A. continuous in [$$-$$2, 2] but not differentiable at more than 
four points in ($$-$$2, 2)
B. not continuous at exactly three points in [$$-$$2, 2]
C. continuous in [$$-$$2, 2] but not differentiable at exactly 
three points in ($$-$$2, 2)
D. not continuous at exactly four points in [$$-$$2, 2]

**Answer:** A

<details><summary>Solution</summary>

min{x $$-$$ [x], 1 $$-$$ x + [x]}

h(x) = min{x $$-$$ [x], 1 $$-$$ [x $$-$$ [x])}

 ![](https://imagex.cdn.examgoal.net/1ktkw1azo/6b49c7e3-ee5e-4cbe-ae02-d9b558e4adaa/0fb9da40-15cd-11ec-91e9-c738901c8293/file-1ktkw1azp.jpeg) 

$$\Rightarrow$$ always continuous in [$$-$$2, 2] but not differentiable at 7 points.

</details>

---

### Q152. (JEE MAIN 2021 · medium)

$$\mathop {\lim }\limits_{x \to 2} \left( {\sum\limits_{n = 1}^9 {{x \over {n(n + 1){x^2} + 2(2n + 1)x + 4}}} } \right)$$ is equal to :

A. $${9 \over {44}}$$
B. $${5 \over {24}}$$
C. $${1 \over 5}$$
D. $${7 \over {36}}$$

**Answer:** A

<details><summary>Solution</summary>

$$S = \mathop {\lim }\limits_{x \to 2} \sum\limits_{n = 1}^9 {{x \over {n(n + 1){x^2} + 2(2n + 1)x + 4}}} $$

$$S = \sum\limits_{n = 1}^9 {{2 \over {4({n^2} + 3n + 2)}}}  = {1 \over 2}\sum\limits_{n = 1}^9 {\left( {{1 \over {n + 1}} - {1 \over {n + 2}}} \right)} $$

$$S = {1 \over 2}\left( {{1 \over 2} - {1 \over {11}}} \right) = {9 \over {44}}$$

</details>

---

### Q153. (JEE MAIN 2021 · medium)

The value of 

$$\mathop {\lim }\limits_{x \to 0} \left( {{x \over {\root 8 \of {1 - \sin x}  - \root 8 \of {1 + \sin x} }}} \right)$$ is equal to :

A. 0
B. 4
C. $$-$$4
D. $$-$$1

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} \left( {{x \over {\root 8 \of {1 - \sin x}  - \root 8 \of {1 + \sin x} }}} \right)$$

= $$\mathop {\lim }\limits_{x \to 0} {x \over {\left[ {{{\left( {1 - \sin x} \right)}^{{1 \over 8}}} - {{\left( {1 + \sin x} \right)}^{{1 \over 8}}}} \right]}} \times \left[ {{{{{\left( {1 - \sin x} \right)}^{{1 \over 8}}} + {{\left( {1 + \sin x} \right)}^{{1 \over 8}}}} \over {{{\left( {1 - \sin x} \right)}^{{1 \over 8}}} + {{\left( {1 + \sin x} \right)}^{{1 \over 8}}}}}} \right]$$

= $$\mathop {\lim }\limits_{x \to 0} {{x\left[ {{{\left( {1 - \sin x} \right)}^{{1 \over 8}}} + {{\left( {1 + \sin x} \right)}^{{1 \over 8}}}} \right]} \over {\left[ {{{\left( {1 - \sin x} \right)}^{{1 \over 4}}} - {{\left( {1 + \sin x} \right)}^{{1 \over 4}}}} \right]}} \times \left[ {{{{{\left( {1 - \sin x} \right)}^{{1 \over 4}}} + {{\left( {1 + \sin x} \right)}^{{1 \over 4}}}} \over {{{\left( {1 - \sin x} \right)}^{{1 \over 4}}} + {{\left( {1 + \sin x} \right)}^{{1 \over 4}}}}}} \right]$$

= $$\mathop {\lim }\limits_{x \to 0} {{x\left[ 2 \right]\left[ 2 \right]} \over {\left[ {{{\left( {1 - \sin x} \right)}^{{1 \over 2}}} - {{\left( {1 + \sin x} \right)}^{{1 \over 2}}}} \right]}} \times \left[ {{{{{\left( {1 - \sin x} \right)}^{{1 \over 2}}} + {{\left( {1 + \sin x} \right)}^{{1 \over 2}}}} \over {{{\left( {1 - \sin x} \right)}^{{1 \over 2}}} + {{\left( {1 + \sin x} \right)}^{{1 \over 2}}}}}} \right]$$

= $$\mathop {\lim }\limits_{x \to 0} {{x\left[ 2 \right]\left[ 2 \right]\left[ 2 \right]} \over {\left[ {\left( {1 - \sin x} \right) - \left( {1 + \sin x} \right)} \right]}}$$

$$ = \mathop {\lim }\limits_{x \to 0} \left( { - {1 \over 2}} \right)(2)(2)(2)$$ 

 = -4

$$\because$$ $$\left\{ {\mathop {\lim }\limits_{x \to 0} {{\sin x} \over x} = 1} \right\}$$

</details>

---

### Q154. (JEE MAIN 2021 · medium)

Let $$f:[0,\infty ) \to [0,3]$$ be a function defined by 

$$f(x) = \left\{ {\matrix{
   {\max \{ \sin t:0 \le t \le x\} ,} & {0 \le x \le \pi }  \cr 
   {2 + \cos x,} & {x > \pi }  \cr 

 } } \right.$$

Then which of the following is true?

A. f is continuous everywhere but not differentiable exactly at one point in (0, $$\infty$$)
B. f is differentiable everywhere in (0, $$\infty$$)
C. f is not continuous exactly at two points in (0, $$\infty$$)
D. f is continuous everywhere but not differentiable exactly at two points in (0, $$\infty$$)

**Answer:** B

<details><summary>Solution</summary>

Graph of $$\max \{ \sin t:0 \le t \le x\} $$ in $$x \in [0,\pi ]$$

![](https://imagex.cdn.examgoal.net/1ks4fiuuk/f1010c15-5a97-48b6-bb02-a9df3bacd67e/badb2ec0-f8f3-11eb-9953-f7d4974e1c68/file-1ks4fiuul.png)

& graph of cos x for $$x \in [\pi ,\infty )$$

![](https://imagex.cdn.examgoal.net/1ks4fj7pf/f768a0f3-4622-44e4-a6eb-653496f5a211/c4c9c130-f8f3-11eb-ba49-8f74269f66df/file-1ks4fj7pg.png)

So graph of 

$$f(x) = \left\{ {\matrix{
   {\max \{ \sin t:0 \le t \le x\} ,} & {0 \le x \le \pi }  \cr 
   {2 + \cos x,} & {x > \pi}  \cr 

 } } \right.$$

![](https://imagex.cdn.examgoal.net/1ks4fjvqw/d4466774-6a71-43a2-9e98-32db84231000/d75bef80-f8f3-11eb-ba49-8f74269f66df/file-1ks4fjvqx.png)

f(x) is differentiable everywhere in (0, $$\infty$$)

</details>

---

### Q155. (JEE MAIN 2021 · medium)

Let $$f:\left( { - {\pi  \over 4},{\pi  \over 4}} \right) \to R$$ be defined as $$f(x) = \left\{ {\matrix{
   {{{(1 + |\sin x|)}^{{{3a} \over {|\sin x|}}}}} & , & { - {\pi  \over 4} < x < 0}  \cr 
   b & , & {x = 0}  \cr 
   {{e^{\cot 4x/\cot 2x}}} & , & {0 < x < {\pi  \over 4}}  \cr 

 } } \right.$$

If f is continuous at x = 0, then the value of 6a + b^{2} is equal to :

A. 1 $$-$$ e
B. e $$-$$ 1
C. 1 + e
D. e

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} f(x) = b$$

$$\mathop {\lim }\limits_{x \to {0^ + }} x{e^{{{\cot 4x} \over {\cot 2x}}}} = {e^{{1 \over 2}}} = b$$

$$\mathop {\lim }\limits_{x \to {0^ - }} {(1 + |\sin x|)^{{{3a} \over {|\sin x|}}}} = {e^{3a}} = {e^{{1 \over 2}}}$$

$$a = {1 \over 6} \Rightarrow 6a = 1$$

$$ \therefore $$ $$(6a + {b^2}) = (1 + e)$$

</details>

---

### Q156. (JEE MAIN 2021 · medium)

Let f : R $$\to$$ R be a function such that f(2) = 4 and f'(2) = 1. Then, the value of $$\mathop {\lim }\limits_{x \to 2} {{{x^2}f(2) - 4f(x)} \over {x - 2}}$$ is equal to :

A. 4
B. 8
C. 16
D. 12

**Answer:** D

<details><summary>Solution</summary>

This limit can be solved using L'Hopital's Rule, which states that for the limit of the form 0/0 or ±∞/±∞, the limit can be found by taking the derivative of the numerator and the derivative of the denominator separately.

$$\mathop {\lim }\limits_{x \to 2} {{{x^2}f(2) - 4f(x)} \over {x - 2}}$$ is in the indeterminate form, and we are given that f(2) = 4 and f'(2) = 1, so we can apply L'Hopital's rule.

Taking the derivative of the numerator and the denominator, we get :

Numerator: derivative of $x^2 f(2) - 4f(x)$ is $2x f(2) - 4f'(x)$.

Denominator: derivative of $x - 2$ is $1$.

So, the limit becomes :

$$\mathop {\lim }\limits_{x \to 2} {{{2xf(2) - 4f'(x)}} \over 1} = 2 \times 2 \times f(2) - 4 \times f'(2) = 16 - 4 = 12.$$

Therefore, Option D, 12, is the correct answer.

</details>

---

### Q157. (JEE MAIN 2021 · medium)

Let f : R $$\to$$ R be defined as

$$f(x) = \left\{ {\matrix{
   {{{\lambda \left| {{x^2} - 5x + 6} \right|} \over {\mu (5x - {x^2} - 6)}},} & {x < 2}  \cr 
   {{e^{{{\tan (x - 2)} \over {x - [x]}}}},} & {x > 2}  \cr 
   {\mu ,} & {x = 2}  \cr 

 } } \right.$$

where [x] is the greatest integer is than or equal to x. If f is continuous at x = 2, then $$\lambda$$ + $$\mu$$ is equal to :

A. e($$-$$e + 1)
B. e(e $$-$$ 2)
C. 1
D. 2e $$-$$ 1

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {2^ + }} f(x) = \mathop {\lim }\limits_{x \to {2^ + }} {e^{{{\tan (x - 2)} \over {x - 2}}}} = {e^1}$$

$$\mathop {\lim }\limits_{x \to {2^ - }} f(x) = \mathop {\lim }\limits_{x \to {2^ - }} {{ - \lambda (x - 2)(x - 3)} \over {\mu (x - 2)(x - 3)}} =  - {\lambda  \over \mu }$$

For continuity $$\mu  = e =  - {\lambda  \over \mu } \Rightarrow \mu  = e,\lambda  =  - {e^2}$$

$$\lambda  + \mu  = e( - e + 1)$$

</details>

---

### Q158. (JEE MAIN 2021 · hard)

Let f : R $$\to$$ R be defined as $$f(x) = \left\{ {\matrix{
   {{{{x^3}} \over {{{(1 - \cos 2x)}^2}}}{{\log }_e}\left( {{{1 + 2x{e^{ - 2x}}} \over {{{(1 - x{e^{ - x}})}^2}}}} \right),} & {x \ne 0}  \cr 
   {\alpha ,} & {x = 0}  \cr 

 } } \right.$$

If f is continuous at x = 0, then $$\alpha$$ is equal to :

A. 1
B. 3
C. 0
D. 2

**Answer:** A

<details><summary>Solution</summary>

For continuity 

$$\mathop {\lim }\limits_{x \to 0} {{{x^3}} \over {4{{\sin }^4}x}}(\ln (1 + 2x{e^{ - 2x}}) - 2\ln (1 - x{e^{ - x}})) = \alpha $$

$$\mathop {\lim }\limits_{x \to 0} {1 \over {4x}}[2x{e^{ - 2x}} + 2x{e^{ - x}}] = \alpha $$

$$ = {1 \over 4}(4) = \alpha  = 1$$

</details>

---

### Q159. (JEE MAIN 2021 · medium)

If $$f:R \to R$$ is given by $$f(x) = x + 1$$, then the value of $$\mathop {\lim }\limits_{n \to \infty } {1 \over n}\left[ {f(0) + f\left( {{5 \over n}} \right) + f\left( {{{10} \over n}} \right) + ...... + f\left( {{{5(n - 1)} \over n}} \right)} \right]$$ is :

A. $${3 \over 2}$$
B. $${5 \over 2}$$
C. $${1 \over 2}$$
D. $${7 \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

$$f(0) + f\left( {{5 \over n}} \right) + f\left( {{{10} \over n}} \right) + ...... + f\left( {{{5(n - 1)} \over n}} \right)$$

$$ \Rightarrow 1 + 1 + {5 \over n} + 1 + {{10} \over n} + .... + 1 + {{5(n - 1)} \over n}$$

$$ \Rightarrow n + {5 \over n}{{(n - 1)n} \over 2} = {{2n + 5n - 5} \over 2} = {{7n - 5} \over 2}$$

$$\mathop {\lim }\limits_{n \to \infty } {1 \over n}\left( {{{7n - 5} \over 2}} \right) = {7 \over 2}$$

</details>

---

### Q160. (JEE MAIN 2021 · medium)

Let a function f : R $$\to$$ R be defined as $$f(x) = \left\{ {\matrix{
   {\sin x - {e^x}} & {if} & {x \le 0}  \cr 
   {a + [ - x]} & {if} & {0 < x < 1}  \cr 
   {2x - b} & {if} & {x \ge 1}  \cr 

 } } \right.$$ 

where [ x ] is the greatest integer less than or equal to x. If f is continuous on R, then (a + b) is equal to:

A. 4
B. 3
C. 2
D. 5

**Answer:** B

<details><summary>Solution</summary>

Continuous x = 0

f(0^{+}) = f(0^{$$-$$}) $$\Rightarrow$$ a $$-$$ 1 = 0 $$-$$ e^{0}

$$\Rightarrow$$ a = 0

Continuous at x  = 1

f(1^{+}) = f(1^{$$-$$})

$$\Rightarrow$$ 2(1) $$-$$ b = a + ($$-$$1)

$$\Rightarrow$$ b = 2 $$-$$ a + 1 $$\Rightarrow$$ b = 3

$$\therefore$$ a + b = 3

</details>

---

### Q161. (JEE MAIN 2021 · medium)

Let f : R $$ \to $$ R be a function defined as

$$f(x) = \left\{ \matrix{
  {{\sin (a + 1)x + \sin 2x} \over {2x}},if\,x < 0 \hfill \cr 
  b,\,if\,x\, = 0 \hfill \cr 
  {{\sqrt {x + b{x^3}}  - \sqrt x } \over {b{x^{5/2}}}},\,if\,x > 0 \hfill \cr}  \right.$$

If f is continuous at x = 0, then the value of a + b is equal to :

A. $$-$$3
B. $$-$$2
C. $$ - {5 \over 2}$$
D. $$ - {3 \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

Given, $f(x)=\left\{\begin{array}{cl}\frac{\sin (a+1) x+\sin 2 x}{2 x}, & x0\end{array}\right.$

$$
\begin{array}{ll}
\because & f(x) \text { is continuous at } x=0 . \\\\
\therefore & \lim _\limits{x \rightarrow 0^{-}} f(x)=\lim _\limits{x \rightarrow 0^{+}} f(x)=f(0) \\\\
\because & f(0)=b
\end{array}
$$

Now, $\lim _\limits{x \rightarrow 0^{-}} f(x)=\lim _\limits{x \rightarrow 0^{-}}\left(\frac{\sin (a+1) x+\sin 2 x}{2 x}\right)$

$$
\begin{aligned}
\Rightarrow \quad \lim _\limits{x \rightarrow 0^{-}} f(x) & =\lim _\limits{x \rightarrow 0^{-}}\left(\frac{\sin (a+1) x}{2 x}+\frac{\sin 2 x}{2 x}\right) \\\\
& =\lim _\limits{x \rightarrow 0^{-}}\left(\frac{\sin (a+1) x}{(a+1) x} \times\left(\frac{a+1}{2}\right)+\frac{\sin 2 x}{2 x}\right) \\\\
& =\frac{a+1}{2}+1
\end{aligned}
$$

Again, $\lim _\limits{x \rightarrow 0^{+}} f(x)=\lim _\limits{x \rightarrow 0^{+}}\left(\frac{\sqrt{x+b x^3}-\sqrt{x}}{b x^{5 / 2}}\right)$

$$
=\lim _\limits{x \rightarrow 0^{+}} \frac{\left(\sqrt{x+b x^3}-\sqrt{x}\right)\left(\sqrt{x+b x^3}+\sqrt{x}\right)}{b x^{5 / 2}\left(\sqrt{x+b x^3}+\sqrt{x}\right)}
$$

$$
\begin{aligned}
& =\lim _{x \rightarrow 0^{+}} \frac{\left(x+b x^3-x\right)}{b x^{5 / 2}\left(\sqrt{x+b x^3}+\sqrt{x}\right)} \\\\
& =\lim _{x \rightarrow 0^{+}} \frac{\sqrt{x}}{\sqrt{x}\left(\sqrt{1+b x^2}+1\right)}
\end{aligned}
$$

$$
\Rightarrow \quad \lim _\limits{x \rightarrow 0^{+}} f(x)=1 / 2
$$

From Eq. (i), (ii), (iii) and (iv)

$$
\begin{aligned}
&\frac{1}{2}  =b=\frac{a+1}{2}+1 \Rightarrow b=\frac{1}{2}, a=-2 \\\\
&\therefore \quad a+b  =\frac{-3}{2}
\end{aligned}
$$

</details>

---

### Q162. (JEE MAIN 2021 · medium)

If $$\mathop {\lim }\limits_{x \to 0} {{{{\sin }^{ - 1}}x - {{\tan }^{ - 1}}x} \over {3{x^3}}}$$ is equal to L, then the value of (6L + 1) is

A. $${1 \over 6}$$
B. $${1 \over 2}$$
C. 6
D. 2

**Answer:** D

<details><summary>Solution</summary>

$$L = \mathop {\lim }\limits_{x \to 0} {{\left( {x + {{{x^3}} \over 6} + .....} \right) - \left( {x - {{{x^3}} \over 3}.....} \right)} \over {3{x^3}}}$$

$$L = {1 \over 3}\left( {{1 \over 6} + {1 \over 3}} \right) = {1 \over 6}$$

$$ \therefore $$ $$  6L + 1 = 6.{1 \over 6} + 1 = 2$$

</details>

---

### Q163. (JEE MAIN 2021 · medium)

If $$f(x) = \left\{ {\matrix{
   {{1 \over {|x|}}} & {;\,|x|\, \ge 1}  \cr 
   {a{x^2} + b} & {;\,|x|\, < 1}  \cr 

 } } \right.$$ is differentiable at every point of the domain, then the values of a and b are respectively :

A. $${1 \over 2},{1 \over 2}$$
B. $${1 \over 2}, - {3 \over 2}$$
C. $${5 \over 2}, - {3 \over 2}$$
D. $$ - {1 \over 2},{3 \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   {{1 \over {|x|}},} & {|x| \ge 1}  \cr 
   {a{x^2} + b,} & {|x| < 1}  \cr 

 } } \right.$$

$$ = \left\{ {\matrix{
   { - {1 \over x};} & {x \le  - 1}  \cr 
   {a{x^2} + b;} & { - 1 < x < 1}  \cr 
   {{1 \over x};} & {x \ge 1}  \cr 

 } } \right.$$

As f(x) is differentiable so it is also continuous,

 at x = 1,

$$\mathop {\lim }\limits_{x \to {1^ - }} f(x) = \mathop {\lim }\limits_{x \to {1^ + }} f(x)$$

$$ \Rightarrow a + b = {1 \over 1}$$

$$ \Rightarrow a + b = 1$$ ...... (1)

As f(x) is differentiable, so at x = 1

L.H.D. = R.H.D.

$$ \Rightarrow 2ax =  - {1 \over {{x^2}}}$$

$$ \Rightarrow 2a =  - 1$$

$$ \Rightarrow a =  - {1 \over 2}$$

From (1), $$b = {3 \over 2}$$

</details>

---

### Q164. (JEE MAIN 2021 · medium)

The value of the limit 

$$\mathop {\lim }\limits_{\theta  \to 0} {{\tan (\pi {{\cos }^2}\theta )} \over {\sin (2\pi {{\sin }^2}\theta )}}$$ is equal to :

A. 0
B. $$-$$$${1 \over 2}$$
C. $${1 \over 4}$$
D. $$-$$$${1 \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

Given,

$$\mathop {\lim }\limits_{\theta  \to 0} {{\tan (\pi {{\cos }^2}\theta )} \over {\sin (2\pi {{\sin }^2}\theta )}}$$

$$ = \mathop {\lim }\limits_{\theta  \to 0} {{\tan (\pi  - \pi {{\sin }^2}\theta )} \over {\sin (2\pi {{\sin }^2}\theta )}}$$ $$ \therefore $$ $$\left( {{{\cos }^2}\theta  = 1 - {{\sin }^2}\theta } \right)$$

$$ = \mathop {\lim }\limits_{\theta  \to 0} {{ - \tan (\pi {{\sin }^2}\theta )} \over {\sin (2\pi {{\sin }^2}\theta )}}$$ $$ \therefore $$ $$(\tan (\pi  - \theta ) =  - \tan \theta )$$

$$ = \mathop {\lim }\limits_{\theta  \to 0} {{{{ - \tan (\pi {{\sin }^2}\theta )} \over {\pi {{\sin }^2}\theta }}} \over {{{\sin (2\pi {{\sin }^2}\theta )} \over {2\pi {{\sin }^2}\theta }} \times 2}}\left( \matrix{
  As\,\theta  \to 0 \hfill \cr 
  then \,{\sin ^2}\theta  \to 0 \hfill \cr}  \right)$$

$$ = -{1 \over 2}.$$ $$ \because $$ $$\left( \matrix{
  \mathop {\lim }\limits_{\theta  \to 0} {{\tan \theta } \over \theta } \to 1 \hfill \cr 
  \& \,\mathop {\lim }\limits_{\theta  \to 0} {{\sin \theta } \over \theta } = 1 \hfill \cr}  \right)$$

</details>

---

### Q165. (JEE MAIN 2021 · medium)

The value of $$\mathop {\lim }\limits_{n \to \infty } {{[r] + [2r] + ... + [nr]} \over {{n^2}}}$$, where r is a non-zero real number and [r] denotes the greatest integer less than or equal to r, is equal to :

A. r
B. $${r \over 2}$$
C. 0
D. 2r

**Answer:** B

<details><summary>Solution</summary>

We know,

(x $$-$$ 1) $$ \le $$ [x] < x

$$ \therefore $$ (r $$-$$ 1) $$ \le $$ [r] < r 

(2r $$-$$ 1) $$ \le $$ [2r] < 2r 

.

.

.

(nr $$-$$ 1) $$ \le $$ [nr] < nr

Adding

$${{n(n + 1)} \over 2}r - n \le [r] + [2r] + .......[nr] < {{n(n + 1)} \over 2}r$$

$${{{{n\left( {n + 1} \right)} \over 2}r - n} \over {{n^2}}} \le {{\left[ r \right] + \left[ {2r} \right] + .... + \left[ {nr} \right]} \over {{n^2}}} \le {{{{n\left( {n + 1} \right)} \over 2}r} \over {{n^2}}}$$

$$\mathop {\lim }\limits_{n \to \infty } \left( {{{{{n(n + 1)} \over 2}r - n} \over {{n^2}}}} \right) \le L < \mathop {\lim }\limits_{n \to \infty } {{n(n + 1)} \over 2}r$$

$$ \Rightarrow {r \over 2} \le L < {r \over 2}$$

$$ \Rightarrow L = {r \over 2}$$

</details>

---

### Q166. (JEE MAIN 2021 · medium)

The value of 
$$\mathop {\lim }\limits_{x \to {0^ + }} {{{{\cos }^{ - 1}}(x - {{[x]}^2}).{{\sin }^{ - 1}}(x - {{[x]}^2})} \over {x - {x^3}}}$$, where [ x ] denotes the greatest integer $$ \le $$ x is :

A. $$\pi$$
B. $${\pi  \over 4}$$
C. $${\pi  \over 2}$$
D. 0

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {0^ + }} {{{{\cos }^{ - 1}}\left( {x - {{[x]}^2}} \right).{{\sin }^{ - 1}}\left( {x - {{[x]}^2}} \right)} \over {x - {x^3}}}$$

$$ = \mathop {\lim }\limits_{x \to {0^ + }} {{{{\cos }^{ - 1}}x} \over {1 - {x^2}}}.{{{{\sin }^{ - 1}}x} \over x}$$

$$ = {\cos ^{ - 1}}0 = {\pi  \over 2}$$

</details>

---

### Q167. (JEE MAIN 2021 · medium)

Let f : S $$ \to $$ S where S = (0, $$\infty $$) be a twice differentiable function such that f(x + 1) = xf(x). If g : S $$ \to $$ R be defined as g(x) = log_{e} f(x), then the value of |g''(5) $$-$$ g''(1)| is equal to :

A. 1
B. $${{187} \over {144}}$$
C. $${{197} \over {144}}$$
D. $${{205} \over {144}}$$

**Answer:** D

<details><summary>Solution</summary>

$$f(x + 1) = xf(x)$$

$$\ln (f(x + 1)) = \ln x + \ln f(x)$$

$$g(x + 1) = \ln x + g(x)$$

$$g(x + 1) - g(x) = \ln x$$ ..... (i)

$$g'(x + 1) - g'(x) = {1 \over x}$$

$$g''(x + 1) - g''(x) = {{ - 1} \over {{x^2}}}$$

$$g''(2) - g'(1) = {{ - 1} \over 1}$$ .... (ii)

$$g''(3) - g''(2) = {{ - 1} \over 4}$$ .... (iii)

$$g''(4) - g''(3) = {{ - 1} \over 9}$$ ..... (iv)

$$g''(5) - g''(4) = {{ - 1} \over {16}}$$ ....(v)

Adding (ii), (iii), (iv) & (v)

$$g''(5) - g''(1) =  - \left( {{1 \over 1} + {1 \over 4} + {1 \over 9} + {1 \over {16}}} \right) = {{ - 205} \over {144}}$$

$$|g''(5) - g''(1)|\, = {{205} \over {144}}$$

</details>

---

### Q168. (JEE MAIN 2021 · hard)

Let $$\alpha$$ $$\in$$ R be such that the function $$f(x) = \left\{ {\matrix{
   {{{{{\cos }^{ - 1}}(1 - {{\{ x\} }^2}){{\sin }^{ - 1}}(1 - \{ x\} )} \over {\{ x\}  - {{\{ x\} }^3}}},} & {x \ne 0}  \cr 
   {\alpha ,} & {x = 0}  \cr 

 } } \right.$$ is continuous at x = 0, where {x} = x $$-$$ [ x ] is the greatest integer less than or equal to x. Then :

A. no such $$\alpha$$ exists
B. $$\alpha$$ = 0
C. $$\alpha$$ = $${\pi  \over 4}$$
D. $$\alpha$$ = $${\pi  \over {\sqrt 2 }}$$

**Answer:** A

<details><summary>Solution</summary>

$$RHL = \mathop {\lim }\limits_{x \to {0^ + }} {{{{\cos }^{ - 1}}(1 - {x^2}){{\sin }^{ - 1}}(1 - x)} \over {x(1 - {x^2})}} $$

$$= {\pi  \over 2}\mathop {\lim }\limits_{x \to {0^ + }} {{{{\cos }^{ - 1}}(1 - {x^2})} \over x}$$

$$ = {\pi  \over 2}\mathop {\lim }\limits_{x \to {0^ + }} {{ - 1} \over {\sqrt {1 - {{(1 - {x^2})}^2}} }}( - 2x)$$ (L' Hospital Rule)

$$ = \pi \mathop {\lim }\limits_{x \to {0^ + }} {x \over {\sqrt {2{x^2} - {x^4}} }} = \pi \mathop {\lim }\limits_{x \to {0^ + }} {1 \over {\sqrt {2 - {x^2}} }} = {\pi  \over {\sqrt 2 }}$$

$$LHL = \mathop {\lim }\limits_{x \to {0^ - }} {{{{\cos }^{ - 1}}(1 - {{(1 + x)}^2}){{\sin }^{ - 1}}( - x)} \over {(1 + x) - {{(1 + x)}^3}}} $$

$$= {\pi  \over 2}\mathop {\lim }\limits_{x \to {0^ - }} {{{{\sin }^{ - 1}}x} \over {(1 - x)\left[ {{{(1 + x)}^2} - 1} \right]}} = {\pi  \over 2}\mathop {\lim }\limits_{x \to {0^ - }} {{{{\sin }^{ - 1}}x} \over {{x^2} + 2x}}$$

$$ = {\pi  \over 2}\left( {{1 \over 2}} \right) = {\pi  \over 4}$$

As LHL $$ \ne $$ RHL so f(x) is not continuous at x = 0

</details>

---

### Q169. (JEE MAIN 2021 · medium)

Let $${S_k} = \sum\limits_{r = 1}^k {{{\tan }^{ - 1}}\left( {{{{6^r}} \over {{2^{2r + 1}} + {3^{2r + 1}}}}} \right)} $$. Then $$\mathop {\lim }\limits_{k \to \infty } {S_k}$$ is equal to :

A. $${\cot ^{ - 1}}\left( {{3 \over 2}} \right)$$
B. $${\pi  \over 2}$$
C. tan^{$$-$$1} (3)
D. $${\tan ^{ - 1}}\left( {{3 \over 2}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

S_{k} = $$\sum\limits_{r = 1}^k  {{{\tan }^{ - 1}}} \left( {{{{6^r}(3 - 2)} \over {\left( {1 + {{\left( {{3 \over 2}} \right)}^{2r + 1}}} \right){2^{2r + 1}}}}} \right)$$

= $$\sum\limits_{r = 1}^k  {{{\tan }^{ - 1}}} \left( {{{{2^r}\,.\,{3^{r + 1}} - {3^r}{2^{r + 1}}} \over {\left( {1 + {{\left( {{3 \over 2}} \right)}^{2r + 1}}} \right){2^{2r + 1}}}}} \right)$$

= $$\sum\limits_{r = 1}^k  {{{\tan }^{ - 1}}} \left( {{{{{\left( {{3 \over 2}} \right)}^{r + 1}} - {{\left( {{3 \over 2}} \right)}^r}} \over {1 + {{\left( {{3 \over 2}} \right)}^{r + 1}}{{\left( {{3 \over 2}} \right)}^r}}}} \right) $$

= $$\sum\limits_{r = 1}^k {\left[ {{{\tan }^{ - 1}}{{\left( {{3 \over 2}} \right)}^{r + 1}} - {{\tan }^{ - 1}}{{\left( {{3 \over 2}} \right)}^r}} \right]} $$

= $${\tan ^{ - 1}}{\left( {{3 \over 2}} \right)^2} - {\tan ^{ - 1}}{\left( {{3 \over 2}} \right)^1}$$

+ $${\tan ^{ - 1}}{\left( {{3 \over 2}} \right)^3} - {\tan ^{ - 1}}{\left( {{3 \over 2}} \right)^2}$$

+ $${\tan ^{ - 1}}{\left( {{3 \over 2}} \right)^4} - {\tan ^{ - 1}}{\left( {{3 \over 2}} \right)^3}$$

.

.

.

+ $${{{\tan }^{ - 1}}{{\left( {{3 \over 2}} \right)}^{k + 1}} - {{\tan }^{ - 1}}{{\left( {{3 \over 2}} \right)}^k}}$$

= $${{{\tan }^{ - 1}}{{\left( {{3 \over 2}} \right)}^{k + 1}} - {{\tan }^{ - 1}}{{\left( {{3 \over 2}} \right)}^1}}$$

$$ \therefore $$ $$\mathop {\lim }\limits_{k \to \infty } {S_k}$$

= $$\mathop {\lim }\limits_{k \to \infty } \left[ {{{\tan }^{ - 1}}{{\left( {{3 \over 2}} \right)}^{k + 1}} - {{\tan }^{ - 1}}{{\left( {{3 \over 2}} \right)}^1}} \right]$$

= $${{{\tan }^{ - 1}}\left( \infty  \right) - {{\tan }^{ - 1}}\left( {{3 \over 2}} \right)}$$

= $${{\pi  \over 2} - {{\tan }^{ - 1}}\left( {{3 \over 2}} \right)}$$

= $${\cot ^{ - 1}}\left( {{3 \over 2}} \right)$$

</details>

---

### Q170. (JEE MAIN 2021 · medium)

Let the functions f : R $$ \to $$ R and g : R $$ \to $$ R be defined as :

$$f(x) = \left\{ {\matrix{
   {x + 2,} & {x < 0}  \cr 
   {{x^2},} & {x \ge 0}  \cr 

 } } \right.$$ and 

$$g(x) = \left\{ {\matrix{
   {{x^3},} & {x < 1}  \cr 
   {3x - 2,} & {x \ge 1}  \cr 

 } } \right.$$

Then, the number of points in R where (fog) (x) is NOT differentiable is equal to :

A. 0
B. 3
C. 1
D. 2

**Answer:** C

<details><summary>Solution</summary>

$$fog(x) = \left\{ {\matrix{
   {{x^3} + 2,} & {x \le 0}  \cr 
   {{x^6},} & {0 \le x \le 1}  \cr 
   {{{(3x - 2)}^2},} & {x \ge 1}  \cr 

 } } \right.$$

$$ \because $$ fog(x) is discontinuous at x = 0 then non-differentiable at x = 0

Now, 

at x = 1

$$RHD = \mathop {\lim }\limits_{h \to 0} {{f(1 + h) - f(1)} \over h} = \mathop {\lim }\limits_{h \to 0} {{{{(3(1 + h) - 2)}^2} - 1} \over h} = 6$$

$$LHD = \mathop {\lim }\limits_{h \to 0} {{f(1 - h) - f(1)} \over { - h}} = \mathop {\lim }\limits_{h \to 0} {{{{(1 - h)}^6} - 1} \over { - h}} = 6$$

Number of points of non-differentiability = 1

</details>

---

### Q171. (JEE MAIN 2021 · medium)

Let f(x) be a differentiable function at x = a with f'(a) = 2 and f(a) = 4. 

Then $$\mathop {\lim }\limits_{x \to a} {{xf(a) - af(x)} \over {x - a}}$$ equals :

A. 4 $$-$$ 2a
B. 2a + 4
C. a + 4
D. 2a $$-$$ 4

**Answer:** A

<details><summary>Solution</summary>

$$L = \mathop {\lim }\limits_{x \to a} {{xf(a) - af(x)} \over {x - a}}$$ [$${0 \over 0}$$ form] 

Using L' Hospital rule we get

$$L = \mathop {\lim }\limits_{x \to a} {{f(a) - af'(x)} \over 1}$$

$$f(a) - af'(a) = 4 - 2a$$

</details>

---

### Q172. (JEE MAIN 2021 · medium)

Let $$f(x) = {\sin ^{ - 1}}x$$ and $$g(x) = {{{x^2} - x - 2} \over {2{x^2} - x - 6}}$$. If $$g(2) = \mathop {\lim }\limits_{x \to 2} g(x)$$, then the domain of the function fog is :

A. $$( - \infty , - 2] \cup \left[ { - {4 \over 3},\infty } \right)$$
B. $$( - \infty , - 2] \cup [ - 1,\infty )$$
C. $$( - \infty , - 2] \cup \left[ { - {3 \over 2},\infty } \right)$$
D. $$( - \infty , - 1] \cup [2,\infty )$$

**Answer:** A

<details><summary>Solution</summary>

$$g(2) = \mathop {\lim }\limits_{x \to 2} {{(x - 2)(x + 1)} \over {(2x + 3)(x - 2)}} = {3 \over 7}$$

Domain of $$fog(x) = {\sin ^{ - 1}}(g(x))$$

$$ \Rightarrow |g(x)|\, \le 1$$

$$\left| {{{{x^2} - x - 2} \over {2{x^2} - x - 6}}} \right| \le 1$$

$$\left| {{{(x + 1)(x - 2)} \over {(2x + 3)(x - 2)}}} \right| \le 1$$

$${{x + 1} \over {2x + 3}} \le 1$$ and $${{x + 1} \over {2x + 3}} \ge  - 1$$

$${{x + 1 - 2x - 3} \over {2x + 3}} \le 0$$ and $${{x + 1 + 2x + 3} \over {2x + 3}} \ge 0$$

$${{x + 2} \over {2x + 3}} \ge 0$$ and $${{3x + 4} \over {2x + 3}} \ge 0$$

$$x \in ( - \infty , - 2] \cup \left[ { - {4 \over 3},\infty } \right)$$

</details>

---

### Q173. (JEE MAIN 2021 · medium)

Let f : R $$ \to $$ R be defined as 

$$f(x) = \left\{ \matrix{
  2\sin \left( { - {{\pi x} \over 2}} \right),if\,x <  - 1 \hfill \cr 
  |a{x^2} + x + b|,\,if - 1 \le x \le 1 \hfill \cr 
  \sin (\pi x),\,if\,x > 1 \hfill \cr}  \right.$$ If f(x) is continuous on R, then a + b equals :

A. $$-$$3
B. 3
C. $$-$$1
D. 1

**Answer:** C

<details><summary>Solution</summary>

$$f( - {1^ - }) = 2$$

$$f( - {1^ + }) = |a + b - 1|$$

$$|a + b - 1|\, = 2$$ ... (i)

$$f({1^ - }) = |a + b + 1|$$

$$f({1^ + }) = 0$$

$$|a + b + 1| = 0 \Rightarrow a + b + 1 = 0$$

$$ \Rightarrow a + b =  - 1$$ .... (ii)

</details>

---

### Q174. (JEE MAIN 2021 · medium)

The value of $$\mathop {\lim }\limits_{h \to 0} 2\left\{ {{{\sqrt 3 \sin \left( {{\pi  \over 6} + h} \right) - \cos \left( {{\pi  \over 6} + h} \right)} \over {\sqrt 3 h\left( {\sqrt 3 \cosh  - \sinh } \right)}}} \right\}$$ is :

A. $${4 \over 3}$$
B. $${2 \over 3}$$
C. $${3 \over 4}$$
D. $${2 \over {\sqrt 3 }}$$

**Answer:** A

<details><summary>Solution</summary>

Let L = $$\mathop {\lim }\limits_{h \to 0} 2\left\{ {{{\sqrt 3 \sin \left( {{\pi  \over 6} + h} \right) - \cos \left( {{\pi  \over 6} + h} \right)} \over {\sqrt 3 h\left( {\sqrt 3 \cosh  - \sinh } \right)}}} \right\}$$

$$ \Rightarrow $$ L = $$\mathop {\lim }\limits_{h \to 0} 2 \times 2\left\{ {{{{{\sqrt 3 } \over 2}\sin \left( {{\pi  \over 6} + h} \right) - {1 \over 2}\cos \left( {{\pi  \over 6} + h} \right)} \over {2\sqrt 3 h\left( {{{\sqrt 3 } \over 2}\cosh  - {1 \over 2}\sinh } \right)}}} \right\}$$

$$ \Rightarrow $$ L = $$\mathop {\lim }\limits_{h \to 0} 2 \times 2\left\{ {{{\cos {\pi  \over 6}\sin \left( {{\pi  \over 6} + h} \right) - \sin {\pi  \over 6}\cos \left( {{\pi  \over 6} + h} \right)} \over {2\sqrt 3 h\left( {\cos {\pi  \over 6}\cosh  - \sin {\pi  \over 6}\sinh } \right)}}} \right\}$$

$$ \Rightarrow $$ L = $$\mathop {\lim }\limits_{h \to 0} 2 \times 2\left\{ {{{\sin \left( {{\pi  \over 6} + h - {\pi  \over 6}} \right)} \over {2\sqrt 3 h\cos \left( {h + {\pi  \over 6}} \right)}}} \right\}$$

$$ \Rightarrow $$ L = $${4 \over {2\sqrt 3 }}\mathop {\lim }\limits_{h \to 0} \left\{ {{{\sin \left( h \right)} \over {h\cos \left( {h + {\pi  \over 6}} \right)}}} \right\}$$

$$ \Rightarrow $$ L = $${4 \over {2\sqrt 3 }} \times {2 \over {\sqrt 3 }}$$ = $${4 \over 3}$$

</details>

---

### Q175. (JEE MAIN 2021 · medium)

$$\mathop {\lim }\limits_{n \to \infty } {\left( {1 + {{1 + {1 \over 2} + ........ + {1 \over n}} \over {{n^2}}}} \right)^n}$$ is equal to :

A. $${{1 \over 2}}$$
B. 1
C. 0
D. $${{1 \over e}}$$

**Answer:** B

<details><summary>Solution</summary>

It is $${1^\infty }$$ form

$$L = {e^{\mathop {\lim }\limits_{n \to \infty } \left( {{{1 + {1 \over 2} + {1 \over 3} + ...{1 \over n}} \over n}} \right)}}$$

$$S = 1 + \left( {{1 \over 2} + {1 \over 3}} \right) + \left( {{1 \over 4} + {1 \over 5} + {1 \over 6} + {1 \over 7}} \right) + \left( {{1 \over 8} + ......... + {1 \over {15}}} \right)$$

$$S < 1 + \left( {{1 \over 2} + {1 \over 2}} \right) + \left( {{1 \over 4} + {1 \over 4} + {1 \over 4} + {1 \over 4}} \right).......... + \underbrace {\left( {{1 \over {{2^P}}} + ............ + {1 \over {{2^P}}}} \right)}_{{2^P}times}$$

$$S < 1 + 1 + 1 + 1 + ....... + 1$$

$$S < P + 1$$

$$ \therefore $$ $$L = {e^{\mathop {\lim }\limits_{P \to \infty } {{(P + 1)} \over {{2^P}}}}}$$

$$ \Rightarrow L = {e^o} = 1$$

</details>

---

### Q176. (JEE MAIN 2021 · medium)

If f : R $$ \to $$ R is a function defined by f(x)= [x - 1] $$\cos \left( {{{2x - 1} \over 2}} \right)\pi $$, where [.] denotes the greatest
integer function, then f is :

A. continuous for every real x
B. discontinuous at all integral values of x except at x = 1
C. discontinuous only at x = 1
D. continuous only at x = 1

**Answer:** A

<details><summary>Solution</summary>

Given, $$f(x) = [x - 1]\cos \left( {{{2x - 1} \over 2}} \right)\pi $$ where [ . ] is greatest integer function and f : R $$\to$$ R

$$\because$$ It is a greatest integer function then we need to check its continuity at x $$\in$$ I except these it is continuous.

Let, x = n where n $$\in$$ I

Then 

LHL = $$\mathop {\lim }\limits_{x \to {n^ - }} [x - 1]\cos \left( {{{2x - 1} \over 2}} \right)\pi $$

$$ = (n - 2)\cos \left( {{{2x - 1} \over 2}} \right)\pi  = 0$$

RHL = $$\mathop {\lim }\limits_{x \to {n^ + }} [x - 1]\cos \left( {{{2x - 1} \over 2}} \right)\pi $$

$$ = (n - 1)\cos \left( {{{2x - 1} \over 2}} \right)\pi  = 0$$

and f(n) = 0

Here, $$\mathop {\lim }\limits_{x \to {n^ - }} f(x) = \mathop {\lim }\limits_{x \to {n^ + }} f(x) = f(n)$$

$$\therefore$$ It is continuous at every integers.

Therefore, the given function is continuous for all real x.

</details>

---

### Q177. (JEE MAIN 2021 · medium)

Let $$f(x) = {x^6} + 2{x^4} + {x^3} + 2x + 3$$, x $$\in$$ R. Then the natural number n for which $$\mathop {\lim }\limits_{x \to 1} {{{x^n}f(1) - f(x)} \over {x - 1}} = 44$$ is __________.


**Answer:** 7

<details><summary>Solution</summary>

$$f(x) = {x^6} + 2{x^4} + {x^3} + 2x + 3$$

$$\mathop {\lim }\limits_{x \to 1} {{{x^n}f(1) - f(x)} \over {x - 1}} = 44$$

$$\mathop {\lim }\limits_{x \to 1} {{9{x^n} - ({x^6} + 2{x^4} + {x^3} + 2x + 3)} \over {x - 1}} = 44$$

$$\mathop {\lim }\limits_{x \to 1} {{9n{x^{n - 1}} - (6{x^5} + 8{x^3} + 3{x^2} + 2)} \over 1} = 44$$

$$\Rightarrow$$ 9n $$-$$ (19) = 44

$$\Rightarrow$$ 9n = 63

$$\Rightarrow$$ n = 7

</details>

---

### Q178. (JEE MAIN 2021 · medium)

Let [t] denote the greatest integer $$\le$$ t. The number of points where the function $$f(x) = [x]\left| {{x^2} - 1} \right| + \sin \left( {{\pi  \over {[x] + 3}}} \right) - [x + 1],x \in ( - 2,2)$$ is not continuous is _____________.


**Answer:** 2

<details><summary>Solution</summary>

$$f(x) = [x]\left| {{x^2} - 1} \right| + \sin \left( {{\pi  \over {[x] + 3}}} \right) - [x + 1]$$

$$f\left( x \right) = \left\{ {\matrix{
   { - 2\left| {{x^2} - 1} \right| + 1,} & { - 2 < x <  - 1}  \cr 
   { - \left| {{x^2} - 1} \right| + 1,} & { - 1 \le x < 0}  \cr 
   {\sin {\pi  \over 3} + 1,} & {0 \le x < 1}  \cr 
   {\left| {{x^2} - 1} \right| + {1 \over {\sqrt 2 }} - 2,} & {1 \le x < 2}  \cr 

 } } \right.$$

$$ \therefore $$ at x = -1, $$\mathop {\lim }\limits_{x \to  - {1^ - }} f\left( x \right) = 1$$ and $$\mathop {\lim }\limits_{x \to  - {1^ + }} f\left( x \right) = 1$$

Hence continuous at x = –1

Similarly check at x = 0,

$$\mathop {\lim }\limits_{x \to  {0^ - }} f\left( x \right) =  - 1$$ and $$\mathop {\lim }\limits_{x \to   {0^ + }} f\left( x \right) = 1 + {{\sqrt 3 } \over 2}$$

So, f(x) discontinuous
and at x = 0

$$\mathop {\lim }\limits_{x \to {1^ - }} f\left( x \right) = 1 + {{\sqrt 3 } \over 2}$$ and $$\mathop {\lim }\limits_{x \to {1^ + }} f\left( x \right) = {1 \over {\sqrt 2 }} - 2$$

So, f(x) discontinuous
and at x = 1

Hence 2 points of discontinuity.

</details>

---

### Q179. (JEE MAIN 2021 · medium)

Let a, b $$\in$$ R, b $$\in$$ 0, Define a function 

$$f(x) = \left\{ {\matrix{
   {a\sin {\pi  \over 2}(x - 1),} & {for\,x \le 0}  \cr 
   {{{\tan 2x - \sin 2x} \over {b{x^3}}},} & {for\,x > 0}  \cr 

 } } \right.$$. 

If f is continuous at x = 0, then 10 $$-$$ ab is equal to ________________.


**Answer:** 14

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   {a\sin {\pi  \over 2}(x - 1),} & {for\,x \le 0}  \cr 
   {{{\tan 2x - \sin 2x} \over {b{x^3}}},} & {for\,x > 0}  \cr 

 } } \right.$$

For continuity at '0'

$$\mathop {\lim }\limits_{x \to {0^ + }} f(x) = f(0)$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to {0^ + }} {{\tan 2x - \sin 2x} \over {b{x^3}}} =  - a$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to {0^ + }} {{{{8{x^3}} \over 3} + {{8{x^3}} \over {3!}}} \over {b{x^3}}} =  - a$$

$$ \Rightarrow 8\left( {{1 \over 3} + {1 \over {3!}}} \right) =  - ab$$

$$ \Rightarrow 4 =  - ab$$

$$ \Rightarrow 10 - ab = 14$$

</details>

---

### Q180. (JEE MAIN 2021 · hard)

Let $$f:[0,3] \to R$$ be defined by $$f(x) = \min \{ x - [x],1 + [x] - x\} $$ where [x] is the greatest integer less than or equal to x. Let P denote the set containing all x $$\in$$ [0, 3] where f i discontinuous, and Q denote the set containing all x $$\in$$ (0, 3) where f is not differentiable. Then the sum of number of elements in P and Q is equal to ______________.


**Answer:** 5

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ks27ex26/11b2fc18-50e9-4f35-b90e-6abe11daf9a6/72feefe0-f7ba-11eb-b37d-c3b778e1195d/file-1ks27ex27.jpeg) 

1 $$-$$ {x} = 1 $$-$$ x; 0 $$\le$$ x < 1

 ![](https://imagex.cdn.examgoal.net/1ks27h6wu/4d14c1af-e962-4a3a-a4d3-ca1d8a8eec60/b2399cf0-f7ba-11eb-b37d-c3b778e1195d/file-1ks27h6wv.jpeg) 

Non differentiable at

$$x = {1 \over 2},1,{3 \over 2},2,{5 \over 2}$$

</details>

---

### Q181. (JEE MAIN 2021 · medium)

Consider the function

where P(x) is a polynomial such that P'' (x) is always a constant and P(3) = 9. If f(x) is continuous at x = 2, then P(5) is equal to _____________.![](https://app-content.cdn.examgoal.net/fly/@width/image/1kwj5qome/355f625d-421d-414f-b6eb-537c002c2b73/187c0c60-503e-11ec-87d6-07ff3bfe6155/file-1kwj5qomf.jpeg)


**Answer:** 39

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   {{{P(x)} \over {\sin (x - 2)}},} & {x \ne 2}  \cr 
   {7,} & {x = 2}  \cr 

 } } \right.$$

P''(x) = const. $$\Rightarrow$$ P(x) is a 2 degree polynomial

f(x) is cont. at x = 2

f(2^{+}) = f(2^{$$-$$})

$$\mathop {\lim }\limits_{x \to {2^ + }} {{P(x)} \over {\sin (x - 2)}} = 7$$

$$\mathop {\lim }\limits_{x \to {2^ + }} {{(x - 2)(ax + b)} \over {\sin (x - 2)}} = 7 \Rightarrow 2a + b = 7$$

P(x) = (x $$-$$ 2)(ax + b)

P(3) = (3 $$-$$ 2)(3a + b) = 9 $$\Rightarrow$$ 3a + b = 9

a = 2, b = 3

P(5) = (5 $$-$$ 2)(2.5 + 3) = 3.13 = 39

</details>

---

### Q182. (JEE MAIN 2021 · medium)

Let f : R $$\to$$ R be a function defined as $$f(x) = \left\{ {\matrix{
   {3\left( {1 - {{|x|} \over 2}} \right)} & {if} & {|x|\, \le 2}  \cr 
   0 & {if} & {|x|\, > 2}  \cr 

 } } \right.$$

Let g : R $$\to$$ R be given by $$g(x) = f(x + 2) - f(x - 2)$$. If n and m denote the number of points in R where g is not continuous and not differentiable, respectively, then n + m is equal to ______________.


**Answer:** 4

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   {3\left( {{{1 - \left| x \right|} \over 2}} \right)} & {if\,\left| x \right| \le 2}  \cr 
   0 & {if\,\left| x \right| > 2}  \cr 

 } } \right.$$

$$g(x) = f(x + 2) - f(x - 2)$$

$$f(x) = \left\{ {\matrix{
   {0,} & {x  2}  \cr 

 } } \right.$$

$$f(x + 2) = \left\{ {\matrix{
   {0,} & {x  4}  \cr 

 } } \right.$$

$$f(x - 2) = \left\{ {\matrix{
   {0,} & {x  4}  \cr 

 } } \right.$$

$$g(x) = f(x + 2) + f(x - 2)$$

$$ = \left\{ {\matrix{
   {{{3x} \over 2} + 6,} & { - 4 \le x \le 2}  \cr 
   { - {{3x} \over 2},} & { - 2  4}  \cr 

 } } \right.$$

So, n = 0 and m = 4

$$\therefore$$ m + n = 4

</details>

---

### Q183. (JEE MAIN 2021 · medium)

Let a function g : [ 0, 4 ] $$\to$$ R be defined as 

$$g(x) = \left\{ {\matrix{
   {\mathop {\max }\limits_{0 \le t \le x} \{ {t^3} - 6{t^2} + 9t - 3),} & {0 \le x \le 3}  \cr 
   {4 - x,} & {3 < x \le 4}  \cr 

 } } \right.$$, then the number of points in the interval (0, 4) where g(x) is NOT differentiable, is ____________.


**Answer:** 1

<details><summary>Solution</summary>

$$f(x) = {x^3} - 6{x^2} + 9x - 3$$

$$f(x) = 3{x^2} - 12x + 9 = 3(x - 1)(x - 3)$$

$$f(1) = 1$$, $$f(3) = 3$$

$$g(x) = \left[ {\matrix{
   {f(9x)} & {0 \le x \le 1}  \cr 
   0 & {1 \le x \le 3}  \cr 
   { - 1} & {3 < x \le 4}  \cr 

 } } \right.$$

g(x) is continuous

$$g'(x) = \left[ {\matrix{
   {3(x - 1)(x - 3)} & {0 \le x \le 1}  \cr 
   0 & {1 \le x \le 3}  \cr 
   { - 1} & {3 < x \le 4}  \cr 

 } } \right.$$

g(x) is non-differentiable at x = 3

</details>

---

### Q184. (JEE MAIN 2021 · medium)

If $$\mathop {\lim }\limits_{x \to 0} {{\alpha x{e^x} - \beta {{\log }_e}(1 + x) + \gamma {x^2}{e^{ - x}}} \over {x{{\sin }^2}x}} = 10,\alpha ,\beta ,\gamma  \in R$$, then the value of $$\alpha$$ + $$\beta$$ + $$\gamma$$ is _____________.


**Answer:** 3

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{\alpha x\left( {1 + x + {{{x^2}} \over x}} \right) - \beta \left( {x - {{{x^2}} \over 2} + {{{x^3}} \over 3}} \right) + \gamma {x^2}(1 - x)} \over {{x^3}}}$$

$$\mathop {\lim }\limits_{x \to 0} {{x(\alpha  - \beta ) + {x^2}\left( {\alpha  + {\beta  \over 2} + \gamma } \right) + {x^3}\left( {{\alpha  \over 2} - {\beta  \over 3} - \gamma } \right)} \over {{x^3}}} = 10$$

For limit to exist

$$\alpha  - \beta  = 0,\alpha  + {\beta  \over 2} + \gamma  = 0$$$${\alpha  \over 2} - {\beta  \over 3} - \gamma  = 10$$ ..... (i)

$$\beta  = \alpha ,\gamma  =  - 3{\alpha  \over 2}$$

Put in (i)

$${\alpha  \over 2} - {\alpha  \over 3} + {{3\alpha } \over 2} = 10$$

$${\alpha  \over 6} + {{3\alpha } \over 2} = 10 \Rightarrow {{\alpha  + 9\alpha } \over 6} = 10$$

$$ \Rightarrow \alpha  = 6$$

$$\alpha$$ = 6, $$\beta$$ = 6, $$\gamma$$ = $$-$$9

$$\alpha$$ + $$\beta$$ + $$\gamma$$ = 3

</details>

---

### Q185. (JEE MAIN 2021 · medium)

If the value of $$\mathop {\lim }\limits_{x \to 0} {(2 - \cos x\sqrt {\cos 2x} )^{\left( {{{x + 2} \over {{x^2}}}} \right)}}$$ is equal to e^{a}, then a is equal to __________.


**Answer:** 3

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {(2 - \cos x\sqrt {\cos 2x} )^{{{x + 2} \over {{x^2}}}}}$$

form : 1^{$$\infty$$} $$ = {e^{\mathop {\lim }\limits_{x \to 0} \left( {{{1 - \cos x\sqrt {\cos 2x} } \over {{x^2}}}} \right) \times (x + 2)}}$$

Now, $$\mathop {\lim }\limits_{x \to 0} {{1 - \cos x\sqrt {\cos 2x} } \over {{x^2}}} = \mathop {\lim }\limits_{x \to 0} {{\sin x\sqrt {\cos 2x}  - \cos x \times {1 \over {2\sqrt {\cos 2x} }} \times ( - 2sin2x)} \over {2x}}$$ (by L' Hospital Rule)

$$\mathop {\lim }\limits_{x \to 0} {{\sin x\cos 2x + \sin 2x.\cos x} \over {2x}} = {1 \over 2} + 1 = {3 \over 2}$$

So, $${e^{\mathop {\lim }\limits_{x \to 0} \left( {{{1 - \cos x\sqrt {\cos 2x} } \over {{x^2}}}} \right)(x + 2)}}$$

$$ = {e^{{3 \over 2} \times 2}} = {e^3}$$

$$\Rightarrow$$ a = 3

</details>

---

### Q186. (JEE MAIN 2021 · medium)

Let f : R $$ \to $$ R satisfy the equation f(x + y) = f(x) . f(y) for all x, y $$\in$$R and f(x) $$\ne$$ 0 for any x$$\in$$R. If the function f is differentiable at x = 0 and f'(0) = 3, then 

$$\mathop {\lim }\limits_{h \to 0} {1 \over h}(f(h) - 1)$$ is equal to ____________.


**Answer:** 3

<details><summary>Solution</summary>

Given, $$f(x + y) = f(x)\,.\,f(y)\,\forall x,y \in R$$

$$\therefore$$ $$f(x) = {a^x} \Rightarrow f'(x) = {a^x}\,.\,\log (a)$$

Now, $$f'(0) = \log (a) \Rightarrow 3 = \log (a) \Rightarrow a = {e^3}$$

$$\therefore$$ $$f(x) = {({e^3})^x} = {e^{3x}}$$

$$\therefore$$ $$f(h) = {e^{3h}}$$

Now, $$\mathop {\lim }\limits_{h \to 0} \left( {{{f(h) - 1} \over h}} \right) = \mathop {\lim }\limits_{h \to 0} \left( {{{{e^{3h}} - 1} \over h}} \right)$$

$$ = \mathop {\lim }\limits_{h \to 0} \left( {{{{e^{3h}} - 1} \over {3h}} \times 3} \right) = 3 \times 1 = 3$$

</details>

---

### Q187. (JEE MAIN 2021 · hard)

If the function $$f(x) = {{\cos (\sin x) - \cos x} \over {{x^4}}}$$ is continuous at each point in its domain and $$f(0) = {1 \over k}$$, then k is ____________.


**Answer:** 6

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} f\left( x \right) = \mathop {\lim }\limits_{x \to 0} {{\cos \left( {\sin x} \right) - \cos x} \over {{x^4}}}$$

$$ \Rightarrow $$ $${1 \over k} = \mathop {\lim }\limits_{x \to 0} {{2\sin \left( {{{\sin x + x} \over 2}} \right)\sin \left( {{{x - \sin x} \over 2}} \right)} \over {{x^4}}}$$

= $$\mathop {\lim }\limits_{x \to 0} {{2\sin \left( {{{x + \sin x} \over 2}} \right)} \over {\left( {{{x + \sin x} \over 2}} \right)}} \times {{\sin \left( {{{x - \sin x} \over 2}} \right)} \over {\left( {{{x - \sin x} \over 2}} \right)}} \times {{{x^2} - {{\sin }^2}x} \over {4{x^4}}}$$

= $$\mathop {\lim }\limits_{x \to 0} 2 \times 1 \times \left( {{{x + \sin x} \over x}} \right)\left( {{{x - \sin x} \over {{x^3}}}} \right) \times {1 \over 4}$$

= $$\mathop {\lim }\limits_{x \to 0} 2 \times 1 \times \left( {{{1 + \cos x} \over 1}} \right)\left( {{{1 - \cos x} \over {3{x^2}}}} \right) \times {1 \over 4}$$

= $$\mathop {\lim }\limits_{x \to 0} 2 \times 1 \times \left( {{{1 + 1} \over 1}} \right)\left( {{{1 - \cos x} \over {3{x^2}}}} \right) \times {1 \over 4}$$

= $$\mathop {\lim }\limits_{x \to 0} 2 \times 1 \times \left( {{{1 + 1} \over 1}} \right)\left( {{{1 + \sin x} \over {6x}}} \right) \times {1 \over 4}$$

= $$2 \times 2 \times {1 \over 6} \times {1 \over 4}$$ = $${1 \over 6}$$

</details>

---

### Q188. (JEE MAIN 2021 · medium)

Let f : R $$ \to $$ R and g : R $$ \to $$ R be defined as 

$$f(x) = \left\{ {\matrix{
   {x + a,} & {x < 0}  \cr 
   {|x - 1|,} & {x \ge 0}  \cr 

 } } \right.$$ and 

$$g(x) = \left\{ {\matrix{
   {x + 1,} & {x < 0}  \cr 
   {{{(x - 1)}^2} + b,} & {x \ge 0}  \cr 

 } } \right.$$,

 where a, b are non-negative real numbers. If (gof) (x) is continuous for all x $$\in$$ R, then a + b is equal to ____________.


**Answer:** 1

<details><summary>Solution</summary>

$$g[f(x)] = \left[ {\matrix{
   {f(x) + 1} & {f(x) < 0}  \cr 
   {{{(f(x) - 1)}^2} + b} & {f(x) \ge 0}  \cr 

 } } \right.$$

$$g[f(x)] = \left[ {\matrix{
   {x + a + 1} & {x + a < 0\& x < 0}  \cr 
   {|x - 1| + 1} & {|x - 1| < 0\& x \ge 0}  \cr 
   {{{(x + a - 1)}^2} + b} & {x + a \ge 0\& x < 0}  \cr 
   {{{(|x - 1| - 1)}^2} + b} & {|x - 1| \ge 0\& x \ge 0}  \cr 

 } } \right.$$

$$g[f(x)] = \left[ {\matrix{
   {x + a + 1} & {x \in ( - \infty , - a)\& x \in ( - \infty ,0)}  \cr 
   {|x - 1| + 1} & {x \in \phi }  \cr 
   {{{(x + a - 1)}^2} + b} & {x \in [ - a,\infty )\& x \in [0,\infty )}  \cr 
   {{{(|x - 1| - 1)}^2} + b} & {x \in R\& x \in [0,\infty )}  \cr 

 } } \right.$$

$$g[f(x)] = \left[ {\matrix{
   {x + a + 1} & {x \in ( - \infty , - a)}  \cr 
   {{{(x + a - 1)}^2} + b} & {x \in [ - a,0)}  \cr 
   {{{(|x - 1| - 1)}^2} + b} & {x \in [0,\infty )}  \cr 

 } } \right.$$

g(f(x)) is continuous.

At x = $$-$$a

-a + a + 1 = (-a + a - 1)^{2} + b

$$ \Rightarrow $$ 1 = b + 1

$$ \Rightarrow $$ b = 0

at x = 0

(a $$-$$1)^{2} + b = (|0 - 1| - 1)^{2} + b

$$ \Rightarrow $$ (a $$-$$1)^{2} + b = b

$$ \Rightarrow $$ a = 1

$$ \Rightarrow $$ a + b = 1

</details>

---

### Q189. (JEE MAIN 2021 · medium)

If $$\mathop {\lim }\limits_{x \to 0} {{a{e^x} - b\cos x + c{e^{ - x}}} \over {x\sin x}} = 2$$, then a + b + c is equal to ____________.


**Answer:** 4

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{\left\{ {a\left( {1 + x + {{{x^2}} \over {2!}} + .....} \right) - b\left( {1 - {{{x^2}} \over {2!}} + {{{x^4}} \over {4!}}......} \right) + c\left( {1 - x + {{{x^2}} \over {2!}}......} \right)} \right\}} \over {x\left( {x - {{{x^3}} \over {3!}} + .....} \right)}} = 2$$

$$ \therefore $$ $$\mathop {\lim }\limits_{x \to 0} {{(a - b + c) + x(a - c) + {x^2}\left( {{a \over 2} + {b \over 2} + {c \over 2}} \right) + ....} \over {{x^2}\left( {1 - {{{x^2}} \over 6}....} \right)}} = 2$$

For this limit to exist

 a $$-$$ b + c = 0 & a $$-$$ c = 0

& $${a \over 2} + {b \over 2} + {c \over 2} = 2$$

$$ \Rightarrow $$ a + b + c = 4

</details>

---

### Q190. (JEE MAIN 2021 · medium)

A function f is defined on [$$-$$3, 3] as

$$f(x) = \left\{ {\matrix{
   {\min \{ |x|,2 - {x^2}\} ,} & { - 2 \le x \le 2}  \cr 
   {[|x|],} & {2 < |x| \le 3}  \cr 

 } } \right.$$ where [x] denotes the greatest integer $$ \le $$ x. The number of points, where f is not differentiable in ($$-$$3, 3) is ___________.


**Answer:** 5

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kqzsnrag/80f5778b-504b-46af-abf7-6a9de7027852/f734b680-e29a-11eb-b56b-d3be10517f29/file-1kqzsnrah.png)

Points of non-differentiability in ($$-$$3, 3) are at x = $$-$$2, $$-$$1, 0, 1, 2.

i.e. 5 points.

</details>

---

### Q191. (JEE MAIN 2021 · medium)

If $$\mathop {\lim }\limits_{x \to 0} {{ax - ({e^{4x}} - 1)} \over {ax({e^{4x}} - 1)}}$$ exists and is equal to b, then the value of a $$-$$ 2b is __________.


**Answer:** 5

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{ax - \left( {{e^{4x}} - 1} \right)} \over {ax\left( {{e^{4x}} - 1} \right)}}$$

Applying L' Hospital Rule

$$\mathop {\lim }\limits_{x \to 0} {{a - 4{e^{4x}}} \over {a\left( {{e^{4x}} - 1} \right) + ax\left( {4{e^{4x}}} \right)}}$$

This is $${{a - 4} \over 0}$$.

 limit exist only when $$a - 4 = 0$$ $$ \Rightarrow $$ a = 4

Applying L' Hospital Rule

$$\mathop {\lim }\limits_{x \to 0} {{ - 16{e^{4x}}} \over {a\left( {4{e^{4x}}} \right) + a\left( {4{e^{4x}}} \right) + ax\left( {16{e^{4x}}} \right)}}$$

= $${{ - 16} \over {4a + 4a}} = {{ - 16} \over {32}} =  - {1 \over 2} = b$$

$$a - 2b = 4 - 2\left( {{{ - 1} \over 2}} \right) = 4 + 1 = 5$$

</details>

---

### Q192. (JEE MAIN 2021 · medium)

The number of points, at which the function 
f(x) = | 2x + 1 | $$-$$ 3| x + 2 | + | x^{2} + x $$-$$ 2 |, x$$\in$$R is not differentiable, is __________.


**Answer:** 2

<details><summary>Solution</summary>

$$f(x) = |2x + 1| - 3|x + 2| + |{x^2} + x - 2|$$

$$f(x) = \left\{ {\matrix{
   {{x^2} - 7;} & {x > 1}  \cr 
   { - {x^2} - 2x - 3;} & { - {1 \over 2} < x < 1}  \cr 
   { - {x^2} - 6x - 5;} & { - 2 < x < {{ - 1} \over 2}}  \cr 
   {{x^2} + 2x + 3;} & {x <  - 2}  \cr 

 } } \right.$$

 $$ \therefore $$ $$f'(x) = \left\{ {\matrix{
   {2x;} & {x > 1}  \cr 
   {2x - 3;} & { - {1 \over 2} < x < 1}  \cr 
   { - 2x - 6;} & { - 2 < x < {{ - 1} \over 2}}  \cr 
   {2x + 2;} & {x <  - 2}  \cr 

 } } \right.$$

Check at 1, $$-$$2 and $${{ - 1} \over 2}$$

Non. differentiable at x = 1 and $${{ - 1} \over 2}$$

</details>

---

### Q193. (JEE MAIN 2021 · medium)

$$\mathop {\lim }\limits_{n \to \infty } \tan \left\{ {\sum\limits_{r = 1}^n {{{\tan }^{ - 1}}\left( {{1 \over {1 + r + {r^2}}}} \right)} } \right\}$$ is equal to ______.


**Answer:** 1

<details><summary>Solution</summary>

$${\tan ^{ - 1}}\left( {{1 \over {1 + r + {r^2}}}} \right)$$

$$ = {\tan ^{ - 1}}\left( {{{r + 1 - r} \over {1 + r(r + 1)}}} \right)$$

$$ = {\tan ^{ - 1}}(r + 1) - {\tan ^{ - 1}}r$$

$$ \therefore $$ $$\sum\limits_{r = 1}^n {\left( {{{\tan }^{ - 1}}(r + 1) - {{\tan }^{ - 1}}(r)} \right)} $$

$$ = {\tan ^{ - 1}}(2) - {\tan ^{ - 1}}(1) + ta{n^{ - 1}}(3) - {\tan ^1}(2) + ta{n^{ - 1}}(n + 1) - {\tan ^{ - 1}}(n)$$

$$ = {\tan ^{ - 1}}(n + 1) - {\tan ^{ - 1}}(1)$$

$$ = {\tan ^{ - 1}}\left( {{{n + 1 - 1} \over {1 + (n + 1)1}}} \right)$$

$$ = {\tan ^{ - 1}}\left( {{n \over {n + 2}}} \right)$$

$$\mathop {\lim }\limits_{n \to \infty } \tan \left( {\sum\limits_{r = 1}^n {{{\tan }^{ - 1}}\left( {{1 \over {1 + r + {r^2}}}} \right)} } \right)$$

$$ = \mathop {\lim }\limits_{x \to \infty } \tan \left( {{{\tan }^{ - 1}}\left( {{n \over {n + 2}}} \right)} \right)$$

$$ = \mathop {\lim }\limits_{x \to \infty } {n \over {n + 2}}$$

$$ = 1$$

</details>

---

### Q194. (JEE ADVANCED 2021 · medium)

Let f : R $$\to$$ R be defined by $$f(x) = {{{x^2} - 3x - 6} \over {{x^2} + 2x + 4}}$$

Then which of the following statements is (are) TRUE?

A. f is decreasing in the interval ($$-$$2, $$-$$1)
B. f is increasing in the interval (1, 2)
C. f is onto
D. Range of f is $$\left[ { - {3 \over 2},2} \right]$$

**Answer:** A

<details><summary>Solution</summary>

Given,

$$f(x) = {{{x^2} - 3x - 6} \over {{x^2} + 2x + 4}}$$ .... (i)

$$ \Rightarrow f'(x) = {{({x^2} + 2x + 4)(2x - 3) - ({x^2} - 3x - 6)(2x + 2)} \over {{{({x^2} + 2x + 4)}^2}}}$$

$$ \Rightarrow f'(x) = {{5x(x + 4)} \over {{{({x^2} + 2x + 4)}^2}}}$$

 ![](https://app-content.cdn.examgoal.net/image/1kxvq4ods/c0d9f8c1-0b8d-49ca-9180-d0b82f8dd647/7361f700-6af3-11ec-a3e9-2bf995e1067d/file-1kxvq4odt.png) 
Sign scheme for f'(x)

Here, f is decreasing in the interval ($$-$$2, $$-$$1) and f is increasing in the interval (1, 2).

Now, $$f( - 4) = {{11} \over 6},f(0) = {{ - 3} \over 2}$$ [from Eq. (i)]

and $$\mathop {\lim }\limits_{x \to  \pm \,\infty } f(x) = 1$$

$$\therefore$$ Range $$ = \left[ {{{ - 3} \over 2},{{11} \over 6}} \right]$$

Hence, f(x) is into.

 ![](https://app-content.cdn.examgoal.net/image/1kxvq5hra/5b1a7786-3978-4f2e-a73a-0991a1b4aed9/8a12fc60-6af3-11ec-b350-33e20cd86462/file-1kxvq5hrb.png) 
f(x) has local maxima at x = $$-$$4

and local minima at x = 0.

</details>

---

### Q195. (JEE MAIN 2020 · medium)

Let f : R $$ \to $$ R be a function defined by
 f(x) = max {x, x^{2}}. Let S denote the set of all points in R, where f is not differentiable.
Then :

A. {0, 1}
B. {0}
C. $$\phi $$(an empty set)
D. {1}

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jgy2xukg9cb630/7979679c-19e2-4b62-94d8-8eeffb5124e1/7c5fccc0-0e14-11eb-8293-3b6cc591631c/file-jgy2xukg9cb631-320w.png)

From graph you can see, 

(1) when x < 0 then y = x^{2} is greater than y = x. That is why for f(x) that curved part is chosen.

(2) when 0 $$ \le $$ x < 1 then y = x is greater than y = x^{2}. That is why for f(x) part of that straight line is chosen.

(3) when x $$ \ge $$ 1 then y = x^{2} is greater than y = x. That is why for f(x) that curved part is chosen.

Here on the graph of f(x) there is two sharp corner at x = 0 and x = 1. As we know no function is differentiable at the sharp corner. So f(x) is not differentiable at those two sharp corner.

</details>

---

### Q196. (JEE MAIN 2020 · medium)

For all twice differentiable functions f : R $$ \to $$ R,

with f(0) = f(1) = f'(0) = 0

A. f''(x) $$ \ne $$ 0, at every point x $$ \in $$ (0, 1)
B. f''(x) = 0, for some x $$ \in $$ (0, 1)
C. f''(0) = 0
D. f''(x) = 0, at every point x $$ \in $$ (0, 1)

**Answer:** B

<details><summary>Solution</summary>

f : R $$ \to $$ R, with f(0) = f(1) = 0

and f'(0) = 0

$$ \because $$ f(x) is differentiable and continuous

and f(0) = f(1) = 0

Applying Rolle’s theorem in [0, 1] for function f(x)

f'(c) = 0, c $$ \in $$ (0, 1)

Now again

$$ \because $$ f'(c) = 0, f'(0) = 0

again applying Rolles theorem in [0, c] for function f'(x)

f''(c_{1}) = 0 for some c_{1} $$ \in $$ (0, c) $$ \in $$ (0, 1)

</details>

---

### Q197. (JEE MAIN 2020 · medium)

$$\mathop {\lim }\limits_{x \to 0} {{x\left( {{e^{\left( {\sqrt {1 + {x^2} + {x^4}}  - 1} \right)/x}} - 1} \right)} \over {\sqrt {1 + {x^2} + {x^4}}  - 1}}$$

A. is equal to 0.
B. is equal to $$\sqrt e $$.
C. is equal to 1.
D. does not exist.

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{x\left( {{e^{\left( {\sqrt {1 + {x^2} + {x^4}}  - 1} \right)/x}} - 1} \right)} \over {\sqrt {1 + {x^2} + {x^4}}  - 1}}$$

= $$\mathop {\lim }\limits_{x \to 0} {{x\left[ {{e^{{{\left( {\sqrt {1 + {x^2} + {x^4}}  - 1} \right)\left( {\sqrt {1 + {x^2} + {x^4}}  + 1} \right)} \over {x\left( {\sqrt {1 + {x^2} + {x^4}}  + 1} \right)}}}} - 1} \right] \times \left( {\sqrt {1 + {x^2} + {x^4}}  + 1} \right)} \over {\left( {\sqrt {1 + {x^2} + {x^4}}  - 1} \right)\left( {\sqrt {1 + {x^2} + {x^4}}  + 1} \right)}}$$

= $$\mathop {\lim }\limits_{x \to 0} {{x\left[ {{e^{{{\left( {1 + {x^2} + {x^4}} \right) - 1} \over {x\left( {\sqrt {1 + {x^2} + {x^4}}  + 1} \right)}}}} - 1} \right] \times \left( {\sqrt {1 + {x^2} + {x^4}}  + 1} \right)} \over {\left( {1 + {x^2} + {x^4} - 1} \right)}}$$

= $$\mathop {\lim }\limits_{x \to 0} {{\left[ {{e^{{{{x^2} + {x^4}} \over {x\left( {\sqrt {1 + 0 + 0}  + 1} \right)}}}} - 1} \right] \times \left( {\sqrt {1 + 0 + 0}  + 1} \right)} \over {x + {x^3}}}$$

= $$2\mathop {\lim }\limits_{x \to 0} {{\left[ {{e^{{{{x^2} + {x^4}} \over {2x}}}} - 1} \right]} \over {x + {x^3}}}$$

= $$2\mathop {\lim }\limits_{x \to 0} {{\left[ {{e^{{{x + {x^3}} \over 2}}} - 1} \right]} \over {{{x + {x^3}} \over 2} \times 2}}$$

= $$2 \times {1 \over 2} \times 1$$

= 1

**Note :** As from formula, $$\mathop {\lim }\limits_{x \to 0} {{\left[ {{e^{{{x + {x^3}} \over 2}}} - 1} \right]} \over {{{x + {x^3}} \over 2}}}$$ = 1

</details>

---

### Q198. (JEE MAIN 2020 · medium)

If the function 
$$f\left( x \right) = \left\{ {\matrix{
   {{k_1}{{\left( {x - \pi } \right)}^2} - 1,} & {x \le \pi }  \cr 
   {{k_2}\cos x,} & {x > \pi }  \cr 

 } } \right.$$  is
 twice differentiable, then the ordered pair (k_{1}, k_{2}) is equal to :

A. $$\left( {{1 \over 2},-1} \right)$$
B. (1, 1)
C. (1, 0)
D. $$\left( {{1 \over 2},1} \right)$$

**Answer:** D

<details><summary>Solution</summary>

Given, $$f\left( x \right) = \left\{ {\matrix{
   {{k_1}{{\left( {x - \pi } \right)}^2} - 1,} & {x \le \pi }  \cr 
   {{k_2}\cos x,} & {x > \pi }  \cr 

 } } \right.$$

Differentiating one time,

$$f'\left( x \right) = \left\{ {\matrix{
   {2{k_1}\left( {x - \pi } \right),} & {x \le \pi }  \cr 
   { - {k_2}\sin x,} & {x > \pi }  \cr 

 } } \right.$$

Differentiating one more time,

$$f''\left( x \right) = \left\{ {\matrix{
   {2{k_1},} & {x \le \pi }  \cr 
   { - {k_2}\cos x,} & {x > \pi }  \cr 

 } } \right.$$

As f''(x) is differentiable so

f''($$\pi $$^{+}) = f''($$\pi $$^{-})

$$ \Rightarrow $$ -k_{2}(-1) = 2k_{1}

$$ \Rightarrow $$ 2k_{1} = k_{2}

$$ \therefore $$ (k_{1}, k_{2}) = $$\left( {{1 \over 2},1} \right)$$

</details>

---

### Q199. (JEE MAIN 2020 · medium)

If $$\alpha $$ is positive root of the equation, p(x) = x^{2} - x - 2 = 0, then

$$\mathop {\lim }\limits_{x \to {\alpha ^ + }} {{\sqrt {1 - \cos \left( {p\left( x \right)} \right)} } \over {x + \alpha  - 4}}$$  is equal to :

A. $${1 \over \sqrt2}$$
B. $${1 \over 2}$$
C. $${3 \over \sqrt2}$$
D. $${3 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

$${x^2} - x - 2 = 0$$

roots are 2 & $$-$$1 $$ \Rightarrow $$ $$\alpha $$ = 2 (given $$\alpha$$ is positive)

Now $$ \mathop {\lim }\limits_{x \to {2^ + }} {{\sqrt {1 - \cos ({x^2} - x - 2)} } \over {(x - 2)}}$$

$$ = \mathop {\lim }\limits_{x \to {2^ + }} {{\sqrt {2{{\sin }^2}{{({x^2} - x - 2)} \over 2}} } \over {(x - 2)}}$$

$$ = \mathop {\lim }\limits_{x \to {2^ + }} {{\sqrt 2 \sin \left( {{{(x - 2)(x + 1)} \over 2}} \right)} \over {(x - 2)}}$$

$$ = {3 \over {\sqrt 2 }}$$

</details>

---

### Q200. (JEE MAIN 2020 · medium)

Let $$f:\left( {0,\infty } \right) \to \left( {0,\infty } \right)$$ be a differentiable function such that f(1) = e and 
$$\mathop {\lim }\limits_{t \to x} {{{t^2}{f^2}(x) - {x^2}{f^2}(t)} \over {t - x}} = 0$$.  If f(x) = 1, then x is equal to :

A. $${1 \over e}$$
B. e
C. $${1 \over 2e}$$
D. 2e

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{t \to x} {{{t^2}{f^2}(x) - {x^2}{f^2}(t)} \over {t - x}} = 0$$

(Using L'Hospital's Rule)

$$ \Rightarrow \mathop {\lim }\limits_{t \to x} {{2t{f^2}(x) - 2{x^2}f(t).f'(t)} \over 1} = 0$$

$$ \Rightarrow $$ 2xf^{2}(x) - 2x^{2}.f(x).f'(x) = 0

$$ \Rightarrow $$ 2xf(x){f(x) - xf'(x)} = 0 

[x $$ \ne $$ 0, f(x) $$ \ne $$ 0 as given 
function $$f:\left( {0,\infty } \right) \to \left( {0,\infty } \right)$$ only takes positive value as input and output]

$$ \Rightarrow f(x) = xf'(x) $$

$$\Rightarrow {{f'(x)} \over {f(x)}} = {1 \over x}$$

Integrating w.r.t x, we get

$$ \Rightarrow ln\,f(x) = ln\,x + ln\,C$$

$$ \Rightarrow f(x) = Cx$$

$$ \because $$ f(1) = e

$$ \Rightarrow C = e;\,so\,f(x) = ex$$

When f(x) = 1 = ex

$$ \Rightarrow x = {1 \over e}$$

</details>

---

### Q201. (JEE MAIN 2020 · medium)

The function 
$$f(x) = \left\{ {\matrix{
   {{\pi  \over 4} + {{\tan }^{ - 1}}x,} & {\left| x \right| \le 1}  \cr 
   {{1 \over 2}\left( {\left| x \right| - 1} \right),} & {\left| x \right| > 1}  \cr 

 } } \right.$$ is :

A. continuous on R–{–1} and differentiable on R–{–1, 1}
B. both continuous and differentiable on R–{1}
C. both continuous and differentiable on R–{–1}
D. continuous on R–{1} and differentiable on R–{–1, 1}

**Answer:** D

<details><summary>Solution</summary>

$$f\left( x \right) = \left\{ {\matrix{
   {{\pi  \over 4} + {{\tan }^{ - 1}}x,} & {x \in \left[ { - 1,1} \right]}  \cr 
   {{1 \over 2}\left( {x - 1} \right),} & {x > 1}  \cr 
   {{1 \over 2}\left( { - x - 1} \right),} & {x <  - 1}  \cr 

 } } \right.$$

At x = 1

L.H.L = $$\mathop {\lim }\limits_{x \to {1^ - }} \left( {{\pi  \over 4} + {{\tan }^{ - 1}}x} \right)$$ = $${{\pi  \over 4} + {\pi  \over 4}}$$ = $${{\pi  \over 2}}$$

f(1) = $${{\pi  \over 4} + {{\tan }^{ - 1}}x}$$ = $${{\pi  \over 4} + {\pi  \over 4}}$$ = $${{\pi  \over 2}}$$

R.H.L = $$\mathop {\lim }\limits_{x \to {1^ + }} \left( {{1 \over 2}\left( {x - 1} \right)} \right)$$ = 0

As L.H.L $$ \ne $$ R.H.L so function is discontinuous $$ \Rightarrow $$ non differentiable.

At x = -1

L.H.L = $$\mathop {\lim }\limits_{x \to  - {1^ - }} \left( {{1 \over 2}\left( { - x - 1} \right)} \right)$$ = $${{1 \over 2}\left( { - \left( { - 1} \right) - 1} \right)}$$ = 0

f(-1) = $${\pi  \over 4} + {\tan ^{ - 1}}\left( { - 1} \right)$$ = $${\pi  \over 4} - {\pi  \over 4}$$ = 0

R.H.L = $$\mathop {\lim }\limits_{x \to  - {1^ + }} \left( {{\pi  \over 4} + {{\tan }^{ - 1}}x} \right)$$ 

= $${\pi  \over 4} + {\tan ^{ - 1}}\left( { - 1} \right)$$ = $${\pi  \over 4} - {\pi  \over 4}$$ = 0

As L.H.L = f(-1) = R.H.L so function is continuous.

$$f'\left( x \right) = \left\{ {\matrix{
   {{1 \over {1 + {x^2}}},} & {x \in \left[ { - 1,1} \right]}  \cr 
   {{1 \over 2},} & {x > 1}  \cr 
   { - {1 \over 2},} & {x <  - 1}  \cr 

 } } \right.$$

For differentiability at x = –1

L.H.D = $${ - {1 \over 2}}$$

R.H.D. = $${{1 \over 2}}$$

So, non differentiable at x = –1

</details>

---

### Q202. (JEE MAIN 2020 · medium)

$$\mathop {\lim }\limits_{x \to a} {{{{\left( {a + 2x} \right)}^{{1 \over 3}}} - {{\left( {3x} \right)}^{{1 \over 3}}}} \over {{{\left( {3a + x} \right)}^{{1 \over 3}}} - {{\left( {4x} \right)}^{{1 \over 3}}}}}$$ ($$a$$ $$ \ne $$ 0) is equal to :

A. $$\left( {{2 \over 9}} \right){\left( {{2 \over 3}} \right)^{{1 \over 3}}}$$
B. $$\left( {{2 \over 3}} \right){\left( {{2 \over 9}} \right)^{{1 \over 3}}}$$
C. $${\left( {{2 \over 3}} \right)^{{4 \over 3}}}$$
D. $${\left( {{2 \over 9}} \right)^{{4 \over 3}}}$$

**Answer:** B

<details><summary>Solution</summary>

L = $$\mathop {\lim }\limits_{x \to a} {{{{\left( {a + 2x} \right)}^{{1 \over 3}}} - {{\left( {3x} \right)}^{{1 \over 3}}}} \over {{{\left( {3a + x} \right)}^{{1 \over 3}}} - {{\left( {4x} \right)}^{{1 \over 3}}}}}$$

$$= \mathop {\lim }\limits_{h \to 0} {{{{(a + 2(a + h))}^{1/3}} - {{(3(a + h))}^{1/3}}} \over {{{(3a + a + h)}^{1/3}} - {{(4(a + h))}^{1/3}}}}$$

= $$\mathop {\lim }\limits_{h \to 0} {{{{(3a)}^{1/3}}{{\left( {1 + {{2h} \over {3a}}} \right)}^{1/3}} - {{(3a)}^{1/3}}{{\left( {1 + {h \over a}} \right)}^{1/3}}} \over {{{(4a)}^{1/3}}{{\left( {1 + {h \over {4a}}} \right)}^{1/3}} - {{(4a)}^{1/3}}{{\left( {1 + {h \over a}} \right)}^{1/3}}}}$$

= $$\mathop {\lim }\limits_{h \to 0} \left( {{{{3^{1/3}}} \over {{4^{1/3}}}}} \right)\left[ {{{\left( {1 + {{2h} \over {9a}}} \right) - \left( {1 + {h \over {3a}}} \right)} \over {\left( {1 + {h \over {12a}}} \right) - \left( {1 + {h \over {3a}}} \right)}}} \right]$$

$$ = {\left( {{3 \over 4}} \right)^{1/3}}{{\left( {{2 \over 9} - {1 \over 3}} \right)} \over {\left( {{1 \over {12}} - {1 \over 3}} \right)}} = {\left( {{3 \over 4}} \right)^{1/3}}\left( {{{8 - 12} \over {3 - 12}}} \right)$$

$$ = {\left( {{3 \over 4}} \right)^{1/3}}\left( {{{ - 4} \over { - 9}}} \right) = {{{4^{1 - {1 \over 3}}}} \over {{3^{2 - {1 \over 3}}}}} = {{{4^{2/3}}} \over {{3^{5/3}}}}$$

$$ = {{{{(8 \times 2)}^{1/3}}} \over {{{(27 \times 9)}^{1/3}}}} = {2 \over 3}{\left( {{2 \over 9}} \right)^{1/3}}$$

</details>

---

### Q203. (JEE MAIN 2020 · medium)

Let [t] denote the greatest integer
$$ \le $$ t. If for some

$$\lambda $$ $$ \in $$ R - {1, 0}, $$\mathop {\lim }\limits_{x \to 0} \left| {{{1 - x + \left| x \right|} \over {\lambda  - x + \left[ x \right]}}} \right|$$ = L, then L is
equal to :

A. 1
B. 2
C. 0
D. $${1 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

Here $$\mathop {\lim }\limits_{x \to 0} \left| {{{1 - x + \left| x \right|} \over {\lambda  - x + [x]}}} \right| = L$$

Here L.H.L. $$\mathop {\lim }\limits_{h \to 0^-} \left| {{{1 + h + h} \over {\lambda  + h - 1}}} \right| = \left| {{1 \over {\lambda  - 1}}} \right|$$

R.H.L. = $$\mathop {\lim }\limits_{h \to 0^+} \left| {{{1 - h + h} \over {\lambda  + h + 0}}} \right| = \left| {{1 \over \lambda }} \right|$$

$$ \because $$ Limit exists. Hence L.H.L. = R.H.L.

$$ \Rightarrow $$ $$\left| {\lambda  - 1} \right| = \left| \lambda  \right|$$

$$ \Rightarrow $$ $$\lambda  = {1 \over 2}$$ 

$$ \therefore $$ L = $${1 \over {\left| \lambda  \right|}}$$ = 2

</details>

---

### Q204. (JEE MAIN 2020 · medium)

$$\mathop {\lim }\limits_{x \to 0} {\left( {\tan \left( {{\pi  \over 4} + x} \right)} \right)^{{1 \over x}}}$$ is equal to :

A. 2
B. 1
C. $$e$$
D. $$e$$^{2}

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {\left( {\tan \left( {{\pi  \over 4} + x} \right)} \right)^{{1 \over x}}}$$

This is 1^{$$\infty $$} form.

= $${e^{\mathop {\lim }\limits_{x \to 0} \left[ {\tan \left( {{\pi  \over 4} + x} \right) - 1} \right] \times {1 \over x}}}$$

= $${e^{\mathop {\lim }\limits_{x \to 0} \left[ {{{1 + \tan x} \over {1 - \tan x}} - 1} \right] \times {1 \over x}}}$$

= $${e^{\mathop {\lim }\limits_{x \to 0} \left[ {{{2\tan x} \over {x\left( {1 - \tan x} \right)}}} \right]}}$$

= $${e^{2\mathop {\lim }\limits_{x \to 0} \left[ {{{\tan x} \over x} \times {1 \over {\left( {1 - \tan x} \right)}}} \right]}}$$

= $${e^{2\mathop {\lim }\limits_{x \to 0} \left[ {1 \times {1 \over {\left( {1 - 0} \right)}}} \right]}}$$

= e^{2}

</details>

---

### Q205. (JEE MAIN 2020 · medium)

If a function f(x) defined by

$$f\left( x \right) = \left\{ {\matrix{
   {a{e^x} + b{e^{ - x}},} & { - 1 \le x < 1}  \cr 
   {c{x^2},} & {1 \le x \le 3}  \cr 
   {a{x^2} + 2cx,} & {3 < x \le 4}  \cr 

 } } \right.$$

be continuous for some $$a$$, b, c $$ \in $$ R and f'(0) + f'(2) = e, then the value of of $$a$$ is :

A. $${e \over {{e^2} - 3e - 13}}$$
B. $${1 \over {{e^2} - 3e + 13}}$$
C. $${e \over {{e^2} - 3e + 13}}$$
D. $${e \over {{e^2} + 3e + 13}}$$

**Answer:** C

<details><summary>Solution</summary>

Given function,

$$f\left( x \right) = \left\{ {\matrix{
   {a{e^x} + b{e^{ - x}},} & { - 1 \le x < 1}  \cr 
   {c{x^2},} & {1 \le x \le 3}  \cr 
   {a{x^2} + 2cx,} & {3 < x \le 4}  \cr 

 } } \right.$$

For continuity at x = 1 

$$\mathop {\lim }\limits_{x \to {1^ - }} f\left( x \right) = \mathop {\lim }\limits_{x \to {1^ + }} f\left( x \right)$$

$$ \Rightarrow $$ $$ae + b{e^{ - 1}} = c$$

$$ \Rightarrow $$ b = ce - $$a$$e^{2} .....(1)

For continuity at x = 3

$$\mathop {\lim }\limits_{x \to {3^ - }} f\left( x \right) = \mathop {\lim }\limits_{x \to {3^ + }} f\left( x \right)$$

$$ \Rightarrow $$ 9c = 9a + 6c

$$ \Rightarrow $$ c = 3a .......(2)

Also given, f'(0) + f'(2) = e

$$ \Rightarrow $$ (ae^{x}
– be^{x}
)_{x=0} + (2c^{x})_{x=2} = e

$$ \Rightarrow $$ a – b + 4c = e  ........(3)

From (1), (2) & (3)

a – 3ae + ae^{2}
 + 12a = e

$$ \Rightarrow $$  a(e^{2}
 + 13 – 3e) = e

$$ \Rightarrow $$ a = $${e \over {{e^2} - 3e + 13}}$$

</details>

---

### Q206. (JEE MAIN 2020 · medium)

Let [t] denote the greatest integer $$ \le $$ t
and $$\mathop {\lim }\limits_{x \to 0} x\left[ {{4 \over x}} \right] = A$$. 
Then the function,
f(x) = [x^{2}]sin($$\pi $$x) is discontinuous, when x is
equal to :

A. $$\sqrt {A + 1} $$
B. $$\sqrt {A + 5} $$
C. $$\sqrt {A + 21} $$
D. $$\sqrt {A} $$

**Answer:** A

<details><summary>Solution</summary>

A = $$\mathop {\lim }\limits_{x \to 0} x\left[ {{4 \over x}} \right]$$ 

= $$\mathop {\lim }\limits_{x \to 0} x\left( {{4 \over x} - \left\{ {{4 \over x}} \right\}} \right)$$

= $$\mathop {\lim }\limits_{x \to 0} \left( {4 - \left\{ {{4 \over x}} \right\}} \right)$$

= 4

Now, when x = $$\sqrt {A + 1} $$ = $$\sqrt 5 $$, f(x) = [x^{2}]sin($$\pi $$x) is discontinuous at this non integer point.

But at x = 2, 3 and 5, f(x) is continuous.

</details>

---

### Q207. (JEE MAIN 2020 · medium)

Let ƒ be any function continuous on [a, b] and
twice differentiable on (a, b). If for all x $$ \in $$ (a, b),
ƒ'(x) > 0 and ƒ''(x) < 0, then for any c $$ \in $$ (a, b),
$${{f(c) - f(a)} \over {f(b) - f(c)}}$$ is greater than :

A. 1
B. $${{b - c} \over {c - a}}$$
C. $${{b + a} \over {b - a}}$$
D. $${{c - a} \over {b - c}}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk65uo56y/840728b0-d625-4bbf-a75a-b61a0c2f6349/fd24aaa0-462e-11ea-b62d-51ccc5d4afb6/file-7kd4dk65uo56z-355w.jpg)

It is clear from graph that, slope of AC $$>$$ slope of CB

$$ \Rightarrow $$ $${{f\left( c \right) - f\left( a \right)} \over {c - a}}$$ $$>$$ $${{f\left( b \right) - f\left( c \right)} \over {b - c}}$$

$$ \Rightarrow $$ $${{f\left( c \right) - f\left( a \right)} \over {f\left( b \right) - f\left( c \right)}}$$ $$ > {{c - a} \over {b - c}}$$

</details>

---

### Q208. (JEE MAIN 2020 · medium)

If $$f(x) = \left\{ {\matrix{
   {{{\sin (a + 2)x + \sin x} \over x};} & {x < 0}  \cr 
   {b\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,;} & {x = 0}  \cr 
   {{{{{\left( {x + 3{x^2}} \right)}^{{1 \over 3}}} - {x^{ {1 \over 3}}}} \over {{x^{{4 \over 3}}}}};} & {x > 0}  \cr 

 } } \right.$$

is continuous at x = 0, then a + 2b is equal to :

A. 0
B. -1
C. -2
D. 1

**Answer:** A

<details><summary>Solution</summary>

f(0^{-}) = $$\mathop {\lim }\limits_{x \to {0^ - }} {{\sin \left( {a + 2} \right)x + \sin x} \over x}$$

= $$\mathop {\lim }\limits_{x \to {0^ - }} {{\sin \left( {a + 2} \right)x} \over {\left( {a + 2} \right)x}} \times \left( {a + 2} \right)$$ + $$\mathop {\lim }\limits_{x \to {0^ - }} {{\sin x} \over x}$$

= $$\left( {a + 2} \right)$$ + 1

= $$\left( {a + 3} \right)$$

f(0^{+}) = $$\mathop {\lim }\limits_{x \to {0^ + }} {{{{\left( {x + 3{x^2}} \right)}^{{1 \over 3}}} - {x^{{1 \over 3}}}} \over {{x^{{4 \over 3}}}}}$$

= $$\mathop {\lim }\limits_{x \to {0^ + }} {{{{\left( {1 + 3x} \right)}^{{1 \over 3}}} - 1} \over {{x^{{1 \over 3}}}}}$$

= $$\mathop {\lim }\limits_{x \to {0^ + }} {{1 + x - 1} \over x}$$

= 1

And f(0) = b

As f(x) is continuous at x = 0, then

f(0^{-}) = f(0) = f(0^{+})

$$ \Rightarrow $$ $$a + 3$$ = b = 1

$$ \therefore $$ $$a$$ = -2 and b = 1

$$ \therefore $$ $$a$$ + 2b = -2 + 2 = 0

</details>

---

### Q209. (JEE MAIN 2020 · easy)

Let S be the set of all functions ƒ : [0,1] $$ \to $$ R,
which are continuous on [0,1] and differentiable
on (0,1). Then for every ƒ in S, there exists a
c $$ \in $$ (0,1), depending on ƒ, such that

A. $$\left| {f(c) - f(1)} \right| < \left| {f'(c)} \right|$$
B. $$\left| {f(c) + f(1)} \right| < \left( {1 + c} \right)\left| {f'(c)} \right|$$
C. $$\left| {f(c) - f(1)} \right| < \left( {1 - c} \right)\left| {f'(c)} \right|$$
D. None

**Answer:** D

<details><summary>Solution</summary>

If we consider the case where f(x) is a constant function, then its derivative f'(x) is equal to 0 for all x in the interval (0,1). 

Therefore, if we substitute this into the expressions provided in Options A, B and C, we would have :

Option A : |f(c) - f(1)| < |f'(c)| would become |constant - constant| < |0|, which is 0 < 0. This is not true.

Option B : |f(c) + f(1)| < (1 + c)|f'(c)| would become |constant + constant| < (1 + c)$$ \times $$0, which is a positive number < 0. This is not true.

Option C : |f(c) - f(1)| < (1 - c)|f'(c)| would become |constant - constant| < (1 - c)$$ \times $$0, which is 0 < 0. This is not true.

Hence, for the case where f(x) is a constant function, none of the options A, B and C are correct.

So, the correct answer would be Option D : None.

</details>

---

### Q210. (JEE MAIN 2020 · medium)

$$\mathop {\lim }\limits_{x \to 0} {\left( {{{3{x^2} + 2} \over {7{x^2} + 2}}} \right)^{{1 \over {{x^2}}}}}$$ is equal to

A. e
B. e^{2}
C. $${1 \over {{e^2}}}$$
D. $${1 \over e}$$

**Answer:** C

<details><summary>Solution</summary>

Given $$\mathop {\lim }\limits_{x \to 0} {\left( {{{3{x^2} + 2} \over {7{x^2} + 2}}} \right)^{{1 \over {{x^2}}}}}$$

Putting x = 0 we get 1^{$$\infty $$} form.

$$ \therefore $$ $${e^{\mathop {\lim }\limits_{x \to 0} {1 \over {{x^2}}}\left[ {{{3{x^2} + 2} \over {7{x^2} + 2}} - 1} \right]}}$$

= $${e^{\mathop {\lim }\limits_{x \to 0} {1 \over {{x^2}}}\left[ {{{ - 4{x^2}} \over {7{x^2} + 2}}} \right]}}$$

= e^{-4/2}

= e^{-2} = $${1 \over {{e^2}}}$$

</details>

---

### Q211. (JEE MAIN 2020 · hard)

Let f : R $$ \to $$ R be defined as

$$f\left( x \right) = \left\{ {\matrix{
   {{x^5}\sin \left( {{1 \over x}} \right) + 5{x^2},} & {x < 0}  \cr 
   {0,} & {x = 0}  \cr 
   {{x^5}\cos \left( {{1 \over x}} \right) + \lambda {x^2},} & {x > 0}  \cr 

 } } \right.$$

The value of $$\lambda $$ for which f ''(0) exists, is _______.


**Answer:** 5

<details><summary>Solution</summary>

If g(x) = x^{5}sin$$\left( {{1 \over x}} \right)$$

and h(x) = x^{5}cos$$\left( {{1 \over x}} \right)$$

then g''(0) = 0 and h''(0) = 0

So, f''(0^{+}
) = g''(0^{+}
) + 10 = 10

and f''(0^{–}) = h''(0^{–}) + 2$$\lambda $$ = f''(0^{+})

$$ \Rightarrow $$ 2$$\lambda $$ = 10

$$ \Rightarrow $$ $$\lambda $$ = 5

</details>

---

### Q212. (JEE MAIN 2020 · medium)

Let $$f(x) = x.\left[ {{x \over 2}} \right]$$,  for -10< x < 10, where [t] denotes the greatest integer function. Then the number of points of discontinuity of f is equal to _____.


**Answer:** 8

<details><summary>Solution</summary>

$$x \in ( - 10,10)$$

$$ \Rightarrow $$ $${x \over 2} \in ( - 5,5) \to 9$$ integers

check continuity at x = 0

$$\left. {\matrix{
   f & {(0) = } & 0  \cr 
   f & {({0^ + }) = } & 0  \cr 
   f & {({0^ - }) = } & 0  \cr 

 } } \right\}continuous\,at\,x = 0$$

function will be discontinuous when

$${x \over 2} =  \pm 4, \pm 3, \pm 2, \pm 1$$

For example checking continuity at x = 4

$$\left. {\matrix{
   f & {(4) = } & 4  \cr 
   f & {({4^ + }) = } & 4  \cr 
   f & {({4^ - }) = } & 3  \cr 

 } } \right\}discontinuous\,at\,x = 4$$

$$ \therefore $$ 8 points of discontinuity.

</details>

---

### Q213. (JEE MAIN 2020 · medium)

Suppose a differentiable function f(x) satisfies the identity 
f(x+y) = f(x) + f(y) + xy^{2} + x^{2}y, for all real x and y.

$$\mathop {\lim }\limits_{x \to 0} {{f\left( x \right)} \over x} = 1$$,  then f'(3) is equal to ______.


**Answer:** 10

<details><summary>Solution</summary>

Given, f(x + y) = f(x) + f(y) + xy^{2} + x^{2}y ...(1)

differentiating partially with respect to x,

f'(x+y) = f'(x) + 0 + y^{2} + y(2x) [y = constant]

Put x = 0 and y = x

$$ \therefore $$ f'(x) = f'(0) + x^{2} ....(2)

putting x = y = 0 at equation (1),

f(0) = 2f(0)

$$ \Rightarrow $$ f(0) = 0

Given, $$\mathop {\lim }\limits_{x \to 0} {{f(x)} \over x} = 1$$

This is in $$ \frac{0}{0}  $$ form, so we can apply L' hospital rule.

$$\mathop {\lim }\limits_{x \to 0} {{f'(x)} \over 1} = 1$$

$$ \Rightarrow f'(0) = 1$$

Putting value of f'(0) at equation (2), we get

f'(x) = 1 + x^{2}

$$ \therefore $$ f'(3) = 1 + 3^{2} = 10

</details>

---

### Q214. (JEE MAIN 2020 · hard)

If $$\mathop {\lim }\limits_{x \to 0} \left\{ {{1 \over {{x^8}}}\left( {1 - \cos {{{x^2}} \over 2} - \cos {{{x^2}} \over 4} + \cos {{{x^2}} \over 2}\cos {{{x^2}} \over 4}} \right)} \right\}$$ = 2^{-k}

then the value of k is _______ .


**Answer:** 8

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} \left\{ {{1 \over {{x^8}}}\left( {1 - \cos {{{x^2}} \over 2} - \cos {{{x^2}} \over 4} + \cos {{{x^2}} \over 2}\cos {{{x^2}} \over 4}} \right)} \right\} = {2^{ - k}}$$

$$ \Rightarrow $$ $$\mathop {\lim }\limits_{x \to 0} {{\left( {1 - \cos {{{x^2}} \over 2}} \right)} \over {4{{\left( {{{{x^2}} \over 2}} \right)}^2}}}{{\left( {1 - \cos {{{x^2}} \over 4}} \right)} \over {16{{\left( {{{{x^2}} \over 4}} \right)}^2}}} $$ = $${2^{ - k}}$$

$$ \Rightarrow $$ $$\mathop {\lim }\limits_{x \to 0} {{2{{\sin }^2}{{{x^2}} \over 4}} \over {16{{\left( {{{{x^2}} \over 4}} \right)}^2}}} \times {{2{{\sin }^2}{{{x^2}} \over 8}} \over {64{{\left( {{{{x^2}} \over 8}} \right)}^2}}}$$ = 2^{-k}

$$ \Rightarrow $$ $$ {1 \over 8} \times {1 \over {32}} = {2^{ - k}}$$

$$ \Rightarrow $$ 2^{-8} = 2^{-k} 

$$ \Rightarrow $$ k = 8

</details>

---

### Q215. (JEE MAIN 2020 · medium)

If $$\mathop {\lim }\limits_{x \to 1} {{x + {x^2} + {x^3} + ... + {x^n} - n} \over {x - 1}}$$ = 820,

(n $$ \in $$ N) then
the value of n is equal to _______.


**Answer:** 40

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 1} {{x + {x^2} + {x^3} + ... + {x^n} - n} \over {x - 1}}$$ = 820

As it is $$\left( {{0 \over 0}} \right)$$ form, Apply L'Hospital's Rule.

$$\mathop {\lim }\limits_{x \to 1} \left( {{{1 + 2x + 3{x^2} + ... + n{x^{n - 1}}} \over 1}} \right)$$ = 820

$$ \Rightarrow $$ 1 + 2 + 3 + .....+ n = 820

$$ \Rightarrow $$ $${{n\left( {n + 1} \right)} \over 2}$$ = 820

$$ \Rightarrow $$ n^{2} + n – 1640 = 0

$$ \Rightarrow $$ (n – 40)(n + 41) = 0

Since n $$ \in $$ N, so n = 40.

</details>

---

### Q216. (JEE MAIN 2020 · easy)

If the function ƒ defined on $$\left( { - {1 \over 3},{1 \over 3}} \right)$$ by

f(x) = $$\left\{ {\matrix{
   {{1 \over x}{{\log }_e}\left( {{{1 + 3x} \over {1 - 2x}}} \right),} & {when\,x \ne 0}  \cr 
   {k,} & {when\,x = 0}  \cr 

 } } \right.$$

is continuous, then
k is equal to_______.


**Answer:** 5

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} f\left( x \right)$$

= $$\mathop {\lim }\limits_{x \to 0} \left( {{{\ln \left( {1 + 3x} \right)} \over x} - {{\ln \left( {1 - 2x} \right)} \over x}} \right)$$

= $$\mathop {\lim }\limits_{x \to 0} \left( {3{{\ln \left( {1 + 3x} \right)} \over {3x}} - \left( { - 2} \right){{\ln \left( {1 - 2x} \right)} \over { - 2x}}} \right)$$

= 3 + 2 = 5

f(x) is continuous

$$ \therefore $$ $$\mathop {\lim }\limits_{x \to 0} f\left( x \right)$$ = f(0)

So f(0) = 5 = k

</details>

---

### Q217. (JEE MAIN 2020 · medium)

$$\mathop {\lim }\limits_{x \to 2} {{{3^x} + {3^{3 - x}} - 12} \over {{3^{ - x/2}} - {3^{1 - x}}}}$$  is equal to_______.


**Answer:** 36

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 2} {{{3^x} + {3^{3 - x}} - 12} \over {{3^{ - x/2}} - {3^{1 - x}}}}$$

let 3^{x/2} = t

= $$\mathop {\lim }\limits_{t \to 3} {{{t^2} + {{27} \over {{t^2}}} - 12} \over {{1 \over t} - {3 \over {{t^2}}}}}$$

= $$\mathop {\lim }\limits_{t \to 3} {{\left( {{t^2} - 9} \right)\left( {{t^2} - 3} \right)} \over {t - 3}}$$

= $$\mathop {\lim }\limits_{t \to 3} \left( {t + 3} \right)\left( {{t^2} - 3} \right)$$

= 6 $$ \times $$ 6

= 36

</details>

---

### Q218. (JEE MAIN 2020 · medium)

Let S be the set of points where the function, ƒ(x) = |2-|x-3||, x $$ \in $$ R is not differentiable. Then $$\sum\limits_{x \in S} {f(f(x))} $$  is equal to_____.


**Answer:** 3

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk6s1e062/21d9cf3a-4d5d-475a-8bd0-77c4639ef713/815c8ba0-5262-11ea-b62d-51ccc5d4afb6/file-7kd4dk6s1e063-347w.jpg)

f(x) is non-differentiable at x = 1, 3, 5

$$ \therefore $$ S is {1, 3, 5}

$$\sum\limits_{x \in S} {f(f(x))} $$

= f(f(1)) + f(f(3)) + f(f (5))

= f(0) + f(2) + f(0)

 = 1 + 1 + 1 = 3

</details>

---

### Q219. (JEE ADVANCED 2020 · hard)

Let the functions $$f:( - 1,1) \to R$$ and $$g:( - 1,1) \to ( - 1,1)$$ be defined by $$f(x) = |2x - 1| + |2x + 1|$$ and $$g(x) = x - [x]$$, where [x] denotes the greatest integer less than or equal to x. Let $$f\,o\,g:( - 1,1) \to R$$ be the composite function defined by $$(f\,o\,g)(x) = f(g(x))$$. Suppose c is the number of points in the interval ($$-$$1, 1) at which $$f\,o\,g$$ is NOT continuous, and suppose d is the number of points in the interval ($$-$$1, 1) at which $$f\,o\,g$$ is NOT differentiable. Then the value of c + d is ............


**Answer:** 4

<details><summary>Solution</summary>

The given functions $$f:( - 1,1) \to R$$ and $$g:( - 1,1) \to ( - 1,1)$$ be defined by $$f(x) = |2x - 1| + |2x + 1|$$ and $$g(x) = x - [x]$$.

As, we know the composite function (fog) (x) is discontinuous at the points, where g(x) is discontinuous for given domain. And, since g(x) is discontinuous at x = 0 lies in interval ($$-$$1, 1), so value of c = 1.

And, since (fog) (x) is not differentiable at the point where g(x) is not differentiable as well as at those points also where g(x) attains the values so that f(g(x)) is non-differentiable.

Since g(x) is not continuous at x = 0$$ \in $$ ($$-$$1, 1) so fog(x) is not differentiable and as $$f(x) = |2x - 1| + |2x + 1|$$ is not differentiable at x = $$-$$1/2 and 1/2, so (fog) (x) is not differentiable for those x, for which g(x) = $$-$$1/2 or 1/2.

But g(x) $$ \ge $$ 0, so g(x) can be 1/2 only and for x = $$-$$1/2 and 1/2, g(x) = $${1 \over 2}$$.

So, (fog) (x) is not differentiable at x = $$-$$1/2, 0, 1/2, therefore value of d = 3

$$ \therefore $$ c + d = 1 + 3 = 4.

</details>

---

### Q220. (JEE ADVANCED 2020 · hard)

The value of the limit

$$\mathop {\lim }\limits_{x \to {\pi  \over 2}} {{4\sqrt 2 (\sin 3x + \sin x)} \over {\left( {2\sin 2x\sin {{3x} \over 2} + \cos {{5x} \over 2}} \right) - \left( {\sqrt 2  + \sqrt 2 \cos 2x + \cos {{3x} \over 2}} \right)}}$$

is ...........


**Answer:** 8

<details><summary>Solution</summary>

The limit

$$\mathop {\lim }\limits_{x \to {\pi  \over 2}} {{4\sqrt 2 (\sin 3x + \sin x)} \over {\left( {2\sin 2x\sin {{3x} \over 2} + \cos {{5x} \over 2}} \right) - \left( {\sqrt 2  + \sqrt 2 \cos 2x + \cos {{3x} \over 2}} \right)}}$$

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 2}} {{4\sqrt 2 (2\sin 2x\cos x)} \over {2\sin 2x\sin {{3x} \over 2} + \left( {\cos {{5x} \over 2} - \cos {{3x} \over 2}} \right) - \sqrt 2 (1 + cos2x)}}$$

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 2}} {{8\sqrt 2 \sin 2x\cos x} \over {2\sin 2x\sin {{3x} \over 2} - 2\sin 2x\sin {x \over 2} - \sqrt 2 (2{{\cos }^2}x)}}$$

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 2}} {{4\sqrt 2 \sin 2x\cos x} \over {\sin 2x\left( {\sin {{3x} \over 2} - \sin {x \over 2}} \right) - \sqrt 2 {{\cos }^2}x}}$$

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 2}} {{4\sqrt 2 \sin 2x\cos x} \over {2\sin 2x\cos x\sin {x \over 2} - \sqrt 2 {{\cos }^2}x}}$$

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 2}} {{4\sqrt 2 \sin 2x} \over {2\sin 2x\sin {x \over 2} - \sqrt 2 \cos x}}$$

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 2}} {{8\sqrt 2 \sin x} \over {4\sin x\sin {x \over 2} - \sqrt 2 }}$$

$$ = {{8\sqrt 2 } \over {{4 \over {\sqrt 2 }} - \sqrt 2 }} = {{16} \over {4 - 2}} = 8$$

</details>

---

### Q221. (JEE ADVANCED 2020 · medium)

let e denote the base of the natural logarithm. The value of the real number a for which the right hand limit

$$\mathop {\lim }\limits_{x \to {0^ + }} {{{{(1 - x)}^{1/x}} - {e^{ - 1}}} \over {{x^a}}}$$

is equal to a non-zero real number, is .............


**Answer:** 1

<details><summary>Solution</summary>

The right hand limit

$$\mathop {\lim }\limits_{x \to {0^ + }} {{{{(1 - x)}^{1/x}} - {e^{ - 1}}} \over {{x^a}}}$$

$$ = \mathop {\lim }\limits_{x \to {0^ + }} {{{e^{\left\{ {{1 \over x}{{\log }_e}(1 - x)} \right\}}} - {e^{ - 1}}} \over {{x^a}}}$$

$$ = \mathop {\lim }\limits_{x \to {0^ + }} {{{e^{{1 \over x}\left( { - x - {{{x^2}} \over 2} - {{{x^3}} \over 3} - ...} \right)}} - {e^{ - 1}}} \over {{x^a}}}$$

$$ = \mathop {\lim }\limits_{x \to {0^ + }} {{{e^{ - 1}}.{e^{\left( { - {x \over 2} - {{{x^2}} \over 3} - {{{x^3}} \over 4} - ....} \right)}} - {e^{ - 1}}} \over {{x^a}}}$$

$$ = {e^{ - 1}}\mathop {\lim }\limits_{x \to {0^ + }} {{{e^{  \left( {-{x \over 2} - {{{x^2}} \over 3} - {{{x^3}} \over 4} - ....} \right)}} - 1} \over {{x^a}}}$$

$$ = {e^{ - 1}}\mathop {\lim }\limits_{x \to {0^ + }} {{{e^{\left( { - {x \over 2} - {{{x^2}} \over 3} - {{{x^3}} \over 4} - ...} \right)}} - 1} \over {^{\left( { - {x \over 2} - {{{x^2}} \over 3} - {{{x^3}} \over 4} - ...} \right)}}} \times {{\left( { - {x \over 2} - {{{x^2}} \over 3} - {{{x^3}} \over 4} - ...} \right)} \over {{x^a}}}$$

$$ = {e^{ - 1}}\mathop {\lim }\limits_{x \to {0^ + }} {{\left( { - {x \over 2} - {{{x^2}} \over 3} - {{{x^3}} \over 4} - ...} \right)} \over {{x^a}}}$$

$$ = {e^{ - 1}}\mathop {\lim }\limits_{x \to {0^ + }} \left( { - {1 \over 2}{x^{1 - a}} - {1 \over 3}{x^{2 - a}} - ...} \right)$$

The above limit will be non-zero, if a = 1. And at a = 1, the value of the limit is 

$$ = {e^{ - 1}}\left( { - {1 \over 2}} \right) =  - {1 \over {2e}}$$

</details>

---

### Q222. (JEE ADVANCED 2020 · medium)

Let f : R $$ \to $$ R and g : R $$ \to $$ R be functions 
satisfying f(x + y) = f(x) + f(y) + f(x)f(y) 
and f(x) = xg(x) for all x, y$$ \in $$R.
 If $$\mathop {\lim }\limits_{x \to 0} g(x) = 1$$, then which of the following statements is/are TRUE?

A. f is differentiable at every x$$ \in $$R
B. If g(0) = 1, then g is differentiable at every x$$ \in $$R
C. The derivative f'(1) is equal to 1
D. The derivative f'(0) is equal to 1

**Answer:** A

<details><summary>Solution</summary>

The given function f : R $$ \to $$ R is satisfying as

$$f(x + y) = f(x) + f(y) + f(x)f(y)$$

So, $$f'(x) = \mathop {\lim }\limits_{h \to 0} {{f(x + h) - f(x)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{f(x) + f(h) + f(x)f(h) - f(x)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{f(h)} \over h}(1 + f(x))$$

$$ \because $$ $$f(x) = xg(x) \Rightarrow g(x) = {{f(x)} \over x}$$

$$ \therefore $$ $$\mathop {\lim }\limits_{x \to 0} {{f(x)} \over x} = \mathop {\lim }\limits_{x \to 0} g(x) = 1$$ (given)

$$ \therefore $$ $$f'(x) = 1 + f(x)) \Rightarrow {{f'(x)} \over {1 + f(x)}} = 1$$

$$ \Rightarrow {\log _e}(1 + f(x)) = x + c$$

$$ \Rightarrow 1 + f(x) = {e^{x + c}}$$

$$ \Rightarrow f(x) = {e^{x + c}} - 1$$

$$ \because $$ $$f(0) = 0 \Rightarrow c = 0$$

Therefore, $$f(x) = {e^x} - 1$$ is differentiable at every $$x \in R$$.

And $$f'(x) = {e^x} \Rightarrow f'(0) = 1$$

Now, $$g(x) = f{{(x)} \over x} = {{{e^x} - 1} \over x}$$ and if g(0) = 1

LHD (at x = 0) of 

$$g(x) = \mathop {\lim }\limits_{h \to 0} {{g(0 - h) - g(0)} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{{{e^{ - h}} - 1} \over { - h}} - 1} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{e^{ - h}} - 1 + h} \over {{h^2}}} = {1 \over 2}$$

and, RHD (at x = 0) of

$$g(x) = \mathop {\lim }\limits_{h \to 0} {{g(0 + h) - g(0)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{e^h} - 1 - h} \over {{h^2}}} = {1 \over 2}$$

So, if g(0) = 1, then g is differentiable at every x$$ \in $$R.

</details>

---

### Q223. (JEE ADVANCED 2020 · hard)

Let the function f : R $$ \to $$ R be defined by f(x) = x^{3} $$-$$ x^{2} + (x $$-$$ 1)sin x and let g : R $$ \to $$ R be an arbitrary function. Let fg : R $$ \to $$ R be the product function defined by (fg)(x) = f(x)g(x). Then which of the following statements is/are TRUE?

A. If g is continuous at x = 1, then fg is differentiable at x = 1
B. If f g is differentiable at x = 1, then g is continuous at x = 1
C. If g is differentiable at x = 1, then fg is differentiable at x = 1
D. If f g is differentiable at x = 1, then g is differentiable at x = 1

**Answer:** A

<details><summary>Solution</summary>

Given functions f : R $$ \to $$ R be defined 

by f(x) = x^{3} $$-$$ x^{2} + (x + 1) sin x and g : R $$ \to $$ R be an arbitrary function.

Now, let g is continuous at x = 1, then

$$\mathop {\lim }\limits_{x \to {1^ - }} {{(fg)(x) - (fg)(1)} \over {x - 1}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{(fg)(1 - h) - (fg)(1)} \over {1 - h - 1}}$$

$$ \because $$ $$(fg)(x) = f(x)\,.\,g(x)$$ (given)

$$ = \mathop {\lim }\limits_{h \to 0} {{f(1 - h)\,.\,g(1 - h) - f(1)\,.\,g(1)} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{f(1 - h)\,.\,g(1)} \over { - h}}$$

{$$ \because $$ f(1) = 0 and g is continuous at x = 1, so g(1 $$-$$ h) = g(1)}

$$ = g(1)\mathop {\lim }\limits_{h \to 0} {{{{(1 - h)}^2}( - h) + ( - h)\sin (1 - h)} \over { - h}}$$

$$ = (1 + \sin 1)g(1)$$

Similarly, $$\mathop {\lim }\limits_{x \to {1^ + }} {{(fg)(x) - (fg)(1)} \over {x - 1}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{f(1 - h)\,.\,g(1)} \over h}$$

$$ = g(1)\mathop {\lim }\limits_{h \to 0} {{{{(1 + h)}^2}(h) + h\sin (1 + h)} \over h}$$

$$ = (1 + \sin 1)g(1)$$

$$ \because $$ RHD and LHD of function fg at x = 1 is finitely exists and equal, so fg is differentiable at x = 1

Now, let (fg)(x) is differentiable at x = 1, so

$$\mathop {\lim }\limits_{x \to {1^ - }} {{(fg)(x) - (fg)(1)} \over {x - 1}} = \mathop {\lim }\limits_{x \to {1^ + }} {{(fg)(x) - (fg)(1)} \over {x - 1}}$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to {1^ - }} {{f(x)g(x) - f(1)g(1)} \over {x - 1}} = \mathop {\lim }\limits_{x \to {1^ + }} {{f(x)g(x) - f(1)g(1)} \over {x - 1}}$$

$$ \Rightarrow $$ $$\mathop {\lim }\limits_{x \to {1^ - }} {{f(x)g(x)} \over {x - 1}} = \mathop {\lim }\limits_{x \to {1^ + }} {{f(x)g(x)} \over {x - 1}}$$ {$$ \because $$ f(1) = 0}

$$ \Rightarrow $$ $$\mathop {\lim }\limits_{h \to 0} {{f(1 - h)\,g(1 - h)} \over { - h}} = \mathop {\lim }\limits_{h \to 0} {{f(1 + h)\,g(1 + h)} \over h}$$

$$ \Rightarrow $$ $$\mathop {\lim }\limits_{h \to 0} {{[{{(1 - h)}^2}( - h) + ( - h)\sin (1 + h)]g(1 + h)} \over { - h}}$$

= $$\mathop {\lim }\limits_{h \to 0} {{[{{(1 + h)}^2}(h) + (h)\sin (1 + h)]g(1 + h)} \over h}$$

$$\mathop {\lim }\limits_{h \to 0} \,[{(1 - h)^2} + \sin (1 - h)]g(1 - h) $$

$$= \mathop {\lim }\limits_{h \to 0} \,[{(1 + h)^2} + \sin (1 + h)]g(1 + h)$$

It does not mean that g(x) is continuous or differentiable at x = 1.

But if g is differentiable at x = 1, then it must be continuous at x = 1 and so fg is differentiable at x = 1.

</details>

---

### Q224. (JEE MAIN 2019 · medium)

$$\mathop {\lim }\limits_{x \to 0} {{x + 2\sin x} \over {\sqrt {{x^2} + 2\sin x + 1}  - \sqrt {{{\sin }^2}x - x + 1} }}$$ is :

A. 6
B. 1
C. 3
D. 2

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/3rsa0w4kejxj337zk/64a8a64d-9f24-4348-9808-c91a79fa0ca2/27813300-9b48-11e9-a4ff-cd603c22e5ad/file-3rsa0w4kejxj337zl.jpg)

</details>

---

### Q225. (JEE MAIN 2019 · medium)

Let f(x) = 5 – |x – 2| and g(x) = |x + 1|, x $$ \in $$ R. If f(x) attains maximum value at $$\alpha $$ and g(x) attains
minimum value at $$\beta $$, then 
$$\mathop {\lim }\limits_{x \to -\alpha \beta } {{\left( {x - 1} \right)\left( {{x^2} - 5x + 6} \right)} \over {{x^2} - 6x + 8}}$$ is equal to :

A. $${1 \over 2}$$
B. $$-{1 \over 2}$$
C. $${3 \over 2}$$
D. $$-{3 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

From f(x) = 5 - | x - 2 |

maximum value of f(x) is at x = 2

From g(x) = | x + 1 |

minimum value of g(x) is at x = -1

$$ \therefore $$ $$\alpha \beta $$ = - 2

$$ \Rightarrow $$  $$\mathop {\lim }\limits_{x \to 2} {{(x - 1)(x - 2)(x - 3)} \over {(x - 2)(x - 4)}}$$

$$ \Rightarrow $$ $${{(2 - 1)(2 - 3)} \over {(2 - 4)}} = {1 \over 2}$$

</details>

---

### Q226. (JEE MAIN 2019 · medium)

If $$\alpha $$ and $$\beta $$ are the roots of the equation 375x^{2}
– 25x – 2 = 0, then $$\mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 1}^n {{\alpha ^r}}  + \mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 1}^n {{\beta ^r}} $$ is equal to :

A. $${7 \over {116}}$$
B. $${{29} \over {348}}$$
C. $${1 \over {12}}$$
D. $${{21} \over {346}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\alpha $$ and $$\beta $$ are the two root of 375x^{2} - 25x - 2 = 0

Both of the roots are lie in (-1, 1) hence sum of given series is finite

$$\mathop {\lim }\limits_{n \to \infty } \left( {{\alpha  \over {1 - \alpha }} + {\beta  \over {1 - \beta }}} \right) = {{\alpha (1 - \beta ) + \beta (1 - \alpha )} \over {(1 - \alpha )(1 - \beta )}}$$

$$ \Rightarrow {{\left( {\alpha  + \beta } \right) - 2\alpha \beta } \over {1 - (\alpha  + \beta ) + \alpha \beta }} = {{25 - 2( - 2)} \over {375 - 25 - 2}} = {{29} \over {348}}$$

</details>

---

### Q227. (JEE MAIN 2019 · medium)

If $$\mathop {\lim }\limits_{x \to 1} {{{x^2} - ax + b} \over {x - 1}} = 5$$, then a + b is equal to :

A. 1
B. - 4
C. - 7
D. 5

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 1} {{{x^2} - ax + b} \over {x - 1}} = 5$$

$$ \Rightarrow $$ $${(1)^2} - a(1) + b = 0$$

$$ \Rightarrow $$$$1 - a + b = 0$$

$$ \Rightarrow $$$$a - b = 1\,\,......(1)$$

Now 'L' hospital rule

2x - a = 5

$$ \Rightarrow $$2 - a = 5 ($$ \because $$ x = 1)

$$ \Rightarrow $$ a = - 3

By putting a = -3 in (1)

$$ \Rightarrow $$ b = -4

$$ \therefore $$ a + b = -7

</details>

---

### Q228. (JEE MAIN 2019 · easy)

If $$\mathop {\lim }\limits_{x \to 1} {{{x^4} - 1} \over {x - 1}} = \mathop {\lim }\limits_{x \to k} {{{x^3} - {k^3}} \over {{x^2} - {k^2}}}$$,  then k is :

A. $${3 \over 2}$$
B. $${8 \over 3}$$
C. $${4 \over 3}$$
D. $${3 \over 8}$$

**Answer:** B

<details><summary>Solution</summary>

If $$\mathop {\lim }\limits_{x \to 1} {{{x^4} - 1} \over {x - 1}} = \mathop {\lim }\limits_{x \to K} \left( {{{{x^3} - {k^3}} \over {{x^2} - {k^2}}}} \right)$$

**L·H·S·**

$$\mathop {Lt}\limits_{x \to 1} {{{x^4} - 1} \over {x - 1}} = \left( {{0 \over 0}form} \right)$$

$$ \Rightarrow \mathop {Lt}\limits_{x \to 1} {{4{x^3}} \over 1} = 4$$

Now, $$\mathop {\lim }\limits_{x \to K} \left( {{{{x^3} - {k^3}} \over {{x^2} - {k^2}}}} \right)$$ = 4

$$ \Rightarrow \mathop {\lim }\limits_{x \to K} {{3{x^2}} \over {2x}} = 4$$

$$ \Rightarrow {3 \over 2}k = 4 \Rightarrow k = {8 \over 3}$$

</details>

---

### Q229. (JEE MAIN 2019 · medium)

If$$f(x) = \left\{ {\matrix{
   {{{\sin (p + 1)x + \sin x} \over x}} & {,x < 0}  \cr 
   q & {,x = 0}  \cr 
   {{{\sqrt {x + {x^2}}  - \sqrt x } \over {{x^{{\raise0.5ex\hbox{$\scriptstyle 3$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 2$}}}}}}} & {,x > 0}  \cr 

 } } \right.$$

is continuous at x = 0, then the ordered pair (p, q) is equal to

A. $$\left( { - {3 \over 2}, - {1 \over 2}} \right)$$
B. $$\left( { - {1 \over 2},{3 \over 2}} \right)$$
C. $$\left( { - {3 \over 2},  {1 \over 2}} \right)$$
D. $$\left( {  {5 \over 2},  {1 \over 2}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   {{{\sin (p + 1)x + \sin x} \over x}} & {x < 0}  \cr 
   q & {x = 0}  \cr 
   {{{\sqrt {{x^2} + x}  - \sqrt x } \over {{x^{{3 \over 2}}}}}} & {x > 0}  \cr 

 } } \right.$$

is continuous at x = 0

So f(0^{–}) = f(0) = f (0^{+}) ... (1)

$$f({0^ - }) = \mathop {lt}\limits_{h \to 0} f(0 - h)$$

$$ \Rightarrow \mathop {lt}\limits_{h \to 0} {{\sin (p + 1)( - h) + \sin ( - h)} \over { - h}}$$

$$ \Rightarrow \mathop {lt}\limits_{h \to 0} \left[ {{{ - \sin (p + 1)h} \over { - h}} + {{\sinh } \over h}} \right]$$

$$ \Rightarrow \mathop {\lim }\limits_{h \to 0} {{\sin (p + 1)h} \over {h(p + 1)}} \times (p + 1) + \mathop {\lim }\limits_{h \to 0} {{\sinh } \over h}$$

= (p + 1) + 1 = p + 2 ...... (2)

Now $$f({0^ + }) = \mathop {\lim }\limits_{h \to 0} (0 + h) = \mathop {\lim }\limits_{h \to 0} {{\sqrt {{h^2} + h}  - \sqrt h } \over {{h^{3/2}}}}$$

$$ \Rightarrow \mathop {\lim }\limits_{h \to 0} {{{{(h)}^{{1 \over 2}}}\left[ {\sqrt {h + 1}  - 1} \right]} \over {h\left( {{h^{{1 \over 2}}}} \right)}}$$

$$ \Rightarrow \mathop {\lim }\limits_{h \to 0} {{\sqrt {h + 1}  - 1} \over h} \times {{\sqrt {h + 1}  + 1} \over {\sqrt {h + 1}  + 1}}$$

$$ \Rightarrow \mathop {\lim }\limits_{h \to 0} {{h + 1 - 1} \over {h\left( {\sqrt {h + 1}  + 1} \right)}}$$

$$ \Rightarrow \mathop {\lim }\limits_{h \to 0} {1 \over {\sqrt {h + 1}  + 1}} = {1 \over {1 + 1}} = {1 \over 2}$$ ..... (3)

Now, from equation (1)

 f(0^{–}) = f(0) = f(0^{+})

p + 2 = q = 1/2

So, $$q = {1 \over 2}$$ and $$p = {1 \over 2} - 2 = {{ - 3} \over 2}$$

$$(p,q) \equiv \left( { - {3 \over 2},{1 \over 2}} \right)$$

</details>

---

### Q230. (JEE MAIN 2019 · medium)

Let f : R $$ \to $$  R be differentiable at c $$ \in $$ R and f(c) = 0. If g(x) = |f(x)| , then at x = c, g is :

A. differentiable if f '(c) = 0
B. differentiable if f '(c) $$ \ne $$ 0
C. not differentiable
D. not differentiable if f '(c) = 0

**Answer:** A

<details><summary>Solution</summary>

$$g'(c) = \mathop {\lim }\limits_{x \to c} {{g(x) - g(c)} \over {x - c}}$$

$$ \Rightarrow g'(c) = \mathop {\lim }\limits_{x \to c} {{\left| {f(x)} \right| - \left| {f(c)} \right|} \over {x - c}}$$

$$ \therefore $$ f(c) = 0

$$ \Rightarrow g'(c) = \mathop {\lim }\limits_{x \to c} {{\left| {f(x)} \right|} \over {x - c}}$$

$$ \Rightarrow g'(c) = \mathop {\lim }\limits_{x \to c} {{f(x)} \over {x - c}}$$ if f(x) > 0

and $$g'(c) = \mathop {\lim }\limits_{x \to c} {{ - f(x)} \over {x - c}}$$ if f(x) < 0

$$ \Rightarrow g'(c) = f'(c) =  - f'(c)$$

$$ \Rightarrow $$ 2f'(c) = 0

$$ \Rightarrow $$ f'(c) = 0

</details>

---

### Q231. (JEE MAIN 2019 · medium)

If $$f(x) = [x] - \left[ {{x \over 4}} \right]$$ ,x $$ \in $$
4
, where [x] denotes the
greatest integer function, then

A. Both $$\mathop {\lim }\limits_{x \to 4 - } f(x)$$ and $$\mathop {\lim }\limits_{x \to 4 + } f(x)$$ exist but are not
equal
B. f is continuous at x = 4
C. $$\mathop {\lim }\limits_{x \to 4 + } f(x)$$ exists but $$\mathop {\lim }\limits_{x \to 4 - } f(x)$$ does not exist
D. $$\mathop {\lim }\limits_{x \to 4 - } f(x)$$ exists but $$\mathop {\lim }\limits_{x \to 4 + } f(x)$$ does not exist

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = [x] - \left[ {{x \over 4}} \right]$$

Here check continuty at x = 4

LHL = $$\mathop {\lim }\limits_{x \to {4^ - }} f\left( x \right)$$

= $$\mathop {\lim }\limits_{x \to {4^ - }} \left[ x \right] - \left[ {{x \over 4}} \right]$$

= $$\mathop {\lim }\limits_{h \to 0} \left[ {4 - h} \right] - \left[ {{{4 - h} \over 4}} \right]$$

= 3 - 0 = 3

h $$ \to $$ 0 means h > 0 (very small positive value)

So 4 - h = 3.something (means less than 4)

$$ \therefore $$ [4 - h] = [3.something] = 3

and $$\left[ {{{4 - h} \over 4}} \right]$$ = [0.something] = 0

RHL = $$\mathop {\lim }\limits_{x \to {4^ + }} f\left( x \right)$$

= $$\mathop {\lim }\limits_{x \to {4^ + }} \left[ x \right] - \left[ {{4 \over x}} \right]$$

= $$\mathop {\lim }\limits_{h \to 0} \left[ {4 + h} \right] - \left[ {{{4 + h} \over 4}} \right]$$

= 4 - 1 = 3

Here [4 + h] = [4.something] = 4

and $$\left[ {{{4 + h} \over 4}} \right]$$ = [1.something] = 1

And f(4) = $$\left[ 4 \right] - \left[ {{4 \over 4}} \right]$$ = 4 - 1 = 3

As LHL = RHL = f(4)

$$ \therefore $$ f is continuous at x = 4.

</details>

---

### Q232. (JEE MAIN 2019 · medium)

If the function $$f(x) = \left\{ {\matrix{
   {a|\pi  - x| + 1,x \le 5}  \cr 
   {b|x - \pi | + 3,x > 5}  \cr 

 } } \right.$$

is
continuous at x = 5, then the value of a – b is :-

A. $${2 \over {\pi - 5 }}$$
B. $${2 \over {5 - \pi }}$$
C. $${-2 \over {\pi + 5 }}$$
D. $${2 \over {\pi + 5 }}$$

**Answer:** B

<details><summary>Solution</summary>

As f(x) is continuous at x = 5 then

$$\mathop {\lim }\limits_{x \to {5^ - }} f\left( x \right) = f\left( 5 \right) = \mathop {\lim }\limits_{x \to {5^ + }} f\left( x \right)$$

$$ \Rightarrow $$ $$\mathop {\lim }\limits_{h \to 0} f\left( {5 - h} \right) = f\left( 5 \right) = \mathop {\lim }\limits_{h \to 0} f\left( {5 + h} \right)$$

$$ \Rightarrow $$ $$\mathop {\lim }\limits_{h \to 0} \left( {a\left| {\pi  - \left( {5 - h} \right)} \right| + 1} \right) = a\left| {\pi  - 5} \right| + 1$$

 = $$\mathop {\lim }\limits_{h \to 0} \left( {b\left| {5 + h - \pi } \right| + 3} \right)$$

$$ \Rightarrow $$ $${a\left| {\pi  - 5} \right| + 1}$$ = $$a\left| {\pi  - 5} \right| + 1$$

= $${b\left| {5 - \pi } \right| + 3}$$

**Note :** As $$\pi $$ = 3.14, then $$\pi $$ - 5 = 3.14 - 5 = -1.84 < 0

$$ \therefore $$ $${\left| {\pi  - 5} \right|}$$ = - ($$\pi $$ - 5) and $${\left| {5 - \pi } \right|}$$ = (5 - $$\pi $$)

$$ \Rightarrow $$ $$ - a\left( {\pi  - 5} \right) + 1$$ = $$ - a\left( {\pi  - 5} \right) + 1$$ = $${b\left( {5 - \pi } \right) + 3}$$

$$ \Rightarrow $$ $$ - a\left( {\pi  - 5} \right) + 1$$ = $${b\left( {5 - \pi } \right) + 3}$$

$$ \Rightarrow $$ $$\left( {a - b} \right)\left( {5 - \pi } \right) = 2$$

$$ \Rightarrow $$ $$\left( {a - b} \right) = {2 \over {\left( {5 - \pi } \right)}}$$

</details>

---

### Q233. (JEE MAIN 2019 · medium)

Let ƒ(x) = 15 – |x – 10|; x $$ \in $$ R. Then the set
of all values of x, at which the function,
g(x) = ƒ(ƒ(x)) is not differentiable, is :

A. {10,15}
B. {5,10,15,20}
C. {10}
D. {5,10,15}

**Answer:** D

<details><summary>Solution</summary>

ƒ(x) = 15 – |x – 10|

g(x) = ƒ(ƒ(x)) = 15 – |ƒ(x) – 10|

= 15 – |15 – |x – 10| – 10|

= 15 – |5 – |x – 10||

As this is a linear expression so it is non differentiable when value inside the modulus is zero.

So non differentiable when

x – 10 = 0 $$ \Rightarrow $$ x = 10

and 5 – |x – 10| = 0

$$ \Rightarrow $$ |x – 10| = 5

$$ \Rightarrow $$ x - 10 = $$ \pm $$ 5

$$ \Rightarrow $$ x = 5, 15

$$ \therefore $$ g(x) is not differentiable at x = 5, 10, 15.

</details>

---

### Q234. (JEE MAIN 2019 · medium)

If the function ƒ defined on , $$\left( {{\pi  \over 6},{\pi  \over 3}} \right)$$ by
$$$f(x) = \left\{ {\matrix{
   {{{\sqrt 2 {\mathop{\rm cosx}\nolimits}  - 1} \over {\cot x - 1}},} & {x \ne {\pi  \over 4}}  \cr 
   {k,} & {x = {\pi  \over 4}}  \cr 

 } } \right.$$$
is continuous, then
k is equal to

A. 1
B. 1 / $$\sqrt 2$$
C. $${1 \over 2}$$
D. 2

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{\sqrt 2 \cos x - 1} \over {\cot x - 1}}$$ = f($${{\pi  \over 4}}$$) = k

$$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{\sqrt 2 \cos x - 1} \over {\cot x - 1}}$$ ($${0 \over 0}$$ form) = k

$$ \Rightarrow $$ $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{ - \sqrt 2 \sin x} \over {-\cos e{c^2}x}}$$ (Using L Hospital Rule)

$$ \Rightarrow $$ $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} \sqrt 2 {\sin ^3}x$$ = k

$$ \Rightarrow $$ k = $$\sqrt 2 {\left( {{1 \over {\sqrt 2 }}} \right)^3}$$ = $${1 \over 2}$$

</details>

---

### Q235. (JEE MAIN 2019 · medium)

Let ƒ : R $$ \to $$ R be a differentiable function
satisfying ƒ'(3) + ƒ'(2) = 0.

Then $$\mathop {\lim }\limits_{x \to 0} {\left( {{{1 + f(3 + x) - f(3)} \over {1 + f(2 - x) - f(2)}}} \right)^{{1 \over x}}}$$ is equal to

A. e
B. e^{2}
C. e^{–1}
D. 1

**Answer:** D

<details><summary>Solution</summary>

The general formula for indeterminate form 1^{$$\infty $$} is

$$\mathop {\lim }\limits_{x \to a} {\left( {f\left( x \right)} \right)^{g\left( x \right)}} = {e^{\mathop {\lim }\limits_{x \to a} g\left( x \right)\left( {f\left( x \right) - 1} \right)}}$$

I = $$\mathop {\lim }\limits_{x \to 0} {\left( {{{1 + f(3 + x) - f(3)} \over {1 + f(2 - x) - f(2)}}} \right)^{{1 \over x}}}$$

Here I is in 1^{$$\infty $$} form.

$$ \therefore $$ I = $${e^{\mathop {\lim }\limits_{x \to 0} \left( {{{1 + f\left( {3 + x} \right) - f\left( 3 \right)} \over {1 + f\left( {2 - x} \right) - f\left( 2 \right)}} - 1} \right){1 \over x}}}$$

= $${e^{\mathop {\lim }\limits_{x \to 0} \left( {{{1 + f\left( {3 + x} \right) - f\left( 3 \right) - 1 - f\left( {2 - x} \right) + f\left( 2 \right)} \over {1 + f\left( {2 - x} \right) - f\left( 2 \right)}}} \right){1 \over x}}}$$

= $${e^{\mathop {\lim }\limits_{x \to 0} \left( {{{f\left( {3 + x} \right) - f\left( 3 \right) - f\left( {2 - x} \right) + f\left( 2 \right)} \over {1 + f\left( {2 - x} \right) - f\left( 2 \right)}}} \right){1 \over x}}}$$

Here $${{{f\left( {3 + x} \right) - f\left( 3 \right) - f\left( {2 - x} \right) + f\left( 2 \right)} \over x}}$$ is in $${0 \over 0}$$ form.

So using L'Hopital rule we get

= $${e^{\mathop {\lim }\limits_{x \to 0} \left( {{{f'\left( {3 + x} \right) + f'\left( {2 - x} \right)} \over 1}} \right).\mathop {\lim }\limits_{x \to 0} \left( {{1 \over {1 + f\left( {2 - x} \right) - f\left( 2 \right)}}} \right)}}$$

= $${e^{\left( {f'\left( 3 \right) + f'\left( 2 \right)} \right).1}}$$

= e^{0}  [ as given ƒ'(3) + ƒ'(2) = 0 ]

= 1

</details>

---

### Q236. (JEE MAIN 2019 · medium)

Let ƒ : [–1,3] $$ \to $$ R be defined as

$$f(x) = \left\{ {\matrix{
   {\left| x \right| + \left[ x \right]} & , & { - 1 \le x < 1}  \cr 
   {x + \left| x \right|} & , & {1 \le x < 2}  \cr 
   {x + \left[ x \right]} & , & {2 \le x \le 3}  \cr 

 } } \right.$$

where [t] denotes the greatest integer less than
or equal to t. Then, ƒ is discontinuous at:

A. only three points
B. four or more points
C. only two points
D. only one point

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   {\left| x \right| + \left[ x \right]} & , & { - 1 \le x < 1}  \cr 
   {x + \left| x \right|} & , & {1 \le x < 2}  \cr 
   {x + \left[ x \right]} & , & {2 \le x \le 3}  \cr 

 } } \right.$$

= $$ = \left\{ {\matrix{
   { - x - 1,} & { - 1 \le x < 0}  \cr 
   {x,} & {0 \le x < 1}  \cr 
   {2x,} & {1 \le x < 2}  \cr 
   {x + 2,} & {2 \le x < 3}  \cr 
   {6,} & {x = 3}  \cr 

 } } \right.$$

f(-1) = $$\mathop {\lim }\limits_{x \to  - 1} \left( { - x - 1} \right)$$ =  -( -1) - 1 = 0

f(-1^{+}) = $$\mathop {\lim }\limits_{x \to  - {1^ + }} \left( { - x - 1} \right)$$ = 0

$$ \therefore $$ f(x) is continuous at x = - 1

f(0^{-}) =$$\mathop {\lim }\limits_{x \to {0^ - }} \left( { - x - 1} \right)$$

 =  -(0) - 1 = - 1

f(0) = $$\mathop {\lim }\limits_{x \to 0} \left( x \right)$$ = 0

f(0^{+}) = $$\mathop {\lim }\limits_{x \to {0^ + }} \left( x \right)$$ = 0

$$ \therefore $$ f(x) is discontinuous at x = 0

f(1^{-}) = $$\mathop {\lim }\limits_{x \to {1^ - }} \left( x \right)$$ = 1

f(1) = $$\mathop {\lim }\limits_{x \to 1} \left( {2x} \right)$$ = 2

f(1^{+}) = $$\mathop {\lim }\limits_{x \to {1^ + }} \left( {2x} \right)$$ = 2

$$ \therefore $$ f(x) is discontinuous at x = 1

f(3^{-}) = $$\mathop {\lim }\limits_{x \to {3^ - }} \left( {x + 2} \right)$$ = 3 + 2 = 5

f(3) = 6

$$ \therefore $$ f(x) is discontinuous at x = 3

So, f(x) is discontinuous at x = {0, 1, 3}.

</details>

---

### Q237. (JEE MAIN 2019 · medium)

$$\mathop {\lim }\limits_{x \to 0} {{{{\sin }^2}x} \over {\sqrt 2  - \sqrt {1 + \cos x} }}$$ equals:

A. $$ \sqrt 2$$
B. $$2 \sqrt 2$$
C. 4
D. $$4 \sqrt 2$$

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{{{\sin }^2}x} \over {\sqrt 2  - \sqrt {1 + \cos x} }}$$

= $$\mathop {\lim }\limits_{x \to 0} \left( {{{{{\sin }^2}x} \over {\sqrt 2  - \sqrt {1 + \cos x} }}} \right)\left( {{{\sqrt 2  + \sqrt {1 + \cos x} } \over {\sqrt 2  + \sqrt {1 + \cos x} }}} \right)$$

= $$\mathop {\lim }\limits_{x \to 0} \left( {{{{{\sin }^2}x} \over {1 - \cos x}}} \right)\left( {\sqrt 2  + \sqrt {1 + \cos x} } \right)$$

= $$\mathop {\lim }\limits_{x \to 0} \left( {{{{{\sin }^2}x} \over {2{{\sin }^2}\left( {{x \over 2}} \right)}}} \right)\left( {\sqrt 2  + \sqrt {1 + \cos x} } \right)$$

= $$\mathop {\lim }\limits_{x \to 0} {1 \over 2}{\left( {{{\sin x} \over x}} \right)^2}{x^2}{\left( {{{{x \over 2}} \over {\sin {x \over 2}}}} \right)^2}{1 \over {{{{x^2}} \over 4}}}\left( {\sqrt 2  + \sqrt {1 + \cos x} } \right)$$

= $${1 \over 2} \times 4 \times 2\sqrt 2 $$

= $$4\sqrt 2 $$

</details>

---

### Q238. (JEE MAIN 2019 · medium)

Let f be a differentiable function such that f(1) = 2 and f '(x) = f(x) for all x $$ \in $$ R R. If h(x) = f(f(x)), then h'(1) is equal to :

A. 4e
B. 2e^{2}
C. 4e^{2}
D. 2e

**Answer:** A

<details><summary>Solution</summary>

$${{f'(x)} \over {f(x)}} = 1\forall x \in R$$

Intergrate & use f(1) = 2

f(x) = 2e^{x-1} $$ \Rightarrow $$   f '(x) = 2e^{x$$-$$1}

h(x) = f(f(x)) $$ \Rightarrow $$ h'(x) = f '(f(x))  f'(x)

h'(1) = f '(f(1)) f'(1)

= f '(2) f '(1)

= 2e . 2 = 4e

</details>

---

### Q239. (JEE MAIN 2019 · medium)

$$\mathop {\lim }\limits_{x \to {1^ - }} {{\sqrt \pi   - \sqrt {2{{\sin }^{ - 1}}x} } \over {\sqrt {1 - x} }}$$ is equal to :

A. $$\sqrt {{2 \over \pi }} $$
B. $${1 \over {\sqrt {2\pi } }}$$
C. $$\sqrt {{\pi  \over 2}} $$
D. $$\sqrt \pi  $$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {1^ - }} {{\sqrt \pi   - \sqrt {2{{\sin }^{ - 1}}x} } \over {\sqrt {1 - x} }} \times {{\sqrt \pi   + \sqrt {2{{\sin }^{ - 1}}} } \over {\sqrt \pi   + \sqrt {2{{\sin }^{ - 1}}x} }}$$

$$\mathop {\lim }\limits_{x \to {1^ - }} {{2\left( {{\pi  \over 2} - {{\sin }^{ - 1}}x} \right)} \over {\sqrt {1 - x} \left( {\sqrt \pi   + \sqrt {2{{\sin }^{ - 1}}x} } \right)}}$$

$$\mathop {\lim }\limits_{x \to {1^ - }} {{2{{\cos }^{ - 1}}x} \over {\sqrt {1 - x} }}.{1 \over {2\sqrt \pi  }}$$

Put  $$x = \cos \theta $$

$$\mathop {\lim }\limits_{x \to {0^ + }} {{2\theta } \over {\sqrt 2 \sin \left( {{\theta  \over 2}} \right)}}.{1 \over {2\sqrt \pi  }}$$

$$ = \sqrt {{2 \over \pi }} $$

</details>

---

### Q240. (JEE MAIN 2019 · medium)

$$\mathop {\lim }\limits_{x \to \pi /4} {{{{\cot }^3}x - \tan x} \over {\cos \left( {x + {\pi  \over 4}} \right)}}$$ is :

A. $$8\sqrt 2 $$
B. 4
C. $$4\sqrt 2 $$
D. 8

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to \pi /4} {{{{\cot }^3}x - \tan x} \over {\cos \left( {x + {\pi  \over 4}} \right)}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{{1 \over {{{\tan }^3}x}} - \tan x} \over {\cos \left( {x + {\pi  \over 4}} \right)}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{1 - {{\tan }^4}x} \over {\left( {{{\tan }^3}x} \right)\cos \left( {x + {\pi  \over 4}} \right)}}$$

=$$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{\left( {1 - {{\tan }^2}x} \right)\left( {1 + {{\tan }^2}x} \right)} \over {\left( {{{\tan }^3}x} \right)\cos \left( {x + {\pi  \over 4}} \right)}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{\left( {1 - {{\tan }^2}x} \right)\left( {1 + {{\tan }^2}{\pi  \over 4}} \right)} \over {\left( {{{\tan }^3}{\pi  \over 4}} \right)\cos \left( {x + {\pi  \over 4}} \right)}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{\left( {1 - {{\tan }^2}x} \right)\left( {1 + 1} \right)} \over {1.\cos \left( {x + {\pi  \over 4}} \right)}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{2\left( {1 - {{\tan }^2}x} \right)} \over {\left( {{{\cos x - \sin x} \over {\sqrt 2 }}} \right)}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{2\sqrt 2 \left( {1 - {{{{\sin }^2}x} \over {{{\cos }^2}x}}} \right)} \over {\left( {\cos x - \sin x} \right)}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{2\sqrt 2 \left( {{{\cos }^2}x - {{\sin }^2}x} \right)} \over {{{\cos }^2}x\left( {\cos x - \sin x} \right)}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{2\sqrt 2 \left( {\cos x + \sin x} \right)\left( {\cos x - \sin x} \right)} \over {{{\cos }^2}x\left( {\cos x - \sin x} \right)}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{2\sqrt 2 \left( {\cos x + \sin x} \right)} \over {{{\cos }^2}x}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{2\sqrt 2 \left( {\cos {\pi  \over 4} + \sin {\pi  \over 4}} \right)} \over {{{\cos }^2}{\pi  \over 4}}}$$

= $${{2\sqrt 2 \left( {{1 \over {\sqrt 2 }} + {1 \over {\sqrt 2 }}} \right)} \over {{1 \over 2}}}$$

= $${{2\sqrt 2 \left( {{2 \over {\sqrt 2 }}} \right)} \over {{1 \over 2}}}$$

= 8

**Other Method :**

$$\mathop {\lim }\limits_{x \to \pi /4} {{{{\cot }^3}x - \tan x} \over {\cos \left( {x + {\pi  \over 4}} \right)}}$$

This is in $${0 \over 0}$$ form so L' Hospital rule is applicable.

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{3{{\cot }^3}x\left( { - \cos e{c^2}x} \right) - {{\sec }^2}x} \over { - \sin \left( {x + {\pi  \over 4}} \right)}}$$

= $${{3 \times 1\left( { - {{\left( {\sqrt 2 } \right)}^2}} \right) - {{\left( {\sqrt 2 } \right)}^2}} \over { - 1}}$$

= $${{ - 6 - 2} \over { - 1}}$$ = 8

</details>

---

### Q241. (JEE MAIN 2019 · medium)

Let S be the set of all points in (–$$\pi $$, $$\pi $$) at which the function, f(x) = min{sin x, cos x} is not differentiable. Then S is a subset of which of the following ?

A. $$\left\{ { - {\pi  \over 2}, - {\pi  \over 4},{\pi  \over 4},{\pi  \over 2}} \right\}$$
B. $$\left\{ { - {{3\pi } \over 4}, - {\pi  \over 2},{\pi  \over 2},{{3\pi } \over 4}} \right\}$$
C. $$\left\{ { - {\pi  \over 4},0,{\pi  \over 4}} \right\}$$
D. $$\left\{ { - {{3\pi } \over 4}, - {\pi  \over 4},{{3\pi } \over 4},{\pi  \over 4}} \right\}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/FZLDn4xcXUZzhUKyh/cgVZMUiizqh623qyrhj9PFKvYXRYF/IZkROwC9rBT7nDssogwE3y/image.png)

</details>

---

### Q242. (JEE MAIN 2019 · easy)

Let K be the set of all real values of x where the function f(x) = sin |x| – |x| + 2(x – $$\pi $$) cos |x| is not differentiable. Then the set K is equal to :

A. {0, $$\pi $$}
B. $$\phi $$ (an empty set)
C. { r }
D. {0}

**Answer:** B

<details><summary>Solution</summary>

f(x) = sin$$\left| x \right| - \left| x \right|$$ + 2(x $$-$$ $$\pi $$) cosx

$$ \because $$  sin$$\left| x \right|$$ $$-$$ $$\left| x \right|$$ is differentiable function at c = 0

$$ \therefore $$  k = $$\phi $$

</details>

---

### Q243. (JEE MAIN 2019 · medium)

$$\mathop {\lim }\limits_{x \to 0} {{x\cot \left( {4x} \right)} \over {{{\sin }^2}x{{\cot }^2}\left( {2x} \right)}}$$ is equal to :

A. 0
B. 4
C. 1
D. 2

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{x{{\tan }^2}2x} \over {\tan 4x{{\sin }^2}x}} = \mathop {\lim }\limits_{x \to 0} {{x\left( {{{{{\tan }^2}2x} \over {4{x^2}}}} \right)4{x^2}} \over {\left( {{{\tan 4x} \over {4x}}} \right)4x\left( {{{{{\sin }^2}x} \over {{x^2}}}} \right){x^2}}} = 1$$

</details>

---

### Q244. (JEE MAIN 2019 · medium)

Let [x] denote the greatest integer less than or equal to x. Then $$\mathop {\lim }\limits_{x \to 0} {{\tan \left( {\pi {{\sin }^2}x} \right) + {{\left( {\left| x \right| - \sin \left( {x\left[ x \right]} \right)} \right)}^2}} \over {{x^2}}}$$

A. equals $$\pi $$ + 1
B. equals 0
C. does not exist
D. equals $$\pi $$

**Answer:** C

<details><summary>Solution</summary>

R.H.L.  $$=$$ $$\mathop {\lim }\limits_{x \to {0^ + }} {{\tan \left( {\pi {{\sin }^2}x} \right) + {{\left( {\left| x \right| - \sin \left( {x\left[ x \right]} \right)} \right)}^2}} \over {{x^2}}}$$ 

(as  x  $$ \to $$  0^{+}  $$ \Rightarrow $$  [x] $$=$$ 0)

$$=$$ $$\mathop {\lim }\limits_{x \to {0^ + }} {{\tan \left( {\pi {{\sin }^2}x} \right) + {x^2}} \over {{x^2}}}$$

$$=$$ $$\mathop {\lim }\limits_{x \to {0^ + }} {{\tan \left( {\pi {{\sin }^2}x} \right)} \over {\left( {\pi {{\sin }^2}x} \right)}} + 1 = \pi  + 1$$

L.H.L. $$=$$ $$\mathop {\lim }\limits_{x \to {0^ + }} {{\tan \left( {\pi {{\sin }^2}x} \right) + {{\left( { - x + \sin x} \right)}^2}} \over {{x^2}}}$$

(as  x $$ \to $$ 0^{$$-$$} $$ \Rightarrow $$  [x] $$=$$ $$-$$1)

$$\mathop {\lim }\limits_{x \to {0^ + }} {{\tan \left( {\pi {{\sin }^2}x} \right)} \over {\pi {{\sin }^2}x}}\,.\,{{\pi {{\sin }^2}x} \over {{x^2}}} + {\left( { - 1 + {{\sin x} \over x}} \right)^2} \Rightarrow \pi $$

R.H.L.  $$ \ne $$  L.H.L.

</details>

---

### Q245. (JEE MAIN 2019 · medium)

Let $$f\left( x \right) = \left\{ {\matrix{
   { - 1} & { - 2 \le x < 0}  \cr 
   {{x^2} - 1,} & {0 \le x \le 2}  \cr 

 } } \right.$$  and 

$$g(x) = \left| {f\left( x \right)} \right| + f\left( {\left| x \right|} \right).$$  

Then, in the interval (–2, 2), g is :

A. non continuous
B. differentiable at all points
C. not differentiable at two points
D. not differentiable at one point

**Answer:** D

<details><summary>Solution</summary>

$$\left| {f\left( x \right)} \right| = \left\{ {\matrix{
   1 & , & { - 2 \le x < 0}  \cr 
   {1 - {x^2}} & , & {0 \le x < 1}  \cr 
   {{x^2} - 1} & , & {1 \le x \le 2}  \cr 

 } } \right.$$

and  $$f\left( {\left| x \right|} \right) = {x^2} - 1,x \in \left[ { - 2,2} \right]$$

Hence  $$g(x) = \left\{ {\matrix{
   {{x^2}} & , & {x \in \left[ { - 2,0} \right]}  \cr 
   0 & , & {x \in \left[ {0,1} \right)}  \cr 
   {2\left( {{x^2} - 1} \right)} & , & {x \in \left[ {1,2} \right]}  \cr 

 } } \right.$$

It is not differentiable at x = 1

</details>

---

### Q246. (JEE MAIN 2019 · medium)

Let f : ($$-$$1, 1) $$ \to $$ R be a function defined by f(x) = max $$\left\{ { - \left| x \right|, - \sqrt {1 - {x^2}} } \right\}.$$ If K be the set of all points at which f is not differentiable, then K has exactly -

A. one element
B. three elements
C. five elements
D. two elements

**Answer:** B

<details><summary>Solution</summary>

f : ($$-$$ 1, 1) $$ \to $$ R

f(x) = max {$$-$$ $$\left| x \right|, - \sqrt {1 - {x^2}} $$}

![](https://imagex.cdn.examgoal.net/83qIJ557XJj7ty51M/CjGvPRRcFtUFviMZb1Fs9A7xeT334/evvGNaAEx8WvFPL9UuvPQf/image.png)

Non-derivable at 3 points in ($$-$$1, 1)

</details>

---

### Q247. (JEE MAIN 2019 · medium)

For each t $$ \in $$ R , let [t] be the greatest integer less than or equal to t

Then  $$\mathop {\lim }\limits_{x \to 1^ + } {{\left( {1 - \left| x \right| + \sin \left| {1 - x} \right|} \right)\sin \left( {{\pi  \over 2}\left[ {1 - x} \right]} \right)} \over {\left| {1 - x} \right|.\left[ {1 - x} \right]}}$$

A. equals $$-$$ 1
B. equals 1
C. equals 0
D. does not exist

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {1^ + }} {{\left( {1 - \left| x \right| + \sin \left| {1 - x} \right|} \right)\sin \left( {{\pi  \over 2}\left[ {1 - x} \right]} \right)} \over {\left| {1 - x} \right|\left[ {1 - x} \right]}}$$

$$=$$ $$\mathop {\lim }\limits_{x \to {1^ + }} {{\left( {1 - x} \right) + \sin \left( {x - 1} \right)} \over {\left( {x - 1} \right)\left( { - 1} \right)}}$$ $$\sin \left( {{\pi  \over 2}\left( { - 1} \right)} \right)$$

$$=$$ $$\mathop {\lim }\limits_{x \to {1^ + }} \left( {1 - {{\sin \left( {x - 1} \right)} \over {\left( {x - 1} \right)}}} \right)\left( { - 1} \right) = \left( {1 - 1} \right)\left( { - 1} \right) = 0$$

</details>

---

### Q248. (JEE MAIN 2019 · medium)

Let  $$f\left( x \right) = \left\{ {\matrix{
   {\max \left\{ {\left| x \right|,{x^2}} \right\}} & {\left| x \right| \le 2}  \cr 
   {8 - 2\left| x \right|} & {2 < \left| x \right| \le 4}  \cr 

 } } \right.$$

Let S be the set of points in the interval (– 4, 4) at which f is not differentiable. Then S

A. equals $$\left\{ { - 2, - 1,1,2} \right\}$$
B. equals $$\left\{ { - 2, - 1,0,1,2} \right\}$$
C. equals $$\left\{ { - 2,2} \right\}$$
D. is an empty set

**Answer:** B

<details><summary>Solution</summary>

$$f\left( x \right) = \left\{ {\matrix{
   {8 + 2x,} & { - 4 \le x \le  - 2}  \cr 
   {{x^2},} & { - 2 \le x \le  - 1}  \cr 
   {\left| x \right|,} & { - 1 < x < 1}  \cr 
   {{x^2},} & {1 \le x \le 2}  \cr 
   {8 - 2x,} & {2 < x \le 4}  \cr 

 } } \right.$$

![](https://imagex.cdn.examgoal.net/p2z4iAtUDdd7quMsy/ZaFYycuKJDGxhKsByJyXX3VP8339B/7IMZGysxWp5P0P9TZs6PL7/image.png)

f(x)  is not differentiable at 

x = $$\left\{ { - 2, - 1,0,1,2} \right\}$$

$$ \Rightarrow $$  S = {$$-$$2, $$-$$ 1, 0, 1, 2}

</details>

---

### Q249. (JEE MAIN 2019 · medium)

For each x$$ \in $$**R**, let [x] be the greatest integer less than or equal to x. 

Then $$\mathop {\lim }\limits_{x \to {0^ - }} \,\,{{x\left( {\left[ x \right] + \left| x \right|} \right)\sin \left[ x \right]} \over {\left| x \right|}}$$ is equal to :

A. $$-$$ sin 1
B. 1
C. sin 1
D. 0

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {0^ - }} {{x\left( {\left[ x \right] + \left| x \right|} \right)\sin \left[ x \right]} \over {\left| x \right|}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{\left( {0 - h} \right)\left( {\left[ {0 - h} \right] + \left| {0 - h} \right|} \right)\sin \left[ {0 - h} \right]} \over {\left| {0 - h} \right|}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{ - h\left( { - 1 + h} \right)\sin \left( { - 1} \right)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} \left( { - 1 + h} \right)\sin \left( 1 \right) =  - \sin 1$$

</details>

---

### Q250. (JEE MAIN 2019 · medium)

Let f : R $$ \to $$ R be a function defined as 

$$f(x) = \left\{ {\matrix{
   5 & ; & {x \le 1}  \cr 
   {a + bx} & ; & {1 < x < 3}  \cr 
   {b + 5x} & ; & {3 \le x < 5}  \cr 
   {30} & ; & {x \ge 5}  \cr 

 } } \right.$$ 

Then, f is

A. continuous if a = 0 and b = 5
B. continuous if a = –5 and b = 10
C. continuous if a = 5 and b = 5
D. not continuous for any values of a and b

**Answer:** D

<details><summary>Solution</summary>

Checking 

if f(x) is continuous at x = 1 : 

f(1^{$$-$$}) = 5

f(1) = 5

f(1^{+}) = a + b

if f(x) is continuous at x = 1, 

then

f(1^{$$-$$}) = f(1) = f(1^{+})

$$ \Rightarrow $$  5 = 5 = a + b

$$ \therefore $$  a + b = 5 . . . . . . . .  (1)

checking if f(x) is continuous at x = 3 :

f(3^{$$-$$}) = a + 3b

f(3) = b + 15

f(3^{+}) = b + 15

if   f(x) = is continuous at x = 3

then, 

f(3^{$$-$$}) = f(3) = f(3^{+})

$$ \Rightarrow $$  a + 3b = b + 15 = b + 15

$$ \Rightarrow $$  a + 2b = 15 . . . . . (2)

checking if f(x) is continuous at x = 5 :

f(5^{$$-$$}) = b + 25

f(5) = 30

f(5^{+}) = 30

if f(x) is continuous at x = 5 then, 

f(5^{$$-$$}) = f(5) = f(5^{+})

$$ \Rightarrow $$   b + 25 = 30 = 30

$$ \Rightarrow $$   b = 5

By putting this value in equation (2),  we get,

a + 2(5) = 15

$$ \Rightarrow $$  a = 5

when a = 5 and b = 5 then equation (1)

a + b = 5 does not satisfy.

$$ \therefore $$  f is not continuous for any value of a and b.

</details>

---

### Q251. (JEE MAIN 2019 · medium)

$$\mathop {\lim }\limits_{y \to 0} {{\sqrt {1 + \sqrt {1 + {y^4}} }  - \sqrt 2 } \over {{y^4}}}$$

A. exists and equals $${1 \over {2\sqrt 2 }}$$
B. exists and equals $${1 \over {4\sqrt 2 }}$$
C. exists and equals $${1 \over {2\sqrt 2 (1 + \sqrt {2)} }}$$
D. does not exists

**Answer:** B

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{y \to 0} {{\sqrt {1 + \sqrt {1 + {y^4}} }  - \sqrt 2 } \over {{y^4}}}$$

If you put y = 0 at $${{\sqrt {1 + \sqrt {1 + {y^4}} }  - \sqrt 2 } \over {{y^4}}}$$ it  is in $${0 \over 0}$$ form. So we can use L' Hospital's Rule. 

= $$\mathop {\lim }\limits_{y \to 0} {{{1 \over {2\sqrt {1 + \sqrt {1 + {y^4}} } }} \times \left( {{1 \over {2\sqrt {1 + {y^4}} }}} \right) \times 4{y^3}} \over {4{y^3}}}$$

= $$\mathop {\lim }\limits_{y \to 0} {1 \over {2\sqrt {1 + \sqrt {1 + {y^4}} } }} \times {1 \over {2\sqrt {1 + {y^4}} }}$$

= $${1 \over {4\sqrt 2 }}$$

</details>

---

### Q252. (JEE ADVANCED 2019 · medium)

For $$a \in R,\,|a|\, > 1$$, let 

$$\mathop {\lim }\limits_{n \to \infty } \left( {{{1 + \root 3 \of 2  + ...\root 3 \of n } \over {{n^{7/3}}\left( {{1 \over {{{(an + 1)}^2}}} + {1 \over {{{(an + 2)}^2}}} + ... + {1 \over {{{(an + n)}^2}}}} \right)}}} \right) = 54$$

A. $$-$$6
B. $$-$$7
C. 8
D. $$-$$9

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } \left[ {{{1 + \root 3 \of 2  + \root 3 \of 3  + ...\root 3 \of n } \over {{n^{7/3}}\left( {{1 \over {{{(an + 1)}^2}}} + {1 \over {{{(an + 2)}^2}}} + ... + {1 \over {{{(an + n)}^2}}}} \right)}}} \right]$$, $$a \in R,\,|a|\, > 1$$

$$ = \mathop {\lim }\limits_{n \to \infty } {{\sum\limits_{r = 1}^n {({r^{1/3}})} } \over {{n^{7/3}}\sum\limits_{r = 1}^n {{1 \over {{{(an + r)}^2}}}} }}$$

$$ = \mathop {\lim }\limits_{n \to \infty } {{\sum\limits_{r = 1}^n {{{\left( {{r \over n}} \right)}^{1/3}}{1 \over n}} } \over {\sum\limits_{r = 1}^n {{1 \over {{{(a + {r \over n})}^2}}}{1 \over n}} }}$$

$$ = {{\int\limits_0^1 {{x^{1/3}}dx} } \over {\int\limits_0^1 {{{dx} \over {{{(a + x)}^2}}}} }} = 54$$, (given)

$$ \Rightarrow {{{3 \over 4}[{x^{4/3}}]_0^1} \over {\left[ { - {1 \over {x + a}}} \right]_0^1}} = 54$$

$$ \Rightarrow {{{3 \over 4}} \over { - {1 \over {a + 1}} + {1 \over a}}} = 54$$

$$ \Rightarrow {3 \over {4 \times 54}} = {1 \over {a(a + 1)}} $$

$$\Rightarrow {a^2} + a = 72$$

$$ \Rightarrow {a^2} + 9a - 8a - 72 = 0$$

$$ \Rightarrow a(a + 9) - 8(a + 9) = 0$$

$$ \Rightarrow (a - 8)(a + 9) = 0$$

$$ \Rightarrow a = 8$$ or $$ - 9$$

Hence, options (c) and (d) are correct.

</details>

---

### Q253. (JEE ADVANCED 2019 · medium)

Let f : R be a function. We say that f has 

PROPERTY 1 if $$\mathop {\lim }\limits_{h \to 0} {{f(h) - f(0)} \over {\sqrt {|h|} }}$$ exists and is finite, and 

PROPERTY 2 if $$\mathop {\lim }\limits_{h \to 0} {{f(h) - f(0)} \over {{h^2}}}$$ exists and is finite. Then which of the following options is/are correct?

A. f(x) = sin x has PROPERTY 2
B. f(x) = x^{2/3} has PROPERTY 1
C. f(x) = |x| has PROPERTY 1
D. f(x) = x|x| has PROPERTY 2

**Answer:** C

<details><summary>Solution</summary>

It is given, that f : R $$ \to $$ R and

Property 1 : $$\mathop {\lim }\limits_{h \to 0} {{f(h) - f(0)} \over {\sqrt {|h|} }}$$ exists and finite, and

Property 2 : $$\mathop {\lim }\limits_{h \to 0} {{f(h) - f(0)} \over {{h^2}}}$$ exists and finite.

Option A,

 P2 : $$\mathop {\lim }\limits_{h \to 0} {{\sin h - \sin 0} \over {{h^2}}} = \mathop {\lim }\limits_{h \to 0} {1 \over h}\left( {{{\sin \,h} \over h}} \right)$$ =  doesn't exist.

Option B,

P1 : $$\mathop {\lim }\limits_{h \to 0} {{{h^{2/3}} - 0} \over {\sqrt {|h|} }} = \mathop {\lim }\limits_{h \to 0} {h^{2/3 - 1/2}} = \mathop {\lim }\limits_{h \to 0} {h^{1/6}} = 0$$ exists and finite.

Option C,

P1 : $$\mathop {\lim }\limits_{h \to 0} {{|h| - 0} \over {\sqrt {|h|} }} = \mathop {\lim }\limits_{h \to 0} \sqrt {|h|}  = 0$$, exists and finite.

Option D,

P2 : $$\mathop {\lim }\limits_{h \to 0} {{h|h| - 0} \over {{h^2}}} = \mathop {\lim }\limits_{h \to 0} {{|h|} \over h} = \left\{ {\matrix{
   1 & {if\,h \to {0^ + }}  \cr 
   { - 1} & {if\,h \to {0^ - }}  \cr 

 } } \right.$$

So, $$\mathop {\lim }\limits_{h \to 0} {{f(h) - f(0)} \over {{h^2}}}$$ does not exist.

Hence, options (b) and (c) are correct.

</details>

---

### Q254. (JEE ADVANCED 2019 · hard)

Let f : R $$ \to $$ R be given by

$$f(x) = \left\{ {\matrix{
   {{x^5} + 5{x^4} + 10{x^3} + 10{x^2} + 3x + 1,} & {x < 0;}  \cr 
   {{x^2} - x + 1,} & {0 \le x < 1;}  \cr 
   {{2 \over 3}{x^3} - 4{x^2} + 7x - {8 \over 3},} & {1 \le x < 3;}  \cr 
   {(x - 2){{\log }_e}(x - 2) - x + {{10} \over 3},} & {x \ge 3;}  \cr 

 } } \right\}$$

Then which of the following options is/are correct?

A. f is increasing on ($$ - $$$$\infty $$, 0)
B. f' is not differentiable at x = 1
C. f is onto
D. f' has a local maximum at x = 1

**Answer:** B

<details><summary>Solution</summary>

Given function f : R $$ \to $$ R is

$$f(x) = \left\{ {\matrix{
   {{x^5} + 5{x^4} + 10{x^3} + 10{x^2} + 3x + 1,} & {x < 0;}  \cr 
   {{x^2} - x + 1,} & {0 \le x < 1;}  \cr 
   {{2 \over 3}{x^3} - 4{x^2} + 7x - {8 \over 3},} & {1 \le x < 3;}  \cr 
   {(x - 2){{\log }_e}(x - 2) - x + {{10} \over 3},} & {x \ge 3;}  \cr 

 } } \right\}$$

So, 

$$f'(x) = \left\{ {\matrix{
   {{5x^4} + 20{x^3} + 30{x^2} + 20x + 3,} & {x < 0;}  \cr 
   {2x - 1,} & {0 \le x < 1;}  \cr 
   {2{x^2} + 8x + 7,} & {1 \le x < 3;}  \cr 
   {{{\log }_e}(x - 2),} & {x \ge 3;}  \cr 

 } } \right\}$$

At x = 1, f"(1^{-}) = 2 > 0 and f"(1^{+}) = 4$$ - $$8 = $$ - $$4 < 0

$$ \therefore $$ f'(x) is not differentiable at x = 1 and f'(x) has a local maximum at x = 1.

For x $$ \in $$ ($$ - $$$$\infty $$, 0)

f'(x) = 5x^{4} + 20x^{3} + 30x^{2} + 20x + 3

and since

f'($$ - $$1) = 5$$ - $$20 + 20 + 30 $$ - $$ 20 + 3 = $$ - $$2 < 0

So, f(x) is not increasing on x $$ \in $$($$ - $$$$\infty $$, 0).

Now, as the range of function f(x) is R, so f is onto function.

Hence, options (b), (c) and (d) are correct.

</details>

---

### Q255. (JEE MAIN 2018 · medium)

$$\mathop {\lim }\limits_{x \to 0} \,\,{{{{\left( {27 + x} \right)}^{{1 \over 3}}} - 3} \over {9 - {{\left( {27 + x} \right)}^{{2 \over 3}}}}}$$ equals.

A. $${1 \over 3}$$
B. $$-$$ $${1 \over 3}$$
C. $$-$$ $${1 \over 6}$$
D. $${1 \over 6}$$

**Answer:** C

<details><summary>Solution</summary>

Given, 

$$\mathop {lim}\limits_{x \to 0} \,{{{{\left( {27 + x} \right)}^{{1 \over 3}}} - 3} \over {9 - {{\left( {27 + x} \right)}^{{2 \over 3}}}}}$$

=   $$\mathop {\lim }\limits_{x \to 0} \,{{3\left[ {{{\left( {1 + {x \over {27}}} \right)}^{{1 \over 3}}} - 1} \right]} \over {9\left[ {1 - {{\left( {1 + {x \over {27}}} \right)}^{{2 \over 3}}}} \right]}}$$

=   $$\mathop {\lim }\limits_{x \to 0} \,\,{{\left( {1 + {x \over {3 \times 27}}} \right) - 1} \over {3\left[ {1 - \left( {1 + {{2x} \over {3 \times 27}}} \right)} \right]}}$$

=   $$\mathop {\lim }\limits_{x \to 0} \,\,{{{x \over {81}}} \over {3\left( { - {{2x} \over {81}}} \right)}} =  - {1 \over 6}$$

</details>

---

### Q256. (JEE MAIN 2018 · medium)

If the function f defined as 

$$f\left( x \right) = {1 \over x} - {{k - 1} \over {{e^{2x}} - 1}},x \ne 0,$$ is continuous at

 x = 0, then the ordered pair (k, f(0)) is equal to  :

A. (3, 2)
B. (3, 1)
C. (2, 1)
D. $$\left( {{1 \over 3},\,2} \right)$$

**Answer:** B

<details><summary>Solution</summary>

If the function is continuous at x = 0,  then

$$\mathop {\lim }\limits_{x \to 0} $$ f(x) will exist and f(0) = $$\mathop {\lim }\limits_{x \to 0} $$ f(x)

Now, $$\mathop {\lim }\limits_{x \to 0} $$ f(x) = $$\mathop {\lim }\limits_{x \to 0} \left( {{1 \over x} - {{k - 1} \over {{e^{2x}} - 1}}} \right)$$

= $$\mathop {\lim }\limits_{x \to 0} \left( {{{{e^{2x}} - 1 - kx + x} \over {\left( x \right)\left( {{e^{2x}} - 1} \right)}}} \right)$$

= $$\mathop {\lim }\limits_{x \to 0} \left[ {{{\left( {1 + 2x + {{{{\left( {2x} \right)}^2}} \over {2!}} + {{{{\left( {2x} \right)}^3}} \over {3!}} + ....} \right) - 1 - kx + x} \over {\left( x \right)\left( {\left( {1 + 2x + {{{{\left( {2x} \right)}^2}} \over {2!}} + {{{{\left( {2x} \right)}^3}} \over {3!}} + ...} \right) - 1} \right)}}} \right]$$

= $$\mathop {\lim }\limits_{x \to 0} \left[ {{{\left( {3 - k} \right)x + {{4{x^2}} \over {2!}} + {{8{x^3}} \over {3!}} + ...} \over {\left( {2{x^2} + {{4{x^3}} \over {2!}} + {{8{x^3}} \over {3!}} + ....} \right)}}} \right]$$

For the limit to exist, power of x in the numerator should be greater than or equal to the power of x in the denominator. Therefore, coefficient of x in numerator is equal to zero

$$ \Rightarrow $$  3 $$-$$ k = 0

$$ \Rightarrow $$  k = 3

So the limit reduces to

$$\mathop {\lim }\limits_{x \to 0} {{\left( {{x^2}} \right)\left( {{4 \over {2!}} + {{8x} \over {3!}} + ...} \right)} \over {\left( {{x^2}} \right)\left( {2 + {{4x} \over {2!}} + {{8{x^2}} \over {3!}} + ...} \right)}}$$

= $$\mathop {\lim }\limits_{x \to 0} {{{4 \over {2!}} + {{8x} \over {3!}} + ...} \over {2 + {{4x} \over {2!}} + {{8{x^2}} \over {3!}} + ...}}$$ = 1

Hence, f(0) = 1

</details>

---

### Q257. (JEE MAIN 2018 · medium)

Let S = { t $$ \in R:f(x) = \left| {x - \pi } \right|.\left( {{e^{\left| x \right|}} - 1} \right)$$$$\sin \left| x \right|$$ is not differentiable at t}, then the set S is equal to

A. {0, $$\pi $$}
B. $$\phi $$ (an empty set)
C. {0}
D. {$$\pi $$}

**Answer:** B

<details><summary>Solution</summary>

Check differtiability at x = $$\pi $$ and x = 0

**at x = 0 : **

We have L. H. D = $$\mathop {\lim }\limits_{h \to 0} {{f\left( {0 - h} \right) - f\left( 0 \right)} \over { - h}}$$

= $$\mathop {\lim }\limits_{h \to 0} {{\left| { - h - \pi } \right|\left( {{e^{\left| { - h} \right|}} - 1} \right)\sin \left| h \right| - 0} \over { - h}} = 0$$

R. H. D = $$\mathop {\lim }\limits_{h \to 0} {{f\left( {0 + h} \right) - f\left( 0 \right)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{\left| {h - \pi } \right|\left( {{e^{\left| h \right|}} - 1} \right)\sin \left| h \right| - o} \over h}$$

= 0

$$\therefore,\,\,$$ LHD = RHD

Therefore, function is differentiable at x = $$\pi $$.

**at x = $$\pi $$ : **

L. H. D = $$\mathop {\lim }\limits_{h \to 0} {{f\left( {\pi  - h} \right) - f\left( \pi  \right)} \over { - h}}$$

= $$\mathop {\lim }\limits_{h \to 0} {{\left| {\pi  - h - \pi } \right|\left( {{e^{\left| {\pi  - h} \right|}} - 1} \right)\sin \left| {\pi  - h} \right| - 0.} \over { - h}}$$

= 0

RH. D = $$\mathop {\lim }\limits_{h \to 0} {{f\left( {\pi  + h} \right) - f\left( \pi  \right)} \over h}$$

= $$\mathop {\lim }\limits_{h \to 0} {{\left| {\pi  + h - \pi } \right|\left( {{e^{\left| {\pi  + h} \right|}} - 1} \right)\sin \left| {\pi  + h} \right| - 0} \over h}$$ 

= 0

$$\therefore\,\,\,$$ L. H. D = R H D

Therefore, function is differentiable at x = $$\pi $$,

Since, the function f(x) is differentiable at all the points including 0 and $$\pi $$.

So, f(x) is differentiable everywhere.

Therefore, set S is empty set. 

S = $$\phi $$

</details>

---

### Q258. (JEE MAIN 2018 · medium)

For each t $$ \in R$$, let [t] be the greatest integer less than or equal to t.

Then $$\mathop {\lim }\limits_{x \to {0^ + }} x\left( {\left[ {{1 \over x}} \right] + \left[ {{2 \over x}} \right] + ..... + \left[ {{{15} \over x}} \right]} \right)$$

A. does not exist in R
B. is equal to 0
C. is equal to 15
D. is equal to 120

**Answer:** D

<details><summary>Solution</summary>

Given, 

$$\mathop {lim}\limits_{x \to {0^ + }} \,\,x\,\left( {\left[ {{1 \over x}} \right] + \left[ {{2 \over x}} \right]} \right. + $$ $$\left. {\,.\,.\,.\,.\,.\, + \left[ {{{15} \over x}} \right]} \right)$$

as we know that

$${1 \over x} = \left[ {{1 \over x}} \right] + \left\{ {{1 \over x}} \right\}$$

$$ \Rightarrow \,\,\,\,\left[ {{1 \over x}} \right] = {1 \over x} - \left\{ {{1 \over x}} \right\}$$

$$ = \,\,\,\,\mathop {\lim }\limits_{x \to {0^ + }} \,\,x\left[ {{1 \over x} - \left\{ {{1 \over x}} \right\} + {2 \over 2} - \left\{ {{2 \over x}} \right\} + ........{{15} \over x} - \left\{ {{{15} \over x}} \right\}} \right]$$

$$ = \,\,\,\,\mathop {\lim }\limits_{x \to {0^ + }} \,\left[ {x.{1 \over x} + x.{2 \over x} + .....x.{{15} \over x}} \right]$$ 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, - \,\left[ {x.\left\{ {{1 \over 2}} \right\} + .. + x.\left\{ {{{15} \over x}} \right\}} \right]$$

We know $$\left\{ {{1 \over x}} \right\}$$ is fractional part of $${1 \over x}.$$

So, the range of $$\,\left\{ {{1 \over x}} \right\}$$ is $$0 \le \left\{ {{1 \over x}} \right\} < 1$$

So, $$\mathop {lim}\limits_{x \to {0^ + }} \,\,x\,\left\{ {{1 \over x}} \right\} = 0.$$ (finite no) $$=0$$

Similarly  $$\mathop {\lim }\limits_{x \to {0^ + }} x.\left\{ {{2 \over x}} \right\} = 0$$

$$ = \,\,\,\,\left( {1 + 2 + ... + 15} \right) - \left( {0 + 0...} \right)$$

$$ = \,\,\,\,{{15 \times 16} \over 2}$$

$$ = \,\,\,\,120$$

</details>

---

### Q259. (JEE MAIN 2018 · medium)

Let f(x) be a polynomial of degree $$4$$ having extreme values at $$x = 1$$ and $$x = 2.$$

If   $$\mathop {lim}\limits_{x \to 0} \left( {{{f\left( x \right)} \over {{x^2}}} + 1} \right) = 3$$   then  f($$-$$1) is equal to :

A. $${9 \over 2}$$
B. $${5 \over 2}$$
C. $${3 \over 2}$$
D. $${1 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$ \because $$    f(x) has extremum values at x = 1, and x = 2

$$ \because $$  f'(1) = 0 and f'(2) = 0

As, f(x) is a polynomial of degree 4.

Suppose f(x) = Ax^{4} + Bx^{3} + cx^{2} + Dx + E

$$ \because $$   $$\mathop {\lim }\limits_{x \to 0} $$ $$\left( {{{f\left( x \right)} \over {{x^2}}} + 1} \right)$$ = 3

$$ \Rightarrow $$$$\,\,\,$$$$\mathop {\lim }\limits_{x \to 0} \left( {{{A{x^4} + B{x^3} + C{x^2} + Dx + E} \over {{x^2}}} + 1} \right)$$ = 3

$$ \Rightarrow $$   $$\mathop {\lim }\limits_{x \to 0} $$ $$\left( {A{x^2} + Bx + C + {D \over x} + {E \over {{x^2}}} + 1} \right)$$ = 3

As limit has finite value, so D = 0 and E = 0 

Now A(0)^{2} + B(0) + C + 0 + 0 + 1 = 3

$$ \Rightarrow $$   c + 1 = 3 $$ \Rightarrow $$ c = 2

f'(x) = 4Ax^{3} + 3Bx^{2}  + 2Cx + D

f'(1) = 0 $$ \Rightarrow $$ 4A(1) + 3B(1) + 2C(1) + D = 0

$$ \Rightarrow $$$$\,\,\,$$ 4A + 3B = $$-$$ 4     . . . .(1)

f'(2) = 0 $$ \Rightarrow $$ 4A(8) + 3B(4) + 2C(2) + D = 0

$$ \Rightarrow $$ 8A + 3B = $$-$$ 2      . . . . .(2)

From equations (1) and (2), we get

A = $${1 \over 2}$$ and B = $$-$$ 2

So,  f(x) = $${{{x_4}} \over 2} - 2{x^3} + 2x{}^2$$

Therefore, f($$-$$ 1) = $${{{{( - 1)}^4}} \over 2} - 2{( - 1)^3} + 2{( - 1)^2}$$ 

= $${1 \over 2} + 2 + 2 = {9 \over 2}$$

Hence f($$-$$1) = $${9 \over 2}$$

</details>

---

### Q260. (JEE MAIN 2018 · medium)

Let f(x) = $$\left\{ {\matrix{
   {{{\left( {x - 1} \right)}^{{1 \over {2 - x}}}},} & {x > 1,x \ne 2}  \cr 
   {k\,\,\,\,\,\,\,\,\,\,\,\,\,\,} & {,x = 2}  \cr 

 } } \right.$$

Thevaue of k for which f s continuous at x = 2 is :

A. 1
B. e
C. e^{-1}
D. e^{-2}

**Answer:** C

<details><summary>Solution</summary>

Since f(x) is continuous at x = 2.

$$\therefore\,\,\,$$$$\mathop {\lim }\limits_{x \to 2} $$ f(x) = f(2)

$$ \Rightarrow $$  $$\mathop {\lim }\limits_{x \to 2} $$ $${\left( {x - 1} \right)^{{1 \over {2 - x}}}}$$ = k    ($${{1^\infty }}$$  form)

$$ \therefore $$  $${{e^l}}$$ = k

Where  $$l$$ = $$\mathop {\lim }\limits_{x \to 2} $$(x $$-$$ $$l$$ $$-$$ 1) $$ \times $$ $${1 \over {2 - x}}$$ = $$\mathop {\lim }\limits_{x \to 2} {{x - 2} \over {2 - x}}$$

= $$\mathop {\lim }\limits_{x \to 2} \left( {{{x - 2} \over {x - 2}}} \right)$$

$$ \Rightarrow $$    k = e^{$$-$$1}

</details>

---

### Q261. (JEE MAIN 2018 · medium)

$$\mathop {\lim }\limits_{x \to 0} {{x\tan 2x - 2x\tan x} \over {{{\left( {1 - \cos 2x} \right)}^2}}}$$ equals :

A. $${1 \over 4}$$
B. 1
C. $${1 \over 2}$$
D. $$-$$ $${1 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

Let, L = $$\mathop {\lim }\limits_{x \to 0} {{\left( {x\tan 2x - 2x\tan x} \right)} \over {{{\left( {1 - \cos 2x} \right)}^2}}}$$ = $$\mathop {\lim }\limits_{x \to 0} K$$ (say)

$$ \Rightarrow $$ K = $${{x\left[ {{{2\tan x} \over {1 - {{\left( {\tan x} \right)}^2}}}} \right] - 2x\tan x} \over {{{\left( {1 - \left( {1 - 2{{\sin }^2}x} \right)} \right)}^2}}}$$

= $${{2x\tan x - \left[ {2x\tan x - 2x{{\tan }^3}x} \right]} \over {4{{\sin }^4}x \times (1 - {{\tan }^2}x)}}$$

= $${{2x{{\tan }^3}x} \over {4{{\sin }^4}x \times \left( {1 - {{\tan }^2}x} \right)}}$$

= $${{2x{{\tan }^3}x} \over {4{{\sin }^4}x \times \left( {{{{{\cos }^2}x - {{\sin }^2}x} \over {{{\cos }^2}x}}} \right)}}$$

= $${{2x{{{{\sin }^3}x} \over {{{\cos }^3}x}}} \over {4{{\sin }^4}x \times \left( {{{{{\cos }^2}x - {{\sin }^2}x} \over {{{\cos }^2}x}}} \right)}}$$

$$ \Rightarrow $$K = $${x \over {2\sin x \times ({{\cos }^2}x - {{\sin }^2}x)\cos x}}$$

$$\therefore\,\,\,$$ L = $$\mathop {\lim }\limits_{x \to 0} $$ $${x \over {2\sin x}} \times \mathop {\lim }\limits_{x \to 0} {1 \over {\cos x({{\cos }^2}x - {{\sin }^2}x)}}$$

= $$\mathop {\lim }\limits_{x \to 0} $$ $${x \over {2\sin x}} \times \mathop {\lim }\limits_{x \to 0} {1 \over {\cos 0\left( {{{\cos }^2}0 - {{\sin }^2}0} \right)}}$$

= $${1 \over 2}$$

</details>

---

### Q262. (JEE MAIN 2018 · medium)

Let S = {($$\lambda $$, $$\mu $$) $$ \in $$ **R** $$ \times $$ **R** : f(t) = (|$$\lambda $$| e^{|t|} $$-$$ $$\mu $$).  sin (2|t|), **t**  $$ \in $$ **R**, is a differentiable function}.  Then S is a subset of :

A. **R** $$ \times $$ [0, $$\infty $$)
B. [0, $$\infty $$) $$ \times $$ **R**
C. **R** $$ \times $$ ($$-$$ $$\infty $$, 0)
D. ($$-$$ $$\infty $$, 0) $$ \times $$ **R**

**Answer:** A

<details><summary>Solution</summary>

S = {($$\lambda $$, $$\mu $$) $$ \in $$ **R** $$ \times $$ **R** :  f(t) = $$\left( {\left| \lambda  \right|{e^{\left| t \right|}} - \mu } \right)$$ sin $$\left( {2\left| t \right|} \right),$$ t $$ \in $$ **R**

f(t) = $$\left( {\left| \lambda  \right|{e^{\left| t \right|}} - \mu } \right)\sin \left( {2\left| t \right|} \right)$$

= $$\left\{ {\matrix{
   {\left( {\left| \lambda  \right|{e^t} - \mu } \right)\sin 2t,} & {t > 0}  \cr 
   {\left( {\left| \lambda  \right|{e^{ - t}} - \mu } \right)\left( { - \sin 2t} \right),} & {t < 0}  \cr 

 } } \right.$$

f'(t) = $$\left\{ {\matrix{
   {\left( {\left| \lambda  \right|{e^t}} \right)\sin 2t + \left( {\left| \lambda  \right|{e^t} - \mu } \right)\left( {2\cos 2t} \right),\,\,t > 0}  \cr 
   {\left| \lambda  \right|{e^{ - t}}\sin 2t + \left( {\left| \lambda  \right|{e^{ - t}} - \mu } \right)\left( {-2\cos 2t} \right),t < 0}  \cr 

 } } \right.$$

As,  f(t)  is differentiable

$$ \therefore $$  **LHD** = **RHD**  at  t = 0

$$ \Rightarrow $$   $$\left| \lambda  \right|$$ . sin2(0) + $$\left( {\left| \lambda  \right|{e^0} - \mu } \right)$$2cos(0)

      = $$\left| \lambda  \right|{e^{ - 0}}\,$$ . sin 2(0) $$-$$ 2 cos (0) $$\left( {\left| \lambda  \right|{e^{ - 0}} - \mu } \right)$$

$$ \Rightarrow $$$$\,\,\,$$ 0 + $$\left( {\left| \lambda  \right| - \mu } \right)$$2 = 0 $$-$$ 2$$\left( {\left| \lambda  \right| - \mu } \right)$$

$$ \Rightarrow $$  4$$\left( {\left| \lambda  \right| - \mu } \right)$$ = 0

$$ \Rightarrow $$  $$\left| \mu  \right|$$ = $$\mu $$

So, S $$ \equiv $$ ($$\lambda $$, $$\mu $$) = {$$\lambda $$ $$ \in $$ **R** & $$\mu $$ $$ \in $$ [0, $$\infty $$)}

Therefore set S is subset of R $$ \times $$ [0, $$\infty $$)

</details>

---

### Q263. (JEE ADVANCED 2018 · medium)

The value of $${({({\log _2}9)^2})^{{1 \over {{{\log }_2}({{\log }_2}9)}}}} \times {(\sqrt 7 )^{{1 \over {{{\log }_4}7}}}}$$ is ....................


**Answer:** 8

<details><summary>Solution</summary>

$${({({\log _2}9)^2})^{{1 \over {{{\log }_2}({{\log }_2}9)}}}} \times {(\sqrt 7 )^{{1 \over {{{\log }_4}7}}}}$$

$$ = {({\log _2}9)^{{{2.{{\log }_2}} \over {{{\log }_2}9}}}} \times {7^{{1 \over 2}.{{\log }_7}4}}$$

$$ = {({\log _2}9)^{{{\log }_{\log {2^{{9^{{2^2}}}}}}}}} \times {7^{{{\log }_7}2}}$$

$$ = {2^2} \times 2 = 8$$

</details>

---

### Q264. (JEE ADVANCED 2018 · hard)

Let f : (0, $$\pi $$) $$ \to $$ R be a twice differentiable function such that $$\mathop {\lim }\limits_{t \to x} {{f(x)\sin t - f(t)\sin x} \over {t - x}} = {\sin ^2}x$$ for all x$$ \in $$ (0, $$\pi $$).

If $$f\left( {{\pi  \over 6}} \right) =  - {\pi  \over {12}}$$, then which of the following statement(s) is (are) TRUE?

A. $$f\left( {{\pi  \over 4}} \right) = {\pi  \over {4\sqrt 2 }}$$
B. $$f(x) < {{{x^4}} \over 6} - {x^2}$$ for all x$$ \in $$(0, $$\pi $$)
C. There exists $$\alpha $$$$ \in $$(0, $$\pi $$) such that f'($$\alpha $$) = 0
D. $$f''\left( {{\pi  \over 2}} \right) + f\left( {{\pi  \over 2}} \right) = 0$$

**Answer:** B

<details><summary>Solution</summary>

Given, 

$$\mathop {\lim }\limits_{t \to x} {{f(x)\sin t - f(t)\sin x} \over {t - x}} = {\sin ^2}x$$

Using L' Hospital rules

$$\mathop {\lim }\limits_{t \to x} {{f(x)\cos t - f'(t)\sin x} \over 1} = {\sin ^2}x$$

$$ \Rightarrow f(x)\cos x - f'(x)\sin x = {\sin ^2}x$$

$$ \Rightarrow f'(x)\sin x - f(x)\cos x =  - {\sin ^2}x$$

$$ \Rightarrow {{f'(x)\sin x - f(x)\cos x} \over {{{\sin }^2}x}} =  - 1$$

$$ \Rightarrow d\left( {{{f(x)} \over {\sin x}}} \right) =  - 1$$

On integrating, we get

$${{f(x)} \over {\sin x}} =  - x + C$$

$$ \Rightarrow f(x) =  - x\sin x + C\sin x$$

It is given that $$x = {\pi  \over 6},\,f\left( {{\pi  \over 6}} \right) =  - {\pi  \over {12}}$$

$$ \therefore $$ $$f\left( {{\pi  \over 6}} \right) =  - {\pi  \over 6}\sin {\pi  \over 6} + C\sin {\pi  \over 6}$$

$$ =  - {\pi  \over {12}} =  - {\pi  \over {12}} + {1 \over 2}C$$

$$ \Rightarrow C = 0$$

$$ \therefore $$ $$f(x) =  - x\sin x$$

(a) $$f(x) =  - x\sin x$$

$$f\left( {{\pi  \over 4}} \right) =  - {\pi  \over 4}\sin {\pi  \over 4} =  - {\pi  \over {4\sqrt 2 }}$$ false

(b) f(x) = $$-$$ x sin x

$$\sin x > x - {{{x^3}} \over 6},\,\forall x \in (0,\pi )$$

$$ \Rightarrow  - x\sin x <  - {x^2} + {{{x^4}} \over 6}$$

$$ \Rightarrow f(x) < {{{x^4}} \over 6} - {x^2},\,\forall x \in (0,\,\pi )$$

It is true.

(c) f(x) = $$-$$x sin x

f'(x) = $$-$$ sin x $$-$$ x cos x

f'(x) = 0

$$ \Rightarrow $$ $$-$$ sin x $$-$$ x cos x = 0

tan x = $$-$$ x

 ![](https://app-content.cdn.examgoal.net/image/1kywx179e/5687d630-8815-4f82-b487-d5767334ac65/72a94e20-7f67-11ec-9815-873c9cb43334/file-1kywx179f.png) 

$$ \Rightarrow $$ Their exists $$\alpha $$$$ \in $$(0, $$\pi $$) for which f'($$\alpha $$) = 0

It is true.

(d) $$f(x) =  - x\sin x$$

$$f'(x) =  - \sin x - x\cos x$$

$$f''(x) =  - 2\cos x + x\sin x$$

$$f''\left( {{\pi  \over 2}} \right) = {\pi  \over 2},\,f\left( {{\pi  \over 2}} \right) =  - {\pi  \over 2}$$

$$ \therefore $$ $$f''\left( {{\pi  \over 2}} \right) + f\left( {{\pi  \over 2}} \right) = 0$$

It is true.

</details>

---

### Q265. (JEE ADVANCED 2018 · hard)

For every twice differentiable function $$f:R \to [ - 2,2]$$ with $${(f(0))^2} + {(f'(0))^2} = 85$$, which of the following statement(s) is(are) TRUE?

A. There exist r, s $$ \in $$ R, where r < s, such that f is one-one on the open interval (r, s)
B. There exists x_{0} $$ \in $$ ($$-$$4, 0) such that |f'(x_{0})| $$ \le $$ 1
C. $$\mathop {\lim }\limits_{x \to \infty } f(x) = 1$$
D. There exists $$\alpha $$$$ \in $$($$-$$4, 4) such that f($$\alpha $$) + f"($$\alpha $$) = 0 and f'($$\alpha $$) $$ \ne $$ 0

**Answer:** A

<details><summary>Solution</summary>

We have,

$${(f(0))^2} + {(f'(0))^2} = 85$$

and $$f:R \to [ - 2,2]$$

(a) Since, f is twice differentiable function, so f is continuous function.

$$ \therefore $$ This is true for every continuous function.

Hence, we can always find x $$ \in $$ (r, s), where f(x) is one-one.

$$ \therefore $$ This statement is true.

(b) By L.M.V.T.

$$f'(c) = {{f(b) - f(a)} \over {b - a}}$$

$$ \Rightarrow |f'(c)| = \left| {{{f(b) - f(a)} \over {b - a}}} \right|$$

$$ \Rightarrow |f'({x_0})| = \left| {{{f(0) - f( - 4)} \over {0 + 4}}} \right|$$

$$ = \left| {{{f(0) - f( - 4)} \over 4}} \right|$$

Range of f is [$$-$$2, 2]

$$ \therefore $$ $$ - 4 \le f(0) - f( - 4) \le 4$$

$$ \Rightarrow 0 \le \left| {{{f(0) - f( - 4)} \over 4}} \right| \le 1$$

Hence, |f'(x_{0})| = 1.

Hence, statement is true.

(c) As no function is given, then we assume

$$f(x) = 2\sin \left( {{{\sqrt {85} x} \over 2}} \right)$$

$$ \therefore $$ $$f'(x) = \sqrt {85} \cos \left( {{{\sqrt {85} x} \over 2}} \right)$$

Now, $${(f(0))^2} + {(f'(0))^2} = {(2\sin 0)^2} + {(\sqrt {85} \cos 0)^2}$$

$${(f(0))^2} + {(f'(0))^2} = 85$$

and $$\mathop {\lim }\limits_{x \to \infty } f(x)$$ does not exists.

Hence, statement is false.

(d) From option b, $$|f'({x_0})|\, \le 1$$

$${x_0} \in ( - 4,0)$$

$$ \therefore $$ $${(f'({x_0}))^2}\, \le 1$$

Hence, $$g({x_0}) = {(f({x_0}))^2} + {(f'({x_0}))^2}\, \le 4 + 1$$

[$$ \because $$ f(x_{0}) $$ \in $$ [$$-$$2, 2]

$$ \Rightarrow g({x_0})\, \le 5$$

Now, let p $$ \in $$ ($$-$$4, 0) for which g(p) = 5

Similarly, let q be smallest positive number q $$ \in $$ (0, 4)

such that g(q) = 5

Hence, by Rolle's theorem is (p, q)

g'(c) = 0 for $$\alpha $$ $$ \in $$ ($$-$$4, 4) and since g(x) is greater than 5 as we move from x = p to x = q

and f(x))^{2} $$ \le $$ 4

$$ \Rightarrow $$ (f'(x))^{2} $$ \ge $$ 1 in (p, q)

Thus, g'(c) = 0

$$ \Rightarrow $$ f'f + f'f" = 0

So, f($$\alpha $$) + f"($$\alpha $$) = 0 and f'($$\alpha $$) $$ \ne $$ 0

Hence, statement is true.

</details>

---

### Q266. (JEE ADVANCED 2018 · hard)

Let f : R $$ \to $$ R and g : R $$ \to $$ R be two non-constant differentiable functions. If f'(x) = (e^{(f(x) $$-$$ g(x))}) g'(x) for all x $$ \in $$ R and f(1) = g(2) = 1, then which of the following statement(s) is (are) TRUE?

A. f(2) < 1 $$-$$ log_{e} 2
B. f(2) > 1 $$-$$ log_{e} 2
C. g(1) > 1 $$-$$ log_{e} 2
D. g(1) < 1 $$-$$ log_{e} 2

**Answer:** B

<details><summary>Solution</summary>

We have,

$$f'(x) = {e^{(f(x) - g(x))}}g'(x)\forall x \in R$$

$$ \Rightarrow f'(x) = {{{e^{f(x)}}} \over {{e^{g(x)}}}}g'(x)$$

$$ \Rightarrow {{f'(x)} \over {{e^{f(x)}}}} = {{g'(x)} \over {{e^{g(x)}}}}$$

$$ \Rightarrow {e^{ - f(x)}}f'(x) = {e^{ - g(x)}}g'(x)$$

On integrating both side, we get

$${e^{ - f(x)}}$$ = $${e^{ - g(x)}}$$ + C

At x = 1

$${e^{ - f(1)}}$$ = $${e^{ - g(1)}}$$ + C

$${e^{ - 1}} = {e^{ - g(1)}} + C$$ [$$ \because $$ f(1) = 1] ...(i)

At x = 2

$${e^{ - f(2)}}$$ = $${e^{ - g(2)}}$$ + C

$$ \Rightarrow $$ $${e^{ - f(2)}}$$ = $${e^{ - 1}}$$ + C [$$ \because $$ g(2) = 1] .... (ii)

From Eqs. (i) and (ii)

$${e^{ - f(2)}}$$ = $$2{e^{ - 1}}$$ $$-$$ $${{e^{ - g(1)}}}$$ ...(iii)

$$ \Rightarrow $$ $${e^{ - f(2)}}$$ > $$2{e^{ - 1}}$$

We know that, e^{$$-$$x} is decreasing

$$ \therefore $$ $$-$$f(2) < log_{e} 2$$-$$1

f(2) > 1 $$-$$ log_{e} 2

$$ \Rightarrow $$ $${{e^{ - g(1)}}}$$ + $${e^{ - f(2)}}$$ = $$2{e^{ - 1}}$$ [from Eq. (iii)]

$$ \Rightarrow $$ $${{e^{ - g(1)}}}$$ < $$2{e^{ - 1}}$$ $$-$$g(1) < log_{e} 2 $$-$$1

$$ \Rightarrow $$ g(1) >$$-$$log_{e} 2

</details>

---

### Q267. (JEE ADVANCED 2018 · hard)

Let $${f_1}:R \to R,\,{f_2}:\left( { - {\pi  \over 2},{\pi  \over 2}} \right) \to R,\,{f_3}:( - 1,{e^{\pi /2}} - 2) \to R$$ and $${f_4}:R \to R$$ be functions defined by

(i) $${f_1}(x) = \sin (\sqrt {1 - {e^{ - {x^2}}}} )$$,

(ii) $${f_2}(x) = \left\{ \matrix{
  {{|\sin x|} \over {\tan { - ^1}x}}if\,x \ne 0,\,where \hfill \cr 
  1\,if\,x = 0 \hfill \cr}  \right.$$

the inverse trigonometric function tan^{$$-$$1}x assumes values in $$\left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$,

(iii) $${f_3}(x) = [\sin ({\log _e}(x + 2))]$$, where for $$t \in R,\,[t]$$ denotes the greatest integer less than or equal to t,

(iv) $${f_4}(x) = \left\{ \matrix{
  {x^2}\sin \left( {{1 \over x}} \right)\,if\,x \ne 0 \hfill \cr 
  0\,if\,x = 0 \hfill \cr}  \right.$$

        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        th {
            background-color: blue;
            color: white;
            border: 1px solid black;
            padding: 10px;
        }
        td {
            border: 1px solid black;
            padding: 10px;
            text-align: left;
        }
    

    
        LIST-I
        LIST-II
    
    
        P. The function $$ f_1 $$ is
        1. NOT continuous at $$ x = 0 $$
    
    
        Q. The function $$ f_2 $$ is
        2. continuous at $$ x = 0 $$ and NOT differentiable at $$ x = 0 $$
    
    
        R. The function $$ f_3 $$ is
        3. differentiable at $$ x = 0 $$ and its derivative is NOT continuous at $$ x = 0 $$
    
    
        S. The function $$ f_4 $$ is
        4. differentiable at $$ x = 0 $$ and its derivative is continuous at $$ x = 0 $$

A. P $$ \to $$ 2 ; Q $$ \to $$ 3 ; R $$ \to $$ 1 ; S $$ \to $$ 4
B. P $$ \to $$ 4 ; Q $$ \to $$ 1 ; R $$ \to $$ 2 ; S $$ \to $$ 3
C. P $$ \to $$ 4 ; Q $$ \to $$ 2 ; R $$ \to $$ 1 ; S $$ \to $$ 3
D. P $$ \to $$ 2 ; Q $$ \to $$ 1 ; R $$ \to $$ 4 ; S $$ \to $$ 3

**Answer:** D

<details><summary>Solution</summary>

(i) Given, 

f_{1} : R $$ \to $$ R and f_{1}(x) = sin$$(\sqrt {1 - {e^{ - {x^2}}}} )$$

$$ \therefore $$ f_{1}(x) is continuous at x = 0

Now, 

$${f_1}'(x) = \cos \sqrt {1 - {e^{ - {x^2}}}} .{1 \over {2\sqrt {1 - {e^{ - {x^2}}}} }}(2x{e^{ - {x^2}}})$$

At x = 0

f_{1}'(x) does not exists.

$$ \therefore $$ f_{1}(x) is not differential at x = 0

Hence, option (2) for P.

(ii) Given, $${f_2}(x) = \left\{ \matrix{
  {{|\sin x|} \over {{{\tan }^{ - 1}}x'}}\,if\,x \ne 0 \hfill \cr 
  1,\,if\,x = 0 \hfill \cr}  \right\}$$

$$ \Rightarrow {f_2}(x) = \left\{ \matrix{
  {{ - \sin x} \over {{{\tan }^{ - 1}}x}}x < 0 \hfill \cr 
  {{\sin x} \over {{{\tan }^{ - 1}}x}}x > 0 \hfill \cr 
  1\,x = 0 \hfill \cr}  \right.$$

Clearly, f_{2}(x) is not continuous at x = 0.

$$ \therefore $$ Option (1) for Q.

(iii) Given, f_{3}(x) = [sin(log_{e}(x + 2))], where [ ] is G.I.F.

and f_{3} : ($$-$$1, e^{$$\pi $$/2} $$-$$ 2) $$ \to $$ R

It is given, 

$$ - 1 < x < {e^{\pi /2}} - 2$$

$$ \Rightarrow  - 1 + 2 < x + 2 < {e^{\pi /2}} - 2 + 2$$

$$ \Rightarrow 1 < x + 2 < {e^{\pi /2}}$$

$$ \Rightarrow {\log _e}1 < {\log _e}(x + 2) < {\log _e}{e^{\pi /2}}$$

$$ \Rightarrow 0 < {\log _e}(x + 2) < {\pi  \over 2}$$

$$ \Rightarrow \sin 0 < \sin {\log _e}(x + 2) < \sin {\pi  \over 2}$$

$$ \Rightarrow 0 < \sin {\log _e}(x + 2) < 1$$

$$ \therefore $$ $$[\sin {\log _e}(x + 2)] = 0$$

$$ \therefore $$ $${f_3}(x) = 0,\,f{'_3}(x) = {f_3}''(x) = 0$$

It is differentiable and continuous at x = 0.

$$ \therefore $$ Option (4) for R

(iv) Given, $${f_4}(x) = \left\{ \matrix{
  {x^2}\sin \left( {{1 \over x}} \right),\,if\,x \ne 0 \hfill \cr 
  0,\,if\,x = 0 \hfill \cr}  \right.$$

Now, $$\mathop {\lim }\limits_{x \to 0} {f_4}(x) = \mathop {\lim }\limits_{x \to 0} {x^2}\sin \left( {{1 \over x}} \right) = 0$$

$${f_4}'(x) = 2x\sin \left( {{1 \over x}} \right) - \cos \left( {{1 \over x}} \right)$$

For $$x = 0,\,{f_4}'(x) = \mathop {\lim }\limits_{h \to 0} {{f(0 + h) - f(0)} \over h}$$

$$ \Rightarrow {f_4}'(x) = \mathop {\lim }\limits_{h \to 0} {{{h^2}\sin \left( {{1 \over h}} \right) - 0} \over h}$$

$$ \Rightarrow {f_4}'(x) = \mathop {\lim }\limits_{h \to 0} h\sin \left( {{1 \over h}} \right) = 0$$

Thus,

$${f_4}'(x) = \left\{ \matrix{
  2x\sin \left( {{1 \over x}} \right) - \cos \left( {{1 \over x}} \right),\,x \ne 0 \hfill \cr 
  0,\,x = 0 \hfill \cr}  \right.$$

Again, $$\mathop {\lim }\limits_{x \to 0} $$

$$f'(x) = \mathop {\lim }\limits_{x \to 0} \left( {2x\sin \left( {{1 \over x}} \right) - \cos \left( {{1 \over x}} \right)} \right)$$

does not exists.

Since, $$\mathop {\lim }\limits_{x \to 0} $$ cos$${\left( {{1 \over x}} \right)}$$ does not exists.

Hence, f'(x) is not continuous at x = 0.

$$ \therefore $$ Option (3) for S.

</details>

---

### Q268. (JEE MAIN 2017 · easy)

The value of k for which the function 

$$f\left( x \right) = \left\{ {\matrix{
   {{{\left( {{4 \over 5}} \right)}^{{{\tan \,4x} \over {\tan \,5x}}}}\,\,,} & {0 < x < {\pi  \over 2}}  \cr 
   {k + {2 \over 5}\,\,\,,} & {x = {\pi  \over 2}}  \cr 

 } } \right.$$

is continuous at  x = $${\pi  \over 2},$$ is :

A. $${{17} \over {20}}$$
B. $${{2} \over {5}}$$
C. $${{3} \over {5}}$$
D. $$-$$ $${{2} \over {5}}$$

**Answer:** C

<details><summary>Solution</summary>

$f(x)=\left(\frac{4}{5}\right)^{\frac{\tan 4 x}{\tan 5 x}}$

$\lim\limits_{x \rightarrow \frac{x}{2}}\left(\frac{4}{5}\right)^{\frac{\tan 4 x}{\tan 5 x}}=k+\frac{2}{5}$

$\Rightarrow \lim\limits_{x \rightarrow \frac{x}{2}}\left(\frac{4}{5}\right)^{\tan 4 x \cot 5 x}=k+\frac{2}{5}$

$\Rightarrow\left(\frac{4}{5}\right)^{\lim\limits_{x \rightarrow \frac{x}{2}}(\tan 4 x \cdot \cot (5 x))}=k+\frac{2}{5}$

$\Rightarrow\left(\frac{4}{5}\right)^{0 \times \cos \left(2 x+\frac{x}{2}\right)}=k+\frac{2}{5}$

$\Rightarrow\left(\frac{4}{5}\right)^0=k+\frac{2}{5}$

$\Rightarrow k+\frac{2}{5}=1 \Rightarrow k=1-\frac{2}{5} \Rightarrow k=\frac{3}{5}$

</details>

---

### Q269. (JEE MAIN 2017 · medium)

$$\mathop {\lim }\limits_{x \to 3} $$ $${{\sqrt {3x}  - 3} \over {\sqrt {2x - 4}  - \sqrt 2 }}$$ is equal to :

A. $$\sqrt 3 $$
B. $${1 \over {\sqrt 2 }}$$
C. $${{\sqrt 3 } \over 2}$$
D. $${1 \over {2\sqrt 2 }}$$

**Answer:** B

<details><summary>Solution</summary>

Given, 

      $$\mathop {\lim }\limits_{x \to 3} $$ $${{\sqrt {3x}  - 3} \over {\sqrt {2x - 4}  - \sqrt 2 }}$$

Here if you put x = 3 in $${{\sqrt {3x}  - 3} \over {\sqrt {2x - 4 - \sqrt 2 } }}$$ 

you will get $${0 \over 0}$$ form.

So, we can apply L' Hospital rule

$$\therefore\,\,\,$$ $$\mathop {\lim }\limits_{x \to 3} {{\sqrt {3x}  - 3} \over {\sqrt {2x - 4}  - \sqrt 2 }}$$

= $$\mathop {\lim }\limits_{x \to 3} $$ $${{\sqrt 3 .{1 \over {2\sqrt x }}} \over {{2 \over {2\sqrt {2x - 4} }}}}$$ (applying L' Hospital rule) 

= $${{\sqrt 3 .{1 \over {2\sqrt 3 }}} \over {{1 \over {\sqrt 6  - 4}}}}$$ 

= $${1 \over 2}$$ $$ \times $$ $$\sqrt 2 $$

= $${1 \over {\sqrt 2 }}$$

</details>

---

### Q270. (JEE MAIN 2017 · hard)

$$\mathop {\lim }\limits_{x \to {\pi  \over 2}} {{\cot x - \cos x} \over {{{\left( {\pi  - 2x} \right)}^3}}}$$ equals

A. $${1 \over {16}}$$
B. $${1 \over 8}$$
C. $${1 \over {4}}$$
D. $${1 \over {24}}$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {\pi  \over 2}} {{\cot x - \cos x} \over {{{\left( {\pi  - 2x} \right)}^3}}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 2}} {1 \over 8}.{{\cos x\left( {1 - \sin x} \right)} \over {\sin x{{\left( {{\pi  \over 2} - x} \right)}^3}}}$$

Put $${{\pi  \over 2} - x}$$ = t

$$ \Rightarrow $$ x $$ \to $$ $${{\pi  \over 2}}$$

t $$ \to $$ 0

= $$\mathop {\lim }\limits_{t \to 0} {1 \over 8}.{{\cos \left( {{\pi  \over 2} - t} \right)\left( {1 - \sin \left( {{\pi  \over 2} - t} \right)} \right)} \over {\sin \left( {{\pi  \over 2} - t} \right){{\left( {{\pi  \over 2} - {\pi  \over 2} + t} \right)}^3}}}$$

= $$\mathop {{1 \over 8}\lim }\limits_{t \to 0} {{\sin t\left( {1 - \cos t} \right)} \over {\cos t{{\left( t \right)}^3}}}$$

= $$\mathop {{1 \over 8}\lim }\limits_{t \to 0} {{\sin t\left( {2{{\sin }^2}{t \over 2}} \right)} \over {\cos t{{\left( t \right)}^3}}}$$

= $$\mathop {{1 \over 4}\lim }\limits_{t \to 0} {{\sin t\left( {{{\sin }^2}{t \over 2}} \right)} \over {\cos t{{\left( t \right)}^3}}}$$

= $$\mathop {\lim }\limits_{t \to 0} \left( {{{\sin t} \over t}} \right){\left( {{{\sin {t \over 2}} \over {{t \over 2}}}} \right)^2}{1 \over {\cos t}}{1 \over 4}$$

= $${1 \over 4} \times {1 \over 4}$$

= $${1 \over {16}}$$

</details>

---

### Q271. (JEE ADVANCED 2017 · medium)

Let f : R $$ \to $$ R be a differentiable function such that f(0) = 0, $$f\left( {{\pi  \over 2}} \right) = 3$$ and f'(0) = 1.

If $$g(x) = \int\limits_x^{\pi /2} {[f'(t)\text{cosec}\,t - \cot t\,\text{cosec}\,t\,f(t)]dt} $$

for $$x \in \left( {0,\,{\pi  \over 2}} \right]$$, then $$\mathop {\lim }\limits_{x \to 0} g(x)$$ =


**Answer:** 2

<details><summary>Solution</summary>

Let $$g(x) = \int\limits_x^{\pi /2} {[f'(t)\text{cosec}\,t - \cot t\,\text{cosec}\,t\,f(t)]dt} $$

$$ = \int\limits_x^{\pi /2} {{d \over {dt}}(f(t)\cos ect))} $$

So, $$g(x) = f(\pi /2)\cos ec{\pi  \over 2} - f(x)\cos ecx$$

$$ = 3 - f(x)\cos ecx$$

$$\therefore$$ $$g(x) = 3 - {{f(x)} \over {\sin x}}$$

$$\mathop {\lim }\limits_{x \to 0} g(x) = 3 - \mathop {\lim }\limits_{x \to 0} {{f(x)} \over {\sin x}}$$

As the above is a 0/0 form, use L'Hospital's rule to get

$$\mathop {\lim }\limits_{x \to 0} g(x) = 3 - \mathop {\lim }\limits_{x \to 0} {{f'(x)} \over {\cos x}} = 3 - f'(0) = 3 - 1 = 2$$

</details>

---

### Q272. (JEE ADVANCED 2017 · medium)

Let $$f(x) = {{1 - x(1 + |1 - x|)} \over {|1 - x|}}\cos \left( {{1 \over {1 - x}}} \right)$$

for x $$ \ne $$ 1. Then

A. $$\mathop {\lim }\limits_{x \to {1^ + }} f(x)$$ = 0
B. $$\mathop {\lim }\limits_{x \to {1^ - }} f(x)$$ does not exist
C. $$\mathop {\lim }\limits_{x \to {1^ - }} f(x)$$ = 0
D. $$\mathop {\lim }\limits_{x \to {1^ + }} f(x)$$ does not exist

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = {{1 - x(1 + |1 - x|)} \over {|1 - x|}}\cos \left( {{1 \over {1 - x}}} \right)$$

Now, $$\mathop {\lim }\limits_{x \to {1^ - }} f(x)$$

$$ = \mathop {\lim }\limits_{x \to {1^ - }} {{1 - x(1 + 1 - x)} \over {1 - x}}\cos \left( {{1 \over {1 - x}}} \right)$$

$$ = \mathop {\lim }\limits_{x \to {1^ - }} (1 - x)\cos \left( {{1 \over {1 - x}}} \right) = 0$$

and $$\mathop {\lim }\limits_{x \to {1^ + }} f(x) = \mathop {\lim }\limits_{x \to {1^ + }} $$

$${{1 - x(1 + 1 - x)} \over {x - 1}}\cos \left( {{1 \over {1 - x}}} \right)$$

$$ = \mathop {\lim }\limits_{x \to {1^ + }}  - (x + 1).cos\left( {{1 \over {x + 1}}} \right)$$, which does not exist.

</details>

---

### Q273. (JEE ADVANCED 2017 · medium)

Let f : R $$ \to $$ (0, 1) be a continuous function. Then, which of the following function(s) has (have) the value zero at some point in the interval (0, 1) ?

A. $${e^x} - \int_0^x {f(t)\sin t\,dt} $$
B. $$f(x) + \int_0^{{\pi  \over 2}} {f(t)\sin t\,dt} $$
C. $$f(x) - \int_0^{{\pi  \over 2} - x} {f(t)\cos t\,dt} $$
D. x^{9} $$-$$ f(x)

**Answer:** C

<details><summary>Solution</summary>

(a) $$ \because $$ $${e^x} \in (1,e)$$ in (0, 1) and $$\int_0^x {f(t)\sin t\,dt \in } $$ (0, 1) in (0, 1)

$$ \therefore $$ $${e^x} - \int_0^x {f(t)\sin t\,dt} $$ cannot be zero.

So, option (a) is incorrect.

(b) $$f(x) + \int_0^{{\pi  \over 2}} {f(t)\sin t\,dt} $$ always positive

$$ \therefore $$ Option (b) is incorrect.

(c) Let $$h(x) = x - \int_0^{{\pi  \over 2} - x} {f(t)\cos t\,dt} $$,

$$h(0) =  - \int_0^{{\pi  \over 2}} {f(t)\cos t\,dt}  < 0$$

$$h(1) = 1 - \int_0^{{\pi  \over 2} - 1} {f(t)\cos t\,dt}  > 0$$

$$ \therefore $$ Option (c) is correct.

(d) Let $$g(x) = {x^9} - f(x)$$

$$g(0) =  - f(0) < 0$$, $$g(1) = 1 - f(1) > 0$$

$$ \therefore $$ Option (d) is correct.

</details>

---

### Q274. (JEE ADVANCED 2017 · medium)

Let [x] be the greatest integer less than or equals to x. Then, at which of the following point(s) the function $$f(x) = x\cos (\pi (x + [x]))$$ is discontinuous?

A. x = $$-$$ 1
B. x = 1
C. x = 0
D. x = 2

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = x\cos (\pi (x + [x]))$$

At x = 0

$$\mathop {\lim }\limits_{x \to 0} f(x) = \mathop {\lim }\limits_{x \to 0} x\cos (\pi (x + [x]) = 0$$

and f(x) = 0

$$ \therefore $$ It is continuous at x = 0 and clearly discontinuous at other integer points.

</details>

---

### Q275. (JEE ADVANCED 2017 · medium)

If f : R $$ \to $$ R is a twice differentiable function such that f"(x) > 0 for all x$$ \in $$R, and $$f\left( {{1 \over 2}} \right) = {1 \over 2}$$, f(1) = 1, then

A. f'(1) $$ \le $$ 0
B. f'(1) > 1
C. 0 < f'(1) $$ \le $$ $${1 \over 2}$$
D. $${1 \over 2}$$ < f'(1) $$ \le $$ 1

**Answer:** B

<details><summary>Solution</summary>

f'(x) is increasing

For some x in $$\left( {{1 \over 2},\,1} \right)$$

f'(x) = 1 [LMVT]

$$ \therefore $$ f'(1) > 1

</details>

---

### Q276. (JEE MAIN 2016 · medium)

Let a, b $$ \in $$ **R**, (a $$ \ne $$ 0). If the function f defined as

$$f\left( x \right) = \left\{ {\matrix{
   {{{2{x^2}} \over a}\,\,,} & {0 \le x < 1}  \cr 
   {a\,\,\,,} & {1 \le x < \sqrt 2 }  \cr 
   {{{2{b^2} - 4b} \over {{x^3}}},} & {\sqrt 2  \le x < \infty }  \cr 

 } } \right.$$

is continuous in the interval [0, $$\infty $$), then an ordered pair ( a, b) is :

A. $$\left( {\sqrt 2 ,1 - \sqrt 3 } \right)$$
B. $$\left( { - \sqrt 2 ,1 + \sqrt 3 } \right)$$
C. $$\left( {\sqrt 2 , - 1 + \sqrt 3 } \right)$$
D. $$\left( { - \sqrt 2 ,1 - \sqrt 3 } \right)$$

**Answer:** A

<details><summary>Solution</summary>

f(x) is continuous at x = 1

$$ \therefore $$    $${{2{{\left( 1 \right)}^2}} \over a} = a$$

$$ \Rightarrow $$   a^{2} = 2 

$$ \Rightarrow $$   a = $$ \pm $$ $$\sqrt 2 $$

Also f(x) is continuous at x = $$\sqrt 2 $$

$$ \therefore $$   a = $${{2{b^2} - 4b} \over {2\sqrt 2 }}$$

Now, when a = $$\sqrt 2 ,$$ then

4 = 2b^{2} $$-$$ 4b

$$ \Rightarrow $$   b^{2} $$-$$ 2b = 2

$$ \Rightarrow $$   b^{2} $$-$$ 2b $$-$$ 2 = 0

$$ \Rightarrow $$   b = $${{2 \mp \sqrt {4 + 4.2} } \over 2}$$

= 1 $$ \pm $$ $$\sqrt 3 $$

$$ \therefore $$   (a, b) = $$\left( {\sqrt 2 ,1 \pm \sqrt 3 } \right)$$

When a = $$-$$ $$\sqrt 2 $$, then

$$-$$ $$\sqrt 2 $$ = $${{2{b^2} - 4b} \over {2\sqrt 2 }}$$

$$ \Rightarrow $$   $$-$$ 4 = 2b^{2} $$-$$ 4b

$$ \Rightarrow $$   b^{2} $$-$$ 2b + 2 = 0

$$ \therefore $$    b = $${{2 \pm \sqrt {4 - 8} } \over 2}$$ = 1 $$ \pm $$ i

As  b $$ \in $$ Real number so,

b = 1 $$ \pm $$ i  is not accepted.

$$ \therefore $$   (a, b) = $$\left( {\sqrt 2 ,1 + \sqrt 3 } \right)$$   or  $$\left( {\sqrt 2 ,1 - \sqrt 3 } \right)$$

</details>

---

### Q277. (JEE MAIN 2016 · medium)

$$\mathop {\lim }\limits_{x \to 0} \,{{{{\left( {1 - \cos 2x} \right)}^2}} \over {2x\,\tan x\, - x\tan 2x}}$$ is :

A. $$-$$ 2
B. $$-$$ $${1 \over 2}$$
C. $${1 \over 2}$$
D. 2

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{{{\left( {1 - \cos 2x} \right)}^2}} \over {2x\tan x - x\tan 2x}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{{{\left( {2{{\sin }^2}x} \right)}^2}} \over {2x\left( {x + {{{x^3}} \over 3} + {{2{x^5}} \over {15}} + ....} \right) - x\left( {2x + {{{2^3}{x^3}} \over 3} + 2.{{{2^5}{x^5}} \over {15}}+...} \right)}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{4{{\left( {x - {{{x^3}} \over {3!}} + {{{x^5}} \over {5!}} - ....} \right)}^4}} \over {{x^4}\left( {{2 \over 3} - {8 \over 3}} \right) + {x^6}\left( {{4 \over {15}} - {{64} \over {15}}} \right) + ....}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{4{{\left( {1 - {{{x^2}} \over {3!}} + {{{3^4}} \over {5!}} - ....} \right)}^4}} \over { - 2 + {x^2}\left( { - {{60} \over {15}}} \right) + ....}}$$

(By dividing numerator and denominator by x^{4})

$$ = {{4{{\left( {1 - 0} \right)}^4}} \over { - 2 + 0}}$$

$$ = {4 \over { - 2}}$$

$$=$$ $$-$$ 2

</details>

---

### Q278. (JEE MAIN 2016 · medium)

If the function 

f(x) = $$\left\{ {\matrix{
   { - x} & {x < 1}  \cr 
   {a + {{\cos }^{ - 1}}\left( {x + b} \right),} & {1 \le x \le 2}  \cr 

 } } \right.$$

is differentiable at x = 1, then $${a \over b}$$ is equal to :

A. $${{\pi  - 2} \over 2}$$
B. $${{ - \pi  - 2} \over 2}$$
C. $${{\pi  + 2} \over 2}$$
D. $$ - 1 - {\cos ^{ - 1}}\left( 2 \right)$$

**Answer:** C

<details><summary>Solution</summary>

As   f(x) is differentiable at x = 1

$$ \therefore $$   $$\mathop {\lim }\limits_{x \to {1^ - }} \left( { - x} \right) = \mathop {\lim }\limits_{x \to {1^ + }} \left( {a + {{\cos }^{ - 1}}\left( {x + b} \right)} \right) = f(1)$$

$$ \Rightarrow $$   $$-$$1 $$=$$ a + cos^{$$-$$1}(1 + b)

$$ \Rightarrow $$   cos^{$$-$$1} (1 + b) $$=$$ $$-$$1 $$-$$ a . . . . . .(1)

As   f(x) is differentiable, so, 

2 . H . D $$=$$ R . H . D

Here, L . H . D $$=$$ $$\mathop {\lim }\limits_{h \to 0} $$ $${{f\left( {1 - h} \right) - f\left( 1 \right)} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{ - \left( {1 - h} \right) - \left( { - 1} \right)} \over { - h}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{ - 1 + h + 1} \over { - h}}$$

$$=$$ $$ = \mathop {\lim }\limits_{x \to 0} {h \over { - h}}$$

$$=$$ $$-$$ 1

R. H. D $$ = \mathop {\lim }\limits_{x \to 0} {{f\left( {1 + h} \right) - f\left( 1 \right)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{a + {{\cos }^{ - 1}}\left( {1 + h + b} \right) - \left[ {a + {{\cos }^{ - 1}}\left( {1 + b} \right)} \right]} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{{\cos }^{ - 1}}\left( {1 + h + b} \right) - {{\cos }^{ - 1}}\left( {1 + b} \right)} \over h}\left[ {{0 \over 0}\,\,form\left. \, \right]} \right.$$

$$ = \mathop {\lim }\limits_{h \to 0} {{ - 1} \over {\sqrt {1 - {{\left( {1 + h + b} \right)}^2}} }}$$ [ Using L' Hospital Rule]

$$ = {{ - 1} \over {\sqrt {1 - {{\left( {1 + b} \right)}^2}} }}$$

$$ \therefore $$   $$ - 1 = {{ - 1} \over {\sqrt {1 - {{\left( {1 + b} \right)}^2}} }}$$

$$ \Rightarrow 1 - {\left( {1 + b} \right)^2} = 1$$

$$ \Rightarrow $$  $${\left( {1 + b} \right)^2} = 0$$

$$ \Rightarrow $$   $$b =  - 1$$

putting value of  b in equation (1), we  get, 

$${\cos ^{ - 1}}\left( {1 - 1} \right) =  - 1 - a$$

$$ \Rightarrow $$   $${\pi  \over 2} =  - 1 - a$$

$$ \Rightarrow $$   $$a =  - 1 - {\pi  \over 2}$$

$$ \therefore $$   $${a \over b} = {{ - 1 - {\pi  \over 2}} \over { - 1}} = 1 + {\pi  \over 2} = {{\pi  + 2} \over 2}$$

</details>

---

### Q279. (JEE MAIN 2016 · medium)

If    $$\mathop {\lim }\limits_{x \to \infty } {\left( {1 + {a \over x} - {4 \over {{x^2}}}} \right)^{2x}} = {e^3},$$ then 'a' is equal to :

A. 2
B. $${3 \over 2}$$
C. $${2 \over 3}$$
D. $${1 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

Given, 

$$\mathop {\lim }\limits_{x \to  \propto } {\left( {1 + {a \over x} - {4 \over {{x^2}}}} \right)^{2x}} = {e^3}$$

So,   $$\mathop {\lim }\limits_{x \to  \propto } {\left( {1 + {a \over x} - {4 \over {{x^2}}}} \right)^{2x}}\,\left[ {{1^ \propto }\,\,\,form} \right]$$

$$ = {e^{\mathop {\lim }\limits_{x \to  \propto } \left[ {\left( {1 + {a \over x} - {4 \over {{x^2}}} - 1} \right)2x} \right]}}$$

$$ = {e^{\mathop {\lim }\limits_{x \to  \propto } \left( {2a - {8 \over x}} \right)}}$$

$$ = {e^{2a}}$$

$$ \therefore $$   e^{2a} = e^{3}

$$ \therefore $$    2a = 3

$$ \Rightarrow $$   a $$=$$ $${3 \over 2}$$

</details>

---

### Q280. (JEE MAIN 2016 · medium)

For $$x \in \,R,\,\,f\left( x \right) = \left| {\log 2 - \sin x} \right|\,\,$$ 

and $$\,\,g\left( x \right) = f\left( {f\left( x \right)} \right),\,\,$$ then :

A. $$g$$ is not differentiable at $$x=0$$
B. $$g'\left( 0 \right) = \cos \left( {\log 2} \right)$$
C. $$g'\left( 0 \right) =  - \cos \left( {\log 2} \right)$$
D. $$g$$ is differentiable at $$x=0$$ and $$g'\left( 0 \right) =  - \sin \left( {\log 2} \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$g\left( x \right) = f\left( {f\left( x \right)} \right)$$

In the neighbourhood of $$x=0,$$

$$f\left( x \right) = \left| {\log 2 - \sin \,x} \right| = \left( {\log 2 - \sin x} \right)$$ 

$$\therefore$$ $$g\left( x \right) = \left| {\log 2 - \sin \left. {\left| {\log 2 - \sin x} \right|} \right|} \right.$$

$$ = \left( {\log 2 - \sin \left( {\log 2 - \sin x} \right)} \right)$$

$$\therefore$$ $$g(x)$$ is differentiable

and $$g'\left( x \right) =  - \cos \left( {\log 2 - \sin x} \right)\left( { - \cos x} \right)$$

$$ \Rightarrow g'\left( 0 \right) = \cos \left( {\log 2} \right)$$

</details>

---

### Q281. (JEE MAIN 2016 · medium)

Let $$p = \mathop {\lim }\limits_{x \to {0^ + }} {\left( {1 + {{\tan }^2}\sqrt x } \right)^{{1 \over {2x}}}}$$ then $$log$$ $$p$$ is equal to :

A. $${1 \over 2}$$
B. $${1 \over 4}$$
C. $$2$$
D. $$1$$

**Answer:** A

<details><summary>Solution</summary>

$$\ln \,P = \mathop {\lim }\limits_{x \to {0^ + }} {1 \over {2x}}\ln \left( {1 + {{\tan }^2}\sqrt x } \right)$$

$$\mathop {\lim }\limits_{x \to {0^ + }} {1 \over x}\ln \left( {\sec \sqrt x \,\,\,\,\,\,} \right)$$

Applying $$L$$ Hospital's rule :

$$ = \mathop {\lim }\limits_{x \to {0^ + }} {{\sec \sqrt x \tan \sqrt x } \over {\sec \sqrt x .2\sqrt x }}$$

$$ = \mathop {\lim }\limits_{x \to {0^ + }} {{\tan \sqrt x } \over {2\sqrt x }}$$

$$ = {1 \over 2}$$

</details>

---

### Q282. (JEE ADVANCED 2016 · medium)

Let $$\alpha$$, $$\beta$$ $$\in$$ R be such that $$\mathop {\lim }\limits_{x \to 0} {{{x^2}\sin (\beta x)} \over {\alpha x - \sin x}} = 1$$. Then 6($$\alpha$$ + $$\beta$$) equals _________.


**Answer:** 7

<details><summary>Solution</summary>

Here, $$\mathop {\lim }\limits_{x \to 0} {{{x^2}\sin (\beta x)} \over {\alpha x - \sin x}} = 1$$

$$\mathop {\lim }\limits_{x \to 0} {{{x^2}\left( {\beta x - {{{{(\beta x)}^3}} \over {3!}} + {{{{(\beta x)}^5}} \over {5!}} - ....} \right)} \over {\alpha x - \left( {x - {{{x^3}} \over {3!}} + {{{x^5}} \over {5!}} - ....} \right)}} = 1$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to 0} {{{x^3}\left( {\beta  - {{{\beta ^3}{x^2}} \over {3!}} + {{{\beta ^5}{x^4}} \over {5!}} - ....} \right)} \over {(\alpha  - 1)x + {{{x^3}} \over {3!}} + {{{x^5}} \over {5!}} - ...}} = 1$$

Limit exists only, when $$\alpha$$ $$-$$ 1 = 0

$$\Rightarrow$$ $$\alpha$$ = 1 ...... (i)

$$\therefore$$ $$ \Rightarrow \mathop {\lim }\limits_{x \to 0} {{{x^3}\left( {\beta  - {{{\beta ^3}{x^2}} \over {3!}} + {{{\beta ^5}{x^4}} \over {5!}} - ....} \right)} \over {{x^3}\left( {{1 \over {3!}} - {{{x^2}} \over {5!}} - ...} \right)}} = 1$$

$$\Rightarrow$$ 6$$\beta$$ = 1 ....... (ii)

From Eqs. (i) and (ii), we get

6($$\alpha$$ + $$\beta$$) = 6$$\alpha$$ + 6$$\beta$$

= 6 + 1

= 7

</details>

---

### Q283. (JEE ADVANCED 2016 · medium)

Let a, b $$\in$$ R and f : R $$\to$$ R be defined by $$f(x) = a\cos (|{x^3} - x|) + b|x|\sin (|{x^3} + x|)$$. Then f is

A. differentiable at x = 0 if a = 0 and b = 1.
B. differentiable at x = 1 if a = 1 and b = 0.
C. NOT differentiable at x = 0 if a = 1 and b = 0.
D. NOT differentiable at x = 1 if a = 1 and b = 1.

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = a\cos (|{x^3} - x|) + b|x|\sin (|{x^3} + x|)$$

If $${x^3} - x \ge 0$$

$$ \Rightarrow \cos \left| {{x^3} - x} \right| = \cos ({x^3} - x)$$

and if $${x^3} - x \le 0$$

$$ \Rightarrow \cos |{x^3} - x| = \cos ({x^3} - x)$$

$$\therefore$$ $$\cos (|{x^3} - x|) = \cos ({x^3} - x),\,\forall x \in R$$ ..... (i)

Again, if $${x^3} + x \ge 0$$

$$ \Rightarrow |x|\sin (|{x^3} + x|) = x\sin ({x^3} + x)$$

and if $${x^3} + x \le 0$$

$$ \Rightarrow |x|\sin (|{x^3} + x|) =  - x\sin \{  - ({x^3} + x)\} $$

$$\therefore$$ $$|x|\sin (|{x^3} + x|) = x\sin ({x^3} + x),\,\forall x \in R$$ ...... (ii)

$$ \Rightarrow f(x) = a\cos (|{x^3} - x|) + b|x|\sin (|{x^3} + x|)$$

$$\therefore$$ $$f(x) = a\cos ({x^3} - x) + bx\sin ({x^3} + x)$$ ..... (iii)

For a function to be differentiable at x = 0, the function must be continuous.

$$f(0) = a\cos (0 - 0) + b(0)\sin (0) = a$$

Therefore,

$$f({0^ + }) = \mathop {\lim }\limits_{h \to \infty } [a\cos ({h^3} - h) + bh\sin ({h^3} + h)] = 0$$

$$f({0^ - }) = \mathop {\lim }\limits_{h \to \infty } [a(\cos ( - {h^3} + h) + b( - h)\sin ( - {h^3} - h)]$$

$$ = \mathop {\lim }\limits_{h \to \infty } [a\cos ({h^3} - h) + bh\sin ({h^3} + h)] = 0$$

which is continuous at x = 0; hence, f(x) is differentiable for all values of a and b.

Therefore,

$$f(1) = a\cos (1 - 1) + 1\sin (1 + 1) = a + b\sin 2$$

$$f({1^ + }) = \mathop {\lim }\limits_{h \to 0} a\cos {(1 + h)^3} - (1 + h) + b(1 + h)\sin {(1 + h)^3} + (1 + h)$$

$$ = f(1)$$

$$f({1^ - }) = \mathop {\lim }\limits_{h \to 0} a\cos {(1 - h)^3} - (1 - h) + b(1 - h)\sin {(1 - h)^3} + (1 - h)$$

$$ = f(1)$$

Thus, f(x) is continuous and we can also see that f is differentiable at x = 0 and x = 1.

</details>

---

### Q284. (JEE ADVANCED 2016 · hard)

Let $$f:\left[ { - {1 \over 2},2} \right] \to R$$ and $$g:\left[ { - {1 \over 2},2} \right] \to R$$ be function defined by $$f(x) = [{x^2} - 3]$$ and $$g(x) = |x|f(x) + |4x - 7|f(x)$$, where [y] denotes the greatest integer less than or equal to y for $$y \in R$$. Then

A. f is discontinuous exactly at three points in $$\left[ { - {1 \over 2},2} \right]$$.
B. f is discontinuous exactly at four points in $$\left[ { - {1 \over 2},2} \right]$$.
C. g is NOT differentiable exactly at four points in $$\left( { - {1 \over 2},2} \right)$$.
D. g is NOT differentiable exactly at five points in $$\left( { - {1 \over 2},2} \right)$$.

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = [{x^2} - 3] = [{x^2}] - 3$$

$$ = \left\{ {\matrix{
   { - 3,} & { - 1/2 \le x < 1}  \cr 
   { - 2,} & {1 \le x < \sqrt 2 }  \cr 
   { - 1,} & {\sqrt 2  \le x < \sqrt 3 }  \cr 
   {0,} & {\sqrt 3  \le x < 2}  \cr 
   {1,} & {x = 2}  \cr 

 } } \right.$$

and $$g(x) = |x|f(x) + |4x - 7|f(x)$$

$$ = (|x| + |4x - 7|)f(x)$$

$$ = (|x| + |4x - 7|)[{x^2} - 3]$$

$$ = \left\{ {\matrix{
   {( - x - 4x - 7)( - 3),} & { - 1/2 \le x < 0}  \cr 
   {(x - 4x + 7)( - 3),} & {0 \le x < 1}  \cr 
   {(x - 4x + 7)( - 2),} & {1 \le x < \sqrt 2 }  \cr 
   {(x - 4x + 7)( - 1),} & {\sqrt 2  \le x < \sqrt 3 }  \cr 
   {(x - 4x + 7)(0),} & {\sqrt 3  \le x < 7/4}  \cr 
   {(x + 4x - 7)(0),} & {7/4 \le x < 2}  \cr 
   {(x + 4x - 7)(1),} & {x = 2}  \cr 

 } } \right.$$

$$\therefore$$ $$g(x) = \left\{ {\matrix{
   {15x + 21,} & { - 1/2 \le x < 0}  \cr 
   {9x - 21,} & {0 \le x < 1}  \cr 
   {6x - 14,} & {1 \le x < \sqrt 2 }  \cr 
   {3x - 7,} & {\sqrt 2  \le x\sqrt 3 }  \cr 
   {0,} & {\sqrt 3  \le x < 2}  \cr 
   {5x - 7,} & {x = 2}  \cr 

 } } \right.$$

Now, the graphs of f(x) and g(x) are shown below.

![](https://app-content.cdn.examgoal.net/image/1l0rx29b5/063ea7ae-5082-4ede-b08a-609ece4acb65/13902a00-a440-11ec-a6f1-21c3c3b08b52/file-1l0rx29b6.png)

Graph for f(x)

Clearly, f(x) is discontinuous at 4 points.

$$\therefore$$ Option (b) is correct.

Graph for g(x)

![](https://app-content.cdn.examgoal.net/image/1l0rx43lr/8b2d3865-57bb-4929-9ae5-80c4863a8b07/46c65cf0-a440-11ec-a6f1-21c3c3b08b52/file-1l0rx43ls.png)

Clearly, g(x) is not differentiable at 4 points, when

x $$\in$$ ($$-$$1 / 2, 2).

$$\therefore$$ Option (c) is correct.

</details>

---

### Q285. (JEE MAIN 2015 · easy)

$$\mathop {\lim }\limits_{x \to 0} {{\left( {1 - \cos 2x} \right)\left( {3 + \cos x} \right)} \over {x\tan 4x}}$$ is equal to

A. 2
B. $${1 \over 2}$$
C. 4
D. 3

**Answer:** A

<details><summary>Solution</summary>

Multiply and divide by $$x$$ in the given expression, we get

$$\mathop {\lim }\limits_{x \to 0} {{\left( {1 - \cos 2x} \right)} \over {{x^2}}}{{\left( {3 + \cos x} \right)} \over 1}.{x \over {\tan \,4x}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{2{{\sin }^2}x} \over {{x^2}}}.{{3 + \cos x} \over 1}.{x \over {\tan \,4x}}$$

$$ = 2\mathop {\lim }\limits_{x \to 0} {{{{\sin }^2}x} \over {{x^2}}}.\mathop {\lim }\limits_{x \to 0} 3 + \cos x.\mathop {\lim }\limits_{x \to 0} {x \over {\tan 4x}}$$

$$ = 2.4{1 \over 4}\mathop {\lim }\limits_{x \to 0} {{4x} \over {\tan 4x}} = 2.4.{1 \over 4} = 2$$

</details>

---

### Q286. (JEE MAIN 2015 · medium)

If the function.

$$g\left( x \right) = \left\{ {\matrix{
   {k\sqrt {x + 1} ,} & {0 \le x \le 3}  \cr 
   {m\,x + 2,} & {3 < x \le 5}  \cr 

 } } \right.$$

is differentiable, then the value of $$k+m$$ is :

A. $${{10} \over 3}$$
B. $$4$$
C. $$2$$
D. $${{16} \over 5}$$

**Answer:** C

<details><summary>Solution</summary>

Since $$g(x)$$ is differentiable, -

it will be continuous at $$x=3$$

$$\therefore$$ $$\mathop {\lim }\limits_{x \to {3^ - }} g\left( x \right) = \mathop {\lim }\limits_{x \to {3^ + }} g\left( x \right)$$

$$2k = 3m + 2\,\,\,\,\,...\left( 1 \right)$$ 

Also $$g(x)$$ is differentiable at $$x=0$$

$$\therefore$$ $$\mathop {\lim }\limits_{x \to {3^ - }} g'\left( x \right) = \mathop {\lim }\limits_{x \to {3^ + }} g'\left( x \right)$$

$${K \over {2\sqrt {3 + 1} }} = m$$

$$k=4m$$ $$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 2 \right)$$

Solving $$(1)$$ and $$(2)$$, we get

$$m = {2 \over 5},\,\,k = {8 \over 5}$$

$$\therefore$$ $$k+m=2$$

</details>

---

### Q287. (JEE ADVANCED 2015 · medium)

Let m and n be two positive integers greater than 1. If
$$$\mathop {\lim }\limits_{\alpha  \to 0} \left( {{{{e^{\cos \left( {{\alpha ^n}} \right)}} - e} \over {{\alpha ^m}}}} \right) =  - \left( {{e \over 2}} \right)$$$
then the value of $${m \over n}$$ is _________.


**Answer:** 2

<details><summary>Solution</summary>

Given, $$\mathop {\lim }\limits_{\alpha  \to 0} \left[ {{{{e^{\cos ({\alpha ^n})}} - e} \over {{\alpha ^m}}}} \right] =  - {e \over 2}$$

$$ \Rightarrow \mathop {\lim }\limits_{\alpha  \to 0} {{e\{ {e^{\cos ({\alpha ^n}) - 1}} - 1\} } \over {\cos ({\alpha ^n}) - 1}}.{{\cos ({\alpha ^n}) - 1} \over {{\alpha ^m}}} = {{ - e} \over 2}$$

$$ \Rightarrow \mathop {\lim }\limits_{\alpha  \to 0} e\left\{ {{{{e^{\cos ({\alpha ^n}) - 1}} - 1} \over {\cos ({\alpha ^n}) - 1}}} \right\}.\mathop {\lim }\limits_{\alpha  \to 0} {{ - 2{{\sin }^2}{{{\alpha ^n}} \over 2}} \over {{\alpha ^m}}} =  - e/2$$

$$ \Rightarrow e \times 1 \times ( - 2)\mathop {\lim }\limits_{\alpha  \to 0} {{{{\sin }^2}\left( {{{{\alpha ^n}} \over 2}} \right)} \over {{{{\alpha ^{2n}}} \over 4}}}.{{{\alpha ^{2n}}} \over {4{\alpha ^m}}} = {{ - e} \over 2}$$

$$ \Rightarrow e \times 1 \times  - 2 \times 1 \times \mathop {\lim }\limits_{\alpha  \to 0} {{{\alpha ^{2n - m}}} \over 4} = {{ - e} \over 2}$$

For this to be exists,

$$2n - m = 0 \Rightarrow {m \over n} = 2$$

</details>

---

### Q288. (JEE ADVANCED 2015 · hard)

Let $$g:R \to R$$ be a differentiable function with $$g(0) = 0$$, $$g'(0) = 0$$ and $$g'(1) \ne 0$$. Let

$$f(x) = \left\{ {\matrix{
   {{x \over {|x|}}g(x),} & {x \ne 0}  \cr 
   {0,} & {x = 0}  \cr 

 } } \right.$$

and $$h(x) = {e^{|x|}}$$ for all $$x \in R$$. Let $$(f\, \circ \,h)(x)$$ denote $$f(h(x))$$ and $$(h\, \circ \,f)(x)$$ denote $$f(f(x))$$. Then which of the following is (are) true?

A. f is differentiable at x = 0.
B. h is differentiable at x = 0.
C. $$f\, \circ \,h$$ is differentiable at x = 0.
D. $$h\, \circ \,f$$ is differentiable at x = 0.

**Answer:** A

<details><summary>Solution</summary>

Rewrite f as

$$f(x) = \left\{ {\matrix{
   {g(x),} & {x > 0}  \cr 
   0 & {x = 0}  \cr 
   { - g(x),} & {x We have, $$f'(x) = \left\{ {\matrix{
   {g'(x),} & {x > 0}  \cr 
   { - g'(x),} & {x At x = 0

$$f'(0) = \mathop {\lim }\limits_{h \to 0} {{f(0 + h) - f(0)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{g(h) - 0} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{g(h) - g(0)} \over h} = g'(0)$$

$$f'(x) = \left\{ {\matrix{
   {g'(x),} & {x \ge 0}  \cr 
   { - g'(x),} & {x f is differentiable at x = 0.

$$\therefore$$ Option (a) is correct.

(b) $$h(x) = {e^{|x|}} = \left\{ {\matrix{
   {{e^x},} & {x \ge 0}  \cr 
   {{e^{ - x}},} & {x $$ \Rightarrow h'(x) = \left\{ {\matrix{
   {{e^x},} & {x \ge 0}  \cr 
   { - {e^{ - x}},} & {x $$ \Rightarrow h'({0^ + }) = 1$$

and $$h'({0^ - }) =  - 1$$

So, h(x) is not differentiable at x = 0.

$$\therefore$$ Option (b) is not correct.

(c) $$(foh)(x) = f\{ h(x)\} $$, as $$h(x) > 0$$

$$ = \left\{ {\matrix{
   {g({e^x}),} & {x \ge 0}  \cr 
   {g({e^{ - x}}),} & {x $$ \Rightarrow (foh)'(x) = \left\{ {\matrix{
   {{e^x}g'({e^x}),} & {x \ge 0}  \cr 
   { - {e^x}g'({e^{ - x}}),} & {x $$ \Rightarrow (foh)'({0^ + }) = g'(1),(foh)'({0^ - })$$

$$ =  - g'(1)$$

So, $$(hof)(x)$$ is not differentiable at

$$x = 0$$.

$$\therefore$$ Option (c) is not correct.

(d) $$(hof)(x) = {e^{\left| {f(x)} \right|}} = \left\{ {\matrix{
   {{e^{\left| {g(x)} \right|}},} & {x \ne 0}  \cr 
   {{e^0} = 1,} & {x = 0}  \cr 

 } } \right.$$

Now, $$(hof)'(0) = \mathop {\lim }\limits_{h \to 0} {{{e^{\left| {g(x)} \right|}} - 1} \over x}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{e^{\left| {g(x)} \right|}} - 1} \over {|g(x)|}}\,.\,{{|g(x)|} \over x}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{e^{\left| {g(x)} \right|}} - 1} \over {|g(x)|}}\,.\,\mathop {\lim }\limits_{h \to 0} {{\left| {g(x)| - 0} \right|} \over {|x|}}\,.\mathop {\lim }\limits_{h \to 0} {{|x|} \over x}$$

$$ = 1\,.\,g'(0)\,.\,\mathop {\lim }\limits_{h \to 0} {{|x|} \over x}$$

= 0, as g'(0) = 0

$$\therefore$$ Option (d) is correct.

</details>

---

### Q289. (JEE MAIN 2014 · medium)

$$\mathop {\lim }\limits_{x \to 0} {{\sin \left( {\pi {{\cos }^2}x} \right)} \over {{x^2}}}$$ is equal to :

A. $$ - \pi $$
B. $$ \pi $$
C. $${\pi  \over 2}$$
D. 1

**Answer:** B

<details><summary>Solution</summary>

Consider $$\mathop {\lim }\limits_{x \to 0} {{\sin \left( {\pi {{\cos }^2}x} \right)} \over {{x^2}}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{\sin \left[ {\pi \left( {1 - {{\sin }^2}x} \right)} \right]} \over {{x^2}}}$$ 

$$ = \mathop {\lim }\limits_{x \to 0} \sin {{\left( {\pi  - \pi {{\sin }^2}x} \right)} \over {{x^2}}}$$ 

$$\left[ \, \right.$$ As $$\sin \left( {\pi  - \theta } \right) = \sin \theta $$ $$\left. \, \right]$$

$$ = \mathop {\lim }\limits_{x \to 0} \sin {{\left( {\pi {{\sin }^2}x} \right)} \over {\pi {{\sin }^2}x}} \times {{\pi {{\sin }^2}x} \over {{x^2}}}$$

$$ = \mathop {\lim }\limits_{x \to 0} 1 \times \pi {\left( {{{\sin x} \over x}} \right)^2} = \pi $$

</details>

---

### Q290. (JEE ADVANCED 2014 · medium)

The largest value of the non-negative integer a for which $$\mathop {\lim }\limits_{x \to 1} {\left\{ {{{ - ax + \sin (x - 1) + a} \over {x + \sin (x - 1) - 1}}} \right\}^{{{1 - x} \over {1 - \sqrt x }}}} = {1 \over 4}$$ is


**Answer:** 0

<details><summary>Solution</summary>

Given, $$\mathop {\lim }\limits_{x \to 1} {\left\{ {{{\sin (x - 1) + a(1 - x)} \over {(x - 1) + \sin (x - 1)}}} \right\}^{{{(1 - \sqrt x )(1 - \sqrt x )} \over {1 - \sqrt x }}}} = {1 \over 4}$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to 1} {\left\{ {{{{{\sin (x - 1)} \over {(x - 1)}} - a} \over {1 + {{\sin (x - 1)} \over {(x - 1)}}}}} \right\}^{1 + \sqrt x }} = {1 \over 4}$$

$$ \Rightarrow {\left( {{{1 - a} \over 2}} \right)^2} = {1 \over 4}$$

$$ \Rightarrow {(a - 1)^2} = 1$$

$$\Rightarrow$$ a = 2 or 0

But for a = 2, base of above limit approaches $$-$$1/2 and exponent approaches to 2 and since base cannot be negative, hence limit does not exist.

</details>

---

### Q291. (JEE ADVANCED 2014 · hard)

Let f : R $$\to$$ R and g : R $$\to$$ R be respectively given by f(x) = | x | + 1 and g(x) = x^{2} + 1. Define h : R $$\to$$ R by $$h(x) = \left\{ {\matrix{
   {\max \{ f(x),g(x)\} ,} & {if\,x \le 0.}  \cr 
   {\min \{ f(x),g(x)\} ,} & {if\,x > 0.}  \cr 

 } } \right.$$

The number of points at which h(x) is not differentiable is


**Answer:** 3

<details><summary>Solution</summary>

Concept :

The points at which the curve taken a sharp turn, are the points of non-differentiability.

Curve of f(x) and g(x) are

 ![](https://app-content.cdn.examgoal.net/image/1l1b05vsc/50f28c1f-e4bd-4fa2-96f5-2f036cf53e5f/1814b6c0-aebf-11ec-9d01-8f770d3c908f/file-1l1b05vsd.png)
h(x) is not differentiable at x = $$\pm$$1 and 0.

As h(x) take sharp turns at x = $$\pm$$ 1 and 0.

Hence, number of points of non-differentiability of h(x) is 3.

</details>

---

### Q292. (JEE ADVANCED 2014 · hard)

Let $$f:(a,b) \to [1,\infty )$$ be a continuous function and g : R $$\to$$ R be defined as $$g(x) = \left\{ {\matrix{
   0 & , & {x  b}  \cr 

 } } \right.$$ Then,

A. g(x) is continuous but not differentiable at a
B. g(x) is differentiable on R
C. g(x) is continuous but not differentiable at b
D. g(x) is continuous and differentiable at either a or b but not both

**Answer:** A

<details><summary>Solution</summary>

Given that $$f:(a,b) \to [1,\infty )$$

and $$g(x) = \left\{ {\matrix{
   0 & , & {x  b}  \cr 

 } } \right.$$

Now, $$g({a^ - }) = 0 = g({a^ + }) = g(a)$$

[as $$g({a^ + }) = \mathop {\lim }\limits_{x \to {a^ + }} \int_a^x {f(t)dt = 0} $$ and $$g(a) = \int_a^a {f(t)dt = 0} $$]

$$g({b^ - }) = g({b^ + }) = g(b) = \int_a^b {f(t)dt} $$

$$\Rightarrow$$ g is continuous, $$\forall$$x$$\in$$R.

Now, $$g'(x) = \left\{ {\matrix{
   0 & , & {x  b}  \cr 

 } } \right.$$

g'(a^{$$-$$}) = 0 but g'(a^{+}) = f(a) $$\ge$$ 1

[$$\because$$ Range of f(x) is [1, $$\infty$$), $$\forall$$ x $$\in$$[a, b]]

$$\Rightarrow$$ g is non-differentiable at x = a

and g'(b^{+}) = 0

but g'(b^{$$-$$}) = f(b) $$\ge$$ 1

$$\Rightarrow$$ g is not differentiable at x = b.

</details>

---

### Q293. (JEE MAIN 2013 · easy)

$$\mathop {\lim }\limits_{x \to 0} {{\left( {1 - \cos 2x} \right)\left( {3 + \cos x} \right)} \over {x\tan 4x}}$$ is equal to

A. $$ - {1 \over 4}$$
B. $${1 \over 2}$$
C. 1
D. 2

**Answer:** D

<details><summary>Solution</summary>

Multiply and divide by $$x$$ in the given expression, we get

$$\mathop {\lim }\limits_{x \to 0} {{\left( {1 - \cos 2x} \right)} \over {{x_2}}}{{\left( {3 + \cos x} \right)} \over 1}.{x \over {\tan \,4x}}$$ 

$$ = \mathop {\lim }\limits_{x \to 0} {{2{{\sin }^2}x} \over {{x^2}}}.{{3 + \cos x} \over 1}.{x \over {\tan 4x}}$$

$$ = 2\mathop {\lim }\limits_{x \to 0} {{{{\sin }^2}x} \over {{x^2}}}.\mathop {\lim }\limits_{x \to 0} 3 + \cos x.\mathop {\lim }\limits_{x \to 0} {x \over {\tan 4x}}$$

$$ = 2.4{1 \over 4}\mathop {\lim }\limits_{x \to 0} {{4x} \over {\tan 4x}} = 2.4.{1 \over 4} = 2$$

</details>

---

### Q294. (JEE ADVANCED 2013 · hard)

$$a \in R$$ (the set of all real numbers), a $$\ne$$ $$-$$1, 

$$\mathop {\lim }\limits_{n \to \infty } {{({1^a} + {2^a} + ... + {n^a})} \over {{{(n + 1)}^{a - 1}}[(na + 1) + (na + 2) + ... + (na + n)]}} = {1 \over {60}}$$, Then a = ?

A. 5
B. 7
C. $${{ - 15} \over 2}$$
D. $${{ - 17} \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } {{({1^a} + {2^a} + ... + {n^a})} \over {{{(n + 1)}^{a - 1}}[(na + 1) + (na + 2) + ... + (na + n)]}}$$

$$ = \mathop {\lim }\limits_{n \to \infty } {{\sum\limits_{r = 1}^n {{r^a}} } \over {{{(n + 1)}^{a - 1}}\left\{ {{n^2}a + {{n(n + 1)} \over 2}} \right\}}}$$

$$ = \mathop {\lim }\limits_{n \to \infty } {{{1 \over n}\sum\limits_{r = 1}^n {{{\left( {{r \over n}} \right)}^a}} } \over {{{\left( {1 + {1 \over n}} \right)}^{a - 1}}\left\{ {a + {1 \over 2} + {1 \over {2n}}} \right\}}}$$

$$ = {{\int\limits_a^1 {{x^a}dx} } \over {a + {1 \over 2}}} = {1 \over {(a + 1)\left( {a + {1 \over 2}} \right)}} = {1 \over {60}}$$ given.

$$ \Rightarrow (2a + 1)(a + 1) = 120 \Rightarrow 2{a^2} + 3a - 119 = 0$$

$$ \Rightarrow 2{a^2} - 14a + 17a - 119 = 0$$

$$ \Rightarrow 2a(a - 7) + 17(a - 7) = 0 \Rightarrow (2a + 17)(a - 7) = 0$$.

$$\therefore$$ $$a = 7,\, - {{17} \over 2}$$

But $$a =  - {{17} \over 2}$$ has to be discarded because integral $$\int\limits_a^1 {{x^a}dx} $$ converges if a > $$-$$1

</details>

---

### Q295. (JEE MAIN 2012 · medium)

Consider the function, $$f\left( x \right) = \left| {x - 2} \right| + \left| {x - 5} \right|,x \in R$$

**Statement - 1 :** $$f'\left( 4 \right) = 0$$

**Statement - 2 :** $$f$$ is continuous in [2, 5], differentiable in (2, 5) and $$f$$(2) = $$f$$(5)

A. Statement - 1 is false, statement - 2 is true
B. Statement - 1 is true, statement - 2 is true; statement - 2 is a correct explanation for statement - 1
C. Statement - 1 is true, statement - 2 is true; statement - 2 is not a correct explanation for statement - 1
D. Statement - 1 is true, statement - 2 is false

**Answer:** C

<details><summary>Solution</summary>

$$f\left( x \right) = \left| {x - 2} \right| = \left\{ {\matrix{
   {x - 2\,\,\,,} & {x - 2 \ge 0}  \cr 
   {2 - x\,\,\,,} & {x - 2 \le 0}  \cr 

 } } \right.$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = \left\{ {\matrix{
   {x - 2\,\,\,,} & {x \ge 2}  \cr 
   {2 - x\,\,\,,} & {x \le 2}  \cr 

 } } \right.$$

Similarly, $$f\left( x \right) = \left| {x - 5} \right| = \left\{ {\matrix{
   {x - 5\,\,\,,} & {x \ge 5}  \cr 
   {5 - x\,\,\,,} & {x \le 5}  \cr 

 } } \right.$$

$$\therefore$$ $$f\left( x \right) = \left| {x - 2} \right| + \left| {x - 5} \right|$$

$$ = \left\{ {x - 2 + 5 - x = 3,2 \le x \le 5} \right\}$$

Thus $$\,\,\,\,\,\,\,\,\,f\left( x \right) = 3,2 \le x \le 5$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,f'\left( x \right) = 0,2 < x < 5$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,f'\left( 4 \right) = 0$$

$$\therefore$$ Statement $$1$$ is true.

![](https://imagex.cdn.examgoal.net/sEvPtD4g5MC9F35VC/OgPbMZVjDrvta0cPejHWslhHvh0dH/BNBytYID4s4ohfJykHrLQH/image.png)

As $$f\left( 2 \right) = 0 + \left| {2 - 5} \right| = 3$$ 

and $$f\left( 5 \right) = \left| {5 - 2} \right| + 0 = 3$$

$$\therefore$$ Statement - $$2$$ is also true but not a correct explanation for statement $$1.$$

</details>

---

### Q296. (JEE MAIN 2012 · medium)

If $$f:R \to R$$ is a function defined by

$$f\left( x \right) = \left[ x \right]\cos \left( {{{2x - 1} \over 2}} \right)\pi $$,

where [x] denotes the greatest integer function, then $$f$$ is

A. continuous for every real $$x$$
B. discontinuous only at $$x=0$$
C. discontinuous only at non-zero integral values of $$x$$
D. continuous only at $$x=0$$

**Answer:** A

<details><summary>Solution</summary>

Let $$f\left( x \right) = \left[ x \right]\cos \left( {{{2x - 1} \over 2}} \right)$$

Doubtful points are $$x = n,n \in I$$

$$L.H.L$$ $$ = \mathop {\lim }\limits_{x \to {n^ - }} \left[ x \right]\cos \left( {{{2x - 1} \over 2}} \right)\pi $$

$$ = \left( {n - 1} \right)\cos \left( {{{2n - 1} \over 2}} \right)\pi  = 0$$

( As $$\left[ x \right]$$ is the greatest integer function )

$$R.H.L. = \mathop {\lim }\limits_{x \to {n^ + }} \,\left[ x \right]\cos \left( {{{2x - 1} \over 2}} \right)\pi  = n\cos \left( {{{2n - 1} \over 2}} \right)\pi  = 0$$

Now, value of the function at $$x = n$$ is $$f(n)=0$$

Since, $$L.H.L.$$ $$ = R.H.L. = f\left( n \right)$$

$$\therefore$$ $$f\left( x \right) = \left[ x \right]\cos \left( {{{2x - 1} \over 2}} \right)$$ is continuous for every real $$x.$$

</details>

---

### Q297. (JEE ADVANCED 2012 · medium)

For every integer n, let a_{n} and b_{n} be real numbers. Let function f : R $$\to$$ R be given by

$$f(x) = \left\{ {\matrix{
   {{a_n} + \sin \pi x,} & {for\,x \in [2n,2n + 1]}  \cr 
   {{b_n} + \cos \pi x,} & {for\,x \in (2n - 1,2n)}  \cr 

 } } \right.$$, for all integers n. If f is continuous, then which of the following hold(s) for all n ?

A. a_{n $$-$$ 1} $$-$$ b_{n $$-$$ 1} = 0
B. a_{n} $$-$$ b_{n} = 1
C. a_{n} $$-$$ b_{n $$+$$ 1} = 1
D. a_{n $$-$$ 1} $$-$$ b_{n} = $$-$$1

**Answer:** B

<details><summary>Solution</summary>

We have at the points x = 2n

f(2n) = a_{n} + sin2n$$\pi$$ = a_{n}

Also for the L.H.L., we have

L.H.L. = $$\mathop {\lim }\limits_{h \to 0} ({b_n} + \cos \pi (2n - h)) = {b_{n + 1}}$$

R.H.L. = $$\mathop {\lim }\limits_{h \to 0} ({a_n} + \sin \pi (2n + h)) = {a_n}$$

For continuity $${b_{n + 1}} = {a_n}$$

Again at $$x = 2n + 1$$

L.H.L. = $$\mathop {\lim }\limits_{h \to 0} ({a_n} + \sin (\pi (2n + 1 - h))) = {a_n}$$

R.H.L.  = $$\mathop {\lim }\limits_{h \to 0} ({b_{n + 1}} + \cos (\pi (2n + 1) - h)) = {b_{n + 1}} - 1$$

Also, $$f(2n + 1) = {a_n}$$

For continuity we require $${b_n} + 1 = {a_n}$$ $$\therefore$$ $${a_n} - {b_n} = 1$$

Also, $${a_n} = {b_{n + 1}} - 1$$ 

$$\therefore$$ $${a_{n - 1}} - {b_n} =  - 1$$

</details>

---

### Q298. (JEE ADVANCED 2012 · medium)

If $$\mathop {\lim }\limits_{x \to \infty } \left( {{{{x^2} + x + 1} \over {x + 1}} - ax - b} \right) = 4$$, then

A. a = 1, b = 4
B. a = 1, b = $$-$$4
C. a = 2, b = $$-$$3
D. a = 2, b = 3

**Answer:** B

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to \infty } \left( {{{{x^2} + x + 1} \over {x + 1}} - ax - b} \right) = 4$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to \infty } {{{x^2} + x + 1 - a{x^2} - ax - bx - b} \over {x + 1}} = 4$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to \infty } {{{x^2}(1 - a) + x(1 - a - b) + (1 - b)} \over {x + 1}} = 4$$

Here, we make degree of N^{r} = degree of D^{r}

$$\therefore$$ $$1 - a = 0$$

and $$\mathop {\lim }\limits_{x \to \infty } {{x(1 - a - b) + (1 - b)} \over {x + 1}} = 4$$

$$ \Rightarrow 1 - a - b = 4$$

$$ \Rightarrow b =  - 4$$

</details>

---

### Q299. (JEE ADVANCED 2012 · medium)

Let $$f(x) = \left\{ {\matrix{
   {{x^2}\left| {\cos {\pi  \over x}} \right|,} & {x \ne 0}  \cr 
   {0,} & {x = 0}  \cr 

 } } \right.$$

x$$\in$$R, then f is

A. differentiable both at x = 0 and at x = 2.
B. differentiable at x = 0 but not differentiable at x = 2.
C. not differentiable at x = 0 but differentiable at x = 2.
D. differentiable neither at x = 0 nor at x = 2.

**Answer:** B

<details><summary>Solution</summary>

To check differentiable at x = 0

$$R\{ f'(0)\}  = \mathop {\lim }\limits_{h \to 0} {{f(0 + h) - f(0)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{h^2}\left| {\cos {\pi  \over h}} \right| - 0} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} h.\,\left| {\cos {\pi  \over h}} \right| = 0$$

$$L\{ f'(0)\}  = \mathop {\lim }\limits_{h \to 0} {{f(0 - h) - f(0)} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{h^2}\left| {\cos \left( { - {\pi  \over h}} \right)} \right| - 0} \over { - h}}$$
$$ = 0$$

So, f(x) is differentiable at x = 0

To check differentiability at x = 2

$$R\{ f'(2)\}  = \mathop {\lim }\limits_{h \to 0} {{f(2 + h) - f(2)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{{(2 + h)}^2}\left| {\cos \left( {{\pi  \over {2 + h}}} \right)} \right| - 0} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{{(2 + h)}^2}.\cos \left( {{\pi  \over {2 + h}}} \right)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{{(2 + h)}^2}.\sin \left( {{\pi  \over 2} - {\pi  \over {2 + h}}} \right)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{{(2 + h)}^2}.\sin \left( {{{\pi h} \over {2(2 + h)}}} \right)} \over {h.{\pi  \over {2(2 + h)}}.{\pi  \over {2(2 + h)}}}}$$

$$ \Rightarrow R\left( {f'(2)} \right) = \pi $$

$$L\left( {f'(2)} \right) = \mathop {\lim }\limits_{h \to 0} {{f(2 - h) - f(2)} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{{(2 - h)}^2}.\left| {\cos {\pi  \over {2 - h}}} \right| - {2^2}.\left| {\cos {\pi  \over 2}} \right|} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{{(2 - h)}^2} - \left( { - \cos {\pi  \over {2 - h}}} \right) - 0} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{ - {{(2 - h)}^2}.\sin \left( {{\pi  \over 2} - {\pi  \over {2 - h}}} \right)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{{{(2 - h)}^2}.\sin \left( { - {{\pi h} \over {2(2 - h)}}} \right)} \over {h \times {{ - \pi } \over {2(2 - h)}} \times {{ - \pi } \over {2(2 - h)}}}}$$
$$ \Rightarrow L(f'(2)) =  - \pi $$

Thus, f(x) is differentiable at x = 0 but not at x = 2.

</details>

---

### Q300. (JEE MAIN 2011 · medium)

$$\mathop {\lim }\limits_{x \to 2} \left( {{{\sqrt {1 - \cos \left\{ {2(x - 2)} \right\}} } \over {x - 2}}} \right)$$

A. Equals $$\sqrt 2 $$
B. Equals $$-\sqrt 2 $$
C. Equals $${1 \over {\sqrt 2 }}$$
D. does not exist

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 2} {{\sqrt {1 - \cos \left\{ {2\left( {x - 2} \right)} \right\}} } \over {x - 2}}$$

$$ = \mathop {\lim }\limits_{x \to 2} {{\sqrt 2 \left| {\sin \left( {x - 2} \right)} \right|} \over {x - 2}}$$

$$L.H.L. = \mathop {\lim }\limits_{x \to {2^ - }} {{\sqrt 2 \sin \left( {x - 2} \right)} \over {\left( {x - 2} \right)}} =  - \sqrt 2 $$

$$R.H.L. = \mathop {\lim }\limits_{x \to {2^ + }} {{\sqrt 2 \sin \left( {x - 2} \right)} \over {\left( {x - 2} \right)}} = \sqrt 2 $$

Thus $$L.H.L. \ne R.H.L.$$

Hence, $$\mathop {\lim }\limits_{x \to 2} {{\sqrt {1 - \cos \left\{ {2\left( {x - 2} \right)} \right\}} } \over {x - 2}}\,\,$$ does not exist.

</details>

---

### Q301. (JEE MAIN 2011 · medium)

The value of $$p$$ and $$q$$ for which the function

$$f\left( x \right) = \left\{ {\matrix{
   {{{\sin (p + 1)x + \sin x} \over x}} & {,x < 0}  \cr 
   q & {,x = 0}  \cr 
   {{{\sqrt {x + {x^2}}  - \sqrt x } \over {{x^{3/2}}}}} & {,x > 0}  \cr 

 } } \right.$$

is continuous for all $$x$$ in R, are

A. $$p =$$ $${5 \over 2}$$, $$q = $$ $${1 \over 2}$$
B. $$p =$$ $$-{3 \over 2}$$, $$q = $$ $${1 \over 2}$$
C. $$p =$$ $${1 \over 2}$$, $$q = $$ $${3 \over 2}$$
D. $$p =$$ $${1 \over 2}$$, $$q = $$ $$-{3 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

$$L.H.L. = \mathop {\lim }\limits_{x \to 0} f\left( x \right) = \mathop {\lim }\limits_{h \to 0} {{\sin \left\{ {\left( {p + 1} \right)\left( { - h} \right)} \right\} - \sin \left( { - h} \right)} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{ - \sin \left( {p + 1} \right)h} \over { - h}} + {{\sin \left( { - h} \right)} \over { - h}} = p + 1 + 1 = p + 2$$ 

$$R.H.L.$$ $$ = \mathop {\lim }\limits_{x \to {\sigma ^ + }} f\left( x \right) = \mathop {\lim }\limits_{h \to 0} {{\sqrt {1 + h}  - 1} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {1 \over {\left( {\sqrt {1 + h}  + 1} \right)}} = {1 \over 2}$$

and $$f\left( 0 \right) = q \Rightarrow p =  - {3 \over 2},q = {1 \over 2}$$

</details>

---

### Q302. (JEE ADVANCED 2011 · medium)

If $$f(x) = \left\{ {\matrix{
   { - x - {\pi  \over 2},} & {x \le  - {\pi  \over 2}}  \cr 
   { - \cos x} & { - {\pi  \over 2}  1}  \cr 

 } } \right.$$, then

A. f(x) is continuous at x = $$-$$ $$\pi$$/2.
B. f(x) is not differentiable at x = 0.
C. f(x) is differentiable at x = 1.
D. f(x) is differentiable at x = $$-$$3/2.

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {{{\pi ^ - }} \over 2}} f(x) = 0 = f( - \pi /2)$$

$$\mathop {\lim }\limits_{x \to {{{\pi ^ + }} \over 2}} f(x) = \cos \left( { - {\pi  \over 2}} \right) = 0$$

$$f'(x) = \left\{ {\matrix{
   { - 1,} & {x \le  - \pi /2}  \cr 
   {\sin x,} & { - \pi /2  1}  \cr 

 } } \right.$$

Clearly, f(x) is not differentiable at x = 0 as f'(0^{$$-$$}) = 0 and f'(0^{+}) = 1.

f(x) is differentiable at x = 1 as $$f'({1^{ - 1}}) = f'({1^ + }) = 1$$.

</details>

---

### Q303. (JEE ADVANCED 2011 · medium)

Let f : R $$\to$$ R be a function such that $$f(x + y) = f(x) + f(y),\,\forall x,y \in R$$. If f(x) is differentiable at x = 0, then

A. f(x) is differentiable only in a finite interval containing zero.
B. f(x) is continuous $$\forall x \in R$$.
C. f'(x) is constant $$\forall x \in R$$.
D. f(x) is differentiable except at finitely many points.

**Answer:** B

<details><summary>Solution</summary>

Set x = 0 in the functional equation to obtain

$$f(0) = f(0) + f(0)$$ $$\therefore$$ $$f(0) = 0$$

$$f'(x) = \mathop {\lim }\limits_{h \to 0} {{f(x + h) - f(x)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{f(x + h) - f(x + 0)} \over h} = \mathop {\lim }\limits_{h \to 0} {{f(x) + f(h) - f(x) - f(0)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{f(h) - f(0)} \over h} = f'(0)$$

Thus, $$f'(x) = \lambda $$ (say). Also $$f(x) = \lambda x + \mu $$

As $$f(x) = 0$$ we have $$\mu  = 0$$ $$\therefore$$ $$f(x) = \lambda x$$.

</details>

---

### Q304. (JEE ADVANCED 2011 · medium)

If $$\mathop {\lim }\limits_{x \to 0} {[1 + x\ln (1 + {b^2})]^{1/x}} = 2b{\sin ^2}\theta $$, $$b > 0$$ and $$\theta  \in ( - \pi ,\pi ]$$, then the value of $$\theta$$ is

A. $$ \pm {\pi  \over 4}$$
B. $$ \pm {\pi  \over 3}$$
C. $$ \pm {\pi  \over 6}$$
D. $$ \pm {\pi  \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

Here, $$\mathop {\lim }\limits_{x \to 0} {\{ 1 + x\log (1 + {b^2})\} ^{1/x}}$$ [1^{$$\infty$$} from]

$$ \Rightarrow {e^{\mathop {\lim }\limits_{x \to 0} \{ x\log (1 + {b^2})\} \,.\,{1 \over x}}}$$

$$ \Rightarrow {e^{\log (1 + {b^2})}} = {(1 + b)^2}$$ ..... (i)

Given,

$$\mathop {\lim }\limits_{x \to 0} {\{ 1 + x\log (1 + {b^2})\} ^{1/x}} = 2b{\sin ^2}\theta $$

$$ \Rightarrow (1 + {b^2}) = 2b{\sin ^2}\theta $$

$$\therefore$$ $${\sin ^2}\theta  = {{1 + {b^2}} \over {2{b^2}}}$$ ..... (ii)

By $$AM \ge GM$$

$${{b + {1 \over b}} \over 2} \ge {\left( {b\,.\,{1 \over b}} \right)^{1/2}} \Rightarrow {{{b^2} + 1} \over {2b}} \ge 1$$ ...... (iii)

From Eqs. (ii) and (iii), we get $${\sin ^2}\theta  = 1$$

$$ \Rightarrow \theta  =  \pm {\pi  \over 2}$$ as $$\theta  \in ( - \pi ,\pi ]$$

</details>

---

### Q305. (JEE MAIN 2010 · medium)

Let $$f:R \to R$$ be a positive increasing function with

$$\mathop {\lim }\limits_{x \to \infty } {{f(3x)} \over {f(x)}} = 1$$. Then $$\mathop {\lim }\limits_{x \to \infty } {{f(2x)} \over {f(x)}} = $$

A. $${2 \over 3}$$
B. $${3 \over 2}$$
C. 3
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$f(x)$$ is a positive increasing function. 

$$\therefore$$ $$0 < f\left( x \right) < f\left( {2x} \right) < f\left( {3x} \right)$$

$$ \Rightarrow 0 < 1 < {{f\left( {2x} \right)} \over {f\left( x \right)}} < {{f\left( {3x} \right)} \over {f\left( x \right)}}$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to \infty } 1 \le \mathop {\lim }\limits_{x \to \infty } {{f\left( {2x} \right)} \over {f\left( x \right)}} \le \mathop {\lim }\limits_{x \to \infty } {{f\left( {3x} \right)} \over {f\left( x \right)}}$$

By Sandwich Theorem.

$$ \Rightarrow \mathop {\lim }\limits_{x \to \infty } {{f\left( {2x} \right)} \over {f\left( x \right)}} = 1$$

</details>

---

### Q306. (JEE MAIN 2009 · medium)

Let $$f\left( x \right) = x\left| x \right|$$ and $$g\left( x \right) = \sin x.$$

**Statement-1:** gof is differentiable at $$x=0$$ and its derivative is continuous at that point. 

**Statement-2:** gof is twice differentiable at $$x=0$$.

A. Statement-1 is true, Statement-2 is true; Statement-2 is not a correct explanation for Statement-1.
B. Statement-1 is true, Statement-2 is false
C. Statement-1 is false, Statement-2 is true
D. Statement-1 is true, Statement-2 is true Statement-2 is a correct explanation for Statement-1

**Answer:** B

<details><summary>Solution</summary>

Given that $$f\left( x \right) = x\left| x \right|\,\,$$ and $$\,\,g\left( x \right) = \sin x$$

So that go 

$$f\left( x \right) = g\left( {f\left( x \right)} \right)$$

$$ = g\left( {x\left| x \right|} \right) = \sin x\left| x \right|$$

$$ = \left\{ {\matrix{
   {\sin \left( { - {x^2}} \right),} & {if\,\,\,x < 0}  \cr 
   {\sin \left( {{x^2}} \right),} & {if\,\,\,x \ge 0}  \cr 

 } } \right.$$

$$ = \left\{ {\matrix{
   { - \sin \,{x^2},} & {if\,\,\,x < 0}  \cr 
   {\sin \,\,{x^2},} & {if\,\,\,x \ge 0}  \cr 

 } } \right.$$

$$\therefore$$ $$\left( {go\,f} \right)'\,\,\left( x \right) = \left\{ {\matrix{
   { - 2x\,\,\cos \,{x^2},\,\,\,\,if\,\,\,\,x < 0}  \cr 
   {2x\,\cos \,{x^2},\,\,\,if\,\,\,\,x \ge 0}  \cr 

 } } \right.$$

Here we observe

$$L\left( {gof} \right)'\left( 0 \right) = 0 = R\left( {gof} \right)'\left( 0 \right)$$

$$ \Rightarrow $$ go $$f$$ is differentiable at $$x=0$$

and $$\left( {go\,f} \right)'$$ is continuous at $$x=0$$ 

Now $$\left( {go\,f} \right)''\left( x \right) = \left\{ {\matrix{
   { - 2\cos {x^2} + 4{x^2}\sin {x^2},x < 0}  \cr 
   {2\cos {x^2} - 4{x^2}\sin {x^2},x \ge 0}  \cr 

 } } \right.$$ 

Here $$L\left( {gof} \right)''\left( 0 \right) =  - 2$$ and $$R\left( {go\,f} \right)''\left( 0 \right) = 2$$

As $$L{\left( {go\,f} \right)^{''}}\left( 0 \right) \ne R\left( {go\,f} \right)''\,\,\left( 0 \right)$$

$$ \Rightarrow go\,f\left( x \right)$$ is not twice differentiable at $$x=0.$$ 

$$\therefore$$ Statement - $$1$$ is true but statement $$-2$$ is false.

</details>

---

### Q307. (JEE ADVANCED 2009 · medium)

Let $$L = \mathop {\lim }\limits_{x \to 0} {{a - \sqrt {{a^2} - {x^2}}  - {{{x^2}} \over 4}} \over {{x^4}}},a > 0$$. If L is finite, then

A. $$a = 2$$
B. $$a = 1$$
C. $$L = {1 \over {64}}$$
D. $$L = {1 \over {32}}$$

**Answer:** A

<details><summary>Solution</summary>

The given limit is

$$L = \mathop {\lim }\limits_{x \to 0} {{a - \sqrt {{a^2} - {x^2}}  - {{{x^2}} \over 4}} \over {{x^4}}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {1 \over {{x^2}(a + \sqrt {{a^2} - {x^2}} )}} - {1 \over {4{x^2}}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{(4 - a) - \sqrt {{a^2} - {x^2}} } \over {4{x^2}(a + \sqrt {{a^2} - {x^2}} )}}$$

The numerator $$\to$$ 0 if $$a = 2$$; therefore, $$L = {1 \over {64}}$$.

</details>

---

### Q308. (JEE MAIN 2008 · medium)

Let $$f\left( x \right) = \left\{ {\matrix{
   {\left( {x - 1} \right)\sin {1 \over {x - 1}}} & {if\,x \ne 1}  \cr 
   0 & {if\,x = 1}  \cr 

 } } \right.$$

Then which one of the following is true?

A. $$f$$ is neither differentiable at x = 0 nor at x = 1
B. $$f$$ is differentiable at x = 0 and at x = 1
C. $$f$$ is differentiable at x = 0 but not at x = 1
D. $$f$$ is differentiable at x = 1 but not at x = 0

**Answer:** C

<details><summary>Solution</summary>

We have $$f\left( x \right) = \left\{ {\matrix{
   {\left( {x - 1} \right)\sin \left( {{1 \over {x - 1}}} \right),} & {if\,\,x \ne 1}  \cr 
   {0\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,} & {if\,\,x = 1}  \cr 

 } } \right.$$

$$Rf'\left( 1 \right) = \mathop {\lim }\limits_{h \to 0} {{f\left( {1 + h} \right) - f\left( 1 \right)} \over h}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{h\,\sin {1 \over h} - 0} \over h} = \mathop {\lim }\limits_{h \to 0} \,\,\sin {1 \over h} = a$$ finite number

Let this finite number be $$l$$

$$L$$ $$f'(1)$$ $$ = \mathop {\lim }\limits_{h \to 0} {{f\left( {1 - h} \right) - f\left( 1 \right)} \over { - h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} {{ - h\,\sin \left( {{1 \over { - h}}} \right)} \over { - h}} = \mathop {\lim }\limits_{h \to 0} \,\,\sin \left( {{1 \over { - h}}} \right)$$

$$ =  - \mathop {\lim }\limits_{h \to 0} \sin \left( {{1 \over h}} \right) =  - (\,$$ a finite number $$\,)$$ $$=-l$$

Thus $$Rf'\left( 1 \right) \ne Lf'\left( 1 \right)$$

$$\therefore$$  $$f$$ is not differentiable at $$x=1$$

Also, $$f'\left( 0 \right) = \sin {1 \over {\left( {x - 1} \right)}} - {{x - 1} \over {{{\left( {x - 1} \right)}^2}}}\cos {\left. {\left( {{1 \over {x - 1}}} \right)} \right]_{x = 0}}$$

$$ =  - \sin 1 + \cos \,1$$

$$\therefore$$  $$f$$ is differentiable at $$x=0$$

</details>

---

### Q309. (JEE ADVANCED 2008 · medium)

Let $$f(x)$$ be a non-constant twice differentiable function defined on $$\left( { - \infty ,\infty } \right)$$ 

such that $$f\left( x \right) = f\left( {1 - x} \right)$$ and $$f'\left( {{1 \over 4}} \right) = 0.$$ Then,

A. $$f''\left( x \right)$$ vanishes at least twice on $$\left[ {0,1} \right]$$
B. $$f'\left( {{1 \over 2}} \right) = 0$$
C. $$\int\limits_{ - 1/2}^{1/2} {f\left( {x + {1 \over 2}} \right)\sin x\,dx}  = 0$$
D. $$\int\limits_0^{1/2} {f\left( t \right){e^{\sin \,\pi t}}dt = } \int\limits_{1/2}^1 {f\left( {1 - t} \right){e^{\sin \,\pi t}}dt} $$

**Answer:** A

<details><summary>Solution</summary>

$$f(x)$$ is a non constant twice differential function such that 

$$f(x) = f(1 - x) \Rightarrow f'(x) =  - f'(1 - x)$$ .... (i)

For $$x = {1 \over 2}$$

We get $$f'\left( {{1 \over 2}} \right) =  - f'\left( {1 - {1 \over 2}} \right)$$

$$ = f'\left( {{1 \over 2}} \right) + f'\left( {{1 \over 2}} \right) = 0 \Rightarrow f'\left( {{1 \over 2}} \right) = 0$$

For $$x = {1 \over 4}$$, we get $$f'\left( {{1 \over 4}} \right) =  - f'\left( {{3 \over 4}} \right)$$

But given that $$f'\left( {{1 \over 4}} \right) = 0:f'\left( {{1 \over 4}} \right) = f'\left( {{3 \over 4}} \right) = 0$$

Hence $$f'(x)$$ satisfies all conditions of roller's theorem for $$x \in \left[ {{1 \over 4},{1 \over 2}} \right]$$ and $$\left[ {{1 \over 2},{3 \over 4}} \right]$$, so there exist at least one point $${C_1} \in \left( {{1 \over 4},{1 \over 2}} \right)$$ and at least one point $${C_2} \in \left( {{1 \over 2},{3 \over 4}} \right)$$ such that

$$f''(G) = 0$$ and $$f''{(C)_2} = 0$$

$$\therefore$$ $$f''(x)$$ vanishes at least twice on [0, 1]

Also using $$f(x) = f(1 - x)$$

$$f\left( {x + {1 \over 2}} \right) = f\left( {1 - x - {1 \over 2}} \right) = f\left( { - x + {1 \over 2}} \right)$$

$$f'\left( {x + {1 \over 2}} \right)$$ is an odd function

$$ \Rightarrow \sin x\,f\left( {x + {1 \over x}} \right)$$ is an even function

$$\int\limits_{{{ - 1} \over 2}}^{{1 \over 2}} {f\left( {x + {1 \over x}} \right)\sin x\,dx = 0} $$

</details>

---

### Q310. (JEE ADVANCED 2008 · medium)

Let the function $$g:\left( { - \infty ,\infty } \right) \to \left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$ be given by

$$g\left( u \right) = 2{\tan ^{ - 1}}\left( {{e^u}} \right) - {\pi  \over 2}.$$ Then, $$g$$ is

A. even and is strictly increasing in $$\left( {0,\infty } \right)$$
B. odd and is strictly decreasing in $$\left( { - \infty ,\infty } \right)$$
C. odd and is strictly increasing in $$\left( { - \infty ,\infty } \right)$$
D. neither even nor odd, but is strictly increasing in $$\left( { - \infty ,\infty } \right)$$

**Answer:** C

<details><summary>Solution</summary>

Given that,

$$g(u) = 2{\tan ^{ - 1}}({e^u}) - {\pi  \over 2}$$ for $$u \in ( - \infty ,\infty )$$

$$g( - u) = 2{\tan ^{ - 1}}{e^{ - u}} - {\pi  \over 2} = 2{\cot ^{ - 1}}({e^u}) - {\pi  \over 2}$$

$$ = 2\left( {{\pi  \over 2} - {{\tan }^{ - 1}}({e^u}) - {\pi  \over 2}} \right)$$

$$ =  - 2{\tan ^{ - 1}}({e^u}) + {\pi  \over 2}$$

$$ =  - g(u)$$

$$\therefore$$ $$g(u) =  - g(u)$$

$$ \Rightarrow g(u)$$ is an odd function

We have, $$g(u) = 2{\tan ^{ - 1}}({e^u}) - {\pi  \over 2}$$

$$g'(u) = {{2{e^u}} \over {1 + 2{e^{2u}}}}$$

$$g'(u) > 0,\forall u \in R$$ [$$\because$$ $${e^u} > 0$$]
So, $$g'(u)$$ is increasing function.

</details>

---

### Q311. (JEE ADVANCED 2008 · medium)

Which of the following is true?

A. $$f(x)$$ is decreasing on $$(-1,1)$$ and has a local minimum at $$x=1$$
B. $$f(x)$$ is increasing on $$(-1,1)$$ and has a local minimum at $$x=1$$
C. $$f(x)$$ is increasing on $$(-1,1)$$ but has neither a local maximum nor a local minimum at $$x=1$$
D. $$f(x)$$ is decreasing on $$(-1,1)$$ but has neither a local maximum nor a local minimum at $$x=1$$

**Answer:** A

<details><summary>Solution</summary>

As when $$x \in ( - 1,1),f'(x) So, f(x) is decreasing on ($$-1,1$$) at x = 1

$$f''(1) = {{4a} \over {{{(a + 2)}^2}}} > 0$$

So, local minima at x = 1

</details>

---

### Q312. (JEE ADVANCED 2008 · medium)

Let $$g(x) = {{{{(x - 1)}^n}} \over {\log {{\cos }^m}(x - 1)}};0  0$$, and let $$p$$ be the left hand derivative of $$|x - 1|$$ at $$x = 1$$. If $$\mathop {\lim }\limits_{x \to {1^ + }} g(x) = p$$, then

A. $$n = 1,m = 1$$
B. $$n = 1,m =  - 1$$
C. $$n = 2,m = 2$$
D. $$n > 2,m = n$$

**Answer:** C

<details><summary>Solution</summary>

Given, $$g(x) = {{{{(x - 1)}^n}} \over {\log {{\cos }^m}(x - 1)}},0  0,m,n$$ are integer.

Left hand derivative (L.H.D.) of $$|x - 1|$$ at $$x = 1$$ is P.

As $$|x - 1| = \left\{ {\matrix{
   {x - 1,} & {x \ge 1}  \cr 
   { - (1 - x),} & {x $$\therefore$$ L.H.D. at $$x = 1$$ will be $$-1$$.

[$$\therefore$$ L.H.D. at $$x = 1$$ is $$\mathop {\lim }\limits_{h \to 0} {{f(1 - h) - f(1)} \over { - h}}$$]

$$p =  - 1$$

Also, $$\mathop {\lim }\limits_{x \to {1^ + }} g(x) = p =  - 1$$

$$ \Rightarrow \mathop {\lim }\limits_{h \to 0} {{{{(1 + h - 1)}^n}} \over {\log {{\cos }^m}(1 + h - 1)}} =  - 1$$

$$ \Rightarrow \mathop {\lim }\limits_{h \to 0} {{{h^n}} \over {\log {{\cos }^m}h}} =  - 1$$

$$ \Rightarrow \mathop {\lim }\limits_{h \to 0} {{{h^n}} \over {m\log \cos \,h}} =  - 1$$

$$ \Rightarrow \mathop {\lim }\limits_{h \to 0} {{n\,.\,{h^{n - 1}}} \over {m\log \cos \,h}} =  - 1$$ [using L. Hospital rule]

$$ \Rightarrow \mathop {\lim }\limits_{h \to 0} \left( {{{ - n} \over m}} \right)\,.\,{{{h^{n - 2}}} \over {\left( {{{\tan \,h} \over h}} \right)}} =  - 1$$

$$ \Rightarrow \left( {{n \over m}} \right)\mathop {\lim }\limits_{h \to 0} {{{h^{n - 2}}} \over {\left( {{{\tan \,h} \over h}} \right)}} = 1$$

$$n - 2 = 0$$ and $${n \over m} = 1 \Rightarrow m = n = 2$$

or

$$[f(x) = |x - 1| =  - x + 1,x So, L.H.D. at $$x =  - 1$$ is $$-1$$

$$\therefore$$ $$P =  - 1$$

Now, $$\mathop {\lim }\limits_{x \to {1^ + }} {{{{(x - 1)}^n}} \over {\log {{\cos }^m}(x - 1)}} = p$$ .... (i)

Let $$x - 1 = t$$ in L.H.S. of eq. (i)

$$\mathop {\lim }\limits_{t \to } {{{t^n}} \over {m\log \cos \,t}},\left( {{0 \over 0}\,\mathrm{form}} \right)$$ [using L' Hospital rule]

We get, $$\mathop {\lim }\limits_{t \to 0} {{n{t^{n - 1}}} \over {m\tan \,t}} = {{ - n} \over m}\mathop {\lim }\limits_{t \to 0} {{{t^{n - 1}}} \over {\tan \,t}}\left( {{0 \over 0}\,\mathrm{form}} \right)$$

Again using L' Hospital rule,

$${{ - n} \over m}\mathop {\lim }\limits_{t \to 0} {{(n - 1){t^{n - 2}}} \over {{{\sec }^2}t}} = P$$

$$ \Rightarrow {{ + n} \over m}\mathop {\lim }\limits_{t \to 0} {{(n - 1){t^{n - 2}}} \over {{{\sec }^2}t}} =  - 1$$

For non-zero answer

$$n - 2 = 0 \Rightarrow n = 2$$ Also $$m = n = 2$$.

</details>

---

### Q313. (JEE MAIN 2007 · medium)

Let $$f:R \to R$$ be a function defined by

$$f(x) = \min \left\{ {x + 1,\left| x \right| + 1} \right\}$$, then which of the following is true?

A. $$f(x)$$ is differentiale everywhere
B. $$f(x)$$ is not differentiable at x = 0
C. $$f(x) > 1$$ for all $$x \in R$$
D. $$f(x)$$ is not differentiable at x = 1

**Answer:** A

<details><summary>Solution</summary>

$$f\left( x \right) = \min \left\{ {x + 1,\left| x \right| + 1} \right\}$$

$$ \Rightarrow f\left( x \right) = x + 1\,\forall \,x \in R$$

![](https://imagex.cdn.examgoal.net/Qpm6lAJZzjErTv81o/TVrCMqLGc2wPQM0cQ0WnJuibjm41Z/Pledvr8S4l1VzhQUpyY7gJ/image.png)

Hence, $$f(x)$$ is differentiable everywhere for all $$x \in R.$$

</details>

---

### Q314. (JEE MAIN 2007 · medium)

The function $$f:R/\left\{ 0 \right\} \to R$$ given by

$$f\left( x \right) = {1 \over x} - {2 \over {{e^{2x}} - 1}}$$

can be made continuous at $$x$$ = 0 by defining $$f$$(0) as

A. 0
B. 1
C. 2
D. $$-1$$

**Answer:** B

<details><summary>Solution</summary>

Given, $$f\left( x \right) = {1 \over x} - {2 \over {{e^{2x}} - 1}}$$

$$ \Rightarrow f\left( 0 \right) = \mathop {\lim }\limits_{x \to 0} {1 \over x} - {2 \over {{e^{2x}} - 1}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{\left( {{e^{2x}} - 1} \right) - 2x} \over {x\left( {{e^{2x}} - 1} \right)}}$$ $$\left[ \, \right.$$ $${0 \over 0}$$ form $$\left. \, \right]$$

$$\therefore$$ using, $$L$$'Hospital rule

$$f\left( 0 \right) = \mathop {\lim }\limits_{x \to 0} {{4{e^{2x}}} \over {2\left( {x{e^{2x}}2 + {e^{2x}}.1} \right) + {e^{2x}}.2}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{4{e^{2x}}} \over {4x{e^{2x}} + 2{e^{2x}} + 2{e^{2x}}}}\,\,$$ $$\left[ {\,\,} \right.$$ $${0 \over 0}$$ form $$\left. {\,\,} \right]$$

$$ = \mathop {\lim }\limits_{x \to 0} {{4{e^{2x}}} \over {4\left( {x{e^{2x}} + {e^{2x}}} \right)}} = {{4.{e^0}} \over {4\left( {0 + {e^0}} \right)}} = 1$$

</details>

---

### Q315. (JEE ADVANCED 2007 · )

Let $$f(x)=2+\cos x$$ for all real $$x$$.

**STATEMENT - 1 :** For each real $$t$$, there exists a point $$c$$ in $$[t, t+\pi]$$ such that $$f^{\prime}(C)=0$$.

**STATEMENT - 2 :** $$f(t)=f(t+2 \pi)$$ for each real $$t$$.

A. Statement-1 is True, Statement-2 is True; Statement-2 is a correct explanation for Statement-1
B. Statement-1 is True, Statement-2 is True; Statement-2 is NOT a correct explanation for Statement-1
C. Statement-1 is True, Statement-2 is False
D. Statement-1 is False, Statement-2 is True

**Answer:** B

<details><summary>Solution</summary>

$$f(x)=2+\cos x$$ is differentiable everywhere and $$f'(x)=-\sin x$$

$$\therefore f'(c)=0 \Rightarrow c=0, \pm \pi, \pm 2 \pi, \pm 3 \pi \ldots \ldots$$.

$$\therefore$$ for each real $$t,[t, t+\pi]$$ contains a value from $$(0, \pm \pi, \pm 2 \pi, \pm 3 \pi \ldots)$$

$$\therefore$$ Statement 1 is true.

$$f(t+2 \pi)=2+\cos (t+2 \pi)=2+\cos t=f(t)$$

So, statement 2 is true.

Therefore, $$f(x)$$ is a periodic function of period $$2 \pi$$.

</details>

---

### Q316. (JEE ADVANCED 2007 · )

The line $$y=x$$ meets $$y=k e^{\mathrm{x}}$$ for $$k \leq 0$$ at

A. no point
B. one point
C. two points
D. more than two points

**Answer:** B

<details><summary>Solution</summary>

$$f'(x)=k e^{x}-1 $$\therefore f(x)$$ is decreasing for all $$x$$.

Now, $$\lim_\limits{x \rightarrow+\infty} f(x)=\lim_\limits{x \rightarrow+\infty} k e^{x}-x=-\infty$$

Also, $$f(k)=k\left(e^{k}-1\right) \geq 0$$

$$\left[\therefore k \leq 0 \Rightarrow e^{k}-1 \leq 0\right]$$

$$\therefore f(x)=0$$ has exactly one root in $$[k, \infty)$$.

$$\therefore \quad y=x$$ meets $$y=k e^{x}$$ for $$k \leq 0$$ at one point.

</details>

---

### Q317. (JEE ADVANCED 2007 · )

The positive value of $$k$$ for which $$k e^{x}-x=0$$ has only one root is

A. $$\frac{1}{e}$$
B. 1
C. $$e$$
D. $$\log _{\mathrm{e}} 2$$

**Answer:** A

<details><summary>Solution</summary>

Let’s call the function $ f(x) = k e^{x} - x $.

To find when it has only one root, check where its graph just touches the x-axis. This happens when $ f(x) = 0 $ and the slope is zero at the same point.

Find the derivative: $ f'(x) = k e^{x} - 1 $.

Set $ f'(x) = 0 $ to find the minimum or maximum point: $ k e^{x} - 1 = 0 $. This gives $ x = -\log k $.

Now check the second derivative: $ f''(x) = k e^{x} $.

Plugging in $ x = -\log k $, we get $ f''(-\log k) = k e^{-\log k} $.

The value of $ f''(-\ln k) = 1 $, which is greater than 0, so this is a minimum point.

The function will only touch the x-axis once if the minimum value is zero. So set $ f(-\ln k) = 0 $:

$ f(-\ln k) = k e^{-\ln k} - (-\ln k) = 1 + \ln k $.

Set $ 1 + \log k = 0 $ to get the value of $ k $:

$ k = \frac{1}{e}$.

</details>

---

### Q318. (JEE ADVANCED 2007 · )

For $$k > 0$$, the set of all values of $$k$$ for which $$k e^{x}-x=0$$ has two distinct roots is

A. $$\left(0, \frac{1}{e}\right)$$
B. $$\left(\frac{1}{e}, 1\right)$$
C. $$\left(\frac{1}{e}, \infty\right)$$
D. $$(0,1)$$

**Answer:** A

<details><summary>Solution</summary>

We want the equation $ k e^{x} - x = 0 $ to have two different (distinct) solutions for $ x $.

Let’s call the function $ f(x) = k e^{x} - x $. For this equation to have two different solutions, the graph of $ f(x) $ must cross the x-axis at two points.

This will happen if the lowest point (minimum) of $ f(x) $ is below zero, or $ f(x)_{\min} To find the minimum, take the derivative: $ f'(x) = k e^{x} - 1 $. Set this to zero: $ k e^{x} - 1 = 0 \implies e^{x} = \frac{1}{k} \implies x = -\log k $.

Now, plug $ x = -\log k $ back into $ f(x) $:
 $ f(-\log k) = k e^{-\log k} - (-\log k) = k \cdot \frac{1}{k} + \log k = 1 + \log k $.

For two distinct roots, this minimum must be less than zero:
 $ 1 + \log k This means $ \log k  0 $.

So the possible values for $ k $ are $ 0 Therefore, $ k \in \left(0, \frac{1}{e}\right) $.

</details>

---

### Q319. (JEE ADVANCED 2007 · )

Let $$f(x) = {{{x^2} - 6x + 5} \over {{x^2} - 5x + 6}}$$.

Match the conditions/expressions in Column I with statements in Column II.

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}

  
    
    Column I
    
    Column II
  

  
    (A)
    If $$ - 1 < x < 1$$, then $$f(x)$$ satisfies
    (P)
    $$0 < f(x) < 1$$
  
  
    (B)
    If $$1 < x < 2$$, then $$f(x)$$ satisfies
    (Q)
    $$f(x) < 0$$
  
  
    (C)
    If $$3 < x < 5$$, then $$f(x)$$ satisfies
    (R)
    $$f(x) > 0$$
  
  
    (D)
    If $$x > 5$$, then $$f(x)$$ satisfies
    (S)
    $$f(x) < 1$$

A. $$\mathrm{A-(p), (s);B-(q),(s);C-(q),(s);D-(p),(r)}$$
B. $$\mathrm{A-(p), (q), (s);B-(q),(s);C-(q),(s);D-(p),(r),(s)}$$
C. $$\mathrm{A-(s);B-(q),(s);C-(q),(s);D-(s)}$$
D. $$\mathrm{A-(p), (q), (s);B-(q),(s);C-(s);D-(r),(s)}$$

**Answer:** B

<details><summary>Solution</summary>

First, factor the numerator and denominator of $$f(x)$$:

$$f(x)=\frac{x^{2}-6x+5}{x^{2}-5x+6} = \frac{(x-5)(x-1)}{(x-2)(x-3)}$$

**(A) When $$-1 Let's check the sign of each factor in this interval:

For $$x$$ between $$-1$$ and $$1$$:

  - $$x-5 So, multiplying two negatives in the numerator and two negatives in the denominator:

$$f(x) = \frac{(negative) \times (negative)}{(negative) \times (negative)} = \frac{positive}{positive} > 0$$

Now check if $$f(x) For $$-1  0$$ and $$(x-2), (x-3) So, for $$-1 **(B) When $$1 

  - $$x-5  0$$ (positive)

  - $$x-2 So, numerator: $$negative \times positive = negative$$. Denominator: negative $$\times$$ negative = positive.

So $$f(x) = \frac{negative}{positive} = negative$$, i.e., $$f(x) **(C) When $$3 

  - $$x-5  0$$ (positive)

  - $$x-2 > 0$$ (positive)

  - $$x-3 > 0$$ (positive)

Numerator: $$negative \times positive = negative$$.

Denominator: $$positive \times positive = positive$$.

So $$f(x) = \frac{negative}{positive} = negative$$, so $$f(x) **(D) When $$x > 5$$:**

  - $$x-5 > 0$$ (positive)

  - $$x-1 > 0$$ (positive)

  - $$x-2 > 0$$ (positive)

  - $$x-3 > 0$$ (positive)

Numerator: $$positive \times positive = positive$$.

Denominator: $$positive \times positive = positive$$.

So $$f(x) = \frac{positive}{positive} = positive$$, i.e., $$f(x) > 0$$.

Also, let's check $$f(x)  5$$, numerator is negative, denominator is positive, so $$f(x)-1 Therefore, for $$x > 5$$, $$0 < f(x) < 1$$, which matches (P).

</details>

---

### Q320. (JEE ADVANCED 2007 · )

In the following [x] denotes the greatest integer less than or equal to x.

Match the functions in Column I with the properties Column II.

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}

  
    
    Column I
    
    Column II
  

  
    (A)
    $$x|x|$$
    (P)
    continuous in ($$-1,1$$).
  
  
    (B)
    $$\sqrt{|x|}$$
    (Q)
    differentiable in ($$-1,1$$)
  
  
    (C)
    $$x+[x]$$
    (R)
    strictly increasing in ($$-1,1$$)
  
  
    (D)
    $$|x-1|+|x+1|$$
    (S)
    not differentiable at least at one point in ($$-1,1$$)

A. A - (p), (q), (r), B - (p), (s), C - (r), (s), D - (p), (q)
B. A - (p), (q), B - (p), (s), C - (r), (s), D - (p)
C. A - (p), (q), (r), B - (p), C - (r), D - (p), (q)
D. A - (p), (r), B - (p), (s), C - (r), D - (p), (q)

**Answer:** A

<details><summary>Solution</summary>

(A) $$y = x|x| = \left\{ {\matrix{
   { - {x^2}} & {if\,x < 0}  \cr 
   {{x^2}} & {if\,x \ge 0}  \cr 

 } } \right.$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mggqijup/0f1b73c5-4eb8-4edc-ba72-25a9e2b1d40b/194f7e20-a395-11f0-a089-8f220d161699/file-jaoe38c1mggqijuq.png)

From graph $$y=x|x|$$ is (continuous in ($$-1,1$$) (p) differentiable in ($$-1,1$$) (q) Strictly increasing in ($$-1,1$$) (r)

(B) $$y = \sqrt {|x|} $$

$$ = \left\{ {\matrix{
   {\sqrt { - x} } & {if\,x < 0}  \cr 
   {\sqrt x } & {if\,x \ge 0}  \cr 

 } } \right.$$

$${y^2} =  - x,x < 0$$ {where y can take only +ve values}

and $${y^2} = x,x \ge 0$$

$$\therefore$$ Graph is as follows:

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mggqjuwi/f5d2126b-a43e-4a26-8cc2-c84b7fa000a6/3da7b120-a395-11f0-a089-8f220d161699/file-jaoe38c1mggqjuwj.png)

From graph $$y = \sqrt {|x|} $$ is continuous in ($$-1,1$$) (P) not differentiable at x = 0 (s)

(C) Note this step

$$y = x + [x] = \left\{ {\matrix{
   {x - 1,} & { - 1 \le x < 0}  \cr 
   {x,} & {0 \le x < 1}  \cr 
   {x + 1,} & {x + 1}  \cr 

 } } \right.$$

$$\therefore$$ Graph of $$y = x + [x]$$ is

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mggqlis4/905f8a5e-8012-4cc8-8727-619f60db1cae/6be8d140-a395-11f0-a089-8f220d161699/file-jaoe38c1mggqlis5.png)

From graph, $$y = x + [x]$$ is neither continuous, nor differentiable at x = 0 and hence in ($$-1,1$$) (s).

(D) $$ = |x - 1| + |x + 1|$$

$$ = \left\{ {\matrix{
   { - 2x} & {x <  - 1}  \cr 
   2 & { - 1 \le x < 1}  \cr 
   {2x} & {x \ge 1}  \cr 

 } } \right.$$

Graph is as follows:

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mggqn8i7/dfa1c388-4c05-4ed4-9eec-5179b37eebf2/9b9715f0-a395-11f0-a089-8f220d161699/file-jaoe38c1mggqn8i8.png)

From graph, $$y=f(x)$$ is continuous (p) differentiable (q) in ($$-1,1$$) but not strictly increasing in ($$-1,1$$).

</details>

---

### Q321. (JEE MAIN 2006 · medium)

The set of points where $$f\left( x \right) = {x \over {1 + \left| x \right|}}$$ is differentiable is

A. $$\left( { - \infty ,0} \right) \cup \left( {0,\infty } \right)$$
B. $$\left( { - \infty ,1} \right) \cup \left( { - 1,\infty } \right)$$
C. $$\left( { - \infty ,\infty } \right)$$
D. $$\left( {0,\infty } \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$f\left( x \right) = \left\{ {\matrix{
   {{x \over {1 - x}},} & {x < 0}  \cr 
   {{x \over {1 + x}},} & {x \ge 0}  \cr 

 } } \right.$$ 

$$ \Rightarrow f'\left( x \right) = \left\{ {\matrix{
   {{x \over {{{\left( {1 - x} \right)}^2}}},} & {x < 0}  \cr 
   {{x \over {{{\left( {1 + x} \right)}^2}}}} & {x \ge 0}  \cr 

 } } \right.$$

$$\therefore$$ $$f'\left( x \right)$$ exist at everywhere.

</details>

---

### Q322. (JEE ADVANCED 2006 · )

If $f(x)=\min \left\{1, x^2, x^3\right\}$, then

A. $f(x)$ is continuous $\forall \mathrm{x} \in \mathrm{R}$
B. $f(x)>0, \forall x>1$
C. $f(x)$ is not differentiable but continuous $\forall x \in \mathrm{R}$
D. $f(x)$ is not differentiable for two values of $x$

**Answer:** A

<details><summary>Solution</summary>

In this graph we can observe

$$ f(x)=1 $$(minimum of the given curve as $x>1$ )

 $f(x)=x^3$ (minimum of the curve as $x<1$ )

i.e, $f(x)=\left\{\begin{array}{rr}x^3 & x \leq 1 \\ 1 & x>1\end{array}\right.$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgujaidz/7728f402-79c7-401d-ad7e-739f6ddd05c0/d2e4aa70-ab2b-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mgujaie0.png)From graph it is clear that

$\Rightarrow f(x)$ is continuous $\forall x \in \mathbf{R}$

$\Rightarrow$ Since, the obtained $f(x)$ has sharp corner in graph at $x=1$ like $f(x)=|x|$ at $x=0$

$\therefore f(x)$ is non - differentiable at $x=1$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgujajva/b59fea55-ee9d-4941-93a7-9627ff807e37/d409a270-ab2b-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mgujajvb.png)Concept: Function is non differentiable if it has sharp corner because it indicates that function change its definition abruptly results multiple tangent at that pointed part of curve.

</details>

---

### Q323. (JEE ADVANCED 2006 · )

For $x>0, \mathop {\lim }\limits_{x \to 0}\left((\sin x)^{1 / x}+(1 / x)^{\sin x}\right)$ is :

A. 0
B. -1
C. 1
D. 2

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} & \lim _{x \rightarrow 0}\left[(\sin x)^{\frac{1}{x}}+\left(\frac{1}{x}\right)^{\sin x}\right] \\ = & \lim _{x \rightarrow 0}(\sin x)^{\frac{1}{x}}+\lim _{x \rightarrow 0}\left(\frac{1}{x}\right)^{\sin x} \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mguhvroi/95617188-5fd8-46b8-8f96-ed9c43252beb/4fcdf510-ab26-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mguhvroj.png)

Evaluate the given indeterminate form i.e, 

$\quad$ let $y=\lim\limits_{x \rightarrow 0}\left(\frac{1}{x}\right) \sin x$

Taking $\ln$ on both sides

$$ \begin{aligned} \ln y & =\lim _{x \rightarrow 0} \sin x \log \left(\frac{1}{x}\right) \\ & =\lim _{x \rightarrow 0} \sin x(-\log x) \\ & =\lim _{x \rightarrow 0}\left(\frac{-\log x}{\operatorname{cosec} x}\right) \end{aligned} $$

Applying L-Hopital's rule.

$$ \begin{aligned} \ln y & =\lim _{x \rightarrow 0} \frac{\frac{-1}{x}}{-\operatorname{cosec} x \cot x} \\ \Rightarrow \quad \ln y & =\lim _{x \rightarrow 0} \frac{\sin x}{x} \cdot \tan x \end{aligned} $$

$$ \begin{aligned} & =1 \times 0 & \therefore & \lim _{x \rightarrow 0} \frac{\sin x}{x}=1 \\ & =0 . & & \lim _{x \rightarrow 0} \tan x=0 \\ \Rightarrow \quad y & =e^0=1 & & \end{aligned} $$

</details>

---

### Q324. (JEE MAIN 2005 · medium)

Let $$\alpha$$ and $$\beta$$ be the distinct roots of $$a{x^2} + bx + c = 0$$, then

$$\mathop {\lim }\limits_{x \to \alpha } {{1 - \cos \left( {a{x^2} + bx + c} \right)} \over {{{\left( {x - \alpha } \right)}^2}}}$$ is equal to

A. $${{{a^2}{{\left( {\alpha  - \beta } \right)}^2}} \over 2}$$
B. 0
C. $$ - {{{a^2}{{\left( {\alpha  - \beta } \right)}^2}} \over 2}$$
D. $${{{{\left( {\alpha  - \beta } \right)}^2}} \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

Given limit $$ = \mathop {\lim }\limits_{x \to \alpha } {{1 - \cos \,a\left( {x - \alpha } \right)\left( {x - \beta } \right)} \over {{{\left( {x - \alpha } \right)}^2}}}$$

$$ = \mathop {\lim }\limits_{x \to \alpha } {{2{{\sin }^2}\left( {a{{\left( {x - \alpha } \right)\left( {x - \beta } \right)} \over 2}} \right)} \over {{{\left( {x - \alpha } \right)}^2}}}$$

$$ = \mathop {\lim }\limits_{x \to \alpha } {2 \over {{{\left( {x - \alpha } \right)}^2}}} \times {{{{\sin }^2}\left( {a{{\left( {x - \alpha } \right)\left( {x - \beta } \right)} \over 2}} \right)} \over {{{{a^2}{{\left( {x - \alpha } \right)}^2}{{\left( {x - \beta } \right)}^2}} \over 4}}} \times {{{a^2}{{\left( {x - \alpha } \right)}^2}{{\left( {x - \beta } \right)}^2}} \over 4}$$

$$ = {{{a^2}{{\left( {\alpha  - \beta } \right)}^2}} \over 2}.$$

</details>

---

### Q325. (JEE MAIN 2005 · easy)

Suppose $$f(x)$$ is differentiable at x = 1 and

$$\mathop {\lim }\limits_{h \to 0} {1 \over h}f\left( {1 + h} \right) = 5$$, then $$f'\left( 1 \right)$$ equals

A. 3
B. 4
C. 5
D. 6

**Answer:** C

<details><summary>Solution</summary>

$$f'\left( 1 \right) = \mathop {\lim }\limits_{h \to 0} {{f\left( {1 + h} \right) - f\left( 1 \right)} \over h};$$

As function is differentiable so it is continuous as it

is given that $$\mathop {\lim }\limits_{h \to 0} {{f\left( {1 + h} \right)} \over h} = 5$$ and hence $$f(1)=0$$

Hence $$f'(1)$$ $$ = \mathop {\lim }\limits_{h \to 0} {{f\left( {1 + h} \right)} \over h} = 5$$

</details>

---

### Q326. (JEE MAIN 2005 · easy)

If $$f$$ is a real valued differentiable function satisfying

$$\left| {f\left( x \right) - f\left( y \right)} \right|$$ $$ \le {\left( {x - y} \right)^2}$$, $$x, y$$ $$ \in R$$

and $$f(0)$$ = 0, then $$f(1)$$ equals

A. -1
B. 0
C. 2
D. 1

**Answer:** B

<details><summary>Solution</summary>

$$f'\left( x \right) = \mathop {\lim }\limits_{h \to 0} {{f\left( {x + h} \right) - f\left( x \right)} \over h}$$

$$\,\,\,\,\,\,\,\,\,\left| {f'\left( x \right)} \right| = \mathop {\lim }\limits_{h \to 0} \left| {{{f\left( {x + h} \right) - f\left( x \right)} \over h}} \right| \le \mathop {\lim }\limits_{h \to 0} \left| {{{{{\left( h \right)}^2}} \over h}} \right|$$

$$ \Rightarrow \left| {f'\left( x \right)} \right| \le 0 \Rightarrow f'\left( x \right) = 0$$

$$ \Rightarrow f\left( x \right) = $$ constant

As $$f\left( 0 \right) = 0 \Rightarrow f\left( 1 \right) = 0$$

</details>

---

### Q327. (JEE ADVANCED 2005 · )

If $$f(x-y)=f(x) \circ g(y)-f(y) \circ g(x)$$ And $$g(x-y) =g(x) \circ g(y)+f(x) \circ f(y)$$ for all $$x, y \in \mathrm{R}$$. If right-hand derivative at $$x=0$$ exists for $$f(x)$$, find the derivative of $$g(x)$$ at $$x=0$$

A. 0
B. 1
C. 2
D. 3

**Answer:** A

<details><summary>Solution</summary>

Here, $$\quad f(x-y)=f(x) \cdot g(y)-f(y) \cdot g(x)$$

Put, $$\quad x=y$$ then

$$f(0)=f(x) \cdot g(x)-f(x) \cdot g(x)=0$$ ..... (i)

Also, $$\quad g(x-y)=g(x) \cdot g(y)+f(x) \cdot f(y)$$

Now put $$\quad y=0$$ in above, we have

$$g(x)=g(x) \cdot g(0)+f(x) \cdot f(0)$$

$$=g(x) \cdot g(0)+0 \text { using }(\mathrm{i})$$

$$g(x)=g(x) g(0) \quad \therefore g(0)=1$$

Again put $$\quad x=y$$ in $$g(x-y)$$, we have

$$g(0)=g^{2}(y)+f^{2}(x)$$

$$\Rightarrow \quad g^{2}(y)+f^{2}(x)=1$$ ...... (ii)

Since, RHD is exists then 

$$\begin{aligned}
\text { RHD }=f^{\prime}(0 \text { th }) & =\lim _{h \rightarrow 0} \frac{f(0+h)-f(0)}{h} \\
& =\lim _{h \rightarrow 0} \frac{f(0) \cdot g(h)-f(-h) \cdot g(0)}{h} \\
& =\lim _{h \rightarrow 0} \frac{-f(-h)}{h} \\
& =\frac{f(0)-f(-h)}{-h}=\text { L.H.D }
\end{aligned}$$

Hence, $$f$$ is differentiable at $$x=0$$

$$f^{2}(x)+g^{2}(x)=1$$

$$\Rightarrow 2 f^{\prime}(x) \cdot f(x)+2 g^{\prime}(x) \cdot g(x)=0$$

$$\Rightarrow \quad 2 f(0) \cdot f^{\prime}(0)+2 g^{\prime}(0) \cdot g(0)=0$$

$$\Rightarrow \quad 0+2 g^{\prime}(0) \cdot 1=0 \quad \because f(0)=0$$ and $$g(0)=1$$

$$\Rightarrow \quad g^{\prime}(0)=0$$

</details>

---

### Q328. (JEE MAIN 2004 · medium)

Let $$f(x) = {{1 - \tan x} \over {4x - \pi }}$$, $$x \ne {\pi  \over 4}$$, $$x \in \left[ {0,{\pi  \over 2}} \right]$$.

If $$f(x)$$ is continuous in $$\left[ {0,{\pi  \over 2}} \right]$$, then $$f\left( {{\pi  \over 4}} \right)$$ is

A. $$-1$$
B. $${1 \over 2}$$
C. $$-{1 \over 2}$$
D. $$1$$

**Answer:** C

<details><summary>Solution</summary>

$$f\left( x \right) = {{1 - \tan x} \over {4x - \pi }}$$ is continuous in $$\left[ {0,{\pi  \over 2}} \right]$$

$$\therefore$$ $$f\left( {{\pi  \over 4}} \right) = \mathop {\lim }\limits_{x \to {\pi  \over 4}} f\left( x \right) = \mathop {\lim }\limits_{x \to {\pi  \over 4}} \, + f\left( x \right) = \mathop {\lim }\limits_{h \to 0} f\left( {{\pi  \over 4} + h} \right)$$

$$ = \mathop {\lim }\limits_{h \to 0} {{1 - \tan \left( {{\pi  \over 4} + h} \right)} \over {4\left( {{\pi  \over 4} + h} \right) - \pi }},h > 0 = \mathop {\lim }\limits_{h \to 0} {{1 - {{1 + \tan \,h} \over {1 - \tan \,h}}} \over {4h}}$$

$$ = \mathop {\lim }\limits_{h \to 0} \,{{ - 2} \over {1 - \tan \,h}}.{{\tan \,h} \over {4h}} = {{ - 2} \over 4} =  - {1 \over 2}$$

</details>

---

### Q329. (JEE MAIN 2004 · easy)

If $$\mathop {\lim }\limits_{x \to \infty } {\left( {1 + {a \over x} + {b \over {{x^2}}}} \right)^{2x}} = {e^2}$$, then the value of $$a$$ and $$b$$, are

A. $$a$$ = 1 and $$b$$ = 2
B. $$a$$ = 1 and $$b$$ $$ \in R$$
C. $$a$$ $$ \in R$$ and $$b$$ = 2
D. $$a$$ $$ \in R$$ and $$b$$ $$ \in R$$

**Answer:** B

<details><summary>Solution</summary>

We know that $$\mathop {\lim }\limits_{x \to \infty } \left( {1 + x{1 \over x}} \right) = e$$

$$\therefore$$ $$\mathop {\lim }\limits_{x \to \infty } {\left( {1 + {a \over x} + {b \over {{x^2}}}} \right)^{2x}} = {e^2}$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to \infty } {\left[ {\left( {1 + {a \over x} + {b \over {{x^2}}}} \right)\left( {{1 \over {{a \over x} + {b \over {{x^2}}}}}} \right)} \right]^{2x\left( {{a \over x} + {b \over {{x^2}}}} \right)}} = {e^2}$$

$$ \Rightarrow {e^{\mathop {\lim }\limits_{x \to \infty } 2\left[ {a + {b \over x}} \right]}} = {e^2} \Rightarrow {e^{2a}} = e{}^2 \Rightarrow a = 1$$ 

and $$b \in R$$

</details>

---

### Q330. (JEE MAIN 2003 · easy)

If $$\mathop {\lim }\limits_{x \to 0} {{\log \left( {3 + x} \right) - \log \left( {3 - x} \right)} \over x}$$ = k, the value of k is

A. $$ - {2 \over 3}$$
B. 0
C. $$ - {1 \over 3}$$
D. $${2 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{\log \left( {3 + x} \right) - \log \left( {3 - x} \right)} \over x} = K$$ 

(by $$L'$$  Hospital rule)

$$\mathop {\lim }\limits_{x \to 0} {{{1 \over {3 + x}} - {{ - 1} \over {3 - x}}} \over 1} = K$$

$$\therefore$$ $${2 \over 3} = K$$

</details>

---

### Q331. (JEE MAIN 2003 · easy)

Let $$f(a) = g(a) = k$$ and their n^{th} derivatives

$${f^n}(a)$$, $${g^n}(a)$$ exist and are not equal for some n. Further if 

$$\mathop {\lim }\limits_{x \to a} {{f(a)g(x) - f(a) - g(a)f(x) + f(a)} \over {g(x) - f(x)}} = 4$$

then the value of k is

A. 0
B. 4
C. 2
D. 1

**Answer:** B

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to a} {{f\left( a \right)g'\left( x \right) - g\left( a \right)f'\left( x \right)} \over {g'\left( x \right) - f'\left( x \right)}}$$ 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ (By $$L'$$ Hospital rule)

$$\mathop {\lim }\limits_{x \to a} {{k\,\,g'\left( x \right) - k\,\,f'\left( x \right)} \over {g'\left( x \right) - f'\left( x \right)}} = 4$$ 

$$\therefore$$ $$k=4.$$

</details>

---

### Q332. (JEE MAIN 2003 · medium)

$$\mathop {\lim }\limits_{x \to {\pi  \over 2}} {{\left[ {1 - \tan \left( {{x \over 2}} \right)} \right]\left[ {1 - \sin x} \right]} \over {\left[ {1 + \tan \left( {{x \over 2}} \right)} \right]{{\left[ {\pi  - 2x} \right]}^3}}}$$ is

A. $$\infty $$
B. $${1 \over 8}$$
C. 0
D. $${1 \over 32}$$

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {\pi  \over 2}} {{\tan \left( {{\pi  \over 4} - {x \over 2}} \right).\left( {1 - \sin x} \right)} \over {{{\left( {\pi  - 2x} \right)}^3}}}$$

Let $$x = {\pi  \over 2} + x;\,\,y \to 0$$

$$=$$ $$\mathop {\lim }\limits_{y \to 0} {{\tan \left( { - {y \over 2}} \right).\left( {1 - \cos \,y} \right)} \over {{{\left( { - 2y} \right)}^3}}}$$

$$=$$ $$\mathop {\lim }\limits_{y \to 0} {{ - \tan {y \over 2}2{{\sin }^2}{y \over 2}} \over {\left( { - 8} \right).{{{y^3}} \over 8}.8}}$$ 

$$ = \mathop {\lim }\limits_{y \to 0} {1 \over {32}}{{\tan {y \over 2}} \over {\left( {{y \over 2}} \right)}}.{\left[ {{{\sin \,y/2} \over {y/2}}} \right]^2} = {1 \over {32}}$$

</details>

---

### Q333. (JEE MAIN 2003 · medium)

If $$f(x) = \left\{ {\matrix{
   {x{e^{ - \left( {{1 \over {\left| x \right|}} + {1 \over x}} \right)}}} & {,x \ne 0}  \cr 
   0 & {,x = 0}  \cr 

 } } \right.$$

then $$f(x)$$ is

A. discontinuous everywhere
B. continuous as well as differentiable for all x
C. continuous for all x but not differentiable at x = 0
D. neither differentiable nor continuous at x = 0

**Answer:** C

<details><summary>Solution</summary>

$$f\left( 0 \right) = 0;\,\,f\left( x \right) = x{e^{ - \left( {{1 \over {\left| x \right|}} + {1 \over x}} \right)}}$$

$$R.H.L.\,\,$$ $$\,\,\,\mathop {\lim }\limits_{h \to 0} \left( {0 + h} \right){e^{ - 2/h}}$$

$$ = \,\mathop {\lim }\limits_{h \to 0} {h \over {{e^{2/h}}}} = 0$$

$$L.H.L.$$ $$\,\,\,\mathop {\lim }\limits_{h \to 0} \left( {0 - h} \right){e^{ - \left( {{1 \over h} - {1 \over h}} \right)}} = 0$$

therefore, $$f(x)$$ is continuous, 

$$R.H.D=$$ $$\,\,\,\mathop {\lim }\limits_{h \to 0} {{\left( {0 + h} \right){e^{ - \left( {{1 \over h} + {1 \over h}} \right)}} - 0} \over h} = 0$$

$$L.H.D.$$ $$\,\,\, = \mathop {\lim }\limits_{h \to 0} {{\left( {0 - h} \right){e^{ - \left( {{1 \over h} - {1 \over h}} \right)}} - 0} \over { - h}} = 1$$ 

therefore, $$L.H.D. \ne R.H.D.$$

$$f(x)$$ is not differentiable at $$x=0.$$

</details>

---

### Q334. (JEE MAIN 2002 · medium)

$$\mathop {\lim }\limits_{x \to 0} {{\sqrt {1 - \cos 2x} } \over {\sqrt 2 x}}$$ is

A. $$1$$
B. $$-1$$
C. zero
D. does not exist

**Answer:** D

<details><summary>Solution</summary>

$$\lim {{\sqrt {1 - \cos \,2x} } \over {\sqrt 2 x}} \Rightarrow \lim {{\sqrt {1 - \left( {1 - 2\,{{\sin }^2}\,x} \right)} } \over {\sqrt 2 x}}$$ 

$$\mathop {\lim }\limits_{x \to 0} {{\sqrt {2\,{{\sin }^2}\,x} } \over {\sqrt {2x} }} \Rightarrow \mathop {\lim }\limits_{x \to 0} {{\left| {\sin x} \right|} \over x}$$

The limit of above does not exist as 

$$LHS =  - 1 \ne RHL = 1$$

</details>

---

### Q335. (JEE MAIN 2002 · medium)

Let $$f(2) = 4$$ and $$f'(x) = 4.$$

Then $$\mathop {\lim }\limits_{x \to 2} {{xf\left( 2 \right) - 2f\left( x \right)} \over {x - 2}}$$ is given by

A. $$2$$
B. $$- 2$$
C. $$- 4$$
D. $$3$$

**Answer:** C

<details><summary>Solution</summary>

Given,

$$\mathop {\lim }\limits_{x \to 2} {{xf\left( 2 \right) - 2f\left( x \right)} \over {x - 2}}$$

= $$\mathop {\lim }\limits_{x \to 2} {{xf\left( 2 \right) - 2f\left( 2 \right) + 2f\left( 2 \right) - 2f\left( x \right)} \over {x - 2}}$$

= $$\mathop {\lim }\limits_{x \to 2} {{f\left( 2 \right)\left( {x - 2} \right) - 2\left\{ {f\left( x \right) - f\left( 2 \right)} \right\}} \over {x - 2}}$$

= $$f\left( 2 \right) - 2\mathop {\lim }\limits_{x \to 2} {{f\left( x \right) - f\left( 2 \right)} \over {x - 2}}$$

           $$\left[ {As\,f'\left( x \right) = \mathop {\lim }\limits_{x \to 2} {{f\left( x \right) - f\left( 2 \right)} \over {x - 2}}} \right]$$

= $$f\left( 2 \right) - 2f'\left( x \right)$$

= 4 - 2 $$ \times $$ 4

= - 4

</details>

---

### Q336. (JEE MAIN 2002 · medium)

$$\mathop {\lim }\limits_{x \to \infty } {\left( {{{{x^2} + 5x + 3} \over {{x^2} + x + 2}}} \right)^x}$$

A. $${e^4}$$
B. $${e^2}$$
C. $${e^3}$$
D. $$1$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to \infty } {\left( {{{{x^2} + 5x + 3} \over {{x^2} + x + 2}}} \right)^x}$$

$$ = \mathop {\lim }\limits_{x \to \infty } {\left( {1 + {{4x + 1} \over {{x^2} + x + 2 }}} \right)^x}$$

$$ = \mathop {\lim }\limits_{x \to \infty } {\left[ {{{\left( {1 + {{4x + 1} \over {{x^2} + x + 2}}} \right)}^{{{{x^2} + x + 2} \over {4x + 1}}}}} \right]^{{{\left( {4x + 1} \right)x} \over {{x^2} + x + 2}}}}$$

=$$\mathop {\lim }\limits_{x \to \infty } {\left[ {{{\left( {1 + {{4x + 1} \over {{x^2} + x + 2}}} \right)}^{{1 \over {{{4x + 1} \over {{x^2} + x + 2}}}}}}} \right]^{{{\left( {4x + 1} \right)x} \over {{x^2} + x + 2}}}}$$

$$ = {e^{\mathop {\lim }\limits_{x \to \infty } {{4{x^2} + x} \over {{x^2} + x + 2}}}}$$

[ As $$\mathop {\lim }\limits_{x \to \infty } {\left( {1 + \lambda x} \right)^{{1 \over x}}} = {e^\lambda }$$ ]

$$ = {e^{\mathop {\lim }\limits_{x \to \infty } {{4 + {1 \over x}} \over {1 + {1 \over x} + {2 \over {{x^2}}}}}}} = {e^4}$$

</details>

---

### Q337. (JEE MAIN 2002 · easy)

$$\mathop {\lim }\limits_{x \to 0} {{\log {x^n} - \left[ x \right]} \over {\left[ x \right]}}$$, $$n \in N$$, ( [x] denotes the greatest integer less than or equal to x )

A. has value $$ -1$$
B. has value $$0$$
C. has value $$1$$
D. does not exist

**Answer:** D

<details><summary>Solution</summary>

Since $$\mathop {\lim }\limits_{x \to 0} \left[ x \right]$$ does not exist, hence the required limit does not exist.

</details>

---

### Q338. (JEE MAIN 2002 · medium)

If $$f\left( 1 \right) = 1,{f'}\left( 1 \right) = 2,$$ then

$$\mathop {\lim }\limits_{x \to 1} {{\sqrt {f\left( x \right)}  - 1} \over {\sqrt x  - 1}}$$ is

A. $$2$$
B. $$4$$
C. $$1$$
D. $${1 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 1} {{\sqrt {f\left( x \right)} - 1 } \over {\sqrt x  - 1}}\,\,\left( {{0 \over 0}} \right)$$ form using $$L'$$ Hospital's rule

$$ = \mathop {\lim }\limits_{x \to 1} {{{1 \over {2\sqrt {f\left( x \right)} }}f'\left( x \right)} \over {1/2\sqrt x }}$$

$$ = {{f'\left( 1 \right)} \over {\sqrt {f\left( 1 \right)} }} = {2 \over 1} = 2.$$

</details>

---

### Q339. (JEE MAIN 2002 · hard)

$$f$$ is defined in $$\left[ { - 5,5} \right]$$ as

$$f\left( x \right) = x$$ if $$x$$ is rational

$$\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$ =  - x$$ if $$x$$ is irrational. Then

A. $$f(x)$$ is continuous at every x, except $$x = 0$$
B. $$f(x)$$ is discontinuous at every $$x,$$ except $$x = 0$$
C. $$f(x)$$ is continuous everywhere
D. $$f(x)$$ is discontinuous everywhere

**Answer:** B

<details><summary>Solution</summary>

**Let a is a rational number** other than $$0,$$ in 

$$\left[ { - 5,5} \right],$$ then

$$f\left( a \right) = a$$ and $$\mathop {\lim }\limits_{x \to a} \,\,f\left( x \right) =  - a$$

[ As in the immediate neighbourhood of a rational -

number, we find irrational numbers ]

$$\therefore$$ $$f(x)$$ is not continuous at any rational number

**If a is irrational number,** then

$$\,f\left( a \right) =  - a$$ and $$\mathop {\lim }\limits_{x \to a} \,f\left( x \right) = a$$ 

$$\therefore$$ $$f(x)$$ is not continuous at any irrational number clearly 

$$\mathop {\lim }\limits_{x \to 0} f\left( x \right) = f\left( 0 \right) = 0$$

$$\therefore$$ $$f(x)$$ is continuous at $$x=0$$

</details>

---

### Q340. (JEE MAIN 2002 · medium)

f(x) and g(x) are two differentiable functions on [0, 2] such that

f''(x) - g''(x) = 0, f'(1) = 2, g'(1) = 4, f(2) = 3, g(2) = 9

then f(x) - g(x) at x = $${3 \over 2}$$ is

A. 0
B. 2
C. 10
D. -5

**Answer:** D

<details><summary>Solution</summary>

To find the value of $$f(x) - g(x)$$ at $$x = \frac{3}{2}$$, we need to use the given conditions and properties of differentiable functions.

First, we are told that:

$$f''(x) - g''(x) = 0$$

This implies that:

$$f''(x) = g''(x)$$

Since the second derivatives of both functions are equal, their difference, $$f'(x) - g'(x)$$, must be a linear function. Let’s denote it as:

$$f'(x) - g'(x) = k$$

We'll find the constant $$k$$ using the initial conditions of the derivatives:

$$f'(1) = 2$$

$$g'(1) = 4$$

Thus,

$$f'(1) - g'(1) = 2 - 4 = -2$$

Therefore,

$$f'(x) - g'(x) = -2$$

Integrating the above result, we get:

$$f(x) - g(x) = -2x + C$$

To determine the constant $$C$$, we use the values of the functions at $$x = 2$$:

$$f(2) = 3$$

$$g(2) = 9$$

Thus,

$$f(2) - g(2) = 3 - 9 = -6$$

Therefore,

$$-2 \cdot 2 + C = -6$$

$$-4 + C = -6$$

$$C = -2$$

So the expression for $$f(x) - g(x)$$ is:

$$f(x) - g(x) = -2x - 2$$

We need to find $$f\left( \frac{3}{2} \right) - g\left( \frac{3}{2} \right)$$:

$$f\left( \frac{3}{2} \right) - g\left( \frac{3}{2} \right) = -2 \cdot \frac{3}{2} - 2$$

$$= -3 - 2$$

$$= -5$$

Thus, the value of $$f(x) - g(x)$$ at $$x = \frac{3}{2}$$ is -5.

</details>

---

### Q341. (JEE MAIN 2002 · medium)

If f(x + y) = f(x).f(y) $$\forall $$ x, y and f(5) = 2, f'(0) = 3, then

f'(5) is

A. 0
B. 1
C. 6
D. 2

**Answer:** C

<details><summary>Solution</summary>

$$f\left( {x + y} \right) = f\left( x \right) \times f\left( y \right)$$

Differeniate with respect to $$x,$$ treating $$y$$ as constant

$$f'\left( {x + y} \right) = f'\left( x \right)f\left( y \right)$$

Putting $$x=0$$ and $$y=x$$, we get 

$$f'\left( x \right) = f'\left( 0 \right)f\left( x \right);$$

$$ \Rightarrow f'\left( 5 \right) = 3f\left( 5 \right) = 3 \times 2 = 6.$$

</details>

---

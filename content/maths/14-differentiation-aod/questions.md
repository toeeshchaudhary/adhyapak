# Differentiation & Applications — Previous-Year Questions

_481 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

If $y=\tan ^{-1}\left(\frac{3 \cos x-4 \sin x}{4 \cos x+3 \sin x}\right)+2 \tan ^{-1}\left(\frac{x}{1+\sqrt{1-x^2}}\right)$, then $\frac{d y}{d x}$ at $x=\frac{\sqrt{3}}{2}$ is equal to :

A. 3
B. -1
C. 1
D. 2

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned}  & y=\tan ^{-1}\left(\frac{\frac{3}{4}-\tan x}{1+\frac{3}{4} \tan x}\right)+2 \tan ^{-1}\left(\frac{x}{1+\sqrt{1-x^2}}\right) \\ & \text { In the first term, divide numerator and denominator by } \cos x: \\ & \frac{3\cos x-4\sin x}{4\cos x+3\sin x}=\frac{3-4\tan x}{4+3\tan x} =\frac{\frac{3}{4}-\tan x}{1+\frac{3}{4}\tan x} \\ & \text{Now use } \tan^{-1}\left(\frac{a-b}{1+ab}\right)=\tan^{-1}a-\tan^{-1}b: \\ & \tan ^{-1}\left(\frac{\frac{3}{4}-\tan x}{1+\frac{3}{4} \tan x}\right)=\tan^{-1}\left(\frac{3}{4}\right)-\tan^{-1}(\tan x) \\ & \text { For } \quad 2 \tan ^{-1}\left(\frac{x}{1+\sqrt{1-x^2}}\right) \\ & \text { put } \quad x=\sin \theta \quad \Rightarrow \quad \sqrt{1-x^2}=\sqrt{1-\sin^2\theta}=\cos\theta \\ & \therefore 2 \tan ^{-1}\left(\frac{\sin \theta}{1+\cos \theta}\right)=2\tan^{-1}\left(\tan\frac{\theta}{2}\right)=\theta=\sin ^{-1} x  \end{aligned} $$

Hence

$$ \begin{aligned}  & y=\tan ^{-1}\left(\frac{3}{4}\right)-\tan ^{-1}(\tan x)+\sin ^{-1} x \\ & \text{Differentiate term by term: } \tan^{-1}\left(\frac{3}{4}\right) \text{ is constant, so its derivative is } 0. \\ & \frac{d}{dx}\left[-\tan^{-1}(\tan x)\right]=-1 \quad (\text{taking } \tan^{-1}(\tan x)=x \text{ in the principal range}) \\ & \frac{d}{dx}\left(\sin^{-1}x\right)=\frac{1}{\sqrt{1-x^2}} \\ & \therefore \frac{d y}{d x}=-1+\frac{1}{\sqrt{1-x^2}} \\ & x=\frac{\sqrt{3}}{2} \Rightarrow \sqrt{1-x^2}=\sqrt{1-\frac{3}{4}}=\frac{1}{2} \\ & \frac{d y}{d x}=-1+\frac{1}{1/2}=-1+2=1  \end{aligned} $$

</details>

---

### Q2. (JEE MAIN 2026 · medium)

Let $f(x) = x^3 + x^2 f'(1) + 2x f''(2) + f'''(3)$, $x \in \mathbb{R}$. Then the value of $f'(5)$ is :

A. $\dfrac{657}{5}$
B. $\dfrac{117}{5}$
C. $\dfrac{2}{5}$
D. $\dfrac{62}{5}$

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} &\text { Let } f^{\prime}(1)=a\\ &\begin{aligned} & f^{\prime}(2)=b \\ & f^{\prime}(3)=c \\ & f(x)=x^3+a x^2+b x+c \\ & f^{\prime}(x)=3 x^2+2 a x+b \\ & f^{\prime}(x)=a=3+2 a+b \Rightarrow a+b=3 \ldots . . (1)\\ & f^{\prime \prime}(x)=6 x+2 a \\ & f^{\prime \prime}(2)=12+2 a=\frac{b}{2} \Rightarrow 4 a-b=-24 \\ & f^{\prime \prime}(x)=6 \\ & f^{\prime \prime}(3)=c=6 \\ & \Rightarrow a=\frac{-27}{5}, b=\frac{12}{5} \\ & f^{\prime}(5)=75+10 a+b \\ & =75-54+\frac{12}{5}=21+\frac{12}{5}=\frac{117}{5} \end{aligned} \end{aligned} $$

</details>

---

### Q3. (JEE MAIN 2026 · medium)

Let $f: \mathbb{R} \rightarrow \mathbb{R}$ be a differentiable function such that $f\left(\frac{x+y}{3}\right)=\frac{f(x)+f(y)}{3}$ for all $x, y \in \mathbb{R}$, and $f^{\prime}(0)=3$. Then the minimum value of the function $g(x)=3+e^x f(x)$, is:

A. $3\left(\frac{e+1}{e}\right)$
B. $3\left(\frac{e-1}{e}\right)$
C. $\frac{3-e}{e}$
D. 3e

**Answer:** B

<details><summary>Solution</summary>

Given

$$ f\left(\frac{x+y}{3}\right)=\frac{f(x)+f(y)}{3}\quad \text{for all }x,y\in \mathbb{R}, $$

and

$$ f'(0)=3. $$

We have to find the minimum value of

$$ g(x)=3+e^x f(x). $$

Step 1: Find the form of $f(x)$

We are given a functional equation. We will use it carefully.

Let

$$ \frac{x+y}{3}=t. $$

Then

$$ x+y=3t. $$

The relation becomes

$$ f(t)=\frac{f(x)+f(y)}{3}\quad \text{whenever }x+y=3t. $$

We now choose suitable values.

Put $x=y=0$

Then

$$ f(0)=\frac{f(0)+f(0)}{3}=\frac{2f(0)}{3}. $$

So,

$$ 3f(0)=2f(0)\implies f(0)=0. $$

Put $y=0$

Then

$$ f\left(\frac{x}{3}\right)=\frac{f(x)+f(0)}{3}=\frac{f(x)}{3}. $$

Thus,

$$ f(x)=3f\left(\frac{x}{3}\right). $$

Now differentiate both sides with respect to $x$:

$$ f'(x)=3\cdot f'\left(\frac{x}{3}\right)\cdot \frac{1}{3}=f'\left(\frac{x}{3}\right). $$

So,

$$ f'(x)=f'\left(\frac{x}{3}\right). $$

Repeating this,

$$ f'(x)=f'\left(\frac{x}{3}\right)=f'\left(\frac{x}{3^2}\right)=\cdots=f'\left(\frac{x}{3^n}\right). $$

As $n\to\infty$,

$$ \frac{x}{3^n}\to 0. $$

Since $f$ is differentiable, $f'$ is defined at $0$, so we get

$$ f'(x)=f'(0)=3. $$

Hence,

$$ f'(x)=3\quad \text{for all }x. $$

Therefore,

$$ f(x)=3x+c. $$

But $f(0)=0$, so

$$ c=0. $$

Thus,

$$ f(x)=3x. $$

Step 2: Write $g(x)$

Now

$$ g(x)=3+e^x f(x)=3+e^x(3x)=3+3xe^x. $$

So,

$$ g(x)=3\bigl(1+xe^x\bigr). $$

Step 3: Minimise $xe^x$

Let

$$ h(x)=xe^x. $$

Then

$$ h'(x)=e^x+xe^x=e^x(1+x). $$

Since $e^x>0$ for all $x$, we have

$$ h'(x)=0 \iff 1+x=0 \iff x=-1. $$

Now,

- for $xfor $x>-1$, $h'(x)>0$, so $h$ is increasing.

Hence $h(x)$ has a minimum at $x=-1$.

Its minimum value is

$$ h(-1)=(-1)e^{-1}=-\frac{1}{e}. $$

Therefore,

$$ g_{\min}=3\left(1-\frac{1}{e}\right)=3\left(\frac{e-1}{e}\right). $$

Final Answer

$$ \boxed{3\left(\frac{e-1}{e}\right)} $$

So the correct option is **B**.

</details>

---

### Q4. (JEE MAIN 2026 · medium)

Let $f(x)$ be a polynomial of degree 5, and have extrema at $x = 1$ and $x = -1$. If $\lim\limits_{x \to 0} \left( \frac{f(x)}{x^3} \right) = -5$, then $f(2) - f(-2)$ is equal to:

A. 0
B. 50
C. 92
D. 112

**Answer:** D

<details><summary>Solution</summary>

Given $f(x)$ is a polynomial of degree $5$

Also, $f'(1)=0$; $f'(-1)=0$.

Also $\because\ \lim\limits_{x\rightarrow 0}\dfrac{f(x)}{x^3}=-5$ (fixed and finite)

$\therefore\ f(0)=0$; $f'(0)=0$; $f''(0)=0$

$$\dfrac{f'''(0)}{6}=-5 \rightarrow f'''(0)=-30$$

Hence, let

$$f'(x)=(ax+b)(x-0)(x-1)(x+1)$$

$$\rightarrow f'(x)=ax^4+bx^3-ax^2-bx$$

$$f''(x)=4ax^3+3bx^2-2ax-b$$

$$\therefore\ f''(0)=0 \rightarrow b=0$$

$$f'''(x)=12ax^2+6bx-2a$$

$$\therefore\ f'''(0)=-2a=-30$$

$$\rightarrow a=15$$

$$\therefore\ f'(x)=15x.x.(x-1)(x+1)$$

$$\rightarrow f'(x)=15x^4-15x^2$$

$$\rightarrow f(x)=3x^5-5x^3+C$$

$$\therefore\ f(0)=0 \rightarrow C=0$$

$$\therefore\ f(x)=3x^5-5x^3$$

$$\therefore\ f(2)-f(-2)=112$$

</details>

---

### Q5. (JEE MAIN 2026 · hard)

The number of critical points of the function 

$f(x) = \begin{cases} |\frac{\sin x}{x}|, & x \neq 0 \\ 1, & x = 0 \end{cases}$ in the interval $(-2\pi, 2\pi)$ is equal to :

A. 1
B. 3
C. 5
D. 7

**Answer:** C

<details><summary>Solution</summary>

First check continuity at $x=0$:

$\lim _{x \rightarrow 0}\left|\frac{\sin x}{x}\right|=1=f(0) \rightarrow f(x)$ is continuous

For $x \neq 0$, write $g(x)=\frac{\sin x}{x}$. Then

Now $\frac{d}{d x}\left(\frac{\sin x}{x}\right)=\frac{x \cos x-\sin x}{x^2}$

To find critical points, we look for points in $(-2\pi,2\pi)$ where either $f'(x)=0$ or $f'(x)$ does not exist.

At points where $\frac{\sin x}{x} \neq 0$, the absolute value does not create a corner, so we can use $g'(x)=0$ to get stationary points:

$\Rightarrow \mathrm{f}^{\prime}(\mathrm{x})=0 \Rightarrow \tan \mathrm{x}=\mathrm{x}$

The equation $\tan x=x$ has 3 solutions in $(-2\pi,2\pi)$ (one is $x=0$, and one each in $(\pi, \tfrac{3\pi}{2})$ and $(-\tfrac{3\pi}{2},-\pi)$):

![](https://app-content.cdn.examgoal.net/image/6y3zli1mp02hii1/4f45a6f5-ae4a-4062-a48d-ee8c60e3ad9d/89605d90-4c98-11f1-9864-53d65aa0ef81/file-6y3zli1mp02hii2.png)

Next, $f'(x)$ does not exist at the zeros of $\left|\frac{\sin x}{x}\right|$, because $|\,\cdot\,|$ creates a sharp corner when the inside changes sign. Here $\sin x=0$ gives $x=\pm \pi$ (and $\pm 2\pi$ etc.). In the open interval $(-2\pi,2\pi)$, only $x=-\pi$ and $x=\pi$ lie inside.

So we have $3$ critical points from $\tan x=x$, and $2$ more critical points where $f'(x)$ does not exist at $x=-\pi,\pi$.

total 5 points

</details>

---

### Q6. (JEE MAIN 2026 · medium)

Consider the following three statements for the function $f:(0, \infty) \rightarrow \mathbb{R}$ defined by $f(x)=\left|\log _e x\right|-|x-1|$ :

(I) $f$ is differentiable at all $x>0$.

(II) $f$ is increasing in $(0,1)$.

(III) $f$ is decreasing in $(1, \infty)$.

Then.

A. Only (I) is TRUE.
B. Only (I) and (III) are TRUE.
C. Only (II) and (III) are TRUE.
D. All (I), (II) and (III) are TRUE.

**Answer:** B

<details><summary>Solution</summary>

**Step 1: Write $f(x)$ without absolute values for different intervals**

When $x \geq 1$, $\ln x$ is positive and $x - 1$ is also positive. So:

$$ f(x) = |\ln x| - |x-1| = \ln x - (x - 1) = \ln x - x + 1 $$

for $x \geq 1$.

When $0 

$$ f(x) = |\ln x| - |x-1| = -\ln x - (-(x - 1)) = -\ln x + x - 1 $$

for $0 So we can write:

$$ f(x) =   \begin{cases}     \ln x - x + 1 & \text{for } x \geq 1 \\\\      -\ln x + x - 1 & \text{for } 0 **Step 2: Find the derivative $f'(x)$ in both cases**

For $x \geq 1,$

$$ f'(x) = \frac{d}{dx} (\ln x - x + 1) = \frac{1}{x} - 1 $$

For $0 

$$ f'(x) = \frac{d}{dx} (-\ln x + x - 1) = -\frac{1}{x} + 1 $$

So,

$$ f'(x) =   \begin{cases}     \frac{1}{x} - 1 & \text{for } x \geq 1 \\\\      -\frac{1}{x} + 1 & \text{for } 0 **Step 3: Check differentiability at $x = 1$**

From the left of $x = 1$:

$$ f'(1^-) = -\frac{1}{1} + 1 = 0 $$

From the right of $x = 1$:

$$ f'(1^+) = \frac{1}{1} - 1 = 0 $$

Both one-sided derivatives are equal. So $f(x)$ is differentiable at $x = 1$.

Since the formulas for $f'(x)$ are valid everywhere for $x > 0$, $f(x)$ is differentiable for all $x > 0$.

**Step 4: Check if $f(x)$ is increasing or decreasing**

For $x > 1$:

$$ f'(x) = \frac{1}{x} - 1 $$

Since $x > 1$, $\frac{1}{x}  1$.

For $0  1$, so $-\frac{1}{x} + 1 **Step 5: Check the statements**

(I) $f$ is differentiable at all $x > 0$: **True**

(II) $f$ is increasing in $(0, 1)$: **False**

(III) $f$ is decreasing in $(1, \infty)$: **True**

So only statements (I) and (III) are correct.

</details>

---

### Q7. (JEE MAIN 2026 · medium)

The least value of $\left(\cos ^2 \theta-6 \sin \theta \cos \theta+3 \sin ^2 \theta+2\right)$ is

A. $4-\sqrt{10}$
B. -1
C. $4+\sqrt{10}$
D. 1

**Answer:** A

<details><summary>Solution</summary>

$\begin{aligned} & f(\theta)=\cos ^2 \theta-6 \sin \theta \cos \theta+3 \sin ^2 \theta+2 \\ & f(\theta)=\frac{1+\cos 2 \theta}{2}-3 \sin 2 \theta+3\left(\frac{1-\cos 2 \theta}{2}\right)+2 \\ & f(\theta)=\frac{1}{2}+\frac{\cos 2 \theta}{2}-3 \sin 2 \theta+\frac{3}{2}-\frac{3 \cos 2 \theta}{2}+2 \\ & f(\theta)=4-\cos 2 \theta-3 \sin 2 \theta \\ & f(\theta)=4-(\cos 2 \theta+3 \sin 2 \theta) \\ & \text { Let } g(\theta)=\cos 2 \theta+3 \sin 2 \theta\end{aligned}$

The expression $a \cos \alpha+b \sin \alpha$ has a range of $\left[-\sqrt{a^2+b^2}, \sqrt{a^2+b^2}\right]$.

$$ \begin{aligned} & -\sqrt{1^2+3^2} \leq g(\theta) \leq \sqrt{1^2+3^2} \\ & -\sqrt{10} \leq g(\theta) \leq \sqrt{10} \end{aligned} $$

For least value of $f(\theta)$

$$ \begin{aligned} & f(\theta)=4-(\max \text { value of } g(\theta)) \\ & f(\theta)=4-\sqrt{10} \end{aligned} $$

So, least value is $4-\sqrt{10}$

</details>

---

### Q8. (JEE MAIN 2026 · medium)

Let $\alpha$ and $\beta$ respectively be the maximum and the minimum values of the function $f(\theta)=4\left(\sin ^4\left(\frac{7 \pi}{2}-\theta\right)+\sin ^4(11 \pi+\theta)\right)-2\left(\sin ^6\left(\frac{3 \pi}{2}-\theta\right)+\sin ^6(9 \pi-\theta)\right), \theta \in \mathbf{R}$.

Then $\alpha+2 \beta$ is equal to :

A. 6
B. 5
C. 4
D. 3

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & f(\theta)=4\left(\sin ^{-1}\left(\frac{7 \pi}{2}-\theta\right)+\sin ^4(11 \pi+\theta)\right) \\ & \quad-2\left(\sin ^6\left(\frac{3 \pi}{2}-\theta\right)+\sin ^6(9 \pi-\theta)\right) \\ & =4\left(\cos ^4 \theta+\sin ^4 \theta \cos ^2 \theta\right)-2\left(\cos ^2 \theta+\sin ^6 \theta\right) \\ & =4\left(1-2 \sin ^2 \theta \cos ^2 \theta\right) \\ & \quad-2(1)\left(\sin ^4 \theta+\cos ^4 \theta-\sin ^2 \theta \cos ^2 \theta\right) \\ & =4-8 \sin ^2 \theta \cos ^2 \theta-2\left(1-3 \sin ^2 \theta \cos ^2 \theta\right) \\ & =2-2 \sin ^2 \theta \cos ^2 \theta \\ & =2-\frac{(\sin 2 \theta)^2}{2} \\ & f(\theta)_{\max }=2=\alpha \quad f(\theta)_{\min }=2-\frac{1}{2}=\frac{3}{2}=\beta \\ & \alpha+2 \beta=2+3=5 \end{aligned} $$

</details>

---

### Q9. (JEE MAIN 2026 · medium)

Let $f(x)=x^{2025}-x^{2000}, x \in[0,1]$ and the minimum value of the function $f(x)$ in the interval $[0,1]$ be $(80)^{80}(n)^{-81}$. Then $n$ is equal to

A. -40
B. -41
C. -80
D. -81

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & f(x)=x^{2025}-x^{2000} ; x \in[0,1] \\ & f^{\prime}(x)=2025 x^{2024}-200 x^{1999} \\ & =x^{1999}\left(2025 x^5-2000\right) \\ & f^{\prime}(x)=0 \Rightarrow x^5=\frac{80}{81} \\ & f(x)=\left(x^5\right)^{81}-\left(x^5\right)^{80} \\ & =\left(\frac{80}{81}\right)^{81}-\left(\frac{80}{81}\right)^{80} \\ & =\left(\frac{80}{81}\right)^{80}\left(-\frac{1}{81}\right) \\ & =(80)^{80}(-81)^{-81} \end{aligned} $$

</details>

---

### Q10. (JEE MAIN 2026 · hard)

Let $f : \mathbb{R} \rightarrow \mathbb{R}$ be a twice differentiable function such that $f''(x) > 0$ for all $x \in \mathbb{R}$ and $f'(a-1) = 0$, where $a$ is a real number.

 Let $g(x) = f(\tan^2 x - 2 \tan x + a),\ 0 Consider the following two statements:

(I) g is increasing in $\left(0, \frac{\pi}{4}\right)$

(II) g is decreasing in $\left(\frac{\pi}{4}, \frac{\pi}{2}\right)$

Then,

A. Both (I) and (II) are True
B. Neither (I) nor (II) is True
C. Only (I) is True
D. Only (II) is True

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} g(x) & =f\left((\tan x-1)^2+a-1\right) \\ g^{\prime}(x) & =f^{\prime}\left((\tan x-1)^2+a-1\right) \cdot 2(\tan x-1) \cdot \sec ^2 x . \,\,\,\,\,\,\,\,...(i)\end{aligned} $$

Given $f^{\prime \prime}(x)>0 \quad \forall x \in R$

$\therefore f^{\prime}(x)$ is increasing function

Case (i) $0$$ \begin{aligned} & 0  1 \\ & -1f^{\prime}(a-1)=0 \end{aligned} $$

From (i) $g^{\prime}(x)=(+)(-)(+)=-v e$

$g(x)$ is decreasing in $\left(0, \frac{\pi}{4}\right)$

Similarly we can prove that $g(x)$ is increasing in $\left(\frac{\pi}{4}, \frac{\pi}{2}\right)$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Let $(2 \alpha, \alpha)$ be the largest interval in which the function $f(t)=\frac{|t+1|}{t^2}, t2$, is $\_\_\_\_$


**Answer:** 4

<details><summary>Solution</summary>

$\begin{aligned} & f(t)=\frac{|t+1|}{t^2}, t$f(t)= \begin{cases}-\left(\frac{t+1}{t^2}\right), & t \leq-1 \\ \frac{t+1}{t^2}, & -1 $f^{\prime}(t)= \begin{cases}\frac{t+2}{t^3}, & t If $troots is $t=-2$

for $t \in(-2,-1), f^{\prime}(t)$t \in(-\infty,-2), f^{\prime}(t)>0$, Increasing interval

If $t \in(-1,0), f^{\prime}(t)=-\left(\frac{t+2}{t^3}\right)$

$f^{\prime}(t)>0$

so $t \in(-1,0)$ is increasing interval.

It is given that $(2 \alpha, \alpha)$ is the largest interval in which $f(t)$ is decreasing matches with $t \in (-2,-1)$.

so, $\alpha=-1$.

now, $g(x)=2 \log _e(x-2)+\alpha x^2+4 x-\alpha, x>2$

substitute $\alpha=-1$

$$ g(x)=2 \log _e(x-2)-x^2+4 x+1, x>2 $$

$$\Rightarrow $$ $g^{\prime}(x)=2 \cdot \frac{1}{x-2}-2 x+4$

$=\frac{2-2 x(x-2)+4(x-2)}{(x-2)}=\frac{-2 x^2+8 x-6}{x-2}$

$$ =\frac{-2\left(x^2-4 x+3\right)}{x-2}=\frac{-2(x-3)(x-1)}{(x-2)} $$

roots of $g^{\prime}(x)$ for $x>2$ is 3

$$ g^{\prime}\left(3^{-}\right)=\text {positive, } g^{\prime}\left(3^{+}\right)=- \text {ve } $$

so sign of $g^{\prime}(x)$ changing positive to negative about $x=3$. so $x=3$ is point of local maxima calculating local maximum value

$$ g(3)=2 \log _e(3-2)-(3)^2+4(3)+1 $$

$$ \begin{aligned} & =2 \times \log _e 1-9+12+1 \\\\ & =2 \times 0+4=4 \end{aligned} $$

The local maximum value is 4 .

</details>

---

### Q12. (JEE MAIN 2026 · medium)

Let $f: \mathbf{R} \rightarrow \mathbf{R}$ be a twice differentiable function such that the quadratic equation $f(x) \mathrm{m}^2-2 f^{\prime}(x) \mathrm{m}+f^{\prime \prime}(x)=0$ in m , has two equal roots for every $x \in \mathbf{R}$. If $f(0)=1, f^{\prime}(0)=2$, and ( $\alpha, \beta$ ) is the largest interval in which the function $f\left(\log _{\mathrm{e}} x-x\right)$ is increasing, then $\alpha+\beta$ is equal to

$\_\_\_\_$ .


**Answer:** 1

<details><summary>Solution</summary>

For equal roots, discriminant is 0 .

$$ 4\left(f^{\prime}(x)\right)^2-4(f(x))\left(f^{\prime \prime}(x)\right)=0 $$

Let $y=f(x)$

$$ \begin{aligned} & \left(y^{\prime}\right)^2=y y^{\prime \prime} \\ & \Rightarrow \frac{y^{\prime}}{y}=\frac{y^{\prime \prime}}{y^{\prime}} \end{aligned} $$

$$ \begin{array}{r} \Rightarrow \ln |y|=\ln \left|y^{\prime}\right|+\ln K \\ \ln (1)=\ln |2|+\ln (K) \Rightarrow \\ \ln K=-\ln 2 \end{array} $$

$$ \begin{aligned} & \Rightarrow \quad \ln |y|=\ln \left|y^{\prime}\right|-\ln 2 \\ & \Rightarrow \quad \ln \left|\frac{y}{y^{\prime}}\right|=-\ln 2=\ln \left(\frac{1}{2}\right) \\ & \Rightarrow \quad 2 y=y^{\prime} \\ & \Rightarrow \quad 2=\left|\frac{y^{\prime}}{y}\right| \Rightarrow 2 x=\ln |y|+\ln \lambda \\ & \quad 0=\ln |1|+\ln \lambda \\ & \Rightarrow \quad \ln \lambda=0 \\ & \Rightarrow \quad \ln |y|=2 x \\ & y=e^{2 x} \end{aligned} $$

$$ \begin{aligned} &\begin{aligned} & f^{(\ln x-x)}=e^{2(\ln x-x)}=e^{2\left(\ln x^2-2 x\right)} \\ & =\frac{x^2}{e^{2 x}} \end{aligned}\\ &\text { The function } \frac{x^2}{e^{2 x}} \text { is increasing in }(0,1)\\ &\Rightarrow \alpha+\beta=1 \end{aligned} $$

</details>

---

### Q13. (JEE ADVANCED 2026 · hard)

Let $\mathbb{R}$ denote the set of all real numbers. Consider the polynomial function $f: \mathbb{R} \rightarrow \mathbb{R}$ defined by

$$ f(x)=\frac{d^{10}}{d x^{10}}\left(\left(x^2-1\right)^{10}\right), \quad \text { for all } x \in \mathbb{R} $$

Here $\frac{d^{10}}{d x^{10}}\left(\left(x^2-1\right)^{10}\right)$ is the $10^{\text {th }}$ order derivative of the function $\left(x^2-1\right)^{10}$.

Then which of the following statements is (are) TRUE ?

A. The coefficient of $x^8$ in the polynomial $f(x)$ is $(-10)\left( \frac{18!}{8!} \right)$
B. The value of $f(1) + f(-1)$ is equal to $10! \cdot 2^{11}$
C. The degree of the polynomial $f(x)$ is $10$
D. The constant term of the polynomial $f(x)$ is $- \left( \frac{10!}{5!} \right)$

**Answer:** A

<details><summary>Solution</summary>

Let us first expand the given function:

$$ g(x) = (x^2 - 1)^{10} $$

Using the binomial theorem, we get:

$$ g(x) = {^{10}C_0}x^{20} - {^{10}C_1}x^{18} + {^{10}C_2}x^{16} - \cdots + (-1)^{10}{^{10}C_{10}} $$

Now, the function is defined as:

$$ f(x) = \frac{d^{10}}{dx^{10}} \left( (x^2 - 1)^{10} \right) $$

This means we need to take the 10th derivative of each term of $ g(x) $. When we differentiate $ x^{20}, x^{18}, \ldots $ ten times, their powers will reduce by 10 at each differentiation step. Hence:

$$ f(x) = {^{10}C_0} (20 \cdot 19 \cdot \ldots \cdot 11)x^{10} - {^{10}C_1}(18 \cdot 17 \cdot \ldots \cdot 9)x^8 + {^{10}C_2}(16 \cdot 15 \cdot \ldots \cdot 7)x^6 - \cdots - {^{10}C_5}(10 \cdot 9 \cdot 8 \cdots 1) $$

**(A)** The coefficient of $ x^8 $ is obtained from the second term:

$$ \text{Coefficient of } x^8 = (-1)^{1} {^{10}C_1} \frac{18!}{8!} = (-10)\left( \frac{18!}{8!} \right) $$

**(B)** Since $ g(x) = (x^2 - 1)^{10} $ is an even function, its even-order derivatives (like the 10th derivative) are also even. Therefore,

$$ f(1) = f(-1) $$

The sum can be written as:

$$ \begin{aligned}  f(1) + f(-1) &= 2\left[ \frac{20!}{10!} - {^{10}C_1}\frac{18!}{8!} + {^{10}C_2}\frac{16!}{6!} - {^{10}C_3}\frac{14!}{4!} + {^{10}C_4}\frac{12!}{2!} - {^{10}C_5}(10!) \right] \\ &= 2 \times 10! \left[ {^{10}C_0}{^{20}C_{10}} - {^{10}C_1}{^{18}C_{10}} + {^{10}C_2}{^{16}C_{10}} - {^{10}C_3}{^{14}C_{10}} + {^{10}C_4}{^{12}C_{10}} - {^{10}C_5}{^{10}C_{10}} \right] \end{aligned} $$

This expression equals twice the coefficient of $ x^{10} $ in $ ((1 + x)^2 - 1)^{10} $. Hence:

$$ f(1) + f(-1) = 10! \times 2^{11} $$

**(C)** After differentiating $ (x^2 - 1)^{10} $ ten times, the highest power of $ x $ left is $ x^{10} $. Therefore,

$$ \text{Degree of } f(x) = 10 $$

**(D)** The constant term comes from the last term where the power of $ x $ becomes zero after the 10th derivative, which is:

$$ \text{Constant term} = \frac{ - (10!)^2 }{ 5! \times 5! } $$

</details>

---

### Q14. (JEE ADVANCED 2026 · medium)

Consider the function **$f : (0, \infty) \to (-\infty, \infty)$** given by 

$f(x) = \sqrt{x} \log_e(x) - x + 1$.

Then which one of the following statements is TRUE?

A. The derivative of the function $f$ is decreasing in the interval $(0, 1)$
B. The function $f$ has a local maximum at some point $a \in (0, \infty)$
C. The function $f$ has a local minimum at some point $b \in (0, \infty)$
D. The function $f$ has **NEITHER** a point of local maximum **NOR** a point of local minimum in the interval $(0, \infty)$

**Answer:** D

<details><summary>Solution</summary>

We are given the function:

$$f(x)= \sqrt{x}\ln x - x + 1$$

To find where the function increases or decreases, we take the derivative:

$$f'(x)=\frac{1}{\sqrt{x}}+\frac{\ln x}{2\sqrt{x}}-1$$

$$f'(x)=\frac{2+\ln x-2\sqrt{x}}{2\sqrt{x}}$$

$$f'(x)=\frac{\ln x+2}{2\sqrt{x}}-1$$

The second derivative tells us how the slope is changing:

$$f''(x)=\frac{\left(\frac{1}{x}\right)(2\sqrt{x})-(\ln x+2)\left(\frac{1}{\sqrt{x}}\right)}{4x}$$

$$f''(x)=-\frac{\ln x}{4x\sqrt{x}}$$

For $ x \in (0,1) $, $ \ln x $$f''(x) > 0$$

This means $ f'(x) $ is increasing in $ (0,1) $.

$$\frac{\ln x + 2}{2\sqrt{x}} - 1 = 0$$

$$\Rightarrow \ln x + 2 = 2\sqrt{x}$$

Rearranging, we define:

$$g(x) = 2\sqrt{x} - \ln x - 2$$

$$g'(x) = \frac{1}{\sqrt{x}} - \frac{1}{x} = \frac{\sqrt{x} - 1}{x}$$

So, $ g'(x) = 0 $ when $ x = 1 $.

For $ x  1 $, $ g'(x) > 0 $ (increasing).

Thus, minimum value of $ g(x) $ occurs at $ x = 1 $.

At $ x = 1 $, $ g(1) = 2(1) - \ln(1) - 2 = 0 $.

Hence, $ g(x) \geq 0 $ for all $ x > 0 $.

$$f'(x) = -\frac{g(x)}{2\sqrt{x}}$$

Since $ g(x) \geq 0 $, we get $ f'(x) \leq 0 $ for all $ x > 0 $.

$ f'(x) = 0 $ only when $ x = 1 $.

The derivative $ f'(x) $ is negative everywhere except at $ x = 1 $ where it is zero. However, the sign of the derivative does not change around $ x = 1 $.

Therefore, the function $ f(x) $ is strictly decreasing throughout its domain, and the tangent at $ x = 1 $ is horizontal but not a turning point.

Hence, the function has no local maximum or minimum.

</details>

---

### Q15. (JEE MAIN 2025 · medium)

$$
\text { If } y(x)=\left|\begin{array}{ccc}
\sin x & \cos x & \sin x+\cos x+1 \\
27 & 28 & 27 \\
1 & 1 & 1
\end{array}\right|, x \in \mathbb{R} \text {, then } \frac{d^2 y}{d x^2}+y \text { is equal to }
$$

A. 28
B. 27
C. -1
D. 1

**Answer:** C

<details><summary>Solution</summary>

To solve for $ y(x) $, we start with the determinant of the given matrix:

$ \begin{vmatrix} \sin x & \cos x & \sin x + \cos x + 1 \\ 27 & 28 & 27 \\ 1 & 1 & 1  \end{vmatrix} $

Using the formula for a $3 \times 3$ determinant, we expand along the first row:

$ f(x) = \sin x \cdot \begin{vmatrix} 28 & 27 \\ 1 & 1 \end{vmatrix} - \cos x \cdot \begin{vmatrix} 27 & 27 \\ 1 & 1 \end{vmatrix} + (\sin x + \cos x + 1) \cdot \begin{vmatrix} 27 & 28 \\ 1 & 1 \end{vmatrix} $

Calculating the smaller $2 \times 2$ determinants:

$ \begin{vmatrix} 28 & 27 \\ 1 & 1 \end{vmatrix} = 28 \cdot 1 - 27 \cdot 1 = 1 $

$ \begin{vmatrix} 27 & 27 \\ 1 & 1 \end{vmatrix} = 27 \cdot 1 - 27 \cdot 1 = 0 $

$ \begin{vmatrix} 27 & 28 \\ 1 & 1 \end{vmatrix} = 27 \cdot 1 - 28 \cdot 1 = -1 $

Substituting these into the determinant calculation gives:

$ f(x) = \sin x \cdot 1 - \cos x \cdot 0 + (\sin x + \cos x + 1) \cdot (-1) $

$ f(x) = \sin x - (\sin x + \cos x + 1) $

$ f(x) = \sin x - \sin x - \cos x - 1 $

$ f(x) = -\cos x - 1 $

Now, calculate the derivatives:

First derivative $ f'(x) $:

$   f'(x) = \frac{d}{dx}(-\cos x - 1) = \sin x   $

Second derivative $ \frac{d^2 f}{dx^2} $:

$   \frac{d^2 f}{dx^2} = \frac{d}{dx}(\sin x) = \cos x   $

Finally, compute $ \frac{d^2 y}{dx^2} + y $:

$ \frac{d^2 f}{dx^2} + f(x) = \cos x - \cos x - 1 = -1 $

Thus, $ \frac{d^2 y}{dx^2} + y $ is equal to $-1$.

</details>

---

### Q16. (JEE MAIN 2025 · medium)

Let $f: \mathbf{R} \rightarrow \mathbf{R}$ be a twice differentiable function such that $(\sin x \cos y)(f(2 x+2 y)-f(2 x-2 y))=(\cos x \sin y)(f(2 x+2 y)+f(2 x-2 y))$, for all $x, y \in \mathbf{R}$.
If $f^{\prime}(0)=\frac{1}{2}$, then the value of $24 f^{\prime \prime}\left(\frac{5 \pi}{3}\right)$ is :

A. 2
B. 3
C. $-$3
D. $-$2

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \sin (x-y) f(2 x+2 y)=f(2 x-2 y) \sin (x+y) \\
& \frac{f(2 x+2 y)}{\sin (x+y)}=\frac{f(2 x-2 y)}{\sin (x-y)}=k(\text { say }) \\
& f(2 x+2 y)=k \sin (x+y) \\
& f(2 x)=5 \sin x \quad(\because y=0) \\
& f(x)=k \sin \frac{x}{2} \\
& f^{\prime}(x)=\frac{k}{2} \cos \frac{x}{2} \\
& f^{\prime}(0)=\frac{1}{2} \Rightarrow k=1 \\
& f(x)=\sin \frac{x}{2} \Rightarrow f^{\prime}(x)=\frac{1}{2} \cos \frac{x}{2} \\
& f^{\prime \prime}(x)=-\frac{1}{4} \sin \frac{x}{2} \\
& 24 f^{\prime \prime}\left(\frac{5 \pi}{3}\right)=-3
\end{aligned}$$

</details>

---

### Q17. (JEE MAIN 2025 · medium)

Let $f:(0, \infty) \rightarrow \mathbf{R}$ be a function which is differentiable at all points of its domain and satisfies the condition $x^2 f^{\prime}(x)=2 x f(x)+3$, with $f(1)=4$. Then $2 f(2)$ is equal to :

A. 19
B. 23
C. 29
D. 39

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& x^2 f^{\prime}(x)-2 x f(x)=3 \\
& \left(\frac{x^2 f^{\prime}(x)-2 x f(x)}{\left(x^2\right)^2}\right)=\frac{3}{\left(x^2\right)^2} \\
& \Rightarrow \frac{d}{d x}\left(\frac{f(x)}{x^2}\right)=\frac{3}{x^4}
\end{aligned}$$

Integrating both sides

$$\begin{aligned}
& \frac{\mathrm{f}(\mathrm{x})}{\mathrm{x}^2}=-\frac{1}{\mathrm{x}^3}+\mathrm{C} \\
& \mathrm{f}(\mathrm{x})=-\frac{1}{\mathrm{x}}+\mathrm{Cx}^2 \\
& \text { put } \mathrm{x}=1 \\
& 4=-1+\mathrm{C} \Rightarrow \mathrm{C}=5 \\
& \mathrm{f}(\mathrm{x})=-\frac{1}{\mathrm{x}}+5 \mathrm{x}^2
\end{aligned}$$

Now $2 \times f(2)=2 \times\left[-\frac{1}{2}+5 \times 2^2\right]$

$$=39$$

</details>

---

### Q18. (JEE MAIN 2025 · medium)

Let $f: \mathbf{R} \rightarrow \mathbf{R}$ be a thrice differentiable odd function satisfying $f^{\prime}(x) \geq 0, f^{\prime\prime}(x)=f(x), f(0)=0, f^{\prime}(0)=3$. Then $9 f\left(\log _e 3\right)$ is equal to __________ .


**Answer:** 36

<details><summary>Solution</summary>

$$\begin{aligned}
&f^{\prime}(x) \geq 0, f^{\prime \prime}(x)=f(x)\\
&\text { Second order differential equation }
\end{aligned}$$

$$\begin{aligned}
& f(x)=A e^x+B e^{-x} \\
& f(0)=0 \Rightarrow A=-B \\
& \Rightarrow f(x)=A\left(e^x-e^{-x}\right) \\
& f^{\prime}(x)=A e^x+A e^{-x}=A\left(e^x+e^{-x}\right) \\
& f^{\prime}(0)=3=A\left(e^0+e^{-0}\right)=2 A \Rightarrow A=\frac{3}{2} \\
& f(x)=\frac{3}{2}\left(e^x-e^{-x}\right) \\
& \text { If }(\ln 3)=\frac{27}{2}\left(e^{\ln 3}-e^{-\ln 3}\right)=\frac{27}{2}\left(3-\frac{1}{3}\right)=\frac{27}{2} \cdot \frac{8}{3} \\
& =36
\end{aligned}$$

</details>

---

### Q19. (JEE MAIN 2025 · medium)

Let the function $ f(x) = \frac{x}{3} + \frac{3}{x} + 3, x \neq 0 $ be strictly increasing in $(-\infty, \alpha_1) \cup (\alpha_2, \infty)$ and strictly decreasing in $(\alpha_3, \alpha_4) \cup (\alpha_4, \alpha_5)$. Then $ \sum\limits_{i=1}^{5} \alpha_i^2 $ is equal to

A. 48
B. 40
C. 36
D. 28

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
\mathrm{f}(\mathrm{x}) & =\frac{\mathrm{x}}{3}+\frac{3}{\mathrm{x}}+3, \mathrm{x} \neq 0 \\
\mathrm{f}^{\prime}(\mathrm{x}) & =\frac{1}{3}-\frac{3}{\mathrm{x}^2}=0 \quad \Rightarrow \mathrm{x}= \pm 3 \\
\mathrm{f}^{\prime}(\mathrm{x}) & =\frac{\mathrm{x}^2-3}{3 \mathrm{x}^2} \\
\mathrm{f}^{\prime}(\mathrm{x}) & >0 \forall(-\infty,-3) \cup(3, \infty) \rightarrow \text { increasing } \\
\mathrm{f}^{\prime}(\mathrm{x}) & <0 \forall(-3,0) \cup(0,3) \rightarrow \text { decreasing } \\
\sum_{\mathrm{i}=1}^5 \alpha_{\mathrm{i}}^2 & =(-3)^2+(3)^2+(-3)^2+(0)^2+(3)^2 \\
& =36
\end{aligned}$$

</details>

---

### Q20. (JEE MAIN 2025 · medium)

Let **f : ℝ $$ \to $$ ℝ** be a polynomial function of degree four having extreme values at **x = 4** and **x = 5**. If $ \lim\limits_{x \to 0} \frac{f(x)}{x^2} = 5 $, then **f(2)** is equal to :

A. 8
B. 10
C. 12
D. 14

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{x \rightarrow 0} \frac{f(x)}{x^2}=5 \\
& \lim _{x \rightarrow 0} \frac{\left.a x^4+b x^3+c x^2+d x+e\right)}{x^2}=5 \\
& c=5 \text { and } d=e=0 \\
& f(x)=a x^4+b x^3+5 x^2 \\
& f^{\prime}(x)=4 a x^3+3 b x^2+10 x \\
& =x\left(4 a x^2+3 b x+10\right)
\end{aligned}$$

has extremes at 4 and so $f^{\prime}(4)=0 \& f^{\prime}(5)=0$

so $\mathrm{a}=\frac{1}{8} \& \mathrm{~b}=\frac{-3}{2}$

so $f(2)=\frac{1}{8} \times 2^4-\frac{3}{2} \times 2^3+5 \times 2^2$

$$=2-12+20=10$$

</details>

---

### Q21. (JEE MAIN 2025 · hard)

Let $x=-1$ and $x=2$ be the critical points of the function $f(x)=x^3+a x^2+b \log _{\mathrm{e}}|x|+1, x \neq 0$.
Let $m$ and M respectively be the absolute minimum and the absolute maximum values of $f$ in the interval $\left[-2,-\frac{1}{2}\right]$. Then $|\mathrm{M}+m|$ is equal to
$\left(\right.$ Take $\left.\log _{\mathrm{e}} 2=0.7\right):$

A. 21.1
B. 19.8
C. 22.1
D. 20.9

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9kzw7c3/4e2add94-1d03-4ae5-959c-0e4f224999ab/66139730-1b57-11f0-9511-1dff36e0d350/file-jaoe38c1m9kzw7c4.png)

$\left.\begin{array}{c}3-2 a-b=0 \\ 12+4 a+\frac{b}{2}=0\end{array}\right\} \begin{aligned} & a=\frac{-9}{2} \\ & b=12\end{aligned}$

$$\begin{aligned}
& \therefore f(x)=x^3-\frac{9}{2} x^2+12 \ln |x|+1 \\
& f(-1)=-1-\frac{9}{2}+1=-\frac{9}{2}=-4.5 \\
& f(-2)=-8-18+12 \ln 2+1 \\
& \quad=-25+12 \ln 2=-16.6 \\
& f\left(-\frac{1}{2}\right)=-\frac{1}{8}-\frac{9}{8}+12 \ln \left(\frac{1}{2}\right)+1=-8.5 \\
& |M+m|=|-16.6-4.5|=21.1
\end{aligned}$$

</details>

---

### Q22. (JEE MAIN 2025 · medium)

Let $\mathrm{a}>0$. If the function $f(x)=6 x^3-45 \mathrm{a} x^2+108 \mathrm{a}^2 x+1$ attains its local maximum and minimum values at the points $x_1$ and $x_2$ respectively such that $x_1 x_2=54$, then $\mathrm{a}+x_1+x_2$ is equal to :

A. 15
B. 13
C. 24
D. 18

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
&f(x)=6 x^3-45 a x^2+108 a^2 x+1\\
&\text { For maxima or minima } f^{\prime}(x)=0
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9rtxz4o/b8ef9aff-e668-4ba4-85bb-7cbb173dbabe/9d207980-1f19-11f0-9588-0d31893f02ea/file-jaoe38c1m9rtxz4p.png)

$$\begin{aligned}
& x_1 x_2=\frac{108 a^2}{18}=54 \\
& \Rightarrow a^2=9 \Rightarrow a=3 \\
& \text { Now, } a+x_1+x_2=3+\frac{90}{6}=3+15=18
\end{aligned}$$

</details>

---

### Q23. (JEE MAIN 2025 · medium)

The shortest distance between the curves $y^2=8 x$ and $x^2+y^2+12 y+35=0$ is:

A. $2 \sqrt{3}-1$
B. $2 \sqrt{2}-1$
C. $3 \sqrt{2}-1$
D. $\sqrt{2}$

**Answer:** B

<details><summary>Solution</summary>

**Equation of the Normal to the Parabola:**

The equation for the normal to the parabola $ y^2 = 8x $ can be expressed as:

$    y = mx - 2am - am^3 \quad \text{where } a = 2    $

Simplifying, we have:

$    y = mx - 4m - 2m^3    $

**Center and Radius of the Circle:**

The given second equation $ x^2 + y^2 + 12y + 35 = 0 $ can be rewritten to find the center and radius of the circle:

Rewrite it as $ x^2 + (y + 6)^2 = 1 $.

Thus, the center of the circle is $ C(0, -6) $ and the radius $ r = 1 $.

**Finding the Slope of the Normal:**

To find the point $ P $ on the parabola where the normal meets, equate:

$    -6 = -4m - 2m^3    $

Solving for $ m $ gives:

$    m = 1    $

**Determine Point $ P $ on the Parabola:**

Substituting $ m = 1 $ back to find $ P \left( am^2, -2am \right) $:

$    P(2, -4)    $

**Calculate the Shortest Distance:**

The shortest distance from point $ P(2, -4) $ to the center $ C(0, -6) $ minus the radius is:

$    CP - r = \sqrt{(2 - 0)^2 + (-4 + 6)^2} - 1 = \sqrt{4 + 4} - 1    $

$    = \sqrt{8} - 1 = 2\sqrt{2} - 1    $

Thus, the shortest distance between the given curves is $ 2\sqrt{2} - 1 $.

</details>

---

### Q24. (JEE MAIN 2025 · medium)

Let $f: \mathrm{R} \rightarrow \mathrm{R}$ be a function defined by $f(x)=||x+2|-2| x \|$. If $m$ is the number of points of local minima and $n$ is the number of points of local maxima of $f$, then $m+n$ is

A. 3
B. 4
C. 2
D. 5

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\left\{\begin{array}{cc}
|-x-2+2 x| & x \leq-2 \\
|x+2+2 x| & -2 \leq x \leq 0 \\
|x+2-2 x| & x \geq 0
\end{array}\right. \\
& f(x)=\left\{\begin{array}{lc}
|-x-2+2 x| & x \leq-2 \\
|x+2+2 x| & -2 \leq x \leq 0 \\
|x+2-2 x| & x \geq 0
\end{array}\right. \\
& f(x)=\left\{\begin{array}{cc}
|x-2| & x \leq-2 \\
|3 x+2| & -2< x \leq 0 \\
|2-x| & x>0
\end{array}\right.
\end{aligned}$$

$$\begin{gathered}
f(x)=\left\{\begin{array}{cc}
2-x & x \leq-2 \\
-3 x-2 & -2< x \leq-\frac{2}{3} \\
3 x+2 & -\frac{2}{3}< x \leq 0
\end{array}\right. \\
f(x)=\left\{\begin{array}{cc}
2-x & x \leq-2 \\
-3 x-2 & -2< x \leq-\frac{2}{3} \\
3 x+2 & -\frac{2}{3}< x \leq 0 \\
2-x & 0< x<2 \\
x-2 & x \geq 2
\end{array}\right.
\end{gathered}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9z89jqk/08da29cc-a398-45e7-a7b1-d58e3ccafd4b/1b4cf6c0-232b-11f0-99e8-5f2c09d57200/file-jaoe38c1m9z89jql.png)

$$\begin{aligned}
& \text { No. of maxima }=1 \\
& \text { No. of minima }=2 \\
& m=2 \\
& n=1 \\
& m+n=3
\end{aligned}$$

</details>

---

### Q25. (JEE MAIN 2025 · medium)

If the function $f(x)=2 x^3-9 a x^2+12 \mathrm{a}^2 x+1$, where $\mathrm{a}>0$, attains its local maximum and local minimum values at p and q , respectively, such that $\mathrm{p}^2=\mathrm{q}$, then $f(3)$ is equal to :

A. 55
B. 37
C. 10
D. 23

**Answer:** B

<details><summary>Solution</summary>

To determine the value of $ f(3) $ for the function $ f(x) = 2x^3 - 9ax^2 + 12a^2x + 1 $, where $ a > 0 $, we follow these steps:

First, find the critical points by setting the derivative equal to zero:

$ f'(x) = 6x^2 - 18ax + 12a^2 = 0 $

Factoring gives:

$ 6(x - a)(x - 2a) = 0 $

Thus, the critical points are $ x = a $ and $ x = 2a $.

$ x = a $ corresponds to a local maximum.

$ x = 2a $ corresponds to a local minimum.

According to the problem, $ p^2 = q $. Substituting $ p = a $ and $ q = 2a $ gives:

$ a^2 = 2a $

Solving for $ a $ gives:

$ a(a - 2) = 0 $

Since $ a > 0 $, we have $ a = 2 $.

Now, substitute $ a = 2 $ back into the function:

$ f(x) = 2x^3 - 18x^2 + 48x + 1 $

To find $ f(3) $:

$ f(3) = 2(3)^3 - 18(3)^2 + 48(3) + 1 $

Calculate each term:

$ 2(3)^3 = 54 $

$ 18(3)^2 = 162 $

$ 48(3) = 144 $

Thus, 

$ f(3) = 54 - 162 + 144 + 1 = 37 $

So, $ f(3) = 37 $.

</details>

---

### Q26. (JEE MAIN 2025 · medium)

The sum of all local minimum values of the function

$$\mathrm{f}(x)=\left\{\begin{array}{lr}
1-2 x, & x2
\end{array}\right.$$

is

A. $\frac{167}{72}$
B. $\frac{157}{72}$
C. $\frac{171}{72}$
D. $\frac{131}{72}$

**Answer:** B

<details><summary>Solution</summary>

$f(x)=\left\{\begin{array}{cc}1-2 x, & x<-1 \\ \frac{1}{3}(7-2 x), & -1 \leq x \leq 2 \\ \frac{1}{3}(7+2 x) & 0 \leq x<2 \\ \frac{11}{18}(x-4)(x-5), & x>2\end{array}\right.$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m77nx3k2/fcac8f5e-e38f-4f85-9a5a-350b1e5e3b67/f2378220-ec69-11ef-a7f5-ed1df7ab36a3/file-jaoe38c1m77nx3k3.png)

$$\begin{aligned}
&\therefore \text { Local minimum values at } \mathrm{A} \& \mathrm{~B}\\
&\begin{aligned}
& \frac{7}{3}-\frac{11}{72} \\
& \Rightarrow \frac{168-11}{72} \Rightarrow \frac{157}{72}
\end{aligned}
\end{aligned}$$

</details>

---

### Q27. (JEE MAIN 2025 · medium)

Let $(2,3)$ be the largest open interval in which the function $f(x)=2 \log _{\mathrm{e}}(x-2)-x^2+a x+1$ is strictly increasing and (b, c) be the largest open interval, in which the function $\mathrm{g}(x)=(x-1)^3(x+2-\mathrm{a})^2$ is strictly decreasing. Then $100(\mathrm{a}+\mathrm{b}-\mathrm{c})$ is equal to :

A. 360
B. 420
C. 160
D. 280

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{f}^{\prime}(\mathrm{x})=\frac{2}{\mathrm{x}-2}-2 \mathrm{x}+\mathrm{a} \geq 0 \\
& \mathrm{f}^{\prime \prime}(\mathrm{x})=\frac{-2}{(\mathrm{x}-2)^2}-2<0 \\
& \mathrm{f}^{\prime}(\mathrm{x}) \downarrow \\
& \mathrm{f}^{\prime}(3) \geq 0 \\
& 2-6+\mathrm{a} \geq 0 \\
& \mathrm{a} \geq 4 \\
& \mathrm{a}_{\min }=4 \\
& \mathrm{~g}(\mathrm{x})=(\mathrm{x}-1)^3(\mathrm{x}+2-\mathrm{a})^2 \\
& \mathrm{~g}(\mathrm{x})=(\mathrm{x}-1)^3(\mathrm{x}-2)^2 \\
& \mathrm{~g}^{\prime}(\mathrm{x})=(\mathrm{x}-1)^3 2(\mathrm{x}-2)+(\mathrm{x}-2)^2 3(\mathrm{x}-1)^2 \\
& =(\mathrm{x}-1)^2(\mathrm{x}-2)(2 \mathrm{x}-2+3 \mathrm{x}-6) \\
& =(\mathrm{x}-1)^2(\mathrm{x}-2)(5 \mathrm{x}-8)<0 \\
& \mathrm{x} \in\left(\frac{8}{5}, 2\right) \\
& 100(\mathrm{a}+\mathrm{b}-\mathrm{c})=100\left(4+\frac{8}{5}-2\right)=360
\end{aligned}$$

</details>

---

### Q28. (JEE MAIN 2025 · medium)

Consider the region $R=\left\{(x, y): x \leq y \leq 9-\frac{11}{3} x^2, x \geq 0\right\}$.
The area, of the largest rectangle of sides parallel to the coordinate axes and inscribed in R , is:

A. $\frac{821}{123}$
B. $\frac{567}{121}$
C. $\frac{730}{119}$
D. $\frac{625}{111}$

**Answer:** B

<details><summary>Solution</summary>

$\mathrm{t} .\left(9-\frac{11 \mathrm{t}^2}{3}-\mathrm{t}\right)$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7dc70ol/c8380a4b-b42a-437a-9fe6-6e63f1e4278a/cc6f4650-ef88-11ef-a61f-c1fcbecbcf7c/file-jaoe38c1m7dc70om.png)

$$\begin{aligned}
& A=9 t-t^2-\frac{11}{3} t^3 \\
& \frac{d A}{d t}=9-2 t-11 t^2 \\
& \Rightarrow 11 t^2+2 t-9=0 \\
& 11 t^2+11 t-9 t-9=0 \\
& t=-1 \& t=\frac{9}{11}
\end{aligned}$$

$\therefore \frac{\mathrm{dA}}{\mathrm{dt}}=$ ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7dcid0z/cd445e80-c223-49bf-8ca1-8c4b0101b398/07deec30-ef8a-11ef-a61f-c1fcbecbcf7c/file-jaoe38c1m7dcid10.png)

$$\begin{aligned}
& \therefore \text { largest area }=\frac{9}{11}\left(9-\frac{11}{3}, \frac{81}{121}-\frac{9}{11}\right) \\
& =\frac{9}{11} \cdot \frac{63}{11}=\frac{567}{121}
\end{aligned}$$

</details>

---

### Q29. (JEE MAIN 2025 · medium)

A spherical chocolate ball has a layer of ice-cream of uniform thickness around it. When the thickness of the ice-cream layer is 1 cm , the ice-cream melts at the rate of $81 \mathrm{~cm}^3 / \mathrm{min}$ and the thickness of the ice-cream layer decreases at the rate of $\frac{1}{4 \pi} \mathrm{~cm} / \mathrm{min}$. The surface area (in $\mathrm{cm}^2$ ) of the chocolate ball (without the ice-cream layer) is :

A. $128 \pi$
B. $196 \pi$
C. $225 \pi$
D. $256 \pi$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7j743p6/652d23d0-0c0a-44c0-9747-c399ef1abf88/a196a8b0-f2c1-11ef-839d-2d40708f8cbd/file-jaoe38c1m7j743p7.png)

$$\begin{aligned}
&\begin{aligned}
& \mathrm{v}=\frac{4}{3} \pi \mathrm{r}^3 \\
& \frac{\mathrm{dv}}{\mathrm{dt}}=4 \pi \mathrm{r}^2 \frac{\mathrm{dr}}{\mathrm{dt}} \\
& 81=4 \pi \mathrm{r}^2 \times \frac{1}{4 \pi} \\
& \mathrm{r}^2=81 \\
& \mathrm{r}=9
\end{aligned}\\
&\text { surface area of chocolate }=4 \pi(r-1)^2=256 \pi
\end{aligned}$$

</details>

---

### Q30. (JEE MAIN 2025 · medium)

Let $f(x)=\int_0^{x^2} \frac{\mathrm{t}^2-8 \mathrm{t}+15}{\mathrm{e}^{\mathrm{t}}} \mathrm{dt}, x \in \mathbf{R}$. Then the numbers of local maximum and local minimum points of $f$, respectively, are :

A. 3 and 2
B. 2 and 2
C. 2 and 3
D. 1 and 3

**Answer:** C

<details><summary>Solution</summary>

We are given

$$ f(x)=\int_0^{x^2} \frac{t^2-8t+15}{e^t}\,dt, \quad x\in\mathbb{R}. $$

To find the local extrema, we first compute the derivative using the Fundamental Theorem of Calculus and the chain rule.

Step 1. Rewrite the derivative:

Let

$$ F(u)=\int_0^u \frac{t^2-8t+15}{e^t}\,dt, $$

so that

$$ f(x)=F(x^2). $$

Then by the chain rule,

$$ f'(x)=F'(x^2)\cdot 2x. $$

Since

$$ F'(u)=\frac{u^2-8u+15}{e^u}, $$

we substitute $u=x^2$ to get

$$ f'(x)=\frac{(x^2)^2-8x^2+15}{e^{x^2}}\cdot 2x = \frac{2x\,(x^4-8x^2+15)}{e^{x^2}}. $$

Step 2. Factor and Identify Critical Points:

Factor the polynomial $x^4-8x^2+15$ by writing it in terms of $x^2$. Let $y=x^2$, then

$$ y^2-8y+15=(y-3)(y-5) $$

so that

$$ x^4-8x^2+15=(x^2-3)(x^2-5). $$

Thus,

$$ f'(x)=\frac{2x\,(x^2-3)(x^2-5)}{e^{x^2}}. $$

Since $e^{x^2}>0$ for all $x$, the zeros of $f'(x)$ are determined by

$$ 2x\,(x^2-3)(x^2-5)=0. $$

That gives the critical points:

$2x=0 \Rightarrow x=0$,

$x^2-3=0 \Rightarrow x=\pm\sqrt{3}$,

$x^2-5=0 \Rightarrow x=\pm\sqrt{5}$.

Step 3. Analyzing the Sign of $f'(x)$:

We need to determine the nature (maximum or minimum) by looking at the sign changes of $f'(x)$ on the intervals determined by the critical points $x=-\sqrt{5}$, $x=-\sqrt{3}$, $x=0$, $x=\sqrt{3}$, and $x=\sqrt{5}$. Notice that the factor $2x\,(x^2-3)(x^2-5)$ will dictate the sign.

Let’s define:

$$ h(x)=x\,(x^2-3)(x^2-5). $$

Examine the sign of $h(x)$ in each interval:

For $x $x$ is negative.

$x^2>5$ so $x^2-3>0$ and $x^2-5>0$.

Product: negative $\times$ positive $\times$ positive = negative.

Thus, $f'(x)For $-\sqrt{5} $x$ is negative.

$x^2$ is between 3 and 5 so $x^2-3>0$ while $x^2-5Product: negative $\times$ positive $\times$ negative = positive.

Thus, $f'(x)>0$.

For $-\sqrt{3} $x$ is negative.

$x^2Product: negative $\times$ negative $\times$ negative = negative.

Thus, $f'(x)For $0 $x$ is positive.

$x^2Product: positive $\times$ negative $\times$ negative = positive.

Thus, $f'(x)>0$.

For $\sqrt{3} $x$ is positive.

$x^2$ is between 3 and 5 so $x^2-3>0$ while $x^2-5Product: positive $\times$ positive $\times$ negative = negative.

Thus, $f'(x)For $x > \sqrt{5}$:

$x$ is positive.

$x^2>5$ so both $x^2-3>0$ and $x^2-5>0$.

Product: positive $\times$ positive $\times$ positive = positive.

Thus, $f'(x)>0$.

Step 4. Classify the Critical Points:

At $x=-\sqrt{5}$: $f'(x)$ changes from negative to positive → local minimum.

At $x=-\sqrt{3}$: $f'(x)$ changes from positive to negative → local maximum.

At $x=0$: $f'(x)$ changes from negative to positive → local minimum.

At $x=\sqrt{3}$: $f'(x)$ changes from positive to negative → local maximum.

At $x=\sqrt{5}$: $f'(x)$ changes from negative to positive → local minimum.

Step 5. Conclusion:

There are local maximum points at $x=-\sqrt{3}$ and $x=\sqrt{3}$ (2 points in total), and local minimum points at $x=-\sqrt{5}$, $x=0$, and $x=\sqrt{5}$ (3 points in total).

Thus, the numbers of local maximum and local minimum points of $f$ are 2 and 3, respectively.

The correct option is Option C.

</details>

---

### Q31. (JEE MAIN 2025 · medium)

Let $\mathrm{A}(4,-2), \mathrm{B}(1,1)$ and $\mathrm{C}(9,-3)$ be the vertices of a triangle ABC . Then the maximum area of the parallelogram AFDE, formed with vertices D, E and F on the sides BC, CA and $A B$ of the triangle $A B C$ respectively, is___________


**Answer:** 3

<details><summary>Solution</summary>

The maximum area of such a parallelogram $A F D E$, with one vertex fixed at $A$ and the other three points lying on the sides of triangle $A B C$, is half the area of triangle $A B C$.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mafe506n/98f3356b-5b89-4f41-a73f-5d3b8b95d021/9e200bf0-2c0e-11f0-bf88-ff84dceebac9/file-jaoe38c1mafe506o.png)

Using the determinant formula for area of triangle with vertices $A\left(x_1, y_1\right), B\left(x_2, y_2\right), C\left(x_3, y_3\right)$ :

Area $\triangle A B C$

$$=\frac{1}{2}\left|x_1\left(y_2-y_3^2\right)+x_2\left(y_3-y_1\right)+x_3\left(y_1-y_2\right)\right|$$

Substitute the coordinates:

$$\begin{aligned}
& =\frac{1}{2}|4(1-(-3))+1((-3)-(-2))+9((-2)-1)| \\
& =\frac{1}{2}|4(4)+1(-1)+9(-3)| \\
& =\frac{1}{2}|16-1-27|=\frac{1}{2}|-12|=\frac{12}{2}=6
\end{aligned}$$

Maximum area of parallelogram $A F D E$ $=\frac{1}{2} \times$ area of triangle $=\frac{1}{2} \times 6=3$

</details>

---

### Q32. (JEE MAIN 2025 · medium)

If the set of all values of $a$, for which the equation $5 x^3-15 x-a=0$ has three distinct real roots, is the interval $(\alpha, \beta)$, then $\beta-2 \alpha$ is equal to _________.


**Answer:** 30

<details><summary>Solution</summary>

$$\begin{aligned}
& 5 x^3-15 x-a=0 \\
& f(x)=5 x^3-15 x \\
& f'(x)=15 x^2-15=15(x-1)(x+1)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7egmr6a/27fea4d8-d8ed-4015-8210-15b5a0fb3db3/ef33d630-f026-11ef-921d-0396e8519151/file-jaoe38c1m7egmr6b.png)

$$\begin{aligned}
&\mathrm{a} \in(-10,10)\\
&\alpha=-10, \beta=10\\
&\beta-2 \alpha=10+20=30
\end{aligned}$$

</details>

---

### Q33. (JEE ADVANCED 2025 · medium)

Let **ℝ** denote the set of all real numbers. Let **f: ℝ → ℝ** be defined by

$f(x) = \begin{cases} \dfrac{6x + \sin x}{2x + \sin x}, & \text{if } x \neq 0, \\ \dfrac{7}{3}, & \text{if } x = 0. \end{cases}$

Then which of the following statements is (are) TRUE?

A. The point $x = 0$ is a point of local maxima of $f$
B. The point $x = 0$ is a point of local minima of $f$
C. Number of points of local maxima of $f$ in the interval $[\pi, 6\pi]$ is 3
D. Number of points of local minima of $f$ in the interval $[2\pi, 4\pi]$ is 1

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & \lim _{x \rightarrow 0^{+}} f(x)=\lim _{x \rightarrow 0^{-}} f(x)=3 \\ & \text { since } 3>\frac{7}{3} \Rightarrow 3>f(0) \end{aligned} $$

$\Rightarrow \mathrm{x}=0$ is local minima ….option (B) is correct

Now,

$$ \begin{aligned} & f(x)=\frac{6 x+\sin x}{2 x+\sin x}=1+\frac{4 x}{2 x+\sin x} \\ & f^{\prime}(x)=\frac{4[(2 x+\sin x) \cdot 1-x(2+\cos x)]}{(2 x+\sin x)^2}=\frac{4(\sin x-x \cos x)}{(2 x+\sin x)^2} \\ & =\frac{4 \cos x(\tan x-x)}{(2 x+\sin x)^2} \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1maz2om3m/4fa33f8f-c8b1-4797-8809-c3e17f4742d4/7eddec20-36e1-11f0-846e-b3355723c14c/file-jaoe38c1maz2om3n.png)

![](https://app-content.cdn.examgoal.net/image/jaoe38c1maz2ppg5/1dbb1587-8c90-417d-9ea8-6b907863118d/9d434b60-36e1-11f0-846e-b3355723c14c/file-jaoe38c1maz2ppg6.png)

$$ \text { Options (C) & (D) are also correct. } $$

</details>

---

### Q34. (JEE MAIN 2024 · medium)

If $$\log _e y=3 \sin ^{-1} x$$, then $$(1-x^2) y^{\prime \prime}-x y^{\prime}$$ at $$x=\frac{1}{2}$$ is equal to

A. $$9 e^{\pi / 2}$$
B. $$9 e^{\pi / 6}$$
C. $$3 e^{\pi / 2}$$
D. $$3 e^{\pi / 6}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
&\log _e y=3 \sin ^{-1} x\\
&\begin{aligned}
& y=e^{3 \sin ^{-1} x} \\
& \frac{d y}{d x}=e^{3 \sin ^{-1} x} \cdot \frac{3}{\sqrt{1-x^2}}
\end{aligned}
\end{aligned}$$

$$\sqrt{1-x^2} \frac{d y}{d x}=3 y$$

Again differentiate

$$\begin{aligned}
& \sqrt{1-x^2} \cdot y^{\prime \prime}-\frac{2 x}{2 \sqrt{1-x^2}} y^{\prime}=3 y^{\prime} \\
& (1-x)^2 y^{\prime \prime}-x y^{\prime}=3 y^{\prime}\left(\sqrt{1-x^2}\right)
\end{aligned}$$

So value of $$3 y^{\prime}\left(\sqrt{1-x^2}\right)$$ at $$x=\frac{1}{2}$$

$$\begin{aligned}
& 3 \cdot \frac{3}{\sqrt{1-x^2}} e^{\sin ^{-1} x}\left(\sqrt{1-x^2}\right) \\
& =9 e^{3 \frac{\pi}{6}}=9 e^{\frac{\pi}{2}}
\end{aligned}$$

</details>

---

### Q35. (JEE MAIN 2024 · medium)

Let $$f(x)=a x^3+b x^2+c x+41$$ be such that $$f(1)=40, f^{\prime}(1)=2$$ and $$f^{\prime \prime}(1)=4$$. Then $$a^2+b^2+c^2$$ is equal to:

A. 54
B. 51
C. 73
D. 62

**Answer:** B

<details><summary>Solution</summary>

Given the polynomial function:

$$f(x) = ax^3 + bx^2 + cx + 41$$

We are provided the following conditions from the problem:

1. $$f(1) = 40$$

2. $$f^{\prime}(1) = 2$$

3. $$f^{\prime \prime}(1) = 4$$

First, calculate $f(1)$:

$$f(1) = a(1)^3 + b(1)^2 + c(1) + 41 = 40$$

Simplifying, we get:

$$a + b + c + 41 = 40$$

Therefore:

$$a + b + c = -1$$

Next, calculate the first derivative $f^{\prime}(x)$:

$$f^{\prime}(x) = 3ax^2 + 2bx + c$$

Given $f^{\prime}(1) = 2$:

$$f^{\prime}(1) = 3a(1)^2 + 2b(1) + c = 2$$

Simplifying, we get:

$$3a + 2b + c = 2$$

Next, calculate the second derivative $f^{\prime \prime}(x)$:

$$f^{\prime \prime}(x) = 6ax + 2b$$

Given $f^{\prime \prime}(1) = 4$:

$$f^{\prime \prime}(1) = 6a(1) + 2b = 4$$

Simplifying, we get:

$$6a + 2b = 4$$

Dividing the entire equation by 2:

$$3a + b = 2$$

We now have three equations:

1. $$a + b + c = -1$$

2. $$3a + 2b + c = 2$$

3. $$3a + b = 2$$

To solve for $a$, $b$, and $c$, follow these steps:

First, subtract the third equation from the second equation:

$$(3a + 2b + c) - (3a + b) = 2 - 2$$

Which simplifies to:

$$b + c = 0$$

So,

$$c = -b$$

Substitute $c = -b$ into the first equation:

$$(a + b - b = -1)$$

Simplifying, we get:

$$a = -1$$

Now substitute $a = -1$ into the third equation:

$$3(-1) + b = 2$$

Which simplifies to:

$$-3 + b = 2$$

Therefore:

$$b = 5$$

Next, since $c = -b$:

$$c = -5$$

Finally, we need to find $a^2 + b^2 + c^2$:

$$a^2 + b^2 + c^2 = (-1)^2 + 5^2 + (-5)^2$$

Simplifying, we get:

$$1 + 25 + 25 = 51$$

Therefore, the answer is:

**Option B: 51**

</details>

---

### Q36. (JEE MAIN 2024 · medium)

Suppose for a differentiable function $$h, h(0)=0, h(1)=1$$ and $$h^{\prime}(0)=h^{\prime}(1)=2$$. If $$g(x)=h\left(\mathrm{e}^x\right) \mathrm{e}^{h(x)}$$, then $$g^{\prime}(0)$$ is equal to:

A. 4
B. 5
C. 3
D. 8

**Answer:** A

<details><summary>Solution</summary>

To determine $$g^{\prime}(0)$$, we start by applying the chain rule and product rule to find the derivative of the given function $$g(x) = h\left(\mathrm{e}^x\right) \mathrm{e}^{h(x)}$$.

The product rule states that if we have two functions $$u(x)$$ and $$v(x)$$, then the derivative of their product is given by:

$$ (u(x)v(x))' = u'(x)v(x) + u(x)v'(x) $$

Let's denote $$u(x) = h(\mathrm{e}^x)$$ and $$v(x) = \mathrm{e}^{h(x)}$$.

First, we need to find $$u'(x)$$ and $$v'(x)$$. Using the chain rule, we find:

$$ u'(x) = \frac{d}{dx}h(\mathrm{e}^x) = h'(\mathrm{e}^x) \cdot \frac{d}{dx}(\mathrm{e}^x) = h'(\mathrm{e}^x) \cdot \mathrm{e}^x $$

Now, the derivative of $$v(x)$$ is:

$$ v'(x) = \frac{d}{dx}(\mathrm{e}^{h(x)}) = \mathrm{e}^{h(x)} \cdot h'(x) $$

Using the product rule, we get the derivative of $$g(x)$$:

$$ g'(x) = u'(x) v(x) + u(x) v'(x) $$

Substituting $$u(x)$$, $$v(x)$$, $$u'(x)$$, and $$v'(x)$$ into the above expression, we get:

$$ g'(x) = \left( h'(\mathrm{e}^x) \mathrm{e}^x \right) \mathrm{e}^{h(x)} + \left( h(\mathrm{e}^x) \right) \left( \mathrm{e}^{h(x)} h'(x) \right) $$

Next, we need to evaluate this at $$x = 0$$:

First, we know that:

$$ h(0) = 0 $$

$$ h(1) = 1 $$

$$ h'(0) = 2 $$

$$ h'(1) = 2 $$

Substituting $$x = 0$$ into the expressions, we get:

$$ u(0) = h(\mathrm{e}^0) = h(1) = 1 $$

$$ v(0) = \mathrm{e}^{h(0)} = \mathrm{e}^0 = 1 $$

$$ u'(0) = h'(\mathrm{e}^0) \mathrm{e}^0 = h'(1) \cdot 1 = 2 $$

$$ v'(0) = \mathrm{e}^{h(0)} h'(0) = \mathrm{e}^0 \cdot 2 = 2 $$

Therefore, evaluating $$g'(0)$$:

$$ g'(0) = \left( u'(0) v(0) \right) + \left( u(0) v'(0) \right) $$

$$ g'(0) = \left( 2 \cdot 1 \right) + \left( 1 \cdot 2 \right) $$

$$ g'(0) = 2 + 2 = 4 $$

Thus, the value of $$g^{\prime}(0)$$ is 4, which corresponds to Option A.

The correct answer is **Option A: 4**.

</details>

---

### Q37. (JEE MAIN 2024 · medium)

$$\text { If } f(x)=\left\{\begin{array}{ll}
x^3 \sin \left(\frac{1}{x}\right), & x \neq 0 \\
0 & , x=0
\end{array}\right. \text {, then }$$

A. $$f^{\prime \prime}(0)=0$$
B. $$f^{\prime \prime}(0)=1$$
C. $$f^{\prime \prime}\left(\frac{2}{\pi}\right)=\frac{24-\pi^2}{2 \pi}$$
D. $$f^{\prime \prime}\left(\frac{2}{\pi}\right)=\frac{12-\pi^2}{2 \pi}$$

**Answer:** C

<details><summary>Solution</summary>

Given the function:

$ f(x)=\left\{\begin{array}{ll} x^3 \sin \left(\frac{1}{x}\right), & x \neq 0 \\ 0, & x=0 \end{array}\right. $

we need to find its second derivative at specific points.

First, let’s compute the first derivative $ f^{\prime}(x) $:

$ f^{\prime}(x) = 3x^2 \sin \left( \frac{1}{x} \right) - x \cos \left( \frac{1}{x} \right) $

Next, the second derivative $ f^{\prime \prime}(x) $ is:

$ f^{\prime \prime}(x) = 6x \sin \left(\frac{1}{x}\right) - 3x \cos \left(\frac{1}{x}\right) - \cos \left(\frac{1}{x}\right) - \frac{1}{x} \sin \left(\frac{1}{x}\right) $

Therefore, evaluating the second derivative at $ x = \frac{2}{\pi} $:

$ f^{\prime \prime} \left(\frac{2}{\pi}\right) = 6 \left( \frac{2}{\pi} \right) \sin \left(\frac{\pi}{2}\right) - 3 \left( \frac{2}{\pi} \right) \cos \left(\frac{\pi}{2}\right) - \cos \left( \frac{\pi}{2} \right) - \frac{\pi}{2} \sin \left( \frac{\pi}{2} \right) $

Since $\sin(\frac{\pi}{2}) = 1$ and $\cos(\frac{\pi}{2}) = 0$, this simplifies to:

$  f^{\prime \prime} \left( \frac{2}{\pi} \right) = \frac{12}{\pi} - \frac{\pi}{2} = \frac{24 - \pi^2}{2\pi} $

Finally, note that $ f^{\prime}(0) $ is not defined, as it involves terms like $\frac{1}{x}$ when $ x = 0 $.

</details>

---

### Q38. (JEE MAIN 2024 · hard)

Let $$f:(-\infty, \infty)-\{0\} \rightarrow \mathbb{R}$$ be a differentiable function such that $$f^{\prime}(1)=\lim _\limits{a \rightarrow \infty} a^2 f\left(\frac{1}{a}\right)$$. Then $$\lim _\limits{a \rightarrow \infty} \frac{a(a+1)}{2} \tan ^{-1}\left(\frac{1}{a}\right)+a^2-2 \log _e a$$ is equal to

A. $$\frac{5}{2}+\frac{\pi}{8}$$
B. $$\frac{3}{8}+\frac{\pi}{4}$$
C. $$\frac{3}{4}+\frac{\pi}{8}$$
D. $$\frac{3}{2}+\frac{\pi}{4}$$

**Answer:** A

<details><summary>Solution</summary>

Let $$f^{\prime}(1)=k$$

$$\Rightarrow \quad \lim _\limits{x \rightarrow 0} \frac{f(x)}{x^2}=k \quad\left(\frac{0}{0}\right)$$

$$\begin{aligned}
& \lim _\limits{x \rightarrow 0} \frac{f^{\prime}(x)}{2 x}=\lim _{x \rightarrow 0} \frac{f^{\prime \prime}(x)}{2}=k \\
\Rightarrow & f^{\prime \prime}(0)=2 k
\end{aligned}$$

Given information is not complete.

</details>

---

### Q39. (JEE MAIN 2024 · medium)

If $$y(\theta)=\frac{2 \cos \theta+\cos 2 \theta}{\cos 3 \theta+4 \cos 2 \theta+5 \cos \theta+2}$$, then at $$\theta=\frac{\pi}{2}, y^{\prime \prime}+y^{\prime}+y$$ is equal to :

A. $$\frac{1}{2}$$
B. 1
C. $$\frac{3}{2}$$
D. 2

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& y(\theta)=\frac{2 \cos \theta+\cos 2 \theta}{\cos 3 \theta+4 \cos 2 \theta+5 \cos \theta+2} \\
& =\frac{2 \cos ^2 \theta+2 \cos \theta-1}{4 \cos ^3 \theta+8 \cos ^2 \theta+2 \cos \theta-2} \\
& =\frac{2 \cos ^2 \theta+2 \cos \theta-1}{\left(2 \cos ^2 \theta+2 \cos \theta-1\right)(2 \cos \theta+2)} \\
& =\frac{1}{2(1+\cos \theta)}=\frac{1}{4 \cos ^2 \theta / 2}=\frac{\sec ^2 \theta / 2}{4} \\
& y^{\prime}(\theta)=\frac{1}{4}\left(2 \sec \frac{\theta}{2} \cdot \sec \frac{\theta}{2} \cdot \tan \frac{\theta}{2} \cdot \frac{1}{2}\right) \\
& =\frac{1}{4} \sec ^2 \frac{\theta}{2} \cdot \tan \frac{\theta}{2}
\end{aligned}$$

$$y^{\prime \prime}(\theta)=\frac{1}{4}\left(\tan \frac{\theta}{2}\right)\left(\sec ^2 \frac{\theta}{2} \cdot \tan \frac{\theta}{2}\right) +\frac{1}{4} \sec ^2 \frac{\theta}{2} \cdot \sec ^2 \frac{\theta}{2} \cdot \frac{1}{2}$$

$$\begin{aligned}
& \text { at } \theta=\frac{\pi}{2}, y(\theta)=\frac{1}{2}, y^{\prime}(\theta)=\frac{1}{2}, y^{\prime \prime}(\theta)=1 \\
& \therefore \quad y+y^{\prime}+y^{\prime \prime}=2
\end{aligned}$$

</details>

---

### Q40. (JEE MAIN 2024 · medium)

Let $$f(x)=x^5+2 \mathrm{e}^{x / 4}$$ for all $$x \in \mathbf{R}$$. Consider a function $$g(x)$$ such that $$(g \circ f)(x)=x$$ for all $$x \in \mathbf{R}$$. Then the value of $$8 g^{\prime}(2)$$ is :

A. 4
B. 2
C. 16
D. 8

**Answer:** C

<details><summary>Solution</summary>

Given that  $$(g \circ f)(x) = x$$  for all $$x \in \mathbf{R}$$. This means $$g(f(x)) = x$$ for all $$x \in \mathbf{R}$$. Differentiating both sides with respect to $$x$$, we get:

$$g'(f(x)) \cdot f'(x) = 1$$

Now, we want to find the value of $$8g'(2)$$. To do this, we need to find a value of $$x$$ such that $$f(x) = 2$$. Let's solve for $$x$$:

$$x^5 + 2e^{x/4} = 2$$

By inspection, we see that $$x = 0$$ is a solution. Therefore, $$f(0) = 2$$. Now, we can substitute this into our differentiated equation:

$$g'(f(0)) \cdot f'(0) = 1$$

$$g'(2) \cdot f'(0) = 1$$

Let's find $$f'(0)$$:

$$f'(x) = 5x^4 + \frac{1}{2}e^{x/4}$$

$$f'(0) = \frac{1}{2}$$

Substituting this back into our equation:

$$g'(2) \cdot \frac{1}{2} = 1$$

$$g'(2) = 2$$

Finally, we can calculate $$8g'(2)$$:

$$8g'(2) = 8 \cdot 2 = \boxed{16}$$

</details>

---

### Q41. (JEE MAIN 2024 · easy)

Let $$f: \mathbb{R}-\{0\} \rightarrow \mathbb{R}$$ be a function satisfying $$f\left(\frac{x}{y}\right)=\frac{f(x)}{f(y)}$$ for all $$x, y, f(y) \neq 0$$. If $$f^{\prime}(1)=2024$$, then

A. $$x f^{\prime}(x)+2024 f(x)=0$$
B. $$x f^{\prime}(x)-2023 f(x)=0$$
C. $$x f^{\prime}(x)-2024 f(x)=0$$
D. $$x f^{\prime}(x)+f(x)=2024$$

**Answer:** C

<details><summary>Solution</summary>

$$f\left(\frac{x}{y}\right)=\frac{f(x)}{f(y)}$$

$$\begin{aligned}
& \mathrm{f}^{\prime}(1)=2024 \\
& \mathrm{f}(1)=1
\end{aligned}$$

Partially differentiating w. r. t. x

$$\begin{aligned}
& \mathrm{f}^{\prime}\left(\frac{\mathrm{x}}{\mathrm{y}}\right) \cdot \frac{1}{\mathrm{y}}=\frac{1}{\mathrm{f}(\mathrm{y})} \mathrm{f}^{\prime}(\mathrm{x}) \\
& \mathrm{y} \rightarrow \mathrm{x} \\
& \mathrm{f}^{\prime}(1) \cdot \frac{1}{\mathrm{x}}=\frac{\mathrm{f}^{\prime}(\mathrm{x})}{\mathrm{f}(\mathrm{x})} \\
& 2024 \mathrm{f}(\mathrm{x})=\mathrm{xf}^{\prime}(\mathrm{x}) \Rightarrow \mathrm{xf}^{\prime}(\mathrm{x})-2024 \mathrm{~f}(\mathrm{x})=0
\end{aligned}$$

</details>

---

### Q42. (JEE MAIN 2024 · hard)

Let $$g: \mathbf{R} \rightarrow \mathbf{R}$$ be a non constant twice differentiable function such that $$\mathrm{g}^{\prime}\left(\frac{1}{2}\right)=\mathrm{g}^{\prime}\left(\frac{3}{2}\right)$$. If a real valued function $$f$$ is defined as $$f(x)=\frac{1}{2}[g(x)+g(2-x)]$$, then

A. $$f^{\prime \prime}(x)=0$$ for atleast two $$x$$ in $$(0,2)$$
B. $$f^{\prime}\left(\frac{3}{2}\right)+f^{\prime}\left(\frac{1}{2}\right)=1$$
C. $$f^{\prime \prime}(x)=0$$ for no $$x$$ in $$(0,1)$$
D. $$f^{\prime \prime}(x)=0$$ for exactly one $$x$$ in $$(0,1)$$

**Answer:** A

<details><summary>Solution</summary>

$$f^{\prime}(x)=\frac{g^{\prime}(x)-g^{\prime}(2-x)}{2}, f^{\prime}\left(\frac{3}{2}\right)=\frac{g^{\prime}\left(\frac{3}{2}\right)-g^{\prime}\left(\frac{1}{2}\right)}{2}=0$$

Also $$\mathrm{f}^{\prime}\left(\frac{1}{2}\right)=\frac{\mathrm{g}^{\prime}\left(\frac{1}{2}\right)-\mathrm{g}^{\prime}\left(\frac{3}{2}\right)}{2}=0, \mathrm{f}^{\prime}\left(\frac{1}{2}\right)=0$$

$$\Rightarrow \mathrm{f}^{\prime}\left(\frac{3}{2}\right)=\mathrm{f}^{\prime}\left(\frac{1}{2}\right)=0$$

$$\Rightarrow \operatorname{rootsin}\left(\frac{1}{2}, 1\right)$$ and $$\left(1, \frac{3}{2}\right)$$

$$\Rightarrow \mathrm{f}^{\prime \prime}(\mathrm{x})$$ is zero at least twice in $$\left(\frac{1}{2}, \frac{3}{2}\right)$$

</details>

---

### Q43. (JEE MAIN 2024 · medium)

If $$f(x)=\left|\begin{array}{ccc}
2 \cos ^4 x & 2 \sin ^4 x & 3+\sin ^2 2 x \\
3+2 \cos ^4 x & 2 \sin ^4 x & \sin ^2 2 x \\
2 \cos ^4 x & 3+2 \sin ^4 x & \sin ^2 2 x
\end{array}\right|,$$ then $$\frac{1}{5} f^{\prime}(0)=$$ is equal to :

A. 2
B. 1
C. 0
D. 6

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \left|\begin{array}{ccc}
2 \cos ^4 x & 2 \sin ^4 x & 3+\sin ^2 2 x \\
3+2 \cos ^4 x & 2 \sin ^4 x & \sin ^2 2 x \\
2 \cos ^4 x & 3+2 \sin ^2 4 x & \sin ^2 2 x
\end{array}\right| \\
& \mathrm{R}_2 \rightarrow \mathrm{R}_2-\mathrm{R}_1, \mathrm{R}_3 \rightarrow \mathrm{R}_3-\mathrm{R}_1 \\
& \left|\begin{array}{ccc}
2 \cos ^4 x & 2 \sin ^4 x & 3+\sin ^2 2 x \\
3 & 0 & -3 \\
0 & 3 & -3
\end{array}\right| \\
& \mathrm{f}(\mathrm{x})=45 \\
& \mathrm{f}^{\prime}(\mathrm{x})=0 \\
&
\end{aligned}$$

</details>

---

### Q44. (JEE MAIN 2024 · medium)

$$\text { Let } y=\log _e\left(\frac{1-x^2}{1+x^2}\right),-1 < x<1 \text {. Then at } x=\frac{1}{2} \text {, the value of } 225\left(y^{\prime}-y^{\prime \prime}\right) \text { is equal to }$$

A. 732
B. 736
C. 742
D. 746

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& y=\log _e\left(\frac{1-x^2}{1+x^2}\right) \\
& \frac{d y}{d x}=y^{\prime}=\frac{-4 x}{1-x^4}
\end{aligned}$$

Again,

$$\frac{d^2 y}{d x^2}=y^{\prime \prime}=\frac{-4\left(1+3 x^4\right)}{\left(1-x^4\right)^2}$$

Again

$$y^{\prime}-y^{\prime \prime}=\frac{-4 x}{1-x^4}+\frac{4\left(1+3 x^4\right)}{\left(1-x^4\right)^2}$$

at $$\mathrm{x}=\frac{1}{2}$$,

$$y^{\prime}-y^{\prime \prime}=\frac{736}{225}$$

Thus $$225\left(y^{\prime}-y^{\prime \prime}\right)=225 \times \frac{736}{225}=736$$

</details>

---

### Q45. (JEE MAIN 2024 · medium)

Suppose $$f(x)=\frac{\left(2^x+2^{-x}\right) \tan x \sqrt{\tan ^{-1}\left(x^2-x+1\right)}}{\left(7 x^2+3 x+1\right)^3}$$. Then the value of $$f^{\prime}(0)$$ is equal to

A. $$\pi$$
B. $$\sqrt{\pi}$$
C. 0
D. $$\frac{\pi}{2}$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& f^{\prime}(0)=\lim _{h \rightarrow 0} \frac{f(h)-f(0)}{h} \\
& =\lim _{h \rightarrow 0} \frac{\left(2^h+2^{-h}\right) \tan h \sqrt{\tan ^{-1}\left(h^2-h+1\right)}-0}{\left(7 h^2+3 h+1\right)^3 h} \\
& =\sqrt{\pi}
\end{aligned}$$

</details>

---

### Q46. (JEE MAIN 2024 · hard)

Let $$f: \mathbb{R} \rightarrow \mathbb{R}$$ be a thrice differentiable function such that $$f(0)=0, f(1)=1, f(2)=-1, f(3)=2$$ and $$f(4)=-2$$. Then, the minimum number of zeros of $$\left(3 f^{\prime} f^{\prime \prime}+f f^{\prime \prime \prime}\right)(x)$$ is __________.


**Answer:** 5

<details><summary>Solution</summary>

$$\because f: R \rightarrow R \text { and } f(0)=0, f(1)=1, f(2)=-1 \text {, }$$

$$f(3)=2$$ and $$f(4)=-2$$ then

$$f(x)$$ has atleast 4 real roots.

Then $$f(x)$$ has atleast 3 real roots and $$f^{\prime}(x)$$ has atleast 2 real roots.

Now we know that

$$\begin{aligned}
\frac{d}{d x}\left(f^3 \cdot f^{\prime \prime}\right) & =3 f^2 \cdot f^{\prime} \cdot f^{\prime \prime}+f^3 \cdot f^{\prime \prime \prime} \\
& =f^2\left(3 f^{\prime} \cdot f^{\prime}+f \cdot f^{\prime \prime}\right)
\end{aligned}$$

Here $$f^3 \cdot f'$$ has atleast 6 roots.

Then its differentiation has atleast 5 distinct roots.

</details>

---

### Q47. (JEE MAIN 2024 · medium)

If $y=\frac{(\sqrt{x}+1)\left(x^2-\sqrt{x}\right)}{x \sqrt{x}+x+\sqrt{x}}+\frac{1}{15}\left(3 \cos ^2 x-5\right) \cos ^3 x$, then $96 y^{\prime}\left(\frac{\pi}{6}\right)$ is equal to :


**Answer:** 105

<details><summary>Solution</summary>

$\begin{aligned} & y=\frac{(\sqrt{x}+1)\left(x^2-\sqrt{x}\right)}{x \sqrt{x}+x+\sqrt{x}}+\frac{1}{15}\left(3 \cos ^2 x-5\right) \cos ^3 x \\\\ & y=\frac{(\sqrt{x}+1)(\sqrt{x})\left((\sqrt{x})^3-1\right)}{(\sqrt{x})\left((\sqrt{x})^2+(\sqrt{x})+1\right)}+\frac{1}{5} \cos ^5 x-\frac{1}{3} \cos ^3 x \\\\ & y=(\sqrt{x}+1)(\sqrt{x}-1)+\frac{1}{5} \cos ^5 x-\frac{1}{3} \cos ^3 x\end{aligned}$

$\begin{aligned} & y^{\prime}=1-\cos ^4 x \cdot(\sin x)+\cos ^2 x(\sin x \\\\ & y^{\prime}\left(\frac{\pi}{6}\right)=1-\frac{9}{16} \times \frac{1}{2}+\frac{3}{4} \times \frac{1}{2} \\\\ & =\frac{32-9+12}{32}=\frac{35}{32} \\\\ & \therefore 96 y^{\prime}\left(\frac{\pi}{6}\right)=105\end{aligned}$

</details>

---

### Q48. (JEE MAIN 2024 · medium)

Let $f(x)=x^3+x^2 f^{\prime}(1)+x f^{\prime \prime}(2)+f^{\prime \prime \prime}(3), x \in \mathbf{R}$. Then $f^{\prime}(10)$ is equal to ____________.


**Answer:** 202

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=x^3+x^2 \cdot f^{\prime}(1)+x \cdot f^{\prime \prime}(2)+f^{\prime \prime \prime}(3) \\
& f^{\prime}(x)=3 x^2+2 x f^{\prime}(1)+f^{\prime \prime}(2) \\
& f^{\prime \prime}(x)=6 x+2 f^{\prime}(1) \\
& f^{\prime \prime \prime}(x)=6 \\
& f^{\prime}(1)=-5, f^{\prime \prime}(2)=2, f^{\prime \prime \prime}(3)=6 \\
& f(x)=x^3+x^2 \cdot(-5)+x \cdot(2)+6 \\
& f^{\prime}(x)=3 x^2-10 x+2 \\
& f^{\prime}(10)=300-100+2=202
\end{aligned}$$

</details>

---

### Q49. (JEE MAIN 2024 · medium)

If the function $$f(x)=2 x^3-9 \mathrm{ax}^2+12 \mathrm{a}^2 x+1, \mathrm{a}> 0$$ has a local maximum at $$x=\alpha$$ and a local minimum at $$x=\alpha^2$$, then $$\alpha$$ and $$\alpha^2$$ are the roots of the equation :

A. $$x^2-6 x+8=0$$
B. $$8 x^2-6 x+1=0$$
C. $$8 x^2+6 x-1=0$$
D. $$x^2+6 x+8=0$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=6 x^2-18 a x+12 a^2 \\
& =6\left(x^2-3 a+2 a^2\right) \\
& =6(x-a)(x-2 a)=0 \\
& x=a, 2 a
\end{aligned}$$

$$a=\alpha, \quad 2 a=\alpha^2 \quad \Rightarrow \alpha=0,2$$

$$\begin{array}{lll}
a>0 & \therefore & \alpha=2 \\
& & \alpha^2=4
\end{array}$$

$$\therefore x^2-6 x+8=0$$ is the required quadratic equation.

</details>

---

### Q50. (JEE MAIN 2024 · medium)

Let $$f(x)=4 \cos ^3 x+3 \sqrt{3} \cos ^2 x-10$$. The number of points of local maxima of $$f$$ in interval $$(0,2 \pi)$$ is

A. 1
B. 3
C. 4
D. 2

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=4 \cos ^3 x+3 \sqrt{3} \cos ^2 x-10 \\
& f^{\prime}(x)=12 \cos ^2 x \cdot(-\sin x)+6 \sqrt{3} \cos x \cdot(-\sin x)=0 \\
& =-6 \sqrt{3} \cos x \cdot \sin x\left(1+\frac{2}{\sqrt{3}} \cos x\right)=0 \\
& \cos x=0, \sin x=0, \cos x=\frac{-\sqrt{3}}{2}
\end{aligned}$$

Sign of $$f(x)$$

![](https://app-content.cdn.examgoal.net/image/1lw8slgdc/e7ec72d2-9c20-4762-a251-c217bf88f1ea/a3884200-1342-11ef-9cb4-095599b9956f/file-1lw8slgdd.png)

$$\therefore \text { Maxima at } \frac{5 \pi}{6}, \frac{7 \pi}{6}$$

</details>

---

### Q51. (JEE MAIN 2024 · medium)

The number of critical points of the function $$f(x)=(x-2)^{2 / 3}(2 x+1)$$ is

A. 2
B. 1
C. 0
D. 3

**Answer:** A

<details><summary>Solution</summary>

To find the number of critical points of the function $$f(x)=(x-2)^{2 / 3}(2 x+1)$$, we need to determine where its derivative $$f'(x)$$ is equal to zero or undefined. Critical points occur where the derivative is zero or does not exist.

First, let's find the derivative of the function:

$$f(x)=(x-2)^{2 / 3}(2 x+1)$$

We apply the product rule for differentiation, which states that $$(uv)' = u'v + uv'$$, where $$u = (x-2)^{2/3}$$ and $$v = 2x + 1$$.

We need the derivatives of $$u$$ and $$v$$:

For $$u = (x-2)^{2/3}$$, we use the chain rule:

$$u'(x) = \frac{d}{dx}[(x-2)^{2/3}] = \frac{2}{3}(x-2)^{-1/3} \cdot 1 = \frac{2}{3}(x-2)^{-1/3}$$

The derivative of $$v$$ is straightforward, as $$v = 2x + 1$$:

$$v'(x) = 2$$

Now we apply the product rule:

$$f'(x) = u'(x)v(x) + u(x)v'(x)$$

Substituting $$u$$, $$u'$$, and $$v$$, we get:

$$f'(x) = \left( \frac{2}{3}(x-2)^{-1/3} \right)(2x+1) + \left( (x-2)^{2/3} \right)(2)$$

This simplifies to:

$$f'(x) = \frac{2(2x + 1)}{3(x-2)^{1/3}} + 2(x-2)^{2/3}$$

For critical points, we need to solve $$f'(x) = 0$$ or where it is undefined.

1. **Solve for where the derivative is zero:**

$$\frac{2(2x + 1)}{3(x-2)^{1/3}} + 2(x-2)^{2/3} = 0$$

Combining like terms in a common denominator, we get:

$$\frac{2(2x + 1) + 6(x - 2)}{3(x-2)^{1/3}} = 0$$

Simplifying the numerator:

$$2(2x + 1) + 6(x-2) = 4x + 2 + 6x - 12 = 10x - 10 = 10(x-1)$$

So:

$$\frac{10(x-1)}{3(x-2)^{1/3}} = 0$$

The numerator is zero when:

$$10(x-1) = 0$$

Therefore:

$$x = 1$$

2. **Solve for where the derivative is undefined:**

The denominator, $$3(x-2)^{1/3}$$, is undefined when $$(x-2)^{1/3} = 0$$, which happens at:

$$x = 2$$

From the above analysis, the critical points are at $$x = 1$$ and $$x = 2$$. Thus, there are 2 critical points.

Therefore, the number of critical points of the function $$f(x)=(x-2)^{2 / 3}(2 x+1)$$ is:

**Option A**

</details>

---

### Q52. (JEE MAIN 2024 · medium)

For the function $$f(x)=(\cos x)-x+1, x \in \mathbb{R}$$, between the following two statements

(S1) $$f(x)=0$$ for only one value of $$x$$ in $$[0, \pi]$$.

(S2) $$f(x)$$ is decreasing in $$\left[0, \frac{\pi}{2}\right]$$ and increasing in $$\left[\frac{\pi}{2}, \pi\right]$$.

A. Both (S1) and (S2) are incorrect.
B. Only (S1) is correct.
C. Only (S2) is correct.
D. Both (S1) and (S2) are correct.

**Answer:** B

<details><summary>Solution</summary>

Let's analyze the function $$f(x) = (\cos x) - x + 1$$ over the interval $$[0, \pi]$$ and the statements provided.

First, let's consider statement (S1):

(S1) $$f(x)=0$$ for only one value of $$x$$ in $$[0, \pi]$$.

To examine this statement, we need to explore the zeros of the function $$f(x)$$ within the given interval. Let's define and analyze the function:

$$f(x) = \cos x - x + 1$$

We seek to determine if $$f(x) = 0$$ has only one solution in the interval $$[0, \pi]$$. To do this, we can use the Intermediate Value Theorem and the behavior of the function's derivative. First, compute the derivative of $$f(x)$$:

$$f'(x) = \frac{d}{dx}(\cos x - x + 1) = -\sin x - 1$$

The critical points occur when $$f'(x) = 0$$:

$$- \sin x - 1 = 0 \Rightarrow \sin x = -1$$.

The equation $$\sin x = -1$$ does not hold for any $$x$$ in $$[0, \pi]$$. Note that:

- For $$x \in [0, \frac{\pi}{2}]$$, $$\sin x$$ ranges from 0 to 1.

- For $$x \in [\frac{\pi}{2}, \pi]$$, $$\sin x$$ ranges from 1 to 0.

Since $$f'(x)$$ is always negative (i.e., $$f'(x) $$f(0) = \cos 0 - 0 + 1 = 1 + 1 = 2$$

$$f(\pi) = \cos \pi - \pi + 1 = -1 - \pi + 1 = -\pi$$

Given the continuous and strictly decreasing nature of $$f(x)$$ in $$[0, \pi]$$, by the Intermediate Value Theorem, there is exactly one value of $$x$$ in the interval $$[0, \pi]$$ where $$f(x) = 0$$, confirming (S1).

Now, let's consider statement (S2):

(S2) $$f(x)$$ is decreasing in $$\left[0, \frac{\pi}{2}\right]$$ and increasing in $$\left[\frac{\pi}{2}, \pi\right]$$.

We already analyzed that $$f'(x)$$ shows that $$f'(x) = -\sin x - 1$$ is always less than zero in $$[0, \pi]$$. No interval exists where the derivative is positive. This means that $$f(x)$$ is strictly decreasing throughout the entire interval of $$[0, \pi]$$, invalidating (S2).

Therefore, the correct option is:

**Option B**: Only (S1) is correct.

</details>

---

### Q53. (JEE MAIN 2024 · medium)

The interval in which the function $$f(x)=x^x, x>0$$, is strictly increasing is

A. $$(0, \infty)$$
B. $$\left(0, \frac{1}{e}\right]$$
C. $$\left[\frac{1}{e^2}, 1\right)$$
D. $$\left[\frac{1}{e}, \infty\right)$$

**Answer:** D

<details><summary>Solution</summary>

First note that  

$$f(x)=x^x=e^{\,x\ln x}\,,\quad x>0.$$  

Differentiating gives  

$$f'(x)=x^x\bigl(\ln x+1\bigr)\,. $$  

Since $x^x>0$, the sign of $f'(x)$ is the sign of $\ln x+1$.  Hence  

$ f'(x)>0\quad\Longleftrightarrow\quad \ln x>-1\quad\Longleftrightarrow\quad x>\frac1e. $  

So $f$ is strictly increasing for all $x>1/e$.  Among the given choices that corresponds to  

Option D: $\displaystyle\bigl[\tfrac1e,\infty\bigr)$.

</details>

---

### Q54. (JEE MAIN 2024 · medium)

Let a rectangle ABCD of sides 2 and 4 be inscribed in another rectangle PQRS such that the vertices of the rectangle ABCD lie on the sides of the rectangle PQRS. Let a and b be the sides of the rectangle PQRS when its area is maximum. Then (a+b)$$^2$$ is equal to :

A. 64
B. 80
C. 60
D. 72

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lwgejsnu/15565bcf-b8bf-4793-9f53-176aa69e81ff/facbac90-1771-11ef-910c-8da948f7ddd9/file-1lwgejsnv.png)

$$\begin{aligned}
& P D=4 \cos \theta \Rightarrow P S=4 \cos \theta+2 \sin \theta \\
& D S=2 \sin \theta \\
& A P=4 \sin \theta \\
& Q A=2 \cos \theta \Rightarrow P Q=2 \cos \theta+4 \sin \theta \\
& \Rightarrow \text { Area of } P Q R S=4(2 \cos \theta+\sin \theta)(\cos \theta+2 \sin \theta) \\
&=4\left[2 \cos ^2 \theta+2 \sin ^2 \theta+5 \sin \theta \cos \theta\right] \\
&=8+10 \sin 2 \theta
\end{aligned}$$

Area is maximum when $$\sin 2 \theta=1 \Rightarrow \theta=45^{\circ}$$

$$\Rightarrow$$ Maximum area $$=8+10=18$$

$$\therefore P S=4 \times \frac{1}{\sqrt{2}}+2 \times \frac{1}{\sqrt{2}}=\frac{6}{\sqrt{2}}$$

$$\begin{aligned}
& P Q=2 \times \frac{1}{\sqrt{2}}+4 \times \frac{1}{\sqrt{2}}=\frac{6}{\sqrt{2}} \\
\therefore \quad & (a+b)^2=\left(\frac{6}{\sqrt{2}}+\frac{6}{\sqrt{2}}\right)^2=\left(\frac{12}{\sqrt{2}}\right)=(6 \sqrt{2})^2=72
\end{aligned}$$

</details>

---

### Q55. (JEE MAIN 2024 · medium)

Let $$f(x)=x^5+2 x^3+3 x+1, x \in \mathbf{R}$$, and $$g(x)$$ be a function such that $$g(f(x))=x$$ for all $$x \in \mathbf{R}$$. Then $$\frac{g(7)}{g^{\prime}(7)}$$ is equal to :

A. 42
B. 7
C. 1
D. 14

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=x^5+2 x^3+3 x+1 \\
& g(f(x))=x . \quad \Rightarrow g^{\prime}(f(x)) f^{\prime}(x)=1 \\
\end{aligned}$$

$$\begin{aligned}
&\begin{aligned}
& \text { Now } \frac{g(7)}{g^{\prime}(7)} \\
& g(7) \Rightarrow f(x)=7 \\
& x^5+2 x^3+3 x+1=7 \\
& \Rightarrow x\left(x^4+2 x^2+3\right)=0 \\
& \Rightarrow x=1 \\
& \therefore g(7) \Rightarrow g(f(1))=1 \\
& \& ~g^{\prime}(f(x))=\frac{1}{f^{\prime}(x)} \\
& g^{\prime}(7) \\
& \Rightarrow f(x)=7 \Rightarrow x=1 \\
& \therefore g^{\prime}(7)=\frac{1}{f^{\prime}(1)} \\
& =\frac{1}{5 x^4+6 x^2+3} \\
& =\frac{1}{14} \\
& \therefore \frac{g(7)}{g^{\prime}(7)}=\frac{1}{\frac{1}{14}} \quad 14
\end{aligned}\\
\end{aligned}$$

</details>

---

### Q56. (JEE MAIN 2024 · medium)

For the function

$$f(x)=\sin x+3 x-\frac{2}{\pi}\left(x^2+x\right), \text { where } x \in\left[0, \frac{\pi}{2}\right],$$

consider the following two statements :

(I) $$f$$ is increasing in $$\left(0, \frac{\pi}{2}\right)$$.

(II) $$f^{\prime}$$ is decreasing in $$\left(0, \frac{\pi}{2}\right)$$.

Between the above two statements,

A. only (I) is true.
B. both (I) and (II) are true.
C. only (II) is true.
D. neither (I) nor (II) is true.

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\sin x+3 x-\frac{2}{\pi}\left(x^2+x\right), \text { where } x \in\left[0, \frac{\pi}{2}\right] \\
& f^{\prime}(x)=\cos x+3-\frac{2}{\pi}(2 x+1) \\
& =\cos x-\frac{4 x}{\pi}-\frac{2}{\pi}+3 \\
& \text { as } x \in\left[0, \frac{\pi}{2}\right] \\
& \frac{4 x}{\pi} \in[0,2]
\end{aligned}$$

$$\Rightarrow 3-\frac{2}{\pi}-\frac{4 x}{\pi}>0$$

and also $$\cos x>0$$ when $$x \in\left[0, \frac{\pi}{2}\right]$$

$$\Rightarrow f^{\prime}(x)>0$$

$$\Rightarrow f(x)$$ is increasing

Now, $$f^{\prime \prime}(x)=-\sin x-\frac{4}{\pi}Hence, $$f^{\prime}(x)$$ is decreasing

$$\therefore \quad$$ Both statements (I) and (II) are true

</details>

---

### Q57. (JEE MAIN 2024 · medium)

Let $$f(x)=3 \sqrt{x-2}+\sqrt{4-x}$$ be a real valued function. If $$\alpha$$ and $$\beta$$ are respectively the minimum and the maximum values of $$f$$, then $$\alpha^2+2 \beta^2$$ is equal to

A. 42
B. 38
C. 24
D. 44

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=3 \sqrt{x-2}+\sqrt{4-x} \\
& \text { Let } x=2 \sin ^2 \theta+4 \cos ^2 \theta \\
& =3 \sqrt{2 \sin ^2 \theta+4 \cos ^2 \theta-2}+\sqrt{4-2 \sin ^2 \theta-4 \cos ^2 \theta} \\
& =3 \sqrt{2 \cos ^2 \theta}+\sqrt{2 \sin ^2 \theta} \\
& =3 \sqrt{2}|\cos \theta|+\sqrt{2}|\sin \theta|
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow 3 \sqrt{2} \cos \theta+\sqrt{2} \sin \theta \leq \sqrt{18+2} \\
& \Rightarrow 3 \sqrt{2} \cos \theta+\sqrt{2} \sin \theta \leq \sqrt{20}
\end{aligned}$$

Minimum value exists when $$\theta=\frac{\pi}{2}$$

$$\begin{aligned}
& \text { So, minimum value }=\sqrt{2} \\
& \Rightarrow \alpha=\sqrt{2} \text { and } \beta=\sqrt{20} \\
& \Rightarrow \alpha^2+2 \beta^2=2+40 \\
& =42
\end{aligned}$$

</details>

---

### Q58. (JEE MAIN 2024 · medium)

Let the sum of the maximum and the minimum values of the function $$f(x)=\frac{2 x^2-3 x+8}{2 x^2+3 x+8}$$ be $$\frac{m}{n}$$, where $$\operatorname{gcd}(\mathrm{m}, \mathrm{n})=1$$. Then $$\mathrm{m}+\mathrm{n}$$ is equal to :

A. 217
B. 182
C. 201
D. 195

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\frac{2 x^2-3 x+8}{2 x^2+3 x+8}=y, 2 x^2+3 x+8>0 \quad \forall x \in \mathbb{R} \\
& \Rightarrow \quad x^2(2 y-2)+x(3 y+3)+8 y-8=0
\end{aligned}$$

Since $$x \in \mathbb{R}$$, the equation has real roots

$$\begin{aligned}
& \Rightarrow \quad D \geq 0 \\
& \Rightarrow(3 y+3)^2-4(2 y-2)(8 y-8) \geq 0 \\
& \Rightarrow 9(y+1)^2-64 y(y-1)^2 \geq 0 \\
& \Rightarrow(3 y+3)^2-(8 y-8)^2 \geq 0 \\
& \Rightarrow(11 y-5)(-5 y+11) \geq 0 \\
& \Rightarrow\left(y-\frac{5}{11}\right)\left(y-\frac{11}{5}\right) \leq 0 \\
& \Rightarrow y \in\left[\frac{5}{11}, \frac{11}{5}\right]
\end{aligned}$$

Sum of maximum and minimum value

$$\begin{aligned}
& y_{\max }+y_{\min }=\frac{5}{11}+\frac{11}{5}=\frac{25+121}{55} \\
& =\frac{146}{55}=\frac{m}{n} \Rightarrow m+n=201
\end{aligned}$$

</details>

---

### Q59. (JEE MAIN 2024 · medium)

If $5 f(x)+4 f\left(\frac{1}{x}\right)=x^2-2, \forall x \neq 0$ and $y=9 x^2 f(x)$, then $y$ is strictly increasing in :

A. $\left(0, \frac{1}{\sqrt{5}}\right) \cup\left(\frac{1}{\sqrt{5}}, \infty\right)$
B. $\left(-\frac{1}{\sqrt{5}}, 0\right) \cup\left(\frac{1}{\sqrt{5}}, \infty\right)$
C. $\left(-\frac{1}{\sqrt{5}}, 0\right) \cup\left(0, \frac{1}{\sqrt{5}}\right)$
D. $\left(-\infty, \frac{1}{\sqrt{5}}\right) \cup\left(0, \frac{1}{\sqrt{5}}\right)$

**Answer:** B

<details><summary>Solution</summary>

$$
5 f(x)+4 f(1 / x)=x^2-2
$$ ........(1)

Replace $x$ by $1 / x$

$$
5 f(1 / x)+4 f(x)=\frac{1}{x^2}-2
$$ ..........(2)

Multiply equation (1) by 5 and multiply equation (2) by 4 and then subtract equation (2) from (1)

$\begin{aligned} & 25 f(x)-16 f(x)=5 x^2-10-\frac{4}{x^2}+8 \\\\ & 9 f(x)=5 x^2-\frac{4}{x^2}-2 \\\\ & 9 f(x)=\frac{5 x^4-4-2 x^2}{x^2}\end{aligned}$

$\begin{aligned} & y=9 x^2 f(x) \\\\ & y=5 x^4-2 x^2-4 \\\\ & y^{\prime}=20 x^3-4 x \\\\ & \text { Put } y^{\prime}>0 \\\\ & 20 x^3-4 x>0 \\\\ & 5 x^3-x>0 \\\\ & x\left(5 x^2-1\right)>0\end{aligned}$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lt4ueirs/bdaf4cf1-dcad-4fa2-b9ed-fb23b230da96/ec3f4080-d5b1-11ee-954c-abbae7354768/file-6y3zli1lt4ueirt.png)

$x \in\left(-\frac{1}{\sqrt{5}}, 0\right) \cup\left(\frac{1}{\sqrt{5}}, \infty\right)$

</details>

---

### Q60. (JEE MAIN 2024 · medium)

Let $$f: \rightarrow \mathbb{R} \rightarrow(0, \infty)$$ be strictly increasing function such that $$\lim _\limits{x \rightarrow \infty} \frac{f(7 x)}{f(x)}=1$$. Then, the value of $$\lim _\limits{x \rightarrow \infty}\left[\frac{f(5 x)}{f(x)}-1\right]$$ is equal to

A. 0
B. 4
C. 1
D. 7/5

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& f: R \rightarrow(0, \infty) \\
& \lim _{x \rightarrow \infty} \frac{f(7 x)}{f(x)}=1
\end{aligned}$$

$$\because \mathrm{f}$$ is increasing

$$\begin{aligned}
& \therefore \mathrm{f}(\mathrm{x})<\mathrm{f}(5 \mathrm{x})<\mathrm{f}(7 \mathrm{x}) \\
& \because \frac{\mathrm{f}(\mathrm{x})}{\mathrm{f}(\mathrm{x})}<\frac{\mathrm{f}(5 \mathrm{x})}{\mathrm{f}(\mathrm{x})}<\frac{\mathrm{f}(7 \mathrm{x})}{\mathrm{f}(\mathrm{x})} \\
& 1<\lim _{\mathrm{x} \rightarrow \infty} \frac{\mathrm{f}(5 \mathrm{x})}{\mathrm{f}(\mathrm{x})}<1 \\
& \therefore\left[\frac{\mathrm{f}(5 \mathrm{x})}{\mathrm{f}(\mathrm{x})}-1\right] \\
& \Rightarrow 1-1=0
\end{aligned}$$

</details>

---

### Q61. (JEE MAIN 2024 · hard)

If the function $$f:(-\infty,-1] \rightarrow(a, b]$$ defined by $$f(x)=e^{x^3-3 x+1}$$ is one - one and onto, then the distance of the point $$P(2 b+4, a+2)$$ from the line $$x+e^{-3} y=4$$ is :

A. $$2 \sqrt{1+e^6}$$
B. $$\sqrt{1+e^6}$$
C. $$3 \sqrt{1+e^6}$$
D. $$4 \sqrt{1+e^6}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=e^{x^3-3 x+1} \\
& f^{\prime}(x)=e^{x^3-3 x+1} \cdot\left(3 x^2-3\right) \\
& =e^{x^3-3 x+1} \cdot 3(x-1)(x+1)
\end{aligned}$$

For $$\mathrm{f}^{\prime}(\mathrm{x}) \geq 0$$

$$\therefore \mathrm{f}(\mathrm{x})$$ is increasing function

$$\begin{aligned}
& \therefore \mathrm{a}=\mathrm{e}^{-\infty}=0=\mathrm{f}(-\infty) \\
& \mathrm{b}=\mathrm{e}^{-1+3+1}=\mathrm{e}^3=\mathrm{f}(-1) \\
& \mathrm{P}(2 \mathrm{~b}+4, \mathrm{a}+2) \\
& \therefore \mathrm{P}\left(2 \mathrm{e}^3+4,2\right)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsjw7x98/08591748-2ee9-41c3-9af0-f822bc19a883/916485c0-ca2c-11ee-8854-3b5a6c9e9092/file-6y3zli1lsjw7x99.png)

$$\mathrm{d}=\frac{\left(2 \mathrm{e}^3+4\right)+2 \mathrm{e}^{-3}-4}{\sqrt{1+\mathrm{e}^{-6}}}=2 \sqrt{1+\mathrm{e}^6}$$

</details>

---

### Q62. (JEE MAIN 2024 · medium)

$$\text { If } f(x)=\left|\begin{array}{ccc}
x^3 & 2 x^2+1 & 1+3 x \\
3 x^2+2 & 2 x & x^3+6 \\
x^3-x & 4 & x^2-2
\end{array}\right| \text { for all } x \in \mathbb{R} \text {, then } 2 f(0)+f^{\prime}(0) \text { is equal to }$$

A. 24
B. 18
C. 42
D. 48

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& f(0)=\left|\begin{array}{ccc}
0 & 1 & 1 \\
2 & 0 & 6 \\
0 & 4 & -2
\end{array}\right|=12 \\
& f^{\prime}(x)=\left|\begin{array}{ccc}
3 x^2 & 4 x & 3 \\
3 x^2+2 & 2 x & x^3+6 \\
x^3-x & 4 & x^2-2
\end{array}\right|+
\end{aligned}$$

$$\begin{aligned}
& \left|\begin{array}{ccc}
x^3 & 2 x^2+1 & 1+3 x \\
6 x & 2 & 3 x^2 \\
x^3-x & 4 & x^2-2
\end{array}\right|+ \\
& \left|\begin{array}{ccc}
x^3 & 2 x^2+1 & 1+3 x \\
3 x^2+2 & 2 x & x^3+6 \\
3 x^2-1 & 0 & 2 x
\end{array}\right| \\
& \therefore f^{\prime}(0)=\left|\begin{array}{ccc}
0 & 0 & 3 \\
2 & 0 & 6 \\
0 & 4 & -2
\end{array}\right|+\left|\begin{array}{ccc}
0 & 1 & 1 \\
0 & 2 & 0 \\
0 & 4 & -2
\end{array}\right|+\left|\begin{array}{ccc}
0 & 1 & 1 \\
2 & 0 & 6 \\
-1 & 0 & 0
\end{array}\right| \\
& =24-6=18 \\
& \therefore 2 f(0)+f^{\prime}(0)=42
\end{aligned}$$

</details>

---

### Q63. (JEE MAIN 2024 · medium)

Let $$f(x)=(x+3)^2(x-2)^3, x \in[-4,4]$$. If $$M$$ and $$m$$ are the maximum and minimum values of $$f$$, respectively in $$[-4,4]$$, then the value of $$M-m$$ is

A. 108
B. 392
C. 608
D. 600

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{f}^{\prime}(\mathrm{x})=(\mathrm{x}+3)^2 \cdot 3(\mathrm{x}-2)^2+(\mathrm{x}-2)^3 2(\mathrm{x}+3) \\
& =5(\mathrm{x}+3)(\mathrm{x}-2)^2(\mathrm{x}+1) \\
& \mathrm{f}^{\prime}(\mathrm{x})=0, \mathrm{x}=-3,-1,2
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsoxw4nw/e2162195-84ee-4126-95ca-5b36a9ae1ecf/06e90dc0-ccf3-11ee-a330-494dca5e9a63/file-6y3zli1lsoxw4nx.png)

$$\begin{aligned}
& f(-4)=-216 \\
& f(-3)=0, f(4)=49 \times 8=392 \\
& M=392, m=-216 \\
& M-m=392+216=608 \\
& \text { Ans }=\text { '3' }
\end{aligned}$$

</details>

---

### Q64. (JEE MAIN 2024 · medium)

The maximum area of a triangle whose one vertex is at $$(0,0)$$ and the other two vertices lie on the curve $$y=-2 x^2+54$$ at points $$(x, y)$$ and $$(-x, y)$$, where $$y>0$$, is :

A. 108
B. 122
C. 88
D. 92

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsqngokt/b3ef22bc-e563-4b45-a320-95a6d263c505/cf5ad1d0-cde3-11ee-a0d3-7b75c4537559/file-6y3zli1lsqngoku.png)

Area of $$\Delta$$

$$\begin{aligned}
& =\frac{1}{2}\left|\begin{array}{ccc}
0 & 0 & 1 \\
x & y & 1 \\
-x & y & 1
\end{array}\right| \\
& \Rightarrow\left|\frac{1}{2}(x y+x y)\right|=|x y| \\
& \operatorname{Area}(\Delta)=|x y|=\left|x\left(-2 x^2+54\right)\right| \\
& \frac{d(\Delta)}{d x}=\left|\left(-6 x^2+54\right)\right| \Rightarrow \frac{d \Delta}{d x}=0 \text { at } x=3 \\
& \text { Area }=3(-2 \times 9+54)=108
\end{aligned}$$

</details>

---

### Q65. (JEE MAIN 2024 · easy)

The function $$f(x)=\frac{x}{x^2-6 x-16}, x \in \mathbb{R}-\{-2,8\}$$

A. decreases in $$(-\infty,-2) \cup(-2,8) \cup(8, \infty)$$
B. increases in $$(-\infty,-2) \cup(-2,8) \cup(8, \infty)$$
C. decreases in $$(-2,8)$$ and increases in $$(-\infty,-2) \cup(8, \infty)$$
D. decreases in $$(-\infty,-2)$$ and increases in $$(8, \infty)$$

**Answer:** A

<details><summary>Solution</summary>

$$f(x)=\frac{x}{x^2-6 x-16}$$

Now,

$$\begin{aligned}
& \mathrm{f}^{\prime}(\mathrm{x})=\frac{-\left(\mathrm{x}^2+16\right)}{\left(\mathrm{x}^2-6 \mathrm{x}-16\right)^2} \\
& \mathrm{f}^{\prime}(\mathrm{x})Thus $$f(x)$$ is decreasing in

$$(-\infty,-2) \cup(-2,8) \cup(8, \infty)$$

</details>

---

### Q66. (JEE MAIN 2024 · medium)

The function $$f(x)=2 x+3(x)^{\frac{2}{3}}, x \in \mathbb{R}$$, has

A. exactly one point of local minima and no point of local maxima
B. exactly one point of local maxima and exactly one point of local minima
C. exactly two points of local maxima and exactly one point of local minima
D. exactly one point of local maxima and no point of local minima

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=2 x+3(x)^{\frac{2}{3}} \\
& f^{\prime}(x)=2+2 x^{\frac{-1}{3}} \\
& =2\left(1+\frac{1}{x^{\frac{1}{3}}}\right) \\
& =2\left(\frac{x^{\frac{1}{3}}+1}{x^{\frac{1}{3}}}\right)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsr8t6nc/4c9643cb-de77-44b7-86fb-da033b7c270c/4abc4680-ce37-11ee-9412-cd4f9c6f2c40/file-6y3zli1lsr8t6nd.png)

So, maxima (M) at x = $$-$$1 & minima (m) at x = 0

</details>

---

### Q67. (JEE MAIN 2024 · medium)

Consider the function $$f:\left[\frac{1}{2}, 1\right] \rightarrow \mathbb{R}$$ defined by $$f(x)=4 \sqrt{2} x^3-3 \sqrt{2} x-1$$. Consider the statements

(I) The curve $$y=f(x)$$ intersects the $$x$$-axis exactly at one point.

(II) The curve $$y=f(x)$$ intersects the $$x$$-axis at $$x=\cos \frac{\pi}{12}$$.

Then

A. Both (I) and (II) are correct.
B. Only (I) is correct.
C. Both (I) and (II) are incorrect.
D. Only (II) is correct.

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{f}^{\prime}(\mathrm{x})=12 \sqrt{2} \mathrm{x}^2-3 \sqrt{2} \geq 0 \text { for }\left[\frac{1}{2}, 1\right] \\
& \mathrm{f}\left(\frac{1}{2}\right)$$\mathrm{f}(1)>0 \Rightarrow(\mathrm{A})$$ is correct.

$$f(x)=\sqrt{2}\left(4 x^3-3 x\right)-1=0$$

Let $$\cos \alpha=\mathrm{x}$$,

$$\cos 3 \alpha=\cos \frac{\pi}{4} \Rightarrow \alpha=\frac{\pi}{12}$$

$$\mathrm{x}=\cos \frac{\pi}{12}$$

(4) is correct.

</details>

---

### Q68. (JEE MAIN 2024 · medium)

Let $$g(x)=3 f\left(\frac{x}{3}\right)+f(3-x)$$ and $$f^{\prime \prime}(x)>0$$ for all $$x \in(0,3)$$. If $$g$$ is decreasing in $$(0, \alpha)$$ and increasing in $$(\alpha, 3)$$, then $$8 \alpha$$ is :

A. 0
B. 24
C. 18
D. 20

**Answer:** C

<details><summary>Solution</summary>

$$g(x)=3 f\left(\frac{x}{3}\right)+f(3-x) \text { and } f^{\prime \prime}(x)>0 \forall x \in(0,3)$$

$$\Rightarrow \mathrm{f}^{\prime}(\mathrm{x})$$ is increasing function

$$\begin{aligned}
& g^{\prime}(x)=3 \times \frac{1}{3} \cdot f^{\prime}\left(\frac{x}{3}\right)-f^{\prime}(3-x) \\
& =f^{\prime}\left(\frac{x}{3}\right)-f^{\prime}(3-x)
\end{aligned}$$

If $$\mathrm{g}$$ is decreasing in $$(0, \alpha)$$

$$\begin{aligned}
& \mathrm{g}^{\prime}(\mathrm{x})Therefore $$\alpha=\frac{9}{4}$$

Then $$8 \alpha=8 \times \frac{9}{4}=18$$

</details>

---

### Q69. (JEE MAIN 2024 · medium)

Let the set of all values of $$p$$, for which $$f(x)=\left(p^2-6 p+8\right)\left(\sin ^2 2 x-\cos ^2 2 x\right)+2(2-p) x+7$$ does not have any critical point, be the interval $$(a, b)$$. Then $$16 a b$$ is equal to _________.


**Answer:** 252

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\left(p^2-6 p+8\right)\left(\sin ^2 2 x-\cos ^2 2 x\right) +2(2-p) x+7 \\
& f(x)=-\cos 4 x\left(p^2-6 p+8\right)+2(2-p) x+7 \\
& f^{\prime}(x)=4 \sin 4 x\left(p^2-6 p+8\right)+2(2-p) \neq 0 \\
& 2(2-p)+\left[-4\left(p^2-6 p+8\right), 4\left(p^2-6 p+8\right)\right] \\
& \Rightarrow\left[-4 p^2+24 p-32,4 p^2-24 p+32\right]+(4-2 p) \\
& {\left[-4 p^2+22 p-28,4 p^2-26 p+36\right]} \\
& {[(p-2)(-4 p+14),(p-2)(4 p-18)]} \\
& \Rightarrow(p-2)[(-4 p+14), 4 p-18] \Rightarrow p \in\left(\frac{7}{2}, \frac{9}{2}\right) \\
& \Rightarrow a=\frac{7}{2}, b=\frac{9}{2} \\
& \Rightarrow 16 a b=4 \times 63=252
\end{aligned}$$

</details>

---

### Q70. (JEE MAIN 2024 · hard)

Let the set of all positive values of $$\lambda$$, for which the point of local minimum of the function $$(1+x(\lambda^2-x^2))$$ satisfies $$\frac{x^2+x+2}{x^2+5 x+6}<0$$, be $$(\alpha, \beta)$$. Then $$\alpha^2+\beta^2$$ is equal to _________.


**Answer:** 39

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lw3i47n9/78e3808f-b6b1-4774-ad57-06e016fc0e17/bd7fae50-1059-11ef-abcd-c333ada72a30/file-1lw3i47na.png)

$$\begin{aligned}
& f(x)=1+x\left(\lambda^2-x^2\right) \\
& f(x)=-x^3+\left(\lambda^2 x+1\right) \\
& f^{\prime}(x)=-3 x^2+\lambda^2 \\
& x= \pm \frac{\lambda}{\sqrt{3}}
\end{aligned}$$

$$-\frac{\lambda}{\sqrt{3}}$$ should satisfy the given condition

$$\begin{aligned}
& \frac{x^2+x+2}{x^2+5 x+6}<6 \\
& \frac{1}{(x+2)(x+3)}<0
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lw3i5n3l/0bfecb58-7297-4604-ad51-f617b9a67d6c/e53eda10-1059-11ef-abcd-c333ada72a30/file-1lw3i5n3m.png)

$$\begin{aligned}
&\begin{aligned}
& x \in(-3,-2) \\
& -3<-\frac{\lambda}{\sqrt{3}}<-2 \\
& -3 \sqrt{3}<-\lambda<-2 \sqrt{3} \\
& 2 \sqrt{3}<\lambda<3 \sqrt{3} \\
& \left.\begin{array}{l}
\alpha=2 \sqrt{3} \\
\beta=2 \sqrt{3}
\end{array}\right\} \\
& (2 \sqrt{3})^2+(3 \sqrt{2})^2 \\
& 12+27 \\
\end{aligned}\\
&39
\end{aligned}$$

</details>

---

### Q71. (JEE MAIN 2024 · medium)

Let $$\mathrm{A}$$ be the region enclosed by the parabola $$y^2=2 x$$ and the line $$x=24$$. Then the maximum area of the rectangle inscribed in the region $$\mathrm{A}$$ is ________.


**Answer:** 128

<details><summary>Solution</summary>

$$\begin{aligned}
& y^2=2 x \\
& a=\left(\frac{1}{2}\right)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lw4uhftn/eaae4a9d-2d8a-4b86-93c7-b8b3dfc45e4c/e388a2b0-1116-11ef-b9cb-b5e0fe4ba33b/file-1lw4uhfto.png)

$$\begin{aligned}
& A(t)=2 t \times\left(24-\frac{t^2}{2}\right) \\
& A=48 t-t^3
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lw4uiqqc/051e5d6a-5dcd-41d3-92ba-260c0a74c2b1/07c4e940-1117-11ef-b9cb-b5e0fe4ba33b/file-1lw4uiqqd.png)

$$\begin{aligned}
& \frac{d A}{d t}=48-3 t^2 \\
& 48-3 t^2=0 \\
& 3 t^2=48 \\
& t^2=16 \\
& t= \pm 4
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lw4uomxr/b876dfc7-50c6-4c89-9214-81e07c07cec0/abb17af0-1117-11ef-b9cb-b5e0fe4ba33b/file-1lw4uomxs.png)

$$\begin{aligned}
& A(4)=48 \times 4-4^3 \\
& =192-64 \\
& A(4)=128
\end{aligned}$$

</details>

---

### Q72. (JEE MAIN 2024 · hard)

Let the maximum and minimum values of $$\left(\sqrt{8 x-x^2-12}-4\right)^2+(x-7)^2, x \in \mathbf{R}$$ be $$\mathrm{M}$$ and $$\mathrm{m}$$, respectively. Then $$\mathrm{M}^2-\mathrm{m}^2$$ is equal to _________.


**Answer:** 1600

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Let } y=\sqrt{8 x-x^2-12} \Rightarrow(x-4)^2+y^2=2^2 \\
& \Rightarrow d=(y-4)^2+(x-7)^2
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lweqs4gr/cb92f82c-cbcf-4ca2-8ad5-d05029ed7bb2/3ea356b0-1688-11ef-9ee8-13752e98d8d6/file-1lweqs4gs.png)

$$\begin{aligned}
\Rightarrow & M=P A^2=16+25=41 \\
& m=P Q^2=(\sqrt{16+9}-2)^2=9 \\
\Rightarrow & M^2-m^2=1681-81=1600
\end{aligned}$$

</details>

---

### Q73. (JEE MAIN 2024 · medium)

Let $$f(x)=2^x-x^2, x \in \mathbb{R}$$. If $$m$$ and $$n$$ are respectively the number of points at which the curves $$y=f(x)$$ and $$y=f^{\prime}(x)$$ intersect the $$x$$-axis, then the value of $$\mathrm{m}+\mathrm{n}$$ is ___________.


**Answer:** 5

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lt307bt9/dd10aeba-887c-4185-a5fe-218e2ee9b2bf/09af1ae0-d4af-11ee-8384-811001421c41/file-1lt307bta.png)

$$\begin{aligned}
& \therefore \mathrm{m}=3 \\
& \mathrm{f}^{\prime}(\mathrm{x})=2^{\mathrm{x}} \ln 2-2 \mathrm{x}=0 \\
& 2^{\mathrm{x}} \ln 2=2 \mathrm{x}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lt30872c/dd61fe66-bd37-4697-9d03-3f699eeb03a7/21d35f50-d4af-11ee-8384-811001421c41/file-1lt30872d.png)

$$\begin{aligned}
& \therefore \mathrm{n}=2 \\
& \Rightarrow \mathrm{m}+\mathrm{n}=5
\end{aligned}$$

</details>

---

### Q74. (JEE MAIN 2024 · hard)

Let for a differentiable function $f:(0, \infty) \rightarrow \mathbf{R}, f(x)-f(y) \geqslant \log _{\mathrm{e}}\left(\frac{x}{y}\right)+x-y, \forall x, y \in(0, \infty)$. Then $\sum\limits_{n=1}^{20} f^{\prime}\left(\frac{1}{n^2}\right)$ is equal to ____________.


**Answer:** 2890

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)-f(y) \geq \ln x-\ln y+x-y \\
& \frac{f(x)-f(y)}{x-y} \geq \frac{\ln x-\ln y}{x-y}+1
\end{aligned}$$

Let $$x>y$$

$$\lim _\limits{y \rightarrow x} f^{\prime}\left(x^{-}\right) \geq \frac{1}{x}+1\quad\text{.... (1)}$$

Let $$x$$\lim _\limits{y \rightarrow x} f^{\prime}\left(x^{+}\right) \leq \frac{1}{x}+1 \quad\text{.... (2)}$$

$$\begin{aligned}
& \mathrm{f}^1\left(\mathrm{x}^{-}\right)=\mathrm{f}^1\left(\mathrm{x}^{+}\right) \\
& \mathrm{f}^1(\mathrm{x})=\frac{1}{\mathrm{x}}+1 \\
& \mathrm{f}^{\prime}\left(\frac{1}{\mathrm{x}^2}\right)=\mathrm{x}^2+1
\end{aligned}$$

$$\begin{aligned}
& \sum_{x=1}^{20}\left(x^2+1\right)=\sum_{x-1}^{20} x^2+20 \\
& =\frac{20 \times 21 \times 41}{6}+20 \\
& =2890
\end{aligned}$$

</details>

---

### Q75. (JEE MAIN 2023 · medium)

For the differentiable function $$f: \mathbb{R}-\{0\} \rightarrow \mathbb{R}$$, let $$3 f(x)+2 f\left(\frac{1}{x}\right)=\frac{1}{x}-10$$, then $$\left|f(3)+f^{\prime}\left(\frac{1}{4}\right)\right|$$ is equal to

A. 13
B. $$\frac{29}{5}$$
C. $$\frac{33}{5}$$
D. 7

**Answer:** A

<details><summary>Solution</summary>

- Given the equation: $$3f(x) + 2f\left(\frac{1}{x}\right) = \frac{1}{x} - 10$$

- Replace $$x$$ with $$\frac{1}{x}$$ in the original equation: 

$$3f\left(\frac{1}{x}\right) + 2f(x) = x - 10$$

- Now, we have two equations:

$$3f(x) + 2f\left(\frac{1}{x}\right) = \frac{1}{x} - 10$$

$$3f\left(\frac{1}{x}\right) + 2f(x) = x - 10$$

- By adding the two equations, we can find $$f(x)$$:

$$5f(x) = \frac{3}{x} - 2x - 10$$

- Now, let's differentiate both sides with respect to $$x$$:

$$5f'(x) = -\frac{3}{x^2} - 2$$

- Now, we can find the values for $$f(3)$$ and $$f'\left(\frac{1}{4}\right)$$:

$$f(3) = \frac{1}{5}(1 - 6 - 10) = -3$$

$$f'\left(\frac{1}{4}\right) = \frac{1}{5}(-48 - 2) = -10$$

- Finally, calculate the expression we are interested in :

$$\left|f(3) + f'\left(\frac{1}{4}\right)\right| = \left|-3 - 10\right| = 13$$

</details>

---

### Q76. (JEE MAIN 2023 · medium)

Let $$f(x)=\frac{\sin x+\cos x-\sqrt{2}}{\sin x-\cos x}, x \in[0, \pi]-\left\{\frac{\pi}{4}\right\}$$. Then $$f\left(\frac{7 \pi}{12}\right) f^{\prime \prime}\left(\frac{7 \pi}{12}\right)$$ is equal to

A. $$\frac{2}{3 \sqrt{3}}$$
B. $$\frac{2}{9}$$
C. $$\frac{-1}{3 \sqrt{3}}$$
D. $$\frac{-2}{3}$$

**Answer:** B

<details><summary>Solution</summary>

$$f(x)=\frac{\sin x+\cos x-\sqrt{2}}{\sin x-\cos x}$$

$$
\begin{aligned}
& =\frac{\frac{1}{\sqrt{2}} \sin x+\frac{1}{\sqrt{2}} \cos x-1}{\frac{1}{\sqrt{2}} \sin x-\frac{1}{\sqrt{2}} \cos x} \\\\
& =\frac{\cos \left(x-\frac{\pi}{4}\right)-1}{\sin \left(x-\frac{\pi}{4}\right)} \\\\
& =\frac{-2 \sin ^2\left(\frac{x}{2}-\frac{\pi}{8}\right)}{2 \sin \left(\frac{x}{2}-\frac{\pi}{8}\right) \cos \left(\frac{x}{2}-\frac{\pi}{8}\right)}
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow f(x)=-\tan \left(\frac{x}{2}-\frac{\pi}{8}\right) \\\\
& \Rightarrow f^{\prime}(x)=-\frac{1}{2} \sec ^2\left(\frac{x}{2}-\frac{\pi}{8}\right)
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow f^{\prime \prime}(x)=-\frac{1}{2} \cdot 2 \sec \left(\frac{x}{2}-\frac{\pi}{8}\right) \cdot \sec \left(\frac{x}{2}-\frac{\pi}{8}\right)\tan \left(\frac{x}{2}-\frac{\pi}{8}\right) \times \frac{1}{2} \\\\
& =-\frac{1}{2} \sec ^2\left(\frac{x}{2}-\frac{\pi}{8}\right) \cdot \tan \left(\frac{x}{2}-\frac{\pi}{8}\right)
\end{aligned}
$$

$$
\begin{aligned}
& \text { Now, } f\left(\frac{7 \pi}{12}\right) f^{\prime \prime}\left(\frac{7 \pi}{12}\right) \\\\
& =-\tan \left(\frac{7 \pi}{24}-\frac{\pi}{8}\right) \times \frac{-1}{2} \sec ^2\left(\frac{7 \pi}{24}-\frac{\pi}{8}\right) \times \tan \left(\frac{7 \pi}{24}-\frac{\pi}{8}\right) \\\\
& =\frac{1}{2} \tan ^2\left(\frac{\pi}{6}\right) \times \sec ^2 \frac{\pi}{6} \\\\
& =\frac{1}{2} \times \frac{1}{3} \times \frac{4}{3}=\frac{2}{9}
\end{aligned}
$$

</details>

---

### Q77. (JEE MAIN 2023 · medium)

If $$2 x^{y}+3 y^{x}=20$$, then $$\frac{d y}{d x}$$ at $$(2,2)$$ is equal to :

A. $$-\left(\frac{3+\log _{e} 16}{4+\log _{e} 8}\right)$$
B. $$-\left(\frac{2+\log _{e} 8}{3+\log _{e} 4}\right)$$
C. $$-\left(\frac{3+\log _{e} 8}{2+\log _{e} 4}\right)$$
D. $$-\left(\frac{3+\log _{e} 4}{2+\log _{e} 8}\right)$$

**Answer:** B

<details><summary>Solution</summary>

Given, $2 x^y+3 y^x=20$ ..........(i)

Let $u=x^y$

On taking log both sides, we get 

$\log u=y \log x$

On differentiating both sides with respect to $x$, we get

$$
\begin{array}{rlrl} 
& \frac{1}{u} \frac{d u}{d x}  =y \frac{1}{x}+\log x \frac{d y}{d x} \\\\
& \Rightarrow  \frac{d u}{d x}  =u\left(\frac{y}{x}+\log x \frac{d y}{d x}\right) \\\\
& \Rightarrow  \frac{d u}{d x}  =x^y\left(\frac{y}{x}+\log x \frac{d y}{d x}\right) .........(ii)
\end{array}
$$

Also, let $v=y^x$ 

On taking log both sides, we get 

$\log v=x \log y$

On differentiating both sides, we get

$$
\begin{array}{rlrl} 
& \frac{1}{v} \frac{d v}{d x}  =x \frac{1}{y} \frac{d y}{d x}+\log y \cdot 1 \\\\
&\Rightarrow \frac{d v}{d x}  =v\left(\frac{x}{y} \frac{d y}{d x}+\log y\right) \\\\
&\Rightarrow \frac{d v}{d x}  =y^x\left(\frac{x}{y} \frac{d y}{d x}+\log y\right) ..........(iii)
\end{array}
$$

Now, from Equation (i), $2 u+3 v=20$

$$
\begin{aligned}
& \Rightarrow 2 \frac{d u}{d x}+3 \frac{d v}{d x}=0 \\\\
& \Rightarrow 2 x^y\left(\frac{y}{x}+\log x \frac{d y}{d x}\right)+3 y^x\left(\frac{x}{y} \frac{d y}{d x}+\log y\right)=0 \text { [Using Eqs. (ii) and (iii)] }
\end{aligned}
$$

On putting $x=2$ and $y=2$, we get

$$
\begin{aligned}
& 2(4)\left(1+\log 2 \frac{d y}{d x}\right)+3(4)\left(\frac{d y}{d x}+\log 2\right)=0 \\\\
& \Rightarrow \frac{d y}{d x}(8 \log 2+12)+(8+12 \log 2)=0 \\\\
& \Rightarrow \frac{d y}{d x}=-\left(\frac{2+3 \log 2}{3+2 \log 2}\right) \\\\
& \Rightarrow \frac{d y}{d x}=-\left(\frac{2+\log 8}{3+\log 4}\right)
\end{aligned}
$$

</details>

---

### Q78. (JEE MAIN 2023 · medium)

If $$y(x)=x^{x},x > 0$$, then $$y''(2)-2y'(2)$$ is equal to

A. $$4(\log_{e}2)^{2}+2$$
B. $$8\log_{e}2-2$$
C. $$4\log_{e}2+2$$
D. $$4(\log_{e}2)^{2}-2$$

**Answer:** D

<details><summary>Solution</summary>

$\begin{aligned} & y=x^x \\\\ & y^{\prime}=x^x(1+\ln x) \\\\ & y^{\prime \prime}=x^x(1+\ln x)^2+\frac{x^x}{x} \\\\ & f^{\prime \prime}(2)-2 f^{\prime}(2)=\left(4(1+\ln 2)^2+2\right)-(2)(4(1+\ln 2)) \\\\ & =4\left(1+(\ln 2)^2\right)+2-8 \\\\ & =4(\ln 2)^2-2 \\\\ & \end{aligned}$

</details>

---

### Q79. (JEE MAIN 2023 · medium)

Let $$f(x) = 2x + {\tan ^{ - 1}}x$$ and $$g(x) = {\log _e}(\sqrt {1 + {x^2}}  + x),x \in [0,3]$$. Then

A. there exists $$\widehat x \in [0,3]$$ such that $$f'(\widehat x) < g'(\widehat x)$$
B. there exist $$0 < {x_1} < {x_2} < 3$$ such that $$f(x) < g(x),\forall x \in ({x_1},{x_2})$$
C. $$\min f'(x) = 1 + \max g'(x)$$
D. $$\max f(x) > \max g(x)$$

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& f^{\prime}(x)=2+\frac{1}{1+x^2}, g^{\prime}(x)=\frac{1}{\sqrt{x^2+1}} \\\\
& f^{\prime \prime}(x)=-\frac{2 x}{\left(1+x^2\right)^2}<0 \\\\
& g^{\prime \prime}(x)=-\frac{1}{2}\left(x^2+1\right)^{-3 / 2} \cdot 2 x<0 \\\\
& \left.f^{\prime}(x)\right|_{\min }=f^{\prime}(3)=2+\frac{1}{10}=\frac{21}{10} \\\\
& \left.g^{\prime}(x)\right|_{\max }=g^{\prime}(0)=1 \\\\
& \left.f^{\prime}(x)\right|_{\max }=f(3)=2+\tan ^{-1} 3 \\\\
& \left.g(x)\right|_{\max }=g(3)=\ln (3+\sqrt{10})<\ln <7<2
\end{aligned}
$$

</details>

---

### Q80. (JEE MAIN 2023 · hard)

Let $$y=f(x)=\sin ^{3}\left(\frac{\pi}{3}\left(\cos \left(\frac{\pi}{3 \sqrt{2}}\left(-4 x^{3}+5 x^{2}+1\right)^{\frac{3}{2}}\right)\right)\right)$$. Then, at x = 1,

A. $$2 y^{\prime}+\sqrt{3} \pi^{2} y=0$$
B. $$y^{\prime}+3 \pi^{2} y=0$$
C. $$\sqrt{2} y^{\prime}-3 \pi^{2} y=0$$
D. $$2 y^{\prime}+3 \pi^{2} y=0$$

**Answer:** D

<details><summary>Solution</summary>

$f(x)=\sin ^{3}\left(\frac{\pi}{3} \cos \left(\frac{\pi}{3 \sqrt{2}}\left(-4 x^{3}+5 x^{2}+1\right)^{3 / 2}\right)\right)$

$$
\begin{aligned}
& f^{\prime}(x)=3 \sin ^{2}\left(\frac{\pi}{3} \cos \left(\frac{\pi}{3 \sqrt{2}}\left(-4 x^{3}+5 x^{2}+1\right)^{3 / 2}\right)\right) \\\\
& \cos \left(\frac{\pi}{3} \cos \left(\frac{\pi}{3 \sqrt{2}}\left(-4 x^{3}+5 x^{2}+1\right)^{3 / 2}\right)\right) \\\\
& \frac{\pi}{3}\left(-\sin \left(\frac{\pi}{3 \sqrt{2}}\left(-4 x^{3}+5 x^{2}+1\right)^{3 / 2}\right)\right) \\\\
& \frac{\pi}{3 \sqrt{2}} \frac{3}{2}\left(-4 x^{3}+5 x^{3}+1\right)^{1 / 2}\left(-12 x^{2}+10 x\right)
\end{aligned}
$$

$f^{\prime}(1)=\frac{3 \pi^{2}}{16}$

$$
\begin{aligned}
& f(1)=\sin ^{3}\left(\frac{\pi}{3} \cos \left(\frac{\pi}{3 \sqrt{2}} 2 \sqrt{2}\right)\right) \\\\
&=\sin ^{3}\left(-\frac{\pi}{6}\right)=\frac{-1}{8} \\\\
& \therefore 2 f^{\prime}(1)+3 \pi^{2} f(1)=0
\end{aligned}
$$

</details>

---

### Q81. (JEE MAIN 2023 · medium)

Let $$f$$ and $$g$$ be the twice differentiable functions on $$\mathbb{R}$$ such that

$$f''(x)=g''(x)+6x$$

$$f'(1)=4g'(1)-3=9$$

$$f(2)=3g(2)=12$$.

Then which of the following is NOT true?

A. $$g(-2)-f(-2)=20$$
B. There exists $$x_0\in(1,3/2)$$ such that $$f(x_0)=g(x_0)$$
C. $$|f'(x)-g'(x)| < 6\Rightarrow -1 < x < 1$$
D. If $$-1 < x < 2$$, then $$|f(x)-g(x)| < 8$$

**Answer:** D

<details><summary>Solution</summary>

$$f''(x) = g''(x) + 6x$$

$$ \Rightarrow f'(x) = g'(x) + 3{x^2} + C$$

$$f'(1) = g'(1) + 3 + C$$

$$ \Rightarrow g = 3 + 3 + C \Rightarrow C = 3$$

$$ \Rightarrow f'(x) = g'(x) + 3{x^2} + 3$$

$$ \Rightarrow f(x) = g(x) + {x^2} + 3x + C'$$

$$x = 2$$

$$f(2) = g(2) + 14 + C'$$

$$12 = 4 + 14 + C'$$

$$ \Rightarrow C' =  - 6$$

$$ \Rightarrow f(x) = g(2) + {x^3} + 3x - 6$$

$$f( - 2) = g( - 2) - 8 - 6 - 6$$

$$g( - 2) - f( - 2) = 20$$

$$f'(x) - g'(x) = 3{x^2} + 3$$

$$x \in ( - 1,1)$$

$$3{x^2} + 3 \in (0,6)$$

$$ \Rightarrow f'(x) - g'(x) \in (0,6)$$
$$f(x) - g(x) = {x^3} + 3x - 6$$

At $$x =  - 1$$

$$|f( - 1) - g( - 1)| = 10$$

$$\therefore$$ Option (4) is false.

</details>

---

### Q82. (JEE MAIN 2023 · medium)

Let $$y(x) = (1 + x)(1 + {x^2})(1 + {x^4})(1 + {x^8})(1 + {x^{16}})$$. Then $$y' - y''$$ at $$x =  - 1$$ is equal to

A. 496
B. 976
C. 464
D. 944

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& y=\frac{1-x^{32}}{1-x}=1+x+x^2+x^3+\ldots+x^{31} \\\\
& y^{\prime}=1+2 x+3 x^2+\ldots+31 x^{30} \\\\
& y^{\prime}(-1)=1-2+3-4+\ldots+31=16 \\\\
& y^{\prime \prime}(x)=2+6 x+12 x^2+\ldots+31.30 x^{29} \\\\
& y^{\prime \prime}(-1)=2-6+12 \ldots 31.30=480 \\\\
& y^{\prime \prime}(-1)-y^{\prime}(-1)=-496
\end{aligned}
$$

</details>

---

### Q83. (JEE MAIN 2023 · medium)

If $$f(x) = {x^3} - {x^2}f'(1) + xf''(2) - f'''(3),x \in \mathbb{R}$$, then

A. $$2f(0) - f(1) + f(3) = f(2)$$
B. $$f(1) + f(2) + f(3) = f(0)$$
C. $$f(3) - f(2) = f(1)$$
D. $$3f(1) + f(2) = f(3)$$

**Answer:** A

<details><summary>Solution</summary>

$$
f(x)=x^3-x^2 f^{\prime}(1)+x f^{\prime \prime}(2)-f^{\prime \prime \prime}(3), x \in R
$$

Let $\mathrm{f}^{\prime}(1)=\mathrm{a}, \mathrm{f}^{\prime \prime}(2)=\mathrm{b}, \mathrm{f}^{\prime \prime \prime}(3)=\mathrm{c}$

$$
\begin{aligned}
& f(x)=x^3-a x^2+b x-c \\\\
& f^{\prime}(x)=3 x^2-2 a x+b \\\\
& f^{\prime \prime}(x)=6 x-2 a \\\\
& f^{\prime \prime \prime}(x)=6 \\\\
& c=6, a=3, b=6 \\\\
& f(x)=x^3-3 x^2+6 x-6 \\\\
& f(1)=-2, f(2)=2, f(3)=12, f(0)=-6 \\\\
& 2 f(0)-f(1)+f(3)=2=f(2)
\end{aligned}
$$

</details>

---

### Q84. (JEE MAIN 2023 · medium)

Let $$f(x)=\sum_\limits{k=1}^{10} k x^{k}, x \in \mathbb{R}$$. If $$2 f(2)+f^{\prime}(2)=119(2)^{\mathrm{n}}+1$$ then $$\mathrm{n}$$ is equal to ___________


**Answer:** 10

<details><summary>Solution</summary>

Given, $f(x)=\sum_\limits{k=1}^{10} k x^{k}$

$$
\begin{aligned}
& f(x)=x+2 x^2+\ldots \ldots \ldots+10 x^{10} \\\\
& f(x) . x=x^2+2 x^3+\ldots \ldots \ldots+9 x^{10}+10 x^{11} \\\\
& f(x)(1-x)=x+x^2+x^3+\ldots \ldots \ldots+x^{10}-10 x^{11} \\\\
& \therefore f(x)=\frac{x\left(1-x^{10}\right)}{(1-x)^2}-\frac{10 x^{11}}{(1-x)}
\end{aligned}
$$

$$ \Rightarrow $$ $$
f(x)=\frac{x-x^{11}-10 x^{11}+10 x^{12}}{(1-x)^2} = \frac{10 x^{12}-11 x^{11}+x}{(1-x)^2}
$$

So, 

$$
\begin{aligned}
& f(2)=2\left(1-2^{10}\right)+10 \cdot 2^{11} \\\\
& =2+18 \cdot 2^{10}
\end{aligned}
$$

$$f'\left( x \right) = {{{{\left( {1 - x} \right)}^2}\left( {120{x^{11}} - 121{x^{10}} + 1} \right) + 2\left( {1 - x} \right)\left( {10{x^{12}} - {{11.x}^{11}} + 2} \right)} \over {{{\left( {1 - x} \right)}^4}}}$$

So,

$$f'\left( x \right) = {{1\left( {{{120.2}^{11}} - {{121.2}^{10}} + 1} \right) + 2\left( { - 1} \right)\left( {{{10.2}^{12}} - {{11.2}^{11}} + 2} \right)} \over {{{\left( { - 1} \right)}^4}}}$$

= $${2^{10}}\left( {83} \right) - 3$$

Hence $2 f(2)+f^{\prime}(2)=119.2^{10}+1$

$$
\Rightarrow \text { So, } \mathrm{n}=10
$$

</details>

---

### Q85. (JEE MAIN 2023 · medium)

If $$f(x)=x^{2}+g^{\prime}(1) x+g^{\prime \prime}(2)$$ and $$g(x)=f(1) x^{2}+x f^{\prime}(x)+f^{\prime \prime}(x)$$, then the value of $$f(4)-g(4)$$ is equal to ____________.


**Answer:** 14

<details><summary>Solution</summary>

Let $g^{\prime}(1)=a$ and $g^{\prime \prime}(2)=b$

$\Rightarrow f(x)=x^{2}+a x+b$

Now, $f(1)=1+a+b ; f^{\prime}(x)=2 x+a ; f^{\prime \prime}(x)=2$

$g(x)=(1+a+b) x^{2}+x(2 x+a)+2$

$\Rightarrow g(x)=(a+b+3) x^{2}+a x+2$

$\Rightarrow g^{\prime}(x)=2 x(a+b+3)+a \Rightarrow g^{\prime}(1)=2(a+b+3)$$+a=a$

$\Rightarrow a+b+3=0$ .......(1)

$g^{\prime \prime}(x)=2(a+b+3)=b$

$\Rightarrow 2 a+b+6=0$ ........(2)

Solving (i) and (ii), we get

$a=-3$ and $b=0$

$f(x)=x^{2}-3 x$ and $g(x)=-3 x+2$

$f(4)=4$ and $g(4)=-12+2=-10$

$\Rightarrow f(4)-g(4)=16-2=14$

</details>

---

### Q86. (JEE MAIN 2023 · medium)

Let $$f^{1}(x)=\frac{3 x+2}{2 x+3}, x \in \mathbf{R}-\left\{\frac{-3}{2}\right\}$$ For $$\mathrm{n} \geq 2$$, define $$f^{\mathrm{n}}(x)=f^{1} \mathrm{o} f^{\mathrm{n}-1}(x)$$. If $$f^{5}(x)=\frac{\mathrm{a} x+\mathrm{b}}{\mathrm{b} x+\mathrm{a}}, \operatorname{gcd}(\mathrm{a}, \mathrm{b})=1$$, then $$\mathrm{a}+\mathrm{b}$$ is equal to ____________.


**Answer:** 3125

<details><summary>Solution</summary>

$$f'(x) = {{3x + 2} \over {2x + 3}}x \in R - \left\{ { - {3 \over 2}} \right\}$$

$${f^5}(x) = {f_o}{f_o}{f_o}{f_o}f(x)$$

$${f_o}f(x) = {{13x + 12} \over {12x + 13}}$$

$${f_o}{f_o}{f_o}{f_o}f(x) = {{1563x + 1562} \over {1562x + 1563}}$$

$$ \equiv {{ax + b} \over {bx + a}}$$

$$\therefore$$ $$a = 1563,b = 1562$$

$$ = 3125$$

</details>

---

### Q87. (JEE MAIN 2023 · medium)

Let $$f:\mathbb{R}\to\mathbb{R}$$ be a differentiable function that satisfies the relation $$f(x+y)=f(x)+f(y)-1,\forall x,y\in\mathbb{R}$$. If $$f'(0)=2$$, then $$|f(-2)|$$ is equal to ___________.


**Answer:** 3

<details><summary>Solution</summary>

$f(x+y)=f(x)+f(y)-1$

$$
\begin{aligned}
& f^{\prime}(x)=\lim _{h \rightarrow 0} \frac{f(x+h)-f(x)}{h} \\\\
& f^{\prime}(x)=\lim _{h \rightarrow 0} \frac{f(h)-f(0)}{h}=f^{\prime}(0)=2 \\\\
& f^{\prime}(x)=2 \Rightarrow d y=2 d x \\\\
& y=2 x+C \\\\
& \mathrm{x}=0, \mathrm{y}=1, \mathrm{c}=1 \\\\
& \mathrm{y}=2 \mathrm{x}+1 \\\\
& |f(-2)|=|-4+1|=|-3|=3
\end{aligned}
$$

</details>

---

### Q88. (JEE MAIN 2023 · medium)

$$\max _\limits{0 \leq x \leq \pi}\left\{x-2 \sin x \cos x+\frac{1}{3} \sin 3 x\right\}=$$

A. $$\frac{5 \pi+2+3 \sqrt{3}}{6}$$
B. 0
C. $$\frac{\pi+2-3 \sqrt{3}}{6}$$
D. $$\pi$$

**Answer:** A

<details><summary>Solution</summary>

Given the function:

$$
f(x) = x - 2\sin{x}\cos{x} + \frac{1}{3}\sin{3x}
$$

We want to find the maximum value of this expression for $$0 \leq x \leq \pi$$.

Step 1: Rewrite the expression

Notice that we can rewrite the expression as:

$$
f(x) = x - \sin{2x} + \frac{1}{3}\sin{3x}
$$

Step 2: Find the first derivative

Now, let's find the derivative of this expression with respect to $$x$$:

$$
f'(x) = 1 - 2\cos{2x} + \cos{3x}
$$

Step 3: Find the critical points

To find the critical points, we set $$f'(x) = 0$$:

$$
1 - 2\cos{2x} + \cos{3x} = 0
$$

Step 4: Solve for x

This equation can be rewritten as:

$$
(2\cos{x} + \sqrt{3})(2\cos{x} - \sqrt{3})(\cos{x} - 1) = 0
$$

We get three possible solutions for $$x$$:

$$
\cos{x} = \frac{-\sqrt{3}}{2}, \frac{\sqrt{3}}{2}, 1
$$

Which gives us:
$$
x = \frac{5\pi}{6}, \frac{\pi}{6}, 0
$$

Step 5: Find the second derivative

Now, let's find the second derivative of the expression:

$$
f''(x) = 4\sin{2x} - 3\sin{3x}
$$

Step 6: Analyze the critical points
Evaluate the second derivative at the critical points:

- $$f''\left(\frac{5\pi}{6}\right) = -2\sqrt{3} - \sqrt{3} < 0$$, indicating a local maximum.

- $$f''\left(\frac{\pi}{6}\right) = 2\sqrt{3} - \sqrt{3} > 0$$, indicating a local minimum.

- $$f''(0) = 0$$, inconclusive.

Step 7: Evaluate the function at the local maximum point and the boundary points
Since we are looking for the maximum value of $$f(x)$$, we can now evaluate the function at the local maximum point and the boundary points:

- $$f\left(\frac{5\pi}{6}\right) = \frac{5\pi}{6} + \frac{\sqrt{3}}{2} + \frac{1}{3} = \frac{5\pi + 2 + 3\sqrt{3}}{6}$$

- $$f(0) = 0$$

- $$f(\pi) = \pi$$

Step 8: Compare the values
The maximum value of $$f(x)$$ is given by $$f\left(\frac{5\pi}{6}\right) = \frac{5\pi + 2 + 3\sqrt{3}}{6}$$.

</details>

---

### Q89. (JEE MAIN 2023 · hard)

If the local maximum value of the function $$f(x)=\left(\frac{\sqrt{3 e}}{2 \sin x}\right)^{\sin ^{2} x}, x \in\left(0, \frac{\pi}{2}\right)$$ , is $$\frac{k}{e}$$, then $$\left(\frac{k}{e}\right)^{8}+\frac{k^{8}}{e^{5}}+k^{8}$$ is equal to

A. $$e^{3}+e^{6}+e^{10}$$
B. $$e^{3}+e^{5}+e^{11}$$
C. $$e^{3}+e^{6}+e^{11}$$
D. $$e^{5}+e^{6}+e^{11}$$

**Answer:** C

<details><summary>Solution</summary>

$$
\text { Let } y=\left(\frac{\sqrt{3 e}}{2 \sin x}\right)^{\sin ^2 x}
$$

$$
\ln \mathrm{y}=\sin ^2 \mathrm{x} \cdot \ln \left(\frac{\sqrt{3 \mathrm{e}}}{2 \sin \mathrm{x}}\right)
$$

$$
\frac{1}{y} y^{\prime}=\ln \left(\frac{\sqrt{3 e}}{2 \sin x}\right) 2 \sin x \cos x+\sin ^2 x \frac{2 \sin x}{\sqrt{3 e}} \frac{\sqrt{3 e}}{2}(-\operatorname{cosec} x \cot x)
$$

For maxima or minima, $$
\frac{d y}{d x}=0
$$

$$
\Rightarrow \ln \left(\frac{\sqrt{3 e}}{2 \sin x}\right) 2 \sin x \cos x-\sin x \cos x=0
$$

$$
\Rightarrow \sin x \cos x\left[2 \ln \left(\frac{\sqrt{3 e}}{2 \sin x}\right)-1\right]=0
$$

$$
\Rightarrow \ln \left(\frac{3 \mathrm{e}}{4 \sin ^2 \mathrm{x}}\right)=1
$$

$$
\Rightarrow \frac{3 e}{4 \sin ^2 x}=e
$$

$$
\Rightarrow \sin ^2 x=\frac{3}{4}
$$

$$
\Rightarrow \sin \mathrm{x}=\frac{\sqrt{3}}{2} \quad\left(\text { as } \mathrm{x} \in\left(0, \frac{\pi}{2}\right)\right)
$$

$$
\Rightarrow \text { Local max value }=\left(\frac{\sqrt{3 \mathrm{e}}}{\sqrt{3}}\right)^{3 / 4}=\mathrm{e}^{3 / 8}=\frac{\mathrm{k}}{\mathrm{e}}
$$

$$
\Rightarrow \mathrm{k}^8=\mathrm{e}^{11}
$$

$$ \therefore $$ $$
\left(\frac{k}{e}\right)^8+\frac{k^8}{e^5}+k^8=e^3+e^6+e^{11}
$$

</details>

---

### Q90. (JEE MAIN 2023 · hard)

Let $$f:[2,4] \rightarrow \mathbb{R}$$ be a differentiable function such that $$\left(x \log _{e} x\right) f^{\prime}(x)+\left(\log _{e} x\right) f(x)+f(x) \geq 1, x \in[2,4]$$ with $$f(2)=\frac{1}{2}$$ and $$f(4)=\frac{1}{4}$$.

Consider the following two statements :

(A) : $$f(x) \leq 1$$, for all $$x \in[2,4]$$

(B) : $$f(x) \geq \frac{1}{8}$$, for all $$x \in[2,4]$$

Then,

A. Neither statement (A) nor statement (B) is true
B. Only statement (A) is true
C. Only statement (B) is true
D. Both the statements $$(\mathrm{A})$$ and (B) are true

**Answer:** D

<details><summary>Solution</summary>

Given, $$\left(x \log _{e} x\right) f^{\prime}(x)+\left(\log _{e} x\right) f(x)+f(x) \geq 1, x \in[2,4]$$

$$

\left(x\log _e x\right) f^{\prime}(x)+f(x)\left[\log _e x+1\right] \geq 1$$

$$ \Rightarrow $$ $$
\frac{d}{d x}\left[x \log _e x f(x)\right] \geq 1$$

$$
\begin{aligned}
&\Rightarrow  \frac{d}{d x}\left[x \log _e x f(x)-x\right] \geq 0 \quad\left[\because \frac{d}{d x}(x)=1\right] \\\\
& \forall x \in[2,4]
\end{aligned}
$$

Let $g(x)=x \log _e x f(x)-x$

As $g(x) \geq 0, \forall x \in[2,4], 
g(x)$ is an increasing function in $[2,4]$

$$
\begin{aligned}
g(2) & =2 \log _e 2 f(2)-2 \\\\
& =\log _e 2-2 \quad\left[\because f(x)=\frac{1}{2}\right]
\end{aligned}
$$

$$
\begin{aligned}
& g(4)=4 \log _e 4 f(4)-4=\log _e 4-4 \\\\

&=2\left(\log _e 2-2\right)\\\\
& {\left[\therefore f(4)=\frac{1}{4}\right] }
\end{aligned}
$$

As, $g(x)$ is an increasing function,

$$
\begin{aligned}
& g(2) \leq g(x) \leq g(4) \\\\
& \log _e 2-2 \leq g(x) \leq 2\left(\log _e 2-2\right) \\\\
& \log _e 2-2 \leq x \log _e x f(x)-x \leq 2\left(\log _e 2-2\right)
\end{aligned}
$$

$$
\frac{\log _e 2-2+x}{x \log _e x} \leq f(x) \leq \frac{2\left(\log _e 2-2\right)+x}{x \log _e x}
$$

$$
\begin{aligned}
& \text {Now for } x \in[2,4] \\\\
& \begin{aligned}
\frac{\log _e 2-2+x}{x \log _e x} & \leq \frac{2\left(\log _e 2-2\right)+e^2}{2 \log _e 2} =1-\frac{1}{\log _e 2}\frac{1}{8}
\end{aligned}
$$

$$
\therefore f(x) \geq \frac{1}{8}, \forall x \in[2,4]
$$

Hence, both statements $A$ and $B$ are true.

**Note :** LMVT on $(\mathrm{yx}(\ln \mathrm{x}))$ not satisfied.

Hence no such function exists.

Therefore it should be bonus.

</details>

---

### Q91. (JEE MAIN 2023 · medium)

Let $$\mathrm{g}(x)=f(x)+f(1-x)$$ and $$f^{\prime \prime}(x) > 0, x \in(0,1)$$. If $$\mathrm{g}$$ is decreasing in the interval $$(0, a)$$ and increasing in the interval $$(\alpha, 1)$$, then $$\tan ^{-1}(2 \alpha)+\tan ^{-1}\left(\frac{1}{\alpha}\right)+\tan ^{-1}\left(\frac{\alpha+1}{\alpha}\right)$$ is equal to :

A. $$\frac{3 \pi}{4}$$
B. $$\pi$$
C. $$\frac{5 \pi}{4}$$
D. $$\frac{3 \pi}{2}$$

**Answer:** B

<details><summary>Solution</summary>

We have, $g(x)=f(x)+f(1-x)$ 

Differentiating both side, we get 

$g^{\prime}(x)=f^{\prime}(x)-f^{\prime}(1-x)$ 

As $f^{\prime \prime}(x)>0, f^{\prime}(x)$ is an increasing function.

Also, $g(x)=f(x)+f(2 a-x)$ is always symmetric about $x=a$

So, $g(x)=f(x)+f(1-x)$ is also symmetric about $x=1 / 2$

$\therefore g$ is decreasing in the interval $(0,1 / 2)$ and increasing in the interval $(1 / 2,1)$.

Now,

$$
\begin{aligned}
& \tan ^{-1} 2 \alpha+\tan ^{-1}\left(\frac{1}{2}\right)+\tan ^{-1}\left(\frac{\alpha+1}{\alpha}\right) \\\\
& =\tan ^{-1} 1+\tan ^{-1}(2)+\tan ^{-1} 3=\pi
\end{aligned}
$$

</details>

---

### Q92. (JEE MAIN 2023 · medium)

The slope of tangent at any point (x, y) on a curve $$y=y(x)$$ is $${{{x^2} + {y^2}} \over {2xy}},x > 0$$. If $$y(2) = 0$$, then a value of $$y(8)$$ is :

A. $$ - 4\sqrt 2 $$
B. $$2\sqrt 3 $$
C. $$4\sqrt 3 $$
D. $$ - 2\sqrt 3 $$

**Answer:** C

<details><summary>Solution</summary>

Let the slope of tangent at any point 

$(x, y)$ on a curve $y=y(x)$ is $\frac{d y}{d x}$

According to the question, $\frac{d y}{d x}=\frac{x^2+y^2}{2 x y}(x>0)$
[Given]

$$
\begin{aligned}
&\text { Let }  y=v x \Rightarrow \frac{d y}{d x}=v+x \frac{d v}{d x} \\\\
&\Rightarrow  v+x \frac{d v}{d x}=\frac{x^2+v^2 x^2}{2 v x^2}=\frac{1+v^2}{2 v} \\\\
&\Rightarrow  x \frac{d v}{d x}=\frac{1+v^2}{2 v}-v=\frac{1-v^2}{2 v}
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow \int \frac{2 v d v}{1-v^2}=\int \frac{d x}{x} \text { [Taking integration on both sides] } \\\\
& \Rightarrow-\ln \left|1-v^2\right|=\ln x-\ln c \\\\
& \Rightarrow  \ln \left(1-v^2\right) x=\ln c \quad(c=\text { constant }) \\\\
& \Rightarrow \left(1-y^2 / x^2\right) \cdot x=c \\\\
& \Rightarrow \left(x^2-y^2\right)=c x
\end{aligned}
$$

Put $y(2)=0 \Rightarrow c=2$

$$
\begin{array}{rlrl} 
& \therefore  x^2-y^2 =2 x \\\\
& \therefore  y^2 =x^2-2 x \\\\
& \Rightarrow  y(x) = \pm \sqrt{x^2-2 x}
\end{array}
$$

Put $x=8$, we get

$$
\Rightarrow y(8)= \pm \sqrt{64-16}= \pm \sqrt{48}= \pm 4 \sqrt{3}
$$

</details>

---

### Q93. (JEE MAIN 2023 · medium)

A square piece of tin of side 30 cm is to be made into a box without top by cutting a square from each corner and folding up the flaps to form a box. If the volume of the box is maximum, then its surface area (in cm$$^2$$) is equal to :

A. 1025
B. 900
C. 800
D. 675

**Answer:** C

<details><summary>Solution</summary>

Given, length of square sheet of side is $30 \mathrm{~cm}$.

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnbdiknq/edf7bbaa-df8b-4c8e-bede-daa23c7634e0/12049450-6280-11ee-95f7-df7702d42956/file-6y3zli1lnbdiknr.png)

Let, side of small square be $x \mathrm{~cm}$.

Since, a square piece of tin is to be made into a box without top by cutting square from each corner and folding up the flaps to from a box. Then, this shape formed a cuboidal shape.

Thus, volume of the box $(V)$

$$
\begin{aligned}

& =(30-2 x)(30-2 x) x \\\\
&\Rightarrow  V =x(30-2 x)^2
\end{aligned}
$$

On differentiating both side with respect to $x$, we get

$$
\begin{aligned}
\frac{d V}{d x} & =(30-2 x)^2+x\{2(30-2 x) \cdot(-2)\} \\\\
& =(30-2 x)^2-4 x(30-2 x) \\\\
& =(30-2 x)\{30-6 x\}
\end{aligned}
$$

Therefore, maximum of $V, \frac{d V}{d x}=0$

$$
\begin{array}{ll}
&\Rightarrow  (30-2 x)(30-6 x)=0 \\\\
&\Rightarrow  x=15 \text { or } x=5 \quad[x=15 \text { (not taken) }]
\end{array} 
$$

Thus, $x=5$

So, the surface area

$$
\begin{array}{ll}
=4 \times(30-2 x) \times x+(30-2 x)^2 & \\\\
=4 \times(30-10) \times 5+(30-10)^2 & (\text { Put } x=5) \\\\
=400+400=800 &
\end{array}
$$

</details>

---

### Q94. (JEE MAIN 2023 · medium)

The sum of the absolute maximum and minimum values of the function $$f(x)=\left|x^{2}-5 x+6\right|-3 x+2$$ in the interval $$[-1,3]$$ is equal to :

A. 13
B. 24
C. 10
D. 12

**Answer:** C

<details><summary>Solution</summary>

The sum of the absolute maximum and minimum values of the function $$f(x) = \left|x^2 - 5x + 6\right| - 3x + 2$$ in the interval $$[-1, 3]$$ can be found by finding the maximum and minimum values of $$f(x)$$ in this interval and then adding them.

First, let's find the critical points of $$f(x)$$. To do this, we will find the zeros of the expression inside the absolute value:

$$x^2 - 5x + 6 = 0$$

Solving this quadratic equation, we find that the zeros are $$x = 2$$ and $$x = 3$$. These are the critical points of $$f(x)$$.

Next, we evaluate $$f(x)$$ at these critical points and at the endpoints of the interval $$[-1, 3]$$:

$$f(-1) = \left|(-1)^2 - 5(-1) + 6\right| - 3(-1) + 2 = 17$$

$$f(2) = \left|(2)^2 - 5(2) + 6\right| - 3(2) + 2 = -4$$

$$f(3) = \left|(3)^2 - 5(3) + 6\right| - 3(3) + 2 = -7$$

So, the minimum value of $$f(x)$$ is $$-7$$ and the maximum value is $$17$$.

So, the sum of the absolute maximum and minimum values of the function is $$-7 + 17 = 10$$.

**Note :** The absolute maximum and minimum values of a function are the largest and smallest values that the function takes on a given interval, respectively. These values are also called the "extrema" of the function. The absolute maximum value is the highest point on the graph of the function, and the absolute minimum value is the lowest point.

</details>

---

### Q95. (JEE MAIN 2023 · medium)

A wire of length $$20 \mathrm{~m}$$ is to be cut into two pieces. A piece of length $$l_{1}$$ is bent to make a square of area $$A_{1}$$ and the other piece of length $$l_{2}$$ is made into a circle of area $$A_{2}$$. If $$2 A_{1}+3 A_{2}$$ is minimum then $$\left(\pi l_{1}\right): l_{2}$$ is equal to :

A. 6 : 1
B. 1 : 6
C. 4 : 1
D. 3 : 1

**Answer:** A

<details><summary>Solution</summary>

$ \ell_{1}+\ell_{2}=20 \Rightarrow \frac{\mathrm{d} \ell_{2}}{\mathrm{~d} \ell_{1}}=-1$

$\mathrm{A}_{1}=\left(\frac{\ell_{1}}{4}\right)^{2}$ and $\mathrm{A}_{2}=\pi\left(\frac{\ell_{2}}{2 \pi}\right)^{2}$

Let $\mathrm{S}=2 \mathrm{~A}_{1}+3 \mathrm{~A}_{2}=\frac{\ell_{1}^{2}}{8}+\frac{3 \ell_{2}^{2}}{4 \pi}$

$\frac{\mathrm{ds}}{\mathrm{d} \ell_1}=0 \Rightarrow \frac{2 \ell_{1}}{8}+\frac{6 \ell_{2}}{4 \pi} \cdot \frac{\mathrm{d} \ell_{2}}{\mathrm{~d} \ell_{1}}=0$

$\Rightarrow \frac{\ell_{1}}{4}=\frac{6 \ell_{2}}{4 \pi} $

$\Rightarrow \frac{\pi \ell_{1}}{\ell_{2}}=6$

</details>

---

### Q96. (JEE MAIN 2023 · medium)

If the functions $f(x)=\frac{x^3}{3}+2 b x+\frac{a x^2}{2}$ 

and $g(x)=\frac{x^3}{3}+a x+b x^2, a \neq 2 b$ 

have a common extreme point, then $a+2 b+7$ is equal to :

A. 6
B. $\frac{3}{2}$
C. 3
D. 4

**Answer:** A

<details><summary>Solution</summary>

$$f'(x)=x^2+2b+ax$$

$$g'(x)=x^2+a+2bx$$

$$\Rightarrow x=1$$ is common root

$$a+2b+1=0$$

</details>

---

### Q97. (JEE MAIN 2023 · medium)

The number of points on the curve $$y=54 x^{5}-135 x^{4}-70 x^{3}+180 x^{2}+210 x$$ at which the normal lines are parallel to $$x+90 y+2=0$$ is :

A. 2
B. 3
C. 4
D. 0

**Answer:** C

<details><summary>Solution</summary>

$$y'=270x^4-540x^3-210x^2+360x+210$$

Slope of normal $$=-\frac{1}{90}$$

$$\therefore$$ Slope of tangent = 90

$$\therefore$$ Number of normal will be number of solutions of

$$270x^4-540x^3-210x^2+360x+210=90$$

$$\Rightarrow 9x^4-18x^3-7x^2+12x+4=0$$

$$\therefore x=1,2,-\frac{1}{3},-\frac{2}{3}$$ are roots

</details>

---

### Q98. (JEE MAIN 2023 · medium)

Let the function $$f(x) = 2{x^3} + (2p - 7){x^2} + 3(2p - 9)x - 6$$ have a maxima for some value of $$x  0$$. Then, the set of all values of p is

A. $$\left( { - {9 \over 2},{9 \over 2}} \right)$$
B. $$\left( {{9 \over 2},\infty } \right)$$
C. $$\left( {0,{9 \over 2}} \right)$$
D. $$\left( { - \infty ,{9 \over 2}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$f^{\prime}(x)=6 x^{2}+2 x(2 p-7)+3(2 p-9)$

$x_{1}0$

$\Rightarrow f^{\prime}(0)<0$

$\Rightarrow p<\frac{9}{2}$

$$p  \in \left( { - \infty ,{9 \over 2}} \right)$$

</details>

---

### Q99. (JEE MAIN 2023 · medium)

Let $$x=2$$ be a local minima of the function $$f(x)=2x^4-18x^2+8x+12,x\in(-4,4)$$. If M is local maximum value of the function $$f$$ in ($$-4,4)$$, then M =

A. $$18\sqrt6-\frac{33}{2}$$
B. $$18\sqrt6-\frac{31}{2}$$
C. $$12\sqrt6-\frac{33}{2}$$
D. $$12\sqrt6-\frac{31}{2}$$

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& f(x)=8 x^3-36 x+8 \\\\
& =4\left(2 x^3-9 x+2\right) \\\\
& =4(x-2)\left(2 x^2+4 x-1\right) \\\\
& =4(x-2)\left(x-\frac{-2+\sqrt{6}}{2}\right)\left(x-\frac{-2 \sqrt{6}}{2}\right)
\end{aligned}
$$

Local maxima occurs at $x=\frac{-2+\sqrt{6}}{2}=x_0$

$$
f\left(x_0\right)=12 \sqrt{6}-\frac{33}{2}
$$

</details>

---

### Q100. (JEE MAIN 2023 · medium)

Let $$f:(0,1)\to\mathbb{R}$$ be a function defined $$f(x) = {1 \over {1 - {e^{ - x}}}}$$, and $$g(x) = \left( {f( - x) - f(x)} \right)$$. Consider two statements

(I) g is an increasing function in (0, 1)

(II) g is one-one in (0, 1)

Then,

A. Both (I) and (II) are true
B. Neither (I) nor (II) is true
C. Only (II) is true
D. Only (I) is true

**Answer:** A

<details><summary>Solution</summary>

$g(x)=f(-x)-f(x)$

$$
\begin{aligned}
& =\frac{1}{1-e^{x}}-\frac{1}{1-e^{-x}} \\\\
& =\frac{1}{1-e^{x}}-\frac{e^{x}}{e^{x}-1} \\\\
& =\frac{1+e^{x}}{1-e^{x}} \\\\
g^{\prime}(x) & =\frac{\left(1-e^{x}\right) e^{x}-\left(1+e^{x}\right)\left(-e^{x}\right)}{\left(1-e^{x}\right)^{2}} \\\\
& =\frac{e^{x}-2 e^{x}+e^{x}+2 e^{x}}{\left(1-e^{x}\right)^{2}}>0
\end{aligned}
$$

So both statements are correct

</details>

---

### Q101. (JEE MAIN 2023 · medium)

Consider the triangles with vertices $A(2,1), B(0,0)$ and $C(t, 4), t \in[0,4]$.

If the maximum and the minimum perimeters of such triangles are obtained at 

$t=\alpha$ and $t=\beta$ respectively, then $6 \alpha+21 \beta$ is equal to ___________.


**Answer:** 48

<details><summary>Solution</summary>

We have a triangle with vertices $A(2,1)$, $B(0,0)$, and $C(t, 4)$, where $t$ belongs to the interval $[0,4]$.

We want to find the maximum and minimum perimeters of such triangles, which occur at $t=\alpha$ and $t=\beta$, respectively.

To find the minimum perimeter, we use a geometric approach. Reflect point $B$ over the line $y=4$ to get $B'(0,8)$. The line segment $AB'$ intersects the line $y=4$ (which is the $y$-coordinate of point $C$) at the point which gives the minimum perimeter.

![](https://app-content.cdn.examgoal.net/image/1li61mesu/46698a3c-f1f2-4c38-a7f4-cdbe7d5c6371/8f09b1d0-fc94-11ed-8452-d7b44c8805e4/file-1li61mesv.png)

The slope of $AB'$ is :

$$m_{AB'} = \frac{8 - 1}{0 - 2} = \frac{-7}{2}$$

The equation of the line $AB'$ is then $y - 1 = m_{AB'}(x - 2)$, or $7x + 2y = 16$.

Solving this equation for $y = 4$ yields $x = \frac{8}{7}$. So, the minimum perimeter is achieved at point $C\left(\frac{8}{7}, 4\right)$, so $\beta = \frac{8}{7}$.

For the maximum perimeter, we notice that it will be achieved when point $C$ is either at $(0,4)$ or at $(4,4)$, since these are the furthest points from $A(2,1)$ within the range of $t$. By calculating the perimeters at these points, we find that the maximum perimeter is achieved at $\alpha = 4$.

Finally, we calculate $6\alpha + 21\beta = 6 \cdot 4 + 21 \cdot \frac{8}{7} = 24 + 24 = 48$.

Therefore, $6\alpha + 21\beta = 48$.

</details>

---

### Q102. (JEE MAIN 2023 · medium)

Let the quadratic curve passing through the point $$(-1,0)$$ and touching the line $$y=x$$ at $$(1,1)$$ be $$y=f(x)$$. Then the $$x$$-intercept of the normal to the curve at the point $$(\alpha, \alpha+1)$$ in the first quadrant is __________.


**Answer:** 11

<details><summary>Solution</summary>

Let the quadratic curve be $f(x)=a x^2+b x+c$

The curve passes through $(-1,0)$ 

$0=a-b+c \Rightarrow a+c=b$ ..........(i)

The curve also passes through $(1,1)$

$$
\begin{gathered}
a+b+c=1 .........(ii)\\\\
2 b=1 \Rightarrow b=\frac{1}{2}
\end{gathered}
$$

$$
f^{\prime}(x)=2 a x+b
$$

Slope tangent of curve $=f^{\prime}(x)$ at $(1,1)=2 a+b$ 

Slope of line $y=x$ is 1

$$
\begin{aligned}
&\therefore 2 a+b  =1 \\\\
&2 a+\frac{1}{2}  =1 \Rightarrow a=\frac{1}{4} \\\\
&c  =1-a-b \Rightarrow c=\frac{1}{4}
\end{aligned}
$$

$$
\begin{aligned}
& f(x)=\frac{1}{4} x^2+\frac{1}{2} x+\frac{1}{4} = \frac{(x+1)^2}{4} \\\\
& f^{\prime}(x)=\frac{2(x+1)}{4}=\frac{x+1}{2}
\end{aligned}
$$

$$
\begin{aligned}
& f(x) \text { passes through }(\alpha, \alpha+1) \\\\
&  \begin{array}{l}
 \therefore \alpha+1=\frac{(\alpha+1)^2}{4} \\\\
 \Rightarrow \alpha+1=4 \text { or } \alpha=3
\end{array}
\end{aligned}
$$

Equation of normal at $(3,4)$ is

$$
y-4=-\frac{1}{2}(x-3)
$$

For $x$, intercept, $y=0$

$$
x-3=8 \text { or } x=11
$$

Hence, the required $x$ intercept is 11 .

</details>

---

### Q103. (JEE MAIN 2023 · hard)

If $$a_{\alpha}$$ is the greatest term in the sequence $$\alpha_{n}=\frac{n^{3}}{n^{4}+147}, n=1,2,3, \ldots$$, then $$\alpha$$ is equal to _____________.


**Answer:** 5

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Let } y=\frac{x^3}{x^4+147} \\\\
& \Rightarrow \frac{d y}{d x}=\frac{\left(x^4+147\right) \times 3 x^2-x^3\left(4 x^3\right)}{\left(x^4+147\right)^2} \\\\
& =\frac{3 x^6+441 x^2-4 x^6}{\left(x^4+147\right)^2}=\frac{441 x^2-x^6}{\left(x^4+147\right)^2}
\end{aligned}
$$

For maxima/minima, put $\frac{d y}{d x}=0$

$$
\begin{aligned}
& \Rightarrow 441 x^2-x^6=0 \Rightarrow x^4=441 \\\\
& \Rightarrow x= \pm \sqrt{21}, \pm \sqrt{21} i
\end{aligned}
$$

Now, by descrates rule on number line we have

![](https://app-content.cdn.examgoal.net/image/6y3zli1lmls8gbc/7f8dbf18-7516-4da9-acc1-29bce97edc3b/409f8a70-546d-11ee-b10a-c342ea039081/file-6y3zli1lmls8gbd.png)

Since sign changes from negative to positive at 0 .

$\therefore$ Maximum value of is at $x=\sqrt{21}=4.58$

Now, $4<4.5<5$

$$
\begin{aligned}
& \therefore \text { yat } x=4=\frac{64}{403}=0.159 \\\\
& y \text { at } x=5=\frac{125}{772}=0.162
\end{aligned}
$$

So, $y$ is maximum at $x=5$

$$
\therefore \alpha=5
$$

</details>

---

### Q104. (JEE MAIN 2023 · medium)

Let a curve $$y=f(x), x \in(0, \infty)$$ pass through the points $$P\left(1, \frac{3}{2}\right)$$ and $$Q\left(a, \frac{1}{2}\right)$$. If the tangent at any point $$R(b, f(b))$$ to the given curve cuts the $$\mathrm{y}$$-axis at the point $$S(0, c)$$ such that $$b c=3$$, then $$(P Q)^{2}$$ is equal to __________.


**Answer:** 5

<details><summary>Solution</summary>

Equation of tangent at $R(b, f(b))$

$$
y-f(b)=f^{\prime}(b)(x-b)
$$

which passes through $S(0, c)$

$$
\begin{aligned}
& \therefore c-f(b)=f^{\prime}(b)(0-b) \\\\
& b f^{\prime}(b)-f(b)=-c \\\\
& \Rightarrow b f^{\prime}(b)-f(b)=\frac{-3}{b} (\because b c=3) \\\\
& \Rightarrow \frac{b f^{\prime}(b)-f(b)}{b^2}=\frac{-3}{b^3} \\\\
& \Rightarrow d\left(\frac{f(b)}{b}\right)=\frac{-3}{b^3} \\\\
& \Rightarrow \frac{f(b)}{b}=\frac{3}{2 b^2}+c
\end{aligned}
$$

which passes through $P\left(1, \frac{3}{2}\right)$

$$
\begin{aligned}
& \Rightarrow \frac{3 / 2}{1}=\frac{3}{2}+c \\\\
& \Rightarrow c=0 \\\\
& \therefore f(b)=\frac{3}{2 b^2} \times b \\\\
& \Rightarrow f(b)=\frac{3}{2 b}
\end{aligned}
$$

$\because$ It passes through $Q\left(a, \frac{1}{2}\right)$

$$
\begin{aligned}
& \therefore \frac{1}{2}=\frac{3}{2 a} \\\\
& \Rightarrow a=3 \\\\
& \therefore P \equiv\left(1, \frac{3}{2}\right) \text { and } Q \equiv\left(3, \frac{1}{2}\right)\\\\
& \therefore (P Q)^2=(3-1)^2+\left(\frac{1}{2}-\frac{3}{2}\right)^2=4+1=5
\end{aligned}
$$

</details>

---

### Q105. (JEE MAIN 2023 · medium)

The number of points, where the curve $$y=x^{5}-20 x^{3}+50 x+2$$ crosses the $$\mathrm{x}$$-axis, is ____________.


**Answer:** 5

<details><summary>Solution</summary>

Given equation of curve

$$
\begin{aligned}
& y=x^5-20 x^3+50 x+2 \\\\
& \Rightarrow \frac{d y}{d x}=5 x^4-60 x^2+50
\end{aligned}
$$

On putting $\frac{d y}{d x}=0$

$$
\begin{array}{ll}
\Rightarrow & 5\left(x^4-12 x^2+10\right)=0 \\\\
\Rightarrow & x^2=\frac{12 \pm \sqrt{144-40}}{2}=6 \pm \sqrt{26} \\\\
\Rightarrow & x^2=6-\sqrt{26}, 6+\sqrt{26} \\\\
\Rightarrow & x^2=6-5.10,6+5.10 \\\\
\Rightarrow & x^2=09,11.1 \\\\
\Rightarrow & x= \pm \sqrt{0.9}, \pm \sqrt{11.1} \\\\
\Rightarrow & x=-0.95,0.95,-3.33,3.33
\end{array}
$$

Now, 

$$
\begin{aligned}
y(0) & =2(+\mathrm{ve}) \Rightarrow y(1)=+\mathrm{ve} \\\\
y(2) & =-\mathrm{ve} \Rightarrow y(3.3)=-\mathrm{ve} \\\\
y(-1) & =-\mathrm{ve} \Rightarrow y(-2)=+\mathrm{ve} \\\\
y(-3.3) & =-\mathrm{ve}
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1locy9o68/7ed2dae1-7f5d-4feb-a54d-f2d90c2aabe3/3a30c2f0-772a-11ee-8319-49c6602bc172/file-6y3zli1locy9o69.png)

$$
\because \text { Required number of points }=5
$$

</details>

---

### Q106. (JEE MAIN 2023 · medium)

If the equation of the normal to the curve $$y = {{x - a} \over {(x + b)(x - 2)}}$$ at the point (1, $$-$$3) is $$x - 4y = 13$$, then the value of $$a + b$$ is equal to ___________.


**Answer:** 4

<details><summary>Solution</summary>

Given curve : $$y = {{x - a} \over {(x + b)(x - 2)}}$$ at $$(1, - 3)$$

$$\therefore$$ $$ - 3 = {{1 - a} \over {(1 + b)( - 1)}} \Rightarrow 3 + 3b = 1 - a$$

$$\beta  \Rightarrow a + 3b + 2 = 0$$

$$y = {{x - a} \over {(x + b)(x - 2)}}$$

$${{dy} \over {dx}} = {{(x + b)(x - 2) - (x - a)[(x + b) + (x - 2)]} \over {{{[(x + b)(x - 2)]}^2}}}$$

at $$(1, - 3)\,{m_T} = {{ - (1 + b) - (1 - a)(b)} \over {{{(1 + b)}^2}}} =  - 4$$

$$\therefore$$ $$1 + b + b - ab = 4{(1 + b)^2}$$

$$ \Rightarrow 1 + 2b + b(3b + 2) = 4{b^2} + 4 + 8b$$

$$ \Rightarrow {b^2} + 4b + 3 = 0$$

$$(b + 1)(b + 3) = 0$$

$$b =  - 1,a = 1$$ but $$1 + b \ne 0$$

$$b =  - 3,a = 7$$ $$\therefore$$ $$b \ne  - 1$$

$$\therefore$$ $$a + b = 04$$

</details>

---

### Q107. (JEE ADVANCED 2023 · hard)

Let $S$ be the set of all twice differentiable functions $f$ from $\mathbb{R}$ to $\mathbb{R}$ such that $\frac{d^2 f}{d x^2}(x)>0$ for all $x \in(-1,1)$. For $f \in S$, let $X_f$ be the number of points $x \in(-1,1)$ for which $f(x)=x$. Then which of the following statements is(are) true?

A. There exists a function $f \in S$ such that $X_f=0$
B. For every function $f \in S$, we have $X_f \leq 2$
C. There exists a function $f \in S$ such that $X_f=2$
D. There does NOT exist any function $f$ in $S$ such that $X_f=1$

**Answer:** A

<details><summary>Solution</summary>

$S=$ Set of all twice differentiable functions $\mathrm{f}: \mathrm{R} \rightarrow$ R

$$
\frac{\mathrm{d}^2 \mathrm{f}}{\mathrm{dx}^2}>0 \text { in }(-1,1)
$$

Graph ' $\mathrm{f}$ ' is Concave upward.

Number of solutions of $f(x)=x \rightarrow x_f$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lvdssv63/0e634bfe-74bb-45be-b6d5-526e4ad6d42f/257ef9b0-0237-11ef-97ac-b3d1b70811e4/file-6y3zli1lvdssv64.png)
![](https://app-content.cdn.examgoal.net/image/6y3zli1lvdssqrk/c7252881-6a3e-4432-9280-5f0ac7f6df26/22182800-0237-11ef-97ac-b3d1b70811e4/file-6y3zli1lvdssqrl.png)
![](https://app-content.cdn.examgoal.net/image/6y3zli1lvdssmdl/8839ddf0-48ab-4f09-9137-1f64a2f6ee94/1eb48aa0-0237-11ef-97ac-b3d1b70811e4/file-6y3zli1lvdssmdm.png)

$\Rightarrow$ Graph of $y=f(x)$ can intersect graph of $y=x$ at atmost two points $\Rightarrow 0 \leq x_f \leq 2$

</details>

---

### Q108. (JEE ADVANCED 2023 · hard)

Let $Q$ be the cube with the set of vertices $\left\{\left(x_1, x_2, x_3\right) \in \mathbb{R}^3: x_1, x_2, x_3 \in\{0,1\}\right\}$. Let $F$ be the set of all twelve lines containing the diagonals of the six faces of the cube $Q$. Let $S$ be the set of all four lines containing the main diagonals of the cube $Q$; for instance, the line passing through the vertices $(0,0,0)$ and $(1,1,1)$ is in $S$. For lines $\ell_1$ and $\ell_2$, let $d\left(\ell_1, \ell_2\right)$ denote the shortest distance between them. Then the maximum value of $d\left(\ell_1, \ell_2\right)$, as $\ell_1$ varies over $F$ and $\ell_2$ varies over $S$, is :

A. $\frac{1}{\sqrt{6}}$
B. $\frac{1}{\sqrt{8}}$
C. $\frac{1}{\sqrt{3}}$
D. $\frac{1}{\sqrt{12}}$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lrwd7map/8057ea51-717c-4732-b5d9-f51f4d086fc3/34896110-bd3c-11ee-aee6-afcaab65cfd7/file-6y3zli1lrwd7maq.png)

$\mathrm{DR}^{\prime} \mathrm{S}$ of $\mathrm{OG}=1,1,1$

DR'S of AF $=-1,1,1$

DR'S of CE = 1, 1, -1

$\mathrm{DR}^{\prime} \mathrm{S}$ of $\mathrm{BD}=1,-1,1$

Equation of $\mathrm{OG} \Rightarrow \frac{\mathrm{x}}{1}=\frac{\mathrm{y}}{1}=\frac{\mathrm{z}}{1}$

 Equation of $\mathrm{AB} \Rightarrow \frac{\mathrm{x}-1}{1}=\frac{\mathrm{y}}{-1}=\frac{\mathrm{z}}{0}$

Normal to both the line's

$$
=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
1 & 1 & 1 \\
1 & -1 & 0
\end{array}\right|=\hat{i}+\hat{j}-2 \hat{k}
$$

$\overrightarrow{\mathrm{OA}}=\hat{\mathrm{i}}$

S.D. $=\frac{|\hat{\mathrm{i}} \cdot(\hat{\mathrm{i}}+\hat{\mathrm{j}}-2 \hat{\mathrm{k}})|}{|\hat{\mathrm{i}}+\hat{\mathrm{j}}-2 \hat{\mathrm{k}}|}=\frac{1}{\sqrt{6}}$

</details>

---

### Q109. (JEE MAIN 2022 · medium)

Let $$x(t)=2 \sqrt{2} \cos t \sqrt{\sin 2 t}$$ and 

$$y(t)=2 \sqrt{2} \sin t \sqrt{\sin 2 t}, t \in\left(0, \frac{\pi}{2}\right)$$. 

Then $$\frac{1+\left(\frac{d y}{d x}\right)^{2}}{\frac{d^{2} y}{d x^{2}}}$$ at $$t=\frac{\pi}{4}$$ is equal to :

A. $$\frac{-2 \sqrt{2}}{3}$$
B. $$\frac{2}{3}$$
C. $$\frac{1}{3}$$
D. $$ \frac{-2}{3}$$

**Answer:** D

<details><summary>Solution</summary>

$$x = 2\sqrt 2 \cos t\sqrt {\sin 2t} ,\,y = 2\sqrt 2 \sin t\sqrt {\sin 2t} $$

$$\therefore$$ $${{dx} \over {dt}} = {{2\sqrt 2 \cos 3t} \over {\sqrt {\sin 2t} }},\,{{dy} \over {dt}} = {{2\sqrt 2 \sin 3t} \over {\sqrt {\sin 2t} }}$$

$$\therefore$$ $${{dy} \over {dx}} = \tan 3t,\,\left( {\mathrm{at}\,t = {\pi  \over 4},\,{{dy} \over {dx}} =  - 1} \right)$$

and $${{{d^2}y} \over {d{x^2}}} = 3{\sec ^2}3t\,.\,{{dt} \over {dx}} = {{3{{\sec }^2}3t\,.\,\sqrt {\sin 2t} } \over {2\sqrt 2 \cos 3t}}$$

$$\left( {\mathrm{At}\,t = {\pi  \over 4},\,{{{d^2}y} \over {d{x^2}}} =  - 3} \right)$$

$$\therefore$$ $${{1 + {{\left( {{{dy} \over {dx}}} \right)}^2}} \over {{{{d^2}y} \over {d{x^2}}}}} = {2 \over { - 3}} = {{ - 2} \over 3}$$

</details>

---

### Q110. (JEE MAIN 2022 · hard)

The value of $$\log _{e} 2 \frac{d}{d x}\left(\log _{\cos x} \operatorname{cosec} x\right)$$ at $$x=\frac{\pi}{4}$$ is

A. $$-2 \sqrt{2}$$
B. $$2 \sqrt{2}$$
C. $$-4$$
D. 4

**Answer:** D

<details><summary>Solution</summary>

Let $$f(x) = {\log _{\cos x}}\cos ec\,x$$

$$ = {{\log \cos ec\,x} \over {\log \cos x}}$$

$$  \Rightarrow f'(x) = {{\log \cos x\,.\,\sin x\,.\,\left( { - \cos ec\,x\cot x - \log \cos ec\,x\,.\,{1 \over {\cos x}}\,.\, - \sin x} \right)} \over {{{(\log \cos x)}^2}}}$$

at $$x = {\pi  \over 4}$$

$$f'\left( {{\pi  \over 4}} \right) = {{ - \log \left( {{1 \over {\sqrt 2 }}} \right) + \log \sqrt 2 } \over {{{\left( {\log {1 \over {\sqrt 2 }}} \right)}^2}}} = {2 \over {\log \sqrt 2 }}$$

$$\therefore$$ $${\log _e}2f'(x)$$ at $$x = {\pi  \over 4} = 4$$

</details>

---

### Q111. (JEE MAIN 2022 · medium)

If $${\cos ^{ - 1}}\left( {{y \over 2}} \right) = {\log _e}{\left( {{x \over 5}} \right)^5},\,|y| < 2$$, then :

A. $${x^2}y'' + xy' - 25y = 0$$
B. $${x^2}y'' - xy' - 25y = 0$$
C. $${x^2}y'' - xy' + 25y = 0$$
D. $${x^2}y'' + xy' + 25y = 0$$

**Answer:** D

<details><summary>Solution</summary>

$${\cos ^{ - 1}}\left( {{y \over 2}} \right) = {\log _e}{\left( {{x \over 5}} \right)^5}\,\,\,\,\,\,\,\,\,|y| Differentiating on both side

$$ - {1 \over {\sqrt {1 - {{\left( {{y \over 2}} \right)}^2}} }} \times {{y'} \over 2} = {5 \over {{x \over 5}}} \times {1 \over 5}$$

$${{ - xy'} \over 2} = 5\sqrt {1 - {{\left( {{y \over 2}} \right)}^2}} $$

Square on both side

$${{{x^2}y{'^2}} \over 4} = 25\left( {{{4 - {y^2}} \over 4}} \right)$$

Diff on both side

$$2xy{'^2} + 2y'y''{x^2} =  - 25 \times 2yy'$$

$$xy' + y''{x^2} + 25y = 0$$

</details>

---

### Q112. (JEE MAIN 2022 · medium)

Let f : R $$\to$$ R be defined as $$f(x) = {x^3} + x - 5$$. If g(x) is a function such that $$f(g(x)) = x,\forall 'x' \in R$$, then g'(63) is equal to ________________.

A. $${1 \over {49}}$$
B. $${3 \over {49}}$$
C. $${43 \over {49}}$$
D. $${91 \over {49}}$$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = 3{x^2} + 1$$

f'(x) is bijective function

and $$f(g(x)) = x \Rightarrow g(x)$$ is inverse of f(x)

$$g(f(x)) = x$$

$$g'(f(x))\,.\,f'(x) = 1$$

$$g'(f(x)) = {1 \over {3{x^2} + 1}}$$

Put x = 4 we get

$$g'(63) = {1 \over {49}}$$

</details>

---

### Q113. (JEE MAIN 2022 · medium)

If $$y = {\tan ^{ - 1}}\left( {\sec {x^3} - \tan {x^3}} \right),{\pi  \over 2} < {x^3} < {{3\pi } \over 2}$$, then

A. $$xy'' + 2y' = 0$$
B. $${x^2}y'' - 6y + {{3\pi } \over 2} = 0$$
C. $${x^2}y'' - 6y + 3\pi  = 0$$
D. $$xy'' - 4y' = 0$$

**Answer:** B

<details><summary>Solution</summary>

Let $${x^3} = \theta  \Rightarrow {\theta  \over 2} \in \left( {{\pi  \over 4},\,{{3\pi } \over 4}} \right)$$

$$\therefore$$ $$y = {\tan ^{ - 1}}(\sec \theta  - \tan \theta )$$

$$ = {\tan ^{ - 1}}\left( {{{1 - \sin \theta } \over {\cos \theta }}} \right)$$

$$\therefore$$ $$y = {\pi  \over 4} - {\theta  \over 2}$$

$$y = {\pi  \over 4} - {{{x^3}} \over 2}$$

$$\therefore$$ $$y' = {{ - 3{x^2}} \over 2}$$

$$y'' =  - 3x$$

$$\therefore$$ $${x^2}y'' - 6y + {{3\pi } \over 2} = 0$$

</details>

---

### Q114. (JEE MAIN 2022 · hard)

For the curve $$C:\left(x^{2}+y^{2}-3\right)+\left(x^{2}-y^{2}-1\right)^{5}=0$$, the value of $$3 y^{\prime}-y^{3} y^{\prime \prime}$$, at the point $$(\alpha, \alpha)$$, $$\alpha>0$$, on C, is equal to ____________.


**Answer:** 16

<details><summary>Solution</summary>

$$\because$$ $$C:({x^2} + {y^2} - 3) + {({x^2} - {y^2} - 1)^5} = 0$$ for point ($$\alpha$$, $$\alpha$$)

$${\alpha ^2} + {\alpha ^2} - 3 + {({\alpha ^2} - {\alpha ^2} - 1)^5} = 0$$

$$\therefore$$ $$\alpha  = \sqrt 2 $$

On differentiating $$({x^2} + {y^2} - 3) + {({x^2} - {y^2} - 1)^5} = 0$$ we get

$$x + yy' + 5{({x^2} - {y^2} - 1)^4}(x - yy') = 0$$ ...... (i)

When $$x = y = \sqrt 2 $$ then $$y' = {3 \over 2}$$

Again on differentiating eq. (i) we get :

$$1 + {(y')^2} + yy'' + 20({x^2} - {y^2} - 1)(2x - 2yy')(x - y'y) + 5{({x^2} - {y^2} - 1)^4}(1 - y{'^2} - yy'') = 0$$

For $$x = y = \sqrt 2 $$ and $$y' = {3 \over 2}$$ we get $$y'' =  - {{23} \over {4\sqrt 2 }}$$

$$\therefore$$ $$3y' - {y^3}y'' = 3\,.\,{3 \over 2} - {\left( {\sqrt 2 } \right)^3}\,.\,\left( { - {{23} \over {4\sqrt 2 }}} \right) = 16$$

</details>

---

### Q115. (JEE MAIN 2022 · hard)

Let f and g be twice differentiable even functions on ($$-$$2, 2) such that $$f\left( {{1 \over 4}} \right) = 0$$, $$f\left( {{1 \over 2}} \right) = 0$$, $$f(1) = 1$$ and $$g\left( {{3 \over 4}} \right) = 0$$, $$g(1) = 2$$. Then, the minimum number of solutions of $$f(x)g''(x) + f'(x)g'(x) = 0$$ in $$( - 2,2)$$ is equal to ________.


**Answer:** 4

<details><summary>Solution</summary>

Let $h(x)=f(x) \cdot g^{\prime}(x)$

As $f(x)$ is even $f\left(\frac{1}{2}\right)=\left(\frac{1}{4}\right)=0$

$\Rightarrow f\left(-\frac{1}{2}\right)=f\left(-\frac{1}{4}\right)=0$

and $g(x)$ is even $\Rightarrow g^{\prime}(x)$ is odd 

and $g(1)=2$ ensures one root of $g^{\prime}(x)$ is 0 .

So, $h(x)=f(x) \cdot g^{\prime}(x)$ has minimum five zeroes

$\therefore h^{\prime}(x)=f^{\prime}(x) \cdot g^{\prime}(x)+f(x) \cdot g^{\prime \prime}(x)=0$,

has minimum 4 zeroes

</details>

---

### Q116. (JEE MAIN 2022 · hard)

If $$y(x) = {\left( {{x^x}} \right)^x},\,x > 0$$, then $${{{d^2}x} \over {d{y^2}}} + 20$$ at x = 1 is equal to ____________.


**Answer:** 16

<details><summary>Solution</summary>

$$\because$$ $$y(x) = {\left( {{x^x}} \right)^x}$$

$$\therefore$$ $$y = {x^{{x^2}}}$$

$$\therefore$$ $${{dy} \over {dx}} = {x^2}\,.\,{x^{{x^2} - 1}} + {x^{{x^2}}}\ln x\,.\,2x$$

$$\therefore$$ $${{dx} \over {dy}} = {1 \over {{x^{{x^2} + 1}}(1 + 2\ln x)}}$$ ..... (i)

Now, $${{{d^2}x} \over {dx^2}} = {d \over {dx}}\left( {{{\left( {{x^{{x^2} + 1}}(1 + 2\ln x)} \right)}^{ - 1}}} \right)\,.\,{{dx} \over {dy}}$$

$$ = {{ - x{{\left( {{x^{{x^2} + 1}}(1 + 2\ln x)} \right)}^{ - 2}}\,.\,{x^{{x^2}}}(1 + 2\ln x)({x^2} + 2{x^2}\ln x + 3)} \over {{x^{{x^2}}}(1 + 2\ln x)}}$$

$$ = {{ - {x^{{x^2}}}(1 + 2\ln x)({x^3} + 3 + 2{x^2}\ln x)} \over {{{\left( {{x^{{x^2}}}(1 + 2\ln x)} \right)}^3}}}$$

$${{{d^2}x} \over {d{y^2}(at\,x = 1)}} =  - 4$$

$$\therefore$$ $${{{d^2}x} \over {d{y^2}(at\,x = 1)}} + 20 = 16$$

</details>

---

### Q117. (JEE MAIN 2022 · medium)

Let f : R $$\to$$ R satisfy $$f(x + y) = {2^x}f(y) + {4^y}f(x)$$, $$\forall$$x, y $$\in$$ R. If f(2) = 3, then $$14.\,{{f'(4)} \over {f'(2)}}$$ is equal to ____________.


**Answer:** 248

<details><summary>Solution</summary>

$$\because$$ $$f(x + y) = {2^x}f(y) + {4^y}f(x)$$ ....... (1)

Now, $$f(y + x){2^y}f(x) + {4^x}f(y)$$ ...... (2)

$$\therefore$$ $${2^x}f(y) + {4^y}f(x) = {2^y}f(x) + {4^x}f(y)$$

$$({4^y} - {2^y})f(x) = ({4^x} - {2^x})f(y)$$

$${{f(x)} \over {{4^x} - {2^x}}} = {{f(y)} \over {{4^y} - {2^y}}} = k$$

$$\therefore$$ $$f(x) = k({4^x} - {2^x})$$

$$\because$$ $$f(2) = 3$$ then $$k = {1 \over 4}$$

$$\therefore$$ $$f(x) = {{{4^x} - {2^x}} \over 4}$$

$$\therefore$$ $$f'(x) = {{{4^x}\ln 4 - {2^x}\ln 2} \over 4}$$

$$f'(x) = {{({{2.4}^x} - {2^x})ln2} \over 4}$$

$$\therefore$$ $${{f'(4)} \over {f'(2)}} = {{2.256 - 16} \over {2.16 - 4}}$$

$$\therefore$$ $$14{{f'(4)} \over {f'(2)}} = 248$$

</details>

---

### Q118. (JEE MAIN 2022 · medium)

Let $$f(x)=3^{\left(x^{2}-2\right)^{3}+4}, x \in \mathrm{R}$$. Then which of the following statements are true?

$$\mathrm{P}: x=0$$ is a point of local minima of $$f$$

$$\mathrm{Q}: x=\sqrt{2}$$ is a point of inflection of $$f$$

$$R: f^{\prime}$$ is increasing for $$x>\sqrt{2}$$

A. Only P and Q
B. Only P and R
C. Only Q and R
D. All P, Q and R

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = {3^{{{({x^2} - 2)}^3} + 4}},\,x \in R$$

$$f(x) = {81.3^{{{({x^2} - 2)}^3}}}$$

$$f'(x) = {81.3^{{{({x^2} - 2)}^3}}}\ln 2.3({x^2} - 2)2x$$

$$ = (486\ln 2)\left( {{3^{{{({x^2} - 2)}^3}}}({x^2} - 2)x} \right)$$

![](https://app-content.cdn.examgoal.net/image/1l7sso9mz/26e78098-e521-4cb7-8650-9f6cbc3d58bd/364659b0-2f51-11ed-85dd-19dc023e9ad1/file-1l7sso9n0.png)

$$ \Rightarrow x = 0$$ is the local minima.

$$f''(x) = (486\ln 2)\left( {{3^{{{({x^2} - 2)}^3}}}\,.\,({x^2} - 2)(5{x^2} - 2 + 6{x^2}\ln 3({x^2} - 2))} \right)$$

$$f''(x) = 0\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,x = \sqrt 2 $$

$$f''\left( {{{\sqrt 2 }^ + }} \right) > 0$$

$$f''\left( {{{\sqrt 2 }^ - }} \right) < 0$$

$$ \Rightarrow x = \sqrt 2 $$ is point of inflection

$$f''(x) > 0\,\forall x > \sqrt 2 $$

$$ \Rightarrow f'(x)$$ is increasing for $$x > \sqrt 2 $$

</details>

---

### Q119. (JEE MAIN 2022 · medium)

The function $$f(x)=x \mathrm{e}^{x(1-x)}, x \in \mathbb{R}$$, is :

A. increasing in $$\left(-\frac{1}{2}, 1\right)$$
B. decreasing in $$\left(\frac{1}{2}, 2\right)$$
C. increasing in $$\left(-1,-\frac{1}{2}\right)$$
D. decreasing in $$\left(-\frac{1}{2}, \frac{1}{2}\right)$$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = x{e^{x(1 - x)}},\,x \in R$$

$$f'(x) = x{e^{x(1 - x)}}\,.\,(1 - 2x) + {e^{x(1 - x)}}$$

$$ = {e^{x(1 - x)}}[x - 2{x^2} + 1]$$

$$ =  - {e^{x(1 - x)}}[2{x^2} - x - 1]$$

$$ =  - {e^{x(1 - x)}}(2x + 1)(x - 1)$$

$$\therefore$$ $$f(x)$$ is increasing in $$\left( { - {1 \over 2},1} \right)$$ and decreasing in $$\left( { - \infty ,\, - {1 \over 2}} \right) \cup \left( {1,\infty } \right)$$

</details>

---

### Q120. (JEE MAIN 2022 · medium)

If the minimum value of $$f(x)=\frac{5 x^{2}}{2}+\frac{\alpha}{x^{5}}, x>0$$, is 14 , then the value of $$\alpha$$ is equal to :

A. 32
B. 64
C. 128
D. 256

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = {{5{x^2}} \over 2} + {\alpha  \over {{x^5}}}\,\,\{ x > 0\} $$

$$f'(x) = 5x - {{5\alpha } \over {{x^6}}} = 0$$

$$ \Rightarrow x = {(\alpha )^{{1 \over 7}}}$$

![](https://app-content.cdn.examgoal.net/image/1l7rb2qy2/d1f9b6e9-ed06-4643-80c4-d9d8e53ea216/9bffa4a0-2e7f-11ed-8702-156c00ced081/file-1l7rb2qy3.png)

$$f{(x)_{\min }} = {{5{{(\alpha )}^{{2 \over 7}}}} \over 2} + {\alpha  \over {{\alpha ^{{5 \over 7}}}}} = 14$$

$${5 \over 2}{\alpha ^{{2 \over 7}}} + {\alpha ^{{2 \over 7}}} = 14$$

$${7 \over 2}{\alpha ^{{2 \over 7}}} = 14$$

$$\alpha  = 128$$

</details>

---

### Q121. (JEE MAIN 2022 · medium)

If the maximum value of $$a$$, for which the function $$f_{a}(x)=\tan ^{-1} 2 x-3 a x+7$$ is non-decreasing in $$\left(-\frac{\pi}{6}, \frac{\pi}{6}\right)$$, is $$\bar{a}$$, then $$f_{\bar{a}}\left(\frac{\pi}{8}\right)$$ is equal to :

A. $$
8-\frac{9 \pi}{4\left(9+\pi^{2}\right)}
$$
B. $$8-\frac{4 \pi}{9\left(4+\pi^{2}\right)}$$
C. $$8\left(\frac{1+\pi^{2}}{9+\pi^{2}}\right)$$
D. $$8-\frac{\pi}{4}$$

**Answer:** A

<details><summary>Solution</summary>

$\text {Given, }$

$$
 \begin{aligned}
f_a(x) & =\tan ^{-1} 2 x-3 a x+7 \\\\
f_a^{\prime}(x) & =\frac{2}{1+4 x^2}-3 a
\end{aligned}
$$

As the function $f_a^{\prime}(x)$ is non-decreasing

$$
\begin{aligned}
& \text { in }\left(-\frac{\pi}{6}, \frac{\pi}{6}\right), \\\\
& f_a^{\prime}(x) \geq 0
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow \frac{2}{1+4 x^2}-3 a \geq 0 \Rightarrow \frac{2}{1+4 x^2} \geq 3 a \\\\
& \Rightarrow a \leq \frac{2}{3\left(1+4 x^2\right)}, \text { when } x \in\left(-\frac{\pi}{6}, \frac{\pi}{6}\right) \\\\
& \because a \text { is maximum when } x^2=\frac{\pi^2}{36},
\end{aligned}
$$

$$
\begin{aligned}
a_{\max } & =\frac{2}{3\left(1+\frac{4 \pi^2}{36}\right)}=\frac{2 \times 12}{36+4 \pi^2} \\\\
& =\frac{6}{9+\pi^2} \\\\
\therefore \bar{a} & =\frac{6}{9+\pi^2}
\end{aligned}
$$

$$
\begin{aligned}
& \therefore f_a(x)=\tan ^{-1} 2 x-\frac{18}{9+\pi^2} x+7 \\\\
& f_\pi\left(\frac{\pi}{8}\right)=\tan ^{-1} 2\left(\frac{\pi}{8}\right)-\frac{18}{9+\pi^2} \times \frac{\pi}{8}+7 \\\\
& =\tan ^{-1} \frac{\pi}{4}-\frac{9 \pi}{36+4 \pi^2}+7 \\\\
& =8-\frac{9 \pi}{36+4 \pi^2}=8-\frac{9 \pi}{4\left(9+\pi^2\right)}
\end{aligned}
$$

</details>

---

### Q122. (JEE MAIN 2022 · medium)

If the absolute maximum value of the function $$f(x)=\left(x^{2}-2 x+7\right) \mathrm{e}^{\left(4 x^{3}-12 x^{2}-180 x+31\right)}$$ in the interval $$[-3,0]$$ is $$f(\alpha)$$, then :

A. $$\alpha=0$$
B. $$ \alpha=-3$$
C. $$\alpha \in(-1,0)$$
D. $$\alpha \in(-3,-1]$$

**Answer:** B

<details><summary>Solution</summary>

Given, $f(x)=\underbrace{\left(x^{2}-2 x+7\right)}_{f_{1}(x)} \underbrace{e^{\left(4 x^{3}-12 x^{2}-180 x+31\right)}}_{f_{2}(x)}$

$f_{1}(x)=x^{2}-2 x+7$

$f_{1}^{\prime}(x)=2 x-2$, so $f(x)$ is decreasing in $[-3,0]$ and positive also

$f_{2}(x)=e^{4 x^{3}-12 x^{2}-180 x+31}$

$f_{2}^{\prime}(x)=e^{4 x^{3}-12 x^{2}-180 x+31} \cdot 12 x^{2}-24 x-180$

$=12(x-5)(x+3) e^{4 x^{3}-12 x^{2}-180 x+31}$

So, $f_{2}(x)$ is also decreasing and positive in $\{-3,0\}$

$\therefore$ absolute maximum value of $f(x)$ occurs at $x=-3$

$\therefore \quad \alpha=-3$

</details>

---

### Q123. (JEE MAIN 2022 · medium)

The curve $$y(x)=a x^{3}+b x^{2}+c x+5$$ touches the $$x$$-axis at the point $$\mathrm{P}(-2,0)$$ and cuts the $$y$$-axis at the point $$Q$$, where $$y^{\prime}$$ is equal to 3 . Then the local maximum value of $$y(x)$$ is:

A. $$\frac{27}{4}$$
B. $$\frac{29}{4}$$
C. $$\frac{37}{4}$$
D. $$\frac{9}{2}$$

**Answer:** A

<details><summary>Solution</summary>

$f(x)=y=a x^{3}+b x^{2}+c x+5 \quad \ldots$ (i)

$$
\frac{d y}{d x}=3 a x^{2}+2 b x+c \quad \ldots (ii)
$$

Touches $x$-axis at $P(-2,0)$

$\left.\Rightarrow y\right|_{x=-2}=0 \Rightarrow-8 a+4 b-2 c+5=0 \quad \ldots ...(iii)$

Touches $x$-axis at $P(-2,0)$ also implies

$$
\left.\frac{d y}{d x}\right|_{x=-2}=0 \Rightarrow 12 a-4 b+c=0 \quad \ldots...(iv)
$$

$y=f(x)$ cuts $y$-axis at $(0,5)$

Given, $\left.\frac{d y}{d x}\right|_{x=0}=c=3$

From (iii), (iv) and (v)

$$
\begin{aligned}
&a=-\frac{1}{2}, b=-\frac{3}{4}, c=3 \\\\
&\Rightarrow f(x)=\frac{-x^{2}}{2}-\frac{3}{4} x^{2}+3 x+5 \\\\
&f^{\prime}(x)=\frac{-3}{2} x^{2}-\frac{3}{2} x+3 \\\\
&=\frac{-3}{2}(x+2)(x-1) \\\\
&f^{\prime}(x)=0 \text { at } x=-2 \text { and } x=1
\end{aligned}
$$

By first derivative test $x=1$ in point of local maximum Hence local maximum value of $f(x)$ is $f(1)$

i.e., $\frac{27}{4}$

</details>

---

### Q124. (JEE MAIN 2022 · medium)

If xy^{4} attains maximum value at the point (x, y) on the line passing through the points (50 + $$\alpha$$, 0) and (0, 50 + $$\alpha$$), $$\alpha$$ > 0, then (x, y) also lies on the line :

A. y = 4x
B. x = 4y
C. y = 4x + $$\alpha$$
D. x = 4y $$-$$ $$\alpha$$

**Answer:** A

<details><summary>Solution</summary>

Equation of line passing through the point (50 + $$\alpha$$, 0) and (0, 50 + $$\alpha$$) is

$$y - 0 = {{50 + \alpha  - 0} \over {0 - (50 + \alpha )}}\left( {x - (50 + \alpha )} \right)$$

$$ \Rightarrow y =  - 1\left( {x - (50 + \alpha )} \right)$$

$$ \Rightarrow y = (50 + \alpha ) - x$$

$$ \Rightarrow x + y = 50 + \alpha $$

Let $$p = x{y^4}$$

$$ = (50 + \alpha  - y){y^4}$$

$$ = (50 + \alpha ){y^4} - {y^5}$$

For maximum or minimum value of p,

$${{dp} \over {dy}} = 0$$

$$ \Rightarrow 4{y^3}(50 + \alpha ) - 5{y^4} = 0$$

$$ \Rightarrow {y^3}[200 + 4\alpha  - 5y] = 0$$

$$\therefore$$ $$y = 0$$

or

$$200 + 4\alpha  - 5y = 0$$

$$ \Rightarrow y = {4 \over 5}(50 + \alpha )$$

$$\therefore$$ $$x = 50 + \alpha  - y$$

$$ = 50 + \alpha  - {4 \over 5}(50 + \alpha )$$

$$ = 50 + \alpha \left( {1 - {4 \over 5}} \right)$$

$$ = {1 \over 5}(50 + \alpha )$$

$$ \Rightarrow 4x = {4 \over 5}(50 + \alpha ) = y$$

$$ \Rightarrow y = 4x$$

$$\therefore$$ (x, y) lies on the line y = 4x

</details>

---

### Q125. (JEE MAIN 2022 · easy)

Let $$f(x) = 4{x^3} - 11{x^2} + 8x - 5,\,x \in R$$. Then f :

A. has a local minina at $$x = {1 \over 2}$$
B. has a local minima at $$x = {3 \over 4}$$
C. is increasing in $$\left( {{1 \over 2},{3 \over 4}} \right)$$
D. is decreasing in $$\left( {{1 \over 2},{4 \over 3}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

Given,

$$f(x) = 4{x^3} - 11{x^2} + 8x - 5$$

$$\therefore$$ $$f'(x) = 12{x^2} - 22x + 8$$

$$ = 2(6{x^2} - 11x + 4)$$

$$ = 2(6{x^2} - 8x - 3x + 4)$$

$$ = 2\left[ {2x(3x - 4) - 1(3x - 4)} \right]$$

$$ = 2\left[ {(3x - 4)(2x - 1)} \right]$$

![](https://app-content.cdn.examgoal.net/image/1l5ykgpbg/402463f1-cb39-4303-b051-0d9df56ac983/6004f6c0-0ae5-11ed-a51c-73986e88f75f/file-1l5ykgpbh.png)

$$f'(x)$$ is positive before $${1 \over 2}$$ means slope of f(x) is positive before $${1 \over 2}$$ and f'(x) is negative after $${1 \over 2}$$ means slope of f(x) is negative after $${1 \over 2}$$.

![](https://app-content.cdn.examgoal.net/image/1l5yki2b2/272d4c44-a92f-4bfd-a59e-312affd66d01/85dcc4e0-0ae5-11ed-a51c-73986e88f75f/file-1l5yki2b3.png)

$$\therefore$$ At $${1 \over 2}$$, f(x) is local maximum

Also, $$f'(x)$$ is negative before $${4 \over 3}$$ means slope of f(x) is negative before $${4 \over 3}$$ and f'(x) is positive after $${4 \over 3}$$ means slope of f(x) is positive after $${4 \over 3}$$.

![](https://app-content.cdn.examgoal.net/image/1l5ykjlo9/ac69243c-25e4-42c2-af51-acef287e6cb5/b0a1b690-0ae5-11ed-a51c-73986e88f75f/file-1l5ykjloa.png)

$$\therefore$$ At $${4 \over 3},\,f(x)$$ is local minimum

From wavy curve method,

$$f'(x) > 0,\,\forall x \in \left( { - \alpha ,\,{1 \over 2}} \right) \cup \left( {{4 \over 3},\,\alpha } \right)$$

$$\therefore$$ f(x) increasing in $$x \in \left( { - \alpha ,\,{1 \over 2}} \right) \cup \left( {{4 \over 3},\,\alpha } \right)$$

$$f'(x) < 0\,\forall x \in \left( {{1 \over 2},{4 \over 3}} \right)$$

$$\therefore$$ f(x) decreasing in $$x \in \left( {{1 \over 2},{4 \over 3}} \right)$$

</details>

---

### Q126. (JEE MAIN 2022 · medium)

Let f : R $$\to$$ R be a function defined by f(x) = (x $$-$$ 3)^{n_{1}} (x $$-$$ 5)^{n_{2}}, n_{1}, n_{2} $$\in$$ N. Then, which of the following is NOT true?

A. For n_{1} = 3, n_{2} = 4, there exists $$\alpha$$ $$\in$$ (3, 5) where f attains local maxima.
B. For n_{1} = 4, n_{2} = 3, there exists $$\alpha$$ $$\in$$ (3, 5) where f attains local minima.
C. For n_{1} = 3, n_{2} = 5, there exists $$\alpha$$ $$\in$$ (3, 5) where f attains local maxima.
D. For n_{1} = 4, n_{2} = 6, there exists $$\alpha$$ $$\in$$ (3, 5) where f attains local maxima.

**Answer:** C

<details><summary>Solution</summary>

Given,

$$f(x) = {( - 3)^{{n_1}}}{(x - 5)^{{n_2}}}$$

Differentiating both side with respect to x, we get

$$f'(x) = {(x - 5)^{{n_2}}}\left( {{n_1}{{(x - 3)}^{{n_1} - 1}}} \right) + {(x - 3)^{{n_1}}}\left( {{n_2}{{(x - 5)}^{{n_2} - 1}}} \right)$$

$$ = {(x - 3)^{{n_1}}}{(x - 5)^{{n_2}}}\left[ {{{{n_1}} \over {x - 3}} + {{{n_2}} \over {x - 5}}} \right]$$

$$ = {(x - 3)^{{n_1}}}{(x - 5)^{{n_2}}}\left[ {{{{n_1}(x - 5) + {n_2}(x - 3)} \over {(x - 3)(x - 5)}}} \right]$$

$$ = {(x - 3)^{{n_1} - 1}}{(x - 5)^{{n_2} - 1}}[{n_1}(x - 5) + {n_2}(x - 3)]$$

Option A :

When n_{1} = 3 and n_{2} = 4 then

$$f'(x) = {(x - 3)^{3 - 1}}{(x - 5)^{4 - 1}}\left[ {3(x - 5) + 4(x - 3)} \right]$$

$$ = {(x - 3)^2}{(x - 5)^3}(7x - 27)$$

Critical point is at x = 3, 5 and $${{27} \over 7}$$

![](https://app-content.cdn.examgoal.net/image/1l5miwu4a/b6eb5083-e519-499d-9248-a81e3fdf7ef5/e69f7da0-0445-11ed-9d9a-21bdd0f00aa4/file-1l5miwu4b.png)

When value of f'(x) is less than $${{27} \over 5}$$, f'(x) is positive means slope of f(x) graph is positive.

And when value of f'(x) is greater than $${{27} \over 7}$$ but less than 5 then f'(x) is negative means slope of f(x) is negative.

![](https://app-content.cdn.examgoal.net/image/1l5miy8jq/0355ce2a-ccfd-4014-9a4e-f11ecb74e789/0d940660-0446-11ed-9d9a-21bdd0f00aa4/file-1l5miy8jr.png)

So at $${{27} \over 7}$$ between 3 and 5, f(x) attain local maxima.

$$\therefore$$ Option A is correct.

Option B :

When n_{1} = 4 and n_{2} = 3 then

$$f'(x) = {(x - 3)^{4 - 1}}{(x - 5)^{3 - 1}}\left[ {4(x - 5) + 3(x - 3)} \right]$$

$$ = {(x - 3)^3}{(x - 5)^2}(7x - 29)$$

Critical point is at x = 3, 5 and $${{29} \over 7}$$

![](https://app-content.cdn.examgoal.net/image/1l5mj1eqq/48f3c678-5009-4ace-b7a5-84db65f774f0/65ca6c20-0446-11ed-9d9a-21bdd0f00aa4/file-1l5mj1eqr.png)

When f'(x) is less than $${{29} \over 7}$$ but greater than 3 then f'(x) is negative means slope of graph of f(x) is negative.

And when f'(x) is greater than $${{29} \over 7}$$ but less than 5 then f'(x) is positive means slope of graph of f(x) is positive.

![](https://app-content.cdn.examgoal.net/image/1l5mj51wi/7cbdb428-88d9-49cc-9dab-6a1d9bb5b71b/cb1bec20-0446-11ed-9d9a-21bdd0f00aa4/file-1l5mj51wj.png)

So at $${{29} \over 7}$$ between 3 and 5, f(x) attain local minima.

$$\therefore$$ Option (B) is correct.

Option C :

When n_{1} = 3 and n_{2} = 5 then

$$f'(x) = {(x - 3)^{3 - 1}}{(x - 5)^{5 - 1}}\left[ {3(x - 5) + 5(x - 3)} \right]$$

$$ = {(x - 3)^2}{(x - 5)^4}(8x - 30)$$

Critical point is at x = 3, 5 and $${{30} \over 8}$$

![](https://app-content.cdn.examgoal.net/image/1l5mj6a8q/2a8081a0-9fe2-49f4-95f0-647c1e4d436f/ed5c3ba0-0446-11ed-9d9a-21bdd0f00aa4/file-1l5mj6a8r.png)

When f'(x) is less than $${{30} \over 8}$$ but greater than 3 then f'(x) is negative means slope of graph of f(x) is negative.

And when f'(x) is greater than $${{30} \over 8}$$ but less than 5 then f'(x) is positive means slope of graph of f(x) is positive.

![](https://app-content.cdn.examgoal.net/image/1l5mj7g67/ccde0452-eeab-497b-a7fe-49ce58933922/0dc02a00-0447-11ed-9d9a-21bdd0f00aa4/file-1l5mj7g68.png)

So, at $${{30} \over 8}$$ between 3 and 5, f(x) attain local minima.

$$\therefore$$ Option C is not true.

Similarly you can check option D also.

</details>

---

### Q127. (JEE MAIN 2022 · medium)

A wire of length 22 m is to be cut into two pieces. One of the pieces is to be made into a square and the other into an equilateral triangle. Then, the length of the side of the equilateral triangle, so that the combined area of the square and the equilateral triangle is minimum, is :

A. $${{22} \over {9 + 4\sqrt 3 }}$$
B. $${{66} \over {9 + 4\sqrt 3 }}$$
C. $${{22} \over {4 + 9\sqrt 3 }}$$
D. $${{66} \over {4 + 9\sqrt 3 }}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5nil7kj/2ee06cba-de30-46ff-9d0f-1870cf0f243a/6bf44540-04d1-11ed-93b8-936002ac8631/file-1l5nil7kk.png)

$$4a + 3b = 22$$

Total area $$ = A = {a^2} + {{\sqrt 3 } \over 4}{b^2}$$

$$A = {\left( {{{22 - 3b} \over 4}} \right)^2} + {{\sqrt 3 } \over 4}{b^2}$$

$${{dA} \over {dB}} = 2\left( {{{22 - 3b} \over 4}} \right)\left( {{{ - 3} \over 4}} \right) + {{\sqrt 3 } \over 4}\,.\,2b = 0$$

$$ \Rightarrow {{\sqrt {3b} } \over 2} = {3 \over 8}(22 - 3b)$$

$$ \Rightarrow 4\sqrt 3 b = 66 - 9b$$

$$ \therefore b = {{66} \over {9 + 4\sqrt 3 }}$$

</details>

---

### Q128. (JEE MAIN 2022 · medium)

The number of real solutions of 

$${x^7} + 5{x^3} + 3x + 1 = 0$$ is equal to ____________.

A. 0
B. 1
C. 3
D. 5

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lc8ekncq/3bb86ec8-2e21-4aa5-b7aa-771daae2cbcc/79bb29a0-8717-11ed-b3ec-0bde88094e1e/file-1lc8ekncr.png)

$f^{\prime}(x)=7 x^{6}+15 x^{2}+3>0 \,\,\forall\,\, x \in R$

$f(x)$ is always increasing

So clearly it intersects

x-axis at only one point

</details>

---

### Q129. (JEE MAIN 2022 · medium)

Consider a cuboid of sides 2x, 4x and 5x and a closed hemisphere of radius r. If the sum of their surface areas is a constant k, then the ratio x : r, for which the sum of their volumes is maximum, is :

A. 2 : 5
B. 19 : 45
C. 3 : 8
D. 19 : 15

**Answer:** B

<details><summary>Solution</summary>

$$\because$$ $${s_1} + {s_2} = k$$

$$76{x^2} + 3\pi {r^2} = k$$

$$\therefore$$ $$152x{{dx} \over {dr}} + 6\pi r = 0$$

$$\therefore$$ $${{dx} \over {dr}} = {{ - 6\pi r} \over {152x}}$$

Now $$V = 40{x^3} + {2 \over 3}\pi {r^3}$$

$$\therefore$$ $${{dv} \over {dr}} = 120{x^2}\,.\,{{dx} \over {dr}} + 2\pi {r^2} = 0$$

$$ \Rightarrow 120{x^2}\,.\,\left( {{{ - 6\pi } \over {152}}{r \over x}} \right) + 2\pi {r^2} = 0$$

$$ \Rightarrow 120\left( {{x \over r}} \right) = 2\pi \left( {{{152} \over {6\pi }}} \right)$$

$$ \Rightarrow \left( {{x \over r}} \right) = {{152} \over 3}{1 \over {120}} = {{19} \over {45}}$$

</details>

---

### Q130. (JEE MAIN 2022 · medium)

The sum of the absolute minimum and the absolute maximum values of the 

function f(x) = |3x $$-$$ x^{2} + 2| $$-$$ x in the interval [$$-$$1, 2] is :

A. $${{\sqrt {17}  + 3} \over 2}$$
B. $${{\sqrt {17}  + 5} \over 2}$$
C. 5
D. $${{9 - \sqrt {17} } \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$f(x)=\left|x^2-3 x-2\right|-x \forall x \in[-1,2]$

$\Rightarrow f(x)=\left\{\begin{array}{l}x^2-4 x-2 \text { if }-1 \leq x<\frac{3-\sqrt{17}}{2} \\ -x^2+2 x+2 \text { if } \frac{3-\sqrt{17}}{2} \leq x \leq 2\end{array}\right.$

![](https://app-content.cdn.examgoal.net/image/1lc6nga5p/f6bd0c59-facc-4024-b756-658e8619a898/a12a41d0-8620-11ed-ba1b-3b1de775931b/file-1lc6nga5q.png)

$f(x)_{\max }=3$

$f(x)_{\min }=f\left(\frac{3-\sqrt{17}}{2}\right)$
$=\frac{\sqrt{17}-3}{2}$

</details>

---

### Q131. (JEE MAIN 2022 · medium)

Let S be the set of all the natural numbers, for which the line $${x \over a} + {y \over b} = 2$$ is a tangent to the curve $${\left( {{x \over a}} \right)^n} + {\left( {{y \over b}} \right)^n} = 2$$ at the point (a, b), ab $$\ne$$ 0. Then :

A. S = $$\phi$$
B. n(S) = 1
C. S = {2k : k $$\in$$ N}
D. S = N

**Answer:** D

<details><summary>Solution</summary>

$${\left( {{x \over a}} \right)^n} + {\left( {{y \over b}} \right)^n} = 2$$

Differentiating both sides with respect to x, we get

$$ \Rightarrow n\,.\,{\left( {{x \over a}} \right)^{n - a}}\,.\,{1 \over a} + n\,.\,{\left( {{y \over b}} \right)^{n - 1}}\,.\,{1 \over b}\,.\,{{dy} \over {dx}} = 0$$

$$ \Rightarrow {{dy} \over {dx}} =  - {{{1 \over a}\,.\,{{\left( {{x \over a}} \right)}^{n - 1}}} \over {{1 \over b}{{\left( {{y \over b}} \right)}^{n - 1}}}}$$

$$ =  - {b \over a}{\left( {{{xb} \over {ya}}} \right)^{n - 1}}$$

Now, $${{dy} \over {dx}}$$ at (a, b) $$ =  - {b \over a}{\left[ {{{ab} \over {ba}}} \right]^{n - 1}} =  - {b \over a}$$

Equation of tangent at (a, b) is,

$$(y - b) =  - {b \over a}(x - a)$$

$$ \Rightarrow {{y - b} \over b} =  - {{x - a} \over a}$$

$$ \Rightarrow {y \over b} - 1 =  - {x \over a} + 1$$

$$ \Rightarrow {x \over a} + {y \over b} = 2$$

$$\therefore$$ It is tangent for all value of n.

</details>

---

### Q132. (JEE MAIN 2022 · medium)

Let $$f(x) = 2{\cos ^{ - 1}}x + 4{\cot ^{ - 1}}x - 3{x^2} - 2x + 10$$, $$x \in [ - 1,1]$$. If [a, b] is the range of the function f, then 4a $$-$$ b is equal to :

A. 11
B. 11 $$-$$ $$\pi$$
C. 11 + $$\pi$$
D. 15 $$-$$ $$\pi$$

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = 2{\cos ^{ - 1}}x + 4{\cot ^{ - 1}}x - 3{x^2} - 2x + 10\,\forall x \in [ - 1,1]$$

$$ \Rightarrow f'(x) =  - {2 \over {\sqrt {1 - {x^2}} }} - {4 \over {1 + {x^2}}} - 6x - 2 So f(x) is decreasing function and range of f(x) is [f(1), f($$-$$1)], which is [$$\pi$$ + 5, 5$$\pi$$ + 9]

Now $$4a - b = 4(\pi  + 5) - (5\pi  + 9)$$

$$ = 11 - \pi $$

</details>

---

### Q133. (JEE MAIN 2022 · medium)

Water is being filled at the rate of 1 cm^{3} / sec in a right circular conical vessel (vertex downwards) of height 35 cm and diameter 14 cm. When the height of the water level is 10 cm, the rate (in cm^{2} / sec) at which the wet conical surface area of the vessel increases is

A. 5
B. $${{\sqrt {21} } \over 5}$$
C. $${{\sqrt {26} } \over 5}$$
D. $${{\sqrt {26} } \over {10}}$$

**Answer:** C

<details><summary>Solution</summary>

$$\because$$ $$V = {1 \over 3}\pi {r^2}h$$ and $${r \over h} = {7 \over {35}} = {1 \over 5}$$

$$ \Rightarrow V = {1 \over {75}}\pi {h^3}$$

![](https://app-content.cdn.examgoal.net/image/1l5th5qtk/a97fb8bf-1c8b-4d95-accc-6e78d7642980/88a53880-0818-11ed-98aa-f9038709a939/file-1l5th5qtl.png)

$${{dV} \over {dt}} = {1 \over {25}}\pi {h^2}{{dh} \over {dt}} = 1$$

$$ \Rightarrow {{dh} \over {dt}} = {{25} \over {\pi {h^2}}}$$

Now, $$S = \pi rl = \pi \left( {{h \over 5}} \right)\sqrt {{h^2} + {{{h^2}} \over {25}}}  = {\pi  \over {25}}\sqrt {26} {h^2}$$

$$ \Rightarrow {{dS} \over {dt}} = {{2\sqrt {26} \pi h} \over {25}}\,.\,{{dh} \over {dt}} = {{2\sqrt {26} } \over h}$$

$$ \Rightarrow {{dS} \over {d{t_{(h = 10)}}}} = {{\sqrt {26} } \over 5}$$

</details>

---

### Q134. (JEE MAIN 2022 · medium)

If the angle made by the tangent at the point (x_{0}, y_{0}) on the curve $$x = 12(t + \sin t\cos t)$$, $$y = 12{(1 + \sin t)^2}$$, $$0 < t < {\pi  \over 2}$$, with the positive x-axis is $${\pi  \over 3}$$, then y_{0} is equal to:

A. $$6\left( {3 + 2\sqrt 2 } \right)$$
B. $$3\left( {7 + 4\sqrt 3 } \right)$$
C. 27
D. 48

**Answer:** C

<details><summary>Solution</summary>

$$\because$$ $${{dy} \over {dx}} = {{24(1 + \sin t)\cos t} \over {12(1 + \cos 2t)}} = {{1 + \sin t} \over {\cos t}} = \tan \left( {{\pi  \over 4} + {t \over 2}} \right)$$

$$\because$$ $${{dy} \over {d{x_{({x_0},{y_0})}}}} = \sqrt 3  = \tan \left( {{\pi  \over 4} + {t \over 2}} \right)$$

$$ \Rightarrow t = {\pi  \over 6}$$

So, $${y_{0\left( {at\,t = {\pi  \over 6}} \right)}} = 12{\left( {1 + \sin {\pi  \over 6}} \right)^2} = 27$$

</details>

---

### Q135. (JEE MAIN 2022 · hard)

The slope of normal at any point (x, y), x > 0, y > 0 on the curve y = y(x) is given by $${{{x^2}} \over {xy - {x^2}{y^2} - 1}}$$. If the curve passes through the point (1, 1), then e . y(e) is equal to

A. $${{1 - \tan (1)} \over {1 + \tan (1)}}$$
B. tan(1)
C. 1
D. $${{1 + \tan (1)} \over {1 - \tan (1)}}$$

**Answer:** D

<details><summary>Solution</summary>

$$\because$$ $$ - {{dx} \over {dy}} = {{{x^2}} \over {xy - {x^2}{y^2} - 1}}$$

$$\therefore$$ $${{dy} \over {dx}} = {{{x^2}{y^2} - xy + 1} \over {{x^2}}}$$

Let $$xy = v \Rightarrow y + x{{dy} \over {dx}} = {{dv} \over {dx}}$$

$$\therefore$$ $${{dv} \over {dx}} - y = {{({v^2} - v + 1)y} \over v}$$

$$\therefore$$ $${{dv} \over {dx}} = {{{v^2} + 1} \over x}$$

$$\because$$ $$y(1) = 1 \Rightarrow {\tan ^{ - 1}}(xy) = \ln x + {\tan ^{ - 1}}(1)$$

Put $$x = e$$ and $$y = y(e)$$ we get

$${\tan ^{ - 1}}(e\,.\,y(e)) = 1 + {\tan ^{ - 1}}1$$

$${\tan ^{ - 1}}(e\,.\,y(e)) - {\tan ^{ - 1}}1 = 1$$

$$\therefore$$ $$e(y(e)) = {{1 + \tan (1)} \over {1 - \tan (1)}}$$

</details>

---

### Q136. (JEE MAIN 2022 · medium)

Let $$\lambda$$$$^ * $$ be the largest value of $$\lambda$$ for which the function $${f_\lambda }(x) = 4\lambda {x^3} - 36\lambda {x^2} + 36x + 48$$ is increasing for all x $$\in$$ R. Then $${f_{{\lambda ^ * }}}(1) + {f_{{\lambda ^ * }}}( - 1)$$ is equal to :

A. 36
B. 48
C. 64
D. 72

**Answer:** D

<details><summary>Solution</summary>

$$\because$$ $${f_\lambda }(x) = 4\lambda {x^3} - 36\lambda {x^2} + 36\lambda  + 48$$

$$\therefore$$ $$f{'_\lambda }(x) = 12(\lambda {x^2} - 6\lambda x + 3)$$

For $${f_\lambda }(x)$$ increasing : $${(6\lambda )^2} - 12\lambda  \le 0$$

$$\therefore$$ $$\lambda  \in \left[ {0,\,{1 \over 3}} \right]$$

$$\therefore$$ $$\lambda^ * = {1 \over 3}$$

Now, $$f_\lambda ^*(x) = {4 \over 3}{x^3} - 12{x^2} + 36x + 48$$

$$\therefore$$ $$f_\lambda ^*(1) + f_\lambda ^*( - 1) = 73{1 \over 2} - 1{1 \over 2} = 72$$

</details>

---

### Q137. (JEE MAIN 2022 · medium)

The surface area of a balloon of spherical shape being inflated, increases at a constant rate. If initially, the radius of balloon is 3 units and after 5 seconds, it becomes 7 units, then its radius after 9 seconds is :

A. 9
B. 10
C. 11
D. 12

**Answer:** A

<details><summary>Solution</summary>

We know,

Surface area of balloon (s) = 4$$\pi$$r^{2}

$$\therefore$$ $${{ds} \over {dt}} = {d \over {dt}}(4\pi {r^2})$$

$$ \Rightarrow {{ds} \over {dt}} = 4\pi (2r) \times {{dr} \over {dt}}$$

$$ \Rightarrow {{ds} \over {dt}} = 8\pi r \times {{dr} \over {dt}}$$

Given that, surface area of balloon is increasing in constant rate.

$$\therefore$$ $${{ds} \over {dt}}$$ = constant = k (Assume)

$$ \Rightarrow k = 8\pi r\,.\,{{dr} \over {dt}}$$

$$ \Rightarrow \int {k\,dt = \int {8\pi r\,dr} } $$

$$ \Rightarrow kt = 8\pi  \times {{{r^2}} \over 2} + c$$

$$ \Rightarrow kt = 4\pi {r^2} + c$$ ..... (1)

Given at t = 0, radius r = 3

So, $$0 = 4\pi ({3^2}) + c$$

$$ \Rightarrow c =  - 36\pi $$

$$\therefore$$ Equation (1) becomes

$$kt = 4\pi {r^2} - 36\pi $$

Also given, at t = 5, radius r = 7

$$\therefore$$ $$k(5) = 4\pi {(7)^2} - 36$$

$$ \Rightarrow k = 32\pi $$

$$\therefore$$ Equation (1) is

$$32\pi t = 4\pi {r^2} - 36\pi $$

Now at $$t = 9$$

$$ \Rightarrow 32\pi (9) = 4\pi {r^2} - 36\pi $$

$$ \Rightarrow 8 \times 9 = {r^2} - 9$$

$$ \Rightarrow {r^2} = 81 \Rightarrow r = 9$$

</details>

---

### Q138. (JEE MAIN 2022 · medium)

For the function 

$$f(x) = 4{\log _e}(x - 1) - 2{x^2} + 4x + 5,\,x > 1$$, which one of the following is NOT correct?

A. f is increasing in (1, 2) and decreasing in (2, $$\infty$$)
B. f(x) = $$-$$1 has exactly two solutions
C. $$f'(e) - f''(2) < 0$$
D. f(x) = 0 has a root in the interval (e, e + 1)

**Answer:** C

<details><summary>Solution</summary>

Lets draw the curve $y=f(x)=4 \log _e(x-1)-2 x^2$ $+4 x+5, x>1$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lkavtohl/5b2f07ad-6815-4447-8b5a-bda6bf0cb5b3/3c6a7290-26d6-11ee-b52b-3728f15f4ced/file-6y3zli1lkavtohm.png)

$$
\begin{aligned}
&f(x)=4 \log _e(x-1)-2 x^2+4 x+5, x > 1 \\\\
&f^{\prime}(x)=\frac{4}{x-1}-4(x-1) \\\\
&f^{\prime \prime}(x)=\frac{-4}{(x-1)^2}-4\\\\
&\text {For} 1 < x< 2 \Rightarrow f^{\prime}(x) > 0 \\\\
&\text {For}~ x > 2 \Rightarrow f^{\prime}(x)<0 \text { (option } A \text { is correct) } \\\\
&f(x)=-1 \text { has two solution (option } B \text { is correct) } \\\\
&f(e) > 0 \\\\
&f(e+1) < 0 \\\\
&f(e) \cdot f(e+1)<0(\text { option } D \text { is correct) } \\\\
&f^{\prime}(e)-f^{\prime \prime}(2)=\frac{4}{e-1}-4(e-1)+8 > 0
\end{aligned}
$$

(option C is incorrect)

</details>

---

### Q139. (JEE MAIN 2022 · medium)

If the tangent at the point (x_{1}, y_{1}) on the curve $$y = {x^3} + 3{x^2} + 5$$ passes through the origin, then (x_{1}, y_{1}) does NOT lie on the curve :

A. $${x^2} + {{{y^2}} \over {81}} = 2$$
B. $${{{y^2}} \over 9} - {x^2} = 8$$
C. $$y = 4{x^2} + 5$$
D. $${x \over 3} - {y^2} = 2$$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5vb3wli/4dde9a3d-2417-4084-b660-1fce1c16846a/70032f50-091a-11ed-80eb-03ed789c0f4d/file-1l5vb3wlj.png)

Given curve,

$$y = {x^3} + 3{x^2} + 5$$

Slope of tangent,

$${{dy} \over {dx}} = 3{x^2} + 6x$$

Slope of line joined by (x_{1}, y_{1}) and (0, 0) is $$ = {{{y_0} - 0} \over {{x_1} - 0}}$$

$$\therefore$$ $${{{y_1}} \over {{x_1}}} = 3x_1^2 + 6{x_1}$$

$$ \Rightarrow {y_1} = 3x_1^3 + 6x_1^2$$ ...... (1)

Point (x_{1}, y_{1}) is on the line,

$$\therefore$$ $${y_1} = x_1^3 + 3x_1^2 + 5$$ ..... (2)

$$\therefore$$ $$3x_1^3 + 6x_1^2 = x_1^3 + 3x_1^2 + 6$$

$$ \Rightarrow 2x_1^3 + 3x_1^2 - 5 = 0$$

x = 1 satisfy the equation

Now, $${y_1} = x_1^3 + 3x_1^2 + 5$$

$$ = 1 + 3 + 5$$

$$ = 9$$

$$\therefore$$ (x_{1}, y_{1}) = (1, 9)

Option D does not satisfy point (1, 9).

</details>

---

### Q140. (JEE MAIN 2022 · hard)

The sum of absolute maximum and absolute minimum values of the function $$f(x) = |2{x^2} + 3x - 2| + \sin x\cos x$$ in the interval [0, 1] is :

A. $$3 + {{\sin (1){{\cos }^2}\left( {{1 \over 2}} \right)} \over 2}$$
B. $$3 + {1 \over 2}(1 + 2\cos (1))\sin (1)$$
C. $$5 + {1 \over 2}(\sin (1) + \sin (2))$$
D. $$2 + \sin \left( {{1 \over 2}} \right)\cos \left( {{1 \over 2}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

$f(x)=|(2 x-1)(x+2)|+\frac{\sin 2 x}{2}$

$0 \leq x0$

So, minima occurs at $x=\frac{1}{2}$

$$
\begin{aligned}
\left.f(x)\right|_{\min } &=\left|2\left(\frac{1}{2}\right)^{2}+\frac{3}{2}-2\right|+\sin \left(\frac{1}{2}\right) \cdot \cos \left(\frac{1}{2}\right) \\\\
&=\frac{1}{2} \sin 1
\end{aligned}
$$

So, maxima is possible at $x=0$ or $x=1$

Now checking for $x=0$ and $x=1$, we can see it attains its maximum value at $x=1$

$$
\begin{aligned}
\left.f(x)\right|_{\max }=&|2+3-2|+\frac{\sin 2}{2} \\\\
&=3+\frac{1}{2} \sin 2
\end{aligned}
$$

Sum of absolute maximum and minimum value 

$=3+\frac{1}{2}(\sin 1+\sin 2)$

$=3+\frac{1}{2}(\sin 1+2\sin 1\cos 1)$

= $$3 + {1 \over 2}(1 + 2\cos (1))\sin (1)$$

</details>

---

### Q141. (JEE MAIN 2022 · medium)

Let $$\lambda x - 2y = \mu $$ be a tangent to the hyperbola $${a^2}{x^2} - {y^2} = {b^2}$$. Then $${\left( {{\lambda  \over a}} \right)^2} - {\left( {{\mu  \over b}} \right)^2}$$ is equal to :

A. $$-$$2
B. $$-$$4
C. 2
D. 4

**Answer:** D

<details><summary>Solution</summary>

$\frac{x^{2}}{\left(\frac{b^{2}}{a^{2}}\right)}-\frac{y^{2}}{b^{2}}=1$

Tangent in slope form $\Rightarrow y=m x \pm \sqrt{\frac{b^{2}}{a^{2}} m^{2}-b^{2}}$

i.e., same as $y=\frac{\lambda x}{2}-\frac{\mu}{2}$

Comparing coefficients,

$$
\begin{aligned}
&m=\frac{\lambda}{2}, \frac{b^{2}}{a^{2}} m^{2}-b^{2}=\frac{\mu^{2}}{4} \\\\
&\text { Eliminating } m, \frac{b^{2}}{a^{2}} \cdot \frac{\lambda^{2}}{4}-b^{2}=\frac{\mu^{2}}{4} \\\\
&\Rightarrow \frac{\lambda^{2}}{a^{2}}-\frac{\mu^{2}}{b^{2}}=4
\end{aligned}
$$

</details>

---

### Q142. (JEE MAIN 2022 · medium)

If the tangent to the curve $$y=x^{3}-x^{2}+x$$ at the point $$(a, b)$$ is also tangent to the curve $$y = 5{x^2} + 2x - 25$$ at the point (2, $$-$$1), then $$|2a + 9b|$$ is equal to __________.


**Answer:** 195

<details><summary>Solution</summary>

Slope of tangent to curve $y=5 x^{2}+2 x-25$

$$
=m=\left(\frac{d y}{d x}\right)_{\mathrm{at}(2,-1)}=22
$$

$\therefore \quad$ Equation of tangent $: y+1=22(x-2)$

$\therefore \quad y=22 x-45$.

Slope of tangent to $y=x^{3}-x^{2}+x$ at point $(a, b)$

$$
=3 a^{2}-2 a+1
$$

$3 a^{2}-2 a+1=22$

$3 a^{2}-2 a-21=0$

$\therefore \quad a=3$ or $-\frac{7}{3}$

Also $b=a^{3}-a^{2}+a$

Then $(a, b)=(3,21)$ or $\left(-\frac{7}{3},-\frac{151}{9}\right)$.

$\left(-\frac{7}{3},-\frac{151}{9}\right)$ does not satisfy the equation of tangent

$\therefore \quad a=3, b=21$

$\therefore|2 a+9 b|=195$

</details>

---

### Q143. (JEE MAIN 2022 · medium)

A water tank has the shape of a right circular cone with axis vertical and vertex downwards. Its semi-vertical angle is $$\tan ^{-1} \frac{3}{4}$$. Water is poured in it at a constant rate of 6 cubic meter per hour. The rate (in square meter per hour), at which the wet curved surface area of the tank is increasing, when the depth of water in the tank is 4 meters, is ______________.


**Answer:** 5

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7qaiwsv/317e788b-9fe5-4c30-acd5-40a1d96c242d/abb0b900-2df0-11ed-a744-1fb8f3709cfa/file-1l7qaiwsw.png)

$$v = {1 \over 3}\pi {r^2}h$$ ..... (i)

And $$\tan \theta  = {3 \over 4} = {r \over h}$$ ...... (ii)

i.e. if $$h = 4,\,r = 3$$

$$v = {1 \over 3}\pi {r^2}\left( {{{4r} \over 3}} \right)$$

$${{dv} \over {dt}} = {{4\pi } \over 9}3{r^2}{{dr} \over {dt}} \Rightarrow 6 = {{4\pi } \over 3}(9){{dr} \over {dt}}$$

$$ \Rightarrow {{dr} \over {dt}} = {1 \over {2\pi }}$$

Curved area $$ = \pi r\sqrt {{r^2} + {h^2}} $$

$$ = \pi r\sqrt {{r^2} + {{16{r^2}} \over 9}} $$

$$ = {5 \over 3}\pi {r^2}$$

$${{dA} \over {dt}} = {{10} \over 3}\pi r{{dr} \over {dt}}$$

$$ = {{10} \over 3}\pi \,.\,3\,.\,{1 \over {2\pi }}$$

$$ = 5$$

</details>

---

### Q144. (JEE MAIN 2022 · medium)

Let $$M$$ and $$N$$ be the number of points on the curve $$y^{5}-9 x y+2 x=0$$, where the tangents to the curve are parallel to $$x$$-axis and $$y$$-axis, respectively. Then the value of $$M+N$$ equals ___________.


**Answer:** 2

<details><summary>Solution</summary>

Here equation of curve is

$${y^5} - 9xy + 2x = 0$$ ...... (i)

On differentiating : $$5{y^4}{{dy} \over {dx}} - 9y - 9x{{dy} \over {dx}} + 2 = 0$$

$$\therefore$$ $${{dy} \over {dx}} = {{9y - 2} \over {5{y^4} - 9x}}$$

When tangents are parallel to x-axis then $$9y - 2 = 0$$

$$\therefore$$ $$M = 1$$.

For tangent perpendicular to x-axis

$$5{y^4} - 9x = 0$$ ...... (ii)

From equation (i) and (ii) we get only one point.

$$\therefore$$ $$N = 1$$.

$$\therefore$$ $$M + N = 2$$.

</details>

---

### Q145. (JEE MAIN 2022 · medium)

Let the function $$f(x)=2 x^{2}-\log _{\mathrm{e}} x, x>0$$, be decreasing in $$(0, \mathrm{a})$$ and increasing in $$(\mathrm{a}, 4)$$. A tangent to the parabola $$y^{2}=4 a x$$ at a point $$\mathrm{P}$$ on it passes through the point $$(8 \mathrm{a}, 8 \mathrm{a}-1)$$ but does not pass through the point $$\left(-\frac{1}{a}, 0\right)$$. If the equation of the normal at $$P$$ is : $$\frac{x}{\alpha}+\frac{y}{\beta}=1$$, then $$\alpha+\beta$$ is equal to ________________.


**Answer:** 45

<details><summary>Solution</summary>

$$\delta '(x) = {{4{x^2} - 1} \over x}$$ so f(x) is decreasing in $$\left( {0,{1 \over 2}} \right)$$ and increasing in $$\left( {{1 \over 2},\infty } \right) \Rightarrow a = {1 \over 2}$$

Tangent at $${y^2} = 2x \Rightarrow y = ,x + {1 \over {2m}}$$

It is passing through $$(4,3)$$

$$3 = 4m + {1 \over {2m}} \Rightarrow m = {1 \over 2}$$ or $${1 \over 4}$$

So tangent may be

$$y = {1 \over 2}x + 1$$ or $$y = {1 \over 4}x + 2$$

But $$y = {1 \over 2}x + 1$$ passes through $$( - 2,0)$$ so rejected.

Equation of normal

$$y =  - 4x - 2\left( {{1 \over 2}} \right)( - 4) - {1 \over 2}{( - 4)^3}$$

or $$y =  - 4x + 4 + 32$$

or $${x \over 9} + {y \over {36}} = 1$$

</details>

---

### Q146. (JEE MAIN 2022 · hard)

The sum of the maximum and minimum values of the function $$f(x)=|5 x-7|+\left[x^{2}+2 x\right]$$ in the interval $$\left[\frac{5}{4}, 2\right]$$, where $$[t]$$ is the greatest integer $$\leq t$$, is ______________.


**Answer:** 15

<details><summary>Solution</summary>

$$f(x) = |5x - 7| + [{x^2} + 2x]$$

$$ = |5x - 7| + [{(x + 1)^2}] - 1$$

Critical points of

$$f(x) = {7 \over 5},\sqrt 5  - 1,\,\sqrt 6  - 1,\,\sqrt 7  - 1,\,\sqrt 8  - 1,\,2$$

$$\therefore$$ Maximum or minimum value of $$f(x)$$ occur at critical points or boundary points

$$\therefore$$ $$f\left( {{5 \over 4}} \right) = {3 \over 4} + 4 = {{19} \over 4}$$

$$f\left( {{7 \over 5}} \right) = 0 + 4 = 4$$

as both $$|5x - 7|$$ and $${x^2} + 2x$$ are increasing in nature after $$x = {7 \over 5}$$

$$\therefore$$ $$f(2) = 3 + 8 = 11$$

$$\therefore$$ $$f{\left( {{7 \over 5}} \right)_{\min }} = 4$$ and $$f{(2)_{\max }} = 11$$

Sum is $$4 + 11 = 15$$

</details>

---

### Q147. (JEE MAIN 2022 · hard)

A hostel has 100 students. On a certain day (consider it day zero) it was found that two students are infected with some virus. Assume that the rate at which the virus spreads is directly proportional to the product of the number of infected students and the number of non-infected students. If the number of infected students on 4^{th} day is 30, then number of infected students on 8^{th} day will be __________.


**Answer:** 90

<details><summary>Solution</summary>

Total students = 100

At t = 0 (zero day), infected student = 2

Let at t = t day infected student  = x

$$\therefore$$ At t = t day non infected student = (100 $$-$$ x)

Rate of infection $$ = {{dx} \over {dt}}$$

Given, $${{dx} \over {dt}} \propto x(100 - x)$$

$$ \Rightarrow \int\limits_{}^{} {{{dx} \over {x(100 - x)}} = \int\limits_{}^{} {k\,dt} } $$

$$ \Rightarrow {1 \over {100}}\int\limits_{}^{} {{{100 - x + x} \over {x(100 - x)}}dx = k\,t + c} $$

$$ \Rightarrow {1 \over {100}}\int\limits_{}^{} {\left( {{1 \over x} + {1 \over {100 - x}}} \right)dx = k\,t + c} $$

$$ \Rightarrow {1 \over {100}}\left[ {\ln x - \ln (100 - x)} \right] = k\,t + c$$

$$ \Rightarrow {1 \over {100}}\ln {x \over {100 - x}} = k\,t + c$$ ...... (1)

Given, At, t = 0, x = 2

$$\therefore$$ $${1 \over {100}}\ln {2 \over {98}} = c$$

Putting value of c in equation (1), we get

$${1 \over {100}}\ln {x \over {100 - x}} = kt + {1 \over {100}}\ln {2 \over {98}}$$

$$ \Rightarrow {1 \over {100}}\ln {x \over {100 - x}} - {1 \over {100}}\ln {2 \over {98}} = kt$$

$$ \Rightarrow {1 \over {100}}\ln {{x \times 98} \over {2(100 - x)}} = kt$$

Given, At t = 4, x = 30

$$\therefore$$ $${1 \over {100}}\ln {{30 \times 98} \over {2(70)}} = k \times 4$$

$$ \Rightarrow k = {1 \over {400}}\ln 21$$

$$\therefore$$ $${1 \over {100}}\ln {{x \times 98} \over {2(100 - x)}} = t \times {1 \over {400}} \times \ln 21$$

Now, when t = 8, then r = ?

$${1 \over {100}}\ln {{49x} \over {(100 - x)}} = 8 \times {1 \over {400}} \times \ln 21$$

$$ \Rightarrow \ln {{49x} \over {(100 - x)}} = 2\ln 21$$

$$ \Rightarrow {{49x} \over {100 - x}} = {21^2}$$

$$ \Rightarrow {x \over {100 - x}} = {{21 \times 21} \over {49}}$$

$$ \Rightarrow {x \over {100 - x}} = 9$$

$$ \Rightarrow x = 900 - 9x$$

$$ \Rightarrow 10x = 900$$

$$ \Rightarrow x = 90$$

</details>

---

### Q148. (JEE MAIN 2022 · medium)

Let l be a line which is normal to the curve y = 2x^{2} + x + 2 at a point P on the curve. If the point Q(6, 4) lies on the line l and O is origin, then the area of the triangle OPQ is equal to ___________.


**Answer:** 13

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5oc5ao6/7ae3148f-ca07-4559-92f9-0d6735c2710d/0346fe60-0545-11ed-987f-3938cfc0f7f1/file-1l5oc5ao7.png) 

$${{{y_1} - 4} \over {{x_1} - 6}} =  - {1 \over {4{x_1} + 1}}$$

$$ \Rightarrow {{2x_1^2 + {x_1} - 2} \over {{x_1} - 6}} =  - {1 \over {4{x_1} + 1}}$$

$$ \Rightarrow 6 - {x_1} = 8x_1^3 + 6x_1^2 - 7{x_1} - 2$$

$$ \Rightarrow 8x_1^3 + 6x_1^2 - 6{x_1} - 8 = 0$$

So $${x_1} = 1 \Rightarrow {y_1} = 5$$

Area $$ = \left| {{1 \over 2}\left| {\matrix{
   0 & 0 & 1  \cr 
   6 & 4 & 1  \cr 
   1 & 5 & 1  \cr 

 } } \right|} \right| = 13$$.

</details>

---

### Q149. (JEE MAIN 2022 · medium)

Let $$f(x) = |(x - 1)({x^2} - 2x - 3)| + x - 3,\,x \in R$$. If m and M are respectively the number of points of local minimum and local maximum of f in the interval (0, 4), then m + M is equal to ____________.


**Answer:** 3

<details><summary>Solution</summary>

$$f(x) = \left| {(x - 1)(x + 1)(x - 3)} \right| + (x - 3)$$

$$f(x) = \left\{ {\matrix{
   {(x - 3)({x^2})} & {3 \le x \le 4}  \cr 
   {(x - 3)(2 - {x^2})} & {1 \le x $$f'(x) = \left\{ {\matrix{
   {3{x^2} - 6x} & {3 $$f'({3^ + }) > 0\,\,\,f'({3^ - }) $$f'({1^ + }) > 0\,\,\,f'({1^ - }) $$x \in (1,3)\,\,f'(x) = 0$$ at one point $$\to$$ Maximum

$$x \in (3,4)\,\,f'(x) \ne 0$$

$$x \in (0,1)\,\,f'(x) \ne 0$$

So, 3 points.

</details>

---

### Q150. (JEE ADVANCED 2022 · medium)

Let

$$
\alpha=\sum\limits_{k = 1}^\infty  {{{\sin }^{2k}}\left( {{\pi  \over 6}} \right)} 
$$

Let $g:[0,1] \rightarrow \mathbb{R}$ be the function defined by

$$
g(x)=2^{\alpha x}+2^{\alpha(1-x)} .
$$

Then, which of the following statements is/are TRUE ?

A. The minimum value of $g(x)$ is $2^{\frac{7}{6}}$
B. The maximum value of $g(x)$ is $1+2^{\frac{1}{3}}$
C. The function $g(x)$ attains its maximum at more than one point
D. The function $g(x)$ attains its minimum at more than one point

**Answer:** A

<details><summary>Solution</summary>

Given,

$$\alpha  = \sum\limits_{k = 1}^\alpha  {{{\sin }^{2k}}\left( {{\pi  \over 6}} \right)} $$

$$ = {\sin ^2}\left( {{\pi  \over 6}} \right) + {\sin ^4}\left( {{\pi  \over 6}} \right) + {\sin ^6}\left( {{\pi  \over 6}} \right)\, + \,......$$

This is a infinite G.P.

$$\therefore$$ $$\alpha  = {{{{\sin }^2}\left( {{\pi  \over 6}} \right)} \over {1 - {{\sin }^2}\left( {{\pi  \over 6}} \right)}}$$

$$ = {{{1 \over 4}} \over {1 - {1 \over 4}}}$$

$$ = {1 \over 4} \times {4 \over 3}$$

$$ = {1 \over 3}$$

$$\therefore$$ $$g(x) = {2^{{x \over 3}}} + {2^{{1 \over 3}(1 - x)}}$$

Given $$x \in [0,1]$$

We know,

$$AM \ge GM$$

For $${2^{{x \over 3}}}$$ and $${2^{{1 \over 3}(1 - x)}}$$ both are positive in $$x \in [0,1]$$

$${{{x^{{x \over 3}}} + {2^{{1 \over 3}(1 - x)}}} \over 2} \ge {\left( {{2^{{x \over 3}}}\,.\,{2^{{1 \over 3}(1 - x)}}} \right)^{{1 \over 2}}}$$

$$ \Rightarrow {{{2^{{x \over 3}}} + {2^{{1 \over 3}(1 - x)}}} \over 2} \ge {\left( {{2^{{1 \over 3}}}} \right)^{{1 \over 2}}}$$

$$ \Rightarrow {2^{{x \over 3}}} + {2^{{1 \over 3}(1 - x)}} \ge 2\,.\,{2^{{1 \over 6}}}$$

$$ \Rightarrow g(x) \ge {2^{{7 \over 6}}}$$

We know, $$AM = GM$$ when terms are equal.

$$\therefore$$ $$g(x) = {2^{{7 \over 6}}}$$ when

$${2^{{x \over 3}}} = {2^{{1 \over 3}(1 - x)}}$$

$$ \Rightarrow {x \over 3} = {{1 - x} \over 3}$$

$$ \Rightarrow 2x = 1$$

$$ \Rightarrow x = {1 \over 2}$$

$$\therefore$$ At $$x = {1 \over 2}$$, $${\left[ {g(x)} \right]_{\min }} = {2^{{7 \over 6}}}$$

$$\therefore$$ Option (A) is correct.

And option (D) is wrong as at only at a single point $$x = {1 \over 2},\,g(x)$$ is minimum.

Now, $$g(x) = {2^{{x \over 3}}} + {2^{{1 \over 3}(1 - x)}}$$

$$ = {2^{{x \over 3}}} + {{{2^{{1 \over 3}}}} \over {{2^{{x \over 3}}}}}$$

$$ = {2^{{x \over 3}}} + {2^{{1 \over 3}}}\,.\,{2^{ - {x \over 3}}}$$

$$\therefore$$ $$g'(x) = {2^{{x \over 3}}}\,.\,\log 2\,.\,{1 \over 3} + {2^{{1 \over 3}}}\,.\,{2^{ - {x \over 3}}}\,.\,\log 2\,.\,\left( { - {1 \over 3}} \right)$$

$$ = {1 \over 3}\log 2\left[ {{2^{{x \over 3}}} - {{{2^{{1 \over 3}}}} \over {{2^{{x \over 3}}}}}} \right]$$

$$ = {1 \over 3}\log 2\left[ {{{{2^{{{2x} \over 3}}} + {2^{{1 \over 3}}}} \over {{2^{{x \over 3}}}}}} \right]$$

We already found that at $$x = {1 \over 2}$$ $$g(x)$$ is minimum.

$$\therefore$$ $$g'(x) = 0$$ at $$x = {1 \over 2}$$

Now, $$g'(x) > 0$$ when

$${1 \over 3}\log \left[ {{{{2^{{{2x} \over 3}}} - {2^{{1 \over 3}}}} \over {{2^{{x \over 3}}}}}} \right] > 0$$

$$ \Rightarrow {2^{{{2x} \over 3}}} > {2^{{1 \over 3}}}$$

$$ \Rightarrow {{2x} \over 3} > {1 \over 3}$$

$$ \Rightarrow x > {1 \over 2}$$

Similarly, $$g'(x) < 0$$ when $$x < {1 \over 2}$$

If we put it in number line we get this

![](https://app-content.cdn.examgoal.net/image/1l942agzm/1731bdd8-cfae-4356-91d3-315ef33c1623/a8707620-494f-11ed-8700-75ceab41d301/file-1l942agzn.png)

We know $$g'(x)$$ represent slope of curve $$g(x)$$ and it is negative when $$x < {1 \over 2}$$ and positive when $$x > {1 \over 2}$$ and zero when $$x = {1 \over 2}$$.

$$\therefore$$ Graph of $$g(x)$$ is

![](https://app-content.cdn.examgoal.net/image/1l942fuly/4fa7e36c-db21-417f-9e42-3dfab3017b5c/3e01a560-4950-11ed-8700-75ceab41d301/file-1l942fulz.png)

From graph you can see value of $$g(x)$$ is maximum either at $$x = 0$$ or $$x = 1$$ in the range $$x \in [0,1]$$.

$$\therefore$$ $$g(0) = {2^0} + {2^{{1 \over 3}}} = 1 + {2^{{1 \over 3}}}$$

$$g(1) = {2^{{1 \over 3}}} + {2^0} = 1 + {2^{{1 \over 3}}}$$

$$\therefore$$ We get maximum value at $$x = 0$$ and $$x = 1$$ both.

$$\therefore$$ B and C options are correct.

</details>

---

### Q151. (JEE MAIN 2021 · medium)

If $$y(x) = {\cot ^{ - 1}}\left( {{{\sqrt {1 + \sin x}  + \sqrt {1 - \sin x} } \over {\sqrt {1 + \sin x}  - \sqrt {1 - \sin x} }}} \right),x \in \left( {{\pi  \over 2},\pi } \right)$$, then $${{dy} \over {dx}}$$ at $$x = {{5\pi } \over 6}$$ is :

A. $$ - {1 \over 2}$$
B. $$-$$1
C. $${1 \over 2}$$
D. 0

**Answer:** A

<details><summary>Solution</summary>

We have,

$$
y(x)=\cot ^{-1}\left(\frac{\sqrt{1+\sin x}+\sqrt{1-\sin x}}{\sqrt{1+\sin x}-\sqrt{1-\sin x}}\right)
$$

$$
=\cot ^{-1} \frac{\left|\cos \frac{x}{2}+\sin \frac{x}{2}\right|+\left|\cos \frac{x}{2}-\sin \frac{x}{2}\right|}{\left|\cos \frac{x}{2}+\sin \frac{x}{2}\right|-\left|\cos \frac{x}{2}-\sin \frac{x}{2}\right|}
$$

$$
\left[\text { as } \cos ^2 \frac{x}{2}+\sin ^2 \frac{x}{2}=1\right.
$$

and $\left.\sin x=2 \sin \frac{x}{2} \cos \frac{x}{2}\right]$

$$
\begin{aligned}
& =\cot ^{-1}\left(\frac{\cos \frac{x}{2}+\sin \frac{x}{2}+\sin \frac{x}{2}-\cos \frac{x}{2}}{\cos \frac{x}{2}+\sin \frac{x}{2}-\sin \frac{x}{2}+\cos \frac{x}{2}}\right) \forall x \in\left(\frac{\pi}{2}, \pi\right) \\
&
\end{aligned}
$$

$$
=\cot ^{-1}\left(\frac{\sin \frac{x}{2}}{\cos \frac{x}{2}}\right)=\cot ^{-1}\left(\tan \frac{x}{2}\right)
$$

$$
=\frac{\pi}{2}-\tan ^{-1}\left(\tan \frac{x}{2}\right)
$$

$$
\begin{aligned}
& \therefore y^{\prime}(x)=\frac{\pi}{2}-\frac{x}{2} \\\\
& \Rightarrow \frac{d y}{d x}=y^{\prime}(x)=-\frac{1}{2}=y^{\prime}\left(\frac{5 \pi}{6}\right)
\end{aligned}
$$

</details>

---

### Q152. (JEE MAIN 2021 · medium)

Let $$f(x) = \cos \left( {2{{\tan }^{ - 1}}\sin \left( {{{\cot }^{ - 1}}\sqrt {{{1 - x} \over x}} } \right)} \right)$$, 0 < x < 1. Then :

A. $${(1 - x)^2}f'(x) - 2{(f(x))^2} = 0$$
B. $${(1 + x)^2}f'(x) + 2{(f(x))^2} = 0$$
C. $${(1 - x)^2}f'(x) + 2{(f(x))^2} = 0$$
D. $${(1 + x)^2}f'(x) - 2{(f(x))^2} = 0$$

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \cos \left( {2{{\tan }^{ - 1}}\sin \left( {{{\cot }^{ - 1}}\sqrt {{{1 - x} \over x}} } \right)} \right)$$

$${\cot ^{ - 1}}\sqrt {{{1 - x} \over x}}  = {\sin ^{ - 1}}\sqrt x $$

or $$f(x) = \cos (2{\tan ^{ - 1}}\sqrt x )$$

$$ = \cos {\tan ^{ - 1}}\left( {{{2\sqrt x } \over {1 - x}}} \right)$$

$$f(x) = {{1 - x} \over {1 + x}}$$

Now, $$f'(x) = {{ - 2} \over {{{(1 + x)}^2}}}$$

or $$f'(x){(1 - x)^2} =  - 2{\left( {{{1 - x} \over {1 + x}}} \right)^2}$$

or $${(1 - x)^2}f'(x) + 2{(f(x))^2} = 0$$.

</details>

---

### Q153. (JEE MAIN 2021 · hard)

If y = y(x) is an implicit function of x such that log_{e}(x + y) = 4xy, then $${{{d^2}y} \over {d{x^2}}}$$ at x = 0 is equal to ___________.


**Answer:** 40

<details><summary>Solution</summary>

ln(x + y) = 4xy (At x = 0, y = 1)

x + y = e^{4xy}

$$ \Rightarrow 1 + {{dy} \over {dx}} = {e^{4xy}}\left( {4x{{dy} \over {dx}} + 4y} \right)$$

At x = 0 

$${{dy} \over {dx}} = 3$$

$${{{d^2}y} \over {d{x^2}}} = {e^{4xy}}{\left( {4x{{dy} \over {dx}} + 4y} \right)^2} + {e^{4xy}}\left( {4x{{{d^2}y} \over {d{x^2}}} + 4y} \right)$$

At x = 0, $${{{d^2}y} \over {d{x^2}}} = {e^0}{(4)^2} + {e^0}(24)$$

$$ \Rightarrow {{{d^2}y} \over {d{x^2}}} = 40$$

</details>

---

### Q154. (JEE MAIN 2021 · medium)

If $$f(x) = \sin \left( {{{\cos }^{ - 1}}\left( {{{1 - {2^{2x}}} \over {1 + {2^{2x}}}}} \right)} \right)$$ and its first derivative with respect to x is $$ - {b \over a}{\log _e}2$$ when x = 1, where a and b are integers, then the minimum value of | a^{2} $$-$$ b^{2} | is ____________ .


**Answer:** 481

<details><summary>Solution</summary>

$$f(x) = \sin {\cos ^{ - 1}}\left( {{{1 - {{({2^x})}^2}} \over {1 + {{({2^x})}^2}}}} \right)$$

$$ = \sin (2{\tan ^{ - 1}}{2^x})$$

$$f'(x) = \cos (2{\tan ^{ - 1}}{2^x}).2.{1 \over {1 + {{({2^x})}^2}}} \times {2^x}.{\log _e}2$$

$$ \therefore $$ $$f'(1) = \cos (2{\tan ^{ - 1}}2).{2 \over {1 + 4}} \times 2 \times {\log _e}2$$

$$ \Rightarrow f'(1) = \cos {\cos ^{ - 1}}\left( {{{1 - {2^2}} \over {1 + {2^2}}}} \right).{4 \over 5}{\log _e}2$$

$$ =  - {{12} \over {25}}{\log _e}2$$

$$ \Rightarrow a = 25,b = 12$$

$$|{a^2} - {b^2}| = |625 - 144| = 481$$

</details>

---

### Q155. (JEE MAIN 2021 · hard)

The function $$f(x) = {x^3} - 6{x^2} + ax + b$$ is such that $$f(2) = f(4) = 0$$. Consider two statements :

Statement 1 : there exists x_{1}, x_{2} $$\in$$(2, 4), x_{1} < x_{2}, such that f'(x_{1}) = $$-$$1 and f'(x_{2}) = 0.

Statement 2 : there exists x_{3}, x_{4} $$\in$$ (2, 4), x_{3} < x_{4}, such that f is decreasing in (2, x_{4}), increasing in (x_{4}, 4) and $$2f'({x_3}) = \sqrt 3 f({x_4})$$.

Then

A. both Statement 1 and Statement 2 are true
B. Statement 1 is false and Statement 2 is true
C. both Statement 1 and Statement 2 are false
D. Statement 1 is true and Statement 2 is false

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = {x^3} - 6{x^2} + ax + b$$

$$f(2) = 8 - 24 + 2a + b = 0$$

$$2a + b = 16$$ .... (1)

$$f(4) = 64 - 96 + 4a + b = 0$$

$$4a + b = 32$$ .... (2)

Solving (1) and (2)

a = 8, b = 0

$$f(x) = {x^3} - 6{x^2} + 8x$$

$$f'(x) = 3{x^2} - 12x + 8$$

$$f''(x) = 6x - 12$$

$$\Rightarrow$$ f'(x) is $$ \uparrow $$ for x > 2, and f'(x) is $$ \downarrow $$ for x < 2

$$f'(2) = 12 - 24 + 8 =  - 4$$

$$f'(4) = 48 - 48 + 8 = 8$$

$$f'(x) = 3{x^2} - 12x + 8$$

vertex (2, $$-$$4)

f'(2) = $$-$$4, f'(4) = 8, f'(3) = 27 $$-$$ 36 + 8

![](https://app-content.cdn.examgoal.net/image/1kwopvl27/adfb9c3f-bff0-4d72-a03f-536e9ff2142c/c29c0ef0-534c-11ec-9cbb-695a838b20fb/file-1kwopvl28.png)
f'(x_{1}) = $$-$$1, then x_{1} = 3

f'(x_{2}) = 0

Again

f'(x) < 0 for x $$\in$$ (2, x_{4})

f'(x) > 0 for x $$\in$$ (x_{4}, 4)

x_{4} $$\in$$ (3, 4)

f(x) = x^{3} $$-$$ 6x^{2} + 8x

f(3) = 27 $$-$$ 54 + 24 = $$-$$3

f(4) = 64 $$-$$ 96 + 32 = 0

For x_{4}(3, 4)

f(x_{4}) < $$-$$3$$\sqrt 3 $$

and f'(x_{3}) > $$-$$4

2f'(x_{3}) > $$-$$8

So, 2f'(x_{3}) = $$\sqrt 3 $$ f(x_{4})

Correct Ans. (a).

</details>

---

### Q156. (JEE MAIN 2021 · medium)

The number of real roots of the equation 

$${e^{4x}} + 2{e^{3x}} - {e^x} - 6 = 0$$ is :

A. 2
B. 4
C. 1
D. 0

**Answer:** C

<details><summary>Solution</summary>

Let $${e^x} = t > 0$$

$$f(t) = {t^4} + 2{t^3} - t - 6 = 0$$

$$f'(t) = 4{t^3} + 6{t^2} - 1$$

![](https://imagex.cdn.examgoal.net/1ku8f97nt/8741f6ee-aa5d-49ba-b4fe-81d27d925fa0/40047f90-22be-11ec-ae4a-1de5bfd9a290/file-1ku8f97nu.png)

$$f''(t) = 12{t^2} + 12t > 0$$

![](https://imagex.cdn.examgoal.net/1ku8f9j2w/b31774f0-c2fe-4dec-b30d-bf813bdfadee/48d6a580-22be-11ec-92a0-35c33c2a328d/file-1ku8f9j2x.png)

$$f(0) =  - 6,f(1) =  - 4,f(2) = 24$$

$$\Rightarrow$$ Number of real roots = 1

</details>

---

### Q157. (JEE MAIN 2021 · medium)

A box open from top is made from a rectangular sheet of dimension a $$\times$$ b by cutting squares each of side x from each of the four corners and folding up the flaps. If the volume of the box is maximum, then x is equal to :

A. $${{a + b - \sqrt {{a^2} + {b^2} - ab} } \over {12}}$$
B. $${{a + b - \sqrt {{a^2} + {b^2} + ab} } \over 6}$$
C. $${{a + b - \sqrt {{a^2} + {b^2} - ab} } \over 6}$$
D. $${{a + b + \sqrt {{a^2} + {b^2} + ab} } \over 6}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ktsqx7k0/9d4870b4-c4b1-47a2-bfa9-1679cc1c78bc/5562a800-1a1f-11ec-a0b7-9b5a0860a9f1/file-1ktsqx7k1.jpeg) 

V = l . b . h = (a $$-$$ 2x)(b $$-$$ 2x) x

$$\Rightarrow$$ V(x) = (2x $$-$$ a)(2x $$-$$ b) x

$$\Rightarrow$$ V(x) = 4x^{3} $$-$$ 2(a + b)x^{2} + abx

$$ \Rightarrow {d \over {dx}}v(x) = 12{x^2} - 4(a + b)x + ab$$

$${d \over {dx}}(v(x)) = 0 \Rightarrow 12{x^2} - 4(a + b)x + ab = 0 < _\beta ^\alpha $$

$$ \Rightarrow x = {{4(a + b) \pm \sqrt {16{{(a + b)}^2} - 48ab} } \over {2(12)}}$$

$$ = {{(a + b) \pm \sqrt {{a^2} + {b^2} - ab} } \over 6}$$

Let $$x = \alpha  = {{(a + b) + \sqrt {{a^2} + {b^2} - ab} } \over 6}$$

$$\beta  = {{(a + b) - \sqrt {{a^2} + {b^2} - ab} } \over 6}$$

Now, $$12(x - \alpha )(x - \beta ) = 0$$

 ![](https://imagex.cdn.examgoal.net/1ktsqy4j8/3e279876-e273-43fb-acdf-be5b4889a3ee/6edc4340-1a1f-11ec-a0b7-9b5a0860a9f1/file-1ktsqy4j9.jpeg) 

$$\therefore$$ x = $$\beta$$ $$ = {{a + b - \sqrt {{a^2} + {b^2} - ab} } \over b}$$

</details>

---

### Q158. (JEE MAIN 2021 · medium)

A wire of length 20 m is to be cut into two pieces. One of the pieces is to be made into a square and the other into a regular hexagon. Then the length of the side (in meters) of the hexagon, so that the combined area of the square and the hexagon is minimum, is :

A. $${5 \over {2 + \sqrt 3 }}$$
B. $${{10} \over {2 + 3\sqrt 3 }}$$
C. $${5 \over {3 + \sqrt 3 }}$$
D. $${{10} \over {3 + 2\sqrt 3 }}$$

**Answer:** D

<details><summary>Solution</summary>

Let the wire is cut into two pieces of length x and 20 $$-$$ x.

![](https://imagex.cdn.examgoal.net/1ktqu6l56/7cdaaa8f-f741-4bcf-a676-1230ae684954/8440aea0-1912-11ec-9e1c-4f8f7e7dad5b/file-1ktqu6l57.png)

Area of square = $${\left( {{x \over 4}} \right)^2}$$ 

Area of regular hexagon = $$6 \times {{\sqrt 3 } \over 4}{\left( {{{20 - x} \over 6}} \right)^2}$$

Total area = $$A(x) = {{{x^2}} \over {16}} + {{3\sqrt 3 } \over 2}{{{{(20 - x)}^2}} \over {36}}$$

$$A'(x) = {{2x} \over {16}} + {{3\sqrt 3  \times 2} \over {2 \times 36}}(20 - x)( - 1)$$

A'(x) = 0 at $$x = {{40\sqrt 3 } \over {3 + 2\sqrt 3 }}$$

Length of side of regular Hexagon $$ = {1 \over 6}(20 - x)$$

$$ = {1 \over 6}\left( {20 - {{4.\sqrt 3 } \over {3 + 2\sqrt 3 }}} \right)$$

$$ = {{10} \over {2 + 2\sqrt 3 }}$$

</details>

---

### Q159. (JEE MAIN 2021 · medium)

The local maximum value of the function $$f(x) = {\left( {{2 \over x}} \right)^{{x^2}}}$$, x > 0, is

A. $${\left( {2\sqrt e } \right)^{{1 \over e}}}$$
B. $${\left( {{4 \over {\sqrt e }}} \right)^{{e \over 4}}}$$
C. $${(e)^{{2 \over e}}}$$
D. 1

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = {\left( {{2 \over x}} \right)^{{x^2}}}$$ ; x > 0

$$\ln f(x) = {x^2}(\ln 2 - \ln x)$$

$$f'(x) = f(x)\{  - x + (\ln 2 - \ln x)2x\} $$

$$f'(x) = \underbrace {f(x)}_ + \,.\,\underbrace x_ + \underbrace {(2\ln 2 - 2\ln x - 1)}_{g(x)}$$

$$g(x) = 2{\ln ^2} - 2\ln x - 1$$

$$ = \ln {4 \over {{x^2}}} - 1 = 0 \Rightarrow x = {2 \over {\sqrt e }}$$

 ![](https://imagex.cdn.examgoal.net/1ktkw6cqv/69037937-ba99-4fde-ac30-0faae63bd69c/9c20b170-15cd-11ec-91e9-c738901c8293/file-1ktkw6cqw.jpeg) 

$$LM = {2 \over {\sqrt e }}$$

Local maximum value = $${\left( {{2 \over {2/\sqrt e }}} \right)^{{4 \over e}}} = {e^{{2 \over e}}}$$

</details>

---

### Q160. (JEE MAIN 2021 · medium)

Let $$f(x) = 3{\sin ^4}x + 10{\sin ^3}x + 6{\sin ^2}x - 3$$, $$x \in \left[ { - {\pi  \over 6},{\pi  \over 2}} \right]$$. Then, f is :

A. increasing in $$\left( { - {\pi  \over 6},{\pi  \over 2}} \right)$$
B. decreasing in $$\left( {0,{\pi  \over 2}} \right)$$
C. increasing in $$\left( { - {\pi  \over 6},0} \right)$$
D. decreasing in $$\left( { - {\pi  \over 6},0} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = 3{\sin ^4}x + 10{\sin ^3}x + 6{\sin ^2}x - 3,x \in \left[ { - {\pi  \over 6},{\pi  \over 2}} \right]$$

$$f'(x) = 12{\sin ^3}x\cos x + 30{\sin ^2}x\cos x + 12\sin x\cos x$$

$$ = 6\sin x\cos x(2{\sin ^2}x + 5\sin x + 2)$$

$$ = 6\sin x\cos x(2\sin x + 1)(\sin  + 2)$$

![](https://imagex.cdn.examgoal.net/1krwhhd0o/5df23d07-546e-4db6-b7cf-d12cf22423f5/1e560370-f495-11eb-91bb-55532ed5a292/file-1krwhhd0p.png)
Decreasing in $$\left( { - {\pi  \over 6},0} \right)$$

</details>

---

### Q161. (JEE MAIN 2021 · medium)

Let f : R $$\to$$ R be defined as

$$f(x) = \left\{ {\matrix{
   { - {4 \over 3}{x^3} + 2{x^2} + 3x,} & {x > 0}  \cr 
   {3x{e^x},} & {x \le 0}  \cr 

 } } \right.$$. Then f is increasing function in the interval

A. $$\left( { - {1 \over 2},2} \right)$$
B. (0,2)
C. $$\left( { - 1,{3 \over 2}} \right)$$
D. ($$-$$3, $$-$$1)

**Answer:** C

<details><summary>Solution</summary>

$$f'(x)\left\{ {\matrix{
   { - 4{x^2} + 4x + 3} & {x > 0}  \cr 
   {3{e^x}(1 + x)} & {x \le 0}  \cr 

 } } \right.$$

![](https://imagex.cdn.examgoal.net/1krutwtxn/b16e8938-c778-41fa-a6b2-195f3cc75a8c/28cab5b0-f3ac-11eb-a605-b34dacb82f1b/file-1krutwtxo.png)
For x > 0, $$f'(x) =  - 4{x^2} + 4x + 3$$

f(x) is increasing in $$\left( { - {1 \over 2},{3 \over 2}} \right)$$

For x $$\le$$ 0, f'(x) = 3e^{x}(1 + x)

f'(x) > 0 $$\forall$$ x $$\in$$($$-$$1, 0)

$$\Rightarrow$$ f(x) is increasing in ($$-$$1, 0)

So, in complete domain, f(x) is increasing in $$\left( { - 1,{3 \over 2}} \right)$$

</details>

---

### Q162. (JEE MAIN 2021 · medium)

The sum of all the local minimum values of the twice differentiable function f : R $$\to$$ R defined by $$f(x) = {x^3} - 3{x^2} - {{3f''(2)} \over 2}x + f''(1)$$ is :

A. $$-$$22
B. 5
C. $$-$$27
D. 0

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = {x^3} - 3{x^2} - {{3f''(2)} \over 2}x + f''(1)$$ ..... (i)

$$f(x) = 3{x^2} - 6x - {3 \over 2}f''(2)$$ ..... (ii)

$$f''(x) = 6x - 6$$ ..... (iii)

Now, is 3^{rd} equation

$$f''(2) = 12 - 6 = 6$$

$$f''(11 = 0)$$

Use (ii)

$$f'(x) = 3{x^2} - 6x - {3 \over 2}f''(2)$$

$$f'(x) = 3{x^2} - 6x - {3 \over 2} \times 6$$

$$f'(x) = 3{x^2} - 6x - 9$$

$$f'(x) = 0$$

$$3{x^2} - 6x - 9 = 0$$

$$\Rightarrow$$ x = $$-$$1 & 3

Use (iii)

$$f''(x) = 6x - 6$$

$$f''( - 1) =  - 12 < 0$$ maxima

$$f''(3) = 12 > 0$$ minima.

Use (i)

$$f(x) = {x^3} - 3{x^2} - {3 \over 2}f''(2)x + f''(1)$$

$$f(x) = {x^3} - 3{x^2} - {3 \over 2} \times 6 \times x + 0$$

$$f(x) = {x^3} - 3{x^2} - 9x$$

$$f(3) = 27 - 27 - 9 \times 3 =  - 27$$

</details>

---

### Q163. (JEE MAIN 2021 · medium)

Let $$A = [{a_{ij}}]$$ be a 3 $$\times$$ 3 matrix, where $${a_{ij}} = \left\{ {\matrix{
   1 & , & {if\,i = j}  \cr 
   { - x} & , & {if\,\left| {i - j} \right| = 1}  \cr 
   {2x + 1} & , & {otherwise.}  \cr 

 } } \right.$$

Let a function f : R $$\to$$ R be defined as f(x) = det(A). Then the sum of maximum and minimum values of f on R is equal to:

A. $$ - {{20} \over {27}}$$
B. $${{88} \over {27}}$$
C. $${{20} \over {27}}$$
D. $$ - {{88} \over {27}}$$

**Answer:** D

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   1 & { - x} & {2x + 1}  \cr 
   { - x} & 1 & { - x}  \cr 
   {2x + 1} & { - x} & 1  \cr 

 } } \right]$$

$$\left| A \right| = 4{x^3} - 4{x^2} - 4x = f(x)$$

$$f'(x) = 4(3{x^2} - 2x - 1) = 0$$

$$ \Rightarrow x = 1;x = {{ - 1} \over 3}$$

$$\therefore$$ $$f(1) =  - 4;f\left( { - {1 \over 3}} \right) = {{20} \over {27}}$$

Sum $$ =  - 4 + {{20} \over 7} =  - {{88} \over {27}}$$

</details>

---

### Q164. (JEE MAIN 2021 · medium)

Let 'a' be a real number such that the function f(x) = ax^{2} + 6x $$-$$ 15, x $$\in$$ R is increasing in $$\left( { - \infty ,{3 \over 4}} \right)$$ and decreasing in $$\left( {{3 \over 4},\infty } \right)$$. Then the function g(x) = ax^{2} $$-$$ 6x + 15,  x$$\in$$R has a :

A. local maximum at x = $$-$$ $${{3 \over 4}}$$
B. local minimum at x = $$-$$$${{3 \over 4}}$$
C. local maximum at x = $${{3 \over 4}}$$
D. local minimum at x = $${{3 \over 4}}$$

**Answer:** A

<details><summary>Solution</summary>

$${{ - B} \over {2A}} = {3 \over 4}$$

$$ \Rightarrow {{ - (6)} \over {2a}} = {3 \over 4}$$

$$ \Rightarrow a = {{ - 6 \times 4} \over 6} \Rightarrow a =  - 4$$

$$\therefore$$ $$g(x) = 4{x^2} - 6x + 15$$

Local max. at $$x = {{ - B} \over {2A}} =  - {{( - 6)} \over {2( - 4)}}$$

$$ = {{ - 3} \over 4}$$

</details>

---

### Q165. (JEE MAIN 2021 · hard)

Consider the function f : R $$ \to $$ R defined by 

$$f(x) = \left\{ \matrix{
  \left( {2 - \sin \left( {{1 \over x}} \right)} \right)|x|,x \ne 0 \hfill \cr 
  0,\,\,x = 0 \hfill \cr}  \right.$$. Then f is :

A. not monotonic on ($$-$$$$\infty $$, 0) and (0, $$\infty $$)
B. monotonic on (0, $$\infty $$) only
C. monotonic on ($$-$$$$\infty $$, 0) only
D. monotonic on ($$-$$$$\infty $$, 0) $$\cup$$ (0, $$\infty $$)

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   { - \left( {2 - \sin {1 \over x}} \right)x} & , & {x < 0}  \cr 
   0 & , & {x = 0}  \cr 
   {\left( {2 - \sin {1 \over x}} \right)x} & , & {x > 0}  \cr 

 } } \right.$$

$$f'(x) = \left\{ \matrix{
   - x\left( { - \cos {1 \over x}} \right)\left( { - {1 \over {{x^2}}}} \right) - \left( {2 - \sin {1 \over x}} \right),x < 0 \hfill \cr 
  x\left( { - \cos {1 \over x}} \right)\left( { - {1 \over {{x^2}}}} \right) + \left( {2 - \sin {1 \over x}} \right),x > 0 \hfill \cr}  \right.$$

= $$\left\{ \matrix{
   - {1 \over x}\cos {1 \over x} + \sin {1 \over x} - 2,x < 0 \hfill \cr 
  {1 \over x}\cos {1 \over x} - \sin {1 \over x} + 2,x > 0 \hfill \cr}  \right.$$

$$ \therefore $$ f'(x) is an oscillating function which is non-monotonic on ($$-$$$$\infty $$, 0) and (0, $$\infty $$).

</details>

---

### Q166. (JEE MAIN 2021 · medium)

Let f be a real valued function, defined on R $$-$$ {$$-$$1, 1} and given by 

f(x) = 3 log_{e} $$\left| {{{x - 1} \over {x + 1}}} \right| - {2 \over {x - 1}}$$.

Then in which of the following intervals, function f(x) is increasing?

A. ($$-$$$$\infty $$, $$-$$1) $$\cup$$ $$\left( {[{1 \over 2},\infty ) - \{ 1\} } \right)$$
B. ($$-$$$$\infty $$, $$\infty $$) $$-$$ {$$-$$1, 1)
C. ($$-$$$$\infty $$, $${{1 \over 2}}$$] $$-$$ {$$-$$1}
D. ($$-$$1, $${{1 \over 2}}$$]

**Answer:** A

<details><summary>Solution</summary>

f(x) = 3 log_{e} $$\left| {{{x - 1} \over {x + 1}}} \right| - {2 \over {x - 1}}$$

$$f'(x) = {{3(x + 1)} \over {x - 1}} \times {{(x + 1) - (x - 1)} \over {{{(x + 1)}^2}}} + {2 \over {{{(x - 1)}^2}}} > 0$$

$$ = {6 \over {{x^2} - 1}} + {2 \over {{{(x - 1)}^2}}} > 0$$

$$ = {{2(3(x - 1) + (x + 1))} \over {{{(x - 1)}^2}(x + 1)}} = {{4(2x - 1)} \over {{{(x - 1)}^2}(x + 1)}} > 0$$

![](https://imagex.cdn.examgoal.net/1kodazk6v/d777119d-a06e-437a-ade6-7614aa443845/2e0fd070-aea4-11eb-a50b-27415d4f77e4/file-1kodazk6w.png)

$$ \Rightarrow x \in ( - \infty , - 1) \cup \left[ {{1 \over 2},\infty ) - \{ 1\} } \right.$$

</details>

---

### Q167. (JEE MAIN 2021 · medium)

The maximum value of 

$$f(x) = \left| {\matrix{
   {{{\sin }^2}x} & {1 + {{\cos }^2}x} & {\cos 2x}  \cr 
   {1 + {{\sin }^2}x} & {{{\cos }^2}x} & {\cos 2x}  \cr 
   {{{\sin }^2}x} & {{{\cos }^2}x} & {\sin 2x}  \cr 

 } } \right|,x \in R$$ is :

A. $$\sqrt 5 $$
B. $${3 \over 4}$$
C. 5
D. $$\sqrt 7 $$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = \left| {\matrix{
   {{{\sin }^2}x} & {1 + {{\cos }^2}x} & {\cos 2x}  \cr 
   {1 + {{\sin }^2}x} & {{{\cos }^2}x} & {\cos 2x}  \cr 
   {{{\sin }^2}x} & {{{\cos }^2}x} & {\sin 2x}  \cr 

 } } \right|$$

$${C_1} \to {C_1} + {C_2}$$

= $$\left| {\matrix{
   2 & {1 + {{\cos }^2}x} & {\cos 2x}  \cr 
   2 & {{{\cos }^2}x} & {\cos 2x}  \cr 
   1 & {{{\cos }^2}x} & {\sin 2x}  \cr 

 } } \right|$$

$${R_1} \to {R_1} - {R_2}$$

= $$\left| {\matrix{
   0 & 1 & 0  \cr 
   2 & {{{\cos }^2}x} & {\cos 2x}  \cr 
   1 & {{{\cos }^2}x} & {\sin 2x}  \cr 

 } } \right|$$

$$ = ( - 1)[2\sin 2x - \cos 2x] = \cos 2x - 2\sin 2x$$

We know, maximum value of acosx $$ \pm $$ bsinx

= $$\sqrt {{a^2} + {b^2}} $$

$$ \therefore $$ Here maximum value = $$\sqrt {{1^2} + {{\left( { - 2} \right)}^2}} $$$$ = \sqrt 5 $$

</details>

---

### Q168. (JEE MAIN 2021 · medium)

Let slope of the tangent line to a curve at any point P(x, y) be given by $${{x{y^2} + y} \over x}$$. If the curve intersects the line x + 2y = 4 at x = $$-$$2, then the value of y, for which the point (3, y) lies on the curve, is :

A. $$ - {{18} \over {19}}$$
B. $$ - {{4} \over {3}}$$
C. $${{18} \over {35}}$$
D. $$ - {{18} \over {11}}$$

**Answer:** A

<details><summary>Solution</summary>

$${{dy} \over {dx}} = {{x{y^2} + y} \over x}$$

$$ \Rightarrow {{xdy - ydx} \over {{y^2}}} = xdx$$
$$ \Rightarrow  - d\left( {{x \over y}} \right) = d\left( {{{{x^2}} \over 2}} \right)$$

$$ \Rightarrow {{ - x} \over y} = {{{x^2}} \over 2} + C$$

Curve intersect the line x + 2y = 4 at x = $$-$$ 2

So, $$-$$ 2 + 2y = 4 $$ \Rightarrow $$ y = 3

So the curve passes through ($$-$$2, 3)

$$ \Rightarrow {2 \over 3} = 2 + C$$

$$ \Rightarrow C = {{ - 4} \over 3}$$

$$ \therefore $$ curve is $${{ - x} \over y} = {{{x^2}} \over 2} - {4 \over 3}$$

It also passes through (3, y)

$${{ - 3} \over y} = {9 \over 2} - {4 \over 3}$$

$$ \Rightarrow {{ - 3} \over y} = {{19} \over 6}$$

$$ \Rightarrow y =  - {{18} \over {19}}$$

</details>

---

### Q169. (JEE MAIN 2021 · medium)

The maximum slope of the curve $$y = {1 \over 2}{x^4} - 5{x^3} + 18{x^2} - 19x$$ occurs at the point :

A. $$\left( {3,{{21} \over 2}} \right)$$
B. (0, 0)
C. (2, 9)
D. (2, 2)

**Answer:** D

<details><summary>Solution</summary>

Given, $$y = {1 \over 2}{x^4} - 5{x^3} + 18{x^2} - 19x$$

$${{dy} \over {dx}} = {1 \over 2} \times 4{x^3} - 15{x^2} + 36x - 19$$

$$ \Rightarrow $$ Slope M = $$2{x^3} - 15{x^2} + 36x - 19$$

At max of slope $${{dM} \over {dx}} = 0$$

$$ \therefore $$ $${{dM} \over {dx}} = 6{x^2} - 30x + 36 = 0$$

$$ \Rightarrow 6({x^2} - 5x + 6) = 0$$

$$ \Rightarrow 6(x - 2)(x - 3) = 0$$

$$ \therefore $$ $$x = 2,3$$

Now, $${{{d^2}M} \over {d{x^2}}} = 6(2x - 5)$$

at $$x = 2,{{{d^2}M} \over {d{x^2}}} = 6(4 - 5) =  - 6 < 0$$

$$ \therefore $$ at x = 2 slope is maximum.

At x = 2,

y = 8 - 40 + 72 - 38 = 2

$$ \therefore $$ Required point = (2, 2)

</details>

---

### Q170. (JEE MAIN 2021 · easy)

Let f be any function defined on R and let it satisfy the condition : $$|f(x) - f(y)|\, \le \,|{(x - y)^2}|,\forall (x,y) \in R$$

If f(0) = 1, then :

A. f(x) can take any value in R
B. $$f(x) < 0,\forall x \in R$$
C. $$f(x) > 0,\forall x \in R$$
D. $$f(x) = 0,\forall x \in R$$

**Answer:** C

<details><summary>Solution</summary>

$$|f(x) - f(y)|\, \le \,|{(x - y)^2}|$$

$$ \Rightarrow \left| {{{f(x) - f(y)} \over {x - y}}} \right|\, \le \,|x - y|$$

$$ \Rightarrow \left| {\mathop {\lim }\limits_{x \to y} {{f(x) - f(y)} \over {x - y}}} \right|\, \le \,|\mathop {\lim }\limits_{x \to y} (x - y)|$$

$$ \Rightarrow |f'(x)|\, \le 0$$

$$ \Rightarrow f'(x) = 0$$

$$ \Rightarrow f(x)$$ is constant function.

$$ \because $$ $$f(0)$$ = 1 then f(x) = 1

</details>

---

### Q171. (JEE MAIN 2021 · medium)

If the curves, $${{{x^2}} \over a} + {{{y^2}} \over b} = 1$$ and $${{{x^2}} \over c} + {{{y^2}} \over d} = 1$$ intersect each other at an angle of 90$$^\circ$$, then which of the following relations is TRUE?

A. a $$-$$ c = b + d
B. a + b = c + d
C. $$ab = {{c + d} \over {a + b}}$$
D. a $$-$$ b = c $$-$$ d

**Answer:** D

<details><summary>Solution</summary>

$${{{x^2}} \over a} + {{{y^2}} \over b} = 1$$ ..........(1)

Differentiating both sides : 

$${{2x} \over a} + {{2y} \over b}{{dy} \over {dx}} = 0 \Rightarrow {y \over b}{{dy} \over {dx}} = {{ - x} \over a}$$

$$ \Rightarrow $$ $${{dy} \over {dx}} = {{ - bx} \over {ay}}$$ ............(2)

$${{{x^2}} \over c} + {{{y^2}} \over d} = 1$$ ........(3)

Differentiating both sides : $${{dy} \over {dx}} = {{ - dx} \over {cy}}$$ ...........(4)

$${m_1}{m_2} =  - 1 \Rightarrow {{ - bx} \over {ay}} \times {{ - dx} \over {cy}} =  - 1$$

$$ \Rightarrow bd{x^2} =  - ac{y^2}$$ .............(5)

$$(1) - (3) \Rightarrow \left( {{1 \over a} - {1 \over c}} \right){x^2} + \left( {{1 \over b} - {1 \over d}} \right){y^2} = 0$$

$$ \Rightarrow {{c - a} \over {ac}}{x^2} + {{d - b} \over {bd}} \times \left( {{{ - bd} \over {ac}}} \right){x^2} = 0$$ (using 5)

$$ \Rightarrow (c - a) - (d - b) = 0$$

$$ \Rightarrow c - a = d - b$$

$$ \Rightarrow c - d = a - b$$

</details>

---

### Q172. (JEE MAIN 2021 · medium)

If Rolle's theorem holds for the function $$f(x) = {x^3} - a{x^2} + bx - 4$$, $$x \in [1,2]$$ with $$f'\left( {{4 \over 3}} \right) = 0$$, then ordered pair (a, b) is equal to :

A. ($$-$$5, $$-$$8)
B. (5, $$-$$8)
C. ($$-$$5, 8)
D. (5, 8)

**Answer:** D

<details><summary>Solution</summary>

$$f(1) = f(2)$$

$$ \Rightarrow 1 - a + b - 4 = 8 - 4a + 2b - 4$$

$$3a - b = 7$$ ..... (1)

$$f'(x) = 3{x^2} - 2ax + b$$

$$ \Rightarrow f'\left( {{4 \over 3}} \right) = 0 \Rightarrow 3 \times {{16} \over 9} - {8 \over 3}a + b = 0$$

$$ \Rightarrow  - 8a + 3b =  - 16$$ ..... (2)

$$ \therefore $$ $$a = 5,b = 8$$

</details>

---

### Q173. (JEE MAIN 2021 · easy)

For which of the following curves, the line $$x + \sqrt 3 y = 2\sqrt 3 $$ is the tangent at the point $$\left( {{{3\sqrt 3 } \over 2},{1 \over 2}} \right)$$?

A. $$2{x^2} - 18{y^2} = 9$$
B. $${y^2} = {1 \over {6\sqrt 3 }}x$$
C. $${x^2} + 9{y^2} = 9$$
D. $${x^2} + {y^2} = 7$$

**Answer:** C

<details><summary>Solution</summary>

Tangent to $${x^2} + 9{y^2} = 9$$ at 

point $$\left( {{{3\sqrt 3 } \over 2},{1 \over 2}} \right)$$ is $$x\left( {{{3\sqrt 3 } \over 2}} \right) + 9y\left( {{1 \over 2}} \right) = 9$$

$$3\sqrt 3 x + 9y = 18 \Rightarrow x + \sqrt 3 y = 2\sqrt 3 $$

$$ \Rightarrow $$ option (1) is true.

</details>

---

### Q174. (JEE MAIN 2021 · medium)

Let $$f:R \to R$$ be defined as

$$f(x) = \left\{ {\matrix{
   { - 55x,} & {if\,x <  - 5}  \cr 
   {2{x^3} - 3{x^2} - 120x,} & {if\, - 5 \le x \le 4}  \cr 
   {2{x^3} - 3{x^2} - 36x - 336,} & {if\,x > 4,}  \cr 

 } } \right.$$

Let A = {x $$ \in $$ R : f is increasing}. Then A is equal to :

A. $$( - 5,\infty )$$
B. $$( - \infty , - 5) \cup (4,\infty )$$
C. $$( - 5, - 4) \cup (4,\infty )$$
D. $$( - \infty , - 5) \cup ( - 4,\infty )$$

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \left\{ {\matrix{
   { - 55x,} & {if\,x <  - 5}  \cr 
   {2{x^3} - 3{x^2} - 120x,} & {if\, - 5 \le x \le 4}  \cr 
   {2{x^3} - 3{x^2} - 36x - 336,} & {if\,x > 4,}  \cr 

 } } \right.$$

Now, $$f'(x) = \left\{ {\matrix{
   { - 55} & ; & {x <  - 5}  \cr 
   {6({x^2} - x - 20)} & ; & { - 5 < x < 4}  \cr 
   {6({x^2} - x - 6)} & ; & {x > 4}  \cr 

 } } \right.$$

$$f'(x) = \left\{ {\matrix{
   { - 55} & ; & {x <  - 5}  \cr 
   {6(x - 5)(x + 4)} & ; & { - 5 < x < 4}  \cr 
   {6(x - 3)(x + 2)} & ; & {x > 4}  \cr 

 } } \right.$$

Hence, f(x) is monotonically increasing in interval $$( - 5, - 4) \cup (4,\infty )$$

</details>

---

### Q175. (JEE MAIN 2021 · medium)

If the curve y = ax^{2} + bx + c, x$$ \in $$R, passes through the point (1, 2) and the tangent line to this curve at origin is y = x, then the possible values of a, b, c are :

A. a = $$-$$ 1, b = 1, c = 1
B. a = 1, b = 1, c = 0
C. a = $${1 \over 2}$$, b = $${1 \over 2}$$, c = 1
D. a = 1, b = 0, c = 1

**Answer:** B

<details><summary>Solution</summary>

Given curve y = ax^{2} + bx + c, x$$ \in $$R

This curve passes through the point (1, 2)

$$ \therefore $$ $$2 = a + b + c$$ ..... (i)

Given, slope of tangent at origin is 1

$$ \therefore $$ $${{dy} \over {dx}} = 2ax + b \Rightarrow {\left. {{{dy} \over {dx}}} \right|_{(0,0)}} = 1$$

$$ \Rightarrow b = 1 \Rightarrow a + c = 1$$

(0, 0) lie on curve

$$ \therefore $$ c = 0, a = 1

</details>

---

### Q176. (JEE MAIN 2021 · medium)

The function 

f(x) = $${{4{x^3} - 3{x^2}} \over 6} - 2\sin x + \left( {2x - 1} \right)\cos x$$ :

A. increases in $$\left( { - \infty ,{1 \over 2}} \right]$$
B. decreases in $$\left( { - \infty ,{1 \over 2}} \right]$$
C. increases in $$\left[ {{1 \over 2},\infty } \right)$$
D. decreases in $$\left[ {{1 \over 2},\infty } \right)$$

**Answer:** C

<details><summary>Solution</summary>

Given, $$f(x) = {{4{x^3} - 3{x^2}} \over 6} - 2\sin x + (2x - 1)\cos x$$

$$f'(x) = {{12{x^2} - 6x} \over 6} - 2\cos x + (2x - 1)( - \sin x) + \cos x(2)$$

$$ = (2{x^2} - x) - 2\cos x - 2x\sin x + \sin x + 2\cos x$$

$$ = 2{x^2} - x - 2x\sin x + \sin x$$

$$ = 2x(x - \sin x) - 1(x - \sin x)$$

$$f'(x) = (2x - 1)(x - \sin x)$$

for $$x > 0,x - \sin x > 0$$

$$x < 0,x - \sin x < 0$$

for $$x \in ( - \infty ,0] \cup \left[ {{1 \over 2},\infty } \right),f'(x) \ge 0$$

for $$x \in \left[ {0,{1 \over 2}} \right],f'(x) \le 0$$

Hence, f(x) increases in $$\left[ {{1 \over 2},\infty } \right)$$.

</details>

---

### Q177. (JEE MAIN 2021 · medium)

If the tangent to the curve y = x^{3} at the point P(t, t^{3}) meets the curve again at Q, then the
ordinate of the point which divides PQ internally in the ratio 1 : 2 is :

A. 0
B. 2t^{3}
C. -2t^{3}
D. -t^{3}

**Answer:** C

<details><summary>Solution</summary>

Given $$P(t,{t^3})$$

Let $$Q = ({t_1},t_1^3)$$

Slope of tangent at point p,

$${{dy} \over {dx}} = 3{x^2}$$

$$ \Rightarrow {\left. {{{dy} \over {dx}}} \right|_{(t,{t^3})}} = 3{t^2}$$

This slope is same as slope of line PQ.

Slope of $$PQ = {{t_1^3 - {t_3}} \over {{t_1} - t}}$$

$$ \therefore $$ $$3{t^2} = {{t_1^3 - {t_3}} \over {{t_1} - t}}$$

$$ \Rightarrow 3{t^2} = {{({t_1} - t)(t_1^2 + t{t_1} + {t^2})} \over {({t_1} - t)}}$$

$$ \Rightarrow 3{t^2} = t_1^2 + t{t_1} + {t^2}$$

$$ \Rightarrow {t_1} =  - 2t$$

$$ \therefore $$ $$Q = \left( { - 2t, - 8{t^3}} \right)$$

 ![](https://imagex.cdn.examgoal.net/1klz5c6if/a2d4c7d8-4f2c-4cbb-bced-787463c3933e/ae63b070-7f42-11eb-94a8-5d66f740767e/file-1klz5c6ig-1940w.jpeg) 

$$ \therefore $$ $$h = {{2t - 2t} \over 3} = 0$$

$$k = {{2{t^3} - 8{t^3}} \over 3} =  - 2{t^3}$$

$$ \therefore $$ Point $$M = (0, - 2{t^3})$$

</details>

---

### Q178. (JEE MAIN 2021 · medium)

Let f(x) be a cubic polynomial with f(1) = $$-$$10, f($$-$$1) = 6, and has a local minima at x = 1, and f'(x) has a local minima at x = $$-$$1. Then f(3) is equal to ____________.


**Answer:** 22

<details><summary>Solution</summary>

Let f(x) = ax^{3} + bx^{2} + cx + d

f'(x) = 3ax^{2} + 2bx + c $$\Rightarrow$$ f''(x) = 6ax + 2b

f'(x) has local minima at x = $$-$$1, so

$$\because$$ f''($$-$$1) = 0 $$\Rightarrow$$ $$-$$6a + 2b = 0 $$\Rightarrow$$ b = 3a ..... (i)

f(x) has local minima at x = 1

f'(1) = 0

$$\Rightarrow$$ 3a + 6a + c = 0

$$\Rightarrow$$ c = $$-$$9a ..... (ii)

f(1) = $$-$$10

$$\Rightarrow$$ $$-$$5a + d = $$-$$10 ..... (iii)

f($$-$$1) = 6

$$\Rightarrow$$ 11a + d = 6 ..... (iv)

Solving Eqs. (iii) and (iv)

a = 1, d = $$-$$5

From Eqs. (i) and (ii),

b = 3, c = $$-$$9

$$\therefore$$ f(x) = x^{3} + 3x^{2} $$-$$ 9x $$-$$ 5

So, f(3) = 27 + 27 $$-$$ 27 $$-$$ 5 = 22

</details>

---

### Q179. (JEE MAIN 2021 · medium)

If 'R' is the least value of 'a' such that the function f(x) = x^{2} + ax + 1 is increasing on [1, 2] and 'S' is the greatest value of 'a' such that the function f(x) = x^{2} + ax + 1 is decreasing on [1, 2], then 
the value of |R $$-$$ S| is ___________.


**Answer:** 2

<details><summary>Solution</summary>

f(x) = x^{2} + ax + 1

f'(x) = 2x + a

when f(x) is increasing on [1, 2]

2x + a $$\ge$$ 0 $$\forall$$ x$$\in$$[1, 2]

a $$\ge$$ $$-$$2x $$\forall$$ x$$\in$$[1, 2]

R = $$-$$4

when f(x) is decreasing on [1, 2]

2x + a $$\le$$ 0 $$\forall$$ x$$\in$$[1, 2]

a $$\le$$ $$-$$2 $$\forall$$ x$$\in$$[1, 2]

S = $$-$$2

|R $$-$$ S| = | $$-$$4 + 2 | = 2

</details>

---

### Q180. (JEE MAIN 2021 · medium)

The number of distinct real roots of the equation 3x^{4} + 4x^{3} $$-$$ 12x^{2} + 4 = 0 is _____________.


**Answer:** 4

<details><summary>Solution</summary>

3x^{4} + 4x^{3} $$-$$ 12x^{2} + 4 = 0

So, let f(x) = 3x^{4} + 4x^{3} $$-$$ 12x^{2} + 4

$$\therefore$$ f'(x) = 12x(x^{2} + x $$-$$ 2)

= 12x (x + 2) (x $$-$$ 1)

$$ \therefore $$ f'(x) = 12x^{3} + 12x^{2} – 24x = 12x(x + 2) (x – 1)

Points of extrema are at x = 0, –2, 1

f(0) = 4 

f(–2) = –28

f(1) = –1

So, 4 Real Roots

![](https://imagex.cdn.examgoal.net/1ktquhv7s/59316dd6-223c-4470-92e4-17492a10fc8a/bdef1c80-1913-11ec-9e1c-4f8f7e7dad5b/file-1ktquhv7t.png)

</details>

---

### Q181. (JEE MAIN 2021 · medium)

A wire of length 36 m is cut into two pieces, one of the pieces is bent to form a square and the other is bent to form a circle. If the sum of the areas of the two figures is minimum, and the circumference of the circle is k (meter), then $$\left( {{4 \over \pi } + 1} \right)k$$ is equal to _____________.


**Answer:** 36

<details><summary>Solution</summary>

Let x + y = 36

x is perimeter of square and y is perimeter of circle side of square = x/4

radius of circle = $${y \over {2\pi }}$$

Sum Areas = $${\left( {{x \over 4}} \right)^2} + \pi {\left( {{y \over {2\pi }}} \right)^2}$$

$$ = {{{x^2}} \over {16}} + {{{{(36 - x)}^2}} \over {4\pi }}$$

For min Area :

$$x = {{144} \over {\pi  + 4}}$$

$$\Rightarrow$$ Radius = y = 36 $$-$$ $${{144} \over {\pi  + 4}}$$

$$\Rightarrow$$ k = $${{36\pi } \over {\pi  + 4}}$$

$$\left( {{4 \over \pi } + 1} \right)k$$ = 36

</details>

---

### Q182. (JEE MAIN 2021 · medium)

Let f : [$$-$$1, 1] $$ \to $$ R be defined as f(x) = ax^{2} + bx + c for all x$$\in$$[$$-$$1, 1], where a, b, c$$\in$$R such that f($$-$$1) = 2, f'($$-$$1) = 1 for x$$\in$$($$-$$1, 1) the maximum value of f ''(x) is $${{1 \over 2}}$$. If f(x) $$ \le $$ $$\alpha$$, x$$\in$$[$$-$$1, 1], then the least value of $$\alpha$$ is equal to _________.


**Answer:** 5

<details><summary>Solution</summary>

$$f(x) = a{x^2} + bx + c$$

$$f'(x) = 2ax + b,$$

$$f''(x) = 2a$$

Given, $$f''( - 1) = {1 \over 2}$$

$$ \Rightarrow a = {1 \over 4}$$

$$f'( - 1) = 1 \Rightarrow b - 2a = 1$$

$$ \Rightarrow b = {3 \over 2}$$

$$f( - 1) = a - b + c = 2$$

$$ \Rightarrow c = {{13} \over 4}$$

Now, $$f(x) = {1 \over 4}({x^2} + 6x + 13),x \in [ - 1,1]$$

$$f'(x) = {1 \over 4}(2x + 6) = 0$$

$$ \Rightarrow x =  - 3 \notin [ - 1,1]$$

$$f(1) = 5,f( - 1) = 2$$

$$f(x) \le 5$$

So, $$\alpha$$_{minimum} = 5

</details>

---

### Q183. (JEE MAIN 2021 · medium)

Let the normals at all the points on a given curve pass through a fixed point (a, b). If the curve passes through (3, $$-$$3) and (4, $$-$$2$$\sqrt 2 $$), and given that a $$-$$ 2$$\sqrt 2 $$ b = 3, 
then (a^{2} + b^{2} + ab) is equal to __________.


**Answer:** 9

<details><summary>Solution</summary>

Let the equation of normal is Y $$-$$ y = $$-$$$${1 \over m}(X - x)$$, where, m = $${{dy} \over {dx}}$$

As it passes through (a, b)

$$b - y =  - {1 \over m}(a - x) =  - {{dx} \over {dy}}(a - x)$$

$$ \Rightarrow (b - y)dy = (x - a)dx$$

by $$ - {{{y^2}} \over 2} = {{{x^2}} \over 2} - ax + c$$ ..... (i)

It passes through (3, $$-$$3) & (4, $$-$$2$$\sqrt 2 $$)

$$ \therefore $$ $$ - 3b - {9 \over 2} = {9 \over 2} - 3a + c$$

$$ \Rightarrow  - 6b - 9 = 9 - 6a + 2c$$

$$ \Rightarrow 6a - 6b - 2c = 18$$

$$ \Rightarrow 3a - 3b - c = 9$$ .... (ii)

Also, 

$$ - 2\sqrt 2 b - 4 = 8 - 4a + c$$

$$4a - 2\sqrt 2 b - c = 12$$ .... (iii)

Also, $$a - 2\sqrt 2 \,b = 3$$ .... (iv) (given)

$$(ii) - (iii) \Rightarrow  - a + \left( {2\sqrt 2  - 3} \right)b =  - 3$$ ... (v)

$$(iv) + (v) \Rightarrow b = 0,a = 3$$

$$ \therefore $$ $${a^2} + {b^2} + ab = 9$$

</details>

---

### Q184. (JEE MAIN 2021 · medium)

Let a be an integer such that all the real roots of the polynomial 
2x^{5} + 5x^{4} + 10x^{3} + 10x^{2} + 10x + 10 lie in the interval (a, a + 1). Then, |a| is equal to ___________.


**Answer:** 2

<details><summary>Solution</summary>

Let, $$f(x) = 2{x^5} + 5{x^4} + 10{x^3} + 10{x^2} + 10x + 10$$

$$ \Rightarrow f'(x) = 10({x^4} + 2{x^3} + 3{x^2} + 2x + 1)$$

$$ = 10\left( {{x^2} + {1 \over {{x^2}}} + 2\left( {x + {1 \over x}} \right) + 3} \right)$$

$$ = 10\left( {{{\left( {x + {1 \over x}} \right)}^2} + 2\left( {x + {1 \over x}} \right) + 1} \right)$$

$$ = 10{\left( {\left( {x + {1 \over x}} \right) + 1} \right)^2} > 0;\forall x \in R$$

$$ \therefore $$ f(x) is strictly increasing function. Since, it is an odd degree polynomial it will have exactly one real root.

Now, by observation.

$$f( - 1) = 3 > 0$$

$$f( - 2) =  - 64 + 80 - 80 + 40 - 20 + 10$$

$$ =  - 34 < 0$$

$$ \Rightarrow f(x)$$ has at least one root in $$( - 2, - 1) \equiv (a,a + 1)$$

$$ \Rightarrow a =  - 2$$

$$ \Rightarrow $$ |a| = - 2

</details>

---

### Q185. (JEE MAIN 2021 · medium)

If the curves x = y^{4} and xy = k cut at right angles, then (4k)^{6} is equal to __________.


**Answer:** 4

<details><summary>Solution</summary>

$$x = {y^4}$$ and $$xy = k$$

for intersection $${y^5} = k$$ ..... (1)

Also $$x = {y^4}$$ 

$$ \Rightarrow 1 = 4{y^3}{{dy} \over {dx}} \Rightarrow {{dy} \over {dx}} = {1 \over {4{y^3}}}$$

for $$xy =  k \Rightarrow x = {k \over y}$$

$$ \Rightarrow 1 =  - {k \over {{y^2}}}.{{dy} \over {dx}}$$

$$ \Rightarrow {{dy} \over {dx}} = {{ - {y^2}} \over k}$$

$$ \because $$ Curve cut orthogonally

$$ \Rightarrow {1 \over {4{y^3}}} \times \left( {{{ - {y^2}} \over k}} \right) =  - 1$$

$$ \Rightarrow y = {1 \over {4k}}$$

$$ \therefore $$ from (1), $${y^5} = k$$

$$ \Rightarrow {1 \over {{{(4k)}^5}}} = k$$

$$ \Rightarrow 4 = {(4k)^6}$$

</details>

---

### Q186. (JEE MAIN 2021 · medium)

Let f(x) be a polynomial of degree 6 in x, in which the coefficient of x^{6} is unity and it has extrema at x = $$-$$1 and x = 1. If $$\mathop {\lim }\limits_{x \to 0} {{f(x)} \over {{x^3}}} = 1$$, then $$5.f(2)$$ is equal to _________.


**Answer:** 144

<details><summary>Solution</summary>

$$f(x) = {x^6} + a{x^5} + b{x^4} + {x^3}$$

$$\therefore$$ $$f'(x) = 6{x^5} + 5a{x^4} + 4b{x^3} + 3{x^2}$$

Roots 1 & $$-$$1

$$ \therefore $$ $$6 + 5z + 4b + 3 = 0$$ & $$ - 6 + 5a - 4b + 3 = 0$$ solving

$$a =  - {3 \over 5}$$

$$b =  - {3 \over 2}$$

$$ \therefore $$ $$f(x) = {x^6} - {3 \over 5}{x^5} - {3 \over 2}{x^4} + {x^3}$$

$$ \therefore $$ $$5.f(2) = 5\left[ {64 - {{96} \over 5} - 24 + 8} \right] = 144$$

</details>

---

### Q187. (JEE MAIN 2021 · medium)

The minimum value of $$\alpha $$ for which the 
equation $${4 \over {\sin x}} + {1 \over {1 - \sin x}} = \alpha $$
 has at least one
solution in $$\left( {0,{\pi  \over 2}} \right)$$ is .......


**Answer:** 9

<details><summary>Solution</summary>

$$f(x) = {4 \over {\sin x}} + {1 \over {1 - \sin x}}$$

Let sinx = t $$ \because $$ $$x \in \left( {0,{\pi  \over 2}} \right) \Rightarrow 0 < t < 1$$

$$f(t) = {4 \over t} + {1 \over {1 - t}}$$

$$f'(t) = {{ - 4} \over {{t^2}}} + {1 \over {{{(1 - t)}^2}}}$$

$$ = {{{t^2} - 4{{(1 - t)}^2}} \over {{t^2}{{(1 - t)}^2}}}$$

$$ = {{(t - 2(1 - t))(t + 2(1 - t))} \over {{t^2}{{(1 - t)}^2}}}$$

$$ = {{(3t - 2)(2 - t)} \over {{t^2}{{(1 - t)}^2}}}$$

$${f_{\min }}$$ at $$t = {2 \over 3}$$

$${\alpha _{\min }} = f\left( {{2 \over 3}} \right) = {4 \over {{2 \over 3}}} + {1 \over {1 - {2 \over 3}}}$$

$$ = 6 + 3$$

$$ = 9$$

</details>

---

### Q188. (JEE MAIN 2020 · medium)

The derivative of 

$${\tan ^{ - 1}}\left( {{{\sqrt {1 + {x^2}}  - 1} \over x}} \right)$$ with
 respect to $${\tan ^{ - 1}}\left( {{{2x\sqrt {1 - {x^2}} } \over {1 - 2{x^2}}}} \right)$$ at x = $${1 \over 2}$$ is :

A. $${{2\sqrt 3 } \over 3}$$
B. $${{2\sqrt 3 } \over 5}$$
C. $${{\sqrt 3 } \over {10}}$$
D. $${{\sqrt 3 } \over {12}}$$

**Answer:** C

<details><summary>Solution</summary>

Let f = $${\tan ^{ - 1}}\left( {{{\sqrt {1 + {x^2}}  - 1} \over x}} \right)$$

Put x = tan $$\theta $$ $$ \Rightarrow $$ $$\theta $$ = tan^{–1} x

f = $${\tan ^{ - 1}}\left( {{{\sec \theta  - 1} \over {\tan \theta }}} \right)$$

$$ \Rightarrow $$ f = $${\tan ^{ - 1}}\left( {{{1 - \cos \theta } \over {\sin \theta }}} \right)$$ = $${\theta  \over 2}$$

$$ \Rightarrow $$ f = $${{{{\tan }^{ - 1}}x} \over 2}$$

$$ \therefore $$ $${{df} \over {dx}}$$ = $${1 \over {2\left( {1 + {x^2}} \right)}}$$ ....(1)

Let g = $${\tan ^{ - 1}}\left( {{{2x\sqrt {1 - {x^2}} } \over {1 - 2{x^2}}}} \right)$$

Put x = sin $$\theta $$ $$ \Rightarrow $$ $$\theta $$ = sin^{–1}
 x

$$ \Rightarrow $$ g = $${\tan ^{ - 1}}\left( {{{2\sin \theta \cos \theta } \over {1 - 2{{\sin }^2}\theta }}} \right)$$

$$ \Rightarrow $$ g = tan^{–1}
 (tan 2$$\theta $$) = 2$$\theta $$

$$ \Rightarrow $$ g = 2sin^{-1} x

$$ \Rightarrow $$ $${{dg} \over {dx}}$$ = $${2 \over {\sqrt {1 - {x^2}} }}$$ ...(2)

Using (i) and (ii),

$$ \therefore $$ $${{df} \over {dg}}$$ = $${1 \over {2\left( {1 + {x^2}} \right)}}{{\sqrt {1 - {x^2}} } \over 2}$$

At x = $${1 \over 2}$$, $${\left( {{{df} \over {dg}}} \right)_{x = {1 \over 2}}}$$ = $${{\sqrt 3 } \over {10}}$$

</details>

---

### Q189. (JEE MAIN 2020 · medium)

If $$\left( {a + \sqrt 2 b\cos x} \right)\left( {a - \sqrt 2 b\cos y} \right) = {a^2} - {b^2}$$

 where a > b > 0, then $${{dx} \over {dy}}\,\,at\left( {{\pi  \over 4},{\pi  \over 4}} \right)$$ is :

A. $${{a - 2b} \over {a + 2b}}$$
B. $${{a - b} \over {a + b}}$$
C. $${{a + b} \over {a - b}}$$
D. $${{2a + b} \over {2a - b}}$$

**Answer:** C

<details><summary>Solution</summary>

$$(a + \sqrt 2 b\cos x)(a - \sqrt 2 b\cos y) = {a^2} - {b^2}$$

$$ \Rightarrow {a^2} - \sqrt 2 ab\cos y + \sqrt 2 ab\cos x - 2{b^2}\cos x\cos y = {a^2} - {b^2}$$

Differentiating both sides :

$$0 - \sqrt 2 ab\left( { - \sin y{{dy} \over {dx}}} \right) + \sqrt 2 ab( - \sin x)$$

$$ - 2{b^2}\left[ {\cos x\left( { - \sin y{{dy} \over {dx}}} \right) + \cos y( - \sin x)} \right] = 0$$

At $$\left( {{\pi  \over 4},{\pi  \over 4}} \right)$$ :

$$ab{{dy} \over {dx}} - ab - 2{b^2}\left( { - {1 \over 2}{{dy} \over {dx}} - {1 \over 2}} \right) = 0$$

$$ \Rightarrow {{dx} \over {dy}} = {{ab + {b^2}} \over {ab - {b^2}}} = {{a + b} \over {a - b}}$$; a, b > 0

</details>

---

### Q190. (JEE MAIN 2020 · medium)

If y^{2} + log_{e} (cos^{2}x) = y, 
$$x \in \left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$, then :

A. |y''(0)| = 2
B. |y'(0)| + |y''(0)| = 3
C. y''(0) = 0
D. |y'(0)| + |y"(0)| = 1

**Answer:** A

<details><summary>Solution</summary>

Given y^{2} + log_{e} (cos^{2}x) = y .....(1)

Put x  = 0, we get

y^{2} + log_{e} (1) = y

$$ \Rightarrow $$ y^{2} = y

$$ \Rightarrow $$ y = 0, 1

Differentiating (1) we get

2yy' + $${1 \over {\cos x}}\left( { - \sin x} \right)$$ = y'

$$ \Rightarrow $$ 2yy' - 2tanx = y'  ....(2)

From (2) when x = 0, y = 0 then y'(0) = 0

From (2) when x = 0, y = 1 then 

2y' = y'

$$ \Rightarrow $$ y'(0) = 0

Again differentiating (2) we get

2(y')^{2}
 + 2yy'' – 2sec^{2}x = y''

from (2) when x = 0, y = 0, y’(0) = 0 then

y”(0) = -2

Also from (2) when x = 0, y = 1, y’(0) = 0 then

y”(0) = 2

$$ \therefore $$ |y''(0)| = 2

</details>

---

### Q191. (JEE MAIN 2020 · medium)

Let ƒ and g be differentiable functions on R
such that fog is the identity function. If for some
a, b $$ \in $$ R, g'(a) = 5 and g(a) = b, then ƒ'(b) is
equal to :

A. 1
B. 5
C. $${2 \over 5}$$
D. $${1 \over 5}$$

**Answer:** D

<details><summary>Solution</summary>

Given the function composition f(g(x)) is the identity function, it means f(g(x)) = x for all x.

$$ \Rightarrow $$ ƒ'(g(x)) g'(x) = 1

put x = a

$$ \Rightarrow $$ ƒ'(b) g'(a) = 1

$$ \Rightarrow $$ ƒ'(b) = $${1 \over 5}$$

</details>

---

### Q192. (JEE MAIN 2020 · medium)

If $$x = 2\sin \theta  - \sin 2\theta $$ and $$y = 2\cos \theta  - \cos 2\theta $$,

$$\theta  \in \left[ {0,2\pi } \right]$$, then $${{{d^2}y} \over {d{x^2}}}$$ at $$\theta $$ = $$\pi $$ is :

A. $${3 \over 8}$$
B. $${3 \over 2}$$
C. $${3 \over 4}$$
D. -$${3 \over 4}$$

**Answer:** A

<details><summary>Solution</summary>

$$x = 2\sin \theta  - \sin 2\theta $$

$$ \Rightarrow $$ $${{dx} \over {d\theta }}$$ = $$2\cos \theta  - 2\cos 2\theta $$

$$y = 2\cos \theta  - \cos 2\theta $$

$$ \Rightarrow $$ $${{dy} \over {d\theta }}$$ = –2sin$$\theta $$ + 2sin2$$\theta $$

$${{dy} \over {dx}} = {{{{dy} \over {d\theta }}} \over {{{dx} \over {d\theta }}}}$$ = $${{\sin 2\theta  - \sin \theta } \over {\cos \theta  - \cos 2\theta }}$$

This expression is simplified by recognizing that $\sin 2 \theta = 2\sin \theta \cos \theta$ and $\cos 2 \theta = 2\cos^2 \theta -1$, leading to the expression:

$$ \frac{dy}{dx} = \frac{2 \sin \frac{\theta}{2} \cdot \cos \frac{3 \theta}{2}}{2 \sin \frac{\theta}{2} \cdot \sin \frac{3 \theta}{2}}=\cot \frac{3 \theta}{2}$$

This is the rate of change of y with respect to x, as a function of θ.

Next, we differentiate this function with respect to θ to find $\frac{d^2 y}{dx^2}$, yielding :

$$ \frac{d^2 y}{dx^2}=\frac{d}{d \theta}\left(\frac{d y}{d x}\right) \frac{d \theta}{d x}=-\frac{3}{2} \operatorname{cosec}^2 \frac{3 \theta}{2} \cdot \frac{d \theta}{d x}$$

Here, $\frac{d \theta}{d x}$ is the reciprocal of $\frac{dx}{d\theta}$, so the equation becomes :

$$ \frac{d^2 y}{dx^2}=\frac{-\frac{3}{2} \operatorname{cosec}^2 \frac{3 \theta}{2}}{2\left(\cos \theta-\cos2 \theta\right)}$$

Finally, we evaluate this expression at $\theta = \pi$, yielding :

$$ \frac{d^2 y}{dx^2}(\pi)=\frac{-3}{4(-1-1)}=\frac{3}{8}$$

Therefore, the correct answer is (A) $\frac{3}{8}$.

**Alternate Method :**

First, let's find the derivatives of x and y with respect to θ :

1) $$ \frac{dx}{d\theta} = 2\cos \theta - 2\cos 2\theta $$

2) $$ \frac{dy}{d\theta} = -2\sin \theta + 2\sin 2\theta $$

We know that $$ \frac{dy}{dx} = \frac{\frac{dy}{d\theta}}{\frac{dx}{d\theta}} $$

So, we substitute 1) and 2) into this equation :

We have 

$$\frac{dy}{dx} = \frac{-2\sin \theta + 2\sin 2\theta}{2\cos \theta - 2\cos 2\theta} = \frac{\sin 2\theta - \sin \theta}{\cos \theta - \cos 2\theta}$$

For simplification, let's denote the numerator as $$N = \sin 2\theta - \sin \theta$$ and the denominator as $$D = \cos \theta - \cos 2\theta$$.

We have to compute $$\frac{d}{d\theta}(\frac{dy}{dx})$$ which is $$\frac{d}{d\theta}(\frac{N}{D})$$.

We can use the quotient rule for differentiation, which states that if we have a function of the form $$\frac{u}{v}$$, then its derivative is given by $$\frac{vu' - uv'}{v^2}$$. 

So here, $$N' = 2\cos 2\theta - \cos \theta$$ and $$D' = -\sin \theta + 2\sin 2\theta$$.

Applying the quotient rule :

$$\frac{d}{d\theta}(\frac{dy}{dx}) = \frac{D N' - N D'}{D^2}$$ 

Substituting the expressions for $$N'$$, $$D'$$, $$N$$, and $$D$$ we get :

$$\frac{d}{d\theta}(\frac{dy}{dx}) = \frac{(\cos \theta - \cos 2\theta)(2\cos 2\theta - \cos \theta) - (\sin 2\theta - \sin \theta)(-\sin \theta + 2\sin 2\theta)}{(\cos \theta - \cos 2\theta)^2}$$

Now $$
\frac{d^2 y}{d x^2}=\frac{d}{d x}\left(\frac{d y}{d x}\right)=\frac{d}{d \theta}\left(\frac{d y}{d x}\right) \times \frac{d \theta}{d x}
$$

=  $$\frac{(\cos \theta - \cos 2\theta)(2\cos 2\theta - \cos \theta) - (\sin 2\theta - \sin \theta)(-\sin \theta + 2\sin 2\theta)}{(\cos \theta - \cos 2\theta)^2}$$$$
\times \frac{1}{(2 \cos \theta-2 \cos 2 \theta)}
$$

$$
\begin{aligned}
\left.\therefore \frac{d^2 y}{d x^2}\right|_{\theta=\pi} & =\frac{(-1-1)(2+1)-(0-0)(-0+0)}{2(-1-1)^3} \\\\
& =\frac{-2 \times 3}{-2 \times 8}=\frac{3}{8}
\end{aligned}
$$

</details>

---

### Q193. (JEE MAIN 2020 · hard)

Let ƒ(x) = (sin(tan^{–1}x) + sin(cot^{–1}x))^{2} – 1, |x| > 1.

If $${{dy} \over {dx}} = {1 \over 2}{d \over {dx}}\left( {{{\sin }^{ - 1}}\left( {f\left( x \right)} \right)} \right)$$ and $$y\left( {\sqrt 3 } \right) = {\pi  \over 6}$$, 
then y($${ - \sqrt 3 }$$) is equal to :

A. $${{5\pi } \over 6}$$
B. $$ - {\pi  \over 6}$$
C. $${\pi  \over 3}$$
D. $${{2\pi } \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

Given ƒ(x) = (sin(tan^{–1}x) + sin(cot^{–1}x))^{2} – 1

 = (sin(tan^{–1}x) + sin($${\pi  \over 2}$$ - tan^{–1}x))^{2} – 1

 = (sin(tan^{–1}x) + cos(tan^{–1}x))^{2} – 1

= sin^{2}(tan^{–1}x) + cos^{2}(tan^{–1}x) + 2sin(tan^{–1}x)cos(tan^{–1}x) + 1

= 1 + sin(2tan^{–1}x) - 1

= sin(2tan^{–1}x)

Also given $${{dy} \over {dx}} = {1 \over 2}{d \over {dx}}\left( {{{\sin }^{ - 1}}\left( {f\left( x \right)} \right)} \right)$$

 Integrating both sides we get

y = $${1 \over 2}$$ sin^{-1} (f(x)) + C

= $${1 \over 2}$$ sin^{-1} (sin(2tan^{–1}x)) + C

Given $$y\left( {\sqrt 3 } \right) = {\pi  \over 6}$$ mean x = $$\sqrt 3 $$ and y = $${\pi  \over 6}$$

$$ \therefore $$ $${\pi  \over 6}$$ = $${1 \over 2}$$ sin^{-1} (sin(2tan^{–1}$$\sqrt 3 $$)) + C

$$ \Rightarrow $$ $${\pi  \over 6}$$ = $${1 \over 2}$$ sin^{-1} (sin(2$$ \times $$$${\pi  \over 3}$$)) + C

$$ \Rightarrow $$ $${\pi  \over 6}$$ = $${1 \over 2}$$ sin^{-1} ($${{\sqrt 3 } \over 2}$$) + C

$$ \Rightarrow $$ $${\pi  \over 6}$$ = $${1 \over 2}$$ $$ \times $$ $${\pi  \over 3}$$ + C

$$ \Rightarrow $$ C = 0

Now y($${ - \sqrt 3 }$$) means when x = $${ - \sqrt 3 }$$ then find y.

y = $${1 \over 2}$$ sin^{-1} (sin(2tan^{–1}x))

= $${1 \over 2}$$ sin^{-1} (sin(2tan^{–1}($${ - \sqrt 3 }$$)))

= $${1 \over 2}$$ sin^{-1} (sin(-2tan^{–1}($${  \sqrt 3 }$$)))

= $${1 \over 2}$$ sin^{-1} (sin(-2$$ \times $$$${\pi  \over 3}$$))

= $${1 \over 2}$$ sin^{-1} (-sin(2$$ \times $$$${\pi  \over 3}$$))

= $${1 \over 2}$$ sin^{-1} (-$${{\sqrt 3 } \over 2}$$)

= $${1 \over 2}$$ $$ \times $$ -sin^{-1} ($${{\sqrt 3 } \over 2}$$)

= $${1 \over 2}$$ $$ \times $$ -$${\pi  \over 3}$$

= -$${\pi  \over 6}$$

</details>

---

### Q194. (JEE MAIN 2020 · medium)

Let y = y(x) be a function of x satisfying 

$$y\sqrt {1 - {x^2}}  = k - x\sqrt {1 - {y^2}} $$ where k is a constant and

$$y\left( {{1 \over 2}} \right) =  - {1 \over 4}$$. Then $${{dy} \over {dx}}$$ at x = $${1 \over 2}$$, is equal to :

A. $${2 \over {\sqrt 5 }}$$
B. $$ - {{\sqrt 5 } \over 2}$$
C. $${{\sqrt 5 } \over 2}$$
D. $$ - {{\sqrt 5 } \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

$$y\sqrt {1 - {x^2}}  = k - x\sqrt {1 - {y^2}} $$ ....(1)

On differentiating both side of eq. (1) w.r.t. x we
get,

$${{dy} \over {dx}}\sqrt {1 - {x^2}}  - y{{2x} \over {2\sqrt {1 - {x^2}} }}$$

= 0 - $$\sqrt {1 - {y^2}}  + {{xy} \over {\sqrt {1 - {y^2}} }}{{dy} \over {dx}}$$

Put x = $${1 \over 2}$$ and y = $$ - {1 \over 4}$$, we get

$${{dy} \over {dx}}{{\sqrt 3 } \over 2} - \left( { - {1 \over 4}} \right){{{1 \over 2}} \over {{{\sqrt 3 } \over 2}}}$$

= $$ - {{\sqrt {15} } \over 4} + {{ - {1 \over 8}} \over {{{\sqrt {15} } \over 4}}}.{{dy} \over {dx}}$$

$$ \therefore $$ $${{dy} \over {dx}} =  - {{\sqrt 5 } \over 2}$$

</details>

---

### Q195. (JEE MAIN 2020 · medium)

If $$y\left( \alpha  \right) = \sqrt {2\left( {{{\tan \alpha  + \cot \alpha } \over {1 + {{\tan }^2}\alpha }}} \right) + {1 \over {{{\sin }^2}\alpha }}} ,\alpha  \in \left( {{{3\pi } \over 4},\pi } \right)$$

$${{dy} \over {d\alpha }}\,\,at\,\alpha  = {{5\pi } \over 6}is$$ :

A. 4
B. -4
C. $${4 \over 3}$$
D. -$${1 \over 4}$$

**Answer:** A

<details><summary>Solution</summary>

$$y\left( \alpha  \right) = \sqrt {2\left( {{{\tan \alpha  + \cot \alpha } \over {1 + {{\tan }^2}\alpha }}} \right) + {1 \over {{{\sin }^2}\alpha }}}$$

= $$\sqrt {2\left( {{{1 + {{\tan }^2}\alpha } \over {\tan \alpha \left( {1 + {{\tan }^2}\alpha } \right)}}} \right) + {1 \over {{{\sin }^2}\alpha }}} $$

= $$\sqrt {2\left( {{{\cos \alpha } \over {\sin \alpha }}} \right) + {1 \over {{{\sin }^2}\alpha }}} $$

= $$\sqrt {{{\sin 2\alpha  + 1} \over {{{\sin }^2}\alpha }}} $$

= $${{\left| {\sin \alpha  + \cos \alpha } \right|} \over {\left| {\sin \alpha } \right|}}$$

At $$\alpha $$ = $${{5\pi } \over 6}$$

$${\left| {\sin \alpha  + \cos \alpha } \right|}$$ = -(sin$$\alpha $$ + cos$$\alpha $$)

and |sin$$\alpha $$| = sin$$\alpha $$

$$ \therefore $$ y($$\alpha $$) = $${{ - \left( {\sin \alpha  + \cos \alpha } \right)} \over {\sin \alpha }}$$

= -1 - cot$$\alpha $$

$$ \therefore $$ $${{dy} \over {d\alpha }}$$ = cosec^{2}$$\alpha $$

So $${{{dy} \over {d\alpha }}}$$ at $$\alpha $$ = $${{5\pi } \over 6}$$,

= cosec^{2}$${{5\pi } \over 6}$$ = 4

</details>

---

### Q196. (JEE MAIN 2020 · medium)

Let x^{k} + y^{k} = a^{k}, (a, k > 0 ) and $${{dy} \over {dx}} + {\left( {{y \over x}} \right)^{{1 \over 3}}} = 0$$, then k is:

A. $${1 \over 3}$$
B. $${2 \over 3}$$
C. $${4 \over 3}$$
D. $${3 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

x^{k} + y^{k} = a^{k}

$$ \Rightarrow $$ kx^{k - 1} + ky^{k - 1}$${{{dy} \over {dx}}}$$ = 0

$$ \Rightarrow $$ $${{{dy} \over {dx}} + {{\left( {{x \over y}} \right)}^{k - 1}}}$$ = 0 ...(1)

Given $${{dy} \over {dx}} + {\left( {{y \over x}} \right)^{{1 \over 3}}} = 0$$ ...(2)

Comparing (1) and (2), we get

k - 1 = $$ - {1 \over 3}$$

$$ \Rightarrow $$ k = $${2 \over 3}$$

</details>

---

### Q197. (JEE MAIN 2020 · medium)

If y = $$\sum\limits_{k = 1}^6 {k{{\cos }^{ - 1}}\left\{ {{3 \over 5}\cos kx - {4 \over 5}\sin kx} \right\}} $$,

then $${{dy} \over {dx}}$$ at x = 0 is _______.


**Answer:** 91

<details><summary>Solution</summary>

Put, $$\cos \alpha  = {3 \over 5},\sin \alpha  = {4 \over 5}$$

$$ \therefore {3 \over 5}\cos kx - {4 \over 5}\sin \,kx$$

$$ = \cos \alpha .\cos kx - \sin \alpha .\sin kx$$

$$ = \cos \left( {\alpha  + kx} \right)$$

So, $$y = \sum\limits_{k = 1}^6 {k{{\cos }^{ - 1}}\left( {\cos \left( {\alpha  + kx} \right)} \right)} $$

$$ = \sum\limits_{k = 1}^6 {\left( {{k^2}x + kx} \right)} $$

$$ \Rightarrow {{dy} \over {dx}} = \sum\limits_{k = 1}^6 {{k^2}} $$

$$ = {{6 \times 7 \times 13} \over 6} = 91$$

</details>

---

### Q198. (JEE MAIN 2020 · medium)

If the tangent to the curve, y = f (x) = xlog_{e} x,

(x > 0) at a point (c, f(c)) is parallel to the
line-segment
 joining the points (1, 0) and
(e, e), then c is equal to :

A. $${{e - 1} \over e}$$
B. $${e^{\left( {{1 \over {1 - e}}} \right)}}$$
C. $${e^{\left( {{1 \over {e - 1}}} \right)}}$$
D. $${1 \over {e - 1}}$$

**Answer:** C

<details><summary>Solution</summary>

y = f (x) = xlog_{e} x

$$ \Rightarrow $$ $${{dy} \over {dx}} = $$ 1 + log_{e} x

$$ \Rightarrow $$ $${\left. {{{dy} \over {dx}}} \right|_{\left( {c,f\left( c \right)} \right)}}$$ = 1 + log_{e} e = m_{1}

This tangent parallel to the
line-segment
 joining the points (1, 0) and
(e, e).

$$ \therefore $$ Slope of line-segment joining the points (1, 0) and
(e, e) = m_{1}

$$ \Rightarrow $$ $${{e - 0} \over {e - 1}}$$ = 1 + log_{e} e

$$ \Rightarrow $$ log_{e} e = $${{e - 0} \over {e - 1}}$$ - 1 = $${1 \over {e - 1}}$$

$$ \Rightarrow $$ c = $${e^{\left( {{1 \over {e - 1}}} \right)}}$$

</details>

---

### Q199. (JEE MAIN 2020 · medium)

The set of all real values of $$\lambda $$ for which the
function

$$f(x) = \left( {1 - {{\cos }^2}x} \right)\left( {\lambda  + \sin x} \right),x \in \left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$

has exactly one maxima and exactly one
minima, is :

A. $$\left( { - {3 \over 2},{3 \over 2}} \right) - \left\{ 0 \right\}$$
B. $$\left( { - {3 \over 2},{3 \over 2}} \right)$$
C. $$\left( { - {1 \over 2},{1 \over 2}} \right) - \left\{ 0 \right\}$$
D. $$\left( { - {1 \over 2},{1 \over 2}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = \left( {1 - {{\cos }^2}x} \right)\left( {\lambda  + \sin x} \right)$$

$$ \Rightarrow $$ f(x) = sin^{2} x($$\lambda $$ + sinx)   ....(1)

$$ \therefore $$ f'(x) = 2sinx cosx ($$\lambda $$ +sinx) + sin^{2}x (cosx)

$$ \Rightarrow $$  f'(x) = sin2x($${{2\lambda  + 3\sin x} \over 2}$$)

For maixma and minima, f'(x) = 0

$$ \therefore $$ sin2x = 0 or 2$$\lambda $$ + 3sinx = 0

when sin2x = 0 $$ \Rightarrow $$ x = 0

or when 2$$\lambda $$ + 3sinx = 0

$$ \Rightarrow $$ sin x = $$ - {{2\lambda } \over 3}$$

As $$x \in \left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$

$$ \therefore $$  -1 < sinx < 1

$$ \Rightarrow $$ -1 < $$ - {{2\lambda } \over 3}$$ < 1

$$ \Rightarrow $$ $$ - {3 \over 2}$$ < $$\lambda $$ < $$  {3 \over 2}$$

$$ \therefore $$ $$\lambda $$ $$ \in $$ $$\left( { - {3 \over 2},{3 \over 2}} \right)$$ - {0}

**Note :** If $$\lambda $$ = 0 $$ \Rightarrow $$ f(x) = sin^{3}x [from (1)]

Which is monotonic. so no maxima/minima.

</details>

---

### Q200. (JEE MAIN 2020 · easy)

The position of a moving car at time t is 
given by f(t) = at^{2} + bt + c, t > 0, where a, b and c are real
numbers greater than 1. Then the average speed of the car over the time interval [t_{1}
, t_{2}
] is
attained at the point :

A. $${{\left( {{t_1} + {t_2}} \right)} \over 2}$$
B. $${{\left( {{t_2} - {t_1}} \right)} \over 2}$$
C. 2a(t_{1}
 + t_{2}) + b
D. a(t_{2}
– t_{1}) + b

**Answer:** A

<details><summary>Solution</summary>

V_{av} = $${{f\left( {{t_2}} \right) - f\left( {{t_1}} \right)} \over {{t_2} - {t_1}}}$$ = f'(t)

$$ \Rightarrow $$ $${{a\left( {t_2^2 - t_1^2} \right) - b\left( {{t_2} - {t_1}} \right)} \over {{t_2} - {t_1}}}$$ = 2$$a$$t + b

$$ \Rightarrow $$ a(t_{2} + t_{1}) + b = 2at + b

$$ \Rightarrow $$ t = $${{{t_1} + {t_2}} \over 2}$$

</details>

---

### Q201. (JEE MAIN 2020 · medium)

Which of the following points lies on the
tangent to the curve

x^{4}e^{y} + 2$$\sqrt {y + 1} $$ = 3 at the
point (1, 0)?

A. (2, 2)
B. (–2, 4)
C. (2, 6)
D. (–2, 6)

**Answer:** D

<details><summary>Solution</summary>

x^{4}e^{y} + 2$$\sqrt {y + 1} $$ = 3

Differentiating w.r.t. x, we get

x^{4}e^{y}y' + e^{y}4x^{3} + $${{2y'} \over {2\sqrt {y + 1} }}$$ = 0

At P(1, 0)

$${y{'_P}}$$ + 4 + $${y{'_P}}$$ = 0

$$ \Rightarrow $$ $${y{'_P}}$$ = -2

Tangent at P(1, 0) is

y – 0 = – 2 (x – 1)

2x + y = 2

Only (–2, 6) lies on it.

</details>

---

### Q202. (JEE MAIN 2020 · medium)

If x = 1 is a critical point of the function

f(x) = (3x^{2}
 + ax – 2 – a)e^{x}
, then :

A. x = 1 is a local maxima and x = $$ - {2 \over 3}$$ is a
local minima of f.
B. x = 1 and x = $$ - {2 \over 3}$$ are local maxima of f.
C. x = 1 and x = $$ - {2 \over 3}$$ are local minima of f.
D. x = 1 is a local minima and x = $$ - {2 \over 3}$$ is a local
maxima of f.

**Answer:** D

<details><summary>Solution</summary>

f(x) = (3x^{2}
 + ax – 2 – a)e^{x}

$$ \therefore $$ f'(x) = e^{x}(6x + a) + (3x^{2}
 + ax – 2 – a)e^{x}

 = e^{x}(3x^{2} + x(6 + a) – 2)

f '(x) = 0 at x = 1

$$ \Rightarrow $$ 3 + (6 + a) – 2 = 0

$$ \Rightarrow $$ a = -7

$$ \therefore $$  f'(x) = e^{x}(3x^{2} – x – 2)

= e^{x}(x – 1) (3x + 2)
![](https://imagex.cdn.examgoal.net/jgy2xukh1u50rb/da66a542-3bb5-464a-989b-e280a41c7461/27ea1270-1dc0-11eb-8293-3b6cc591631c/file-jgy2xukh1u50rc-331w.png)

x = 1 is a local minima and x = $$ - {2 \over 3}$$ is a local
maxima of f.

</details>

---

### Q203. (JEE MAIN 2020 · medium)

If the point P on the curve, 4x^{2} + 5y^{2} = 20 is 
farthest from the point Q(0, -4), then PQ^{2} is equal to:

A. 36
B. 48
C. 21
D. 29

**Answer:** A

<details><summary>Solution</summary>

Given ellipse is $${{{x^2}} \over 5} + {{{y^2}} \over 4} = 1$$

Let point P is $$(\sqrt 5 \cos \theta ,\,2\sin \theta )$$

$${(PQ)^2}=5{\cos ^2}\theta  + {(2\sin \theta  + 4)^2}$$

$$ \Rightarrow $$ (PQ)^{2} = $$5{\cos ^2}\theta  + 4{\sin ^2}\theta  + 16\sin \theta  + 16$$

$$ \Rightarrow $$ (PQ)^{2} = $${\cos ^2}\theta  + 4{\cos ^2}\theta  + 4{\sin ^2}\theta  + 16\sin \theta  + 16$$

$$ \Rightarrow $$ (PQ)^{2} = $${\cos ^2}\theta  + 4 + 16\sin \theta  + 16$$

$$ \Rightarrow $$ $${(PQ)^2} = {\cos ^2}\theta  + 16\sin \theta  + 20$$

$$ \Rightarrow $$ $${(PQ)^2} =  - {\sin ^2}\theta  + 16\sin \theta  + 21$$

= $$ - \left( {{{\sin }^2}\theta  - 2.8\sin \theta  + 64} \right) + 64 + 21$$

= $$85 - {(\sin \theta  - 8)^2}$$

will be maximum when sin $$\theta $$ = 1

$$ \Rightarrow {(PQ)^2}_{\max } = 85 - 49 = 36$$

</details>

---

### Q204. (JEE MAIN 2020 · medium)

The area (in sq. units) of the largest rectangle ABCD whose vertices A and B lie on the x-axis and vertices C and D lie on the parabola, y = x^{2}–1 below the x-axis, is :

A. $${1 \over {3\sqrt 3 }}$$
B. $${2 \over {3\sqrt 3 }}$$
C. $${4 \over {3\sqrt 3 }}$$
D. $${4 \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kjdwwuia/709715be-b374-4242-92e0-ffb4464a173f/d68d2c30-4bfc-11eb-9fcd-cfed51f87abe/file-1kjdwwuib-386w.png)

Area (A) = 2t. (1$$ - $$t^{2})

(0 < t < 1)

A = 2t $$ - $$ 2t^{3}

$${{dA} \over {dt}} = 2 - 6{t^2}$$ = 0

$$ \Rightarrow $$ $$t = $$$$ \pm $$$${1 \over {\sqrt 3 }}$$

$$ \therefore $$ $$ {A_{\max }} = |{2 \over {\sqrt 3 }}\left( {1 - {1 \over 3}} \right)| = {4 \over {3\sqrt 3 }}$$

</details>

---

### Q205. (JEE MAIN 2020 · hard)

Let f be a twice differentiable function on (1, 6). If f(2) = 8, f’(2) = 5, f’(x) $$ \ge $$ 1 and f''(x) $$ \ge $$ 4, for all x $$ \in $$ (1, 6), then :

A. f(5) $$ \le $$ 10
B. f(5) + f'(5) $$ \ge $$ 28
C. f(5) + f'(5) $$ \le $$ 26
D. f'(5) + f''(5) $$ \le $$ 20

**Answer:** B

<details><summary>Solution</summary>

Given, $$f'(x) \ge 1$$

$$ \therefore $$ $$\int_2^5 {f'(x)} dx\, \ge \,\int_2^5 {dx} $$

$$ \Rightarrow f(5) - f(2) \ge 3$$

$$ \Rightarrow f(5) - 8 \ge 3$$

$$ \Rightarrow f(5) \ge 11$$ ...(1)

Also, $$f''(x) \ge 4$$

$$ \therefore $$ $$\int_2^5 {f''(x)} dx\, \ge \,\int_2^5 {4dx} $$

$$ \Rightarrow f'(5) - f'(2) \ge 4(3)$$

$$ \Rightarrow f'(5) - 5 \ge 12$$

$$ \Rightarrow f'(5) \ge 17$$ ...(2)

From (1) and (2),

$$f'(5) + f'(5) \ge 11 + 17$$

$$ \Rightarrow f'(5) + f'(5) \ge 28$$

</details>

---

### Q206. (JEE MAIN 2020 · easy)

If the surface area of a cube is increasing at a
rate of 3.6 cm^{2}/sec, retaining its shape; then
the rate of change of its volume (in cm^{3}/sec),
when the length of a side of the cube is
10 cm, is :

A. 9
B. 10
C. 18
D. 20

**Answer:** A

<details><summary>Solution</summary>

For cube of side 'a'

A = 6a^{2} and V = a^{3}

Given $${{dA} \over {dt}} = 3.6$$

$$ \Rightarrow $$$$ 12a{{da} \over {dt}}$$ = 3.6

$${{dV} \over {dt}} = 3{a^2}.{{da} \over {dt}} = 3{a^2}\left( {{{3.6} \over {12a}}} \right)$$

at a = 10

$${{dV} \over {dt}} = 9$$

</details>

---

### Q207. (JEE MAIN 2020 · medium)

The function, f(x) = (3x – 7)x^{2/3}, x $$ \in $$ R, is
increasing for all x lying in :

A. $$\left( { - \infty ,0} \right) \cup \left( {{3 \over 7},\infty } \right)$$
B. $$\left( { - \infty ,0} \right) \cup \left( {{{14} \over {15}},\infty } \right)$$
C. $$\left( { - \infty ,{{14} \over {15}}} \right)$$
D. $$\left( { - \infty ,{{14} \over {15}}} \right) \cup \left( {0,\infty } \right)$$

**Answer:** B

<details><summary>Solution</summary>

f(x) = (3x – 7)x^{2/3}

f’(x) = $$\left( {3x - 7} \right){2 \over {3{x^{1/3}}}} + {x^{{2 \over 3}}}.3$$

= $${{6x - 14 - 9x} \over {3{x^{1/3}}}}$$

= $${{15x - 14} \over {3{x^{1/3}}}}$$

As f(x) increasing so f'(x) > 0

$$ \therefore $$ $${{15x - 14} \over {3{x^{1/3}}}}$$ > 0
![](https://imagex.cdn.examgoal.net/1kj7f9iem/b6b0dfee-11b3-4e66-8707-7ded02aff17a/1e8008e0-486b-11eb-98c5-87900a88b42f/file-1kj7f9ien-425w.png)

$$ \therefore $$ x $$ \in $$ $$\left( { - \infty ,0} \right) \cup \left( {{{14} \over {15}},\infty } \right)$$

</details>

---

### Q208. (JEE MAIN 2020 · medium)

The equation of the normal to the curve

y = (1+x)^{2y} + cos
^{2}(sin^{–1}x) at x = 0 is :

A. y = 4x + 2
B. x + 4y = 8
C. y + 4x = 2
D. 2y + x = 4

**Answer:** B

<details><summary>Solution</summary>

Given equation of curve

y = (1+x)^{2y} + cos
^{2}(sin^{–1}x)

at x = 0

$$ \Rightarrow $$ y = (1 + 0)^{2y} + cos^{2}(sin^{–1}0)

$$ \Rightarrow $$ y = 1 + 1

$$ \Rightarrow $$ y = 2

So we have to find the normal at (0, 2)

Now, y = $${e^{2y\ln \left( {1 + x} \right)}} + {\cos ^2}\left( {{{\cos }^{ - 1}}\sqrt {1 - {x^2}} } \right)$$

$$ \Rightarrow $$ y = $${e^{2y\ln \left( {1 + x} \right)}} + {\left( {\sqrt {1 - {x^2}} } \right)^2}$$

$$ \Rightarrow $$ y = $${e^{2y\ln \left( {1 + x} \right)}} + \left( {1 - {x^2}} \right)$$

Now differentiate w.r.t. x

y' = $${e^{2y\ln \left( {1 + x} \right)}}\left[ {2y.\left( {{1 \over {1 + x}}} \right) + \ln \left( {1 + x} \right).2y'} \right]$$ - 2x

Put x = 0 & y = 2

$$ \Rightarrow $$ y' = $${e^{2y\ln \left( {1 + 0} \right)}}\left[ {2y.\left( {{1 \over {1 + 0}}} \right) + \ln \left( {1 + 0} \right).2y'} \right] - 2 \times 0$$

$$ \Rightarrow $$ y' = e^{0}
[4 + 0] – 0

$$ \Rightarrow $$ y' = 4 = slope of tangent to the curve

so slope of normal to the curve = - $${1 \over 4}$$

Hence equation of normal at (0, 2) is

y - 2 = - $${1 \over 4}$$(x - 0)

$$ \Rightarrow $$ 4y – 8 = –x

$$ \Rightarrow $$ x + 4y = 8

</details>

---

### Q209. (JEE MAIN 2020 · medium)

Let f : (–1,
$$\infty $$)
$$ \to $$ R be defined by f(0) = 1 and

f(x) = $${1 \over x}{\log _e}\left( {1 + x} \right)$$, x $$ \ne $$ 0. Then the function f :

A. decreases in (–1, $$\infty $$)
B. decreases in (–1, 0) and increases in (0, $$\infty $$)
C. increases in (–1, $$\infty $$)
D. increases in (–1, 0) and decreases in (0, $$\infty $$)

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = {1 \over x}{\log _e}\left( {1 + x} \right)$$

$$ \Rightarrow f'(x) = {{x{1 \over {1 + x}} - 1{{\log }_e}\left( {1 + x} \right)} \over {{x^2}}}$$

$$ \Rightarrow f'(x) = {{x - \left( {1 + x} \right){{\log }_e}\left( {1 + x} \right)} \over {{x^2}\left( {1 + x} \right)}}$$

Let $$g(x) = x - \left( {1 + x} \right){\log _e}\left( {1 + x} \right)$$

$$ \Rightarrow g'(x) = 1 - \left( {1 + x} \right){1 \over {1 + x}} - \left( 1 \right) \times {\log _e}\left( {1 + x} \right)$$

$$ = 1 - 1 - {\log _e}\left( {1 + x} \right)$$

$$ =  - {\log _e}\left( {1 + x} \right)$$

For $$x \in \left( { - 1,0} \right),g'(x) > 0$$

and for $$x \in \left( {0,\infty } \right),g'(x) < 0$$

Also, $$g(0) = 0 - \left( {1 + 0} \right){\log _e}\left( {1 + 0} \right) = 0$$

$$ \therefore g'(x) < 0\,\,\forall\,\, x \in \left( { - 1,\infty } \right)$$

$$ \Rightarrow f'(x) < 0\,\,\forall\,\, x \in \left( { - 1,\infty } \right)$$

$$ \Rightarrow $$ f(x) is a decreasing function for all $$x \in \left( { - 1,\infty } \right)$$

</details>

---

### Q210. (JEE MAIN 2020 · medium)

If p(x) be a polynomial of degree three that has
a local maximum value 8 at x = 1 and a local
minimum value 4 at x = 2; then p(0) is equal to :

A. 6
B. 12
C. -12
D. -24

**Answer:** C

<details><summary>Solution</summary>

Since p(x) has relative extreme at

x = 1 & 2

so p'(x) = 0 at x = 1 & 2

$$ \therefore $$ Let p'(x) = A(x – 1) (x – 2)

$$ \Rightarrow $$ p(x) = $$\int {A\left( {{x^2} - 3x + 2} \right)dx} $$

$$ \Rightarrow $$ p(x) = $${A\left( {{{{x^2}} \over 3} - 3{x^2} + 2x} \right)}$$ + C ...(1)

As P(1) = 8

From (1)

$$8 = A\left( {{1 \over 3} - {3 \over 2} + 2} \right) + C$$

$$ \Rightarrow $$ 8 = $${{5A} \over 6} + C$$

$$ \Rightarrow $$ 48 = 5A + 5C ...(2)

Also P(2) = 4

From (1)

$$4 = A\left( {{8 \over 3} - 6 + 4} \right) + C$$

$$ \Rightarrow $$ 4 = $${{2A} \over 3} + C$$

$$ \Rightarrow $$ 12 = 2A + 3C  ......(3)

Form (3) & (4), C = –12, A = 24

Now p(0) = C = -12

</details>

---

### Q211. (JEE MAIN 2020 · medium)

Let P(h, k) be a point on the curve

y = x^{2}
 + 7x + 2, nearest to the line, y = 3x – 3.

Then the equation of the normal to the curve at
P is :

A. x – 3y – 11 = 0
B. x – 3y + 22 = 0
C. x + 3y – 62 = 0
D. x + 3y + 26 = 0

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1khyedv31/ea8da9a9-1b4f-4a10-90a0-8607b6b422be/692d9be0-2fa8-11eb-843e-67524b173365/file-1khyedv32-320w.png)

Let L be the common normal to parabola

y = x^{2}
 + 7x + 2 and line y = 3x – 3

Slope of tangent of y = x^{2}
 + 7x + 2 at P

$${{{\left. {{{dy} \over {dx}}} \right|}_{P}}}$$ = 3

$$ \Rightarrow $$ 2x + 7 = 3

$$ \Rightarrow $$ x = -2

$$ \therefore $$ y = -8

So P(–2, –8)

Normal at P : x + 3y + C = 0

$$ \Rightarrow $$ -2 + 3(-8) + C = 0

$$ \Rightarrow $$ C = 26

$$ \therefore $$ Normal : x + 3y + 26 = 0

</details>

---

### Q212. (JEE MAIN 2020 · medium)

If the tangent to the curve y = x + sin y at a point

(a, b) is parallel to the line joining $$\left( {0,{3 \over 2}} \right)$$ and $$\left( {{1 \over 2},2} \right)$$, then :

A. b = a
B. |b - a| = 1
C. $$b = {\pi  \over 2}$$ + a
D. |a + b| = 1

**Answer:** B

<details><summary>Solution</summary>

Slope of tangent to the curve y = x + siny

at (a, b) is = $${{2 - {3 \over 2}} \over {{1 \over 2} - 0}}$$ = 1

Given curve y = x + sin y

$$ \Rightarrow $$ $${{dy} \over {dx}} = 1 + \cos y.{{dy} \over {dx}}$$

$$ \Rightarrow $$ (1 - cos y)$${{dy} \over {dx}}$$ = 1

$$ \Rightarrow $$ $${\left. {{{dy} \over {dx}}} \right|_{\left( {a,b} \right)}}$$ = $${1 \over {1 + \cos b}}$$

Now according to question, $${1 \over {1 + \cos b}} = 1$$

$$ \Rightarrow $$ cos b = 0

$$ \Rightarrow $$ sin b = $$ \pm $$ 1

Point (a, b) lies on curve y = x + sin y

$$ \therefore $$ b = a + sin b

$$ \Rightarrow $$ |b - a| = |sin b| = 1

</details>

---

### Q213. (JEE MAIN 2020 · medium)

A spherical iron ball of 10 cm radius is
coated with a layer of ice of uniform
thickness the melts at a rate of 50 cm^{3}/min.
When the thickness of ice is 5 cm, then the rate
(in cm/min.) at which of the thickness of ice
decreases, is :

A. $${1 \over {18\pi }}$$
B. $${1 \over {36\pi }}$$
C. $${1 \over {54\pi }}$$
D. $${5 \over {6\pi }}$$

**Answer:** A

<details><summary>Solution</summary>

Let the thickness = h cm

Volume of ice = v = $${{4\pi } \over 3}\left( {{{\left( {10 + h} \right)}^3} - {{10}^3}} \right)$$

$$ \Rightarrow $$ $${{dv} \over {dt}} = {{4\pi } \over 3}\left( {3{{\left( {10 + h} \right)}^2}} \right).{{dh} \over {dt}}$$

Given $${{dv} \over {dt}} = $$ 50 cm^{3}/min and h = 5 cm

$$ \therefore $$ 50 = $${{4\pi } \over 3}\left( {3{{\left( {10 + 5} \right)}^2}} \right).{{dh} \over {dt}}$$

$$ \Rightarrow $$ $${{dh} \over {dt}} = {{50} \over {4\pi  \times {{15}^2}}}$$ = $${1 \over {18\pi }}$$ cm/min

</details>

---

### Q214. (JEE MAIN 2020 · medium)

The length of the perpendicular from the origin,
on the normal to the curve,
 x^{2} + 2xy – 3y^{2} = 0
at the point (2,2) is

A. $$\sqrt 2 $$
B. $$4\sqrt 2 $$
C. 2
D. $$2\sqrt 2 $$

**Answer:** D

<details><summary>Solution</summary>

x^{2} + 2xy – 3y^{2} = 0

Differentiate the curve

 2x + 2y + 2xy' – 6yy' = 0

$$ \Rightarrow $$ $$ \Rightarrow $$ x + y + xy' – 3yy' = 0

$$ \Rightarrow $$ y'(x – 3y) = – (x + y)

$$ \Rightarrow $$ y' = $${{x + y} \over {3y - x}}$$

Slope of normal = $$ - {{dx} \over {dy}}$$ = $${{x - 3y} \over {x + y}}$$

$$ \therefore $$ $${\left( { - {{dx} \over {dy}}} \right)_{\left( {2,2} \right)}}$$ = $${{2 - 6} \over {2 + 2}}$$ = -1

 Normal at (2, 2)
 

y – 2 = – 1 (x – 2)

$$ \Rightarrow $$ y + x = 4

$$ \therefore $$ Perpendicular distance from (0,0)

= $$\left| {{{0 + 0 - 4} \over {\sqrt 2 }}} \right|$$ = $${2\sqrt 2 }$$

</details>

---

### Q215. (JEE MAIN 2020 · medium)

Let ƒ(x) = xcos^{–1}(–sin|x|), $$x \in \left[ { - {\pi  \over 2},{\pi  \over 2}} \right]$$, then
which of the following is true?

A. ƒ' is decreasing in $$\left( { - {\pi  \over 2},0} \right)$$ and increasing
in $$\left( {0,{\pi  \over 2}} \right)$$
B. ƒ '(0) = $${ - {\pi  \over 2}}$$
C. ƒ is not differentiable at x = 0
D. ƒ' is increasing in $$\left( { - {\pi  \over 2},0} \right)$$ and decreasing
in $$\left( {0,{\pi  \over 2}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

We know, cos^{-1}(-x) = $$\pi $$ - cos^{-1}x

$$ \therefore $$ ƒ(x) = x($$\pi $$ - cos^{–1}(sin|x|))

= x($$\pi $$ - $${\pi  \over 2}$$ + sin^{–1}(sin|x|))

= x($$\pi $$ - $${\pi  \over 2}$$ + sin^{–1}(sin|x|))

= x$${\pi  \over 2}$$ + x|x|

$$ \therefore $$ f(x) = $$\left\{ {\matrix{
   {x{\pi  \over 2} - {x^2},} & {x < 0}  \cr 
   {x{\pi  \over 2} + {x^2},} & {x \ge 0}  \cr 

 } } \right.$$

Now f'(x) = $$\left\{ {\matrix{
   {{\pi  \over 2} - 2x,} & {x < 0}  \cr 
   {{\pi  \over 2} + 2x,} & {x \ge 0}  \cr 

 } } \right.$$

and f''(x) = $$\left\{ {\matrix{
   { - 2,} & {x < 0}  \cr 
   {2,} & {x \ge 0}  \cr 

 } } \right.$$

$$ \therefore $$ ƒ' is decreasing in $$\left( { - {\pi  \over 2},0} \right)$$ and increasing
in $$\left( {0,{\pi  \over 2}} \right)$$

</details>

---

### Q216. (JEE MAIN 2020 · medium)

If c is a point at which Rolle's theorem holds
for the function,

f(x) = $${\log _e}\left( {{{{x^2} + \alpha } \over {7x}}} \right)$$ in the
interval [3, 4], where a $$ \in $$ R, then ƒ''(c) is equal
to

A. $${1 \over {12}}$$
B. $${{\sqrt 3 } \over 7}$$
C. $$-{1 \over {12}}$$
D. $$-{1 \over {24}}$$

**Answer:** A

<details><summary>Solution</summary>

For Rolle’s theorem to be applicable in [3, 4]

ƒ(3) = ƒ(4)

$$ \Rightarrow $$ $${\log _e}\left( {{{9 + \alpha } \over {21}}} \right) = {\log _e}\left( {{{16 + \alpha } \over {28}}} \right)$$ 

$$ \Rightarrow $$ $$\left( {{{9 + \alpha } \over {21}}} \right) = \left( {{{16 + \alpha } \over {28}}} \right)$$

$$ \Rightarrow $$ 36 + 4$$\alpha $$ = 48 + 3$$\alpha $$

$$ \Rightarrow $$ $$\alpha $$ = 12

According to Rolle’s theorem, f'(c) = 0

where c $$ \in $$ (3, 4)

f'(x) = $${{7x} \over {{x^2} + 12}}$$ $$ \times $$ $$\left( {{{2x\left( {7x} \right) - \left( {{x^2} + 12} \right)7} \over {{7^2}{x^2}}}} \right)$$

$$ \Rightarrow $$ f'(x) = $${{{x^2} - 12} \over {\left( {{x^2} + 12} \right)x}}$$

$$ \therefore $$ f'(c) = $${{{c^2} - 12} \over {\left( {{c^2} + 12} \right)c}}$$

From Rolle's theorem

$${{{c^2} - 12} \over {\left( {{c^2} + 12} \right)c}}$$ = 0

$$ \Rightarrow $$ c^{2} = 12

Now f''(c) = $${{2c\left( {{c^3} + 12c} \right) - \left( {{c^2} - 12} \right)\left( {3{c^2} + 12} \right)} \over {{{\left( {{c^2} + 12} \right)}^2}{c^2}}}$$

= $${{2\left( {12} \right)\left( {24} \right) - 0} \over {{{\left( {24} \right)}^2} \times 12}}$$

= $${1 \over {12}}$$

</details>

---

### Q217. (JEE MAIN 2020 · medium)

Let ƒ(x) be a polynomial of degree 5 such that x = ±1 are its critical points.

If $$\mathop {\lim }\limits_{x \to 0} \left( {2 + {{f\left( x \right)} \over {{x^3}}}} \right) = 4$$, then which one of the following is not true?

A. ƒ(1) - 4ƒ(-1) = 4.
B. x = 1 is a point of minima and x = -1 is a point of maxima of ƒ.
C. x = 1 is a point of maxima and x = -1 is a point of minimum of ƒ.
D. ƒ is an odd function.

**Answer:** B

<details><summary>Solution</summary>

let f(x) = ax^{5} + bx^{4} + cx^{3} + dx^{2} + ex + f

Given $$\mathop {\lim }\limits_{x \to 0} \left( {2 + {{f\left( x \right)} \over {{x^3}}}} \right) = 4$$

$$ \Rightarrow $$ $$\mathop {\lim }\limits_{x \to 0} \left( {2 + {{a{x^5} + b{x^4} + c{x^3} + d{x^2} + ex + f} \over {{x^3}}}} \right)$$ = 4

As this limit exists so d = e = f = 0

$$ \therefore $$ f(x) = ax^{5} + bx^{4} + cx^{3}

$$\mathop {\lim }\limits_{x \to 0} \left( {2 + {{a{x^5} + b{x^4} + c{x^3}} \over {{x^3}}}} \right)$$ = 4

$$ \Rightarrow $$ 2 + c = 4

$$ \Rightarrow $$ c = 2

$$ \therefore $$ f(x) = ax^{5} + bx^{4} + 2x^{3}

$$ \Rightarrow $$ f'(x) = 5ax^{4} + 4bx^{3} + 6x^{2}

As x = ±1 are its critical points so f'(x) = 0 at x = ±1.

f'(1) = 5a + 4b + 6 = 0 ....(1)

and f'(-1) = 5a - 4b + 6 = 0 .....(2)

Solving (1) and (2),

a = $$ - {6 \over 5}$$ and b = 0

$$ \therefore $$ f(x) = $$ - {6 \over 5}{x^5} + 2{x^3}$$

So f'(x) = -6x^{4} +  6x^{2} = 6x^{2}(1 + x)(1 - x)

 Sign scheme for f'(x)

![](https://imagex.cdn.examgoal.net/7kd4dk6w99svn/7cf57b11-0381-45e0-a6b9-89ac5badfa59/78202340-54b4-11ea-b62d-51ccc5d4afb6/file-7kd4dk6w99svo-485w.jpg)

It is clear that maxima at x = 1 and minima at x
= –1.

</details>

---

### Q218. (JEE MAIN 2020 · easy)

The value of c in the Lagrange's mean value theorem for the function 
ƒ(x) = x^{3}
 - 4x^{2}
 + 8x + 11,
when x $$ \in $$ [0, 1] is:

A. $${2 \over 3}$$
B. $${{\sqrt 7  - 2} \over 3}$$
C. $${{4 - \sqrt 5 } \over 3}$$
D. $${{4 - \sqrt 7 } \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

ƒ(x) = x^{3}
 - 4x^{2}
 + 8x + 11

f(0) = 11

f(1) = 16

Using LMVT

f'(c) = $${{f\left( 1 \right) - f\left( 0 \right)} \over {1 - 0}}$$

$$ \Rightarrow $$ 3c^{2}
 – 8c + 8 = $${{16 - 11} \over {1 - 0}}$$

$$ \Rightarrow $$ 3c^{2}
 – 8c + 3 = 0

$$ \therefore $$ c = $${{8 \pm 2\sqrt 7 } \over 6}$$

$$ \therefore $$ c = $${{4 - \sqrt 7 } \over 3}$$ as c $$ \in $$ [0, 1]

</details>

---

### Q219. (JEE MAIN 2020 · medium)

Let the function, ƒ:[-7, 0]$$ \to $$R be continuous on [-7,0] and differentiable on (-7, 0). If ƒ(-7) = -
3 and ƒ'(x) $$ \le $$ 2, for all x $$ \in $$ (-7,0), then for all such functions ƒ, ƒ(-1) + ƒ(0) lies in the interval:

A. $$\left[ { - 6,20} \right]$$
B. $$\left( { - \infty ,\left. {20} \right]} \right.$$
C. $$\left[ { - 3,11} \right]$$
D. $$\left( { - \infty ,\left. {11} \right]} \right.$$

**Answer:** B

<details><summary>Solution</summary>

Using Lagrange’s Mean Value Theorem in [–7, –1]

$${{f\left( { - 1} \right) - f\left( { - 7} \right)} \over { - 1 - \left( { - 7} \right)}}$$ = f'(c_{1})

As ƒ'(x) $$ \le $$ 2 then f'(c_{1}) $$ \le $$ 2

$$ \therefore $$ $${{f\left( { - 1} \right) - f\left( { - 7} \right)} \over { - 1 - \left( { - 7} \right)}}$$ $$ \le $$ 2

$$ \Rightarrow $$ $${{f\left( { - 1} \right) + 3} \over 6}$$ $$ \le $$ 2

$$ \Rightarrow $$ f(-1) $$ \le $$ 9

Using Lagrange’s Mean Value Theorem in [–7, 0]

$$ \Rightarrow $$ $${{f\left( 0 \right) - f\left( { - 7} \right)} \over {0 - \left( { - 7} \right)}}$$ $$ \le $$ 2

$$ \Rightarrow $$ f(0) $$ \le $$ 11

$$ \therefore $$ ƒ(-1) + ƒ(0) $$ \le $$ 11 + 9

$$ \Rightarrow $$ ƒ(-1) + ƒ(0) $$ \le $$ 20

</details>

---

### Q220. (JEE MAIN 2020 · medium)

If the lines x + y = a and x – y = b touch the

curve y = x^{2}
 – 3x + 2 at the points where the
curve intersects the x-axis, then $${a \over b}$$ is equal
to _______.


**Answer:** 0.50

<details><summary>Solution</summary>

y = x^{2}
 – 3x + 2

$$ \Rightarrow $$ y = (x – 1)(x – 2)

At x-axis y = 0 

$$ \Rightarrow $$ x = 1, 2

So this curve intersects the x-axis
at A(1, 0) and B(2, 0).

$${{dy} \over {dx}} = 2x - 3$$

$${\left( {{{dy} \over {dx}}} \right)_{x = 1}} =  - 1$$ and $${\left( {{{dy} \over {dx}}} \right)_{x = 2}} = 1$$

Equation of tangent at A(1, 0) :

y = –1(x –1)

$$ \Rightarrow $$ x + y = 1

and equation of tangent at B(2, 0):

y = 1(x – 2)

$$ \Rightarrow $$ x – y = 2

So a = 1 and b = 2

$$ \Rightarrow $$ $${a \over b}$$ = 0.5

</details>

---

### Q221. (JEE MAIN 2020 · medium)

Let ƒ(x) be a polynomial of degree 3 such that
ƒ(–1) = 10, ƒ(1) = –6, ƒ(x) has a critical point
at x = –1 and ƒ'(x) has a critical point at x = 1.
Then ƒ(x) has a local minima at x = _______.


**Answer:** 3

<details><summary>Solution</summary>

Let f(x) = ax^{3}
 + bx^{2}
 + cx + d

Given f(-1) = 10, f(1) = -6

$$ \therefore $$ -a + b - c + d = 10 ....(i)

and a + b + c + d = -6 ......(ii)

adding (i) + (ii)

2(b + d) = 4

$$ \Rightarrow $$ b + d = 2 ....(iii)

f'(x) = 3ax^{2} + 2bx + c

Given f'(-1) = 0

$$ \Rightarrow $$ 3a - 2b + c = 0 .....(iv)

f"(x) = 6ax + 2b

Given f"(1) = 0

$$ \therefore $$ 6a + 2b = 0 ....(v)

$$ \Rightarrow $$ b = -3a

adding (iv) + (v), we get

9a + c = 0 ....(vi)

$$ \Rightarrow $$ $$9\left( {{{ - b} \over 3}} \right)$$ + c = 0

$$ \Rightarrow $$ c = 3b

f(x) =
$${{{ - b} \over 3}{x^3}}$$ + bx^{2} + 3bx + (2 - b)

$$ \Rightarrow $$ f'(x) = -bx^{2}
 + 2bx + 3b

 = -b(x^{2}
 - 2x - 3)

At maxima and minima f'(x) = 0

$$ \therefore $$ (x^{2}
 - 2x - 3) = 0

$$ \Rightarrow $$ (x - 3) (x + 1) = 0

x = 3, -1

As a + b + c + d = -6

$$ \Rightarrow $$ $${{{ - b} \over 3}}$$ + b + 3b + 2 - b = -6

$$ \Rightarrow $$ b = -3

$$ \therefore $$  f'(x) = 3(x^{2}
 - 2x - 3)

$$ \Rightarrow $$ f''(x) = 3(2x
 - 2)

At x = 3, f''(x) = 3(2.3
 - 2) = 12 > 0

$$ \therefore $$ Minima
at x = 3.

</details>

---

### Q222. (JEE MAIN 2020 · medium)

Let the normal at a point P on the curve

y^{2} – 3x^{2} + y + 10 = 0 intersect the y-axis at $$\left( {0,{3 \over 2}} \right)$$
. 
If m is the slope of the tangent at P to
the curve, then |m| is equal to


**Answer:** 4

<details><summary>Solution</summary>

Given curve : y^{2}
– 3x^{2}
 + y + 10 = 0

$$ \Rightarrow $$ 2y$${{dy} \over {dx}}$$ - 6x + $${{dy} \over {dx}}$$ = 0

$$ \Rightarrow $$ $${{dy} \over {dx}}$$ = $${{6x} \over {2y + 1}}$$

Let P be (x_{1}, y_{1})

Slope of tangent at P = $${{6{x_1}} \over {2{y_1} + 1}}$$

$$ \therefore $$ Slope of normal at P = $$ - {{2{y_1} + 1} \over {6{x_1}}}$$

$$ \Rightarrow $$ Equation of normal (y – y_{1}) = $$ - \left( {{{2{y_1} + 1} \over {6{x_1}}}} \right)$$(x – x_{1})

This normal passes through point $$\left( {0,{3 \over 2}} \right)$$.

$$ \therefore $$ ($${{3 \over 2}}$$ – y_{1}) = $$ - \left( {{{2{y_1} + 1} \over {6{x_1}}}} \right)$$(0 – x_{1})

$$ \Rightarrow $$ y_{1} = 1

Put y_{1} = 1 in equation of curve , then we get x_{1} = $$ \pm $$2

$$ \Rightarrow $$ |m| = slope of tangent = $$\left| {{{6{x_1}} \over {2{y_1} + 1}}} \right|$$ = $${{12} \over 3}$$ = 4

</details>

---

### Q223. (JEE ADVANCED 2020 · medium)

Consider the rectangles lying the region 

$$\left\{ {(x,y) \in R \times R:0\, \le \,x\, \le \,{\pi  \over 2}} \right.$$ and $$\left. {0\, \le \,y\, \le \,2\sin (2x)} \right\}$$

and having one side on the X-axis. The area of the rectangle which has the maximum perimeter among all such rectangles, is

A. $${{3\pi  \over 2}}$$
B. $$\pi $$
C. $${\pi  \over {2\sqrt 3 }}$$
D. $${{\pi \sqrt 3 } \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

Given region is

$$\{ (x,y) \in R \times R:0\, \le \,x\, \le \,{\pi  \over 2}$$

and $$0\, \le \,y\, \le \,2\sin (2x)$$

On drawing the diagram,

Let the side PS on the X-axis, such that P(x, 0), and Q(x, 2sin(2x)), so length of the sides $$PS = QR = 2\left( {{\pi  \over 4} - x} \right)$$ and PQ = RS = 2sin 2x.

 ![](https://imagex.cdn.examgoal.net/1ks8oggiy/70d297d7-3892-4097-a057-c8f9f77e0c6d/ccef20a0-fb49-11eb-9a73-79dd636fc68a/file-1ks8oggiz.jpeg) 

$$ \therefore $$ Perimeter of the rectangle

$$y = 4\left[ {{\pi  \over 4} - x + \sin 2x} \right]$$

For maximum, $${{dy} \over {dx}} = 0$$

$$ \Rightarrow  - 1 + 2\cos 2x = 0\, \Rightarrow \,\cos 2x = {1 \over 2}$$

$$ \Rightarrow 2x = {\pi  \over 3}\, \Rightarrow \,x = {\pi  \over 6}\left\{ {x \in \left[ {0,\,{\pi  \over 2}} \right]} \right\}$$

and $${\left. {{{{d^2}y} \over {d{x^2}}}} \right|_{x = {\pi  \over 6}}} = {\left. { - 4\sin 2x} \right|_{x = {\pi  \over 6}}}\, < \,0$$

$$ \therefore $$ At $$x = {\pi  \over 6}$$, the rectangle PQRS have maximum perimeter.

So length of sides

$$PS = QR = 2\left( {{\pi  \over 4} - {\pi  \over 6}} \right) = {\pi  \over 6}$$

and $$PQ = RS = 2\sin \left( {{\pi  \over 3}} \right) = \sqrt 3 $$

$$ \therefore $$ Required area = $${\pi  \over 6} \times \sqrt 3  = {\pi  \over {2\sqrt 3 }}$$

</details>

---

### Q224. (JEE MAIN 2019 · medium)

The derivative of $${\tan ^{ - 1}}\left( {{{\sin x - \cos x} \over {\sin x + \cos x}}} \right)$$, with respect to $${x \over 2}$$
, where $$\left( {x \in \left( {0,{\pi  \over 2}} \right)} \right)$$ is :

A. 1
B. 2
C. $${2 \over 3}$$
D. $${1 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

$$y = {\tan ^{ - 1}}\left( {{{\tan x - 1} \over {\tan x + 1}}} \right)$$

$$ \Rightarrow $$ $$ - {\tan ^{ - 1}}\left( {{{1 - \tan x} \over {1 + \tan x}}} \right)$$

$$ \Rightarrow $$ $$ - {\tan ^{ - 1}}\left( {\tan \left( {{\pi  \over 4} - x} \right)} \right)$$

$$ \Rightarrow $$ $$ - \left( {{\pi  \over 4} - x} \right)$$

$$ \Rightarrow $$ $${{dy} \over {dx}} = 1$$

Now if differentiation of $${x \over 2}$$ w.r.t is $${1 \over 2}$$

$$ \Rightarrow $$ So differentiation of y w.r.t $${x \over 2}$$ is $$1 \over {1 \over 2}$$ = 2

</details>

---

### Q225. (JEE MAIN 2019 · medium)

If e^{y}
 + xy = e, the ordered pair $$\left( {{{dy} \over {dx}},{{{d^2}y} \over {d{x^2}}}} \right)$$ at x = 0 is equal to :

A. $$\left( {{1 \over e}, - {1 \over {{e^2}}}} \right)$$
B. $$\left( { - {1 \over e},{1 \over {{e^2}}}} \right)$$
C. $$\left( { - {1 \over e}, - {1 \over {{e^2}}}} \right)$$
D. $$\left( {{1 \over e},{1 \over {{e^2}}}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

y = 1 $$ \Rightarrow $$ x = 0

$${e^y}{{dy} \over {dx}} + x{{dy} \over {dx}} + y = 0$$

$$ \Rightarrow e{{dy} \over {dx}} + 1 = 0 \Rightarrow {{dy} \over {dx}} =  - {1 \over e}$$

$$ \Rightarrow {e^y}{{{d^2}y} \over {d{x^2}}} + {e^y}{\left( {{{dy} \over {dx}}} \right)^2} + x{{{d^2}y} \over {d{x^2}}} + 2{{dy} \over {dx}} = 0$$

x = 0, y = 1

$$ \Rightarrow e{{{d^2}y} \over {d{x^2}}} + e{\left( { - {1 \over e}} \right)^2} + 0 + 2\left( { - {1 \over e}} \right) = 0$$

$$ \Rightarrow {{{d^2}y} \over {d{x^2}}} = {1 \over {{e^2}}}$$

</details>

---

### Q226. (JEE MAIN 2019 · medium)

Let f(x) = log_{e}(sin x), (0 < x < $$\pi $$) and g(x) = sin^{–1}
(e^{–x}
), (x $$ \ge $$ 0). If $$\alpha $$ is a positive real number such that
a = (fog)'($$\alpha $$) and b = (fog)($$\alpha $$), then :

A. a$$\alpha $$^{2} + b$$\alpha $$ - a = -2$$\alpha $$^{2}
B. a$$\alpha $$^{2} + b$$\alpha $$ + a = 0
C. a$$\alpha $$^{2} - b$$\alpha $$ - a = 0
D. a$$\alpha $$^{2} - b$$\alpha $$ - a = 1

**Answer:** D

<details><summary>Solution</summary>

f(x) = ln(sin x), g(x) = sin^{–1} (e^{–x})

f(g(x)) = ln(sin(sin^{–1} e^{–x})) = -x

f(g($$\alpha $$)) = – $$\alpha $$ = b

As f(g(x)) = – x 

$$ \therefore $$ (f(g(x)))' = – 1

 $$ \Rightarrow $$ (f(g($$\alpha $$)))' = – 1 = a

$$ \therefore $$ b = – $$\alpha $$,
a = – 1

$$ \therefore $$ a$$\alpha $$^{2} - b$$\alpha $$ - a = - $$\alpha $$^{2} + $$\alpha $$^{2} + 1 = 1

</details>

---

### Q227. (JEE MAIN 2019 · medium)

If ƒ(1) = 1, ƒ'(1) = 3, then the derivative of
ƒ(ƒ(ƒ(x))) + (ƒ(x))2
 at x = 1 is :

A. 33
B. 12
C. 9
D. 15

**Answer:** A

<details><summary>Solution</summary>

Given ƒ(1) = 1, ƒ'(1) = 3

Let y = ƒ(ƒ(ƒ(x))) + (ƒ(x))2

On differentiating both sides with respect to x we get,

$${{dy} \over {dx}}$$ = ƒ'(ƒ(ƒ(x))).ƒ'(ƒ(x)).ƒ'(x) + 2ƒ(x).ƒ'(x)

Now at x = 1,

$${{dy} \over {dx}}$$ = ƒ'(ƒ(ƒ(1))).ƒ'(ƒ(1)).ƒ'(1) + 2ƒ(1).ƒ'(1)

= ƒ'(ƒ(1)).ƒ'(1).ƒ'(1) + 2.1.ƒ'(1)

= ƒ'(1).ƒ'(1).ƒ'(1) + 2.1.ƒ'(1)

= 3$$ \times $$3$$ \times $$3 + 2$$ \times $$3

= 33

</details>

---

### Q228. (JEE MAIN 2019 · medium)

If $$2y = {\left( {{{\cot }^{ - 1}}\left( {{{\sqrt 3 \cos x + \sin x} \over {\cos x - \sqrt 3 \sin x}}} \right)} \right)^2}$$, 

x $$ \in $$ $$\left( {0,{\pi  \over 2}} \right)$$ then $$dy \over dx$$ is equal to:

A. $$2x - {\pi  \over 3}$$
B. $${\pi  \over 6} - x$$
C. $${\pi  \over 3} - x$$
D. $$x - {\pi  \over 6}$$

**Answer:** D

<details><summary>Solution</summary>

$$2y = {\left( {{{\cot }^{ - 1}}\left( {{{\sqrt 3 \cos x + \sin x} \over {\cos x - \sqrt 3 \sin x}}} \right)} \right)^2}$$

$$ \Rightarrow $$ 2y = $${\left( {{{\cot }^{ - 1}}\left( {{{\sqrt 3  + \tan x} \over {1 - \sqrt 3 \tan x}}} \right)} \right)^2}$$

$$ \Rightarrow $$ 2y = $${\left( {{{\cot }^{ - 1}}\left( {{{\tan {\pi  \over 3} + \tan x} \over {1 - \tan {\pi  \over 3}\tan x}}} \right)} \right)^2}$$

$$ \Rightarrow $$ 2y = $${\left( {{{\cot }^{ - 1}}\tan \left( {{\pi  \over 3} + x} \right)} \right)^2}$$

$$ \Rightarrow $$ 2y = $${\left( {{\pi  \over 2} - {{\tan }^{ - 1}}\tan \left( {{\pi  \over 3} + x} \right)} \right)^2}$$

As x $$ \in $$ $$\left( {0,{\pi  \over 2}} \right)$$ then

$${{{\tan }^{ - 1}}\tan \left( {{\pi  \over 3} + x} \right)}$$ = $${\left( {{\pi  \over 3} + x} \right)}$$

$$ \Rightarrow $$ 2y = $${\left( {{\pi  \over 2} - \left( {{\pi  \over 3} + x} \right)} \right)^2}$$

$$ \Rightarrow $$ 2y = $${\left( {{\pi  \over 6} - x} \right)^2}$$

$$ \therefore $$ $$2{{dy} \over {dx}} = 2\left( {{\pi  \over 6} - x} \right)\left( { - 1} \right)$$

$$ \Rightarrow $$ $${{dy} \over {dx}} = \left( {x - {\pi  \over 6}} \right)$$

</details>

---

### Q229. (JEE MAIN 2019 · medium)

For x > 1,  if  (2x)^{2y} = 4e^{2x$$-$$2y},  

then  (1 + log_{e} 2x)^{2} $${{dy} \over {dx}}$$ is equal to :

A. $${{x\,{{\log }_e}2x - {{\log }_e}2} \over x}$$
B. log_{e} 2x
C. x log_{e}  2x
D. $${{x\,{{\log }_e}2x + {{\log }_e}2} \over x}$$

**Answer:** A

<details><summary>Solution</summary>

(2x)^{2y} = 4e^{2x-2y}

2y$$\ell $$n2x = $$\ell $$n4 + 2x $$-$$ 2y

y = $${{x + \ell n2} \over {1 + \ell n2x}}$$

y ' = $${{\left( {1 + \ell n2x} \right) - \left( {x + \ell n2} \right){1 \over x}} \over {{{\left( {1 + \ell n2x} \right)}^2}}}$$

y '$${\left( {1 + \ell n2x} \right)^2} = \left[ {{{x\ell n2x - \ell n2} \over x}} \right]$$

</details>

---

### Q230. (JEE MAIN 2019 · medium)

If  xlog_{e}(log_{e}x) $$-$$ x^{2} + y^{2} = 4(y > 0),  then $${{dy} \over {dx}}$$ at x = e is equal to :

A. $${{\left( {1 + 2e} \right)} \over {2\sqrt {4 + {e^2}} }}$$
B. $${{\left( {1 + 2e} \right)} \over {\sqrt {4 + {e^2}} }}$$
C. $${{\left( {2e - 1} \right)} \over {2\sqrt {4 + {e^2}} }}$$
D. $${e \over {\sqrt {4 + {e^2}} }}$$

**Answer:** C

<details><summary>Solution</summary>

Differentiating with respect to x,

$$x.{1 \over {\ell nx}}.{1 \over x} + \ell n(\ell nx) - 2x + 2y.{{dy} \over {dx}} = 0$$

at   $$x = e$$  we get

$$1 - 2e + 2y{{dy} \over {dx}} = 0 \Rightarrow {{dy} \over {dx}} = {{2e - 1} \over {2y}}$$

$$ \Rightarrow {{dy} \over {dx}} = {{2e - 1} \over {2\sqrt {4 + {e^2}} }}\,\,$$

as   $$y(e) = \sqrt {4 + {e^2}} $$

</details>

---

### Q231. (JEE MAIN 2019 · medium)

Let f : R $$ \to $$ R be a function such that  f(x) = x^{3} + x^{2}f'(1) + xf''(2) + f'''(3), x $$ \in $$ R.  Then f(2) equals -

A. 30
B. $$-$$ 2
C. $$-$$ 4
D. 8

**Answer:** B

<details><summary>Solution</summary>

f(x) = x^{3} + x^{2}f '(1) + xf ''(2) + f '''(3)

$$ \Rightarrow $$  f '(x) = 3x^{2} + 2xf '(1) + f ''(x)     . . . . . (1)

$$ \Rightarrow $$  f ''(x) = 6x + 2f '(1)     . . . . . . (2)

$$ \Rightarrow $$  f '''(x) = 6      . . . . . .(3)

put x = 1 in equation (1) : 

f '(1) = 3 + 2f '(1) + f ''(2)     . . . . .(4)

put x = 2 in equation (2) : 

f ''(2) = 12 + 2f '(1)     . . . . .(5)

from equation (4) & (5) : 

$$-$$3 $$-$$ f '(1) = 12 + 2f'(1)

$$ \Rightarrow $$  3f '(1) = $$-$$ 15

$$ \Rightarrow $$  f '(1) = $$-$$ 5 $$ \Rightarrow $$  f ''(2) = 2      . . . . .(2)

put x = 3 in equation (3) :

f ''' (3) = 6

$$ \therefore $$  f(x) = x^{3} $$-$$ 5x^{2} + 2x + 6

f(2) = 8 $$-$$ 20 + 4 + 6 = $$-$$ 2

</details>

---

### Q232. (JEE MAIN 2019 · medium)

If   x $$=$$ 3 tan t and y $$=$$ 3 sec t, then the value of $${{{d^2}y} \over {d{x^2}}}$$ at  t $$ = {\pi  \over 4},$$  is :

A. $${1 \over {3\sqrt 2 }}$$
B. $${1 \over {6\sqrt 2 }}$$
C. $${3 \over {2\sqrt 2 }}$$
D. $${1 \over 6}$$

**Answer:** B

<details><summary>Solution</summary>

x = 3 tan t and y = 3 sec t

So that $${{dx} \over {dt}}$$ = 3sec^{2}t  and $${{dy} \over {dt}}$$ = 3 sec t tan t

$${{dy} \over {dx}}$$ = $${{dy/dt} \over {dx/dt}}$$ = sin t

$${{{d^2}y} \over {d{x^2}}}$$ = (cos t)$$.{{dt} \over {dx}}$$

$${{{d^2}y} \over {d{x^2}}} = \left( {\cos t} \right).{1 \over {3{{\sec }^2}t}}$$

$${{{d^2}y} \over {d{x^2}}}$$ = $${1 \over 3}$$(cos^{3} t)

$${\left( {{{{d^2}y} \over {d{x^2}}}} \right)_{t = \pi /4}}$$ = $${1 \over 3} \times {\left( {{1 \over {\sqrt 2 }}} \right)^3} = {1 \over {6\sqrt 2 }}$$

</details>

---

### Q233. (JEE MAIN 2019 · medium)

If m is the minimum value of k for which the function f(x) = x$$\sqrt {kx - {x^2}} $$ is increasing in the interval [0,3]
and M is the maximum value of f in [0, 3] when k = m, then the ordered pair (m, M) is equal to :

A. $$\left( {5,3\sqrt 6 } \right)$$
B. $$\left( {4,3\sqrt 3 } \right)$$
C. $$\left( {4,3\sqrt 2 } \right)$$
D. $$\left( {3,3\sqrt 3 } \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$f\left( x \right) = x\sqrt {kx - {x^2}} $$

$$ \Rightarrow $$ $$f'\left( x \right) = \sqrt {kx - {x^2}}  + {{(k - 2x)x} \over {2\sqrt {kx - {x^2}} }}$$

$$ \Rightarrow {{2\left( {kx - {x^2}} \right) + kx - 2{x^2}} \over {2\sqrt {kx - {x^2}} }} = {{3kx - 4{x^2}} \over {2\sqrt {kx - {x^2}} }}$$

$$ \Rightarrow {{x(3k - 4x)} \over {2\sqrt {kx - {x^2}} }}$$

Now for increasing function

for f'(x) $$ \ge $$ 0,   $$\forall x \in [0,3]$$

$$ \Rightarrow kx - {x^2} \ge 0,\forall x \in \left[ {0,3} \right]\,\,and\,x(3k - 4x) \ge 0,\,\forall x \in \left[ {0,3} \right]\,$$

$$ \Rightarrow x(x - k) \le 0,\forall x \in \left[ {0,3} \right]\,\,and\,x(4x - 3k) \le 0,\,\forall x \in \left[ {0,3} \right]\,$$

k $$ \ge $$ 3 and k $$ \ge $$ 4 $$ \Rightarrow $$ k $$ \ge $$ 4

$$ \Rightarrow $$ m = 4

So f(x) is maximum when k = 4 then $$3\sqrt {4 \times 3 - {3^2}}  = 3\sqrt 3  = M$$

$$ \therefore $$ (m, M) = (4, $$3\sqrt 3 $$)

</details>

---

### Q234. (JEE MAIN 2019 · easy)

A 2 m ladder leans against a vertical wall. If the top of the ladder begins to slide down the wall at the rate
25 cm/sec, then the rate (in cm/sec.) at which the bottom of the ladder slides away from the wall on the
horizontal ground when the top of the ladder is 1 m above the ground is :

A. $${{25} \over 3}$$
B. 25
C. 25$$\sqrt 3 $$
D. $${{25} \over {\sqrt 3 }}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/3rsa0w4kejxtdoqol/abae7857-681e-41cd-84ac-ce3e9a5fe868/6fb95450-a0f1-11e9-a4ff-cd603c22e5ad/file-3rsa0w4kejxtdoqom.jpg)

x^{2} + y^{2} = 4 $$ \Rightarrow $$ $$2x{{dx} \over {dt}} + 2y{{dy} \over {dt}} = 0$$

$$ \Rightarrow {{dx} \over {dt}} =  - {y \over x}.{{dy} \over {dt}}$$

When upper end is 1m above the ground, $${{dx} \over {dt}} =  - {1 \over {\sqrt 3 }}.25 =  - {{25} \over {\sqrt 3 }}$$ cm/sec.

</details>

---

### Q235. (JEE MAIN 2019 · medium)

A spherical iron ball of radius 10 cm is coated with a layer of ice of uniform thickness that melts at a rate of
50 cm^{3}
/min. When the thickness of the ice is 5 cm, then the rate at which the thickness (in cm/min) of the ice
decreases, is :

A. $${5 \over {6\pi }}$$
B. $${1 \over {9\pi }}$$
C. $${1 \over {36\pi }}$$
D. $${1 \over {18\pi }}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jf762wkjy2ch6jj/0700e843-b692-486c-9a04-7751433f2a32/c237aef0-a5df-11e9-902e-23ffedc9804e/file-jf762wkjy2ch6jk.jpg)

$$V = {4 \over 3}\pi \left( {{{\left( {10 + h} \right)}^3} - {{10}^3}} \right)$$

$$ \Rightarrow {{dV} \over {dt}} = 4\pi {(10 + h)^2}{{dh} \over {dt}}$$

$$ \Rightarrow  - 50 = 4\pi {\left( {10 + 5} \right)^2}{{dh} \over {dt}}$$

$$ \Rightarrow {{dh} \over {dt}} =  - {1 \over {18\pi }}$$

</details>

---

### Q236. (JEE MAIN 2019 · medium)

If the tangent to the curve $$y = {x \over {{x^2} - 3}}$$
, $$x \in \rho ,\left( {x \ne  \pm \sqrt 3 } \right)$$, at a point ($$\alpha $$, $$\beta $$) $$ \ne $$ (0, 0) on it is parallel to the line
2x + 6y – 11 = 0, then :

A. | 6$$\alpha $$ + 2$$\beta $$ | = 9
B. | 2$$\alpha $$ + 6$$\beta $$ | = 11
C. | 2$$\alpha $$ + 6$$\beta $$ | = 19
D. | 6$$\alpha $$ + 2$$\beta $$ | = 19

**Answer:** D

<details><summary>Solution</summary>

$${{dy} \over {dx}}{|_{(\alpha ,\beta )}} = {{ - {\alpha ^2} - 3} \over {{{\left( {{\alpha ^2} - 3} \right)}^2}}}$$

Given that $${{ - {\alpha ^2} - 3} \over {{{\left( {{\alpha ^2} - 3} \right)}^2}}} =  - {1 \over 3}$$

$$ \Rightarrow $$ $$\alpha $$ = 0, $$ \pm $$ 3 ($$\alpha \ne $$ 0)

</details>

---

### Q237. (JEE MAIN 2019 · medium)

A water tank has the shape of an inverted right
circular cone, whose semi-vertical angle is
$${\tan ^{ - 1}}\left( {{1 \over 2}} \right)$$. Water is poured into it at a constant
rate of 5 cubic meter per minute. The the rate
(in m/min.), at which the level of water is rising
at the instant when the depth of water in the tank
is 10m; is :-

A. $${1 \over {15\pi }}$$
B. $${1 \over {5\pi }}$$
C. $${1 \over {10\pi }}$$
D. $${2 \over \pi }$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek1snxyfe/7053b6d2-3c27-487d-8fec-33537b146312/a0257ea0-efbd-11e9-a7bc-b7b08ce8d541/file-7kejek1snxyff-860w.jpg)

Given $${{dv} \over {dt}}$$ = 5 cm^{3}/min

 and $$\theta $$ = $${\tan ^{ - 1}}\left( {{1 \over 2}} \right)$$

$$ \Rightarrow $$ tan $$\theta $$ = $${1 \over 2}$$ = $${r \over h}$$

$$ \Rightarrow $$ h = 2r

Volume of the cone,

v = $${1 \over 3}\pi {r^2}h$$ = $${1 \over 3}\pi {\left( {{h \over 2}} \right)^2}h$$ = $${{\pi {h^3}} \over {12}}$$

$$ \therefore $$ $${{dv} \over {dt}} = {\pi  \over {12}}\left( {3{h^2}} \right){{dh} \over {dt}}$$

$$ \Rightarrow $$ 5 = $${\pi  \over 4}{h^2}{{dh} \over {dt}}$$

$$ \Rightarrow $$ 5 = $${\pi  \over 4}{\left( {10} \right)^2}{{dh} \over {dt}}$$

$$ \Rightarrow $$ $${{dh} \over {dt}}$$ = $${1 \over {5\pi }}$$

</details>

---

### Q238. (JEE MAIN 2019 · medium)

If ƒ(x) is a non-zero polynomial of degree four,
having local extreme points at x = –1, 0, 1; then
the set 

S = {x $$ \in $$ R : ƒ(x) = ƒ(0)}

Contains exactly :

A. four rational numbers.
B. four irrational numbers.
C. two irrational and one rational number.
D. two irrational and two rational numbes.

**Answer:** C

<details><summary>Solution</summary>

Local extreme points of f(x) is at x = –1, 0, 1.

$$ \therefore $$ f'(x) = 0 has three solutions x = –1, 0, 1.

$$ \therefore $$ f'(x) = k(x + 1)x(x - 1)

$$\int {f'(x)dx}  = \int {k(x + 1)x(x - 1)dx} $$

f(x) = $$k\left[ {{{{x^4}} \over 4} - {{{x^2}} \over 2}} \right] + C$$

Also given that

ƒ(x) = ƒ(0)

$$ \therefore $$ $$k\left[ {{{{x^4}} \over 4} - {{{x^2}} \over 2}} \right] + C$$ = C

$$ \Rightarrow $$ $${{{x^2}} \over 2}\left( {{{{x^2}} \over 2} - 1} \right)$$ = 0

$$ \Rightarrow $$ x = 0, $$ - \sqrt 2 $$, $$ \sqrt 2 $$

$$ \therefore $$ x has two irrational and one rational value.

</details>

---

### Q239. (JEE MAIN 2019 · medium)

Let S be the set of all values of x for which the
tangent to the curve 

y = ƒ(x) = x^{3} – x^{2} – 2x at
(x, y) is parallel to the line segment joining the
points (1, ƒ(1)) and (–1, ƒ(–1)), then S is equal
to :

A. $$\left\{ {  {1 \over 3}, - 1} \right\}$$
B. $$\left\{ { - {1 \over 3},  1} \right\}$$
C. $$\left\{ { - {1 \over 3}, - 1} \right\}$$
D. $$\left\{ {  {1 \over 3},  1} \right\}$$

**Answer:** B

<details><summary>Solution</summary>

Given ƒ(x) = x^{3} – x^{2} – 2x

$$ \therefore $$ ƒ(1) = 1 – 1 – 2 = - 2

and ƒ(-1) = -1 – 1 + 2 = 0

So point A(1, ƒ(1)) = (1, -2)

and point B(–1, ƒ(–1)) = (-1, 0)

Slope of tangent at point (x, y) to the curve

 y =  ƒ(x) = x^{3} – x^{2} – 2x is

$${{dy} \over {dx}}$$ = 3x^{2} - 2x - 2

Slope of line segment joining the
points (1, -2) and (–1, 0) is

= $${{ - 2 - 0} \over {1 - \left( { - 1} \right)}}$$

As tangent to the curve and line segment both are parallel then slope of them are same.

$$ \therefore $$ 3x^{2} - 2x - 2 = $${{ - 2 - 0} \over {1 - \left( { - 1} \right)}}$$

$$ \Rightarrow $$ 3x^{2} - 2x - 1 = 0

$$ \Rightarrow $$ x = $${{2 \pm \sqrt {4 - 4.3\left( { - 1} \right)} } \over {2.3}}$$

= $${{2 \pm 4} \over 6}$$

$$ \therefore $$ x = 1, $$ - {1 \over 3}$$

So, S = $$\left\{ { - {1 \over 3},  1} \right\}$$

</details>

---

### Q240. (JEE MAIN 2019 · medium)

If the tangent to the curve, y = x^{3} + ax – b at
the point (1, –5) is perpendicular to the line,
–x + y + 4 = 0, then which one of the following
points lies on the curve ?

A. (2, –2)
B. (2, –1)
C. (–2, 2)
D. (–2, 1)

**Answer:** A

<details><summary>Solution</summary>

Slope of the tangent to the curve y = x^{3} + ax – b at point (1, –5)

m_{1} = $${\left. {{{dy} \over {dx}}} \right|_{\left( {1, - 5} \right)}}$$ = 3x^{2} + a = 3 + a

Slope of the line –x + y + 4 = 0,

m_{2} = 1

As line and tangent to the curve are perpendicular to each other,

$$ \therefore $$ m_{1} $$ \times $$ m_{2} = -1

$$ \Rightarrow $$ (3 + a) $$ \times $$ 1 = -1

$$ \Rightarrow $$ a = - 4

$$ \therefore $$ Curve becomes y = x^{3} - 4x – b

This curve goes through (1, –5)

$$ \therefore $$ -5 = 1 - 4 - b

$$ \Rightarrow $$ b = 2

So curve is y = x^{3} - 4x – 2

By checking each options you can see,

(2, –2) lies on the curve.

</details>

---

### Q241. (JEE MAIN 2019 · medium)

The height of a right circular cylinder of maximum
volume inscribed in a sphere of radius 3 is

A. $$\sqrt 3 $$
B. $$2\sqrt 3 $$
C. $$\sqrt 6 $$
D. $${2 \over  3} {\sqrt 3} $$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek14zgwoq/88e19d62-cafe-4a8e-96cd-989ad3f63b6f/e4029da0-e2b7-11e9-a7bc-b7b08ce8d541/file-7kejek14zgwor-500w.jpg)

Here r = 3 cos$$\theta $$

and $${h \over 2}$$ = 3 sin$$\theta $$

$$ \Rightarrow $$ h = 6 sin$$\theta $$

We know, Volume of cylinder

V = $$\pi $$ r^{2} h

$$ \Rightarrow $$ V = $$\pi $$ (9cos^{2}$$\theta $$)(6 sin$$\theta $$)

$$ \Rightarrow $$ V = 54$$\pi $$ (sin$$\theta $$ - sin^{3}$$\theta $$)

For maxima/minima of volume,

$${{dV} \over {dh}} = 0$$

$$ \Rightarrow $$ cos$$\theta $$ - 3sin^{2}$$\theta $$ cos$$\theta $$ = 0

$$ \Rightarrow $$ cos$$\theta $$(1 - 3sin^{2}$$\theta $$) = 0

$$ \Rightarrow $$ cos$$\theta $$ = 0

$$ \Rightarrow $$ $$\theta $$ = $${\pi  \over 2}$$ (not possible)

or 1 - 3sin^{2}$$\theta $$ = 0

$$ \Rightarrow $$ sin$$\theta $$ = $${1 \over {\sqrt 3 }}$$

$$ \therefore $$ h = 6 sin$$\theta $$ = $${6 \over {\sqrt 3 }}$$ = $$2\sqrt 3 $$

</details>

---

### Q242. (JEE MAIN 2019 · medium)

Given that the slope of the tangent to a curve y
= y(x) at any point (x, y) is 
$$2y \over x^2$$. If the curve passes through the centre of the circle x^{2} + y^{2} – 2x – 2y = 0, then its equation is :

A. x log_{e}|y| = 2(x – 1)
B. x^{2} log_{e}|y| = –2(x – 1)
C. x log_{e}|y| = x – 1
D. x log_{e}|y| = –2(x – 1)

**Answer:** A

<details><summary>Solution</summary>

Slope, $${{dy} \over {dx}}$$ = $$2y \over x^2$$

$$ \Rightarrow $$ $$\int {{{dy} \over y}}  = \int {2{{dx} \over {{x^2}}}} $$

$$ \Rightarrow $$ $${\log _e}|y| =  - {2 \over x} + C$$ ....... (1)

Center of the circle x^{2} + y^{2} – 2x – 2y = 0 is (1, 1)

Equation (1) passes through point (1, 1)

$$ \therefore $$ 0 = -2 + C

$$ \Rightarrow $$ C = 2

$$ \therefore $$ $${\log _e}|y| =  - {2 \over x} + 2$$

$$ \Rightarrow $$ x$${\log _e}|y| =  - 2 + 2x$$

$$ \Rightarrow $$ x$${\log _e}|y| =  2(x - 1)$$

</details>

---

### Q243. (JEE MAIN 2019 · medium)

Let ƒ : [0, 2] $$ \to $$ R be a twice differentiable
function such that ƒ''(x) > 0, for all x $$ \in $$ (0, 2).
If $$\phi $$(x) = ƒ(x) + ƒ(2 – x), then $$\phi $$ is :

A. decreasing on (0, 2)
B. decreasing on (0, 1) and increasing on (1, 2)
C. increasing on (0, 2)
D. increasing on (0, 1) and decreasing on (1, 2)

**Answer:** B

<details><summary>Solution</summary>

$$\phi $$(x) = ƒ(x) + ƒ(2 – x)

$$ \Rightarrow $$ $$\phi $$'(x) = ƒ'(x) - ƒ'(2 – x)

Since ƒ''(x) > 0 for all x $$ \in $$ (0, 2)

$$ \Rightarrow $$ ƒ'(x) is an increasing function for all x $$ \in $$ (0, 2).

**Case 1 : When $$\phi $$(x) is increasing function**

So $$\phi $$'(x) > 0

$$ \Rightarrow $$ ƒ'(x) - ƒ'(2 – x) > 0

$$ \Rightarrow $$ ƒ'(x) > ƒ'(2 – x)

$$ \Rightarrow $$ x > 2 – x

$$ \Rightarrow $$ x > 1

 $$ \therefore $$ $$\phi $$(x) is increasing on (1, 2).

**Case 2 : When $$\phi $$(x) is decreasing function**

So $$\phi $$'(x) < 0

$$ \Rightarrow $$ ƒ'(x) - ƒ'(2 – x) < 0

$$ \Rightarrow $$ ƒ'(x) < ƒ'(2 – x)

$$ \Rightarrow $$ x < 2 – x

$$ \Rightarrow $$ x < 1

 $$ \therefore $$ $$\phi $$(x) is decreasing on (0, 1).

</details>

---

### Q244. (JEE MAIN 2019 · medium)

If S_{1} and S_{2} are respectively the sets of local
minimum and local maximum points of the function, 

ƒ(x) = 9x^{4} + 12x^{3} – 36x^{2} + 25, x $$ \in $$ R,
then :

A. S_{1} = {–1}; S_{2} = {0, 2}
B. S_{1} = {–2}; S_{2} = {0, 1}
C. S_{1} = {–2, 0}; S_{2} = {1}
D. S_{1} = {–2, 1}; S_{2} = {0}

**Answer:** D

<details><summary>Solution</summary>

ƒ(x) = 9x^{4} + 12x^{3} – 36x^{2} + 25

ƒ'(x) = 36x^{3} + 36x^{2} – 72x

ƒ'(x) = 36x(x^{2} + x – 2)

ƒ'(x) = 36x(x + 2)(x - 1)
![](https://imagex.cdn.examgoal.net/7km5fk0trpftr/5f0e1eff-71b5-4d0d-a88e-74ee4f331bcb/e9176ef0-dc8c-11e9-acf6-6d09a288f7f2/file-7km5fk0trpfts-500w.jpg)

While moving
left to right on x-axis whenever derivative changes sign from
negative to positive, we get local minima, and
whenever derivative changes sign from positive
to negative, we get local maxima.

$$ \therefore $$ S_{1} = {–2, 1}

S_{2} = {0}

</details>

---

### Q245. (JEE MAIN 2019 · easy)

The tangent to the curve y = x^{2} – 5x + 5, parallel to the line 2y = 4x + 1, also passes through the point :

A. $$\left\{ {{1 \over 4},{7 \over 2}} \right\}$$
B. $$\left( { - {1 \over 8},7} \right)$$
C. $$\left( {{7 \over 2},{1 \over 4}} \right)$$
D. $$\left( {{1 \over 8}, - 7} \right)$$

**Answer:** D

<details><summary>Solution</summary>

y = x^{2} $$-$$ 5x + 5

$${{dy} \over {dx}} = 2x - 5 = 2 \Rightarrow x = {7 \over 2}$$

at  x = $${7 \over 2}$$, y = $${{ - 1} \over 4}$$

Equation of tangent at 

$$\left( {{7 \over 2},{{ - 1} \over 4}} \right)$$ is 2x $$-$$ y $$-$$ $${{29} \over 4}$$ = 0

Now check options

x = $${1 \over 8}$$, y = $$-$$7

</details>

---

### Q246. (JEE MAIN 2019 · medium)

If the function f given by f(x) = x^{3} – 3(a – 2)x^{2}  + 3ax + 7, for some a$$ \in $$R is increasing in (0, 1] and decreasing in [1, 5), then a root of the equation,  $${{f\left( x \right) - 14} \over {{{\left( {x - 1} \right)}^2}}} = 0\left( {x \ne 1} \right)$$ is :

A. $$-$$ 7
B. 5
C. 7
D. 6

**Answer:** C

<details><summary>Solution</summary>

f '(x) = 3x^{2} $$-$$ 6(a $$-$$ 2)x + 3a

f '(x) $$ \ge $$ 0 $$\forall $$ x $$ \in $$ (0, 1]

f '(x) $$ \le $$ 0 $$\forall $$ x $$ \in $$ [1, 5)

$$ \Rightarrow $$  f '(x) = 0  at  x = 1 $$ \Rightarrow $$  a = 5

f(x) $$-$$ 14 = (x $$-$$ 1)^{2} (x $$-$$ 7)

$${{f(x) - 14} \over {{{\left( {x - 1} \right)}^2}}} = x - 7$$

</details>

---

### Q247. (JEE MAIN 2019 · easy)

Let f(x) = $${x \over {\sqrt {{a^2} + {x^2}} }} - {{d - x} \over {\sqrt {{b^2} + {{\left( {d - x} \right)}^2}} }},\,\,$$ x $$\, \in $$ R, where a, b and d are non-zero real constants. Then :

A. f is an increasing function of x
B. f is neither increasing nor decreasing function of x
C. f ' is not a continuous function of x
D. f is a decreasing function of x

**Answer:** A

<details><summary>Solution</summary>

$$f\left( x \right) = {x \over {\sqrt {{a^2} + {x^2}} }} - {{d - x} \over {\sqrt {{b^2} + {{\left( {d - x} \right)}^2}} }}$$

$$f'\left( x \right) = {{{a^2}} \over {{{\left( {{a^2} + {x^2}} \right)}^{3/2}}}} + {{{b^2}} \over {{{\left( {{b^2} + {{\left( {d - x} \right)}^2}} \right)}^{3/2}}}} > 0\forall x \in R$$

f(x) is an increasing function.

</details>

---

### Q248. (JEE MAIN 2019 · medium)

The maximum value of the function f(x) = 3x^{3} – 18x^{2}  + 27x – 40 on the set S = $$\left\{ {x\, \in R:{x^2} + 30 \le 11x} \right\}$$ is :

A. $$-$$ 222
B. $$-$$ 122
C. $$122$$
D. 222

**Answer:** C

<details><summary>Solution</summary>

S = {x $$ \in $$ R, x^{2} + 30 $$-$$ 11x $$ \le $$ 0}

= {x $$ \in $$ R, 5 $$ \le $$ x $$ \le $$ 6}

Now f(x) = 3x^{3} $$-$$ 18x^{2} + 27x $$-$$ 40

$$ \Rightarrow $$  f '(x) = 9(x $$-$$ 1)(x $$-$$ 3),

which is positive in [5, 6]

$$ \Rightarrow $$  f(x) increasing in [5, 6]

Hence maximum value = f(6) = 122

</details>

---

### Q249. (JEE MAIN 2019 · medium)

The tangent to the curve, y = xe^{x2} passing through the point (1, e) also passes through the point

A. $$\left( {{4 \over 3},2e} \right)$$
B. (3, 6e)
C. (2, 3e)
D. $$\left( {{5 \over 3},2e} \right)$$

**Answer:** A

<details><summary>Solution</summary>

y = xe^{x2}

$${\left. {{{dy} \over {dx}}} \right|_{(1,e)}}{\left. { = \left( {e.e{x^2}.2x + {e^{{x^2}}}} \right)} \right|_{(1,e)}}$$

$$ = 2 \cdot e + e = 3e$$

T : y $$-$$ e = 3e (x $$-$$ 1)

y = 3ex $$-$$ 3e + e

y = $$\left( {3e} \right)x - 2e$$

$$\left( {{4 \over 3},2e} \right)$$ lies on it

</details>

---

### Q250. (JEE MAIN 2019 · medium)

A helicopter is flying along the curve given by y – x^{3/2} = 7, (x $$ \ge $$ 0). A soldier positioned at the point $$\left( {{1 \over 2},7} \right)$$ wants to shoot down the helicopter when it is nearest to him. Then this nearest distance is -

A. $${1 \over 6}\sqrt {{7 \over 3}} $$
B. $${{\sqrt 5 } \over 6}$$
C. $${1 \over 2}$$
D. $${1 \over 3}$$$$\sqrt {{7 \over 3}} $$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/v56THIHilmgDO33Xt/HSJvitQWu7YsO4JXzQUXymrvlJuPN/wRbJ5nh1oKAe2pP84gb9yi/image.png)

$$y - {x^{3/2}} = 7\left( {x \ge 0} \right)$$

$${{dy} \over {dx}} = {3 \over 2}{x^{1/2}}$$

$$\left( {{3 \over 2}\sqrt x } \right)\left( {{{7 - y} \over {{1 \over 2} - x}}} \right) =  - 1$$

$$\left( {{3 \over 2}\sqrt x } \right)\left( {{{ - {x^{3/2}}} \over {{1 \over 2} - x}}} \right) =  - 1$$

$${3 \over 2}.{x^2} = {1 \over 2} - x$$

$$3{x^2} = 1 - 2x$$

$$3{x^2} + 2x - 1 = 0$$

$$3{x^2} + 3x - x - 1 = 0$$

$$\left( {x + 1} \right)\left( {3x - 1} \right) = 0$$

$$ \therefore $$  $$x =  - 1$$  (rejected)

$$x = {1 \over 3}$$

$$y = 7 + {x^{3/2}} = 7 + {\left( {{1 \over 3}} \right)^{3/2}}$$

$${\ell _{AB}} = \sqrt {{{\left( {{1 \over 2} - {1 \over 3}} \right)}^2} + {{\left( {{1 \over 3}} \right)}^3}}  = \sqrt {{1 \over {36}} + {1 \over {27}}} $$

$$ = \sqrt {{{3 + 4} \over {9 \times 12}}} $$

$$ = \sqrt {{7 \over {108}}}  = {1 \over 6}\sqrt {{7 \over 3}} $$

</details>

---

### Q251. (JEE MAIN 2019 · medium)

The shortest distance between the point  $$\left( {{3 \over 2},0} \right)$$   and the curve y = $$\sqrt x $$,  (x > 0), is -

A. $${{\sqrt 3 } \over 2}$$
B. $${5 \over 4}$$
C. $${3 \over 2}$$
D. $${{\sqrt 5 } \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

Let points $$\left( {{3 \over 2},0} \right),\left( {{t^2},t} \right),t > 0$$

Distance = $$\sqrt {{t^2} + {{\left( {{t^2} - {3 \over 2}} \right)}^2}} $$

=  $$\sqrt {{t^4} - 2{t^2} + {9 \over 4}}  = \sqrt {{{\left( {{t^2} - 1} \right)}^2} + {5 \over 4}} $$

So minimum distance is $$\sqrt {{5 \over 4}}  = {{\sqrt 5 } \over 2}$$

</details>

---

### Q252. (JEE MAIN 2019 · medium)

The maximum volume (in cu.m) of the right circular cone having slant height 3 m is :

A. 2$$\sqrt3$$$$\pi $$
B. 3$$\sqrt3$$$$\pi $$
C. 6$$\pi $$
D. $${4 \over 3}\pi $$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/MAbzGgUMRziPVuIL2/BB4tBWt5hMp2H7JXTe2jbGgxJ2y6M/dGYf14mtu82vsx1M2giVrb/image.png)

$$ \therefore $$   h = 3 cos$$\theta $$

r = 3 sin$$\theta $$

We know volume of right circular cone, 

V = $${1 \over 3}\pi {r^2}h$$

= $${1 \over 3}\pi $$(3 sin$$\theta $$)^{2} 3 cos$$\theta $$

= 9 $$\pi $$ sin^{2}$$\theta $$ cos$$\theta $$

For maximum or minimum value of volume, 

$${{dv} \over {d\theta }}$$ = 0

$$ \therefore $$   (2sin$$\theta $$ cos$$\theta $$) cos$$\theta $$ + 3sin^{2}$$\theta $$ .($$-$$ sin$$\theta $$) = 0

$$ \Rightarrow $$  2 sin$$\theta $$ cos^{2}$$\theta $$ $$-$$ sin^{3}$$\theta $$ = 0

$$ \Rightarrow $$  2 sin$$\theta $$(1 $$-$$ sin^{2}$$\theta $$) $$-$$ sin^{3} $$\theta $$ = 0

$$ \Rightarrow $$  2 sin$$\theta $$ $$-$$ 2 sin^{3}$$\theta $$ $$-$$ sin^{3}$$\theta $$ = 0

$$ \Rightarrow $$  3 sin^{3}$$\theta $$ = 2 sin$$\theta $$

$$ \Rightarrow $$   sin^{2}$$\theta $$ = $${2 \over 3}$$

$$ \Rightarrow $$  sin$$\theta $$ = $$\sqrt {{2 \over 3}} $$

$${{{d^2}v} \over {d{\theta ^2}}}$$ = 2cos$$\theta $$ $$-$$ 3(3sin$$\theta $$ cos$$\theta $$)

= 2 cos$$\theta $$ $$-$$ 9 sin$$\theta $$ cos$$\theta $$

= 2 $$ \times $$ $${1 \over {\sqrt 3 }}$$ $$-$$ 9 $$ \times $$ $${{\sqrt 2 } \over {\sqrt 3 }}$$ $$ \times $$ $${1 \over {\sqrt 3 }}$$

= $${2 \over {\sqrt 3 }} - 3\sqrt 2 \, < 0$$

$$ \therefore $$  Volume is maximum 

when sin$$\theta $$ = $$\sqrt {{2 \over 3}} $$

$$ \therefore $$  Maximum volume is 

= 9 $$\pi $$ $${\left( {\sqrt {{2 \over 3}} } \right)^2} \times {1 \over {\sqrt 3 }}$$

= 9 $$\pi $$ $$ \times $$ $${2 \over 3} \times {1 \over {\sqrt 3 }}$$

= $$2\sqrt 3 \,\pi $$

</details>

---

### Q253. (JEE ADVANCED 2019 · hard)

Let f : R $$ \to $$ R be given by

$$f(x) = (x - 1)(x - 2)(x - 5)$$. Define

$$F(x) = \int\limits_0^x {f(t)dt} $$, x > 0

Then which of the following options is/are correct?

A. F(x) $$ \ne $$ 0 for all x $$ \in $$ (0, 5)
B. F has a local maximum at x = 2
C. F has two local maxima and one local minimum in (0, $$\infty $$)
D. F has a local minimum at x = 1

**Answer:** A

<details><summary>Solution</summary>

Given, f : R $$ \to $$ and

f(x) = (x $$-$$ 1)(x $$-$$ 2)(x $$-$$ 5)

Since, $$F(x) = \int_0^x {f(t)dt} $$, x > 0

So, $$F'(x) = f(x) = (x - 1)(x - 2)(x - 5)$$

According to wavy curve method

![](https://app-content.cdn.examgoal.net/image/1kwwgchfk/61d40c4c-11c9-4c56-a328-40bf5e775c62/c2770cf0-578d-11ec-8b80-0bd4fbdeb87f/file-1kwwgchfl.png)

F'(x) changes, it's sign from negative to positive at x = 1 and 5, so F(x) has minima at x = 1 and 5 and as F'(x) changes, it's sign from positive to negative at x = 2, so F(x) has maxima at x = 2.

$$ \because $$ $$F'(2) = \int\limits_0^2 {f(t)dt = \int\limits_0^2 {({t^3} - 8{t^2}} }  + 17t - 10)dt$$

$$ = \left[ {{{{t^4}} \over 4} - 8{{{t^3}} \over 3} + 17{{{t^2}} \over 2} - 10t} \right]_0^2$$

$$ = 4 - {{64} \over 3} + 34 - 20 = 38 - {{124} \over 3} =  - {{10} \over 3}$$

$$ \because $$ AT the point of maxima x = 2, the functional value F(2), = $$ - {{10} \over 3}$$, is negative for the interval, x $$ \in $$(0, 5), so F(x) $$ \ne $$ 0 for any value of x $$ \in $$(0, 5),

Hence, options (a), (b) and (d) are correct.

</details>

---

### Q254. (JEE ADVANCED 2019 · hard)

Let, $$f(x) = {{\sin \pi x} \over {{x^2}}}$$, x > 0

Let x_{1} < x_{2} < x_{3} < ... < x_{n} < ... be all the points of local maximum of f and y_{1} < y_{2} < y_{3} < ... < y_{n} < ... be all the points of local minimum of f.

Then which of the following options is/are correct?

A. $$|{x_n} - {y_n}|\, > 1$$ for every n
B. $${x_{n + 1}} - {x_n}\, > 2$$ for every n
C. x_{1} < y_{1}
D. $${x_n} \in \left( {2n,\,2n + {1 \over 2}} \right)$$ for every n

**Answer:** A

<details><summary>Solution</summary>

Given, $$f(x) = {{\sin (\pi x)} \over {{x^2}}}$$, x > 0

$$ \Rightarrow f'(x) = {{{x^2}\pi cos(\pi x) - 2x\sin (\pi x)} \over {{x^4}}}$$

$$ = {{2x\cos (\pi x)\left[ {{{x\pi } \over 2} - \tan (\pi x)} \right]} \over {{x^4}}}$$

$$ = {{2\cos (\pi x)\left[ {{{x\pi } \over 2} - \tan (\pi x)} \right]} \over {{x^3}}}$$

Since, for maxima and minima of f(x), f'(x) = 0

$$\cos (\pi x) = 0$$ or $$\tan (\pi x) = {{\pi x} \over 2}$$, (as x > 0)

$$ \because $$ $$\cos (\pi x) \ne 0 \Rightarrow \tan (\pi x) = {{\pi x} \over 2}$$

 ![](https://app-content.cdn.examgoal.net/image/1kwwjd699/1199fd46-f669-4504-9949-e88c33b0d4a0/910799d0-5799-11ec-8b80-0bd4fbdeb87f/file-1kwwjd69a.png) 

$$ \because $$ $$f'(P_1^ - ) < 0$$ and $$f'(P_1^ + ) > 0$$

$$ \Rightarrow $$ $$x = {P_1} \in \left( {1,{3 \over 2}} \right)$$

is point of local minimum.

$$ \because $$ $$f'(P_2^ - ) > 0$$ and $$f'(P_2^ + ) < 0$$

$$ \Rightarrow x = {P_2} \in \left( {2,{5 \over 2}} \right)$$

is point of local maximum.

From the graph, for points of maxima x_{1}, x_{2}, x_{3} .... it is clear that

$${5 \over 2} - {x_1} > {9 \over 2} - {x_2} > {{13} \over 2} - {x_3} > {{17} \over 2} - {x_4}$$ .......

$$ \Rightarrow {x_{n + 1}} - {x_n} > 2$$, $$\forall \,n$$.

From the graph for points of minima y_{1}, y_{2}, y_{3} ....., it is clear that

$${3 \over 2} - {y_1} > {5 \over 2} - {x_1} > {7 \over 2} - {y_2} > {9 \over 2} - {x_2}$$ ........

$$|{x_n} - {y_n}|\, > 1$$, $$\forall \,n$$ and x_{1} > (y_{1} + 1)

And $${x_1} \in \left( {2,\,{5 \over 2}} \right)$$, $${x_2} \in \left( {4,\,{9 \over 2}} \right)$$, $${x_3} \in \left( {6,\,{{13} \over 2}} \right)$$ ..........

$$ \Rightarrow $$ $${x_n} \in \left( {2n,2n + \,{1 \over 2}} \right)$$, $$\forall \,n$$.

Hence, options (a), (b) and (d) are correct.

</details>

---

### Q255. (JEE MAIN 2018 · medium)

If $$x = \sqrt {{2^{\cos e{c^{ - 1}}}}} $$ and $$y = \sqrt {{2^{se{c^{ - 1}}t}}} \,\,\left( {\left| t \right| \ge 1} \right),$$ then $${{dy} \over {dx}}$$ is equal to :

A. $${y \over x}$$
B. $${x \over y}$$
C. $$-$$ $${y \over x}$$
D. $$-$$ $${x \over y}$$

**Answer:** C

<details><summary>Solution</summary>

x =  $$\sqrt {{2^{\cos e{c^{ - 1}}t}}} $$

$$\therefore\,\,\,\,$$ $${{dx} \over {dt}}$$ = $${1 \over {2\sqrt {{2^{\cos e{c^{ - 1}}t}}} }}$$ $$ \times $$ ($${2^{\cos e{c^{ - 1}}t}}\,.\,\log 2$$) $$ \times $$ $${{ - 1} \over {t\sqrt {{t^2} - 1} }}$$

$${{dy} \over {dt}}$$ = $${1 \over {2\sqrt {{2^{{{\sec }^{ - 1}}t}}} }}$$ $$ \times $$ $$\left( {{2^{{{\sec }^{ - 1}}t}}\log 2} \right)$$ $$ \times $$ $${1 \over {t\sqrt {{t^2} - 1} }}$$

$$\therefore\,\,\,\,$$ $${{dy} \over {dx}}$$ 

= $${{{{dy} \over {dt}}} \over {{{dx} \over {dt}}}}$$

= $${{ - \sqrt {{2^{\cos e{c^{ - 1}}t}}} } \over {\sqrt {{2^{\cos e{c^{ - 1}}t}}} }}$$ $$ \times $$ $${{{2^{{{\sec }^{ - 1}}t}}} \over {{2^{\cos e{c^{ - 1}}t}}}}$$

= $$ - \sqrt {{{{2^{{{\sec }^{ - 1}}t}}} \over {{2^{\cos e{c^{ - 1}}t}}}}} $$

= $$-$$ $${y \over x}$$

</details>

---

### Q256. (JEE MAIN 2018 · medium)

If    f(x) = sin^{-1} $$\left( {{{2 \times {3^x}} \over {1 + {9^x}}}} \right),$$ then f'$$\left( { - {1 \over 2}} \right)$$ equals :

A. $$ - \sqrt 3 {\log _e}\sqrt 3 $$
B. $$  \sqrt 3 {\log _e}\sqrt 3 $$
C. $$ - \sqrt 3 {\log _e}\, 3 $$
D. $$  \sqrt 3 {\log _e}\, 3 $$

**Answer:** B

<details><summary>Solution</summary>

Since f(x) = sin$$\left( {{{2 \times {3^x}} \over {1 + {9^x}}}} \right)$$

Suppose 3^{x} = tan t

 $$ \Rightarrow $$   f(x) = sin^{$$-$$1} $$\left( {{{2\tan t} \over {1 + {{\tan }^2}t}}} \right)$$ = sin^{$$-$$1} (sin2t) = 2t

                                         = 2tan^{$$-$$1} (3x)

So, f'(x) = $${2 \over {1 + {{\left( {{3^x}} \right)}^2}}} \times {3^x}.{\log _e}3$$

$$ \therefore $$   f '$$\left( { - {1 \over 2}} \right)$$ = $${2 \over {1 + {{\left( {{3^{ - {1 \over 2}}}} \right)}^2}}} \times {3^{ - {1 \over 2}}}$$ . log_{e} 3

=  $${1 \over 2} \times \sqrt 3  \times {\log _e}3$$   =  $$\sqrt 3  \times {\log _e}\sqrt 3 $$

</details>

---

### Q257. (JEE MAIN 2018 · medium)

If $$f\left( x \right) = \left| {\matrix{
   {\cos x} & x & 1  \cr 
   {2\sin x} & {{x^2}} & {2x}  \cr 
   {\tan x} & x & 1  \cr 

 } } \right|,$$ then $$\mathop {\lim }\limits_{x \to 0} {{f'\left( x \right)} \over x}$$

A. does not exist.
B. exists and is equal to 2.
C. existsand is equal to 0.
D. exists and is equal to $$-$$ 2.

**Answer:** D

<details><summary>Solution</summary>

Given,

$$f\left( x \right) = \left| {\matrix{
   {\cos x} & x & 1  \cr 
   {2\sin x} & {{x^2}} & {2x}  \cr 
   {\tan x} & x & 1  \cr 

 } } \right|$$

= cosx(x^{2} - 2x^{2}) - x(2 sinx - 2x tanx) + (2x sinx - x^{2} tanx)

= x^{2} (tanx - cosx)

$$ \therefore $$ $${f^{'}}(x)$$ = 2x (tanx - cosx) + x^{2}(sec^{2}x + sinx)

$$ \therefore $$ $$\mathop {\lim }\limits_{x \to 0} {{f'\left( x \right)} \over x}$$

= $$\mathop {\lim }\limits_{x \to o} {{2x(\tan x - \cos x) + {x^2}({{\sec }^2}x + \sin x)} \over x}$$

= $$\mathop {\lim }\limits_{x \to o} \,\,2(\tan x - \cos x) + x({\sec ^2}x + \sin x)$$

= 2 (0-1) + 0

= -2

</details>

---

### Q258. (JEE MAIN 2018 · medium)

If   x^{2} + y^{2} + sin y = 4, then the value of $${{{d^2}y} \over {d{x^2}}}$$ at the point ($$-$$2,0) is :

A. $$-$$ 34
B. $$-$$ 32
C. 4
D. $$-$$ 2

**Answer:** A

<details><summary>Solution</summary>

Given, x^{2} + y^{2}  + sin y = 4

After differentiating the above equation  w.r.t.x  we get

2x + 2y $${{dy} \over {dx}}$$ + cos y $${{dy} \over {dx}}$$ = 0          . . . . (1)

$$ \Rightarrow $$  2x + (2y + cos y) $${{dy} \over {dx}}$$ = 0

$$ \Rightarrow $$  $${{dy} \over {dx}}$$ = $${{ - 2x} \over {2y + \cos y}}$$

At ($$-$$ 2, 0), $${\left( {{{dy} \over {dx}}} \right)_{\left( { - 2,0} \right)}}$$ = $${{ - 2x - 2} \over {2 \times 0 + \cos 0}}$$

$$ \Rightarrow $$  $${\left( {{{dy} \over {dx}}} \right)_{\left( { - 2,0} \right)}}$$ = $${4 \over {0 + 1}}$$

$$ \Rightarrow $$   $${\left( {{{dy} \over {dx}}} \right)_{\left( { - 2,0} \right)}}$$ = 4          . . . . .(2)

Again differentiating equation (1) w.r.t  to  x, we get 

2 + 2 $${\left( {{{dy} \over {dx}}} \right)^2}$$ + 2y$${{{d^2}y} \over {d{x^2}}}$$ $$-$$ sin y $${\left( {{{dy} \over {dx}}} \right)^2}$$ + cos y $${{{d^2}y} \over {d{x^2}}}$$ = 0

$$ \Rightarrow $$   2 + (2 $$-$$ sin y) $${\left( {{{dy} \over {dx}}} \right)^2}$$ + (2y + cos y)$${{{d^2}y} \over {d{x^2}}}$$ = 0

$$ \Rightarrow $$  (2y + cos y) $${{{d^2}y} \over {d{x^2}}}$$ = $$-$$ 2 $$-$$ (2 $$-$$ sin y)$${\left( {{{dy} \over {dx}}} \right)^2}$$

$$ \Rightarrow $$   $${{{d^2}y} \over {d{x^2}}}$$ = $${{ - 2 - \left( {2 - \sin y} \right){{\left( {{{dy} \over {dx}}} \right)}^2}} \over {2y + \cos y}}$$

So, at ($$-$$ 2, 0),

$${{{d^2}y} \over {d{x^2}}}$$  = $${{ - 2 - \left( {2 - 0} \right) \times {4^2}} \over {2 \times 0 + 1}}$$

$$ \Rightarrow $$  $${{{d^2}y} \over {d{x^2}}}$$ = $${{ - 2 - 2 \times 16} \over 1}$$

$$ \Rightarrow $$$$\,\,\,$$ $${{{d^2}y} \over {d{x^2}}}$$ = $$-$$ 34

</details>

---

### Q259. (JEE MAIN 2018 · medium)

Let M and m be respectively the absolute maximum and the absolute minimum values of the function,  f(x) = 2x^{3} $$-$$ 9x^{2} + 12x + 5 in the interval [0, 3]. Then M $$-$$m is equal to :

A. 5
B. 9
C. 4
D. 1

**Answer:** B

<details><summary>Solution</summary>

To determine the absolute maximum (M) and absolute minimum (m) of the function $ f(x) = 2x^3 - 9x^2 + 12x + 5 $ over the interval $[0, 3]$, we need to examine its critical points and endpoints.

First, we find the derivative of the function, $ f'(x) $, to locate the critical points:

$$ f'(x) = \frac{d}{dx} (2x^3 - 9x^2 + 12x + 5) = 6x^2 - 18x + 12 $$

Next, we set the derivative equal to zero to find the critical points:

$$ 6x^2 - 18x + 12 = 0 $$

Simplifying this equation by dividing by 6:

$$ x^2 - 3x + 2 = 0 $$

We solve this quadratic equation using the factorization method:

$$ (x - 1)(x - 2) = 0 $$

So, the critical points are:

$$ x = 1 \quad \text{and} \quad x = 2 $$

We now evaluate the function $ f(x) $ at the critical points and at the endpoints of the interval [0, 3]:

1. At $ x = 0 $:

$$ f(0) = 2(0)^3 - 9(0)^2 + 12(0) + 5 = 5 $$

2. At $ x = 1 $:

$$ f(1) = 2(1)^3 - 9(1)^2 + 12(1) + 5 = 2 - 9 + 12 + 5 = 10 $$

3. At $ x = 2 $:

$$ f(2) = 2(2)^3 - 9(2)^2 + 12(2) + 5 = 16 - 36 + 24 + 5 = 9 $$

4. At $ x = 3 $:

$$ f(3) = 2(3)^3 - 9(3)^2 + 12(3) + 5 = 54 - 81 + 36 + 5 = 14 $$

We now identify the absolute maximum (M) and absolute minimum (m) from the above values:

- Maximum value $ M = 14 $ at $ x = 3 $

- Minimum value $ m = 5 $ at $ x = 0 $

Thus, the difference $ M - m $ is:

$$  M - m = 14 - 5 = 9 $$

Therefore, the correct answer is:

**Option B: 9**

</details>

---

### Q260. (JEE MAIN 2018 · medium)

If the curves y^{2} = 6x, 9x^{2} + by^{2} = 16 intersect each other at right angles, then the value of b is :

A. $${9 \over 2}$$
B. 6
C. $${7 \over 2}$$
D. 4

**Answer:** A

<details><summary>Solution</summary>

When two curves intersect each other at right angle, then at the point of intersection the product of tangent of slopes = $$-1$$.

Let m_{1}, and m_{2}  are the tangent of the slope of the two curves respectively 

$$\therefore\,\,\,$$ m_{1} m_{2}  = $$-$$ 1.

Now let they intersect at point (x_{1}, y_{1})

$$\therefore\,\,\,$$ $$y_1^2 = 6x,$$ and $$9x_1^2 + b\,y_1^2 = 16$$

y^{2} = 6x

$$ \Rightarrow \,\,\,\,2y{{dy} \over {dx}} = 6$$

$$ \Rightarrow \,\,\,\,{{dy} \over {dx}} = {3 \over y}$$

$$\therefore\,\,\,$$  $${\left( {{{dy} \over {dx}}} \right)_{\left( {{x_1},{y_1}} \right)}} = {3 \over {{y_1}}} = {m_1}$$

9x^{2} + by^{2} = 16

$$ = 18x + 2by{{dy} \over {dx}} = O$$

$$ \Rightarrow \,\,\,\,{\left( {{{dy} \over {dx}}} \right)_{({x_1},{y_1})}} =  - {{9{x_1}} \over {b{y_1}}} = {m_2}$$

As m_{1} m_{2} = $$-$$1

$$\therefore\,\,\,$$ $${3 \over {y{}_1}} \times  - {{9{x_1}} \over {b{y_1}}} =  - 1$$

$$ \Rightarrow \,\,\,\,27{x_1} = by_1^2$$

$$ \Rightarrow \,\,\,\,\,27{x_1} = b.6{x_1}$$ $$\,\,\,$$ [as $$y_1^2 = 6{x_1}\,]$$

$$ \Rightarrow \,\,\,\,b = {{27} \over 6} = {9 \over 2}$$

</details>

---

### Q261. (JEE MAIN 2018 · medium)

Let $$f\left( x \right) = {x^2} + {1 \over {{x^2}}}$$ and $$g\left( x \right) = x - {1 \over x}$$,

$$x \in R - \left\{ { - 1,0,1} \right\}$$. 

If $$h\left( x \right) = {{f\left( x \right)} \over {g\left( x \right)}}$$, then the local minimum value of h(x) is

A. $$2\sqrt 2 $$
B. 3
C. -3
D. $$-2\sqrt 2 $$

**Answer:** A

<details><summary>Solution</summary>

Given $$f\left( x \right) = {x^2} + {1 \over {{x^2}}}$$ and $$g\left( x \right) = x - {1 \over x}$$

As $$h\left( x \right) = {{f\left( x \right)} \over {g\left( x \right)}}$$

= $${{{x^2} + {1 \over {{x^2}}}} \over {x - {1 \over x}}}$$

= $${{{{\left( {x - {1 \over x}} \right)}^2} + 2.x.{1 \over x}} \over {x - {1 \over x}}}$$

= $${{{{\left( {x - {1 \over x}} \right)}^2} + 2} \over {x - {1 \over x}}}$$

Let $${x - {1 \over x} = t}$$

So $$f\left( t \right) = {{{t^2} + 2} \over t}$$ = $$t + {2 \over t}$$

then $$f'\left( t \right) = 1 - {2 \over {{t^2}}}$$

At maximum or minimum $$f'\left( t \right) = 0$$.

$$\therefore$$ $$1 - {2 \over {{t^2}}} = 0$$

$$ \Rightarrow t =  \pm \sqrt 2 $$

Now we need to find $$f''\left( t \right)$$ which will tell at which point among $$ + \sqrt 2 $$ and $$ - \sqrt 2 $$ will be maximum and minimum.

$$f''\left( t \right) =  + {4 \over {{t^3}}}$$

So when $$t =  + \sqrt 2 $$, then $$f''\left( t \right) =  + {4 \over {{{\left( {\sqrt 2 } \right)}^3}}}$$ = $$ + \sqrt 2 $$

As $$f''\left( t \right) > 0$$ when $$t =  + \sqrt 2 $$ then at $$t =  + \sqrt 2 $$ the function $$f\left( t \right)$$ will be minimum.

Min of $$f\left( t \right) = {{{{\left( {\sqrt 2 } \right)}^2} + 2} \over {\sqrt 2 }}$$ = $${4 \over {\sqrt 2 }}$$ = $$2\sqrt 2 $$

So local minimum of $$f\left( t \right)$$ = $$2\sqrt 2 $$

</details>

---

### Q262. (JEE MAIN 2018 · medium)

If a right circular cone, having maximum volume, is inscribed in a sphere of radius 3 cm, then the curved surface area (in cm^{2}) of this cone is :

A. $$6\sqrt 2 \pi $$
B. $$6\sqrt 3 \pi $$
C. $$8\sqrt 2 \pi $$
D. $$8\sqrt 3 \pi $$

**Answer:** D

<details><summary>Solution</summary>

Sphere of radius r = 3 cm

Let b, h be base radius and height of cone respectively.

So, volume of cone = $${1 \over 2}$$ $$\pi $$b^{2}h

![](https://imagex.cdn.examgoal.net/VHGEMBIE8bQ9Hvcjo/qRcwZNM1ySPUQKDfIB3jCDH0dwnq9/NQzVfi4HBmwdPq2QZ6OwBX/image.png)

In right $$\Delta $$ABC by Pythagoras theorem

(h $$-$$ r)^{2} + b^{2} = r^{2}

$$ \Rightarrow $$ b^{2} = r^{2} $$-$$ (h $$-$$ r)^{2} = r^{2} $$-$$ (h^{2} $$-$$ 2hr + r^{2}) = 2hr $$-$$ h^{2}

$$\therefore\,\,\,$$ Volume (v) = $${1 \over 3}$$ $$\pi $$h[2hr $$-$$ h^{2}] = $${1 \over 3}$$ [ 2h^{2}r $$-$$ h^{3}]

$${{dv} \over {dh}}$$ = $${1 \over 3}$$ [4hr $$-$$ 3h^{2}] = 0 

$$ \Rightarrow $$ h (4r $$-$$ 3h) = 0

$${{{d^2}v} \over {d{h^2}}}$$ = $${1 \over 3}$$ [4r $$-$$ 6h]

At h = $${{4r} \over 3}$$, $${{{d^2}y} \over {d{h^2}}}$$ = $${1 \over 3}$$ $$\left[ {4r - {{4r} \over 3} \times 6} \right] = {1 \over 3}\left[ {4r - 8r} \right] < 0$$

$$ \Rightarrow $$ maximum volume cours at h = $${{4r} \over 3}$$ = $${4 \over 3}$$ $$ \times $$ 3 = 4 cm

As from (1),

(h $$-$$ r)^{2} + b^{2} = r^{2}

$$ \Rightarrow $$ b^{2} = 2hr $$-$$ h^{2} = 2.$${{4r} \over 3}$$ r $$-$$ $${{16{r^2}} \over 9}$$ = $${{8{r^2}} \over 3}$$ $$-$$ $${{16{r^2}} \over 9}$$

= $${{\left( {24 - 16} \right){r^2}} \over 9}$$ = $${{8{r^2}} \over 9}$$

$$ \Rightarrow $$ b = $${{2\sqrt 2 } \over 3}$$ r = 2 $$\sqrt 2 \,\,m$$

Therefore curved surface area = $$\pi bl$$

= $$\pi $$b$$\sqrt {{h^2} + {r^2}} $$ = $$\pi $$2$$\sqrt 2 $$ $$\sqrt {{4^2} + 8} $$ = 8$$\sqrt 3 $$$$\pi $$ cm^{2}

</details>

---

### Q263. (JEE MAIN 2018 · medium)

If $$\beta $$ is one of the angles between the normals to the ellipse, x^{2} + 3y^{2} = 9 at the points (3 cos $$\theta $$, $$\sqrt 3 \sin \theta $$)  and ($$-$$ 3 sin $$\theta $$, $$\sqrt 3 \,\cos \theta $$); $$\theta  \in \left( {0,{\pi  \over 2}} \right);$$ then $${{2\,\cot \beta } \over {\sin 2\theta }}$$ is equal to :

A. $${2 \over {\sqrt 3 }}$$
B. $${1 \over {\sqrt 3 }}$$
C. $$\sqrt 2 $$
D. $${{\sqrt 3 } \over 4}$$

**Answer:** A

<details><summary>Solution</summary>

Since,  x^{2} + 3y^{2} = 9

$$ \Rightarrow $$ 2x + 6y $${{dy} \over {dx}}$$ = 0

$$ \Rightarrow $$ $${{dy} \over {dx}}$$ = $${{ - x} \over {3y}}$$

Slope of normal is $$-$$ $${{dx} \over {dy}}$$ = $${{3y} \over x}$$

$$ \Rightarrow $$ $${\left( { - {{dx} \over {dy}}} \right)_{\left( {3\cos \theta ,\sqrt 3 \sin \theta } \right)}}$$ 

        = $${{3\sqrt 3 \sin \theta } \over {3\cos \theta }}$$ = $$\sqrt 3 \tan \theta $$ = m_{1} 

&   $${\left( { - {{dx} \over {dy}}} \right)_{\left( { - 3\sin \theta ,\sqrt 3 \cos \theta } \right)}}$$

        = $${{3\sqrt 3 \cos \theta } \over { - 3\sin \theta }}$$ = $$ - \sqrt 3 \cot \theta $$ = m_{2}

As, $$\beta $$ is the angle between the normals to the given ellipse then

tan$$\beta $$ = $$\left| {{{{m_1} - {m_2}} \over {1 + {m_1}{m_2}}}} \right|$$

= $$\left| {{{\sqrt 3 \tan \theta  + \sqrt 3 \cot \theta } \over {1 - 3\tan \theta \cot \theta }}} \right|$$ = $$\left| {{{\sqrt 3 \tan \theta  + \sqrt 3 \cot \theta } \over {1 - 3}}} \right|$$

So, tan $$\beta $$ = $${{\sqrt 3 } \over 2}$$ $$\left| {\tan \theta  + \cot \theta } \right|$$

$$ \Rightarrow $$ $${1 \over {\cot \beta }} = {{\sqrt 3 } \over 2}\left| {{{\sin \theta } \over {\cos \theta }} + {{\cos \theta } \over {\sin \theta }}} \right|$$

$$ \Rightarrow $$ $${1 \over {\cot \beta }} = {{\sqrt 3 } \over 2}$$ $$\left| {{1 \over {\sin \theta \cos \theta }}} \right|$$

$$ \Rightarrow $$ $${1 \over {\cot \beta }} = {{\sqrt 3 } \over {\sin 2\theta }}$$

$$ \Rightarrow $$ $${{2\cot \beta } \over {\sin 2\theta }}$$ = $${2 \over {\sqrt 3 }}$$

</details>

---

### Q264. (JEE ADVANCED 2018 · medium)

For each positive integer n, let 

$${y_n} = {1 \over n}(n + 1)(n + 2)...{(n + n)^{{1 \over n}}}$$.

 For x$$ \in $$R, let [x] be the greatest integer less than or equal to x. If $$\mathop {\lim }\limits_{n \to \infty } {y_n} = L$$, then the value of [L] is ..............


**Answer:** 1

<details><summary>Solution</summary>

We have,

$${y_n} = {1 \over n}(n + 1)(n + 2)...{(n + n)^{1/n}}$$ and $$\mathop {\lim }\limits_{n \to \infty } {y_n} = L$$

$$ \Rightarrow L = \mathop {\lim }\limits_{n \to \infty } {1 \over n}{[(n + 1)(n + 2)(n + 3)...(n + n)]^{1/n}}$$

$$ \Rightarrow L = \mathop {\lim }\limits_{n \to \infty } {\left[ {\left( {1 + {1 \over n}} \right)\left( {1 + {2 \over n}} \right)\left( {1 + {3 \over n}} \right)...\left( {1 + {n \over n}} \right)} \right]^{{1 \over n}}}$$

$$ \Rightarrow \log L = \mathop {\lim }\limits_{n \to \infty } {1 \over n}\left[ {\log \left( {1 + {1 \over n}} \right) + \log \left( {1 + {2 \over n}} \right)...\log \left( {1 + {n \over n}} \right)} \right]$$

$$ \Rightarrow \log L = \mathop {\lim }\limits_{n \to \infty } {1 \over n}\sum\limits_{r = 1}^n {\log \left( {1 + {r \over n}} \right)} $$

$$ \Rightarrow \log L = \int_0^1 {_{II}^1 \times \mathop {\log }\limits_I } (1 + x)\,dx$$

$$ \Rightarrow \log L = (x.\log (1 + x)_0^1 - \int_0^1 {\left[ {{d \over {dx}}(\log (1 + x)\int {dx} } \right]} dx$$

[by using integration by parts]

$$ \Rightarrow \log L = [x\log (1 + x)]_0^1 - \int_0^1 {{x \over {1 + x}}} dx$$

$$ \Rightarrow \log L = \log 2 - \int_0^1 {\left( {{{x + 1} \over {x + 1}} - {1 \over {x + 1}}} \right)} dx$$

$$ \Rightarrow \log L = \log 2 - [x]_0^1 + [\log (x + 1)]_0^1$$

$$ \Rightarrow \log L = \log 2 - 1 + \log 2 - 0$$

$$ \Rightarrow \log L = \log 4 - \log e = \log {4 \over e}$$

$$ \Rightarrow L = {4 \over e}$$

$$ \Rightarrow [L] = \left[ {{4 \over e}} \right] = 1$$

</details>

---

### Q265. (JEE MAIN 2017 · hard)

Let f be a polynomial function such that

f (3x) = f ' (x) . f '' (x),  for all x $$ \in $$ **R**. Then :

A. f (2) + f ' (2) = 28
B. f '' (2) $$-$$ f ' (2) = 0
C. f '' (2) $$-$$ f (2) = 4
D. f (2) $$-$$ f ' (2) + f '' (2) = 10

**Answer:** B

<details><summary>Solution</summary>

Let $$f(x) = {a_0}{x^n} + {a_1}{x^{n - 1}} + {a_2}{x^{n - 1}} + \,\,....\,\, + {a_{n - 1}}x + {a_n}$$

$$f'(x) = {a_0}n{x^{n - 1}} + {a_1}(n - 1){x^{n - 2}} + \,\,.....\,\, + {a_{n - 1}}$$

$$f''(x) = {a_0}n(n - 1){x^{n - 2}} + {a_1}(n - 1)(n - 2){x^{n - 3}} + \,\,....\,\, + {a_{n - 2}}$$

Now,

$$f(3x) = {3^n}{a_0}{x^n} + {3^{n - 1}}{a_1}{x^{n - 1}} + {3^{n - 2}}{a_2}{x^{n - 2}} + \,\,....\,\, + 3{a_{n - 1}} + {a_n}$$

$$f'(x)\,.\,f''(x) = [{a_0}n{x^{n - 1}} + {a_1}(n - 1){x^{n - 2}} + \,\,....\,\, + {a_{n - 1}}]$$

$$[{a_0}n(n - 1){x^{n - 2}} + {a_1}(n - 1)(n - 2){x^{n - 3}} + \,\,....\,\, + {a_{n - 2}}]$$

Comparing highest powers of x, we get

$${3^n}{a_0}{x_n} = a_0^2(n - 1){x^{n - 1 + n - 2}} = a_0^2{n^2}(n - 1){x^{2n - 3}}$$

Therefore, $$2n - 3 = n$$

$$\Rightarrow$$ n = 3 and $${3^n}{a_0} = a_0^2{n^2}(n - 1)$$

$$ \Rightarrow {a_0} = 27 = {3 \over 2}$$

Therefore, $$f(x) = {3 \over 2}{x^3} + {a_1}{x^2} + {a_2}x + {a_3}$$

$$f'(x) = {9 \over 2}{x^2} + 2{a_1}x + {a_2}$$

$$f''(x) = 9x + 2{a_1}$$

$$f(3x) = {{81} \over 2}{x^3} + 9{a_1}{x^2} + 3{a_2}x + {a_3}$$

Now, $$f(3x) = f'(x)\,.\,f''(x)$$

$$ \Rightarrow {{81} \over 2}{x^3} + 9{a_1}{x^2} + 3{a_2}x + {a_3}$$

$$ \Rightarrow \left( {{9 \over 2}{x^2} + 2{a_1}x + {a_2}} \right)(9x + 2{a_1})$$

$$ \Rightarrow {{81} \over 2}{x^3} + 9{a_1}{x^2} + 3{a_2}x + {a_3} = {{81} \over 2}{x^3} + [9{a_1} + 18{a_1}]{x^2} + [4a_1^2 + 9{a_2}]x + 2{a_1}{a_2}$$

Comparing the coefficients, we get

$$9{a_1} = 27{a_1}$$

$$ \Rightarrow {a_1} = 0,\,3{a_2} = 4a_1^2 + 9{a_2} = 9{a_2}$$

$$ \Rightarrow {a_2} = 0$$

Therefore, $$f(x) = {3 \over 2}{x^3}$$

$$f'(x) = {9 \over 2}{x^2}$$

$$f''(x) = 9x$$

Hence, $$f''(2) - f'(x) = 18 - 18 = 0$$

</details>

---

### Q266. (JEE MAIN 2017 · hard)

If y = $${\left[ {x + \sqrt {{x^2} - 1} } \right]^{15}} + {\left[ {x - \sqrt {{x^2} - 1} } \right]^{15}},$$

 then (x^{2} $$-$$ 1) $${{{d^2}y} \over {d{x^2}}} + x{{dy} \over {dx}}$$ is equal to :

A. 125 y
B. 124 y^{2}
C. 225 y^{2}
D. 225 y

**Answer:** D

<details><summary>Solution</summary>

The given equation is

$$y = {({x^2} + \sqrt {{x^2} - 1} )^{15}} + {(x - \sqrt {{x^2} - 1} )^{15}}$$

Differentiating w.r.t. x, we get

$${{dy} \over {dx}} = 15{(x + \sqrt {{x^2} - 1} )^{14}}\left( {1 + {{1(2x)} \over {2\sqrt {{x^2} - 1} }}} \right) + 15{(x - \sqrt {{x^2} - 1} )^{14}}\left( {1 - {{1(2x)} \over {2\sqrt {{x^2} - 1} }}} \right)$$

Here, we have used the standard differentiatials

$${d \over {dx}}{x^n} = n\,{x^{n - 1}}$$

That is, $${d \over {dx}}(\sqrt {f(x)} ) = {1 \over {2\sqrt {f(x)} }} \times {d \over {dx}}(f(x))$$

Therefore

$${{dy} \over {dx}} = {{15{{(x + \sqrt {{x^2} - 1} )}^{14}}(\sqrt {{x^2} - 1}  + x)} \over {\sqrt {{x^2} - 1} }} + {{15{{(x - \sqrt {{x^2} - 1} )}^{14}}(\sqrt {{x^2} - 1}  - x)} \over {\sqrt {{x^2} - 1} }}$$

$$ \Rightarrow \sqrt {{x^2} - 1} {{dy} \over {dx}} = 15{(x + \sqrt {{x^2} - 1} )^{15}} - 15{(x - \sqrt {{x^2} - 1} )^{15}}$$

Differentiating w.r.t. x, we get

$${{1(2x)} \over {2\sqrt {{x^2} + 1} }}{{dy} \over {dx}} + \sqrt {{x^2} - 1} {{{d^2}y} \over {d{x^2}}} = 15 \times 15{(x + \sqrt {{x^2} - 1} )^{14}}\left( {1 + {{1(2x)} \over {2\sqrt {{x^2} - 1} }}} \right) - 15 \times 15{(x - \sqrt {{x^2} - 1} )^{14}}\left( {{{1 - 1(2x)} \over {2\sqrt {{x^2} - 1} }}} \right)$$

$$ \Rightarrow {x \over {\sqrt {{x^2} - 1} }}{{dy} \over {dx}} + \sqrt {{x^2} - 1} {{{d^2}y} \over {d{x^2}}} = 225{(x + \sqrt {{x^2} - 1} )^{14}}{{(\sqrt {{x^2} - 1}  + x)} \over {\sqrt {{x^2} - 1} }} - {{225{{(x - \sqrt {{x^2} - 1} )}^{14}}(\sqrt {{x^2} - 1}  - x)} \over {\sqrt {{x^2} - 1} }}$$

$$ \Rightarrow \sqrt {{x^2} - 1} \left[ {{x \over {\sqrt {{x^2} - 1} }}{{dy} \over {dx}} + \sqrt {{x^2} - 1} {{{d^2}y} \over {d{x^2}}}} \right] = 225{(x + \sqrt {{x^2} - 1} )^{15}} + 225{(x - \sqrt {{x^2} - 1} )^{15}}$$

$$ \Rightarrow x{{dy} \over {dx}} + ({x^2} - 1){{{d^2}y} \over {d{x^2}}} = 225\left[ {{{(x + \sqrt {{x^2} - 1} )}^{15}} + {{(x - \sqrt {{x^2} - 1} )}^{15}}} \right]$$

Substituting $${(x + \sqrt {{x^2} - 1} )^{15}} + {(x - \sqrt {{x^2} - 1} )^{15}} = y$$, we get

$$({x^2} - 1){{{d^2}y} \over {d{x^2}}} + {{x\,dy} \over {dx}} = 225y$$

</details>

---

### Q267. (JEE MAIN 2017 · medium)

If for $$x \in \left( {0,{1 \over 4}} \right)$$, the derivatives of

$${\tan ^{ - 1}}\left( {{{6x\sqrt x } \over {1 - 9{x^3}}}} \right)$$ is $$\sqrt x .g\left( x \right)$$, then $$g\left( x \right)$$ equals

A. $${{{3x\sqrt x } \over {1 - 9{x^3}}}}$$
B. $${{{3x} \over {1 - 9{x^3}}}}$$
C. $${{3 \over {1 + 9{x^3}}}}$$
D. $${{9 \over {1 + 9{x^3}}}}$$

**Answer:** D

<details><summary>Solution</summary>

Let y = $${\tan ^{ - 1}}\left( {{{6x\sqrt x } \over {1 - 9{x^3}}}} \right)$$

= $${\tan ^{ - 1}}\left[ {{{2.\left( {3{x^{{3 \over 2}}}} \right)} \over {1 - {{\left( {3{x^{{3 \over 2}}}} \right)}^2}}}} \right]$$

= 2$${\tan ^{ - 1}}\left( {3{x^{{3 \over 2}}}} \right)$$

$$ \therefore $$ $${{dy} \over {dx}} = 2.{1 \over {1 + {{\left( {3{x^{{3 \over 2}}}} \right)}^2}}}.3 \times {3 \over 2}{\left( x \right)^{{1 \over 2}}}$$

= $${9 \over {1 + 9{x^3}}}.\sqrt x $$

$$ \therefore $$ g(x) = $${9 \over {1 + 9{x^3}}}$$

</details>

---

### Q268. (JEE MAIN 2017 · easy)

The function f defined by

f(x) = x^{3} $$-$$ 3x^{2} + 5x + 7 , is :

A. increasing in **R**.
B. decreasing in **R**.
C. decreasing in  (0, $$\infty $$) and increasing in ($$-$$ $$\infty $$, 0)
D. increasing in  (0, $$\infty $$) and decreasing in ($$-$$ $$\infty $$, 0)

**Answer:** A

<details><summary>Solution</summary>

The given function is

$$f(x) = {x^2} - 3{x^2} + 5x + 7$$

$$f'(x) = 3{x^2} - 6x + 5$$

The discriminant of the above quadratic equation is

$$\Delta  = 36 - 4(3)(5) = 36 - 60 Therefore, $$f'(x) > 0\,\forall x \in {R^ + }$$

Also, $$f'(x) > 0\,\forall x \in {R^ - }$$

Therefore, the given function f is increasing in R.

</details>

---

### Q269. (JEE MAIN 2017 · medium)

A tangent to the curve, y = f(x) at P(x, y) meets x-axis at A and y-axis at B. If AP : BP = 1 : 3 and f(1) = 1, then the curve also passes through the point :

A. $$\left( {{1 \over 3},24} \right)$$
B. $$\left( {{1 \over 2},4} \right)$$
C. $$\left( {2,{1 \over 8}} \right)$$
D. $$\left( {3,{1 \over 28}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

We have

$${{(y - {y_2})} \over {(x - {x_1})}} = f'({x_1})$$

$$ \Rightarrow y - {y_1} = f'({x_1})(x - {x_1})$$

$$\bullet$$ When y = 0: $${{ - {y_1}} \over {f'({x_1})}} = x - {x_1}$$

$$ \Rightarrow x = {x_1} - {{{y_1}} \over {f'({x_1})}}$$

Therefore, point A is $$A\left( {{x_1} - {{{y_1}} \over {f'({x_1})}},0} \right)$$

$$\bullet$$ When x = 0: $$y - {y_1} = f'(x)\,.\,( - {x_1})$$

$$ \Rightarrow y = {y_1} - {x_1}f'({x_1})$$

Therefore, point B is $$B(0,{y_1} - {x_1}f'({x_1}))$$

Point P divides AB in the ratio 1 : 3.

$${x_1} = {{\left[ {3\left( {{x_1} - {{{y_1}} \over {f'({x_1})}}} \right)} \right]} \over 4}$$

$${y_1} = {{{y_1} - {x_1}f'({x_1})} \over 4}$$

Therefore, $$4{y_1} = {y_1} - {x_1}f'({x_1})$$

$$ \Rightarrow f'({x_1}) = {{ - 3{y_1}} \over {{x_1}}} \Rightarrow f'(x) = {{ - 3y} \over x}$$

Now, $${{dy} \over {dx}} = {{ - 3y} \over x} \Rightarrow {{dy} \over y} = {{ - 3dx} \over x}$$

On integrating, we get

$$\ln y =  - 3\ln x + C \Rightarrow y = k{x^{ - 3}}$$

$$y(1) = 1 \Rightarrow k = 1$$

$$y = {1 \over {{x^3}}}$$

When we substitute the values from the given options, only option (c) satisfies the above equation.

</details>

---

### Q270. (JEE MAIN 2017 · medium)

The tangent at the point (2, $$-$$2) to the curve, x^{2}y^{2} $$-$$ 2x = 4(1 $$-$$ y) **does not** pass through the point :

A. $$\left( {4,{1 \over 3}} \right)$$
B. (8, 5)
C. ($$-$$4, $$-$$9)
D. ($$-$$2, $$-$$7)

**Answer:** D

<details><summary>Solution</summary>

As,    $${{dy} \over {dx}}$$ = $$-$$ $$\left[ {{{{{\delta f} \over {\delta x}}} \over {{{\delta f} \over {\delta y}}}}} \right]$$

$${{{\delta f} \over {\delta x}}}$$ = y^{2} $$ \times $$2x $$-$$ 2

$${{{\delta f} \over {\delta y}}}$$ = x^{2} $$ \times $$ 2y + 4

$$\therefore\,\,\,$$ $${{dy} \over {dx}}$$ = $$-$$ $$\left( {{{2x{y^2} - 2} \over {2{x^2}y + 4}}} \right)$$

$${\left[ {{{dy} \over {dx}}} \right]_{(2, - 2)}}$$ = $$-$$ $$\left( {{{2 \times 2 \times 4 - 2} \over {2 \times 4 \times ( - 2) + 4}}} \right)$$ = $$-$$ $$\left( {{{14} \over { - 12}}} \right)$$ = $${7 \over 6}$$

$$\therefore\,\,\,$$ Slope of tangent to the curve = $${7 \over 6}$$

Equation of tangent passes through (2, $$-$$ 2) is 

y + 2 = $${7 \over 6}$$ (x $$-$$ 2)

$$ \Rightarrow $$$$\,\,\,$$ 7x $$-$$ 6y = 26 . . . . .(1)

Now put each option in equation (1) and see which one does not satisfy the equation. 

By verifying each points you can see ($$-$$ 2,  $$-$$ 7) does not satisfy the  equation.

</details>

---

### Q271. (JEE MAIN 2017 · medium)

The normal to the curve y(x – 2)(x – 3) = x + 6 at the point where the curve intersects the y-axis passes
through the point :

A. $$\left( {{1 \over 2},{1 \over 2}} \right)$$
B. $$\left( {{1 \over 2}, - {1 \over 3}} \right)$$
C. $$\left( {{1 \over 2},{1 \over 3}} \right)$$
D. $$\left( { - {1 \over 2}, - {1 \over 3}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Given $$y = {{x + 6} \over {\left( {x - 2} \right)\left( {x - 2} \right)}}$$

At y-axis, x = 0 $$ \Rightarrow $$ y = 1

On differentiating, we get

$${{dy} \over {dx}} = {{\left( {{x^2} - 5x + 6} \right)\left( 1 \right) - \left( {x + 6} \right)\left( {2x - 5} \right)} \over {{{\left( {{x^2} - 5x + 6} \right)}^2}}}$$

$${{dy} \over {dx}} = 1$$ at point (0, 1)

$$ \therefore $$ Slope of normal = – 1

Now equation of normal is y – 1 = –1 (x – 0)

$$ \Rightarrow $$ y – 1 = – x

x + y = 1 ......(1)

By checking each option you can see point $$\left( {{1 \over 2},{1 \over 2}} \right)$$ satisfy equation (1).

</details>

---

### Q272. (JEE MAIN 2017 · medium)

Twenty meters of wire is available for fencing off a flower-bed in the form of a circular sector. Then the
maximum area (in sq. m) of the flower-bed, is :

A. 10
B. 25
C. 30
D. 12.5

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek2z2igf6/74e74784-5ed5-496c-a00d-c266f6493ae4/85500820-070f-11ea-a7bc-b7b08ce8d541/file-7kejek2z2igf7-281w.jpg)
We have

Total length = r + r + r$$\theta $$ = 20

$$ \Rightarrow $$ 2r + r$$\theta $$ = 20

$$ \Rightarrow $$ $$\theta  = {{20 - 2r} \over r}$$ .......(1)

A = Area = $${\theta  \over {2\pi }} \times \pi {r^2}$$ = $${1 \over 2}{r^2}\theta $$ = $${1 \over 2}{r^2}\left( {{{20 - 2r} \over r}} \right)$$

$$ \Rightarrow $$ A = 10r – r^{2}

For A to be maximum

$${{dA} \over {dr}} = 0$$

$$ \Rightarrow $$ 10 – 2r = 0

$$ \Rightarrow $$ r = 5

$${{{d^2}A} \over {d{r^2}}} =  - 2 < 0$$

$$ \therefore $$ For r = 5, A is maximum
From (1)

$${\theta  = {{20 - 2\left( 5 \right)} \over r}}$$ = 2

A = $${2 \over {2\pi }} \times \pi {\left( 5 \right)^2}$$ = 25 sq. m

</details>

---

### Q273. (JEE ADVANCED 2017 · hard)

Which of the following options is the only INCORRECT combination?

A. (I) (iii) (P)
B. (II) (iv) (Q)
C. (II) (ii) (P)
D. (III) (i) (R)

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = x + \ln x - x\ln x$$

$$f(1) = 1 > 0$$

$$f({e^2}) = {e^2} + 2 - 2{e^2} = 2 - {e^2} < 0$$

$$ \Rightarrow f(x) = 0$$ for some $$x \in (1,\,{e^2})$$

$$ \therefore $$ I is correct.

$$f'(x) = 1 + {1 \over x} - \ln x - 1$$

$$ = {1 \over x} - \ln x$$

$$f'(x) > 0$$ for (0, 1)

$$f'(x) < 0$$ for $$(e,\infty )$$

$$ \therefore $$ P and Q are correct, II is correct, III is incorrect.

$$f''(x) = {{ - 1} \over {{x^2}}} - {1 \over x}$$

$$f''(x) < 0$$ for $$(0,\infty )$$

$$ \therefore $$ S, is correct, R is incorrect.

IV is incorrect.

$$\mathop {\lim }\limits_{x \to \infty } f(x) =  - \infty $$

$$\mathop {\lim }\limits_{x \to \infty } f'(x) =  - \infty $$

$$\mathop {\lim }\limits_{x \to \infty } f''(x) = 0$$

$$ \therefore $$ ii, iii, iv are correct.

</details>

---

### Q274. (JEE ADVANCED 2017 · hard)

Which of the following options is the only CORRECT combination?

A. (I) (ii) (R)
B. (III) (iv) (P)
C. (II) (iii) (S)
D. (IV) (i) (S)

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = x + \ln x - x\ln x$$

$$f(1) = 1 > 0$$

$$f({e^2}) = {e^2} + 2 - 2{e^2} = 2 - {e^2} < 0$$

$$ \Rightarrow f(x) = 0$$ for some $$x \in (1,\,{e^2})$$

$$ \therefore $$ I is correct.

$$f'(x) = 1 + {1 \over x} - \ln x - 1$$

$$ = {1 \over x} - \ln x$$

$$f'(x) > 0$$ for (0, 1)

$$f'(x) < 0$$ for $$(e,\infty )$$

$$ \therefore $$ P and Q are correct, II is correct, III is incorrect.

$$f''(x) = {{ - 1} \over {{x^2}}} - {1 \over x}$$

$$f''(x) < 0$$ for $$(0,\infty )$$

$$ \therefore $$ S, is correct, R is incorrect.

IV is incorrect.

$$\mathop {\lim }\limits_{x \to \infty } f(x) =  - \infty $$

$$\mathop {\lim }\limits_{x \to \infty } f'(x) =  - \infty $$

$$\mathop {\lim }\limits_{x \to \infty } f''(x) = 0$$

$$ \therefore $$ ii, iii, iv are correct.

</details>

---

### Q275. (JEE ADVANCED 2017 · hard)

Which of the following options is the only CORRECT combination?

A. (III) (iii) (R)
B. (IV) (iv) (S)
C. (II) (ii) (Q)
D. (I0 (i) (P)

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = x + \ln x - x\ln x$$

$$f(1) = 1 > 0$$

$$f({e^2}) = {e^2} + 2 - 2{e^2} = 2 - {e^2} < 0$$

$$ \Rightarrow f(x) = 0$$ for some $$x \in (1,\,{e^2})$$

$$ \therefore $$ I is correct.

$$f'(x) = 1 + {1 \over x} - \ln x - 1$$

$$ = {1 \over x} - \ln x$$

$$f'(x) > 0$$ for (0, 1)

$$f'(x) < 0$$ for $$(e,\infty )$$

$$ \therefore $$ P and Q are correct, II is correct, III is incorrect.

$$f''(x) = {{ - 1} \over {{x^2}}} - {1 \over x}$$

$$f''(x) < 0$$ for $$(0,\infty )$$

$$ \therefore $$ S, is correct, R is incorrect.

IV is incorrect.

$$\mathop {\lim }\limits_{x \to \infty } f(x) =  - \infty $$

$$\mathop {\lim }\limits_{x \to \infty } f'(x) =  - \infty $$

$$\mathop {\lim }\limits_{x \to \infty } f''(x) = 0$$

$$ \therefore $$ ii, iii, iv are correct.

</details>

---

### Q276. (JEE ADVANCED 2017 · medium)

f : R $$ \to $$ R is a differentiable function such that f'(x) > 2f(x) for all x$$ \in $$R, and f(0) = 1 then

A. f(x) > e^{2x} in (0, $$\infty $$)
B. f'(x) < e^{2x} in (0, $$\infty $$)
C. f(x) is increasing in (0, $$\infty $$)
D. f(x) is decreasing in (0, $$\infty $$)

**Answer:** A

<details><summary>Solution</summary>

$$f'(x) > 2f(x)$$

$$ \Rightarrow {{dy} \over y} > 2dx$$

$$ \Rightarrow \int_1^{f(x)} {{{dy} \over y} > 2\int_0^x {dx} } $$

$$\ln (f(x)) > 2x$$

$$ \therefore $$ $$f(x) > {e^{2x}}$$

Also, as $$f'(x) > 2f(x)$$

$$ \therefore $$ $$f'(x) > 2{c^{2x}} > 0$$

</details>

---

### Q277. (JEE ADVANCED 2017 · hard)

If $$f(x) = \left| {\matrix{
   {\cos 2x} & {\cos 2x} & {\sin 2x}  \cr 
   { - \cos x} & {\cos x} & { - \sin x}  \cr 
   {\sin x} & {\sin x} & {\cos x}  \cr 

 } } \right|$$,

then

A. f(x) attains its minimum at x = 0
B. f(x) attains its maximum at x = 0
C. f'(x) = 0 at more than three points in ($$-$$$$\pi $$, $$\pi $$)
D. f'(x) = 0 at exactly three points in ($$-$$$$\pi $$, $$\pi $$)

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = \left| {\matrix{
   {\cos 2x} & {\cos 2x} & {\sin 2x}  \cr 
   { - \cos x} & {\cos x} & { - \sin x}  \cr 
   {\sin x} & {\sin x} & {\cos x}  \cr 

 } } \right|$$

$$\cos 2x({\cos ^2}x + {\sin ^2}x) - \cos 2x( - {\cos ^2}x + {\sin ^2}x) + \sin 2x( - \sin 2x)$$

$$ = \cos 2x + \cos 4x$$

$$f'(x) =  - 2\sin 2x - 4\sin 4x$$

$$ =  - 2\sin 2x(1 + 4\cos 2x)$$

At x = 0

f'(x) = 0 and f(x) = 2

Also, f'(x) = 0 sin2x = 0 or $$\cos 2x = {{ - 1} \over 4}$$

$$ \Rightarrow x = {{n\pi } \over 2}$$ or $$\cos 2x =  - {1 \over 4}$$

</details>

---

### Q278. (JEE MAIN 2016 · medium)

Let C be a curve given by y(x) = 1 + $$\sqrt {4x - 3} ,x > {3 \over 4}.$$ If P is a point
on C, such that the tangent at P has slope $${2 \over 3}$$, then a point through which the normal at P passes, is :

A. (2, 3)
B. (4, $$-$$3)
C. (1, 7)
D. (3, $$-$$ 4),

**Answer:** C

<details><summary>Solution</summary>

Given,

y = 1 + $$\sqrt {4x - 3} $$

$$ \therefore $$   $${{dy} \over {dx}}$$ = $${1 \over {2\sqrt {4x - 3} }} \times 4 = {2 \over 3}$$

$$ \Rightarrow $$   4x $$-$$ 3 = 9

$$ \Rightarrow $$   x = 3

$$ \therefore $$   y = 1 + $$\sqrt {12 - 3} $$ = 4

$$ \therefore $$   Equation of normal at point P(3,4)

y $$-$$ 4 = $$-$$ $${3 \over 2}$$ (x $$-$$ 3)

$$ \Rightarrow $$   2y $$-$$ 8 = $$-$$ 3x + 9

$$ \Rightarrow $$    3x + 2y $$-$$ 17 = 0

</details>

---

### Q279. (JEE MAIN 2016 · medium)

Let f(x) = sin^{4}x + cos^{4} x.  Then f is an increasing function in the interval :

A. $$] 0, \frac{\pi}{4}[$$
B. $$] \frac{\pi}{4}, \frac{\pi}{2}[$$
C. $$] \frac{\pi}{2}, \frac{5 \pi}{8}[$$
D. $$] \frac{5 \pi}{8}, \frac{3 \pi}{4}[$$

**Answer:** B

<details><summary>Solution</summary>

f(x) = sin^{4}x + cos^{4}x

$$ \therefore $$   f'(x) = 4sin^{3}x cosx + 4cos^{3}x ($$-$$ sinx)

= 4sinx cosx (sin^{2}x $$-$$ cos^{2}x)

= $$-$$ 2sin2x cos2x

= $$-$$ sin4x

As, f(x) is increasing function when f'(x) > 0

$$ \Rightarrow $$    $$-$$ sin4x > 0

$$ \Rightarrow $$   sin4x < 0

$$ \therefore $$   $$\pi $$ < 4x < 2$$\pi $$

$${\pi  \over 4} < x < {\pi  \over 2}$$

$$ \therefore $$   x $$ \in $$ $$\left( {{\pi  \over 4},{\pi  \over 2}} \right)$$

</details>

---

### Q280. (JEE MAIN 2016 · medium)

The minimum distance of a point on the curve y = x^{2}−4 from the origin is :

A. $${{\sqrt {19} } \over 2}$$
B. $$\sqrt {{{15} \over 2}} $$
C. $${{\sqrt {15} } \over 2}$$
D. $$\sqrt {{{19} \over 2}} $$

**Answer:** C

<details><summary>Solution</summary>

Let point on the curve 

y = x^{2} $$-$$ 4 is ($$\alpha $$^{2}, $$\alpha $$^{2} $$-$$ 4)

$$ \therefore $$   Distance of the point ($$\alpha $$^{2}, $$\alpha $$^{2} $$-$$ 4) from origin,

D = $$\sqrt {{\alpha ^2} + {{\left( {{\alpha ^2} - 4} \right)}^2}} $$

$$ \Rightarrow $$   D^{2} = $$\alpha $$^{2} + $$\alpha $$^{4} + 16 $$-$$ 8$$\alpha $$^{2}

$$=$$ $$\alpha $$^{4} $$-$$ 7$$\alpha $$^{2} + 16

$$ \therefore $$    $${{d{D^2}} \over {d\alpha }}$$ = 4$$\alpha $$^{3} $$-$$ 14$$\alpha $$

Now, $${{d{D^2}} \over {d\alpha }}$$ = 0

$$ \Rightarrow $$   4$$\alpha $$^{3} $$-$$ 14$$\alpha $$ = 0

$$ \Rightarrow $$   2$$\alpha $$ (2$$\alpha $$^{2} $$-$$ 7) = 0

$$\alpha $$ = 0    or   $$\alpha $$^{2} = $${7 \over 2}$$

$${{{d^2}{D^2}} \over {d{\alpha ^2}}} = 12{\alpha ^2} - 14$$

$$ \therefore $$   $${\left( {{{{d^2}{D^2}} \over {d{\alpha ^2}}}} \right)_{at\,\,\alpha  = 0}} =  - 14 < 0$$

$${\left( {{{{d^2}{D^2}} \over {d{\alpha ^2}}}} \right)_{at\,\,{\alpha ^2} = {7 \over 2}}} = 28 > 0$$

$$\therefore\,\,\,$$ Distance is minimum at $$\alpha $$^{2} = $${7 \over 2}$$

$$ \therefore $$   Minimum distance 

D = $$\sqrt {{{49} \over 4} - {{49} \over 4} + 16} $$

= $${{\sqrt {15} } \over 2}$$

</details>

---

### Q281. (JEE MAIN 2016 · medium)

If the tangent at a point P, with parameter t, on the curve x = 4t^{2} + 3, y = 8t^{3}−1, t $$ \in $$ **R**, meets the curve again at a point Q, then the coordinates of Q are :

A. (t^{2} + 3, − t^{3} −1)
B. (4t^{2} + 3, − 8t^{3} −1)
C. (t^{2} + 3, t^{3} −1)
D. (16t^{2} + 3, − 64t^{3} −1)

**Answer:** A

<details><summary>Solution</summary>

Given, x = 4t^{2} + 3 and y = 8t^{3} $$-$$ 1

$$ \therefore $$   P $$ \equiv $$ (4t^{2} + 3, 8t^{3} $$-$$ 1)

$${{dx} \over {dt}} = 8t$$ and $${{dy} \over {dt}}$$ $$=$$ 24t^{2}

Slope of tangent at 

P $$=$$ $${{dy} \over {dx}}$$ $$=$$ $${{dy/dt} \over {dx/dt}}$$ $$=$$ 3t

Assume Q $$=$$ (4$$\lambda $$^{2} + 3, 8$$\lambda $$^{3} $$-$$ 1)

$$ \therefore $$   Slope of PQ $$=$$ 3t

$$ \Rightarrow $$     $${{8{\lambda ^3} - 8{t^3}} \over {4{\lambda ^2} - 4{t^2}}} = 3t$$

$$ \Rightarrow $$   $${{8\left( {\lambda  - t} \right)\left( {{\lambda ^2} + {t^2} + \lambda t} \right)} \over {4\left( {\lambda  - t} \right)\left( {\lambda  + t} \right)}} = 3t$$

$$ \Rightarrow $$    2$$\lambda $$^{2} + 2t^{2} + 2$$\lambda $$t $$=$$ 3t (t + $$\lambda $$)

$$ \Rightarrow $$    t^{2} + $$\lambda $$t $$-$$ 2$$\lambda $$^{2} = 0

$$ \Rightarrow $$   (t $$-$$ $$\lambda $$) (t + 2$$\lambda $$) $$=$$ 0

$$ \therefore $$   $$\lambda $$ $$=$$ t   or   $$\lambda $$ $$=$$ $$-$$ $${t \over 2}$$

$$ \therefore $$   Q $$=$$  (4t^{2} + 3,  8t^{3} $$-$$ 1)  Or  

Q $$=$$ $$\left( {4 \times {{\left( { - {t \over 2}} \right)}^2} + 3, - 8 \times {{{t^3}} \over 8} - 1} \right)$$

   $$=$$ (t^{2} + 3, $$-$$ t^{3} $$-$$ 1)

</details>

---

### Q282. (JEE MAIN 2016 · medium)

A wire of length $$2$$ units is cut into two parts which are bent respectively to form a square of side $$=x$$ units and a circle of radius $$=r$$ units. If the sum of the areas of the square and the circle so formed is minimum, then:

A. $$x=2r$$
B. $$2x=r$$
C. $$2x = \left( {\pi  + 4} \right)r$$
D. $$\left( {4 - \pi } \right)x = \pi \,\, r$$

**Answer:** A

<details><summary>Solution</summary>

$$4x + 2\pi r = 2$$ $$\,\,\,$$ $$ \Rightarrow 2x + \pi r = 1$$

$$S = {x^2} + \pi {r^2}$$

$$S = {\left( {{{1 - \pi r} \over 2}} \right)^2} + \pi {r^2}$$

$${{dS} \over {dr}} = 2\left( {{{1 - \pi r} \over 2}} \right)\left( {{{ - \pi } \over 2}} \right) + 2\pi r$$

$$ \Rightarrow {{ - \pi } \over 2} + {{{\pi ^2}r} \over 2} + 2\pi r = 0$$

$$ \Rightarrow r = {1 \over {\pi  + 4}}$$

$$ \Rightarrow x = {2 \over {\pi  + 4}}\,$$

$$ \Rightarrow x = 2r$$

</details>

---

### Q283. (JEE MAIN 2016 · medium)

Consider :

f $$\left( x \right) = {\tan ^{ - 1}}\left( {\sqrt {{{1 + \sin x} \over {1 - \sin x}}} } \right),x \in \left( {0,{\pi  \over 2}} \right).$$
A normal to $$y = $$ f$$\left( x \right)$$ at $$x = {\pi  \over 6}$$ also passes through the point:

A. $$\left( {{\pi  \over 6},0} \right)$$
B. $$\left( {{\pi  \over 4},0} \right)$$
C. $$(0,0)$$
D. $$\left( {0,{{2\pi } \over 3}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$$f\left( x \right) = {\tan ^{ - 1}}\left( {\sqrt {{{1 + \sin \,x} \over {1 - \sin x}}} } \right)$$ 

$$ = {\tan ^{ - 1}}\left( {\sqrt {{{{{\left( {\sin {x \over 2} + \cos {x \over 2}} \right)}^2}} \over {{{\left( {\sin {x \over x} - \cos {x \over 2}} \right)}^2}}}} } \right)$$

$$ = {\tan ^{ - 1}}\left( {{{1 + \tan {x \over 2}} \over {1 - \tan {x \over 2}}}} \right)$$

$$ = {\tan ^{ - 1}}\left( {\tan \left( {{\pi  \over 4} + {x \over 2}} \right)} \right)$$

$$ \Rightarrow y = {\pi  \over 4} + {x \over 2}$$

$$ \Rightarrow {{dy} \over {dx}} = {1 \over 2}$$

Slope of normal $$ = {{ - 1} \over {\left( {{{dy} \over {dx}}} \right)}} =  - 2$$

At $$\left( {{\pi  \over 6},{\pi  \over 4} + {\pi  \over {12}}} \right)$$

$$y - \left( {{\pi  \over 4} + {\pi  \over {12}}} \right) =  - 2\left( {x - {\pi  \over 6}} \right)$$

$$y - {{4\pi } \over {12}} =  - 2x + {{2\pi } \over 6}$$

$$y - {\pi  \over 3} =  - 2x + {\pi  \over 3}$$

$$y =  - 2x + {{2\pi } \over 3}$$ 

This equation is satisfied only by the point 

$$\left( {0,{{2\pi } \over 3}} \right)$$

</details>

---

### Q284. (JEE ADVANCED 2016 · medium)

Let $$f:\mathbb{R} \to \mathbb{R},\,g:\mathbb{R} \to \mathbb{R}$$ and $$h:\mathbb{R} \to \mathbb{R}$$ be differentiable functions such that $$f\left( x \right)= {x^3} + 3x + 2,$$ $$g\left( {f\left( x \right)} \right) = x$$ and $$h\left( {g\left( {g\left( x \right)} \right)} \right) = x$$ for all $$x \in R$$. Then

A. $$g'\left( 2 \right) = {1 \over {15}}$$
B. $$h'\left( 1 \right) = 666$$
C. $$h\left( 0 \right) = 16$$
D. $$h\left( {g\left( 3 \right)} \right) = 36$$

**Answer:** B

<details><summary>Solution</summary>

**Option (A)**: It is given that $f: \mathbb{R} \rightarrow \mathbb{R}, g: \mathbb{R} \rightarrow \mathbb{R}$ and $h: \mathbb{R} \rightarrow \mathbb{R}$ are differentiable functions.

Now, $\quad f(x)=x^3+3 x+2$

Differentiating w.r.t. to $x$, we get

$$
f^{\prime}(x)=3 x^2+3
$$

Also,
$$
g(f(x))=x
$$

Now,

$$
\begin{aligned}
& g^{\prime}(f(x)) \cdot f^{\prime}(x)=1 \\\\
& f(x)=2 \Rightarrow x^3+3 x+2=2 \\\\
& \Rightarrow x^3+3 x=0 \Rightarrow x\left(x^2+3\right)=0 \\\\
& \Rightarrow x=0
\end{aligned}
$$
Now,

$$
g^{\prime}(f(0))=\frac{1}{f^{\prime}(0)} \Rightarrow g^{\prime}(2)=\frac{1}{3}
$$

Hence, option (A) is incorrect.

**Option (B)**: For all $x \in \mathbb{R}$ :

$$
\begin{aligned}
& h(g(g(f(x)))=x \\\\
& h(g(g(x)))=x \\\\
& \text { Now, } \quad x \rightarrow f(x) \Rightarrow h(g(g(f(x)))=f(x) \\\\
& \Rightarrow \quad h(g(x))=f(x) \\\\
& \Rightarrow \quad h^{\prime}(g(x)) \cdot g^{\prime}(x)=f^{\prime}(x)=3 x^2+3~~...(1)
\end{aligned}
$$

For all $x \in \mathbb{R}: g(f(x))=x$

Now, $\quad x=1 \Rightarrow g(f(1))=1 \Rightarrow g(6)=1 \quad[\because f(1)=6]$

Substituting $x=6$ in Eq. (1), we get

$$
h^{\prime}(g(6)) \cdot g^{\prime}(6)=3\left(6^2\right)+3=111
$$

Therefore,

$$
h^{\prime}(1)=\frac{111}{g^{\prime}(6)} \quad\left(g^{\prime}(6)=\frac{1}{f^{\prime}(1)}\right)
$$

That is, $h^{\prime}(1)=111 \cdot f^{\prime}(x)=111 \times(3+3)=666$

Hence, option (B) is correct.

**Option (C)**: $h(g(g(x)))=x$.

For $g(g(x))=0$, we have

$$
\begin{array}{ll} 
& g(x)=g^{-1}(0)=2 \\\\
\Rightarrow & x=g^{-1}(2)=f(2)=16 \\\\
\Rightarrow & h(0)=16
\end{array}
$$

Hence, option (C) is correct.

**Option (D)**: Here, $g(g(x))=g(3)$ which implies that

$$
g(x)=3 \Rightarrow x=g^{-1}(3)=f(3)=38
$$

Hence, option (D) is incorrect.

</details>

---

### Q285. (JEE ADVANCED 2016 · medium)

The least value of a $$ \in R$$ for which $$4a{x^2} + {1 \over x} \ge 1,$$, for all $$x>0$$. is

A. $${1 \over {64}}$$
B. $${1 \over {32}}$$
C. $${1 \over {27}}$$
D. $${1 \over {25}}$$

**Answer:** C

<details><summary>Solution</summary>

It is given that

$$
4 \alpha x^2+\frac{1}{x} \geq 1 \forall x>0
$$

That is, $4 \alpha x^2 \geq 1-\frac{1}{x}$

$$
4 \alpha \geq\left(\frac{1}{x^2}-\frac{1}{x^3}\right) \forall x>0
$$

Now, let us consider that

$$
f(x)=\frac{1}{x^2}-\frac{1}{x^3}
$$

Therefore, $f^{\prime}(x)=\frac{-2}{x^3}+\frac{3}{x^4}=0$

When $x=3 / 2$ :

$$
\begin{gathered}
(4 \alpha) \geq\left(\frac{1}{x^2}-\frac{1}{x^3}\right) \\\\
4 \alpha \geq\left(\frac{4}{9}-\frac{8}{27}\right)
\end{gathered}
$$

That is,
$$
\alpha \geq \frac{1}{27}
$$

and hence the least value of $\alpha$ is

$$
\alpha_{\text {least }}=\frac{1}{27}
$$

</details>

---

### Q286. (JEE ADVANCED 2016 · medium)

Let f: R $$ \to \left( {0,\infty } \right)$$ and g : R $$ \to $$ R be twice differentiable functions such that f'' and g'' are continuous functions on R. Suppose f'$$(2)$$ $$=$$ g$$(2)=0$$, f''$$(2)$$$$ \ne 0$$ and g'$$(2)$$ $$ \ne 0$$. If 

$$\mathop {\lim }\limits_{x \to 2} {{f\left( x \right)g\left( x \right)} \over {f'\left( x \right)g'\left( x \right)}} = 1,$$ then

A. $$f$$ has a local minimum at $$x=2$$
B. $$f$$ has a local maximum at $$x=2$$
C. $$f''(2)>f(2)$$
D. $$f(x)-f''(x)=0$$ for at least one $$x \in R$$

**Answer:** A

<details><summary>Solution</summary>

Let f : R $$\to$$ (0, $$\infty$$) and g : R $$\to$$ R.

f(x) > 0 $$\forall$$x $$\in$$ R

It is given that f'(2) = 0, g(2) = 0, f''(2) $$\ne$$ 0 and g'(2) $$\ne$$ 0.

It is also given that

$$\mathop {\lim }\limits_{x \to 2} {{f(x)g(x)} \over {f'(x)g'(x)}} = 1$$ $$\left( {{0 \over 0}} \right)$$

Applying L' Hospital rule, we get

$$\mathop {\lim }\limits_{x \to 2} {{f'(x)g(x) + g'(x)f(x)} \over {f''(x)g'(x) + f'(x)g''(x)}} = 1$$

For finite limit, we get

$${{f'(2)g(2) + g'(2)f(2)} \over {f''(2)g'(2) + f'(2)g''(2)}} = 1$$

$${{g'(2)f(2)} \over {f''(2)g'(2)}} = 1$$

$${{f(2)} \over {f''(2)}} = 1 \Rightarrow f''(2) = f(2) > 0$$ and f'(2) = 0 which means that f(x) has local minima at x = 2.

Hence, option (A) is correct.

$$f(2) - f''(2) = 0$$

Therefore, we can say that $$f(x) - f''(x) = 0$$ has at least one solution in x $$\in$$ R.

Hence, option (D) is correct.

</details>

---

### Q287. (JEE MAIN 2015 · medium)

Let $$f(x)$$ be a polynomial of degree four having extreme values 

at $$x=1$$ and $$x=2$$. If $$\mathop {\lim }\limits_{x \to 0} \left[ {1 + {{f\left( x \right)} \over {{x^2}}}} \right] = 3$$, then f$$(2)$$ is equal to :

A. $$0$$
B. $$4$$
C. $$-8$$
D. $$-4$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} \left[ {1 + {{f\left( x \right)} \over {{x^2}}}} \right] = 3 \Rightarrow \mathop {Lim}\limits_{x \to 0} {{f\left( x \right)} \over {{x^2}}} = 2$$

So, $$f(x)$$ contains terms in $$x{}^2,{x^3}$$ and $${x^4}$$

Let $$f\left( x \right) = {a_1}{x^2} + {a_2}{x^3} + {a_3}{x^4}$$

Since $$\mathop {\lim }\limits_{x \to 0} {{f\left( x \right)} \over {{x^2}}} = 2 \Rightarrow {a_1} = 2$$

Hence, $$f\left( x \right) = 2{x^2} + {a_2}{x^3} + {a_3}{x^4}$$

$$f'\left( x \right) = 4x + 3{a_2}{x^2} + 4{a_3}{x^3}$$

As given: $$f'\left( 1 \right) = 0$$ and $$f'\left( 2 \right) = 0$$

Hence, $$4 + 3{a_2} + 4{a_3} = 0\,\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

and $$8 + 12{a_2} + 32{a_3} = 0\,\,\,\,\,...\left( 1 \right)$$

By $$4x\left( {eq1} \right) - eq\left( 2 \right),$$ we get

$$16 + 12{a_2} + 16{a_3} - \left( {8 + 12{a_2} + 32{a_3}} \right) = 0$$

$$ \Rightarrow 8 - 16{a_3} = 0 \Rightarrow {a_3} = 1/2$$

and by eqn. $$\left( 1 \right),4 + 3{a_2} + 4/2 = 0 \Rightarrow {a_2} =  - 2$$

$$ \Rightarrow f\left( x \right) = 2{x^2} - 2{x^3} + {1 \over 2}{x^4}$$

$$f\left( 2 \right) = 2 \times 4 - 2 \times 8 + {1 \over 2} \times 16 = 0$$

</details>

---

### Q288. (JEE MAIN 2015 · medium)

The normal to the curve,  $${x^2} + 2xy - 3{y^2} = 0$$, at $$(1,1)$$

A. meets the curve again in the third quadrant.
B. meets the curve again in the fourth quadrant.
C. does not meet the curve again.
D. meets the curve again in the second quadrant.

**Answer:** B

<details><summary>Solution</summary>

Given curve is 

$${x^2} + 2xy - 3{y^2} = 0$$

Difference $$w.r.t.x,$$  

$$2x + 2x{{dy} \over {dx}} + 2y - 6y{{dy} \over {dx}} = 0$$

$${\left( {{{dy} \over {dx}}} \right)_{\left( {1,1} \right)}} = 1$$

Equation of normal at $$(1,1)$$ is 

$$y=2-x$$ 

Solving eq. $$(1)$$ and $$(2),$$ we get $$x=1,3$$ 

Point of intersection $$\left( {1,1} \right),\left( {3, - 1} \right)$$ 

Normal cuts the curve again in $$4$$th quadrant.

</details>

---

### Q289. (JEE ADVANCED 2015 · medium)

Let $$F:R \to R$$ be a thrice differentiable function. Suppose that 

$$F\left( 1 \right) = 0,F\left( 3 \right) =  - 4$$ and $$F'\left( x \right) < 0$$ for all $$x \in \left( {{1 \over 2},3} \right).$$ Let $$f\left( x \right) = xF\left( x \right)$$ for all $$x \in R.$$
The correct statement(s) is (are)

A. $$f'\left( 1 \right) < 0$$
B. $$f\left( 2 \right) < 0$$
C. $$f'\left( x \right) \ne 0$$ for any $$x \in \left( {1,3} \right)$$
D. $$f'\left( x \right) = 0$$ for some $$x \in \left( {1,3} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Given,

F(1) = 0, F(3) = 4

F'(x) and f(x) = xF(x)

Now, f'(x) = F(x) + xF'(x)

$$\Rightarrow$$ f'(1) = F(1) + 1 . F'(1)

$$\Rightarrow$$ f'(1) = 0 + F'(1) ....... (1)

As F'(x) $$\therefore$$ F'(1) From (1), we get

f'(1) = F'(1) From Lagrange theorem

$$F'(2) = {{F(3) - F(1)} \over {3 - 1}}$$

$$ = {{ - 4 - 0} \over 2}$$

= $$-$$2

As f(x) = xF(x)

$$\therefore$$ f(3) = 3 . F(3) = 3 . ($$-$$4) = $$-$$12

and f(1) = 1 . F(1) = 0

$$\therefore$$ $$f'(2) = {{f(3) - f(1)} \over {3 - 1}}$$

$$ = {{ - 12} \over 2} =  - 6$$

As, f'(x) = F(x) + x . F'(x)

$$\therefore$$ f'(2) = F(2) + 2 . F'(2)

$$ \Rightarrow  - 6 = {{f(2)} \over 2} + 2.\,( - 2)$$

$$ \Rightarrow {{f(2)} \over 2} =  - 2$$

$$\Rightarrow$$ f(2) = $$-$$4

$$\therefore$$ f(2) $$f'(x) = {{f(3) - f(1)} \over {3 - 1}}$$ when x $$\in$$ (1, 3)

f(3) = $$-$$12

and f(1) = 0

$$\therefore$$ $$f'(x) = {{ - 12} \over 2} =  - 6$$

$$\therefore$$ f'(x) $$\ne$$ 0 for any x $$\in$$(1, 3)

</details>

---

### Q290. (JEE ADVANCED 2015 · medium)

Let $$f, g :$$ $$\left[ { - 1,2} \right] \to R$$ be continuous functions which are twice differentiable on the interval $$(-1, 2)$$. Let the values of f and g at the points $$-1, 0$$ and $$2$$ be as given in the following table:

.tg  {border-collapse:collapse;border-spacing:0;margin: 0 auto;}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-s6z2{text-align:center}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-s268{text-align:left}

  
    
    X = -1
    X = 0
    X = 2
  
  
    f(x)
    3
    6
    0
  
  
    g(x)
    0
    1
    -1
  

In each of the intervals $$(-1, 0)$$ and $$(0, 2)$$ the function $$(f-3g)''$$ never vanishes. Then the correct statement(s) is (are)

A. $$f'\left( x \right) - 3g'\left( x \right) = 0$$ has exactly three solutions in $$\left( { - 1,0} \right) \cup \left( {0,2} \right)$$
B. $$f'\left( x \right) - 3g'\left( x \right) = 0$$ has exactly  one solution in $$(-1, 0)$$
C. $$f'\left( x \right) - 3g'\left( x \right) = 0$$ has exactly  one solution in $$(0, 2)$$
D. $$f'\left( x \right) - 3g'\left( x \right) = 0$$ has exactly two solutions in $$(-1, 0)$$ and exactly two solutions in $$(0, 2)$$

**Answer:** C

<details><summary>Solution</summary>

Let $$F(x) = f(x) - 3g(x)$$

$$\therefore$$ $$F( - 1) = 3$$, $$F(0) = 3$$ and $$F(2) = 3$$

So, $$F'(x)$$ will vanish at least twice in

$$( - 1,0) \cup (0,2)$$.

$$\because$$ $$F''(x) > 0$$ or $$ Hence, $$f'(x) - 3g'(x) = 0$$ has exactly one solution in $$( - 1,0)$$ and one solution in $$(0,2)$$.

</details>

---

### Q291. (JEE ADVANCED 2015 · medium)

A cylindrical container is to be made from certain solid material with the following constraints: It has a fixed inner volume of $$V$$ $$m{m^3}$$, has a $$2$$ mm thick solid wall and is open at the top. The bottom of the container is a solid circular disc of thickness $$2$$ mm and is of radius equal to the outer radius of the container. 
 If the volume of the material used to make the container is minimum when the inner radius of the container is $$10 $$ mm, 

then the value of $${V \over {250\pi }}$$ is


**Answer:** 4

<details><summary>Solution</summary>

Given: The inner volume of cylinder $=\mathrm{Vmm}^3$

![](https://app-content.cdn.examgoal.net/image/1li8j20fa/7bc3f25f-80ef-4d55-8956-5f427b3b119a/4d5fcb70-fdf2-11ed-bdf2-6f64b2810d22/file-1li8j20fb.png)

Thickness of wall $=2 \mathrm{~mm}$

Thickness of bottom circular disc $=2 \mathrm{~mm}$

Let the inner radius of cylinder $=r \mathrm{~mm}$ and height of the inner cylinder $=h \mathrm{~mm}$.

$$
\Rightarrow \mathrm{V}=\pi r^2 h
$$

Now, volume of the material used $=$ volume of outer cylinder - volume of the inner cylinder + Volume of the circular disc

$$
\begin{gathered}
\Rightarrow \mathrm{V}_{\mathrm{m}}=\pi(r+2)^2 h-\pi r^2 h+\pi(r+2)^2 2 \\\\
\Rightarrow \mathrm{V}_{\mathrm{m}}=\pi h\left\{(r+2)^2-r^2\right\}+2 \pi(r+2)^2 \\\\
\Rightarrow \mathrm{V}_{\mathrm{m}}=\pi h(4 r+4)+2 \pi(r+2)^2 \\\\
\left\{\because(a+b)^2=a^2+b^2+2 a b\right\} \\\\
\Rightarrow \mathrm{V}_{\mathrm{m}}=2 \pi\left\{2 h(r+1)+(r+2)^2\right\} \\\\
\Rightarrow \mathrm{V}_{\mathrm{m}}=2 \pi\left\{\frac{2 \mathrm{~V}}{\pi r^2}(r+1)+(r+2)^2\right\} \\\\
\left\{\because \mathrm{V}=\pi r^2 h\right\}
\end{gathered}
$$

For $\mathrm{V}_{\mathrm{m}}$ to be minimum, $\frac{d v_m}{d r}=0$

Differentiating the above equation w.r.t.r,

$$
\begin{aligned}
\quad & \frac{d \mathrm{~V}_m}{d r}=2 \pi\left\{\frac{2 \mathrm{~V}}{\pi} \frac{d}{d r}\left\{\frac{r+1}{r^2}\right\}+\frac{d}{d r}(r+2)^2\right\} \\\\
\Rightarrow & \frac{d \mathrm{~V}_m}{d r}=2 \pi\left\{\frac{2 \mathrm{~V}}{\pi} \cdot \frac{r^2(1)-(r+1)(2 r)}{r^4}+2(r+2)\right\} \\\\
\Rightarrow & \frac{d \mathrm{~V}_m}{d r}=2 \pi\left\{\frac{2 \mathrm{~V}}{\pi} \cdot \frac{r^2-2 r^2-2 r}{r^4}+2(r+2)\right\} \\\\
\Rightarrow & \frac{d \mathrm{~V}_m}{d r}=4 \pi\left\{\frac{\mathrm{V}}{\pi r^3}(-r-2)+(r+2)\right\} \\\\
\Rightarrow & \frac{d \mathrm{~V}_m}{d r}=4 \pi(r+2)\left(-\frac{\mathrm{V}}{\pi r^3}+1\right) \\\\
\because & \frac{d \mathrm{~V}_m}{d r}=0 \\\\
\Rightarrow & 4 \pi(r+2)\left(\frac{-\mathrm{V}}{\pi r^3}+1\right)=0
\end{aligned}
$$

Also, given that $\mathrm{V}_{\mathrm{m}}$ is minimum at $r=10 \mathrm{~mm}$

$$
\begin{array}{ll}
\Rightarrow & 4 \pi(10+2)\left(\frac{-\mathrm{V}}{10^3 \pi}+1\right)=0 \\\\
\Rightarrow & 48 \pi\left(\frac{-\mathrm{V}}{10^3 \pi}+1\right)=0 \\\\
\Rightarrow & \frac{\mathrm{V}}{10^3 \pi}=1 \\\\
\Rightarrow & \frac{\mathrm{V}}{250 \pi}=4
\end{array}
$$

</details>

---

### Q292. (JEE MAIN 2014 · medium)

If $$g$$ is the inverse of a function $$f$$ and $$f'\left( x \right) = {1 \over {1 + {x^5}}},$$ then $$g'\left( x \right)$$ is equal to:

A. $${1 \over {1 + {{\left\{ {g\left( x \right)} \right\}}^5}}}$$
B. $$1 + {\left\{ {g\left( x \right)} \right\}^5}$$
C. $$1 + {x^5}$$
D. $$5{x^4}$$

**Answer:** B

<details><summary>Solution</summary>

Since $$f(x)$$ and $$g(x)$$ are inverse of each other

$$\therefore$$ $$g'\left( {f\left( x \right)} \right) = {1 \over {f'\left( x \right)}}$$

$$ \Rightarrow g'\left( {f\left( x \right)} \right) = 1 + {x^5}$$

$$\left( \, \right.$$ As $$\,f'\left( x \right) = {1 \over {1 + {x^5}}}$$ $$\left. \, \right)$$

Here $$x=g(y)$$

$$\therefore$$ $$g'\left( y \right) = 1 + \left\{ {g\left( y \right)} \right\}$$

$$ \Rightarrow g'\left( x \right) = 1 + \left\{ {g\left( x \right)} \right\}$$

</details>

---

### Q293. (JEE MAIN 2014 · medium)

If $$x=-1$$ and $$x=2$$ are extreme points of $$f\left( x \right) = \alpha \,\log \left| x \right|+\beta {x^2} + x$$ then

A. $$\alpha  = 2,\beta  =  - {1 \over 2}$$
B. $$\alpha  = 2,\beta  = {1 \over 2}$$
C. $$\alpha  =  - 6,\beta  = {1 \over 2}$$
D. $$\alpha  =  - 6,\beta  = -{1 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

Let $$f\left( x \right) = \alpha \log \left| x \right| + \beta {x^2} + x$$

Differentiating both sides, 

$$f'\left( x \right) = {\alpha  \over x} + 2\beta x + 1$$

Since $$x=-1$$ and $$x=2$$ are extreme points therefore 

$$f'\left( x \right) = 0$$ at these points. 

Put $$x =  - 1$$ and $$x = 2$$ in $$f'\left( x \right),$$

we get $$ - \alpha  - 2\beta  + 1 = 0$$

$$ \Rightarrow \alpha  + 2\beta  = 1\,\,...\left( i \right)$$

$${\alpha  \over 2} + 4\beta  + 1 = 0$$

$$ \Rightarrow \alpha  + 8\beta  =  - 2\,\,...\left( {ii} \right)$$

On solving $$(i)$$ and $$(ii)$$, we get 

$$6\beta  =  - 3 \Rightarrow \beta  =  - {1 \over 2}$$

$$\therefore$$ $$\,\,\,\,\alpha  = 2$$

</details>

---

### Q294. (JEE MAIN 2014 · medium)

If $$f$$ and $$g$$ are differentiable functions in $$\left[ {0,1} \right]$$ satisfying 

$$f\left( 0 \right) = 2 = g\left( 1 \right),g\left( 0 \right) = 0$$ and $$f\left( 1 \right) = 6,$$ then for some $$c \in \left] {0,1} \right[$$

A. $$f'\left( c \right) = g'\left( c \right)$$
B. $$f'\left( c \right) = 2g'\left( c \right)$$
C. $$2f'\left( c \right) = g'\left( c \right)$$
D. $$2f'\left( c \right) = 3g'\left( c \right)$$

**Answer:** B

<details><summary>Solution</summary>

Since, $$f$$ and $$g$$ both are continuous function on $$\left[ {0,1} \right]$$

and differentiable on $$\left( {0,1} \right)$$ then $$\exists c \in \left( {0,1} \right)$$ such that

$$f'\left( c \right) = {{f\left( 1 \right) - f\left( 0 \right)} \over 1} = {{6 - 2} \over 1} = 4$$

and $$g'\left( c \right) = {{g\left( 1 \right) - g\left( 0 \right)} \over 1} = {{2 - 0} \over 1} = 2$$

Thus, we get $$f'\left( c \right) = 2g'\left( c \right)$$

</details>

---

### Q295. (JEE ADVANCED 2014 · medium)

Let $$f:\left[ {0,2} \right] \to R$$ be a function which is continuous on $$\left[ {0,2} \right]$$ and is differentiable on $$(0,2)$$ with $$f(0)=1$$. Let 

$$F\left( x \right) = \int\limits_0^{{x^2}} {f\left( {\sqrt t } \right)dt} $$ for  $$x \in \left[ {0,2} \right]$$. If $$F'\left( x \right) = f'\left( x \right)$$ for all  $$x \in \left[ {0,2} \right]$$, then $$F(2)$$ equals

A. $${e^2} - 1$$
B. $${e^4} - 1$$
C. $$e - 1$$
D. $${e^4}$$

**Answer:** B

<details><summary>Solution</summary>

Given, $$\mathrm{F}^{\prime}(x)=f^{\prime}(x)\quad \text{.... (i)}$$

And $$\quad \mathrm{F}(x)=\int_0^{x^2} f(\sqrt{t}) d t$$

Differentiate the equation (ii) w.r.t. $$x$$

$$\begin{aligned}
& \Rightarrow \quad \mathrm{F}^{\prime}(x)=\frac{d\left(x^2\right)}{d x} \cdot f\left(\sqrt{x^2}\right)-\frac{d(0)}{d x} \cdot f(\sqrt{0}) \\
& \Rightarrow \quad f^{\prime}(x)=2 x \cdot f(x)-0 \\
& \Rightarrow \quad \frac{d f(x)}{f(x)}=2 x d x \\
& \Rightarrow \int \frac{d f(x)}{f(x)}=\int 2 x d x \\
& \Rightarrow \ln f(x)=2 \cdot \frac{x^2}{2}+\mathrm{C} \\
& \Rightarrow \ln f(x)=x^2+\mathrm{C} \quad \text{... (iii)}
\end{aligned}$$

Given, $$f(0)=1$$

$$\begin{array}{llrl} 
& \therefore & \ln (1) & =0^2+C \\
& \Rightarrow & 0 & =0+C \\
\Rightarrow & & C=0
\end{array}$$

Put $$c=0$$ in the equation (iii)

$$\begin{array}{ll}
\Rightarrow & \ln f(x)=x^2 \\
\Rightarrow \quad f(x) & =e^{x^2} \\
\Rightarrow \quad f(\sqrt{t}) & =e^t
\end{array}$$

Put $$f(\sqrt{t})=e^t$$ in the equation (ii)

$$\begin{array}{ll}
\Rightarrow & \mathrm{F}(x)=\int_0^{x^2} e^t \cdot d t \\
\Rightarrow & \mathrm{F}(x)=\left[e^t\right]_0^{x^2} \\
\Rightarrow & \mathrm{F}(x)=e^{x^2}-1
\end{array}$$

Put $$\quad x=2$$

$$\Rightarrow \mathrm{F}(2)=e^4-1$$

Hint:

(i) If $$y=\int_{\phi(x)}^{\psi(x)} f(t) d t$$, then $$\frac{d y}{d x}=\frac{d \psi(x)}{d x} \cdot f(\psi(x))-\frac{d \phi(x)}{d x} \cdot f(\phi(x))$$

(ii) $$\int \frac{f^{\prime}(x) d x}{f(x)}=\ln (f(x))+c$$

</details>

---

### Q296. (JEE ADVANCED 2014 · medium)

The slope of the tangent to the curve $${\left( {y - {x^5}} \right)^2} = x{\left( {1 + {x^2}} \right)^2}$$ at the point $$(1, 3)$$ is


**Answer:** 8

<details><summary>Solution</summary>

Given curve

$$
\begin{aligned}
& \left(y-x^5\right)^2=x\left(1+x^2\right)^2 \\\\
& \Rightarrow 2\left(y-x^5\right)\left(\frac{d y}{d x}-5 x^4\right)=\left(1+x^2\right)^2+2 x\left(1+x^2\right) \cdot 2 x 
\end{aligned}
$$

Now putting $(1,3)$ in it, we get

$$
2(3-1)\left(\frac{d y}{d x}-5\right)=1\{2(2) 2\}+(1+1)^2
$$

$\Rightarrow 4\left(\frac{d y}{d x}-5\right)=8+4 \Rightarrow \frac{d y}{d x}=8$

Thus, the slope at $(1,3)$ is 8 .

</details>

---

### Q297. (JEE MAIN 2013 · medium)

If  $$y = \sec \left( {{{\tan }^{ - 1}}x} \right),$$ then $${{{dy} \over {dx}}}$$  at $$x=1$$ is equal to :

A. $${1 \over {\sqrt 2 }}$$
B. $${1 \over 2}$$
C. $$1$$
D. $$\sqrt 2 $$

**Answer:** A

<details><summary>Solution</summary>

Let $$y = \sec \left( {{{\tan }^{ - 1}}x} \right)$$ 

and $${\tan ^{ - 1}}\,\,x = \theta .$$

$$ \Rightarrow x = \tan \theta $$

![](https://imagex.cdn.examgoal.net/whJloKFHCTca8LmBm/CR6By6wkHqkd725QZy4WVl4g6QMLH/F8bOtwkRCRyLMym3pceJML/image.png) 

Thus, we have $$y = \sec \,\theta $$

$$ \Rightarrow y = \sqrt {1 + {x^2}} $$

$$\left( {\,\,} \right.$$ As $$\,\,\,\,\,\,{\sec ^2}\theta  = 1 + {\tan ^2}\theta $$ $$\left. {\,\,} \right)$$ 

$$ \Rightarrow {{dy} \over {dx}} = {1 \over {2\sqrt {1 + {x^2}} }}.2x$$ 

At $$x = 1,\,\,{{dy} \over {dx}} = {1 \over {\sqrt 2 }}.$$

</details>

---

### Q298. (JEE MAIN 2013 · medium)

The intercepts on $$x$$-axis made by tangents to the curve, 

$$y = \int\limits_0^x {\left| t \right|dt,x \in R,} $$ which are parallel to the line $$y=2x$$, are equal to :

A. $$ \pm 1$$
B. $$ \pm 2$$
C. $$ \pm 3$$
D. $$ \pm 4$$

**Answer:** A

<details><summary>Solution</summary>

Since, $$y = \int\limits_0^x {\left| t \right|} dt,x \in R$$

therefore $${{dy} \over {dx}} = \left| x \right|$$

But from $$y = 2x,{{dy} \over {dx}} = 2$$

$$ \Rightarrow \left| x \right| = 2 \Rightarrow x =  \pm 2$$

Points $$y = \int\limits_0^{ \pm 2} {\left| t \right|dt}  =  \pm 2$$

$$\therefore$$ equation of tangent is

$$y - 2 = 2\left( {x - 2} \right)$$ or $$y + 2 = 2\left( {x + 2} \right)$$

$$ \Rightarrow $$ $$x$$-intercept $$ =  \pm 1.$$

</details>

---

### Q299. (JEE MAIN 2013 · medium)

The real number $$k$$ for which the equation, $$2{x^3} + 3x + k = 0$$ has two distinct real roots in $$\left[ {0,\,1} \right]$$

A. lies between 1 and 2
B. lies between 2 and 3
C. lies between $$ - 1$$ and 0
D. does not exist.

**Answer:** D

<details><summary>Solution</summary>

$$f\left( x \right) = 2{x^3} + 3x + k$$

$$f'\left( x \right) = 6{x^2} + 3 > 0$$

$$\forall x \in R$$ $$\,\,\,\,\,\,$$ (as $$\,\,\,\,\,\,$$ $${x^2} > 0$$)

$$ \Rightarrow f\left( x \right)$$ is strictly increasing function

$$ \Rightarrow f\left( x \right) = 0$$ has only one real root, so two roots are not possible.

</details>

---

### Q300. (JEE ADVANCED 2013 · hard)

Let $$f:\left[ {0,1} \right] \to R$$ (the set of all real numbers) be a function. Suppose the function $$f$$ is twice differentiable, 
$$f(0) = f(1)=0$$ and satisfies $$f''\left( x \right) - 2f'\left( x \right) + f\left( x \right) \ge .{e^x},x \in \left[ {0,1} \right]$$.
Which of the following is true for $$0 < x < 1?$$

A. $$0 < f\left( x \right) < \infty $$
B. $$ - {1 \over 2} < f\left( x \right) < {1 \over 2}$$
C. $$ - {1 \over 4} < f\left( x \right) < 1$$
D. $$ - \infty  < f\left( x \right) < 0$$

**Answer:** D

<details><summary>Solution</summary>

Given, $$f(0)=f(1)=0$$

$$\begin{aligned}
& \text { And } f^{\prime \prime}(x)-2 f^{\prime}(x)+f(x) \geq e^x, x \in[0,1] \\
& \Rightarrow e^{-x} f^{\prime \prime}(x)-e^{-x} f^{\prime}(x)-e^{-x} f^{\prime}(x)+e^{-x} f(x) \geq 1 \\
& \Rightarrow\left(e^{-x} f^{\prime}(x)\right)^{\prime}-\left(e^{-x} f^{\prime}(x)\right)-\left(e^{-x} f(x)\right)^{\prime} \geq 1 \\
& \Rightarrow\left(e^{-x} f^{\prime}(x)-e^{-x} f(x)\right)^{\prime} \geq 1 \\
& \Rightarrow\left(e^{-x} f(x)\right)^{\prime \prime} \geq 1
\end{aligned}$$

Let $$g(x)=e^{-x} f(x)$$

Now, $$g(0)=e^{-0} f(0)=0$$ and $$g(1)=e^{-1} f(1)=0$$

Here, $$g^{\prime \prime}(x)=\left(e^{-x} f(x)\right)^{\prime \prime} \geq 1>0$$

$$\therefore$$ Concavity of $$g(x)$$ is up and $$g(0)=g(1)=0$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzs13b3p/117ad3c9-6583-422f-9593-f7ddbcef32e0/67895250-593b-11ef-8ba0-f97c84f62bab/file-jaoe38c1lzs13b3q.png)

$$\begin{aligned}
& \Rightarrow g(x)=e^{-x} f(x)<0 \forall x \in(0,1) \\
& \Rightarrow f(x)<0
\end{aligned}$$

Hints:

(i) $$f^{\prime \prime}(x)>0$$ implies the concavity of $$f(x)$$ is upward and $$f^{\prime \prime}(x)<0$$ implies the concavity of $$f(x)$$ is downward.

(ii) $$f^{\prime \prime}(x)>0 \quad \forall x \in(a, b)$$ and $$f(a)=f(b)=0$$ implies that the concavity of the function is upward and $$f(x)$$ lies below the $x$-axis in the interval $$x \in(a, b)$$

</details>

---

### Q301. (JEE ADVANCED 2013 · medium)

Let $$f:\left[ {0,1} \right] \to R$$ (the set of all real numbers) be a function. Suppose the function $$f$$ is twice differentiable, 
$$f(0) = f(1)=0$$ and satisfies $$f''\left( x \right) - 2f'\left( x \right) + f\left( x \right) \ge .{e^x},x \in \left[ {0,1} \right]$$.
If the function $${e^{ - x}}f\left( x \right)$$ assumes its minimum in the interval $$\left[ {0,1} \right]$$ at $$x = {1 \over 4}$$, which of the following is true?

A. $$f'\left( x \right) < f\left( x \right),{1 \over 4} < x < {3 \over 4}$$
B. $$f'\left( x \right) > f\left( x \right),0 < x < {1 \over 4}$$
C. $$f'\left( x \right) < f\left( x \right),0 < x < {1 \over 4}$$
D. $$f'\left( x \right) < f\left( x \right),{3 \over 4} < x < 1$$

**Answer:** C

<details><summary>Solution</summary>

Given, $$e^{-x} f(x)$$ has point of minima at $$x=\frac{1}{4}$$ in the interval $$x \in[0,1]$$

Also given $$f(0)=f(1)=0$$

$$\begin{aligned}
& \text { And } f^{\prime \prime}(x)-2 f^{\prime}(x)+f(x) \geq e^x, x \in[0,1] \\
& \Rightarrow e^{-x} f^{\prime \prime}(x)-e^{-x} f^{\prime}(x)-e^{-x} f^{\prime}(x)+e^{-x} f(x) \geq 1 \\
& \Rightarrow\left(e^{-x} f^{\prime}(x)\right)^{\prime}-\left(e^{-x} f(x)\right)^{\prime} \geq 1 \\
& \Rightarrow\left(e^{-x} f^{\prime}(x)-e^{-x} f(x)\right)^{\prime} \geq 1 \\
& \Rightarrow\left(e^{-x} f(x)\right)^{\prime \prime} \geq 1>0
\end{aligned}$$

Hence, the concavity of $$e^{-x} f(x)$$ is upward and given $$x=\frac{1}{4}$$ is the point of local minima of $$e^{-x} f(x)$$ in $$x \in[0,1]$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzs1fs7d/9709b92b-b2f4-4788-a0f0-7fc5e551bb84/c274f790-593c-11ef-8ba0-f97c84f62bab/file-jaoe38c1lzs1fs7e.png)

$$\therefore e^{-x} f(x)$$ is decreasing in $$x \in\left(0, \frac{1}{4}\right)$$ and increasing in $$x \in\left(\frac{1}{4}, 1\right)$$

$$\Rightarrow\left(e^{-x} f(x)\right)^{\prime}<0$$ in $$x \in\left(0, \frac{1}{4}\right)$$ and $$\left(e^{-x} f(x)\right)^{\prime}>0$$ in $$x \in\left(\frac{1}{4}, 1\right)$$

$$\Rightarrow e^{-x} f^{\prime}(x)-e^{-x} f(x)<0$$ in $$x \in$$

$$\therefore e^{-x} f(x)$$ is decreasing in $$x \in\left(0, \frac{1}{4}\right)$$ and increasing in $$x \in\left(\frac{1}{4}, 1\right)$$

$$\Rightarrow\left(e^{-x} f(x)\right)^{\prime}<0, x \in\left(0, \frac{1}{4}\right)$$ and

$$\left(e^{-x} f(x)\right)^{\prime}>0, x \in\left(\frac{1}{4}, 1\right)$$

$$\Rightarrow e^{-x} f^{\prime}(x)-e^{-x} f(x)<0, x \in\left(0, \frac{1}{4}\right)$$ and

$$e^{-x} f^{\prime}(x)-e^{-x} f(x)>0, \quad x \in\left(\frac{1}{4}, 1\right)$$

$$\Rightarrow f^{\prime}(x) < f(x), x \in\left(0, \frac{1}{4}\right)$$ and

$$f^{\prime}(x) > f(x), x \in\left(\frac{1}{4}, 1\right)$$

Hints :

$$\Rightarrow e^{-x} f(x)$$ is minimum at $$x=\frac{1}{4}$$ in $$x \in\left[0, \frac{1}{4}\right]$$ implies $$e^{-x} f(x)$$ is decreasing in $$x \in\left[0, \frac{1}{4}\right]$$ and $$e^{-x} f(x)$$ is increasing in $$x \in\left(\frac{1}{4}, 1\right)$$.

</details>

---

### Q302. (JEE ADVANCED 2013 · medium)

The function $$f(x) = 2\left| x \right| + \left| {x + 2} \right| - \left| {\left| {x + 2} \right| - 2\left| x \right|} \right|$$ has a local minimum or a local maximum at x =

A. $$-$$2
B. $${{ - 2} \over 3}$$
C. 2
D. $${{  2} \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

Here, $$f(x) = 2\left| x \right| + \left| {x + 2} \right| - \left| {\left| {x + 2} \right| - 2\left| x \right|} \right|$$

$$ = \left\{ {\matrix{
   { - 2x - (x + 2) + (x - 2),} & {when\,x \le  - 2}  \cr 
   { - 2x + x + 2 + 3x + 2,} & {when\, - 2 < x \le  - {2 \over 3}}  \cr 
   { - 4x,} & {when\, - {2 \over 3} < x \le 0}  \cr 
   {4x,} & {when\,0 < x \le 2}  \cr 
   {2x + 4,} & {when\,x > 2}  \cr 

 } } \right.$$

$$ = \left\{ {\matrix{
   { - 2x - 4,} & {x \le  - 2}  \cr 
   {2x + 4,} & { - 2 < x \le  - 2/3}  \cr 
   { - 4x,} & { - {2 \over 3} < x \le 0}  \cr 
   {4x,} & {0 < x \le 2}  \cr 
   {2x + 4,} & {x > 2}  \cr 

 } } \right.$$

Graph for y = f(x) is shown as

![](https://app-content.cdn.examgoal.net/image/1l1qh3v5x/b0a0b2f3-d625-4e18-96b7-68e2e58e7f85/1ceb1b50-b741-11ec-9e03-1dc4faa0ba90/file-1l1qh3v5y.png)

</details>

---

### Q303. (JEE ADVANCED 2013 · hard)

A rectangular sheet of fixed perimeter with sides having their lengths in the ratio $$8:15$$ is converted into an open rectangular box by folding after removing squares of equal area from all four corners. If the total area of removed squares is $$100$$, the resulting box has maximum volume. Then the lengths of the vsides of the rectangular sheet are

A. $$24$$
B. $$32$$
C. $$45$$
D. $$60$$

**Answer:** A

<details><summary>Solution</summary>

Let $$a$$ rectangular sheet with sides $$15 a$$ and $$8 a$$ and four squares of side length $$b$$ removing from each corners of the rectangular sheet

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzsla1g8/d7a6f93b-ca89-4bed-a7d5-883478e87205/5953d580-598a-11ef-ae60-e37c91c83a38/file-jaoe38c1lzsla1g9.png)

Given, the perimeter of rectangular sheet is constant.

$$\therefore 15 a+8 a=$$ Constant

$$\Rightarrow a$$ is constant

Let $$V$$ be the volume of open rectangular box

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzslb7gd/7b673654-46e9-49bb-a7b7-c3d848bbf90d/79c642d0-598a-11ef-b1bc-517cafecc6a0/file-jaoe38c1lzslb7ge.png)

$$\begin{aligned}
& \Rightarrow \quad \mathrm{V}=(15 a-2 b) b(8 a-2 b) \\
& \Rightarrow \quad \mathrm{V}=4 b^3-46 a b^2+120 a^2 b \\
& \Rightarrow \quad \frac{d \mathrm{~V}}{d b}=12 b^2-92 a b+120 a^2=0 \\
& \Rightarrow \quad \frac{d \mathrm{~V}}{d b}=4(3 b-5 a)(b-6 a)=0 \\
& \Rightarrow \quad b=\frac{5 a}{3}, 6 a \\
\end{aligned}$$

Now $$\frac{d^2 v}{d b^2}=24 b-92 a<0$$ at $$b=\frac{5 a}{3}$$

So, $$b=\frac{5 a}{3}$$ is the point of local maxima

Given, the area of removed squares is 100

$$\begin{aligned}
& \therefore & 4 b^2 & =100 \\
& \Rightarrow & b^2 & =25 \\
& \Rightarrow & \left(\frac{5 a}{3}\right)^2 & =25 \\
& \Rightarrow & a & =3
\end{aligned}$$

Hence, the side length of the given rectangular sheet are $$15 a=45$$ and $$8 a=24$$.

Hints:

$$\Rightarrow$$ If $$x=x_0$$ is the point of local maxima of a function $$y=f(x)$$, then $$f^{\prime}\left(x_0\right)=0$$ and $$f^{\prime \prime}\left(x_0\right)<0$$

</details>

---

### Q304. (JEE MAIN 2012 · medium)

A line is drawn through the point $$(1, 2)$$ to meet the coordinate  axes at $$P$$ and $$Q$$ such that it forms a triangle $$OPQ,$$ where $$O$$ is the origin. If the area of the triangle $$OPQ$$ is least, then the slope of the line $$PQ$$ is :

A. $$-{1 \over 4}$$
B. $$-4$$
C. $$-2$$
D. $$-{1 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

Equation of a line passing through $$\left( {{x_1},{y_1}} \right)$$ having 

slope $$m$$ is given by $$y - {y_1} = m\left( {x - {x_1}} \right)$$

Since the line $$PQ$$ is passing through $$(1,2)$$ therefore its

equation is 

$$\left( {y - 2} \right) = m\left( {x - 1} \right)$$

where $$m$$ is the slope of the line $$PQ$$. 

Now, point $$P\left( {x,0} \right)$$ will also satisfy the equation of  $$PQ$$ 

$$\therefore$$ $$y - 2 = m\left( {x - 1} \right)$$

$$ \Rightarrow 0 - 2 = m\left( {x - 1} \right)$$

$$ \Rightarrow  - 2 = m\left( {x - 1} \right)$$ 

$$ \Rightarrow x - 1 = {{ - 2} \over m}$$

$$ \Rightarrow x = {{ - 2} \over m} + 1$$

Also, $$OP = \sqrt {\left( {x - 0} \right){}^2 + {{\left( {0 - 0} \right)}^2}}  = x = {{ - 2} \over m} + 1$$

Similarly, point $$Q\left( {0,y} \right)$$ will satisfy equation of $$PQ$$ 

$$\therefore$$ $$y - 2 = m\left( {x - 1} \right)$$

$$ \Rightarrow y - 2 = m\left( { - 1} \right) \Rightarrow y = 2 - m$$b 

and $$OQ = y = 2 - m$$

Area of $$\Delta POQ = {1 \over 2}\left( {OP} \right)\left( {OQ} \right) = {1 \over 2}\left( {1 - {2 \over m}} \right)\left( {2 - m} \right)$$

( As Area of $$\Delta  = {1 \over 2} \times $$ base $$\,\, \times \,\,$$ height )

$$ = {1 \over 2}\left[ {2 - m - {4 \over m} + 2} \right] = {1 \over 2}\left[ {4 - \left( {m + {4 \over m}} \right)} \right]$$

$$ = 2 - {m \over 2} - {2 \over m}$$ 

![](https://imagex.cdn.examgoal.net/EfrXAd1MDbLRT9be2/x6NbN8Ft6XYlDH0hb83DtHcHjEBaH/Zsrxs3tjjSP5mLdbIuhHgC/image.png)

Let Area $$ = f\left( m \right) = 2 - {m \over 2} - {2 \over m}$$

Now, $$f'\left( m \right) = {{ - 1} \over 2} + {2 \over {{m^2}}}$$

Put $$f'\left( m \right) = 0$$

$$ \Rightarrow {m^2} = 4 \Rightarrow m =  \pm 2$$

Now, $$f''\left( m \right) = {{ - 4} \over {{m^3}}}$$

$${\left. {f''\left( m \right)} \right|_{m = 2}} =  - {1 \over 2} < 0$$

$${\left. {f''\left( m \right)} \right|_{m =  - 2}} = {1 \over 2} > 0$$ 

Area will be least at  $$m=-2$$

Hence, slope of $$PQ$$ is $$-2.$$

</details>

---

### Q305. (JEE MAIN 2012 · medium)

Let $$a,b \in R$$ be such that the function $$f$$ given by $$f\left( x \right) = In\left| x \right| + b{x^2} + ax,\,x \ne 0$$ has extreme values at $$x=-1$$ and $$x=2$$ 
**Statement-1 :** $$f$$ has local maximum at $$x=-1$$ and at $$x=2$$.

**Statement-2 :** $$a = {1 \over 2}$$ and $$b = {-1 \over 4}$$

A. Statement - 1 is false, Statement - 2 is true.
B. Statement - 1 is true , Statement - 2 is true; Statement - 2 is a correct explanation for Statement - 1.
C. Statement - 1 is true, Statement - 2 is true; Statement - 2 is **not** a correct explanation for Statement - 1.
D. Statement - 1 is true, Statement - 2 is false.

**Answer:** B

<details><summary>Solution</summary>

Given, $$f\left( x \right) = \ln \left| x \right| + b{x^2} + ax$$

$$\therefore$$ $$f'\left( x \right) = {1 \over x} + 2bx + a$$

At $$x=-1,$$  $$f'\left( x \right) =  - 1 - 2b + a = 0$$

$$ \Rightarrow a - 2b = 1\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( i \right)$$

At $$x=2,$$ $$\,\,f'\left( x \right) = {1 \over 2} + 4b + a = 0$$

$$ \Rightarrow a + 4b =  - {1 \over 2}\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( {ii} \right)$$

On solving $$(i)$$ and $$(ii)$$ we get $$a = {1 \over 2},b =  - {1 \over 4}$$

Thus, $$f'\left( x \right) = {1 \over x} - {x \over 2} + {1 \over 2} = {{2 - {x^2} + x} \over {2x}}$$

$$ = {{ - {x^2} + x + 2} \over {2x}} = {{ - \left( {{x^2} - x - 2} \right)} \over {2x}} = {{ - \left( {x + 1} \right)\left( {x - 2} \right)} \over {2x}}$$ 

![](https://imagex.cdn.examgoal.net/ayHUJZspX3w66bt80/DK3gf9rTu0G140miSo2t1wI64SYD8/p4zIQg9KN2LoBD83bCRyAw/image.png)

So maximum at $$x=-1,2$$

Hence both the statements are true and statement $$2$$ is a correct explanation for $$1.$$

</details>

---

### Q306. (JEE MAIN 2012 · medium)

A spherical balloon is filled with $$4500\pi $$ cubic meters of helium gas. If a leak in the balloon causes the gas to escape at the rate of $$72\pi $$ cubic meters per minute, then the rate (in meters per minute) at which the radius of the balloon decreases $$49$$ minutes after the leakage began is :

A. $${{9 \over 7}}$$
B. $${{7 \over 9}}$$
C. $${{2 \over 9}}$$
D. $${{9 \over 2}}$$

**Answer:** C

<details><summary>Solution</summary>

Volume of spherical balloon $$ = V = {4 \over 3}\pi {r^3}$$

$$ \Rightarrow 4500\pi  = {{4\pi {r^3}} \over 3}$$ 

( as Given, volume $$ = 4500\pi {m^3}$$ )

Differentiating both the sides, $$w.r.t't'$$ we get, 

$${{dV} \over {dt}} = 4\pi {r^2}\left( {{{dr} \over {dt}}} \right)$$

Now, it is given that $${{dV} \over {dt}} = 72\pi $$

$$\therefore$$ After $$49$$ min, Volume - 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = \left( {4500 - 49 \times 72} \right)\pi $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = \left( {4500 - 3528} \right)\pi $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = 972\pi {m^3}$$

$$ \Rightarrow V = 972\,\,\pi {m^3}$$

$$\therefore$$ $$972\pi  = {4 \over 3}\pi r{}^3$$

$$ \Rightarrow {r^3} = 3 \times 243 = 3 \times {3^5} = {3^6} = {\left( {{3^2}} \right)^3} \Rightarrow r = 9$$

Also, we have $${{dV} \over {dt}} = 72\pi $$

$$\therefore$$ $$72\pi  = 4\pi  \times 9 \times 9\left( {{{dr} \over {dt}}} \right) \Rightarrow {{dr} \over {dt}} = \left( {{2 \over 9}} \right)$$

</details>

---

### Q307. (JEE ADVANCED 2012 · medium)

Let $$f\left( x \right) = {\left( {1 - x} \right)^2}\,\,{\sin ^2}\,\,x + {x^2}$$ for all $$x \in IR$$ and let 

$$g\left( x \right) = \int\limits_1^x {\left( {{{2\left( {t - 1} \right)} \over {t + 1}} - In\,t} \right)f\left( t \right)dt} $$ for all $$x \in \left( {1,\,\infty } \right)$$.
Which of the following is true?

A. $$g$$ is increasing on $$\left( {1,\infty } \right)$$
B. $$g$$ is decreasing on $$\left( {1,\infty } \right)$$
C. $$g$$ is increasing on $$(1, 2)$$ and decreasing on $$\left( {2,\infty } \right)$$
D. $$g$$ is decreasing on $$(1, 2)$$ and increasing on $$\left( {2,\infty } \right)$$

**Answer:** B

<details><summary>Solution</summary>

Given,

$$\begin{aligned}
g(x) & =\int_1^x\left(\frac{2(t-1)}{t+1}-\ln t\right) f(t) d t \\
\text { and } f(x) & =(1-x)^2 \sin ^2 x+x^2 \\
\Rightarrow g(x) & =\int_1^x\left(\frac{2(t-1)}{t+1}-\ln t\right)\left((1-t)^2 \sin ^2 t+t^2\right) d t
\end{aligned}$$

On differentiating the above equation w.r.t. $$x$$

$$\begin{aligned}
& \Rightarrow g^{\prime}(x)=\left(\frac{2(x-1)}{x+1}-\ln x\right)\left((1-x)^2 \sin ^2 x+x^2\right) \\
& \Rightarrow g^{\prime}(x)=\left(2-\frac{4}{x+1}-\ln x\right)\left((1-x)^2 \sin ^2 x+x^2\right)
\end{aligned}$$

Here $$(1-x)^2 \sin ^2 x+x^2>0$$ for all $$x \in \mathrm{R}$$

Now, draw the graph of $$y=2-\frac{4}{x+1}$$ and $$y=-\ln x$$

For $$x>0$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzv95tcn/cecad013-bcd2-4ed8-95c1-ee176e1dc237/503b8e70-5b01-11ef-bcf6-652f2ada9ee9/file-jaoe38c1lzv95tco.png)

$$\text { Add the graph of } y=-\ln x \text { and } y=2-\frac{4}{x+1}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzv96kqq/2308acb8-f560-4fa2-a4da-e1b115bcf1f4/65641f10-5b01-11ef-a832-3919eb64d18d/file-jaoe38c1lzv96kqr.png)

$$\Rightarrow g^{\prime}(x)<0 \text { for } x \in(1, \infty)$$

Hence, $$g(x)$$ is decreasing function for $$x \in(1, \infty)$$

</details>

---

### Q308. (JEE ADVANCED 2012 · medium)

Let $$f\left( x \right) = {\left( {1 - x} \right)^2}\,\,{\sin ^2}\,\,x + {x^2}$$ for all $$x \in IR$$ and let 

$$g\left( x \right) = \int\limits_1^x {\left( {{{2\left( {t - 1} \right)} \over {t + 1}} - In\,t} \right)f\left( t \right)dt} $$ for all $$x \in \left( {1,\,\infty } \right)$$.
Consider the statements:

$$P:$$ There exists some $$x \in R$$ such that $$f\left( x \right) + 2x = 2\left( {1 + {x^2}} \right)$$

$$Q:\,\,$$  There exists some $$x \in R$$ such that $$2\,f\left( x \right) + 1 = 2x\left( {1 + x} \right)$$ 

Then

A. both $$P$$ and $$Q$$ are true
B. $$P$$ is true and $$Q$$ is false
C. $$P$$ is false and $$Q$$ is true
D. both $$P$$ and $$Q$$ are false

**Answer:** C

<details><summary>Solution</summary>

For statement $$P$$

$$\begin{aligned}
& f(x)+2 x=2\left(1+x^2\right) \\
\Rightarrow & (1-x)^2 \sin ^2 x+x^2+2 x=2+2 x^2 \\
\Rightarrow & (1-x)^2 \sin ^2 x=x^2-2 x+1+1 \\
\Rightarrow & (1-x)^2 \sin ^2 x=(1-x)^2+1 \\
\Rightarrow & -(1-x)^2\left(1-\sin ^2 x\right)=1 \\
\Rightarrow & -\cos ^2 x=\frac{1}{(1-x)^2}>0 \\
\Rightarrow & \cos ^2 x<0
\end{aligned}$$

Here, no value of $$x$$ that satisfy the above equation.

$$\therefore$$ Statement P is false

For Statement Q

$$\begin{aligned}
& 2 f(x)+1=2 x(1+x) \\
\Rightarrow \quad & 2(1-x)^2 \sin ^2 x+2 x^2+1=2 x+2 x^2 \\
\Rightarrow \quad & 2(x-1)^2 \sin ^2 x=2 x-1 \\
\Rightarrow \quad & \sin ^2 x=\frac{2 x-1}{2(x-1)^2} \\
\Rightarrow \quad & \sin ^2 x=\frac{1}{x-1}+\frac{1}{2(x-1)^2} \quad \text{... (i)}
\end{aligned}$$

$$\begin{aligned}
\text { Let } B(x) & =\frac{1}{x-1}+\frac{1}{2(x-1)^2} \\
\Rightarrow \quad B^{\prime}(x) & =\frac{-1}{(x-1)^2}-\frac{1}{(x-1)^3}=\frac{-x}{(x-1)^3} \text { and } \\
B^{\prime \prime}(x) & =\frac{2 x+1}{(x-1)^4}
\end{aligned}$$

Hence, $$\mathrm{B}(x)$$ is increasing function on $$x \in(0,1)$$ and decreasing on $$x \in(-\infty, 0) \cup(1, \infty), \mathrm{B}^{\prime \prime}(x)=0$$ at $$x=-\frac{1}{2}$$ and $$\mathrm{B}^{\prime \prime}(x) \geq 0$$ for $$x \in \mathrm{R}-\left\{\frac{-1}{2}, 1\right\} \text {. }$$

Draw the graph of the $$y=\sin ^2 x$$ and $$y=\frac{1}{x+1}+\frac{1}{2(x-1)^2}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzvj0tos/4f005bfe-8cf3-4546-8b45-9c6f4a25d7f8/e0c73ae0-5b27-11ef-94ec-5d5e80be8bef/file-jaoe38c1lzvj0tqm.png)

The graph of $$y=\sin ^2 x$$ and $$y=\frac{1}{x+1}+\frac{1}{2(x-1)^2}$$ intersect at some $$x$$.

Hence, statement $$Q$$ is true.

</details>

---

### Q309. (JEE ADVANCED 2012 · medium)

If $$f\left( x \right) = \int_0^x {{e^{{t^2}}}} \left( {t - 2} \right)\left( {t - 3} \right)dt$$ for all $$x \in \left( {0,\infty } \right),$$ then

A. $$f$$ has a local maximum at $$x=2$$
B. $$f$$ is decreasing on $$(2, 3)$$
C. there exists some $$c \in \left( {0,\infty } \right),$$ such that $$f'(c)=0$$
D. $$f$$ has a local minimum at $$x=3$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Given, } f(x)=\int_0^x e^{t^2}(t-2)(t-3) d t, x \in(0, \infty) \\
& \Rightarrow \quad f^{\prime}(x)=e^{x^2}(x-2)(x-3)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzvjzngl/55f64bdb-546f-4996-b2b4-98d4ad257ed0/a93f8b50-5b2b-11ef-946b-7ff9f6873b9c/file-jaoe38c1lzvjzngm.png)

Here, $$f^{\prime}(x)$$ changes its sign $$+v e$$ to $$-v e$$ about $$x=2$$ and $$f^{\prime}(x)$$ changes its sign $$-v \mathrm{e}$$ to $$+v \mathrm{e}$$ about $$x=3$$

Hence, $$x=2$$ is the point of local maxima and $$x=3$$ is the point of local minima

$$\because f^{\prime}(x)<0$$ for $$x \in(2,3)$$

$$\therefore f(x)$$ is decreasing on $$x \in(2,3)$$

$$\because \quad f^{\prime}(x)$$ is continuous and differentiable for all $$x(0, \infty)$$ and $$f^{\prime}(2)=f^{\prime}(3)=0$$

$$\therefore$$ According to Rolle's theorem, $$f^{\prime \prime}(c)=0$$ must have at least one root $$\in(2,3)$$

</details>

---

### Q310. (JEE ADVANCED 2012 · medium)

Let $$f:IR \to IR$$ be defined as $$f\left( x \right) = \left| x \right| + \left| {{x^2} - 1} \right|.$$ The total number of points at which $$f$$ attains either a local maximum or a local minimum is


**Answer:** 5

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Given, } f(x)=|x|+\left|x^2-1\right| \\
& \Rightarrow f(x)=|x|+|x-1||x+1|
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzuzk7sx/d74989da-680c-4e3f-8466-b60f6e087926/c56edf10-5adb-11ef-ab92-f1f0f215dea0/file-jaoe38c1lzuzk7sy.png)

$$\begin{aligned}
f(x) & =x^2+x-1, x \geq 1 \\
& =1-x^2+x, 0 \leq x < 1 \\
& =1-x^2-x,-1 < x < 0 \\
& =x^2-x-1, x \leq-1 \\
f^{\prime}(x) & =2 x+1 \quad(+v e) \\
& =1-2 x \quad x > \frac{1}{2}(+v e) \\
& =-2 x-1 \quad x > -\frac{1}{2}(-v e) ; x < \frac{-1}{2}(+v e) \\
& =2 x-1 \quad(-v e)
\end{aligned}$$

From the figure, total number of points at which $$f$$ attains either a local maximum or a local minimum is 5.

</details>

---

### Q311. (JEE ADVANCED 2012 · medium)

Let $$p(x)$$ be a real polynomial of least degree which has a local maximum at $$x=1$$ and a local minimum at $$x=3$$. If $$p(1)=6$$ and $$p(3)=2$$, then $$p'(0)$$ is


**Answer:** 9

<details><summary>Solution</summary>

Since, $$p(x)$$ has a local maximum at $$x=1$$ and $$a$$ local minimum at $$x=3$$.

$$\begin{aligned}
\text { Let } & p^{\prime}(x)=k(x-1)(x-3) \\
\Rightarrow & p^{\prime}(x)=k\left(x^2-4 x+3\right) \\
\Rightarrow & p(x)=k\left(\frac{x^3}{3}-\frac{4 x^2}{2}+3 x\right)+c \\
\Rightarrow & p(x)=k\left(\frac{x^3}{3}-2 x^2+3 x\right)+c
\end{aligned}$$

Now, $$p(1)=6$$

$$\Rightarrow k\left(\frac{1^3}{3}-2(1)^2+3(1)\right)+c=6$$

$$\begin{array}{rrr}
\Rightarrow & k\left(\frac{1}{3}-2+3\right)+c & =6 \\
\Rightarrow & \frac{4}{3} k+c & =6
\end{array}$$

Also, $$p(3)=2$$

$$\begin{aligned}
\Rightarrow \quad & k\left(\frac{3^3}{3}-2(3)^2+3(3)\right)+c  =2 \\
\Rightarrow \quad & k(0)+c =2 \\
\Rightarrow \quad & c =2
\end{aligned}$$

$$\begin{aligned}
\text { Now, } \quad & \frac{4}{3} k+2  =6 \\
\Rightarrow \quad & \frac{4}{3} k  =4
\end{aligned}$$

$$
\begin{array}{rlrl}
\Rightarrow \quad & k =3 \\
\therefore \quad & p^{\prime}(0) =3\left(0^2-4(0)+3\right) \\
\qquad =9
\end{array}$$

</details>

---

### Q312. (JEE MAIN 2011 · medium)

$${{{d^2}x} \over {d{y^2}}}$$ equals:

A. $$ - {\left( {{{{d^2}y} \over {d{x^2}}}} \right)^{ - 1}}{\left( {{{dy} \over {dx}}} \right)^{ - 3}}$$
B. $${\left( {{{{d^2}y} \over {d{x^2}}}} \right)^{}}{\left( {{{dy} \over {dx}}} \right)^{ - 2}}$$
C. $$ - \left( {{{{d^2}y} \over {d{x^2}}}} \right){\left( {{{dy} \over {dx}}} \right)^{ - 3}}$$
D. $${\left( {{{{d^2}y} \over {d{x^2}}}} \right)^{ - 1}}$$

**Answer:** C

<details><summary>Solution</summary>

$${{{d^2}x} \over {d{y^2}}} = {d \over {dy}}\left( {{{dx} \over {dy}}} \right)$$

$$ = {d \over {dx}}\left( {{{dx} \over {dy}}} \right){{dx} \over {dy}}$$

$$ = {d \over {dx}}\left( {{1 \over {dy/dx}}} \right){{dx} \over {dy}}$$

$$ =  - {1 \over {{{\left( {{{dy} \over {dx}}} \right)}^2}}}.{{{d^2}y} \over {d{x^2}}}.{1 \over {{{dy} \over {dx}}}}$$

$$ =  - {1 \over {{{\left( {{{dy} \over {dx}}} \right)}^3}}}{{{d^2}y} \over {d{x^2}}}$$

</details>

---

### Q313. (JEE MAIN 2011 · medium)

For $$x \in \left( {0,{{5\pi } \over 2}} \right),$$ define $$f\left( x \right) = \int\limits_0^x {\sqrt t \sin t\,dt.} $$  Then $$f$$ has

A. local minimum at $$\pi $$ and $$2\pi $$
B. local minimum at $$\pi $$ and local maximum at $$2\pi $$
C. local maximum at $$\pi $$ and local minimum at $$2\pi $$
D. local maximum at $$\pi $$ and $$2\pi $$

**Answer:** C

<details><summary>Solution</summary>

$$f'\left( x \right) = \sqrt x \sin x$$

At local maxima or minima, $$f'\left( x \right) = 0$$

$$ \Rightarrow x = 0$$ or $$sin$$ $$x=0$$

$$ \Rightarrow x = 2\pi ,\,\,\pi  \in \left( {0,{{5\pi } \over 2}} \right)$$ 

$$f''\left( x \right) = \sqrt x \cos \,x + {1 \over {2\sqrt x }}\sin \,x$$

$$ = {1 \over {2\sqrt x }}\left( {2x\,\cos \,x + \sin \,x} \right)$$ 

At $$x = \pi ,$$  $$f''\left( x \right) < 0$$

Hence, local maxima at $$x = \pi $$

At $$x = 2\pi ,\,\,\,f''\left( x \right) > 0$$

Hence local minima at $$x = 2\pi $$

</details>

---

### Q314. (JEE MAIN 2011 · medium)

The shortest distance between line $$y-x=1$$ and curve $$x = {y^2}$$ is

A. $${{3\sqrt 2 } \over 8}$$
B. $${8 \over {3\sqrt 2 }}$$
C. $${4 \over {\sqrt 3 }}$$
D. $${{\sqrt 3 } \over 4}$$

**Answer:** A

<details><summary>Solution</summary>

Shortest distance between two  curve occurred along -

the common normal

Slope of normal to $${y^2} = x$$ at point 

$$P\left( {{t^2},t} \right)$$ is $$-2t$$ and 

slope of line $$y - x = 1$$ is $$1.$$ 

As they are perpendicular to each other

$$\therefore$$ $$\left( { - 2t} \right) =  - 1 \Rightarrow t = {1 \over 2}$$ 

$$\therefore$$ $$P\left( {{1 \over 4},{1 \over 2}} \right)$$

and shortest distance $$ = \left| {{{{1 \over 2} - {1 \over 4} - 1} \over {\sqrt 2 }}} \right|$$

![](https://imagex.cdn.examgoal.net/xvaPdiYb6j9oM5Jch/xVc1k7xxAYmsu7QXrDArSG4lqhNFR/8oUY0cqfN5hRhzY6F50w4W/image.png)

So shortest distance between them is $${{3\sqrt 2 } \over 8}$$

</details>

---

### Q315. (JEE ADVANCED 2011 · medium)

Let $$f\left( \theta  \right) = \sin \left( {{{\tan }^{ - 1}}\left( {{{\sin \theta } \over {\sqrt {\cos 2\theta } }}} \right)} \right),$$ where $$ - {\pi  \over 4} < \theta  < {\pi  \over 4}.$$ 
Then the value of $${d \over {d\left( {\tan \theta } \right)}}\left( {f\left( \theta  \right)} \right)$$ is


**Answer:** 1

<details><summary>Solution</summary>

$$\sin \left( {{{\tan }^{ - 1}}\left( {{{\sin \theta } \over {\sqrt {\cos 2\theta } }}} \right)} \right)$$, where $$\theta  \in \left( { - {\pi  \over 4},{\pi  \over 4}} \right)$$

$$\sin \left( {{{\tan }^{ - 1}}\left( {{{\sin \theta } \over {\sqrt {2{{\cos }^2}\theta  - 1} }}} \right)} \right) = \sin ({\sin ^{ - 1}}(\tan \theta )) = \tan \theta $$

$${{d(\tan \theta )} \over {d(\tan \theta )}} = 1$$

</details>

---

### Q316. (JEE MAIN 2010 · medium)

Let  $$f:\left( { - 1,1} \right) \to R$$ be a differentiable function with $$f\left( 0 \right) =  - 1$$ and $$f'\left( 0 \right) = 1$$. Let $$g\left( x \right) = {\left[ {f\left( {2f\left( x \right) + 2} \right)} \right]^2}$$. Then $$g'\left( 0 \right) = $$

A. $$-4$$
B. $$0$$
C. $$-2$$
D. $$4$$

**Answer:** A

<details><summary>Solution</summary>

$$g'\left( x \right) = 2\left( {f\left( {2f\left( x \right) + 2} \right)} \right)$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\left( {{d \over {dx}}\left( {f\left( {2f\left( x \right) + 2} \right)} \right)} \right)$$

$$ = 2f\left( {2f\left( x \right) + 2} \right)f'\left( {2f\left( x \right)} \right)$$ 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, + \left. 2 \right).\left( {2f'\left( x \right)} \right)$$

$$ \Rightarrow g'\left( 0 \right) = 2f\left( {2f\left( 0 \right) + 2} \right).$$ 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,f'\left( {2f\left( 0 \right) + 2} \right).2f'\left( 0 \right)$$

$$ = 4f\left( 0 \right){\left( {f'\left( 0 \right)} \right)^2}$$

$$ = 4\left( { - 1} \right){\left( 1 \right)^2} =  - 4$$

</details>

---

### Q317. (JEE MAIN 2010 · medium)

Let $$f:R \to R$$ be a continuous function defined by 
$$$f\left( x \right) = {1 \over {{e^x} + 2{e^{ - x}}}}$$$
**Statement - 1 :** $$f\left( c \right) = {1 \over 3},$$ for some $$c \in R$$.

**Statement - 2 :** $$0 < f\left( x \right) \le {1 \over {2\sqrt 2 }},$$ for all $$x \in R$$

A. Statement - 1 is true, Statement -2 is true; Statement - 2 is **not** a correct explanation for Statement - 1.
B. Statement - 1 is true, Statement - 2 is false.
C. Statement - 1 is false, Statement - 2 is true.
D. Statement - 1 is true, Statement -2 is true; Statement -2 is a correct explanation for Statement - 1.

**Answer:** D

<details><summary>Solution</summary>

$$f\left( x \right) = {1 \over {{e^x} + 2{e^{ - x}}}} = {{{e^x}} \over {{e^{2x}} + 2}}$$ 

$$f'\left( x \right) = {{\left( {{e^{2x}} + 2} \right)e{}^x - 2{e^{2x}}.{e^x}} \over {{{\left( {{e^{2x}} + 2} \right)}^2}}}$$

$$f'\left( x \right) = 0 \Rightarrow {e^{2x}} + 2 = 2{e^{2x}}$$

$${e^{2x}} = 2 \Rightarrow {e^x} = \sqrt 2 $$

maximum $$f\left( x \right) = {{\sqrt 2 } \over 4} = {1 \over {2\sqrt 2 }}$$

$$0 < f\left( x \right) \le {1 \over {2\sqrt 2 }}\,\,\forall x \in R$$

Since $$0 < {1 \over 3} < {1 \over {2\sqrt 2 }} \Rightarrow $$ for some $$c \in R$$

$$f\left( c \right) = {1 \over 3}$$

</details>

---

### Q318. (JEE MAIN 2010 · easy)

The equation of the tangent to the curve $$y = x + {4 \over {{x^2}}}$$, that 

is parallel to the $$x$$-axis, is

A. $$y=1$$
B. $$y=2$$
C. $$y=3$$
D. $$y=0$$

**Answer:** C

<details><summary>Solution</summary>

Since tangent is parallel to $$x$$-axis, 

$$\therefore$$ $${{dy} \over {dx}} = 0 \Rightarrow 1 - {8 \over {{x^3}}} = 0 \Rightarrow x = 2 \Rightarrow y = 3$$

Equation of tangent is $$y - 3 = 0\left( {x - 2} \right) \Rightarrow y = 3$$

</details>

---

### Q319. (JEE MAIN 2010 · medium)

Let $$f:R \to R$$ be defined by 
$$$f\left( x \right) = \left\{ {\matrix{
   {k - 2x,\,\,if} & {x \le  - 1}  \cr 
   {2x + 3,\,\,if} & {x >  - 1}  \cr 

 } } \right.$$$
If $$f$$has a local minimum at $$x=-1$$, then a possible value of $$k$$ is

A. $$0$$
B. $$ - {1 \over 2}$$
C. $$-1$$
D. $$1$$

**Answer:** C

<details><summary>Solution</summary>

$$f\left( x \right) = \left\{ {\matrix{
   {k - 2x,\,\,\,\,if\,\,\,\,x \le  - 1}  \cr 
   {2x + 3,\,\,\,\,if\,\,\,\,x >  - 1}  \cr 

 } } \right.$$

![](https://imagex.cdn.examgoal.net/FaWgbomdnKzCuEqWq/XHH7f0JwiPMYdDOOxweMQKJZtV38k/ToIpmRm1GJQmvBLy5N25z6/image.png)

This is true where $$k=-1$$

</details>

---

### Q320. (JEE ADVANCED 2010 · medium)

Let $$f$$ be a real-valued differentiable function on $$R$$ (the set of all real numbers) such that $$f(1)=1$$. If the $$y$$-intercept of the tangent at any point $$P(x,y)$$ on the curve $$y=f(x)$$ is equal to the cube of the abscissa of $$P$$, then find the value of $$f(-3)$$


**Answer:** 9

<details><summary>Solution</summary>

The equation of the tangent at (x, y) to the given curve y = f(x) is

$$Y - y = {{dy} \over {dx}}(X - x)$$

Y-intercept $$ = y - x{{dy} \over {dx}}$$

According to the question

$${x^3} = y - x{{dy} \over {dx}}$$

$$ \Rightarrow {{dy} \over {dx}} - {y \over x} =  - {x^2}$$

which is linear in x.

$$IF = {e^{\int {{{ - 1} \over x}dx} }} = {1 \over x}$$

$$\therefore$$ Required solution is

$$y\,.\,{1 \over x} = \int { - {x^2}\,.\,{1 \over x}dx} $$

$$ \Rightarrow {y \over x} = {{ - {x^2}} \over 2} + c$$

$$ \Rightarrow y = {{ - {x^3}} \over 2} + cx$$

At x = 1, y = 1,

$$1 = {{ - 1} \over 2} + c$$

$$ \Rightarrow c = {3 \over 2}$$

Now, $$f( - 3) = {{27} \over 2} + {3 \over 2}( - 3)$$

$$ = {{27 - 9} \over 2} = 9$$

</details>

---

### Q321. (JEE ADVANCED 2010 · medium)

Let $$f$$ be a function defined on $$R$$ (the set of all real numbers) 

such that $$f'\left( x \right) = 2010\left( {x - 2009} \right){\left( {x - 2010} \right)^2}{\left( {x - 2011} \right)^3}{\left( {x - 2012} \right)^4}$$  for all $$x \in $$$$R$$
If $$g$$ is a function defined on $$R$$ with values in the interval $$\left( {0,\infty } \right)$$ such that
$$$f\left( x \right) = ln\,\left( {g\left( x \right)} \right),\,\,for\,\,all\,\,x \in R$$$

then the number of points in $$R$$ at which $$g$$ has a local maximum is ___________.


**Answer:** 1

<details><summary>Solution</summary>

Let $$g(x) = {e^{f(x)}},\,\forall x \in R$$

$$ \Rightarrow g'(x) = {e^{f(x)}}\,.\,f'(x)$$

$$\Rightarrow$$ f'(x) changes its sign from positive to negative in the neighbourhood of x = 2009

$$\Rightarrow$$ f(x) has local maxima at x = 2009

So, the number of local maximum is one.

</details>

---

### Q322. (JEE MAIN 2009 · medium)

Let $$y$$ be an implicit function of $$x$$ defined by $${x^{2x}} - 2{x^x}\cot \,y - 1 = 0$$. Then $$y'(1)$$ equals

A. $$1$$
B. $$\log \,2$$
C. $$-\log \,2$$
D. $$-1$$

**Answer:** D

<details><summary>Solution</summary>

$${x^{2x}} - 2{x^x}\,\cot \,y - 1 = 0$$ 

$$ \Rightarrow 2\,\cot \,y = {x^x} - {x^{ - x}}$$

$$ \Rightarrow 2\,\cot \,y\, = u - {1 \over u}$$

where $$u = {x^x}$$

Differentiating both sides with respect to $$x,$$ 

we get $$ \Rightarrow  - 2\cos e{c^2}y{{dy} \over {dx}}$$

$$ = \left( {1 + {1 \over {{u^2}}}} \right){{du} \over {dx}}$$

where $$u = {x^x} \Rightarrow \log \,u = x\,\log \,x$$

$$ \Rightarrow {1 \over u}{{du} \over {dx}} = 1 + \log \,x$$

$$ \Rightarrow {{du} \over {dx}} = {x^x}\left( {1 + \log \,x} \right)$$

$$\therefore$$ We get $$ - 2\cos e{c^2}y{{dy} \over {dx}}$$

$$ = \left( {1 + {x^{ - 2x}}} \right){x^x}\left( {1 + \log \,x} \right)$$

$$ \Rightarrow {{dy} \over {dx}} = {{\left( {{x^x} + {x^{ - x}}} \right)\left( {1 + \log x} \right)} \over { - 2\left( {1 + {{\cot }^2}y} \right)}}\,\,\,\,\,\,...\left( i \right)$$ 

Now when 

$$x=1,$$ $${x^{2x}} - 2{x^x}\,\cot \,y - 1 = 0,$$ 

gives $$1 - 2\,\cot y - 1 = 0$$ 

$$ \Rightarrow \,\,\cot y\, = 0$$

$$\therefore$$ From equation $$(i),$$ at $$x=1$$ 

and $$\cot \,y = 0,$$ we get 

$$y'\left( 1 \right) = {{\left( {1 + 1} \right)\left( {1 + 0} \right)} \over { - 2\left( {1 + 0} \right)}} =  - 1$$

</details>

---

### Q323. (JEE MAIN 2009 · medium)

Given $$P\left( x \right) = {x^4} + a{x^3} + b{x^2} + cx + d$$ such that $$x=0$$ is the only 

real root of $$P'\,\left( x \right) = 0.$$ If $$P\left( { - 1} \right) < P\left( 1 \right),$$ then in the interval $$\left[ { - 1,1} \right]:$$

A. $$P(-1)$$ is not minimum but $$P(1)$$ is the maximum of $$P$$
B. $$P(-1)$$ is the minimum but $$P(1)$$ is not the maximum of $$P$$
C. Neither $$P(-1)$$ is the minimum nor $$P(1)$$ is the maximum of $$P$$
D. $$P(-1)$$ is the minimum and $$P(1)$$ is the maximum of $$P$$

**Answer:** A

<details><summary>Solution</summary>

We have $$P\left( x \right) = {x^4} + a{x^3} + b{x^2} + cx + d$$

$$ \Rightarrow P'\left( x \right) = 4\,{x^3} + 3a{x^2} + 2bx + c$$

But $$P'\left( 0 \right) = 0 \Rightarrow c = 0$$

$$\therefore$$ $$P\left( x \right) = {x^4} + a{x^3} + b{x^2} + d$$

As given that $$P\left( { - 1} \right) < P\left( a \right)$$

$$ \Rightarrow 1 - a + b + d\,\, < \,\,1 + a + b + d \Rightarrow a > 0$$

Now $$P'\left( x \right) = 4{x^3} + 3a{x^2} + 2bx = x\left( {4{x^2} + 3ax + 2b} \right)$$

As $$P'\left( x \right) = 0,$$ there is only one solution $$x = 0,$$

therefore $$4{x^2} + 3ax + 2b = 0$$  should not have any real roots i.e. $$D < 0$$

$$ \Rightarrow 9{a^2} - 32b < 0$$ 

$$ \Rightarrow b > {{9{a^2}} \over {32}} > 0$$

Hence $$a,b > 0 \Rightarrow P'\left( x \right) = 4{x^3} + 3a{x^2} + 2bx > 0$$

$$\forall x > 0$$

$$\therefore$$ $$P(x)$$ is an increasing function on $$\left( {0,1} \right)$$

$$\therefore$$ $$P\left( 0 \right) < P\left( a \right)$$

Similarly we can prove $$P\left( x \right)$$ is decreasing on $$\left( { - 1,0} \right)$$

$$\therefore$$ $$P\left( { - 1} \right) > P\left( 0 \right)$$

So we can conclude that

Max $$P\left( x \right) = P\left( 1 \right)$$ and Min $$P\left( x \right) = P\left( 0 \right)$$ 

$$ \Rightarrow P\left( { - 1} \right)$$ is not minimum but $$P\left( 1 \right)$$ is the maximum of $$P.$$

</details>

---

### Q324. (JEE ADVANCED 2009 · medium)

For the function
$$$f\left( x \right) = x\cos \,{1 \over x},x \ge 1,$$$

A. for at least one $$x$$ in the interval $$\left[ {1,\infty } \right)$$, $$f\left( {x + 2} \right) - f\left( x \right) < 2$$
B. $$\mathop {\lim }\limits_{x \to \infty } f'\left( x \right) = 1$$
C. for all $$x$$ in the interval $$\left[ {1,\infty } \right)f\left( {x + 2} \right) - f\left( x \right) > 2$$
D. $$f'(x)$$ is strictly decreasing in the interval $$\left[ {1,\infty } \right)$$

**Answer:** B

<details><summary>Solution</summary>

We have for

$$f(x) = x\cos \left( {{1 \over x}} \right),x \ge 1$$

$$f'(x) = \cos \left( {{1 \over x}} \right) + {1 \over x}\sin \left( {{1 \over x}} \right) \to 1$$ for $$x \to \infty $$

Also,

$$f'(x) = \left( {{1 \over x}} \right) + {1 \over x}\sin \left( {{1 \over x}} \right) - {1 \over {{x^2}}}\sin \left( {{1 \over x}} \right) - {1 \over {{x^3}}}\cos \left( {{1 \over x}} \right)$$

$$ =  - {1 \over {{x^3}}}\cos \left( {{1 \over x}} \right) $$ \Rightarrow f'(x)$$ is decreasing for $$[1,\infty )$$

$$ \Rightarrow f'(x + 2) $$\mathop {\lim }\limits_{x \to \infty } f(x + 2) - f(x) = \mathop {\lim }\limits_{x \to \infty } \left[ {(x + 2)\cos {1 \over {x + 2}} - x\cos {1 \over x}} \right]=2$$

Hence, $$f(x + 2) - f(x) > 2\forall x \ge 1$$.

</details>

---

### Q325. (JEE ADVANCED 2009 · medium)

Let $$p(x)$$ be a polynomial of degree $$4$$ having extremum at 

$$x = 1,2$$ and $$\mathop {\lim }\limits_{x \to 0} \left( {1 + {{p\left( x \right)} \over {{x^2}}}} \right) = 2$$.
Then the value of $$p (2)$$ is


**Answer:** 0

<details><summary>Solution</summary>

Let us consider

$$P(x) = a{x^4} + b{x^3} + c{x^2} + dx + e$$

$$P'(1) = P'(2) = 0$$

$$\mathop {\lim }\limits_{x \to 0} \left( {{{{x^2} + P(x)} \over {{x^2}}}} \right) = 2$$

$$ \Rightarrow P(0) = 0 \Rightarrow e = 0$$

$$\mathop {\lim }\limits_{x \to 0} \left( {{{2x + P'(x)} \over {2x}}} \right) = 2$$

$$ \Rightarrow P'(0) = 0 \Rightarrow d = 0$$

$$\mathop {\lim }\limits_{x \to 0} \left( {{{2 + P''(x)} \over 2}} \right) = 2$$

$$ \Rightarrow c = 1$$

On solving, we get $$a = 1/4,b =  - 1$$. Thus,

$$P(x) = {{{x^4}} \over 4} - {x^3} + {x^2} \Rightarrow P(2) = 0$$

</details>

---

### Q326. (JEE ADVANCED 2009 · medium)

The maximum value of the function $$f(x) = 2{x^3} - 15{x^2} + 36x - 48$$ on the set $$A = \{ x|{x^2} + 20 \le 9x|\} $$ is __________.


**Answer:** 7

<details><summary>Solution</summary>

We have,

$$f'(x) = 6(x - 2)(x - 3)$$

Hence, $$f(x)$$ is increasing in $$(3,\infty )$$.

Also, $$A = \{ 4 \le x \le 5\} $$

Therefore, $${f_{\max }} = f(5) = 7$$

</details>

---

### Q327. (JEE MAIN 2008 · medium)

How many real solutions does the equation 

$${x^7} + 14{x^5} + 16{x^3} + 30x - 560 = 0$$ have?

A. $$7$$
B. $$1$$
C. $$3$$
D. $$5$$

**Answer:** B

<details><summary>Solution</summary>

Let $$f\left( x \right) = {x^7} + 14{x^5} + 16{x^3} + 30x - 560$$

$$ \Rightarrow f'\left( x \right) = 7{x^6} + 70{x^4} + 48{x^2} + 30 > 0,\,\forall x \in R$$

$$ \Rightarrow f$$ is an increasing function on $$R$$

Also $$\mathop {\lim }\limits_{x \to \infty } \,\,f\left( x \right) = \infty $$ and $$\mathop {\lim }\limits_{x \to  - \infty } \,\,f\left( x \right) =  - \infty $$

$$ \Rightarrow $$ The curve $$y = f\left( x \right)$$ crosses $$x$$-axis only once.

$$\therefore$$ $$f\left( x \right) = 0$$ has exactly one real root.

</details>

---

### Q328. (JEE MAIN 2008 · medium)

Suppose the cubic $${x^3} - px + q$$ has three distinct real roots 

where $$p>0$$ and $$q>0$$. Then which one of the following holds?

A. The cubic has minima at $$\sqrt {{p \over 3}} $$ and maxima at $$-\sqrt {{p \over 3}} $$
B. The cubic has minima at $$-\sqrt {{p \over 3}} $$ and maxima at $$\sqrt {{p \over 3}} $$
C. The cubic has minima at both $$\sqrt {{p \over 3}} $$ and $$-\sqrt {{p \over 3}} $$
D. The cubic has maxima at both $$\sqrt {{p \over 3}} $$ and $$-\sqrt {{p \over 3}} $$

**Answer:** A

<details><summary>Solution</summary>

Let $$y = {x^3} - px + q$$

$$ \Rightarrow {{dy} \over {dx}} = 3{x^2} - p$$

For $${{dy} \over {dx}} = 0 \Rightarrow 3{x^2} - p = 0$$

$$ \Rightarrow x =  \pm \sqrt {{p \over 3}} $$

$${{{d^2}y} \over {d{x^2}}} = 6x$$

$${\left. {{{{d^2}y} \over {d{x^2}}}} \right|_{x = \sqrt {{p \over 3}} }} =  + ve\,\,\,\,$$ and 

$$\,\,\,\,\,\,\,\,\,\,$$ $${\left. {\,\,\,{{{d^2}y} \over {d{x^2}}}} \right|_{x =  - \sqrt {{p \over 3}} }} =  - ve$$

$$\therefore$$ $$y$$ has ninima at $$x = \sqrt {{p \over 3}} $$ 

and maxima at $$x =  - \sqrt {{p \over 3}} $$

</details>

---

### Q329. (JEE ADVANCED 2008 · medium)

Let $$g(x) = \log f(x)$$, where $$f(x)$$ is a twice differentiable positive function on (0, $$\infty$$) such that $$f(x + 1) = xf(x)$$. Then for N = 1, 2, 3, ..., $$g''\left( {N + {1 \over 2}} \right) - g''\left( {{1 \over 2}} \right) = $$

A. $$ - 4\left\{ {1 + {1 \over 9} + {1 \over {25}} + ....... + {1 \over {{{\left( {2N - 1} \right)}^2}}}} \right\}$$
B. $$4\left\{ {1 + {1 \over 9} + {1 \over {25}} + ....... + {1 \over {{{\left( {2N - 1} \right)}^2}}}} \right\}$$
C. $$ - 4\left\{ {1 + {1 \over 9} + {1 \over {25}} + ....... + {1 \over {{{\left( {2N + 1} \right)}^2}}}} \right\}$$
D. $$4\left\{ {1 + {1 \over 9} + {1 \over {25}} + ....... + {1 \over {{{\left( {2N + 1} \right)}^2}}}} \right\}$$

**Answer:** A

<details><summary>Solution</summary>

Given that,

$$g(x) = \log f(x)$$

$$ \Rightarrow g(x + 1) = \log f(x + 1)$$

$$ \Rightarrow g(x + 1) = \log xf(x)$$

[$$\because$$ $$f(x + 1) = xf(x)$$]

$$g(x + 1) = \log x + \log f(n)$$

$$ \Rightarrow g(x + 1) - g(x) = \log (x)$$

$$g'(x + 1) - g'(x) = {1 \over x}$$

$$ \Rightarrow g''(x + 1) - g''(x) = {{ - 1} \over {{x^2}}}$$

Putting, $$x = x - {1 \over 2}$$, we get

$$g''\left( {x + {1 \over 2}} \right) - g''\left( {x - {1 \over 2}} \right) =  - {1 \over {{{\left( {x - {1 \over 2}} \right)}^2}}} = {{ - {{(2)}^2}} \over {{{(2x - 1)}^2}}}$$

Putting $$x = 1,2,3$$ .........., N we get

$$g''\left( {x + {1 \over 2}} \right) - g''\left( {x - {1 \over 2}} \right) -  = {1 \over {{{\left( {x - {1 \over 2}} \right)}^2}}} = {{ - {{(2)}^2}} \over {{{(2x - 1)}^2}}}$$

Putting $$x = 1,2,3$$, .........., N we get

$$g''\left( {{3 \over 2}} \right) - g''\left( {{1 \over 2}} \right) = {{ - {2^2}} \over {{1^2}}}$$ .... (i)

$$g''\left( {{5 \over 2}} \right) - g''\left( {{3 \over 2}} \right) = {{ - {2^2}} \over {{1^2}}}$$ ..... (ii)

$$g''\left( {{7 \over 2}} \right) - g''\left( {{5 \over 2}} \right) = {{ - {2^2}} \over {{5^2}}}$$ ..... (iii)

$$g''\left( {N + {1 \over 2}} \right) - g''\left( {N - {1 \over 2}} \right) = {{ - {2^2}} \over {{{(2N - 1)}^2}}}$$ ..... (iv)

Adding all the above equations, we get

$$g''\left( {N + {1 \over 2}} \right) - g''\left( {{1 \over 2}} \right) = 4$$

$$\left[ {1 + {1 \over {{3^2}}} + {1 \over {{5^2}}}\, + \,...\, + \,{1 \over {{{(2N - 1)}^2}}}} \right]$$

</details>

---

### Q330. (JEE ADVANCED 2008 · medium)

Which of the following is true?

A. $${\left( {2 + a} \right)^2}f''\left( 1 \right) + {\left( {2 - a} \right)^2}f''\left( { - 1} \right) = 0$$
B. $${\left( {2 - a} \right)^2}f''\left( 1 \right) - {\left( {2 + a} \right)^2}f''\left( { - 1} \right) = 0$$
C. $$f'\left( 1 \right)f'\left( { - 1} \right) = {\left( {2 - a} \right)^2}$$
D. $$f'\left( 1 \right)f'\left( { - 1} \right) = -{\left( {2 + a} \right)^2}$$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = {{{x^2} - ax + 1} \over {{x^2} + ax + 1}}$$

for differentiation, we can write f(x) as

$$f(x) = 1 - {{2ax} \over {{x^2} + ax + 1}}$$

Now, on differentiation

$$f'(x) = {{2a({x^2} - 1)} \over {{{({x^2} + ax + 1)}^2}}}$$ ..... (i)

$$f'(1) = 0 = f'( - 1)$$

Then again differentiation (1)

$${({x^2} + ax + 1)^2}\,.\,2x - ({x^2} - 1)$$

$$f''(x) = 2a.\,{{2({x^2} + ax + 1)(2x + a)} \over {{{({x^2} + ax + 1)}^4}}}$$

$$f''( - 1) = {{ - 4a} \over {{{(2 - a)}^2}}}$$

$$f''(1) = {{ - 4a} \over {{{(2 - a)}^2}}}$$

Combining both

$$f''(1){(2 + a)^2} + f''( - 1){(2 - a)^2} = 0$$

</details>

---

### Q331. (JEE ADVANCED 2008 · medium)

If $$f\left( { - 10\sqrt 2 } \right) = 2\sqrt 2 ,$$ then $$f''\left( { - 10\sqrt 2 } \right) = $$

A. $${{4\sqrt 2 } \over {{7^3}{3^2}}}$$
B. $$-{{4\sqrt 2 } \over {{7^3}{3^2}}}$$
C. $${{4\sqrt 2 } \over {{7^3}3}}$$
D. $$-{{4\sqrt 2 } \over {{7^3}3}}$$

**Answer:** B

<details><summary>Solution</summary>

We have

$${y^3} - 3y + x = 0$$

Differentiate both sides we get

$$3{y^2}.y' - 3y' + 1 = 0$$ ..... (i)

Put $$y = 2\sqrt 2 ,x =  - 10\sqrt 2 $$ then

$$y'( - 10\sqrt 2 ) = {{ - 1} \over {21}}$$

Differentiate eq. (i), we get

$$3{y^2}y'' + 6y{(y')^2} - 3y'' = 0$$

Put $$y = 2\sqrt 2 ,x =  - 10\sqrt 2 ,y' = {{ - 1} \over {21}}$$ then

$$y''( - 10\sqrt 2 ) = {{ - 4\sqrt 2 } \over {{7^3}\,.\,{3^2}}}$$

</details>

---

### Q332. (JEE ADVANCED 2008 · hard)

Let $$f$$ and $$g$$ be real valued functions defined on interval $$(-1, 1)$$ such that $$g''(x)$$ is continuous, $$g\left( 0 \right) \ne 0.$$ $$g'\left( 0 \right) = 0$$, $$g''\left( 0 \right) \ne 0$$, and $$f\left( x \right) = g\left( x \right)\sin x$$ 
**STATEMENT - 1:** $$\mathop {\lim }\limits_{x \to 0} \,\,\left[ {g\left( x \right)\cot x - g\left( 0 \right)\cos ec\,x} \right] = f''\left( 0 \right)$$ and 

**STATEMENT - 2:** $$f'\left( 0 \right) = g\left( 0 \right)$$

A. Statement - 1 is True, Statement - 2 is True; Statement - 2 is a correct explanation for Statement - 1
B. Statement - 1 is True, Statement - 2 is True; Statement - 2 is **NOT** a correct explanation for Statement - 1
C. Statement - 1 is True, Statement -2 is False
D. Statement - 1 is False, Statement -2 is True

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{g(x)\cos x - g(0)} \over {\sin x}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{g'(x)\cos x - g(x)\sin x} \over {\cos x}}$$ (Applying L-Hospital rule)

$$g'(0) - 0 = 0 = f''(0)$$

Statement - 1 is True.

$$f'(x) = g(x)\cos x + g'(x)\sin x$$

$$f'(0) = g(0)$$

Statement - 2 is True.

</details>

---

### Q333. (JEE ADVANCED 2008 · medium)

The total number of local maxima and local minima of the function 

$$f(x) = \left\{ {\matrix{
   {{{(2 + x)}^3},} & { - 3 < x \le  - 1}  \cr 
   {{x^{2/3}},} & { - 1 < x < 2}  \cr 

 } } \right.$$ is

A. 0
B. 1
C. 2
D. 3

**Answer:** C

<details><summary>Solution</summary>

Given that, $$f(x) = \left\{ {\matrix{
   {{{(2 + x)}^3},} & { - 3 $$f'(x) = \left\{ {\matrix{
   {3{{(2 + x)}^2},} & { - 3 Clearly, $$f'(x)$$ changes signs from positive to negative as x passes through x $$=-1$$

$$f'(x) Also, $$f'(x)>0$$ for all $$x\in$$

$$f'(x) But $$f'(0)$$ does not exist

So, $$f(x)$$ attains a local minimum at x = 0

Hence, the total number of local maxima and local minima is 2.

</details>

---

### Q334. (JEE MAIN 2007 · medium)

The function $$f\left( x \right) = {\tan ^{ - 1}}\left( {\sin x + \cos x} \right)$$ is an incresing function in

A. $$\left( {0,{\pi  \over 2}} \right)$$
B. $$\left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$
C. $$\left( {  {\pi  \over 4},{\pi  \over 2}} \right)$$
D. $$\left( { - {\pi  \over 2},{\pi  \over 4}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

Given $$f\left( x \right) = {\tan ^{ - 1}}\left( {\sin x + \cos x} \right)$$

$$f'\left( x \right) = {1 \over {1 + {{\left( {\sin x + \cos x} \right)}^2}}}.\left( {\cos x - \sin x} \right)$$

$$ = {{\sqrt 2 .\left( {{1 \over {\sqrt 2 }}\cos x - {1 \over {\sqrt 2 }}\sin x} \right)} \over {1 + {{\left( {\sin x + \cos x} \right)}^2}}}$$

$$ = {{\left( {\cos {\pi  \over 4}.\cos x - \sin {\pi  \over 4}.\sin x} \right)} \over {1 + {{\left( {\sin x + \cos x} \right)}^2}}}$$

$$\therefore$$ $$f'\left( x \right) = {{\sqrt 2 \cos \left( {x + {\pi  \over 4}} \right)} \over {1 + {{\left( {\sin x + \cos x} \right)}^2}}}$$

if $$f'\left( x \right) > O$$ then $$f\left( x \right)$$ is increasing function.

Hence $$f(x)$$ is increasing, if $$ - {\pi  \over 2} < x + {\pi  \over 4} < {\pi  \over 2}$$

$$ \Rightarrow  - {{3\pi } \over 4} < x < {\pi  \over 4}$$

Hence, $$f(x)$$ is increasing when $$n \in \left( { - {\pi  \over 2},{\pi  \over 4}} \right)$$

</details>

---

### Q335. (JEE MAIN 2007 · easy)

A value of $$c$$ for which conclusion of Mean Value Theorem holds for the function $$f\left( x \right) = {\log _e}x$$ on the interval $$\left[ {1,3} \right]$$ is

A. $${\log _3}e$$
B. $${\log _e}3$$
C. $$2\,\,{\log _3}e$$
D. $${1 \over 2}{\log _3}e$$

**Answer:** C

<details><summary>Solution</summary>

Using Lagrange's Mean Value Theorem

Let $$f(x)$$ be a function defined on $$\left[ {a,b} \right]$$

then, $$f'\left( c \right) = {{f\left( b \right) - f\left( a \right)} \over {b - a}}\,\,\,\,\,\,\,\,\,\,\,\,....\left( i \right)$$

$$c\,\, \in \left[ {a,b} \right]$$

$$\therefore$$ Given $$f\left( x \right) = {\log _e}x$$

$$\therefore$$ $$f'\left( x \right) = {1 \over x}$$

$$\therefore$$ equation $$(i)$$ become $${1 \over c} = {{f\left( 3 \right) - f\left( 1 \right)} \over {3 - 1}}$$

$$ \Rightarrow {1 \over c} = {{{{\log }_e}3 - {{\log }_e}1} \over 2} = {{{{\log }_e}3} \over 2}$$

$$ \Rightarrow c = {2 \over {{{\log }_e}3}} \Rightarrow c = 2\,{\log _3}e$$

</details>

---

### Q336. (JEE MAIN 2007 · easy)

If $$p$$ and $$q$$ are positive real numbers such that $${p^2} + {q^2} = 1$$, then the maximum value of $$(p+q)$$ is

A. $${1 \over 2}$$
B. $${1 \over {\sqrt 2 }}$$
C. $${\sqrt 2 }$$
D. $$2$$

**Answer:** C

<details><summary>Solution</summary>

Given that $${p^2} + {q^2} = 1$$ 

$$\therefore$$ $$p = \cos \theta $$ and $$q = \sin \theta $$

Then $$p+q$$ $$ = \cos \theta  + \sin \theta $$

We know that

$$ - \sqrt {{a^2} + {b^2}}  \le a\cos \theta  + b\sin \theta  \le \sqrt {{a^2} + {b^2}} $$

$$\therefore$$ $$ - \sqrt 2  \le \cos \theta  + \sin \theta  \le \sqrt 2 $$

Hence max. value of $$p + q$$ is $$\sqrt 2 $$

</details>

---

### Q337. (JEE ADVANCED 2007 · medium)

$${{{d^2}x} \over {d{y^2}}}$$  equals

A. $${\left( {{{{d^2}y} \over {d{x^2}}}} \right)^{ - 1}}$$
B. $$ - {\left( {{{{d^2}y} \over {d{x^2}}}} \right)^{ - 1}}{\left( {{{dy} \over {dx}}} \right)^{ - 3}}$$
C. $$\left( {{{{d^2}y} \over {d{x^2}}}} \right){\left( {{{dy} \over {dx}}} \right)^{ - 2}}$$
D. $$ - \left( {{{{d^2}y} \over {d{x^2}}}} \right){\left( {{{dy} \over {dx}}} \right)^{ - 3}}$$

**Answer:** D

---

### Q338. (JEE ADVANCED 2007 · medium)

Let $$\,\,\,$$$$f\left( x \right) = 2 + \cos x$$ for all real $$X$$. 
**STATEMENT - 1:**  for eachreal $$t$$, there exists a point $$c$$ in $$\left[ {t,t + \pi } \right]$$ such that $$f'\left( c \right) = 0$$ because

**STATEMENT - 2:** $$f\left( t \right) = f\left( {t + 2\pi } \right)$$ for each real $$t$$.

A. Statement-1 is True, Statement-2 is True; Statement-2 is a correct explanation for Statement-1
B. Statement-1 is True, Statement-2 is True; Statement-2 is NOT a correct explanation for Statement-1
C. Statement-1 is True, Statement-2 is False
D. Statement-1 is False, Statement-2 is True.

**Answer:** B

---

### Q339. (JEE ADVANCED 2007 · )

$$\frac{d^{2} x}{d y^{2}}$$ equals :

A. $$\left(\frac{d^{2} y}{d x^{2}}\right)^{-1}$$
B. $$-\left(\frac{d^{2} y}{d x^{2}}\right)^{-1}\left(\frac{d y}{d x}\right)^{-3}$$
C. $$\left(\frac{d^{2} y}{d x^{2}}\right)\left(\frac{d y}{d x}\right)^{-2}$$
D. $$-\left(\frac{d^{2} y}{d x^{2}}\right)\left(\frac{d y}{d x}\right)^{-3}$$

**Answer:** D

<details><summary>Solution</summary>

Let’s start by finding the relationship between derivatives.

We know that $\frac{dy}{dx} = \left( \frac{dx}{dy} \right)^{-1}$. This just means that the derivative going from $y$ to $x$ is the reciprocal of going from $x$ to $y$.

To find the second derivative, we get the derivative of the first derivative. So, $\frac{d}{dx}\left( \frac{dy}{dx} \right) = \frac{d}{dx}\left( \frac{dx}{dy} \right)^{-1}$.

Instead of $x$, let’s write the second derivative in terms of $y$. We use the chain rule for derivatives: $\frac{d}{dx} = \frac{d}{dy} \cdot \frac{dy}{dx}$.

So, $\frac{d^2y}{dx^2} = \frac{d}{dy}\left( \frac{dx}{dy} \right)^{-1} \cdot \frac{dy}{dx}$.

Taking the derivative of $\left( \frac{dx}{dy} \right)^{-1}$ with respect to $y$ gives us $-\left( \frac{dx}{dy} \right)^{-2} \cdot \frac{d^2x}{dy^2}$.

Including the extra $\frac{dy}{dx}$ from the chain rule, we get: $\frac{d^2y}{dx^2} = -\left( \frac{dx}{dy} \right)^{-2} \frac{d^2x}{dy^2} \cdot \frac{dy}{dx}$.

Now, solve this for $\frac{d^2x}{dy^2}$:

$\frac{d^2x}{dy^2} = \frac{ - d^2y }{ dx^2 } \left( \frac{dy}{dx} \right)^{-3}$.

</details>

---

### Q340. (JEE ADVANCED 2007 · medium)

If a continuous function $$f$$ defined on the real line $$R$$, assumes positive and negative values in $$R$$ then the equation $$f(x)=0$$ has a root in $$R$$. For example, if it is known that a continuous function $$f$$ on $$R$$ is positive at some point and its minimum value is negative then the equation $$f(x)=0$$ has a root in $$R$$.

Consider $$f\left( x \right) = k{e^x} - x$$ for all real $$x$$ where $$k$$ is real constant.
The line $$y=x$$ meets $$y = k{e^x}$$ for $$k \le 0$$ at

A. no point
B. one point
C. two points
D. more than two points

**Answer:** C

---

### Q341. (JEE ADVANCED 2007 · medium)

The tangent to the curve $$y = {e^x}$$ drawn at the point $$\left( {c,{e^c}} \right)$$ intersects the line joining the  points $$\left( {c - 1,{e^{c - 1}}} \right)$$ and $$\left( {c + 1,{e^{c + 1}}} \right)$$

A. on the left of $$x=c$$
B. on the right of $$x=c$$
C. at no point
D. at all points

**Answer:** A

---

### Q342. (JEE ADVANCED 2007 · medium)

If a continuous function $$f$$ defined on the real line $$R$$, assumes positive and negative values in $$R$$ then the equation $$f(x)=0$$ has a root in $$R$$. For example, if it is known that a continuous function $$f$$ on $$R$$ is positive at some point and its minimum value is negative then the equation $$f(x)=0$$ has a root in $$R$$.

Consider $$f\left( x \right) = k{e^x} - x$$ for all real $$x$$ where $$k$$ is real constant.
For $$k>0$$, the set of all values of $$k$$ for which $$k{e^x} - x = 0$$ has two distinct roots is

A. $$\left( {0,{1 \over e}} \right)$$
B. $$\left( {{1 \over e},1} \right)$$
C. $$\left( {{1 \over e},\infty } \right)$$
D. $$\left( {0,1} \right)$$

**Answer:** A

---

### Q343. (JEE ADVANCED 2007 · easy)

If a continuous function $$f$$ defined on the real line $$R$$, assumes positive and negative values in $$R$$ then the equation $$f(x)=0$$ has a root in $$R$$. For example, if it is known that a continuous function $$f$$ on $$R$$ is positive at some point and its minimum value is negative then the equation $$f(x)=0$$ has a root in $$R$$.

Consider $$f\left( x \right) = k{e^x} - x$$ for all real $$x$$ where $$k$$ is real constant.
The positive value of $$k$$ for which $$k{e^x} - x = 0$$ has only one root is

A. $${1 \over e}$$
B. $$1$$
C. $$e$$
D. $${\log _e}2$$

**Answer:** A

---

### Q344. (JEE ADVANCED 2007 · )

Let $$f(x)$$ be differentiable on the interval (0, $$\infty$$) such that $$f(1)=1$$, and $$\mathop {\lim }\limits_{t \to x} {{{t^2}f(x) - {x^2}f(t)} \over {t - x}} = 1$$ for each $$x > 0$$. Then $$f(x)$$ is

A. $${1 \over {3x}} + {{2{x^2}} \over 3}$$
B. $$ - {1 \over {3x}} + {{4{x^2}} \over 3}$$
C. $$ - {1 \over x} + {2 \over {{x^2}}}$$
D. $${1 \over x}$$

**Answer:** A

<details><summary>Solution</summary>

We have,

$$\mathop {\lim }\limits_{t \to x} {{{t^2}f(x) - {x^2}f(t)} \over {t - x}} = 1$$

$$ \Rightarrow \mathop {\lim }\limits_{t \to x} {{2tf(x) - {x^2}f'(t)} \over {1 - 0}} = 1$$

$$ \Rightarrow 2xf(x) - {x^2}f'(x) = 1$$

$$ \Rightarrow {{{x^2}f'(x) - 2xf(x)} \over {{x^4}}} = {{ - 1} \over {{x^4}}}$$

$$ \Rightarrow {d \over {dx}}\left( {{{f(x)} \over {{x^2}}}} \right) = {{ - 1} \over {{x^4}}}$$ ...... (i)

On integrating both sides of this equation, we get

$${{f(x)} \over {{x^2}}} = {1 \over {3{x^3}}} + c$$

Now, since

$$f(1) = 1 \Rightarrow c = {2 \over 3}$$

We get

$$f(x) = {1 \over {3x}} + {2 \over 3}{x^2}$$

</details>

---

### Q345. (JEE MAIN 2006 · medium)

If  $${x^m}.{y^n} = {\left( {x + y} \right)^{m + n}},$$ then $${{{dy} \over {dx}}}$$ is

A. $${y \over x}$$
B. $${{x + y} \over {xy}}$$
C. $$xy$$
D. $${x \over y}$$

**Answer:** A

<details><summary>Solution</summary>

$${x^m}.{y^n} = {\left( {x + y} \right)^{m + n}}$$

$$ \Rightarrow m\ln x + n\ln y = \left( {m + n} \right)\ln \left( {x + y} \right)$$

Differentiating both sides.

$$\therefore$$ $${m \over x} + {n \over y}{{dy} \over {dx}} = {{m + n} \over {x + y}}\left( {1 + {{dy} \over {dx}}} \right)$$

$$ \Rightarrow \left( {{m \over x} - {{m + n} \over {x + y}}} \right) = \left( {{{m + n} \over {x + y}} - {n \over y}} \right){{dy} \over {dx}}$$

$$ \Rightarrow {{my - nx} \over {x\left( {x + y} \right)}} = \left( {{{my - nx} \over {y\left( {x + y} \right)}}} \right){{dy} \over {dx}}$$

$$ \Rightarrow {{dy} \over {dx}} = {y \over x}$$

</details>

---

### Q346. (JEE MAIN 2006 · easy)

The function $$f\left( x \right) = {x \over 2} + {2 \over x}$$ has a local minimum at

A. $$x=2$$
B. $$x=-2$$
C. $$x=0$$
D. $$x=1$$

**Answer:** A

<details><summary>Solution</summary>

$$f\left( x \right) = {x \over 2} + {2 \over x} \Rightarrow f'\left( x \right) = {1 \over 2} - {2 \over {{x^2}}} = 0$$ 

$$ \Rightarrow {x^2} = 4$$ or $$x=2,-2;$$ $$\,\,\,\,\,f''\left( x \right) = {4 \over {{x^3}}}$$

$$f''{\left. {\left( x \right)} \right]_{x = 2}} =  + ve \Rightarrow f\left( x \right)$$ 

has local min at $$x=2.$$

</details>

---

### Q347. (JEE MAIN 2006 · easy)

Angle between the tangents to the curve $$y = {x^2} - 5x + 6$$ at the points $$(2,0)$$ and $$(3,0)$$ is

A. $$\pi $$
B. $${\pi  \over 2}$$
C. $${\pi  \over 6}$$
D. $${\pi  \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

$${{dy} \over {dx}} = 2x - 5$$

$$\therefore$$ $${m_1} = {\left( {2x - 5} \right)_{\left( {2,0} \right)}} =  - 1,$$

 $${m_2} = {\left( {2x - 5} \right)_{\left( {3,0} \right)}} = 1 \Rightarrow {m_1}{m_2} =  - 1$$

i.e. the tangents are perpendicular to each other.

</details>

---

### Q348. (JEE MAIN 2006 · easy)

A triangular park is enclosed on two sides by a fence and on the third side by a straight river bank. The two sides having fence are of same length $$x$$. The maximum area enclosed by the park is

A. $${3 \over 2}{x^2}$$
B. $$\sqrt {{{{x^3}} \over 8}} $$
C. $${1 \over 2}{x^2}$$
D. $$\pi {x^2}$$

**Answer:** C

<details><summary>Solution</summary>

Area $$ = {1 \over 2}{x^2}\,\sin \,\theta $$

![](https://imagex.cdn.examgoal.net/AkGzSBMXPDNzRngUd/MjjVwUThrBkHyN21zppolrNNDnitr/Gal4s2TEIPG1quQEFXunyN/image.png)

Maximum value of $$\sin \theta $$ is $$1$$ at $$\theta  = {\pi  \over 2}$$

$${A_{\max }} = {1 \over 2}{x^2}$$

</details>

---

### Q349. (JEE ADVANCED 2006 · )

A tangent drawn to the curve $y=f(x)$ at $\mathrm{P}(x, y)$ cuts the X -axis and Y -axis at A and B respectively such that $\mathrm{BP}: \mathrm{AP}=3: 1$, given that $f(1)=1$, then

A. equation of curve is $x \frac{d y}{d x}-3 y=0$
B. normal at $(1,1)$ is $x+3 y=4$
C. curve passes through $(2,1 / 8)$
D. equation of curve is $x \frac{d y}{d x}+3 y=0$

**Answer:** C

<details><summary>Solution</summary>

We know that equation of tangent

$$ (\mathrm{Y}-y)=\frac{d y}{d x}(\mathrm{X}-x) $$

Intersection of above line with $x$-axis

i.e, $\quad \mathrm{Y}=0$

$$ \begin{aligned} \Rightarrow & & (0-y) & =\frac{d y}{d x}(\mathrm{X}-x) \\ \Rightarrow & & \mathrm{X} \frac{d y}{d x} & =x \frac{d y}{d x}-y \\ \Rightarrow & & \mathrm{X} & =x-\frac{y}{\frac{d y}{d x}} \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mguje4sc/1fbe637f-7fd8-43c7-b858-9dc22ff58f57/379f8fc0-ab2c-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mguje4sd.png)Similarly for intersection with $Y-$ axis $X=0$

$$ \begin{array}{ll} \Rightarrow & \mathrm{Y}=y+\frac{d y}{d x}(0-x) \\ \Rightarrow & \mathrm{Y}=y-x \frac{d y}{d x} \\ \text { Here, } & \frac{\mathrm{BP}}{\mathrm{AP}}=\frac{3}{1} \\ \Rightarrow & \frac{-d y}{3 y}=\frac{d x}{x} \end{array} $$

Integrating on both sides

$$ \begin{aligned} \Rightarrow & & -\int \frac{d y}{3 y} & =\int \frac{d x}{x} \\ \Rightarrow & & \frac{-1}{3} \ln y & =\ln x+\ln c \\ \Rightarrow & & \ln y & =-3 \ln x-3 \ln c \\ \Rightarrow & & \ln y & =\ln \left(x^{-3}\right)+\ln c \\ \Rightarrow & & \ln y & =\ln \left(x^{-3} \cdot c\right) \end{aligned} $$

(using properties of logarithm)

$$ \Rightarrow \quad y=\frac{c}{x^3} $$

$$ \begin{aligned} &\begin{array}{lrl} \text { Since, } & f(1) & =1 \\ \Rightarrow & c & =1 \end{array}\\ &\text { Therefore, } y=\frac{1}{x^3} \end{aligned} $$

</details>

---

### Q350. (JEE ADVANCED 2006 · )

$f(x)$ is cubic polynomial which has local maximum at $x=-1$. If $f(2)=18, f(1)=-1$ and $f(x)$ has local minima at $x=0$, then

A. the distance between $(-1,2)$ and $(a, f(A)$, where $x=a$ is the point of local minima is $2 \sqrt{5}$
B. $f(x)$ is increasing for $x \in[1,2 \sqrt{5}]$
C. $f(x)$ has local minima at $x=1$
D. the value of $f(0)=5$

**Answer:** B

<details><summary>Solution</summary>

Since, $f(x)$ has local maxima at $x=-1$

and $f^{\prime}(x)$ has local maxima at $x=0$

and we know if $f(x)$ has local maxima then $f^{\prime \prime}(x)<0$

also $f^{\prime}(x)$ has local maxima then $f^{\prime \prime}(x)=0$

So, Let us assume $f^{\prime \prime}(x)=\lambda x$

$$ \begin{array}{r} (\because \lambda x=0 \text { at } x=0 \text { and } \\ \lambda x<0 \text { at } x=-1) \end{array} $$

$$ \begin{aligned} & \Rightarrow \quad f^{\prime}(x)=\lambda \frac{x^2}{2}+c \\ & \text { As } \quad f^{\prime}(-1)=0 \\ & \Rightarrow \quad \frac{\lambda}{2}=-c \Rightarrow \quad \lambda=-2 c \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(i)\end{aligned} $$

Again integrating $f^{\prime}(x)$, we have

$$ f(x)=\frac{\lambda x^3}{6}+c x+d $$

Since $\quad f(2)=18$ and $f(1)=-1$

$$ \lambda\left(\frac{8}{6}\right)+2 c+d=18 \text { and } \frac{\lambda}{6}+c+d=-1 $$

Use $\quad \lambda=-2 c$ in above equations.

$$ \Rightarrow-2 c \times \frac{4}{3}+2 c+d=18 \text { and } \frac{-2 c}{6}+c+d=-1 $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgujwcnx/aec25e43-8bd7-4d8d-98c1-2eeb2326a561/3245dcd0-ab2e-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mgujwcny.png)

$$ \begin{aligned} &\begin{aligned} \Rightarrow & -2 c+3 d=54 \text { and } 4 c+6 d=-6 \text { or } \\ & 2 c+3 d=-3 \end{aligned}\\ &\text { Adding above equation. }\\ &\begin{aligned} 6 d & =51 \Rightarrow d=\frac{17}{2} \\ \text { and } c & =\frac{54-3 d}{-2}=\frac{-57}{4} \\ \lambda & =-2 c \\ & =\frac{57}{2} \\ \therefore \quad f(x) & =\frac{57}{2} \times \frac{x^3}{6}-\frac{57}{4} x+\frac{17}{2} \\ f(x) & =\frac{1}{4}\left(19 x^3-57 x+34\right) \\ f^{\prime}(x) & =\frac{1}{4}\left(57 x^2-57\right) \end{aligned} \end{aligned} $$

for $\max$ or $\min \frac{57 x^2-57}{4}=0$

$$ x^2-1=0 \quad \Rightarrow \quad x= \pm 1 $$

$\therefore \quad$ Critical points are $x=-1$ and $x=1$

Now, $f^{\prime \prime}(x)=\frac{114 x}{4}$

$f^{\prime \prime}(-1)<0 \Rightarrow$ At $x=-1 f(x)$ is maximum

$f^{\prime \prime}(1)>0 \Rightarrow$ At $x=1 \quad f(x)$ is minimum

And $f(x)$ is increasing for $x>1$

Therefore $f(x)$ is increasing for $x \in[1,2 \sqrt{5}]$

</details>

---

### Q351. (JEE ADVANCED 2006 · )

$$ \begin{aligned} & f(x)=\left\{\begin{array}{cc} e^x, & 0 \leq x \leq 1 \\ 2-e^{x-1}, & 1 < x \leq 2 \\ x-e, & 2 < x \leq 3 \end{array} \quad\right. \text { and } \\ & g(x)=\int_0^x f(t) d t, x \in[1,3] \text { then } g(x) \text { has } \end{aligned} $$

A. local maxima at $x=1+\ln 2$ and local $\operatorname{minima}$ at $x=e$
B. local maxima at $x=1$ and local minima at $x=2$
C. no local maxima
D. no local minima

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} g(x) & =\int_0^x f(t) d t \quad x \in[1,3] \\ \therefore & g^{\prime}(x)=f(x)=\left\{\begin{array}{cc} e^x & 0 \leq x \leq 1 \\ 2-e^{x-1} & 1 < x \leq 2 \\ x-e & 2 < x \leq 3 \end{array}\right. \end{aligned} $$

$$ \begin{aligned} &\text { Now, calculating critical points }\\ &\begin{aligned} g^{\prime}(x) & =0 \\ \text { i.e, } \quad e^x & =0,2-e^{x-1}=0, \text { and } x-e=0 \end{aligned} \end{aligned} $$

$$ \Rightarrow \quad x=-\infty, 2=e^{x-1} \text { and } x=e $$

$$ \begin{aligned} \ln 2 & =(x-1) \ln e \\ x-1 & =\ln 2 \\ x & =1+\ln 2 \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mguk6zz8/a6aeabd0-3449-4133-aba4-5f63b1e470d9/5a5fb640-ab2f-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mguk6zza.png)Therefore, critical points

$$ \begin{aligned} x & =1+\ln 2 \text { and } x=e \\ g^{\prime \prime}(1+\ln 2) & =-e^{\ln 2}<0 \\ \Rightarrow \quad g(x) \text { is maximum at } x & =1+\ln 2 \\ g^{\prime \prime}(e) & =1>0 \\ \Rightarrow \quad g(x) \text { is minimum at } x & =e \end{aligned} $$

Since, from graph $f(x)$ is discontinuous at $x=1$

Then we get local max at $x=1$ and

Local minima at $x=2$.

</details>

---

### Q352. (JEE ADVANCED 2006 · )

If $f(x)$ is a twice differentiable function such that $f(A)=0, f(B)=2, f(C)=-1, f(D)=2$, $f(e)=0$, where $a < b < c < d < e$, then the minimum number of zeroes of $g(x)=\left(f^{\prime}(x)\right)^2 +f^{\prime \prime}(x) f(x)$ in the interval $[a, e]$ is :


**Answer:** 6

<details><summary>Solution</summary>

$$ \begin{aligned} & \quad g(x)=\left(f^{\prime}(x)\right)^2+f^{\prime \prime}(x) f(x) \\ & \Rightarrow \quad \frac{d}{d x}\left[f^{\prime}(x) \cdot f(x)\right]=\left[f^{\prime}(x)\right]^2+f^{\prime \prime}(x) f(x) \\ & \Rightarrow \quad g(x)=\frac{d}{d x}\left[f^{\prime}(x) \cdot f(x)\right] \\ & \text { Let, } \quad h(x)=f^{\prime}(x) f(x) \end{aligned} $$

Now, estimate graph of $f(x)$

From given data.

$$ \begin{aligned} & f(a)=0 \\ & f(b)=2 \\ & f(c)=-1 \\ & f(d)=2 \\ & f(e)=0 \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgum70w6/1980f1ec-ff66-42b6-97ff-beea8140c609/2d56ce60-ab37-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mgum70w7.png)Also  a < b < c < d < e 

$\Rightarrow f(x)$ has minimum four zeros (as the graph intersecting $x$-axis 4 times) 

There must be there critical points 

Where $f^{\prime}(x)=0$ (from graph) 

Therefore, $h(x)$ must have 7 minimum solutions.

Now, $g(x)=h^{\prime}(x)$ must have 6 minimum zeroes.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgum724a/61344a8a-fcc2-4329-b832-37abe79b3fc6/2e491da0-ab37-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mgum724b.png)

</details>

---

### Q353. (JEE ADVANCED 2006 · )

If $$f(x)$$ is a twice differentiable function such that $$f(A)=0, f(B)=2, f(C)=-1, f(D)=2$$, $$f(e)=0$$, where $$a < b < c < d < e$$, then the minimum number of zeroes of $$g(x)=\left(f'(x)\right)^{2}+f''(x) f(x)$$ in the interval $$[a, e]$$ is :


**Answer:** 6

<details><summary>Solution</summary>

$$\begin{aligned}
& g(x)=\left(f^{\prime}(x)\right)^{2}+f^{\prime \prime}(x) f(x) \\
& \Rightarrow \frac{d}{d x}\left[f^{\prime}(x) \cdot f(x)\right]=\left[f^{\prime}(x)\right]^{2}+f^{\prime \prime}(x) f(x) \\
& \Rightarrow \quad g(x)=\frac{d}{d x}\left[f^{\prime}(x) \cdot f(x)\right] \\
& \text { Let, } \quad h(x)=f^{\prime}(x) f(x) \\
& \text { Now, estimate graph of } f(x) \\
& \text { From given data. } \\
& f(a)=0 \\
& f(b)=2 \\
& f(c)=-1 \\
& f(d)=2 \\
& f(e)=0
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgw2njwv/90075744-9a6f-4407-89b8-e99bc5b7d43a/53b19900-ac04-11f0-8a1c-9d7c30004676/file-jaoe38c1mgw2njww.png)

Also $$a < b < c < d < e$$

$$\Rightarrow f(x)$$ has minimum four zeros (as the graph intersecting $$x$$-axis 4 times)

There must be there critical points

Where $$f'(x)=0$$ (from graph)

Therefore, $$h(x)$$ must have 7 minimum solutions.

Now, $$g(x)=h'(x)$$ must have 6 minimum zeroes.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgw2o9vf/5e4445b8-3551-4ab6-a04a-d3cffb0e536d/67bf1cb0-ac04-11f0-8a1c-9d7c30004676/file-jaoe38c1mgw2o9vg.png)

</details>

---

### Q354. (JEE MAIN 2005 · medium)

Let f be differentiable for all x. If f(1) = -2 and f'(x) $$ \ge $$ 2 for

x $$ \in \left[ {1,6} \right]$$, then

A. f(6) $$ \ge $$ 8
B. f(6) < 8
C. f(6) < 5
D. f(6) = 5

**Answer:** A

<details><summary>Solution</summary>

As $$\,\,f\left( 1 \right) =  - 2\,\,\& \;\,f'\left( x \right) \ge 2\,\forall x \in \left[ {1,6} \right]$$

Applying Lagrange's mean value theorem

$${{f\left( 6 \right) - f\left( 1 \right)} \over 5} = f'\left( c \right) \ge 2$$

$$ \Rightarrow f\left( 6 \right) \ge 10 + f\left( 1 \right)$$

$$ \Rightarrow f\left( 6 \right) \ge 10 - 2$$

$$ \Rightarrow f\left( 6 \right) \ge 8.$$

</details>

---

### Q355. (JEE MAIN 2005 · medium)

A function is matched below against an interval where it is supposed to be
increasing. Which of the following pairs is incorrectly matched?

A. Interval
    Function
  
  
    (- $$\infty $$, $$\infty $$)
    x^{3} - 3x^{2} + 3x + 3
B. Interval
    Function
  
  
    [2, $$\infty $$)
    2x^{3} - 3x^{2} - 12x + 6
C. Interval
    Function
  
  
    $$\left( { - \infty ,{1 \over 3}} \right]$$
    3x^{2} - 2x + 1
D. Interval
    Function
  
  
    ($$ - \infty $$, - 4 )
    x^{3} + 6x^{2} + 6

**Answer:** C

<details><summary>Solution</summary>

Clearly function $$f\left( x \right) = 3{x^2} - 2x + 1$$ is increasing

 when $$f'\left( x \right) = 6x - 2 \ge 0 \Rightarrow \,\,\,\,\,x \in \left[ {1/3,\left. \infty  \right)} \right.$$

$$\therefore$$ $$f(x)$$ is incorrectly matched with $$\left( { - \infty ,{1 \over 3}} \right)$$

</details>

---

### Q356. (JEE MAIN 2005 · medium)

The normal to the curve 

$$x = a\left( {\cos \theta  + \theta \sin \theta } \right),y = a\left( {\sin \theta  - \theta \cos \theta } \right)$$ at any point

$$\theta\, '$$ is such that

A. it passes through the origin
B. it makes an angle $${\pi  \over 2} + \theta $$ with the $$x$$-axis
C. it passes through $$\left( {a{\pi  \over 2}, - a} \right)$$
D. it is at a constant distance from the origin

**Answer:** D

<details><summary>Solution</summary>

$$x = a\left( {\cos \theta  + \theta \sin \theta } \right)$$

$$ \Rightarrow {{dx} \over {d\theta }} = a\left( { - \sin \theta  + \sin \theta  + \theta \cos \theta } \right)$$

$$ \Rightarrow {{dx} \over {d\theta }} = a\theta \cos \theta \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

$$y = a\left( {\sin \theta  - \theta \cos \theta } \right)$$

$${{dy} \over {d\theta }} = a\left[ {\cos \theta  - \cos \theta  + \theta \sin \theta } \right]$$

$$ \Rightarrow {{dy} \over {d\theta }} = a\theta \sin \theta \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 2 \right)$$ 

From equations $$(1)$$ and $$(2),$$ we get 

$${{dy} \over {dx}} = \tan \theta  \Rightarrow $$ Slope of normal $$ =  - \cot \,\theta $$

Equation of normal at 

$$'\theta '$$ is $$y - a\left( {\sin \theta  - \theta \cos \theta } \right)$$

$$ =  - \cot \theta \left( {x - a\left( {\cos \theta  + \theta \sin \theta } \right)} \right.$$

$$ \Rightarrow y\sin \theta  - a{\sin ^2}\theta  + a\,\,\theta \cos \theta \sin \theta $$

$$ =  - x\cos \theta  + a{\cos ^2}\theta  + a\,\theta \sin \theta \cos \theta $$

$$ \Rightarrow x\cos \theta  + y\sin \theta  = a$$

Clearly this is an equation of straight line - 

which is at a constant distance $$'a'$$ from origin.

</details>

---

### Q357. (JEE MAIN 2005 · medium)

A spherical iron ball $$10$$ cm in radius is coated with a layer of ice of uniform thickness that melts at a rate of $$50$$ cm$$^3$$ /min. When the thickness of ice is $$5$$ cm, then the rate at which the thickness of ice decreases is

A. $${1 \over {36\pi }}$$ cm/min
B. $${1 \over {18\pi }}$$ cm/min
C. $${1 \over {54\pi }}$$ cm/min
D. $${5 \over {6\pi }}$$ cm/min

**Answer:** B

<details><summary>Solution</summary>

Given that

$${{dv} \over {dt}} = 50\,c{m^3}/\min $$

$$ \Rightarrow {d \over {dt}}\left( {{4 \over 3}\pi {r^3}} \right) = 50$$

$$ \Rightarrow 4\pi {r^2}{{dr} \over {dt}} = 50$$

$$ \Rightarrow {{dr} \over {dt}} = {{50} \over {4\pi {{\left( {15} \right)}^2}}} = {1 \over {18\pi }}\,\,cm/\min \,\,$$

(here $$r=10+5)$$

</details>

---

### Q358. (JEE MAIN 2005 · medium)

If the equation $${a_n}{x^n} + {a_{n - 1}}{x^{n - 1}} + ........... + {a_1}x = 0$$

$${a_1} \ne 0,n \ge 2,$$ has a positive root $$x = \alpha $$, then the equation 

$$n{a_n}{x^{n - 1}} + \left( {n - 1} \right){a_{n - 1}}{x^{n - 2}} + ........... + {a_1} = 0$$ has a positive root, which is

A. greater than  $$\alpha $$
B. smaller than $$\alpha $$
C. greater than or equal to smaller than $$\alpha $$
D. equal to smaller than $$\alpha $$

**Answer:** B

<details><summary>Solution</summary>

Let $$f\left( x \right) = {a_n}{x^n} + {a_{n - 1}}{x^{n - 1}} + ........... + {a_1}x = 0$$

The other given equation, 

$$na{}_n{x^{n - 1}} + \left( {n - 1} \right){a_{n - 1}}{x^{n - 2}} + .... + {a_1} = 0 = f'\left( x \right)$$

Given $${a_1} \ne 0 \Rightarrow f\left( 0 \right) = 0$$

Again $$f(x)$$ has root $$\alpha ,\,\,\, \Rightarrow f\left( \alpha  \right) = 0$$

$$\therefore$$ $$\,\,\,\,\,f\left( 0 \right) = f\left( \alpha  \right)$$

$$\therefore$$ By Roll's theorem $$f'(x)=0$$  has root be- 

tween $$\left( {0,\alpha } \right)$$

Hence $$f'(x)$$ has a positive root smaller than $$\alpha .$$

</details>

---

### Q359. (JEE MAIN 2005 · medium)

Area of the greatest rectangle that can be inscribed in the 

ellipse $${{{x^2}} \over {{a^2}}} + {{{y^2}} \over {{b^2}}} = 1$$

A. $$2ab$$
B. $$ab$$
C. $$\sqrt {ab} $$
D. $${a \over b}$$

**Answer:** A

<details><summary>Solution</summary>

Area of rectangle $$ABCD$$ $$ = 2a\,\cos \,\theta $$

$$\left( {2b\,\sin \,\theta } \right) = 2ab\,\sin \,2\theta $$

![](https://imagex.cdn.examgoal.net/PGCW3lDwFCxsPE6Hp/P3sclLK43NAq1COgOK9IRuSE8HwoY/VyIzdO9hLWTrsFUOLTPk7l/image.png)

$$ \Rightarrow $$ Area of greatest rectangle is equal to  $$2ab$$

When $$\sin \,2\theta  = 1.$$

</details>

---

### Q360. (JEE MAIN 2005 · easy)

A lizard, at an initial distance of 21 cm behind an insect moves from rest with an acceleration of $2 \mathrm{~cm} / \mathrm{s}^2$ and pursues the insect which is crawling uniformly along a straight line at a speed of $20 \mathrm{~cm} / \mathrm{s}$. Then the lizard will catch the insect after :

A. 20 s
B. 1 s
C. 21 s
D. 24 s

**Answer:** C

<details><summary>Solution</summary>

The motion of the lizard, which starts from rest and accelerates at a rate of $a = 2 \, \text{cm/s}^2$, can be described by the equation of motion :

$D_l = \frac{1}{2} a t^2$

where $D_l$ is the distance the lizard travels, $a$ is its acceleration, and $t$ is the time.

The insect, moving at a constant speed of $v = 20 \, \text{cm/s}$, has a motion that can be simply described as:

$D_i = v t$

where $D_i$ is the distance the insect travels, $v$ is its velocity, and $t$ is the time.

Since the lizard starts 21 cm behind the insect and needs to catch up, it must travel the distance the insect travels plus an additional 21 cm. Equating these two distances gives us :

$\frac{1}{2} a t^2 = v t + 21$

Substituting the given values into this equation gives :

$t^2 = \frac{(v t + 21) \cdot 2}{a}$

Substituting $a = 2 \, \text{cm/s}^2$ and $v = 20 \, \text{cm/s}$, we simplify to :

$t^2 = 20t + 21$

This simplifies to a quadratic equation :

$t^2 - 20t - 21 = 0$

Solving this quadratic equation for $t$ gives the solutions $t = 21 \, \text{s}$ and $t = -1 \, \text{s}$. Since time cannot be negative, we discard the -1 s solution. Therefore, the lizard will catch the insect after 21 seconds.

So, the correct answer is **Option C : 21 s**.

</details>

---

### Q361. (JEE ADVANCED 2005 · medium)

If $$f(x)$$ is a twice differentiable function and given that $$f\left( 1 \right) = 1;f\left( 2 \right) = 4,f\left( 3 \right) = 9$$, then

A. $$f''\left( x \right) = 2$$ for $$\forall x \in \left( {1,3} \right)$$
B. $$f''\left( x \right) = f'\left( x \right) = 5$$ for some $$x \in \left( {2,3} \right)$$
C. $$f''\left( x \right) = 3$$ for  $$\forall x \in \left( {2,3} \right)$$
D. $$f''\left( x \right) = 2$$ for some $$x \in \left( {1,3} \right)$$

**Answer:** D

---

### Q362. (JEE ADVANCED 2005 · hard)

$$f(x)$$ is a differentiable function and $$g(x)$$ is a double differentiable

 function such that $$\left| {f\left( x \right)} \right| \le 1$$ and $$f'(x)=g(x).$$ 

If $${f^2}\left( 0 \right) + {g^2}\left( 0 \right) = 9.$$ Prove that there exists some $$c \in \left( { - 3,3} \right)$$ 

such that $$g(c).g''(c)<0.$$


**Answer:** Solve it.

---

### Q363. (JEE ADVANCED 2005 · )

If $$f(x)$$ is a differentiable function and $$g(x)$$ is a double differentiable function such that $$|f(x)| \leq 1$$ and $$f'(x)=g(x)$$, where,$$f^{2}(0)+g^{2}(0)=9$$ then prove that there exists some $$c \in(-3,3)$$ such that $$g(c) \circ g^{n}(c) < 0$$.


**Answer:** Proved

<details><summary>Solution</summary>

$$f(x)$$ is differentiable function and $$g(x)$$ is double differentiable function.

let $$f(x) = {{{x^3}} \over 3} + 9,g(x) = {x^2}$$

$$f'(x) = {x^2}$$

So, the function satisfies the criteria $$f'(x) = g(x)$$

Also, the two function

$${f^2}(0) = 0 + 9 = 9$$

$${g^2}(0) = 0$$

$$ \Rightarrow {f^2}(0) + {g^2}(0) = 9$$

$$|f(x)| \le 1$$

$$ \Rightarrow \left| {{{{x^3}} \over 3} + 9} \right| \le 1$$

$$ \Rightarrow  - 1 \le {{{x^3}} \over 3} + 9 \le 1$$

$$ \Rightarrow  - 10 \le {{{x^3}} \over 3} \le  - 8$$

$$ \Rightarrow  - 30 \le {x^3} \le  - 24$$

$$ \Rightarrow {( - 30)^{{1 \over 3}}} \le x \le {( - 24)^{{1 \over 3}}}$$

$$ \Rightarrow ( - 3.10) \le x \le  - 2.88$$

Now, $$g(c) = {c^2}$$

$$g'(x) = 2x$$

$$g''(x) = 2$$

It is given $$g(c).~g''(c) $$\Rightarrow 2c^2 $$\Rightarrow c As $$x$$ lies between $$-2.88$$ to $$-3.10$$

So, $$c$$ lies between $$[-3,3]$$

</details>

---

### Q364. (JEE ADVANCED 2005 · medium)

If $$P(x)$$ is a polynomial of degree less than or equal to $$2$$ and $$S$$ is the set of all such  polynomials so that $$P(0)=0$$, $$P(1)=1$$ and $$P'\left( x \right) > 0\,\,\forall x \in \left[ {0,1} \right],$$ then

A. $$S = \phi $$
B. $$S = ax + \left( {1 - a} \right){x^2}\,\,\forall \,a \in \left( {0,2} \right)$$
C. $$S = ax + \left( {1 - a} \right){x^2}\,\,\forall \,a \in \left( {0,\infty } \right)$$
D. $$S = ax + \left( {1 - a} \right){x^2}\,\,\forall \,a \in \left( {0,1} \right)$$

**Answer:** B

---

### Q365. (JEE ADVANCED 2005 · )

If $$\left|f\left(x_{1}\right)-f\left(x_{2}\right)\right| \leq\left(x_{1}-x_{2}\right)^{2}$$, for all $$x_{1}, x_{2} \in$$ $$\mathbb{R}$$. Find the equation of tangent to the curve $$y=f(x)$$ at the point $$(1,2)$$.

A. $$y-2=0$$
B. $$3y-2=0$$
C. $$3y-5=0$$
D. $$5y-3=0$$

**Answer:** A

<details><summary>Solution</summary>

Required equation of tangent is $$y-2=0$$.

As $$\left|f\left(x_{1}\right)-f\left(x_{2}\right)\right| \leq\left(x_{1}-x_{2}\right)^{2} \forall x_{1}, x_{2} \in \mathrm{R}$$

$$\Rightarrow\left|\frac{f\left(x_{1}\right)-f\left(x_{2}\right)}{x_{1}-x_{2}}\right| \leq\left|x_{1}-x_{2}\right|\left(x^{2}=|x|^{2}\right)$$

$$\therefore \quad \lim_\limits{x_{1} \rightarrow x_{2}}\left|\frac{f\left(x_{1}\right)-f\left(x_{2}\right)}{x_{1}-x_{2}}\right| \leq \lim_\limits{x_{1}-x_{2}}\left|x_{1}-x_{2}\right|$$

$$\Rightarrow\left|f^{\prime}\left(x_{1}\right)\right| \leq 0, \forall x_{1} \in \mathrm{R}$$

$$\therefore\left|f^{\prime}(x)\right| \leq 0$$ But $$\left|f^{\prime}(x)\right| \geq 0$$

Hence, $$f^{\prime}(x)=0$$

$$\Rightarrow f(x)$$ is a constant function.

$$\Rightarrow$$ Equation of tangent at $$(1,2)$$ is

$$\frac{y-2}{x-1}=f^{\prime}(x) \text { or } y-2=0 \quad\left(\because f^{\prime}(x)=0\right)
$$

i.e., $$y=2$$ or $$y-2=0$$ is required tangent.

</details>

---

### Q366. (JEE ADVANCED 2005 · )

If $$p(x)$$ be a polynomial of degree 3 satisfying $$p(-1)=10, p(1)=-6$$ and $$p(x)$$ has maximum at $$x=-1$$ and $$p'(x)$$ has minima at $$x=1$$. Find the distance between the local maximum and local minimum of the curve.

A. $$2\sqrt{65}$$
B. $$\sqrt{65}$$
C. $$4\sqrt{65}$$
D. $$4\sqrt{75}$$

**Answer:** C

<details><summary>Solution</summary>

Let the polynomial be $$p(x) = a{x^3} + b{x^2} + cx + d$$.

We know $$p(-1) = 10$$. So, $$-a + b - c + d = 10$$.

We also know $$p(1) = -6$$. So, $$a + b + c + d = -6$$.

It is given that $$p(x)$$ has a maximum at $$x = -1$$. For a maximum or minimum, the first derivative is zero: $$p'(-1) = 0$$.

First, find the derivative: $$p'(x) = 3a{x^2} + 2bx + c$$.

Plug in $$x = -1$$ in the derivative: $$3a(-1)^2 + 2b(-1) + c = 0$$, which means $$3a - 2b + c = 0$$.

It is given that $$p'(x)$$ has a minimum at $$x = 1$$. For a minimum or maximum of the derivative, the second derivative is zero: $$p''(1) = 0$$.

Find the second derivative: $$p''(x) = 6a x + 2b$$.

Plug in $$x = 1$$: $$6a(1) + 2b = 0$$, which gives $$6a + 2b = 0$$.

Now, we have four equations:

1) $$-a + b - c + d = 10$$ 

2) $$a + b + c + d = -6$$

3) $$3a - 2b + c = 0$$

4) $$6a + 2b = 0$$

Solving these equations, we find: 

$$a = 1$$, $$b = -3$$, $$c = -9$$, $$d = 5$$

So the polynomial is $$p(x) = x^3 - 3x^2 - 9x + 5$$.

Find where $$p'(x) = 0$$ (for local maximum and minimum points). 

$$p'(x) = 3x^2 - 6x - 9$$

Set this equal to zero: $$3x^2 - 6x - 9 = 0$$

Divide both sides by 3: $$x^2 - 2x - 3 = 0$$

Factorize: $$(x + 1)(x - 3) = 0$$

So $$x = -1$$ and $$x = 3$$.

At $$x = -1$$, we have a maximum and at $$x = 3$$, we have a minimum.

Calculate the points: 

At $$x = -1$$, $$p(-1) = 10$$, so the point is $$(-1, 10)$$.

At $$x = 3$$, $$p(3) = (3)^3 - 3(3)^2 - 9 \times 3 + 5 = 27 - 27 - 27 + 5 = -22$$, so the point is $$(3, -22)$$.

The distance between these two points is: 

$$\sqrt{(3 - (-1))^2 + ((-22) - 10)^2}$$

$$= \sqrt{(4)^2 + (-32)^2}$$

$$= \sqrt{16 + 1024} = \sqrt{1040} = 4\sqrt{65}$$

</details>

---

### Q367. (JEE ADVANCED 2005 · medium)

If  $$\left| {f\left( {{x_1}} \right) - f\left( {{x_2}} \right)} \right| < {\left( {{x_1} - {x_2}} \right)^2},$$ for all $${x_1},{x_2} \in R$$. Find the equation of tangent to the cuve $$y = f\left( x \right)$$ at the point $$(1, 2)$$.


**Answer:** $$y=2$$

---

### Q368. (JEE ADVANCED 2005 · hard)

If $$p(x)$$ be a polynomial of degree $$3$$ satisfying $$p(-1)=10, p(1)=-6$$ and $$p(x)$$ has maxima at $$x=-1$$ and $$p'(x)$$ has minima at $$x=1$$. Find the distance between the local maxima and local minima of the curve.


**Answer:** $$4\sqrt {65} $$ 

---

### Q369. (JEE MAIN 2004 · easy)

If $$x = {e^{y + {e^y} + {e^{y + .....\infty }}}}$$ , $$x > 0,$$ then $${{{dy} \over {dx}}}$$ is

A. $${{1 + x} \over x}$$
B. $${1 \over x}$$
C. $${{1 - x} \over x}$$
D. $${x \over {1 + x}}$$

**Answer:** C

<details><summary>Solution</summary>

$$x = {e^{y + {e^{y + .....\infty }}}}\,\, \Rightarrow x = {e^{y + x}}.$$ 

Taking log.

$$\log \,\,x = y + x$$

$$ \Rightarrow {1 \over x} = {{dy} \over {dx}} + 1$$

$$ \Rightarrow {{dy} \over {dx}} = {1 \over x} - 1 = {{1 - x} \over x}$$

</details>

---

### Q370. (JEE MAIN 2004 · medium)

The normal to the curve x = a(1 + cos $$\theta $$), $$y = a\sin \theta $$ at $$'\theta '$$ always passes through the fixed point

A. $$(a, a)$$
B. $$(0, a)$$
C. $$(0, 0)$$
D. $$(a, 0)$$

**Answer:** D

<details><summary>Solution</summary>

$${{dx} \over {d\theta }} =  - a\sin \theta $$ and $${{dy} \over {d\theta }} = a\cos \theta $$

$$\therefore$$ $${{dy} \over {dx}} =  - \cot \theta .$$

$$\therefore$$ The slope of the normal at $$\theta  $$ = $$ - {1 \over { - \cot \theta }}$$$$= \tan \theta $$

$$\therefore$$ The equation of the normal at $$\theta $$ is

$$y - a\sin \theta  = \tan \theta \left( {x - a - a\cos \theta } \right)$$

$$ \Rightarrow $$ $$y - a\sin \theta  =$$ $${{\sin \theta } \over {\cos \theta }}$$ $$\left( {x - a - a\cos \theta } \right)$$

$$ \Rightarrow y\cos \theta  - a\sin \theta \cos \theta $$

$$\,\,\,\,\,\,\,\,\,\,\,$$ $$ = x\sin \theta  - a\sin \theta  - a\sin \theta \cos \theta $$

$$ \Rightarrow x\sin \theta  - y\cos \theta  = a\sin \theta $$

$$ \Rightarrow y = \left( {x - a} \right)\tan \theta $$

which always passes through $$(a, 0)$$

</details>

---

### Q371. (JEE MAIN 2004 · easy)

A function $$y=f(x)$$ has a second order derivative $$f''\left( x \right) = 6\left( {x - 1} \right).$$ If its graph passes through the point $$(2, 1)$$ and at that point the tangent to the graph is $$y = 3x - 5$$, then the function is :

A. $${\left( {x + 1} \right)^2}$$
B. $${\left( {x - 1} \right)^3}$$
C. $${\left( {x + 1} \right)^3}$$
D. $${\left( {x - 1} \right)^2}$$

**Answer:** B

<details><summary>Solution</summary>

$$f''\left( x \right) = 6\left( {x - 1} \right).$$ Inegrating, 

we get $$f'\left( x \right) = 3{x^2} - 6x + c$$

Slope at  $$\left( {2,1} \right) = f'\left( 2 \right) = c = 3$$

$$\left[ {\,\,} \right.$$ As slope of tangent at $$(2, 1)$$ is $$3$$ $$\left. {\,\,} \right]$$

$$\therefore$$ $$f'\left( x \right) = 3{x^2} - 6x + 3 = 3{\left( {x - 1} \right)^2}$$

Inegrating again, we get 

$$f\left( x \right) = {\left( {x - 1} \right)^3} + D$$

The curve passes through $$(2,1)$$ 

$$ \Rightarrow 1 = {\left( {2 - 1} \right)^3} + D \Rightarrow D = 0$$

$$\therefore$$ $$f\left( x \right) = {\left( {x - 1} \right)^3}$$

</details>

---

### Q372. (JEE MAIN 2004 · medium)

If $$2a+3b+6c=0$$,  then at least one root of the equation 

$$a{x^2} + bx + c = 0$$ lies in the interval

A. $$(1, 3)$$
B. $$(1, 2)$$
C. $$(2, 3)$$
D. $$(0, 1)$$

**Answer:** D

<details><summary>Solution</summary>

Let us define a function

$$f\left( x \right) = {{ax{}^3} \over 3} + {{b{x^2}} \over 2} + cx$$

Being polynomial, it is continuous and differentiable, also, 

$$f\left( 0 \right) = 0\,$$ and $$\,\,f\left( 1 \right) = {a \over 3} + {b \over 2} + c$$

$$ \Rightarrow f\left( 1 \right) = {{2a + 3b + 6c} \over 6} = 0$$ (given)

$$\therefore$$ $$f\left( 0 \right) = f\left( 1 \right)$$

$$\therefore$$ $$f(x)$$ satisfies all conditions of Rolle's theorem

therefore $$f'\left( x \right) = 0$$ has a root in $$\left( {0,1} \right)$$

i.e. $$a{x^2} + bx + c = 0$$ has at lease one root in $$(0, 1)$$

</details>

---

### Q373. (JEE MAIN 2004 · easy)

A point on the parabola $${y^2} = 18x$$ at which the ordinate increases at twice the rate of the abscissa is

A. $$\left( {{9 \over 8},{9 \over 2}} \right)$$
B. $$(2, -4)$$
C. $$\left( {{-9 \over 8},{9 \over 2}} \right)$$
D. $$(2, 4)$$

**Answer:** A

<details><summary>Solution</summary>

$${y^2} = 18x \Rightarrow 2y{{dy} \over {dx}} = 18 \Rightarrow {{dy} \over {dx}} = {9 \over y}$$

Given $${{dy} \over {dx}} = 2 \Rightarrow {9 \over 2} = 2 \Rightarrow y = {9 \over 2}$$ 

Puting in $${y^2} = 18x \Rightarrow x = {9 \over 8}$$

$$\therefore$$ Required point is $$\left( {{9 \over 8},{9 \over 2}} \right)$$

</details>

---

### Q374. (JEE ADVANCED 2004 · easy)

If $$y$$ is a function of $$x$$ and log $$(x+y)-2xy=0$$, then the value of $$y'(0)$$ is equal to

A. $$1$$
B. $$-1$$
C. $$2$$
D. $$0$$

**Answer:** A

---

### Q375. (JEE ADVANCED 2004 · medium)

If $$f\left( x \right) = {x^a}\log x$$ and $$f\left( 0 \right) = 0,$$ then the value of $$\alpha $$ for which Rolle's theorem can be applied in $$\left[ {0,1} \right]$$ is

A. $$-2$$
B. $$-1$$
C. $$0$$
D. $$1/2$$

**Answer:** D

---

### Q376. (JEE ADVANCED 2004 · easy)

If $$f\left( x \right) = {x^3} + b{x^2} + cx + d$$ and $$0 < {b^2} < c,$$ then in $$\left( { - \infty ,\infty } \right)$$

A. $$f\left( x \right)$$ is a strictly increasing function
B. $$f\left( x \right)$$ has a local maxima
C. $$f\left( x \right)$$ is a strictly decreasing function
D. $$f\left( x \right)$$ is bounded

**Answer:** A

---

### Q377. (JEE ADVANCED 2004 · medium)

Prove that for $$x \in \left[ {0,{\pi  \over 2}} \right],$$ $$\sin x + 2x \ge {{3x\left( {x + 1} \right)} \over \pi }$$. Explain 

the identity if any used in the proof.


**Answer:** Solve it.

---

### Q378. (JEE ADVANCED 2004 · hard)

Using Rolle's theorem, prove that there is at least one root 

in $$\left( {{{45}^{1/100}},46} \right)$$ of the polynomial 

$$P\left( x \right) = 51{x^{101}} - 2323{\left( x \right)^{100}} - 45x + 1035$$.


**Answer:** Solve it.

---

### Q379. (JEE MAIN 2003 · medium)

If $$f\left( x \right) = {x^n},$$ then the value of 
$$f\left( 1 \right) - {{f'\left( 1 \right)} \over {1!}} + {{f''\left( 1 \right)} \over {2!}} - {{f'''\left( 1 \right)} \over {3!}} + ..........{{{{\left( { - 1} \right)}^n}{f^n}\left( 1 \right)} \over {n!}}$$  is

A. $$1$$
B. $${{2^n}}$$
C. $${{2^n} - 1}$$
D. $$0$$

**Answer:** D

<details><summary>Solution</summary>

$$f\left( x \right) = {x^n} \Rightarrow f\left( 1 \right) = 1$$ 

$$f'\left( x \right) = n{x^{n - 1}} \Rightarrow f'\left( 1 \right) = n$$

$$f''\left( x \right) = n\left( {n - 1} \right){x^{n - 2}}$$

$$ \Rightarrow f''\left( 1 \right) = n\left( {n - 1} \right)$$

$$\therefore$$ $${f^n}\left( x \right) = n!$$

$$ \Rightarrow {f^n}\left( 1 \right) = n!$$

$$ = 1 - {n \over {1!}} + {{n\left( {n - 1} \right)} \over {2!}}{{n\left( {n - 1} \right)\left( {n - 2} \right)} \over {3!}}$$ 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, + .... + {\left( { - 1} \right)^n}{{n!} \over {n!}}$$

$$ = {}^n\,{C_0} - {}^n\,{C_1} + {}^n\,{C_2} - {}^n\,{C_3}$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, + ...... + {\left( { - 1} \right)^n}\,{}^n{C_n} = 0$$

</details>

---

### Q380. (JEE MAIN 2003 · medium)

Let  $$f\left( x \right)$$ be a polynomial function of second degree. If $$f\left( 1 \right) = f\left( { - 1} \right)$$ and $$a,b,c$$ are in $$A.P, $$ then $$f'\left( a \right),f'\left( b \right),f'\left( c \right)$$  are in

A. Arithmetic -Geometric Progression
B. $$A.P$$
C. $$G.P$$
D. $$H.P$$

**Answer:** B

<details><summary>Solution</summary>

$$f\left( x \right) = a{x^2} + bx + c$$

$$f\left( 1 \right) = f\left( { - 1} \right)$$

$$ \Rightarrow a + b + c = a - b + c$$

or $$b = 0$$

$$\therefore$$ $$f\left( x \right) = a{x^2} + c$$ 

or $$f'\left( x \right) = 2ax$$

Now $$f'\left( a \right);f'\left( b \right);$$

and $$f'\left( c \right)$$ are $$2a\left( a \right);2a\left( b \right);2a\left( c \right)$$

i.e.$$\,2{a^2},\,2ab,\,2ac.$$

$$ \Rightarrow $$ If $$a,b,c$$ are in $$A.P.$$ then

$$f'\left( a \right);f'\left( b \right)$$ and 

$$f'\left( c \right)$$ are also in $$A.P.$$

</details>

---

### Q381. (JEE MAIN 2003 · easy)

The real number $$x$$ when added to its inverse gives the minimum sum at $$x$$ equal :

A. -2
B. 2
C. 1
D. -1

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = y = x + {1 \over x}$$ or $${{dy} \over {dx}} = 1 - {1 \over {{x^2}}}$$

For max. or min, $$1 - {1 \over {{x^2}}} = 0 \Rightarrow x =  \pm 1$$

$${{{d^2}y} \over {d{x^2}}} = {2 \over {{x^3}}} $$

$$ {\left( {{{{d^2}y} \over {d{x^2}}}} \right)_{x = 1}} = 2$$  ($$+ve$$) 

$$\therefore$$ f(x) will be minima at $$x=1$$.

</details>

---

### Q382. (JEE MAIN 2003 · medium)

If the function $$f\left( x \right) = 2{x^3} - 9a{x^2} + 12{a^2}x + 1,$$ where $$a>0,$$ attains its maximum and minimum at $$p$$ and $$q$$ respectively such that $${p^2} = q$$ ,  then $$a$$ equals

A. $${1 \over 2}$$
B. $$3$$
C. $$1$$
D. $$2$$

**Answer:** D

<details><summary>Solution</summary>

$$f\left( x \right) = 2{x^3} - 9a{x^2} + 12{a^2}x + 1$$

$$f'\left( x \right) = 6{x^2} - 18ax + 12{a^2};$$

$$\,\,\,\,\,\,\,\,\,\,f''\left( x \right) = 12x - 18a$$

For max. or min.

$$6{x^2} - 18ax + 12{a^2} = 0$$

$$ \Rightarrow {x^2} - 3ax + 2{a^2} = 0$$

$$ \Rightarrow x = a$$ or $$x=2a.$$ 

At $$x=a$$

$$f''(a) = 12a - 18a = -6a < 0$$

At $$x=a$$ maximum As f''($$a$$) < 0.

At $$x=2a$$

$$f''(a) = 24a - 18a = 6a > 0$$

At $$x=2a$$ minimum As f''(2$$a$$) > 0.

$$\therefore$$ $$p=a$$ and $$q=2a$$ 

As per question $${p^2} = q$$

$$\therefore$$ $${a^2} = 2a $$

$$ \Rightarrow $$ $$a(a - 2) = 0$$

$$ \therefore $$ $$a$$ = 0, 2

but $$a > 0,$$ therefore, $$a=2.$$

</details>

---

### Q383. (JEE ADVANCED 2003 · medium)

Tangent is drawn to ellipse 

$${{{x^2}} \over {27}} + {y^2} = 1\,\,\,at\,\left( {3\sqrt 3 \cos \theta ,\sin \theta } \right)\left( {where\,\,\theta  \in \left( {0,\pi /2} \right)} \right)$$.
Then the value of $$\theta $$ such that sum of intercepts on axes made by this tangent is minimum, is

A. $$\pi /3$$
B. $$\pi /6$$
C. $$\pi /8$$
D. $$\pi /4$$

**Answer:** C

---

### Q384. (JEE ADVANCED 2003 · medium)

In $$\left[ {0,1} \right]$$ Languages Mean Value theorem is NOT applicable to

A. $$f\left( x \right) = \left\{ {\matrix{
   {{1 \over 2} - x} & {x < {1 \over 2}}  \cr 
   {{{\left( {{1 \over 2} - x} \right)}^2}} & {x \ge {1 \over 2}}  \cr 

 } } \right.$$
B. $$f\left( x \right) = \left\{ {\matrix{
   {\sin x,} & {x \ne 0}  \cr 
   {1,} & {x = 0}  \cr 

 } } \right.$$
C. $$f\left( x \right) = x\left| x \right|$$
D. $$f\left( x \right) = \left| x \right|$$

**Answer:** A

---

### Q385. (JEE ADVANCED 2003 · medium)

Using the relation $$2\left( {1 - \cos x} \right) < {x^2},\,x \ne 0$$ or otherwise, 

prove that $$\sin \left( {\tan x} \right) \ge x,\,\forall x \in \left[ {0,{\pi  \over 4}} \right]$$


**Answer:** Solve it.

---

### Q386. (JEE ADVANCED 2003 · medium)

If $$P(1)=0$$ and $${{dp\left( x \right)} \over {dx}} > P\left( x \right)$$ for all $$x \ge 1$$ then prove that 

$$P(x)>0$$ for all $$x>1$$.


**Answer:** Solve it.

---

### Q387. (JEE ADVANCED 2003 · medium)

If the function $$f:\left[ {0,4} \right] \to R$$ is differentiable then show that 

(i)$$\,\,\,\,\,$$ For $$a, b$$$$\,\,$$$$ \in \left( {0,4} \right),{\left( {f\left( 4 \right)} \right)^2} - {\left( {f\left( 0 \right)} \right)^2} = gf'\left( a \right)f\left( b \right)$$

(ii)$$\,\,\,\,\,$$ $$\int\limits_0^4 {f\left( t \right)dt = 2\left[ {\alpha f\left( {{\alpha ^2}} \right) + \beta \left( {{\beta ^2}} \right)} \right]\forall 0 < \alpha ,\beta  < 2} $$


**Answer:** Solve it.

---

### Q388. (JEE ADVANCED 2003 · medium)

Find a point on the curve $${x^2} + 2{y^2} = 6$$ whose distance from 

the line $$x+y=7$$, is minimum.


**Answer:** $$(2, 1)$$ 

---

### Q389. (JEE MAIN 2002 · medium)

If $$y = {\left( {x + \sqrt {1 + {x^2}} } \right)^n},$$ then $$\left( {1 + {x^2}} \right){{{d^2}y} \over {d{x^2}}} + x{{dy} \over {dx}}$$ is

A. $${n^2}y$$
B. $$-{n^2}y$$
C. $$-y$$
D. $$2{x^2}y$$

**Answer:** A

<details><summary>Solution</summary>

$$y = {\left( {x + \sqrt {1 + {x^2}} } \right)^n}$$

$${{dy} \over {dx}} = n{\left( {x + \sqrt {1 + {x^2}} } \right)^{n - 1}}$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\left( {1 + {1 \over 2}{{\left( {1 + {x^2}} \right)}^{ - 1/2}}.2x} \right);$$

$${{dy} \over {dx}} = n{\left( {x + \sqrt {1 + {x^2}} } \right)^{n - 1}}$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,{{\left( {\sqrt {1 + {x^2}}  + x} \right)} \over {\sqrt {1 + {x^2}} }}$$

$$ = {{n{{\left( {\sqrt {1 + {x^2}}  + x} \right)}^n}} \over {\sqrt {1 + {x^2}} }}$$

or $$\sqrt {1 + {x^2}} {{dy} \over {dx}} = ny$$

or $$\sqrt {1 + {x^2}} {y_1} = ny$$

$$\left( {{y_1} = {{dy} \over {dx}}} \right)$$ 

Squaring, $$\left( {1 + {x^2}} \right){y_1}^2 = {n^2}{y^2}$$

Differentiating, $$\left( {1 + {x^2}} \right)2{y_1}{y_2} + {y_1}^2.2x$$

$$ = {n^2}.2y{y_1}$$

or $$\left( {1 + {x^2}} \right){y_2} + x{y_1} = {n^2}y$$

</details>

---

### Q390. (JEE MAIN 2002 · easy)

The maximum distance from origin of a point on the curve 

$$x = a\sin t - b\sin \left( {{{at} \over b}} \right)$$

$$y = a\cos t - b\cos \left( {{{at} \over b}} \right),$$ both $$a,b > 0$$ is

A. $$a-b$$
B. $$a+b$$
C. $$\sqrt {{a^2} + {b^2}} $$
D. $$\sqrt {{a^2} - {b^2}} $$

**Answer:** B

<details><summary>Solution</summary>

Distance of origin from $$\left( {x,y} \right) = \sqrt {{x^2} + {y^2}} $$

$$ = \sqrt {{a^2} + {b^2} - 2ab\cos \left( {t - {{at} \over b}} \right)} ;$$

$$ \le \sqrt {{a^2} + {b^2} + 2ab} $$  $$\left[ {{{\left\{ {\cos \left( {t - {{at} \over b}} \right)} \right\}}_{\min }} =  - 1} \right]$$

$$=a+b$$

$$\therefore$$ Maximum distance from origin $$=a+b$$

</details>

---

### Q391. (JEE MAIN 2002 · medium)

If $$2a+3b+6c=0,$$ $$\left( {a,b,c \in R} \right)$$ then the quadratic equation $$a{x^2} + bx + c = 0$$ has

A. at least one root in $$\left[ {0,1} \right]$$
B. at least one root in $$\left[ {2,3} \right]$$
C. at least one root in $$\left[ {4,5} \right]$$
D. none of these

**Answer:** A

<details><summary>Solution</summary>

Let $$f\left( x \right) = {{a{x^3}} \over 3} + {{b{x^2}} \over 2} + cx \Rightarrow f\left( 0 \right) = 0$$ and $$f(1)$$

$$ = {a \over 3} + {b \over 2} + c = {{2a + 3b + 6c} \over 6} = 0$$

Also $$f(x)$$ is continuous and differentiable in $$\left[ {0,1} \right]$$ and 

$$\left[ {0,1\left[ {.\,\,} \right.} \right.$$ So by Rolle's theorem $$f'\left( x \right) = 0.$$

i.e $$\,\,a{x^2} + bx + c = 0$$ has at least one root in $$\left[ {0,1} \right].$$

</details>

---

### Q392. (JEE ADVANCED 2002 · medium)

The point(s) in the curve $${y^3} + 3{x^2} = 12y$$ where the tangent is vertical, is (are)

A. $$\left( { \pm {4 \over {\sqrt 3 }}, - 2} \right)$$
B. $$\left( { \pm \sqrt {{{11} \over 3}} ,1} \right)$$
C. $$(0,0)$$
D. $$\left( { \pm {4 \over {\sqrt 3 }},  2} \right)$$

**Answer:** D

---

### Q393. (JEE ADVANCED 2002 · medium)

The length of a longest interval in which the function $$3\,\sin x - 4{\sin ^3}x$$ is increasing, is

A. $${\pi  \over 3}$$
B. $${\pi  \over 2}$$
C. $${3\pi  \over 2}$$
D. $$\pi $$

**Answer:** A

---

### Q394. (JEE ADVANCED 2001 · easy)

Let $$f:\left( {0,\infty } \right) \to R$$ and $$F\left( x \right) = \int\limits_0^x {f\left( t \right)dt.} $$  If $$F\left( {{x^2}} \right) = {x^2}\left( {1 + x} \right)$$, then $$f(4)$$ equals

A. $$5/4$$
B. $$7$$
C. $$4$$
D. $$2$$

**Answer:** C

---

### Q395. (JEE ADVANCED 2001 · medium)

Let $$f\left( x \right) = \left( {1 + {b^2}} \right){x^2} + 2bx + 1$$  and let $$m(b)$$ be the minimum value of $$f(x)$$. As $$b$$ varies, the range of $$m(b)$$ is

A. $$\left[ {0,1} \right]$$
B. $$\left( {0,\,1/2} \right]$$
C. $$\left[ {1/2,\,1} \right]$$
D. $$\left( {0,\,1} \right]$$

**Answer:** D

---

### Q396. (JEE ADVANCED 2001 · medium)

The triangle formed by the tangent to the curve $$f\left( x \right) = {x^2} + bx - b$$ at the point $$(1, 1)$$ and the coordinate axex, lies in the first quadrant. If its area is $$2$$, then the value of $$b$$ is

A. $$-1$$
B. $$3$$
C. $$-3$$
D. $$1$$

**Answer:** C

---

### Q397. (JEE ADVANCED 2001 · medium)

If $$f\left( x \right) = x{e^{x\left( {1 - x} \right)}},$$ then $$f(x)$$ is

A. increasing on $$\left[ { - 1/2,1} \right]$$
B. decreasing on $$R$$
C. increasing on $$R$$
D. decreasing on $$\left[ { - 1/2,1} \right]$$

**Answer:** A

---

### Q398. (JEE ADVANCED 2001 · easy)

Let $$ - 1 \le p \le 1$$. Show that the equation $$4{x^3} - 3x - p = 0$$ 

has a unique root in the interval $$\left[ {1/2,\,1} \right]$$ and identify it.


**Answer:** Solve it. 

---

### Q399. (JEE ADVANCED 2000 · easy)

If $${x^2} + {y^2} = 1$$ then

A. $$yy'' - 2{\left( {y'} \right)^2} + 1 = 0$$
B. $$yy'' + {\left( {y'} \right)^2} + 1 = 0$$
C. $$yy'' + {\left( {y'} \right)^2} - 1 = 0$$
D. $$yy'' + 2{\left( {y'} \right)^2} + 1 = 0$$

**Answer:** B

---

### Q400. (JEE ADVANCED 2000 · easy)

Let $$f\left( x \right) = \int {{e^x}\left( {x - 1} \right)\left( {x - 2} \right)dx.} $$ Then $$f$$ decreases in the interval

A. $$\left( { - \infty ,2} \right)$$
B. $$\left( { - 2, - 1} \right)$$
C. $$\left( {1,2} \right)$$
D. $$\left( {2, + \infty } \right)$$

**Answer:** C

---

### Q401. (JEE ADVANCED 2000 · medium)

Consider the following statements in $$S$$ and $$R$$ 

$$S:$$ $$\,\,\,$$$ Both $$\sin \,\,x$$ and $$\cos \,\,x$$ are decreasing functions in the interval $$\left( {{\pi  \over 2},\pi } \right)$$

$$R:$$$$\,\,\,$$ If a differentiable function decreases in an interval $$(a, b)$$, then its derivative also decreases in $$(a, b)$$.

Which of the following is true ?

A. Both $$S$$ and $$R$$ are wrong
B. Both $$S$$ and $$R$$ are correct, but $$R$$ is not the correct explanation of $$S$$
C. $$S$$ is correct and $$R$$ is the correct explanation for $$S$$
D. $$S$$ is correct and $$R$$ is wrong

**Answer:** D

---

### Q402. (JEE ADVANCED 2000 · easy)

Let $$f\left( x \right) = \left\{ {\matrix{
   {\left| x \right|,} & {for} & {0 < \left| x \right| \le 2}  \cr 
   {1,} & {for} & {x = 0}  \cr 

 } } \right.$$ then at $$x=0$$, $$f$$ has

A. a local maximum
B. no local maximum
C. a local minimum
D. no extremum

**Answer:** D

---

### Q403. (JEE ADVANCED 2000 · medium)

For all $$x \in \left( {0,1} \right)$$

A. $${e^x} < 1 + x$$
B. $${\log _e}\left( {1 + x} \right) < x$$
C. $$\sin x > x$$
D. $${\log _e}x > x$$

**Answer:** B

---

### Q404. (JEE ADVANCED 2000 · easy)

If the normal to the curve $$y = f\left( x \right)$$ and the point $$(3, 4)$$ makes an angle $${{{3\pi } \over 4}}$$ with the positive $$x$$-axis, then $$f'\left( 3 \right) = $$

A. $$-1$$
B. $$ - {3 \over 4}$$
C. $${4 \over 3}$$
D. $$1$$

**Answer:** D

---

### Q405. (JEE ADVANCED 2000 · medium)

Suppose $$p\left( x \right) = {a_0} + {a_1}x + {a_2}{x^2} + .......... + {a_n}{x^n}.$$ If 

$$\left| {p\left( x \right)} \right| \le \left| {{e^{x - 1}} - 1} \right|$$ for all $$x \ge 0$$, prove that 

 $$\left| {{a_1} + 2{a_2} + ........ + n{a_n}} \right| \le 1$$.


**Answer:** Solve it.

---

### Q406. (JEE ADVANCED 1999 · medium)

The function $$f(x)=$$ $${\sin ^4}x + {\cos ^4}x$$ increases if

A. $$0 < x < \pi /8$$
B. $$\pi /4 < x < 3\pi /8$$
C. $$3\pi /8 < x < 5\pi /8$$
D. $$5\pi /8 < x < 3\pi /4$$

**Answer:** B

---

### Q407. (JEE ADVANCED 1999 · medium)

The function $$f\left( x \right) = \int\limits_{ - 1}^x {t\left( {{e^t} - 1} \right)\left( {t - 1} \right){{\left( {t - 2} \right)}^3}\,\,\,{{\left( {t - 3} \right)}^5}} $$ $$dt$$ has a local minimum at $$x=$$

A. $$0$$
B. $$1$$
C. $$2$$
D. $$3$$

**Answer:** B

---

### Q408. (JEE ADVANCED 1998 · hard)

If$$\,\,\,$$ $$y = {{a{x^2}} \over {\left( {x - a} \right)\left( {x - b} \right)\left( {x - c} \right)}} + {{bx} \over {\left( {x - b} \right)\left( {x - c} \right)}} + {c \over {x - c}} + 1$$, 

prove that $${{y'} \over y} = {1 \over x}\left( {{a \over {a - x}} + {b \over {b - x}} + {c \over {c - x}}} \right)$$.


**Answer:** Solve it.

---

### Q409. (JEE ADVANCED 1998 · easy)

If $$f\left( x \right) = {{{x^2} - 1} \over {{x^2} + 1}},$$ for every real number $$x$$, then the minimum value of $$f$$

A. does not exist because $$f$$ is unbounded
B. is not attained even though $$f$$ is bounded
C. is equal to 1
D. is equal to -1

**Answer:** D

---

### Q410. (JEE ADVANCED 1998 · medium)

The number of values of $$x$$ where the function 

$$f\left( x \right) = \cos x + \cos \left( {\sqrt 2 x} \right)$$ attains its maximum is

A. $$0$$
B. $$1$$
C. $$2$$
D. infinite

**Answer:** B

---

### Q411. (JEE ADVANCED 1998 · easy)

Let $$h\left( x \right) = f\left( x \right) - {\left( {f\left( x \right)} \right)^2} + {\left( {f\left( x \right)} \right)^3}$$ for every real number  $$x$$. Then

A. $$h$$ is increasing whenever $$f$$ is increasing
B. $$h$$ is increasing whenever $$f$$ is decreasing
C. $$h$$ is decreasing whenever $$f$$ is decreasing
D. nothing can be said in general.

**Answer:** C

---

### Q412. (JEE ADVANCED 1998 · medium)

Suppose $$f(x)$$ is a function satisfying the following conditions 

(a) $$f(0)=2,f(1)=1$$,

(b) $$f$$has a minimum value at $$x=5/2$$, and 

(c) for all $$x$$, 
$$$f'\left( x \right) = \matrix{
   {2ax} & {2ax - 1} & {2ax + b + 1}  \cr 
   b & {b + 1} & { - 1}  \cr 
   {2\left( {ax + b} \right)} & {2ax + 2b + 1} & {2ax + b}  \cr 

 } $$$

where $$a,b$$ are some constants. Determine the constants $$a, b$$ and the function $$f(x)$$.


**Answer:** $$a = {1 \over 4},\,\,b =  - {5 \over 4}$$
<br>$$f\left( x \right) = {1 \over 4}{x^2} - {5 \over 4}x + 2$$

---

### Q413. (JEE ADVANCED 1998 · medium)

A curve $$C$$ has the property that if the tangent drawn at any point $$P$$ on $$C$$ meets the co-ordinate axes at $$A$$ and $$B$$, then $$P$$ is the mid-point of $$AB$$. The curve passes through the point $$(1, 1)$$. Determine the equation of the curve.


**Answer:** $$xy=1$$ 

---

### Q414. (JEE ADVANCED 1997 · medium)

If $$f\left( x \right) = {x \over {\sin x}}$$ and $$g\left( x \right) = {x \over {\tan x}}$$, where $$0 < x \le 1$$, then in this interval

A. both $$f(x)$$ and $$g(x)$$ are increasing functions
B. both $$f(x)$$ and $$g(x)$$ are decreasing functions
C. $$f(x)$$ is an increasing functions
D. $$g(x)$$ is an increasing functions

**Answer:** C

---

### Q415. (JEE ADVANCED 1997 · medium)

Let $$a+b=4$$, where $$a<2,$$ and let $$g(x)$$ be a differentiable function.
If $${{dg} \over {dx}} > 0$$ for all $$x$$, prove that $$\int_0^a {g\left( x \right)dx + \int_0^b {g\left( x \right)dx} } $$ 

 increases as $$(b-a)$$ increases.


**Answer:** Solve it.

---

### Q416. (JEE ADVANCED 1996 · medium)

If $$x{e^{xy}} = y + {\sin ^2}x,$$ then at $$x = 0,{{dy} \over {dx}} = ..............$$


**Answer:** $$1$$

---

### Q417. (JEE ADVANCED 1996 · hard)

A curve $$y=f(x)$$ passes through the point $$P(1, 1)$$. The normal to the curve at $$P$$ is $$a(y-1)+(x-1)=0$$. If the slope of the tangent at any point on the curve is proportional to the ordinate of the point, determine the equation of the curve. Also obtain the area bounded by the $$y$$-axis, the curve and the normal to the curve at $$P$$.


**Answer:** $$y = {e^{a\left( {x - 1} \right)}}$$ 
<br> Area $$=$$ $$1$$ sq. unit.

---

### Q418. (JEE ADVANCED 1996 · medium)

Let $$f\left( x \right) = \left\{ {\matrix{
   {x{e^{ax}},\,\,\,\,\,\,\,x \le 0}  \cr 
   {x + a{x^2} - {x^3},\,x > 0}  \cr 

 } } \right.$$ 
Where a is a positive constant. Find the interval in which $$f'(x)$$ is increasing.


**Answer:** $$\left( { - {2 \over a},{a \over 3}} \right)$$ 

---

### Q419. (JEE ADVANCED 1996 · medium)

Determine the points of maxima and minima of the function 

$$f\left( x \right) = {1 \over 8}\ell n\,x - bx + {x^2},x > 0,$$ where $$b \ge 0$$ is a constant.


**Answer:** min at $$x = {1 \over 4}\left( {b + \sqrt {{b^2} - 1} } \right)$$
<br>max at $$x = {1 \over 4}\left( {b - \sqrt {{b^2} - 1} } \right)$$ 

---

### Q420. (JEE ADVANCED 1995 · easy)

On the interval $$\left[ {0,1} \right]$$ the function $${x^{25}}{\left( {1 - x} \right)^{75}}$$ takes its maximum value at the point

A. $$0$$
B. $${1 \over 4}$$
C. $${1 \over 2}$$
D. $${1 \over 3}$$

**Answer:** B

---

### Q421. (JEE ADVANCED 1995 · medium)

The function $$f\left( x \right) = {{in\,\left( {\pi  + x} \right)} \over {in\,\left( {e + x} \right)}}$$ is

A. increasing on $$\left( {0,\infty } \right)$$
B. decreasing on $$\left( {0,\infty } \right)$$
C. increasing on $$\left( {0,\pi /e} \right),$$ decreasing on $$\left( {\pi /e,\infty } \right)$$
D. decreasing on $$\left( {0,\pi /e} \right),$$ increasing on $$\left( {\pi /e,\infty } \right)$$

**Answer:** B

---

### Q422. (JEE ADVANCED 1995 · easy)

The slope of the tangent to a curve $$y = f\left( x \right)$$ at $$\left[ {x,\,f\left( x \right)} \right]$$ is $$2x+1$$. If the curve passes through the point $$\left( {1,2} \right)$$, then the area bounded by the curve, the $$x$$-axis and the line $$x=1$$ is

A. $${5 \over 6}$$
B. $${6 \over 5}$$
C. $${1 \over 6}$$
D. $$6$$

**Answer:** A

---

### Q423. (JEE ADVANCED 1995 · medium)

Let $$(h, k)$$ be a fixed point, where $$h > 0,k > 0.$$. A straight line passing through this point cuts the possitive direction of the coordinate axes at the points $$P$$ and $$Q$$. Find the minimum area of the triangle $$OPQ$$, $$O$$ being the origin.


**Answer:** $$2$$ $$kh$$

---

### Q424. (JEE ADVANCED 1994 · medium)

If $$y = {\left( {\sin x} \right)^{\tan x}},$$ then $${{dy} \over {dx}}$$ is equal to

A. $${\left( {\sin x} \right)^{\tan x}}\left( {1 + {{\sec }^2}x\,\log \,\sin \,x} \right)$$
B. $$\tan x{\left( {\sin x} \right)^{\tan x - 1}}.\cos x$$
C. $${\left( {\sin x} \right)^{\tan x}}{\sec ^2}x\,\log \,\sin \,x$$
D. $$\tan x{\left( {\sin x} \right)^{\tan x - 1}}$$

**Answer:** A

---

### Q425. (JEE ADVANCED 1994 · easy)

The function defined by $$f\left( x \right) = \left( {x + 2} \right){e^{ - x}}$$

A. decreasing for all $$x$$
B. decreasing in $$\left( { - \infty , - 1} \right)$$ and increasing in $$\left( { - 1,\infty } \right)$$
C. increasing for all $$x$$
D. decreasing in $$\left( { - 1,\infty } \right)$$ and increasing in  $$\left( { - \infty , - 1} \right)$$

**Answer:** D

---

### Q426. (JEE ADVANCED 1994 · medium)

Which one of the following curves cut the parabola $${y^2} = 4ax$$ at right angles?

A. $${x^2} + {y^2} = {a^2}$$
B. $$y = {e^{ - x/2a}}$$
C. $$y = ax$$
D. $${x^2} = 4ay$$

**Answer:** D

---

### Q427. (JEE ADVANCED 1994 · medium)

The curve $$y = a{x^3} + b{x^2} + cx + 5$$, touches the $$x$$-axis at $$P(-2, 0)$$ and cuts the $$y$$ axis at a point $$Q$$, where its gradient is $$3$$. Find $$a, b, c$$.


**Answer:** $$a =  - {1 \over 2},b =  - {3 \over 4},c = 3$$ 

---

### Q428. (JEE ADVANCED 1994 · medium)

The circle $${x^2} + {y^2} = 1$$ cuts the $$x$$-axis at $$P$$ and $$Q$$. Another circle with centre at $$Q$$ and variable radius intersects the first circle at $$R$$ above the $$x$$-axis and the line segment $$PQ$$ at $$S$$. Find the maximum area of the triangle $$QSR$$.


**Answer:** $${{4\sqrt 3 } \over 9}$$ sq. units

---

### Q429. (JEE ADVANCED 1994 · medium)

Let $$C$$ be the curve $${y^3} - 3xy + 2 = 0$$. If $$H$$ is the set of points on the curve $$C$$ where the tangent is horizontal and $$V$$ is the set of the point on the curve $$C$$ where the tangent is vertical then $$H=$$.............. and $$V=$$ .................


**Answer:** $$H = \phi $$ 
<br>$$V = \left\{ {\left( {1,1} \right)} \right\}$$ 

---

### Q430. (JEE ADVANCED 1994 · easy)

Let $$P$$ be a variable point on the ellipse $${{{x^2}} \over {{a^2}}} + {{{y^2}} \over {{b^2}}} = 1$$ with foci $${F_1}$$ and $${F_2}$$. If $$A$$ is the area of the triangle $$P{F_1}{F_2}$$ then the maximum value of $$A$$ is ..........


**Answer:** $$abc$$ 

---

### Q431. (JEE ADVANCED 1993 · medium)

If $$f\left( x \right) = \left\{ {\matrix{
   {3{x^2} + 12x - 1,} & { - 1 \le x \le 2}  \cr 
   {37 - x} & {2 < x \le 3}  \cr 

 } } \right.$$ then:

A. $$f(x)$$ is increasing on $$\left[ { - 1,2} \right]$$
B. $$f(x)$$ is continues on $$\left[ { - 1,3} \right]$$
C. $$f'(2)$$ does not exist
D. $$f(x)$$ has the maximum value at $$x=2$$

**Answer:** A

---

### Q432. (JEE ADVANCED 1993 · medium)

Find the equation of the normal to the curve 

$$y = {\left( {1 + x} \right)^y} + {\sin ^{ - 1}}\left( {{{\sin }^2}x} \right)$$  at $$x=0$$


**Answer:** $$x+y=1$$ 

---

### Q433. (JEE ADVANCED 1993 · hard)

Let $$f\left( x \right) = \left\{ {\matrix{
   { - {x^3} + {{\left( {{b^3} - {b^2} + b - 1} \right)} \over {\left( {{b^2} + 3b + 2} \right)}},} & {0 \le x < 1}  \cr 
   {2x - 3} & {1 \le x \le 3}  \cr 

 } } \right.$$ 
 Find all possible real values of $$b$$ such that $$f(x)$$ has the smallest value at $$x=1$$.


**Answer:** $$b \in \left( { - 2, - 1} \right) \cup \left( {1,x} \right)$$ 

---

### Q434. (JEE ADVANCED 1992 · medium)

In this questions there are entries in columns $$I$$ and $$II$$. Each entry in column $$I$$ is related to exactly one entry in column $$II$$. Write the correct letter from column $$II$$ against the entry number in column $$I$$ in your answer book.
Let the functions defined in column $$I$$ have domain $$\left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$ 

$$\,\,\,\,$$**Column $$I$$**

(A) $$x + \sin x$$

(B) $$\sec x$$

$$\,\,\,\,$$**Column $$II$$**

(p) increasing 

(q) decreasing

(r) neither increasing nor decreasing


**Answer:** $$\left( A \right) - \left( p \right),\left( B \right) - \left( r \right)$$ 

---

### Q435. (JEE ADVANCED 1992 · medium)

A cubic $$f(x)$$ vanishes at $$x=2$$ and has relative minimum / maximum at $$x=-1$$ and $$x = {1 \over 3}$$ if $$\int\limits_{ - 1}^1 {f\,\,dx = {{14} \over 3}} $$, find the cubic $$f(x)$$.


**Answer:** $${x^3} + {x^2} - x + 2$$ 

---

### Q436. (JEE ADVANCED 1992 · hard)

What normal to the curve $$y = {x^2}$$ forms the shortest chord?


**Answer:** <p>$$x + \sqrt 2 \,y = \sqrt 2 $$</p>
<p>or</p>
<p>$$x - \sqrt {2\,} y =  - \sqrt 2 $$</p>

---

### Q437. (JEE ADVANCED 1991 · hard)

Find $${{{dy} \over {dx}}}$$ at $$x=-1$$, when 

$${\left( {\sin y} \right)^{\sin \left( {{\pi  \over 2}x} \right)}} + {{\sqrt 3 } \over 2}{\sec ^{ - 1}}\left( {2x} \right) + {2^x}\tan \left( {In\left( {x + 2} \right)} \right) = 0$$


**Answer:** $$0$$

---

### Q438. (JEE ADVANCED 1991 · medium)

A window of perimeter $$P$$ (including the base of the arch) is in the form of a rectangle surmounded by a semi circle. The semi-circular portion is fitted with coloured glass while the rectangular part is fitted with clear glass transmits three times as such light per square meter as the coloured glass does.
What is the ratio for the sides of the rectangle so that the window transmits the maximum light ?


**Answer:** $${{6 + \pi } \over 6}$$ 

---

### Q439. (JEE ADVANCED 1990 · medium)

Let $$f(x)$$ be a quadratic expression which is positive for all the real values of $$x$$. If $$g(x)=f(x)+f''(x)$$, then for any real $$x$$,

A. $$g(x)<0$$
B. $$g(x)>0$$
C. $$g(x)=0$$
D. $$g\left( x \right) \ge 0$$

**Answer:** B

---

### Q440. (JEE ADVANCED 1990 · easy)

If $$f\left( x \right) = \left| {x - 2} \right|$$ and $$g\left( x \right) = f\left[ {f\left( x \right)} \right]$$, then $$g'\left( x \right) = ...............$$ for $$x > 20$$


**Answer:** $$1$$

---

### Q441. (JEE ADVANCED 1990 · medium)

Show that $$2\sin x + \tan x \ge 3x$$ where $$0 \le x < {\pi  \over 2}$$.


**Answer:** Solve it.

---

### Q442. (JEE ADVANCED 1990 · medium)

A point $$P$$ is given on the circumference of a circle of radius $$r$$. Chord $$QR$$ is parallel to the tangent at $$P$$. Determine the maximum possible area of the triangle $$PQR$$.


**Answer:** $${{3\sqrt 3 } \over 4}\,\,{r^2}$$ 

---

### Q443. (JEE ADVANCED 1989 · medium)

If $$x = \sec \theta  - \cos \theta $$ and $$y = {\sec ^n}\theta  - {\cos ^n}\theta $$, then show

 that $$\left( {{x^2} + 4} \right){\left( {{{dy} \over {dx}}} \right)^2} = {n^2}\left( {{y^2} + 4} \right)$$


**Answer:** Solve it.

---

### Q444. (JEE ADVANCED 1989 · medium)

Find all maxima and minima of the function 
$$$y = x{\left( {x - 1} \right)^2},0 \le x \le 2$$$

Also determine the area bounded by the curve $$y = x{\left( {x - 1} \right)^2}$$, 

the $$y$$-axis and the line $$y-2$$.


**Answer:** $${{10 \over 3}}$$ sq. units

---

### Q445. (JEE ADVANCED 1988 · hard)

If $${y^2} = P\left( x \right)$$, a polynomial of degree $$3$$, then $$2{d \over {dx}}\left( {{y^3}{{{d^2}y} \over {d{x^2}}}} \right)$$ equals

A. $$P''\left( x \right) + P\left( x \right)$$
B. $$P'\left( x \right)P''\left( x \right)$$
C. $$P\left( x \right)P''\left( x \right)$$
D. a constant

**Answer:** C

---

### Q446. (JEE ADVANCED 1988 · medium)

Investigate  for maxima and minimum the function 
$$$f\left( x \right) = \int\limits_1^x {\left[ {2\left( {t - 1} \right){{\left( {t - 2} \right)}^3} + 3{{\left( {t - 1} \right)}^2}{{\left( {t - 2} \right)}^2}} \right]} dt$$$


**Answer:** min at $$x = {7 \over 5}$$ 
<br>max at $$x = 1$$.

---

### Q447. (JEE ADVANCED 1987 · medium)

Let $$f$$ and $$g$$ be increasing and decreasing functions, respectively from $$\left[ {0,\infty } \right)$$ to $$\left[ {0,\infty } \right)$$. Let $$h\left( x \right) = f\left( {g\left( x \right)} \right).$$ If $$h\left( 0 \right) = 0,$$ then $$h\left( x \right) - h\left( 1 \right)$$ is

A. always zero
B. always negative
C. always positive
D. strictly increasing

**Answer:** A

---

### Q448. (JEE ADVANCED 1987 · medium)

The smallest positive root of the equation, $$\tan x - x = 0$$ lies in

A. $$\left( {0,{\pi  \over 2}} \right)$$
B. $$\left( {{\pi  \over 2},\pi } \right)$$
C. $$\left( {\pi ,{{3\pi } \over 2}} \right)$$
D. $$\left( {{{3\pi } \over 2},2\pi } \right)$$

**Answer:** C

---

### Q449. (JEE ADVANCED 1987 · medium)

Find the point on the curve $$\,\,\,4{x^2} + {a^2}{y^2} = 4{a^2},\,\,\,4 < {a^2} < 8$$ 

that is farthest from the point $$(0, -2)$$.


**Answer:** $$(0, 2)$$ 

---

### Q450. (JEE ADVANCED 1987 · easy)

The set of all $$x$$ for which $$in\left( {1 + x} \right) \le x$$ is equal to ..........


**Answer:** $$x \ge 0$$ 

---

### Q451. (JEE ADVANCED 1986 · medium)

The derivative of $${\sec ^{ - 1}}\left( {{1 \over {2{x^2} - 1}}} \right)$$ with respect to $$\sqrt {1 - {x^2}} $$ at $$x = {1 \over 2}$$ is ...............


**Answer:** $$4$$ 

---

### Q452. (JEE ADVANCED 1986 · medium)

Let $$P\left( x \right) = {a_0} + {a_1}{x^2} + {a_2}{x^4} + ...... + {a_n}{x^{2n}}$$ be a polynomial in a real variable $$x$$ with  

$$0 < {a_0} < {a_1} < {a_2} < ..... < {a_n}.$$ The function $$P(x)$$ has

A. neither a maximum nor a minimum
B. only one maximum
C. only one minimum
D. only one maximum and only one minimum

**Answer:** C

---

### Q453. (JEE ADVANCED 1986 · easy)

If the line $$ax+by+c=0$$ is a normal to the curve $$xy=1$$, then

A. $$a > 0,b > 0$$
B. $$a > 0,b < 0$$
C. $$a < 0,b > 0$$
D. $$a < 0,b < 0$$

**Answer:** B

---

### Q454. (JEE ADVANCED 1985 · medium)

If $$f\left( x \right) = {\log _x}\left( {In\,x} \right),$$ then $$f'\left( x \right)$$ at $$x=e$$ is ................


**Answer:** $$1/e$$ 

---

### Q455. (JEE ADVANCED 1985 · easy)

If $${f_r}\left( x \right),{g_r}\left( x \right),{h_r}\left( x \right),r = 1,2,3$$ are polynomials in $$x$$ such that $${f_r}\left( a \right) = {g_r}\left( a \right) = {h_r}\left( a \right),r = 1,2,3$$

and  $$F\left( x \right) = \left| {\matrix{
   {{f_1}\left( x \right)} & {{f_2}\left( x \right)} & {{f_3}\left( x \right)}  \cr 
   {{g_1}\left( x \right)} & {{g_2}\left( x \right)} & {{g_3}\left( x \right)}  \cr 
   {{h_1}\left( x \right)} & {{h_2}\left( x \right)} & {{h_3}\left( x \right)}  \cr 

 } } \right|$$  then $$F'\left( x \right)$$ at $$x = a$$  is ...........


**Answer:** Zero

---

### Q456. (JEE ADVANCED 1985 · medium)

Find all the tangents to the curve 

$$y = \cos \left( {x + y} \right),\,\, - 2\pi  \le x \le 2\pi ,$$ that are parallel to the line $$x+2y=0$$.


**Answer:** $$2x + 4y - \pi  = 0$$
<br>$$2x + 4y + 3\pi  = 0$$

---

### Q457. (JEE ADVANCED 1985 · hard)

Let $$f\left( x \right) = {\sin ^3}x + \lambda {\sin ^2}x, - {\pi  \over 2} < x < {\pi  \over 2}.$$ Find the intervals in which $$\lambda $$ should lie in order that $$f(x)$$ has exactly one minimum and exactly one maximum.


**Answer:** $$\lambda  \in \left( { - {3 \over 2},0} \right) \cup \left( {0,{3 \over 2}} \right)$$ 

---

### Q458. (JEE ADVANCED 1984 · medium)

If $$\alpha $$ be a repeated root of a quadratic equation $$f(x)=0$$ and $$A(x), B(x)$$ and $$C(x)$$ be polynomials of degree $$3$$, $$4$$ and $$5$$ respectively, 

then show that $$\left| {\matrix{
   {A\left( x \right)} & {B\left( x \right)} & {C\left( x \right)}  \cr 
   {A\left( \alpha  \right)} & {B\left( \alpha  \right)} & {C\left( \alpha  \right)}  \cr 
   {A'\left( \alpha  \right)} & {B'\left( \alpha  \right)} & {C'\left( \alpha  \right)}  \cr 

 } } \right|$$ is 

divisible by $$f(x)$$, where prime denotes the derivatives.


**Answer:** Solve it.

---

### Q459. (JEE ADVANCED 1984 · medium)

For $$0 < a < x,$$ the minimum value of the function $$lo{g_a}x + {\log _x}a$$ is $$2$$.

A. TRUE
B. FALSE

**Answer:** B

---

### Q460. (JEE ADVANCED 1983 · easy)

The derivative of an even function is always an odd function.

A. TRUE
B. FALSE

**Answer:** A

<details><summary>Solution</summary>

The statement "The derivative of an even function is always an odd function" is Option A: TRUE.

To understand why this is true, let's first define even and odd functions:

An **even function** is a function $ f(x) $ that satisfies the condition:

$$ f(-x) = f(x) $$

An **odd function** is a function $ g(x) $ that satisfies the condition:

$$ g(-x) = -g(x) $$

Now, let's consider the derivative of an even function. Let $ f(x) $ be an even function, meaning:

$$ f(-x) = f(x) $$

We want to find the derivative $ f'(x) $ and determine if it is odd. Using the definition of the derivative, we have:

$$ f'(x) = \lim_{{h \to 0}} \frac{f(x+h) - f(x)}{h} $$

Since $ f(x) $ is even, we have:

$$ f(x) = f(-x) $$

Taking the derivative of both sides with respect to $ x $, we get:

$$ f'(-x) \cdot (-1) = f'(x) $$

or

$$ f'(-x) = -f'(x) $$

This shows that the derivative $ f'(x) $ satisfies the condition for being an odd function. Therefore, the derivative of an even function is indeed always an odd function.

</details>

---

### Q461. (JEE ADVANCED 1983 · medium)

The normal to the curve $$\,x = a\left( {\cos \theta  + \theta \sin \theta } \right)$$, $$y = a\left( {\sin \theta  - \theta \cos \theta } \right)$$ at any point $$'\theta '$$ is such that

A. it makes a constant angle with the $$x$$-axis
B. it passes through the origin
C. it is at a constant distance from the origin
D. none of these

**Answer:** C

---

### Q462. (JEE ADVANCED 1983 · easy)

If $$y = a\,\,In\,x + b{x^2} + x$$ has its extreamum values at $$x=-1$$ and $$x=2$$, then

A. $$a = 2,b =  - 1$$
B. $$a = 2,b =  - {1 \over 2}$$
C. $$a =  - 2,b = {1 \over 2}$$
D. none of these

**Answer:** B

---

### Q463. (JEE ADVANCED 1983 · medium)

If $$a+b+c=0$$, then the quadratic equation $$3a{x^2} + 2bx + c = 0$$ has

A. at least one root in $$\left[ {0,1} \right]$$
B. one root in $$\left[ {2,3} \right]$$ and the other in $$\left[ {-2,-1} \right]$$
C. imaginary roots
D. none of these

**Answer:** A

---

### Q464. (JEE ADVANCED 1983 · medium)

$$AB$$ is a diameter of a circle and $$C$$ is any point on the circumference of the circle. Then

A. the area of $$\Delta ABC$$ is maximum when it is isosceles
B. the area of $$\Delta ABC$$ is minimum when it is isosceles
C. the perimeter of $$\Delta ABC$$ is minimum when it is isosceles
D. none of these

**Answer:** A

---

### Q465. (JEE ADVANCED 1983 · easy)

Show that $$1+x$$ $$In\left( {x + \sqrt {{x^2} + 1} } \right) \ge \sqrt {1 + {x^2}} $$ for all $$x \ge 0$$


**Answer:** Solve it.

---

### Q466. (JEE ADVANCED 1983 · hard)

Find the coordinates of the point on the curve $$y = {x \over {1 + {x^2}}}$$ 

where the tangent to the curve has the greatest slope.


**Answer:** $$(0. 0)$$

---

### Q467. (JEE ADVANCED 1983 · easy)

The larger of  $$\cos \left( {In\,\,\theta } \right)$$ and $$In $$ $$\left( {\cos \,\,\theta } \right)$$ If $${e^{ - \pi /2}} < \theta  < {\pi  \over 2}$$ is ..................


**Answer:** $$\cos \left( {In\,\,\theta } \right)$$ 

---

### Q468. (JEE ADVANCED 1983 · medium)

The function $$y = 2{x^2} - In\,\left| x \right|$$ is monotonically increasing for values of $$x\left( {x \ne 0} \right)$$ satisfying the inequalities ......... and monotonically decreasing for values of $$x$$ satisfying the inequalities ............


**Answer:** $$x \in \left( { - {1 \over 2},{\mkern 1mu} 0} \right) \cup \left( {{1 \over 2},{\mkern 1mu} \alpha } \right);{\mkern 1mu} {\mkern 1mu} \left( { - \alpha ,{\mkern 1mu}  - {1 \over 2}} \right) \cup \left( {0,{\mkern 1mu} {1 \over 2}} \right)$$

---

### Q469. (JEE ADVANCED 1983 · easy)

If $$x-r$$ is a factor of the polynomial $$f\left( x \right) = {a_n}{x^4} + ..... + {a_0},$$ repeated $$m$$ times $$\left( {1 < m \le n} \right)$$, then $$r$$ is a root of $$\left( x \right) = 0$$ repeated $$m$$ times.

A. TRUE
B. FALSE

**Answer:** B

---

### Q470. (JEE ADVANCED 1982 · easy)

Let $$f$$ be a twice differentiable function such that 
$$f''\left( x \right) =  - f\left( x \right),$$ and $$f'\left( x \right) = g\left( x \right),h\left( x \right) = {\left[ {f\left( x \right)} \right]^2} + {\left[ {g\left( x \right)} \right]^2}$$ 

Find $$h\left( {10} \right)$$ if $$h(5)=11$$


**Answer:** $$11$$ 

---

### Q471. (JEE ADVANCED 1982 · medium)

If  $$y = f\left( {{{2x - 1} \over {{x^2} + 1}}} \right)$$  and $$f'\left( x \right) = \sin {x^2}$$, then $${{dy} \over {dx}} = ..........$$


**Answer:** $${{2 + 2x - 2{x^2}} \over {{{\left( {{x^2} + 1} \right)}^2}}}\sin {\left( {{{2x - 1} \over {{x^2} + 1}}} \right)^2}$$ 

---

### Q472. (JEE ADVANCED 1982 · easy)

If $$f(x)$$ and $$g(x)$$ are differentiable function for $$0 \le x \le 1$$ such that $$f(0)=2$$, $$g(0)=0$$, $$f(1)=6$$; $$g(1)=2$$, then show that there exist $$c$$ satisfying $$0 < c < 1$$ and $$f'(c)=2g'(c)$$.


**Answer:** Solve it.

---

### Q473. (JEE ADVANCED 1982 · medium)

If $$a{x^2} + {b \over x} \ge c$$ for all positive $$x$$ where $$a>0$$ and $$b>0$$ show that $$27a{b^2} \ge 4{c^3}$$.


**Answer:** Solve it.

---

### Q474. (JEE ADVANCED 1981 · medium)

Let $$y = {e^{x\,\sin \,{x^3}}} + {\left( {\tan x} \right)^x}$$. Find $${{dy} \over {dx}}$$


**Answer:** $${e^{x\,\sin {x^3}}}\left[ {\sin {x^3} + 3{x^3}\cos {x^3}} \right] + {\left( {\tan x} \right)^x}\left[ {{{2x} \over {\sin x}} + \log \,\tan x} \right]$$ 

---

### Q475. (JEE ADVANCED 1981 · medium)

Use the function $$f\left( x \right) = {x^{1/x}},x > 0$$. to determine the bigger of the two numbers $${e^\pi }$$ and $${\pi ^e}$$


**Answer:** $${e^\pi }$$ 

---

### Q476. (JEE ADVANCED 1981 · hard)

For all $$x$$ in $$\left[ {0,1} \right]$$, let the second derivative $$f''(x)$$ of a function $$f(x)$$ exist and satisfy $$\left| {f''\left( x \right)} \right| < 1.$$ If $$f(0)=f(1)$$, then show that $$\left| {f\left( x \right)} \right| < 1$$ for all $$x$$ in $$\left[ {0,1} \right]$$.


**Answer:** Solve it.

---

### Q477. (JEE ADVANCED 1981 · easy)

Let $$x$$ and $$y$$ be two real variables such that $$x>0$$ and $$xy=1$$. Find the minimum value of $$x+y$$.


**Answer:** $$2$$ 

---

### Q478. (JEE ADVANCED 1980 · medium)

Given $$y = {{5x} \over {3\sqrt {{{\left( {1 - x} \right)}^2}} }} + {\cos ^2}\left( {2x + 1} \right)$$; Find $${{dy} \over {dx}}$$.


**Answer:** $${{dy} \over {dx}} = \left\{ {\matrix{
   {{5 \over 3}.{1 \over {{{\left( {1 - x} \right)}^2}}} - 2\,\sin \left( {4x + 2} \right),} &amp; {x &lt; 1}  \cr 
   { - {5 \over 3}.{1 \over {{{\left( {x - 1} \right)}^2}}} - 2\,\sin \left( {4x + 2} \right),} &amp; {x &gt; 1}  \cr 

 } } \right.$$ 

---

### Q479. (JEE ADVANCED 1979 · medium)

Find the derivative of 
$$$f\left( x \right) = \left\{ {\matrix{
   {{{x - 1} \over {2{x^2} - 7x + 5}}} & {when\,\,x \ne 1}  \cr 
   { - {1 \over 3}} & {when\,\,x = 1}  \cr 

 } } \right.$$$

at $$x=1$$


**Answer:** $${ - {2 \over 9}}$$

---

### Q480. (JEE ADVANCED 1979 · medium)

Prove that the minimum value of $${{\left( {a + x} \right)\left( {b + x} \right)} \over {\left( {c + x} \right)}},$$

$$a,b > c,x >  - c$$ is $${\left( {\sqrt {a - c}  + \sqrt {b - c} } \right)^2}$$.


**Answer:** Solve it 

---

### Q481. (JEE ADVANCED 1978 · medium)

Find the derivative of $$\sin \left( {{x^2} + 1} \right)$$ with respect to $$x$$ first principle.


**Answer:** $$2x\,\cos \left( {{x^2} + 1} \right)$$ 

---

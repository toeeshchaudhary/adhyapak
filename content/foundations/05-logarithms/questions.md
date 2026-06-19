# Logarithms — Previous-Year Questions

_11 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

The sum of squares of all the real solutions of the equation 

$\log _{(x+1)}\left(2 x^2+5 x+3\right)=4-\log _{(2 x+3)}\left(x^2+2 x+1\right)$ is equal to $\_\_\_\_$ .


**Answer:** 2

<details><summary>Solution</summary>

$\log _{(x+1)}\left(2 x^2+5 x+3\right)=4-\log _{(2 x+3)}\left(x^2+2 x+1\right)$

$$\Rightarrow $$ $\log _{(x+1)}(x+1)(2 x+3)=4-\log _{(2 x+3)}(x+1)^2$

$$\Rightarrow $$ $\log _{(x+1)}(x+1)+\log _{(x+1)}(2 x+3)=4-2 \log _{(2 x+3)}(x+1)$

$$\Rightarrow $$ $1+\frac{1}{\log _{(2 x+3)}(x+1)}=4-2 \log _{(2 x+3)}(x+1)$

Substitute $\log _{(2 x+3)}(x+1)=\boldsymbol{t}$

$$\therefore $$ $1+\frac{1}{\boldsymbol{t}}=4-2 \boldsymbol{t} \Rightarrow 2 \boldsymbol{t}^2-3 \boldsymbol{t}+1=0$

$\Rightarrow(\boldsymbol{t}-1)(2 \boldsymbol{t}-1)=0 \Rightarrow \boldsymbol{t}=\left\{1, \frac{1}{2}\right\}$

For t = 1,

$\log _{(2 x+3)}(x+1)=1 \Rightarrow 2 x+3=x+1 \Rightarrow x=-2$

For t = $\frac{1}{2}$,

$\log _{(2 x+3)}(x+1)=\frac{1}{2} \Rightarrow(x+1)^2=2 x+3 \Rightarrow x^2=2 \Rightarrow x= \pm \sqrt{2}$

  

    j

    x_{j}

    x + 1

    Base

    2x + 3

    Base

    2x^{2} + 5x + 3

    Argument

    x^{2} + 2x + 1

    Argument

    Remarks

    Verdict

  

  

    1

    −2

    −1

    < 0

    −1

    < 0

    1

    > 0

    1

    > 0

    1^{st} and 2^{nd} base −ve

    Invalid

  

  

    2

    −√2

    1 − √2

    < 0

    3 − 2√2

    > 0

    7 − 5√2

    < 0

    3 − 2√2

    > 0

    1^{st} base and 1^{st} argument −ve

    Invalid

  

  

    3

    √2

    1 + √2

    > 0

    3 + 2√2

    > 0

    7 + 5√2

    > 0

    3 + 2√2

    > 0

    All bases and arguments +ve

    Valid

  

$\sum\limits_{j=1}^3\left[x_j\right]^2=0+0+(\sqrt{2})^2=2$

</details>

---

### Q2. (JEE MAIN 2026 · medium)

Let $\alpha=\frac{1}{4}+\frac{1}{8}+\frac{1}{16}+\ldots \infty$ and 

$\beta=\frac{1}{3}+\frac{1}{9}+\frac{1}{27}+\ldots \infty$. Then the value of 

$(0.2)^{\log _{\sqrt{5}}(\alpha)}+(0.04)^{\log _5(\beta)}$ is equal to :

A. 4
B. 5
C. 8
D. 25

**Answer:** C

<details><summary>Solution</summary>

We first find the values of $\alpha$ and $\beta$.

Given

$$ \alpha=\frac14+\frac18+\frac1{16}+\cdots $$

This is an infinite geometric progression with

$$ a=\frac14,\quad r=\frac12 $$

So,

$$ \alpha=\frac{a}{1-r}=\frac{\frac14}{1-\frac12}=\frac{\frac14}{\frac12}=\frac12 $$

Now,

$$ \beta=\frac13+\frac19+\frac1{27}+\cdots $$

This is also an infinite geometric progression with

$$ a=\frac13,\quad r=\frac13 $$

Thus,

$$ \beta=\frac{a}{1-r}=\frac{\frac13}{1-\frac13}=\frac{\frac13}{\frac23}=\frac12 $$

So both are equal to $\frac12$.

Now the expression becomes

$$ (0.2)^{\log_{\sqrt5}\left(\frac12\right)}+(0.04)^{\log_5\left(\frac12\right)} $$

Convert decimals into fractions:

$$ 0.2=\frac15,\qquad 0.04=\frac1{25}=5^{-2} $$

So,

$$ \left(\frac15\right)^{\log_{\sqrt5}\left(\frac12\right)}+\left(\frac1{25}\right)^{\log_5\left(\frac12\right)} $$

That is,

$$ 5^{-\log_{\sqrt5}\left(\frac12\right)}+5^{-2\log_5\left(\frac12\right)} $$

Now use the change of base idea:

$$ \log_{\sqrt5}\left(\frac12\right)=\frac{\log_5\left(\frac12\right)}{\log_5(\sqrt5)} $$

Since

$$ \log_5(\sqrt5)=\log_5\left(5^{1/2}\right)=\frac12 $$

therefore

$$ \log_{\sqrt5}\left(\frac12\right)=\frac{\log_5\left(\frac12\right)}{1/2}=2\log_5\left(\frac12\right) $$

Hence first term:

$$ 5^{-\log_{\sqrt5}(1/2)}=5^{-2\log_5(1/2)} $$

So both terms are same:

$$ 5^{-2\log_5(1/2)}+5^{-2\log_5(1/2)}=2\cdot 5^{-2\log_5(1/2)} $$

Now use the identity

$$ a^{\log_a x}=x $$

Then

$$ 5^{-2\log_5(1/2)}=5^{\log_5(1/2)^{-2}} \text{ is not correct} $$

So let us simplify properly:

$$ -2\log_5\left(\frac12\right)=\log_5\left(\frac12\right)^{-2}?  $$

Instead, use

$$ k\log_a b=\log_a(b^k) $$

Thus,

$$ -2\log_5\left(\frac12\right)=\log_5\left(\left(\frac12\right)^{-2}\right)=\log_5(4) $$

Therefore,

$$ 5^{-2\log_5(1/2)}=5^{\log_5 4}=4 $$

So the total value is

$$ 2\times 4=8 $$

Hence, the required value is

$$ \boxed{8} $$

So the correct option is **Option C**.

</details>

---

### Q3. (JEE MAIN 2026 · medium)

The sum of all the real solutions of the equation $\log _{(x+3)}\left(6 x^2+28 x+30\right)=5-2 \log _{(6 x+10)}\left(x^2+6 x+9\right)$ is equal to :

A. 1
B. 4
C. 0
D. 2

**Answer:** C

<details><summary>Solution</summary>

$\begin{aligned} & \log _{(x+3)}\left(6 x^2+28 x+30\right)=5-2 \log _{(6 x+10)}\left(x^2+6 x+9\right)-1 \\ & \log _{(x+3)} 2\left(3 x^2+14 x+15\right)+2 \log _{(6 x+10)}\left(x^2+6 x+9\right)=5 \\ & \log _{(x+3)} 2(x+3)(3 x+5)+2 \log _{(6 x+10)}(x+3)^2=5 \\ & \log _{(x+3)}(x+3)+\log _{(x+3)}(6 x+10)+4 \log _{(6 x+10)}(x+3)=5 \\ & \log _{(x+3)}(6 x+10)+4 \log _{(6 x+10)}(x+3)=4 \quad\left\{\log _{(x+3)}(x+3)=1\right\}\end{aligned}$

Let, $\log _{(x+3)}(6 x+10)=t$

$\Rightarrow \log _{(6 x+10)}(x+3)=\frac{1}{t}$

$$\therefore $$ $t+4 \times \frac{1}{t}=4$

$\begin{aligned} & t^2-4 t+4=0 \\ & (t-2)^2=0 \Longrightarrow t=2\end{aligned}$

$\begin{aligned} & \text { Checking } x=1 \text { in equation (1) } \\ & \log _{(1+3)}\left(6(1)^2+28(1)+30\right)=5-2 \log _{(6(1)+10)}\left(1^2+6(1)+9\right) \\ & \log _4 64=5-2 \log _{16} 16 \\ & 3=5-2=3 \text { true } \\ & \text { Checking } x=-1 \text { in equation (1) } \\ & \log _{(-1+3)}\left(6(-1)^2+28(-1)+30\right)=5-2 \log _{(6(-1)+10)}\left((-1)^2+6(-1)+9\right) \\ & \log _2 8=5-2 \log _4 4 \\ & 3=3 \text { true } \\ & \text { So, solutions are } x=1 \text { and } x=-1 \\ & \text { Sum of solution }=1+(-1)=0\end{aligned}$

</details>

---

### Q4. (JEE MAIN 2025 · medium)

The product of all solutions of the equation $\mathrm{e}^{5\left(\log _{\mathrm{e}} x\right)^2+3}=x^8, x>0$, is :

A. $e^2$
B. $e$
C. $\mathrm{e}^{6 / 5}$
D. $\mathrm{e}^{8 / 5}$

**Answer:** D

<details><summary>Solution</summary>

We begin with the equation:

$ e^{5(\log_e x)^2 + 3} = x^8, \; x > 0. $

Equating the exponents, we have:

$ 5(\log_e x)^2 + 3 = \log_e x^8 = 8 \log_e x. $

Let $ t = \log_e x $. Substituting, the equation becomes:

$ 5t^2 + 3 = 8t. $

Rewriting this as a quadratic equation:

$ 5t^2 - 8t + 3 = 0. $

Factoring the quadratic:

$ 5t^2 - 5t - 3t + 3 = 0, $

$ (5t - 3)(t - 1) = 0. $

Thus, the solutions for $ t $ are:

$ t = 1 $ implies $ \log_e x = 1 $, giving $ x = e $.

$ t = \frac{3}{5} $ implies $ \log_e x = \frac{3}{5} $, giving $ x = e^{\frac{3}{5}} $.

The product of all solutions is:

$ e^1 \times e^{\frac{3}{5}} = e^{1 + \frac{3}{5}} = e^{\frac{8}{5}}. $

</details>

---

### Q5. (JEE MAIN 2023 · hard)

Let a, b, c be three distinct positive real numbers such that $${(2a)^{{{\log }_e}a}} = {(bc)^{{{\log }_e}b}}$$ and $${b^{{{\log }_e}2}} = {a^{{{\log }_e}c}}$$.

Then, 6a + 5bc is equal to ___________.


**Answer:** 8

<details><summary>Solution</summary>

Given, $(2 a)^{\ln a}=(b c)^{\ln b}$, where $2 a>0, b c>0$

$$
\Rightarrow \ln a(\ln 2+\ln a)=\ln b(\ln b+\ln c)
$$ ..........(i)

and
$(b)^{\ln 2}=(a)^{\ln c}$

$$
\Rightarrow \ln 2 \cdot \ln b=\ln c \cdot \ln a
$$ ..........(ii)

Now, let $\ln a=x, \ln b=y$

$$
\ln 2=p, \ln c=z
$$

Now, from Eqs. (i) and (ii), we get

$$
p \cdot y=x z \text { and } x(p+x)=y(y+z)
$$

$$
\begin{aligned}
& \therefore p=\frac{x z}{y} \\\\
& \therefore x\left(\frac{x z}{y}+x\right)=y(y+z) \\\\
& \Rightarrow x^2 z+x^2 y=y^2(y+z) \\\\
& \Rightarrow \left(x^2-y^2\right)(y+z)=0
\end{aligned}
$$
$$ \therefore $$ $ x^2 = y^2 $

$ x = \pm y $

So, from the equations, there are two cases :

Case 1 :

$ x = y $

In this case, since x and y are natural logarithms of positive numbers a and b respectively, this implies that a = b. However, this cannot be true as a, b, and c are given to be distinct positive real numbers.

Case 2 :

x = -y

In this case, $ \ln a = -\ln b $

$ \Rightarrow a \times b = 1$

$ \Rightarrow b = \frac{1}{a} $

Also, y + z = 0 (from the equations above)

$ \Rightarrow \ln b + \ln c = 0 $

$ \Rightarrow \ln (b \times c) = 0 $

$ \Rightarrow b \times c = 1 $

Given $ b = \frac{1}{a} $ and $ b \times c = 1 $
$ \Rightarrow c = a $

Thus, in the case where x = -y, the possible values are :
 

$b = \frac{1}{a} $
 

$c = a$

$$
\begin{aligned}
& \text { If } b c=1 \Rightarrow(2 a)^{\ln a}=1 \\\\
& \Rightarrow a=1 / 2 \\\\
& \text { So, } 6 a+5 b c=6\left(\frac{1}{2}\right)+5=3+5=8
\end{aligned}
$$

</details>

---

### Q6. (JEE MAIN 2023 · medium)

Let $$S = \left\{ {\alpha :{{\log }_2}({9^{2\alpha  - 4}} + 13) - {{\log }_2}\left( {{5 \over 2}.\,{3^{2\alpha  - 4}} + 1} \right) = 2} \right\}$$. Then the maximum value of $$\beta$$ for which the equation $${x^2} - 2{\left( {\sum\limits_{\alpha  \in s} \alpha  } \right)^2}x + \sum\limits_{\alpha  \in s} {{{(\alpha  + 1)}^2}\beta  = 0} $$ has real roots, is ____________.


**Answer:** 25

<details><summary>Solution</summary>

$$
\begin{aligned}
& \log _2\left(9^{2 \alpha-4}+13\right)-\log _2\left(\frac{5}{2} \cdot 3^{2 \alpha-4}+1\right)=2 \\\\
& \Rightarrow \frac{9^{2 \alpha-4}+13}{\frac{5}{2} 3^{2 \alpha-4}+1}=4 \\\\
& \Rightarrow \alpha=2 \quad \text { or } \quad 3 \\\\
& \sum_{\alpha \in \mathrm{S}} \alpha=5 \text { and } \sum_{\alpha \in \mathrm{S}}(\alpha+1)^2=25 \\\\
& \Rightarrow x^2-50 x+25 \beta=0 \text { has real roots } \\\\
& \Rightarrow \beta \leq 25 \\\\
& \Rightarrow \beta_{\max }=25
\end{aligned}
$$

</details>

---

### Q7. (JEE MAIN 2023 · hard)

The number of integral solutions $$x$$ of $$\log _{\left(x+\frac{7}{2}\right)}\left(\frac{x-7}{2 x-3}\right)^{2} \geq 0$$ is :

A. 8
B. 7
C. 5
D. 6

**Answer:** D

<details><summary>Solution</summary>

$$\log _{\left(x+\frac{7}{2}\right)}\left(\frac{x-7}{2 x-3}\right)^{2} \geq 0$$

**Domain :**

$$
\begin{aligned}
& x+\frac{7}{2}>0 \\\\
& x>\frac{-7}{2} \\\\
& x+\frac{7}{2} \neq 1 \\\\
& x \neq \frac{-5}{2} \\\\
& \frac{x-7}{2 x-3} \neq 0 \\\\
& x \neq 7 \\\\
& x \neq \frac{3}{2}
\end{aligned}
$$

$$
\text { Taking intersection : } x \in\left(\frac{-7}{2}, \infty\right)-\left\{-\frac{5}{2}, \frac{3}{2}, 7\right\}
$$

Now $\log _{\mathrm{a}} \mathrm{b} \geq 0$ if $\mathrm{a}>1$ and $\mathrm{b} \geq 1$

$$
\begin{gathered}
\text { Or } \\\\
a \in(0,1) \text { and } b \in(0,1)
\end{gathered}
$$

**Case I :** $$
x+\frac{7}{2}>1 \text { and }\left(\frac{x-7}{2 x-3}\right)^2 \geq 1
$$

$$ \therefore $$ $$
x > -\frac{5}{2}
$$

and 

$$
\begin{aligned}
& (2 x-3)^2-(x-7)^2 \leq 0 \\\\
& (2 x-3+x-7)(2 x-3-x+7) \leq 0 \\\\
& (3 x-10)(x+4) \leq 0
\end{aligned}
$$

$$
x \in\left[-4, \frac{10}{3}\right]
$$

$$
\text { Intersection : } \mathrm{x} \in\left(\frac{-5}{2}, \frac{10}{3}\right]
$$

**Case II :** $$
x+\frac{7}{2} \in(0,1) \text { and }\left(\frac{x-7}{2 x-3}\right)^2 \in(0,1)
$$

$$
\begin{aligned}
& \therefore 0 < x+\frac{7}{2}<1 \\\\
& -\frac{7}{2} < x < \frac{-5}{2}
\end{aligned}
$$

and

$$
\begin{aligned}
& \left(\frac{x-7}{2 x-3}\right)^2<1 \\\\
& \Rightarrow  (x-7)^2 < (2 x-3)^2
\end{aligned}
$$

$$ \therefore $$ $$
x \in(-\infty,-4) \cup\left(\frac{10}{3}, \infty\right)
$$

No common values of $\mathrm{x}$.

Hence intersection with feasible region. 

We get $x \in\left(\frac{-5}{2}, \frac{10}{3}\right]-\left\{\frac{3}{2}\right\}$

Integral value of $x$ are $\{-2,-1,0,1,2,3\}$

No. of integral values $=6$

</details>

---

### Q8. (JEE MAIN 2023 · medium)

If the solution of the equation $$\log _{\cos x} \cot x+4 \log _{\sin x} \tan x=1, x \in\left(0, \frac{\pi}{2}\right)$$, is $$\sin ^{-1}\left(\frac{\alpha+\sqrt{\beta}}{2}\right)$$, where $$\alpha$$, $$\beta$$ are integers, then $$\alpha+\beta$$ is equal to :

A. 3
B. 6
C. 4
D. 5

**Answer:** C

<details><summary>Solution</summary>

$${\log _{\cos x}}\cot x + 4{\log _{\sin x}}\tan x = 1$$

$$ \Rightarrow {\log _{\cos x}}\cot x - 4{\log _{\sin x}}\cot x = 1$$

$$ \Rightarrow 1 - {\log _{\cos x}}\sin x - 4 - 4{\log _{\sin x}}\cos x = 1$$

Let $${\log _{\cos x}}\sin x = t$$

$$t + {4 \over t} = 4$$

$$ \Rightarrow t = 2$$

$$\sin x = {\cos ^2}x$$

$$ \Rightarrow \sin x = 1 - {\sin ^2}x$$

$$ \Rightarrow {\sin ^2}x + \sin {x^{ - 1}} = 0$$

$$ \Rightarrow \sin x = {{ - 1\, \pm \,\sqrt 5 } \over 2}$$

as $$x \in \left( {0,{\pi  \over 2}} \right)$$

$$\sin x = {{\sqrt 5  - 1} \over 2}$$

$$x = {\sin ^{ - 1}}\left( {{{ - 1 + \sqrt 5 } \over 2}} \right)$$

$$ \Rightarrow \alpha  =  - 1,\beta  = 5$$

$$\alpha  + \beta  = 4$$

</details>

---

### Q9. (JEE MAIN 2021 · medium)

The number of solutions of the equation 

$${\log _{(x + 1)}}(2{x^2} + 7x + 5) + {\log _{(2x + 5)}}{(x + 1)^2} - 4 = 0$$, x > 0, is :


**Answer:** 1

<details><summary>Solution</summary>

$${\log _{(x + 1)}}(2{x^2} + 7x + 5) + {\log _{(2x + 5)}}{(x + 1)^2} - 4 = 0$$

$${\log _{(x + 1)}}(2x + 5)(x + 1) + 2{\log _{(2x + 5)}}(x + 1) = 4$$

$${\log _{(x + 1)}}(2x + 5) + 1 + 2{\log _{(2x + 5)}}(x + 1) = 4$$

Put $${\log _{(x + 1)}}(2x + 5) = t$$

$$t + {2 \over t} = 3 \Rightarrow {t^2} - 3t + 2 = 0$$

t = 1, 2

$${\log _{(x + 1)}}(2x + 5) = 1$$ & $${\log _{(x + 1)}}(2x + 5) = 2$$

$$x + 1 = 2x + 3$$ & $$2x + 5 = {(x + 1)^2}$$

$$x =  - 4$$ (rejected)

$${x^2} = 4 \Rightarrow x = 2, - 2$$ (rejected)

So, x = 2

No. of solution = 1

</details>

---

### Q10. (JEE MAIN 2021 · medium)

The number of solutions of the equation log_{4}(x $$-$$ 1) = log_{2}(x $$-$$ 3) is _________.


**Answer:** 1

<details><summary>Solution</summary>

$${\log _4}(x - 1) = {\log _2}(x - 3)$$

$$ \Rightarrow {1 \over 2}{\log _2}(x - 1) = {\log _2}(x - 3)$$

$$ \Rightarrow {\log _2}{(x - 1)^{1/2}} = {\log _2}(x - 3)$$

$$ \Rightarrow {(x - 1)^{1/2}} = {\log _2}(x - 3)$$

$$ \Rightarrow {(x - 1)^{1/2}} = x - 3$$

$$ \Rightarrow x - 1 = {x^2} + 9 - 6x$$

$$ \Rightarrow {x^2} - 7x + 10 = 0$$

$$ \Rightarrow (x - 2)(x - 5) = 0$$

$$ \Rightarrow x = 2,5$$

But x $$ \ne $$ 2 because it is not satisfying the domain of given equation i.e. log_{2}(x $$-$$ 3) $$ \to $$ its domain x > 3

finally x is 5

$$ \therefore $$ No. of solutions = 1.

</details>

---

### Q11. (JEE MAIN 2020 · medium)

The number of distinct solutions of the equation

 $${\log _{{1 \over 2}}}\left| {\sin x} \right| = 2 - {\log _{{1 \over 2}}}\left| {\cos x} \right|$$ in the interval
[0, 2$$\pi $$], is ____.


**Answer:** 8

<details><summary>Solution</summary>

$${\log _{{1 \over 2}}}\left| {\sin x} \right| = 2 - {\log _{{1 \over 2}}}\left| {\cos x} \right|$$

$$ \Rightarrow $$ $${\log _{{1 \over 2}}}\left| {\sin x} \right|$$ + $${\log _{{1 \over 2}}}\left| {\cos x} \right|$$ = 2

$$ \Rightarrow $$ $${\log _{{1 \over 2}}}\left( {\left| {\sin x\cos x} \right|} \right)$$ = 2

$$ \Rightarrow $$ $${\left| {\sin x\cos x} \right| = {1 \over 4}}$$

$$ \Rightarrow $$ sin 2x = $$ \pm $$ $${1 \over 2}$$
![](https://imagex.cdn.examgoal.net/7kd4dk677t58t/6d349409-cce3-41d7-b19a-920c16152b03/278ea7d0-46ef-11ea-b62d-51ccc5d4afb6/file-7kd4dk677t58u-486w.jpg)

$$ \therefore $$ Number of distinct solution = 8

</details>

---

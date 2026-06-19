# Integrals — Previous-Year Questions

_556 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

Let $f(x) = \int \left( \frac{16x + 24}{x^2 + 2x - 15} \right) dx$. If $f(4) = 14 \log_e(3)$ and $f(7) = \log_e(2^\alpha \cdot 3^\beta)$, $\alpha, \beta \in \mathbb{N}$, then $\alpha + \beta$ is equal to :

A. 31
B. 37
C. 39
D. 41

**Answer:** C

<details><summary>Solution</summary>

$f(x)=\int \frac{8(2 x+2)+8}{x^2+2 x-15} d x$

$$\Rightarrow f(x)=8\ell n\left|x^2+2x-15\right|+\ell n\left|\frac{x-3}{x+5}\right|+C$$

$$\Rightarrow f(4)=14\ell n3+C$$

$$\Rightarrow 14\ell n3=14\ell n3+C$$

$$\therefore C=0$$

Now, $$f(7)=8\ell n48-\ell n3$$

$$=\ell n\left(\frac{(48)^8}{3}\right)$$

$$\Rightarrow f(7)=\ell n(2^{32}\times 3^7)$$

$$\alpha=32,\ \beta=7\ \Rightarrow\ \alpha+\beta=39$$

</details>

---

### Q2. (JEE MAIN 2026 · hard)

Let $$ f(x)=\int \frac{d x}{x^{2 / 3}+2 x^{1 / 2}}, $$ be such that $f(0) = -26 + 24 \log_e(2)$. If $f(1) = a + b \log_e(3)$, where $a, b \in \mathbb{Z}$, then $a + b$ is equal to :

A. $-5$
B. $-11$
C. $-18$
D. $-26$

**Answer:** B

<details><summary>Solution</summary>

Given

$$ f(x)=\int \frac{d x}{x^{2 / 3}+2 x^{1 / 2}}, $$

$$f(0)=-26+24 \ln 2  \text { and } $$

$$ f(1)=a+b \ln 3, \quad a, b \in \mathbb{Z} $$

Use substitution Let $x=t^6 \Longrightarrow d x=6 t^5 d t$

$$ \begin{aligned} & x^{2 / 3}=\left(t^6\right)^{2 / 3}=t^4 \\ & x^{1 / 2}=\left(t^6\right)^{1 / 2}=t^3 \end{aligned} $$

Substituting these into the integral :

$$ f(x)=\int \frac{6 t^5}{t^4+2 t^3} d t=\int \frac{6 t^5}{t^3(t+2)} d t=\int \frac{6 t^2}{t+2} d t $$

manipulate

$$ \frac{t^2}{t+2}=\frac{\left(t^2-4\right)+4}{t+2}=\frac{(t-2)(t+2)+4}{t+2}=(t-2)+\frac{4}{t+2} $$

Now, integrate term by term:

$$ \begin{gathered} f(x)=6 \int\left(t-2+\frac{4}{t+2}\right) d t \\ f(x)=6\left[\frac{t^2}{2}-2 t+4 \ln |t+2|\right]+C \end{gathered} $$

$f(x)=3 t^2-12 t+24 \ln |t+2|+C$

Back-substitute $t=x^{1 / 6}$ :

$$ f(x)=3 x^{1 / 3}-12 x^{1 / 6}+24 \ln \left|x^{1 / 6}+2\right|+C $$

**Finding the Constant $C$**

We are given the initial condition $f(0)=-26+24 \ln (2)$ :

$$ \begin{gathered} f(0)=3(0)-12(0)+24 \ln (0+2)+C \\ -26+24 \ln (2)=24 \ln (2)+C \Longrightarrow \mathbf{C}=-\mathbf{2 6} \end{gathered} $$

So, the complete function is:

$$ f(x)=3 x^{1 / 3}-12 x^{1 / 6}+24 \ln \left(x^{1 / 6}+2\right)-26 $$

Solving for $a$ and $b$

Now we evaluate $f(1)$ :

$$ \begin{gathered} f(1)=3(1)^{1 / 3}-12(1)^{1 / 6}+24 \ln \left(1^{1 / 6}+2\right)-26 \\ f(1)=3-12+24 \ln (3)-26 \\ f(1)=-35+24 \ln (3) \end{gathered} $$

Comparing this to the given form $f(1)=a+b \ln (3)$ :

$$ a=-35 \quad \text { and } \quad b=24 $$

Then

$$ a+b=-35+24=-\mathbf{1 1}$$

</details>

---

### Q3. (JEE MAIN 2026 · hard)

If $\int\left(\frac{1-5 \cos ^2 x}{\sin ^5 x \cos ^2 x}\right) d x=f(x)+\mathrm{C}$, where C is the constant of integration, then $f\left(\frac{\pi}{6}\right)-f\left(\frac{\pi}{4}\right)$ is equal to

A. $\frac{1}{\sqrt{3}}(26-\sqrt{3})$
B. $\frac{4}{\sqrt{3}}(8-\sqrt{6})$
C. $\frac{1}{\sqrt{3}}(26+\sqrt{3})$
D. $\frac{2}{\sqrt{3}}(4+\sqrt{6})$

**Answer:** B

<details><summary>Solution</summary>

The given integral is :

$$ I=\int\left(\frac{1-5 \cos ^2 x}{\sin ^5 x \cos ^2 x}\right) d x $$

We can rewrite the integrand by splitting the terms:

$$ \begin{gathered} I=\int\left(\frac{1}{\sin ^5 x \cos ^2 x}-\frac{5 \cos ^2 x}{\sin ^5 x \cos ^2 x}\right) d x \\ I=\int\left(\frac{\sec ^2 x}{\sin ^5 x}-5 \operatorname{cosec}^5 x\right) d x \end{gathered} $$

Observe that the derivative of $f(x)=\frac{\tan x}{\sin ^5 x}$ gives us this exact expression:

$$ \begin{aligned} & \frac{d}{d x}\left(\frac{\tan x}{\sin ^5 x}\right)=\frac{\sec ^2 x \cdot \sin ^5 x-\tan x \cdot\left(5 \sin ^4 x \cos x\right)}{\sin ^{10} x} \\ & =\frac{\sec ^2 x \sin ^5 x-5 \sin ^5 x}{\sin ^{10} x}=\frac{\sec ^2 x-5}{\sin ^5 x}=\frac{1-5 \cos ^2 x}{\sin ^5 x \cos ^2 x} \end{aligned} $$

Therefore, $f(x)=\frac{\tan x}{\sin ^5 x}=\frac{\sin x / \cos x}{\sin ^5 x}=\frac{1}{\sin ^4 x \cos x}$.

Calculate $f\left(\frac{\pi}{6}\right)-f\left(\frac{\pi}{4}\right)$

We substitute the values into the function $f(x)=\frac{1}{\sin ^4 x \cos x}$ :

- At $x=\frac{\pi}{6}$ :

$$ \begin{gathered} \sin \left(\frac{\pi}{6}\right)=\frac{1}{2}, \quad \cos \left(\frac{\pi}{6}\right)=\frac{\sqrt{3}}{2} \\ f\left(\frac{\pi}{6}\right)=\frac{1}{(1 / 2)^4 \cdot(\sqrt{3} / 2)}=\frac{1}{(1 / 16) \cdot(\sqrt{3} / 2)}=\frac{32}{\sqrt{3}} \end{gathered} $$

- At $x=\frac{\pi}{4}$ :

$$\sin \left(\frac{\pi}{4}\right)=\frac{1}{\sqrt{2}}, \quad \cos \left(\frac{\pi}{4}\right)=\frac{1}{\sqrt{2}} $$

$$\Rightarrow $$$$ f\left(\frac{\pi}{4}\right)=\frac{1}{(1 / \sqrt{2})^4 \cdot(1 / \sqrt{2})}=\frac{1}{(1 / 4) \cdot(1 / \sqrt{2})}=4 \sqrt{2} $$

$$\therefore $$ $$ f\left(\frac{\pi}{6}\right)-f\left(\frac{\pi}{4}\right)=\frac{32}{\sqrt{3}}-4 \sqrt{2}$$

Factor out $\frac{4}{\sqrt{3}}$ to match the options :

$$ =\frac{4}{\sqrt{3}}(8-\sqrt{2} \cdot \sqrt{3})=\frac{4}{\sqrt{3}}(8-\sqrt{6}) $$

</details>

---

### Q4. (JEE MAIN 2026 · hard)

Let $f(t)=\int\left(\frac{1-\sin \left(\log _e t\right)}{1-\cos \left(\log _e t\right)}\right) d t, t>1$.

If $f\left(e^{\pi / 2}\right)=-e^{\pi / 2}$ and $f\left(e^{\pi / 4}\right)=\alpha e^{\pi / 4}$, then $\alpha$ equals

A. $1+\sqrt{2}$
B. $-1-2 \sqrt{2}$
C. $-1-\sqrt{2}$
D. $-1+\sqrt{2}$

**Answer:** C

<details><summary>Solution</summary>

$$ f(t)=\int\left(\frac{1-\sin \left(\log _e t\right)}{1-\cos \left(\log _e t\right)}\right) d t, t>1 $$

Let $\log _e t=x$.

$$ \begin{aligned} & t=e^x \Rightarrow d t=e^x d x \\ & f(t)=\int\left(\frac{1-\sin x}{1-\cos x}\right) e^x d x \\ & =\int\left(\frac{1-2 \sin \frac{x}{2} \cos \frac{x}{2}}{2 \sin ^2 \frac{x}{2}}\right) e^x d x\left\{\begin{array}{l} \text { use } \sin 2 \theta=2 \sin \theta \cos \theta \\ 1-\cos 2 \theta=2 \sin ^2 \theta \end{array}\right\} \\ & f(t)=\int\left[\frac{1}{2} \operatorname{cosec}^2 \frac{x}{2}-\cot \frac{x}{2}\right] e^x d x \end{aligned} $$

This standard integral of type $\int e^x\left[g(x)+g^{\prime}(x)\right]=e^x \cdot g(x)+C$.

let $g(x)=-\cot \frac{x}{2}$.

$$ g^{\prime}(x)=-\left(-\operatorname{cosec}^2 \frac{x}{2}\right) \cdot \frac{1}{2}=\frac{1}{2} \operatorname{cosec}^2 \frac{x}{2} . $$

so $f(t)=e^x \cdot\left(-\cot \frac{x}{2}\right)+C$.

substitute value of $x=\log _e t$ back.

$$ f(t)=-t \cot \left(\frac{\log _e t}{2}\right)+C $$

use $f\left(e^{\pi / 2}\right)=-e^{\pi / 2}$ to find C :

$$ \begin{aligned} & -e^{\pi / 2}=-e^{\pi / 2} \cot \left(\frac{\log _e e^{\pi / 2}}{2}\right)+C \\ & -e^{\pi / 2}=-e^{\pi / 2} \cot \left(\frac{\pi}{4}\right)+C \\ & -e^{\pi / 2}=-e^{\pi / 2}+C \Rightarrow C=0 \end{aligned} $$

$$ f(t)=-t \cot \left(\frac{\log _e t}{2}\right) $$

It is given that $f\left(e^{\pi / 4}\right)=\alpha e^{\pi / 4}$.

$$ \begin{aligned} & \alpha e^{\pi / 4}=-e^{\pi / 4} \cot \left(\frac{\log _e e^{\pi / 4}}{2}\right) \\ & \alpha=-\cot \left(\frac{\pi}{8}\right) \end{aligned} $$

using result $1+\cos 2 \theta=2 \cos ^2 \theta\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(1)$

$$ \begin{aligned} & \sin 2 \theta=2 \sin \theta \cos \theta \\ & \frac{1+\cos 2 \theta}{\sin 2 \theta}=\frac{2 \cos ^2 \theta}{2 \sin \theta \cos \theta}=\cot \theta \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(2)\end{aligned} $$

$$ \alpha=-\cot \left(\frac{\pi}{8}\right)=-\left(\frac{1+\cos \frac{\pi}{4}}{\sin \frac{\pi}{4}}\right) $$

$\alpha=-\left(\frac{1+\frac{1}{\sqrt{2}}}{\frac{1}{\sqrt{2}}}\right)=-(\sqrt{2}+1)$.

</details>

---

### Q5. (JEE MAIN 2026 · medium)

Let $\mathrm{I}(x)=\int \frac{3 d x}{(4 x+6)\left(\sqrt{4 x^2+8 x+3}\right)}$ and $\mathrm{I}(0)=\frac{\sqrt{3}}{4}+20$. If 

$\mathrm{I}\left(\frac{1}{2}\right)=\frac{a \sqrt{2}}{b}+\mathrm{c}$, where $a, b, \mathrm{c} \in \mathrm{N}, \operatorname{gcd}(a, b)=1$, then $a+b+c$ is equal to :

A. 30
B. 29
C. 28
D. 31

**Answer:** D

<details><summary>Solution</summary>

$I(x)=\int \frac{3 d x}{(4 x+6) \sqrt{4 x^2+8 x+3}}=\int \frac{3 d x}{2(2 x+3) \sqrt{(2 x+2)^2-1}}$

let $2 x+3=\frac{1}{t} \Longrightarrow 2 d x=-\frac{1}{t^2} d t \Longrightarrow d x=-\frac{1}{2 t^2} d t$

$\begin{aligned} & \text { let } 2 x+2=\frac{1}{t}-1=\frac{1-t}{t} \\ & I(x)=\int \frac{3\left(-\frac{1}{2 t^2} d t\right)}{2\left(\frac{1}{t}\right) \sqrt{\left(\frac{1-t}{t}\right)^2-1}}=\int \frac{-3 d t}{4 t \sqrt{\frac{1+t^2-2 t-t^2}{t^2}}}=\int \frac{-3 d t}{4 \sqrt{1-2 t}}\end{aligned}$

$\begin{aligned} & I(x)=-\frac{3}{4} \int(1-2 t)^{-1 / 2} d t \\ & I(x)=-\frac{3}{4}\left[\frac{(1-2 t)^{1 / 2}}{(1 / 2)(-2)}\right]+C=\frac{3}{4} \sqrt{1-2 t}+C\end{aligned}$

Substitute $t=\frac{1}{2 x+3}$

$$ I(x)=\frac{3}{4} \sqrt{1-\frac{2}{2 x+3}}+C=\frac{3}{4} \sqrt{\frac{2 x+3-2}{2 x+3}}+C=\frac{3}{4} \sqrt{\frac{2 x+1}{2 x+3}}+C $$

$I(0)=\frac{\sqrt{3}}{4}+20 \quad$ (Given), substitute $\mathrm{x}=0$ to find value of C.

$\frac{3}{4} \sqrt{\frac{1}{3}}+C=\frac{\sqrt{3}}{4}+20 \Longrightarrow \frac{\sqrt{3}}{4}+C=\frac{\sqrt{3}}{4}+20 \Longrightarrow C=20$

$I(x)=\frac{3}{4} \sqrt{\frac{2 x+1}{2 x+3}}+20$

$$ \begin{aligned} x & =\frac{1}{2} \text { for } I\left(\frac{1}{2}\right) \\ I\left(\frac{1}{2}\right) & =\frac{3}{4} \sqrt{\frac{1+1}{1+3}}+20=\frac{3}{4} \sqrt{\frac{2}{4}}+20=\frac{3 \sqrt{2}}{8}+20 \end{aligned} $$

Comparing with $\frac{a \sqrt{2}}{b}+c$ :

$$ \begin{aligned} & a=3, b=8, c=20 \\ & a+b+c=3+8+20=31 \end{aligned} $$

</details>

---

### Q6. (JEE MAIN 2026 · medium)

Let $f(x)=\int \frac{\left(2-x^2\right) \cdot \mathrm{e}^x}{(\sqrt{1+x})(1-x)^{3 / 2}} \mathrm{~d} x$. If $f(0)=0$, then $f\left(\frac{1}{2}\right)$ is equal to:

A. $\sqrt{2 \mathrm{e}}-1$
B. $\sqrt{2 \mathrm{e}}+1$
C. $\sqrt{3 \mathrm{e}}-1$
D. $\sqrt{3 \mathrm{e}}+1$

**Answer:** C

<details><summary>Solution</summary>

$f(x)=\int \frac{\left(2-x^2\right) \cdot e^x}{(\sqrt{1+x})(1-x)^{3 / 2}} d x$

$$\Rightarrow $$ $f(x)=\int \frac{\left(2-x^2\right) e^x}{\sqrt{1+x} \sqrt{1-x(1-x)}} d x$

$f(x)=\int \frac{\left(2-x^2\right) \cdot e^x}{\left(\sqrt{1-x^2}\right)(1-x)} d x$

$\begin{aligned} & =\int \frac{\left[1+\left(1-x^2\right)\right] e^x}{\left(\sqrt{1-x^2}\right)(1-x)} d x \\ & =\int e^x\left[\frac{1}{\left(\sqrt{1-x^2}\right)(1-x)}+\frac{1+x}{\sqrt{1-x^2}}\right] d x\end{aligned}$

This integral of the form $\int e^x\left[g(x)+g^{\prime}(x)\right] d x=e^x \cdot g(x)+C$ 

Let $g(x)=\frac{1+x}{\sqrt{1-x^2}}$

$g^{\prime}(x)=\frac{(1+x)^{\prime} \cdot \sqrt{1-x^2}-(1+x)\left(\sqrt{1-x^2}\right)^{\prime}}{\left(\sqrt{1-x^2}\right)^2}$

$=\frac{\sqrt{1-x^2}+\frac{\left(x^2+x\right)}{\sqrt{1-x^2}}}{1-x^2}$

$=\frac{1-x^2+x^2+x}{\sqrt{1-x^2}\left(1-x^2\right)}$

$=\frac{(x+1)}{\sqrt{1-x^2}(1-x)(1+x)}$

$$ =\frac{1}{\left(\sqrt{1-x^2}\right)(1-x)} $$

So value of integral

$$ f(x)=\frac{e^x \cdot(1+x)}{\sqrt{1-x^2}}+C $$

Apply initial condition $f(0)=0$ to find $C$

$$ 0=\frac{e^0(1+0)}{\sqrt{1-0}}+C \Rightarrow C=-1 $$

$$\Rightarrow $$ $f(x)=\frac{e^x(1+x)}{\sqrt{1-x^2}}-1$

$$\therefore $$ $f(1 / 2)=\frac{e^{1 / 2}(1+1 / 2)}{\sqrt{1-(1 / 2)^2}}-1$

$=\frac{\sqrt{e} \cdot \frac{3}{2}}{\frac{\sqrt{3}}{2}}-1=\sqrt{3 e}-1$

</details>

---

### Q7. (JEE MAIN 2026 · medium)

If $\int(\sin x)^{\frac{-11}{2}}(\cos x)^{\frac{-5}{2}} d x= -\frac{p_1}{q_1}(\cot x)^{\frac{9}{2}}-\frac{p_2}{q_2}(\cot x)^{\frac{5}{2}}-\frac{p_3}{q_3}(\cot x)^{\frac{1}{2}}+\frac{p_4}{q_4}(\cot x)^{\frac{-3}{2}}+\mathrm{C}$, where $p_i$ and $q_i$ are positive integers with $\operatorname{gcd}\left(p_i, q_i\right)=1$ for $i=1,2,3,4$ and C is the constant of integration, then $\frac{15 p_1 p_2 p_3 p_4}{q_1 q_2 q_3 q_4}$ is equal to $\_\_\_\_$


**Answer:** 16

<details><summary>Solution</summary>

$$ \begin{aligned} & \int(\sin x)^{\frac{-11}{2}}(\cos x)^{\frac{-5}{2}} d x=\int \frac{1}{\operatorname{Tan}^{11 / 2} x} \cdot \sec ^8 x d x=\int \frac{\left(1+\operatorname{Tan}^2 x\right)^3 \sec ^2 x}{\operatorname{Tan}^{11 / 2} x} d x \\ & \text { put } \operatorname{Tan} x=t \\ & \frac{15 p_1 p_2 p_3 p_4}{q_1 q_2 q_3 q_4}=\frac{15(2 \times 6 \times 6 \times 2)}{9 \times 5 \times 1 \times 3}=16 \end{aligned} $$

</details>

---

### Q8. (JEE MAIN 2026 · hard)

The value of the integral $\int\limits_0^2 \frac{\sqrt{x\left(x^2+x+1\right)}}{(\sqrt{x+1})\left(\sqrt{x^4+x^2+1}\right)} \mathrm{d} x$ is equal to:

A. $\frac{1}{3} \log _e(3-2 \sqrt{2})$
B. $\frac{2}{3} \log _e(4+\sqrt{2})$
C. $\frac{2}{3} \log _e(3+2 \sqrt{2})$
D. $\frac{1}{3} \log _e(1+6 \sqrt{2})$

**Answer:** C

<details><summary>Solution</summary>

$I=\int\limits_0^2\left[\frac{\sqrt{x\left(x^2+x+1\right)}}{(\sqrt{x+1}) \cdot\left(\sqrt{x^4+x^2+1}\right)}\right] d x$

$\begin{aligned} & =\int_0^2\left[\frac{\sqrt{x\left(x^2+x+1\right)}}{(\sqrt{x+1}) \cdot\left(\sqrt{x^4+2 x^2+1-x^2}\right)}\right] d x \\ & =\int_0^2\left[\frac{\sqrt{x\left(x^2+x+1\right)}}{(\sqrt{x+1}) \cdot\left(\sqrt{\left(x^2+1\right)^2-x^2}\right)}\right] d x \\ & =\int_0^2\left[\frac{\sqrt{x\left(x^2+x+1\right)}}{\left.(\sqrt{x+1}) \cdot\left\{\sqrt{\left(x^2+1+x\right)\left(x^2+1-x\right)}\right\}\right]}\right] d x \\ & =\int_0^2\left[\frac{(\sqrt{x}) \cdot\left(\sqrt{x^2+x+1}\right)}{(\sqrt{x+1}) \cdot\left(\sqrt{x^2+1+x}\right) \cdot\left(\sqrt{x^2+1-x}\right)}\right] d x \\ & =\int_0^2\left[\frac{\sqrt{x}}{(\sqrt{x+1}) \cdot\left(\sqrt{x^2-x+1}\right)}\right] d x \\ & =\int_0^2\left[\frac{\sqrt{x}}{\sqrt{(x+1)\left(x^2-x+1\right)}}\right] d x \\ & =\int_0^2\left[\frac{\sqrt{x}}{\sqrt{x^3+1}}\right] d x\end{aligned}$

Let $x=t^2 \Rightarrow d x=2 t d t$

$\boldsymbol{I}=\int_0^{\sqrt{2}}\left[\frac{2 t^2}{\sqrt{t^6+1}}\right] d t=\left(\frac{2}{3}\right) \int_0^{\sqrt{2}}\left[\frac{3 t^2}{\sqrt{t^6+1}}\right] d t$

Let $t^3=u \Rightarrow 3 t^2 d t=d u$

$\boldsymbol{I}=\left(\frac{2}{3}\right)^2 \cdot \int_0^{2 \sqrt{2}}\left[\frac{\boldsymbol{d u}}{\sqrt{u^2+1}}\right]$

Using standard integration formulaes : 

$\int\left(\frac{1}{\sqrt{x^2+a^2}}\right) \boldsymbol{d x}=\ln \left|\boldsymbol{x}+\sqrt{\boldsymbol{x}^2+\boldsymbol{a}^2}\right|+C$

= $\left(\frac{2}{3}\right) \cdot\left[\ln \left|\boldsymbol{u}+\sqrt{\boldsymbol{u}^2+1}\right|\right]_0^{2 \sqrt{2}}$

$=\left(\frac{2}{3}\right) \cdot[\ln (2 \sqrt{2}+3)-\ln 1]=\left(\frac{2}{3}\right) \cdot[\ln (3+2 \sqrt{2})]$

</details>

---

### Q9. (JEE MAIN 2026 · medium)

Let $f(x)=\left\{\begin{array}{cc}\frac{1}{3}, & x \leq \pi / 2 \\ \frac{\mathrm{~b}(1-\sin x)}{(\pi-2 x)^2}, & x>\pi / 2\end{array}\right.$. If $f$ is continuous at $x=\pi / 2$, then the value of $\int\limits_0^{3 \mathrm{~b}-6}\left|x^2+2 x-3\right| \mathrm{d} x$ is :

A. 5
B. 2
C. 3
D. 4

**Answer:** D

<details><summary>Solution</summary>

The function $\boldsymbol{f}(\boldsymbol{x})$ is continuous at $\boldsymbol{x}=\frac{\boldsymbol{\pi}}{2}$ where 

$\boldsymbol{f}(\boldsymbol{x})=\left\{\begin{array}{ll}\frac{1}{3} & ; x \leqslant \frac{\pi}{2} \\ \frac{b(1-\sin x)}{(\boldsymbol{\pi}-2 x)^2} & ; x>\frac{\pi}{2}\end{array} \cdots(i)\right.$.

We observe the LHL from equation $(i)$ :

$$ \lim\limits_{x \rightarrow\left(\frac{\pi}{2}\right)^{-}} f(x)=f\left(\frac{\pi}{2}\right)=\frac{1}{3} \ldots \ldots(i i) $$

We must have the RHL from equation (i) to be $\frac{1}{3}$ for the function $\boldsymbol{f}(\boldsymbol{x})$ to be continuous at $\boldsymbol{x}=\frac{\boldsymbol{\pi}}{2}$ :

$$ \lim\limits_{\boldsymbol{x} \rightarrow\left(\frac{\boldsymbol{\pi}}{2}\right)^{+}} \boldsymbol{f ( x )}=\frac{1}{3} \Rightarrow \lim\limits _{\boldsymbol{x} \rightarrow\left(\frac{\boldsymbol{\pi}}{2}\right)^{+}} \frac{\boldsymbol{b}(1-\sin \boldsymbol{x})}{(\boldsymbol{\pi}-2 x)^2}=\frac{1}{3} \ldots \ldots(\boldsymbol{i i i}) $$

$$\Rightarrow $$ $\lim\limits_{x \rightarrow\left(\frac{\boldsymbol{\pi}}{2}\right)^{+}} \frac{\boldsymbol{b}(1-\sin \boldsymbol{x})}{(\boldsymbol{\pi}-2 \boldsymbol{x})^2}=\frac{0}{0}$ format $\leftarrow$ Apply L'hôpital's rule

$$\Rightarrow $$ $\lim\limits_{x \rightarrow\left(\frac{\boldsymbol{\pi}}{2}\right)^{+}} \frac{b \cos \boldsymbol{x}}{4(\boldsymbol{\pi}-2 \boldsymbol{x})}=\frac{0}{0}$ format ค Apply L'hôpital's rule once more

$$\Rightarrow $$ $\lim\limits_{x \rightarrow\left(\frac{\pi}{2}\right)^{+}} \frac{b \sin x}{8}=\frac{b}{8} \ldots \ldots(i v)$

We can mathematically demonstrate conditional continuity of $f(x)$ at $x=\frac{\pi}{2}$ from equation (iii) and (iv) :

$$ \frac{b}{8}=\frac{1}{3} \Rightarrow b=\frac{8}{3} \ldots \ldots(v) $$

Now, I = $\int\limits_0^{3 \mathrm{~b}-6}\left|x^2+2 x-3\right| \mathrm{d} x$

$=\int\limits_0^{(3)\left(\frac{8}{3}\right)-6}\left|\boldsymbol{x}^2+2 \boldsymbol{x}-3\right| \boldsymbol{d} \boldsymbol{x}$

$=\int\limits_0^2\left|x^2+2 x-3\right| d x$

$=\int\limits_0^2|(x+3)(x-1)| d x$

$\left\{\begin{array}{l}(x+3)(x-1) \geqslant 0 ; x \in(-\infty,-3] \\ (x+3)(x-1) \leqslant 0 ; x \in[-3,1] \\ (x+3)(x-1) \geqslant 0 ; x \in[1, \infty)\end{array}\right.$

$=\int\limits_0^1(x+3)(1-x) d x$ $+\int\limits_1^2(x+3)(x-1) d x$

$=\int\limits_0^1\left(3-2 x-x^2\right) d x$ $+\int\limits_1^2\left(x^2+2 x-3\right) d x$

$\begin{aligned} & =\left[3 x-x^2-\frac{x^3}{3}\right]_0^1 +\left[\frac{x^3}{3}+x^2-3 x\right]_1^2\end{aligned}$

$\begin{aligned} & =\left(3-1-\frac{1}{3}\right)  +\left(\frac{8}{3}+4-6\right)-\left(\frac{1}{3}+1-3\right)\end{aligned}$

= 4

</details>

---

### Q10. (JEE MAIN 2026 · medium)

Let $\mathrm{A}=\left[\begin{array}{ccc}1 & 3 & -1 \\ 2 & 1 & \alpha \\ 0 & 1 & -1\end{array}\right]$ be a singular matrix. Let $f(x)=\int_0^x\left(\mathrm{t}^2+2 \mathrm{t}+3\right) \mathrm{dt}, x \in[1, \alpha]$. If M and m are respectively the maximum and the minimum values of $f$ in $[1, \alpha]$, then $3(\mathrm{M}-\mathrm{m})$ is equal to :

A. 64
B. 68
C. 72
D. 76

**Answer:** B

<details><summary>Solution</summary>

Since $A$ is a singular matrix, its determinant must be zero.

We have

$$ A=\begin{bmatrix} 1 & 3 & -1\\ 2 & 1 & \alpha\\ 0 & 1 & -1 \end{bmatrix} $$

So,

$$ |A|=0 $$

Now let us calculate the determinant by expanding along the first row:

$$ |A|=1\begin{vmatrix}1 & \alpha\\ 1 & -1\end{vmatrix} -3\begin{vmatrix}2 & \alpha\\ 0 & -1\end{vmatrix} +(-1)\begin{vmatrix}2 & 1\\ 0 & 1\end{vmatrix} $$

$$ =1[(1)(-1)-(\alpha)(1)]-3[(2)(-1)-(\alpha)(0)]-1[(2)(1)-(1)(0)] $$

$$ =(-1-\alpha)-3(-2)-2 $$

$$ =-1-\alpha+6-2 $$

$$ =3-\alpha $$

Since $|A|=0$,

$$ 3-\alpha=0 \Rightarrow \alpha=3 $$

Now,

$$ f(x)=\int_0^x (t^2+2t+3)\,dt $$

Integrating,

$$ f(x)=\left[\frac{t^3}{3}+t^2+3t\right]_0^x =\frac{x^3}{3}+x^2+3x $$

We need maximum and minimum values of $f(x)$ in $[1,\alpha]=[1,3]$.

Now check whether $f(x)$ is increasing or decreasing.

$$ f'(x)=x^2+2x+3 $$

$$ f'(x)=x^2+2x+3=(x+1)^2+2>0 \quad \text{for all } x $$

So $f(x)$ is strictly increasing on $[1,3]$.

Hence,

- minimum value at $x=1$

- maximum value at $x=3$

Now,

$$ m=f(1)=\frac{1}{3}+1+3=\frac{13}{3} $$

and

$$ M=f(3)=\frac{27}{3}+9+9=9+9+9=27 $$

Therefore,

$$ M-m=27-\frac{13}{3} =\frac{81-13}{3} =\frac{68}{3} $$

So,

$$ 3(M-m)=3\cdot \frac{68}{3}=68 $$

Hence the correct answer is:

$$ \boxed{68} $$

So, the correct option is $\boxed{\text{Option B}}$.

</details>

---

### Q11. (JEE MAIN 2026 · medium)

The value of the integral $\int\limits_{-1}^1\left(\frac{x^3+|x|+1}{x^2+2|x|+1}\right) \mathrm{d} x$ is equal to:

A. $3 \log _{\mathrm{e}} 2$
B. $2 \log _{\mathrm{e}} 2$
C. $5 \log _{\mathrm{e}} 3$
D. $ 3 \log _{\mathrm{e}} 3$

**Answer:** B

<details><summary>Solution</summary>

$ I=\int_{-1}^{1}\left(\frac{x^3+|x|+1}{x^2+2|x|+1}\right)\,dx $

We will use the property of modulus carefully.

Since $|x|$ changes at $x=0$, split the integral into two parts:

$ I=\int_{-1}^{0}\left(\frac{x^3+|x|+1}{x^2+2|x|+1}\right)\,dx+\int_{0}^{1}\left(\frac{x^3+|x|+1}{x^2+2|x|+1}\right)\,dx $

For $-1 \le x Here, $|x|=-x$.

So,

$ x^3+|x|+1=x^3-x+1 $

and

$ x^2+2|x|+1=x^2-2x+1=(x-1)^2 $

Thus,

$ I_1=\int_{-1}^{0}\frac{x^3-x+1}{(x-1)^2}\,dx $

For $0 \le x \le 1$

Here, $|x|=x$.

So,

$ x^3+|x|+1=x^3+x+1 $

and

$ x^2+2|x|+1=x^2+2x+1=(x+1)^2 $

Thus,

$ I_2=\int_{0}^{1}\frac{x^3+x+1}{(x+1)^2}\,dx $

Hence,

$ I=I_1+I_2 $

Now simplify both integrands.

Simplifying $I_1$

We divide:

$ \frac{x^3-x+1}{(x-1)^2}=\frac{x^3-x+1}{x^2-2x+1} $

On division,

$ \frac{x^3-x+1}{x^2-2x+1}=x+2+\frac{2x-1}{(x-1)^2} $

Also,

$ \frac{2x-1}{(x-1)^2}=\frac{2(x-1)+1}{(x-1)^2}=\frac{2}{x-1}+\frac{1}{(x-1)^2} $

So,

$ I_1=\int_{-1}^{0}\left(x+2+\frac{2}{x-1}+\frac{1}{(x-1)^2}\right)\,dx $

Integrating term by term,

$ \int x\,dx=\frac{x^2}{2}, \qquad \int 2\,dx=2x $

$ \int \frac{2}{x-1}\,dx=2\ln|x-1| $

$ \int \frac{1}{(x-1)^2}\,dx=\int (x-1)^{-2}\,dx=-\frac{1}{x-1} $

Therefore,

$ I_1=\left[\frac{x^2}{2}+2x+2\ln|x-1|-\frac{1}{x-1}\right]_{-1}^{0} $

At $x=0$:

$ \frac{0}{2}+0+2\ln 1-\frac{1}{-1}=1 $

At $x=-1$:

$ \frac{1}{2}-2+2\ln 2-\frac{1}{-2} =\frac{1}{2}-2+2\ln 2+\frac{1}{2} =-1+2\ln 2 $

So,

$ I_1=1-(-1+2\ln 2)=2-2\ln 2 $

Simplifying $I_2$

Now,

$ \frac{x^3+x+1}{(x+1)^2}=\frac{x^3+x+1}{x^2+2x+1} $

On division,

$ \frac{x^3+x+1}{(x+1)^2}=x-2+\frac{4x+3}{(x+1)^2} $

Also,

$ \frac{4x+3}{(x+1)^2}=\frac{4(x+1)-1}{(x+1)^2}=\frac{4}{x+1}-\frac{1}{(x+1)^2} $

So,

$ I_2=\int_{0}^{1}\left(x-2+\frac{4}{x+1}-\frac{1}{(x+1)^2}\right)\,dx $

Integrating term by term,

$ I_2=\left[\frac{x^2}{2}-2x+4\ln|x+1|+\frac{1}{x+1}\right]_{0}^{1} $

At $x=1$:

$ \frac{1}{2}-2+4\ln 2+\frac{1}{2}=-1+4\ln 2 $

At $x=0$:

$ 0-0+4\ln 1+1=1 $

So,

$ I_2=(-1+4\ln 2)-1=-2+4\ln 2 $

Adding $I_1$ and $I_2$

$ I=(2-2\ln 2)+(-2+4\ln 2)=2\ln 2 $

Therefore,

$ \boxed{\int_{-1}^{1}\left(\frac{x^3+|x|+1}{x^2+2|x|+1}\right)\,dx=2\log_e 2} $

So, the correct option is:

$ \boxed{\text{Option B}} $

</details>

---

### Q12. (JEE MAIN 2026 · medium)

The value of the integral $\int\limits_{-\frac{\pi}{4}}^{\frac{\pi}{4}}\left(\frac{32 \cos ^4 x}{1+e^{\sin x}}\right) d x$ is :

A. $4 \pi+2$
B. $3 \pi+8$
C. $3 \pi+4$
D. $4 \pi+3$

**Answer:** B

<details><summary>Solution</summary>

Let

$$ I=\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}} \frac{32\cos^4 x}{1+e^{\sin x}}\,dx $$

We will use the standard property:

If

$$ I=\int_{-a}^{a} f(x)\,dx, $$

then

$$ I=\int_{-a}^{a} f(-x)\,dx $$

and hence

$$ 2I=\int_{-a}^{a} \bigl(f(x)+f(-x)\bigr)\,dx $$

Now here,

$$ f(x)=\frac{32\cos^4 x}{1+e^{\sin x}} $$

So,

$$ f(-x)=\frac{32\cos^4(-x)}{1+e^{\sin(-x)}} $$

Using $\cos(-x)=\cos x$ and $\sin(-x)=-\sin x$,

$$ f(-x)=\frac{32\cos^4 x}{1+e^{-\sin x}} $$

Therefore,

$$ f(x)+f(-x) = 32\cos^4 x\left(\frac{1}{1+e^{\sin x}}+\frac{1}{1+e^{-\sin x}}\right) $$

Now simplify the bracket:

$$ \frac{1}{1+e^{\sin x}}+\frac{1}{1+e^{-\sin x}} $$

Let $t=e^{\sin x}$. Then $e^{-\sin x}=\frac{1}{t}$. So,

$$ \frac{1}{1+t}+\frac{1}{1+\frac{1}{t}} = \frac{1}{1+t}+\frac{t}{1+t} = 1 $$

Hence,

$$ f(x)+f(-x)=32\cos^4 x $$

So,

$$ 2I=\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}} 32\cos^4 x\,dx $$

Thus,

$$ I=16\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}} \cos^4 x\,dx $$

Since $\cos^4 x$ is an even function,

$$ I=32\int_{0}^{\frac{\pi}{4}} \cos^4 x\,dx $$

Now use the identity

$$ \cos^4 x=\left(\cos^2 x\right)^2 =\left(\frac{1+\cos 2x}{2}\right)^2 $$

which gives

$$ \cos^4 x=\frac{3+4\cos 2x+\cos 4x}{8} $$

Therefore,

$$ I=32\int_0^{\frac{\pi}{4}} \frac{3+4\cos 2x+\cos 4x}{8}\,dx $$

$$ I=4\int_0^{\frac{\pi}{4}} (3+4\cos 2x+\cos 4x)\,dx $$

Now integrate termwise:

$$ \int 3\,dx=3x,\qquad \int 4\cos 2x\,dx=2\sin 2x,\qquad \int \cos 4x\,dx=\frac{\sin 4x}{4} $$

So,

$$ I=4\left[3x+2\sin 2x+\frac{\sin 4x}{4}\right]_0^{\frac{\pi}{4}} $$

At $x=\frac{\pi}{4}$,

$$ 3x=\frac{3\pi}{4},\qquad \sin 2x=\sin \frac{\pi}{2}=1,\qquad \sin 4x=\sin \pi=0 $$

At $x=0$,

$$ 3x=0,\qquad \sin 0=0 $$

Hence,

$$ I=4\left(\frac{3\pi}{4}+2\right) $$

$$ I=3\pi+8 $$

So the correct answer is:

$$ \boxed{3\pi+8} $$

Hence, Option B is correct.

</details>

---

### Q13. (JEE MAIN 2026 · medium)

Let $\left(2^{1-\mathrm{a}}+2^{1+\mathrm{a}}\right), f(\mathrm{a}),\left(3^{\mathrm{a}}+3^{-\mathrm{a}}\right)$ be in A.P. and $\alpha$ be the minimum value of $f(\mathrm{a})$. Then the value of the integral $\int\limits_{\log _e(\alpha-1)}^{\log _e(\alpha)} \frac{d x}{\left(e^{2 x}-e^{-2 x}\right)}$ is :

A. $$ \frac{1}{2} \log _e\left(\frac{4}{3}\right) $$
B. $$ \frac{1}{4} \log _e\left(\frac{4}{3}\right) $$
C. $$ \frac{1}{2} \log _e\left(\frac{8}{5}\right) $$
D. $$ \frac{1}{4} \log _e\left(\frac{8}{5}\right) $$

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} & f(a)=\frac{1}{2}\left(2\left(2^a+2^{-a}\right)+\left(3^a+3^{-a}\right)\right) \\ & a=\frac{1}{2}(2 \times 2+2)=3 \\ & I=\int_{\ln (3-1)}^{\ln 3} \frac{e^{2 x}}{e^{4 x}-1} d x \\ & \text { put } e^{2 x}=t \\ & I=\frac{1}{2} \int_4^9 \frac{d t}{t^2-1} \\ & I=\frac{1}{4}\left(\ln \left(\frac{t-1}{t+1}\right)\right)_4^9 \\ & I=\frac{1}{4} \ln \left(\frac{4}{3}\right)\end{aligned}$

</details>

---

### Q14. (JEE MAIN 2026 · medium)

The value of the integral $\int\limits_0^{\infty} \frac{\log _e(x)}{x^2+4} d x$ is:

A. $\frac{\pi \log _e(2)}{2}$
B. $\frac{\pi \log _e(2)}{4}$
C. $$ 1+\pi \log _e(2) $$
D. $$ 2+\pi \log _e(2) $$

**Answer:** B

<details><summary>Solution</summary>

Let

$$ I=\int_0^{\infty}\frac{\ln x}{x^2+4}\,dx $$

We will use a standard substitution, as done in NCERT-type definite integral problems.

Take

$$ x=2t $$

Then

$$ dx=2\,dt $$

and when $x=0,\ t=0$, and when $x\to\infty,\ t\to\infty$.

So,

$$ I=\int_0^{\infty}\frac{\ln(2t)}{(2t)^2+4}\cdot 2\,dt $$

Simplify the denominator:

$$ (2t)^2+4=4t^2+4=4(1+t^2) $$

Hence,

$$ I=\int_0^{\infty}\frac{\ln(2t)}{4(1+t^2)}\cdot 2\,dt =\frac12\int_0^{\infty}\frac{\ln(2t)}{1+t^2}\,dt $$

Now use

$$ \ln(2t)=\ln 2+\ln t $$

So,

$$ I=\frac12\int_0^{\infty}\frac{\ln 2}{1+t^2}\,dt+\frac12\int_0^{\infty}\frac{\ln t}{1+t^2}\,dt $$

That is,

$$ I=\frac{\ln 2}{2}\int_0^{\infty}\frac{dt}{1+t^2}+\frac12\int_0^{\infty}\frac{\ln t}{1+t^2}\,dt $$

Now,

$$ \int_0^{\infty}\frac{dt}{1+t^2}=\left[\tan^{-1} t\right]_0^{\infty}=\frac{\pi}{2} $$

Also, let

$$ J=\int_0^{\infty}\frac{\ln t}{1+t^2}\,dt $$

Using the substitution $t=\frac1u$, we get

$$ dt=-\frac{1}{u^2}\,du $$

Then

$$ J=\int_{\infty}^{0}\frac{\ln(1/u)}{1+1/u^2}\left(-\frac{1}{u^2}\right)du $$

This simplifies to

$$ J=\int_0^{\infty}\frac{-\ln u}{1+u^2}\,du =-J $$

Therefore,

$$ J=0 $$

So,

$$ I=\frac{\ln 2}{2}\cdot \frac{\pi}{2} =\frac{\pi\ln 2}{4} $$

Hence, the value of the integral is

$$ \boxed{\frac{\pi\ln 2}{4}} $$

So, the correct option is:

$$ \boxed{\text{Option B}} $$

</details>

---

### Q15. (JEE MAIN 2026 · medium)

The value of the integral $\int\limits_{\frac{\pi}{6}}^{\frac{\pi}{3}}\left(\frac{4-\operatorname{cosec}^2 x}{\cos ^4 x}\right) d x$ is :

A. $\frac{11}{\sqrt{3}}$
B. $\frac{16}{\sqrt{3}}$
C. $\frac{32}{3 \sqrt{3}}$
D. $\frac{64}{3 \sqrt{3}}$

**Answer:** C

<details><summary>Solution</summary>

$\begin{aligned} & \text { Put } x=2 t \Rightarrow d x=2 d t \\ & I=\int_0^{\infty} \frac{\ell n 2 t}{4 t^2+4}(2 d t)=\frac{1}{2} \int_0^{\infty} \frac{\ell n 2+\ell n t}{t^2+1} d t \\ & =\frac{1}{2} \int_0^{\infty} \frac{\ell n 2}{t^2+1} d t+\frac{1}{2} \int_0^{\infty} \frac{\ell n t}{t^2+1} d t\end{aligned}$

= $\left[\frac{\ln 2}{2} \tan ^{-1} \mathrm{t}\right]_0^{\infty}+\mathrm{I}_1$

$=\frac{\ell \mathrm{n} 2}{2} \cdot \frac{\pi}{2}+\mathrm{I}_1$

$\mathrm{I}_2=\frac{1}{2} \int_0^{\infty} \frac{\ell \mathrm{nt}}{\mathrm{t}^2+1} \mathrm{dt}$

$t=\frac{1}{u} \Rightarrow d t=-\frac{d u}{u^2}$

$\begin{aligned} & =\frac{1}{2} \int_{\infty}^0 \frac{\ell \mathrm{n}(1 / \mathrm{u})}{\frac{1}{\mathrm{u}^2}+1}\left(-\frac{\mathrm{du}}{\mathrm{u}^2}\right) \\ & \operatorname{Add} \Rightarrow \mathrm{I}_1=0 \\ & \mathrm{I}=\frac{\pi \ell \mathrm{n} 2}{4}\end{aligned}$

</details>

---

### Q16. (JEE MAIN 2026 · medium)

If $\alpha=1$ and $\beta=1+i \sqrt{2}$, where $i=\sqrt{-1}$ are two roots of the equation

$x^3+a x^2+b x+c=0, a, b, \in \mathbb{R}$, then $\int_{-1}^1\left(x^3+a x^2+b x+c\right) d x$ is equal to:

A. -2
B. -4
C. -8
D. -10

**Answer:** C

<details><summary>Solution</summary>

Since the coefficients $a,b,c$ are real, complex roots occur in conjugate pairs.

Given two roots are:

$$ \alpha=1,\qquad \beta=1+i\sqrt{2} $$

So the third root must be:

$$ 1-i\sqrt{2} $$

Hence the cubic polynomial is:

$$ x^3+ax^2+bx+c=(x-1)\bigl(x-(1+i\sqrt{2})\bigr)\bigl(x-(1-i\sqrt{2})\bigr) $$

Now first multiply the conjugate factors:

$$ \bigl(x-(1+i\sqrt{2})\bigr)\bigl(x-(1-i\sqrt{2})\bigr) $$

This is of the form:

$$ (A-iB)(A+iB)=A^2+B^2 $$

with

$$ A=x-1,\qquad B=\sqrt{2} $$

So,

$$ \bigl(x-(1+i\sqrt{2})\bigr)\bigl(x-(1-i\sqrt{2})\bigr) =(x-1)^2+2 $$

Therefore,

$$ x^3+ax^2+bx+c=(x-1)\bigl((x-1)^2+2\bigr) $$

Let $y=x-1$. Then:

$$ (x-1)\bigl((x-1)^2+2\bigr)=(x-1)^3+2(x-1) $$

Now expand:

$$ (x-1)^3=x^3-3x^2+3x-1 $$

So,

$$ x^3+ax^2+bx+c=x^3-3x^2+3x-1+2x-2 $$

$$ =x^3-3x^2+5x-3 $$

Now evaluate:

$$ \int_{-1}^{1}(x^3+ax^2+bx+c)\,dx = \int_{-1}^{1}(x^3-3x^2+5x-3)\,dx $$

Using symmetry:

- $x^3$ is an odd function, so

$$ \int_{-1}^{1}x^3\,dx=0 $$

- $5x$ is also odd, so

$$ \int_{-1}^{1}5x\,dx=0 $$

Thus,

$$ \int_{-1}^{1}(x^3-3x^2+5x-3)\,dx = \int_{-1}^{1}(-3x^2-3)\,dx $$

Now,

$$ \int_{-1}^{1}x^2\,dx=\left[\frac{x^3}{3}\right]_{-1}^{1}=\frac13-\left(-\frac13\right)=\frac23 $$

Therefore,

$$ \int_{-1}^{1}(-3x^2)\,dx=-3\cdot \frac23=-2 $$

Also,

$$ \int_{-1}^{1}(-3)\,dx=-3(2)=-6 $$

So total value:

$$ -2-6=-8 $$

Hence,

$$ \int_{-1}^{1}\left(x^3+ax^2+bx+c\right)\,dx=-8 $$

The correct option is:

$$ \boxed{-8} $$

So, Option C is correct.

</details>

---

### Q17. (JEE MAIN 2026 · medium)

The integral $\int\limits_0^1 \cot ^{-1}\left(1+x+x^2\right) d x$ is equal to :

A. $$ 2 \tan ^{-1} 2+\frac{1}{2} \log _e\left(\frac{5}{4}\right)+\frac{\pi}{2} $$
B. $$ 2 \tan ^{-1} 2+\frac{1}{2} \log _e\left(\frac{5}{4}\right)-\frac{\pi}{2} $$
C. $$ 2 \tan ^{-1} 2-\frac{1}{2} \log _e\left(\frac{5}{4}\right)+\frac{\pi}{2} $$
D. $$ 2 \tan ^{-1} 2-\frac{1}{2} \log _e\left(\frac{5}{4}\right)-\frac{\pi}{2} $$

**Answer:** D

<details><summary>Solution</summary>

Let

$$ I=\int_0^1 \cot^{-1}(1+x+x^2)\,dx $$

We will use the standard identity

$$ \cot^{-1} t=\tan^{-1}\left(\frac{1}{t}\right)\quad \text{for } t>0 $$

Since $1+x+x^2>0$ on $[0,1]$, we can write

$$ I=\int_0^1 \tan^{-1}\left(\frac{1}{1+x+x^2}\right)\,dx $$

Now use the formula

$$ \tan^{-1} a-\tan^{-1} b=\tan^{-1}\left(\frac{a-b}{1+ab}\right) $$

We try to express

$$ \frac{1}{1+x+x^2} $$

in a suitable form. Observe that

$$ \tan^{-1}(x+1)-\tan^{-1}x = \tan^{-1}\left(\frac{(x+1)-x}{1+x(x+1)}\right) = \tan^{-1}\left(\frac{1}{1+x+x^2}\right) $$

Hence,

$$ \cot^{-1}(1+x+x^2)=\tan^{-1}(x+1)-\tan^{-1}x $$

So,

$$ I=\int_0^1 \left[\tan^{-1}(x+1)-\tan^{-1}x\right]dx $$

Therefore,

$$ I=\int_0^1 \tan^{-1}(x+1)\,dx-\int_0^1 \tan^{-1}x\,dx $$

In the first integral, put $u=x+1$. Then when $x=0$, $u=1$, and when $x=1$, $u=2$. So

$$ \int_0^1 \tan^{-1}(x+1)\,dx=\int_1^2 \tan^{-1}u\,du $$

Thus,

$$ I=\int_1^2 \tan^{-1}u\,du-\int_0^1 \tan^{-1}x\,dx = \int_1^2 \tan^{-1}x\,dx-\int_0^1 \tan^{-1}x\,dx $$

Now use

$$ \int \tan^{-1}x\,dx=x\tan^{-1}x-\frac{1}{2}\log(1+x^2) $$

So,

$$ \int_1^2 \tan^{-1}x\,dx = \left[x\tan^{-1}x-\frac{1}{2}\log(1+x^2)\right]_1^2 $$

and

$$ \int_0^1 \tan^{-1}x\,dx = \left[x\tan^{-1}x-\frac{1}{2}\log(1+x^2)\right]_0^1 $$

Hence,

$$ I= \left[x\tan^{-1}x-\frac{1}{2}\log(1+x^2)\right]_1^2 - \left[x\tan^{-1}x-\frac{1}{2}\log(1+x^2)\right]_0^1 $$

This becomes

$$ I= \left(2\tan^{-1}2-\frac{1}{2}\log 5\right) - \left(\tan^{-1}1-\frac{1}{2}\log 2\right) -\left(\tan^{-1}1-\frac{1}{2}\log 2\right) $$

since at $x=0$, the value is $0$.

Now $\tan^{-1}1=\dfrac{\pi}{4}$, so

$$ I=2\tan^{-1}2-\frac{1}{2}\log 5-2\left(\frac{\pi}{4}-\frac{1}{2}\log 2\right) $$

$$ I=2\tan^{-1}2-\frac{1}{2}\log 5-\frac{\pi}{2}+\log 2 $$

Now combine the logarithms:

$$ \log 2-\frac{1}{2}\log 5 = \frac{1}{2}\log 4-\frac{1}{2}\log 5 = \frac{1}{2}\log\left(\frac{4}{5}\right) = -\frac{1}{2}\log\left(\frac{5}{4}\right) $$

Therefore,

$$ I=2\tan^{-1}2-\frac{1}{2}\log\left(\frac{5}{4}\right)-\frac{\pi}{2} $$

So the correct answer is

$$ \boxed{2\tan^{-1}2-\frac{1}{2}\log_e\left(\frac{5}{4}\right)-\frac{\pi}{2}} $$

Hence, the correct option is:

$$ \boxed{\text{Option D}} $$

</details>

---

### Q18. (JEE MAIN 2026 · medium)

Let $f$ be a real polynomial of degree $n$ such that $f(x)=f^{\prime}(x) f^{\prime \prime}(x)$, for all $x \in \mathbb{R}$. If $f(0)=0$, then $36\left(f^{\prime}(2)+f^{\prime \prime}(2)+\int_0^2 f(x) d x\right)$ is equal to:

A. 42
B. 46
C. 56
D. 66

**Answer:** C

<details><summary>Solution</summary>

Let the degree of the real polynomial $f$ be $n$.

Since $f(x)=f^{\prime}(x)f^{\prime\prime}(x)$ for all $x$, we compare degrees:

$$ \begin{aligned} & \deg(f)=\deg(f^{\prime})+\deg(f^{\prime\prime}) \\ & n=(n-1)+(n-2)=2n-3 \\ & \Rightarrow n=3 \end{aligned} $$

So $f$ must be a cubic polynomial. Write

$$ \begin{aligned} & f(x)=a x^3+b x^2+c x+d \end{aligned} $$

Given $f(0)=0$, we get $d=0$. Hence

$$ \begin{aligned} & f(x)=a x^3+b x^2+c x \end{aligned} $$

Now find derivatives:

$$ \begin{aligned} & f^{\prime}(x)=3 a x^2+2 b x+c \\ & f^{\prime \prime}(x)=6 a x+2 b \end{aligned} $$

Use the given condition $f(x)=f^{\prime}(x)f^{\prime\prime}(x)$:

$$ \begin{aligned}  & \left(a x^3+b x^2+c x\right)=\left(3 a x^2+2 b x+c\right)(6 a x+2 b)  \end{aligned} $$

Now compare coefficients of like powers of $x$.

For $x^3$:

$$ \begin{aligned} & a=18 a^2 \\ & \Rightarrow a=\frac{1}{18}\ \ (\text{since }a\neq 0\text{ for a cubic}) \end{aligned} $$

For $x^2$:

$$ \begin{aligned} & b=6 a b+12 a b \\ & b=18ab \end{aligned} $$

With $a=\frac{1}{18}$, this becomes $b=b$, so it gives no new condition on $b$.

For $x$:

$$ \begin{aligned}  & c=4 b^2+6 a c \\  & c=4b^2+\frac{c}{3} \quad (\because 6a=\frac{1}{3})\\ & \Rightarrow \frac{2c}{3}=4b^2 \Rightarrow c=6b^2  \end{aligned} $$

For the constant term:

$$ \begin{aligned} & 0=2bc \Rightarrow bc=0 \end{aligned} $$

But $c=6b^2$, so $bc=b(6b^2)=6b^3=0 \Rightarrow b=0$, and then $c=0$.

So the polynomial is

$$ \begin{aligned} & f(x)=\frac{1}{18}x^3 \end{aligned} $$

Now compute the required value:

$$ \begin{aligned}  & f^{\prime}(x)=\frac{1}{6}x^2 \Rightarrow f^{\prime}(2)=\frac{1}{6}\cdot 4=\frac{2}{3} \\ & f^{\prime\prime}(x)=\frac{1}{3}x \Rightarrow f^{\prime\prime}(2)=\frac{1}{3}\cdot 2=\frac{2}{3} \\ & \int_0^2 f(x)\,dx=\int_0^2 \frac{1}{18}x^3\,dx=\frac{1}{18}\left[\frac{x^4}{4}\right]_0^2=\frac{1}{18}\cdot \frac{16}{4}=\frac{2}{9} \end{aligned} $$

Add them:

$$ \begin{aligned}  & f^{\prime}(2)+f^{\prime\prime}(2)+\int_0^2 f(x)\,dx \\ &= \frac{2}{3}+\frac{2}{3}+\frac{2}{9}=\frac{14}{9} \end{aligned} $$

Finally,

$$ \begin{aligned}  & 36\left(f^{\prime}(2)+f^{\prime\prime}(2)+\int_0^2 f(x)\,dx\right)=36\cdot \frac{14}{9}=56  \end{aligned} $$

</details>

---

### Q19. (JEE MAIN 2026 · hard)

Let $\int\limits_{-2}^2(|\sin x|+[x \sin x]) d x=2(3-\cos 2)+\beta$, where [ ⋅ ] is the greatest integer function. Then $\beta \sin \left(\frac{\beta}{2}\right)$ equals:

A. 1
B. 2
C. 4
D. 8

**Answer:** B

<details><summary>Solution</summary>

Let the given integral be denoted by $I$. We can split $I$ into two separate integrals:

$$I = \int\limits_{-2}^2 (|\sin x| + [x \sin x]) dx = \int\limits_{-2}^2 |\sin x| dx + \int\limits_{-2}^2 [x \sin x] dx$$

Let $I_1 = \int\limits_{-2}^2 |\sin x| dx$ and $I_2 = \int\limits_{-2}^2 [x \sin x] dx$.

**Step 1: Evaluate $I_1$**

Based on the property of definite integrals, if $f(x)$ is an even function (i.e., $f(-x) = f(x)$), then $\int_{-a}^a f(x) dx = 2 \int_0^a f(x) dx$. 

Since $|\sin(-x)| = |-\sin x| = |\sin x|$, the function is even. Thus,

$$I_1 = 2 \int\limits_0^2 |\sin x| dx$$

In the interval $[0, 2]$, $2$ radians is less than $\pi \ (\approx 3.14)$, so $\sin x > 0$. Hence, $|\sin x| = \sin x$.

$$I_1 = 2 \int\limits_0^2 \sin x dx$$

$$I_1 = 2 [-\cos x]_0^2 = 2 (-\cos 2 - (-\cos 0))$$

$$I_1 = 2 (1 - \cos 2) = 2 - 2 \cos 2$$

**Step 2: Evaluate $I_2$**

Let $f(x) = x \sin x$. We check if it is even or odd: 

$f(-x) = (-x) \sin(-x) = (-x) (-\sin x) = x \sin x = f(x)$. 

Since $f(x)$ is an even function, $[x \sin x]$ is also an even function.

$$I_2 = 2 \int\limits_0^2 [x \sin x] dx$$

Now, let us analyze the behavior of $f(x) = x \sin x$ in the interval $x \in [0, 2]$:

- When $x = 0$, $f(0) = 0$.

- When $x = 2$, $f(2) = 2 \sin 2$. 

Notice that $\pi/2 So, $1.732 Let's verify if $f(x)$ is strictly increasing in $[0, 2]$. We differentiate $f(x)$ with respect to $x$:

$$f'(x) = \sin x + x \cos x$$

For $x \in (0, \pi/2]$, both $\sin x > 0$ and $\cos x \ge 0$, so $f'(x) > 0$.

For $x \in (\pi/2, 2]$, $\cos x $$f'(x) = \cos x (\tan x + x)$$

Since $\tan x$ is negative in the second quadrant and $2$ radians is smaller than $\tan^{-1}(-2)$, the expression $(\tan x + x)$ evaluates to a negative value. Therefore, $\cos x$ (negative) $\times$ $(\tan x + x)$ (negative) will yield $f'(x) > 0$.

Since $f(x)$ strictly increases from $0$ to a value between $1$ and $2$, there is exactly one real number $\alpha \in (0, 2)$ at which $f(\alpha) = 1$. So,

$$\alpha \sin \alpha = 1$$

For $x \in [0, \alpha)$, the function values are $0 \le x \sin x For $x \in [\alpha, 2]$, the function values are $1 \le x \sin x Now, split the integral $I_2$ at $x = \alpha$:

$$I_2 = 2 \left( \int\limits_0^\alpha 0 dx + \int\limits_\alpha^2 1 dx \right)$$

$$I_2 = 2 [x]_\alpha^2 = 2(2 - \alpha) = 4 - 2\alpha$$

**Step 3: Finding the value of $\beta \sin \left(\frac{\beta}{2}\right)$**

Combining $I_1$ and $I_2$, we get the total integral:

$$I = I_1 + I_2 = (2 - 2 \cos 2) + (4 - 2\alpha) = 6 - 2 \cos 2 - 2\alpha$$

$$I = 2(3 - \cos 2) - 2\alpha$$

According to the question, the total integral evaluates to:

$$I = 2(3 - \cos 2) + \beta$$

Comparing our result with the given equation, we find:

$$\beta = -2\alpha$$

Finally, substituting $\beta = -2\alpha$ into the expression $\beta \sin \left(\frac{\beta}{2}\right)$:

$$\beta \sin \left(\frac{\beta}{2}\right) = -2\alpha \cdot \sin\left(\frac{-2\alpha}{2}\right)$$

$$\beta \sin \left(\frac{\beta}{2}\right) = -2\alpha \cdot \sin(-\alpha) = -2\alpha (-\sin \alpha)$$

$$\beta \sin \left(\frac{\beta}{2}\right) = 2 (\alpha \sin \alpha)$$

From our earlier deduction in Step 2, we established that $\alpha \sin \alpha = 1$. Therefore:

$$\beta \sin \left(\frac{\beta}{2}\right) = 2 (1) = 2$$

Option B is the correct answer.

</details>

---

### Q20. (JEE MAIN 2026 · medium)

The value of $\int\limits_{0}^{20\pi} (\sin^4 x + \cos^4 x) dx$ is equal to:

A. $\frac{15\pi}{2}$
B. $25\pi$
C. $15\pi$
D. $\frac{25\pi}{2}$

**Answer:** C

<details><summary>Solution</summary>

$$I=\int\limits_{0}^{20\pi} \left(1-2\sin^2 x\cos^2 x\right)\cdot dx$$

$$=20\pi-\frac{1}{2}\int\limits_{0}^{20\pi} \sin^2 2x\,dx$$

$$= 20\pi-\frac{1}{2}(40)\int\limits_{0}^{\pi/2} \sin^2 2x$$

$$= 20\pi-\frac{20}{2}\left(x-\frac{\sin 2x}{2}\right)_{0}^{\pi/2}$$

$$= 20\pi-10\left(\frac{\pi}{2}\right)=15\pi$$

</details>

---

### Q21. (JEE MAIN 2026 · medium)

Let [.] denote the greatest integer function. Then the value of $\int\limits_{0}^{3} \left( \frac{e^{x} + e^{-x}}{[x]!} \right) dx$ is :

A. $e^2 + e^3 - \frac{1}{e^2} - \frac{1}{e^3}$
B. $\frac{1}{2} \left( e^2 + e^3 - \frac{1}{e^2} - \frac{1}{e^3} \right)$
C. $e^2 + e^3 - \frac{1}{2e^2} - \frac{1}{2e^3}$
D. $\frac{1}{2}(e^2 + e^3) - \frac{1}{e^2} - \frac{1}{e^3}$

**Answer:** B

<details><summary>Solution</summary>

$$\int\limits_{0}^{1} \frac{e^x + e^{-x}}{1}\,dx + \int\limits_{1}^{2} \frac{e^x + e^{-x}}{1}\,dx + \int\limits_{2}^{3} \frac{e^x + e^{-x}}{2}\,dx$$

= $$\int\limits_{0}^{2} e^x\,dx + \int\limits_{0}^{2} e^{-x}\,dx + \frac{1}{2}\int\limits_{2}^{3} (e^x + e^{-x})\,dx$$

= $$\left(e^2 - 1\right) + \frac{e^{-2} - 1}{-1} + \frac{1}{2}\left((e^3 - e^2) - (e^{-3} - e^{-2})\right)$$

= $$\frac{e^3 + e^2}{2} + 1 - 1 - \frac{e^{-2}}{2} - \frac{e^{-3}}{2}$$

= $$\frac{e^3 + e^2 - e^{-2} - e^{-3}}{2}$$

</details>

---

### Q22. (JEE MAIN 2026 · medium)

Let [.] denote the greatest integer function. Then

$$ \int\limits_{-\frac{\pi}{2}}^{\frac{\pi}{2}} \left( \frac{12(3+[x])}{3+\left[\sin x\right]+\left[\cos x\right]} \right) dx $$
is equal to :

A. $12\pi+5$
B. $11\pi+2$
C. $15\pi+4$
D. $13\pi+1$

**Answer:** B

<details><summary>Solution</summary>

$$ I=\int\limits_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\left(\frac{12(3+[x])}{3+[\sin x]+[\cos x]}\right) d x $$

Breakdown the Interval Since $\frac{\pi}{2} \approx 1.57$ and $-\frac{\pi}{2} \approx-1.57$, we break the integral at the integer points $x=-1,0,1$.

  
    Interval
    [x]
    [sin x]
    [cos x]
    Integrand f(x)
  

  
    $\left[-\frac{\pi}{2},-1\right)$
    &minus;2
    &minus;1
    0
    
      $\frac{12(3-2)}{3-1+0}=\frac{12}{2}=6$
    
  

  
    [&minus;1, 0)
    &minus;1
    &minus;1
    0
    
     $\frac{12(3-1)}{3-1+0}=\frac{24}{2}=12$
      
    
  

  
    [0, 1)
    0
    0
    0
    
    $\frac{12(3+0)}{3+0+0}=\frac{36}{3}=12$
      
    
  

  
    $\left[1, \frac{\pi}{2}\right]$
    1
    0
    0
    
     $\frac{12(3+1)}{3+0+0}=\frac{48}{3}=16$
      
    
  

Notes on values :

- 1. For $x \in(0,1), 0To find the total value, we integrate the constant values found above over their respective subintervals:

$$  I=\int\limits_{-\pi / 2}^{-1} 6 d x+\int\limits_{-1}^1 12 d x+\int\limits_1^{\pi / 2} 16 d x $$

$$\Rightarrow $$ $$ I=6[x]_{-\pi / 2}^{-1}+12[x]_{-1}^1+16[x]_1^{\pi / 2} $$

$$\Rightarrow $$ $$ I=6\left(-1-\left(-\frac{\pi}{2}\right)\right)+12(1-(-1))+16\left(\frac{\pi}{2}-1\right) $$

$$\Rightarrow $$ $$ I=-6+3 \pi+24+8 \pi-16 \\ I=11 \pi+2 $$

</details>

---

### Q23. (JEE MAIN 2026 · easy)

Let $f$ be a polynomial function such that $f\left(x^2+1\right)=x^4+5 x^2+2$, for all $x \in \mathbb{R}$.

Then $\int\limits_0^3 f(x) d x$ is equal to

A. $\frac{33}{2}$
B. $\frac{5}{3}$
C. $\frac{27}{2}$
D. $\frac{41}{3}$

**Answer:** A

<details><summary>Solution</summary>

We are given the functional equation:

$$ f\left(x^2+1\right)=x^4+5 x^2+2 $$

Let $t=x^2+1$. This implies that $x^2=t-1$. Now, substitute this into the right side of the equation:

$$ \begin{gathered} f(t)=(t-1)^2+5(t-1)+2 \\ f(t)=\left(t^2-2 t+1\right)+5 t-5+2 \\ f(t)=t^2+3 t-2 \end{gathered} $$

Replacing $t$ back with $x$, the polynomial function is:

$$ f(x)=x^2+3 x-2 $$

Now, we calculate the definite integral from 0 to 3 :

$$ \begin{gathered} \quad \int_0^3 f(x) d x=\int_0^3\left(x^2+3 x-2\right) d x \\ {\left[\frac{x^3}{3}+\frac{3 x^2}{2}-2 x\right]_0^3} \\ =\left(\frac{3^3}{3}+\frac{3\left(3^2\right)}{2}-2(3)\right)-(0) \\ =\left(\frac{27}{3}+\frac{27}{2}-6\right)=9+\frac{27}{2}-6=3+\frac{27}{2} \\ =\frac{6+27}{2}=\frac{33}{2}  \end{gathered} $$

</details>

---

### Q24. (JEE MAIN 2026 · medium)

The value of the integral $\int_{\frac{\pi}{24}}^{\frac{5 \pi}{24}} \frac{\mathrm{~d} x}{1+\sqrt[3]{\tan 2 x}}$ is :

A. $\frac{\pi}{3}$
B. $\frac{\pi}{18}$
C. $\frac{\pi}{6}$
D. $\frac{\pi}{12}$

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} I= & \int_{\frac{\pi}{24}}^{\frac{5 \pi}{24}} \frac{1}{1+(\tan 2 x)^{1 / 3}} d x \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(1)\\ \Rightarrow & I=\int_{\frac{\pi}{24}}^{\frac{5 \pi}{24}} \frac{1}{1+\tan \left(2\left(\frac{5 \pi}{24}+\frac{\pi}{24}-4\right)\right)^{1 / 3}} d x \\ & I=\int_{\frac{\pi}{24}}^{\frac{5 \pi}{24}} \frac{1}{1+\tan \left(\frac{\pi}{2}-2 x\right)^{1 / 3}} d x \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(2)\end{aligned}\\ &\text { From equation (1) and (2) } \end{aligned} $$

$$ \begin{aligned} & 2 I=\int_{\frac{\pi}{24}}^{\frac{5 \pi}{24}} \frac{(\tan (2 x))^{1 / 3}+1}{1+(\tan 2 x)^{1 / 3}} d x \\ & =\left.(x)\right|_{\frac{\pi}{24}} ^{\frac{5 \pi}{24}} \Rightarrow I=\frac{1}{2} \times \frac{4 \pi}{24}=\frac{\pi}{12} \end{aligned} $$

</details>

---

### Q25. (JEE MAIN 2026 · medium)

The value of $\int\limits_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\left(\frac{1}{[x]+4}\right) d x$, where $[\cdot]$ denotes the greatest integer function, is

A. $\frac{1}{60}(21 \pi-1)$
B. $\frac{1}{60}(\pi-7)$
C. $\frac{7}{60}(\pi-3)$
D. $\frac{7}{60}(3 \pi-1)$

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & \int_{-\frac{\pi}{2}}^{-1} \frac{1}{2} d x+\int_{-1}^0 \frac{1}{3} d x+\int_0^1 \frac{1}{4} d x+\int_1^{\frac{\pi}{2}} \frac{1}{5} d x \\ & =\frac{21 \pi-7}{60}=\frac{7}{60}(3 \pi-1) \end{aligned} $$

</details>

---

### Q26. (JEE MAIN 2026 · medium)

Let $f:[1, \infty) \rightarrow \mathbb{R}$ be a differentiable function. If $6 \int\limits_1^x f(t) d t=3 x f(x)+x^3-4$ for all $x \geq 1$, then the value of $f(2)-f(3)$ is :

A. 4
B. 3
C. -4
D. -3

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} &6 \int_1^x f(t) d t=3 x f(x)+x^2-4\\ &\text { By using leibnz rule }\\ &\begin{aligned} & 6 f(x)=3 f(x)+3 x f^{\prime}(x)+3 x^2 \\ & \frac{f(x)-x f^{\prime}(x)}{x^2}=1 \\ & \frac{d}{d x}\left(\frac{f(x)}{x}\right)=-1 f(x)=-x^2+k x \\ & 1=-1+k(\text { since } f(1)=1) \\ & f(x)=-x^2+2 x \\ & f(2)-f(3)=3 \end{aligned} \end{aligned} $$

</details>

---

### Q27. (JEE MAIN 2026 · medium)

The value of $\int\limits_{-\pi / 6}^{\pi / 6}\left(\frac{\pi+4 x^{11}}{1-\sin (|x|+\pi / 6)}\right) d x$ is equal to:

A. $8 \pi$
B. $4 \pi$
C. $2 \pi$
D. $6 \pi$

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & \int_0^{\frac{\pi}{6}} \frac{\pi+4 x^{11}}{1-\sin \left(|x|+\frac{\pi}{6}\right)}+\frac{\pi-4 x^{11}}{1-\sin \left(|x|+\frac{\pi}{6}\right)} d x \\ & =2 \pi \int_0^{\frac{\pi}{6}} \frac{1}{1-\sin \left(x+\frac{\pi}{6}\right)} d x \\ & =2 \pi \int_0^{\frac{\pi}{6}} \frac{1+\sin \left(x+\frac{\pi}{6}\right)}{\cos ^2\left(x+\frac{\pi}{6}\right)} d x \\ & =2 \pi \int_0^{\frac{\pi}{6}} \sec ^2\left(x+\frac{\pi}{6}\right)+\tan \left(x+\frac{\pi}{6}\right) \sec \left(x+\frac{\pi}{6}\right) d x \\ & \Rightarrow 2 \pi\left[\tan \left(x+\frac{\pi}{6}\right)+\sec \left(x+\frac{\pi}{6}\right)\right]_0^{\frac{\pi}{6}} \\ & \Rightarrow 4 \pi \end{aligned} $$

</details>

---

### Q28. (JEE MAIN 2026 · hard)

If $\int\limits_{\pi / 6}^{\pi / 4}\left(\cot \left(x-\frac{\pi}{3}\right) \cot \left(x+\frac{\pi}{3}\right)+1\right) d x=\alpha \log _{\mathrm{e}}(\sqrt{3}-1)$, then $9 \alpha^2$ is equal to $\_\_\_\_$ .


**Answer:** 12

<details><summary>Solution</summary>

$\boldsymbol{I}=\int\limits_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\cot \left(\boldsymbol{x}-\frac{\boldsymbol{\pi}}{3}\right) \cdot \cot \left(\boldsymbol{x}+\frac{\boldsymbol{\pi}}{3}\right)+1\right] \boldsymbol{d} \boldsymbol{x}$

$\begin{aligned} & =\int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left|\frac{\cos \left(x-\frac{\pi}{3}\right) \cdot \cos \left(x+\frac{\pi}{3}\right)+\sin \left(x-\frac{\pi}{3}\right) \cdot \sin \left(x+\frac{\pi}{3}\right)}{\sin \left(x-\frac{\pi}{3}\right) \cdot \sin \left(x+\frac{\pi}{3}\right)}\right| d x \\ & =\int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left|\frac{\cos \left\{\left(x+\frac{\pi}{3}\right)-\left(x-\frac{\pi}{3}\right)\right\}}{\sin \left(x-\frac{\pi}{3}\right) \cdot \sin \left(x+\frac{\pi}{3}\right)}\right| d x \\ & =\cos \left(\frac{2 \pi}{3}\right) \cdot \int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{1}{\sin \left(x-\frac{\pi}{3}\right) \cdot \sin \left(x+\frac{\pi}{3}\right)}\right] d x\end{aligned}$

$$\Rightarrow $$ $I=2 \cos \left(\frac{2 \pi}{3}\right) \cdot \int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{1}{2 \sin \left(x-\frac{\pi}{3}\right) \cdot \sin \left(x+\frac{\pi}{3}\right)}\right] d x$

$\begin{aligned} & =2 \cos \left(\frac{2 \pi}{3}\right) \cdot \int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{1}{\left\{\cos \left(x-\frac{\pi}{3}\right) \cdot \cos \left(x+\frac{\pi}{3}\right)+\sin \left(x-\frac{\pi}{3}\right) \cdot \sin \left(x+\frac{\pi}{3}\right)\right\}-\left\{\cos \left(x-\frac{\pi}{3}\right) \cdot \cos \left(x+\frac{\pi}{3}\right)-\sin \left(x-\frac{\pi}{3}\right) \cdot \sin \left(x+\frac{\pi}{3}\right)\right]} d x\right. \\ & =2 \cos \left(\frac{2 \pi}{3}\right) \cdot \int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{1}{\cos \left(\frac{2 \pi}{3}\right)-\cos (2 x)}\right] d x\end{aligned}$

$$\Rightarrow $$ $\boldsymbol{I}=-\int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{1}{-\frac{1}{2}-\cos (2 x)}\right] d x=\int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{2}{1+2 \cos (2 x)}\right] d x=\int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{2}{1+2\left(1-2 \sin ^2 x\right)}\right] d x=\int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{2}{\left.3-4 \sin ^2 x\right)}\right] d x$

$$\Rightarrow $$ $\boldsymbol{I}=\int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{2 \sec ^2 x}{3 \sec ^2 x-4 \tan ^2 x}\right] d x=\int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{2 \sec ^2 x}{3\left(1+\tan ^2 x\right)-4 \tan ^2 x}\right] d x=\int_{\frac{\pi}{6}}^{\frac{\pi}{4}}\left[\frac{2 \sec ^2 x}{3-\tan ^2 x}\right] d x$

Substitute $\boldsymbol{t}=\tan \boldsymbol{x} \Rightarrow \boldsymbol{d} \boldsymbol{t}=\left(\sec ^2 \boldsymbol{x}\right) \boldsymbol{d} \boldsymbol{x}$

$$\Rightarrow $$ $I=\int_{\frac{1}{\sqrt{3}}}^1\left[\frac{2}{3-t^2}\right] d t=\left(\frac{1}{\sqrt{3}}\right) \cdot \int_{\frac{1}{\sqrt{3}}}^1\left[\frac{2 \sqrt{3}}{(\sqrt{3}+t)(\sqrt{3}-t)}\right] d t$

$=\left(\frac{1}{\sqrt{3}}\right) \cdot \int_{\frac{1}{\sqrt{3}}}^1\left[\frac{(\sqrt{3}+t)+(\sqrt{3}-t)}{(\sqrt{3}+t)(\sqrt{3}-t)}\right] d t=\left(\frac{1}{\sqrt{3}}\right) \cdot \int_{\frac{1}{\sqrt{3}}}^1\left[\frac{1}{\sqrt{3}-t}+\frac{1}{\sqrt{3}+t}\right] d t$

$$\Rightarrow $$ $\boldsymbol{I}=\left(\frac{1}{\sqrt{3}}\right) \cdot[\ln (\sqrt{3}+t)-\ln (\sqrt{3}-t)]_{\frac{1}{\sqrt{3}}}^1=\left(\frac{1}{\sqrt{3}}\right) \cdot\left[\ln \left(\frac{\sqrt{3}+t}{\sqrt{3}-t}\right)\right]_{\frac{1}{\sqrt{3}}}^1$

$=\left(\frac{1}{\sqrt{3}}\right) \cdot\left[\ln \left(\frac{\sqrt{3}+1}{\sqrt{3}-1}\right)-\ln 2\right]=\left(\frac{1}{\sqrt{3}}\right) \cdot\left[\ln \left\{\frac{2}{(\sqrt{3}-1)^2}\right\}-\ln 2\right]$

$\boldsymbol{I}=\left(\frac{1}{\sqrt{3}}\right) \cdot \ln \left\{\frac{2}{2(\sqrt{3}-1)^2}\right\}=\left(\frac{1}{\sqrt{3}}\right) \cdot \ln \left\{\frac{1}{(\sqrt{3}-1)^2}\right\}$

$=\left(\frac{1}{\sqrt{3}}\right) \cdot \ln \left\{(\sqrt{3}-1)^{-2}\right\}=\left(-\frac{2}{\sqrt{3}}\right) \cdot \ln (\sqrt{3}-1) \ldots \ldots(i)$

$$\therefore $$ $ \alpha=-\frac{2}{\sqrt{3}} \Rightarrow 9 \alpha^2=12$

</details>

---

### Q29. (JEE MAIN 2026 · medium)

If $\alpha = \int\limits_{0}^{2\sqrt{3}} \log_{2}(x^{2} + 4) \, dx + \int\limits_{2}^{4} \sqrt{2x - 4} \, dx$, then $\alpha^{2}$ is equal to ________.


**Answer:** 192

<details><summary>Solution</summary>

As we know that

$$ \begin{aligned} & \int_{\mathrm{a}}^{\mathrm{b}} \mathrm{f}(\mathrm{x}) \mathrm{dx}+\int_{\mathrm{f}(\mathrm{a})}^{\mathrm{f}(\mathrm{~b})} \mathrm{f}^{-1}(\mathrm{x}) \mathrm{dx}=\mathrm{bf}(\mathrm{~b})-\mathrm{af}(\mathrm{a}) \\ & \therefore \alpha=(2 \sqrt{3})(4)-(0)(2) \\ & =8 \sqrt{3} \\ & \Rightarrow \alpha^2=192 \end{aligned} $$

</details>

---

### Q30. (JEE MAIN 2026 · hard)

Let $f$ be a differentiable function satisfying $f(x) = 1 - 2x + \int\limits_0^x e^{(x-t)} f(t)\,dt$, $x \in \mathbb{R}$ and let

 $g(x) = \int\limits_0^x (f(t) + 2)^{15} (t - 4)^6 (t + 12)^{17}\,dt$, $x \in \mathbb{R}$.

 If $p$ and $q$ are respectively the points of local minima and local maxima of $g$, then the value of $|p+q|$ is equal to ________.


**Answer:** 9

<details><summary>Solution</summary>

The given equation is:

$$ f(x)=1-2 x+\int_0^x e^{(x-t)} f(t) d t $$

Since $e^{(x-t)}=e^x \cdot e^{-t}$, we can move $e^x$ outside the integral because it is constant relative to $t$

$$ f(x)=1-2 x+e^x \int_0^x e^{-t} f(t) d t $$

Differentiate both sides with respect to $x$ using the Leibniz Rule and the product rule:

$$ f^{\prime}(x)=-2+\left[e^x \int_0^x e^{-t} f(t) d t+e^x\left(e^{-x} f(x)\right)\right] $$

Now, we use substitution from our original equation. Notice that $e^x \int_0^x e^{-t} f(t) d t=f(x)- (1-2 x)$. Substituting this back into the derivative expression:

$$ f^{\prime}(x)=-2+[f(x)-1+2 x]+f(x) $$

$$\Rightarrow $$ $$ f^{\prime}(x)=2 f(x)+2 x-3  $$

Combine the terms to get the linear differential equatio in the form of $\frac{d f(x)}{d x}+P(x) f(x)=Q(x)$

$$ \frac{d f(x)}{d x}-2 f(x)=2 x-3 $$

Solve for $f(x)$

Integrating Factor (IF): $e^{\int-2 d x}=e^{-2 x}$

General Solution: $f(x) \cdot e^{-2 x}=\int(2 x-3) e^{-2 x} d x$

By integrating the right side (Integration by Parts), we get $f(x)=1-x+C e^{2 x}$.

Using $f(0)=1$ (from the original equation), we find $C=0$.

Result: $f(x)=1-x$.

Find the Extrema of $g(x)$

$$ g(x)=\int_0^x(f(t)+2)^{15}(t-4)^6(t+12)^{17} d t $$

Differentiate both sides with respect to $x$ using the Leibniz Rule

$$ g^{\prime}(x)=(f(x)+2)^{15}(x-4)^6(x+12)^{17} $$

Substitute $f(x)=1-x$ :

$$ \begin{gathered} g^{\prime}(x)=(1-x+2)^{15}(x-4)^6(x+12)^{17} \\ g^{\prime}(x)=(3-x)^{15}(x-4)^6(x+12)^{17} \end{gathered} $$

Critical points: $x=3,4,-12$.

Plot on number line to find local maxima and minima.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlarpuor/e697ff51-1566-4d67-92c1-7457912d02e3/2e7886b0-034a-11f1-ad15-bf2e39b6c423/file-6y3zli1mlarpuos.png)
Local Minima ( $p$ ): At $x=-12, g^{\prime}(x)$ changes sign from negative to positive. Thus, $p=-12$.

Local Maxima ( $q$ ): At $x=3, g^{\prime}(x)$ changes sign from positive to negative. Thus, $q=3$. 

$x=4$ : No sign change occurs (even power 6), so it is not a local extremum.

Final Answer

$$ |p+q|=|-12+3|=|-9|=9 $$

The value of $|p+q|$ is 9 .

</details>

---

### Q31. (JEE MAIN 2026 · hard)

$$ \text { The value of } \sum\limits_{r=1}^{20}\left(\left|\sqrt{\pi\left(\int\limits_0^r x|\sin \pi x| d x\right)}\right|\right) \text { is } $$


**Answer:** 210

<details><summary>Solution</summary>

Let $J_r=\int\limits_0^r x \cdot|\sin \pi x| d x$

So we need to calculate

$$ I=\sum\limits_{r=1}^{20} \sqrt{\pi J_r} $$

So,

$$ I=\sqrt{\pi}\left(J_1+J_2+J_3+\cdots+J_{20}\right) $$

Let $\pi x=t \Rightarrow \pi d x=d t$

$$ J_r=\int\limits_0^{\pi r} \frac{t}{\pi}|\sin t| \frac{d t}{\pi}=\frac{1}{\pi^2} \int\limits_0^{\pi r} t|\sin t| d t $$

Period of $|\sin t|$ is $\pi$, so break the interval

$\begin{aligned} & \int\limits_0^{\pi r} t|\sin t|=\int\limits_0^\pi t|\sin t| d t+\int\limits_\pi^{2 \pi} t|\sin t| d t+\int\limits_{2 \pi}^{3 \pi} t|\sin t| d t+\cdots \int\limits_{(r-1) \pi}^{r \pi} t|\sin t| d t \\ & \text { Now } \\ & \quad|\sin t|=\sin t \text { for Ist and II Quadrant } \\ & \quad|\sin t|=-\sin t \text { for III and IV Quadrant }\end{aligned}$

$$ \int\limits_0^{r \pi} t|\sin t| d t=\int\limits_0^\pi t \sin t d t-\int\limits_\pi^{2 \pi} t \sin t d t+\int\limits_{2 \pi}^{3 \pi} t \sin t d t-\int\limits_{3 \pi}^{4 \pi} t \sin t \ldots(-1)^{r-1} \int\limits_{(r-1) \pi}^{r \pi} t \sin t d t $$

Solving $\int t \cdot \sin t$ using by parts

$$ \int u \cdot v d x=u \cdot \int v d x-\int\left(u^{\prime} \int v d v\right) d x $$

$$\Rightarrow $$ $$ \int t \cdot \sin t=(-t \cos t)-\int 1 \cdot(-\cos t)=-t \cos t+\sin t $$

Substituting the limits

$$\Rightarrow $$ $\begin{aligned} & \int\limits_0^{\pi r} t \cdot|\sin t| d t=[-t \cos t+\sin t]_0^\pi-[-t \cos t+\sin t]_\pi^{2 \pi}+[-t \cos t+ \sin t]_{2 \pi}^{3 \pi}-[-t \cos t+\sin t]_{3 \pi}^{4 \pi} \cdots \int\limits_{(r-1) \pi}^{r \pi} t \sin t(-1)^{r-1} d t\end{aligned}$

$\begin{aligned} & =[\pi+0-0]-[-2 \pi+0-\{\pi+0\}]+[3 \pi+0-\{-2 \pi\}+0]-[-4 \pi-  \{-3 \pi+0\}]+\cdots \int\limits_{(r-1) \pi}^{r \pi} t \sin t(-1)^{r-1} d t\end{aligned}$

$$\Rightarrow $$ $\int\limits_0^{r \pi} t|\sin t| d t=[\pi+0]+[2 \pi+\pi]+[3 \pi+2 \pi]+[4 \pi+3 \pi] \ldots[r \pi+(r-1) \pi]$

$$ \begin{aligned} & =\pi+3 \pi+5 \pi+7 \pi+\ldots(2 r-1) \pi \\\\ & =\pi(1+3+5+7+\ldots(2 r-1)) \end{aligned} $$

Sum of first $r$ odd numbers is $r^2$

$$ \int\limits_0^{r \pi} t|\sin t| d t=\pi r^2 $$

$$ J_r=\frac{1}{\pi^2} \pi r^2=\frac{r^2}{\pi} $$

so,

$$ I=\sum\limits_{r=1}^{20} \sqrt{\pi \cdot J_r}=\sum\limits_{r=1}^{20} \sqrt{\pi \cdot \frac{r^2}{\pi}} $$

$$\Rightarrow $$ $I=\sum\limits_{r=1}^{20} r=1+2+3+\ldots 20$

$$\Rightarrow $$ $I=\frac{20 \times 21}{2}=210$

</details>

---

### Q32. (JEE MAIN 2026 · medium)

If $f(x)$ satisfies the relation $f(x)=e^x+\int_0^1\left(y+x e^x\right) f(y) d y$, then $e+f(0)$ is equal to $\_\_\_\_$ .


**Answer:** 2

<details><summary>Solution</summary>

$$ \begin{aligned} & f(x)=e^x+\int_0^1\left(y+x e^x\right) f(y) d y \\ & f(x)=e^x+\int_0^1 y f(y) d y+\int_0^1 x e^x f(y) d y \end{aligned} $$

Integration is w.r.t $y$, so variable $x$ is taken as a constant.

$$ f(x)=e^x+\int_0^1 y f(y) d y+x e^x \int_0^1 f(y) d y . $$

Let $A=\int_0^1 y f(y) d y$ and $B=\int_0^1 f(y) d y$, both are constants.

So $f(x)$ becomes,

$$ f(x)=e^x+A+B x e^x \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(1)$$

Or, $f(y)=e^y+A+B y e^y\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(2)$

Solve, $B=\int_0^1 f(y) d y$.

$$ B=\int_0^1\left[e^y+A+B y e^y\right] d y,\left\{\text { from (2) } f(y)=e^y+A+B y e^y\right\} . $$

$$ B=\int_0^1\left[e^y+A+B y e^y\right] d y \text {, \{from (2) } f(y)=e^y+A+B y e^y \text { \}. } $$

Using integration by parts, $\int y e^y d y=y e^y-\int e^y=e^y(y-1)$.

$$ \begin{aligned} & B=\left[e^y+A y+B e^y(y-1)\right]_0^1 . \\ & B=\left[e^1+A \cdot 1+0-e^0-0-B \cdot e^0(-1)\right] . \\ & B=e+A-1+B \Longrightarrow A=1-e . \end{aligned} $$

Finding $f(0)$ using equation (1).

$$ \begin{aligned} & f(0)=1+A+0 . \\ & f(0)=1+1-e,\{\text { substitute } A=1-e\} . \\ & f(0)+e=2\end{aligned} $$

</details>

---

### Q33. (JEE MAIN 2026 · medium)

Let a differentiable function $f$ satisfy the equation $\int_0^{36} f\left(\frac{t x}{36}\right) d t=4 \alpha f(x)$. If $y=f(x)$ is a standard parabola passing through the points $(2,1)$ and $(-4, \beta)$, then $\beta^\alpha$ is equal to $\_\_\_\_$ .


**Answer:** 64

<details><summary>Solution</summary>

Given, $\int_0^{36} f\left(\frac{t x}{36}\right) d t=4 \alpha f(x)$

Let $\frac{t x}{36}=u \Rightarrow \frac{x}{36} d t=d u$

$$ \int_0^x f(u) \frac{36}{x} d u=4 \alpha f(x) $$

Integration is w.r.t $u$, so treat $x$ as a constant

$$ \int_0^x f(u) d u=\frac{4 x}{36} \alpha f(x)=\frac{x}{9} \alpha f(x) $$

Now, differentiate both sides w.r.t $x$, use Leibniz theorem in LHS:

$$ 1 \cdot f(x)=\frac{\alpha}{9}\left[1 \cdot f(x)+x f^{\prime}(x)\right] $$

$$\Rightarrow $$ $9 f(x)=\alpha f(x)+\alpha x f^{\prime}(x)$

$$\Rightarrow $$ $\alpha x f^{\prime}(x)=f(x)(9-\alpha)$

$$\Rightarrow $$ $\frac{f^{\prime}(x)}{f(x)}=\frac{9-\alpha}{\alpha x}$

Integrating both sides

$$ \int \frac{f^{\prime}(x)}{f(x)} d x=\int \frac{9-\alpha}{\alpha}\left(\frac{1}{x}\right) d x $$

$$\Rightarrow $$ $\ln f(x)=\frac{9-\alpha}{\alpha} \ln x+c$

$$\Rightarrow $$ $f(x)=e^{\frac{9-\alpha}{\alpha} \ln x} \cdot e^c$

$$\Rightarrow $$ $$ f(x)=x^{\frac{9-\alpha}{\alpha}} \cdot K \quad\left\{K=e^c\right\} $$

It is given that $f(x)$ is a standard parabola passing through $(2,1)$ and $(-4, \beta)$.

So $f(x)=K x^2$ type.

$\frac{9-\alpha}{\alpha}=2 \Longrightarrow 9-\alpha=2 \alpha \Longrightarrow 3 \alpha=9$

$$\Rightarrow $$ $$ \alpha=3 $$

$f(x)=K x^2$ passing through $(2,1)$

$$ f(2)=1 $$

$$ 1=K(2)^2 \Longrightarrow K=\frac{1}{4} $$

$$ f(x)=\frac{1}{4} x^2 $$

$f(x)$ is also passing through $(-4, \beta), f(-4)=\beta$

$$ \beta=\frac{1}{4}(-4)^2=\frac{16}{4}=4 $$

then $\beta^\alpha=4^3=64$

</details>

---

### Q34. (JEE MAIN 2026 · medium)

The number of elements in the set $\mathrm{S}=\left\{x: x \in[0,100]\right.$ and $\left.\int\limits_0^x t^2 \sin (x-t) \mathrm{d} t=x^2\right\}$ is $\_\_\_\_$


**Answer:** 16

<details><summary>Solution</summary>

$$ \begin{aligned} & \int_0^x t^2 \sin (x-t) d t=x^2 \\ & \text { use property } \int_0^a f(t) d t=\int_0^a f(a-t) d t \\ & \int_0^x(x-t)^2 \sin (x-(x-t)) d t=\int_0^x(x-t)^2 \sin t d t=x^2 \\ & \int_0^x\left(x^2-2 x t+t^2\right) \sin t d t=x^2 \\ & x^2 \int_0^x \sin t d t-2 x \int_0^x t \sin t d t+\int_0^x t^2 \sin t d t=x^2 \end{aligned} $$

differentiating with respect to $x$ (Leibniz rule):

$$ \begin{aligned} & 2 x \int_0^x \sin t d t+x^2 \sin x-2 \int_0^x t \sin t d t-2 x(x \sin x)+x^2 \sin x=2 x \\ & 2 x \int_0^x \sin t d t-2 \int_0^x t \sin t d t=2 x \end{aligned} $$

differentiating again:

$$ \begin{aligned} & 2 \int_0^x \sin t d t+2 x \sin x-2 x \sin x=2 \\ & 2[-\cos t]_0^x=2 \\ & -(\cos x-\cos 0)=1 \\ & -\cos x+1=1 \Rightarrow \cos x=0 \end{aligned} $$

finding number of elements in $S=\{x: x \in[0,100]$ and $\cos x=0\}$

$$ \begin{aligned} & x=(2 n+1) \frac{\pi}{2} \\ & 0 \leq(2 n+1) \frac{\pi}{2} \leq 100 \Rightarrow 0 \leq 2 n+1 \leq \frac{200}{\pi} \approx 63.66 \\ & 2 n \leq 62.66 \Rightarrow n \leq 31.33 \end{aligned} $$

for $n \in\{0,1,2, \ldots, 31\}$, there are 32 values.

the number of elements in set $S$ is 32 .

</details>

---

### Q35. (JEE MAIN 2026 · hard)

Let [.] be the greatest integer function. If $\alpha=\int\limits_0^{64}\left(x^{1 / 3}-\left[x^{1 / 3}\right]\right) \mathrm{d} x$, then $\frac{1}{\pi} \int\limits_0^{\alpha \pi}\left(\frac{\sin ^2 \theta}{\sin ^6 \theta+\cos ^6 \theta}\right) \mathrm{d} \theta$ is equal to $\_\_\_\_$ .


**Answer:** 36

<details><summary>Solution</summary>

$$ \begin{aligned} & \int_0^{64} X^{\frac{1}{3}} d x=\frac{3}{4} \cdot\left[X^{\frac{4}{3}}\right]_0^{64}=192 \& \\ & \int_0^{64}\left[X^{1 / 3}\right] d x=\int_0^1\left[X^{1 / 3}\right] d x+\int_1^8\left[X^{1 / 3}\right] d x+\int_8^{27}\left[X^{1 / 3}\right] d x \int_{27}^{64}\left[X^{1 / 3}\right] d x=156 \end{aligned} $$

So $\alpha=192-156=36$

Now $E=\frac{1}{\pi} \int_0^{36 \pi} \frac{\sin ^2{ }_\theta}{\sin ^6 \theta+\cos ^6 \theta} d \theta=\frac{36}{\pi} \cdot 2 \int_0^\pi \frac{\sin ^2 \theta}{\sin ^6 \theta+\cos ^6 \theta} d \theta$

$$ \Rightarrow E=\frac{36}{\pi} \int_0^{\pi / 2} \frac{\sin ^2 \theta}{\sin ^6 \theta+\cos ^6 \theta} d \theta $$

Let $J=\int_0^{\pi / 2} \frac{\sin ^2 \theta}{\sin ^6 \theta+\cos ^6 \theta} d \theta \ldots \ldots \ldots$

Applying King $J=\int_0^{\pi / 2} \frac{\cos ^2 \theta}{\sin ^6 \theta+\cos ^6 \theta} d \theta \ldots \ldots \ldots .$.

Now $2 J=\int_0^{\pi / 2} \frac{1}{\sin ^6 \theta+\cos ^6 \theta} d \theta(\operatorname{add}(1) \&(2))=\int_0^{\pi / 2} \frac{\sec ^6 \theta}{\tan ^6 \theta+1} d \theta$

$$ \begin{aligned} &\text { Put } \tan \theta=\lambda\\ &\begin{aligned} & \int_0^{\infty} \frac{\left(1+\lambda^2\right)^2}{\lambda^4-\lambda^2+1} d \lambda \\ & \int_0^{\infty} \frac{1+\frac{1}{\lambda^2}}{\lambda^2-1+\frac{1}{\lambda^2}} d \lambda=\pi \\ & \Rightarrow J=\frac{\pi}{2} \\ & E=\frac{36}{\pi} \cdot 2 J=36 \end{aligned} \end{aligned} $$

</details>

---

### Q36. (JEE MAIN 2026 · medium)

Let $[\cdot]$ denote the greatest integer function and $f(x) = \lim\limits_{n \to \infty} \frac{1}{n^{3}} \sum\limits_{k=1}^n \left[ \frac{k^2}{3^x} \right]$. Then $12 \sum\limits_{j=1}^{\infty} f(i)$ is equal to ________.


**Answer:** 2

<details><summary>Solution</summary>

$$ \begin{aligned} & f(x)=\lim _{x \rightarrow \infty}\left(\frac{1}{n^3} \cdot \sum_{k=1}^n\left[\frac{k^2}{3^x}\right]\right)=\lim _{n \rightarrow \infty} \frac{1}{n^3} \cdot \sum_{k=1}^n\left(\frac{k^2}{3^x}\right)-\lim _{n \rightarrow \infty} \frac{1}{n^3} \cdot \sum_{k=1}^n\left\{\frac{k^2}{3^x}\right\} \\ & f(x)=\lim _{n \rightarrow \infty} \frac{1}{n^3} \times \frac{n(n+1)(2 n+1)}{6 \times 3^x}-0 \Rightarrow f(x)=\frac{1}{3^{x+1}} \\ & 12 \sum_{j=1}^{\infty} f(j)=12\left(\frac{1}{3^2}+\frac{1}{3^3}+\frac{1}{3^4}+\ldots .\right)=12\left(\frac{\frac{1}{9}}{1-\frac{1}{3}}\right)=\frac{12}{9-3}=2 \end{aligned} $$

</details>

---

### Q37. (JEE MAIN 2026 · hard)

If $\int\limits_0^1 4 \cot ^{-1}\left(1-2 x+4 x^2\right) \mathrm{d} x=\mathrm{a\,tan}^{-1}(2)-\mathrm{b\,log}_{\mathrm{e}}(5)$, where $\mathrm{a}, \mathrm{b} \in \mathrm{N}$, then $(2 \mathrm{a}+\mathrm{b})$ is equal to $\_\_\_\_$ .


**Answer:** 9

<details><summary>Solution</summary>

We are given  

$ \int_0^1 4\cot^{-1}(1-2x+4x^2)\,dx = a\tan^{-1}(2)-b\ln(5), \qquad a,b\in\mathbb N $

Step 1: Simplify the integrand

$ 1-2x+4x^2 = 4x^2-2x+1 > 0 \quad \forall x\in[0,1] $

For positive arguments,

$ \cot^{-1}(u)=\tan^{-1}\!\left(\frac{1}{u}\right) $

so

$ \int_0^1 4\cot^{-1}(4x^2-2x+1)\,dx =4\int_0^1 \tan^{-1}\!\left(\frac{1}{4x^2-2x+1}\right)dx $

Using the identity $\tan^{-1}(1/u)=\frac{\pi}{2}-\tan^{-1}(u)$ (for $u>0$):

$ =4\left[\frac{\pi}{2}-\int_0^1 \tan^{-1}(4x^2-2x+1)\,dx\right] $

Step 2: Evaluate the remaining integral

Using integration by parts and standard integrals of rational functions, one obtains:

$ \int_0^1 \tan^{-1}(4x^2-2x+1)\,dx = \tan^{-1}(3)-\frac{1}{4}\ln 5 $

Substitute back:

$ \begin{aligned} I &=4\left[\frac{\pi}{2}-\tan^{-1}(3)+\frac{1}{4}\ln 5\right] \\ &=4\tan^{-1}\!\left(\frac{1}{3}\right)+\ln 5 \end{aligned} $

Using the identity:

$ \tan^{-1}(2)=2\tan^{-1}\!\left(\frac{1}{3}\right) $

we get:

$ I = 4\tan^{-1}(2)-\ln 5 $

Step 3: Identify $a$ and $b$

Comparing with  

$ a\tan^{-1}(2)-b\ln(5) $

we have:

$ a=4,\quad b=1 $

Final Answer

$ 2a+b = 2(4)+1 = \boxed{9} $

</details>

---

### Q38. (JEE MAIN 2026 · medium)

$6 \int_0^\pi|(\sin 3 x+\sin 2 x+\sin x)| d x$ is equal to $\_\_\_\_$ .


**Answer:** 17

<details><summary>Solution</summary>

Let, $I=\int\limits_0^\pi|\sin 3 x+\sin 2 x+\sin x| d x$

We know, $\sin 3 x+\sin x=2 \sin 2 x \cos x$

$$\therefore $$ $\sin 3 x+\sin 2 x+\sin x=2 \sin 2 x \cos x+\sin 2 x=\sin 2 x(2 \cos x+1)$

$$ I=\int\limits_0^\pi|\sin 2 x(2 \cos x+1)| d x $$

Critical points : $\forall x \in[0, \pi]$

$$ \sin 2 x=0 \Rightarrow x=0, \frac{\pi}{2}, \pi $$

$$\Rightarrow $$ $2 \cos x+1=0 \Rightarrow \cos x=-\frac{1}{2} \Rightarrow x=\frac{2 \pi}{3}$

$\begin{array}{ll}2 \cos x+1>0 & \forall x \in[0,2 \pi / 3) \\ 2 \cos x+1 \leq 0 & \forall x \in[2 \pi / 3, \pi]\end{array}$

  

    Interval

    sign of sin 2x

    sign of 2 cos x + 1

    sign of (sin 2x)(2 cos x + 1)

  

  

    (0, &pi;/2)

    +

    +

    +

  

  

    (&pi;/2, 2&pi;/3)

    &minus;

    +

    &minus;

  

  

    (2&pi;/3, &pi;)

    &minus;

    &minus;

    +

  

$I=\int\limits_0^{\pi / 2} \sin 2 x(2 \cos x+1) d x-\int\limits_{\pi / 2}^{2 \pi / 3} \sin 2 x(2 \cos x+1) d x+\int\limits_{2 \pi / 3}^\pi \sin 2 x(2 \cos x+1) d x$

Using, $\sin 2 x=2 \sin x \cos x$

$I=\int\limits_0^{\pi / 2} 2 \sin x\left(2 \cos ^2 x+\cos x\right) d x-\int\limits_{\pi / 2}^{2 \pi / 3} 2 \sin x\left(2 \cos ^2 x+\cos x\right) d x+\int\limits_{2 \pi / 3}^\pi 2 \sin x\left(2 \cos ^2 x+\cos x\right) d x$

Let $t=\cos x, \sin x d x=-d t$, limits get change

$$ I=\int\limits_1^0-2\left(2 t^2+t\right) d t+\int\limits_0^{-1 / 2} 2\left(2 t^2+t\right) d t-\int\limits_{-1 / 2}^{-1} 2\left(2 t^2+t\right) d t $$

$$\Rightarrow $$ $I=2 \int\limits_0^1\left(2 t^2+t\right) d t-2 \int\limits_{-1 / 2}^0\left(2 t^2+t\right) d t+2 \int\limits_{-1}^{-1 / 2}\left(2 t^2+t\right) d t$

$$\Rightarrow $$ $I=2\left[\left(\frac{2 t^3}{3}+\frac{t^2}{2}\right)_{-1}^{-1 / 2}-\left(\frac{2 t^3}{3}+\frac{t^2}{2}\right)_{-1 / 2}^0+\left(\frac{2 t^3}{3}+\frac{t^2}{2}\right)_0^1\right]$

$\begin{aligned} & \text { Ist part }=\left[\frac{2}{3}(-1 / 2)^3+\frac{1}{2}(-1 / 2)^2-\left\{\frac{2}{3}(-1)^3+\frac{1}{2}(-1)^2\right\}\right]=[-1 / 12+1 / 8+2 / 3-  1 / 2]=\frac{5}{24} \\ & \text { IInd part }=\left[\frac{2}{3}(0)+0-\left\{\frac{2}{3}(-1 / 2)^3+\frac{1}{2}(-1 / 2)^2\right\}\right]=[1 / 12-1 / 8]=-\frac{1}{24} \\ & \text { IIIrd part }=\left[\frac{2}{3}(1)^3+\frac{1}{2}(1)^2-\{0+0\}\right]=\frac{7}{6}=\frac{28}{24}\end{aligned}$

$$\Rightarrow $$  $I=2\left[\frac{5}{24}-(-1 / 24)+\frac{28}{24}\right]=2 \times \frac{34}{24}=\frac{17}{6}$

$\Rightarrow 6 I=17$

</details>

---

### Q39. (JEE ADVANCED 2026 · easy)

**The value of the definite integral**

$$\int\limits_{0}^{2} \frac{1}{3^x + 3} dx$$

is

A. $ \frac{1}{2} $
B. $ \frac{1}{3} $
C. $ \frac{\log_e 3}{3} $
D. $ \frac{\log_e 3}{2} $

**Answer:** B

<details><summary>Solution</summary>

Let

$$ I=\int_{0}^{2}\frac{1}{3^x+3}\,dx $$

We will simplify the integrand first.

Since

$$ 3^x+3=3(3^{x-1}+1), $$

this form is not immediately very helpful. So let us use the substitution

$$ 3^x=t $$

Then,

$$ t=3^x \quad \Rightarrow \quad \frac{dt}{dx}=3^x\ln 3=t\ln 3 $$

So,

$$ dx=\frac{dt}{t\ln 3} $$

Now change the limits:

- When $x=0$, $t=3^0=1$

- When $x=2$, $t=3^2=9$

Thus,

$$ I=\int_{1}^{9}\frac{1}{t+3}\cdot \frac{1}{t\ln 3}\,dt $$

$$ I=\frac{1}{\ln 3}\int_{1}^{9}\frac{1}{t(t+3)}\,dt $$

Now use partial fractions:

$$ \frac{1}{t(t+3)}=\frac{A}{t}+\frac{B}{t+3} $$

So,

$$ 1=A(t+3)+Bt $$

$$ 1=(A+B)t+3A $$

Comparing coefficients:

$$ A+B=0,\qquad 3A=1 $$

Hence,

$$ A=\frac{1}{3},\qquad B=-\frac{1}{3} $$

Therefore,

$$ \frac{1}{t(t+3)}=\frac{1}{3}\left(\frac{1}{t}-\frac{1}{t+3}\right) $$

So,

$$ I=\frac{1}{3\ln 3}\int_{1}^{9}\left(\frac{1}{t}-\frac{1}{t+3}\right)\,dt $$

Now integrate:

$$ I=\frac{1}{3\ln 3}\left[\ln t-\ln(t+3)\right]_{1}^{9} $$

$$ I=\frac{1}{3\ln 3}\left[\ln\frac{t}{t+3}\right]_{1}^{9} $$

Substitute the limits:

$$ I=\frac{1}{3\ln 3}\left(\ln\frac{9}{12}-\ln\frac{1}{4}\right) $$

$$ I=\frac{1}{3\ln 3}\left(\ln\frac{3}{4}-\ln\frac{1}{4}\right) $$

$$ I=\frac{1}{3\ln 3}\ln 3 $$

$$ I=\frac{1}{3} $$

So, the value of the definite integral is

$$ \boxed{\frac{1}{3}} $$

Hence, the correct option is:

$$ \boxed{\text{Option B}} $$

</details>

---

### Q40. (JEE MAIN 2025 · medium)

$$ \text { Let } f(x)=\int x^3 \sqrt{3-x^2} d x \text {. If } 5 f(\sqrt{2})=-4 \text {, then } f(1) \text { is equal to } $$

A. $-\frac{6 \sqrt{2}}{5}$
B. $-\frac{8 \sqrt{2}}{5}$
C. $-\frac{2 \sqrt{2}}{5}$
D. $-\frac{4 \sqrt{2}}{5}$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \int x^3 \sqrt{3-x^2} d x \\
& 3-x^2=t^2 \\
& -2 x d x=2 t d t \\
& =-\int t^2\left(3-t^2\right) d t=\int t^4-3 t^2 d t \\
& =\frac{t^5}{5}-t^3+c
\end{aligned}$$

$$\begin{aligned}
& f(x)=\frac{\left(3-x^2\right)^{\frac{5}{2}}}{5}-\left(3-x^2\right)^{\frac{3}{2}}+c \\
& \because f(\sqrt{2})=-\frac{4}{5} \\
& \Rightarrow \quad-\frac{4}{5}=\frac{1}{5}-1+c \Rightarrow c=0 \\
& \begin{aligned}
\therefore \quad f(x) & =\frac{\left(3-x^2\right)^{\frac{5}{2}}}{5}-\left(3-x^2\right)^{\frac{3}{2}} \\
\text { Now } f(1) & =\frac{2^{\frac{5}{2}}}{5}-2^{\frac{3}{2}}=2^{\frac{3}{2}}\left[\frac{2}{5}-1\right] \\
& =2 \sqrt{2}\left(-\frac{3}{5}\right)=-\frac{6}{5} \sqrt{2}
\end{aligned}
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2025 · medium)

If $f(x)=\int \frac{1}{x^{1 / 4}\left(1+x^{1 / 4}\right)} \mathrm{d} x, f(0)=-6$, then $f(1)$ is equal to :

A. $4\left(\log _{\mathrm{e}} 2-2\right)$
B. $\log _{e^2} 2+2$
C. $2-\log \mathrm{e}^2$
D. $4\left(\log _e 2+2\right)$

**Answer:** A

<details><summary>Solution</summary>

**Substitution**: Start by substituting $ x = t^4 $ which implies $ dx = 4t^3 \, dt $.

**Integral Transformation**:

$    \int \frac{1}{x^{1/4}(1 + x^{1/4})} \, dx \Rightarrow \int \frac{4t^3 \, dt}{t(1 + t)} = \int \frac{4t}{1 + t} \, dt    $

**Rewriting the Integral**: The expression $ \frac{4t}{1 + t} $ can be decomposed as:

$    \frac{4t}{1 + t} = 4\left(\frac{t^2 - 1 + 1}{1 + t}\right) = 4\left((t - 1) + \frac{1}{t + 1}\right)    $

**Separate and Integrate**:

$    4 \int (t - 1) \, dt + 4 \int \frac{1}{t + 1} \, dt    $

**Solving the Integrals**:

The integral of $ t - 1 $ is $ \frac{(t - 1)^2}{2} $.

The integral of $ \frac{1}{t + 1} $ is $ \ln(t + 1) $.

Therefore:

$    f(x) = 4 \left\{ \frac{(t - 1)^2}{2} + \ln(t + 1) \right\} + C    $

**Substitute $ t = x^{1/4} $**: Replace $ t $ back with $ x^{1/4} $:

$    f(x) = 2(x^{1/4} - 1)^2 + 4 \ln(1 + x^{1/4}) + C    $

**Using the Condition $ f(0) = -6 $**:

$    f(0) = 2(0 - 1)^2 + 4 \ln(1 + 0) + C = 2 \times 1 - 0 + C = -6    $

Solving gives $ C = -8 $.

**Find $ f(1) $**:

$    f(1) = 2(1^{1/4} - 1)^2 + 4 \ln(1 + 1^{1/4}) - 8    $

Simplifies to:

$    f(1) = 0 + 4 \ln 2 - 8 = 4(\ln 2 - 2)    $

</details>

---

### Q42. (JEE MAIN 2025 · medium)

Let $\int x^3 \sin x \mathrm{~d} x=g(x)+C$, where $C$ is the constant of integration. If $8\left(g\left(\frac{\pi}{2}\right)+g^{\prime}\left(\frac{\pi}{2}\right)\right)=\alpha \pi^3+\beta \pi^2+\gamma, \alpha, \beta, \gamma \in Z$, then $\alpha+\beta-\gamma$ equals :

A. 47
B. 55
C. 62
D. 48

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \int x^3 \sin x d x=-x^3 \cos x+\int 3 x^2 \cos x d x \\
& =-x^3 \cos x+3 x^2 \sin x-\int 6 x \sin x d x \\
& =-x^3 \cos x+3 x^2 \sin x+6 x \cos x-6 \sin x+c
\end{aligned}$$

So $g(x)=-x^3 \cos x+3 x^2 \sin x+6 x \cos x-6 \sin x$

$$\begin{aligned}
& g\left(\frac{\pi}{2}\right)=\frac{3 \pi^2}{4}-6 \\
& g^{\prime}(x)=x^3 \sin x \\
& g^{\prime}\left(\frac{\pi}{2}\right)=\frac{\pi^3}{8} \\
& 8\left(g\left(\frac{\pi}{2}\right)+g^{\prime}\left(\frac{\pi}{2}\right)\right)=\pi^3+6 \pi^2-48
\end{aligned}$$

So $\alpha+\beta-\gamma=55$

</details>

---

### Q43. (JEE MAIN 2025 · medium)

Let $\mathrm{I}(x)=\int \frac{d x}{(x-11)^{\frac{11}{13}}(x+15)^{\frac{15}{13}}}$. If $\mathrm{I}(37)-\mathrm{I}(24)=\frac{1}{4}\left(\frac{1}{\mathrm{~b}^{\frac{1}{13}}}-\frac{1}{\mathrm{c}^{\frac{1}{13}}}\right), \mathrm{b}, \mathrm{c} \in \mathcal{N}$, then $3(\mathrm{~b}+\mathrm{c})$ is equal to

A. 39
B. 22
C. 40
D. 26

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& I(x)=\int \frac{d x}{(x-11)^{\frac{11}{13}}(x+15)^{\frac{15}{13}}} \\
& \text { Put } \frac{x-11}{x+15}=t \Rightarrow \frac{26}{(x+5)^2} d x=d t \\
& I(x)=\frac{1}{26} \int \frac{d t}{t^{11 / 13}}=\frac{1}{26} \cdot \frac{t^{2 / 13}}{2 / 13}
\end{aligned}$$

$$\begin{aligned}
& \mathrm{I}(\mathrm{x})=\frac{1}{4}\left(\frac{\mathrm{x}-11}{\mathrm{x}+15}\right)^{2 / 13}+\mathrm{C} \\
& \mathrm{I}(37)-\mathrm{I}(24)=\frac{1}{4}\left(\frac{26}{52}\right)^{2 / 13}-\frac{1}{4}\left(\frac{13}{39}\right)^{2 / 13} \\
& =\frac{1}{4}\left(\frac{1}{2^{2 / 13}}-\frac{1}{3^{2 / 13}}\right) \\
& =\frac{1}{4}\left(\frac{1}{4^{1 / 13}}-\frac{1}{9^{1 / 13}}\right) \\
& \therefore \mathrm{b}=4, \mathrm{c}=9 \\
& 3(\mathrm{~b}+\mathrm{c})=39
\end{aligned}$$

</details>

---

### Q44. (JEE MAIN 2025 · medium)

If $\int \mathrm{e}^x\left(\frac{x \sin ^{-1} x}{\sqrt{1-x^2}}+\frac{\sin ^{-1} x}{\left(1-x^2\right)^{3 / 2}}+\frac{x}{1-x^2}\right) \mathrm{d} x=\mathrm{g}(x)+\mathrm{C}$, where C is the constant of integration, then $g\left(\frac{1}{2}\right)$ equals :

A. $\frac{\pi}{6} \sqrt{\frac{\mathrm{e}}{3}}$
B. $\frac{\pi}{6} \sqrt{\frac{\mathrm{e}}{2}}$
C. $\frac{\pi}{4} \sqrt{\frac{\mathrm{e}}{3}}$
D. $\frac{\pi}{4} \sqrt{\frac{\mathrm{e}}{2}}$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \because \frac{\mathrm{d}}{\mathrm{dx}}\left(\frac{\mathrm{x} \sin ^{-1} \mathrm{x}}{\sqrt{1-\mathrm{x}^2}}\right)=\frac{\sin ^{-1} \mathrm{x}}{\left(1-\mathrm{x}^2\right)^{3 / 2}}+\frac{\mathrm{x}}{1-\mathrm{x}^2} \\
& \Rightarrow \int \mathrm{e}^{\mathrm{x}}\left(\frac{\mathrm{x} \sin ^{-1} \mathrm{x}}{\sqrt{1-\mathrm{x}^2}}+\frac{\sin ^{-1} \mathrm{x}}{\left(1-\mathrm{x}^2\right)^{3 / 2}}+\frac{\mathrm{x}}{1-\mathrm{x}^2}\right) \mathrm{dx} \\
& =\mathrm{e}^{\mathrm{x}} \cdot \frac{\mathrm{x} \sin ^{-1} \mathrm{x}}{\sqrt{1-\mathrm{x}^2}}+\mathrm{c}=\mathrm{g}(\mathrm{x})+\mathrm{C}
\end{aligned}\\
&\text { Note : assuming } g(x)=\frac{\mathrm{xe}^{\mathrm{x}} \sin ^{-1} x}{\sqrt{1-\mathrm{x}^2}}\\
&g(1 / 2)=\frac{\mathrm{e}^{1 / 2}}{2} \cdot \frac{\frac{\pi}{6} \times 2}{\sqrt{3}}=\frac{\pi}{6} \sqrt{\frac{\mathrm{e}}{3}}
\end{aligned}$$

Comment : In this question we will not get a unique function $\mathrm{g}(\mathrm{x})$, but in order to match the answer we will have to assume $g(x)=\frac{\mathrm{xe}^{\mathrm{x}} \sin ^{-1} \mathrm{x}}{\sqrt{1-\mathrm{x}^2}}$.

</details>

---

### Q45. (JEE MAIN 2025 · medium)

If $\int\left(\frac{1}{x}+\frac{1}{x^3}\right)\left(\sqrt[23]{3 x^{-24}+x^{-26}}\right) \mathrm{d} x=-\frac{\alpha}{3(\alpha+1)}\left(3 x^\beta+x^\gamma\right)^{\frac{\alpha+1}{\alpha}}+C, x>0,(\alpha, \beta, \gamma \in \mathbf{Z})$, where C is the constant of integration, then $\alpha+\beta+\gamma$ is equal to ___________.


**Answer:** 19

<details><summary>Solution</summary>

$$\begin{aligned}
& \int\left(\frac{1}{x^2}+\frac{1}{x^4}\right)\left(\frac{3}{x}+\frac{1}{x^3}\right)^{\frac{1}{23}} d x \\
& \text { using } t=\frac{3}{x}+\frac{1}{x^3} \Rightarrow d t=-3\left(\frac{1}{x^2}+\frac{1}{x^4}\right) d x \\
& \int \frac{t^{1 / 23} d t}{-3}=\frac{t^{24 / 23}}{\left(\frac{24}{23}\right)(-3)}+C \\
& \Rightarrow \alpha=23 \beta=-1 \gamma=-3 \\
& \alpha+\beta+\gamma=19
\end{aligned}$$

</details>

---

### Q46. (JEE MAIN 2025 · hard)

If $\int \frac{\left(\sqrt{1+x^2}+x\right)^{10}}{\left(\sqrt{1+x^2}-x\right)^9} \mathrm{~d} x=\frac{1}{\mathrm{~m}}\left(\left(\sqrt{1+x^2}+x\right)^{\mathrm{n}}\left(\mathrm{n} \sqrt{1+x^2}-x\right)\right)+\mathrm{C}$ where C is the constant of integration and $\mathrm{m}, \mathrm{n} \in \mathbf{N}$, then $\mathrm{m}+\mathrm{n}$ is equal to _________ .


**Answer:** 379

<details><summary>Solution</summary>

$$\begin{aligned}
& \sqrt{1+x^2}+x=\sec \theta+\tan \theta=t \\
& \sqrt{1+x^2}=\sec \theta=\frac{t^2+1}{2 t} \\
& x=\tan \theta=\frac{t^2-1}{2 t}
\end{aligned}$$

The given expression becomes

$$\frac{1}{m} t^2\left(n \cdot \frac{t^2+1}{2 t}-\frac{t^2-1}{2 t}\right)=\frac{t^{n-1}}{2 m}\left((n-1) t^2+n+1\right)$$

By compare

$$\begin{aligned}
& n=19 \\
& m=360 \\
& \therefore \quad n+m=379
\end{aligned}$$

</details>

---

### Q47. (JEE MAIN 2025 · hard)

If $\int \frac{2 x^2+5 x+9}{\sqrt{x^2+x+1}} \mathrm{~d} x=x \sqrt{x^2+x+1}+\alpha \sqrt{x^2+x+1}+\beta \log _{\mathrm{e}}\left|x+\frac{1}{2}+\sqrt{x^2+x+1}\right|+\mathrm{C}$, where $C$ is the constant of integration, then $\alpha+2 \beta$ is equal to __________ .


**Answer:** 16

<details><summary>Solution</summary>

$$\begin{aligned}
& 2 \mathrm{x}^2+5 \mathrm{x}+9=\mathrm{A}\left(\mathrm{x}^2+\mathrm{x}+1\right)+\mathrm{B}(2 \mathrm{x}+1)+\mathrm{C} \\
& \mathrm{~A}=2 \quad \mathrm{~B}=\frac{3}{2} \quad \mathrm{C}=\frac{11}{2}
\end{aligned}$$

$$\begin{aligned}
& 2 \int \sqrt{x^2+x+1} d x+\frac{3}{2} \int \frac{2 x+1}{\sqrt{x^2+x+1}} d x+\frac{11}{2} \int \frac{d x}{\sqrt{x^2+x+1}} \\
& 2 \int \sqrt{\left(x+\frac{1}{2}\right)^2+\left(\frac{\sqrt{3}}{2}\right)^2} \mathrm{dx}+3 \sqrt{x^2+x+1}+\frac{11}{2} \int \frac{\mathrm{dx}}{\sqrt{\left(x+\frac{1}{2}\right)^2+\left(\frac{\sqrt{3}}{2}\right)^2}} \\
& 2\left(\frac{x+\frac{1}{2}}{2} \sqrt{x^2+x+1}+\frac{3}{8} \ell n\left(x+\frac{1}{2}+\sqrt{x^2+x+1}\right)\right)+3 \sqrt{x^2+x+1} \\
& +\frac{11}{2} \ell n\left(x+\frac{1}{2}+\sqrt{x^2+x+1}\right)+C \\
& \alpha=\frac{7}{2} \\
& \alpha+2 \beta=16
\end{aligned}$$

</details>

---

### Q48. (JEE MAIN 2025 · medium)

The integral $\int\limits_{-1}^{\frac{3}{2}} \left(| \pi^2 x \sin(\pi x) \right|) dx$ is equal to:

A. $2 + 3\pi$
B. $4 + \pi$
C. $1 + 3\pi$
D. $3 + 2\pi$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\text { Let, } \mathrm{I}=\pi^2 \int_{-1}^{3 / 2}|\mathrm{x} \sin \pi \mathrm{x}| \mathrm{dx}\\
&\begin{aligned}
& =\pi^2\left\{\int_{-1}^1 \mathrm{x} \sin \pi \mathrm{xdx}-\int_1^{3 / 2} \mathrm{x} \sin \pi \mathrm{xdx}\right\} \\
& =\pi^2\left\{2 \int_0^1 \mathrm{x} \sin \pi \mathrm{xdx}-\int_{-1}^{3 / 2} \mathrm{x} \sin \pi \mathrm{xdx}\right\}
\end{aligned}
\end{aligned}$$

$$\begin{aligned}
&\text { Consider }\\
&\begin{aligned}
& \int \mathrm{x} \sin \pi \mathrm{xdx} \\
& -\mathrm{x} \cdot \frac{1}{\pi} \cos \pi \mathrm{x}+\int 1 \cdot \frac{1}{\pi} \cos \pi \mathrm{xdx} \\
& =--\frac{\mathrm{x}}{\pi} \cos \pi \mathrm{x}+\frac{\sin \pi \mathrm{x}}{\pi^2} \\
& \mathrm{I}=\pi^2\left\{2\left(-\frac{\mathrm{x}}{\pi} \cos \pi \mathrm{x}+\frac{\sin \pi \mathrm{x}}{\pi^2}\right)_0^1-\left(-\frac{\mathrm{x}}{\pi} \cos \pi \mathrm{x}+\frac{\sin \pi \mathrm{x}}{\pi^2}\right)_1^{3 / 2}\right\} \\
& =\pi^2\left\{\frac{2}{\pi}-\left(-\frac{1}{\pi^2}-\frac{1}{\pi}\right)\right\} \\
& =\pi^2\left\{\frac{3}{\pi}+\frac{1}{\pi^2}\right\} \\
& =3 \pi+1
\end{aligned}
\end{aligned}$$

</details>

---

### Q49. (JEE MAIN 2025 · medium)

Let f(x) be a positive function and $I_{1} = \int\limits_{-\frac{1}{2}}^{1} 2x \, f(2x(1-2x)) \, dx$ and $I_{2} = \int\limits_{-1}^{2} f(x(1-x)) \, dx$. Then the value of $\frac{I_{2}}{I_{1}}$ is equal to ________

A. 12
B. 9
C. 6
D. 4

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& I_1=\int_{-\frac{1}{2}}^1 2 x f(2 x(1-2 x)) d x \\
& \Rightarrow 2 x=t \Rightarrow 2 d x=d t \quad \Rightarrow I_1=\frac{1}{2} \int_{-1}^2 t f(t(1-t)) d t \\
& \Rightarrow 2 I_1=\int_{-1}^2(1-t) f(1-t)(1-(1-t)) d t
\end{aligned}$$

$$ \Rightarrow 2{I_1} = \int\limits_{ - 1}^2 {f(t(1 - t)dt - \int\limits_{ - 1}^2 {tf(t(1 - t)dt} } $$

$$\begin{aligned}
& \Rightarrow 2 \mathrm{I}_1=\mathrm{I}_2-2 \mathrm{I}_1 \\
& \Rightarrow 4 \mathrm{I}_1=\mathrm{I}_2 \\
& \Rightarrow \frac{\mathrm{I}_2}{\mathrm{I}_1}=4
\end{aligned}$$

</details>

---

### Q50. (JEE MAIN 2025 · medium)

The integral $\int_0^\pi \frac{(x+3) \sin x}{1+3 \cos ^2 x} d x$ is equal to

A. $\frac{\pi}{\sqrt{3}}(\pi+1)$
B. $\frac{\pi}{3 \sqrt{3}}(\pi+6)$
C. $\frac{\pi}{\sqrt{3}}(\pi+2)$
D. $\frac{\pi}{2 \sqrt{3}}(\pi+4)$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& I=\int_0^\pi \frac{(x+3) \sin x}{1+3 \cos ^2 x} d x \quad\text{..... (i)}\\
& =\int_0^\pi \frac{(\pi-x+3) \sin (\pi-x)}{1+3 \cos ^2(\pi-x)} d x \\
& =\int_0^\pi \frac{(\pi+3) \sin x-x \sin x}{1+3 \cos ^2 x} d x \quad\text{..... (ii)}
\end{aligned}$$

Add (i) & (ii)

$$2 I=\int_0^\pi \frac{(\pi+6) \sin x}{1+3 \cos ^2 x} d x$$

Let $\cos x=t \Rightarrow-\sin x d x=d t$

$(\pi+6) \int_1^{-1} \frac{-d t}{\left(1+3 t^2\right)}=\left(\frac{\pi+6}{3}\right) \int_{-1}^1 \frac{d t}{t^2+\left(\frac{1}{\sqrt{3}}\right)^2}$

$\Rightarrow \quad 2 I=\left.\left(\frac{\pi+6}{3}\right) \cdot \frac{1}{\left(\frac{1}{\sqrt{3}}\right)} \cdot \tan ^{-1} \frac{t}{\frac{1}{\sqrt{3}}}\right|_{-1} ^1$

$$\begin{aligned}
& \Rightarrow \quad 2 I=\left(\frac{\pi+6}{\sqrt{3}}\right)\left[\tan ^{-1}(\sqrt{3})-\tan ^{-1}(-\sqrt{3})\right] \\
&=\left(\frac{\pi+6}{\sqrt{3}}\right) \cdot\left(\frac{\pi}{3}-\left(-\frac{\pi}{3}\right)\right) \\
&=\left(\frac{\pi+6}{\sqrt{3}}\right) \cdot \frac{2 \pi}{3} \\
& \Rightarrow \quad I=\frac{\pi(\pi+6)}{3 \sqrt{3}}
\end{aligned}$$

</details>

---

### Q51. (JEE MAIN 2025 · medium)

Let $f(x)+2 f\left(\frac{1}{x}\right)=x^2+5$ and $2 g(x)-3 g\left(\frac{1}{x}\right)=x, x>0$. If $\alpha=\int_1^2 f(x) \mathrm{d} x$, and $\beta=\int_1^2 g(x) \mathrm{d} x$, then the value of $9 \alpha+\beta$ is :

A. 0
B. 10
C. 1
D. 11

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)+2 f\left(\frac{1}{x}\right)=x^2+5 \\
& 2 f\left(\frac{1}{x}\right)+4 f(x)=2\left(\frac{1}{x^2}+5\right) \\
& 3 f(x)=\frac{2}{x^2}-x^2+5 \\
& f(x)=\frac{1}{3}\left(\frac{2}{x^2}-x^2+5\right) \\
& 2 g(x)-3 g\left(\frac{1}{x}\right)=x \\
& 2 g\left(\frac{1}{x}\right)-3 g(x)=\frac{1}{x} \\
& \text { Or } 4 g(x)-6 g\left(\frac{1}{x}\right)=2 x \\
& 6 g\left(\frac{1}{x}\right)-9 g(x)=\frac{3}{x} \\
& -5 g(x)=2 x+\frac{3}{x}
\end{aligned}$$

$$
\begin{aligned}
& \text { Or } g(x)=-\frac{1}{5}\left(2 x+\frac{3}{x}\right) \\
& \int_1^2 f(x) d x=\int_1^2 \frac{1}{3}\left(\frac{2}{x^2}-x^2+5\right) d x
\end{aligned}$$

$$
\begin{aligned}
&\begin{aligned}
& =\frac{1}{3}\left[-\frac{2}{x}-\frac{x^3}{3}+5 x\right]_1^2 \\
& =\frac{1}{3}\left[\left(-\frac{2}{2}-\frac{8}{3}+10\right)-\left(-2-\frac{1}{3}+5\right)\right] \\
& =\frac{1}{3}\left[-1-\frac{8}{3}+10+2+\frac{1}{3}-5\right] \\
& \alpha=\frac{11}{9}
\end{aligned}\\
&\text { Now, } 2 g(x)=x+3 g\left(\frac{1}{2}\right)\\
&\begin{aligned}
& 2 g\left(\frac{1}{2}\right)=\frac{1}{2}+3 g\left(\frac{1}{2}\right) \\
& g\left(\frac{1}{2}\right)=-\frac{1}{2}
\end{aligned}
\end{aligned}$$

$$\begin{aligned}
& \therefore \beta=\int_1^2 g(x) d x \\
& =\frac{1}{2} \int_1^2\left(x+3 g\left(\frac{1}{2}\right)\right) d x \\
& =\frac{1}{2}\left[\frac{x^2}{2}+3 g\left(\frac{1}{2}\right) x\right]_1^2 \\
& =0 \\
& \therefore 9 \alpha+\beta=11
\end{aligned}$$

</details>

---

### Q52. (JEE MAIN 2025 · medium)

The value of $\int_\limits{-1}^1 \frac{(1+\sqrt{|x|-x}) e^x+(\sqrt{|x|-x}) e^{-x}}{e^x+e^{-x}} d x$ is equal to

A. $1+\frac{2 \sqrt{2}}{3}$
B. $1-\frac{2 \sqrt{2}}{3}$
C. $2+\frac{2 \sqrt{2}}{3}$
D. $3-\frac{2 \sqrt{2}}{3}$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& I=\int_{-1}^1 \frac{(1+\sqrt{|x|-x}) e^x+(\sqrt{|x|-x}) e^{-x}}{e^x+e^{-x}} d x \\
& =\int_0^1 \frac{(1+\sqrt{|x|-x}) e^x+(\sqrt{|x|-x}) e^{-x}}{e^x+e^{-x}}
\end{aligned}$$

$$\begin{aligned}
& +\left(\frac{(1+\sqrt{|x|+x}) e^{-x}+(\sqrt{|x|+x}) e^{-x}}{e^{-x}+e^x}\right) d x \\
= & \int_0^1 \frac{(1+\sqrt{|x|-x}+\sqrt{|x|+x})\left(e^x+e^{-x}\right)}{e^x+e^{-x}} d x \\
= & \int_0^1(1+\sqrt{|x|-x}+\sqrt{|x|+x}) d x
\end{aligned}$$

$$\begin{aligned}
& =\int_0^1(1+\sqrt{2 x}) d x=\left.x\right|_0 ^1+\left.\frac{\sqrt{2} x^{\frac{3}{2}}}{\frac{3}{2}}\right|_0 ^1 \\
& =1+\frac{2 \sqrt{2}}{3}
\end{aligned}$$

</details>

---

### Q53. (JEE MAIN 2025 · medium)

The integral $\int_0^\pi \frac{8 x d x}{4 \cos ^2 x+\sin ^2 x}$ is equal to

A. $2 \pi^2$
B. $4 \pi^2$
C. $\pi^2$
D. $\frac{3 \pi^2}{2}$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& I=\int_0^\pi \frac{8 x}{4 \cos ^2 x+\sin ^2 x} d x \ldots(1) \\
& I=\int_0^\pi \frac{8(\pi-x)}{4 \cos ^2(\pi-x)+\sin ^2(\pi-x)} d x \\
& I=\int_0^\pi \frac{8(\pi-x)}{4 \cos ^2 x+\sin ^2 x} d x \ldots(2)
\end{aligned}$$

Adding (1) and (2)

$$\begin{aligned}
& 2 I=8 \pi \int_0^\pi \frac{1}{4 \cos ^2 x+\sin ^2 x} d x \\
& I=4 \pi \times 2 \int_0^\pi \frac{\sec ^2 x}{4 \tan ^2 x} d x
\end{aligned}$$

Put $\tan x=t$

$$\sec ^2 x d x=d t$$

$$I=8 \pi \int_0^{\infty} \frac{d t}{4+t^2}$$

$$\begin{aligned}
& I=8 \pi \frac{1}{2}\left(\tan ^{-1} \frac{t}{2}\right)_0^{\infty} \\
& I=4 \pi\left(\frac{\pi}{2}\right) \\
& I=2 \pi^2
\end{aligned}$$

</details>

---

### Q54. (JEE MAIN 2025 · hard)

Let the domain of the function $f(x)=\log _2 \log _4 \log _6\left(3+4 x-x^2\right)$ be $(a, b)$. If $\int_0^{b-a}\left[x^2\right] d x=p-\sqrt{q}-\sqrt{r}, p, q, r \in \mathbb{N}, \operatorname{gcd}(p, q, r)=1$, where $[\cdot]$ is the greatest integer function, then $p+q+r$ is equal to

A. 10
B. 11
C. 9
D. 8

**Answer:** A

<details><summary>Solution</summary>

**Step 1**: Ensure the innermost function is greater than zero:  

$    \log_6(3 + 4x - x^2) > 1    $

**Step 2**: Simplify the inequality from Step 1:

$    3 + 4x - x^2 > 6 \implies x^2 - 4x + 3 **Step 3**: Solve the quadratic inequality:

$    (x - 1)(x - 3) This inequality indicates that $ x $ must lie between the roots, giving the interval $ x \in (1, 3) $.

With the domain of $ f(x) $ identified as $ (a, b) = (1, 3) $, we calculate the definite integral over $[0, b-a]$:

Calculate the Integral:

Given:

$ \int_0^{b-a} [x^2] \, dx $

For $ b - a = 2 $, we compute:

$ \int_1^2 [x^2] \, dx = \int_1^{\sqrt{2}} 1 \, dx + \int_{\sqrt{2}}^{\sqrt{3}} 2 \, dx + \int_{\sqrt{3}}^2 3 \, dx  $

Computation of Each Integral Segment:

$\int_1^{\sqrt{2}} 1 \, dx = \sqrt{2} - 1$

$\int_{\sqrt{2}}^{\sqrt{3}} 2 \, dx = 2(\sqrt{3} - \sqrt{2})$

$\int_{\sqrt{3}}^2 3 \, dx = 3(2 - \sqrt{3})$

Summing these, we have:

$ 5 - \sqrt{2} - \sqrt{3} $

Conclusion:

The values for $ p, q, $ and $ r $ are $ p = 5 $, $ q = 2 $, and $ r = 3 $, with the greatest common divisor of these numbers being 1. Therefore, adding them together gives:

$  p + q + r = 5 + 2 + 3 = 10 $

</details>

---

### Q55. (JEE MAIN 2025 · medium)

Let $f:[1, \infty) \rightarrow[2, \infty)$ be a differentiable function. If $10 \int_1^x f(\mathrm{t}) \mathrm{dt}=5 x f(x)-x^5-9$ for all $x \geqslant 1$, then the value of $f(3)$ is :

A. 22
B. 26
C. 32
D. 18

**Answer:** C

<details><summary>Solution</summary>

To solve the problem, we start with the given equation:

$ 10 \int_1^x f(t) \, dt = 5x f(x) - x^5 - 9 $

By differentiating both sides with respect to $ x $, we have:

$ \frac{d}{dx}\left(10 \int_1^x f(t) \, dt\right) = \frac{d}{dx}(5x f(x) - x^5 - 9) $

The left side simplifies to $ 10 f(x) $. For the right side, using the product rule and the power rule, we get:

$ 10 f(x) = 5f(x) + 5x \frac{d}{dx} f(x) - 5x^4 $

Rearranging terms, we obtain:

$ 5 f(x) = 5x \frac{d}{dx} f(x) - 5x^4 $

Let $ y = f(x) $. Thus:

$ 5 y = 5x \frac{dy}{dx} - 5x^4 $

Dividing by 5, we have:

$ y = x \frac{dy}{dx} - x^4 $

Rewriting, we get:

$ \frac{dy}{dx} - \frac{y}{x} = x^3 $

This is a linear differential equation. The integrating factor (I.F.) is calculated as:

$ \text{I.F.} = e^{\int \frac{-1}{x} \, dx} = e^{-\ln x} = \frac{1}{x} $

Multiplying through by the integrating factor, we have:

$ y \cdot \frac{1}{x} = \int x^3 \cdot \frac{1}{x} \, dx = \int x^2 \, dx = \frac{x^3}{3} + C $

Thus, we solve for $ y $:

$ y = \frac{x^4}{3} + Cx $

Substituting back, we need to find $ C $ using the condition at $ x = 1 $:

Since $ \int_1^1 f(t) \, dt = 0 $, we substitute:

$ 10 \cdot 0 = 5 \cdot 1 \cdot f(1) - 1^5 - 9 \quad \Rightarrow \quad 0 = 5f(1) - 1 - 9  $

$ 5f(1) = 10 \quad \Rightarrow \quad f(1) = 2 $

Now use $ f(1) = 2 $ in the function:

$ 2 = \frac{1}{3} + C \cdot 1 \quad \Rightarrow \quad C = \frac{5}{3} $

The function $ f(x) $ is given by:

$ f(x) = \frac{x^4}{3} + \frac{5}{3}x $

To find $ f(3) $:

$ f(3) = \frac{3^4}{3} + \frac{5}{3} \cdot 3 = 27 + 5 = 32 $

Therefore, the value of $ f(3) $ is 32.

</details>

---

### Q56. (JEE MAIN 2025 · medium)

Let $(a, b)$ be the point of intersection of the curve $x^2=2 y$ and the straight line $y-2 x-6=0$ in the second quadrant. Then the integral $\mathrm{I}=\int_{\mathrm{a}}^{\mathrm{b}} \frac{9 x^2}{1+5^x} \mathrm{~d} x$ is equal to :

A. 27
B. 18
C. 24
D. 21

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& x^2=2 y \text { and } y-2 x-6=0 \\
& \frac{x^2}{2}-2 x-6=0 \\
& x^2-4 x-12=0 \\
& x^2-6 x+2 x-12=0 \\
& x(x-6)+2(x-6)=0 \\
& (x-6)(x+2)=0
\end{aligned}$$

Point of intersection are $(6,18)$ and $(-2,2)$

$(-2,2)$ is in second quadrant

$$\begin{aligned}
& a=-2, b=2 \\
& I=\int_{-2}^2 \frac{9 x^2}{1+5^x} d x\quad\text{..... (i)}
\end{aligned}$$

$I=\int_{-2}^2 \frac{9 x^2}{1+5^{-x}} d x\quad\text{..... (ii)}$

$$\begin{aligned}
&\text { Adding (i) and (ii) }\\
&\begin{aligned}
& 2 I=\int_{-2}^2 9 x^2 d x \\
& I=9 \int_0^2 x^2 d x \\
& I=9\left(\frac{x^3}{3}\right)_0^2 \Rightarrow I=24
\end{aligned}
\end{aligned}$$

</details>

---

### Q57. (JEE MAIN 2025 · medium)

$4 \int_0^1\left(\frac{1}{\sqrt{3+x^2}+\sqrt{1+x^2}}\right) d x-3 \log _e(\sqrt{3})$ is equal to :

A. $2-\sqrt{2}-\log _{\mathrm{e}}(1+\sqrt{2})$
B. $2+\sqrt{2}+\log _{\mathrm{e}}(1+\sqrt{2})$
C. $2+\sqrt{2}-\log _{\mathrm{e}}(1+\sqrt{2})$
D. $2-\sqrt{2}+\log _e(1+\sqrt{2})$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& I=4 \int_0^1 \frac{1}{\sqrt{3+x^2}+\sqrt{1+x^2}} d x \\
& =2 \int_0^1 \sqrt{3+x^2}-\sqrt{1+x^2} d x
\end{aligned}$$

$$\begin{aligned}
& =2\left[\int_0^1 \sqrt{3+x^2} d x-\int_0^1 \sqrt{1+x^2} d x\right] \\
& =2\left[\left(\frac{1}{2} x \sqrt{x^2+3}+\frac{3}{2} \ln \left|\sqrt{3+x^2}+x\right|\right)-\right. \\
& \left.\quad\left(\frac{1}{2} x \sqrt{1+x^2}+\frac{1}{2} \ln \left|\sqrt{1+x^2}+x\right|\right)\right]_0^1
\end{aligned}$$

$$\begin{aligned}
& =2\left[\left(1+\frac{3}{2} \ln 3-\frac{3}{2} \ln \sqrt{3}\right)-\left(\frac{\sqrt{2}}{2}+\frac{1}{2} \ln (\sqrt{2}+1)\right)\right] \\
& =2\left(1+\frac{3}{4} \ln 3-\frac{1}{\sqrt{2}}-\frac{1}{2} \ln (\sqrt{2}+1)\right) \\
& =3 \ln \sqrt{3}+2-\sqrt{2}-\ln (\sqrt{2}+1) \\
& I-3 \ln \sqrt{3}=2-\sqrt{2}-\ln (\sqrt{2}+1)
\end{aligned}$$

</details>

---

### Q58. (JEE MAIN 2025 · medium)

Let $f(x)=\int\limits_0^x \mathrm{t}\left(\mathrm{t}^2-9 \mathrm{t}+20\right) \mathrm{dt}, 1 \leq x \leq 5$. If the range of $f$ is $[\alpha, \beta]$, then $4(\alpha+\beta)$ equals :

A. 253
B. 157
C. 154
D. 125

**Answer:** B

<details><summary>Solution</summary>

$f^{\prime}(x)=x^3-9 x^2+20 x=x(x-4)(x-5)$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m71f65mw/fe972031-b18a-4e3e-9f0b-5e2e49d39b25/080bc880-e8fb-11ef-b48b-c3f51ea93f48/file-jaoe38c1m71f65mx.png)

$$\begin{aligned}
& \therefore f(x)=\frac{x^4}{4}-\frac{9 x^3}{3}+\frac{20 x^2}{2} \\
& f(1)=\frac{1}{4}-3+10=\frac{29}{4}=\alpha \\
& \left.f(4)=\frac{256}{4}-3(64) \right\rvert\,+10(16)=32=\beta \\
& 4(\alpha+\beta)=4\left(\frac{29}{4}+32\right)=157
\end{aligned}$$

</details>

---

### Q59. (JEE MAIN 2025 · medium)

The integral $80 \int\limits_0^{\frac{\pi}{4}}\left(\frac{\sin \theta+\cos \theta}{9+16 \sin 2 \theta}\right) d \theta$ is equal to :

A. 3 $ \log 4 $
B. 4 $ \log 3 $
C. 6 $ \log \frac{4}{3} $
D. 2 $ \log 3 $

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& I=80 \int_0^{\frac{\pi}{4}}\left(\frac{\sin \theta+\cos \theta}{9+16(2 \sin \theta \cdot \cos \theta)}\right) d \theta \\
& =80 \int_0^{\frac{\pi}{4}} \frac{\sin \theta+\cos \theta}{9-16(1-2 \sin \theta \cdot \cos \theta-1)} d \theta
\end{aligned}$$

$$\begin{aligned}
&=80 \int_0^{\frac{\pi}{4}} \frac{\sin \theta+\cos \theta}{9+16-16(\sin \theta-\cos \theta)^2} \mathrm{~d} \theta\\
&\text { Let } \sin \theta-\cos \theta=\mathrm{t}\\
&(\cos \theta+\sin \theta) \mathrm{d} \theta=\mathrm{dt}\\
&=80 \int_{-1}^0 \frac{\mathrm{dt}}{25-16 \mathrm{t}^2}\\
&=\frac{80}{16} \int_{-1}^0 \frac{\mathrm{dt}}{\left(\frac{5}{4}\right)^2-\mathrm{t}^2}\\
&\left.=\frac{5}{2\left(\frac{5}{4}\right)} \ln \left|\frac{\frac{5}{4}+t}{\frac{5}{4}-t}\right|\right]_{-1}^0\\
&=2 \ln (1)+4 \ln 3\\
&=4 \ln 3
\end{aligned}$$

</details>

---

### Q60. (JEE MAIN 2025 · medium)

Let $\mathrm{f}: \mathrm{R} \rightarrow \mathrm{R}$ be a twice differentiable function such that $f(2)=1$. If $\mathrm{F}(\mathrm{x})=\mathrm{x} f(\mathrm{x})$ for all $\mathrm{x} \in \mathrm{R}$, $\int\limits_0^2 x F^{\prime}(x) d x=6$ and $\int\limits_0^2 x^2 F^{\prime \prime}(x) d x=40$, then $F^{\prime}(2)+\int\limits_0^2 F(x) d x$ is equal to :

A. 13
B. 11
C. 9
D. 15

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \int_0^2 \mathrm{xF}^{\prime}(\mathrm{x}) \mathrm{dx}=6 \\
& =\left.\mathrm{xF}(\mathrm{x})\right|_0 ^2-\int_0^2 \mathrm{f}(\mathrm{x}) \mathrm{dx}=6 \\
& =2 \mathrm{~F}(2)-\int_0^2 \mathrm{xF}(\mathrm{x}) \mathrm{dx}=6[\therefore \mathrm{f}(2)=2 \mathrm{~F}(2)=2] \\
& \int_0^2 \mathrm{xF}(\mathrm{x}) \mathrm{dx}=-2 \quad \ldots(1) \\
& \Rightarrow \int_0^2 \mathrm{~F}(\mathrm{x}) \mathrm{dx}=-2\quad \ldots(2)
\end{aligned}\\
&\text { Also }\\
&\begin{aligned}
& \int_0^2 x^2 F^{\prime \prime}(x) d x=\left.x^2 F^{\prime}(x)\right|_0 ^2-2 \int_0^2 x F^{\prime}(x) d x=40 \\
& =4 F^{\prime}(2)-2 \times 6=40 \\
& F^{\prime}(2)=13 \\
& \therefore F^{\prime}(2)+\int_0^2 F(x)=13-2=11
\end{aligned}
\end{aligned}$$

</details>

---

### Q61. (JEE MAIN 2025 · medium)

Let $f$ be a real valued continuous function defined on the positive real axis such that $g(x)=\int\limits_0^x t f(t) d t$. If $g\left(x^3\right)=x^6+x^7$, then value of $\sum\limits_{r=1}^{15} f\left(r^3\right)$ is :

A. 270
B. 340
C. 310
D. 320

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& g(x)=x 2+x^{\frac{7}{3}} \\
& g^{\prime}(x)=2 x+\frac{7}{3} x^{\frac{4}{3}} \\
& f(x)=\frac{g^{\prime}(x)}{x} \\
& f(x)=2+\frac{7}{3} x^{\frac{1}{3}} \\
& f\left(r^3\right)=2+\frac{7 r}{3} \\
& \sum_{r=1}^{15}\left(1+\frac{7}{3} r\right)=310
\end{aligned}$$

</details>

---

### Q62. (JEE MAIN 2025 · medium)

If $\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}} \frac{96 x^2 \cos ^2 x}{\left(1+e^x\right)} \mathrm{d} x=\pi\left(\alpha \pi^2+\beta\right), \alpha, \beta \in \mathbb{Z}$, then $(\alpha+\beta)^2$ equals

A. 196
B. 100
C. 64
D. 144

**Answer:** B

<details><summary>Solution</summary>

$\int_\limits{-\frac{\pi}{2}}^{\frac{\pi}{2}} \frac{96 x^2 \cos ^2 x}{\left(1+e^x\right)} d x \quad$ (Apply King Property)

$$\begin{aligned}
& \int_0^{\frac{\pi}{2}} 96 x^2 \cos ^2 x=48 \int_0^{\frac{\pi}{2}} x^2(1+\cos 2 x) d x \\
& 48\left[\left(\frac{x^3}{3}\right)_0^{\pi / 2}+\int_0^{\frac{\pi}{2}} x_1^2 \cos _{I I} 2 x d x\right] \\
& \Rightarrow \text { On solving } \pi\left(2 \pi^2-12\right) \\
& \Rightarrow \alpha=2, \beta=-12 \\
& \Rightarrow(\alpha+\beta)^2=100
\end{aligned}$$

</details>

---

### Q63. (JEE MAIN 2025 · medium)

If $I(m, n)=\int_0^1 x^{m-1}(1-x)^{n-1} d x, m, n>0$, then $I(9,14)+I(10,13)$ is

A. $I(9,1)$
B. $I(1,13)$
C. $\mathrm{I}(19,27)$
D. $\mathrm{I}(9,13)$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{I}(\mathrm{~m}, \mathrm{~m})=\int_0^1 \mathrm{x}^{\mathrm{m}-1}(1-\mathrm{x})^{\mathrm{n}-1} \mathrm{dx} \\
& \text { Let } \mathrm{x}=\sin ^2 \theta \quad \mathrm{dx}=2 \sin \theta \cos \theta \mathrm{~d} \theta \\
& \mathrm{I}(\mathrm{~m}, \mathrm{n})=2 \int_0^{\pi / 2}(\sin \theta)^{2 \mathrm{~m}-1}(\cos \theta)^{2 \mathrm{n}-1} \mathrm{~d} \theta \\
& \mathrm{I}(9,14)+\mathrm{I}(10,13)=2 \int_0^{\pi / 2}(\sin \theta)^{17}(\cos \theta)^{27} \mathrm{~d} \theta \\
& +2 \int_0^{\pi / 2}(\sin \theta)^{19}(\cos \theta)^{25} \mathrm{~d} \theta \\
& =2 \int_0^{\pi / 2}(\sin \theta)^{17}(\cos \theta)^{25} \mathrm{~d} \theta \\
& =\mathrm{I}(9,13)
\end{aligned}$$

</details>

---

### Q64. (JEE MAIN 2025 · hard)

If $\mathrm{I}=\int_0^{\frac{\pi}{2}} \frac{\sin ^{\frac{3}{2}} x}{\sin ^{\frac{3}{2}} x+\cos ^{\frac{3}{2}} x} \mathrm{~d} x$, then $\int_0^{2I} \frac{x \sin x \cos x}{\sin ^4 x+\cos ^4 x} \mathrm{~d} x$ equals :

A. $\frac{\pi^2}{12}$
B. $\frac{\pi^2}{4}$
C. $\frac{\pi^2}{16}$
D. $\frac{\pi^2}{8}$

**Answer:** C

<details><summary>Solution</summary>

For I

Apply king ($\mathrm{P}-5$) and add

$$\begin{aligned}
& 2 I=\int_0^{\pi / 2} d x=\frac{\pi}{2} \Rightarrow I=\frac{\pi}{4} \\
& I_2=\int_0^{\pi / 2} \frac{x \sin x \cos x}{\sin ^4 x+\cos ^4 x} d x
\end{aligned}$$

Apply king and add

$$\begin{aligned}
& \mathrm{I}_2=\frac{\pi}{4} \int_0^{\pi / 2} \frac{\tan \mathrm{xsec}{ }^2 \mathrm{xdx}}{\tan ^4 \mathrm{x}+1} \\
& \text { put } \tan ^2 \mathrm{x}=\mathrm{t} \\
& \frac{\pi}{8} \int_0^{\infty} \frac{\mathrm{dt}}{\mathrm{t}^2+1} \\
& =\frac{\pi}{8} \cdot \frac{\pi}{2}=\frac{\pi^2}{16}
\end{aligned}$$

</details>

---

### Q65. (JEE MAIN 2025 · medium)

The value of $\int_{e^2}^{e^4} \frac{1}{x}\left(\frac{e^{\left(\left(\log _e x\right)^2+1\right)^{-1}}}{e^{\left(\left(\log _e x\right)^2+1\right)^{-1}}+e^{\left(\left(6-\log _e x\right)^2+1\right)^{-1}}}\right) d x$ is

A. 1
B. $\log_e2$
C. $e^2$
D. 2

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
&\text { Let } \ln \mathrm{x}=\mathrm{t} \Rightarrow \frac{\mathrm{dx}}{\mathrm{x}}=\mathrm{dt}\\
&\begin{aligned}
& I=\int_2^4 \frac{e^{\frac{1}{1+t^2}}}{e^{\frac{1}{1+t^2}}+e^{\frac{1}{1+(6-t)^2}}} d t \\
& I=\int_2^4 \frac{\frac{1}{e^{1+(6-t)^2}}}{\frac{1}{e^{1+(6-t)^2}}+e^{\frac{1}{1+t^2}}} d t \\
& 2 I=\int_2^4 d t=(t)_2^4=4-2=2 \\
& I=1
\end{aligned}
\end{aligned}$$

</details>

---

### Q66. (JEE MAIN 2025 · medium)

Let for $f(x)=7 \tan ^8 x+7 \tan ^6 x-3 \tan ^4 x-3 \tan ^2 x, \quad \mathrm{I}_1=\int_0^{\pi / 4} f(x) \mathrm{d} x$ and $\mathrm{I}_2=\int_0^{\pi / 4} x f(x) \mathrm{d} x$. Then $7 \mathrm{I}_1+12 \mathrm{I}_2$ is equal to :

A. 2$\pi$
B. 1
C. $\pi$
D. 2

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} f(x) & =7 \tan ^8 x+7 \tan ^6 x-3 \tan ^4 x-3 \tan ^2 x \\ & =7 \tan ^6 x\left(1+\tan ^2 x\right)-3 \tan ^2 x\left(1+\tan ^2 x\right) \\ & =\left(7 \tan ^6 x-3 \tan ^2 x\right)\left(1+\tan ^2 x\right) \\ & =\left(7 \tan ^6 x-3 \tan ^2 x\right) \sec ^2 x\end{aligned}$

$\begin{aligned} I_1= & \int_0^{\frac{\pi}{4}} f(x) d x=\int_0^{\frac{\pi}{4}}\left(7 \tan ^6 x-3 \tan ^2 x\right) \sec ^2 x d x \\ & =\left.\left(\frac{7 \tan ^7 x}{7}-\frac{3 \tan ^3 x}{3}\right)\right|_0 ^{\frac{\pi}{4}}=1-1=0\end{aligned}$

$\begin{aligned} I_2= & \int_0^{\frac{\pi}{4}} x f(x) d x=\int_0^{\frac{\pi}{4}} x\left(7 \tan ^6 x-3 \tan ^2 x\right) \sec ^2 x d x \\ & =\left.x\left(\tan ^7 x-\tan ^3 x\right)\right|_0 ^{\frac{\pi}{4}}-\int_0^{\frac{\pi}{4}} 1 \cdot\left(\tan ^7 x-\tan ^3 x\right) d x \\ & =0-\int_0^{\frac{\pi}{4}} \tan ^3 x\left(\tan ^2 x-1\right)\left(\tan ^2 x+1\right) d x\end{aligned}$

$$ \begin{aligned} & =\int_0^{\frac{\pi}{4}}\left(\tan ^3 x-\tan ^5 x\right) \sec ^2 x d x=\frac{\tan ^4 x}{4}-\left.\frac{\tan ^6 x}{6}\right|_0 ^{\frac{\pi}{4}} \\ & =\frac{1}{12} \end{aligned} $$

Hence $7 I_1+12 I_2=1$

</details>

---

### Q67. (JEE MAIN 2025 · medium)

Let [.] denote the greatest integer function. If $\int_\limits0^{e^3}\left[\frac{1}{e^{x-1}}\right] d x=\alpha-\log _e 2$, then $\alpha^3$ is equal to _________.


**Answer:** 8

<details><summary>Solution</summary>

To solve this, we start by evaluating the integral:

$  I = \int_0^{e^3} \left[ \frac{1}{e^{x-1}} \right] \, dx  $

The greatest integer function $[\cdot]$ returns the largest integer less than or equal to the input value. Here's how we can approach the problem:

**Determine the function inside the integral**:  

$\frac{1}{e^{x-1}} = e^{1-x}$.

**Identifying the intervals**:

When $e^{1-x} \geq 2$, which simplifies to $x \leq 1 - \ln 2$, we have $\left[e^{1-x}\right] = 2$.

When $1 \leq e^{1-x} When $0 \leq e^{1-x}  1$, thus $\left[e^{1-x}\right] = 0$ from $x = 1$ to $x = e^3$.

**Evaluate the integral on these intervals**:

$    \int_0^{1-\ln 2} 2 \, dx = 2(1-\ln 2)    $ 

$    \int_{1-\ln 2}^1 1 \, dx = 1 - (1 - \ln 2) = \ln 2    $ 

$    \int_1^{e^3} 0 \, dx = 0    $

**Combine these results**:

$    I = 2(1-\ln 2) + \ln 2 + 0 = 2 - \ln 2    $

Thus, we are given that:

$  \alpha - \ln 2 = 2 - \ln 2 $

This implies that:

$  \alpha = 2 $

Therefore, $\alpha^3 = 2^3 = 8$.

</details>

---

### Q68. (JEE MAIN 2025 · hard)

If $ 24 \int\limits_0^{\frac{\pi}{4}} \bigg[\sin \left| 4x - \frac{\pi}{12} \right| + [2 \sin x] \bigg] dx = 2\pi + \alpha $, where $[\cdot]$ denotes the greatest integer function, then $\alpha$ is equal to ________.


**Answer:** 12

<details><summary>Solution</summary>

$$\begin{aligned}
= & 24 \int_0^{\frac{\pi}{48}}-\sin \left(4 \mathrm{x}-\frac{\pi}{12}\right)+\int_{\pi / 48}^{\pi / 4} \sin \left(4 \mathrm{x}-\frac{\pi}{12}\right) \\
& +\int_0^{\frac{\pi}{6}}[0] \mathrm{dx}+\int_{\pi / 6}^{\pi / 4}[2 \sin \mathrm{x}] \mathrm{dx}
\end{aligned}$$

$$\begin{aligned}
& =24\left[\frac{\left(1-\cos \frac{\pi}{12}\right)}{4}-\frac{\left(-\cos \frac{\pi}{12}-1\right)}{4}\right]+\frac{\pi}{4}-\frac{\pi}{6} \\
& =24\left(\frac{1}{2}+\frac{\pi}{12}\right)=2 \pi+12 \\
& \alpha=12
\end{aligned}$$

</details>

---

### Q69. (JEE MAIN 2025 · hard)

If $\lim\limits _{t \rightarrow 0}\left(\int\limits_0^1(3 x+5)^t d x\right)^{\frac{1}{t}}=\frac{\alpha}{5 e}\left(\frac{8}{5}\right)^{\frac{2}{3}}$, then $\alpha$ is equal to ________________.


**Answer:** 64

<details><summary>Solution</summary>

$1^{\infty}$ form

Now $\mathrm{L}=\mathrm{e}^{\mathrm{t} \rightarrow 0} \frac{1}{\mathrm{t}}\left(\left.\frac{(3 \mathrm{x}+5)^{\mathrm{t}+1}}{3(\mathrm{t}+1)}\right|_0 ^1-1\right)$

$$\begin{aligned}
& =e^{t \rightarrow 0} \frac{8^{t+1}-5^{t+1}-3 t-3}{3 t(t+1)} \\
& =e \frac{8 \ln 8-5 \ln 5-3}{3} \\
& =\left(\frac{8}{5}\right)^{2 / 3}\left(\frac{64}{5}\right)=\frac{\alpha}{5 \mathrm{e}}\left(\frac{8}{5}\right)^{2 / 3}
\end{aligned}$$

On comparing

$$\alpha=64$$

</details>

---

### Q70. (JEE MAIN 2025 · hard)

Let $f:(0, \infty) \rightarrow \mathbf{R}$ be a twice differentiable function. If for some $a\ne 0, \int\limits_0^1 f(\lambda x) \mathrm{d} \mathrm{\lambda}=a f(x), f(1)=1$ and $f(16)=\frac{1}{8}$, then $16-f^{\prime}\left(\frac{1}{16}\right)$ is equal to __________.


**Answer:** 112

<details><summary>Solution</summary>

$$\begin{aligned}
& \int_0^1 \mathrm{f}(\lambda \mathrm{x}) \mathrm{d} \lambda=\mathrm{af}(\mathrm{x}) \\
& \lambda \mathrm{x}=\mathrm{t} \\
& \mathrm{~d} \lambda=\frac{1}{\mathrm{x}} \mathrm{dt} \\
& \frac{1}{\mathrm{x}} \int_0^{\mathrm{x}} \mathrm{f}(\mathrm{t}) \mathrm{dt}=\mathrm{af}(\mathrm{x}) \\
& \int_0^{\mathrm{x}} \mathrm{f}(\mathrm{t}) \mathrm{dt}=\mathrm{axf}(\mathrm{x}) \\
& \mathrm{f}(\mathrm{x})=\mathrm{a}\left(\mathrm{x} \mathrm{f}^{\prime}(\mathrm{x})+\mathrm{f}(\mathrm{x})\right) \\
& (1-\mathrm{a}) \mathrm{f}(\mathrm{x})=\mathrm{a} \cdot \mathrm{x} \mathrm{f}^{\prime}(\mathrm{x}) \\
& \frac{\mathrm{f}^{\prime}(\mathrm{x})}{\mathrm{f}(\mathrm{x})}=\frac{(1-\mathrm{a})}{\mathrm{a}} \frac{1}{\mathrm{x}} \\
& \ell \operatorname{lnf}(\mathrm{x})=\frac{1-\mathrm{a}}{\mathrm{a}} \ell \mathrm{n} \mathrm{x}+\mathrm{c} \\
& \mathrm{x}=1, \mathrm{f}(1)=1 \Rightarrow \mathrm{c}=0 \\
& \mathrm{x}=16, \mathrm{f}(16)=\frac{1}{8}
\end{aligned}$$

$$\begin{aligned}
& \frac{1}{8}=(16)^{\frac{1-a}{a}} \Rightarrow-3=\frac{4-4 a}{a} \Rightarrow \mathrm{a}=4 \\
& \mathrm{f}(\mathrm{x})=\mathrm{x}^{-\frac{3}{4}} \\
& \mathrm{f}^{\prime}(\mathrm{x})=-\frac{3}{4} \mathrm{x}^{-\frac{7}{4}} \\
& \therefore \quad 16-\mathrm{f}^{\prime}\left(\frac{1}{16}\right) \\
& =16-\left(-\frac{3}{4}\left(2^{-4}\right)^{-7 / 4}\right) \\
& =16+96=112
\end{aligned}$$

</details>

---

### Q71. (JEE ADVANCED 2025 · hard)

If

$$ \alpha=\int\limits_{\frac{1}{2}}^2 \frac{\tan ^{-1} x}{2 x^2-3 x+2} d x $$

then the value of $\sqrt{7} \tan \left(\frac{2 \alpha \sqrt{7}}{\pi}\right)$ is _________.

(Here, the inverse trigonometric function $\tan ^{-1} x$ assumes values in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.)


**Answer:** 21

<details><summary>Solution</summary>

$$ \begin{aligned} & \alpha=\int_{\frac{1}{2}}^2 \frac{\tan ^{-1} x}{2 x^2-3 x+2} d x ........(i) \\ & \text { Let } x=\frac{1}{t} \\ & \qquad d x=-\frac{1}{t^2} d t \\ & \alpha=\int_2^{\frac{1}{2}} \frac{\tan ^{-1}\left(\frac{1}{t}\right)}{\frac{2}{t^2}-\frac{3}{t}+2}\left(\frac{-1}{t^2}\right) d t \end{aligned} $$

$$ \begin{aligned} & \alpha=\int_2^{\frac{1}{2}} \frac{\tan ^{-1}\left(\frac{1}{t}\right)}{\frac{2}{t^2}-\frac{3}{t}+2}\left(\frac{-1}{t^2}\right) d t \\ & \alpha=\int_{\frac{1}{2}}^2 \frac{\cot ^{-1} t}{2 t^2-3 t+2} d t .......(ii) \end{aligned} $$

Now by (i) + (ii)

$$ \begin{aligned} & 2 \alpha=\int_{\frac{1}{2}}^2 \frac{\frac{\pi}{2}}{2 x^2-3 x+2} d x \\ & \alpha=\frac{\pi}{8} \int_{\frac{1}{2}}^2 \frac{d x}{x^2-\frac{3 x}{2}+1} \\ & \alpha=\frac{\pi}{8} \int_{\frac{1}{2}}^2 \frac{d x}{\left(x-\frac{3}{4}\right)^2+\frac{7}{16}} \\ & \alpha=\frac{\pi}{8 \times \frac{\sqrt{7}}{4}}\left[\tan ^{-1}\left(\frac{x-\frac{3}{4}}{\frac{\sqrt{7}}{4}}\right)\right]_{\frac{1}{2}}^2 \end{aligned} $$

$\begin{aligned} & \alpha=\frac{\pi}{2 \sqrt{7}}\left[\tan ^{-1} \frac{4 x-3}{\sqrt{7}}\right]_{\frac{1}{2}}^2 \\ & \alpha=\frac{\pi}{2 \sqrt{7}}\left[\tan ^{-1} \frac{5}{\sqrt{7}}-\tan ^{-1}\left(-\frac{1}{\sqrt{7}}\right)\right] \\ & \alpha=\frac{\pi}{2 \sqrt{7}} \tan ^{-1} \frac{\left(\frac{5}{\sqrt{7}}+\frac{1}{\sqrt{7}}\right)}{1-\frac{5}{7}} \\ & \alpha=\frac{\pi}{2 \sqrt{7}} \tan ^{-1}(3 \sqrt{7}) \end{aligned}$

Now $\sqrt{7} \tan \left(\frac{2 \sqrt{7} \alpha}{\pi}\right)$

$$ \begin{aligned} & \sqrt{7} \times \tan \left(\tan ^{-1}(3 \sqrt{7})\right) \\ & \sqrt{7} \times 3 \sqrt{7} \\ & =21 \end{aligned} $$

</details>

---

### Q72. (JEE MAIN 2024 · medium)

Let $$\int \frac{2-\tan x}{3+\tan x} \mathrm{~d} x=\frac{1}{2}\left(\alpha x+\log _e|\beta \sin x+\gamma \cos x|\right)+C$$, where $$C$$ is the constant of integration. Then $$\alpha+\frac{\gamma}{\beta}$$ is equal to :

A. 3
B. 7
C. 1
D. 4

**Answer:** D

<details><summary>Solution</summary>

$$I=\int \frac{2-\tan x}{3+\tan x} d x=\int \frac{2 \cos x-\sin x}{3 \cos x+\sin x} d x$$

Put, $$2 \cos x-\sin x=a(-3 \sin x+\cos x)+ b(3 \cos x+\sin x)$$

$$\begin{aligned}
& a+3 b=2 \quad \text{.... (i)}\\
& -3 a+b=-1 \quad \text{.... (ii)}
\end{aligned}$$

From equation (i) and (ii) $$a=b=\frac{1}{2}$$

$$I=\frac{1}{2} \int \frac{-3 \sin x+\cos x}{3 \cos x+\sin x} d x+\frac{1}{2} \int \frac{3 \cos x+\sin x}{3 \cos x+\sin x} d x$$

$$I=\frac{1}{2} \ln |3 \cos x+\sin x|+\frac{1}{2} x= \frac{1}{2}(d x+\log |\beta \sin x+\gamma \cos x|)$$

On comparing, we get

$$I=\frac{1}{2} \ln |3 \cos x+\sin x|+\frac{1}{2} x=\frac{1}{2}(d x+\log |\beta \sin x+\gamma \cos x|)$$

On comparing, we get

$$\begin{aligned}
& \Rightarrow \frac{1}{2}(x+\log (|3 \cos x+\sin x|))= \\
& \qquad \frac{1}{2}(d x+\log |\beta \sin x+\gamma \cos x|)
\end{aligned}$$

$$\begin{aligned}
& \alpha=1, \beta=1, \gamma=3 \\
& \alpha+\frac{\gamma}{\beta}=1+\frac{3}{1}=4
\end{aligned}$$

</details>

---

### Q73. (JEE MAIN 2024 · medium)

Let $$I(x)=\int \frac{6}{\sin ^2 x(1-\cot x)^2} d x$$. If $$I(0)=3$$, then $$I\left(\frac{\pi}{12}\right)$$ is equal to

A. $$\sqrt3$$
B. $$2\sqrt3$$
C. $$6\sqrt3$$
D. $$3\sqrt3$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& I(x)=\int \frac{6}{\sin ^2 x(1-\cot x)^2} d x \\
& I(x)=\int \frac{6}{(\sin x-\cos x)^2} d x \\
& =\int \frac{6 \sec ^2 x}{(\tan x-1)^2} d x
\end{aligned}$$

$$\begin{aligned}
& \text { Let } \tan x=t \Rightarrow \sec ^2 x d x=d t \\
& =\int \frac{6 d t}{(t-1)^2} \\
& =-\frac{6}{(t-1)}+c \\
& =\frac{-6}{(\tan x-1)}+c \\
& I(x)=\frac{6}{1-\tan x}+c \\
& I(0)=3 \\
& \frac{6}{1-\tan 0}+c=3 \\
& c=-3
\end{aligned}$$

$$\begin{aligned}
I(x) & =\frac{6}{1-\tan x}-3 \\
I\left(\frac{\pi}{12}\right) & =\frac{6}{1-\tan \left(\frac{\pi}{12}\right)}-3 \\
& =\frac{6}{1-(2-\sqrt{3})}-3 \\
& =\frac{6}{\sqrt{3}-1}-3 \\
& =\frac{6-3 \sqrt{3}+3}{\sqrt{3}-1} \\
& =\frac{9-3 \sqrt{3}}{\sqrt{3}-1} \\
& =\frac{3 \sqrt{3}(\sqrt{3}-1)}{\sqrt{3}-1} \\
& =3 \sqrt{3}
\end{aligned}$$

</details>

---

### Q74. (JEE MAIN 2024 · medium)

If $$\int \frac{1}{\mathrm{a}^2 \sin ^2 x+\mathrm{b}^2 \cos ^2 x} \mathrm{~d} x=\frac{1}{12} \tan ^{-1}(3 \tan x)+$$ constant, then the maximum value of $$\mathrm{a} \sin x+\mathrm{b} \cos x$$, is :

A. $$\sqrt{41}$$
B. $$\sqrt{39}$$
C. $$\sqrt{40}$$
D. $$\sqrt{42}$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \int \frac{1}{a^2 \sin ^2 x+b^2 \cos ^2 x} d x=\frac{1}{12} \tan ^{-1}(3 \tan x)+c \\
& I=\int \frac{\sec ^2 x}{b^2+a^2 \tan ^2 x} d x \\
& \tan x=t \\
& \Rightarrow \sec ^2 x d x=d t \\
& I=\int \frac{d t}{b^2+a^2 t^2} \\
& =\frac{1}{b a} \tan ^{-1}\left(\frac{a t}{b}\right)+c \\
& I=\frac{1}{a b} \tan ^{-1}\left(\frac{a}{b} \tan x\right)+c \\
& \Rightarrow a b=12 \text { and } \frac{a}{b}=3\\
& \Rightarrow a^2=36 \text { and } b^2=4\\
& \Rightarrow \text { Maximum value of } a \sin x+b \cos x \text { is } \sqrt{a^2+b^2}
\end{aligned}$$

$$\quad=\sqrt{36+4}$$

$$\quad=\sqrt{40}$$

</details>

---

### Q75. (JEE MAIN 2024 · hard)

If $$\int \frac{\sin ^{\frac{3}{2}} x+\cos ^{\frac{3}{2}} x}{\sqrt{\sin ^3 x \cos ^3 x \sin (x-\theta)}} d x=A \sqrt{\cos \theta \tan x-\sin \theta}+B \sqrt{\cos \theta-\sin \theta \cot x}+C$$, where $$C$$ is the integration constant, then $$A B$$ is equal to

A. $$2 \sec \theta$$
B. $$8 \operatorname{cosec}(2 \theta)$$
C. $$4 \operatorname{cosec}(2 \theta)$$
D. $$4 \sec \theta$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \text {} \int \frac{\sin ^{\frac{3}{2}} x+\cos ^{\frac{3}{2}} x}{\sqrt{\sin ^3 x \cos ^3 x \sin (x-\theta)}} d x \\
& I=\int \frac{\sin ^{\frac{3}{2}} x+\cos ^{\frac{3}{2}} x}{\sqrt{\sin ^3 x \cos ^3 x(\sin x \cos \theta-\cos x \sin \theta)}} d x \\
& =\int \frac{\sin ^{\frac{3}{2}} x}{\sin ^{\frac{3}{2}} x \cos ^2 x \sqrt{\tan x \cos \theta-\sin \theta}} d x+\int \frac{\cos ^{\frac{3}{2}} x}{\sin ^2 x \cos ^{\frac{3}{2}} x \sqrt{\cos \theta-\cot x \sin \theta}} d x= \\
& \int \frac{\sec ^2 x}{\sqrt{\tan x \cos \theta-\sin \theta}} d x+\int \frac{\operatorname{cosec}^2 x}{\sqrt{\cos \theta-\cot x \sin \theta}} d x \\
&
\end{aligned}$$

$$\mathrm{I}=\mathrm{I}_1+\mathrm{I}_2$$ ...... {Let}

For $$\mathrm{I}_1$$, let $$\tan \mathrm{x} \cos \theta-\sin \theta=\mathrm{t}^2$$

$$\sec ^2 x d x=\frac{2 t d t}{\cos \theta}$$

For $$\mathrm{I}_2$$, let $$\cos \theta-\cot \mathrm{x} \sin \theta=\mathrm{z}^2$$

$$\operatorname{cosec}^2 x d x=\frac{2 z d z}{\sin \theta}$$

$$\begin{aligned}
& I=I_1+I_2 \\
& =\int \frac{2 t d t}{\cos \theta t}+\int \frac{2 z d z}{\sin \theta z} \\
& =\frac{2 t}{\cos \theta}+\frac{2 z}{\sin \theta} \\
& =2 \sec \theta \sqrt{\tan x \cos \theta-\sin \theta}+2 \operatorname{cosec} \theta \sqrt{\cos \theta-\cot x \sin \theta} \\
& \text { Comparing } \\
& \quad A B=8 \operatorname{cosec} 2 \theta
\end{aligned}$$

</details>

---

### Q76. (JEE MAIN 2024 · medium)

For $$x \in\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$$, if $$y(x)=\int \frac{\operatorname{cosec} x+\sin x}{\operatorname{cosec} x \sec x+\tan x \sin ^2 x} d x$$, and $$\lim _\limits{x \rightarrow\left(\frac{\pi}{2}\right)^{-}} y(x)=0$$ then $$y\left(\frac{\pi}{4}\right)$$ is equal to

A. $$-\frac{1}{\sqrt{2}} \tan ^{-1}\left(\frac{1}{\sqrt{2}}\right)$$
B. $$\tan ^{-1}\left(\frac{1}{\sqrt{2}}\right)$$
C. $$\frac{1}{2} \tan ^{-1}\left(\frac{1}{\sqrt{2}}\right)$$
D. $$\frac{1}{\sqrt{2}} \tan ^{-1}\left(-\frac{1}{2}\right)$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& y(x)=\int \frac{\left(1+\sin ^2 x\right) \cos x}{1+\sin ^4 x} d x \\
& \text { Put } \sin x=t \\
& =\int \frac{1+t^2}{t^4+1} d t=\frac{1}{\sqrt{2}} \tan ^{-1} \frac{\left(t-\frac{1}{t}\right)}{\sqrt{2}}+C \\
& x=\frac{\pi}{2}, t=1 \quad \therefore C=0 \\
& y\left(\frac{\pi}{4}\right)=\frac{1}{\sqrt{2}} \tan ^{-1}\left(-\frac{1}{2}\right)
\end{aligned}$$

</details>

---

### Q77. (JEE MAIN 2024 · medium)

$$\text { The integral } \int \frac{\left(x^8-x^2\right) \mathrm{d} x}{\left(x^{12}+3 x^6+1\right) \tan ^{-1}\left(x^3+\frac{1}{x^3}\right)} \text { is equal to : }$$

A. $$\log _{\mathrm{e}}\left(\left|\tan ^{-1}\left(x^3+\frac{1}{x^3}\right)\right|\right)^{1 / 3}+\mathrm{C}$$
B. $$\log _{\mathrm{e}}\left(\left|\tan ^{-1}\left(x^3+\frac{1}{x^3}\right)\right|\right)+\mathrm{C}$$
C. $$\log _{\mathrm{e}}\left(\left|\tan ^{-1}\left(x^3+\frac{1}{x^3}\right)\right|\right)^{1 / 2}+\mathrm{C}$$
D. $$\log _{\mathrm{e}}\left(\left|\tan ^{-1}\left(x^3+\frac{1}{x^3}\right)\right|\right)^3+\mathrm{C}$$

**Answer:** A

<details><summary>Solution</summary>

$$I=\int \frac{x^8-x^2}{\left(x^{12}+3 x^6+1\right) \tan ^{-1}\left(x^3+\frac{1}{x^3}\right)} d x$$

$$\begin{aligned}
& \text { Let } \tan ^{-1}\left(x^3+\frac{1}{x^3}\right)=t \\
& \Rightarrow \frac{1}{1+\left(x^3+\frac{1}{x^3}\right)^2} \cdot\left(3 x^2-\frac{3}{x^4}\right) d x=d t \\
& \Rightarrow \frac{x^6}{x^{12}+3 x^6+1} \cdot \frac{3 x^6-3}{x^4} d x=d t \\
& I=\frac{1}{3} \int \frac{d t}{t}=\frac{1}{3} \ln |t|+C \\
& I=\frac{1}{3} \ln \left|\tan ^{-1}\left(x^3+\frac{1}{x^3}\right)\right|+C \\
& I=\ln \left|\tan ^{-1}\left(x^3+\frac{1}{x^3}\right)\right|^{1 / 3}+C
\end{aligned}$$

Hence option (1) is correct.

</details>

---

### Q78. (JEE MAIN 2024 · medium)

If $$\int \frac{1}{\sqrt[5]{(x-1)^4(x+3)^6}} \mathrm{~d} x=\mathrm{A}\left(\frac{\alpha x-1}{\beta x+3}\right)^B+\mathrm{C}$$, where $$\mathrm{C}$$ is the constant of integration, then the value of $$\alpha+\beta+20 \mathrm{AB}$$ is _________.


**Answer:** 7

<details><summary>Solution</summary>

$$\begin{aligned}
& I=\int \frac{1}{\sqrt[5]{(x-1)^4(x+3)^6}} d x \\
& \frac{x+3}{x-1}=t \Rightarrow d x=\frac{-4}{(t-1)^2} d t \Rightarrow x=\left(\frac{3+t}{t-1}\right) \\
& \Rightarrow(x-1)^4(x+3)^6=(x-1)^5(x+3)^5\left(\frac{x+3}{x-1}\right) \\
& I=\int \frac{\frac{-4}{(t-1)^2} d t}{t^{1 / 5}\left(\frac{3+t}{t-1}-1\right)\left(\frac{3+t}{t-3}+3\right)} \\
& I=\int \frac{-4 d t}{t^{1 / 5}(16 t)}=\frac{5}{4}\left(\frac{x-1}{x+3}\right)^{1 / 5}+c
\end{aligned}$$

Comparing,

$$\begin{aligned}
& \Rightarrow A=\frac{5}{4}, B=\frac{1}{5}, \alpha=1, \beta=1 \\
& \Rightarrow \alpha+\beta+20 A B=1+1+20 \times \frac{5}{4} \times \frac{1}{5}=7
\end{aligned}$$

</details>

---

### Q79. (JEE MAIN 2024 · medium)

If $$\int \operatorname{cosec}^5 x d x=\alpha \cot x \operatorname{cosec} x\left(\operatorname{cosec}^2 x+\frac{3}{2}\right)+\beta \log _x\left|\tan \frac{x}{2}\right|+\mathrm{C}$$
where $$\alpha, \beta \in \mathbb{R}$$ and $$\mathrm{C}$$ is the constant of integration, then the value of $$8(\alpha+\beta)$$ equals _________.


**Answer:** 1

<details><summary>Solution</summary>

$$\begin{aligned}
& I=\int(\operatorname{cosec} x)^5 d x=\int(\operatorname{cosec} x)^3(\operatorname{cosec} x)^2 d x \\
& =(\operatorname{cosec} x)^3 \int \operatorname{cosec}^2 x d x- \\
& \int\left(\frac{d}{d x}(\operatorname{cosec} x)^3 \int \operatorname{cosec}^2 x d x\right) d x
\end{aligned}$$

$$\begin{aligned}
& =-\cot x(\operatorname{cosec} x)^3-\int 3 \operatorname{cosec}^2 x \cdot(-\operatorname{cosec} x \cot x)(-\cot x) d x \\
& =-\cot x(\operatorname{cosec} x)^3-\int 3 \operatorname{cosec}^3 x \cot ^2 x d x \\
& =-\cot x(\operatorname{cosec} x)^3-3 \int(\operatorname{cosec} x)^3\left(\operatorname{cosec}^2 x-1\right) d x \\
& I=-\cot x(\operatorname{cosec} x)^3-3 I+3 \int(\operatorname{cosec} x)^3 d x \\
& 4 I=-\cot x(\operatorname{cosec} x)^3+3 \int(\operatorname{cosec} x)^3 d x \\
& =-\cot x(\operatorname{cosec} x)^3+3 I_1 \\
& I_1=\int \operatorname{cosec} x \cdot \operatorname{cosec}^2 x d x=\operatorname{cosec} x(-\cot x)- \\
& \qquad \int(-\operatorname{cosec} x \cot x)(-\cot x) d x
\end{aligned}$$

$$\begin{aligned}
& I_1=-\operatorname{cosec} x \cot x-\int \operatorname{cosec} x\left(\operatorname{cosec}^2 x-1\right) d x \\
& I_1=-\operatorname{cosec} x \cot x-I+\int \operatorname{cosec} x d x \\
& 2 l_1=-\operatorname{cosec} x \cot x+\ln \left|\tan \frac{x}{2}\right| \\
& \Rightarrow \quad 4 l=-\cot x(\operatorname{cosec} x)^3-\frac{3}{2} \operatorname{cosec} x \cot x  +\frac{3}{2} \ln \left|\tan \frac{x}{2}\right|+C
\end{aligned}$$

$$\begin{aligned}
& I=-\frac{1}{4} \operatorname{cosec} x \cot x\left(\operatorname{cosec}^2 x+\frac{3}{2}\right)+\frac{3}{8} \ln \left|\tan \frac{x}{2}\right|+C \\
& \Rightarrow \alpha=-\frac{1}{4}, \beta=\frac{3}{8} \Rightarrow 8(\alpha+\beta)=1
\end{aligned}$$

</details>

---

### Q80. (JEE MAIN 2024 · easy)

The integral $$\int_\limits{1 / 4}^{3 / 4} \cos \left(2 \cot ^{-1} \sqrt{\frac{1-x}{1+x}}\right) d x$$ is equal to

A. $$-1/2$$
B. $$-1/4$$
C. 1/4
D. 1/2

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \int_\limits{\frac{1}{4}}^{\frac{3}{4}} \cos \left(2 \cot ^{-1} \sqrt{\frac{1-x}{1+x}}\right) d x \\
& x=\cos 2 \theta \\
& \Rightarrow d x=(-2 \sin 2 \theta \mathrm{d} \theta)
\end{aligned}$$

Take limit as $$\alpha$$ and $$\beta$$

$$\begin{aligned}
& -2 \int_\limits\alpha^\beta \cos 2 \theta \cdot \sin 2 \theta d \theta \\
& =\int_\limits\alpha^\beta \sin 4 \theta d \theta \\
& =\left.\frac{-\cos 4 \theta}{4}\right|_\alpha ^\beta \\
& =-\left.\frac{1}{4}\left(2 \cdot\left(x^2\right)-1\right)\right|_{1 / 4} ^{3 / 4} \\
& =-\left.\frac{1}{4}\left(2 x^2-1\right)\right|_{1 / 4} ^{3 / 4} \\
& =-\frac{1}{4}\left(\frac{18}{16}-1-\frac{2}{16}+1\right) \\
& =-\frac{1}{4}
\end{aligned}$$

</details>

---

### Q81. (JEE MAIN 2024 · medium)

$$\lim _\limits{x \rightarrow \frac{\pi}{2}}\left(\frac{\int_{x^3}^{(\pi / 2)^3}\left(\sin \left(2 t^{1 / 3}\right)+\cos \left(t^{1 / 3}\right)\right) d t}{\left(x-\frac{\pi}{2}\right)^2}\right)$$ is equal to

A. $$\frac{3 \pi^2}{2}$$
B. $$\frac{9 \pi^2}{8}$$
C. $$\frac{5 \pi^2}{9}$$
D. $$\frac{11 \pi^2}{10}$$

**Answer:** B

<details><summary>Solution</summary>

$$\lim _\limits{x \rightarrow \frac{\pi}{2}}\left(\frac{\int_{x^3}^{(\pi / 2)^3}\left(\sin \left(2 t^{1 / 3}\right)+\cos \left(t^{1 / 3}\right)\right) d t}{\left(x-\frac{\pi}{2}\right)^2}\right)$$

Using Newton Leibniz theorem

$$\begin{aligned}
& =\lim _\limits{x \rightarrow \frac{\pi}{2}}\left[\frac{\sin \left(2 \times \frac{\pi}{2}\right) \cdot 0-\sin (2 x) \cdot 3 x^2+\left(\cos \frac{\pi}{2}\right) \cdot 0-\cos x \cdot 3 x^2}{2\left(x-\frac{\pi}{2}\right)}\right] \\
& =\lim _\limits w{x \rightarrow \frac{\pi}{2}} \frac{-3 x^2 \sin 2 x-3 x^2 \cos x}{2\left(x-\frac{\pi}{2}\right)}\left(\frac{0}{0}\right) \text { form } \\
& =\lim _\limits{x \rightarrow \frac{\pi}{2}}\left[\frac{-6 x \sin 2 x-6 x^2 \cos 2 x-6 x \cos x+3 x^2 \sin x}{2}\right] \\
& =\frac{6 \times \frac{\pi^2}{4}+3 \times \frac{\pi^2}{4}}{2} \\
& =\frac{9 \pi^2}{8}
\end{aligned}$$

</details>

---

### Q82. (JEE MAIN 2024 · medium)

The value of the integral $$\int_\limits{-1}^2 \log _e\left(x+\sqrt{x^2+1}\right) d x$$ is

A. $$\sqrt{5}-\sqrt{2}+\log _e\left(\frac{7+4 \sqrt{5}}{1+\sqrt{2}}\right)$$
B. $$\sqrt{2}-\sqrt{5}+\log _e\left(\frac{7+4 \sqrt{5}}{1+\sqrt{2}}\right)$$
C. $$\sqrt{5}-\sqrt{2}+\log _e\left(\frac{9+4 \sqrt{5}}{1+\sqrt{2}}\right)$$
D. $$\sqrt{2}-\sqrt{5}+\log _e\left(\frac{9+4 \sqrt{5}}{1+\sqrt{2}}\right)$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \int_\limits{-1}^2 \log _e\left(x+\sqrt{x^2+1}\right) d x \\
& =\left[x \log _e\left(x+\sqrt{x^2+1}\right)\right]_{-1}^2-\int_\limits{-1}^2 \frac{x}{\left(x+\sqrt{x^2+1}\right)}\left(1+\frac{x}{\sqrt{x^2+1}}\right) d x \\
& =2 \log _2(2+\sqrt{5})+\log _e(\sqrt{2}-1)-\int_\limits{-1}^2 \frac{x}{\sqrt{x^2+1}} d x \\
& =\log _e\left[(2+\sqrt{5})^2(\sqrt{2}-1)\right]-\left[\sqrt{x^2+1}\right]_{-1}^2 \\
& =\log _e\left[\frac{9+4 \sqrt{5}}{1+\sqrt{2}}\right]-\sqrt{5}+\sqrt{2} \\
& =\sqrt{2}-\sqrt{5}+\log _e\left[\frac{9+4 \sqrt{5}}{1+\sqrt{2}}\right]
\end{aligned}$$

</details>

---

### Q83. (JEE MAIN 2024 · medium)

Let $$\int_\limits\alpha^{\log _e 4} \frac{\mathrm{d} x}{\sqrt{\mathrm{e}^x-1}}=\frac{\pi}{6}$$. Then $$\mathrm{e}^\alpha$$ and $$\mathrm{e}^{-\alpha}$$ are the roots of the equation :

A. $$2 x^2-5 x+2=0$$
B. $$x^2-2 x-8=0$$
C. $$2 x^2-5 x-2=0$$
D. $$x^2+2 x-8=0$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Let } \sqrt{e^x-1}=t \\
& e^x-1=t^2 \\
& e^x=1+t^2 \\
& e^x=0+2 t-\frac{d t}{d x} \\
& \frac{d t}{d x}=\frac{e^x}{2 t}=\frac{t^2+1}{2 t} \\
& I=\int \frac{2 t}{t\left(1+t^2\right)} d t=2 \tan ^{-1} t \\
& \Rightarrow \quad I=\int_\limits\alpha^{\log ^4} \frac{d x}{\sqrt{e^x-1}} \\
& I=\left.2 \tan ^{-1} \sqrt{e^x-1}\right|_\alpha ^{\log 4} \\
& =2\left(\tan ^{-1} \sqrt{3}-\tan ^{-1} \sqrt{e^\alpha-1}\right)=\frac{\pi}{6} \\
& \Rightarrow \frac{\pi}{3}-\tan ^{-1}\left(\sqrt{e^\alpha-1}\right)=\frac{\pi}{12} \\
& \tan ^{-1}\left(\sqrt{e^\alpha-1}\right)=\frac{\pi}{4} \\
& \Rightarrow e^\alpha-1=1 \\
& e^\alpha=2 \Rightarrow e^{-\alpha}=\frac{1}{2}
\end{aligned}$$

$$\therefore \quad$$ Quadratic equation whose roots are $$e^a$$ & $$e^{-\alpha}$$ is

$$\begin{aligned}
& x^2-\left(e^\alpha+e^{-\alpha}\right) x+e^\alpha \times e^{-\alpha}=0 \\
& x^2-\left(2+\frac{1}{2}\right) x+1=0 \\
& 2 x^2-5 x+2=0
\end{aligned}$$

</details>

---

### Q84. (JEE MAIN 2024 · medium)

The value of $$k \in \mathbb{N}$$ for which the integral $$I_n=\int_0^1\left(1-x^k\right)^n d x, n \in \mathbb{N}$$, satisfies $$147 I_{20}=148 I_{21}$$ is

A. 8
B. 14
C. 7
D. 10

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& I(21)=\int_\limits0^1\left(1-x^k\right)^{21} d x \\
& =\int_\limits0^1\left(1-x^k\right)\left(1-x^k\right)^{20} d x \\
& =\int_\limits0^1\left(1-x^k\right)^{20} d x-\int_0 x^k\left(1-x^k\right)^{20} d x \\
& I(21)=I(20)-\int_\limits0^1 x^k\left(1-x^k\right)^{20} d x
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lw8swbwa/de26032d-c065-4f0a-b1b3-032767344a76/d1fa19a0-1343-11ef-9cb4-095599b9956f/file-1lw8swbwb.png)

$$I(21)=I(20)-\left\lfloor\frac{\left(1-x^k\right)^{21}}{-21 k} x-\int_\limits0^1 \frac{(1-x^k)^{21}}{-21 k} d x\right\rfloor$$

$$\begin{aligned}
& I(21)=I(20)-\frac{1}{21 k} I(20) \\
& \Rightarrow[I(21)](21 k+1)=21 K I(20) \\
& \Rightarrow 21 K=147 \Rightarrow K=7
\end{aligned}$$

</details>

---

### Q85. (JEE MAIN 2024 · medium)

$$\int_\limits0^{\pi / 4} \frac{\cos ^2 x \sin ^2 x}{\left(\cos ^3 x+\sin ^3 x\right)^2} d x \text { is equal to }$$

A. 1/9
B. 1/6
C. 1/3
D. 1/12

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \int_\limits0^{\pi / 4} \frac{\cos ^2 x \cdot \sin ^2 x}{\left(\cos ^3 x+\sin ^3 x\right)^2} d x \\
& =\int_\limits0^{\pi / 4} \frac{\tan ^2 x \cdot \sec ^2 x}{\left(1+\tan ^3 x\right)^2} d x
\end{aligned}$$

Let $$\tan x=t$$

$$\int_\limits0^1 \frac{t^2 d t}{\left(1+t^3\right)^2}$$

Let $$1+t^3=\mathrm{z}$$

$$\begin{gathered}
3 t^2 d t=d z \\
\frac{1}{3} \int_\limits1^2 \frac{d z}{z^2}=\left.\frac{1}{3}\left(-\frac{1}{z}\right)\right|_1 ^2 \\
=-\frac{1}{3}\left(\frac{1}{2}-1\right)=\frac{1}{6}\end{gathered}$$

</details>

---

### Q86. (JEE MAIN 2024 · medium)

Let $$\beta(\mathrm{m}, \mathrm{n})=\int_\limits0^1 x^{\mathrm{m}-1}(1-x)^{\mathrm{n}-1} \mathrm{~d} x, \mathrm{~m}, \mathrm{n}>0$$. If $$\int_\limits0^1\left(1-x^{10}\right)^{20} \mathrm{~d} x=\mathrm{a} \times \beta(\mathrm{b}, \mathrm{c})$$, then $$100(\mathrm{a}+\mathrm{b}+\mathrm{c})$$ equals _________.

A. 2012
B. 1021
C. 1120
D. 2120

**Answer:** D

<details><summary>Solution</summary>

First, let's rewrite the given integral using the given form of the Beta function. The given integral is:

$$\int_\limits0^1\left(1-x^{10}\right)^{20} \mathrm{~d} x$$

To use the Beta function, let us make a substitution. Let $ x^{10} = t $. Then, $ dx = \frac{1}{10}t^{-\frac{9}{10}} dt $ or $ dx = \frac{1}{10} t^{-\frac{9}{10}} dt $. The limits of integration change as follows: when $ x = 0 $, $ t = 0 $, and when $ x = 1 $, $ t = 1 $.

Substituting these into the integral, we have:

$$\int_\limits0^1 (1 - t)^{20} \cdot \frac{1}{10} t^{-\frac{9}{10}} dt$$

which simplifies to:

$$\frac{1}{10} \int_\limits0^1 (1 - t)^{20} t^{-\frac{9}{10}} dt$$

We recognize this integral as a Beta function $ \beta(m, n) $ where $ m = 1 - \frac{9}{10} = \frac{1}{10} $ and $ n = 20 + 1 = 21 $.

Therefore, we can write this as:

$$\frac{1}{10} \beta \left( \frac{1}{10}, 21 \right)$$

Comparing this to $ a \times \beta(b, c) $, we have $ a = \frac{1}{10} $, $ b = \frac{1}{10} $, and $ c = 21 $.

Now we calculate $ 100(a + b + c) $:

$$100 \left( \frac{1}{10} + \frac{1}{10} + 21 \right) = 100 \left( \frac{1}{10} + \frac{1}{10} + 21 \right) = 100 \left( \frac{1}{5} + 21 \right) = 100 \left( \frac{1}{5} + \frac{105}{5} \right) = 100 \left( \frac{106}{5} \right) = 100 \times 21.2 = 2120$$

So, the answer is Option D, 2120.

</details>

---

### Q87. (JEE MAIN 2024 · medium)

The integral $$\int_\limits0^{\pi / 4} \frac{136 \sin x}{3 \sin x+5 \cos x} \mathrm{~d} x$$ is equal to :

A. $$3 \pi-50 \log _e 2+20 \log _e 5$$
B. $$3 \pi-25 \log _e 2+10 \log _e 5$$
C. $$3 \pi-10 \log _{\mathrm{e}}(2 \sqrt{2})+10 \log _{\mathrm{e}} 5$$
D. $$3 \pi-30 \log _e 2+20 \log _e 5$$

**Answer:** A

<details><summary>Solution</summary>

$$\int_0^{\pi / 4} \frac{136 \sin x}{3 \sin x+5 \cos x} d x$$

$$\begin{aligned}
& \sin x=A(3 \sin x+5 \cos x)+B(3 \cos x-5 \sin x) \\
& \begin{array}{l}
3 A-5 B=1 \\
5 A+3 B=0
\end{array}>A=\frac{3}{34} \quad B=\frac{-5}{34}
\end{aligned}$$

$$\begin{aligned}
& \int_0^{\pi / 4} \frac{136\left[\frac{3}{34}(3 \sin x+5 \cos x)-\frac{5}{34}(3 \cos x-5 \sin x)\right]}{3 \sin x+5 \cos x} d x \\
& \int_0^{\pi / 4} 12 d x-20 \int_0^{\pi / 4} \frac{3 \cos x-5 \sin x}{3 \sin x+5 \cos x} d x \\
& 12 \times \frac{\pi}{4}-20\left[\ln \left|\frac{3}{\sqrt{2}}+\frac{5}{\sqrt{2}}\right|-\ln 5\right] \\
& 3 \pi-20 \ln 2^{5 / 2}+20 \ln 5 \\
& \Rightarrow 3 \pi-50 \ln 2+20 \ln 5
\end{aligned}$$

</details>

---

### Q88. (JEE MAIN 2024 · medium)

The value of $$\int_\limits{-\pi}^\pi \frac{2 y(1+\sin y)}{1+\cos ^2 y} d y$$ is :

A. $$\frac{\pi}{2}$$
B. $$\pi^2$$
C. $$\frac{\pi^2}{2}$$
D. $$2 \pi^2$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& I=\int_\limits{-\pi}^\pi \frac{2 y(1+\sin y)}{1+\cos ^2 y} d y \\
& =\int_\limits0^\pi\left(\frac{2 y(1+\sin y)}{1+\cos ^2 y}+\frac{-2 y(1-\sin y)}{1+\cos ^2 y}\right) d y \\
& =\int_\limits0^\pi\left(\frac{2 y+2 y \sin y-2 y+2 y \sin y}{1+\cos ^2 y}\right) d y
\end{aligned}$$

$$I=4 \int_0^\pi\left(\frac{y \sin }{1+\cos ^2 y}\right) d y \quad \text{... (1)}$$

$$\begin{aligned}
& I=4 \int_\limits0^\pi\left(\frac{(\pi-y) \sin (\pi-)}{1+\cos ^2(\pi-y)}\right) d y \\
& I=4\left\lfloor\int_\limits0\left(\frac{\pi \sin y}{1+\cos ^2 y}\right) d y-\int_\limits0^\pi \frac{y \sin y}{1+\cos ^2 y} d y\right\rfloor \quad \text{... (2)}
\end{aligned}$$

Adding equation (1) and (2)

$$\begin{aligned}
& 2 I=4 \int_\limits0^\pi\left(\frac{\pi \sin y}{1+\cos ^2 y}\right) d y \\
& I=2 \pi \int_\limits0^\pi \frac{\sin y}{1+\cos ^2 y} d y \\
& =2 \pi \times \frac{\pi}{2} \\
& =\pi^2
\end{aligned}$$

</details>

---

### Q89. (JEE MAIN 2024 · medium)

Let $$f(x)=\int_0^x\left(t+\sin \left(1-e^t\right)\right) d t, x \in \mathbb{R}$$. Then, $$\lim _\limits{x \rightarrow 0} \frac{f(x)}{x^3}$$ is equal to

A. $$\frac{1}{6}$$
B. $$-\frac{1}{6}$$
C. $$\frac{2}{3}$$
D. $$-\frac{2}{3}$$

**Answer:** B

<details><summary>Solution</summary>

Given $$f(x)=\int_\limits0^x\left(t+\sin \left(1-e^t\right)\right) d t$$

Now, $$\lim _\limits{x \rightarrow 0} \frac{f(x)}{x^3}\left(\frac{0}{0} \text { form }\right)$$

$$\begin{aligned}
& =\lim _{x \rightarrow 0} \frac{\int_\limits0^x\left(t+\sin \left(1-e^t\right)\right) d t}{x^3} \\
& =\lim _{x \rightarrow 0} \frac{x+\sin \left(1-e^x\right)}{3 x^2}\left(\frac{0}{0}\right) \\
& =\lim _{x \rightarrow 0} \frac{1+\cos \left(1-e^x\right)\left(-e^x\right)}{6 x}\left(\frac{0}{0}\right) \\
& =\lim _{x \rightarrow 0} \frac{-\sin \left(1-e^x\right)\left(e^x\right)^2+\cos \left(1-e^x\right)\left(-e^x\right)}{6} \\
& =-\frac{1}{6}
\end{aligned}$$

</details>

---

### Q90. (JEE MAIN 2024 · medium)

If the value of the integral $$\int\limits_{-1}^1 \frac{\cos \alpha x}{1+3^x} d x$$ is $$\frac{2}{\pi}$$.Then, a value of $$\alpha$$ is

A. $$\frac{\pi}{2}$$
B. $$\frac{\pi}{4}$$
C. $$\frac{\pi}{3}$$
D. $$\frac{\pi}{6}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Given, } \int_\limits{-1}^1 \frac{\cos \alpha x}{1+3^x} d x=\frac{2}{\pi} \\
& \begin{aligned}
I & =\int_\limits{-1}^1 \frac{\cos \alpha x}{1+3^x} d x \\
\Rightarrow I & =\int_\limits0^1\left(\frac{\cos \alpha x}{1+3^x}+\frac{\cos \alpha x}{1+3^{-x}}\right) d x \\
& =\int_\limits0^1 \cos \alpha x d x \\
& =\left(\frac{\sin \alpha x}{\alpha}\right)_0^1 \\
& =\frac{\sin \alpha}{\alpha} \\
\Rightarrow & \frac{\sin \alpha}{\alpha}=\frac{2}{\pi} \\
\Rightarrow & \alpha=\frac{\pi}{2}
\end{aligned}
\end{aligned}$$

</details>

---

### Q91. (JEE MAIN 2024 · medium)

$$\text { Let } f(x)=\left\{\begin{array}{lr}
-2, & -2 \leq x \leq 0 \\
x-2, & 0< x \leq 2
\end{array} \text { and } \mathrm{h}(x)=f(|x|)+|f(x)| \text {. Then } \int_\limits{-2}^2 \mathrm{~h}(x) \mathrm{d} x\right. \text { is equal to: }$$

A. 2
B. 6
C. 4
D. 1

**Answer:** A

<details><summary>Solution</summary>

$$f(x)=\left\{\begin{array}{cc}
-2 & -2 \leq x \leq 0 \\
x-2 & 0< x \leq 2
\end{array} h(x)=f|x|+|f(x)|\right.$$

![](https://app-content.cdn.examgoal.net/image/1lwk8ygqe/f2db7258-aa84-4e80-8605-2f6185c78c16/3e8a8d60-198f-11ef-b65b-abc5d1349d93/file-1lwk8ygqf.png)

$$\begin{aligned}
& h(x)=\left\{\begin{array}{cc}
-x-2+2=-x & -2 \leq x \leq 0 \\
0 & 0< x \leq 2
\end{array}\right. \\
& \therefore \int_\limits{-2}^2 h(x) d x=\int_\limits{-2}^0-x d x+\int_\limits0^2 0 d x \\
& \left.\frac{x^2}{2}\right|_{-2} ^0=\frac{4}{2}=2
\end{aligned}$$

</details>

---

### Q92. (JEE MAIN 2024 · medium)

If $\int\limits_0^{\frac{\pi}{3}} \cos ^4 x \mathrm{~d} x=\mathrm{a} \pi+\mathrm{b} \sqrt{3}$, where $\mathrm{a}$ and $\mathrm{b}$ are rational numbers, then $9 \mathrm{a}+8 \mathrm{b}$ is equal to :

A. 2
B. 1
C. 3
D. $\frac{3}{2}$

**Answer:** A

<details><summary>Solution</summary>

To solve the given integral $\int\limits_0^{\frac{\pi}{3}} \cos ^4 x \mathrm{~d} x$, we'll apply a known power-reduction formula that allows us to express even powers of sine and cosine functions in terms of cosine of multiple angles. Specifically for $\cos^4 x$, we can write it in terms of double angles as:

$$
\cos^4 x = \left(\frac{1 + \cos(2x)}{2}\right)^2
$$

We can then expand and simplify the integral using this formula. Let's proceed with this:

$$
\int\limits_0^{\frac{\pi}{3}} \cos^4 x \mathrm{~d}x = \int\limits_0^{\frac{\pi}{3}} \left(\frac{1 + \cos(2x)}{2}\right)^2 \mathrm{~d}x
$$

Now, let's expand the integrand and then integrate term by term:

$$
= \int\limits_0^{\frac{\pi}{3}} \left(\frac{1}{4} + \frac{1}{2} \cos(2x) + \frac{1}{4} \cos^2(2x)\right)\mathrm{~d}x
$$

For the $\cos^2(2x)$ term, we again use the power reduction formula:

$$
\cos^2(2x) = \frac{1 + \cos(4x)}{2}
$$

Let's substitute this into the integral and continue:

$$
= \int\limits_0^{\frac{\pi}{3}} \left(\frac{1}{4} + \frac{1}{2} \cos(2x) + \frac{1}{4} \left(\frac{1 + \cos(4x)}{2}\right)\right)\mathrm{~d}x
$$

Simplify and integrate:

$$
= \int\limits_0^{\frac{\pi}{3}} \left(\frac{1}{4} + \frac{1}{2} \cos(2x) + \frac{1}{8} + \frac{1}{8} \cos(4x)\right)\mathrm{~d}x
$$

$$
= \int\limits_0^{\frac{\pi}{3}} \left(\frac{3}{8} + \frac{1}{2} \cos(2x) + \frac{1}{8} \cos(4x)\right)\mathrm{~d}x
$$

$$
= \left. \left(\frac{3}{8} x + \frac{1}{4} \sin(2x) + \frac{1}{32} \sin(4x)\right) \right|_0^{\frac{\pi}{3}}
$$

Evaluating this from $0$ to $\frac{\pi}{3}$:

$$
= \left(\frac{3}{8} \cdot \frac{\pi}{3} + \frac{1}{4} \sin\left(2 \cdot \frac{\pi}{3}\right) + \frac{1}{32} \sin\left(4 \cdot \frac{\pi}{3}\right)\right) - \left(\frac{3}{8} \cdot 0 + \frac{1}{4} \sin(0) + \frac{1}{32} \sin(0)\right)
$$

$$
= \frac{\pi}{8} + \frac{1}{4} \sin\left(\frac{2\pi}{3}\right) + \frac{1}{32} \sin\left(\frac{4\pi}{3}\right)
$$

$\sin\left(\frac{2\pi}{3}\right)$ is $\frac{\sqrt{3}}{2}$ and $\sin\left(\frac{4\pi}{3}\right)$ is $-\frac{\sqrt{3}}{2}$:

$$
= \frac{\pi}{8} + \frac{1}{4} \cdot \frac{\sqrt{3}}{2} - \frac{1}{32} \cdot \frac{\sqrt{3}}{2}
$$

$$
= \frac{\pi}{8} + \frac{\sqrt{3}}{8} - \frac{\sqrt{3}}{64}
$$

Now, combining terms we get the final result:

$$
= \frac{\pi}{8} + \frac{8\sqrt{3} - \sqrt{3}}{64}
$$

$$
= \frac{\pi}{8} + \frac{7\sqrt{3}}{64}
$$

Now, let's match this result to the form $\mathrm{a}\pi + \mathrm{b}\sqrt{3}$ and find $a$ and $b$:

$$
a = \frac{1}{8}, \quad b = \frac{7}{64}
$$

Now we find $9a + 8b$:

$$
9a + 8b = 9 \cdot \frac{1}{8} + 8 \cdot \frac{7}{64}
$$

$$
= \frac{9}{8} + \frac{7}{8}
$$

$$
= \frac{16}{8}
$$

$$
= 2
$$

Therefore, the value of $9a + 8b$ is 2, which correspond to Option A.

</details>

---

### Q93. (JEE MAIN 2024 · medium)

The value of $\int\limits_0^1\left(2 x^3-3 x^2-x+1\right)^{\frac{1}{3}} \mathrm{~d} x$ is equal to :

A. -1
B. 2
C. 0
D. 1

**Answer:** C

<details><summary>Solution</summary>

$\begin{aligned} & I=\int_0^1\left(2 x^3-3 x^2-x+1\right)^{1 / 3} d x \\\\ & I=\int_0^1\left((2 x-1)\left(x^2-x-1\right)\right)^{1 / 3} d x \\\\ & I=\int_0^1\left[(2(1-x)-1)\left((1-x)^2-(1-x)-1\right)\right]^{1 / 3} d x \\\\ & I=\int_0^1\left((1-2 x)\left(x^2-x-1\right)\right)^{1 / 3} d x\end{aligned}$

$\begin{aligned} & I=-\int_0^1\left((2 x-1)\left(x^2-x-1\right)\right)^{1 / 3} d x \\\\ & I=-I \\\\ & 2 I=0 \\\\ & I=0\end{aligned}$

</details>

---

### Q94. (JEE MAIN 2024 · hard)

The value of the integral $\int\limits_0^{\pi / 4} \frac{x \mathrm{~d} x}{\sin ^4(2 x)+\cos ^4(2 x)}$ equals :

A. $\frac{\sqrt{2} \pi^2}{8}$
B. $\frac{\sqrt{2} \pi^2}{16}$
C. $\frac{\sqrt{2} \pi^2}{32}$
D. $\frac{\sqrt{2} \pi^2}{64}$

**Answer:** C

<details><summary>Solution</summary>

Take $I=\int\limits_0^{\pi / 4} \frac{x d x}{\sin ^4(2 x)+\cos ^4(2 x)}$

Let $2 x=t$

$2 d x=d t$

$d x=\frac{d t}{2}$

$\begin{aligned} & I=\int\limits_0^{\pi / 2} \frac{t / 2 \cdot 1 / 2 d t}{\sin ^4 t+\cos ^4 t} \\\\ & I=\frac{1}{4} \int\limits_0^{\pi / 2} \frac{t d t}{\sin ^4 t+\cos ^4 t} \\\\ & =\frac{1}{4} \int\limits_0^{\pi / 2} \frac{\left(\frac{\pi}{2}-t\right) d t}{\sin ^4(\pi / 2-t)+\cos ^4(\pi / 2-t)} \\\\ & =\frac{1}{4} \int\limits_0^{\pi / 2} \frac{\left(\frac{\pi}{2}-t\right)}{\sin ^4 t+\cos ^4 t}\end{aligned}$

$\begin{aligned} & 2 I=\frac{1}{4} \int\limits_0^{\pi / 2} \frac{\frac{\pi}{2}}{\sin ^4 t+\cos ^4 t} d t \\\\ & 2 I=\frac{\pi}{8} \int\limits_0^{\pi / 2} \frac{d t}{\sin ^4 t+\cos ^4 t} \\\\ & 2 I=\frac{\pi}{8} \int\limits_0^{\pi / 2} \frac{\sec ^4 t}{1+\tan ^4 t} d t\end{aligned}$

$\begin{aligned} & \text { Put tant }=y \\\\ & \sec ^2 t d t=d y \\\\ & 2 I=\frac{\pi}{8} \int\limits_0^{\infty} \frac{\left(1+y^2\right) d y}{1+y^4} \\\\ & =\frac{\pi}{8} \int\limits_0^{\infty} \frac{1+\frac{1}{y^2}}{y^2+\frac{1}{y^2}-2+2} d y \\\\ & = \frac{\pi}{8} \int\limits_0^{\infty} \frac{\left(1+\frac{1}{y^2}\right) d y}{2+\left(y-\frac{1}{y}\right)^2}\end{aligned}$

$\begin{aligned} & \text { Put, } y-\frac{1}{y}=4 \\\\ & 2 I=\frac{\pi}{8} \int\limits_{-\infty}^{\infty} \frac{d u}{2+u^2} \\\\ & =\frac{\pi}{8 \sqrt{2}}\left[\tan ^{-1} \frac{y}{\sqrt{2}}\right]_{-\infty}^{\infty} \\\\ & =\frac{\sqrt{2} \pi^2}{32}\end{aligned}$

</details>

---

### Q95. (JEE MAIN 2024 · hard)

Let $$f, g:(0, \infty) \rightarrow \mathbb{R}$$ be two functions defined by $$f(x)=\int\limits_{-x}^x\left(|t|-t^2\right) e^{-t^2} d t$$ and $$g(x)=\int\limits_0^{x^2} t^{1 / 2} e^{-t} d t$$. Then, the value of $$9\left(f\left(\sqrt{\log _e 9}\right)+g\left(\sqrt{\log _e 9}\right)\right)$$ is equal to :

A. 10
B. 9
C. 8
D. 6

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{f}(\mathrm{x})=\int_\limits{-\mathrm{x}}^{\mathrm{x}}\left(|\mathrm{t}|-\mathrm{t}^2\right) \mathrm{e}^{-\mathrm{t}^2} \mathrm{dt} \\
& \Rightarrow \mathrm{f}^{\prime}(\mathrm{x})=2 \cdot\left(|\mathrm{x}|-\mathrm{x}^2\right) \mathrm{e}^{-\mathrm{x}^2} \ldots \ldots \ldots . .(1) \\
& \mathrm{g}(\mathrm{x})=\int_\limits0^{\mathrm{x}^2} \mathrm{t}^{\frac{1}{2}} \mathrm{e}^{-t} \mathrm{dt} \\
& \mathrm{g}^{\prime}(\mathrm{x})=\mathrm{xe}^{-\mathrm{x}^2}(2 \mathrm{x})-0 \\
& \mathrm{f}^{\prime}(\mathrm{x})+\mathrm{g}^{\prime}(\mathrm{x})=2 \mathrm{xe}^{-\mathrm{x}^2}-2 \mathrm{x}^2 \mathrm{e}^{-\mathrm{x}^2}+2 \mathrm{x}^2 \mathrm{e}^{-\mathrm{x}^2}
\end{aligned}$$

Integrating both sides w.r.t. $$\mathrm{x}$$

$$\begin{aligned}
& \mathrm{f}(\mathrm{x})+\mathrm{g}(\mathrm{x})=\int_\limits0^\alpha 2 \mathrm{xe}^{-\mathrm{x}^2} \mathrm{dx} \\
& \mathrm{x}^2=\mathrm{t} \\
& \Rightarrow \int_0^{\sqrt{\alpha}} \mathrm{e}^{-\mathrm{t}} \mathrm{dt}=\left[-\mathrm{e}^{-\mathrm{t}}\right]_0^{\sqrt{\alpha}} \\
& =-\mathrm{e}^{\left(\log _c(9)^{-1}\right)+1} \\
& \Rightarrow 9(\mathrm{f}(\mathrm{x})+\mathrm{g}(\mathrm{x}))=\left(1-\frac{1}{9}\right) 9=8
\end{aligned}$$

</details>

---

### Q96. (JEE MAIN 2024 · medium)

Let $$f: \mathbb{R} \rightarrow \mathbb{R}$$ be a function defined by $$f(x)=\frac{x}{\left(1+x^4\right)^{1 / 4}}$$, and $$g(x)=f(f(f(f(x))))$$. Then, $$18 \int_0^{\sqrt{2 \sqrt{5}}} x^2 g(x) d x$$ is equal to

A. 36
B. 33
C. 39
D. 42

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&f(x)=\frac{x}{\left(1+x^4\right)^{1 / 4}}\\
&f \circ f(x)=\frac{f(x)}{\left(1+f(x)^4\right)^{1 / 4}}=\frac{\frac{x}{\left(1+x^4\right)^{1 / 4}}}{\left(1+\frac{x^4}{1+x^4}\right)^{1 / 4}}=\frac{x}{\left(1+2 x^4\right)^{1 / 4}}\\
&f(f(f(f(x))))=\frac{x}{\left(1+4 x^4\right)^{1 / 4}}
\end{aligned}$$

$$18 \int_\limits0^{\sqrt{2 \sqrt{5}}} \frac{x^3}{\left(1+4 x^4\right)^{1 / 4}} d x$$

$$\begin{aligned}
& \text { Let } 1+4 \mathrm{x}^4=\mathrm{t}^4 \\
& 16 \mathrm{x}^3 \mathrm{dx}=4 \mathrm{t}^3 \mathrm{dt} \\
& \frac{18}{4} \int_\limits1^3 \frac{\mathrm{t}^3 \mathrm{dt}}{\mathrm{t}} \\
& =\frac{9}{2}\left(\frac{\mathrm{t}^3}{3}\right)_1^3 \\
& =\frac{3}{2}[26]=39
\end{aligned}$$

</details>

---

### Q97. (JEE MAIN 2024 · medium)

Let $$y=f(x)$$ be a thrice differentiable function in $$(-5,5)$$. Let the tangents to the curve $$y=f(x)$$ at $$(1, f(1))$$ and $$(3, f(3))$$ make angles $$\pi / 6$$ and $$\pi / 4$$, respectively with positive $$x$$-axis. If $$27 \int_\limits1^3\left(\left(f^{\prime}(t)\right)^2+1\right) f^{\prime \prime}(t) d t=\alpha+\beta \sqrt{3}$$ where $$\alpha, \beta$$ are integers, then the value of $$\alpha+\beta$$ equals

A. 26
B. $$-$$16
C. 36
D. $$-$$14

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& y=f(x) \Rightarrow \frac{d y}{d x}=f^{\prime}(x) \\
& \left.\frac{d y}{d x}\right)_{(1, f(1))}=f^{\prime}(1)=\tan \frac{\pi}{6}=\frac{1}{\sqrt{3}} \Rightarrow f^{\prime}(1)=\frac{1}{\sqrt{3}} \\
& \left.\frac{d y}{d x}\right)_{(3, f(3))}=f^{\prime}(3)=\tan \frac{\pi}{4}=1 \Rightarrow f^{\prime}(3)=1 \\
& 27 \int_\limits1^3\left(\left(f^{\prime}(t)\right)^2+1\right) f^{\prime \prime}(t) d t=\alpha+\beta \sqrt{3} \\
& I=\int_\limits1^3\left(\left(f^{\prime}(t)\right)^2+1\right) f^{\prime \prime}(t) d t \\
& f^{\prime}(t)=z \Rightarrow f^{\prime \prime}(t) d t=d z \\
& z=f^{\prime}(3)=1 \\
& z=f^{\prime}(1)=\frac{1}{\sqrt{3}}
\end{aligned}$$

$$\begin{aligned}
& I=\int_\limits{1 / \sqrt{3}}^1\left(z^2+1\right) d z=\left(\frac{z^3}{3}+z\right)_{1 / \sqrt{3}}^1 \\
& =\left(\frac{1}{3}+1\right)-\left(\frac{1}{3} \cdot \frac{1}{3 \sqrt{3}}+\frac{1}{\sqrt{3}}\right) \\
& =\frac{4}{3}-\frac{10}{9 \sqrt{3}}=\frac{4}{3}-\frac{10}{27} \sqrt{3} \\
& \alpha+\beta \sqrt{3}=27\left(\frac{4}{3}-\frac{10}{27} \sqrt{3}\right)=36-10 \sqrt{3} \\
& \alpha=36, \beta=-10 \\
& \alpha+\beta=36-10=26
\end{aligned}$$

</details>

---

### Q98. (JEE MAIN 2024 · medium)

Let $$a$$ and $$b$$ be real constants such that the function $$f$$ defined by $$f(x)=\left\{\begin{array}{ll}x^2+3 x+a & , x \leq 1 \\ b x+2 & , x>1\end{array}\right.$$ be differentiable on $$\mathbb{R}$$. Then, the value of $$\int_\limits{-2}^2 f(x) d x$$ equals

A. 21
B. 19/6
C. 17
D. 15/6

**Answer:** C

<details><summary>Solution</summary>

To determine the integral of the piecewise function $$f$$ over the interval $$[-2, 2]$$, we first ensure that $$f$$ is differentiable on $$\mathbb{R}$$, as given in the problem statement. Differentiability implies continuity, so $$f$$ must also be continuous at $$x=1$$.

The condition for continuity at $$x=1$$ is:

$$x^2 + 3x + a = bx + 2$$ at $$x=1$$.

This simplifies to:

$$1 + 3 + a = b(1) + 2$$

$$\Rightarrow a = b - 2$$

The first derivative of $$f$$ gives us two different expressions depending on the value of $$x$$:

For $$x \leq 1$$, $$f'(x) = 2x + 3$$;
and for $$x > 1$$, $$f'(x) = b$$.

For $$f$$ to be differentiable at $$x=1$$, these derivatives must be equal at that point. Setting $$f'(1)$$ from both expressions equal to each other gives $$2(1) + 3 = b$$, thus $$b = 5$$. And from $$a = b - 2$$, we have $$a = 3$$.

Now, we can calculate the integral of $$f$$ over the specified interval:

$$\int\limits_{-2}^1 (x^2 + 3x + 3) \, dx + \int\limits_{1}^2 (5x + 2) \, dx$$

$$\begin{aligned}
& =\left[\frac{x^3}{3}+\frac{3 x^2}{2}+3 x\right]_{-2}^1+\left[\frac{5 x^2}{2}+2 x\right]_1^2 \\\\
& =\left(\frac{1}{3}+\frac{3}{2}+3\right)-\left(\frac{-8}{3}+6-6\right)+\left(10+4-\frac{5}{2}-2\right) \\\\
& =6+\frac{3}{2}+12-\frac{5}{2}=17
\end{aligned}$$

</details>

---

### Q99. (JEE MAIN 2024 · medium)

Let $$\mathrm{f}: \mathbb{R} \rightarrow \mathbb{R}$$ be defined as $$f(x)=a e^{2 x}+b e^x+c x$$. If $$f(0)=-1, f^{\prime}\left(\log _e 2\right)=21$$ and $$\int_0^{\log _e 4}(f(x)-c x) d x=\frac{39}{2}$$, then the value of $$|a+b+c|$$ equals

A. 16
B. 12
C. 8
D. 10

**Answer:** C

<details><summary>Solution</summary>

$$\begin{array}{ll}
\mathrm{f}(\mathrm{x})=a \mathrm{e}^{2 \mathrm{x}}+b \mathrm{e}^{\mathrm{x}}+\mathrm{cx} & \mathrm{f}(0)=-1 \\\\
& \mathrm{a}+\mathrm{b}=-1 \\\\
\mathrm{f}^{\prime}(\mathrm{x})=2 a \mathrm{e}^{2 \mathrm{x}}+b \mathrm{e}^{\mathrm{x}}+\mathrm{c} & \mathrm{f}^{\prime}(\ln 2)=21 \\\\
& 8 \mathrm{a}+2 \mathrm{~b}+\mathrm{c}=21 \\\\
\int_\limits0^{\ln 4}\left(a \mathrm{e}^{2 \mathrm{x}}+b \mathrm{e}^{\mathrm{x}}\right) \mathrm{dx}=\frac{39}{2} &
\end{array}$$

$$\begin{aligned}
& {\left[\frac{\mathrm{ae}^{2 \mathrm{x}}}{2}+\mathrm{be}^{\mathrm{x}}\right]_0^{\ln 4}=\frac{39}{2} \Rightarrow 8 \mathrm{a}+4 \mathrm{~b}-\frac{\mathrm{a}}{2}-\mathrm{b}=\frac{39}{2}} \\\\
& 15 a+6 b=39 \\\\
& 15 a-6 a-6=39 \\\\
& 9 \mathrm{a}=45 \Rightarrow \mathrm{a}=5 \\\\
& b=-6 \\\\
& c=21-40+12=-7 \\\\
& \mathrm{a}+\mathrm{b}+\mathrm{c}-8 \\\\
& |\mathrm{a}+\mathrm{b}+\mathrm{c}|=8 \\\\
\end{aligned}$$

</details>

---

### Q100. (JEE MAIN 2024 · medium)

The value of $$\lim _\limits{n \rightarrow \infty} \sum_\limits{k=1}^n \frac{n^3}{\left(n^2+k^2\right)\left(n^2+3 k^2\right)}$$ is :

A. $$\frac{\pi}{8(2 \sqrt{3}+3)}$$
B. $$\frac{(2 \sqrt{3}+3) \pi}{24}$$
C. $$\frac{13 \pi}{8(4 \sqrt{3}+3)}$$
D. $$\frac{13(2 \sqrt{3}-3) \pi}{8}$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{n \rightarrow \infty} \sum_{k=1}^n \frac{n^3}{n^4\left(1+\frac{k^2}{n^2}\right)\left(1+\frac{3 k^2}{n^2}\right)} \\
& =\lim _{n \rightarrow \infty} \frac{1}{n} \sum_{k=1}^n \frac{n^3}{\left(1+\frac{k^2}{n^2}\right)\left(1+\frac{3 k^2}{n^2}\right)}
\end{aligned}$$

$$=\int_\limits0^1 \frac{d x}{3\left(1+x^2\right)\left(\frac{1}{3}+x^2\right)}$$

$$\begin{aligned}
& =\int_\limits0^1 \frac{1}{3} \times \frac{3}{2} \frac{\left(x^2+1\right)-\left(x^2+\frac{1}{3}\right)}{\left(1+x^2\right)\left(x^2+\frac{1}{3}\right)} d x \\
& =\frac{1}{2} \int_\limits0^1\left[\frac{1}{x^2+\left(\frac{1}{\sqrt{3}}\right)^2}-\frac{1}{1+x^2}\right] d x \\
& =\frac{1}{2}\left[\sqrt{3} \tan ^{-1}(\sqrt{3} x)\right]_0^1-\frac{1}{2}\left(\tan ^{-1} x\right)_0^1 \\
& =\frac{\sqrt{3}}{2}\left(\frac{\pi}{3}\right)-\frac{1}{2}\left(\frac{\pi}{4}\right)=\frac{\pi}{2 \sqrt{3}}-\frac{\pi}{8} \\
& =\frac{13 \pi}{8 \cdot(4 \sqrt{3}+3)}
\end{aligned}$$

</details>

---

### Q101. (JEE MAIN 2024 · medium)

Let $$f:\left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \rightarrow \mathbf{R}$$ be a differentiable function such that $$f(0)=\frac{1}{2}$$. If the $$\lim _\limits{x \rightarrow 0} \frac{x \int_0^x f(\mathrm{t}) \mathrm{dt}}{\mathrm{e}^{x^2}-1}=\alpha$$, then $$8 \alpha^2$$ is equal to :

A. 4
B. 2
C. 1
D. 16

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{x \rightarrow 0} \frac{x \int_0^x f(t) d t}{\left(\frac{e^{x^2}-1}{x^2}\right) \times x^2} \\\\
& \lim _{x \rightarrow 0} \frac{\int_0^x f(t) d t}{x} \quad\left(\lim _{x \rightarrow 0} \frac{e^{x^2}-1}{x^2}=1\right) \\\\
& =\lim _{x \rightarrow 0} \frac{f(x)}{1} \text { (using L Hospital) } \\\\
& f(0)=\frac{1}{2} \\\\
& \alpha=\frac{1}{2} \\\\
& 8 \alpha^2=2
\end{aligned}$$

</details>

---

### Q102. (JEE MAIN 2024 · medium)

$$\mathop {\lim }\limits_{x \to {\pi  \over 2}} \left( {{1 \over {{{\left( {x - {\pi  \over 2}} \right)}^2}}}\int\limits_{{x^3}}^{{{\left( {{\pi  \over 2}} \right)}^3}} {\cos \left( {{t^{{1 \over 3}}}} \right)dt} } \right)$$ is equal to

A. $$\frac{3 \pi^2}{4}$$
B. $$\frac{3 \pi^2}{8}$$
C. $$\frac{3 \pi}{4}$$
D. $$\frac{3 \pi}{8}$$

**Answer:** B

<details><summary>Solution</summary>

Using L'hospital rule

$$\begin{aligned}
& =\lim _\limits{x \rightarrow \frac{\pi^{-}}{2}} \frac{0-\cos x \times 3 x^2}{2\left(x-\frac{\pi}{2}\right)} \\
& =\lim _\limits{x \rightarrow \frac{\pi^{-}}{2}} \frac{\sin \left(x-\frac{\pi}{2}\right)}{2\left(x-\frac{\pi}{2}\right)} \times \frac{3 \pi^2}{4} \\
& =\frac{3 \pi^2}{8}
\end{aligned}$$

</details>

---

### Q103. (JEE MAIN 2024 · medium)

If the value of the integral $$\int_\limits{-\frac{\pi}{2}}^{\frac{\pi}{2}}\left(\frac{x^2 \cos x}{1+\pi^x}+\frac{1+\sin ^2 x}{1+e^{\sin x^{2123}}}\right) d x=\frac{\pi}{4}(\pi+a)-2$$, then the value of $$a$$ is

A. $$-\frac{3}{2}$$
B. 3
C. $$\frac{3}{2}$$
D. 2

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& I=\int_\limits{-\pi / 2}^{\pi / 2}\left(\frac{x^2 \cos x}{1+\pi^x}+\frac{1+\sin ^2 x}{1+e^{\sin x^{2023}}}\right) d x \\
& I=\int_\limits{-\pi / 2}^{\pi / 2}\left(\frac{x^2 \cos x}{1+\pi^{-x}}+\frac{1+\sin ^2 x}{1+e^{\sin (-x)^{2023}}}\right) d x
\end{aligned}$$

On Adding, we get

$$2 I=\int_\limits{-\pi / 2}^{\pi / 2}\left(x^2 \cos x+1+\sin ^2 x\right) d x$$

On solving

$$\begin{aligned}
& \mathrm{I}=\frac{\pi^2}{4}+\frac{3 \pi}{4}-2 \\
& \mathrm{a}=3
\end{aligned}$$

</details>

---

### Q104. (JEE MAIN 2024 · hard)

For $$0 < \mathrm{a} < 1$$, the value of the integral $$\int_\limits0^\pi \frac{\mathrm{d} x}{1-2 \mathrm{a} \cos x+\mathrm{a}^2}$$ is :

A. $$\frac{\pi^2}{\pi+a^2}$$
B. $$\frac{\pi^2}{\pi-a^2}$$
C. $$\frac{\pi}{1-\mathrm{a}^2}$$
D. $$\frac{\pi}{1+\mathrm{a}^2}$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& I=\int_\limits0^\pi \frac{d x}{1-2 a \cos x+a^2} ; 0$$\begin{aligned}
& \Rightarrow \mathrm{I}=\int_\limits0^{\pi / 2} \frac{\frac{2 \cdot \sec ^2 \mathrm{x}}{1+\mathrm{a}^2} \cdot \mathrm{dx}}{\tan ^2 \mathrm{x}+\left(\frac{1-\mathrm{a}^2}{1+\mathrm{a}^2}\right)^2} \\
& \Rightarrow \mathrm{I}=\frac{2}{\left(1-\mathrm{a}^2\right)}\left[\frac{\pi}{2}-0\right] \\
& \mathrm{I}=\frac{\pi}{1-\mathrm{a}^2}
\end{aligned}$$

</details>

---

### Q105. (JEE MAIN 2024 · medium)

If $\int\limits_0^1 \frac{1}{\sqrt{3+x}+\sqrt{1+x}} \mathrm{~d} x=\mathrm{a}+\mathrm{b} \sqrt{2}+\mathrm{c} \sqrt{3}$, where $\mathrm{a}, \mathrm{b}, \mathrm{c}$ are rational numbers, then $2 \mathrm{a}+3 \mathrm{~b}-4 \mathrm{c}$ is equal to :

A. 10
B. 7
C. 4
D. 8

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \int_\limits0^1 \frac{1}{\sqrt{3+x}+\sqrt{1+x}} d x=\int_\limits0^1 \frac{\sqrt{3+x}-\sqrt{1+x}}{(3+x)-(1+x)} d x \\
& \frac{1}{2}\left[\int_\limits0^1 \sqrt{3+x} d x-\int_\limits0^1(\sqrt{1+x}) d x\right]
\end{aligned}$$

$$\begin{aligned}
& \frac{1}{2}\left[2 \frac{(3+x)^{\frac{3}{2}}}{3}-\frac{2(1+x)^{\frac{3}{2}}}{3}\right]_0^1 \\
& \frac{1}{2}\left[\frac{2}{3}(8-3 \sqrt{3})-\frac{2}{3}\left(2^{\frac{3}{2}}-1\right)\right] \\
& \frac{1}{3}[8-3 \sqrt{3}-2 \sqrt{2}+1] \\
& =3-\sqrt{3}-\frac{2}{3} \sqrt{2}=a+b \sqrt{2}+c \sqrt{3} \\
& a=3, b=-\frac{2}{3}, c=-1 \\
& 2 a+3 b-4 c=6-2+4=8
\end{aligned}$$

</details>

---

### Q106. (JEE MAIN 2024 · medium)

If $(a, b)$ be the orthocentre of the triangle whose vertices are $(1,2),(2,3)$ and $(3,1)$, and $\mathrm{I}_1=\int\limits_{\mathrm{a}}^{\mathrm{b}} x \sin \left(4 x-x^2\right) \mathrm{d} x, \mathrm{I}_2=\int\limits_{\mathrm{a}}^{\mathrm{b}} \sin \left(4 x-x^2\right) \mathrm{d} x$, then $36 \frac{\mathrm{I}_1}{\mathrm{I}_2}$ is equal to :

A. 80
B. 72
C. 66
D. 88

**Answer:** B

<details><summary>Solution</summary>

Equation of CE

$$\begin{aligned}
& y-1=-(x-3) \\
& x+y=4
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lt1cekv6/bbd7771e-59aa-40fe-80f6-e5c8fe8d22a7/2f978020-d3c5-11ee-a50b-bb659a2e1d74/file-1lt1cekv7.png)

orthocentre lies on the line $$x+y=4$$

so, $$a+b=4$$

$$I_1=\int_\limits a^b x \sin (x(4-x)) d x\quad$$ ..... (i)

Using king rule

$$I_1=\int_\limits a^b(4-x) \sin (x(4-x)) d x\quad$$ .... (ii)

$$\begin{aligned}
& \text { (i) }+ \text { (ii) } \\
& 2 \mathrm{I}_1=\int_\limits{\mathrm{a}}^{\mathrm{b}} 4 \sin (\mathrm{x}(4-\mathrm{x})) \mathrm{dx} \\
& 2 \mathrm{I}_1=4 \mathrm{I}_2 \\
& \mathrm{I}_1=2 \mathrm{I}_2 \\
& \frac{\mathrm{I}_1}{\mathrm{I}_2}=2 \\
& \frac{36 \mathrm{I}_1}{\mathrm{I}_2}=72
\end{aligned}$$

</details>

---

### Q107. (JEE MAIN 2024 · hard)

Let $$\lim _\limits{n \rightarrow \infty}\left(\frac{n}{\sqrt{n^4+1}}-\frac{2 n}{\left(n^2+1\right) \sqrt{n^4+1}}+\frac{n}{\sqrt{n^4+16}}-\frac{8 n}{\left(n^2+4\right) \sqrt{n^4+16}}\right.$$ $$\left.+\ldots+\frac{n}{\sqrt{n^4+n^4}}-\frac{2 n \cdot n^2}{\left(n^2+n^2\right) \sqrt{n^4+n^4}}\right)$$ be $$\frac{\pi}{k}$$, using only the principal values of the inverse trigonometric functions. Then $$\mathrm{k}^2$$ is equal to _________.


**Answer:** 32

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{n \rightarrow \infty}\left(\frac{n}{\sqrt{n^4+1}}+\frac{n}{\sqrt{n^4+16}}+\ldots \frac{n}{\sqrt{n^4+n^4}}\right) \\
& -\lim _{n \rightarrow \infty}\left(\frac{2 n}{\left(n^2+1\right)\left(\sqrt{n^4+1}\right)}\right)+\frac{8 n}{\left(n^2+4\right) \sqrt{n^4+1}}+\cdots \frac{2 n \cdot n^2}{\left(n^2+n^2\right) \sqrt{n^4+n^4}} \\
& =\lim _{n \rightarrow \infty} \sum_{n=1}^n \frac{1}{n \sqrt{1+\frac{r^4}{n^4}}}-\lim _{n \rightarrow \infty} \sum_{n=1}^n \frac{1}{n} \frac{2 \cdot(r / n)^2}{\left(1+\left(\frac{r}{n}\right)^2\right) \sqrt{1+\frac{r^4}{n^4}}} \\
& =\int_\limits0^1 \frac{d x}{\sqrt{1+x^4}}-2 \int_\limits0^1 \frac{x^2}{\left(1+x^2\right) \sqrt{1+x^4}} d x \\
& =\int_\limits0^1 \frac{1-x^2}{\left(1+x^2\right) \sqrt{1+x^4}} d x
\end{aligned}$$

$$\begin{aligned}
& \int_\limits0^1 \frac{\left(\frac{1}{x^2}-1\right) d x}{\left(x+\frac{1}{x}\right) \sqrt{x^2+\frac{1}{x^2}}} \\
& =\int_\limits0^1 \frac{\left(\frac{1}{x^2}-1\right) d x}{\left(x+\frac{1}{x}\right) \sqrt{\left(x+\frac{1}{x}\right)^2-2}} \\
& x+\frac{1}{x}=t \Rightarrow\left(1-\frac{1}{x^2}\right) d x=d t \\
& -\int_\limits{\infty}^2 \frac{d t}{t \sqrt{t^2-2}}=\int_\limits2^{\infty} \frac{d t}{t \sqrt{t^2-2}}=\left.\frac{-1}{\sqrt{2}} \sin ^{-1} \frac{\sqrt{2}}{x}\right|_2 ^{\infty} \\
& =\frac{-1}{\sqrt{2}}\left(0-\frac{\pi}{4}\right) \\
& =\frac{\pi}{2^{5 / 2}} \\
& \therefore k=2^{5 / 2} \\
& \therefore k^2=32
\end{aligned}$$

</details>

---

### Q108. (JEE MAIN 2024 · hard)

Let $$[t]$$ denote the largest integer less than or equal to $$t$$. If $$\int_\limits0^3\left(\left[x^2\right]+\left[\frac{x^2}{2}\right]\right) \mathrm{d} x=\mathrm{a}+\mathrm{b} \sqrt{2}-\sqrt{3}-\sqrt{5}+\mathrm{c} \sqrt{6}-\sqrt{7}$$, where $$\mathrm{a}, \mathrm{b}, \mathrm{c} \in \mathbf{Z}$$, then $$\mathrm{a}+\mathrm{b}+\mathrm{c}$$ is equal to __________.


**Answer:** 23

<details><summary>Solution</summary>

$$\int_\limits0^3\left(\left[x^2\right]+\left[\frac{x^2}{2}\right]\right) d x \quad=\int_\limits0^1 0 d x+\int_1^{\sqrt{2}} 1 d x+\int_\limits{\sqrt{2}}^{\sqrt{3}} 3 d x+$$

$$
\begin{aligned}
& \int_\limits{\sqrt{3}}^2 4 d x+\int_\limits2^{\sqrt{5}} 6 d x+\int_\limits{\sqrt{5}}^{\sqrt{6}} 7 d x+\int_\limits{\sqrt{6}}^{\sqrt{7}} 9 d x+\int_\limits{\sqrt{7}}^{\sqrt{8}} 10 d x+\int_\limits{\sqrt{8}}^3 12 d x \\
& =31-6 \sqrt{2}-\sqrt{3}-\sqrt{5}-\sqrt{7}-2 \sqrt{6} \\
& \Rightarrow a=31, b=-6, c=-2 \\
& \Rightarrow a+b+c=23
\end{aligned}$$

</details>

---

### Q109. (JEE MAIN 2024 · medium)

Let $$r_k=\frac{\int_0^1\left(1-x^7\right)^k d x}{\int_0^1\left(1-x^7\right)^{k+1} d x}, k \in \mathbb{N}$$. Then the value of $$\sum_\limits{k=1}^{10} \frac{1}{7\left(r_k-1\right)}$$ is equal to _________.


**Answer:** 65

<details><summary>Solution</summary>

$$r_k=\frac{I_a}{I_b} \text {, where } I_a=\int_0^1\left(1-x^7\right)^k d x$$

![](https://app-content.cdn.examgoal.net/image/1lwd3wwxo/4611eb8f-9da2-472d-abed-83945d5d0d49/093f3fc0-15a2-11ef-9ea4-3bb319c2f90f/file-1lwd3wwxp.png)

$$\begin{aligned}
& \left.=\left(1-x^7\right)^{k+1} \cdot x\right]_0^1-\int_0^1(k+1)\left(1-x^7\right)^k\left(-7 x^6\right) \cdot x d x \\
& =-7(k+1) \int_0^1\left(1-x^7\right)^k\left(-1+1-x^7\right) \\
& I_b=-7(k+1)\left[-l_a+l_b\right] \\
& \Rightarrow r_k=\frac{l_a}{I_b}=\frac{7 k+8}{7 k+7}=1+\frac{1}{7(k+1)} \\
& \frac{1}{7\left(r_k-1\right)}=(k+1) \\
& \Rightarrow \sum_{r=-1}^{10} \frac{1}{7\left(r_K-1\right)}=\sum_{r=1}^{10}(k+1)=\frac{11.12}{2}-1=65
\end{aligned}$$

</details>

---

### Q110. (JEE MAIN 2024 · hard)

If $$f(t)=\int_\limits0^\pi \frac{2 x \mathrm{~d} x}{1-\cos ^2 \mathrm{t} \sin ^2 x}, 0<\mathrm{t}<\pi$$, then the value of $$\int_\limits0^{\frac{\pi}{2}} \frac{\pi^2 \mathrm{dt}}{f(\mathrm{t})}$$ equals __________.


**Answer:** 1

<details><summary>Solution</summary>

$$\begin{aligned}
& f(t)=\int_\limits0^\pi \frac{2 x d x}{1-\cos ^2 t \sin ^2 x} \\
& x \rightarrow \pi-x
\end{aligned}$$

$$\begin{aligned}
& f(t)=\int_\limits0^\pi \frac{2(\pi-x) d x}{1-\cos ^2 t \sin ^2 x}=2 \pi \int_\limits0^\pi \frac{d x}{1-\cos ^2 t \sin ^2 x}-f(t) \\
& \Rightarrow f(t)=\pi \int_\limits0^\pi \frac{d x}{1-\cos ^2 t \sin ^2 x} \\
& =2 \pi \int_\limits0^{\frac{\pi}{2}} \frac{d x}{1-\cos ^2 t \sin ^2 x} \\
& f(t)=2 \pi \int_\limits0^{\frac{\pi}{2}} \frac{\sec ^2 x d x}{\sec ^2 x-\cos ^2 t \tan ^2 x} \\
& I_1=\int \frac{\sec ^2 x d x}{\sec ^2 x-\cos ^2 t \tan ^2 x} \\
& \text { Put } \cos t \tan x=\lambda \Rightarrow \cos t \sec ^2 x d x=d \lambda \\
& I_1=\int \frac{d \lambda}{\cos t \cdot\left(1+\lambda^2 \sec ^2 t-\lambda^2\right)}=\int \frac{d \lambda}{\cos t\left(1+\lambda^2 \tan ^2 t\right)} \\
\end{aligned}$$

$$\begin{aligned}
=\frac{1}{\cos t \cdot \tan ^2 t} \cdot \int \frac{d \lambda}{\lambda^2+\cos ^2 t}= & \frac{1}{\cos t \tan ^2 t} \\
& \times \frac{1}{\cos t} \tan ^{-1}(\lambda \tan t)
\end{aligned}$$

$$\begin{aligned}
& =\frac{1}{\sin t} \tan ^{-1}(\sin t \tan x) \\
\Rightarrow & \left.f(t)=\frac{2 \pi}{\sin t} \tan ^{-1}(\sin t \tan x)\right]_0^{\frac{\pi}{2}}=\frac{\pi^2}{\sin t} \\
\Rightarrow & \int_\limits0^{\frac{\pi}{2}} \frac{\pi^2 d t}{f(t)}=\int_\limits0^{\frac{\pi}{2}} \sin t d t=1
\end{aligned}$$

</details>

---

### Q111. (JEE MAIN 2024 · hard)

If the shortest distance between the lines $$\frac{x+2}{2}=\frac{y+3}{3}=\frac{z-5}{4}$$ and $$\frac{x-3}{1}=\frac{y-2}{-3}=\frac{z+4}{2}$$ is $$\frac{38}{3 \sqrt{5}} \mathrm{k}$$, and $$\int_\limits 0^{\mathrm{k}}\left[x^2\right] \mathrm{d} x=\alpha-\sqrt{\alpha}$$, where $$[x]$$ denotes the greatest integer function, then $$6 \alpha^3$$ is equal to _________.


**Answer:** 48

<details><summary>Solution</summary>

$$L_1: \frac{x+2}{2}=\frac{y+3}{3}=\frac{z-5}{4}$$

$$\begin{aligned}
& \vec{b}_1=2 \hat{i}+3 \hat{j}+4 \hat{k} \\
&  \vec{a}_1=-2 \hat{i}-3 \hat{j}+5 \hat{k}
\end{aligned}$$

$$L_2=\frac{x-3}{1}=\frac{y-2}{-3}=\frac{z+4}{2}$$

$$\begin{aligned}
& \vec{a}_2=3 \hat{i}+2 \hat{j}-4 \hat{k} \\
& \vec{b}_2=1 \hat{i}-3 \hat{j}+2 \hat{k}
\end{aligned}$$

$$d=\left|\frac{\left(\vec{a}_2-\vec{a}_1\right) \cdot\left(\vec{b}_1 \times \vec{b}_2\right)}{\left|\vec{b}_1 \times \vec{b}_2\right|}\right|$$

$$\begin{gathered}
d=\left|\frac{(5 \hat{i}+5 \hat{j}-9 \hat{k}) \cdot(18 \hat{i}-9 \hat{k})}{\sqrt{324+81}}\right| \\
\left|\vec{b}_1 \times \vec{b}\right|\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
2 & 3 & 4 \\
1 & -3 & 2
\end{array}\right| \\
\Rightarrow \hat{i}(6+12)-\hat{j}(4-4)+\hat{k}(-6-3) \\
\Rightarrow(18 \hat{i}-9 \hat{k})
\end{gathered}$$

$$\begin{aligned}
& d=\left|\frac{90+81}{9 \sqrt{5}}\right| \\
& d=\frac{171}{9 \sqrt{5}} \\
& \frac{38}{3 \sqrt{5}} k=\frac{171}{9 \sqrt{5}} \\
& \frac{38}{3 \sqrt{5}} k=\frac{57}{3 \sqrt{5}}
\end{aligned}$$

$$\begin{aligned}
& {k=\frac{57}{38}}=\frac{3}{2} \\
& \int_\limits0^{\frac{3}{2}}\left[x^2\right] d x \\
& \int_\limits0^1 0 d x+\int_\limits0^{\sqrt{ }} 1 d x+\int_\limits{\sqrt{2}}^{\frac{3}{2}} 2 d x \\
& 0+(\sqrt{2}-1)+2\left(\frac{3}{2}-\sqrt{2}\right) \\
& \sqrt{2}-1+3-2 \sqrt{2} \\
& 2-\sqrt{2}
\end{aligned}$$

$$\begin{aligned}
& \alpha=2 \\
& 6 \alpha^3=6(2)^3=48
\end{aligned}$$

</details>

---

### Q112. (JEE MAIN 2024 · medium)

If $$\int_0^{\frac{\pi}{4}} \frac{\sin ^2 x}{1+\sin x \cos x} \mathrm{~d} x=\frac{1}{\mathrm{a}} \log _{\mathrm{e}}\left(\frac{\mathrm{a}}{3}\right)+\frac{\pi}{\mathrm{b} \sqrt{3}}$$, where $$\mathrm{a}, \mathrm{b} \in \mathrm{N}$$, then $$\mathrm{a}+\mathrm{b}$$ is equal to _________.


**Answer:** 8

<details><summary>Solution</summary>

$$I=\int_\limits0^{\frac{\pi}{4}} \frac{\sin ^2 x}{1+\sin x \cos x} d x=\int_\limits0^{\frac{\pi}{4}} \frac{\sin ^2 x}{\sin ^2 x+\cos ^2 x+\sin x \cos x} d x$$
$$I=\int_\limits0^{\frac{\pi}{4}} \frac{\tan ^2 x}{1+\tan x+\tan ^2 x} d x$$

$$=\int_\limits0^{\frac{\pi}{4}} \frac{\tan x \cdot \sec ^2 x d x}{\left(1+\tan ^2 x\right)\left(1+\tan x+\tan ^2 x\right)}$$

Let $$\tan x=t$$

$$\begin{aligned}
I & =\int_\limits0^1 \frac{t^2}{\left(1+t^2\right)\left(1+t+t^2\right)} d t \\
& =\int_\limits0^1\left(\frac{x}{1+x^2}-\frac{x}{1+x+x^2}\right) d x
\end{aligned}$$

$${1 \over 2}\int\limits_0^1 {{{2x} \over {1 + {x^2}}}dx - \int\limits_0^{} {{{{1 \over 2}(2x + 1) - {1 \over 2}} \over {1 + x + {x^2}}}dx} } $$

$$\begin{aligned}
& =\frac{1}{2} \ln 2-\frac{1}{2} \ln 3 \frac{1}{2} \int_\limits0^1 \frac{d x}{\left(x+\frac{1}{2}\right)^2+\frac{3}{4}} \\
& =\frac{1}{2} \ln \frac{2}{3}+\frac{1}{2} \cdot \frac{2}{\sqrt{3}}\left[\tan ^{-1} \frac{2 x+1}{\sqrt{3}}\right]_0^1 \\
& =\frac{1}{2} \ln \frac{2}{3}+\frac{1}{\sqrt{3}}\left(\frac{\pi}{3}-\frac{\pi}{6}\right) \\
& =\frac{1}{2} \ln \frac{2}{3}+\frac{1}{\sqrt{3}} \cdot \frac{\pi}{6} \\
& \therefore \quad a=2, b=6 \\
& \therefore \quad a+b=8
\end{aligned}$$

</details>

---

### Q113. (JEE MAIN 2024 · medium)

Let $f:(0, \infty) \rightarrow \mathbf{R}$ and $\mathrm{F}(x)=\int\limits_0^x \mathrm{t} f(\mathrm{t}) \mathrm{dt}$. If $\mathrm{F}\left(x^2\right)=x^4+x^5$, then $\sum\limits_{\mathrm{r}=1}^{12} f\left(\mathrm{r}^2\right)$ is equal to ____________.


**Answer:** 219

<details><summary>Solution</summary>

$F(x)=\int\limits_0^x t \cdot f(t) d t$

$\begin{aligned} & F'(x)=x f(x) \\\\ & F\left(x^2\right)=x^4+x^5, \quad \text { let } x^2=t \\\\ & F(t)=t^2+t^{5 / 2} \\\\ & F^{\prime}(t)=2 t+5 / 2 t^{3 / 2} \\\\ & t \cdot f(t)=2 t+5 / 2 t^{3 / 2} \\\\ & f(t)=2+5 / 2 r^{1 / 2}\end{aligned}$

$\begin{aligned} & \sum_{r=1}^{12} f\left(r^2\right)=\sum_{r=1}^{12} 2+\frac{5}{2} r \\\\ & =24+5 / 2\left[\frac{12(13)}{2}\right] \\\\ & =219\end{aligned}$

</details>

---

### Q114. (JEE MAIN 2024 · hard)

If $\int\limits_{-\pi / 2}^{\pi / 2} \frac{8 \sqrt{2} \cos x \mathrm{~d} x}{\left(1+\mathrm{e}^{\sin x}\right)\left(1+\sin ^4 x\right)}=\alpha \pi+\beta \log _{\mathrm{e}}(3+2 \sqrt{2})$, where $\alpha, \beta$ are integers, then $\alpha^2+\beta^2$ equals :


**Answer:** 8

<details><summary>Solution</summary>

$$
I=\int\limits_{-\frac{\pi}{2}}^{\frac{\pi}{2}} \frac{8 \sqrt{2} \cos x}{\left(1+e^{\sin x}\right)\left(1+\sin ^4 x\right)} d x
$$ ............(1)

Apply king's rule

$$
I=\int\limits_{-\frac{\pi}{2}}^{\frac{\pi}{2}} \frac{8 \sqrt{2} \cos x\left(e^{\sin x}\right)}{\left(1+e^{\sin x}\right)\left(1+\sin ^4 x\right)} d x
$$ ..........(2)

Adding (1) and (2), we get

$$
\begin{aligned}
& 2 I=\int\limits_{-\frac{\pi}{2}}^{\frac{\pi}{2}} \frac{8 \sqrt{2} \cos x}{1+\sin ^4 x} d x \\\\
& I=\int\limits_0^{\frac{\pi}{2}} \frac{8 \sqrt{2} \cos x}{1+\sin ^4 x} d x,
\end{aligned}
$$

Let $\sin x=t$

$$
\begin{aligned}
& I=8 \sqrt{2} \int\limits_0^1 \frac{d t}{1+t^4} \\\\
& =4 \sqrt{2} \int\limits_0^1 \frac{\left(1+\frac{1}{t^2}\right)-\left(1-\frac{1}{t^2}\right)}{t^2+\frac{1}{t^2}} d t
\end{aligned}
$$

$\begin{aligned} & =4 \sqrt{2} \int\limits_0^1 \frac{\left(1+\frac{1}{t^2}\right) d t}{\left(t-\frac{1}{t^2}\right)^2+2}-4 \sqrt{2} \int\limits_0^1 \frac{\left(1-\frac{1}{t^2}\right) d t}{\left(t+\frac{1}{t^2}\right)^2-2} \\\\ & =4 \sqrt{2} \cdot \frac{1}{\sqrt{2}}\left(\left.\tan ^{-1} \frac{t-\frac{1}{t}}{\sqrt{2}}\right|_0 ^1-4 \sqrt{2} \cdot \frac{1}{2 \sqrt{2}}\left[\log \left|\frac{t+\frac{1}{t}-\sqrt{2}}{t+\frac{1}{t}+\sqrt{2}}\right|\right]_0^1\right. \\\\ & =2 \pi-2 \log \left|\frac{2-\sqrt{2}}{2+\sqrt{2}}\right|\end{aligned}$

$\begin{aligned} & =2 \pi+2 \log (3+2 \sqrt{2})=\alpha \pi+\beta \log _e(3+2 \sqrt{2}) \\\\ & \Rightarrow \alpha=2, \beta=2 \\\\ & \Rightarrow \alpha^2+\beta^2=8\end{aligned}$

</details>

---

### Q115. (JEE MAIN 2024 · hard)

$$\left|\frac{120}{\pi^3} \int_\limits0^\pi \frac{x^2 \sin x \cos x}{\sin ^4 x+\cos ^4 x} d x\right| \text { is equal to }$$ ________.


**Answer:** 15

<details><summary>Solution</summary>

$$\begin{aligned}
& \int_\limits0^\pi \frac{x^2 \sin x \cdot \cos x}{\sin ^4 x+\cos ^4 x} d x \\
& =\int_\limits0^{\frac{\pi}{2}} \frac{\sin x \cdot \cos x}{\sin ^4 x+\cos ^4 x}\left(x^2-(\pi-x)^2\right) d x \\
& =\int_\limits0^{\frac{\pi}{2}} \frac{\sin x \cdot \cos x\left(2 \pi x-\pi^2\right)}{\sin ^4 x+\cos ^4 x} \\
& =2 \pi \int_\limits0^{\frac{\pi}{2}} \frac{x \sin x \cos x}{\sin ^4 x+\cos 4 x} d x-\pi^2 \int_\limits0^{\frac{\pi}{2}} \frac{\sin x \cos x}{\sin ^4 x+\cos 4 x} d x \\
& =2 \pi \cdot \frac{\pi}{4} \int_\limits0^{\frac{\pi}{2}} \frac{\sin x \cos ^4 x}{\sin ^4 x+\cos ^4 x} d x-\pi^2 \int_\limits0^{\frac{\pi}{2}} \frac{\sin x \cos ^4 x}{\sin ^4 x+\cos ^4 x} d x
\end{aligned}$$

$$\begin{aligned}
& =-\frac{\pi^2}{2} \int_\limits0^{\frac{\pi}{2}} \frac{\sin x \cos x}{\sin ^4 x+\cos ^4 x} d x \\
& =-\frac{\pi^2}{2} \int_\limits0^{\frac{\pi}{2}} \frac{\sin x \cos x d x}{1-2 \sin ^2 x \times \cos ^2 x} \\
& =-\frac{\pi^2}{2} \int_\limits0^{\frac{\pi}{2}} \frac{\sin 2 x}{2-\sin ^2 2 x} d x \\
& =-\frac{\pi^2}{2} \int_\limits0^{\frac{\pi}{2}} \frac{\sin 2 x}{1+\cos ^2 2 x} d x
\end{aligned}$$

Let $$\cos 2 \mathrm{x}=\mathrm{t}$$

</details>

---

### Q116. (JEE MAIN 2024 · medium)

If the integral $$525 \int_\limits0^{\frac{\pi}{2}} \sin 2 x \cos ^{\frac{11}{2}} x\left(1+\operatorname{Cos}^{\frac{5}{2}} x\right)^{\frac{1}{2}} d x$$ is equal to $$(n \sqrt{2}-64)$$, then $$n$$ is equal to _________.


**Answer:** 176

<details><summary>Solution</summary>

$$I=\int_\limits0^{\frac{\pi}{2}} \sin 2 x \cdot(\cos x)^{\frac{11}{2}}\left(1+(\cos x)^{\frac{5}{2}}\right)^{\frac{1}{2}} d x$$

Put $$\cos x=t^2 \Rightarrow \sin x d x=-2 t d t$$

$$\begin{aligned}
& \therefore \mathrm{I}=4 \int_\limits0^1 \mathrm{t}^2 \cdot \mathrm{t}^{11} \sqrt{\left(1+\mathrm{t}^5\right)}(\mathrm{t}) \mathrm{dt} \\
& \mathrm{I}=4 \int_\limits0^1 \mathrm{t}^{14} \sqrt{1+\mathrm{t}^5} \mathrm{dt}
\end{aligned}$$

Put $$1+\mathrm{t}^5=\mathrm{k}^2$$

$$\Rightarrow 5 \mathrm{t}^4 \mathrm{dt}=2 \mathrm{k} \mathrm{dk}$$

$$\therefore \mathrm{I}=4 \cdot \int_\limits1^{\sqrt{2}}\left(\mathrm{k}^2-1\right)^2 \cdot \mathrm{k} \frac{2 \mathrm{k}}{5} \mathrm{dk}$$

$$\mathrm{I}=\frac{8}{5} \int_\limits1^{\sqrt{2}} \mathrm{k}^6-2 \mathrm{k}^4+\mathrm{k}^2 \mathrm{dk}$$

$$\mathrm{I}=\frac{8}{5}\left[\frac{\mathrm{k}^7}{7}-\frac{2 \mathrm{k}^5}{5}+\frac{\mathrm{k}^3}{3}\right]_1^{\sqrt{2}}$$

$$\mathrm{I}=\frac{8}{5}\left[\frac{8 \sqrt{2}}{7}-\frac{8 \sqrt{2}}{5}+\frac{2 \sqrt{2}}{3}-\frac{1}{7}+\frac{2}{5}-\frac{1}{3}\right]$$

$$\begin{aligned}
&\mathrm{I}=\frac{8}{5}\left[\frac{22 \sqrt{2}}{105}-\frac{8}{105}\right]\\
&\therefore 525 \cdot \mathrm{I}=176 \sqrt{2}-64
\end{aligned}$$

</details>

---

### Q117. (JEE MAIN 2024 · hard)

Let $$S=(-1, \infty)$$ and $$f: S \rightarrow \mathbb{R}$$ be defined as

$$f(x)=\int_\limits{-1}^x\left(e^t-1\right)^{11}(2 t-1)^5(t-2)^7(t-3)^{12}(2 t-10)^{61} d t \text {, }$$

Let $$\mathrm{p}=$$ Sum of squares of the values of $$x$$, where $$f(x)$$ attains local maxima on $$S$$, and $$\mathrm{q}=$$ Sum of the values of $$\mathrm{x}$$, where $$f(x)$$ attains local minima on $$S$$. Then, the value of $$p^2+2 q$$ is _________.


**Answer:** 27

<details><summary>Solution</summary>

$$\mathrm{f}^{\prime}(\mathrm{x})=\left(\mathrm{e}^{\mathrm{x}}-1\right)^{11}(2 \mathrm{x}-1)^5(\mathrm{x}-2)^7(\mathrm{x}-3)^{12}(2 \mathrm{x}-10)^{61}$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsnjdht7/4e50bf09-665e-42ec-a15b-ac37fbbf6eff/783c33b0-cc2d-11ee-b20d-39b621d226e3/file-6y3zli1lsnjdht8.png)

Local minima at $$\mathrm{x}=\frac{1}{2}, \mathrm{x}=5$$

Local maxima at $$\mathrm{x}=0, \mathrm{x}=2$$

$$\therefore \mathrm{p}=0+4=4, \mathrm{q}=\frac{1}{2}+5=\frac{11}{2}$$

Then $$p^2+2 q=16+11=27$$

</details>

---

### Q118. (JEE MAIN 2024 · hard)

Let $$f: \mathbb{R} \rightarrow \mathbb{R}$$ be a function defined by $$f(x)=\frac{4^x}{4^x+2}$$ and $$M=\int_\limits{f(a)}^{f(1-a)} x \sin ^4(x(1-x)) d x, N=\int_\limits{f(a)}^{f(1-a)} \sin ^4(x(1-x)) d x ; a \neq \frac{1}{2}$$. If $$\alpha M=\beta N, \alpha, \beta \in \mathbb{N}$$, then the least value of $$\alpha^2+\beta^2$$ is equal to __________.


**Answer:** 5

<details><summary>Solution</summary>

$$\mathrm{f}(\mathrm{a})+\mathrm{f}(1-\mathrm{a})=1$$

$$M=\int_\limits{f(a)}^{f(1-a)}(1-x) \cdot \sin ^4 x(1-x) d x$$

$$\mathrm{M}=\mathrm{N}-\mathrm{M} \qquad 2 \mathrm{M}=\mathrm{N}$$

$$\alpha=2 ; \beta=1 \text {; }$$

Ans. 5

</details>

---

### Q119. (JEE MAIN 2024 · medium)

The value of $$9 \int_\limits0^9\left[\sqrt{\frac{10 x}{x+1}}\right] \mathrm{d} x$$, where $$[t]$$ denotes the greatest integer less than or equal to $$t$$, is


**Answer:** 155

<details><summary>Solution</summary>

$$\begin{array}{ll}
\frac{10 x}{x+1}=1 & \Rightarrow x=\frac{1}{9} \\
\frac{10 x}{x+1}=4 & \Rightarrow x=\frac{2}{3} \\
\frac{10 x}{x+1}=9 & \Rightarrow x=9
\end{array}$$

$$\begin{aligned}
& \mathrm{I}=9\left(\int_\limits0^{1 / 9} 0 \mathrm{dx}+\int_\limits{1 / 9}^{2 / 3} 1\mathrm{d} x+\int_\limits{2 / 3}^9 2 \mathrm{dx}\right) \\
& =155
\end{aligned}$$

</details>

---

### Q120. (JEE MAIN 2024 · medium)

Let the slope of the line $$45 x+5 y+3=0$$ be $$27 r_1+\frac{9 r_2}{2}$$ for some $$r_1, r_2 \in \mathbb{R}$$. Then $$\lim _\limits{x \rightarrow 3}\left(\int_3^x \frac{8 t^2}{\frac{3 r_2 x}{2}-r_2 x^2-r_1 x^3-3 x} d t\right)$$ is equal to _________.


**Answer:** 12

<details><summary>Solution</summary>

According to the question,

$$\begin{aligned}
& 27 r_1+\frac{9 r_2}{2}=-9 \\
& \lim _\limits{x \rightarrow 3} \frac{\int_\limits3^x 8 t^2 d t}{\frac{3 r_2 x}{2}-r_2 x^2-r_1 x^3-3 x} \\
& =\lim _\limits{x \rightarrow 3} \frac{8 x^2}{\frac{3 r_2^2}{2}-2 r_2 x-3 r_1 x^2-3} \text { (using LH' Rule) } \\
& =\frac{72}{\frac{3 r_2}{2}-6 r_2-27 r_1-3} \\
& =\frac{72}{-\frac{9 r_2}{2}-27 r_1-3} \\
& =\frac{72}{9-3}=12
\end{aligned}$$

</details>

---

### Q121. (JEE MAIN 2024 · medium)

If $$\int_\limits{\frac{\pi}{6}}^{\frac{\pi}{3}} \sqrt{1-\sin 2 x} d x=\alpha+\beta \sqrt{2}+\gamma \sqrt{3}$$, where $$\alpha, \beta$$ and $$\gamma$$ are rational numbers, then
$$3 \alpha+4 \beta-\gamma$$ is equal to _________.


**Answer:** 6

<details><summary>Solution</summary>

$$\begin{aligned}
& =\int_\limits{\frac{\pi}{6}}^{\frac{\pi}{3}} \sqrt{1-\sin 2 x} d x \\
& =\int_\limits{\frac{\pi}{6}}^{\frac{\pi}{3}}|\sin x-\cos x| d x \\
& =\int_\limits{\frac{\pi}{6}}^{\frac{\pi}{4}}(\cos x-\sin x) d x+\int_\limits{\frac{\pi}{4}}^{\frac{\pi}{3}}(\sin x-\cos x) d x \\
& =-1+2 \sqrt{2}-\sqrt{3} \\
& =\alpha+\beta \sqrt{2}+\gamma \sqrt{3} \\
& \alpha=-1, \beta=2, \gamma=-1 \\
& 3 \alpha+4 \beta-\gamma=6
\end{aligned}$$

</details>

---

### Q122. (JEE MAIN 2024 · medium)

Let $$f(x)=\int_\limits0^x g(t) \log _{\mathrm{e}}\left(\frac{1-\mathrm{t}}{1+\mathrm{t}}\right) \mathrm{dt}$$, where $$g$$ is a continuous odd function.
If $$\int_{-\pi / 2}^{\pi / 2}\left(f(x)+\frac{x^2 \cos x}{1+\mathrm{e}^x}\right) \mathrm{d} x=\left(\frac{\pi}{\alpha}\right)^2-\alpha$$, then $$\alpha$$ is equal to _________.


**Answer:** 2

<details><summary>Solution</summary>

$$f(x)=\int_\limits0^x g(t) \ln \left(\frac{1-t}{1+t}\right) d t$$

$$f(-x)=\int_\limits0^{-x} g(t) \ln \left(\frac{1-t}{1+t}\right) d t$$

$$f(-x)=-\int_\limits0^x g(-y) \ln \left(\frac{1+y}{1-y}\right) d y$$

$$=-\int_\limits0^x g(y) \ln \left(\frac{1-y}{1+y}\right) d y$$ (g is odd)

$$f(-x)=-f(x) \Rightarrow f$$ is also odd

Now,

$$\begin{aligned}
& I=\int_\limits{-\pi / 2}^{\pi / 2}\left(f(x)+\frac{x^2 \cos x}{1+e^x}\right) d x \quad \text{... (1)}\\
& I=\int_\limits{-\pi / 2}^{\pi / 2}\left(f(-x)+\frac{x^2 e^x \cos x}{1+e^x}\right) d x \quad \text{... (2)}\\
& 2 I=\int_\limits{-\pi / 2}^{\pi / 2} x^2 \cos x d x=2 \int_0^{\pi / 2} x^2 \cos x d x
\end{aligned}$$

$$\begin{aligned}
& I=\left(x^2 \sin x\right)_0^{\pi / 2}-\int_\limits0^{\pi / 2} 2 x \sin x d x \\
& =\frac{\pi^2}{4}-2\left(-x \cos x+\int \cos x d x\right)_0^{\pi / 2} \\
& =\frac{\pi^2}{4}-2(0+1)=\frac{\pi^2}{4}-2 \Rightarrow\left(\frac{\pi}{2}\right)^2-2 \\
& \therefore \alpha=2
\end{aligned}$$

</details>

---

### Q123. (JEE ADVANCED 2024 · medium)

The value of $2 \int\limits_0^{\frac{\pi}{2}} f(x) g(x) d x-\int\limits_0^{\frac{\pi}{2}} g(x) d x$ is ____________.


**Answer:** 0

<details><summary>Solution</summary>

$$\mathrm{I}=2 \int_\limits0^{\frac{\pi}{2}} \underbrace{\sin ^2 \mathrm{x} \cdot \sqrt{\frac{\pi x}{2}-\mathrm{x}^2}}_{\mathrm{i}_1}-\int_\limits0^{\frac{\pi}{2}} \mathrm{~g}(\mathrm{x}) \mathrm{dx}$$

$$\text { Let } I_1=\int_\limits0^{\frac{\pi}{2}} \sin ^2 x \sqrt{\left(\frac{\pi}{4}\right)^2-\left(x-\frac{\pi}{4}\right)^2} \quad \text { (making perfect square) }$$

apply kings

$$I_1=\int_\limits0^{\frac{\pi}{2}} \cos ^2 x \sqrt{\left(\frac{\pi}{4}\right)^2-\left(\frac{\pi}{2}-x\right)^2}$$

add both

$$2 I_1=\int_\limits0^{\frac{\pi}{2}} \sqrt{\left(\frac{\pi}{4}\right)^2-\left(x-\frac{\pi}{4}\right)^2}$$

i.e. $$2 I_1=\int_\limits0^{\frac{\pi}{2}} g(x)$$

Now $$I=2 I_1-\int_\limits0^{\frac{\pi}{2}} g(x)=0$$

</details>

---

### Q124. (JEE ADVANCED 2024 · hard)

The value of $\frac{16}{\pi^3} \int\limits_0^{\frac{\pi}{2}} f(x) g(x) d x$ is ______.


**Answer:** 0.25

<details><summary>Solution</summary>

Now $$I_1=\int_\limits0^{\frac{\pi}{2}} f(x) \cdot g(x) d x=\frac{1}{2} \int_\limits0^{\frac{\pi}{2}} g(x) d x$$

i.e. $$\frac{1}{2} \int_0^{\frac{\pi}{2}} \sqrt{\left(\frac{\pi}{4}\right)^2-\left(x-\frac{\pi}{4}\right)^2} d x$$

Using $$\int \sqrt{a^2-x^2}=\frac{1}{2}\left(x \sqrt{a^2-x^2}+a^2 \sin ^{-1}\left(\frac{x}{a}\right)\right)+C$$

$$\begin{aligned}
& \Rightarrow \frac{1}{2}\left[\frac{\left(x-\frac{\pi}{4}\right)}{2} \sqrt{\frac{\pi x}{2}-x^2}+\frac{\frac{\pi^2}{16}}{2} \sin ^{-1}\left(\frac{x-\frac{\pi}{4}}{\frac{\pi}{4}}\right)\right]_0^{\pi / 2} \\
& \Rightarrow \frac{1}{2}\left[\left(0+\frac{\pi^3}{64}\right)-\left(0+\left(\frac{-\pi^3}{64}\right)\right)\right] \\
& \Rightarrow \frac{1}{2} \times \frac{\pi^3}{32}
\end{aligned}$$

Now $$\frac{16}{\pi^3} \times \frac{\pi^3}{64}=\frac{1}{4}=0.25$$

</details>

---

### Q125. (JEE MAIN 2023 · medium)

For $$\alpha, \beta, \gamma, \delta \in \mathbb{N}$$, if $$\int\left(\left(\frac{x}{e}\right)^{2 x}+\left(\frac{e}{x}\right)^{2 x}\right) \log _{e} x d x=\frac{1}{\alpha}\left(\frac{x}{e}\right)^{\beta x}-\frac{1}{\gamma}\left(\frac{e}{x}\right)^{\delta x}+C$$

, where $$e=\sum_\limits{n=0}^{\infty} \frac{1}{n !}$$ and $$\mathrm{C}$$ is constant of integration, then $$\alpha+2 \beta+3 \gamma-4 \delta$$ is equal to :

A. $$-8$$
B. $$-4$$
C. 1
D. 4

**Answer:** D

<details><summary>Solution</summary>

We have, 

$$\int\left(\left(\frac{x}{e}\right)^{2 x}+\left(\frac{e}{x}\right)^{2 x}\right) \log _{e} x d x=\frac{1}{\alpha}\left(\frac{x}{e}\right)^{\beta x}-\frac{1}{\gamma}\left(\frac{e}{x}\right)^{\delta x}+C$$

$$
\begin{aligned}
\left(\frac{x}{e}\right)^{2 x} & =\left(\frac{e^{\log _e x}}{e}\right)^{2 x} \left[\because x=e^{\log _e x}\right]
\\\\
& =e^{2\left(x \log _e x-x\right)} .........(i)
\end{aligned}
$$

$$
\text { Also, }\left(\frac{e}{x}\right)^{2 x}=\left(\frac{x}{e}\right)^{-2 x}=e^{-2\left(x \log _e x-x\right)}
$$ .........(ii)

Let, 

$$
\begin{aligned}
I & =\int\left[\left(\frac{x}{e}\right)^{2 x}+\left(\frac{e}{x}\right)^{2 x}\right] \log _e x d x \\\\
& =\int\left[e^{2\left(x \log _e x-x\right)}+e^{-2\left(x \log _e x-x\right)}\right] \log _e x d x ~~~~\text{ [From Eqs. (i) and (ii)] }
\end{aligned}
$$

Let $x \log _e x-x=t$

$$
\log _e x d x=d t
$$

$$
\begin{aligned}
I & =\int\left(e^{2 t}+e^{-2 t}\right) d t=\frac{e^{2 t}}{2}-\frac{e^{-2 t}}{2}+C \\\\
& =\frac{1}{2}\left(\frac{x}{e}\right)^{2 x}-\frac{1}{2}\left(\frac{e}{x}\right)^{2 x}+C
\end{aligned}
$$

On comparing I with $\frac{1}{\alpha}\left(\frac{x}{e}\right)^{\beta x}-\frac{1}{\gamma}\left(\frac{e}{x}\right)^{\delta x}+C$

$$
\begin{aligned}
& \alpha=2, \beta=2, \gamma=2, \delta=2 \\\\
& \therefore \alpha+2 \beta+3 \gamma-4 \delta=2+2 \times 2+3 \times 2-4 \times 2=4
\end{aligned}
$$

</details>

---

### Q126. (JEE MAIN 2023 · medium)

If $$I(x) = \int {{e^{{{\sin }^2}x}}(\cos x\sin 2x - \sin x)dx} $$ and $$I(0) = 1$$, then $$I\left( {{\pi  \over 3}} \right)$$ is equal to :

A. $$ - {e^{{3 \over 4}}}$$
B. $$ - {1 \over 2}{e^{{3 \over 4}}}$$
C. $${e^{{3 \over 4}}}$$
D. $${1 \over 2}{e^{{3 \over 4}}}$$

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Given, } I(x)=\int e^{\sin ^2 x}(\cos x \sin 2 x-\sin x) d x \\\\
& =\int e^{\sin ^2 x} \cdot \cos x \cdot \sin 2 x d x-\int \sin x e^{\sin ^2 x} d x \\\\
& =\int \frac{\cos x}{\mathrm{I}} \cdot \frac{e^{\sin ^2 x} \cdot \sin 2 x}{\mathrm{II}} d x-\int \sin x \cdot e^{\sin ^2 x} d x \\\\
& =\cos x \cdot e^{\sin ^2 x}-\int(-\sin x) e^{\sin ^2 x} d x-\int \sin x e^{\sin ^2 x} d x \\\\
& =\cos x \cdot e^{\sin ^2 x}+\int \sin x e^{\sin ^2 x} \cdot d x-\int \sin x \cdot e^{\sin ^2 x} d x+C
\end{aligned}
$$

$I(x)=e^{\sin ^2 x} \cdot \cos x+C$

Given, $I(0)=1 \Rightarrow C=0$

So, $ I(x)=e^{\sin ^2 x} \cdot \cos x$

$$
\Rightarrow I(\pi / 3)=e^{3 / 4} \cdot \frac{1}{2}=\frac{e^{3 / 4}}{2}
$$

</details>

---

### Q127. (JEE MAIN 2023 · hard)

The integral $$
\int\left[\left(\frac{x}{2}\right)^x+\left(\frac{2}{x}\right)^x\right] \ln \left(\frac{e x}{2}\right) d x
$$ is equal to :

A. $$\left(\frac{x}{2}\right)^{x}+\left(\frac{2}{x}\right)^{x}+C$$
B. $$\left(\frac{x}{2}\right)^{x}-\left(\frac{2}{x}\right)^{x}+C$$
C. $$\left(\frac{x}{2}\right)^{x} \log _{2}\left(\frac{2}{x}\right)+C$$
D. None

**Answer:** B

<details><summary>Solution</summary>

To solve the integral:

$ I = \int\left[\left(\frac{x}{2}\right)^x+\left(\frac{2}{x}\right)^x\right] \ln \left(\frac{e x}{2}\right) \, dx $

we start by simplifying the logarithmic term:

$ \ln\left(\frac{e x}{2}\right) = \ln(e) + \ln\left(\frac{x}{2}\right) = 1 + \ln\left(\frac{x}{2}\right) $

So the integral becomes:

$ I = \int \left[ \left( \frac{x}{2} \right)^x + \left( \frac{2}{x} \right)^x \right] \left[ 1 + \ln\left( \frac{x}{2} \right) \right] \, dx $

Let's denote:

$ A = \left( \dfrac{x}{2} \right)^x $

$ B = \left( \dfrac{2}{x} \right)^x $

Then, the integral can be split:

$ I = \int \left[ A(1 + \ln\left( \frac{x}{2} \right)) + B(1 + \ln\left( \frac{x}{2} \right)) \right] \, dx $

Calculating $ \int A(1 + \ln\left( \frac{x}{2} \right)) \, dx $:

First, find the derivative of $ A $:

$ \frac{dA}{dx} = A \left[ \ln\left( \frac{x}{2} \right) + 1 \right] $

This means:

$ A \left[ 1 + \ln\left( \frac{x}{2} \right) \right] = \frac{dA}{dx} $

Therefore:

$ \int A \left[ 1 + \ln\left( \frac{x}{2} \right) \right] \, dx = \int \frac{dA}{dx} \, dx = A + C_1 = \left( \frac{x}{2} \right)^x + C_1 $

Calculating $ \int B(1 + \ln\left( \frac{x}{2} \right)) \, dx $:

Note that:

$ \ln\left( \frac{x}{2} \right) = \ln x - \ln 2 $

$ \ln\left( \frac{2}{x} \right) = \ln 2 - \ln x $

The derivative of $ B $ is:

$ \frac{dB}{dx} = B \left[ \ln\left( \frac{2}{x} \right) + 1 \right] = B \left[ \ln 2 - \ln x + 1 \right] $

But in our integrand, we have $ B \left[ 1 + \ln\left( \frac{x}{2} \right) \right] = B \left[ 1 + \ln x - \ln 2 \right] $. Notice that:

$ 1 + \ln x - \ln 2 = - \left( \ln 2 - \ln x + 1 \right) $

Thus:

$ B \left[ 1 + \ln\left( \frac{x}{2} \right) \right] = - \frac{dB}{dx} $

Therefore:

$ \int B \left[ 1 + \ln\left( \frac{x}{2} \right) \right] \, dx = -\int \frac{dB}{dx} \, dx = -B + C_2 = -\left( \frac{2}{x} \right)^x + C_2 $

Combining the Results:

Adding both integrals:

$ I = \left( \frac{x}{2} \right)^x - \left( \frac{2}{x} \right)^x + C $

**Answer: Option B**

$ \left( \frac{x}{2} \right)^x - \left( \frac{2}{x} \right)^x + C $

</details>

---

### Q128. (JEE MAIN 2023 · hard)

Let $$I(x)=\int \frac{(x+1)}{x\left(1+x e^{x}\right)^{2}} d x, x > 0$$. If $$\lim_\limits{x \rightarrow \infty} I(x)=0$$, then $$I(1)$$ is equal to :

A. $$\frac{e+1}{e+2}-\log _{e}(e+1)$$
B. $$\frac{e+1}{e+2}+\log _{e}(e+1)$$
C. $$\frac{e+2}{e+1}-\log _{e}(e+1)$$
D. $$\frac{e+2}{e+1}+\log _{e}(e+1)$$

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{I}=\int \frac{x+1}{x\left(1+x e^x\right)^2} d x \\\\
& \text { Put } 1+x e^x=t \Rightarrow x e^x=t-1 \\\\
& \Rightarrow\left(x e^x+e^x\right) d x=d t \\\\
& \Rightarrow e^x(x+1) d x=d t
\end{aligned}
$$

$$
\therefore I=\int \frac{d t}{e^x \cdot x t^2}=\int \frac{d t}{(t-1) t^2}
$$

Let $\frac{1}{t^2(t-1)}=\frac{\mathrm{A}}{(t-1)}+\frac{\mathrm{B} t+\mathrm{C}}{t^2}$

$$
\Rightarrow 1=\mathrm{A} t^2+(\mathrm{B} t+\mathrm{C})(t-1)
$$

Comparing coefficients of $t^2, t$ and constant terms, we get

$$
A+B=0, C-B=0,-C=1
$$

On solving above equations, we get

$$
\begin{aligned}
& \mathrm{C}=-1,=\mathrm{B}, \mathrm{A}=1 \\\\
& \therefore \mathrm{I}=\int \frac{1}{t-1} d t+\int \frac{-t-1}{t^2} d t \\\\
& =\int \frac{1}{t-1} d t-\int \frac{1}{t} d t-\int \frac{1}{t^2} d t \\\\
& =\log |t-1|-\log |t|+\frac{1}{t}+\mathrm{C} \\\\
& \Rightarrow \mathrm{I}=\log \left|x e^x\right|-\log \left|1+x e^x\right|+\frac{1}{1+x e^x}+c
\end{aligned}
$$

$$
=\log \left|\frac{x e^x}{1+x e^x}\right|+\frac{1}{1+x e^x}+C
$$

Now, $\lim _{x \rightarrow \infty} \mathrm{I}(x)=0$

$$
\begin{aligned}
& \Rightarrow \lim _{x \rightarrow \infty}\left\{\log \left|\frac{x e^x}{1+x e^x}\right|+\frac{1}{1+x e^x}+\mathrm{C}\right\}=0 \\\\
& \Rightarrow \lim _{x \rightarrow \infty}\left\{\log \left|\frac{e^x}{\frac{1}{x}+e^x}\right|+\frac{\frac{1}{x}}{\frac{1}{x}+e^x}+\mathrm{C}\right\} \\\\
& \Rightarrow 0+0+\mathrm{C}=0 \Rightarrow \mathrm{C}=0 \\\\
& \therefore \mathrm{I}(x)=\log \left|\frac{x e^x}{1+x e^x}\right|+\frac{1}{1+x e^x} \\\\
& \Rightarrow \mathrm{I}(1)=\log \left|\frac{e}{1+e}\right|+\frac{1}{1+e}=1-\log (1+e)+\frac{1}{1+e} \\\\
& =\frac{2+e}{1+e}-\log |1+e|
\end{aligned}
$$

</details>

---

### Q129. (JEE MAIN 2023 · hard)

Let $$I(x)=\int \frac{x^{2}\left(x \sec ^{2} x+\tan x\right)}{(x \tan x+1)^{2}} d x$$. If $$I(0)=0$$, then $$I\left(\frac{\pi}{4}\right)$$ is equal to :

A. $$\log _{e} \frac{(\pi+4)^{2}}{32}-\frac{\pi^{2}}{4(\pi+4)}$$
B. $$\log _{e} \frac{(\pi+4)^{2}}{16}-\frac{\pi^{2}}{4(\pi+4)}$$
C. $$\log _{e} \frac{(\pi+4)^{2}}{16}+\frac{\pi^{2}}{4(\pi+4)}$$
D. $$\log _{e} \frac{(\pi+4)^{2}}{32}+\frac{\pi^{2}}{4(\pi+4)}$$

**Answer:** A

<details><summary>Solution</summary>

We have,

$$
\begin{aligned}
I(x)= & \int \frac{x^2\left(x \sec ^2 x+\tan x\right)}{(x \tan x+1)^2} d x \\\\
= & x^2 \int \frac{x \sec ^2 x+\tan x}{(x \tan x+1)^2} d x \\\\
& \quad-\int\left\{\frac{d}{d x}\left(x^2\right) \int \frac{x \sec ^2 x+\tan x}{(x \tan x+1)^2} d x\right\} d x \text { (integration by parts) }
\end{aligned}
$$

$$
=x^2\left(\frac{-1}{x \tan x+1}\right)+\int \frac{2 x}{x \tan x+1} d x
$$

Now, let 

$$
\begin{aligned}
I_1 & =2 \int \frac{x}{x \tan x+1} d x \\\\
& =2 \int \frac{x \cos x}{x \sin x+\cos x} d x
\end{aligned}
$$

$$
\begin{aligned}
& \text { On putting } x \sin x+\cos x=t \\\\
& \Rightarrow  (x \cos x+\sin x-\sin x) d x=d t \\\\
& \Rightarrow  x \cos x d x=d t
\end{aligned}
$$

$$
\begin{aligned}
&\therefore I_1 =2 \int \frac{d t}{t}=2 \log t+c \\\\
& =2 \log (x \sin x+\cos x)+c
\end{aligned}
$$

$$
\begin{gathered}
\therefore I(x)=\frac{-x^2}{x \tan x+1}+2 \log(x \sin x+\cos x)+c
\end{gathered}
$$

When, $x=0$, then

$$
\begin{array}{ll} 
& I(0)=0+2 \log (1)+c=0 \\\\
&\Rightarrow c=0 \\\\
&\therefore I(x)=\frac{-x^2}{x \tan x+1}+2 \log (x \sin x+\cos x)
\end{array}
$$

$$
\begin{aligned}
&\therefore I(x) =\frac{-x^2}{x \tan x+1}+2 \log (x \sin x+\cos x) \\\\
&\Rightarrow I\left(\frac{\pi}{4}\right) =\frac{-\frac{\pi^2}{16}}{\frac{\pi}{4}+1}+2 \log \left(\frac{\pi}{4} \times \frac{1}{\sqrt{2}}+\frac{1}{\sqrt{2}}\right) \\\\
& =\log \left(\frac{(\pi+4)^2}{32}\right)-\frac{\pi^2}{4(\pi+4)}
\end{aligned}
$$

</details>

---

### Q130. (JEE MAIN 2023 · medium)

Let $$f(x) = \int {{{2x} \over {({x^2} + 1)({x^2} + 3)}}dx} $$. If $$f(3) = {1 \over 2}({\log _e}5 - {\log _e}6)$$, then $$f(4)$$ is equal to

A. $${\log _e}19 - {\log _e}20$$
B. $${\log _e}17 - {\log _e}18$$
C. $${1 \over 2}({\log _e}19 - {\log _e}17)$$
D. $${1 \over 2}({\log _e}17 - {\log _e}19)$$

**Answer:** D

<details><summary>Solution</summary>

$f(x)=\int \frac{2 x}{\left(x^{2}+1\right)\left(x^{2}+3\right)} d x$

$$
\begin{aligned}
& \text { Put } x^{2}=t \Rightarrow 2 x d x=d t \\\\
& f(x)=\int \frac{d t}{(t+1)(t+3)}=\int \frac{d t}{(t+2)^{2}-1} \\\\
& =\frac{1}{2} \log _{e}\left|\frac{t+1}{t+3}\right|+C \\\\
& f(x)=\frac{1}{2} \log _{e}\left(\frac{x^{2}+1}{x^{2}+3}\right)+C \Rightarrow \\\\
& f(3)=\frac{1}{2} \log _{e}\left(\frac{10}{12}\right)+C \\\\
& \because f(3)+\frac{1}{2}\left(\log _{e} 5-\log _{e} 6\right) \Rightarrow C=0 \\\\
& f(x)=\frac{1}{2} \log _{e}\left(\frac{x^{2}+1}{x^{2}+3}\right) \Rightarrow \\\\
& f(4)=\frac{1}{2}\left(\log _{e} 17-\log _{e} 19\right)
\end{aligned}
$$

</details>

---

### Q131. (JEE MAIN 2023 · hard)

Let $f(x)=\int \frac{d x}{\left(3+4 x^{2}\right) \sqrt{4-3 x^{2}}},|x|0$, then $\alpha^{2}+\beta^{2}$ is equal to ____________.


**Answer:** 28

<details><summary>Solution</summary>

$$
\begin{aligned}
& f(x)=\int \frac{d x}{\left(3+4 x^2\right) \sqrt{4-3 x^2}} \\\\
& x=\frac{1}{t} \\\\
& =\int \frac{\frac{-1}{t^2} d t}{\frac{\left(3 t^2+4\right)}{t^2} \frac{\sqrt{4 t^2-3}}{t}} \\\\
& =\int \frac{-d t \cdot t}{\left(3 t^2+4\right) \sqrt{4 t^2-3}}: \text { Put } 4 t^2-3=z^2 \\\\
& =-\frac{1}{4} \int \frac{z d z}{\left(3\left(\frac{z^2+3}{4}\right)+4\right) z}
\end{aligned}
$$

$$
\begin{aligned}
& =\int \frac{-d z}{3 z^2+25}=-\frac{1}{3} \int \frac{\mathrm{dz}}{\mathrm{z}^2+\left(\frac{5}{\sqrt{3}}\right)^2} \\\\
& =-\frac{1}{3} \frac{\sqrt{3}}{5} \tan ^{-1}\left(\frac{\sqrt{3} z}{5}\right)+C \\\\
& =-\frac{1}{5 \sqrt{3}} \tan ^{-1}\left(\frac{\sqrt{3}}{5} \sqrt{4 t^2-3}\right)+C \\\\
& f(x)=-\frac{1}{5 \sqrt{3}} \tan ^{-1}\left(\frac{\sqrt{3}}{5} \sqrt{\frac{4-3 \mathrm{x}^2}{x^2}}\right)+C \\\\
& \because \mathrm{f}(0)=0 \because \mathrm{c}=\frac{\pi}{10 \sqrt{3}}
\end{aligned}
$$

$$
\begin{aligned}
& f(1)=-\frac{1}{5 \sqrt{3}} \tan ^{-1}\left(\frac{\sqrt{3}}{5}\right)+\frac{\pi}{10 \sqrt{3}} \\\\
& f(1)=\frac{1}{5 \sqrt{3}} \cot ^{-1}\left(\frac{\sqrt{3}}{5}\right)=\frac{1}{5 \sqrt{3}} \tan ^{-1}\left(\frac{5}{\sqrt{3}}\right) \\\\
& \alpha=5: \beta=\sqrt{3} \therefore \alpha^2+\beta^2=28
\end{aligned}
$$

</details>

---

### Q132. (JEE MAIN 2023 · medium)

Let $$I(x)=\int \sqrt{\frac{x+7}{x}} \mathrm{~d} x$$ and $$I(9)=12+7 \log _{e} 7$$. If $$I(1)=\alpha+7 \log _{e}(1+2 \sqrt{2})$$, then $$\alpha^{4}$$ is equal to _________.


**Answer:** 64

<details><summary>Solution</summary>

Given integral: $$\int \sqrt{\frac{x+7}{x}} \, dx$$

Let's make the substitution $$x = t^2$$. Then, $$dx = 2t \, dt$$.

Substituting these values, the integral becomes :

$$\int 2 \sqrt{t^2 + 7} \, dt$$

Now, let's evaluate this integral :

$$I(t) = 2\left(\frac{t}{2} \sqrt{t^2+7} + \frac{7}{2} \ln\left|t + \sqrt{t^2+7}\right|\right) + C$$

Substituting back $$t = \sqrt{x}$$, we have :

$$I(x) = 2\left(\frac{\sqrt{x}}{2} \sqrt{x+7} + \frac{7}{2} \ln\left|\sqrt{x} + \sqrt{x+7}\right|\right) + C$$

Simplifying further :

$$I(x) = \sqrt{x} \sqrt{x+7} + 7 \ln\left|\sqrt{x} + \sqrt{x+7}\right| + C$$
We are given that $$I(9) = 12+7 \ln 7$$.

Let's substitute $$x = 9$$ and solve for the constant $$C$$:

$$12+7 \ln 7 = \sqrt{9} \sqrt{9+7}+7 \ln |\sqrt{9}+\sqrt{9+7}|+C$$

$$ \Rightarrow $$ $$12+7 \ln 7 = 3 \sqrt{16}+7 \ln |\sqrt{9}+\sqrt{16}|+C$$

$$ \Rightarrow $$ $$12+7 \ln 7 = 3 \cdot 4+7 \ln (3+\sqrt{16})+C$$

$$ \Rightarrow $$ $$12+7 \ln 7 = 12+7 \ln (3+4)+C$$

$$ \Rightarrow $$ $$12+7 \ln 7 = 12+7 \ln 7+C$$

From this equation, we can see that $$C = 0$$.

Now, we need to calculate $$I(1)$$ :

$$I(1) = \sqrt{1} \sqrt{1+7}+7 \ln |\sqrt{1}+\sqrt{1+7}|$$

$$ \Rightarrow $$ $$I(1) = 1 \sqrt{8}+7 \ln (1+\sqrt{8})$$

$$ \Rightarrow $$ $$I(1) = \sqrt{8}+7 \ln (1+2 \sqrt{2})$$

Therefore, $$\alpha = \sqrt{8}$$.

Finally, to find $$\alpha^4$$:

$$\alpha^4 = \left(\sqrt{8}\right)^4$$

$$ \Rightarrow $$ $$\alpha^4 = 8^2$$

$$ \Rightarrow $$ $$\alpha^4 = 64$$

Hence, $$\alpha^4$$ is equal to 64.

</details>

---

### Q133. (JEE MAIN 2023 · hard)

If $\int \sqrt{\sec 2 x-1} d x=\alpha \log _e\left|\cos 2 x+\beta+\sqrt{\cos 2 x\left(1+\cos \frac{1}{\beta} x\right)}\right|+$ constant, then $\beta-\alpha$ is equal to ____________.


**Answer:** 1

<details><summary>Solution</summary>

$$I = \int {\sqrt {\sec 2x - 1} dx=\int {\sqrt {{{1 - \cos 2x} \over {\cos 2x}}} dx} } $$

$$ = \int {\sqrt {{{2{{\sin }^2}x} \over {2{{\cos }^2}x - 1}}} dx} $$

Let $$\sqrt {2\cos } x = t - \sqrt 2 \sin xdx = dt$$

$$I = \int { - {{dt} \over {\sqrt {{t^2} - 1} }} =  - \ln \left| {t + \sqrt {{t^2} - {a^2}} } \right| + c} $$

$$ =  - \ln \left| {\sqrt 2 \cos x + \sqrt {2{{\cos }^2}} x - 1} \right| + c$$

$$ =  - {1 \over 2}\ln \left| {2{{\cos }^2}x + \cos 2x + 2\sqrt 2 \sqrt {\cos 2x.{{\cos }^2}x} } \right| + c$$

$$ =  - {1 \over 2}\ln \left| {2\cos 2x + 1 + 2\sqrt {\cos 2x(1 + \cos 2x)} } \right| + c$$

$$ =  - {1 \over 2}\ln \left| {\cos 2x + {1 \over 2} + \sqrt {\cos 2x(1 + \cos 2x)} } \right| + c$$

$$\therefore$$ $$\alpha  = {{ - 1} \over 2},\beta  = {1 \over 2}$$

$$\therefore$$ $$\beta  - \alpha  = 1$$

</details>

---

### Q134. (JEE MAIN 2023 · medium)

If $\int\limits_{0}^{1} \frac{1}{\left(5+2 x-2 x^{2}\right)\left(1+e^{(2-4 x)}\right)} d x=\frac{1}{\alpha} \log _{e}\left(\frac{\alpha+1}{\beta}\right), \alpha, \beta>0$, then $\alpha^{4}-\beta^{4}$

is equal to :

A. -21
B. 21
C. 19
D. 0

**Answer:** B

<details><summary>Solution</summary>

- The given integral is:

$$
I=\int_0^1 \frac{dx}{\left(5+2x-2x^2\right)\left(1+e^{2-4x}\right)}
$$ .............(i)

- Perform a substitution, $x \rightarrow 1-x$. This gives:

$$
I=\int_0^1 \frac{dx}{\left(5+2(1-x)-2(1-x)^2\right)\left(1+e^{2-4(1-x)}\right)}
$$

- Simplify the expression inside the integral:

$$
I=\int_0^1 \frac{dx}{\left(5+2-2x-2(1-2x+x^2)\right)\left(1+e^{4x -2}\right)}
$$ ............(ii)

- Add the original integral (i) and the integral after substitution (ii):

$$
2I=\int_0^1 \frac{dx}{5+2x-2x^2}
$$

- Factor the quadratic expression in the denominator:

$$
2I=\int_0^1 \frac{dx}{2\left(\frac{11}{4}-\left(x-\frac{1}{2}\right)^2\right)}
$$

- To solve this integral, we can perform a change of variables using the substitution 

$x-\frac{1}{2}= \frac{\sqrt{11}}{2}\tan{u}$, then $dx=\frac{\sqrt{11}}{2}\sec^2{u} du$:

$$
I=\frac{1}{\sqrt{11}}\int \frac{\sec^2{u}}{1+\tan^2{u}}du
$$

- Using the identity $\sec^2{u}=1+\tan^2{u}$:

$$
I=\frac{1}{\sqrt{11}}\int du = \frac{1}{\sqrt{11}}(u+C)
$$

- Now we need to find the limits of the integral after the substitution. If $x=0$, then $u=\tan^{-1}\left(-\frac{1}{\sqrt{11}}\right)$. If $x=1$, then $u=\tan^{-1}\left(\frac{1}{\sqrt{11}}\right)$. So, the integral becomes:

$$
I=\frac{1}{\sqrt{11}}\left[\tan^{-1}\left(\frac{1}{\sqrt{11}}\right)-\tan^{-1}\left(-\frac{1}{\sqrt{11}}\right)\right]
$$

- Using the properties of the arctangent function, we can rewrite the integral as:

$$
I=\frac{1}{\sqrt{11}} \ln\left(\frac{\sqrt{11}+1}{\sqrt{10}}\right)
$$

- From this result, we have $\alpha=\sqrt{11}$ and $\beta=\sqrt{10}$. Now, we can find $\alpha^4 - \beta^4$:

$$
\alpha^4 - \beta^4 = (11)^2 - (10)^2 = 121 - 100 = 21
$$

Thus, $\alpha^4 - \beta^4 = 21$.

</details>

---

### Q135. (JEE MAIN 2023 · hard)

The value of $${{{e^{ - {\pi  \over 4}}} + \int\limits_0^{{\pi  \over 4}} {{e^{ - x}}{{\tan }^{50}}xdx} } \over {\int\limits_0^{{\pi  \over 4}} {{e^{ - x}}({{\tan }^{49}}x + {{\tan }^{51}}x)dx} }}$$ is

A. 51
B. 50
C. 25
D. 49

**Answer:** B

<details><summary>Solution</summary>

We're given the expression:

$$\frac{e^{-\pi/4} + \int_0^{\pi / 4} e^{-x} \tan ^{50} x dx}{\int_0^{\pi / 4} e^{-x}(\tan x)^{49} dx + \int_0^{\pi / 4} e^{-x}(\tan x)^{51} dx}$$

Notice that the integrals in the numerator and denominator have the same form. They both involve an integral of $e^{-x} \tan^n x$ from 0 to $\pi / 4$, where $n$ is an integer. Let's denote this integral as $I(n)$:

$$I(n) = \int_0^{\pi / 4} e^{-x} \tan^n x dx$$

We can then rewrite the original expression in terms of $I(n)$:

$$\frac{e^{-\pi/4} + I(50)}{I(49) + I(51)}$$

Now, we'll apply the method of integration by parts, which states that for two functions $u(x)$ and $v(x)$:

$$\int u dv = uv - \int v du$$

We'll choose:

$$u = \tan^n x, \quad dv = e^{-x} dx$$

Then we get:

$$du = n \tan^{n-1} x \sec^2 x dx, \quad v = -e^{-x}$$

Applying integration by parts, we have:

$$I(n) = -e^{-x} \tan^n x \Bigg|_0^{\pi / 4} + n \int_0^{\pi / 4} e^{-x} \tan^{n-1} x \sec^2 x dx$$

Since $\tan(\pi / 4) = 1$, the first term evaluates to:

$$-e^{-\pi / 4}$$

The second term becomes:

$$n \int_0^{\pi / 4} e^{-x} \tan^{n-1} x (1 + \tan^2 x) dx = n \int_0^{\pi / 4} e^{-x} \tan^{n-1} x dx + n \int_0^{\pi / 4} e^{-x} \tan^{n+1} x dx$$

This is equal to:

$$n(I(n-1) + I(n+1))$$

So we have:

$$I(n) = -e^{-\pi / 4} + n(I(n-1) + I(n+1))$$

Now we can substitute $n = 50$ into this equation:

$$I(50) = -e^{-\pi / 4} + 50(I(49) + I(51))$$

So the original expression becomes:

$$\frac{e^{-\pi/4} + I(50)}{I(49) + I(51)} = \frac{e^{-\pi/4} - e^{-\pi / 4} + 50(I(49) + I(51))}{I(49) + I(51)} = 50$$

</details>

---

### Q136. (JEE MAIN 2023 · medium)

Among

(S1): $$\lim_\limits{n \rightarrow \infty} \frac{1}{n^{2}}(2+4+6+\ldots \ldots+2 n)=1$$

(S2) : $$\lim_\limits{n \rightarrow \infty} \frac{1}{n^{16}}\left(1^{15}+2^{15}+3^{15}+\ldots \ldots+n^{15}\right)=\frac{1}{16}$$

A. Only (S1) is true
B. Both (S1) and (S2) are true
C. Both (S1) and (S2) are false
D. Only (S2) is true

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& S_1: \lim _{n \rightarrow \infty} \frac{1}{n^2}[2+4+6+\ldots+2 n] \\\\
& \lim _{n \rightarrow \infty} 2 \frac{n(n+1)}{2 n^2}=1 \\\\

& S_2: \lim _{n \rightarrow \infty} \frac{1}{n^{16}}\left(\sum r^{15}\right)=\lim _{n \rightarrow \infty} \frac{1}{n} \sum\left(\frac{r}{n}\right)^{15} \\\\
& =\int_0^1 x^{15} d x=\frac{1}{16} \\\\

& \therefore \text { Both } S_1 \text { and } S_2 \text { are correct. }
\end{aligned}
$$

</details>

---

### Q137. (JEE MAIN 2023 · medium)

$$\int_\limits{0}^{\infty} \frac{6}{e^{3 x}+6 e^{2 x}+11 e^{x}+6} d x=$$

A. $$\log _{e}\left(\frac{256}{81}\right)$$
B. $$\log _{e}\left(\frac{64}{27}\right)$$
C. $$\log _{e}\left(\frac{32}{27}\right)$$
D. $$\log _{e}\left(\frac{512}{81}\right)$$

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{l}=\int_0^{\infty} \frac{6}{\left(\mathrm{e}^{\mathrm{x}}+1\right)\left(\mathrm{e}^{\mathrm{x}}+2\right)\left(\mathrm{e}^{\mathrm{x}}+3\right)} \mathrm{dx} \\\\
& =6 \int_0^{\infty}\left(\frac{\frac{1}{2}}{\mathrm{e}^{\mathrm{x}}+1}+\frac{-1}{\mathrm{e}^{\mathrm{x}}+2}+\frac{\frac{1}{2}}{\mathrm{e}^{\mathrm{x}}+3}\right) \mathrm{dx} \\\\
& =3 \int_0^{\infty} \frac{\mathrm{e}^{-\mathrm{x}}}{1+\mathrm{e}^{-\mathrm{x}}} \mathrm{dx}-6 \int_0^{\infty} \frac{\mathrm{e}^{-\mathrm{x}} \mathrm{dx}}{1+2 \mathrm{e}^{-\mathrm{x}}}+3 \int_0^{\infty} \frac{\mathrm{e}^{-\mathrm{x}}}{1+3 \mathrm{e}^{-\mathrm{x}}} \mathrm{dx} \\\\
& =3\left[-\ln \left(1+\mathrm{e}^{-\mathrm{x}}\right)\right]_0^{\infty}+6 \frac{1}{2}\left[\ln \left(1+2 \mathrm{e}^{-\mathrm{x}}\right)\right]_0^{\infty}  -\frac{3}{3}\left[\ln \left(1+3 \mathrm{e}^{-\mathrm{x}}\right)\right]_0^{\infty} \\\\
& =3 \ln 2-3 \ln 3+\ln 4 \\\\
& =3 \ln \frac{2}{3}+\ln 4 \\\\
& =\ln \frac{32}{27}
\end{aligned}
$$

</details>

---

### Q138. (JEE MAIN 2023 · medium)

If $$f: \mathbb{R} \rightarrow \mathbb{R}$$ be a continuous function satisfying $$\int_\limits{0}^{\frac{\pi}{2}} f(\sin 2 x) \sin x d x+\alpha \int_\limits{0}^{\frac{\pi}{4}} f(\cos 2 x) \cos x d x=0$$, then the value of $$\alpha$$ is :

A. $$-\sqrt{3}$$
B. $$\sqrt{2}$$
C. $$-\sqrt{2}$$
D. $$\sqrt{3}$$

**Answer:** C

<details><summary>Solution</summary>

The integral equation is given by :

$$\int\limits_0^{\frac{\pi}{2}} f(\sin 2x) \sin x \, dx + \alpha \int\limits_0^{\frac{\pi}{4}} f(\cos 2x) \cos x \, dx = 0$$

Step 1 : Break the first integral into two parts :

$$I = \int\limits_0^{\frac{\pi}{4}} f(\sin 2x) \sin x \, dx + \int\limits_{\frac{\pi}{4}}^{\frac{\pi}{2}} f(\sin 2x) \sin x \, dx + \alpha \int\limits_0^{\frac{\pi}{4}} f(\cos 2x) \cos x \, dx$$

3. Apply the King's property, $\int\limits_a^b f(x) dx = \int\limits_a^b f(a+b-x) dx$, to the first integral and substitute $x - \frac{\pi}{4} = t$ in the second integral. 

This gives :

$$
\int\limits_0^{\frac{\pi}{4}} f(\cos 2x) \sin(\frac{\pi}{4}-x) \, dx + \int\limits_0^{\frac{\pi}{4}} f(\cos 2t) \sin(\frac{\pi}{4}+t) \, dt + \alpha \int\limits_0^{\frac{\pi}{4}} f(\cos 2x) \cos x \, dx = 0
$$

$$
\int\limits_0^{\frac{\pi}{4}} f(\cos 2x) [2 \sin \frac{\pi}{4} \cos x + \alpha \cos x] \, dx = 0
$$

Then, noticing that $2 \sin \frac{\pi}{4} = \sqrt{2}$, you can factor out the term $\cos x$:

$$
= (\alpha + \sqrt{2}) \int\limits_0^{\frac{\pi}{4}} f(\cos 2x) \cos x \, dx = 0
$$

In order for this equation to hold true, either the integral of the function is zero, or the term outside the integral is zero. Since we have no reason to assume that the integral of the function is zero, we set the term outside the integral to zero, yielding the solution:

$$
\alpha + \sqrt{2} = 0 \Rightarrow \alpha = -\sqrt{2}
$$

So, the correct answer to the original problem is $\alpha = -\sqrt{2}$, which corresponds to Option C.

</details>

---

### Q139. (JEE MAIN 2023 · medium)

Let the function $$f:[0,2] \rightarrow \mathbb{R}$$ be defined as

$$f(x)= \begin{cases}e^{\min \left\{x^{2}, x-[x]\right\},} & x \in[0,1) \\ e^{\left[x-\log _{e} x\right]}, & x \in[1,2]\end{cases}$$

where $$[t]$$ denotes the greatest integer less than or equal to $$t$$. Then the value of the integral $$\int_\limits{0}^{2} x f(x) d x$$ is :

A. $$2 e-1$$
B. $$2 e-\frac{1}{2}$$
C. $$1+\frac{3 e}{2}$$
D. $$(e-1)\left(e^{2}+\frac{1}{2}\right)$$

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
\operatorname{Minimum}\left\{\mathrm{x}^2,\{\mathrm{x}\}\right\} & =\mathrm{x}^2 ; \mathrm{x} \in[0,1) \\\\
{\left[\mathrm{x}-\log _{\mathrm{e}} \mathrm{x}\right] } & =1 ; \mathrm{x} \in[1,2)
\end{aligned}
$$

$$
\therefore \mathrm{f}(\mathrm{x})=\left\{\begin{array}{l}
\mathrm{e}^{\mathrm{x}^2} ; \mathrm{x} \in[0,1) \\\\
\mathrm{e} ; \mathrm{x} \in[1,2)
\end{array}\right.
$$

$$
\begin{aligned}
& \int\limits_0^2 x f(x)=\int\limits_0^1 x \cdot e^{x^2} d x+\int\limits_1^2 x \cdot e d x \\\\
& x^2=t \Rightarrow 2 x d x=d t
\end{aligned}
$$

$$
=\frac{1}{2} \int\limits_0^1 e^t d t+\left.e \frac{x^2}{2}\right|_1 ^2
$$

$$
\begin{aligned}
& =\frac{1}{2}(\mathrm{e}-1)+\frac{1}{2}(4-1) \mathrm{e} \\\\
& =2 \mathrm{e}-\frac{1}{2}
\end{aligned}
$$

</details>

---

### Q140. (JEE MAIN 2023 · hard)

The value of the integral $$\int_\limits{-\log _{e} 2}^{\log _{e} 2} e^{x}\left(\log _{e}\left(e^{x}+\sqrt{1+e^{2 x}}\right)\right) d x$$ is equal to :

A. $$\log _{e}\left(\frac{(2+\sqrt{5})^{2}}{\sqrt{1+\sqrt{5}}}\right)+\frac{\sqrt{5}}{2}$$
B. $$\log _{e}\left(\frac{\sqrt{2}(2+\sqrt{5})^{2}}{\sqrt{1+\sqrt{5}}}\right)-\frac{\sqrt{5}}{2}$$
C. $$\log _{e}\left(\frac{2(2+\sqrt{5})}{\sqrt{1+\sqrt{5}}}\right)-\frac{\sqrt{5}}{2}$$
D. $$\log _{e}\left(\frac{\sqrt{2}(3-\sqrt{5})^{2}}{\sqrt{1+\sqrt{5}}}\right)+\frac{\sqrt{5}}{2}$$

**Answer:** B

<details><summary>Solution</summary>

$$\int_\limits{-\log _{e} 2}^{\log _{e} 2} e^{x}\left(\log _{e}\left(e^{x}+\sqrt{1+e^{2 x}}\right)\right) d x$$

Let $e^x=t \Rightarrow e^x d x=d t$

When, $x \rightarrow-\log _e 2$, then $t \rightarrow \frac{1}{2}$

When, $x \rightarrow \log _e 2$, then $t \rightarrow 2$

$$
I=\int_\limits{\frac{1}{2}}^2\left[\log _e\left(t+\sqrt{1+t^2}\right)\right] d t
$$ ...........(i)

On applying integration by part method in Eq. (i), we get

$$
\begin{aligned}
& I=\left[t \log _e\left(t+\sqrt{1+t^2}\right)\right]_{1 / 2}^2-\int_{1 / 2}^2 \frac{t}{t+\sqrt{1+t^2}}\left(1+\frac{2 t}{2 \sqrt{1+t^2}}\right) d t \\\\
& =2 \log _e(2+\sqrt{5})-\frac{1}{2} \log _e\left(\frac{1+\sqrt{5}}{2}\right)-\int_{1 / 2}^2 \frac{t}{\sqrt{1+t^2}} d t
\end{aligned}
$$

$$
=\log _e\left(\frac{(2+\sqrt{5})^2}{\left(\frac{1+\sqrt{5}}{2}\right)^{1 / 2}}\right)-\frac{1}{2} \int_{1 / 2}^2 \frac{2 t}{\sqrt{1+t^2}} d t
$$ .............(ii)

Let $\quad I_1=\int_{1 / 2}^2 \frac{2 t}{\sqrt{1+t^2}} d t$

Let $1+t^2=w$

$2 t d t=d w$

When, $t \rightarrow \frac{1}{2}$, then $w=\frac{5}{4}$

When, $t \rightarrow 2$, then $w=5$

$$
\begin{aligned}
I_1 & =\int_{5 / 4}^5 \frac{1}{\sqrt{w}} d w \\\\
& =[2 \sqrt{w}]_{5 / 4}^5 \\\\
& =2\left[\sqrt{5}-\frac{\sqrt{5}}{2}\right]=\sqrt{5}
\end{aligned}
$$

On substitute value of $I_1$ in Eq. (ii), we get

$$
I=\log _e\left(\frac{\sqrt{2}(2+\sqrt{5})^2}{\sqrt{1+\sqrt{5}}}\right)-\frac{\sqrt{5}}{2}
$$

</details>

---

### Q141. (JEE MAIN 2023 · medium)

Let $$f$$ be a continuous function satisfying $$\int_\limits{0}^{t^{2}}\left(f(x)+x^{2}\right) d x=\frac{4}{3} t^{3}, \forall t > 0$$. Then

$$f\left(\frac{\pi^{2}}{4}\right)$$ is equal to :

A. $$-\pi\left(1+\frac{\pi^{3}}{16}\right)$$
B. $$\pi\left(1-\frac{\pi^{3}}{16}\right)$$
C. $$-\pi^{2}\left(1+\frac{\pi^{2}}{16}\right)$$
D. $$\pi^{2}\left(1-\frac{\pi^{2}}{16}\right)$$

**Answer:** B

<details><summary>Solution</summary>

Given that

$$
\int\limits_0^{t^2}\left(f(x)+x^2\right) d x=\frac{4}{3} t^3, \forall t>0
$$

On differentiating using Leibnitz rule, we get

$$
\begin{aligned}
& \left(f\left(t^2\right)+t^4\right) \times 2 t=\frac{4}{3} \times 3 t^2 \\\\
& \Rightarrow f\left(t^2\right)+t^4=2 t \\\\
& \Rightarrow f\left(t^2\right)=2 t-t^4
\end{aligned}
$$

On substituting $\frac{\pi}{2}$ for $t$, we get

$$
f\left(\frac{\pi^2}{4}\right)=2\left(\frac{\pi}{2}\right)-\frac{\pi^4}{16}=\pi\left(1-\frac{\pi^3}{16}\right)
$$

</details>

---

### Q142. (JEE MAIN 2023 · medium)

Let $$f(x)$$ be a function satisfying $$f(x)+f(\pi-x)=\pi^{2}, \forall x \in \mathbb{R}$$. Then $$\int_\limits{0}^{\pi} f(x) \sin x d x$$ is equal to :

A. $$\pi^{2}$$
B. $$\frac{\pi^{2}}{2}$$
C. $$2 \pi^{2}$$
D. $$\frac{\pi^{2}}{4}$$

**Answer:** A

<details><summary>Solution</summary>

Let $I=\int\limits_0^\pi f(x) \sin x d x$ ..........(i)

$$
\begin{aligned}
& =\int\limits_0^\pi f(\pi-x) \sin (\pi-x) d x \\\\
& =\int\limits_0^\pi f(\pi-x) \sin x d x ........(ii)
\end{aligned}
$$

On adding Equations (i) and (ii), we get

$$
\begin{aligned}
& 2 I=\int\limits_0^\pi[f(x)+f(\pi-x)] \sin x d x \\\\
& \Rightarrow 2 I=\int\limits_0^\pi \pi^2 \sin x d x=\pi^2 \int\limits_0^\pi \sin x d x \\\\
& =\pi^2(-\cos x)_0^\pi=-\pi^2(-1-1)=2 \pi^2 \\\\
& \Rightarrow I=\pi^2
\end{aligned}
$$

</details>

---

### Q143. (JEE MAIN 2023 · medium)

$$\lim _\limits{n \rightarrow \infty}\left\{\left(2^{\frac{1}{2}}-2^{\frac{1}{3}}\right)\left(2^{\frac{1}{2}}-2^{\frac{1}{5}}\right) \ldots . .\left(2^{\frac{1}{2}}-2^{\frac{1}{2 n+1}}\right)\right\}$$ is equal to :

A. $$\sqrt{2}$$
B. 1
C. $$\frac{1}{\sqrt{2}}$$
D. 0

**Answer:** D

<details><summary>Solution</summary>

Let $L=\lim\limits_{n \rightarrow \infty}\left\{\left(2^{\frac{1}{2}}-2^{\frac{1}{3}}\right)\left(2^{\frac{1}{2}}-2^{\frac{1}{5}}\right) \ldots\left(2^{\frac{1}{2}}-2^{\frac{1}{2 n-1}}\right)\right\}$ 

Here, $\left(2^{\frac{1}{2}}-2^{\frac{1}{3}}\right)^n<\left(2^{\frac{1}{2}}-2^{\frac{1}{3}}\right)\left(2^{\frac{1}{3}}-2^{\frac{1}{5}}\right)$
$$
\ldots\left(2^{\frac{1}{2}}-2^{\frac{1}{2 n-1}}\right)<\left(2^{\frac{1}{2}}-2^{\frac{1}{2 n-1}}\right)^n
$$

$$
\Rightarrow \lim\limits_{n \rightarrow \infty}\left(2^{\frac{1}{2}}-2^{\frac{1}{3}}\right)^n < L < \lim\limits_{n \rightarrow \infty}\left(2^{\frac{1}{2}}-2^{\frac{1}{2 n-1}}\right)^n
$$

Since, $\lim\limits_{n \rightarrow \infty}\left(2^{\frac{1}{2}}-2^{\frac{1}{3}}\right)^n=0$ and $\lim\limits_{n \rightarrow \infty}\left(2^{\frac{1}{2}}-2^{\frac{1}{2 n-1}}\right)^n=0$

$$\therefore L = 0$$

</details>

---

### Q144. (JEE MAIN 2023 · medium)

Let $$5 f(x)+4 f\left(\frac{1}{x}\right)=\frac{1}{x}+3, x > 0$$. Then $$18 \int_\limits{1}^{2} f(x) d x$$ is equal to :

A. $$10 \log _{\mathrm{e}} 2+6$$
B. $$5 \log _{e} 2-3$$
C. $$10 \log _{\mathrm{e}} 2-6$$
D. $$5 \log _{\mathrm{e}} 2+3$$

**Answer:** C

<details><summary>Solution</summary>

We have,

$$
5 f(x)+4 f\left(\frac{1}{x}\right)=\frac{1}{x}+3, x>0
$$ ..........(i)

On replacing $x$ by $\frac{1}{x}$ in (i), we get

$$
5 f\left(\frac{1}{x}\right)+4 f(x)=x+3
$$ ..........(ii)

Now, using Eq. (i) $\times 5-$ (ii) $\times 4$, we get

$$
\begin{aligned}
& 25 f(x)-16 f(x)  =\left(\frac{5}{x}+15\right)-(4 x+12) \\\\
&\Rightarrow 9 f(x)  =\frac{5}{x}-4 x+3 \\\\
&\Rightarrow f(x)  =\frac{1}{9}\left(\frac{5}{x}-4 x+3\right) ...........(iii)
\end{aligned}
$$

$$
\begin{aligned}
\therefore \quad & 18 \int_1^2 f(x) d x=18 \int_1^2 \frac{1}{9}\left(\frac{5}{x}-4 x+3\right) d x  \text { [Using Eq. (iii)] }\\\\
= & 2 \int_1^2\left(\frac{5}{x}-4 x+3\right) d x
\end{aligned}
$$

$$
\begin{aligned}
& =2\left[5 \log _e x-4\left(\frac{x^2}{2}\right)+3 x\right]_1^2 \\\\
& =2\left[\left(5 \log _e 2-2(2)^2+3(2)\right)-\left(5 \log 1-2(1)^2+3(1)\right)\right] \\\\
& =2\left[5 \log _e 2-8+6+2-3\right] [\because \log 1=0]\\\\
& =10 \log _e 2-6
\end{aligned}
$$

</details>

---

### Q145. (JEE MAIN 2023 · medium)

The value of the integral 

$$\int\limits_{ - {\pi  \over 4}}^{{\pi  \over 4}} {{{x + {\pi  \over 4}} \over {2 - \cos 2x}}dx} $$ is :

A. $${{{\pi ^2}} \over {6\sqrt 3 }}$$
B. $${{{\pi ^2}} \over 6}$$
C. $${{{\pi ^2}} \over {3\sqrt 3 }}$$
D. $${{{\pi ^2}} \over {12\sqrt 3 }}$$

**Answer:** A

<details><summary>Solution</summary>

$$
I=\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}} \frac{x+\frac{\pi}{4}}{(2-\cos 2 x)} d x
$$

Using $\int_a^b f(x) d x=\int_a^b f(a+b-x) d x$

$$
I=\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}}\left(\frac{-x+\frac{\pi}{4}}{2-\cos 2 x}\right) d x
$$

$\begin{aligned} & \therefore 2 I=\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}} \frac{\pi d x}{2(2-\cos 2 x)} \\\\ & \Rightarrow  I=\frac{2 \pi}{4} \int_0^{\frac{\pi}{4}}\left(\frac{d x}{\left.\frac{2-1-\tan ^2 x}{1+\tan ^2 x}\right)}\right. \\\\ & \Rightarrow  I=\frac{\pi}{2} \int_0^{\frac{\pi}{4}}\left(\frac{1+\tan ^2 x}{1+3 \tan ^2 x}\right) d x\end{aligned}$

Now,

$$
\begin{aligned}
& \tan x=t \\\\
& =\frac{\pi}{2} \int_0^1 \frac{d t}{1+3 t^2} \\\\
& =\frac{\pi}{2}\left[\frac{\tan ^{-1}(\sqrt{3} t)}{\sqrt{3}}\right]_0^1 \\\\
& =\frac{\pi}{2 \sqrt{3}}\left(\frac{\pi}{3}\right)=\frac{\pi^2}{6 \sqrt{3}}
\end{aligned}
$$

</details>

---

### Q146. (JEE MAIN 2023 · medium)

$$\mathop {\lim }\limits_{n \to \infty } \left[ {{1 \over {1 + n}} + {1 \over {2 + n}} + {1 \over {3 + n}}\, + \,...\, + \,{1 \over {2n}}} \right]$$ is equal to

A. 0
B. $${\log _e}2$$
C. $${\log _e}\left( {{2 \over 3}} \right)$$
D. $${\log _e}\left( {{3 \over 2}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& \lim _{n \rightarrow \infty}\left[\frac{1}{1+n}+\frac{1}{2+n}+\frac{1}{3+n}+\ldots \ldots+\frac{1}{2 n}\right] \\\\
& =\lim _{n \rightarrow \infty} \sum_{r=1}^n \frac{1}{r+n} \\\\
& =\lim _{n \rightarrow \infty} \sum_{r=1}^n \frac{1}{n}\left(\frac{1}{\frac{r}{n}+1}\right) \\\\
& =\int_0^1 \frac{d x}{x+1} \\\\
& =\left.\log _e(1+\mathrm{x})\right|_0 ^1 \\\\
& =\log _e^2
\end{aligned}
$$

</details>

---

### Q147. (JEE MAIN 2023 · medium)

Let $\alpha>0$. If $\int\limits_0^\alpha \frac{x}{\sqrt{x+\alpha}-\sqrt{x}} \mathrm{~d} x=\frac{16+20 \sqrt{2}}{15}$, then $\alpha$ is equal to :

A. 4
B. 2
C. $2 \sqrt{2}$
D. $\sqrt{2}$

**Answer:** B

<details><summary>Solution</summary>

$I=\int\limits_{0}^{\alpha} \frac{x}{\sqrt{x+\alpha}-\sqrt{x}} d x, \alpha>0$

$$
\begin{aligned}
& =\frac{1}{\alpha} \int\limits_{0}^{\alpha} x(\sqrt{x+\alpha}+\sqrt{x}) d x 
\end{aligned}
$$

$$\eqalign{
  &  = {1 \over \alpha }\int\limits_0^\alpha  {\left( {x\sqrt {x + \alpha }  + x\sqrt x } \right)} dx  \cr 
  &  = {1 \over \alpha }\int\limits_0^\alpha  {\left[ {\left( {x + \alpha  - \alpha } \right)\sqrt {x + \alpha }  + {x^{{3 \over 2}}}} \right]} dx \cr} $$

$$
\begin{aligned}
& =\frac{1}{\alpha}\int\limits_0^\alpha \left[(x+\alpha)^{3 / 2}-\alpha(x+\alpha)^{1 / 2}+x^{3 / 2}\right] d x \\\\
& =\frac{1}{\alpha}\left[\frac{2}{5}(x+\alpha)^{5 / 2}-\alpha \frac{2}{3}(x+\alpha)^{3 / 2}+\frac{2}{5} x^{5 / 2}\right]_0^\alpha \\\\
& =\frac{1}{\alpha}\left(\frac{2}{5}(2 \alpha)^{5 / 2}-\frac{2 \alpha}{3}(2 \alpha)^{3 / 2}+\frac{2}{5} \alpha^{5 / 2}-\frac{2}{5} \alpha^{5 / 2}+\frac{2}{3} \alpha^{5 / 2}\right) \\\\
& =\frac{1}{\alpha}\left(\frac{2^{7 / 2} \alpha^{5 / 2}}{5}-\frac{2^{5 / 2} \alpha^{5 / 2}}{3}+\frac{2}{3} \alpha^{5 / 2}\right)=\alpha^{3 / 2}\left(\frac{2^{7 / 2}}{5}-\frac{2^{5 / 2}}{3}+\frac{2}{3}\right) \\\\
& =\frac{\alpha^{3 / 2}}{15}(24 \sqrt{2}-20 \sqrt{2}+10)=\frac{\alpha^{3 / 2}}{15}(4 \sqrt{2}+10)
\end{aligned}
$$

Now, $\frac{\alpha^{3 / 2}}{15}(4 \sqrt{2}+10)=\frac{16+20 \sqrt{2}}{15}=\frac{2 \sqrt{2}(4 \sqrt{2}+10)}{15}$

$$
\Rightarrow \alpha^{3 / 2}=2 \sqrt{2}=2^{3 / 2} $$

$$\Rightarrow \alpha=2
$$

</details>

---

### Q148. (JEE MAIN 2023 · medium)

If $\phi(x)=\frac{1}{\sqrt{x}} \int\limits_{\frac{\pi}{4}}^x\left(4 \sqrt{2} \sin t-3 \phi^{\prime}(t)\right) d t, x>0$, 

then $\emptyset^{\prime}\left(\frac{\pi}{4}\right)$ is equal to :

A. $\frac{4}{6+\sqrt{\pi}}$
B. $\frac{4}{6-\sqrt{\pi}}$
C. $\frac{8}{\sqrt{\pi}}$
D. $\frac{8}{6+\sqrt{\pi}}$

**Answer:** D

<details><summary>Solution</summary>

$\phi(x)=\frac{1}{\sqrt{x}} \int_{\pi / 4}^{x}\left(4 \sqrt{2} \sin t-3 \phi^{\prime}(t)\right) d t$

$\Rightarrow \phi^{\prime}(x)=\frac{-1}{2 x^{3 / 2}} \int_{\pi / 4}^{x}\left(4 \sqrt{2} \sin t-3 \phi^{\prime}(t)\right) d t$

$+\frac{1}{\sqrt{x}}\left(4 \sqrt{2} \sin (x)-3 \phi^{\prime}(x)\right)$

At, $x=\frac{\pi}{4}$

$\phi^{\prime}\left(\frac{\pi}{4}\right)=\frac{-1}{2\left(\frac{\pi}{4}\right)^{3 / 2}} \times 0+\sqrt{\frac{4}{\pi}}\left(4 \sqrt{2} \times \frac{1}{\sqrt{2}}-3 \phi^{\prime}\left(\frac{\pi}{4}\right)\right)$

$\Rightarrow \phi^{\prime}\left(\frac{\pi}{4}\right)\left[1+\frac{6}{\sqrt{\pi}}\right]=\frac{2}{\sqrt{\pi}} \times 4$

$\Rightarrow \phi^{\prime}\left(\frac{\pi}{4}\right)=\frac{8}{6+\sqrt{x}}$

</details>

---

### Q149. (JEE MAIN 2023 · medium)

Let $$\alpha  \in (0,1)$$ and $$\beta  = {\log _e}(1 - \alpha )$$. Let $${P_n}(x) = x + {{{x^2}} \over 2} + {{{x^3}} \over 3}\, + \,...\, + \,{{{x^n}} \over n},x \in (0,1)$$. Then the integral $$\int\limits_0^\alpha  {{{{t^{50}}} \over {1 - t}}dt} $$ is equal to

A. $$ - \left( {\beta  + {P_{50}}\left( \alpha  \right)} \right)$$
B. $$\beta  - {P_{50}}(\alpha )$$
C. $${P_{50}}(\alpha ) - \beta $$
D. $$\beta  + {P_{50}} - (\alpha )$$

**Answer:** A

<details><summary>Solution</summary>

$\int_{0}^{\alpha} \frac{t^{50}}{1-t} d t$

$$
\begin{aligned}
& = \int_{0}^{\alpha} \frac{t^{50}-1+1}{1-t}\\\\
& =-\int_{0}^{\alpha}\left(\frac{1-t^{50}}{1-t}-\frac{1}{1-t}\right) d t\\\\
& =-\int_{0}^{\alpha}\left(1+t+\ldots . .+t^{49}\right)+\int_{0}^{\alpha} \frac{1}{1-t} d t
\end{aligned}
$$

$=-\left(\frac{\alpha^{50}}{50}+\frac{\alpha^{49}}{49}+\ldots . .+\frac{\alpha^{1}}{1}\right)+\left(\frac{\ln (1-\mathrm{f})}{-1}\right)_{0}^{\alpha}$ 

$=-\mathrm{P}_{50}(\alpha)-\ln (1-\alpha)$

$=-\mathrm{P}_{50}(\alpha)-\beta$

</details>

---

### Q150. (JEE MAIN 2023 · medium)

The value of $$\int_\limits{\frac{\pi}{3}}^{\frac{\pi}{2}} \frac{(2+3 \sin x)}{\sin x(1+\cos x)} d x$$ is equal to :

A. $$\frac{10}{3}-\sqrt{3}+\log _{e} \sqrt{3}$$
B. $$\frac{7}{2}-\sqrt{3}-\log _{e} \sqrt{3}$$
C. $$\frac{10}{3}-\sqrt{3}-\log _{e} \sqrt{3}$$
D. $$-2+3\sqrt{3}+\log _{e} \sqrt{3}$$

**Answer:** A

<details><summary>Solution</summary>

Let I = $$\int_\limits{\frac{\pi}{3}}^{\frac{\pi}{2}} \frac{(2+3 \sin x)}{\sin x(1+\cos x)} d x$$

$$
=\int\limits_{\pi / 3}^{\pi / 2} \frac{2}{\sin x(1+\cos x)} d x+\int\limits_{\pi / 3}^{\pi / 2} \frac{3}{1+\cos x} d x
$$

$$
\begin{aligned}
=\int\limits_{\pi / 3}^{\pi / 2} \frac{2(1-\cos x)}{\sin x\left(1-\cos ^2 x\right)} & d x +\int\limits_{\pi / 3}^{\pi / 2} \frac{3}{1+\cos x} d x
\end{aligned}
$$

$$
=\int\limits_{\pi / 3}^{\pi / 2} \frac{2(1-\cos x)}{\sin ^3 x} d x+\int\limits_{\pi / 3}^{\pi / 2} \frac{3}{2 \cos ^2 \frac{x}{2}} d x
$$

$$
\begin{array}{r}
=\int\limits_{\pi / 3}^{\pi / 2} \frac{2}{\sin ^3 x} d x-\int\limits_{\pi / 3}^{\pi / 2} 2 \cot x \operatorname{cosec}^2 x d x 
+\int\limits_{\pi / 3}^{\pi / 2} \frac{3}{2} \sec ^2 \frac{x}{2} d x
\end{array}
$$

$$
=2 I_1-2 I_2+\frac{3}{2} I_3
$$

Now, 

$$
 \begin{aligned}
I_1 & =\int\limits_{\pi / 3}^{\pi / 2} \operatorname{cosec}^3 x d x \\\\
& =\int\limits_{\pi / 3}^{\pi / 2} \sqrt{1+\cot ^2 x} \operatorname{cosec}^2 x d x
\end{aligned}
$$

Put $\cot x=t \Rightarrow-\operatorname{cosec}^2 x d x=d t$

When, $x=\frac{\pi}{3} \Rightarrow t=\frac{1}{\sqrt{3}} \text { and } x=\frac{\pi}{2} 
 \Rightarrow t=0$

$$
\begin{aligned}
\therefore & I_1=-\int\limits_{\frac{1}{\sqrt{3}}}^0 \sqrt{1+t^2} d t \\\\
= & \int\limits_0^{\frac{1}{\sqrt{3}}} \sqrt{1+t^2} d t \\\\
= & {\left[\frac{t}{2} \sqrt{1+t^2}+\frac{1}{2} \log \left[t+\sqrt{1+t^2}\right]\right]_0^{\frac{1}{\sqrt{3}}} } \\\\
= & \frac{1}{3}+\frac{1}{2} \log \sqrt{3}
\end{aligned}
$$

$$
I_2=\int\limits_{\pi / 3}^{\pi / 2} \cot x \operatorname{cosec}^2 x d x
$$

Put $\cot x=t \Rightarrow \operatorname{cosec}^2 x d x=-d t$

When, $x=\frac{\pi}{3}$
$\Rightarrow t=\frac{1}{\sqrt{3}}$ and $x=\frac{\pi}{2} \Rightarrow t=0$

$$
\therefore \begin{aligned}
I_2 & =-\int\limits_{\frac{1}{\sqrt{3}}}^0 t d t \\\\
& =\int\limits_0^{\frac{1}{\sqrt{3}} t} t d t=\left[\frac{t^2}{2}\right]_0^{\frac{1}{\sqrt{3}}}=\frac{1}{6}
\end{aligned}
$$

$$
\begin{aligned}
& I_3=\int\limits_{\frac{\pi}{3}}^{\frac{\pi}{2}} \sec ^2 \frac{x}{2} d x \\\\
= & 2\left(\tan \frac{\pi}{4}-\tan \frac{\pi}{6}\right)=2\left(1-\frac{1}{\sqrt{3}}\right)
\end{aligned}
$$

$$
\begin{aligned}
& \therefore \quad I=2 I_1-2 I_2+\frac{3}{2} I_3 \\\\
& =2\left(\frac{1}{3}+\frac{1}{2} \log \sqrt{3}\right)-2\left(\frac{1}{6}\right) +\frac{3}{2}\left(2\left(1-\frac{1}{\sqrt{3}}\right)\right)
\end{aligned}
$$

$$
\begin{aligned}
& =\frac{2}{3}+\log \sqrt{3}-\frac{1}{3}+3-\sqrt{3} \\\\
& =\frac{10}{3}-\sqrt{3}+\log _e \sqrt{3}
\end{aligned}
$$

</details>

---

### Q151. (JEE MAIN 2023 · medium)

$\lim\limits_{n \rightarrow \infty} \frac{3}{n}\left\{4+\left(2+\frac{1}{n}\right)^2+\left(2+\frac{2}{n}\right)^2+\ldots+\left(3-\frac{1}{n}\right)^2\right\}$ is equal to :

A. 0
B. $\frac{19}{3}$
C. 19
D. 12

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 0}^{n - 1} {{3 \over n}{{\left( {2 + {r \over n}} \right)}^2}} $$

$$ = \int_0^1 {3{{(2 + x)}^2}\,dx} $$

$$ = \left. {3\,.\,{{{{(2 + x)}^3}} \over 3}} \right|_0^1$$

$$ = {3^3} - {2^3} = 19$$

</details>

---

### Q152. (JEE MAIN 2023 · medium)

If [t] denotes the greatest integer $$\le \mathrm{t}$$, then the value of $${{3(e - 1)} \over e}\int\limits_1^2 {{x^2}{e^{[x] + [{x^3}]}}dx} $$ is :

A. $$\mathrm{e^8-e}$$
B. $$\mathrm{e^7-1}$$
C. $$\mathrm{e^9-e}$$
D. $$\mathrm{e^8-1}$$

**Answer:** A

<details><summary>Solution</summary>

$$I = {{3(e - 1)} \over e}\int_1^2 {{x^2}{e^{[x] + [{x^3}]}}dx} $$

$$ = {{3(e - 1)} \over e}\int_1^2 {{x^2}{e^{1 + [{x^3}]}}dx} $$ ($$\because$$ $$[x] = 1$$ when $$x \in (12)$$)

$$ = 3(e - 1)\int_1^2 {{x^2}{e^{[{x^3}]}}dx} $$

Let $${x^3} = t$$

$$I = (e - 1)\int_1^8 {{e^{[t]}}dt} $$

$$ = ({e^{ - 1}})({e^1} + {e^2} + {e^3}\, + \,...\, + \,{e^7})$$

$$ = (e - 1)e{{({e^7} - 1)} \over {e - 1}}$$

$$ = {e^8} - e$$

</details>

---

### Q153. (JEE MAIN 2023 · hard)

The value of the integral $$\int_1^2 {\left( {{{{t^4} + 1} \over {{t^6} + 1}}} \right)dt} $$ is

A. $${\tan ^{ - 1}}{1 \over 2} - {1 \over 3}{\tan ^{ - 1}}8 + {\pi  \over 3}$$
B. $${\tan ^{ - 1}}2 - {1 \over 3}{\tan ^{ - 1}}8 + {\pi  \over 3}$$
C. $${\tan ^{ - 1}}2 + {1 \over 3}{\tan ^{ - 1}}8 - {\pi  \over 3}$$
D. $${\tan ^{ - 1}}{1 \over 2} + {1 \over 3}{\tan ^{ - 1}}8 - {\pi  \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

$$\int_1^2 {{{{t^4} + 1} \over {{t^6} + 1}}dt} $$

$$ = \int_1^2 {{{{{({t^2} + 1)}^2}} \over {{t^6} + 1}}dt - 2\int_1^2 {{{{t^2}} \over {{t^6} + 1}}dt} } $$

$$ = \int_1^2 {{{{t^2} + 1} \over {{t^4} - {t^2} + 1}}dt - 2\int_1^2 {{{{t^2}} \over {{{({t^3})}^2} + 1}}dt} } $$

$$ = \left. {{{\tan }^{ - 1}}(2t + \sqrt 3 ) + {{\tan }^{ - 1}}(2t - \sqrt 3 )} \right|_1^2 - \left. {{2 \over 3}{{\tan }^{ - 1}}({t^3})} \right|_1^2$$

$$ = {\tan ^{ - 1}}(4 + \sqrt 3 ) + {\tan ^{ - 1}}(4 - \sqrt 3 ) - {\tan ^{ - 1}}(2 + \sqrt 3 ) - {\tan ^{ - 1}}(2 + \sqrt 3 ) - {\tan ^{ - 1}}(2\sqrt 3 ) - {2 \over 3}({\tan ^{ - 1}}8 - {\tan ^{ - 1}}1)$$

$$ = {\tan ^{ - 1}}2 + {1 \over 3}{\tan ^{ - 1}}8 - {\pi  \over 3}$$

</details>

---

### Q154. (JEE MAIN 2023 · medium)

The value of the integral $$\int\limits_{1/2}^2 {{{{{\tan }^{ - 1}}x} \over x}dx} $$ is equal to :

A. $${\pi  \over 2}{\log _e}2$$
B. $${\pi  \over 4}{\log _e}2$$
C. $${1 \over 2}{\log _e}2$$
D. $$\pi {\log _e}2$$

**Answer:** A

<details><summary>Solution</summary>

$$I = \int\limits_{{1 \over 2}}^2 {{{{{\tan }^{ - 1}}x} \over x}dx} $$ ..... (i)

$$x \to {1 \over x}$$

$$I = \int\limits_{{1 \over 2}}^2 {{1 \over x}{{\tan }^{ - 1}}{1 \over x}dx} $$ ..... (ii)

$$2I = \int\limits_{{1 \over 2}}^2 {{1 \over x}\,.\,{\pi  \over 2}dx} $$

$$ = \left. {{\pi  \over 2}\ln x} \right|_{{1 \over 2}}^2 = \pi \ln 2$$

$$ \Rightarrow I = {\pi  \over 2}\ln 2$$

</details>

---

### Q155. (JEE MAIN 2023 · hard)

Let $$f(x) = x + {a \over {{\pi ^2} - 4}}\sin x + {b \over {{\pi ^2} - 4}}\cos x,x \in R$$ be a function which

 satisfies $$f(x) = x + \int\limits_0^{\pi /2} {\sin (x + y)f(y)dy} $$. then $$(a+b)$$ is equal to

A. $$ - 2\pi (\pi  + 2)$$
B. $$ - \pi (\pi  - 2)$$
C. $$ - \pi (\pi  + 2)$$
D. $$ - 2\pi (\pi  - 2)$$

**Answer:** A

<details><summary>Solution</summary>

$f(x)=x+\int\limits_{0}^{\pi / 2}(\sin x \cos y+\cos x \sin y) f(y) d y$

$f(x)=x+\int\limits_{0}^{\pi / 2}((\cos y f(y) d y) \sin x+(\sin y f(y) d y) \cos x)\quad....(1)$

On comparing with

$f(x)=x+\frac{a}{\pi^{2}-4} \sin x+\frac{b}{\pi^{2}-4} \cos x, x \in \mathbb{R}$ then

$\Rightarrow \frac{a}{\pi^{2}-4}=\int_{0}^{\pi / 2} \cos y f(y) d y \quad....(2)$

$\Rightarrow \frac{b}{\pi^{2}-4}=\int_{0}^{\pi / 2} \sin y f(y) d y \quad....(3)$

**Add (2) and (3)**

$\frac{a+b}{\pi^{2}-4}=\int_{0}^{\pi / 2}(\sin y+\cos y) f(y) d y \quad....(4)$

$\frac{a+b}{\pi^{2}-4}=\int_{0}^{\pi / 2}(\sin y+\cos y) f\left(\frac{\pi}{2}-y\right) d y\quad....(5)$

**Add (4) and (5)**

$\frac{2(a+b)}{\pi^{2}-4}=\int_{0}^{\pi / 2}(\sin y+\cos y)\left(\frac{\pi}{2}+\frac{(a+b)}{\pi^{2}-4}(\sin y+\cos y)\right) d y$

$=\pi+\frac{a+b}{\pi^{2}-4}\left(\frac{\pi}{2}+1\right)$

$(a+b)=-2 \pi(\pi+2)$

</details>

---

### Q156. (JEE MAIN 2023 · medium)

The integral $$16\int\limits_1^2 {{{dx} \over {{x^3}{{\left( {{x^2} + 2} \right)}^2}}}} $$ is equal to

A. $${{11} \over {12}} + {\log _e}4$$
B. $${{11} \over 6} + {\log _e}4$$
C. $${{11} \over {12}} - {\log _e}4$$
D. $${{11} \over 6} - {\log _e}4$$

**Answer:** D

<details><summary>Solution</summary>

$I=\int \frac{d x}{x^{3}\left(x^{2}+2\right)^{2}}$ 

$=\frac{1}{4} \int \frac{x}{x^{2}+2} d x+\frac{1}{4} \int \frac{x}{\left(x^{2}+2\right)^{2}}-\frac{1}{4} \int \frac{d x}{x}+\frac{1}{4} \int \frac{d x}{x^{3}}$

 $=\frac{1}{8} \ln \left(x^{2}+2\right)-\frac{\ln x}{4}-\frac{1}{8\left(x^{2}+2\right)}-\frac{1}{8 x^{3}}$

Now, $16 \int_{1}^{2} \frac{d x}{x^{3}\left(x^{2}+2\right)^{2}}=2 \ln 6-2 \ln 3-4 \ln 2+\frac{11}{6}$ 

$=\frac{11}{6}-\ln 4$

</details>

---

### Q157. (JEE MAIN 2023 · hard)

The minimum value of the function $$f(x) = \int\limits_0^2 {{e^{|x - t|}}dt} $$ is :

A. 2
B. $$2(e-1)$$
C. $$e(e-1)$$
D. $$2e-1$$

**Answer:** B

<details><summary>Solution</summary>

$$
f(x)=\int_0^2 e^{|x-t|} d t
$$

For $x>2$

$$
f(x)=\int_0^2 e^{x-t} d t=e^x\left(1-e^{-2}\right)
$$

For $x2$

$$
\left.f(x)\right|_{\min =e^2-1}
$$

For $\mathrm{x}<0$

$$
\left.f(x)\right|_{\min =e^2-1}
$$

For $x \in[0,2]$

$$
\left.f(x)\right|_{\min }=2(e-1)
$$

</details>

---

### Q158. (JEE MAIN 2023 · medium)

$$\int\limits_{{{3\sqrt 2 } \over 4}}^{{{3\sqrt 3 } \over 4}} {{{48} \over {\sqrt {9 - 4{x^2}} }}dx} $$ is equal to :

A. $${\pi  \over 2}$$
B. $${\pi  \over 3}$$
C. $${\pi  \over 6}$$
D. $$2\pi $$

**Answer:** D

<details><summary>Solution</summary>

$$
\int_{\frac{3 \sqrt{2}}{4}}^{\frac{3 \sqrt{3}}{4}} \frac{48}{\sqrt{9-4 x^2}} d x
$$

We have $\int \frac{d x}{\sqrt{a^2-x^2}}=\sin ^{-1} \frac{x}{a}+C$

Hence $\int_{\frac{3 \sqrt{2}}{4}}^{\frac{3 \sqrt{3}}{4}} \frac{48}{\sqrt{9-4 x^2}} d x=\frac{48}{2} \times\left[\sin ^{-1} \frac{2 x}{3}\right]_{\frac{3 \sqrt{2}}{4}}^{\frac{3 \sqrt{3}}{4}}$

$=24 \times\left[\sin ^{-1}\left(\frac{2}{3} \times \frac{3 \sqrt{3}}{4}\right)-\sin ^{-1}\left(\frac{2}{3} \times \frac{3 \sqrt{2}}{4}\right)\right]$
$=24 \times\left[\sin ^{-1} \frac{\sqrt{3}}{2}-\sin ^{-1} \frac{1}{\sqrt{2}}\right]$

$=24 \times\left(\frac{\pi}{3}-\frac{\pi}{4}\right)$

$=24 \times \frac{\pi}{12}=2 \pi$

</details>

---

### Q159. (JEE MAIN 2023 · hard)

Let $$f_{n}=\int_\limits{0}^{\frac{\pi}{2}}\left(\sum_\limits{k=1}^{n} \sin ^{k-1} x\right)\left(\sum_\limits{k=1}^{n}(2 k-1) \sin ^{k-1} x\right) \cos x d x, n \in \mathbb{N}$$. Then $$f_{21}-f_{20}$$ is equal to _________


**Answer:** 41

<details><summary>Solution</summary>

Given, $$f_{n}=\int_\limits{0}^{\frac{\pi}{2}}\left(\sum_\limits{k=1}^{n} \sin ^{k-1} x\right)\left(\sum_\limits{k=1}^{n}(2 k-1) \sin ^{k-1} x\right) \cos x d x$$

$$
\begin{aligned}
& \text { Put } \sin x=t \\\\
& \cos x d x=d t \\\\
& f_n=\int_0^1\left(\sum_{k=1}^n(t)^{k-1}\right)\left(\sum_{k=1}^n(2 k-1)(t)^{k-1}\right) d t
\end{aligned}
$$

$$ \therefore $$ $$
\begin{aligned}
 f_{21}=\int_0^1\left(\sum_{k=1}^{21}(t)^{20}\right)\left(\sum_{k=1}^{21}(2 k-1)(t)^{20}\right) d t
\end{aligned}
$$

= $$\int\limits_0^1 {\left( {{t^0} + {t^1} + {t^2} + ...... + {t^{20}}} \right)\left( {1{t^0} + 3{t^1} + 5{t^2} + ...... + 41{t^{20}}} \right)} dt$$

$$ \therefore $$ $$
\begin{aligned}
 f_{20}=\int_0^1\left(\sum_{k=1}^{20}(t)^{19}\right)\left(\sum_{k=1}^{20}(2 k-1)(t)^{19}\right) d t
\end{aligned}
$$

= $$\int\limits_0^1 {\left( {{t^0} + {t^1} + {t^2} + ...... + {t^{19}}} \right)\left( {1{t^0} + 3{t^1} + 5{t^2} + ...... + 39{t^{19}}} \right)} dt$$

Now, $$
f_{21}-f_{20}
$$

$$
\begin{aligned}
=\int_0^1\left(1+t+t^2+\ldots .\right. & \left.+t^{19}\right)(41) t^{20} \\
& +\left(1+3 t+5 t^2+\ldots . .+41 t^{20}\right) t^{20} d t
\end{aligned}
$$

$$
\begin{aligned}
& =\left(\frac{1}{21}+\frac{1}{22}+\ldots+\frac{1}{40}\right) 41+\left(\frac{1}{21}+\frac{3}{22}+\ldots . .+\frac{39}{40}+\frac{41}{41}\right) \\\\
& =\left[\frac{42}{21}+\frac{44}{22}+\frac{46}{23}+\ldots .+\frac{80}{40}+\frac{41}{41}\right] \\\\
& =40+1=41
\end{aligned}
$$

</details>

---

### Q160. (JEE MAIN 2023 · medium)

Let for $$x \in \mathbb{R}, S_{0}(x)=x, S_{k}(x)=C_{k} x+k \int_{0}^{x} S_{k-1}(t) d t$$, where 

$$C_{0}=1, C_{k}=1-\int_{0}^{1} S_{k-1}(x) d x, k=1,2,3, \ldots$$ Then $$S_{2}(3)+6 C_{3}$$ is equal to ____________.


**Answer:** 18

<details><summary>Solution</summary>

Given,

$$
S_k(x)=C_k x+k \int_0^x S_{k-1}(t) d t
$$

Put $\mathrm{k}=2$ and $\mathrm{x}=3$

$$
\mathrm{S}_2(3)=\mathrm{C}_2(3)+2 \int_0^3 \mathrm{~S}_1(\mathrm{t}) \mathrm{dt}
$$ .........(i)

Also,

$$
\begin{aligned}
& S_1(x)=C_1(x)+\int_0^x S_0(t) d t \\\\
& =C_1 x+\frac{x^2}{2} \\\\
& S_2(3)=3 C_2+2 \int_0^3\left(C_1 t+\frac{t^2}{2}\right) d t \\\\
& =3 C_2+9 C_1+9
\end{aligned}
$$

Also,

$$
\begin{aligned}
& \mathrm{C}_1=1-\int_0^1 \mathrm{~S}_0(\mathrm{x}) \mathrm{dx}=\frac{1}{2} \\\\
& \mathrm{C}_2=1-\int_0^1 \mathrm{~S}_1(\mathrm{x}) \mathrm{dx}=0 \\\\
& \mathrm{C}_3=1-\int_0^1 \mathrm{~S}_2(\mathrm{x}) \mathrm{dx} \\\\
& =1-\int_0^1\left(\mathrm{C}_2 \mathrm{x}+\mathrm{C}_1 \mathrm{x}^2+\frac{\mathrm{x}^3}{3}\right) \mathrm{dx} \\\\
& =\frac{3}{4}
\end{aligned}
$$

$$
\begin{aligned}
& S_2(x)=C_2 x+2 \int_0^x S_1(t) d t \\\\
&=C_2 x+C_1 x^2+\frac{x^3}{3} \\\\
& = S_2(3)+6 C_3=6 C_3+3 C_2+9 C_1+9 \\\\
&=18
\end{aligned}
$$

</details>

---

### Q161. (JEE MAIN 2023 · medium)

If $$\int_\limits{-0.15}^{0.15}\left|100 x^{2}-1\right| d x=\frac{k}{3000}$$, then $$k$$ is equal to ___________.


**Answer:** 575

<details><summary>Solution</summary>

$$
\int\limits_{-0.15}^{0.15}\left|100 x^2-1\right| d x=2 \int\limits_0^{0.15}\left|100 x^2-1\right| \mathrm{dx}
$$

$$
\text { Now } 100 x^2-1=0 \Rightarrow x^2=\frac{1}{100} \Rightarrow x=0.1
$$

$$
I=2\left[\int_0^{0.1}\left(1-100 x^2\right) d x+\int_{0.1}^{0.15}\left(100 x^2-1\right) d x\right]
$$

$$
\begin{aligned}
I & =2\left[x-\frac{100}{3} x^3\right]_0^{0.1}+2\left[\frac{100 x^3}{3}-x\right]_{0.1}^{0.15} \\\\
& =2\left[0.1-\frac{0.1}{3}\right]+2\left[\frac{0.3375}{3}-0.15-\frac{0.1}{3}+0.1\right] \\\\
& =2\left[0.2-\frac{0.2}{3}+0.1125-0.15\right] \\\\
& =2\left[\frac{5}{100}-\frac{2}{30}+\frac{1125}{10000}\right]=2\left(\frac{1500-2000+3375}{30000}\right) \\\\
& =\frac{575}{3000} \Rightarrow \mathrm{k}=575
\end{aligned}
$$

</details>

---

### Q162. (JEE MAIN 2023 · hard)

For $$m, n > 0$$, let $$\alpha(m, n)=\int_\limits{0}^{2} t^{m}(1+3 t)^{n} d t$$. If $$11 \alpha(10,6)+18 \alpha(11,5)=p(14)^{6}$$, then $$p$$ is equal to ___________.


**Answer:** 32

<details><summary>Solution</summary>

We have, $\alpha(m, n)=\int\limits_0^2 t^m(1+3 t)^n d t$

Also, $11 \alpha(10,6)+18 \alpha(11,5)=P(14)^6$

$\Rightarrow 11 \int\limits_0^2 t^{10}(1+3 t)^6 d t+18 \int\limits_0^2 t^{11}(1+3 t)^5 d t=P(14)^6$

Using integration by part for expression $t^{10}(1+3 t)^6$

$$
\begin{array}{r}
\left.\Rightarrow 11\left[(1+3 t)^6 \times \frac{t^{11}}{11}\right]_0^2-\int\limits_0^2 6(1+3 t)^5 \times 3 \times \frac{t^{11}}{11} d t\right] \\\\
+18 \int\limits_0^2 t^{11}(1+3 t)^5 d t=P(14)^6
\end{array}
$$

$$
\begin{aligned}
& \Rightarrow 7^6 \times 2^{11}-18 \int\limits_0^2 t^{11}(1+3 t)^5 d t+18 \int\limits_0^2 t^{11}(1+3 t)^5 d t=P(14)^6 \\\\
& \Rightarrow 7^6 \times 2^{11}=P(14)^6 \Rightarrow(7 \times 2)^6 \times 2^5=P(14)^6 \\\\
& \Rightarrow P=2^5=32
\end{aligned}
$$

</details>

---

### Q163. (JEE MAIN 2023 · medium)

Let $$[t]$$ denote the greatest integer function. If $$\int_\limits{0}^{2.4}\left[x^{2}\right] d x=\alpha+\beta \sqrt{2}+\gamma \sqrt{3}+\delta \sqrt{5}$$, then $$\alpha+\beta+\gamma+\delta$$ is equal to __________.


**Answer:** 6

<details><summary>Solution</summary>

$$
\begin{aligned}
\int\limits_0^{2.4}\left[x^2\right] d x & =\int\limits_0^1\left[x^2\right] d x+\int\limits_1^{\sqrt{2}}\left[x^2\right] d x \\\\
& +\int\limits_{\sqrt{2}}^{\sqrt{3}}\left[x^2\right] d x+\int\limits_{\sqrt{3}}^2\left[x^2\right] d x+\int\limits_2^{\sqrt{5}}\left[x^2\right] d x+\int\limits_{\sqrt{5}}^{2.4}\left[x^2\right] d x
\end{aligned}
$$

$$
\begin{aligned}
& =\int_0 0 . d x+\int_1^{\sqrt{2}} 1 \cdot d x+\int_{\sqrt{2}}^{\sqrt{3}} 2 d x+\int_{\sqrt{3}}^2 3 d x+\int_2^{\sqrt{5}} 4 d x+\int_{\sqrt{5}}^{2.4} 5 d x \\\\
& = 0+[x]_1^{\sqrt{2}}+2[x]_{\sqrt{2}}^{\sqrt{3}}+3[x]_{\sqrt{3}}^2+4[x]_2^{\sqrt{5}}+5[x]_{\sqrt{5}}^{2.4} \\\\
& =\sqrt{2}-1+2 \sqrt{3}-2 \sqrt{2}+6-3 \sqrt{3}+4 \sqrt{5}-8+12-5 \sqrt{5} \\\\
& =-\sqrt{2}-\sqrt{3}-\sqrt{5}+9 \\\\
& \therefore \alpha=9, \beta=-1, \gamma=-1, \delta=-1 \\\\
& \text { So, } \alpha+\beta+\gamma+\delta=9-1-1-1=6
\end{aligned}
$$

</details>

---

### Q164. (JEE MAIN 2023 · hard)

Let $$[t]$$ denote the greatest integer $$\leq t$$. Then $$\frac{2}{\pi} \int_\limits{\pi / 6}^{5 \pi / 6}(8[\operatorname{cosec} x]-5[\cot x]) d x$$ is equal to __________.


**Answer:** 14

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Let } \mathrm{I}=\frac{2}{\pi} \int\limits_{\frac{\pi}{6}}^{ \frac{5\pi}{6}}\{8[\operatorname{cosec} x]-5[\cot x]\} d x \\\\
& =\frac{2}{\pi}\left[8 \int\limits_{\frac{\pi}{6}}^{\frac{5 \pi}{6}}[\operatorname{cosec} x] d x-5 \int\limits_{\frac{\pi}{6}}^{\frac{5 \pi}{6}}[\cot x] d x\right]
\end{aligned}
$$

$$
\left.\begin{array}{r}
=\frac{2}{\pi}\left[8 \int\limits_{\pi / 6}^{5 \pi / 6} d x-5\left\{\int\limits_{\pi / 6}^{\pi / 4} d x+\int\limits_{\pi / 4}^{\pi / 2} 0 . d x+\int\limits_{\pi / 2}^{3 \pi / 4}(-1) d x+\right.\right.
\left.\left.+\int\limits_{3 \pi / 4}^{5 \pi / 6}(-2) d x\right\}\right]
\end{array}\right]
$$

$$
\begin{aligned}
& =\frac{2}{\pi}\left[8 \times\left(\frac{5 \pi}{6} - \frac{\pi}{6}\right)-5\left\{\left(\frac{\pi}{4}-\frac{\pi}{6}\right)-\left(\frac{3 \pi}{4}-\frac{\pi}{2}\right)\right\}\right.\left.-2\left(\frac{5 \pi}{6}-\frac{3 \pi}{4}\right)\right] \\\\
& =\frac{2}{\pi}\left[\frac{16 \pi}{3}+\frac{5 \pi}{3}\right]=14
\end{aligned}
$$

</details>

---

### Q165. (JEE MAIN 2023 · hard)

Let $$f(x)=\frac{x}{\left(1+x^{n}\right)^{\frac{1}{n}}}, x \in \mathbb{R}-\{-1\}, n \in \mathbb{N}, n > 2$$.

If $$f^{n}(x)=\left(f \circ f \circ f \ldots .\right.$$. upto $$n$$ times) $$(x)$$, then 

$$\lim _\limits{n \rightarrow \infty} \int_\limits{0}^{1} x^{n-2}\left(f^{n}(x)\right) d x$$ is equal to ____________.


**Answer:** 0

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { We have, } f(x)=\frac{x}{\left(1+x^n\right)^{1 / n}} \\\\
& \therefore f(f(x))=\frac{f(x)}{\left(1+\left[f(x)^n\right]^{1 / n}\right.}\\\\
&=\frac{\frac{x}{\left(1+x^n\right)^{1 / n}}}{\left(1+\frac{x^n}{1+x^n}\right)^{1 / n}}\\\\
&=\frac{x}{\left(1+2 x^n\right)^{1 / n}} \\\\
& f(f(f(x)))=\frac{x}{\left(1+3 x^n\right)^{1 / n}} \\\\
& \text { Similarly, } f^n(x)=\frac{x}{\left(1+n x^n\right)^{1 / n}}
\end{aligned}
$$

Now, $\lim\limits_{n \rightarrow \infty} \int_0^1 x^{n-2}\left(f^n(x)\right) d x$

$$
\begin{aligned}
& =\lim\limits_{n \rightarrow \infty} \int\limits_0^1 x^{n-2} \frac{x}{\left(1+n x^n\right)^{1 / n}} d x \\\\
& =\lim\limits_{n \rightarrow \infty} \int\limits_0^1 \frac{x^{n-1}}{\left(1+n x^n\right)^{1 / n}} d x
\end{aligned}
$$

Let $1+n x^n=t$

$$\Rightarrow n^2 x^{n-1} d x=d t$$

When, $x=0$, then $t=1$

When, $x=1$, then $t=1+n$

$\begin{aligned} & =\lim _{n \rightarrow \infty} \int_1^{1+n} \frac{d t}{n^2(t)^{1 / n}}
=\lim _{n \rightarrow \infty} \frac{1}{n^2} \int_1^{1+n} \frac{d t}{(t)^{1 / n}} \\\\ & =\lim _{n \rightarrow \infty} \frac{1}{n^2}\left(\frac{t^{1-\frac{1}{n}}}{1-\frac{1}{n}}\right)_1^{1+n} \\\\ & =\lim _{n \rightarrow \infty} \frac{1}{n(n-1)}\left[(1+n)^{1-\frac{1}{n}}-1\right]\end{aligned}$

Put $n=\frac{1}{h}$

When, $n \rightarrow \infty$, then $h \rightarrow 0$

$$
\begin{aligned}
& =\lim _{h \rightarrow \infty} \frac{1}{\frac{1}{h}\left(\frac{1}{h}-1\right)}\left[\left(1+\frac{1}{h}\right)^{1-h}-1\right] \\\\
& =\lim _{h \rightarrow \infty} \frac{1}{\frac{1}{h}\left(\frac{1}{h}-1\right)}\left[1-(1-h)\left(1+\frac{1}{h}\right)+\ldots-1\right] \\\\
& =\lim _{h \rightarrow 0} \frac{h^2}{1-h}\left[-(1-h)\left(1+\frac{1}{h}\right)+\ldots\right] \\\\
& =\lim _{h \rightarrow 0}-h[h+1+\ldots . .]=0
\end{aligned}
$$

</details>

---

### Q166. (JEE MAIN 2023 · hard)

If $$\int\limits_0^\pi  {{{{5^{\cos x}}(1 + \cos x\cos 3x + {{\cos }^2}x + {{\cos }^3}x\cos 3x)dx} \over {1 + {5^{\cos x}}}} = {{k\pi } \over {16}}} $$, then k is equal to _____________.


**Answer:** 13

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{I}=\int_0^\pi \frac{5^{\cos x}\left(1+\cos x \cos 3 x+\cos ^2 x+\cos ^3 x \cos 3 x\right)}{1+5^{\cos x}} d x \\\\
& I=\int_0^\pi \frac{5^{-\cos x}\left(1+\cos x \cos 3 x+\cos ^2 x+\cos ^3 x \cos 3 x\right)}{1+5^{-\cos x}} d x \\\\
& 2 \mathrm{I}=\int_0^\pi\left(1+\cos x \cos 3 x+\cos ^2 x+\cos ^3 x \cos 3 x\right) d x \\\\
& {2 I}={2} \int_0^{\frac{\pi}{2}}\left(1+\cos x \cos 3 x+\cos ^2 x+\cos ^3 x \cos 3 x\right) d x
\end{aligned}
$$

$$
\begin{aligned}
& I=\int_0^{\frac{\pi}{2}}\left(1+\sin x(-\sin 3 x)+\sin ^2 x-\sin ^3 x \sin 3 x\right) d x \\\\
& 2 I=\int_0^{\frac{\pi}{2}}\left(3+\cos 4 x+\cos ^3 x \cos 3 x-\sin ^3 x \sin 3 x\right) d x \\\\
& 2 I=\int_0^{\frac{\pi}{2}} 3+\cos 4 x+\left(\frac{\cos 3 x+3 \cos x}{4}\right) \cos 3 x-\sin 3 x\left(\frac{3 \sin x-\sin 3 x}{4}\right) d x
\end{aligned}
$$

$$
\begin{aligned}
& 2 \mathrm{I}=\int_0^{\frac{\pi}{2}}\left(3+\cos 4 \mathrm{x}+\frac{1}{4}+\frac{3}{4} \cos 4 \mathrm{x}\right) \mathrm{dx} \\\\
& 2 \mathrm{I}=\frac{13}{4} \times \frac{\pi}{2}+\frac{7}{4}\left(\frac{\sin 4 \mathrm{x}}{4}\right)_0^{\frac{\pi}{2}} \Rightarrow \mathrm{I}=\frac{13 \pi}{16}
\end{aligned}
$$

</details>

---

### Q167. (JEE MAIN 2023 · medium)

If $$\int_\limits{0}^{1}\left(x^{21}+x^{14}+x^{7}\right)\left(2 x^{14}+3 x^{7}+6\right)^{1 / 7} d x=\frac{1}{l}(11)^{m / n}$$ where $$l, m, n \in \mathbb{N}, m$$ and $$n$$ are coprime then $$l+m+n$$ is equal to ____________.


**Answer:** 63

<details><summary>Solution</summary>

$I=\int_{0}^{1}\left(x^{21}+x^{14}+x^{7}\right)\left(2 x^{14}+3 x^{7}+6\right)^{1 / 7} d x$ 

$I=\int_{0}^{1}\left(x^{20}+x^{13}+x^{6}\right)\left(2 x^{21}+3 x^{14}+6 x^{7}\right)^{1 / 7} d x$

Let $2 x^{21}+3 x^{14}+6 x^{7}=t$

$\Rightarrow 42\left(x^{20}+x^{13}+x^{6}\right) d x=d t$

$I=\frac{1}{42} \int_{0}^{11} t^{1 / 7} d t=\frac{1}{42} \frac{7}{8}\left[t^{8 / 7}\right]_{0}^{11}$

$=\frac{1}{48} (11)^{8/7}$

$\therefore \quad I=48, m=8, n=7$

$\therefore \quad l+m+n=63$

</details>

---

### Q168. (JEE MAIN 2023 · medium)

Let $$f: \mathbb{R} \rightarrow \mathbb{R}$$ be a differentiable function such that $$f^{\prime}(x)+f(x)=\int_\limits{0}^{2} f(t) d t$$. If $$f(0)=e^{-2}$$, then $$2 f(0)-f(2)$$ is equal to ____________.


**Answer:** 1

<details><summary>Solution</summary>

$f^{\prime}(x)+f(x)=k$

$$
\begin{aligned}
& \Rightarrow e^{x} f(x)=k e^{x}+c \\\\
& f(x)=k+c e^{-x} \\\\
& k=\int_{0}^{2}\left(k+c e^{-t}\right) d t \\\\
& k=2 k+\left.c \cdot \frac{e^{-t}}{-1}\right|_{0} ^{2} \\\\
& k=2 k+c\left(\frac{e^{-2}}{-1}+1\right) \\\\
& -k=c\left(1-\frac{1}{e^{2}}\right) \\\\
& f(x)=c e^{-x}-c\left(1-\frac{1}{e^{2}}\right) \\\\
& f(0)=c-c+\frac{c}{e^{2}}=\frac{1}{e^{2}} \Rightarrow c=1 \\\\
& f(2)=e^{-2}-r\left(1-e^{-2}\right) \\\\
& =2 e^{-2}-1 \\\\
& 2f(0)-f(2)=1
\end{aligned}
$$

</details>

---

### Q169. (JEE MAIN 2023 · medium)

$$\lim_\limits{x \rightarrow 0} \frac{48}{x^{4}} \int_\limits{0}^{x} \frac{t^{3}}{t^{6}+1} \mathrm{~d} t$$ is equal to ___________.


**Answer:** 12

<details><summary>Solution</summary>

$$
48 \lim\limits_{x \rightarrow 0} \frac{\int_0^x \frac{t^3}{t^6+1} d t}{x^4}\left(\frac{0}{0}\right)
$$

Applying L' Hospitals Rule

$$
\begin{aligned}
48 \lim _{x \rightarrow 0} \frac{x^3}{x^6+1} \times \frac{1}{4 x^3}\\\\
\end{aligned}
$$
= $${{48} \over 4}$$$$\mathop {\lim }\limits_{x \to 0} {{1} \over {{x^6} + 1}} = 12$$

</details>

---

### Q170. (JEE MAIN 2023 · medium)

If $$\int\limits_{{1 \over 3}}^3 {|{{\log }_e}x|dx = {m \over n}{{\log }_e}\left( {{{{n^2}} \over e}} \right)} $$, where m and n are coprime natural numbers, then $${m^2} + {n^2} - 5$$ is equal to _____________.


**Answer:** 20

<details><summary>Solution</summary>

$I=\int\limits_{\frac{1}{3}}^{3}|\ln x| d x=-\int\limits_{\frac{1}{3}}^{1} \ln x d x+\int\limits_{1}^{3} \ln x d x$

$$
\begin{aligned}
& \left.=-[x \ln x-x]_{\frac{1}{3}}^{1}+x \ln x-x\right]_{1}^{3} \\\\
& =-\left[(0-1)-\left(\frac{1}{3} \ln 3-\frac{1}{3}\right)\right]+[(3 \ln 3-3)-(0-1)] \\\\
& =\frac{2}{3}-\frac{1}{3} \ln 3+3 \ln 3-2
\end{aligned}
$$

$$
\begin{aligned}
& =\frac{8}{3} \ln 3-\frac{4}{3} \\\\
& =\frac{4}{3}(2 \ln 3-\ln e) \\\\
& =\frac{4}{3} \ln \left(\frac{3^{2}}{e}\right) \\\\
& m=4, m^{m}=3 \\\\
& m^{2}+n^{2}-5=20
\end{aligned}
$$

</details>

---

### Q171. (JEE MAIN 2023 · hard)

Let $$f$$ be $$a$$ differentiable function defined on $$\left[ {0,{\pi  \over 2}} \right]$$ such that $$f(x) > 0$$ and $$f(x) + \int_0^x {f(t)\sqrt {1 - {{({{\log }_e}f(t))}^2}} dt = e,\forall x \in \left[ {0,{\pi  \over 2}} \right]}$$. Then $$\left( {6{{\log }_e}f\left( {{\pi  \over 6}} \right)} \right)^2$$ is equal to __________.


**Answer:** 27

<details><summary>Solution</summary>

$f(x)+\int_{0}^{x} f(t) \sqrt{1-\left(\log _{e} f(t)\right)^{2}} d t=e\quad...(1)$

So, $f(0)=e$

Now differentiate w.r. to $x$

$$
\begin{gathered}
f^{\prime}(x)+f(x) \sqrt{1-\left(\log _{e} f(x)^{2}\right.}=0 \\\\
\frac{f^{\prime}(x)}{f(x) \sqrt{1-\left(\log _{e} f(x)\right)^{2}}}=-1
\end{gathered}
$$

Let $\log _{e} f(x)=t$

$\therefore \int \frac{d t}{\sqrt{1-t^{2}}}=-x+c$

$\Rightarrow \sin ^{-1} t=-x+c$

Now $f(0)=e \Rightarrow t=1$ So, $c=\frac{\pi}{2}$

$\therefore t=\sin \left(\frac{\pi}{2}-x\right)=\cos x \quad\left(\because x \in\left[0, \frac{\pi}{2}\right]\right)$

$\therefore\left(6 \log _{e} f\left(\frac{\pi}{6}\right)\right)^{2}=27$

</details>

---

### Q172. (JEE MAIN 2023 · easy)

The value of $$12\int\limits_0^3 {\left| {{x^2} - 3x + 2} \right|dx} $$ is ____________


**Answer:** 22

<details><summary>Solution</summary>

Let I = $$\int\limits_0^3 {|{x^2} - 3x + 2|dx} $$

$$ = \int\limits_0^3 {|(x - 1)(x - 2)|dx} $$

![](https://app-content.cdn.examgoal.net/image/1le2gufhw/2197edc8-523a-4ea7-bfd4-68c608ff54fb/16df8b40-ab6c-11ed-b566-111c81fc645a/file-1le2gufhx.png)

$$ = \int\limits_0^1 { + ({x^2} - 3x + 2)dx + \int\limits_1^2 { - ({x^2} - 3x + 2)dx + \int\limits_2^3 {({x^2} - 3x + 2)dx} } } $$

$$ = \left[ {{{{x^3}} \over 3} - {{3{x^2}} \over 2} + 2x} \right]_0^1 - \left[ {{{{x^3}} \over 3} - {{3{x^2}} \over 2} + 2x} \right]_1^2 + \left[ {{{{x^3}} \over 3} - {{3{x^2}} \over 2} + 2x} \right]_2^3$$

$$ = \left( {{1 \over 3} - {3 \over 2} + 2} \right) - \left[ {\left( {{8 \over 3} - 6 + 4} \right) - \left( {{1 \over 3} - {3 \over 2} + 2} \right)} \right] + \left[ {\left( {{{27} \over 3} - {{27} \over 2} + 6} \right) - \left( {{8 \over 3} - 6 + 4} \right)} \right]$$

$$ = {5 \over 6} - \left( {{2 \over 3} - {5 \over 6}} \right) + \left( {{3 \over 2} - {2 \over 3}} \right)$$

$$ = {5 \over 6} + {5 \over 6} - {2 \over 3} - {2 \over 3} + {3 \over 2}$$

$$ = {{10} \over 6} - {4 \over 3} + {3 \over 2}$$

$$ = {{10 - 8 + 9} \over 6} = {{11} \over 6}$$

$$ \therefore $$ 12I = $$12 \times {{11} \over 6}$$ = 22

</details>

---

### Q173. (JEE MAIN 2023 · medium)

The value of $${8 \over \pi }\int\limits_0^{{\pi  \over 2}} {{{{{(\cos x)}^{2023}}} \over {{{(\sin x)}^{2023}} + {{(\cos x)}^{2023}}}}dx} $$ is ___________


**Answer:** 2

<details><summary>Solution</summary>

Let, $$I = {8 \over \pi }\int\limits_0^{{\pi  \over 2}} {{{{{(\cos x)}^{2023}}} \over {{{(\sin x)}^{2023}} + {{(\cos x)}^{2023}}}}dx} $$ ..... (1)

Using formula,

$$\int\limits_a^b {f(x)dx = \int\limits_a^b {f(a + b - x)dx} } $$

$$I = {8 \over \pi }\int\limits_0^{{\pi  \over 2}} {{{{{\left[ {\cos \left( {{\pi  \over 2} - x} \right)} \right]}^{2023}}} \over {{{\left[ {\sin \left( {{\pi  \over 2} - x} \right)} \right]}^{2023}} + {{\left[ {\cos \left( {{\pi  \over 2} - x} \right)} \right]}^{2023}}}}dx} $$

$$ = {8 \over \pi }\int\limits_0^{{\pi  \over 2}} {{{{{(\sin x)}^{2023}}} \over {{{(\cos x)}^{2023}} + {{(\sin x)}^{2023}}}}dx} $$ ..... (2)

Adding equation (1) and (2), we get

$$2I = {8 \over \pi }\int\limits_0^{{\pi  \over 2}} {{{{{(\sin x)}^{2023}} + {{(\cos x)}^{2023}}} \over {{{(\sin x)}^{2023}} + {{(\cos x)}^{203}}}}dx} $$

$$ \Rightarrow 2I = {8 \over \pi }\int\limits_0^{{\pi  \over 2}} {dx} $$

$$ \Rightarrow 2I = {8 \over \pi }\left[ x \right]_0^{{\pi  \over 2}}$$

$$ \Rightarrow 2I = {8 \over \pi } \times {\pi  \over 2}$$

$$ \Rightarrow 2I = 4$$

$$ \Rightarrow I = 2$$

</details>

---

### Q174. (JEE ADVANCED 2023 · hard)

Let $f:(0,1) \rightarrow \mathbb{R}$ be the function defined as $f(x)=\sqrt{n}$ if $x \in\left[\frac{1}{n+1}, \frac{1}{n}\right)$ where $n \in \mathbb{N}$. Let $g:(0,1) \rightarrow \mathbb{R}$ be a function such that $\int\limits_{x^2}^x \sqrt{\frac{1-t}{t}} d t < g(x) < 2 \sqrt{x}$ for all $x \in(0,1)$. 
Then $\lim\limits_{x \rightarrow 0} f(x) g(x)$

A. does NOT exist
B. is equal to 1
C. is equal to 2
D. is equal to 3

**Answer:** C

<details><summary>Solution</summary>

$\begin{aligned} & f:(0,1) \rightarrow R, \\\\ & f(x)=\sqrt{n}, x \in\left[\frac{1}{n+1}, \frac{1}{n}\right), n \in N\end{aligned}$

$g:(0,1) \rightarrow R$ where

$$
\int_{x^2}^x \sqrt{\frac{1-t}{t}} d t < g(x) < 2 \sqrt{x}, x \in(0,1)
$$

Now (According to the question)

$$
\begin{aligned}
& \lim _{x \rightarrow \infty} f(x) \cdot g(x) \\\\
& \Rightarrow \text { Put } x=\frac{1}{n} \\\\
& \lim _{n \rightarrow \infty} f\left(\frac{1}{n}\right) g\left(\frac{1}{n}\right)
\end{aligned}
$$

$\begin{aligned} \lim _{n \rightarrow \infty} \sqrt{n-1} \int_{\frac{1}{n^2}}^{\frac{1}{n}} \sqrt{\frac{1-t}{t} d t} \leq \lim _{n \rightarrow \infty} & f\left(\frac{1}{n}\right) g\left(\frac{1}{n}\right)  \leq \lim _{n \rightarrow \infty} \sqrt{n}-1 \frac{2}{\sqrt{n}}\end{aligned}$

$\Rightarrow \lim\limits_{n \rightarrow \infty} \frac{\int_{\frac{1}{n^2}}^{\frac{1}{n}} \sqrt{\frac{1-t}{t}} d t}{\frac{1}{\sqrt{n-1}}} \leq \lim\limits_{n \rightarrow \infty} f\left(\frac{1}{n}\right) g\left(\frac{1}{n}\right) \leq 2$

$\begin{gathered}\Rightarrow \frac{\lim\limits_{n \rightarrow \infty} \frac{-1}{n^2} \sqrt{n-1}+\frac{2}{n^3} \sqrt{n^2-1}}{\frac{1}{2(n-1)^{\frac{3}{2}}}} \leq \lim _{n \rightarrow \infty} f\left(\frac{1}{n}\right) g\left(\frac{1}{n}\right) \leq 2\end{gathered}$

$\begin{aligned} & \therefore \lim _{n \rightarrow \infty} \frac{2(n-1)^2}{n^2}-\frac{4(n-1)^{\frac{3}{2}} \sqrt{n^2-1}}{n^3}=2 \\\\ & \therefore \lim _{n \rightarrow \infty} f\left(\frac{1}{n}\right) g\left(\frac{1}{n}\right)=2 \text { (Using Sandwich Theorem) }\end{aligned}$

</details>

---

### Q175. (JEE ADVANCED 2023 · medium)

For $x \in \mathbb{R}$, let $\tan ^{-1}(x) \in\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$. Then the minimum value of the function $f: \mathbb{R} \rightarrow \mathbb{R}$ defined by $f(x)=\int\limits_0^{x \tan ^{-1} x} \frac{e^{(t-\cos t)}}{1+t^{2023}} d t$ is :


**Answer:** 0

<details><summary>Solution</summary>

$\begin{aligned} f(x) & =\int\limits_0^{x \tan ^{-1} x} \frac{e^{t-\cos t}}{1+t^{2023}} d t \\\\ f^{\prime}(x) & =\frac{e^{x \tan ^{-1} x-\cos \left(x \tan ^{-1} x\right)}}{1+\left(x \tan ^{-1} x\right)^{2023}}\left(\frac{x}{1-x^2}+\tan ^{-1} x\right)\end{aligned}$

For max/min put $f^{\prime}(x)=0$

$$
\begin{aligned}
& \Rightarrow \frac{x}{1+x^2}+\tan ^{-1} x=0 \\\\
& \Rightarrow x=0
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ltxucb67/40214cb0-703a-4aa7-84ae-d5423301784f/699761f0-e5a4-11ee-8041-251a62321629/file-6y3zli1ltxucb68.png)

$\therefore f(x)$ has minimum at $x=0$

And $f(x)_{\min }=f(0)=0$

</details>

---

### Q176. (JEE MAIN 2022 · hard)

For $$I(x)=\int \frac{\sec ^{2} x-2022}{\sin ^{2022} x} d x$$, if $$I\left(\frac{\pi}{4}\right)=2^{1011}$$, then

A. $$3^{1010} I\left(\frac{\pi}{3}\right)-I\left(\frac{\pi}{6}\right)=0$$
B. $$3^{1010} I\left(\frac{\pi}{6}\right)-I\left(\frac{\pi}{3}\right)=0$$
C. $$3^{1011} I\left(\frac{\pi}{3}\right)-I\left(\frac{\pi}{6}\right)=0$$
D. $$3^{1011} I\left(\frac{\pi}{6}\right)-I\left(\frac{\pi}{3}\right)=0$$

**Answer:** A

<details><summary>Solution</summary>

Given,

$$I(x) = \int {{{{{\sec }^2}x - 2022} \over {{{\sin }^{2022}}x}}dx} $$

$$ = \int {{{{{\sec }^2}x} \over {{{\sin }^{2022}}x}}dx - \int {{{2022} \over {{{\sin }^{2022}}x}}dx} } $$

$$ = \int {{1 \over {{{\sin }^{2022}}x}}\,.\,{{\sec }^2}x\,dx - \int {{{2022} \over {{{\sin }^{2022}}x}}dx} } $$

$$ = {1 \over {{{\sin }^{2022}}x}}\,.\,\tan x - \int {\left( {{{ - 2022} \over {{{\sin }^{2023}}x}}\,.\,\cos x\,.\,\tan x} \right)dx - \int {{{2022} \over {{{\sin }^{2022}}x}}dx + C} } $$

$$ = {{\tan x} \over {{{\sin }^{2022}}x}} + \int {\left( {{{2022} \over {{{\sin }^{2023}}x}}\,.\,\cos x\,.\,{{\sin x} \over {\cos x}}} \right)dx - \int {{{2022} \over {{{\sin }^{2022}}x}}dx + C} } $$

$$ = {{\tan x} \over {{{\sin }^{2022}}x}} + \int {{{2022} \over {{{\sin }^{2022}}x}}dx - \int {{{2022} \over {{{\sin }^{2022}}x}}dx} } $$

$$ = {{\tan x} \over {{{\sin }^{2022}}x}} + C$$

Given, $$I\left( {{\pi  \over 4}} \right) = {2^{1011}}$$

$$\therefore$$ $$I\left( {{\pi  \over 4}} \right) = {{\tan \left( {{\pi  \over 4}} \right)} \over {{{\left( {\sin {\pi  \over 4}} \right)}^{2022}}}} + C$$

$$ \Rightarrow {2^{1011}} = {1 \over {{{\left( {{1 \over {\sqrt 2 }}} \right)}^{2022}}}} + C$$

$$ \Rightarrow C = {2^{1011}} - {2^{1011}} = 0$$

$$\therefore$$ $$I(x) = {{\tan x} \over {{{\sin }^{2022}}x}}$$

$$\therefore$$ $$I\left( {{\pi  \over 3}} \right) = {{\tan {\pi  \over 3}} \over {{{\left( {\sin {\pi  \over 3}} \right)}^{2022}}}} = {{\sqrt 3 } \over {{{\left( {{{\sqrt 3 } \over 2}} \right)}^{2022}}}}$$

$$I\left( {{\pi  \over 6}} \right) = {{{1 \over {\sqrt 3 }}} \over {{{\left( {{1 \over 2}} \right)}^{2022}}}} = {1 \over {\sqrt 3 }} \times {(2)^{2022}}$$

From option (A),

$${3^{1010}}\,.\,I\left( {{\pi  \over 3}} \right) - I\left( {{\pi  \over 6}} \right)$$

$$ = {3^{1010}}\,.\,\sqrt 3 \,.\,{\left( {{2 \over {\sqrt 3 }}} \right)^{2022}} - {{{{(2)}^{2022}}} \over {\sqrt 3 }}$$

$$ = {3^{1010}}\,.\,\sqrt 3  \times {{{2^{2022}}} \over {{3^{1011}}}} - {{{2^{2022}}} \over {\sqrt 3 }}$$

$$ = {{{2^{2022}}} \over {\sqrt 3 }} - {{{2^{2022}}} \over {\sqrt 3 }} = 0$$

</details>

---

### Q177. (JEE MAIN 2022 · hard)

$$
\text { The integral } \int \frac{\left(1-\frac{1}{\sqrt{3}}\right)(\cos x-\sin x)}{\left(1+\frac{2}{\sqrt{3}} \sin 2 x\right)} d x \text { is equal to }
$$

A. $$\frac{1}{2} \log _{e}\left|\frac{\tan \left(\frac{x}{2}+\frac{\pi}{12}\right)}{\tan \left(\frac{x}{2}+\frac{\pi}{6}\right)}\right|+C$$
B. $$\frac{1}{2} \log _{e}\left|\frac{\tan \left(\frac{x}{2}+\frac{\pi}{6}\right)}{\tan \left(\frac{x}{2}+\frac{\pi}{3}\right)}\right|+C$$
C. $$
\log _{e}\left|\frac{\tan \left(\frac{x}{2}+\frac{\pi}{6}\right)}{\tan \left(\frac{x}{2}+\frac{\pi}{12}\right)}\right|+C$$
D. $$\frac{1}{2} \log _{e}\left|\frac{\tan \left(\frac{x}{2}-\frac{\pi}{12}\right)}{\tan \left(\frac{x}{2}-\frac{\pi}{6}\right)}\right|+C
$$

**Answer:** A

<details><summary>Solution</summary>

$$ = \int {{{\left( {1 - {1 \over {\sqrt 3 }}} \right)(\cos x - \sin x)} \over {\left( {1 + {2 \over {\sqrt 3 }}\sin 2x} \right)}}dx} $$

$$ = \int {{{\left( {{{\sqrt 3  - 1} \over {\sqrt 3 }}} \right)\sqrt 2 \sin \left( {{\pi  \over 4} - x} \right)} \over {\left( {{2 \over {\sqrt 3 }}} \right)\left( {\sin {\pi  \over 3} + \sin 2x} \right)}}dx} $$

$$ = \int {{{{{(\sqrt 3  - 1)} \over {\sqrt 2 }}\sin \left( {{\pi  \over 4} - x} \right)} \over {\left( {\sin {\pi  \over 3} + \sin 2x} \right)}}dx} $$

$$ = \int {{{{{\sqrt 3  - 1} \over {2\sqrt 2 }}\sin \left( {{\pi  \over 4} - x} \right)} \over {\sin \left( {{\pi  \over 6} + x} \right)\cos \left( {{\pi  \over 6} - x} \right)}}dx} $$

$$ = {1 \over 2}\int {{{2\sin {\pi  \over {12}}\sin \left( {{\pi  \over 4} - x} \right)} \over {\sin \left( {{\pi  \over 6} + x} \right)\cos \left( {{\pi  \over 6} - x} \right)}}dx} $$

$$ = {1 \over 2}\int {{{\cos \left( {{\pi  \over 6} - x} \right) - \cos \left( {{\pi  \over 3} - x} \right)} \over {\sin \left( {{\pi  \over 6} + x} \right)\cos \left( {{\pi  \over 6} - x} \right)}}dx} $$

$$ = {1 \over 2}\left[ {\int {{\mathop{\rm cosec}\nolimits} \left( {{\pi  \over 6} + x} \right)dx - \int {\sec \left( {{\pi  \over 6} - x} \right)dx} } } \right]$$

$$ = {1 \over 2}\left[ {\ln \left| {\tan \left( {{\pi  \over {12}} + {x \over 2}} \right)} \right| - \int {\cos ec\left( {{\pi  \over 3} - x} \right)dx} } \right]$$

$$ = {1 \over 2}\left[ {\ln \left| {\tan \left( {{\pi  \over {12}} + {x \over 2}} \right)} \right| - \ln \left| {{\pi  \over 6} + {x \over 2}} \right|} \right] + C$$

$$ = {1 \over 2}\ln \left| {{{\tan \left( {{\pi  \over 2} + {x \over 2}} \right)} \over {\tan \left( {{\pi  \over 6} + {x \over 2}} \right)}}} \right| + C$$

</details>

---

### Q178. (JEE MAIN 2022 · medium)

If $$\int {{{({x^2} + 1){e^x}} \over {{{(x + 1)}^2}}}dx = f(x){e^x} + C} $$, where C is a constant, then $${{{d^3}f} \over {d{x^3}}}$$ at x = 1 is equal to :

A. $$ - {3 \over 4}$$
B. $${3 \over 4}$$
C. $$ - {3 \over 2}$$
D. $${3 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

$$I = \int {{{{e^x}({x^2} + 1)} \over {{{(x + 1)}^2}}}dx = f(x){e^x} + c} $$

$$ = \int {{{{e^x}({x^2} - 1 + 1 + 1)} \over {{{(x + 1)}^2}}}dx} $$

$$ = \int {{e^x}\left[ {{{x - 1} \over {x + 1}} + {2 \over {{{(x + 1)}^2}}}} \right]dx} $$

$$ = {e^x}\left( {{{x - 1} \over {x + 1}}} \right) + c$$

$$\therefore$$ $$f(x) = {{x - 1} \over {x + 1}}$$

$$f(x) = 1 - {2 \over {x + 1}}$$

$$f'(x) = 2{\left( {{1 \over {x + 1}}} \right)^2}$$

$$f''(x) =  - 4{\left( {{1 \over {x + 1}}} \right)^3}$$

$$f'''(x) = {{12} \over {{{(x + 1)}^4}}}$$

for $$x = 1$$

$$f'''(1) = {{12} \over {{2^4}}} = {{12} \over {16}} = {3 \over 4}$$

</details>

---

### Q179. (JEE MAIN 2022 · hard)

If $$\int {{1 \over x}\sqrt {{{1 - x} \over {1 + x}}} dx = g(x) + c} $$, $$g(1) = 0$$, then $$g\left( {{1 \over 2}} \right)$$ is equal to :

A. $${\log _e}\left( {{{\sqrt 3  - 1} \over {\sqrt 3  + 1}}} \right) + {\pi  \over 3}$$
B. $${\log _e}\left( {{{\sqrt 3  + 1} \over {\sqrt 3  - 1}}} \right) + {\pi  \over 3}$$
C. $${\log _e}\left( {{{\sqrt 3  + 1} \over {\sqrt 3  - 1}}} \right) - {\pi  \over 3}$$
D. $${1 \over 2}{\log _e}\left( {{{\sqrt 3  - 1} \over {\sqrt 3  + 1}}} \right) - {\pi  \over 6}$$

**Answer:** A

<details><summary>Solution</summary>

Given, $$\int {{1 \over x}\sqrt {{{1 - x} \over {1 + x}}} dx = g(x) + c} $$, $$g(1) = 0$$

Let I = $\int {{1 \over x}\sqrt {{{1 - x} \over {1 + x}}} dx}$
 

= $\int {{1 \over x}\sqrt {{{\left( {1 - x} \right)\left( {1 + x} \right)} \over {\left( {1 + x} \right)\left( {1 + x} \right)}}} } dx$

$=\int \frac{1-x}{x \sqrt{1-x^2}} d x$

$=\int \frac{1}{x \sqrt{1-x^2}} d x-\int \frac{1}{\sqrt{1-x^2}} d x$

Put $x=\frac{1}{t}$

$d x=-\frac{1}{t^2}$

$=\int \frac{\frac{-1}{t^2}}{\frac{1}{t} \sqrt{1-\frac{1}{t^2}}} d t-\sin ^{-1}(x)+C_1$

$=\int \frac{-d t}{\sqrt{t^2-1}}-\sin ^{-1}(x)+C_1$

$=-\ln \left|t+\sqrt{t^2-1}\right|-\sin ^{-1}(x)+C_1$

$=-\ln \left|\frac{1}{\mathrm{x}}+\sqrt{\frac{1}{\mathrm{x}^2}-1}\right|-\sin ^{-1}(\mathrm{x})+\mathrm{C}_1$ [Putting values of t]

$=-\ln \left|\frac{1}{\mathrm{x}}+\sqrt{\frac{1}{\mathrm{x}^2}-1}\right|-\left(\frac{\pi}{2}-\cos ^{-1} \mathrm{x}\right)+\mathrm{C}_1$

$=-\ln \left|\frac{1}{\mathrm{x}}+\sqrt{\frac{1}{\mathrm{x}^2}-1}\right|+\cos ^{-1}(\mathrm{x})-\frac{\pi}{2}+\mathrm{C}_1$

$$ \therefore $$ $g(x)=\cos ^{-1}(x)-\ell n\left|\frac{1}{x}+\sqrt{\frac{1}{x^2}-1}\right|$

So, $g(1)=\cos ^{-1}(1)-\ell n|1|=0$

$g\left(\frac{1}{2}\right)=\cos ^{-1}\left(\frac{1}{2}\right)-\ell n|2+\sqrt{3}|$

$ = {\pi  \over 3} + \ln \left( {{1 \over {2 + \sqrt 3 }}} \right)$

$=\frac{\pi}{3}+\ln \left(\frac{\sqrt{3}-1}{\sqrt{3}+1}\right)$

</details>

---

### Q180. (JEE MAIN 2022 · hard)

If $$[t]$$ denotes the greatest integer $$\leq t$$, then the value of $$\int_{0}^{1}\left[2 x-\left|3 x^{2}-5 x+2\right|+1\right] \mathrm{d} x$$ is :

A. $$\frac{\sqrt{37}+\sqrt{13}-4}{6}$$
B. $$\frac{\sqrt{37}-\sqrt{13}-4}{6}$$
C. $$\frac{-\sqrt{37}-\sqrt{13}+4}{6}$$
D. $$\frac{-\sqrt{37}+\sqrt{13}+4}{6}$$

**Answer:** A

<details><summary>Solution</summary>

$$\int_0^1 {\left[ {2x - |3{x^2} - 5x + 2| + 1} \right]dx} $$

$$3{x^2} - 5x + 2 = 0$$

$$ \Rightarrow 3{x^2} - 3x - 2x + 2 = 0$$

$$ \Rightarrow 3x(x - 1) - 2(x - 1) = 0$$

$$ \Rightarrow (x - 1)(3x - 2) = 0$$

![](https://app-content.cdn.examgoal.net/image/1l7e9s1mi/e836d5da-b39f-4776-82f3-0bfd2186d40f/58c699a0-2754-11ed-a077-1f1e3989e798/file-1l7e9s1mj.png)

$$\therefore$$ In 0 to $${2 \over 3},\,|3{x^2} - 5x + 2| = 3{x^2} - 5x + 2$$

And in $${2 \over 3}$$ to 1, $$|3{x^2} - 5x + 2| =  - (3{x^2} - 5x + 2)$$

$$\therefore$$ $$\int_0^{{2 \over 3}} {\left[ {2x - 3{x^2} + 5x - 2 + 1} \right]dx + \int_{{2 \over 3}}^1 {\left[ {2x + 3{x^2} - 5x + 2 + 1} \right]dx} } $$

$$ = \int_0^{{2 \over 3}} {\left[ { - 3{x^2} + 7x - 1} \right]dx + \int_{{2 \over 3}}^1 {\left[ {3{x^2} - 3x + 3} \right]dx} } $$

Now, let $$f(x) =  - 3{x^2} + 7x - 1$$

$$ \Rightarrow f'(x) =  - 6x + 7$$

$$ =  - 6\left( {x - {7 \over 6}} \right)$$

![](https://app-content.cdn.examgoal.net/image/1l7e9ullv/94ab05fd-e1dc-4b97-860b-aead321779c9/9fd49a40-2754-11ed-a077-1f1e3989e798/file-1l7e9ullw.png)

$$f(0) =  - 1$$

$$f\left( {{2 \over 3}} \right) =  - 3 \times {4 \over 9} + {{14} \over 3} - 1$$

$$ = {7 \over 3} = 2.33$$

$$\therefore$$ Range of $$f(x) = \left[ { - 1,{7 \over 3}} \right]$$

Integer value between $$ - 1$$ to $${7 \over 3} =  - 1,0,1,2,{7 \over 3}$$

When $$f(x) =  - 1$$

$$ \Rightarrow  - 3{x^2} + 7x - 1 =  - 1$$

$$ \Rightarrow 3{x^2} - 7x = 0$$

$$ \Rightarrow x(3x - 7) = 0$$

$$ \Rightarrow x = 0,{7 \over 3}$$ (not possible as $${7 \over 3} \notin (0,2)$$)

When $$f(x) = 0$$

$$ \Rightarrow  - 3{x^2} + 7x - 1 = 0$$

$$ \Rightarrow 3{x^2} - 7x + 1 = 0$$

$$ \Rightarrow x = {{7\, \pm \,\sqrt {49 - 12} } \over 6}$$

$$ = {{7\, \pm \sqrt {37} } \over 6}$$

$$\therefore$$ $$x = {{7 - \sqrt {37} } \over 6}$$

When $$f(x) = 1$$

$$ \Rightarrow  - 3{x^2} + 7x - 1 = 1$$

$$ \Rightarrow 3{x^2} - 7x + 2 = 0$$

$$ \Rightarrow x = {{7\, \pm \,\sqrt {49 - 24} } \over 6}$$

$$ = {{7\, \pm \,\sqrt {25} } \over 6}$$

$$ = {{7\, \pm \,5} \over 6}$$

$$ \Rightarrow x = 2,\,{1 \over 3}$$

When $$f(x) = 2$$

$$ \Rightarrow  - 3{x^2} + 7x - 1 = 2$$

$$ \Rightarrow 3{x^2} - 7x + 3 = 0$$

$$ \Rightarrow x = {{7\, \pm \,\sqrt {49 - 36} } \over 6}$$

$$ = {{7\, \pm \,\sqrt {13} } \over 6}$$

$$\therefore$$ $$x = {{7\, - \sqrt {13} } \over 6}$$

$$\therefore$$ Possible values of $$x = 0,\,{{7\, - \,\sqrt {37} } \over 6},{1 \over 3},{{7\, - \,\sqrt {13} } \over 6},{2 \over 3}$$

$$\therefore$$ $$\int_0^{{2 \over 3}} {\left[ { - 3{x^2} + 7x - 1} \right]dx} $$

$$ = \int_0^{{{7\, - \,\sqrt {37} } \over 6}} {( - 1)dx + \int_{{{7\, - \,\sqrt {37} } \over 6}}^{{1 \over 3}} {0\,dx + \int_{{1 \over 3}}^{{{7\, - \,\sqrt {13} } \over 6}} {(1)\,dx + \int_{{{7\, - \,\sqrt {13} } \over 6}}^{{2 \over 3}} {2\,dx} } } } $$

$$ = {{ - 7\, + \,\sqrt {37} } \over 6} + 0 + {{7\, - \,\sqrt {13} } \over 6} - {1 \over 3} + 2\left[ {{2 \over 3} - {{7\, - \,\sqrt {13} } \over 6}} \right]$$

$$ = {{ - 7 + \sqrt {37}  + 7 - \sqrt {13}  - 2 + 8 - 14 + 2\sqrt {13} } \over 6}$$

$$ = {{\sqrt {37}  + \sqrt {13}  - 8} \over 6}$$

Now, $$\int_{{2 \over 3}}^1 {\left[ {3{x^2} - 3x + 3} \right]dx} $$

Let $$f(x) = 3{x^2} - 3x + 3$$

$$f'(x) = 6x - 3 = 3(2x - 1)$$

$$f'(x) = 0 \Rightarrow 2x - 1 = 0 \Rightarrow x = {1 \over 2}$$

![](https://app-content.cdn.examgoal.net/image/1l7e9vv1e/90dc8535-185a-41da-a8c1-52842238a21e/c2ecac20-2754-11ed-a077-1f1e3989e798/file-1l7e9vv1f.png)

$$f\left( {{2 \over 3}} \right) = 3\left( {{4 \over 9} - {2 \over 3} + 1} \right)$$

$$ = {7 \over 3} = 2.3$$

$$f(1) = 3(1 - 1 + 1)$$

$$ = 3$$

No integer values present in between $${7 \over 3}$$ and 3.

$$\therefore$$ Possible value of $$x = {2 \over 3},\,1$$

So, integration don't break anywhere.

$$\therefore$$ $$\int_{{2 \over 3}}^1 {\left[ {3{x^2} - 3x + 3} \right]dx} $$

$$ = \int_{{2 \over 3}}^1 {\left[ {2.33} \right]\,dx} $$

$$ = \int_{{2 \over 3}}^1 {2\,dx = 2\left( {1 - {2 \over 3}} \right) = {2 \over 3}} $$

$$\therefore$$ Value of Integration

$$ = {{\sqrt {37}  + \sqrt {13}  - 1} \over 6} + {2 \over 3}$$

$$ = {{\sqrt {37}  + \sqrt {13}  - 8 + 4} \over 6}$$

$$ = {{\sqrt {37}  + \sqrt {13}  - 4} \over 6}$$

</details>

---

### Q181. (JEE MAIN 2022 · medium)

The integral $$\int\limits_{0}^{\frac{\pi}{2}} \frac{1}{3+2 \sin x+\cos x} \mathrm{~d} x$$ is equal to :

A. $$\tan ^{-1}(2)$$
B. $$\tan ^{-1}(2)-\frac{\pi}{4}$$
C. $$\frac{1}{2} \tan ^{-1}(2)-\frac{\pi}{8}$$
D. $$\frac{1}{2}$$

**Answer:** B

<details><summary>Solution</summary>

$$I = \int\limits_0^{\pi /2} {{1 \over {3 + 2\sin x + \cos x}}dx} $$

$$ = \int\limits_0^{\pi /2} {{{(1 + {{\tan }^2}x/2)dx} \over {3(1 + {{\tan }^2}x/2) + 2(2\tan x/2) + (1 - {{\tan }^2}x/2)}}} $$

Let $$\tan x/2 = t \Rightarrow {\sec ^2}x/2dx = 2dt$$

$$I = \int\limits_0^1 {{{2dt} \over {4 + 2{t^2} + 4t}}} $$

$$ = \int\limits_0^1 {{{dt} \over {{t^2} + 2t + 2}} = \int\limits_0^1 {{{dt} \over {{{(t + 1)}^2} + 1}}} } $$

$$ = \left. {{{\tan }^{ - 1}}(t + 1)} \right|_0^1 = {\tan ^{ - 1}}2 - {\pi  \over 4}$$

</details>

---

### Q182. (JEE MAIN 2022 · medium)

If $$f(\alpha)=\int\limits_{1}^{\alpha} \frac{\log _{10} \mathrm{t}}{1+\mathrm{t}} \mathrm{dt}, \alpha>0$$, then $$f\left(\mathrm{e}^{3}\right)+f\left(\mathrm{e}^{-3}\right)$$ is equal to :

A. 9
B. $$\frac{9}{2}$$
C. $$\frac{9}{\log _{e}(10)}$$
D. $$\frac{9}{2 \log _{e}(10)}$$

**Answer:** D

<details><summary>Solution</summary>

$$f(\alpha ) = \int_1^\alpha  {{{{{\log }_{10}}t} \over {1 + t}}dt} $$ ...... (i)

$$f\left( {{1 \over \alpha }} \right) = \int_1^{{1 \over \alpha }} {{{{{\log }_{10}}t} \over {1 + t}}dt} $$

Substituting $$t \to {1 \over p}$$

$$f\left( {{1 \over \alpha }} \right) = \int_1^\alpha  {{{{{\log }_{10}}\left( {{1 \over p}} \right)} \over {1 + {1 \over p}}}\left( {{{ - 1} \over {{p^2}}}} \right)dp} $$

$$ = \int_1^\alpha  {{{{{\log }_{10}}p} \over {p(p + 1)}}dp = \int_1^\alpha  {\left( {{{{{\log }_{10}}t} \over t} - {{{{\log }_{10}}t} \over {t + 1}}} \right)dt} } $$ ....... (ii)

By (i) + (ii)

$$f(\alpha ) + f\left( {{1 \over \alpha }} \right) = \int_1^\alpha  {{{{{\log }_{10}}t} \over t}dt = \int_1^\alpha  {{{\ln t} \over t}\,.\,{{\log }_{10}}e\,dt} } $$

$$ = {{{{(\ln \alpha )}^2}} \over {2{{\log }_e}10}}$$

$$\alpha  = {e^3} \Rightarrow f({e^3}) + f({e^{ - 3}}) = {9 \over {2{{\log }_e}10}}$$

</details>

---

### Q183. (JEE MAIN 2022 · medium)

Let $$I_{n}(x)=\int_{0}^{x} \frac{1}{\left(t^{2}+5\right)^{n}} d t, n=1,2,3, \ldots .$$ Then :

A. $$50 I_{6}-9 I_{5}=x I_{5}^{\prime}$$
B. $$50 I_{6}-11 I_{5}=x I_{5}^{\prime}$$
C. $$50 I_{6}-9 I_{5}=I_{5}^{\prime}$$
D. $$50 I_{6}-11 I_{5}=I_{5}^{\prime}$$

**Answer:** A

<details><summary>Solution</summary>

$${I_n}(x) = \int\limits_0^x {{1 \over {{{({t^2} + 5)}^n}}}dt} $$

$$ = \int\limits_0^x {{1 \over {\underbrace {{{({t^2} + 5)}^n}}_I}} \times \mathop I\limits_{II} \,dt} $$

$$ = \left. {{t \over {{{({t^2} + 5)}^n}}}} \right|_0^x - \int\limits_0^x {{{ - 2nt} \over {{{({t^2} + 5)}^{n + 1}}}} \times t\,dt} $$

$$ = {x \over {{{({x^2} + 5)}^n}}} + \int\limits_0^x {2n\left( {{{{t^2} + 5 - 5} \over {{{({t^2} + 5)}^{n + 1}}}}} \right)dt} $$

$${I_n}(x) = {x \over {{{({x^2} + 5)}^n}}} + 2n\,{I_n}(x) - 10n\,{I_{n + 1}}(x)$$

$$10n\,{I_{n + 1}}(x) - (2n - 1)\,{I_n}(x) = xI{'_n}(x)$$

For $$n = 5$$

$$50{I_6}(x) - 9{I_5}(x) = xI{'_5}(x)$$

</details>

---

### Q184. (JEE MAIN 2022 · hard)

The minimum value of the twice differentiable function $$f(x)=\int\limits_{0}^{x} \mathrm{e}^{x-\mathrm{t}} f^{\prime}(\mathrm{t}) \mathrm{dt}-\left(x^{2}-x+1\right) \mathrm{e}^{x}$$, $$x \in \mathbf{R}$$, is :

A. $$-\frac{2}{\sqrt{\mathrm{e}}}$$
B. $$-2 \sqrt{\mathrm{e}}$$
C. $$-\sqrt{\mathrm{e}}$$
D. $$\frac{2}{\sqrt{\mathrm{e}}}$$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = \int\limits_0^x {{e^{x - t}}f'(t)dt - ({x^2} - x + 1){e^x}} $$

$$f(x) = {e^x}\int\limits_0^x {{e^{ - t}}f'(t)dt - ({x^2} - x + 1){e^x}} $$

$${e^{ - x}}f(x) = \int\limits_0^x {{e^{ - t}}f'(t)dt - ({x^2} - x + 1)} $$

Differentiate on both side

$${e^{ - x}}f'(x) + ( - f(x){e^{ - x}}) = {e^{ - x}}f'(x) - 2x + 1$$

$$f(x) = {e^x}(2x - 1)$$

$$f'(x) = {e^x}(2) + {e^x}(2x - 1)$$

$$ = {e^x}(2x + 1)$$

$$x =  - {1 \over 2}$$

$$f''(x) = {e^x}(2) + (2x + 1){e^x}$$

$$ = {e^x}(2x + 3)$$

For $$x =  - {1 \over 2}\,\,f''(x) > 0$$

$$\Rightarrow$$ Maxima

$$\therefore$$ Max. $$ = {e^{ - {1 \over 2}}}( - 1 - 1)$$

$$\therefore$$ $$ - {2 \over {\sqrt e }}$$

</details>

---

### Q185. (JEE MAIN 2022 · medium)

Let $$f(x)=2+|x|-|x-1|+|x+1|, x \in \mathbf{R}$$.

Consider

$$(\mathrm{S} 1): f^{\prime}\left(-\frac{3}{2}\right)+f^{\prime}\left(-\frac{1}{2}\right)+f^{\prime}\left(\frac{1}{2}\right)+f^{\prime}\left(\frac{3}{2}\right)=2$$

$$(\mathrm{S} 2): \int\limits_{-2}^{2} f(x) \mathrm{d} x=12$$

Then,

A. both (S1) and (S2) are correct
B. both (S1) and (S2) are wrong
C. only (S1) is correct
D. only (S2) is correct

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = 2 + |x| - |x - 1| + |x + 1|,\,x \in R$$

$$\therefore$$ $$f(x) = \left\{ {\matrix{
   { - x} & , & {x $$\therefore$$ $$f'\left( { - {3 \over 2}} \right) + f'\left( { - {1 \over 2}} \right) + f'\left( {{1 \over 2}} \right) + f'\left( {{3 \over 2}} \right) =  - 1 + 1 + 3 + 1 = 4$$

and $$\int\limits_{ - 2}^2 {f(x)dx = \int\limits_{ - 2}^{ - 1} {f(x)dx + \int\limits_{ - 1}^0 {f(x)dx + \int\limits_0^1 {f(x)dx + \int\limits_1^2 {f(x)dx} } } } } $$

$$ = \left[ { - {{{x^2}} \over 2}} \right]_2^{ - 1} + \left[ {{{{{(x + 2)}^2}} \over 2}} \right]_{ - 1}^0 + \left[ {{{{{(3x + 2)}^2}} \over 6}} \right]_0^1 + \left[ {{{{{(x + 4)}^2}} \over 2}} \right]_1^2$$

$$ = {3 \over 2} + {3 \over 2} + {7 \over 2} + {{11} \over 2} = {{24} \over 2} = 12$$

$$\therefore$$ Only (S2) is correct

</details>

---

### Q186. (JEE MAIN 2022 · medium)

$$\int\limits_{0}^{2}\left(\left|2 x^{2}-3 x\right|+\left[x-\frac{1}{2}\right]\right) \mathrm{d} x$$, where [t] is the greatest integer function, is equal to :

A. $$\frac{7}{6}$$
B. $$\frac{19}{12}$$
C. $$\frac{31}{12}$$
D. $$\frac{3}{2}$$

**Answer:** B

<details><summary>Solution</summary>

$$\int\limits_0^2 {|2{x^2} - 3x|dx + \int\limits_0^2 {\left[ {x - {1 \over 2}} \right]dx} } $$

$$ = \int\limits_0^{3/2} {(3x - 2{x^2})dx + \int\limits_{3/2}^2 {(2{x^2} - 3x)dx + \int\limits_0^{1/2} { - 1dx + \int\limits_{1/2}^{3/2} {0\,dx + \int\limits_{3/2}^2 {1dx} } } } } $$

$$ = \left. {\left( {{{3{x^2}} \over 2} - {{2{x^3}} \over 3}} \right)} \right|_0^{3/2} + \left. {\left( {{{2{x^3}} \over 3} - {{3{x^2}} \over 2}} \right)} \right|_{3/2}^2 - {1 \over 2} + {1 \over 2}$$

$$ = \left( {{{27} \over 8} - {{27} \over {12}}} \right) + \left( {{{16} \over 3} - 6 - {{27} \over {12}} + {{27} \over 8}} \right)$$

$$ = {{19} \over {12}}$$

</details>

---

### Q187. (JEE MAIN 2022 · medium)

Let $$f: \mathbb{R} \rightarrow \mathbb{R}$$ be a function defined as

$$f(x)=a \sin \left(\frac{\pi[x]}{2}\right)+[2-x], a \in \mathbb{R}$$ where $$[t]$$ is the greatest integer less than or equal to $$t$$. If $$\mathop {\lim }\limits_{x \to -1 } f(x)$$ exists, then the value of $$\int\limits_{0}^{4} f(x) d x$$ is equal to

A. $$-$$1
B. $$-$$2
C. 1
D. 2

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = a\sin \left( {{{\pi [x]} \over 2}} \right) + [2 - x]\,a \in R$$

Now,

$$\because$$ $$\mathop {\lim }\limits_{x \to  - 1} f(x)$$ exist

$$\therefore$$ $$\mathop {\lim }\limits_{x \to  - {1^ - }} f(x) = \mathop {\lim }\limits_{x \to  - {1^ + }} f(x)$$

$$ \Rightarrow a\sin \left( {{{ - 2\pi } \over 2}} \right) + 3 = a\sin \left( {{{ - \pi } \over 2}} \right) + 2$$

$$ \Rightarrow  - a = 1 \Rightarrow a =  - 1$$

Now, $$\int_0^4 {f(x)dx = \int_0^4 {\left( { - \sin \left( {{{\pi [x]} \over 2}} \right) + [2 - x]} \right)dx} } $$

$$ = \int_0^1 {1dx + \int_1^2 { - 1dx + \int_2^3 { - 1dx + \int_3^4 {(1 - 2)dx} } } } $$

$$ = 1 - 1 - 1 - 1 =  - 2$$

</details>

---

### Q188. (JEE MAIN 2022 · hard)

Let $$
I=\int_{\pi / 4}^{\pi / 3}\left(\frac{8 \sin x-\sin 2 x}{x}\right) d x
$$. Then

A. $${\pi  \over 2} < I < {{3\pi } \over 4}$$
B. $${\pi  \over 5} < I < {{5\pi } \over {12}}$$
C. $${{5\pi } \over {12}} < I < {{\sqrt 2 } \over 3}\pi $$
D. $${{3\pi } \over 4} < I < \pi $$

**Answer:** C

<details><summary>Solution</summary>

I comes out around 1.536 which is not satisfied by any given options.

$$\int\limits_{\pi /4}^{\pi /3} {{{8x - 2x} \over x}dx > I > \int\limits_{\pi /4}^{\pi /3} {{{8\sin x - 2x} \over x}dx} } $$

$${\pi  \over 2} > I > \int\limits_{\pi /4}^{\pi /3} {\left( {{{8\sin x} \over x} - 2} \right)dx} $$

$${{\sin x} \over x}$$ is decreasing in $$\left( {{\pi  \over 4},{\pi  \over 3}} \right)$$ so it attains maximum at $$x = {\pi  \over 4}$$

$$I > \int\limits_{\pi /4}^{\pi /3} {\left( {{{8\sin x/3} \over {x/3}} - 2} \right)dx} $$

$$I > \sqrt 3  - {\pi  \over 6}$$

</details>

---

### Q189. (JEE MAIN 2022 · medium)

Let a function $$f: \mathbb{R} \rightarrow \mathbb{R}$$ be defined as :

$$f(x)= \begin{cases}\int\limits_{0}^{x}(5-|t-3|) d t, & x>4 \\ x^{2}+b x & , x \leq 4\end{cases}$$

where $$\mathrm{b} \in \mathbb{R}$$. If $$f$$ is continuous at $$x=4$$, then which of the following statements is NOT true?

A. $$f$$ is not differentiable at $$x=4$$
B. $$f^{\prime}(3)+f^{\prime}(5)=\frac{35}{4}$$
C. $$f$$ is increasing in $$\left(-\infty, \frac{1}{8}\right) \cup(8, \infty)$$
D. $$f$$ has a local minima at $$x=\frac{1}{8}$$

**Answer:** C

<details><summary>Solution</summary>

$$\because$$ f(x) is continuous at x = 4

$$ \Rightarrow f({4^ - }) = f({4^ + })$$

$$ \Rightarrow 16 + 4b = \int\limits_0^4 {(5 - |t - 3|)dt} $$

$$ = \int\limits_0^3 {(2 + t)dt + \int\limits_3^4 {(8 - t)dt} } $$

$$ = \left. {2t + {{{t^2}} \over 2}} \right)_0^3 + \left. {8t - {{{t^2}} \over 3}} \right]_3^4$$

$$ = 6 + {9 \over 2} - 0 + (32 - 8) - \left( {24 - {9 \over 2}} \right)$$

$$16 + 4b = 15$$

$$ \Rightarrow b = {{ - 1} \over 4}$$

$$ \Rightarrow f(x) = \left\{ {\matrix{
   {\int\limits_0^x {5 - |t - 3|\,dt} } & {x > 4}  \cr 
   {{x^2} - {x \over 4}} & {x \le 4}  \cr 

 } } \right.$$

$$ \Rightarrow f'(x) = \left\{ {\matrix{
   {5 - |x - 3|} & {x > 4}  \cr 
   {2x - {1 \over 4}} & {x \le 4}  \cr 

 } } \right.$$

$$ \Rightarrow f'(x) = \left\{ {\matrix{
   {8 - x} & {x > 4}  \cr 
   {2x - {1 \over 4}} & {x \le 4}  \cr 

 } } \right.$$

$$f'(x) $$f'(3) + f'(5) = 6 - {1 \over 4} = {{35} \over 4}$$

$$f'(x) = 0 \Rightarrow x = {1 \over 8}$$ have local minima

$$\therefore$$ (C) is only incorrect option.

</details>

---

### Q190. (JEE MAIN 2022 · medium)

$$
\int\limits_{0}^{20 \pi}(|\sin x|+|\cos x|)^{2} d x \text { is equal to }
$$

A. $$10(\pi+4)$$
B. $$10(\pi+2)$$
C. $$20(\pi-2)$$
D. $$20(\pi+2)$$

**Answer:** D

<details><summary>Solution</summary>

$$I = \int\limits_0^{20\pi } {{{\left( {|\sin x| + |\cos x|} \right)}^2}\,dx} $$

$$ = 20\int\limits_0^\pi  {\left( {1 + |\sin 2x|} \right)\,dx} $$

$$ = 40\int\limits_0^{{\pi  \over 2}} {(1 + \sin 2x)\,dx} $$

$$ = \left. {40\left( {x - {{\cos 2x} \over 2}} \right)} \right|_0^{{\pi  \over 2}}$$

$$ = 40\left( {{\pi  \over 2} + {1 \over 2} + {1 \over 2}} \right) = 20(\pi  + 2)$$

</details>

---

### Q191. (JEE MAIN 2022 · medium)

If $$a = \mathop {\lim }\limits_{n \to \infty } \sum\limits_{k = 1}^n {{{2n} \over {{n^2} + {k^2}}}} $$ and $$f(x) = \sqrt {{{1 - \cos x} \over {1 + \cos x}}} $$, $$x \in (0,1)$$, then :

A. $$2\sqrt 2 f\left( {{a \over 2}} \right) = f'\left( {{a \over 2}} \right)$$
B. $$f\left( {{a \over 2}} \right)f'\left( {{a \over 2}} \right) = \sqrt 2 $$
C. $$\sqrt 2 f\left( {{a \over 2}} \right) = f'\left( {{a \over 2}} \right)$$
D. $$f\left( {{a \over 2}} \right) = \sqrt 2 f'\left( {{a \over 2}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$a = \mathop {\lim }\limits_{n \to \infty } \sum\limits_{k = 1}^n {{{2n} \over {{n^2} + {k^2}}}} $$

$$ = \mathop {\lim }\limits_{n \to \infty } {1 \over n}\sum\limits_{k = 1}^n {{2 \over {1 + {{\left( {{k \over n}} \right)}^2}}}} $$

$$a = \int\limits_0^1 {{2 \over {1 + {x^2}}}dx = 2{{\tan }^{ - 1}}x\int_0^1 { = {\pi  \over 2}} } $$

$$f(x) = \sqrt {{{1 - \cos x} \over {1 + \cos x}}} ,\,x \in (0,1)$$

$$f(x) = {{1 - \cos x} \over {\sin x}} = \cos ec\,x - \cot x$$

$$f'(x) = \cos e{c^2}x - \cos ec\,x\cot x$$

$$\left. {\matrix{
   {f\left( {{a \over 2}} \right) = f\left( {{\pi  \over 4}} \right) = \sqrt 2  - 1}  \cr 
   {f'\left( {{a \over 2}} \right) = f'\left( {{\pi  \over 4}} \right) = 2 - \sqrt 2 }  \cr 

 } } \right\}f'\left( {{a \over 2}} \right) = \sqrt 2 \,.\,f\left( {{a \over 2}} \right)$$

</details>

---

### Q192. (JEE MAIN 2022 · medium)

$$\mathop {\lim }\limits_{n \to \infty } {1 \over {{2^n}}}\left( {{1 \over {\sqrt {1 - {1 \over {{2^n}}}} }} + {1 \over {\sqrt {1 - {2 \over {{2^n}}}} }} + {1 \over {\sqrt {1 - {3 \over {{2^n}}}} }} + \,\,...\,\, + \,\,{1 \over {\sqrt {1 - {{{2^n} - 1} \over {{2^n}}}} }}} \right)$$ is equal to

A. $$\frac{1}{2}$$
B. 1
C. 2
D. $$-$$2

**Answer:** C

<details><summary>Solution</summary>

$$I = \mathop {\lim }\limits_{n \to \infty } {1 \over {{2^n}}}\left( {{1 \over {\sqrt {1 - {1 \over {{2^n}}}} }} + {1 \over {\sqrt {1 - {2 \over {{2^n}}}} }} + {1 \over {\sqrt {1 - {3 \over {{2^n}}}} }} + \,\,.....\,\, + \,{1 \over {\sqrt {1 - {{{2^n} - 1} \over {{2^n}}}} }}} \right)$$

Let $${2^n} = t$$ and if $$n \to \infty $$ then $$t \to \infty $$

$$I = \mathop {\lim }\limits_{n \to \infty } {1 \over t}\left( {\sum\limits_{r = 1}^{t - 1} {{1 \over {\sqrt {1 - {r \over t}} }}} } \right)$$

$$I = \int\limits_0^1 {{{dx} \over {\sqrt {1 - x} }} = \int\limits_0^1 {{{dx} \over {\sqrt x }}\,\,\,\,\,\,\,\,\,\left( {\int\limits_0^a {f(x)dx = \int\limits_0^a {f(a - x)dx} } } \right.} } $$

$$ = \left[ {2{x^{{1 \over 2}}}} \right]_0^1 = 2$$

</details>

---

### Q193. (JEE MAIN 2022 · medium)

Let $$[t]$$ denote the greatest integer less than or equal to $$t$$. Then the value of the integral $$\int_{-3}^{101}\left([\sin (\pi x)]+e^{[\cos (2 \pi x)]}\right) d x$$ is equal to

A. $$\frac{52(1-e)}{e}$$
B. $$\frac{52}{e}$$
C. $$\frac{52(2+e)}{e}$$
D. $$\frac{104}{e}$$

**Answer:** B

<details><summary>Solution</summary>

$$I = \int_{ - 3}^{101} {\left( {\left[ {\sin (\pi x)} \right] + {e^{[\cos (2\pi x)]}}} \right)dx} $$

$$[\sin \pi x]$$ is periodic with period 2 and $${{e^{[\cos (2\pi x)]}}}$$ is periodic with period 1.

So,

$$I = 52\int_0^2 {\left( {\left[ {\sin \pi x} \right] + {e^{[\cos 2\pi x]}}} \right)dx} $$

$$ = 52\left\{ {\int_1^2 { - 1} \,dx + \int_{{1 \over 4}}^{{3 \over 4}} {{e^{ - 1}}\,dx + \int_{{5 \over 4}}^{{7 \over 4}} {{e^{ - 1}}\,dx + \int_0^{{1 \over 4}} {{e^0}\,dx + \int_{{3 \over 4}}^{{5 \over 4}} {{e^0}\,dx + \int_{{7 \over 4}}^2 {{e^0}\,dx} } } } } } \right\}$$

$$ = {{52} \over e}$$

</details>

---

### Q194. (JEE MAIN 2022 · hard)

For any real number $$x$$, let $$[x]$$ denote the largest integer less than equal to $$x$$. Let $$f$$ be a real valued function defined on the interval $$[-10,10]$$ by $$f(x)=\left\{\begin{array}{l}x-[x], \text { if }[x] \text { is odd } \\ 1+[x]-x, \text { if }[x] \text { is even } .\end{array}\right.$$

Then the value of $$\frac{\pi^{2}}{10} \int_{-10}^{10} f(x) \cos \pi x \,d x$$ is :

A. 4
B. 2
C. 1
D. 0

**Answer:** A

<details><summary>Solution</summary>

Case 1 :

Let $$0 \le x < 1$$

then $$\left[ x \right] = 0$$, which is even

$$\therefore$$ $$f(x) = 1 + \left[ x \right] - x$$

$$ = 1 + 0 - x$$

$$ = 1 - x$$

Case 2 :

Let $$1 \le x < 2$$

then $$\left[ x \right] = 1$$, which is odd

$$\therefore$$ $$f(x) = x - \left[ x \right]$$

$$ = x - 1$$

Case 3 :

Let $$2 \le x < 3$$

then $$\left[ x \right] = 2$$, which is even

$$\therefore$$ $$f(x) = 1 + \left[ x \right] - x$$

$$ = 1 + 2 - x$$

$$ = 3 - x$$

Case 4 :

Let $$3 \le x < 4$$

then $$\left[ x \right] = 3$$, which is odd

$$\therefore$$ $$f(x) = x - \left[ x \right]$$

$$ = x - 3$$

$$\therefore$$ $$f(x) = \left\{ {\matrix{
   {1 - x} & ; & {0 \le x < 1}  \cr 
   {x - 1} & ; & {1 \le x < 2}  \cr 
   {3 - x} & ; & {2 \le x < 3}  \cr 
   {x - 3} & ; & {3 \le x < 4}  \cr 

 } } \right.$$

![](https://app-content.cdn.examgoal.net/image/1l79fc2ri/bc49e861-7a20-4168-b847-928ce9f0304f/283cb1e0-24aa-11ed-8d2e-5f0df5271c2d/file-1l79fc2rj.png)

$$\therefore$$ $$f(x)$$ is periodic and period of $$f(x) = 2$$

And period of $$\cos \pi x = {{2\pi } \over \pi } = 2$$

$$\therefore$$ Period of $$f(x)\cos \pi x = 2$$

Now,

$$I = {{{\pi ^2}} \over {10}}\int_{ - 10}^{10} {f(x)\cos \pi x\,dx} $$

$$ = {{{\pi ^2}} \over {10}}\int_{ - 10}^{ - 10 + 10 \times 2} {f(x)\cos \pi x\,dx} $$

$$ = {{{\pi ^2}} \over {10}}\int_0^{10 \times 2} {f(x)\cos \pi x\,dx} $$

$$ = {{{\pi ^2}} \over {10}} \times 10\int_0^2 {f(x)\cos \pi x\,dx} $$

$$ = {\pi ^2}\int_0^2 {f(x)\cos \pi x\,dx} $$

$$\therefore$$ $$I = {\pi ^2}\left[ {\int_0^1 {f(x)\cos \pi x\,dx + \int_1^2 {f(x)\cos \pi x\,dx} } } \right]$$

$$ = {\pi ^2}\left[ {\int_0^1 {(1 - x)\cos \pi x\,dx + \int_1^2 {(x - 1)\cos \pi x\,dx} } } \right]$$

$$ = {\pi ^2}\left[ {\int_0^1 {\cos \pi x\,dx - \int_0^1 {x\cos \pi x\,dx + \int_1^2 {x\cos \pi x\,dx - \int_1^2 {\cos \pi x\,dx} } } } } \right]$$

$$ = {\pi ^2}\left[ {{1 \over \pi }\left[ {\sin \pi x} \right]_0^1 - \int_0^1 {x\cos \pi x\,dx + \int_1^2 {x\cos \pi x\,dx - {1 \over \pi }\left[ {\sin \pi x} \right]_1^2} } } \right]$$

$$ = {\pi ^2}\left[ {0 - \int_0^1 {x\cos \pi x\,dx + \int_1^2 {x\cos \pi x\,dx - 0} } } \right]$$

$$ = {\pi ^2}\left[ { - \left[ {x{{\sin \pi x} \over \pi } + {1 \over {{\pi ^2}}}\cos \pi x} \right]_0^1 + \left[ {x{{\sin \pi x} \over \pi } + {1 \over {{\pi ^2}}}\cos \pi x} \right]_1^2} \right]$$

$$\left[ {\mathrm{As}\,\int {x\cos \pi x\,dx = x\,.\,\int {\cos \pi x - \int {\left( {1\,.\,{{\sin \pi x} \over \pi }} \right)dx = x\,.\,{{\sin \pi x} \over \pi } + {1 \over {{\pi ^2}}}\cos \pi x + c} } } } \right]$$

$$ = {\pi ^2}\left[ { - \left[ {\left( {1\,.\,{{\sin \pi } \over \pi } + {1 \over {{\pi ^2}}}\,.\,\cos \pi } \right) - \left( {0 + {1 \over {{\pi ^2}}}\,.\,\cos 0} \right)} \right] + \left[ {\left( {2\,.\,{{\sin 2\pi } \over \pi } + {1 \over {{\pi ^2}}}\cos 2\pi } \right) - \left( {1\,.\,{{\sin \pi } \over \pi } + {1 \over {{\pi ^2}}}\cos \pi } \right)} \right]} \right]$$

$$ = {\pi ^2}\left[ { - \left\{ {\left( { - {1 \over {{\pi ^2}}}} \right) - \left( {{1 \over {{\pi ^2}}}} \right)} \right\} + \left( {\left( { + {1 \over {{\pi ^2}}}} \right) - \left( { - {1 \over {{\pi ^2}}}} \right)} \right.} \right]$$

$$ = {\pi ^2}\left[ { - \left( { - {2 \over {{\pi ^2}}}} \right) + {2 \over {{\pi ^2}}}} \right]$$

$$ = {\pi ^2}\left[ {{2 \over {{\pi ^2}}} + {2 \over {{\pi ^2}}}} \right]$$

$$ = {\pi ^2} \times {4 \over {{\pi ^2}}}$$

$$ = 4$$

</details>

---

### Q195. (JEE MAIN 2022 · medium)

$$\mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 1}^n {{r \over {2{r^2} - 7rn + 6{n^2}}}} $$ is equal to :

A. $${\log _e}\left( {{{\sqrt 3 } \over 2}} \right)$$
B. $${\log _e}\left( {{{3\sqrt 3 } \over 4}} \right)$$
C. $${\log _e}\left( {{{27} \over 4}} \right)$$
D. $${\log _e}\left( {{4 \over 3}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \alpha } \sum\limits_{r = 1}^n {{r \over {2{r^2} - 7rn + 6{n^2}}}} $$

$$ = \mathop {\lim }\limits_{n \to \alpha } {1 \over n}\sum\limits_{r = 1}^n {{{\left( {{r \over n}} \right)} \over {2{{\left( {{r \over n}} \right)}^2} - 7\left( {{r \over n}} \right) + 6}}} $$

$$ = \int_a^b {f(x)dx} $$

$$a = \mathop {\lim }\limits_{n \to \alpha } \left( {{1 \over n}} \right) = 0$$

$$b = \mathop {\lim }\limits_{n \to \alpha } \left( {{n \over n}} \right) = 1$$

and $${r \over n} \to x$$

$$ = \int_0^1 {{x \over {2{x^2} - 7x + 6}}dx} $$

$$ = \int_0^1 {{x \over {2{x^2} - 3x - 4x + 6}}dx} $$

$$ = \int_0^1 {{x \over {(2x - 3)(x - 2)}}dx} $$

$$ = \int_0^1 {\left[ {{A \over {(2x - 3)}} + {B \over {(x - 2)}}} \right]dx} $$

$$ = \int_0^1 {\left( {{{ - 3} \over {2x - 3}} + {2 \over {x - 2}}} \right)dx} $$

$$ = \left[ { - {{3\log |2x - 3|} \over 2} + 2\log |x - 2|} \right]_0^1$$

$$ =  - {3 \over 2}\left[ {\log ( - 1) - \log ( - 3)} \right] + 2\left[ {\log ( - 1) - \log ( - 2)} \right]$$

$$ =  - {3 \over 2}\log \left( {{1 \over 3}} \right) + 2\log \left( {{1 \over 2}} \right)$$

$$ =  + {3 \over 2}\log 3 - 2\log 2$$

$$ = \log \sqrt {{3^3}}  - \log 4$$

$$ = \log {{\sqrt {{3^2} \times 3} } \over 4}$$

$$ = \log {{3\sqrt 3 } \over 4}$$

</details>

---

### Q196. (JEE MAIN 2022 · medium)

Let f be a real valued continuous function on [0, 1] and $$f(x) = x + \int\limits_0^1 {(x - t)f(t)dt} $$.

Then, which of the following points (x, y) lies on the curve y = f(x) ?

A. (2, 4)
B. (1, 2)
C. (4, 17)
D. (6, 8)

**Answer:** D

<details><summary>Solution</summary>

Given,

$$f(x) = x + \int_0^1 {(x - t)f(t)dt} $$

$$ = x + x\int_0^1 {f(t)dt - \int_0^1 {tf(t)dt} } $$

$$ = x\left( {1 + \int_0^1 {f(t)dt} } \right) - \int_0^1 {tf(t)dt} $$

Now,

let $$A = 1 + \int_0^1 {f(t)dt} $$

and $$B = \int_0^1 {tf(t)dt} $$

$$\therefore$$ $$f(x) = Ax - B$$

$$ \Rightarrow f(t) = At - B$$

So, $$A = 1 + \int_0^1 {f(t)dt} $$

$$ = 1 + \int_0^1 {(At - B)dt} $$

$$ = 1 + \left[ {{{A{t^2}} \over 2} - Bt} \right]_0^1$$

$$ = 1 + {A \over 2} - B$$

$$ \Rightarrow {A \over 2} = 1 - B$$ ...... (1)

$$B = \int_0^1 {tf(t)dt} $$

$$ = \int_0^1 {t(At - B)dt} $$

$$ = \int_0^1 {(A{t^2} - Bt)dt} $$

$$ = \left[ {{{A{t^3}} \over 3} - {{B{t^2}} \over 2}} \right]_0^1$$

$$ = {A \over 3} - {B \over 2}$$

$$ \Rightarrow {{3B} \over 2} = {A \over 3}$$ ....... (2)

Solving equation (1) and (2) we get,

$$A = {{18} \over {13}}$$ and $$B = {4 \over {13}}$$

$$\therefore$$ $$f(x) = {{18} \over {13}}x - {4 \over {13}}$$

By checking all the options you can see when x = 6 we get

$$y = f(x) = {{18} \over {13}} \times 6 - {4 \over {13}}$$

$$ = {{108 - 4} \over {13}} = 8$$

$$\therefore$$ Point (6, 8) lies on the curve.

</details>

---

### Q197. (JEE MAIN 2022 · hard)

If $$\int\limits_0^2 {\left( {\sqrt {2x}  - \sqrt {2x - {x^2}} } \right)dx = \int\limits_0^1 {\left( {1 - \sqrt {1 - {y^2}}  - {{{y^2}} \over 2}} \right)dy + \int\limits_1^2 {\left( {2 - {{{y^2}} \over 2}} \right)dy + I} } } $$, then I equals

A. $$\int\limits_0^1 {\left( {1 + \sqrt {1 - {y^2}} } \right)dy} $$
B. $$\int\limits_0^1 {\left( {{{{y^2}} \over 2} - \sqrt {1 - {y^2}}  + 1} \right)dy} $$
C. $$\int\limits_0^1 {\left( {1 - \sqrt {1 - {y^2}} } \right)dy} $$
D. $$\int\limits_0^1 {\left( {{{{y^2}} \over 2} + \sqrt {1 - {y^2}}  + 1} \right)dy} $$

**Answer:** C

<details><summary>Solution</summary>

Given,

$$\int_0^2 {\left( {\sqrt {2x}  - \sqrt {2x - {x^2}} } \right)dx = \int_0^1 {\left( {1 - \sqrt {1 - {y^2}}  - {{{y^2}} \over 2}} \right)dy + \int_1^2 {\left( {2 - {{{y^2}} \over 2}} \right)dy + I} } } $$

Now,

$$L.H.S. = \int_0^2 {\left( {\sqrt {2x}  - \sqrt {2x - {x^2}} } \right)dx} $$

$$ = \sqrt 2 \int_0^2 {{x^{1/2}}dx - \int_0^2 {\sqrt { - ({x^2} - 2x)} dx} } $$

$$ = \sqrt 2 \left[ {{{{x^{3/2}}} \over {{3 \over 2}}}} \right]_0^2 - \int_0^2 {\sqrt { - \left[ {{{(x - 1)}^2} - 1} \right]} dx} $$

$$ = \sqrt 2  \times {2 \over 3}\left[ {{2^{{3 \over 2}}}} \right] - \int_0^2 {\sqrt {1 - {{(x - 1)}^2}} dx} $$

[We know,

$$\sqrt {{a^2} - {x^2}}  = {x \over 2}\sqrt {{a^2} - {x^2}}  + {{{a^2}} \over 2}{\sin ^{ - 1}}\left( {{x \over a}} \right) + C$$]

$$ = {{2\sqrt 2  \times 2\sqrt 2 } \over 3} - \left[ {{{x - 1} \over 2}\sqrt {1 - {{(x - 1)}^2}}  + {1 \over 2}{{\sin }^{ - 1}}\left( {{{x - 1} \over 1}} \right)} \right]_0^2$$

$$ = {8 \over 3} - \left[ {{1 \over 2}\sqrt {1 - 1}  + {1 \over 2}{{\sin }^{ - 1}}(1) - \left( {\left( {{1 \over 2}} \right)\sqrt {1 - 1}  + {1 \over 2}{{\sin }^{ - 1}}( - 1)} \right)} \right]$$

$$ = {8 \over 3} - {1 \over 2}{\sin ^{ - 1}}\left( {\sin {\pi  \over 2}} \right) + {1 \over 2}{\sin ^{ - 1}}\left( {\sin {{3\pi } \over 2}} \right)$$

$$ = {8 \over 3} - {1 \over 2}\,.\,{\pi  \over 2} + {1 \over 2}\,.\,{{3\pi } \over 2}$$

$$ = {8 \over 3} - {\pi  \over 4} + {{3\pi } \over 4}$$

$$ = {8 \over 3} - {{2\pi } \over 4}$$

$$ = {8 \over 3} - {\pi  \over 2}$$

Now in R.H.S.,

$$\int_0^1 {\left( {1 - \sqrt {1 - {y^2}}  - {{{y^2}} \over 2}} \right)dy} $$

$$ = \int_0^1 {dy - \int_0^1 {\sqrt {1 - {y^2}}  - \int_0^1 {{{{y^2}} \over 2}dy} } } $$

$$ = \left[ y \right]_0^1 - \left[ {{y \over 2}\sqrt {1 - {y^2}}  + {1 \over 2}{{\sin }^{ - 1}}\left( {{y \over 1}} \right)} \right]_0^1 - \left[ {{{{y^3}} \over 6}} \right]_0^1$$

$$ = 1 - \left[ {\left( {{1 \over 2}\sqrt {1 - 0}  + {1 \over 2}{{\sin }^{ - 1}}(1)} \right) - \left( {0 + {{\sin }^{ - 1}}(0)} \right)} \right] - {1 \over 6}$$

$$ = 1 - {1 \over 2}{\sin ^{ - 1}}\left( {\sin {\pi  \over 2}} \right) - {1 \over 6}$$

$$ = 1 - {1 \over 2} \times {\pi  \over 2} - {1 \over 6}$$

$$ = {5 \over 6} - {\pi  \over 4}$$

Now,

$$\int_1^2 {\left( {2 - {{{y^2}} \over 2}} \right)dy} $$

$$ = \left[ {2y - {{{y^3}} \over 6}} \right]_1^2$$

$$ = \left[ {\left( {4 - {8 \over 6}} \right) - \left( {2 - {1 \over 6}} \right)} \right]$$

$$ = 4 - {8 \over 6} - 2 + {1 \over 6}$$

$$ = 2 - {7 \over 6}$$

$$ = {5 \over 6}$$

$$\therefore$$ $$R.H.S. = {5 \over 6} - {\pi  \over 4} + {5 \over 6} + I$$

As $$L.H.S. = R.H.S.$$

$$ \Rightarrow {8 \over 3} - {\pi  \over 2} = {{10} \over 6} - {\pi  \over 4} + I$$

$$ \Rightarrow {{10} \over 6} - {8 \over 3} + I =  - {\pi  \over 2} + {\pi  \over 4}$$

$$ \Rightarrow {{ - 6} \over 6} + I =  - {\pi  \over 4}$$

$$ \Rightarrow I = 1 - {\pi  \over 4}$$

From option (c)

$$\int_0^1 {(1 - \sqrt {1 - {y^2}} )dy} $$

$$ = \left[ y \right]_0^1 - \int_0^1 {(\sqrt {1 - {y^2}} )dy} $$

$$ = 1 - \left[ {{y \over 2}\sqrt {1 - {y^2}}  + {1 \over 2}{{\sin }^{ - 1}}\left( {{y \over 1}} \right)} \right]_0^1$$

$$ = 1 - \left[ {{1 \over 2}\sqrt {1 - 1}  + {1 \over 2}{{\sin }^{ - 1}}(1) - \left( {0 + {1 \over 2}{{\sin }^{ - 1}}(0)} \right)} \right]$$

$$ = 1 - \left[ {{1 \over 2} \times {\pi  \over 2} - 0} \right]$$

$$ = 1 - {\pi  \over 4} = I$$

$$\therefore$$ Option (c) is the right answer.

Note :

There is no way to guess which option is correct. You have to check all the options to see which give value equal to I.

</details>

---

### Q198. (JEE MAIN 2022 · hard)

Let $$f:R \to R$$ be a function defined by :

$$f(x) = \left\{ {\matrix{
   {\max \,\{ {t^3} - 3t\} \,t \le x} & ; & {x \le 2}  \cr 
   {{x^2} + 2x - 6} & ; & {2  5}  \cr 

 } } \right.$$

where [t] is the greatest integer less than or equal to t. Let m be the number of points where f is not differentiable and $$I = \int\limits_{ - 2}^2 {f(x)\,dx} $$. Then the ordered pair (m, I) is equal to :

A. $$\left( {3,\,{{27} \over 4}} \right)$$
B. $$\left( {3,\,{{23} \over 4}} \right)$$
C. $$\left( {4,\,{{27} \over 4}} \right)$$
D. $$\left( {4,\,{{23} \over 4}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$
\left\{\begin{array}{l}
f(x)=x^3-3 x, x \leq-1 \\\\
2,-1 5
\end{array}\right.
$$

 Clearly $\mathrm{f}(\mathrm{x})$ is not differentiable at

$$
\begin{aligned}
& x=2,3,4,5 \Rightarrow m=4 \\\\
& I=\int_{-2}^{-1}\left(x^3-3 x\right) d x+\int_{-1}^2 2 \cdot d x=\frac{27}{4}
\end{aligned}
$$

</details>

---

### Q199. (JEE MAIN 2022 · medium)

$$\int_0^5 {\cos \left( {\pi \left( {x - \left[ {{x \over 2}} \right]} \right)} \right)dx} $$,

where [t] denotes greatest integer less than or equal to t, is equal to:

A. $$-$$3
B. $$-$$2
C. 2
D. 0

**Answer:** D

<details><summary>Solution</summary>

We know,

$$\left[ {{x \over 2}} \right]$$ is discontinuous at 1, 2, 3, 4 ........

$$\therefore$$ [ x ] is discontinuous at 2, 4, 6, 8 .....

In between 0 to 5 it is discontinuous at 2 and 4.

Break the integration into 3 parts

(1) 0 to 2

(2) 2 to 4

(3) 4 to 5

$$\therefore$$ $$\int\limits_0^5 {\cos \left( {\pi \left( {x - \left[ {{x \over 2}} \right]} \right)} \right)dx} $$

$$ = \int\limits_0^2 {\cos \left( {\pi (x - 0)} \right)dx + \int\limits_2^4 {\cos \left( {\pi (x - 1)} \right)dx + \int\limits_4^5 {\cos \left( {\pi (x - 2)} \right)dx} } } $$

$$ = \int\limits_0^2 {\cos \pi x\,dx + \int\limits_2^4 {\cos (\pi x - \pi )dx + \int\limits_4^5 {\cos (\pi x - 2\pi )dx} } } $$

$$ = \int\limits_0^2 {\cos \pi dx - \int\limits_2^4 {\cos \pi x\,dx + \int\limits_4^5 {\cos \pi x\,dx} } } $$

$$ = \left[ {{{\sin \pi x} \over \pi }} \right]_0^2 - \left[ {{{\sin \pi x} \over \pi }} \right]_2^4 + \left[ {{{\sin \pi x} \over \pi }} \right]_4^5$$

$$ = 0 - 0 + 0$$

$$ = 0$$

</details>

---

### Q200. (JEE MAIN 2022 · medium)

Let f : R $$\to$$ R be a differentiable function such that $$f\left( {{\pi  \over 4}} \right) = \sqrt 2 ,\,f\left( {{\pi  \over 2}} \right) = 0$$ and $$f'\left( {{\pi  \over 2}} \right) = 1$$ and 

let $$g(x) = \int_x^{\pi /4} {(f'(t)\sec t + \tan t\sec t\,f(t))\,dt} $$ for $$x \in \left[ {{\pi  \over 4},{\pi  \over 2}} \right)$$. Then $$\mathop {\lim }\limits_{x \to {{\left( {{\pi  \over 2}} \right)}^ - }} g(x)$$ is equal to :

A. 2
B. 3
C. 4
D. $$-$$3

**Answer:** B

<details><summary>Solution</summary>

Given : $f\left(\frac{\pi}{4}\right)=\sqrt{2}, f\left(\frac{\pi}{2}\right)=0$ and $f^{\prime}\left(\frac{\pi}{2}\right)=1$

$$
\begin{aligned}
&g(x)=\int_{x}^{\frac{\pi}{4}}\left(f^{\prime}(t) \sec t+\tan t \sec t f(t)\right) d t \\\\
&=[\sec t+f(t)]_{x}^{\frac{\pi}{4}}=2-\sec x f(x)
\end{aligned}
$$

Now, $\lim \limits_{x \rightarrow \frac{\pi^{-}}{2}} g(x)=\lim \limits_{h \rightarrow 0} g\left(\frac{\pi}{2}-h\right)$

$$
=\lim \limits_{h \rightarrow 0} 2-(\operatorname{cosec} h) f\left(\frac{\pi}{2}-h\right)
$$

$=\lim \limits_{h \rightarrow 0}\left[2-\frac{f\left(\frac{\pi}{2}-h\right)}{\sin h}\right]$

$=\lim \limits_{h \rightarrow 0}\left[2+\frac{f^{\prime}\left(\frac{\pi}{2}-h\right)}{\cos h}\right]$

$$
=3
$$

</details>

---

### Q201. (JEE MAIN 2022 · medium)

Let f : R $$\to$$ R be a continuous function satisfying f(x) + f(x  + k) = n, for all x $$\in$$ R where k > 0 and n is a positive integer. If $${I_1} = \int\limits_0^{4nk} {f(x)dx} $$ and $${I_2} = \int\limits_{ - k}^{3k} {f(x)dx} $$, then :

A. $${I_1} + 2{I_2} = 4nk$$
B. $${I_1} + 2{I_2} = 2nk$$
C. $${I_1} + n{I_2} = 4{n^2}k$$
D. $${I_1} + n{I_2} = 6{n^2}k$$

**Answer:** C

<details><summary>Solution</summary>

$f: R \rightarrow R$ and $f(x)+f(x+k)=n \quad \forall x \in R$

$$
\begin{aligned}
&x \rightarrow x+k \\\\
&f(x+k)+f(x+2 k)=n \\\\
&\therefore \quad f(x+2 k)=f(x)
\end{aligned}
$$

So, period of $f(x)$ is $2 k$

$$
\begin{aligned}
&\text { Now, } I_{1}=\int_{0}^{4 n k} f(x) d x = 2 n \int_{0}^{2 k} f(x) d x \\\\
&=2 n\left[\int_{0}^{k} f(x) d x+\int_{k}^{2 k} f(x) d x\right] \\\\
&x=t+k \Rightarrow d x=d t \text { (in second integral) } \\\\
&=2 n\left[\int_{0}^{k} f(x) d x+\int_{0}^{k} f(t+k) d t\right] \\\\
&=2 n^{2} k
\end{aligned}
$$

Now, $I_2=\int_{-k}^{3 k} f(x) d x=2 \int_{0}^{2 k} f(x) d x$

$$
I_{2}=2(n k)
$$

$\therefore \quad l_{1}+n l_{2}=4 n^{2} k$

</details>

---

### Q202. (JEE MAIN 2022 · hard)

Let [t] denote the greatest integer less than or equal to t. Then, the value of the integral $$\int\limits_0^1 {[ - 8{x^2} + 6x - 1]dx} $$ is equal to :

A. $$-$$1
B. $${{ - 5} \over 4}$$
C. $${{\sqrt {17}  - 13} \over 8}$$
D. $${{\sqrt {17}  - 16} \over 8}$$

**Answer:** C

<details><summary>Solution</summary>

$\int_{0}^{1}\left[-8 x^{2}+6 x-1\right] d x$

![](https://app-content.cdn.examgoal.net/image/1lc8eip72/1a7f4845-0be6-46f8-ac5d-62ddcb930a44/438942e0-8717-11ed-b3ec-0bde88094e1e/file-1lc8eip73.png)

$=\int_{0}^{\frac{1}{4}}(-1) d x+\int_{\frac{1}{4}}^{\frac{3}{4}} 0 d x+\int_{\frac{1}{2}}^{\frac{3}{4}}-1 d x+\int_{\frac{3}{4}}^{8}-2 d x+\int_{\frac{3+\sqrt{17}}{8}}^{1}-3 d x$

 $=-\frac{1}{4}-\frac{1}{4}-2\left(\frac{3+\sqrt{17}}{8}-\frac{3}{4}\right)-3\left(1-\frac{3+\sqrt{17}}{8}\right)$

 $=\frac{\sqrt{17}-13}{8}$

</details>

---

### Q203. (JEE MAIN 2022 · medium)

If m and n respectively are the number of local maximum and local minimum points of the function $$f(x) = \int\limits_0^{{x^2}} {{{{t^2} - 5t + 4} \over {2 + {e^t}}}dt} $$, then the ordered pair (m, n) is equal to

A. (3, 2)
B. (2, 3)
C. (2, 2)
D. (3, 4)

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = \int_0^{{x^2}} {{{{t^2} - 5t + 4} \over {2 + {e^t}}}dt} $$

$$f'(x) = 2x\left( {{{{x^4} - 5{x^2} + 4} \over {2 + {e^{{x^2}}}}}} \right) = 0$$

$$x = 0$$, or $$({x^2} - 4)({x^2} - 1) = 0$$

$$x = 0,$$ $$x =  \pm 2,\, \pm 1$$

Now, $$f'(x) = {{2x(x + 1)(x - 1)(x + 2)(x - 2)} \over {\left( {{e^{{x^2}}} + 2} \right)}}$$

f'(x) changes sign from positive to negative at x = $$-$$1, 1 So, number of local maximum points = 2

f'(x) changes sign from negative to positive at x = $$-$$2, 0, 2 So, number of local minimum points = 3

$$\therefore$$ m = 2, n = 3

</details>

---

### Q204. (JEE MAIN 2022 · medium)

Let f be a differentiable function in $$\left( {0,{\pi  \over 2}} \right)$$. If $$\int\limits_{\cos x}^1 {{t^2}\,f(t)dt = {{\sin }^3}x + \cos x} $$, then $${1 \over {\sqrt 3 }}f'\left( {{1 \over {\sqrt 3 }}} \right)$$ is equal to

A. $$6 - 9\sqrt 2 $$
B. $$6 - {9 \over {\sqrt 2 }}$$
C. $${9 \over 2} - 6\sqrt 2 $$
D. $${9 \over {\sqrt 2 }} - 6$$

**Answer:** B

<details><summary>Solution</summary>

$$\int\limits_{\cos x}^1 {{t^2}f(t)dt = {{\sin }^3}x + \cos x} $$

$$ \Rightarrow \sin x{\cos ^2}x\,f(\cos x) = 3{\sin ^2}x\cos x - \sin x$$

$$ \Rightarrow f(\cos x) = 3\tan x - {\sec ^2}x$$

$$ \Rightarrow f'(\cos x).\,( - \sin x) = 3{\sec ^2}x - 2{\sec ^2}x\tan x$$

![](https://app-content.cdn.examgoal.net/image/1l5p7dl91/1ede20b3-057f-48f6-b08a-8900a3a65cc1/24ed3050-05bf-11ed-8617-d71e6444d1a0/file-1l5p7dl92.png)

Put $$\cos x = {1 \over {\sqrt 3 }}$$,

$$\therefore$$ $$f'\left( {{1 \over {\sqrt 3 }}} \right)\left( { - {{\sqrt 2 } \over {\sqrt 3 }}} \right) = 9 - 6\sqrt 2 $$

$${1 \over {\sqrt 3 }}f'\left( {{1 \over {\sqrt 3 }}} \right) = 6 - {9 \over {\sqrt 2 }}$$

</details>

---

### Q205. (JEE MAIN 2022 · hard)

The integral $$\int\limits_0^1 {{1 \over {{7^{\left[ {{1 \over x}} \right]}}}}dx} $$, where [ . ] denotes the greatest integer function, is equal to

A. $$1 + 6{\log _e}\left( {{6 \over 7}} \right)$$
B. $$1 - 6{\log _e}\left( {{6 \over 7}} \right)$$
C. $${\log _e}\left( {{7 \over 6}} \right)$$
D. $$1 - 7{\log _e}\left( {{6 \over 7}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$$\int_0^1 {{1 \over {{7^{\left[ {{1 \over x}} \right]}}}}dx} $$, let $${1 \over x} = t$$

$${{ - 1} \over {{x^2}}}dx = dt$$

$$ = \int_\infty ^1 {{1 \over { - {t^2}{7^{[t]}}}}dt = \int_1^\infty  {{1 \over {{t^2}{7^{[t]}}}}dt} } $$

$$ = \int_1^2 {{1 \over {7{t^2}}}dt + \int_2^3 {{1 \over {{7^2}{t^2}}}dt + \,\,....} } $$

$$ = {1 \over 7}\left[ { - {1 \over t}} \right]_1^2 + {1 \over {{7^2}}}\left[ {{{ - 1} \over t}} \right]_2^3 + {1 \over {{7^3}}}\left[ { - {1 \over t}} \right]_2^3 + \,\,....$$

$$ = \sum\limits_{n = 1}^\infty  {{1 \over {{7^n}}}\left( {{1 \over n} - {1 \over {n + 1}}} \right)} $$

$$ = \sum\limits_{n = 1}^\infty  {{{{{\left( {{1 \over 7}} \right)}^n}} \over n} - 7\sum\limits_{n = 1}^\infty  {{{{{\left( {{1 \over 7}} \right)}^{n + 1}}} \over {n + 1}}} } $$

$$ =  - \log \left( {1 - {1 \over 7}} \right) + 7\log \left( {1 - {1 \over 7}} \right) + 1$$

$$ = 1 + 6\log {6 \over 7}$$

</details>

---

### Q206. (JEE MAIN 2022 · medium)

The value of the integral 

$$\int\limits_{ - 2}^2 {{{|{x^3} + x|} \over {({e^{x|x|}} + 1)}}dx} $$ is equal to :

A. 5e^{2}
B. 3e^{$$-$$2}
C. 4
D. 6

**Answer:** D

<details><summary>Solution</summary>

$$I = \int\limits_{ - 2}^2 {{{|{x^3} + x|} \over {{e^{x|x|}} + 1}}dx} $$ ..... (i)

$$I = \int\limits_{ - 2}^2 {{{|{x^3} + x|} \over {{e^{ - x|x|}} + 1}}dx} $$ ..... (ii)

$$2I = \int\limits_{ - 2}^2 {|{x^3} + x|dx} $$

$$2I =2 \int\limits_0^2 {({x^3} + x)dx} $$

$$I = \int\limits_0^2 {({x^3} + x)dx} $$

$$ = \left. {{{{x^4}} \over 4} + {{{x^2}} \over 2}} \right]_0^2$$

$$ = \left( {{{16} \over 4} + {4 \over 2}} \right) - 0$$

$$ = 4 + 2 = 6$$

</details>

---

### Q207. (JEE MAIN 2022 · medium)

If $${b_n} = \int_0^{{\pi  \over 2}} {{{{{\cos }^2}nx} \over {\sin x}}dx,\,n \in N} $$, then

A. $${b_3} - {b_2},\,{b_4} - {b_3},\,{b_5} - {b_4}$$ are in A.P. with common difference $$-$$2
B. $${1 \over {{b_3} - {b_2}}},{1 \over {{b_4} - {b_3}}},{1 \over {{b_5} - {b_4}}}$$ are in an A.P. with common difference 2
C. $${b_3} - {b_2},\,{b_4} - {b_3},\,{b_5} - {b_4}$$ are in a G.P.
D. $${1 \over {{b_3} - {b_2}}},{1 \over {{b_4} - {b_3}}},{1 \over {{b_5} - {b_4}}}$$ are in an A.P. with common difference $$-$$2

**Answer:** D

<details><summary>Solution</summary>

$${b_n} - {b_{n - 1}} = \int_0^{{\pi  \over 2}} {{{{{\cos }^2}nx - {{\cos }^2}(n - 1)x} \over {\sin x}}dx} $$

$$ = \int_0^{{\pi  \over 2}} {{{ - \sin (2n - 1)x\,.\,\sin x} \over {\sin x}}dx} $$

$$ = \left. {{{\cos (2n - 1)x} \over {2n - 1}}} \right|_0^{\pi /2} =  - {1 \over {2n - 1}}$$

So, $${b_3} - {b_2}$$, $${b_4} - {b_3}$$, $${b_5} - {b_4}$$ are in H.P.

$$ \Rightarrow {1 \over {{b_3} - {b_2}}},\,{1 \over {{b_4} - {b_3}}},\,{1 \over {{b_5} - {b_4}}}$$ are in A.P. with common difference $$-$$2.

</details>

---

### Q208. (JEE MAIN 2022 · medium)

The value of $$\int\limits_0^\pi  {{{{e^{\cos x}}\sin x} \over {(1 + {{\cos }^2}x)({e^{\cos x}} + {e^{ - \cos x}})}}dx} $$ is equal to:

A. $${{{\pi ^2}} \over 4}$$
B. $${{{\pi ^2}} \over 2}$$
C. $${\pi  \over 4}$$
D. $${\pi  \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

$$\int\limits_0^\pi  {{{{e^{\cos x}}\sin x} \over {\left( {1 + {{\cos }^2}x} \right)\left( {{e^{\cos x}} + {e^{ - \cos x}}} \right)}}dx} $$

Let $$\cos x = t$$

$$\sin xdx = dt$$

$$ = \int\limits_1^{ - 1} {{{ - {e^t}dt} \over {\left( {1 + {t^2}} \right)\left( {{e^t} + {e^{ - t}}} \right)}}} $$

$$I = \int\limits_{ - 1}^1 {{{{e^t}} \over {\left( {1 + {t^2}} \right)\left( {{e^t} + {e^{ - t}}} \right)}}dt} $$ ...... (i)

$$I = \int\limits_{ - 1}^1 {{{{e^{ - t}}} \over {\left( {1 + {t^2}} \right)\left( {{e^{ - t}} + {e^t}} \right)}}dt} $$ .... (ii)

Adding (i) and (ii)

$$2I = \int\limits_{ - 1}^1 {{{dt} \over {1 + {t^2}}}} $$

$$2I = \left. {{{\tan }^{ - t}}} \right|_{ - 1}^1$$

$$2I = {\pi  \over 4} - \left( { - {\pi  \over 4}} \right)$$

$$2I = {\pi  \over 2}$$

$$I = {\pi  \over 4}$$

</details>

---

### Q209. (JEE MAIN 2022 · medium)

The value of the integral 

$$\int\limits_{ - \pi /2}^{\pi /2} {{{dx} \over {(1 + {e^x})({{\sin }^6}x + {{\cos }^6}x)}}} $$ is equal to

A. 2$$\pi$$
B. 0
C. $$\pi$$
D. $${\pi  \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

$$I = \int\limits_{{{ - \pi } \over 2}}^{{\pi  \over 2}} {{{dx} \over {(1 + {e^x})({{\sin }^6}x + {{\cos }^6}x)}}} $$ ...... (i)

$$I = \int\limits_{{{ - \pi } \over 2}}^{{\pi  \over 2}} {{{dx} \over {(1 + {e^{ - x}})(si{n^6}x + {{\cos }^6}x)}}} $$ ..... (ii)

(i) and (ii)

From equation (i) & (ii)

$$2I = \int\limits_{{{ - \pi } \over 2}}^{{\pi  \over 2}} {{{dx} \over {{{\sin }^6}x + {{\cos }^6}x}}} $$

$$ \Rightarrow I = \int\limits_0^{{\pi  \over 2}} {{{dx} \over {{{\sin }^6}x + {{\cos }^6}x}} = \int\limits_0^{{\pi  \over 2}} {{{dx} \over {1 - {3 \over 4}{{\sin }^2}2x}}} } $$

$$ \Rightarrow I = \int\limits_0^{{\pi  \over 2}} {{{4{{\sec }^2}2xdx} \over {4 + {{\tan }^2}2x}} = 2\int\limits_0^{{\pi  \over 4}} {{{4{{\sec }^2}2x} \over {4 + {{\tan }^2}2x}}dx} } $$

when x = 0, t = 0

Now, $$\tan 2x = t$$

when $$x = {\pi  \over 4},\,\,t \to \infty $$

$$2{\sec ^2}2x\,dx = dt$$

$$\therefore$$ $$I = 2\int\limits_0^\infty  {{{2dt} \over {4 + {t^2}}} = 2\left( {{{\tan }^{ - 1}}{t \over 2}} \right)_0^\infty } $$

$$ = 2{\pi  \over 2} = \pi $$

</details>

---

### Q210. (JEE MAIN 2022 · hard)

$$\mathop {\lim }\limits_{n \to \infty } \left( {{{{n^2}} \over {({n^2} + 1)(n + 1)}} + {{{n^2}} \over {({n^2} + 4)(n + 2)}} + {{{n^2}} \over {({n^2} + 9)(n + 3)}} + \,\,....\,\, + \,\,{{{n^2}} \over {({n^2} + {n^2})(n + n)}}} \right)$$ is equal to :

A. $${\pi  \over 8} + {1 \over 4}{\log _e}2$$
B. $${\pi  \over 4} + {1 \over 8}{\log _e}2$$
C. $${\pi  \over 4} - {1 \over 8}{\log _e}2$$
D. $${\pi  \over 8} + {\log _e}\sqrt 2 $$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } \left( {{{{n^2}} \over {({n^2} + 1)(n + 1)}} + {{{n^2}} \over {({n^2} + 4)(n + 2)}} + \,\,...\,\, + \,\,{{{n^2}} \over {({n^2} + {n^2})(n + n)}}} \right)$$

$$ = \mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 1}^n {{{{n^2}} \over {({n^2} + {r^2})(n + r)}}} $$

$$ = \mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 1}^n {{1 \over n}{1 \over {\left[ {1 + {{\left( {{r \over n}} \right)}^2}} \right]\left[ {1 + \left( {{r \over n}} \right)} \right]}}} $$

$$ = \int\limits_0^1 {{1 \over {(1 + {x^2})(1 + x)}}dx} $$

$$ = {1 \over 2}\int_0^1 {\left[ {{1 \over {1 + x}} - {{(x - 1)} \over {(1 + {x^2})}}} \right]dx} $$

$$ = {1 \over 2}\left[ {\ln (1 + x) - {1 \over 2}\ln \left( {1 + {x^2}} \right) + {{\tan }^{ - 1}}x} \right]_0^1$$

$$ = {1 \over 2}\left[ {{\pi  \over 4} + {1 \over 2}\ln 2} \right] = {\pi  \over 8} + {1 \over 4}\ln 2$$

</details>

---

### Q211. (JEE MAIN 2022 · medium)

The value of the integral $$\int\limits_{0}^{\frac{\pi}{2}} 60 \frac{\sin (6 x)}{\sin x} d x$$ is equal to _________.


**Answer:** 104

<details><summary>Solution</summary>

$$I = \int\limits_0^{{\pi  \over 2}} {60\,.\,{{\sin 6x} \over {\sin x}}dx} $$

$$ = 60\,.\,2\int\limits_0^{{\pi  \over 2}} {(3 - 4{{\sin }^2}x)(4{{\cos }^2}x - 3)\cos x\,dx} $$

$$ = 120\int\limits_0^{{\pi  \over 2}} {(3 - 4{{\sin }^2}x)(1 - 4{{\sin }^2}x)\cos x\,dx} $$

Let $$\sin x = t \Rightarrow \cos xdx = dt$$

$$ = 120\int\limits_0^1 {(3 - 4{t^2})(1 - 4{t^2})dt} $$

$$ = 120\int\limits_0^1 {(3 - 16{t^2} + 16{t^4})dt} $$

$$ = 120\left[ {3t - {{16{t^3}} \over 3} + {{16{t^5}} \over 5}} \right]_0^1$$

$$ = 104$$

</details>

---

### Q212. (JEE MAIN 2022 · hard)

If $$\int\limits_{0}^{\sqrt{3}} \frac{15 x^{3}}{\sqrt{1+x^{2}+\sqrt{\left(1+x^{2}\right)^{3}}}} \mathrm{~d} x=\alpha \sqrt{2}+\beta \sqrt{3}$$, where $$\alpha, \beta$$ are integers, then $$\alpha+\beta$$ is equal to __________.


**Answer:** 10

<details><summary>Solution</summary>

Put $$x = \tan \theta  \Rightarrow dx = {\sec ^2}\theta \,d\theta $$

$$ \Rightarrow I = \int\limits_0^{{\pi  \over 3}} {{{15{{\tan }^3}\theta \,.\,{{\sec }^2}\theta \,d\theta } \over {\sqrt {1 + {{\tan }^2}\theta  + \sqrt {{{\sec }^6}\theta } } }}} $$

$$ \Rightarrow I = \int\limits_0^{{\pi  \over 3}} {{{15{{\tan }^2}\theta {{\sec }^2}\theta \,d\theta } \over {\sec \theta \sqrt {1 + \sec \theta } }}} $$

$$ \Rightarrow I = \int\limits_0^{{\pi  \over 3}} {{{15({{\sec }^2}\theta  - 1)\sec \theta \tan \theta \,d\theta } \over {\left( {\sqrt {1 + \sec \theta } } \right)}}} $$

Now put $$1 + \sec \theta  = {t^2}$$

$$ \Rightarrow \sec \theta \tan \theta \,d\theta  = 2tdt$$

$$ \Rightarrow I = \int\limits_{\sqrt 2 }^{\sqrt 3 } {{{15\left( {{{({t^2} - 1)}^2} - 1} \right)2t\,dt} \over t}} $$

$$ \Rightarrow I = 30\int\limits_{\sqrt 2 }^{\sqrt 3 } {({t^4} - 2{t^2} + 1 - 1)\,dt} $$

$$ \Rightarrow I = 30\int\limits_{\sqrt 2 }^{\sqrt 3 } {({t^4} - 2{t^2})\,dt} $$

$$ \Rightarrow I = \left. {30\left( {{{{t^5}} \over 5} - {{2{t^3}} \over 3}} \right)} \right|_{\sqrt 2 }^{\sqrt 3 }$$

$$ = 30\left[ {\left( {{9 \over 5}\sqrt 3  - 2\sqrt 3 } \right) - \left( {{{4\sqrt 2 } \over 5} - {{4\sqrt 2 } \over 3}} \right)} \right]$$

$$ = \left( {54\sqrt 3  - 60\sqrt 3 } \right) - \left( {24\sqrt 2  - 40\sqrt 2 } \right)$$

$$ = 16\sqrt 2  - 6\sqrt 3 $$

$$\therefore$$ $$\alpha  = 16$$ and $$\beta  =  - 6$$

$$\alpha  + \beta  = 10.$$

</details>

---

### Q213. (JEE MAIN 2022 · hard)

Let $$f(x)=\min \{[x-1],[x-2], \ldots,[x-10]\}$$ where [t] denotes the greatest integer $$\leq \mathrm{t}$$. Then $$\int\limits_{0}^{10} f(x) \mathrm{d} x+\int\limits_{0}^{10}(f(x))^{2} \mathrm{~d} x+\int\limits_{0}^{10}|f(x)| \mathrm{d} x$$ is equal to ________________.


**Answer:** 385

<details><summary>Solution</summary>

$$\because$$ $$f(x) = \min \,\{ [x - 1],[x - 2],\,......,\,[x - 10]\}  = [x - 10]$$

Also $$|f(x)| = \left\{ {\matrix{
   { - f(x),} & {if\,x \le 10}  \cr 
   {f(x),} & {if\,x \ge 10}  \cr 

 } } \right.$$

$$\therefore$$ $$\int\limits_0^{10} {f(x)dx + \int\limits_0^{10} {{{(f(x))}^2}dx + \int\limits_0^{10} {( - f(x))dx} } } $$

$$ = \int\limits_0^{10} {{{(f(x))}^2}dx} $$

$$ = {10^2} + {9^2} + {8^2}\, + \,.....\, + \,{1^2}$$

$$ = {{10 \times 11 \times 21} \over 6} = 385$$

</details>

---

### Q214. (JEE MAIN 2022 · hard)

Let f be a differentiable function satisfying $$f(x)=\frac{2}{\sqrt{3}} \int\limits_{0}^{\sqrt{3}} f\left(\frac{\lambda^{2} x}{3}\right) \mathrm{d} \lambda, x>0$$ and $$f(1)=\sqrt{3}$$. If $$y=f(x)$$ passes through the point $$(\alpha, 6)$$, then $$\alpha$$ is equal to _____________.


**Answer:** 12

<details><summary>Solution</summary>

$$\because$$ $$f(x) = {2 \over {\sqrt 3 }}\int\limits_0^{\sqrt 3 } {f\left( {{{{\lambda ^2}x} \over 3}} \right)d\lambda ,\,x > 0} $$

On differentiating both sides w.r.t., x, we get

$$f'(x) = {2 \over {\sqrt 3 }}\int\limits_0^{\sqrt 3 } {{{{\lambda ^2}} \over 3}f'\left( {{{{\lambda ^2}x} \over 3}} \right)d\lambda } $$

$$f'(x) = {1 \over {\sqrt 3 }}\int\limits_0^{\sqrt 3 } {\lambda \,.\,{{2\lambda } \over 3}f'\left( {{{{\lambda ^2}x} \over 3}} \right)d\lambda } $$

$$\therefore$$ $$\sqrt 3 f'(x) = \left[ {{\lambda  \over x}\,.\,f\left( {{{{\lambda ^2}x} \over 3}} \right)} \right]_0^{\sqrt 3 } - \int\limits_0^{\sqrt 3 } {{1 \over x}f\left( {{{{\lambda ^2}x} \over 3}} \right)dx} $$

$$\sqrt 3 x\,f'(x) = \sqrt 3 f(x) - {{\sqrt 3 } \over 2}f(x)$$

$$xf'(x) = {{f(x)} \over 2}$$

On integrating we get : $$\ln y = {1 \over 2}\ln x + \ln c$$

$$\because$$ $$f(1) = \sqrt 3 $$ then $$c = \sqrt 3 $$

$$\therefore$$ ($$\alpha$$, 6) lies on

$$\therefore$$ $$y = \sqrt {3x} $$

$$\therefore$$ $$6 = \sqrt {3\alpha }  \Rightarrow \alpha  = 12$$.

</details>

---

### Q215. (JEE MAIN 2022 · medium)

If $$\mathrm{n}(2 \mathrm{n}+1) \int_{0}^{1}\left(1-x^{\mathrm{n}}\right)^{2 \mathrm{n}} \mathrm{d} x=1177 \int_{0}^{1}\left(1-x^{\mathrm{n}}\right)^{2 \mathrm{n}+1} \mathrm{~d} x$$, then $$\mathrm{n} \in \mathbf{N}$$ is equal to ______________.


**Answer:** 24

<details><summary>Solution</summary>

$$\int_0^1 {{{(1 - {x^n})}^{2n + 1}}dx = \int_0^1 {1\,.\,{{(1 - {x^n})}^{2n + 1}}dx} } $$

$$ = \left[ {{{(1 - {x^n})}^{2n + 1}}\,.\,x} \right]_0^1 - \int_0^1 {x\,.\,(2n + 1){{(1 - {x^n})}^{2n}}\,.\, - n{x^{n - 1}}dx} $$

$$ = n(2n + 1)\int_0^1 {(1 - (1 - {x^n})){{(1 - {x^n})}^{2n}}dx} $$

$$ = n(2n + 1)\int_0^1 {{{(1 - {x^n})}^{2n}}dx - n(2n + 1)\int_0^1 {{{(1 - {x^n})}^{2n + 1}}dx} } $$

$$(1 + n(2n + 1))\int_0^1 {{{(1 - {x^n})}^{2n + 1}}dx = n(2n + 1)\int_0^1 {{{(1 - {x^n})}^{2n}}dx} } $$

$$(2{n^2} + n + 1)\int_0^1 {{{(1 - {x^n})}^{2n + 1}}dx = 1177\int_0^1 {{{(1 - {x^n})}^{2n + 1}}dx} } $$

$$\therefore$$ $$2{n^2} + n + 1 = 1177$$

$$2{n^2} + n - 1176 = 0$$

$$\therefore$$ $$n = 24$$ or $$ - {{49} \over 2}$$

$$\therefore$$ $$n = 24$$

</details>

---

### Q216. (JEE MAIN 2022 · medium)

Let $$f$$ be a twice differentiable function on $$\mathbb{R}$$. If $$f^{\prime}(0)=4$$ and $$f(x) + \int\limits_0^x {(x - t)f'(t)dt = \left( {{e^{2x}} + {e^{ - 2x}}} \right)\cos 2x + {2 \over a}x} $$, then $$(2 a+1)^{5}\, a^{2}$$ is equal to _______________.


**Answer:** 8

<details><summary>Solution</summary>

$$
\begin{aligned}
\because f(x)+\int_0^x(x-t) f^{\prime}(t) d t & =\left(e^{2 x}+e^{-2 x}\right) \cos 2 x+\frac{2 x}{a} ~~...(i)
\end{aligned}
$$

Here $f(0)=2  \hspace{0.5cm} ...(ii)$

On differentiating equation (i) w.r.t. $x$ we get :

$$
\begin{aligned}
& f^{\prime}(x)+\int_0^x f^{\prime}(t) d t+x f^{\prime}(x)-x f^{\prime}(x) \\\\
& = 2\left(e^{2 x}-e^{-2 x}\right) \cos 2 x-2\left(e^{2 x}+e^{-2 x}\right) \sin 2 x+\frac{2}{a} \\\\
& \Rightarrow \quad f(x)+f(x)-f(0)\\\\
&=2\left(e^{2 x}-e^{-2 x}\right) \cos 2 x-2\left(e^{2 x}+e^{-2 x}\right) \sin 2 x+\frac{2}{a} \\\\
& \quad \text { Replace } x \text { by } 0 \text { we get }: \\\\
& \Rightarrow \quad 4=\frac{2}{a} \Rightarrow a=\frac{1}{2} \cdot \\\\
& \therefore \quad(2 a+1)^5 \cdot a^2=2^5 \cdot \frac{1}{2^2}=2^3=8
\end{aligned}
$$

</details>

---

### Q217. (JEE MAIN 2022 · medium)

Let $${a_n} = \int\limits_{ - 1}^n {\left( {1 + {x \over 2} + {{{x^2}} \over 3} + \,\,.....\,\, + \,\,{{{x^{n - 1}}} \over n}} \right)dx} $$ for every n $$\in$$ N. Then the sum of all the elements of the set {n $$\in$$ N : a_{n} $$\in$$ (2, 30)} is ____________.


**Answer:** 5

<details><summary>Solution</summary>

$$\because$$ $${a_n} = \int\limits_{ - 1}^n {\left( {1 + {x \over 2} + {{{x^2}} \over 3}\, + \,....\, + \,{{{x^{n - 1}}} \over n}} \right)dx} $$

$$ = \left[ {x + {{{x^2}} \over {{2^2}}} + {{{x^3}} \over {{3^2}}}\, + \,......\, + \,{{{x^n}} \over {{n^2}}}} \right]_{ - 1}^n$$

$${a_n} = {{n + 1} \over {{1^2}}} + {{{n^2} - 1} \over {{2^2}}} + {{{n^3} + 1} \over {{3^2}}} + {{{n^4} - 1} \over {{4^2}}}\, + \,...\, + \,{{{n^n} + {{( - 1)}^{n + 1}}} \over {{n^2}}}$$

Here, $${a_1} = 2,\,{a_2} = {{2 + 1} \over 1} + {{{2^2} - 1} \over 2} = 3 + {3 \over 2} = {9 \over 2}$$

$${a_3} = 4 + 2 + {{28} \over 9} = {{100} \over 9}$$

$${a_4} = 5 + {{15} \over 4} + {{65} \over 9} + {{255} \over {16}} > 31$$.

$$\therefore$$ The required set is $$\{ 2,3\} $$. $$\because$$ $${a_n} \in (2,30)$$

$$\therefore$$ Sum of elements = 5.

</details>

---

### Q218. (JEE MAIN 2022 · medium)

$$
\begin{aligned}
&\text { If } \lim _{n \rightarrow \infty} \frac{(n+1)^{k-1}}{n^{k+1}}[(n k+1)+(n k+2)+\ldots+(n k+n)] \\
&=33 \cdot \lim _{n \rightarrow \infty} \frac{1}{n^{k+1}} \cdot\left[1^{k}+2^{k}+3^{k}+\ldots+n^{k}\right]
\end{aligned}$$,

then the integral value of $$\mathrm{k}$$ is equal to _____________


**Answer:** 5

<details><summary>Solution</summary>

$\lim\limits_{n \rightarrow \infty}\left(\frac{n+1}{n}\right)^{k-1} \frac{1}{n} \sum_{r=1}^{n}\left(k+\frac{r}{n}\right)=33 \lim\limits_{n \rightarrow \infty} \frac{1}{n} \sum_{k=1}^{n}\left(\frac{r}{n}\right)^{k}$

$$
\begin{aligned}
&\Rightarrow \int_{0}^{1}(k+x) d x=33 \int_{0}^{1} x^{k} d x \\\\
&\Rightarrow \quad \frac{2 k+1}{2}=\frac{33}{k+1} \\\\
&\Rightarrow \quad k=5
\end{aligned}
$$

</details>

---

### Q219. (JEE MAIN 2022 · hard)

Let $$f(t) = \int\limits_0^t {{e^{{x^3}}}\left( {{{{x^8}} \over {{{({x^6} + 2{x^3} + 2)}^2}}}} \right)dx} $$. If $$f(1) + f'(1) = \alpha e - {1 \over 6}$$, then the value of 150$$\alpha$$ is equal to ___________.


**Answer:** 16

<details><summary>Solution</summary>

Given,

$$f(t) = \int\limits_0^t {{e^{{x^3}}}\left( {{{{x^8}} \over {{{({x^6} + 2{x^3} + 2)}^2}}}} \right)dx} $$

$$f'(t) = {e^{{t^3}}}\left( {{{{t^8}} \over {{{({t^6} + 2{t^3} + 2)}^2}}}} \right)$$

$$\therefore$$ $$f'(1) = {e^1}\left( {{1 \over {{{(1 + 2 + 2)}^2}}}} \right)$$

$$ = {e \over {{5^2}}}$$

Now, $$f(t) = \int\limits_0^t {{e^{{x^3}}}\left( {{{{x^8}} \over {{{({x^6} + 2{x^2} + 2)}^2}}}} \right)dx} $$

Let $${x^3} = z \Rightarrow 3{x^2}dx = dz$$

$$ = \int\limits_0^{{t^3}} {{e^z}\left( {{{{x^6}\,.\,{x^2}dx} \over {{{({x^6} + 2{x^3} + 2)}^2}}}} \right)} $$

$$ = {1 \over 3}\int\limits_0^{{t^3}} {{e^z}\left( {{{{z^2}dz} \over {{{({z^2} + 2z + 2)}^2}}}} \right)} $$

$$ = {1 \over 3}\int\limits_0^{{t^3}} {{e^z}\left( {{{{z^2} + 2z + 2 - 2z - 2} \over {{{({z^2} + 2z + 2)}^2}}}} \right)} dz$$

$$ = {1 \over 3}\int\limits_0^{{t^3}} {{e^z}\left( {{{{z^2} + 2z + 2} \over {{{({z^2} + 2z + 2)}^2}}} - {{2z + 2} \over {{{({z^2} + 2z + 2)}^2}}}} \right)dz} $$

$$ = {1 \over 3}\int\limits_0^{{t^3}} {{e^z}\left( {{1 \over {{z^2} + 2z + 2}} - {{2z + 2} \over {{{({z^2} + 2z + 2)}^2}}}} \right)dz} $$

$$ = {1 \over 3}\int\limits_0^{{t^3}} {{e^z}\left( {f(z) + f'(z)} \right)dz} $$

$$ = {1 \over 3}\left[ {{e^z}f(z)} \right]_0^{{t^3}}$$

$$ = {1 \over 3}\left[ {{e^z} \times {1 \over {{z^2} + 2z + 2}}} \right]_0^{{t^3}}$$

$$ = {1 \over 3}\left[ {{e^{{t^3}}} \times {1 \over {{t^6} + 2{t^3} + 2}} - {1 \over 2}} \right]$$

$$\therefore$$ $$f(t) = {1 \over 3}\left[ {{{{e^{{t^3}}}} \over {{t^6} + 2{t^3} + 2}} - {1 \over 2}} \right]$$

So, $$f(1) = {1 \over 3}\left[ {{e \over {1 + 2 + 2}} - {1 \over 2}} \right]$$

$$ = {1 \over 3}\left[ {{e \over 5} - {1 \over 2}} \right]$$

Given, $$f(1) + f'(1) = \alpha e - {1 \over 6}$$

$$ \Rightarrow {1 \over 3}\left[ {{e \over 5} - {1 \over 2}} \right] + {e \over {25}} = \alpha e - {1 \over 6}$$

$$ \Rightarrow {e \over {15}} - {1 \over 6} + {e \over {25}} = \alpha e - {1 \over 6}$$

$$ \Rightarrow {e \over {15}} + {e \over {25}} = \alpha e$$

$$ \Rightarrow {{10e + 6e} \over {150}} = \alpha e$$

$$ \Rightarrow {{16e} \over {150}} = \alpha e$$

$$ \Rightarrow \alpha  = {{16} \over {150}}$$

$$\therefore$$ $$150\alpha  = 150 \times {{16} \over {150}} = 16$$

</details>

---

### Q220. (JEE MAIN 2022 · hard)

The integral $${{24} \over \pi }\int_0^{\sqrt 2 } {{{(2 - {x^2})dx} \over {(2 + {x^2})\sqrt {4 + {x^4}} }}} $$ is equal to ____________.


**Answer:** 3

<details><summary>Solution</summary>

$$I = {{24} \over \pi }\int_0^{\sqrt 2 } {{{2 - {x^2}} \over {(2 + {x^2})\sqrt {4 + {x^4}} }}dx} $$

Let $$x = \sqrt 2 t \Rightarrow dx = \sqrt 2 dt$$

$$I = {{24} \over \pi }\int_0^1 {{{(2 - 2{t^2})\,.\,\sqrt 2 dt} \over {(2 + 2{t^2})\sqrt {4 + 4{t^4}} }}} $$

$$ = {{12\sqrt 2 } \over \pi }\int_0^1 {{{\left( {{1 \over {{t^2}}} - 1} \right)dt} \over {\left( {t + {1 \over t}} \right)\sqrt {{{\left( {t + {1 \over t}} \right)}^2} - 2} }}} $$

Let $$t + {1 \over t} = u$$

$$ \Rightarrow \left( {1 - {1 \over {{t^2}}}} \right)dt = du$$

$$ = {{12\sqrt 2 } \over \pi }\int_\infty ^2 {{{ - du} \over {u\sqrt {{4^2} - 2} }}} $$

$$ = {{12\sqrt 2 } \over \pi }\int_2^\infty  {{{du} \over {{u^2}\sqrt { - {{\left( {{{\sqrt 2 } \over u}} \right)}^2}} }}} $$

$$ = {{12\sqrt 2 } \over \pi }\int_{{1 \over {\sqrt 2 }}}^0 {{{ - {1 \over {\sqrt 2 }}dp} \over {\sqrt {1 - {p^2}} }}} $$

$$ = {{12} \over \pi }\left[ {{{\sin }^{ - 1}}p} \right]_0^{{1 \over {\sqrt 2 }}}$$

$$ = {{12} \over \pi }\,.\,{\pi  \over 4} = 3$$

</details>

---

### Q221. (JEE MAIN 2022 · medium)

Let f(x) = max {|x  + 1|, |x + 2|, ....., |x + 5|}. Then $$\int\limits_{ - 6}^0 {f(x)dx} $$ is equal to __________.


**Answer:** 21

<details><summary>Solution</summary>

For $$\left| {x + 1} \right|$$ critical point, x + 1 = 0 $$\Rightarrow$$ x = $$-$$1

For $$\left| {x + 2} \right|$$ critical point, x + 2 = 0 $$\Rightarrow$$ x = $$-$$2

For $$\left| {x + 3} \right|$$ critical point, x + 3 = 0 $$\Rightarrow$$ x = $$-$$3

For $$\left| {x + 4} \right|$$ critical point, x + 4 = 0 $$\Rightarrow$$ x = $$-$$4

For $$\left| {x + 5} \right|$$ critical point, x + 5 = 0 $$\Rightarrow$$ x = $$-$$5

 ![](https://app-content.cdn.examgoal.net/image/1l5e62gr9/169b6319-b73d-43b9-8dcb-7f912dd4450a/67482850-ffad-11ec-94de-eb2a82e25f79/file-1l5e62gra.png) 

Here maximum function is represent by the dotted line.

$$\therefore$$ Point of intersection A of line y = $$-$$x $$-$$1 and y = x + 5 :

$$ - x - 1 = x + 5$$

$$ \Rightarrow 2x =  - 6$$

$$ \Rightarrow x =  - 3$$

$$\therefore$$ $$y =  - 3 + 5 = 2$$

$$\therefore$$ Point $$A = ( - 3,2)$$

$$\therefore$$ $$\int_{ - 6}^0 {f(x)dx} $$

$$ = \int_{ - 6}^{ - 3} {( - x - 1)dx + \int_{ - 3}^0 {(x + 5)dx} } $$

$$ = \left( { - {{{x^2}} \over 2} - x} \right)_{ - 6}^{ - 3} + \left[ {{{{x^2}} \over 2} + 5x} \right]_{ - 3}^0$$

$$ = \left[ {\left( { - {9 \over 2} + 3} \right) - \left( { - {{36} \over 2} + 6} \right)} \right] + \left[ {0 - \left( {{9 \over 2} - 15} \right)} \right]$$

$$ = \left( { - {3 \over 2} + 12} \right) + {{21} \over 2}$$

$$ =  + {{21} \over 2} + {{21} \over 2}$$

$$ = 21$$

</details>

---

### Q222. (JEE MAIN 2022 · medium)

The value of the integral 

$${{48} \over {{\pi ^4}}}\int\limits_0^\pi  {\left( {{{3\pi {x^2}} \over 2} - {x^3}} \right){{\sin x} \over {1 + {{\cos }^2}x}}dx} $$ is equal to __________.


**Answer:** 6

<details><summary>Solution</summary>

$$I = {{48} \over {{\pi ^4}}}\int_0^\pi  {\left[ {{{\left( {{\pi  \over 2} - x} \right)}^3} - {{3{\pi ^2}} \over 4}\left( {{\pi  \over 2} - x} \right) + {{{\pi ^3}} \over 4}} \right]{{\sin xdx} \over {1 + {{\cos }^2}x}}} $$

Using $$\int_a^b {f(x)dx = \int_a^b {f(a + b - x)dx} } $$

$$I = {{48} \over {{\pi ^4}}}\int_0^\pi  {\left[ { - {{\left( {{\pi  \over 2} - x} \right)}^3} + {{3{\pi ^4}} \over 4}\left( {{\pi  \over 2} - x} \right) + {{{\pi ^3}} \over 4}} \right]{{\sin xdx} \over {1 + {{\cos }^2}x}}} $$

Adding these two equations, we get

$$2I = {{48} \over {{\pi ^4}}}\int_0^\pi  {{{{\pi ^3}} \over 2}\,.\,{{\sin xdx} \over {1 + {{\cos }^2}x}}} $$

$$ \Rightarrow I = {{12} \over \pi }\left[ { - {{\tan }^{ - 1}}(\cos x)} \right]_0^\pi  = {{12} \over \pi }\,.\,{\pi  \over 2} = 6$$

</details>

---

### Q223. (JEE MAIN 2022 · medium)

The value of b > 3 for which $$12\int\limits_3^b {{1 \over {({x^2} - 1)({x^2} - 4)}}dx = {{\log }_e}\left( {{{49} \over {40}}} \right)} $$, is equal to ___________.


**Answer:** 6

<details><summary>Solution</summary>

$$I = \int {{1 \over {({x^2} - 1)({x^2} - 4)}}dx = {1 \over 3}\int {\left( {{1 \over {{x^2} - 4}} - {1 \over {{x^2} - 1}}} \right)dx} } $$

$$ = {1 \over 3}\left( {{1 \over 4}\ln \left| {{{x - 2} \over {x + 2}}} \right| - {1 \over 2}\ln \left| {{{x - 1} \over {x + 1}}} \right|} \right) + C$$

$$12I = \ln \left| {{{x - 2} \over {x + 2}}} \right| + 2\ln \left| {{{x - 1} \over {x + 1}}} \right| + C$$

$$12\int\limits_3^b {{{dx} \over {({x^2} - 4)({x^2} - 1)}}} $$

$$ = \ln \left( {{{b - 2} \over {b + 2}}} \right) - 2\ln \left( {{{b - 1} \over {b + 1}}} \right) - \left( {\ln \left( {{1 \over 5}} \right) - 2\ln \left( {{1 \over 2}} \right)} \right)$$

$$ = \ln \left( {\left( {{{b - 2} \over {b + 2}}} \right)\,.\,{{{{(b + 1)}^2}} \over {{{(b - 1)}^2}}}} \right) - \left( {\ln {4 \over 5}} \right)$$

So, $${{49} \over {40}} = {{(b - 2)} \over {(b + 2)}}{{{{(b + 1)}^2}} \over {{{(b - 1)}^2}}}\,.\,{5 \over 4}$$

$$ \Rightarrow b = 6$$

</details>

---

### Q224. (JEE MAIN 2022 · medium)

Let $$f(\theta ) = \sin \theta  + \int\limits_{ - \pi /2}^{\pi /2} {(\sin \theta  + t\cos \theta )f(t)dt} $$. Then the value of $$\left| {\int_0^{\pi /2} {f(\theta )d\theta } } \right|$$ is _____________.


**Answer:** 1

<details><summary>Solution</summary>

$f(\theta)=\sin \theta\left(1+\int_{-\pi / 2}^{\pi / 2} f(t) d t\right)+\cos \theta\left(\int_{-\pi / 2}^{\pi / 2} t f(t) d t\right)$

Clearly $f(\theta)=a \sin \theta+b \cos \theta$

Where $a=1+\int_{-\pi / 2}^{\pi / 2}(a \sin t+b \cos t) d t \Rightarrow a=1+2 b\quad\quad...(i)$

and $b=\int_{-\pi / 2}^{\pi / 2}(a t \sin t+b t \cos t) d t \Rightarrow b=2 a\quad\quad...(ii)$

from (i) and (ii) we get

$$
a=-\frac{1}{3} \text { and } b=-\frac{2}{3}
$$

So $f(\theta)=-\frac{1}{3}(\sin \theta+2 \cos \theta)$

$$
\Rightarrow\left|\int_{0}^{\pi / 2} f(\theta) d \theta\right|=\frac{1}{3}(1+2 \times 1)=1
$$

</details>

---

### Q225. (JEE MAIN 2022 · hard)

Let $$\mathop {Max}\limits_{0\, \le x\, \le 2} \left\{ {{{9 - {x^2}} \over {5 - x}}} \right\} = \alpha $$ and $$\mathop {Min}\limits_{0\, \le x\, \le 2} \left\{ {{{9 - {x^2}} \over {5 - x}}} \right\} = \beta $$.

If $$\int\limits_{\beta  - {8 \over 3}}^{2\alpha  - 1} {Max\left\{ {{{9 - {x^2}} \over {5 - x}},x} \right\}dx = {\alpha _1} + {\alpha _2}{{\log }_e}\left( {{8 \over {15}}} \right)} $$ then $${\alpha _1} + {\alpha _2}$$ is equal to _____________.


**Answer:** 34

<details><summary>Solution</summary>

Let $f(x)=\frac{x^{2}-9}{x-5} \Rightarrow f^{\prime}(x)=\frac{(x-1)(x-9)}{(x-5)^{2}}$

So, $\alpha=f(1)=2$ and $\beta=\min (f(0), f(2))=\frac{5}{3}$

Now, $\int_{-1}^{3} \max \left\{\frac{x^{2}-9}{x-5}, x\right\} d x=\int_{-1}^{9 / 5} \frac{x^{2}-9}{x-5} d x+\int_{9 / 5}^{3} x d x$

$$
=\int_{-1}^{9 / 5}\left(x+5+\frac{16}{x-5}\right) d x+\left.\frac{x^{2}}{2}\right|_{9 / 5} ^{3}
$$

$$
=\frac{28}{25}+14+16 \ln \left(\frac{8}{15}\right)+\frac{72}{25}=18+16 \ln \left(\frac{8}{15}\right)
$$

Clearly $\alpha_{1}=18$ and $\alpha_{2}=16$, so $\alpha_{1}+\alpha_{2}=34$.

</details>

---

### Q226. (JEE ADVANCED 2022 · hard)

The greatest integer less than or equal to

$$
\int_{1}^{2} \log _{2}\left(x^{3}+1\right) d x+\int_{1}^{\log _{2} 9}\left(2^{x}-1\right)^{\frac{1}{3}} d x
$$

is ___________.


**Answer:** 5

<details><summary>Solution</summary>

Let $$I = \int_1^2 {{{\log }_2}({x^3} + 1)dx + \int_1^{\log _2^9} {{{({2^x} - 1)}^{{1 \over 3}}}dx} } $$

Let $${I_1} = \int_1^2 {{{\log }_2}({x^3} + 1)dx} $$

and $${I_2} = \int_1^{\log _2^9} {{{({2^x} - 1)}^{{1 \over 3}}}dx} $$

Let $${2^x} - 1 = {y^3}$$

$$ \Rightarrow {2^x}\,.\,\log _2^2 = 3{y^2}\,.\,{{dy} \over {dx}}$$

$$ \Rightarrow dx = {{3{y^2}} \over {{2^x}}}dy$$

$$ \Rightarrow dx = {{3{y^2}dy} \over {{y^3} + 1}}$$

When $$x = 1$$ then $${y^3} = {2^1} - 1 = 1 \Rightarrow y = 1$$

When $$x = \log _2^9$$ then $${y^3} = {2^{\log _2^9}} - 1 \Rightarrow {y^3} = 8 \Rightarrow y = 2$$

$$\therefore$$ $${I_2} = \int_1^2 {y\,.\,{{3{y^2}} \over {{y^3} + 1}}dy} $$

$$ = \int_1^2 {{{3{y^3}dy} \over {{y^3} + 1}}} $$

Let $$y = x$$

$$ \Rightarrow dy = dx$$

$$\therefore$$ $${I_2} = \int_1^2 {{{3{x^3}dx} \over {{x^3} + 1}}} $$

Now, $${I_1} = \int_1^2 {{{\log }_2}({x^3} + 1)dx} $$

$$ = \left[ {{{\log }_2}({x^3} + 1)\,.\,x} \right]_1^2 - \int_1^2 {{1 \over {{x^3} + 1}}\,.\,{{3{x^2}} \over {\log _2^2}}\,.\,x\,dx} $$

$$ = \left[ {x\,.\,{{\log }_2}({x^3} + 1)} \right]_2^2 - \int_1^2 {{{3{x^3}dx} \over {{x^3} + 1}}} $$

$$\therefore$$ $$I = {I_1} + {I_2}$$

$$ = \left[ {x\,.\,{{\log }_2}({x^3} + 1)} \right]_1^2 - \int_1^2 {{{3{x^3}dx} \over {({x^3} + 1)}} + \int_1^2 {{{3{x^3}dx} \over {({x^3} + 1)}}} } $$

$$ = \left[ {x\,.\,{{\log }_2}({x^3} + 1)} \right]_1^2$$

$$ = 2\log _2^9 - 1\,.\,\log _2^2$$

$$ = 2\log _2^9 - 1$$

$$ = 4\log _2^3 - 1$$

$$ = 4 \times 1.58 - 1$$

$$ = 6.32 - 1$$

$$ = 5.32$$

$$\therefore$$ Greatest integer value of

$$I = [5.32] = 5$$

Other Method :-

Let $$f(x) = {\log _2}({x^3} + 1) = y$$

$$ \Rightarrow {x^3} + 1 = {2^y}$$

$$ \Rightarrow {x^3} = {2^y} - 1$$

$$ \Rightarrow x = {\left( {{2^y} - 1} \right)^{{1 \over 3}}}$$

$$\therefore$$ $${f^{ - 1}}(x) = {\left( {{2^x} - 1} \right)^{{1 \over 3}}}$$

And $$f(1) = \log _2^{(1 + 1)} = 1 = f(a)$$ (Assume)

$$f(2) = \log _2^{(8 + 1)} = \log _2^9 = f(b)$$

$$\therefore$$ $$I = \int_a^b {f(x)dx + \int_{f(a)}^{f(b)} {{f^{ - 1}}(x)dx} } $$

Let $${f^{ - 1}}(x) = t$$

$$ \Rightarrow x = f(t)$$

$$ \Rightarrow dx = f'(t)dt$$

When $$x = f(a)$$ then $$f(a) = f(t) \Rightarrow t = a$$

When $$x = f(b)$$ then $$f(b) = f(t) \Rightarrow t = b$$

$$\therefore$$ $$I = \int_a^b {f(t)dt + \int_a^b {t\,.\,f'(t)dt} } $$

$$ = \int_a^b {\left( {f(t) + t\,.\,f'(t)} \right)dt} $$

$$ = \left[ {t\,.\,f(t)} \right]_a^b$$

$$ = b\,.\,f(b) - a\,.\,f(a)$$

Here $$b = 2$$, $$f(b) = \log _2^9$$

and $$a = 1$$, $$f(a) = 1$$

$$\therefore$$ $$I = 2\log _2^9 - 1\,.\,1$$

$$ = 4\,.\,\log _2^3 - 1$$

$$ = 4 \times 1.58 - 1$$

$$ = 6.32 - 1$$

$$ = 5.32$$

$$\therefore$$ $$[I] = 5$$

</details>

---

### Q227. (JEE ADVANCED 2022 · hard)

Consider the equation

$$
\int_{1}^{e} \frac{\left(\log _{\mathrm{e}} x\right)^{1 / 2}}{x\left(a-\left(\log _{\mathrm{e}} x\right)^{3 / 2}\right)^{2}} d x=1, \quad a \in(-\infty, 0) \cup(1, \infty)
$$

Which of the following statements is/are TRUE?

A. No $$a$$ satisfies the above equation
B. An integer $$a$$ satisfies the above equation
C. An irrational number $$a$$ satisfies the above equation
D. More than one $$a$$ satisfy the above equation

**Answer:** C

<details><summary>Solution</summary>

Given,

$$\int_1^e {{{{{\left( {\log _e^x} \right)}^{1/2}}} \over {x{{\left( {a - {{\left( {\log _e^x} \right)}^{3/2}}} \right)}^2}}} = 1} $$

Let $$\log _e^x = t$$

$$ \Rightarrow x = {e^t}$$

$$ \Rightarrow dx = {e^t}dt$$

When $$x = 1$$ then $$t = \log _e^1 = 0$$

and when $$x = e$$ then $$t = \log _e^e = 1$$

$$ \Rightarrow \int_0^1 {{{\sqrt t \,.\,{e^t}dt} \over {{e^t}{{(a - t\sqrt t )}^2}}} = 1} $$

$$ \Rightarrow \int_0^1 {{{\sqrt t \,dt} \over {{{(a - t\sqrt t )}^2}}} = 1} $$

Let $${t^{1/2}} = z$$

$$ \Rightarrow {1 \over {2\sqrt t }}dt = dz$$

$$ \Rightarrow dt = 2\sqrt t \,dz \Rightarrow dt = 2z\,dz$$

When $$t = 0$$, then $$z = 0$$

When $$t = 1$$, then $$z = {1^{1/2}} = 1$$

$$\therefore$$ $$\int_0^1 {{{z \times 2z\,dz} \over {{{(a - {z^3})}^2}}} = 1} $$

$$ \Rightarrow \int_0^1 {{{2{z^2}\,dz} \over {{{(a - {z^3})}^2}}} = 1} $$

Now let $$a - {z^3} = p$$

$$ \Rightarrow  - 3{z^2}\,dz = dp$$

When $$z = 0$$ then $$p = a - 0 = a$$

When $$z = 1$$ then $$p = a - {1^3} = a - 1$$

$$\therefore$$ $$\int_a^{a - 1} {{{2\,.\,\left( { - {{dp} \over 3}} \right)} \over {{p^2}}} = 1} $$

$$ \Rightarrow  - {2 \over 3}\int_a^{a - 1} {{{dp} \over {{p^2}}} = 1} $$

$$ \Rightarrow  - {2 \over 3}\left[ { - {1 \over p}} \right]_a^{a - 1} = 1$$

$$ \Rightarrow  - {2 \over 3}\left[ { - {1 \over {a - 1}} + {1 \over a}} \right] = 1$$

$$ \Rightarrow  - {2 \over 3}\left[ {{{ - a + a - 1} \over {a(a - 1)}}} \right] = 1$$

$$ \Rightarrow {2 \over 3}\left( {{1 \over {a(a - 1)}}} \right) = 1$$

$$ \Rightarrow 3{a^2} - 3a = 2$$

$$ \Rightarrow 3{a^2} - 3a - 2 = 0$$

$$ \Rightarrow a = {{3\, \pm \,\sqrt {9 - 4(3)( - 2)} } \over {2\,.\,3}}$$

$$\therefore$$ $$a = {{3\, \pm \,\sqrt {33} } \over 6},\,{{3 - \sqrt {33} } \over 6}$$

</details>

---

### Q228. (JEE MAIN 2021 · medium)

The integral $$\int {{1 \over {\root 4 \of {{{(x - 1)}^3}{{(x + 2)}^5}} }}} \,dx$$ is equal to : (where C is a constant of integration)

A. $${3 \over 4}{\left( {{{x + 2} \over {x - 1}}} \right)^{{1 \over 4}}} + C$$
B. $${3 \over 4}{\left( {{{x + 2} \over {x - 1}}} \right)^{{5 \over 4}}} + C$$
C. $${4 \over 3}{\left( {{{x - 1} \over {x + 2}}} \right)^{{1 \over 4}}} + C$$
D. $${4 \over 3}{\left( {{{x - 1} \over {x + 2}}} \right)^{{5 \over 4}}} + C$$

**Answer:** C

<details><summary>Solution</summary>

$$\int {{{dx} \over {{{(x - 1)}^{3/4}}{{(x + 2)}^{5/4}}}}} $$

$$ = \int {{{dx} \over {{{\left( {{{x + 2} \over {x - 1}}} \right)}^{5/4}}.\,{{(x - 1)}^2}}}} $$

put $${{x + 2} \over {x - 1}} = t$$

$$ =  - {1 \over 3}\int {{{dt} \over {{t^{5/4}}}}} $$

$$ = {4 \over 3}.{1 \over {{t^{1/4}}}} + C$$

$$ = {4 \over 3}{\left( {{{x - 1} \over {x + 2}}} \right)^{1/4}} + C$$

</details>

---

### Q229. (JEE MAIN 2021 · easy)

The integral $$\int {{{(2x - 1)\cos \sqrt {{{(2x - 1)}^2} + 5} } \over {\sqrt {4{x^2} - 4x + 6} }}} dx$$ is equal to (where c is a constant of integration)

A. $${1 \over 2}\sin \sqrt {{{(2x - 1)}^2} + 5}  + c$$
B. $${1 \over 2}\cos \sqrt {{{(2x + 1)}^2} + 5}  + c$$
C. $${1 \over 2}\cos \sqrt {{{(2x - 1)}^2} + 5}  + c$$
D. $${1 \over 2}\sin \sqrt {{{(2x + 1)}^2} + 5}  + c$$

**Answer:** A

<details><summary>Solution</summary>

$$\int {{{(2x - 1)\cos \sqrt {{{(2x - 1)}^2} + 5} } \over {\sqrt {{{(2x - 1)}^2} + 5} }}} dx$$

$${(2x - 1)^2} + 5 = {t^2}$$

$$2(2x - 1)2dx = 2t\,dt$$

$$2\sqrt {{t^2} - 5} dx = t\,dt$$

So, $$\int {{{\sqrt {{t^2} - 5} \cos t} \over {2\sqrt {{t^2} - 5} }}dt = {1 \over 2}\sin t + c} $$

$$ = {1 \over 2}\sin \sqrt {{{(2x - 1)}^2} + 5}  + c$$

</details>

---

### Q230. (JEE MAIN 2021 · medium)

The integral $$\int {{{{e^{3{{\log }_e}2x}} + 5{e^{2{{\log }_e}2x}}} \over {{e^{4{{\log }_e}x}} + 5{e^{3{{\log }_e}x}} - 7{e^{2{{\log }_e}x}}}}} dx$$, x > 0, is equal to : (where c is a constant of integration)

A. $${\log _e}\sqrt {{x^2} + 5x - 7}  + c$$
B. $$4{\log _e}|{x^2} + 5x - 7| + c$$
C. $${1 \over 4}{\log _e}|{x^2} + 5x - 7| + c$$
D. $${\log _e}|{x^2} + 5x - 7| + c$$

**Answer:** B

<details><summary>Solution</summary>

$$\int {{{{e^{3{{\log }_e}2x}} + 5{e^{2{{\log }_e}2x}}} \over {{e^{4{{\log }_e}x}} + 5{e^{3{{\log }_e}x}} - 7{e^{2{{\log }_e}x}}}}dx} $$

$$ = \int {{{8{x^3} + 5(4{x^2})} \over {{x^4} + 5{x^3} - 7{x^2}}}} $$

$$ = \int {{{8{x^3} + 20{x^2}} \over {{x^4} + 5{x^3} - 7{x^2}}}} $$

$$ = \int {{{8x + 20} \over {{x^2} + 5x - 7}}} $$

$$ = \int {{{4(2x + 5)} \over {{x^2} + 5x - 7}}} $$ 

Let $$\left\{ \matrix{
  {x^2} + 5x - 7 = t \hfill \cr 
  (2x + 5)dx = dt \hfill \cr}  \right\}$$

$$ = \int {{{4dt} \over t}} $$

$$ = 4\ln \left| t \right| + C$$

$$ = 4\ln \left| {({x^2} + 5x - 7)} \right| + C$$

Here C is integral constant.

</details>

---

### Q231. (JEE MAIN 2021 · medium)

The value of the integral 
$$\int {{{\sin \theta .\sin 2\theta ({{\sin }^6}\theta  + {{\sin }^4}\theta  + {{\sin }^2}\theta )\sqrt {2{{\sin }^4}\theta  + 3{{\sin }^2}\theta  + 6} } \over {1 - \cos 2\theta }}} \,d\theta $$ is :

A. $${1 \over {18}}{\left[ {9 - 2{{\cos }^6}\theta  - 3{{\cos }^4}\theta  - 6{{\cos }^2}\theta } \right]^{{3 \over 2}}} + c$$
B. $${1 \over {18}}{\left[ {11 - 18{{\sin }^2}\theta  + 9{{\sin }^4}\theta  - 2{{\sin }^6}\theta } \right]^{{3 \over 2}}} + c$$
C. $${1 \over {18}}{\left[ {11 - 18{{\cos }^2}\theta  + 9{{\cos }^4}\theta  - 2{{\cos }^6}\theta } \right]^{{3 \over 2}}} + c$$
D. $${1 \over {18}}{\left[ {9 - 2{{\sin }^6}\theta  - 3{{\sin }^4}\theta  - 6{{\sin }^2}\theta } \right]^{{3 \over 2}}} + c$$

**Answer:** C

<details><summary>Solution</summary>

$$\int {{{2{{\sin }^2}\theta \cos \theta ({{\sin }^6}\theta  + {{\sin }^4}\theta  + {{\sin }^2}\theta )\sqrt {2{{\sin }^4}\theta  + 3{{\sin }^2}\theta  + 6} } \over {2{{\sin }^2}\theta }}d\theta } $$

Let sin$$\theta$$ = t, cos$$\theta$$ d$$\theta$$ = dt

$$ = \int {({t^6} + {t^4} + {t^2})\sqrt {2{t^4} + 3{t^2} + 6} \,dt}  $$

$$= \int {({t^5} + {t^3} + t)\sqrt {2{t^6} + 3{t^4} + 6{t^2}} dt} $$

Let $$2{t^6} + 3{t^4} + 6{t^2} = z$$

$$12({t^5} + {t^3} + t)dt = dz$$

$$ = {1 \over {12}}\int {\sqrt z dz = {1 \over {18}}{z^{3/2}} + c} $$

$$ = {1 \over {18}}[{(2{\sin ^6}\theta  + 3{\sin ^4}\theta  + 6{\sin ^2}\theta )^{3/2}} + C$$

$$ = {1 \over {18}}{[(1 - {\cos ^2}\theta )(2{(1 - {\cos ^2}\theta )^2} + 3 - 3{\cos ^2}\theta  + 6)]^{3/2}} + C$$

$$ = {1 \over {18}}{[(1 - {\cos ^2}\theta )(2{\cos ^4}\theta  - 7{\cos ^2}\theta  + 11)]^{3/2}} + C$$

$$ = {1 \over {18}}{[ - 2{\cos ^6}\theta  + 9{\cos ^4}\theta  - 18{\cos ^2}\theta  + 11]^{3/2}} + C$$

</details>

---

### Q232. (JEE MAIN 2021 · medium)

If $$\int {{{\cos x - \sin x} \over {\sqrt {8 - \sin 2x} }}} dx = a{\sin ^{ - 1}}\left( {{{\sin x + \cos x} \over b}} \right) + c$$, where c is a constant of integration, then
the ordered pair (a, b) is equal to :

A. (-1, 3)
B. (1, 3)
C. (1, -3)
D. (3, 1)

**Answer:** B

<details><summary>Solution</summary>

Given $$\int {{{\cos x - \sin x} \over {\sqrt {8 - \sin 2x} }}} dx$$

Write sin2x = 1 + sin2x - 1

= $$\int {{{\cos x - \sin x} \over {\sqrt {8 - \left[ {1 + \sin 2x - 1} \right]} }}} dx$$

= $$\int {{{\cos x - \sin x} \over {\sqrt {8 - \left[ {{{\sin }^2}x + {{\cos }^2}x + 2\sin x\cos x - 1} \right]} }}} dx$$

= $$\int {{{\cos x - \sin x} \over {\sqrt {8 - \left[ {{{\left( {\sin x + \cos x} \right)}^2} - 1} \right]} }}} dx$$

= $$\int {{{\cos x - \sin x} \over {\sqrt {9 - {{\left( {\sin x + \cos x} \right)}^2}} }}} dx$$

put sin x + cos x = t

$$ \Rightarrow $$ (cos x – sin x) dx = dt

= $$\int {{{dt} \over {\sqrt {9 - {{\left( t \right)}^2}} }}} $$

= $${\sin ^{ - 1}}\left( {{t \over 3}} \right)$$ + C

= $${\sin ^{ - 1}}\left( {{{\sin x + \cos x} \over 3}} \right) + C$$

$$ \therefore $$ a = 1 and b = 3

</details>

---

### Q233. (JEE MAIN 2021 · medium)

If $$\int {{{\sin x} \over {{{\sin }^3}x + {{\cos }^3}x}}dx = } $$ 

$$\alpha {\log _e}|1 + \tan x| + \beta {\log _e}|1 - \tan x + {\tan ^2}x| + \gamma {\tan ^{ - 1}}\left( {{{2\tan x - 1} \over {\sqrt 3 }}} \right) + C$$, when C is constant of integration, then the value of $$18(\alpha  + \beta  + {\gamma ^2})$$ is ______________.


**Answer:** 3

<details><summary>Solution</summary>

$$ = \int {{{{{\sin x} \over {{{\cos }^3}x}}} \over {1 + {{\tan }^3}x}}dx = \int {{{\tan x.{{\sec }^2}x} \over {(\tan x + 1)(1 + {{\tan }^2}x - \tan x)}}dx} } $$

Let $$\tan x = t \Rightarrow {\sec ^2}x.\,dx = dt$$

$$ = \int {{t \over {(t + 1)({t^2} - t + 1)}}dt} $$

$$ = \int {\left( {{A \over {t + 1}} + {{B(2t - 1)} \over {{t^2} - t + 1}} + {C \over {{t^2} - t + 1}}} \right)dx} $$

$$ \Rightarrow A({t^2} - t + 1) + B(2t - 1)({t^2} - t + 1) + C(t + 1) = t$$

$$ \Rightarrow {t^2}(A + 2B) + t( - A + B + C) + A - B + C = 1$$

$$\therefore$$ $$A + 2B = 0$$ ..... (1)

$$ - A + B + C = 1$$ ... (2)

$$A - B + C = 0$$ ... (3)

$$ \Rightarrow C = {1 \over 2} \Rightarrow A - B =  - {1 \over 2}$$ ... (4)

$$A + 2B = 0$$

$$A - B =  - {1 \over 2}$$

$$\Rightarrow$$ $$3B = {1 \over 2} \Rightarrow B = {1 \over 6}$$

$$A =  - {1 \over 3}$$

$$I =  - {1 \over 3}\int {{{dt} \over {1 + t}} + {1 \over 6}\int {{{2t - 1} \over {{t^2} - t + 1}}dt + {1 \over 2}\int {{{dt} \over {{t^2} - t + 1}}} } } $$

$$ =  - {1 \over 3}\ln |(1 + \tan x)| + {1 \over 6}\ln |{\tan ^2}x - \tan x + 1| + {1 \over 2}.{2 \over {\sqrt 3 }}{\tan ^{ - 1}}\left( {{{\left( {\tan x - {1 \over 2}} \right)} \over {{{\sqrt 3 } \over 2}}}} \right)$$

$$ =  - {1 \over 3}\ln |(1 + \tan x)| + {1 \over 6}\ln |{\tan ^2}x - \tan x + 1| + {1 \over {\sqrt 3 }}{\tan ^{ - 1}}\left( {{{2\tan x - 1} \over {\sqrt 3 }}} \right) + C$$

$$\alpha  =  - {1 \over 3},\beta  = {1 \over 6},\gamma  = {1 \over {\sqrt 3 }}$$

$$18(\alpha  + \beta  + {\gamma ^2}) = 18\left( { - {1 \over 3} + {1 \over 6} + {1 \over 3}} \right) = 3$$

</details>

---

### Q234. (JEE MAIN 2021 · medium)

If $$\int {{{2{e^x} + 3{e^{ - x}}} \over {4{e^x} + 7{e^{ - x}}}}dx = {1 \over {14}}(ux + v{{\log }_e}(4{e^x} + 7{e^{ - x}})) + C} $$, where C is a constant of integration, then u + v is equal to _____________.


**Answer:** 7

<details><summary>Solution</summary>

$$2{e^x} + 3{e^{ - x}} = A(4{e^x} + 7{e^{ - x}}) + B(4{e^x} - 7{e^{ - x}}) + \lambda $$

2 = 4A + 4B ; 3 = 7A $$-$$ 7B ; $$\lambda$$ = 0

$$A + B = {1 \over 2}$$

$$A - B = {3 \over 7}$$

$$A = {1 \over 2}\left( {{1 \over 2} + {3 \over 7}} \right) = {{7 + 6} \over {28}} = {{13} \over {28}}$$

$$B = A - {3 \over 7} = {{13} \over {28}} - {3 \over 7} = {{13 - 12} \over {28}} = {1 \over {28}}$$

$$\int {{{13} \over {28}}dx + {1 \over {28}}\int {{{4{e^x} - 7{e^{ - x}}} \over {4{e^x} + 7{e^{ - x}}}}} dx} $$

= $${{13} \over {28}}x + {1 \over {28}}\ln |4{e^x} + 7{e^{ - x}}| + C$$

$$u = {{13} \over 2};v = {1 \over 2}$$

$$\Rightarrow$$ u + v = 7

</details>

---

### Q235. (JEE MAIN 2021 · medium)

If $$\int {{{dx} \over {{{({x^2} + x + 1)}^2}}} = a{{\tan }^{ - 1}}\left( {{{2x + 1} \over {\sqrt 3 }}} \right) + b\left( {{{2x + 1} \over {{x^2} + x + 1}}} \right) + C} $$, x > 0 where C is the constant of integration, then the value of $$9\left( {\sqrt 3 a + b} \right)$$ is equal to _____________.


**Answer:** 15

<details><summary>Solution</summary>

$\int \frac{d x}{\left(x^2+x+1\right)^2}$

$=\int \frac{d x}{\left[\left(x+\frac{1}{2}\right)^2+\left(\frac{\sqrt{3}}{2}\right)^2\right]^2}$

Let $x+\frac{1}{2}=\frac{\sqrt{3}}{2} \tan \theta$

$$
\Rightarrow d x=\frac{\sqrt{3}}{2} \sec ^2 \theta d \theta
$$

$\therefore  \int \frac{\frac{\sqrt{3}}{2} \sec ^2 \theta d \theta}{\frac{9}{16}\left(\tan ^2 \theta+1\right)^2}
$

$ =\frac{8}{3 \sqrt{3}} \int \frac{\sec ^2 \theta d \theta}{\sec ^4 \theta} $

$ =\frac{8}{3 \sqrt{3}} \int \cos ^2 \theta d \theta=\frac{8}{3 \sqrt{3}} \int \frac{1+\cos 2 \theta}{2} d \theta $

$ =\frac{4}{3 \sqrt{3}}\left(\theta+\frac{\sin 2 \theta}{2}\right)+C $

= $ \frac{4}{2 \sqrt{3}} \tan ^{-1}\left(\frac{2 x+1}{\sqrt{3}}\right)+\frac{4}{3 \sqrt{3}} \frac{\frac{2 x+1}{\sqrt{3}}}{1+\left(\frac{2 x+1}{\sqrt{3}}\right)^2}+C$

$=\frac{4}{3 \sqrt{3}} \tan ^{-1}\left(\frac{2 x+1}{3}\right)+\frac{1}{3} \frac{2 x+1}{\left(x^2+x+1\right)}+C$

$\therefore a=\frac{4}{3 \sqrt{3}}, b=\frac{1}{3}$

Hence, $9(\sqrt{3} a+b)=9\left(\frac{4}{3}+\frac{1}{3}\right)=15$

</details>

---

### Q236. (JEE MAIN 2021 · medium)

If $$f(x) = \int {{{5{x^8} + 7{x^6}} \over {{{({x^2} + 1 + 2{x^7})}^2}}}dx,(x \ge 0),f(0) = 0} $$ and $$f(1) = {1 \over K}$$, then the value of K is


**Answer:** 4

<details><summary>Solution</summary>

$$\int {{{5{x^8} + 7{x^6}} \over {{{(2{x^7} + {x^2} + 1)}^2}}}dx = \int {{{5{x^8} + 7{x^6}} \over {{x^{14}}{{\left( {2 + {1 \over {{x^5}}} + {1 \over {{x^7}}}} \right)}^2}}}dx} } $$

$$\int {{{{5 \over {{x^6}}} + {7 \over {{x^8}}}} \over {{{\left( {2 + {1 \over {{x^5}}} + {1 \over {{x^7}}}} \right)}^2}}}dx} $$

put $$2 + {1 \over {{x^5}}} + {1 \over {{x^7}}} = t$$

$$ \Rightarrow  - \left( {{5 \over {{x^6}}} + {7 \over {{x^8}}}} \right)dx = dt$$

$$\int {{{ - dt} \over {{t^2}}} = {1 \over t} + c} $$

$$ \Rightarrow f(x) = {1 \over {2 + {1 \over {{x^5}}} + {1 \over {{x^7}}}}} + C = {{{x^7}} \over {2{x^7} + 1 + {x^2}}} + C$$

$$f(0) = 0 \Rightarrow C = 0$$

$$f(x) = {1 \over 4} = {1 \over k}$$

$$ \Rightarrow k = 4$$

</details>

---

### Q237. (JEE MAIN 2021 · hard)

For real numbers $$\alpha$$, $$\beta$$, $$\gamma$$ and $$\delta $$, if 
$$\int {{{({x^2} - 1) + {{\tan }^{ - 1}}\left( {{{{x^2} + 1} \over x}} \right)} \over {({x^4} + 3{x^2} + 1){{\tan }^{ - 1}}\left( {{{{x^2} + 1} \over x}} \right)}}dx} $$

 $$ = \alpha {\log _e}\left( {{{\tan }^{ - 1}}\left( {{{{x^2} + 1} \over x}} \right)} \right) + \beta {\tan ^{ - 1}}\left( {{{\gamma ({x^2} + 1)} \over x}} \right) + \delta {\tan ^{ - 1}}\left( {{{{x^2} + 1} \over x}} \right) + C$$ 

where C is an arbitrary constant, then the value of 10($$\alpha$$ + $$\beta$$$$\gamma$$ + $$\delta$$) is equal to ______________.


**Answer:** 6

<details><summary>Solution</summary>

$$\int {{{({x^2} - 1) + {{\tan }^{ - 1}}\left( {{{{x^2} + 1} \over x}} \right)} \over {({x^4} + 3{x^2} + 1){{\tan }^{ - 1}}\left( {{{{x^2} + 1} \over x}} \right)}}dx} $$

= $$\int {{{{x^2} - 1} \over {({x^4} + 3{x^2} + 1){{\tan }^{ - 1}}\left( {{{{x^2} + 1} \over x}} \right)}}dx + \int {{1 \over {{x^4} + 3{x^2} + 1}}dx} } $$

Let, $${I_1} = \int {{{1 - {1 \over {{x^2}}}} \over {\left[ {{{\left( {x + {1 \over x}} \right)}^2} + 1} \right]{{\tan }^{ - 1}}\left( {x + {1 \over x}} \right)}}} dx$$

and $${I_2} = \int {{{dx} \over {{x^4} + 3x + 1}}} $$

$${\tan ^{ - 1}}\left( {x + {1 \over x}} \right) = t$$

$${I_1} = \int {{{dt} \over t}} $$

$${I_1} = \ln (t) = \ln \left| {{{\tan }^{ - 1}}\left( {x + {1 \over x}} \right)} \right|$$

Now

$${I_2} = \int {{{dx} \over {{x^4} + 3x + 1}}} $$

$$ = {1 \over 2}\int {{{({x^2} + 1) - ({x^2} - 1)} \over {{x^4} + 3{x^2} + 1}}} dx$$

$$ = {1 \over 2}\left[ {\int {{{1 + {1 \over {{x^2}}}} \over {{x^2} + 3 + {1 \over {{x^2}}}}}dx - } \int {{{\left( {1 - {1 \over {{x^2}}}} \right)} \over {{x^2} + 3 + {1 \over {{x^2}}}}}dx} } \right]$$

$$ = {1 \over 2}\left[ {\int {{{1 + {1 \over {{x^2}}}} \over {\left[ {{{\left( {x - {1 \over x}} \right)}^2} + 5} \right]}}} dx - \int {{{1 - {1 \over {{x^2}}}} \over {\left[ {{{\left( {x + {1 \over x}} \right)}^2} + 1} \right]}}} dx} \right]$$

Let $${x - {1 \over x} = u}$$ and $${x + {1 \over x} = v}$$

$$ = {1 \over 2}\left[ {\int {{{du} \over {{u^2} + {{\left( {\sqrt 5 } \right)}^2}}} - \int {{{dv} \over {{v^2} + 1}}} } } \right]$$

$${I_2} = {1 \over {2\sqrt 5 }}{\tan ^{ - 1}}\left( {{{x - {1 \over x}} \over {\sqrt 5 }}} \right) - {1 \over 2}{\tan ^{ - 1}}\left( {x + {1 \over x}} \right)$$

$$I = {I_1} + {I_2} =$$

$$ \ln \left| {{{\tan }^{ - 1}}\left( {x + {1 \over x}} \right)} \right| + {1 \over {2\sqrt 5 }}\ln \left( {{{{x^2} - 1} \over {\sqrt 5 x}}} \right) - {1 \over 2}{\tan ^{ - 1}}\left( {{{{x^2} + 1} \over x}} \right) + C$$

$$\alpha  = 1,\beta  = {1 \over {2\sqrt 5 }},\lambda  = {1 \over {\sqrt 5 }},\delta  =  - {1 \over 2}$$

$$ \therefore $$ $$10(\alpha  + \beta \lambda  + \delta ) = 10\left[ {1 + {1 \over {10}} - {1 \over 2}} \right]$$

$$ = 10\left( {{1 \over {10}} + {1 \over 2}} \right)$$

$$ = 1 + 5 = 6$$

</details>

---

### Q238. (JEE MAIN 2021 · medium)

Let f : R $$\to$$ R be a continuous function. Then $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{{\pi  \over 4}\int\limits_2^{{{\sec }^2}x} {f(x)\,dx} } \over {{x^2} - {{{\pi ^2}} \over {16}}}}$$ is equal to :

A. f (2)
B. 2f (2)
C. 2f $$\left( {\sqrt 2 } \right)$$
D. 4f (2)

**Answer:** B

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{{\pi  \over 4}\int\limits_2^{{{\sec }^2}x} {f(x)\,dx} } \over {{x^2} - {{{\pi ^2}} \over {16}}}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {\pi  \over 4}.{{\left[ {f({{\sec }^2}x).2\sec x.\sec x\tan x} \right]} \over {2x}}$$

= $$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {\pi  \over 4}f({\sec ^2}x){\sec ^3}x.{{\sin x} \over x}$$

= $${\pi  \over 4}f(2).{\left( {\sqrt 2 } \right)^3}.{1 \over {\sqrt 2 }} \times {4 \over \pi }$$

= 2f (2)

</details>

---

### Q239. (JEE MAIN 2021 · hard)

Let $${J_{n,m}} = \int\limits_0^{{1 \over 2}} {{{{x^n}} \over {{x^m} - 1}}dx} $$, $$\forall$$ n > m and n, m $$\in$$ N. Consider a matrix $$A = {[{a_{ij}}]_{3 \times 3}}$$ where $${a_{ij}} = \left\{ {\matrix{
   {{j_{6 + i,3}} - {j_{i + 3,3}},} & {i \le j}  \cr 
   {0,} & {i > j}  \cr 

 } } \right.$$. Then $$\left| {adj{A^{ - 1}}} \right|$$ is :

A. (15)^{2} $$\times$$ 2^{42}
B. (15)^{2} $$\times$$ 2^{34}
C. (105)^{2} $$\times$$ 2^{38}
D. (105)^{2} $$\times$$ 2^{36}

**Answer:** C

<details><summary>Solution</summary>

A = $$\left[ {\matrix{
   {a_{11}} & {a_{12}} & {a_{13}}  \cr 
   {{a_{21}}} & {{a_{22}}} & {{a_{23}}}  \cr 
   {{a_{31}}} & {{a_{32}}} & {{a_{33}}}  \cr 

 } } \right]$$

$${J_{6 + i,3}} - {J_{i + 3,3}}; i \le j$$

$$ = \int_0^{{1 \over 2}} {{{{x^{6 + i}}} \over {{x^3} - 1}} - \int_0^{{1 \over 2}} {{{{x^{i + 3}}} \over {{x^3} - 1}}} } $$

$$ =\int_0^{1/2} {{{{x^{i + 3}}({x^3} - 1)} \over {{x^3} - 1}}} $$

$$ = {{{x^{3 + i + 1}}} \over {3 + i + 1}} = \left( {{{{x^{4 + i}}} \over {4 + i}}} \right)_0^{1/2}$$

$$ \therefore $$ $${a_{ij}} = {j_{6 + i,3}} - {j_{i + 3,3}} = {{{{\left( {{1 \over 2}} \right)}^{4 + i}}} \over {4 + i}}$$

$${a_{11}} = {{{{\left( {{1 \over 2}} \right)}^5}} \over 5} = {1 \over {{{5.2}^5}}}$$

$${a_{12}} = {1 \over {{{5.2}^5}}}$$

$${a_{13}} = {1 \over {{{5.2}^5}}}$$

$${a_{22}} = {1 \over {{{6.2}^6}}}$$

$${a_{23}} = {1 \over {{{6.2}^6}}}$$

$${a_{33}} = {1 \over {{{7.2}^7}}}$$

$$A = \left[ {\matrix{
   {{1 \over {{{5.2}^5}}}} & {{1 \over {{{5.2}^5}}}} & {{1 \over {{{5.2}^5}}}}  \cr 
   0 & {{1 \over {{{6.2}^6}}}} & {{1 \over {{{6.2}^6}}}}  \cr 
   0 & 0 & {{1 \over {{{7.2}^7}}}}  \cr 

 } } \right]$$

$$\left| A \right| = {1 \over {{{5.2}^5}}}\left[ {{1 \over {{{6.2}^6}}} \times {1 \over {{{7.2}^7}}}} \right]$$

$$\left| A \right| = {1 \over {{{210.2}^{18}}}}$$

$$\left| {adj{A^{ - 1}}} \right| = {\left| {{A^{ - 1}}} \right|^{n - 1}} = {\left| {{A^{ - 1}}} \right|^2} = {1 \over {{{\left( {\left| A \right|} \right)}^2}}}$$

$$ = {({210.2^{18}})^2}$$

= $${(105)^2} \times {2^{38}}$$

</details>

---

### Q240. (JEE MAIN 2021 · medium)

The function f(x), that satisfies the condition
 $$f(x) = x + \int\limits_0^{\pi /2} {\sin x.\cos y\,f(y)\,dy} $$, is :

A. $$x + {2 \over 3}(\pi  - 2)\sin x$$
B. $$x + (\pi  + 2)\sin x$$
C. $$x + {\pi  \over 2}\sin x$$
D. $$x + (\pi  - 2)\sin x$$

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = x + \int\limits_0^{\pi /2} {\sin x\cos y\,f(y)\,dy} $$

$$f(x) = x + sinx\underbrace {\int_0^{\pi /2} {\cos y\,f(y)\,dy} }_K$$

$$ \Rightarrow f(x) = x + K\sin x$$

$$ \Rightarrow f(y) = y + K\sin y$$

Now, $$K = \int_0^{\pi /2} {\mathop {y\cos y\,dy}\limits_{Apply\,IBP} }  + K\int_0^{\pi /2} {\mathop {\cos y\sin y\,dy}\limits_{Put\,\sin y = t} } $$

$$K = \left( {y\sin y} \right)_0^{\pi /2} - \int_0^{\pi /2} {\sin y dy + K\int_0^1 {t\,dt} } $$

$$ \Rightarrow K = {\pi  \over 2} - 1 + K\left( {{1 \over 2}} \right)$$

$$ \Rightarrow K = \pi  - 2$$

So, $$f(x) = x + (\pi  - 2)\sin x$$

Option (d)

</details>

---

### Q241. (JEE MAIN 2021 · hard)

If [x] is the greatest integer $$\le$$ x, then 

$${\pi ^2}\int\limits_0^2 {\left( {\sin {{\pi x} \over 2}} \right)(x - [x]} {)^{[x]}}dx$$ is equal to :

A. 2($$\pi$$ $$-$$ 1)
B. 4($$\pi$$ $$-$$ 1)
C. 4($$\pi$$ + 1)
D. 2($$\pi$$ + 1)

**Answer:** B

<details><summary>Solution</summary>

$$I = {\pi ^2}\int_0^2 {\sin \left( {{{\pi x} \over 2}} \right){{(x - [x])}^{[x]}}dx} $$

$$ = {\pi ^2}\int_0^1 {\sin \left( {{{\pi x} \over 2}} \right){x^0}dx + {\pi ^2}\int_1^2 {\sin \left( {{{\pi x} \over 2}} \right)(x - 1)dx} } $$

$$ = {\pi ^2}\left[ {{{ - 2} \over \pi }\cos {{\pi x} \over 2}} \right]_0^1 + {\pi ^2}\left[ {(x - 1){2 \over \pi }\left( { - \cos {{\pi x} \over 2}} \right)} \right]_1^2 + {\pi ^2}\int_1^2 {{2 \over \pi }\cos {{\pi x} \over 2}dx} $$

$$ = \left. {{\pi ^2}\left( {{2 \over \pi }} \right) + {{2{\pi ^2}} \over \pi }(1 - 0) + 2\pi \,.\,{2 \over \pi }\left( {\sin {{\pi x} \over 2}} \right)} \right|_1^2$$

$$ = 2\pi  + 2\pi  + 4(0 - 1) = 4\pi  - 4 = 4(\pi  - 1)$$

</details>

---

### Q242. (JEE MAIN 2021 · medium)

Let f be a non-negative function in [0, 1] and twice differentiable in (0, 1). If $$\int_0^x {\sqrt {1 - {{(f'(t))}^2}} dt = \int_0^x {f(t)dt} } $$, $$0 \le x \le 1$$ and f(0) = 0, then $$\mathop {\lim }\limits_{x \to 0} {1 \over {{x^2}}}\int_0^x {f(t)dt} $$ :

A. equals 0
B. equals 1
C. does not exist
D. equals $${1 \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

$$\int_0^x {\sqrt {1 - {{(f'(t))}^2}} dt = \int_0^x {f(t)dt} } ,\,0 \le x \le 1$$

differentiating both the sides

$$\sqrt {1 - {{(f'(x))}^2}}  = f(x)$$

$$ \Rightarrow 1 - {(f'(x))^2} = {f^2}(x)$$

$${{f'(x)} \over {\sqrt {1 - {f^2}(x)} }} = 1$$

$${\sin ^{ - 1}}f(x) = x + C$$

$$\because$$ $$f(0) = 0 \Rightarrow C = 0 \Rightarrow f(x) = \sin x$$

Now, $$\mathop {\lim }\limits_{x \to 0} {{\int\limits_0^x {\sin t\,dt} } \over {{x^2}}}\left( {{0 \over 0}} \right) = {1 \over 2}$$

</details>

---

### Q243. (JEE MAIN 2021 · hard)

The value of the integral $$\int\limits_0^1 {{{\sqrt x dx} \over {(1 + x)(1 + 3x)(3 + x)}}} $$ is :

A. $${\pi  \over 8}\left( {1 - {{\sqrt 3 } \over 2}} \right)$$
B. $${\pi  \over 4}\left( {1 - {{\sqrt 3 } \over 6}} \right)$$
C. $${\pi  \over 8}\left( {1 - {{\sqrt 3 } \over 6}} \right)$$
D. $${\pi  \over 4}\left( {1 - {{\sqrt 3 } \over 2}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$$I = \int\limits_0^1 {{{\sqrt x dx} \over {(1 + x)(1 + 3x)(3 + x)}}} dx$$

Let x = t^{2} $$\Rightarrow$$ dx = 2t . dt

$$I = \int\limits_0^1 {{{t(2t)} \over {({t^2} + 1)(1 + 3{t^2})(3 + {t^2})}}} dt$$

$$I = \int\limits_0^1 {{{(3{t^2} + 1) - ({t^2} + 1)} \over {(3{t^2} + 1)({t^2} + 1)(3 + {t^2})}}} dt$$

$$I = \int\limits_0^1 {{{dt} \over {({t^2} + 1)(3 + {t^2})}}}  - \int\limits_0^1 {{{dt} \over {(1 + 3{t^2})(3 + {t^2})}}} $$

$$ = {1 \over 2}\int\limits_0^1 {{{(3 + {t^2}) - ({t^2} + 1)} \over {({t^2} + 1)(3 + {t^2})}}} dt + {1 \over 8}\int\limits_0^1 {{{(1 + 3{t^2}) - 3(3 + {t^2})} \over {(1 + 3{t^2})(3 + {t^2})}}} dt$$

$$ = {1 \over 2}\int\limits_0^1 {{{dt} \over {1 + {t^2}}} - {1 \over 2}\int\limits_0^1 {{{dt} \over {{t^2} + 3}} + {1 \over 8}\int\limits_0^1 {{{dt} \over {{t^2} + 3}} - {3 \over 8}\int\limits_0^1 {{{dt} \over {(1 + 3{t^2})}}} } } } $$

$$ = {1 \over 2}\int\limits_0^1 {{{dt} \over {{t^2} + 1}} - {3 \over 8}\int\limits_0^1 {{{dt} \over {{t^2} + 3}} - {3 \over 8}\int\limits_0^1 {{{dt} \over {1 + 3{t^2}}}} } } $$

$$ = {1 \over 2}({\tan ^{ - 1}}(t))_0^1 - {3 \over {8\sqrt 3 }}\left( {{{\tan }^{ - 1}}\left( {{t \over {\sqrt 3 }}} \right)} \right)_0^1 - {3 \over {8\sqrt 3 }}\left( {{{\tan }^{ - 1}}\left( {\sqrt 3 t} \right)} \right)_0^1$$

$$ = {1 \over 2}\left( {{\pi  \over 4}} \right) - {{\sqrt 3 } \over 8}\left( {{\pi  \over 6}} \right) - {{\sqrt 3 } \over 8}\left( {{\pi  \over 3}} \right)$$

$$ = {\pi  \over 8} - {{\sqrt 3 } \over {16}}\pi $$

$$ = {\pi  \over 8}\left( {1 - {{\sqrt 3 } \over 2}} \right)$$

</details>

---

### Q244. (JEE MAIN 2021 · medium)

If $${U_n} = \left( {1 + {1 \over {{n^2}}}} \right)\left( {1 + {{{2^2}} \over {{n^2}}}} \right)^2.....\left( {1 + {{{n^2}} \over {{n^2}}}} \right)^n$$, then $$\mathop {\lim }\limits_{n \to \infty } {({U_n})^{{{ - 4} \over {{n^2}}}}}$$ is equal to :

A. $${{{e^2}} \over {16}}$$
B. $${4 \over e}$$
C. $${{16} \over {{e^2}}}$$
D. $${4 \over {{e^2}}}$$

**Answer:** A

<details><summary>Solution</summary>

$${U_n} = \prod\limits_{r = 1}^n {{{\left( {1 + {{{r^2}} \over {{n^2}}}} \right)}^r}} $$

$$L = \mathop {\lim }\limits_{n \to \infty } {({U_n})^{ - 4/{n^2}}}$$

$$\log L = \mathop {\lim }\limits_{n \to \infty } {{ - 4} \over {{n^2}}}\sum\limits_{r = 1}^n {\log {{\left( {1 + {{{r^2}} \over {{n^2}}}} \right)}^r}} $$

$$ \Rightarrow \log L = \mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 1}^n { - {{4r} \over n}.{1 \over n}\log \left( {1 + {{{r^2}} \over {{n^2}}}} \right)} $$

$$ \Rightarrow \log L =  - 4\int\limits_0^1 {x\log (1 + {x^2})\,dx} $$

put 1 + x^{2} = t

Now, 2xdx = dt

$$ =  - 2\int\limits_1^2 {\log (t)dt =  - 2[t\log t - t]_1^2} $$

$$ \Rightarrow \log L =  - 2(2\log 2 - 1)$$

$$\therefore$$ $$L = {e^{ - 2(2\log 2 - 1)}}$$

$$ = {e^{ - 2\left( {\log \left( {{4 \over e}} \right)} \right)}}$$

$$ = {e^{\log {{\left( {{4 \over e}} \right)}^2}}}$$

$$ = {\left( {{e \over 4}} \right)^2} = {{{e^2}} \over {16}}$$

</details>

---

### Q245. (JEE MAIN 2021 · medium)

$$\int\limits_6^{16} {{{{{\log }_e}{x^2}} \over {{{\log }_e}{x^2} + {{\log }_e}({x^2} - 44x + 484)}}dx} $$ is equal to :

A. 6
B. 8
C. 5
D. 10

**Answer:** C

<details><summary>Solution</summary>

Let $$I = \int\limits_6^{16} {{{{{\log }_e}{x^2}} \over {{{\log }_e}{x^2} + {{\log }_e}({x^2} - 44x + 484)}}dx} $$

$$I = \int\limits_6^{16} {{{{{\log }_e}{x^2}} \over {{{\log }_e}{x^2} + {{\log }_e}({x^2} - 22)}}dx} $$ .... (1)

We know,

$$\int\limits_a^b {f(x)dx}  = \int\limits_a^b {f(a + b - x)} \,dx$$ (king)

So, $$I = \int\limits_6^{16} {{{{{\log }_e}{{(22 - x)}^2}} \over {{{\log }_e}{{(22 - x)}^2} + {{\log }_e}{{(21 - (22 - x))}^2}}}} $$

$$I = \int\limits_6^{16} {{{{{\log }_e}{{(22 - x)}^2}} \over {{{\log }_e}{x^2} + {{\log }_e}{{(22 - x)}^2}}}dx} $$ .... (2)

(1) + (2)

$$2I = \int\limits_6^{16} {1.\,dx}  = 10$$

I = 5

</details>

---

### Q246. (JEE MAIN 2021 · hard)

If the value of the integral 
$$\int\limits_0^5 {{{x + [x]} \over {{e^{x - [x]}}}}dx = \alpha {e^{ - 1}} + \beta } $$, where $$\alpha$$, $$\beta$$ $$\in$$ R, 5$$\alpha$$ + 6$$\beta$$ = 0, and [x] denotes the greatest integer less than or equal to x; then the value of ($$\alpha$$ + $$\beta$$)^{2} is equal to :

A. 100
B. 25
C. 16
D. 36

**Answer:** B

<details><summary>Solution</summary>

$$I = \int\limits_0^5 {{{x + [x]} \over {{e^{x - [x]}}}}dx = \alpha {e^{ - 1}} + \beta } $$

$$I = \int\limits_0^1 {{x \over {{e^x}}}dx + \int\limits_1^2 {{{x + 1} \over {{e^{x - 1}}}}dx + \int\limits_2^3 {{{x + 2} \over {{e^{x - 2}}}}dx + \int\limits_3^4 {{{x + 3} \over {{e^{x - 3}}}}dx + \int\limits_4^5 {{{x + 4} \over {{e^{x - 4}}}}dx} } } } } $$

Let $$I = {I_1} + {I_2} + {I_3} + {I_4} + {I_5}$$

Here, $${I_2} = \int\limits_1^2 {{{x + 1} \over {{e^{x - 1}}}}dx} $$ Put $$x = t + 1 \Rightarrow dx = dt$$

$$ = \int\limits_0^1 {{{t + 2} \over {{e^t}}}dt = \int\limits_0^1 {{t \over {{e^t}}}dt + \int\limits_0^1 {{2 \over {{e^t}}}dt} } } $$

$${I_2} = {I_1} + 2\int\limits_0^1 {{e^{ - t}}dt = {I_1} + 2(1 - {e^{ - 1}})} $$

Similarly,

$${I_3} = {I_1} + 4(1 - {e^{ - 1}})$$

$${I_4} = {I_1} + 6(1 - {e^{ - 1}})$$

$${I_5} = {I_1} + 8(1 - {e^{ - 1}})$$

$$I = {I_1} + {I_2} + {I_3} + {I_4} + {I_5} = 5{I_1} + (2 + 4 + 6 + 8)(1 - {e^{ - 1}})$$

$$ = 5{I_1} + 20(1 - {e^{ - 1}})$$

$${I_1} = \int_0^1 {x{e^{ - 1}}dx =  - [{e^{ - x}}(x + 1)_0^1 = 1 - 2{e^{ - 1}}} $$

$$\therefore$$ $$5{I_1} + 20(1 - {e^{ - 1}}) = 5(1 - 2{e^{ - 1}}) + 20(1 - {e^{ - 1}}) = 25 - 30{e^{ - 1}}$$

$$\therefore$$ $$\alpha$$ = $$-$$30, $$\beta$$ = 25

Also it satisfy $$5\alpha  + 6\beta  = 0$$

Now, $${(\alpha  + \beta )^2} = {( - 30 + 25)^2} = {( - 5)^2} = 25$$

</details>

---

### Q247. (JEE MAIN 2021 · medium)

The value of $$\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {\left( {{{1 + {{\sin }^2}x} \over {1 + {\pi ^{\sin x}}}}} \right)} \,dx$$ is

A. $${\pi  \over 2}$$
B. $${{5\pi } \over 4}$$
C. $${{3\pi } \over 4}$$
D. $${{3\pi } \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

$$I = \int\limits_0^{{\pi  \over 2}} {{{(1 + {{\sin }^2}x)} \over {(1 + {\pi ^{\sin x}})}} + {{{\pi ^{\sin x}}(1 + {{\sin }^2}x)} \over {(1 + {\pi ^{\sin x}})}}} dx$$

$$I = \int_0^{{\pi  \over 2}} {(1 + {{\sin }^2}x)\,dx} $$

$$I = {\pi  \over 2} + {\pi  \over 2}.{1 \over 2} = {{3\pi } \over 4}$$

</details>

---

### Q248. (JEE MAIN 2021 · medium)

The value of $$\int\limits_{{{ - 1} \over {\sqrt 2 }}}^{{1 \over {\sqrt 2 }}} {{{\left( {{{\left( {{{x + 1} \over {x - 1}}} \right)}^2} + {{\left( {{{x - 1} \over {x + 1}}} \right)}^2} - 2} \right)}^{{1 \over 2}}}dx} $$ is :

A. log_{e} 4
B. log_{e} 16
C. 2log_{e} 16
D. 4log_{e} (3 + 2$${\sqrt 2 }$$)

**Answer:** B

<details><summary>Solution</summary>

$$\sqrt {{{\left( {{{x + 1} \over {x - 1}}} \right)}^2} + {{\left( {{{x - 1} \over {x + 1}}} \right)}^2} - 2} $$

$$ = \sqrt {{{\left( {{{x + 1} \over {x - 1}} - {{x - 1} \over {x + 1}}} \right)}^2}} $$

$$ = \left| {{{x + 1} \over {x - 1}} - {{x - 1} \over {x + 1}}} \right|$$

$$ = \left| {{{{{(x + 1)}^2} - {{(x - 1)}^2}} \over {{x^2} - 1}}} \right|$$

$$ = \left| {{{{x^2} + 2x + 1 - {x^2} + 2x - 1} \over {{x^2} - 1}}} \right|$$

$$ = \left| {{{4x} \over {{x^2} - 1}}} \right|$$

$$\therefore$$ $$I = \int\limits_{ - {1 \over {\sqrt 2 }}}^{{1 \over {\sqrt 2 }}} {{{\left[ {{{\left( {{{x + 1} \over {x - 1}}} \right)}^2} + {{\left( {{{x - 1} \over {x + 1}}} \right)}^2} - 2} \right]}^{{1 \over 2}}}dx} $$

$$I = \int\limits_{{1 \over {\sqrt 2 }}}^{{1 \over {\sqrt 2 }}} {\left| {{{4x} \over {{x^2} - 1}}} \right|dx} $$

Let $$f(x) = \left| {{{4x} \over {{x^2} - 1}}} \right|$$

$$\therefore$$ $$f( - x) = \left| {{{4( - x)} \over {{{( - x)}^2} - 1}}} \right| = \left| {{{ - 4x} \over {{x^2} - 1}}} \right| = \left| {{{4x} \over {{x^2} - 1}}} \right|$$

$$ \Rightarrow f(x) = f( - x)$$

$$\therefore$$ f(x) is a even function.

$$\therefore$$ $$I = 2\int_0^{{1 \over {\sqrt 2 }}} {\left| {{{4x} \over {{x^2} - 1}}} \right|dx} $$

Using property, If f(x) is an even function then,

$$\int_{ - a}^a {f(x) = 2\int_0^a {f(x)dx} } $$

x > 0 when $$x \in \left[ {0,{1 \over {\sqrt 2 }}} \right]$$

$$\Rightarrow$$ x^{2} > 0 when $$x \in \left[ {0,{1 \over {\sqrt 2 }}} \right]$$

$$\Rightarrow$$ x^{2} $$-$$ 1 $$ \Rightarrow {1 \over {{x^2} - 1}} $$ \Rightarrow {{4x} \over {{x^2} - 1}} $$\therefore$$ $$\left| {{{4x} \over {{x^2} - 1}}} \right| =  - {{4x} \over {{x^2} - 1}}$$ when $$x \in \left[ {0,{1 \over {\sqrt 2 }}} \right]$$

$$\therefore$$ $$I = 2\int_0^{{1 \over {\sqrt 2 }}} { - \left( {{{4x} \over {{x^2} - 1}}} \right)dx} $$

$$ =  - 4\int_0^{{1 \over {\sqrt 2 }}} {{{2x} \over {{x^2} - 1}}dx} $$

$$ =  - 4\left[ {{{\log }_e}\left| {{x^2} - 1} \right|} \right]_0^{{1 \over {\sqrt 2 }}}$$

$$ =  - 4\left[ {\log \left| {{1 \over 2} - 1} \right| - \log \left| { - 1} \right|} \right]$$

$$ =  - 4{\log _e}\left| { - {1 \over 2}} \right|$$

$$ =  - 4{\log _e}{1 \over 2}$$

$$ =  - 4\log _e^{{2^{ - 1}}}$$

$$ = 4\log _e^2$$

$$ = \log _e^{{2^4}}$$

$$ = \log _e^{16}$$

</details>

---

### Q249. (JEE MAIN 2021 · medium)

The value of 

$$\mathop {\lim }\limits_{n \to \infty } {1 \over n}\sum\limits_{r = 0}^{2n - 1} {{{{n^2}} \over {{n^2} + 4{r^2}}}} $$ is :

A. $${1 \over 2}{\tan ^{ - 1}}(2)$$
B. $${1 \over 2}{\tan ^{ - 1}}(4)$$
C. $${\tan ^{ - 1}}(4)$$
D. $${1 \over 4}{\tan ^{ - 1}}(4)$$

**Answer:** B

<details><summary>Solution</summary>

$$L = \mathop {\lim }\limits_{n \to \infty } {1 \over n}\sum\limits_{r = 0}^{2n - 1} {{1 \over {1 + 4{{\left( {{r \over n}} \right)}^2}}}} $$

$$ \Rightarrow L = \int\limits_0^2 {{1 \over {1 + 4{x^2}}}dx} $$

$$ \Rightarrow L = \left. {{1 \over 2}{{\tan }^{ - 1}}(2x)} \right|_0^2 \Rightarrow L = {1 \over 2}{\tan ^{ - 1}}4$$

</details>

---

### Q250. (JEE MAIN 2021 · medium)

Let f : (a, b) $$\to$$ R be twice differentiable function such that $$f(x) = \int_a^x {g(t)dt} $$ for a differentiable function g(x). If f(x) = 0 has exactly five distinct roots in (a, b), then g(x)g'(x) = 0 has at least :

A. twelve roots in (a, b)
B. five roots in (a, b)
C. seven roots in (a, b)
D. three roots in (a, b)

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \int_a^x {g(t)dt} $$

$$ \Rightarrow $$ f′(x) = g(x)

$$ \Rightarrow $$ f′'(x) = g'(x)

Given, g(x).g'(x) = 0

$$ \Rightarrow $$ f′(x).f′'(x) = 0

Also given f(x) has exactly 5 roots.

So from Rolle's theorem we can say,

f′(x) has 4 roots and f′'(x) has 3 roots.

$$ \therefore $$ f′(x).f′'(x) = 0 has 4 + 3 = 7 roots.

</details>

---

### Q251. (JEE MAIN 2021 · medium)

The value of $$\mathop {\lim }\limits_{n \to \infty } {1 \over n}\sum\limits_{j = 1}^n {{{(2j - 1) + 8n} \over {(2j - 1) + 4n}}} $$ is equal to :

A. $$5 + {\log _e}\left( {{3 \over 2}} \right)$$
B. $$2 - {\log _e}\left( {{2 \over 3}} \right)$$
C. $$3 + 2{\log _e}\left( {{2 \over 3}} \right)$$
D. $$1 + 2{\log _e}\left( {{3 \over 2}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } {1 \over n}\sum\limits_{j = 1}^n {{{\left( {{{2j} \over n} - {1 \over n} + 8} \right)} \over {\left( {{{2j} \over n} - {1 \over n} + 4} \right)}}} $$

$$\int\limits_0^1 {{{2x + 8} \over {2x + 4}}dx = \int\limits_0^1 {dx + \int\limits_0^1 {{4 \over {2x + 4}}} dx} } $$

$$ = 1 + 4{1 \over 2}(\ln |2x + 4|)_0^1$$

$$ = 1 + 2\ln \left( {{3 \over 2}} \right)$$

</details>

---

### Q252. (JEE MAIN 2021 · hard)

The value of the definite integral

$$\int\limits_{ - {\pi  \over 4}}^{{\pi  \over 4}} {{{dx} \over {(1 + {e^{x\cos x}})({{\sin }^4}x + {{\cos }^4}x)}}} $$ is equal to :

A. $$ - {\pi  \over 2}$$
B. $${\pi  \over {2\sqrt 2 }}$$
C. $$ - {\pi  \over 4}$$
D. $${\pi  \over {\sqrt 2 }}$$

**Answer:** B

<details><summary>Solution</summary>

$$I = \int\limits_{ - {\pi  \over 4}}^{{\pi  \over 4}} {{{dx} \over {(1 + {e^{x\cos x}})({{\sin }^4}x + {{\cos }^4}x)}}} $$ .... (1)

Using $$\int\limits_a^b {f(x)dx = \int\limits_a^b {f(a + b - x)dx} } $$

$$I = \int\limits_{ - {\pi  \over 4}}^{{\pi  \over 4}} {{{dx} \over {(1 + {e^{ - x\cos x}})({{\sin }^4}x + {{\cos }^4}x)}}} $$

Add (1) and (2)

$$2I = \int\limits_{ - {\pi  \over 4}}^{{\pi  \over 4}} {{{dx} \over {{{\sin }^4}x + {{\cos }^4}x}}} $$

$$2I = 2\int\limits_0^{{\pi  \over 4}} {{{dx} \over {{{\sin }^4}x + {{\cos }^4}x}}} $$

$$I = \int\limits_0^{{\pi  \over 4}} {{{\left( {1 + {1 \over {{{\tan }^2}x}}} \right){{\sec }^2}x} \over {{{\left( {\tan  - {1 \over {\tan x}}} \right)}^2} + 2}}} dx$$

$$\tan x - {1 \over {\tan x}} = t$$

$$\left( {1 + {1 \over {{{\tan }^2}x}}} \right){\sec ^2}xdx = dt$$

$$I = \int\limits_{ - \infty }^0 {{{dt} \over {{t^2} + 2}}}  = \left[ {{1 \over {\sqrt 2 }}{{\tan }^{ - 1}}\left( {{t \over {\sqrt 2 }}} \right)} \right]_{ - \infty }^0$$

$$I = 0 - {1 \over {\sqrt 2 }}\left( { - {\pi  \over 2}} \right) = {\pi  \over {2\sqrt 2 }}$$

</details>

---

### Q253. (JEE MAIN 2021 · medium)

If $$f(x) = \left\{ {\matrix{
   {\int\limits_0^x {\left( {5 + \left| {1 - t} \right|} \right)dt,} } & {x > 2}  \cr 
   {5x + 1,} & {x \le 2}  \cr 

 } } \right.$$, then

A. f(x) is not continuous at x = 2
B. f(x) is everywhere differentiable
C. f(x) is continuous but not differentiable at x = 2
D. f(x) is not differentiable at x = 1

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \int\limits_0^1 {(5 + (1 - t))dt + \int\limits_1^x {(5 + (t - 1))dt} } $$

$$ = \left. {6 - {1 \over 2} + \left( {4t + {{{t^2}} \over 2}} \right)} \right|_1^x$$

$$ = {{11} \over 2} + 4x + {{{x^2}} \over 2} - 4 - {1 \over 2}$$

$$ = {{{x^2}} \over 2} + 4x - 1$$

$$f({2^ + }) = 2 + 8 + 1 = 11$$

$$f(2) = f({2^ - }) = 5 \times 2 + 1 = 11$$

$$\Rightarrow$$ continuous at x = 2

Clearly differentiable at x = 1

Lf' (2) = 5

Rf' (2) = 6

$$\Rightarrow$$ Not differentiable at x = 2

</details>

---

### Q254. (JEE MAIN 2021 · easy)

The value of the 

integral $$\int\limits_{ - 1}^1 {\log \left( {x + \sqrt {{x^2} + 1} } \right)dx} $$ is :

A. 2
B. 0
C. $$-$$1
D. 1

**Answer:** B

<details><summary>Solution</summary>

Let $$I = \int\limits_{ - 1}^1 {\log \left( {x + \sqrt {{x^2} + 1} } \right)dx} $$

$$\because$$ $$\log \left( {x + \sqrt {{x^2} + 1} } \right)$$ is an odd function

$$\therefore$$ I = 0

</details>

---

### Q255. (JEE MAIN 2021 · medium)

The value of the definite integral $$\int\limits_{\pi /24}^{5\pi /24} {{{dx} \over {1 + \root 3 \of {\tan 2x} }}} $$ is :

A. $${\pi  \over 3}$$
B. $${\pi  \over 6}$$
C. $${\pi  \over {12}}$$
D. $${\pi  \over {18}}$$

**Answer:** C

<details><summary>Solution</summary>

Let $$I = \int\limits_{\pi /24}^{5\pi /24} {{{{{(\cos 2x)}^{1/3}}} \over {{{(\cos 2x)}^{1/3}} + {{(\sin 2x)}^{1/3}}}}dx} $$ ...... (i)

$$ \Rightarrow I = \int\limits_{\pi /2}^{5\pi /24} {{{{{\left( {\cos \left\{ {2\left( {{\pi  \over 4} - x} \right)} \right\}} \right)}^{{1 \over 3}}}} \over {{{\left( {\cos \left\{ {2\left( {{\pi  \over 4} - x} \right)} \right\}} \right)}^{{1 \over 3}}} + {{\left( {\sin \left\{ {2\left( {{\pi  \over 4} - x} \right)} \right\}} \right)}^{{1 \over 3}}}}}} dx\left\{ {\int\limits_a^b {f(x)dx = \int\limits_a^b {f(a + b - x)dx} } } \right\}$$

So, $$I = \int\limits_{\pi /24}^{5\pi /24} {{{{{(\sin 2x)}^{1/3}}} \over {{{(\sin 2x)}^{1/3}} + {{(\sin 2x)}^{1/3}}}}dx} $$ ..... (ii)

Hence, $$2I = \int\limits_{\pi /24}^{5\pi /24} {dx} $$ [(i) + (ii)]

$$ \Rightarrow 2I = {{4\pi } \over {24}} \Rightarrow I = {\pi  \over {12}}$$

</details>

---

### Q256. (JEE MAIN 2021 · medium)

Let $$f:[0,\infty ) \to [0,\infty )$$ be defined as $$f(x) = \int_0^x {[y]dy} $$

where [x] is the greatest integer less than or equal to x. Which of the following is true?

A. f is continuous at every point in $$[0,\infty )$$ and differentiable except at the integer points.
B. f is both continuous and differentiable except at the integer points in $$[0,\infty )$$.
C. f is continuous everywhere except at the integer points in $$[0,\infty )$$.
D. f is differentiable at every point in $$[0,\infty )$$.

**Answer:** A

<details><summary>Solution</summary>

$$f:[0,\infty ) \to [0,\infty ),f(x) = \int_0^x {[y]dy} $$

Let $$x = n + f,f \in (0,1)$$

So, $$f(x) = 0 + 1 + 2 + ... + (n - 1) + \int\limits_n^{n + f} {n\,dy} $$

$$f(x) = {{n(n - 1)} \over 2} + nf$$

$$ = {{[x]([x] - 1)} \over 2} + [x]\{ x\} $$

Note $$\mathop {\lim }\limits_{x \to {n^ + }} f(x) = {{n(n - 1)} \over 2},\mathop {\lim }\limits_{x \to {n^ - }} f(x) = {{(n - 1)(n - 2)} \over 2} + (n - 1)$$

$$ = {{n(n - 1)} \over 2}$$

$$f(x) = {{n(n - 1)} \over 2}(n \in {N_0})$$

so f(x) is cont. $$\forall$$ x $$\ge$$ 0 nd diff. except at integer points

</details>

---

### Q257. (JEE MAIN 2021 · hard)

If $$\int\limits_0^{100\pi } {{{{{\sin }^2}x} \over {{e^{\left( {{x \over \pi } - \left[ {{x \over \pi }} \right]} \right)}}}}dx = {{\alpha {\pi ^3}} \over {1 + 4{\pi ^2}}},\alpha  \in R} $$ where [x] is the greatest integer less than or equal to x, then the value of $$\alpha$$ is :

A. 200 (1 $$-$$ e^{$$-$$1})
B. 100 (1 $$-$$ e)
C. 50 (e $$-$$ 1)
D. 150 (e^{$$-$$1} $$-$$ 1)

**Answer:** A

<details><summary>Solution</summary>

$$I = \int_0^{100\pi } {{{{{\sin }^2}x} \over {{e^{\left( {{x \over \pi } - \left[ {{x \over \pi }} \right]} \right)}}}}dx} $$

$$\because$$ Integrand is periodic with period 1

$$\therefore$$ $$I = 100\int_0^\pi  {{{{{\sin }^2}x} \over {{e^{\left\{ {{x \over \pi }} \right\}}}}}} dx$$

Let $${x \over \pi } = t \Rightarrow dx = \pi dt$$

$$ = 100\pi \int_0^1 {{{{{\sin }^2}(\pi t)dt} \over {{e^t}}}} $$

$$ = 50\pi \int_0^1 {{e^{ - t}}(1 - \cos 2\pi t)dt} $$

$$ = 50\pi \int_0^1 {{e^{ - t}}dt - 50\pi \int_0^1 {{e^{ - t}}} \cos (2\pi t)dt} $$

$$ =  - 50\left[ {{e^{ - t}}} \right]_0^1 - 50\pi \left[ {{{{e^{ - t}}} \over {1 + 4{\pi ^2}}}( - \cos 2\pi t + 2\pi \sin 2\pi t)} \right]_0^1$$

$$ =  - 50\pi ({e^{ - 1}} - 1) - {{50\pi } \over {1 + 4{\pi ^2}}}({e^{ - 1}}( - 1 + 0) - ( - 1 + 0))$$

$$ =  - 50\pi ({e^{ - 1}} - 1) - {{50\pi (1 - {e^{ - 1}})} \over {1 + 4{\pi ^2}}}$$

$$ = {{200{\pi ^3}(1 - {e^{ - 1}})} \over {1 + 4{\pi ^2}}} = {{\alpha {\pi ^3}} \over {1 + 4{\pi ^3}}}$$ (Given)

$$\therefore$$ $$\alpha  = 200(1 - {e^{ - 1}})$$

</details>

---

### Q258. (JEE MAIN 2021 · medium)

If [x] denotes the greatest integer less than or equal to x, then the value of the integral $$\int_{ - \pi /2}^{\pi /2} {[[x] - \sin x]dx} $$ is equal to :

A. $$-$$ $$\pi$$
B. $$\pi$$
C. 0
D. 1

**Answer:** A

<details><summary>Solution</summary>

$$I = \int_{ - \pi /2}^{\pi /2} {[[x] - \sin x]dx} $$

$$ = \int_{ - \pi /2}^{\pi /2} {\left( {[x] + [ - \sin x]} \right)dx} $$

$$ = \int_0^{\pi /2} {\left( {[x] + [ - \sin x] + [ - x] + [\sin x]} \right)} dx$$

$$ = \int_0^{\pi /2} {( - 2)dx} $$

$$ =  - \pi $$

</details>

---

### Q259. (JEE MAIN 2021 · medium)

If the real part of the complex number $${(1 - \cos \theta  + 2i\sin \theta )^{ - 1}}$$ is $${1 \over 5}$$ for $$\theta  \in (0,\pi )$$, then the value of the integral $$\int_0^\theta  {\sin x} dx$$ is equal to:

A. 1
B. 2
C. $$-$$1
D. 0

**Answer:** A

<details><summary>Solution</summary>

$$z = {1 \over {1 - \cos \theta  + 2i\sin \theta }}$$

$$ = {{2{{\sin }^2}{\theta  \over 2} - 2i\sin \theta } \over {{{(1 - \cos \theta )}^2} + 4{{\sin }^2}\theta }}$$

$$ = {{\sin {\theta  \over 2} - 2i\cos {\theta  \over 2}} \over {2\sin {\theta  \over 2}\left( {{{\sin }^2}{\theta  \over 2} + 4{{\cos }^2}{\theta  \over 2}} \right)}}$$

$${\mathop{\rm Re}\nolimits} (z) = {1 \over {2\left( {{{\sin }^2}{\theta  \over 2} + 4{{\cos }^2}{\theta  \over 2}} \right)}} = {1 \over 5}$$

$$\sin {{2\theta } \over 2} + 4{\cos ^2}{\theta  \over 2} = {5 \over 2}$$$$1 - {\cos ^2}{\theta  \over 2} + 4\cos {\theta  \over 2} = {5 \over 2}$$

$$3{\cos ^2}{\theta  \over 2} = {1 \over 2}$$

$${\theta  \over 2} = n\pi  \pm {\pi  \over 4}$$

$$\theta  = 2n\pi  \pm {\pi  \over 2}$$

$$\theta  \in (0,\pi )$$

$$ \therefore $$ $$\theta  = {\pi  \over 2}$$

$$\int\limits_0^{{\pi  \over 2}} {\sin \theta d\theta  = {{[ - \cos \theta ]}_0}^{{\pi  \over 2}}} $$

$$ =  - (0 - 1)$$

$$ = 1$$

</details>

---

### Q260. (JEE MAIN 2021 · medium)

Let $$g(t) = \int_{ - \pi /2}^{\pi /2} {\cos \left( {{\pi  \over 4}t + f(x)} \right)} dx$$, where $$f(x) = {\log _e}\left( {x + \sqrt {{x^2} + 1} } \right),x \in R$$. Then which one of the following is correct?

A. g(1) = g(0)
B. $$\sqrt 2 g(1) = g(0)$$
C. $$g(1) = \sqrt 2 g(0)$$
D. g(1) + g(0) = 0

**Answer:** B

<details><summary>Solution</summary>

$$\because$$ $$f(x) = \ln \left( {x + \sqrt {{x^2} + 1} } \right)$$

$$\therefore$$ $$f(x) + f( - x) = \ln \left( {\sqrt {{x^2} + 1}  + x} \right) + \ln \left( {\sqrt {{x^2} + 1}  - x} \right)$$

$$\therefore$$ $$f(x) + f( - x) = 0$$ .... (i)

$$\because$$ $$g(t) = \int_{ - \pi /2}^{\pi /2} {\cos \left( {{\pi  \over 4}t + f(x)} \right)} dx$$

$$ = \int_0^{\pi /2} {\left\{ {\cos \left( {{\pi  \over 4}t + f(x)} \right) + \cos \left( {{\pi  \over 4}t + f( - x)} \right)} \right\}} dx$$

$$ = \int_0^{\pi /2} {\left\{ {\cos \left( {{{\pi t} \over 4} + f(x)} \right) + \cos \left( {{{\pi t} \over 4} - f(x)} \right)} \right\}dx} $$

$$g(t) = 2\int_0^{\pi /2} {\cos {{\pi t} \over 4}.\cos (f(x))dx} $$

$$\therefore$$ $$g(1) = \sqrt 2 \int_0^{\pi /2} {\cos \left( {f(x)} \right)} dx$$ and 

$$g(0) = 2\int_0^{\pi /2} {\cos \left( {f(x)} \right)} dx$$

$$\therefore$$ $$\sqrt 2 g(1) = g(0)$$

</details>

---

### Q261. (JEE MAIN 2021 · medium)

Let a be a positive real number such that $$\int_0^a {{e^{x - [x]}}} dx = 10e - 9$$ where [ x ] is the greatest integer less than or equal to x. Then a is equal to:

A. $$10 - {\log _e}(1 + e)$$
B. $$10 + {\log _e}2$$
C. $$10 + {\log _e}3$$
D. $$10 + {\log _e}(1 + e)$$

**Answer:** B

<details><summary>Solution</summary>

a > 0

Let $$n \le a < n + 1,n \in W$$

 $$a=\matrix{
   {[a]} &  +  & {\{ a\} }  \cr 
    \Downarrow  & {} &  \Downarrow   \cr 
   {G.I.F.} & {} & {Fractional\,part}  \cr 

 } $$

Here [ a ] = n

Now, $$\int_0^a {{e^{x - [x]}}} dx = 10e - 9$$

$$ \Rightarrow \int\limits_0^n {{e^{\{ x\} }}dx}  + \int\limits_n^a {{e^{x - [x]}}dx}  = 10e - 9$$

$$\therefore$$ $$n\int\limits_0^1 {{e^x}dx}  + \int\limits_n^a {{e^{x - n}}dx}  = 10e - 9$$

$$ \Rightarrow n(e - 1) + ({e^{a - n}} - 1) = 10e - 9$$

$$\therefore$$ n = 0 and {a} = log_{e} 2

So, $$a = [a] + \{ a\}  = (10 + {\log _e}2)$$

$$\Rightarrow$$ Option (2) is correct.

</details>

---

### Q262. (JEE MAIN 2021 · hard)

The value of the integral $$\int\limits_{ - 1}^1 {{{\log }_e}(\sqrt {1 - x}  + \sqrt {1 + x} )dx} $$ is equal to:

A. $${1 \over 2}{\log _e}2 + {\pi  \over 4} - {3 \over 2}$$
B. $$2{\log _e}2 + {\pi  \over 4} - 1$$
C. $${\log _e}2 + {\pi  \over 2} - 1$$
D. $$2{\log _e}2 + {\pi  \over 2} - {1 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

$$\int\limits_{ - 1}^1 {{{\log }_e}(\sqrt 1  - x + \sqrt {1 + x} )dx} $$

We know, $$\int\limits_{ - a}^a {f(x)dx = 2\int\limits_0^a {f(x)dx} } $$

So, $$2\int\limits_0^1 {{{\log }_e}(\sqrt 1  - x + \sqrt {1 + x} )dx} $$

$$l = 2\int\limits_0^1 {{{\log }_e}(\sqrt 1  - x + \sqrt {1 + x} ).1dx} $$

$$ \Rightarrow {l \over 2} = {\log _e}(\sqrt {1 - x}  + \sqrt {1 + x} ).\,x]_0^1 - \int\limits_0^1 {{{{1 \over {2\sqrt {1 + x} }} - {1 \over {2\sqrt {1 - x} }}} \over {\sqrt {1 - x}  + \sqrt {1 + x} }}.\,x\,dx} $$

$$ \Rightarrow {l \over 2} = {\log _e}\sqrt 2  - {1 \over 2}\int\limits_0^1 {\left( {{{\sqrt {1 - x}  - \sqrt {1 + x} } \over {\sqrt {1 - x}  + \sqrt {1 + x} }}} \right){x \over {\sqrt {1 - {x^2}} }}dx} $$

$$ \Rightarrow {l \over 2} = {\log _e}\sqrt 2  - {1 \over 2}\int\limits_0^1 {\left( {{{(1 - x) + (1 + x) - 2\sqrt {1 - {x^2}} } \over {(1 - x) - (1 + x)}}} \right){x \over {\sqrt {1 - {x^2}} }}dx} $$

$$ \Rightarrow {l \over 2} = {\log _e}\sqrt 2  - {1 \over 2}\int\limits_0^1 {{{2(1 - \sqrt {1 - {x^2}} )} \over { - 2x}}.{x \over {\sqrt {1 - {x^2}} }}dx} $$

$$ \Rightarrow {l \over 2} = {\log _e}\sqrt 2  + {1 \over 2}\int\limits_0^1 {\left( {{1 \over {\sqrt {1 - {x^2}} }} - 1} \right)dx} $$

$$ \Rightarrow {l \over 2} = {\log _e}\sqrt 2  + {1 \over 2}[{\sin ^{ - 1}}x - x]_0^1$$

$$ \Rightarrow {l \over 2} = {\log _e}\sqrt 2  + {1 \over 2}\left( {{\pi  \over 2} - 1} \right)$$

$$\therefore$$ $$l = {\log _e}2 + {\pi  \over 2} - 1$$

</details>

---

### Q263. (JEE MAIN 2021 · medium)

Let g(x) = $$\int_0^x {f(t)dt} $$, where f is continuous function in [ 0, 3 ] such that $${1 \over 3}$$ $$ \le $$ f(t) $$ \le $$ 1 for all t$$\in$$ [0, 1] and 0 $$ \le $$ f(t) $$ \le $$ $${1 \over 2}$$ for all t$$\in$$ (1, 3]. The largest possible interval in which g(3) lies is :

A. $$\left[ { - 1, - {1 \over 2}} \right]$$
B. $$\left[ { - {3 \over 2}, - 1} \right]$$
C. [1, 3]
D. $$\left[ {{1 \over 3},2} \right]$$

**Answer:** D

<details><summary>Solution</summary>

Given, $g(x)=\int_0^x f(t) d t$

$\therefore g(3)=\int_0^3 f(t) d t=\int_0^1 f(t) d t+\int_1^3 f(t) d t$

$\Rightarrow \int_0^1 \frac{1}{3} d t+\int_1^3 0 \cdot d t \leq g(3) \leq \int_0^1 1 d t+\int_1^3 \frac{1}{2} d t$

$\Rightarrow \frac{1}{3} \leq g(3) \leq 1+1$

$\Rightarrow \frac{1}{3} \leq g(3) \leq 2$

</details>

---

### Q264. (JEE MAIN 2021 · medium)

Let f : R $$ \to $$ R be defined as f(x) = e^{$$-$$x}sinx. If F : [0, 1] $$ \to $$ R is a differentiable function with that F(x) = $$\int_0^x {f(t)dt} $$, then the value of $$\int_0^1 {(F'(x) + f(x)){e^x}dx} $$ lies in the interval

A. $$\left[ {{{331} \over {360}},{{334} \over {360}}} \right]$$
B. $$\left[ {{{330} \over {360}},{{331} \over {360}}} \right]$$
C. $$\left[ {{{335} \over {360}},{{336} \over {360}}} \right]$$
D. $$\left[ {{{327} \over {360}},{{329} \over {360}}} \right]$$

**Answer:** B

<details><summary>Solution</summary>

F(x) = $$\int_0^x {f(t)dt} $$

$$ \Rightarrow $$ F'(x) = f(x) by Leibnitz theorem

I = $$\int\limits_0^1 {(F'(x) + f(x)){e^x}dx = \int\limits_0^1 {2f(x){e^x}dx} } $$

$$I = \int\limits_0^1 {2\sin x\,dx} $$

$$I = 2(1 - \cos 1)$$

$$ = 2\left\{ {1 - \left( {1 - {{{1^2}} \over {2!}} + {{{1^4}} \over {4!}} - {1 \over {6!}} + ...} \right)} \right\}$$

$$ = 2\left\{ {1 - \left( {1 - {1 \over 2} + {1 \over {24}}} \right)} \right\} < 2(1 - \cos 1) < 2\left\{ {1 - \left( {1 - {1 \over 2} + {1 \over {24}} - {1 \over {720}}} \right)} \right\}$$

$${{330} \over {360}} < 2(1 - \cos 1) < {{331} \over {360}}$$

$${{330} \over {360}} < 1 < {{331} \over {360}}$$

</details>

---

### Q265. (JEE MAIN 2021 · medium)

If the integral 

$$\int_0^{10} {{{[\sin 2\pi x]} \over {{e^{x - [x]}}}}} dx = \alpha {e^{ - 1}} + \beta {e^{ - {1 \over 2}}} + \gamma $$, where $$\alpha$$, $$\beta$$, $$\gamma$$ are integers and [x] denotes the greatest integer less than or equal to x, then the value of $$\alpha$$ + $$\beta$$ + $$\gamma$$ is equal to :

A. 0
B. 10
C. 20
D. 25

**Answer:** A

<details><summary>Solution</summary>

Given integral

$$\int\limits_0^{10} {{{[\sin 2\pi x]} \over {{e^{x - [x]}}}}dx = 10\int\limits_0^1 {{{[\sin 2\pi x]} \over {{e^{\{ x\} }}}}dx} } $$ (using property of definite in.)

$$ = 10\left[ {\int\limits_0^{1/2} {0.dx}  + \int\limits_{1/2}^1 {{{ - 1} \over {{e^x}}}dx} } \right]$$

= $$ - 10\left[ {{{{e^{ - x}}} \over { - 1}}} \right]_{1/2}^1 = 10\left[ {{e^{ - 1}} - {e^{ - 1/2}}} \right]$$

$$ = 10{e^{ - 1}} - 10{e^{ - 1/2}}$$

comparing with the given relation,

$$\alpha$$ = 10, $$\beta$$ = $$-$$10, $$\gamma$$ = 0

$$\alpha$$ + $$\beta$$ + $$\gamma$$ = 0

Therefore, the correct answer is (A).

</details>

---

### Q266. (JEE MAIN 2021 · easy)

Which of the following statements is correct for the function g($$\alpha$$) for $$\alpha$$ $$\in$$ R such that 

$$g(\alpha ) = \int\limits_{{\pi  \over 6}}^{{\pi  \over 3}} {{{{{\sin }^\alpha }x} \over {{{\cos }^\alpha }x + {{\sin }^\alpha }x}}dx} $$

A. $$g(\alpha )$$ is a strictly increasing function
B. $$g(\alpha )$$ is an even function
C. $$g(\alpha )$$ has an inflection point at $$\alpha$$ = $$-$$$${1 \over 2}$$
D. $$g(\alpha )$$ is a strictly decreasing function

**Answer:** B

<details><summary>Solution</summary>

$$g(\alpha ) = \int\limits_{\pi /6}^{\pi /3} {{{{{\sin }^\alpha }\left( {{\pi  \over 2} - x} \right)} \over {{{\cos }^\alpha }\left( {{\pi  \over 2} - x} \right)x + {{\sin }^\alpha }\left( {{\pi  \over 2} - x} \right)}}dx} $$

$$ = \int\limits_{\pi /6}^{\pi /3} {{{{{\cos }^\alpha }x} \over {{{\sin }^\alpha }x + {{\cos }^\alpha }x}}dx} $$

$$ \therefore $$ $$2.g(\alpha ) = \int\limits_{\pi /6}^{\pi /3} {{{si{n^\alpha }x + {{\cos }^\alpha }x} \over {{{\sin }^\alpha }x + {{\cos }^\alpha }x}}dx}  = \int\limits_{\pi /6}^{\pi /3} {dx}  = {\pi  \over 3} - {\pi  \over 6} = {\pi  \over 6}$$

$$ \Rightarrow $$ $$g(\alpha ) = {\pi  \over {12}}$$ i.e. a constant function hence an even function.

</details>

---

### Q267. (JEE MAIN 2021 · medium)

Consider the integral 
$$I = \int_0^{10} {{{[x]{e^{[x]}}} \over {{e^{x - 1}}}}dx} $$, 
where [x] denotes the greatest integer less than or equal to x. Then the value of I is equal to :

A. 45 (e $$-$$ 1)
B. 45 (e + 1)
C. 9 (e + 1)
D. 9 (e $$-$$ 1)

**Answer:** A

<details><summary>Solution</summary>

$$I = \int_0^{10} {[x]\,.\,{e^{[x] + 1 - x}}} dx$$

$$ = \int_0^1 {0\,dx}  + \int_1^2 {{e^{2 - x}}dx + \int_2^3 {2\,.\,{e^{3 - x}}dx}  + \int_3^4 {3.{e^{4 - x}}dx} }  + ......... + \int_9^{10} {9\,{e^{10 - x}}dx} $$

$$ =  - \{ (1 - e) + 2(1 - e) + 3(1 - e) + ....... + 9(1 - e)\} $$

$$ = 45(e - 1)$$

</details>

---

### Q268. (JEE MAIN 2021 · medium)

Let P(x) = x^{2} + bx + c be a quadratic polynomial with real coefficients such that $$\int_0^1 {P(x)dx} $$ = 1 and P(x) leaves remainder 5 when it is divided by (x $$-$$ 2). Then the value of 9(b + c) is equal to :

A. 9
B. 11
C. 7
D. 15

**Answer:** C

<details><summary>Solution</summary>

$$(x - 2)Q(x) + 5 = {x^2} + bx + c$$

Put x = 2

5 = 2b + c + 4 .... (1)

$$\int_0^1 {({x^2} + bx + c)dx}  = 1$$

$$ \Rightarrow {1 \over 3} + {b \over 2} + c = 1$$

$${b \over 2} + c = {2 \over 3}$$ .... (2)

Solve (1) & (2)

$$b = {2 \over 9}$$

$$c = {5 \over 9}$$

9(b + c) = 7

</details>

---

### Q269. (JEE MAIN 2021 · medium)

Let $$f(x) = \int\limits_0^x {{e^t}f(t)dt + {e^x}} $$ be a differentiable function for all x$$\in$$R. Then f(x) equals :

A. $${e^{({e^{x - 1}})}}$$
B. $$2{e^{{e^x}}} - 1$$
C. $$2{e^{{e^x} - 1}} - 1$$
D. $${e^{{e^x}}} - 1$$

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \int\limits_0^x {{e^t}f(t)dt + {e^x}} $$ .... (1)

Differentiating both sides w.r.t. x

$$f'(x) = {e^x}.f(x) + {e^x}$$ (Using Newton L:eibnitz Theorem)

$$ \Rightarrow {{f'(x)} \over {f(x) + 1}} = {e^x}$$

Integrating w.r.t. x

$$\int {{{f'(x)} \over {f(x) + 1}}dx = \int {{e^x}dx} } $$

$$ \Rightarrow \ln (f(x) + 1) = {e^x} + c$$

Put x = 0

ln 2 = 1 + c ($$ \because $$ f(0) = 1, from equation (1))

$$ \therefore $$ $$\ln (f(x) + 1) = {e^x} + \ln 2 - 1$$

$$ \Rightarrow f(x) + 1 = 2.\,{e^{{e^x} - 1}}$$

$$ \Rightarrow f(x) = 2{e^{{e^x} - 1}} - 1$$

</details>

---

### Q270. (JEE MAIN 2021 · medium)

For x > 0, if $$f(x) = \int\limits_1^x {{{{{\log }_e}t} \over {(1 + t)}}dt} $$, then $$f(e) + f\left( {{1 \over e}} \right)$$ is equal to :

A. $${1 \over 2}$$
B. $$-$$1
C. 0
D. 1

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = \int_1^x {{{\ln t} \over {1 + t}}dt} $$

then $$f\left( {{1 \over x}} \right) = \int_1^{1/x} {{{\ln t} \over {1 + t}}dt} $$

Let $$t = {1 \over u} \Rightarrow dt =  - {1 \over {{u^2}}}du$$

$$ \Rightarrow f\left( {{1 \over x}} \right) = \int_1^x {{{\ln {1 \over u}} \over {1 + {1 \over u}}}\left( { - {1 \over {{u^2}}}} \right)dx} $$

$$f\left( {{1 \over x}} \right) = \int_1^x {{{\ln u} \over {u(1 + u)}}} du = \int_1^x {{{\ln t} \over {t(1 + t)}}dt} $$

$$ \therefore $$ $$f(x) + f\left( {{1 \over x}} \right) = \int_1^x {\ln t\left( {{1 \over {1 + t}} + {1 \over {t(1 + t)}}} \right)} dt$$

$$ = \int_1^x {\ln t\left( {{1 \over {1 + t}} + {1 \over t} - {1 \over {t + 1}}} \right)} dt$$

$$ = \int_1^x {{{\ln t} \over t}dt = {1 \over 2}{{(\ln x)}^2}} $$

$$ \therefore $$ $$f(e) + f\left( {{1 \over e}} \right) = {1 \over 2}{(\ln e)^2} = {1 \over 2}$$

</details>

---

### Q271. (JEE MAIN 2021 · medium)

The value of $$\int\limits_{ - \pi /2}^{\pi /2} {{{{{\cos }^2}x} \over {1 + {3^x}}}} dx$$ is :

A. $$2\pi $$
B. $${\pi  \over 2}$$
C. $$4\pi $$
D. $${\pi  \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

Let $$I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{{{\cos }^2}x} \over {1 + {3^x}}}} dx$$ .... (1)

Replace x with $$-$$x,

$$ \therefore $$ $$I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{{{\cos }^2}x} \over {1 + {1 \over {{3^x}}}}}} $$ .... (2)

Adding (1) and (2), we get,

$$2I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{{{\cos }^2}x + {3^x}{{\cos }^2}x} \over {1 + {3^x}}}} dx$$

$$ = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{{{\cos }^2}x(1 + {3^x})} \over {1 + {3^x}}}dx} $$

$$ = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{\cos }^2}x} \,dx$$

[$${{{\cos }^2}x}$$ is a even function as $$f(x) = f( - x)$$ for $${\cos ^2}x $$]

$$= 2\int\limits_0^{{\pi  \over 2}} {{{\cos }^2}x} \,dx$$

$$ = 2\int\limits_0^{{\pi  \over 2}} {\left( {{{1 + \cos 2x} \over 2}} \right)} \,dx$$

$$ \Rightarrow I = {1 \over 2}\int\limits_0^{{\pi  \over 2}} {(1 + \cos 2x)} \,dx$$

$$ = {1 \over 2}\left[ {x + \sin 2x} \right]_0^{{\pi  \over 2}}$$

$$ = {1 \over 2}\left[ {{\pi  \over 2} - 0} \right]$$

$$ = {\pi  \over 4}$$

</details>

---

### Q272. (JEE MAIN 2021 · medium)

The value of $$\sum\limits_{n = 1}^{100} {\int\limits_{n - 1}^n {{e^{x - [x]}}dx} } $$, where [ x ] is the greatest integer $$ \le $$ x, is :

A. 100e
B. 100(e $$-$$ 1)
C. 100(1 + e)
D. 100(1 $$-$$ e)

**Answer:** B

<details><summary>Solution</summary>

$$\sum\limits_{n = 1}^{100} {\int\limits_{n - 1}^n {{e^{x - [x]}}} dx} $$

Here, $$n - 1 \le x < n$$

$$ \therefore $$ $$[x] = n - 1$$

$$ \therefore $$ $$\int\limits_{n - 1}^n {{e^{x - (n - 1)}}} dx$$

$$ = \left[ {{e^{x - (n - 1)}}} \right]_{n - 1}^n$$

$$ = {e^1} - {e^0}$$

$$ = e - 1$$

Now, $$\sum\limits_{n = 1}^{100} {(e - 1) = 100(e - 1)} $$

</details>

---

### Q273. (JEE MAIN 2021 · medium)

If $${I_n} = \int\limits_{{\pi  \over 4}}^{{\pi  \over 2}} {{{\cot }^n}x\,dx} $$, then :

A. $${1 \over {{I_2} + {I_4}}},{1 \over {{I_3} + {I_5}}},{1 \over {{I_4} + {I_6}}}$$ are in A.P.
B. I_{2} + I_{4}, I_{3} + I_{5}, I_{4} + I_{6} are in A.P.
C. $${1 \over {{I_2} + {I_4}}},{1 \over {{I_3} + {I_5}}},{1 \over {{I_4} + {I_6}}}$$ are in G.P.
D. I_{2} + I_{4}, (I_{3} + I_{5})^{2}, I_{4} + I_{6} are in G.P.

**Answer:** A

<details><summary>Solution</summary>

$${I_n} = \int\limits_{\pi /4}^{\pi /2} {{{\cot }^n}xdx}  = \int\limits_{\pi /4}^{\pi /2} {{{\cot }^{n - 2}}x(\cos e{c^2}x - 1)dx} $$

= $$\int\limits_{{\pi  \over 4}}^{{\pi  \over 2}} {{{\cot }^{n - 2}}x.co{{\sec }^2}} xdx - \int\limits_{{\pi  \over 4}}^{{\pi  \over 2}} {{{\cot }^{n - 2}}x} dx$$

$$ = \left. {{{{{\cot }^{n - 1}}x} \over {n - 1}}} \right]_{\pi /4}^{\pi /2} - {I_{n - 2}}$$

$$ = {1 \over {n - 1}} - {I_{n - 2}}$$

$$ \Rightarrow {I_n} + {I_{n - 2}} = {1 \over {n - 1}}$$

$$ \Rightarrow {I_2} + {I_4} = {1 \over 3}$$

$${I_3} + {I_5} = {1 \over 4}$$

$${I_4} + {I_6} = {1 \over 5}$$

$$ \therefore $$ $${1 \over {{I_2} + {I_4}}},{1 \over {{I_3} + {I_5}}},{1 \over {{I_4} + {I_6}}}$$ are in A.P.

</details>

---

### Q274. (JEE MAIN 2021 · medium)

$$\mathop {\lim }\limits_{n \to \infty } \left[ {{1 \over n} + {n \over {{{(n + 1)}^2}}} + {n \over {{{(n + 2)}^2}}} + ........ + {n \over {{{(2n + 1)}^2}}}} \right]$$ is equal to :

A. $${{1 \over 2}}$$
B. $${{1 \over 3}}$$
C. 1
D. $${{1 \over 4}}$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } \left[ {{1 \over n} + {n \over {{{(n + 1)}^2}}} + {n \over {{{(n + 2)}^2}}} + ... + {n \over {{{(2n - 1)}^2}}}} \right]$$

$$\mathop {\lim }\limits_{n \to \infty } \left[ {{n \over {{{\left( {n + 0} \right)}^2}}} + {n \over {{{\left( {n + 1} \right)}^2}}} + {n \over {{{\left( {n + 2} \right)}^2}}} + ... + {n \over {{{\left( {n + \left( {n - 1} \right)} \right)}^2}}}} \right]$$

$$ = \mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 0}^{n - 1} {{n \over {{{(n + r)}^2}}}}  = $$$$\mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 0}^{n - 1} {{n \over {{n^2}{{\left( {1 + {r \over n}} \right)}^2}}}} $$

$$ = \mathop {\lim }\limits_{n \to \infty } {1 \over n}\sum\limits_{r = 0}^{n - 1} {{1 \over {{{(r/n)}^2} + 2(r/n) + 1}}} $$

$$ = \int\limits_0^1 {{{dx} \over {{{(x + 1)}^2}}} = \left[ {{{ - 1} \over {(x + 1)}}} \right]_0^1 = {1 \over 2}} $$

**Note :** $$\mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 1}^{pn} {{1 \over n}f\left( {{r \over n}} \right)}  = \int_\alpha ^\beta  {f(x)} dx$$

where, $$\alpha  = \mathop {\lim }\limits_{n \to \infty } {r \over n} = 0$$ (as r = 1)

and $$\beta  = \mathop {\lim }\limits_{n \to \infty } {r \over n} = p$$ (as r = pn)

Here $$\alpha  = \mathop {\lim }\limits_{n \to \infty } {r \over n} = 0$$ (as r = 0)

and $$\beta  = \mathop {\lim }\limits_{n \to \infty } {r \over n} = \mathop {\lim }\limits_{n \to \infty } {{n - 1} \over n}$$ = 1 (as r = n - 1)

</details>

---

### Q275. (JEE MAIN 2021 · medium)

The value of $$\int\limits_{ - 1}^1 {{x^2}{e^{[{x^3}]}}} dx$$, where [ t ] denotes the greatest integer $$ \le $$ t, is :

A. $${{e + 1} \over 3}$$
B. $${{e - 1} \over {3e}}$$
C. $${1 \over {3e}}$$
D. $${{e + 1} \over {3e}}$$

**Answer:** D

<details><summary>Solution</summary>

$$I = \int\limits_{ - 1}^1 {{x^2}{e^{[{x^3}]}}dx} $$

Here -1 $$ \le $$ x $$ \le $$ 1 then -1 $$ \le $$ x^{3} $$ \le $$ 1

Integer between -1 and 1 is 0. So integration will be divided into two parts, -1 to 0 and 0 to 1.

$$ = \int\limits_{ - 1}^0 {{x^2}{e^{[{x^3}]}}dx}  + \int\limits_0^1 {{x^2}{e^{[{x^3}]}}dx} $$

$$ = \int\limits_{ - 1}^0 {{x^2}{e^{ - 1}}dx}  + \int\limits_0^1 {{x^2}{e^0}dx} $$

= $${1 \over e} \times \left[ {{{{x^3}} \over 3}} \right]_{ - 1}^0 + \left[ {{{{x^3}} \over 3}} \right]_0^1$$

$$ = {1 \over e} \times \left( {0 - \left( {{{ - 1} \over 3}} \right)} \right) + {1 \over 3}$$

$$ = {1 \over {3e}} + {1 \over 3} = {{1 + e} \over {3e}}$$

</details>

---

### Q276. (JEE MAIN 2021 · medium)

The value of the integral, $$\int\limits_1^3 {[{x^2} - 2x - 2]dx} $$, where [x] denotes the greatest integer less than or equal to x, is :

A. $$-$$ 5
B. $$ - \sqrt 2  - \sqrt 3  + 1$$
C. $$-$$ 4
D. $$ - \sqrt 2  - \sqrt 3  - 1$$

**Answer:** D

<details><summary>Solution</summary>

$$I = \int\limits_1^3 { - 3dx + \int\limits_1^3 {\left[ {{{(x - 1)}^2}} \right]dx} } $$

Put x $$-$$ 1 = t ; dx = dt

$$I = ( - 6) + \int\limits_0^2 {\left[ {{t^2}} \right]} dt$$

$$I =  - 6 + \int\limits_0^1 {0dt}  + \int\limits_1^{\sqrt 2 } {1dt}  + \int\limits_{\sqrt 2 }^{\sqrt 3 } {2dt}  + \int\limits_{\sqrt 3 }^2 {3dt} $$

$$I =  - 6 + \left( {\sqrt 2  - 1} \right) + 2\sqrt 3  - 2\sqrt 2  + 6 - 3\sqrt 3 $$

$$I =  - 1 - \sqrt 2  - \sqrt 3 $$

</details>

---

### Q277. (JEE MAIN 2021 · medium)

Let f(x) be a differentiable function defined on [0, 2] such that f'(x) = f'(2 $$-$$ x) for all x$$ \in $$ (0, 2), f(0) = 1 and f(2) = e^{2}. Then the value of $$\int\limits_0^2 {f(x)} dx$$ is :

A. 1 + e^{2}
B. 2(1 + e^{2})
C. 1 $$-$$ e^{2}
D. 2(1 $$-$$ e^{2})

**Answer:** A

<details><summary>Solution</summary>

f'(x) = f'(2 $$-$$ x)

On integrating both side f(x) = $$-$$f(2 $$-$$ x) + c

put x = 0

f(0) + f(2) = c $$ \Rightarrow $$ c = 1 + e^{2}

$$ \Rightarrow $$ f(x) + f(2 $$-$$ x) = 1 + e^{2} ..... (i)

$$I = \int\limits_0^2 {f(x)dx}  = \int\limits_0^1 {\{ f(x) + f(2 - x)\} dx = (1 + {e^2})} $$

</details>

---

### Q278. (JEE MAIN 2021 · medium)

Let f be a twice differentiable function defined on R such that f(0) = 1, f'(0) = 2 and f'(x) $$ \ne $$ 0 for all x $$ \in $$ R. If $$\left| {\matrix{
   {f(x)} & {f'(x)}  \cr 
   {f'(x)} & {f''(x)}  \cr 

 } } \right|$$ = 0, for all x$$ \in $$R, then the value of f(1) lies in the interval :

A. (0, 3)
B. (9, 12)
C. (3, 6)
D. (6, 9)

**Answer:** D

<details><summary>Solution</summary>

$$\left| {\matrix{
   {f(x)} & {f'(x)}  \cr 
   {f'(x)} & {f''(x)}  \cr 

 } } \right| = 0$$

$$ \Rightarrow f(x).f''(x) - {\left( {f'(x)} \right)^2} = 0$$

Dividing by $${\left( {f(x)} \right)^2}$$, we get

$$ \Rightarrow {{f(x).f''(x) - {{\left( {f'(x)} \right)}^2}} \over {{{\left( {f(x)} \right)}^2}}} = 0$$

$$ \Rightarrow {d \over {dx}}\left( {{{f'(x)} \over {f(x)}}} \right) = 0$$

Integrating both side, 

$${{f'(x)} \over {f(x)}} = c$$ (constant)

At, $$x = 0$$, $${{f'(0)} \over {f(0)}} = c$$

$$ \Rightarrow {2 \over 1} = c$$

$$ \Rightarrow c = 2$$

$$ \therefore $$ $${{f'(x)} \over {f(x)}} = 2$$

$$ \Rightarrow \int {{{f'(x)} \over {f(x)}}} dx = 2\int {dx} $$

$$ \Rightarrow \ln |f(x)|\, = 2x + c'$$

at x = 0,

$$ln|f(0)|\, = 0 + c'$$

$$ \Rightarrow 0 = 0 + c'$$

$$ \Rightarrow c' = 0$$

$$ \therefore $$ $$n|f(x)| = 2x$$

$$ \Rightarrow f(x) = {e^{2x}}$$

$$f(1) = {e^2} = {(2.71)^2} = 7.34$$

So it lie between (6, 9).

</details>

---

### Q279. (JEE MAIN 2021 · medium)

$$\mathop {\lim }\limits_{x \to 0} {{\int\limits_0^{{x^2}} {\left( {\sin \sqrt t } \right)dt} } \over {{x^3}}}$$ is equal to :

A. $${1 \over {15}}$$
B. 0
C. $${2 \over 3}$$
D. $${3 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {0^ + }} {{\int\limits_0^{{x^2}} {\sin (\sqrt t )dt} } \over {{x^3}}}$$

This is in $${0 \over 0}$$ form, so use L' Hospital rule

$$ = \mathop {\lim }\limits_{x \to {0^ + }} {{{d \over {dx}}\left( {\int\limits_0^{{x^2}} {\sin (\sqrt t )dt} } \right)} \over {{d \over {dx}}\left( {{x^3}} \right)}}$$

$$ = \mathop {\lim }\limits_{x \to {0^ + }} {{\sin x.2x - 0} \over {3{x^2}}}$$

(applying Leibnitz rule)

$$ = {2 \over 3}\mathop {\lim }\limits_{x \to {0^ + }} {{\sin x} \over x}$$

$$ = {2 \over 3}$$

</details>

---

### Q280. (JEE MAIN 2021 · medium)

Let [t] denote the greatest integer $$\le$$ t. Then the value of 

$$8.\int\limits_{ - {1 \over 2}}^1 {([2x] + |x|)dx} $$ is ___________.


**Answer:** 5

<details><summary>Solution</summary>

$$I = \,\int\limits_{ - {1 \over 2}}^1 {([2x] + |x|)dx} $$

$$ = \int\limits_{ - 1/2}^1 {[2x]\,dx + \int\limits_{ - 1/2}^1 {|x|\,} dx} $$

$$ = 0 + \int\limits_{ - 1/2}^0 {( - x)\,} dx + \int\limits_0^1 {x\,} dx$$

$$ = \left( { - {{{x^2}} \over 2}} \right)_{ - 1/2}^0 + \left( {{{{x^2}} \over 2}} \right)_0^1$$

$$ = \left( {0 + {1 \over 8}} \right) + {1 \over 2}$$

$$ = {5 \over 8}$$

$$ \therefore $$ 8I = 5

</details>

---

### Q281. (JEE MAIN 2021 · medium)

If $$x\phi (x) = \int\limits_5^x {(3{t^2} - 2\phi '(t))dt} $$, x > $$-$$2, and $$\phi$$(0) = 4, then $$\phi$$(2) is __________.


**Answer:** 4

<details><summary>Solution</summary>

$$x\phi (x) = \int\limits_5^x {3{t^2} - 2\phi '(t)dt} $$

$$x\phi (x) = {x^3} - 125 - 2[\phi (x) - \phi (5)]$$

$$x\phi (x) = {x^3} - 125 - 2\phi (x) - 2\phi (5)$$

$$\phi (0) = 4 \Rightarrow \phi (5) = {{133} \over 2}$$

$$\phi (x) = {{{x^3} + 8} \over {x + 2}}$$

$$\phi (2) = 4$$

</details>

---

### Q282. (JEE MAIN 2021 · hard)

If $$\int_0^\pi  {({{\sin }^3}x){e^{ - {{\sin }^2}x}}dx = \alpha  - {\beta  \over e}\int_0^1 {\sqrt t {e^t}dt} } $$, then $$\alpha$$ + $$\beta$$ is equal to ____________.


**Answer:** 5

<details><summary>Solution</summary>

$$I = 2\int_0^{\pi /2} {{{\sin }^3}x{e^{ - {{\sin }^2}x}}dx} $$

$$ = 2\int_0^{\pi /2} {\sin x{e^{ - {{\sin }^2}x}}dx}  + \int\limits_0^{\pi /2} {\mathop {\cos x}\limits_I \,\underbrace {{e^{ - {{\sin }^2}x}}( - \sin 2x)}_{II}dx} $$$$ = 2\int\limits_0^{\pi /2} {\sin x{e^{ - {{\sin }^2}x}}dx}  + \left[ {\cos x{e^{ - {{\sin }^2}x}}} \right]_0^{\pi /2} + \int\limits_0^{\pi /2} {\sin x{e^{ - {{\sin }^2}x}}} dx$$

$$ = 3\int\limits_0^{\pi /2} {\sin x{e^{ - {{\sin }^2}x}}dx}  - 1$$

$$ = {3 \over 2}\int\limits_{ - 1}^0 {{{{e^\alpha }d\alpha } \over {\sqrt {1 + \alpha } }} - 1} $$ (Put $$-$$sin^{2}x = t)

$$ = {3 \over {2e}}\int\limits_0^1 {{{{e^x}} \over {\sqrt x }}dx - 1} $$ (put 1 + $$\alpha$$ = x)

$$ = {3 \over {2e}}\int\limits_0^1 {\mathop {{e^x}}\limits_{II} } \mathop {{1 \over {\sqrt x }}}\limits_{II} dx - 1$$

$$ = 2 - {3 \over e}\int\limits_0^1 {{e^x}\sqrt x } dx$$

Hence, $$\alpha$$ + $$\beta$$ = 5

</details>

---

### Q283. (JEE MAIN 2021 · medium)

Let the domain of the function

$$f(x) = {\log _4}\left( {{{\log }_5}\left( {{{\log }_3}(18x - {x^2} - 77)} \right)} \right)$$ be (a, b). Then the value of the integral $$\int\limits_a^b {{{{{\sin }^3}x} \over {({{\sin }^3}x + {{\sin }^3}(a + b - x)}}} dx$$ is equal to _____________.


**Answer:** 1

<details><summary>Solution</summary>

For domain

$${\log _5}\left( {{{\log }_3}(18x - {x^2} - 77)} \right) > 0$$

$${\log _3}(18x - {x^2} - 77) > 1$$

$$18x - {x^2} - 77 > 3$$

$${x^2} - 18x + 80 < 0$$

$$x \in (8,10)$$

$$\Rightarrow$$ a = 8 and b = 10

$$I = \int\limits_a^b {{{{{\sin }^3}x} \over {{{\sin }^3}x + {{\sin }^3}(a + b - x)}}} dx$$

$$I = \int\limits_a^b {{{{{\sin }^3}x(a + b - x)} \over {{{\sin }^3}x + {{\sin }^3}(a + b - x)}}} $$

$$2I = (b - a) \Rightarrow I = {{b - a} \over 2}$$ ($$\because$$ a = 8 and b = 10)

$$I = {{10 - 8} \over 2} = 1$$

</details>

---

### Q284. (JEE MAIN 2021 · medium)

Let $$F:[3,5] \to R$$ be a twice differentiable function on (3, 5) such that 

$$F(x) = {e^{ - x}}\int\limits_3^x {(3{t^2} + 2t + 4F'(t))dt} $$. If $$F'(4) = {{\alpha {e^\beta } - 224} \over {{{({e^\beta } - 4)}^2}}}$$, then $$\alpha$$ + $$\beta$$ is equal to _______________.


**Answer:** 16

<details><summary>Solution</summary>

$$F(3) = 0$$

$${e^x}F(x) = \int\limits_3^x {(3{t^2} + 2t + 4F'(t))dt} $$

$${e^x}F(x) + {e^x}F'(x) = 3{x^2} + 2x + 4F'(x)$$

$$({e^x} - 4){{dy} \over {dx}} + {e^x}y = (3{x^2} + 2x)$$

$${{dy} \over {dx}} + {{{e^x}} \over {({e^x} - 4)}}y = {{(3{x^2} + 2x)} \over {({e^x} - 4)}}$$

$$y{e^{\int {{{{e^x}} \over {({e^x} - 4)}}dx} }} = \int {{{(3{x^2} + 2x)} \over {({e^x} - 4)}}{e^{\int {{{{e^x}} \over {{e^x} - 4}}dx} }}dx} $$

$$y.({e^x} - 4) = \int {(3{x^2} + 2x)dx + c} $$

$$y({e^x} - 4) = {x^3} + {x^2} + c$$

Put x = 3 $$\Rightarrow$$ c = $$-$$36

$$F(x) = {{({x^3} + {x^2} - 36)} \over {({e^x} - 4)}}$$

$$F'(x) = {{(3{x^2} + 2x)({e^x} - 4) - ({x^3} + {x^2} - 36){e^x}} \over {{{({e^x} - 4)}^2}}}$$

Now, put value of x = 4 we will get $$\alpha$$ = 12 & $$\beta$$ = 4

</details>

---

### Q285. (JEE MAIN 2021 · medium)

Let P(x) be a real polynomial of degree 3 which vanishes at x = $$-$$3. Let P(x) have local minima at x = 1, local maxima at x = $$-$$1 and $$\int\limits_{ - 1}^1 {P(x)dx} $$ = 18, then the sum of all the coefficients of the polynomial P(x) is equal to _________.


**Answer:** 8

<details><summary>Solution</summary>

P'(x) = a(x + 1)(x $$-$$ 1)

$$ \therefore $$ P(x) = $${{a{x^3}} \over 3}$$ $$-$$ ax + C

P($$-$$3) = 0 (given)

$$ \Rightarrow $$ a($$-$$9 + 3) + C = 0

$$ \Rightarrow $$ 6a = C ..... (i)

Also, $$\int\limits_{ - 1}^1 {P(x)dx}  = 18 $$

$$\Rightarrow \int\limits_{ - 1}^1 {\left( {a\left( {{{{x^3}} \over 3} - x} \right) + C} \right)} dx = 18$$

$$ \Rightarrow 0 + 2C = 18 \Rightarrow C = 9$$

from (i)

$$a = {3 \over 2}$$

$$ \therefore $$ $$P(x) = {{{x^3}} \over 2} - {3 \over 2}x + 9$$

Sum of co-efficient

 = $${1 \over 2} - {3 \over 2} + 9$$ = $$-$$1 + 9 = 8

</details>

---

### Q286. (JEE MAIN 2021 · medium)

Let f(x) and g(x) be two functions satisfying f(x^{2}) + g(4 $$-$$ x) = 4x^{3} and g(4 $$-$$ x) + g(x) = 0, then the value of $$\int\limits_{ - 4}^4 {f{{(x)}^2}dx} $$ is


**Answer:** 512

<details><summary>Solution</summary>

$$I = 2\int\limits_0^4 {f({x^2})dx} $$ ............(1)

$$ \Rightarrow I = 2\int\limits_0^4 {f({{(4 - x)}^2})dx} $$ ..............(2)

Adding equation (1) & (2)

$$2I = 2\int\limits_0^4 {\left[ {f{{(x)}^2} + f{{(4 - x)}^2}} \right]} \,dx$$ ............(3)

Now using $$f{(x^2)} + g(4 - x) = 4{x^3}$$ ............. (4)

$$x \to 4 - x$$

$$f({(4 - x)^2}) + g(x) = 4{(4 - x)^3}$$ ..............(5)

Adding equation (4) & (5)

$$f({x^2}) + f(4 - {x^2}) + g(x) + g(4 - x) = 4({x^3} + {(4 - x)^3}]$$

$$ \Rightarrow f({x^2}) + f(4 - {x^2}) = 4({x^3} + {(4 - x)^3}]$$

Now, $$I = 4\int\limits_0^4 {\left( {{x^3} + {{(4 - x)}^3}} \right)dx = 512} $$

</details>

---

### Q287. (JEE MAIN 2021 · medium)

Let $${I_n} = \int_1^e {{x^{19}}{{(\log |x|)}^n}} dx$$, where n$$\in$$N. If (20)I_{10} = $$\alpha$$I_{9} + $$\beta$$I_{8}, for natural numbers $$\alpha$$ and $$\beta$$, then $$\alpha$$ $$-$$ $$\beta$$ equals to ___________.


**Answer:** 1

<details><summary>Solution</summary>

$${I_n} = 2\int\limits_1^e {{x^{19}}{{(\ln x)}^n}\,.\,dx} $$

$$ = {(\ln x)^n}\,.\,\left. {{{{x^{20}}} \over {20}}} \right|_1^e -\int\limits_1^e {n{{{{(\ln x)}^{n - 1}}} \over x}{{{x^{20}}} \over {20}}dx} $$

$${I_n} = {{{e^{20}}} \over {20}} - {n \over {20}}({I_{n - 1}})$$

$$20{I_n} = {e^{20}} - n\,{I_{n - 1}}$$

Putting n = 10, we get

$$20{I_{10}} = ({e^{20}} - 10{I_9})$$ ...... (1)

Putting n = 9, we get

$$20{I_9} = {e^{20}} - 9{I_8}$$ ....... (2) 

Subtracting (2) from (1), we get

$$20{I_{10}} = 10{I_9} + 9{I_8}$$

By comparing with (20)I_{10} = $$\alpha$$I_{9} + $$\beta$$I_{8}, we get

$$\alpha$$ = 10, $$\beta$$ = 9 $$ \Rightarrow $$ $$\alpha$$ $$-$$ $$\beta$$ = 1

</details>

---

### Q288. (JEE MAIN 2021 · medium)

If [ . ] represents the greatest integer function, then the value of 

$$\left| {\int\limits_0^{\sqrt {{\pi  \over 2}} } {\left[ {[{x^2}] - \cos x} \right]dx} } \right|$$ is ____________.


**Answer:** 1

<details><summary>Solution</summary>

$$\int\limits_0^{\sqrt {{\pi  \over 2}} } {\left[ {[{x^2}] - \cos x} \right]} dx$$

$$ = \int\limits_0^1 {[ - \cos x]dx}  + \int\limits_1^{\sqrt {{\pi  \over 2}} } {[1 - \cos x]dx} $$

= $$\int\limits_0^1 {\left[ { - \cos x} \right]} dx + \int\limits_1^{\sqrt {{\pi  \over 2}} } {1dx}  + \int\limits_1^{\sqrt {{\pi  \over 2}} } {\left[ { - \cos x} \right]} dx$$

When 0 $$ \le $$ x $$ \le $$ 1 then -1 $$ \le $$ -cosx $$ \le $$ 0

$$ \therefore $$ $${\left[ { - \cos x} \right]}$$ = -1

When 1 $$ \le $$ x $$ \le $$ $${\sqrt {{\pi  \over 2}} }$$ = 1.24 then -0.33 $$ \le $$ -cosx $$ \le $$ 0

$$ \therefore $$ $${\left[ { - \cos x} \right]}$$ = -1 (Integer value present in the left side of -0.33)

$$ =  - \int\limits_0^1 {dx + \int\limits_1^{\sqrt {{\pi  \over 2}} } {dx - \int\limits_1^{\sqrt {{\pi  \over 2}} } {dx} } } $$

$$ =  - (x)_0^1 =  - 1$$

$$ \therefore $$ $$\left| {\int\limits_0^{\sqrt {{\pi  \over 2}} } {\left[ {[{x^2}] - \cos x} \right]dx} } \right|$$ = 1

</details>

---

### Q289. (JEE MAIN 2021 · medium)

Let f : R $$ \to $$ R be a continuous function such that f(x) + f(x + 1) = 2, for all x$$\in$$R. 

If $${I_1} = \int\limits_0^8 {f(x)dx} $$ and $${I_2} = \int\limits_{ - 1}^3 {f(x)dx} $$, then the value of I_{1} + 2I_{2} is equal to ____________.


**Answer:** 16

<details><summary>Solution</summary>

$$f(x) + f(x + 1) = 2$$ .... (i)

$$x \to (x + 1)$$

$$f(x + 1) + f(x + 2) = 2$$ .... (ii)

by (i) & (ii)

$$f(x) - f(x + 2) = 0$$

$$f(x + 2) = f(x)$$

$$ \therefore $$ f(x) is periodic with T = 2

$${I_1} = \int_0^{2 \times 4} {f(x)dx}  = 4\int_0^2 {f(x)dx} $$

$${I_2} = \int_{ - 1}^3 {f(x)dx}  = \int_0^4 {f(x + 1)dx}  = \int_0^4 {(2 - f(x))dx} $$

$$ \Rightarrow $$ $${I_2} = 8 - 2\int_0^2 {f(x)dx} $$

$$ \Rightarrow $$ $${I_2} = 8 - $$$${{{I_1}} \over 2}$$

$$ \Rightarrow $$ $${I_1} + 2{I_2} = 16$$

</details>

---

### Q290. (JEE MAIN 2021 · medium)

Let f : (0, 2) $$ \to $$ R be defined as f(x) = log_{2}$$\left( {1 + \tan \left( {{{\pi x} \over 4}} \right)} \right)$$. Then, $$\mathop {\lim }\limits_{n \to \infty } {2 \over n}\left( {f\left( {{1 \over n}} \right) + f\left( {{2 \over n}} \right) + ... + f(1)} \right)$$ is equal to ___________.


**Answer:** 1

<details><summary>Solution</summary>

$$E = 2\mathop {\lim }\limits_{x \to \infty } \sum\limits_{r = 1}^n {{1 \over n}} f\left( {{r \over n}} \right)$$

$$E = {2 \over {\ln 2}}\int_0^1 {\ln \left( {1 + \tan {{\pi x} \over 4}} \right)dx} $$ ..... (i)

replacing x $$ \to $$ 1 $$-$$ x

$$E = {2 \over {\ln 2}}\int_0^1 {\ln \left( {1 + \tan {\pi  \over 4}(1 - x)} \right)dx} $$

$$E = {2 \over {\ln 2}}\int_0^1 {\ln \left( {1 + \tan \left( {{\pi  \over 4} - {\pi  \over 4}x} \right)} \right)dx} $$

$$E = {2 \over {\ln 2}}\int_0^1 {\ln \left( {1 + {{1 - \tan {\pi  \over 4}x} \over {1 + \tan {\pi  \over 4}x}}} \right)dx} $$

$$E = {2 \over {\ln 2}}\int_0^1 {\ln \left( { {2 \over {1 + \tan {{\pi x} \over 4}}}} \right)dx} $$

$$E = {2 \over {\ln 2}}\int_0^1 {\left( {\ln 2 - \ln \left( {1 + \tan {{\pi x} \over 4}} \right)} \right)dx} $$ ..... (ii)

equation (i) + (ii)

2E = 2 $$ \Rightarrow $$ E = 1

</details>

---

### Q291. (JEE MAIN 2021 · medium)

If the normal to the curve y(x) = $$\int\limits_0^x {(2{t^2} - 15t + 10)dt} $$ at a point (a, b) is parallel to the line x + 3y = $$-$$5, a > 1, then the value of | a + 6b | is equal to ___________.


**Answer:** 406

<details><summary>Solution</summary>

Normal to the curve at point P(a, b) is parallel to the line x + 3y = $$-$$5.

m_{normal} = $$ - {1 \over 3}$$

$$ \therefore $$ m_{tangent} = 3 = $${{dy} \over {dx}}$$

Given y(x) = $$\int\limits_0^x {(2{t^2} - 15t + 10)dt} $$

$$ \Rightarrow $$ y'(x) = (2x^{2} $$-$$ 15x + 10)

at point P(a, b)

3 = (2a^{2} $$-$$ 15a + 10)

$$ \Rightarrow $$ 2a^{2} $$-$$ 15a + 7 = 0

$$ \Rightarrow $$ 2a^{2} $$-$$ 14a $$-$$ a + 7 = 0

$$ \Rightarrow $$ 2a(a $$-$$ 7) $$-$$ 1 (a $$-$$ 7) = 0

a = $${1 \over 2}$$ or 7,

given a > 1 $$ \therefore $$ a = 7

As P(a, b) lies on curve

$$ \therefore $$ $$b = \int_0^a {(2{t^2} - 15t + 10)dt} $$

$$b = \int_0^7 {(2{t^2} - 15t + 10)dt} $$

$$6b =  - 413$$

$$ \therefore $$ $$|a + 6b|\, = 406$$

</details>

---

### Q292. (JEE MAIN 2021 · hard)

If $${I_{m,n}} = \int\limits_0^1 {{x^{m - 1}}{{(1 - x)}^{n - 1}}dx} $$, for m, $$n \ge 1$$, and 
$$\int\limits_0^1 {{{{x^{m - 1}} + {x^{n - 1}}} \over {{{(1 + x)}^{m + 1}}}}} dx = \alpha {I_{m,n}}\alpha  \in R$$, then $$\alpha$$ equals ___________.


**Answer:** 1

<details><summary>Solution</summary>

$${I_{m,n}} = \int\limits_0^1 {{x^{m - 1}}} .{(1 - x)^{n - 1}}dx$$

Put $$x = {1 \over {y + 1}} \Rightarrow dx = {{ - 1} \over {{{(y + 1)}^2}}}dy$$

$$1 - x = {y \over {y + 1}}$$

$$ \therefore $$ $${I_{m,n}} = \int\limits_\infty ^0 {{{{y^{n - 1}}} \over {{{(y + 1)}^{m + n}}}}( - 1)dy = } \int\limits_0^\infty  {{{{y^{n - 1}}} \over {{{(y + 1)}^{m + n}}}}dy} $$ .... (i)

Similarly, $${I_{m,n}} = \int\limits_0^1 {{x^{n - 1}}.{{(1 - x)}^{m - 1}}dx} $$

$$ \Rightarrow {I_{m,n}} = \int\limits_0^\infty  {{{{y^{m - 1}}} \over {{{(y + 1)}^{m + n}}}}dy} $$ .... (ii)

From (i) & (ii)

$$2{I_{m,n}} = \int\limits_0^\infty  {{{{y^{m + 1}} + {y^{n - 1}}} \over {{{(y + 1)}^{m + n}}}}dy} $$

$$ \Rightarrow 2{I_{m,n}} = \int\limits_0^1 {{{{y^{m + 1}} + {y^{n - 1}}} \over {{{(y + 1)}^{m + n}}}}dy}  + \int\limits_0^\infty  {{{{y^{m + 1}} + {y^{n - 1}}} \over {{{(y + 1)}^{m + n}}}}dy}  = {I_1} + {I_2}$$

Put $$y = {1 \over z}$$ in I_{2}

$$dy =  - {1 \over {{z^2}}}dz$$

$$ \Rightarrow 2{I_{m,n}} = \int\limits_0^1 {{{{y^{m + 1}} + {y^{n - 1}}} \over {{{(y + 1)}^{m + n}}}}dy}  + \int\limits_1^0 {{{{z^{m + 1}} + {z^{n - 1}}} \over {{{(z + 1)}^{m + n}}}}( - dz)} $$

$$ \Rightarrow {I_{m,n}} = \int\limits_0^1 {{{{y^{m + 1}} + {y^{n - 1}}} \over {{{(y + 1)}^{m + n}}}}dy}  \Rightarrow \alpha  = 1$$

</details>

---

### Q293. (JEE MAIN 2021 · easy)

The value of the integral $$\int\limits_0^\pi  {|{{\sin }\,}2x|dx} $$ is ___________.


**Answer:** 2

<details><summary>Solution</summary>

$\begin{aligned} & \text { Let } I=\int_0^\pi|\sin 2 x| d x 
\\\\ & =2 \int_0^{\pi / 2}|\sin 2 x| d x \quad[\because \sin 2 x \text { is periodic function }] 
\\\\ & =2 \int_0^{\pi / 2} \sin 2 x \,d x[\sin 2 x \text { is positive in range }(0, \pi / 2)] 
\\\\ & =2\left[\frac{-\cos 2 x}{2}\right]_0^{\pi / 2} \\\\ & =-[\cos \pi-\cos 0]=-(-1-1)=2 \end{aligned}$

</details>

---

### Q294. (JEE MAIN 2021 · medium)

The value of $$\int\limits_{ - 2}^2 {|3{x^2} - 3x - 6|dx} $$ is ___________.


**Answer:** 19

<details><summary>Solution</summary>

x^{2} – x – 2 = (x - 2)(x + 1)

![](https://imagex.cdn.examgoal.net/1klzflzz5/cdbd0f34-52d3-4861-9cbf-6043d4f10082/dab97420-7f6a-11eb-8801-6b33ce71ae31/file-1klzflzz6-324w.png)

$$\int\limits_{ - 2}^2 {3|{x^2} - x - 2|dx} $$

$$ = 3\int\limits_{ - 2}^2 {|{x^2} - x - 2|dx} $$

$$ = 3\left[ {\int\limits_{ - 2}^{ - 1} {\left( {{x^2} - x - 2} \right)dx}  + \int\limits_{ - 1}^2 { - \left( {{x^2} - x - 2} \right)dx} } \right]$$

$$ = 3\left[ {\left. {\left( {{{{x^3}} \over 3} - {{{x^2}} \over 2} - 2x} \right)} \right|_{ - 2}^{ - 1} - \left( {{{{x^3}} \over 3} - {{{x^2}} \over 2} - 2x} \right)_{ - 1}^2} \right]$$

$$ = 3\left[ {7 - {2 \over 3}} \right]$$

= 19

</details>

---

### Q295. (JEE MAIN 2021 · medium)

If $$\int\limits_{ - a}^a {\left( {\left| x \right| + \left| {x - 2} \right|} \right)} dx = 22$$, (a > 2) and [x] denotes the greatest integer $$ \le $$ x, then$$\int\limits_{ - a}^a {\left( {x + \left[ x \right]} \right)} dx$$ is equal to _________.


**Answer:** 3

<details><summary>Solution</summary>

$$\int\limits_{ - a}^a {\left( {\left| x \right| + \left| {x - 2} \right|} \right)} dx = 22$$

$$ \Rightarrow $$ $$\int\limits_{ - a}^0 {( - 2x + 2)dx}  + \int\limits_0^2 {(x + 2 - x)dx}  + \int\limits_2^a {(2x - 2)dx}  = 22$$

$$ \Rightarrow $$ $${x^2} - 2x|_0^{ - a} + 2x|_0^2 + {x^2} - 2x|_2^a = 22$$

$$ \Rightarrow $$ $${a^2} + 2a + 4 + {a^2} - 2a - (4 - 4) = 22$$

$$ \Rightarrow $$ $$2{a^2} = 18 \Rightarrow a = 3$$

$$\int\limits_3^{ - 3} {(x + [x])dx}  =  - \left( {\int\limits_{ - 3}^3 {(x + [x])dx} } \right) =  - \left( {\int\limits_{ - 3}^3 {[x]dx} } \right)$$

= -($$\int\limits_{ - 3}^{ - 2} {\left[ x \right]dx}  + \int\limits_{ - 2}^{ - 1} {\left[ x \right]dx}  + \int\limits_{ - 1}^0 {\left[ x \right]dx} $$

+ $$\int\limits_0^1 {\left[ x \right]dx}  + \int\limits_1^2 {\left[ x \right]dx}  + \int\limits_2^3 {\left[ x \right]dx} $$)

$$ =  - ( - 3 - 2 - 1 + 0 + 1 + 2) = 3$$

</details>

---

### Q296. (JEE ADVANCED 2021 · hard)

Which of the following statements is TRUE?

A. $$f(\sqrt {\ln 3} ) + g(\sqrt {\ln 3} ) = {1 \over 3}$$
B. For every x > 1, there exists an $$\alpha$$ $$\in$$ (1, x) such that $${\psi _1}(x) = 1 + \alpha x$$
C. For every x > 0, there exists a $$\beta$$ $$\in$$ (0, x) such that $${\psi _2}(x) = 2x({\psi _1}(\beta ) - 1)$$
D. f is an increasing function on the interval $$\left[ {0,{3 \over 2}} \right]$$

**Answer:** C

<details><summary>Solution</summary>

$${\psi _1}(x) = {e^{ - x}} + x,x \ge 0$$

$${\psi _2}(x) = {x^2} - 2x - 2{e^{ - x}} + 2,x \ge 0$$

$$f(x) = \int_{ - x}^x {(\left| t \right| - {t^2}){e^{ - {t^2}}}dt,\,x > 0} $$

$$ = 2\int_0^x {(t - {t^2}){e^{ - {t^2}}}dt} $$ .... (i)

$$g(x) = \int_0^{{x^2}} {\sqrt t \,.\,{e^{ - t}}dt,x > 0} $$

Put $$t = {z^2} \Rightarrow dt = 2zdz$$

$$\therefore$$ $$g(x) = \int_0^x {z.{e^{ - {z^2}}}.\,2zdz} $$

$$ = 2\int_0^x {{z^2}.{e^{ - {z^2}}}dz = 2\int_0^x {{t^2}.{e^{ - {t^2}}}dt} } $$

$$f'(x) = 2(x - {x^2}){e^{ - {x^2}}} = 2x(1 - x){e^{ - {x^2}}}$$

$$\therefore$$ f is increasing for x$$\in$$(0, 1) and f is decreasing for x$$\in$$(1, $$\infty$$). Hence, option (d) is incorrect.

Now, $$f(x) + g(x) = 2\int_0^x {t.{e^{ - {t^2}}}dt} $$

$$ = [ - {e^{ - {t^2}}}]_0^x = ( - {e^{ - {x^2}}}) - ( - 1) = 1 - {e^{ - {x^2}}}$$

$$ \Rightarrow f(x) + g(x) = 1 - {e^{ - {x^2}}}$$

$$\therefore$$ $$f(\sqrt {\ln 3} ) + g(\sqrt {\ln 3} ) = 1 - {e^{ - {{(\sqrt {\ln 3} )}^2}}} = 1 - {e^{ - \ln 3}} = 1 - {1 \over 3} = {2 \over 3}$$

Hence, option (a) is incorrect.

$$\because$$ $${\psi _1}(x) = {e^{ - x}} + x$$ .... (iii)

$$\because$$ $$ \Rightarrow \psi {'_1}(x) = 1 - {e^{ - x}}  1. So, option (b) is incorrect.

Now, $${\psi _2}(x) = {x^2} - 2x - 2{e^{ - x}} + 2$$

$$ \Rightarrow \psi {'_2}(x) = 2x - 2 + 2{e^{ - x}} = 2(x + {e^{ - x}}) - 2$$

$$ = \psi {'_2}(x) = 2{\psi _1}(x) - 2$$ [from Eq. (iii)]

By LMVT,

$$\psi {'_2}(\beta ) = {{{\psi _2}(x) - {\psi _2}(0)} \over {x - 0}}$$, for $$\beta  \in (0,x)$$

$$ \Rightarrow {{{\psi _2}(x) - 0} \over {x - 0}} = \psi {'_2}(\beta ) \Rightarrow {\psi _2}(x) = x\,.\,\psi {'_2}(\beta ) = 2x({\psi _1}(\beta ) - 1)$$

Hence, option (c) is correct.

</details>

---

### Q297. (JEE ADVANCED 2021 · hard)

Which of the following statements is TRUE?

A. $${\psi _1}(x) \le 1$$, for all x > 0
B. $${\psi _2}(x) \le 0$$, for all x > 0
C. $$f(x) \ge 1 - {e^{ - {x^2}}} - {2 \over 3}{x^3} + {2 \over 5}{x^5}$$, for all $$x \in \left( {0,{1 \over 2}} \right)$$
D. $$g(x) \le {2 \over 3}{x^3} - {2 \over 5}{x^5} + {1 \over 7}{x^7}$$, for all $$x \in \left( {0,{1 \over 2}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

For option (a)

$${\psi _1}(x) = {e^{ - x}} + x$$

$$\therefore$$ $$\psi {'_1}(x) = 1 - {e^{ - x}} \Rightarrow \psi {'_1}(x) = 0$$

Here, $${\psi _1}(x)$$ is always increasing.

Now, $${\psi _1}(x) > 1$$

($$\because$$ $${\psi _1}(0) = 1$$)

Thus, option (a) is incorrect.

For option (b)

$${\psi _2}(x) = {x^2} - 2x - 2{e^{ - x}} + 2$$

$$ \Rightarrow \psi {'_2}(x) = 2x - 2 + 2{e^{ - x}}$$

$$ \Rightarrow \psi '{'_2}(x) = 2 - 2{e^{ - x}} \ge 0,\forall x > 0$$

$$ \Rightarrow \psi {'_2}(x)$$ is increasing $$ \Rightarrow \psi {'_2}(x) > \psi {'_2}(0)$$

$$ \Rightarrow \psi {'_2}(x) > 0,\forall x > 0$$

Thus, option (b) is incorrect.

For option (c)

$$f(x) = 2\int_0^x {(t - {t^2}){e^{ - {t^2}}}dt = ( - {e^{ - {t^2}}})_0^x - 2\int_0^x {{t^2}.{e^{ - {t^2}}}} dt} $$

$$ = 1 - {e^{ - {x^2}}} - 2\int_0^x {{t^2}\left( {1 - {t^2} + {{{t^4}} \over {2!}} + ...} \right)dt} $$

$$ = 1 - {e^{ - {x^2}}} - {{2{x^3}} \over 3} + {{2{x^5}} \over 5} - {{2{x^7}} \over {2.7}} + {{2{x^9}} \over {6.9}}...$$

$$ \Rightarrow f(x) - 1 + {e^{ - {x^2}}} + {{2{x^3}} \over 3} - {{2{x^5}} \over 5} < 0$$ in $$\left( {0,{1 \over 2}} \right)$$

Hence, option (c) is also incorrect.

For option (d)

$$g(x) = \int_0^{{x^2}} {\sqrt t .{e^{ - t}}dt} $$

Put $$t = {u^2} \Rightarrow dt = 2u\,du$$

$$\therefore$$ $$g(x) = \int_x^x {2.{u^2}{e^{ - {u^2}}}du = \int_0^x {2{u^2}\left( {1 - {u^2} + {{{u^4}} \over {2!}}....} \right)du} } $$

$$g(x) = {{2{x^3}} \over 3} - {{2{x^5}} \over 5} + {{2{x^7}} \over {2.7}} - {{2{x^9}} \over {9.6}}...$$

$$ \Rightarrow g(x) - {{2{x^3}} \over 3} + {{2{x^5}} \over 5} - {{2{x^7}} \over {2.7}} \le 0,\forall x \in \left( {0,{1 \over 2}} \right)$$

$$ \Rightarrow g(x) \le {{2{x^3}} \over 3} - {{2{x^5}} \over 5} + {1 \over 7}{x^7},\forall x \in \left( {0,{1 \over 2}} \right)$$

Hence, option (d) is correct.

</details>

---

### Q298. (JEE ADVANCED 2021 · easy)

Let $${g_i}:\left[ {{\pi  \over 8},{{3\pi } \over 8}} \right] \to R,i = 1,2$$, and $$f:\left[ {{\pi  \over 8},{{3\pi } \over 8}} \right] \to R$$ be functions such that $${g_1}(x) = 1,{g_2}(x) = |4x - \pi |$$ and $$f(x) = {\sin ^2}x$$, for all $$x \in \left[ {{\pi  \over 8},{{3\pi } \over 8}} \right]$$. Define $${S_i} = \int\limits_{{\pi  \over 8}}^{{{3\pi } \over 8}} {f(x).{g_i}(x)dx} $$, i = 1, 2

The value of $${{16{S_1}} \over \pi }$$ is _____________.


**Answer:** 2.00

<details><summary>Solution</summary>

$${S_1} = \int_{\pi /8}^{3\pi /8} {{{\sin }^2}x.1\,dx = \int_{\pi /8}^{3\pi /8} {\left( {{{1 - \cos 2x} \over 2}} \right)dx} } $$

$$ = \left( {{x \over 2} - {{\sin 2x} \over 4}} \right)_{\pi /8}^{3\pi /8} = {\pi  \over 8}$$

$$\therefore$$ $${{16{S_1}} \over \pi } = {{16} \over \pi } \times {\pi  \over 8} = 2$$

</details>

---

### Q299. (JEE ADVANCED 2021 · medium)

Let $${g_i}:\left[ {{\pi  \over 8},{{3\pi } \over 8}} \right] \to R,i = 1,2$$, and $$f:\left[ {{\pi  \over 8},{{3\pi } \over 8}} \right] \to R$$ be functions such that $${g_1}(x) = 1,{g_2}(x) = |4x - \pi |$$ and $$f(x) = {\sin ^2}x$$, for all $$x \in \left[ {{\pi  \over 8},{{3\pi } \over 8}} \right]$$. Define $${S_i} = \int\limits_{{\pi  \over 8}}^{{{3\pi } \over 8}} {f(x).{g_i}(x)dx} $$, i = 1, 2

The value of $${{48{S_2}} \over {{\pi ^2}}}$$ is ___________.


**Answer:** 1.50

<details><summary>Solution</summary>

$${S_2} = \int\limits_{\pi /8}^{3\pi /8} {{{\sin }^2}x\left| {4x - \pi } \right|dx} $$ .... (i)

$${S_2} = \int_{\pi /8}^{3\pi /8} {{{\sin }^2}\left( {{{3\pi } \over 8} + {\pi  \over 8} - x} \right)\left| {4\left( {{{3\pi } \over 8} + {\pi  \over 8} - x} \right) - \pi } \right|dx} $$

 ![](https://app-content.cdn.examgoal.net/image/1l0lsn6ym/3644e55d-514b-4f13-94d4-c6352f306d54/183321e0-a0e2-11ec-84fd-b1c947700ad2/file-1l0lsn6yn.png) 
$$[\int_a^b {f(x)dx = \int_a^b {f(a + b - x)dx]} } $$

$$ \Rightarrow {S_2} = \int_{\pi /8}^{3\pi /8} {{{\cos }^2}x\left| {\pi  - 4x} \right|dx} $$ .... (ii)

Adding Eqs. (i) and (ii), we get

$$2{S_2} = \int_{\pi /8}^{3\pi /8} {\left| {4x - \pi } \right|dx} $$

From figure,

$${A_1} = {1 \over 2} \times {\pi  \over 8} \times {\pi  \over 2} = {{{\pi ^2}} \over {32}} = {A_2}$$

$$\therefore$$ $$2{S_2} = 2{A_1} = {{{\pi ^2}} \over {16}} \Rightarrow {S_2} = {{{\pi ^2}} \over {32}}$$

Hence, $${{48{S_2}} \over {{\pi ^2}}} = {{48} \over {32}} = {3 \over 2} = 1.5$$

</details>

---

### Q300. (JEE ADVANCED 2021 · medium)

For any real number x, let [ x ] denote the largest integer less than or equal to x. If $$I = \int\limits_0^{10} {\left[ {\sqrt {{{10x} \over {x + 1}}} } \right]dx} $$, then the value of 9I is __________.


**Answer:** 182

<details><summary>Solution</summary>

Given, $$I = \int_0^{10} {\left[ {\sqrt {{{10x} \over {x + 1}}} } \right]d} x$$ .... (i)

$${{10x} \over {x + 1}} = 1 \Rightarrow 10x = x + 1 \Rightarrow x = {1 \over 9}$$

$${{10x} \over {x + 1}} = 4 \Rightarrow 10x = 4x + 4 \Rightarrow x = {2 \over 3}$$

$${{10x} \over {x + 1}} = 9 \Rightarrow 10x = 9x + 9 \Rightarrow x = 9$$

From Eq. (i), we get

$$I = \int_0^{1/9} {\left[ {\sqrt {{{10x} \over {x + 1}}} } \right]dx + \int_{1/9}^{2/3} {\left[ {\sqrt {{{10x} \over {x + 1}}} } \right]dx + \int_{2/3}^9 {\left[ {\sqrt {{{10x} \over {x + 1}}} } \right]dx + \int_9^{10} {\left[ {\sqrt {{{10x} \over {x + 1}}} } \right]dx} } } } $$

$$ = \int_0^{1/9} {0.dx + \int_{1/9}^{2/3} {1.dx + \int_{2/3}^9 {2.dx + \int_9^{10} {3.dx} } } } $$

$$ = 0 + [x]_{1/9}^{2/3} + [2x]_{2/3}^9 + [3x]_9^{10}$$

$$ = {2 \over 3} - {1 \over 9} + 18 - {4 \over 3} + 30 - 27 = 21 - {2 \over 3} - {1 \over 9} = {{182} \over 9}$$

Hence, 9I = 182

</details>

---

### Q301. (JEE ADVANCED 2021 · medium)

Let $$f:\left[ { - {\pi  \over 2},{\pi  \over 2}} \right] \to R$$ be a continuous function such that $$f(0) = 1$$ and $$\int_0^{{\pi  \over 3}} {f(t)dt = 0} $$. Then which of the following statements is(are) TRUE?

A. The equation $$f(x) - 3\cos 3x = 0$$ has at least one solution in $$\left( {0,{\pi  \over 3}} \right)$$
B. The equation $$f(x) - 3\sin 3x =  - {6 \over \pi }$$ has at least one solution in $$\left( {0,{\pi  \over 3}} \right)$$
C. $$\mathop {\lim }\limits_{x \to 0} {{x\int_0^x {f(t)dt} } \over {1 - {e^{{x^2}}}}} =  - 1$$
D. $$\mathop {\lim }\limits_{x \to 0} {{\sin x\int_0^x {f(t)dt} } \over {{x^2}}} =  - 1$$

**Answer:** A

<details><summary>Solution</summary>

Given, f(0) = 1 and $$\int_0^{\pi /3} {f(t)\,dt = 0} $$

For option (a)

Consider a function

$$g(x) = \int_0^\pi  {f(t)\,dt - \sin 3x} $$

g(x) is continuous and differentiable function and g(0) = g($$\pi$$/3) = 0

$$\therefore$$ By Rolle's theorem, g'(x) = 0 has at least one solution in (0, $$\pi$$/3).

i.e. g'(x) = f(x) $$\times$$ 1 $$-$$ 3cos 3x = 0 for some $$x \in \left( {0,{\pi  \over 3}} \right)$$

For option (b)

Consider the function

$$\phi (x) = \int_0^x {f(t)dt + \cos 3x + {6 \over \pi }x} $$

$$\phi$$(x) is continuous and differentiable function as well as $$\phi$$(0) = $$\phi$$($$\pi$$/3) = 1

Hence, by Rolle's theorem, $$\phi$$'(x) = 0 has at least one solution in (0, $$\pi$$ / 3). 

i.e. $$\phi$$'(x) = f(x) $$\times$$ 1 $$-$$ 3sin 3x + $${6 \over \pi } = 0$$ for some $$x \in \left( {0,{\pi  \over 3}} \right)$$.

For option (c)

Let $$L = \mathop {\lim }\limits_{x \to 0} {{x\int_0^x {f(t)dt} } \over {1 - {e^{{x^2}}}}}$$ (form $${0 \over 0}$$)

$$ \Rightarrow L = \mathop {\lim }\limits_{x \to 0} {{xf(x) + \int_0^x {f(t)dt} } \over { - 2x{e^{{x^2}}}}}$$ (Using L-Hospital Rule)

Again, using L'-Hospital Rule ($$\therefore$$ form $${0 \over 0}$$)

$$L = \mathop {\lim }\limits_{x \to 0} {{xf'(x) + f(x) + f(x)} \over { - 4{x^2}{e^{{x^2}}} - 2{e^{{x^2}}}}} = {{0 + 2f(0)} \over { - 0 - 2}} =  - 1$$ ($$\because$$ f(0) = 1)

For option (d)

Let $$P = \mathop {\lim }\limits_{x \to 0} {{\sin x.\int_0^x {f(t)dt} } \over {{x^2}}}$$ (form $${0 \over 0}$$)

Applying L-Hospital Rule,

$$P = \mathop {\lim }\limits_{x \to 0} {{\sin x.f(x) + \cos x.\int_0^x {f(t)dt} } \over {2x}}$$ (form $${0 \over 0}$$)

Again using L-Hospital Rule,

$$P = \mathop {\lim }\limits_{x \to 0} {{[\cos x.f(x) + \sin x.f'(x) + \cos x.f(x) - \sin x\int_0^x {f(t)dt]} } \over 2}$$

$$ \Rightarrow P = {{1 \times f(0) + 0 \times f'(0) + 1 \times f(0) - 0 \times 0} \over 2}$$

$$ \Rightarrow P = {{1 + 0 + 1 - 0} \over 2} = 1$$

</details>

---

### Q302. (JEE MAIN 2020 · medium)

If

$$\int {{{\cos \theta } \over {5 + 7\sin \theta  - 2{{\cos }^2}\theta }}} d\theta $$ = A$${\log _e}\left| {B\left( \theta  \right)} \right| + C$$,

where C is a constant of integration, then $${{{B\left( \theta  \right)} \over A}}$$

can be :

A. $${{2\sin \theta  + 1} \over {5\left( {\sin \theta  + 3} \right)}}$$
B. $${{2\sin \theta  + 1} \over {\sin \theta  + 3}}$$
C. $${{5\left( {2\sin \theta  + 1} \right)} \over {\sin \theta  + 3}}$$
D. $${{5\left( {\sin \theta  + 3} \right)} \over {2\sin \theta  + 1}}$$

**Answer:** C

<details><summary>Solution</summary>

$$\int {{{\cos \theta } \over {5 + 7\sin \theta  - 2{{\cos }^2}\theta }}} d\theta $$

= $$\int {{{\cos \theta d\theta } \over {5 + 7\sin \theta  - 2\left( {1 - {{\sin }^2}\theta } \right)}}} $$

= $$\int {{{\cos \theta d\theta } \over {3 + 7\sin \theta  + 2{{\sin }^2}\theta }}} $$

Let sin $$\theta $$ = t

$$ \Rightarrow $$ cos$$\theta $$d$$\theta $$ = dt

= $$\int {{{dt} \over {3 + 7t + 2{t^2}}}} $$

= $$\int {{{dt} \over {\left( {2t + 1} \right)\left( {t + 3} \right)}}} $$

= $${1 \over 5}\int {\left( {{2 \over {2t + 1}} - {1 \over {t + 3}}} \right)dt} $$

= $${1 \over 5}\ln \left| {{{2t + 1} \over {t + 3}}} \right|$$ + C

= $${1 \over 5}\ln \left| {{{2\sin \theta  + 1} \over {\sin \theta  + 3}}} \right|$$ + C

$$ \therefore $$ A = $${{1 \over 5}}$$ and B($$\theta $$) = $${{{2\sin \theta  + 1} \over {\sin \theta  + 3}}}$$

$$ \therefore $$ $${{{B\left( \theta  \right)} \over A}}$$ = $${{5\left( {2\sin \theta  + 1} \right)} \over {\sin \theta  + 3}}$$

</details>

---

### Q303. (JEE MAIN 2020 · medium)

If 
$$\int {\left( {{e^{2x}} + 2{e^x} - {e^{ - x}} - 1} \right){e^{\left( {{e^x} + {e^{ - x}}} \right)}}dx} $$ = $$g\left( x \right){e^{\left( {{e^x} + {e^{ - x}}} \right)}} + c$$

where c is a constant of integration,
then g(0) is equal to :

A. 1
B. 2
C. e
D. e^{2}

**Answer:** B

<details><summary>Solution</summary>

I = $$\int {\left( {{e^{2x}} + 2{e^x} - {e^{ - x}} - 1} \right){e^{\left( {{e^x} + {e^{ - x}}} \right)}}dx} $$

= $$\int {\left( {\left( {{e^{2x}} + {e^x} - 1} \right) + \left( {{e^x} - {e^{ - x}}} \right)} \right)} {e^{\left( {{e^x} + {e^{ - x}}} \right)}}dx$$

= $$\int {\left( {{e^{2x}} + {e^x} - 1} \right)} {e^{\left( {{e^x} + {e^{ - x}}} \right)}}dx$$

+ $$\int {{e^{\left( {{e^x} + {e^{ - x}}} \right)}}\left( {{e^x} - {e^{ - x}}} \right)dx} $$

= $$\int {{{\left( {{e^{2x}} + {e^x} - 1} \right){e^{\left( {{e^x} + {e^{ - x}}} \right)}}} \over {{e^x}}}.} {e^x}dx$$

$$ + \int {{e^{\left( {{e^x} + {e^{ - x}}} \right)}}\left( {{e^x} - {e^{ - x}}} \right)dx} $$

= $$\int {\left( {{e^x} - {e^{ - x}} + 1} \right)} {e^{\left( {{e^x} + {e^{ - x}} + x} \right)}}dx$$

+ $$\int {{e^{\left( {{e^x} + {e^{ - x}}} \right)}}\left( {{e^x} - {e^{ - x}}} \right)dx} $$

Let $${{e^x} + {e^{ - x}} + x}$$ = t $$ \Rightarrow $$ $${\left( {{e^x} - {e^{ - x}} + 1} \right)}$$dx = dt

and let $${{e^x} + {e^{ - x}}}$$ = u $$ \Rightarrow $$ $${\left( {{e^x} - {e^{ - x}}} \right)dx}$$ = du

$$ \therefore $$ I = $$\int {{e^t}} dt + \int {{e^u}} du$$

= $${{e^t}}$$ + $${{e^u}}$$ + C

= $${e^{\left( {{e^x} + {e^{ - x}} + x} \right)}}$$ + $${{e^{\left( {{e^x} + {e^{ - x}}} \right)}}}$$ + C

= $${e^{\left( {{e^x} + {e^{ - x}}} \right)}}\left( {{e^x} + 1} \right)$$ + C

$$ \therefore $$ g(x) = e^{x} + 1 

$$ \Rightarrow $$ g(0) = 2

</details>

---

### Q304. (JEE MAIN 2020 · hard)

The integral $$\int {{{\left( {{x \over {x\sin x + \cos x}}} \right)}^2}dx} $$ is equal to 

(where C is a constant of integration):

A. $$\sec x - {{x\tan x} \over {x\sin x + \cos x}} + C$$
B. $$\sec x + {{x\tan x} \over {x\sin x + \cos x}} + C$$
C. $$\tan x - {{x\sec x} \over {x\sin x + \cos x}} + C$$
D. $$\tan x + {{x\sec x} \over {x\sin x + \cos x}} + C$$

**Answer:** C

<details><summary>Solution</summary>

$${\int {\left( {{x \over {x\sin x + \cos x}}} \right)} ^2}dx $$

$$= \int {\left( {{x \over {\cos x}}} \right).{{x\cos x\,dx} \over {{{(x\sin x + \cos x)}^2}}}} $$

= $${x \over {\cos x}}\left( { - {1 \over {x\sin x + \cos x}}} \right) + \int {\left( {{{\cos x + x\sin x} \over {{{\cos }^2}x}}} \right)} \left( {{1 \over {x\sin x + \cos x}}} \right)dx$$

$$ =  - {{x\sec x} \over {x\sin x + \cos x}} + \int {{{\sec }^2}x\,dx} $$

$$ =  - {{x\sec x} \over {x\sin x + \cos x}} + \tan x + C$$

</details>

---

### Q305. (JEE MAIN 2020 · medium)

Let $$f\left( x \right) = \int {{{\sqrt x } \over {{{\left( {1 + x} \right)}^2}}}dx\left( {x \ge 0} \right)} $$.  Then f(3) – f(1) is eqaul to :

A. $$ - {\pi  \over {12}} + {1 \over 2} + {{\sqrt 3 } \over 4}$$
B. $$ {\pi  \over {12}} + {1 \over 2} - {{\sqrt 3 } \over 4}$$
C. $$ - {\pi  \over 6} + {1 \over 2} + {{\sqrt 3 } \over 4}$$
D. $${\pi  \over 6} + {1 \over 2} - {{\sqrt 3 } \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

$$\int {{{\sqrt x } \over {{{(1 + x)}^2}}}} dx(x > 0)$$

Put x = tan^{2}$$\theta $$ $$ \Rightarrow $$ 2xdx = 2tan$$\theta $$sec^{2}$$\theta $$d$$\theta $$

$$I = \int {{{2{{\tan }^2}\theta .{{\sec }^2}\theta } \over 2}} d\theta  = \int {2{{\sin }^2}\theta d\theta  = \int {(1 - \cos 2\theta )d\theta } } $$

$$ = \theta  - {{\sin 2\theta } \over 2} + c$$

$$ \Rightarrow f(x) = \theta  - {1 \over 2} \times {{2\tan \theta } \over {1 + {{\tan }^2}\theta }} + c$$ $$f(x) = \theta  - {{\tan \theta } \over {1 + {{\tan }^2}\theta }} + c = {\tan ^{ - 1}}\sqrt x  - {{\sqrt x } \over {1 + x}} + c$$

Now $$f(3) - f(1) = {\tan ^{ - 1}}\left( {\sqrt 3 } \right) - {{\sqrt 3 } \over {1 + 3}} - {\tan ^{ - 1}}(1) + {1 \over 2}$$

$$ = {\pi  \over 3} - {{\sqrt 3 } \over 4} - {\pi  \over 4} + {1 \over 2}$$

$$ = {\pi  \over 12} + {1 \over 2} - {{\sqrt 3 } \over 4}$$

</details>

---

### Q306. (JEE MAIN 2020 · medium)

If $$\int {{{\sin }^{ - 1}}\left( {\sqrt {{x \over {1 + x}}} } \right)} dx$$ = A(x)$${\tan ^{ - 1}}\left( {\sqrt x } \right)$$ + B(x) + C,

where C is a constant of integration, then the
ordered pair (A(x), B(x)) can be :

A. (x + 1, -$${\sqrt x }$$)
B. (x + 1, $${\sqrt x }$$)
C. (x - 1, -$${\sqrt x }$$)
D. (x - 1, $${\sqrt x }$$)

**Answer:** A

<details><summary>Solution</summary>

Given, I = $$\int {{{\sin }^{ - 1}}\left( {\sqrt {{x \over {1 + x}}} } \right)} dx$$

Let $${\sin ^{ - 1}}\left( {{{\sqrt x } \over {\sqrt {1 + x} }}} \right)$$ = $$\theta $$

$$ \Rightarrow $$ $${{{\sqrt x } \over {\sqrt {1 + x} }} = \sin \theta }$$

$$ \Rightarrow $$ tan $$\theta $$ = $${{{\sqrt x } \over 1}}$$

$$ \Rightarrow $$ $$\theta $$ = $${\tan ^{ - 1}}\left( {\sqrt x } \right)$$

$$ \therefore $$ I = $$\int {{{\tan }^{ - 1}}\left( {\sqrt x } \right)dx} $$

= $$\int {{{\tan }^{ - 1}}\left( {\sqrt x } \right).1dx} $$

Applying integration by parts,
 

I = $${\tan ^{ - 1}}\left( {\sqrt x } \right).x - \int {{1 \over {1 + x}}{1 \over {2\sqrt x }}xdx} $$

Let $${\sqrt x }$$ = t

$$ \Rightarrow $$ x = t^{2}

$$ \Rightarrow $$ dx = 2tdt

$$ \therefore $$ I = $${\tan ^{ - 1}}\left( {\sqrt x } \right).x - \int {{{{t^2}} \over {\left( {1 + {t^2}} \right)\left( {2t} \right)}}2tdt} $$

= $${\tan ^{ - 1}}\left( {\sqrt x } \right).x - \int {{{\left( {{t^2} + 1} \right) - 1} \over {\left( {1 + {t^2}} \right)}}dt} $$

= $${\tan ^{ - 1}}\left( {\sqrt x } \right).x - t + {\tan ^{-1}}t + c$$

= $${\tan ^{ - 1}}\left( {\sqrt x } \right).x - \sqrt x  + {\tan ^{ - 1}}\sqrt x  + c$$

$$ \therefore $$ A(x) = x + 1, B(x) = –$${\sqrt x }$$

</details>

---

### Q307. (JEE MAIN 2020 · medium)

If $$\int {{{d\theta } \over {{{\cos }^2}\theta \left( {\tan 2\theta  + \sec 2\theta } \right)}}}  = \lambda \tan \theta  + 2{\log _e}\left| {f\left( \theta  \right)} \right| + C$$

where C is a constant of integration, then the
ordered pair ($$\lambda $$, ƒ($$\theta $$)) is equal to :

A. (–1, 1 – tan$$\theta $$)
B. (1, 1 + tan$$\theta $$)
C. (–1, 1 + tan$$\theta $$)
D. (1, 1 – tan$$\theta $$)

**Answer:** C

<details><summary>Solution</summary>

I = $$\int {{{d\theta } \over {{{\cos }^2}\theta \left( {\tan 2\theta  + \sec 2\theta } \right)}}}$$

= $$\int {{{{{\sec }^2}\theta d\theta } \over {{{2\tan \theta } \over {1 - {{\tan }^2}\theta }} + {{1 + {{\tan }^2}\theta } \over {1 - {{\tan }^2}\theta }}}}} $$

= $$\int {{{\left( {1 - {{\tan }^2}\theta } \right){{\sec }^2}\theta d\theta } \over {{{\left( {1 + {{\tan }}\theta } \right)}^2}}}} $$

tan$$\theta $$ = t $$ \Rightarrow $$ sec^{2} $$\theta $$ d$$\theta $$ = dt

= $$\int {{{\left( {1 - {t^2}} \right)dt} \over {{{\left( {1 + {t}} \right)}^2}}}} $$

= $$\int {{{\left( {1 - t} \right)\left( {1 + t} \right)dt} \over {{{\left( {1 + {t}} \right)}^2}}}} $$

= $$\int {{{\left( {1 - t} \right)} \over {\left( {1 + t} \right)}}} dt$$

= $$\int {\left( {{1 \over {\left( {1 + t} \right)}} - {t \over {\left( {1 + t} \right)}}} \right)} dt$$

= $${\log _e}\left| {1 + t} \right|$$ - $$\int {\left( {{{1 + t} \over {\left( {1 + t} \right)}} - {1 \over {\left( {1 + t} \right)}}} \right)} dt$$

= $${\log _e}\left| {1 + t} \right|$$ - t + $${\log _e}\left| {1 + t} \right|$$ + C

= 2$${\log _e}\left| {1 + t} \right|$$ - t + C

= 2$${\log _e}\left| {1 + \tan \theta } \right|$$ - tan $$\theta $$ + C

$$ \therefore $$ $$\lambda $$ = -1 and ƒ($$\theta $$) = 1 + tan$$\theta $$

</details>

---

### Q308. (JEE MAIN 2020 · medium)

The integral $$\int {{{dx} \over {{{(x + 4)}^{{8 \over 7}}}{{(x - 3)}^{{6 \over 7}}}}}} $$ is equal to :

(where C is a constant of integration)

A. $${1 \over 2}{\left( {{{x - 3} \over {x + 4}}} \right)^{{3 \over 7}}} + C$$
B. $${\left( {{{x - 3} \over {x + 4}}} \right)^{{1 \over 7}}} + C$$
C. $$ - {1 \over {13}}{\left( {{{x - 3} \over {x + 4}}} \right)^{{{13} \over 7}}} + C$$
D. -$${\left( {{{x - 3} \over {x + 4}}} \right)^{-{1 \over 7}}} + C$$

**Answer:** B

<details><summary>Solution</summary>

$$\int {{{dx} \over {{{(x + 4)}^{{8 \over 7}}}{{(x - 3)}^{{6 \over 7}}}}}} $$

= $$\int {{{dx} \over {{{\left( {x + 4} \right)}^2}{{\left( {{{x - 3} \over {x + 4}}} \right)}^{{6 \over 7}}}}}} $$

Put $${{{x - 3} \over {x + 4}}}$$ = t

$$ \Rightarrow $$ $$\left\{ {{{\left( {x + 4} \right) - \left( {x - 3} \right)} \over {{{\left( {x + 4} \right)}^2}}}} \right\}dx$$ = dt

$$ \Rightarrow $$ $${{dx} \over {{{\left( {x + 4} \right)}^2}}} = {{dt} \over 7}$$

= $${1 \over 7}\int {{{dt} \over {{{\left( t \right)}^{{6 \over 7}}}}}} $$

= $${1 \over 7}\left( {{{{t^{{1 \over 7}}}} \over {{1 \over 7}}}} \right)$$ + C

= $${\left( {{{x - 3} \over {x + 4}}} \right)^{{1 \over 7}}}$$ + C

</details>

---

### Q309. (JEE MAIN 2020 · medium)

If ƒ'(x) = tan^{–1}(secx + tanx), $$ - {\pi  \over 2} < x < {\pi  \over 2}$$,

and
ƒ(0) = 0, then ƒ(1) is equal to :

A. $${1 \over 4}$$
B. $${{\pi  - 1} \over 4}$$
C. $${{\pi  + 1} \over 4}$$
D. $${{\pi + 2} \over 4}$$

**Answer:** C

<details><summary>Solution</summary>

ƒ'(x) = tan^{–1}(secx + tanx)

$$ \Rightarrow $$ ƒ'(x) = $${\tan ^{ - 1}}\left( {{{1 + \sin x} \over {\cos x}}} \right)$$ = $${\tan ^{ - 1}}\left( {{{1 + \tan {x \over 2}} \over {1 - \tan {x \over 2}}}} \right)$$

= $${\tan ^{ - 1}}\left( {\tan \left( {{\pi  \over 4} + {x \over 2}} \right)} \right)$$

As $$ - {\pi  \over 2} < x < {\pi  \over 2}$$

$$ \Rightarrow $$ $$0 < {\pi  \over 4} + {x  \over 2} < {\pi  \over 2}$$

$$ \therefore $$ ƒ'(x) = $${\pi  \over 4} + {x \over 2}$$

$$ \Rightarrow $$ f(x) = $${\pi  \over 4}x + {{{x^2}} \over 4} + c$$

$$ \because $$ ƒ(0) = 0 $$ \Rightarrow $$ c = 0

$$ \therefore $$ f(x) = $${\pi  \over 4}x + {{{x^2}} \over 4}$$

$$ \Rightarrow $$ f(1) = $${{{\pi  + 1} \over 4}}$$

</details>

---

### Q310. (JEE MAIN 2020 · medium)

If $$\int {{{\cos xdx} \over {{{\sin }^3}x{{\left( {1 + {{\sin }^6}x} \right)}^{2/3}}}}}  = f\left( x \right){\left( {1 + {{\sin }^6}x} \right)^{1/\lambda }} + c$$

where c is a constant of integration, then $$\lambda f\left( {{\pi  \over 3}} \right)$$ is equal to

A. $${9 \over 8}$$
B. 2
C. -2
D. $$-{9 \over 8}$$

**Answer:** C

<details><summary>Solution</summary>

Given I =  $$\int {{{\cos xdx} \over {{{\sin }^3}x{{\left( {1 + {{\sin }^6}x} \right)}^{2/3}}}}}$$

Let sin x = t

$$ \Rightarrow $$ cos xdx = dt

$$ \therefore $$ I = $$\int {{{dt} \over {{t^3}{{\left( {1 + {t^6}} \right)}^{2/3}}}}} $$

I = $$\int {{{dt} \over {{t^7}{{\left( {{1 \over {{t^6}}} + 1} \right)}^{2/3}}}}} $$

Let $${{1 \over {{t^6}}} + 1}$$ = z^{3}

$$ \Rightarrow $$ $$ - {6 \over {{t^7}}}dt = 3{z^2}dz$$

$$ \Rightarrow $$ $${{dt} \over {{t^7}}} = {{{z^2}} \over { - 2}}dz$$

So I = $$ - \int {{{{z^2}dz} \over {2{{\left( {{z^3}} \right)}^{2/3}}}}} $$

I = $$ - \int {{{dz} \over 2}} $$

I = $$ - {z \over 2} + C$$

I = $$ - {1 \over 2}{\left( {1 + {1 \over {{t^6}}}} \right)^{{1 \over 3}}} + C$$

I = $$ - {1 \over 2}{\left( {1 + {1 \over {{{\sin }^6}x}}} \right)^{{1 \over 3}}} + C$$

I = $$ - {1 \over {2{{\sin }^2}x}}{\left( {{{\sin }^6}x + 1} \right)^{{1 \over 3}}} + C$$

$$ \therefore $$ $$\lambda $$ = 3 and f(x) = $$ - {1 \over 2}$$cosec^{2} x

Then $$\lambda f\left( {{\pi  \over 3}} \right)$$ = 3 $$ \times $$ $$ - {1 \over 2}$$cosec^{2} $${\pi  \over 3}$$

= 3 $$ \times $$ $$ - {1 \over 2}$$ $$ \times $$ $${4 \over 3}$$ = -2

</details>

---

### Q311. (JEE MAIN 2020 · medium)

The integral $$\int\limits_1^2 {{e^x}.{x^x}\left( {2 + {{\log }_e}x} \right)} dx$$ equals :

A. e(4e + 1)
B. e(2e – 1)
C. e(4e – 1)
D. 4e^{2} – 1

**Answer:** C

<details><summary>Solution</summary>

$$\int\limits_1^2 {{e^x}.{x^x}\left( {2 + {{\log }_e}x} \right)} dx$$

= $$\int\limits_1^2 {{e^x}{x^x}\left[ {1 + \left( {1 + {{\log }_e}x} \right)} \right]} dx$$

= $$\int\limits_1^2 {{e^x}\left[ {{x^x} + {x^x}\left( {1 + {{\log }_e}x} \right)} \right]} dx$$

= $$\left[ {{e^x}{x^x}} \right]_1^2$$

= e^{2} $$ \times $$ 4 - e $$ \times $$ 1

= 4e^{2} - e

= e(4e - 1)

**Note :** $$\int {{e^x}\left( {f\left( x \right) + f'\left( x \right)} \right)dx} $$ = e^{x}f(x) + c

</details>

---

### Q312. (JEE MAIN 2020 · medium)

$$\mathop {\lim }\limits_{x \to 1} \left( {{{\int\limits_0^{{{\left( {x - 1} \right)}^2}} {t\cos \left( {{t^2}} \right)dt} } \over {\left( {x - 1} \right)\sin \left( {x - 1} \right)}}} \right)$$

A. is equal to 0
B. is equal to $${1 \over 2}$$
C. does not exist
D. is equal to $$ - {1 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 1} \left( {{{\int\limits_0^{{{\left( {x - 1} \right)}^2}} {t\cos \left( {{t^2}} \right)dt} } \over {\left( {x - 1} \right)\sin \left( {x - 1} \right)}}} \right)$$$$\left( {{0 \over 0}} \right)$$

Apply L Hospital Rule 

= $$\mathop {\lim }\limits_{x \to 1} {{2\left( {x - 1} \right).{{\left( {x - 1} \right)}^2}\cos {{\left( {x - 1} \right)}^4} - 0} \over {\left( {x - 1} \right).\cos \left( {x - 1} \right) + \sin \left( {x - 1} \right)}}$$ $$\left( {{0 \over 0}} \right)$$

= $$\mathop {\lim }\limits_{x \to 1} {{2{{\left( {x - 1} \right)}^3}\cos {{\left( {x - 1} \right)}^4}} \over {\left( {x - 1} \right).\left[ {\cos \left( {x - 1} \right) + {{\sin \left( {x - 1} \right)} \over {\left( {x - 1} \right)}}} \right]}}$$

= $$\mathop {\lim }\limits_{x \to 1} {{2{{\left( {x - 1} \right)}^2}\cos {{\left( {x - 1} \right)}^4}} \over {\cos \left( {x - 1} \right) + {{\sin \left( {x - 1} \right)} \over {\left( {x - 1} \right)}}}}$$

on taking limit

= $${0 \over {1 + 1}}$$ = 0

</details>

---

### Q313. (JEE MAIN 2020 · medium)

If I_{1} = $$\int\limits_0^1 {{{\left( {1 - {x^{50}}} \right)}^{100}}} dx$$ and

I_{2} = $$\int\limits_0^1 {{{\left( {1 - {x^{50}}} \right)}^{101}}} dx$$ such 
that I_{2}
 = $$\alpha $$I_{1}
then $$\alpha $$
equals to :

A. $${{5051} \over {5050}}$$
B. $${{5050} \over {5051}}$$
C. $${{5050} \over {5049}}$$
D. $${{5049} \over {5050}}$$

**Answer:** B

<details><summary>Solution</summary>

I_{2} = $$\int\limits_0^1 {{{\left( {1 - {x^{50}}} \right)}^{101}}} dx$$

I_{2} = $$\int\limits_0^1 {\left( {1 - {x^{50}}} \right){{\left( {1 - {x^{50}}} \right)}^{100}}dx} $$

I_{2} = $$\int\limits_0^1 {{{\left( {1 - {x^{50}}} \right)}^{100}}dx}  - \int\limits_0^1 {{x^{50}}{{\left( {1 - {x^{50}}} \right)}^{100}}dx} $$

I_{2} = I_{1} - $$\int\limits_0^1 {x.{x^{49}}{{\left( {1 - {x^{50}}} \right)}^{100}}dx} $$

Now apply IBP

I_{2} = I_{1} - 
$$\left[ {x\int\limits_0^1 {{x^{49}}{{\left( {1 - {x^{50}}} \right)}^{100}}dx}  - \int {{{d\left( x \right)} \over {dx}}.\int {{{d\left( x \right)} \over {dx}}\int\limits_0^1 {{x^{49}}{{\left( {1 - {x^{50}}} \right)}^{100}}dx} } } } \right]$$

Let (1 – x^{50}) = t

$$ \Rightarrow $$ -50x^{49}dx = dt

I_{2} = I_{1} - 
$$\left[ {x.\left( { - {1 \over {50}}} \right){{{{\left( {1 - {x^{50}}} \right)}^{101}}} \over {101}}} \right]_0^1$$ - $$ - \int\limits_0^1 {\left( { - {1 \over {50}}} \right){{{{\left( {1 - {x^{50}}} \right)}^{101}}} \over {101}}dx} $$

= I_{1} - 0 - $${ - {1 \over {50}}.{1 \over {101}}{I_2}}$$

I_{2} = I_{1} - $${1 \over {5050}}{I_2}$$

$$ \Rightarrow $$ I_{2} + $${1 \over {5050}}{I_2}$$ = I_{1}

$$ \Rightarrow $$ $${{5051} \over {5050}}{I_2}$$ = I_{1}

$$ \Rightarrow $$ I_{2} = $${{5050} \over {5051}}$$I_{1}

Given I_{2}
 = $$\alpha $$I_{1}

$$ \therefore $$ $$\alpha $$ = $${{5050} \over {5051}}$$

</details>

---

### Q314. (JEE MAIN 2020 · medium)

The value of $$\int\limits_{{{ - \pi } \over 2}}^{{\pi  \over 2}} {{1 \over {1 + {e^{\sin x}}}}dx} $$ is:

A. $$\pi $$
B. $${{3\pi  \over 2}}$$
C. $${{\pi  \over 2}}$$
D. $${{\pi  \over 4}}$$

**Answer:** C

<details><summary>Solution</summary>

I = $$\int\limits_{{{ - \pi } \over 2}}^{{\pi  \over 2}} {{1 \over {1 + {e^{\sin x}}}}dx} $$ ....(1)

Replacing x with $$\left( {{\pi  \over 2} - {\pi  \over 2} + x} \right)$$, we get

I = $$\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{dx} \over {1 + {e^{ - \sin x}}}}} $$

= $$\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{{e^{\sin x}}dx} \over {1 + {e^{\sin x}}}}} $$ .....(2)

Adding (1) and (2), we get

2I = $$\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {1dx} $$ = $$\left( {{\pi  \over 2} - \left( { - {\pi  \over 2}} \right)} \right)$$ = $$\pi $$

$$ \Rightarrow $$ I = $${{\pi  \over 2}}$$

</details>

---

### Q315. (JEE MAIN 2020 · hard)

The integral 
$$\int\limits_{{\pi  \over 6}}^{{\pi  \over 3}} {{{\tan }^3}x.{{\sin }^2}3x\left( {2{{\sec }^2}x.{{\sin }^2}3x + 3\tan x.\sin 6x} \right)dx} $$

is equal to:

A. $$ - {1 \over {9}}$$
B. $$ - {1 \over {18}}$$
C. $$ {7 \over {18}}$$
D. $${9 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

Given,

I = $$\int\limits_{{\pi  \over 6}}^{{\pi  \over 3}} {{{\tan }^3}x.{{\sin }^2}3x\left( {2{{\sec }^2}x.{{\sin }^2}3x + 3\tan x.\sin 6x} \right)dx} $$

$$I = \int\limits_{\pi /6}^{\pi /3} ({2.{{\tan }^3}} x{\sec ^2}x{\sin ^4}3x + 3{\tan ^4}x{\sin ^2}3x.\,2\sin 3xcos\,3x\,)dx$$

$$ = {1 \over 2}\int\limits_{\pi /6}^{\pi /3} ({4{{\tan }^3}} x{\sec ^2}x{\sin ^4}3x + 3.4{\tan ^4}x{\sin ^3}3xcos\,3x\,)dx$$

$$ = {1 \over 2}\int\limits_{\pi /6}^{\pi /3} {{d \over {dx}}\left( {{{\tan }^4}x{{\sin }^4}3x} \right)} dx$$

$$ = {1 \over 2}\left[ {{{\tan }^4}x{{\sin }^4}3x} \right]_{\pi /6}^{\pi /3}$$

$$ = {1 \over 2}\left[ {9.(0) - {1 \over 3}.{1 \over 3}(1)} \right] =  - {1 \over {18}}$$

</details>

---

### Q316. (JEE MAIN 2020 · medium)

Let $$f(x) = \left| {x - 2} \right|$$ and g(x) = f(f(x)), $$x \in \left[ {0,4} \right]$$. Then 
$$\int\limits_0^3 {\left( {g(x) - f(x)} \right)} dx$$ is equal to:

A. 1
B. 0
C. $${1 \over 2}$$
D. $${3 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = |x - 2|$$

$$ \therefore $$ $$f(f(x)) = \left| {|x - 2| - 2} \right| = g(x)$$

$$ \Rightarrow g(x) = \left| {|x - 2| - 2} \right| = \left\{ {\matrix{
   {|x - 4|} & {if\,x \ge 2}  \cr 
   {| - x|} & {if\,x < 2}  \cr 

 } } \right.$$

$$ \therefore $$ $$\int\limits_0^3 {(g(x) - f(x))dx} $$

$$ = \int\limits_0^3 {g(x)dx}  - \int\limits_0^3 {f(x)dx} $$

$$ = \int\limits_0^2 {| - x|dx}  + \int\limits_2^3 { - (x - 4)dx}  - \int\limits_0^2 { - (x - 2)dx}  - \int\limits_2^3 {(x - 2)dx} $$

$$ = \int\limits_0^2 {x\,dx}  - \int\limits_2^3 {(x - 4)dx}  + \int\limits_0^2 {(x - 2)dx}  - \int\limits_2^3 {(x - 2)dx} $$

$$ = \left[ {{{{x^2}} \over 2}} \right]_0^2 - \left[ {{{{x^2}} \over 2} - 4x} \right]_2^3 + \left[ {{{{x^2}} \over 2} - 2x} \right]_0^2 - \left[ {{{{x^2}} \over 2} - 2x} \right]_2^3$$

$$ = 2 - \left\{ {{9 \over 2} - 12 - 2 + 8} \right\} + \{ 2 - 4\}  - \left\{ {{9 \over 2} - 6 - 2 + 4} \right\}$$

$$ = 2 - \left\{ {{9 \over 2} - 6} \right\} - 2 - \left\{ {{9 \over 2} - 4} \right\}$$

$$ = 10 - {9 \over 2} - {9 \over 2} = {{20 - 9 - 9} \over 2} = {2 \over 2} = 1$$

</details>

---

### Q317. (JEE MAIN 2020 · medium)

If the value of the integral 

$$\int\limits_0^{{1 \over 2}} {{{{x^2}} \over {{{\left( {1 - {x^2}} \right)}^{{3 \over 2}}}}}} dx$$ 

is $${k \over 6}$$, then k is equal to :

A. $$2\sqrt 3  + \pi $$
B. $$3\sqrt 2  - \pi $$
C. $$3\sqrt 2  + \pi $$
D. $$2\sqrt 3  - \pi $$

**Answer:** D

<details><summary>Solution</summary>

$$I = \int\limits_0^{{1 \over 2}} {{{{x^2}} \over {{{(1 - {x^2})}^{{3 \over 2}}}}}} dx$$

Let $$x = \sin \theta $$

$$ \Rightarrow dx = \cos \theta d\theta $$

When x = 0 then sin$$\theta $$ = 0 $$ \Rightarrow $$ $$\theta $$ = 0

When $$x = {1 \over 2}$$ then $$\sin \theta  = {1 \over 2}$$ $$ \Rightarrow $$ $$\theta  = {\pi  \over 6}$$

$$ \therefore $$ $$I = \int\limits_0^{{\pi  \over 6}} {{{{{\sin }^2}\theta } \over {{{({{\cos }^2}\theta )}^{{3 \over 2}}}}}\cos \theta d\theta } $$

$$ = \int\limits_0^{{\pi  \over 6}} {{{{{\sin }^2}\theta } \over {{{\cos }^2}\theta }}d\theta } $$

$$ = \int\limits_0^{{\pi  \over 6}} {{{\tan }^2}d\theta }  = \int\limits_0^{{\pi  \over 6}} {({{\sec }^2}\theta  - 1)d\theta } $$

$$ = \left[ {\tan \theta  - \theta } \right]_0^{{\pi  \over 6}}$$

$$ = {1 \over {\sqrt 3 }} - {\pi  \over 6}$$

Given, $${k \over 6} = {1 \over {\sqrt 3 }} - {\pi  \over 6} = {{2\sqrt 3  - \pi } \over 6}$$

$$ \Rightarrow k = 2\sqrt 3  - \pi $$

</details>

---

### Q318. (JEE MAIN 2020 · medium)

Suppose f(x) is a polynomial of degree four,
having critical points at –1, 0, 1. If 

T = {x $$ \in $$ R |
f(x) = f(0)}, then the sum of squares of all the
elements of T is :

A. 6
B. 2
C. 8
D. 4

**Answer:** D

<details><summary>Solution</summary>

Critical points = $$ - $$1, 0, 1.

$$ \therefore $$ f'(x) = a(x $$ - $$ 1)(x + 1)x

$$ \therefore $$ f(x) = a$$\left( {{{{x^4}} \over 4} - {{{x^2}} \over 2}} \right) + C$$

$$ \because $$ f(x) = f(0)

$$ - a\left( {{{{x^4}} \over 4} - {{{x^2}} \over 2}} \right) + C = C$$

$$a{{{x^2}} \over 4}\left( {{x^2} - 2} \right) = 0$$

$$ \therefore $$ x = 0, $$\sqrt 2 $$, $$ - \sqrt 2 $$

$$ \therefore $$ T = $$\left\{ {0,\sqrt 2 , - \sqrt 2 } \right\}$$

Sum of square of elements of $$T = {0^2} + {\left( {\sqrt 2 } \right)^2} + {\left( { - \sqrt 2 } \right)^2} = 4$$

</details>

---

### Q319. (JEE MAIN 2020 · easy)

$$\int\limits_{ - \pi }^\pi  {\left| {\pi  - \left| x \right|} \right|dx} $$ is equal to :

A. $${\pi ^2}$$
B. 2$${\pi ^2}$$
C. $$\sqrt 2 {\pi ^2}$$
D. $${{{\pi ^2}} \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$\int\limits_{ - \pi }^\pi  {\left| {\pi  - \left| x \right|} \right|dx} $$

= $$2\int\limits_0^\pi  {\left| {\pi  - \left| x \right|} \right|} dx$$ [As it is even function]

= $$2\int\limits_0^\pi  {\left( {\pi  - x} \right)} dx$$

= $$2\left[ {\pi x - {{{x^2}} \over 2}} \right]_0^\pi $$

= $${\pi ^2}$$

</details>

---

### Q320. (JEE MAIN 2020 · medium)

Let a function ƒ : [0, 5] $$ \to $$ R be continuous,
ƒ(1) = 3 and F be defined as :

$$F(x) = \int\limits_1^x {{t^2}g(t)dt} $$ , where $$g(t) = \int\limits_1^t {f(u)du} $$ 

Then for the function F, the point x = 1 is :

A. a point of inflection.
B. a point of local maxima.
C. a point of local minima.
D. not a critical point.

**Answer:** C

<details><summary>Solution</summary>

$$F(x) = \int\limits_1^x {{t^2}g(t)dt} $$

$$ \Rightarrow $$ F'(x) = x^{2}g(x) = x^{2}$$\int\limits_1^t {f(u)du} $$

$$ \therefore $$ F'(1) = (1)(0) = 0

Now, F''(x) = 2xg(x) + x^{2}g'(x)

F''(1) = 2g(1) + g'(1) = 0 + g'(1) = 3

[ As g'(t) = f(t); g'(1) = f'(1) = 3 ]

So, at x = 1, F'(1) = 0 and F"(1) = 3 > 0

$$ \therefore $$ For the function f(x), x = 1 is a point of local minima.

</details>

---

### Q321. (JEE MAIN 2020 · medium)

The value of

$$\int\limits_0^{2\pi } {{{x{{\sin }^8}x} \over {{{\sin }^8}x + {{\cos }^8}x}}} dx$$ is equal to :

A. 4$$\pi $$
B. 2$$\pi $$
C. $$\pi $$^{2}
D. 2$$\pi $$^{2}

**Answer:** C

<details><summary>Solution</summary>

I = $$\int\limits_0^{2\pi } {{{x{{\sin }^8}x} \over {{{\sin }^8}x + {{\cos }^8}x}}} dx$$ .....(1)

I = $$\int\limits_0^{2\pi } {{{\left( {2\pi  - x} \right){{\sin }^8}x} \over {{{\sin }^8}x + {{\cos }^8}x}}} dx$$ ......(2)

Adding (1) and (2)

2I = $$\int\limits_0^{2\pi } {{{2\pi {{\sin }^8}x} \over {{{\sin }^8}x + {{\cos }^8}x}}} dx$$

$$ \Rightarrow $$ I = $$2\pi \int\limits_0^\pi  {{{{{\sin }^8}x} \over {{{\sin }^8}x + {{\cos }^8}x}}} dx$$

$$ \Rightarrow $$ I = $$2\pi \left[ {\int\limits_0^{\pi /2} {{{{{\sin }^8}x} \over {{{\sin }^8}x + {{\cos }^8}x}}} dx + \int\limits_0^{\pi /2} {{{{{\cos }^8}x} \over {{{\sin }^8}x + {{\cos }^8}x}}} dx} \right]$$

= $${2\pi \int\limits_0^{\pi /2} 1 dx}$$

= $$2\pi .{\pi  \over 2}$$ = $${\pi ^2}$$

</details>

---

### Q322. (JEE MAIN 2020 · medium)

If for all real triplets (a, b, c), ƒ(x) = a + bx + cx^{2};
then $$\int\limits_0^1 {f(x)dx} $$ is equal to :

A. $${1 \over 6}\left\{ {f(0) + f(1) + 4f\left( {{1 \over 2}} \right)} \right\}$$
B. $$2\left\{ 3{f(1) + 2f\left( {{1 \over 2}} \right)} \right\}$$
C. $${1 \over 3}\left\{ {f(0) + f\left( {{1 \over 2}} \right)} \right\}$$
D. $${1 \over 2}\left\{ {f(1) + 3f\left( {{1 \over 2}} \right)} \right\}$$

**Answer:** A

<details><summary>Solution</summary>

ƒ(x) = a + bx + cx^{2}

$$\int\limits_0^1 {f\left( x \right)dx} $$ = $$\left[ {ax + {{b{x^2}} \over 2} + {{c{x^3}} \over 3}} \right]_0^1$$

= $${a + {b \over 2} + {c \over 3}}$$

= $${1 \over 6}\left[ {6a + 3b + c} \right]$$

f(1) = a + b + c

f(0) = a

$$f\left( {{1 \over 2}} \right) = a + {b \over 2} + {c \over 4}$$

By checking each option you have to find the solution.

$${1 \over 6}\left\{ {f(0) + f(1) + 4f\left( {{1 \over 2}} \right)} \right\}$$

= $${1 \over 6}\left[ {a + a + b + c + 4\left( {a + {b \over 2} + {c \over 4}} \right)} \right]$$

= $${1 \over 6}\left[ {6a + 3b + c} \right]$$

$$ \therefore $$ Option (A) is correct option.

</details>

---

### Q323. (JEE MAIN 2020 · medium)

If $$I = \int\limits_1^2 {{{dx} \over {\sqrt {2{x^3} - 9{x^2} + 12x + 4} }}} $$, then :

A. $${1 \over 16} < {I^2} < {1 \over 9}$$
B. $${1 \over 8} < {I^2} < {1 \over 4}$$
C. $${1 \over 9} < {I^2} < {1 \over 8}$$
D. $${1 \over 6} < {I^2} < {1 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

Let f(x) = $${1 \over {\sqrt {2{x^3} - 9{x^2} + 12x + 4} }}$$

f'(x) = $$ - {1 \over 2}{{ - 6{x^2} - 18x + 12} \over {2{{\left( {2{x^3} - 9{x^2} + 12x + 4} \right)}^{3/2}}}}$$

= $${{ - 6\left( {x - 1} \right)\left( {x - 2} \right)} \over {2{{\left( {2{x^3} - 9{x^2} + 12x + 4} \right)}^{3/2}}}}$$

![](https://imagex.cdn.examgoal.net/7kd4dk72hwi7a/ff3d11a4-6d53-47e6-b128-a2713d84a842/ec6adc60-5822-11ea-b62d-51ccc5d4afb6/file-7kd4dk72hwi7b-370w.jpg)

f_{max} = f(1)

f_{min} = f(2)

f(1) = $${1 \over {\sqrt {2 - 9 + 12 + 4} }}$$ = $${1 \over {\sqrt 9 }}$$ = $${1 \over 3}$$

f(2) = $${1 \over {\sqrt {16 - 36 + 24 + 4} }}$$ = $${1 \over {\sqrt 8 }}$$

$$ \therefore $$ $${1 \over 3} < {I} <$$ $${1 \over {\sqrt 8 }}$$

So $${1 \over 9} < {I^2} < {1 \over 8}$$

</details>

---

### Q324. (JEE MAIN 2020 · easy)

$$\mathop {\lim }\limits_{x \to 0} {{\int_0^x {t\sin \left( {10t} \right)dt} } \over x}$$ is equal to

A. $$ - {1 \over 5}$$
B. $$ - {1 \over 10}$$
C. 0
D. $$ {1 \over 10}$$

**Answer:** C

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{\int_0^x {t\sin \left( {10t} \right)dt} } \over x}$$

This is in $${0 \over 0}$$ form.

So apply newton leibniz rule

$$\mathop {\lim }\limits_{x \to 0} {{x.\sin \left( {10x} \right) - 0} \over 1}$$ = 0

</details>

---

### Q325. (JEE MAIN 2020 · medium)

The value of $$\alpha $$ for which 

$$4\alpha \int\limits_{ - 1}^2 {{e^{ - \alpha \left| x \right|}}dx}  = 5$$, is:

A. $${\log _e}2$$
B. $${\log _e}\sqrt 2 $$
C. $${\log _e}\left( {{4 \over 3}} \right)$$
D. $${\log _e}\left( {{3 \over 2}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$$4\alpha \int\limits_{ - 1}^2 {{e^{ - \alpha \left| x \right|}}dx}  = 5$$

$$ \Rightarrow $$ $$4\alpha \int\limits_{ - 1}^0 {{e^{\alpha x}}dx}  + 4\alpha \int\limits_0^2 {{e^{ - \alpha x}}dx} $$ = 5

$$ \Rightarrow $$ $$4\alpha \left[ {{{{e^{\alpha x}}} \over \alpha }} \right]_{ - 1}^0 + 4\alpha \left[ {{{{e^{ - \alpha x}}} \over { - \alpha }}} \right]_0^2$$ = 5

$$ \Rightarrow $$ $$4{e^{ - 2\alpha }} + 4{e^{ - \alpha }} - 3$$ = 0

Let e^{-$$\alpha $$} = t

$$ \therefore $$ 4t^{2} + 4t - 3 = 0

$$ \Rightarrow $$ t = $${1 \over 2}$$

$$ \therefore $$ e^{-$$\alpha $$} = $${1 \over 2}$$

$$ \Rightarrow $$ $$\alpha $$ = $${\log _e}2$$

</details>

---

### Q326. (JEE MAIN 2020 · medium)

If $$\theta $$_{1}
 and $$\theta $$_{2}
 be respectively the smallest and the largest values of $$\theta $$ in (0, 2$$\pi $$) - {$$\pi $$} which satisfy
the equation,

2cot^{2}$$\theta $$ - $${5 \over {\sin \theta }}$$ + 4 = 0, then

$$\int\limits_{{\theta _1}}^{{\theta _2}} {{{\cos }^2}3\theta d\theta } $$ is equal to :

A. $${\pi  \over 9}$$
B. $${{2\pi } \over 3}$$
C. $${{\pi } \over 3}$$
D. $${\pi  \over 3} + {1 \over 6}$$

**Answer:** C

<details><summary>Solution</summary>

2cot^{2}$$\theta $$ - $${5 \over {\sin \theta }}$$ + 4 = 0

$$ \Rightarrow $$ $$2{{{{\cos }^2}\theta } \over {{{\sin }^2}\theta }} - {5 \over {\sin \theta }} + 4$$ = 0

$$ \Rightarrow $$ 2sin^{2}
$$\theta $$ – 5sin$$\theta $$ + 2 = 0
 

$$ \Rightarrow $$ (2sin$$\theta $$ – 1)(sin$$\theta $$ – 2) = 0

$$ \therefore $$ sin$$\theta $$ = $${1 \over 2}$$ [ sin$$\theta $$ = 2 not possible]

$$ \therefore $$ $$\theta $$_{1} = $${\pi  \over 6}$$ and $$\theta $$_{2} = $${{5\pi } \over 6}$$ as $$\theta $$_{1} $$<$$ $$\theta $$_{2}

$$ \therefore $$ I = $$\int\limits_{{\pi  \over 6}}^{{{5\pi } \over 6}} {{{\cos }^2}3\theta d\theta } $$

= $$\int\limits_{{\pi  \over 6}}^{{{5\pi } \over 6}} {{{1 + \cos 6\theta } \over 2}d\theta } $$

= $${1 \over 2}\left[ {\theta  + {{\sin 6\theta } \over 2}} \right]_{{\pi  \over 6}}^{{{5\pi } \over 6}}$$

= $${{\pi  \over 3}}$$

</details>

---

### Q327. (JEE MAIN 2020 · medium)

If ƒ(a + b + 1 - x) = ƒ(x), for all x, where a and b are fixed positive real numbers, then

$${1 \over {a + b}}\int_a^b {x\left( {f(x) + f(x + 1)} \right)} dx$$ is equal to:

A. $$\int_{a - 1}^{b - 1} {f(x+1)dx} $$
B. $$\int_{a + 1}^{b + 1} {f(x + 1)dx} $$
C. $$\int_{a - 1}^{b - 1} {f(x)dx} $$
D. $$\int_{a + 1}^{b + 1} {f(x)dx} $$

**Answer:** A

<details><summary>Solution</summary>

I = $${1 \over {a + b}}\int_a^b {x\left( {f(x) + f(x + 1)} \right)} dx$$ ...(1)

x $$ \to $$ a + b - x

I = $${1 \over {a + b}}\int\limits_a^b {\left( {a + b - x} \right)\left( {f\left( {a + b - x} \right) + f\left( {a + b - x + 1} \right)} \right)dx} $$

I = $${1 \over {a + b}}\int\limits_a^b {\left( {a + b - x} \right)\left( {f\left( {x + 1} \right) + f\left( x \right)} \right)dx} $$ .....(2)

[As ƒ(x) = ƒ(a + b + 1 - x)

$$ \Rightarrow $$ ƒ(x + 1) = ƒ(a + b - x)]

Adding (1) and (2) we get

2I = $${{a + b} \over {a + b}}\int\limits_a^b {\left( {f\left( {x + 1} \right) + f\left( x \right)} \right)dx} $$

$$ \Rightarrow $$ I = $${1 \over 2}\int\limits_a^b {f\left( x \right)dx}  + {1 \over 2}\int\limits_a^b {f\left( {x + 1} \right)dx} $$

$$ \Rightarrow $$ I = $${1 \over 2}\int\limits_a^b {f\left( x \right)dx}  + {1 \over 2}\int\limits_a^b {f\left( {a + b - x + 1} \right)dx} $$

$$ \Rightarrow $$ I = $${1 \over 2}\int\limits_a^b {f\left( x \right)dx}  + {1 \over 2}\int\limits_a^b {f\left( x \right)dx} $$

$$ \Rightarrow $$ I = $$\int\limits_a^b {f\left( x \right)dx} $$

Let x = t + 1

$$ \therefore $$ I = $$\int\limits_{a - 1}^{b - 1} {f\left( {t + 1} \right)dt} $$

= $$\int\limits_{a - 1}^{b - 1} {f\left( {x + 1} \right)dx} $$

</details>

---

### Q328. (JEE MAIN 2020 · medium)

Let {x} and [x] denote the fractional part of x and 
the greatest integer $$ \le $$ x respectively of a real
 number x. If $$\int_0^n {\left\{ x \right\}dx} ,\int_0^n {\left[ x \right]dx} $$ and 10(n^{2} – n), 
$$\left( {n \in N,n > 1} \right)$$  are three consecutive terms of a G.P., then n is equal to_____.


**Answer:** 21

<details><summary>Solution</summary>

$$\int\limits_0^n {\left\{ x \right\}} dx = n\int\limits_0^1 x dx = n\left( {{{{x^2}} \over 2}} \right)_0^1 = {n \over 2}$$

[As period of {x} = 1]

$$\int\limits_0^n {\left[ x \right]} dx = \int\limits_0^1 0 dx + \int\limits_1^2 1 dx + ... + \int\limits_{n - 1}^n {\left( {n - 1} \right)} dx$$

= 1 + 2 + 3 + ....+ (n - 1)

= $${{n\left( {n - 1} \right)} \over 2}$$

As $${n \over 2}$$, $${{n\left( {n - 1} \right)} \over 2}$$, 10(n^{2} – n) are in GP.

$$ \therefore $$ $${\left[ {{{n\left( {n - 1} \right)} \over 2}} \right]^2} = {n \over 2} \times 10\left( {{n^2} - n} \right)$$

$$ \Rightarrow $$ n^{2}
 = 21n

$$ \Rightarrow $$ n = 21

</details>

---

### Q329. (JEE MAIN 2020 · medium)

Let [t] denote the greatest integer less than or
equal to t. 
Then the value of $$\int\limits_1^2 {\left| {2x - \left[ {3x} \right]} \right|dx} $$ is ______.


**Answer:** 1

<details><summary>Solution</summary>

$$\int\limits_1^2 {\left| {2x - \left[ {3x} \right]} \right|dx} $$ 

$$ = \int\limits_1^2 {\left| {2x - \left( {3x - \left\{ {3x} \right\}} \right)} \right|dx} $$

$$ = \int\limits_1^2 {\left| {\left\{ {3x} \right\} - x} \right|dx} $$

We know, 0 $$ \le $$ $$\left\{ {3x} \right\} < 1$$ and x > 1

$$\therefore \left\{ {3x} \right\} - x < 0$$

So, $$\left| {\left\{ {3x} \right\} - 2} \right| =  - \left[ {\left\{ {3x} \right\} - x} \right]$$

$$ = \int\limits_1^2 {\left( {x - \left\{ {3x} \right\}} \right)dx} $$

$$ = \left[ {{{{x^2}} \over 2}} \right]_1^2 - \int\limits_{3 \times {1 \over 3}}^{6 \times {1 \over 3}} {\left\{ {3x} \right\}dx} $$   [Period of {x} = 1, so period of {3x} = $${1 \over 3}$$]

$$ = \left( {2 - {1 \over 2}} \right) - \left( {6 - 3} \right)\int\limits_0^{{1 \over 3}} {3xdx} $$

$$ = {3 \over 2} - 3 \times 3\left[ {{{{x^2}} \over 2}} \right]_0^{{1 \over 3}}$$

$$ = {3 \over 2} - {9 \over 2}\left[ {{1 \over 9} - 0} \right]$$

$$ = {3 \over 2} - {1 \over 2}$$ = 1

</details>

---

### Q330. (JEE MAIN 2020 · medium)

The integral $$\int\limits_0^2 {\left| {\left| {x - 1} \right| - x} \right|dx} $$
 is equal to______.


**Answer:** 1.50

<details><summary>Solution</summary>

$$\int\limits_0^2 {\left| {\left| {x - 1} \right| - x} \right|dx} $$

= $$\int\limits_0^1 {\left| { - \left( {x - 1} \right) - x} \right|} dx$$ + $$ + \int\limits_1^2 {\left| {\left( {x - 1} \right) - x} \right|} dx$$

= $$\int\limits_0^1 {\left| {1 - x - x} \right|} dx + \int\limits_1^2 {dx} $$

= $$\int\limits_0^1 {\left| {1 - 2x} \right|} dx + \int\limits_1^2 {dx} $$

= $$\int\limits_0^{{1 \over 2}} {\left( {1 - 2x} \right)} dx + \int\limits_{{1 \over 2}}^1 {\left( {2x - 1} \right)dx}  + \int\limits_1^2 {dx} $$

= $$\left[ {x - {x^2}} \right]_0^{{1 \over 2}} + \left[ {x - {x^2}} \right]_{{1 \over 2}}^1 + \left( {2 - 1} \right)$$

= $$\left( {{1 \over 2} - {1 \over 4}} \right) + \left[ {\left( {1 - 1} \right) - \left( {{1 \over 4} - {1 \over 2}} \right)} \right] + 1$$

= $${3 \over 2}$$ = 1.5

</details>

---

### Q331. (JEE ADVANCED 2020 · medium)

Let $$f:R \to R$$ be a differentiable function such that its derivative f' is continuous and f($$\pi $$) = $$-$$6.

If $$F:[0,\pi ] \to R$$ is defined by $$F(x) = \int_0^x {f(t)dt} $$, and if $$\int_0^\pi  {(f'(x)}  + F(x))\cos x\,dx$$ = 2

then the value of f(0) is ...........


**Answer:** 4

<details><summary>Solution</summary>

It is given that, for functions

$$f:R \to R$$

and $$F:[0,\pi ] \to R$$,

$$F(x) = \int_0^x {f(t)dt} $$, where $$f(\pi ) =  - 6$$

$$ \Rightarrow F'(\pi ) = f(\pi ) =  - 6$$ .... (i)

Now, $$\int_0^\pi  {(f'(x)}  + F(x))\cos x\,dx$$

$$ = \int_0^\pi  {f'(x)\cos x\,dx + \int_0^\pi  {F(x)\cos x\,dx} } $$

$$ = [\cos x\,f(x)]_0^\pi  + \int_0^\pi  {f(x)\sin x\,dx}  + \int_0^\pi  {F(x)\cos x\,dx} $$

{by integration by parts}

$$ = ( - 1)( - 6) - f(0) + [(\sin x)F(x)]_0^\pi  - \int_0^\pi  {F(x)\cos x\,dx + \int_0^\pi  {F(x)\cos x\,dx} } $$

$$ = 6 - f(0) = 2$$ (given)

$$ \Rightarrow f(0) = 4$$

</details>

---

### Q332. (JEE ADVANCED 2020 · medium)

Let b be a nonzero real number. Suppose f : R $$ \to $$ R is a differentiable function such that f(0) = 1. If the derivative f' of f satisfies the equation $$f'(x) = {{f(x)} \over {{b^2} + {x^2}}}$$

for all x$$ \in $$R, then which of the following statements is/are TRUE?

A. If b > 0, then f is an increasing function
B. If b < 0, then f is a decreasing function
C. f(x) f($$-$$x) = 1 for all x$$ \in $$R
D. f(x) $$-$$f($$-$$x) = 0 for all x$$ \in $$R

**Answer:** A

<details><summary>Solution</summary>

Given differential equation

$$f'(x) = {{f(x)} \over {{b^2} + {x^2}}}$$

$$ \Rightarrow \int {{{f'(x)} \over {f(x)}}dx = \int {{{dx} \over {{b^2} + {x^2}}}} } $$

$$ \Rightarrow {\log _e}|f(x)| = {1 \over b}{\tan ^{ - 1}}\left( {{x \over b}} \right) + c$$

$$ \because $$ f(0) = 1, so c = 0

$$ \therefore $$ $$|f(x)| = {e^{{1 \over b}{{\tan }^{ - 1}}\left( {{x \over b}} \right)}}$$

$$ \Rightarrow f(x) = {e^{{1 \over b}{{\tan }^{ - 1}}\left( {{x \over b}} \right)}}$$ or $$ - {e^{{1 \over b}{{\tan }^{ - 1}}\left( {{x \over b}} \right)}}$$

$$ \because $$ $$f(0) = 1 \Rightarrow f(x) = {e^{{1 \over b}{{\tan }^{ - 1}}\left( {{x \over b}} \right)}}$$

and $$f'(x) = {1 \over {{b^2}}}{{{e^{{1 \over b}{{\tan }^{ - 1}}\left( {{x \over b}} \right)}}} \over {1 + {{\left( {{x \over b}} \right)}^2}}} = {{{e^{{1 \over b}{{\tan }^{ - 1}}\left( {{x \over b}} \right)}}} \over {{b^2} + {x^2}}}$$

$$ \therefore $$ $$f'(x) > 0\forall x \in R$$ and $$b \in {R_0}$$.

Therefore, f(x) is an increasing function $$\forall b \in {R_0}$$.

and f(x) f($$-$$x)

$$ = {e^{{1 \over b}{{\tan }^{ - 1}}\left( {{x \over b}} \right)}}\,.\,{e^{ - {1 \over b}{{\tan }^{ - 1}}\left( {{x \over b}} \right)}} = 1$$

</details>

---

### Q333. (JEE ADVANCED 2020 · hard)

Which of the following inequalities is/are TRUE?

A. $$\int_0^1 {x\cos xdx\, \ge \,{3 \over 8}} $$
B. $$\int_0^1 {x\sin xdx\, \ge \,{3 \over {10}}} $$
C. $$\int_0^1 {{x^2}\cos xdx\, \ge \,{1 \over 2}} $$
D. $$\int_0^1 {{x^2}\sin xdx\, \ge \,{2 \over 9}} $$

**Answer:** A

<details><summary>Solution</summary>

$$ \because $$ $$\cos x = 1 - {{{x^2}} \over {2!}} + {{{x^4}} \over {4!}} - {{{x^6}} \over {6!}} + ...$$

and $$\sin x = x - {{{x^3}} \over {3!}} + {{{x^5}} \over {5!}} - {{{x^7}} \over {7!}} + ....$$

$$ \therefore $$ $$\int_0^1 {x\cos xdx}  \ge \int_0^1 {\left( {x - {{{x^3}} \over {2!}}} \right)} \,dx$$

$$ = \left[ {{{{x^2}} \over 2} - {{{x^4}} \over 8}} \right]_0^1 = {1 \over 2} - {1 \over 8} = {3 \over 8}$$

$$ \Rightarrow \int_0^1 {x\cos xdx\, \ge \,{3 \over 8}} $$

and, $$\int_0^1 {x\sin dx \ge \int_0^1 {\left( {{x^2} - {{{x^4}} \over 6}} \right)} \,dx} $$

$$\left[ {{{{x^3}} \over 3} - {{{x^5}} \over {30}}} \right]_0^1 = {1 \over 3} - {1 \over {30}} = {9 \over {30}} = {3 \over {10}}$$

$$ \Rightarrow \int_0^1 {x\sin xdx\, \ge \,{3 \over {10}}} $$

and, $$\int_0^1 {{x^2}\cos xdx\, \ge \,\int_0^1 {\left( {{x^3} - {{{x^5}} \over 2}} \right)\,dx} } $$

$$ = \left[ {{{{x^4}} \over 4} - {{{x^6}} \over {12}}} \right]_0^1 = {1 \over 4} - {1 \over {12}} = {2 \over {12}} = {1 \over 6}$$

$$ \therefore $$ $$\int_0^1 {{x^2}\cos xdx\, \ge \,{1 \over 6}} $$

and, $$\int_0^1 {{x^2}\sin xdx\, \ge \int_0^1 {\left( {{x^3} - {{{x^5}} \over 6}} \right)\,dx} } $$

$$ = \left[ {{{{x^4}} \over 4} - {{{x^6}} \over {36}}} \right]_0^1 = {1 \over 4} - {1 \over {36}} = {8 \over {36}} = {2 \over 9}$$

$$ \therefore $$ $$\int_0^1 {{x^2}\sin xdx\, \ge \,{2 \over 9}} $$

</details>

---

### Q334. (JEE MAIN 2019 · medium)

Let $$a \in \left( {0,{\pi  \over 2}} \right)$$ be fixed. If the integral

$$\int {{{\tan x + \tan \alpha } \over {\tan x - \tan \alpha }}} dx$$ = A(x) cos 2$$\alpha $$ + B(x) sin 2$$\alpha $$ + C,  where C is a

constant of integration, then the functions A(x) and B(x) are respectively :

A. $$x - \alpha $$ and $${\log _e}\left| {\cos \left( {x - \alpha } \right)} \right|$$
B. $$x + \alpha $$ and $${\log _e}\left| {\sin \left( {x - \alpha } \right)} \right|$$
C. $$x + \alpha $$ and $${\log _e}\left| {\sin \left( {x + \alpha } \right)} \right|$$
D. $$x - \alpha $$ and $${\log _e}\left| {\sin \left( {x - \alpha } \right)} \right|$$

**Answer:** D

<details><summary>Solution</summary>

To solve the given integral, first we simplify the expression in the integral as follows :

$$\int {{{\tan x + \tan \alpha } \over {\tan x - \tan \alpha }}} dx = \int {{{\sin x \over \cos x} + {\sin \alpha \over \cos \alpha }} \over {{\sin x \over \cos x} - {\sin \alpha \over \cos \alpha }}} dx$$ 

Simplifying further, this becomes :

$$\int {{{\sin x\cos \alpha + \sin \alpha \cos x} \over {\sin x\cos \alpha - \sin \alpha \cos x}}} dx$$ 

By using the formula for sin(a + b) = sin a cos b + cos a sin b and sin(a - b) = sin a cos b - cos a sin b, we get :

$$\int {{{\sin(x + \alpha)}} \over {\sin(x - \alpha)}} dx$$ 

Now, let's use the substitution method. Let t = x - α, therefore x = y + α and dx = dt. Substituting these values into the integral, we get :

= $$\int {{{\sin(t + 2\alpha)}} \over {\sin y}} dy$$ 

$$
\begin{aligned}
& =\int \frac{\sin t \cos 2 \alpha+\sin 2 \alpha \cos t}{\sin t} d t \\\\
& =\int\left(\cos 2 \alpha+\sin 2 \alpha \frac{\cos t}{\sin t}\right) d t
\end{aligned}
$$

$$
\begin{aligned}
& =t(\cos 2 \alpha)+(\sin 2 \alpha) \log _e|\sin t|+C \\\\
& =(x-\alpha) \cos 2 \alpha+(\sin 2 \alpha) \log _e|\sin (x-\alpha)|+C \\\\
& =A(x) \cos 2 \alpha+B(x) \sin 2 \alpha+C \text { (given) }
\end{aligned}
$$

Now on comparing, we get

$$
A(x)=x-\alpha \text { and } B(x)=\log _e|\sin (x-\alpha)|
$$

</details>

---

### Q335. (JEE MAIN 2019 · medium)

The integral $$\int {{{2{x^3} - 1} \over {{x^4} + x}}} dx$$ is equal to :

(Here C is a constant of integration)

A. $${\log _e}{{\left| {{x^3} + 1} \right|} \over {{x^2}}} + C$$
B. $${1 \over 2}{\log _e}{{\left| {{x^3} + 1} \right|} \over {{x^2}}} + C$$
C. $${\log _e}\left| {{{{x^3} + 1} \over x}} \right| + C$$
D. $${1 \over 2}{\log _e}{{{{\left( {{x^3} + 1} \right)}^2}} \over {\left| {{x^3}} \right|}} + C$$

**Answer:** C

<details><summary>Solution</summary>

$$\int {{{2{x^3} - 1} \over {{x^4} + x}}dx = \int {{{2x - {x^{ - 2}}} \over {{x^2} + {x^{ - 1}}}}dx = \ln ({x^2} + {x^{ - 1}}} } ) + c$$

$$ \Rightarrow \ln ({x^3} + 1) - \ln x + c$$

</details>

---

### Q336. (JEE MAIN 2019 · medium)

If $$\int {{x^5}} {e^{ - {x^2}}}dx = g\left( x \right){e^{ - {x^2}}} + c$$,  where c is a constant of integration, then $$g$$(–1) is equal to :

A. 1
B. - 1
C. $$ - {5 \over 2}$$
D. $$ - {1 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

Let x^{2} = t

$$ \Rightarrow {1 \over 2}\int {{t^2}{e^{ - t}}dt} $$

$$ \Rightarrow {1 \over 2}\left[ { - {t^2}{e^{ - t}} + \int {2t{e^{ - t}}dt} } \right]$$

$$ \Rightarrow {{ - {t^2}{e^{ - t}}} \over 2} - t{e^{ - t}} - {e^{ - t}}$$

$$ \Rightarrow \left( { - {{{x^4}} \over 2} - {x^2} - 1} \right){e^{ - {x^2}}} + c$$

Then $$g(x) =  - {{{x^4}} \over 2} - {x^2} - 1$$

$$ \Rightarrow g( - 1) =  - {1 \over 2} - 1 - 1$$

$$ \Rightarrow  - {5 \over 2}$$

</details>

---

### Q337. (JEE MAIN 2019 · medium)

If $$\int {{{dx} \over {{{\left( {{x^2} - 2x + 10} \right)}^2}}}}  = A\left( {{{\tan }^{ - 1}}\left( {{{x - 1} \over 3}} \right) + {{f\left( x \right)} \over {{x^2} - 2x + 10}}} \right) + C$$

 where C is a constant of integration then :

A. A =$${1 \over {54}}$$ and f(x) = 9(x–1)^{2}
B. A =$${1 \over {54}}$$ and f(x) = 3(x–1)
C. A =$${1 \over {81}}$$ and f(x) = 3(x–1)
D. A =$${1 \over {27}}$$ and f(x) = 9(x–1)^{2}

**Answer:** B

<details><summary>Solution</summary>

$$\int {{{dx} \over {{{({x^2} - 2x + 10)}^2}}} = \int {{{dx} \over {{{({{(x - 1)}^2} + 9)}^2}}}} } $$

$$Let{\rm{ }}{\left( {x{\rm{ }}-{\rm{ }}1} \right)^2}{\rm{ }} = {\rm{ }}9ta{n^2}\theta \,\,\,\,...\left( i \right)$$

$$ \Rightarrow \tan \theta  = {{x - 1} \over 3}$$

On Differentiating ...(i)

2(x – 1)dx = 18tan$$\theta $$ sec^{2}$$\theta $$ d$$\theta $$

$$ \therefore I = \int {{{18\tan \theta {{\sec }^2}\theta d\theta } \over {2 \times 3\tan \theta  \times 81{{\sec }^4}\theta }}} $$

$$I = {1 \over {27}}\int {{{\cos }^2}\theta \,d\theta }  = {1 \over {27}} \times {1 \over 2}\int {\left( {1 + \cos 2\theta } \right)} d\theta $$

$$I = {1 \over {54}}\left\{ {\theta  + {{\sin 2\theta } \over 2}} \right\} + c$$

$$I = {1 \over {54}}\left\{ {{{\tan }^{ - 1}}\left( {{{x - 1} \over 3}} \right) + {1 \over 2} \times {{2\left( {{{x - 1} \over 3}} \right)} \over {1 + {{\left( {{{x - 1} \over 3}} \right)}^2}}}} \right\} + c$$

$$I = {1 \over {54}}\left[ {{{\tan }^{ - 1}}\left( {{{x - 1} \over 3}} \right) + {{3(x - 1)} \over {{x^2} - 2x + 10}}} \right] + c$$

then $$A = {1 \over {54}}$$

f(x) = 3(x – 1)

</details>

---

### Q338. (JEE MAIN 2019 · medium)

$$\int {{e^{\sec x}}}$$ $$(\sec x\tan xf(x) + \sec x\tan x + se{x^2}x)dx$$

= e^{secx}f(x) + C then a possible choice of f(x) is :-

A. x sec x + tan x + 1/2
B. sec x + xtan x - 1/2
C. sec x - tan x - 1/2
D. sec x + tan x + 1/2

**Answer:** D

<details><summary>Solution</summary>

Given

$$\int {{e^{\sec x}}\left( {\sec x\tan x\,f(x) + (sec\,x\,tan\,x\, + se{c^2}x)} \right)} $$

$$ = {e^{\sec x}}f(x) + C$$

Differentiating both sides with respect to x,

$${e^{\sec x}}.\sec x\tan x\,f\left( x \right)$$ + $${e^{\sec x}}\left( {\sec x\tan x + {{\sec }^2}x} \right)$$

= $${e^{\sec x}}$$. f'(x) + f(x)$${e^{\sec x}}$$.$$\sec x\tan x$$

$$ \Rightarrow $$ $${e^{\sec x}}\left( {\sec x\tan x + {{\sec }^2}x} \right)$$ = $${e^{\sec x}}$$. f'(x)

$$ \Rightarrow $$ f'(x) = $${\sec x\tan x + {{\sec }^2}x}$$

$$ \therefore $$ $$f(x) = \int {\left( {\left( {\sec x\tan x} \right) + {{\sec }^2}x} \right)dx} $$

$$ \therefore $$ $$f(x) = \sec x + \tan x + C$$

From question we can not find the value of C. So we have to choose any random value of C where ($$\sec x + \tan x$$) present.

Only in option D, ($$\sec x + \tan x$$) term present. So only possible option is D.

</details>

---

### Q339. (JEE MAIN 2019 · medium)

The integral $$\int {{\rm{se}}{{\rm{c}}^{{\rm{2/ 3}}}}\,{\rm{x }}\,{\rm{cose}}{{\rm{c}}^{{\rm{4 / 3}}}}{\rm{x \,dx}}} $$ is equal to
(Hence C is a constant of integration)

A. -3/4 tan ^{- 4 / 3} x + C
B. 3tan^{–1/3}x + C
C. –3cot^{–1/3}x+ C
D. - 3tan^{–1/3}x + C

**Answer:** D

<details><summary>Solution</summary>

$$\int {{{\sec }^{{2 \over 3}}}} x\cos e{c^{{4 \over 3}}}xdx$$

= $$\int {{{{{\sec }^{{2 \over 3}}}x} \over {\cos e{c^{{2 \over 3}}}x}}\cos e{c^2}xdx} $$

= $$\int {{1 \over {{{\cot }^{{2 \over 3}}}x}}\cos e{c^2}xdx} $$

Let cot x = t^{3}

$$ \Rightarrow $$ - cosec^{2}x dx = 3t^{2}dt

= $$ - 3\int {{{{t^2}dt} \over {{t^2}}}} $$

= -3t + C

= -3$${{{\cot }^{{1 \over 3}}}x}$$ + C

= -3$${{{\tan }^{ - {1 \over 3}}}x}$$ + C

</details>

---

### Q340. (JEE MAIN 2019 · medium)

If $$\int {{{dx} \over {{x^3}{{(1 + {x^6})}^{2/3}}}} = xf(x){{(1 + {x^6})}^{{1 \over 3}}} + C} $$ 

where C is a constant of integration, then the
function ƒ(x) is equal to

A. $${3 \over {{x^2}}}$$
B. $$ - {1 \over {6{x^3}}}$$
C. $$ - {1 \over {2{x^3}}}$$
D. $$ - {1 \over {2{x^2}}}$$

**Answer:** C

<details><summary>Solution</summary>

I = $$\int {{{dx} \over {{x^3}{{\left( {1 + {x^6}} \right)}^{{2 \over 3}}}}}} $$

= $$\int {{{dx} \over {{x^7}{{\left( {{1 \over {{x^6}}} + 1} \right)}^{{2 \over 3}}}}}} $$

Let $${{1 \over {{x^6}}} + 1}$$ = t

$$ \Rightarrow $$ $${{ - 6} \over {{x^7}}}dx = dt$$

$$ \Rightarrow $$ $${{dx} \over {{x^7}}} =  - {{dt} \over 6}$$

$$ \therefore $$ I = $$ - {1 \over 6}\int {{{dt} \over {{t^{{2 \over 3}}}}}} $$

= $$ - {1 \over 6}\left[ {{{{t^{{1 \over 3}}}} \over {{1 \over 3}}}} \right] + C$$

= $$ - {1 \over 2}{\left[ {{1 \over {{x^6}}} + 1} \right]^{{1 \over 3}}} + C$$

= $$ - {1 \over 2}{{{{\left( {1 + {x^6}} \right)}^{{1 \over 3}}}} \over {{x^2}}} \times {x \over x} + C$$

= $$x.\left( { - {1 \over {2{x^3}}}} \right).{\left( {1 + {x^6}} \right)^{{1 \over 3}}} + C$$

$$ \therefore $$ f(x) = $${ - {1 \over {2{x^3}}}}$$

</details>

---

### Q341. (JEE MAIN 2019 · medium)

$$\int {{{\sin {{5x} \over 2}} \over {\sin {x \over 2}}}dx} $$ is equal to

(where c is a constant of integration)

A. 2x + sinx + 2sin2x + c
B. x + 2sinx + sin2x + c
C. x + 2sinx + 2sin2x + c
D. 2x + sinx + sin2x + c

**Answer:** B

<details><summary>Solution</summary>

$$\int {{{\sin {{5x} \over 2}} \over {\sin {x \over 2}}}dx} $$

= $$\int {{{2\cos {x \over 2}.\sin {{5x} \over 2}} \over {2\cos {x \over 2}.\sin {x \over 2}}}} dx $$

= $$\int {{{\sin \left( {{{5x} \over 2} + {x \over 2}} \right) + \sin \left( {{{5x} \over 2} - {x \over 2}} \right)} \over {\sin x}}} dx$$

= $$\int {{{\sin 3x + \sin 2x} \over {\sin x}}} dx$$

Use sin2x = 2sinxcosx and sin3x = 3sinx
– 4sin^{3}x

= $$\int {{{3\sin x - 4{{\sin }^3}x + 2\sin x\cos x} \over {\sin x}}} dx$$

= $$\int {\left( {3 - 4{{\sin }^2}x + 2\cos x} \right)} dx$$

= $$\int {\left( {3 - 2\left( {1 - \cos 2x} \right) + 2\cos x} \right)} dx$$

= $$\int {\left( {1 + 2\cos 2x + 2\cos x} \right)} dx$$

= x + sin2x + 2sinx + C

</details>

---

### Q342. (JEE MAIN 2019 · medium)

The integral $$\int {{{3{x^{13}} + 2{x^{11}}} \over {{{\left( {2{x^4} + 3{x^2} + 1} \right)}^4}}}} \,dx$$ is equal to : (where C is a constant of integration)

A. $${{{x^{12}}} \over {6{{\left( {2{x^4} + 3{x^2} + 1} \right)}^3}}}$$ + $$C$$
B. $${{{x^4}} \over {6{{\left( {2{x^4} + 3{x^2} + 1} \right)}^3}}} + C$$
C. $${{{x^{12}}} \over {{{\left( {2{x^4} + 3{x^2} + 1} \right)}^3}}} + C$$
D. $${{{x^4}} \over {{{\left( {2{x^4} + 3{x^2} + 1} \right)}^3}}} + C$$

**Answer:** A

<details><summary>Solution</summary>

$$\int {{{3{x^{13}} + 2{x^{11}}} \over {{{\left( {2{x^4} + 3{x^2} + 1} \right)}^4}}}} dx$$

$$\int {{{\left( {{3 \over {{x^3}}} + {2 \over {{x^5}}}} \right)dx} \over {{{\left( {2 + {3 \over {{x^2}}} + {1 \over {{x^4}}}} \right)}^4}}}} $$

Let  $$\left( {2 + {3 \over {{x^2}}} + {1 \over {{x^4}}}} \right) = t$$

$$ - {1 \over 2}\int {{{dt} \over {{t^4}}}}  = {1 \over {6{t^3}}} + C$$

$$ \Rightarrow {{{x^{12}}} \over {6{{\left( {2{x^4} + 3{x^2} + 1} \right)}^3}}} + C$$

</details>

---

### Q343. (JEE MAIN 2019 · medium)

The integral $$\int \, $$cos(log_{e} x) dx  is equal to : (where C is a constant of integration)

A. $${x \over 2}$$[sin(log_{e} x) $$-$$ cos(log_{e} x)] + C
B. x[cos(log_{e} x) + sin(log_{e} x)] + C
C. $${x \over 2}$$[cos(log_{e} x) + sin(log_{e} x)] + C
D. x[cos(log_{e} x) $$-$$ sin(log_{e} x)] + C

**Answer:** C

<details><summary>Solution</summary>

$${\rm I} = \int {\cos \left( {\ell nx} \right)} dx$$

$${\rm I} = \cos (\ln x).x + \int {\sin \left( {\ell nx} \right)dx} $$

$${\rm I} = \cos \left( {\ell nx} \right)x + \left[ {\sin \left( {\ell nx} \right).x - \int {\cos \left( {\ell nx} \right)dx} } \right]$$

$${\rm I} = {x \over 2}\left[ {\sin \left( {\ell nx} \right) + \cos \left( {\ell nx} \right)} \right] + C$$

</details>

---

### Q344. (JEE MAIN 2019 · medium)

If   $$\int {{{x + 1} \over {\sqrt {2x - 1} }}} \,dx$$ = f(x) $$\sqrt {2x - 1} $$ + C, where C is a constant of integration, then f(x) is equal to :

A. $${2 \over 3}$$ (x $$-$$ 4)
B. $${1 \over 3}$$ (x + 4)
C. $${1 \over 3}$$ (x + 1)
D. $${2 \over 3}$$ (x + 2)

**Answer:** B

<details><summary>Solution</summary>

$$\sqrt {2x - 1}  = t \Rightarrow 2x - 1 = {t^2} \Rightarrow 2dx = 2t.dt$$

$$\int {{{x + 1} \over {\sqrt {2x - 1} }}dx = \int {{{{{{t^2} + 1} \over 2} + 1} \over t}tdt = \int {{{{t^2} + 3} \over 2}dt} } } $$

$$ = {1 \over 2}\left( {{{{t^3}} \over 3} + 3t} \right) = {t \over 6}\left( {{t^2} + 9} \right) + c$$

$$ = \sqrt {2x - 1} \left( {{{2x - 1 + 9} \over 6}} \right) + c = \sqrt {2x - 1} \left( {{{x + 4} \over 3}} \right) + c$$

$$ \Rightarrow f\left( x \right) = {{x + 4} \over 3}$$

</details>

---

### Q345. (JEE MAIN 2019 · medium)

If  $$\int {{{\sqrt {1 - {x^2}} } \over {{x^4}}}} $$ dx = A(x)$${\left( {\sqrt {1 - {x^2}} } \right)^m}$$ + C, for a suitable chosen integer m and a function A(x), where C is a constant of integration, then (A(x))^{m} equals :

A. $${1 \over {27{x^6}}}$$
B. $${{ - 1} \over {27{x^9}}}$$
C. $${1 \over {9{x^4}}}$$
D. $${1 \over {3{x^3}}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\int {{{\sqrt {1 - {x^2}} } \over {{x^4}}}} $$ dx = A(x)$${\left( {\sqrt {1 - {x^2}} } \right)^m}$$ + C

$$\int {{{\left| x \right|\sqrt {{1 \over {{x^2}}} - 1} } \over {{x^4}}}} \,dx,$$

Put  $${1 \over {{x^2}}} - 1 = t \Rightarrow {{dt} \over {dx}} = {{ - 2} \over {{x^3}}}$$

**Case-I**   $$x \ge 0$$

$$ - {1 \over 2}\int {\sqrt t \,dt\, \Rightarrow {{{t^{3/2}}} \over 3}}  + C$$

$$ \Rightarrow  - {1 \over 3}{\left( {{1 \over {{x^2}}} - 1} \right)^{3/2}}$$

$$ \Rightarrow {{{{\left( {\sqrt {1 - {x^2}} } \right)}^3}} \over { - 3{x^2}}} + C$$

$$A(x) =  - {1 \over {3{x^3}}}\,\,$$  and  $$m = 3$$

$${(A(x))^m} = {\left( { - {1 \over {3{x^3}}}} \right)^3} =  - {1 \over {27{x^9}}}$$

**Case-II**  $$x \le 0$$

We get  $${{{{\left( {\sqrt {1 - {x^2}} } \right)}^3}} \over { - 3{x^3}}} + C$$

$$A(x) = {1 \over { - 3{x^3}}},\,\,\,m = 3$$

$${(A(x))^m} = {{ - 1} \over {27{x^9}}}$$

</details>

---

### Q346. (JEE MAIN 2019 · medium)

If  $$\int \, $$x^{5}.e^{$$-$$4x3} dx = $${1 \over {48}}$$e^{$$-$$4x3}  f(x) + C, where C is a constant of inegration, then f(x) is equal to -

A. $$-$$2x^{3} $$-$$ 1
B. $$-$$ 2x^{3} + 1
C. 4x^{3} + 1
D. $$-$$4x^{3} $$-$$ 1

**Answer:** D

<details><summary>Solution</summary>

$$\int {{x^5}} .{e^{ - 4{x^3}}}\,dx = {1 \over {48}}{e^{ - 4{x^3}}}f\left( x \right) + c$$

Put  $${x^3} = t$$

$$3{x^2}\,dx = dt$$

$$\int {{x^3}.{e^{ - 4{x^3}}}.\,{x^2}} dx$$

$${1 \over 3}\int {t.{e^{ - 4t}}dt} $$

$${1 \over 3}\left[ {t.{{{e^{ - 4t}}} \over { - 4}} - \int {{{{e^{ - 4t}}} \over { - 4}}dt} } \right]$$

$$ - {{{e^{ - 4t}}} \over {48}}\left[ {4t + 1} \right] + c$$

$${{ - {e^{ - 4{x^3}}}} \over {48}}\left[ {4{x^3} + 1} \right] + c$$

$$ \therefore $$  $$f(x) =  - 1 - 4{x^3}$$

</details>

---

### Q347. (JEE MAIN 2019 · hard)

Let n $$ \ge $$ 2 be a natural number and $$0 < \theta  < {\pi  \over 2}.$$ Then $$\int {{{{{\left( {{{\sin }^n}\theta  - \sin \theta } \right)}^{1/n}}\cos \theta } \over {{{\sin }^{n + 1}}\theta }}} \,d\theta $$ is equal to - (where C is a constant of integration)

A. $${n \over {{n^2} - 1}}{\left( {1 + {1 \over {{{\sin }^{n - 1}}\theta }}} \right)^{{{n + 1} \over n}}} + C$$
B. $${n \over {{n^2} - 1}}{\left( {1 - {1 \over {{{\sin }^{n + 1}}\theta }}} \right)^{{{n + 1} \over n}}} + C$$
C. $${n \over {{n^2} - 1}}{\left( {1 - {1 \over {{{\sin }^{n - 1}}\theta }}} \right)^{{{n + 1} \over n}}} + C$$
D. $${n \over {{n^2} + 1}}{\left( {1 - {1 \over {{{\sin }^{n - 1}}\theta }}} \right)^{{{n + 1} \over n}}} + C$$

**Answer:** C

<details><summary>Solution</summary>

$$\int {{{{{\left( {{{\sin }^n}\theta  - \sin \theta } \right)}^{1/n}}\cos \theta } \over {{{\sin }^{n + 1}}\theta }}} \,d\theta $$

$$ = \int {{{\sin \theta {{\left( {1 - {1 \over {{{\sin }^{n - 1}}\theta }}} \right)}^{1/n}}} \over {{{\sin }^{n + 1}}\theta }}} \,d\theta $$

Put $$1 - {1 \over {{{\sin }^{n - 1}}\theta }} = t$$

So $${{\left( {n - 1} \right)} \over {{{\sin }^n}\theta }}\cos \theta d\theta  = dt$$

Now  $${1 \over {n - 1}}\int {{{\left( t \right)}^{{1 \over n} + 1}}dt} $$

$$ = {1 \over {\left( {n - 1} \right)}}{{{{\left( t \right)}^{{1 \over n} + 1}}} \over {{1 \over n} + 1}} + C$$

$$ = {n \over {\left( {n^2 - 1} \right)}}{\left( {1 - {1 \over {{{\sin }^{n - 1}}\theta }}} \right)^{{1 \over n} + 1}} + C$$

</details>

---

### Q348. (JEE MAIN 2019 · medium)

If   $$f\left( x \right) = \int {{{5{x^8} + 7{x^6}} \over {{{\left( {{x^2} + 1 + 2{x^7}} \right)}^2}}}} \,dx,\,\left( {x \ge 0} \right),$$

$$f\left( 0 \right) = 0,$$    then the value of $$f(1)$$ is :

A. $$ - $$ $${1 \over 2}$$
B. $$ - $$ $${1 \over 4}$$
C. $${1 \over 2}$$
D. $${1 \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

$$f\left( x \right) = \int {{{5{x^8} + 7{x^6}} \over {{{\left( {{x^2} + 1 + 2{x^7}} \right)}^2}}}} \,dx$$

$$f\left( x \right) = \int {{{5{x^8} + 7{x^6}} \over {{x^{14}}{{\left( {{x^{ - 5}} + {x^{ - 7}} + 2} \right)}^2}}}} \,dx$$

$$f\left( x \right) = \int {{{5{x^{ - 6}} + 7{x^{ - 8}}} \over {{{\left( {{x^{ - 5}} + {x^{ - 7}} + 2} \right)}^2}}}} \,dx$$

Let $${x^{ - 5}} + {x^{ - 7}} + 2 = t$$

$$\left( { - 5{x^{ - 6}} - 7{x^{ - 8}}} \right)dx = dt$$

$$\left( {5{x^{ - 6}} + 7{x^{ - 8}}} \right)dx =  - dt$$

$$f(x) = \int {{{ - dt} \over {{t^2}}}}  = {1 \over t} + c$$

$$f\left( x \right) = {1 \over {{x^{ - 5}} + {x^{ - 7}} + 2}} + c$$

$$f\left( x \right) = {{{x^7}} \over {{x^2} + 1 + 2{x^7}}} + c$$

$$f\left( 0 \right) = 0$$   

$$ \therefore $$ $$c = 0$$

$$f\left( x \right) = {{{x^7}} \over {\left( {{x^2} + 1 + 2{x^7}} \right)}}$$

$$f(1) = {1 \over {1 + 1 + 2}} = {1 \over 4}$$

</details>

---

### Q349. (JEE MAIN 2019 · easy)

For x^{2} $$ \ne $$ n$$\pi $$ + 1, n $$ \in $$ N  (the set of natural numbers), the integral 

$$\int {x\sqrt {{{2\sin ({x^2} - 1) - \sin 2({x^2} - 1)} \over {2\sin ({x^2} - 1) + \sin 2({x^2} - 1)}}} dx} $$ is equal to :

(where c is a constant of integration)

A. $${\log _e}\left| {{1 \over 2}{{\sec }^2}\left( {{x^2} - 1} \right)} \right| + c$$
B. $${1 \over 2}{\log _e}\left| {\sec \left( {{x^2} - 1} \right)} \right| + c$$
C. $${1 \over 2}{\log _e}\left| {{{\sec }^2}\left( {{{{x^2} - 1} \over 2}} \right)} \right| + c$$
D. $${\log _e}\left| {\sec \left( {{{{x^2} - 1} \over 2}} \right)} \right| + c$$

**Answer:** D

<details><summary>Solution</summary>

$$\int {x\sqrt {{{2\sin \left( {{x^2} - } \right) - \sin 2\left( {{x^2} - 1} \right)} \over {2\sin \left( {{x^2} - 1} \right) + \sin 2\left( {{x^2} - 1} \right)}}} } \,\,dx$$

$$ = \int {x\sqrt {{{2\sin \left( {{x^2} - 1} \right) - 2sin\left( {{x^2} - 1} \right)\cos \left( {{x^2} - 1} \right)} \over {2\sin \left( {{x^2} - 1} \right) + 2\sin \left( {{x^2} - 1} \right)\cos \left( {{x^2} - 1} \right)}}} } \,\,dx$$

$$ = \int {x\sqrt {{{1 - \cos \left( {{x^2} - 1} \right)} \over {1 + \cos \left( {{x^2} - 1} \right)}}} } \,dx$$

$$ = \int {x\sqrt {{{2{{\sin }^2}\left( {{{{x^2} - 1} \over 2}} \right)} \over {2{{\cos }^2}\left( {{{{x^2} - 1} \over 2}} \right)}}} } \,dx$$

$$ = \int {x\tan } \left( {{{{x^2} - 1} \over 2}} \right)dx$$

put   $${{{x^2} - 1} \over 2} = t$$

$$ \Rightarrow {x^2} - 1 = 2t$$

$$ \Rightarrow 2xdx = 2dt$$

$$ \Rightarrow xdx = dt$$

$$ \therefore $$  $$\int {\tan t\,dt} $$

$$ = \ln \left| {\sec t} \right| + C$$

$$ = \ln \left| {\sec \left( {{{{x^2} - 1} \over 2}} \right)} \right| + C$$

</details>

---

### Q350. (JEE MAIN 2019 · medium)

A value of $$\alpha $$ such that

$$\int\limits_\alpha ^{\alpha  + 1} {{{dx} \over {\left( {x + \alpha } \right)\left( {x + \alpha  + 1} \right)}}}  = {\log _e}\left( {{9 \over 8}} \right)$$ is :

A. 2
B. - 2
C. $${1 \over 2}$$
D. $$-{1 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

$$I = \int\limits_\alpha ^{\alpha  + 1} {{{dx} \over {(x + \alpha )(x + \alpha  + 1)}}} $$

Let** x + $$\alpha $$ = t ** and **dx = dt**

$$I = \int\limits_{2\alpha }^{2\alpha  + 1} {{{dt} \over {t(t + 1)}}}  = \int\limits_{2\alpha }^{2\alpha  + 1} {\left( {{1 \over t} - {1 \over {t + 1}}} \right)dx} $$

$$ \Rightarrow \left( {\ln t - \ln (t + 1)} \right)|_{2\alpha }^{2\alpha  + 1} = \ln \left( {{t \over {t + 1}}} \right)|_{2\alpha }^{2\alpha  + 1}$$

$$ \Rightarrow \ln \left( {{{2\alpha  + 1} \over {2\alpha  + 2}}} \right) - \ln \left( {{{2\alpha } \over {2\alpha  + 1}}} \right)$$

$$ \Rightarrow \ln \left( {{{2\alpha  + 1} \over {2\alpha  + 2}} \times {{2\alpha  + 1} \over {2\alpha }}} \right) = \ln \left( {{9 \over 8}} \right)$$

$$ \Rightarrow {{{{\left( {2\alpha  + 1} \right)}^2}} \over {\left( {2\alpha  + 2} \right)}} = {{9\alpha } \over 4}$$

$$4(4{\alpha ^2} + 1 + 4\alpha ) = 18{\alpha ^2} + 18\alpha $$

$$ \Rightarrow 2{\alpha ^2} - 2\alpha  - 4 = 0$$

$$ \Rightarrow {\alpha ^2} + \alpha  - 2 = 0$$

$$ \Rightarrow (\alpha  + 2)(\alpha  - 1) = 0$$

$$\alpha $$ = 1 or $$\alpha $$ = -2

</details>

---

### Q351. (JEE MAIN 2019 · medium)

If $$\int\limits_0^{{\pi  \over 2}} {{{\cot x} \over {\cot x + \cos ecx}}} dx$$ = m($$\pi $$ + n), then m.n is equal to

A. - 1
B. 1
C. $$ - {1 \over 2}$$
D. $${1 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$\int\limits_0^{\pi /2} {{{\cot x} \over {\cot x + {\mathop{\rm cosec}\nolimits} \,x}}dx = } \int\limits_0^{\pi /2} {{{\cos x} \over {\cos x + 1}}dx} $$

$$ \Rightarrow \int\limits_0^{\pi /2} {{{2{{\cos }^2}{x \over 2} - 1} \over {2{{\cos }^2}{x \over 2}}}dx = } \int\limits_0^{\pi /2} {\left( {1 - {1 \over 2}{{\sec }^2}{x \over 2}} \right)dx} $$

$$ \Rightarrow \left( {x - \tan {x \over 2}} \right)_0^{\pi /2} = {\pi  \over 2} - 1 = {1 \over 2}\left( {\pi  - 2} \right)$$

mn = $${1 \over 2}x - 2 =  - 1$$

</details>

---

### Q352. (JEE MAIN 2019 · medium)

Let f : R $$ \to $$ R be a continuously differentiable function such that f(2) = 6 and f'(2) = $${1 \over {48}}$$. If $$\int\limits_6^{f\left( x \right)} {4{t^3}} dt$$ = (x - 2)g(x), then $$\mathop {\lim }\limits_{x \to 2} g\left( x \right)$$ is equal to :

A. 18
B. 36
C. 12
D. 24

**Answer:** A

<details><summary>Solution</summary>

Given $$\int\limits_6^{f(x)} {4{x^3}dx}  = g(x).(x - 2)$$

$$ \Rightarrow g(x) = $$ $${{\int\limits_0^{f\left( x \right)} {4{x^3}dx} } \over {x - 2}}$$

$$ \therefore $$ $$\mathop {\lim }\limits_{x \to 2} g(x) = $$$$\mathop {\lim }\limits_{x \to 2} {{\int\limits_0^{f\left( x \right)} {4{x^3}dx} } \over {x - 2}}$$

At x = 2 this limit is in $${0 \over 0}$$ form.

So we can use L'Hopital's rule. Use leibniz intgral rule to differentiate the integration.

$$ \Rightarrow \mathop {\lim }\limits_{x \to 2} {{4{f^3}(x).f'(x)} \over 1} = 4 \times {6^3} \times {1 \over {48}} = 18$$

</details>

---

### Q353. (JEE MAIN 2019 · medium)

The integral $$\int\limits_{\pi /6}^{\pi /3} {{{\sec }^{2/3}}} x\cos e{c^{4/3}}xdx$$ is equal to :

A. $${3^{{5 \over 3}}} - {3^{{1 \over 3}}}$$
B. $${3^{{5 \over 6}}} - {3^{{2 \over 3}}}$$
C. $${3^{{4 \over 3}}} - {3^{{1 \over 3}}}$$
D. $${3^{{7 \over 6}}} - {3^{{5 \over 6}}}$$

**Answer:** D

<details><summary>Solution</summary>

$$\int\limits_{\pi /6}^{\pi /3} {{{\sec }^{2/3}}x\,{{{\mathop{\rm cosec}\nolimits} }^{4/3}}x\,dx} $$

$$ = \int {{{{{\sec }^2}x} \over {{{\tan }^{4/3}}x}}dx} $$

Let tan x = t, sec^{2} x dx = dt

$$ = \int {{{dt} \over {{t^{4/3}}}}} $$

$$I =  - 3\left( {{t^{ - 1/3}}} \right)$$

$$ \Rightarrow \left( { - 3{{\left( {\tan x} \right)}^{{{ - 1} \over 3}}}} \right)_{\pi /6}^{\pi /3}$$

$$ \Rightarrow 3\left( {{3^{{1 \over 3}}} - {1 \over {{3^{{1 \over 6}}}}}} \right)$$
= 3^{7/6} - 3^{5/6}

</details>

---

### Q354. (JEE MAIN 2019 · medium)

The value of $$\int\limits_0^{2\pi } {\left[ {\sin 2x\left( {1 + \cos 3x} \right)} \right]} dx$$,

where [t] denotes the greatest integer function is :

A. 2$$\pi $$
B. $$\pi $$
C. -2$$\pi $$
D. -$$\pi $$

**Answer:** D

<details><summary>Solution</summary>

$$I = \int\limits_0^{2\pi } {\left[ {\sin 2x(1 + \cos 3x)} \right]} dx$$ .... (i)

$$ \therefore\int\limits_0^a {f(x)}  = \int\limits_0^a {f(a - x)} dx$$

$$ \because I = \int\limits_0^{2\pi } {\left[ { - \sin 2x(1 + \cos 3x)} \right]} dx$$

By (i) + (ii)

$$ \Rightarrow 2I = \int\limits_0^{2\pi } {( - 1)dx} $$

$$ \Rightarrow 2I =  - (x)_0^{2\pi }$$

$$ \Rightarrow $$ I = –$$\pi $$

</details>

---

### Q355. (JEE MAIN 2019 · medium)

$$\mathop {\lim }\limits_{n \to \infty } \left( {{{{{(n + 1)}^{1/3}}} \over {{n^{4/3}}}} + {{{{(n + 2)}^{1/3}}} \over {{n^{4/3}}}} + ....... + {{{{(2n)}^{1/3}}} \over {{n^{4/3}}}}} \right)$$

is equal to :

A. $${4 \over 3}{\left( 2 \right)^{3/4}}$$
B. $${3 \over 4}{\left( 2 \right)^{4/3}} - {3 \over 4}$$
C. $${4 \over 3}{\left( 2 \right)^{4/3}}$$
D. $${3 \over 4}{\left( 2 \right)^{4/3}} - {4 \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } {{{{(n + 1)}^{{1 \over 3}}} + {{(n + 2)}^{{1 \over 3}}} + ..... + {{\left( {n + n} \right)}^{{1 \over 3}}}} \over {n{{(n)}^{{1 \over 3}}}}}$$

$$ \Rightarrow \mathop {\lim }\limits_{n \to \infty } \sum\limits_{r = 1}^n {{{{{(n + r)}^{{1 \over 3}}}} \over {n.{n^{{1 \over 3}}}}}\,\,\,{r \over n} \to x\,and\,{1 \over n} \to dx\,} $$

$$ \Rightarrow \int\limits_0^1 {{{(1 + x)}^{{1 \over 3}}}dx} $$

$$ \Rightarrow \left[ {{3 \over 4}{{(1 + x)}^{{4 \over 3}}}} \right]_0^1 = {3 \over 4}{(2)^{{4 \over 3}}} - {3 \over 4}$$

</details>

---

### Q356. (JEE MAIN 2019 · medium)

The value of the integral $$\int\limits_0^1 {x{{\cot }^{ - 1}}(1 - {x^2} + {x^4})dx} $$ is :-

A. $${\pi  \over 2} - {1 \over 2}{\log _e}2$$
B. $${\pi  \over 4} - {\log _e}2$$
C. $${\pi  \over 4} - {1 \over 2}{\log _e}2$$
D. $${\pi  \over 2} - {\log _e}2$$

**Answer:** C

<details><summary>Solution</summary>

I = $$\int\limits_0^1 {x{{\cot }^{ - 1}}(1 - {x^2} + {x^4})dx} $$

Let x^{2} = t

$$ \Rightarrow $$ 2xdx = dt

At x = 0, t = 0

At x = 1, t = 1

I = $${1 \over 2}\int\limits_0^1 {{{\cot }^{ - 1}}\left( {1 - t + {t^2}} \right)dt} $$

= $${1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left( {{1 \over {1 - t + {t^2}}}} \right)dt} $$

= $${1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left( {{{t + \left( {1 - t} \right)} \over {1 - t + {t^2}}}} \right)dt} $$

= $${1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left( {{{t + \left( {1 - t} \right)} \over {1 - t\left( {1 - t} \right)}}} \right)dt} $$

= $${1 \over 2}\int\limits_0^1 {\left[ {{{\tan }^{ - 1}}\left( {1 - t} \right) + {{\tan }^{ - 1}}\left( t \right)} \right]dt} $$

= $${1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left( t \right)dt}  + {1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left( {1 - t} \right)dt} $$

= $${1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left( t \right)dt}  + {1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left( t \right)dt} $$

[ As $${1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left( {1 - t} \right)dt} $$

= $${1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left[ {0 + 1 - \left( {1 - t} \right)} \right]dt} $$

= $${1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left( t \right)dt} $$ ]

= $$2 \times {1 \over 2}\int\limits_0^1 {{{\tan }^{ - 1}}\left( t \right)dt} $$

= $$\int\limits_0^1 {{{\tan }^{ - 1}}\left( t \right)dt} $$

Using integration by parts rule

= $$\left[ {t.{{\tan }^{ - 1}}\left( t \right)} \right]_0^1$$$$ - \int\limits_0^1 {t.{1 \over {1 + {t^2}}}} dt$$

= $${\pi  \over 4} - {1 \over 2}\left[ {\log \left( {1 + {t^2}} \right)} \right]_0^1$$

= $${\pi  \over 4} - {1 \over 2}{\log _e}2$$

</details>

---

### Q357. (JEE MAIN 2019 · medium)

If f : R $$ \to $$ R is a differentiable function and
f(2) = 6,
 then $$\mathop {\lim }\limits_{x \to 2} {{\int\limits_6^{f\left( x \right)} {2tdt} } \over {\left( {x - 2} \right)}}$$ is :-

A. 2f'(2)
B. 24f'(2)
C. 0
D. 12f'(2)

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 2} {{\int\limits_6^{f\left( x \right)} {2tdt} } \over {\left( {x - 2} \right)}}$$

This is $${0 \over 0}$$ form  so we use L – Hospital Rule.

= $$\mathop {\lim }\limits_{x \to 2} {{2f\left( x \right).f'\left( x \right) - 0} \over 1}$$

= $${2f\left( 2 \right).f'\left( 2 \right)}$$

= 12f'(2)

**Note :**  Newton - Leibnitz rule of differentiation under integration

$${d \over {dx}}\int\limits_{\alpha \left( x \right)}^{\beta \left( x \right)} {f\left( u \right)} du$$

= $$f\left( {\beta \left( x \right)} \right)\beta '\left( x \right) - f\left( {\alpha \left( x \right)} \right)\alpha '\left( x \right)$$

</details>

---

### Q358. (JEE MAIN 2019 · medium)

The value of $$\int\limits_0^{\pi /2} {{{{{\sin }^3}x} \over {\sin x + \cos x}}dx} $$ is

A. $${{\pi  - 2} \over 8}$$
B. $${{\pi  - 2} \over 4}$$
C. $${{\pi  - 1} \over 2}$$
D. $${{\pi  - 1} \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

I = $$\int\limits_0^{\pi /2} {{{{{\sin }^3}x} \over {\sin x + \cos x}}dx} $$ .....(1)

$$ \Rightarrow $$ I = $$\int\limits_0^{{\pi  \over 2}} {{{{{\cos }^3}x} \over {\sin x + \cos x}}} dx$$ ......(2)

Adding those two

2I = $$\int\limits_0^{{\pi  \over 2}} {{{si{n^3}x + {{\cos }^3}x} \over {\sin x + \cos x}}} dx$$

= $$\int\limits_0^{{\pi  \over 2}} {{{\left( {\sin x + \cos x} \right)\left( {si{n^2}x + {{\cos }^2}x - \sin x\cos x} \right)} \over {\sin x + \cos x}}} dx$$

= $$\int\limits_0^{{\pi  \over 2}} {\left( {si{n^2}x + {{\cos }^2}x - \sin x\cos x} \right)} dx$$

= $$\int\limits_0^{{\pi  \over 2}} {\left( {1 - {{\sin 2x} \over 2}} \right)} dx$$

= $$\left[ {x + {{\cos 2x} \over 4}} \right]_0^{{\pi  \over 2}}$$

= $$\left( {{\pi  \over 2} - {1 \over 4}} \right) - \left( {{1 \over 4}} \right)$$

$$ \therefore $$ 2I = $$\left( {{\pi  \over 2} - {1 \over 2}} \right)$$

$$ \therefore $$ I = $${{\pi  - 1} \over 4}$$

</details>

---

### Q359. (JEE MAIN 2019 · medium)

Let $$f(x) = \int\limits_0^x {g(t)dt} $$  where g is a non-zero even
function. If ƒ(x + 5) = g(x), then $$ \int\limits_0^x {f(t)dt} $$ equals-

A. 5$$\int\limits_{x + 5}^5 {g(t)dt} $$
B. $$\int\limits_{x + 5}^5 {g(t)dt} $$
C. $$\int\limits_{5}^{x+5} {g(t)dt} $$
D. 2$$\int\limits_{5}^{x+5} {g(t)dt} $$

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = \int\limits_0^x {g(t)dt} $$

$$f\left( { - x} \right) = \int\limits_0^{ - x} {g\left( t \right)} dt$$

Put t = -v

= $$ - \int\limits_0^x {g\left( { - v} \right)} dv$$ 

= $$ - \int\limits_0^x {g\left( v \right)} d(v)$$ [ as g(v) is an even function.]

= - f(x)

$$ \Rightarrow $$ f(-x) = -f(x)

$$ \therefore $$  f(x) is an odd function.

Given ƒ(x + 5) = g(x)

$$ \therefore $$ g(- x) = ƒ(- x + 5) 

$$ \Rightarrow $$ g(x) = - f(x - 5) [as g(x) is even and f(x) is an odd function]

Replacing x by x + 5, we get

f(x) = - g(x + 5) ......(1)

Now

$$ \int\limits_0^x {f(t)dt} $$

= $$ - \int\limits_0^x {g\left( {t + 5} \right)} dt$$

= $$ - \int\limits_5^{x + 5} {g\left( t \right)} dt$$

= $$\int\limits_{x + 5}^5 {g(t)dt} $$

</details>

---

### Q360. (JEE MAIN 2019 · medium)

If $$f(x) = {{2 - x\cos x} \over {2 + x\cos x}}$$ and g(x) = log_{e}x, (x > 0) then
the value of integral

 $$\int\limits_{ - {\pi  \over 4}}^{{\pi  \over 4}} {g\left( {f\left( x \right)} \right)dx{\rm{ }}} $$ is

A. log_{e}3
B. log_{e}2
C. log_{e}1
D. log_{e}e

**Answer:** C

<details><summary>Solution</summary>

$$g\left( {f\left( x \right)} \right)$$ = $$\ln \left( {f\left( x \right)} \right)$$ = $$\ln \left( {{{2 - x\cos x} \over {2 + x\cos x}}} \right)$$

$$ \therefore $$ I = $$\int\limits_{ - {\pi  \over 4}}^{{\pi  \over 4}} {\ln \left( {{{2 - x\cos x} \over {2 + x\cos x}}} \right)dx} $$

( Using property $$\int\limits_{ - a}^a {f\left( x \right)} dx = \int\limits_0^a {\left( {f\left( x \right) + f\left( { - x} \right)} \right)} dx$$ )

 I = $$\int\limits_0^{{\pi  \over 4}} {\left( {\ln \left( {{{2 - x\cos x} \over {2 + x\cos x}}} \right) + \ln \left( {{{2 + x\cos x} \over {2 - x\cos x}}} \right)} \right)dx} $$

= $$\int\limits_0^{{\pi  \over 4}} {\left( {\ln \left( 1 \right)} \right)dx} $$

= 0 = log_{e}1

</details>

---

### Q361. (JEE MAIN 2019 · hard)

The integral $$\int\limits_1^e {\left\{ {{{\left( {{x \over e}} \right)}^{2x}} - {{\left( {{e \over x}} \right)}^x}} \right\}} \,$$ log_{e} x dx is equal to :

A. $$ - {1 \over 2} + {1 \over e} - {1 \over {2{e^2}}}$$
B. $${3 \over 2} - e - {1 \over {2{e^2}}}$$
C. $${1 \over 2} - e - {1 \over {{e^2}}}$$
D. $${3 \over 2} - {1 \over e} - {1 \over {2{x^2}}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\int\limits_1^e {\left\{ {{{\left( {{x \over e}} \right)}^{2x}} - {{\left( {{e \over x}} \right)}^x}} \right\}} \,$$

Let  $${\left( {{x \over e}} \right)^{2x}} = t,{\left( {{e \over x}} \right)^x} = v$$

$$ = {1 \over 2}\int\limits_{{{\left( {{1 \over e}} \right)}^2}}^1 {dt + \int\limits_e^1 {dv} } $$

$$ = {1 \over 2}\left( {1 - {1 \over {{e^2}}}} \right) + \left( {1 - e} \right) = {3 \over 2} - {1 \over {2{e^2}}} - e$$

</details>

---

### Q362. (JEE MAIN 2019 · medium)

$$\mathop {\lim }\limits_{x \to \infty } \left( {{n \over {{n^2} + {1^2}}} + {n \over {{n^2} + {2^2}}} + {n \over {{n^2} + {3^2}}} + ..... + {1 \over {5n}}} \right)$$ is equal to :

A. tan^{–1 }(2)
B. tan^{–1 }(3)
C. $${\pi  \over 4}$$
D. $${\pi  \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to \infty } \sum\limits_{r = 1}^{2n} {{n \over {{n^2} + {r^2}}}} $$

$$\mathop {\lim }\limits_{x \to \infty } \sum\limits_{r = 1}^{2n} {{1 \over {n\left( {1 + {{{r^2}} \over {{n^2}}}} \right)}} = \int\limits_0^2 {{{dx} \over {1 + {x^2}}}} }  = {\tan ^{ - 1}}2$$

</details>

---

### Q363. (JEE MAIN 2019 · medium)

Let f and g be continuous functions on [0, a] such that f(x) = f(a – x) and g(x) + g(a – x) = 4, then $$\int\limits_0^a \, $$f(x) g(x) dx is equal to :

A. 4$$\int\limits_0^a \, $$f(x)dx
B. $$-$$ 3$$\int\limits_0^a \, $$f(x)dx
C. $$\int\limits_0^a \, $$f(x)dx
D. 2$$\int\limits_0^a \, $$f(x)dx

**Answer:** D

<details><summary>Solution</summary>

$${\rm I} = \int_0^a {f\left( x \right)g\left( x \right)dx} $$

$${\rm I} = \int_0^a {f\left( {a - x} \right)g\left( {a - x} \right)dx} $$

$${\rm I} = \int_0^a {f\left( x \right)\left( {4 - g\left( x \right.} \right)dx} $$

$${\rm I} = 4\int_0^a {f\left( x \right)dx - {\rm I}} $$

$$ \Rightarrow {\rm I} = 2\int_0^a {f\left( x \right)dx} $$

</details>

---

### Q364. (JEE MAIN 2019 · medium)

The integral  $$\int\limits_{\pi /6}^{\pi /4} {{{dx} \over {\sin 2x\left( {{{\tan }^5}x + {{\cot }^5}x} \right)}}} $$  equals :

A. $${\pi  \over {40}}$$
B. $${1 \over {20}}{\tan ^{ - 1}}\left( {{1 \over {9\sqrt 3 }}} \right)$$
C. $${1 \over {10}}\left( {{\pi  \over 4} - {{\tan }^{ - 1}}\left( {{1 \over {9\sqrt 3 }}} \right)} \right)$$
D. $${1 \over 5}\left( {{\pi  \over 4}{{-\tan }^{ - 1}}\left( {{1 \over {3\sqrt 3 }}} \right)} \right)$$

**Answer:** C

<details><summary>Solution</summary>

I $$=$$ $$\int\limits_{\pi /6}^{\pi /4} {{{dx} \over {\sin 2x\left( {{{\tan }^5}x + {{\cot }^5}x} \right)}}} $$

$${\rm I} = {1 \over 2}\int\limits_{\pi /6}^{\pi /4} {{{{{\tan }^4}x{{\sec }^2}xdx} \over {\left( {1 + {{\tan }^{10}}x} \right)}}} $$   Put tan^{5}x $$=$$ t

$${\rm I} = {1 \over {10}}\int\limits_{{{\left( {{1 \over {\sqrt 3 }}} \right)}^5}}^1 {{{dt} \over {1 + {t^2}}}}  = {1 \over {10}}\left( {{\pi  \over 4} - {{\tan }^{ - 1}}{1 \over {9\sqrt 3 }}} \right)$$

</details>

---

### Q365. (JEE MAIN 2019 · hard)

The value of the integral $$\int\limits_{ - 2}^2 {{{{{\sin }^2}x} \over { \left[ {{x \over \pi }} \right] + {1 \over 2}}}} \,dx$$ (where  [x] denotes the greatest integer less than or equal to x) is

A. 0
B. 4
C. 4$$-$$ sin 4
D. sin 4

**Answer:** A

<details><summary>Solution</summary>

I $$=$$ $$\int\limits_{ - 2}^2 {{{{{\sin }^2}x} \over { \left[ {{x \over \pi }} \right] + {1 \over 2}}}} \,dx$$

$${\rm I} = \int\limits_0^2 {\left( {{{{{\sin }^2}x} \over {\left[ {{x \over \pi }} \right] + {1 \over 2}}} + {{{{\sin }^2}\left( { - x} \right)} \over {\left[ { - {x \over \pi }} \right] + {1 \over 2}}}} \right)dx} $$

$$\left( {\left[ {{x \over \pi }} \right] + \left[ { - {x \over \pi }} \right] =  - 1\,\,} \right.$$   as   $$\left. {\matrix{
   \,  \cr 
   \,  \cr 

 } x \ne n\pi } \right)$$

$${\rm I} = \int\limits_0^2 {\left( {{{{{\sin }^2}x} \over {\left[ {{x \over \pi }} \right] + {1 \over 2}}} + {{{{\sin }^2}x} \over { - 1 - \left[ {{x \over \pi }} \right] + {1 \over 2}}}} \right)dx = 0} $$

</details>

---

### Q366. (JEE MAIN 2019 · hard)

The value of   $$\int\limits_{ - \pi /2}^{\pi /2} {{{dx} \over {\left[ x \right] + \left[ {\sin x} \right] + 4}}} ,$$  where [t] denotes the greatest integer less than or equal to t, is

A. $${1 \over {12}}\left( {7\pi  - 5} \right)$$
B. $${1 \over {12}}\left( {7\pi  + 5} \right)$$
C. $${3 \over {10}}\left( {4\pi  - 3} \right)$$
D. $${3 \over {20}}\left( {4\pi  - 3} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$${\rm I} = \int\limits_{{{ - \pi } \over 2}}^{{\pi  \over 2}} {{{dx} \over {\left[ x \right] + \left[ {\sin x} \right] + 4}}} $$

$$ = \int\limits_{{{ - \pi } \over 2}}^{ - 1} {{{dx} \over { - 2 - 1 + 4}}}  + \int\limits_{ - 1}^0 {{{dx} \over { - 1 - 1 + 4}}} $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, + \int\limits_0^1 {{{dx} \over {0 + 0 + 4}} + \int\limits_1^{{\pi  \over 2}} {{{dx} \over {1 + 0 + 4}}} } $$

$$\int\limits_{{{ - \pi } \over 2}}^{ - 1} {{{dx} \over 1} + \int\limits_{ - 1}^0 {{{dx} \over 2}} }  + \int\limits_0^1 {{{dx} \over 4}}  + \int\limits_1^{{\pi  \over 2}} {{{dx} \over 5}} $$

$$\left( { - 1 + {\pi  \over 2}} \right) + {1 \over 2}\left( {0 + 1} \right) + {1 \over 4} + {1 \over 5}\left( {{\pi  \over 2} - 1} \right)$$

$$ - 1 + {1 \over 2} + {1 \over 4} - {1 \over 5} + {\pi  \over 2} + {\pi  \over {10}}$$

$${{ - 20 + 10 + 5 - 4} \over {20}} + {{6\pi } \over {10}}$$

$${{ - 9} \over {20}} + {{3\pi } \over 5}$$

</details>

---

### Q367. (JEE MAIN 2019 · medium)

If  $$\int\limits_0^x \, $$f(t) dt = x^{2} + $$\int\limits_x^1 \, $$ t^{2}f(t)  dt  then f '$$\left( {{1 \over 2}} \right)$$ is -

A. $${{18} \over {25}}$$
B. $${{6} \over {25}}$$
C. $${{24} \over {25}}$$
D. $${{4} \over {5}}$$

**Answer:** C

<details><summary>Solution</summary>

$$\int\limits_0^x \, $$f(t) dt = x^{2} + $$\int\limits_x^1 \, $$ t^{2}f(t)  dt           f '$$\left( {{1 \over 2}} \right)$$ = ?

Differentiate w.r.t. 'x'

f(x) = 2x + 0 $$-$$ x^{2} f(x)

f(x) = $${{2x} \over {1 + {x^2}}}$$ $$ \Rightarrow $$  f '(x) = $${{\left( {1 + {x^2}} \right)2 - 2x\left( {2x} \right)} \over {{{\left( {1 + {x^2}} \right)}^2}}}$$

f '(x) = $${{2{x^2} - 4{x^2} + 2} \over {{{\left( {1 + {x^2}} \right)}^2}}}$$

f '$$\left( {{1 \over 2}} \right) = {{2 - 2\left( {{1 \over 4}} \right)} \over {{{\left( {1 + {1 \over 4}} \right)}^2}}} = {{\left( {{3 \over 2}} \right)} \over {{{25} \over {16}}}} = {{48} \over {50}} = {{24} \over {25}}$$

</details>

---

### Q368. (JEE MAIN 2019 · medium)

Let  $${\rm I} = \int\limits_a^b {\left( {{x^4} - 2{x^2}} \right)} dx.$$  If I is minimum then the ordered pair (a, b) is -

A. $$\left( {\sqrt 2 , - \sqrt 2 } \right)$$
B. $$\left( {0,\sqrt 2 } \right)$$
C. $$\left( { - \sqrt 2 ,\sqrt 2 } \right)$$
D. $$\left( { - \sqrt 2 ,0} \right)$$

**Answer:** C

<details><summary>Solution</summary>

Let f(x) = x^{2}^{}(x^{2}^{} $$-$$ 2)

![](https://imagex.cdn.examgoal.net/6326f7CfCYNQ8AJ6w/7kpxXfTX4mcsPiJ2NbdV6nGG3P9Zb/QHPEXFZOIsdKT4ZvbYHIP7/image.png)

As long as f(x) lie below the x-axis, define integral will remain negative,

so correct value of (a, b) is ($$-$$ $$\sqrt 2 $$, $$\sqrt 2 $$) for minimum of I

</details>

---

### Q369. (JEE MAIN 2019 · medium)

If   $$\int\limits_0^{{\pi  \over 3}} {{{\tan \theta } \over {\sqrt {2k\,\sec \theta } }}} \,d\theta  = 1 - {1 \over {\sqrt 2 }},\left( {k > 0} \right),$$ then value of k is :

A. 4
B. $${1 \over 2}$$
C. 1
D. 2

**Answer:** D

<details><summary>Solution</summary>

$$\int\limits_0^{{\pi  \over 3}} {{{\tan \theta } \over {\sqrt {2k\,\sec \theta } }}} \,d\theta  = 1 - {1 \over {\sqrt 2 }},\left( {k > 0} \right),$$ 

$$ \Rightarrow \,\,\int\limits_0^{\pi /3} {{{\tan \theta } \over {\sqrt {2k\sec \theta } }}} \,d\theta  = 1 - {1 \over {\sqrt 2 }}\left( {k > 0} \right)$$

$$ \Rightarrow \,\,{1 \over {\sqrt {2k} }}\left( { - 2\sqrt {\cos \theta } } \right)_0^{\pi /3} = 1 - {1 \over {\sqrt 2 }}$$

$$ \Rightarrow \,\,{1 \over {\sqrt {2k} }}\left( { - \sqrt 2  + 2} \right) = 1 - {1 \over {\sqrt 2 }}$$

$$ \Rightarrow \,\,{{\sqrt 2 \left( {\sqrt 2  - 1} \right)} \over {\sqrt {2k} }} = {{\sqrt 2  - 1} \over {\sqrt 2 }}$$

$$ \Rightarrow \,\,k = 2$$

</details>

---

### Q370. (JEE MAIN 2019 · easy)

Let f be a differentiable function from 

**R** to **R** such that $$\left| {f\left( x \right) - f\left( y \right)} \right| \le 2{\left| {x - y} \right|^{{3 \over 2}}},$$    

for all  $$x,y \in $$ **R**. 

If   $$f\left( 0 \right) = 1$$   

then    $$\int\limits_0^1 {{f^2}} \left( x \right)dx$$  is equal to :

A. 1
B. 2
C. $${1 \over 2}$$
D. 0

**Answer:** A

<details><summary>Solution</summary>

$$\left| {f(x) - f(y)} \right| \le 2{\left[ {x - y} \right]^{3/2}}$$

$$\left| {{{f(x) - f(y)} \over {x - y}}} \right| \le 2{\left| {x - y} \right|^{1/2}}$$

$$\mathop {\lim }\limits_{y \to x} \left| {{{f(x) - f(y)} \over {x - y}}} \right| \le \mathop {\lim }\limits_{y \to x} 2{\left| {x - y} \right|^{1/2}}$$

$$ \Rightarrow \left| {f'\left( x \right)} \right| \le 0$$  $$ \Rightarrow f'\left( x \right) = 0$$

$$ \Rightarrow f\left( x \right) = $$ constant

as  $$f\left( 0 \right) = 1 \Rightarrow f\left( x \right) = 1$$

$$\int\limits_0^1 {{f^2}} \left( x \right)dx = 1$$

</details>

---

### Q371. (JEE MAIN 2019 · medium)

The value of $$\int\limits_0^\pi  {{{\left| {\cos x} \right|}^3}} \,dx$$ is :

A. $$4 \over 3$$
B. $$-$$ $$4 \over 3$$
C. 0
D. $$2 \over 3$$

**Answer:** A

<details><summary>Solution</summary>

$$\int\limits_0^\pi  {{{\left| {\cos x} \right|}^3}} \,dx$$

The period of $$\left| {\cos x} \right|$$ = $${\pi  \over 2}$$

$$ \therefore $$  I = 2 $$\int\limits_0^{{\pi  \over 2}} {{{\left| {\cos x} \right|}^3}} \,dx$$

as in the range 0 to $${\pi  \over 2}$$   $$\left| {\cos x} \right|$$ is  positive. 

So,     $$\left| {\cos x} \right|$$ = $$cosx$$

$$ \therefore $$  I = 2 $$\int\limits_0^{{\pi  \over 2}} {{{\cos }^3}x\,dx} $$

= 2$$\int\limits_0^{{\pi  \over 2}} {\left( {{{\cos 3x + 3\cos x} \over 4}} \right)} dx$$

I = $${1 \over 2}\left[ {{{\sin 3x} \over 3} + 3\sin x} \right]_0^{{\pi  \over 2}}$$

I = $${1 \over 2}\left[ {{1 \over 3}\left( {{{3\pi } \over 2}} \right) + 3.\sin {\pi  \over 2}} \right]$$

I = $${1 \over 2}\left[ { - {1 \over 3} + 3} \right]$$

= $${1 \over 2}\left( {{8 \over 3}} \right)$$

= $${4 \over 3}$$

</details>

---

### Q372. (JEE ADVANCED 2019 · medium)

The value of the integral $$ \int\limits_0^{\pi /2} {{{3\sqrt {\cos \theta } } \over {{{(\sqrt {\cos \theta }  + \sqrt {\sin \theta } )}^5}}}} d\theta $$ equals ..............


**Answer:** 0.5

<details><summary>Solution</summary>

The given integral

$$I = \int\limits_0^{\pi /2} {{{3\sqrt {\cos \theta } } \over {{{(\sqrt {\cos \theta }  + \sqrt {\sin \theta } )}^5}}}} d\theta $$ ....(i)

$$ \Rightarrow I = \int\limits_0^{\pi /2} {{{3\sqrt {\sin \theta } } \over {{{(\sqrt {\sin \theta }  + \sqrt {\cos \theta } )}^5}}}} d\theta $$ ....(ii)

[Using the property $$\int\limits_0^a {f(x)dx = \int\limits_0^a {f(a - x)dx} } $$]

Now, on adding integrals (i) and (ii), we get

$$2I = \int\limits_0^{\pi /2} {{3 \over {{{(\sqrt {\sin \theta }  + \sqrt {\cos \theta } )}^4}}}} d\theta $$

$$ = \int\limits_0^{\pi /2} {{{3{{\sec }^2}\theta } \over {{{(1 + \sqrt {\tan \theta } )}^4}}}} d\theta $$

Now, let $$\tan \theta  = {t^2} \Rightarrow {\sec ^2}\theta \,d\theta  = 2t\,dt$$

and at $$\theta  = {\pi  \over 2}$$, t $$ \to $$ $$\infty $$

and at $$\theta  = 0$$, t $$ \to $$ 0

So, $$2I = \int_0^\infty  {{{6\,t\,dt} \over {{{(1 + t)}^4}}} = 6} \int_0^\infty  {{{t + 1 - 1} \over {{{(t + 1)}^4}}}} dt$$

$$ \Rightarrow I = 3\left[ {\int_0^\infty  {{{dt} \over {{{(t + 1)}^3}}} - } \int_0^\infty  {{{dt} \over {{{(t + 1)}^4}}}} } \right]$$

$$ = 3\left[ { - {1 \over {2{{(t + 1)}^2}}} + {1 \over {3{{(t + 1)}^3}}}} \right]_0^\infty $$

$$ \Rightarrow I = 3\left[ {{1 \over 2} - {1 \over 3}} \right] = 3\left( {{1 \over 6}} \right) = {1 \over 2} \Rightarrow I = 0.5$$

</details>

---

### Q373. (JEE ADVANCED 2019 · medium)

If $$I = {2 \over \pi }\int\limits_{ - \pi /4}^{\pi /4} {{{dx} \over {(1 + {e^{\sin x}})(2 - \cos 2x)}}} $$, then 27I^{2} equals .................


**Answer:** 4

<details><summary>Solution</summary>

Given, 

$$I = {2 \over \pi }\int_{ - \pi /4}^{\pi /4} {{{dx} \over {(1 + {e^{\sin x}})(2 - \cos 2x)}}} $$ .... (i)

On applying property

$$\int_a^b {f(x)dx}  = \int_a^b {f(a + b - x)dx} $$, we get

$$I = {2 \over \pi }\int_{ - \pi /4}^{\pi /4} {{{{e^{\sin x}}dx} \over {(1 + {e^{\sin x}})(2 - \cos 2x)}}} $$ ..... (ii)

On adding integrals (i) and (ii), we get

$$2I = {2 \over \pi }\int_{ - \pi /4}^{\pi /4} {{{dx} \over {2 - \cos 2x}}} $$

$$ \Rightarrow $$ $$I = {1 \over \pi }\int_{ - \pi /4}^{\pi /4} {{{dx} \over {2 - {{1 - {{\tan }^2}x} \over {1 + {{\tan }^2}x}}}}} $$

$$\left[ {as\,\cos \,2x = {{1 - {{\tan }^2}x} \over {1 + {{\tan }^2}x}}} \right]$$

= $${2 \over \pi }\int_0^{\pi /4} {{{{{\sec }^2}x} \over {1 + 3{{\tan }^2}x}}dx} $$

[$$ \because $$ $${{{{{\sec }^2}x} \over {1 + 3{{\tan }^2}x}}}$$ is even function]

Put $$\sqrt 3 \tan \,x = t \Rightarrow \sqrt 3 {\sec ^2}dx = dt$$, and at x = 0, t = 0 and at x = $$\sqrt 3 $$, t = $$\sqrt 3 $$

So, $$I = {2 \over \pi }\int_0^{\sqrt 3 } {{1 \over {\sqrt 3 }}{{dt} \over {1 + {t^2}}}}  = {2 \over {\sqrt 3 \pi }}[{\tan ^{ - 1}}t]_0^{\sqrt 3 }$$

$$ = {2 \over {\sqrt 3 \pi }}\left( {{\pi  \over 3}} \right) = {2 \over {3\sqrt 3 }} \Rightarrow 27{I^2} = 4.00$$

</details>

---

### Q374. (JEE MAIN 2018 · medium)

If $$\int {{{\tan x} \over {1 + \tan x + {{\tan }^2}x}}dx = x - {K \over {\sqrt A }}{{\tan }^{ - 1}}} $$ $$\left( {{{K\,\tan x + 1} \over {\sqrt A }}} \right) + C,(C\,\,$$ is a constant of integration) then the ordered pair (K, A) is equal to :

A. (2, 1)
B. ($$-$$2, 3)
C. (2, 3)
D. ($$-$$2, 1)

**Answer:** C

<details><summary>Solution</summary>

Given, 

$$\int {{{\tan x} \over {1 + \tan x + {{\tan }^2}x}}} \,\,dx$$

Let tanx = t

$$ \Rightarrow $$$$\,\,\,$$ sec^{2}x dx = dt

$$ \Rightarrow $$$$\,\,\,$$ dx = $${{dt} \over {{{\sec }^2}x}}$$

$$ \Rightarrow $$$$\,\,\,$$ $$dx = {{dt} \over {1 + {{\tan }^2}x}}$$

$$ \Rightarrow $$$$\,\,\,$$ dx = $${{dt} \over {1 + {t^2}}}$$

$$\therefore\,\,\,$$ $$\int {{{\tan x} \over {1 + \tan x + {{\tan }^2}x}}} \,\,dx$$

=   $$\int {{t \over {1 + t + {t^2}}}}  \times {{dt} \over {1 + {t^2}}}$$

=   $$\int {{t \over {\left( {1 + t + {t^2}} \right)\left( {1 + {t^2}} \right)}}} \,\,dt$$

=    $$\int {\left( {{1 \over {1 + {t^2}}} - {1 \over {1 + t + {t^2}}}} \right)} \,\,dt$$

=   $${\tan ^{ - 1}}\left( t \right) - \int {{1 \over {1 + t + {t^2} + {1 \over 4} - {1 \over 4}}}} \,\,dt$$

=    $$x - \int {{1 \over {{t^2} + t + {1 \over 4} + 1 - {1 \over 4}}}} \,\,dt$$

=   $$x - \int {{1 \over {{{\left( {t + {1 \over 2}} \right)}^2} + {{\left( {{{\sqrt 3 } \over 2}} \right)}^2}}}} $$

=   $$x - {1 \over {{{\sqrt 3 } \over 2}}} + {\tan ^{ - 1}}\left( {{{2t + 1} \over {\sqrt 3 }}} \right) + c$$

=   $$x - {2 \over {\sqrt 3 }}\,\,{\tan ^{ - 1}}\left( {{{2\tan x + 1} \over {\sqrt 3 }}} \right) + c$$

$$\therefore\,\,\,$$ By comparing

A = 3 and K = 2

</details>

---

### Q375. (JEE MAIN 2018 · medium)

The integral

$$\int {{{{{\sin }^2}x{{\cos }^2}x} \over {{{\left( {{{\sin }^5}x + {{\cos }^3}x{{\sin }^2}x + {{\sin }^3}x{{\cos }^2}x + {{\cos }^5}x} \right)}^2}}}} dx$$

is equal to

A. $${{ - 1} \over {1 + {{\cot }^3}x}} + C$$
B. $${1 \over {3\left( {1 + {{\tan }^3}x} \right)}} + C$$
C. $${{ - 1} \over {3\left( {1 + {{\tan }^3}x} \right)}} + C$$
D. $${1 \over {1 + {{\cot }^3}x}} + C$$

**Answer:** C

<details><summary>Solution</summary>

Given, 

$$\int {{{{{\sin }^2}x{{\cos }^2}x} \over {{{\left( {{{\sin }^5}x + {{\cos }^3}x{{\sin }^2}x + {{\sin }^3}x{{\cos }^2}x + {{\cos }^5}x} \right)}^2}}}}\,dx $$ 

$$ = \int {{{{{\sin }^2}x\,{{\cos }^2}x} \over {{{\left[ {{{\sin }^3}x\left( {{{\sin }^2}x + {{\cos }^2}x} \right) + {{\cos }^3}x\left( {{{\sin }^2}x + {{\cos }^2}x} \right)} \right]}^2}}}} \,dx$$

$$ = \int {{{{{\sin }^2}x\,{{\cos }^2}x} \over {{{\left( {{{\sin }^3}x + {{\cos }^3}x} \right)}^2}}}} dx$$

$$ = \int {{{{{\sin }^2}x\,\,{{\cos }^2}x} \over {{{\cos }^6}x{{\left( {1 + {{\tan }^3}x} \right)}^2}}}} \,\,dx$$

$$ = \int {{{{{\sin }^2}x} \over {{{\cos }^4}x{{\left( {1 + {{\tan }^3}} \right)}^2}}}} \,\,dx$$

$$ = \int {{{{{\tan }^2}x.{{\sec }^2}x} \over {{{\left( {1 + {{\tan }^3}x} \right)}^2}}}} \,dx$$

[ Let $$\,\,\,\,\,\,{\tan ^3}x = t$$ 

$$\,\,\,\,\,\,$$ $$ \Rightarrow 3{\tan ^2}x\,{\sec ^2}x\,\,dx = dt$$ ]

$$ = {1 \over 3}\int {{{3{{\tan }^2}x\,\,{{\sec }^2}x\,\,dx} \over {{{\left( {1 + {{\tan }^3}x} \right)}^2}}}} $$

$$ = {1 \over 3}\int {{{dt} \over {{{\left( {1 + t} \right)}^2}}}} $$

$$ = {1 \over 3} \times {{{{\left( {1 + t} \right)}^{ - 2 + 1}}} \over { - 2 + 1}} + c$$

$$ = {1 \over 3} \times {{ - 1} \over {\left( {1 + t} \right)}} + c$$

$$ = {{ - 1} \over {3\left( {1 + {{\tan }^3}x} \right)}} + c$$

</details>

---

### Q376. (JEE MAIN 2018 · medium)

If     $$\int {{{2x + 5} \over {\sqrt {7 - 6x - {x^2}} }}} \,\,dx = A\sqrt {7 - 6x - {x^2}}  + B{\sin ^{ - 1}}\left( {{{x + 3} \over 4}} \right) + C$$

(where C is a constant of integration),  then the ordered pair (A, B) is equal to :

A. (2,  1)
B. ($$-$$ 2,   $$-$$1)
C. ($$-$$ 2,  1)
D. (2,   $$-$$1)

**Answer:** B

<details><summary>Solution</summary>

We can write,

7 - 6x - x^{2} = 16 - (x + 3)^{2}

and $${d \over {dx}}\left( {7 - 6x - {x^2}} \right) =  - (2x + 6)$$

So, $$\int {{{2x + 5} \over {\sqrt {7 - 6x - {x^2}} }}} dx$$

= $$\int {{{2x + 6 - 1} \over {\sqrt {7 - 6x - {x^2}} }}} dx$$

= $$\int {{{2x + 6} \over {\sqrt {7 - 6x - {x^2}} }}} dx$$ - 

               $$\int {{1 \over {\sqrt {16 - {{(x + 3)}^2}} }}} dx$$

= $$\int {{{2x + 6} \over {\sqrt {7 - 6x - {x^2}} }}} dx$$ - 

               $$\int {{1 \over {\sqrt {{{\left( 4 \right)}^2} - {{(x + 3)}^2}} }}} dx$$

= $$ - 2\sqrt {7 - 6x - {x^2}} $$ - $${\sin ^{ - 1}}\left( {{{x + 3} \over 4}} \right)$$ + C

By comparing with the given equation in the question we get,

A = - 2 and B = - 1

</details>

---

### Q377. (JEE MAIN 2018 · medium)

If $$f\left( {{{x - 4} \over {x + 2}}} \right) = 2x + 1,$$ (x $$ \in $$ **R** $$-$${1, $$-$$ 2}), then $$\int f \left( x \right)dx$$ is equal to :

(where C is a constant of integration)

A. 12 log_{e} | 1 $$-$$ x | + 3x + C
B. $$-$$ 12 log_{e} | 1 $$-$$ x | $$-$$ 3x + C
C. 12 log_{e} | 1 $$-$$ x | $$-$$ 3x + C
D. $$-$$ 12 log_{e} | 1 $$-$$ x | + 3x + C

**Answer:** B

<details><summary>Solution</summary>

Let, $${{{x - 4} \over {x + 2}}}$$ = t

$$ \Rightarrow $$ x - 4 = t(x+2)

$$ \Rightarrow $$ x (1 -t) = 2(t+2)

$$ \Rightarrow $$ x = $${{2(t + 2)} \over {1 - t}}$$

$$ \therefore $$ f(t) = 2($${{2(t + 2)} \over {1 - t}}$$) + 1

= $${{4t + 8} \over {1 - t}} + 1$$

= $${{3t + 9} \over {1 - t}}$$

= $${{3(t + 3)} \over {1 - t}}$$

= $${{3(t - 1 + 4)} \over {1 - t}}$$

= - 3 + $$12 \over 1 - t$$

$$ \therefore $$ f(x) =  - 3 + $$12 \over 1 - x$$

$$ \therefore $$ $$\int {f(x)dx} $$

= $$\int {\left( { - 3 + {{12} \over {1 - x}}} \right)dx} $$

=  $$-12{\log _e}|1 - x|$$ - 3x + C

</details>

---

### Q378. (JEE MAIN 2018 · medium)

If $$f(x) = \int\limits_0^x {t\left( {\sin x - \sin t} \right)dt\,\,\,} $$ then :

A. f'''(x) + f''(x) = sinx
B. f'''(x) + f''(x) $$-$$ f'(x) = cosx
C. f'''(x) + f'(x) = cosx $$-$$ 2x sinx
D. f'''(x) $$-$$ f''(x) = cosx $$-$$ 2x sinx

**Answer:** C

<details><summary>Solution</summary>

f(x) = $$\int_0^x {t(\sin x - \sin t).dt} $$

= sin x$$\int_0^x {t.dt - \int_0^x {t\sin t.dt} } $$

= $${{{x^2}} \over 2}$$ sin x +$$\left[ {t\cos t} \right]_0^x$$ + sin x

$$ \Rightarrow $$f(x) = $${{{x^2}} \over 2}$$ sinx + xcosx + sinx

f'(x) = $${{{x^2}} \over 2}$$ cosx + 2cos x

f''(x) = x cos x $$-$$ $${{{x^2}} \over 2}$$ sin x $$-$$ 2sin x

f'''(x) = cos x $$-$$ 2x sin x $$-$$ $${{{x^2}} \over 2}$$ cos x $$-$$ 2cos x

$$\therefore\,\,\,$$ f'''(x) + f'(x) = cos x $$-$$ 2x sin x

</details>

---

### Q379. (JEE MAIN 2018 · medium)

The value of $$\int\limits_{ - \pi /2}^{\pi /2} {{{{{\sin }^2}x} \over {1 + {2^x}}}} dx$$ is

A. $${\pi  \over 4}$$
B. $${\pi  \over 8}$$
C. $${\pi  \over 2}$$
D. $${4\pi }$$

**Answer:** A

<details><summary>Solution</summary>

As we know, 

$$\int\limits_a^b { + \left( x \right)dx}  = \int\limits_a^b {f\left( {a + b - x} \right)} dx$$

Let $$I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {\,\,{{{{\sin }^2}x} \over {1 + {2^x}}}} \,dx$$

$$ \Rightarrow \,\,\,\,I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {\,\,{{{{\sin }^2}\left( { - {\pi  \over 2} + {\pi  \over 2} - x} \right)} \over {1 + {2^{ - {\pi  \over 2} + {\pi  \over 2} - x}}}}} $$

$$ \Rightarrow\,\,\,\, I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{{{\sin }^2}x} \over {1 + {2^{ - x}}}}} dx$$

$$ \Rightarrow \,\,\,\,I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{{2^x}{{\sin }^2}x} \over {1 + {2^x}}}} \,\,dx$$

$$\therefore\,\,\,$$ $$2I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {\left( {{{{{\sin }^2}x} \over {1 + {2^x}}} + {{{2^x}{{\sin }^2}x} \over {1 + {2^x}}}} \right)} \,\,dx$$

$$ \Rightarrow \,\,\,\,2I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{\sin }^2}x\left( {{{1 + {2^x}} \over {1 + {2^x}}}} \right)} \,\,dx$$

$$ \Rightarrow \,\,\,\,2I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{\sin }^2}x} \,\,dx$$

$$ \Rightarrow \,\,\,\,2I = 2\int\limits_0^{{\pi  \over 2}} {{{\sin }^2}x} \,\,dx\,\,\,$$ [ as sin^{2}
x is an even function ]

$$ \Rightarrow \,\,\,\,I = \int\limits_0^{{\pi  \over 2}} {{{\sin }^2}x} \,\,dx\,\,\,\,$$

[ as $$\,\,\,\,$$ $$\int\limits_0^a {f\left( a \right)\,\,dx = \int\limits_0^a {f\left( {a - x} \right)\,dx]} } $$

So, $$\,\,\,$$ $$I = \int\limits_0^{{\pi \over 2}} {{{\sin }^2}\left( {{b \over 2} - x} \right)} \,\,dx\,\,\,\,$$

$$\,\,\,I = \int\limits_0^{{\pi \over 2}} {{{\cos }^2}x} \,\,dx\,\,\,\,$$

$$\therefore\,\,\,\,$$ $$\,\,\,\,2I = \int\limits_0^{{\pi \over 2}} {\left( {{{\sin }^2}x + {{\cos }^2}x} \right)} \,\,dx\,\,\,\,$$

$$ \Rightarrow \,\,\,\,2I = \int\limits_0^{{\pi  \over 2}} \, \,\,dx\,\,\,\,$$

$$ \Rightarrow \,\,\,\,2I = {\left[ x \right]_0}^{{\pi  \over 2}}$$

$$ \Rightarrow \,\,\,\,2I = {\pi  \over 2}$$

$$ \Rightarrow \,\,\,\,I = {\pi  \over 4}$$

</details>

---

### Q380. (JEE MAIN 2018 · medium)

If   $${I_1} = \int_0^1 {{e^{ - x}}} {\cos ^2}x{\mkern 1mu} dx;$$

    $${I_2} = \int_0^1 {{e^{ - {x^2}}}} {\cos ^2}x{\mkern 1mu} dx$$  and

$${I_3} = \int_0^1 {{e^{ - {x^3}}}} dx;$$ then

A. I_{2}  >  I_{3}  >  I_{1}
B. I_{2}  >  I_{1}  >  I_{3}
C. I_{3}  >  I_{2}  >  I_{1}
D. I_{3}  >  I_{1}  >  I_{2}

**Answer:** C

<details><summary>Solution</summary>

Given,

$${I_1} = \int_0^1 {{e^{ - x}}} {\cos ^2}x{\mkern 1mu} dx;$$

$${I_2} = \int_0^1 {{e^{ - {x^2}}}} {\cos ^2}x{\mkern 1mu} dx$$ and 

$${I_3} = \int_0^1 {{e^{ - {x^3}}}} dx$$

For x $$ \in $$ (0, 1)

$$ \Rightarrow $$  x > x^{2} or $$-$$ x < $$-$$ x^{2}

and x^{2} > x^{3} or $$-$$ x^{2} < $$-$$ x^{3}

$$ \therefore $$ $${e^{ - {x^2}}}$$ < $${e^{ - {x^3}}}$$ and $${e^{ - x}}$$ < $${e^{ - {x^2}}}$$

$$ \Rightarrow $$ $${e^{ - x}} < {e^{ - {x^2}}} < {e^{ - {x^3}}}$$

$$ \Rightarrow $$ $${e^{ - {x^3}}} > {e^{ - {x^2}}} > {e^{ - x}}$$

$$ \Rightarrow $$ $${I_3} > {I_2} > {I_1}$$

</details>

---

### Q381. (JEE MAIN 2018 · medium)

The value of integral $$\int_{{\pi  \over 4}}^{{{3\pi } \over 4}} {{x \over {1 + \sin x}}dx} $$ is :

A. $$\pi \sqrt 2 $$
B. $$\pi \left( {\sqrt 2  - 1} \right)$$
C. $${\pi  \over 2}\left( {\sqrt 2  + 1} \right)$$
D. $$2\pi \left( {\sqrt 2  - 1} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Let  $$I = \int_{{\pi  \over 4}}^{{{3\pi } \over 4}} {{x \over {1 + \sin x}}dx} $$

also let K = $${x \over {1 + \sin x}}$$

Multiplying numerator and denominator by 

(1 $$-$$ sin x) we get;

$$K = {{x\left( {1 - \sin x} \right)} \over {1 - {{\left( {\sin x} \right)}^2}}} = {{x(1 - \sin x)} \over {{{\left( {\cos x} \right)}^2}}}$$

= x(1 $$-$$ sin x) sec^{2}x

= x sec^{2}x $$-$$ x sin x sec^{2}x = x sec^{2}x $$-$$ x tan x sec x

Now,  $$I = \int_{{\pi  \over 4}}^{{{3\pi } \over 4}} {x{{\sec }^2}xdx - \int_{{\pi  \over 4}}^{{{3\pi } \over 4}} {x\sec x\,\tan \,xdx} } $$

$$ \Rightarrow $$ I = $$\left| {x\tan x} \right|_{{\pi  \over 4}}^{{{3\pi } \over 4}} - \left[ {\log \left( {\sec x} \right)} \right]_{{\pi  \over 4}}^{{{3\pi } \over 4}}$$

 - $$\left| {{x \over {\cos x}}} \right|_{{\pi  \over 4}}^{{{3\pi } \over 4}} - \int\limits_{{\pi  \over 4}}^{{{3\pi } \over 4}} {{{dx} \over {\cos x}}} $$

$$ \Rightarrow $$ I = $$\left| {x\tan x} \right|_{{\pi  \over 4}}^{{{3\pi } \over 4}}$$ - $$\left| {{x \over {\cos x}}} \right|_{{\pi  \over 4}}^{{{3\pi } \over 4}}$$

 $$ - \left[ {\log \left( {\sec x + \tan x} \right)} \right]_{{\pi  \over 4}}^{{{3\pi } \over 4}}$$

$$ \Rightarrow $$ I = $$ - {{3\pi } \over 4} - {\pi  \over 4}$$$$ + {{3\pi } \over 4}\left( {\sqrt 2 } \right)$$$$ + {\pi  \over 4}\left( {\sqrt 2 } \right)$$

$$ - \log \left( {\sqrt 2  + 1} \right)$$$$ + \log \left( {\sqrt 2  + 1} \right)$$

$$ \Rightarrow $$ I = -$$\pi $$ + $${\sqrt 2 \pi }$$

$$ \Rightarrow $$ I = $$\pi \left( {\sqrt 2  - 1} \right)$$

</details>

---

### Q382. (JEE MAIN 2018 · medium)

The value of the integral

$$\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{\sin }^4}} x\left( {1 + \log \left( {{{2 + \sin x} \over {2 - \sin x}}} \right)} \right)dx$$ is :

A. 0
B. $${3 \over 4}$$
C. $${3 \over 8}$$ $$\pi $$
D. $${3 \over 16}$$ $$\pi $$

**Answer:** C

<details><summary>Solution</summary>

Let 

I = $$\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{\sin }^4}} x\left( {1 + \log \left( {{{2 + \sin x} \over {2 - \sin x}}} \right)} \right)dx$$ ......(1)

$$ \Rightarrow $$ I = $$\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{\sin }^4}}(- x)\left( {1 + \log \left( {{{2 + \sin (- x)} \over {2 - \sin(- x)}}} \right)} \right)dx$$

[ As $$\int\limits_a^b { f \left( x \right)dx}  = \int\limits_a^b {f\left( {a + b - x} \right)} dx$$ ]

     =  $$\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{\sin }^4}} x\left( {1 + \log \left( {{{2 - \sin x} \over {2 + \sin x}}} \right)} \right)dx$$ 

     =  $$\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{\sin }^4}} x\left( {1 - \log \left( {{{2  + \sin x} \over {2 - \sin x}}} \right)} \right)dx$$ .......(2)

Adding equation (1) and (2) we get,

2I = 2$$\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{\sin }^4}} xdx$$

2I = 4$$\int\limits_0^{{\pi  \over 2}} {{{\sin }^4}} xdx$$

I = 2$$\int\limits_0^{{\pi  \over 2}} {{{\sin }^4}} xdx$$

  = $${{2 \times {3 \over 2} \times {1 \over 2} \times \pi } \over {2 \times 2}}$$ [ Using Gamma function ]

  = $${{3\pi } \over 8}$$

</details>

---

### Q383. (JEE ADVANCED 2018 · medium)

The value of the integral

$$\int_0^{1/2} {{{1 + \sqrt 3 } \over {{{({{(x + 1)}^2}{{(1 - x)}^6})}^{1/4}}}}dx} $$ is ........


**Answer:** 2

<details><summary>Solution</summary>

Let $$I = \int_0^{1/2} {{{1 + \sqrt 3 } \over {{{[{{(x + 1)}^2}{{(1 - x)}^6}]}^{1/4}}}}dx} $$

$$ \Rightarrow I = \int_0^{1/2} {{{1 + \sqrt 3 } \over {{{(1 - x)}^2}{{\left[ {{{\left( {{{1 - x} \over {1 + x}}} \right)}^6}} \right]}^{1/4}}}}dx} $$

Put $${{1 - x} \over {1 + x}} = t \Rightarrow {{ - 2dx} \over {{{(1 + x)}^2}}} = dt$$

when x = 0, t = 1, x = $${1 \over 2}$$, t = $${1 \over 3}$$

$$ \therefore $$ $$I = \int_1^{1/3} {{{(1 + \sqrt 3 )dt} \over { - 2{{(t)}^{6/4}}}}} $$

$$ \Rightarrow I = {{ - (1 + \sqrt 3 )} \over 2}\left[ {{{ - 2} \over {\sqrt t }}} \right]_1^{1/3}$$

$$ \Rightarrow I = (1 + \sqrt 3 )(\sqrt 3  - 1) \Rightarrow I = 3 - 1 = 2$$

</details>

---

### Q384. (JEE MAIN 2017 · medium)

If $$\,\,\,$$  f$$\left( {{{3x - 4} \over {3x + 4}}} \right)$$ = x + 2, x $$ \ne $$ $$-$$ $${4 \over 3}$$, and  

$$\int {} $$f(x) dx = A log$$\left| {} \right.$$1 $$-$$ x $$\left| {} \right.$$ + Bx + C,  

then the  ordered pair (A, B) is equal to :

(where C is a constant of integration)

A. $$\left( {{8 \over 3},{2 \over 3}} \right)$$
B. $$\left( { - {8 \over 3},{2 \over 3}} \right)$$
C. $$\left( { - {8 \over 3}, - {2 \over 3}} \right)$$
D. $$\left( {  {8 \over 3}, - {2 \over 3}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Given, 

f$$\left( {{{3x - 4} \over {3x + 4}}} \right)$$ = x + 2,     x  $$ \ne $$ $$-$$ $${4 \over 3}$$

Let, $${{3x - 4} \over {3x + 4}}$$ = t

$$ \Rightarrow $$$$\,\,\,$$ 3x $$-$$ 4 = 3tx + 4t

$$ \Rightarrow $$$$\,\,\,$$ 3x $$-$$ 3tx = 4t + 4

$$ \Rightarrow $$$$\,\,\,$$ x = $${{4t + 4} \over {3 - 3t}}$$

So, f(t) = $${{4t + 4} \over {3 - 3t}}$$ + 2 = $${{10 - 2t} \over {3 - 3t}}$$

$$\therefore\,\,\,$$ f (x) = $${{10 - 2x} \over {3 - 3x}}$$

$$\therefore\,\,\,$$ $$\int {f(x)\,dx} $$

= $$\int {{{2x - 10} \over {3x - 3}}} \,dx$$

= $$\int {{{2x} \over {3x - 3}} - 10\int {{{dx} \over {3x - 3}}} } $$

= $${2 \over 3}\int {{{x - 1} \over {x + 1}}} dx + {2 \over 3}\int {{{dx} \over {x - 1}} - {{10} \over 3}} \int {{{dx} \over {x - 1}}} $$

= $${2 \over 3}$$ x + $${2 \over 3}$$ log $$\left| {x - 1} \right|$$ $$-$$ $${{10} \over 3}$$ log $$\left| {x - 1} \right|$$ + C

= $${2 \over 3}$$ x $$-$$ $${8 \over 3}$$ log $$\left| {x - 1} \right|$$ + C

$$\therefore\,\,\,$$ A = $$-$$ $${8 \over 3}$$ and B = $${2 \over 3}$$

</details>

---

### Q385. (JEE MAIN 2017 · medium)

The integral 

$$\int {\sqrt {1 + 2\cot x(\cos ecx + \cot x)\,} \,\,dx} $$

$$\left( {0 < x < {\pi  \over 2}} \right)$$ is equal to : 

(where C is a constant of integration)

A. 4 log(sin $${x \over 2}$$ ) + C
B. 2 log(sin $${x \over 2}$$ ) + C
C. 2 log(cos $${x \over 2}$$ ) + C
D. 4 log(cos $${x \over 2}$$) + C

**Answer:** B

<details><summary>Solution</summary>

Let, I = $$\int {\sqrt {1 + 2\cot x\cos ec + 2{{\cot }^2}x} .dx} $$

$$ \Rightarrow $$  I = $$\int {\sqrt {{{{{\sin }^2}x + 2\cos x + 2{{\cos }^2}x} \over {{{\sin }^2}x}}} .dx} $$

$$ \Rightarrow $$ I = $$\int {\sqrt {{{1 + 2\cos x + {{\cos }^2}x} \over {\sin x}}} .dx} $$

$$ \Rightarrow $$ I = $$\int {\left| {{{1 + \cos x} \over {\sin x}}} \right|dx} $$

$$ \Rightarrow $$ I = $$\int {\left| {\cos ec\,x + \cot x} \right|.dx} $$

$$ \Rightarrow $$ I = $$\log \left| {\cos ec\,x - \cot x} \right| + \log \left| {\sin x} \right| + C$$

$$ \Rightarrow $$ I = $$\log \left| {1 - \cos x} \right| + C$$

$$ \Rightarrow $$ I = $$\log \left| {2{{\sin }^2}{x \over 2}} \right| + C$$

$$ \Rightarrow $$ I = $$\log \left| {{{\sin }^2}{x \over 2}} \right| + \log 2+ C$$

$$ \Rightarrow $$ I = 2$$\log \left| {{{\sin }}{x \over 2}} \right| + C_1$$

</details>

---

### Q386. (JEE MAIN 2017 · medium)

Let $${I_n} = \int {{{\tan }^n}x\,dx} ,\,\left( {n > 1} \right).$$

If $${I_4} + {I_6}$$ = $$a{\tan ^5}x + b{x^5} + C$$, where C is a constant of integration,

then the ordered pair $$\left( {a,b} \right)$$ is equal to

A. $$\left( {{1 \over 5},0} \right)$$
B. $$\left( {{1 \over 5}, - 1} \right)$$
C. $$\left( { - {1 \over 5},0} \right)$$
D. $$\left( { - {1 \over 5},1} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Given, 

In = $$\int {{{\tan }^n}x\,dx,\,\,\,n > 1} $$

$$\therefore\,\,\,$$ I_{4} = $$\int {{{\tan }^4}x\,dx} $$

and I_{6} = $$\int {{{\tan }^6}} x\,dx$$

$$\therefore\,\,\,$$ I = I_{4} + I_{6}

= $$\int {\left( {{{\tan }^4}x + {{\tan }^6}x} \right)} dx$$

= $$\int {{{\tan }^4}} x\left( {1 + {{\tan }^2}x} \right)dx$$

= $$\int {{{\tan }^4}} x.{\sec ^2}x\,dx$$

Let, tanx = t

$$ \Rightarrow $$$$\,\,\,$$ sec^{2}x dx = dt

$$\therefore\,\,\,$$ I = $$\int {{t^4}\,dt} $$

= $${1 \over 5}$$ t^{5} + C

= $${1 \over 5}$$ tan^{5}x + C

$$\therefore\,\,\,$$ By comparing with the question, we get 

A = $${1 \over 5}$$,  B = 0

</details>

---

### Q387. (JEE MAIN 2017 · hard)

If    $$\mathop {\lim }\limits_{n \to \infty } \,\,{{{1^a} + {2^a} + ...... + {n^a}} \over {{{(n + 1)}^{a - 1}}\left[ {\left( {na + 1} \right) + \left( {na + 2} \right) + ..... + \left( {na + n} \right)} \right]}} = {1 \over {60}}$$

for some positive real number a, then a is equal to :

A. 7
B. 8
C. $${{15} \over 2}$$
D. $${{17} \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } {{{1 \over {\left( {a + 1} \right)}}\,.\,{n^{a + 1}} + {a_1}{n^a} + {a_2}{n^{a - 1}} + .\,.\,.\,.} \over {{{\left( {n + 1} \right)}^{a - 1}}.\,{n^2}\left( {a + {{1 + {1 \over n}} \over 2}} \right)}} = {1 \over {60}}$$

$$ \Rightarrow $$   $$\mathop {\lim }\limits_{n \to \infty } {{{{\left( {{1 \over n}} \right)}^2} + {{\left( {{2 \over n}} \right)}^a} + ....... + {{\left( {{n \over n}} \right)}^a}} \over {{{\left( {n + 1} \right)}^{a - 1}}\left[ {{a^2}a + {{n\left( {n + 1} \right)} \over 2}} \right]}} = {1 \over {60}}$$

        $$ = {{\mathop {\lim }\limits_{n \to \infty } {1 \over n}\sum\limits_{r = 1}^n {{{\left( {{r \over n}} \right)}^a}} } \over {{{\left( {1 + {1 \over n}} \right)}^{a - 1}}\left[ {a + {1 \over 2}\left( {1 + {1 \over n}} \right)} \right]}} = {1 \over {60}}$$

        $$ = {{\int_0^1 {{x^a}dx} } \over {\left( {a + {1 \over 2}} \right)}} = {1 \over {60}} = {{{1 \over {a + 1}}} \over {a + {1 \over 2}}} = {1 \over {60}}$$

$$ \Rightarrow $$  $${{{1 \over {a + 1}}} \over {\left( {a + {1 \over 2}} \right)}} = {1 \over {60}} \Rightarrow \left( {a + 1} \right)\left( {2a + 1} \right) = 120$$

$$ \Rightarrow $$  2a^{2} + 3a $$-$$ 119 $$=$$ 0

$$ \Rightarrow $$   2a^{2} + 17a $$-$$ 14a $$-$$ 119 $$=$$ 0

$$ \Rightarrow $$   (a $$-$$ 7) (2a + 17) $$=$$ 0

$$ \Rightarrow $$   a $$=$$ 7, $$-$$ $${{17} \over 2}$$

</details>

---

### Q388. (JEE MAIN 2017 · medium)

If    $$\int\limits_1^2 {{{dx} \over {{{\left( {{x^2} - 2x + 4} \right)}^{{3 \over 2}}}}}}  = {k \over {k + 5}},$$  then k is equal to :

A. 1
B. 2
C. 3
D. 4

**Answer:** A

<details><summary>Solution</summary>

Given, I = $$\int\limits_1^2 {{{dx} \over {{{\left( {{x^2} - 2x + 4} \right)}^{{3 \over 2}}}}}} $$

= $$\int\limits_1^2 {{{dx} \over {{{\left[ {{{\left( {x - 1} \right)}^2} + 3} \right]}^{{3 \over 2}}}}}} $$

Let x $$-$$ 1 = $$\sqrt 3 $$ tan$$\theta $$

$$ \Rightarrow $$$$\,\,\,$$ dx = $$\sqrt 3 $$ sec^{2}$$\theta $$ d$$\theta $$

When x = 1, then $$\theta $$ = 0

and when x = 2, $$\theta $$ = $${\pi  \over 6}$$

I = $$\int\limits_0^{{\pi  \over 6}} {{{\sqrt 3 {{\sec }^2}\theta \,d\theta } \over {{{\left( {3{{\tan }^2}\theta  + 3} \right)}^{{3 \over 2}}}}}} $$

= $$\int\limits_0^{{\pi  \over 6}} {{{\sqrt 3 {{\sec }^2}\theta \,d\theta } \over {{{\left( {3{{\sec }^2}\theta } \right)}^{{3 \over 2}}}}}} $$

= $$\int\limits_0^{{\pi  \over 6}} {{{\sqrt 3 {{\sec }^2}\theta \,d\theta } \over {3\sqrt 3 {{\sec }^3}\theta }}} $$

= $${1 \over 3}$$ $$\int\limits_0^{{\pi  \over 6}} {{{d\theta } \over {\sec \theta }}} $$

= $${1 \over 3}\int\limits_0^{{\pi  \over 6}} {\cos \theta \,d\theta } $$

= $${1 \over 3}{\left[ {\sin \theta } \right]_\theta }^{{\pi  \over 6}}$$

= $${1 \over 3} \times {1 \over 2}$$

= $${1 \over 6}$$

$$\therefore\,\,\,$$ According to the question, 

$${k \over {k + 5}}$$ = $${1 \over 6}$$

$$ \Rightarrow $$$$\,\,\,$$ 6k = k + 5

$$ \Rightarrow $$$$\,\,\,$$ k = 1

</details>

---

### Q389. (JEE MAIN 2017 · medium)

The integral $$\int_{{\pi  \over {12}}}^{{\pi  \over 4}} {\,\,{{8\cos 2x} \over {{{\left( {\tan x + \cot x} \right)}^3}}}} \,dx$$ equals :

A. $${{15} \over {128}}$$
B. $${{15} \over {64}}$$
C. $${{13} \over {32}}$$
D. $${{13} \over {256}}$$

**Answer:** A

<details><summary>Solution</summary>

tan x  +  cot x

= $${{\sin x} \over {\cos x}}$$ + $${{\cos x} \over {\sin x}}$$

= $${{{{\sin }^2}x + {{\cos }^2}x} \over {\sin x\,\,\cos x}}$$

= $${1 \over {\sin x\,\,\cos x}}$$

= $${2 \over {\sin 2x}}$$

$$\therefore\,\,\,$$ $$\int\limits_{{\pi  \over {12}}}^{{\pi  \over 4}} {{{8\cos 2x} \over {{{\left( {\tan x + \cot x} \right)}^3}}}} \,\,dx$$

= $$\int\limits_{{\pi  \over {12}}}^{{\pi  \over 4}} {{{8\cos 2x} \over {{{\left( {{2 \over {\sin 2x}}} \right)}^3}}}} \,\,dx$$

= $$\int\limits_{{\pi  \over {12}}}^{{\pi  \over 4}} {{{8{{\sin }^3}\,2x.\cos \,\,2x} \over 8}} \,\,dx$$

= $$\int\limits_{{\pi  \over {12}}}^{{\pi  \over 4}} {{{\sin }^3}2x.\cos \,2x} \,\,dx$$

Let sin 2x = t

$$ \Rightarrow $$$$\,\,\,$$ 2 cos2x dx = dt

At    x = $${{\pi  \over {12}}}$$,  t = sin $${{\pi  \over {6}}}$$ = $${1 \over 2}$$

At   x = $${{\pi  \over 4}}$$,  t = sin $${{\pi  \over 2}}$$ = 1.

= $${1 \over 2}$$ $$\int\limits_{{1 \over 2}}^1 {{t^3}.dt} $$

= $${{1 \over 2}}$$ $$\left[ {{{{t^4}} \over 4}} \right]_{{1 \over 2}}^1$$

= $${{1 \over 2}}$$ $$ \times $$ $${{1 \over 4}}$$ $$ \times $$ [ 1^{4} $$-$$ ($${{1 \over 2}}$$)^{4}]

= $${{1 \over 8}}$$ $$ \times $$ $${{15 \over 16}}$$ = $${{15 \over 128}}$$

</details>

---

### Q390. (JEE MAIN 2017 · easy)

The integral $$\int\limits_{{\pi  \over 4}}^{{{3\pi } \over 4}} {{{dx} \over {1 + \cos x}}} $$ is equal to

A. 2
B. 4
C. $$-$$ 1
D. $$-$$ 2

**Answer:** A

<details><summary>Solution</summary>

$$\int\limits_{{\pi  \over 4}}^{{{3\pi } \over 4}} {{{dx} \over {1 + \cos x}}} $$ 

= $$\int\limits_{{\pi  \over 4}}^{{{3\pi } \over 4}} {{{dx} \over {2{{\cos }^2}{x \over 2}}}} $$

= $${1 \over 2}\int\limits_{{\pi  \over 4}}^{{{3\pi } \over 4}} {{{\sec }^2}} {x \over 2}\,dx$$

$${1 \over 2}\left[ {{{\tan {x \over 2}} \over {{1 \over 2}}}} \right]_{{\pi  \over 4}}^{{{3\pi } \over 4}}$$

= $$\left[ {\tan {x \over 2}} \right]_{{\pi  \over 4}}^{{3 \over 4}}$$

= tan $${{3\pi } \over 8}$$ $$-$$ tan$${\pi  \over 8}$$

= $$\left( {\sqrt 2  + 1} \right) - \left( {\sqrt 2  - 1} \right)$$

= 2

</details>

---

### Q391. (JEE ADVANCED 2017 · medium)

If $$I = \sum\nolimits_{k = 1}^{98} {\int_k^{k + 1} {{{k + 1} \over {x(x + 1)}}} dx} $$, then

A. $$I > {\log _e}99$$
B. $$I < {\log _e}99$$
C. $$I < {{49} \over {50}}$$
D. $$I > {{49} \over {50}}$$

**Answer:** B

<details><summary>Solution</summary>

$$I = \sum\limits_{k = 1}^{98} {\int_k^{k + 1} {{{(k + 1)} \over {x(x + 1)}}dx} } $$

Clearly, $$I = \sum\limits_{k = 1}^{98} {\int_k^{k + 1} {{{(k + 1)} \over {x{{(x + 1)}^2}}}dx} } $$

$$ \Rightarrow I > \sum\limits_{k = 1}^{98} {(k + 1)\int_k^{k + 1} {{1 \over {{{(x + 1)}^2}}}dx} } $$

$$ \Rightarrow I > \sum\limits_{k = 1}^{98} {( - (k + 1))\left[ {{1 \over {k + 2}} - {1 \over {k + 1}}} \right]} $$

$$ \Rightarrow I > \sum\limits_{k = 1}^{98} {{1 \over {k + 2}}} $$

$$ \Rightarrow I > {1 \over 3} + ... + {1 \over {100}} > {{98} \over {100}}$$

$$ \Rightarrow I > {{49} \over {50}}$$

Also, $$I = \sum\limits_{k = 1}^{98} {\int_k^{k + 1} {{{(k + 1)} \over {x(x + 1)}}dx} } $$

$$ = \sum\limits_{k = 1}^{98} {[{{\log }_e}(k + 1) - {{\log }_e}k]} $$

$$I < {\log _e}99$$

</details>

---

### Q392. (JEE MAIN 2016 · medium)

The integral $$\int {{{dx} \over {\left( {1 + \sqrt x } \right)\sqrt {x - {x^2}} }}} $$ is equal to : 

(where C is a constant of integration.)

A. $$ - 2\sqrt {{{1 + \sqrt x } \over {1 - \sqrt x }}}  + C$$
B. $$ - 2\sqrt {{{1 - \sqrt x } \over {1 + \sqrt x }}}  + C$$
C. $$ - \sqrt {{{1 - \sqrt x } \over {1 + \sqrt x }}}  + C$$
D. $$2\sqrt {{{1 + \sqrt x } \over {1 - \sqrt x }}}  + C$$

**Answer:** B

<details><summary>Solution</summary>

I   =   $$\int {{{dx} \over {\left( {1 + \sqrt x } \right)\sqrt {x - {x^2}} }}} $$

=  $$\int {{{dx} \over {\left( {1 + \sqrt x } \right)\sqrt x \sqrt {1 - x} }}} $$

Let  1 + $$\sqrt x $$ = t

$$ \Rightarrow $$$$\,\,\,$$$${1 \over {2\sqrt x }}\,dx$$ = dt

I  =  $$\int {{{2dt} \over {t\sqrt {2t - {t^2}} }}} $$

Again let t = $${1 \over z}$$

$$ \Rightarrow $$$$\,\,\,$$ dt = $$-$$ $${1 \over {{z^2}}}dz$$

$$\therefore\,\,\,$$ I = 2 $$\int {{{ - {1 \over {{z^2}}}dz} \over {{1 \over z}\sqrt {{2 \over z} - {1 \over {{z^2}}}} }}} $$

=  2$$\int {{{ - dz} \over {\sqrt {2z - 1} }}} $$

=  $$ - 2\sqrt {2z - 1}  + C$$

=   $$ - 2\sqrt {{2 \over t} - 1}  + C$$

=  $$- 2\sqrt {{{2 - t} \over t}}  + C$$

=  $$ - 2\sqrt {{{1 - \sqrt x } \over {1 + \sqrt x }}}  + C$$

</details>

---

### Q393. (JEE MAIN 2016 · medium)

If   $$\int {{{dx} \over {{{\cos }^3}x\sqrt {2\sin 2x} }}}  = {\left( {\tan x} \right)^A} + C{\left( {\tan x} \right)^B} + k,$$

where k is a constant of integration, then A + B +C equals :

A. $${{21} \over 5}$$
B. $${{16} \over 5}$$
C. $${{7} \over 10}$$
D. $${{27} \over 10}$$

**Answer:** B

<details><summary>Solution</summary>

$$\int {{{dx} \over {{{\cos }^3}x\sqrt {2\sin 2x} }}} $$

=  $$\int {{{dx} \over {{{\cos }^3}x\sqrt {4\sin x\cos x} }}} $$

=  $$\int {{{dx} \over {2{{\cos }^4}x\sqrt {\tan x} }}} $$

Let tan x   =   t^{2}

$$ \Rightarrow $$$$\,\,\,$$ sec^{2}xdx = 2t dt

as   sec^{2}x = 1 + tan^{2}x = 1 + t^{4}

=  $$\int {{{{{\sec }^4}x\,dx} \over {2\sqrt {\tan x} }}} $$

=  $$\int {{{{{\sec }^2}x\left( {{{\sec }^2}x\,dx} \right)} \over {2\sqrt {\tan x} }}} $$

=  $$\int {{{\left( {1 + {t^4}} \right)2t\,dt} \over {2t}}} $$

=   $$\int {\left( {1 + {t^4}} \right)} \,dt$$

=  t + $${{{t^5}} \over 5}$$ + k

=   $$\sqrt {\tan x} $$ + $${1 \over 5}$$ tan$$^{{5 \over 2}}$$x + k

By comparing with the given equation, we get

A = $${1 \over 2}$$,  B = $${5 \over 2}$$, C = $${1 \over 5}$$

$$\therefore\,\,\,$$ A + B + C  = $${{16} \over 5}$$

</details>

---

### Q394. (JEE MAIN 2016 · medium)

The integral $$\int {{{2{x^{12}} + 5{x^9}} \over {{{\left( {{x^5} + {x^3} + 1} \right)}^3}}}} dx$$ is equal to :

A. $${{{x^5}} \over {2{{\left( {{x^5} + {x^3} + 1} \right)}^2}}} + C$$
B. $${{ - {x^{10}}} \over {2{{\left( {{x^5} + {x^3} + 1} \right)}^2}}} + C$$
C. $${{{-x^5}} \over {{{\left( {{x^5} + {x^3} + 1} \right)}^2}}} + C$$
D. $${{  {x^{10}}} \over {2{{\left( {{x^5} + {x^3} + 1} \right)}^2}}} + C$$

**Answer:** D

<details><summary>Solution</summary>

$$\int {{{2{x^{12}} + 5{x^9}} \over {{{\left( {{x^5} + {x^3} + 1} \right)}^3}}}} dx$$

Dividing by $${x^{15}}$$ in numerator and denominator

$$\int {{{{2 \over {{x^3}}} + {5 \over {{x^6}}}dx} \over {{{\left( {1 + {1 \over {{x^2}}} + {1 \over 5}} \right)}^3}}}} $$

Substitute  $$1 + {1 \over {{x^2}}} + {1 \over {{x^5}}} = t$$

$$ \Rightarrow \left( {{{ - 2} \over {{x^3}}} - {5 \over {{x^6}}}} \right)dx = dt$$

$$ \Rightarrow \left( {{2 \over {{x^3}}} + {5 \over {{x^6}}}} \right)dx =  - dt$$ 

This gives, 

$$\int {{{{2 \over {{x^3}}} + {5 \over {{x^6}}}dx} \over {{{\left( {1 + {1 \over {{x^2}}} + {1 \over {{x^5}}}} \right)}^3}}}} $$

$$ = \int {{{ - dt} \over {{t^3}}}}  = {1 \over {2{t^2}}} + C$$

$$ = {1 \over {2{{\left( {1 + {1 \over {{x^2}}} + {1 \over {{x^5}}}} \right)}^2}}} + C$$

$$ = {{{x^{10}}} \over {2{{\left( {{x^5} + {x^3} + 1} \right)}^2}}} + C$$

</details>

---

### Q395. (JEE MAIN 2016 · hard)

For x $$ \in $$ **R**, x $$ \ne $$ 0,  if y(x) is a differentiable function such that

x $$\int\limits_1^x y $$ (t) dt = (x + 1) $$\int\limits_1^x ty $$ (t) dt,   then y (x) equals : 

(where C is a constant.)

A. $${C \over x}{e^{ - {1 \over x}}}$$
B. $${C \over {{x^2}}}{e^{ - {1 \over x}}}$$
C. $${C \over {{x^3}}}{e^{ - {1 \over x}}}$$
D. $$C{x^3}\,{1 \over {{e^x}}}$$

**Answer:** C

<details><summary>Solution</summary>

$$x\int\limits_1^x {y\left( t \right)dt}  = x\int\limits_1^x {ty} \left( t \right)dt + \int\limits_1^x {ty\left( t \right)} \,\,dt$$

Differentiate w.r. to x.

$$\int\limits_1^x {y\left( t \right)dt + x\left[ {y\left( x \right) - y\left( 1 \right)} \right]} $$

$$ = \int\limits_1^x {ty\left( t \right)dt + x\left[ {xy\left( x \right) - y\left( 1 \right)} \right] + xy\left( x \right) - y\left( 1 \right)} $$

$$\int\limits_1^x {y\left( t \right)dt = \int\limits_1^x {ty\left( t \right)dt + {x^2}y\left( x \right) - y\left( 1 \right)} } $$

Diff. again w.r.t to x

$$y\left( x \right) - y\left( a \right) = xy\left( x \right) - y\left( a \right) + 2x\,y\left( x \right) + {x^2}{y^3}\left( x \right)$$

$$\left( {1 - 3x} \right)y\left( x \right) = {x^2}{y^3}\,\left( x \right)$$

$${{{y^3}\left( x \right)} \over {y\left( x \right)}} = {{1 - 3x} \over {{x^2}}}$$

$${{1dy} \over {ydx}} = {{1 - 3x} \over {{x^2}}} \Rightarrow \ln \,y =  - {1 \over x} - 3\ln x$$

$$\ln \left( {y{x^3}} \right) =  - {1 \over x}$$

$$y{x^3} =  - {e^{ - 1/x}}$$

$$y = {{{e^{ - {1 \over x}}}} \over {{x^3}}}$$

or   $$y = {{c{e^{ - {1 \over x}}}} \over {{x^3}}}$$

</details>

---

### Q396. (JEE MAIN 2016 · medium)

The value of the integral

$$\int\limits_4^{10} {{{\left[ {{x^2}} \right]dx} \over {\left[ {{x^2} - 28x + 196} \right] + \left[ {{x^2}} \right]}}} ,$$ 

where [x] denotes the greatest integer less than or
equal to x, is :

A. 6
B. 3
C. 7
D. $${1 \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

Let   I   =   $$\int\limits_4^{10} {{{\left[ {{x^2}} \right]\,dx} \over {\left[ {{x^2} - 28x + 196} \right] + \left[ {{x^2}} \right]}}} $$

  =   $$\int\limits_4^{10} {{{\left[ {{x^2}} \right]dx} \over {\left[ {{{\left( {x - 14} \right)}^2}} \right] + \left[ {{x^2}} \right]}}} \,\,\,.....(1)$$

Using, 

$$\int\limits_a^b {f\left( {a + b - x} \right)dx\,} $$ = $$\,\,\int\limits_a^b {f(x)\,\,dx} $$

I   =   $$\int\limits_4^{10} {{{{{\left( {x - 14} \right)}^2}} \over {\left[ {{x^2}} \right] + \left[ {{{\left( {x - 14} \right)}^2}} \right]}}} \,dx\,\,....(2)$$

Adding (1) and (2)

2I   =   $$\int\limits_4^{10} {{{\left[ {{{\left( {x - 14} \right)}^2}} \right] + \left[ {{x^2}} \right]} \over {\left[ {{x^2}} \right] + \left[ {{{\left( {x - 14} \right)}^2}} \right]}}} \,dx$$

$$ \Rightarrow $$$$\,\,\,$$ 2I   =   $$\int\limits_4^{10} {dx}  = \left[ x \right]_4^{10}$$ = 6

=   I = 3

</details>

---

### Q397. (JEE MAIN 2016 · medium)

If   $$2\int\limits_0^1 {{{\tan }^{ - 1}}xdx = \int\limits_0^1 {{{\cot }^{ - 1}}} } \left( {1 - x + {x^2}} \right)dx,$$

then $$\int\limits_0^1 {{{\tan }^{ - 1}}} \left( {1 - x + {x^2}} \right)dx$$ is equalto :

A. log4
B. $${\pi  \over 2}$$ + log2
C. log2
D. $${\pi  \over 2}$$ $$-$$ log4

**Answer:** C

<details><summary>Solution</summary>

Given,

$$2\int\limits_0^1 {{{\tan }^{ - {1_x}\,{d_x}}}}  = \int\limits_0^1 {{{\cot }^{ - 1}}} \left( {1 - x + {x^2}} \right)dx$$

=  $$\int\limits_0^1 {\left( {{\pi  \over 2} - {{\tan }^{ - 1}}\left( {1 - x + {x^2}} \right)} \right)} dx$$

$$ \Rightarrow $$$$\,\,\,$$$$2\int\limits_0^1 {{{\tan }^{ - 1}}} x\,dx = \int\limits_0^1 {{\pi  \over 2}} dx - \int\limits_0^1 {{{\tan }^{ - 1}}} \left( {1 - x + {x^2}} \right)dx$$

$$ \Rightarrow $$$$\,\,\,$$ $$\int\limits_0^1 {{{\tan }^{ - 1}}} \left( {1 - x + {x^2}} \right)dx = \int\limits_0^1 {{\pi  \over 2}} dx - 2\int\limits_0^1 {{{\tan }^{ - 1}}x\,dx} $$

$$ \Rightarrow $$$$\,\,\,$$ $$\int\limits_0^1 {{{\tan }^{ - 1}}} \left( {1 - x + {x^2}} \right)dx = {\pi  \over 2} - 2\int\limits_0^1 {{{\tan }^{ - 1}}x\,\,dx} $$

Let  I = $$\int\limits_0^1 {{{\tan }^{ - 1}}} x\,dx$$

=   $$\left[ {\left( {{{\tan }^{ - 1}}x} \right)x} \right]_0^1 - \int\limits_0^1 {{1 \over {1 + {x^2}}}} x\,dx$$

=  $${\pi  \over 4} - {1 \over {20}}\left[ {\log \left| {1 + {x^2}} \right|} \right]_0^1$$

=  $${\pi  \over 4} - {1 \over 2}\log 2$$

$$\therefore\,\,\,$$ $$\int\limits_0^1 {{{\tan }^{ - 1}}} \left( {1 - x + {x^2}} \right)\,dx$$

=  $${\pi  \over 2} - 2\left( {{\pi  \over 4} - {1 \over 2}\log 2} \right)$$

=  $${\pi  \over 2} - {\pi  \over 2} + \log 2$$

=   log2

</details>

---

### Q398. (JEE MAIN 2016 · medium)

$$\mathop {\lim }\limits_{n \to \infty } {\left( {{{\left( {n + 1} \right)\left( {n + 2} \right)...3n} \over {{n^{2n}}}}} \right)^{{1 \over n}}}$$ is equal to:

A. $${9 \over {{e^2}}}$$
B. $$3\,\log \,3 - 2$$
C. $${{18} \over {{e^4}}}$$
D. $${{27} \over {{e^2}}}$$

**Answer:** D

<details><summary>Solution</summary>

$$y = \mathop {\lim }\limits_{n \to \infty } {\left( {{{\left( {n + 1} \right)\left( {n + 2} \right)...3n} \over {{n^{2n}}}}} \right)^{{1 \over n {}}}}$$

$$\ln \,y = \mathop {\lim }\limits_{n \to \infty } {1 \over n}\ln \left( {1 + {1 \over n}} \right)\left( {1 + {2 \over n}} \right)$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,....\left( {1 + {2 \over n}} \right)$$

$$\ln {\mkern 1mu} y = \mathop {\lim }\limits_{n \to \infty } {1 \over n}\left[ {\ln \left( {1 + {1 \over n}} \right) + \ln \left( {1 + {2 \over n}} \right)} \right.$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\left. { + .... + \ln \left( {1 + {{2n} \over n}} \right)} \right]$$

$$ = \mathop {\lim }\limits_{n \to \infty } {1 \over n}\sum\limits_{r = 1}^{2n} {\ln \left( {1 + {r \over n}} \right)} $$

$$ = \int_0^2 {\ln \left( {1 + x} \right)dx} $$

Let $$1 + x = t \Rightarrow dx = dt$$

when $$x = 0,t = 1$$ 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,x = 2,\,\,t = 3$$

$$\ln \,y = \int_1^3 {\ln t\,d\,t = } \left[ {t\,\ln \,t - \left. {t_1^3} \right]} \right.$$

$$\,\,\,\,\,\,\,\,\,\,\, = \ln \left( {{{{3^3}} \over {{e^2}}}} \right) = \ln \left( {{{27} \over {{e^2}}}} \right)$$

$$ \Rightarrow y = {{27} \over {{e^2}}}$$

</details>

---

### Q399. (JEE ADVANCED 2016 · medium)

The value of $$\int\limits_{-{\pi  \over 2}}^{{\pi  \over 2}} {{{{x^2}\cos x} \over {1 + {e^x}}}dx} $$ is equal to

A. $${{{\pi ^2}} \over 4} - 2$$
B. $${{{\pi ^2}} \over 4} + 2$$
C. $${\pi ^2} - {e^{{\pi  \over 2}}}$$
D. $${\pi ^2} + {e^{{\pi  \over 2}}}$$

**Answer:** A

<details><summary>Solution</summary>

Let $$I = \int_{ - \pi /2}^{\pi /2} {{{{x^2}\cos x} \over {1 + {e^x}}}dx} $$ ...... (i) [$$\because$$ $$\int_a^b {f(x)dx = \int_a^b {f(a + b - x)dx} } $$]

$$ \Rightarrow I = \int_{ - \pi /2}^{\pi /2} {{{{x^2}\cos ( - x)} \over {1 + {e^{ - x}}}}dx} $$ ...... (ii)

On adding Eqs. (i) and (ii), we get

$$2I = \int_{ - \pi /2}^{\pi /2} {{x^2}\cos x\left[ {{1 \over {1 + {e^x}}} + {1 \over {1 + {e^{ - x}}}}} \right]dx} $$

$$ = \int_{ - \pi /2}^{\pi /2} {{x^2}\cos x\,.\,(1)dx} $$ [$$\because$$ $$\int_{ - a}^a {f(x)dx} $$ $$ = 2\int_0^a {f(x)dx} $$, when $$f( - x) = f(x)$$]

$$ \Rightarrow 2I = 2\int_0^{\pi /2} {{x^2}\cos x\,dx} $$

Using integration by parts, we get

$$2I = 2[{x^2}(\sin x) - (2x)( - \cos x) + (2)( - \sin x)]_0^{\pi /2}$$

$$ \Rightarrow 2I = 2\left[ {{{{\pi ^2}} \over 4} - 2} \right]$$

$$\therefore$$ $$I = {{{\pi ^2}} \over 4} - 2$$

</details>

---

### Q400. (JEE ADVANCED 2016 · medium)

The total number of distinct $$x \in \left[ {0,1} \right]$$ for which 

$$\int\limits_0^x {{{{t^2}} \over {1 + {t^4}}}} dt = 2x - 1$$


**Answer:** 1

<details><summary>Solution</summary>

Let $f(x)=\int_0^x \frac{t^2}{1+t^4} d t-(2 x-1)$

Differentiating both sides w.r.t. $x$

$$
\begin{aligned}
& \therefore f^{\prime}(x)=\frac{x^2}{1+x^4}-2 \\\\
& \therefore f^{\prime}(x)0$

$$
\Rightarrow f(0) \cdot f(1)<0
$$

By intermediate value theorem

$\Rightarrow$ There exists at least one $c \in(0,1)$ such that $f(c)=0$

Since, $f(x)$ is a decreasing function such that $f(x)=0$ has exactly one root.

</details>

---

### Q401. (JEE ADVANCED 2016 · hard)

Let 
$$f\left( x \right) = \mathop {\lim }\limits_{n \to \infty } {\left( {{{{n^n}\left( {x + n} \right)\left( {x + {n \over 2}} \right)...\left( {x + {n \over n}} \right)} \over {n!\left( {{x^2} + {n^2}} \right)\left( {{x^2} + {{{n^2}} \over 4}} \right)....\left( {{x^2} + {{{n^2}} \over {{n^2}}}} \right)}}} \right)^{{x \over n}}},$$ for

all $$x>0.$$ Then

A. $$f\left( {{1 \over 2}} \right) \ge f\left( 1 \right)$$
B. $$f\left( {{1 \over 3}} \right) \le f\left( {{2 \over 3}} \right)$$
C. $$\,f'\left( 2 \right) \le 0$$
D. $$\,{{f'\left( 3 \right)} \over {f\left( 3 \right)}} \ge {{f'\left( 2 \right)} \over {f\left( 2 \right)}}$$

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = \mathop {\lim }\limits_{n \to \infty } {\left\{ {{{{n^{2n}}\left( {{x \over n} + 1} \right)\left( {{x \over n} + {1 \over 2}} \right)...\left( {{x \over n} + {1 \over n}} \right)} \over {n!{n^{2n}}\left( {{{{x^2}} \over {{n^2}}} + 1} \right)\left( {{{{x^2}} \over {{n^2}}} + {1 \over {{2^2}}}} \right)....\left( {{{{x^2}} \over {{n^2}}} + {1 \over {{n^2}}}} \right)}}} \right\}^{{x \over n}}}$$

By taking logarithm we have

$$\ln f(x) = \mathop {\lim }\limits_{n \to \infty } {x \over n}\left\{ {\sum\limits_{r = 1}^n {\ln \left( {1 + {{rx} \over n}} \right) - \sum\limits_{r = 1}^n {\ln \left( {1 + {{{r^2}{x^2}} \over {{n^2}}}} \right)} } } \right\}$$

By definite integration, we can write it as

$$\ln f(x) = x\int\limits_0^1 {\ln (1 + xy)dy - x\int\limits_0^1 {\ln (1 + {x^2}{y^2})dy} } $$

Let xy = u

Then, $$\ln f(x) = \int\limits_0^x {\ln (1 + u)du - \int\limits_0^x {\ln (1 + {u^2})du} } $$

Using Newton-Leibnitz formula, we get

$${1 \over {f(x)}}\,.\,f'(x) = log\left( {{{1 + x} \over {1 + {x^2}}}} \right)$$ ...... (i)

Here, at x = 1,

$${{f'(1)} \over {f(1)}} = \log (1) = 0$$

$$\therefore$$ $$f'(1) = 0$$

Now, sign scheme of f'(x) is shown below

![](https://app-content.cdn.examgoal.net/image/1l0rijq07/df2464bb-dd03-423a-aefc-bb2bdd267cba/50477770-a407-11ec-9e3c-d721fdc6a078/file-1l0rijq08.png)

$$\therefore$$ At x = 1, function attains maximum. Since, f(x) increases on (0, 1).

$$\therefore$$ f(1) > f(1/2)

$$\therefore$$ Option (a) is incorrect.

f(1/3) < f(2/3)

$$\therefore$$ Option (b) is correct.

Also, f'(x) < 0, when x > 1

$$\Rightarrow$$ f'(2) < 0

$$\therefore$$ Option (c) is correct.

Also, $${{f'(x)} \over {f(x)}} = \log \left( {{{1 + x} \over {1 + {x^2}}}} \right)$$

$$\therefore$$ $${{f'(3)} \over {f(3)}} - {{f'(2)} \over {f(2)}} = \log \left( {{4 \over {10}}} \right) - \log \left( {{3 \over 5}} \right)$$

$$ = \log (2/3) < 0$$

$$ \Rightarrow {{f'(3)} \over {f(3)}} < {{f'(2)} \over {f(2)}}$$

$$\therefore$$ Option (d) is incorrect.

</details>

---

### Q402. (JEE MAIN 2015 · medium)

The integral $$\int {{{dx} \over {{x^2}{{\left( {{x^4} + 1} \right)}^{3/4}}}}} $$ equals :

A. $$ - {\left( {{x^4} + 1} \right)^{{1 \over 4}}} + c$$
B. $$ - {\left( {{{{x^4} + 1} \over {{x^4}}}} \right)^{{1 \over 4}}} + c$$
C. $$  {\left( {{{{x^4} + 1} \over {{x^4}}}} \right)^{{1 \over 4}}} + c$$
D. $$  {\left( {{x^4} + 1} \right)^{{1 \over 4}}} + c$$

**Answer:** B

<details><summary>Solution</summary>

$$1 = \int {{{dx} \over {{x^2}{{\left( {{x^4} + 1} \right)}^{3/4}}}}} $$

$$ = \int {{{dx} \over {{x^3}{{\left( {1 + {x^{ - 4}}} \right)}^{3/4}}}}} $$

Let $${x^{ - 4}} = y$$

$$ \Rightarrow  - 4{x^{ - 3}}\,dx = dy$$

$$ \Rightarrow dx = {{ - 1} \over 4}{x^3}dy$$ 

$$\therefore$$ $$I = {{ - 1} \over 4}\int {{{{x^3}dy} \over {{x^3}{{\left( {1 + y} \right)}^{3/4}}}}} $$

$$ = {{ - 1} \over 4}\int {{{dy} \over {{{\left( {1 + y} \right)}^{3/4}}}}} $$

$$ = {{ - 1} \over 4} \times 4{\left( {1 + y} \right)^{1/4}}$$

$$ =  - 1{\left( {1 + {x^{ - 4}}} \right)^{1/4}} + C$$

$$ =  - {\left( {{{{x^4} + 1} \over {{x^4}}}} \right)^{1/4}} + C$$

</details>

---

### Q403. (JEE MAIN 2015 · medium)

The integral 

$$\int\limits_2^4 {{{\log \,{x^2}} \over {\log {x^2} + \log \left( {36 - 12x + {x^2}} \right)}}dx} $$   is equal to :

A. $$1$$
B. $$6$$
C. $$2$$
D. $$4$$

**Answer:** A

<details><summary>Solution</summary>

$$I = \int\limits_2^4 {{{\log {x^2}} \over {\log {x^2} + \log \left( {36 - 12x + {x^2}} \right)}}} $$

$$I = \int\limits_2^4 {{{\log {x^2}} \over {\log {x^2} + \log {{\left( {6 - x} \right)}^2}}}} \,\,\,\,\,\,\,\,\,\,...\left( i \right)$$

$$I = \int\limits_2^4 {{{\log {{\left( {6 - x} \right)}^2}} \over {\log {{\left( {6 - x} \right)}^2} + \log {x^2}}}} \,\,\,\,\,\,\,\,...\left( {ii} \right)$$

Adding $$(1)$$ and $$(2)$$ 

$$2I = \int\limits_2^4 {dx = \left[ x \right]_2^4}  = 2 \Rightarrow 1 - 1$$

</details>

---

### Q404. (JEE ADVANCED 2015 · hard)

Let $$f'\left( x \right) = {{192{x^3}} \over {2 + {{\sin }^4}\,\pi x}}$$ for all $$x \in R\,\,$$ with $$f\left( {{1 \over 2}} \right) = 0$$.

If $$m \le \int\limits_{1/2}^1 {f\left( x \right)dx \le M,} $$ then the possible values of $$m$$ and $$M$$ are

A. $$m=13,$$  $$M=24$$
B. $$\,m = {1 \over 4},M = {1 \over 2}$$
C. $$m=-11,$$ $$M=0$$
D. $$m=1,$$ $$M=12$$

**Answer:** D

<details><summary>Solution</summary>

We have, $$f'(x) = {{192{x^3}} \over {2 + {{\sin }^4}\pi x}}$$

Given, $$f\left( {{1 \over 2}} \right) = 0$$ and $$m \le \int\limits_{1/2}^1 {f(x)dx \le m} $$

$$\therefore$$ f(x) is increasing in $$\left( {{1 \over 2},1} \right)$$.

$$\therefore$$ $$f'{(x)_{\max }} = {{192} \over {24}} = 96$$

$$ \Rightarrow 96 = {{f(1) - f(1/2)} \over {1/2}} \Rightarrow f(1) = 96 \times {1 \over 2} = 48$$

$$M = {1 \over 2} \times {1 \over 2} \times 48 = 12$$

$$f'{(x)_{\min .}} = {{\left( {{{192} \over 8}} \right)} \over 3} = {{192} \over {24}}$$

$$ \Rightarrow {{192} \over {24}} = {{f(1) - 0} \over {(1/2)}} \Rightarrow f(1) = {{192} \over {24}} \times {1 \over 2}$$

$$\therefore$$ $$m = {1 \over 2} \times {1 \over 2} \times {{192} \over {24}} \times {1 \over 2} = 1$$

</details>

---

### Q405. (JEE ADVANCED 2015 · medium)

If $$\alpha  = \int\limits_0^1 {\left( {{e^{9x + 3{{\tan }^{ - 1}}x}}} \right)\left( {{{12 + 9{x^2}} \over {1 + {x^2}}}} \right)} dx$$ where $${\tan ^{ - 1}}x$$ takes only principal values,  then the value of $$\left( {{{\log }_e}\left| {1 + \alpha } \right| - {{3\pi } \over 4}} \right)$$ is


**Answer:** 9

<details><summary>Solution</summary>

$$\alpha  = \int\limits_0^1 {{e^{(9x + 3{{\tan }^{ - 1}}x)}}\left( {{{12 + 9{x^2}} \over {1 + {x^2}}}} \right)dx} $$

Set $$9x + 3{\tan ^{ - 1}}x = t$$

so that $${{dt} \over {dx}} = 9 + {3 \over {1 + {x^2}}} = {{12 + 9{x^2}} \over {1 + {x^2}}}$$

We have, $$\alpha  = \int\limits_0^{9 + {{3\pi } \over 4}} {{e^t}dt = {e^{9 + {{3\pi } \over 4}}} - 1} $$

$$\therefore$$ $$\ln \left| {\alpha  + 1} \right| = 9 + {{3\pi } \over 4}$$

Thus $$\ln \left| {\alpha  + 1} \right| - {{3\pi } \over 4} = 9$$

</details>

---

### Q406. (JEE ADVANCED 2015 · medium)

Let $$f:R \to R$$ be a function defined by 
$$f\left( x \right) = \left\{ {\matrix{
   {\left[ x \right],} & {x \le 2}  \cr 
   {0,} & {x > 2}  \cr 

 } } \right.$$  where $$\left[ x \right]$$ is the greatest integer less than or equal to $$x$$, if $$I = \int\limits_{ - 1}^2 {{{xf\left( {{x^2}} \right)} \over {2 + f\left( {x + 1} \right)}}dx,} $$ then the value of $$(4I-1)$$ is


**Answer:** 0

<details><summary>Solution</summary>

Given: $$f: \mathrm{R} \rightarrow \mathrm{R} f(x)=\left\{\begin{aligned} {[x], } & x \leq 2 \\ o, & x>2\end{aligned}\right.$$

$$\text { And } \quad I=\int_\limits{-1}^2 \frac{x f\left(x^2\right)}{2+f(x+1)} d x$$

So, $$f\left(x^2\right)=\left\{\begin{array}{cl}
{\left[x^2\right],} & x^2 \leq 2, \quad x \in[-\sqrt{2}, \sqrt{2} \\
0, & x^2>2, \quad x \in(-\infty,-\sqrt{2}) \cup(\sqrt{2}, \infty)
\end{array}\right.$$

$$\text { And } f(x+1)=\left\{\begin{array}{cll}
{[x+1],} & x+1 \leq 2, & x \leq 1 \\
0, & x+1>2, & x>1
\end{array}\right.$$

$$\text { So, } \mathrm{I}=\int_\limits{-1}^0 \frac{x f\left[x^2\right]}{2+f(x+1)} d x+\int_\limits0^1 \frac{x f\left(x^2\right)}{2+f(x+1)} d x +\int_\limits1^{\sqrt{2}} \frac{x f\left(x^2\right)}{2+f(x+1)} d x+\int_\limits2^2 \frac{x f\left(x^2\right)}{2+f(x+1)} d x$$

$$\Rightarrow \mathrm{I}=\int_\limits{-1}^0 \frac{x\left[x^2\right]}{2+[x+1]} d x+\int_\limits0^1 \frac{x\left[x^2\right]}{2+[x+1]} d x+\int_\limits1^{\sqrt{2}} \frac{x\left[x^2\right]}{2+0} d x +\int_\limits{\sqrt{2}}^2 \frac{x \cdot 0}{2+0} d x$$

$$\Rightarrow \mathrm{I}=\int_\limits{-1}^0 \frac{x\left[x^2\right]}{2+[x+1]} d x+\int_\limits0^1 \frac{x\left[x^2\right]}{2+[x+1]} d x+\int_\limits1^{\sqrt{2}} \frac{x\left[x^2\right]}{2} d x$$

Using the property of greatest integer function, For $$x \in(-1,0),[x+1]=0$$ and $$\left[x^2\right]=0$$ and, For $$x \in(0,1),[x+1]=1$$ and $$\left[x^2\right]=0$$ and, For $$x \in(1, \sqrt{2}),\left[x^2\right]=1$$

$$\begin{aligned}
& \Rightarrow \quad \mathrm{I}=\int_{-1}^0 \frac{x .0}{2+0} d x+\int_0^1 \frac{x .0}{2+1} d x+\int_\limits1^{\sqrt{2}} \frac{x .1}{2} d x \\
& \Rightarrow \quad \mathrm{I}=\int_1^{\sqrt{2}} \frac{x}{2} d x \\
& \Rightarrow \quad \mathrm{I}=\frac{1}{2}\left[\frac{x^2}{2}\right]_1^{\sqrt{2}} \\
& \Rightarrow \quad \mathrm{I}=\frac{1}{2}\left[\frac{2}{2}-\frac{1}{2}\right] \\
& \Rightarrow \quad \mathrm{I}=\frac{1}{4} \\
& \Rightarrow \quad 4 \mathrm{I}=1 \\
& \Rightarrow 4 \mathrm{I}-1=0 \\
\end{aligned}$$

Hint:

(i) Find $$f\left(x^2\right)$$ and $$f(x+1)$$ using composite function.

(ii) Split the given integral using the property of the greatest integer function.

(iii) Find the value of the definite integral using, if $$\int g(x) d x=\mathrm{G}(x) \Rightarrow \int_a^b g(x) d x=[\mathrm{G}(b)-\mathrm{G}(a)]$$

</details>

---

### Q407. (JEE ADVANCED 2015 · hard)

Let $$f\left( x \right) = 7{\tan ^8}x + 7{\tan ^6}x - 3{\tan ^4}x - 3{\tan ^2}x$$ for all $$x \in \left( { - {\pi  \over 2},{\pi  \over 2}} \right).$$ 

Then the correct expression(s) is (are)

A. $$\int\limits_0^{\pi /4} {xf\left( x \right)dx = {1 \over {12}}} $$
B. $$\int\limits_0^{\pi /4} {f\left( x \right)dx = 0} $$
C. $$\int\limits_0^{\pi /4} {xf\left( x \right)dx = {1 \over {6}}} $$
D. $$\int\limits_0^{\pi /4} {f\left( x \right)dx = 1} $$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = 7{\tan ^8}x + 7{\tan ^6}x - 3{\tan ^4}x - 3{\tan ^2}x\,\forall x \in \left( {{{ - \pi } \over 2},{\pi  \over 2}} \right)$$

$$ = 7{\tan ^6}x\,.\,{\sec ^2}x - 3{\tan ^2}x\,.\,{\sec ^2}x$$

$$ = (7{\tan ^6}x - 3{\tan ^2}x)\,.\,{\sec ^2}x$$

$$ \Rightarrow \int\limits_0^{\pi /4} {f(x)dx = \int\limits_0^{\pi /4} {(7{{\tan }^6}x - 3{{\tan }^2}x){{\sec }^2}dx = \int\limits_0^1 {(7 + 603{t^2})dt = [{t^7} - {t^3}]_0^1 = 0} } } $$

Also, $$I = \int\limits_0^{\pi /4} {xf(x)dx} $$

$$ = \left| {x\,.\,\int {(7{{\tan }^6}x - 3{{\tan }^2}x){{\sec }^2}xdx} } \right|_0^{\pi /4} - \int\limits_0^{\pi /4} {1\,.\,\int {(7{{\tan }^6}x - 3{{\tan }^2}x){{\sec }^2}x\,dx} } $$

$$ = \left| {x\,.\,({{\tan }^7}x - {{\tan }^3}x} \right|_0^{\pi /4} - \int\limits_0^{\pi /4} {({{\tan }^7}x - {{\tan }^3}x)dx} $$

$$ = 0 - \int\limits_0^{\pi /4} {{{\tan }^3}x({{\tan }^4}x - 1)dx} $$

$$ =  - \int\limits_0^{\pi /4} {{{\tan }^3}x({{\tan }^2}x - 1)({{\sec }^2}x)dx} $$

$$ =  - \int\limits_0^1 {({t^5} - {t^3})dt} $$

$$ =  - \left[ {{{{t^6}} \over 6} - {{{t^4}} \over 4}} \right]_0^1 = \left[ {{1 \over 4} - {1 \over 6}} \right] = {1 \over {12}}$$

</details>

---

### Q408. (JEE ADVANCED 2015 · medium)

The option(s) with the values of a and $$L$$ that satisfy the following equation is (are) 
$$${{\int\limits_0^{4\pi } {{e^t}\left( {{{\sin }^6}at + {{\cos }^4}at} \right)dt} } \over {\int\limits_0^\pi  {{e^t}\left( {{{\sin }^6}at + {{\cos }^4}at} \right)dt} }} = L?$$$

A. $$a = 2,L = {{{e^{4\pi }} - 1} \over {{e^\pi } - 1}}$$
B. $$a = 2,L = {{{e^{4\pi }} + 1} \over {{e^\pi } + 1}}$$
C. $$a = 4,L = {{{e^{4\pi }} - 1} \over {{e^\pi } - 1}}$$
D. $$a = 4,L = {{{e^{4\pi }} + 1} \over {{e^\pi } + 1}}$$

**Answer:** A

<details><summary>Solution</summary>

Let $${I_1} = \int_0^{4\pi } {{e^t}({{\sin }^6}at + {{\cos }^6}at)dt} $$

$$ = \int_0^\pi  {{e^t}({{\sin }^6}at + {{\cos }^6}at)dt + \int_\pi ^{2\pi } {{e^t}({{\sin }^6}at + {{\cos }^6}at)dt + \int_{2\pi }^{3\pi } {{e^t}({{\sin }^6}at + {{\cos }^6}at)dt + \int_{3\pi }^{4\pi } {{e^t}({{\sin }^6}at + {{\cos }^6}at)dt} } } } $$

$$\therefore$$ $${I_1} = {I_2} + {I_3} + {I_4} + {I_5}$$ ...... (i)

Now, $${I_3} = \int_\pi ^{2\pi } {{e^t}({{\sin }^6}at + {{\cos }^6}at)dt} $$

Put $$t = \pi  + t \Rightarrow dt = dt$$

$$\therefore$$ $${I_3} = \int_0^\pi  {{e^{\pi  + t}}.\,({{\sin }^6}at + {{\cos }^6}at)dt} $$

$$ = {e^t}\,.\,{I_2}$$ ..... (ii)

Now, $${I_4} = \int_{2\pi }^{3\pi } {{e^t}({{\sin }^6}at + {{\cos }^6}at)dt} $$

Put $$t = 2\pi  + t \Rightarrow dt = dt$$

$$\therefore$$ $${I_4} = \int_0^\pi  {{e^{t + 2\pi }}({{\sin }^6}at + {{\cos }^6}at)dt} $$

$$ = {e^{2\pi }}.{I_2}$$ ...... (iii)

and $${I_5} = \int_{3\pi }^{4\pi } {{e^t}({{\sin }^6}at + {{\cos }^6}at)dt} $$

Put $$t = 3\pi  + t$$

$$\therefore$$ $${I_5} = \int_0^\pi  {{e^{3\pi  + t}}({{\sin }^6}at + {{\cos }^6}at)dt} $$

$$ = {e^{3\pi }}.\,{I_2}$$ ...... (iv)

From Eqs. (i), (ii), (iii) and (iv), we get

$${I_1} = {I_2} + {e^\pi }.\,{I_2} + {e^{2\pi }}.\,{I_2} + {e^{3\pi }}.\,{I_2}$$

$$ = (1 + {e^\pi } + {e^{2\pi }} + {e^{3\pi }}){I_2}$$

$$\therefore$$ $$L = {{\int_0^{4\pi } {{e^t}({{\sin }^6}at + {{\cos }^6}at)dt} } \over {\int_0^\pi  {{e^t}({{\sin }^6}at + {{\cos }^6}at)dt} }}$$

$$ = (1 + {e^\pi } + {e^{2\pi }} + {e^{3\pi }})$$

$$ = {{1.\,({e^{4\pi }} - 1)} \over {{e^\pi } - 1}}$$ for $$a \in R$$

</details>

---

### Q409. (JEE MAIN 2014 · medium)

The integral $$\int {\left( {1 + x - {1 \over x}} \right){e^{x + {1 \over x}}}dx} $$ is equal to

A. ![](https://imagex.cdn.examgoal.net/gJy6yRdMicjBmEqPJ/RRJTSL8eNY09zk1rmOA3QEgIt1sTI/uo0qg1IvUmW5mb9GK5pNfz/uploadfile.jpg)
B. ![](https://imagex.cdn.examgoal.net/gcyNYpOANa0mKLruR/RSjpSNvICd9Lsg6sxU0V7FD0rNMmi/qkl2a1qrCwE6sXEnkFS1Bp/uploadfile.jpg)
C. ![](https://gateclass.cdn.examgoal.net/Vr0Zu3a3X1vIGgHzv/yYQIuzwacMH8vGTwCrmF1Y4FuHgaa/wr2jyH6V0lm8gcfeGXBHmN/uploadfile.jpg)
D. ![](https://imagex.cdn.examgoal.net/Oax5cxtWFR3tbWgNm/6ll4096zGdbTUc5cFARqgUDHJILSJ/NnfbIs4Seoyqs6L4uUA24a/uploadfile.jpg)

**Answer:** D

<details><summary>Solution</summary>

Let $$I = \int {\left( {1 + x - {1 \over x}} \right)} {e^{x + {\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle x$}}}}dx$$

$$ = \int {{e^{x + {\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle x$}}}}} dx + \int {\left( {x - {1 \over x}} \right)} {e^{x + {\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle x$}}}}dx$$

$$ = x.{e^{x + {\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle x$}}}} - \int {x\left( {1 - {1 \over {{x^2}}}} \right)} {e^{x+{\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle x$}}}}dx$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, + \int {\left( {x - {1 \over x}} \right)} {e^{x + {\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle x$}}}}dx$$

$$ = x.{e^{x + {1 \over x}}} - \int {\left( {x - {1 \over x}} \right)} {e^{x + {\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle x$}}}}dx$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, + \int {\left( {x - {1 \over x}} \right)} {e^{x + {\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle x$}}}}dx$$

$$ = x{e^{x + {1 \over x}}} + C$$

</details>

---

### Q410. (JEE MAIN 2014 · medium)

The integral $$\int\limits_0^\pi  {\sqrt {1 + 4{{\sin }^2}{x \over 2} - 4\sin {x \over 2}{\mkern 1mu} } } dx$$  equals:

A. $$4\sqrt 3  - 4$$
B. $$4\sqrt 3  - 4 - {\pi  \over 3}$$
C. $$\pi  - 4$$
D. $${{2\pi } \over 3} - 4 - 4\sqrt 3 $$

**Answer:** B

<details><summary>Solution</summary>

Let $$I = \int\limits_0^\pi  {\sqrt {1 + 4{{\sin }^2}{x \over 2} - 4\sin {x \over 2}} } dx$$

$$ = \int\limits_0^\pi  {\left| {2\sin {x \over 2} - 1} \right|} dx$$

$$ = \int\limits_0^{\pi /3} {\left( {1 - 2\sin {x \over 2}} \right)} dx + \int\limits_{\pi /3}^\pi  {\left( {2\sin {x \over 2} - 1} \right)} dx$$

$$\left[ {} \right.$$ As $$\sin {x \over 2} = {1 \over 2} \Rightarrow {x \over 2} = {\pi  \over 6} \Rightarrow x = {\pi  \over 3},$$ $${x \over 2}$$

$$\,\,\,\,\,\,\,\,\,\,\, = {{5\pi } \over 6} \Rightarrow x = {{5\pi } \over 3}$$ $$\left. {} \right]$$

$$ = \left[ {x + 4\cos {x \over 2}} \right]_0^{\pi /3} + \left[ { - 4\cos {x \over 2} - x} \right]_{\pi /3}^\pi $$

$$ = {\pi  \over 3} + 4{{\sqrt 2 } \over 2} - 4 + \left( {0 - \pi  + 4{{\sqrt 3 } \over 2} + {\pi  \over 3}} \right)$$

$$ = 4\sqrt 3  - 4 - {\pi  \over 3}$$

</details>

---

### Q411. (JEE ADVANCED 2014 · medium)

**List - $$I$$**

**P.**$$\,\,\,\,$$ The number of polynomials $$f(x)$$ with non-negative integer coefficients of degree $$ \le 2$$, satisfying $$f(0)=0$$ and $$\int_0^1 {f\left( x \right)dx = 1,} $$ is 

**Q.**$$\,\,\,\,$$ The number of points in the interval $$\left[ { - \sqrt {13} ,\sqrt {13} } \right]$$ 

at which $$f\left( x \right) = \sin \left( {{x^2}} \right) + \cos \left( {{x^2}} \right)$$  attains its maximum value, is 

**R.**$$\,\,\,\,$$ $$\int\limits_{ - 2}^2 {{{3{x^2}} \over {\left( {1 + {e^x}} \right)}}dx} $$ equals

**S.**$$\,\,\,\,$$ $${{\left( {\int\limits_{ - {1 \over 2}}^{{1 \over 2}} {\cos 2x\log \left( {{{1 + x} \over {1 - x}}} \right)dx} } \right)} \over {\left( {\int\limits_0^{{1 \over 2}} {\cos 2x\log \left( {{{1 + x} \over {1 - x}}} \right)dx} } \right)}}$$

**List $$II$$**

**1.**$$\,\,\,\,$$ $$8$$

**2.**$$\,\,\,\,$$ $$2$$

**3.**$$\,\,\,\,$$ $$4$$

**4.**$$\,\,\,\,$$ $$0$$

A. $$P = 3,Q = 2,R = 4,S = 1$$
B. $$P = 2,Q = 3,R = 4,S = 1$$
C. $$P = 3,Q = 2,R = 1,S = 4$$
D. $$P = 2,Q = 3,R = 1,S = 4$$

**Answer:** D

<details><summary>Solution</summary>

(P) Let $$p(x)=a x^2+b x+c$$

Given, $$p(0)=0$$

$$\Rightarrow \quad c=0$$

Also given $$\int_0^1 f(x) d x=1$$

$$\begin{array}{lr}
\Rightarrow & \int_0^1\left(a x^2+b x\right) d x=1 \\
\Rightarrow & {\left[\frac{a x^3}{3}+\frac{b x^2}{2}\right]_0^1=1} \\
\Rightarrow & \frac{a}{3}+\frac{b}{2}=1 \\
\Rightarrow & 2 a+3 b=6
\end{array}$$

Here, $$a$$ and $$b$$ are non negative integer

$$\therefore(a, b)=(3,0),(0,2)$$

Hence, possible equation of $$p(x)$$ are $$3 x^2$$ and $$2 x$$.

So, P Match with 2.

(Q) Given $$f(x)=\sin x^2+\cos x^2$$

Differentiate $$f(x)$$ w.r.t. $$x$$

$$\begin{aligned}
& \Rightarrow f^{\prime}(x)=2 x \cdot \cos x^2-2 x \cdot \sin x^2 \\
& \Rightarrow f^{\prime}(x)=2 x\left(\cos x^2-\sin x^2\right)
\end{aligned}$$

Apply $$f^{\prime}(x)=0$$

$$\begin{aligned}
& \Rightarrow x=0, \tan x^2=1 \\
& \Rightarrow x=0, \pm \sqrt{\frac{\pi}{4}}, \pm \sqrt{\frac{5 \pi}{4}}, \pm \sqrt{\frac{9 \pi}{4}}, \pm \sqrt{\frac{13 \pi}{4}}
\end{aligned}$$

$$\begin{aligned}
& \text { Differentiate } f^{\prime}(x) \text { w.r.t. } x \\
& \Rightarrow f^{\prime \prime}(x)=2\left(\cos x^2-\sin x^2\right) \\
& +2 x\left(-2 x \sin x^2-2 x \cos x^2\right) \\
& \Rightarrow f^{\prime \prime}(x)=2\left(\cos x^2-\sin x^2\right) \\
& -4 x^2\left(\sin x^2+\cos x^2\right) \\
& \Rightarrow f^{\prime \prime}(x)So, $f(x)$ is maximum at four points.
Hence, Q match with 3.
(R) Let $$\mathrm{I}=\int_{-2}^2 \frac{3 x^2}{1+e^x} d x\quad \text{... (i)}$$

Apply the property $$\int_a^b f(x) d x=\int_a^b f(a+b-x) d x$$

$$\begin{aligned}
& \Rightarrow \quad \mathrm{I}=\int_{-2}^2 \frac{3(-x)^2}{1+e^{-x}} d x \\
& \Rightarrow \quad \mathrm{I}=\int_{-2}^2 \frac{3 x^2 e^x}{e^x+1} d x \quad \text{.... (ii)}
\end{aligned}$$

Add equation (i) and (ii)

$$\begin{aligned}
& \Rightarrow \quad 2 \mathrm{I}=\int_{-2}^2 \frac{3 x^2}{e^x+1}\left[1+e^x\right] d x \\
& \Rightarrow \quad \mathrm{I}=\frac{3}{2} \int_{-2}^2 x^2 \cdot d x \\
& \Rightarrow \quad \mathrm{I}=\frac{3}{2}\left[\frac{x^3}{3}\right]_{-2}^2 \\
& \Rightarrow \quad \mathrm{I}=16
\end{aligned}$$

(S) We know the property

$$\int_{-a}^a f(x) d x=\left\{\begin{array}{l}
2 \int_0^a f(x) d x, \text { when } f(x) \text { is } \\
\text { an even function } \\
0, \text { when } f(x) \text { is an odd function }
\end{array}\right.$$

$$\begin{aligned}
& \text { Let } g(x)=\cos x \cdot \log \left(\frac{1+x}{1-x}\right) \\
& \Rightarrow g(-x)=\cos (-x) \log \left(\frac{1-x}{1+x}\right) \\
& \Rightarrow g(-x)=\cos x \cdot \log \left(\frac{1+x}{1-x}\right)^{-1} \\
& \Rightarrow g(-x)=-\cos x \cdot \log \left(\frac{1+x}{1-x}\right)
\end{aligned}$$

$$\Rightarrow g(-x)=-g(x)$$

Hence, $$g(x)$$ is an odd function

So, $$\int_{\frac{-1}{2}}^{\frac{1}{2}} \cos x \cdot \log \left(\frac{1+x}{1-x}\right) d x=0$$

$$\Rightarrow \frac{\frac{\int_{-1}^2}{\frac{1}{2}} \cos x \cdot \log \left(\frac{1+x}{1-x}\right) d x}{\int_0^{\frac{1}{2}} \cos x \cdot \log \left(\frac{1+x}{1-x}\right) d x}=0$$

Hence, $$S$$ match with 4.

Hint:

(i) Recall the property

$$\int_a^b f(x) d x=\int_a^b f(a+b-x) d x$$

(ii) Recall the property

$$
\int_{-a}^a f(x) d x=\left\{\begin{array}{l}
2 \int_0^a f(x) d x, \text { when } f(x) \text { is an even function}\\
0, \text { when } f(x) \text { is an oden function }
\end{array}\right.$$

(iii) At the point of local maxima, first derivative of the function is zero and second derivative of the function is negative.

</details>

---

### Q412. (JEE ADVANCED 2014 · hard)

Given that for each $$a \in \left( {0,1} \right),\,\,\,\mathop {\lim }\limits_{h \to {0^ + }} \,\int\limits_h^{1 - h} {{t^{ - a}}{{\left( {1 - t} \right)}^{a - 1}}dt} $$ exists. Let this limit be $$g(a).$$ In addition, it is given that the function $$g(a)$$ is differentiable on $$(0,1).$$
The value of $$g'\left( {{1 \over 2}} \right)$$ is

A. $${\pi  \over 2}$$
B. $$\pi $$
C. $$-{\pi  \over 2}$$
D. $$0$$

**Answer:** D

<details><summary>Solution</summary>

Given, $$g(a)=\lim _\limits{h \rightarrow 0^{+}} \int_h^{1-h} t^{-a}(1-t)^{a-1} d t$$ is differentiable for all $$a \in(0,1)$$.

$$\therefore \quad g^{\prime}\left(\frac{1}{2}\right)=\lim _\limits{\beta \rightarrow 0} \frac{g\left(\frac{1}{2}+\beta\right)-g\left(\frac{1}{2}\right)}{\beta}$$

$$\begin{aligned}
& \therefore g^{\prime}\left(\frac{1}{2}\right)=\lim _{\beta \rightarrow 0} \frac{g\left(\frac{1}{2}+\beta\right)-g\left(\frac{1}{2}\right)}{\beta} \\
& \Rightarrow g^{\prime}\left(\frac{1}{2}\right)=\lim _{\beta \rightarrow 0} \frac{1}{\beta} \\
& {\left[\lim _{h \rightarrow 0^{+}} \int_h^{1-h}\left(t^{-\left(\frac{1}{2}+\beta\right)}(1-t)^{\frac{1}{2}+\beta-1}-t^{\frac{-1}{2}}(1-t)^{\frac{-1}{2}}\right) d t\right]}
\end{aligned}$$

$$\begin{aligned}
\Rightarrow g^{\prime} & \left(\frac{1}{2}\right)=\lim _{h \rightarrow 0^{+}} \\
& {\left[\int_h^{1-h} t^{\frac{-1}{2}}(1-t)^{\frac{-1}{2}} \cdot\left(\lim _{\beta \rightarrow 0} \frac{t^{-\beta} \cdot(1-t)^\beta-1}{\beta}\right)\right] }
\end{aligned}$$

$$\begin{aligned}
\Rightarrow g^{\prime}\left(\frac{1}{2}\right) & =\lim _{h \rightarrow 0^{+}} \\
& {\left[\int_h^{1-h} t^{\frac{-1}{2}}(1-t)^{\frac{-1}{2}} d t\left(\lim _{\beta \rightarrow 0} \frac{\left(\frac{1-t}{t}\right)^\beta-1}{\beta}\right)\right] }
\end{aligned}$$

$$\Rightarrow g^{\prime}\left(\frac{1}{2}\right)=\lim _\limits{h \rightarrow 0} \int_h^{1-h} t^{\frac{-1}{2}}(1-t)^{\frac{-1}{2}} d t \log _e\left(\frac{1-t}{t}\right) \quad \text{... (i)}$$

Apply the property $$\int_a^b f(x) d x=\int_a^b f(a+b-x) d x$$

$$\begin{aligned}
& \Rightarrow g^{\prime}\left(\frac{1}{2}\right)=\lim _{h \rightarrow 0} \int_h^{1-h}(1-t)^{\frac{-1}{2}} t^{\frac{-1}{2}} d t \cdot \log _e\left(\frac{t}{1-t}\right) \\
& \Rightarrow g^{\prime}\left(\frac{1}{2}\right)=\lim _{h \rightarrow 0} \int_h^{1-h} t^{\frac{-1}{2}} \cdot(1-t)^{\frac{-1}{2}} d t \cdot \log _e\left(\frac{1-t}{t}\right)^{-1} \\
& \Rightarrow g^{\prime}\left(\frac{1}{2}\right)=-\lim _{h \rightarrow 0} \int_h^{1-h} t^{\frac{-1}{2}}(1-t)^{\frac{-1}{2}} d t \cdot \log _e\left(\frac{1-t}{t}\right) \\
& \Rightarrow g^{\prime}\left(\frac{1}{2}\right)=-g^{\prime}\left(\frac{1}{2}\right)\\
\begin{aligned}
& \Rightarrow 2 g^{\prime}\left(\frac{1}{2}\right)=0 \\
& \Rightarrow g^{\prime}\left(\frac{1}{2}\right)=0
\end{aligned}
\end{aligned}$$

Hint:

(i) If $$f(x)$$ is differentiable at $$x=a$$, then

$$f^{\prime}(a)=\lim _{\beta \rightarrow 0} \frac{f(a+\beta)-f(a)}{\beta}$$

(ii) $$\lim _\limits{x \rightarrow 0} \frac{a^x-1}{x}=\ln a$$

(iii) Recall the property

$$\int_a^b f(x) d x=\int_a^b f(a+b-x) d x$$

</details>

---

### Q413. (JEE ADVANCED 2014 · hard)

Given that for each $$a \in \left( {0,1} \right),\,\,\,\mathop {\lim }\limits_{h \to {0^ + }} \,\int\limits_h^{1 - h} {{t^{ - a}}{{\left( {1 - t} \right)}^{a - 1}}dt} $$ exists. Let this limit be $$g(a).$$ In addition, it is given that the function $$g(a)$$ is differentiable on $$(0,1).$$
The value of $$g\left( {{1 \over 2}} \right)$$ is

A. $$\pi $$
B. $$2\pi $$
C. $${\pi  \over 2}$$
D. $${\pi  \over 4}$$

**Answer:** A

<details><summary>Solution</summary>

Given, $$g(a)=\lim _\limits{h \rightarrow 0^{+}} \int_h^{1-h} t^{-a}(1-t)^{a-1} d t$$ is differentiable for $$a \in(0,1)$$.

$$\begin{aligned}
& \Rightarrow g\left(\frac{1}{2}\right)=\lim _{h \rightarrow 0^{+}} \int_h^{1-h} t^{\frac{-1}{2}}(1-t)^{\frac{-1}{2}} d t \\
& \Rightarrow g\left(\frac{1}{2}\right)=\lim _{h \rightarrow 0^{+}} \int_h^{1-h} \frac{1}{\sqrt{t-t^2}} d t \\
& \Rightarrow g\left(\frac{1}{2}\right)=\lim _{h \rightarrow 0^{+}} \int_h^{1-h} \frac{d t}{\sqrt{\left(\frac{1}{2}\right)^2-\left[t^2-2 \cdot \frac{1}{2} t+\left(\frac{1}{2}\right)^2\right]}} \\
& \Rightarrow g\left(\frac{1}{2}\right)=\lim _{h \rightarrow 0^{+}}^{1-h} \frac{d t}{\sqrt{\left(\frac{1}{2}\right)^2-\left(t-\frac{1}{2}\right)^2}} \\
& \Rightarrow g\left(\frac{1}{2}\right)=\lim _{h \rightarrow 0^{+}}\left[\sin ^{-1}\left(\frac{\left(t-\frac{1}{2}\right)}{\frac{1}{2}}\right)\right]_h^{1-h} \\
& \Rightarrow g\left(\frac{1}{2}\right)=\lim _{h \rightarrow 0^{+}}[\sin (1-2 h)-\sin (2 h-1)] \\
& \Rightarrow g\left(\frac{1}{2}\right)=\frac{\pi}{2}-\left(-\frac{\pi}{2}\right)=\pi
\end{aligned}$$

Hint:

(i) For the integral of $$\int \frac{d x}{\sqrt{a x^2+b x+c}}$$, Convert $$a x^2+b x+c$$ into perfect square like $$a x^2+b x+c=a\left[\left(x+\frac{b}{2 a}\right)^2 \pm \lambda^2\right]$$.

(ii) $$\int \frac{d x}{\sqrt{a^2-x^2}}=\sin ^{-1} \frac{x}{a}+C$$

</details>

---

### Q414. (JEE ADVANCED 2014 · medium)

The following integral $$\int\limits_{{\pi  \over 4}}^{{\pi  \over 2}} {{{\left( {2\cos ec\,\,x} \right)}^{17}}dx} $$ is equal to

A. $$\int\limits_0^{\log \left( {1 + \sqrt 2 } \right)} {2{{\left( {{e^u} + {e^{ - u}}} \right)}^{16}}\,du} $$
B. $$\int\limits_0^{\log \left( {1 + \sqrt 2 } \right)} {{{\left( {{e^u} + {e^{ - u}}} \right)}^{17}}\,du} $$
C. $$\int\limits_0^{\log \left( {1 + \sqrt 2 } \right)} {{{\left( {{e^u} - {e^{ - u}}} \right)}^{17}}\,du} $$
D. $$\int\limits_0^{\log \left( {1 + \sqrt 2 } \right)} {2{{\left( {{e^u} - {e^{ - u}}} \right)}^{16}}\,du} $$

**Answer:** A

<details><summary>Solution</summary>

$$\text { Let } \mathrm{I}=\int_{\frac{\pi}{4}}^{\frac{\pi}{2}}(2 \operatorname{cosec} x)^{17} \cdot d x \quad \text{... (i)}$$

Let, $$\operatorname{cosec} x+\cot x=e^u\quad \text{... (ii)}$$

We know that $$\quad \operatorname{cosec}^2 x-\cot ^2 x=1$$

$$\begin{aligned}
\Rightarrow \quad& (\operatorname{cosec} x+\cot x)(\operatorname{cosec} x-\cot x) =1 \\
\Rightarrow \quad& e^u(\operatorname{cosec} x-\cot x) =1 \\
\Rightarrow \quad& \operatorname{cosec} x-\cot x =e^{-u} \quad \text{... (iii)}
\end{aligned}$$

From equation (ii) and (iii)

$$\begin{array}{rlrl}
\Rightarrow & 2 \cot x =e^{+u}-e^{-u}  \quad \text{... (iv)}\\
\text { And } & 2 \operatorname{cosec} x =e^u+e^{-u} \quad \text{... (v)}
\end{array}$$

Differentiate the equation $$(v)$$ w.r.t. $$x$$

$$\begin{array}{llrl}
\Rightarrow & -2 \operatorname{cosec} x \cdot \cot x =\left(e^u-e^{-u}\right) \frac{d u}{d x} \\
 \Rightarrow & -\left(e^u+e^{-u}\right) \cdot\left(\frac{e^u-e^{-u}}{2}\right)  =\left(e^u-e^{-u}\right) \frac{d u}{d x} \\
\Rightarrow & d x =-\frac{2 d u}{e^u+e^{-u}}
\end{array}$$

Now, the equation (i) can be written as

$$\begin{aligned}
& \Rightarrow \mathrm{I}=\int_{\ln (\sqrt{2}+1)}^{\ln (1+0)}\left(e^u+e^{-u}\right)^{17}\left(-\frac{2 d u}{e^u+e^{-u}}\right) \\
& \Rightarrow \mathrm{I}=-\int_{\ln (\sqrt{2}+1)}^0 2\left(e^u+e^{-u}\right)^{16} d u \\
& \Rightarrow \mathrm{I}=\int_0^{\ln (\sqrt{2}+1)} 2\left(e^u+e^{-u}\right)^{16} d u
\end{aligned}$$

Hint:

(i) Recall $$\operatorname{cosec}^2 x-\cot ^2 x=1$$

(ii) If $$\operatorname{cosec} x+\cot x=e^u$$, then $$\operatorname{cosec} x-\cot x=e^{-u}, 2 \operatorname{cosec} x=e^u+e^{-u}, 2 \cot x=e^u-e^{-u}$$.

</details>

---

### Q415. (JEE ADVANCED 2014 · medium)

The value of $$\int\limits_0^1 {4{x^3}\left\{ {{{{d^2}} \over {d{x^2}}}{{\left( {1 - {x^2}} \right)}^5}} \right\}dx} $$ is


**Answer:** 2

<details><summary>Solution</summary>

$\int\limits_0^1 \underbrace{4 x^3}_{\mathrm{I}} \underbrace{\frac{d^2}{d x^2}\left(1-x^2\right)^5}_{\mathrm{II}} d x$

Integrating by parts:

$$
I=4 x^3\left[\frac{d}{d x}\left(1-x^2\right)^5\right]_0^1-\int\limits_0^1 12 x^2 \frac{d}{d x}\left(1-x^2\right)^5 d x
$$

$\begin{aligned} & =4 x^3\left[5\left(1-x^2\right)^4(-2 x)\right]_0^1-12\left[\left[x^2\left(1-x^2\right)^5\right]_0^1-\int\limits_0^1 2 x\left(1-x^2\right)^5 d x\right. \\\\ & =0-0+12 \int\limits_0^1 2 x\left(1-x^2\right)^5 d x\end{aligned}$

Now, putting $1-x^2=t$, we get $-2 x d r=d t$. Therefore,

$$
I=-12 \int\limits_1^0 t^5 d t
$$

$\begin{aligned} & \text { When } x=0, t=1 . \\\\ & \text { When } x=1, t=0 .\end{aligned}$

$I=12 \times \int\limits_0^1 t^5 d t=12 \times\left[\frac{t^6}{6}\right]_0^1=12 \times \frac{1}{6}=2$

</details>

---

### Q416. (JEE ADVANCED 2014 · medium)

Let $$f:\left( {0,\infty } \right) \to R$$ be given by $$f\left( x \right) $$= $$\int\limits_{{1 \over x}}^x {{{{e^{ - \left( {t + {1 \over t}} \right)}}} \over t}} dt$$. Then

A. $$f(x)$$ is monotonically increasing on $$\left[ {1,\infty } \right)$$
B. $$f(x)$$ is monotonically decreasing on $$(0,1)$$
C. $$f(x)$$ $$ + f\left( {{1 \over x}} \right) = 0$$, for all $$x \in \left( {0,\infty } \right)$$
D. $$f\left( {{2^x}} \right)$$ is an odd function of $$x$$ on $$R$$

**Answer:** A

<details><summary>Solution</summary>

Given, $$f\left( x \right) $$= $$\int\limits_{{1 \over x}}^x {{{{e^{ - \left( {t + {1 \over t}} \right)}}} \over t}} dt$$

Therefore, $\frac{d}{d x} f(x)=\frac{e^{-\left(x+\frac{1}{x}\right)}}{x} \frac{d}{d x} (x)-\frac{e^{-\left(\frac{1}{x}+x\right)}}{1 / x} \times \frac{d}{d x}\left(\frac{1}{x}\right)$

$$
\begin{aligned}
& =\frac{e^{-\left(x+\frac{1}{x}\right)}}{x}+x e^{-\left(x+\frac{1}{x}\right)} \times\left(-\frac{1}{x^2}\right) \\\\
& =\frac{e^{-\left(x+\frac{1}{x}\right)}}{x}+\frac{1}{x} e^{-\left(x+\frac{1}{x}\right)} \\\\
& =\frac{2 e^{-\left(x+\frac{1}{x}\right)}}{x}>0
\end{aligned}
$$

As, $ f^{\prime}(x)>0, \forall x \in(0, \infty)$

$\therefore f(x)$ is monotonically increasing on $(0, \infty)$.

$\Rightarrow$ options (a) is correct and (b) is wrong.

Now, 

$\begin{aligned} f(x)+f\left(\frac{1}{x}\right) & =\int\limits_{1 / x}^x \frac{e^{-\left(t+\frac{1}{t}\right)}}{t} d t+\int\limits_x^{\frac{1}{x}} \frac{e^{-\left(t+\frac{1}{t}\right)}}{t} d t \\\\ & =\int\limits_{1 / x}^{1 / x} \frac{e^{-\left(t+\frac{1}{t}\right)}}{t} d t=0\end{aligned}$

Now, let

$$
\begin{aligned}
g(x) & =f\left(2^x\right)=\int\limits_{2^{-x}}^{2^x} \frac{e^{-\left(t+\frac{1}{t}\right)}}{t} d t \\\\
g(-x) & =f\left(2^{-x}\right) \\\\
& =\int\limits_{2^x}^{2^{-x}} \frac{e^{-\left(t+\frac{1}{t}\right)}}{t} d t \\\\
& =-g(x)
\end{aligned}
$$

$\therefore f\left(2^x\right)$ is an odd function.

</details>

---

### Q417. (JEE ADVANCED 2014 · medium)

Let a $$\in$$ R and f : R $$\to$$ R be given by f(x) = x^{5} $$-$$ 5x + a. Then,

A. f(x) has three real roots , if a > 4
B. f(x) has only one real root, if a > 4
C. f(x) has three real roots, if a < $$-$$4
D. f(x) has three real roots, if $$-$$4 < a < 4

**Answer:** B

<details><summary>Solution</summary>

In the equation $$f(x) = {x^5} - 5x + a$$, there are different polynomials depending on the parameter a. Now, for the roots of each of these, in general, f(x) = 0.

That is, $$a = 5x - {x^5} = x(5 - {x^5})$$

Hence, the parameter a is a function of x. That is,

$$a(x) = x(5 - {x^5})$$

Now, $$a'(x) = 5 - 5{x^4}$$

Therefore, extrema occurs at a'(x) = 0

That is, when x^{4} = 1 or x = 1 and x  = $$-$$1 (only real roots considered)

Here, $$a''(x) =  - 20{x^3}$$

$$a''(1)  0$$ (minimum)

Hence, the maximum value is

a(1) = 4

The minimum value is

a($$-$$1) = $$-$$4

Hence, when $$-$$4  4, there is only one x for which f(x) = 0 ...... (2)

Hence, from statements (1) and (2), we can conclude that options (B) and (D) are correct.

</details>

---

### Q418. (JEE MAIN 2013 · medium)

If $$\int {f\left( x \right)dx = \psi \left( x \right),} $$ then $$\int {{x^5}f\left( {{x^3}} \right)dx} $$ is equal to

A. $${1 \over 3}\left[ {{x^3}\psi \left( {{x^3}} \right) - \int {{x^2}\psi \left( {{x^3}} \right)dx} } \right] + C$$
B. $${1 \over 3}{x^3}\psi \left( {{x^3}} \right) - 3\int {{x^3}\psi \left( {{x^3}} \right)dx}  + C$$
C. $${1 \over 3}{x^3}\psi \left( {{x^3}} \right) - \int {{x^2}\psi \left( {{x^3}} \right)dx}  + C$$
D. $${1 \over 3}\left[ {{x^3}\psi \left( {{x^3}} \right) - \int {{x^3}\psi \left( {{x^3}} \right)dx} } \right] + C$$

**Answer:** C

<details><summary>Solution</summary>

Let $$\int {f\left( x \right)dx = \psi \left( x \right)} $$

Let $$I = \int {{x^5}} f\left( {{x^3}} \right)dx$$

put $${x^3} = t \Rightarrow 3{x^2}dx = dt$$

$$I = {1 \over 3}\int {3.{x^2}} .{x^3}.f\left( {{x^3}} \right).dx$$

$$ = {1 \over 3}\int {tf} \left( t \right)dt$$

$$ = {1 \over 3}\left[ {t\int {f\left( t \right)dt - \int {f\left( t \right)dt} } } \right]$$

$$ = {1 \over 3}\left[ {t\psi \left( t \right) - \int {\psi \left( t \right)dt} } \right]$$

$$ = {1 \over 3}\left[ {{x^3}\psi \left( {{x^3}} \right) - 3\int {{x^2}\psi \left( {{x^3}} \right)dx} } \right] + C$$

$$ = {1 \over 3}{x^3}\psi \left( {{x^3}} \right) - \int {{x^2}} \psi \left( {{x^3}} \right)dx + C$$

</details>

---

### Q419. (JEE MAIN 2013 · medium)

**Statement-1 :** The value of the integral 

$$\int\limits_{\pi /6}^{\pi /3} {{{dx} \over {1 + \sqrt {\tan \,x} }}} $$ is equal to $$\pi /6$$
**Statement-2 :** $$\int\limits_a^b {f\left( x \right)} dx = \int\limits_a^b {f\left( {a + b - x} \right)} dx.$$

A. Statement-1 is true, Statement-2 is true; Statement-2 is a correct explanation for Statement-1.
B. Statement-1 is true, Statement-2 is true; Statement-2 is not a correct explanation for Statement-1.
C. Statement- 1 is true; Statement-2 is False.
D. Statement-1 is false; Statement-2 is true.

**Answer:** D

<details><summary>Solution</summary>

Let $$I = \int\limits_{\pi /6}^{\pi /3} {{{dx} \over {1 + \sqrt {\tan \,x} }}} $$

$$ = \int\limits_{\pi /6}^{\pi /3} {{{dx} \over {\sqrt {\tan \left( {{\pi  \over 2} - x} \right)} }}} $$

$$ = \int\limits_{\pi /6}^{\pi /3} {{{\sqrt {\tan \,x} \,dx} \over {1 + \sqrt {\tan \,x} }}} \,\,\,\,\,\,\,\,\,\,\,\,...\left( i \right)$$

Also, Given, 

$$I$$ $$ = \int\limits_{\pi /6}^{\pi /3} {{{\sqrt {\tan \,x} \,dx} \over {1 + \sqrt {\tan \,x} }}} \,\,\,\,\,\,\,\,\,\,\,\,...\left( {ii} \right)$$

By adding $$(1)$$ and $$(2),$$ we get 

$$2I = \int\limits_{\pi /6}^{\pi /3} {dx} $$

$$ \Rightarrow I = {1 \over 2}\left[ {{\pi  \over 3} - {\pi  \over 6}} \right]$$

$$ = {\pi  \over {12}},$$ statements -$$1$$ is false

$$\int\limits_a^b {f\left( x \right)dx = \int\limits_a^b {f\left( {a + b - x} \right)dx} } $$ 

It is fundamental property.

</details>

---

### Q420. (JEE ADVANCED 2013 · medium)

Let $$f$$ $$:\,\,\left[ {{1 \over 2},1} \right] \to R$$ (the set of all real number) be a positive, 

non-constant and differentiable function such that 

$$f'\left( x \right) < 2f\left( x \right)$$ and $$f\left( {{1 \over 2}} \right) = 1.$$  Then the value of $$\int\limits_{1/2}^1 {f\left( x \right)} \,dx$$ lies in the interval

A. $$\left( {2e - 1,2e} \right)$$
B. $$\left( {e - 1,\,2e - 1} \right)$$
C. $$\left( {{{e - 1} \over 2},e - 1} \right)$$
D. $$\left( {0,{{e - 1} \over 2}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

Given, $$f(x)$$ be a positive, non-constant and differentiable function and $$f\left(\frac{1}{2}\right)=1$$.

Also given $$f^{\prime}(x)$$\Rightarrow f^{\prime}(x)-2 f(x)Multiply both side by $$e^{-2 x}$$

$$\begin{aligned}
& \Rightarrow e^{-2 x} f^{\prime}(x)-2 e^{-2 x} f(x)Let $$g(x)=e^{-2 x} f(x) \forall x \in\left[\frac{1}{2}, 1\right]$$

$$\Rightarrow d(g(x))Hence, $$g(x)$$ is a decreasing function in the Given, domain $$x \in\left[\frac{1}{2}, 1\right]$$

$$\begin{aligned}
& \because \quad g(x)Hints:

$$\Rightarrow$$ (i) if $$f(x)$$ is a decreasing function for $$x \in[a, b]$$, then $$f(b) (ii) Recall that $$e^{-2 x} f^{\prime}(x)-2 e^{-2 x} f(x)=d\left(e^{-2 x} f(x)\right)$$

</details>

---

### Q421. (JEE MAIN 2012 · medium)

If the $$\int {{{5\tan x} \over {\tan x - 2}}dx = x + a\,\ln \,\left| {\sin x - 2\cos x} \right| + k,} $$ then $$a$$ is 

equal to :

A. $$-1$$
B. $$-2$$
C. $$1$$
D. $$2$$

**Answer:** D

<details><summary>Solution</summary>

$$\int {{{5\tan x} \over {\tan x - 2}}} dx$$

$$ = \int {{{5{{\sin x} \over {\cos x}}} \over {{{\sin x} \over {\cos x}} - 2}}} \,dx$$

$$ = \int {\left( {{{5\sin x} \over {\cos x}} \times {{\cos x} \over {\sin x - 2\cos x}}} \right)} \,dx$$

$$ = \int {{{5\,\sin \,x\,dx} \over {\sin x - 2\,\cos x}}} $$

$$ = \int {\left( {{{4\sin x + \sin x + 2\cos x - 2\cos x} \over {\sin x - 2\cos x}}} \right)} \,dx$$

$$ = \int {{{\left( {\sin x - 2\cos x} \right) + \left( {4\sin x + 2\cos x} \right)} \over {\sin x - 2\cos x}}} \,dx$$

$$ = \int {{{\left( {\sin x - 2\cos x} \right) + 2\left( {\cos x + 2\sin x} \right)} \over {\left( {\sin x - 2\cos x} \right)}}} \,dx$$

$$ = \int {{{\sin x - 2\cos x} \over {\sin x - 2\cos x}}dx + 2\int {\left( {{{\cos x + 2\sin x} \over {\sin x - 2\cos x}}} \right)} } \,dx$$

$$ = \int {dx + 2\int {{{\cos x + 2\sin x} \over {\sin x - 2\cos \,x}}} } \,dx$$

$$ = {I_1} + {I_2}$$ where $${I_1} = \int {dx} $$ and 

$${I_2} = 2\int {{{\cos x + 2\sin x} \over {\sin x - 2\cos x}}\,dx} $$

Put $$\sin x - 2\cos x = t$$

$$ \Rightarrow \left( {\cos x + 2\sin x} \right)dx = dt$$

$$\therefore$$ $${I_2} = 2\int {{{dt} \over t}}  = 2\ln \,t + C$$

$$ = 2\,\ln \left( {\sin \,x - 2\cos \,x} \right) + C$$

Hence, $${I_1} + {I_2}$$

$$ = \int {dx + 2\ln \left( {\sin x - 2\cos x} \right) + c} $$

$$ = x + 2\ln \left| {\left( {\sin x - 2\cos x} \right)} \right| + k$$

$$ \Rightarrow a = 2$$

</details>

---

### Q422. (JEE MAIN 2012 · medium)

If $$g\left( x \right) = \int\limits_0^x {\cos 4t\,dt,} $$ then $$g\left( {x + \pi } \right)$$ equals

A. $${{g\left( x \right)} \over {8\left( \pi  \right)}}$$
B. $$g\left( x \right) + g\left( \pi  \right)$$
C. $$g\left( x \right) - g\left( \pi  \right)$$
D. $$g\left( x \right) . g\left( \pi  \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$\left( {b,c} \right)g\left( {x + \pi } \right) = \int\limits_0^{x + \pi } {\cos \,4t\,dt} $$

$$ = \int\limits_0^\pi  {\cos 4tdt + \int\limits_\pi ^{\pi  + x} {\cos 4t\,dt} } $$ 

$$ = g\left( \pi  \right) + \int\limits_0^x {\cos \,4t\,dt} $$ 

Putting $$t = \pi  + y$$ in second integral, we get 

$$\int\limits_x^{\pi  + x} {\cos \,4t\,dt = \int\limits_0^\pi  {\cos \,4t\,dt} } $$

$$ = g\left( \pi  \right) + g\left( x \right) = g\left( x \right) - g\left( \pi  \right)$$

$$\therefore$$ $$\left. {g\left( \pi  \right) = 0} \right)$$

</details>

---

### Q423. (JEE ADVANCED 2012 · medium)

The integral $\int \frac{\sec ^2 x}{(\sec x+\tan x)^{9 / 2}} d x$ equals (for some arbitrary constant $$K$$)

A. $-\frac{1}{(\sec x+\tan x)^{11 / 2}}\left\{\frac{1}{11}-\frac{1}{7}(\sec x+\tan x)^2\right\}+K$
B. $\frac{1}{(\sec x+\tan x)^{11 / 2}}\left\{\frac{1}{11}-\frac{1}{7}(\sec x+\tan x)^2\right\}+K$
C. $-\frac{1}{(\sec x+\tan x)^{11 / 2}}\left\{\frac{1}{11}+\frac{1}{7}(\sec x+\tan x)^2\right\}+K$
D. $\frac{1}{(\sec x+\tan x)^{11 / 2}}\left\{\frac{1}{11}+\frac{1}{7}(\sec x+\tan x)^2\right\}+K$

**Answer:** C

<details><summary>Solution</summary>

We have

$$
I=\int \frac{\sec ^2 x}{(\sec x+\tan x)^{9 / 2}} d x
$$

Let $\sec x+\tan x=t $

$\Rightarrow \sec x-\tan x=1 / t$.

$$ \Rightarrow $$ $\frac{1}{2}\left(t+\frac{1}{t}\right)=\sec x$

Now, $\left(\sec x \tan x+\sec ^2 x\right) d x=d t$

$$ \Rightarrow $$ $\sec x(\sec x+\tan x) d x=d t$

$$ \Rightarrow $$ $\sec x d x=\frac{d t}{t} $

$ I  =\frac{1}{2} \int \frac{\left(t+\frac{1}{t}\right)}{t^{9 / 2}} \frac{d t}{t}$

$=\frac{1}{2} \int\left(t^{-9 / 2}+t^{-13 / 2}\right) d t $

$ =\frac{1}{2}\left[\frac{t^{-\frac{9}{2}+1}}{-\frac{9}{2}+1}+\frac{t^{-\frac{13}{2}+1}}{-\frac{13}{2}+1}\right] $

$=\frac{1}{2}\left[\frac{t^{-7 / 2}}{-\frac{7}{2}}+\frac{t^{-11 / 2}}{-\frac{11}{2}}\right]$

$=-\frac{1}{7} t^{-7 / 2}-\frac{1}{11} t^{-11 / 2}$

$=-\frac{1}{7} \frac{1}{t^{7 / 2}}-\frac{1}{11} \frac{1}{t^{11 / 2}}$

$=-\frac{1}{t^{11 / 2}}\left(\frac{1}{11}+\frac{t^2}{7}\right)$

$=-\frac{1}{(\sec x+\tan x)^{11 / 2}}\left\{\frac{1}{11}+\frac{1}{7}(\sec x+\tan x)^2\right\}+K$

</details>

---

### Q424. (JEE ADVANCED 2012 · medium)

The value of the integral $$\int\limits_{ - \pi /2}^{\pi /2} {\left( {{x^2} + 1n{{\pi  + x} \over {\pi  - x}}} \right)\cos xdx} $$ is

A. $$0$$
B. $${{{\pi ^2}} \over 2} - 4$$
C. $${{{\pi ^2}} \over 2} + 4$$
D. $${{{\pi ^2}} \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

We know the property

$$\begin{aligned}
& \int_{-a}^a f(x) d x \\
& =\left\{\begin{array}{cc}
2 \int_0^a f(x) d x, & \text { when } f(x) \text { is an even function } \\
0, & \text { when } f(x) \text { is an odd function }
\end{array}\right.
\end{aligned}$$

Let, $$\mathrm{I}=\int_{\frac{-\pi}{2}}^{\frac{\pi}{2}}\left(x^2+\ln \left(\frac{\pi+x}{\pi-x}\right)\right) \cos x \cdot d x$$

$$\Rightarrow \mathrm{I}=\int_{\frac{-\pi}{2}}^{\frac{\pi}{2}} x^2 \cdot \cos x d x+\int_{\frac{-\pi}{2}}^{\frac{\pi}{2}} \cos x \cdot \ln \left(\frac{\pi+x}{\pi-x}\right) d x$$

Here, $$x^2 \cos x$$ is an even function and $$\cos x \cdot \ln \left(\frac{\pi+x}{\pi-x}\right)$$ is an odd function.

$$\begin{aligned}
& \therefore \mathrm{I}=2 \int_0^{\frac{\pi}{2}} x^2 \cos x d x+0 \\
& \Rightarrow \mathrm{I}=2\left[\left(\sin x \cdot x^2\right)_0^{\frac{\pi}{2}}-\int_0^{\frac{\pi}{2}} 2 x \sin x \cdot d x\right] \\
& \Rightarrow \mathrm{I}=\frac{\pi^2}{2}-4 \int_0^{\frac{\pi}{2}} x \sin x \cdot d x \\
& \Rightarrow \mathrm{I}=\frac{\pi^2}{2}-4\left[(x(-\cos x))_0^{\frac{\pi}{2}}-\int_0^{\frac{\pi}{2}} 1 \cdot(-\cos x) d x\right] \\
& \Rightarrow \mathrm{I}=\frac{\pi^2}{2}-4 \int_0^{\frac{\pi}{2}} \cos x d x \\
& \Rightarrow \mathrm{I}=\frac{\pi^2}{2}-4[\sin x]_0^{\frac{\pi}{2}} \\
& \Rightarrow \mathrm{I}=\frac{\pi^2}{2}-4
\end{aligned}$$

</details>

---

### Q425. (JEE MAIN 2011 · hard)

The value of $$\int\limits_0^1 {{{8\log \left( {1 + x} \right)} \over {1 + {x^2}}}} dx$$ is

A. $${\pi  \over 8}\log 2$$
B. $${\pi  \over 2}\log 2$$
C. $$\log 2$$
D. $$\pi \log 2$$

**Answer:** D

<details><summary>Solution</summary>

$$I = \int\limits_0^1 {{{8\log \left( {1 + x} \right)} \over {1 + {x^2}}}} dx$$

put $$x = \tan \,\theta ,$$ 

$$\therefore$$ $${{dx} \over {d\theta }} = {\sec ^2}\theta  \Rightarrow dx = {\sec ^2}\theta d\theta $$

$$\therefore$$ $$I = 8\int\limits_0^{\pi /4} {{{\log \left( {1 + \tan \theta } \right)} \over {1 + {{\tan }^2}\theta }}} .{\sec ^2}\theta d\theta $$

$$I = 8\int\limits_0^{\pi /4} {\log \left( {1 + \tan \theta } \right)} d\theta \,...\left( i \right)$$

$$ = 8\int\limits_0^{\pi /4} {\log \left[ {1 + \tan \left( {{\pi  \over 4} - \theta } \right)} \right]} d\theta $$

$$ = 8\int\limits_0^{\pi /4} {\log \left[ {1 + {{1 - \tan \theta } \over {1 + \tan \theta }}} \right]} d\theta $$

$$ = 8\int\limits_0^{\pi /4} {\log \left[ {{2 \over {1 + \tan \theta }}} \right]} d\theta $$

$$ = 8\int\limits_0^{\pi /4} {\left[ {\log 2 - \log \left( {1 + \tan \theta } \right)} \right]d\theta } $$

$$I = 8.\left( {\log 2} \right)\left[ x \right]_0^{\pi /4} - 8$$

$$\,\,\,\,\,\,\,\,\,\int\limits_0^{\pi /4} {\log \left( {1 + \tan \theta } \right)} d\theta $$

$$I = 8.{\pi  \over 4}.\log 2 - I$$ $$\left[ {} \right.$$ From equation $$(i)$$ $$\left. {} \right]$$

$$ \Rightarrow 2I = 2\pi \log 2,$$

$$\therefore$$ $$I = \pi \log 2$$

</details>

---

### Q426. (JEE ADVANCED 2011 · medium)

The value of $$\,\int\limits_{\sqrt {\ell n2} }^{\sqrt {\ell n3} } {{{x\sin {x^2}} \over {\sin {x^2} + \sin \left( {\ell n6 - {x^2}} \right)}}\,dx} $$  is

A. $${1 \over 4}\,\ell n{3 \over 2}$$
B. $$\,{1 \over 2}\,\ell n{3 \over 2}$$
C. $$\ell n{3 \over 2}$$
D. $$\,\,{1 \over 6}\,\ell n{3 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$${x^2} = t \Rightarrow 2x\,dx = dt$$

$$I = {1 \over 2}\int\limits_{\ln 2}^{\ln 3} {{{\sin t} \over {\sin t + \sin (\ln 6 - t)}}dt} $$ and $$I = {1 \over 2}\int\limits_{\ln 2}^{\ln 3} {{{\sin (\ln 6 - t)} \over {\sin (\ln 6 - t) + \sin t}}dt} $$

$$2I = {1 \over 2}\int\limits_{\ln 2}^{\ln 3} {1dt \Rightarrow I = {1 \over 4}\ln {3 \over 2}} $$.

</details>

---

### Q427. (JEE MAIN 2010 · medium)

Let $$p(x)$$ be a function defined on $$R$$ such that $$p'(x)=p'(1-x),$$ for all $$x \in \left[ {0,1} \right],p\left( 0 \right) = 1$$ and $$p(1)=41.$$ Then $$\int\limits_0^1 {p\left( x \right)dx} $$ equals :

A. $$21$$
B. $$41$$
C. $$42$$
D. $$\sqrt {41} $$

**Answer:** A

<details><summary>Solution</summary>

$$p'\left( x \right) = p'\left( {1 - x} \right)$$

$$ \Rightarrow p\left( x \right) =  - p\left( {1 - x} \right) + c$$

at  $$x=0$$ 

$$p\left( 0 \right) =  - p\left( 1 \right) + c \Rightarrow 42 = c$$

Now, $$p\left( x \right) =  - p\left( {1 - x} \right) + 42$$

$$ \Rightarrow p\left( x \right) + p\left( {1 - x} \right) = 42$$

$$ \Rightarrow I = \int\limits_0^1 {p\left( x \right)dx\,\,\,\,\,\,\,\,\,\,...\left( i \right)} $$

$$ \Rightarrow I = \int\limits_0^1 {p\left( {1 - x} \right)} dx\,\,\,\,\,\,...\left( {ii} \right)$$ 

on adding $$(i)$$ and $$(ii),$$ 

$$\,\,\,\,\,\,\,\,\,\,\,$$$$2I = \int\limits_0^1 {\left( {42} \right)dx \Rightarrow I = 21} $$

</details>

---

### Q428. (JEE ADVANCED 2010 · medium)

The value of $$\mathop {\lim }\limits_{x \to 0} {1 \over {{x^3}}}\int\limits_0^x {{{t\ln \left( {1 + t} \right)} \over {{t^4} + 4}}} dt$$ is

A. $$0$$
B. $${1 \over 12}$$
C. $${1 \over 24}$$
D. $${1 \over 64}$$

**Answer:** B

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {1 \over {{x^3}}}\int_0^x {{{t\log (1 + t)} \over {4 + {t^4}}}dt} $$

Using L' Hospital's rule,

$$ = \mathop {\lim }\limits_{x \to 0} {{{{x\log (1 + x)} \over {4 + {x^4}}}} \over {3{x^2}}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{\log (1 + x)} \over {3x}}\,.\,{1 \over {4 + {x^4}}}$$

$$ = {1 \over 3}\,.\,{1 \over 4} = {1 \over {12}}$$ [using, $$\mathop {\lim }\limits_{x \to 0} {{\log (1 + x)} \over x} = 1$$]

</details>

---

### Q429. (JEE ADVANCED 2010 · hard)

The value of $$\int\limits_0^1 {{{{x^4}{{\left( {1 - x} \right)}^4}} \over {1 + {x^2}}}dx} $$ is (are)

A. $${{22} \over 7} - \pi $$
B. $${2 \over {105}}$$
C. $$0$$
D. $${{71} \over {15}} - {{3\pi } \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$\int\limits_0^1 {{{{x^4}{{(1 - x)}^4}} \over {1 + {x^2}}}dx = \int\limits_0^1 {{{{x^4}{{\{ (1 + {x^2}) - 2x\} }^2}} \over {1 + {x^2}}}dx} } $$

$$ = \int\limits_0^1 {{x^4}{{{{(1 + {x^2})}^2} - 4x(1 + {x^2}) + 4{x^2}} \over {1 + {x^2}}}dx} $$

$$ = \int\limits_0^1 {{x^4}\left[ {1 + {x^2} - 4x + {{4\{ 1 + {x^2} - 1\} } \over {1 + {x^2}}}} \right]dx} $$

$$ = \int\limits_0^1 {{x^4}\left[ {1 + {x^2} - 4x + 4 - {4 \over {1 + {x^2}}}} \right]dx} $$

$$ = \int\limits_0^1 {\left[ {{x^6} - 4{x^5} + 5{x^4} - 4{{{x^4} - 1 + 1} \over {1 + {x^2}}}} \right]dx} $$

$$ = \int\limits_0^1 {({x^6} - 4{x^5} + 5{x^4} - 4{x^2} + 4)dx - 4\int\limits_0^1 {{{dx} \over {1 + {x^2}}}} } $$

$$ = \left[ {{{{x^7}} \over 7} - {{2{x^6}} \over 3} + {x^5} - {{4{x^3}} \over 3} + 4x} \right]_0^1 - 4[{\tan ^{ - 1}}x]_0^1$$

$$ = \left[ {{1 \over 7} - {2 \over 3} + 1 - {4 \over 3} + 4} \right] - \pi  = {{22} \over 7} - \pi $$

</details>

---

### Q430. (JEE ADVANCED 2010 · medium)

Let $$f$$ be a real-valued function defined on the interval $$(-1, 1)$$ such that 

$${e^{ - x}}f\left( x \right) = 2 + \int\limits_0^x {\sqrt {{t^4} + 1} \,\,dt,} $$ for all $$x \in \left( { - 1,1} \right)$$, 

and let $${f^{ - 1}}$$ be the inverse function of $$f$$. Then $$\left( {{f^{ - 1}}} \right)'\left( 2 \right)$$ is equal to

A. $$1$$
B. $${{1 \over 3}}$$
C. $${{1 \over 2}}$$
D. $${{1 \over e}}$$

**Answer:** B

<details><summary>Solution</summary>

We have,

$${e^{ - x}}f(x) = 2 + \int\limits_0^x {\sqrt {{t^4} + 1} \,dt\,x \in ( - 1,1)} $$

On differentiating w.r.t. x, we get

$${e^{ - x}}(f'(x) - f(x)) = \sqrt {{x^4} + 1} $$

$$ \Rightarrow f'(x) = f(x) + \sqrt {{x^4} + 1} \,{e^x}$$

$$\because$$ $${f^{ - 1}}$$ is the inverse of f

$$\therefore$$ $${f^{ - 1}}(f(x)) = x$$

$$ \Rightarrow {f^{ - 1'}}(f(x))f'(x) = 1$$

$$ \Rightarrow {f^{ - 1'}}(f(x)) = {1 \over {f'(x)}}$$

$$ \Rightarrow {f^{ - 1'}}(f(x)) = {1 \over {f(x) + \sqrt {{x^4} + 1} \,{e^x}}}$$

At $$x = 0$$, $$f(x) = 2$$

$${f^{ - 1'}}(2) = {1 \over {2 + 1}} = {1 \over 3}$$

</details>

---

### Q431. (JEE ADVANCED 2010 · medium)

For any real number $$x,$$ let $$\left[ x \right]$$ denote the largest integer less than or equal to $$x.$$ Let $$f$$ be a real valued function defined on the interval $$\left[ { - 10,10} \right]$$ by
$$$f\left( x \right) = \left\{ {\matrix{
   {x - \left[ x \right]} & {if\left[ x \right]is\,odd,}  \cr 
   {1 + \left[ x \right] - x} & {if\left[ x \right]is\,even}  \cr 

 } } \right.$$$
Then the value of $${{{\pi ^2}} \over {10}}\int\limits_{ - 10}^{10} {f\left( x \right)\cos \,\pi x\,dx} $$ is


**Answer:** 4

<details><summary>Solution</summary>

Case 1 :

Let $$0 \le x < 1$$

then $$\left[ x \right] = 0$$, which is even

$$\therefore$$ $$f(x) = 1 + \left[ x \right] - x$$

$$ = 1 + 0 - x$$

$$ = 1 - x$$

Case 2 :

Let $$1 \le x < 2$$

then $$\left[ x \right] = 1$$, which is odd

$$\therefore$$ $$f(x) = x - \left[ x \right]$$

$$ = x - 1$$

Case 3 :

Let $$2 \le x < 3$$

then $$\left[ x \right] = 2$$, which is even

$$\therefore$$ $$f(x) = 1 + \left[ x \right] - x$$

$$ = 1 + 2 - x$$

$$ = 3 - x$$

Case 4 :

Let $$3 \le x < 4$$

then $$\left[ x \right] = 3$$, which is odd

$$\therefore$$ $$f(x) = x - \left[ x \right]$$

$$ = x - 3$$

$$\therefore$$ $$f(x) = \left\{ {\matrix{
   {1 - x} & ; & {0 \le x < 1}  \cr 
   {x - 1} & ; & {1 \le x < 2}  \cr 
   {3 - x} & ; & {2 \le x < 3}  \cr 
   {x - 3} & ; & {3 \le x < 4}  \cr 

 } } \right.$$

![](https://app-content.cdn.examgoal.net/image/1l79fc2ri/bc49e861-7a20-4168-b847-928ce9f0304f/283cb1e0-24aa-11ed-8d2e-5f0df5271c2d/file-1l79fc2rj.png)

$$\therefore$$ $$f(x)$$ is periodic and period of $$f(x) = 2$$

And period of $$\cos \pi x = {{2\pi } \over \pi } = 2$$

$$\therefore$$ Period of $$f(x)\cos \pi x = 2$$

Now,

$$I = {{{\pi ^2}} \over {10}}\int_{ - 10}^{10} {f(x)\cos \pi x\,dx} $$

$$ = {{{\pi ^2}} \over {10}}\int_{ - 10}^{ - 10 + 10 \times 2} {f(x)\cos \pi x\,dx} $$

$$ = {{{\pi ^2}} \over {10}}\int_0^{10 \times 2} {f(x)\cos \pi x\,dx} $$

$$ = {{{\pi ^2}} \over {10}} \times 10\int_0^2 {f(x)\cos \pi x\,dx} $$

$$ = {\pi ^2}\int_0^2 {f(x)\cos \pi x\,dx} $$

$$\therefore$$ $$I = {\pi ^2}\left[ {\int_0^1 {f(x)\cos \pi x\,dx + \int_1^2 {f(x)\cos \pi x\,dx} } } \right]$$

$$ = {\pi ^2}\left[ {\int_0^1 {(1 - x)\cos \pi x\,dx + \int_1^2 {(x - 1)\cos \pi x\,dx} } } \right]$$

$$ = {\pi ^2}\left[ {\int_0^1 {\cos \pi x\,dx - \int_0^1 {x\cos \pi x\,dx + \int_1^2 {x\cos \pi x\,dx - \int_1^2 {\cos \pi x\,dx} } } } } \right]$$

$$ = {\pi ^2}\left[ {{1 \over \pi }\left[ {\sin \pi x} \right]_0^1 - \int_0^1 {x\cos \pi x\,dx + \int_1^2 {x\cos \pi x\,dx - {1 \over \pi }\left[ {\sin \pi x} \right]_1^2} } } \right]$$

$$ = {\pi ^2}\left[ {0 - \int_0^1 {x\cos \pi x\,dx + \int_1^2 {x\cos \pi x\,dx - 0} } } \right]$$

$$ = {\pi ^2}\left[ { - \left[ {x{{\sin \pi x} \over \pi } + {1 \over {{\pi ^2}}}\cos \pi x} \right]_0^1 + \left[ {x{{\sin \pi x} \over \pi } + {1 \over {{\pi ^2}}}\cos \pi x} \right]_1^2} \right]$$

$$\left[ {\mathrm{As}\,\int {x\cos \pi x\,dx = x\,.\,\int {\cos \pi x - \int {\left( {1\,.\,{{\sin \pi x} \over \pi }} \right)dx = x\,.\,{{\sin \pi x} \over \pi } + {1 \over {{\pi ^2}}}\cos \pi x + c} } } } \right]$$

$$ = {\pi ^2}\left[ { - \left[ {\left( {1\,.\,{{\sin \pi } \over \pi } + {1 \over {{\pi ^2}}}\,.\,\cos \pi } \right) - \left( {0 + {1 \over {{\pi ^2}}}\,.\,\cos 0} \right)} \right] + \left[ {\left( {2\,.\,{{\sin 2\pi } \over \pi } + {1 \over {{\pi ^2}}}\cos 2\pi } \right) - \left( {1\,.\,{{\sin \pi } \over \pi } + {1 \over {{\pi ^2}}}\cos \pi } \right)} \right]} \right]$$

$$ = {\pi ^2}\left[ { - \left\{ {\left( { - {1 \over {{\pi ^2}}}} \right) - \left( {{1 \over {{\pi ^2}}}} \right)} \right\} + \left( {\left( { + {1 \over {{\pi ^2}}}} \right) - \left( { - {1 \over {{\pi ^2}}}} \right)} \right.} \right]$$

$$ = {\pi ^2}\left[ { - \left( { - {2 \over {{\pi ^2}}}} \right) + {2 \over {{\pi ^2}}}} \right]$$

$$ = {\pi ^2}\left[ {{2 \over {{\pi ^2}}} + {2 \over {{\pi ^2}}}} \right]$$

$$ = {\pi ^2} \times {4 \over {{\pi ^2}}}$$

$$ = 4$$

</details>

---

### Q432. (JEE MAIN 2009 · medium)

$$\int\limits_0^\pi  {\left[ {\cot x} \right]dx,} $$ where $$\left[ . \right]$$ denotes the greatest integer function, is equal to:

A. $$1$$
B. $$-1$$
C. $$ - {\pi  \over 2}$$
D. $$  {\pi  \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

Let $$I = \int_0^\pi  {\left[ {\cot x} \right]dx\,\,\,\,\,\,...\left( 1 \right)} $$

$$ = \int_0^\pi  {\left[ {\cot \left( {\pi  - x} \right)} \right]} dx$$

$$ = \int_0^\pi  {\left[ { - \cot x} \right]dx\,\,\,\,\,\,...\left( 2 \right)} $$

Adding two values of $$I$$ in $$e{q^n}s\left( 1 \right)\,\,\& \,\,\left( 2 \right),$$ 

We get $$2I = \int_0^\pi  {\left( {\left[ {\cot x} \right] + \left[ { - \cot x} \right]} \right)dx} $$

$$ = \int_0^\pi  {\left( { - 1} \right)dx} $$

$$\left[ {} \right.$$ As $$\left[ x \right] + \left[ { - x} \right] =  - 1,\,\,if\,\,$$ $$x \notin z$$ 

and $$\left[ x \right] + \left[ { - x} \right] = 0,\,\,if\,\,x \in z$$ $$\left. {} \right]$$

$$ = \left[ { - x} \right]_0^\pi  =  - \pi  \Rightarrow I =  - {\pi  \over 2}$$

</details>

---

### Q433. (JEE ADVANCED 2009 · easy)

Let $$f:R \to R$$ be a continuous function which satisfies $$f(x) = \int\limits_0^x {f(t)dt} $$. Then, the value of $$f(\ln 5)$$ is ____________.


**Answer:** 0 

<details><summary>Solution</summary>

We have $$f(x) = \int\limits_0^x {f(t)dt \Rightarrow f(0) = 0} $$

Also, $$f'(x) = f(x),x > 0$$. Therefore, $$f(x) = k,x > 0$$

Hence, $$f(0) = 0$$ and $$f(x)$$ is continuous,

$$f(x) = 0\forall x > 0$$

Since $$f(\ln 5) = 0$$.

</details>

---

### Q434. (JEE ADVANCED 2009 · medium)

If $${I_n} = \int\limits_{ - \pi }^\pi  {{{\sin nx} \over {(1 + {\pi ^x})\sin x}}dx,n = 0,1,2,} $$ .... then

A. $${I_n} = {I_{n + 2}}$$
B. $$\sum\limits_{m = 1}^{10} {{I_{2m + 1}}}  = 10\pi $$
C. $$\sum\limits_{m = 1}^{10} {{I_{2m}}}  = 0$$
D. $${I_n} = {I_{n + 1}}$$

**Answer:** A

<details><summary>Solution</summary>

(A) We have the integral

$${I_n} = \int\limits_{ - \pi }^\pi  {{{\sin nx} \over {(1 + {\pi ^x})\sin x}}dx} $$

$$ = \int\limits_0^\pi  {\left( {{{\sin nx} \over {(1 + {\pi ^x})\sin x}} + {{{\pi ^x}\sin nx} \over {(1 + {\pi ^x})\sin x}}} \right)dx = \int\limits_0^\pi  {{{\sin nx} \over {\sin x}}} } $$

Now, $${I_{n + 2}} - {I_n} = \int\limits_0^\pi  {{{\sin (n + 2)x - \sin nx} \over {\sin x}}dx} $$

(B) Since $${I_3} = {I_5} = \,...\, = {I_{21}}$$, we have

$$\sum\limits_{m = 1}^{10} {{I_{2m + 1}} = 10{I_3} = 10\int\limits_0^\pi  {{{\sin 3x} \over {\sin x}}dx = 10\int\limits_0^\pi  {(3 - 4{{\sin }^2}x)dx} } } $$

$$ = 10[3x - 2x + \sin 2x]_0^\pi  = 2\pi $$

(C) Since $${I_2} = {I_4} = \,...\, = {I_{20}}$$, we have

$$\sum\limits_{m = 1}^{10} {{I_{2m}} = 10\int\limits_0^\pi  {{{\sin 2x} \over {\sin x}}dx = 20[\sin x]_0^\pi  = 0} } $$

</details>

---

### Q435. (JEE MAIN 2008 · medium)

The value of $$\sqrt 2 \int {{{\sin xdx} \over {\sin \left( {x - {\pi  \over 4}} \right)}}} $$ is

A. $$\,x + \log \,\left| {\,\cos \left( {x - {\pi  \over 4}} \right)\,} \right| + c$$
B. $$\,x - \log \,\left| {\,\sin \left( {x - {\pi  \over 4}} \right)\,} \right| + c$$
C. $$\,x + \log \,\left| {\,\sin \left( {x - {\pi  \over 4}} \right)\,} \right| + c$$
D. $$\,x - \log \,\left| {\,\cos \left( {x - {\pi  \over 4}} \right)\,} \right| + c$$

**Answer:** C

<details><summary>Solution</summary>

Let $$I = \sqrt 2 \int {{{\sin \,xdx} \over {\sin \left( {x - {\pi  \over 4}} \right)}}} $$

Put $$x - {\pi  \over 4} = t$$

$$ \Rightarrow dx = dt$$

$$ \Rightarrow I = \sqrt 2 \int {{{\sin \left( {t + {\pi  \over 4}} \right)} \over {\sin \,t}}} dt$$

$$\,\,\,\,\,\,\,\,\,\,\,\, = {{\sqrt 2 } \over {\sqrt 2 }}\int {\left( {{{\sin t + \cos t} \over {\sin t}}} \right)} \,\,dt$$

$$ \Rightarrow I = \int {\left( {1 + \cot \,t} \right)} dt$$

$$\,\,\,\,\,\,\,\,\,\,\,\, = t + \log \left| {\sin t} \right| + {c_1}$$

$$ = x - {\pi  \over 4} + \log \left| {\sin \left( {x - {\pi  \over 4}} \right)} \right| + {c_1}$$

$$ = x + \log \left| {\sin \left( {x - {\pi  \over 4}} \right)} \right| + c$$

$$\left( \, \right.$$ where $${c = {c_1} - {\pi  \over 4}}$$ $$\left. \, \right)$$

</details>

---

### Q436. (JEE ADVANCED 2008 · medium)

Let $$I = \int {{{{e^x}} \over {{e^{4x}} + {e^{2x}} + 1}}dx,\,\,J = \int {{{{e^{ - x}}} \over {{e^{ - 4x}} + {e^{ - 2x}} + 1}}dx.} } $$ Then 

for an arbitrary constant $$C$$, the value of $$J -I$$ equals :

A. $${1 \over 2}\log \left( {{{{e^{4x}} - {e^{2x}} + 1} \over {{e^{4x}} + {e^{2x}} + 1}}} \right) + C$$
B. $${1 \over 2}\log \left( {{{{e^{2x}} + {e^x} + 1} \over {{e^{2x}} - {e^x} + 1}}} \right) + C$$
C. $${1 \over 2}\log \left( {{{{e^{2x}} - {e^x} + 1} \over {{e^{2x}} + {e^x} + 1}}} \right) + C$$
D. $${1 \over 2}\log \left( {{{{e^{4x}} + {e^{2x}} + 1} \over {{e^{4x}} - {e^{2x}} + 1}}} \right) + C$$

**Answer:** C

<details><summary>Solution</summary>

Given,

$$I = \int {{{{e^x}} \over {{e^{4x}} + {e^{2x}} + 1}}dx} $$

$$J = \int {{{{e^{ - x}}} \over {{e^{ - 4x}} + {e^{ - 2x}} + 1}}dx = \int {{{{e^{3x}}} \over {{e^{4x}} + {e^{2x}} + 1}}dx} } $$

$$\therefore$$ $$J - I = \int {{{{e^x}({e^{2x}} - 1)} \over {{e^{4x}} + {e^{2x}} + 1}}dx} $$

Let $${e^x} = t \Rightarrow {e^x}dx = dt$$

$$\therefore$$ $$J - I = \int {{{{t^2} - 1} \over {{t^4} + {t^2} + 1}}dt} $$

$$ = \int {{{1 - {1 \over {{t^2}}}} \over {{t^2} + 1 + {1 \over {{t^2}}}}}dt} $$

Let, $$t + {1 \over t} = u \Rightarrow \left( {1 - {1 \over {{t^2}}}} \right)dt = du$$

$$J - I = \int {{{du} \over {{u^2} - 1}} = {1 \over 2}\log \left| {{{u - 1} \over {u + 1}}} \right| + C} $$

$$ = {1 \over 2}\log \left| {{{{{{t^2} + 1} \over t} - 1} \over {{{{t^2} + 1} \over t} + 1}}} \right| + C$$

$$ = {1 \over 2}\log \left| {{{{e^{2x}} - {e^x} + 1} \over {{e^{2x}} + {e^x} + 1}}} \right| + C$$

</details>

---

### Q437. (JEE ADVANCED 2008 · medium)

Let $$g\left( x \right) = \int\limits_0^{{e^x}} {{{f'\left( t \right)} \over {1 + {t^2}}}} \,dt.$$ 

Which of the following is true?

A. $$g'(x)$$ is positive on $$\left( { - \infty ,0} \right)$$ and negative on $$\left( {0,\infty } \right)$$
B. $$g'(x)$$ is negative on $$\left( { - \infty ,0} \right)$$ and positive on $$\left( {0,\infty } \right)$$
C. $$g'(x)$$ changes sign on both  $$\left( { - \infty ,0} \right)$$  and $$\left( {0,\infty } \right)$$
D. $$g'(x)$$ does not change sign on $$\left( { - \infty ,0} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Given $$g'(x) = \int\limits_0^{{e^x}} {{{f'(t)dt} \over {1 + {t^2}}}} $$

$$g''(x) = {{dg(x)} \over {d({e^x})}}.\,{{d({e^x})} \over {dx}}$$

$$ = {{f'({e^x})} \over {1 + {e^{2x}}}}\,.\,{e^x}$$

$$ = {{{e^x}} \over {1 + {e^{2x}}}}\,.\,{{2a({e^{2x}} - 1)} \over {{{({e^{2x}} + a{e^x} + 1)}^2}}} > 0$$

when $$x \in (0,\infty )$$

$$g'(x)$$ < 0 when $$x \in ( - \infty ,0)$$

</details>

---

### Q438. (JEE ADVANCED 2008 · hard)

$$\int\limits_{ - 1}^1 {g'\left( x \right)dx = } $$

A. $$2g(-1)$$
B. $$0$$
C. $$-2g(1)$$
D. $$2g(1)$$

**Answer:** D

<details><summary>Solution</summary>

$$y' = {1 \over {3[1 - f{{(x)}^2}]}}$$

Clearly $$f(x)$$ is an odd function then $$g'(x)$$ is an even function

So,

$$\int\limits_{ - 1}^1 {g'(x) = 2\int\limits_0^1 {g'(x)dx} } $$

$$ = 2[g(x)]_0^1 = 2[g(1) - g(0)]$$

$$ = 2g(1)$$

</details>

---

### Q439. (JEE MAIN 2007 · medium)

$$\int {{{dx} \over {\cos x + \sqrt 3 \sin x}}} $$ equals

A. $$\log \,\tan \,\left( {{x \over 2} + {\pi  \over {12}}} \right) + C$$
B. $$\log \,\tan \,\left( {{x \over 2} - {\pi  \over {12}}} \right) + C$$
C. $$\,{1 \over 2}\,\log \,\tan \,\left( {{x \over 2} + {\pi  \over {12}}} \right) + C$$
D. $$\,{1 \over 2}\,\log \,\tan \,\left( {{x \over 2} - {\pi  \over {12}}} \right) + C$$

**Answer:** C

<details><summary>Solution</summary>

$$I = \int {{{dx} \over {\cos x + \sqrt 3 \sin x}}} $$

$$ \Rightarrow I = \int {{{dx} \over {2\left[ {{1 \over 2}\cos x + {{\sqrt 3 } \over 2}\sin x} \right]}}} $$

$$ = {1 \over 2}\int {{{dx} \over {\left[ {\sin {\pi  \over 6}\cos x + \cos {\pi  \over 6}\sin x} \right]}}} $$

$$ = {1 \over 2}.\int {{{dx} \over {\sin \left( {x + {\pi  \over 6}} \right)}}} $$

$$ \Rightarrow I = {1 \over 2}.\int {\cos ec\left( {x + {\pi  \over 6}} \right)dx} $$

But we know that 

$$\int {\cos ec\,x\,dx}  = \log \left| {\left( {\tan x/2} \right)} \right| + C$$

$$\therefore$$ $$I = {1 \over 2}.\log \,\tan \left( {{x \over 2} + {\pi  \over {12}}} \right) + C$$

</details>

---

### Q440. (JEE MAIN 2007 · medium)

Let $$I = \int\limits_0^1 {{{\sin x} \over {\sqrt x }}dx} $$ and $$J = \int\limits_0^1 {{{\cos x} \over {\sqrt x }}dx} .$$ Then which one of the following is true?

A. $$1 > {2 \over 3}$$ and $$J > 2$$
B. $$1 < {2 \over 3}$$ and $$J < 2$$
C. $$1 < {2 \over 3}$$ and $$J > 2$$
D. $$1 > {2 \over 3}$$ and $$J < 2$$

**Answer:** B

<details><summary>Solution</summary>

We know that $${{\sin x} \over x} < 1,$$ for $$x \in \left( {0,1} \right)$$

$$ \Rightarrow {{\sin x} \over {\sqrt x }} < \sqrt x $$ on $$x \in \left( {0,1} \right)$$

$$ \Rightarrow \int\limits_0^1 {{{\sin x} \over {\sqrt x }}dx < \int\limits_0^1 {\sqrt x dx}  = \left[ {{{2{x^{3/2}}} \over 3}} \right]} _0^1$$

$$ \Rightarrow \int\limits_0^1 {{{\sin x} \over {\sqrt x }}} dx < {2 \over 3} \Rightarrow I < {2 \over 3}$$

Also $${{\cos x} \over {\sqrt x }} < {1 \over {\sqrt x }}$$ for $$x \in \left( {0,1} \right)$$

$$ \Rightarrow \int\limits_0^1 {{{\cos x} \over {\sqrt x }}dx < \int\limits_0^1 {{x^{ - 1/2}}dx} } $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\, = \left[ {2\sqrt x } \right]_0^1 = 2$$

$$ \Rightarrow \int\limits_0^1 {{{\cos x} \over {\sqrt x }}dx < 2} $$

$$ \Rightarrow J < 2$$

</details>

---

### Q441. (JEE MAIN 2007 · medium)

Let $$F\left( x \right) = f\left( x \right) + f\left( {{1 \over x}} \right),$$ where $$f\left( x \right) = \int\limits_l^x {{{\log t} \over {1 + t}}dt,} $$ Then $$F(e)$$  equals

A. $$1$$
B. $$2$$
C. $$1/2$$
D. $$0$$

**Answer:** C

<details><summary>Solution</summary>

Given $$f\left( x \right) = f\left( x \right) + f\left( {{1 \over x}} \right),$$ 

where $$f\left( x \right) = \int_1^x {{{\log \,t} \over {1 + t}}} \,dt$$

$$\therefore$$ $$F\left( e \right) = f\left( e \right) + f\left( {{1 \over e}} \right)$$

$$ \Rightarrow F\left( e \right)$$

$$ = \int_1^e {{{\log \,t} \over {1 + t}}dt + \int_1^{1/e} {{{\log t} \over {1 + t}}} } dt\,\,\,....\left( A \right)$$

Now for solving, $$I = \int_1^{1/e} {{{\log t} \over {1 + t}}dt} $$

$$\therefore$$ Put $${1 \over t} = z \Rightarrow  - {1 \over {{t^2}}}dt = dz$$

$$ \Rightarrow dt =  - {{dz} \over {{z^2}}}$$

and limit for $$t = 1 \Rightarrow z = 1$$ and for 

$$t = 1/e \Rightarrow z = e$$

$$\therefore$$ $$I = \int_1^e {{{\log \left( {{1 \over z}} \right)} \over {1 + {1 \over z}}}} \left( { - {{dz} \over {{z^2}}}} \right)$$

$$ = \int_1^e {{{\left( {\log 1 - \log z} \right).z} \over {z + 1}}\left( { - {{dz} \over {{z^2}}}} \right)} $$

$$ = \int_1^e { - {{\log z} \over {\left( {z + 1} \right)}}\left( { - {{dz} \over z}} \right)} $$

[ as $$\log 1 = 0$$ ]

$$ = \int_1^e {{{\log z} \over {z\left( {z + 1} \right)}}} dz$$

$$\therefore$$ $$I = \int_1^e {{{\log \,t} \over {t\left( {t + 1} \right)}}dt} $$

$$\left[ {} \right.$$ By property $$\int_a^b {f\left( t \right)dt} $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$ = \int_a^b {f\left( x \right)dx} $$ $$\left. {} \right]$$

Equation $$(A)$$ becomes 

$$F\left( e \right) = \int_1^e {{{\log t} \over {1 + t}}dt + \int_1^e {{{\log t} \over {t\left( {1 + t} \right)}}} } dt$$

$$ = \int_1^e {{{t.\log t + \log t} \over {t\left( {1 + t} \right)}}} dt$$

$$ = \int_1^e {{{\left( {\log t} \right)\left( {t + 1} \right)} \over {t\left( {1 + t} \right)}}} $$

$$ \Rightarrow F\left( e \right) = \int_1^e {{{\log t} \over t}dt} $$

Let $$\log t = x$$ 

$$\therefore$$ $${1 \over t}dt = dx$$

$$\left[ {} \right.$$ for limit $$t = 1,x = 0$$ 

and $$t = e,x = \log \,e = 1$$ $$\left. {} \right]$$

$$\therefore$$ $$F\left( e \right) = \int_0^1 {x\,dx} $$

$$ \Rightarrow F\left( e \right) = \left[ {{{{x^2}} \over 2}} \right]_0^1$$

$$ \Rightarrow F\left( e \right) = {1 \over 2}$$

</details>

---

### Q442. (JEE MAIN 2007 · medium)

The solution for $$x$$ of the equation $$\int\limits_{\sqrt 2 }^x {{{dt} \over {t\sqrt {{t^2} - 1} }} = {\pi  \over 2}} $$ is

A. $${{\sqrt 3 } \over 2}$$
B. $$2\sqrt 2 $$
C. $$2$$
D. None

**Answer:** D

<details><summary>Solution</summary>

$$\int_{\sqrt 2 }^x {{{dt} \over {t\sqrt {{t^2} - 1} }}}  = {\pi  \over 2}$$ 

$$\therefore$$ $$\left[ {{{\sec }^{ - 1}}t} \right]_{\sqrt 2 }^x = {\pi  \over 2}$$

$$\left[ {} \right.$$ As $$\int {{{dx} \over {x\sqrt {{x^2} - 1} }}}  = {\sec ^{ - 1}}x$$ $$\left. {} \right]$$

$$ \Rightarrow {\sec ^{ - 1}}x - {\sec ^{ - 1}}\sqrt 2  = {\pi  \over 2}$$

$$ \Rightarrow {\sec ^{ - 1}}x - {\pi  \over 4} = {\pi  \over 2}$$

$$ \Rightarrow {\sec ^{ - 1}}x = {\pi  \over 2} + {\pi  \over 4}$$

$$ \Rightarrow {\sec ^{ - 1}}x = {{3\pi } \over 4}$$

$$ \Rightarrow x = \sec {{3\pi } \over 4}$$

$$ \Rightarrow x =  - \sqrt 2 $$

</details>

---

### Q443. (JEE ADVANCED 2007 · medium)

Let $$F(x)$$ be an indefinite integral of $$si{n^2}x.$$ 
**STATEMENT-1:** The function $$F(x)$$ satisfies $$F\left( {x + \pi } \right) = F\left( x \right)$$

 for all real $$x$$. **because**

**STATEMENT-2:** $${\sin ^2}\left( {x + \pi } \right) = {\sin ^2}x$$ for all real $$x$$.

A. Statement-1 is True, Statement-2 is True; Statement-2 is is a correct explanation for Statement-1.
B. Statement-1 is True, Statement-2 is True; Statement-2 is NOT a correct explanation for Statement-1.
C. Statement- 1 is True, Statement-2 is False.
D. Statement-1 is False, Statement-2 is True.

**Answer:** D

---

### Q444. (JEE ADVANCED 2007 · )

Let $$f(x)=\frac{x}{\left(1+x^{n}\right)^{1 / n}}$$ for $$n \geq 2$$ and $$g(x)=\underbrace{(f o f o \ldots . o f)}_{f \text { occurs } n \text { times }}(x)$$. Then $$\int x^{n-2} g(x) d x$$ equals :

A. $$\frac{1}{n(n-1)}\left(1+n x^{n}\right)^{1-\frac{1}{n}}+k$$
B. $$\frac{1}{n(n+1)}\left(1+n x^{n}\right)^{1-\frac{1}{n}}+k$$
C. $$\frac{1}{n(n-1)}\left(1+n x^{n}\right)^{1-\frac{1}{n}}+k$$
D. $$\frac{1}{(n+1)}\left(1+n x^{n}\right)^{1+\frac{1}{n}}+k$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Given, } f(x)=\frac{x}{\left(1+x^{n}\right)^{\frac{1}{n}}} \\
& \therefore f(f(x))=\frac{y}{\left(1+y^{n}\right)^{\frac{1}{n}}} \text {, where } y=\frac{x}{\left(1+x^{n}\right)^{\frac{1}{n}}} \\
& =\frac{x}{\left(1+2 x^{n}\right)^{\frac{1}{n}}}
~~......(\mathrm{i})\end{aligned}$$

Similarly, $$f(f(f(x)))=\frac{x}{\left(1+3 x^{n}\right)^{\frac{1}{n}}}$$ and

$$\begin{aligned}
\frac{(f \circ f \circ f \circ \ldots f)(x)}{n \text { times }} & =g(x)=\frac{x}{\left(1+n x^{n}\right)^{\frac{1}{n}}}~~......(\mathrm{ii}) \\
\int x^{n-2} g(x) d x & =\int \frac{x^{n-1}}{\left(1+n x^{n}\right)^{1 / n}} d x \\
& =\frac{1}{n^{2}} \int n^{2}\left[x^{n-1}\left(1+n x^{n}\right)^{\frac{-1}{n}}\right] d x \\
& =\frac{1}{n^{2}} \cdot \frac{\left(1+n x^{n}\right)^{1-\frac{1}{n}}}{1-\frac{1}{n}}+k \\
& =\frac{\left(1+n x^{n}\right)^{1-\frac{1}{n}}}{n(n-1)}+k
\end{aligned}$$

</details>

---

### Q445. (JEE ADVANCED 2007 · medium)

Match the integrals in **Column $$I$$** with the values in **Column $$II$$** and indicate your answer by darkening the appropriate bubbles in the $$4 \times 4$$ matrix given in the $$ORS$$.
**Column $$I$$**

(A) $$\int\limits_{ - 1}^1 {{{dx} \over {1 + {x^2}}}} $$

(B) $$\int\limits_0^1 {{{dx} \over {\sqrt {1 - {x^2}} }}} $$

(C) $$\int\limits_2^3 {{{dx} \over {1 - {x^2}}}} $$

(D) $$\int\limits_1^2 {{{dx} \over {x\sqrt {{x^2} - 1} }}} $$

**Column $$II$$**

(p) $${1 \over 2}\log \left( {{2 \over 3}} \right)$$

(q) $$2\log \left( {{2 \over 3}} \right)$$

(r) $${{\pi  \over 3}}$$

(s) $${{\pi  \over 2}}$$


**Answer:** $$\left( A \right) - \left( s \right),\left( B \right) - \left( s \right),\left( C \right) - \left( p \right),\left( D \right) - \left( r \right)$$ 

---

### Q446. (JEE ADVANCED 2007 · )

$$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{\int\limits_2^{{{\sec }^2}x} {f(t)\,dt} } \over {{x^2} - {{{\pi ^2}} \over {16}}}}$$ equal

A. $${8 \over \pi }f(2)$$
B. $${2 \over \pi }f(2)$$
C. $${2 \over \pi }f\left( {{1 \over 2}} \right)$$
D. $$4f(2)$$

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to {\pi  \over 4}} {{\int\limits_2^{{{\sec }^2}x} {f(t)\,dt} } \over {{x^2} - {{{\pi ^2}} \over {16}}}}$$ ($${0 \over 0}$$ form)

$$ = \mathop {\lim }\limits_{x \to {\pi  \over 4}} {{f({{\sec }^2}x)2\sec x\sec x\tan x} \over {2x}}$$

(Applying L' Hospital Rule)

$$ = {{2f(2)} \over {{\pi  \over 4}}} = {{8f(2)} \over \pi }$$

</details>

---

### Q447. (JEE ADVANCED 2007 · )

Match the integrals in Column I with the values in Column II.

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
    $$\int\limits_{ - 1}^1 {{{dx} \over {1 + {x^2}}}} $$
    (P)
    $${1 \over 2}\log \left( {{2 \over 3}} \right)$$
  
  
    (B)
    $$\int\limits_0^1 {{{dx} \over {\sqrt {1 + {x^2}} }}} $$
    (Q)
    $$2\log \left( {{2 \over 3}} \right)$$
  
  
    (C)
    $$\int\limits_2^3 {{{dx} \over {1 + {x^2}}}} $$
    (R)
    $${\pi  \over 3}$$
  
  
    (D)
    $$\int\limits_1^2 {{{dx} \over {x\sqrt {{x^2} - 1} }}} $$
    (S)
    $${\pi  \over 2}$$

A. A - s, B - s, C - r, D - p
B. A - s, B - q, C - p, D - r
C. A - s, B - s, C - p, D - r
D. A - s, B - q, C - s, D - r

**Answer:** C

<details><summary>Solution</summary>

(A) $$\int\limits_{ - 1}^1 {{{dx} \over {1 + {x^2}}} = {{\tan }^{ - 1}}x]_{ - 1}^1} $$

$$ = {\tan ^{ - 1}}(1) - {\tan ^{ - 1}}( - 1)$$

$$ = {\pi  \over 4} - \left( { - {\pi  \over 4}} \right)$$

$$ = {{2\pi } \over 4} = {\pi  \over 2}$$

(B) $$\int\limits_0^1 {{{dx} \over {\sqrt {1 - {x^2}} }} = {{\sin }^{ - 1}}x]_0^1} $$

$$ = {\sin ^{ - 1}}(1) - {\sin ^{ - 1}}(0)$$

$$ = {\pi  \over 2} - 0$$

$$ = {\pi  \over 2}$$

(C) $$\int\limits_2^3 {{{dx} \over {1 - {x^2}}} = {1 \over 2}\log \left| {{{1 + x} \over {1 - x}}} \right|} $$

$$ = \left[ {\log \left| {{{1 + 3} \over {1 - 3}}} \right| - \log {{1 + 2} \over {1 - 2}}} \right]$$

$$ = {1 \over 2}\log \left( {{2 \over 3}} \right)$$

(D) $$\int\limits_1^2 {{{dx} \over {x\sqrt {{x^2} - 1} }}[{{\sec }^{ - 1}}x]_1^2} $$

$$ = {\sec ^{ - 1}}2 - {\sec ^{ - 1}}1$$

$$ = {\pi  \over 3} - 0$$

$$ = {\pi  \over 3}$$

</details>

---

### Q448. (JEE MAIN 2006 · medium)

The value of $$\int\limits_1^a {\left[ x \right]} f'\left( x \right)dx,a > 1$$ where $${\left[ x \right]}$$ denotes the greatest integer not exceeding $$x$$ is

A. $$af\left( a \right) - \left\{ {f\left( 1 \right) + f\left( 2 \right) + .............f\left( {\left[ a \right]} \right)} \right\}$$
B. $$\left[ a \right]f\left( a \right) - \left\{ {f\left( 1 \right) + f\left( 2 \right) + ...........f\left( {\left[ a \right]} \right)} \right\}$$
C. $$\left[ a \right]f\left( {\left[ a \right]} \right) - \left\{ {f\left( 1 \right) + f\left( 2 \right) + ...........f\left( a \right)} \right\}$$
D. $$af\left( {\left[ a \right]} \right) - \left\{ {f\left( 1 \right) + f\left( 2 \right) + .............f\left( a \right)} \right\}$$

**Answer:** B

<details><summary>Solution</summary>

Let $$a = k + h$$ where $$k$$ is an integer such that 

$$\left[ a \right] = k$$ and $$0 \le h < 1$$

$$\therefore$$ $$\int\limits_1^a {\left[ x \right]f'\left( x \right)dx = \int\limits_1^2 {1f'\left( x \right)} } \,dx$$

$$\,\,\,\,\,\,\,\,\,\,\,\, + \int\limits_2^3 {2f'\left( x \right)dx + } ....$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\int\limits_{k - 1}^k {\left( {k - 1} \right)dx + \int\limits_k^{k + h} {kf'\left( x \right)} } dx$$

$$\left\{ {f\left( 2 \right) - f\left( 1 \right)} \right\} + 2\left\{ {f\left( 3 \right) - f\left( 2 \right)} \right\}$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$ + 3\left\{ {f\left( 4 \right) - f\left( 3 \right)} \right\} + \,........\,$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$ + \left( {k - 1} \right)\left\{ {f\left( k \right) - f\left( {k - 1} \right)} \right\}$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$ + k\left\{ {f\left( {k + h} \right) - f\left( k \right)} \right\}$$

$$ =  - f\left( 1 \right) - f\left( 2 \right) - f\left( 3 \right).......$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$ - f\left( k \right) + kf\left( {k + h} \right)$$

$$ = \left[ a \right]f\left( a \right) - \left\{ {f\left( 1 \right) + f\left( 2 \right)} \right.$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$\left. { + f\left( 3 \right) + ........f\left( {\left[ a \right]} \right)} \right\}$$

</details>

---

### Q449. (JEE MAIN 2006 · medium)

$$\int\limits_0^\pi  {xf\left( {\sin x} \right)dx} $$   is equal to

A. $$\pi \int\limits_0^\pi  {f\left( {\cos x} \right)dx} $$
B. $$\,\pi \int\limits_0^\pi  {f\left( {sinx} \right)dx} $$
C. $${\pi  \over 2}\int\limits_0^{\pi /2} {f\left( {sinx} \right)dx} $$
D. $$\pi \int\limits_0^{\pi /2} {f\left( {\cos x} \right)dx} $$

**Answer:** D

<details><summary>Solution</summary>

$$I = \int\limits_0^\pi  {xf\left( {\sin \,x} \right)dx} $$

$$ = \int\limits_0^\pi  {\left( {\pi  - x} \right)f\left( {\sin x} \right)dx} $$

$$ = \pi \int\limits_0^\pi  {f\left( {\sin x} \right)dx - 1} $$

$$ \Rightarrow 2I = \pi {\pi  \over 0}f\left( {\sin x} \right)dx$$

$$I = {\pi  \over 2}\int\limits_0^\pi  {f\left( {\sin x} \right)dx} $$

$$ = \pi \int\limits_0^{\pi /2} {f\left( {\sin x} \right)dx} $$

$$ = \pi \int\limits_0^{\pi /2} {f\left( {\cos x} \right)dx} $$

</details>

---

### Q450. (JEE MAIN 2006 · medium)

$$\int\limits_{ - {{3\pi } \over 2}}^{ - {\pi  \over 2}} {\left[ {{{\left( {x + \pi } \right)}^3} + {{\cos }^2}\left( {x + 3\pi } \right)} \right]} dx$$  is equal to

A. $${{{\pi ^4}} \over {32}}$$
B. $${{{\pi ^4}} \over {32}} + {\pi  \over 2}$$
C. $${\pi  \over 2}$$
D. $${\pi  \over 4} - 1$$

**Answer:** C

<details><summary>Solution</summary>

$$I = \int\limits_{ - {{3\pi } \over 2}}^{ - {\pi  \over 2}} {\left[ {{{\left( {x + \pi } \right)}^3} + {{\cos }^2}\left( {x + 3\pi } \right)} \right]} \,dx$$

Put $$x + \pi  = t$$

$$I = \int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {\left( {{t^3} + {{\cos }^2}t} \right)dt} $$

$$ = 2\int\limits_{ - {\pi  \over 2}}^{{\pi  \over 2}} {{{\cos }^2}} tdt$$

$$\left[ {} \right.$$ using the property of even and odd function $$\left. {} \right]$$

$$ = \int\limits_0^{{\pi  \over 2}} {\left( {1 + \cos 2t} \right)} dt = {\pi  \over 2} + 0$$

</details>

---

### Q451. (JEE ADVANCED 2006 · )

$\int \frac{x^2-1}{x^3 \sqrt{2 x^4-2 x^2+1}} d x$ is equal to

A. $\frac{\sqrt{2 x^4-2 x^2+1}}{x^2}+\mathrm{C}$
B. $\frac{\sqrt{2 x^4-2 x^2+1}}{x^3}+\mathrm{C}$
C. $\frac{\sqrt{2 x^4-2 x^2+1}}{x}+\mathrm{C}$
D. $\frac{\sqrt{2 x^4-2 x^2+1}}{2 x^2}+C$

**Answer:** D

<details><summary>Solution</summary>

$$ \int \frac{x^2-1}{x^3 \sqrt{2 x^4-2 x^2+1}} $$

Taking $x^2$ from the expression under root

$$ \begin{aligned} & =\int \frac{x^2-1}{x^5 \sqrt{2-\frac{2}{x^2}+\frac{1}{x^4}}} d x \\ & =\int \frac{\frac{\left(x^2-1\right)}{x^5}}{\sqrt{2-\frac{2}{x^2}+\frac{1}{x^4}}} d x \\ & =\int \frac{\left(\frac{1}{x^3}-\frac{1}{x^5}\right)}{\sqrt{2-\frac{2}{x^2}+\frac{1}{x^4}}} d x \end{aligned} $$

Substitute $2-\frac{2}{x^2}+\frac{1}{x^4}=u$

$$ \begin{aligned} &\text { Differentiating both sides, we have }\\ &\begin{array}{r} \left(0+2 \cdot \frac{2}{x^3}-\frac{4}{x^5}\right) d x=d u \\ \Rightarrow \quad 4\left(\frac{1}{x^2}-\frac{1}{x^5}\right) d x=d u \end{array} \end{aligned} $$

$$ \begin{aligned} &\text { Now, above integral becomes after substitution. }\\ &\begin{aligned} \int \frac{d u}{4 \sqrt{u}} & =\frac{1}{4}\left(\frac{u^{\frac{-1}{2}+1}}{\frac{-1}{2}+1}\right)+\mathrm{C} \\ & =\frac{1}{2} \sqrt{u}+\mathrm{C} \\ & =\frac{1}{2} \sqrt{2-\frac{2}{x^2}+\frac{1}{x^4}}+\mathrm{C} \\ & =\frac{1}{2} \frac{\sqrt{2 x^4-2 x^2+1}}{x^2}+\mathrm{C} \\ & =\frac{\sqrt{2 x^4-2 x^2+1}}{2 x^2}+\mathrm{C} \end{aligned} \end{aligned} $$

</details>

---

### Q452. (JEE ADVANCED 2006 · )

$$ \text { The value of } 5050 \frac{\int_0^1\left(1-x^{50}\right)^{100} d x}{\int_0^{\frac{1}{1}}\left(1-x^{50}\right)^{101} d x} \text { is : } $$


**Answer:** 5051

<details><summary>Solution</summary>

$$ \begin{aligned} \mathrm{I} & =\frac{5050 \int_0^1\left(1-x^{50}\right)^{100} d x}{\int_0^1\left(1-x^{50}\right)^{100} d x} \\ & =5050 \frac{\mathrm{I}_{100}}{\mathrm{I}_{101}}\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(i) \end{aligned} $$

Now, $\mathrm{I}_{101}=\int_0^1\left(1-x^{50}\right)^{101} d x$

Using integration by part

$$ \begin{aligned} & \begin{aligned} = & {\left[\left(1-x^{50}\right)^{101} x\right]_0^1 } \end{aligned}+\int_0^1 101 \times 50\left(1-x^{50)^{100}} x^{49} x d x\right. \\ & =0+5050 \int_0^1 x^{50}\left(1-x^{50)^{100}} d x\right. \\ & =-5050 \int_0^1\left[\left(1-x^{50}\right)-1\right]\left(1-x^{50}\right)^{100} d x \\ & =-5050\left[\int_0^1\left(1-x^{50}\right)^{101} d x-\int_0^1\left(1-x^{50}\right)^{100} d x\right] \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(ii)\end{aligned} $$

Using (ii) in (i), we have

$$ \begin{aligned} \mathrm{I} & =\frac{5050 \mathrm{I}_{100}}{5050 \mathrm{I}_{100}} \times 5051 \\ & =5051 \end{aligned} $$

</details>

---

### Q453. (JEE ADVANCED 2006 · )

If $a_n=\frac{3}{4}-\left(\frac{3}{4}\right)^2+\left(\frac{3}{4}\right)^3+\cdots \cdots(-1)^{n-1}\left(\frac{3}{4}\right)^n$ and $b_n=1-a_n$, then find the minimum natural number $n_0$ such that $b_n>a_n \forall n>n_0$


**Answer:** 6

<details><summary>Solution</summary>

$$ \begin{array}{ll}  & a_n=\frac{3}{4}-\left(\frac{3}{4}\right)^2+\left(\frac{3}{4}\right)^3+\ldots(-1)^{n-1}\left(\frac{3}{4}\right)^n \\ & =\frac{3}{4}\left[\frac{1-\left(\frac{-3}{4}\right)^n}{1+\frac{3}{4}}\right]=\frac{3}{7}\left[1-\left(\frac{-3}{4}\right)^n\right] \\ & b_n>a_n \Rightarrow 2 a_n\frac{-(-3)^n}{2^{2 n}} \\ \Rightarrow & 2^{2 n-1}>-(-3)^{n+1} \end{array} $$

For $n$ to be even, inequality always holds.

For $n$ to be odd, it holds for $n \geq 7$.

Thus minimum natural number

$$ n_0=6 $$

</details>

---

### Q454. (JEE MAIN 2005 · medium)

$$\int {{{\left\{ {{{\left( {\log x - 1} \right)} \over {1 + {{\left( {\log x} \right)}^2}}}} \right\}}^2}\,\,dx} $$ is equal to

A. $${{\log x} \over {{{\left( {\log x} \right)}^2} + 1}} + C$$
B. $${x \over {{x^2} + 1}} + C$$
C. $${{x{e^x}} \over {1 + {x^2}}} + C$$
D. $${x \over {{{\left( {\log x} \right)}^2} + 1}} + C$$

**Answer:** D

<details><summary>Solution</summary>

$$\int {{{{{\left( {\log x - 1} \right)}^2}} \over {{{\left( {1 + {{\left( {\log x} \right)}^2}} \right)}^2}}}} dx$$

$$ = \int {{{1 + {{\left( {\log x} \right)}^2} - 2\log x} \over {{{\left[ {1 + {{\left( {\log x} \right)}^2}} \right]}^2}}}} $$

$$ = \int {\left[ {{1 \over {\left( {1 + {{\left( {\log x} \right)}^2}} \right)}} - {{2\log x} \over {{{\left( {1 + {{\left( {\log x} \right)}^2}} \right)}^2}}}} \right]} dx$$

$$ = \int {\left[ {{{{e^t}} \over {1 + {t^2}}} - {{2t\,{e^t}} \over {{{\left( {1 + {t^2}} \right)}^2}}}} \right]} dt$$ 

put $$\log x = t \Rightarrow dx = {e^t}\,dt$$

$$ = \int {{e^t}} \left[ {{1 \over {1 + {t^2}}} - {{2t} \over {{{\left( {1 + {t^2}} \right)}^2}}}} \right]dt$$

$$\left[ \, \right.$$ which is of the form 

$$\left. {\int {{e^x}\left( {f\left( x \right) + f'\left( x \right)dx} \right)} } \right]$$

$$ = {{{e^t}} \over {1 + {t^2}}} + c = {x \over {1 + {{\left( {\log x} \right)}^2}}} + c$$

</details>

---

### Q455. (JEE MAIN 2005 · medium)

Let   $$f:R \to R$$ be a differentiable function having $$f\left( 2 \right) = 6$$, 

$$f'\left( 2 \right) = \left( {{1 \over {48}}} \right)$$. Then  $$\mathop {\lim }\limits_{x \to 2} \int\limits_6^{f\left( x \right)} {{{4{t^3}} \over {x - 2}}dt} $$ equals :

A. $$24$$
B. $$36$$
C. $$12$$
D. $$18$$

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 2} \int\limits_6^{f\left( x \right)} {{{4{t^3}} \over {x - 2}}} dt$$

$$ = \mathop {\lim }\limits_{x \to 0} {{\int\limits_6^{f\left( x \right)} {4{t^3}dt} } \over {x - 2}}$$

This limit resembles a derivative because the fraction has the form $0/0$ as $x \to 2$ since both the numerator (integral from $6$ to $f(x)$) and the denominator ($x - 2$) are zero when $x = 2$.

Applying $$L'$$ Hospital rule

$$\mathop {\lim }\limits_{x \to 2} {{\left[ {4f{{\left( x \right)}^3}f'\left( x \right)} \right]} \over 1}$$

$$ = 4{\left( {f\left( 2 \right)} \right)^3}f'\left( 2 \right)$$

$$ = 4 \times {6^3} \times {1 \over {48}} = 18$$

</details>

---

### Q456. (JEE MAIN 2005 · medium)

If $${I_1} = \int\limits_0^1 {{2^{{x^2}}}dx,{I_2} = \int\limits_0^1 {{2^{{x^3}}}dx,\,{I_3} = \int\limits_1^2 {{2^{{x^2}}}dx} } } $$ and $${I_4} = \int\limits_1^2 {{2^{{x^3}}}dx} $$ then

A. $${I_2} > {I_1}$$
B. $${I_1} > {I_2}$$
C. $${I_3} = {I_4}$$
D. $${I_3} > {I_4}$$

**Answer:** B

<details><summary>Solution</summary>

$${I_1} = \int\limits_0^1 {{2^{{x^2}}}} dx,\,{I_2} = \int\limits_0^1 {{2^{{x^3}}}} dx,$$

$$ = {I_3} = \int\limits_0^1 {{2^{{x^2}}}} dx,\,$$

$${I_4} = \int\limits_0^1 {{2^{{x^3}}}} dx\,\,$$

$$\forall 0 < x < 1,\,{x^2} > {x^3}$$

$$ \Rightarrow \int\limits_0^1 {{2^{{x^2}}}} \,dx > \int\limits_0^1 {{2^{{x^3}}}} dx$$

and $$\int\limits_1^2 {{2^{{x^3}}}dx}  > \int\limits_1^2 {{2^{{x^2}}}dx} $$

$$ \Rightarrow {I_1} > {I_2}$$ and $${I_4} > {I_3}$$

</details>

---

### Q457. (JEE MAIN 2005 · medium)

The value of $$\int\limits_{ - \pi }^\pi  {{{{{\cos }^2}} \over {1 + {a^x}}}dx,\,\,a > 0,} $$  is

A. $$a\,\pi $$
B. $${\pi  \over 2}$$
C. $${\pi  \over a}$$
D. $${2\pi }$$

**Answer:** B

<details><summary>Solution</summary>

Let $$I = \int\limits_{ - \pi }^\pi  {{{{{\cos }^2}x} \over {1 + {a^x}}}} dx\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

$$ = \int\limits_{ - \pi }^\pi  {{{{{\cos }^2}\left( { - x} \right)} \over {1 + {a^{ - x}}}}} dx$$

$$\left[ \, \right.$$ Using $$\int\limits_a^b {f\left( x \right)} dx = \int\limits_a^b {f\left( {a + b - x} \right)dx} $$ $$\left. \, \right]$$

$$ = \int\limits_{ - \pi }^\pi  {{{{{\cos }^2}x} \over {1 + {\alpha ^x}}}} dx\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 2 \right)$$

Adding equations $$(1)$$ and $$(2)$$ we get

$$2I = \int\limits_{ - \pi }^\pi  {{{\cos }^2}} x\left( {{{1 + {a^x}} \over {1 + {a^x}}}} \right)dx$$

$$ = \int\limits_{ - \pi }^\pi  {{{\cos }^2}} x\,dx$$

$$ = 2\int\limits_0^\pi  {{{\cos }^2}} x\,dx$$

$$ = 2 \times 2\int\limits_0^{{\pi  \over 2}} {{{\cos }^2}} x\,dx$$

$$ = 4\int\limits_0^{{\pi  \over 2}} {{{\sin }^2}} x\,dx$$

$$ \Rightarrow I = 2\int\limits_0^{{\pi  \over 2}} {{{\sin }^2}} \,x\,dx$$ 

$$ = 2\int\limits_0^{{\pi  \over 2}} {\left( {1 - {{\cos }^2}x\,dx} \right)} $$

$$ \Rightarrow I\,\, = 2\int\limits_0^{{\pi  \over 2}} {dx - 2\int\limits_0^{{\pi  \over 2}} {{{\cos }^2}} } \,x\,dx$$

$$ \Rightarrow I + I = 2\left( {{\pi  \over 2}} \right) = \pi $$

$$ \Rightarrow I = {\pi  \over 2}$$

</details>

---

### Q458. (JEE MAIN 2005 · medium)

The value of integral, $$\int\limits_3^6 {{{\sqrt x } \over {\sqrt {9 - x}  + \sqrt x }}} dx $$  is

A. $${1 \over 2}$$
B. $${3 \over 2}$$
C. $$2$$
D. $$1$$

**Answer:** B

<details><summary>Solution</summary>

$$I = \int\limits_3^6 {{{\sqrt x } \over {\sqrt {9 - x}  + \sqrt x }}} dx\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

$$I = \int\limits_3^6 {{{\sqrt {9 - x} } \over {\sqrt {9 - x}  + \sqrt x }}} dx\,\,\,\,\,\,\,\,\,...\left( 2 \right)$$

$$\left[ \, \right.$$ using $$\int\limits_a^b {f\left( x \right)dx = \int\limits_a^b {f\left( {a + b - x} \right)dx} } $$ $$\left. \, \right]$$

Adding equation $$(1)$$ and $$(2)$$ 

$$2I = \int\limits_3^6 {dx}  = 3 \Rightarrow I = {3 \over 2}$$

</details>

---

### Q459. (JEE MAIN 2005 · medium)

$$\mathop {\lim }\limits_{n \to \infty } \left[ {{1 \over {{n^2}}}{{\sec }^2}{1 \over {{n^2}}} + {2 \over {{n^2}}}{{\sec }^2}{4 \over {{n^2}}}.... + {1 \over n}{{\sec }^2}1} \right]$$ 

equals

A. $${1 \over 2}\sec 1$$
B. $${1 \over 2}$$cosec 1
C. tan 1
D. $${1 \over 2}$$tan 1

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{n \to \infty } \left[ {{1 \over {{n^2}}}{{\sec }^2}{1 \over {{n^2}}} + {2 \over {{n^2}}}{{\sec }^2}{4 \over {{n^2}}} + {3 \over {{n^2}}}se{c^2}{9 \over {{n^2}}} + ... + {1 \over n}{{\sec }^2}1} \right]$$

$$ = \mathop {\lim }\limits_{n \to \infty } {r \over {{n^2}}}{\sec ^2}{{{r^2}} \over {{n^2}}} = \mathop {\lim }\limits_{n \to \infty } {1 \over n}.{\pi  \over n}{\sec ^2}{{{r^2}} \over {{n^2}}}$$

$$ \Rightarrow $$ Given limit is equal to value of integral  

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\int\limits_0^1 {x{{\sec }^2}} \,{x^2}\,dx$$

or $${1 \over 2}\int\limits_0^1 {2x\,\sec } \,\,{x^2}dx = {1 \over 2}\int\limits_0^1 {{{\sec }^2}} tdl$$

$$\left[ {} \right.$$ put $$\left. {{x^2} = t} \right]$$

$$ = {1 \over 2}\left( {\tan t} \right)_0^1 = {1 \over 2}\tan \,1.$$

</details>

---

### Q460. (JEE ADVANCED 2005 · easy)

If $$\int\limits_{\sin x}^1 {{t^2}f\left( t \right)dt = 1 - \sin x,} $$ then f$$\left( {{1 \over {\sqrt 3 }}} \right)$$ is

A. $${1 \over 3}$$
B. $${{1 \over {\sqrt 3 }}}$$
C. $$3$$
D. $${\sqrt 3 }$$

**Answer:** C

---

### Q461. (JEE ADVANCED 2005 · medium)

Evaluate $$\,\int\limits_0^\pi  {{e^{\left| {\cos x} \right|}}} \left( {2\sin \left( {{1 \over 2}\cos x} \right) + 3\cos \left( {{1 \over 2}\cos x} \right)} \right)\sin x\,\,dx$$


**Answer:** $${{24} \over 5}\left[ {e\cos \left( {{1 \over 2}} \right) + {1 \over 2}e\sin \left( {{1 \over 2}} \right) - 1} \right]$$ 

---

### Q462. (JEE ADVANCED 2005 · medium)

$$\int\limits_{ - 2}^0 {\left\{ {{x^3} + 3{x^2} + 3x + 3 + \left( {x + 1} \right)\cos \left( {x + 1} \right)} \right\}\,\,dx} $$ is equal to

A. $$-4$$
B. $$0$$
C. $$4$$
D. $$6$$

**Answer:** C

---

### Q463. (JEE ADVANCED 2005 · )

Evatuate:

$$\int_\limits{0}^{\pi} e^{|\cos x|}\left[2 \sin \left(\frac{1}{2} \cos x\right)+3 \cos \left(\frac{1}{2} \cos x\right)\right] \sin x ~d x$$

A. $${e \over 5}\left[ {\cos \left( {{1 \over 2}} \right) + \left( {{1 \over 2}} \right)\sin \left( {{1 \over 2}} \right) - 1} \right]$$
B. $$24{e \over 5}\left[ {\cos \left( {{1 \over 2}} \right) + \left( {{1 \over 2}} \right)\sin \left( {{1 \over 2}} \right) - 1} \right]$$
C. $$12{e \over 5}\left[ {\cos \left( {{1 \over 2}} \right) + \left( {{1 \over 2}} \right)\sin \left( {{1 \over 2}} \right) - 1} \right]$$
D. $$5{e \over 5}\left[ {\cos \left( {{1 \over 2}} \right) + \left( {{1 \over 2}} \right)\sin \left( {{1 \over 2}} \right) - 1} \right]$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \int_\limits{0}^{\pi} e^{|\cos x|}\left[2 \sin \left(\frac{1}{2} \cos x\right)+3 \cos \left(\frac{1}{2} \cos x\right)\right] \sin x d x \\
& =\int_\limits{0}^{\pi} e^{|\cos x|} 2 \sin x \sin \left(\frac{1}{2} \cos x\right) d x \\
& +\int_\limits{0}^{\pi} e^{|\cos x|} 3 \cos \left(\frac{1}{2} \cos x\right) \sin x d x
\end{aligned}$$

We know that

$$\begin{aligned}
& \int_{0}^{2 a} f(x) d x=0 \text { if } f(2 a-x)=-f(x) \\
& \quad=2 \int_{0}^{a} f(x) d x \text { if } f(2 a-x)=f(x) \\
& \quad=0+2 \int_{0}^{\frac{\pi}{2}} e^{|\cos x|} \cdot 3 \cdot \cos \left(\frac{1}{2} \cos x\right) \sin x d x \\
& \quad=6 \int_{0}^{\frac{\pi}{2}} e^{|\cos x|} \cdot \cos \left(\frac{\cos x}{2}\right) \sin x d x
\end{aligned}$$

Now put $$\quad \cos x=t$$

$$-\sin x d x=d t$$

when,

$$\begin{aligned}
& x=0 t=1 \\
& x=\frac{\pi}{2} t=0
\end{aligned}$$

$$\begin{aligned}
& =-6 \int_\limits{1}^{0} e^{t} \cos \left(\frac{t}{2}\right) d t \\
& =6 \int_\limits{0}^{1} e^{t} \cos \left(\frac{t}{2}\right) d t
\end{aligned}$$

Let, $$\mathrm{I}=\int e^{t} \cos \left(\frac{t}{2}\right) d t$$

$$=e^{t} 2 \sin \left(\frac{t}{2}\right)-2 \int e^{t} \sin \left(\frac{t}{2}\right) d t$$

$$
=2 e^{t} \sin \left(\frac{t}{2}\right)-2\left[e^{t}\left(\frac{-\cos \frac{t}{2}}{\frac{1}{2}}\right)+2 \int e^{t} \cos \frac{t}{2} d t\right]$$

$$=2 e^{t} \sin \left(\frac{t}{2}\right)+4 e^{t} \cos \left(\frac{t}{2}\right)-4 \mathrm{I}$$

$$=2 e^{t} \sin \left(\frac{t}{2}\right)+4 e^{t} \cos \left(\frac{t}{2}\right)-4 \mathrm{I}$$

$$=2 e^{t} \sin \left(\frac{t}{2}\right)+4 e^{t} \cos \left(\frac{t}{2}\right)-4 \mathrm{I}$$

$$5 \mathrm{I}=2 e^{t} \sin \left(\frac{t}{2}\right)+4 e^{t} \cos \left(\frac{t}{2}\right)$$

$$I=\frac{1}{5}\left[2 e^{t} \sin \left(\frac{t}{2}\right)+4 e^{t} \cos \left(\frac{t}{2}\right)\right]$$

Required Integration

$$\begin{aligned}
& =\frac{6}{5}\left[2 e \sin \left(\frac{1}{2}\right)+4 e\left(\cos \frac{1}{2}\right)-4 e\right] \\
& =24 \frac{e}{5}\left[\cos \left(\frac{1}{2}\right)+\left(\frac{1}{2}\right) \sin \left(\frac{1}{2}\right)-1\right]
\end{aligned}$$

</details>

---

### Q464. (JEE MAIN 2004 · medium)

$$\int {{{dx} \over {\cos x - \sin x}}} $$ is equal to

A. $${1 \over {\sqrt 2 }}\log \left| {\tan \left( {{x \over 2} + {{3\pi } \over 8}} \right)} \right| + C$$
B. $${1 \over {\sqrt 2 }}\log \left| {\cot \left( {{x \over 2}} \right)} \right| + C$$
C. $${1 \over {\sqrt 2 }}\log \left| {\tan \left( {{x \over 2} - {{3\pi } \over 8}} \right)} \right| + C$$
D. $$\,{1 \over {\sqrt 2 }}\log \left| {\tan \left( {{x \over 2} - {\pi  \over 8}} \right)} \right| + C$$

**Answer:** A

<details><summary>Solution</summary>

$$\int {{{dx} \over {\cos x - \sin x}}} $$

$$ = \int {{{dx} \over {\sqrt 2 \cos \left( {x + {\pi  \over 4}} \right)}}} $$

$$ = {1 \over {\sqrt 2 }}\int {\sec \left( {x + {\pi  \over 4}} \right)dx} $$

$$ = {1 \over {\sqrt 2 }}\log \left| {\tan \left( {{\pi  \over 4} + {x \over 2} + {\pi  \over 8}} \right)} \right| + C$$

$$\left[ \, \right.$$ As $$\int {\sec x\,dx}  = \log \left| {\tan \left( {{\pi  \over 4} + {x \over 2}} \right)} \right|$$ $$\left. \, \right]$$

$$ = {1 \over {\sqrt 2 }}\log \left| {\tan \left( {{x \over 2} + {{3\pi } \over 8}} \right)} \right| + C$$

</details>

---

### Q465. (JEE MAIN 2004 · medium)

If $$\int {{{\sin x} \over {\sin \left( {x - \alpha } \right)}}dx = Ax + B\log \sin \left( {x - \alpha } \right), + C,} $$ then value of 

$$(A, B)$$ is

A. $$\left( { - \cos \alpha ,\sin \alpha } \right)$$
B. $$\left( {  \cos \alpha ,\sin \alpha } \right)$$
C. $$\left( { - \sin \alpha ,\cos \alpha } \right)$$
D. $$\left( {  \sin \alpha ,\cos \alpha } \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$\int {{{\sin x} \over {\sin \left( {x - \alpha } \right)}}} dx$$

$$ = \int {{{\sin \left( {x - \alpha  + \alpha } \right)} \over {\sin \left( {x - \alpha } \right)}}} dx$$

$$ = \int {{{\sin \left( {x - \alpha } \right)\cos \alpha  + \cos \left( {x - \alpha } \right)\sin \alpha } \over {\sin \left( {x - \alpha } \right)}}} $$

$$ = \int {\left\{ {\cos \alpha  + \sin \alpha \,\cot \left. {\left( {x - \alpha } \right)} \right\}} \right.} dx$$

$$ = \left( {\cos \alpha } \right)x + \left( {\sin \alpha } \right)\log \,\sin \left( {x - \alpha } \right) + C$$

$$\therefore$$ $$A = \cos \alpha ,$$ $$B = \sin \alpha $$

</details>

---

### Q466. (JEE MAIN 2004 · medium)

$$\mathop {Lim}\limits_{n \to \infty } \sum\limits_{r = 1}^n {{1 \over n}{e^{{r \over n}}}} $$ is

A. $$e+1$$
B. $$e-1$$
C. $$1-e$$
D. $$e$$

**Answer:** B

<details><summary>Solution</summary>

$$\mathop {Lim}\limits_{n \to \infty } \sum\limits_{r = 1}^n {{1 \over n}} {e^{{r \over n}}}\,\,$$ 

$$\left[ {} \right.$$ Using definite integrals as limit of sum $$\left. {} \right]$$ 

$$ = \int\limits_\theta ^1 {{e^x}} dx = e - 1$$

</details>

---

### Q467. (JEE MAIN 2004 · easy)

The value of $$I = \int\limits_0^{\pi /2} {{{{{\left( {\sin x + \cos x} \right)}^2}} \over {\sqrt {1 + \sin 2x} }}dx} $$ is

A. $$3$$
B. $$1$$
C. $$2$$
D. $$0$$

**Answer:** C

<details><summary>Solution</summary>

$$I = \int\limits_0^{{\pi  \over 2}} {{{{{\left( {\sin \,x + \cos x} \right)}^2}} \over {\sqrt {1 + \sin 2x} }}} dx$$

We know $$\left[ {{{\left( {\sin x + \cos x} \right)}^2} = 1 + \sin 2x} \right],\,$$ So

$$I = \int\limits_0^{{\pi  \over 2}} {{{{{\left( {\sin x + \cos x} \right)}^2}} \over {\left( {\sin x + \cos x} \right)}}} dx$$

$$ = \int\limits_0^{{\pi  \over 2}} {\left( {\sin x + \cos x} \right)dx} $$

$$\left[ {} \right.$$  $$\sin x + \cos x > 0$$ $$\,\,if\,\,0 < x < {\pi  \over 2}$$ $$\left. {} \right]$$

or $$I = \left[ { - \cos x + \sin x} \right]_0^{{\pi  \over 2}} $$

= - cos $${\pi  \over 2}$$ + sin $${\pi  \over 2}$$ + cos 0 - sin 0

= - 0 + 1 + 1 - 0

= 2

</details>

---

### Q468. (JEE MAIN 2004 · medium)

If $$\int\limits_0^\pi  {xf\left( {\sin x} \right)dx = A\int\limits_0^{\pi /2} {f\left( {\sin x} \right)dx,} } $$   then $$A$$ is

A. $$2\pi $$
B. $$\pi $$
C. $${\pi  \over 4}$$
D. $$0$$

**Answer:** B

<details><summary>Solution</summary>

Let $$I = \int\limits_0^\pi  {xf\left( {\sin x} \right)} dx$$

$$ = \int\limits_0^\pi  {\left( {\pi  - x} \right)} f\left( {\sin x} \right)dx$$

$$\therefore$$ $$2I = \pi \int\limits_2^\pi  {f\left( {\sin x} \right)} dx$$

$$ = \pi .2\int\limits_0^{{\pi  \over 2}} {f\left( {\sin x} \right)} dx$$

$$\therefore$$ $$I = \pi \int\limits_0^{{\pi  \over 2}} {f\left( {\sin x} \right)} dx$$

$$ \Rightarrow A = \pi $$

</details>

---

### Q469. (JEE MAIN 2004 · medium)

The value of $$\int\limits_{ - 2}^3 {\left| {1 - {x^2}} \right|dx} $$ is

A. $${1 \over 3}$$
B. $${14 \over 3}$$
C. $${7 \over 3}$$
D. $${28 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

$$\int\limits_{ - 2}^3 {\left| {1 - {x^2}} \right|} dx = \int\limits_{ - 2}^3 {\left| {{x^2} - 1} \right|} dx$$

Now $$\left| {{x^2} - 1} \right| = \left\{ {\matrix{
   {{x^2} - 1} & {if} & {x \le  - 1}  \cr 
   {1 - {x^2}} & {if} & { - 1 \le x \le 1}  \cr 
   {{x^2} - 1} & {if} & {x \ge 1}  \cr 

 } } \right.$$

$$\therefore$$ Integral is 

$$\int\limits_{ - 2}^{ - 1} {\left( {{x^2} - 1} \right)dx + \int\limits_{ - 1}^1 {\left( {1 - {x^2}} \right)} } dx + \int\limits_1^3 {\left( {{x^2} - 1} \right)dx} $$

$$\left[ {{{{x^3}} \over 3} - x} \right]_{ - 2}^{ - 1} + \left[ {x - {{{x^3}} \over 3}} \right]_{ - 1}^1 + \left[ {{{{x^3}} \over 3} - x} \right]_1^3$$

$$ = \left( { - {1 \over 3} + 1} \right) - \left( { - {8 \over 3} + 2} \right) + \left( {2 - {2 \over 3}} \right) + \left( {{{27} \over 3} - 3} \right) - \left( {{1 \over 3} - 1} \right)$$

$$ = {2 \over 3} + {2 \over 3} + {4 \over 3} + 6 + {2 \over 3} = {{28} \over 3}$$

</details>

---

### Q470. (JEE MAIN 2004 · medium)

If $$f\left( x \right) = {{{e^x}} \over {1 + {e^x}}},{I_1} = \int\limits_{f\left( { - a} \right)}^{f\left( a \right)} {xg\left\{ {x\left( {1 - x} \right)} \right\}dx} $$ 

and $${I_2} = \int\limits_{f\left( { - a} \right)}^{f\left( a \right)} {g\left\{ {x\left( {1 - x} \right)} \right\}dx} ,$$ then the value of $${{{I_2}} \over {{I_1}}}$$ is

A. $$1$$
B. $$-3$$
C. $$-1$$
D. $$2$$

**Answer:** D

<details><summary>Solution</summary>

$$f\left( x \right) = {{{e^x}} \over {1 + {e^x}}}$$

$$ \Rightarrow f\left( { - x} \right) = {{{e^{ - x}}} \over {1 + {e^{ - x}}}} = {1 \over {{e^x} + 1}}$$

$$\therefore$$ $$f\left( x \right) + f\left( { - x} \right) = 1\forall x$$

Now $${I_1} = \int\limits_{f\left( { - a} \right)}^{f\left( a \right)} {xg\left\{ {x\left( {1 - x} \right)} \right\}} dx$$

$$ = \int\limits_{f\left( { - a} \right)}^{f\left( a \right)} {\left( {1 - x} \right)} g\left\{ {x\left( {1 - x} \right)} \right\}dx$$

$$\left[ {} \right.$$ using $$\int\limits_a^b {f\left( x \right)} dx\,a$$

$$ = \int\limits_a^b {f\left( {a + b - x} \right)dx} $$ $$\left. \, \right]$$

$$ = {I_2} - {I_1} \Rightarrow 2{I_1} = {I_2}$$

$$\therefore$$ $${{{I_2}} \over {{I_1}}} = 2$$

</details>

---

### Q471. (JEE ADVANCED 2004 · medium)

If $$y\left( x \right) = \int\limits_{{x^2}/16}^{{x^2}} {{{\cos x\cos \sqrt \theta  } \over {1 + {{\sin }^2}\sqrt \theta  }}d\theta ,} $$ then find $${{dy} \over {dx}}$$ at $$x = \pi $$


**Answer:** $$2\pi $$ 

---

### Q472. (JEE ADVANCED 2004 · medium)

Find the value of $$\int\limits_{ - \pi /3}^{\pi /3} {{{\pi  + 4{x^3}} \over {2 - \cos \left( {\left| x \right| + {\pi  \over 3}} \right)}}dx} $$


**Answer:** $${{4\pi } \over {\sqrt 3 }}\left[ {{{\tan }^{ - 1}}3 - {\pi  \over 4}} \right]$$ 

---

### Q473. (JEE ADVANCED 2004 · easy)

If $$f(x)$$ is differentiable and $$\int\limits_0^{{t^2}} {xf\left( x \right)dx = {2 \over 5}{t^5},} $$ then $$f\left( {{4 \over {25}}} \right)$$  equals

A. $$2/5$$
B. $$-5/2$$
C. $$1$$
D. $$5/2$$

**Answer:** A

---

### Q474. (JEE ADVANCED 2004 · medium)

The value of the integral $$\int\limits_0^1 {\sqrt {{{1 - x} \over {1 + x}}} dx} $$ is

A. $${\pi  \over 2} + 1$$
B. $${\pi  \over 2} - 1$$
C. $$-1$$
D. $$1$$

**Answer:** B

---

### Q475. (JEE MAIN 2003 · medium)

If $$f\left( y \right) = {e^y},$$ $$g\left( y \right) = y;y > 0$$ and 

$$F\left( t \right) = \int\limits_0^t {f\left( {t - y} \right)g\left( y \right)dy,} $$  then :

A. $$F\left( t \right) = t{e^{ - t}}$$
B. $$F\left( t \right) = 1t - t{e^{ - 1}}\left( {1 + t} \right)$$
C. $$F\left( t \right) = {e^t} - \left( {1 + t} \right)$$
D. $$F\left( t \right) = t{e^t}$$.

**Answer:** C

<details><summary>Solution</summary>

$$F\left( t \right) = \int\limits_0^t {f\left( {t - y} \right)g\left( y \right)} dy$$

$$ = \int\limits_0^t {{e^{t - y}}} ydy = {e^t}\int\limits_0^t {{e^{ - y}}} \,ydy$$

$$ = {e^t}\left[ { - y{e^{ - y}} - {e^{ - y}}} \right]_0^t$$

$$ =  - {e^t}\left[ {y{e^{ - y}} + {e^{ - y}}} \right]_0^t$$

$$ =  - {e^t}\left[ {t\,{e^{ - t}} + {e^{ - t}} - 0 - 1} \right]$$

$$ =  - {e^t}\left[ {{{t + 1 - {e^t}} \over {{e^t}}}} \right]$$

$$ = {e^t} - \left( {1 + t} \right)$$

</details>

---

### Q476. (JEE MAIN 2003 · medium)

The value of $$\mathop {\lim }\limits_{x \to 0} {{\int\limits_0^{{x^2}} {{{\sec }^2}tdt} } \over xsinx}$$ is

A. 0
B. 3
C. 2
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$\mathop {\lim }\limits_{x \to 0} {{{d \over {dx}}\int\limits_0^{{x^2}} {{{\sec }^2}tdt} } \over {{d \over x}\left( {x\sin x} \right)}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{{{\sec }^2}{x^2}.2x} \over {\sin \,x + x\,\cos \,x}}$$ (by $$L'$$ Hospital rule)

$$\mathop {\lim }\limits_{x \to 0} {{2{{\sec }^2}{x^2}} \over {\left( {{{\sin x} \over x} + \cos \,x} \right)}} = {{2 \times 1} \over {1 + 1}} = 1$$

</details>

---

### Q477. (JEE MAIN 2003 · easy)

$$\mathop {\lim }\limits_{n \to \infty } {{1 + {2^4} + {3^4} + .... + {n^4}} \over {{n^5}}}$$ - $$\mathop {\lim }\limits_{n \to \infty } {{1 + {2^3} + {3^3} + .... + {n^3}} \over {{n^5}}}$$

A. $${1 \over 5}$$
B. $${1 \over 30}$$
C. zero
D. $${1 \over 4}$$

**Answer:** A

<details><summary>Solution</summary>

The given expression can be written as

$$\mathop {\lim }\limits_{n \to \infty } {1 \over n}{\sum\limits_{r = 1}^n {\left( {{r \over n}} \right)} ^4} - \mathop {\lim }\limits_{n \to \infty } {1 \over n}.\mathop {\lim }\limits_{n \to \infty } {1 \over n}{\left( {{r \over n}} \right)^3}$$

$$ = \int\limits_0^1 {{x^4}} \,\,dx - \mathop {\lim }\limits_{n \to \infty } {1 \over n} \times \int\limits_0^1 {{x^3}} \,\,dx$$

$$ = \left[ {{{{x^5}} \over 5}} \right]_0^1 - 0 = {1 \over 5}$$

</details>

---

### Q478. (JEE MAIN 2003 · easy)

The value of the integral $$I = \int\limits_0^1 {x{{\left( {1 - x} \right)}^n}dx} $$ is

A. $${1 \over {n + 1}} + {1 \over {n + 2}}$$
B. $${1 \over {n + 1}}$$
C. $${1 \over {n + 2}}$$
D. $${1 \over {n + 1}} - {1 \over {n + 2}}$$

**Answer:** D

<details><summary>Solution</summary>

$$I = \int\limits_0^1 {x{{\left( {1 - x} \right)}^n}} dx$$

$$ = \int\limits_0^1 {\left( {1 - x} \right){{\left( {1 - 1 + x} \right)}^n}dx} $$

$$ = \int\limits_0^1 {\left( {1 - x} \right)} {x^n}dx$$ 

$$ = \left[ {{{{x^{n + 1}}} \over {n + 1}} - {{{x^{n + 2}}} \over {n + 2}}} \right]_0^1$$

$$ = {1 \over {n + 1}} - {1 \over {n + 2}}$$

</details>

---

### Q479. (JEE MAIN 2003 · medium)

If $$f\left( {a + b - x} \right) = f\left( x \right)$$ then $$\int\limits_a^b {xf\left( x \right)dx} $$ is equal to

A. $${{a + b} \over 2}\int\limits_a^b {f\left( {a + b + x} \right)dx} $$
B. $${{a + b} \over 2}\int\limits_a^b {f\left( {b - x} \right)dx} $$
C. $${{a + b} \over 2}\int\limits_a^b {f\left( x \right)dx} $$
D. $$\,{{b - a} \over 2}\int\limits_a^b {f\left( x \right)dx} $$

**Answer:** C

<details><summary>Solution</summary>

$$I = \int\limits_a^b {xf\left( x \right)} dx$$

$$ = \int\limits_a^b {\left( {a + b - x} \right)} f\left( {a + b - x} \right)dx$$

$$ = \left( {a + b} \right)\int\limits_a^b {f\left( {a + b - x} \right)} dx - \int\limits_a^b {xf} \left( {a + b - x} \right)dx$$

$$ = \left( {a + b} \right)\int\limits_a^b {f\left( x \right)dx}  - \int\limits_a^b {xf\left( x \right)dx} $$

$$\left[ {} \right.$$ As given that $$f\left( {a + b - x} \right) = f\left( x \right)$$ $$\left. {} \right]$$

$$2I = \left( {a + b} \right)\int\limits_a^b {f\left( x \right)} dx$$

$$ \Rightarrow I = {{\left( {a + b} \right)} \over 2}\int\limits_a^b {f\left( x \right)} dx$$

</details>

---

### Q480. (JEE MAIN 2003 · medium)

Let $$f(x)$$ be a function satisfying $$f'(x)=f(x)$$ with $$f(0)=1$$ and $$g(x)$$ be a function that satisfies $$f\left( x \right) + g\left( x \right) = {x^2}$$. Then the value of the integral $$\int\limits_0^1 {f\left( x \right)g\left( x \right)dx,} $$ is

A. $$e + {{{e^2}} \over 2} + {5 \over 2}$$
B. $$e - {{{e^2}} \over 2} - {5 \over 2}$$
C. $$e + {{{e^2}} \over 2} - {3 \over 2}$$
D. $$e - {{{e^2}} \over 2} - {3 \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

Given $$f'\left( x \right) = f\left( x \right) \Rightarrow {{f'\left( x \right)} \over {f\left( x \right)}} = 1$$

Integrating log 

$$f\left( x \right) = x + c \Rightarrow f\left( x \right) = {e^{x + c}}$$

$$f\left( 0 \right) = 1 \Rightarrow f\left( x \right) = {e^x}$$

$$\therefore$$ $$\int\limits_0^1 {f\left( x \right)g\left( x \right)} dx$$

$$ = \int\limits_0^1 {{e^x}} \left( {{x^2} - {e^x}} \right)dx$$

$$ = \int\limits_0^1 {{x^2}} {e^x}dx - \int\limits_0^1 {{e^{2x}}} dx$$ 

$$ = \left[ {{x^2}{e^x}} \right]_0^1 - 2\left[ {x{e^x} - {e^x}} \right]_0^1 - {1 \over {20}}\left[ {{e^{2x}}} \right]_0^1$$

$$ = e - \left[ {{{{e^2}} \over 2} - {1 \over 2}} \right] - 2\left[ {e - e + 1} \right]$$

$$ = e - {{{e^2}} \over 2} - {3 \over 2}$$

</details>

---

### Q481. (JEE ADVANCED 2003 · medium)

If $$f$$ is an even function then prove that 

$$\int\limits_0^{\pi /2} {f\left( {\cos 2x} \right)\cos x\,dx = \sqrt 2 } \int\limits_0^{\pi /4} {f\left( {\sin 2x} \right)\cos x\,dx.} $$


**Answer:** Solve it.

---

### Q482. (JEE ADVANCED 2003 · medium)

If $$f\left( x \right) = \int\limits_{{x^2}}^{{x^2} + 1} {{e^{ - {t^2}}}} dt,$$  then $$f(x)$$ increases in

A. $$(-2, 2)$$
B. no value of $$x$$
C. $$\left( {0,\infty } \right)$$
D. $$\left( { - \infty ,0} \right)$$

**Answer:** D

---

### Q483. (JEE ADVANCED 2003 · easy)

If $$l\left( {m,n} \right) = \int\limits_0^1 {{t^m}{{\left( {1 + t} \right)}^n}dt,} $$ then the expression for $$l(m, n)$$ in terms of $$l(m+n, n-1)$$ is

A. $${{{2^n}} \over {m + 1}} - {n \over {m + 1}}l\left( {m + 1,n - 1} \right)$$
B. $${n \over {m + 1}}l\left( {m + 1,n - 1} \right)$$
C. $${{{2^n}} \over {m + 1}} + {n \over {m + 1}}l\left( {m + 1,n - 1} \right)$$
D. $${m \over {n + 1}}l\left( {m + 1,n - 1} \right)$$

**Answer:** A

---

### Q484. (JEE MAIN 2002 · medium)

$$\mathop {\lim }\limits_{n \to \infty } {{{1^p} + {2^p} + {3^p} + ..... + {n^p}} \over {{n^{p + 1}}}}$$ is

A. $${1 \over {p + 1}}$$
B. $${1 \over {1 - p}}$$
C. $${1 \over p} - {1 \over {p - 1}}$$
D. $${1 \over {p + 2}}$$

**Answer:** A

<details><summary>Solution</summary>

We have $$\mathop {\lim }\limits_{x \to \infty } {{{1^p} + {2^p} + .... + {n^p}} \over {{n^{p + 1}}}};$$

$$\mathop {\lim }\limits_{x \to \infty } \sum\limits_{r = 1}^n {{{{r^p}} \over {{n^p}.n}}}  = \int\limits_0^1 {{x^p}} dx$$

$$ = {\left[ {{{{x^{p + 1}}} \over {p + 1}}} \right]_0} = {1 \over {p + 1}}$$

</details>

---

### Q485. (JEE MAIN 2002 · medium)

$$\int\limits_0^2 {\left[ {{x^2}} \right]dx} $$ is

A. $$2 - \sqrt 2 $$
B. $$2 + \sqrt 2 $$
C. $$\,\sqrt 2  - 1$$
D. $$ - \sqrt 2  - \sqrt 3  + 5$$

**Answer:** D

<details><summary>Solution</summary>

$$\int\limits_0^2 {\left[ {{x^2}} \right]} dx = \int\limits_0^1 {\left[ {{x^2}} \right]dx}  + \int\limits_1^{\sqrt 2 } {\left[ {{x^2}} \right]} dx + $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$$$\int\limits_{\sqrt 2 }^{\sqrt 3 } {\left[ {{x^2}} \right]}  + \int\limits_{\sqrt 3 }^2 {\left[ {{x^2}} \right]} dx$$

$$ = \int\limits_0^1 {0dx}  + \int\limits_1^{\sqrt 2 } {1dx}  + \int\limits_{\sqrt 2 }^{\sqrt 3 } {2dx}  + \int\limits_{\sqrt 3 }^2 {3dx} $$

$$ = \left[ x \right]_1^{\sqrt n } + \left[ {2x} \right]_{\sqrt 2 }^{\sqrt 3 } + \left[ {3x} \right]_{\sqrt 3 }^2$$

$$ = \sqrt 2  - 1 + 2\sqrt 3  - 2\sqrt 2  + 6 - 3\sqrt 3 $$

$$ = 5 - \sqrt 3  - \sqrt 2 $$

</details>

---

### Q486. (JEE MAIN 2002 · medium)

$$\int_{ - \pi }^\pi  {{{2x\left( {1 + \sin x} \right)} \over {1 + {{\cos }^2}x}}} dx$$  is

A. $${{{\pi ^2}} \over 4}$$
B. $${{\pi ^2}}$$
C. zero
D. $${\pi  \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

$$\int_{ - \pi }^\pi  {{{2x\left( {1 + \sin \,x} \right)} \over {1 + {{\cos }^2}x}}} dx$$

$$ = \int_{ - \pi }^\pi  {{{2x\,dx} \over {1 + {{\cos }^2}x}} + 2\int_{ - \pi }^\pi  {{{x\,\sin x} \over {1 + {{\cos }^2}x}}} } dx$$

$$ = 0 + 4\int_0^\pi  {{{x\sin x\,dx} \over {1 + {{\cos }^2}x}}} ;$$

$$\left[ \, \right.$$ as $$\int\limits_{ - a}^a {f\left( x \right)} dx = 0$$ $$\left. \, \right]$$

if $$f(x)$$ is odd

$$ = 2\int\limits_0^a {f\left( x \right)} dx$$ if $$f(x)$$  is even. 

$$I = 4\int_0^\pi  {{{\left( {\pi  - x} \right)\sin \left( {\pi  - x} \right)} \over {1 + {{\cos }^2}\left( {\pi  - x} \right)}}} dx$$ 

$$I = 4\int_0^\pi  {{{\left( {\pi  - x} \right)\sin \,x} \over {1 + {{\cos }^2}x}}} $$

$$ \Rightarrow I = 4\pi \int_0^\pi  {{{\sin x\,dx} \over {1 + {{\cos }^2}x}}}  - 4\int {{{x\sin x\,dx} \over {1 + {{\cos }^2}x}}} $$

$$ \Rightarrow 2I = 4\pi \int_0^\pi  {{{\sin x} \over {1 + {{\cos }^2}x}}} dx$$

put $$\cos x = t \Rightarrow  - \sin xdx = dt$$

$$\therefore$$ $$I =  - 2\pi \int\limits_1^{ - 1} {{1 \over {1 + {t^2}}}} dt$$

$$ = 2\pi \int\limits_{ - 1}^1 {{1 \over {1 + {t^2}}}} dt$$ 

$$ = 2\pi \left[ {{{\tan }^{ - 1}}t} \right]_{ - 1}^1$$

$$ = 2\pi \left[ {{{\tan }^{ - 1}}1 - {{\tan }^{ - 1}}\left( { - 1} \right)} \right]$$

$$ = 2\pi \left[ {{\pi  \over 4} - \left( {{{ - \pi } \over 4}} \right)} \right] = 2\pi {\pi  \over 2} = {\pi ^2}$$

</details>

---

### Q487. (JEE MAIN 2002 · easy)

$$\int\limits_0^{10\pi } {\left| {\sin x} \right|dx} $$ is

A. $$20$$
B. $$8$$
C. $$10$$
D. $$18$$

**Answer:** A

<details><summary>Solution</summary>

$$I = \int\limits_0^{10\pi } {\left| {\sin x} \right|} dx$$

$$ = 10\int\limits_0^\pi  {\left| {\sin x\,} \right|} \,dx$$

$$ = 10\int\limits_0^\pi  {\sin \,x\,dx} $$

$$\left[ \, \right.$$ as $$\left| {\sin x} \right|$$ is periodic with period $$\pi $$

and $$sin$$ $$x > 0$$ if $$0 < x$$ $$ < \pi $$ $$\left. \, \right]$$

$$I = 20\int\limits_0^{\pi /2} {\sin x} \,dx$$ 

$$ = 20\left[ { - \cos \,x_0^{\pi /2}} \right] = 20$$

</details>

---

### Q488. (JEE MAIN 2002 · medium)

If $$y=f(x)$$ makes +$$ve$$ intercept of $$2$$ and $$0$$ unit on $$x$$ and $$y$$ axes and encloses an area of $$3/4$$ square unit with the axes then $$\int\limits_0^2 {xf'\left( x \right)dx} $$ is

A. $$3/2$$
B. $$1$$
C. $$5/4$$
D. $$-3/4$$

**Answer:** D

<details><summary>Solution</summary>

We have $$\int\limits_0^2 {f\left( x \right)} dx = {3 \over 4};Now,$$

$$\int\limits_0^2 {xf'\left( x \right)} dx$$

$$ = x\int\limits_0^2 {f'\left( x \right)dx}  - \int\limits_0^2 {f\left( x \right)} dx$$

$$ = \left[ {x\,f\left( x \right)} \right]_0^2 - {3 \over 4}$$

$$ = 2f\left( 2 \right) - {3 \over 4}$$

$$ = 0 - {3 \over 4}$$ 

$$\left( {} \right.$$ As $$f\left( 2 \right) = 0$$ $$\left. {} \right)$$ $$ =  - {3 \over 4}.$$

</details>

---

### Q489. (JEE MAIN 2002 · medium)

$${I_n} = \int\limits_0^{\pi /4} {{{\tan }^n}x\,dx} $$ then $$\,\mathop {\lim }\limits_{n \to \infty } \,n\left[ {{I_n} + {I_{n + 2}}} \right]$$ equals

A. $${1 \over 2}$$
B. $$1$$
C. $$\infty $$
D. zero

**Answer:** B

<details><summary>Solution</summary>

$${I_n} + {I_{n + 2}}$$

$$ = \int\limits_0^{\pi /4} {{{\tan }^n}} \,x\left( {1 + {{\tan }^2}x} \right)dx$$ 

$$ = \int\limits_0^{\pi /4} {{{\tan }^n}} x\,{\sec ^2}x\,dx$$

$$ = \left[ {{{{{\tan }^{n + 1}}x} \over {n + 1}}} \right]_0^{\pi /4}$$

$$ = {{1 - 0} \over {n + 1}} = {1 \over {n + 1}}$$

$$\therefore$$ $${I_n} + {I_{n + 2}} = {1 \over {n + 1}}$$

$$ \Rightarrow \mathop {\lim }\limits_{n \to \infty } n\left[ {{I_n} + {I_{n + 2}}} \right]$$

$$ = \mathop {\lim }\limits_{n \to \infty } \,n.{1 \over {n + 1}} = \mathop {\lim }\limits_{n \to \infty } {n \over {n + 1}}$$

$$ = \mathop {\lim }\limits_{n \to \infty } {n \over {n\left( {1 + {1 \over n}} \right)}} = 1$$

</details>

---

### Q490. (JEE ADVANCED 2002 · hard)

For any natural number $$m$$, evaluate

$$\int {\left( {{x^{3m}} + {x^{2m}} + {x^m}} \right){{\left( {2{x^{2m}} + 3{x^m} + 6} \right)}^{l/m}}dx,x > 0.} $$


**Answer:** $${1 \over 6}{{{{\left( {2{x^{3m}} + 3{x^{2m}} + 6{x^m}} \right)}^{{{m + 1} \over m}}}} \over {m + 1}} + C$$

---

### Q491. (JEE ADVANCED 2002 · easy)

The integral $$\int\limits_{ - 1/2}^{1/2} {\left( {\left[ x \right] + \ell n\left( {{{1 + x} \over {1 - x}}} \right)} \right)dx} $$ equal to

A. $$ - {1 \over 2}$$
B. $$0$$
C. $$1$$
D. $$2\ell n\left( {{1 \over 2}} \right)$$

**Answer:** A

---

### Q492. (JEE ADVANCED 2002 · easy)

Let $$T>0$$ be a fixed real number . Suppose $$f$$ is a continuous 

 function such that for all $$x \in R$$, $$f\left( {x + T} \right) = f\left( x \right)$$. 
If $$I = \int\limits_0^T {f\left( x \right)dx} $$ then the value of $$\int\limits_3^{3 + 3T} {f\left( {2x} \right)dx} $$ is

A. $$3/2I$$
B. $$2I$$
C. $$3I$$
D. $$6I$$

**Answer:** C

---

### Q493. (JEE ADVANCED 2002 · easy)

Let $$T>0$$ be a fixed real number . Suppose $$f$$ is a continuous 

 function such that for all $$x \in R$$, $$f\left( {x + T} \right) = f\left( x \right)$$. 
If $$I = \int\limits_0^T {f\left( x \right)dx} $$ then the value of $$\int\limits_3^{3 + 3T} {f\left( {2x} \right)dx} $$ is

A. $$3/2I$$
B. $$2I$$
C. $$3I$$
D. $$6I$$

**Answer:** C

---

### Q494. (JEE ADVANCED 2001 · hard)

Evaluate $$\int {{{\sin }^{ - 1}}\left( {{{2x + 2} \over {\sqrt {4{x^2} + 8x + 13} }}} \right)} \,dx.$$


**Answer:** $$\left( {x + 1} \right){\tan ^{ - 1}}\left( {{{2x + 2} \over 3}} \right) - {3 \over 4}\log \left( {4{x^2} + 8x + 13} \right) + C$$ 

---

### Q495. (JEE ADVANCED 2001 · medium)

The value of $$\int\limits_{ - \pi }^\pi  {{{{{\cos }^2}x} \over {1 + {a^x}}}dx,\,a > 0,} $$ is

A. $$\pi $$
B. $$a\pi $$
C. $$\pi /2$$
D. $$2\pi $$

**Answer:** C

---

### Q496. (JEE ADVANCED 2000 · medium)

For $$x>0,$$ let $$f\left( x \right) = \int\limits_e^x {{{\ln t} \over {1 + t}}dt.} $$ Find the function 

$$f\left( x \right) + f\left( {{1 \over x}} \right)$$ and show that $$f\left( e \right) + f\left( {{1 \over e}} \right) = {1 \over 2}.$$ 

Here, $$\ln t = {\log _e}t$$.


**Answer:** Solve it.

---

### Q497. (JEE ADVANCED 2000 · medium)

If $$f\left( x \right) = \left\{ {\matrix{
   {{e^{\cos x}}\sin x,} & {for\,\,\left| x \right| \le 2}  \cr 
   {2,} & {otherwise,}  \cr 

 } } \right.$$ then $$\int\limits_{ - 2}^3 {f\left( x \right)dx = } $$

A. $$0$$
B. $$1$$
C. $$2$$
D. $$3$$

**Answer:** C

---

### Q498. (JEE ADVANCED 2000 · easy)

Let $$g\left( x \right) = \int\limits_0^x {f\left( t \right)dt,} $$ where f is such that 

$${1 \over 2} \le f\left( t \right) \le 1,$$ for $$t \in \left[ {0,1} \right]$$ and $$\,0 \le f\left( t \right) \le {1 \over 2},$$ for $$t \in \left[ {1,2} \right]$$.

Then $$g(2)$$ satisfies the inequality

A. $$ - {3 \over 2} \le g\left( 2 \right) < {1 \over 2}$$
B. $$0 \le g\left( 2 \right) < 2$$
C. $${3 \over 2} < g\left( 2 \right) \le {5 \over 2}$$
D. $$2 < g\left( 2 \right) < 4$$

**Answer:** B

---

### Q499. (JEE ADVANCED 2000 · medium)

The value of the integral $$\int\limits_{{e^{ - 1}}}^{{e^2}} {\left| {{{{{\log }_e}x} \over x}} \right|dx} $$ is :

A. $$3/2$$
B. $$5/2$$
C. $$3$$
D. $$5$$

**Answer:** B

---

### Q500. (JEE ADVANCED 1999 · hard)

Integrate $$\int {{{{x^3} + 3x + 2} \over {{{\left( {{x^2} + 1} \right)}^2}\left( {x + 1} \right)}}dx.} $$


**Answer:** $$ - {1 \over 2}\log \left| {x + 1} \right| + {1 \over 4}\log \left( {{x^2} + 1} \right) + {3 \over 2}{\tan ^{ - 1}}x + {x \over {1 + {x^2}}} + C$$ 

---

### Q501. (JEE ADVANCED 1999 · easy)

Integrate $$\int\limits_0^\pi  {{{{e^{\cos x}}} \over {{e^{\cos x}} + {e^{ - \cos x}}}}\,dx.} $$


**Answer:** $${\pi  \over 2}$$ 

---

### Q502. (JEE ADVANCED 1999 · medium)

If for a real number $$y$$, $$\left[ y \right]$$ is the greatest integer less than or 

equal to $$y$$, then the value of the integral $$\int\limits_{\pi /2}^{3\pi /2} {\left[ {2\sin x} \right]dx} $$ is

A. $$ - \pi $$
B. $$0$$
C. $$ - \pi /2$$
D. $$  \pi /2$$

**Answer:** C

---

### Q503. (JEE ADVANCED 1999 · medium)

$$\int\limits_{\pi /4}^{3\pi /4} {{{dx} \over {1 + \cos x}}} $$ is equal to

A. $$2$$
B. $$-2$$
C. $$1/2$$
D. $$-1/2$$

**Answer:** A

---

### Q504. (JEE ADVANCED 1998 · medium)

Prove that $$\int_0^1 {{{\tan }^{ - 1}}} \,\left( {{1 \over {1 - x + {x^2}}}} \right)dx = 2\int_0^1 {{{\tan }^{ - 1}}} \,x\,dx.$$

Hence or otherwise, evaluate the integral

$$\int_0^1 {{{\tan }^{ - 1}}\left( {1 - x + {x^2}} \right)dx.} $$


**Answer:** $$\log 2$$ 

---

### Q505. (JEE ADVANCED 1998 · medium)

If $$\int_0^x {f\left( t \right)dt = x + \int_x^1 {t\,\,f\left( t \right)\,\,dt,} } $$ then the value of $$f(1)$$ is

A. $$1/2$$
B. $$0$$
C. $$1$$
D. $$-1/2$$

**Answer:** A

---

### Q506. (JEE ADVANCED 1998 · easy)

Let $$f\left( x \right) = x - \left[ x \right],$$ for every real number $$x$$, where $$\left[ x \right]$$ is the integral part of $$x$$. Then $$\int_{ - 1}^1 {f\left( x \right)\,dx} $$ is

A. $$1$$
B. $$2$$
C. $$0$$
D. $$1/2$$

**Answer:** A

---

### Q507. (JEE ADVANCED 1997 · easy)

Determine the value of $$\int_\pi ^\pi  {{{2x\left( {1 + \sin x} \right)} \over {1 + {{\cos }^2}x}}} \,dx.$$


**Answer:** $${\pi ^2}$$ 

---

### Q508. (JEE ADVANCED 1997 · medium)

Let $${d \over {dx}}\,F\left( x \right) = {{{e^{\sin x}}} \over x},\,x > 0.$$ If $$\int_1^4 {{{2{e^{\sin {x^2}}}} \over x}} \,\,dx = F\left( k \right) - F\left( 1 \right)$$ 

then one of the possible values of $$k$$ is ............


**Answer:** $$16$$

---

### Q509. (JEE ADVANCED 1997 · easy)

The value of $$\int_1^{{e^{37}}} {{{\pi \sin \left( {\pi In\,x} \right)} \over x}\,dx} $$ is ...............


**Answer:** $$2$$ 

---

### Q510. (JEE ADVANCED 1996 · medium)

Evaluate $$\int {{{\left( {x + 1} \right)} \over {x{{\left( {1 + x{e^x}} \right)}^2}}}dx} $$.


**Answer:** $$\log \left( {{{1 + x{e^x}} \over {x{e^x}}}} \right) - {1 \over {1 + x{e^x}}} + C$$ 

---

### Q511. (JEE ADVANCED 1996 · medium)

If for nonzero $$x$$, $$af(x)+$$ $$bf\left( {{1 \over x}} \right) = {1 \over x} - 5$$ where $$a \ne b,$$ then 

$$\int_1^2 {f\left( x \right)dx}  = .......$$


**Answer:** $${1 \over {{a^2} - {b^2}}}\left[ {a\left( {\log 2 - 5} \right) + {{7b} \over 2}} \right]$$ 

---

### Q512. (JEE ADVANCED 1996 · medium)

For $$n>0,$$ $$\int_0^{2\pi } {{{x{{\sin }^{2n}}x} \over {{{\sin }^{2n}}x + {{\cos }^{2n}}x}}} dx = $$


**Answer:** $${\pi ^2}$$ 

---

### Q513. (JEE ADVANCED 1995 · medium)

The value of the integral $$\int {{{{{\cos }^3}x + {{\cos }^5}x} \over {{{\sin }^2}x + {{\sin }^4}x}}} \,dx\,$$ is

A. $$\sin x - 6{\tan ^{ - 1}}\left( {\sin x} \right) + c$$
B. $$\sin x - 2{\left( {\sin x} \right)^{ - 1}} + c$$
C. $$\sin x - 2{\left( {\sin x} \right)^{ - 1}} - 6{\tan ^{ - 1}}\left( {\sin x} \right) + c$$
D. $$\,\sin x - 2{\left( {\sin x} \right)^{ - 1}} + 5{\tan ^{ - 1}}\left( {\sin x} \right) + c$$

**Answer:** C

---

### Q514. (JEE ADVANCED 1995 · hard)

Let $${I_m} = \int\limits_0^\pi  {{{1 - \cos mx} \over {1 - \cos x}}} dx.$$ Use mathematical induction to prove that $${I_m} = m\,\pi ,m = 0,1,2,........$$


**Answer:** Solve it.

---

### Q515. (JEE ADVANCED 1995 · hard)

Evaluate the definite integral :
$$$\int\limits_{ - 1/\sqrt 3 }^{1/\sqrt 3 } {\left( {{{{x^4}} \over {1 - {x^4}}}} \right){{\cos }^{ - 1}}\left( {{{2x} \over {1 + {x^2}}}} \right)} dx$$$


**Answer:** $${\pi  \over {12}}\left[ {\pi  + 3{{\log }_e}\left( {2 + \sqrt 3 } \right) - 4\sqrt 3 } \right]$$ 

---

### Q516. (JEE ADVANCED 1995 · medium)

If $$f\left( x \right)\,\,\, = \,\,\,A\sin \left( {{{\pi x} \over 2}} \right)\,\,\, + \,\,\,B,\,\,\,f'\left( {{1 \over 2}} \right) = \sqrt 2 $$  and

$$\int\limits_0^1 {f\left( x \right)dx = {{2A} \over \pi },} $$ then constants $$A$$ and $$B$$ are

A. $${\pi  \over 2}$$ and $${\pi  \over 2}$$
B. $${2 \over \pi }$$ and $${3 \over \pi }$$
C. $$0$$ and $${-4 \over \pi }$$
D. $${4 \over \pi }$$ and $$0$$

**Answer:** D

---

### Q517. (JEE ADVANCED 1995 · medium)

The value of $$\int\limits_\pi ^{2\pi } {\left[ {2\,\sin x} \right]\,dx} $$ where [ . ] represents the greatest integer function is

A. $${{ - 5\pi } \over 3}$$
B. $$\pi $$
C. $${{  5\pi } \over 3}$$
D. $$ - 2\pi $$

**Answer:** A

---

### Q518. (JEE ADVANCED 1994 · medium)

Find the indefinite integral $$\,\int {\cos 2\theta {\mkern 1mu} ln\left( {{{\cos \theta  + \sin \theta } \over {\cos \theta  - \sin \theta }}} \right)} {\mkern 1mu} d\theta $$


**Answer:** $$\,\,{{\sin 2\theta } \over 2}\,ln\left( {{{\cos \theta  + \sin \theta } \over {\cos \theta  - \sin \theta }}} \right)$$ $$ - {1 \over 2}l$$$$n\sec 2\theta  + C$$

---

### Q519. (JEE ADVANCED 1994 · medium)

Show that $$\int\limits_0^{n\pi  + v} {\left| {\sin x} \right|dx = 2n + 1 - \cos \,v} $$ where $$n$$ is a positive integer and $$\,0 \le v < \pi .$$


**Answer:** $$2n + 1 - \cos \gamma $$ 

---

### Q520. (JEE ADVANCED 1994 · medium)

The value of $$\int\limits_2^3 {{{\sqrt x } \over {\sqrt {3 - x}  + \sqrt x }}} dx$$ is ...........


**Answer:** $${\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 2$}}$$ 

---

### Q521. (JEE ADVANCED 1993 · hard)

Evaluate $$\int_2^3 {{{2{x^5} + {x^4} - 2{x^3} + 2{x^2} + 1} \over {\left( {{x^2} + 1} \right)\left( {{x^4} - 1} \right)}}} dx.$$


**Answer:** $${1 \over 6}\log 6 - {1 \over {10}}$$ 

---

### Q522. (JEE ADVANCED 1993 · easy)

The value of $$\int\limits_0^{\pi /2} {{{dx} \over {1 + {{\tan }^3}\,x}}} $$ is

A. $$0$$
B. $$1$$
C. $$\pi /2$$
D. $$\pi /4$$

**Answer:** D

---

### Q523. (JEE ADVANCED 1993 · medium)

The value of $$\int\limits_{\pi /4}^{3\pi /4} {{\phi  \over {1 + \sin \phi }}d\phi } $$ is ..............


**Answer:** $$\pi \left( {\sqrt 2  - 1} \right)$$ 

---

### Q524. (JEE ADVANCED 1992 · hard)

Find the indefinite integral $$\int {\left( {{1 \over {\root 3 \of x  + \root 4 \of 4 }} + {{In\left( {1 + \root 6 \of x } \right)} \over {\root 3 \of x  + \root \, \of x }}} \right)} dx$$


**Answer:** Solve it.

---

### Q525. (JEE ADVANCED 1992 · medium)

Determine a positive integer $$n \le 5,$$ such that 
$$$\int\limits_0^1 {{e^x}{{\left( {x - 1} \right)}^n}dx = 16 - 6e} $$$


**Answer:** $$n = 3$$ 

---

### Q526. (JEE ADVANCED 1991 · hard)

Evaluate $$\,\int\limits_0^\pi  {{{x\,\sin \,2x\,\sin \left( {{\pi  \over 2}\cos x} \right)} \over {2x - \pi }}dx} $$


**Answer:** $${8 \over {{\pi ^2}}}$$ 

---

### Q527. (JEE ADVANCED 1990 · medium)

If $$\int {{{4{e^x} + 6{e^{ - x}}} \over {9{e^x} - 4{e^{ - x}}}}\,dx = Ax + B\,\,\log \left( {9{e^{2x}} - 4} \right) + C,} $$ then

$$A = .....,B = .....$$ and $$C = .....$$


**Answer:** $$ - {3 \over 2},{{35} \over {36}},$$ any real value

---

### Q528. (JEE ADVANCED 1990 · medium)

Show that $$\int\limits_0^{\pi /2} {f\left( {\sin 2x} \right)\sin x\,dx = \sqrt 2 } \int\limits_0^{\pi /4} {f\left( {\cos 2x} \right)\cos x\,dx} $$


**Answer:** Solve it.

---

### Q529. (JEE ADVANCED 1990 · hard)

Prove that for any positive integer $$k$$,

$${{\sin 2kx} \over {\sin x}} = 2\left[ {\cos x + \cos 3x + ......... + \cos \left( {2k - 1} \right)x} \right]$$

Hence prove that $$\int\limits_0^{\pi /2} {\sin 2kx\,\cot \,x\,dx = {\pi  \over 2}} $$


**Answer:** Solve it.

---

### Q530. (JEE ADVANCED 1990 · easy)

Let $$f:R \to R$$ and $$\,\,g:R \to R$$   be continuous functions. Then the value of the integral 

$$\int\limits_{ - \pi /2}^{\pi /2} {\left[ {f\left( x \right) + f\left( { - x} \right)} \right]\left[ {g\left( x \right) - g\left( { - x} \right)} \right]dx} $$ is

A. $$\pi $$
B. $$1$$
C. $$-1$$
D. $$0$$

**Answer:** D

---

### Q531. (JEE ADVANCED 1989 · medium)

Evaluate $$\int {\left( {\sqrt {\tan x}  + \sqrt {\cot x} } \right)dx} $$


**Answer:** $$\sqrt 2 {\tan ^{ - 1}}\left( {{{\sqrt {\tan x}  - \sqrt {\cot x} } \over {\sqrt 2 }}} \right) + C$$ 

---

### Q532. (JEE ADVANCED 1989 · easy)

If $$f$$ and $$g$$ are continuous function on $$\left[ {0,a} \right]$$ satisfying 

$$f\left( x \right) = f\left( {a - x} \right)$$ and $$g\left( x \right) + g\left( {a - x} \right) = 2,$$ 

then show that $$\int\limits_0^a {f\left( x \right)g\left( x \right)dx = \int\limits_0^a {f\left( x \right)dx} } $$


**Answer:** Solve it.

---

### Q533. (JEE ADVANCED 1989 · medium)

The value of $$\int\limits_{ - 2}^2 {\left| {1 - {x^2}} \right|dx} $$ is ...............


**Answer:** $$4$$

---

### Q534. (JEE ADVANCED 1988 · medium)

Evaluate $$\int\limits_0^1 {\log \left[ {\sqrt {1 - x}  + \sqrt {1 + x} } \right]dx} $$


**Answer:** $${1 \over 2}\left[ {\log 2 + {\pi  \over 2} - 1} \right]$$ 

---

### Q535. (JEE ADVANCED 1988 · medium)

The integral $$\int\limits_0^{1.5} {\left[ {{x^2}} \right]dx,} $$
Where [  ] denotes the greatest integer function, equals .............


**Answer:** $$2 - \sqrt 2 $$ 

---

### Q536. (JEE ADVANCED 1988 · easy)

The value of the integral $$\int\limits_0^{2a} {[{{f\left( x \right)} \over {\left\{ {f\left( x \right) + f\left( {2a - x} \right)} \right\}}}]\,dx} $$ is equal to $$a$$.

A. TRUE
B. FALSE

**Answer:** B

---

### Q537. (JEE ADVANCED 1987 · hard)

Evaluate :$$\,\,\int {\left[ {{{{{\left( {\cos 2x} \right)}^{1/2}}} \over {\sin x}}} \right]dx} $$


**Answer:** $${1 \over {\sqrt 2 }}\,\log \left[ {{{\sqrt 2  + \sqrt {1 - {{\tan }^2}x} } \over {\sqrt 2  - \sqrt {1 - {{\tan }^2}x} }}} \right] - \log \left( {\cot x + \sqrt {{{\cot }^2}x - 1} } \right) + C$$ 

---

### Q538. (JEE ADVANCED 1987 · hard)

$$f\left( x \right) = \left| {\matrix{
   {\sec x} & {\cos x} & {{{\sec }^2}x + \cot x\cos ec\,x}  \cr 
   {{{\cos }^2}x} & {{{\cos }^2}x} & {\cos e{c^2}x}  \cr 
   1 & {{{\cos }^2}x} & {{{\cos }^2}x}  \cr 

 } } \right|.$$

Then $$\int\limits_0^{\pi /2} {f\left( x \right)dx = .......} $$


**Answer:** $$ - \left( {{{15\pi  + {{32}^ \circ }} \over {60}}} \right)$$ 

---

### Q539. (JEE ADVANCED 1986 · medium)

Evaluate : $$\int\limits_0^\pi  {{{x\,dx} \over {1 + \cos \,\alpha \,\sin x}},0 < \alpha  < \pi } $$


**Answer:** $${{\pi \alpha } \over {\sin x}}$$ 

---

### Q540. (JEE ADVANCED 1985 · medium)

Evaluate the following $$\int {\sqrt {{{1 - \sqrt x } \over {1 + \sqrt x }}dx} } $$


**Answer:** $$ - 2\sqrt {1 - x}  + {\cos ^{ - 1}}\sqrt x  + \sqrt x \sqrt {1 - x}  + C$$ 

---

### Q541. (JEE ADVANCED 1985 · medium)

Evaluate the following : $$\,\,\int\limits_0^{\pi /2} {{{x\sin x\cos x} \over {{{\cos }^4}x + {{\sin }^4}x}}} dx$$


**Answer:** $${{{\pi ^2}} \over {16}}$$ 

---

### Q542. (JEE ADVANCED 1985 · easy)

For any integer $$n$$ the integral ...........

$$\int\limits_0^\pi  {{e^{{{\cos }^2}x}}{{\cos }^3}\left( {2n + 1} \right)xdx} $$ has the value

A. $$\pi $$
B. $$1$$
C. $$0$$
D. none of these

**Answer:** C

---

### Q543. (JEE ADVANCED 1984 · medium)

Evaluate the following $$\int {{{dx} \over {{x^2}{{\left( {{x^4} + 1} \right)}^{3/4}}}}} $$


**Answer:** $$ - {\left( {1 + {1 \over {{x^{ \to 4}}}}} \right)^{{\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 4$}}}} + C$$ 

---

### Q544. (JEE ADVANCED 1984 · easy)

Given a function $$f(x)$$ such that 

(i) it is integrable over every interval on the real line and 

(ii) $$f(t+x)=f(x),$$ for every $$x$$ and a real $$t$$, then show that 

the integral $$\int\limits_a^{a + 1} {f\,\,\left( x \right)} \,dx$$ is independent of a.


**Answer:** Solve it.

---

### Q545. (JEE ADVANCED 1984 · medium)

Evaluate the following $$\int\limits_0^{{1 \over 2}} {{{x{{\sin }^{ - 1}}x} \over {\sqrt {1 - {x^2}} }}dx} $$


**Answer:** $${{6 - \pi \sqrt 3 } \over {12}}$$ 

---

### Q546. (JEE ADVANCED 1983 · medium)

Evaluate : $$\int {{{\left( {x - 1} \right){e^x}} \over {{{\left( {x + 1} \right)}^3}}}dx} $$


**Answer:** $${{{e^x}} \over {{{\left( {x + 1} \right)}^2}}} + C$$ 

---

### Q547. (JEE ADVANCED 1983 · medium)

Evaluate : $$\int\limits_0^{\pi /4} {{{\sin x + \cos x} \over {9 + 16\sin 2x}}dx} $$


**Answer:** $${1 \over {20}}\log 3$$ 

---

### Q548. (JEE ADVANCED 1983 · easy)

The value of the integral $$\int\limits_0^{\pi /2} {{{\sqrt {\cot x} } \over {\sqrt {\cot x}  + \sqrt {\tan x} }}dx} $$ is

A. $$\pi /4$$
B. $$\pi /2$$
C. $$\pi $$
D. none of these

**Answer:** A

---

### Q549. (JEE ADVANCED 1982 · hard)

Find the value of $$\int\limits_{ - 1}^{3/2} {\left| {x\sin \,\pi \,x} \right|\,dx} $$


**Answer:** $${3 \over \pi } + {1 \over {{\pi ^2}}}$$ 

---

### Q550. (JEE ADVANCED 1982 · easy)

Show that $$\int\limits_0^\pi  {xf\left( {\sin x} \right)dx}  = {\pi  \over 2}\int\limits_0^\pi  {f\left( {\sin x} \right)dx.} $$


**Answer:** Solve it.

---

### Q551. (JEE ADVANCED 1981 · easy)

Evaluate $$\int {\left( {{e^{\log x}} + \sin x} \right)\cos x\,\,dx.} $$


**Answer:** $$x\sin x + \cos x - {1 \over 4}\cos 2x + C$$ 

---

### Q552. (JEE ADVANCED 1981 · easy)

Show that : $$\mathop {\lim }\limits_{n \to \infty } \left( {{1 \over {n + 1}} + {1 \over {n + 2}} + .... + {1 \over {6n}}} \right) = \log 6$$


**Answer:** Solve it.

---

### Q553. (JEE ADVANCED 1981 · easy)

The value of the definite integral $$\int\limits_0^1 {\left( {1 + {e^{ - {x^2}}}} \right)} \,\,dx$$

A. $$-1$$
B. $$2$$
C. $$1 + {e^{ - 1}}$$
D. none of these

**Answer:** D

---

### Q554. (JEE ADVANCED 1981 · medium)

Let $$a, b, c$$ be non-zero real numbers such that 

$$\int\limits_0^1 {\left( {1 + {{\cos }^8}x} \right)\left( {a{x^2} + bx + c} \right)dx = \int\limits_0^2 {\left( {1 + {{\cos }^8}x} \right)\left( {a{x^2} + bx + c} \right)dx.} } $$

Then the quadratic equation $$a{x^2} + bx + c = 0$$  has

A. no root in $$(0, 2)$$
B. at least one root in $$(0, 2)$$
C. a double root in $$(0, 2)$$
D. two imaginary roots

**Answer:** B

---

### Q555. (JEE ADVANCED 1979 · medium)

Evaluate $$\int {{{{x^2}dx} \over {{{\left( {a + bx} \right)}^2}}}} $$


**Answer:** $${1 \over {{b^3}}}\left[ {a + bx - 2a\log \left| {a + bx} \right| - {{{a^2}} \over {a + bx}}} \right] + C$$ 

---

### Q556. (JEE ADVANCED 1978 · medium)

Evaluate $$\int {{{\sin x} \over {\sin x - \cos x}}dx} $$


**Answer:** $${1 \over 2}\log \left| {\sin x - \cos x} \right| + {x \over 2} + C$$ 

---

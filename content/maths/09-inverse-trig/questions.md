# Inverse Trigonometric Functions — Previous-Year Questions

_127 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

Let $\alpha=3 \sin ^{-1}\left(\frac{6}{11}\right)$ and $\beta=3 \cos ^{-1}\left(\frac{4}{9}\right)$, where inverse trigonometric functions take only the principal values.

Given below are two statements :

**Statement I :** $\quad \cos (\alpha+\beta)>0$.

**Statement II :** $\quad \cos (\alpha)In the light of the above statements, choose the correct answer from the options given below :

A. Both Statement I and Statement II are true
B. Both Statement I and Statement II are false
C. Statement I is true but Statement II is false
D. $$ \text { Statement I is false but Statement II is true } $$

**Answer:** A

<details><summary>Solution</summary>

$\frac{1}{2}<\frac{6}{11}<\frac{1}{\sqrt{2}} \Rightarrow \sin ^{-1}\left(\frac{1}{2}\right)<\sin ^{-1}\left(\frac{6}{11}\right)<\sin ^{-1}\left(\frac{1}{\sqrt{2}}\right)$ ....(i)

$$  \Rightarrow 3 \sin ^{-1}\left(\frac{1}{2}\right)<3 \sin ^{-1}\left(\frac{6}{11}\right)<3 \sin ^{-1}\left(\frac{1}{\sqrt{2}}\right) \Rightarrow \frac{\pi}{2}<\alpha<\frac{3 \pi}{4} \Rightarrow \cos \alpha<0 \ldots . . (ii) $$

$\frac{4}{9}<\frac{1}{2}<\frac{1}{\sqrt{2}} \Rightarrow \cos ^{-1}\left(\frac{4}{9}\right)>\frac{\pi}{3}>\frac{\pi}{4}$

$$  \Rightarrow 3 \cos ^{-1}\left(\frac{4}{9}\right)>\pi>\frac{3 \pi}{4} \Rightarrow \beta>\pi \ldots \ldots (ii)  $$

Inequalities $(i)$ and $(i \boldsymbol{i})$ shows the mathematical logic for $\alpha+\beta>\frac{\pi}{2}+\pi$

$\Rightarrow \cos (\boldsymbol{\alpha}+\boldsymbol{\beta})>0 \ldots \ldots$ (iii)

From equations (i) and (iii) we can conclude :

$$ \begin{array}{|l|l|l|} \hline \text { Statement } & \text { I } & \text { II } \\ \hline \text { True } & \text { Yes } & \text { Yes } \\ \hline \end{array} $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1moxad8sq/a46a13d4-1033-41dc-b949-df53aa7ba5f9/01bac2a0-4b11-11f1-8353-79c9d062302a/file-6y3zli1moxad8sr.png)

</details>

---

### Q2. (JEE MAIN 2026 · easy)

If $\sin \left(\tan ^{-1}(x \sqrt{2})\right)=\cot \left(\sin ^{-1} \sqrt{1-x^2}\right), x \in(0,1)$, then the value of $x$ is:

A. $\frac{1}{2}$
B. ${\frac{1}{3}}$
C. $\frac{2}{3}$
D. $\frac{5}{8}$

**Answer:** A

<details><summary>Solution</summary>

Let us solve

$$ \sin\left(\tan^{-1}(x\sqrt{2})\right)=\cot\left(\sin^{-1}\sqrt{1-x^2}\right), \qquad x\in(0,1) $$

step by step.

Step 1: Simplify the left-hand side

Let

$$ \theta=\tan^{-1}(x\sqrt{2}) $$

Then

$$ \tan\theta=x\sqrt{2} $$

We know that if $\tan\theta=\dfrac{\text{opposite}}{\text{adjacent}}$, then we can take

- opposite $=x\sqrt{2}$

- adjacent $=1$

So hypotenuse is

$$ \sqrt{1+(x\sqrt{2})^2}=\sqrt{1+2x^2} $$

Hence,

$$ \sin\theta=\frac{x\sqrt{2}}{\sqrt{1+2x^2}} $$

Therefore,

$$ \sin\left(\tan^{-1}(x\sqrt{2})\right)=\frac{x\sqrt{2}}{\sqrt{1+2x^2}} $$

Step 2: Simplify the right-hand side

Let

$$ \phi=\sin^{-1}\sqrt{1-x^2} $$

Then

$$ \sin\phi=\sqrt{1-x^2} $$

Since $x\in(0,1)$, we have $\sqrt{1-x^2}\in(0,1)$, so $\phi$ is acute.

Now,

$$ \cos\phi=\sqrt{1-\sin^2\phi} = \sqrt{1-(1-x^2)} = \sqrt{x^2} = x $$

because $x>0$.

Therefore,

$$ \cot\phi=\frac{\cos\phi}{\sin\phi} =\frac{x}{\sqrt{1-x^2}} $$

So,

$$ \cot\left(\sin^{-1}\sqrt{1-x^2}\right)=\frac{x}{\sqrt{1-x^2}} $$

Step 3: Equate both sides

Now the given equation becomes

$$ \frac{x\sqrt{2}}{\sqrt{1+2x^2}}=\frac{x}{\sqrt{1-x^2}} $$

Since $x\in(0,1)$, we have $x\neq 0$, so divide both sides by $x$:

$$ \frac{\sqrt{2}}{\sqrt{1+2x^2}}=\frac{1}{\sqrt{1-x^2}} $$

Step 4: Cross multiply

$$ \sqrt{2}\,\sqrt{1-x^2}=\sqrt{1+2x^2} $$

Now square both sides:

$$ 2(1-x^2)=1+2x^2 $$

$$ 2-2x^2=1+2x^2 $$

$$ 1=4x^2 $$

$$ x^2=\frac{1}{4} $$

Since $x\in(0,1)$,

$$ x=\frac{1}{2} $$

Final Answer

$$ \boxed{\frac{1}{2}} $$

So, the correct option is **Option A**.

</details>

---

### Q3. (JEE MAIN 2026 · medium)

Let $0<\alpha<1, \beta=\frac{1}{3 \alpha}$ and $\tan ^{-1}(1-\alpha)+\tan ^{-1}(1-\beta)=\frac{\pi}{4}$. Then $6(\alpha+\beta)$ is equal to:

A. 6
B. 7
C. 8
D. 9

**Answer:** B

<details><summary>Solution</summary>

Let  

$$ A=\tan^{-1}(1-\alpha), \qquad B=\tan^{-1}(1-\beta) $$

and it is given that

$$ A+B=\frac{\pi}{4}. $$

Also,

$$ 0We have to find $6(\alpha+\beta)$.

Using the tangent addition formula,

$$ \tan(A+B)=\frac{\tan A+\tan B}{1-\tan A \tan B}. $$

Since

$$ A+B=\frac{\pi}{4}, $$

we get

$$ \tan(A+B)=1. $$

Now,

$$ \tan A=1-\alpha,\qquad \tan B=1-\beta. $$

So,

$$ \frac{(1-\alpha)+(1-\beta)}{1-(1-\alpha)(1-\beta)}=1. $$

Simplifying the numerator:

$$ (1-\alpha)+(1-\beta)=2-\alpha-\beta. $$

Now simplify the denominator:

$$ 1-(1-\alpha)(1-\beta) =1-(1-\alpha-\beta+\alpha\beta) =\alpha+\beta-\alpha\beta. $$

Hence,

$$ \frac{2-\alpha-\beta}{\alpha+\beta-\alpha\beta}=1. $$

Therefore,

$$ 2-\alpha-\beta=\alpha+\beta-\alpha\beta. $$

So,

$$ 2=2\alpha+2\beta-\alpha\beta. $$

Now use

$$ \beta=\frac{1}{3\alpha}. $$

Substituting:

$$ 2=2\alpha+\frac{2}{3\alpha}-\alpha\cdot \frac{1}{3\alpha}. $$

Since

$$ \alpha\cdot \frac{1}{3\alpha}=\frac{1}{3}, $$

we get

$$ 2=2\alpha+\frac{2}{3\alpha}-\frac{1}{3}. $$

Add $\frac{1}{3}$ to both sides:

$$ \frac{7}{3}=2\alpha+\frac{2}{3\alpha}. $$

Multiply by $3\alpha$:

$$ 7\alpha=6\alpha^2+2. $$

So,

$$ 6\alpha^2-7\alpha+2=0. $$

Factorising:

$$ (3\alpha-2)(2\alpha-1)=0. $$

Thus,

$$ \alpha=\frac{2}{3}\quad \text{or}\quad \alpha=\frac{1}{2}. $$

Now find $\beta=\frac{1}{3\alpha}$.

Case 1:

If

$$ \alpha=\frac{2}{3}, $$

then

$$ \beta=\frac{1}{2}. $$

So,

$$ \alpha+\beta=\frac{2}{3}+\frac{1}{2}=\frac{7}{6}. $$

Hence,

$$ 6(\alpha+\beta)=7. $$

Case 2:

If

$$ \alpha=\frac{1}{2}, $$

then

$$ \beta=\frac{2}{3}. $$

Again,

$$ \alpha+\beta=\frac{1}{2}+\frac{2}{3}=\frac{7}{6}. $$

Hence,

$$ 6(\alpha+\beta)=7. $$

Therefore, the required value is

$$ \boxed{7} $$

So, the correct option is **Option B**.

</details>

---

### Q4. (JEE MAIN 2026 · medium)

Considering the principal values of inverse trigonometric functions, the value of the expression

$$\tan \left( 2 \sin^{-1}\left( \frac{2}{\sqrt{13}} \right) - 2 \cos^{-1}\left( \frac{3}{\sqrt{10}} \right) \right)$$is equal to :

A. $ \frac{33}{56} $
B. $ -\frac{33}{56} $
C. $ -\frac{16}{63} $
D. $ \frac{16}{63} $

**Answer:** A

<details><summary>Solution</summary>

Simplify the individual components

Let $\alpha=\sin ^{-1}\left(\frac{2}{\sqrt{13}}\right)$ and $\beta=\cos ^{-1}\left(\frac{3}{\sqrt{10}}\right)$.

- For $\alpha$ : Since $\sin \alpha=\frac{2}{\sqrt{13}}$, using Pythagoras' theorem (base $=\sqrt{(\sqrt{13})^2-2^2}=3$ ), we get:

$$ \tan \alpha=\frac{2}{3} $$

- For $\beta$ : Since $\cos \beta=\frac{3}{\sqrt{10}}$, using Pythagoras' theorem (perpendicular $= \sqrt{(\sqrt{10})^2-3^2}=1$ ), we get:

$$ \tan \beta=\frac{1}{3} $$

Rewrite the expression

The expression becomes: $\tan (2 \alpha-2 \beta)=\tan [2(\alpha-\beta)]$.

First, find $\tan (\alpha-\beta)$ using the formula $\tan (A-B)=\frac{\tan A-\tan B}{1+\tan A \tan B}$

$$ \tan (\alpha-\beta)=\frac{\frac{2}{3}-\frac{1}{3}}{1+\left(\frac{2}{3} \cdot \frac{1}{3}\right)}=\frac{\frac{1}{3}}{1+\frac{2}{9}}=\frac{\frac{1}{3}}{\frac{11}{9}}=\frac{1}{3} \cdot \frac{9}{11}=\frac{3}{11} $$

- Calculate the final value

Now, use the double angle formula $\tan (2 \theta)=\frac{2 \tan \theta}{1-\tan ^2 \theta}$, where $\theta=(\alpha-\beta)$ :

$$ \begin{gathered} \tan [2(\alpha-\beta)]=\frac{2\left(\frac{3}{11}\right)}{1-\left(\frac{3}{11}\right)^2} \\ \tan [2(\alpha-\beta)]=\frac{\frac{6}{11}}{1-\frac{9}{121}}=\frac{\frac{6}{11}}{\frac{112}{121}} \\ \tan [2(\alpha-\beta)]=\frac{6}{11} \cdot \frac{121}{112}=\frac{6 \cdot 11}{112}=\frac{66}{112}=\frac{33}{56} \end{gathered} $$

</details>

---

### Q5. (JEE MAIN 2026 · medium)

If the domain of the function $f(x)=\sin ^{-1}\left(\frac{1}{x^2-2 x-2}\right)$, is $(-\infty, \alpha] \cup[\beta, \gamma] \cup[\delta, \infty)$, then $\alpha+\beta+\gamma+\delta$ is equal to

A. 4
B. 2
C. 5
D. 3

**Answer:** A

<details><summary>Solution</summary>

Domain of $\sin ^{-1} \theta$ is $-1 \leq \theta \leq 1$

$f(x)=\sin ^{-1}\left(\frac{1}{x^2-2 x-2}\right)$ is defined if $-1 \leq \frac{1}{x^2-2 x-2} \leq 1$

s.t $\frac{1}{x^2-2 x-2} \geq-1$ and $\frac{1}{x^2-2 x-2} \leq 1$

so these two inequality and final solution will be intersection of solution of these two inequality.

solve $\frac{1}{x^2-2 x-2} \geq-1$

$$ \begin{aligned} & \frac{1}{x^2-2 x-2}+1 \geq 0 \\ & \frac{1+x^2-2 x-2}{x^2-2 x-2} \geq 0 \\ & \frac{\left(x^2-2 x-1\right)}{x^2-2 x-2} \geq 0 \end{aligned} $$

roots of $x^2-2 x-1$ is $x=\frac{2 \pm \sqrt{4+4}}{2}=1 \pm \sqrt{2}$

roots of $x^2-2 x-2$ is $x=\frac{2 \pm \sqrt{4+8}}{2}=1 \pm \sqrt{3}$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm6m2bx9/0b8752c1-bde5-4f23-8c5d-2eed3fd06af5/278058d0-14cd-11f1-a532-8dc588f40075/file-jaoe38c1mm6m2bxa.png)
$$ \begin{aligned} & \text { so, } x \in(-\infty, 1-\sqrt{3}) \cup[1-\sqrt{2}, 1+\sqrt{2}] \cup(1+\sqrt{3}, \infty)-S_1 \\ & \text { solve } \frac{1}{x^2-2 x-2} \leq 1 \\ & \frac{1}{x^2-2 x-2}-1 \leq 0 \\ & \frac{1-x^2+2 x+2}{x^2-2 x-2} \leq 0 \\ & \frac{3-x^2+2 x}{x^2-2 x-2} \leq 0 \\ & \frac{x^2-2 x-3}{x^2-2 x-2} \geq 0 \text { multiply by }-1 \text { sign of inequality change } \\ & \text { roots of } x^2-2 x-3 \text { is } x=\frac{2 \pm \sqrt{4+12}}{2}=3,-1 \\ & \text { roots of } x^2-2 x-2 \text { is } x=1 \pm \sqrt{3} \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm6m2cet/364f014e-2a25-47cb-a991-738c56e1bc6e/27e0c850-14cd-11f1-a532-8dc588f40075/file-jaoe38c1mm6m2ceu.png)
$$ x \in(-\infty,-1] \cup(1-\sqrt{3}, 1+\sqrt{3}) \cup[3, \infty)-S_2 $$

taking intersection of $S_1 \& S_2$ for final solution.

so domain of $f(x)$ is $x \in(-\infty,-1] \cup[1-\sqrt{2}, 1+\sqrt{2}] \cup[3, \infty)$

compare this with given domain $x \in(-\infty, \alpha] \cup[\beta, \gamma] \cup[\delta, \infty)$

$$ \begin{aligned} & \text { so, } \alpha=-1, \beta=1-\sqrt{2}, \gamma=1+\sqrt{2}, \delta=3 \\ & \alpha+\beta+\gamma+\delta=-1+1-\sqrt{2}+1+\sqrt{2}+3=4 \end{aligned} $$

</details>

---

### Q6. (JEE MAIN 2026 · medium)

The number of solutions of $\tan ^{-1} 4 x+\tan ^{-1} 6 x=\frac{\pi}{6}$, where $-\frac{1}{2 \sqrt{6}} < x < \frac{1}{2 \sqrt{6}}$, is equal to :

A. 2
B. 0
C. 3
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} &\tan ^{-1} 4 x+\tan ^{-1} 6 x=\frac{\pi}{6}\\ &\begin{aligned} & \tan ^{-1}\left(\frac{10 x}{1-24 x^2}\right)=\frac{\pi}{6} \\ & 24 x^2+10 \sqrt{3} x-1=0 \\ & x=\frac{-5 \sqrt{3} \pm 3 \sqrt{14}}{24} \end{aligned} \end{aligned} $$

</details>

---

### Q7. (JEE MAIN 2026 · medium)

If the domain of the function $f(x)=\cos ^{-1}\left(\frac{2 x-5}{11-3 x}\right)+\sin ^{-1}\left(2 x^2-3 x+1\right)$ is the interval $[\alpha, \beta]$, then $\alpha+2 \beta$ is equal to :

A. 5
B. 2
C. 3
D. 1

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm0ry90u/cddac1e2-a152-41b8-8899-b743bbb2bc78/78e714e0-1197-11f1-991d-6b24cf51586e/file-jaoe38c1mm0ry90v.png)$$ \text { (1) } \frac{2 x-5}{11-3 x}-1 \leq 0 $$

$$ \begin{aligned} & \Rightarrow \frac{2 x-5-11+3 x}{11-3 x} \leq 0 \\ & \Rightarrow \frac{5 x-16}{11-3 x} \leq 0 \\ & \Rightarrow x \in\left(-\infty, \frac{16}{5}\right] \cup\left(\frac{11}{3}, \infty\right) \ldots \text { (i) } \end{aligned} $$

$$ \text { } \begin{aligned} (2) & \frac{2 x-5}{11-3 x} \geq-1 \\ & \Rightarrow \frac{2 x-5}{11-3 x}+1 \geq 0 \\ & \Rightarrow \frac{6-x}{11-3 x} \geq 0 \\ & \Rightarrow \frac{x-6}{3 x-11} \geq 0 \\ & \Rightarrow x \in\left(-\infty, \frac{11}{3}\right) \cup[6, \infty) \ldots \text { (ii) } \end{aligned} $$

$$ \text {  } \begin{array}{r}(3) 2 x^2-3 x+1 \leq 1 \\ \Rightarrow \quad x(2 x-3) \leq 0 \\ x \in\left[0, \frac{3}{2}\right] \end{array} $$

$$ \text {  } \begin{gathered}(4) 2 x^2-3 x+1 \geq-1 \\ \Rightarrow 2 x^2-3 x+2 \geq 0 \\\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, x \in R \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(iv)\end{gathered} $$

$$ \begin{aligned} &\text { taking intersection of (i), (ii), (iii), (iv) }\\ &\begin{aligned} x & \in\left[0, \frac{3}{2}\right] \\ \therefore \quad & \alpha+2 \beta \\ & =3 \end{aligned} \end{aligned} $$

</details>

---

### Q8. (JEE MAIN 2026 · medium)

If $\frac{\pi}{4}+\sum\limits_{p=1}^{11} \tan ^{-1}\left(\frac{2^{p-1}}{1+2^{2 p-1}}\right)=\alpha$, then $\tan \alpha$ is equal to $\_\_\_\_$ .


**Answer:** 2048

<details><summary>Solution</summary>

Use the identity

$$ \tan^{-1}\left(\frac{x-y}{1+xy}\right)=\tan^{-1}x-\tan^{-1}y $$

when $xy>-1$.

Now observe the given term:

$$ \frac{2^{p-1}}{1+2^{2p-1}} $$

We want to write it in the form

$$ \frac{x-y}{1+xy} $$

Take

$$ x=2^p,\qquad y=2^{p-1} $$

Then

$$ x-y=2^p-2^{p-1}=2^{p-1} $$

and

$$ xy=2^p\cdot 2^{p-1}=2^{2p-1} $$

So,

$$ \frac{2^{p-1}}{1+2^{2p-1}} = \frac{2^p-2^{p-1}}{1+2^p\cdot 2^{p-1}} $$

Hence,

$$ \tan^{-1}\left(\frac{2^{p-1}}{1+2^{2p-1}}\right) = \tan^{-1}(2^p)-\tan^{-1}(2^{p-1}) $$

Therefore,

$$ \sum_{p=1}^{11}\tan^{-1}\left(\frac{2^{p-1}}{1+2^{2p-1}}\right) = \sum_{p=1}^{11}\left[\tan^{-1}(2^p)-\tan^{-1}(2^{p-1})\right] $$

This is a telescoping sum:

$$ = \left(\tan^{-1}2-\tan^{-1}1\right) +\left(\tan^{-1}4-\tan^{-1}2\right) +\cdots+ \left(\tan^{-1}2^{11}-\tan^{-1}2^{10}\right) $$

So all middle terms cancel, and we get

$$ \sum_{p=1}^{11}\tan^{-1}\left(\frac{2^{p-1}}{1+2^{2p-1}}\right) = \tan^{-1}(2^{11})-\tan^{-1}(1) $$

Since

$$ \tan^{-1}(1)=\frac{\pi}{4} $$

given

$$ \alpha=\frac{\pi}{4}+\sum_{p=1}^{11}\tan^{-1}\left(\frac{2^{p-1}}{1+2^{2p-1}}\right) $$

becomes

$$ \alpha=\frac{\pi}{4}+\tan^{-1}(2^{11})-\frac{\pi}{4} =\tan^{-1}(2^{11}) $$

Thus,

$$ \tan\alpha=\tan\left(\tan^{-1}(2^{11})\right)=2^{11}=2048 $$

So, the answer is

$$ \boxed{2048} $$

</details>

---

### Q9. (JEE MAIN 2026 · medium)

If $k=\tan \left(\frac{\pi}{4}+\frac{1}{2} \cos ^{-1}\left(\frac{2}{3}\right)\right)+\tan \left(\frac{1}{2} \sin ^{-1}\left(\frac{2}{3}\right)\right)$, then 

the number of solutions of the equation $\sin ^{-1}(k x-1)=\sin ^{-1} x-\cos ^{-1} x$ is $\_\_\_\_$.


**Answer:** 1

<details><summary>Solution</summary>

Given :

$$ k=\tan \left(\frac{\pi}{4}+\frac{1}{2} \cos ^{-1}\left(\frac{2}{3}\right)\right)+\tan \left(\frac{1}{2} \sin ^{-1}\left(\frac{2}{3}\right)\right) $$

Let $\cos ^{-1} \frac{2}{3}=\theta$, so $\sin ^{-1} \frac{2}{3}=\frac{\pi}{2}-\theta$

$k=\tan \left(\frac{\pi}{4}+\frac{\theta}{2}\right)+\tan \left(\frac{\pi}{4}-\frac{\theta}{2}\right)$

$$\Rightarrow $$ $k=\frac{1+\tan \frac{\theta}{2}}{1-\tan \frac{\theta}{2}}+\frac{1-\tan \frac{\theta}{2}}{1+\tan \frac{\theta}{2}}$

$$\Rightarrow $$ $k=\frac{\left(1+\tan \frac{\theta}{2}\right)^2+\left(1-\tan \frac{\theta}{2}\right)^2}{\left(1-\tan \frac{\theta}{2}\right)\left(1+\tan \frac{\theta}{2}\right)}$

$$\Rightarrow $$ $k=\frac{1+\tan ^2 \frac{\theta}{2}+2 \tan \frac{\theta}{2}+1+\tan ^2 \frac{\theta}{2}-2 \tan \frac{\theta}{2}}{\left(1-\tan \frac{\theta}{2}\right)\left(1+\tan \frac{\theta}{2}\right)}$

$$ k=\frac{2\left(1+\tan ^2 \frac{\theta}{2}\right)}{\left(1-\tan ^2 \frac{\theta}{2}\right)} $$

Using the identity $\cos 2 x=\frac{1-\tan ^2 x}{1+\tan ^2 x}$ : 

$k=\frac{2}{\cos \theta}$

$$ \begin{aligned} & \text { Since } \theta=\cos ^{-1} \frac{2}{3} \Rightarrow \cos \theta=\frac{2}{3} \\ & k=\frac{2}{2 / 3}=3 \end{aligned} $$

Solving the main equation :

$$ \sin ^{-1}(k x-1)=\sin ^{-1} x-\cos ^{-1} x $$

Put $k=3$ :

$\sin ^{-1}(3 x-1)=\sin ^{-1} x-\left(\frac{\pi}{2}-\sin ^{-1} x\right)$

$$\Rightarrow $$ $\sin ^{-1}(3 x-1)=2 \sin ^{-1} x-\frac{\pi}{2}$ ......(1)

Domain of $\sin ^{-1}(3 x-1) \Rightarrow 3 x-1 \in[-1,1] \Rightarrow x \in\left[0, \frac{2}{3}\right]$

Domain of $\sin ^{-1} x \Rightarrow x \in[-1,1]$

Intersection domain of Equation 1 is $x \in\left[0, \frac{2}{3}\right]$

Take sine of both sides of Equation 1:

$$ 3 x-1=\sin \left(2 \sin ^{-1} x-\frac{\pi}{2}\right) $$

$$\Rightarrow $$ $$ 3 x-1=-\cos \left(2 \sin ^{-1} x\right) $$

Using $\cos 2 A=1-2 \sin ^2 A$ :

$$ 3 x-1=-\left(1-2\left(\sin \left(\sin ^{-1} x\right)\right)^2\right) $$

$$\Rightarrow $$ $3 x-1=2 x^2-1$

$$\Rightarrow $$ $3 x=2 x^2 \Rightarrow x(2 x-3)=0$

$$\Rightarrow $$ $$ x=0 \text { or } x=\frac{3}{2} $$

$\frac{3}{2}$ is outside the domain.

So, $x=0$ is the only solution.

Number of solutions $=1$.

</details>

---

### Q10. (JEE MAIN 2026 · medium)

Let the maximum value of $\left(\sin ^{-1} x\right)^2+\left(\cos ^{-1} x\right)^2$ for $x \in\left[-\frac{\sqrt{3}}{2}, \frac{1}{\sqrt{2}}\right]$ be $\frac{\mathrm{m}}{\mathrm{n}} \pi^2$, where $\operatorname{gcd}(\mathrm{m}, \mathrm{n})=1$. Then $\mathrm{m}+\mathrm{n}$ is equal to $\_\_\_\_$。


**Answer:** 65

<details><summary>Solution</summary>

$ f(x)=\left(\sin^{-1}x\right)^2+\left(\cos^{-1}x\right)^2,\qquad x\in\left[-\frac{\sqrt3}{2},\frac1{\sqrt2}\right] $

For $x\in[-1,1]$,

$ \sin^{-1}x+\cos^{-1}x=\frac{\pi}{2}. $

Let $a=\sin^{-1}x$. Then $\cos^{-1}x=\frac{\pi}{2}-a$, and

$ f= a^2+\left(\frac{\pi}{2}-a\right)^2 =2a^2-\pi a+\frac{\pi^2}{4}. $

This is a quadratic in $a$ opening upward, so its maximum on the allowed interval occurs at an endpoint of $a$.

Now,

$ x=-\frac{\sqrt3}{2}\Rightarrow a=-\frac{\pi}{3},\qquad x=\frac1{\sqrt2}\Rightarrow a=\frac{\pi}{4}. $

Evaluate $f$:

- At $a=\frac{\pi}{4}$: this is the vertex, giving the **minimum**.

- At $a=-\frac{\pi}{3}$:

$ f=\left(-\frac{\pi}{3}\right)^2+\left(\frac{5\pi}{6}\right)^2 =\frac{\pi^2}{9}+\frac{25\pi^2}{36} =\frac{29\pi^2}{36}. $

Hence the maximum value is

$ \frac{m}{n}\pi^2=\frac{29}{36}\pi^2, $

with $\gcd(29,36)=1$.

$ \boxed{m+n=65} $

</details>

---

### Q11. (JEE ADVANCED 2026 · easy)

**Considering only the principal values of the inverse trigonometric functions, the value of**

 $$\cot^{-1}(\cot(-11)) + 10 \sin\left(2 \cos^{-1}\left(\frac{1}{\sqrt{2}}\right)\right) + 10\sin(2 \tan^{-1}(2))$$

is

A. $3\pi + 7$
B. $7$
C. $4\pi + 7$
D. $3\pi - 5$

**Answer:** C

<details><summary>Solution</summary>

We need to find the value of

$$\cot^{-1}(\cot(-11)) + 10\sin\left(2\cos^{-1}\left(\frac{1}{\sqrt{2}}\right)\right) + 10\sin(2\tan^{-1}(2))$$

**Simplify** $ \cot^{-1}(\cot(-11)) $

The principal value of $ \cot^{-1}x $ lies in the interval $ (0, \pi) $.  

We need to find an angle in this range that has the same cotangent as $ -11 $.

Now, $ -11 $ radians is less than $ 0 $. If we add multiples of $ \pi $ till it falls in $ (0, \pi) $, we get $ 4\pi - 11 $, which lies in $ (0, \pi) $.

Hence, $ \cot^{-1}(\cot(-11)) = 4\pi - 11 $.

Simplify $ 10\sin\left(2\cos^{-1}\left(\frac{1}{\sqrt{2}}\right)\right) $

Let $ \cos^{-1}\left(\frac{1}{\sqrt{2}}\right) = \alpha $. Then, $ \cos \alpha = \frac{1}{\sqrt{2}} $.  

This gives $ \alpha = \frac{\pi}{4} $.

Now, $ 2\alpha = \frac{\pi}{2} $.  

$\sin\left(2\alpha\right) = \sin\left(\frac{\pi}{2}\right) = 1.$

Therefore, this term becomes $ 10 \times 1 = 10.$

 Simplify $ 10\sin(2\tan^{-1}2) $

Let $ \tan^{-1}2 = \theta $, so $ \tan\theta = 2 $. Here, $ \theta \in \left(0, \frac{\pi}{2}\right) $.

We use the double angle formula:  

$\sin(2\theta) = \frac{2\tan\theta}{1+\tan^2\theta} = \frac{2\times 2}{1 + 2^2} = \frac{4}{5}.$

Hence, $ 10\sin(2\tan^{-1}2) = 10 \times \frac{4}{5} = 8.$

** Combine all terms**

$$\cot^{-1}(\cot(-11)) + 10\sin\left(2\cos^{-1}\left(\frac{1}{\sqrt{2}}\right)\right) + 10\sin(2\tan^{-1}(2))$$

$$= (4\pi - 11) + 10 + 8$$

$$= 4\pi + 7$$

**Final Answer:** $ 4\pi + 7 $

</details>

---

### Q12. (JEE MAIN 2025 · hard)

The value of $ \cot^{-1} \left( \frac{\sqrt{1 + \tan^2(2)} - 1}{\tan(2)} \right) - \cot^{-1} \left( \frac{\sqrt{1 + \tan^2\left(\frac{1}{2}\right)} + 1}{\tan\left(\frac{1}{2}\right)} \right) $ is equal to

A. $ \pi - \frac{3}{2} $
B. $ \pi + \frac{5}{2} $
C. $ \pi - \frac{5}{4} $
D. $ \pi + \frac{3}{2} $

**Answer:** C

<details><summary>Solution</summary>

$\cot ^{-1}\left(\frac{|\sec 2|-1}{\tan 2}\right)-\cot ^{-1}\left(\frac{\left|\sec \frac{1}{2}\right|+1}{\tan \frac{1}{2}}\right)$

$$\begin{aligned}
& =\cot ^{-1}\left(\frac{-1-\cos 2}{\sin 2}\right)-\cot ^{-1}\left(\frac{1+\cos \frac{1}{2}}{\sin \frac{1}{2}}\right) \\
& =\pi-\cot ^{-1}(\cot 1)-\cot ^{-1}\left(\cot \frac{1}{4}\right) \\
& =\pi-1-\frac{1}{4}=\pi-\frac{5}{4}
\end{aligned}$$

</details>

---

### Q13. (JEE MAIN 2025 · medium)

The sum of the infinite series $\cot ^{-1}\left(\frac{7}{4}\right)+\cot ^{-1}\left(\frac{19}{4}\right)+\cot ^{-1}\left(\frac{39}{4}\right)+\cot ^{-1}\left(\frac{67}{4}\right)+\ldots$. is :

A. $\frac{\pi}{2}+\cot ^{-1}\left(\frac{1}{2}\right)$
B. $\frac{\pi}{2}-\cot ^{-1}\left(\frac{1}{2}\right)$
C. $\frac{\pi}{2}-\tan ^{-1}\left(\frac{1}{2}\right)$
D. $\frac{\pi}{2}+\tan ^{-1}\left(\frac{1}{2}\right)$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \cot ^{-1}\left(\frac{7}{4}\right)+\cot ^{-1}\left(\frac{19}{4}\right)+\cot ^{-1}\left(\frac{39}{4}\right)+\cot ^{-1}\left(\frac{67}{4}\right)+\ldots \\
& T_r=\cot ^{-1}\left(\frac{4 r^2+3}{4}\right) \\
& T_r=\tan ^{-1}\left(\frac{1}{\left(\frac{3}{4}+r^2\right)}\right)
\end{aligned}$$

$$\begin{aligned}
& T_r=\tan ^{-1}\left(\frac{\left(r+\frac{1}{2}\right)-\left(r-\frac{1}{2}\right)}{1+r^2-1 / 4}\right) \\
& T_r=\tan ^{-1}\left(\frac{\left(r+\frac{1}{2}\right)-\left(r-\frac{1}{2}\right)}{1+\left(r+\frac{1}{2}\right)\left(r-\frac{1}{2}\right)}\right) \\
& T_r=\tan ^{-1}\left(r+\frac{1}{2}\right)-\tan ^{-1}\left(r-\frac{1}{2}\right) \\
& T_1=\tan ^{-1}\left(\frac{3}{2}\right)-\tan ^{-1}\left(\frac{1}{2}\right)
\end{aligned}$$

$$\begin{aligned}
& T_2=\tan ^{-1}\left(\frac{5}{2}\right)-\tan ^{-1}\left(\frac{3}{2}\right) \\
& \vdots \qquad\qquad \vdots \qquad \qquad\qquad \vdots \\
& T_n=\tan ^{-1}\left(\frac{2 n+1}{2}\right)-\tan ^{-1}\left(\frac{1}{2}\right) \\
& \Sigma T_r=\tan ^{-1}\left(\frac{2 n+1}{2}\right)-\tan ^{-1}\left(\frac{1}{2}\right) \\
& \Sigma T_r=\frac{\pi}{2}-\tan ^{-1}\left(\frac{1}{2}\right)
\end{aligned}$$

</details>

---

### Q14. (JEE MAIN 2025 · medium)

Considering the principal values of the inverse trigonometric functions, $\sin ^{-1}\left(\frac{\sqrt{3}}{2} x+\frac{1}{2} \sqrt{1-x^2}\right),-\frac{1}{2}< x<\frac{1}{\sqrt{2}}$, is equal to

A. $\frac{-5 \pi}{6}-\sin ^{-1} x$
B. $\frac{5 \pi}{6}-\sin ^{-1} x$
C. $\frac{\pi}{6}+\sin ^{-1} x$
D. $\frac{\pi}{4}+\sin ^{-1} x$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \sin ^{-1}\left(\frac{\sqrt{3}}{2} x+\frac{1}{2} \sqrt{1-x^2}\right),-\frac{1}{2}0
\end{aligned}$$

$\begin{aligned} \sin ^{-1}\left(\frac{\sqrt{3}}{2} \cos \theta+\frac{1}{2} \sin \theta\right)=\sin ^{-1}( & \left.\sin \left(\frac{\pi}{3}+\theta\right)\right) \\ & \frac{\pi}{3}+\theta \in\left(\frac{7 \pi}{2}, \pi\right)\end{aligned}$

$$\begin{aligned}
& =\sin ^{-1}\left(\sin \left(\pi-\left(\frac{\pi}{3}+\theta\right)\right)\right) \\
& =\sin ^{-1}\left(\sin \left(\frac{2 \pi}{3}-\theta\right)\right) \\
& =\frac{2 \pi}{3}-\theta \\
& =\frac{2 \pi}{3}-\cos ^{-1} x \\
& =\frac{2 \pi}{3}-\left(\frac{\pi}{2}-\sin ^{-1} x\right) \\
& =\frac{\pi}{6}+\sin ^{-1} x
\end{aligned}$$

</details>

---

### Q15. (JEE MAIN 2025 · medium)

Let [x] denote the greatest integer less than or equal to x. Then the domain of $ f(x) = \sec^{-1}(2[x] + 1) $ is:

A. $(-\infty, \infty)$
B. $(-\infty, \infty)- \{0\}$
C. $(-\infty, -1] \cup [0, \infty)$
D. $(-\infty, -1] \cup [1, \infty)$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& 2[\mathrm{x}]+1 \leq-1 \text { or } 2[\mathrm{x}]+1 \geq 1 \\
& \Rightarrow[\mathrm{x}] \leq-1 \cup[\mathrm{x}] \geq 0 \\
& \Rightarrow \mathrm{x} \in(-\infty, 0) \cup \mathrm{x} \in[0, \infty) \\
& \Rightarrow \mathrm{x} \in(-\infty, \infty)
\end{aligned}$$

</details>

---

### Q16. (JEE MAIN 2025 · medium)

$\cos \left(\sin ^{-1} \frac{3}{5}+\sin ^{-1} \frac{5}{13}+\sin ^{-1} \frac{33}{65}\right)$ is equal to:

A. $\frac{33}{65}$
B. 1
C. $\frac{32}{65}$
D. 0

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \cos \left(\sin ^{-1} \frac{3}{5}+\sin ^{-1} \frac{5}{13}+\sin ^{-1} \frac{33}{65}\right) \\
& \cos \left(\tan ^{-1} \frac{3}{4}+\tan ^{-1} \frac{5}{12}+\tan ^{-1} \frac{33}{56}\right) \\
& \cos \left(\tan ^{-1}\left(\frac{\frac{3}{4}+\frac{5}{12}}{1+\frac{3}{4} \cdot \frac{5}{12}}\right)+\tan ^{-1} \frac{33}{56}\right) \\
& \cos \left(\tan ^{-1} \frac{56}{33}+\cot ^{-1} \frac{56}{33}\right) \\
& \cos \left(\frac{\pi}{2}\right)=0
\end{aligned}$$

</details>

---

### Q17. (JEE MAIN 2025 · medium)

If $\alpha>\beta>\gamma>0$, then the expression $\cot ^{-1}\left\{\beta+\frac{\left(1+\beta^2\right)}{(\alpha-\beta)}\right\}+\cot ^{-1}\left\{\gamma+\frac{\left(1+\gamma^2\right)}{(\beta-\gamma)}\right\}+\cot ^{-1}\left\{\alpha+\frac{\left(1+\alpha^2\right)}{(\gamma-\alpha)}\right\}$ is equal to :

A. $3 \pi$
B. $\frac{\pi}{2}-(\alpha+\beta+\gamma)$
C. $\pi$
D. 0

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \Rightarrow \cot ^{-1}\left(\frac{\alpha \beta+1}{\alpha-\beta}\right)+\cot ^{-1}\left(\frac{\beta \gamma+1}{\beta-\gamma}\right)+\cot ^{-1}\left(\frac{\alpha \gamma+1}{\gamma-\alpha}\right) \\
& \Rightarrow \tan ^{-1}\left(\frac{\alpha-\beta}{1+\alpha \beta}\right)+\tan ^{-1}\left(\frac{\beta-\gamma}{1+\beta \gamma}\right)+\pi+\tan ^{-1}\left(\frac{\gamma-\alpha}{1+\gamma \alpha}\right) \\
& \Rightarrow\left(\tan ^{-1} \alpha-\tan ^{-1} \beta\right)+\left(\tan ^{-1} \beta-\tan ^{-1} \gamma\right)+\left(\pi+\tan ^{-1} \gamma-\tan ^{-1} \alpha\right) \\
& \Rightarrow \pi
\end{aligned}$$

</details>

---

### Q18. (JEE MAIN 2025 · medium)

If $\frac{\pi}{2} \leq x \leq \frac{3 \pi}{4}$, then $\cos ^{-1}\left(\frac{12}{13} \cos x+\frac{5}{13} \sin x\right)$ is equal to

A. $x+\tan ^{-1} \frac{5}{12}$
B. $x-\tan ^{-1} \frac{4}{3}$
C. $x+\tan ^{-1} \frac{4}{5}$
D. $x-\tan ^{-1} \frac{5}{12}$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{\pi}{2} \leq x \leq \frac{3 \pi}{4} \\
& \cos ^{-1}\left(\frac{12}{13} \cos x+\frac{5}{12} \sin x\right) \\
& \cos ^{-1}(\cos x \cos \alpha+\sin x \sin \alpha) \\
& \cos ^{-1}(\cos (x-\alpha)) \\
& \Rightarrow x-\alpha \text { because } x-\alpha \in\left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \\
& \Rightarrow x-\tan ^{-1} \frac{5}{12}
\end{aligned}$$

</details>

---

### Q19. (JEE MAIN 2025 · medium)

Using the principal values of the inverse trigonometric functions, the sum of the maximum and the minimum values of $16\left(\left(\sec ^{-1} x\right)^2+\left(\operatorname{cosec}^{-1} x\right)^2\right)$ is :

A. $24 \pi^2$
B. $18 \pi^2$
C. $22 \pi^2$
D. $31 \pi^2$

**Answer:** C

<details><summary>Solution</summary>

Let $ f(x) = 16\left[\left(\sec^{-1} x\right)^2 + \left(\operatorname{cosec}^{-1} x\right)^2\right] $.

We can express $ f(x) $ as:

$ f(x) = 16\left[\left(\sec^{-1} x + \operatorname{cosec}^{-1} x\right)^2 - 2\left(\sec^{-1} x\right)\left(\frac{\pi}{2} - \sec^{-1} x\right)\right] $

This simplifies to:

$ f(x) = 16\left[\frac{\pi^2}{4} - \pi \sec^{-1} x + 2 \left(\sec^{-1} x\right)^2\right], \quad \text{where } \sec^{-1} x \in [0, \pi] - \left\{\frac{\pi}{2}\right\} $

Further simplification gives:

$ f(x) = 16\left[2\left(\sec^{-1} x - \frac{\pi}{4}\right)^2 + \frac{\pi^2}{4} - \frac{\pi^2}{8}\right] $

For the maximum value when $ \sec^{-1} x = \pi $:

$ \max = 16\left[2\pi^2 - \pi^2 + \frac{\pi^2}{4}\right] = 20\pi^2 $

For the minimum value when $ \sec^{-1} x = \frac{\pi}{4} $:

$ \min = 16\left[\frac{2 \times \pi^2}{16} - \frac{\pi^2}{4} + \frac{\pi^2}{4}\right] = 2\pi^2 $

Therefore, the sum of the maximum and minimum values is:

$ \text{Sum} = 22\pi^2 $

</details>

---

### Q20. (JEE MAIN 2025 · medium)

$$ \text { If } y=\cos \left(\frac{\pi}{3}+\cos ^{-1} \frac{x}{2}\right) \text {, then }(x-y)^2+3 y^2 \text { is equal to } $$


**Answer:** 3

<details><summary>Solution</summary>

$$\begin{aligned}
& y=\cos \left(\frac{\pi}{3}+\cos ^{-1} \frac{x}{2}\right) \\
& =\cos \left(\frac{\pi}{3}\right) \cos \left(\cos ^{-1}\left(\frac{x}{2}\right)\right)-\sin \left(\frac{\pi}{3 .}\right) \sin \left(\cos ^{-1}\left(\frac{x}{2}\right)\right) \\
& =\frac{1}{2} \cdot \frac{x}{2}-\frac{\sqrt{3}}{2} \cdot \sqrt{1-\frac{x^2}{4}} \\
& \Rightarrow 4 y=x-\sqrt{3} \sqrt{4-x^2} \\
& \Rightarrow(4 y-x)^2=3\left(4-x^2\right) \\
& \Rightarrow 16 y^2+x^2-8 x y=12-3 x^2 \\
& x^2+4 y^2-2 x y=3 \\
& (x-y)^2+3 y^2=3
\end{aligned}$$

</details>

---

### Q21. (JEE MAIN 2025 · medium)

Let S = $ \left\{ x : \cos^{-1} x = \pi + \sin^{-1} x + \sin^{-1} [2x + 1] \right\} $. Then $ \sum\limits_{x \in S} (2x - 1)^2 $ is equal to _______.


**Answer:** 5

<details><summary>Solution</summary>

$$\begin{aligned}
& \cos ^{-1} x=\pi+\sin ^{-1} x+\sin ^{-1}(2 x+1) \\
& 2 \cos ^{-1} x-\sin ^{-1}(2 x+1)=\frac{3 \pi}{2} \\
& 2 \alpha-\beta=\frac{3 \pi}{2} \text { where } \cos ^{-1} x=\alpha, \sin ^{-1}(2 x+1)=\beta \\
& 2 \alpha=\frac{3 \pi}{2}+\beta \\
& \cos 2 \alpha=\sin \beta \\
& \begin{array}{l}
2 \cos ^2 \alpha-1=\sin \beta \\
2 x^2-1=2 x+1 \\
x^2-x-1=0 \\
\Rightarrow x=\frac{1-\sqrt{5}}{2},\left\{x=\frac{1+\sqrt{5}}{2} \text { rejected }\right\} \\
\therefore 4 x^2-4 x=4 \\
(2 x-1)^2=5
\end{array}
\end{aligned}$$

</details>

---

### Q22. (JEE MAIN 2025 · medium)

If for some $\alpha, \beta ; \alpha \leq \beta, \alpha+\beta=8$ and $\sec ^2\left(\tan ^{-1} \alpha\right)+\operatorname{cosec}^2\left(\cot ^{-1} \beta\right)=36$, then $\alpha^2+\beta$ is __________


**Answer:** 14

<details><summary>Solution</summary>

$$\begin{aligned}
& \operatorname{If}\left(\tan \left(\tan ^{-1}(\alpha)\right)+1\left(\cot \left(\cot ^{-1} \beta\right)\right)^2=36\right. \\
& \alpha^2+\beta^2=34 \\
& \alpha \beta=15 \\
& \alpha=3, \beta=5 \\
& \therefore \alpha^2+\beta=9+5=14
\end{aligned}$$

</details>

---

### Q23. (JEE ADVANCED 2025 · hard)

The total number of real solutions of the equation

$ \theta = \tan^{-1}(2 \tan \theta) - \frac{1}{2} \sin^{-1}\left(\frac{6 \tan \theta}{9 + \tan^2 \theta}\right) $

is

(Here, the inverse trigonometric functions $\sin^{-1} x$ and $\tan^{-1} x$ assume values in $[ -\frac{\pi}{2}, \frac{\pi}{2}]$ and $( -\frac{\pi}{2}, \frac{\pi}{2})$, respectively.)

A. 1
B. 2
C. 3
D. 5

**Answer:** C

<details><summary>Solution</summary>

To find the total number of real solutions for the given equation, let's break down the problem step by step:

Define $\alpha$ as:

$ \alpha = \frac{1}{2} \sin^{-1} \left( \frac{6 \tan \theta}{9 + \tan^2 \theta} \right) $

We need to solve:

$ \theta = \tan^{-1}(2 \tan \theta) - \alpha $

This can be rearranged as:

$ \theta + \alpha = \tan^{-1}(2 \tan \theta) $

Taking the tangent of both sides, we have:

$ \tan(\theta + \alpha) = 2 \tan \theta $

The tangent addition formula gives:

$ \frac{\tan \theta + \tan \alpha}{1 - \tan \alpha \tan \theta} = 2 \tan \theta \quad \ldots (1) $

Next, consider:

$ \sin 2\alpha = \frac{6 \tan \theta}{9 + \tan^2 \theta} = \frac{2 \tan \alpha}{1 + \tan^2 \alpha} $

This leads to the equation:

$ 3 \tan \theta + 3 \tan \theta \tan^2 \alpha = 9 \tan \alpha + \tan \alpha \tan^2\theta $

Simplifying:

$ 3(\tan \theta - 3 \tan \alpha) = \tan \alpha \tan \theta (\tan \theta - 3 \tan \alpha) $

This implies:

$ \tan \theta = \frac{3}{\tan \alpha} \quad \text{or} \quad \tan \theta = 3 \tan \alpha $

**Case I**: $\tan \theta = 3 \tan \alpha$

From equation (1):

$ \frac{\tan \theta + \frac{\tan \theta}{3}}{1 - \frac{\tan^2 \theta}{3}} = 2 \tan \theta $

This gives:

$ \tan \theta = 0, \quad \frac{2}{3} = 1 - \frac{\tan^2 \theta}{3} \Rightarrow \tan \theta = 1, -1 $

Thus, we have:

$ \tan \theta = 0, -1, 1 \Rightarrow \theta = \frac{\pi}{4}, -\frac{\pi}{4}, 0 $

**Case II**: $\tan \theta = \frac{3}{\tan \alpha}$

From equation (1):

$ \frac{\tan \theta + \frac{3}{\tan \theta}}{-2} = 2 \tan \theta $

Simplifying this results in:

$ \tan \theta + \frac{3}{\tan \theta} = -4 \tan \theta $

This leads to no viable solutions (as denoted by "No Solution").

So, the real solutions for $\theta$ are $\frac{\pi}{4}$, $-\frac{\pi}{4}$, and $0$, resulting in a total of 3 real solutions.

</details>

---

### Q24. (JEE MAIN 2024 · medium)

Given that the inverse trigonometric function assumes principal values only. Let $$x, y$$ be any two real numbers in $$[-1,1]$$ such that $$\cos ^{-1} x-\sin ^{-1} y=\alpha, \frac{-\pi}{2} \leq \alpha \leq \pi$$.
Then, the minimum value of $$x^2+y^2+2 x y \sin \alpha$$ is

A. 0
B. $$-$$1
C. $$\frac{1}{2}$$
D. $$\frac{-1}{2}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \cos ^{-1} x-\frac{\pi}{2}+\cos ^{-1} y=\alpha \\
& \cos ^{-1} x+\cos ^{-1} y=\frac{\pi}{2}+\alpha \\
& \because \quad \alpha \in\left[\frac{-\pi}{2}, \pi\right] \\
& \text { then } \frac{\pi}{2}+\alpha \in\left(0, \frac{3 \pi}{2}\right) \\
& \cos ^{-1}\left(x y-\sqrt{1-x^2} \sqrt{1-y^2}\right)=\frac{\pi}{2}+\alpha \\
& x y-\sqrt{1-x^2} \sqrt{1-y^2}=-\sin \alpha \\
& x y+\sin \alpha=\sqrt{1-x^2} \sqrt{1-y^2} \\
& x^2 y^2+\sin ^2 \alpha+2 x y \sin \alpha=1-x^2-y^2+x^2 y^2 \\
& \underbrace{x^2+y^2+2 x y \sin \alpha}_E=\cos ^2 \alpha
\end{aligned}$$

Now, minimum value of $$E$$ is 0.

</details>

---

### Q25. (JEE MAIN 2024 · medium)

If the domain of the function $$\sin ^{-1}\left(\frac{3 x-22}{2 x-19}\right)+\log _{\mathrm{e}}\left(\frac{3 x^2-8 x+5}{x^2-3 x-10}\right)$$ is $$(\alpha, \beta]$$, then $$3 \alpha+10 \beta$$ is equal to:

A. 95
B. 100
C. 97
D. 98

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \sin ^{-1}\left(\frac{3 x-22}{2 x-19}\right)+\log _e\left(\frac{3 x^2-8 x+5}{x^2-3 x-10}\right) \\
& -1 \leq \frac{3 x-22}{2 x-19} \leq 1 \\
& \frac{3 x-22}{2 x-19}+1 \geq 0 \text { and } \frac{3 x-22}{2 x-19}-1 \leq 0 \\
& \frac{3 x-22+2 x-19}{2 x-19} \geq 0 \text { and } \frac{3 x-22-2 x+19}{2 x-19} \leq 0 \\
& \Rightarrow \frac{5 x-41}{2 x-19} \geq 0 \text { and } \frac{x-3}{2 x-19} \leq 0 \\
& x \in\left(-\infty, \frac{41}{5}\right] \cup\left(\frac{19}{2}, \infty\right) \text { and } x \in\left[3, \frac{19}{2}\right)
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow \quad x \in\left[3, \frac{41}{5}\right] \quad \text{.... (1)}\\
& \text { and, } \frac{3 x^2-8 x+5}{x^2-3 x-10}>0 \\
& \frac{(3 x-5)(x-1)}{(x-5)(x-2)}>0 \\
& \Rightarrow \quad x \in(-\infty,-2) \cup\left[1, \frac{5}{3}\right] \cup(5, \infty) \ldots
\end{aligned}$$

Taking intersection of individual domains

$$x \in\left(5, \frac{41}{5}\right]$$

$$\begin{aligned}
& \Rightarrow \quad \alpha=5 \text { and } \beta=\frac{41}{5} \\
& \Rightarrow 3 \alpha+10 \beta=15+82 \\
& =97
\end{aligned}$$

$$\therefore \quad$$ Option (4) is correct

</details>

---

### Q26. (JEE MAIN 2024 · medium)

If $$a=\sin ^{-1}(\sin (5))$$ and $$b=\cos ^{-1}(\cos (5))$$, then $$a^2+b^2$$ is equal to

A. 25
B. $$4 \pi^2+25$$
C. $$8 \pi^2-40 \pi+50$$
D. $$4 \pi^2-20 \pi+50$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& a=\sin ^{-1}(\sin 5)=5-2 \pi \\
& \text { and } b=\cos ^{-1}(\cos 5)=2 \pi-5 \\
& \therefore a^2+b^2=(5-2 \pi)^2+(2 \pi-5)^2 \\
& =8 \pi^2-40 \pi+50
\end{aligned}$$

</details>

---

### Q27. (JEE MAIN 2024 · medium)

For $$\alpha, \beta, \gamma \neq 0$$, if $$\sin ^{-1} \alpha+\sin ^{-1} \beta+\sin ^{-1} \gamma=\pi$$ and $$(\alpha+\beta+\gamma)(\alpha-\gamma+\beta)=3 \alpha \beta$$, then $$\gamma$$ equals

A. $$\sqrt{3}$$
B. $$\frac{\sqrt{3}}{2}$$
C. $$\frac{1}{\sqrt{2}}$$
D. $$\frac{\sqrt{3}-1}{2 \sqrt{2}}$$

**Answer:** B

<details><summary>Solution</summary>

Let $$\sin ^{-1} \alpha=A, \sin ^{-1} \beta=B, \sin ^{-1} \gamma=C$$

$$\begin{aligned}
& \mathrm{A}+\mathrm{B}+\mathrm{C}=\pi \\
& (\alpha+\beta)^2-\gamma^2=3 \alpha \beta \\
& \alpha^2+\beta^2-\gamma^2=\alpha \beta \\
& \frac{\alpha^2+\beta^2-\gamma^2}{2 \alpha \beta}=\frac{1}{2} \\
& \Rightarrow \cos \mathrm{C}=\frac{1}{2} \\
& \sin \mathrm{C}=\gamma \\
& \cos \mathrm{C}=\sqrt{1-\gamma^2}=\frac{1}{2} \\
& \gamma=\frac{\sqrt{3}}{2}
\end{aligned}$$

</details>

---

### Q28. (JEE MAIN 2024 · medium)

Let $$x=\frac{m}{n}$$ ($$m, n$$ are co-prime natural numbers) be a solution of the equation $$\cos \left(2 \sin ^{-1} x\right)=\frac{1}{9}$$ and let $$\alpha, \beta(\alpha >\beta)$$ be the roots of the equation $$m x^2-n x-m+ n=0$$. Then the point $$(\alpha, \beta)$$ lies on the line

A. $$3 x-2 y=-2$$
B. $$3 x+2 y=2$$
C. $$5 x+8 y=9$$
D. $$5 x-8 y=-9$$

**Answer:** C

<details><summary>Solution</summary>

Assume $$\sin ^{-1} x=\theta$$

$$\begin{aligned}
& \cos (2 \theta)=\frac{1}{9} \\
& \sin \theta= \pm \frac{2}{3}
\end{aligned}$$

as $$\mathrm{m}$$ and $$\mathrm{n}$$ are co-prime natural numbers,

$$\mathrm{x}=\frac{2}{3}$$

i.e. $$m=2, n=3$$

So, the quadratic equation becomes $$2 x^2-3 x+1=0$$ whose roots are $$\alpha=1, \beta=\frac{1}{2}$$

$$\left(1, \frac{1}{2}\right)$$ lies on $$5 x+8 y=9$$

</details>

---

### Q29. (JEE MAIN 2024 · medium)

Considering only the principal values of inverse trigonometric functions, the number of positive real values of $$x$$ satisfying $$\tan ^{-1}(x)+\tan ^{-1}(2 x)=\frac{\pi}{4}$$ is :

A. more than 2
B. 2
C. 0
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \tan ^{-1} x+\tan ^{-1} 2 x=\frac{\pi}{4} ; x>0 \\
& \Rightarrow \tan ^{-1} 2 x=\frac{\pi}{4}-\tan ^{-1} x
\end{aligned}$$

Taking tan both sides

$$\begin{aligned}
& \Rightarrow 2 \mathrm{x}=\frac{1-\mathrm{x}}{1+\mathrm{x}} \\
& \Rightarrow 2 \mathrm{x}^2+3 \mathrm{x}-1=0 \\
& \mathrm{x}=\frac{-3 \pm \sqrt{9+8}}{8}=\frac{-3 \pm \sqrt{17}}{8}
\end{aligned}$$

Only possible $$x=\frac{-3+\sqrt{17}}{8}$$

</details>

---

### Q30. (JEE MAIN 2024 · medium)

Let the inverse trigonometric functions take principal values. The number of real solutions of the equation $$2 \sin ^{-1} x+3 \cos ^{-1} x=\frac{2 \pi}{5}$$, is __________.


**Answer:** 0

<details><summary>Solution</summary>

$$\begin{aligned}
& 2 \sin ^{-1} x+3 \cos ^{-1} x=\frac{2 \pi}{5} \\
& \frac{\pi}{2}+\cos ^{-1} x=\frac{2 \pi}{5} \\
& \cos ^{-1} x=\frac{2 \pi}{5}-\frac{\pi}{2} \\
& \cos ^{-1} x=\frac{-\pi}{10}
\end{aligned}$$

Which is not possible as $$\cos ^{-1} x \in[0, \pi]$$

$$\therefore \quad$$ No solution

</details>

---

### Q31. (JEE MAIN 2024 · medium)

For $$n \in \mathrm{N}$$, if $$\cot ^{-1} 3+\cot ^{-1} 4+\cot ^{-1} 5+\cot ^{-1} n=\frac{\pi}{4}$$, then $$n$$ is equal to ________.


**Answer:** 47

<details><summary>Solution</summary>

For $ n \in \mathbb{N} $, if $ \cot^{-1} 3 + \cot^{-1} 4 + \cot^{-1} 5 + \cot^{-1} n = \frac{\pi}{4} $, then $ n $ is equal to ********.

Given the equation:

$ \cot^{-1} 3 + \cot^{-1} 4 + \cot^{-1} 5 + \cot^{-1}(n) = \frac{\pi}{4} $

we can use the identity for the sum of inverse cotangents. Starting with the first two terms:

$ \cot^{-1} 3 + \cot^{-1} 4 = \cot^{-1}\left(\frac{3 \times 4 - 1}{3 + 4}\right) = \cot^{-1}\left(\frac{11}{7}\right) $

Now, adding the third term:

$ \cot^{-1}\left(\frac{11}{7}\right) + \cot^{-1}(5) $

we apply the identity again:

$ \cot^{-1}\left(\frac{11}{7}\right) + \cot^{-1}\left(\frac{n \times 5 - 1}{5 + n}\right) = \frac{\pi}{4} $

Rewriting this to isolate the sum of the terms, we proceed as follows:

$ \cot^{-1}\left( \frac{\left(\frac{11}{7} \times \frac{5n-1}{5+n} - 1\right)}{\left(\frac{11}{7} + \frac{5n-1}{5+n} \right)} \right) = \frac{\pi}{4} $

This simplifies to:

$ \frac{11}{7} \left(\frac{5n-1}{5+n}\right) - 1 = \frac{11}{7} + \frac{5n-1}{5+n} $

Solving the equation:

$ \frac{55n - 11}{5 + n} - 1 = \frac{11}{7} + \frac{5n - 1}{5 + n} $

Further simplification yields:

$ 55n - 11 - 35 - 7n = 55 + 11n + 35n - 7 $

Bringing the terms together, we get:

$ 48n - 46 = 48 $

Therefore:

$ 2n = 94 $

So finally:

$ n = 47 $

</details>

---

### Q32. (JEE ADVANCED 2024 · medium)

Considering only the principal values of the inverse trigonometric functions, the value of

$$ \tan \left(\sin ^{-1}\left(\frac{3}{5}\right)-2 \cos ^{-1}\left(\frac{2}{\sqrt{5}}\right)\right) $$

is

A. $\frac{7}{24}$
B. $\frac{-7}{24}$
C. $\frac{-5}{24}$
D. $\frac{5}{24}$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \tan \left(\tan ^{-1}\left(\frac{3}{4}\right)-2 \tan ^{-1}\left(\frac{1}{2}\right)\right) \\
& \tan \left(\tan ^{-1}\left(\frac{3}{4}\right)-\tan ^{-1}\left(\frac{2 \times \frac{1}{2}}{1-\frac{1}{4}}\right)\right) \\
& \tan \left(\tan ^{-1}\left(\frac{3}{4}\right)-\tan ^{-1}\left(\frac{4}{3}\right)\right) \\
& \tan \left(\tan ^{-1}\left(\frac{3}{4}-\frac{4}{3}\right)\right) \\
& \frac{9-16}{24}=\frac{-7}{24}
\end{aligned}$$

</details>

---

### Q33. (JEE MAIN 2023 · medium)

If the domain of the function

$f(x)=\log _{e}\left(4 x^{2}+11 x+6\right)+\sin ^{-1}(4 x+3)+\cos ^{-1}\left(\frac{10 x+6}{3}\right)$ is $(\alpha, \beta]$, then

$36|\alpha+\beta|$ is equal to :

A. 72
B. 54
C. 45
D. 63

**Answer:** C

<details><summary>Solution</summary>

To find the domain of the function, we need to consider the individual functions and their respective domains. We have:

- $f_1(x) = \ln(4x^2 + 11x + 6)$

- $f_2(x) = \sin^{-1}(4x + 3)$

- $f_3(x) = \cos^{-1}\left(\frac{10x + 6}{3}\right)$

- For $f_1(x)$:

$$
4x^2 + 11x + 6 > 0
$$

Factoring the quadratic expression:

$$
(4x + 3)(x + 2) > 0
$$

From this inequality, we have:

$$
x \in (-\infty, -2) \cup \left(-\frac{3}{4}, \infty\right)
$$

- For $f_2(x)$:

$$
-1 \le 4x + 3 \le 1
$$

From these inequalities, we get:

$$
x \in \left[-1, -\frac{1}{2}\right]
$$

- For $f_3(x)$:

$$
-1 \le \frac{10x + 6}{3} \le 1
$$

From these inequalities, we get:

$$
x \in \left[-\frac{9}{10}, -\frac{3}{10}\right]
$$

Now, we need to find the intersection of the domains of the three functions:

$$
\left(-\infty, -2\right) \cup \left(-\frac{3}{4}, \infty\right) \cap \left[-1, -\frac{1}{2}\right] \cap \left[-\frac{9}{10}, -\frac{3}{10}\right]
$$

To find the intersection, let's analyze the intervals:

- The interval $(-\infty, -2) \cup \left(-\frac{3}{4}, \infty\right)$ contains all $x$ values less than $-2$ and greater than $-\frac{3}{4}$.

- The interval $\left[-1, -\frac{1}{2}\right]$ contains all $x$ values between $-1$ and $-\frac{1}{2}$.

- The interval $\left[-\frac{9}{10}, -\frac{3}{10}\right]$ contains all $x$ values between $-\frac{9}{10}$ and $-\frac{3}{10}$.

Looking at the intervals, we can see that the intersection is:

$$
x \in \left(-\frac{3}{4}, -\frac{1}{2}\right]
$$

Thus, the domain of the function is $(\alpha, \beta] = \left(-\frac{3}{4}, -\frac{1}{2}\right]$. Now, we need to find the value of $36|\alpha + \beta|$:

$$
36\left|-\frac{3}{4} - \frac{1}{2}\right| = 36\left|-\frac{5}{4}\right| =45
$$

</details>

---

### Q34. (JEE MAIN 2023 · medium)

Let $$S = \left\{ {x \in R:0 If $$\mathrm{n(S)}$$ denotes the number of elements in $$\mathrm{S}$$ then :

A. $$\mathrm{n}(\mathrm{S})=0$$
B. $$\mathrm{n}(\mathrm{S})=1$$ and only one element in $$\mathrm{S}$$ is less than $$\frac{1}{2}$$.
C. $$\mathrm{n}(\mathrm{S})=1$$ and the elements in $$\mathrm{S}$$ is more than $$\frac{1}{2}$$.
D. $$\mathrm{n}(\mathrm{S})=1$$ and the element in $$\mathrm{S}$$ is less than $$\frac{1}{2}$$.

**Answer:** D

<details><summary>Solution</summary>

$$ {\,2{{\tan }^{ - 1}}\left( {{{1 - x} \over {1 + x}}} \right) = {{\cos }^{ - 1}}\left( {{{1 - {x^2}} \over {1 + {x^2}}}} \right)}$$

$\begin{aligned} & \text { Put } x=\tan \theta \quad \theta \in\left(0, \frac{\pi}{4}\right) \\\\ & 2 \tan ^{-1}\left(\frac{1-\tan \theta}{1+\tan \theta}\right)=\cos ^{-1}\left(\frac{1-\tan ^2 \theta}{1+\tan ^2 \theta}\right) \\\\ & 2 \tan ^{-1}\left[\tan \left(\frac{\pi}{4}-\theta\right)\right]=\cos ^{-1}[\cos (2 \theta)] \\\\ & \Rightarrow 2\left(\frac{\pi}{4}-\theta\right)=2 \theta \Rightarrow \theta=\frac{\pi}{8} \\\\ & \Rightarrow x=\tan \frac{\pi}{8}=\sqrt{2}-1 \simeq 0.414\end{aligned}$

</details>

---

### Q35. (JEE MAIN 2023 · medium)

Let $$S$$ be the set of all solutions of the equation $$\cos ^{-1}(2 x)-2 \cos ^{-1}\left(\sqrt{1-x^{2}}\right)=\pi, x \in\left[-\frac{1}{2}, \frac{1}{2}\right]$$. Then $$\sum_\limits{x \in S} 2 \sin ^{-1}\left(x^{2}-1\right)$$ is equal to :

A. $$\pi-2 \sin ^{-1}\left(\frac{\sqrt{3}}{4}\right)$$
B. $$\pi-\sin ^{-1}\left(\frac{\sqrt{3}}{4}\right)$$
C. $$\frac{-2 \pi}{3}$$
D. None

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& \cos ^{-1}(2 \mathrm{x})=\pi+2 \cos ^{-1} \sqrt{1-\mathrm{x}^2} \\\\
& \text { Since } \cos ^{-1}(2 \mathrm{x}) \in[0, \pi] \\\\
& \text { R.H.S. } \geq \pi \\\\
& \pi+2 \cos ^{-1} \sqrt{1-\mathrm{x}^2}=\pi \\\\
& \Rightarrow \cos ^{-1} \sqrt{1-\mathrm{x}^2}=0 \\\\
& \Rightarrow \sqrt{1-\mathrm{x}^2}=1 \\\\
& \Rightarrow \mathrm{x}=0 \\\\
& \text { but at } \mathrm{x}=0 \\\\
& \cos ^{-1}(2 \mathrm{x})=\cos ^{-1}(0)=\frac{\pi}{2}
\end{aligned}
$$

$$ \therefore $$ No solution possible for given equation.

$$
\mathrm{x} \in \phi
$$

</details>

---

### Q36. (JEE MAIN 2023 · hard)

Let (a, b) $\subset(0,2 \pi)$ be the largest interval for which $\sin ^{-1}(\sin \theta)-\cos ^{-1}(\sin \theta)>0, \theta \in(0,2 \pi)$,

holds. 

If $\alpha x^{2}+\beta x+\sin ^{-1}\left(x^{2}-6 x+10\right)+\cos ^{-1}\left(x^{2}-6 x+10\right)=0$ and $\alpha-\beta=b-a$, then $\alpha$ is equal to :

A. $\frac{\pi}{16}$
B. $\frac{\pi}{48}$
C. $\frac{\pi}{8}$
D. $\frac{\pi}{12}$

**Answer:** D

<details><summary>Solution</summary>

$\sin ^{-1} \sin \theta-\left(\frac{\pi}{2}-\sin ^{-1} \sin \theta\right)>0$

$\Rightarrow \sin ^{-1} \sin \theta>\frac{\pi}{4}$

$\Rightarrow \sin \theta>\frac{1}{\sqrt{2}}$

So, $\theta \in\left(\frac{\pi}{4}, \frac{3 \pi}{4}\right)$

$\theta \in\left(\frac{\pi}{4}, \frac{3 \pi}{4}\right)=(\mathrm{a}, \mathrm{b})$

$b-a=\frac{\pi}{2}=\alpha-\beta$

$\Rightarrow \beta=\alpha-\frac{\pi}{2}$

$\Rightarrow \alpha x^{2}+\beta \mathrm{x}+\sin ^{-1}\left[(\mathrm{x}-3)^{2}+1\right]+\cos ^{-1}\left[(\mathrm{x}-3)^{2}+1\right]=0$

$x=3,9 \alpha+3 \beta+\frac{\pi}{2}+0=0$ 

$$
\begin{aligned}
& \Rightarrow 9 \alpha+3\left(\alpha-\frac{\pi}{2}\right)+\frac{\pi}{2}=0 \\\\
& \Rightarrow 12 \alpha-\pi=0 \\\\
& \alpha=\frac{\pi}{12}
\end{aligned}
$$

</details>

---

### Q37. (JEE MAIN 2023 · medium)

If $${\sin ^{ - 1}}{\alpha  \over {17}} + {\cos ^{ - 1}}{4 \over 5} - {\tan ^{ - 1}}{{77} \over {36}} = 0,0 < \alpha  < 13$$, then $${\sin ^{ - 1}}(\sin \alpha ) + {\cos ^{ - 1}}(\cos \alpha )$$ is equal to :

A. 16
B. $$\pi$$
C. 16 $$-$$ 5$$\pi$$
D. 0

**Answer:** B

<details><summary>Solution</summary>

$\sin ^{-1}\left(\frac{\alpha}{17}\right)=-\cos ^{4}\left(\frac{4}{5}\right)+\tan ^{-1}\left(\frac{77}{36}\right)$

Let $\cos ^{-1}\left(\frac{4}{5}\right)=p$ and $\tan ^{-1}\left(\frac{77}{36}\right)=q$

$\Rightarrow \sin \left(\sin ^{-1} \frac{\alpha}{17}\right)=\sin (q-p)$

$=\sin q \cdot \cos p-\cos q \cdot \sin p$

$\Rightarrow \frac{\alpha}{17}=\frac{77}{85} \cdot \frac{4}{5}-\frac{36}{85} \cdot \frac{3}{5}$

$\Rightarrow \alpha=\frac{200}{25}=8$

$\sin ^{-1} \sin 8+\cos ^{-1} \cos 8$

$= -8+3 \pi+8-2 \pi$

$=\pi$

</details>

---

### Q38. (JEE MAIN 2023 · medium)

$${\tan ^{ - 1}}\left( {{{1 + \sqrt 3 } \over {3 + \sqrt 3 }}} \right) + {\sec ^{ - 1}}\left( {\sqrt {{{8 + 4\sqrt 3 } \over {6 + 3\sqrt 3 }}} } \right)$$ is equal to :

A. $${\pi  \over 2}$$
B. $${\pi  \over 3}$$
C. $${\pi  \over 6}$$
D. $${\pi  \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

$${\tan ^{ - 1}}\left( {{{1 + \sqrt 3 } \over {3 + \sqrt 3 }}} \right) + {\sec ^{ - 1}}\left( {\sqrt {{{8 + 4\sqrt 3 } \over {6 + 3\sqrt 3 }}} } \right)$$

$$= {\tan ^{ - 1}}\left( {{{1 + \sqrt 3 } \over {3 + \sqrt 3 }}} \right) + {\sec ^{ - 1}}{\left( {{{16 + 8\sqrt 3 } \over {12 + 6\sqrt 3 }}} \right)^{{1 \over 2}}}$$

$$ = {\tan ^{ - 1}}\left( {{{1 + \sqrt 3 } \over {\sqrt 3 (\sqrt 3  + 1)}}} \right) + {\sec ^{ - 1}}{\left( {{{4({1^2} + {{(\sqrt 3 )}^2} + 2\,.\,1\,.\,\sqrt 3 } \over {{3^2}{{(\sqrt 3 )}^2} + 2\,.\,3\,.\,\sqrt 3 }}} \right)^{{1 \over 2}}}$$

$$ = {\tan ^{ - 1}}\left( {{1 \over {\sqrt 3 }}} \right) + {\sec ^{ - 1}}{\left( {{{4{{(\sqrt 3  + 1)}^2}} \over {{{(3 + \sqrt 3 )}^2}}}} \right)^{{1 \over 2}}}$$

$$ = {\pi  \over 6} + {\sec ^{ - 1}}\left( {{{2(\sqrt 3  + 1)} \over {\sqrt 3 (\sqrt 3  + 1)}}} \right)$$

$$ = {\pi  \over 6} + {\sec ^{ - 1}}\left( {{2 \over {\sqrt 3 }}} \right)$$

$$ = {\pi  \over 6} + {\cos ^{ - 1}}\left( {{{\sqrt 3 } \over 2}} \right)$$

$$ = {\pi  \over 6} + {\pi  \over 6}$$

$$ = {\pi  \over 3}$$

</details>

---

### Q39. (JEE MAIN 2023 · medium)

For $$x \in(-1,1]$$, the number of solutions of the equation $$\sin ^{-1} x=2 \tan ^{-1} x$$ is equal to __________.


**Answer:** 2

<details><summary>Solution</summary>

We're given the equation $\sin^{-1}x = 2\tan^{-1}x$ for $x$ in the interval $(-1, 1]$. We want to find the number of solutions.

Step 1: Apply the sine and tangent functions to both sides :

We can rewrite the equation by applying the sine function to both sides :

$$\sin(\sin^{-1}x) = \sin(2\tan^{-1}x).$$

This simplifies to:

$$x = \sin(2\tan^{-1}x).$$

Step 2: Use the double-angle identity for sine :

Recall that $\sin(2y) = 2\sin(y)\cos(y)$. Applying this identity to the right-hand side gives :

$$x = 2\sin(\tan^{-1}x)\cos(\tan^{-1}x).$$

Step 3: Use the identities for sine and cosine of an inverse tangent :

Recall that $\sin(\tan^{-1}x) = \frac{x}{\sqrt{1 + x^2}}$ and $\cos(\tan^{-1}x) = \frac{1}{\sqrt{1 + x^2}}$. Substituting these into the equation gives :

$$x = 2 \cdot \frac{x}{\sqrt{1 + x^2}} \cdot \frac{1}{\sqrt{1 + x^2}}.$$

This simplifies to :

$$x = \frac{2x}{1 + x^2}.$$

Step 4: Solve for $x$ :

We have :

$$x = \frac{2x}{1 + x^2}.$$

Cross-multiplying gives :

$$x(1 + x^2) = 2x.$$

This simplifies to :

$$x^3 + x - 2x = 0.$$

Rearranging terms gives :

$$x^3 - x = 0.$$

This factors to:

$$x(x^2 - 1) = 0.$$

Setting each factor equal to zero gives the solutions $x = 0$, $x = -1$, and $x = 1$.

However, we are given that $x \in (-1, 1]$. Therefore, the only solutions in this interval are $x = 0$ and $x = 1$.

So there are 2 solutions to the equation $\sin ^{-1} x=2 \tan ^{-1} x$ in the interval $x \in(-1,1]$.

</details>

---

### Q40. (JEE MAIN 2023 · medium)

If $$S=\left\{x \in \mathbb{R}: \sin ^{-1}\left(\frac{x+1}{\sqrt{x^{2}+2 x+2}}\right)-\sin ^{-1}\left(\frac{x}{\sqrt{x^{2}+1}}\right)=\frac{\pi}{4}\right\}$$, then $$\sum_\limits{x \in s}\left(\sin \left(\left(x^{2}+x+5\right) \frac{\pi}{2}\right)-\cos \left(\left(x^{2}+x+5\right) \pi\right)\right)$$ is equal to ____________.


**Answer:** 4

<details><summary>Solution</summary>

Given equation is

$$
\sin^{-1}\left(\frac{x+1}{\sqrt{x^{2}+2 x+2}}\right)-\sin^{-1}\left(\frac{x}{\sqrt{x^{2}+1}}\right)=\frac{\pi}{4}.
$$

Let's denote:

$$A = \sin^{-1}\left(\frac{x+1}{\sqrt{x^{2}+2 x+2}}\right),$$

$$B = \sin^{-1}\left(\frac{x}{\sqrt{x^{2}+1}}\right).$$

So, we have the equation $A - B = \frac{\pi}{4}$. 

We can also write this as $A = B + \frac{\pi}{4}$.

This gives us 

$$\sin(A) = \sin\left(B + \frac{\pi}{4}\right).$$

We can use the identity $\sin(a + b) = \sin a \cos b + \cos a \sin b$ and rewrite this equation as:

$$\frac{x+1}{\sqrt{(x+1)^2+1}} = \frac{x}{\sqrt{x^2+1}} \cos\left(\frac{\pi}{4}\right) + \sqrt{1-\left(\frac{x}{\sqrt{x^2+1}}\right)^2} \sin\left(\frac{\pi}{4}\right).$$

After simplifying, we get:

$$\frac{x+1}{\sqrt{x^2 + 2x + 2}} = \frac{1}{\sqrt{2}}\left(\frac{x}{\sqrt{x^2 + 1}} + \sqrt{1 - \frac{x^2}{x^2 + 1}}\right).$$

Let's square both sides to remove the square roots:

On the left side, squaring gives:

$$\left(\frac{x+1}{\sqrt{x^2 + 2x + 2}}\right)^2 = \frac{(x+1)^2}{x^2 + 2x + 2}.$$

On the right side, squaring gives:

$$\left(\frac{1}{\sqrt{2}}\left(\frac{x}{\sqrt{x^2 + 1}} + \sqrt{1 - \frac{x^2}{x^2 + 1}}\right)\right)^2 = \frac{1}{2}\left(\frac{x^2}{x^2+1} + 2\frac{x}{\sqrt{x^2+1}}\sqrt{1-\frac{x^2}{x^2+1}} + 1 - \frac{x^2}{x^2+1}\right).$$

$$ \therefore $$ $$\frac{(x+1)^2}{x^2 + 2x + 2}$$ = $$\frac{1}{2}\left(\frac{x^2}{x^2+1} + 2\frac{x}{\sqrt{x^2+1}}\sqrt{1-\frac{x^2}{x^2+1}} + 1 - \frac{x^2}{x^2+1}\right)$$

$$ \Rightarrow $$ $$\frac{(x+1)^2}{x^2 + 2x + 2}$$ = $${1 \over 2}\left( {2 \times {x \over {\sqrt {{x^2} + 1} }}\sqrt {{{{x^2} + 1 - {x^2}} \over {{x^2} + 1}}}  + 1} \right)$$

$$ \Rightarrow $$ $$\frac{(x+1)^2}{x^2 + 2x + 2}$$ = $${1 \over 2}\left( {2 \times {x \over {\sqrt {{x^2} + 1} }}{1 \over {\sqrt {{x^2} + 1} }} + 1} \right)$$

$$ \Rightarrow $$ $$\frac{(x+1)^2}{x^2 + 2x + 2}$$ = $${1 \over 2}\left( {2 \times {x \over {{x^2} + 1}} + 1} \right)$$

$$ \Rightarrow $$ $$\frac{(x+1)^2}{x^2 + 2x + 2}$$ = $${1 \over 2}\left( {{{2x + {x^2} + 1} \over {{x^2} + 1}}} \right)$$

$$ \Rightarrow $$ $$\frac{(x+1)^2}{x^2 + 2x + 2}$$ = $${1 \over 2}\left( {{{{{\left( {x + 1} \right)}^2}} \over {{x^2} + 1}}} \right)$$

$$
\begin{aligned}
& \Rightarrow \frac{x+1}{\sqrt{x^2+2x+2}}=\frac{x+1}{\sqrt{2} \sqrt{x^2+1}} \\\\
& \Rightarrow x=-1 \text { OR } \sqrt{x^2+2x+2}=\sqrt{2} \cdot \sqrt{x^2+1} \\\\
& \Rightarrow x=0, x=2 \text { (Rejected) } \\\\
& S=\{0,-1\}
\end{aligned}
$$

$$
\begin{aligned}
& \sum_{x \in R}\left(\sin \left(\left(x^2+x+5\right) \frac{\pi}{2}\right)-\cos \left(\left(x^2+x+5\right) \pi\right)\right) \\\\
& =\left[\sin \left(\frac{5 \pi}{2}\right)-\cos (5 \pi)\right]+\left[\sin \left(\frac{5 \pi}{2}\right)-\cos (5 \pi)\right] \\\\
& = (1 -(-1)) + (1 -(-1))\\\\
& = 2 + 2 \\\\
& = 4
\end{aligned}
$$

</details>

---

### Q41. (JEE MAIN 2023 · medium)

If the domain of the function $$f(x)=\sec ^{-1}\left(\frac{2 x}{5 x+3}\right)$$ is $$[\alpha, \beta) \mathrm{U}(\gamma, \delta]$$, then $$|3 \alpha+10(\beta+\gamma)+21 \delta|$$ is equal to _________.


**Answer:** 24

<details><summary>Solution</summary>

Given that $f(x)=\sec ^{-1}\left(\frac{2 x}{5 x+3}\right)$ 

Since, the domain for $\sec ^{-1} x$ is $|x| \geq 1$ 

Therefore $\left|\frac{2 x}{5 x+3}\right| \geq 1$

$$
\begin{aligned}
& \frac{2 x}{5 x+3} \leq-1 \text { or } \frac{2 x}{5 x+3} \geq 1 \\\\
& \frac{2 x+5 x+3}{5 x+3} \leq 0 \text { or } \frac{2 x-5 x-3}{5 x+3} \geq 0 \\\\
& \frac{7 x+3}{5 x+3} \leq 0 \text { or } \frac{-3(x+1)}{5 x+3} \geq 0
\end{aligned}
$$

**Case I :** $7 x+3 \leq 0$ and $5 x+3>0$

$$
\begin{array}{rlrl} 
& x  \leq-\frac{3}{7} \text { or } x > -\frac{3}{5} \\\\
& \Rightarrow  -\frac{3}{5} < x \leq-\frac{3}{7}
\end{array}
$$

**Case II :** $7 x+3 \geq 0$ and $5 x+3<0$

$$
x \geq-\frac{3}{7} \text { and } x<-\frac{3}{5}
$$

Which is not possible

**Case III :** $x+1 \geq 0$ and $5 x+3<0$

$$
\begin{aligned}
& x \geq-1 \text { and } x<-\frac{3}{5} \\\\
& \Rightarrow -1 \leq x<-\frac{3}{5}
\end{aligned}
$$

**Case IV :** $x+1 \leq 0$ and $5 x+3 \geq 0$

$$
x \leq-1 \text { and } x \geq-\frac{3}{5}
$$

Which is not possible

$\therefore$ Domain is $\left[-1,-\frac{3}{5}\right) \cup\left(-\frac{3}{5},-\frac{3}{7}\right]$

$$
\therefore \alpha=-1, \beta=-\frac{3}{5}, \gamma=-\frac{3}{5}, \delta=-\frac{3}{7}
$$

$$ \therefore $$ $$
|3 \alpha+10(\beta+\gamma)+21 \delta|
=\left|-3+10\left(-\frac{3}{5}-\frac{3}{5}\right)+21\left(-\frac{3}{7}\right)\right|=24
$$

</details>

---

### Q42. (JEE MAIN 2023 · medium)

If the sum of all the solutions of $${\tan ^{ - 1}}\left( {{{2x} \over {1 - {x^2}}}} \right) + {\cot ^{ - 1}}\left( {{{1 - {x^2}} \over {2x}}} \right) = {\pi  \over 3}, - 1 < x < 1,x \ne 0$$, is $$\alpha  - {4 \over {\sqrt 3 }}$$, then $$\alpha$$ is equal to _____________.


**Answer:** 2

<details><summary>Solution</summary>

**Case-I**

$-1 < x < 0$

$\tan ^{-1}\left(\frac{2 x}{1-x^{2}}\right)+\pi+\tan ^{-1}\left(\frac{2 x}{1-x^{2}}\right)=\frac{\pi}{3}$

$\tan ^{-1} \frac{2 x}{1-x^{2}}=\frac{-\pi}{3}$

$2 \tan ^{-1} x=\frac{-\pi}{3}$

$\tan ^{-1} x=\frac{-\pi}{6}$

$x=\frac{-1}{\sqrt{3}}$

**Case-II**

$0 < x < 1$

$\tan ^{-1} \frac{2 x}{1-x^{2}}+\tan ^{-1} \frac{2 x}{1-x^{2}}=\frac{\pi}{3}$ 

$$
\begin{aligned}
& \tan ^{-1} \frac{2 x}{1-x^{2}}=\frac{\pi}{6} \\\\
& 2 \tan ^{-1} x=\frac{\pi}{6} \\\\
& \tan ^{-1} x=\frac{\pi}{12} \\\\
& x=2-\sqrt{3} \\\\
& \text { Sum }=\frac{-1}{\sqrt{3}}+2-\sqrt{3}=2-\frac{4}{\sqrt{3}} \\\\
& \Rightarrow \alpha=2
\end{aligned}
$$

</details>

---

### Q43. (JEE MAIN 2023 · medium)

Let $a_{1}=1, a_{2}, a_{3}, a_{4}, \ldots .$. be consecutive natural numbers.

Then $\tan ^{-1}\left(\frac{1}{1+a_{1} a_{2}}\right)+\tan ^{-1}\left(\frac{1}{1+a_{2} a_{3}}\right)+\ldots . .+\tan ^{-1}\left(\frac{1}{1+a_{2021} a_{2022}}\right)$ is equal to :

A. $\frac{\pi}{4}-\cot ^{-1}(2022)$
B. $\frac{\pi}{4}-\tan ^{-1}(2022)$
C. $\cot ^{-1}(2022)-\frac{\pi}{4}$
D. $\tan ^{-1}(2022)-\frac{\pi}{4}$

**Answer:** A

<details><summary>Solution</summary>

$a_{1}=1, a_{2}, a_{3}, a_{4}, \ldots .$. be consecutive natural numbers.

$$
\begin{aligned}
& \therefore \quad a_2=2, a_3=3, \ldots ., a_{2021}=2021, a_{2022}=2022 \\\\
& \tan ^{-1}\left[\frac{1}{1+a_1 a_2}\right]=\tan ^{-1}\left[\frac{1}{1+1 \cdot 2}\right]=\tan ^{-1}(1)-\tan ^{-1}\left(\frac{1}{2}\right) \\\\
& \tan ^{-1}\left[\frac{1}{1+a_2 a_3}\right]=\tan ^{-1}\left[\frac{1}{1+2 \cdot 3}\right]=\tan ^{-1}\left(\frac{1}{2}\right)-\tan ^{-1}\left(\frac{1}{3}\right)
\end{aligned}
$$

.

.

.

.

$$
\begin{aligned}
\tan ^{-1}\left[\frac{1}{1+a_{2021} a_{2022}}\right] & =\tan ^{-1}\left[\frac{1}{1+2021 \cdot 2022}\right] \\\\
& =\tan ^{-1}\left(\frac{1}{2021}\right)-\tan ^{-1}\left(\frac{1}{2022}\right)
\end{aligned}
$$

$$ \therefore $$ $\tan ^{-1}\left(\frac{1}{1+a_{1} a_{2}}\right)+\tan ^{-1}\left(\frac{1}{1+a_{2} a_{3}}\right)+\ldots . .+\tan ^{-1}\left(\frac{1}{1+a_{2021} a_{2022}}\right)$

$$
=\tan ^{-1}(1)-\tan ^{-1}\left(\frac{1}{2022}\right)=\frac{\pi}{4}-\cot ^{-1}(2022)
$$

$$
=\frac{\pi}{4}-\left(\frac{\pi}{2}-\tan ^{-1}(2022)\right)=\tan ^{-1}(2022)-\frac{\pi}{4}
$$

</details>

---

### Q44. (JEE ADVANCED 2023 · hard)

For any $y \in \mathbb{R}$, let $\cot ^{-1}(y) \in(0, \pi)$ and $\tan ^{-1}(y) \in\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$. Then the sum of all the solutions of the equation 

$\tan ^{-1}\left(\frac{6 y}{9-y^2}\right)+\cot ^{-1}\left(\frac{9-y^2}{6 y}\right)=\frac{2 \pi}{3}$ for $0<|y|<3$, is equal to :

A. $2 \sqrt{3}-3$
B. $3-2 \sqrt{3}$
C. $4 \sqrt{3}-6$
D. $6-4 \sqrt{3}$

**Answer:** C

<details><summary>Solution</summary>

**Concept :** 

$$
\cot ^{-1} x=\left\{\begin{aligned}
\pi+\tan ^{-1} \frac{1}{x}; & x0
\end{aligned}\right.
$$

**Solution :** Given, $0  0
$$ when $$
y \in(0,3)
$$

And $$
\frac{6 y}{9-y^2} < 0
$$ when $$
y \in(-3,0)
$$

**Case - 1 :**

When $-3 < y < 0$

$$
\begin{aligned}
& \tan ^{-1}\left(\frac{6 y}{9-y^2}\right)+\pi+\tan ^{-1}\left(\frac{6 y}{9-y^2}\right)=\frac{2 \pi}{3} \\\\
& \Rightarrow 2 \tan ^{-1}\left(\frac{6 y}{9-y^2}\right)=\frac{-\pi}{3} \\\\
& \Rightarrow \frac{6 y}{9-y^2}=\frac{-1}{\sqrt{3}} \\\\
& \Rightarrow y^2-6 \sqrt{3} y-9=0 \\\\
& \Rightarrow y^2-6 \sqrt{3} y-9=0
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow y=\frac{6 \sqrt{3} \pm \sqrt{108+36}}{2}=\frac{6 \sqrt{3} \pm 12}{2}=3 \sqrt{3} \pm 6 \\\\
& \text { as } y \in(-3.0) \therefore y=3 \sqrt{3}-6
\end{aligned}
$$

**Case-2 :** When $0 < y < 3$

$$
\begin{aligned}
& \tan ^{-1}\left(\frac{6 y}{9-y^2}\right)+\tan ^{-1}\left(\frac{6 y}{9-y^2}\right)=\frac{2 \pi}{3} \\\\
& \Rightarrow 2 \tan ^{-1}\left(\frac{6 y}{9-y^2}\right)=\frac{2 \pi}{3} \\\\
& \Rightarrow \frac{6 y}{9-y^2}=\sqrt{3}
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow 6 y=9 \sqrt{3}-\sqrt{3} y^2 \\\\
& \Rightarrow \sqrt{3} y^2+6 y-9 \sqrt{3}=0 \\\\
& \Rightarrow \sqrt{3} y^2+9 y-3 y-9 \sqrt{3}=0 \\\\
& \Rightarrow \sqrt{3} y(y+3 \sqrt{3})-3(y+3 \sqrt{3})=0 \\\\
& \Rightarrow(y+3 \sqrt{3})-(\sqrt{3} y-3)=0
\end{aligned}
$$

$$
y \neq-3 \sqrt{3} \quad \therefore y=\sqrt{3} \text { as } y \in(0,3)
$$

$$
\therefore \text { Sum of solutions }=\sqrt{3}+(3 \sqrt{3}-6)=4 \sqrt{3}-6
$$

</details>

---

### Q45. (JEE ADVANCED 2023 · hard)

Let $\tan ^{-1}(x) \in\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, for $x \in \mathbb{R}$. Then the number of real solutions of the equation $\sqrt{1+\cos (2 x)}=\sqrt{2} \tan ^{-1}(\tan x)$ in the set $\left(-\frac{3 \pi}{2},-\frac{\pi}{2}\right) \cup\left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \cup\left(\frac{\pi}{2}, \frac{3 \pi}{2}\right)$ is equal to :


**Answer:** 3

<details><summary>Solution</summary>

$\sqrt{1+\cos 2 x}=\sqrt{2} \tan ^{-1}(\tan x)$

$\begin{aligned} & \Rightarrow \sqrt{2 \cos ^2 x}=\sqrt{2} \tan ^{-1} \tan x \\\\ & \Rightarrow \sqrt{2}|\cos x|=\sqrt{2} \tan ^{-1} \tan x \\\\ & \Rightarrow |\cos x|=\tan ^{-1} \tan x\end{aligned}$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ls7zio9s/9a0db0a9-5a88-413b-a59b-06bc109ef74c/0ff28600-c3a0-11ee-b20f-23a91f58f239/file-6y3zli1ls7zio9t.png)

Number of solution $=3$.

</details>

---

### Q46. (JEE MAIN 2022 · medium)

The domain of the function $$f(x)=\sin ^{-1}\left(\frac{x^{2}-3 x+2}{x^{2}+2 x+7}\right)$$ is :

A. $$[1, \infty)$$
B. $$[-1,2]$$
C. $$[-1, \infty)$$
D. $$(-\infty, 2]$$

**Answer:** C

<details><summary>Solution</summary>

$f(x)=\sin ^{-1}\left(\frac{x^{2}-3 x+2}{x^{2}+2 x+7}\right)$

$$
-1 \leq \frac{x^{2}-3 x+2}{x^{2}+2 x+7} \leq 1
$$

$$
\begin{aligned}
& \frac{x^{2}-3 x+2}{x^{2}+2 x+7} \leq 1 \\\\
& x^{2}-3 x+2 \leq x^{2}+2 x+7 \\\\
& 5 x \geq-5 \\\\
& x \geq-1
\end{aligned}
$$

And $$
\frac{x^{2}-3 x+2}{x^{2}+2 x+7} \geq-1
$$

$$
x^{2}-3 x+2 \geq-x^{2}-2 x-7
$$

$2 x^{2}-x+9 \geq 0$

$$
x \in R
$$

(i) $\cap$ (ii)

Domain $\in[-1, \infty)$

</details>

---

### Q47. (JEE MAIN 2022 · medium)

The sum of the absolute maximum and absolute minimum values of the function $$f(x)=\tan ^{-1}(\sin x-\cos x)$$ in the interval $$[0, \pi]$$ is :

A. 0
B. $$\tan ^{-1}\left(\frac{1}{\sqrt{2}}\right)-\frac{\pi}{4}$$
C. $$\cos ^{-1}\left(\frac{1}{\sqrt{3}}\right)-\frac{\pi}{4}$$
D. $$\frac{-\pi}{12}$$

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = {\tan ^{ - 1}}(\sin x - \cos x),\,\,\,\,\,[0,\pi ]$$

Let $$g(x) = \sin x - \cos x$$

$$ = \sqrt 2 \sin \left( {x - {\pi  \over 4}} \right)$$ and $$x - {\pi  \over 4} \in \left[ {{{ - \pi } \over 4},\,{{3\pi } \over 4}} \right]$$

$$\therefore$$ $$g(x) \in \left[ { - 1,\,\sqrt 2 } \right]$$

and $${\tan ^{ - 1}}x$$ is an increasing function

$$\therefore$$ $$f(x) \in \left[ {{{\tan }^{ - 1}}( - 1),\,{{\tan }^{ - 1}}\sqrt 2 } \right]$$

$$ \in \left[ { - {\pi  \over 4},\,{{\tan }^{ - 1}}\sqrt 2 } \right]$$

$$\therefore$$ Sum of $${f_{\max }}$$ and $${f_{\min }} = {\tan ^{ - 1}}\sqrt 2  - {\pi  \over 4}$$

$$ = {\cos ^{ - 1}}\left( {{1 \over {\sqrt 3 }}} \right) - {\pi  \over 4}$$

</details>

---

### Q48. (JEE MAIN 2022 · medium)

Considering only the principal values of the inverse trigonometric functions, the domain of the function $$f(x)=\cos ^{-1}\left(\frac{x^{2}-4 x+2}{x^{2}+3}\right)$$ is :

A. $$\left(-\infty, \frac{1}{4}\right]$$
B. $$\left[-\frac{1}{4}, \infty\right)$$
C. $$(-1 / 3, \infty)$$
D. $$\left(-\infty, \frac{1}{3}\right]$$

**Answer:** B

<details><summary>Solution</summary>

$$ - 1 \le {{{x^2} - 4x + 2} \over {{x^2} + 3}} \le 1$$

$$ \Rightarrow  - {x^2} - 3 \le {x^2} - 4x + 2 \le {x^2} + 3$$

$$ \Rightarrow 2{x^2} - 4x + 5 \ge 0$$ & $$ - 4x \le 1$$

$$x \in R$$ & $$x \ge  - {1 \over 4}$$

So domain is $$\left[ { - {1 \over 4},\infty } \right)$$

</details>

---

### Q49. (JEE MAIN 2022 · medium)

Considering the principal values of the inverse trigonometric functions, the sum of all the solutions of the equation $$\cos ^{-1}(x)-2 \sin ^{-1}(x)=\cos ^{-1}(2 x)$$ is equal to :

A. 0
B. 1
C. $$\frac{1}{2}$$
D. $$-\frac{1}{2}$$

**Answer:** A

<details><summary>Solution</summary>

$${\cos ^{ - 1}}x - 2{\sin ^{ - 1}}x = {\cos ^{ - 1}}2x$$

For Domain : $$x \in \left[ {{{ - 1} \over 2},{1 \over 2}} \right]$$

$${\cos ^{ - 1}}x - 2\left( {{\pi  \over 2} - {{\cos }^{ - 1}}x} \right) = {\cos ^{ - 1}}(2x)$$

$$ \Rightarrow {\cos ^{ - 1}}x + 2{\cos ^{ - 1}}x = \pi  + {\cos ^{ - 1}}2x$$

$$ \Rightarrow \cos (3{\cos ^{ - 1}}x) =  - \cos ({\cos ^{ - 1}}2x)$$

$$ \Rightarrow 4{x^3} = x$$

$$ \Rightarrow x = 3,\, \pm \,{1 \over 2}$$

</details>

---

### Q50. (JEE MAIN 2022 · medium)

The domain of the function $$f(x)=\sin ^{-1}\left[2 x^{2}-3\right]+\log _{2}\left(\log _{\frac{1}{2}}\left(x^{2}-5 x+5\right)\right)$$, where [t] is the greatest integer function, is :

A. $$
\left(-\sqrt{\frac{5}{2}}, \frac{5-\sqrt{5}}{2}\right)
$$
B. $$
\left(\frac{5-\sqrt{5}}{2}, \frac{5+\sqrt{5}}{2}\right)
$$
C. $$
\left(1, \frac{5-\sqrt{5}}{2}\right)
$$
D. $$
\left[1, \frac{5+\sqrt{5}}{2}\right)
$$

**Answer:** C

<details><summary>Solution</summary>

$$ - 1 \le 2{x^2} - 3 or $$2 \le 2{x^2} or $$1 \le {x^2} $$x \in \left( { - \sqrt {{5 \over 2}} , - 1} \right] \cup \left[ {1,\sqrt {{5 \over 2}} } \right)$$

$${\log _{{1 \over 2}}}({x^2} - 5x + 5) > 0$$

$$0 $${x^2} - 5x + 5 > 0$$ & $${x^2} - 5x + 4 $$x \in \left( { - \infty ,{{5 - \sqrt 5 } \over 2}} \right) \cup \left( {{{5 + \sqrt 5 } \over 2},\infty } \right)$$

& $$x \in ( - \infty ,1) \cup (4,\infty )$$

Taking intersection

$$x \in \left( {1,{{5 - \sqrt 5 } \over 2}} \right)$$

</details>

---

### Q51. (JEE MAIN 2022 · medium)

If $$0 < x < {1 \over {\sqrt 2 }}$$ and $${{{{\sin }^{ - 1}}x} \over \alpha } = {{{{\cos }^{ - 1}}x} \over \beta }$$, then the value of $$\sin \left( {{{2\pi \alpha } \over {\alpha  + \beta }}} \right)$$ is :

A. $$4 \sqrt{\left(1-x^{2}\right)}\left(1-2 x^{2}\right)$$
B. $$4 x \sqrt{\left(1-x^{2}\right)}\left(1-2 x^{2}\right)$$
C. $$2 x \sqrt{\left(1-x^{2}\right)}\left(1-4 x^{2}\right)$$
D. $$4 \sqrt{\left(1-x^{2}\right)}\left(1-4 x^{2}\right)$$

**Answer:** B

<details><summary>Solution</summary>

Let $${{{{\sin }^{ - 1}}x} \over \alpha } = {{{{\cos }^{ - 1}}x} \over \beta } = k \Rightarrow {\sin ^{ - 1}}x + {\cos ^{ - 1}}x = k(\alpha  + \beta )$$

$$ \Rightarrow \alpha  + \beta  = {\pi  \over {2k}}$$

Now, $${{2\pi \,\alpha } \over {\alpha  + \beta }} = {{2\pi \,\alpha } \over {{\pi  \over {2k}}}} = 4k\alpha  = 4{\sin ^{ - 1}}x$$

Here $$\sin \left( {{{2\pi \,\alpha } \over {\alpha  + \beta }}} \right) = \sin (4{\sin ^{ - 1}}x)$$

Let $${\sin ^{ - 1}}x = \theta $$

$$\because$$ $$x \in \left( {0,{1 \over {\sqrt 2 }}} \right) \Rightarrow \theta  \in \left( {0,{\pi  \over 4}} \right)$$

$$ \Rightarrow x = \sin \theta $$

$$ \Rightarrow \cos \theta  = \sqrt {1 - {x^2}} $$

$$ \Rightarrow \sin 2\theta  = 2x\,.\,\sqrt {1 - {x^2}} $$

$$ \Rightarrow \cos 2\theta  = \sqrt {1 - 4{x^2}(1 - {x^2})}  = \sqrt {{{(2{x^2} - 1)}^2}}  = 1 - 2{x^2}$$

$$\because$$ $$\left( {\cos 2\theta  > 0\,\mathrm{as}\,2\theta  \in \left( {0,{\pi  \over 2}} \right)} \right)$$

$$ \Rightarrow \sin 4\theta  = 2\,.\,2x\sqrt {1 - {x^2}} (1 - 2{x^2})$$

$$ = 4x\sqrt {1 - {x^2}} (1 - 2{x^2})$$

</details>

---

### Q52. (JEE MAIN 2022 · medium)

$$\tan \left(2 \tan ^{-1} \frac{1}{5}+\sec ^{-1} \frac{\sqrt{5}}{2}+2 \tan ^{-1} \frac{1}{8}\right)$$ is equal to :

A. 1
B. 2
C. $$\frac{1}{4}$$
D. $$\frac{5}{4}$$

**Answer:** B

<details><summary>Solution</summary>

$$\tan \left( {2{{\tan }^{ - 1}}{1 \over 5} + {{\sec }^{ - 1}}{{\sqrt 5 } \over 2} + 2{{\tan }^{ - 1}}{1 \over 8}} \right)$$

$$ = \tan \left( {2{{\tan }^{ - 1}}\left( {{{{1 \over 5} + {1 \over 8}} \over {1 - {1 \over 5}\,.\,{1 \over 8}}}} \right) + {{\sec }^{ - 1}}{{\sqrt 5 } \over 2}} \right)$$

$$ = \tan \left[ {2{{\tan }^{ - 1}}{1 \over 3} + {{\tan }^{ - 1}}{1 \over 2}} \right]$$

$$ = \tan \left[ {{{\tan }^{ - 1}}{{{2 \over 3}} \over {1 - {1 \over 9}}} + {{\tan }^{ - 1}}{1 \over 2}} \right]$$

$$ = \tan \left[ {{{\tan }^{ - 1}}{3 \over 4} + {{\tan }^{ - 1}}{1 \over 2}} \right]$$

$$ = \tan \left[ {{{\tan }^{ - 1}}{{{3 \over 4} + {1 \over 2}} \over {1 - {3 \over 8}}}} \right] = \tan \left[ {{{\tan }^{ - 1}}{{{5 \over 4}} \over {{5 \over 8}}}} \right]$$

$$ = \tan [{\tan ^{ - 1}}2] = 2$$

</details>

---

### Q53. (JEE MAIN 2022 · medium)

Let m and M respectively be the minimum and the maximum values of $$f(x) = {\sin ^{ - 1}}2x + \sin 2x + {\cos ^{ - 1}}2x + \cos 2x,\,x \in \left[ {0,{\pi  \over 8}} \right]$$. Then m + M is equal to :

A. $$1 + \sqrt 2  + \pi $$
B. $$\left( {1 + \sqrt 2 } \right)\pi $$
C. $$\pi  + \sqrt 2 $$
D. $$1 + \pi $$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = {\sin ^{ - 1}}(2x) + \sin 2x + {\cos ^{ - 1}}(2x) + \cos 2x$$

$$ = {\sin ^{ - 1}}(2x) + {\cos ^{ - 1}}(2x) + \sin 2x + \cos 2x$$

$$ = {\pi  \over 2} + \sqrt 2 \left( {{1 \over {\sqrt 2 }}\sin 2x + {1 \over {\sqrt 2 }}\cos 2x} \right)$$

$$ = {\pi  \over 2} + \sqrt 2 \left( {\cos {\pi  \over 4}\sin 2x + \sin {\pi  \over 4}\cos 2x} \right)$$

$$ = {\pi  \over 2} + \sqrt 2 \,.\,\sin \left( {2x + {\pi  \over 4}} \right)$$

f(x) is maximum when $$\sin \left( {2x + {\pi  \over 4}} \right)$$ is maximum means $$x = {\pi  \over 8}$$ or $$\sin \left( {2 \times {\pi  \over 8} + {\pi  \over 4}} \right) = \sin {\pi  \over 2} = 1$$

$$\therefore$$ $${\left[ {f(x)} \right]_{\max }} = {\pi  \over 2} + \sqrt 2 \,.\,1 = {\pi  \over 2} + \sqrt 2  = M$$

f(x) is minimum when $$\sin \left( {2x + {\pi  \over 4}} \right)$$ is minimum means $$x = 0$$ or $$\sin \left( {2 \times 0 + {\pi  \over 4}} \right) = {1 \over {\sqrt 2 }}$$

$$\therefore$$ $${\left[ {f(x)} \right]_{\min }} = {\pi  \over 2} + \sqrt 2 \,.\,{1 \over {\sqrt 2 }} = {\pi  \over 2} + 1 = m$$

$$\therefore$$ $$m + M = {\pi  \over 2} + \sqrt 2  + {\pi  \over 2} + 1 = \pi  + \sqrt 2  + 1$$

</details>

---

### Q54. (JEE MAIN 2022 · medium)

Let $$\alpha  = \tan \left( {{{5\pi } \over {16}}\sin \left( {2{{\cos }^{ - 1}}\left( {{1 \over {\sqrt 5 }}} \right)} \right)} \right)$$ and $$\beta  = \cos \left( {{{\sin }^{ - 1}}\left( {{4 \over 5}} \right) + {{\sec }^{ - 1}}\left( {{5 \over 3}} \right)} \right)$$ where the inverse trigonometric functions take principal values. Then, the equation whose roots are $$\alpha$$ and $$\beta$$ is :

A. $$15{x^2} - 8x - 7 = 0$$
B. $$5{x^2} - 12x + 7 = 0$$
C. $$25{x^2} - 18x - 7 = 0$$
D. $$25{x^2} - 32x + 7 = 0$$

**Answer:** C

<details><summary>Solution</summary>

Given,

$$\alpha  = \tan \left( {{{5\pi } \over {16}}\sin \left( {2{{\cos }^{ - 1}}\left( {{1 \over {\sqrt 5 }}} \right)} \right)} \right)$$

We know, $$2{\cos ^{ - 1}}x = {\cos ^{ - 1}}(2{x^2} - 1)$$

$$\therefore$$ $$2{\cos ^{ - 1}}\left( {{1 \over {\sqrt 5 }}} \right) = {\cos ^1}\left( {2 \times {1 \over 5} - 1} \right) = {\cos ^{ - 1}}\left( { - {3 \over 5}} \right)$$

$$\therefore$$ $$\alpha = \tan \left( {{{5\pi } \over {16}}\sin \left( {{{\cos }^{ - 1}}\left( { - {3 \over 5}} \right)} \right.} \right)$$

$$ = \tan \left( {{{5\pi } \over {16}}\sin \left( {\pi  - {{\cos }^{ - 1}}\left( {  {3 \over 5}} \right)} \right.} \right)$$

$$ = \tan \left( {{{5\pi } \over {16}}\sin \left( {{{\cos }^{ - 1}}\left( {{3 \over 5}} \right)} \right.} \right)$$

$$ = \tan \left( {{{5\pi } \over {16}}\sin \left( {{{\sin }^{ - 1}}\left( {{4 \over 5}} \right)} \right.} \right)$$

$$ = \tan \left( {{{5\pi } \over {16}} \times {4 \over 5}} \right)$$

$$ = \tan \left( {{\pi  \over 4}} \right)$$

$$ = 1$$

$$\therefore$$ $$\alpha  = 1$$

Also given,

$$\beta  = \cos \left( {{{\sin }^{ - 1}}\left( {{4 \over 5}} \right) + {{\sec }^{ - 1}}\left( {{5 \over 3}} \right)} \right)$$

$$ = \cos \left( {{{\cos }^{ - 1}}\left( {{3 \over 5}} \right) + {{\cos }^{ - 1}}\left( {{3 \over 5}} \right)} \right)$$

$$ = \cos \left( {2{{\cos }^{ - 1}}\left( {{3 \over 5}} \right)} \right)$$

$$ = \cos \left( {{{\cos }^{ - 1}}\left( {2\left. {{{\left( {{3 \over 5}} \right)}^2} - 1} \right)} \right.} \right)$$

$$ = \cos \left( {{{\cos }^{-1}}\left( {{{18} \over {25}} - 1} \right.} \right)$$

$$ = {{18} \over {25}} - 1$$

$$ = {{18 - 25} \over {25}}$$

$$ =  - {7 \over {25}}$$

$$\therefore$$ $$\beta  =  - {7 \over {25}}$$

$$\therefore$$ The quadratic equation with roots $$\alpha$$ and $$\beta$$ is

$${x^2} - (\alpha  + \beta )x + \alpha \beta  = 0$$

$$ \Rightarrow {x^2} - \left( {1 - {7 \over {25}}} \right)x + 1 \times \left( { - {7 \over {25}}} \right) = 0$$

$$ \Rightarrow 25{x^2} - 18x - 7 = 0$$

</details>

---

### Q55. (JEE MAIN 2022 · medium)

The domain of the function $${\cos ^{ - 1}}\left( {{{2{{\sin }^{ - 1}}\left( {{1 \over {4{x^2} - 1}}} \right)} \over \pi }} \right)$$ is :

A. $$R - \left\{ { - {1 \over 2},{1 \over 2}} \right\}$$
B. $$( - \infty , - 1] \cup [1,\infty ) \cup \{ 0\} $$
C. $$\left( { - \infty ,{{ - 1} \over 2}} \right) \cup \left( {{1 \over 2},\infty } \right) \cup \{ 0\} $$
D. $$\left( { - \infty ,{{ - 1} \over {\sqrt 2 }}} \right] \cup \left[ {{1 \over {\sqrt 2 }},\infty } \right) \cup \{ 0\} $$

**Answer:** D

<details><summary>Solution</summary>

$$ - 1 \le {{2{{\sin }^{ - 1}}\left( {{1 \over {4{x^2} - 1}}} \right)} \over \pi } \le 1$$

$$ \Rightarrow  - {\pi  \over 2} \le {\sin ^{ - 1}}\left( {{1 \over {4{x^2} - 1}}} \right) \le {\pi  \over 2}$$

$$ \Rightarrow  - 1 \le {1 \over {4{x^2} - 1}} \le 1$$

$$\therefore$$ $${1 \over {4{x^2} - 1}} + 1 \ge 0$$

$$ \Rightarrow {{1 + 4{x^2} - 1} \over {4{x^2} - 1}} \ge 0$$

$$ \Rightarrow {{4{x^2}} \over {4{x^2} - 1}} \ge 0$$ 

$$ \Rightarrow $$ $${{4{x^2}} \over {\left( {2x + 1} \right)\left( {2x - 1} \right)}} \ge 0$$ ...... (1)

$$\therefore$$ $$x \in \left( { - \alpha , - {1 \over 2}} \right) \cup \{ 0\}  \cup \left( {{1 \over 2},\alpha } \right)$$   .....(2)

And $${1 \over {4{x^2} - 1}} - 1 \le 0$$

$$ \Rightarrow {{1 - 4{x^2} + 1} \over {4{x^2} - 1}} \le 0$$

$$ \Rightarrow {{2 - 4{x^2}} \over {4{x^2} - 1}} \le 0$$

$$ \Rightarrow {{2{x^2} - 1} \over {4{x^2} - 1}} \ge 0$$

$$ \Rightarrow $$ $${{\left( {\sqrt 2 x + 1} \right)\left( {\sqrt 2 x - 1} \right)} \over {\left( {2x + 1} \right)\left( {2x - 1} \right)}} \ge 0$$  ...... (3)

$$x \in \left( { - \alpha , - {1 \over {\sqrt 2 }}} \right) \cup \left( { - {1 \over 2},{1 \over 2}} \right) \cup \left( {{1 \over {\sqrt 2 }},\alpha } \right)$$ .....(4)

From (3) and (4), we get

$$\therefore$$ $$x \in \left[ { - \alpha , - {1 \over {\sqrt 2 }}} \right) \cup \left[ {{1 \over {\sqrt 2 }},\alpha } \right) \cup \{ 0\} $$

</details>

---

### Q56. (JEE MAIN 2022 · medium)

The value of $$\cot \left( {\sum\limits_{n = 1}^{50} {{{\tan }^{ - 1}}\left( {{1 \over {1 + n + {n^2}}}} \right)} } \right)$$ is :

A. $${{26} \over {25}}$$
B. $${{25} \over {26}}$$
C. $${{50} \over {51}}$$
D. $${{52} \over {51}}$$

**Answer:** A

<details><summary>Solution</summary>

$$\cot \left( {\sum\limits_{n = 1}^{50} {{{\tan }^{ - 1}}\left( {{1 \over {1 + n + {n^2}}}} \right)} } \right)$$

$$ = \cot \left( {\sum\limits_{n = 1}^{50} {{{\tan }^{ - 1}}\left( {{{(n + 1) - n} \over {1 + (n + 1)n}}} \right)} } \right)$$

$$ = \cot \left( {\sum\limits_{n = 1}^{50} {({{\tan }^{ - 1}}(n + 1) - {{\tan }^{ - 1}}n} } \right)$$

$$ = \cot ({\tan ^{ - 1}}51 - {\tan ^{ - 1}}1)$$

$$ = \cot \left( {{{\tan }^{ - 1}}\left( {{{51 - 1} \over {1 + 51}}} \right)} \right)$$

$$ = \cot \left( {{{\cot }^{ - 1}}\left( {{{52} \over {50}}} \right)} \right)$$

$$ = {{26} \over {25}}$$

</details>

---

### Q57. (JEE MAIN 2022 · easy)

$${\sin ^1}\left( {\sin {{2\pi } \over 3}} \right) + {\cos ^{ - 1}}\left( {\cos {{7\pi } \over 6}} \right) + {\tan ^{ - 1}}\left( {\tan {{3\pi } \over 4}} \right)$$ is equal to :

A. $${{11\pi } \over {12}}$$
B. $${{17\pi } \over {12}}$$
C. $${{31\pi } \over {12}}$$
D. $$-$$$${{3\pi } \over {4}}$$

**Answer:** A

<details><summary>Solution</summary>

$${\sin ^{ - 1}}\left( {{{\sqrt 3 } \over 2}} \right) + {\cos ^{ - 1}}\left( {{{ - \sqrt 3 } \over 2}} \right) + {\tan ^{ - 1}}\left( { - 1} \right)$$

$$ = {\pi  \over 3} + {{5\pi } \over 6} - {\pi  \over 4}$$

$$ = {{4\pi  + 10\pi  - 3\pi } \over {12}} = {{11\pi } \over {12}}$$

</details>

---

### Q58. (JEE MAIN 2022 · medium)

If the inverse trigonometric functions take principal values then 

$${\cos ^{ - 1}}\left( {{3 \over {10}}\cos \left( {{{\tan }^{ - 1}}\left( {{4 \over 3}} \right)} \right) + {2 \over 5}\sin \left( {{{\tan }^{ - 1}}\left( {{4 \over 3}} \right)} \right)} \right)$$ is equal to :

A. 0
B. $${\pi  \over 4}$$
C. $${\pi  \over 3}$$
D. $${\pi  \over 6}$$

**Answer:** C

<details><summary>Solution</summary>

$${\cos ^{ - 1}}\left( {{3 \over {10}}\cos \left( {{{\tan }^{ - 1}}\left( {{4 \over 3}} \right)} \right) + {2 \over 5}\sin \left( {{{\tan }^{ - 1}}\left( {{4 \over 3}} \right)} \right)} \right)$$

$$ = {\cos ^{ - 1}}\left( {{3 \over {10}}\,.\,{3 \over 5} + {2 \over 5}\,.\,{4 \over 5}} \right)$$

$$ = {\cos ^{ - 1}}\left( {{1 \over 2}} \right) = {\pi  \over 3}$$

</details>

---

### Q59. (JEE MAIN 2022 · easy)

The value of $${\tan ^{ - 1}}\left( {{{\cos \left( {{{15\pi } \over 4}} \right) - 1} \over {\sin \left( {{\pi  \over 4}} \right)}}} \right)$$ is equal to :

A. $$ - {\pi  \over 4}$$
B. $$ - {\pi  \over 8}$$
C. $$ - {{5\pi } \over {12}}$$
D. $$ - {{4\pi } \over 9}$$

**Answer:** B

<details><summary>Solution</summary>

$${\tan ^{ - 1}}\left( {{{\cos \left( {{{15\pi } \over 4}} \right) - 1} \over {\sin {\pi  \over 4}}}} \right)$$

$$ = {\tan ^{ - 1}}\left( {{{{1 \over {\sqrt 2 }} - 1} \over {{1 \over {\sqrt 2 }}}}} \right)$$

$$ = {\tan ^{ - 1}}(1 - \sqrt 2 ) =  - {\tan ^{ - 1}}(\sqrt 2  - 1)$$

$$ =  - {\pi  \over 8}$$

</details>

---

### Q60. (JEE MAIN 2022 · medium)

Let $$x * y = {x^2} + {y^3}$$ and $$(x * 1) * 1 = x * (1 * 1)$$.

Then a value of $$2{\sin ^{ - 1}}\left( {{{{x^4} + {x^2} - 2} \over {{x^4} + {x^2} + 2}}} \right)$$ is :

A. $${\pi  \over 4}$$
B. $${\pi  \over 3}$$
C. $${\pi  \over 2}$$
D. $${\pi  \over 6}$$

**Answer:** B

<details><summary>Solution</summary>

The star "*" in this context represents a binary operation, similar to addition (+), subtraction (-), multiplication (×), and division (÷). It is a custom operation defined by the problem statement, and the specific rules of the operation are provided in the problem. 

In this case, the operation "*" is defined by the equation $x * y = x^2 + y^3$, which means if you have two numbers $x$ and $y$, then the result of applying the "*" operation to them is $x^2 + y^3$. 

The problem also specifies an additional rule for this operation: $(x * 1) * 1 = x * (1 * 1)$, which needs to be taken into account when solving the problem. This is a type of "associativity" condition.
Given,

$$x\, * \,y = {x^2} + {y^3}$$

$$\therefore$$ $$x\, * \,1 = {x^2} + {1^3} = {x^2} + 1$$

Now, $$(x\, * \,1)\, * \,1 = ({x^2} + 1)\, * \,1$$

$$ \Rightarrow (x\, * \,1)\, * \,1 = {({x^2} + 1)^2} + {1^3}$$

$$ \Rightarrow (x\, * \,1)\, * \,1 = {x^4} + 1 + 2{x^2} + 1$$

Also, $$x\, * \,(1\, * \,1)$$

$$ = x\, * \,({1^2} + {1^3})$$

$$ = x\, * \,2$$

$$ = {x^2} + {2^3}$$

$$ = {x^2} + 8$$

Given that,

$$(x\, * \,1)\, * \,1 = x\, * \,(1\, * \,1)$$

$$\therefore$$ $${x^4} + 1 + 2{x^2} + 1 = {x^2} + 8$$

$$ \Rightarrow {x^4} + {x^2} - 6 = 0$$

$$ \Rightarrow {x^4} + 3{x^2} - 2{x^2} - 6 = 0$$

$$ \Rightarrow {x^2}({x^2} + 3) - 2({x^3} + 3) = 0$$

$$ \Rightarrow ({x^2} + 3)({x^2} - 2) = 0$$

$$ \Rightarrow {x^2} = 2,\, - 3$$

[$${x^2} = -3$$ not possible as square of anything should be always positive]
$$\therefore$$ $${x^2} = 2$$

$$\therefore$$ Now,

$$2{\sin ^{ - 1}}\left( {{{{x^4} + {x^2} - 2} \over {{x^4} + {x^2} + 2}}} \right)$$

$$ = 2{\sin ^{ - 1}}\left( {{{{2^2} + 2 - 2} \over {{2^2} + 2 + 2}}} \right)$$

$$ = 2{\sin ^{ - 1}}\left( {{4 \over 8}} \right)$$

$$ = 2{\sin ^{ - 1}}\left( {{1 \over 2}} \right)$$

$$ = 2 \times {\pi  \over 6}$$

$$ = {\pi  \over 3}$$

</details>

---

### Q61. (JEE MAIN 2022 · medium)

The set of all values of k for which 

$${({\tan ^{ - 1}}x)^3} + {({\cot ^{ - 1}}x)^3} = k{\pi ^3},\,x \in R$$, is the interval :

A. $$\left[ {{1 \over {32}},{7 \over 8}} \right)$$
B. $$\left( {{1 \over {24}},{{13} \over {16}}} \right)$$
C. $$\left[ {{1 \over {48}},{{13} \over {16}}} \right]$$
D. $$\left[ {{1 \over {32}},{9 \over 8}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$${({\tan ^{ - 1}}x)^3} + {({\cot ^{ - 1}}x)^3} = k{\pi ^3}$$

Let $$f(t) = {t^3} + {\left( {{\pi  \over 2} - t} \right)^3}$$

Where $$t = {\tan ^{ - 1}}x$$ ; $$x \in \left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$

$$ = {t^3} + {\left( {{\pi  \over 2}} \right)^3} - {{3{\pi ^2}t} \over 4} + {{3\pi } \over 2}{t^2} - {t^3}$$

$$f(t) = {{3\pi } \over 2}{t^2} - {{3{\pi ^2}} \over 4}\,.\,t + {{{\pi ^3}} \over 8}$$

This is a quadratic equation of t.

Here, coefficient of t^{2} term is $${{3\pi } \over 2}$$ which is > 0.

$$\therefore$$ It is a upward parabola.

Now, $$f'(t) = 3\pi t - {{3{\pi ^2}} \over 4}$$

$$f''(t) = 3\pi  > 0$$

$$\therefore$$ $$3\pi t - {{3{\pi ^2}} \over 4} = 0$$

$$ \Rightarrow t = {\pi  \over 4}$$ (minima)

$$\therefore$$ vertex of graph at $${\pi  \over 4}$$

 ![](https://app-content.cdn.examgoal.net/image/1l5d349j2/93a986e3-81fb-491a-9045-ba91b8ee8ccd/15480400-ff15-11ec-8a3d-a39bde0e21e9/file-1l5d349j5.png) 

$$\therefore$$ Minimum value at $${\pi  \over 4}$$ and maximum value at $$-$$$${\pi  \over 2}$$.

$$\therefore$$ $$f\left( {{\pi  \over 4}} \right) = {{{\pi ^3}} \over {64}} + {\left( {{\pi  \over 2} - {\pi  \over 4}} \right)^3} = {{{\pi ^3}} \over {32}}$$

$$f\left( { - {\pi  \over 2}} \right) =  - {{{\pi ^3}} \over 8} + {\pi ^3}$$

$$ = {{7{\pi ^3}} \over 8}$$

$$\therefore$$ $$k{\pi ^3} \in \left[ {{{{\pi ^3}} \over {32}},\,{{7{\pi ^3}} \over 8}} \right)$$

$$ \Rightarrow k \in \left[ {{1 \over {32}},\,{7 \over 8}} \right)$$

</details>

---

### Q62. (JEE MAIN 2022 · hard)

The domain of the function 

$$f(x) = {{{{\cos }^{ - 1}}\left( {{{{x^2} - 5x + 6} \over {{x^2} - 9}}} \right)} \over {{{\log }_e}({x^2} - 3x + 2)}}$$ is :

A. $$( - \infty ,1) \cup (2,\infty )$$
B. $$(2,\infty )$$
C. $$\left[ { - {1 \over 2},1} \right) \cup (2,\infty )$$
D. $$\left[ { - {1 \over 2},1} \right) \cup (2,\infty ) - \left\{ 3,{{{3 + \sqrt 5 } \over 2},{{3 - \sqrt 5 } \over 2}} \right\}$$

**Answer:** D

<details><summary>Solution</summary>

$-1 \leq \frac{x^{2}-5 x+6}{x^{2}-9} \leq 1$ and $x^{2}-3 x+2>0, \neq 1$

$$
\frac{(x-3)(2 x+1)}{x^{2}-9} \geq 0 \mid \frac{5(x-3)}{x^{2}-9} \geq 0
$$

The solution to this inequality is

$x \in\left[\frac{-1}{2}, \infty\right)-\{3\}$

for $x^{2}-3 x+2>0$ and $\neq 1$

$$
x \in(-\infty, 1) \cup(2, \infty)-\left\{\frac{3-\sqrt{5}}{2}, \frac{3+\sqrt{5}}{2}\right\}
$$

Combining the two solution sets (taking intersection)

$$
x \in\left[-\frac{1}{2}, 1\right) \cup(2, \infty)-\left\{\frac{3-\sqrt{5}}{2}, \frac{3+\sqrt{5}}{2}\right\}
$$

</details>

---

### Q63. (JEE MAIN 2022 · hard)

For $$k \in \mathbb{R}$$, let the solutions of the equation $$\cos \left(\sin ^{-1}\left(x \cot \left(\tan ^{-1}\left(\cos \left(\sin ^{-1} x\right)\right)\right)\right)\right)=k, 0<|x|<\frac{1}{\sqrt{2}}$$ be $$\alpha$$ and $$\beta$$, where the inverse trigonometric functions take only principal values. If the solutions of the equation $$x^{2}-b x-5=0$$ are $$\frac{1}{\alpha^{2}}+\frac{1}{\beta^{2}}$$ and $$\frac{\alpha}{\beta}$$, then $$\frac{b}{k^{2}}$$ is equal to ____________.


**Answer:** 12

<details><summary>Solution</summary>

$$\cos \left( {{{\sin }^{ - 1}}\left( {x\cot \left( {{{\tan }^{ - 1}}\left( {\cos \left( {{{\sin }^{ - 1}}} \right)} \right)} \right)} \right)} \right) = k$$

$$ \Rightarrow \cos \left( {{{\sin }^{ - 1}}\left( {x\cot \left( {{{\tan }^{ - 1}}\sqrt {1 - {x^2}} } \right)} \right)} \right) = k$$

$$ \Rightarrow \cos \left( {{{\sin }^{ - 1}}\left( {{x \over {\sqrt {1 - {x^2}} }}} \right)} \right) = k$$

$$ \Rightarrow {{\sqrt {1 - 2{x^2}} } \over {\sqrt {1 - {x^2}} }} = k$$

$$ \Rightarrow {{1 - 2{x^2}} \over {1 - {x^2}}} = {k^2}$$

$$ \Rightarrow 1 - 2{x^2} = {k^2} - {k^2}{x^2}$$

$$\therefore$$![](https://app-content.cdn.examgoal.net/image/1l7ps10fx/454d4b24-e609-4a62-af81-65229ca491c4/559cd2d0-2da8-11ed-8542-f96181a425b5/file-1l7ps10fy.png)

$${1 \over {{\alpha ^2}}} + {1 \over {{\beta ^2}}} = 2\left( {{{{k^2} - 2} \over {{k^2} - 1}}} \right)$$ ...... (1)

and $${\alpha  \over \beta } =  - 1$$ ...... (2)

$$\therefore$$ $$2\left( {{{{k^2} - 2} \over {{k^2} - 1}}} \right)( - 1) =  - 5$$

$$ \Rightarrow {k^2} = {1 \over 3}$$

and $$b = S.R = 2\left( {{{{k^2} - 2} \over {{k^2} - 1}}} \right) - 1 = 4$$

$$\therefore$$ $${b \over {{k^2}}} = {4 \over {{1 \over 3}}} = 12$$

</details>

---

### Q64. (JEE MAIN 2022 · medium)

Let $$x = \sin (2{\tan ^{ - 1}}\alpha )$$ and $$y = \sin \left( {{1 \over 2}{{\tan }^{ - 1}}{4 \over 3}} \right)$$. If $$S = \{ a \in R:{y^2} = 1 - x\} $$, then $$\sum\limits_{\alpha  \in S}^{} {16{\alpha ^3}} $$ is equal to _______________.


**Answer:** 130

<details><summary>Solution</summary>

$$\because$$ $$x = \sin \left( {2{{\tan }^{ - 1}}\alpha } \right) = {{2\alpha } \over {1 + {\alpha ^2}}}$$ ...... (i)

and $$y = \sin \left( {{1 \over 2}{{\tan }^{ - 1}}{4 \over 3}} \right) = \sin \left( {{{\sin }^{ - 1}}{1 \over {\sqrt 5 }}} \right) = {1 \over {\sqrt 5 }}$$

Now, $${y^2} = 1 - x$$

$${1 \over 5} = 1 - {{2\alpha } \over {1 + {\alpha ^2}}}$$

$$ \Rightarrow 1 + {\alpha ^2} = 5 + 5{\alpha ^2} - 10\alpha $$

$$ \Rightarrow 2{\alpha ^2} - 5\alpha  + 2 = 0$$

$$\therefore$$ $$\alpha  = 2,{1 \over 2}$$

$$\therefore$$ $$\sum\limits_{\alpha  \in S} {16{\alpha ^3} = 16 \times {2^3} + 16 \times {1 \over {{2^3}}} = 130} $$

</details>

---

### Q65. (JEE MAIN 2022 · medium)

$$50\tan \left( {3{{\tan }^{ - 1}}\left( {{1 \over 2}} \right) + 2{{\cos }^{ - 1}}\left( {{1 \over {\sqrt 5 }}} \right)} \right) + 4\sqrt 2 \tan \left( {{1 \over 2}{{\tan }^{ - 1}}(2\sqrt 2 )} \right)$$ is equal to ____________.


**Answer:** 29

<details><summary>Solution</summary>

$50 \tan \left(\tan ^{-1} \frac{1}{2}+2 \tan ^{-1}\left(\frac{1}{2}\right)+2 \tan ^{-1}(2)\right)$

$$
+4 \sqrt{2} \tan \left(\frac{\tan ^{-1}}{2}(2 \sqrt{2})\right)
$$

$\Rightarrow 50 \tan \left(\pi+\tan ^{-1}\left(\frac{1}{2}\right)\right)+4 \sqrt{2} \tan \left(\frac{1}{2} \tan ^{-1} 2 \sqrt{2}\right)$

$\Rightarrow \quad 50\left(\frac{1}{2}\right)+4 \sqrt{2} \tan \alpha$

Where $2 \alpha=\tan ^{-1} 2 \sqrt{2}$

$\Rightarrow \frac{2 \tan \alpha}{1-\tan ^{2} \alpha}=2 \sqrt{2} \quad$.. (i)

$\Rightarrow \quad 2 \sqrt{2} \tan ^{2} \alpha+2 \tan \alpha-2 \sqrt{2}=0$

$\Rightarrow \quad 2 \sqrt{2} \tan ^{2} \alpha+4 \tan \alpha-2 \tan \alpha-2 \sqrt{2}=0$

$\Rightarrow(2 \sqrt{2} \tan \alpha-2)(\tan \alpha-\sqrt{2})=0$

$\Rightarrow \tan \alpha=\sqrt{2}$ or $\frac{1}{\sqrt{2}}$

$\Rightarrow \tan \alpha=\frac{1}{\sqrt{2}}$

$(\tan \alpha=\sqrt{2}$ doesn't satisfy (i))

$\Rightarrow \quad 25+4 \sqrt{2} \frac{1}{\sqrt{2}}=29$

</details>

---

### Q66. (JEE ADVANCED 2022 · medium)

Considering only the principal values of the inverse trigonometric functions, the value of

$$
\frac{3}{2} \cos ^{-1} \sqrt{\frac{2}{2+\pi^{2}}}+\frac{1}{4} \sin ^{-1} \frac{2 \sqrt{2} \pi}{2+\pi^{2}}+\tan ^{-1} \frac{\sqrt{2}}{\pi}
$$

is


**Answer:** 2.35TO2.37

<details><summary>Solution</summary>

Given, $${3 \over 2}{\cos ^{ - 1}}\sqrt {{2 \over {2 + {\pi ^2}}}}  + {1 \over 4}{\sin ^{ - 1}}\left( {{{2\sqrt 2 \pi } \over {2 + {\pi ^2}}}} \right) + {\tan ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right)$$

Let, $${\tan ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right) = \alpha $$

$$ \Rightarrow {{\sqrt 2 } \over \pi } = \tan \alpha $$

![](https://app-content.cdn.examgoal.net/image/1l7upqge7/3a10ef6a-433f-46fa-8d43-76201328d9db/490600f0-305f-11ed-be02-29ec3fdd6583/file-1l7upqge8.png)

We know, $$\sin 2\alpha  = {{2\tan \alpha } \over {1 + {{\tan }^2}\alpha }}$$

$$ = {{2\left( {{{\sqrt 2 } \over \pi }} \right)} \over {1 + {2 \over {{\pi ^2}}}}}$$

$$ = {{2\sqrt 2 \pi } \over {2 + {\pi ^2}}}$$

$$ \Rightarrow 2\alpha  = {\sin ^{ - 1}}\left( {{{2\sqrt 2 \pi } \over {2 + {\pi ^2}}}} \right) = 2{\tan ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right)$$

Now, let, $${\cos ^{ - 1}}\left( {\sqrt {{2 \over {2 + {\pi ^2}}}} } \right) = \beta $$

$$ \Rightarrow \sqrt {{2 \over {2 + {\pi ^2}}}}  = \cos \beta $$

![](https://app-content.cdn.examgoal.net/image/1l7upun1d/a94adc46-a360-4f6a-aa0e-d9c8d79fdf95/bd648020-305f-11ed-be02-29ec3fdd6583/file-1l7upun1e.png)

$$\therefore$$ $$\cot \beta  = {{\sqrt 2 } \over \pi }$$

$$ \Rightarrow \beta  = {\cot ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right)$$

$$\therefore$$ $${\cos ^{ - 1}}\left( {\sqrt {{2 \over {2 + {\pi ^2}}}} } \right) = {\cot ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right)$$

$$\therefore$$ $${3 \over 2}{\cos ^{ - 1}}\left( {\sqrt {{2 \over {2 + {\pi ^2}}}} } \right) + {1 \over 4}{\sin ^{ - 1}}\left( {{{2\sqrt 2 \pi } \over {2 + {\pi ^2}}}} \right) + {\tan ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right)$$

$$ = {3 \over 2}{\cot ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right) + {1 \over 4}\left( {2 + \tan \left( {{{\sqrt 2 } \over \pi }} \right)} \right) + {\tan ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right)$$

$$ = {3 \over 2}{\cot ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right) + {1 \over 2}{\tan ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right) + {\tan ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right)$$

$$ = {3 \over 2}{\cot ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right) + {3 \over 2}{\tan ^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right)$$

$$ = {3 \over 2}\left( {{{\tan }^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right) + {{\cot }^{ - 1}}\left( {{{\sqrt 2 } \over \pi }} \right)} \right)$$

$$ = {3 \over 2} \times {\pi  \over 2}$$

$$ = {{3\pi } \over 4}$$

$$ = 2.36$$

</details>

---

### Q67. (JEE MAIN 2021 · medium)

$${\cos ^{ - 1}}(\cos ( - 5)) + {\sin ^{ - 1}}(\sin (6)) - {\tan ^{ - 1}}(\tan (12))$$ is equal to :

(The inverse trigonometric functions take the principal values)

A. 3$$\pi$$ $$-$$ 11
B. 4$$\pi$$ $$-$$ 9
C. 4$$\pi$$ $$-$$ 11
D. 3$$\pi$$ + 1

**Answer:** C

<details><summary>Solution</summary>

$${\cos ^{ - 1}}(\cos ( - 5)) + {\sin ^{ - 1}}(\sin (6)) - {\tan ^{ - 1}}(\tan (12))$$

$$ = (2\pi  - 5) + (6 - 2\pi ) - (12 - 4\pi )$$

$$ = 4\pi  - 11$$.

</details>

---

### Q68. (JEE MAIN 2021 · medium)

The domain of the function

$$f(x) = {\sin ^{ - 1}}\left( {{{3{x^2} + x - 1} \over {{{(x - 1)}^2}}}} \right) + {\cos ^{ - 1}}\left( {{{x - 1} \over {x + 1}}} \right)$$ is :

A. $$\left[ {0,{1 \over 4}} \right]$$
B. $$[ - 2,0] \cup \left[ {{1 \over 4},{1 \over 2}} \right]$$
C. $$\left[ {{1 \over 4},{1 \over 2}} \right] \cup \{ 0\} $$
D. $$\left[ {0,{1 \over 2}} \right]$$

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = {\sin ^{ - 1}}\left( {{{3{x^2} + x - 1} \over {{{(x - 1)}^2}}}} \right) + {\cos ^{ - 1}}\left( {{{x - 1} \over {x + 1}}} \right)$$

$$ - 1 \le {{x - 1} \over {x + 1}} \le 1 \Rightarrow 0 \le x < \infty $$ .... (1)

$$ - 1 \le {{3{x^2} + x - 1} \over {{{(x - 1)}^2}}} \le 1 \Rightarrow x \in \left[ {{{ - 1} \over 4},{1 \over 2}} \right] \cup \{ 0\} $$ .... (2)

(1) & (2)

$$\Rightarrow$$ Domain = $$\left[ {{1 \over 4},{1 \over 2}} \right] \cup \{ 0\} $$

</details>

---

### Q69. (JEE MAIN 2021 · medium)

Let M and m respectively be the maximum and minimum values of the function 
f(x) = tan^{$$-$$1} (sin x + cos x) in $$\left[ {0,{\pi  \over 2}} \right]$$, then the value of tan(M $$-$$ m) is equal to :

A. $$2 + \sqrt 3 $$
B. $$2 - \sqrt 3 $$
C. $$3 + 2\sqrt 2 $$
D. $$3 - 2\sqrt 2 $$

**Answer:** D

<details><summary>Solution</summary>

Let g(x) = sin x + cos x = $$\sqrt 2 $$ sin$$\left( {x + {\pi  \over 4}} \right)$$

g(x)$$\in$$ $$\left[ {1,\sqrt 2 } \right]$$ for x$$\in$$ [0, $$\pi$$/2]

f(x) = tan^{$$-$$1} (sin x + cos x) $$\in$$ $$\left[ {{\pi  \over 4},{{\tan }^{ - 1}}\sqrt 2 } \right]$$

tan$$({\tan ^{ - 1}}\sqrt 2  - {\pi  \over 4}) = {{\sqrt 2  - 1} \over {1 + \sqrt 2 }} \times {{\sqrt 2  - 1} \over {\sqrt 2  - 1}} = 3 - 2\sqrt 2 $$

</details>

---

### Q70. (JEE MAIN 2021 · medium)

If $${({\sin ^{ - 1}}x)^2} - {({\cos ^{ - 1}}x)^2} = a$$;  0 < x < 1, a $$\ne$$ 0, then the value of 2x^{2} $$-$$ 1 is :

A. $$\cos \left( {{{4a} \over \pi }} \right)$$
B. $$\sin \left( {{{2a} \over \pi }} \right)$$
C. $$\cos \left( {{{2a} \over \pi }} \right)$$
D. $$\sin \left( {{{4a} \over \pi }} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Given $$a = {({\sin ^{ - 1}}x)^2} - {({\cos ^{ - 1}}x)^2}$$

$$ = ({\sin ^{ - 1}}x + {\cos ^{ - 1}}x)({\sin ^{ - 1}}x - {\cos ^{ - 1}}x)$$

$$ = {\pi  \over 2}\left( {{\pi  \over 2} - 2{{\cos }^{ - 1}}x} \right)$$

$$ \Rightarrow 2{\cos ^{ - 1}}x = {\pi  \over 2} - {{2a} \over \pi }$$

$$ \Rightarrow {\cos ^{ - 1}}(2{x^2} - 1) = {\pi  \over 2} - {{2a} \over \pi }$$

$$ \Rightarrow 2{x^2} - 1 = \cos \left( {{\pi  \over 2} - {{2a} \over \pi }} \right)$$

</details>

---

### Q71. (JEE MAIN 2021 · medium)

The domain of the function $${{\mathop{\rm cosec}\nolimits} ^{ - 1}}\left( {{{1 + x} \over x}} \right)$$ is :

A. $$\left( { - 1, - {1 \over 2}} \right] \cup (0,\infty )$$
B. $$\left[ { - {1 \over 2},0} \right) \cup [1,\infty )$$
C. $$\left( { - {1 \over 2},\infty } \right) - \{ 0\} $$
D. $$\left[ { - {1 \over 2},\infty } \right) - \{ 0\} $$

**Answer:** D

<details><summary>Solution</summary>

$${{1 + x} \over x} \in ( - \infty , - 1] \cup [1,\infty )$$

$${1 \over x} \in ( - \infty , - 2] \cup [0,\infty )$$

$$x \in \left[ { - {1 \over 2},0} \right) \cup (0,\infty )$$

$$x \in \left[ { - {1 \over 2},0} \right) \cup \{ 0\} $$

</details>

---

### Q72. (JEE MAIN 2021 · medium)

If $$\sum\limits_{r = 1}^{50} {{{\tan }^{ - 1}}{1 \over {2{r^2}}} = p} $$, then the value of tan p is :

A. $${{101} \over {102}}$$
B. $${{50} \over {51}}$$
C. 100
D. $${{51} \over {50}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\sum\limits_{r = 1}^{50} {{{\tan }^{ - 1}}\left( {{2 \over {4{r^2}}}} \right) = \sum\limits_{r = 1}^{50} {{{\tan }^{ - 1}}\left( {{{(2r + 1) - (2r - 1)} \over {1 + (2r + 1)(2r - 1)}}} \right)} } $$

= $$\sum\limits_{r = 1}^{50} {{{\tan }^{ - 1}}(2r + 1) - {{\tan }^{ - 1}}(2r - 1)} $$

= $${\tan ^{ - 1}}(101) - {\tan ^{ - 1}}1 = {\tan ^{ - 1}}{{50} \over {51}}$$

</details>

---

### Q73. (JEE MAIN 2021 · medium)

If the domain of the function $$f(x) = {{{{\cos }^{ - 1}}\sqrt {{x^2} - x + 1} } \over {\sqrt {{{\sin }^{ - 1}}\left( {{{2x - 1} \over 2}} \right)} }}$$ is the interval ($$\alpha$$, $$\beta$$], then $$\alpha$$ + $$\beta$$ is equal to :

A. $${3 \over 2}$$
B. 2
C. $${1 \over 2}$$
D. 1

**Answer:** A

<details><summary>Solution</summary>

$$O \le {x^2} - x + 1 \le 1$$

$$ \Rightarrow {x^2} - x \le 0$$

$$ \Rightarrow x \in [0,1]$$

Also, $$0 < {\sin ^{ - 1}}\left( {{{2x - 1} \over 2}} \right) \le {\pi  \over 2}$$

$$ \Rightarrow 0 < {{2x - 1} \over 2} \le 1$$

$$ \Rightarrow 0 < 2x - 1 \le 2$$

$$1 < 2x \le 3$$

$${1 \over 2} < x \le {3 \over 2}$$

Taking intersection 

$$x \in \left( {{1 \over 2},1} \right]$$

$$ \Rightarrow \alpha  = {1 \over 2},\beta  = 1$$

$$ \Rightarrow \alpha  + \beta  = {3 \over 2}$$

</details>

---

### Q74. (JEE MAIN 2021 · medium)

The value of $$\tan \left( {2{{\tan }^{ - 1}}\left( {{3 \over 5}} \right) + {{\sin }^{ - 1}}\left( {{5 \over {13}}} \right)} \right)$$ is equal to :

A. $${{ - 181} \over {69}}$$
B. $${{220} \over {21}}$$
C. $${{ - 291} \over {76}}$$
D. $${{151} \over {63}}$$

**Answer:** B

<details><summary>Solution</summary>

$$2{\tan ^{ - 1}}\left( {{3 \over 5}} \right) = {\tan ^{ - 1}}\left( {{{6/5} \over {1 - {9 \over {{2^5}}}}}} \right) = {\tan ^{ - 1}}\left( {{{{6 \over 5}} \over {{{16} \over {25}}}}} \right) = {\tan ^{ - 1}}{{15} \over 8}$$

$$\therefore$$ $$2{\tan ^{ - 1}}\left( {{3 \over 5}} \right) + {\sin ^{ - 1}}\left( {{5 \over {13}}} \right) = {\tan ^{ - 1}}\left( {{{15} \over 8}} \right) + {\tan ^{ - 1}}\left( {{5 \over {12}}} \right)$$

$$ = {\tan ^{ - 1}}\left( {{{{{15} \over 8} + {5 \over {12}}} \over {1 - {{15} \over 8},{5 \over {12}}}}} \right)$$

$$ = {\tan ^{ - 1}}\left( {{{180 + 40} \over {21}}} \right) = {\tan ^{ - 1}}\left( {{{220} \over {21}}} \right)$$

</details>

---

### Q75. (JEE MAIN 2021 · medium)

The number of real roots of the equation $${\tan ^{ - 1}}\sqrt {x(x + 1)}  + {\sin ^{ - 1}}\sqrt {{x^2} + x + 1}  = {\pi  \over 4}$$ is :

A. 1
B. 2
C. 4
D. 0

**Answer:** D

<details><summary>Solution</summary>

$${\tan ^{ - 1}}\sqrt {x(x + 1)}  + {\sin ^{ - 1}}\sqrt {{x^2} + x + 1}  = {\pi  \over 4}$$

For equation to be defined,

x^{2} + x $$\ge$$ 0

$$\Rightarrow$$ x^{2} + x + 1 $$\ge$$ 1

$$\therefore$$ Only possibility that the equation is defined 

x^{2} + x = 0 $$\Rightarrow$$ x = 0; x = $$-$$1

None of these values satisfy

$$\therefore$$ No of roots = 0

</details>

---

### Q76. (JEE MAIN 2021 · medium)

The number of solutions of the equation 

$${\sin ^{ - 1}}\left[ {{x^2} + {1 \over 3}} \right] + {\cos ^{ - 1}}\left[ {{x^2} - {2 \over 3}} \right] = {x^2}$$, for x$$\in$$[$$-$$1, 1], and [x] denotes the greatest integer less than or equal to x, is :

A. 0
B. Infinite
C. 2
D. 4

**Answer:** A

<details><summary>Solution</summary>

There are three cases possible for $$x \in [ - 1,1]$$

Case I : $$x \in \left[ { - 1, - \sqrt {{2 \over 3}} } \right)$$

$$ \therefore $$ $${\sin ^{ - 1}}(1) + {\cos ^{ - 1}}(0) = {x^2}$$

$$ \Rightarrow {x^2} = {\pi  \over 2} + {\pi  \over 2} = \pi $$

$$ \Rightarrow x =  \pm \sqrt \pi  $$ $$ \to $$ (Reject)

Case II : $$x \in \left( { - \sqrt {{2 \over 3}} ,\sqrt {{2 \over 3}} } \right)$$

$$ \therefore $$ $${\sin ^{ - 1}}(0) + {\cos ^{ - 1}}( - 1) = {x^2}$$

$$ \Rightarrow 0 + \pi  = {x^2}$$

$$ \Rightarrow x =  \pm \sqrt x $$ $$ \to $$ (Reject)

Case III : $$x \in \left( {\sqrt {{2 \over 3}} ,1} \right)$$

$$ \therefore $$ $${\sin ^{ - 1}}(0) + {\cos ^{ - 1}}(0) = {x^2}$$

$$ \Rightarrow {x^2} - \pi  \Rightarrow x -  \pm \sqrt x $$ (Reject)

$$ \therefore $$ No solution. There, the correct answer is (1).

</details>

---

### Q77. (JEE MAIN 2021 · medium)

The sum of possible values of x for 

tan^{$$-$$1}(x + 1) + cot^{$$-$$1}$$\left( {{1 \over {x - 1}}} \right)$$ = tan^{$$-$$1}$$\left( {{8 \over {31}}} \right)$$ is :

A. $$-$$$${{{32} \over 4}}$$
B. $$-$$$${{{33} \over 4}}$$
C. $$-$$$${{{31} \over 4}}$$
D. $$-$$$${{{30} \over 4}}$$

**Answer:** A

<details><summary>Solution</summary>

tan^{$$-$$1}(x + 1) + cot^{$$-$$1}$$\left( {{1 \over {x - 1}}} \right)$$ = tan^{$$-$$1}$$\left( {{8 \over {31}}} \right)$$

$$ \Rightarrow $$ tan^{$$-$$1}(x + 1) + tan^{$$-$$1}(x - 1) = tan^{$$-$$1}$$\left( {{8 \over {31}}} \right)$$

$$ \Rightarrow $$ $${\tan ^{ - 1}}\left( {{{\left( {x + 1} \right) + \left( {x - 1} \right)} \over {1 - \left( {x + 1} \right)\left( {x - 1} \right)}}} \right)$$ = tan^{$$-$$1}$$\left( {{8 \over {31}}} \right)$$

$$ \Rightarrow $$ $${{(1 + x) + (x - 1)} \over {1 - (1 + x)(x - 1)}} = {8 \over {31}}$$

$$ \Rightarrow {{2x} \over {2 - {x^2}}} = {8 \over {31}}$$

$$ \Rightarrow 4{x^2} + 31x - 8 = 0$$

$$ \Rightarrow x =  - 8,{1 \over 4}$$

but at $$x = {1 \over 4}$$

$$LHS > {\pi  \over 2}$$ and $$RHS < {\pi  \over 2}$$

So, only solution is x = $$-$$ 8 = $$-$$$${{{32} \over 4}}$$

</details>

---

### Q78. (JEE MAIN 2021 · medium)

If cot^{$$-$$1}($$\alpha$$) = cot^{$$-$$1} 2 + cot^{$$-$$1} 8 + cot^{$$-$$1} 18 + cot^{$$-$$1} 32 + ...... upto 100 terms, then $$\alpha$$ is :

A. 1.02
B. 1.03
C. 1.01
D. 1.00

**Answer:** C

<details><summary>Solution</summary>

$${\cot ^{ - 1}}(\alpha ) = co{t^{ - 1}}2 + {\cot ^{ - 1}}8 + {\cot ^{ - 1}}18 + {\cot ^{ - 1}}32 + ....100$$ terms

$$ = {\tan ^{ - 1}}{1 \over 2} + {\tan ^{ - 1}}{1 \over 8} + {\tan ^{ - 1}}{1 \over {18}} + {\tan ^{ - 1}}{1 \over {32}} + ....100$$ term

$$ = \sum\limits_{k = 1}^{100} {{{\tan }^{ - 1}}{1 \over {2{k^2}}}} $$

$$ = \sum\limits_{k = 1}^{100} {{{\tan }^{ - 1}}{2 \over {4{k^2}}} = \sum\limits_{k = 1}^n {{{\tan }^{ - 1}}{{(2k + 1) - (2k - 1)} \over {1 + (2k - 1)(2k + 1)}}} } $$

$$ = \sum\limits_{k = 1}^{100} {\left( {{{\tan }^{ - 1}}(2k + 1) - {{\tan }^{ - 1}}(2k - 1)} \right)} $$

$$ = {\tan ^{ - 1}}201 - {\tan ^{ - 1}}1$$

$$ = {\tan ^{ - 1}}{{200} \over {202}}$$

$$ = {\cot ^{ - 1}}(1.01)$$

Hence $$\alpha  = 1.01$$

</details>

---

### Q79. (JEE MAIN 2021 · medium)

Given that the inverse trigonometric functions take principal values only. Then, the number of real values of x which satisfy 

$${\sin ^{ - 1}}\left( {{{3x} \over 5}} \right) + {\sin ^{ - 1}}\left( {{{4x} \over 5}} \right) = {\sin ^{ - 1}}x$$ is equal to :

A. 2
B. 0
C. 3
D. 1

**Answer:** C

<details><summary>Solution</summary>

$${\sin ^{ - 1}}{{3x} \over 5} + {\sin ^{ - 1}}{{4x} \over 5} = {\sin ^{ - 1}}x$$

$${\sin ^{ - 1}}\left( {{{3x} \over 5}\sqrt {1 - {{16{x^2}} \over {25}}}  + {{4x} \over 5}\sqrt {1 - {{9{x^2}} \over {25}}} } \right) = {\sin ^{ - 1}}x$$

$${{3x} \over 5}\sqrt {1 - {{16{x^2}} \over {25}}}  + {{4x} \over 5}\sqrt {1 - {{9{x^2}} \over {25}}}  = x$$

$$x = 0 $$ or $$3\sqrt {25 - 16{x^2}}  + 4\sqrt {25 - 9{x^2}}  = 25$$

$$4\sqrt {25 - 9{x^2}}  = 25 - 3\sqrt {25 - 16{x^2}} $$ 

Squaring we get

$$16(25 - 9{x^2}) = 625 - 9(25 - 16{x^2}) - 150\sqrt {25 - 16{x^2}} $$

$$400 = 625 + 225 - 150\sqrt {25 - 16{x^2}} $$

$$\sqrt {25 - 16{x^2}}  = 3 \Rightarrow 25 - 16{x^2} = 9$$

$$ \Rightarrow {x^2} = 1$$

Put x = 0, 1, $$-$$1 in the original equation

We see that all values satisfy the original equation.

Number of solution = 3

</details>

---

### Q80. (JEE MAIN 2021 · medium)

If 0 < a, b < 1, and tan^{$$-$$1}a + tan^{$$-$$1}b = $${\pi  \over 4}$$, then the value of 

$$(a + b) - \left( {{{{a^2} + {b^2}} \over 2}} \right) + \left( {{{{a^3} + {b^3}} \over 3}} \right) - \left( {{{{a^4} + {b^4}} \over 4}} \right) + .....$$ is :

A. $${\log _e}$$2
B. e
C. $${\log _e}\left( {{e \over 2}} \right)$$
D. e^{2} = 1

**Answer:** A

<details><summary>Solution</summary>

tan^{$$-$$1}a + tan^{$$-$$1}b = $${\pi  \over 4}$$ 0 < a, b < 1

$$ \Rightarrow {{a + b} \over {1 - ab}} = 1$$

a + b = 1 $$-$$ ab

(a + 1)(b + 1) = 2

Now $$\left[ {a - {{{a^2}} \over 2} + {{{a^3}} \over 3} + ....} \right] + \left[ {b - {{{b^2}} \over 2} + {{{b^3}} \over 3} + ....} \right]$$

$$ = {\log _e}(1 + a) + {\log _e}(1 + b)$$

($$ \because $$ expansion of log_{e}(1 + x))

$$ = {\log _e}[(1 + a)(1 + b)]$$

$$ = {\log _e}2$$

</details>

---

### Q81. (JEE MAIN 2021 · medium)

If $${{{{\sin }^1}x} \over a} = {{{{\cos }^{ - 1}}x} \over b} = {{{{\tan }^{ - 1}}y} \over c}$$; $$0 < x < 1$$, 
then the value of $$\cos \left( {{{\pi c} \over {a + b}}} \right)$$ is :

A. $${{1 - {y^2}} \over {2y}}$$
B. $${{1 - {y^2}} \over {y\sqrt y }}$$
C. $$1 - {y^2}$$
D. $${{1 - {y^2}} \over {1 + {y^2}}}$$

**Answer:** D

<details><summary>Solution</summary>

$${{{{\sin }^{ - 1}}x} \over a} = {{{{\cos }^{ - 1}}x} \over b} = {{{{\tan }^{ - 1}}y} \over c}$$

$${{{{\sin }^{ - 1}}x} \over a} = {{{{\cos }^{ - 1}}x} \over b} = {{{{\sin }^{ - 1}}x + {{\cos }^{ - 1}}x} \over {a + b}} = {\pi  \over {2(a + b)}}$$

Now, $${{{{\tan }^{ - 1}}y} \over c} = {\pi  \over {2(a + b)}}$$

$$2{\tan ^{ - 1}}y = {{\pi c} \over {a + b}}$$

$$ \Rightarrow \cos \left( {{{\pi c} \over {a + b}}} \right) = \cos (2{\tan ^{ - 1}}y) = {{1 - {y^2}} \over {1 + {y^2}}}$$

</details>

---

### Q82. (JEE MAIN 2021 · medium)

cosec$$\left[ {2{{\cot }^{ - 1}}(5) + {{\cos }^{ - 1}}\left( {{4 \over 5}} \right)} \right]$$ is equal to :

A. $${{75} \over {56}}$$
B. $${{65} \over {56}}$$
C. $${{56} \over {33}}$$
D. $${{65} \over {33}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\cos ec\left( {2{{\cot }^{ - 1}}(5) + {{\cos }^{ - 1}}\left( {{4 \over 5}} \right)} \right)$$

$$\cos ec\left( {2{{\tan }^{ - 1}}\left( {{1 \over 5}} \right) + {{\cos }^{ - 1}}\left( {{4 \over 5}} \right)} \right)$$

$$ = \cos ec\left( {{{\tan }^{ - 1}}\left( {{{2\left( {{1 \over 5}} \right)} \over {1 - {{\left( {{1 \over 5}} \right)}^2}}}} \right) + {{\cos }^{ - 1}}\left( {{4 \over 5}} \right)} \right)$$

$$ = \cos ec\left( {{{\tan }^{ - 1}}\left( {{5 \over {12}}} \right) + {{\cos }^{ - 1}}\left( {{4 \over 5}} \right)} \right)$$

Let $${\tan ^{ - 1}}(5/12) = \theta  \Rightarrow \sin \theta  = {5 \over {13}},\cos \theta  = {{12} \over {13}}$$

and $${\cos ^{ - 1}}\left( {{4 \over 5}} \right) = \phi  \Rightarrow \cos \phi  = {4 \over 5}$$ and $$\sin \phi  = {3 \over 5}$$

$$ = \cos ec(\theta  + \phi )$$

$$ = {1 \over {\sin \theta \cos \phi  + \cos \theta \sin \phi }}$$

$$ = {1 \over {{5 \over {13}}.{4 \over 5} + {{12} \over {13}}.{3 \over 5}}} = {{65} \over {56}}$$

</details>

---

### Q83. (JEE MAIN 2021 · medium)

A possible value of $$\tan \left( {{1 \over 4}{{\sin }^{ - 1}}{{\sqrt {63} } \over 8}} \right)$$ is :

A. $$\sqrt 7  - 1$$
B. $${1 \over {\sqrt 7 }}$$
C. $$2\sqrt 2  - 1$$
D. $${1 \over {2\sqrt 2 }}$$

**Answer:** B

<details><summary>Solution</summary>

$$\tan \left( {{1 \over 4}{{\sin }^{ - 1}}{{\sqrt {63} } \over 8}} \right)$$

$${\sin ^{ - 1}}\left( {{{\sqrt {63} } \over 8}} \right) = \theta $$ $$\sin \theta  = {{\sqrt {63} } \over 8}$$

![](https://imagex.cdn.examgoal.net/1km0firy5/888cd1da-8d40-4761-bad3-64d74bbfdfbe/49be9ad0-7ff7-11eb-adeb-e52fb42eec70/file-1km0firy6-300w.png)

$$\cos \theta  = {1 \over 8}$$

$$2{\cos ^2}{\theta  \over 2} - 1 = {1 \over 8}$$

$${\cos ^2}{\theta  \over 2} = {9 \over {16}}$$

$$\cos {\theta  \over 2} = {3 \over 4}$$

$${{1 - {{\tan }^2}{\theta  \over 4}} \over {1 + {{\tan }^2}{\theta  \over 4}}} = {3 \over 4}$$

$$\tan {\theta  \over 4} = {1 \over {\sqrt 7 }}$$

</details>

---

### Q84. (JEE MAIN 2020 · medium)

If S is the sum of the first 10 terms of the series 

$${\tan ^{ - 1}}\left( {{1 \over 3}} \right) + {\tan ^{ - 1}}\left( {{1 \over 7}} \right) + {\tan ^{ - 1}}\left( {{1 \over {13}}} \right) + {\tan ^{ - 1}}\left( {{1 \over {21}}} \right) + ....$$

then tan(S) is equal to :

A. $${10 \over {11}}$$
B. $${5 \over {11}}$$
C. -$${6 \over {5}}$$
D. $${5 \over {6}}$$

**Answer:** D

<details><summary>Solution</summary>

S = $${\tan ^{ - 1}}\left( {{1 \over 3}} \right) + {\tan ^{ - 1}}\left( {{1 \over 7}} \right) + {\tan ^{ - 1}}\left( {{1 \over {13}}} \right) + {\tan ^{ - 1}}\left( {{1 \over {21}}} \right) + ....$$

= $${\tan ^{ - 1}}\left( {{1 \over {1 + 1 \times 2}}} \right) + {\tan ^{ - 1}}\left( {{1 \over {1 + 2 \times 3}}} \right) + ...$$

$$ \therefore $$ T_{r} = $${\tan ^{ - 1}}\left( {{1 \over {1 + r \times \left( {r + 1} \right)}}} \right)$$

= tan^{–1}(r + 1) – tan^{–1}r

$$ \therefore $$ T_{1}
 = tan^{–1}2 – tan^{–1}1

T_{2}
 = tan^{–1}3 – tan^{–1}2

T_{3}
 = tan^{–1}4 – tan^{–1}3

.

.

.

T_{10} = tan^{-1}11 – tan^{–1}10

$$ \therefore $$ S = tan^{–1}11 – tan^{–1}1 = $${\tan ^{ - 1}}\left( {{{11 - 1} \over {1 + 11}}} \right)$$

$$ \therefore $$ tan(S) = $$\tan \left( {{{\tan }^{ - 1}}\left( {{{11 - 1} \over {1 + 11}}} \right)} \right)$$ 

= $${{{11 - 1} \over {1 + 11}}}$$ = $${{10} \over {12}} = {5 \over 6}$$

</details>

---

### Q85. (JEE MAIN 2020 · medium)

2$$\pi $$ - $$\left( {{{\sin }^{ - 1}}{4 \over 5} + {{\sin }^{ - 1}}{5 \over {13}} + {{\sin }^{ - 1}}{{16} \over {65}}} \right)$$ is equal to :

A. $${{7\pi } \over 4}$$
B. $${{5\pi } \over 4}$$
C. $${{3\pi } \over 2}$$
D. $${\pi  \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

$$2\pi  - \left( {{{\sin }^{ - 1}}{4 \over 5} + {{\sin }^{ - 1}}{5 \over {13}} + {{\sin }^{ - 1}}{{16} \over {65}}} \right)$$

$$ = 2\pi  - \left( {{{\tan }^{ - 1}}{4 \over 3} + {{\tan }^{ - 1}}{5 \over {12}} + {{\tan }^{ - 1}}{{16} \over {63}}} \right)$$

$$ = 2\pi  - \left\{ {{{\tan }^{ - 1}}\left( {{{{4 \over 3} + {5 \over {12}}} \over {1 - {4 \over 3}.{5 \over {12}}}}} \right) + {{\tan }^{ - 1}}{{16} \over {63}}} \right\}$$

$$ = 2\pi  - \left( {{{\tan }^{ - 1}}{{63} \over {16}} + {{\tan }^{ - 1}}{{16} \over {63}}} \right)$$

= $$2\pi  - \left( {{{\tan }^{ - 1}}{{63} \over {16}} + {{\cot }^{ - 1}}{{63} \over {16}}} \right)$$

$$ = 2\pi  - {\pi  \over 2}$$

$$ = {{3\pi } \over 2}$$

</details>

---

### Q86. (JEE MAIN 2020 · medium)

The domain of the function

f(x) = $${\sin ^{ - 1}}\left( {{{\left| x \right| + 5} \over {{x^2} + 1}}} \right)$$ is (–
$$\infty $$, -a]$$ \cup $$[a, $$\infty $$). Then a is equal to :

A. $${{\sqrt {17}  - 1} \over 2}$$
B. $${{1 + \sqrt {17} } \over 2}$$
C. $${{\sqrt {17} } \over 2} + 1$$
D. $${{\sqrt {17} } \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

f(x) = $${\sin ^{ - 1}}\left( {{{\left| x \right| + 5} \over {{x^2} + 1}}} \right)$$

$$ \therefore $$ $$ - 1 \le {{\left| x \right| + 5} \over {{x^2} + 1}} \le 1$$

Since |x| + 5 & x^{2}
 + 1 is always positive

So $${{\left| x \right| + 5} \over {{x^2} + 1}} \ge 0$$

That means this inequality $$ - 1 \le {{\left| x \right| + 5} \over {{x^2} + 1}}$$ always right. So we can ignore it.

So for domain : 

$${{\left| x \right| + 5} \over {{x^2} + 1}} \le 1$$

$$ \Rightarrow $$ $${{x^2} - \left| x \right| - 4 \ge 0}$$

$$ \Rightarrow $$ $$\left( {\left| x \right| - {{1 - \sqrt {17} } \over 2}} \right)\left( {\left| x \right| - {{1 + \sqrt {17} } \over 2}} \right) \ge 0$$

$$ \Rightarrow $$ |x| $$ \ge $$ $${{{1 + \sqrt {17} } \over 2}}$$ or |x| $$ \le $$ $${{{1 - \sqrt {17} } \over 2}}$$

As $${{{1 - \sqrt {17} } \over 2}}$$ is < 0 and |x| always $$ \ge $$ 0. So 
|x| $$ \le $$ $${{{1 - \sqrt {17} } \over 2}}$$ not possible.

$$ \therefore $$ |x| $$ \ge $$ $${{{1 + \sqrt {17} } \over 2}}$$
![](https://imagex.cdn.examgoal.net/1khyie5en/1f29ece0-afa4-49bd-a084-ac3d60fd04f3/15ab06f0-2fb8-11eb-9aa8-4fd99b236cbd/file-1khyie5eo-500w.jpg)

x $$ \in $$ $$\left( { - \infty , - {{1 + \sqrt {17} } \over 2}} \right) \cup \left( {{{1 + \sqrt {17} } \over 2},\infty } \right)$$

So, a = $${{{1 + \sqrt {17} } \over 2}}$$

</details>

---

### Q87. (JEE MAIN 2019 · medium)

The value of $${\sin ^{ - 1}}\left( {{{12} \over {13}}} \right) - {\sin ^{ - 1}}\left( {{3 \over 5}} \right)$$ is equal to :

A. $$\pi  - {\sin ^{ - 1}}\left( {{{63} \over {65}}} \right)$$
B. $${\pi  \over 2} - {\sin ^{ - 1}}\left( {{{56} \over {65}}} \right)$$
C. $${\pi  \over 2} - {\cos ^{ - 1}}\left( {{9 \over {65}}} \right)$$
D. $$\pi  - {\cos ^{ - 1}}\left( {{{33} \over {65}}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

$${\sin ^{ - 1}}{{12} \over {13}} - {\sin ^{ - 1}}{3 \over 5} = {\sin ^{ - 1}}\left( {{{12} \over {13}}.{4 \over 5}.{3 \over 5}.{5 \over {13}}} \right)$$

$$ \Rightarrow {\sin ^{ - 1}}{{33} \over {65}} = {\pi  \over 2} - {\cos ^{ - 1}}{{33} \over {65}}$$

$$ \Rightarrow {\pi  \over 2} - {\sin ^{ - 1}}{{56} \over {65}}$$

</details>

---

### Q88. (JEE MAIN 2019 · medium)

If $${\cos ^{ - 1}}x - {\cos ^{ - 1}}{y \over 2} = \alpha $$,where –1 $$ \le $$ x $$ \le $$ 1, – 2 $$ \le $$ y $$ \le $$ 2, x $$ \le $$ $${y \over 2}$$
, then for all x, y, 4x^{2}
– 4xy cos $$\alpha $$ + y^{2}
 is equal
to :

A. 4 sin^{2} $$\alpha $$
B. 2 sin^{2} $$\alpha $$
C. 4 sin^{2} $$\alpha $$ - 2x^{2}y^{2}
D. 4 cos^{2} $$\alpha $$ + 2x^{2}y^{2}

**Answer:** A

<details><summary>Solution</summary>

$${\cos ^{ - 1}}x - {\cos ^{ - 1}}{y \over 2} = \alpha $$

$$ \Rightarrow \cos \left( {{{\cos }^{ - 1}}x - {{\cos }^{ - 1}}\left( {{y \over 2}} \right)} \right) = \cos \alpha $$

$$ \Rightarrow x{y \over 2} + \sqrt {1 - {x^2}} \sqrt {1 - {{{y^2}} \over 4}}  = \cos \alpha $$

$$\left( {\cos \alpha  - {{xy} \over 2}} \right) = \sqrt {1 - {x^2}} \sqrt {1 - {{{y^2}} \over 4}} $$

squaring both sides

$${x^2} + {{{y^2}} \over 4} - xy\cos \alpha  = 1 - {\cos ^2}\alpha  = {\sin ^2}\alpha $$

$$ \therefore $$ 4x^{2}
– 4xy cos $$\alpha $$ + y^{2} = 4 $${\sin ^2}\alpha $$

</details>

---

### Q89. (JEE MAIN 2019 · easy)

If $$\alpha  = {\cos ^{ - 1}}\left( {{3 \over 5}} \right)$$, $$\beta  = {\tan ^{ - 1}}\left( {{1 \over 3}} \right)$$ where $$0 < \alpha ,\beta  < {\pi  \over 2}$$ , then $$\alpha $$ - $$\beta $$ is equal to :

A. $${\tan ^{ - 1}}\left( {{9 \over {14 }}} \right)$$
B. $${\sin ^{ - 1}}\left( {{9 \over {5\sqrt {10} }}} \right)$$
C. $${\cos ^{ - 1}}\left( {{9 \over {5\sqrt {10} }}} \right)$$
D. $${\tan ^{ - 1}}\left( {{9 \over {5\sqrt {10} }}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Here $$\cos \alpha  = {3 \over 5}$$

$$ \therefore $$ $$\tan \alpha  = {4 \over 3}$$

and $$\tan \beta  = {1 \over 3}$$

We know,

$$\tan \left( {\alpha  - \beta } \right) = {{\tan \alpha  - \tan \beta } \over {1 + \tan \alpha .\tan \beta }}$$

= $${{{4 \over 3} - {1 \over 3}} \over {1 + {4 \over 3}.{1 \over 3}}}$$ = $${9 \over {13}}$$

$$ \therefore $$ $$\left( {\alpha  - \beta } \right)$$ = $${\tan ^{ - 1}}\left( {{9 \over {13}}} \right)$$ = $${\sin ^{ - 1}}\left( {{9 \over {5\sqrt {10} }}} \right)$$

</details>

---

### Q90. (JEE MAIN 2019 · medium)

Considering only the principal values of inverse functions, the set

A = { x $$ \ge $$ 0: tan^{$$-$$1}(2x) + tan^{$$-$$1}(3x) = $${\pi  \over 4}$$}

A. contains two elements
B. contains more than two elements
C. is an empty set
D. is a singleton

**Answer:** D

<details><summary>Solution</summary>

tan^{$$-$$1}(2x) + tan^{$$-$$1}(3x) = $$\pi $$/4

$$ \Rightarrow \,\,{{5x} \over {1 - 6{x^2}}}$$ = 1

$$ \Rightarrow $$  6x^{2} + 5x $$-$$ 1 = 0

x = $$-$$1  or  x = $${1 \over 6}$$

x = $${1 \over 6}$$

$$ \because $$  x  >  0

</details>

---

### Q91. (JEE MAIN 2019 · medium)

All x satisfying the inequality (cot^{–1}
x)^{2}– 7(cot^{–1} x) + 10 > 0, lie in the interval :

A. (cot 2, $$\infty $$)
B. (–$$\infty $$, cot 5) $$ \cup $$ (cot 2, $$\infty $$)
C. (cot 5, cot 4)
D. (– $$\infty $$, cot 5) $$ \cup $$ (cot 4, cot 2)

**Answer:** A

<details><summary>Solution</summary>

cot^{$$-$$1} x > 5,    cot^{$$-$$1} x < 2

$$ \Rightarrow $$  x < cot5,   x > cot2

</details>

---

### Q92. (JEE MAIN 2019 · medium)

The value of $$\cot \left( {\sum\limits_{n = 1}^{19} {{{\cot }^{ - 1}}} \left( {1 + \sum\limits_{p = 1}^n {2p} } \right)} \right)$$ is :

A. $${{22} \over {23}}$$
B. $${{23} \over {22}}$$
C. $${{21} \over {19}}$$
D. $${{19} \over {21}}$$

**Answer:** C

<details><summary>Solution</summary>

$$\cot \left( {\sum\limits_{n = 1}^{19} {{{\cot }^{ - 1}}\left( {1 + n\left( {n + 1} \right)} \right.} } \right)$$

$$\cot \left( {\sum\limits_{n = 1}^{19} {{{\cot }^{ - 1}}\left( {{n^2} + n + 1} \right)} } \right) = \cot \left( {\sum\limits_{n = 1}^{19} {{{\tan }^{ - 1}}{1 \over {1 + n\left( {n + 1} \right)}}} } \right)$$

$$\sum\limits_{n = 1}^{19} {\left( {{{\tan }^{ - 1}}\left( {n + 1} \right) - {{\tan }^{ - 1}}n} \right)} $$

$$\cot \left( {{{\tan }^{ - 1}}20 - {{\tan }^{ - 1}}1} \right) = {{\cot A\cot \beta  + 1} \over {\cot \beta  - \cot A}}$$

(Where tanA $$=$$ 20, tanB $$=$$ 1)   $${{1\left( {{1 \over {20}}} \right) + 1} \over {1 - {1 \over {20}}}} = {{21} \over {19}}$$

</details>

---

### Q93. (JEE MAIN 2019 · medium)

If  x = sin^{$$-$$1}(sin10) and y = cos^{$$-$$1}(cos10),  then y $$-$$ x is equal to :

A. 0
B. 10
C. 7$$\pi $$
D. $$\pi $$

**Answer:** D

<details><summary>Solution</summary>

x = sin^{$$-$$1} sin 10 = 3$$\pi $$ $$-$$ 10

y = cos^{$$-$$1}cos 10 = 4$$\pi $$ $$-$$ 10

y $$-$$ x = (4$$\pi $$ $$-$$ 10) $$-$$ (3$$\pi $$ $$-$$ 10) = $$\pi $$

</details>

---

### Q94. (JEE MAIN 2019 · medium)

If $${\cos ^{ - 1}}\left( {{2 \over {3x}}} \right) + {\cos ^{ - 1}}\left( {{3 \over {4x}}} \right) = {\pi  \over 2}$$ (x > $$3 \over 4$$), then x is equal to :

A. $${{\sqrt {145} } \over {10}}$$
B. $${{\sqrt {145} } \over {11}}$$
C. $${{\sqrt {145} } \over {12}}$$
D. $${{\sqrt {146} } \over {12}}$$

**Answer:** C

<details><summary>Solution</summary>

Given, 

$${\cos ^{ - 1}}\left( {{2 \over {3x}}} \right) + {\cos ^{ - 1}}\left( {{3 \over {4x}}} \right) = {\pi  \over 2}$$

$$ \Rightarrow {\cos ^{ - 1}}\left( {{2 \over {3x}}} \right) = {\pi  \over 2} - {\cos ^{ - 1}}\left( {{3 \over {4x}}} \right)$$

$$ \Rightarrow \cos \left( {{{\cos }^{ - 1}}\left( {{2 \over {3x}}} \right)} \right) = \cos \left[ {{\pi  \over 2} - {{\cos }^{ - 1}}\left( {{3 \over {4x}}} \right)} \right]$$

$$ \Rightarrow {2 \over {3x}} = \sin \left\{ {{{\cos }^{ - 1}}\left( {{3 \over {4x}}} \right)} \right\}$$

$$ \Rightarrow {2 \over {3x}} = \sin \left\{ {{{\sin }^{ - 1}}{{\sqrt {16{x^2} - 9} } \over {4x}}} \right\}$$

$$ \Rightarrow {2 \over {3x}} = {{16{x^2} - 9} \over {4x}}$$

$$ \Rightarrow 64 = 9\left( {16{x^2} - 9} \right)$$

$$ \Rightarrow 16{x^2} - 9 = {{64} \over 9}$$

$$ \Rightarrow 16{x^2} = {{64} \over 9} + 9$$

$$ \Rightarrow 16{x^2} =  - {{145} \over 9}$$

$$ \Rightarrow x =  \pm {{\sqrt {145} } \over {4 \times 3}}$$

$$ \Rightarrow x =  \pm {{\sqrt {145} } \over {12}}$$

as given that $$x > {3 \over 4}$$

$$ \therefore $$  x $$ \ne $$ $$ - {{\sqrt {145} } \over {12}}$$

$$ \therefore $$  x $$ = {{\sqrt {145} } \over {12}}$$

</details>

---

### Q95. (JEE ADVANCED 2019 · medium)

The value of 

$${\sec ^{ - 1}}\left( \matrix{
  {1 \over 4}\sum\limits_{k = 0}^{10} {\sec \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right)} 
  \sec \left( {{{7\pi } \over {12}} + {{(k + 1)\pi } \over 2}} \right) \hfill \cr}  \right)$$

in the interval $$\left[ { - {\pi  \over 4},\,{{3\pi } \over 4}} \right]$$ equals ..........


**Answer:** 0

<details><summary>Solution</summary>

$$\sum\limits_{k = 0}^{10} {\sec \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right)} \sec \left( {{{7\pi } \over {12}} + {{(k + 1)\pi } \over 2}} \right)$$

= $$\sum\limits_{k = 0}^{10} {{1 \over {\cos \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right)\cos \left( {{{7\pi } \over {12}} + {{(k + 1)\pi } \over 2}} \right)}}} $$

= $$\sum\limits_{k = 0}^{10} {{{\sin \left[ {\left( {{{7\pi } \over {12}} + {{(k + 1)\pi } \over 2}} \right) - \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right)} \right]} \over {\cos \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right)\cos \left( {{{7\pi } \over {12}} + {{(k + 1)\pi } \over 2}} \right)}}} $$

$$ \because $$ $$\left[ {{{7\pi } \over {12}} + {{(k + 1)\pi } \over 2} - \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right) = {\pi  \over 2}\,and\,sin{\pi  \over 2} = 1} \right]$$

$$\sum\limits_{k = 0}^{10} {{\matrix{
  \sin \left( {{{7\pi } \over {12}} + {{\left( {k + 1} \right)\pi } \over 2}} \right)\cos \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right) \hfill \cr 
   - \sin \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right)\cos \left( {{{7\pi } \over {12}} + {{\left( {k + 1} \right)\pi } \over 2}} \right) \hfill \cr}  \over {\cos \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right)\cos \left( {{{7\pi } \over {12}} + {{\left( {k + 1} \right)\pi } \over 2}} \right)}}} $$

= $$\sum\limits_{k = 0}^{10} {\left[ {\tan \left( {{{7\pi } \over {12}} + {{(k + 1)\pi } \over 2}} \right) - \tan \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right)} \right]} $$

= $$\tan \left( {{{7\pi } \over {12}} + {\pi  \over 2}} \right) - \tan \left( {{{7\pi } \over {12}}} \right) + \tan \left( {{{7\pi } \over {12}} + {{2\pi } \over 2}} \right) - \tan \left( {{{7\pi } \over {12}} + {\pi  \over 2}} \right)$$ ....$$ + \tan \left( {{{7\pi } \over {12}} + {{11\pi } \over 2}} \right) - \tan \left( {{{7\pi } \over {12}} + {{10\pi } \over 2}} \right)$$

= $$\tan \left( {{{7\pi } \over {12}} + {{11\pi } \over 2}} \right) - \tan {{7\pi } \over {12}} = \tan {{7\pi } \over {12}} + \cot {\pi  \over {12}}$$

= $${1 \over {\sin {\pi  \over {12}}\cos {\pi  \over {12}}}} = {2 \over {\sin {\pi  \over 6}}} = 4$$

So, $${\sec ^{ - 1}}\left( {{1 \over 4}\sum\limits_{k = 0}^{10} {\sec \left( {{{7\pi } \over {12}} + {{k\pi } \over 2}} \right)\sec \left( {{{7\pi } \over {12}} + {{(k + 1)\pi } \over 2}} \right)} } \right)$$

= $${\sec ^{ - 1}}$$ (1) = 0

</details>

---

### Q96. (JEE ADVANCED 2018 · hard)

The number of real solutions of the equation $$\eqalign{
  & {\sin ^{ - 1}}\left( {\sum\limits_{i = 1}^\infty  {} {x^{i + 1}} - x\sum\limits_{i = 1}^\infty  {} {{\left( {{x \over 2}} \right)}^i}} \right)  \cr 
  &  = {\pi  \over 2} - {\cos ^1}\left( {\sum\limits_{i = 1}^\infty  {} {{\left( {{{ - x} \over 2}} \right)}^i} - \sum\limits_{i = 1}^\infty  {} {{\left( { - x} \right)}^i}} \right) \cr} $$ lying in the interval $$\left( { - {1 \over 2},{1 \over 2}} \right)$$ is ........... .

(Here, the inverse trigonometric functions sin^{$$-$$1} x and cos^{$$-$$1} x assume values in $${\left[ { - {\pi  \over 2},{\pi  \over 2}} \right]}$$ and $${\left[ {0,\pi } \right]}$$, respectively.)


**Answer:** 2

<details><summary>Solution</summary>

We have,

$${\sin ^{ - 1}}\left( {\sum\limits_{i = 1}^\infty  {} {x^{i + 1}} - x\sum\limits_{i = 1}^\infty  {} {{\left( {{x \over 2}} \right)}^i}} \right)$$

$$ = {\pi  \over 2} - {\cos ^1}\left( {\sum\limits_{i = 1}^\infty  {} {{\left( {{{ - x} \over 2}} \right)}^i} - \sum\limits_{i = 1}^\infty  {} {{\left( { - x} \right)}^i}} \right)$$

$$ \Rightarrow {\sin ^{ - 1}}\left[ {{{{x^2}} \over {1 - x}} - {{x.{x \over 2}} \over {1 - {x \over 2}}}} \right]$$

$$ = {\pi  \over 2} - {\cos ^{ - 1}}\left[ {{{{{ - x} \over 2}} \over {1 + {x \over 2}}} - {{( - x)} \over {1 + x}}} \right]$$

$$ \because $$ $$\left[ {\sum\limits_{i = 1}^\infty  {} {x^{i + 1}} = {x^2} + {x^3} + {x^4} + .... = {{{x^2}} \over {1 - x}}} \right]$$ using sum of infinite terms of GP

$$ \Rightarrow {\sin ^{ - 1}}\left[ {{{{x^2}} \over {1 - x}} - {{{x^2}} \over {2 - x}}} \right] = {\pi  \over 2} - {\cos ^{ - 1}}\left[ {{x \over {1 + x}} - {x \over {2 + x}}} \right]$$

$$ \Rightarrow {\sin ^{ - 1}}\left[ {{{{x^2}} \over {1 - x}} - {{{x^2}} \over {2 - x}}} \right] = {\sin ^{ - 1}}\left[ {{x \over {1 + x}} - {x \over {2 + x}}} \right]$$

$$ \because $$ $$\left[ {{{\sin }^{ - 1}}x = {\pi  \over 2} - {{\cos }^{ - 1}}x} \right]$$

$$ \Rightarrow {{{x^2}} \over {1 - x}} - {{{x^2}} \over {2 - x}} = {x \over {1 + x}} - {x \over {2 + x}}$$

$$ \Rightarrow {x^2}\left( {{{2 - x - 1 + x} \over {(1 - x)(2 - x)}}} \right) = x{{(2 + x - 1 - x)} \over {(1 + x)(2 + x)}}$$

$$ \Rightarrow {x \over {2 - 3x + {x^2}}} = {1 \over {2 + 3x + {x^2}}}$$ or x = 0

$$ \Rightarrow {x^3} + 3{x^2} + 2x = {x^2} - 3x + 2$$

$$ \Rightarrow {x^3} + 2{x^2} + 5x - 2 = 0$$ or x = 0

Let $$f(x) = {x^3} + 2{x^2} + 5x - 2$$

$$f'(x) = 3{x^2} + 4x + 5$$

$$f'(x) > 0,\,\forall x \in R$$

$$ \therefore $$ $${x^3} + 2{x^2} + 5x - 2$$ has only one real roots

Therefore, total number of real solution is 2.

</details>

---

### Q97. (JEE ADVANCED 2018 · hard)

For any positive integer n, define 

$${f_n}:(0,\infty ) \to R$$ as

$${f_n} = \sum\limits_{j = 1}^n {{{\tan }^{ - 1}}} \left( {{1 \over {1 + (x + j)(x + j - 1)}}} \right)$$

for all x$$ \in $$(0, $$\infty $$). (Here, the inverse trigonometric function tan^{$$-$$1} x assumes values in $$\left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$). Then, which of the following statement(s) is (are) TRUE?

A. $$\sum\limits_{j = 1}^5 {{{\tan }^2}({f_j}(0)) = 55} $$
B. $$\sum\limits_{j = 1}^{10} {(1 + f{'_j}(0)){{\sec }^2}({f_j}(0)) = 10} $$
C. For any fixed positive integer n, $$\mathop {\lim }\limits_{x \to \infty } \tan ({f_n}(x)) = {1 \over n}$$
D. For any fixed positive integer n, $$\mathop {\lim }\limits_{x \to \infty } {\sec ^2}({f_n}(x)) = 1$$

**Answer:** D

<details><summary>Solution</summary>

We have,

$${f_n}(x) = \sum\limits_{j = 1}^n {{{\tan }^{ - 1}}} \left( {{1 \over {1 + (x + j)(x + j - 1)}}} \right)$$

$$ \Rightarrow {f_n}(x) = \sum\limits_{j = 1}^n {{{\tan }^{ - 1}}} \left( {{{(x + j) - (x + j - 1)} \over {1 + (x + j)(x + j - 1)}}} \right)$$

$$ \Rightarrow {f_n}(x) = \sum\limits_{j = 1}^n {[{{\tan }^{ - 1}}} (x + j) - {\tan ^{ - 1}}(x + j - 1)]$$

for all $$x \in (0,\infty )$$

$$ \Rightarrow {f_n}(x) = ({\tan ^{ - 1}}(x + 1) - {\tan ^{ - 1}}x) + (ta{n^{ - 1}}(x + 2) - {\tan ^{ - 1}}(x + 1)) + ({\tan ^{ - 1}}(x + 3) - {\tan ^{ - 1}}(x + 2)) + ... + ({\tan ^{ - 1}}(x + n) - {\tan ^{ - 1}}(x + n - 1))$$

$$ \Rightarrow {f_n}(x) = {\tan ^{ - 1}}(x + n) - {\tan ^{ - 1}}x$$

This statement is false as $$x \ne 0$$. i.e., $$x \in (0,\infty )$$

(b) This statement is also false as 0$$ \notin $$(0, $$\infty $$)

(c) $${f_n}(x) = {\tan ^{ - 1}}(x + n) - {\tan ^{ - 1}}x$$

$$\mathop {\lim }\limits_{x \to \infty } \tan ({f_n}(x)) = \mathop {\lim }\limits_{x \to \infty } \tan ({\tan ^{ - 1}}(x + n) - {\tan ^{ - 1}}x)$$

$$ \Rightarrow \mathop {\lim }\limits_{x \to \infty } \tan ({f_n}(x)) = \mathop {\lim }\limits_{x \to \infty } \tan \left( {{{\tan }^{ - 1}}{n \over {1 + nx + {x^2}}}} \right) = \mathop {\lim }\limits_{x \to \infty } {n \over {1 + nx + {x^2}}} = 0$$

$$ \therefore $$ (c) statement is false.

(d) $$\mathop {\lim }\limits_{x \to \infty } {\sec ^2}({f_n}(x)) = \mathop {\lim }\limits_{x \to \infty } (1 + {\tan ^2}{f_n}(x)) = 1 + \mathop {\lim }\limits_{x \to \infty } {\tan ^2}({f_n}(x)) = 1 + 0 = 1$$

$$ \therefore $$ (d) statement is true.

</details>

---

### Q98. (JEE MAIN 2017 · medium)

A value of x satisfying the equation sin[cot^{−1} (1+ x)] = cos [tan^{−1 }x], is :

A. $$ - {1 \over 2}$$
B. $$-$$ 1
C. 0
D. $$  {1 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

Let, $${\cot ^{ - 1}}(1 + x) = \alpha $$

$$ \Rightarrow 1 + x = \cot \alpha $$

![](https://app-content.cdn.examgoal.net/image/1l3b0v2ql/1fa8d111-320f-4de3-8dab-6d23cbe7b0e2/436fe4d0-d65a-11ec-9a06-bd4ec5b93eb4/file-1l3b0v2qm.png)

Now, let $${\tan ^{ - 1}}(x) = \beta $$

$$ \Rightarrow x = \tan \beta $$

![](https://app-content.cdn.examgoal.net/image/1l3b0vpg8/606245c5-bf1b-4633-a0a9-2c4dec6f8121/54fb5180-d65a-11ec-9a06-bd4ec5b93eb4/file-1l3b0vpg9.png)

Given, $$\sin ({\cot ^{ - 1}}(x)) = \cos ({\tan ^{ - 1}}(x))$$

$$ \Rightarrow \sin \alpha  = \cos \beta $$

From $$\Delta$$ABC, $$\sin \alpha  = {1 \over {\sqrt {1 + {x^2} + 2x + 1} }}$$

$$ = {1 \over {\sqrt {{x^2} + 2x + 2} }}$$

From $$\Delta$$MNO, $$\cos \beta  = {1 \over {\sqrt {{x^2} + 1} }}$$

$$\therefore$$ $${1 \over {\sqrt {{x^2} + 2x + 2} }} = {1 \over {\sqrt {{x^2} + 1} }}$$

$$ \Rightarrow {x^2} + 2x + 2 = {x^2} + 1$$

$$ \Rightarrow 2x + 2 = 1$$

$$ \Rightarrow 2x =  - 1$$

$$ \Rightarrow x = -{1 \over 2}$$

</details>

---

### Q99. (JEE MAIN 2017 · medium)

The value of tan^{-1}  $$\left[ {{{\sqrt {1 + {x^2}}  + \sqrt {1 - {x^2}} } \over {\sqrt {1 + {x^2}}  - \sqrt {1 - {x^2}} }}} \right],$$ $$\left| x \right| < {1 \over 2},x \ne 0,$$ is equal to :

A. $${\pi  \over 4} + {1 \over 2}{\cos ^{ - 1}}\,{x^2}$$
B. $${\pi  \over 4} + {\cos ^{ - 1}}\,{x^2}$$
C. $${\pi  \over 4} - {1 \over 2}{\cos ^{ - 1}}\,{x^2}$$
D. $${\pi  \over 4} - {\cos ^{ - 1}}\,{x^2}$$

**Answer:** A

<details><summary>Solution</summary>

Given,

tan^{-1} $$\left[ {{{\sqrt {1 + {x^2}}  + \sqrt {1 - {x^2}} } \over {\sqrt {1 + {x^2}}  - \sqrt {1 - {x^2}} }}} \right]$$

Let    x^{2} = cos $$\theta $$

= tan^{-1} $$\left[ {{{\sqrt {1 + \cos \theta }  + \sqrt {1 - \cos \theta } } \over {\sqrt {1 + \cos \theta }  - \sqrt {1 - \cos \theta } }}} \right]$$

= tan^{-1} $$\left[ {{{\sqrt {2{{\cos }^2}{\theta  \over 2}}  + \sqrt {2{{\sin }^2}{\theta  \over 2}} } \over {\sqrt {2{{\cos }^2}{\theta  \over 2}}  - \sqrt {2{{\sin }^2}{\theta  \over 2}} }}} \right]$$

= tan^{-1} $$\left[ {{{\sqrt 2 \cos {\theta  \over 2} + \sqrt 2 \sin {\theta  \over 2}} \over {\sqrt 2 \cos {\theta  \over 2} - \sqrt 2 \sin {\theta  \over 2}}}} \right]$$

= tan^{-1} $$\left[ {{{\cos {\theta  \over 2} + \sin {\theta  \over 2}} \over {\cos {\theta  \over 2} - \sin {\theta  \over 2}}}} \right]$$

= tan^{-1} $$\left[ {{{1 + \tan {\theta  \over 2}} \over {1 - \tan {\theta  \over 2}}}} \right]$$

= tan^{-1} $$\left[ {{{\tan {\pi  \over 4} + \tan {\theta  \over 2}} \over {1 - \tan {\pi  \over 4} + \tan {\theta  \over 2}}}} \right]$$

= tan^{-1} $$\left( {\tan \left( {{\pi  \over 4} + {\theta  \over 2}} \right)} \right)$$

= $${\pi  \over 4} + {\theta  \over 2}$$

= $${\pi  \over 4} + {1  \over 2}$$ cos^{-1} x^{2}

</details>

---

### Q100. (JEE MAIN 2015 · medium)

Let $${\tan ^{ - 1}}y = {\tan ^{ - 1}}x + {\tan ^{ - 1}}\left( {{{2x} \over {1 - {x^2}}}} \right),$$ 

 where $$\left| x \right| < {1 \over {\sqrt 3 }}.$$ Then a value of $$y$$ is :

A. $${{3x - {x^3}} \over {1 + 3{x^2}}}$$
B. $${{3x + {x^3}} \over {1 + 3{x^2}}}$$
C. $${{3x - {x^3}} \over {1 - 3{x^2}}}$$
D. $${{3x + {x^3}} \over {1 - 3{x^2}}}$$

**Answer:** C

<details><summary>Solution</summary>

Given, 

$${\tan ^{ - 1}}y = {\tan ^{ - 1}}x + {\tan ^{ - 1}}\left( {{{2x} \over {1 - {x^2}}}} \right)$$ 

$$ \Rightarrow {\tan ^{ - 1}}y = {\tan ^{ - 1}}\left( {{{x + {{2x} \over {1 - {x^2}}}} \over {1 - x\left( {{{2x} \over {1 - {x^2}}}} \right)}}} \right)$$ 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = {\tan ^{ - 1}}\left( {{{x - {x^3} + 2x} \over {1 - {x^2} - 2{x^2}}}} \right)$$ 

$$\therefore$$ $$\,\,\,$$ $${\tan ^{ - 1}}y = {\tan ^{ - 1}}\left( {{{3x - {x^2}} \over {1 - 3{x^2}}}} \right)$$ 

$$ \Rightarrow y = {{3x - {x^3}} \over {1 - 3{x^2}}}$$

</details>

---

### Q101. (JEE ADVANCED 2015 · medium)

If $$\alpha $$ $$ = 3{\sin ^{ - 1}}\left( {{6 \over {11}}} \right)$$ and $$\beta  = 3{\cos ^{ - 1}}\left( {{4 \over 9}} \right),$$ where the inverse trigonimetric functions take only the principal values, then the correct options(s) is (are)

A. $$cos\beta  > 0$$
B. $$\sin \beta  < 0$$
C. $$\cos \left( {\alpha  + \beta } \right) > 0$$
D. $$\cos \alpha  < 0$$

**Answer:** B

<details><summary>Solution</summary>

Here, $$\alpha  = 3{\sin ^{ - 1}}\left( {{6 \over {11}}} \right)$$

and $$\beta  = 3{\cos ^{ - 1}}\left( {{4 \over 9}} \right)$$ as $${6 \over {11}} > {1 \over 2}$$

$$ \Rightarrow {\sin ^{ - 1}}\left( {{6 \over {11}}} \right) > {\sin ^{ - 1}}\left( {{1 \over 2}} \right) = {\pi  \over 6}$$

$$\therefore$$ $$\alpha  = 3{\sin ^{ - 1}}\left( {{6 \over {11}}} \right) > {\pi  \over 2} \Rightarrow \cos \alpha  Now, $$\beta  = 3{\cos ^{ - 1}}\left( {{4 \over 9}} \right)$$

As $${4 \over 9}  {\cos ^{ - 1}}\left( {{1 \over 2}} \right) = {\pi  \over 3}$$

$$\therefore$$ $$\beta  = 3{\cos ^{ - 1}}\left( {{4 \over 9}} \right) > \pi $$

$$\therefore$$ $$\cos \beta  Now, $$\alpha  + \beta $$ is slightly greater than $${{3\pi } \over 2}$$.

$$\therefore$$ $$\cos (\alpha  + \beta ) > 0$$

</details>

---

### Q102. (JEE ADVANCED 2014 · hard)

Match List $$I$$ with List $$II$$ and select the correct answer using the code given below the lists:
$$\,\,\,\,$$ $$\,\,\,\,$$ $$\,\,\,\,$$ **List-$$I$$**

**(P.)**$$\,\,\,\,$$ Let $$y\left( x \right) = \cos \left( {3{{\cos }^{ - 1}}x} \right),x \in \left[ { - 1,1} \right],x \ne  \pm {{\sqrt 3 } \over 2}.$$ Then $${1 \over {y\left( x \right)}}\left\{ {\left( {{x^2} - 1} \right){{{d^2}y\left( x \right)} \over {d{x^2}}} + x{{dy\left( x \right)} \over {dx}}} \right\}$$ equals 

 **(Q.)**$$\,\,\,\,$$ Let $${A_1},{A_2},....,{A_n}\left( {n > 2} \right)$$ be the vertices of a regular polygon of $$n$$ sides with its centre at the origin. Let $${\overrightarrow {{a_k}} }$$ be the position vector of the point $${A_k},k = 1,2,......,n.$$ 
$$$f\left| {\sum\nolimits_{k = 1}^{n - 1} {\left( {\overrightarrow {{a_k}}  \times \overrightarrow {{a_{k + 1}}} } \right)} } \right| = \left| {\sum\limits_{k = 1}^{n - 1} {\left( {\overrightarrow {{a_k}} .\,\overrightarrow {{a_{k + 1}}} } \right)} } \right|,$$$
then the minimum value of $$n$$ is 

**(R.)**$$\,\,\,\,$$ If the normal from the point $$P(h, 1)$$ on the ellipse $${{{x^2}} \over 6} + {{{y^2}} \over 3} = 1$$ is perpendicular to the line $$x+y=8,$$ then the value of $$h$$ is 

**(S.)**$$\,\,\,\,$$ Number of positive solutions satisfying the equation $${\tan ^{ - 1}}\left( {{1 \over {2x + 1}}} \right) + {\tan ^{ - 1}}\left( {{1 \over {4x + 1}}} \right) = {\tan ^{ - 1}}\left( {{2 \over {{x^2}}}} \right)$$ is

$$\,\,\,\,$$ $$\,\,\,\,$$ $$\,\,\,\,$$**List-$$II$$**

**(1.)**$$\,\,\,\,$$ $$1$$

**(2.)**$$\,\,\,\,$$ $$2$$

**(3.)**$$\,\,\,\,$$ $$8$$

**(4.)**$$\,\,\,\,$$ $$9$$

A. $$P = 4,Q = 3,R = 2,S = 1$$
B. $$P = 2,Q = 4,R = 3,S = 1$$
C. $$P = 4,Q = 3,R = 1,S = 2$$
D. $$P = 2,Q = 4,R = 1,S = 3$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { (P) Given } y(x)=\cos \left(3 \cos ^{-1} x\right), x \in[-1,1] \\
& \Rightarrow \quad y(x)=4 \cos ^3\left(\cos ^{-1} x\right)-3 \cos \left(\cos ^{-1} x\right) \\
& \Rightarrow \quad y(x)=4 x^3-3 x \quad \text{... (i)}\\
& \Rightarrow \quad \frac{d y(x)}{d x}=12 x^2-3 \quad \text{... (ii)}\\
& \Rightarrow \quad \frac{d^2 y(x)}{d x^2}=24 x \quad \text{... (iii)}\\
\end{aligned}$$

From equation (i), (ii) and (iii)

$$\begin{aligned}
\Rightarrow & \frac{1}{y(x)}\left[\left(x^2-1\right) \frac{d^2 y(x)}{d x^2}+x \frac{d y(x)}{d x}\right] \\
& =\frac{1}{4 x^3-3 x}\left[\left(x^2-1\right) \cdot 24 x+x \cdot\left(12 x^2-3\right)\right] \\
& =\frac{1}{4 x^3-3 x}\left[24 x^3-24 x+12 x^3-3 x\right] \\
& =\frac{1}{4 x^3-3 x}\left[36 x^3-27 x\right]
\end{aligned}$$

$$\begin{aligned}
& =\frac{9\left(4 x^3-3 x\right)}{4 x^3-3 x} \\
& =9
\end{aligned}$$

Hence P match with 4

(Q) Given $$\mathrm{A}_1, \mathrm{~A}_2, \mathrm{~A}_3, \ldots . \mathrm{A}_n(n>2)$$ be the vertices of a regular polygon of $$n$$ sides with centre at origin and $$\vec{a}_k$$ be the position vector of the point $$A_k$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzqp0qbz/b72833ef-01a0-4967-9d8b-f182b6d6ff03/69ac86e0-587f-11ef-b0b2-83775b007c6f/file-jaoe38c1lzqp0qc0.png)

$$\begin{aligned}
& \text { Here, } \begin{aligned}
&\left|\vec{a}_1\right|=\left|\vec{a}_2\right|=\left|\vec{a}_3\right|=\ldots=\left|\vec{a}_k\right| \\
&=\left|\vec{a}_{k+1}\right|=\cdots=\left|\vec{a}_n\right|=\lambda \text { (let) } \\
& \text { And } \angle \mathrm{A}_1 \mathrm{OA}_2=\angle \mathrm{A}_2 \mathrm{OA}_3=\cdots=\angle \mathrm{A}_k \mathrm{OA}_{k+1} \\
&=\cdots=\angle \mathrm{A}_n \mathrm{OA}_1=\frac{2 \pi}{n} \\
& \Rightarrow \vec{a}_k \times \vec{a}_{k+1}=\lambda \cdot \lambda \cdot \sin \frac{2 \pi}{n} \cdot \hat{p} \text { and } \\
& \vec{a}_k \cdot \vec{a}_{k+1}=\lambda \cdot \lambda \cdot \cos \frac{2 \pi}{n}
\end{aligned}
\end{aligned}$$

Apply $$\left|\sum_\limits{k=1}^{n-1} \vec{a}_k \times \vec{a}_{k+1}\right|=\left|\sum_\limits{k=1}^{n-1} \vec{a}_k \cdot \vec{a}_{k+1}\right|$$

$$\begin{aligned}
& \left|\sum_{k=1}^{n-1} \lambda^2 \sin \frac{2 \pi}{n} \hat{p}\right|=\left|\sum_{k=1}^{n-1} \lambda^2 \cos \frac{2 \pi}{n}\right| \\
& \Rightarrow(n-1) \lambda^2\left|\sin \frac{2 \pi}{n}\right|=(n-1) \lambda^2\left|\cos \frac{2 \pi}{n}\right| \\
& \Rightarrow\left|\tan \frac{2 \pi}{n}\right|=1 \\
& \Rightarrow n_{\text {min }}=8 \\
\end{aligned}$$

Hence $$Q$$ match with 3 .

(R) We know the equation of normal of ellipse $$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$$ at $$\left(x_1, y_1\right)$$ is $$\frac{a^2 x}{x_1}-\frac{b^2 y}{y_1}=a^2-b^2$$.

$$\therefore$$ Equation of Normal of ellipse $$\frac{x^2}{6}+\frac{y^2}{3}=1$$ at $$p(h, 1)$$ is $$\frac{6 x}{h}-\frac{3 y}{1}=1$$

Given, the normal at $$p(h, 1)$$ is perpendicular to the line $$x+y=3$$

$$\Rightarrow \quad \frac{{\frac{6}{h}}}{3} \times(-1)=-1$$

$$\Rightarrow \quad \frac{2}{h}=1$$

$$\Rightarrow \quad h=2$$

Hence, R match with 2.

$$\begin{aligned}
& \text { (S) } \tan ^{-1}\left(\frac{1}{2 x+1}\right)+\tan ^{-1}\left(\frac{1}{4 x+1}\right)=\tan ^{-1} \frac{2}{x^2} \\
& \Rightarrow \quad \tan ^{-1}\left(\frac{\frac{1}{2 x+1}+\frac{1}{4 x+1}}{1-\frac{1}{2 x+1} \times \frac{1}{4 x+1}}\right)=\tan ^{-1}\left(\frac{2}{x^2}\right) \\
& \Rightarrow \quad \tan ^{-1}\left(\frac{6 x+2}{8 x^2+6 x+1-1}\right)=\tan ^{-1}\left(\frac{2}{x^2}\right) \\
& \Rightarrow \quad \tan ^{-1}\left(\frac{3 x+1}{4 x^2+3 x}\right)=\tan ^{-1}\left(\frac{2}{x^2}\right)
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow & 3 x^3+x^2 & =8 x^2+6 x \\
& \Rightarrow & x\left[3 x^2-7 x-6\right] & =0 \\
& \Rightarrow & x\left[3 x^2-9 x+2 x-6\right] & =0 \\
& \Rightarrow & x(3 x+2)(x-3) & =0 \\
& \Rightarrow & x & =0, \frac{-2}{3}, 3
\end{aligned}$$

So, $$x=3$$ is the only positive solution of given equation.

Hence, S match with 1.

Hint:

(i) Recall $$\cos \left(\cos ^{-1} x\right)=x \forall x \in[-1,1]$$ and $$\cos 3 \theta=4 \cos ^3 \theta-3 \cos \theta$$

(ii) If angle between $$\vec{a}$$ and $$\vec{b}$$ is $$\theta$$, then $$\vec{a} \cdot \vec{b}=|\vec{a}||\vec{b}| \cos \theta$$ and $$\vec{a} \times \vec{b}=|\vec{a}||\vec{b}| \sin \theta \hat{n}$$

(iii) The equation of normal of ellipse $$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$$ at $$\left(x_1, y_1\right)$$ is $$\frac{a^2 x}{x_1}-\frac{b^2 y}{y_1}=a^2-b^2$$.

(iv) Recall $$\tan ^{-1} \mathrm{~A}+\tan ^{-1} \mathrm{~B}=\tan ^{-1}\left(\frac{\mathrm{A}+\mathrm{B}}{1-\mathrm{AB}}\right)$$ only when A.B < 1

</details>

---

### Q103. (JEE ADVANCED 2014 · medium)

Let f : [0, 4$$\pi$$] $$\to$$ [0, $$\pi$$] be defined by f(x) = cos^{$$-$$1} (cos x). The number of points x $$\in$$ [0, 4$$\pi$$] satisfying the equation $$f(x) = {{10 - x} \over {10}}$$ is


**Answer:** 3

<details><summary>Solution</summary>

Concept :

The number of solutions of equations involving trigonometric functions and algebraic functions are found using graphs of the curves.

We know, $${\cos ^{ - 1}}(\cos x) = \left\{ \matrix{
  x,\,if\,x \in [0,\pi ] \hfill \cr 
  2\pi  - x,\,if\,x \in [\pi ,2\pi ] \hfill \cr 
   - 2\pi  + x,\,if\,x \in [2\pi ,3\pi ] \hfill \cr 
  4\pi  - x,\,if\,x \in [3\pi ,4\pi ] \hfill \cr}  \right.$$

 ![](https://app-content.cdn.examgoal.net/image/1l1azmrpz/8b2b27fd-3c5d-4c90-b357-b423ef42ad56/04910e70-aebd-11ec-9d01-8f770d3c908f/file-1l1azmrq0.png)
$$y = {{10 - x} \over {10}} = 1 - {x \over {10}}$$

From above figure, it is clear that $$y = {{10 - x} \over {10}}$$ and $$y = {\cos ^{ - 1}}(\cos x)$$ intersect at three distinct points, so number of solutions is 3.

</details>

---

### Q104. (JEE MAIN 2013 · easy)

If $$x, y, z$$ are in A.P. and $${\tan ^{ - 1}}x,{\tan ^{ - 1}}y$$ and $${\tan ^{ - 1}}z$$ are also in A.P., then :

A. $$x=y=z$$
B. $$2x=3y=6z$$
C. $$6x=3y=2z$$
D. $$6x=4y=3z$$

**Answer:** A

<details><summary>Solution</summary>

Given that, $$x,y,z\,\,$$ are in $$AP$$

So, $$\,\,\,$$ $$2y = x + y$$

Also given that,

 $${\tan ^{ - 1}}x,{\tan ^{ - 1}}y\,\,$$ and $$\,\,\,{\tan ^{ - 1}}z\,\,$$ are in $$AP$$ 

So, $$2{\tan ^{ - 1}}y = {\tan ^{ - 1}}x + {\tan ^{ - 1}}z$$ 

$$ \Rightarrow {\tan ^{ - 1}}\left( {{{2y} \over {1 - {y^2}}}} \right) = {\tan ^{ - 1}}\left( {{{x + 7} \over {1 - xz}}} \right)$$

$$ \Rightarrow {{2y} \over {1 - {y^2}}} = {{x + z} \over {1 - xz}}$$

$$ \Rightarrow {{x + z} \over {1 - {y^2}}} = {{x + z} \over {1 - xz}}$$ 

[ as $$\,\,\,\,$$ $$2y = x + z$$] 

$$ \Rightarrow 1 - {y^2} = 1 - xz$$ 

$$ \Rightarrow $$ $${y^2} = xz$$ 

As we get $${y^2} = xz,$$ so, $$x,y,z$$ are in $$GP.$$ 

According to the question $$x,y,z$$  are $$AP.$$ 

$$x,y,z$$  both can be $$AP$$ as well as $$GP$$ 

when $$x=y=z.$$

</details>

---

### Q105. (JEE ADVANCED 2013 · hard)

Match List $$I$$ with List $$II$$ and select the correct answer using the code given below the lists: 
**List $$I$$**

$$P.$$$$\,\,\,\,\,$$  $${\left( {{1 \over {{y^2}}}{{\left( {{{\cos \left( {{{\tan }^{ - 1}}y} \right) + y\sin \left( {{{\tan }^{ - 1}}y} \right)} \over {\cot \left( {{{\sin }^{ - 1}}y} \right) + \tan \left( {{{\sin }^{ - 1}}y} \right)}}} \right)}^2} + {y^4}} \right)^{1/2}}$$ takes value

$$Q.$$ $$\,\,\,\,$$ If $$\cos x + \cos y + \cos z = 0 = \sin x + \sin y + \sin z$$ then 

possible value of $$\cos {{x - y} \over 2}$$ is

$$R.$$ $$\,\,\,\,\,$$ If $$\cos \left( {{\pi  \over 4} - x} \right)\cos 2x + \sin x\sin 2\sec x = \cos x\sin 2x\sec x + $$

$$\cos \left( {{\pi  \over 4} + x} \right)\cos 2x$$ then possible value of $$\sec x$$ is 

$$S.$$ $$\,\,\,\,\,$$ If $$\cot \left( {{{\sin }^{ - 1}}\sqrt {1 - {x^2}} } \right) = \sin \left( {{{\tan }^{ - 1}}\left( {x\sqrt 6 } \right)} \right),\,\,x \ne 0,$$

Then possible value of $$x$$ is

**List $$II$$**

$$1.$$ $$\,\,\,\,\,$$ $${1 \over 2}\sqrt {{5 \over 3}} $$

$$2.$$ $$\,\,\,\,\,$$ $$\sqrt 2 $$

$$3.$$ $$\,\,\,\,\,$$ $${1 \over 2}$$

$$1.$$ $$\,\,\,\,$$ $$1$$

A. $$P = 4,Q = 3,R = 1,S = 2$$
B. $$P = 4,Q = 3,R = 2,S = 1$$
C. $$P = 3,Q = 4,R = 2,S = 1$$
D. $$P = 3,Q = 4,R = 1,S = 2$$

**Answer:** B

<details><summary>Solution</summary>

For P

$$\text { Let } t=\sqrt{\frac{1}{y^2}\left(\frac{\cos \left(\tan ^{-1} y\right)+y \cdot \sin \left(\tan ^{-1} y\right)}{\cot \left(\sin ^{-1} y\right)+\tan \left(\sin ^{-1} y\right)}\right)^2+y^4}$$

We know that

$$\begin{gathered}
\tan ^{-1} y=\cos ^{-1}\left(\frac{1}{\sqrt{1+y^2}}\right)=\sin ^{-1}\left(\frac{y}{\sqrt{1+y^2}}\right) \\
\text { and } \sin ^{-1} y=\cot ^{-1}\left(\frac{\sqrt{1-y^2}}{y}\right)=\tan ^{-1}\left(\frac{y}{\sqrt{1-y^2}}\right)
\end{gathered}$$

$$\therefore \quad t = \sqrt {{1 \over {{y^2}}}{{\left[ {{{\cos \left( {{{\cos }^{ - 1}}{1 \over {\sqrt {1 + {y^2}} }}} \right) + y\,.\,\sin \left( {{{\sin }^{ - 1}}{y \over {\sqrt {1 + {y^2}} }}} \right)} \over {\cot \left( {{{\cot }^{ - 1}}{{\sqrt {1 - {y^2}} } \over y}} \right) + \tan \left( {{{\tan }^{ - 1}}{y \over {\sqrt {1 - {y^2}} }}} \right)}}} \right]}^2} + {y^4}} $$

$$\begin{aligned}
& \Rightarrow t=\sqrt{\frac{1}{y^2} \times\left[\frac{\frac{1}{\sqrt{1+y^2}}+\frac{y^2}{\sqrt{1+y^2}}}{\frac{\sqrt{1-y^2}}{y}+\frac{y}{\sqrt{1-y^2}}}\right]^2+y^4} \\
& \Rightarrow t=\sqrt{\frac{1}{y^2} \times\left[\frac{\sqrt{1+y^2}}{\frac{1-y^2+y^2}{y \sqrt{1-y^2}}}\right]^2+y^4} \\
& \Rightarrow t=\sqrt{\frac{1}{y^2} \times y^2\left(1+y^2\right)\left(1-y^2\right)+y^4} \\
& \Rightarrow t=\sqrt{\left(1-y^4\right)+y^4}=1 \\
\end{aligned}$$

Hence, P match with 4.

For Q.

Given $$\cos x+\cos y+\cos z=0$$

$$\Rightarrow \cos x+\cos y=-\cos z$$

On squaring both side

$$\Rightarrow \cos ^2 x+\cos ^2 y+2 \cos x \cdot \cos y=\cos ^2 z\quad \text{... (i)}$$

Also given $$\sin x+\sin y+\sin z=0$$

$$\Rightarrow \sin x+\sin y=-\sin z$$

On squaring both side

$$\Rightarrow \sin ^2 x+\sin ^2 y+2 \sin x \cdot \sin y=\sin ^2 z \quad \text{... (ii)}$$

Add equation (i) and (ii)

$$\begin{gathered}
\Rightarrow\left(\cos ^2 x+\sin ^2 x\right)+\left(\cos ^2 y+\sin ^2 y\right) \\
+2[\cos x \cdot \cos y+\sin x \cdot \sin y] \\
=\cos ^2 z+\sin ^2 z
\end{gathered}$$

$$\begin{array}{lr}
\Rightarrow & 1+1+2 \cos (x-y)=1 \\
\Rightarrow & \cos (x-y)=\frac{-1}{2} \\
\Rightarrow & 2 \cos ^2\left(\frac{x-y}{2}\right)-1=\frac{-1}{2}
\end{array}$$

$$\begin{array}{ll}
\Rightarrow & \cos ^2\left(\frac{x-y}{2}\right)=\frac{1}{4} \\
\Rightarrow & \cos \left(\frac{x-y}{2}\right)= \pm \frac{1}{2}
\end{array}$$

Hence, Q match with 3.

For R

Given,

$$\begin{aligned}
& \cos \left(\frac{\pi}{4}-x\right) \cos 2 x+\sin x \cdot \sin 2 x \cdot \sec x \\
& =\cos x \cdot \sin 2 x \cdot \sec x+\cos \left(\frac{\pi}{4}+x\right) \cos 2 x
\end{aligned}$$

$$\begin{aligned}
\Rightarrow & {\left[\cos \left(\frac{\pi}{4}-x\right)-\cos \left(\frac{\pi}{4}+x\right)\right] } \\
& \cos 2 x+(\sin x-\cos x) \sin 2 x \cdot \sec x=0
\end{aligned}$$

$$\begin{aligned}
\Rightarrow & 2 \cdot \sin \frac{\pi}{4} \cdot \sin x \cdot \cos 2 x+(\sin x-\cos x) \\
& \frac{2 \sin x \cdot \cos x}{\cos x}=0
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow \quad \sqrt{2} \cos 2 x=2(\cos x-\sin x) \\
& \Rightarrow \quad\left(\cos ^2 x-\sin ^2 x\right)=\sqrt{2} (\cos x-\sin x) \\
\end{aligned}$$

$$\begin{array}{rlrl}
\Rightarrow & \cos x+\sin x =\sqrt{2} \\
\Rightarrow & (\cos x+\sin x)^2 =(\sqrt{2})^2 \\
\Rightarrow & \cos ^2 x+\sin ^2 x+2 \sin x \cdot \cos x =2 \\
\Rightarrow & 1+\sin 2 x =2 \\
\Rightarrow & \sin 2 x =1 \\
\Rightarrow &  2 x =\frac{\pi}{2} \\
\Rightarrow &  x =\frac{\pi}{4} \\
\Rightarrow &  \sec x =\sec \frac{\pi}{4}=\sqrt{2}
\end{array}$$

Hence, R match with 2

For S

Given,

$$\begin{aligned}
\cot \left(\sin ^{-1} \sqrt{1-x^2}\right) & =\sin \left(\tan ^{-1}(x \sqrt{6})\right), x \neq 0 \\
\Rightarrow \cot \left(\cot ^{-1} \frac{x}{\sqrt{1-x^2}}\right) & =\sin \left(\sin ^{-1} \frac{x \sqrt{6}}{\sqrt{1+6 x^2}}\right) \\
\Rightarrow \quad \frac{x}{\sqrt{1-x^2}} & =\frac{x \sqrt{6}}{\sqrt{1+6 x^2}}
\end{aligned}$$

$$
\begin{array}{rlrl}
\Rightarrow & \frac{1}{\sqrt{1-x^2}} & =\frac{\sqrt{6}}{\sqrt{1+6 x^2}} \\
\Rightarrow & \text { on squaring both sides } \\
\Rightarrow & \frac{1}{1-x^2} =\frac{6}{1+6 x^2} \\
\Rightarrow & 1+6 x^2=6-6 x^2 \\
\Rightarrow & x^2 =\frac{5}{12} \\
\Rightarrow & x= \pm \sqrt{\frac{5}{12}}= \pm \frac{1}{2} \sqrt{\frac{5}{3}}
\end{array}$$

Hence, S match with 1.

Hints :

(i) Recall the method of conversion of one inverse trigonometric function into other inverse trigonometric function as

$$\sin ^{-1} x=\cos ^{-1} \sqrt{1-x^2}=\tan ^{-1} \frac{x}{\sqrt{1-x^2}}$$

(ii) Recall $$\cos \left(\cos ^{-1} x\right)=x, \sin \left(\sin ^{-1} x\right)=x\tan \left(\tan ^{-1} x\right)=x \text { etc }$$

(iii) Recall the following trigonometric identities

(A) $$\sin ^2 x+\cos ^2 x=1$$

(B) $$\sin 2 x=2 \sin x \cdot \cos x$$

(C) $$\cos 2 x=\cos ^2 x-\sin ^2 x=2 \cos ^2 x-1= 1-2 \sin ^2 x$$

(D) $$\cos (A-B)-\cos (A+B)=2 \sin A \cdot \sin B$$

</details>

---

### Q106. (JEE ADVANCED 2013 · medium)

The value of $$\cot \left( {\sum\limits_{n = 1}^{23} {{{\cot }^{ - 1}}} \left( {1 + \sum\limits_{k = 1}^n {2k} } \right)} \right)$$   is

A. $${{23} \over {25}}$$
B. $${{25} \over {23}}$$
C. $${{23} \over {24}}$$
D. $${{24} \over {23}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\cot \left( {\sum\limits_{n = 1}^{23} {{{\cot }^{ - 1}}\left( {1 + \sum\limits_{k = 1}^n {2k} } \right)} } \right)$$

$$ = \cot \left( {\sum\limits_{n = 1}^{23} {{{\cot }^{ - 1}}\left( {1 + 2 \times {{n(n + 1)} \over 2}} \right)} } \right)$$

$$ = \cot \left( {\sum\limits_{n = 1}^{23} {{{\cot }^{ - 1}}(1 + n(n + 1))} } \right)$$

$$ = \cot \left( {\sum\limits_{n = 1}^{23} {{{\cot }^{ - 1}}\left( {{{n(n + 1) + 1} \over {(n + 1) - n}}} \right)} } \right)$$

$$ = \cot \left( {\sum\limits_{n = 1}^{23} {{{\cot }^{ - 1}}n - {{\cot }^{ - 1}}(n + 1)} } \right)$$

$$ = \cot (({\cot ^{ - 1}}1 + {\cot ^{ - 1}}2 + {\cot ^{ - 1}}3 + .... + {\cot ^{ - 1}}23) - ({\cot ^{ - 1}}2 + {\cot ^{ - 1}}3 + .... + {\cot ^{ - 1}}23 + {\cot ^{ - 1}}24))$$

$$ = \cot ({\cot ^{ - 1}}1 - {\cot ^{ - 1}}24)$$

$$ = \cot \left( {{{\cot }^{ - 1}}{{24 \times 1 + 1} \over {24 - 1}}} \right) = {{25} \over {23}}$$

</details>

---

### Q107. (JEE MAIN 2008 · easy)

The value of $$cot\left( {\cos e{c^{ - 1}}{5 \over 3} + {{\tan }^{ - 1}}{2 \over 3}} \right)$$ is :

A. $${{6 \over 17}}$$
B. $${{3 \over 17}}$$
C. $${{4 \over 17}}$$
D. $${{5 \over 17}}$$

**Answer:** A

<details><summary>Solution</summary>

Given, 

$$Cot\left( {so{{\sec }^{ - 1}}{5 \over 3} + {{\tan }^{ - 1}}{2 \over 3}} \right)$$ 

$$ = \cot \left( {{{\tan }^{ - 1}}{3 \over 4} + {{\tan }^{ - 1}}{2 \over 3}} \right)$$ 

$$ = cot\left( {{{\tan }^{ - 1}}{{{3 \over 4} + {2 \over 3}} \over {1 - {3 \over 4} - {2 \over 3}}}} \right)$$

$$ = \cot \left( {{{\tan }^{ - 1}}\left( {{{17} \over 6}} \right)} \right)$$ 

$$ = \cot \left( {{{\cot }^{ - 1}}{6 \over {17}}} \right)$$ 

$$ = {6 \over {17}}$$

</details>

---

### Q108. (JEE ADVANCED 2008 · medium)

If $$0 < x < 1$$, then 

$$\sqrt {1 + {x^2}} {\left[ {{{\left\{ {x\cos \left( {{{\cot }^{ - 1}}x} \right) + \sin \left( {{{\cot }^{ - 1}}x} \right)} \right\}}^2} - 1} \right]^{1/2}} = $$

A. $${x \over {\sqrt {1 + {x^2}} }}$$
B. $$x$$
C. $$x\sqrt {1 + {x^2}} $$
D. $$\sqrt {1 + {x^2}} $$

**Answer:** C

<details><summary>Solution</summary>

Given that,

$$0 $$\sqrt {1 + {x^2}} {[{\{ x\cos ({\cot ^{ - 1}}x) + \sin ({\cot ^{ - 1}}x)\} ^2} - 1]^{{1 \over 2}}}$$

Find : value of this expression

Here, $$0 $${\cot ^{ - 1}}x = {\sin ^{ - 1}}\left( {{1 \over {\sqrt {1 + {x^2}} }}} \right) = {\cos ^{ - 1}}\left( {{x \over {\sqrt {1 + {x^2}} }}} \right)$$

Now, $$\sqrt {1 + {x^2}} {[{\{ x\cos ({\cot ^{ - 1}}x) + \sin ({\cot ^{ - 1}}x)\} ^2} - 1]^{{1 \over 2}}}$$

$$\sqrt {1 + {x^2}} {\left[ {{{\left\{ {x\cos \left( {{{\cos }^{ - 1}}\left( {{x \over {1 + {x^2}}}} \right)} \right) + \sin \left( {{{\sin }^{ - 1}}{1 \over {\sqrt {1 + {x^2}} }}} \right)} \right\}}^2}} \right]^{{1 \over 2}}}$$

$$ = \sqrt {1 + {x^2}} {\left[ {{{\left\{ {x\,.\,{x \over {\sqrt {1 + {x^2}} }} + {1 \over {\sqrt {1 + {x^2}} }}} \right\}}^2} - 1} \right]^{{1 \over 2}}}$$

$$ = \sqrt {1 + {x^2}} {\left[ {{{\left\{ {{{{x^2} + 1} \over {\sqrt {1 + {x^2}} }}} \right\}}^2} - 1} \right]^{{1 \over 2}}}$$

$$ = \sqrt {1 + {x^2}} {[{x^2} + 1 - 1]^{{1 \over 2}}}$$

$$ = x\sqrt {1 + {x^2}} $$

which is the value of the expression.

</details>

---

### Q109. (JEE MAIN 2007 · easy)

If sin^{-1}$$\left( {{x \over 5}} \right)$$ + cosec^{-1}$$\left( {{5 \over 4}} \right)$$ = $${\pi  \over 2}$$, then the value of x is :

A. 4
B. 5
C. 1
D. 3

**Answer:** D

<details><summary>Solution</summary>

Given sin^{-1}$$\left( {{x \over 5}} \right)$$ + cosec^{-1}$$\left( {{5 \over 4}} \right)$$ = $${\pi  \over 2}$$

$$ \Rightarrow $$ sin^{-1}$$\left( {{x \over 5}} \right)$$ + sin^{-1}$$\left( {{4 \over 5}} \right)$$ = $${\pi  \over 2}$$

$$ \Rightarrow $$ sin^{-1}$$\left( {{x \over 5}} \right)$$ = $${\pi  \over 2}$$ - sin^{-1}$$\left( {{4 \over 5}} \right)$$

$$ \Rightarrow $$ sin^{-1}$$\left( {{x \over 5}} \right)$$ = cos^{-1}$$\left( {{4 \over 5}} \right)$$

$$ \Rightarrow $$ $${x \over 5}$$ = sin(cos^{-1}$$ {{4 \over 5}}$$)

$$ \Rightarrow $$ $${x \over 5}$$ = sin(sin^{-1}$$ {{3 \over 5}}$$)

$$ \Rightarrow $$ $${x \over 5}$$ = $${3 \over 5}$$

$$ \Rightarrow $$ x = 3

</details>

---

### Q110. (JEE ADVANCED 2007 · hard)

Let $$(x, y)$$ be such that $${\sin ^{ - 1}}\left( {ax} \right) + {\cos ^{ - 1}}\left( y \right) + {\cos ^{ - 1}}\left( {bxy} \right) = {\pi  \over 2}$$.
**Column $$I$$**

(A) If $$a=1$$ and $$b=0,$$ then $$(x, y)$$

(B) If $$a=1$$ and $$b=1,$$ then $$(x, y)$$

(C) If $$a=1$$ and $$b=2,$$ then $$(x, y)$$

(D) If $$a=2$$ and $$b=2,$$ then $$(x, y)$$ 

**Column $$II$$**

(p) lies on the circle $${x^2} + {y^2} = 1$$

(q) lies on $$\left( {{x^2} - 1} \right)\left( {{y^2} - 1} \right) = 0$$

(r) lies on $$y=x$$

(s) lies on $$\left( {4{x^2} - 1} \right)\left( {{y^2} - 1} \right) = 0$$


**Answer:** $$\left( A \right) - \left( p \right),\left( B \right) - \left( q \right),\left( C \right) - \left( p \right),\left( D \right) - \left( s \right)$$ 

---

### Q111. (JEE ADVANCED 2007 · )

Let $$(x,y)$$ be such that $${\sin ^{ - 1}}(ax) + {\cos ^{ - 1}}(y) + {\cos ^{ - 1}}(bxy) = {\pi  \over 2}$$.

Match the statements in Column I with the statements in Column II.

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
    If $$a=1$$ and $$b=0$$, then $$(x,y)$$
    (P)
    lies on the circle $$x^2+y^2=1$$
  
  
    (B)
    If $$a=1$$ and $$b=1$$, then $$(x,y)$$
    (Q)
    lies on $$(x^2-1)(y^2-1)=0$$
  
  
    (C)
    If $$a=1$$ and $$b=2$$, then $$(x,y)$$
    (R)
    lies on $$y=x$$
  
  
    (D)
    If $$a=2$$ and $$b=2$$, then $$(x,y)$$
    (S)
    lies on $$(4x^2-1)(y^2-1)=0$$

A. $$\mathrm{A-(p),B-(q),C-(s),D-(p)}$$
B. $$\mathrm{A-(q),B-(p),C-(p),D-(s)}$$
C. $$\mathrm{A-(p),B-(q),C-(p),D-(s)}$$
D. $$\mathrm{A-(p),B-(r),C-(p),D-(s)}$$

**Answer:** C

<details><summary>Solution</summary>

(A) If $$a=1$$ and $$b=0$$ then

$$\begin{aligned}
& \sin ^{-1} x+\cos ^{-1} y+\frac{\pi}{2}=\frac{\pi}{2} \\
& \sin ^{-1} x=-\cos ^{-1} y \\
& \sin ^{-1} x=-\sin ^{-1} \sqrt{1-y^{2}} \\
&-x=\sqrt{1-y^{2}} \\
& x^{2}+y^{2}=1 \\
& \text { (A) } \rightarrow(p)
\end{aligned}$$

(B) If $$a=1$$ and $$b=1$$ then

$$\begin{aligned}
& \sin ^{-1} x+\cos ^{-1} y+\cos ^{-1} x y=\frac{\pi}{2} \\
& \cos ^{-1} x-\cos ^{-1} y=\cos ^{-1} x y \\
& x y+\sqrt{1-y^{2}} \sqrt{1-x^{2}}=x y \\
& =\left(x^{2}-1\right)\left(y^{2}-1\right)=0 \\
& (\mathrm{~B}) \rightarrow(q)
\end{aligned}$$

(C) If $$a=1$$ and $$b=2$$ then

$$\begin{aligned}
& \sin ^{-1} x+\cos ^{-1} y+\cos ^{-1}(2 x y) \\
& =-\cos ^{-1} x-\cos ^{-1} y=\cos ^{-1}(2 x y) \\
& \quad x y+\sqrt{1-x^{2}} \sqrt{1-y^{2}}=2 x y
\end{aligned}$$

$$\begin{gathered}
\sqrt{1-x^{2}} \sqrt{1-y^{2}}=x y \\
1-x^{2}-y^{2}+x^{2} y^{2}=x^{2} y^{2} \\
x^{2}+y^{2}=1 \\
(\mathrm{C}) \rightarrow(p)
\end{gathered}$$

(D) If $$a=2$$ and $$b=2$$, we get

$$\begin{gathered}
\sin ^{-1} 2 x+\cos ^{-1}(2 x y)+\cos ^{-1} y=\frac{\pi}{2} \\
\cos ^{-1}(2 x)-\cos ^{-1} y=\cos ^{-1}(2 x y) \\
2 x y+\sqrt{4 x^{2}-1} \sqrt{1-y^{2}}=2 x y \\
\left(4 x^{2}-1\right)\left(y^{2}-1\right)=0 \\
\text { (D) } \rightarrow(\mathrm{s})
\end{gathered}$$

</details>

---

### Q112. (JEE ADVANCED 2007 · )

Let F(x) be an indefinite integral of $$\sin^2x$$.

**Statement 1 :** The function F(x) satisfies F($$x+\pi$$) = F($$x$$) for all real x.

**Statement 2 :** $${\sin ^2}(x + \pi ) = {\sin ^2}x$$ for all real x.

A. Statement 1 is True, Statement 2 is True, Statement 2 is a CORRECT explanation for Statement 1
B. Statement 1 is True, Statement 2 is True, Statement 2 is NOT a CORRECT explanation for Statement 1
C. Statement 1 is True, Statement 2 is False
D. Statement 1 is False, Statement 2 is True

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = \int {{{\sin }^2}xdx = {1 \over 2}\int {(1 - \cos 2x)dx} } $$

$$ = {1 \over 4}(2x - \sin 2x) + c$$

Now,

$$f(x + \pi ) = {1 \over 4}(2x + 2\pi  - \sin (2x + 2\pi )) + c$$

$$ = {1 \over 4}[2x + 2\pi  - \sin 2x] + c \ne f(x)$$

$$\therefore$$ Statement 1 is false.

Also $${\sin ^2}(x + \pi ) = {\sin ^2}x,\forall x \in R$$

$$\therefore$$ Statement 2 is true.

</details>

---

### Q113. (JEE MAIN 2005 · medium)

If $${\cos ^{ - 1}}x - {\cos ^{ - 1}}{y \over 2} = \alpha ,$$ then $$4{x^2} - 4xy\cos \alpha  + {y^2}$$ is equal to :

A. $$2\sin 2\alpha $$
B. $$4$$
C. $$4{\sin ^2}\alpha $$
D. $$-4{\sin ^2}\alpha $$

**Answer:** C

<details><summary>Solution</summary>

As we know, 

$${\cos ^{ - 1}}A - {\cos ^{ - 1}}B$$ 

$$ = {\cos ^{ - 1}}\left( {AB + \sqrt {1 - {A^2}} .\sqrt {1 - {B^2}} } \right)$$

Given, $${\cos ^{ - 1}}x - {\cos ^{ - 1}}{y \over 2} = \alpha $$ 

$$ \Rightarrow {\cos ^{ - 1}}\left( {x.{y \over 2} + \sqrt {1 - {x^2}} .\sqrt {1 - {{{y^2}} \over 4}} } \right) = \alpha $$ 

$$ \Rightarrow {{xy} \over 2} + \sqrt {1 - {x^2}} \sqrt {1 - {{y{}^2} \over 4}}  = \cos \,x$$

$$ \Rightarrow {\left( {\cos x - {{xy} \over 2}} \right)^2} = \left( {1 - {x^2}} \right)\left( {1 - {{{y^2}} \over 4}} \right)$$

$$ \Rightarrow {\cos ^2} + {{{x^2}{y^2}} \over 4} - 2.\cos x.{{xy} \over 2}$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = 1 - {x^2} - {{{y^2}} \over 4} + {{{x^2}{y^2}} \over 4}$$ 

$$ \Rightarrow {x^2} + {{{y^2}} \over 4} - xy\,\cos x = 1 - {\cos ^2}x$$ 

$$ \Rightarrow {x^2} + {{{y^2}} \over 4} - xy\cos x = {\sin ^2}x$$ 

$$ \Rightarrow 4{x^2} + y{}^2 - 4xy\cos x = 4{\sin ^2}x$$

</details>

---

### Q114. (JEE ADVANCED 2004 · medium)

The value of $$x$$ for which $$sin\left( {{{\cot }^{ - 1}}\left( {1 + x} \right)} \right) = \cos \left( {{{\tan }^{ - 1}}\,x} \right)$$  is

A. $$1/2$$
B. $$1$$
C. $$0$$
D. $$-1/2$$

**Answer:** D

---

### Q115. (JEE MAIN 2003 · medium)

The trigonometric equation $${\sin ^{ - 1}}x = 2{\sin ^{ - 1}}a$$ has a solution for :

A. $$\left| a \right| \ge {1 \over {\sqrt 2 }}$$
B. $${1 \over 2} < \left| a \right| < {1 \over {\sqrt 2 }}$$
C. all real values of $$a$$
D. $$\left| a \right| \le {1 \over {\sqrt 2 }}$$

**Answer:** D

<details><summary>Solution</summary>

Given that, 

$${\sin ^{ - 1}}x = 2{\sin ^{ - 1}}a$$

We know, 

$$ - {\pi  \over 2} \le {\sin ^{ - 1}}x \le {\pi  \over 2}$$

$$\therefore$$ $$\,\,\,$$ $$ - {\pi  \over 2} \le 2{\sin ^{ - 1}}a \le {\pi  \over 2}$$ 

$$ \Rightarrow  - {\pi  \over 4} \le {\sin ^{ - 1}}a \le {\pi  \over 4}$$ 

$$ \Rightarrow \sin \left( { - {\pi  \over 4}} \right) \le a \le \sin \left( {{\pi  \over 4}} \right)$$

$$ \Rightarrow  - {1 \over {\sqrt 2 }} \le a \le {1 \over {\sqrt 2 }}$$ 

$$\therefore$$ $$\,\,\,\,\,\,\,\,\left| a \right| \le {1 \over {\sqrt 2 }}$$

</details>

---

### Q116. (JEE MAIN 2002 · medium)

$${\cot ^{ - 1}}\left( {\sqrt {\cos \alpha } } \right) - {\tan ^{ - 1}}\left( {\sqrt {\cos \alpha } } \right) = x,$$ then sin x is equal to :

A. $${\tan ^2}\left( {{\alpha  \over 2}} \right)$$
B. $${\cot ^2}\left( {{\alpha  \over 2}} \right)$$
C. $$\tan \alpha $$
D. $$cot\left( {{\alpha  \over 2}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Given that, 

$${\cot ^{ - 1}}\left( {\sqrt {\cos x} } \right) - {\tan ^{ - 1}}\left( \sqrt{\cos x} \right) = x\,\,\,\,...\left( 1 \right)$$ 

We know, 

$${\cot ^{ - 1}}x + {\tan ^{ - 1}}x = {\pi  \over 2}$$ 

$$\therefore$$ $$\,\,\,$$ $${\cot ^{ - 1}}\left( {\sqrt {\cos x} } \right) + {\tan ^{ - 1}}\left( {\sqrt {\cos x} } \right) = {\pi  \over 2}\,\,\,...\left( 2 \right)$$ 

Adding $$(1)$$ and $$(2),$$ we get, 

$$2{\cot ^{ - 1}}\left( {\sqrt {\cos x} } \right) = x + {\pi  \over 2}$$ 

$$ \Rightarrow \,\,{\cot ^{ - 1}}\left( {\sqrt {\cos x} } \right) = {x \over 2} + {\pi  \over 4}$$ 

$$ \Rightarrow \,\,\sqrt {\cos x}  = \cot \left( {{x \over 2} + {\pi  \over 4}} \right)$$ 

$$ \Rightarrow \,\,\sqrt {\cos x}  = {{\cot {x \over 2} - 1} \over {1 + \cot {x \over 2}}}$$

$$ \Rightarrow \,\,\sqrt {\cos x}  = {{\cos {x \over 2} - \sin {x \over 2}} \over {\cos {x \over 2} + \sin {x \over 2}}}$$

Squaring both sides we get, 

$$ \Rightarrow \,\,\cos x = {{1 - 2\sin {x \over 2}\cos {x \over 2}} \over {1 + 2\sin {x \over 2}\cos {x \over 2}}}$$ 

$$ \Rightarrow \,\,\cos x = {{1 - \sin x} \over {1 + \sin x}}$$

$$ \Rightarrow \,\,{{1 - {{\tan }^2}{x \over 2}} \over {1 + {{\tan }^2}{x \over 2}}} = {{1 - \sin x} \over {1 + \sin x}}$$

Applying compounds and dividendo  rule, 

$$ \Rightarrow \,\,{{2\sin x} \over 2} = {{2{{\tan }^2}{x \over 2}} \over 2}$$ 

$$ \Rightarrow \,\,\sin x = {\tan ^2}{x \over 2}$$

**Other Method :**

$$
\begin{aligned}
& \text { Since, } \cot ^{-1}(\sqrt{\cos \alpha})-\tan ^{-1}(\sqrt{\cos \alpha})=x \\\\
& \Rightarrow  \tan ^{-1}\left(\frac{1}{\sqrt{\cos \alpha}}\right)-\tan ^{-1}(\sqrt{\cos \alpha})=x \\\\
& \Rightarrow  \tan ^{-1}\left(\frac{\frac{1}{\sqrt{\cos \alpha}}-\sqrt{\cos \alpha}}{1+\frac{1}{\sqrt{\cos \alpha}} \cdot \sqrt{\cos \alpha}}\right)=x \\\\
& \Rightarrow  \frac{1-\cos \alpha}{2 \sqrt{\cos \alpha}}=\tan x \\\\
& \Rightarrow  \cot x=\frac{2 \sqrt{\cos \alpha}}{1-\cos \alpha} \\\\
& \because  \operatorname{cosec} x=\sqrt{1+\cot { }^2 x} \\\\
& \therefore  \operatorname{cosec} x=\frac{1+\cos \alpha}{1-\cos \alpha} \\\\
& \Rightarrow \sin x=\frac{1-\cos \alpha}{1+\cos \alpha}=\tan ^2 \frac{\alpha}{2}
\end{aligned}
$$

</details>

---

### Q117. (JEE ADVANCED 2002 · medium)

Prove that $$\cos \,ta{n^{ - 1}}\sin \,{\cot ^{ - 1}}x = \sqrt {{{{x^2} + 1} \over {{x^2} + 2}}} $$.


**Answer:** Solve it. 

---

### Q118. (JEE ADVANCED 2001 · easy)

If $${\sin ^{ - 1}}\left( {x - {{{x^2}} \over 2} + {{{x^3}} \over 4} - ....} \right)$$ 
$$$ + {\cos ^{ - 1}}\left( {{x^2} - {{{x^4}} \over 2} + {{{x^6}} \over 4} - ....} \right) = {\pi  \over 2}$$$

 for $$0 < \left| x \right| < \sqrt 2 ,$$ then $$x$$ equals

A. $$1/2$$
B. $$1$$
C. $$-1/2$$
D. $$-1$$

**Answer:** B

---

### Q119. (JEE ADVANCED 1999 · medium)

The number of real solutions of 

$${\tan ^{ - 1}}\,\,\sqrt {x\left( {x + 1} \right)}  + {\sin ^{ - 1}}\,\,\sqrt {{x^2} + x + 1}  = \pi /2$$ is

A. zero
B. one
C. two
D. infinite

**Answer:** C

---

### Q120. (JEE ADVANCED 1994 · medium)

If we consider only the principle values of the inverse trigonometric functions then the value of 

$$\tan \left( {{{\cos }^{ - 1}}{1 \over {5\sqrt 2 }} - {{\sin }^{ - 1}}{4 \over {\sqrt {17} }}} \right)$$ is

A. $${{\sqrt {29} } \over 3}$$
B. $${{29} \over 3}$$
C. $${{\sqrt 3 } \over {29}}$$
D. $${3 \over {29}}$$

**Answer:** D

---

### Q121. (JEE ADVANCED 1989 · hard)

The greater of the two angles $$A = 2{\tan ^{ - 1}}\left( {2\sqrt 2  - 1} \right)$$ and $$B = 3{\sin ^{ - 1}}\left( {1/3} \right) + {\sin ^{ - 1}}\left( {3/5} \right)$$ is ________ .


**Answer:** $$A$$

---

### Q122. (JEE ADVANCED 1986 · easy)

The principal value of $${\sin ^{ - 1}}\left( {\sin {{2\pi } \over 3}} \right)$$  is

A. $${ - {{2\pi } \over 3}}$$
B. $${{{2\pi } \over 3}}$$
C. $${{{4\pi } \over 3}}$$
D. none

**Answer:** D

<details><summary>Solution</summary>

To determine the principal value of $$\sin^{-1}\left(\sin\left(\frac{2\pi}{3}\right)\right)$$, we need to understand the properties of the inverse sine function, also known as the arcsine function.

The sine function, $$\sin(x)$$, is periodic with period $$2\pi$$, meaning that for any integer $$k$$, we have:

$$\sin(x) = \sin(x + 2k\pi)$$.

The inverse sine function, $$\sin^{-1}(x)$$, has a restricted domain, typically taken as:

$$-\frac{\pi}{2} \leq y \leq \frac{\pi}{2}$$,

where $$y = \sin^{-1}(x)$$.

Given the expression inside the inverse sine function:

$$\sin\left(\frac{2\pi}{3}\right)$$,

we know:

$$\sin\left(\frac{2\pi}{3}\right) = \sin\left(\pi - \frac{\pi}{3}\right) = \sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$$.

Now, we want to find the principal value of $$\sin^{-1}\left(\sin\left(\frac{2\pi}{3}\right)\right)$$.

Let:

$$x = \frac{2\pi}{3}$$,

so:

$$\sin\left(\frac{2\pi}{3}\right) = \sin(x) = \frac{\sqrt{3}}{2}$$.

To find the principal value, we need to find an angle $$y$$ within the range $$-\frac{\pi}{2} \leq y \leq \frac{\pi}{2}$$ such that $$\sin(y) = \frac{\sqrt{3}}{2}$$.

The principal value that satisfies this condition is:

$$y = \sin^{-1}\left(\frac{\sqrt{3}}{2}\right)$$.

Given the range of the inverse sine function, the corresponding angle is:

$$y = \frac{\pi}{3}$$.

Now, we need to match this value with one of the given options. Since there is no option for $$\frac{\pi}{3}$$ directly, but recalling the properties of the sine function and the range, and knowing that $$\frac{2\pi}{3}$$ is not within the range of the principal values, we need to reconsider equivalent values.

None of the given options match exactly the principal value we calculated, which is $$\frac{\pi}{3}$$. Therefore, the correct answer is:

Option D: none

</details>

---

### Q123. (JEE ADVANCED 1984 · medium)

The numerical value of $$\tan \left\{ {2{{\tan }^{ - 1}}\left( {{1 \over 5}} \right) - {\pi  \over 4}} \right\}$$  is equal to __________


**Answer:** $$ - {7 \over {17}}$$ 

---

### Q124. (JEE ADVANCED 1983 · medium)

Find all the solution of $$4$$ $${\cos ^2}x\sin x - 2{\sin ^2}x = 3\sin x$$


**Answer:** $$x = n\pi ,\,n\pi  + {\left( { - 1} \right)^n}{\pi  \over {10}},n\pi  + {\left( { - 1} \right)^n}\left( {{{ - 3\pi } \over {10}}} \right)$$ 

---

### Q125. (JEE ADVANCED 1983 · easy)

The value of $$\tan \left[ {{{\cos }^{ - 1}}\left( {{4 \over 5}} \right) + {{\tan }^{ - 1}}\left( {{2 \over 3}} \right)} \right]$$ is

A. $${{6 \over 17}}$$
B. $${{7 \over 16}}$$
C. $${{16 \over 7}}$$
D. none

**Answer:** D

---

### Q126. (JEE ADVANCED 1981 · easy)

Find the value of : $$\cos \left( {2{{\cos }^{ - 1}}x + {{\sin }^{ - 1}}x} \right)$$ at $$x = {1 \over 5}$$, where 

$$0 \le {\cos ^{ - 1}}x \le \pi $$ and $$ - \pi /2 \le {\sin ^{ - 1}}x \le \pi /2$$.


**Answer:** $${{ - 2\sqrt 6 } \over 5}$$ 

---

### Q127. (JEE ADVANCED 1981 · medium)

Let $$a, b, c$$ be positive real numbers Let 

$$\theta  = {\tan ^{ - 1}}\sqrt {{{a\left( {a + b + c} \right)} \over {bc}}}  + {\tan ^{ - 1}}\sqrt {{{b\left( {a + b + c} \right)} \over {ca}}} $$ $$ + {\,\,\tan ^{ - 1}}\sqrt {{{c\left( {a + b + c} \right)} \over {ab}}} $$
Then $$\tan \theta  = $$ ____________


**Answer:** $$0$$

---

# Vectors — Previous-Year Questions

_397 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

Let $\overrightarrow{\mathrm{a}}=4 \hat{i}-\hat{j}+3 \hat{k}, \overrightarrow{\mathrm{~b}}=10 \hat{i}+2 \hat{j}-\hat{k}$ and a vector $\overrightarrow{\mathrm{c}}$ be such that $2(\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}})+3(\overrightarrow{\mathrm{~b}} \times \overrightarrow{\mathrm{c}})=\overrightarrow{0}$.

If $\overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{c}}=15$, then $\overrightarrow{\mathrm{c}} \cdot(\hat{i}+\hat{j}-3 \hat{k})$ is equal to :

A. -6
B. -5
C. -4
D. -3

**Answer:** B

<details><summary>Solution</summary>

The unknown vector $\overrightarrow{\boldsymbol{c}}$ is represented in 3D: $\overrightarrow{\boldsymbol{c}}=\boldsymbol{x} \hat{\boldsymbol{i}}+\boldsymbol{y} \hat{\boldsymbol{j}}+z \hat{\boldsymbol{k}}$

Cross product of 2 vectors $\overrightarrow{\boldsymbol{a}}$ and $\overrightarrow{\boldsymbol{b}}$ :

$$ (\overrightarrow{\boldsymbol{a}} \times \overrightarrow{\boldsymbol{b}})=\left|\begin{array}{l|r|r} \hat{\boldsymbol{i}} & \hat{\boldsymbol{j}} & \hat{\boldsymbol{k}}  \tag{i}\\ 4 & -1 & 3 \\ 10 & 2 & -1 \end{array}\right|=-5 \hat{\boldsymbol{i}}+34 \hat{j}+18 \hat{\boldsymbol{k}} \ldots . . (i)$$

Cross product of 2 vectors $\overrightarrow{\boldsymbol{b}}$ and $\overrightarrow{\boldsymbol{c}}$ :

$$ (\overrightarrow{\boldsymbol{b}} \times \overrightarrow{\boldsymbol{c}})=\left|\begin{array}{l|l|r} \hat{i} & \hat{j} & \hat{k} \\ 10 & 2 & -1 \\ \boldsymbol{x} & \boldsymbol{y} & \boldsymbol{z} \end{array}\right|=(2 z+y) \hat{\boldsymbol{i}}-(10 z+\boldsymbol{x}) \hat{\boldsymbol{j}}+(10 \boldsymbol{y}-2 \boldsymbol{x}) \hat{\boldsymbol{k}} \ldots \ldots(\boldsymbol{i} \boldsymbol{i}) $$

We know, $2(\boldsymbol{a} \times \boldsymbol{b})+3(\boldsymbol{b} \times \boldsymbol{c})=0$

$\Rightarrow 2(-5 \hat{\boldsymbol{i}}+34 \hat{\boldsymbol{j}}+18 \hat{\boldsymbol{k}})+3\{(2 \boldsymbol{z}+\boldsymbol{y}) \hat{\boldsymbol{i}}-(10 \boldsymbol{z}+x) \hat{\boldsymbol{j}}+(10 \boldsymbol{y}-2 x) \hat{\boldsymbol{k}}\}=0$

$$\Rightarrow $$ $(6 z+3 y-10) \hat{i}+(68-30 z-3 x) j+(36+30 y-6 x) \hat{k}=0$

As individual vector components of a null vector are zero.

$\begin{aligned} \boldsymbol{x}-5 \boldsymbol{y} & =6 \ldots . \boldsymbol{P}_1 \\ \boldsymbol{y}+2 \boldsymbol{z} & =\frac{10}{3} \ldots . . \boldsymbol{P}_2 \\ 10 \boldsymbol{z}+\boldsymbol{x} & =\frac{68}{3} \ldots . \boldsymbol{P}_3\end{aligned}$

$(\vec{a}) \cdot(\vec{c})=15 \Rightarrow(4 \hat{i}-\hat{j}+3 \hat{k}) \cdot(x \hat{i}+y \hat{j}+z \hat{k})=4 x-y+3 z=15 \ldots \ldots(i v)$

Equation set $(i i i)$ is mathematically constructed to form a linear combination of 2 planes $\boldsymbol{P}_1$ and $\boldsymbol{P}_2$ generating the $3^{\text {rd }}$ plane $\boldsymbol{P}_3$ :

$$ \boldsymbol{x}-5 \boldsymbol{y}+(\boldsymbol{\lambda}) \cdot(\boldsymbol{y}+2 \boldsymbol{z})=\frac{68}{3} \Rightarrow \boldsymbol{\lambda}=5 \Rightarrow \boldsymbol{P}_1+5 \boldsymbol{P}_2=\boldsymbol{P}_3 \ldots \ldots(\boldsymbol{v}) $$

Equation ( $\boldsymbol{v}$ ) is conclusive in generating a family of planes $\left\{\boldsymbol{P}_1, \boldsymbol{P}_2, \boldsymbol{P}_3\right\}$ indicating infinite solutions for the system equation (iii)

We need an auxiliary equation provided through (iv) to render an unique solution for the vector $\vec{c}$ :

$\left[\begin{array}{rlrr}x-5 y & =6 & \ldots . & P_1 \\ y+2 z & =\frac{10}{3} & \ldots . & P_2 \\ 4 x-y+3 z & =15 & \ldots . & P_4\end{array}\right] \ldots .(v i)$

Equation (vi) can be solved using Determinants and Cramer's rule :

$$ \boldsymbol{\Delta}=\left|\begin{array}{r|r|r} 1 & -5 & 0  \tag{vii}\\ 0 & 1 & 2 \\ 4 & -1 & 3 \end{array}\right| \quad \leftarrow \quad \boldsymbol{R}_3=\boldsymbol{R}_3-4 \boldsymbol{R}_1=\left|\begin{array}{r|r|r} 1 & -5 & 0 \\ 0 & 1 & 2 \\ 0 & 19 & 3 \end{array}\right|=-35 \quad \ldots . . (vii)$$

$\Delta_x=\left|\begin{array}{|l|r|l|}6 & -5 & 0 \\ \frac{10}{3} & 1 & 2 \\ 15 & -1 & 3\end{array}\right|$

$\begin{aligned} & \boldsymbol{R}_1=\boldsymbol{R}_1+5 \boldsymbol{R}_2 \\ & \boldsymbol{R}_3=\boldsymbol{R}_3+\boldsymbol{R}_2\end{aligned}$

$=\left|\begin{array}{|c|c|c|}\frac{68}{3} & 0 & 10 \\ \frac{10}{3} & 1 & 2 \\ \frac{55}{3} & 0 & 5\end{array}\right|$

$C_1 \leftrightarrows C_2$

$=-\left|\begin{array}{l|l}0 & \frac{68}{3} \\ 1 & \frac{10}{3} \\ 0 & \frac{10}{3} \\ \frac{55}{3}\end{array}\right|=\left(\frac{68}{3}\right) \cdot(5)-\left(\frac{55}{3}\right) \cdot(10)=-70 \ldots \ldots(v i i i)$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mou3cndl/5ce820e5-7ef0-44fb-8ab1-91085b10339c/37549490-494f-11f1-abae-354422ebc5ce/file-6y3zli1mou3cndm.png)

Equations $(\boldsymbol{v i i}),(\boldsymbol{v i i i}),(\boldsymbol{i x})$ and $(\boldsymbol{x})$ provides the solution to system equation $(\boldsymbol{v i})$ from Cramer's rule :

$\left[\begin{array}{l}x=\frac{\Delta_x}{\Delta}=\frac{70}{35}= \\ y=\frac{\Delta_y}{\Delta}=-\frac{28}{35}=-\frac{4}{5} \\ z=\frac{\Delta_z}{\Delta}=\frac{217}{(3) \cdot(35)}=\frac{31}{15}\end{array}\right]$

$\Rightarrow \overrightarrow{\boldsymbol{c}}=(2) \hat{\boldsymbol{i}}-\left(\frac{4}{5}\right) \hat{\boldsymbol{j}}+\left(\frac{31}{15}\right) \hat{\boldsymbol{k}}$

$\begin{aligned} & \therefore(\overrightarrow{\boldsymbol{c}}) \cdot(\hat{\boldsymbol{i}}+\hat{j}-3 \hat{\boldsymbol{k}}) \\ & =\left\{(2) \hat{i}-\left(\frac{4}{5}\right) \hat{j}+\left(\frac{31}{15}\right) \hat{k}\right\} \cdot(\hat{\boldsymbol{i}}+\hat{j}-3 \hat{\boldsymbol{k}}) \\ & =2-\frac{4}{5}-\frac{31}{5}\end{aligned}$

$=-\frac{4+31-10}{5} =-5$

</details>

---

### Q2. (JEE MAIN 2026 · easy)

Let $\overrightarrow{\mathrm{a}}=2 \hat{i}+3 \hat{j}+3 \hat{k}$ and $\overrightarrow{\mathrm{b}}=6 \hat{i}+3 \hat{j}+3 \hat{k}$. Then the square of the area of the triangle with adjacent sides determined by the vectors $(2 \vec{a}+3 \vec{b})$ and $(\vec{a}-\vec{b})$ is :

A. 450
B. 900
C. 1800
D. 2400

**Answer:** C

<details><summary>Solution</summary>

Given

$$ \vec{a} = 2\hat{i} + 3\hat{j} + 3\hat{k}, \qquad \vec{b} = 6\hat{i} + 3\hat{j} + 3\hat{k} $$

We need the square of the area of the triangle whose adjacent sides are

$$ 2\vec{a} + 3\vec{b} \quad \text{and} \quad \vec{a} - \vec{b} $$

For two adjacent sides $\vec{u}$ and $\vec{v}$, area of triangle is

$$ \frac{1}{2} |\vec{u} \times \vec{v}| $$

So, square of the area is

$$ \left( \frac{1}{2} |\vec{u} \times \vec{v}| \right)^2 = \frac{1}{4} |\vec{u} \times \vec{v}|^2 $$

Let

$$ \vec{u} = 2\vec{a} + 3\vec{b}, \qquad \vec{v} = \vec{a} - \vec{b} $$

First find $\vec{u}$:

$$ 2\vec{a} = 2(2\hat{i}+3\hat{j}+3\hat{k}) = 4\hat{i}+6\hat{j}+6\hat{k} $$

$$ 3\vec{b} = 3(6\hat{i}+3\hat{j}+3\hat{k}) = 18\hat{i}+9\hat{j}+9\hat{k} $$

Therefore,

$$ \vec{u} = 2\vec{a}+3\vec{b} = 22\hat{i}+15\hat{j}+15\hat{k} $$

Now find $\vec{v}$:

$$ \vec{v} = \vec{a}-\vec{b} = (2-6)\hat{i} + (3-3)\hat{j} + (3-3)\hat{k} = -4\hat{i} $$

Now compute $\vec{u} \times \vec{v}$:

$$ \vec{u} \times \vec{v} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 22 & 15 & 15 \\ -4 & 0 & 0 \end{vmatrix} $$

Expanding,

$$ \vec{u} \times \vec{v} = \hat{i}(15\cdot 0 - 15\cdot 0) - \hat{j}(22\cdot 0 - 15\cdot (-4)) + \hat{k}(22\cdot 0 - 15\cdot (-4)) $$

$$ = 0\hat{i} - 60\hat{j} + 60\hat{k} $$

So,

$$ |\vec{u} \times \vec{v}|^2 = 0^2 + (-60)^2 + 60^2 = 3600 + 3600 = 7200 $$

Hence square of the area of the triangle is

$$ \frac{1}{4} \times 7200 = 1800 $$

Therefore, the correct answer is

$$ \boxed{1800} $$

So, Option C is correct.

</details>

---

### Q3. (JEE MAIN 2026 · easy)

Let $O$ be the origin, $\overrightarrow{O P}=\vec{a}$ and $\overrightarrow{O Q}=\vec{b}$. If $R$ is the point on $\overrightarrow{O P}$ such that $\overrightarrow{O P}=5 \overrightarrow{O R}$, and $M$ is the point such that $\overrightarrow{O Q}=5 \overrightarrow{R M}$, then $\overrightarrow{P M}$ is equal to :

A. $\frac{1}{5}(\vec{a}-4 \vec{b})$
B. $\frac{1}{5}(\vec{b}-4 \vec{a})$
C. $\frac{1}{5}(-\vec{a}+4 \vec{b})$
D. $\frac{1}{5}(-\vec{b}+4 \vec{a})$

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} & \overrightarrow{\mathrm{OR}}=\frac{\overrightarrow{\mathrm{OP}}}{5}=\frac{\overrightarrow{\mathrm{a}}}{5} \\ & \overrightarrow{\mathrm{RM}}=\frac{\overrightarrow{\mathrm{OQ}}}{5}=\frac{\overrightarrow{\mathrm{b}}}{5} \\ & \overrightarrow{\mathrm{OM}}-\overrightarrow{\mathrm{OR}}=\frac{\overrightarrow{\mathrm{b}}}{5} \\ & \overrightarrow{\mathrm{OM}}=\frac{\overrightarrow{\mathrm{a}}+\overline{\mathrm{b}}}{5} \\ & \overrightarrow{\mathrm{PM}}=\overrightarrow{\mathrm{OM}}-\overrightarrow{\mathrm{OP}} \\ & \frac{\overrightarrow{\mathrm{a}}+\overrightarrow{\mathrm{b}}}{5}-\overrightarrow{\mathrm{a}} \\ & =\frac{\overrightarrow{\mathrm{b}}-4 \overrightarrow{\mathrm{a}}}{5}\end{aligned}$

</details>

---

### Q4. (JEE MAIN 2026 · medium)

Let $\vec{a}=\sqrt{7} \hat{i}+\hat{j}-\hat{k}$ and $\vec{b}=\hat{j}+2 \hat{k}$. If $\vec{r}$ is a vector such that $\vec{r} \times \vec{a}+\vec{a} \times \vec{b}=\overrightarrow{0}$ and $\vec{r} \cdot \vec{a}=0$, then $|3 \vec{r}|^2$ is equal to:

A. 44
B. 54
C. 86
D. 132

**Answer:** A

<details><summary>Solution</summary>

Given  

$$ \vec{a}=\sqrt{7}\,\hat{i}+\hat{j}-\hat{k}, \qquad \vec{b}=\hat{j}+2\hat{k} $$

and  

$$ \vec{r}\times \vec{a}+\vec{a}\times \vec{b}=\vec{0}, \qquad \vec{r}\cdot \vec{a}=0 $$

We have to find $|3\vec{r}|^2$.

From

$$ \vec{r}\times \vec{a}+\vec{a}\times \vec{b}=\vec{0} $$

note that

$$ \vec{a}\times \vec{b}=-(\vec{b}\times \vec{a}) $$

So,

$$ \vec{r}\times \vec{a}=\vec{b}\times \vec{a} $$

Hence,

$$ (\vec{r}-\vec{b})\times \vec{a}=0 $$

This means $\vec{r}-\vec{b}$ is parallel to $\vec{a}$. Therefore,

$$ \vec{r}=\vec{b}+\lambda \vec{a} $$

for some scalar $\lambda$.

Now use the condition

$$ \vec{r}\cdot \vec{a}=0 $$

Substitute $\vec{r}=\vec{b}+\lambda \vec{a}$:

$$ (\vec{b}+\lambda \vec{a})\cdot \vec{a}=0 $$

So,

$$ \vec{b}\cdot \vec{a}+\lambda (\vec{a}\cdot \vec{a})=0 $$

Now calculate these dot products.

1. Find $\vec{b}\cdot \vec{a}$

$$ \vec{b}=(0,1,2), \qquad \vec{a}=(\sqrt{7},1,-1) $$

Thus,

$$ \vec{b}\cdot \vec{a}=0\cdot \sqrt{7}+1\cdot 1+2\cdot(-1)=1-2=-1 $$

2. Find $\vec{a}\cdot \vec{a}$

$$ \vec{a}\cdot \vec{a}=(\sqrt{7})^2+1^2+(-1)^2=7+1+1=9 $$

Therefore,

$$ -1+9\lambda=0 $$

So,

$$ \lambda=\frac{1}{9} $$

Hence,

$$ \vec{r}=\vec{b}+\frac{1}{9}\vec{a} $$

Now find $|\vec{r}|^2$.

Using

$$ \vec{r}=\vec{b}+\frac{1}{9}\vec{a} $$

we get

$$ |\vec{r}|^2=\left|\vec{b}+\frac{1}{9}\vec{a}\right|^2 $$

Expand:

$$ |\vec{r}|^2=|\vec{b}|^2+\frac{1}{81}|\vec{a}|^2+\frac{2}{9}(\vec{a}\cdot \vec{b}) $$

Now,

$$ |\vec{b}|^2=0^2+1^2+2^2=5 $$

$$ |\vec{a}|^2=9 $$

$$ \vec{a}\cdot \vec{b}=-1 $$

So,

$$ |\vec{r}|^2=5+\frac{9}{81}+\frac{2}{9}(-1) $$

$$ =5+\frac{1}{9}-\frac{2}{9} =5-\frac{1}{9} =\frac{44}{9} $$

Therefore,

$$ |3\vec{r}|^2=9|\vec{r}|^2=9\cdot \frac{44}{9}=44 $$

So the correct answer is:

$$ \boxed{44} $$

Hence, **Option A**.

</details>

---

### Q5. (JEE MAIN 2026 · medium)

Let $\hat{u}$ and $\hat{v}$ be unit vectors inclined at an acute angle such that $|\hat{u} \times \hat{v}|=\frac{\sqrt{3}}{2}$. If $\overrightarrow{\mathrm{A}}=\lambda \hat{u}+\hat{v}+(\hat{u} \times \hat{v})$, then $\lambda$ is equal to:

A. $$ \frac{4}{3}(\overrightarrow{\mathrm{~A}} \cdot \hat{u})-\frac{2}{3}(\overrightarrow{\mathrm{~A}} \cdot \hat{v}) $$
B. $$ \frac{2}{3}(\overrightarrow{\mathrm{~A}} \cdot \hat{u})-\frac{1}{3}(\overrightarrow{\mathrm{~A}} \cdot \hat{v}) $$
C. $$ \frac{4}{3}(\overrightarrow{\mathrm{~A}} \cdot \hat{u})+\frac{2}{3}(\overrightarrow{\mathrm{~A}} \cdot \hat{v}) $$
D. $$ (\overrightarrow{\mathrm{A}} \cdot \hat{u})-\frac{1}{2}(\overrightarrow{\mathrm{~A}} \cdot \hat{v}) $$

**Answer:** A

<details><summary>Solution</summary>

Since $\hat{u}$ and $\hat{v}$ are unit vectors,

$$ |\hat{u}\times \hat{v}|=|\hat{u}||\hat{v}|\sin\theta=\sin\theta $$

Given

$$ |\hat{u}\times \hat{v}|=\frac{\sqrt{3}}{2} $$

So,

$$ \sin\theta=\frac{\sqrt{3}}{2} $$

The angle is acute, hence

$$ \theta=60^\circ \quad \Rightarrow \quad \hat{u}\cdot \hat{v}=\cos 60^\circ=\frac{1}{2} $$

Now,

$$ \vec A=\lambda \hat{u}+\hat{v}+(\hat{u}\times \hat{v}) $$

We take dot product with $\hat{u}$:

$$ \vec A\cdot \hat{u} = \lambda (\hat{u}\cdot \hat{u})+(\hat{v}\cdot \hat{u})+(\hat{u}\times \hat{v})\cdot \hat{u} $$

Now,

$$ \hat{u}\cdot \hat{u}=1,\qquad \hat{v}\cdot \hat{u}=\frac{1}{2},\qquad (\hat{u}\times \hat{v})\cdot \hat{u}=0 $$

Therefore,

$$ \vec A\cdot \hat{u}=\lambda+\frac{1}{2} $$

So,

$$ \lambda=\vec A\cdot \hat{u}-\frac{1}{2} \qquad \text{(1)} $$

Now take dot product with $\hat{v}$:

$$ \vec A\cdot \hat{v} = \lambda (\hat{u}\cdot \hat{v})+(\hat{v}\cdot \hat{v})+(\hat{u}\times \hat{v})\cdot \hat{v} $$

Using

$$ \hat{u}\cdot \hat{v}=\frac{1}{2},\qquad \hat{v}\cdot \hat{v}=1,\qquad (\hat{u}\times \hat{v})\cdot \hat{v}=0 $$

we get

$$ \vec A\cdot \hat{v}=\frac{\lambda}{2}+1 $$

Hence,

$$ \frac{\lambda}{2}=\vec A\cdot \hat{v}-1 \quad \Rightarrow \quad \lambda=2(\vec A\cdot \hat{v})-2 \qquad \text{(2)} $$

Now let

$$ x=\vec A\cdot \hat{u}, \qquad y=\vec A\cdot \hat{v} $$

Then from above,

$$ x=\lambda+\frac{1}{2} \quad \text{and} \quad y=\frac{\lambda}{2}+1 $$

From the first,

$$ \lambda=x-\frac{1}{2} $$

Also,

$$ x-2y=\left(\lambda+\frac{1}{2}\right)-2\left(\frac{\lambda}{2}+1\right) =\lambda+\frac{1}{2}-\lambda-2=-\frac{3}{2} $$

So we form $\lambda$ as a linear combination of $x$ and $y$.

Check Option A:

$$ \frac{4}{3}x-\frac{2}{3}y = \frac{4}{3}\left(\lambda+\frac{1}{2}\right)-\frac{2}{3}\left(\frac{\lambda}{2}+1\right) $$

$$ = \frac{4\lambda}{3}+\frac{2}{3}-\frac{\lambda}{3}-\frac{2}{3} = \lambda $$

Hence,

$$ \lambda=\frac{4}{3}(\vec A\cdot \hat{u})-\frac{2}{3}(\vec A\cdot \hat{v}) $$

So the correct option is:

$$ \boxed{\text{Option A}} $$

</details>

---

### Q6. (JEE MAIN 2026 · medium)

Let the vectors $\vec{a} = -\hat{i} + \hat{j} + 3\hat{k}$ and $\vec{b} = \hat{i} + 3\hat{j} + \hat{k}$. For some $\lambda, \mu \in \mathbb{R}$, let $\vec{c} = \lambda \vec{a} + \mu \vec{b}$.

If $\vec{c} \cdot (3\hat{i} - 6\hat{j} + 2\hat{k}) = 10$ and $\vec{c} \cdot (\hat{i} + \hat{j} + \hat{k}) = -2$, then $|\vec{c}|^2$ is equal to :

A. 8
B. 12
C. 14
D. 15

**Answer:** B

<details><summary>Solution</summary>

$$\vec{c}=\lambda \vec{a}+\mu \vec{b}$$

$$\vec{c}=(\mu-\lambda)\hat{i}+(\lambda+3\mu)\hat{j}+(3\lambda+\mu)\hat{k}$$

$$\vec{c}\cdot(3\hat{i}-6\hat{j}+2\hat{k})=10$$

$$3(\mu-\lambda)-6(\lambda+3\mu)+2(3\lambda+\mu)=10$$

$$-3\lambda-13\mu=10 \qquad \ldots (1)$$

$$\vec{c}\cdot(\hat{i}+\hat{j}+\hat{k})=-2$$

$$5\mu+3\lambda=-2 \qquad \ldots (2)$$

Solving (1) & (2)

$$\lambda=1,\ \mu=-1$$

$$\vec{c}=-2\hat{i}-2\hat{j}+2\hat{k}$$

$$|\vec{c}|^2=12$$

</details>

---

### Q7. (JEE MAIN 2026 · medium)

Two adjacent sides of a parallelogram PQRS are given by $\overrightarrow{PQ} = \hat{j} + \hat{k}$ and $\overrightarrow{PS} = \hat{i} - \hat{j}$. If the side PS is rotated about the point P by an acute angle $\alpha$ in the plane of the parallelogram so that it becomes perpendicular to the side PQ, then $\sin^2\left(\frac{5\alpha}{2}\right) - \sin^2\left(\frac{\alpha}{2}\right)$ is equal to:

A. $ \frac{1}{2} $
B. $ \frac{\sqrt{3}}{2} $
C. $ \frac{\sqrt{3}}{4} $
D. $ \frac{2\sqrt{3}}{5} $

**Answer:** B

<details><summary>Solution</summary>

Let angle between $\overrightarrow{PQ}$ & $\overrightarrow{PS}$ is $\theta$

$$\cos \theta = \frac{\overrightarrow{PQ} . \overrightarrow{PS}}{\left|\overrightarrow{PQ}\right|\left|\overrightarrow{PS}\right|}$$

$$\cos \theta = \frac{0-1+0}{\sqrt{2}\sqrt{2}}$$

$$\cos \theta = -\frac{1}{2}$$

$$\theta = \frac{2\pi}{3}$$

$$\alpha = \frac{2\pi}{3} - \frac{\pi}{2} \ \text{So} \ \alpha = \frac{\pi}{6}$$

$$\sin^2 \frac{5\alpha}{2} - \sin^2 \frac{\alpha}{2} = \sin\left(\frac{5\alpha}{2} + \frac{\alpha}{2}\right) \sin\left(\frac{5\alpha}{2} - \frac{\alpha}{2}\right)$$

$$= \sin \frac{6\alpha}{2} \times \sin \frac{4\alpha}{2}$$

$$= \sin 3\alpha \times \sin 2\alpha$$

$$= \sin \frac{\pi}{2} \times \sin \frac{\pi}{3}$$

$$= 1 \times \frac{\sqrt{3}}{2} = \frac{\sqrt{3}}{2}$$

</details>

---

### Q8. (JEE MAIN 2026 · medium)

If $\vec{a}$ and $\vec{b}$ are two vectors such that $|\vec{a}|=2$ and $|\vec{b}|=3$, then the maximum value of $3|(3 \vec{a}+2 \vec{b})|+4|(3 \vec{a}-2 \vec{b})|$ is :

A. 30
B. 36
C. 60
D. 72

**Answer:** C

<details><summary>Solution</summary>

$\begin{aligned} & \mathrm{E}=3 \sqrt{9 a^2+4 b^2+12 \vec{a} \cdot \vec{b}}+4 \sqrt{9 a^2+4 b^2-12 \vec{a} \cdot \vec{b}} \\ & =3 \sqrt{36+36+12 \times 6 \cos \theta}+4 \sqrt{36+36-72 \cos \theta} \\ & =3 \sqrt{72+72 \cos \theta}+4 \sqrt{72-72 \cos \theta} \\ & =18 \sqrt{2} \sqrt{1+\cos \theta}+24 \sqrt{2} \sqrt{1-\cos \theta} \\ & =18 \sqrt{2} \sqrt{2} \cos \frac{\theta}{2}+24 \sqrt{2}\left(\sqrt{2} \sin \frac{\theta}{2}\right) \\ & =36\left(\cos \frac{\theta}{2}\right)+48 \sin \left(\frac{\theta}{2}\right) \\ & \mathrm{E}_{\max }=\sqrt{(36)^2+(48)^2}=\sqrt{6^4+6^2 \times 8^2}=60\end{aligned}$

</details>

---

### Q9. (JEE MAIN 2026 · medium)

Let P be a point in the plane of the vectors $\overrightarrow{AB}=3\hat{i} + \hat{j} - \hat{k}$ and $\overrightarrow{AC}=\hat{i} - \hat{j} + 3\hat{k}$ such that P is equidistant from the lines AB and AC. If $|\overrightarrow{AP}| = \frac{\sqrt{5}}{2}$, then the area of the triangle ABP is :

A. $ \frac{3}{2} $
B. $ \frac{\sqrt{30}}{4} $
C. $ \frac{\sqrt{26}}{4} $
D. 2

**Answer:** B

<details><summary>Solution</summary>

Point $P$ is equidistant from the lines $A B$ and $A C$. Geometrically, this means point $P$ must lie on the angle bisector of the angle formed by vectors $A B$ and $A C$.

First, we find the unit vectors along $A B$ and $A C$ :

- $|A B|=\sqrt{3^2+1^2+(-1)^2}=\sqrt{11}$

- $|A C|=\sqrt{1^2+(-1)^2+3^2}=\sqrt{11}$

Since the magnitudes are equal, the angle bisector $v$ is simply the sum of the two vectors:

$$ \begin{array}{r} v=A B+A C=(3+1) \hat{i}+(1-1) \hat{j}+(-1+3) \hat{k}=4 \hat{i}+2 \hat{k} \end{array} $$

The vector $A P$ will be in the direction of the unit vector $\hat{v}$ :

$$ \hat{v}=\frac{4 \hat{i}+2 \hat{k}}{\sqrt{4^2+2^2}}=\frac{4 \hat{i}+2 \hat{k}}{\sqrt{20}}=\frac{4 \hat{i}+2 \hat{k}}{2 \sqrt{5}}=\frac{2 \hat{i}+\hat{k}}{\sqrt{5}} $$

Determine Vector $A P$

Given that $|A P|=\frac{\sqrt{5}}{2}$, we can write:

$$ A P=|A P| \hat{v}=\frac{\sqrt{5}}{2}\left(\frac{2 \hat{i}+\hat{k}}{\sqrt{5}}\right)=\frac{1}{2}(2 \hat{i}+\hat{k})=\hat{i}+\frac{1}{2} \hat{k} $$

- Calculate the Area of Triangle $A B P$

The area of a triangle formed by two vectors $A B$ and $A P$ is given by the formula:

$$ \text { Area }=\frac{1}{2}|\overrightarrow{A B} \times \overrightarrow{A P}| $$

First, compute the cross product $A B \times A P$ :

$$ \begin{gathered} \overrightarrow{A B} \times \overrightarrow{A P}=\left|\begin{array}{ccc} \hat{i} & \hat{j} & \hat{k} \\ 3 & 1 & -1 \\ 1 & 0 & \frac{1}{2} \end{array}\right| \\ =\hat{i}\left(\frac{1}{2}-0\right)-\hat{j}\left(\frac{3}{2}-(-1)\right)+\hat{k}(0-1) \\ =\frac{1}{2} \hat{i}-\frac{5}{2} \hat{j}-\hat{k} \\ |\overrightarrow{A B} \times \overrightarrow{A P}|=\sqrt{\left(\frac{1}{2}\right)^2+\left(-\frac{5}{2}\right)^2+(-1)^2}=\sqrt{\frac{1}{4}+\frac{25}{4}+1}=\sqrt{\frac{26}{4}+\frac{4}{4}}=\sqrt{\frac{30}{4}}=\frac{\sqrt{30}}{2} \end{gathered} $$

Finally, the area of the triangle is:

Area $=\frac{1}{2}\left(\frac{\sqrt{30}}{2}\right)=\frac{\sqrt{30}}{4} $

</details>

---

### Q10. (JEE MAIN 2026 · medium)

For three unit vectors $\vec{a}, \vec{b}, \vec{c}$ satisfying

$$ |\vec{a}-\vec{b}|^2+|\vec{b}-\vec{c}|^2+|\vec{c}-\vec{a}|^2=9 \text { and }|2 \vec{a}+k \vec{b}+k \vec{c}|=3 \text {, } $$

the positive value of k is :

A. 4
B. 5
C. 6
D. 3

**Answer:** B

<details><summary>Solution</summary>

Given, $|\vec{a}|=|\vec{b}|=|\vec{c}|=1$

$|\vec{a}-\vec{b}|^2+|\vec{b}-\vec{c}|^2+|\vec{c}-\vec{a}|^2=9$

$$\Rightarrow $$ $|\vec{a}|^2+|\vec{b}|^2-2 \vec{a} \cdot \vec{b}+|\vec{b}|^2+|\vec{c}|^2-2 \vec{b} \cdot \vec{c}+|\vec{c}|^2+|\vec{a}|^2-2 \vec{c} \cdot \vec{a}=9$

$$\Rightarrow $$ $6+2(\vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a})=9 \quad\{|\vec{a}|=|\vec{b}|=|\vec{c}|=1\}$

$$ \vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a}=-\frac{3}{2} $$

also,

$$ |\vec{a}+\vec{b}+\vec{c}|^2=3+2(\vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a}) $$

$=3+2\left(-\frac{3}{2}\right)=3-3=0$

So

$$ \vec{a}+\vec{b}+\vec{c}=0 $$

$$\Rightarrow $$ $\vec{a}+\vec{b}=-\vec{c}$

$$\Rightarrow $$ $|\vec{a}+\vec{b}|^2=|\vec{c}|^2=1$

$$\Rightarrow $$ $|\vec{a}|^2+|\vec{b}|^2+2 \vec{a} \cdot \vec{b}=1$

$$\Rightarrow $$ $1+1+2 \vec{a} \cdot \vec{b}=1$

$$\Rightarrow $$ $$ \vec{a} \cdot \vec{b}=-\frac{1}{2} $$

Similarly,

$$ \vec{b} \cdot \vec{c}=-\frac{1}{2} \quad \text { and } \quad \vec{a} \cdot \vec{c}=-\frac{1}{2} $$

so,

$$ \vec{a} \cdot \vec{b}=\vec{b} \cdot \vec{c}=\vec{c} \cdot \vec{a}=-\frac{1}{2} $$

It is given that

$$ |2 \vec{a}+k \vec{b}+k \vec{c}|=3 $$

$$\Rightarrow $$ $|2 \vec{a}+k \vec{b}+k \vec{c}|^2=9$

$$\Rightarrow $$ $4|\vec{a}|^2+k^2|\vec{b}|^2+k^2|\vec{c}|^2+4 k \vec{a} \cdot \vec{b}+2 k^2 \vec{b} \cdot \vec{c}+4 k \vec{a} \cdot \vec{c}=9$

$$\Rightarrow $$ $4(1)^2+k^2(1)^2+k^2(1)^2+4 k\left(-\frac{1}{2}\right)+2 k^2\left(-\frac{1}{2}\right)+4 k\left(-\frac{1}{2}\right)=9$

$$\Rightarrow $$ $4+2 k^2-2 k-k^2-2 k=9$

$$\Rightarrow $$ $k^2-4 k-5=0$

$$\Rightarrow $$ $(k-5)(k+1)=0$

$$\Rightarrow $$ $k=5,-1$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Let $\vec{a}=2 \hat{\mathrm{i}}-\hat{\mathrm{j}}-\hat{\mathrm{k}}, \vec{b}=\hat{\mathrm{i}}+3 \hat{\mathrm{j}}-\hat{\mathrm{k}}$ and $\vec{c}=2 \hat{\mathrm{i}}+\hat{\mathrm{j}}+3 \hat{\mathrm{k}}$. Let $\vec{v}$ be the vector in the plane of the vectors $\vec{a}$ and $\vec{b}$, such that the length of its projection on the vector $\vec{c}$ is $\frac{1}{\sqrt{14}}$. Then $|\vec{v}|$ is equal to

A. $\frac{\sqrt{35}}{2}$
B. 13
C. $\frac{\sqrt{21}}{2}$
D. 7

**Answer:** A

<details><summary>Solution</summary>

Given

$$ a=2 \hat{i}-\hat{j}-\hat{k}, b=\hat{i}+3 \hat{j}-\hat{k}, \text { and } c=2 \hat{i}+\hat{j}+3 \hat{k} . $$

$v$ is in the plane of vectors $a$ and $b$,

$$ \text { so } v=a+\lambda b=(2+\lambda) \hat{i}+(-1+3 \lambda) \hat{j}+(-1-\lambda) \hat{k} \text {. } $$

It is given that length of projection of $v$ on $c$ is $\frac{1}{\sqrt{14}}$.

$$ \begin{aligned} & \left|\frac{v \cdot c}{|c|}\right|=\frac{1}{\sqrt{14}} \\ & |v \cdot c|=\frac{1}{\sqrt{14}} \times|c| \end{aligned} $$

$$ \begin{aligned} &\begin{aligned} & \quad=\frac{1}{\sqrt{14}} \times \sqrt{(2)^2+(1)^2+(3)^2} \\ & \quad=\frac{1}{\sqrt{14}} \times \sqrt{14}=1 . \\ & |((2+\lambda) \hat{i}+(-1+3 \lambda) \hat{j}+(-1-\lambda) \hat{k}) \cdot(2 \hat{i}+\hat{j}+3 \hat{k})|=1, \\ & |4+2 \lambda-1+3 \lambda-3-3 \lambda|=1, \\ & |2 \lambda|=1 \Longrightarrow \lambda= \pm \frac{1}{2} \Longrightarrow \lambda^2=\frac{1}{4} . \\ & |v|^2=|a+\lambda b|^2, \\ & |v|^2=|a|^2+\lambda^2|b|^2+2 \lambda(a \cdot b) .\{a \cdot b=0\} \\ & =6+11 \lambda^2+0 . \\ & |v|=\sqrt{6+11 \lambda^2} . \end{aligned}\\ &\text { Put value } \lambda^2=\frac{1}{4} \text { : }\\ &\begin{aligned} & |v|=\sqrt{6+\frac{11}{4}}, \\ & |v|=\sqrt{\frac{24+11}{4}}, \\ & |v|=\sqrt{\frac{35}{4}} \\ & |v|=\frac{\sqrt{35}}{2}  \end{aligned} \end{aligned} $$

</details>

---

### Q12. (JEE MAIN 2026 · medium)

Let $\vec{a}=2 \hat{\mathrm{i}}-5 \hat{\mathrm{j}}+5 \hat{\mathrm{k}}$ and $\vec{b}=\hat{\mathrm{i}}-\hat{\mathrm{j}}+3 \hat{\mathrm{k}}$. If $\vec{c}$ is a vector such that $2(\vec{a} \times \vec{c})+3(\vec{b} \times \vec{c})=\overrightarrow{0}$ and $(\vec{a}-\vec{b}) \cdot \vec{c}=-97$, then $|\vec{c} \times \hat{\mathrm{k}}|^2$ is equal to

A. 193
B. 205
C. 218
D. 233

**Answer:** C

<details><summary>Solution</summary>

Given

$$ \begin{gathered} \vec{a}=2 \hat{i}-5 \hat{j}+5 \hat{k}, \quad \vec{b}=\hat{i}-\hat{j}+3 \hat{k} \\ a(\vec{a} \times \vec{c})+3(\vec{b} \times \vec{c})=0 \\ 2 \vec{a} \times \vec{c}+3 \vec{b} \times \vec{c}=0 \\ (2 \vec{a}+3 \vec{b}) \times \vec{c}=0 \end{gathered} $$

This means $2 \vec{a}+3 \vec{b}$ and $\vec{c}$ are parallel.

$$ \Rightarrow \vec{c}=\lambda(2 \vec{a}+3 \vec{b}) $$

$$ \vec{c}=\lambda[2(2 \hat{i}-5 \hat{j}+5 \hat{k})+3(\hat{i}-\hat{j}+3 \hat{k})] $$

$$ \vec{c}=\lambda(7 \hat{i}-13 \hat{j}+19 \hat{k}) $$

Given

$$ (\vec{a}-\vec{b}) \cdot \vec{c}=-97 $$

$$ \begin{gathered} \vec{a}-\vec{b}=(2 \hat{i}-5 \hat{j}+5 \hat{k})-(\hat{i}-\hat{j}+3 \hat{k}) \\ =\hat{i}-4 \hat{j}+2 \hat{k} \end{gathered} $$

Put in equation:

$$ \begin{gathered} (\hat{i}-4 \hat{j}+2 \hat{k}) \cdot \lambda(7 \hat{i}-13 \hat{j}+19 \hat{k})=-97 \\ \lambda(7+52+38)=-97 \\ \lambda(97)=-97 \Rightarrow \lambda=-1 \\ \vec{c}=-1(7 \hat{i}-13 \hat{j}+19 \hat{k}) \\ \vec{c}=-7 \hat{i}+13 \hat{j}-19 \hat{k} \\ \vec{c} \times \hat{k}=\left|\begin{array}{ccc} \hat{i} & \hat{j} & \hat{k} \\ -7 & 13 & -19 \\ 0 & 0 & 1 \end{array}\right| \\ =\hat{i}(13)-\hat{j}(-7)+\hat{k}(0) \\ =13 \hat{i}+7 \hat{j} \\ |\vec{c} \times \hat{k}|^2=13^2+7^2=169+49=218 \end{gathered} $$

</details>

---

### Q13. (JEE MAIN 2026 · medium)

Let $\vec{a}=2 \hat{\mathrm{i}}+\hat{\mathrm{j}}-2 \hat{\mathrm{k}}, \vec{b}=\hat{\mathrm{i}}+\hat{\mathrm{j}}$ and $\vec{c}=\vec{a} \times \vec{b}$. Let $\vec{d}$ be a vector such that $|\vec{d}-\vec{a}|=\sqrt{11},|\vec{c} \times \vec{d}|=3$ and the angle between $\vec{c}$ and $\vec{d}$ is $\frac{\pi}{4}$. Then $\vec{a} \cdot \vec{d}$ is equal to

A. 0
B. 1
C. 3
D. 11

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} & \vec{a}=2 \hat{i}+\hat{j}-2 \hat{k}, \vec{b}=\hat{i}-\hat{j} \\ & |\vec{a}|=\sqrt{4+1+4}=3,|\vec{b}|=\sqrt{1+1}=\sqrt{2} \end{aligned}\\ &\text { It is given that } \vec{c}=\vec{a} \times \vec{b}\\ &\begin{gathered} \vec{c}=\left|\begin{array}{ccc} \hat{i} & \hat{j} & \hat{k} \\ 2 & 1 & -2 \\ 1 & -1 & 0 \end{array}\right| \\ \vec{c}=\hat{i}(0+2)-\hat{j}(0+2)+\hat{k}(-2-1) \\ \vec{c}=2 \hat{i}-2 \hat{j}-3 \hat{k} \end{gathered} \end{aligned} $$

$$ \begin{aligned} &|\vec{c}|=\sqrt{4+4+1}=\sqrt{9}=3\\ &\text { It is given that }|\vec{c} \times \vec{d}|=3 \& \text { angle between } \vec{c} \& \vec{d} \text { is } \pi / 4\\ &\begin{gathered} |\vec{c}||\vec{d}| \sin \frac{\pi}{4}=3 \\ 3|\vec{d}| \times \frac{1}{\sqrt{2}}=3 \Rightarrow|\vec{d}|=\sqrt{2} \\ |\vec{d}-\vec{a}|=\sqrt{11}(\text { given }) \\ |\vec{d}-\vec{a}|^2=11 \\ |\vec{d}|^2+|\vec{a}|^2-2 \vec{d} \cdot \vec{a}=11 \\ 2+9-2 \vec{d} \cdot \vec{a}=11 \text { use }|\vec{a}|=3 \\ 11-2 \vec{d} \cdot \vec{a}=11 \\ -2 \vec{d} \cdot \vec{a}=0 \\ \vec{d} \cdot \vec{a}=0 \end{gathered} \end{aligned} $$

</details>

---

### Q14. (JEE MAIN 2026 · hard)

Let the lines $\mathrm{L}_1: \vec{r}=\hat{\mathrm{i}}+2 \hat{\mathrm{j}}+3 \hat{\mathrm{k}}+\lambda(2 \hat{\mathrm{i}}+3 \hat{\mathrm{j}}+4 \hat{\mathrm{k}}), \lambda \in \mathbb{R}$ and $\mathrm{L}_2: \vec{r}=(4 \hat{\mathrm{i}}+\hat{\mathrm{j}})+\mu(5 \hat{\mathrm{i}}+2 \hat{\mathrm{j}}+\hat{\mathrm{k}}), \mu \in \mathbb{R}$, intersect at the point R . Let P and Q be the points lying on lines $L_1$ and $L_2$, respectively, such that $|\overrightarrow{\mathrm{PR}}|=\sqrt{29}$ and $|\overrightarrow{\mathrm{PQ}}|=\sqrt{\frac{47}{3}}$. If the point P lies in the first octant, then $27(\mathrm{QR})^2$ is equal to

A. 360
B. 348
C. 320
D. 340

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} L_1 & : \vec{r}=\hat{i}+\hat{j}+3 \hat{k}+\lambda(2 \hat{i}+3 \hat{j}+4 \hat{k}) \\ L_2 & : \vec{r}=(4 \hat{i}+\hat{j})+\mu(5 \hat{i}+2 \hat{j}+\hat{k}) \end{aligned} $$

at the intersection point R , position vectors are equal.

$$ (\hat{i}+2 \hat{j}+3 \hat{k})+\lambda(2 \hat{i}+3 \hat{j}+4 \hat{k})=(4 \hat{i}+\hat{j})+\mu(5 \hat{i}+2 \hat{j}+\hat{k}) $$

equating components of $\hat{i}, \hat{j}$ and $\hat{k}$.

$$ \begin{aligned} & 1+2 \lambda=4+5 \mu \Longrightarrow 2 \lambda-5 \mu=3 \text {...... (1) } \\ & 2+3 \lambda=1+2 \mu \Longrightarrow 3 \lambda-2 \mu=-1 \text {.....(2) } \\ & 3+4 \lambda=\mu \Longrightarrow \mu-4 \lambda=3 ...... (3)\\ & \text { eqn (1) } \times 3 \text { - eqn (2) } \times 2 \\ & -15 \mu+4 \mu=9+2 \Longrightarrow-11 \mu=11 \Longrightarrow \mu=-1 \end{aligned} $$

substitute in equation (1)

$$ 2 \lambda-5(-1)=3 \Longrightarrow \lambda=\frac{3-5}{2}=-1 $$

Now, checking equation (3) $(-1)-4(-1)=3=$ R.H.S consistent.

Now finding point R using $\lambda=-1$ in $L_1$

$$ \begin{gathered} \overrightarrow{O R}=(\hat{i}+2 \hat{j}+3 \hat{k})-(2 \hat{i}+3 \hat{j}+4 \hat{k}) \\ \overrightarrow{O R}=-\hat{i}-\hat{i}-\hat{k} \end{gathered} $$

Point P lies on $L_1$ so its position vector is $\quad \overrightarrow{O P}=(1+2 \lambda) \hat{i}+(2+3 \lambda) \hat{j}+(3+4 \lambda) \hat{k}$ It is given that

$$ \begin{gathered} |\overrightarrow{P R}|=\sqrt{29} \Rightarrow|\overrightarrow{P R}|^2=29 \\ \overrightarrow{P R}=\overrightarrow{O R}-\overrightarrow{O P} \\ \overrightarrow{P R}=(-2-2 \lambda) \hat{i}+(-3-3 \lambda) \hat{j}+(-4-4 \lambda) \hat{k} \\ |\overrightarrow{P R}|^2=4(1+\lambda)^2+9(1+\lambda)^2+16(1+\lambda)^2=29 \\ 29(1+\lambda)^2=29 \Rightarrow(1+\lambda)^2=1 \Rightarrow \lambda=0,-2 \end{gathered} $$

point $P$ lies in first octant, means position vector of $P$ must be positive, so $\lambda=0$

$$ \overrightarrow{O P}=\hat{i}+2 \hat{j}+3 \hat{k} $$

similarly Q lies on $L_2$, so position vector of Q is

$$ \begin{gathered} \overrightarrow{O Q}=(4+5 \mu) \hat{i}+(1+2 \mu) \hat{j}+\mu \hat{k} \\ |\overrightarrow{P Q}|=\sqrt{\frac{47}{3}} \Rightarrow|\overrightarrow{P Q}|^2=\frac{47}{3} \quad \text { (given) } \\ \overrightarrow{P Q}=\overrightarrow{O Q}-\overrightarrow{O P} \\ \overrightarrow{P Q}=(3+5 \mu) \hat{i}+(-1+2 \mu) \hat{j}+(\mu-3) \hat{k} \\ (3+5 \mu)^2+(-1+2 \mu)^2+(\mu-3)^2=\frac{47}{3} \\ 30 \mu^2+20 \mu+19=\frac{47}{3} \\ 90 \mu^2+60 \mu+57=47 \\ 90 \mu^2+60 \mu+10=0 \\ 9 \mu^2+6 \mu+1=0 \\ (3 \mu+1)^2=0 \Rightarrow \mu=-\frac{1}{3} \end{gathered} $$

finding position vector of Q using $\mu=-1 / 3$

$$ \begin{gathered} \overrightarrow{O Q}=\left(4-\frac{5}{3}\right) \hat{i}+\left(1-\frac{2}{3}\right) \hat{j}-\frac{1}{3} \hat{k} \\ \overrightarrow{O Q}=\frac{7}{3} \hat{i}+\frac{1}{3} \hat{j}-\frac{1}{3} \hat{k} \end{gathered} $$

$$ \begin{aligned} & \text { calculate } 27|Q R|^2 \\ & \qquad \overrightarrow{Q R}=\overrightarrow{O R}-\overrightarrow{O Q} \\ & \overrightarrow{Q R}=-\frac{10}{3} \hat{i}-\frac{4}{3} \hat{j}-\frac{2}{3} \hat{k} \\ & |\overrightarrow{Q R}|^2=\frac{9}{100}+\frac{9}{16}+\frac{9}{4}=\frac{9}{120} \\ & 27|\overrightarrow{Q R}|^2=\frac{9}{120} \times 27=360\end{aligned} $$

</details>

---

### Q15. (JEE MAIN 2026 · medium)

Let $\vec{a}, \vec{b}, \vec{c}$ be three vectors such that $\vec{a} \times \vec{b}=2(\vec{a} \times \vec{c})$. If $|\vec{a}|=1,|\vec{b}|=4,|\vec{c}|=2$, and the angle between $\vec{b}$ and $\vec{c}$ is $60^{\circ}$, then $|\vec{a} \cdot \vec{c}|$ is equal to

A. 2
B. 0
C. 1
D. 4

**Answer:** C

<details><summary>Solution</summary>

Given that

$$ \begin{aligned} & \vec{a} \times \vec{b}=2(\vec{a} \times \vec{c}) \\ & \vec{a} \times \vec{b}-2(\vec{a} \times \vec{c})=0 \\ & \vec{a} \times(\vec{b}-2 \vec{c})=0 \end{aligned} $$

This means $\vec{a}$ and $\vec{b}-2 \vec{c}$ are parallel vectors

$$ \begin{aligned} & \vec{b}-2 \vec{c}=\lambda \vec{a} \\ & \Rightarrow \vec{b}=\lambda \vec{a}+2 \vec{c}-(1) \end{aligned} $$

It is given that $|\vec{a}|=1,|b|=4$ and $|\vec{c}|=2$, angle between $\vec{b}$ and $\vec{c}, \theta=60^{\circ}$.

$$ |b|^2=|\lambda \vec{a}+2 \vec{c}|^2 $$

$$\Rightarrow $$ $|b|^2=\lambda^2|a|^2+4|c|^2+4 \lambda(\vec{a} \cdot \vec{c})$

$$\Rightarrow $$ $16=\lambda^2(1)^2+4(2)^2+4 \lambda(\vec{a} \cdot \vec{c})$

$$\Rightarrow $$ $\lambda^2+4 \lambda(\vec{a} \cdot \vec{c})=0$ .......(2)

Taking dot product with $\overrightarrow{\mathrm{c}}$ in equation (1)

$$ \vec{b} \cdot \vec{c}=(\lambda \vec{a}+2 \vec{c}) \cdot \vec{c} $$

$$\Rightarrow $$ $|\vec{b}||\vec{c}| \cos 60^{\circ}=\lambda(\vec{a} \cdot \vec{c})+2|\vec{c}|^2$

$$\Rightarrow $$ $4 \times 2 \times 1 / 2=\lambda(\vec{a} \cdot \vec{c})+2(2)^2$

$$\Rightarrow $$ $4=\lambda(\vec{a} \cdot \vec{c})+8$

$$\Rightarrow $$ $$ \lambda(\vec{a} \cdot \vec{c})=-4 $$

From (2) and (3)

$\lambda^2+4(-4)=0$

$$\Rightarrow $$ $\lambda^2-16=0$

$$\Rightarrow $$ $$ \lambda= \pm 4 $$

from (3)

$$ \vec{a} \cdot \vec{c}=-4 / \lambda $$

if $\lambda=4$, then $\vec{a} \cdot \vec{c}=-1$

if $\lambda=-4$, then $\vec{a} \cdot \vec{c}=1$

$$ |\vec{a} \cdot c|=1 $$

</details>

---

### Q16. (JEE MAIN 2026 · medium)

Let $\vec{a}=\hat{\mathrm{i}}-2 \hat{\mathrm{j}}+3 \hat{\mathrm{k}}, \vec{b}=2 \hat{\mathrm{i}}+\hat{\mathrm{j}}-\hat{\mathrm{k}}, \vec{c}=\lambda \hat{\mathrm{i}}+\hat{\mathrm{j}}+\hat{\mathrm{k}}$ and $\vec{v}=\vec{a} \times \vec{b}$. If $\vec{v} \cdot \vec{c}=11$ and the length of the projection of $\vec{b}$ on $\vec{c}$ is $p$, then $9 p^2$ is equal to

A. 9
B. 6
C. 4
D. 12

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} &\text { Given }\\ &\begin{gathered} \vec{a}=\hat{i}-2 \hat{j}+3 \hat{k} \\ \vec{b}=2 \hat{i}+\hat{j}-\hat{k} \\ \vec{c}=\lambda \hat{i}+\hat{j}+\hat{k} \\ \vec{v}=\vec{a} \times \vec{b} \\ \vec{v}=\left|\begin{array}{ccc} \hat{i} & \hat{j} & \hat{k} \\ 1 & -2 & 3 \\ 2 & 1 & -1 \end{array}\right| \\ \vec{v}=\hat{i}(2-3)-\hat{j}(-1-6)+\hat{k}(1+4) \\ \vec{v}=-\hat{i}+7 \hat{j}+5 \hat{k} \\ \vec{v} \cdot \vec{c}=11 \end{gathered} \end{aligned} $$

$$ \begin{gathered} (-\hat{i}+7 \hat{j}+5 \hat{k}) \cdot(\lambda \hat{i}+\hat{j}+\hat{k})=11 \\ -\lambda+7+5=11 \\ -\lambda+12=11 \\ \lambda=1 \\ \vec{c}=\hat{i}+\hat{j}+\hat{k} \\ p=\frac{|\vec{b} \cdot \vec{c}|}{|\vec{c}|} \\ \vec{b} \cdot \vec{c}=(2 \hat{i}+\hat{j}-\hat{k}) \cdot(\hat{i}+\hat{j}+\hat{k}) \\ =2+1-1=2 \\ |\vec{c}|=\sqrt{1^2+1^2+1^2}=\sqrt{3} \\ p=\frac{2}{\sqrt{3}} \\ p^2=\frac{4}{3} \\ 9 p^2=12  \end{gathered} $$

</details>

---

### Q17. (JEE MAIN 2026 · medium)

Let $\overrightarrow{\mathrm{a}}=-\hat{i}+\hat{j}+2 \hat{k}, \overrightarrow{\mathrm{~b}}=\hat{i}-\hat{j}-3 \hat{k}, \overrightarrow{\mathrm{c}}=\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}}$ and $\overrightarrow{\mathrm{d}}=\overrightarrow{\mathrm{c}} \times \overrightarrow{\mathrm{a}}$. Then $(\vec{a}-\vec{b}) \cdot \vec{d}$ is equal to :

A. 2
B. -2
C. 4
D. -4

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} & (\vec{a}-\vec{b}) \cdot \vec{d}=\vec{a} \cdot \vec{d}-\vec{b} \cdot \vec{d} \\ & \because \vec{d}=\vec{c} \times \vec{a} \Rightarrow \vec{a} \cdot \vec{d}=[\vec{a} \vec{c} \vec{a}]=0 \\ & \text { And } \vec{b} \cdot \vec{d}=\vec{b} \cdot(\vec{c} \times \vec{a}) \\ & =\vec{b} \cdot((\vec{a} \times \vec{b}) \times \vec{a}) \\ & \Rightarrow(\vec{a}-\vec{b}) \cdot \vec{d}=\vec{b} \cdot(\vec{a} \times(\vec{a} \times \vec{b})) \\ & =\vec{b} \cdot[\vec{a} \cdot \vec{b} \vec{a}-\vec{a} \cdot \vec{a} \vec{b}] \\ & =(\vec{a} \cdot \vec{b})^2-(\vec{a} \cdot \vec{a})(\vec{b} \cdot \vec{b}) \\ & =(-8)^2-6 \times 11=64-66=-2 \end{aligned}\\ &\text { Option (2) is correct. } \end{aligned} $$

</details>

---

### Q18. (JEE MAIN 2026 · medium)

Let $\vec{a}=2 \hat{i}-\hat{j}+\hat{k}$ and $\vec{b}=\lambda \hat{j}+2 \hat{k}, \lambda \in \boldsymbol{Z}$ be two vectors. Let $\vec{c}=\vec{a} \times \vec{b}$ and $\vec{d}$ be a vector of magnitude 2 in $y z$-plane. If $|\vec{c}|=\sqrt{53}$, then the maximum possible value of $(\vec{c} \cdot \vec{d})^2$ is equal to :

A. 52
B. 26
C. 104
D. 208

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & \bar{c}=\bar{a} \times \bar{b}=\left|\begin{array}{ccc} \bar{i} & \bar{j} & \bar{k} \\ 2 & 1 & 1 \\ 0 & \lambda & 2 \end{array}\right|=(2-\lambda) \bar{i}-\bar{j}(4)+(2 \lambda) \bar{k} \\ & |\bar{c}|^2=53 \Rightarrow(2-\lambda)^2+16+(2 \lambda)^2=53=5 \lambda^2-4 \lambda-33=0 \\ & \Rightarrow 5 \lambda^2-15 \lambda+11 \lambda-33=0 \\ & \Rightarrow 5 \lambda(\lambda-3)+11(\lambda-3)=0 \\ & \Rightarrow(\lambda-3)(5 \lambda+11)=0 \\ & \Rightarrow \lambda=3, \lambda \neq-\frac{11}{5} \,\,\,\,\,(\because \lambda \in Z)\\ & \therefore \bar{c}=(-1,-4,6) \end{aligned} $$

Let $\therefore \bar{d}=(0, y, z)$

Given $|\bar{d}|=2 \Rightarrow y^2+z^2=4$

$$ \begin{aligned} & \bar{c} . \bar{d}=0-4 y+6 z \\ & (\bar{c} . \bar{d})^2=(-4 y+6 z)^2 \\ & =16 y^2+36 z^2-48 y z \\ & =16 y^2+36\left(4-y^2\right)-48 y \cdot \sqrt{4-y^2} \end{aligned} $$

Let $\mathrm{f}(\mathrm{y})=-20 y^2+144-48 y \sqrt{4-y^2}$

$$ \begin{aligned} & f^1(y)=-40 y-48\left(\sqrt{4-y^2}\right)-48 y\left(\frac{1}{2 \sqrt{4-y^2}}\right)(-2 y) \\ & =-40 y-48\left(\frac{4-y^2-y^2}{\sqrt{4-y^2}}\right) \\ & f^1(y)=0 \Leftarrow 40 y=96\left(\frac{y^2-2}{\sqrt{4-y^2}}\right) \\ & \Rightarrow 5 y \sqrt{4-y^2}=12\left(y^2-2\right) \\ & \Rightarrow 25 y^2\left(4-y^2\right)=144\left(y^4+4-4 y^2\right) \\ & =169 y^4-676 y^2+576=0 \\ & =169 y^4-208 y^2-468 y^2+576=0 \\ & \Rightarrow 13 y^2\left(13 y^2-16\right)-36\left(13 y^2-16\right)=0 \\ & \Rightarrow y^2=\frac{16}{13}(\text { or }) \frac{36}{13} \\ & \Rightarrow y= \pm \frac{4}{\sqrt{13}}(\text { or }) \pm \frac{6}{\sqrt{13}} \\ & \therefore \text { Maximum of }(\bar{c} . \bar{d})^2=208 \end{aligned} $$

</details>

---

### Q19. (JEE MAIN 2026 · medium)

Let $\overrightarrow{\mathrm{AB}}=2 \hat{i}+4 \hat{j}-5 \hat{k}$ and $\overrightarrow{\mathrm{AD}}=\hat{i}+2 \hat{j}+\lambda \hat{k}, \lambda \in \mathbb{R}$. Let the projection of the vector $\vec{v}=\hat{i}+\hat{j}+\hat{k}$ on the diagonal $\overrightarrow{\mathrm{AC}}$ of the parallelogram ABCD be of length one unit. If $\alpha, \beta$, where $\alpha>\beta$, be the roots of the equation $\lambda^2 x^2-6 \lambda x+5=0$, then $2 \alpha-\beta$ is equal to

A. 3
B. 6
C. 4
D. 1

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & \overline{A B}=2 \bar{i}+4 \bar{j}-5 \bar{k} \\ & \overline{A D}=\bar{i}+2 \bar{j}+\lambda \bar{k} \\ & \bar{V}=\bar{i}+\bar{j}+\bar{k} \\ & \bar{V} \cdot \overline{A C} \\ & \frac{|\overline{A C}|}{} \end{aligned} $$

$$ \begin{aligned} & \overline{A C}=\overline{A B}+\overline{B C} \\ & 18 \lambda=54 \\ & 18 \lambda=54 \end{aligned} $$

</details>

---

### Q20. (JEE MAIN 2026 · medium)

For a triangle $A B C$, let $\vec{p}=\overrightarrow{B C}, \vec{q}=\overrightarrow{C A}$ and $\vec{r}=\overrightarrow{B A}$. If $|\vec{p}|=2 \sqrt{3},|\vec{q}|=2$ and $\cos \theta=\frac{1}{\sqrt{3}}$, where $\theta$ is the angle between $\vec{p}$ and $\vec{q}$, then $|\vec{p} \times(\vec{q}-3 \vec{r})|^2+3|\vec{r}|^2$ is equal to :

A. 200
B. 220
C. 410
D. 340

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm2eler6/77bacad9-2e09-4fbb-bfe9-e732fe0d0ab1/ce6e5d20-127c-11f1-9713-0b51d8aa583a/file-jaoe38c1mm2eler7.png)

$$ \begin{aligned} & \Rightarrow \vec{r}=\vec{q}+\vec{p} \\ & |\vec{r}|=\sqrt{q^2+p^2+2 p q \cos \theta} \\ & |r|^2=4+12+2 \times \sqrt{3} \times 2 \times \frac{1}{\sqrt{3}} \\ & |r|^2=24 \\ & \left|\vec{p} \times\left(\vec{q}-3(\vec{q}-\vec{p})^2\right)\right|^2+3|\vec{r}|^2=|-2 \vec{p} \times \vec{q}|^2+3|\vec{r}|^2 \\ & =4 \times|\vec{p}||\vec{q}|^2 \sin ^2 \theta+3 \times 24=4 \times 12 \times 4 \times\left(\frac{2}{3}\right)+72=128+72=200 \end{aligned} $$

</details>

---

### Q21. (JEE MAIN 2026 · medium)

Let $\overrightarrow{\mathrm{a}}=-\hat{i}+2 \hat{j}+2 \hat{k}, \overrightarrow{\mathrm{~b}}=8 \hat{i}+7 \hat{j}-3 \hat{k}$ and $\overrightarrow{\mathrm{c}}$ be a vector such that $\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{c}}=\overrightarrow{\mathrm{b}}$. If $\vec{c} \cdot(\hat{i}+\hat{j}+\hat{k})=4$, then $|\vec{a}+\vec{c}|^2$ is equal to :

A. 30
B. 33
C. 27
D. 35

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} &\text { Let } \vec{c}=x \hat{i}+y \hat{j}+z \hat{k}\\ &\begin{aligned} & \vec{a} \times \vec{c}=\vec{b}\left|\begin{array}{ccc} \hat{i} & \hat{j} & k \\ -1 & 2 & 2 \\ x & y & z \end{array}\right| \\ & =(2 z-2 y) \hat{i}+(z+2 x) \hat{j}+(-y-2 x) \hat{k} \\ & \equiv 8 \hat{i}+7 \hat{j}-3 \hat{k} \end{aligned} \end{aligned} $$

$$ \begin{aligned} \Rightarrow & 2 z-2 y=8 \\ & \left.\begin{array}{l} z+2 x=7 \\ -y-2 x=3 \end{array}\right\} y=3-2 x, z=7-2 x \end{aligned} $$

$$ \begin{aligned} & \vec{c} \cdot(\hat{i}+\hat{j}+\hat{k})=4 \\ & x+y+z=4 \\ & \text { Now } x+3-2 x+7-2 x=4 \\ & \Rightarrow \quad x=2 \\ & \quad y=-1 \\ & \quad z=3 \\ & \Rightarrow \quad \vec{c}=2 \hat{i}-\hat{j}+3 \hat{k} \\ & |\vec{a}+\vec{c}|^2=|\hat{i}+\hat{j}+5 \hat{k}|^2 \\ & =27 \end{aligned} $$

</details>

---

### Q22. (JEE MAIN 2026 · medium)

Let $(\alpha, \beta, \gamma)$ be the co-ordinates of the foot of the perpendicular drawn from the point $(5,4,2)$ on the line $\overrightarrow{\mathrm{r}}=(-\hat{i}+3 \hat{j}+\hat{k})+\lambda(2 \hat{i}+3 \hat{j}-\hat{k})$.

Then the length of the projection of the vector $\alpha \hat{i}+\beta \hat{j}+\gamma \hat{k}$ on the vector $6 \hat{i}+2 \hat{j}+3 \hat{k}$ is :

A. $\frac{18}{7}$
B. $\frac{15}{7}$
C. 4
D. 3

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} & \frac{x+1}{2}=\frac{y-3}{3}=\frac{z-1}{-1}=\lambda \\ & (2 \lambda-1,3 \lambda+3,1-\lambda) \\ & \overrightarrow{P F}=(2 \lambda-6) \hat{i}+(3 \lambda-1) \hat{j}+(-\lambda-1) \hat{k} \\ & \overrightarrow{P F} \cdot(2 \hat{i}+3 \hat{j}-\hat{k})=0 \\ & 4 \lambda-12+9 \lambda-3+\lambda+1=0 \Rightarrow \lambda=1 \\ & \Rightarrow F \equiv(1,6,0) \\ & \Rightarrow \text { length of projection of } \hat{i}+6 \hat{j} \text { on } 6 \hat{i}+2 \hat{j}+3 \hat{k} \\ & =\left|\frac{(\hat{i}+6 \hat{j}) \cdot(6 \hat{i}+2 \hat{j}+3 \hat{k})}{|6 \hat{i}+2 \hat{j}+3 \hat{k}|}\right| \\ & =\frac{1}{7}(6+12)=\frac{18}{7} \end{aligned}\\ &\text { Option (3) is correct. } \end{aligned} $$

</details>

---

### Q23. (JEE MAIN 2026 · medium)

Let $\overrightarrow{\mathrm{c}}$ and $\overrightarrow{\mathrm{d}}$ be vectors such that $|\overrightarrow{\mathrm{c}}+\overrightarrow{\mathrm{d}}|=\sqrt{29}$ and $\overrightarrow{\mathrm{c}} \times(2 \hat{i}+3 \hat{j}+4 \hat{k})=(2 \hat{i}+3 \hat{j}+4 \hat{k}) \times \overrightarrow{\mathrm{d}}$. If $\lambda_1, \lambda_2\left(\lambda_1>\lambda_2\right)$ are the possible values of $(\vec{c}+\vec{d}) \cdot(-7 \hat{i}+2 \hat{j}+3 \hat{k})$, then the equation $\mathrm{K}^2 x^2+\left(\mathrm{K}^2-5 \mathrm{~K}+\lambda_1\right) x y+\left(3 \mathrm{~K}+\frac{\lambda_2}{2}\right) y^2-8 x+12 y+\lambda_2=0$ represents a circle, for K equal to :

A. 4
B. -1
C. 2
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & |\vec{c}+\vec{d}|=\sqrt{29} \\ & \vec{c} \times(2 \hat{i}+3 \hat{j}+4 \hat{k})-(2 \hat{i}+3 \hat{j}+4 \hat{k}) \times \vec{d}=0 \end{aligned} $$

$$ \begin{aligned} & (\vec{c}+\vec{d}) \times(2 \hat{i}+3 \hat{j}+4 \hat{k})=0 \\ & \Rightarrow \vec{c}+\vec{d}=\lambda(2 \hat{i}+3 \hat{j}+4 \hat{k}) \\ & \Rightarrow \sqrt{29}=|\lambda| \sqrt{29} \\ & \Rightarrow \lambda= \pm 1 \Rightarrow \vec{c}+\vec{d}= \pm(2 \hat{i}+3 \hat{j}+4 \hat{k}) \\ & \Rightarrow(\vec{c}+\vec{d}) \cdot(-7 \hat{i}+2 \hat{j}+3 \hat{k})= \pm(-14+6+12)= \pm 4 \\ & \Rightarrow \lambda_1=4, \lambda_2=-4 \end{aligned} $$

Given equation represents a circle

$$ \begin{aligned} & \Rightarrow K^2=3 K+\frac{\lambda_2}{2} \text { and } K^2-5 K+\lambda_1=0 \\ & \Rightarrow K^2=3 K-2 \text { and } K^2-5 K+4=0 \\ & \Rightarrow K=1,2 \text { and } K=4,1 \\ & \Rightarrow K=1 \end{aligned} $$

⇒ option (4) is correct.

</details>

---

### Q24. (JEE MAIN 2026 · medium)

If $\vec{a}=\hat{i}+\hat{j}+\hat{k}, \vec{b}=\hat{j}-\hat{k}$ and $\vec{c}$ be three vectors such that $\vec{a} \times \vec{c}=\vec{b}$ and $\vec{a} \cdot \vec{c}=3$, then $\vec{c} \cdot(\vec{a}-2 \vec{b})$ is equal to $\_\_\_\_$ .


**Answer:** 3

<details><summary>Solution</summary>

Let  

$$ \vec{a}=\hat{i}+\hat{j}+\hat{k}, \qquad \vec{b}=\hat{j}-\hat{k} $$

We have to find  

$$ \vec{c}\cdot (\vec{a}-2\vec{b}) $$

given that  

$$ \vec{a}\times \vec{c}=\vec{b} \quad \text{and} \quad \vec{a}\cdot \vec{c}=3 $$

Let  

$$ \vec{c}=x\hat{i}+y\hat{j}+z\hat{k} $$

Then  

$$ \vec{a}=(1,1,1), \qquad \vec{b}=(0,1,-1) $$

Now compute $\vec{a}\times \vec{c}$:

$$ \vec{a}\times \vec{c} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k}\\ 1 & 1 & 1\\ x & y & z \end{vmatrix} $$

Expanding,

$$ \vec{a}\times \vec{c} = \hat{i}(z-y)-\hat{j}(z-x)+\hat{k}(y-x) $$

Since this is equal to $\vec{b}=\hat{j}-\hat{k}$, we compare components:

$$ z-y=0 $$

$$ -(z-x)=1 \Rightarrow x-z=1 $$

$$ y-x=-1 $$

Also, from $\vec{a}\cdot \vec{c}=3$,

$$ x+y+z=3 $$

Now solve the equations.

From $z-y=0$,

$$ z=y $$

From $x-z=1$,

$$ x=y+1 $$

Substitute into $x+y+z=3$:

$$ (y+1)+y+y=3 $$

$$ 3y+1=3 $$

$$ 3y=2 \Rightarrow y=\frac{2}{3} $$

So,

$$ z=\frac{2}{3}, \qquad x=\frac{5}{3} $$

Hence,

$$ \vec{c}=\frac{5}{3}\hat{i}+\frac{2}{3}\hat{j}+\frac{2}{3}\hat{k} $$

Now find $\vec{a}-2\vec{b}$:

$$ \vec{a}-2\vec{b} = (\hat{i}+\hat{j}+\hat{k})-2(\hat{j}-\hat{k}) $$

$$ = \hat{i}-\hat{j}+3\hat{k} $$

Therefore,

$$ \vec{c}\cdot(\vec{a}-2\vec{b}) = \left(\frac{5}{3},\frac{2}{3},\frac{2}{3}\right)\cdot(1,-1,3) $$

$$ = \frac{5}{3}-\frac{2}{3}+2 $$

$$ = \frac{3}{3}+2=1+2=3 $$

So, the required value is

$$ \boxed{3} $$

</details>

---

### Q25. (JEE MAIN 2026 · medium)

If the distance of the point $P(43, \alpha, \beta)$, $\beta < 0$, from the line $\vec{r} = 4\hat{i} - \hat{k} + \mu (2\hat{i} + 3\hat{k}), \mu \in \mathbb{R}$ along a line with direction ratios $3, -1, 0$ is $13\sqrt{10}$, then $\alpha^2 + \beta^2$ is equal to ________


**Answer:** 170

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlat84jx/571d0e44-ba85-4f43-bf96-4a2ff139d478/13c91bd0-0350-11f1-88cb-d1b467e76c7d/file-6y3zli1mlat84jy.png)

- **Point $P$ :** $(43, \alpha, \beta)$ with the constraint $\beta<0$.

- **Target Line ( $L_1$ ) :** Given by $\vec{r}=4 \hat{i}-\hat{k}+\mu(2 \hat{i}+3 \hat{k})$. 

A general point $Q$ on this line is $(4+2 \mu, 0,-1+3 \mu)$.

- **Direction of measurement :** The distance is measured along a line with direction ratios $(3,-1,0)$.

**Find Point $Q$ on the Target Line**

Since the distance is measured along the direction $d=(3,-1,0)$, the vector $P Q$ must be parallel to $d$.

$$ \begin{gathered} P Q=Q-P=(4+2 \mu-43, \quad 0-\alpha, \quad-1+3 \mu-\beta) \\ P Q=(2 \mu-39, \quad-\alpha, \quad 3 \mu-\beta-1) \\ P Q=(2 \mu-39, \quad-\alpha, \quad 3 \mu-\beta-1) \end{gathered} $$

Because $P Q$ is parallel to $(3,-1,0)$, their components must be proportional :

- 1.$\frac{2 \mu-39}{3}=\frac{-\alpha}{-1} \Longrightarrow 2 \mu-39=3 \alpha \Longrightarrow 2 \mu=3 \alpha+39$

- 2.$\frac{3 \mu-\beta-1}{0}$ suggests the numerator must be zero for a finite ratio to exist: $3 \mu-\beta-1= 0 \Longrightarrow \beta=3 \mu-1$

**Calculate the Distance $P Q$**

The distance $P Q$ is given as $13 \sqrt{10}$. Using the distance formula on the proportional components where the ratio is $k$ :

$$ \begin{gathered} P Q=k(3,-1,0)=(3 k,-k, 0) \\ |P Q|=\sqrt{(3 k)^2+(-k)^2+0^2}=\sqrt{10 k^2}=|k| \sqrt{10} \end{gathered} $$

Given $|P Q|=13 \sqrt{10}$, we find $|k|=13$, so $k= \pm 13$.

Solve for $\alpha, \mu$, and $\beta$

From our proportionality equations :

- $-\alpha=-k \Longrightarrow \alpha=k$

- $2 \mu-39=3 k$

**Case 1 :** $k=13$

- $\alpha=13$

- $2 \mu-39=3(13)=39 \Longrightarrow 2 \mu=78 \Longrightarrow \mu=39$

- $\beta=3 \mu-1=3(39)-1=116$

- Constraint Check : $\beta<0$ is False. (Reject this case)

**Case 2 :** $k=-13$

- $\alpha=-13$

- $2 \mu-39=3(-13)=-39 \Longrightarrow 2 \mu=0 \Longrightarrow \mu=0$

- $\beta=3(0)-1=-1$

- Constraint Check : $\beta<0$ is True. (Accept this case)

$\alpha^2+\beta^2=(-13)^2+(-1)^2=169+1=170$

The value of $\alpha^2+\beta^2$ is 170 .

</details>

---

### Q26. (JEE MAIN 2026 · medium)

Let $P Q R$ be a triangle such that $\overrightarrow{P Q}=-2 \hat{i}-\hat{j}+2 \hat{k}$ and $\overrightarrow{\mathrm{PR}}=a \hat{\mathrm{i}}+b \hat{\mathrm{j}}-4 \hat{\mathrm{k}}, a, b \in \mathrm{Z}$. Let S be the point on QR , which is equidistant from the lines PQ and PR . If $|\overrightarrow{\mathrm{PR}}|=9$ and $\overrightarrow{\mathrm{PS}}=\hat{\mathrm{i}}-7 \hat{\mathrm{j}}+2 \hat{\mathrm{k}}$, then the value of $3 a-4 b$ is $\_\_\_\_$


**Answer:** 37

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mli6x6bo/ce2cd341-26b6-4cdf-9588-d5684f1f65d6/1f9b6040-075f-11f1-9ac2-b72e230beefd/file-6y3zli1mli6x6bp.png)

We are given that $|\overrightarrow{P R}|=9$ Using the distance formula for the vector $P R=a \hat{i}+b \hat{j}-4 \hat{k}$ :

$$ \sqrt{a^2+b^2+(-4)^2}=9 $$

$$\Rightarrow $$ $a^2+b^2+16=81$

$$\Rightarrow $$ $$ a^2+b^2=65 $$

The problem states that point $S$ lies on $Q R$ and is equidistant from lines $P Q$ and $P R$. In a triangle, the locus of points equidistant from two sides is the angle bisector. Therefore, $\overrightarrow{P S}$ is the internal angle bisector of $\angle Q P R$.

For an angle bisector $\overrightarrow{P S}$, it must be collinear with the sum of the unit vectors along the adjacent sides :

$$ \overrightarrow{P S}=\lambda\left(\frac{\overrightarrow{P Q}}{|\overrightarrow{P Q}|}+\frac{\overrightarrow{P R}}{|\overrightarrow{P R}|}\right) $$

where $\lambda$ is a scalar constant.

First, calculate $|\overrightarrow{P Q}|$ :

$$ |\overrightarrow{P Q}|=\sqrt{(-2)^2+(-1)^2+2^2}=\sqrt{4+1+4}=3 $$

Now, set up the bisector equation :

$$ \overrightarrow{P S}=\lambda\left(\frac{-2 \hat{i}-\hat{j}+2 \hat{k}}{3}+\frac{a \hat{i}+b \hat{j}-4 \hat{k}}{9}\right) $$

Multiply the first term by $\frac{3}{3}$ to get a common denominator:

$$ \overrightarrow{P S}=\frac{\lambda}{9}((-6+a) \hat{i}+(-3+b) \hat{j}+(6-4) \hat{k}) $$

$$\Rightarrow $$ $$ \overrightarrow{P S}=\frac{\lambda}{9}((a-6) \hat{i}+(b-3) \hat{j}+2 \hat{k}) $$

We are given

$$ \overrightarrow{P S}=\hat{i}-7 \hat{j}+2 \hat{k} $$

Comparing the $\hat{k}$-components:

$$\Rightarrow $$ $$ \frac{\lambda}{9}(2)=2 \Rightarrow \lambda=9 $$

Substitute $\lambda=9$ into other components:

For $\hat{i}$ :

$$ a-6=1 \Rightarrow a=7 $$

For $\hat{j}$ :

$$ b-3=-7 \Rightarrow b=-4 $$

Check against the constraint :

$$ a^2+b^2=7^2+(-4)^2=49+16=65 $$

The values are consistent. value of $3 a-4 b$ :

$$ 3 a-4 b=3(7)-4(-4) $$ $=21+16=\mathbf{3 7}$

</details>

---

### Q27. (JEE MAIN 2026 · medium)

Let a vector $\overrightarrow{\mathrm{a}}=\sqrt{2} \hat{i}-\hat{j}+\lambda \hat{k}, \lambda>0$, make an obtuse angle with the vector $\overrightarrow{\mathrm{b}}=-\lambda^2 \hat{i}+4 \sqrt{2} \hat{j}+4 \sqrt{2} \hat{k}$ and an angle $\theta, \frac{\pi}{6}<\theta<\frac{\pi}{2}$, with the positive $z$-axis. If the set of all possible values of $\lambda$ is $(\alpha, \beta)-\{\gamma\}$, then $\alpha+\beta+\gamma$ is equal to $\_\_\_\_$ .


**Answer:** 5

<details><summary>Solution</summary>

$$ \begin{aligned} & \vec{a}^{\wedge} \hat{k} \in\left(\frac{\pi}{6}, \frac{\pi}{2}\right) \\ & \frac{\lambda}{\sqrt{\left(2+1+\lambda^2\right)}} \in\left(0, \frac{\sqrt{3}}{2}\right) \Rightarrow 00 \& \lambda \in(-3,3) \Rightarrow \lambda \in(0,3) \ldots \ldots \ldots .(1) \end{aligned} $$

$\vec{a}^{\wedge} \vec{b}$ is obtuse

$$ \begin{aligned} & \vec{a} \cdot \vec{b}0 \Rightarrow(\lambda-2)^2>0 \\ & \Rightarrow \lambda \in R-\{2\} \ldots \ldots .(2) \end{aligned} $$

(1) \& (2) ⇒ $\lambda \in(0,3)-\{2\} \Rightarrow \alpha+\beta+\gamma=5$

</details>

---

### Q28. (JEE ADVANCED 2026 · medium)

Let **$ \vec{a}, \vec{b} $** be two vectors, and let **P, Q** and **R** be the points with position vectors **$ \vec{a}, \vec{b} $** and **$ \vec{a} + \vec{b} $**, respectively, with respect to the origin **O**. If **$ |\vec{a} + \vec{b}| = \sqrt{21} $**, **$ |\vec{a} - \vec{b}| = 3 $**, and **$ \vec{a} $** and **$ (\vec{a} - \vec{b}) $** are perpendicular to each other, then the area of the triangle **OPR** is :

A. $ \sqrt{3} $
B. $ \frac{\sqrt{3}}{2} $
C. $ \frac{3\sqrt{3}}{2} $
D. $ \frac{3}{2} $

**Answer:** C

<details><summary>Solution</summary>

Let us find the area of triangle $OPR$ step by step.

Given:

- Position vector of $P$ is $\vec{a}$

- Position vector of $Q$ is $\vec{b}$

- Position vector of $R$ is $\vec{a}+\vec{b}$

So, for triangle $OPR$, the two side vectors from $O$ are:

$$ \overrightarrow{OP}=\vec{a}, \qquad \overrightarrow{OR}=\vec{a}+\vec{b} $$

Hence, area of triangle $OPR$ is

$$ \frac{1}{2}\left|\vec{a}\times(\vec{a}+\vec{b})\right| $$

Now,

$$ \vec{a}\times(\vec{a}+\vec{b})=\vec{a}\times\vec{a}+\vec{a}\times\vec{b}=\vec{a}\times\vec{b} $$

since $\vec{a}\times\vec{a}=0$.

Therefore,

$$ \text{Area of } \triangle OPR=\frac{1}{2}|\vec{a}\times\vec{b}| $$

So we only need to find $|\vec{a}\times\vec{b}|$.

We are given:

$$ |\vec{a}+\vec{b}|=\sqrt{21} $$

Squaring both sides,

$$ |\vec{a}+\vec{b}|^2=21 $$

So,

$$ |\vec{a}|^2+|\vec{b}|^2+2\vec{a}\cdot\vec{b}=21 \qquad (1) $$

Also,

$$ |\vec{a}-\vec{b}|=3 $$

Squaring,

$$ |\vec{a}-\vec{b}|^2=9 $$

Thus,

$$ |\vec{a}|^2+|\vec{b}|^2-2\vec{a}\cdot\vec{b}=9 \qquad (2) $$

Now subtract $(2)$ from $(1)$:

$$ 4\vec{a}\cdot\vec{b}=12 $$

So,

$$ \vec{a}\cdot\vec{b}=3 $$

Now use the condition that $\vec{a}$ is perpendicular to $(\vec{a}-\vec{b})$.

Therefore,

$$ \vec{a}\cdot(\vec{a}-\vec{b})=0 $$

$$ |\vec{a}|^2-\vec{a}\cdot\vec{b}=0 $$

Since $\vec{a}\cdot\vec{b}=3$, we get

$$ |\vec{a}|^2=3 $$

So,

$$ |\vec{a}|=\sqrt{3} $$

Now use equation $(2)$:

$$ |\vec{a}|^2+|\vec{b}|^2-2\vec{a}\cdot\vec{b}=9 $$

Substitute $|\vec{a}|^2=3$ and $\vec{a}\cdot\vec{b}=3$:

$$ 3+|\vec{b}|^2-6=9 $$

$$ |\vec{b}|^2=12 $$

Now use the identity

$$ |\vec{a}\times\vec{b}|^2=|\vec{a}|^2|\vec{b}|^2-(\vec{a}\cdot\vec{b})^2 $$

Substitute the values:

$$ |\vec{a}\times\vec{b}|^2=(3)(12)-3^2=36-9=27 $$

Therefore,

$$ |\vec{a}\times\vec{b}|=\sqrt{27}=3\sqrt{3} $$

Hence area of triangle $OPR$ is

$$ \frac{1}{2}|\vec{a}\times\vec{b}|=\frac{1}{2}(3\sqrt{3}) $$

$$ \boxed{\frac{3\sqrt{3}}{2}} $$

So, the correct option is:

$$ \boxed{\text{Option C}} $$

</details>

---

### Q29. (JEE ADVANCED 2026 · hard)

For real numbers $\alpha$, $\beta$, $\gamma$, $\delta$ and $\mu$, consider the matrix

$$ M = \begin{bmatrix} \alpha & \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{3}} & \beta & \frac{1}{\sqrt{3}} \\ \gamma & \delta & \mu \end{bmatrix}. $$

Suppose that $MM^{T} = I$, where $M^{T}$ is the transpose of the matrix $M$, and $I$ is the $3 \times 3$ identity matrix. Let

$$ \vec{u} = \alpha\,\hat{i} + \frac{1}{\sqrt{3}}\hat{j} + \gamma\,\hat{k}, \qquad \vec{v} = \frac{1}{\sqrt{2}}\hat{i} + \beta\hat{j} + \delta\hat{k} \qquad \text{and} \qquad \vec{w} = -\frac{1}{\sqrt{2}}\hat{i} + \frac{1}{\sqrt{3}}\hat{j} + \mu\hat{k}. $$

Match each entry in List-I to the correct entry in List-II and choose the correct option.

  

    

      List-I

      List-II

    

  

  

    

      

        **(P)** The value of

        $$\gamma^2 + \delta^2$$

        is

      

      

        (1) 0

      

    

    

      

        **(Q)** If

        $$x\vec{u} + y\vec{v} + z\vec{w} = \hat{j}$$

        for some real numbers $x$, $y$ and $z$, then the value of $x$ is

      

      

        (2) 1

      

    

    

      

        **(R)** The value of

        $$\left|\vec{u} \cdot (\vec{v} \times \vec{w})\right|$$

        is

      

      

        (3)

        $$\frac{1}{\sqrt{2}}$$

      

    

    

      

        **(S)** The value of

        $$\left|\vec{u} \times (\vec{v} \times \vec{w})\right|$$

        is

      

      

        (4)

        $$\frac{1}{\sqrt{3}}$$

      

    

 (5)

        $$\frac{5}{6}$$

A. (P) → (5), (Q) → (4), (R) → (2), (S) → (1)
B. (P) → (4), (Q) → (5), (R) → (1), (S) → (2)
C. (P) → (5), (Q) → (3), (R) → (2), (S) → (1)
D. (P) → (5), (Q) → (4), (R) → (1), (S) → (2)

**Answer:** A

<details><summary>Solution</summary>

Given the matrix

$$ M = \begin{bmatrix} \alpha & \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{3}} & \beta & \frac{1}{\sqrt{3}} \\ \gamma & \delta & \mu \end{bmatrix}, $$

and $ MM^{T} = I $, this means that the rows of $ M $ are orthonormal vectors (that is, each has unit length and they are mutually perpendicular).

Let

$$ \vec{u} = \alpha \hat{i} + \frac{1}{\sqrt{3}} \hat{j} + \gamma \hat{k}, \quad \vec{v} = \frac{1}{\sqrt{2}} \hat{i} + \beta \hat{j} + \delta \hat{k}, \quad \vec{w} = -\frac{1}{\sqrt{2}} \hat{i} + \frac{1}{\sqrt{3}} \hat{j} + \mu \hat{k}. $$

**Length condition for each row (unit vectors)**

For $ \vec{u} $, the condition $ |\vec{u}| = 1 $ gives

$$ \alpha^2 + \frac{1}{3} + \gamma^2 = 1 $$

Thus,

$$ \alpha^2 + \gamma^2 = \frac{2}{3} \tag{1} $$

For $ \vec{v} $, the condition $ |\vec{v}| = 1 $ gives

$$ \frac{1}{2} + \beta^2 + \delta^2 = 1 $$

Therefore,

$$ \beta^2 + \delta^2 = \frac{1}{2} \tag{2} $$

For $ \vec{w} $, the condition $ |\vec{w}| = 1 $ gives

$$ \frac{1}{2} + \frac{1}{3} + \mu^2 = 1 $$

Hence,

$$ \mu^2 = \frac{1}{6} \tag{3} $$

**Using the third row’s condition**

The third row of $ M $ also has unit length, so

$$ \gamma^2 + \delta^2 + \mu^2 = 1 $$

Substitute $ \mu^2 = \frac{1}{6} $:

$$ \gamma^2 + \delta^2 = 1 - \frac{1}{6} = \frac{5}{6} $$

So, for (P), the value of $ \gamma^2 + \delta^2 = \frac{5}{6}. $

**Finding $ x $ when $ x\vec{u} + y\vec{v} + z\vec{w} = \hat{j} $**

Taking the dot product with $ \vec{u} $ on both sides:

$$ x(\vec{u} \cdot \vec{u}) + y(\vec{v} \cdot \vec{u}) + z(\vec{w} \cdot \vec{u}) = \vec{u} \cdot \hat{j} $$

Since the vectors are mutually perpendicular, $ \vec{u} \cdot \vec{v} = 0 $ and $ \vec{u} \cdot \vec{w} = 0 $. So,

$$ x(1) = \frac{1}{\sqrt{3}} $$

Therefore, $ x = \frac{1}{\sqrt{3}}. $

**Value of $ |\vec{u} \cdot (\vec{v} \times \vec{w})| $**

For an orthogonal matrix, the determinant is $ \pm 1 $, meaning the scalar triple product equals 1 in magnitude. Hence,

$$ |\vec{u} \cdot (\vec{v} \times \vec{w})| = 1. $$

**Value of $ |\vec{u} \times (\vec{v} \times \vec{w})| $**

Using vector identity $ \vec{a} \times (\vec{b} \times \vec{c}) = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c} $, and since the vectors are perpendicular, both $ \vec{u} \cdot \vec{v} = 0 $ and $ \vec{u} \cdot \vec{w} = 0 $. Thus,

$$ \vec{u} \times (\vec{v} \times \vec{w}) = 0, $$

and its magnitude is 0.

**Final Matching:**

(P) → (5) $ \dfrac{5}{6} $
(Q) → (4) $ \dfrac{1}{\sqrt{3}} $
(R) → (2) $ 1 $
(S) → (1) $ 0 $

</details>

---

### Q30. (JEE MAIN 2025 · medium)

Let **$ \vec{a} = \hat{i} + 2\hat{j} + \hat{k} $** and **$ \vec{b} = 2\hat{i} + \hat{j} - \hat{k} $**. Let $ \hat{c} $ be a unit vector in the plane of the vectors $ \vec{a} $ and $ \vec{b} $ and be perpendicular to $ \vec{a} $. Then such a vector $ \hat{c} $ is:

A. $ \frac{1}{\sqrt{2}}(-\hat{i} + \hat{k}) $
B. $ \frac{1}{\sqrt{5}}(\hat{j} - 2\hat{k}) $
C. $ \frac{1}{\sqrt{3}}(\hat{i} - \hat{j} + \hat{k}) $
D. $ \frac{1}{\sqrt{3}}(-\hat{i} + \hat{j} - \hat{k}) $

**Answer:** A

<details><summary>Solution</summary>

Let vector $\vec{p}$ in plane of $\vec{a} \& \vec{b}=K(\vec{a}+\lambda \vec{b})$

$$\begin{aligned}
& \overrightarrow{\mathrm{p}} \perp \overrightarrow{\mathrm{a}}=\overrightarrow{\mathrm{p}} \cdot \overrightarrow{\mathrm{a}}=0 \\
& \Rightarrow \mathrm{~K}(\overrightarrow{\mathrm{a}}+\lambda \overrightarrow{\mathrm{b}}) \cdot \overrightarrow{\mathrm{a}}=0 \\
& \Rightarrow \overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{a}}+\lambda \overrightarrow{\mathrm{b}} \cdot \overrightarrow{\mathrm{a}}=0 \\
& \Rightarrow 6+\lambda(3)=0 \\
& \Rightarrow \lambda=-2 \\
& \Rightarrow \overrightarrow{\mathrm{p}}=(-3 \hat{\mathrm{i}}+3 \hat{\mathrm{k}})
\end{aligned}$$

Unit vector $\rightarrow \pm \frac{(-\hat{\mathrm{i}}+\hat{\mathrm{k}})}{\sqrt{2}}$

</details>

---

### Q31. (JEE MAIN 2025 · medium)

Let $ \vec{a} $ and $ \vec{b} $ be the vectors of the same magnitude such that

$ \frac{|\vec{a} + \vec{b}| + |\vec{a} - \vec{b}|}{|\vec{a} + \vec{b}| - |\vec{a} - \vec{b}|} = \sqrt{2} + 1. $ Then $ \frac{|\vec{a} + \vec{b}|^2}{|\vec{a}|^2} $ is :

A. 2 + $\sqrt{2}$
B. 2 + 4$\sqrt{2}$
C. 4 + 2$\sqrt{2}$
D. 1 + $\sqrt{2}$

**Answer:** A

<details><summary>Solution</summary>

$$\frac{|\bar{a}+\bar{b}|+|\bar{a}-\bar{b}|}{|\bar{a}+\bar{b}|-|\bar{a}-\bar{b}|}=\sqrt{2}+1$$

Apply componendo and dividendo

$$\begin{aligned}
& \Rightarrow \frac{2|\bar{a}+\bar{b}|}{2|\bar{a}-\bar{b}|}=\frac{\sqrt{2}+2}{\sqrt{2}} \\
& \Rightarrow|\overline{\mathrm{a}}+\overline{\mathrm{b}}|=(1+\sqrt{2})|\overline{\mathrm{a}}-\overline{\mathrm{b}}| \\
& \Rightarrow|\overline{\mathrm{a}}+\overline{\mathrm{b}}|^2=(3+2 \sqrt{2})|\overline{\mathrm{a}}-\overline{\mathrm{b}}|^2 \\
& \Rightarrow 2|\overline{\mathrm{a}}|^2+2 \overline{\mathrm{a}} \cdot \overline{\mathrm{~b}}=(3+2 \sqrt{2})\left(2|\overline{\mathrm{a}}|^2-2 \overline{\mathrm{a}} \cdot \overline{\mathrm{~b}}\right) \\
& \Rightarrow 2|\overline{\mathrm{a}}|^2(2+2 \sqrt{2})=2 \overline{\mathrm{a}} \cdot \overline{\mathrm{~b}}(4+2 \sqrt{2}) \\
& \Rightarrow \frac{\overline{\mathrm{a}} \cdot \overline{\mathrm{~b}}}{|\overline{\mathrm{a}}|^2}=\frac{2+2 \sqrt{2}}{4+2 \sqrt{2}}=\frac{1}{\sqrt{2}}
\end{aligned}$$

Now

$$\begin{aligned}
& \frac{|\overline{\mathrm{a}}+\overline{\mathrm{b}}|^2}{|\overline{\mathrm{a}}|^2}=1+\frac{|\overline{\mathrm{b}}|^2}{|\overline{\mathrm{a}}|^2}+\frac{2 \overline{\mathrm{a}} \cdot \overline{\mathrm{~b}}}{|\overline{\mathrm{a}}|^2} \\
& =1+1+2\left(\frac{1}{\sqrt{2}}\right)=2+\sqrt{2}
\end{aligned}$$

</details>

---

### Q32. (JEE MAIN 2025 · medium)

Let the angle $\theta, 0<\theta<\frac{\pi}{2}$ between two unit vectors $\hat{a}$ and $\hat{b}$ be $\sin ^{-1}\left(\frac{\sqrt{65}}{9}\right)$. If the vector $\vec{c}=3 \hat{a}+6 \hat{b}+9(\hat{a} \times \hat{b})$, then the value of $9(\vec{c} \cdot \hat{a})-3(\vec{c} \cdot \hat{b})$ is

A. 31
B. 29
C. 24
D. 27

**Answer:** B

<details><summary>Solution</summary>

To solve the problem, we begin by examining the vector $\vec{c} = 3\hat{a} + 6\hat{b} + 9(\hat{a} \times \hat{b})$.

Let's calculate:

$\vec{c} \cdot \hat{a} = 3 + 6(\hat{a} \cdot \hat{b})$.  

$\vec{c} \cdot \hat{b} = 3(\hat{a} \cdot \hat{b}) + 6$.

We need to find the value of $9(\vec{c} \cdot \hat{a}) - 3(\vec{c} \cdot \hat{b})$.

Substituting the expressions, we get:

$ 9(\vec{c} \cdot \hat{a}) = 9(3 + 6\hat{a} \cdot \hat{b}) = 27 + 54(\hat{a} \cdot \hat{b}) $

$ 3(\vec{c} \cdot \hat{b}) = 3(3\hat{a} \cdot \hat{b} + 6) = 9\hat{a} \cdot \hat{b} + 18 $

Therefore, 

$ 9(\vec{c} \cdot \hat{a}) - 3(\vec{c} \cdot \hat{b}) = (27 + 54(\hat{a} \cdot \hat{b})) - (9\hat{a} \cdot \hat{b} + 18) $

Simplifying,

$ = 27 - 18 + 54(\hat{a} \cdot \hat{b}) - 9(\hat{a} \cdot \hat{b})  $

$ = 9 + 45(\hat{a} \cdot \hat{b}) $

Given $\sin{\theta} = \frac{\sqrt{65}}{9}$, and knowing that for unit vectors $\cos{\theta} = \hat{a} \cdot \hat{b}$, we use the identity $(\cos{\theta})^2 = 1 - (\sin{\theta})^2$:

$ (\hat{a} \cdot \hat{b})^2 = 1 - \left(\frac{\sqrt{65}}{9}\right)^2  $

$ = 1 - \frac{65}{81}  $

$ = \frac{16}{81} $

Thus, $\hat{a} \cdot \hat{b} = \frac{4}{9}$.

Substitute back into the equation:

$ 9 + 45 \times \frac{4}{9} = 9 + 20 = 29 $

Therefore, the value is 29.

</details>

---

### Q33. (JEE MAIN 2025 · medium)

Consider two vectors
$\vec{u}=3 \hat{i}-\hat{j}$ and $\vec{v}=2 \hat{i}+\hat{j}-\lambda \hat{k}, \lambda>0$. The angle between them is given by $\cos ^{-1}\left(\frac{\sqrt{5}}{2 \sqrt{7}}\right)$.
Let $\vec{v}=\vec{v}_1+\overrightarrow{v_2}$, where $\vec{v}_1$ is parallel to $\vec{u}$ and $\overrightarrow{v_2}$ is perpendicular to $\vec{u}$. Then the value $\left|\overrightarrow{v_1}\right|^2+\left|\overrightarrow{v_2}\right|^2$ is equal to

A. $\frac{23}{2}$
B. $\frac{25}{2}$
C. 10
D. 14

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \vec{u} \cdot \vec{v}=|u| \cdot|v| \cdot \cos \theta \\
& \Rightarrow 6-1=\sqrt{10} \cdot \sqrt{5+\lambda^2} \cdot \frac{\sqrt{5}}{2 \sqrt{7}} \\
& \Rightarrow 1=\sqrt{2} \cdot \sqrt{5+\lambda^2} \cdot \frac{1}{2 \sqrt{7}} \\
& \Rightarrow 14=5+\lambda^2 \\
& \Rightarrow \lambda^2=9 \\
& \Rightarrow \lambda=3 \\
& v_1=k \vec{u} \\
& \vec{v}=\vec{v}_1+\vec{v}_2 \\
& \Rightarrow \vec{v}=k \vec{u}+\vec{v}_2 \\
& \vec{v} \cdot \vec{u}=k \cdot|\vec{u}|^2
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow 5=k \cdot 10 \Rightarrow k=\frac{1}{2} \\
& \therefore \quad \vec{v}_1=\frac{\vec{u}}{2}=\frac{3 \hat{i}}{2}-\frac{\hat{j}}{2} \\
& \left|\vec{v}_1\right|^2=\frac{10}{4} \\
& \vec{v}_2=\vec{v}-\vec{v}_1 \\
& =\frac{1}{2} \hat{i}+\frac{3 \hat{j}}{2}-3 \hat{k} \\
& \left|\vec{v}_2\right|^2=\frac{10}{4}+9 \\
& \left|\vec{v}_1\right|^2+\left|\vec{v}_2\right|^2=\frac{10}{4}+\frac{10}{4}+9=14
\end{aligned}$$

</details>

---

### Q34. (JEE MAIN 2025 · medium)

Let $\overrightarrow{\mathrm{a}}=2 \hat{i}-3 \hat{j}+\hat{k}, \quad \overrightarrow{\mathrm{~b}}=3 \hat{i}+2 \hat{j}+5 \hat{k}$ and a vector $\overrightarrow{\mathrm{c}}$ be such that $(\vec{a}-\vec{c}) \times \vec{b}=-18 \hat{i}-3 \hat{j}+12 \hat{k}$ and $\vec{a} \cdot \vec{c}=3$. If $\vec{b} \times \vec{c}=\vec{d}$, then $|\vec{a} \cdot \vec{d}|$ is equal to :

A. 15
B. 18
C. 12
D. 9

**Answer:** A

<details><summary>Solution</summary>

To solve the problem, we start with the given equation:

$$(\vec{a} - \vec{c}) \times \vec{b} = -18 \hat{i} - 3 \hat{j} + 12 \hat{k}.$$

Expanding this, we have:

$$\vec{a} \times \vec{b} - \vec{c} \times \vec{b} = -18 \hat{i} - 3 \hat{j} + 12 \hat{k}.$$

Let $\vec{d} = \vec{c} \times \vec{b}$. Substituting this into the equation, we get:

$$\vec{a} \times \vec{b} + \vec{d} = -18 \hat{i} - 3 \hat{j} + 12 \hat{k}.$$

Now, we take the dot product of both sides with $\vec{a}$:

$$\vec{a} \cdot (\vec{a} \times \vec{b}) + \vec{a} \cdot \vec{d} = \vec{a} \cdot (-18 \hat{i} - 3 \hat{j} + 12 \hat{k}).$$

Since the dot product $\vec{a} \cdot (\vec{a} \times \vec{b})$ is zero (the dot product of any vector with the cross product of itself with another vector is zero), we have:

$$\vec{a} \cdot \vec{d} = -36 + 9 + 12 = -15.$$

Thus, the magnitude of $\vec{a} \cdot \vec{d}$ is:

$$|\vec{a} \cdot \vec{d}| = 15.$$

</details>

---

### Q35. (JEE MAIN 2025 · medium)

If $\overrightarrow{\mathrm{a}}$ is a nonzero vector such that its projections on the vectors $2 \hat{i}-\hat{j}+2 \hat{k}, \hat{i}+2 \hat{j}-2 \hat{k}$ and $\hat{k}$ are equal, then a unit vector along $\overrightarrow{\mathrm{a}}$ is :

A. $\frac{1}{\sqrt{155}}(-7 \hat{i}+9 \hat{j}+5 \hat{k})$
B. $\frac{1}{\sqrt{155}}(-7 \hat{i}+9 \hat{j}-5 \hat{k})$
C. $\frac{1}{\sqrt{155}}(7 \hat{i}+9 \hat{j}-5 \hat{k})$
D. $\frac{1}{\sqrt{155}}(7 \hat{i}+9 \hat{j}+5 \hat{k})$

**Answer:** D

<details><summary>Solution</summary>

Projection of $\vec{a}$ on $\vec{v}$

$$\begin{aligned}
& =\frac{\vec{a} \cdot \vec{v}}{|\vec{v}|}- \\
& \Rightarrow \frac{\vec{a} \cdot(2 \hat{i}-\hat{j}+2 \hat{k})}{3}=\frac{\vec{a} \cdot \hat{k}}{1}=\frac{\vec{a} \cdot(\hat{i}+2 \hat{j}-2 \hat{k})}{3} \\
& \Rightarrow \vec{a} \cdot(2 \hat{i}-\hat{j}-\hat{k})=0 \text { and } \vec{a} \cdot(\hat{i}+2 \hat{j}-5 \hat{k})=0 \\
& \Rightarrow \vec{a} \perp(2 \hat{i}-\hat{j}-\hat{k}) \text { and }(\hat{i}+2 \hat{j}-5 \hat{k}) \\
& \Rightarrow \vec{a} \|(2 \hat{i}-\hat{j}-\hat{k}) \times(\hat{i}+2 \hat{j}-5 \hat{k}) \\
& \Rightarrow \vec{a}= \pm k\left|\begin{array}{ccc}
\hat{i} & -\hat{j} & \hat{k} \\
2 & -1 & -1 \\
1 & 2 & -5
\end{array}\right|= \pm k(7 \hat{i}+9 \hat{j}-5 \hat{k}) \\
& \Rightarrow \text { Unit vector will be } \frac{1}{\sqrt{155}}(7 \hat{i}+9 \hat{j}+5 \hat{k})
\end{aligned}$$

</details>

---

### Q36. (JEE MAIN 2025 · medium)

Let $ \hat{a} $ be a unit vector perpendicular to the vectors $ \vec{b} = \hat{i} - 2\hat{j} + 3\hat{k} $ and $ \vec{c} = 2\hat{i} + 3\hat{j} - \hat{k} $, and $ \hat{a} $ makes an angle of $ \cos^{-1} \left( -\frac{1}{3} \right) $ with the vector $ \hat{i} + \hat{j} + \hat{k} $. If $ \hat{a} $ makes an angle of $ \frac{\pi}{3} $ with the vector $ \hat{i} + \alpha\hat{j} + \hat{k} $, then the value of $ a $ is:

A. $ \sqrt{3} $
B. $ \sqrt{6} $
C. $ -\sqrt{6} $
D. $ -\sqrt{3} $

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
\text { Let } & \overrightarrow{\mathrm{v}}=\hat{\mathrm{i}}+\hat{\mathrm{j}}+\hat{\mathrm{k}} \\
& \begin{aligned}
\overrightarrow{\mathrm{b}} & \times \overrightarrow{\mathrm{c}}=\left|\begin{array}{ccc}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
1 & -2 & 3 \\
2 & 3 & -1
\end{array}\right| \\
& =-7 \hat{\mathrm{i}}+7 \hat{\mathrm{j}}+7 \hat{\mathrm{k}} \\
& =-7(\hat{\mathrm{i}}-\hat{\mathrm{j}}-\hat{\mathrm{k}})
\end{aligned}
\end{aligned}$$

Now $\hat{a}=\frac{\hat{\mathbf{i}}-\hat{\mathrm{j}}-\hat{\mathrm{k}}}{\sqrt{3}}$ or $\frac{-\hat{\mathrm{i}}+\hat{\mathrm{j}}+\hat{\mathrm{k}}}{\sqrt{3}}$

$\qquad\qquad\downarrow \qquad \qquad\downarrow$

$$\begin{aligned}
\cos \theta= & \frac{\hat{\mathrm{a}} \cdot \overrightarrow{\mathrm{v}}}{|\overrightarrow{\mathrm{v}}|}=\frac{1-1-1}{\sqrt{3} \sqrt{3}}=\frac{-1}{3} \quad \cos \theta=\frac{\hat{\mathrm{a}} \cdot \overrightarrow{\mathrm{v}}}{|\overrightarrow{\mathrm{v}}|}=\frac{-1+1+1}{3}=\frac{1}{3}\quad\text{(rejected)}\\
& \Rightarrow \hat{\mathrm{a}}=\frac{\hat{\mathrm{i}}-\hat{\mathrm{j}}-\hat{\mathrm{k}}}{\sqrt{3}}
\end{aligned}$$

$$\begin{aligned}
& \text { Now } \cos \frac{\pi}{3}=\frac{\hat{\mathrm{a}} \cdot(\hat{\mathrm{i}}+\alpha \hat{\mathrm{j}}+\hat{\mathrm{k}})}{\sqrt{1+\alpha^2+1}} \\
& \Rightarrow \frac{1}{2}=\frac{1-\alpha-1}{\sqrt{3} \sqrt{\alpha^2+2}} \\
& \Rightarrow \frac{\sqrt{3}}{2} \sqrt{\alpha^2+2}=-\alpha \quad(\therefore \alpha<0) \\
& 3 \alpha^2+6=4 \alpha^2 \\
& \Rightarrow \alpha=-\sqrt{6}
\end{aligned}$$

</details>

---

### Q37. (JEE MAIN 2025 · medium)

Let $\vec{a}=\hat{i}+2 \hat{j}+\hat{k}$ and $\vec{b}=2 \hat{i}+7 \hat{j}+3 \hat{k}$. Let $\mathrm{L}_1 : \overrightarrow{\mathrm{r}}=(-\hat{i}+2 \hat{j}+\hat{k})+\lambda \vec{a}, \mathrm{\lambda} \in \mathbf{R}$ and $\mathrm{L}_2: \overrightarrow{\mathrm{r}}=(\hat{j}+\hat{k})+\mu \vec{b}, \mu \in \mathrm{R}$ be two lines. If the line $\mathrm{L}_3$ passes through the point of intersection of $\mathrm{L}_1$ and $L_y$ and is parallel to $\vec{a}+\vec{b}$, then $L_3$ passes through the point :

A. $(-1, -1, 1)$
B. $(2, 8, 5)$
C. $(8, 26, 12)$
D. $(5, 17, 4)$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& L_1: \overrightarrow{\mathrm{r}}=(-\hat{\mathrm{i}}+2 \hat{\mathrm{j}}+\hat{\mathrm{k}})+\lambda(\hat{\mathrm{i}}+2 \hat{\mathrm{j}}+\hat{\mathrm{k}}) \\
& \Rightarrow \overrightarrow{\mathrm{r}}=(\lambda-1) \hat{\mathrm{i}}+2(\lambda+1) \hat{\mathrm{j}}+(\lambda+1) \hat{\mathrm{k}} \\
& L_2: \overrightarrow{\mathrm{r}}=(\hat{\mathrm{j}}+\hat{\mathrm{k}})+\mu(2 \hat{\mathrm{i}}+7 \hat{\mathrm{j}}+3 \hat{\mathrm{k}}) \\
& \Rightarrow \overrightarrow{\mathrm{r}}=2 \mu \hat{\mathrm{i}}+(1+7 \mu) \hat{\mathrm{j}}+(1+3 \mu) \hat{\mathrm{k}}
\end{aligned}$$

For point of intersection equating respective components

$$\begin{aligned}
&\begin{aligned}
& \Rightarrow \lambda-1=2 \mu \quad\text{....... (1)}\\
& 2(\lambda+1)=1+7 \mu \quad\text{...... (2)}\\
& \lambda+1=1+3 \mu \quad\text{..... (3)}
\end{aligned}\\
&\text { We get }
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow \lambda=3 \text { and } \mu=1 \\
& \Rightarrow \overrightarrow{\mathrm{a}}+\overrightarrow{\mathrm{b}}=3 \hat{\mathrm{i}}+9 \hat{\mathrm{j}}+4 \hat{\mathrm{k}} \\
& L_3: \overrightarrow{\mathrm{r}}=2 \hat{\mathrm{i}}+8 \hat{\mathrm{j}}+4 \hat{\mathrm{k}}+\alpha(3 \hat{\mathrm{i}}+9 \hat{\mathrm{j}}+4 \hat{\mathrm{k}}) \\
& \text { For } \alpha=2, \overrightarrow{\mathrm{r}}=8 \hat{\mathrm{i}}+26 \hat{\mathrm{j}}+12 \hat{\mathrm{k}}
\end{aligned}$$

</details>

---

### Q38. (JEE MAIN 2025 · hard)

Let $ \vec{a} = 2\hat{i} - \hat{j} + 3\hat{k}, \ \vec{b} = 3\hat{i} - 5\hat{j} + \hat{k} $ and $ \vec{c} $ be a vector such that $ \vec{a} \times \vec{c} = \vec{a} \times \vec{b} = \vec{c} \times \vec{b} $ and $ (\vec{a} + \vec{c}) \cdot (\vec{b} + \vec{c}) = 168 $. Then the maximum value of $|\vec{c}|^2$ is :

A. 77
B. 154
C. 308
D. 462

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \overrightarrow{\mathrm{a}}=2 \hat{\mathrm{i}}-\hat{\mathrm{j}}+3 \hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{~b}}=3 \hat{\mathrm{i}}-5 \hat{\mathrm{j}}+\hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{c}}=\overrightarrow{\mathrm{c}} \times \overrightarrow{\mathrm{b}} \\
& \overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{c}}+\overrightarrow{\mathrm{b}} \times \overrightarrow{\mathrm{c}}=0 \\
& (\overrightarrow{\mathrm{a}}+\overrightarrow{\mathrm{b}}) \times \overrightarrow{\mathrm{c}}=0 \\
& \Rightarrow \overrightarrow{\mathrm{c}}=\lambda(\overrightarrow{\mathrm{a}}+\overrightarrow{\mathrm{b}}) \\
& \overrightarrow{\mathrm{c}}=\lambda(5 \hat{\mathrm{i}}-6 \hat{\mathrm{j}}+4 \hat{\mathrm{k}}) \ldots . .(1) \\
& |\overrightarrow{\mathrm{c}}|^2=\lambda^2(25+36+16) \\
& |\overrightarrow{\mathrm{c}}|^2=77 \lambda^2 \\
& (\overrightarrow{\mathrm{a}}+\overrightarrow{\mathrm{c}}) \cdot(\overrightarrow{\mathrm{b}}+\overrightarrow{\mathrm{c}})=168 \\
& \overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{~b}}+\overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{c}}+\overrightarrow{\mathrm{c}} \cdot \overrightarrow{\mathrm{~b}}+|\overrightarrow{\mathrm{c}}|^2=168 \\
& 14+\overrightarrow{\mathrm{c}} \cdot(\overrightarrow{\mathrm{a}}+\overrightarrow{\mathrm{b}})+77 \lambda^2=168
\end{aligned}$$

using equation (1)

$$\begin{aligned}
& \lambda|5 \hat{\mathrm{i}}-6 \hat{\mathrm{j}}+4 \hat{\mathrm{k}}|^2+77 \lambda^2=154 \\
& 77 \lambda+77 \lambda^2-154=0 \\
& \lambda^2+\lambda-2=0 \\
& \lambda=-2,1
\end{aligned}$$

$\therefore$ Maximum value of $|\overrightarrow{\mathrm{c}}|^2$ occurs when $\lambda=-2$

$$\begin{aligned}
& |\overrightarrow{\mathrm{c}}|^2=77 \lambda^2 \\
& =77 \times 4 \\
& =308
\end{aligned}$$

</details>

---

### Q39. (JEE MAIN 2025 · medium)

If the components of $\vec{a}=\alpha \hat{i}+\beta \hat{j}+\gamma \hat{k}$ along and perpendicular to $\vec{b}=3 \hat{i}+\hat{j}-\hat{k}$ respectively, are $\frac{16}{11}(3 \hat{i}+\hat{j}-\hat{k})$ and $\frac{1}{11}(-4 \hat{i}-5 \hat{j}-17 \hat{k})$, then $\alpha^2+\beta^2+\gamma^2$ is equal to :

A. 16
B. 23
C. 26
D. 18

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { let } \\
& \overrightarrow{\mathrm{a}}_{11}=\text { component of } \overrightarrow{\mathrm{a}} \text { along } \overrightarrow{\mathrm{b}} \\
& \overrightarrow{\mathrm{a}}_1=\text { component of } \overrightarrow{\mathrm{a}} \text { perpendicular to } \overrightarrow{\mathrm{b}} \\
& \overrightarrow{\mathrm{a}}_{11}=\frac{16}{11}(3 \hat{\mathrm{i}}+\hat{\mathrm{j}}-\hat{\mathrm{k}}) \\
& \overrightarrow{\mathrm{a}}_1=\frac{1}{11}(-4 \hat{\mathrm{i}}-5 \hat{\mathrm{j}}-17 \hat{\mathrm{k}}) \\
& \because \overrightarrow{\mathrm{a}}=\overrightarrow{\mathrm{a}}_{11}+\overrightarrow{\mathrm{a}}_1 \\
& \therefore \overrightarrow{\mathrm{a}}=\frac{16}{11}(3 \hat{\mathrm{i}}+\hat{\mathrm{j}}-\hat{\mathrm{k}})+\frac{1}{11}(-4 \hat{\mathrm{i}}-5 \hat{\mathrm{j}}-17 \hat{\mathrm{k}}) \\
& \quad=\frac{44}{11} \hat{\mathrm{i}}+\frac{11}{11} \hat{\mathrm{j}}-\frac{33}{11} \hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{a}}=4 \hat{\mathrm{i}}+\hat{\mathrm{j}}-3 \hat{\mathrm{k}} \quad \\
& \begin{array}{l}
\alpha=4 \qquad \beta=1\qquad \gamma=-3\\
\alpha^2+\beta^2+\gamma^2=16+1+9=26
\end{array}
\end{aligned}$$

</details>

---

### Q40. (JEE MAIN 2025 · medium)

Let $A, B, C$ be three points in xy-plane, whose position vector are given by $\sqrt{3} \hat{i}+\hat{j}, \hat{i}+\sqrt{3} \hat{j}$ and $a \hat{i}+(1-a) \hat{j}$ respectively with respect to the origin O . If the distance of the point C from the line bisecting the angle between the vectors $\overrightarrow{\mathrm{OA}}$ and $\overrightarrow{\mathrm{OB}}$ is $\frac{9}{\sqrt{2}}$, then the sum of all the possible values of $a$ is :

A. 2
B. 0
C. $ \frac{9}{2} $
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
&\text { Equation of angle bisector : } \mathrm{x}-\mathrm{y}=0\\
&\begin{aligned}
& \left|\frac{\mathrm{a}(1-\mathrm{a})}{\sqrt{2}}\right|=\frac{9}{\sqrt{2}} \Rightarrow \mathrm{a}=5 \text { or }-4 \\
& \text { Sum }=5+(-4)=1
\end{aligned}
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2025 · medium)

Let the position vectors of three vertices of a triangle be $4 \vec{p}+\vec{q}-3 \vec{r},-5 \vec{p}+\vec{q}+2 \vec{r}$ and $2 \vec{p}-\vec{q}+2 \vec{r}$. If the position vectors of the orthocenter and the circumcenter of the triangle are $\frac{\vec{p}+\vec{q}+\vec{r}}{4}$ and $\alpha \vec{p}+\beta \vec{q}+\gamma \vec{r}$ respectively, then $\alpha+2 \beta+5 \gamma$ is equal to :

A. 4
B. 3
C. 1
D. 6

**Answer:** B

<details><summary>Solution</summary>

We know that,

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7c1ldse/7b516524-27be-47be-9dfd-ab85c6645c7d/8ed102e0-eed2-11ef-81d9-610d814056f7/file-jaoe38c1m7c1ldsf.png)

$$\begin{aligned}
&\begin{aligned}
& \mathrm{O} \text { (orthocentre) } \frac{\overrightarrow{\mathrm{p}}+\overrightarrow{\mathrm{q}}+\overrightarrow{\mathrm{r}}}{4} \\
& \mathrm{C}(\text { circum centre) } \alpha \overrightarrow{\mathrm{p}}+\beta \overrightarrow{\mathrm{q}}+\gamma \overrightarrow{\mathrm{r}} \\
& \mathrm{C} \text { (centroid) }=\frac{\overrightarrow{\mathrm{p}}+\overrightarrow{\mathrm{q}}+\overrightarrow{\mathrm{r}}}{3}
\end{aligned}\\
&\text { by relation }\\
&\begin{aligned}
& \Rightarrow 2(\alpha \overrightarrow{\mathrm{p}}+\beta \overrightarrow{\mathrm{q}}+\gamma \overrightarrow{\mathrm{r}})+\frac{\overrightarrow{\mathrm{p}}+\overrightarrow{\mathrm{q}}+\overrightarrow{\mathrm{r}}}{4}=3\left(\frac{\overrightarrow{\mathrm{p}}+\overrightarrow{\mathrm{q}}+\overrightarrow{\mathrm{r}}}{3}\right) \\
& \Rightarrow 8(\alpha \overrightarrow{\mathrm{p}}+\beta \overrightarrow{\mathrm{q}}+\gamma \overrightarrow{\mathrm{r}})=3(\overrightarrow{\mathrm{p}}+\overrightarrow{\mathrm{q}}+\overrightarrow{\mathrm{r}}) \\
& \Rightarrow 8 \alpha=3,8 \beta=3,8 \gamma=3 \\
& \alpha=\frac{3}{8}, \beta=\frac{3}{8}, \gamma=\frac{3}{8} \\
& \therefore \alpha+2 \beta+3 \gamma \\
& \frac{3}{8}+\frac{6}{8}+\frac{15}{8}=\frac{24}{8}=3
\end{aligned}
\end{aligned}$$

</details>

---

### Q42. (JEE MAIN 2025 · medium)

Let $\overrightarrow{\mathrm{a}}=3 \hat{i}-\hat{j}+2 \hat{k}, \overrightarrow{\mathrm{~b}}=\overrightarrow{\mathrm{a}} \times(\hat{i}-2 \hat{k})$ and $\overrightarrow{\mathrm{c}}=\overrightarrow{\mathrm{b}} \times \hat{k}$. Then the projection of $\overrightarrow{\mathrm{c}}-2 \hat{j}$ on $\vec{a}$ is :

A. $2 \sqrt{7}$
B. $3 \sqrt{7}$
C. $\sqrt{14}$
D. $2 \sqrt{14}$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \overrightarrow{\mathrm{b}}=\overrightarrow{\mathrm{a}} \times(\hat{\mathrm{i}}-3 \hat{\mathrm{k}}) \\
& =\left|\begin{array}{ccc}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
3 & -1 & 2 \\
1 & 0 & -2
\end{array}\right|=2 \hat{\mathrm{i}}+8 \hat{\mathrm{j}}+\hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{c}}=\overrightarrow{\mathrm{b}} \times \hat{\mathrm{k}}=8 \hat{\mathrm{i}}-2 \hat{\mathrm{j}} \\
& \overrightarrow{\mathrm{c}}-2 \hat{\mathrm{j}}=8 \hat{\mathrm{i}}-4 \hat{\mathrm{j}}
\end{aligned}\\
&\text { Projection of }(\hat{i}-2 \hat{j}) \text { on } \vec{a}\\
&\begin{aligned}
& (\overrightarrow{\mathrm{c}}-2 \hat{\mathrm{j}}) \cdot \hat{\mathrm{a}}=\frac{\langle 8,-4,0\rangle \cdot\langle 3,-1,2\rangle}{\sqrt{14}} \\
& =\frac{28}{\sqrt{14}}=2 \sqrt{14}
\end{aligned}
\end{aligned}$$

</details>

---

### Q43. (JEE MAIN 2025 · medium)

Let $\vec{a}=\hat{i}+2 \hat{j}+3 \hat{k}, \vec{b}=3 \hat{i}+\hat{j}-\hat{k}$ and $\vec{c}$ be three vectors such that $\vec{c}$ is coplanar with $\vec{a}$ and $\vec{b}$. If the vector $\vec{C}$ is perpendicular to $\vec{b}$ and $\vec{a} \cdot \vec{c}=5$, then $|\vec{c}|$ is equal to

A. $\sqrt{\frac{11}{6}}$
B. $\frac{1}{3 \sqrt{2}}$
C. 18
D. 16

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \overrightarrow{\mathrm{c}}=\lambda(\overrightarrow{\mathrm{b}} \times(\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}})) \\
& =\lambda((\overrightarrow{\mathrm{b}} \cdot \overrightarrow{\mathrm{~b}}) \overrightarrow{\mathrm{a}}-(\overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{~b}}) \overrightarrow{\mathrm{b}}) \\
& =\lambda(11 \overrightarrow{\mathrm{a}}-2 \overrightarrow{\mathrm{~b}})=\lambda(11 \mathrm{i}+22 \mathrm{j}+33 \mathrm{k}-6 \mathrm{i}-2 \mathrm{j}+2 \mathrm{k}) \\
& =\lambda(5 \mathrm{i}+20 \mathrm{j}+35 \mathrm{k}) \\
& =5 \lambda(5 \mathrm{i}+4 \mathrm{j}+7 \mathrm{k}) \\
& =\text { Given } \overrightarrow{\mathrm{c}} \cdot \overrightarrow{\mathrm{a}}=5 \\
& =5 \lambda(1+8+21)=5=\lambda=\frac{1}{30} \\
& \Rightarrow \overrightarrow{\mathrm{c}}=\frac{1}{6}(\mathrm{i}+4 \mathrm{j}+7 \mathrm{k}) \\
& |\overrightarrow{\mathrm{c}}|=\frac{\sqrt{1+16+49}}{6}=\sqrt{\frac{11}{6}}
\end{aligned}$$

</details>

---

### Q44. (JEE MAIN 2025 · medium)

Let the point A divide the line segment joining the points $\mathrm{P}(-1,-1,2)$ and $\mathrm{Q}(5,5,10)$ internally in the ratio $r: 1(r>0)$. If O is the origin and $(\overrightarrow{\mathrm{OQ}} \cdot \overrightarrow{\mathrm{OA}})-\frac{1}{5}|\overrightarrow{\mathrm{OP}} \times \overrightarrow{\mathrm{OA}}|^2=10$, then the value of r is :

A. $\sqrt7$
B. 14
C. 7
D. 3

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \mathrm{A} \equiv\left(\frac{5 \mathrm{r}-1}{\mathrm{r}+1}, \frac{5 \mathrm{r}-1}{\mathrm{r}+1}, \frac{10 \mathrm{r}+2}{\mathrm{r}+1}\right) \\
& (\overrightarrow{\mathrm{OQ}} \cdot \overrightarrow{\mathrm{OA}})-\frac{|\overrightarrow{\mathrm{OP}} \times \overrightarrow{\mathrm{OA}}|^2}{5}=10 \quad\text{.... (1)}\\
& \overrightarrow{\mathrm{OQ}} \cdot \overrightarrow{\mathrm{OA}}=\frac{10}{\mathrm{r}+1}(15 \mathrm{r}+1) \\
& |\overrightarrow{\mathrm{OP}} \times \overrightarrow{\mathrm{OA}}|^2=\frac{\mathrm{r}^2}{(\mathrm{r}+1)^2}(800)
\end{aligned}\\
&\text { so by equation (1) }\\
&\begin{aligned}
& \frac{10}{r+1}(15 r+1)-\frac{1}{5} \frac{r^2(800)}{(r+1)^2}=10 \\
& 2 r^2-14 r=0 \\
& r=7, r \neq 0
\end{aligned}
\end{aligned}$$

</details>

---

### Q45. (JEE MAIN 2025 · hard)

Let the position vectors of the vertices $\mathrm{A}, \mathrm{B}$ and C of a tetrahedron ABCD be $\hat{\mathbf{i}}+2 \hat{\mathbf{j}}+\hat{\mathrm{k}}, \hat{\mathrm{i}}+3 \hat{\mathrm{j}}-2 \hat{k}$ and $2 \hat{i}+\hat{j}-\hat{k}$ respectively. The altitude from the vertex $D$ to the opposite face $A B C$ meets the median line segment through $A$ of the triangle $A B C$ at the point $E$. If the length of $A D$ is $\frac{\sqrt{110}}{3}$ and the volume of the tetrahedron is $\frac{\sqrt{805}}{6 \sqrt{2}}$, then the position vector of E is

A. $\frac{1}{6}(7 \hat{\mathrm{i}}+12 \hat{\mathrm{j}}+\hat{\mathrm{k}})$
B. $\frac{1}{12}(7 \hat{\mathrm{i}}+4 \hat{\mathrm{j}}+3 \hat{\mathrm{k}})$
C. $\frac{1}{6}(12 \hat{i}+12 \hat{j}+\hat{k})$
D. $\frac{1}{2}(\hat{i}+4 \hat{j}+7 \hat{k})$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7ee9s2v/074c1631-b916-4330-ae49-84e59f47ad4b/b41fb770-f01d-11ef-8bab-8f0dfe24a41b/file-jaoe38c1m7ee9s2w.png)

Area of $\triangle \mathrm{ABC}=\frac{1}{2}|\overrightarrow{\mathrm{AB}} \times \overrightarrow{\mathrm{AC}}|$

$$=\frac{1}{2}|5 \hat{\mathrm{i}}+3 \hat{\mathrm{j}}+\hat{\mathrm{k}}|=\frac{1}{2} \sqrt{35}$$

volume of tetrahedron

$$\begin{aligned}
& =\frac{1}{3} \times \text { Base area } \times \mathrm{h}=\frac{\sqrt{805}}{6 \sqrt{2}} \\
& \frac{1}{3} \times \frac{1}{2} \sqrt{35} \times \mathrm{h}=\frac{\sqrt{805}}{6 \sqrt{2}} \\
& \mathrm{~h}=\sqrt{\frac{23}{2}}
\end{aligned}$$

$$\mathrm{AE}^2=\mathrm{AD}^2-\mathrm{DE}^2=\frac{13}{18} \therefore \mathrm{AE}=\sqrt{\frac{13}{18}}$$

$$\begin{aligned}
& \overrightarrow{\mathrm{AE}}=|\mathrm{AE}| \cdot\left(\frac{\hat{\mathrm{i}}-5 \hat{\mathrm{k}}}{\sqrt{26}}\right) \\
& =\sqrt{\frac{13}{18}} \cdot\left(\frac{\hat{\mathrm{i}}-5 \hat{\mathrm{k}}}{\sqrt{26}}\right) \\
& =\sqrt{\frac{13}{18}} \cdot\left(\frac{\hat{\mathrm{i}}-5 \hat{\mathrm{k}}}{\sqrt{26}}\right)=\frac{\hat{\mathrm{i}}-5 \hat{\mathrm{k}}}{6} \\
& \text { P.V. of } \mathrm{E}=\frac{\hat{\mathrm{i}}-5 \hat{\mathrm{k}}}{6}+\hat{\mathrm{i}}+2 \hat{\mathrm{j}}+\hat{\mathrm{k}}=\frac{1}{6}(7 \hat{\mathrm{i}}+12 \hat{\mathrm{j}}+\hat{\mathrm{k}})
\end{aligned}$$

</details>

---

### Q46. (JEE MAIN 2025 · hard)

Let the arc $A C$ of a circle subtend a right angle at the centre $O$. If the point $B$ on the arc $A C$, divides the arc $A C$ such that $\frac{\text { length of } \operatorname{arc} A B}{\text { length of } \operatorname{arc} B C}=\frac{1}{5}$, and $\overrightarrow{O C}=\alpha \overrightarrow{O A}+\beta \overrightarrow{O B}$, then $\alpha+\sqrt{2}(\sqrt{3}-1) \beta$ is equal to

A. $2 \sqrt{3}$
B. $5 \sqrt{3}$
C. $2+\sqrt{3}$
D. $2-\sqrt{3}$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7ea7r2a/4d2148a5-ace9-43e4-b042-174504d81874/d7343a20-f00d-11ef-9717-875b14a45511/file-jaoe38c1m7ea7r2b.png)

$$\begin{aligned}
& \overrightarrow{\mathrm{c}}=\alpha \overrightarrow{\mathrm{a}}+\beta \overrightarrow{\mathrm{b}} \ldots .(1) \\
& \overrightarrow{\mathrm{a}} . \overrightarrow{\mathrm{c}}=\alpha \overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{a}}+\beta \overrightarrow{\mathrm{b}} \cdot \overrightarrow{\mathrm{a}} \\
& 0=\alpha+\beta \cos 15^{\circ} \ldots .(2) \\
& (1) \Rightarrow \overrightarrow{\mathrm{b}} \cdot \overrightarrow{\mathrm{c}}=\alpha \overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{~b}}+\beta \overrightarrow{\mathrm{b}} \cdot \overrightarrow{\mathrm{~b}} \\
& \Rightarrow \cos 75^{\circ}=\alpha \cos 15^{\circ}+\beta \ldots .(3) \\
& (2) \&(3) \Rightarrow \cos 75^{\circ}=-\beta \cos ^2 15^{\circ}+\beta
\end{aligned}$$

$$\begin{aligned}
& \beta=\frac{\cos 75^{\circ}}{\sin ^2 15^{\circ}}=\frac{1}{\sin 15^{\circ}}=\frac{2 \sqrt{2}}{\sqrt{3}-1} \\
& (2) \Rightarrow \alpha=\frac{-\cos 15^{\circ}}{\sin 15^{\circ}}=\frac{-(\sqrt{3}+1)}{(\sqrt{3}-1)} \\
& \therefore \overrightarrow{\mathrm{c}}=\frac{-(\sqrt{3}+1)}{(\sqrt{3}-1)} \overrightarrow{\mathrm{a}}+\left(\frac{2 \sqrt{2}}{\sqrt{3}-1}\right) \overrightarrow{\mathrm{b}}
\end{aligned}$$

Now

$$\begin{aligned}
& \alpha+\sqrt{2}(\sqrt{3}-1) \beta=\frac{-(\sqrt{3}+1)}{(\sqrt{3}-1)}+\frac{\sqrt{2}(\sqrt{3}-1) \cdot 2 \sqrt{2}}{\sqrt{3}-1} \\
& =\frac{-(\sqrt{3}+1)^2}{2}+4 \\
& =\frac{-3-1-2 \sqrt{3}+8}{2} \\
& =2-\sqrt{3}
\end{aligned}$$

</details>

---

### Q47. (JEE MAIN 2025 · medium)

Let $\vec{a}$ and $\vec{b}$ be two unit vectors such that the angle between them is $\frac{\pi}{3}$. If $\lambda \vec{a}+2 \vec{b}$ and $3 \vec{a}-\lambda \vec{b}$ are perpendicular to each other, then the number of values of $\lambda$ in $[-1,3]$ is :

A. 1
B. 3
C. 2
D. 0

**Answer:** D

<details><summary>Solution</summary>

We are given two unit vectors $$\vec{a}$$ and $$\vec{b}$$ with an angle of $$\frac{\pi}{3}$$ between them. This means:

$$\vec{a} \cdot \vec{a} = \vec{b} \cdot \vec{b} = 1$$ (since they are unit vectors)

$$\vec{a} \cdot \vec{b} = \cos\frac{\pi}{3} = \frac{1}{2}$$

We need to find the number of values of $$\lambda$$ in the interval $$[-1, 3]$$ for which the vectors $$\lambda \vec{a}+2 \vec{b}$$ and $$3 \vec{a}-\lambda \vec{b}$$ are perpendicular, meaning their dot product is zero.

Here’s how to solve the problem step by step:

Set up the perpendicular condition by equating the dot product to zero:

$$(\lambda \vec{a}+2 \vec{b})\cdot(3\vec{a}-\lambda \vec{b}) = 0.$$ 

Expand the dot product using the distributive property:

$$\begin{align*}    (\lambda \vec{a}+2 \vec{b})\cdot(3\vec{a}-\lambda \vec{b}) &= \lambda \cdot 3 (\vec{a}\cdot\vec{a}) - \lambda^2 (\vec{a}\cdot\vec{b}) + 2\cdot 3 (\vec{b}\cdot\vec{a}) - 2\lambda (\vec{b}\cdot\vec{b})\\[1mm]    &= 3\lambda - \lambda^2\left(\frac{1}{2}\right) + 6\left(\frac{1}{2}\right) - 2\lambda\\[1mm]    &= 3\lambda - \frac{\lambda^2}{2} + 3 - 2\lambda.    \end{align*}$$

Simplify the expression:

$$3\lambda - 2\lambda = \lambda,$$

so the equation becomes:

$$\lambda - \frac{\lambda^2}{2} + 3 = 0.$$

Multiply the entire equation by 2 to eliminate the fraction:

$$2\lambda - \lambda^2 + 6 = 0,$$

which can be rearranged as:

$$-\lambda^2 + 2\lambda + 6 = 0.$$

Multiply both sides by -1 to get a standard quadratic form:

$$\lambda^2 - 2\lambda - 6 = 0.$$

Solve the quadratic equation using the quadratic formula:

$$\lambda = \frac{2 \pm \sqrt{(-2)^2 - 4\cdot1\cdot(-6)}}{2} = \frac{2 \pm \sqrt{4+24}}{2} = \frac{2 \pm \sqrt{28}}{2}.$$

Notice that:

$$\sqrt{28} = 2\sqrt{7},$$

thus:

$$\lambda = \frac{2 \pm 2\sqrt{7}}{2} = 1 \pm \sqrt{7}.$$

Evaluate the solutions numerically:

$$\lambda = 1 + \sqrt{7} \approx 1 + 2.6458 \approx 3.6458,$$

$$\lambda = 1 - \sqrt{7} \approx 1 - 2.6458 \approx -1.6458.$$

Check if the solutions are in the interval $$[-1, 3]$$:

$$1 + \sqrt{7} \approx 3.6458$$ is greater than 3.

$$1 - \sqrt{7} \approx -1.6458$$ is less than -1.

Since neither value lies within the interval $$[-1, 3]$$, there are no valid values of $$\lambda$$ in that interval.

Therefore, the number of values of $$\lambda$$ in the interval $$[-1, 3]$$ is:

0

</details>

---

### Q48. (JEE MAIN 2025 · medium)

Let the three sides of a triangle ABC be given by the vectors $2 \hat{i}-\hat{j}+\hat{k}, \hat{i}-3 \hat{j}-5 \hat{k}$ and $3 \hat{i}-4 \hat{j}-4 \hat{k}$. Let $G$ be the centroid of the triangle $A B C$. Then $6\left(|\overrightarrow{\mathrm{AG}}|^2+|\overrightarrow{\mathrm{BG}}|^2+|\overrightarrow{\mathrm{CG}}|^2\right)$ is equal to __________.


**Answer:** 164

<details><summary>Solution</summary>

$$\begin{aligned}
&\text { Assuming Vertex } A \text { to be origin }\\
&\begin{aligned}
& \vec{A}=\vec{a}_1=\overrightarrow{0} \\
& \vec{B}=\vec{a}_1+\vec{u}=\vec{u}=2 \hat{i}-\hat{j}+\hat{k} \\
& \vec{C}=\vec{a}_1+\vec{v}=\vec{v}=3 \hat{i}-4 \hat{j}-4 \hat{k}
\end{aligned}
\end{aligned}$$

One solving

$\vec{A}=\overrightarrow{0}, \vec{B}=2 \hat{i}-\hat{j}+\hat{k}$ and $\vec{C}=3 \hat{i}-4 \hat{j}-4 \hat{k}$, are the position vector of vertices $A B$ and $C$ respectively.

$$\begin{aligned}
& \vec{G}=\frac{1}{3}(\vec{A}+\vec{B}+\vec{C})=\frac{1}{3}(\overrightarrow{0}+\vec{B}+\vec{C})=\frac{1}{3}(\vec{B}+\vec{C}) \\
& \Rightarrow \vec{G}=\frac{5}{3} \hat{i}-\frac{5}{3} \hat{j}-\hat{k} \\
& \overrightarrow{A G}=\vec{G}-\vec{A}=\vec{G} \\
& |\overrightarrow{A G}|^2=\left(\frac{5}{3}\right)^2+\left(\frac{5}{3}\right)^2+(1)^2=\frac{25}{9}+\frac{25}{9}+1=\frac{50}{9}+1=\frac{59}{9} \\
& \overrightarrow{B C}=\vec{G}-\vec{B} \\
& \vec{B}=2 \hat{i}-\hat{j}+\hat{k} \\
& |\overrightarrow{B G}|^2=\left(\frac{1}{3}\right)^3+\left(\frac{2}{3}\right)^2+4=\frac{1}{9}+\frac{4}{9}+4=\frac{5}{9}+4=\frac{41}{9} \\
& \overrightarrow{C G}=\vec{G}-\vec{C} \\
& \vec{C}=3 \hat{i}-4 \hat{j}-4 \hat{k} \\
& \left.\overrightarrow{C G}\right|^2=\left(\frac{4}{3}\right)^2+\left(\frac{7}{3}\right)^2+9=\frac{16}{9}+\frac{49}{9}+9=\frac{65}{9}+9=\frac{65}{9}+\frac{81}{9}=\frac{146}{9}
\end{aligned}$$

$6\left(|\overrightarrow{A G}|^2+|\overrightarrow{B G}|^2+|\overrightarrow{C G}|^2\right)=6 \cdot\left(\frac{59}{9}+\frac{41}{9}+\frac{146}{9}\right)=6 \cdot \frac{246}{9}=164$

</details>

---

### Q49. (JEE MAIN 2025 · medium)

Let $\vec{a}=\hat{i}+2 \hat{j}+\hat{k}, \vec{b}=3 \hat{i}-3 \hat{j}+3 \hat{k}, \vec{c}=2 \hat{i}-\hat{j}+2 \hat{k}$ and $\vec{d}$ be a vector such that $\vec{b} \times \vec{d}=\vec{c} \times \vec{d}$ and $\vec{a} \cdot \vec{d}=4$. Then $|(\vec{a} \times \vec{d})|^2$ is equal to___________.


**Answer:** 128

<details><summary>Solution</summary>

**Given Conditions :**

The condition $\vec{b} \times \vec{d} = \vec{c} \times \vec{d}$ implies that $(\vec{b} - \vec{c}) \times \vec{d} = 0$. 

This indicates that $\vec{d}$ is parallel to $\vec{b} - \vec{c}$.

**Expressing $\vec{b} - \vec{c}$:**

Calculate $\vec{b} - \vec{c} = (3 \hat{i} - 3 \hat{j} + 3 \hat{k}) - (2 \hat{i} - \hat{j} + 2 \hat{k}) = \hat{i} - 2 \hat{j} + \hat{k}$.

**Express $\vec{d}$:**

Since $\vec{d}$ is parallel to $\vec{b} - \vec{c}$, let $\vec{d} = \lambda(\hat{i} - 2 \hat{j} + \hat{k})$.

**Using the condition $\vec{a} \cdot \vec{d} = 4$:**

Compute $\vec{a} \cdot \vec{d} = (\hat{i} + 2 \hat{j} + \hat{k}) \cdot (\lambda(\hat{i} - 2 \hat{j} + \hat{k}))$.

This simplifies to $\lambda(1 \cdot 1 + 2 \cdot (-2) + 1 \cdot 1) = \lambda(1 - 4 + 1) = -2\lambda$.

Set $-2\lambda = 4$,  which gives $\lambda = -2$.

**Determine $\vec{d}$ using $\lambda$:**

Therefore, $\vec{d} = -2(\hat{i} - 2 \hat{j} + \hat{k}) = -2 \hat{i} + 4 \hat{j} - 2 \hat{k}$.

**Calculate $\vec{a} \times \vec{d}$:**

Use the determinant form for the cross product: 

$      \vec{a} \times \vec{d} = \begin{vmatrix}      \hat{i} & \hat{j} & \hat{k} \\      1 & 2 & 1 \\      -2 & 4 & -2       \end{vmatrix}      $

Calculate the determinant:

For $\hat{i}$: $(2 \times -2) - (1 \times 4) = -4 - 4 = -8$

For $\hat{j}$: $(-(1 \times -2) - (1 \times -2)) = 2 - 2 = 0$

For $\hat{k}$: $(1 \times 4) - (2 \times -2) = 4 + 4 = 8$

Thus, $\vec{a} \times \vec{d} = -8 \hat{i} + 0 \hat{j} + 8 \hat{k}$.

**Calculate the magnitude squared:**

Find $|\vec{a} \times \vec{d}|^2 = (-8)^2 + 0^2 + 8^2 = 64 + 0 + 64 = 128$.

Therefore, $|(\vec{a} \times \vec{d})|^2 = 128$.

</details>

---

### Q50. (JEE MAIN 2025 · medium)

Let $\vec{a}=\hat{i}+\hat{j}+\hat{k}, \vec{b}=3 \hat{i}+2 \hat{j}-\hat{k}, \vec{c}=\lambda \hat{j}+\mu \hat{k}$ and $\hat{d}$ be a unit vector such that $\vec{a} \times \hat{d}=\vec{b} \times \hat{d}$ and $\vec{c} \cdot \hat{d}=1$. If $\vec{c}$ is perpendicular to $\vec{a}$, then $|3 \lambda \hat{d}+\mu \vec{c}|^2$ is equal to________


**Answer:** 5

<details><summary>Solution</summary>

Given the vectors $\vec{a} = \hat{i} + \hat{j} + \hat{k}$ and $\vec{b} = 3 \hat{i} + 2 \hat{j} - \hat{k}$, along with $\vec{c} = \lambda \hat{j} + \mu \hat{k}$, and $\hat{d}$ being a unit vector such that $\vec{a} \times \hat{d} = \vec{b} \times \hat{d}$ and $\vec{c} \cdot \hat{d} = 1$, we proceed as follows:

**Determine $\hat{d}$:**

Since $\vec{a} \times \hat{d} = \vec{b} \times \hat{d}$, we have:

$    (\vec{a} - \vec{b}) \times \hat{d} = 0    $

Thus, $\hat{d}$ is parallel to $\vec{a} - \vec{b}$. Calculate:

$    \vec{a} - \vec{b} = (-2 \hat{i} + \hat{j} + 2 \hat{k})    $

Therefore, we can express $\hat{d}$ as:

$    \hat{d} = \frac{-2}{3} \hat{i} - \frac{1}{3} \hat{j} + \frac{2}{3} \hat{k}    $

**Solve for $\lambda$ and $\mu$:**

Using the condition $\vec{c} \cdot \hat{d} = 1$:

$    \frac{-\lambda}{3} + \frac{2 \mu}{3} = 1    $

Simplify to:

$    -\lambda + 2\mu = 3 \quad \text{...(i)}    $

Since $\vec{c}$ is perpendicular to $\vec{a}$:

$    \vec{c} \cdot \vec{a} = 0    $

Which gives:

$    \lambda + \mu = 0 \quad \Rightarrow \lambda = -\mu    $

Substitute $\lambda = -\mu$ into equation (i):

$    \mu + 2\mu = 3 \quad \Rightarrow 3\mu = 3 \quad \Rightarrow \mu = 1    $

Therefore, $\lambda = -1$.

**Find $|3 \lambda \hat{d} + \mu \vec{c}|^2$:**

Calculate:

$    |3 \lambda \hat{d} + \mu \vec{c}|^2 = 9 \lambda^2 |\hat{d}|^2 + \mu^2 |\vec{c}|^2 + 2 \cdot 3 \cdot \lambda \cdot \mu \cdot \vec{c} \cdot \vec{d}    $

Substituting the determined values:

$ |\hat{d}|^2 = 1 $ (since $\hat{d}$ is a unit vector)

$ \vec{c} \cdot \vec{d} = 1 $

Thus:

$    = 9(-1)^2 \cdot 1 + 1^2 \cdot (1^2 + 1^2) + 2 \cdot 3 \cdot (-1) \cdot 1 \cdot 1    $

$    = 9 + 2 - 6    $

$    = 5    $

Hence, $|3 \lambda \hat{d} + \mu \vec{c}|^2 = 5$.

</details>

---

### Q51. (JEE MAIN 2025 · hard)

Let $\vec{a}=\hat{\mathrm{i}}+\hat{\mathrm{j}}+\hat{\mathrm{k}}, \overrightarrow{\mathrm{b}}=2 \hat{\mathrm{i}}+2 \hat{\mathrm{j}}+\hat{\mathrm{k}}$ and $\overrightarrow{\mathrm{d}}=\vec{a} \times \overrightarrow{\mathrm{b}}$. If $\overrightarrow{\mathrm{c}}$ is a vector such that $\vec{a} \cdot \overrightarrow{\mathrm{c}}=|\overrightarrow{\mathrm{c}}|$, $|\overrightarrow{\mathrm{c}}-2 \vec{a}|^2=8$ and the angle between $\overrightarrow{\mathrm{d}}$ and $\overrightarrow{\mathrm{c}}$ is $\frac{\pi}{4}$, then $|10-3 \overrightarrow{\mathrm{~b}} \cdot \overrightarrow{\mathrm{c}}|+|\overrightarrow{\mathrm{d}} \times \overrightarrow{\mathrm{c}}|^2$ is equal to _________.


**Answer:** 6

<details><summary>Solution</summary>

$$\begin{aligned}
& \overrightarrow{\mathrm{a}}=\hat{\mathrm{i}}+\hat{\mathrm{j}}+\hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{~b}}=2 \hat{\mathrm{i}}+2 \hat{\mathrm{j}}+\hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{~d}}=\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}} \\
& =-\hat{\mathrm{i}}+\hat{\mathrm{j}} \\
& |\overrightarrow{\mathrm{c}}-2 \overrightarrow{\mathrm{a}}|^2=8 \\
& |\mathrm{c}|^2+4|\mathrm{a}|^2-4(\mathrm{a} \cdot \mathrm{c})=8 \\
& \mathrm{c}^2+12-4 \mathrm{c}=8 \\
& \mathrm{c}^2-4 \mathrm{c}+4=0 \\
& |\mathrm{c}|=2 \\
& \overrightarrow{\mathrm{~d}}=\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}} \\
& \overrightarrow{\mathrm{~d}} \times \overrightarrow{\mathrm{c}}=(\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}})^2 \times \overrightarrow{\mathrm{c}} \\
& \left(|\mathrm{~d}||\mathrm{c}| \sin \frac{\pi}{4}\right)^2=((\mathrm{a} \cdot \mathrm{c}) \cdot \mathrm{b}-(\mathrm{b} \cdot \mathrm{c}) \cdot \mathrm{a})^2 \\
& 4=4 \mathrm{~b}^2+(\mathrm{b} \cdot \mathrm{c})^2 2(\mathrm{a})^2-2(\mathrm{~b} \cdot \mathrm{c})(\mathrm{a} \cdot \mathrm{~b})
\end{aligned}$$

$$\begin{aligned}
&\text { Let } \mathrm{b} . \mathrm{c}=\mathrm{x}\\
&\begin{aligned}
& 4=36+3 x^2-20 x \\
& 3 x^2-20 x+32=0 \\
& 3 x^2-12 x-8 x+32=0 \\
& x=\frac{8}{3}, 4 \\
& \text { b.c }=\frac{8}{3}, 4 \\
& \text { b.c }=\frac{8}{3} \\
& \text { Now }|10-3 \mathrm{~b} . \mathrm{c}|+|\mathrm{d} \times \mathrm{c}|^2 \\
& |10-8|+(2)^2 \\
& \Rightarrow 6 \text { Ans. }
\end{aligned}
\end{aligned}$$

</details>

---

### Q52. (JEE MAIN 2025 · medium)

Let $\vec{c}$ be the projection vector of $\vec{b}=\lambda \hat{i}+4 \hat{k}, \lambda>0$, on the vector $\vec{a}=\hat{i}+2 \hat{j}+2 \hat{k}$. If $|\vec{a}+\vec{c}|=7$, then the area of the parallelogram formed by the vectors $\vec{b}$ and $\vec{c}$ is _________.


**Answer:** 16

<details><summary>Solution</summary>

To find the projection vector $\vec{c}$ of $\vec{b} = \lambda \hat{i} + 4 \hat{k}$ (where $\lambda > 0$) onto vector $\vec{a} = \hat{i} + 2 \hat{j} + 2 \hat{k}$, we use the formula for the projection of a vector:

$ \vec{c} = \left(\frac{\vec{b} \cdot \vec{a}}{|\vec{a}|^2}\right) \vec{a} $

Calculate the dot product $\vec{b} \cdot \vec{a}$:

$ \vec{b} \cdot \vec{a} = (\lambda \hat{i} + 4 \hat{k}) \cdot (\hat{i} + 2 \hat{j} + 2 \hat{k}) = \lambda \cdot 1 + 4 \cdot 2 = \lambda + 8 $

Calculate the magnitude of $\vec{a}$:

$ |\vec{a}| = \sqrt{1^2 + 2^2 + 2^2} = \sqrt{9} = 3 $

Now substitute to find $\vec{c}$:

$ \vec{c} = \left(\frac{\lambda + 8}{9}\right)(\hat{i} + 2 \hat{j} + 2 \hat{k}) $

We know that the magnitude $|\vec{a} + \vec{c}| = 7$. Thus, substituting $\vec{c}$ in this equation, we resolve it to find $\lambda$:

$ |\vec{a} + \vec{c}| = 7 \Rightarrow (\lambda = 4) $

This indicates that $\lambda$ has a value of 4.

Next, calculating the area of the parallelogram formed by vectors $\vec{b}$ and $\vec{c}$ involves finding the cross product $|\vec{b} \times \vec{c}|$:

$ \vec{b} = 4\hat{i} + 4\hat{k}, \quad \vec{c} = \left(\frac{12}{9}\right)(\hat{i} + 2\hat{j} + 2\hat{k}) = \left(\frac{4}{3}\right)\hat{i} + \left(\frac{8}{3}\right)\hat{j} + \left(\frac{8}{3}\right)\hat{k} $

The cross product is:

$ \vec{b} \times \vec{c} = \left|\begin{array}{ccc}  \hat{\imath} & \hat{\jmath} & \hat{k} \\  \frac{4}{3} & \frac{8}{3} & \frac{8}{3} \\  4 & 0 & 4  \end{array}\right| $

Solving the determinant:

$ \vec{b} \times \vec{c} = \left( \left( \frac{8}{3} \times 4 - 0 \times \frac{8}{3} \right)\hat{i} - \left(\frac{4}{3} \times 4 - 4 \times \frac{8}{3} \right)\hat{j} + \left( \frac{4}{3} \times 0 - \frac{8}{3} \times 4 \right)\hat{k} \right) $

$ = \left(\frac{32}{3}\hat{i} + 0\hat{j} + (-\frac{32}{3})\hat{k}\right) $

Then, the magnitude is calculated as:

$ |\vec{b} \times \vec{c}| = \sqrt{\left(\frac{32}{3}\right)^2 + 0 + \left(-\frac{32}{3}\right)^2} = \sqrt{\left(\frac{32}{3}\right)^2 + \left(\frac{32}{3}\right)^2} = \sqrt{\frac{2048}{9}} $

$ = \frac{\sqrt{2048}}{3} = \frac{16}{3} \times 3 \approx 16 $

Therefore, the area of the parallelogram formed by $\vec{b}$ and $\vec{c}$ is 16.

</details>

---

### Q53. (JEE ADVANCED 2025 · hard)

Let $\vec{w} = \hat{i} + \hat{j} - 2\hat{k}$, and $\vec{u}$ and $\vec{v}$ be two vectors, such that $\vec{u} \times \vec{v} = \vec{w}$ and $\vec{v} \times \vec{w} = \vec{u}$. Let $\alpha, \beta, \gamma$, and $t$ be real numbers such that 

$\vec{u} = \alpha \hat{i} + \beta \hat{j} + \gamma \hat{k},\ \ \ - t \alpha + \beta + \gamma = 0,\ \ \ \alpha - t \beta + \gamma = 0,\ \ \ \alpha + \beta - t \gamma = 0.$

Match each entry in List-I to the correct entry in List-II and choose the correct option.

  

    List – I

    List – II

  

  

    (P) $\lvert \vec{v} \rvert^2$ is equal to

    (1) 0

  

  

    (Q) If $\alpha = \sqrt{3}$, then $\gamma^2$ is equal to

    (2) 1

  

  

    (R) If $\alpha = \sqrt{3}$, then $(\beta + \gamma)^2$ is equal to

    (3) 2

  

  

    (S) If $\alpha = \sqrt{2}$, then $t + 3$ is equal to

    (4) 3

  

  

    

    (5) 5

A. (P) $\to$ (2) &emsp; (Q) $\to$ (1) &emsp; (R) $\to$ (4) &emsp; (S) $\to$ (5)
B. (P) $\to$ (2) &emsp; (Q) $\to$ (4) &emsp; (R) $\to$ (3) &emsp; (S) $\to$ (5)
C. (P) $\to$ (2) &emsp; (Q) $\to$ (1) &emsp; (R) $\to$ (4) &emsp; (S) $\to$ (3)
D. (P) $\to$ (5) &emsp; (Q) $\to$ (4) &emsp; (R) $\to$ (1) &emsp; (S) $\to$ (3)

**Answer:** A

<details><summary>Solution</summary>

$\begin{aligned} & \vec{u} \times \vec{v}=\vec{w} \text { and } \vec{v} \times \vec{w}=\vec{u} \\ & \Rightarrow \quad \vec{u}, \vec{v} \text { and } \vec{w} \text { are mutually perpendicular. } \\ & (\vec{v} \times \vec{w}) \times \vec{v}=\vec{w} \\ & \Rightarrow \quad \vec{w}(\vec{v} \cdot \vec{v})-\vec{v}(\vec{v} \cdot \vec{w})=\vec{w} \\ & \Rightarrow \quad \vec{w}\left(|\vec{v}|^2-1\right)-\vec{v}(\vec{v} \cdot \vec{w})=\overrightarrow{0}\end{aligned}$

$\begin{aligned} & \Rightarrow \quad|\vec{v}|^2=1 \text { and } \vec{v} \cdot \vec{w}=0 \\ & |\vec{u}||\vec{v}|=|\omega| \Rightarrow|\vec{u}|=\sqrt{6} \\ & \vec{u} \cdot \vec{w}=0 \Rightarrow \alpha+\beta-2 \gamma=0 \\ & \text { and }-t \alpha+\beta+\gamma=0 .......(i) \\ & \alpha-t \beta+\gamma=0 ........(ii) \\ & \alpha+\beta-t \gamma=0 ........(iii) \\ & \text { (ii) }- \text { (i) } \Rightarrow \quad \alpha(1+t)=(t+1) \beta \\ & \text { (iii) }- \text { (ii) } \Rightarrow \quad \beta(1+t)=(1+t) \gamma \\ & \Rightarrow \quad \alpha(1+t)=\beta(1+t)=\gamma(1+t)\end{aligned}$

either $t=-1$ or $\alpha=\beta=\gamma$

$$ \begin{aligned} & \Rightarrow \quad \sqrt{\alpha^2+\alpha^2+\alpha^2}=\sqrt{6} \\ & \Rightarrow \quad \alpha=\sqrt{2},-t \alpha=-\alpha-\alpha \\ & \Rightarrow \quad t=2 \end{aligned} $$

Since $\alpha=\sqrt{3}$

$$ \begin{aligned} \Rightarrow & t=-1 \\ \Rightarrow & \alpha+\beta+\gamma=0 \\ & \alpha+\beta-2 \gamma=0 \\ \Rightarrow & \gamma=0 \end{aligned} $$

$(\mathrm{Q}) \rightarrow 1$

$$ \begin{aligned} & \alpha+\beta=0 \Rightarrow(\beta+\gamma)=-\alpha \Rightarrow(\beta+\gamma)^2=\alpha^2=3,(\mathrm{R}) \rightarrow 4 \\ & \Rightarrow|\vec{v}|^2=1 \rightarrow(\mathrm{P}) \rightarrow 2 \end{aligned} $$

If $\alpha=\sqrt{3} \Rightarrow \gamma^2=0 \rightarrow(\mathrm{Q}) \rightarrow 1$

If $\alpha=\sqrt{3} \Rightarrow(\beta+\gamma)^2=(\sqrt{3})^2=3,(\mathrm{R}) \rightarrow 4$

If $\alpha=\sqrt{2}, t+3=(2)+3=5$, (S) $\rightarrow 5$

</details>

---

### Q54. (JEE ADVANCED 2025 · hard)

Consider the vectors

$$ \vec{x}=\hat{\imath}+2 \hat{\jmath}+3 \hat{k}, \quad \vec{y}=2 \hat{\imath}+3 \hat{\jmath}+\hat{k}, \quad \text { and } \quad \vec{z}=3 \hat{\imath}+\hat{\jmath}+2 \hat{k} $$

For two distinct positive real numbers $\alpha$ and $\beta$, define

$$ \vec{X}=\alpha \vec{x}+\beta \vec{y}-\vec{z}, \quad \vec{Y}=\alpha \vec{y}+\beta \vec{z}-\vec{x}, \quad \text { and } \quad \vec{Z}=\alpha \vec{z}+\beta \vec{x}-\vec{y} . $$

If the vectors $\vec{X}, \vec{Y}$, and $\vec{Z}$ lie in a plane, then the value of $\alpha+\beta-3$ is ____________.


**Answer:** -2

<details><summary>Solution</summary>

$$ \begin{aligned} & {[\vec{x} \vec{y} \vec{z}]=0} \\ & \Rightarrow\left|\begin{array}{ccc} \alpha & \beta & -1 \\ -1 & \alpha & \beta \\ \beta & -1 & \alpha \end{array}\right| \underbrace{\left|\begin{array}{ccc} 1 & 2 & 3 \\ 2 & 3 & 1 \\ 3 & 1 & 2 \end{array}\right|}_{\neq 0}=0 \\ & \Rightarrow\left(\alpha^3+\beta^3-1\right)-(-\alpha \beta-\alpha \beta-\alpha \beta)=0 \\ & \Rightarrow \alpha^3+\beta^3+3 \alpha \beta=1 \\ & \Rightarrow \alpha^3+\beta^3+(-1)^3=3(\alpha)(\beta)(-1) \\ & \Rightarrow \alpha+\beta-1=0 \end{aligned} $$

So, $\alpha+\beta-3=-2$

</details>

---

### Q55. (JEE ADVANCED 2025 · medium)

For any two points $M$ and $N$ in the $XY$-plane, let $\overrightarrow{MN}$ denote the vector from $M$ to $N$, and $\vec{0}$ denote the zero vector. Let $P, Q$ and $R$ be three distinct points in the $XY$-plane. Let $S$ be a point inside the triangle $\triangle PQR$ such that

$$\overrightarrow{SP} + 5\; \overrightarrow{SQ} + 6\; \overrightarrow{SR} = \vec{0}.$$

Let $E$ and $F$ be the mid-points of the sides $PR$ and $QR$, respectively. Then the value of

$\frac{\text { length of the line segment } E F}{\text { length of the line segment } E S}$

is ________________.


**Answer:** 1.15TO1.25

---

### Q56. (JEE MAIN 2024 · hard)

Between the following two statements:

Statement I : Let $$\vec{a}=\hat{i}+2 \hat{j}-3 \hat{k}$$ and $$\vec{b}=2 \hat{i}+\hat{j}-\hat{k}$$. Then the vector $$\vec{r}$$ satisfying $$\vec{a} \times \vec{r}=\vec{a} \times \vec{b}$$ and $$\vec{a} \cdot \vec{r}=0$$ is of magnitude $$\sqrt{10}$$.

Statement II : In a triangle $$A B C, \cos 2 A+\cos 2 B+\cos 2 C \geq-\frac{3}{2}$$.

A. Both Statement I and Statement II are correct.
B. Both Statement I and Statement II are incorrect.
C. Statement I is correct but Statement II is incorrect.
D. Statement I is incorrect but Statement II is correct.

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \because \quad \forall \text { two vectors } \vec{c} \text { & } \vec{d} \\
& |\vec{c} \times \vec{d}|^2=|\vec{c}|^2|\vec{d}|^2-(\vec{c} \cdot \vec{d})^2 \\
& \text { replacing } \vec{c}=\vec{a} ~\& ~\vec{d}=\vec{r} \\
& \Rightarrow|\vec{a} \times \vec{r}|=|\vec{a}|^2|\vec{r}|^2-(\vec{a} \cdot \vec{r})^2 \\
& \Rightarrow|\vec{a} \times \vec{b}|=|\vec{a}|^2|\vec{r}|^2 \quad(\because \vec{a} \times \vec{r}=\vec{a} \times \vec{b} \text { and } \vec{a} \cdot \vec{r}=0)
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow 35=14|\vec{r}|^2 \\
& \Rightarrow|\vec{r}|=\sqrt{\frac{35}{14}}=\sqrt{\frac{5}{2}} \neq \sqrt{10}
\end{aligned}$$

$$\therefore$$ Statement I is incorrect

Statement II is correct

$$\text { (i.e., } \cos 2 A+\cos 2 B+\cos 2 C \geq-\frac{3}{2} \text { ) }$$

Proof: $$\because(\overrightarrow{O A}+\overrightarrow{O B}+\overrightarrow{O C}) \geq 0\quad \text{..... (1)}$$

and $$|\overrightarrow{O A}|^2=|\overrightarrow{O B}|^2=|\overrightarrow{O C}|^2=R^2\quad \text{..... (2)}$$

Now, using (1), we get

$$|\overrightarrow{O A}|^2+|\overrightarrow{O B}|^2+|\overrightarrow{O C}|^2 +2(\overrightarrow{O A} \cdot \overrightarrow{O B}+\overrightarrow{O B} \cdot \overrightarrow{O C}+\overrightarrow{O C} \cdot \overrightarrow{O A}) \geq 0$$

$$
\begin{aligned}
& \Rightarrow 3 R^2+2 R^2(\cos 2 A+\cos 2 B+\cos 2 C) \geq 0 \\
& \Rightarrow \cos 2 A+\cos 2 B+\cos 2 C \geq-\frac{3}{2}
\end{aligned}
$$

</details>

---

### Q57. (JEE MAIN 2024 · medium)

Let $$\vec{a}=2 \hat{i}+\alpha \hat{j}+\hat{k}, \vec{b}=-\hat{i}+\hat{k}, \vec{c}=\beta \hat{j}-\hat{k}$$, where $$\alpha$$ and $$\beta$$ are integers and $$\alpha \beta=-6$$. Let the values of the ordered pair $$(\alpha, \beta)$$, for which the area of the parallelogram of diagonals $$\vec{a}+\vec{b}$$ and $$\vec{b}+\vec{c}$$ is $$\frac{\sqrt{21}}{2}$$, be $$\left(\alpha_1, \beta_1\right)$$ and $$\left(\alpha_2, \beta_2\right)$$. Then $$\alpha_1^2+\beta_1^2-\alpha_2 \beta_2$$ is equal to

A. 21
B. 24
C. 19
D. 17

**Answer:** C

<details><summary>Solution</summary>

Area of parallelogram whose diagonals are $$\vec{a}+\vec{b}$$ and $$\vec{b}+\vec{c}$$ is

$$\begin{aligned}
& =\frac{1}{2}|(\vec{a}+\vec{b}) \times(\vec{b}+\vec{c})| \\
& =\frac{1}{2}|\vec{a} \times \vec{b}+\vec{a} \times \vec{c}+\vec{b} \times \vec{c}| \\
& =\frac{1}{2}|-2 \beta \hat{i}-2 \hat{j}+(\alpha+\beta) \hat{k}|
\end{aligned}$$

$$=\frac{1}{2} \sqrt{4 \beta^2+4+(\alpha+\beta)^2}$$

Which is given $$\frac{\sqrt{21}}{2}$$

$$\begin{array}{ll}
\therefore & 4 \beta^2+4+(\alpha+\beta)^2=21 \\
\Rightarrow & (\alpha+\beta)^2+4 \beta^2=17 \\
\Rightarrow & \alpha^2+5 \beta^2+2 \alpha \beta=17 \\
\Rightarrow & \alpha^2+5 \beta^2=29 \\
\therefore & (\alpha, \beta) \in\{(3,2),(-3,-2),(-3,2),(3,-2)\} \\
\because & \alpha \beta=-6 \\
\therefore & (\alpha, \beta) \in\{(-3,2),(3,-2)\} \\
\therefore & \alpha_1^2+\beta_1^2-\alpha_2 \beta_2 \\
= & 9+4-(-6)=19
\end{array}$$

</details>

---

### Q58. (JEE MAIN 2024 · medium)

Let three vectors ,$$\overrightarrow{\mathrm{a}}=\alpha \hat{i}+4 \hat{j}+2 \hat{k}, \overrightarrow{\mathrm{b}}=5 \hat{i}+3 \hat{j}+4 \hat{k}, \overrightarrow{\mathrm{c}}=x \hat{i}+y \hat{j}+z \hat{k}$$ form a triangle such that $$\vec{c}=\vec{a}-\vec{b}$$ and the area of the triangle is $$5 \sqrt{6}$$. If $$\alpha$$ is a positive real number, then $$|\vec{c}|^2$$ is equal to:

A. 14
B. 12
C. 16
D. 10

**Answer:** A

<details><summary>Solution</summary>

To solve this, let's start with the given vector equation:

$$\vec{c} = \vec{a} - \vec{b}$$

Given vectors are:

$$\overrightarrow{\mathrm{a}} = \alpha \hat{i} + 4 \hat{j} + 2 \hat{k}$$

$$\overrightarrow{\mathrm{b}} = 5 \hat{i} + 3 \hat{j} + 4 \hat{k}$$

Then, the vector $$\overrightarrow{\mathrm{c}}$$ is:

$$\overrightarrow{\mathrm{c}} = (\alpha \hat{i} + 4 \hat{j} + 2 \hat{k}) - (5 \hat{i} + 3 \hat{j} + 4 \hat{k})$$

$$\overrightarrow{\mathrm{c}} = (\alpha - 5) \hat{i} + (4 - 3) \hat{j} + (2 - 4) \hat{k}$$

$$\overrightarrow{\mathrm{c}} = (\alpha - 5) \hat{i} + 1 \hat{j} - 2 \hat{k}$$

The area of the triangle formed by vectors $$\vec{a}$$ and $$\vec{b}$$ is given by the magnitude of the cross product of $$\vec{a}$$ and $$\vec{b}$$, divided by 2:

$$\text{Area} = \frac{1}{2} |\vec{a} \times \vec{b}| = 5 \sqrt{6}$$

This implies:

$$|\vec{a} \times \vec{b}| = 10 \sqrt{6}$$

Let's find $$\vec{a} \times \vec{b}$$:

$$\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ \alpha & 4 & 2 \\ 5 & 3 & 4 \end{vmatrix} = \hat{i}(4 \cdot 4 - 2 \cdot 3) - \hat{j}(\alpha \cdot 4 - 2 \cdot 5) + \hat{k}(\alpha \cdot 3 - 4 \cdot 5)$$

$$\vec{a} \times \vec{b} = \hat{i}(16 - 6) - \hat{j}(4\alpha - 10) + \hat{k}(3\alpha - 20)$$

$$\vec{a} \times \vec{b} = \hat{i}(10) - \hat{j}(4\alpha - 10) + \hat{k}(3\alpha - 20)$$

Magnitude of $$\vec{a} \times \vec{b}$$:

$$|\vec{a} \times \vec{b}| = \sqrt{10^2 + (4\alpha - 10)^2 + (3\alpha - 20)^2}$$

We know:

$$\sqrt{10^2 + (4\alpha - 10)^2 + (3\alpha - 20)^2} = 10 \sqrt{6}$$

Squaring both sides:

$$100 + (4\alpha - 10)^2 + (3\alpha - 20)^2 = 600$$

$$100 + 16\alpha^2 - 80\alpha + 100 + 9\alpha^2 - 120\alpha + 400 = 600$$

$$25\alpha^2 - 200\alpha + 600 = 600$$

$$25\alpha^2 - 200\alpha = 0$$

$$\alpha^2 - 8\alpha = 0$$

$$\alpha(\alpha - 8) = 0$$

Since $$\alpha$$ is a positive real number:

$$\alpha = 8$$

Then, the vector $$\vec{c}$$ is:

$$\vec{c} = (8 - 5)\hat{i} + 1\hat{j} - 2\hat{k}$$

$$\vec{c} = 3\hat{i} + 1\hat{j} - 2\hat{k}$$

Magnitude squared of $$\vec{c}$$ is:

$$|\vec{c}|^2 = 3^2 + 1^2 + (-2)^2$$

$$|\vec{c}|^2 = 9 + 1 + 4$$

$$|\vec{c}|^2 = 14$$

Therefore, the correct option is:

Option A: 14

</details>

---

### Q59. (JEE MAIN 2024 · medium)

Let $$\overrightarrow{O A}=2 \vec{a}, \overrightarrow{O B}=6 \vec{a}+5 \vec{b}$$ and $$\overrightarrow{O C}=3 \vec{b}$$, where $$O$$ is the origin. If the area of the parallelogram with adjacent sides $$\overrightarrow{O A}$$ and $$\overrightarrow{O C}$$ is 15 sq. units, then the area (in sq. units) of the quadrilateral $$O A B C$$ is equal to:

A. 32
B. 38
C. 35
D. 40

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& 6|\vec{a} \times \vec{b}|=15 \\
& \Rightarrow|\vec{a} \times \vec{b}|=\frac{5}{2}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lw3cizlj/32ca14d9-c7d9-4752-a76d-bc023959c231/e1a4ec70-1043-11ef-9f6c-75804a813f04/file-jaoe38c1lw3cizlk.png)

Area of quadrilateral $$O A B C$$

$$=$$ area of $$\triangle O A C+$$ area of $$\triangle A B C$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lw3cka9k/5af601d2-c9f5-428f-ad0f-ea9fdc1cb8f2/05b19780-1044-11ef-9f6c-75804a813f04/file-jaoe38c1lw3cka9l.png)

$$\begin{aligned}
& =\frac{15}{2}+\frac{1}{2}|(\overrightarrow{A B} \times \overrightarrow{B C})| \\
& =\frac{15}{2}+\frac{1}{2}|(4 \vec{a}+5 \vec{b}) \times(6 \vec{a}+2 \vec{b})| \\
& =\frac{15}{2}+\frac{1}{2}|(22 \vec{a} \times \vec{b})| \\
& =\frac{15}{2}+11 \times \frac{5}{2} \\
& =\frac{70}{2}=35
\end{aligned}$$

</details>

---

### Q60. (JEE MAIN 2024 · medium)

Let $$\overrightarrow{\mathrm{a}}=4 \hat{i}-\hat{j}+\hat{k}, \overrightarrow{\mathrm{b}}=11 \hat{i}-\hat{j}+\hat{k}$$ and $$\overrightarrow{\mathrm{c}}$$ be a vector such that $$(\overrightarrow{\mathrm{a}}+\overrightarrow{\mathrm{b}}) \times \overrightarrow{\mathrm{c}}=\overrightarrow{\mathrm{c}} \times(-2 \overrightarrow{\mathrm{a}}+3 \overrightarrow{\mathrm{b}})$$.
If $$(2 \vec{a}+3 \vec{b}) \cdot \vec{c}=1670$$, then $$|\vec{c}|^2$$ is equal to:

A. 1600
B. 1618
C. 1627
D. 1609

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \left.\begin{array}{l}
\vec{a}=4 \hat{i}-\hat{j}+\hat{k} \\
\vec{b}=11 \hat{i}-\hat{j}+\hat{k}
\end{array}\right] \\
& \vec{a} \cdot \vec{b}=44+1+1=46 \\
& |\vec{a}|^2=18,\left|\vec{b}^2\right|=123 \\
& (\vec{a}+\vec{b}) \times \vec{c}=\vec{c} \times(-2 \vec{a}+3 \vec{b}) \\
& (2 \vec{a}+3 \vec{b}) \cdot \vec{c}=1670 \\
& (\vec{a}+\vec{b}) \times c=(2 \vec{a}-3 \vec{b}) \times \vec{c} \\
& (-\vec{a}+4 \vec{b}) \times \vec{c}=0 \\
& \vec{c}=\lambda(4 \vec{b}-\vec{a}) \\
& (2 \vec{a}+3 \vec{b}) \cdot \lambda(4 \vec{b}-\vec{a})=1670 \\
& \lambda\left(5 \vec{a} \cdot \vec{b}-2|\vec{a}|^2+12|\vec{b}|^2\right)=1670 \\
& \lambda=\frac{1670}{5 \times 46-2 \times 18+12 \times 123} \\
& \lambda=1 \\
& \vec{c}=4 \vec{b}-\vec{a} \\
& =4(11 \hat{i}-\hat{j}+\hat{k})-(4 \hat{i}-\hat{j}+\hat{k}) \\
& =40 \hat{i}-3 \hat{j}+3 \hat{k} \\
& \left|\vec{c}^2\right|=1600+9+9 \\
& =1618 \\
\end{aligned}$$

</details>

---

### Q61. (JEE MAIN 2024 · medium)

Let $$\overrightarrow{\mathrm{a}}=\hat{i}+2 \hat{j}+3 \hat{k}, \overrightarrow{\mathrm{b}}=2 \hat{i}+3 \hat{j}-5 \hat{k}$$ and $$\overrightarrow{\mathrm{c}}=3 \hat{i}-\hat{j}+\lambda \hat{k}$$ be three vectors. Let $$\overrightarrow{\mathrm{r}}$$ be a unit vector along $$\vec{b}+\vec{c}$$. If $$\vec{r} \cdot \vec{a}=3$$, then $$3 \lambda$$ is equal to:

A. 21
B. 25
C. 27
D. 30

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \vec{a}=\hat{i}+2 \hat{j}+3 \hat{k} \\
& \vec{b}=2 \hat{i}+3 \hat{j}-5 \hat{k} \\
& \vec{c}=3 \hat{i}-\hat{j}+\lambda \hat{k} \\
& \vec{b}+\vec{c}=5 \hat{i}+2 \hat{j}+(\lambda-5) \hat{k}
\end{aligned}$$

$$\vec{r}$$ is a unit vector along $$\vec{b}+\vec{c}$$

$$\therefore \quad \vec{r}=\frac{5 \hat{i}+2 \hat{j}+(\lambda-5) \hat{k}}{\sqrt{25+4+(\lambda-5)^2}}$$

Now, $$\vec{r} \cdot \vec{a}=3$$

$$\frac{1}{\sqrt{29+(\lambda-5)^2}}[5+4+3(\lambda-5)]=3$$

Squaring both sides

$$\begin{aligned}
& \Rightarrow \quad \frac{1}{29+(\lambda-5)^2}\left[9+3(\lambda-5)^2\right]=9 \\
& \Rightarrow \quad[3+(\lambda-5)]^2=29+(\lambda-5)^2 \\
& \Rightarrow \quad 9+(\lambda-5)^2+6(\lambda-5)=29+(\lambda-5)^2 \\
& \Rightarrow \quad 9+6(\lambda-5)=29 \\
& \Rightarrow \quad \lambda=\frac{20}{6}+5=\frac{25}{3} \\
& \therefore \quad 3 \lambda=3 \times \frac{25}{3}=25
\end{aligned}$$

</details>

---

### Q62. (JEE MAIN 2024 · medium)

The set of all $$\alpha$$, for which the vectors $$\vec{a}=\alpha t \hat{i}+6 \hat{j}-3 \hat{k}$$ and $$\vec{b}=t \hat{i}-2 \hat{j}-2 \alpha t \hat{k}$$ are inclined at an obtuse angle for all $$t \in \mathbb{R}$$, is

A. $$[0,1)$$
B. $$\left(-\frac{4}{3}, 0\right]$$
C. $$(-2,0]$$
D. $$\left(-\frac{4}{3}, 1\right)$$

**Answer:** B

<details><summary>Solution</summary>

Given $$\vec{a}=\alpha t \hat{i}+6 \hat{j}-3 \hat{k}$$

and $$\vec{b}=t \hat{i}-2 \hat{j}-2 \alpha t \hat{k}$$

angle between $$\vec{a}$$ and $$\vec{b}$$ is given by

$$\cos \theta=\frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}$$

We have, $$\cos \theta $$\begin{aligned}
& \Rightarrow \quad \vec{a} \cdot \vec{b}If $$\alpha=0$$, then $$-12If $$\alpha \neq 0 \Rightarrow \alphaAnd maximum value of $$\alpha t^2+6 \alpha t-12$$\begin{aligned}
& \Rightarrow \frac{-D}{4 a}0 \\
& \Rightarrow \alpha>\frac{-4}{3} \\
& \therefore \alpha \in\left(\frac{-4}{3}, 0\right]
\end{aligned}$$

</details>

---

### Q63. (JEE MAIN 2024 · medium)

Let $$\vec{a}=2 \hat{i}+\hat{j}-\hat{k}, \vec{b}=((\vec{a} \times(\hat{i}+\hat{j})) \times \hat{i}) \times \hat{i}$$. Then the square of the projection of $$\vec{a}$$ on $$\vec{b}$$ is:

A. $$\frac{1}{3}$$
B. $$\frac{1}{5}$$
C. 2
D. $$\frac{2}{3}$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \vec{a}=2 \hat{i}+\hat{j}-\hat{k} \\
& \vec{b}=((\vec{a} \times(\hat{i}+\hat{j})) \times \hat{i}) \times \hat{i} \\
& \vec{a} \times(\hat{i}+\hat{j})=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
2 & 1 & -1 \\
1 & 1 & 0
\end{array}\right| \\
&=\hat{i}(1)-\hat{j}(1)+\hat{k}(2-1) \\
&=\hat{i}-\hat{j}+\hat{k}
\end{aligned}$$

$$\begin{aligned}
& (\vec{a} \times(\hat{i}+\hat{j})) \times \hat{i}=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
1 & -1 & 1 \\
1 & 0 & 0
\end{array}\right| \\
& \quad=\hat{i}(0)-\hat{j}(-1)+\hat{k}(1) \\
& \quad=\hat{j}+\hat{k}
\end{aligned}$$

$$\left( {(\overrightarrow a  \times (\widehat i + \widehat j) \times \widehat i} \right) \times \widehat i = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   0 & 1 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right|$$

$$\begin{aligned}
& =\hat{i}(0)-\hat{j}(-1)+\hat{k}(-1) \\
\vec{b}= & \hat{j}-\hat{k}
\end{aligned}$$

Projection of $$\vec{a}$$ on $$\vec{b}=\frac{\vec{a} \cdot \vec{b}}{|\vec{b}|}$$

$$=\frac{2}{\sqrt{2}}=\sqrt{2}$$

Square of projection $$=2$$

</details>

---

### Q64. (JEE MAIN 2024 · hard)

Let $$\overrightarrow{\mathrm{a}}=6 \hat{i}+\hat{j}-\hat{k}$$ and $$\overrightarrow{\mathrm{b}}=\hat{i}+\hat{j}$$. If $$\overrightarrow{\mathrm{c}}$$ is a is vector such that $$|\overrightarrow{\mathrm{c}}| \geq 6, \overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{c}}=6|\overrightarrow{\mathrm{c}}|,|\overrightarrow{\mathrm{c}}-\overrightarrow{\mathrm{a}}|=2 \sqrt{2}$$ and the angle between $$\vec{a} \times \vec{b}$$ and $$\vec{c}$$ is $$60^{\circ}$$, then $$|(\vec{a} \times \vec{b}) \times \vec{c}|$$ is equal to:

A. $$\frac{3}{2} \sqrt{6}$$
B. $$\frac{9}{2}(6-\sqrt{6})$$
C. $$\frac{9}{2}(6+\sqrt{6})$$
D. $$\frac{3}{2} \sqrt{3}$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& |(\vec{a} \times \vec{b}) \times \vec{c}|=|\vec{a} \times \vec{b}||\vec{c}| \sin 60^{\circ} \\
& \left|\begin{array}{ccc}
i & j & k \\
6 & 1 & -1 \\
1 & 1 & 0
\end{array}\right|=i(1)-j(1)+k(5) \\
& =i-j+5 k \\
& |\vec{a} \times \vec{b}|=\sqrt{1+1+25}=\sqrt{27} \\
& |\vec{c}-\vec{a}|=2 \sqrt{2} \\
& c^2+a^2-2 a c=8 \\
& c^2-12 c+30=0 \\
& c=\frac{12+\sqrt{24}}{2}=6+\sqrt{6} \\
& \Rightarrow|(\vec{a} \times \vec{b}) \times \vec{c}|=\sqrt{27} \times(6+\sqrt{6}) \times \frac{\sqrt{3}}{2} \\
& =\frac{a}{2}(6+\sqrt{6}) \\
\end{aligned}$$

</details>

---

### Q65. (JEE MAIN 2024 · medium)

Let $$\vec{a}=2 \hat{i}+5 \hat{j}-\hat{k}, \vec{b}=2 \hat{i}-2 \hat{j}+2 \hat{k}$$ and $$\vec{c}$$ be three vectors such that $$(\vec{c}+\hat{i}) \times(\vec{a}+\vec{b}+\hat{i})=\vec{a} \times(\vec{c}+\hat{i})$$. If $$\vec{a} \cdot \vec{c}=-29$$, then $$\vec{c} \cdot(-2 \hat{i}+\hat{j}+\hat{k})$$ is equal to:

A. 15
B. 10
C. 5
D. 12

**Answer:** C

<details><summary>Solution</summary>

$$\begin{gathered}
(\vec{c}+\hat{i}) \times(\vec{a}+\vec{b}+\hat{i}+\vec{a})=0 \\
\Rightarrow \quad \vec{c}+\hat{i}=\lambda(\vec{a}+\vec{b}+\hat{i}+\vec{a}) \\
=\lambda(2 \vec{a}+\vec{b}+\hat{i}) \\
\quad=\lambda(7 \hat{i}+8 \hat{j}) \\
\Rightarrow \quad \vec{c}=(7 \lambda-1) \hat{i}+8 \lambda \hat{j} \\
\quad \vec{c} \cdot \vec{a}=-29 \\
\Rightarrow \quad 14 \lambda-2+40 \lambda=-29 \\
\Rightarrow \quad 54 \lambda=-27 \\
\Rightarrow \quad \lambda=-\frac{1}{2}
\end{gathered}$$

$$\begin{aligned}
& \therefore \quad \vec{c}=\left(\frac{-7}{2}-1\right) \hat{i}-4 \hat{j}=\frac{-9}{2} \hat{i}-4 \hat{j} \\
& \vec{c} \cdot(-2 \hat{i}+\hat{j}+\hat{k})=9-4=5
\end{aligned}$$

</details>

---

### Q66. (JEE MAIN 2024 · medium)

Consider three vectors $$\vec{a}, \vec{b}, \vec{c}$$. Let $$|\vec{a}|=2,|\vec{b}|=3$$ and $$\vec{a}=\vec{b} \times \vec{c}$$. If $$\alpha \in\left[0, \frac{\pi}{3}\right]$$ is the angle between the vectors $$\vec{b}$$ and $$\vec{c}$$, then the minimum value of $$27|\vec{c}-\vec{a}|^2$$ is equal to:

A. 124
B. 110
C. 121
D. 105

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \vec{a}=\vec{b} \times \vec{c} \\
& |\vec{a}|=2,|\vec{b}|=3
\end{aligned}$$

$$\vec{a} \cdot \vec{b}=0$$ and $$\vec{a} \cdot \vec{c}=0$$

$$\begin{aligned}
& |\vec{c}-\vec{a}|^2=|\vec{c}|^2+|\vec{a}|^2-2 \vec{c} \cdot \vec{a} \\
& =4+|\vec{c}|^2
\end{aligned}$$

$$\begin{aligned}
& |\vec{a}|=|\vec{b} \times \vec{c}|=|\vec{b}| \sin \alpha|\vec{c}| \\
& \Rightarrow \sin \alpha|\vec{c}|=\frac{2}{3} \\
& \Rightarrow \sin ^2 \alpha=\frac{4}{9|\vec{c}|^2} \\
& \Rightarrow|\vec{c}|^2=\frac{4}{9 \sin ^2 \alpha} \\
& \Rightarrow|\vec{c}-\vec{a}|^2=4+\frac{4}{9 \sin ^2 \alpha}
\end{aligned}$$

For $$|\vec{c}-\vec{a}|^2$$ to be minimum for $$\alpha \in\left[0, \frac{\pi}{3}\right]$$

$$\begin{gathered}
\sin \alpha=\frac{\sqrt{3}}{2} \\
27|\vec{c}-\vec{a}|^2=27\left[4+\frac{4.4}{9.3}\right] \\
=27\left[\frac{124}{27}\right]=124
\end{gathered}$$

</details>

---

### Q67. (JEE MAIN 2024 · medium)

If $$\mathrm{A}(1,-1,2), \mathrm{B}(5,7,-6), \mathrm{C}(3,4,-10)$$ and $$\mathrm{D}(-1,-4,-2)$$ are the vertices of a quadrilateral ABCD, then its area is :

A. $$24 \sqrt{7}$$
B. $$48 \sqrt{7}$$
C. $$24 \sqrt{29}$$
D. $$12 \sqrt{29}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lwgfpgex/f708b26f-9a53-4063-a888-8e61f5ee5884/8151b490-1776-11ef-bded-616e4abb66b9/file-1lwgfpgey.png)

Area of quadrilateral $$A B C D=$$ area of $$\triangle A B C+$$ area of $$\triangle A D C$$

In $$\triangle A B C$$

$$\begin{aligned}
& \overrightarrow{A B}=4,8,-8 \\
& \overrightarrow{B C}=-2,-3,-4 \\
& \overrightarrow{A B} \times \overrightarrow{B C}=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
4 & 8 & -8 \\
-2 & -3 & -4
\end{array}\right| \\
& =-56 \hat{i}+32 \hat{j}+4 \hat{k}
\end{aligned}$$

Area of $$\triangle A B C=\frac{1}{2}|\overrightarrow{A B} \times \overrightarrow{B C}|$$

$$\begin{aligned}
& =\frac{1}{2} \sqrt{56^2+32^2+4^2} \\
& =\frac{1}{2} \sqrt{4176}=\frac{12 \sqrt{29}}{2}=6 \sqrt{29}
\end{aligned}$$

In $$\triangle A D C=\overrightarrow{A D}=-2,-3,-4$$

$$\overrightarrow{D C}=4,8,-8$$

$$\overrightarrow{A D} \times \overrightarrow{D C}=\left|\begin{array}{ccc}\hat{i} & \hat{j} & \hat{k} \\ -2 & -3 & -4 \\ 4 & 8 & -8\end{array}\right|$$

$$=56 \hat{i}-32 \hat{j}-4 k$$

$$\text { Area of } \frac{1}{2}|\overrightarrow{A D} \times \overrightarrow{D C}|$$

$$\begin{aligned}
& =\frac{1}{2} \sqrt{4176} \\
& =6 \sqrt{29}
\end{aligned}$$

Area of $$A B C D=6 \sqrt{29}+6 \sqrt{29}$$

$$=12 \sqrt{29}$$

</details>

---

### Q68. (JEE MAIN 2024 · medium)

For $$\lambda>0$$, let $$\theta$$ be the angle between the vectors $$\vec{a}=\hat{i}+\lambda \hat{j}-3 \hat{k}$$ and $$\vec{b}=3 \hat{i}-\hat{j}+2 \hat{k}$$. If the vectors $$\vec{a}+\vec{b}$$ and $$\vec{a}-\vec{b}$$ are mutually perpendicular, then the value of (14 cos $$\theta)^2$$ is equal to

A. 25
B. 50
C. 20
D. 40

**Answer:** A

<details><summary>Solution</summary>

We are given the vectors

$ \vec{a} = \hat{i} + \lambda\,\hat{j} - 3\,\hat{k} \quad \text{and} \quad \vec{b} = 3\,\hat{i} - \hat{j} + 2\,\hat{k}, $

with $\lambda > 0$, and we are told that the vectors $\vec{a}+\vec{b}$ and $\vec{a}-\vec{b}$ are perpendicular. Our goal is to find $(14 \cos\theta)^2$, where $\theta$ is the angle between $\vec{a}$ and $\vec{b}$.

Step 1. Use the Perpendicularity Condition

Two vectors are perpendicular if their dot product is zero. So, we require:

$ (\vec{a}+\vec{b})\cdot (\vec{a}-\vec{b})=0. $

First, compute $\vec{a}+\vec{b}$ and $\vec{a}-\vec{b}$:

$ \vec{a}+\vec{b} = (\hat{i}+3\,\hat{i})+(\lambda\,\hat{j}-\hat{j})+(-3\,\hat{k}+2\,\hat{k}) = 4\,\hat{i}+(\lambda-1)\,\hat{j}-\hat{k}. $

$ \vec{a}-\vec{b} = (\hat{i}-3\,\hat{i})+(\lambda\,\hat{j}+ \hat{j})+(-3\,\hat{k}-2\,\hat{k}) = -2\,\hat{i}+(\lambda+1)\,\hat{j}-5\,\hat{k}. $

Now, take their dot product:

$ (4\,\hat{i}+(\lambda-1)\,\hat{j}-\hat{k}) \cdot (-2\,\hat{i}+(\lambda+1)\,\hat{j}-5\,\hat{k}) $

$ = 4(-2) + (\lambda-1)(\lambda+1) + (-1)(-5) = -8 + (\lambda^2 - 1) + 5. $

$ = \lambda^2 - 4. $

Setting the dot product to zero:

$ \lambda^2 - 4 = 0 \quad \Longrightarrow \quad \lambda^2 = 4. $

Since $\lambda > 0$, we have:

$ \lambda = 2. $

Step 2. Find the Angle Between $\vec{a}$ and $\vec{b}$

Now that we know $\lambda = 2$, the vectors become:

$ \vec{a} = \hat{i} + 2\,\hat{j} - 3\,\hat{k}, \quad \vec{b} = 3\,\hat{i} - \hat{j} + 2\,\hat{k}. $

The cosine of the angle $\theta$ between $\vec{a}$ and $\vec{b}$ is given by:

$ \cos\theta = \frac{\vec{a}\cdot\vec{b}}{\|\vec{a}\| \|\vec{b}\|}. $

**Calculate $\vec{a} \cdot \vec{b}$:**

$ \vec{a}\cdot\vec{b} = (1)(3) + (2)(-1) + (-3)(2) = 3 - 2 - 6 = -5. $

**Calculate the magnitudes:**

$ \|\vec{a}\| = \sqrt{1^2 + 2^2 + (-3)^2} = \sqrt{1 + 4 + 9} = \sqrt{14}. $

$ \|\vec{b}\| = \sqrt{3^2 + (-1)^2 + 2^2} = \sqrt{9 + 1 + 4} = \sqrt{14}. $

Thus,

$ \cos\theta = \frac{-5}{\sqrt{14}\cdot\sqrt{14}} = \frac{-5}{14}. $

Step 3. Compute $(14\cos\theta)^2$

$ (14\cos\theta)^2 = \left(14\cdot\frac{-5}{14}\right)^2 = (-5)^2 = 25. $

Final Answer

The value of $(14\cos\theta)^2$ is:

$ \boxed{25}. $

</details>

---

### Q69. (JEE MAIN 2024 · medium)

Let $$\vec{a}=\hat{i}+\hat{j}+\hat{k}, \vec{b}=2 \hat{i}+4 \hat{j}-5 \hat{k}$$ and $$\vec{c}=x \hat{i}+2 \hat{j}+3 \hat{k}, x \in \mathbb{R}$$.
If $$\vec{d}$$ is the unit vector in the direction of $$\vec{b}+\vec{c}$$ such that $$\vec{a} \cdot \vec{d}=1$$, then $$(\vec{a} \times \vec{b}) \cdot \vec{c}$$ is equal to

A. 3
B. 9
C. 11
D. 6

**Answer:** C

<details><summary>Solution</summary>

$$\vec{a}=\hat{i}+\hat{j}+\hat{k}, \vec{b}=2 \hat{i}+4 \hat{j}-5 \hat{k}, \vec{c}=x \hat{i}+2 \hat{j}+3 \hat{k}, x \in R$$
$$\text { also, } \vec{b}+\vec{c}=(x+2) \hat{i}+6 \hat{j}-2 \hat{k}$$

$$\vec{d} \text { is the unit vector in the direction of } \vec{b}+\vec{c}$$

$$\begin{aligned}
& |\vec{b}+\vec{c}|=\sqrt{(x+2)^2+6^2+2^2} \\
& =\sqrt{40+(x+2)^2} \\
& \vec{d}=\frac{x+2}{\sqrt{40+(x+2)^2}} \hat{i}+\frac{6}{\sqrt{40+(x+2)^2}} \hat{j} -\frac{2}{\sqrt{40+(x+2)^2}} \hat{k} \\
\end{aligned}$$

$$\begin{aligned}
& \vec{a} \cdot \vec{d}=1 \\
& \frac{x+2+6-2}{\sqrt{40+(x+2)^2}}=1 \\
& x+6=\sqrt{40+(x+2)^2}
\end{aligned}$$

$$\begin{aligned}
&(x+6)^2=40+(x+2)^2 \\
& x^2+36+ 12 x=40+x^2+4+4 x \\
& 8 x=8 \\
& \Rightarrow x=1 \\
&(\vec{a} \times \vec{b}) \cdot \vec{c}=[\vec{a} \vec{b} \vec{c}] \\
&=\left[\begin{array}{ccc}
1 & 1 & 1 \\
2 & 4 & -5 \\
1 & 2 & 3
\end{array}\right] \\
&=1(12+10)-1(6+5)+1(4-4) \\
&=22-11=11
\end{aligned}$$

</details>

---

### Q70. (JEE MAIN 2024 · medium)

Let a unit vector which makes an angle of $$60^{\circ}$$ with $$2 \hat{i}+2 \hat{j}-\hat{k}$$ and an angle of $$45^{\circ}$$ with $$\hat{i}-\hat{k}$$ be $$\vec{C}$$. Then $$\vec{C}+\left(-\frac{1}{2} \hat{i}+\frac{1}{3 \sqrt{2}} \hat{j}-\frac{\sqrt{2}}{3} \hat{k}\right)$$ is:

A. $$-\frac{\sqrt{2}}{3} \hat{i}+\frac{\sqrt{2}}{3} \hat{j}+\left(\frac{1}{2}+\frac{2 \sqrt{2}}{3}\right) \hat{k}$$
B. $$\left(\frac{1}{\sqrt{3}}+\frac{1}{2}\right) \hat{i}+\left(\frac{1}{\sqrt{3}}-\frac{1}{3 \sqrt{2}}\right) \hat{j}+\left(\frac{1}{\sqrt{3}}+\frac{\sqrt{2}}{3}\right) \hat{k}$$
C. $$\frac{\sqrt{2}}{3} \hat{i}-\frac{1}{2} \hat{k}$$
D. $$\frac{\sqrt{2}}{3} \hat{i}+\frac{1}{3 \sqrt{2}} \hat{j}-\frac{1}{2} \hat{k}$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Let } \vec{C}=a \hat{i}+b \hat{j}+c \hat{k} \\
& (a \hat{i}+b \hat{j}+c \hat{k}) \cdot(2 \hat{i}+2 \hat{j}-\hat{k})=1 \times 3 \times \frac{1}{2} \\
& 2 a+2 b-c=\frac{3}{2} \qquad \text{... (1)}\\
& (a \hat{i}+b \hat{j}+c \hat{k}) \cdot(\hat{i}-\hat{k})=1 \times \sqrt{2} \times \frac{1}{\sqrt{2}} \\
& a-c=1 \quad \text{... (2)}\\
& a^2+b^2+c^2=1 \quad \text{... (3)}\\
\end{aligned}$$

Solving (1), (2) and (3)

$$\begin{aligned}
& a+2 b=\frac{1}{2} \\
& a^2+b^2+(a-1)^2=1 \\
& 2 a^2-2 a+b^2=0 \\
& 2 a^2-2 a+\left(\frac{2 a-1}{4}\right)^2=0 \\
& 32 a^2-32 a+4 a^2-4 a+1=0 \\
& 36 a^2-36 a+1=0 \\
& a=\frac{36 \pm \sqrt{(36)^2-4(36)}}{2 \times 36} \\
& =\frac{1}{2} \pm \frac{\sqrt{2}}{3} \\
& b=\frac{1-2 a}{4} \Rightarrow b=\frac{1 \pm \frac{2 \sqrt{2}}{3}-1}{4} \\
& =\mp \frac{1}{3 \sqrt{2}} \\
& C=-\frac{1}{2} \pm \frac{\sqrt{2}}{3}
\end{aligned}$$

$$\begin{aligned}
& C+\left(\frac{-1}{2} \hat{i}+\frac{1}{3 \sqrt{2}} \hat{j}-\frac{\sqrt{2}}{3} \hat{k}\right) \\
& =\frac{\sqrt{2}}{3} \hat{i}-\frac{1}{2} \hat{k}
\end{aligned}$$

</details>

---

### Q71. (JEE MAIN 2024 · medium)

Let $\overrightarrow{\mathrm{a}}=-5 \hat{i}+\hat{j}-3 \hat{k}, \overrightarrow{\mathrm{b}}=\hat{i}+2 \hat{j}-4 \hat{k}$ and 

$\overrightarrow{\mathrm{c}}=(((\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}}) \times \hat{i}) \times \hat{i}) \times \hat{i}$. Then $\vec{c} \cdot(-\hat{i}+\hat{j}+\hat{k})$ is equal to :

A. -12
B. -10
C. -13
D. -15

**Answer:** A

<details><summary>Solution</summary>

$\begin{aligned} & \vec{a}=-5 \cdot \hat{i}+\hat{j}-3 \hat{k}, \vec{b}=\hat{i}+2 \hat{j}-4 \hat{k} \\\\ & \vec{c}=(((\vec{a} \times \vec{b}) \times \hat{i}) \times \hat{i}) \times \hat{i} \\\\ & =(((\vec{a} \cdot \hat{i}) \vec{b}-(\vec{b} \cdot \hat{i}) \vec{a}) \times \hat{i}) \times \hat{i} \\\\ & =((-5 \vec{b}-\vec{a}) \times \hat{i}) \times \hat{i}\end{aligned}$

$\begin{aligned} & =((-11 \hat{j}+23 \hat{k}) \times \hat{i}) \times \hat{i} \\\\ & = (11 \hat{k}+23 \hat{j}) \times \hat{i} \\\\ & = (11 \hat{j}-23 \hat{k})\end{aligned}$

$\begin{aligned} & \vec{c} \cdot(-\hat{i}+\hat{j}+\hat{k})=0+11-23 \\\\ & =-12\end{aligned}$

</details>

---

### Q72. (JEE MAIN 2024 · medium)

Let $$\vec{a}=3 \hat{i}+\hat{j}-2 \hat{k}, \vec{b}=4 \hat{i}+\hat{j}+7 \hat{k}$$ and $$\vec{c}=\hat{i}-3 \hat{j}+4 \hat{k}$$ be three vectors. If a vectors $$\vec{p}$$ satisfies $$\vec{p} \times \vec{b}=\vec{c} \times \vec{b}$$ and $$\vec{p} \cdot \vec{a}=0$$, then $$\vec{p} \cdot(\hat{i}-\hat{j}-\hat{k})$$ is equal to

A. 24
B. 32
C. 36
D. 28

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \overrightarrow{\mathrm{p}} \times \overrightarrow{\mathrm{b}}-\overrightarrow{\mathrm{c}} \times \overrightarrow{\mathrm{b}}=\overrightarrow{0} \\
& (\overrightarrow{\mathrm{p}}-\overrightarrow{\mathrm{c}}) \times \overrightarrow{\mathrm{b}}=\overrightarrow{0} \\
& \overrightarrow{\mathrm{p}}-\overrightarrow{\mathrm{c}}=\lambda \overrightarrow{\mathrm{b}} \Rightarrow \overrightarrow{\mathrm{p}}=\overrightarrow{\mathrm{c}}+\lambda \overrightarrow{\mathrm{b}}
\end{aligned}$$

Now, $$\overrightarrow{\mathrm{p}} \cdot \overrightarrow{\mathrm{a}}=0$$ (given)

$$\begin{aligned}
& \text { So, } \overrightarrow{\mathrm{c}} \cdot \overrightarrow{\mathrm{a}}+\lambda \overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{b}}=0 \\
& (3-3-8)+\lambda(12+1-14)=0 \\
& \lambda=-8 \\
& \overrightarrow{\mathrm{p}}=\overrightarrow{\mathrm{c}}-8 \overrightarrow{\mathrm{b}} \\
& \overrightarrow{\mathrm{p}}=-31 \hat{\mathrm{i}}-11 \hat{\mathrm{j}}-52 \hat{\mathrm{k}} \\
& \text { So, } \overrightarrow{\mathrm{p}} \cdot(\hat{\mathrm{i}}-\hat{\mathrm{j}}-\hat{\mathrm{k}}) \\
& =-31+11+52 \\
& =32
\end{aligned}$$

</details>

---

### Q73. (JEE MAIN 2024 · medium)

The distance of the point $$Q(0,2,-2)$$ form the line passing through the point $$P(5,-4, 3)$$ and perpendicular to the lines $$\vec{r}=(-3 \hat{i}+2 \hat{k})+\lambda(2 \hat{i}+3 \hat{j}+5 \hat{k}), \lambda \in \mathbb{R}$$ and $$\vec{r}=(\hat{i}-2 \hat{j}+\hat{k})+\mu(-\hat{i}+3 \hat{j}+2 \hat{k}), \mu \in \mathbb{R}$$ is :

A. $$\sqrt{74}$$
B. $$\sqrt{86}$$
C. $$\sqrt{54}$$
D. $$\sqrt{20}$$

**Answer:** A

<details><summary>Solution</summary>

A vector in the direction of the required line can be obtained by cross product of

$$\begin{aligned}
& \left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
2 & 3 & 5 \\
-1 & 3 & 2
\end{array}\right| \\\\
& =-9 \hat{i}-9 \hat{j}+9 \hat{k}
\end{aligned}$$

Required line

$$\begin{aligned}
& \overrightarrow{\mathrm{r}}=(5 \hat{\mathrm{i}}-4 \hat{\mathrm{j}}+3 \hat{\mathrm{k}})+\lambda^{\prime}(-9 \hat{\mathrm{i}}-9 \hat{\mathrm{j}}+9 \hat{\mathrm{k}}) \\\\
& \overrightarrow{\mathrm{r}}=(5 \hat{\mathrm{i}}-4 \hat{\mathrm{j}}+3 \hat{\mathrm{k}})+\lambda(\hat{\mathrm{i}}+\hat{\mathrm{j}}-\hat{\mathrm{k}})
\end{aligned}$$

Now distance of $$(0,2,-2)$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsnjezh5/8e16ffb2-7d5b-416d-bc65-2de0bc58b08c/a1b0b090-cc2d-11ee-b20d-39b621d226e3/file-6y3zli1lsnjezh6.png)

$$\begin{aligned}
& \text { P.V. of } \mathrm{P} \equiv(5+\lambda) \hat{i}+(\lambda-4) \hat{j}+(3-\lambda) \hat{k} \\\\
& \overrightarrow{\mathrm{AP}}=(5+\lambda) \hat{i}+(\lambda-6) \hat{j}+(5-\lambda) \hat{k} \\\\
& \overrightarrow{\mathrm{AP}} \cdot(\hat{\mathrm{i}}+\hat{\mathrm{j}}-\hat{\mathrm{k}})=0 \\\\
& 5+\lambda+\lambda-6-5+\lambda=0 \\\\
& \lambda=2 \\\\
& |\overrightarrow{\mathrm{AP}}|=\sqrt{49+16+9} \\\\
& |\overrightarrow{\mathrm{AP}}|=\sqrt{74}
\end{aligned}$$

</details>

---

### Q74. (JEE MAIN 2024 · medium)

Let $$\vec{a}=\hat{i}+\alpha \hat{j}+\beta \hat{k}, \alpha, \beta \in \mathbb{R}$$. Let a vector $$\vec{b}$$ be such that the angle between $$\vec{a}$$ and $$\vec{b}$$ is $$\frac{\pi}{4}$$ and $$|\vec{b}|^2=6$$. If $$\vec{a} \cdot \vec{b}=3 \sqrt{2}$$, then the value of $$\left(\alpha^2+\beta^2\right)|\vec{a} \times \vec{b}|^2$$ is equal to

A. 85
B. 90
C. 75
D. 95

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& |\overrightarrow{\mathrm{b}}|^2=6 ;|\overrightarrow{\mathrm{a}}||\overrightarrow{\mathrm{b}}| \cos \theta=3 \sqrt{2} \\
& |\overrightarrow{\mathrm{a}}|^2|\overrightarrow{\mathrm{b}}|^2 \cos ^2 \theta=18 \\
& |\overrightarrow{\mathrm{a}}|^2=6
\end{aligned}$$

Also $$1+\alpha^2+\beta^2=6$$

$$\alpha^2+\beta^2=5$$

to find

$$\begin{aligned}
& \left(\alpha^2+\beta^2\right)|\vec{a}|^2|\vec{b}|^2 \sin ^2 \theta \\
& =(5)(6)(6)\left(\frac{1}{2}\right) \\
& =90
\end{aligned}$$

</details>

---

### Q75. (JEE MAIN 2024 · medium)

Let $$\vec{a}$$ and $$\vec{b}$$ be two vectors such that $$|\vec{b}|=1$$ and $$|\vec{b} \times \vec{a}|=2$$. Then $$|(\vec{b} \times \vec{a})-\vec{b}|^2$$ is equal to

A. 1
B. 3
C. 5
D. 4

**Answer:** C

<details><summary>Solution</summary>

To find the value of $$|(\vec{b} \times \vec{a})-\vec{b}|^2$$, we can use properties of vector operations and magnitudes. Given $$|\vec{b}| = 1$$ and $$|\vec{b} \times \vec{a}| = 2$$, let's break down the calculation step by step:

Firstly, we observe that the cross product of two vectors $$\vec{b} \times \vec{a}$$ is orthogonal (perpendicular) to both $$\vec{b}$$ and $$\vec{a}$$. This means that when we take the dot product of $$\vec{b} \times \vec{a}$$ with either $$\vec{b}$$ or $$\vec{a}$$, the result will be zero due to the orthogonal property. Specifically,

$$(\vec{b} \times \vec{a}) \cdot \vec{b}= 0 $$(because $$\vec{b} \times \vec{a}$$ is perpendicular to both $$\vec{b}$$ and $$\vec{a}$$)

Next, to find the magnitude squared of the vector $$(\vec{b} \times \vec{a}) - \vec{b}$$, we apply the formula for the magnitude squared of a vector subtraction, which can be expressed as:

$$|(\vec{b} \times \vec{a}) - \vec{b}|^2 = |\vec{b} \times \vec{a}|^2 + |-\vec{b}|^2 + 2(\vec{b} \times \vec{a}) \cdot (-\vec{b})$$

Since $$(\vec{b} \times \vec{a}) \cdot \vec{b} = 0$$ and $$|-\vec{b}| = |\vec{b}|$$, the equation simplifies to:

$$= |\vec{b} \times \vec{a}|^2 + |\vec{b}|^2$$

Given that $$|\vec{b} \times \vec{a}| = 2$$ and $$|\vec{b}| = 1$$, substituting these values gives:

$$= 2^2 + 1^2 = 4 + 1 = 5$$

Therefore, the value of $$|(\vec{b} \times \vec{a})-\vec{b}|^2$$ is **5**.

</details>

---

### Q76. (JEE MAIN 2024 · medium)

Let $$\overrightarrow{\mathrm{a}}=\mathrm{a}_1 \hat{i}+\mathrm{a}_2 \hat{j}+\mathrm{a}_3 \hat{k}$$ and $$\overrightarrow{\mathrm{b}}=\mathrm{b}_1 \hat{i}+\mathrm{b}_2 \hat{j}+\mathrm{b}_3 \hat{k}$$ be two vectors such that $$|\overrightarrow{\mathrm{a}}|=1, \vec{a} \cdot \vec{b}=2$$ and $$|\vec{b}|=4$$. If $$\vec{c}=2(\vec{a} \times \vec{b})-3 \vec{b}$$, then the angle between $$\vec{b}$$ and $$\vec{c}$$ is equal to:

A. $$\cos ^{-1}\left(-\frac{1}{\sqrt{3}}\right)$$
B. $$\cos ^{-1}\left(\frac{2}{3}\right)$$
C. $$\cos ^{-1}\left(\frac{2}{\sqrt{3}}\right)$$
D. $$\cos ^{-1}\left(-\frac{\sqrt{3}}{2}\right)$$

**Answer:** D

<details><summary>Solution</summary>

Given $$|\vec{a}|=1,|\vec{b}|=4, \vec{a} \cdot \vec{b}=2$$

$$\vec{\mathrm{c}}=2(\vec{\mathrm{a}} \times \vec{\mathrm{b}})-3 \vec{\mathrm{b}}$$

Dot product with $$\overrightarrow{\mathrm{a}}$$ on both sides

$$\overrightarrow{\mathrm{c}} . \overrightarrow{\mathrm{a}}=-6$$ ..... (1)

Dot product with $$\vec{b}$$ on both sides

$$\begin{aligned}
& \overrightarrow{\mathrm{b}} \overrightarrow{\mathrm{c}}=-48 \quad \text{... (2)}\\
& \overrightarrow{\mathrm{c}} \cdot \overrightarrow{\mathrm{c}}=4|\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}}|^2+9|\overrightarrow{\mathrm{b}}|^2 \\
& |\overrightarrow{\mathrm{c}}|^2=4\left[|\mathrm{a}|^2|\mathrm{~b}|^2-(\mathrm{a} \cdot \overrightarrow{\mathrm{b}})^2\right]+9|\overrightarrow{\mathrm{b}}|^2 \\
& |\overrightarrow{\mathrm{c}}|^2=4\left[(1)(4)^2-(4)\right]+9(16) \\
& |\overrightarrow{\mathrm{c}}|^2=4[12]+144 \\
& |\overrightarrow{\mathrm{c}}|^2=48+144 \\
& |\overrightarrow{\mathrm{c}}|^2=192 \\
& \therefore \cos \theta=\frac{\overrightarrow{\mathrm{b}} \cdot \overrightarrow{\mathrm{c}}}{|\overrightarrow{\mathrm{b}}| \overrightarrow{\mathrm{c}} \mid} \\
& \therefore \cos \theta=\frac{-48}{\sqrt{192} \cdot 4} \\
& \therefore \cos \theta=\frac{-48}{8 \sqrt{3} .4} \\
& \therefore \cos \theta=\frac{-3}{2 \sqrt{3}} \\
& \therefore \cos \theta=\frac{-\sqrt{3}}{2} \Rightarrow \theta=\cos ^{-1}\left(\frac{-\sqrt{3}}{2}\right)
\end{aligned}$$

</details>

---

### Q77. (JEE MAIN 2024 · medium)

Let a unit vector $$\hat{u}=x \hat{i}+y \hat{j}+z \hat{k}$$ make angles $$\frac{\pi}{2}, \frac{\pi}{3}$$ and $$\frac{2 \pi}{3}$$ with the vectors $$\frac{1}{\sqrt{2}} \hat{i}+\frac{1}{\sqrt{2}} \hat{k}, \frac{1}{\sqrt{2}} \hat{j}+\frac{1}{\sqrt{2}} \hat{k}$$ and $$\frac{1}{\sqrt{2}} \hat{i}+\frac{1}{\sqrt{2}} \hat{j}$$ respectively. If $$\vec{v}=\frac{1}{\sqrt{2}} \hat{i}+\frac{1}{\sqrt{2}} \hat{j}+\frac{1}{\sqrt{2}} \hat{k}$$ then $$|\hat{u}-\vec{v}|^2$$ is equal to

A. $$\frac{11}{2}$$
B. $$\frac{5}{2}$$
C. 7
D. 9

**Answer:** B

<details><summary>Solution</summary>

Unit vector $$\hat{\mathrm{u}}=\mathrm{x} \hat{\mathrm{i}}+\mathrm{y} \hat{\mathrm{j}}+\mathrm{z} \hat{\mathrm{k}}$$

$$\begin{aligned}
& \overrightarrow{\mathrm{p}}_1=\frac{1}{\sqrt{2}} \hat{\mathrm{i}}+\frac{1}{\sqrt{2}} \hat{\mathrm{k}}, \overrightarrow{\mathrm{p}}_2=\frac{1}{\sqrt{2}} \hat{\mathrm{j}}+\frac{1}{\sqrt{2}} \hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{p}}_3=\frac{1}{\sqrt{2}} \hat{\mathrm{i}}+\frac{1}{\sqrt{2}} \hat{\mathrm{j}}
\end{aligned}$$

Now angle between $$\hat{\mathrm{u}}$$ and $$\overrightarrow{\mathrm{p}}_1=\frac{\pi}{2}$$

$$\hat{\mathrm{u}} \cdot \overrightarrow{\mathrm{p}}_1=0 \Rightarrow \frac{\mathrm{x}}{\sqrt{2}}+\frac{\mathrm{z}}{\sqrt{2}}=0$$

$$\Rightarrow \mathrm{x}+\mathrm{z}=0$$ ...... (i)

Angle between $$\hat{\mathrm{u}}$$ and $$\overrightarrow{\mathrm{p}}_2=\frac{\pi}{3}$$

$$\hat{\mathrm{u}} \cdot \overrightarrow{\mathrm{p}}_2=|\hat{\mathrm{u}}| \cdot\left|\overrightarrow{\mathrm{p}}_2\right| \cos \frac{\pi}{3}$$

$$\Rightarrow \frac{y}{\sqrt{2}}+\frac{z}{\sqrt{2}}=\frac{1}{2} \Rightarrow y+z=\frac{1}{\sqrt{2}}$$ ...... (ii)

Angle between $$\hat{\mathrm{u}}$$ and $$\overrightarrow{\mathrm{p}}_3=\frac{2 \pi}{3}$$

$$\hat{\mathrm{u}} \cdot \overrightarrow{\mathrm{p}}_3=|\hat{\mathrm{u}}| \cdot\left|\overrightarrow{\mathrm{p}}_3\right| \cos \frac{2 \pi}{3}$$

$$\Rightarrow \frac{x}{\sqrt{2}}+\frac{4}{\sqrt{2}}=\frac{-1}{2} \Rightarrow x+y=\frac{-1}{\sqrt{2}}$$ ..... (iii)

from equation (i), (ii) and (iii) we get

$$x=\frac{-1}{\sqrt{2}} \quad y=0 \quad z=\frac{1}{\sqrt{2}}$$

$$\begin{aligned}
& \text { Thus } \hat{\mathrm{u}}-\overrightarrow{\mathrm{v}}=\frac{-1}{\sqrt{2}} \hat{\mathrm{i}}+\frac{1}{\sqrt{2}} \hat{\mathrm{k}}-\frac{1}{\sqrt{2}} \hat{\mathrm{i}}-\frac{1}{\sqrt{2}} \hat{\mathrm{j}}-\frac{1}{\sqrt{2}} \hat{\mathrm{k}} \\
& \hat{\mathrm{u}}-\overrightarrow{\mathrm{v}}=\frac{-2}{\sqrt{2}} \hat{\mathrm{i}}-\frac{1}{\sqrt{2}} \hat{\mathrm{j}} \\
& \therefore|\hat{\mathrm{u}}-\overrightarrow{\mathrm{v}}|^2=\left(\sqrt{\frac{4}{2}+\frac{1}{2}}\right)^2=\frac{5}{2}
\end{aligned}$$

</details>

---

### Q78. (JEE MAIN 2024 · medium)

Let $$\overrightarrow{O A}=\vec{a}, \overrightarrow{O B}=12 \vec{a}+4 \vec{b} \text { and } \overrightarrow{O C}=\vec{b}$$, where O is the origin. If S is the parallelogram with adjacent sides OA and OC, then $$\mathrm{{{area\,of\,the\,quadrilateral\,OA\,BC} \over {area\,of\,S}}}$$ is equal to _________.

A. 7
B. 6
C. 8
D. 10

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsr8xnpy/836457b4-b43d-438c-b5ce-783fa67cdc3d/c728ff60-ce37-11ee-9412-cd4f9c6f2c40/file-6y3zli1lsr8xnpz.png)

Area of parallelogram, $$S=|\vec{a} \times \vec{b}|$$

Area of quadrilateral $$=\operatorname{Area}(\triangle \mathrm{OAB})+\operatorname{Area}(\triangle \mathrm{OBC})$$

$$\begin{aligned}
& =\frac{1}{2}\{|\vec{a} \times(12 \vec{a}+4 \vec{b})|+|\vec{b} \times(12 \vec{a}+4 \vec{b})|\} \\
& =8|(\vec{a} \times \vec{b})|
\end{aligned}$$

$$\text { Ratio }=\frac{8|(\vec{a} \times \vec{b})|}{|(\vec{a} \times \vec{b})|}=8$$

</details>

---

### Q79. (JEE MAIN 2024 · medium)

Let $$\vec{a}, \vec{b}$$ and $$\vec{c}$$ be three non-zero vectors such that $$\vec{b}$$ and $$\vec{c}$$ are non-collinear. If $$\vec{a}+5 \vec{b}$$ is collinear with $$\vec{c}, \vec{b}+6 \vec{c}$$ is collinear with $$\vec{a}$$ and $$\vec{a}+\alpha \vec{b}+\beta \vec{c}=\overrightarrow{0}$$, then $$\alpha+\beta$$ is equal to

A. 30
B. $$-$$30
C. $$-$$25
D. 35

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \vec{a}+5 \vec{b}=\lambda \vec{c} \\
& \vec{b}+6 \vec{c}=\mu \vec{a}
\end{aligned}$$

Eliminating $$\vec{a}$$

$$\begin{aligned}
& \lambda \overrightarrow{\mathrm{c}}-5 \overrightarrow{\mathrm{b}}=\frac{6}{\mu} \overrightarrow{\mathrm{c}}+\frac{1}{\mu} \overrightarrow{\mathrm{b}} \\
& \therefore \mu=\frac{-1}{5}, \lambda=-30 \\
& \alpha=5, \beta=30
\end{aligned}$$

</details>

---

### Q80. (JEE MAIN 2024 · medium)

Let the position vectors of the vertices $$\mathrm{A}, \mathrm{B}$$ and $$\mathrm{C}$$ of a triangle be $$2 \hat{i}+2 \hat{j}+\hat{k}, \hat{i}+2 \hat{j}+2 \hat{k}$$ and $$2 \hat{i}+\hat{j}+2 \hat{k}$$ respectively. Let $$l_1, l_2$$ and $$l_3$$ be the lengths of perpendiculars drawn from the ortho center of the triangle on the sides $$\mathrm{AB}, \mathrm{BC}$$ and $$\mathrm{CA}$$ respectively, then $$l_1^2+l_2^2+l_3^2$$ equals:

A. $$\frac{1}{4}$$
B. $$\frac{1}{5}$$
C. $$\frac{1}{3}$$
D. $$\frac{1}{2}$$

**Answer:** D

<details><summary>Solution</summary>

$$\triangle \mathrm{ABC}$$ is equilateral

Orthocentre and centroid will be same

$$\mathrm{G}\left(\frac{5}{3}, \frac{5}{3}, \frac{5}{3}\right)$$

![](https://app-content.cdn.examgoal.net/image/1lt1vv91f/efa66592-d248-4f32-8e31-2416eaa514c4/4caa5d30-d411-11ee-b9d5-0585032231f0/file-1lt1vv91g.png)

Mid-point of $$\mathrm{AB}$$ is $$\mathrm{D}\left(\frac{3}{2}, 2, \frac{3}{2}\right)$$

$$\begin{aligned}
& \therefore \ell_1=\sqrt{\frac{1}{36}+\frac{1}{9}+\frac{1}{36}} \\
& \ell_1=\sqrt{\frac{1}{6}}=\ell_2=\ell_3 \\
& \therefore \ell_1^2+\ell_2^2+\ell_3^2=\frac{1}{2}
\end{aligned}$$

</details>

---

### Q81. (JEE MAIN 2024 · medium)

The position vectors of the vertices $$\mathrm{A}, \mathrm{B}$$ and $$\mathrm{C}$$ of a triangle are $$2 \hat{i}-3 \hat{j}+3 \hat{k}, 2 \hat{i}+2 \hat{j}+3 \hat{k}$$ and $$-\hat{i}+\hat{j}+3 \hat{k}$$ respectively. Let $$l$$ denotes the length of the angle bisector $$\mathrm{AD}$$ of $$\angle \mathrm{BAC}$$ where $$\mathrm{D}$$ is on the line segment $$\mathrm{BC}$$, then $$2 l^2$$ equals :

A. 45
B. 50
C. 42
D. 49

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{AB}=5 \\
& \mathrm{AC}=5
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lt1v5c9e/0c2c210a-ab17-46c0-813d-6d826d2adf6f/7c1dc320-d40e-11ee-b9d5-0585032231f0/file-1lt1v5c9f.png)

$$\therefore \mathrm{D}$$ is midpoint of $$\mathrm{BC}$$

$$\begin{aligned}
& \mathrm{D}\left(\frac{1}{2}, \frac{3}{2}, 3\right) \\
& \therefore l=\sqrt{\left(2-\frac{1}{2}\right)^2+\left(-3-\frac{3}{2}\right)^2+(3-3)^2} \\
& l=\sqrt{\frac{45}{2}} \\
& \therefore 2 l^2=45
\end{aligned}$$

</details>

---

### Q82. (JEE MAIN 2024 · medium)

Let $\overrightarrow{\mathrm{a}}=\hat{i}+2 \hat{j}+\hat{k}, $

$\overrightarrow{\mathrm{b}}=3(\hat{i}-\hat{j}+\hat{k})$. 

Let $\overrightarrow{\mathrm{c}}$ be the vector such that $\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{c}}=\overrightarrow{\mathrm{b}}$ and $\vec{a} \cdot \vec{c}=3$.

 Then $\vec{a} \cdot((\vec{c} \times \vec{b})-\vec{b}-\vec{c})$ is equal to :

A. 32
B. 36
C. 24
D. 20

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \vec{a} \cdot[(\vec{c} \times \vec{b})-\vec{b}-\vec{c}] \\
& \vec{a} \cdot(\vec{c} \times \vec{b})-\vec{a} \cdot \vec{b}-\vec{a} \cdot \vec{c} \quad \text{..... (i)}
\end{aligned}$$

$$\begin{aligned}
& \text { given } \vec{a} \times \vec{c}=\vec{b} \\
& \Rightarrow(\vec{a} \times \vec{c}) \cdot \vec{b}=\vec{b} \cdot \vec{b}=|\vec{b}|^2=27 \\
& \Rightarrow \vec{a} \cdot(\vec{c} \times \vec{b})=[\vec{a} \quad \vec{c} \quad \vec{b}]=(\vec{a} \times \vec{c}) \cdot \vec{b}=27 \quad \text{.... (ii)}
\end{aligned}$$

$$\begin{aligned}
& \text { Now } \vec{a} \cdot \vec{b}=3-6+3=0 \quad \text{.... (iii)}\\
& \vec{a} \cdot \vec{c}=3 \quad \text{.... (iv) (given)}
\end{aligned}$$

$$\begin{gathered}
\text { By (i), (ii), (iii) & (iv) } \\
27-0-3=24
\end{gathered}$$

</details>

---

### Q83. (JEE MAIN 2024 · medium)

Let $$\vec{a}=9 \hat{i}-13 \hat{j}+25 \hat{k}, \vec{b}=3 \hat{i}+7 \hat{j}-13 \hat{k}$$ and $$\vec{c}=17 \hat{i}-2 \hat{j}+\hat{k}$$ be three given vectors. If $$\vec{r}$$ is a vector such that $$\vec{r} \times \vec{a}=(\vec{b}+\vec{c}) \times \vec{a}$$ and $$\vec{r} \cdot(\vec{b}-\vec{c})=0$$, then $$\frac{|593 \vec{r}+67 \vec{a}|^2}{(593)^2}$$ is equal to __________.


**Answer:** 569

<details><summary>Solution</summary>

$$\begin{aligned}
& \vec{a}=9 \hat{i}-13 \hat{j}+25 \hat{k} \\
& \vec{b}=3 \hat{i}+7 \hat{j}-13 \hat{k} \\
& \vec{c}=17 \hat{i}-2 \hat{j}+\hat{k} \\
& \vec{r} \times \vec{a}=(\vec{b}+\vec{c}) \times \vec{a} \\
& (\vec{r}-(\vec{b}+\vec{c})) \times \vec{a}=0 \\
& \Rightarrow \vec{r}=(\vec{b}+\vec{c})+\lambda \vec{a} \\
& \vec{r}=(20 \hat{i}+5 \hat{j}-12 \hat{k})+\lambda(9 \hat{i}-13 \hat{j}+25 \hat{k}) \\
& =(20+9 \lambda) \hat{i}+(5-13 \lambda) \hat{j}+(25 \lambda-12) \hat{k}
\end{aligned}$$

Now $$\vec{r} \cdot(\vec{b}-\vec{c})=0$$

$$\vec{r} \cdot(-14 \hat{i}+9 \hat{j}-14 \hat{k})=0$$

Now

$$\begin{aligned}
& -14(20+9 \lambda)+9(5-13 \lambda)-14(25 \lambda-12)=0 \\
& -593 \lambda-67=0 \\
& \lambda=-\frac{67}{593} \\
& \therefore \vec{r}=(\vec{b}+\vec{c})-\frac{67}{593} \vec{a} \\
& \frac{|593 \vec{r}+67 \vec{a}|^2}{|593|^2}=|\vec{b}+\vec{c}|^2=|20 \hat{i}+5 \hat{j}-12 \hat{k}|^2 \\
& =569
\end{aligned}$$

</details>

---

### Q84. (JEE MAIN 2024 · hard)

Let $$\vec{a}=2 \hat{i}-3 \hat{j}+4 \hat{k}, \vec{b}=3 \hat{i}+4 \hat{j}-5 \hat{k}$$ and a vector $$\vec{c}$$ be such that $$\vec{a} \times(\vec{b}+\vec{c})+\vec{b} \times \vec{c}=\hat{i}+8 \hat{j}+13 \hat{k}$$. If $$\vec{a} \cdot \vec{c}=13$$, then $$(24-\vec{b} \cdot \vec{c})$$ is equal to _______.


**Answer:** 46

<details><summary>Solution</summary>

Let $$\hat{i}+8 \hat{j}+13 \hat{k}=\vec{u}$$

Given $$\vec{a} \times(\vec{b}+\vec{c})+\vec{b} \times \vec{c}=\vec{u}$$

$$\begin{gathered}
\Rightarrow \quad \vec{a} \times \vec{b}+\vec{a} \times \vec{c}+\vec{b} \times \vec{c}=\vec{u} \\
(\vec{a}+\vec{b}) \times c=\vec{u}-\vec{a} \times \vec{b}
\end{gathered}$$

Taking cross product with $$\vec{a}$$ on both sides

$$\vec{a} \times((\vec{a}+\vec{b}) \times \vec{c})=\vec{a} \times(\vec{u}-\vec{a} \times \vec{b})$$

$$\Rightarrow \quad \vec{c} \cdot\left(\vec{a}^2+\vec{a} \cdot \vec{b}\right)=13(\vec{a}+\vec{b})-\vec{a} \times \vec{u} +(\vec{a} \cdot \vec{b}) \cdot \vec{a}-\vec{a}^2 \vec{b}\quad$$ $$\{\because \vec{a} . \vec{c}=13\}$$

Putting the values, $$\vec{c}=(-1,-1,3)$$

$$\vec{b}.\vec{c}=-22$$

$$\Rightarrow  24-\vec{b} \cdot \vec{c}=46$$

</details>

---

### Q85. (JEE MAIN 2024 · medium)

Let $$\overrightarrow{\mathrm{a}}=\hat{i}-3 \hat{j}+7 \hat{k}, \overrightarrow{\mathrm{b}}=2 \hat{i}-\hat{j}+\hat{k}$$ and $$\overrightarrow{\mathrm{c}}$$ be a vector such that $$(\overrightarrow{\mathrm{a}}+2 \overrightarrow{\mathrm{b}}) \times \overrightarrow{\mathrm{c}}=3(\overrightarrow{\mathrm{c}} \times \overrightarrow{\mathrm{a}})$$.
If $$\vec{a} \cdot \vec{c}=130$$, then $$\vec{b} \cdot \vec{c}$$ is equal to __________.


**Answer:** 30

<details><summary>Solution</summary>

$$(\vec{a}+2 \vec{b}) \times \vec{c}=3(\vec{c} \times \vec{a})$$

$$\begin{aligned}
\Rightarrow \quad & \vec{b} \times \vec{c}+2(\vec{a} \times \vec{c})=0 \\
& (\vec{b}+2 \vec{a}) \times \vec{c}=0 \\
& \vec{c}=\lambda(\vec{b}+2 \vec{a}) \\
& \vec{c} \cdot \vec{a}=130 \Rightarrow \lambda=1 \\
& \vec{c}=4 \hat{i}-7 \hat{j}+15 \hat{k} \\
& \vec{b} . \vec{c}=30
\end{aligned}$$

</details>

---

### Q86. (JEE MAIN 2024 · medium)

Let $$\mathrm{ABC}$$ be a triangle of area $$15 \sqrt{2}$$ and the vectors $$\overrightarrow{\mathrm{AB}}=\hat{i}+2 \hat{j}-7 \hat{k}, \overrightarrow{\mathrm{BC}}=\mathrm{a} \hat{i}+\mathrm{b} \hat{j}+\mathrm{c} \hat{k}$$ and $$\overrightarrow{\mathrm{AC}}=6 \hat{i}+\mathrm{d} \hat{j}-2 \hat{k}, \mathrm{~d}>0$$. Then the square of the length of the largest side of the triangle $$\mathrm{ABC}$$ is _________.


**Answer:** 54

<details><summary>Solution</summary>

Area of triangle $$A B C=15 \sqrt{2}$$

$$\begin{aligned}
& \Rightarrow \frac{1}{2}|\overline{A B} \times \overline{A C}|=15 \sqrt{2} \quad \text{.... (i)}\\
& \quad \overline{A B} \times \overline{A C}\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
1 & 2 & -7 \\
6 & d & -2
\end{array}\right| \\
& =(7 d-4) \hat{i}-40 \hat{j}+(d-12) \hat{k} \quad \text{... (ii)}
\end{aligned}$$

From (i) and (ii) $$5 d^2-8 d-4=0$$

$$\Rightarrow d=\frac{-}{5}$$ (Rejected) or $$d=2$$

Also, $$\overline{A B}+\overline{B C}=\overline{A C}$$

$$\begin{aligned}
& \Rightarrow a+1=6 \Rightarrow a=5 \\
& b+2=d \Rightarrow b=0
\end{aligned}$$

and $$c-7=-2 \Rightarrow c=5$$

$$|\overline{A B}|=\sqrt{54},|\overline{A C}|=\sqrt{44},|\overline{B C}|=\sqrt{50}$$

Largest side has length of $$\sqrt{54}$$ units

</details>

---

### Q87. (JEE MAIN 2024 · medium)

Let $\overrightarrow{\mathrm{a}}=\hat{i}+\hat{j}+\hat{k}, \overrightarrow{\mathrm{b}}=-\hat{i}-8 \hat{j}+2 \hat{k}$ and $\overrightarrow{\mathrm{c}}=4 \hat{i}+\mathrm{c}_2 \hat{j}+\mathrm{c}_3 \hat{k}$ be three vectors such that $\overrightarrow{\mathrm{b}} \times \overrightarrow{\mathrm{a}}=\overrightarrow{\mathrm{c}} \times \overrightarrow{\mathrm{a}}$. If the angle between the vector $\overrightarrow{\mathrm{c}}$ and the vector $3 \hat{i}+4 \hat{j}+\hat{k}$ is $\theta$, then the greatest integer less than or equal to $\tan ^2 \theta$ is _______________.


**Answer:** 38

<details><summary>Solution</summary>

$\begin{aligned} & \vec{a}=\hat{i}+\hat{j}+k \\\\ & \vec{b}=\hat{i}+8 \hat{j}+2 k \\\\ & \vec{c}=4 \hat{i}+c_2 \hat{j}+c_3 k \\\\ & \vec{b} \times \vec{a}=\vec{c} \times \vec{a} \\\\ & (\vec{b}-\vec{c}) \times \vec{a}=0 \\\\ & \vec{b}-\vec{c}=\lambda \vec{\alpha} \\\\ & \vec{b}=\vec{c}+\lambda \vec{\alpha}\end{aligned}$

$\begin{aligned} & -\hat{\mathrm{i}}-8 \hat{\mathrm{j}}+2 \mathrm{k}=\left(4 \hat{\mathrm{i}}+\mathrm{c}_2 \hat{\mathrm{j}}+\mathrm{c}_3 \mathrm{k}\right)+\lambda(\hat{\mathrm{i}}+\hat{\mathrm{j}}+\mathrm{k}) \\\\ & \lambda+4=-1 \Rightarrow \lambda=-5 \\\\ & \lambda+\mathrm{c}_2=-8 \Rightarrow \mathrm{c}_2=-3 \\\\ & \lambda+\mathrm{c}_3=2 \Rightarrow \mathrm{c}_3=7 \\\\ & \overrightarrow{\mathrm{c}}=4 \hat{\mathrm{i}}-3 \hat{\mathrm{j}}+7 \mathrm{k}\end{aligned}$

$\begin{aligned} & \cos \theta=\frac{12-12+7}{\sqrt{26} \cdot \sqrt{74}}=\frac{7}{\sqrt{26} \cdot \sqrt{74}}=\frac{7}{2 \sqrt{481}} \\\\ & \tan ^2 \theta=\frac{625 \times 3}{49} \\\\ & {\left[\tan ^2 \theta\right]=38}\end{aligned}$

</details>

---

### Q88. (JEE MAIN 2024 · medium)

Let $$\vec{a}=3 \hat{i}+2 \hat{j}+\hat{k}, \vec{b}=2 \hat{i}-\hat{j}+3 \hat{k}$$ and $$\vec{c}$$ be a vector such that $$(\vec{a}+\vec{b}) \times \vec{c}=2(\vec{a} \times \vec{b})+24 \hat{j}-6 \hat{k}$$ and $$(\vec{a}-\vec{b}+\hat{i}) \cdot \vec{c}=-3$$. Then $$|\vec{c}|^2$$ is equal to ________.


**Answer:** 38

<details><summary>Solution</summary>

$$\begin{aligned}
& (\overrightarrow{\mathrm{a}}+\overrightarrow{\mathrm{b}}) \times \overrightarrow{\mathrm{c}}=2(\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}})+24 \hat{\mathrm{j}}-6 \hat{\mathrm{k}} \\
& (5 \hat{\mathrm{i}}+\hat{\mathrm{j}}+4 \hat{\mathrm{k}}) \times \overrightarrow{\mathrm{c}}=2(7 \hat{\mathrm{i}}-7 \hat{\mathrm{j}}-7 \hat{\mathrm{k}})+24 \hat{\mathrm{j}}-6 \hat{\mathrm{k}} \\
& \left|\begin{array}{lrr}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
5 & 1 & 4 \\
x & y & \mathrm{z}
\end{array}\right|=14 \hat{\mathrm{i}}+10 \hat{\mathrm{j}}-20 \hat{\mathrm{k}} \\
& \Rightarrow \hat{\mathrm{i}}(\mathrm{z}-4 \mathrm{y})-\hat{\mathrm{j}}(5 \mathrm{z}-4 \mathrm{x})+\hat{\mathrm{k}}(5 \mathrm{y}-\mathrm{x})=14 \hat{\mathrm{i}}+10 \hat{\mathrm{j}}-20 \hat{\mathrm{k}} \\
& \mathrm{z}-4 \mathrm{y}=14,4 \mathrm{x}-5 \mathrm{z}=10,5 \mathrm{y}-\mathrm{x}=-20 \\
& (\mathrm{a}-\mathrm{b}+\mathrm{i}) \cdot \overrightarrow{\mathrm{c}}=-3 \\
& (2 \hat{\mathrm{i}}+3 \hat{\mathrm{j}}-2 \hat{\mathrm{k}}) \cdot \overrightarrow{\mathrm{c}}=-3 \\
& 2 x+3 y-2 z=-3 \\
& \therefore x=5, y=-3, z=2 \\
& |\overrightarrow{\mathrm{c}}|^2=25+9+4=38
\end{aligned}$$

</details>

---

### Q89. (JEE MAIN 2024 · hard)

Let $$\vec{a}$$ and $$\vec{b}$$ be two vectors such that $$|\vec{a}|=1,|\vec{b}|=4$$, and $$\vec{a} \cdot \vec{b}=2$$. If $$\vec{c}=(2 \vec{a} \times \vec{b})-3 \vec{b}$$ and the angle between $$\vec{b}$$ and $$\vec{c}$$ is $$\alpha$$, then $$192 \sin ^2 \alpha$$ is equal to ________.


**Answer:** 48

<details><summary>Solution</summary>

$$\begin{aligned}
& \overrightarrow{\mathrm{b}} \cdot \overrightarrow{\mathrm{c}}=(2 \overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}}) \cdot \overrightarrow{\mathrm{b}}-3|\mathrm{b}|^2 \\
& |\mathrm{~b}||c| \cos \alpha=-3|\mathrm{~b}|^2 \\
& |\mathrm{c}| \cos \alpha=-12 \text {, as }|\mathrm{b}|=4 \\
& \overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{b}}=2 \\
& \cos \theta=\frac{1}{2} \Rightarrow \theta=\frac{\pi}{3} \\
& |c|^2=|(2 \overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}})-3 \overrightarrow{\mathrm{b}}|^2 \\
& =64 \times \frac{3}{4}+144=192 \\
& |c|^2 \cos ^2 \alpha=144 \\
& 192 \cos ^2 \alpha=144 \\
& 192 \sin ^2 \alpha=48
\end{aligned}$$

</details>

---

### Q90. (JEE MAIN 2024 · medium)

The least positive integral value of $\alpha$, for which the angle between the vectors $\alpha \hat{i}-2 \hat{j}+2 \hat{k}$ and $\alpha \hat{i}+2 \alpha \hat{j}-2 \hat{k}$ is acute, is ___________.


**Answer:** 5

<details><summary>Solution</summary>

$$\begin{aligned}
& \cos \theta=\frac{(\alpha \hat{\mathrm{i}}-2 \hat{\mathrm{j}}+2 \hat{\mathrm{k}}) \cdot(\alpha \hat{\mathrm{i}}+2 \alpha \hat{\mathrm{j}}-2 \hat{\mathrm{k}})}{\sqrt{\alpha^2+4+4} \sqrt{\alpha^2+4 \alpha^2+4}} \\
& \cos \theta=\frac{\alpha^2-4 \alpha-4}{\sqrt{\alpha^2+8} \sqrt{5 \alpha^2+4}} \\
& \Rightarrow \alpha^2-4 \alpha-4>0 \quad \Rightarrow(\alpha-2)^2>8 \\
& \Rightarrow \alpha^2-4 \alpha+4>8 \quad \alpha-22 \sqrt{2} \text { or } \alpha-22+2 \sqrt{2} \text { or } \alphaLeast positive integral value of $$\alpha \Rightarrow 5$$

</details>

---

### Q91. (JEE ADVANCED 2024 · hard)

Let $\vec{p}=2 \hat{i}+\hat{j}+3 \hat{k}$ and $\vec{q}=\hat{i}-\hat{j}+\hat{k}$. If for some real numbers $\alpha, \beta$, and $\gamma$, we have

$$ 15 \hat{i}+10 \hat{j}+6 \hat{k}=\alpha(2 \vec{p}+\vec{q})+\beta(\vec{p}-2 \vec{q})+\gamma(\vec{p} \times \vec{q}), $$

then the value of $\gamma$ is ________.


**Answer:** 2

<details><summary>Solution</summary>

$$15 \hat{\mathrm{i}}+10 \hat{\mathrm{j}}+6 \hat{\mathrm{k}}=\alpha(2 \overrightarrow{\mathrm{p}}+\overrightarrow{\mathrm{q}})+\beta(\overrightarrow{\mathrm{p}}-2 \overrightarrow{\mathrm{q}})+\gamma(\overrightarrow{\mathrm{p}} \times \overrightarrow{\mathrm{q}})$$

taking dot with $$(\overrightarrow{\mathrm{p}} \times \overrightarrow{\mathrm{q}})$$

$$
\begin{aligned}
& \left|\begin{array}{ccc}
15 & 10 & 6 \\
2 & 1 & 3 \\
1 & -1 & 1
\end{array}\right|=0+0+{\gamma}\left(\mathrm{p}^2 \mathrm{q}^2-(\overrightarrow{\mathrm{p}} \cdot \overrightarrow{\mathrm{q}})^2\right) \quad\left[\because(\overrightarrow{\mathrm{p}} \times \overrightarrow{\mathrm{q}})^2+(\overrightarrow{\mathrm{p}} \cdot \overrightarrow{\mathrm{q}})^2=\mathrm{p}^2 \mathrm{q}^2\right] \\
& \Rightarrow 52=26 \boldsymbol{\gamma} \\
& \therefore \gamma=2
\end{aligned}$$

</details>

---

### Q92. (JEE ADVANCED 2024 · medium)

Let $\overrightarrow{O P}=\frac{\alpha-1}{\alpha} \hat{i}+\hat{j}+\hat{k}, \overrightarrow{O Q}=\hat{i}+\frac{\beta-1}{\beta} \hat{j}+\hat{k}$ and $\overrightarrow{O R}=\hat{i}+\hat{j}+\frac{1}{2} \hat{k}$ be three vectors, where $\alpha, \beta \in \mathbb{R}-\{0\}$ and $O$ denotes the origin. If $(\overrightarrow{O P} \times \overrightarrow{O Q}) \cdot \overrightarrow{O R}=0$ and the point $(\alpha, \beta, 2)$ lies on the plane $3 x+3 y-z+l=0$, then the value of $l$ is ____________.


**Answer:** 5

<details><summary>Solution</summary>

$$\begin{aligned}
& (\overrightarrow{\mathrm{OP}} \times \overrightarrow{\mathrm{OQ}}) \cdot \overrightarrow{\mathrm{OR}}=0 \\
& \left|\begin{array}{ccc}
\frac{\alpha-1}{\alpha} & 1 & 1 \\
1 & \frac{\beta-1}{\beta} & 1 \\
1 & 1 & \frac{1}{2}
\end{array}\right|=0
\end{aligned}$$

$$\begin{array}{ll} 
\qquad\alpha+\beta+1=0 \quad \text{... (i)}\\
\text { Also } \quad (\alpha, \beta, 2) \text { lies on } 3 \mathrm{x}+3 \mathrm{y}-\mathrm{z}+l=0 \\
\Rightarrow \quad 3 \alpha+3 \beta-2+l=0 \quad \Rightarrow \quad l=2-3(\alpha+\beta) \\
\text { use (1) in it } \Rightarrow l=5
\end{array}$$

</details>

---

### Q93. (JEE MAIN 2023 · medium)

Let $S$ be the set of all $(\lambda, \mu)$ for which the vectors $\lambda \hat{i}-\hat{j}+\hat{k}, \hat{i}+2 \hat{j}+\mu \hat{k}$ and $3 \hat{i}-4 \hat{j}+5 \hat{k}$, where $\lambda-\mu=5$, are coplanar, then $\sum\limits_{(\lambda, \mu) \in S} 80\left(\lambda^2+\mu^2\right)$ is equal to :

A. 2370
B. 2130
C. 2210
D. 2290

**Answer:** D

<details><summary>Solution</summary>

Step 1: Given condition for coplanarity

For three vectors to be coplanar, their scalar triple product must be zero. We have the vectors A, B, and C, and we know the given relation between λ and μ:

$$A = \lambda \hat{i} - \hat{j} + \hat{k}$$

$$B = \hat{i} + 2 \hat{j} + \mu \hat{k}$$

$$C = 3 \hat{i} - 4 \hat{j} + 5 \hat{k}$$

Scalar triple product condition:

$$[A, B, C] = A \cdot (B \times C) = 0$$

Step 2: Calculate the cross product of B and C

$$B \times C = \begin{vmatrix}
\hat{i} & \hat{j} & \hat{k} \\
1 & 2 & \mu \\
3 & -4 & 5 \\
\end{vmatrix}$$

$$B \times C = (10 + 4 \mu) \hat{i} - (5 - 3 \mu) \hat{j} - 10 \hat{k}$$

Step 3: Calculate the scalar triple product and apply the coplanarity condition

$$[A, B, C] = A \cdot (B \times C) = \lambda(10 + 4 \mu) - 1(5 - 3 \mu) + 1(-10) = 0$$

Step 4: Substitute the given relation between λ and μ
Given that:

$$\lambda - \mu = 5$$

From the coplanarity condition, we have:

$$4 \lambda \mu + 10 \lambda - 3 \mu = 5$$

Now, substitute λ in terms of μ:

$$4(5 + \mu) \mu + 10(5 + \mu) - 3 \mu = 5$$

Step 5: Solve for μ and λ

Simplify the equation and solve for μ:

$$4 \mu^2 + 27 \mu + 45 = 0$$

Factor the equation:

$$(4 \mu + 15)(\mu + 3) = 0$$

So, the two possible values for μ are:

$$\mu = -3, \frac{-15}{4}$$

For each value of μ, find the corresponding value of λ using the given relation:

$$\lambda = \mu + 5$$

So, we get the values for λ:

$$\lambda = 2, \frac{5}{4}$$

Step 6: Calculate the sum

Now, we need to find the sum:

$$\sum\limits_{(\lambda, \mu) \in S} 80\left(\lambda^2 + \mu^2\right)$$

Substitute the values of λ and μ, and simplify:

$$80\left[(2^2 + (-3)^2) + \left(\frac{5}{4}\right)^2 + \left(\frac{-15}{4}\right)^2\right] = 80\left[13 + \frac{25}{16} + \frac{225}{16}\right]$$

$$= 80\left[13 + \frac{250}{16}\right] = 10 \times 229$$

$$= 2290$$

So, the correct answer is 2290 (Option D).

</details>

---

### Q94. (JEE MAIN 2023 · medium)

Let $\mathrm{ABCD}$ be a quadrilateral. If $\mathrm{E}$ and $\mathrm{F}$ are the mid points of the diagonals $\mathrm{AC}$ and $\mathrm{BD}$ respectively and $(\overrightarrow{A B}-\overrightarrow{B C})+(\overrightarrow{A D}-\overrightarrow{D C})=k \overrightarrow{F E}$, then $k$ is equal to :

A. -2
B. 4
C. -4
D. 2

**Answer:** C

<details><summary>Solution</summary>

Let the position vectors of $A, B, C,$ and $D$ be $\vec{a}, \vec{b}, \vec{c},$ and $\vec{d}$, respectively.

Then the position vector of $E$ is:

$$
\vec{E} = \frac{\vec{a} + \vec{c}}{2}
$$

And the position vector of $F$ is:

$$
\vec{F} = \frac{\vec{b} + \vec{d}}{2}
$$

Now, we are given the equation:

$$
(\overrightarrow{AB} - \overrightarrow{BC}) + (\overrightarrow{AD} - \overrightarrow{DC}) = k\overrightarrow{FE}
$$

We can rewrite this equation using the position vectors:

$$
(\vec{b} - \vec{a} - (\vec{c} - \vec{b})) + (\vec{d} - \vec{a} - (\vec{c} - \vec{d})) = k(\vec{E} - \vec{F})
$$

Simplifying the equation, we get:

$$
(2\vec{b} - 2\vec{a} - 2\vec{c} + 2\vec{d}) = \frac{k}{2}(2\vec{E} - 2\vec{F})
$$

Now substitute $\vec{E}$ and $\vec{F}$ expressions we found earlier:

$$
(2\vec{b} - 2\vec{a} - 2\vec{c} + 2\vec{d}) = \frac{k}{2}\left(2\left(\frac{\vec{a} + \vec{c}}{2}\right) - 2\left(\frac{\vec{b} + \vec{d}}{2}\right)\right)
$$

Simplifying the equation:

$$
(2\vec{b} - 2\vec{a} - 2\vec{c} + 2\vec{d}) =  -\frac{k}{2}(\vec{b} + \vec{d} - \vec{a} - \vec{c})
$$

Since both sides of the equation are equal:

$$
k = -4
$$

</details>

---

### Q95. (JEE MAIN 2023 · easy)

Let $$|\vec{a}|=2,|\vec{b}|=3$$ and the angle between the vectors $$\vec{a}$$ and $$\vec{b}$$ be $$\frac{\pi}{4}$$. Then $$|(\vec{a}+2 \vec{b}) \times(2 \vec{a}-3 \vec{b})|^{2}$$ is equal to :

A. 441
B. 482
C. 841
D. 882

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& |\vec{a}|=2 \\\\
& |\vec{b}|=3 \\\\
& \vec{a} \cdot \vec{b}=\frac{\pi}{4}
\end{aligned}
$$

$$
\begin{aligned}
& |(\vec{a}+2 \vec{b}) \times(2 \vec{a}-3 \vec{b})|^2 \\\\
& = |-3 \vec{a} \times \vec{b}+4 \vec{b} \times \vec{a}|^2 \\\\
& = |-3 \vec{a} \times \vec{b}-4 \vec{a} \times \vec{b}|^2 \\\\
& = |-7 \vec{a} \times \vec{b}|^2 \\\\
& = \left(-7|\vec{a}| \times|\vec{b}| \sin \left(\frac{\pi}{4}\right)\right)^2
\end{aligned}
$$

= $$
49 \times 4 \times 9 \times \frac{1}{2}=882
$$

</details>

---

### Q96. (JEE MAIN 2023 · medium)

Let for a triangle $$\mathrm{ABC}$$,

$$\overrightarrow{\mathrm{AB}}=-2 \hat{i}+\hat{j}+3 \hat{k}$$

$$\overrightarrow{\mathrm{CB}}=\alpha \hat{i}+\beta \hat{j}+\gamma \hat{k}$$

$$\overrightarrow{\mathrm{CA}}=4 \hat{i}+3 \hat{j}+\delta \hat{k}$$

If $$\delta > 0$$ and the area of the triangle $$\mathrm{ABC}$$ is $$5 \sqrt{6}$$, then $$\overrightarrow{C B} \cdot \overrightarrow{C A}$$ is equal to

A. 60
B. 54
C. 120
D. 108

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lh1phdby/e74db975-74e1-4987-80c4-b8ae4380dc69/bb54dde0-e665-11ed-9cfb-9bcc868d407f/file-1lh1phdbz.png)

$$
\begin{aligned}
& C A+A B=C B \\\\
& \Rightarrow +2 i+4 j+(\delta+3) k=\alpha i+\beta j+\gamma k \\\\
& \Rightarrow \alpha=+2, \beta=4, \gamma=\delta+3
\end{aligned}
$$

$$
\begin{aligned}
\text { Area } & =\frac{1}{2}|\overrightarrow{A B} \times \overrightarrow{B C}|=\left| {{1 \over 2}\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   { - 2} & 1 & 3  \cr 
   { + 2} & 4 & \gamma   \cr 

 } } \right|} \right|=5 \sqrt{6} \\\\
& =(\gamma-12)^2+(6+2 \gamma)^2+100=(10 \sqrt{6})^2 \\\\
& \Rightarrow 5 \gamma^2=320
\end{aligned}
$$

$$
\begin{aligned}
\Rightarrow\gamma^2  =64 \\\\
\Rightarrow\gamma  =8 \\\\
\Rightarrow\delta  =5 \\\\
\overrightarrow{C B} \cdot \overrightarrow{C A} & =(2 i+4 j+8 k)(4 i+3 j+5 k) \\\\
& =8+12+40 \\\\
& =60
\end{aligned}
$$

</details>

---

### Q97. (JEE MAIN 2023 · medium)

Let $$\vec{a}=\hat{i}+4 \hat{j}+2 \hat{k}, \vec{b}=3 \hat{i}-2 \hat{j}+7 \hat{k}$$ and $$\vec{c}=2 \hat{i}-\hat{j}+4 \hat{k}$$. If a vector $$\vec{d}$$ satisfies $$\vec{d} \times \vec{b}=\vec{c} \times \vec{b}$$ and $$\vec{d} \cdot \vec{a}=24$$, then $$|\vec{d}|^{2}$$ is equal to :

A. 313
B. 413
C. 423
D. 323

**Answer:** B

<details><summary>Solution</summary>

Given that $$\vec{d} \times \vec{b} = \vec{c} \times \vec{b}$$, we can rewrite this as:

$$(\vec{d} - \vec{c}) \times \vec{b} = \vec{0}$$

This implies that the vector $$\vec{d} - \vec{c}$$ is a scalar multiple of $$\vec{b}$$:

$$\vec{d} = \vec{c} + \lambda \vec{b}$$

Also, we are given that $$\vec{d} \cdot \vec{a} = 24$$:

$$(\vec{c} + \lambda \vec{b}) \cdot \vec{a} = 24$$

Now, we can find the value of $$\lambda$$ :

$$\lambda = \frac{24 - \vec{a} \cdot \vec{c}}{\vec{b} \cdot \vec{a}} = \frac{24 - 6}{9} = 2$$

Therefore, we have :

$$\vec{d} = \vec{c} + 2(\vec{b}) = 8\hat{i} - 5\hat{j} + 18\hat{k}$$

Now, we can find the squared magnitude of $$\vec{d}$$ :

$$|\vec{d}|^2 = 64 + 25 + 324 = 413$$

</details>

---

### Q98. (JEE MAIN 2023 · medium)

Let $$a, b, c$$ be three distinct real numbers, none equal to one. If the vectors $$a \hat{i}+\hat{\mathrm{j}}+\hat{\mathrm{k}}, \hat{\mathrm{i}}+b \hat{j}+\hat{\mathrm{k}}$$ and $$\hat{\mathrm{i}}+\hat{\mathrm{j}}+c \hat{\mathrm{k}}$$ are coplanar, then $$\frac{1}{1-a}+\frac{1}{1-b}+\frac{1}{1-c}$$ is equal to :

A. $$-$$2
B. 1
C. $$-$$1
D. 2

**Answer:** B

<details><summary>Solution</summary>

$$
\left|\begin{array}{lll}
a & 1 & 1 \\\\
1 & \mathrm{~b} & 1 \\\\
1 & 1 & \mathrm{c}
\end{array}\right|=0
$$

$$
\mathrm{C}_2 \rightarrow \mathrm{C}_2-\mathrm{C}_1, \mathrm{C}_3 \rightarrow \mathrm{C}_3-\mathrm{C}_1
$$

$$
\begin{aligned}
& \left|\begin{array}{lll}
a & 1-a & 1-a \\
1 & b-1 & 0 \\
1 & 0 & c-1
\end{array}\right|=0 \\\\
& a(b-1)(c-1)-(1-a)(c-1)+(1-a)(1-b)=0 \\\\
& a(1-b)(1-c)+(1-a)(1-c)+(1-a)(1-b)=0
\end{aligned}
$$

$$
\begin{aligned}
& \frac{\mathrm{a}}{1-\mathrm{a}}+\frac{1}{1-\mathrm{b}}+\frac{1}{1-\mathrm{c}}=0 \\\\
& \Rightarrow-1+\frac{1}{1-\mathrm{a}}+\frac{1}{1-\mathrm{b}}+\frac{1}{1-\mathrm{c}}=0 \\\\
& \Rightarrow \frac{1}{1-\mathrm{a}}+\frac{1}{1-\mathrm{b}}+\frac{1}{1-\mathrm{c}}=1
\end{aligned}
$$

</details>

---

### Q99. (JEE MAIN 2023 · medium)

Let $$\lambda \in \mathbb{Z}, \vec{a}=\lambda \hat{i}+\hat{j}-\hat{k}$$ and $$\vec{b}=3 \hat{i}-\hat{j}+2 \hat{k}$$. Let $$\vec{c}$$ be a vector such that $$(\vec{a}+\vec{b}+\vec{c}) \times \vec{c}=\overrightarrow{0}, \vec{a} \cdot \vec{c}=-17$$ and $$\vec{b} \cdot \vec{c}=-20$$. Then $$|\vec{c} \times(\lambda \hat{i}+\hat{j}+\hat{k})|^{2}$$ is equal to :

A. 53
B. 62
C. 49
D. 46

**Answer:** D

<details><summary>Solution</summary>

The given vectors are :

$$\vec{a} = \lambda \hat{i} + \hat{j} - \hat{k}$$

$$\vec{b} = 3\hat{i} - \hat{j} + 2\hat{k}$$

We are given that $(\vec{a} + \vec{b} + \vec{c}) \times \vec{c} = 0$ which implies $(\vec{a} + \vec{b}) \times \vec{c} = 0$. So, $\vec{c}$ is in the direction of $\vec{a} + \vec{b}$.

Let's denote $\vec{c} = \alpha (\vec{a} + \vec{b})$.

Substituting values for $\vec{a}$ and $\vec{b}$, we get :

$$\vec{c} = \alpha((\lambda + 3) \hat{i}  + \hat{k})$$

From the conditions $\vec{a} \cdot \vec{c} = -17$ and $\vec{b} \cdot \vec{c} = -20$, we can form two equations :

$$\alpha \lambda(\lambda + 3) - \alpha = -17 \quad \text{and} \quad \alpha(3\lambda + 9 + 2) = -20.$$

By solving the above equations, we find $\alpha = -1$ and $\lambda = 3$.

Substituting these values back into $\vec{c}$ gives $\vec{c} = -6 \hat{i}  - \hat{k}$.

Next, we need to find $|\vec{c} \times (\lambda \hat{i} + \hat{j} + \hat{k})|^2$.

This simplifies to :

$$|\vec{c} \times (3\hat{i} + \hat{j} + \hat{k})|^2$$

Calculate the cross product $\vec{c} \times (3\hat{i} + \hat{j} + \hat{k})$ which gives :

$$
=\left|\begin{array}{lll}
\hat{i} & \hat{j} & \hat{k} \\
-6 & 0 & -1 \\
3 & 1 & 1
\end{array}\right|=\hat{\mathrm{i}}+3 \hat{\mathrm{j}}-6 \hat{\mathrm{k}}
$$

Finally, the square of the magnitude of this vector is:

$$|\vec{c} \times (3\hat{i} + \hat{j} + \hat{k})|^2 = (1)^2 + 3^2 + (-6)^2 = 1 + 9 + 36 = 46.$$

</details>

---

### Q100. (JEE MAIN 2023 · medium)

If four distinct points with position vectors $$\vec{a}, \vec{b}, \vec{c}$$ and $$\vec{d}$$ are coplanar, then $$[\vec{a} \,\,\vec{b} \,\,\vec{c}]$$ is equal to :

A. $$[\vec{d} \,\,\,\,\,\vec{b} \,\,\,\,\,\vec{a}]+[\vec{a} \,\,\,\,\,\vec{c} \,\,\,\,\,\vec{d}]+[\vec{d} \,\,\,\,\,\vec{b} \,\,\,\,\,\vec{c}]$$
B. $$[\vec{b} \,\,\,\,\,\vec{c} \,\,\,\,\,\vec{d}]+[\vec{d} \,\,\,\,\,\vec{a} \,\,\,\,\,\vec{c}]+[\vec{d} \,\,\,\,\,\vec{b} \,\,\,\,\,\vec{a}]$$
C. $$[\vec{a} \,\,\,\,\,\vec{d} \,\,\,\,\,\vec{b}]+[\vec{d} \,\,\,\,\,\vec{c} \,\,\,\,\,\vec{a}]+[\vec{d} \,\,\,\,\,\vec{b} \,\,\,\,\,\vec{c}]$$
D. $$[\vec{d} \,\,\,\,\,\vec{c} \,\,\,\,\,\vec{a}]+[\vec{b} \,\,\,\,\,\vec{d} \,\,\,\,\,\vec{a}]+[\vec{c} \,\,\,\,\,\vec{d} \,\,\,\,\,\vec{b}]$$

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& {[\vec{b}-\vec{a} \,\,\,\,\,\vec{c}-\vec{a} \,\,\,\,\,\vec{d}-\vec{a}]=0} \\\\
& (\vec{b}-\vec{a}) \cdot[(\vec{c}-\vec{a}) \times(\vec{d}-\vec{a})]=0 \\\\
& (\vec{b}-\vec{a}) \cdot(\vec{c} \times \vec{d}-\vec{c} \times \vec{a}-\vec{a} \times \vec{d})=0 \\\\
& {[\vec{b}\,\,\,\,\, \vec{c} \,\,\,\,\,\vec{d}]-[\vec{b} \,\,\,\,\,\vec{c} \,\,\,\,\,\vec{a}]-[\vec{b} \,\,\,\,\,\vec{a} \,\,\,\,\,\vec{d}]-[\vec{a} \,\,\,\,\,\vec{c} \,\,\,\,\,\vec{d}]=0} \\\\
& \therefore [\vec{a} \,\,\,\,\,\vec{b} \,\,\,\,\,\vec{c}]=[\vec{b} \,\,\,\,\,\vec{c} \,\,\,\,\,\vec{d}]+[\vec{a} \,\,\,\,\,\vec{b} \,\,\,\,\,\vec{d}]+[\vec{a} \,\,\,\,\,\vec{d} \,\,\,\,\,\vec{c}] \\\\
& \quad=[\vec{d} \,\,\,\,\,\vec{c} \,\,\,\,\,\vec{a}]+[\vec{b} \,\,\,\,\,\vec{d} \,\,\,\,\,\vec{a}]+[\vec{c} \,\,\,\,\,\vec{d} \,\,\,\,\,\vec{b}]
\end{aligned}
$$

</details>

---

### Q101. (JEE MAIN 2023 · medium)

For any vector $$\vec{a}=a_{1} \hat{i}+a_{2} \hat{j}+a_{3} \hat{k}$$, with $$10\left|a_{i}\right|(A): $$\max \left\{\left|a_{1}\right|,\left|a_{2}\right|,\left|a_{3}\right|\right\} \leq|\vec{a}|$$

(B) : $$|\vec{a}| \leq 3 \max \left\{\left|a_{1}\right|,\left|a_{2}\right|,\left|a_{3}\right|\right\}$$

A. Only (B) is true
B. Only (A) is true
C. Neither (A) nor (B) is true
D. Both (A) and (B) are true

**Answer:** D

<details><summary>Solution</summary>

We have,

$$
\begin{aligned}
& 10\left|a_i\right|<1, i=1,2,3 \\\\
& \text { Let } \left|a_1\right| \geq\left|a_2\right| \geq\left|a_3\right| \\\\
& |\vec{a}|=\sqrt{a_1^2+a_2^2+a_3^2} \geq \sqrt{a_1^2} \\\\
& \therefore|\vec{a}| \geq\left|a_1\right| \text { or } \max \left\{\left|a_1\right|,\left|a_2\right|,\left|a_3\right|\right\} \text {. }
\end{aligned}
$$

Hence, (A) is true.

$$
\begin{array}{rlrl} 
&  |\vec{a}|  =\sqrt{a_1^2+a_2^2+a_3^2} \leq \sqrt{a_1^2+a_1^2+a_1^2} \\\\
& =\sqrt{3}\left|a_1\right| \\\\
\therefore &  |\vec{a}|=\sqrt{3}\left|a_1\right|<3\left|a_1\right| \\\\
\therefore & |\vec{a}|<3 \max \left\{\left|a_1\right|,\left|a_2\right|,\left|a_3\right|\right\}
\end{array}
$$

Hence, (B) is also true.

</details>

---

### Q102. (JEE MAIN 2023 · medium)

Let $$\vec{a}$$ be a non-zero vector parallel to the line of intersection of the two planes described by $$\hat{i}+\hat{j}, \hat{i}+\hat{k}$$ and $$\hat{i}-\hat{j}, \hat{j}-\hat{k}$$. If $$\theta$$ is the angle between the vector $$\vec{a}$$ and the vector $$\vec{b}=2 \hat{i}-2 \hat{j}+\hat{k}$$ and $$\vec{a} \cdot \vec{b}=6$$, then the ordered pair $$(\theta,|\vec{a} \times \vec{b}|)$$ is equal to :

A. $$\left(\frac{\pi}{3}, 3 \sqrt{6}\right)$$
B. $$\left(\frac{\pi}{3}, 6\right)$$
C. $$\left(\frac{\pi}{4}, 3 \sqrt{6}\right)$$
D. $$\left(\frac{\pi}{4}, 6\right)$$

**Answer:** D

<details><summary>Solution</summary>

We have, $$\vec{a}$$ is non-zero vector parallel to the line of intersection of the two planes described by $\hat{\mathbf{i}}+\hat{\mathbf{j}}, \hat{\mathbf{i}}+\hat{\mathbf{k}}$ and $\hat{\mathbf{i}}-\hat{\mathbf{j}}, \hat{\mathbf{j}}-\hat{\mathbf{k}}$.

Let $\mathbf{n}_1$ and $\mathbf{n}_2$ are the normal vector to the plane $\hat{\mathbf{i}}+\hat{\mathbf{j}}, \hat{\mathbf{i}}+\hat{\mathbf{k}}$ and $\hat{\mathbf{i}}-\hat{\mathbf{j}}, \hat{\mathbf{j}}-\hat{\mathbf{k}}$, respectively.

$$
\begin{aligned}
& n_1=\left|\begin{array}{ccc}
\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\
1 & 1 & 0 \\
1 & 0 & 1
\end{array}\right|=\hat{\mathbf{i}}-\hat{\mathbf{j}}-\hat{\mathbf{k}} \\\\
& n_2=\left|\begin{array}{ccc}
\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\
1 & -1 & 0 \\
1 & 0 & -1
\end{array}\right|=\hat{\mathbf{i}}+\hat{\mathbf{j}}+\hat{\mathbf{k}} \\\\
& \vec{a}=\lambda\left|n_1 \times n_2\right|
\end{aligned}
$$

[ $\because \mathbf{a}$ is parallel to line of intersection of both planes]

$$
\begin{aligned}
& =\lambda\left|\begin{array}{ccc}
\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\
1 & -1 & -1 \\
1 & 1 & 1
\end{array}\right| \\\\
& =\lambda(-2 \hat{\mathbf{j}}+2 \hat{\mathbf{k}})
\end{aligned}
$$

$$\vec{a} \cdot \vec{b}  =6 [Given]$$

$$\lambda(0+4+2)  =6 $$

$$\lambda  =1$$

$$
\begin{aligned}
\therefore  \vec{a} & =-2 \hat{\mathbf{j}}+2 \hat{\mathbf{k}} \\\\
\cos \theta & =\frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}=\frac{6}{\sqrt{4+4} \sqrt{4+4+1}} \\\\
& =\frac{1}{\sqrt{2}}
\end{aligned}
$$

$$
\therefore \theta=\frac{\pi}{4}
$$

$$
\begin{aligned}
\vec{a} \times \vec{b} & =\left|\begin{array}{ccc}
\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\
0 & -2 & 2 \\
2 & -2 & 1
\end{array}\right| \\\\
& =2 \hat{\mathbf{i}}+4 \hat{\mathbf{j}}+4 \hat{\mathbf{k}} \\\\
|\vec{a} \times \vec{b}| & =\sqrt{4+16+16}=6 \\\\
\text { Hence, }(\theta,|\vec{a} \times \vec{b}|) & =\left(\frac{\pi}{4}, 6\right)
\end{aligned}
$$

</details>

---

### Q103. (JEE MAIN 2023 · medium)

Let $$\vec{a}=2 \hat{i}+7 \hat{j}-\hat{k}, \vec{b}=3 \hat{i}+5 \hat{k}$$ and $$\vec{c}=\hat{i}-\hat{j}+2 \hat{k}$$. Let $$\vec{d}$$ be a vector which is perpendicular to both $$\vec{a}$$ and $$\vec{b}$$, and $$\vec{c} \cdot \vec{d}=12$$. Then $$(-\hat{i}+\hat{j}-\hat{k}) \cdot(\vec{c} \times \vec{d})$$ is equal to :

A. 24
B. 42
C. 44
D. 48

**Answer:** C

<details><summary>Solution</summary>

If $\vec{d}$ is $\perp$ to both $\vec{a}$ and $\vec{b}$ then

$$
\vec{d}=\lambda(\vec{a} \times \vec{b})=\lambda\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
2 & 7 & -1 \\
3 & 0 & 5
\end{array}\right|=(35 \hat{i}-13 \hat{j}-21 \hat{k}) \lambda
$$

$$
\begin{aligned}
& \text { but } \vec{c} \cdot \vec{d}=12 \Rightarrow \lambda(35 \times 1+13 \times 1-21 \times 2)=12 \\\\
& \Rightarrow \lambda(6)=12 \Rightarrow \lambda=2 \\\\
& \vec{\lambda}=2(35 \hat{i}-13 \hat{j}-21 \hat{k})
\end{aligned}
$$

$$
\begin{aligned}
& \text { Now, }(-\hat{i}+\hat{j}-\hat{k}) \cdot(\vec{c} \times \vec{d}) \\\\
& =\left|\begin{array}{ccc}
-1 & 1 & -1 \\
1 & -1 & 2 \\
70 & -26 & -42
\end{array}\right| \\\\
& =-94+182-44=44
\end{aligned}
$$

</details>

---

### Q104. (JEE MAIN 2023 · medium)

If the points $$\mathrm{P}$$ and $$\mathrm{Q}$$ are respectively the circumcenter and the orthocentre of a $$\triangle \mathrm{ABC}$$, then $$\overrightarrow{\mathrm{PA}}+\overrightarrow{\mathrm{PB}}+\overrightarrow{\mathrm{PC}}$$ is
equal to :

A. $$\overrightarrow {QP} $$
B. $$\overrightarrow {PQ} $$
C. $$2\overrightarrow {PQ} $$
D. $$2\overrightarrow {QP} $$

**Answer:** B

<details><summary>Solution</summary>

1. **Circumcenter $ P $**:
 

The circumcenter of a triangle is equidistant from the vertices of the triangle. It is the center of the circumcircle, the circle that passes through all three vertices of the triangle.

2. **Orthocenter $ Q $**:
 

The orthocenter of a triangle is the point of intersection of its three altitudes. An altitude of a triangle is a perpendicular line segment drawn from a vertex to its opposite side (or its extension).

3. **Centroid $ G $**:

The centroid of a triangle is the point of intersection of its medians. A median of a triangle is a line segment joining a vertex to the midpoint of the opposite side. The centroid always divides each median in a 2:1 ratio, with the larger segment being closer to the vertex.

With the above definitions, it's known that the centroid divides the line segment joining the circumcenter and orthocenter in the ratio 2 : 1, meaning :

$ \overrightarrow{PG} =  \frac{2}{3} \overrightarrow{PQ} $

$ \overrightarrow{PQ} = 3\overrightarrow{PG} $
  
The position vector of the centroid $G$ in terms of the vertices $A, B,$ and $C$ is :

$ \overrightarrow{G} = \frac{\overrightarrow{A} + \overrightarrow{B} + \overrightarrow{C}}{3} $

Because $P$ is the circumcenter and is at the origin in this problem:

$ \overrightarrow{PA} = \overrightarrow{A} $

$ \overrightarrow{PB} = \overrightarrow{B} $

$ \overrightarrow{PC} = \overrightarrow{C} $

Substituting these into the equation for $G$ :

$ \overrightarrow{PG} = \frac{\overrightarrow{PA} + \overrightarrow{PB} + \overrightarrow{PC}}{3} $

Now, using the relationship between $PQ$ and $PG$ established earlier :

$ \overrightarrow{PQ} = 3\overrightarrow{PG} = \overrightarrow{PA} + \overrightarrow{PB} + \overrightarrow{PC} $

</details>

---

### Q105. (JEE MAIN 2023 · medium)

Let O be the origin and the position vector of the point P be $$ - \widehat i - 2\widehat j + 3\widehat k$$. If the position vectors of the points A, B and C are $$ - 2\widehat i + \widehat j - 3\widehat k,2\widehat i + 4\widehat j - 2\widehat k$$ and $$ - 4\widehat i + 2\widehat j - \widehat k$$ respectively, then the projection of the vector $$\overrightarrow {OP} $$ on a vector perpendicular to the vectors $$\overrightarrow {AB} $$ and $$\overrightarrow {AC} $$ is :

A. $$\frac{7}{3}$$
B. 3
C. $$\frac{10}{3}$$
D. $$\frac{8}{3}$$

**Answer:** B

<details><summary>Solution</summary>

Given, the position vector of point P is :
$ \overrightarrow{OP} = -\widehat{i} - 2\widehat{j} + 3\widehat{k} $

Position vectors of points A, B, and C are :

$ \overrightarrow{OA} = -2\widehat{i} + \widehat{j} - 3\widehat{k} $

$ \overrightarrow{OB} = 2\widehat{i} + 4\widehat{j} - 2\widehat{k} $

$ \overrightarrow{OC} = -4\widehat{i} + 2\widehat{j} - \widehat{k} $

Now, vectors $ \overrightarrow{AB} $ and $ \overrightarrow{AC} $ can be calculated as :

$ \overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA} $

$ = (2 + 2)\widehat{i} + (4 - 1)\widehat{j} - (-2 + 3)\widehat{k} $

$ = 4\widehat{i} + 3\widehat{j} - \widehat{k} $

$ \overrightarrow{AC} = \overrightarrow{OC} - \overrightarrow{OA} $

$ = (-4 + 2)\widehat{i} + (2 - 1)\widehat{j} - (-1 + 3)\widehat{k} $

$ = -2\widehat{i} + \widehat{j} - 2\widehat{k} $

$$
\begin{aligned}
\text { Now, } \overrightarrow{A B} \times \overrightarrow{A C} & =\left|\begin{array}{ccc}
\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\
4 & 3 & 1 \\
-2 & 1 & 2
\end{array}\right| \\\\
& =\hat{\mathbf{i}}(5)+\hat{\mathbf{j}}(-2-8)+\hat{\mathbf{k}}(4+6) \\\\
& =5 \hat{\mathbf{i}}-10 \hat{\mathbf{j}}+10 \hat{\mathbf{k}} \\\\
&\overrightarrow{O P}  =-\hat{\mathbf{i}}-2 \hat{\mathbf{j}}+3 \hat{\mathbf{k}}
\end{aligned}
$$

To find the projection of $ \overrightarrow{OP} $ onto $ \overrightarrow{AB} \times \overrightarrow{AC} $, we need to find the dot product between $ \overrightarrow{OP} $ and the normalized vector $ \overrightarrow{AB} \times \overrightarrow{AC} $.

First, find the magnitude of $ \overrightarrow{AB} \times \overrightarrow{AC} $ :

$ |\overrightarrow{AB} \times \overrightarrow{AC}| = \sqrt{5^2 + (-10)^2 + 10^2} $

$ = \sqrt{25 + 100 + 100} $

$ = \sqrt{225} $

$ = 15 $

The projection of vector $ \overrightarrow{OP} $ onto a vector perpendicular to both $ \overrightarrow{AB} $ and $ \overrightarrow{AC} $ (which is $ \overrightarrow{AB} \times \overrightarrow{AC}$) is given by :

$ \frac{\overrightarrow{OP} \cdot (\overrightarrow{AB} \times \overrightarrow{AC})}{| \overrightarrow{AB} \times \overrightarrow{AC} |} $

= $ \frac{(-\hat{i} - 2\hat{j} + 3\hat{k}) \cdot (5\hat{i} - 10\hat{j} + 10\hat{k})}{\sqrt{25 + 100 + 100}} $

$ = \frac{-5 + 20 + 30}{15} $

$ = \frac{45}{15} = 3 $

</details>

---

### Q106. (JEE MAIN 2023 · medium)

An arc PQ of a circle subtends a right angle at its centre O. The mid point of the arc PQ is R. If $$\overrightarrow {OP}  = \overrightarrow u ,\overrightarrow {OR}  = \overrightarrow v $$, and $$\overrightarrow {OQ}  = \alpha \overrightarrow u  + \beta \overrightarrow v $$, then $$\alpha ,{\beta ^2}$$ are the roots of the equation :

A. $${x^2} + x - 2 = 0$$
B. $$3{x^2} + 2x - 1 = 0$$
C. $$3{x^2} - 2x - 1 = 0$$
D. $${x^2} - x - 2 = 0$$

**Answer:** D

<details><summary>Solution</summary>

An arc $P Q$ of a circle subtends a right angle at its centre $O$. The mid-point of an $\operatorname{arc} P Q$ is $R$. So, $P R=R Q$ 

Also given that, $$\overrightarrow {OP}  = \overrightarrow u ,\overrightarrow {OR}  = \overrightarrow v $$, and $$\overrightarrow {OQ}  = \alpha \overrightarrow u  + \beta \overrightarrow v $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnbavvev/3506a77b-c00f-43d4-873d-aea0b917a5f0/c874fd70-6275-11ee-af05-bf9054b926c1/file-6y3zli1lnbavvew.png)

Let $$\overrightarrow {OP}  = \overrightarrow u$$

$$
\begin{aligned}
& \overrightarrow{OQ}=\overrightarrow{q}=\alpha \overrightarrow{u}+\beta \overrightarrow{v} \\\\
& \overrightarrow{O R}=\overrightarrow{v}
\end{aligned}
$$

Clearly, $\overrightarrow{q}=\hat{\mathbf{j}}$

$$
\overrightarrow{u}=\hat{\mathbf{i}}, \overrightarrow{v}=\frac{\hat{\mathbf{i}}+\hat{\mathbf{j}}}{\sqrt{2}}
$$

Now, given, $\overrightarrow{q}=\alpha \overrightarrow{u}+\beta \overrightarrow{v}$

$$
\begin{array}{ll}
\Rightarrow & \hat{\mathbf{j}}=\alpha(\hat{\mathbf{i}})+\beta\left(\frac{\hat{\mathbf{i}}+\hat{\mathbf{j}}}{\sqrt{2}}\right) \\\\
\Rightarrow & \hat{\mathbf{j}}=\mathbf{i}\left(\alpha+\frac{\beta}{\sqrt{2}}\right)+\frac{\beta}{\sqrt{2}} \hat{\mathbf{j}}
\end{array}
$$

On comparing both sides, we get

$$
\begin{array}{rlrl}
\alpha+\frac{\beta}{\sqrt{2}}  =0 \text { and } \frac{\beta}{\sqrt{2}}=1 \\\\
\Rightarrow  \alpha  =-\frac{\beta}{\sqrt{2}} \quad \therefore \beta  =\sqrt{2} \\\\
\Rightarrow  \alpha  =-1, \beta^2=2
\end{array}
$$

Now, $\alpha$ and $\beta^2$ are roots of the quadratic equation is $x^2-x-2=0$

</details>

---

### Q107. (JEE MAIN 2023 · medium)

Let the vectors $$\vec{u}_{1}=\hat{i}+\hat{j}+a \hat{k}, \vec{u}_{2}=\hat{i}+b \hat{j}+\hat{k}$$ and $$\vec{u}_{3}=c \hat{i}+\hat{j}+\hat{k}$$ be coplanar. If the vectors $$\vec{v}_{1}=(a+b) \hat{i}+c \hat{j}+c \hat{k}, \vec{v}_{2}=a \hat{i}+(b+c) \hat{j}+a \hat{k}$$ and $$\vec{v}_{3}=b \hat{i}+b \hat{j}+(c+a) \hat{k}$$ are also coplanar, then $$6(\mathrm{a}+\mathrm{b}+\mathrm{c})$$ is equal to :

A. 12
B. 6
C. 0
D. 4

**Answer:** A

<details><summary>Solution</summary>

Since, $\vec{u}_1, \vec{u}_2, \vec{u}_3$ are coplanar.

So, $\left[\begin{array}{lll}\vec{u}_1 & \vec{u}_2 & \vec{u}_3\end{array}\right]=0$

$$
\begin{aligned}
& \Rightarrow\left|\begin{array}{lll}
1 & 1 & a \\
1 & b & 1 \\
c & 1 & 1
\end{array}\right|=0 \\\\
& \Rightarrow 1(b-1)-1(1-c)+a(1-b c)=0 \\\\
& \Rightarrow b-1-1+c+a-a b c=0 \\\\
& \Rightarrow a+b+c-2=a b c ........... (i)
\end{aligned}
$$

Also, $\left[\begin{array}{lll}\vec{v}_1 & \vec{v}_2 & \vec{v}_3\end{array}\right]=0$

$$
\begin{aligned}
& \Rightarrow\left|\begin{array}{ccc}
a+b & c & c \\
a & b+c & a \\
b & b & c+a
\end{array}\right|=0 \\
& \Rightarrow(a+b)\left[b c+b a+c^2+c a-a b\right]-c\left[a c+a^2-a b\right] \\\\
& \quad+c\left[a b-b^2-b c\right]=0
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow a b c+a c^2+a^2 c+b^2 c+b c^2+a b c-a c^2-a^2 c \\\\
& +a b c+a b c-b^2 c-b c^2=0 \\\\
& \Rightarrow 4 a b c=0 \Rightarrow a b c=0 \\\\
& \begin{array}{lr}
\text { So, } a+b+c-2=0 [from (i)]\\\\
\Rightarrow a+b+c=2
\end{array} \\\\
& \Rightarrow 6(a+b+c)=12
\end{aligned}
$$

</details>

---

### Q108. (JEE MAIN 2023 · medium)

The area of the quadrilateral $$\mathrm{ABCD}$$ with vertices $$\mathrm{A}(2,1,1), \mathrm{B}(1,2,5), \mathrm{C}(-2,-3,5)$$ and $$\mathrm{D}(1,-6,-7)$$ is equal to :

A. 48
B. $$8 \sqrt{38}$$
C. 54
D. $$9 \sqrt{38}$$

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Here } \overrightarrow{\mathrm{AC}}=(-2-2) \hat{i}+(-3-1) \hat{j}+(5-1) \hat{k} \\\\
& =-4 \hat{i}-4 \hat{j}+4 \hat{k} \\\\
& \overrightarrow{\mathrm{BD}}=(1-1) \hat{i}+(-6-2) \hat{j}+(-7-5) \hat{k} \\\\
& =-8 \hat{j}-12 \hat{k}
\end{aligned}
$$

So, area of quadrilateral $=\frac{1}{2}| \overrightarrow{\mathrm{AC}} \times \overrightarrow{\mathrm{BD}} \mid$

$$
\begin{aligned}
& =\frac{1}{2}\left\|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
-4 & -4 & 4 \\
0 & -8 & -12
\end{array}\right\| \\\\
& =\frac{1}{2}|(48+32) \hat{i}-(48-0) \hat{j}+(32-0) \hat{k}| \\\\
& =\frac{1}{2}|80 \hat{i}-48 \hat{j}+32 \hat{k}| \\\\
& =\frac{1}{2} 16|15 \hat{i}-3 \hat{j}+2 \hat{k}| \\\\
& =8 \sqrt{25+9+4}=8 \sqrt{38} \text { sq units. }
\end{aligned}
$$

</details>

---

### Q109. (JEE MAIN 2023 · medium)

If the points with position vectors $$\alpha \hat{i}+10 \hat{j}+13 \hat{k}, 6 \hat{i}+11 \hat{j}+11 \hat{k}, \frac{9}{2} \hat{i}+\beta \hat{j}-8 \hat{k}$$ are collinear, then $$(19 \alpha-6 \beta)^{2}$$ is equal to :

A. 16
B. 49
C. 36
D. 25

**Answer:** C

<details><summary>Solution</summary>

Given : Points with position vectors

$$
\alpha \hat{i}+10 \hat{j}+13 \hat{k}, 6 \hat{i}+11 \hat{j}+11 \hat{k}
$$

and $\frac{9}{2} \hat{i}+\beta \hat{j}-8 \hat{k}$ are collinear.

So, $\frac{\alpha-6}{6-\frac{9}{2}}=\frac{10-11}{11-\beta}=\frac{13-11}{11+8}$

$$
\begin{aligned}
& \Rightarrow \frac{2(\alpha-6)}{3}=\frac{-1}{11-\beta}=\frac{2}{19} \\\\
& \Rightarrow \frac{2}{3}(\alpha-6)=\frac{2}{19}
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow 19 \alpha-114=3 \Rightarrow 19 \alpha=117 \\\\
& \Rightarrow \alpha=\frac{117}{19}
\end{aligned}
$$

And, $\frac{-1}{11-\beta}=\frac{2}{19}$

$$
\begin{aligned}
& \Rightarrow-19=22-2 \beta \\\\
& \Rightarrow 2 \beta=41 \\\\
& \Rightarrow \beta=\frac{41}{2}
\end{aligned}
$$

$$
\begin{aligned}
& \therefore(19 \alpha-6 \beta)^2=\left(19 \times \frac{117}{19}-\frac{6 \times 41}{2}\right)^2 \\\\
& =(117-123)^2=36
\end{aligned}
$$

</details>

---

### Q110. (JEE MAIN 2023 · medium)

Let the vectors $$\vec{a}, \vec{b}, \vec{c}$$ represent three coterminous edges of a parallelopiped of volume V. Then the volume of the parallelopiped, whose coterminous edges are represented by $$\vec{a}, \vec{b}+\vec{c}$$ and $$\vec{a}+2 \vec{b}+3 \vec{c}$$ is equal to :

A. 3 V
B. 2 V
C. 6 V
D. V

**Answer:** D

<details><summary>Solution</summary>

Given that the volume $V$ of the parallelepiped formed by the vectors $\vec{a}$, $\vec{b}$, and $\vec{c}$ is represented by the scalar triple product $[\vec{a},\vec{b},\vec{c}]$, which is the determinant of the 3 x 3 matrix with vectors $\vec{a}$, $\vec{b}$, and $\vec{c}$ as its rows (or columns).

When the vectors representing the coterminous edges of the parallelepiped are $\vec{a}$, $\vec{b} + \vec{c}$, and $\vec{a} + 2\vec{b} + 3\vec{c}$, the volume $V$ of the parallelepiped is represented by :

$\begin{aligned} & V=[\vec{a}, \vec{b}+\vec{c}, \vec{a}+2 \vec{b}+3 \vec{c}] \\\\ & =\left|\begin{array}{lll}1 & 0 & 0 \\ 0 & 1 & 1 \\ 1 & 2 & 3\end{array}\right|\left[\begin{array}{ll}\vec{a} & \vec{b} & \vec{c}\end{array}\right] \\\\ & =1(3-2)[\vec{a}, \vec{b}, \vec{c}] \\\\ & =\left[\begin{array}{lll}\vec{a} & \vec{b} & \vec{c}\end{array}\right]=V \end{aligned}$

</details>

---

### Q111. (JEE MAIN 2023 · medium)

The sum of all values of $$\alpha$$, for which the points whose position vectors are $$\hat{i}-2 \hat{j}+3 \hat{k}, 2 \hat{i}-3 \hat{j}+4 \hat{k},(\alpha+1) \hat{i}+2 \hat{k}$$ and $$9 \hat{i}+(\alpha-8) \hat{j}+6 \hat{k}$$ are coplanar, is equal to :

A. 6
B. 4
C. $$-$$2
D. 2

**Answer:** D

<details><summary>Solution</summary>

Let $\overrightarrow{O A}=\hat{\mathbf{i}}-2 \hat{\mathbf{j}}+3 \hat{\mathbf{k}}$

$$
\begin{aligned}
& \overrightarrow{O B}=2 \hat{\mathbf{i}}-3 \hat{\mathbf{j}}+4 \hat{\mathbf{k}} \\\\
& \overrightarrow{O C}=(a+1) \hat{\mathbf{i}}+2 \hat{\mathbf{k}}
\end{aligned}
$$

and $ \overrightarrow{O D}=9 \hat{\mathbf{i}}+(a-8) \hat{\mathbf{j}}+6 \hat{\mathbf{k}}$

$$
\begin{array}{ll}
&\therefore  \overrightarrow{A B}=\hat{\mathbf{i}}-\hat{\mathbf{j}}+\hat{\mathbf{k}} \\\\
& \overrightarrow{A C}=a \hat{\mathbf{i}}+2 \hat{\mathbf{j}}-\hat{\mathbf{k}} \\\\
&\text { and }  \overrightarrow{A D}=8 \hat{\mathbf{i}}+(a-6) \hat{\mathbf{j}}+3 \hat{\mathbf{k}}
\end{array}
$$

Since, given point are coplanar

$$
\begin{aligned}
& \therefore \quad[\overrightarrow{A B}, \overrightarrow{A C}, \overrightarrow{A D}]=0 \\\\
& \Rightarrow\left|\begin{array}{ccr}
1 & -1 & 1 \\
a & 2 & -1 \\
8 & a-6 & 3
\end{array}\right|=0 \\\\
& \Rightarrow 1(6+a-6)+1(3 a+8)+1\left(a^2-6 a-16\right)=0 \\\\
& \Rightarrow a+3 a+8+a^2-6 a-16=0 \Rightarrow a^2-2 a-8=0 \\\\
& \Rightarrow a^2-4 a+2 a-8=0 \Rightarrow a(a-4)+2(a-4)=0 \\\\
& \Rightarrow(a-4)(a+2)=0 \Rightarrow a=4,-2 \\\\
& \therefore \text { Sum of all values of } a=4-2=2
\end{aligned}
$$

</details>

---

### Q112. (JEE MAIN 2023 · medium)

Let the position vectors of the points A, B, C and D be
$$5 \hat{i}+5 \hat{j}+2 \lambda \hat{k}, \hat{i}+2 \hat{j}+3 \hat{k},-2 \hat{i}+\lambda \hat{j}+4 \hat{k}$$ and $$-\hat{i}+5 \hat{j}+6 \hat{k}$$. Let the set $$S=\{\lambda \in \mathbb{R}$$ :
the points A, B, C and D are coplanar $$\}$$. 

Then $$\sum_\limits{\lambda \in S}(\lambda+2)^{2}$$ is equal to :

A. $$\frac{37}{2}$$
B. 25
C. 13
D. 41

**Answer:** D

<details><summary>Solution</summary>

Given, position vectors of the points $A, B, C$ and $D$ be 

$5 \hat{\mathbf{i}}+5 \hat{\mathbf{j}}+2 \lambda \hat{\mathbf{k}}, \hat{\mathbf{i}}+2 \hat{\mathbf{j}}+3 \hat{\mathbf{k}},-2 \hat{\mathbf{i}}+\lambda \hat{\mathbf{j}}+4 \hat{\mathbf{k}}$ and $-\hat{\mathbf{i}}+5 \hat{\mathbf{j}}+6 \hat{\mathbf{k}}$

$$
\begin{aligned}
\overrightarrow{A B} & =(\hat{\mathbf{i}}+2 \hat{\mathbf{j}}+3 \hat{\mathbf{k}})-(5 \hat{\mathbf{i}}+5 \hat{\mathbf{j}}+2 \lambda \hat{\mathbf{k}})=-4 \hat{\mathbf{i}}-3 \hat{\mathbf{j}}+(3-2 \lambda) \hat{\mathbf{k}} \\\\
\overrightarrow{A C} & =(-2 \hat{\mathbf{i}}+\lambda \hat{\mathbf{j}}+4 \hat{\mathbf{k}})-(5 \hat{\mathbf{i}}+5 \hat{\mathbf{j}}+2 \lambda \hat{\mathbf{k}}) \\\\
& =-7 \hat{\mathbf{i}}+(\lambda-5) \hat{\mathbf{j}}+(4-2 \lambda) \hat{\mathbf{k}}
\end{aligned}
$$

$$
\begin{aligned}
\text { and } \overrightarrow{A D} & =(-\hat{\mathbf{i}}+5 \hat{\mathbf{j}}+6 \hat{\mathbf{k}})-(5 \hat{\mathbf{i}}+5 \hat{\mathbf{j}}+2 \lambda \hat{\mathbf{k}}) \\\\
& =-6 \hat{\mathbf{i}}+(6-2 \lambda) \hat{\mathbf{k}}
\end{aligned}
$$

Since, points $A, B, C$ and $D$ are coplanar

$$
\begin{aligned}
& \therefore [ { \overrightarrow{AB}~ \overrightarrow{AC}~ \overrightarrow{AD}] }=0 \\\\
& \Rightarrow \left|\begin{array}{ccc}
-4 & -3 & (3-2 \lambda) \\
-7 & (\lambda-5) & (4-2 \lambda) \\
-6 & 0 & 6-2 \lambda
\end{array}\right|=0 
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow  -6\left\{(-12+6 \lambda)-\left(13 \lambda-15-2 \lambda^2\right)\right\}  \\\\
& +(6-2 \lambda)\{-4 \lambda+20-21\}  =0 \\\\
& \Rightarrow  -6\left(2 \lambda^2-7 \lambda+3\right)+(6-2 \lambda)(-4 \lambda-1)  =0 \\\\
& \Rightarrow  -12 \lambda^2+42 \lambda-18+8 \lambda^2-22 \lambda-6  =0 \\\\
& \Rightarrow  -4 \lambda^2+20 \lambda-24  =0 \\\\
& \Rightarrow  \lambda^2-5 \lambda+6  =0 \\\\
& \Rightarrow  (\lambda-2)(\lambda-3)  =0 \\\\
& \Rightarrow \lambda  =2,3
\end{aligned}
$$

$$
\therefore \sum\limits_{\lambda \varepsilon S}(\lambda+2)^2=(2+2)^2+(3+2)^2=16+25=41
$$

</details>

---

### Q113. (JEE MAIN 2023 · medium)

Let $$\vec{a}=2 \hat{i}+3 \hat{j}+4 \hat{k}, \vec{b}=\hat{i}-2 \hat{j}-2 \hat{k}$$ and $$\vec{c}=-\hat{i}+4 \hat{j}+3 \hat{k}$$.

If $$\vec{d}$$ is a vector perpendicular to both $$\vec{b}$$ and $$\vec{c}$$, and $$\vec{a} \cdot \vec{d}=18$$, then $$|\vec{a} \times \vec{d}|^{2}$$ is equal to :

A. 680
B. 720
C. 760
D. 640

**Answer:** B

<details><summary>Solution</summary>

Given vectors :

$ \vec{a} = 2\hat{i} + 3\hat{j} + 4\hat{k} $

$ \vec{b} = \hat{i} - 2\hat{j} - 2\hat{k} $

$ \vec{c} = -\hat{i} + 4\hat{j} + 3\hat{k} $

Since $ \vec{d} $ is perpendicular to both $ \vec{b} $ and $ \vec{c} $, its direction is given by their cross product :

$ \vec{d} = \lambda(\vec{b} \times \vec{c}) $

$$
\begin{aligned}
\vec{b} \times \vec{c} & =\left|\begin{array}{ccc}
\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\
1 & -2 & -2 \\
-1 & 4 & 3
\end{array}\right| \\\\
& =\hat{\mathbf{i}}(-6+8)-\hat{\mathbf{j}}(3-2)+\hat{\mathbf{k}}(4-2)=2 \hat{\mathbf{i}}-\hat{\mathbf{j}}+2 \hat{\mathbf{k}}
\end{aligned}
$$

Thus, 
$ \vec{b} \times \vec{c} = 2\hat{i} - \hat{j} + 2\hat{k} $

Given this, $ \vec{d} $ can be expressed as :

$ \vec{d} = \lambda(2\hat{i} - \hat{j} + 2\hat{k}) $

Using the given condition that $ \vec{a} \cdot \vec{d} = 18 $ :

$ (2\hat{i} + 3\hat{j} + 4\hat{k}) \cdot \lambda(2\hat{i} - \hat{j} + 2\hat{k}) = 18 $

$ \Rightarrow 2\lambda(2) - 3\lambda(1) + 4\lambda(2) = 18 $

$ \Rightarrow \lambda(4 + 8 - 3) = 18 $

$ \Rightarrow 9\lambda = 18 $

$ \Rightarrow \lambda = 2 $

So, 
$ \vec{d} = 4\hat{i} - 2\hat{j} + 4\hat{k} $

Now, using the identity :

$ |\vec{a} \times \vec{d}|^2 = |\vec{a}|^2 |\vec{d}|^2 - (\vec{a} \cdot \vec{d})^2 $

Given $ |\vec{a}| = \sqrt{2^2 + 3^2 + 4^2} = \sqrt{29} $ 

and $ |\vec{d}| = \sqrt{4^2 + (-2)^2 + 4^2} = \sqrt{16 + 4 + 16} = \sqrt{36} = 6$

Using your corrected calculations :

$ |\vec{a} \times \vec{d}|^2 = 29 \times 36 - 18^2 = 1044 - 324 = 720 $

</details>

---

### Q114. (JEE MAIN 2023 · easy)

Let $$\vec{a}=5 \hat{i}-\hat{j}-3 \hat{k}$$ and $$\vec{b}=\hat{i}+3 \hat{j}+5 \hat{k}$$ be two vectors. Then which one of the following statements is TRUE ?

A. Projection of $$\vec{a}$$ on $$\vec{b}$$ is $$\frac{-13}{\sqrt{35}}$$ and the direction of the projection vector is opposite to the direction 
of $$\vec{b}$$.
B. Projection of $$\vec{a}$$ on $$\vec{b}$$ is $$\frac{13}{\sqrt{35}}$$ and the direction of the projection vector is opposite to the direction 
of $$\vec{b}$$.
C. Projection of $$\vec{a}$$ on $$\vec{b}$$ is $$\frac{13}{\sqrt{35}}$$ and the direction of the projection vector is same as of $$\vec{b}$$.
D. Projection of $$\vec{a}$$ on $$\vec{b}$$ is $$\frac{-13}{\sqrt{35}}$$ and the direction of the projection vector is same as of $$\vec{b}$$.

**Answer:** A

<details><summary>Solution</summary>

$\begin{aligned} & \text { Projection of }\vec{a} \text { on } \vec{b} =\frac{\vec{a} \cdot \vec{b}}{|\vec{b}|} \\\\ & = \frac{(5 \hat{i}-\hat{j}-3 \hat{k}) \cdot(\hat{i}+3 \hat{j}+5 \hat{k})}{\sqrt{1^2+3^2+5^2}}=\frac{5-3-15}{\sqrt{35}} \\\\ & = \frac{-13}{\sqrt{35}}\end{aligned}$

Negative sign indicates that direction of the projection vector is opposite to the direction 
of $$\vec{b}$$.

</details>

---

### Q115. (JEE MAIN 2023 · medium)

Let $$\vec{a}=2 \hat{i}-7 \hat{j}+5 \hat{k}, \vec{b}=\hat{i}+\hat{k}$$ and $$\vec{c}=\hat{i}+2 \hat{j}-3 \hat{k}$$ be three given vectors. If $$\overrightarrow{\mathrm{r}}$$ is a vector such that $$\vec{r} \times \vec{a}=\vec{c} \times \vec{a}$$ and $$\vec{r} \cdot \vec{b}=0$$, then $$|\vec{r}|$$ is equal to :

A. $$\frac{11}{7}$$
B. $$\frac{11}{5} \sqrt{2}$$
C. $$\frac{\sqrt{914}}{7}$$
D. $$\frac{11}{7} \sqrt{2}$$

**Answer:** D

<details><summary>Solution</summary>

$\begin{aligned} & \vec{r} \times \vec{a}=\vec{c} \times \vec{a} \\\\ & \Rightarrow(\vec{r}-\vec{c}) \times \vec{a}=0 \Rightarrow \vec{r}-\vec{c}=\lambda \vec{a}((\vec{r}-\vec{c} )  \text{and} \overrightarrow{a} \text { are parallel }) \\\\ & \Rightarrow \vec{r}=\vec{c}+\lambda \vec{a} \\\\ & \Rightarrow \vec{r} \cdot \vec{b}=\vec{c} \cdot \vec{b}+\lambda \vec{a} \cdot \vec{b} \\\\ & 0=(1-3)+\lambda(2+5) \Rightarrow \lambda=\frac{2}{7} \\\\ & \text { Hence, } \vec{r}=\vec{c}+\frac{2 \vec{a}}{7} \\\\ & \vec{r} \Rightarrow \frac{11}{7} \hat{i}-\frac{11}{7} \hat{k} \\\\ & |\vec{r}|=\sqrt{\left(\frac{11}{7}\right)^2+\left(-\frac{11}{7}\right)^2} \Rightarrow r=\frac{11 \sqrt{2}}{7}\end{aligned}$

</details>

---

### Q116. (JEE MAIN 2023 · medium)

Let  $\vec{a}=\hat{i}+2 \hat{j}+3 \hat{k}, \vec{b}=\hat{i}-\hat{j}+2 \hat{k}$ and $\vec{c}=5 \hat{i}-3 \hat{j}+3 \hat{k}$ be three vectors. If $\vec{r}$ is a vector such

that, $\vec{r} \times \vec{b}=\vec{c} \times \vec{b}$ and $\vec{r} \cdot \vec{a}=0$, then $25|\vec{r}|^{2}$ is equal to :

A. 336
B. 449
C. 339
D. 560

**Answer:** C

<details><summary>Solution</summary>

$\overrightarrow{\mathrm{a}}=\hat{\mathrm{i}}+2 \hat{\mathrm{j}}+3 \hat{\mathrm{k}}$

$\overrightarrow{\mathrm{b}}=\hat{\mathrm{i}}-\hat{\mathrm{j}}+2 \hat{\mathrm{k}}$

$\overrightarrow{\mathrm{c}}=\hat{5 \mathrm{i}}-3 \hat{\mathrm{j}}+3 \hat{\mathrm{k}}$

$(\overrightarrow{\mathrm{r}}-\overrightarrow{\mathrm{c}}) \times \vec{b}=0, \quad \vec{r} \cdot \vec{a}=0$

$\Rightarrow \vec{r}-\vec{c}=\lambda \vec{b}$

Also, $(\vec{c}+\lambda \vec{b}) \cdot \vec{a}=0$

$\Rightarrow \vec{a} \cdot \vec{c}+\lambda(\vec{a} \cdot \vec{b})=0$

$\therefore \lambda=\frac{\vec{a} \cdot \vec{c}}{\vec{a} \cdot \vec{b}}=\frac{-8}{5}$

$\overrightarrow{\mathrm{r}}=\frac{5(5 \hat{\mathrm{i}}-3 \hat{\mathrm{i}}+3 \hat{\mathrm{k}})-8(\hat{\mathrm{i}}-\hat{\mathrm{j}}+2 \hat{\mathrm{k}})}{5}$

$$ \Rightarrow $$ $\overrightarrow{\mathrm{r}}=\frac{17 \hat{\mathrm{i}}-7 \hat{\mathrm{j}}+\hat{\mathrm{k}}}{5}$

$$ \Rightarrow $$ $|\overrightarrow{\mathrm{r}}|^{2}=\frac{1}{25}(289+50)$

$$ \Rightarrow $$ $25|\overrightarrow{\mathrm{r}}|^{2}=339$

</details>

---

### Q117. (JEE MAIN 2023 · medium)

Let $$\vec{a}=2 \hat{i}+\hat{j}+\hat{k}$$, and $$\vec{b}$$ and $$\vec{c}$$ be two nonzero vectors such that $$|\vec{a}+\vec{b}+\vec{c}|=|\vec{a}+\vec{b}-\vec{c}|$$ and $$\vec{b} \cdot \vec{c}=0$$. Consider the following two statements:

(A) $$|\vec{a}+\lambda \vec{c}| \geq|\vec{a}|$$ for all $$\lambda \in \mathbb{R}$$.

(B) $$\vec{a}$$ and $$\vec{c}$$ are always parallel.

Then,

A. only (B) is correct
B. both (A) and (B) are correct
C. only (A) is correct
D. neither (A) nor (B) is correct

**Answer:** C

<details><summary>Solution</summary>

$|\vec{a}+\vec{b}+\vec{c}|=|\vec{a}+\vec{b}-\vec{c}|$

$$ \Rightarrow $$ $|\vec{a}+\vec{b}+\vec{c}|^{2}=|\vec{a}+\vec{b}-\vec{c}|^{2}$

$$
\begin{aligned}
& \Rightarrow |\vec{a}|^{2}+|\vec{b}|^{2}+|\vec{c}|^{2}+2(\vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \vec{a}) \\\\
& =|\vec{a}|^{2}+|\vec{b}|^{2}+|\vec{c}|^{2}+2(\vec{a} \cdot \vec{b}-\vec{b} \cdot \vec{c}-\vec{c} \cdot \vec{a}) \\\\
& \Rightarrow \vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a}=0 \Rightarrow \vec{c} \cdot \vec{a}=0 \\\\
& |\vec{a}+\lambda \vec{c}|^{2}=|\vec{a}|^{2}+\lambda^{2}|\vec{c}|^{2}+0 \geq|\vec{a}|^{2}
\end{aligned}
$$

So $\mathrm{A}$ is correct.

$B$ is incorrect.

</details>

---

### Q118. (JEE MAIN 2023 · hard)

Let $\lambda \in \mathbb{R}, \vec{a}=\lambda \hat{i}+2 \hat{j}-3 \hat{k}, \vec{b}=\hat{i}-\lambda \hat{j}+2 \hat{k}$.

If $((\vec{a}+\vec{b}) \times(\vec{a} \times \vec{b})) \times(\vec{a}-\vec{b})=8 \hat{i}-40 \hat{j}-24 \hat{k}$,

 then $|\lambda(\vec{a}+\vec{b}) \times(\vec{a}-\vec{b})|^2$ is equal to :

A. 136
B. 140
C. 144
D. 132

**Answer:** B

<details><summary>Solution</summary>

$$\left( {\overrightarrow a  \times \left( {\overrightarrow a  \times \overrightarrow b } \right) + \overrightarrow b  \times \left( {\overrightarrow a  \times \overrightarrow b } \right)} \right) \times \left( {\overrightarrow a  - \overrightarrow b } \right)$$

$$ = \left( {\overrightarrow a \left( {\overrightarrow a .\,\overrightarrow b } \right) - \overrightarrow b \left( {\overrightarrow a .\,\overrightarrow a } \right) + \overrightarrow a \left( {\overrightarrow b .\,\overrightarrow b } \right) - \overrightarrow b \left( {\overrightarrow a .\,\overrightarrow b } \right)} \right) \times \left( {\overrightarrow a  - \overrightarrow b } \right)$$

$$ = \left( {\overrightarrow a .\,\overrightarrow b } \right)\left( {\overrightarrow a  \times \overrightarrow a  - \overrightarrow a  \times \overrightarrow b } \right) - \left( {\overrightarrow a .\,\overrightarrow a } \right)\left( {\overrightarrow b  \times \overrightarrow a  - \overrightarrow b  \times \overrightarrow b } \right) + \left( {\overrightarrow b .\,\overrightarrow b } \right)\left( {\overrightarrow a  \times \overrightarrow a  - \overrightarrow a  \times \overrightarrow b } \right) - \left( {\overrightarrow a .\,\overrightarrow b } \right)\left( {\overrightarrow b  \times \overrightarrow a  - \overrightarrow b  \times \overrightarrow b } \right)$$

$$ = \left( {\overrightarrow a .\,\overrightarrow b } \right)\left( {\overrightarrow b  \times \overrightarrow a } \right) - \left( {\overrightarrow a .\,\overrightarrow a } \right)\left( {\overrightarrow b  \times \overrightarrow a } \right) + \left( {\overrightarrow b .\,\overrightarrow b } \right)\left( {\overrightarrow b  \times \overrightarrow a } \right) - \left( {\overrightarrow a .\,\overrightarrow b } \right)\left( {\overrightarrow b  \times \overrightarrow a } \right)$$

$$ = \left( {\overrightarrow b  \times \overrightarrow a } \right)\left( {\overrightarrow b .\,\overrightarrow b  - \overrightarrow a .\,\overrightarrow a } \right)$$

$$ = \left( {5\overrightarrow b  \times \overrightarrow a } \right)\left( {5 + {\lambda ^2} - 13 - {\lambda ^2}} \right)$$

$$ = 8\left( {\overrightarrow a  \times \overrightarrow b } \right)$$

$$\overrightarrow a  \times \overrightarrow b  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   \lambda  & 2 & { - 3}  \cr 
   1 & { - \lambda } & 2  \cr 

 } } \right|$$

$$ = \widehat i(4 - 3\lambda ) - \widehat j(2\lambda  + 3) + \widehat k( - {\lambda ^2} - 2)$$

$$ \Rightarrow \lambda  = 1$$

$${\left| {\overrightarrow a  \times \left( {\overrightarrow a  - \overrightarrow b } \right) + \overrightarrow b  \times \left( {\overrightarrow a  - \overrightarrow b } \right)} \right|^2}$$

$$ = {\left| {2\left( {\overrightarrow a  \times \overrightarrow b } \right)} \right|^2} = 4\,.\,35 = 140$$

</details>

---

### Q119. (JEE MAIN 2023 · easy)

Let $\vec{a}$ and $\vec{b}$ be two vectors, Let $|\vec{a}|=1,|\vec{b}|=4$ and $\vec{a} \cdot \vec{b}=2$. If $\vec{c}=(2 \vec{a} \times \vec{b})-3 \vec{b}$, then the value of $\vec{b} \cdot \vec{c}$ is :

A. $-48$
B. $-60$
C. $-84$
D. $-24$

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow b .\overrightarrow c  = \overrightarrow b .(2\overline a  \times \overrightarrow b ) - 3\overline b .\overrightarrow b $$

$$ = 0 - 3|\overline b {|^2} =  - 48$$

</details>

---

### Q120. (JEE MAIN 2023 · medium)

If $$\overrightarrow a ,\overrightarrow b ,\overrightarrow c $$ are three non-zero vectors and $$\widehat n$$ is a unit vector perpendicular to $$\overrightarrow c $$ such that $$\overrightarrow a  = \alpha \overrightarrow b  - \widehat n,(\alpha  \ne 0)$$ and $$\overrightarrow b \,.\overrightarrow c  = 12$$, then $$\left| {\overrightarrow c  \times (\overrightarrow a  \times \overrightarrow b )} \right|$$ is equal to :

A. 15
B. 9
C. 6
D. 12

**Answer:** D

<details><summary>Solution</summary>

$$\widehat n = \alpha \overrightarrow b  - \overrightarrow a $$

$$\overrightarrow c  \times \left( {\overrightarrow a  \times \overrightarrow b } \right) = \left( {\overrightarrow c \,.\,\overrightarrow b } \right)\overrightarrow a  - \left( {\overrightarrow c \,.\,\overrightarrow a } \right)\overrightarrow b $$

$$ = 12\overrightarrow a  - \left( {\overrightarrow c \,.\,\left( {\alpha \overrightarrow b  - \widehat n} \right)} \right)\overrightarrow b $$

$$ = 12\overrightarrow a  - (12\alpha  - 0)\overrightarrow b $$

$$ = 12\left( {\overrightarrow a  - \alpha \overrightarrow b } \right)$$

$$\therefore$$ $$\left| {\overrightarrow c  \times \left( {\overrightarrow a  \times \overrightarrow b } \right)} \right| = 12$$

</details>

---

### Q121. (JEE MAIN 2023 · medium)

Let a unit vector $$\widehat{O P}$$ make angles $$\alpha, \beta, \gamma$$ with the positive directions of the co-ordinate axes $$\mathrm{OX}$$, $$\mathrm{OY}, \mathrm{OZ}$$ respectively, where $$\beta \in\left(0, \frac{\pi}{2}\right)$$. If $$\widehat{\mathrm{OP}}$$ is perpendicular to the plane through points $$(1,2,3),(2,3,4)$$ and $$(1,5,7)$$, then which one of the following is true?

A. $$\alpha \in\left(\frac{\pi}{2}, \pi\right)$$ and $$\gamma \in\left(\frac{\pi}{2}, \pi\right)$$
B. $$\alpha \in\left(0, \frac{\pi}{2}\right)$$ and $$\gamma \in\left(\frac{\pi}{2}, \pi\right)$$
C. $$\alpha \in\left(\frac{\pi}{2}, \pi\right)$$ and $$\gamma \in\left(0, \frac{\pi}{2}\right)$$
D. $$\alpha \in\left(0, \frac{\pi}{2}\right)$$ and $$\gamma \in\left(0, \frac{\pi}{2}\right)$$

**Answer:** A

<details><summary>Solution</summary>

Let $$A \equiv (1,2,3),B \equiv (2,3,4),C \equiv (1,5,7)$$

$$\overrightarrow n  = \overrightarrow {AB}  \times \overrightarrow {AC}  = \left| {\matrix{
   i & j & k  \cr 
   1 & 1 & 1  \cr 
   0 & 3 & 4  \cr 

 } } \right|$$

$$ = \widehat i - 4\widehat j + 3\widehat k$$

$$\widehat {OP} = {{ \pm (\widehat i - 4\widehat j + 3\widehat k)} \over {\sqrt {26} }}$$

Since $$\cos \beta  > 0$$, take $$-$$ sign

$$\widehat {OP} = {{\widehat i - 4\widehat j + 3\widehat k} \over {\sqrt {26} }}$$

$$ \Rightarrow \cos \alpha  $$\alpha ,\gamma  \in \left( {{\pi  \over 2},\pi } \right)$$

</details>

---

### Q122. (JEE MAIN 2023 · medium)

If $$\overrightarrow a  = \widehat i + 2\widehat k,\overrightarrow b  = \widehat i + \widehat j + \widehat k,\overrightarrow c  = 7\widehat i - 3\widehat j + 4\widehat k,\overrightarrow r  \times \overrightarrow b  + \overrightarrow b  \times \overrightarrow c  = \overrightarrow 0 $$ and $$\overrightarrow r \,.\,\overrightarrow a  = 0$$. Then $$\overrightarrow r \,.\,\overrightarrow c $$ is equal to :

A. 36
B. 30
C. 34
D. 32

**Answer:** C

<details><summary>Solution</summary>

$$(\overrightarrow r  - \overrightarrow c ) \times \overrightarrow b  = 0$$

$$\overrightarrow r  = \lambda \overrightarrow b  + \overrightarrow c $$

$$ \Rightarrow \lambda \overrightarrow b \,.\,\overrightarrow a  + \overrightarrow c \,.\,\overrightarrow a  = 0$$

$$ \Rightarrow \lambda (3) + (7 + 8) = 0$$

$$ \Rightarrow \lambda  =  - 5$$

$$\overrightarrow r  = 5\overrightarrow b  + \overrightarrow c $$

$$ =  - 5\widehat i - 5\widehat j - 5\widehat k + (7\widehat i + 3\widehat j + 4\widehat k)$$

$$ = 2\widehat i - 8\widehat j - \widehat k$$

$$\therefore$$ $$\overrightarrow r \,.\,\overrightarrow c  = 17 + 24 - 4 = 34$$

</details>

---

### Q123. (JEE MAIN 2023 · medium)

Let $$\overrightarrow a  = 4\widehat i + 3\widehat j$$ and $$\overrightarrow b  = 3\widehat i - 4\widehat j + 5\widehat k$$. If $$\overrightarrow c $$ is a vector such that $$\overrightarrow c .\left( {\overrightarrow a  \times \overrightarrow b } \right) + 25 = 0,\overrightarrow c \,.(\widehat i + \widehat j + \widehat k) = 4$$, and projection of $$\overrightarrow c $$ on $$\overrightarrow a $$ is 1, then the projection of $$\overrightarrow c $$ on $$\overrightarrow b $$ equals :

A. $$\frac{3}{\sqrt2}$$
B. $$\frac{1}{\sqrt2}$$
C. $$\frac{1}{5}$$
D. $$\frac{5}{\sqrt2}$$

**Answer:** D

<details><summary>Solution</summary>

$$[\matrix{
   {\overrightarrow c } & {\overrightarrow a } & {\overrightarrow b }  \cr 

 } ] =  - 25$$

Let $$\overrightarrow c  = l\widehat i + n\widehat j + n\widehat k$$

$$\left| {\matrix{
   l & m & n  \cr 
   4 & 3 & 0  \cr 
   3 & { - 4} & 5  \cr 

 } } \right| =  - 25$$

$$ \Rightarrow 3l - 4m - 5n =  - 5$$ ..... (i)

$$\overrightarrow c \,.\,(\widehat i + \widehat j + \widehat k) = 4$$

$$ \Rightarrow l + m + n = 4$$ ..... (ii)

$${{\overrightarrow c \,.\,\overrightarrow a } \over {|\overrightarrow a |}} = 1 \Rightarrow \overrightarrow c \,.\,\overrightarrow a  = 5$$

$$ \Rightarrow 4l + 3m = 5$$ ...... (iii)

Using (i), (ii) and (iii)

$$l = 2,m =  - 1,n = 3$$

Now, $${{\overrightarrow c \,.\,\overrightarrow b } \over {|\overrightarrow b |}} = {{25} \over {5\sqrt 2 }} = {5 \over {\sqrt 2 }}$$

$$\therefore$$ Option (2) is correct.

</details>

---

### Q124. (JEE MAIN 2023 · medium)

If the vectors $$\overrightarrow a  = \lambda \widehat i + \mu \widehat j + 4\widehat k$$, $$\overrightarrow b  =  - 2\widehat i + 4\widehat j - 2\widehat k$$ and $$\overrightarrow c  = 2\widehat i + 3\widehat j + \widehat k$$ are coplanar and the projection of $$\overrightarrow a $$ on the vector $$\overrightarrow b $$ is $$\sqrt {54} $$ units, then the sum of all possible values of $$\lambda  + \mu $$ is equal to :

A. 24
B. 0
C. 18
D. 6

**Answer:** A

<details><summary>Solution</summary>

$\vec{a}=\lambda \hat{i}+\mu \hat{j}+4 \hat{k}, \vec{b}=-2 \hat{i}+4 \hat{j}-2 \hat{k}, \vec{c}=2 \hat{i}+3 \hat{j}+\hat{k}$

Now, $\vec{a} \cdot \vec{b}=\sqrt{54} \Rightarrow \frac{-2 \lambda+4 \mu-8}{\sqrt{24}}=\sqrt{54}$

$\Rightarrow-2 \lambda+4 \mu-8=36$

$\Rightarrow 2 \mu-\lambda=22\quad...(i)$

and $\left|\begin{array}{ccc}\lambda & \mu & 4 \\ -2 & 4 & -2 \\ 2 & 3 & 1\end{array}\right|=0$

$10 \lambda-2 \mu-56=0 \quad...(ii)$

By (i) & (ii) $\lambda=\frac{78}{9}, \mu=\frac{138}{9}$

$\therefore \mu+\lambda=24$

</details>

---

### Q125. (JEE MAIN 2023 · medium)

Let $$\overrightarrow a  =  - \widehat i - \widehat j + \widehat k,\overrightarrow a \,.\,\overrightarrow b  = 1$$ and $$\overrightarrow a  \times \overrightarrow b  = \widehat i - \widehat j$$. Then $$\overrightarrow a  - 6\overrightarrow b $$ is equal to :

A. $$3\left( {\widehat i + \widehat j + \widehat k} \right)$$
B. $$3\left( {\widehat i - \widehat j - \widehat k} \right)$$
C. $$3\left( {\widehat i + \widehat j - \widehat k} \right)$$
D. $$3\left( {\widehat i - \widehat j + \widehat k} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$$
\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}}=(\hat{\mathrm{i}}-\hat{\mathrm{j}})
$$

Taking cross product with $\vec{a}$

$$
\begin{aligned}
& \Rightarrow  \vec{a} \times(\vec{a} \times \vec{b})=\vec{a} \times(\hat{i}-\hat{j}) \\\\
& \Rightarrow (\vec{a} \cdot \vec{b}) \vec{a}-(\vec{a} \cdot \vec{a}) \vec{b}=\hat{i}+\hat{j}+2 \hat{k} \\\\
& \Rightarrow  \vec{a}-3 \vec{b}=\hat{i}+\hat{j}+2 \hat{k} \\\\
& \Rightarrow  2 \vec{a}-6 \vec{b}=2 \hat{i}+2 \hat{j}+4 \hat{k} \\\\
& \Rightarrow  \vec{a}-6 \vec{b}=3 \hat{i}+3 \hat{j}+3 \hat{k}
\end{aligned}
$$

</details>

---

### Q126. (JEE MAIN 2023 · medium)

If the four points, whose position vectors are $$3\widehat i - 4\widehat j + 2\widehat k,\widehat i + 2\widehat j - \widehat k, - 2\widehat i - \widehat j + 3\widehat k$$ and $$5\widehat i - 2\alpha \widehat j + 4\widehat k$$ are coplanar, then $$\alpha$$ is equal to :

A. $${{73} \over {17}}$$
B. $$ - {{73} \over {17}}$$
C. $$ - {{107} \over {17}}$$
D. $${{107} \over {17}}$$

**Answer:** A

<details><summary>Solution</summary>

Let $\mathrm{A}:(3,-4,2) \quad \mathrm{C}:(-2,-1,3)$

$$
\text { B : }(1,2,-1) \quad \text { D: }(5,-2 \alpha, 4)
$$

A, B, C, D are coplanar points, then

$$
\begin{aligned}
& \Rightarrow\left|\begin{array}{ccc}
1-3 & 2+4 & -1-2 \\
-2-3 & -1+4 & 3-2 \\
5-3 & -2 \alpha+4 & 4-2
\end{array}\right|=0 \\\\
& \Rightarrow \alpha=\frac{73}{17}
\end{aligned}
$$

</details>

---

### Q127. (JEE MAIN 2023 · hard)

The vector $$\overrightarrow a  =  - \widehat i + 2\widehat j + \widehat k$$ is rotated through a right angle, passing through the y-axis in its way and the resulting vector is $$\overrightarrow b $$. Then the projection of $$3\overrightarrow a  + \sqrt 2 \overrightarrow b $$ on $$\overrightarrow c  = 5\widehat i + 4\widehat j + 3\widehat k$$ is :

A. $$\sqrt6$$
B. 2$$\sqrt3$$
C. 1
D. 3$$\sqrt2$$

**Answer:** D

<details><summary>Solution</summary>

First, we write $\overrightarrow{b}$ as a linear combination of $\overrightarrow{a}$ and $\overrightarrow{j}$ since $\overrightarrow{b}$ is a rotation of $\overrightarrow{a}$ about the y-axis.

$\vec{b}=\lambda \vec{a}+\mu \hat{j}=\lambda(-\hat{i}+2 \hat{j}+\hat{k})+\mu \hat{j}=-\lambda \hat{i}+(2 \lambda+\mu \hat{j})+\lambda \hat{k}$

$\overrightarrow{b}$ is orthogonal to $\overrightarrow{a}$ due to the right angle rotation, so $\overrightarrow{b} \cdot \overrightarrow{a} = 0$. 

This implies :

$\begin{aligned} & (-\hat{i}+2 \hat{j}+\hat{k}) \cdot(-\lambda \hat{i}+(2 \lambda+\mu) \hat{j}+\lambda \hat{k})=0 \\\\ & \lambda+2(2 \lambda+\mu)+\lambda=0 \Rightarrow 6 \lambda+2 \mu=0 \Rightarrow \mu+3 \lambda=0\end{aligned}$

$$ \therefore $$ $\vec{b}=\lambda \vec{a}-3 \lambda \hat{j}=\lambda(-\hat{i}+2 \hat{j}+\hat{k})-3 \lambda \hat{j}=\lambda(-\hat{i}-\hat{j}+\hat{k})$

The magnitude of $\overrightarrow{b}$ is the same as the magnitude of $\overrightarrow{a}$ because a rotation doesn't change the magnitude of a vector. This gives us :

$$
|\vec{b}|=\sqrt{3}|\lambda|=\sqrt{6}[\because|a|=\sqrt{6}] \Rightarrow|\lambda|=\sqrt{2} \Rightarrow \lambda \neq \sqrt{2}
$$

as for this value of $\lambda$ angle between $b$ and $y$-axis is not acute.

Therefore $\lambda=-\sqrt{2}$

Thus, we have :

$\overrightarrow{b} = -\sqrt{2}(-\hat{i} - \hat{j} + \hat{k}) = \sqrt{2}\hat{i} + \sqrt{2}\hat{j} - \sqrt{2}\hat{k}$

Then, we find the vector $3\overrightarrow{a} + \sqrt{2}\overrightarrow{b}$ :

$3\overrightarrow{a} + \sqrt{2}\overrightarrow{b} = 3(-\hat{i} + 2\hat{j} + \hat{k}) + \sqrt{2}(\sqrt{2}\hat{i} + \sqrt{2}\hat{j} - \sqrt{2}\hat{k}) $

$= -3\hat{i} + 6\hat{j} + 3\hat{k} + 2\hat{i} + 2\hat{j} - 2\hat{k} = -\hat{i} + 8\hat{j} + \hat{k}$

The projection of this vector onto $\overrightarrow{c}$ is given by the dot product divided by the magnitude of $\overrightarrow{c}$ :

$\frac{(-\hat{i} + 8\hat{j} + \hat{k}) \cdot (5\hat{i} + 4\hat{j} + 3\hat{k})}{\sqrt{5^2 + 4^2 + 3^2}} = \frac{-5 + 32 + 3}{\sqrt{50}} = \frac{30}{5\sqrt{2}} = 3\sqrt{2}$

So the projection of $3\overrightarrow{a} + \sqrt{2}\overrightarrow{b}$ onto $\overrightarrow{c}$ is $3\sqrt{2}$ which is option D.

</details>

---

### Q128. (JEE MAIN 2023 · medium)

Let $$\overrightarrow a $$, $$\overrightarrow b $$ and $$\overrightarrow c $$ be three non zero vectors such that $$\overrightarrow b $$ . $$\overrightarrow c $$ = 0 and $$\overrightarrow a  \times (\overrightarrow b  \times \overrightarrow c ) = {{\overrightarrow b  - \overrightarrow c } \over 2}$$. If $$\overrightarrow d $$ be a vector such that $$\overrightarrow b \,.\,\overrightarrow d  = \overrightarrow a \,.\,\overrightarrow b $$, then $$(\overrightarrow a  \times \overrightarrow b )\,.\,(\overrightarrow c  \times \overrightarrow d )$$ is equal to

A. $$\frac{1}{2}$$
B. $$-\frac{1}{4}$$
C. $$\frac{1}{4}$$
D. $$\frac{3}{4}$$

**Answer:** C

<details><summary>Solution</summary>

$\vec{b}(\vec{a} \cdot \vec{c})-\vec{c}(\vec{a} \cdot \vec{b})=\frac{\vec{b}-\vec{c}}{2}$ $\vec{a} \cdot \vec{c}=\frac{1}{2}, \quad \vec{a} \cdot \vec{b}=\frac{1}{2}$

$$
\begin{aligned}
(\vec{a} \times \vec{b}) \cdot(\vec{c} \times \vec{d}) & =(\vec{b} \cdot \vec{d})(\vec{a} \cdot \vec{c})-(\vec{a} \cdot \vec{d})(\vec{b} \cdot \vec{c}) \\\\
& =(\vec{a} \cdot \vec{b})(\vec{a} \cdot \vec{c}) \\\\
& =\frac{1}{4}
\end{aligned}
$$

</details>

---

### Q129. (JEE MAIN 2023 · medium)

Let $$\overrightarrow \alpha   = 4\widehat i + 3\widehat j + 5\widehat k$$ and $$\overrightarrow \beta   = \widehat i + 2\widehat j - 4\widehat k$$. Let $${\overrightarrow \beta  _1}$$ be parallel to $$\overrightarrow \alpha  $$ and $${\overrightarrow \beta  _2}$$ be perpendicular to $$\overrightarrow \alpha  $$. If $$\overrightarrow \beta   = {\overrightarrow \beta  _1} + {\overrightarrow \beta  _2}$$, then the value of $$5{\overrightarrow \beta  _2}\,.\left( {\widehat i + \widehat j + \widehat k} \right)$$ is :

A. 9
B. 7
C. 6
D. 11

**Answer:** B

<details><summary>Solution</summary>

Let $\vec{\beta}_1=\lambda \vec{\alpha}$

Now $\vec{\beta}_2=\vec{\beta}-\vec{\beta}_1$

$$
\begin{aligned}
& =(\hat{\mathrm{i}}+2 \hat{\mathrm{j}}-4 \hat{\mathrm{k}})-\lambda(4 \hat{\mathrm{i}}+3 \hat{\mathrm{j}}+5 \hat{\mathrm{k}}) \\\\
& =(1-4 \lambda) \hat{\mathrm{i}}+(2-3 \lambda) \hat{\mathrm{j}}-(5 \lambda+4) \hat{\mathrm{k}} \\\\
& \vec{\beta}_2 \cdot \vec{\alpha}=0 \\\\
& \Rightarrow 4(1-4 \lambda)+3(2-3 \lambda)-5(5 \lambda+4)=0 \\\\
& \Rightarrow 4-16 \alpha+6-9 \lambda-25 \lambda-20=0 \\\\
& \Rightarrow 50 \lambda=-10 \\\\
& \Rightarrow \lambda=\frac{-1}{5} \\\\
& \vec{\beta}_2=\left(1+\frac{4}{5}\right) \hat{\mathrm{i}}+\left(2+\frac{3}{5}\right) \hat{\mathrm{j}}-(-1+4) \hat{\mathrm{k}} \\\\
& \vec{\beta}_2=\frac{9}{5} \hat{\mathrm{i}}+\frac{13}{5} \hat{\mathrm{j}}-3 \hat{\mathrm{k}} \\\\
& 5 \vec{\beta}_2=9 \hat{\mathrm{i}}+13 \hat{\mathrm{j}}-15 \hat{\mathrm{k}} \\\\
& 5 \vec{\beta}_2 \cdot(\hat{\mathrm{i}}+\hat{\mathrm{j}}+\hat{\mathrm{k}})=9+13-15=7
\end{aligned}
$$

</details>

---

### Q130. (JEE MAIN 2023 · medium)

Let PQR be a triangle. The points A, B and C are on the sides QR, RP and PQ respectively such that 

$${{QA} \over {AR}} = {{RB} \over {BP}} = {{PC} \over {CQ}} = {1 \over 2}$$. Then $${{Area(\Delta PQR)} \over {Area(\Delta ABC)}}$$ is equal to :

A. $$\frac{5}{2}$$
B. 4
C. 2
D. 3

**Answer:** D

<details><summary>Solution</summary>

Let the position vector of $P, Q, R$ be $\overrightarrow{0}, \overrightarrow{a}, \overrightarrow{b}$ 

$\Rightarrow$ Position vector of $A=\frac{2 \overrightarrow{a}+\overrightarrow{b}}{3}, $

Position vector of $B=\frac{2 \overrightarrow{b}}{3}$ and 

Position vector of $C=\frac{\overrightarrow{a}}{3}$

![](https://app-content.cdn.examgoal.net/image/1lfhv3u5p/8ecc7bc1-f988-47d9-9271-a3d8261cd426/d568c1d0-c7af-11ed-b61f-698c390a560e/file-1lfhv3u5q.png)

$$
\begin{aligned}
& \therefore \overrightarrow{A B}=\frac{2 \vec{b}}{3}-\left(\frac{2 \vec{a}+\vec{b}}{3}\right)=\frac{\vec{b}}{3}-\frac{2 \vec{a}}{3}=\frac{\vec{b}-2 \vec{a}}{3} \\\\
& \overrightarrow{C A}=\frac{2 \vec{a}+\vec{b}}{3}-\frac{\vec{a}}{3}=\frac{\vec{a}+\vec{b}}{3} \\\\
& \text { Area of } \triangle P Q R=\frac{1}{2}|\overrightarrow{P Q} \times \overrightarrow{P R}|=\frac{1}{2}|\vec{a} \times \vec{b}| \\\\
& \text { Area of } \triangle A B C=\frac{1}{2}|\overrightarrow{C A} \times \overrightarrow{A B}| \\
& =\frac{1}{2}\left|\left(\frac{\vec{a}+\vec{b}}{3}\right) \times\left(\frac{\vec{b}-2 \vec{a}}{3}\right)\right|=\frac{1}{2}\left|\frac{\vec{a} \times \vec{b}}{3}\right| \\\\
& \therefore \frac{\text { Area }(\triangle P Q R)}{\text { Area }(\triangle A B C)}=\frac{\frac{1}{2}|\vec{a} \times \vec{b}|}{\frac{1}{2}\left|\frac{\vec{a} \times \vec{b}}{3}\right|}=3 \text { sq. units }
\end{aligned}
$$

</details>

---

### Q131. (JEE MAIN 2023 · medium)

Let $$\overrightarrow u  = \widehat i - \widehat j - 2\widehat k,\overrightarrow v  = 2\widehat i + \widehat j - \widehat k,\overrightarrow v .\,\overrightarrow w  = 2$$ and $$\overrightarrow v  \times \overrightarrow w  = \overrightarrow u  + \lambda \overrightarrow v $$. Then $$\overrightarrow u .\,\overrightarrow w $$ is equal to :

A. $$ - {2 \over 3}$$
B. $${3 \over 2}$$
C. 2
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
&\begin{aligned}
& \vec{v} \times \vec{w}=(\vec{u}+\lambda \vec{v})=\hat{i}-\hat{j}-2 \hat{k}+\lambda(2 \hat{i}+\hat{j}-\hat{k}) \\\\
& =(2 \lambda+1) \hat{i}+(\lambda-1) \hat{j}-(2+\lambda) \hat{k} \\
&
\end{aligned}\\
&\begin{aligned}
& \text { Now, } \vec{v} \cdot(\vec{v} \times \vec{w})=0 \\\\
& \Rightarrow(2 \hat{i}+\hat{j}-\hat{k}) \cdot((2 \lambda+1) \hat{i}+(\lambda-1) \hat{j}-(\lambda+2) \hat{k})=0 \\\\
& \Rightarrow2(2 \lambda+1)+\lambda-1+\lambda+2=0 \Rightarrow 6 \lambda+3=0 \\\\
& \Rightarrow \lambda=-\frac{1}{2} \\\\
& \vec{w} \cdot(\vec{v} \times \vec{w})=\vec{w} \cdot(\vec{u}+\lambda \vec{v})=\vec{u} \cdot \vec{w}+\lambda \vec{v} \cdot \vec{w}=0 \\\\
& \vec{u} \cdot \vec{w}=-\lambda \vec{v} \cdot \vec{w} \\\\
& \vec{u} \cdot \vec{w}=\frac{1}{2} \times 2=1
\end{aligned}
\end{aligned}
$$

</details>

---

### Q132. (JEE MAIN 2023 · medium)

Let $$\vec{a}=3 \hat{i}+\hat{j}-\hat{k}$$ and $$\vec{c}=2 \hat{i}-3 \hat{j}+3 \hat{k}$$. If $$\vec{b}$$ is a vector such that $$\vec{a}=\vec{b} \times \vec{c}$$ and $$|\vec{b}|^{2}=50$$, then $$|72-| \vec{b}+\left.\vec{c}\right|^{2} \mid$$ is equal to __________.


**Answer:** 66

<details><summary>Solution</summary>

Given that $$\vec{a} = \vec{b} \times \vec{c}$$, we can find the magnitudes of $$\vec{a}$$ and $$\vec{c}$$:

$$|\vec{a}| = \sqrt{3^2 + 1^2 + (-1)^2} = \sqrt{11}$$

$$|\vec{c}| = \sqrt{2^2 + (-3)^2 + 3^2} = \sqrt{22}$$

We know that the magnitude of the cross product of two vectors is equal to the product of the magnitudes of the vectors and the sine of the angle between them :

$$|\vec{a}| = |\vec{b} \times \vec{c}| = |\vec{b}||\vec{c}|\sin\theta$$

Plugging in the known values :

$$\sqrt{11} = \sqrt{50}\sqrt{22}\sin\theta$$

Solving for the sine of the angle between the vectors :

$$\sin\theta = \frac{1}{10}$$

Now we can find $$|\vec{b} + \vec{c}|^2$$ using the formula :

$$|\vec{b} + \vec{c}|^2 = |\vec{b}|^2 + |\vec{c}|^2 + 2\vec{b} \cdot \vec{c}$$

We have the dot product $$\vec{b} \cdot \vec{c} = |\vec{b}||\vec{c}|\cos\theta$$, and we can use the relationship between sine and cosine: $$\cos\theta = \sqrt{1 - \sin^2\theta} = \frac{\sqrt{99}}{10}$$.

Substitute the values into the formula :

$$|\vec{b} + \vec{c}|^2 = 50 + 22 + 2\sqrt{50}\sqrt{22}\frac{\sqrt{99}}{10} = 72 + 66$$

Finally, we need to find the absolute value of the difference :

$$|72 - |\vec{b} + \vec{c}|^2| = |72 - (72 + 66)| = 66$$

</details>

---

### Q133. (JEE MAIN 2023 · medium)

Let $$\vec{a}=\hat{i}+2 \hat{j}+3 \hat{k}$$ and $$\vec{b}=\hat{i}+\hat{j}-\hat{k}$$. If $$\vec{c}$$ is a vector such that $$\vec{a} \cdot \vec{c}=11,
\vec{b} \cdot(\vec{a} \times \vec{c})=27$$ and $$\vec{b} \cdot \vec{c}=-\sqrt{3}|\vec{b}|$$, then $$|\vec{a} \times \vec{c}|^{2}$$ is equal to _________.


**Answer:** 285

<details><summary>Solution</summary>

Given, 

$$
\begin{aligned}
& \vec{a}=\hat{i}+2 \hat{j}+3 \hat{k} \\\\
& \vec{b}=\hat{i}+\hat{j}-\hat{k} \\\\
& \vec{a} \cdot \vec{c}=11 \\\\
& \vec{b} \cdot(\vec{a} \times \vec{c})=27 \\\\
& \vec{b} \cdot \vec{c}=-\sqrt{3}|\vec{b}| \\\\
& (\vec{b} \times \vec{a}) \cdot \vec{c}=27
\end{aligned}
$$

$$
\text { Let } \vec{c}=c_1 \hat{i}+c_2 \hat{j}+c_3 \hat{k}
$$

As $$\vec{a} \cdot \vec{c}=11$$

$$ \therefore $$ $$
c_1+2 c_2+3 c_3=11
$$ ......(i)

Also, $\vec{b} \cdot \vec{c}=-\sqrt{3}|\vec{b}|$

$$
\begin{aligned}
& \therefore c_1+c_2-c_3=-\sqrt{3} \sqrt{3} \\\\
& \Rightarrow  c_1+c_2-c_3=-3 ......(ii)
\end{aligned}
$$

Also, $\vec{b} \cdot(\vec{a} \times \vec{c})=27$

$$ \therefore $$ $$
5 c_1-4 c_2+c_3=27
$$ ...........(iii)

From (i), (ii) & (iii)

$$
\vec{c}=3 \hat{i}-2 \hat{j}+4 \hat{k}
$$

$$
\begin{aligned}
& |\vec{a} \times \vec{c}|^2=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
1 & 2 & 3 \\
3 & -2 & +4
\end{array}\right|^2 \\\\
& =|14 \hat{i}+5 \hat{j}-8 \hat{k}|^2 \\\\
& =14^2+5^2+8^2=285
\end{aligned}
$$

</details>

---

### Q134. (JEE MAIN 2023 · medium)

Let $$\vec{a}=6 \hat{i}+9 \hat{j}+12 \hat{k}, \vec{b}=\alpha \hat{i}+11 \hat{j}-2 \hat{k}$$ and $$\vec{c}$$ be vectors such that $$\vec{a} \times \vec{c}=\vec{a} \times \vec{b}$$. If 

$$\vec{a} \cdot \vec{c}=-12, \vec{c} \cdot(\hat{i}-2 \hat{j}+\hat{k})=5$$, then $$\vec{c} \cdot(\hat{i}+\hat{j}+\hat{k})$$ is equal to _______________.


**Answer:** 11

<details><summary>Solution</summary>

Let $\vec{c}=c_1 \hat{i}+c_2 \hat{j}+c_3 \hat{k}$

Now, $\vec{a} \cdot \vec{c}=-12$

$$
\Rightarrow 6 c_1+9 c_2+12 c_3=-12
$$ ..............(i)

Also, $\vec{c} \cdot(\hat{i}-2 \hat{j}+\hat{k})=5$

$$
\Rightarrow c_1-2 c_2+c_3=5
$$ ................(ii)

$$
\begin{aligned}
& \text { Now, } \vec{a} \times \vec{c}=\vec{a} \times \vec{b} \\\\
& \Rightarrow \vec{a} \times(\vec{c}-\vec{b})=0 \\\\
& \Rightarrow \vec{a} \text { is parallel to }(\vec{c}-\vec{b}) \\\\
& \Rightarrow \vec{a}=\lambda(\vec{c}-\vec{b}) \\\\
& \Rightarrow 6 \hat{i}+9 \hat{j}+12 \hat{k}=\lambda\left(c_1-\alpha\right) \hat{i}+\lambda\left(c_2-11\right) \hat{j}+\lambda\left(c_3+2\right) \hat{k}
\end{aligned}
$$

On comparing, we get

$$
c_1=\frac{6}{\lambda}+\alpha, c_2=\frac{9}{\lambda}+11, c_3=\frac{12}{\lambda}-2
$$

Put there values in (ii), we get

$$
\begin{aligned}
& \frac{6}{\lambda}+\alpha-\frac{18}{\lambda}-22+\frac{12}{\lambda}-2=5 \\\\
& \Rightarrow \alpha=29
\end{aligned}
$$

From (i) and values of $\mathrm{c}_1, \mathrm{c}_2, \mathrm{c}_3$, and $\alpha$ we have

$$
\begin{aligned}
& 6\left(\frac{6}{\lambda}+29\right)+9\left(\frac{9}{\lambda}+11\right)+12\left(\frac{12}{\lambda}-2\right)=-12 \\\\
& \Rightarrow \frac{261}{\lambda}=-261 \Rightarrow \lambda=-1
\end{aligned}
$$

$$
\begin{aligned}
& \text { So, } c_1=23, c_2=2, c_3=-14 \\\\
& \therefore \vec{c} \cdot(\hat{i}+\hat{j}+\hat{k})=(23 \hat{i}+2 \hat{j}+-14 \hat{k}) \cdot(\hat{i}+\hat{j}+\hat{k}) \\\\
& =23+2-14=11
\end{aligned}
$$

</details>

---

### Q135. (JEE MAIN 2023 · hard)

Let $$\vec{v}=\alpha \hat{i}+2 \hat{j}-3 \hat{k}, \vec{w}=2 \alpha \hat{i}+\hat{j}-\hat{k}$$ and $$\vec{u}$$ be a vector such that $$|\vec{u}|=\alpha>0$$. If the minimum value of the scalar triple product $$\left[ {\matrix{
   {\overrightarrow u } & {\overrightarrow v } & {\overrightarrow w }  \cr 

 } } \right]$$ is $$-\alpha \sqrt{3401}$$, and $$|\vec{u} \cdot \hat{i}|^{2}=\frac{m}{n}$$ where $$m$$ and $$n$$ are coprime natural numbers, then $$m+n$$ is equal to ____________.


**Answer:** 3501

<details><summary>Solution</summary>

$\vec{v} \times \vec{w}=\left|\begin{array}{ccc}\hat{i} & \hat{j} & \hat{k} \\ \alpha & 2 & -3 \\ 2 \alpha & 1 & -1\end{array}\right|=\hat{i}-5 \alpha \hat{j}-3 \alpha \hat{k}$

$$\left[ {\matrix{
   {\overrightarrow u } & {\overrightarrow v } & {\overrightarrow w }  \cr 

 } } \right] = \overrightarrow u .\left( {\overrightarrow v  \times \overrightarrow w } \right)$$

$=|\vec{u}||\vec{v} \times \vec{w}| \times \cos \theta$

$=\alpha \sqrt{34 \alpha^{2}+1} \cos \theta$

$[\vec{u} \vec{v} \vec{w}]_{\min }=-\alpha \sqrt{3401}$

$\alpha \sqrt{34 \alpha^{2}+1} \times(-1)=-\alpha \sqrt{3401}$

(taking $\cos \theta=1$ )

$\Rightarrow \alpha=10$

$\vec{v} \times \vec{w}=\hat{i}-50 \hat{j}-30 \hat{k}$

$\cos \theta=-1 \Rightarrow \vec{u}$ is antiparallel to $\vec{v} \times \vec{w}$

$\vec{u}=-|\vec{u}| \cdot \frac{\vec{v} \times \vec{w}}{|\vec{v} \times \vec{w}|}=\frac{-10(\hat{i}-50 \hat{j}-30 \hat{k})}{\sqrt{3401}}$

$|\vec{u} \cdot \hat{i}|^{2}=\left|\frac{-10}{\sqrt{3401}}\right|^{2}=\frac{100}{3401}=\frac{m}{n}$

$m+n=3501$

</details>

---

### Q136. (JEE MAIN 2023 · medium)

$$A(2,6,2), B(-4,0, \lambda), C(2,3,-1)$$ and $$D(4,5,0),|\lambda| \leq 5$$ are the vertices of a quadrilateral $$A B C D$$. If its area is 18 square units, then $$5-6 \lambda$$ is equal to __________.


**Answer:** 11

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{A}(2,6,2) \quad \mathrm{B}(-4,0, \lambda), \mathrm{C}(2,3,-1) \mathrm{D}(4,5,0) \\\\
& \text { Area }=\frac{1}{2}|\overrightarrow{B D} \times \overrightarrow{A C}|=18 \\\\
& \overrightarrow{A C} \times \overrightarrow{B D}=\left|\begin{array}{ccc}
\hat{i} & j & k \\\\
0 & -3 & -3 \\\\
8 & 5 & -\lambda
\end{array}\right|
\end{aligned}
$$

$$
\begin{aligned}
& =(3 \lambda+15) \hat{i}-\hat{j}(-24)+\hat{k}(-24) \\\\
& \overrightarrow{A C} \times \overrightarrow{B D}=(3 \lambda+15) \hat{i}+24 \hat{j}-24 \hat{k} \\\\
& =\sqrt{(3 \lambda+15)^2+(24)^2+(24)^2}=36 \\\\
& =\lambda^2+10 \lambda+9=0 \\\\
& =\lambda=-1,-9 \\\\
& |\lambda| \leq 5 \Rightarrow \lambda=-1 \\\\
& 5-6 \lambda=5-6(-1)=11
\end{aligned}
$$

</details>

---

### Q137. (JEE MAIN 2023 · medium)

Let $\vec{a}, \vec{b}, \vec{c}$ be three vectors such that

$|\vec{a}|=\sqrt{31}, 4|\vec{b}|=|\vec{c}|=2$ and $2(\vec{a} \times \vec{b})=3(\vec{c} \times \vec{a})$.

If the angle between $\vec{b}$ and $\vec{c}$ is $\frac{2 \pi}{3}$, then $\left(\frac{\vec{a} \times \vec{c}}{\vec{a} \cdot \vec{b}}\right)^{2}$ is equal to __________.


**Answer:** 3

<details><summary>Solution</summary>

$2(\vec{a} \times \vec{b})=3(\vec{c} \times \vec{a})$

$\vec{a} \times(2 \vec{b}+3 \vec{c})=0$

$$
\begin{aligned}
& \vec{a}=\lambda(2 \vec{b}+3 \vec{c}) \\\\
& |\vec{a}|^{2}=\lambda^{2}\left(4|b|^{2}+9|c|^{2}+12 \vec{b} \cdot \vec{c}\right) \\\\
& 31=31 \lambda^{2} \\\\
& \lambda=\pm 1 \\\\
& \vec{a}=\pm(2 \vec{b}+3 \vec{c}) \\\\
& \frac{|\vec{a} \times \vec{c}|}{|\vec{a} \cdot \vec{b}|}=\frac{2|\vec{b} \times \vec{c}|}{2 \vec{b} \cdot \vec{b}+3 \vec{c} \cdot \vec{b}} \\\\
& |\vec{b} \times \vec{c}|^{2}=\frac{1}{4} \cdot 4-\left(1-\frac{1}{2}\right)^{2} \\\\
& =\frac{3}{4} \\\\
& \therefore \frac{|\vec{a} \times \vec{c}|}{|\vec{a} \cdot \vec{b}|}=\frac{\sqrt{3}}{2 \cdot \frac{1}{4}-\frac{3}{2}}=\frac{\sqrt{3}}{-1} \\\\
& \left(\frac{|\vec{a} \times \vec{c}|}{|\vec{a} \cdot \vec{b}|}\right)^{2}=3
\end{aligned}
$$

</details>

---

### Q138. (JEE MAIN 2023 · easy)

Let $$\vec{a}$$ and $$\vec{b}$$ be two vectors such that $$|\vec{a}|=\sqrt{14},|\vec{b}|=\sqrt{6}$$ and $$|\vec{a} \times \vec{b}|=\sqrt{48}$$. Then $$(\vec{a} \cdot \vec{b})^{2}$$ is equal to ___________.


**Answer:** 36

<details><summary>Solution</summary>

$|\vec{a}|=\sqrt{14},|\vec{b}|=\sqrt{6}$ and $|\vec{a} \times \vec{b}|=\sqrt{48}$

$$
\begin{aligned}
& \Rightarrow |\vec{a} \times \vec{b}|^{2}+(\vec{a} \cdot \vec{b})^{2}=|\vec{a}|^{2}|\vec{b}|^{2} \\\\
& \Rightarrow 48+(\vec{a} \cdot \vec{b})^{2}=6 \times 14 \\\\
& \Rightarrow (\vec{a} \cdot \vec{b})^{2}=84-48 \\\\
&=36
\end{aligned}
$$

</details>

---

### Q139. (JEE MAIN 2023 · medium)

Let $$\overrightarrow a $$, $$\overrightarrow b $$ and $$\overrightarrow c $$ be three non-zero non-coplanar vectors. Let the position vectors of four points $$A,B,C$$ and $$D$$ be $$\overrightarrow a  - \overrightarrow b  + \overrightarrow c ,\lambda \overrightarrow a  - 3\overrightarrow b  + 4\overrightarrow c , - \overrightarrow a  + 2\overrightarrow b  - 3\overrightarrow c $$ and $$2\overrightarrow a  - 4\overrightarrow b  + 6\overrightarrow c $$ respectively. If $$\overrightarrow {AB} ,\overrightarrow {AC} $$ and $$\overrightarrow {AD} $$ are coplanar, then $$\lambda$$ is equal to __________.


**Answer:** 2

<details><summary>Solution</summary>

$\overline{A B}=(\lambda-1) \bar{a}-2 \bar{b}+3 \bar{c}$

$$
\overline{A C}=2 \bar{a}+3 \bar{b}-4 \bar{c}
$$

$$
\overline{A D}=\bar{a}-3 \bar{b}+5 \bar{c}
$$

$$
\left|\begin{array}{ccc}
\lambda-1 & -2 & 3 \\
-2 & 3 & -4 \\
1 & -3 & 5
\end{array}\right|=0
$$

$$
\Rightarrow(\lambda-1)(15-12)+2(-10+4)+3(6-3)=0
$$

$$
\Rightarrow(\lambda-1)=1 \Rightarrow \lambda=2
$$

</details>

---

### Q140. (JEE MAIN 2023 · medium)

Let $$\overrightarrow a  = \widehat i + 2\widehat j + \lambda \widehat k,\overrightarrow b  = 3\widehat i - 5\widehat j - \lambda \widehat k,\overrightarrow a \,.\,\overrightarrow c  = 7,2\overrightarrow b \,.\,\overrightarrow c  + 43 = 0,\overrightarrow a  \times \overrightarrow c  = \overrightarrow b  \times \overrightarrow c $$. Then $$\left| {\overrightarrow a \,.\,\overrightarrow b } \right|$$ is equal to :


**Answer:** 8

<details><summary>Solution</summary>

$$
\begin{aligned}
& \vec{a}=\hat{i}+2 \hat{j}+\lambda \hat{k}, \vec{b}=3 \hat{i}-5 \hat{j}-\lambda \hat{k}, \vec{a} \cdot \vec{c}=7 \\\\
& \vec{a} \times \vec{c}-\vec{b} \times \vec{c}=\overrightarrow{0} \\\\
& (\vec{a}-\vec{b}) \times \vec{c}=0 \Rightarrow(\vec{a}-\vec{b}) \text { is paralleled to } \vec{c} \\\\
& \vec{a}-\vec{b}=\mu \vec{c}, \text { where } \mu \text { is a scalar } \\\\
& -2 \hat{i}+7 \hat{\mathrm{j}}+2 \lambda \hat{k}=\mu \cdot \overrightarrow{\mathrm{c}}
\end{aligned}
$$

Now $\vec{a} \cdot \overrightarrow{\mathbf{c}}=7$ gives $2 \lambda^2+12=7 \mu$

And $\vec{b} \cdot \vec{c}=-\frac{43}{2}$ gives $4 \lambda^2+82=43 \mu$

 $\mu=2$ and $\lambda^2=1$

$$
|\overrightarrow{\mathrm{a}} \cdot \overrightarrow{\mathrm{b}}|=8
$$

</details>

---

### Q141. (JEE ADVANCED 2023 · hard)

Let the position vectors of the points $P, Q, R$ and $S$ be $\vec{a}=\hat{i}+2 \hat{j}-5 \hat{k}, \vec{b}=3 \hat{i}+6 \hat{j}+3 \hat{k}$, $\vec{c}=\frac{17}{5} \hat{i}+\frac{16}{5} \hat{j}+7 \hat{k}$ and $\vec{d}=2 \hat{i}+\hat{j}+\hat{k}$, respectively. Then which of the following statements is true?

A. The points $P, Q, R$ and $S$ are **NOT** coplanar
B. $\frac{\vec{b}+2 \vec{d}}{3}$ is the position vector of a point which divides $P R$ internally in the ratio $5: 4$
C. $\frac{\vec{b}+2 \vec{d}}{3}$ is the position vector of a point which divides $P R$ externally in the ratio $5: 4$
D. The square of the magnitude of the vector $\vec{b} \times \vec{d}$ is 95

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} & P(\vec{a})=\hat{i}+2 \hat{j}-5 \hat{k} \\\\ & Q(\vec{b})=3 \hat{i}+6 \hat{j}+3 \hat{k} \\\\ & R(\vec{c})=\frac{17}{5} \hat{i}+\frac{16}{5} \hat{j}+7 \hat{k} \\\\ & S(\vec{d})=2 \hat{i}+\hat{j}+\hat{k}\end{aligned}$

From option
(A) :

![](https://app-content.cdn.examgoal.net/image/6y3zli1lvdt3h7i/13af3741-b37e-4a54-9436-ab7472abc0d7/4c9cbfe0-0238-11ef-97ac-b3d1b70811e4/file-6y3zli1lvdt3h7j.png)

$$
\begin{aligned}
& {[\overrightarrow{P Q}, \overrightarrow{P R}, \overrightarrow{P S}] \rightarrow \text { S.T.P }} \\\\
& \left|\begin{array}{ccc}
2 & 4 & 6 \\
\frac{12}{5} & \frac{6}{5} & 12 \\
1 & -1 & 6
\end{array}\right|=0
\end{aligned}
$$

Hence P, Q, R, S are coplanar.

From option
(B) :

$\frac{\vec{b}+2 \vec{d}}{3}=\frac{7 i+8 j+5 k}{3}$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lvdt87w9/8a9a7091-b73a-4416-8214-8df97a96eaa1/d076de90-0238-11ef-97ac-b3d1b70811e4/file-6y3zli1lvdt87wa.png)

$$
\begin{aligned}
& \Rightarrow  \frac{\frac{17 \lambda}{5}+1}{1+\lambda}=\frac{7}{3} \\\\
& \Rightarrow  \frac{(17 \lambda+5)}{1+\lambda}=\frac{35}{3} \\\\
& \Rightarrow  15 \lambda+15=35+35 \lambda \\\\
& \Rightarrow  16 \lambda=20 \\\\
& \Rightarrow  \lambda=\frac{5}{4}
\end{aligned}
$$

Hence option (B) is correct.

(D) 

$\quad \begin{aligned}|\vec{b} \times \vec{d}|^2 & =|\vec{b}|^2|\vec{d}|^2-(\vec{b} \cdot \vec{d})^2 \\\\ & =54 \times 6-225 \\\\ & =324-225 \\\\ & =99\end{aligned}$

</details>

---

### Q142. (JEE ADVANCED 2023 · hard)

Let $P$ be the plane $\sqrt{3} x+2 y+3 z=16$ and let
$S=\left\{\alpha \hat{i}+\beta \hat{j}+\gamma \hat{k}: \alpha^2+\beta^2+\gamma^2=1\right.$ and the distance of $(\alpha, \beta, \gamma)$ from the plane $P$ is $\left.\frac{7}{2}\right\}$.
Let $\vec{u}, \vec{v}$ and $\vec{w}$ be three distinct vectors in $S$ such that $|\vec{u}-\vec{v}|=|\vec{v}-\vec{w}|=|\vec{w}-\vec{u}|$. Let $V$ be the volume of the parallelepiped determined by vectors $\vec{u}, \vec{v}$ and $\vec{w}$. Then the value of $\frac{80}{\sqrt{3}} V$ is :


**Answer:** 45

<details><summary>Solution</summary>

$\begin{aligned} & P: \sqrt{3} x+2 y+3 z=16 \\\\ & \qquad S=\left\{\alpha \hat{\imath}+\beta \hat{j}+\gamma \hat{k}: \alpha^2+\beta^2+\gamma^2=1,\right.  \left.\quad d_p=\frac{7}{2}\right\} \\\\ & \because|\vec{u}-\vec{v}|=|\vec{v}-\vec{w}|=|\vec{w}-\vec{u}| .............. (1)\end{aligned}$

$\vec{u}, \vec{v}, \vec{w}$ are elements of set $S$ and in set $S$ magnitude of vector is 1

$\therefore \vec{u}, \vec{v}, \vec{w}$ are unit vectors and by equation (1) we can system $\vec{u}, \vec{v}, \vec{w}$ are equally inclined and vertices of equilateral triangle also lying on a circle which is intersection of sphere $|\vec{r}|=1$

Distance from origin to $P$,

$$
d=\frac{|-16|}{\sqrt{3+4+9}}=\frac{16}{4}=4
$$

$\therefore$ Plane containing $\hat{u}, \hat{v}, \hat{w}$ are at a distance 

$4-\frac{7}{2}=\frac{1}{2}$ from origin and Parallel to $\sqrt{3 x}+2 y+3 z$ $=16$.

$\therefore$ Equation of the plane is

$$
\begin{array}{rlrl} 
& \sqrt{3 x}+2 y+3 z & =\gamma \\\\
& \therefore  \frac{1}{2} =\left|\frac{\gamma}{4}\right| \\\\
& \Rightarrow \gamma = \pm 2 \\\\
& \sqrt{3 x}+2 y+3 z  =2
\end{array}
$$

Equation of sphere $x^2+y^2+z^2=1$

$\therefore$ Radius or circle

![](https://app-content.cdn.examgoal.net/image/6y3zli1ls7xgbn0/46800ae9-35f7-4b54-96f2-6b79786b742d/fc4ff2c0-c397-11ee-88e7-6d5a221ccd7c/file-6y3zli1ls7xgbn1.png)

$\begin{aligned} r & =\sqrt{1-\frac{1}{4}}=\frac{\sqrt{3}}{2} \\\\ \text { then } \quad \frac{a}{2} & =\frac{\sqrt{3}}{2} \cos 30^{\circ} \\\\ a & =\sqrt{3} \times \frac{\sqrt{3}}{2}=\frac{3}{2}\end{aligned}$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ls7xjbom/4943d8cb-681e-40e7-bee0-25fca6ec7e8e/4fc63860-c398-11ee-88e7-6d5a221ccd7c/file-6y3zli1ls7xjbon.png)

$\therefore$ Area or triangle

$$
=\frac{\sqrt{3}}{2} a^2=\frac{\sqrt{3}}{2} \times \frac{9}{4}=\frac{9 \sqrt{3}}{16}
$$

$\therefore$ Volume of Parallelepiped

$$
\begin{aligned}
& =2 \times \frac{1}{2} \times \frac{9 \sqrt{3}}{16} \\\\
V & =\frac{9 \sqrt{3}}{16}
\end{aligned}
$$

$\therefore$ Volume of Parallelepiped

$$
\begin{aligned}
= & 2 \times \frac{1}{2} \times \frac{9 \sqrt{3}}{16} \\\\
V & =\frac{9 \sqrt{3}}{16}
\end{aligned}
$$

$\therefore  \frac{80 \mathrm{~V}}{\sqrt{3}}=\frac{80}{\sqrt{3}} \times \frac{9 \sqrt{3}}{16}=45$

</details>

---

### Q143. (JEE MAIN 2022 · hard)

Let $$\vec{a}, \vec{b}, \vec{c}$$ be three coplanar concurrent vectors such that angles between any two of them is same. If the product of their magnitudes is 14 and
$$(\vec{a} \times \vec{b}) \cdot(\vec{b} \times \vec{c})+(\vec{b} \times \vec{c}) \cdot(\vec{c} \times \vec{a})+(\vec{c} \times \vec{a}) \cdot(\vec{a} \times \vec{b})=168$$, then $$|\vec{a}|+|\vec{b}|+|\vec{c}|$$ is equal to :

A. 10
B. 14
C. 16
D. 18

**Answer:** C

<details><summary>Solution</summary>

$|\vec{a}||\vec{b}||\vec{c}|=14$

$$
\begin{aligned}
& \vec{a} \wedge \vec{b}=\vec{b} \wedge \vec{c}=\vec{c} \wedge \vec{a}=\theta=\frac{2 \pi}{3} \\\\
& \vec{a} \cdot \vec{b}=-\frac{1}{2}|\vec{a}||\vec{b}| \\\\
& \vec{b} \cdot \vec{c}=-\frac{1}{2}|\vec{b}||\vec{c}| \\\\
& \vec{c} \cdot \vec{a}=-\frac{1}{2}|\vec{c}||\vec{a}|
\end{aligned}
$$

Now,

$$
\begin{aligned}
& \begin{aligned}
&(\vec{a} \times \vec{b}) \cdot(\vec{b} \times \vec{c})+(\vec{b} \times \vec{c}) \cdot(\vec{c} \times \vec{a})+(\vec{c} \times \vec{a}) \cdot(\vec{a} \times \vec{b}) \\\\
&=168 \quad\quad...(i)\\\\
&(\vec{a} \times \vec{b}) \cdot(\vec{b} \times \vec{c})=(\vec{a} \cdot \vec{b})(\vec{b} \cdot \vec{c})-(\vec{a} \cdot \vec{c})|\vec{b}|^{2} \\\\
&= \frac{1}{4}|\vec{b}|^{2}|\vec{a}||\vec{c}|+\frac{1}{2}|\vec{a}||\vec{b}|^{2}|\vec{c}| \\\\
&= \frac{3}{4}|\vec{a}||\vec{b}|^{2}|\vec{c}| \quad\quad...(ii)
\end{aligned}
\end{aligned}
$$

Similarly $(\vec{b} \times \vec{c}) \cdot(\vec{c} \times \vec{a})=\frac{3}{4}|\vec{a}||\vec{b}||\vec{c}|^{2} \quad\quad...(iii)$

$(\vec{c} \times \vec{a}) \cdot(\vec{a} \times \vec{b})=\frac{3}{4}|\vec{a}|^{2}|\vec{b}||\vec{c}| \quad\quad...(iv)$

Substitute (ii), (iii), (iv) in (i)

$\frac{3}{4}|\vec{a}||\vec{b}||\vec{c}|[|\vec{a}|+|\vec{b}|+|\vec{c}|]=168$

$\frac{3}{4} \times 14[|\vec{a}|+|\vec{b}|+|\vec{c}|]=168$

$|\vec{a}|+|\vec{b}|+|\vec{c}|=16$

</details>

---

### Q144. (JEE MAIN 2022 · medium)

Let $$\overrightarrow{\mathrm{a}}=3 \hat{i}+\hat{j}$$ and $$\overrightarrow{\mathrm{b}}=\hat{i}+2 \hat{j}+\hat{k}$$. Let $$\overrightarrow{\mathrm{c}}$$ be a vector satisfying $$\overrightarrow{\mathrm{a}} \times(\overrightarrow{\mathrm{b}} \times \overrightarrow{\mathrm{c}})=\overrightarrow{\mathrm{b}}+\lambda \overrightarrow{\mathrm{c}}$$. If $$\overrightarrow{\mathrm{b}}$$ and $$\overrightarrow{\mathrm{c}}$$ are non-parallel, then the value of $$\lambda$$ is :

A. $$-$$5
B. 5
C. 1
D. $$-$$1

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow a  = 3\widehat i + \widehat j$$ & $$\overrightarrow b  = \widehat i + 2\widehat j + \widehat k$$

$$\overrightarrow a  \times (\overrightarrow b  \times \overrightarrow c ) = (\overrightarrow a \,.\,\overrightarrow c )\overrightarrow b  - (\overrightarrow a \,.\,\overrightarrow b )\overrightarrow c  = \overrightarrow b  + \lambda \overrightarrow c $$

If $$\overrightarrow b $$ & $$\overrightarrow c $$ are non-parallel

then $$\overrightarrow a \,.\,\overrightarrow c  = 1$$ & $$\overrightarrow a \,.\,\overrightarrow b  =  - \lambda $$

but $$\overrightarrow a \,.\,\overrightarrow b  = 5 \Rightarrow \lambda  =  - 5$$

</details>

---

### Q145. (JEE MAIN 2022 · hard)

Let $$\hat{a}$$ and $$\hat{b}$$ be two unit vectors such that the angle between them is $$\frac{\pi}{4}$$. If $$\theta$$ is the angle between the vectors $$(\hat{a}+\hat{b})$$ and $$(\hat{a}+2 \hat{b}+2(\hat{a} \times \hat{b}))$$, then the value of $$164 \,\cos ^{2} \theta$$ is equal to :

A. $$90+27 \sqrt{2}$$
B. $$45+18 \sqrt{2}$$
C. $$90+3 \sqrt{2}$$
D. $$54+90 \sqrt{2}$$

**Answer:** A

<details><summary>Solution</summary>

$$\widehat a\,.\,\widehat b = {1 \over {\sqrt 2 }}$$ and $$|\widehat a \times \widehat b| = {1 \over {\sqrt 2 }}$$

$${{\left( {\widehat a + \widehat b} \right)\,.\,\left( {\widehat a + 2\widehat b + 2\left( {\widehat a \times \widehat b} \right)} \right)} \over {\left| {\widehat a + \widehat b} \right|\left| {\widehat a + 2\widehat b + 2\left( {\widehat a \times \widehat b} \right)} \right|}} = \cos \theta $$

$$ \Rightarrow \cos \theta  = {{1 + 3\widehat a\widehat b + 2} \over {|\widehat a + \widehat b||\widehat a + 2\widehat b + 2(\widehat a \times \widehat b)|}}$$

$$|\widehat a + \widehat b{|^2} = 2 + \sqrt 2 $$

$$|\widehat a + 2\widehat b + 2(\widehat a \times \widehat b){|^2} = 1 + 4 + 4|\widehat a \times \widehat b{|^2} + 4\widehat a\widehat b$$

$$ = 5 + 4\,.\,{1 \over 2} + {4 \over {\sqrt 2 }} = 7 + 2\sqrt 2 $$

So, $${\cos ^2}\theta  = {{{{\left( {3 + {3 \over {\sqrt 2 }}} \right)}^2}} \over {(2 + \sqrt 2 )(7 + 2\sqrt 2 )}} = {{9\sqrt 2 (5\sqrt 2  + 3)} \over {164}}$$

$$ \Rightarrow 164{\cos ^2}\theta  = 90 + 27\sqrt 2 $$

</details>

---

### Q146. (JEE MAIN 2022 · medium)

Let S be the set of all a $$\in R$$ for which the angle between the vectors $$
\vec{u}=a\left(\log _{e} b\right) \hat{i}-6 \hat{j}+3 \hat{k}$$ and $$\vec{v}=\left(\log _{e} b\right) \hat{i}+2 \hat{j}+2 a\left(\log _{e} b\right) \hat{k}$$, $$(b>1)$$ is acute. Then S is equal to :

A. $$\left(-\infty,-\frac{4}{3}\right)$$
B. $$\Phi $$
C. $$\left(-\frac{4}{3}, 0\right)$$
D. $$\left(\frac{12}{7}, \infty\right)$$

**Answer:** B

<details><summary>Solution</summary>

$$\overrightarrow u  = a({\log _e}b)\widehat i - 6\widehat j + 3\widehat k$$

$$\overrightarrow v  = ({\log _e}b)\widehat i + 2\widehat j + 2a({\log _e}b)\widehat k$$

For acute angle $$\overrightarrow u \,.\,\overrightarrow v  > 0$$

$$ \Rightarrow a{({\log _e}b)^2} - 12 + 6a({\log _e}b) > 0$$

$$\because$$ $$b > 1$$

Let $${\log _e}b = t \Rightarrow t > 0$$ as $$b > 1$$

$$a{t^2} + 6at - 12 > 0\,\,\,\,\,\,\,\forall t > 0$$

$$ \Rightarrow a \in \phi $$

</details>

---

### Q147. (JEE MAIN 2022 · medium)

Let the vectors $$\vec{a}=(1+t) \hat{i}+(1-t) \hat{j}+\hat{k}, \vec{b}=(1-t) \hat{i}+(1+t) \hat{j}+2 \hat{k}$$ and $$\vec{c}=t \hat{i}-t \hat{j}+\hat{k}, t \in \mathbf{R}$$ be such that for $$\alpha, \beta, \gamma \in \mathbf{R}, \alpha \vec{a}+\beta \vec{b}+\gamma \vec{c}=\overrightarrow{0} \Rightarrow \alpha=\beta=\gamma=0$$. Then, the set of all values of $$t$$ is :

A. a non-empty finite set
B. equal to $$\mathbf{N}$$
C. equal to $$\mathbf{R}-\{0\}$$
D. equal to $$\mathbf{R}$$

**Answer:** C

<details><summary>Solution</summary>

Clearly $$\overrightarrow a $$, $$\overrightarrow b $$, $$\overrightarrow c $$ are non-coplanar

$$\left| {\matrix{
   {1 + t} & {1 - t} & 1  \cr 
   {1 - t} & {1 + t} & 2  \cr 
   t & { - t} & 1  \cr 

 } } \right| \ne 0$$

$$ \Rightarrow (1 + t)(1 + t + 2t) - (1 - t)(1 - t - 2t) + 1({t^2} - t - t - {t^2}) \ne 0$$

$$ \Rightarrow (3{t^2} + 4t + 1) - (1 - t)(1 - 3t) - 2t \ne 0$$

$$ \Rightarrow (3{t^2} + 4t + 1) - (3{t^2} - 4t + 1) - 2t \ne 0$$

$$ \Rightarrow t \ne 0$$

</details>

---

### Q148. (JEE MAIN 2022 · medium)

Let a vector $$\vec{a}$$ has magnitude 9. Let a vector $$\vec{b}$$ be such that for every $$(x, y) \in \mathbf{R} \times \mathbf{R}-\{(0,0)\}$$, the vector $$(x \vec{a}+y \vec{b})$$ is perpendicular to the vector $$(6 y \vec{a}-18 x \vec{b})$$. Then the value of $$|\vec{a} \times \vec{b}|$$ is equal to :

A. $$9 \sqrt{3}$$
B. $$27 \sqrt{3}$$
C. 9
D. 81

**Answer:** B

<details><summary>Solution</summary>

$$\left( {x\overrightarrow a  + y\overrightarrow b } \right).\left( {6y\overrightarrow a  - 18x\overrightarrow b } \right) = 0$$

$$ \Rightarrow \left( {6xy|\overrightarrow a {|^2} - 18xy|\overrightarrow b {|^2}} \right) + \left( {6{y^2} - 18{x^2}} \right)\overrightarrow a .\overrightarrow b  = 0$$

As given equation is identity

Coefficient of $${x^2} = $$ coefficient of $${y^2} = $$ coefficient of $$xy = 0$$

$$ \Rightarrow |\overrightarrow a {|^2} = 3|\overrightarrow b {|^2} \Rightarrow |\overrightarrow b | = 3\sqrt 3 $$

and $$\overrightarrow a .\overrightarrow b  = 0$$

$$|\overrightarrow a  \times \overrightarrow b | = |\overrightarrow a ||\overrightarrow b |\sin \theta $$

$$ = 9.\,3\sqrt 3 .1 = 27\sqrt 3 $$

</details>

---

### Q149. (JEE MAIN 2022 · medium)

Let $$\vec{a}=\alpha \hat{i}+\hat{j}+\beta \hat{k}$$ and $$\vec{b}=3 \hat{i}-5 \hat{j}+4 \hat{k}$$ be two vectors, such that $$\vec{a} \times \vec{b}=-\hat{i}+9 \hat{j}+12 \hat{k}$$. Then the projection of $$\vec{b}-2 \vec{a}$$ on $$\vec{b}+\vec{a}$$ is equal to :

A. 2
B. $$\frac{39}{5}$$
C. 9
D. $$\frac{46}{5}$$

**Answer:** D

<details><summary>Solution</summary>

$$\overrightarrow a  = \alpha \widehat i + \widehat j + \beta \widehat k$$, $$\overrightarrow b  = 3\widehat i - 5\widehat j + 4\widehat k$$

$$\overrightarrow a  \times \overrightarrow b  =  - \widehat i + 9\widehat j + 12\widehat k$$

$$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   \alpha  & 1 & \beta   \cr 
   3 & { - 5} & 4  \cr 

 } } \right| =  - \widehat i + 9\widehat j + 12\widehat k$$

$$4 + 5\beta  =  - 1 \Rightarrow \beta  =  - 1$$

$$ - 5\alpha  - 3 = 12 \Rightarrow \alpha  =  - 3$$

$$\overrightarrow b  - 2\overrightarrow a  = 3\widehat i - 5\widehat j + 4\widehat k - 2\left( { - 3\widehat i + \widehat j - \widehat k} \right)$$

$$\overrightarrow b  - 2\overrightarrow a  = 9\widehat i - 7\widehat j + 6\widehat k$$

$$\overrightarrow b  + \overrightarrow a  = \left( {3\widehat i - 5\widehat j + 4\widehat k} \right) + \left( { - 3\widehat i + \widehat j - \widehat k} \right)$$

$$\overrightarrow b  + \overrightarrow a  =  - 4\widehat j + 3\widehat k$$

Projection of $$\overrightarrow b  - 2\overrightarrow a $$ on $$\overrightarrow b  + \overrightarrow a $$ is $$ = {{\left( {\overrightarrow b  - 2\overrightarrow a } \right)\,.\,\left( {\overrightarrow b  + \overrightarrow a } \right)} \over {\left| {\overrightarrow b  + \overrightarrow a } \right|}}$$

$$ = {{28 + 18} \over 5} = {{46} \over 5}$$

</details>

---

### Q150. (JEE MAIN 2022 · medium)

$$
\text { Let } \vec{a}=2 \hat{i}-\hat{j}+5 \hat{k} \text { and } \vec{b}=\alpha \hat{i}+\beta \hat{j}+2 \hat{k} \text {. If }((\vec{a} \times \vec{b}) \times \hat{i}) \cdot \hat{k}=\frac{23}{2} \text {, then }|\vec{b} \times 2 \hat{j}|
$$ is equal to :

A. 4
B. 5
C. $$\sqrt{21}$$
D. $$\sqrt{17}$$

**Answer:** B

<details><summary>Solution</summary>

Given, $$\overrightarrow a  = 2\widehat i - \widehat j + 5\widehat k$$ and $$\overrightarrow b  = \alpha \widehat i + \beta \widehat j + 2\widehat k$$

Also, $$\left( {\left( {\overrightarrow a  \times \overrightarrow b } \right) \times i} \right)\,.\,\widehat k = {{23} \over 2}$$

$$ \Rightarrow \left( {\left( {\overrightarrow a \,.\,\widehat i} \right)\overrightarrow b  - \left( {\overrightarrow b \,.\,\widehat i} \right)\,.\,\overline a } \right)\,.\,\widehat k = {{23} \over 2}$$

$$ \Rightarrow \left( {2\,.\,\overrightarrow b  - \alpha \,.\,\overrightarrow a } \right)\,.\,\widehat k = {{23} \over 2}$$

$$ \Rightarrow 2\,.\,2 - 5\alpha  = {{23} \over 2} \Rightarrow \alpha  = {{ - 3} \over 2}$$

Now, $$\left| {\overrightarrow b  \times 2j} \right| = \left| {\left( {\alpha \widehat i + \beta \widehat j + 2\widehat k} \right) \times 2\widehat j} \right|$$

$$ = \left| {2\alpha \widehat k + 0 - 4\widehat i} \right|$$

$$ = \sqrt {4{\alpha ^2} + 16} $$

$$ = \sqrt {4{{\left( {{{ - 3} \over 2}} \right)}^2} + 16}  = 5$$

</details>

---

### Q151. (JEE MAIN 2022 · medium)

Let $$\overrightarrow{\mathrm{a}}=\alpha \hat{i}+\hat{j}-\hat{k}$$ and $$\overrightarrow{\mathrm{b}}=2 \hat{i}+\hat{j}-\alpha \hat{k}, \alpha>0$$. If the projection of $$\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}}$$ on the vector $$-\hat{i}+2 \hat{j}-2 \hat{k}$$ is 30, then $$\alpha$$ is equal to :

A. $$\frac{15}{2}$$
B. 8
C. $$\frac{13}{2}$$
D. 7

**Answer:** D

<details><summary>Solution</summary>

Given : $$\overrightarrow a  = (\alpha ,1, - 1)$$ and $$\overrightarrow b  = (2,1, - \alpha )$$

$$\overrightarrow c  = \overrightarrow a  \times \overrightarrow b  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   \alpha  & 1 & { - 1}  \cr 
   2 & 1 & { - \alpha }  \cr 

 } } \right|$$

$$ = ( - \alpha  + 1)\widehat i + ({\alpha ^2} - 2)\widehat j + (\alpha  - 2)\widehat k$$

Projection of $$\overrightarrow c $$ on $$\overrightarrow d  =  - \widehat i + 2\widehat j - 2\widehat k$$

$$ = \left| {\overrightarrow c \,.\,{{\overrightarrow d } \over {|d|}}} \right| = 30$$ {Given}

$$ \Rightarrow \, = \left| {{{\alpha  - 1 - 4 + 2{\alpha ^2} - 2\alpha  + 4} \over {\sqrt {1 + 4 + 4} }}} \right| = 30$$

On solving $$\alpha  = {{ - 13} \over 2}$$ (Rejected as $$\alpha  > 0$$)

and $$\alpha  = 7$$

</details>

---

### Q152. (JEE MAIN 2022 · medium)

Let $$\vec{a}=\hat{i}-\hat{j}+2 \hat{k}$$ and let $$\vec{b}$$ be a vector such that $$\vec{a} \times \vec{b}=2 \hat{i}-\hat{k}$$ and $$\vec{a} \cdot \vec{b}=3$$. Then the projection of $$\vec{b}$$ on the vector $$\vec{a}-\vec{b}$$ is :

A. $$\frac{2}{\sqrt{21}}$$
B. $$2 \sqrt{\frac{3}{7}}$$
C. $$
\frac{2}{3} \sqrt{\frac{7}{3}}
$$
D. $$\frac{2}{3}$$

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow a  = \widehat i - \widehat j + 2\widehat k$$

$$\overrightarrow a  \times \overrightarrow b  = 2\widehat i - \widehat k$$

$$\overrightarrow a \,.\,\overrightarrow b  = 3$$

$$|\overrightarrow a  \times \overrightarrow b {|^2} + |\overrightarrow a \,.\,\overrightarrow b {|^2} = |\overrightarrow a {|^2}\,.\,|\overrightarrow b {|^2}$$

$$ \Rightarrow 5 + 9 = 6|\overrightarrow b {|^2}$$

$$ \Rightarrow |b {|^2} = {7 \over 3}$$

$$|\overrightarrow a  - \overrightarrow b | = \sqrt {|\overrightarrow a {|^2} + |\overrightarrow b {|^2} - 2\overrightarrow a \,.\,\overrightarrow b }  = \sqrt {{7 \over 3}} $$

projection of $$\overrightarrow b $$ on $$\overrightarrow a  - \overrightarrow b  = {{\overrightarrow b \,.\,(\overrightarrow a  - \overrightarrow b )} \over {|\overrightarrow a  - \overrightarrow b |}}$$

$$ = {{\overrightarrow b \,.\,\overrightarrow a  - |\overrightarrow b {|^2}} \over {|\overrightarrow a  - \overrightarrow b |}} = {{3 - {7 \over 3}} \over {\sqrt {{7 \over 3}} }}$$

$$ = {2 \over {\sqrt {21} }}$$

</details>

---

### Q153. (JEE MAIN 2022 · medium)

Let $$\mathrm{ABC}$$ be a triangle such that $$\overrightarrow{\mathrm{BC}}=\overrightarrow{\mathrm{a}}, \overrightarrow{\mathrm{CA}}=\overrightarrow{\mathrm{b}}, \overrightarrow{\mathrm{AB}}=\overrightarrow{\mathrm{c}},|\overrightarrow{\mathrm{a}}|=6 \sqrt{2},|\overrightarrow{\mathrm{b}}|=2 \sqrt{3}$$ and $$\vec{b} \cdot \vec{c}=12$$. Consider the statements :

$$(\mathrm{S} 1):|(\overrightarrow{\mathrm{a}} \times \overrightarrow{\mathrm{b}})+(\overrightarrow{\mathrm{c}} \times \overrightarrow{\mathrm{b}})|-|\vec{c}|=6(2 \sqrt{2}-1)$$

$$(\mathrm{S} 2): \angle \mathrm{ACB}=\cos ^{-1}\left(\sqrt{\frac{2}{3}}\right)$$

Then

A. both (S1) and (S2) are true
B. only (S1) is true
C. only (S2) is true
D. both (S1) and (S2) are false

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l97sapyl/779dd912-c32e-40a3-8f62-d0f26f1743e1/b6acf9d0-4b5b-11ed-bfde-e1cb3fafe700/file-1l97sapym.png)

$$
\because \vec{a}+\vec{b}+\vec{c}=0
$$

then $\bar{a}+\vec{c}=-\vec{b}$

then $(\vec{a}+\vec{c}) \times \vec{b}=-\vec{b} \times \bar{b}$

$\therefore \quad \vec{a} \times \vec{b}+\vec{c} \times \vec{b}=\overline{0}\quad\dots(i)$

For $(S 1):|\vec{a} \times \vec{b}+\vec{c} \times \vec{b}|-|\vec{c}|=6(2 \sqrt{2}-1)$

$$
\begin{aligned}
&|(\vec{a}+\vec{c}) \times \vec{b}|-|\vec{c}|=6(2 \sqrt{2}-1) \\\\
&|\vec{c}|=6-12 \sqrt{2} \text { (not possible) }
\end{aligned}
$$

Hence (S1) is not correct

For (S2) : from (i) $\vec{b}+\vec{c}=-\vec{a}$

$\Rightarrow \vec{b} \cdot \vec{b}+\vec{c} \cdot \vec{b}=-\vec{a} \cdot \vec{b}$

$\Rightarrow 12+12=-6 \sqrt{2} \cdot 2 \sqrt{3} \cos (\pi-\angle A C B)$

$\therefore \cos (\angle A C B)=\sqrt{\frac{2}{3}}$ 

$$
\begin{aligned}
&\therefore  \angle A C B=\cos ^{-1} \sqrt{\frac{2}{3}} \\\\
&\therefore  S(2) \text { is correct. }
\end{aligned}
$$

</details>

---

### Q154. (JEE MAIN 2022 · hard)

Let a vector $$\overrightarrow c $$ be coplanar with the vectors $$\overrightarrow a  =  - \widehat i + \widehat j + \widehat k$$ and $$\overrightarrow b  = 2\widehat i + \widehat j - \widehat k$$. If the vector $$\overrightarrow c $$ also satisfies the conditions $$\overrightarrow c \,.\,\left[ {\left( {\overrightarrow a  + \overrightarrow b } \right) \times \left( {\overrightarrow a  \times \overrightarrow b } \right)} \right] =  - 42$$ and $$\left( {\overrightarrow c  \times \left( {\overrightarrow a  - \overrightarrow b } \right)} \right)\,.\,\widehat k = 3$$, then the value of $$|\overrightarrow c {|^2}$$ is equal to :

A. 24
B. 29
C. 35
D. 42

**Answer:** C

<details><summary>Solution</summary>

Given,

$$\overrightarrow a  =  - \widehat i + \widehat j + \widehat k$$

$$\overrightarrow b  = 2\widehat i + \widehat j - \widehat k$$

and let $$\overrightarrow c  = x\widehat i + y\widehat j + z\widehat k$$

Now, $$\overrightarrow a  + \overrightarrow b  = \widehat i + 2\widehat j$$

and $$\overrightarrow a  \times \overrightarrow b  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   { - 1} & 1 & 1  \cr 
   2 & 1 & { - 1}  \cr 

 } } \right| =  - 2\widehat i + \widehat j - 3\widehat k$$

$$\overrightarrow c $$ is coplanar with $$\overrightarrow a $$ and $$\overrightarrow b $$

$$\therefore$$ $$\left[ {\overrightarrow c \,\overrightarrow a \,\overrightarrow b } \right] = 0$$

$$ \Rightarrow \left| {\matrix{
   x & y & z  \cr 
   { - 1} & 1 & 1  \cr 
   2 & 1 & { - 1}  \cr 

 } } \right| = 0$$

$$ \Rightarrow x( - 2) - y( - 1) + z( - 3) = 0$$

$$ \Rightarrow  - 2x + y - 3z = 0$$ ..... (1)

Now, $$\left( {\overrightarrow a  + \overrightarrow b } \right) \times \left( {\overrightarrow a  \times \overrightarrow b } \right)$$

$$ = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & 2 & 0  \cr 
   { - 2} & 1 & { - 3}  \cr 

 } } \right|$$

$$ =  - 6\widehat i + 3\widehat j + 5\widehat k$$

Given, $$\overrightarrow c \,.\,\left[ {\left( {\overrightarrow a  + \overrightarrow b } \right) \times \left( {\overrightarrow a  \times \overrightarrow b } \right)} \right] =  - 42$$

$$ \Rightarrow \left( {x\widehat i + y\widehat j + z\widehat k} \right)\,.\,\left( { - 6\widehat i + 3\widehat j + 5\widehat k} \right) =  - 42$$

$$ \Rightarrow  - 6x + 3y + 5z =  - 42$$ ...... (2)

Now, $$\overrightarrow a  - \overrightarrow b  = \left( { - \widehat i + \widehat j + \widehat k} \right) - \left( {2\widehat i + \widehat j - \widehat k} \right)$$

$$ =  - 3\widehat i + 0\widehat j + 2\widehat k$$

$$\therefore$$ $$\overrightarrow c  \times \left( {\overrightarrow a  - \overrightarrow b } \right)$$

$$ = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   x & y & z  \cr 
   { - 3} & 0 & 2  \cr 

 } } \right|$$

$$ = 2y\widehat i - \widehat j(2x + 3z) + 3y\widehat k$$

Given,

$$\left( {\overrightarrow c  \times \left( {\overrightarrow a  - \overrightarrow b } \right)} \right)\,.\,\widehat k = 3$$

$$ \Rightarrow \left( {2y\widehat i - \widehat j(2x + 3z) + 3y\widehat k} \right)\,.\,\widehat k = 3$$

$$ \Rightarrow 3y = 3$$

$$ \Rightarrow y = 1$$

Putting value of $$y = 1$$ in equation (1) and (2) we get,

$$ - 2x + 1 - 3z = 0$$ ..... (3)

and $$ - 6x + 3 + 5z =  - 42$$

$$ \Rightarrow  - 6x + 5z =  - 45$$ ..... (4)

Solving (3) and (4), we get

$$x = 5$$ and $$z =  - 3$$

$$\therefore$$ $$\overrightarrow c  = 5\widehat i + \widehat j - 3\widehat k$$

$$ \Rightarrow {\left| {\overrightarrow c } \right|^2} = {5^2} + {1^2} + {( - 3)^2} = 35$$

</details>

---

### Q155. (JEE MAIN 2022 · medium)

Let A, B, C be three points whose position vectors respectively are

$$\overrightarrow a  = \widehat i + 4\widehat j + 3\widehat k$$

$$\overrightarrow b  = 2\widehat i + \alpha \widehat j + 4\widehat k,\,\alpha  \in R$$

$$\overrightarrow c  = 3\widehat i - 2\widehat j + 5\widehat k$$

If $$\alpha$$ is the smallest positive integer for which $$\overrightarrow a ,\,\overrightarrow b ,\,\overrightarrow c $$ are noncollinear, then the length of the median, in $$\Delta$$ABC, through A is :

A. $${{\sqrt {82} } \over 2}$$
B. $${{\sqrt {62} } \over 2}$$
C. $${{\sqrt {69} } \over 2}$$
D. $${{\sqrt {66} } \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$\overrightarrow{A B} \| \overrightarrow{A C}$ if

$\frac{1}{2}=\frac{\alpha-4}{-6}=\frac{1}{2}$

$\Rightarrow \alpha=1$

$\vec{a}, \vec{b}, \vec{c}$ are non-collinear for $\alpha=2$ (smallest positive integer)

Mid point of $B C=M\left(\frac{5}{2}, 0, \frac{9}{2}\right)$

$A M=\sqrt{\frac{9}{4}+16+\frac{9}{4}}=\frac{\sqrt{82}}{2}$

</details>

---

### Q156. (JEE MAIN 2022 · medium)

Let $$\overrightarrow a  = \alpha \widehat i + 3\widehat j - \widehat k$$, $$\overrightarrow b  = 3\widehat i - \beta \widehat j + 4\widehat k$$ and $$\overrightarrow c  = \widehat i + 2\widehat j - 2\widehat k$$ where $$\alpha ,\,\beta  \in R$$, be three vectors. If the projection of $$\overrightarrow a $$ on $$\overrightarrow c $$ is $${{10} \over 3}$$ and $$\overrightarrow b  \times \overrightarrow c  =  - 6\widehat i + 10\widehat j + 7\widehat k$$, then the value of $$\alpha  + \beta $$ is equal to :

A. 3
B. 4
C. 5
D. 6

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow a  = \alpha \widehat i + 3\widehat j - \widehat k$$

$$\overrightarrow b  = 3\widehat i - \beta \widehat j + 4\widehat k$$

$$\overrightarrow c  = \widehat i + 2\widehat j - 2\widehat k$$

Projection of $$\overrightarrow a $$ on $$\overrightarrow c $$ is

$${{\overrightarrow a \,.\,\overrightarrow c } \over {|\overrightarrow b |}} = {{10} \over 3}$$

$${{\alpha  + 6 + 2} \over {\sqrt {{1^2} + {2^2} + {{( - 2)}^2}} }} = {{\alpha  + 8} \over 3} = {{10} \over 3}$$

$$\therefore$$ $$\alpha$$ = 2

$$\overrightarrow b  \times \overrightarrow c  =  - 6\widehat i + 10\widehat j + 7\widehat k$$

$$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & { - \beta } & 4  \cr 
   1 & 2 & { - 2}  \cr 

 } } \right| = (2\beta  - 8)\widehat i + 10\widehat j + (6 + \beta )\widehat k =  - 6\widehat i + 10\widehat j + 7\widehat k$$

$$2\beta  - 8 =  - 6$$ & $$6 + \beta  = 7$$

$$\therefore$$ $$\beta$$ = 1

$$\alpha  + \beta  = 2 + 1 = 3$$

</details>

---

### Q157. (JEE MAIN 2022 · medium)

Let $$\overrightarrow a  = \alpha \widehat i + 2\widehat j - \widehat k$$ and $$\overrightarrow b  =  - 2\widehat i + \alpha \widehat j + \widehat k$$, where $$\alpha  \in R$$. If the area of the parallelogram whose adjacent sides are represented by the vectors $$\overrightarrow a $$ and $$\overrightarrow b $$ is $$\sqrt {15({\alpha ^2} + 4)} $$, then the value of $$2{\left| {\overrightarrow a } \right|^2} + \left( {\overrightarrow a \,.\,\overrightarrow b } \right){\left| {\overrightarrow b } \right|^2}$$ is equal to :

A. 10
B. 7
C. 9
D. 14

**Answer:** D

<details><summary>Solution</summary>

$$\overrightarrow a  = \alpha \widehat i + 2\widehat j - \widehat k$$ and $$\overrightarrow b  =  - 2\widehat i + \alpha \widehat j + \widehat k$$

$$\therefore$$ $$\overrightarrow a  \times \overrightarrow b  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   \alpha  & 2 & { - 1}  \cr 
   { - 2} & \alpha  & 1  \cr 

 } } \right| = (2 + \alpha )\widehat i - (\alpha  - 2)\widehat j + ({\alpha ^2} + 4)\widehat k$$

Now $$\left| {\overrightarrow a  \times \overrightarrow b } \right| = \sqrt {15({\alpha ^2} + 4)} $$

$$ \Rightarrow {(2 + \alpha )^2} + {(\alpha  - 2)^2} + {({\alpha ^2} + 4)^2} = 15({\alpha ^2} + 4)$$

$$ \Rightarrow {\alpha ^4} - 5{\alpha ^2} - 36 = 0$$

$$\therefore$$ $$\alpha  = \, \pm \,3$$

Now, $$2{\left| {\overrightarrow a } \right|^2} + \left( {\overrightarrow a  - \overrightarrow b } \right){\left| {\overrightarrow b } \right|^{ - 2}} = 2.14 - 14 = 14$$

</details>

---

### Q158. (JEE MAIN 2022 · medium)

Let $$\overrightarrow a $$ be a vector which is perpendicular to the vector $$3\widehat i + {1 \over 2}\widehat j + 2\widehat k$$. If $$\overrightarrow a  \times \left( {2\widehat i + \widehat k} \right) = 2\widehat i - 13\widehat j - 4\widehat k$$, then the projection of the vector $$\overrightarrow a $$ on the vector $$2\widehat i + 2\widehat j + \widehat k$$ is :

A. $${1 \over 3}$$
B. 1
C. $${5 \over 3}$$
D. $${7 \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

Let $$\overrightarrow a  = {a_1}\widehat i + {a_2}\widehat j + {a_3}\widehat k$$

and $$\overrightarrow a \,.\,\left( {3\widehat i - {1 \over 2}\widehat j + 2\widehat k} \right) = 0 \Rightarrow 3{a_1} + {{{a_2}} \over 2} + 2{a_3} = 0$$ ..... (i)

and $$\overrightarrow a  \times (2\widehat i + \widehat k) = 2\widehat i - 13\widehat j - 4\widehat k$$

$$ \Rightarrow {a_2}\widehat i + (2{a_3} - {a_1})\widehat j - 2{a_2}\widehat k = 2\widehat i - 13\widehat j - 4\widehat k$$

$$\therefore$$ $${a_2} = 2$$ ..... (ii)

and $${a_1} - 2{a_3} = 13$$ ..... (iii)

From eq. (i) and (iii) : $${a_1} = 3$$ and $${a_3} =  - 5$$

$$\therefore$$ $$\overrightarrow a  = 3\widehat i + 2\widehat j - 5\widehat k$$

$$\therefore$$ projection of $$\overrightarrow a $$ on $$2\widehat i + 2\widehat j + \widehat k = {{6 + 4 - 5} \over 3} = {5 \over 3}$$

</details>

---

### Q159. (JEE MAIN 2022 · hard)

Let $$\overrightarrow a $$ and $$\overrightarrow b $$ be the vectors along the diagonals of a parallelogram having area $$2\sqrt 2 $$. Let the angle between $$\overrightarrow a $$ and $$\overrightarrow b $$ be acute, $$|\overrightarrow a | = 1$$, and $$|\overrightarrow a \,.\,\overrightarrow b | = |\overrightarrow a  \times \overrightarrow b |$$. If $$\overrightarrow c  = 2\sqrt 2 \left( {\overrightarrow a  \times \overrightarrow b } \right) - 2\overrightarrow b $$, then an angle between $$\overrightarrow b $$ and $$\overrightarrow c $$ is :

A. $${\pi  \over 4}$$
B. $$-$$ $${\pi  \over 4}$$
C. $${{5\pi } \over 6}$$
D. $${{3\pi } \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

$$\because$$ $$\overrightarrow a $$ and $$\overrightarrow b $$ be the vectors along the diagonals of a parallelogram having area 2$$\sqrt2$$.

$$\therefore$$ $${1 \over 2}|\overrightarrow a  \times \overrightarrow b | = 2\sqrt 2 $$

$$|\overrightarrow a ||\overrightarrow b |\sin \theta  = 4\sqrt 2 $$

$$ \Rightarrow |\overrightarrow b |\sin \theta  = 4\sqrt 2 $$ ..... (i)

and $$|\overrightarrow a \,.\,\overrightarrow b | = |\overrightarrow a  \times \overrightarrow b |$$

$$|\overrightarrow a ||\overrightarrow b |\cos \theta  = |\overrightarrow a ||\overrightarrow b |\sin \theta $$

$$ \Rightarrow \tan \theta  = 1$$

$$\therefore$$ $$\theta  = {\pi  \over 4}$$

By (i) $$|\overrightarrow b | = 8$$

Now $$\overrightarrow c  = 2\sqrt 2 (\overrightarrow a  \times \overrightarrow b ) - 2\overrightarrow b $$

$$ \Rightarrow \overrightarrow c \,.\,\overrightarrow b  =  - 2|\overrightarrow b {|^2} =  - 128$$ ...... (ii)

and $$\overrightarrow c \,.\,\overrightarrow c  = 8|\overrightarrow a  \times \overrightarrow b {|^2} + 4|\overrightarrow b {|^2}$$

$$ \Rightarrow |\overrightarrow c {|^2} = 8.32 + 4.64$$

$$ \Rightarrow |\overrightarrow c | = 16\sqrt 2 $$ ..... (iii)

From (ii) and (iii)

$$|\overrightarrow c ||\overrightarrow b |\cos \alpha  =  - 128$$

$$ \Rightarrow \cos \alpha  = {{ - 1} \over {\sqrt 2 }}$$

$$\alpha  = {{3\pi } \over 4}$$

</details>

---

### Q160. (JEE MAIN 2022 · easy)

Let $$\overrightarrow a  = \widehat i + \widehat j - \widehat k$$ and $$\overrightarrow c  = 2\widehat i - 3\widehat j + 2\widehat k$$. Then the number of vectors $$\overrightarrow b $$ such that $$\overrightarrow b  \times \overrightarrow c  = \overrightarrow a $$ and $$|\overrightarrow b | \in $$ {1, 2, ........, 10} is :

A. 0
B. 1
C. 2
D. 3

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow a  = \widehat i + \widehat j - \widehat k$$

$$\overrightarrow c  = 2\widehat i - 3\widehat j + 2\widehat k$$

Now, $$\overrightarrow b  \times \overrightarrow c  = \overrightarrow a $$

$$\overrightarrow c \,.\,(\overrightarrow b  \times \overrightarrow c ) = \overrightarrow c \,.\,\overrightarrow a $$

$$\overrightarrow c \,.\,\overrightarrow a  = 0$$

$$ \Rightarrow (\widehat i + \widehat j - \widehat k)(2\widehat i - 3\widehat j + 2\widehat k) = 0$$

$$ = 2 - 3 - 2 = 0$$

$$ \Rightarrow  - 3 = 0$$ (Not possible)

$$\Rightarrow$$ No possible value of $$\overrightarrow b $$ is possible.

</details>

---

### Q161. (JEE MAIN 2022 · medium)

If $$\overrightarrow a \,.\,\overrightarrow b  = 1,\,\overrightarrow b \,.\,\overrightarrow c  = 2$$ and $$\overrightarrow c \,.\,\overrightarrow a  = 3$$, then the value of $$\left[ {\overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow c } \right),\,\overrightarrow b  \times \left( {\overrightarrow c  \times \overrightarrow a } \right),\,\overrightarrow c  \times \left( {\overrightarrow b  \times \overrightarrow a } \right)} \right]$$ is :

A. 0
B. $$ - 6\overrightarrow a \,.\,\left( {\overrightarrow b  \times \overrightarrow c } \right)$$
C. $$ - 12\overrightarrow c \,.\,\left( {\overrightarrow a  \times \overrightarrow b } \right)$$
D. $$ - 12\overrightarrow b \,.\,\left( {\overrightarrow c  \times \overrightarrow a } \right)$$

**Answer:** A

<details><summary>Solution</summary>

$$\because$$ $$\overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow c } \right) = 3\overrightarrow b  - \overrightarrow c  = \overrightarrow u $$

$$\overrightarrow b  \times \left( {\overrightarrow c  \times \overrightarrow a } \right) = \overrightarrow c  - 2\overrightarrow a  = \overrightarrow v $$

$$\overrightarrow c  \times \left( {\overrightarrow b  \times \overrightarrow a } \right) = 3\overrightarrow b  - 2\overrightarrow a  = \overrightarrow w $$

$$\therefore$$ $$\overrightarrow u  + \overrightarrow v  = \overrightarrow w $$

So, vectors $$\overrightarrow u $$, $$\overrightarrow v $$ and $$\overrightarrow w $$ are coplanar, hence their Scalar triple product will be zero.

</details>

---

### Q162. (JEE MAIN 2022 · medium)

Let $$\overrightarrow a  = {a_1}\widehat i + {a_2}\widehat j + {a_3}\widehat k$$ $${a_i} > 0$$, $$i = 1,2,3$$ be a vector which makes equal angles with the coordinate axes OX, OY and OZ. Also, let the projection of $$\overrightarrow a $$ on the vector $$3\widehat i + 4\widehat j$$ be 7. Let $$\overrightarrow b $$ be a vector obtained by rotating $$\overrightarrow a $$ with 90$$^\circ$$. If $$\overrightarrow a $$, $$\overrightarrow b $$ and x-axis are coplanar, then projection of a vector $$\overrightarrow b $$ on $$3\widehat i + 4\widehat j$$ is equal to:

A. $$\sqrt 7 $$
B. $$\sqrt 2 $$
C. 2
D. 7

**Answer:** B

<details><summary>Solution</summary>

$${\cos ^2}\alpha  + {\cos ^2}\beta  + {\cos ^2}\gamma  = 1 \Rightarrow {\cos ^2}\alpha  = {1 \over 3} \Rightarrow \cos \alpha  = {1 \over {\sqrt 3 }}$$

$$\overrightarrow a  = {\lambda  \over 3}(\widehat i + \widehat j + \widehat k),\,\lambda  > 0$$

$${\lambda  \over {\sqrt 3 }}{{(\widehat i + \widehat j + \widehat k)\,.\,(3\widehat i + 4\widehat j)} \over {\sqrt {{3^2} + {4^2}} }} = 7$$

$$ \Rightarrow {\lambda  \over {\sqrt 3 }}(3 + 4) = 7 \times 5$$

$$\therefore$$ $$\lambda  = 5\sqrt 3 $$

$$\overrightarrow a  = 5(\widehat i + \widehat j + \widehat k)$$

Let $$\overrightarrow b  = p\widehat i + q\widehat j + r\widehat k$$

$$\overrightarrow a \,.\,\overrightarrow b  = 0$$ and $$[\overrightarrow a \,\overrightarrow b \,\widehat i] = 0$$

$$ \Rightarrow p + q + r = 0$$ ..... (i)

& $$\left| {\matrix{
   p & q & r  \cr 
   1 & 1 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right| = 0 \Rightarrow \matrix{
   {q = r}  \cr 
   {p =  - 2r}  \cr 

 } $$

$$\overrightarrow b  =  - 2r\widehat i + r\widehat j + r\widehat k$$

$$\overrightarrow b  = r( - 2\widehat i + \widehat j + \widehat k)$$

Now $$\left| {\overrightarrow a } \right| = \left| {\overrightarrow b } \right|$$

$$5\sqrt 3  = \left| r \right|\sqrt b  \Rightarrow \left| r \right| = {5 \over {\sqrt 2 }}$$

$$\Rightarrow$$ Projection of $$\overrightarrow b $$ on $$3\widehat i + 4\widehat j = \left| {{{\overrightarrow b \,.\,\left( {3\widehat i + 4\widehat j} \right)} \over {\sqrt {{3^2} + {4^2}} }}} \right|$$

$$ = \left| r \right|{{( - 6 + 4)} \over 5} = \left| {{{ - 2r} \over 5}} \right|$$

Projection $$ = {2 \over 5} \times {5 \over {\sqrt 2 }} = \sqrt 2 $$

$$\therefore$$ B is correct.

</details>

---

### Q163. (JEE MAIN 2022 · medium)

Let $$\widehat a$$ and $$\widehat b$$ be two unit vectors such that $$|(\widehat a + \widehat b) + 2(\widehat a \times \widehat b)| = 2$$. If $$\theta$$ $$\in$$ (0, $$\pi$$) is the angle between $$\widehat a$$ and $$\widehat b$$, then among the statements :

(S1) : $$2|\widehat a \times \widehat b| = |\widehat a - \widehat b|$$

(S2) : The projection of $$\widehat a$$ on ($$\widehat a$$ + $$\widehat b$$) is $${1 \over 2}$$

A. Only (S1) is true.
B. Only (S2) is true.
C. Both (S1) and (S2) are true.
D. Both (S1) and (S2) are false.

**Answer:** C

<details><summary>Solution</summary>

$$\left| {\widehat a + \widehat b + 2(\widehat a \times \widehat b)} \right| = 2,\,\theta  \in (0,\,\pi )$$

$$ \Rightarrow {\left| {\widehat a + \widehat b + 2(\widehat a \times \widehat b)} \right|^2} = 4$$

$$ \Rightarrow {\left| {\widehat a} \right|^2} + {\left| {\widehat b} \right|^2} + 4{\left| {\widehat a \times \widehat b} \right|^2} + 2\widehat a\,.\,\widehat b = 4$$

$$\therefore$$ $$\cos \theta  = \cos 2\theta $$

$$\therefore$$ $$\theta  = {{2\pi } \over 3}$$

where $$\theta$$ is angle between $$\widehat a$$ and $$\widehat b$$.

$$\therefore$$ $$2\left| {\widehat a \times \widehat b} \right| = \sqrt 3  = \left| {\widehat a - \widehat b} \right|$$

(S1) is correct.

And projection of $$\widehat a$$ on $$(\widehat a + \widehat b) = \left| {{{\widehat a\,.\,(\widehat a + \widehat b)} \over {\left| {\widehat a + \widehat b} \right|}}} \right| = {1 \over 2}$$

(S2) is correct.

</details>

---

### Q164. (JEE MAIN 2022 · medium)

Let $$\widehat a$$, $$\widehat b$$ be unit vectors. If $$\overrightarrow c $$ be a vector such that the angle between $$\widehat a$$ and $$\overrightarrow c $$ is $${\pi  \over {12}}$$, and $$\widehat b = \overrightarrow c  + 2\left( {\overrightarrow c  \times \widehat a} \right)$$, then $${\left| {6\overrightarrow c } \right|^2}$$ is equal to :

A. $$6\left( {3 - \sqrt 3 } \right)$$
B. $$3 + \sqrt 3 $$
C. $$6\left( {3 + \sqrt 3 } \right)$$
D. $$6\left( {\sqrt 3  + 1} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$\because \quad \hat{b}=\vec{c}+2(\vec{c} \times \hat{a})$

$$
\begin{aligned}
&\Rightarrow  \hat{b} \cdot \vec{c}=|\vec{c}|^{2} \\\\
&\therefore  \hat{b}-\vec{c}=2(\vec{c} \times \vec{a})
\end{aligned}
$$

$$
\begin{aligned}
&\Rightarrow|\hat{b}|^{2}+|\vec{c}|^{2}-2 \hat{b} \cdot \vec{c}=4|\vec{c}|^{2}|\vec{a}|^{2} \sin ^{2} \frac{\pi}{12} \\\\
&\Rightarrow  1+|\vec{c}|^{2}-2|c|^{2}=4|\vec{c}|^{2}\left(\frac{\sqrt{3}-1}{2 \sqrt{2}}\right)^{2} \\\\
&\Rightarrow  1=|\vec{c}|^{2}(3-\sqrt{3}) \\\\
&\Rightarrow  36|\vec{c}|^{2}=\frac{36}{3-\sqrt{3}}=6(3+\sqrt{3})
\end{aligned}
$$

</details>

---

### Q165. (JEE MAIN 2022 · medium)

Let $$\vec{a}$$ and $$\vec{b}$$ be two vectors such that $$|\vec{a}+\vec{b}|^{2}=|\vec{a}|^{2}+2|\vec{b}|^{2}, \vec{a} \cdot \vec{b}=3$$ and $$|\vec{a} \times \vec{b}|^{2}=75$$. Then $$|\vec{a}|^{2}$$ is equal to __________.


**Answer:** 14

<details><summary>Solution</summary>

$\because|\vec{a}+\dot{b}|^{2}=|\vec{a}|^{2}+2|b|^{2}$

or $|\vec{a}|^{2}+|\vec{b}|^{2}+2 \vec{a} \cdot \vec{b}=|\vec{a}|^{2}+2|\vec{b}|^{2}$

$\therefore|\vec{b}|^{2}=6$

Now $|\vec{a} \times \vec{b}|^{2}=|\vec{a}|^{2}|\vec{b}|^{2}-(\vec{a} \cdot \vec{b})^{2}$

$$
75=|\vec{a}|^{2} \cdot 6-9
$$

$\therefore|\vec{a}|^{2}=14$

</details>

---

### Q166. (JEE MAIN 2022 · hard)

Let $$\overrightarrow a $$, $$\overrightarrow b $$, $$\overrightarrow c $$ be three non-coplanar vectors such that $$\overrightarrow a $$ $$\times$$ $$\overrightarrow b $$ = 4$$\overrightarrow c $$, $$\overrightarrow b $$ $$\times$$ $$\overrightarrow c $$ = 9$$\overrightarrow a $$ and $$\overrightarrow c $$ $$\times$$ $$\overrightarrow a $$ = $$\alpha$$$$\overrightarrow b $$, $$\alpha$$ > 0. If $$\left| {\overrightarrow a } \right| + \left| {\overrightarrow b } \right| + \left| {\overrightarrow c } \right| = {1 \over {36}}$$, then $$\alpha$$ is equal to __________.


**Answer:** 36

<details><summary>Solution</summary>

Given,

$$\overrightarrow a  \times \overrightarrow b  = 4\,.\,\overrightarrow c $$ ..... (i)

$$\overrightarrow b  \times \overrightarrow c  = 9\,.\,\overrightarrow a $$ ..... (ii)

$$\overrightarrow c  \times \overrightarrow a  = \alpha \,.\,\overrightarrow b $$ .... (iii)

Taking dot products with $$\overrightarrow c ,\overrightarrow a ,\overrightarrow b $$ we get

$$\overrightarrow a \,.\,\overrightarrow b  = \overrightarrow b \,.\,\overrightarrow c  = \overrightarrow c \,.\,\overrightarrow a  = 0$$

Hence,

(i) $$ \Rightarrow |\overrightarrow a |\,.\,|\overrightarrow b | = 4\,.\,|\overrightarrow c |$$ ..... (iv)

(ii) $$ \Rightarrow |\overrightarrow b |\,.\,|\overrightarrow c | = 9\,.\,|\overrightarrow a |$$ ..... (v)

(iii) $$ \Rightarrow |\overrightarrow c |\,.\,|\overrightarrow a | = \alpha \,.\,|\overrightarrow b |$$ .... (vi)

Multiplying (iv), (v) and (vi)

$$ \Rightarrow |\overrightarrow a |\,.\,|\overrightarrow b |\,.\,|\overrightarrow c | = 36\alpha $$ ..... (vii)

Dividing (vii) by (iv) $$ \Rightarrow |\overrightarrow c {|^2} = 9\alpha  \Rightarrow |\overrightarrow c | = 3\sqrt \alpha  $$ ..... (viii)

Dividing (vii) by (v) $$ \Rightarrow |\overrightarrow a {|^2} = 4\alpha  \Rightarrow |\overrightarrow a | = 2\sqrt \alpha  $$

Dividing (viii) by (vi) $$ \Rightarrow |\overrightarrow b {|^2} = 36 \Rightarrow |\overrightarrow b | = 6$$

Now, as given, $$3\sqrt \alpha   + 2\sqrt \alpha   + 6 = {1 \over {36}} \Rightarrow \sqrt \alpha   = {{ - 43} \over {36}}$$

</details>

---

### Q167. (JEE MAIN 2022 · hard)

Let  $$\overrightarrow a  = \widehat i - 2\widehat j + 3\widehat k$$,   $$\overrightarrow b  = \widehat i + \widehat j + \widehat k$$   and   $$\overrightarrow c $$   be a vector such that   $$\overrightarrow a  + \left( {\overrightarrow b  \times \overrightarrow c } \right) = \overrightarrow 0 $$   and   $$\overrightarrow b \,.\,\overrightarrow c  = 5$$. Then the value of   $$3\left( {\overrightarrow c \,.\,\overrightarrow a } \right)$$   is equal to _________.


**Answer:** BONUS

<details><summary>Solution</summary>

$$
\vec{a} \cdot \vec{b}=(\hat{i}-2 \hat{j}+3 \hat{k}) \cdot(\hat{i}+\hat{j}+\hat{k})=2
$$ ........(i)

Given: $\vec{a}+(\vec{b} \times \vec{c})=0$

$$
\Rightarrow \vec{a} \cdot \vec{b}=0
$$ ........(ii)

Equation (i) and equation (ii) are contradicting.

</details>

---

### Q168. (JEE MAIN 2022 · medium)

If $$\overrightarrow a  = 2\widehat i + \widehat j + 3\widehat k$$, $$\overrightarrow b  = 3\widehat i + 3\widehat j + \widehat k$$ and $$\overrightarrow c  = {c_1}\widehat i + {c_2}\widehat j + {c_3}\widehat k$$ are coplanar vectors and $$\overrightarrow a \,.\,\overrightarrow c  = 5$$, $$\overrightarrow b  \bot \overrightarrow c $$, then $$122({c_1} + {c_2} + {c_3})$$ is equal to ___________.


**Answer:** 150

<details><summary>Solution</summary>

$$2{C_1} + {C_2} + 3{C_3} = 5$$ ...... (i)

$$3{C_1} + 3{C_2} + {C_3} = 0$$ ...... (ii)

$$\left[ {\overrightarrow a \overrightarrow b \overrightarrow c } \right] = \left| {\matrix{
   2 & 1 & 3  \cr 
   3 & 3 & 1  \cr 
   {{C_1}} & {{C_2}} & {{C_3}}  \cr 

 } } \right|$$

$$ = 2(3{C_3} - {C_2}) - 1(3{C_3} - {C_1}) + 3(3{C_2} - 3{C_1})$$

$$ = 3{C_3} + 7{C_2} - 8{C_1}$$

$$ \Rightarrow 8{C_1} - 7{C_2} - 3{C_3} = 0$$ ...... (iii)

$${C_1} = {{10} \over {122}},{C_2} = {{ - 85} \over {122}},{C_3} = {{225} \over {122}}$$

So $$122({C_1} + {C_2} + {C_3}) = 150$$

</details>

---

### Q169. (JEE MAIN 2022 · hard)

Let $$\overrightarrow b  = \widehat i + \widehat j + \lambda \widehat k$$, $$\lambda$$ $$\in$$ R. If $$\overrightarrow a $$ is a vector such that $$\overrightarrow a  \times \overrightarrow b  = 13\widehat i - \widehat j - 4\widehat k$$ and $$\overrightarrow a \,.\,\overrightarrow b  + 21 = 0$$, then $$\left( {\overrightarrow b  - \overrightarrow a } \right).\,\left( {\widehat k - \widehat j} \right) + \left( {\overrightarrow b  + \overrightarrow a } \right).\,\left( {\widehat i - \widehat k} \right)$$ is equal to _____________.


**Answer:** 14

<details><summary>Solution</summary>

Let $$\overrightarrow a  = x\widehat i = y\widehat j + z\widehat k$$

So, $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   x & y & z  \cr 
   1 & 1 & \lambda   \cr 

 } } \right| = \widehat i(\lambda y - z) + \widehat j(z - \lambda x) + \widehat k(x - y)$$

$$ \Rightarrow \lambda y - z = 13,\,z - \lambda x =  - 1,\,x - y =  - 4$$

and $$x + y + \lambda z =  - 21$$

$$\Rightarrow$$ Clearly, $$\lambda  = 3$$, $$x =  - 2$$, $$y = 2$$ and $$z =  - 7$$

So, $$\overrightarrow b  - \overrightarrow a  = 3\widehat i - \widehat j + 10\widehat k$$

and $$\overrightarrow b  + \overrightarrow a  =  - \widehat i + 3\widehat j - 4\widehat k$$

$$ \Rightarrow \left( {\overrightarrow b  - \overrightarrow a } \right)\,.\,\left( {\widehat k - \widehat j} \right) + \left( {\overrightarrow b  + \overrightarrow a } \right)\,.\,\left( {\widehat i - \widehat k} \right) = 11 + 3 = 14$$

</details>

---

### Q170. (JEE MAIN 2022 · medium)

Let $$\theta$$ be the angle between the vectors $$\overrightarrow a $$ and $$\overrightarrow b $$, where $$|\overrightarrow a | = 4,$$ $$|\overrightarrow b | = 3$$ and $$\theta  \in \left( {{\pi  \over 4},{\pi  \over 3}} \right)$$. Then $${\left| {\left( {\overrightarrow a  - \overrightarrow b } \right) \times \left( {\overrightarrow a  + \overrightarrow b } \right)} \right|^2} + 4{\left( {\overrightarrow a \,.\,\overrightarrow b } \right)^2}$$ is equal to __________.


**Answer:** 576

<details><summary>Solution</summary>

$${\left| {\left( {\overrightarrow a  - \overrightarrow b } \right) \times \left( {\overrightarrow a  + \overrightarrow b } \right)} \right|^2} + 4{\left( {\overrightarrow a \,.\,\overrightarrow b } \right)^2}$$

$$ \Rightarrow {\left| {\overrightarrow a  \times \overrightarrow a  + \overrightarrow a  \times \overrightarrow b  - \overrightarrow b  \times \overrightarrow a  - \overrightarrow b  \times \overrightarrow b } \right|^2} + 4{\left( {\overrightarrow a \,.\,\overrightarrow b } \right)^2}$$

$$ \Rightarrow {\left| {2\left( {\overrightarrow a  \times \overrightarrow b } \right)} \right|^2} + 4{\left( {\overrightarrow a \,.\,\overrightarrow b } \right)^2}$$

$$ \Rightarrow 4{\left( {\overrightarrow a  \times \overrightarrow b } \right)^2} + {\left( {\overrightarrow a \,.\,\overrightarrow b } \right)^2}$$

$$ \Rightarrow 4{\left| {\overrightarrow a } \right|^2}{\left| {\overrightarrow b } \right|^2} = 4\,.\,16\,.\,9 = 576$$

</details>

---

### Q171. (JEE ADVANCED 2022 · hard)

Let $\hat{\imath}, \hat{\jmath}$ and $\hat{k}$ be the unit vectors along the three positive coordinate axes. Let

$$
\begin{aligned}
& \vec{a}=3 \hat{\imath}+\hat{\jmath}-\hat{k} \text {, } \\
& \vec{b}=\hat{\imath}+b_{2} \hat{\jmath}+b_{3} \hat{k}, \quad b_{2}, b_{3} \in \mathbb{R} \text {, } \\
& \vec{c}=c_{1} \hat{\imath}+c_{2} \hat{\jmath}+c_{3} \hat{k}, \quad c_{1}, c_{2}, c_{3} \in \mathbb{R}
\end{aligned}
$$

be three vectors such that $b_{2} b_{3}>0, \vec{a} \cdot \vec{b}=0$ and

$$
\left(\begin{array}{ccc}
0 & -c_{3} & c_{2} \\
c_{3} & 0 & -c_{1} \\
-c_{2} & c_{1} & 0
\end{array}\right)\left(\begin{array}{l}
1 \\
b_{2} \\
b_{3}
\end{array}\right)=\left(\begin{array}{r}
3-c_{1} \\
1-c_{2} \\
-1-c_{3}
\end{array}\right) .
$$

Then, which of the following is/are TRUE?

A. $\vec{a} \cdot \vec{c}=0$
B. $\vec{b} \cdot \vec{c}=0$
C. $|\vec{b}|>\sqrt{10}$
D. $|\vec{c}| \leq \sqrt{11}$

**Answer:** B

<details><summary>Solution</summary>

Given,

$$\left[ {\matrix{
   0 & { - {c_3}} & {{c_2}}  \cr 
   {{c_3}} & 0 & { - {c_1}}  \cr 
   { - {c_2}} & {{c_1}} & 0  \cr 

 } } \right]\left[ {\matrix{
   1  \cr 
   {{b_2}}  \cr 
   {{b_3}}  \cr 

 } } \right] = \left[ {\matrix{
   {3 - {c_1}}  \cr 
   {1 - {c_2}}  \cr 
   { - 1 - {c_3}}  \cr 

 } } \right]$$

$$\therefore$$ $$ - {b_2}{c_3} + {b_3}{c_2} = 3 - {c_1}$$ ..... (1)

$${c_3} - {b_3}{c_1} = 1 - {c_2}$$ ...... (2)

$$ - {c_2} + {b_2}{c_1} =  - 1 - {c_3}$$ ..... (3)

Adding (1), (2) and (3), we get

$$({b_2} - {b_3}){c_1} + ({b_3} - 1){c_2} + (1 - {b_2}){c_3}$$

$$ = 3 - ({c_1} + {c_2} + {c_3})$$

$$ \Rightarrow ({c_2}{b_3} - {c_3}{b_2}) - ({c_1}{b_3} - {c_3}) + ({c_1}{b_2} - {c_2})$$

$$ = 3 - ({c_1} + {c_2} + {c_3})$$ ..... (4)

Also given,

$$\overrightarrow a  = 3\widehat i + \widehat j - \widehat k$$

$$\overrightarrow b  = \widehat i + {b_2}\widehat j + {b_3}\widehat k$$

$$\overrightarrow c  = {c_1}\widehat i + {c_2}\widehat j + {c_3}\widehat k$$

Now,

$$\overrightarrow c  \times \overrightarrow b $$

$$ = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   {{c_1}} & {{c_2}} & {{c_3}}  \cr 
   1 & {{b_2}} & {{b_3}}  \cr 

 } } \right|$$

$$ = ({c_2}{b_3} - {c_3}{b_2})\widehat i - \widehat j({c_1}{b_3} - {c_3}) + \widehat k({c_1}{b_2} - {c_2})$$

And

$$\overrightarrow a  - \overrightarrow c  = (3 - {c_1})\widehat i + (1 - {c_2})\widehat j + ( - 1 - {c_3})\widehat k$$

Comparing value of $$\overrightarrow c  \times \overrightarrow b $$ and $$\overrightarrow a  - \overrightarrow c $$ with equation (4), we get

$$\overrightarrow c  \times \overrightarrow b  = \overrightarrow a  - \overrightarrow c $$ ..... (5)

Multiplying both side with $$\overrightarrow b $$, we get

$$\overrightarrow b \,.\,(\overrightarrow c  \times \overrightarrow b ) = \overrightarrow a \,.\,\overrightarrow b  - \overrightarrow b \,.\,\overrightarrow c $$

$$ \Rightarrow 0 = 0 - \overrightarrow b \,.\,\overrightarrow c $$ [Given $$\overrightarrow a \,.\,\overrightarrow b  = 0$$]

$$ \Rightarrow \overrightarrow b \,.\,\overrightarrow c  = 0$$

$$\therefore$$ (B) is correct.

Now multiplying both side of equation (5) with $$\overrightarrow c $$, we get

$$\overrightarrow c \,.\,(\overrightarrow c  \times \overrightarrow b ) = \overrightarrow a \,.\,\overrightarrow c  - |\overrightarrow c {|^2}$$

$$ \Rightarrow 0 = \overrightarrow a \,.\,\overrightarrow c  - |\overrightarrow c {|^2}$$

$$ \Rightarrow \overrightarrow a \,.\,\overrightarrow c  = |\overrightarrow c {|^2}$$

Now given $$\overrightarrow c  = {c_1}\widehat i + {c_2}\widehat j + {c_3}\widehat k$$

$$\therefore$$ $$|\overrightarrow c {|^2} = \sqrt {c_1^2 + c_2^2 + c_3^2} $$

$$ \Rightarrow |\overrightarrow c {|^2} = c_1^2 + c_2^2 + c_3^2$$

$$\therefore$$ $$|\overrightarrow c {|^2} = 0$$ when $${c_1} = 0$$, $${c_2} = 0$$ and $${c_3} = 0$$

Now if we put $${c_1} = {c_2} = {c_3} = 0$$ in matrix we get,

$$\left[ {\matrix{
   0 & 0 & 0  \cr 
   0 & 0 & 0  \cr 
   0 & 0 & 0  \cr 

 } } \right]\left[ {\matrix{
   1  \cr 
   {{b_2}}  \cr 
   {{b_3}}  \cr 

 } } \right] = \left[ {\matrix{
   {3 - {c_1}}  \cr 
   {1 - {c_2}}  \cr 
   { - 1 - {c_3}}  \cr 

 } } \right]$$

$$ \Rightarrow \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right] = \left[ {\matrix{
   3  \cr 
   1  \cr 
   { - 1}  \cr 

 } } \right]$$

$$\therefore$$ Matrix does not satisfy the value of $${c_1} = {c_2} = {c_3} = 0$$.

$$\therefore$$ $${c_1},{c_2},{c_3}$$ can't be zero.

$$\therefore$$ $$|\overrightarrow c {|^2} \ne 0$$

$$ \Rightarrow \overrightarrow a \,.\,\overrightarrow c  \ne 0$$

$$\therefore$$ Option (A) is wrong.

As $$\overrightarrow a \,.\,\overrightarrow c  = |\overrightarrow c {|^2}$$

$$ \Rightarrow |\overrightarrow a ||\overrightarrow c |\cos \theta  = |\overrightarrow c {|^2}$$ [$$\theta$$ = angle between $$\overrightarrow a $$ and $$\overrightarrow c $$]

$$ \Rightarrow |\overrightarrow a |\cos \theta  = |\overrightarrow c |$$

$$ \Rightarrow (\sqrt {9 + 1 + 1} )\cos \theta  = |\overrightarrow c |$$

$$ \Rightarrow |\overrightarrow c | = \sqrt {11} \cos \theta $$

$$ \Rightarrow |\overrightarrow c | \le \sqrt {11} $$ [as $$ - 1 \le \cos \theta  \le 1$$]

$$\therefore$$ Option (D) is correct.

Given, $$\overrightarrow a \,.\,\overrightarrow b  = 0$$

$$ \Rightarrow (3\widehat i + \widehat j - \widehat k)\,.\,(\widehat i + {b_2}\widehat j + {b_3}\widehat k) = 0$$

$$ \Rightarrow 3 + {b_2} - {b_3} = 0$$

$$ \Rightarrow {b_3} = 3 + {b_2}$$

Now,

$$\overrightarrow b  = \widehat i + {b_2}\widehat j + {b_3}\widehat k$$

$$ \Rightarrow |\overrightarrow b | = \sqrt {1 + b_2^2 + b_3^2} $$

$$ \Rightarrow |\overrightarrow b {|^2} = 1 + b_2^2 + {(3 + {b_2})^2}$$

$$ \Rightarrow |\overrightarrow b {|^2} = 1 + b_2^2 + 9 + 6{b_2} + b_2^2$$

$$ \Rightarrow |\overrightarrow b {|^2} = 10 + 6{b_2} + 2b_2^2$$

$$ \Rightarrow |\overrightarrow b {|^2} = 10 + 2{b_2}(3 + {b_2})$$

$$ \Rightarrow |\overrightarrow b {|^2} = 10 + 2{b_2}{b_3}$$

$$ \Rightarrow |\overrightarrow b {|^2} > 10$$ [as $${b_2}{b_3} > 0$$ then $$2{b_2}{b_3} > 0$$]

$$ \Rightarrow |\overrightarrow b | > \sqrt {10} $$

$$\therefore$$ Option (C) is correct.

</details>

---

### Q172. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a ,\overrightarrow b ,\overrightarrow c $$ three vectors mutually perpendicular to each other and have same magnitude. If a vector $${ \overrightarrow r  } $$ satisfies.
  

$$\overrightarrow a  \times \{ (\overrightarrow r  - \overrightarrow b ) \times \overrightarrow a \}  + \overrightarrow b  \times \{ (\overrightarrow r  - \overrightarrow c ) \times \overrightarrow b \}  + \overrightarrow c  \times \{ (\overrightarrow r  - \overrightarrow a ) \times \overrightarrow c \}  = \overrightarrow 0 $$, then $$\overrightarrow r $$ is equal to :

A. $${1 \over 3}(\overrightarrow a  + \overrightarrow b  + \overrightarrow c )$$
B. $${1 \over 3}(2\overrightarrow a  + \overrightarrow b  - \overrightarrow c )$$
C. $${1 \over 2}(\overrightarrow a  + \overrightarrow b  + \overrightarrow c )$$
D. $${1 \over 2}(\overrightarrow a  + \overrightarrow b  + 2\overrightarrow c )$$

**Answer:** C

<details><summary>Solution</summary>

Suppose $$\overrightarrow r  = x\overrightarrow a  + y\overrightarrow b  + 2\overrightarrow c $$

and $$\left| {\overrightarrow a } \right| = \left| {\overrightarrow b } \right| = \left| {\overrightarrow c } \right| = k$$

$$\overrightarrow a  \times \{ (\overrightarrow r  - \overrightarrow b ) \times \overrightarrow a \}  + \overrightarrow b  \times \{ (\overrightarrow r  - \overrightarrow c ) \times \overrightarrow b \}  + \overrightarrow c  \times \{ (\overrightarrow r  - \overrightarrow a ) \times \overrightarrow c \}  = \overrightarrow 0 $$

$$ \Rightarrow {k^2}(\overrightarrow r  - \overrightarrow b ) - {k^2}x\overrightarrow a  + {k^2}(\overrightarrow r  - \overrightarrow c ) - {k^2}y\overrightarrow b  + {k^2}(\overrightarrow r  - \overrightarrow a ) - {k^2}z\overrightarrow c  = \overrightarrow 0 $$

$$ \Rightarrow 3\overrightarrow r -(\overrightarrow a  + \overrightarrow b  + \overrightarrow c ) - \overrightarrow r  = \overrightarrow 0 $$

$$ \Rightarrow \overrightarrow r  = {{\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \over 2}$$

</details>

---

### Q173. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a $$ and $$\overrightarrow b $$ be two vectors 
such that $$\left| {2\overrightarrow a  + 3\overrightarrow b } \right| = \left| {3\overrightarrow a  + \overrightarrow b } \right|$$ and the angle between $$\overrightarrow a $$ and $$\overrightarrow b $$ is 60$$^\circ$$. If $${1 \over 8}\overrightarrow a $$ is a unit vector, then $$\left| {\overrightarrow b } \right|$$ is equal to :

A. 4
B. 6
C. 5
D. 8

**Answer:** C

<details><summary>Solution</summary>

$${\left| {3\overrightarrow a  + \overrightarrow b } \right|^2} = {\left| {2\overrightarrow a  + 3\overrightarrow b } \right|^2}$$

$$\left( {3\overrightarrow a  + \overrightarrow b } \right).\left( {3\overrightarrow a  + \overrightarrow b } \right) = \left( {2\overrightarrow a  + 3\overrightarrow b } \right).\left( {2\overrightarrow a  + 3\overrightarrow b } \right)$$

$$9\overrightarrow a .\,\overrightarrow a  + 6\overrightarrow a \,.\,\overrightarrow b  + \overrightarrow b \,.\,\overrightarrow b  = 4\overrightarrow a \,.\,\overrightarrow a  + 12\overrightarrow a \,.\,\overrightarrow b  + 9\overrightarrow b \,.\,\overrightarrow b $$

$$5{\left| {\overrightarrow a } \right|^2} - 6\overrightarrow a \,.\,\overrightarrow b  = 8{\left| {\overrightarrow b } \right|^2}$$

$$5{(8)^2} - 6.8\,.\,\left| {\overrightarrow b } \right|\cos 60^\circ  = 8{\left| {\overrightarrow b } \right|^2}$$ $$\because$$ $$\left( \matrix{
  {1 \over 8}\left| {\overrightarrow a } \right| = 1 \hfill \cr 
   \Rightarrow \left| {\overrightarrow a } \right| = 8 \hfill \cr}  \right)$$

$$40 - 3\left| {\overrightarrow b } \right| = {\left| {\overrightarrow b } \right|^2}$$

$$ \Rightarrow {\left| {\overrightarrow b } \right|^2} + 3\left| {\overrightarrow b } \right| - 40 = 0$$

$$\left| {\overrightarrow b } \right| =  - 8$$, $$\left| {\overrightarrow b } \right| = 5$$

(rejected)

</details>

---

### Q174. (JEE MAIN 2021 · medium)

A hall has a square floor of dimension 10 m $$\times$$ 10 m (see the figure) and vertical walls. If the angle GPH between the diagonals AG and BH is $${\cos ^{ - 1}}{1 \over 5}$$, then the height of the hall (in meters) is :

![](https://imagex.cdn.examgoal.net/1kteo9p5k/9a3cac5b-48b5-4321-b0ee-6d60dde3f1ac/fc35e180-1261-11ec-a4fb-5347f21481c0/file-1kteo9p5l.jpeg)

A. 5
B. 2$$\sqrt {10} $$
C. 5$$\sqrt {3} $$
D. 5$$\sqrt {2} $$

**Answer:** D

<details><summary>Solution</summary>

$$A(\widehat j)\,.\,B(10\widehat i)$$

$$H(h\widehat j + 10\widehat k)$$

$$G(10\widehat i + h\widehat j + 10\widehat k)$$

$$\overrightarrow {AG}  = 10\widehat i + h\widehat j + 10\widehat k$$

$$\overrightarrow {BH}  =  - 10\widehat i + h\widehat j + 10\widehat k$$

$$\cos \theta  = {{\overrightarrow {AG} \overrightarrow {BH} } \over {\left| {\overrightarrow {AG} } \right|\left| {\overrightarrow {BH} } \right|}}$$

$${1 \over 5} = {{{h^2}} \over {{h^2} + 200}}$$

$$4{h^2} = 200 \Rightarrow h = 5\sqrt 2 $$

</details>

---

### Q175. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a  = \widehat i + \widehat j + \widehat k$$ and $$\overrightarrow b  = \widehat j - \widehat k$$. If $$\overrightarrow c $$ is a vector such that $$\overrightarrow a  \times \overrightarrow c  = \overrightarrow b $$ and $$\overrightarrow a .\overrightarrow c  = 3$$, then $$\overrightarrow a .(\overrightarrow b  \times \overrightarrow c )$$ is equal to :

A. $$-$$2
B. $$-$$6
C. 6
D. 2

**Answer:** A

<details><summary>Solution</summary>

$$\left| {\overrightarrow a } \right| = \sqrt 3 $$; $$\overrightarrow a .\overrightarrow c  = 3$$; $$\overrightarrow a  \times \overrightarrow b  =  - 2\widehat i + \widehat j + \widehat k$$, $$\overrightarrow a  \times \overrightarrow c  = \overrightarrow b $$

Cross with $$\overrightarrow a $$,

$$\overrightarrow a  \times (\overrightarrow a  \times \overrightarrow c ) = \overrightarrow a  \times \overrightarrow b $$

$$ \Rightarrow (\overrightarrow a .\overrightarrow c )\overrightarrow a  - {a^2}\overrightarrow c  = \overrightarrow a  \times \overrightarrow b $$

$$ \Rightarrow 3\overrightarrow a  - 3\overrightarrow c  =  - 2\widehat i + \widehat j + \widehat k$$

$$ \Rightarrow 3\widehat i + 3\widehat j + 3\widehat k - 3\overrightarrow c  =  - 2\widehat i + \widehat j + \widehat k$$

$$ \Rightarrow \overrightarrow c  = {{5\widehat i} \over 3} + {{2\widehat j} \over 3} + {{2\widehat k} \over 3}$$

$$\therefore$$ $$\overrightarrow a .(\overrightarrow b  \times \overrightarrow c ) = (\overrightarrow a  \times \overrightarrow b ).\overrightarrow c  = {{ - 10} \over 3} + {2 \over 3} + {2 \over 3} =  - 2$$

</details>

---

### Q176. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a $$, $$\overrightarrow b $$ and $$\overrightarrow c $$ be three vectors such that $$\overrightarrow a $$ = $$\overrightarrow b $$ $$\times$$ ($$\overrightarrow b $$ $$\times$$ $$\overrightarrow c $$). If magnitudes of the vectors $$\overrightarrow a $$, $$\overrightarrow b $$ and $$\overrightarrow c $$ are $$\sqrt 2 $$, 1 and 2 respectively and the angle between $$\overrightarrow b $$ and $$\overrightarrow c $$ is $$\theta \left( {0 < \theta  < {\pi  \over 2}} \right)$$, then the value of 1 + tan$$\theta$$ is equal to :

A. $$\sqrt 3  + 1$$
B. 2
C. 1
D. $${{\sqrt 3  + 1} \over {\sqrt 3 }}$$

**Answer:** B

<details><summary>Solution</summary>

$$\overrightarrow a  = \left( {\overrightarrow b .\,\overrightarrow c } \right)\overrightarrow b  - \left( {\overrightarrow b \,.\,\overrightarrow b } \right)\overrightarrow c $$

$$ = 1.2\cos \theta \overrightarrow b  - \overrightarrow c $$

$$ \Rightarrow \overrightarrow a  = 2\cos \theta \overrightarrow b  - \overrightarrow c $$

$${\left| {\overrightarrow a } \right|^2} = {(2\cos \theta )^2} + {2^2} - 2.2\cos \theta \overrightarrow b \,.\,\overrightarrow c $$

$$ \Rightarrow 2 = 4{\cos ^2}\theta  + 4 - 4\cos \theta .2\cos \theta $$

$$ \Rightarrow  - 2 =  - 4{\cos ^2}\theta $$

$$ \Rightarrow {\cos ^2}\theta  = {1 \over 2}$$

$$ \Rightarrow {\sec ^2}\theta  = 2$$

$$ \Rightarrow {\tan ^2}\theta  = 1$$

$$ \Rightarrow \theta  = {\pi  \over 4}$$

$$ \therefore $$ $$1 + \tan \theta  = 2$$

</details>

---

### Q177. (JEE MAIN 2021 · hard)

Let $$\overrightarrow a  = \widehat i + \widehat j + 2\widehat k$$ and $$\overrightarrow b  =  - \widehat i + 2\widehat j + 3\widehat k$$. Then the vector product $$\left( {\overrightarrow a  + \overrightarrow b } \right) \times \left( {\left( {\overrightarrow a  \times \left( {\left( {\overrightarrow a  - \overrightarrow b } \right) \times \overrightarrow b } \right)} \right) \times \overrightarrow b } \right)$$ is equal to :

A. $$5(34\widehat i - 5\widehat j + 3\widehat k)$$
B. $$7(34\widehat i - 5\widehat j + 3\widehat k)$$
C. $$7(30\widehat i - 5\widehat j + 7\widehat k)$$
D. $$5(30\widehat i - 5\widehat j + 7\widehat k)$$

**Answer:** B

<details><summary>Solution</summary>

$$\overrightarrow a  = \widehat i + \widehat j + 2\widehat k$$

$$\overrightarrow b  =  - \widehat i + 2\widehat j + 3\widehat k$$

$$\overrightarrow a  + \overrightarrow b  = 3\widehat j + 5\widehat k;\overrightarrow a.\overrightarrow b  =  - 1 + 2 + 6 = 7$$

$$\left( {\left( {\overrightarrow a  \times \left( {\left( {\overrightarrow a  - \overrightarrow b } \right) \times \overrightarrow b } \right)} \right) \times \overrightarrow b } \right)$$

$$\left( {\left( {\overrightarrow a  \times \left( {\overrightarrow a  \times \overrightarrow b  - \overrightarrow b  \times \overrightarrow b } \right)} \right) \times \overrightarrow b } \right)$$

$$\left( {\overrightarrow a  \times \left( {\overrightarrow a  \times \overrightarrow b  - 0} \right)} \right) \times \overrightarrow b $$

$$\left( {\overrightarrow a  \times \left( {\overrightarrow a  \times \overrightarrow b } \right)} \right) \times \overrightarrow b $$

$$\left( {\left( {\overrightarrow a .\overrightarrow b } \right)\overrightarrow a  - \left( {\overrightarrow a .\overrightarrow a } \right)\overrightarrow b } \right) \times \overrightarrow b $$

$$\left( {\overrightarrow a .\overrightarrow b } \right)\overrightarrow a  \times \overrightarrow b  - \left( {\overrightarrow a .\overrightarrow a } \right)\left( {\overrightarrow b  \times \overrightarrow b } \right)$$

$$\left( {\overrightarrow a .\overrightarrow b } \right)\left( {\overrightarrow a  \times \overrightarrow b } \right)$$

$$\overrightarrow a  \times \overrightarrow b  = \left| {\matrix{
   i & j & k  \cr 
   1 & 1 & 2  \cr 
   { - 1} & 2 & 3  \cr 

 } } \right| =  - \widehat i - 5\widehat j + 3\widehat k$$

$$\therefore$$ $$7\left( { - \widehat i - 5\widehat j + 3\widehat k} \right)$$

$$\left( {\overrightarrow a  + \overrightarrow b } \right) \times \left( {7\left( { - \widehat i - 5\widehat j + 3\widehat k} \right)} \right)$$

$$7\left( {0\widehat i + 3\widehat j + 5\widehat k} \right) \times \left( { - \widehat i - 5\widehat j + 3\widehat k} \right)$$

$$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   0 & 3 & 5  \cr 
   { - 1} & { - 5} & 3  \cr 

 } } \right|$$

$$ \Rightarrow 34\widehat i - (5)\widehat j + (3\widehat k)$$

$$ \Rightarrow 34\widehat i - 5\widehat j + 3\widehat k$$

$$\therefore$$ 
$$7\left( {0\widehat i + 3\widehat j + 5\widehat k} \right) \times \left( { - \widehat i - 5\widehat j + 3\widehat k} \right)$$

= $$7(34\widehat i - 5\widehat j + 3\widehat k)$$

</details>

---

### Q178. (JEE MAIN 2021 · medium)

Let a, b and c be distinct positive numbers. If the vectors $$a\widehat i + a\widehat j + c\widehat k,\widehat i+\widehat k$$ and $$c\widehat i + c\widehat j + b\widehat k$$ are co-planar, then c is equal to :

A. $${2 \over {{1 \over a} + {1 \over b}}}$$
B. $${{a + b} \over 2}$$
C. $${1 \over a} + {1 \over b}$$
D. $$\sqrt {ab} $$

**Answer:** D

<details><summary>Solution</summary>

Because vectors are coplanar

Hence, $$\left| {\matrix{
   a & a & c  \cr 
   1 & 0 & 1  \cr 
   c & c & b  \cr 

 } } \right| = 0$$

$$ \Rightarrow {c^2} = ab \Rightarrow c = \sqrt {ab} $$

</details>

---

### Q179. (JEE MAIN 2021 · medium)

If $$\left| {\overrightarrow a } \right| = 2,\left| {\overrightarrow b } \right| = 5$$ and $$\left| {\overrightarrow a  \times \overrightarrow b } \right|$$ = 8, then $$\left| {\overrightarrow a .\,\overrightarrow b } \right|$$ is equal to :

A. 6
B. 4
C. 3
D. 5

**Answer:** A

<details><summary>Solution</summary>

$$\left| {\overrightarrow a } \right| = 2,\left| {\overrightarrow b } \right| = 5$$

$$\left| {\overrightarrow a  \times \overrightarrow b } \right| = \left| {\overrightarrow a } \right|\left| {\overrightarrow b } \right|\sin \theta  =  \pm 8$$

$$\sin \theta  =  \pm \,{4 \over 5}$$

$$\therefore$$ $$\overrightarrow a .\,\overrightarrow b  = \left| {\overrightarrow a } \right|\left| {\overrightarrow b } \right|\cos \theta $$

$$ = 10.\left( { \pm \,{3 \over 5}} \right) =  \pm 6$$

$$\left| {\overrightarrow a .\,\overrightarrow b } \right| = 6$$

</details>

---

### Q180. (JEE MAIN 2021 · medium)

Let the vectors

$$(2 + a + b)\widehat i + (a + 2b + c)\widehat j - (b + c)\widehat k,(1 + b)\widehat i + 2b\widehat j - b\widehat k$$ and $$(2 + b)\widehat i + 2b\widehat j + (1 - b)\widehat k$$, $$a,b,c, \in R$$

 be co-planar. Then which of the following is true?

A. 2b = a + c
B. 3c = a + b
C. a = b + 2c
D. 2a = b + c

**Answer:** A

<details><summary>Solution</summary>

If the vectors are co-planar,

$$\left| {\matrix{
   {a + b + 2} & {a + 2b + c} & { - b - c}  \cr 
   {b + 1} & {2b} & { - b}  \cr 
   {b + 2} & {2b} & {1 - b}  \cr 

 } } \right| = 0$$

Now, $${R_3} \to {R_3} - {R_2},{R_1} \to {R_1} - {R_2}$$

So, $$\left| {\matrix{
   {a + 1} & {a + c} & { - c}  \cr 
   {b + 1} & {2b} & { - b}  \cr 
   1 & 0 & 1  \cr 

 } } \right| = 0$$

$$ = (a + 1)2b - (a + c)(2b + 1) - c( - 2b)$$

$$ = 2ab + 2b - 2ab - a - 2bc - c + 2bc$$

$$ = 2b - a - c = 0$$

</details>

---

### Q181. (JEE MAIN 2021 · medium)

Let a vector $${\overrightarrow a }$$ be coplanar with vectors $$\overrightarrow b  = 2\widehat i + \widehat j + \widehat k$$ and $$\overrightarrow c  = \widehat i - \widehat j + \widehat k$$. If $${\overrightarrow a}$$ is perpendicular to $$\overrightarrow d  = 3\widehat i + 2\widehat j + 6\widehat k$$, and $$\left| {\overrightarrow a } \right| = \sqrt {10} $$. Then a possible value of $$[\matrix{
   {\overrightarrow a } & {\overrightarrow b } & {\overrightarrow c }  \cr 

 } ] + [\matrix{
   {\overrightarrow a } & {\overrightarrow b } & {\overrightarrow d }  \cr 

 } ] + [\matrix{
   {\overrightarrow a } & {\overrightarrow c } & {\overrightarrow d }  \cr 

 } ]$$ is equal to :

A. $$-$$42
B. $$-$$40
C. $$-$$29
D. $$-$$38

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow a  = \lambda \overrightarrow b  + \mu \overrightarrow c  = \widehat i(2\lambda  + \mu ) + \widehat j(\lambda  - \mu ) + \widehat k(\lambda  + \mu )$$

$$\overrightarrow a \,.\,\overrightarrow d  = 0 = 3(2\lambda  + \mu ) + 2(\lambda  - \mu ) + 6(\lambda  + \mu )$$

$$ \Rightarrow 14\lambda  + 7\mu  = 0 \Rightarrow \mu  =  - 2\lambda $$

$$ \Rightarrow \overrightarrow a  = (0)\widehat i - 3\lambda \widehat j + ( - \lambda )\widehat k$$

$$ \Rightarrow \left| {\overrightarrow a } \right| = \sqrt {10} \left| \lambda  \right| = \sqrt {10}  \Rightarrow \left| \lambda  \right| = 1$$

$$\lambda  = 1$$ or $$ - 1$$

$$[\overrightarrow a \overrightarrow b \overrightarrow c ]$$ = 0

$$[\overrightarrow a \overrightarrow b \overrightarrow c ] + [\overrightarrow a \overrightarrow b \overrightarrow d ] + [\overrightarrow a \overrightarrow c \overrightarrow d ] = [\overrightarrow a \overrightarrow b  + \overrightarrow c \overrightarrow d ]$$

$$ = \left| {\matrix{
   0 & { - 3\lambda } & \lambda   \cr 
   3 & 0 & 2  \cr 
   3 & 2 & 6  \cr 

 } } \right|$$

$$ = 3\lambda (12) + \lambda (6) = 42\lambda  =  - 42$$

</details>

---

### Q182. (JEE MAIN 2021 · medium)

Let three vectors $$\overrightarrow a $$, $$\overrightarrow b $$ and $$\overrightarrow c $$ be such that $$\overrightarrow a  \times \overrightarrow b  = \overrightarrow c $$, $$\overrightarrow b  \times \overrightarrow c  = \overrightarrow a $$ and $$\left| {\overrightarrow a } \right| = 2$$. Then which one of the following is not true?

A. $$\overrightarrow a  \times \left( {(\overrightarrow b  + \overrightarrow c ) \times (\overrightarrow b  \times \overrightarrow c )} \right) = \overrightarrow 0 $$
B. Projection of $$\overrightarrow a $$ on $$(\overrightarrow b  \times \overrightarrow c )$$ is 2
C. $$\left[ {\matrix{
   {\overrightarrow a } & {\overrightarrow b } & {\overrightarrow c }  \cr 

 } } \right] + \left[ {\matrix{
   {\overrightarrow c } & {\overrightarrow a } & {\overrightarrow b }  \cr 

 } } \right] = 8$$
D. $${\left| {3\overrightarrow a  + \overrightarrow b  - 2\overrightarrow c } \right|^2} = 51$$

**Answer:** D

<details><summary>Solution</summary>

(1) $$\overrightarrow a  \times \left( {(\overrightarrow b  + \overrightarrow c ) \times (\overrightarrow b  \times \overrightarrow c )} \right)$$

$$ = \overrightarrow a ( - \overrightarrow b  \times \overrightarrow c  + \overrightarrow c  \times \overrightarrow b ) =  - 2\left( {\overrightarrow a  \times (\overrightarrow b  \times \overrightarrow c )} \right)$$

$$ =  - 2(\overrightarrow a  \times \overrightarrow a ) = \overrightarrow 0 $$

(2) Projection of $$\overrightarrow a $$ on $$\overrightarrow b  \times \overrightarrow c $$

$$ = {{\overrightarrow a \,.\,(\overrightarrow b  \times \overrightarrow c )} \over {\left| {\overrightarrow b  \times \overrightarrow c } \right|}} = {{\overrightarrow a .\overrightarrow a } \over {\left| {\overrightarrow a } \right|}} = \left| {\overrightarrow a } \right| = 2$$

(3) $$\left[ {\overrightarrow a \overrightarrow b \overrightarrow c } \right] + \left[ {\overrightarrow c \overrightarrow a \overrightarrow b } \right] = 2\left[ {\overrightarrow a \overrightarrow b \overrightarrow c } \right] = 2\overrightarrow a .(\overrightarrow b  \times \overrightarrow c )$$

$$ = 2\overrightarrow a .\overrightarrow a  = 2{\left| {\overrightarrow a } \right|^2} = 8$$

(4) $$\overrightarrow a  \times \overrightarrow b  = \overrightarrow c $$ and $$\overrightarrow b  \times \overrightarrow c  = \overrightarrow a $$

$$ \Rightarrow \overrightarrow a ,\overrightarrow b ,\overrightarrow c $$ are mutually $$ \bot $$ vectors.

$$\therefore$$ $$\left| {\overrightarrow a  \times \overrightarrow b } \right| = \left| {\overrightarrow c } \right| \Rightarrow \left| {\overrightarrow a } \right|\left| {\overrightarrow b } \right| = \left| {\overrightarrow c } \right| \Rightarrow \left| {\overrightarrow b } \right| = {{\left| {\overrightarrow c } \right|} \over 2}$$

Also, $$\left| {\overrightarrow b  \times \overrightarrow c } \right| = \left| {\overrightarrow a } \right| \Rightarrow \left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right| = 2 \Rightarrow \left| {\overrightarrow c } \right| = 2$$ & $$\left| {\overrightarrow b } \right| = 1$$

$${\left| {3\overrightarrow a  + \overrightarrow b  - 2\overrightarrow c } \right|^2} = (3\overrightarrow a  + \overrightarrow b  - 2\overrightarrow c ).(3\overrightarrow a  + \overrightarrow b  - 2\overrightarrow c )$$

$$ = 9{\left| {\overrightarrow a } \right|^2} + {\left| {\overrightarrow b } \right|^2} + 4{\left| {\overrightarrow c } \right|^2}$$

$$ = (9 \times 4) + 1 + (4 \times 4)$$

$$ = 36 + 1 + 16 = 53$$

</details>

---

### Q183. (JEE MAIN 2021 · medium)

In a triangle ABC, if $$\left| {\overrightarrow {BC} } \right| = 3$$, $$\left| {\overrightarrow {CA} } \right| = 5$$ and $$\left| {\overrightarrow {BA} } \right| = 7$$, then the projection of the vector $$\overrightarrow {BA} $$ on $$\overrightarrow {BC} $$ is equal to :

A. $${{19} \over 2}$$
B. $${{13} \over 2}$$
C. $${{11} \over 2}$$
D. $${{15} \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krsxov37/9aff01c3-3826-4c82-b047-706ebfa02335/5e6d9b30-f2a1-11eb-b1cc-219ac1e33016/file-1krsxov38.jpeg) 

Projection of $$\overrightarrow {BA} $$

on $${\overrightarrow {BC} }$$ is equal to 

$$ = \left| {\overrightarrow {BA} } \right|\cos \angle ABC$$

$$ = 7\left| {{{{7^2} + {3^2} - {5^2}} \over {2 \times 7 \times 3}}} \right| = {{11} \over 2}$$

</details>

---

### Q184. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a  = 2\widehat i + \widehat j - 2\widehat k$$ and $$\overrightarrow b  = \widehat i + \widehat j$$. If $$\overrightarrow c $$ is a vector such that $$\overrightarrow a .\,\overrightarrow c  = \left| {\overrightarrow c } \right|,\left| {\overrightarrow c  - \overrightarrow a } \right| = 2\sqrt 2 $$ and the angle between $$(\overrightarrow a  \times \overrightarrow b )$$ and $$\overrightarrow c $$ is $${\pi  \over 6}$$, then the value of $$\left| {\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \overrightarrow c } \right|$$ is :

A. $${2 \over 3}$$
B. 4
C. 3
D. $${3 \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

$$\left| {\overrightarrow a } \right| = 3 = a;\overrightarrow a \,.\,\overrightarrow c  = c$$

Now, $$\left| {\overrightarrow c  - \overrightarrow a } \right| = 2\sqrt 2 $$

$$ \Rightarrow {c^2} + {a^2} - 2\overrightarrow c \,.\,\overrightarrow a  = 8$$

$$ \Rightarrow {c^2} + 9 - 2(c) = 8$$

$$ \Rightarrow {c^2} - 2c + 1 = 0 \Rightarrow c = 1 = \left| {\overrightarrow c } \right|$$

Also, $$\overrightarrow a  \times \overrightarrow b  = 2\widehat i - 2\widehat j + \widehat k$$

Given, $$(\overrightarrow a  \times \overrightarrow b ) = \left| {\overrightarrow a  \times \overrightarrow b } \right|\left| {\overrightarrow c } \right|\sin {\pi  \over 6}$$

$$ = (3)(1)(1/2)$$

$$ = 3/2$$

</details>

---

### Q185. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a $$ and $$\overrightarrow b $$ be two non-zero vectors perpendicular to each other and $$|\overrightarrow a | = |\overrightarrow b |$$. If $$|\overrightarrow a  \times \overrightarrow b | = |\overrightarrow a |$$, then the angle between the vectors $$\left( {\overrightarrow a  + \overrightarrow b  + \left( {\overrightarrow a  \times \overrightarrow b } \right)} \right)$$ and $${\overrightarrow a }$$ is equal to :

A. $${\sin ^{ - 1}}\left( {{1 \over {\sqrt 6 }}} \right)$$
B. $${\cos ^{ - 1}}\left( {{1 \over {\sqrt 2 }}} \right)$$
C. $${\sin ^{ - 1}}\left( {{1 \over {\sqrt 3 }}} \right)$$
D. $${\cos ^{ - 1}}\left( {{1 \over {\sqrt 3 }}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$$\overrightarrow a $$ is perpendicular to $$\overrightarrow b $$

$$ \therefore $$ $$\overrightarrow a $$ . $$\overrightarrow b $$ = 0

Given, | $$\overrightarrow a $$ $$\times$$ $$\overrightarrow b $$ | = | $$\overrightarrow a $$ |

and | $$\overrightarrow a $$ | = | $$\overrightarrow b $$ |

$$ \therefore $$ | $$\overrightarrow a $$ $$\times$$ $$\overrightarrow b $$ | = | $$\overrightarrow a $$ | = | $$\overrightarrow b $$ | = k(assume)

Now, angle between $$\overrightarrow a $$ and ($$\overrightarrow a $$ + $$\overrightarrow b $$ + ($$\overrightarrow a $$ $$\times$$ $$\overrightarrow b $$))

$$\cos \theta  = {{\overrightarrow a ((\overrightarrow a  + \overrightarrow b  + (\overrightarrow a  \times \overrightarrow b ))} \over {|\overrightarrow a |.|\overrightarrow a  + \overrightarrow b  + (\overrightarrow a  \times \overrightarrow b )|}}$$

$$ = {{|\overrightarrow a {|^2} + \,\overrightarrow a .\,\overrightarrow b  + \overrightarrow a (\overrightarrow a  \times \overrightarrow b )} \over {|\overrightarrow a |.|\overrightarrow a  + \overrightarrow b  + (\overrightarrow a  \times \overrightarrow b )|}}$$

[Note $$\overrightarrow a .(\overrightarrow a  \times \overrightarrow b ) = [\overrightarrow a \overrightarrow a \overrightarrow b ] = 0$$]

$$ = {{|\overrightarrow a {|^2} + 0 + 0} \over {|\overrightarrow a |.|\overrightarrow a  + \overrightarrow b  + (\overrightarrow a  \times \overrightarrow b )|}}$$

Now, $$|\overrightarrow a  + \overrightarrow b  + (\overrightarrow a  \times \overrightarrow b ){|^2}$$

$$ = |\overrightarrow a {|^2} + |\overrightarrow a {|^2} + |\overrightarrow a  \times \overrightarrow b {|^2} + $$

$$2\overrightarrow a .\overrightarrow b  + 2\overrightarrow b .(\overrightarrow a  \times \overrightarrow b ) + 2\overrightarrow a .(\overrightarrow a  \times \overrightarrow b )$$

$$ = {k^2} + {k^2} + {k^2}$$

$$ \therefore $$ $$|\overrightarrow a  + \overrightarrow b  + (\overrightarrow a  \times \overrightarrow b ){|^2} = 3{k^2}$$

$$ \Rightarrow |\overrightarrow a  + \overrightarrow b  + (\overrightarrow a  \times \overrightarrow b )| = \sqrt 3 k$$

$$ \therefore $$ $$\cos \theta  = {{{k^2}} \over {k(\sqrt 3 k)}} = {1 \over {\sqrt 3 }}$$

$$ \Rightarrow \theta  = {\cos ^{ - 1}}\left( {{1 \over {\sqrt 3 }}} \right)$$

</details>

---

### Q186. (JEE MAIN 2021 · medium)

In a triangle ABC, if $$|\overrightarrow {BC} | = 8,|\overrightarrow {CA} | = 7,|\overrightarrow {AB} | = 10$$, then the projection of the vector $$\overrightarrow {AB} $$ on $$\overrightarrow {AC} $$ is equal to :

A. $${{25} \over 4}$$
B. $${{127} \over 20}$$
C. $${{85} \over 14}$$
D. $${{115} \over 16}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kmti2ikl/26d93571-d49a-4c05-a084-37a91f9756d4/fbc68b50-8ff3-11eb-8dc2-2d770738b30d/file-1kmti2ikm-1400w.jpeg)

$$|\overrightarrow a | = 8,|\overrightarrow b | = 7,|\overrightarrow c | = 10$$

Projection of $$\overrightarrow {AB} $$ on $$\overrightarrow {AC} $$

= $$|\overrightarrow {AB} |cos\theta $$

$$ = 10\left( {{{|\overrightarrow {AB} {|^2} + |\overrightarrow {CA} {|^2} - |\overrightarrow {BC} {|^2}} \over {2.|\overrightarrow {CA} ||\overrightarrow {AB} {|}}}} \right)$$

$$ = 10\left( {{{{{10}^2} + {7^2} - {8^2}} \over {2(10)(7)}}} \right)$$

$$ = 10\left( {{{85} \over {140}}} \right)$$

$$ = {{85} \over {14}}$$

</details>

---

### Q187. (JEE MAIN 2021 · medium)

A vector $$\overrightarrow a $$ has components 3p and 1 with respect to a rectangular cartesian system. This system is rotated through a certain angle about the origin in the counter clockwise sense. If, with respect to new system, $$\overrightarrow a $$ has components p + 1 and $$\sqrt {10} $$, then the value of p is equal to :

A. 1
B. $$ - {5 \over 4}$$
C. $${4 \over 5}$$
D. $$-$$1

**Answer:** D

<details><summary>Solution</summary>

$${\left| {\overrightarrow a } \right|_{old}} = {\left| {\overrightarrow a } \right|_{new}}$$

(3p)^{2} + 1 = (p + 1)^{2} + 10

$$ \Rightarrow $$ 9p^{2} $$-$$ p^{2} $$-$$ 2p $$-$$ 10 = 0

$$ \Rightarrow $$ 8p^{2} $$-$$ 2p $$-$$ 10 = 0

$$ \Rightarrow $$ 4p^{2} $$-$$ p $$-$$ 5 = 0

$$ \Rightarrow $$ 4p^{2} $$-$$ 5p + 4p $$-$$ 5 = 0

$$ \Rightarrow $$ (4p $$-$$ 5) (p + 1) = 0

$$ \Rightarrow $$ p = $${5 \over 4}$$, $$-$$ 1

</details>

---

### Q188. (JEE MAIN 2021 · medium)

Let O be the origin. Let $$\overrightarrow {OP}  = x\widehat i + y\widehat j - \widehat k$$ and $$\overrightarrow {OQ}  =  - \widehat i + 2\widehat j + 3x\widehat k$$, x, y$$\in$$R, x > 0, be such that $$\left| {\overrightarrow {PQ} } \right| = \sqrt {20} $$ and the vector $$\overrightarrow {OP} $$ is perpendicular $$\overrightarrow {OQ} $$. If $$\overrightarrow {OR} $$ = $$3\widehat i + z\widehat j - 7\widehat k$$, z$$\in$$R, is coplanar with $$\overrightarrow {OP} $$ and $$\overrightarrow {OQ} $$, then the value of x^{2} + y^{2} + z^{2} is equal to :

A. 2
B. 9
C. 7
D. 1

**Answer:** B

<details><summary>Solution</summary>

$$\overrightarrow {OP}  = x\widehat i + y\widehat j - \widehat k\,$$

$$\overrightarrow {OP}  \bot \overrightarrow {OQ} $$

$$\overrightarrow {OQ}  =  - \widehat i + 2\widehat j + 3x\widehat k$$

$$\overrightarrow {PQ}  = \left( { - 1 - x} \right)\widehat i + \left( {2 - y} \right)\widehat j + \left( {3x + 1} \right)\widehat k$$

$$\left| {\overrightarrow {PQ} } \right| = \sqrt {{{\left( { - 1 - x} \right)}^2} + {{\left( {2 - y} \right)}^2} + {{\left( {3x + 1} \right)}^2}} $$ 

$$\sqrt {20}  = \sqrt {{{\left( { - 1 - x} \right)}^2} + {{\left( {2 - y} \right)}^2} + {{\left( {3x + 1} \right)}^2}} $$

20 = 1 + x^{2} + 2x + 4 + y^{2} $$-$$ 4y + 9x^{2} + 1 + 6x

20 = 10x^{2} + y^{2} + 8x + 6 $$-$$ 4y

20 = 10x^{2} + 4x^{2} + 8x + 6 $$-$$ 8x

14 = 14x^{2} $$ \Rightarrow $$ x^{2} = 1

Also, $$\overrightarrow {OP} .\,\overrightarrow {OQ}  = 0$$

$$ - x + 2y - 3x = 0$$

$$4x = 2y$$

y = 2x

$$ \therefore $$ y^{2} = 4x^{2} $$ \Rightarrow $$ y^{2} = 4

x = 1 as x > 0 and y = 2

$$ \therefore $$ $$\left| {\matrix{
   x & y & { - 1}  \cr 
   { - 1} & 2 & {3x}  \cr 
   3 & z & { - 7}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ $$\left| {\matrix{
   1 & 2 & { - 1}  \cr 
   { - 1} & 2 & 3  \cr 
   3 & z & { - 7}  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ 1($$-$$14 $$-$$3z) $$-$$ 2(7 $$-$$ 9) $$-$$ 1($$-$$z $$-$$6) = 0

$$ \Rightarrow $$ $$-$$14 $$-$$3z + 4 + z + 6 = 0

$$ \Rightarrow $$ 2z = $$-$$4 $$ \Rightarrow $$ z = $$-$$2

$$ \therefore $$ x^{2} + y^{2} + z^{2} = 9

</details>

---

### Q189. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a $$ = 2$$\widehat i$$ $$-$$ 3$$\widehat j$$ + 4$$\widehat k$$ and $$\overrightarrow b $$ = 7$$\widehat i$$ + $$\widehat j$$ $$-$$ 6$$\widehat k$$.

If $$\overrightarrow r $$ $$\times$$ $$\overrightarrow a $$ = $$\overrightarrow r $$ $$\times$$ $$\overrightarrow b $$, $$\overrightarrow r $$ . ($$\widehat i$$ + 2$$\widehat j$$ + $$\widehat k$$) = $$-$$3, then $$\overrightarrow r $$ . (2$$\widehat i$$ $$-$$ 3$$\widehat j$$ + $$\widehat k$$) is equal to :

A. 10
B. 8
C. 13
D. 12

**Answer:** D

<details><summary>Solution</summary>

$$\overrightarrow a  = (2, - 3,4)$$, $$\overrightarrow b  = (7,1, - 6)$$

$$\overrightarrow r  \times \overrightarrow a  - \overrightarrow r  \times \overrightarrow b  = 0$$

$$\overrightarrow r  \times (\overrightarrow a  - \overrightarrow b ) = 0$$

$$\overrightarrow r  = \lambda (\overrightarrow a  - \overrightarrow b )$$

$$\overrightarrow r  = \lambda ( - 5\widehat i - 4\widehat j + 10\widehat k)$$

$$\overrightarrow r \,.\,(2, - 3,1) = ?$$

Given $$\overrightarrow r \,.\,(1,2,1) =  - 3$$

$$\lambda ( - 5 - 8 + 10) =  - 3 \Rightarrow \lambda  = 1$$

$$ \therefore $$ $$( - 5, - 4,10)\,.\,(2, - 3,1)$$

=  - 10 + 12 + 10 = 12

</details>

---

### Q190. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a $$ = $$\widehat i$$ + 2$$\widehat j$$ $$-$$ 3$$\widehat k$$ and $$\overrightarrow b  = 2\widehat i$$ $$-$$ 3$$\widehat j$$ + 5$$\widehat k$$. If $$\overrightarrow r $$ $$\times$$ $$\overrightarrow a $$ = $$\overrightarrow b $$ $$\times$$ $$\overrightarrow r $$, 

$$\overrightarrow r $$ . $$\left( {\alpha \widehat i + 2\widehat j + \widehat k} \right)$$ = 3 and $$\overrightarrow r \,.\,\left( {2\widehat i + 5\widehat j - \alpha \widehat k} \right)$$ = $$-$$1, $$\alpha$$ $$\in$$ R, then the 

value of $$\alpha$$ + $${\left| {\overrightarrow r } \right|^2}$$ is equal to :

A. 13
B. 11
C. 9
D. 15

**Answer:** D

<details><summary>Solution</summary>

Given  $$\overrightarrow r $$ $$\times$$ $$\overrightarrow a $$ = $$\overrightarrow b $$ $$\times$$ $$\overrightarrow r $$

$$ \Rightarrow $$ $$\overrightarrow r  \times \overrightarrow a  =  - \overrightarrow r  \times \overrightarrow b $$

$$\overrightarrow r  \times (\overrightarrow a  + \overrightarrow b ) = 0$$

$$\overrightarrow r ||(\overrightarrow a  + \overrightarrow b )$$

$$\overrightarrow r  = \lambda (\overrightarrow a  + \overrightarrow b )$$

$$(\overrightarrow a  + \overrightarrow b  = 3\widehat i - \widehat j + 2\widehat k)$$

$$ \because $$ $$\overrightarrow r \,.\,(2\widehat i + 5\widehat j - \alpha \widehat k) =  - 1$$

$$\lambda \left[ {3\widehat i - \widehat j + 2\widehat k} \right]\,.\,\left[ {2\widehat i + 5\widehat j - \alpha \widehat k} \right] =  - 1$$

$$ \Rightarrow \lambda (6 - 5 - 2\alpha ) =  - 1$$

$$\lambda (1 - 2\alpha ) =  - 1$$ .... (1)

$$\overrightarrow r \,.\,(\alpha \widehat i + 2\widehat j + \widehat k) = 3$$

$$\lambda (3\widehat i - \widehat j + 2\widehat k)\,.\,(\alpha \widehat i + 2\widehat j + \widehat k) = 3$$

$$ \Rightarrow \lambda [3\alpha  - 2 + 2] = 3 \Rightarrow \lambda \alpha  = 1$$ .... (2)

From (1) & (2)

$$\lambda \left[ {1 - {2 \over \lambda }} \right] =  - 1$$

$$\lambda  - 2 =  - 1 \Rightarrow \lambda  = 1\,\alpha  = 1$$

$$\overrightarrow r  = 3\widehat i - \widehat j + 2\widehat k$$

$$\alpha  + |\overrightarrow r {|^2} = 1 + 14 = 15$$

</details>

---

### Q191. (JEE MAIN 2021 · medium)

Let a vector $$\alpha \widehat i + \beta \widehat j$$ be obtained by rotating the vector $$\sqrt 3 \widehat i + \widehat j$$ by an angle 45$$^\circ$$ about the origin in counterclockwise direction in the first quadrant. Then the area of triangle having vertices ($$\alpha$$, $$\beta$$), (0, $$\beta$$) and (0, 0) is equal to :

A. $${1 \over {\sqrt 2 }}$$
B. $${1 \over 2}$$
C. 1
D. 2$${\sqrt 2 }$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kohsfyh7/5964d015-b282-4072-a236-39c50c374eb0/93d698c0-b11b-11eb-bb0b-8f691d9fb96b/file-1kohsfyh8.jpg)

($$\alpha$$, $$\beta$$) $$ \equiv $$ (2 cos 75$$^\circ$$, 2 sin 75$$^\circ$$)

Area = $${1 \over 2}$$ (2 cos 75$$^\circ$$) (2 sin 75$$^\circ$$)

= sin(150$$^\circ$$) = $${1 \over 2}$$ square unit

</details>

---

### Q192. (JEE MAIN 2021 · medium)

If vectors $$\overrightarrow {{a_1}}  = x\widehat i - \widehat j + \widehat k$$ and $$\overrightarrow {{a_2}}  = \widehat i + y\widehat j + z\widehat k$$ are collinear, then a possible unit vector parallel to the vector $$x\widehat i + y\widehat j + z\widehat k$$ is :

A. $${1 \over {\sqrt 3 }}\left( {\widehat i - \widehat j + \widehat k} \right)$$
B. $${1 \over {\sqrt 2 }}\left( { - \widehat j + \widehat k} \right)$$
C. $${1 \over {\sqrt 2 }}\left( {\widehat i - \widehat j} \right)$$
D. $${1 \over {\sqrt 3 }}\left( {\widehat i + \widehat j - \widehat k} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow {{a_2}}  = \lambda \overrightarrow {{a_1}} $$

$$\widehat i + y\widehat j + z\widehat k = \lambda (x\widehat i - \widehat j + \widehat k)$$

$$1 = \lambda x,y =  - \lambda ,z = \lambda $$

$$x\widehat i + y\widehat j + z\widehat k = {1 \over \lambda }\widehat i - \lambda \widehat j + \lambda \widehat k$$

Unit vector $$ = {{{1 \over \lambda }\widehat i - \lambda \widehat j + \lambda \widehat k} \over {\sqrt {{1 \over {{\lambda ^2}}} + {\lambda ^2} + {\lambda ^2}} }}$$

$$ = {{\widehat i - {\lambda ^2}\widehat j + {\lambda ^2}\widehat k} \over {\sqrt {1 + 2{\lambda ^4}} }}$$

Let $${\lambda ^2} = 1$$, possible unit vector $$ = {{\widehat i - \widehat j + \widehat k} \over {\sqrt 3 }}$$

</details>

---

### Q193. (JEE MAIN 2021 · medium)

If $$\overrightarrow a $$ and $$\overrightarrow b $$ are perpendicular, then 
$$\overrightarrow a  \times \left( {\overrightarrow a  \times \left( {\overrightarrow a  \times \left( {\overrightarrow a  \times \overrightarrow b } \right)} \right)} \right)$$ is equal to :

A. $${1 \over 2}|\overrightarrow a {|^4}\overrightarrow b $$
B. $$\overrightarrow 0 $$
C. $$\overrightarrow a  \times \overrightarrow b $$
D. $$|\overrightarrow a {|^4}\overrightarrow b $$

**Answer:** D

<details><summary>Solution</summary>

$$\overrightarrow a \,.\,\overrightarrow b  = 0$$

$$\overrightarrow a  \times (\overrightarrow a  \times \overrightarrow b ) = (\overrightarrow a \,.\,\overrightarrow b )\overrightarrow a  - (\overrightarrow a \,.\,\overrightarrow a )\overrightarrow b  =  - |\overrightarrow a {|^2}\overrightarrow b $$

Now, $$\overrightarrow a  \times (\overrightarrow a  \times ( - |\overrightarrow a {|^2}\overrightarrow b ))$$

$$ =  - |\overrightarrow a {|^2}(\overrightarrow a  \times (\overrightarrow a  \times \overrightarrow b ))$$

$$ =  - |\overrightarrow a {|^2}( - |\overrightarrow a {|^2}\overrightarrow b ) = |\overrightarrow a {|^4}\overrightarrow b $$

</details>

---

### Q194. (JEE MAIN 2021 · hard)

Let $$\overrightarrow a  = 2\widehat i - \widehat j + 2\widehat k$$ and $$\overrightarrow b  = \widehat i + 2\widehat j - \widehat k$$. Let a vector $$\overrightarrow v $$ be in the plane containing $$\overrightarrow a $$ and $$\overrightarrow b $$. If $$\overrightarrow v $$ is perpendicular to the vector $$3\widehat i + 2\widehat j - \widehat k$$ and its projection on $$\overrightarrow a $$ is 19 units, then $${\left| {2\overrightarrow v } \right|^2}$$ is equal to _____________.


**Answer:** 1494

<details><summary>Solution</summary>

$$\overrightarrow a  = 2\widehat i - \widehat j + 2\widehat k$$

$$\overrightarrow b  = \widehat i + 2\widehat j - \widehat k$$

$$\overrightarrow c  = 3\widehat i + 2\widehat j - \widehat k$$

$$\overrightarrow v  = x\overrightarrow a  + y\overrightarrow b $$

$$\overrightarrow v \left( {3\widehat i + 2\widehat j - \widehat k} \right) = 0$$

$$\overrightarrow v .\widehat a = 19$$

$$\overrightarrow v  = \lambda \overrightarrow c  \times \left( {\overrightarrow a  \times \overrightarrow b } \right)$$

$$\overrightarrow v  = \lambda \left[ {\left( {\overrightarrow c .\overrightarrow b } \right)\overrightarrow a  - \left( {\overrightarrow c .\overrightarrow a } \right)\overrightarrow b } \right]$$

$$ = \lambda [(3 + 4 + 1)\left( {2\widehat i - \widehat j + 2\widehat k} \right) - \left( {{{6 - 2 - 2} \over 2}} \right)\left( {\widehat i + 2\widehat j + \widehat k} \right)$$

$$ = \lambda [16\widehat i - 8\widehat j + 16\widehat k - 2\widehat i - 4\widehat j + 2\widehat k]$$

$$\overrightarrow v  = \lambda \left[ {14\widehat i - 12\widehat j + 18\widehat k} \right]$$

$$\lambda [14\widehat i - 12\widehat j + 18\widehat k].{{\left( {2\widehat i - \widehat j + 2\widehat k} \right)} \over {\sqrt {4 + 1 + 4} }} = 19$$

$$\lambda {{[28 + 12 + 36]} \over 3} = 19$$

$$\lambda \left( {{{76} \over 3}} \right) = 19$$

$$4\lambda  = 3 \Rightarrow \lambda  = {3 \over 4}$$

$$|2{v^2}| = {\left| {2 \times {3 \over 4}(14\widehat i - 12\widehat j + 18\widehat k)} \right|^2}$$

$${9 \over 4} \times 4{\left( {7\widehat i - 6\widehat j + 9\widehat k} \right)^2}$$

$$ = 9(49 + 36 + 81)$$

$$ = 9(166)$$

$$ = 1494$$

</details>

---

### Q195. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a  = \widehat i + 5\widehat j + \alpha \widehat k$$, $$\overrightarrow b  = \widehat i + 3\widehat j + \beta \widehat k$$ and $$\overrightarrow c  =  - \widehat i + 2\widehat j - 3\widehat k$$ be three vectors such that, $$\left| {\overrightarrow b  \times \overrightarrow c } \right| = 5\sqrt 3 $$ and $${\overrightarrow a }$$ is perpendicular to $${\overrightarrow b }$$. Then the greatest amongst the values of $${\left| {\overrightarrow a } \right|^2}$$ is _____________.


**Answer:** 90

<details><summary>Solution</summary>

Since, $$\overrightarrow a .\,\overrightarrow b  = 0$$

$$1 + 15 + \alpha \beta  = 0 \Rightarrow \alpha \beta  =  - 16$$ .... (1)

Also, 

$${\left| {\overrightarrow b \, \times \overrightarrow c } \right|^2} = 75 \Rightarrow (10 + {\beta ^2})14 - {(5 - 3\beta )^2} = 75$$

$$\Rightarrow$$ 5$$\beta$$^{2} + 30$$\beta$$ + 40 = 0

$$\Rightarrow$$ $$\beta$$ = $$-$$4, $$-$$2

$$\Rightarrow$$ $$\alpha$$ = 4, 8

$$ \Rightarrow \left| {\overrightarrow a } \right|_{\max }^2 = {(26 + {\alpha ^2})_{\max }} = 90$$

</details>

---

### Q196. (JEE MAIN 2021 · medium)

If the projection of the vector $$\widehat i + 2\widehat j + \widehat k$$ on the sum of the two vectors $$2\widehat i + 4\widehat j - 5\widehat k$$ and $$ - \lambda \widehat i + 2\widehat j + 3\widehat k$$ is 1, then $$\lambda$$ is equal to __________.


**Answer:** 5

<details><summary>Solution</summary>

$$\overrightarrow a  = \widehat i + 2\widehat j + \widehat k$$

$$\overrightarrow b  = (2 - \lambda )\widehat i + 6\widehat j - 2\widehat k$$

$${{\overrightarrow a \,.\,\overrightarrow b } \over {|\overrightarrow b |}} = 1,\overrightarrow a \,.\,\overrightarrow b  = 12 - \lambda $$

$$\left( {\overrightarrow a \,.\,\overrightarrow b } \right) = |\overrightarrow b {|^2}$$

$$\lambda$$^{2} $$-$$ 24$$\lambda$$ + 144 = $$\lambda$$^{2} $$-$$ 4$$\lambda$$ + 4 + 40

20$$\lambda$$ = 100 $$\Rightarrow$$ $$\lambda$$ = 5

</details>

---

### Q197. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a  = \widehat i - \alpha \widehat j + \beta \widehat k$$,   $$\overrightarrow b  = 3\widehat i + \beta \widehat j - \alpha \widehat k$$ and $$\overrightarrow c  = -\alpha \widehat i - 2\widehat j + \widehat k$$, where $$\alpha$$ and $$\beta$$ are integers. If $$\overrightarrow a \,.\,\overrightarrow b  =  - 1$$ and $$\overrightarrow b \,.\,\overrightarrow c  = 10$$, then $$\left( {\overrightarrow a \, \times \overrightarrow b } \right).\,\overrightarrow c $$ is equal to ___________.


**Answer:** 9

<details><summary>Solution</summary>

$$\overrightarrow a  = (1, - \alpha ,\beta )$$

$$\overrightarrow b  = (3,\beta , - \alpha )$$

$$\overrightarrow c  = ( - \alpha , - 2,1);\alpha ,\beta  \in I$$

$$\overrightarrow a \,.\,\overrightarrow b  =  - 1 \Rightarrow 3 - \alpha \beta  - \alpha \beta  =  - 1$$

$$ \Rightarrow \alpha \beta  = 2$$

Possible value of 
$$\alpha $$ and $$\beta $$

$$\matrix{
   1 & 2  \cr 
   2 & 1  \cr 
   { - 1} & { - 2}  \cr 
   { - 2} & { - 1}  \cr 

 } $$

$$\overrightarrow b \,.\,\overrightarrow c  = 10$$

$$ \Rightarrow  - 3\alpha  - 2\beta  - \alpha  = 10$$

$$ \Rightarrow 2\alpha  + \beta  + 5 = 0$$

$$\therefore$$ $$\alpha$$ = $$-$$2; $$\beta$$ = $$-$$1

$$[\overrightarrow a \,\overrightarrow b \,\overrightarrow c ] = \left| {\matrix{
   1 & 2 & { - 1}  \cr 
   3 & { - 1} & 2  \cr 
   2 & { - 2} & 1  \cr 

 } } \right|$$

$$ = 1( - 1 + 4) - 2(3 - 4) - 1( - 6 + 2)$$

$$ = 3 + 2 + 4 = 9$$

</details>

---

### Q198. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a  = \widehat i + \widehat j + \widehat k,\overrightarrow b $$ and $$\overrightarrow c  = \widehat j - \widehat k$$ be three vectors such that $$\overrightarrow a  \times \overrightarrow b  = \overrightarrow c $$ and $$\overrightarrow a \,.\,\overrightarrow b  = 1$$. If the length of projection vector of the vector $$\overrightarrow b $$ on the vector $$\overrightarrow a  \times \overrightarrow c $$ is l, then the value of 3l^{2} is equal to _____________.


**Answer:** 2

<details><summary>Solution</summary>

$$\overrightarrow a  \times \overrightarrow b  = \overrightarrow c $$

Take Dot with $$\overrightarrow c $$

$$\left( {\overrightarrow a  \times \overrightarrow b } \right).\,\overrightarrow c  = {\left| {\overrightarrow c } \right|^2} = 2$$

Projection of $$\overrightarrow b $$ or $$\overrightarrow a  \times \overrightarrow c  = l$$

$${{\left| {\overrightarrow b \,.\,(\overrightarrow a  \times \overrightarrow c )} \right|} \over {|\overrightarrow a  \times \overrightarrow c |}} = l$$

$$\therefore$$ $$l = {2 \over {\sqrt 6 }} \Rightarrow {l^2} = {4 \over 6}$$

$$3{l^2} = 2$$

</details>

---

### Q199. (JEE MAIN 2021 · medium)

If $$\left( {\overrightarrow a  + 3\overrightarrow b } \right)$$ is perpendicular to $$\left( {7\overrightarrow a  - 5\overrightarrow b } \right)$$ and $$\left( {\overrightarrow a  - 4\overrightarrow b } \right)$$ is perpendicular to $$\left( {7\overrightarrow a  - 2\overrightarrow b } \right)$$, then the angle between $$\overrightarrow a $$ and $$\overrightarrow b $$ (in degrees) is _______________.


**Answer:** 60

<details><summary>Solution</summary>

$$\left( {\overrightarrow a  + 3\overrightarrow b } \right) \bot \left( {7\overrightarrow a  - 5\overrightarrow b } \right)$$

$$ \therefore $$ $$\left( {\overrightarrow a  + 3\overrightarrow b } \right)\,.\,\left( {7\overrightarrow a  - 5\overrightarrow b } \right) = 0$$

$$ \Rightarrow $$ $$7{\left| {\overrightarrow a } \right|^2} - 15{\left| {\overrightarrow b } \right|^2} + 16\overrightarrow a \,.\,\overrightarrow b  = 0$$ ....(1)

Also, $$\left( {\overrightarrow a  - 4\overrightarrow b } \right)\,.\,\left( {7\overrightarrow a  - 2\overrightarrow b } \right) = 0$$

$$ \Rightarrow $$ $$7{\left| {\overrightarrow a } \right|^2} + 8{\left| {\overrightarrow b } \right|^2} - 30\overrightarrow a \,.\,\overrightarrow b  = 0$$ .....(2)

Equation (1) × 30

$$210{\left| {\overrightarrow a } \right|^2} - 450{\left| {\overrightarrow b } \right|^2} + 480\overrightarrow a \,.\,\overrightarrow b  = 0$$ ....(3)

Equation (2) × 16

$$112{\left| {\overrightarrow a } \right|^2} + 128{\left| {\overrightarrow b } \right|^2} - 480\overrightarrow a \,.\,\overrightarrow b  = 0$$ .....(4)

from (3) & (4)

$$322{\left| {\overrightarrow a } \right|^2} = 322{\left| {\overrightarrow b } \right|^2}$$

$$ \Rightarrow $$ $${\left| {\overrightarrow a } \right|^2} = {\left| {\overrightarrow b } \right|^2}$$

$$ \Rightarrow $$ $$\left| {\overrightarrow a } \right| = \left| {\overrightarrow b } \right|$$

From equation (2),

$$15\left| {\overrightarrow a } \right| = 30\overrightarrow a .\overrightarrow b $$

$$ \Rightarrow $$ $$15{\left| {\overrightarrow a } \right|^2} = 30\left| {\overrightarrow a } \right|.\left| {\overrightarrow b } \right|\cos \theta $$

$$\cos \theta  = {{15} \over {30}} = {1 \over 2}$$

$$\therefore$$ $$\theta  = 60^\circ $$

</details>

---

### Q200. (JEE MAIN 2021 · medium)

Let $$\overrightarrow p  = 2\widehat i + 3\widehat j + \widehat k$$ and $$\overrightarrow q  = \widehat i + 2\widehat j + \widehat k$$ be two vectors. If a vector $$\overrightarrow r  = (\alpha \widehat i + \beta \widehat j + \gamma \widehat k)$$ is perpendicular to each of the vectors ($$(\overrightarrow p  + \overrightarrow q )$$ and $$(\overrightarrow p  - \overrightarrow q )$$, and $$\left| {\overrightarrow r } \right| = \sqrt 3 $$, then $$\left| \alpha  \right| + \left| \beta  \right| + \left| \gamma  \right|$$ is equal to _______________.


**Answer:** 3

<details><summary>Solution</summary>

$$\overrightarrow p  = 2\widehat i + 3\widehat j + \widehat k$$ (Given )

$$\overrightarrow q  = \widehat i + 2\widehat j + \widehat k$$

Now, $$(\overrightarrow p  + \overrightarrow q ) \times (\overrightarrow p  - \overrightarrow q ) = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & 5 & 2  \cr 
   1 & 1 & 0  \cr 

 } } \right|$$

$$ =  - 2\widehat i - 2\widehat j - 2\widehat k$$

$$ \Rightarrow \overrightarrow r  =  \pm \sqrt 3 {{\left( {(\overrightarrow p  + \overrightarrow q ) \times (\overrightarrow p  - \overrightarrow q )} \right)} \over {\left| {(\overrightarrow p  + \overrightarrow q ) \times (\overrightarrow p  - \overrightarrow q )} \right|}} =  \pm {{\sqrt 3 \left( { - 2\widehat i - 2\widehat j - 2\widehat k} \right)} \over {\sqrt {{2^2} + {2^2} + {2^2}} }}$$

$$\overrightarrow r  =  \pm \left( { - \widehat i - \widehat j - \widehat k} \right)$$

According to question 

$$\overrightarrow r  = \alpha \widehat i + \beta \widehat j + \gamma \widehat k$$

So, |$$\alpha$$| = 1, |$$\beta$$| = 1, |$$\gamma$$| = 1

$$\Rightarrow$$ $$\left| \alpha  \right| + \left| \beta  \right| + \left| \gamma  \right|$$ = 3

</details>

---

### Q201. (JEE MAIN 2021 · medium)

For p > 0, a vector $${\overrightarrow v _2} = 2\widehat i + (p + 1)\widehat j$$ is obtained by rotating the vector $${\overrightarrow v _1} = \sqrt 3 p\widehat i + \widehat j$$ by an angle $$\theta$$ about origin in counter clockwise direction. If $$\tan \theta  = {{\left( {\alpha \sqrt 3  - 2} \right)} \over {\left( {4\sqrt 3  + 3} \right)}}$$, then the value of $$\alpha$$ is equal to _____________.


**Answer:** 6

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krsxutxo/89c50a9a-1298-47d8-a4a0-04bf9dbedb19/04647bd0-f2a2-11eb-acf8-3bc8cc707b2f/file-1krsxutxp.jpeg) 

$$\left| {\overrightarrow {{V_1}} } \right| = \left| {\overrightarrow {{V_2}} } \right|$$

$$3{P^2} + 1 = 4 + {(P + 1)^2}$$

$$2{P^2} - 2P - 4 = 0 \Rightarrow {P^2} - P - 2 = 0$$

$$P = 2, - 1$$ (rejected)

$$\cos \theta  = {{\overrightarrow {{V_1}} .\overrightarrow {{V_2}} } \over {\left| {\overrightarrow {{V_1}} } \right|\left| {\overrightarrow {{V_2}} } \right|}} = {{2\sqrt 3 P + (P + 1)} \over {\sqrt {{{(P + 1)}^2} + 4} \sqrt {3{P^2} + 1} }}$$

$$\cos \theta  = {{4\sqrt 3  + 3} \over {\sqrt {13} \sqrt {13} }} = {{4\sqrt 3  + 3} \over {13}}$$

$$\tan \theta  = {{\sqrt {112 - 24\sqrt 3 } } \over {4\sqrt 3  + 3}} = {{6\sqrt 3  - 2} \over {4\sqrt 3  + 3}} = {{\alpha \sqrt 3  - 2} \over {4\sqrt 3  + 3}}$$

$$ \Rightarrow \alpha  = 6$$

</details>

---

### Q202. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a $$, $$\overrightarrow b $$, $$\overrightarrow c $$ be three mutually perpendicular vectors of the same magnitude and equally inclined at an angle $$\theta$$, with the vector $$\overrightarrow a $$ + $$\overrightarrow b $$ + $$\overrightarrow c $$. Then 36cos^{2}2$$\theta$$ is equal to ___________.


**Answer:** 4

<details><summary>Solution</summary>

$${\left| {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right|^2} = {\left| {\overrightarrow a } \right|^2} + {\left| {\overrightarrow b } \right|^2} + {\left| {\overrightarrow c } \right|^2} + 2(\overrightarrow a \,.\,\overrightarrow b  + \overrightarrow a \,.\,\overrightarrow c  + \overrightarrow b \,.\,\overrightarrow c ) = 3$$

$$ \Rightarrow \left| {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right| = \sqrt 3 \overrightarrow a .(\overrightarrow a  + \overrightarrow b  + \overrightarrow c ) = \left| {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right|\cos \theta $$

$$ \Rightarrow 1 = \sqrt 3 \cos \theta $$

$$ \Rightarrow \cos 2\theta  =  - {1 \over 3}$$

$$ \Rightarrow 36{\cos ^2}2\theta  = 4$$

</details>

---

### Q203. (JEE MAIN 2021 · medium)

If the shortest distance between the lines $$\overrightarrow {{r_1}}  = \alpha \widehat i + 2\widehat j + 2\widehat k + \lambda (\widehat i - 2\widehat j + 2\widehat k)$$, $$\lambda$$ $$\in$$ R, $$\alpha$$ > 0 and $$\overrightarrow {{r_2}}  =  - 4\widehat i - \widehat k + \mu (3\widehat i - 2\widehat j - 2\widehat k)$$, $$\mu$$ $$\in$$ R is 9, then $$\alpha$$ is equal to ____________.


**Answer:** 6

<details><summary>Solution</summary>

If $$\overrightarrow r  = \overrightarrow a  + \lambda \overrightarrow b $$ and $$\overrightarrow r  = \overrightarrow c  + \lambda \overrightarrow d $$ then shortest distance between two lines is 

$$L = {{(\overrightarrow a  - \overrightarrow c ).(\overrightarrow b  \times \overrightarrow d )} \over {|b \times d|}}$$

$$\therefore$$ $$\overrightarrow a  - \overrightarrow c  = ((\alpha  + 4)\widehat i + 2\widehat j + 3\widehat k)$$

$${{\overrightarrow b  \times \overrightarrow d } \over {|b \times d|}} = {{(2\widehat i + 2\widehat j + \widehat k)} \over 3}$$

$$\therefore$$ $$((\alpha  + 4)\widehat i + 2\widehat j + 3\widehat k).{{(2\widehat i + 2\widehat j + \widehat k)} \over 3} = 9$$

or $$\alpha$$ = 6

</details>

---

### Q204. (JEE MAIN 2021 · medium)

Let $$\overrightarrow x $$ be a vector in the plane containing vectors $$\overrightarrow a  = 2\widehat i - \widehat j + \widehat k$$ and $$\overrightarrow b  = \widehat i + 2\widehat j - \widehat k$$. If the vector $$\overrightarrow x $$ is perpendicular to $$\left( {3\widehat i + 2\widehat j - \widehat k} \right)$$ and its projection on $$\overrightarrow a $$ is $${{17\sqrt 6 } \over 2}$$, then the value of $$|\overrightarrow x {|^2}$$ is equal to __________.


**Answer:** 486

<details><summary>Solution</summary>

Let, $$\overrightarrow x  = k(\overrightarrow a  + \lambda \overrightarrow b )$$

$$\overrightarrow x$$  is perpendicular to $$3\widehat i + 2\widehat j - \widehat k$$

**I.** k{(2 + $$\lambda$$)3 + (2$$\lambda$$ $$-$$ 1)2 + (1 $$-$$ $$\lambda$$)($$-$$1) = 0

$$ \Rightarrow $$ 8$$\lambda$$ + 3 = 0

$$\lambda  = {{ - 3} \over 8}$$

**II.** Also projection of $$\overrightarrow x $$ on $$\overrightarrow a $$ is $${{17\sqrt 6 } \over 2}$$ therefore

$${{\overrightarrow x  .\overrightarrow a } \over {|\overrightarrow a |}} = {{17\sqrt 6 } \over 2}$$

$$ \Rightarrow k\left\{ {{{(\overrightarrow a  + \lambda \overrightarrow b ).\overrightarrow a } \over {\sqrt 6 }}} \right\} = {{17\sqrt 6 } \over 2}$$

$$ \Rightarrow k\left\{ {6 + \left( {{3 \over 8}} \right)} \right\} = {{17 \times 6} \over 2}$$

$$ \Rightarrow k = {{51} \over {51}} \times 8$$

k = 8

$$ \therefore $$ $$\overrightarrow x  = 8\left( {{{13} \over 8}\widehat i - {{14} \over 8}\widehat j + {{11} \over 8}\widehat k} \right)$$

$$ = 13\widehat i - 14\widehat j + 11\widehat k$$

$$|\overrightarrow x {|^2} = 169 + 196 + 121 = 486$$

</details>

---

### Q205. (JEE MAIN 2021 · medium)

If $$\overrightarrow a  = \alpha \widehat i + \beta \widehat j + 3\widehat k$$,

$$\overrightarrow b  =  - \beta \widehat i - \alpha \widehat j - \widehat k$$ and 

$$\overrightarrow c  = \widehat i - 2\widehat j - \widehat k$$

such that $$\overrightarrow a \,.\,\overrightarrow b  = 1$$ and $$\overrightarrow b \,.\,\overrightarrow c  =  - 3$$, then $${1 \over 3}\left( {\left( {\overrightarrow a  \times \overrightarrow b } \right)\,.\,\overrightarrow c } \right)$$ is equal to _____________.


**Answer:** 2

<details><summary>Solution</summary>

$$\overrightarrow a .\overrightarrow b  = 1 \Rightarrow  - \alpha \beta  - \alpha \beta  - 3 = 1$$

$$ \Rightarrow \alpha \beta  =  - 2$$ .... (i)

$$\overrightarrow b .\overrightarrow c  =  - 3 \Rightarrow  - \beta  + 2\alpha  + 1 =  - 3$$

$$2\alpha  - \beta  =  - 4$$ ..... (ii)

Solving (i) & (ii) $$\alpha$$ = $$-$$1, $$\beta$$ = 2,

$${1 \over 3}((\overrightarrow a \, \times \overrightarrow b )\,.\,\overrightarrow c ) = {1 \over 3}\left| {\matrix{
   { - 1} & 2 & 3  \cr 
   { - 2} & 1 & { - 1}  \cr 
   1 & { - 2} & { - 1}  \cr 

 } } \right| = 2$$

</details>

---

### Q206. (JEE MAIN 2021 · medium)

Let $$\overrightarrow c $$ be a vector perpendicular to the vectors, $$\overrightarrow a $$ = $$\widehat i$$ + $$\widehat j$$ $$-$$ $$\widehat k$$ and 
$$\overrightarrow b $$ = $$\widehat i$$ + 2$$\widehat j$$ + $$\widehat k$$. If $$\overrightarrow c \,.\,\left( {\widehat i + \widehat j + 3\widehat k} \right)$$ = 8 then the value of 
$$\overrightarrow c $$ . $$\left( {\overrightarrow a  \times \overrightarrow b } \right)$$ is equal to __________.


**Answer:** 28

<details><summary>Solution</summary>

$$\overrightarrow a  \times \overrightarrow b  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & 1 & { - 1}  \cr 
   1 & 2 & 1  \cr 

 } } \right| = (3, - 2,1)$$

$$\overrightarrow c  \bot \overrightarrow a ,\overrightarrow c  \bot \overrightarrow b  \Rightarrow C||\overrightarrow a  \times \overrightarrow b $$

$$\overrightarrow c  = \lambda (\overrightarrow a  \times \overrightarrow b )$$

$$ \Rightarrow \overrightarrow c  = \lambda (3\widehat i - 2\widehat j + \widehat k)$$

Given, $$\overrightarrow c .(\widehat i + \widehat j + 3\widehat k) = 8$$

$$ \Rightarrow 3\lambda  - 2\lambda  + 3\lambda  = 8$$

$$ \Rightarrow 4\lambda  = 8 \Rightarrow \lambda  = 2$$

$$ \therefore $$ $$\overrightarrow c  = 6\widehat i - 4\widehat j + 2\widehat k$$

$$\overrightarrow c \,.\,(\overrightarrow a  \times \overrightarrow b ) = [\overrightarrow c \overrightarrow a \overrightarrow b ] = \left| {\matrix{
   6 & { - 4} & 2  \cr 
   1 & 1 & { - 1}  \cr 
   1 & 2 & 1  \cr 

 } } \right|$$

$$ \Rightarrow $$ 18 + 8 + 2 = 28

</details>

---

### Q207. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a  = \widehat i + \alpha \widehat j + 3\widehat k$$ and $$\overrightarrow b  = 3\widehat i - \alpha \widehat j + \widehat k$$. If the area of the parallelogram whose adjacent sides are represented by the vectors $$\overrightarrow a $$ and $$\overrightarrow b $$ is $$8\sqrt 3 $$ square units, then $$\overrightarrow a $$ . $$\overrightarrow b $$ is equal to __________.


**Answer:** 2

<details><summary>Solution</summary>

$$\overrightarrow a  = \widehat i + \alpha \widehat j + 3\widehat k$$

$$\overrightarrow b  = 3\widehat i - \alpha \widehat j + \widehat k$$

Area of parallelogram = $$\left| {\overrightarrow a  \times \overrightarrow b } \right|$$

$$ = \left| {(\widehat i + \alpha \widehat j + 3\widehat k) \times (3\widehat i - \alpha \widehat j + \widehat k)} \right|$$

$$8\sqrt 3  = \left| {(4\alpha )\widehat i + 8\widehat j - (4\alpha )\widehat k} \right|$$

$$(64)(3) = 16{\alpha ^2} + 64 + 16{\alpha ^2}$$

$$(64)(3) = 32{\alpha ^2} + 64$$

$$6 = {\alpha ^2} + 2$$

$${\alpha ^2} = 4$$

$$ \therefore $$ $$\overrightarrow a  = \widehat i + \alpha \widehat j + 3\widehat k$$

$$\overrightarrow b  = 3\widehat i - \alpha \widehat j + \widehat k$$

$$\overrightarrow a \,.\,\overrightarrow b  = 3 - {\alpha ^2} + 3$$

$$ = 6 - {\alpha ^2}$$

$$ = 6 - 4$$

$$ = 2$$

</details>

---

### Q208. (JEE MAIN 2021 · medium)

Let $$\overrightarrow a  = \widehat i + 2\widehat j - \widehat k$$, $$\overrightarrow b  = \widehat i - \widehat j$$ and $$\overrightarrow c  = \widehat i - \widehat j - \widehat k$$ be three given vectors. If $$\overrightarrow r $$ is a vector such that $$\overrightarrow r  \times \overrightarrow a  = \overrightarrow c  \times \overrightarrow a $$ and $$\overrightarrow r .\,\overrightarrow b  = 0$$, then $$\overrightarrow r .\,\overrightarrow a $$ is equal to __________.


**Answer:** 12

<details><summary>Solution</summary>

Given, $$\overrightarrow a  = \widehat i + 2\widehat j - \widehat k$$,

$$\overrightarrow b  = \widehat i - \widehat j$$,

$$\overrightarrow c  = \widehat i - \widehat j - \widehat k$$

$$\overrightarrow r  \times \overrightarrow a  = \overrightarrow c  \times \overrightarrow a $$

$$ \Rightarrow \overrightarrow r  \times \overrightarrow a  - \overrightarrow c  \times \overrightarrow a  = 0$$

$$ \Rightarrow (\overrightarrow r  - \overrightarrow c ) \times \overrightarrow a  = 0$$

$$\therefore$$ $$\overrightarrow r  - \overrightarrow c  = \lambda \overrightarrow a $$

$$ \Rightarrow \overrightarrow r  = \lambda \overrightarrow a  + \overrightarrow c $$

$$ \Rightarrow \overrightarrow r \,.\,\overrightarrow b  = \lambda \overrightarrow a \,.\,\overrightarrow b  + \overrightarrow c \,.\,\overrightarrow b $$ (taking dot with $$\overrightarrow b $$)

$$ \Rightarrow 0 = \lambda \overrightarrow a \,.\,\overrightarrow b  + \overrightarrow c \,.\,\overrightarrow b $$ [$$\because$$ $$\overrightarrow r \,.\,\overrightarrow b  = 0$$]

$$ \Rightarrow \lambda (\widehat i + 2\widehat j - \widehat k)\,.\,(\widehat i - \widehat j) + (\widehat i - \widehat j - \widehat k)\,.\,(\widehat i - \widehat j) = 0$$

$$ \Rightarrow \lambda (1 - 2) + 2 = 0$$

$$ \Rightarrow \lambda  = 2$$

$$\therefore$$ $$\overrightarrow r  = 2\overrightarrow a  + \overrightarrow c $$

$$ \Rightarrow \overrightarrow r \,.\,\overrightarrow a  = 2\overrightarrow a \,.\,\overrightarrow a  + \overrightarrow c \,.\,\overrightarrow a $$ [taking dot with $${\overrightarrow a }$$]

$$ = 2{\left| {\overrightarrow a } \right|^2} + \overrightarrow a \,.\,\overrightarrow c $$

$$ = 2(1 + 4 + 1) + (1 - 2 + 1)$$

$$ \Rightarrow \overrightarrow r \,.\,\overrightarrow a  = 12$$

</details>

---

### Q209. (JEE MAIN 2021 · medium)

Let three vectors $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c $$ be such that      $$\overrightarrow c $$ is coplanar 
with $$\overrightarrow a $$ and $$\overrightarrow b $$, 
 $$\overrightarrow a .\overrightarrow c $$ = 7 and
$$\overrightarrow b $$ is perpendicular to $$\overrightarrow c $$, where 
$$\overrightarrow a  =  - \widehat i + \widehat j + \widehat k$$ and $$\overrightarrow b  = 2\widehat i + \widehat k$$ , then the 
value of $$2{\left| {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right|^2}$$ is _____.


**Answer:** 75

<details><summary>Solution</summary>

$$\overrightarrow c  = \lambda (\overrightarrow b  \times (\overrightarrow a  \times \overrightarrow b ))$$

$$ = \lambda ((\overrightarrow b \,.\,\overrightarrow b )\overrightarrow a  - (\overrightarrow b \,.\,\overrightarrow a )\overrightarrow b )$$

$$ = \lambda (5( - \widehat i + \widehat j + \widehat k) + 2\widehat i + \widehat k)$$

$$ = \lambda ( - 3\widehat i + 5\widehat j + 6\widehat k)$$

$$\overrightarrow c \,.\,\overrightarrow a  = 7 $$

$$\Rightarrow 3\lambda  + 5\lambda  + 6\lambda  = 7$$

$$ \Rightarrow $$ $$\lambda  = {1 \over 2}$$

$$ \therefore $$ $$2{\left| {\left( {{{ - 3} \over 2} - 1 + 2} \right)\widehat i + \left( {{5 \over 2} + 1} \right)\widehat j + (3 + 1 + 1)\widehat k} \right|^2}$$

$$ = 2\left( {{1 \over 4} + {{49} \over 4} + 25} \right) = 25 + 50 = 75$$

</details>

---

### Q210. (JEE ADVANCED 2021 · medium)

Let $$\overrightarrow u $$, $$\overrightarrow v $$ and $$\overrightarrow w $$ be vectors in three-dimensional space, where $$\overrightarrow u $$ and $$\overrightarrow v $$ are unit vectors which are not perpendicular to each other and $$\overrightarrow u $$ . $$\overrightarrow w $$ = 1, $$\overrightarrow v $$ . $$\overrightarrow w $$ = 1, $$\overrightarrow w $$ . $$\overrightarrow w $$ = 4

If the volume of the paralleopiped, whose adjacent sides are represented by the vectors, $$\overrightarrow u $$, $$\overrightarrow v $$ and $$\overrightarrow w $$, is $$\sqrt 2 $$, then the value of $$\left| {3\overrightarrow u  + 5\overrightarrow v } \right|$$ is ___________.


**Answer:** 7

<details><summary>Solution</summary>

Given: $|\vec{u}|=1,|\vec{v}|=1$

$\vec{u}$ is not perpendicular to $\vec{v}$ $\vec{u} \cdot \vec{v} \neq 0$

And $\vec{u} \cdot \vec{w}=1 \quad \vec{v} \cdot \vec{w}=1 \quad \vec{w} \cdot \vec{w}=4$

$$
\begin{aligned}
& \Rightarrow \vec{w} \cdot \vec{w}=|\vec{w}|^2=4 \\\\
& \Rightarrow|\vec{w}|=2
\end{aligned}
$$

Volume of parallelepiped with $\vec{u}, \vec{v}$ and $\vec{w}$ as its sides,

$$
\begin{aligned}
& =[\vec{u} \vec{v} \vec{w}]=\sqrt{2} \\\\
& \text { Now, }[\vec{u} \vec{v} \vec{w}]^2=\left|\begin{array}{ccc}
\vec{u} \cdot \vec{u} & \vec{u} \cdot \vec{v} & \vec{u} \cdot \vec{w} \\
\vec{v} \cdot \vec{u} & \vec{v} \cdot \vec{v} & \vec{v} \cdot \vec{w} \\
\vec{w} \cdot \vec{u} & \vec{w} \cdot \vec{v} & \vec{w} \cdot \vec{w}
\end{array}\right|=2 \\\\
& \Rightarrow\left|\begin{array}{ccc}
1 & \vec{u} \cdot \vec{v} & 1 \\
\vec{v} \cdot \vec{u} & 1 & 1 \\
1 & 1 & 4
\end{array}\right|=2
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow 1(4-1)-\vec{u} \cdot \vec{v}(4 \vec{u} \cdot \vec{v}-1)+1(\vec{u} \cdot \vec{v}-1)=2 \\\\
& \Rightarrow 3-4(\vec{u} \vec{v})^2+\vec{u} \vec{v}+\vec{u} \vec{v}-1=2 \\\\
& \Rightarrow-4(\vec{u} \vec{v})^2+2 \vec{u} \vec{v}+2=2 \\\\
& \Rightarrow-4(\vec{u} \vec{v})^2+2 \vec{u} \vec{v}=0 \\\\
& \Rightarrow 2 \vec{u} \vec{v}(-2 \vec{u} \vec{v}+1)=0 \\\\
& \Rightarrow \vec{u} \cdot \vec{v}=\frac{1}{2}, \vec{u} \cdot \vec{v} \neq 0 \\\\
& \text { Now, }|3 \vec{u}+5 \vec{v}|=\sqrt{9+25+30\left(\frac{1}{2}\right)} \\\\
& \Rightarrow|3 \vec{u}+5 \vec{v}|=\sqrt{49} \\\\
& \Rightarrow|3 \vec{u}+5 \vec{v}|=7
\end{aligned}
$$

</details>

---

### Q211. (JEE ADVANCED 2021 · hard)

Let O be the origin and $$\overrightarrow {OA}  = 2\widehat i + 2\widehat j + \widehat k$$ and $$\overrightarrow {OB}  = \widehat i - 2\widehat j + 2\widehat k$$ and $$\overrightarrow {OC}  = {1 \over 2}\left( {\overrightarrow {OB}  - \lambda \overrightarrow {OA} } \right)$$ for some $$\lambda$$ > 0. If $$\left| {\overrightarrow {OB}  \times \overrightarrow {OC} } \right| = {9 \over 2}$$, then which of the following statements is (are) TRUE?

A. Projection of $$\overrightarrow {OC} $$ on $$\overrightarrow {OA} $$ is $$ - {3 \over 2}$$
B. Area of the triangle OAB is $${9 \over 2}$$
C. Area of the triangle ABC is $${9 \over 2}$$
D. The acute angle between the diagonals of the parallelogram with adjacent sides $${\overrightarrow {OA} }$$ and $${\overrightarrow {OC} }$$ is $${\pi  \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

Given,

$$\overrightarrow {OA}  = 2\widehat i + 2\widehat j + 2\widehat k$$

$$\overrightarrow {OB}  = \widehat i - \widehat j + 2\widehat k$$

and $$\overrightarrow {OC}  = {1 \over 2}(\overrightarrow {OB}  - \lambda \overrightarrow {OA} )$$

Also, $$\left| {OB \times OC} \right| = 9/2$$ ..... (i)

Now, $$\overrightarrow {OB}  \times \overrightarrow {OC}  = \overrightarrow {OB}  \times {1 \over 2}(\overrightarrow {OB}  - \lambda \overrightarrow {OA} )$$

$$ = {{ - \lambda } \over 2}\overrightarrow {OB}  \times \overrightarrow {OA}  = {\lambda  \over 2}(\overrightarrow {OA}  \times \overrightarrow {OB} )$$

We need to find $$\overrightarrow {OA}  \times \overrightarrow {OB} $$ for this,

($$\because$$ $$\overrightarrow a  \times \overrightarrow b  =  - \overrightarrow b  \times \overrightarrow a $$ and $$\overrightarrow a  \times \overrightarrow a $$ = 0)

$$\overrightarrow {OA}  \times \overrightarrow {OB}  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   2 & 2 & 1  \cr 
   1 & { - 2} & 2  \cr 

 } } \right|$$

$$ = 6\widehat i - 3\widehat j - 6\widehat k = 3(2\widehat i - \widehat j - 2\widehat k)$$

So, $$\overrightarrow {OB}  \times \overrightarrow {OC}  = {{3\lambda } \over 2}(2\widehat i - \widehat j - 2\widehat k)$$

From Eq. (i), $$\left| {{{3\lambda } \over 2}\sqrt {4 + 1 + 4} } \right| = 9/2$$

$$ \Rightarrow \left| {{{9\lambda } \over 2}} \right| = 9/2 \Rightarrow {9 \over 2}\left| \lambda  \right| = {9 \over 2}$$

$$ \Rightarrow \left| \lambda  \right| = 1 \Rightarrow \lambda  =  \pm 1$$

But $$\lambda$$ > 0

$$\therefore$$ $$\lambda$$ = 1

So, $$\overrightarrow {OC}  = {1 \over 2}(\overrightarrow {OB}  - \overrightarrow {OA} )$$ (By putting $$\lambda$$ = 1)

$$ \Rightarrow \overrightarrow {OC}  = {1 \over 2}( - \widehat i - 4\widehat j + \widehat k) =  - {1 \over 2}\widehat i - 2\widehat j + {1 \over 2}\widehat k$$

Option (a)

Projection of $${\overrightarrow {OC} }$$ and $${\overrightarrow {OA} }$$ $$ = {{\overrightarrow {OC} \,.\,\overrightarrow {OA} } \over {\left| {\overrightarrow {OA} } \right|}}$$

$$ = {{{1 \over 2}( - 2 - 8 + 1)} \over 3} = {{ - 3} \over 2}$$

Option (b)

Area of $$\Delta OAB = {1 \over 2}\left| {\overrightarrow {OA}  \times \overrightarrow {OB} } \right| = {1 \over 2}\left| {\overrightarrow {OA} } \right|\left. {\overrightarrow {OB} } \right|\sin 90^\circ $$

$$ = {1 \over 2}\left| {3 \times 3} \right| = {9 \over 2}$$

Option (c)

Area of the $$\Delta ABC = {1 \over 2}\left| {\overrightarrow {AB}  \times \overrightarrow {AC} } \right|$$

$$ = {1 \over 2}\left\| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   { - 1} & { - 4} & 1  \cr 
   { - 5/2} & { - 4} & {{{ - 1} \over 2}}  \cr 

 } } \right\|$$

$$ = {1 \over 2}\left| {6\widehat i - 3\widehat j - 6\widehat k} \right| = {1 \over 2} \times 3 \times 3 = {9 \over 2}$$

Option (d)

The acute angle between the diagonals of the parallelogram with adjacent sides $${\overrightarrow {OA} }$$ and $${\overrightarrow {OC} }$$ = $$\theta$$

$$ \Rightarrow {{(\overrightarrow {OA}  + \overrightarrow {OC} )\,.\,(\overrightarrow {OA}  - \overrightarrow {OC} )} \over {\left| {\overrightarrow {OA}  + \overrightarrow {OC} } \right|\left| {\overrightarrow {OA}  - \overrightarrow {OC} } \right|}} = \cos \theta $$

$$ \Rightarrow \cos \theta  = {{\left( {{3 \over 2}\widehat i + {3 \over 2}\widehat k} \right)\,.\,\left( {{5 \over 2}\widehat i + 4\widehat j + {1 \over 2}\widehat k} \right)} \over {{3 \over 2}\sqrt 2  \times \sqrt {{{90} \over 4}} }}$$

$$ = {{18} \over {3\sqrt 2  \times \sqrt {90} }} = {1 \over {\sqrt 5 }} \ne {1 \over 2}$$ [$$\therefore$$ $$\theta$$ $$\ne$$ $$\pi$$/3]

</details>

---

### Q212. (JEE MAIN 2020 · medium)

If the volume of a parallelopiped, whose
 coterminus edges are given by the 
vectors $$\overrightarrow a  = \widehat i + \widehat j + n\widehat k$$, 
$$\overrightarrow b  = 2\widehat i + 4\widehat j - n\widehat k$$ and  
$$\overrightarrow c  = \widehat i + n\widehat j + 3\widehat k$$ ($$n \ge 0$$), is 158 cu. units, then :

A. n = 7
B. $$\overrightarrow b .\overrightarrow c  = 10$$
C. $$\overrightarrow a .\overrightarrow c  = 17$$
D. n = 9

**Answer:** B

<details><summary>Solution</summary>

We know, Volume(V) = $$\left[ {\overrightarrow a \overrightarrow b \overrightarrow c } \right]$$

$$ \Rightarrow $$ 158 = $$\left| {\matrix{
   1 & 1 & n  \cr 
   2 & 4 & { - n}  \cr 
   1 & n & 3  \cr 

 } } \right|$$

$$ \Rightarrow $$ (12 + n^{2}) – (6 + n) + n(2n–4)=158

$$ \Rightarrow $$ 3n^{2}
 –5n + 6 –158 = 0

$$ \Rightarrow $$ 3n^{2}
 – 5n – 152 = 0

$$ \Rightarrow $$ 3n^{2}
 – 24n + 19n – 152 = 0

$$ \Rightarrow $$ (3n + 19) (n–8) = 0

$$ \Rightarrow $$ n = 8, $$ - {{19} \over 3}$$ (rejected)

$$ \therefore $$ $$\overrightarrow a  = \widehat i + \widehat j + 8\widehat k$$, 

$$\overrightarrow b  = 2\widehat i + 4\widehat j - 8\widehat k$$ and  

$$\overrightarrow c  = \widehat i + 8\widehat j + 3\widehat k$$

Now $${\overrightarrow a .\overrightarrow c }$$ = 1 + 8 + 24 = 33

$${\overrightarrow b .\overrightarrow c }$$ = 2 + 32 - 24 = 10

</details>

---

### Q213. (JEE MAIN 2020 · medium)

Let x_{0} be the point of Local maxima of $$f(x) = \overrightarrow a .\left( {\overrightarrow b  \times \overrightarrow c } \right)$$, where 
$$\overrightarrow a  = x\widehat i - 2\widehat j + 3\widehat k$$, $$\overrightarrow b  =  - 2\widehat i + x\widehat j - \widehat k$$, $$\overrightarrow c  = 7\widehat i - 2\widehat j + x\widehat k$$. Then the value of 
$$\overrightarrow a .\overrightarrow b  + \overrightarrow b .\overrightarrow c  + \overrightarrow c .\overrightarrow a $$ at x = x_{0} is :

A. 14
B. -30
C. -4
D. -22

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = \overrightarrow a \,.\,(\overrightarrow b  \times \overrightarrow c )$$

$$ = \left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right]$$

$$ = \left| {\matrix{
   x & { - 2} & 3  \cr 
   { - 2} & x & { - 1}  \cr 
   7 & { - 2} & x  \cr 

 } } \right|$$

$$ = x({x^2} + 2) + 2( - 2a + 7) + 3(4 - 7x)$$

$$ \Rightarrow f(x) = {x^3} - 27x + 26$$

$$f'(x) = 3{x^2} - 27$$

For maxima or minima $$f'(x) = 0$$

$$ \therefore $$ $$3{x^2} - 27 = 0$$

$$ \Rightarrow x =  \pm \,3$$

Now, $$f''(x) = 6x$$

f''(x) at x = $$-$$3 is 6($$-$$3) = $$-$$18 < 0

$$ \therefore $$ At x = $$-$$3 f(x) is maximum.

So, x_{0} = $$-$$3

$$ \therefore $$ $$\overrightarrow a  =  - 3\widehat i - 2\widehat j + 3\widehat k$$

$$\overrightarrow b  =  - 2\widehat i - 3\widehat j - \widehat k$$

$$\overrightarrow c  = 7\widehat i - 2\widehat j - 3\widehat k$$

Now, $$\overrightarrow a \,.\,\overrightarrow b \, + \,\overrightarrow b \,.\,\overrightarrow c \, + \,\overrightarrow c \,.\,\overrightarrow a $$

$$ = (6 + 6 - 3) + ( - 14 + 6 + 3) + ( - 21 + 4 - 9)$$

$$ = 9 - 5 - 26$$

$$ =  - 22$$

</details>

---

### Q214. (JEE MAIN 2020 · medium)

Let a, b c $$ \in $$ R be such that a^{2}
 + b^{2}
 + c^{2}
 = 1. If 
$$a\cos \theta  = b\cos \left( {\theta  + {{2\pi } \over 3}} \right) = c\cos \left( {\theta  + {{4\pi } \over 3}} \right)$$,

where
$${\theta  = {\pi  \over 9}}$$, then the angle between the vectors
$$a\widehat i + b\widehat j + c\widehat k$$ and $$b\widehat i + c\widehat j + a\widehat k$$ is :

A. 0
B. $${{\pi  \over 9}}$$
C. $${{{2\pi } \over 3}}$$
D. $${{\pi  \over 2}}$$

**Answer:** D

<details><summary>Solution</summary>

Let, $$\overrightarrow {{a_1}}  = a\widehat i + b\widehat j + c\widehat k$$

and $$\overrightarrow {{a_2}}  = b\widehat i + c\widehat j + a\widehat k$$

We know, Angle between two vectors

$$\cos \alpha  = {{\overrightarrow {{a_1}} \,.\,\overrightarrow {{a_2}} } \over {|\overrightarrow {{a_1}} \,|.|\,\overrightarrow {{a_2}} |}}$$

$$ = {{ab + bc + ac} \over {\sqrt {{a^2} + {b^2} + {c^2}} .\sqrt {{a^2} + {b^2} + {c^2}} }}$$

$$ = {{ab + bc + ac} \over {({a^2} + {b^2} + {c^2})}}$$

Given, $${a^2} + {b^2} + {c^2} = 1$$

$$ \therefore $$ $$\cos \alpha  = ab + bc + ac$$

$$ = ab\left( {{1 \over a} + {1 \over b} + {1 \over c}} \right)$$ .....(1)

Given, $$a\cos \theta  = b\cos \left( {\theta  + {{2\pi } \over 3}} \right) = c\cos \left( {\theta  + {{4\pi } \over 3}} \right) = \lambda $$ (Assume)

$$ \therefore $$ $${1 \over a} = {{\cos \theta } \over \lambda }$$

$${1 \over b} = {{\cos \left( {\theta  + {{2\pi } \over 3}} \right)} \over \lambda }$$

$${1 \over c} = {{\cos \left( {\theta  + {{4\pi } \over 3}} \right)} \over \lambda }$$

$$ \therefore $$ $${1 \over a} + {1 \over b} + {1 \over c} = {1 \over \lambda }\left[ {\cos \theta  + \cos \left( {\theta  + {{2\pi } \over 3}} \right) + \cos \left( {\theta  + {{4\pi } \over 3}} \right)} \right]$$

$$ = {1 \over \lambda }\left[ {\cos \theta  + 2\cos \left( {{{2\theta  + 2\pi } \over 2}} \right)\cos \left( {{{{{2\pi } \over 3}} \over 2}} \right)} \right]$$

$$ = {1 \over \lambda }\left[ {\cos \theta  + 2\cos (\theta  + \pi )\cos \left( {{\pi  \over 3}} \right)} \right]$$

$$ = {1 \over \lambda }\left[ {\cos \theta  + 2( - \cos \theta ) \times {1 \over 2}} \right]$$

$$ = {1 \over \lambda } \times 0$$

$$ = 0$$

Putting value of $$\lambda $$ in equation (1),

cos$$\alpha $$ = ab(0) = 0

$$ \Rightarrow $$ $$\alpha  = {\pi  \over 2}$$

</details>

---

### Q215. (JEE MAIN 2020 · medium)

The lines

$$\overrightarrow r  = \left( {\widehat i - \widehat j} \right) + l\left( {2\widehat i + \widehat k} \right)$$ and 

$$\overrightarrow r  = \left( {2\widehat i - \widehat j} \right) + m\left( {\widehat i + \widehat j + \widehat k} \right)$$

A. do not intersect for any values of $$l$$ and m
B. intersect for all values of $$l$$ and m
C. intersect when $$l$$ = 2 and m = $${1 \over 2}$$
D. intersect when $$l$$ = 1 and m = 2

**Answer:** A

<details><summary>Solution</summary>

L_{1} = $$\overrightarrow r  = \left( {\widehat i - \widehat j} \right) + l\left( {2\widehat i + \widehat k} \right)$$

= $$\widehat i\left( {1 + 2l} \right) + \widehat j\left( { - 1} \right) + \widehat k\left( l \right)$$

L_{2} = $$\overrightarrow r  = \left( {2\widehat i - \widehat j} \right) + m\left( {\widehat i + \widehat j + \widehat k} \right)$$

= $$\widehat i\left( {2 + m} \right) + \widehat j\left( {m - 1} \right) + \widehat k\left( { - m} \right)$$

Equating coefficient of $$\widehat i$$, $$\widehat j$$ and $$\widehat k$$ of L_{1}
 and L_{2}

2l + 1 = m + 2 ... (1)

–1 = –1 + m ...(2)

l = –m ...(3)

from (ii) m = 0

from (iii) $$l$$ = 0

These values of m and $$l$$ do not satisfy equation (1).

Hence the two lines do not intersect for any values of $$l$$ and m.

</details>

---

### Q216. (JEE MAIN 2020 · medium)

Let $$\overrightarrow a  = \widehat i - 2\widehat j + \widehat k$$ and $$\overrightarrow b  = \widehat i - \widehat j + \widehat k$$ be two
vectors. If $$\overrightarrow c $$ is a vector such that $$\overrightarrow b  \times \overrightarrow c  = \overrightarrow b  \times \overrightarrow a $$ and $$\overrightarrow c .\overrightarrow a  = 0$$, then $$\overrightarrow c .\overrightarrow b $$ is equal to

A. $$ - {1 \over 2}$$
B. $$ - {3 \over 2}$$
C. $${1 \over 2}$$
D. -1

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow a  = \widehat i - 2\widehat j + \widehat k$$

$$\overrightarrow b  = \widehat i - \widehat j + \widehat k$$

$$\left| {\overrightarrow a } \right|$$ = $$\sqrt 6 $$, $$\left| {\overrightarrow b } \right|$$ = $$\sqrt 3 $$

and $${\overrightarrow a .\overrightarrow b }$$ = 4

Given $$\overrightarrow b  \times \overrightarrow c  = \overrightarrow b  \times \overrightarrow a $$

$$ \Rightarrow $$ $${\left( {\overrightarrow b  \times \overrightarrow c } \right)}$$ - $${\left( {\overrightarrow b  \times \overrightarrow a } \right)}$$ = 0

$$ \Rightarrow $$ $${\overrightarrow b  \times \left( {\overrightarrow c  - \overrightarrow a } \right)}$$ = 0

$$ \therefore $$ $${\overrightarrow b \parallel \left( {\overrightarrow c  - \overrightarrow a } \right)}$$

$$ \Rightarrow $$ $${\left( {\overrightarrow c  - \overrightarrow a } \right) = \lambda \overrightarrow b }$$

$$ \Rightarrow $$ $${\overrightarrow c  = \overrightarrow a  + \lambda \overrightarrow b }$$

$$ \Rightarrow $$ $${\overrightarrow c .\overrightarrow a  = \overrightarrow a .\overrightarrow a  + \lambda \overrightarrow a .\overrightarrow b }$$

$$ \Rightarrow $$ 0 = $${{{\left| {\overrightarrow a } \right|}^2} + \lambda \left( {\overrightarrow a .\overrightarrow b } \right)}$$

$$ \Rightarrow $$ $$\lambda $$ = $${{{ - {{\left| {\overrightarrow a } \right|}^2}} \over {\overrightarrow a .\overrightarrow b }}}$$ = $${{ - 6} \over 4} =  - {3 \over 2}$$

$$ \therefore $$ $$\overrightarrow c $$ = $${\overrightarrow a  - {3 \over 2}\overrightarrow b }$$

$$ \Rightarrow $$ $$\overrightarrow c $$ = ($$\widehat i - 2\widehat j + \widehat k$$) - $${3 \over 2}$$($$\widehat i - \widehat j + \widehat k$$)

$$ \Rightarrow $$ $$\overrightarrow c $$ = $$ - {1 \over 2}\left( {\widehat i + \widehat j + \widehat k} \right)$$

$$ \therefore $$ $$\overrightarrow c .\overrightarrow b $$ = $$ - {1 \over 2}\left( {\widehat i + \widehat j + \widehat k} \right)$$($$\widehat i - \widehat j + \widehat k$$)

$$ \therefore $$ $$\overrightarrow c .\overrightarrow b $$ = $$ - {1 \over 2}$$

</details>

---

### Q217. (JEE MAIN 2020 · medium)

Let the volume of a parallelopiped whose
coterminous edges are given by

$$\overrightarrow u  = \widehat i + \widehat j + \lambda \widehat k$$, $$\overrightarrow v  = \widehat i + \widehat j + 3\widehat k$$ and

$$\overrightarrow w  = 2\widehat i + \widehat j + \widehat k$$ be 1 cu. unit. If $$\theta $$ be the angle between the
edges $$\overrightarrow u $$ and $$\overrightarrow w $$ , then cos$$\theta $$ can be :

A. $${7 \over {6\sqrt 3 }}$$
B. $${7 \over {6\sqrt 6 }}$$
C. $${5 \over 7}$$
D. $${5 \over {3\sqrt 3 }}$$

**Answer:** A

<details><summary>Solution</summary>

Volume of parallelopiped = 1

$$\left| {\left[ {\matrix{
   {\overrightarrow u } & {\overrightarrow v } & {\overrightarrow w }  \cr 

 } } \right]} \right|$$ = 1

$$ \Rightarrow $$ $$\left| {\matrix{
   1 & 1 & \lambda   \cr 
   1 & 1 & 3  \cr 
   2 & 1 & 1  \cr 

 } } \right|$$ = $$ \pm $$1

$$ \Rightarrow $$ $$\lambda $$ = 2, 4

$$\overrightarrow u  = \widehat i + \widehat j + 2 \widehat k$$ or 

$$\overrightarrow u  = \widehat i + \widehat j + 4 \widehat k$$

$$ \therefore $$ cos $$\theta $$ = $${{{\overrightarrow u .\overrightarrow w } \over {\left| {\overrightarrow u } \right|\left| {\overrightarrow w } \right|}}}$$

= $${{2 + 1 + 4} \over {\sqrt {18} \sqrt 6 }}$$ or $${{2 + 1 + 2} \over {\sqrt 6 \sqrt 6 }}$$

= $${7 \over {6\sqrt 3 }}$$ or $${5 \over 6}$$

</details>

---

### Q218. (JEE MAIN 2020 · medium)

Let $$\overrightarrow a $$
, $$\overrightarrow b $$
 and $$\overrightarrow c $$
 be three unit vectors such that

$$\overrightarrow a  + \vec b + \overrightarrow c  = \overrightarrow 0 $$. If $$\lambda  = \overrightarrow a .\vec b + \vec b.\overrightarrow c  + \overrightarrow c .\overrightarrow a $$ and

$$\overrightarrow d  = \overrightarrow a  \times \vec b + \vec b \times \overrightarrow c  + \overrightarrow c  \times \overrightarrow a $$, then the ordered pair, $$\left( {\lambda ,\overrightarrow d } \right)$$ is equal to :

A. $$\left( {{3 \over 2},3\overrightarrow a  \times \overrightarrow c } \right)$$
B. $$\left( { - {3 \over 2},3\overrightarrow c  \times \overrightarrow b } \right)$$
C. $$\left( { - {3 \over 2},3\overrightarrow a  \times \overrightarrow b } \right)$$
D. $$\left( {{3 \over 2},3\overrightarrow b  \times \overrightarrow c } \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$\overrightarrow a  + \vec b + \overrightarrow c  = \overrightarrow 0 $$

$$ \Rightarrow $$ $${\left| {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right|^2}$$ = 0

$$ \Rightarrow $$ $${{{\left| {\overrightarrow a } \right|}^2}}$$ + $${{{\left| {\overrightarrow b } \right|}^2}}$$ + $${{{\left| {\overrightarrow c } \right|}^2}}$$ + 
$${2\left( {\overrightarrow a .\overrightarrow b } \right)}$$ + $${2\left( {\overrightarrow b .\overrightarrow c } \right)}$$ + $${2\left( {\overrightarrow c .\overrightarrow {a} } \right)}$$ = 0

$$ \Rightarrow $$ 3 + $${2\left( {\overrightarrow a .\overrightarrow b  + \overrightarrow b .\overrightarrow c  + \overrightarrow c .\overrightarrow a } \right)}$$ = 0

$$ \Rightarrow $$ 3 + 2$$\lambda $$ = 0

$$ \Rightarrow $$ $$\lambda $$ = $$ - {3 \over 2}$$

$$\overrightarrow d  = \overrightarrow a  \times \vec b + \vec b \times \overrightarrow c  + \overrightarrow c  \times \overrightarrow a $$

= $${\overrightarrow a  \times \overrightarrow b  + \overrightarrow b  \times \left( { - \overrightarrow a  - \overrightarrow b } \right) + \left( { - \overrightarrow a  - \overrightarrow b } \right) \times \overrightarrow a }$$

= $${\overrightarrow a  \times \overrightarrow b  - \overrightarrow b  \times \overrightarrow a  + }$$ $${\overrightarrow b  \times \overrightarrow b  - \overrightarrow a  \times \overrightarrow a  - \overrightarrow b  \times \overrightarrow a }$$

= $${\overrightarrow a  \times \overrightarrow b  + \overrightarrow a  \times \overrightarrow b  + \overrightarrow a  \times \overrightarrow b }$$

= $${3\left( {\overrightarrow a  \times \overrightarrow b } \right)}$$

</details>

---

### Q219. (JEE MAIN 2020 · medium)

A vector $$\overrightarrow a  = \alpha \widehat i + 2\widehat j + \beta \widehat k\left( {\alpha ,\beta  \in R} \right)$$ lies in the plane of the vectors, $$\overrightarrow b  = \widehat i + \widehat j$$ and  $$\overrightarrow c  = \widehat i - \widehat j + 4\widehat k$$. If $$\overrightarrow a $$ bisects the angle between $$\overrightarrow b $$ and $$\overrightarrow c $$, then:

A. $$\overrightarrow a .\widehat i + 3 = 0$$
B. $$\overrightarrow a .\widehat k - 4 = 0$$
C. $$\overrightarrow a .\widehat i + 1 = 0$$
D. $$\overrightarrow a .\widehat k + 2 = 0$$

**Answer:** B

<details><summary>Solution</summary>

Angle bisector $$\overrightarrow a  = \lambda \left( {\widehat b + \widehat c} \right)$$

= $$\lambda \left( {{{\widehat i + \widehat j} \over {\sqrt 2 }} + {{\widehat i - \widehat j + 4\widehat k} \over {3\sqrt 2 }}} \right)$$

$$ \Rightarrow $$ $$\overrightarrow a  = {\lambda  \over {3\sqrt 2 }}\left( {4\widehat i + 2\widehat j + 4\widehat k} \right)$$

comparing with $$\overrightarrow a  = \alpha \widehat i + 2\widehat j + \beta \widehat k$$

$${{2\lambda } \over {3\sqrt 2 }}$$ = 2

$$ \Rightarrow $$ $$\lambda $$ = $${3\sqrt 2 }$$

$$ \therefore $$ $$\overrightarrow a  = \left( {4\widehat i + 2\widehat j + 4\widehat k} \right)$$

Then $$\overrightarrow a .\widehat k - 4 $$

= 4 - 4 = 0

</details>

---

### Q220. (JEE MAIN 2020 · easy)

If $$\overrightarrow x $$ and $$\overrightarrow y $$ be two non-zero vectors such that
$$\left| {\overrightarrow x  + \overrightarrow y } \right| = \left| {\overrightarrow x } \right|$$ and $${2\overrightarrow x  + \lambda \overrightarrow y }$$ is perpendicular to $${\overrightarrow y }$$,
then the value of $$\lambda $$ is _________ .


**Answer:** 1

<details><summary>Solution</summary>

$$\left| {\overrightarrow x  + \overrightarrow y } \right| = \left| {\overrightarrow x } \right|$$

Squaring both sides we get

$${\left| {\overrightarrow x } \right|^2} + 2\overrightarrow x .\overrightarrow y  + {\left| {\overrightarrow y } \right|^2} = {\left| {\overrightarrow x } \right|^2}$$

$$ \Rightarrow $$ $$2\overrightarrow x .\overrightarrow y  + \overrightarrow y .\overrightarrow y $$ = 0 ....(1)

Given $${2\overrightarrow x  + \lambda \overrightarrow y }$$ is perpendicular to $${\overrightarrow y }$$

$$ \therefore $$ $$\left( {2\overrightarrow x  + \lambda \overrightarrow y } \right).\overrightarrow y $$ = 0

$$ \Rightarrow $$ $$2\overrightarrow x .\overrightarrow y  + \lambda \overrightarrow y .\overrightarrow y $$ = 0 ....(2)

Comparing (1) & (2) we get, $$\lambda $$ = 1

</details>

---

### Q221. (JEE MAIN 2020 · medium)

If $$\overrightarrow a $$
and $$\overrightarrow b $$
are unit vectors, then the greatest value of

$$\sqrt 3 \left| {\overrightarrow a  + \overrightarrow b } \right| + \left| {\overrightarrow a  - \overrightarrow b } \right|$$ is_____.


**Answer:** 4

<details><summary>Solution</summary>

Let angle between $$\overrightarrow a $$ and $$\overrightarrow b $$
 be $$\theta $$.

$$\sqrt 3 \left| {\overrightarrow a  + \overrightarrow b } \right| + \left| {\overrightarrow a  - \overrightarrow b } \right|$$

= $$\sqrt 3 \left( {\sqrt {1 + 1 + 2\cos \theta } } \right)$$ + $$\left( {\sqrt {1 + 1 - 2\cos \theta } } \right)$$

= $$\sqrt 3 \left( {\sqrt {2 + 2\cos \theta } } \right)$$ + $$\left( {\sqrt {2 - 2\cos \theta } } \right)$$

= $$\sqrt 6 \left( {\sqrt {1 + \cos \theta } } \right)$$ + $$\sqrt 2 \left( {\sqrt {1 - \cos \theta } } \right)$$

= $$\sqrt 6 \left( {\sqrt {2{{\cos }^2}{\theta  \over 2}} } \right)$$ + $$\sqrt 2 \left( {\sqrt {2{{\sin }^2}{\theta  \over 2}} } \right)$$

= $$2\sqrt 3 \left| {\cos {\theta  \over 2}} \right|$$ + 2$$\left| {\sin {\theta  \over 2}} \right|$$

$$ \le $$ $$\sqrt {{{\left( {2\sqrt 3 } \right)}^2} + {{\left( 2 \right)}^2}} $$ = 4

**Note :** |x| = $$\sqrt {{x^2}} $$

|x - 1| = $$\sqrt {{{\left( {x - 1} \right)}^2}} $$

|sin x| = $$\sqrt {{{\sin }^2}x} $$

That is why $${\sqrt {{{\sin }^2}{\theta  \over 2}} }$$ = $$\left| {\sin {\theta  \over 2}} \right|$$ and $${\sqrt {{{\cos }^2}{\theta  \over 2}} }$$ = $$\left| {\cos {\theta  \over 2}} \right|$$

</details>

---

### Q222. (JEE MAIN 2020 · medium)

Let the vectors $$\overrightarrow a $$, $$\overrightarrow b $$, $$\overrightarrow c $$
 be such that

$$\left| {\overrightarrow a } \right| = 2$$, $$\left| {\overrightarrow b } \right| = 4$$
 and $$\left| {\overrightarrow c } \right| = 4$$. If the projection of

$$\overrightarrow b $$
 on $$\overrightarrow a $$
 is equal to the projection of $$\overrightarrow c $$
 on $$\overrightarrow a $$

and $$\overrightarrow b $$
 is perpendicular to $$\overrightarrow c $$,
 then the value of

$$\left| {\overrightarrow a  + \vec b - \overrightarrow c } \right|$$
 is ___________.


**Answer:** 6

<details><summary>Solution</summary>

Projection of $$\overrightarrow b $$
 on $$\overrightarrow a $$
= Projection of $$\overrightarrow c $$
 on $$\overrightarrow a $$

$$ \Rightarrow $$ $${{\overrightarrow b .\overrightarrow a } \over {\left| {\overrightarrow a } \right|}} = {{\overrightarrow c .\overrightarrow a } \over {\left| {\overrightarrow a } \right|}}$$

$$ \Rightarrow $$ $$\overrightarrow b .\overrightarrow a  = \overrightarrow c .\overrightarrow a $$

$$ \because $$ $$\overrightarrow b $$
 is perpendicular to $$\overrightarrow c $$

$$ \therefore $$ $$\overrightarrow b .\overrightarrow c  = 0$$

Let $$\left| {\overrightarrow a  + \vec b - \overrightarrow c } \right|$$ = k

Square both sides

k^{2} = $${{{\left( {\overrightarrow a } \right)}^2}}$$ + $${{{\left( {\overrightarrow b } \right)}^2}}$$ + $${{{\left( {\overrightarrow c } \right)}^2}}$$ + $$2\overrightarrow a .\overrightarrow b $$ - $$2\overrightarrow b .\overrightarrow c $$ - $$2\overrightarrow a .\overrightarrow c $$

$$ \Rightarrow $$ k^{2} = $${{{\left( {\overrightarrow a } \right)}^2}}$$ + $${{{\left( {\overrightarrow b } \right)}^2}}$$ + $${{{\left( {\overrightarrow c } \right)}^2}}$$

$$ \Rightarrow $$ k^{2} = 2^{2} + 4^{2} + 4^{2} = 36

$$ \Rightarrow $$ k = 6

</details>

---

### Q223. (JEE MAIN 2020 · medium)

If $$\overrightarrow a  = 2\widehat i + \widehat j + 2\widehat k$$,  then the value of

$${\left| {\widehat i \times \left( {\overrightarrow a  \times \widehat i} \right)} \right|^2} + {\left| {\widehat j \times \left( {\overrightarrow a  \times \widehat j} \right)} \right|^2} + {\left| {\widehat k \times \left( {\overrightarrow a  \times \widehat k} \right)} \right|^2}$$ is equal to____


**Answer:** 18

<details><summary>Solution</summary>

Let $$\overrightarrow a  = x\widehat i + y\widehat j + z\widehat k$$

Now $$\widehat i \times \left( {\overrightarrow a  \times \widehat i} \right) = \left( {\widehat i.\widehat i} \right)\overrightarrow a  - \left( {\widehat i.\overrightarrow a } \right)\widehat i$$

= $$y\widehat j + z\widehat k$$

Similarly $$\widehat j \times \left( {\overrightarrow a  \times \widehat j} \right) = x\widehat i + z\widehat k$$

$$\widehat k \times \left( {\overrightarrow a  \times \widehat k} \right) = x\widehat i + y\widehat j$$

Now $${\left| {y\widehat j + z\widehat k} \right|^2} + {\left| {x\widehat i + z\widehat k} \right|^2} + {\left| {x\widehat i + y\widehat j} \right|^2}$$

= $$2({x^2} + {y^2} + {z^2}) $$

Given $$\overrightarrow a  = 2\widehat i + \widehat j + 2\widehat k$$

$$ \therefore $$ x = 2, y = 1, z = 2

= 2(4 + 1 + 4) = 18

</details>

---

### Q224. (JEE MAIN 2020 · medium)

Let the position vectors of points 'A' and 'B' be

$$\widehat i + \widehat j + \widehat k$$ and $$2\widehat i + \widehat j + 3\widehat k$$, respectively. A point
'P' divides the line segment AB internally in the
ratio
$$\lambda $$ : 1 (
$$\lambda $$ > 0). If O is the origin and 

$$\overrightarrow {OB} .\overrightarrow {OP}  - 3{\left| {\overrightarrow {OA}  \times \overrightarrow {OP} } \right|^2} = 6$$, then
$$\lambda $$ is equal
to______.


**Answer:** 0.8

<details><summary>Solution</summary>

Let, $$\overrightarrow a $$ = $$\widehat i + \widehat j + \widehat k$$

and $$\overrightarrow b $$ = $$2\widehat i + \widehat j + 3\widehat k$$
![](https://imagex.cdn.examgoal.net/1kieyiayy/7317ad14-de38-4a7d-89d9-416e2ac5c709/a5a8e6a0-38c3-11eb-9f00-31ef2c482215/file-1kieyiayz-1940w.jpeg)

$$\overrightarrow {OB}  = \overrightarrow b $$

$$\overrightarrow {OP}  = {{\overrightarrow a  + \lambda \overrightarrow b } \over {1 + \lambda }}$$

$$\overrightarrow {OA}  = \overrightarrow a $$

$$ \therefore $$ $$\overrightarrow {OB} .\overrightarrow {OP}  - 3{\left| {\overrightarrow {OA}  \times \overrightarrow {OP} } \right|^2} = 6$$

$$ \Rightarrow $$ $$\overrightarrow b .{{\left( {\overrightarrow a  + \lambda \overrightarrow b } \right)} \over {1 + \lambda }} - 3\left| {\overrightarrow a  \times {{\left( {\overrightarrow a  + \lambda \overrightarrow b } \right)} \over {1 + \lambda }}} \right|$$ = 6

$$ \Rightarrow $$ $${{\overrightarrow b .\overrightarrow a  + \lambda \left( {\overrightarrow b .\overrightarrow b } \right)} \over {1 + \lambda }} - 3\left| {{{\overrightarrow a  \times \overrightarrow a  + \lambda \left( {\overrightarrow a  \times \overrightarrow b } \right)} \over {1 + \lambda }}} \right|$$ = 6

[ $${\overrightarrow b .\overrightarrow a }$$ = ($$2\widehat i + \widehat j + 3\widehat k$$).($$\widehat i + \widehat j + \widehat k$$)

         = 2 + 1 + 3 = 6

$${\overrightarrow b .\overrightarrow b }$$ = ($$2\widehat i + \widehat j + 3\widehat k$$).($$2\widehat i + \widehat j + 3\widehat k$$)

         = 4 + 1 + 9 = 14

$$\overrightarrow a  \times \overrightarrow b  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & 1 & 1  \cr 
   2 & 1 & 3  \cr 

 } } \right|$$

= (3 - 1)$${\widehat i}$$ - (3 - 2)$${\widehat j}$$ + (1 - 2)$${\widehat k}$$

= 2$${\widehat i}$$ - $${\widehat j}$$ - $${\widehat k}$$

$$ \therefore $$ $$\left| {\overrightarrow a  \times \overrightarrow b } \right|$$ = $$\sqrt {{2^2} + {{\left( { - 1} \right)}^2} + {{\left( { - 1} \right)}^2}} $$
 = $$\sqrt 6 $$]

$$ \Rightarrow $$ $${{6 + 14\lambda } \over {1 + \lambda }} - 3{\left| {{{\lambda \left( {\sqrt 6 } \right)} \over {1 + \lambda }}} \right|^2}$$ = 6

$$ \Rightarrow $$ $${{6 + 14\lambda } \over {1 + \lambda }} - {{3{\lambda ^2} \times 6} \over {{{\left( {1 + \lambda } \right)}^2}}}$$ = 6

$$ \Rightarrow $$ (14$$\lambda $$ + 6)($$\lambda $$ + 1)—18$$\lambda $$^{2} = 6($$\lambda $$ + 1)^{2}

$$ \Rightarrow $$ —4$$\lambda $$^{2}
 + 20$$\lambda $$ + 6 = 6$$\lambda $$^{2}
 + 12$$\lambda $$ + 6

$$ \Rightarrow $$ 10$$\lambda $$^{2} — 8$$\lambda $$ = 0

$$ \Rightarrow $$ $$\lambda $$(10$$\lambda $$ — 8) = 0

As given $$\lambda $$ > 0

$$ \therefore $$ $$\lambda $$ = $${8 \over {10}}$$ = 0.8

</details>

---

### Q225. (JEE MAIN 2020 · easy)

Let $$\overrightarrow a $$, $$\overrightarrow b $$ and $$\overrightarrow c $$ be three unit vectors such that

$${\left| {\overrightarrow a  - \overrightarrow b } \right|^2}$$ + $${\left| {\overrightarrow a  - \overrightarrow c } \right|^2}$$ = 8.

Then $${\left| {\overrightarrow a  + 2\overrightarrow b } \right|^2}$$ + $${\left| {\overrightarrow a  + 2\overrightarrow c } \right|^2}$$ is equal to ______.


**Answer:** 2

<details><summary>Solution</summary>

Given, $$\left| {\overrightarrow a } \right| = \left| {\overrightarrow b } \right| = \left| {\overrightarrow c } \right| = 1$$

$${\left| {\overrightarrow a  - \overrightarrow b } \right|^2}$$ + $${\left| {\overrightarrow a  - \overrightarrow c } \right|^2}$$ = 8

$$ \Rightarrow $$ $${\left| {\overrightarrow a } \right|^2} + {\left| {\overrightarrow b } \right|^2} - 2\overrightarrow a .\overrightarrow b  + {\left| {\overrightarrow a } \right|^2} + {\left| {\overrightarrow c } \right|^2} - 2\overrightarrow a .\overrightarrow c $$ = 8

$$ \Rightarrow $$ $$\overrightarrow a .\overrightarrow b  + \overrightarrow a .\overrightarrow c $$ = -2

Now, $${\left| {\overrightarrow a  + 2\overrightarrow b } \right|^2}$$ + $${\left| {\overrightarrow a  + 2\overrightarrow c } \right|^2}$$

= $${\left| {\overrightarrow a } \right|^2} + 4{\left| {\overrightarrow b } \right|^2} + 4\overrightarrow a .\overrightarrow b  + {\left| {\overrightarrow a } \right|^2} + 4{\left| {\overrightarrow c } \right|^2} + 4\overrightarrow a .\overrightarrow c $$

= 10 + 4$$\left( {\overrightarrow a .\overrightarrow b  + \overrightarrow a .\overrightarrow c } \right)$$

= 10 + 4(-2)

= 2

</details>

---

### Q226. (JEE MAIN 2020 · medium)

Let $$\overrightarrow a $$, $$\overrightarrow b $$ and $$\overrightarrow c $$ be three vectors such that $$\left| {\overrightarrow a } \right| = \sqrt 3 $$,
$$\left| {\overrightarrow b } \right| = 5,\overrightarrow b .\overrightarrow c  = 10$$ and the angle between  $$\overrightarrow b $$ and $$\overrightarrow c $$
is $${\pi  \over 3}$$. If $${\overrightarrow a }$$ is perpendicular to the vector $$\overrightarrow b  \times \overrightarrow c $$ , then $$\left| {\overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow c } \right)} \right|$$ is equal to _____.


**Answer:** 30

<details><summary>Solution</summary>

Given $$\left| {\overrightarrow a } \right| = \sqrt 3 $$,
$$\left| {\overrightarrow b } \right| = 5$$

Given $$\overrightarrow b .\overrightarrow c  = 10$$

And the angle between  $$\overrightarrow b $$ and $$\overrightarrow c $$
is $${\pi  \over 3}$$

$$ \therefore $$ $$bc\cos {\pi  \over 3}$$ = 10

$$ \Rightarrow $$ c = 4

$${\overrightarrow a }$$ is perpendicular to the vector $$\overrightarrow b  \times \overrightarrow c $$

$$ \therefore $$ $$\overrightarrow a .\left( {\overrightarrow b  \times \overrightarrow c } \right)$$ = 0 and  angle between them is $${\pi  \over 2}$$

Now $$\left| {\overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow c } \right)} \right|$$

= $$\left| {\overrightarrow a } \right|\left| {\overrightarrow b  \times \overrightarrow c } \right|\sin {\pi  \over 2}$$

= $$\left| {\overrightarrow a } \right|$$.$${\left| {\overrightarrow b } \right|.\left| {\overrightarrow c } \right|}$$$$\sin {\pi  \over 3}$$.1

= $$\sqrt 3  \times 5 \times 4 \times {{\sqrt 3 } \over 2}$$

= 30

</details>

---

### Q227. (JEE MAIN 2020 · medium)

If the vectors, $$\overrightarrow p  = \left( {a + 1} \right)\widehat i + a\widehat j + a\widehat k$$,

$$\overrightarrow q  = a\widehat i + \left( {a + 1} \right)\widehat j + a\widehat k$$ and

$$\overrightarrow r  = a\widehat i + a\widehat j + \left( {a + 1} \right)\widehat k\left( {a \in R} \right)$$

are coplanar
and $$3{\left( {\overrightarrow p .\overrightarrow q } \right)^2} - \lambda \left| {\overrightarrow r  \times \overrightarrow q } \right|^2 = 0$$, then the value of $$\lambda $$ is ______.


**Answer:** 1

<details><summary>Solution</summary>

$$ \because $$ $$\overrightarrow p$$, $$\overrightarrow q$$, $$\overrightarrow r$$ are coplanar

$$ \therefore $$ $$\left[ {\matrix{
   {\overrightarrow p } & {\overrightarrow q } & {\overrightarrow r }  \cr 

 } } \right]$$ = 0

$$ \Rightarrow $$ $$\left| {\matrix{
   {a + 1} & a & a  \cr 
   a & {a + 1} & a  \cr 
   a & a & {a + 1}  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ (a + 1) + a + a = 0

$$ \Rightarrow $$ a = $$ - {1 \over 3}$$

$$\overrightarrow p .\overrightarrow q $$ = $${1 \over 9}\left( { - 2 - 2 + 1} \right)$$ = $$ - {1 \over 3}$$

$$\overrightarrow r  \times \overrightarrow q $$ = $${1 \over 9}\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   { - 1} & 2 & { - 1}  \cr 
   { - 1} & { - 1} & 2  \cr 

 } } \right|$$

= $${1 \over 9}\left( {3\widehat i + 3\widehat j + 3\widehat k} \right)$$

= $${{\widehat i + \widehat j + \widehat k} \over 3}$$

$$ \Rightarrow $$ $${\left| {\overrightarrow r  \times \overrightarrow q } \right|^2} = {1 \over 3}$$

Also $$3{\left( {\overrightarrow p .\overrightarrow q } \right)^2} - \lambda \left| {\overrightarrow r  \times \overrightarrow q } \right|^2 = 0$$

$$ \Rightarrow $$ $$3\left( {{1 \over 9}} \right) - \lambda \left( {{1 \over 3}} \right)$$ = 0

 $$ \Rightarrow $$ $$\lambda $$ = 1

</details>

---

### Q228. (JEE ADVANCED 2020 · hard)

Let a and b be positive real numbers. Suppose $$PQ = a\widehat i + b\widehat j$$ and $$PS = a\widehat i - b\widehat j$$ are adjacent sides of a parallelogram PQRS. Let u and v be the projection vectors of $$w = \widehat i + \widehat j$$ along PQ and PS, respectively. If |u| + |v| = |w| and if the area of the parallelogram PQRS is 8, then which of the following statements is/are TRUE?

A. a + b = 4
B. a $$-$$ b = 2
C. The length of the diagonal PR of the parallelogram PQRS is 4
D. w is an angle bisector of the vectors PQ and PS

**Answer:** A

<details><summary>Solution</summary>

Given vectors $$PQ = a\widehat i + b\widehat j$$ and $$PS = a\widehat i - b\widehat j$$ are adjacent sides of a parallelogram PQRS, so area of parallelogram PQRS = 

|PQ $$ \times $$ PS| = 2ab = 8 (given)

$$ \therefore $$ ab = 4 ......(i)

According to the question,

|u| = |projection vector of w = $$\widehat i$$ + $$\widehat j$$ along PQ|

$$ = \left| {{{(\widehat i + \widehat j)\,.\,(a\widehat i + b\widehat j)} \over {\sqrt {{a^2} + {b^2}} }}} \right| = {{|a + b|} \over {\sqrt {{a^2} + {b^2}} }}$$

and, similarly, |v| = |projection vector of $$w = \widehat i + \widehat j$$ along PS|

$$ = \left| {{{(\widehat i + \widehat j)\,.\,(a\widehat i + b\widehat j)} \over {\sqrt {{a^2} + {b^2}} }}} \right|$$

$$ = {{|a - b|} \over {\sqrt {{a^2} + {b^2}} }} \Rightarrow |u| + |v|\, = \,|w|$$

$$ \Rightarrow {{|a + b|} \over {\sqrt {{a^2} + {b^2}} }} + {{|a - b|} \over {\sqrt {{a^2} + {b^2}} }} = \sqrt 2 $$

$$ \Rightarrow |a + b| + |a - b| = \sqrt 2 \sqrt {{a^2} + {b^2}} $$

If a $$ \ge $$ b $$ \ge $$ 0, then $$2a = \sqrt 2 \sqrt {{a^2} + {b^2}} $$

$$ \Rightarrow 4{a^2} = 2{a^2} + 2{b^2} \Rightarrow {a^2} = {b^2}$$

$$ \Rightarrow a = b$$ ....(ii)

From Eqs. (i) and (ii), we get

$$a = 2 = b \Rightarrow a + b = 4$$

and the length of diagonal PR

$$ = |a\widehat i + b\widehat j + a\widehat i - b\widehat j|$$

$$ = |2a\widehat i| = 2a = 4$$

And, the angle bisector of vector PQ and PS is along the vector

$$ \pm {\lambda  \over {\sqrt {{a^2} + {b^2}} }}((a\widehat i + b\widehat j) \pm (a\widehat i - b\widehat j))$$

</details>

---

### Q229. (JEE MAIN 2019 · medium)

Let $$\alpha $$ $$ \in $$ R and the three vectors 

$$\overrightarrow a  = \alpha \widehat i + \widehat j + 3\widehat k$$, $$\overrightarrow b  = 2\widehat i + \widehat j - \alpha \widehat k$$ 

and $$\overrightarrow c  = \alpha \widehat i - 2\widehat j + 3\widehat k$$. 

Then the set
S = {$$\alpha $$ :
$$\overrightarrow a $$ ,
$$\overrightarrow b $$ and
$$\overrightarrow c $$ are coplanar} :

A. contains exactly two numbers only one of which is positive
B. is singleton
C. contains exactly two positive numbers
D. is empty

**Answer:** D

<details><summary>Solution</summary>

Since these vectors are coplanar then,

$$\left| {\matrix{
   \alpha  & 1 & 3  \cr 
   2 & 1 & { - \alpha }  \cr 
   \alpha  & { - 2} & 3  \cr 

 } } \right| = 0$$

Now, $$\alpha (3 - 2\alpha ) - 1\left( {6 + {\alpha ^2}} \right) + 3\left( { - 4 - \alpha } \right) = 0$$

$$ - 3{\alpha ^2} - 18 = 0$$ $$ \Rightarrow $$ $${\alpha ^2}$$ = -6

</details>

---

### Q230. (JEE MAIN 2019 · medium)

If the volume of parallelopiped formed by the vectors $$\widehat i + \lambda \widehat j + \widehat k$$, $$\widehat j + \lambda \widehat k$$ and $$\lambda \widehat i + \widehat k$$ is minimum, then $$\lambda $$ is
equal to :

A. $$ - {1 \over {\sqrt 3 }}$$
B. $${\sqrt 3 }$$
C. $$-{\sqrt 3 }$$
D. $$  {1 \over {\sqrt 3 }}$$

**Answer:** D

<details><summary>Solution</summary>

$$V = \left[ {\overrightarrow a \overrightarrow b \overrightarrow c } \right] = \left| {\matrix{
   1 & \lambda  & 1  \cr 
   0 & 1 & \lambda   \cr 
   \lambda  & 0 & 1  \cr 

 } } \right|$$

$$ \Rightarrow 1 - \lambda \left( { - {\lambda ^2}} \right) + 1.\left( {0 - \lambda } \right) = {\lambda ^3} - \lambda  + 1$$

Whose minimum value occur at $$\lambda $$ = $${1 \over {\sqrt 3 }}$$

</details>

---

### Q231. (JEE MAIN 2019 · medium)

Let $$\overrightarrow a  = 3\widehat i + 2\widehat j + 2\widehat k$$ and $$\overrightarrow b  = \widehat i + 2\widehat j - 2\widehat k$$ be two vectors. If a vector perpendicular to both the vectors
$$\overrightarrow a  + \overrightarrow b $$ and $$\overrightarrow a  - \overrightarrow b $$ has the magnitude 12 then one such vector is :

A. $$4\left( {2\widehat i - 2\widehat j - \widehat k} \right)$$
B. $$4\left( { - 2\widehat i - 2\widehat j + \widehat k} \right)$$
C. $$4\left( {2\widehat i + 2\widehat j + \widehat k} \right)$$
D. $$4\left( {2\widehat i + 2\widehat j - \widehat k} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Required vector is $\overrightarrow r$ = $$\lambda \left( {\left( {\overline a  + \overline b } \right) \times \left( {\overline a  - \overline b } \right)} \right)$$

$$ \Rightarrow \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   4 & 4 & 0  \cr 
   2 & 0 & 4  \cr 

 } } \right| = \lambda \left( {16\widehat i - 16\widehat j - 8\widehat k} \right)$$

$$ \Rightarrow \overrightarrow r  = 8\lambda \left( {2\widehat i - 2\widehat j - \widehat k} \right) = \left| {\overrightarrow r } \right|$$

$$ \Rightarrow \left| {8\lambda } \right|.3 \Rightarrow 8\lambda  =  \pm 4$$

$$ \Rightarrow \overrightarrow r  =  \pm 4\left( {2\widehat i - 2\widehat j - \widehat k} \right)$$

</details>

---

### Q232. (JEE MAIN 2019 · medium)

The distance of the point having position vector $$ - \widehat i + 2\widehat j + 6\widehat k$$
 from the straight line passing through the point
(2, 3, – 4) and parallel to the vector, $$6\widehat i + 3\widehat j - 4\widehat k$$ is :

A. 6
B. 7
C. $$2\sqrt {13} $$
D. $$4\sqrt 3 $$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jf7697gjy6exnnu/54fac0ab-c1ab-4de8-97ed-5fc06bb770a2/813e86a0-a81c-11e9-a277-6507805b1ccf/file-jf7697gjy6exnnv-1580w.jpg)

$$AD = \left| {{{\overrightarrow {AP} .\overrightarrow n } \over {\left| {\overrightarrow n } \right|}}} \right| = \sqrt {61} $$

$$ \Rightarrow PD = \sqrt {A{P^2} - A{D^2}} $$

$$ = \sqrt {110 - 61} $$

= 7

</details>

---

### Q233. (JEE MAIN 2019 · medium)

Let A (3, 0, –1), B(2, 10, 6) and C(1, 2, 1) be the vertices of a triangle and M be the midpoint of AC. If G
divides BM in the ratio, 2 : 1, then cos ($$\angle $$GOA) (O being the origin) is equal to :

A. $${1 \over {\sqrt {15} }}$$
B. $${1 \over {6\sqrt {10} }}$$
C. $${1 \over {\sqrt {30} }}$$
D. $${1 \over {2\sqrt {15} }}$$

**Answer:** A

<details><summary>Solution</summary>

G is the centroid of $$\Delta $$ABC

![](https://imagex.cdn.examgoal.net/jf7697gjy9ucc7s/b38ce222-ab20-40d0-831b-6bbedd18c935/1c6cd580-a9ff-11e9-a277-6507805b1ccf/file-jf7697gjy9ucc7t-1580w.jpg)

$$OG = \sqrt {4 + 16 + 4} $$, OA = $$\sqrt {9 + 1} $$

$$AG = \sqrt {1 + 16 + 9} $$

$$\cos \theta  = {{24 + 10 - 26} \over {2\sqrt {24} \sqrt {10} }}$$

$$ \Rightarrow {8 \over {2\sqrt {8 \times 3 \times 2 \times 5} }}$$

$$ \Rightarrow {4 \over {4\sqrt {15} }} = {1 \over {\sqrt {15} }}$$

</details>

---

### Q234. (JEE MAIN 2019 · easy)

If a unit vector $$\overrightarrow a $$ makes angles $$\pi $$/3 with $$\widehat i$$ , $$\pi $$/ 4
with $$\widehat j$$ and $$\theta $$$$ \in $$(0, $$\pi $$) with $$\widehat k$$, then a value of $$\theta $$
is :-

A. $${{5\pi } \over {6}}$$
B. $${{5\pi } \over {12}}$$
C. $${{2\pi } \over {3}}$$
D. $${{\pi } \over {4}}$$

**Answer:** C

<details><summary>Solution</summary>

A unit vector $$\overrightarrow a $$ makes angles $$\pi $$/3 with $$\widehat i$$

$$ \therefore $$ $$\alpha $$ = $$\pi $$/3

 and $$\pi $$/ 4
with $$\widehat j$$ 

$$ \therefore $$ $$\beta $$ = $$\pi $$/ 4

and $$\theta $$$$ \in $$(0, $$\pi $$) with $$\widehat k$$

$$ \therefore $$ $$\gamma $$ = $$\theta $$

We also know,

$${\cos ^2}\alpha  + {\cos ^2}\beta  + {\cos ^2}\gamma $$ = 1

$$ \Rightarrow $$ $${\cos ^2}{\pi  \over 3} + {\cos ^2}{\pi  \over 4} + {\cos ^2}\theta $$ = 1

$$ \Rightarrow $$ $${1 \over 4} + {1 \over 2} + {\cos ^2}\theta $$ = 1

$$ \Rightarrow $$ $${\cos ^2}\theta $$ = $$ \pm {1 \over 2}$$

$$ \Rightarrow $$ $$\theta $$ = $${\pi  \over 3}$$ or $${{2\pi } \over {3}}$$

</details>

---

### Q235. (JEE MAIN 2019 · medium)

Let $$\overrightarrow \alpha   = 3\widehat i + \widehat j$$ and $$\overrightarrow \beta   = 2\widehat i - \widehat j + 3 \widehat k$$
. If $$\overrightarrow \beta   = {\overrightarrow \beta  _1} - \overrightarrow {{\beta _2}} $$,
where $${\overrightarrow \beta  _1}$$
is parallel to $$\overrightarrow \alpha  $$ and $$\overrightarrow {{\beta _2}} $$
is perpendicular
to $$\overrightarrow \alpha  $$ , then $${\overrightarrow \beta  _1} \times \overrightarrow {{\beta _2}} $$ 
is equal to

A. $$ 3\widehat i - 9\widehat j - 5\widehat k$$
B. $${1 \over 2}$$($$ - 3\widehat i + 9\widehat j + 5\widehat k$$)
C. $$ - 3\widehat i + 9\widehat j + 5\widehat k$$
D. $${1 \over 2}$$($$ 3\widehat i - 9\widehat j + 5\widehat k$$)

**Answer:** B

<details><summary>Solution</summary>

Given $$\overrightarrow \alpha   = 3\widehat i + \widehat j$$

$$\overrightarrow \beta   = 2\widehat i - \widehat j + 3 \widehat k$$

$${\overrightarrow \beta  _1}$$
is parallel to $$\overrightarrow \alpha  $$

$$ \therefore $$ $${\overrightarrow \beta  _1}$$ = $$\lambda $$ $$\overrightarrow \alpha$$

$$ \Rightarrow $$ $${\overrightarrow \beta  _1}$$ = $$3\lambda \widehat i + \lambda \widehat j$$

$$\overrightarrow {{\beta _2}} $$
is perpendicular
to $$\overrightarrow \alpha  $$

$$\overrightarrow {{\beta _2}} $$ . $$\overrightarrow \alpha$$ = 0

Let $$\overrightarrow {{\beta _2}} $$ = $$x\widehat i + y\widehat j + z\widehat k$$

$$ \therefore $$ ($$x\widehat i + y\widehat j + z\widehat k$$).($$3\widehat i + \widehat j$$) = 0

$$ \Rightarrow $$ 3x + y = 0

$$ \Rightarrow $$ y = -3x

$$ \therefore $$ $$\overrightarrow {{\beta _2}} $$ = $$x\widehat i -3x\widehat j + z\widehat k$$

Given $$\overrightarrow \beta   = {\overrightarrow \beta  _1} - \overrightarrow {{\beta _2}} $$

$$ \Rightarrow $$ $$(2\widehat i - \widehat j + 3 \widehat k$$) = ($$3\lambda \widehat i + \lambda \widehat j$$) - ($$x\widehat i -3x\widehat j + z\widehat k$$)

= $$\left( {3\lambda  - x} \right)\widehat i + \left( {\lambda  + 3x} \right)\widehat j - z\widehat k$$

$$ \therefore $$ 3$$\lambda $$ - x = 2 ...(1)

$$\lambda $$ + 3x = -1.....(2)

z = -3

Solving (1) and (2), we get

$$\lambda $$ = $${1 \over 2}$$ and x = $$-{1 \over 2}$$

$$ \therefore $$ $${\overrightarrow \beta  _1}$$ = $${3 \over 2}\widehat i + {1 \over 2}\widehat j$$

and $$\overrightarrow {{\beta _2}} $$ = $$ - {1 \over 2}\widehat i + {3 \over 2}\widehat j - 3\widehat k$$

$${\overrightarrow \beta  _1} \times {\overrightarrow \beta  _2} = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   {{3 \over 2}} & {{1 \over 2}} & 0  \cr 
   { - {1 \over 2}} & {{3 \over 2}} & { - 3}  \cr 

 } } \right|$$

= $${1 \over 2}$$($$ - 3\widehat i + 9\widehat j + 5\widehat k$$)

</details>

---

### Q236. (JEE MAIN 2019 · medium)

Let $$\mathop a\limits^ \to   = 3\mathop i\limits^ \wedge   + 2\mathop j\limits^ \wedge   + x\mathop k\limits^ \wedge  $$ and $$\mathop b\limits^ \to   = \mathop i\limits^ \wedge   - \mathop j\limits^ \wedge   + \mathop k\limits^ \wedge  $$
, for some real x. Then $$\left| {\mathop a\limits^ \to   \times \mathop b\limits^ \to  } \right|$$ = r
 is possible if :

A. 0  < r < $$\sqrt {{3 \over 2}} $$
B. $$3\sqrt {{3 \over 2}}  < r < 5\sqrt {{3 \over 2}} $$
C. $$ r \ge 5\sqrt {{3 \over 2}} $$
D. $$\sqrt {{3 \over 2}}  < r \le 3\sqrt {{3 \over 2}} $$

**Answer:** C

<details><summary>Solution</summary>

$$\overrightarrow a  \times \overrightarrow b  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & 2 & x  \cr 
   1 & { - 1} & 1  \cr 

 } } \right|$$

= (2 + x)$${\widehat i}$$ + (3 - x)$${\widehat j}$$ - 5$${\widehat k}$$

$$\left| {\overrightarrow a  \times \overrightarrow b } \right|$$ = r

= $$\sqrt {{{\left( {2 + x} \right)}^2} + {{\left( {x - 3} \right)}^2} + {{\left( { - 5} \right)}^2}} $$

$$ \Rightarrow $$ r = $$\sqrt {4 + 4x + {x^2} + {x^2} + 9 - 6x + 25} $$

= $$\sqrt {2{x^2} - 2x + 38} $$

= $$\sqrt {2\left( {{x^2} - x + {1 \over 4}} \right) + 38 - {1 \over 2}} $$

= $$\sqrt {2{{\left( {x - {1 \over 2}} \right)}^2} + {{75} \over 2}} $$

$$ \Rightarrow $$  r $$ \ge $$ $$\sqrt {{{75} \over 2}} $$

$$ \Rightarrow $$ $$ r \ge 5\sqrt {{3 \over 2}} $$

</details>

---

### Q237. (JEE MAIN 2019 · medium)

Let  $$\overrightarrow a $$, $$\overrightarrow b $$ and $$\overrightarrow c $$ be three unit vectors, out of which vectors $$\overrightarrow b $$ and $$\overrightarrow c $$ are non-parallel. If $$\alpha $$ and $$\beta $$ are the angles which vector $$\overrightarrow a $$ makes with vectors $$\overrightarrow b $$ and $$\overrightarrow c $$ respectively and $$\overrightarrow a $$ $$ \times $$ ($$\overrightarrow b $$ $$ \times $$ $$\overrightarrow c $$) = $${1 \over 2}\overrightarrow b $$,  then $$\left| {\alpha  - \beta } \right|$$ is equal to :

A. 90^{o}
B. 30^{o}
C. 45^{o}
D. 60^{o}

**Answer:** B

<details><summary>Solution</summary>

$$\left( {\overrightarrow a .\overrightarrow c } \right)\overrightarrow b  - \left( {\overrightarrow a .\overrightarrow b } \right).\overrightarrow c  = {1 \over 2}\overrightarrow b $$

$$ \because $$  $$\overrightarrow b \,\,$$ &  $$\overrightarrow c \,\,$$  are linearly independent

$$ \therefore $$  $$\overrightarrow a \,$$.$$\overrightarrow c \,$$ = $${1 \over 2}$$  &  $$\overrightarrow a .\overrightarrow b $$ = 0

(All given vectors are unit vectors)

$$ \therefore $$  $$\overrightarrow a $$^$$\overrightarrow c $$ = 60^{o}   &   $$\overrightarrow a $$^$$\overrightarrow b $$ = 90^{o}

$$ \therefore $$  $$\left| {\alpha  - \beta } \right| = {30^o}$$

</details>

---

### Q238. (JEE MAIN 2019 · medium)

The sum of the distinct real values of $$\mu $$, for which the vectors, $$\mu \widehat i + \widehat j + \widehat k,$$   $$\widehat i + \mu \widehat j + \widehat k,$$   $$\widehat i + \widehat j + \mu \widehat k$$  are co-planar, is :

A. 2
B. $$-$$1
C. 0
D. 1

**Answer:** B

<details><summary>Solution</summary>

$$\left| {\matrix{
   \mu  & 1 & 1  \cr 
   1 & \mu  & 1  \cr 
   1 & 1 & \mu   \cr 

 } } \right| = 0$$

$$\mu \left( {{\mu ^2} - 1} \right) - 1\left( {\mu  - 1} \right) + 1\left( {1 - \mu } \right) = 0$$

$${\mu ^3} - \mu  - \mu  + 1 + 1\mu  = 0$$

$${\mu ^3} - 3\mu  + 2 = 0$$

$${\mu ^3} - 1 - 3\left( {\mu  - 1} \right) = 0$$

$$u = 1,\,\,{\mu ^2} + \mu  - 2 = 0$$

$$\mu  = 1,\,\,\mu  =  - 2$$

sum of distinct solutions $$=$$ $$-$$ 1

</details>

---

### Q239. (JEE MAIN 2019 · easy)

Let $$\sqrt 3 \widehat i + \widehat j,$$    $$\widehat i + \sqrt 3 \widehat j$$  and   $$\beta \widehat i + \left( {1 - \beta } \right)\widehat j$$ respectively be the position vectors of the points A, B and C with respect to the origin O. If the distance of C from the bisector of the acute angle between OA and OB is  $${3 \over {\sqrt 2 }}$$, then the sum of all possible values of $$\beta $$ is :

A. 4
B. 1
C. 2
D. 3

**Answer:** B

<details><summary>Solution</summary>

Angle bisector is x $$-$$ y = 0

$$ \Rightarrow $$  $${{\left| {\beta  - \left( {1 - \beta } \right)} \right|} \over {\sqrt 2 }} = {3 \over {\sqrt 2 }}$$

$$ \Rightarrow $$  $$\left| {2\beta  - 1} \right| = 3$$

$$ \Rightarrow $$  $$\beta $$ = 2 or $$-$$ 1

</details>

---

### Q240. (JEE MAIN 2019 · medium)

Let  $$\overrightarrow a  = \widehat i + 2\widehat j + 4\widehat k,$$ $$\overrightarrow b  = \widehat i + \lambda \widehat j + 4\widehat k$$ and $$\overrightarrow c  = 2\widehat i + 4\widehat j + \left( {{\lambda ^2} - 1} \right)\widehat k$$ be coplanar vectors. Then the non-zero vector  $$\overrightarrow a  \times \overrightarrow c $$ is :

A. $$ - 10\widehat i - 5\widehat j$$
B. $$ - 10\widehat i + 5\widehat j$$
C. $$ - 14\widehat i + 5\widehat j$$
D. $$ - 14\widehat i - 5\widehat j$$

**Answer:** B

<details><summary>Solution</summary>

$$\left[ {\overrightarrow a \,\,\overrightarrow b \,\,\overrightarrow c } \right] = 0$$

$$ \Rightarrow \left| {\matrix{
   1 & 2 & 4  \cr 
   1 & \lambda  & 4  \cr 
   2 & 4 & {{\lambda ^2} - 1}  \cr 

 } } \right| = 0$$

$$ \Rightarrow {\lambda ^3} - 2{\lambda ^2} - 9\lambda  + 18 = 0$$

$$ \Rightarrow {\lambda ^2}\left( {\lambda  - 2} \right) - 9\left( {\lambda  - 2} \right) = 0$$

$$ \Rightarrow \left( {\lambda  - 3} \right)\left( {\lambda  + 3} \right)\left( {\lambda  - 2} \right) = 0$$

$$ \Rightarrow \lambda  = 2,3, - 3$$

So,   $$\lambda $$ = 2 (as   $$\overrightarrow a $$ is parallel to $$\overrightarrow c $$  for $$\lambda $$ = $$ \pm $$3)

Hence   $$\overrightarrow a  \times \overrightarrow c  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & 2 & 4  \cr 
   2 & 4 & 3  \cr 

 } } \right|$$

$$ =  - 10\widehat i + 5\widehat j$$

</details>

---

### Q241. (JEE MAIN 2019 · easy)

If $$\overrightarrow \alpha  $$ = $$\left( {\lambda  - 2} \right)\overrightarrow a  + \overrightarrow b $$  and  $$\overrightarrow \beta   = \left( {4\lambda  - 2} \right)\overrightarrow a  + 3\overrightarrow b $$ be two given vectors $$\overrightarrow a $$ and $$\overrightarrow b $$ are non-collinear. The value of $$\lambda $$ for which vectors $$\overrightarrow \alpha  $$ and $$\overrightarrow \beta  $$ are collinear, is -

A. 4
B. 3
C. $$-$$3
D. $$-$$4

**Answer:** D

<details><summary>Solution</summary>

$$\overrightarrow \alpha   = \left( {\lambda  - 2} \right)\overrightarrow \alpha   + \overrightarrow b $$

$$\overrightarrow \beta   = \left( {4\lambda  - 2} \right)\overrightarrow \alpha   + 3\overrightarrow b $$

$${{\lambda  - 2} \over {4\lambda  - 2}} = {1 \over 3}$$

$$3\lambda  - 6 = 4\lambda  - 2$$

$$\lambda  =  - 4$$

</details>

---

### Q242. (JEE MAIN 2019 · easy)

Let $$\overrightarrow a  = 2\widehat i + {\lambda _1}\widehat j + 3\widehat k,\,\,$$   $$\overrightarrow b  = 4\widehat i + \left( {3 - {\lambda _2}} \right)\widehat j + 6\widehat k,$$  and  $$\overrightarrow c  = 3\widehat i + 6\widehat j + \left( {{\lambda _3} - 1} \right)\widehat k$$  be three vectors such that $$\overrightarrow b  = 2\overrightarrow a $$ and $$\overrightarrow a $$ is   perpendicular to $$\overrightarrow c $$. Then a possible value of $$\left( {{\lambda _1},{\lambda _2},{\lambda _3}} \right)$$ is :

A. (1, 5, 1)
B. (1, 3, 1)
C. $$\left( { - {1 \over 2},4,0} \right)$$
D. $$\left( {{1 \over 2},4, - 2} \right)$$

**Answer:** C

<details><summary>Solution</summary>

Given $$\overrightarrow b  = 2\overrightarrow a $$

$$ \therefore $$ $$4\widehat i + \left( {3 - {\lambda _2}} \right)\widehat j + 6\widehat k = 4\widehat i + 2{\lambda _1}\widehat j + 6\widehat k$$

$$ \Rightarrow 3 - {\lambda _2} = 2{\lambda _1} \Rightarrow 2{\lambda _1} + {\lambda _2} = 3\,\,...(1)$$

Given $$\overrightarrow a $$ is   perpendicular to $$\overrightarrow c $$ 

$$ \therefore $$ $$\overrightarrow a .\overrightarrow c  = 0$$

$$ \Rightarrow 6 + 6{\lambda _1} + 3\left( {{\lambda _3} - 1} \right) = 0$$

$$ \Rightarrow 2{\lambda _1} + {\lambda _3} =  - 1\,\,\,\,\,\,\,\,\,\,...(2)$$

Now $$\left( {{\lambda _1},{\lambda _2},{\lambda _3}} \right) = \left( {{\lambda _1},3 - 2{\lambda _1}, - 1 - 2{\lambda _1}} \right)$$

By checking each option you can see,

when $${\lambda _1}$$ = $$ - {1 \over 2}$$

then $${\lambda _2}$$ = $$3 - 2{\lambda _1}$$ = 3 + 1 = 4

and $${\lambda _3}$$ = $$-1 - 2{\lambda _1}$$ = - 1 + 1 = 0

</details>

---

### Q243. (JEE MAIN 2019 · medium)

Let  $$\overrightarrow a  = \widehat i + \widehat j + \sqrt 2 \widehat k,$$   $$\overrightarrow b  = {b_1}\widehat i + {b_2}\widehat j + \sqrt 2 \widehat k$$,    $$\overrightarrow c  = 5\widehat i + \widehat j + \sqrt 2 \widehat k$$   be three vectors such that the projection vector of  $$\overrightarrow b $$  on  $$\overrightarrow a $$  is  $$\overrightarrow a $$. 

If   $$\overrightarrow a  + \overrightarrow b $$   is perpendicular to  $$\overrightarrow c $$  ,      then  $$\left| {\overrightarrow b } \right|$$  is equal to :

A. $$\sqrt {32} $$
B. 6
C. $$\sqrt {22} $$
D. 4

**Answer:** B

<details><summary>Solution</summary>

Projection of $$\overrightarrow b $$ on $$\overrightarrow a $$ is $$\overrightarrow a $$

$$ \therefore $$   $${{\overrightarrow b  \cdot \overrightarrow a } \over {\left| {\overrightarrow a } \right|}} = \left| {\overrightarrow a } \right|$$

$$ \Rightarrow $$  $${{{b_1} + {b_2} + 2} \over 2} = 2$$

$$ \Rightarrow $$  $${b_1} + {b_2} = 2\,\,\,\,\,\,\,\,\,\,\,....(1)$$

and $$\overrightarrow a $$ + $$\overrightarrow b $$ is perpendicular to $$\overrightarrow c $$

$$ \Rightarrow $$  $$\left( {\overrightarrow a  + \overrightarrow b } \right) \cdot \overrightarrow c  = 0$$

$$ \Rightarrow $$  $$5\left( {{b_1} + 1} \right) + \left( {{b_2} + 1} \right) + \sqrt 2 \left( {2\sqrt 2 } \right) = 0$$

$$ \Rightarrow $$  $$5{b_1} + {b_2} + 10 = 0\,\,\,\,\,\,\,\,\,\,......(2)$$

solving (1) & (2)

b_{1} $$=$$ $$-$$ 3  and  b_{2} $$=$$ 5

$$ \Rightarrow $$  $$\left| {\overrightarrow b } \right| = \sqrt {9 + 25 + 2}  = 6$$

</details>

---

### Q244. (JEE MAIN 2019 · medium)

Let $$\overrightarrow a $$ = $$\widehat i - \widehat j$$, $$\overrightarrow b $$ = $$\widehat i + \widehat j + \widehat k$$ and $$\overrightarrow c $$ 

be a vector such that $$\overrightarrow a $$ × $$\overrightarrow c $$ + $$\overrightarrow b $$ = $$\overrightarrow 0 $$ 

and $$\overrightarrow a $$ . $$\overrightarrow c $$ = 4, then |$$\overrightarrow c $$|^{2} is equal to :

A. 8
B. $$19 \over 2$$
C. 9
D. $$17 \over 2$$

**Answer:** B

<details><summary>Solution</summary>

Given that, 

$$\overrightarrow a  \times \overrightarrow c  + \overrightarrow b  = \overrightarrow 0 $$

$$ \Rightarrow $$  $$\overrightarrow a  \times \left( {\overrightarrow a  \times \overrightarrow c } \right) + \overrightarrow a  \times  \overrightarrow b = \overrightarrow 0 $$

$$ \Rightarrow $$  $$\left( {\overrightarrow a  \cdot \overrightarrow c } \right)\overrightarrow a  - \left( {\overrightarrow a  \cdot \overrightarrow a } \right)\overrightarrow c  + \overrightarrow a  \times \overrightarrow b  = \overrightarrow 0 $$

given that

$$\overrightarrow a  \cdot \overrightarrow c  = 4$$

and $$\overrightarrow a  \cdot \overrightarrow a  = {\left| {\overrightarrow a } \right|^2} = {\left( {\sqrt 2 } \right)^2} = 2$$

$$ \Rightarrow $$  $$4\overrightarrow a  - 2\overrightarrow c  + \overrightarrow a  \times \overrightarrow b  = 0$$

Now  $$\overrightarrow a  \times \overrightarrow b $$

$$ = \left| {\matrix{
   i & j & k  \cr 
   1 & { - 1} & 0  \cr 
   1 & 1 & 1  \cr 

 } } \right|$$

$$ =  - \widehat i - \widehat j + 2\widehat k$$

$$ \therefore $$  $$2\overrightarrow c  = 4\left( {\widehat i - \widehat j} \right) + \left( { - \widehat i - \widehat j + \widehat k} \right)$$

$$ = 4\widehat i - 4\widehat j - \widehat i - \widehat j + \widehat k$$

$$ = 3\widehat i - 5\widehat j + \widehat k$$

$$ \therefore $$  $$\overrightarrow c  = {3 \over 2}\widehat i - {5 \over 2}\widehat j + \widehat k$$

$$ \therefore $$  $$\left| {\overrightarrow c } \right| = \sqrt {{9 \over 4} + {{25} \over 4} + 1} $$

$$ = \sqrt {{{38} \over 4}} $$

$$ = \sqrt {{{19} \over 2}} $$

$$ \therefore $$  $${\left| {\overrightarrow c } \right|^2} = {{19} \over 2}$$

</details>

---

### Q245. (JEE ADVANCED 2019 · medium)

Let $$\overrightarrow a = 2\widehat i + \widehat j - \widehat k$$ and $$\overrightarrow b = \widehat i + 2\widehat j + \widehat k$$ be two vectors. Consider a vector c = $$\alpha $$$$\overrightarrow a$$ + $$\beta $$$$\overrightarrow b$$, $$\alpha $$, $$\beta $$ $$ \in $$ R. If the projection of $$\overrightarrow c$$ on the vector ($$\overrightarrow a$$ + $$\overrightarrow b$$) is $$3\sqrt 2 $$, then the
 minimum value of ($$\overrightarrow c$$ $$-$$($$\overrightarrow a$$ $$ \times $$ $$\overrightarrow b$$)).$$\overrightarrow c$$ equals ................


**Answer:** 18

<details><summary>Solution</summary>

Given vectors $$\overrightarrow a $$$$ = 2\widehat i + \widehat j - \widehat k$$

and $$\overrightarrow b = \widehat i + 2\widehat j + \widehat k$$

So, $$\overrightarrow a + \overrightarrow b = 3\widehat i + 3\widehat j \Rightarrow |\overrightarrow a + \overrightarrow b| = 3\sqrt 2 $$

Since, it is given that projection of $$\overrightarrow c $$ = $$\alpha $$a + $$\beta $$b on the vector ($$\overrightarrow a $$ + $$\overrightarrow b $$) is $$3\sqrt 2 $$, then 

$${{(\overrightarrow a  + \overrightarrow b ).\overrightarrow c } \over {|\overrightarrow a + \overrightarrow b|}} = 3\sqrt 2 $$

$$ \Rightarrow (\overrightarrow a + \overrightarrow b).(\alpha \overrightarrow a + \beta \overrightarrow b) = 18$$

$$ \Rightarrow \alpha (\overrightarrow a.\overrightarrow a) + \beta (\overrightarrow a.\overrightarrow b) + \alpha (\overrightarrow b.\overrightarrow a) + \beta (\overrightarrow a.\overrightarrow b) = 18$$

$$ \Rightarrow 6\alpha  + 3\beta  + 3\alpha  + 6\beta  = 18$$

$$ \Rightarrow 9\alpha  + 9\beta  = 18 \Rightarrow (\alpha  + \beta ) = 2$$ .....(i)

Now, for minimum value of 

($$\overrightarrow c$$ $$-$$($$\overrightarrow a$$ $$ \times $$ $$\overrightarrow b$$)).$$\overrightarrow c$$

$$ = (\alpha \overrightarrow a + \beta \overrightarrow b - (\overrightarrow a \times \overrightarrow b)).(\alpha \overrightarrow a + \beta \overrightarrow b)$$

$$ = {\alpha ^2}(\overrightarrow a.\overrightarrow a) + \alpha \beta (\overrightarrow a.\overrightarrow b) + \alpha \beta (\overrightarrow a.\overrightarrow b) + {\beta ^2}(\overrightarrow b.\overrightarrow b)$$

[$$ \because $$ ($$\overrightarrow a$$ $$ \times $$ $$\overrightarrow b$$) . $$\overrightarrow a$$ = 0 = ($$\overrightarrow a $$$$ \times $$ $$\overrightarrow b$$) . $$\overrightarrow b$$]

$$6{\alpha ^2} + 6\alpha \beta  + 6{\beta ^2} = 6({\alpha ^2} + {\beta ^2} + \alpha \beta )$$

$$ = 6\,[{(\alpha  + \beta )^2} - \alpha \beta ] = 6\,[4 - \alpha \beta ]$$

$$ = 6\,[4 - \alpha (2 - \alpha )]$$

$$ = 6\,[4 - 2\alpha  + {\alpha ^2}]$$

Let
f ( $$\alpha $$) = $$4 - 2\alpha  + {\alpha ^2}$$

f′( $$\alpha $$) = –2 + 2$$\alpha $$

At maximum and minimum f′( $$\alpha $$) = 0

$$ \Rightarrow $$ –2 + 2$$\alpha $$ $$ \Rightarrow $$ $$\alpha $$ = 1

f′'( $$\alpha $$) = 2 (+ve)

Therefore, minimum value of $$4 - 2\alpha  + {\alpha ^2}$$ is (4 – 2 + 1) = 3.

$$ \therefore $$ The minimum value of

$$6(4 - 2\alpha  + {\alpha^2}) = 6(3) = 18$$

</details>

---

### Q246. (JEE MAIN 2018 · medium)

Let $$\overrightarrow a  = \widehat i + \widehat j + \widehat k,\overrightarrow c  = \widehat j - \widehat k$$ and a vector $$\overrightarrow b $$ be such that $$\overrightarrow a  \times \overrightarrow b  = \overrightarrow c $$ and $$\overrightarrow a .\overrightarrow b  = 3.$$ Then $$\left| {\overrightarrow b } \right|$$ equals :

A. $${{11} \over 3}$$
B. $${{11} \over {\sqrt 3 }}$$
C. $$\sqrt {{{11} \over 3}} $$
D. $${{\sqrt {11} } \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

$$ \because $$ $$\overrightarrow a $$ $$=$$ $$\widehat i + \widehat j + \widehat k \Rightarrow \left| {\overrightarrow a } \right| = \sqrt 3 $$

&   $$\overrightarrow c  = \widehat j - \widehat k \Rightarrow \left| {\overrightarrow c } \right|\sqrt 2 $$

Now, $$\overrightarrow a $$ $$ \times $$ $$\overrightarrow b $$ = $$\overrightarrow c $$     (Given)

$$ \Rightarrow $$  $$\left| {\vec a} \right|\left| {\vec b} \right|\sin \theta  = \left| {\overrightarrow c } \right|$$

$$ \Rightarrow $$  $$\left| {\overrightarrow a } \right|\left| {\overrightarrow b } \right|\sin \theta  = \sqrt 2 $$

also  $$\overrightarrow a .\overrightarrow b  = 3$$

$$ \Rightarrow $$  $$\left| {\overrightarrow a } \right|\left| {\overrightarrow b } \right|\cos \theta  = 3$$

Dividing [i] by [iii], we get

tan$$\theta $$ = $${{\sqrt 2 } \over 3}$$ 

$$ \therefore $$ sin$$\theta $$ $$=$$  $${{\sqrt 2 } \over {\sqrt {11} }}$$

Substituting value of sin$$\theta $$ in [i] we get

$$\sqrt 3 \left| {\overrightarrow b } \right|{{\sqrt 2 } \over {\sqrt {11} }} = \sqrt 2 $$

$$\left| {\overrightarrow b } \right| = {{\sqrt {11} } \over {\sqrt 3 }}$$

</details>

---

### Q247. (JEE MAIN 2018 · medium)

Let $$\overrightarrow u $$ be a vector coplanar with the vectors $$\overrightarrow a  = 2\widehat i + 3\widehat j - \widehat k$$ and $$\overrightarrow b  = \widehat j + \widehat k$$. If $$\overrightarrow u $$ is perpendicular to $$\overrightarrow a $$ and $$\overrightarrow u .\overrightarrow b  = 24$$, then $${\left| {\overrightarrow u } \right|^2}$$ is equal to

A. 336
B. 315
C. 256
D. 84

**Answer:** A

<details><summary>Solution</summary>

You should know that, when $$\overrightarrow u $$ is coplanar with $$\overrightarrow a $$ and $$\overrightarrow b $$ then we can write  $$\overrightarrow u  = x\overrightarrow a  + y\overrightarrow b $$ 

Here, $$\overrightarrow u $$ is perpendicular with $$\overrightarrow a $$ then, 

$$\overrightarrow u .\overrightarrow a  = 0$$

$$ \Rightarrow \,\,\,\,\left( {x\,\overrightarrow a  + y\overrightarrow b } \right)\,.\overrightarrow a  = 0$$

$$ \Rightarrow \,\,\,\,x\,.\overrightarrow {\,a} \,.\,\overrightarrow a \, + \,y\,.\,\overrightarrow a \,.\,\overrightarrow b  = 0$$

$$ \Rightarrow \,\,\,\,x\,.\,{\left| {\overrightarrow a } \right|^2} + \,y\overrightarrow a \,.\,\overrightarrow b  = 0$$

[ As $$\left| {\overrightarrow a } \right| = \sqrt {{2^2} + {3^2} + {{\left( { - 1} \right)}^2}}  = \sqrt {14} $$

and $$\overrightarrow a .\overrightarrow b  = \left( {2\widehat i + 3\widehat j - \widehat k} \right).\left( {\widehat j + \widehat k} \right)$$

$$ = \,\,\,\,\left( {2.0 + 3.1 + \left( { - 1} \right).1} \right)$$

$$ = \,\,\,\,2$$ ]

$$ \Rightarrow \,\,\,\,x\,.\,\left( {14} \right) + y\,.\,2 = 0$$

$$ \Rightarrow \,\,\,\,7x\, + \,y\, = 0........\left( 1 \right)$$

Given, $$\overrightarrow u \,.\,\overrightarrow b  = 24$$

$$ \Rightarrow \,\,\,\,\,\left( {x\overrightarrow a  + y\overrightarrow b } \right).\overrightarrow b  = 24$$

$$ \Rightarrow \,\,\,\,x\left( {\overrightarrow a .\overrightarrow b } \right) + y{\left| {\overrightarrow b } \right|^2} = 24$$

$$ \Rightarrow \,\,\,\,x.2 + y.{\left( {\sqrt {{1^2} + {1^2}} } \right)^2} = 24$$

$$ \Rightarrow \,\,\,\,2x + 2y = 24$$

$$ \Rightarrow \,\,\,\,x + y = 12.......\left( 2 \right)$$

By solvig (1) and (2) we get, 

x = - 2 and y = 14

Now, $${\left| {\overrightarrow u } \right|^2} = \overrightarrow u .\overrightarrow u $$

$$ = \,\,\,\,\left( {x\overrightarrow a  + y\overrightarrow b } \right).\overrightarrow u $$

$$ = \,\,\,\,x\overrightarrow a .\overrightarrow u  + y\overrightarrow b .\overrightarrow u $$

$$ = \,\,\,\,x\overrightarrow a .\overrightarrow u  + y\overrightarrow b .\overrightarrow u $$

$$ = \,\,\,\,0 + 14 \times 24$$ [as $$\overrightarrow a .\overrightarrow u  = 0$$ and $$\overrightarrow u .\overrightarrow b  = 24]$$

$$=\,\,\,\,$$ 336

</details>

---

### Q248. (JEE MAIN 2018 · medium)

If the position vectors of the vertices A, B and C of a $$\Delta $$ ABC are respectively $$4\widehat i + 7\widehat j + 8\widehat k,$$    $$2\widehat i + 3\widehat j + 4\widehat k,$$ and $$2\widehat i + 5\widehat j + 7\widehat k,$$ then the position vectors of the point, where the bisector of $$\angle $$A meets BC is :

A. $${1 \over 2}\left( {4\widehat i + 8\widehat j + 11\widehat k} \right)$$
B. $${1 \over 3}\left( {6\widehat i + 11\widehat j + 15\widehat k} \right)$$
C. $${1 \over 3}\left( {6\widehat i + 13\widehat j + 18\widehat k} \right)$$
D. $${1 \over 4}\left( {8\widehat i + 14\widehat j + 19\widehat k} \right)$$

**Answer:** C

<details><summary>Solution</summary>

Suppose angular bisector of A meets BC at D(x, , z) 

Using angular bisector theorem,

$${{AB} \over {AC}}$$ = $${{BD} \over {DC}}$$

 $${{BD} \over {DC}}$$ = $${{\sqrt {{{\left( {4 - 2} \right)}^2} + {{\left( {7 - 3} \right)}^2} + {{\left( {8 - 4} \right)}^2}} } \over {\sqrt {{{\left( {4 - 2} \right)}^2} + {{\left( {7 - 5} \right)}^2} + {{\left( {8 - 7} \right)}^2}} }}$$

= $${{\sqrt {{2^2} + {4^2} + {4^2}} } \over {\sqrt {{2^2} + {2^2} + {1^2}} }}$$ = $${6 \over 3}$$ = 2

![](https://imagex.cdn.examgoal.net/qCIAKkwrD9W9S4iGq/4O4ky7dgN1zGeENZG3lSYJ7pWUJYK/NRPZflfFdRmyENh1D2Yeco/image.png)

So, D(x, y, z) $$ \equiv $$ $$\left( {{{\left( 2 \right)\left( 2 \right) + \left( 1 \right)\left( 2 \right)} \over {2 + 1}},{{\left( 2 \right)\left( 5 \right) + \left( 1 \right)\left( 3 \right)} \over {2 + 1}}} \right.$$, $$\left. {{{\left( 2 \right)\left( 7 \right) + \left( 1 \right)\left( 4 \right)} \over {2 + 1}}} \right)$$

D(x, y, z) $$ \equiv $$ $$\left( {{6 \over 3},{{13} \over 3},{{18} \over 3}} \right)$$

Therefore, position vector of point  p = $${1 \over 3}$$ (6i + 13j + 18k)

</details>

---

### Q249. (JEE MAIN 2018 · medium)

If  $$\overrightarrow a ,\,\,\overrightarrow b ,$$ and $$\overrightarrow C $$ are unit vectors such that $$\overrightarrow a  + 2\overrightarrow b  + 2\overrightarrow c  = \overrightarrow 0 ,$$ then $$\left| {\overrightarrow a  \times \overrightarrow c } \right|$$ is equal to :

A. $${{\sqrt {15} } \over 4}$$
B. $${{1} \over {4}}$$
C. $${{15} \over {16}}$$
D. $${{\sqrt {15} } \over 16}$$

**Answer:** A

<details><summary>Solution</summary>

Given, 

$$\overrightarrow a  + 2\overrightarrow b  + 2\overrightarrow c  = \overrightarrow 0 $$

$$ \Rightarrow $$ $$\overrightarrow a  + 2\overrightarrow c  =  - 2\overrightarrow b  $$

Squaring both sides,

$${\left| {\overrightarrow a } \right|^2} + 4\overrightarrow a .\overrightarrow c  + 4{\left| {\overrightarrow c } \right|^2} = 4{\left| {\overrightarrow b } \right|^2}$$

$$ \Rightarrow $$ 1 + $$4\overrightarrow a .\overrightarrow c $$ + 4 = 4   [as $$\left| {\overrightarrow a } \right|^2$$ = $$\left| {\overrightarrow b } \right|^2$$ = $$\left| {\overrightarrow c } \right|^2$$ = 1]

$$ \Rightarrow $$ $$\overrightarrow a .\overrightarrow c  =  - {1 \over 4}$$

$$ \Rightarrow $$ $$\left| {\overrightarrow a } \right|\left| {\overrightarrow c } \right|\cos \theta  =  - {1 \over 4}$$

$$ \therefore $$ $$\cos \theta $$ = $$ - {1 \over 4}$$

$$ \therefore $$ $$\sin ^2 \theta $$ = 1 - $$\cos ^2 \theta $$

= 1 - $$1 \over 16$$

= $$15\over 16$$

$$ \therefore $$ sin$$\theta $$ = $${{\sqrt {15} } \over 4}$$

$$ \therefore $$ $$\left| {\overrightarrow a  \times \overrightarrow c } \right| = \left| {\overrightarrow a } \right|\left| {\overrightarrow c } \right|\sin \theta $$

= 1 . 1 . $${{\sqrt {15} } \over 4}$$

= $${{\sqrt {15} } \over 4}$$

</details>

---

### Q250. (JEE ADVANCED 2018 · medium)

Let a and b be two unit vectors such that a . b = 0. For some x, y$$ \in $$R, let $$\overrightarrow c  = x\overrightarrow a  + y\overrightarrow b  + \overrightarrow a  \times \overrightarrow b $$. If | $$\overrightarrow c $$| = 2 and the vector c is inclined at the same angle $$\alpha $$ to both a and b, then the value of $$8{\cos ^2}\alpha $$ is ..............


**Answer:** 3

<details><summary>Solution</summary>

We have,

$$\overrightarrow c  = x\overrightarrow a  + y\overrightarrow b  + \overrightarrow a  \times \overrightarrow b $$ and $$\overrightarrow a .\overrightarrow b $$ = 0

|$$\overrightarrow a $$| = |$$\overrightarrow b $$| = 1

and |$$\overrightarrow c $$| = 2

Also, given $$\overrightarrow c $$ is inclined on $$\overrightarrow a $$ and $$\overrightarrow b $$ with same angle $$\alpha $$.

$$ \therefore $$ $$\overrightarrow a .\overrightarrow c  = x|\overrightarrow a {|^2} + y(\overrightarrow a .\overrightarrow b ) + \overrightarrow a .(\overrightarrow a  \times \overrightarrow b )$$

$$|\overrightarrow a ||\overrightarrow c |cos\alpha  = x + 0 + 0$$

x = 2cos$$\alpha $$

Similarly,

$$|\overrightarrow b ||\overrightarrow c |cos\alpha  = 0 + y + 0$$

$$ \Rightarrow $$ y = 2cos$$\alpha $$

$$|\overrightarrow c {|^2} = {x^2} + {y^2} + |\overrightarrow a \, \times \,\overrightarrow b {|^2}$$

$$4 = 8{\cos ^2}\alpha  + |a{|^2}|b{|^2}{\sin ^2}90^\circ $$

$$4 = 8{\cos ^2}\alpha  + 1$$

$$ \Rightarrow $$ $$8{\cos ^2}\alpha $$ = 3

</details>

---

### Q251. (JEE MAIN 2017 · medium)

If the vector $$\overrightarrow b  = 3\widehat j + 4\widehat k$$  is written as the
sum of a vector $$\overrightarrow {{b_1}} ,$$  paralel to $$\overrightarrow a  = \widehat i + \widehat j$$ and a vector  $$\overrightarrow {{b_2}} ,$$ perpendicular to $$\overrightarrow a ,$$ then $$\overrightarrow {{b_1}}  \times \overrightarrow {{b_2}} $$ is equal to :

A. $$ - 3\widehat i + 3\widehat j - 9\widehat k$$
B. $$6\widehat i - 6\widehat j + {9 \over 2}\widehat k$$
C. $$ - 6\widehat i + 6\widehat j - {9 \over 2}\widehat k$$
D. $$3\widehat i - 3\widehat j + 9\widehat k$$

**Answer:** B

<details><summary>Solution</summary>

$$\overrightarrow {{b_1}}  = {{\left( {\overrightarrow {{b_1}} .\overrightarrow a } \right)\widehat a} \over 1}$$

=   $$\left\{ {{{\left( {3\widehat j + 4\widehat k} \right).\left( {\widehat i + \widehat j} \right)} \over {\sqrt 2 }}} \right\}\left( {{{\widehat i + \widehat j} \over {\sqrt 2 }}} \right)$$

=   $${{3\left( {\widehat i + \widehat j} \right)} \over {\sqrt 2  \times \sqrt 2 }} = {{3\left( {\widehat i + \widehat j} \right)} \over 2}$$

$$\overrightarrow {{b_1}}  + \overrightarrow {{b_2}}  = \overrightarrow b $$

$$ \Rightarrow $$   $$\overrightarrow {{b_2}}  = \overrightarrow b  - \overrightarrow {{b_1}} $$

=   $$\left( {3\widehat j + 4\widehat k} \right) - {3 \over 2}\left( {\widehat i + \widehat j} \right)$$

$$ \Rightarrow $$   $$\overrightarrow {{b_2}} $$ = $$ - {3 \over 2}\widehat i + {3 \over 2}\widehat j + 4\widehat k$$

&  $$\overrightarrow {{b_1}}  \times \overrightarrow {{b_2}}  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   {{3 \over 2}} & {{3 \over 2}} & 0  \cr 
   { - {3 \over 2}} & {{3 \over 2}} & 4  \cr 

 } } \right|$$

$$ \Rightarrow $$   $$\overrightarrow {{b_1}}  \times \overrightarrow {{b_2}}  = \widehat i\left( 6 \right) - \widehat j\left( 6 \right) + \widehat k\left( { - {9 \over 4} + {9 \over 4}} \right)$$

$$ \Rightarrow $$   $$6\widehat i - 6\widehat j + {9 \over 2}\widehat k$$

</details>

---

### Q252. (JEE MAIN 2017 · easy)

The area (in sq. units) of the parallelogram whose diagonals are along the vectors $$8\widehat i - 6\widehat j$$ and $$3\widehat i + 4\widehat j - 12\widehat k,$$ is :

A. 26
B. 65
C. 20
D. 52

**Answer:** B

<details><summary>Solution</summary>

When diagonal  $${\overrightarrow {{d_1}} }$$ and $${\overrightarrow {{d_2}} }$$ are given of a parallelogram then the area of parallelogram = $${1 \over 2}\left| {\overrightarrow {{d_1}}  \times \overrightarrow {{d_2}} } \right|$$

Given, $${\overrightarrow {{d_1}} }$$ = 8$$\widehat i$$ $$-$$ 6$$\widehat j$$ + 0$$\widehat k$$

and    $${\overrightarrow {{d_2}} }$$ = 3$$\widehat i$$ + 4$$\widehat j$$ $$-$$ 12$$\widehat k$$

$$\therefore\,\,\,$$ $${\overrightarrow {{d_1}} }$$ $$ \times $$ $${\overrightarrow {{d_2}} }$$   =   $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   8 & { - 6} & 0  \cr 
   3 & 4 & { - 12}  \cr 

 } } \right|$$

= 72 $$\widehat i$$ $$-$$ ($$-$$ 96) $$\widehat j$$ + 50$$\widehat k$$

= 72 $$\widehat i$$ + 96 $$\widehat j$$ + 50 $$\widehat k$$

$$\therefore\,\,\,$$ $$\left| {\overrightarrow {{d_1}}  \times \overrightarrow {{d_2}} } \right|$$ = $$\sqrt {{{72}^2} + {{96}^2} + {{50}^2}} $$

= $$\sqrt {16900} $$

= 130

$$\therefore\,\,\,$$ Area of parallelogram  = $${1 \over 2}\left| {\overrightarrow {{d_1}}  \times \overrightarrow {{d_2}} } \right|$$ = $${1 \over 2}$$  $$ \times $$ 130 = 65

</details>

---

### Q253. (JEE MAIN 2017 · medium)

Let $$\overrightarrow a  = 2\widehat i + \widehat j -2 \widehat k$$ and $$\overrightarrow b  = \widehat i + \widehat j$$.

Let $$\overrightarrow c $$ be a vector such that $$\left| {\overrightarrow c  - \overrightarrow a } \right| = 3$$,

$$\left| {\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \overrightarrow c } \right| = 3$$ and the angle between $$\overrightarrow c $$ and $\overrightarrow a  \times \overrightarrow b$ is $$30^\circ $$.

Then $$\overrightarrow a .\overrightarrow c $$ is equal to :

A. 2
B. 5
C. $${1 \over 8}$$
D. $${{25} \over 8}$$

**Answer:** A

<details><summary>Solution</summary>

Given:

$$\overrightarrow a  = 2\widehat i + \widehat j - 2\widehat k,\,\,\overrightarrow b  = \widehat i + \widehat j$$

$$ \Rightarrow $$  $$\left| {\overrightarrow a } \right| = 3$$

$$ \therefore $$  $$\overrightarrow a  \times \overrightarrow b  = 2\widehat i - 2\widehat j + \widehat k$$

$$\left| {\overrightarrow a  \times \overrightarrow b } \right| = \sqrt {{2^2} + {2^2} + {1^2}}  = 3$$

We have $$\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \overrightarrow c  = \left| {\overrightarrow a  \times \overrightarrow b } \right|\left| {\overrightarrow c } \right|\sin 30^\circ$$

$$ \Rightarrow $$  $$\left| {\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \overrightarrow c } \right| = 3\left| {\overrightarrow c } \right|.{1 \over 2}$$

$$ \Rightarrow $$  $$3 = 3\left| {\overrightarrow c } \right|.{1 \over 2}$$

$$ \therefore $$  $$\left| {\overrightarrow c } \right| = 2$$

Now  $$\left| {\overrightarrow c  - \overrightarrow a } \right| = 3$$

On squaring, we get

$$ \Rightarrow $$  $${c^2} + {a^2} - 2 - \overrightarrow c .\overrightarrow a  = 9$$

$$ \Rightarrow $$  $$4 + 9 - 2 - \overrightarrow a .\overrightarrow c  = 9$$

$$ \Rightarrow $$  $$\overrightarrow a .\overrightarrow c  = 2$$     [$$ \because $$  $$\overrightarrow c .\overrightarrow a \,\, = \,\,\overrightarrow a .\overrightarrow c $$]

</details>

---

### Q254. (JEE ADVANCED 2017 · medium)

Let O be the origin and let PQR be an arbitrary triangle. The point S is such that

$$\overrightarrow{OP}$$ . $$\overrightarrow{OQ}$$ + $$\overrightarrow{OR}$$ . $$\overrightarrow{OS}$$ = $$\overrightarrow{OR}$$ . $$\overrightarrow{OP}$$ + $$\overrightarrow{OQ}$$ . $$\overrightarrow{OS}$$ = $$\overrightarrow{OQ}$$ . $$\overrightarrow{OR}$$ + $$\overrightarrow{OP}$$ . $$\overrightarrow{OS}$$

Then the triangle PQR has S as its

A. centroid
B. orthocentre
C. incentre
D. circumcentre

**Answer:** B

<details><summary>Solution</summary>

$$\overrightarrow{OP}$$ . $$\overrightarrow{OQ}$$ + $$\overrightarrow{OR}$$ . $$\overrightarrow{OS}$$ = $$\overrightarrow{OR}$$ . $$\overrightarrow{OP}$$ + $$\overrightarrow{OQ}$$ . $$\overrightarrow{OS}$$

$$ \Rightarrow $$ $$\overrightarrow{OP}$$($$\overrightarrow{OQ}$$ $$-$$ $$\overrightarrow{OR}$$) + $$\overrightarrow{OS}$$($$\overrightarrow{OR}$$ $$-$$ $$\overrightarrow{OQ}$$) = 0

$$ \Rightarrow $$ ($$\overrightarrow{OP}$$ $$-$$ $$\overrightarrow{OS}$$)($$\overrightarrow{OQ}$$ $$-$$ $$\overrightarrow{OR}$$) = 0

$$ \Rightarrow $$ $$\overrightarrow{SP}$$ . $$\overrightarrow{RQ}$$ = 0

Similarly $$\overrightarrow{SR}$$ . $$\overrightarrow{PQ}$$ = 0 and $$\overrightarrow{SQ}$$ . $$\overrightarrow{PR}$$ = 0

$$ \therefore \overrightarrow{S}$$ is orthocentre.

</details>

---

### Q255. (JEE ADVANCED 2017 · medium)

|$$\overrightarrow{OX}$$ $$ \times $$ $$\overrightarrow{OY}$$| = ?

A. sin(P + Q)
B. sin(P + R)
C. sin(Q + R)
D. sin2R

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l0b0n11n/46ea9e2d-5647-48f7-8016-141b5b7a3adb/bd84fdb0-9af4-11ec-b7c4-9d40ef99bd3a/file-1l0b0n11o.png)

Now, $$\overrightarrow {OX}  = {{\overrightarrow {QR} } \over {QR}}$$

and $$\overrightarrow {OY}  = {{\overrightarrow {RP} } \over {RP}}$$

Therefore, $$(\overrightarrow {OX}  \times \overrightarrow {OY} ) = {{\overrightarrow {QR} } \over {QR}} \times {{\overrightarrow {RP} } \over {RP}} = {{\overrightarrow {QR}  \times \overrightarrow {RP} } \over {PQ}}$$

$$ = {{PQ\sin R} \over {PQ}} = \sin R = \sin (\pi  - (P + Q) = \sin (P + Q))$$

</details>

---

### Q256. (JEE MAIN 2016 · medium)

Let ABC be a triangle whose circumcentre is at P. If the position vectors of A, B, C and P are $$\overrightarrow a ,\overrightarrow b ,\overrightarrow c $$  and   $${{\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \over 4}$$ respectively, then the position vector of the orthocentre of this triangle, is :

A. $${\overrightarrow a  + \overrightarrow b  + \overrightarrow c }$$
B. $$ - \left( {{{\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \over 2}} \right)$$
C. $$\overrightarrow 0 $$
D. $$\left( {{{\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \over 2}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/kPfwtYX1pGNG9DFza/OUsLU1JZxDWeg8h4fr7JcWzXsbXfm/9AUhoqvSExWJ1mw6miocAb/image.png)

Given,

Position vector of circumcentre,  $$\overrightarrow C  = {{\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \over 4}$$

We know, position vector of centroid,  $$\overrightarrow G  = {{\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \over 3}$$

Now, let $$\overrightarrow R $$ be the orthocentre of the triangle.

We know,  $$\overrightarrow G $$  $$ = {{2\overrightarrow C  + \overrightarrow R } \over 3}$$

$$ \Rightarrow $$   3$$\overrightarrow G $$ $$ = 2\overrightarrow C  + \overrightarrow R $$

$$ \Rightarrow $$   $$\overrightarrow R  = 3\overrightarrow G  - 2\overrightarrow C $$

=   $$\left( {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right) - 2\left( {{{\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \over 4}} \right)$$

=   $${{\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \over 2}$$

</details>

---

### Q257. (JEE MAIN 2016 · medium)

In a triangle ABC, right angled at the vertex A, if the position vectors of A, B and C are respectively 3$$\widehat i$$ + $$\widehat j$$ $$-$$ $$\widehat k$$,   $$-$$$$\widehat i$$ + 3$$\widehat j$$ + p$$\widehat k$$ and 5$$\widehat i$$ + q$$\widehat j$$ $$-$$ 4$$\widehat k$$, then the point (p, q) lies
on a line :

A. parallel to x-axis.
B. parallel to y-axis.
C. making an acute angle with the positive direction of x-axis.
D. making an obtuse angle with the positive direction of x-axis.

**Answer:** C

<details><summary>Solution</summary>

Given, 

$$\overrightarrow A  = 3\widehat i + \widehat j - \widehat k$$

$$\overrightarrow B  =  - \widehat i + 3\widehat j - p\widehat k$$

$$\overrightarrow C  = 5\widehat i + 9\widehat j - 4\widehat k$$

$$ \therefore $$   $$\overrightarrow {AB}  =  - 4\widehat i + 2\widehat j + \left( {p + 1} \right)\widehat k$$

      $$\overrightarrow {AC}  = 2\widehat i + \left( {q - 1} \right)\widehat j - 3\widehat k$$

![](https://imagex.cdn.examgoal.net/68r53Hl7xOa1Yx7fW/cISEj47uGuoYytox6jcTXcPWZB6Vk/GXHR0fbJYEfqg9ljFEX3RC/image.png)

$$\Delta $$ABC is a right angle triangle.

Here $$\overrightarrow {AB} $$ perpendicular to $$\overrightarrow {AC} $$

$$ \therefore $$   $$\overrightarrow {AB} $$  .  $$\overrightarrow {AC} $$  =  0

$$ \Rightarrow $$   $$-$$ 8 + 2(q $$-$$ 1) $$-$$ 3(p + 1) = 0

$$ \Rightarrow $$   3p $$-$$ 2q + 13 = 0

$$ \therefore $$   (p, q) lies on the line

3x $$-$$ 2y + 13 = 0

And slope of the line = $${3 \over 2}$$

$$ \therefore $$   line makes an angle less than 90^{o} or  acute angle with  the positive direction of x-axis.

</details>

---

### Q258. (JEE MAIN 2016 · medium)

Let $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c $$ be three unit vectors such that $$\overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow c } \right) = {{\sqrt 3 } \over 2}\left( {\overrightarrow b  + \overrightarrow c } \right).$$ If $${\overrightarrow b }$$ is not parallel to $${\overrightarrow c },$$ then the angle between $${\overrightarrow a }$$  and  $${\overrightarrow b }$$ is:

A. $${{2\pi } \over 3}$$
B. $${{5\pi } \over 6}$$
C. $${{3\pi } \over 4}$$
D. $${{\pi } \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

$$\overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow c } \right) = {{\sqrt 3 } \over 2}\left( {\overrightarrow b  + \overrightarrow c } \right)$$

$$ \Rightarrow \left( {\overrightarrow a .\overrightarrow c } \right)\overrightarrow b  - \left( {\overrightarrow a .\overrightarrow b } \right)\overrightarrow c  = {{\sqrt 3 } \over 2}\overrightarrow b  + {{\sqrt 3 } \over 2}\overrightarrow c $$

On comparing both sides

$$\overrightarrow a .\overrightarrow b  =  - {{\sqrt 3 } \over 2} \Rightarrow \cos \theta  =  - {{\sqrt 3 } \over 2}$$

$$\left[ \, \right.$$ As $$\overrightarrow a $$ and $$\overrightarrow b $$ are unit vectors $$\left. \, \right]$$

where $$\theta $$ is the angle between $$\overrightarrow a $$ and $$\overrightarrow b $$ 

$$\theta  = {{5\pi } \over 6}$$

</details>

---

### Q259. (JEE ADVANCED 2016 · medium)

Let $$\widehat u = {u_1} \widehat i + {u_2}\widehat j + {u_3}\widehat k$$ be a unit vector in $${{R^3}}$$ and 
$$\widehat w = {1 \over {\sqrt 6 }}\left( {\widehat i + \widehat j + 2\widehat k} \right).$$  Given that there exists a vector $${\overrightarrow v }$$ in $${{R^3}}$$ such that $$\left| {\widehat u \times \overrightarrow v } \right| = 1$$ and $$\widehat w.\left( {\widehat u \times \overrightarrow v } \right) = 1.$$  Which of the following statement(s) is (are) correct?

A. There is exactly one choice for such $${\overrightarrow v }$$
B. There are infinitely many choices for such $${\overrightarrow v }$$
C. If $$\widehat u$$ lies in the $$xy$$-plane then $$\left| {{u_1}} \right| = \left| {{u_2}} \right|$$
D. If $$\widehat u$$ lies in the $$xz$$-plane then $$2\left| {{u_1}} \right| = \left| {{u_3}} \right|$$

**Answer:** C

<details><summary>Solution</summary>

We have $$\widehat u = {u_1}\widehat i + {u_2}\widehat j + {u_3}\widehat k$$

That is, $$\left| {\widehat u} \right| = 1 = \sqrt {u_1^2 + u_2^2 + u_3^2} $$

$$ \Rightarrow u_1^2 + u_2^2 + u_3^2 = 1$$

Also, it is given that

$$\widehat \omega  = {1 \over {\sqrt 6 }}(\widehat i + \widehat j + 2\widehat k)$$

That is, $$\left| {\widehat \omega } \right| = 1$$

Now, $$\left| {\widehat u \times \overrightarrow v } \right| = 1$$

That is, $$\left| {\widehat u} \right|\left| {\overrightarrow v } \right|\sin \theta  = 1 \Rightarrow \left| {\overrightarrow v } \right| = {1 \over {\sin \theta }}$$

which shows that there are infinitely many possible values exist for $$\overrightarrow v $$ (here $$\theta$$ is angle between the vectors $$\overrightarrow v $$ and $$\widehat u$$).

Hence, option (B) is correct.

Now, $$\widehat \omega \,.\,(\widehat u \times \overrightarrow v ) = 1$$

$$\left| {\widehat \omega \,.\,(\widehat u \times \overrightarrow v )} \right| = 1$$

That is, $$\left| {\widehat \omega } \right|\left| {\widehat u \times \overrightarrow v } \right|\cos \alpha  = 1$$

where $$\alpha$$ is the angle between $$\widehat \omega $$ and $$\widehat u \times \overrightarrow v $$.

Therefore, (1)(1)cos$$\alpha$$ = 1

$$\Rightarrow$$ a = 0

which means that $$\widehat \omega $$ and $$\widehat u \times \overrightarrow v $$ are parallel vector or $$\widehat \omega $$ is perpendicular vector to $$\widehat u$$ and $$\overrightarrow v $$.

$$\widehat u\,.\,\widehat \omega  = 0$$

$$({u_1}\widehat i + {u_2}\widehat j + {u_3}\widehat k)\,.\,\left( {{{(\widehat i + \widehat j + 2\widehat k)} \over {\sqrt 6 }}} \right) = 0$$

$${u_1} + {u_2} + 2{u_3} = 0$$

If $$\widehat u$$ lies in xy-plane then u_{3} = 0. Therefore,

$${u_1} + {u_2} = 0 \Rightarrow {u_1} =  - {u_2} \Rightarrow \left| {{u_1}} \right| = \left| {{u_2}} \right|$$

Hence, option (C) is correct.

</details>

---

### Q260. (JEE MAIN 2015 · medium)

Let $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c $$ be three non-zero vectors such that no two of them are collinear and 

$$\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \overrightarrow c  = {1 \over 3}\left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right|\overrightarrow a .$$ If $$\theta $$ is the angle between vectors $$\overrightarrow b $$ and $${\overrightarrow c }$$ , then a value of sin $$\theta $$ is :

A. $${2 \over 3}$$
B. $${{ - 2\sqrt 3 } \over 3}$$
C. $${{  2\sqrt 2 } \over 3}$$
D. $${{ - \sqrt 2 } \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

$$\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \overrightarrow c  = {1 \over 3}\left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right|\overrightarrow a $$

$$ \Rightarrow  - \overrightarrow c  \times \left( {\overrightarrow a  \times \overrightarrow b } \right) = {1 \over 3}\left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right|\overrightarrow a $$

$$ \Rightarrow  - \left( {\overrightarrow c .\overrightarrow b } \right)\overrightarrow a  + \left( {\overrightarrow c .\overrightarrow a } \right)\overrightarrow b  = {1 \over 3}\left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right|\overrightarrow a $$

$$ \Rightarrow  - \left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right|\cos \theta \overrightarrow a  + \left( {\overrightarrow c .\overrightarrow a } \right)\overrightarrow b  = {1 \over 3}\left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right|\overrightarrow a $$ 

$$\therefore$$ $$\,\,\,\overrightarrow a ,\,\overrightarrow b ,\,\overrightarrow c $$ are non collinear, the above equation is possible only when

$$ - \cos \theta  = {1 \over 3}$$ and $$\overrightarrow c .\overrightarrow a  = 0$$

$$ \Rightarrow \cos \theta  =  - {1 \over 3}$$

$$ \Rightarrow \sin \theta  = {{2\sqrt 2 } \over 3};\theta  \in \,{\rm I}{\rm I}$$ quad

</details>

---

### Q261. (JEE ADVANCED 2015 · hard)

Match the following : 

  

    Column I

    Column II

  

  

    

      **(A)**

      In $ \mathbb{R}^2 $, if the magnitude of the projection vector of the vector

      $ \alpha \hat{i} + \beta \hat{j} $ on

      $ \sqrt{3}\hat{i} + \hat{j} $

      is $ \sqrt{3} $ and if

      $ \alpha = 2 + \sqrt{3}\beta $,

      then possible value(s) of

      $ |\alpha| $

      is (are)

    

    $(P)\ 1$

  

  

    

      **(B)**

      Let $ \alpha $ and $ b $ be real numbers such that the function

      

      $       f(x)=       \begin{cases}       -3\alpha x^2-2, & x

    $(Q)\ 2$

  

  

    

      **(C)**

      Let $ \omega \ne 1 $ be a complex cube root of unity. If

      $       (3-3\omega+2\omega^2)^{4n+3}       +(2+3\omega-3\omega^2)^{4n+3}       +(-3+2\omega+3\omega^2)^{4n+3}=0,       $

      then possible value(s) of $ n $ is (are)

    

    $(R)\ 3$

  

  

    

      **(D)**

      Let the harmonic mean of two positive real numbers

      $ a $ and $ b $

      be $ 4 $. If $ q $ is a positive real number such that

      $       a,\ 5,\ q,\ b       $

      is an arithmetic progression, then the value(s) of

      $       |q-a|       $

      is (are)

    

    $(S)\ 4$

  

  

    

    $(T)\ 5$

A. $$\left( A \right) \to p, q;\,\,\left( B \right) \to p,q;\,\,\left( C \right) \to p,q,s,t;\,\,\left( D \right) \to q,t$$
B. $$\left( A \right) \to q;\,\,\left( B \right) \to q;\,\,\left( C \right) \to p,q,s,t;\,\,\left( D \right) \to q,t$$
C. $$\left( A \right) \to q;\,\,\left( B \right) \to p,q;\,\,\left( C \right) \to p,t;\,\,\left( D \right) \to q,t$$
D. $$\left( A \right) \to q;\,\,\left( B \right) \to p,q;\,\,\left( C \right) \to p,q,s,t;\,\,\left( D \right) \to q$$

**Answer:** A

<details><summary>Solution</summary>

**Option (A)**: Let $\vec{a}=\alpha \hat{i}+\beta \hat{j}$ and $\vec{b}=\sqrt{3} \hat{i}+\hat{j}$. 

Therefore, the magnitude of projection of $\vec{a}$ on $\vec{b}$ is

$$
\begin{aligned}
&\vec{b}=\frac{|\vec{a} \cdot \vec{b}|}{|\vec{b}|} \\\\
&=\frac{|\sqrt{3} \alpha+\beta|}{\sqrt{3+1}}=\sqrt{3} \\\\
&\Rightarrow \sqrt{3} \alpha+\beta= \pm 2 \sqrt{3} \\\\
&\Rightarrow \sqrt{3}(2+\sqrt{3} \beta)+\beta= \pm 2 \sqrt{2} \\\\
&\Rightarrow \beta=0 \text { or } \beta=-\sqrt{3} \Rightarrow \alpha=2 \text { or } \alpha=-1 \\\\
&\Rightarrow|\alpha|=2 \text { or } 1
\end{aligned}
$$

Hence, $(\mathrm{A}) \rightarrow(\mathrm{P}),(\mathrm{Q})$.

**Option (B)**: $f(x)=\left\{\begin{array}{r}-3 a x^2-2, x1\end{array}\right.$

Since $f(x)$ is differentiable $\forall x \in \mathbb{R}$, we have $f\left(1^{-}\right)=f\left(1^{+}\right)$

$$
\begin{aligned}
&\Rightarrow-3 a-2  =b+a^2 \\\\
&\Rightarrow a^2+3 a+2 =-b \\\\
&\Rightarrow(a+2)(a+1)  =-b  \quad\quad...(1)
\end{aligned}
$$

Also, $f^{\prime}(x)=\left\{\begin{array}{cc}-6 a x ; & x1\end{array}\right.$

$$
=f^{\prime}\left(1^{-}\right)=f^{\prime}\left(1^{+}\right)
$$

$$
\Rightarrow \quad-6 a=b \quad\quad...(2)
$$

Therefore, from Eqs. (1) and (2), we get (2) $a^2+3 a+2$ $=6 a$

$$
\Rightarrow a=1 \text { or } a=2
$$

Hence, (B) $\rightarrow(\mathrm{P})$, (Q).

Also,

$$
\begin{aligned}
&f^{\prime}(x)  =\left\{\begin{array}{cc}
-6 a x, & x0$. Now, $a, 5, q, b$ are in AP, where $q>0$.

$$
\begin{gathered}
\Rightarrow a+b=5+q \\\\
\Rightarrow \frac{a b}{2}=5+q ~~~~~~~~(1)
\end{gathered}
$$

Also

$$
\begin{aligned}
&a+q= 10 \text { and } q=\frac{5+b}{2} ~~~~~~~~(2)\\\\
& \Rightarrow b=2 q-5(3)
\end{aligned}
$$

Therefore, from Eqs. (1), (2) and (3), $a=\frac{5}{2}$ or $a=6$.

$$
\Rightarrow q=\frac{15}{2} \text { or } 4 \Rightarrow|q-a|=5 \text { or } 2
$$

Hence, (D) $\rightarrow$ (Q), (T).

</details>

---

### Q262. (JEE ADVANCED 2015 · medium)

Suppose that $$\overrightarrow p ,\overrightarrow q $$ and $$\overrightarrow r $$ are three non-coplanar vectors in $${R^3}$$. Let the components of a vector $$\overrightarrow s $$ along $$\overrightarrow p ,$$ $$\overrightarrow q $$ and $$\overrightarrow r $$ be $$4, 3$$ and $$5,$$ respectively. If the components of this vector $$\overrightarrow s $$ along $$\left( { - \overrightarrow p  + \overrightarrow q  + \overrightarrow r } \right),\left( {\overrightarrow p  - \overrightarrow q  + \overrightarrow r } \right)$$ and $$\left( { - \overrightarrow p  - \overrightarrow q  + \overrightarrow r } \right)$$ are $$x, y$$ and $$z,$$ respectively, then the value of $$2x+y+z$$ is


**Answer:** 9

<details><summary>Solution</summary>

Here, $$\overrightarrow s  = 4\overrightarrow p  + 3\overrightarrow q  + 5\overrightarrow r $$ ....... (i)

and $$\overrightarrow s  = ( - \overrightarrow p  + \overrightarrow q  + \overrightarrow r )x + (\overrightarrow p  - \overrightarrow q  + \overrightarrow r )y + ( - \overrightarrow p  - \overrightarrow q  + \overrightarrow r )z$$ ...... (ii)

$$\therefore$$ $$4\overrightarrow p  + 3\overrightarrow q  + 5\overrightarrow r  = \overrightarrow p ( - x + y - z) + \overrightarrow q (x - y - z) + \overrightarrow r (x + y + z)$$

On comparing both sides, we get

$$ - x + y - z = 4$$, $$x - y - z = 3$$ and $$x + y + z = 5$$

On solving above equations, we get

$$x = 4$$, $$y = {9 \over 2}$$, $$z = {{ - 7} \over 2}$$

$$\therefore$$ $$2x + y + z = 8 + {9 \over 2} - {7 \over 2} = 9$$

</details>

---

### Q263. (JEE ADVANCED 2015 · medium)

Let $$\Delta PQR$$ be a triangle. Let $$\vec a = \overrightarrow {QR} ,\vec b = \overrightarrow {RP} $$ and $$\overrightarrow c  = \overrightarrow {PQ} .$$ If $$\left| {\overrightarrow a } \right| = 12,\,\,\left| {\overrightarrow b } \right| = 4\sqrt 3 ,\,\,\,\overrightarrow b .\overrightarrow c  = 24,$$ then which of the following is (are) true?

A. $${{{{\left| {\overrightarrow c } \right|}^2}} \over 2} - \left| {\overrightarrow a } \right| = 12$$
B. $${{{{\left| {\overrightarrow c } \right|}^2}} \over 2} + \left| {\overrightarrow a } \right| = 30$$
C. $$\left| {\overrightarrow a  \times \overrightarrow b  + \overrightarrow c  \times \overrightarrow a } \right| = 48\sqrt 3 $$
D. $$\overrightarrow a .\overrightarrow b  =  - 72$$

**Answer:** A

<details><summary>Solution</summary>

For a triangle, we have $\vec{a}+\vec{b}+\vec{c}=\overrightarrow{0}$

![](https://app-content.cdn.examgoal.net/image/1li8ipi3o/8fce2dd4-6480-46dc-82ab-acb9b22f0fa1/f1829a40-fdf0-11ed-bdf2-6f64b2810d22/file-1li8ipi3p.png)

$$
\begin{aligned}
& \Rightarrow \vec{a}=-(\vec{b}+\vec{c}) \\\\
& \Rightarrow|\vec{a}|^2=|\vec{b}|^2+|\vec{c}|^2+2 \vec{b} \cdot \vec{c} \\\\
& \Rightarrow|\vec{a}|^2=48+|\vec{c}|^2+48 \\\\
& \Rightarrow|\vec{c}|^2=|\vec{a}|^2-96=144-96 \\\\
& \Rightarrow|\vec{c}|^2=48 \\\\
& \Rightarrow|\vec{c}|=\sqrt{48}=4 \sqrt{3}
\end{aligned}
$$

Therefore, $\frac{|\vec{c}|^2}{2}-|\vec{a}|=24-12=12$

 Option (A) is correct.

$$
\frac{|\vec{c}|^2}{2}+|\vec{a}|=24+12=36
$$

Also, $\quad \vec{a}+\vec{b}=-\vec{c} \Rightarrow \vec{a} \cdot \vec{b}=-72$

From Eq. (1), we get

$$
\begin{aligned}
& \vec{a} \times \vec{a}=-(\vec{a} \times \vec{b}+\vec{a} \times \vec{c}) \Rightarrow \vec{a} \times \vec{b}=\vec{c} \times \vec{a} \\\\
& |\vec{a} \times \vec{b}+\vec{a} \times \vec{c}|=|2(\vec{a} \times \vec{b})|=2|\vec{a}||\vec{b}| \sin \theta \\\\
& =96 \sqrt{3} \sqrt{1-\left(\frac{-72}{48 \sqrt{3}}\right)^2} \\\\
& =96 \sqrt{3} \sqrt{1-\left(\frac{\sqrt{3}}{12}\right)^2}=48 \sqrt{3}
\end{aligned}
$$

</details>

---

### Q264. (JEE MAIN 2014 · medium)

If $$\left[ {\overrightarrow a  \times \overrightarrow b \,\,\,\,\overrightarrow b  \times \overrightarrow c \,\,\,\,\overrightarrow c  \times \overrightarrow a } \right] = \lambda {\left[ {\overrightarrow a\,\,\,\,\,\,\,\, \overrightarrow b \,\,\,\,\,\,\,\,\overrightarrow c } \right]^2}$$ then $$\lambda $$ is equal to :

A. $$0$$
B. $$1$$
C. $$2$$
D. $$3$$

**Answer:** B

<details><summary>Solution</summary>

$$L.H.S$$ $$ = \left( {\overrightarrow a  \times \overrightarrow b } \right).\left[ {\left( {\overrightarrow b  \times \overrightarrow c } \right) \times \left( {\overrightarrow c  \times \overrightarrow a } \right)} \right]$$

$$ = \left( {\overrightarrow a  \times \overrightarrow b } \right).\left[ {\left( {\overrightarrow b  \times \overrightarrow c .\overrightarrow a } \right)} \right]\overrightarrow c  - \left( {\overrightarrow b  \times \overrightarrow c .\overrightarrow c } \right)\left. {\overrightarrow a } \right]$$

$$ = \left( {\overrightarrow a  \times \overrightarrow b } \right).\left[ {\left[ {\overrightarrow b \,\overrightarrow c \,\overrightarrow a } \right]\overrightarrow c } \right]$$ $$\,\,\,\,\,\,\left[ \, \right.$$As $$\overrightarrow b  \times \overrightarrow c .\overrightarrow c  = 0$$ $$\left. \, \right]$$

$$ = \left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right].\left( {\overrightarrow a  \times \overrightarrow b .\overrightarrow c } \right) = {\left[ {\overrightarrow a \,\,\,\,\,\overrightarrow b \,\,\,\,\,\overrightarrow c } \right]^2}$$

$$\left[ {\overrightarrow a  \times \overrightarrow b \,\,\,\overrightarrow b  \times \overrightarrow c \,\,\,\overrightarrow c  \times \overrightarrow a } \right] = {\left[ {\overrightarrow a \,\,\,\,\,\overrightarrow b \,\,\,\,\,\overrightarrow c } \right]^2}$$

So $$\,\,\,\,\,\lambda  = 1$$

</details>

---

### Q265. (JEE ADVANCED 2014 · medium)

Let $$\overrightarrow a \,\,,\,\,\overrightarrow b $$ and $$\overrightarrow c $$ be three non-coplanar unit vectors such that the angle between every pair of them is $${\pi  \over 3}.$$ If $$\overrightarrow a  \times \overrightarrow b  + \overrightarrow b  \times \overrightarrow c  = p\overrightarrow a  + q\overrightarrow b  + r\overrightarrow c ,$$ where $$p,q$$ and $$r$$ are scalars, then the value of $${{{p^2} + 2{q^2} + {r^2}} \over {{q^2}}}$$ is


**Answer:** 4

<details><summary>Solution</summary>

Given $\vec{a} \times \vec{b}+\vec{b} \times \vec{c}=p \vec{a}+q \vec{b}+r \vec{c}$ ..........(1)

![](https://app-content.cdn.examgoal.net/image/6y3zli1luv1m80k/458d99a1-bfac-496c-9ed5-cf88847bbffb/ba943d40-f7e6-11ee-ab61-21158f8cd4ef/file-6y3zli1luv1m80l.png)

Taking dot product with $\vec{a}$ :

Hence,

$$
0+\vec{a} \cdot \vec{b} \times \vec{c}=p(1 \cdot 1 \cdot \cos 0)+q\left(1 \cdot 1 \cdot \cos \frac{\pi}{3}\right)+r\left(1 \cdot 1 \cdot \cos \frac{\pi}{3}\right)
$$

$\Rightarrow \vec{a} \cdot \vec{b} \times \vec{c}=p+\frac{q}{2}+\frac{r}{2}$ ..........(2)

Taking the dot product of (1) with $\vec{b}$ :

$$
0+0=\frac{p}{2}+q+\frac{r}{2}
$$ ............(3)

Taking the dot product of (1) with $\vec{c}$ :

$$
\vec{c} \cdot \vec{a} \times \vec{b}+0=\frac{p}{2}+\frac{q}{2}+r$$ .............(4)

From (2) and (4), we get

$$
\begin{aligned}
p+\frac{q}{2}+\frac{r}{2} & =\frac{p}{2}+\frac{q}{2}+r \\\\
\frac{p}{2} & =\frac{r}{2} \Rightarrow p=r
\end{aligned}
$$

Now, from Eq. (3), we get $0=\frac{r}{2}+q+\frac{r}{2} \Rightarrow q=-r$.

Now, $\frac{p^2+2 q^2+r^2}{q^2}=\frac{r^2+2(-r)^2+r^2}{(-r)^2}=\frac{4 r^2}{r^2}=4$.

</details>

---

### Q266. (JEE ADVANCED 2014 · medium)

Let $$\overrightarrow x ,\overrightarrow y $$ and $$\overrightarrow z $$ be three vectors each of magnitude $$\sqrt 2 $$ and the angle between each pair of them is $${\pi  \over 3}$$. If $$\overrightarrow a $$ is a non-zero vector perpendicular to $$\overrightarrow x $$ and $$\overrightarrow y  \times \overrightarrow z $$ and $$\overrightarrow b $$ is a non-zero vector perpendicular to $$\overrightarrow y $$ and $$\overrightarrow z  \times \overrightarrow x ,$$ then

A. $$\overrightarrow b  = \left( {\overrightarrow b \,.\,\overrightarrow z } \right)\left( {\overrightarrow z  - \overrightarrow x } \right)$$
B. $$\overrightarrow a  = \left( {\overrightarrow a \,.\,\overrightarrow y } \right)\left( {\overrightarrow y  - \overrightarrow z } \right)$$
C. $$\overrightarrow a \,.\,\overrightarrow b  =  - \left( {\overrightarrow a \,.\,\overrightarrow y } \right)\left( {\overrightarrow b \,.\,\overrightarrow z } \right)$$
D. $$\overrightarrow a  = \left( {\overrightarrow a \,.\,\overrightarrow y } \right)\left( {\overrightarrow z  - \overrightarrow y } \right)$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1luwfmk37/ddc45f13-4358-40e5-9e06-5432205cf7ea/4c5ce830-f8aa-11ee-823f-291aa1e866c1/file-6y3zli1luwfmk38.png)

$\angle \mathrm{AOB}=\angle \mathrm{BOC}=\angle \mathrm{CCOA}=\frac{\pi}{3}$

According to question, we have

$$
\begin{aligned}
\vec{a} & =\lambda\{(\vec{x} \cdot \vec{z}) \vec{y}-(\vec{x} \cdot \vec{y}) \vec{z}\} \\\\
& =\lambda\left\{\left(2 \cos \frac{\pi}{3}\right) \vec{y}-\left(2 \cos \frac{\pi}{3}\right) \vec{z}\right\}=\lambda(\vec{y}-\vec{z})
\end{aligned}
$$

Thus,

$$
\begin{aligned}
\vec{\alpha} & \times(\vec{\beta} \times \vec{\gamma})=(\vec{\alpha} \cdot \vec{\gamma}) \vec{\beta}-(\vec{\alpha} \cdot \vec{\beta}) \vec{\gamma} \\\\
\vec{b} & =\mu\{(\vec{y} \cdot \vec{x}) \vec{z}-(\vec{y} \cdot \vec{z}) \vec{x}\} \\\\
& =\mu\{\vec{z}-\vec{x}\}
\end{aligned}
$$

Now, $\vec{a} \cdot \vec{y}=\lambda\{2-1\}$; therefore, $\lambda=\vec{a} \cdot \vec{y}$.

Hence, $ \vec{a}=\vec{a} \cdot \vec{y}(\vec{y}-\vec{z})$ ...........(1)

Similarly,
$$
\vec{b}=\vec{b} \cdot \vec{z}(\vec{z}-\vec{x})
$$ ............(2)

Now, 

$\begin{aligned} \vec{a} \cdot \vec{b} & =(\vec{a} \cdot \vec{y})(\vec{b} \cdot \vec{z})\{\vec{y} \cdot \vec{z}-\vec{y} \cdot \vec{x}-\vec{z} \cdot \vec{z}+\vec{z} \cdot \vec{x}\} \\\\ & =(\vec{a} \cdot \vec{y})(\vec{b} \cdot \vec{z})\{1-1-2+1\} \\\\ & =-(\vec{a} \cdot \vec{y})(\vec{b} \cdot \vec{z}) .........(3)\end{aligned}$

Hence, from Eqs. (1), (2) and (3), we can conclude that the correct options are $(\mathrm{A}),(\mathrm{B})$ and $(\mathrm{C})$.

</details>

---

### Q267. (JEE MAIN 2013 · easy)

If the vectors $$\overrightarrow {AB}  = 3\widehat i + 4\widehat k$$ and $$\overrightarrow {AC}  = 5\widehat i - 2\widehat j + 4\widehat k$$ are the sides of a triangle $$ABC,$$ then the length of the median through $$A$$ is :

A. $$\sqrt {18} $$
B. $$\sqrt {72} $$
C. $$\sqrt {33} $$
D. $$\sqrt {45} $$

**Answer:** C

<details><summary>Solution</summary>

As $$M$$ is mid point of $$BC$$  

$$\therefore$$ $$\overrightarrow {AM}  = {1 \over 2}\left( {\overrightarrow {AB}  + \overrightarrow {AC} } \right)$$

$$ = 4\overrightarrow i  + \overrightarrow j  + 4\overrightarrow k $$

Length of median $$AM$$ 

$$ = \sqrt {16 + 1 + 16}  = \sqrt {33} $$

</details>

---

### Q268. (JEE ADVANCED 2013 · medium)

match List $$I$$ with List $$II$$ and select the correct answer using the code given below the lists: 
 $$\,\,\,\,$$ $$\,\,\,\,$$ $$\,\,\,\,$$ **List $$I$$**

**(P.)**$$\,\,\,\,$$ Volume of parallelopiped determined by vectors $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c $$ is $$2.$$ Then the volume of the parallelepiped determined by vectors $$2\left( {\overrightarrow a  \times \overrightarrow b } \right),3\left( {\overrightarrow b  \times \overrightarrow c } \right)$$ and $$\left( {\overrightarrow c  \times \overrightarrow a } \right)$$ is

**(Q.)**$$\,\,\,\,$$  Volume of parallelopiped determined by vectors $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c $$ is $$5.$$ Then the volume of the parallelepiped determined by vectors $$3\left( {\overrightarrow a  + \overrightarrow b } \right),\left( {\overrightarrow b  + \overrightarrow c } \right)$$ and $$2\left( {\overrightarrow c  + \overrightarrow a } \right)$$ is

**(R.)**$$\,\,\,\,$$ Area of a triangle with adjacent sides determined by vectors $${\overrightarrow a }$$ and $${\overrightarrow b }$$ is $$20.$$ Then the area of the triangle with adjacent sides determined by vectors $$\left( {2\overrightarrow a  + 3\overrightarrow b } \right)$$ and $$\left( {\overrightarrow a  - \overrightarrow b } \right)$$ is 

**(S.)**$$\,\,\,\,$$ Area of a parallelogram with adjacent sides determined by vectors $${\overrightarrow a }$$ and $${\overrightarrow b }$$ is $$30.$$ Then the area of the parallelogram with adjacent sides determined by vectors $$\left( {\overrightarrow a  + \overrightarrow b } \right)$$ and $${\overrightarrow a }$$ is 

$$\,\,\,\,$$ $$\,\,\,\,$$ $$\,\,\,\,$$ **List $$II$$**

**(1.)**$$\,\,\,\,$$ $$100$$

**(2.)**$$\,\,\,\,$$ $$30$$

**(3.)**$$\,\,\,\,$$ $$24$$

**(4.)**$$\,\,\,\,$$ $$60$$

A. $$P = 4,Q = 2,R = 3,S = 1$$
B. $$P = 2,Q = 3,R = 1,S = 4$$
C. $$P = 3,Q = 4,R = 1,S = 2$$
D. $$P = 1,Q = 4,R = 3,S = 2$$

**Answer:** C

<details><summary>Solution</summary>

(P) Given, the volume of parallelopiped formed by $$\vec{a}, \vec{b}, \vec{c}$$ is 2

$$\Rightarrow[\vec{a} \vec{b} \vec{c}]=2$$

Let V be the volume of parallelopiped formed by $$2(\vec{a} \times \vec{b}), 3(\vec{b} \times \vec{c})$$ and $$(\vec{c} \times \vec{a})$$

$$\begin{aligned}
& \Rightarrow \mathrm{V}=\left[\begin{array}{lll}
2(\vec{a} \times \vec{b}) & 3(\vec{b} \times \vec{c}) & (\vec{c} \times \vec{a})
\end{array}\right] \\
& \Rightarrow \mathrm{V}=2 \times 3[(\vec{a} \times \vec{b})(\vec{b} \times \vec{c})(\vec{c} \times \vec{a})] \\
& \Rightarrow \mathrm{V}=6[\vec{a} \vec{b} \vec{c}]^2 \\
& \Rightarrow \mathrm{V}=6 \times 2^2 \\
& \Rightarrow \mathrm{V}=24 \\
\end{aligned}$$

Hence, P match with 3.

(Q) Given, the volume of parallelopiped formed by $$\vec{a}, \vec{b}$$ and $$\vec{c}$$ is 5.

$$\Rightarrow[\vec{a} \vec{b} \vec{c}]=5 \quad \text{... (i)}$$

Let V be the volume of parallelopiped formed by $$3(\vec{a}+\vec{b}),(\vec{b}+\vec{c})$$ and $$2(\vec{c}+\vec{a})$$.

$$\Rightarrow \mathrm{V}=\left[\begin{array}{lll}
3(\vec{a}+\vec{b}) & (\vec{b}+\vec{c}) & 2(\vec{c}+\vec{a})
\end{array}\right]$$

$$\begin{aligned}
& \Rightarrow \mathrm{V}=3.2[(\vec{a}+\vec{b})(\vec{b}+\vec{c})(\vec{c}+\vec{a})] \\
& \Rightarrow \mathrm{V}=6 \times 2\left[\begin{array}{lll}
\vec{a} & \vec{b} & \vec{c}
\end{array}\right] \\
& \Rightarrow \mathrm{V}=12 \times 5 \\
& \Rightarrow \mathrm{V}=60
\end{aligned}$$

Hence, Q match with 4.

(R) Given, the area of a triangle with adjacent sides $$\vec{a}$$ and $$\vec{b}$$ is 20 .

$$\begin{array}{ll}
\Rightarrow & \frac{1}{2}|\vec{a} \times \vec{b}|=20 \\
\Rightarrow & |\vec{a} \times \vec{b}|=40 \quad \text{.... (i)}
\end{array}$$

Let $$\Delta$$ be the area of a triangle with adjacent sides $$(2 \vec{a}+3 \vec{b})$$ and $$(\vec{a}-\vec{b})$$.

$$\begin{aligned}
& \Rightarrow \quad \Delta=\frac{1}{2}|(2 \vec{a}+3 \vec{b}) \times(\vec{a}-\vec{b})| \\
& \Rightarrow \Delta=\frac{1}{2}|2 \vec{a} \times \vec{a}-2 \vec{a} \times \vec{b}+3 \vec{b} \times \vec{a}-3 \vec{b} \times \vec{b}| \\
& \Rightarrow \Delta=\frac{1}{2}|0-2 \vec{a} \times \vec{b}-3 \vec{a} \times \vec{b}-0| \\
& \Rightarrow \Delta=\frac{5}{2}|\vec{a} \times \vec{b}| \\
& \Rightarrow \Delta=\frac{5}{2} \times 40 \\
& \Rightarrow \quad \Delta=100
\end{aligned}$$

Hence, R match with 1.

(S) Given, the area of parallelogram with adjacent sides $$\vec{a}$$ and $$\vec{b}$$ is 30.

$$\Rightarrow|\vec{a} \times \vec{b}|=30 \quad \text{... (i)}$$

Let, $$\Delta^{\prime}$$ be the area of parallelogram with adjacent sides $$(\vec{a}+\vec{b})$$ and $$\vec{a}$$.

$$\begin{array}{ll}
\Rightarrow & \Delta^{\prime}=|(\vec{a}+\vec{b}) \times \vec{a}| \\
\Rightarrow & \Delta^{\prime}=|\vec{a} \times \vec{a}+\vec{b} \times \vec{a}| \\
\Rightarrow & \Delta^{\prime}=|0-\vec{a} \times \vec{b}| \\
\Rightarrow & \Delta^{\prime}=|\vec{a} \times \vec{b}| \\
\Rightarrow & \Delta^{\prime}=30
\end{array}$$

Hence, S match with 2.

Hints :

(i) $$[\vec{a} \times \vec{b} \vec{b} \times \vec{c} \vec{c} \times \vec{a}]=[\vec{a} \vec{b} \vec{c}]^2$$

(ii) $$\left[\begin{array}{lll}\vec{a}+\vec{b} & \vec{b}+\vec{c} & \vec{c}+\vec{a}\end{array}\right]=2\left[\begin{array}{ll}\vec{a} \vec{b} \vec{c}\end{array}\right]$$

(iii) $$\vec{A} \cdot(\vec{B} \times \vec{C})=[\vec{A} \vec{B} \vec{C}]$$

(iv) $$\vec{A} \times \vec{B}=-\vec{B} \times \vec{A}$$

(v) $$\vec{A} \times \vec{A}=\vec{B} \times \vec{B}=0$$

</details>

---

### Q269. (JEE ADVANCED 2013 · medium)

Let $\overrightarrow{\mathrm{PR}}=3 \hat{i}+\hat{j}-2 \hat{k}$ and $ \overrightarrow{\mathrm{SQ}}=\hat{i}-3 \hat{j}-4 \hat{k}$ determine diagonals of a parallelogram $P Q R S$ and $\overrightarrow{\mathrm{PT}}=\hat{i}+2 \hat{j}+3 \hat{k}$ be another vector. Then the volume of the parallelopiped determined by the vectors $\overrightarrow{\mathrm{PT}}, \overrightarrow{\mathrm{PQ}}$ and $\overrightarrow{\mathrm{PS}}$ is :

A. 5 units
B. 20 units
C. 10 units
D. 30 units

**Answer:** C

<details><summary>Solution</summary>

Given that $\overrightarrow{\mathrm{PR}} = 3 \hat{i} + \hat{j} - 2 \hat{k}$ and $\overrightarrow{\mathrm{SQ}} = \hat{i} - 3 \hat{j} - 4 \hat{k}$ are the diagonals of the parallelogram $PQRS$,

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzsvd9ev/7fbe54c3-62c1-4d9e-a8cf-b38e08d6b53c/ce324860-59b1-11ef-9895-a71d6fe6dd11/file-jaoe38c1lzsvd9ew.png)

we have the following relationships:

$ \begin{aligned} \overrightarrow{\mathrm{PR}} &= \overrightarrow{\mathrm{PQ}} + \overrightarrow{\mathrm{QR}} \\ \overrightarrow{\mathrm{SQ}} &= \overrightarrow{\mathrm{PQ}} - \overrightarrow{\mathrm{PS}} \\ \end{aligned} $

Since $\overrightarrow{\mathrm{QR}} = \overrightarrow{\mathrm{PS}}$,

$ \overrightarrow{\mathrm{PQ}} = \frac{\overrightarrow{\mathrm{PR}} + \overrightarrow{\mathrm{SQ}}}{2} $

and

$ \overrightarrow{\mathrm{PS}} = \frac{\overrightarrow{\mathrm{PR}} - \overrightarrow{\mathrm{SQ}}}{2}. $

Substituting the values of $\overrightarrow{\mathrm{PR}}$ and $\overrightarrow{\mathrm{SQ}}$,

$ \begin{aligned} \overrightarrow{\mathrm{PQ}} &= \frac{(3 \hat{i} + \hat{j} - 2 \hat{k}) + (\hat{i} - 3 \hat{j} - 4 \hat{k})}{2} \\ &= \frac{4 \hat{i} - 2 \hat{j} - 6 \hat{k}}{2} \\ &= 2 \hat{i} - \hat{j} - 3 \hat{k}, \end{aligned} $

$ \begin{aligned} \overrightarrow{\mathrm{PS}} &= \frac{(3 \hat{i} + \hat{j} - 2 \hat{k}) - (\hat{i} - 3 \hat{j} - 4 \hat{k})}{2} \\ &= \frac{2 \hat{i} + 4 \hat{j} + 2 \hat{k}}{2} \\ &= \hat{i} + 2 \hat{j} + \hat{k}. \end{aligned} $

Given $\overrightarrow{\mathrm{PT}} = \hat{i} + 2 \hat{j} + 3 \hat{k}$,

To find the volume $V$ of the parallelepiped formed by $\overrightarrow{\mathrm{PT}}, \overrightarrow{\mathrm{PQ}},$ and $\overrightarrow{\mathrm{PS}}$, we calculate the determinant of the following matrix:

$ V = \left| \begin{array}{ccc} 1 & 2 & 3 \\ 2 & -1 & -3 \\ 1 & 2 & 1 \end{array} \right|. $

Calculating this determinant:

$ \begin{aligned} V &= 1(-1 \times 1 + 6) - 2(2 + 3) + 3(4 + 1) \\\\   &= 1 \times 5 - 2 \times 5 + 3 \times 5 \\\\  &= 5 - 10 + 15\\\\   &= 10. \end{aligned} $

Thus, the volume of the parallelepiped is 10 units.

</details>

---

### Q270. (JEE MAIN 2012 · easy)

Let $$\overrightarrow a $$ and $$\overrightarrow b $$ be two unit vectors. If the vectors $$\,\overrightarrow c  = \widehat a + 2\widehat b$$ and $$\overrightarrow d  = 5\widehat a - 4\widehat b$$ are perpendicular to each other, then the angle between $$\overrightarrow a $$ and $$\overrightarrow b $$ is :

A. $${\pi  \over 6}$$
B. $${\pi  \over 2}$$
C. $${\pi  \over 3}$$
D. $${\pi  \over 4}$$

**Answer:** C

<details><summary>Solution</summary>

Let $$\overrightarrow c  = \widehat a + 2\widehat b$$ and $$\overrightarrow d  = 5\widehat a - 4\widehat b$$

Since $$\overrightarrow c $$ and $$\overrightarrow d $$ are perpendicular to each other 

$$\therefore$$ $$\overrightarrow c .\overrightarrow d  = 0 \Rightarrow \left( {\widehat a + 2\widehat b} \right).\left( {5\widehat a - 4\widehat b} \right) = 0$$

$$ \Rightarrow 5 + 6\widehat a.\widehat b - 8 = 0$$ $$\,\,\,\,\,\,$$  (as $$\widehat a.\widehat a = 1$$)

$$ \Rightarrow \widehat a.\widehat b = {1 \over 2} \Rightarrow \theta  = {\pi  \over 3}$$

</details>

---

### Q271. (JEE MAIN 2012 · medium)

Let $$ABCD$$ be a parallelogram such that $$\overrightarrow {AB}  = \overrightarrow q ,\overrightarrow {AD}  = \overrightarrow p $$ and $$\angle BAD$$ be an acute angle. If $$\overrightarrow r $$ is the vector that coincide with the altitude directed from the vertex $$B$$ to the side $$AD,$$ then  $$\overrightarrow r $$ is given by :

A. $$\overrightarrow r  = 3\overrightarrow q  - {{3\left( {\overrightarrow p .\overrightarrow q } \right)} \over {\left( {\overrightarrow p .\overrightarrow p } \right)}}\overrightarrow p $$
B. $$\overrightarrow r  =  - \overrightarrow q  + {{\left( {\overrightarrow p .\overrightarrow q } \right)} \over {\left( {\overrightarrow p .\overrightarrow p } \right)}}\overrightarrow p $$
C. $$\vec r = \vec q - {{\left( {\vec p.\vec q} \right)} \over {\left( {\vec p.\vec p} \right)}}\vec p$$
D. $$\overrightarrow r  =  - 3\overrightarrow q  - {{3\left( {\overrightarrow p .\overrightarrow q } \right)} \over {\left( {\overrightarrow p .\overrightarrow p } \right)}}$$

**Answer:** B

<details><summary>Solution</summary>

Let $$ABCD$$ be a parallelogram such that

$$\overrightarrow {AB}  = \overrightarrow q ,\overrightarrow {AD}  = \overrightarrow p $$ and $$\angle BAD$$ be an acute angle.

We have

![](https://imagex.cdn.examgoal.net/HQyISYFmYdNcFXRxj/PSXf46CDW5hJPimG8bHQvV2NNupQp/sbecjpuDficxlbbZv7RGbG/image.png)

$$\overrightarrow {AX}  = \left( {{{\overrightarrow p .\overrightarrow q } \over {\left| {\overrightarrow p } \right|}}} \right)\left( {{{\overrightarrow p } \over {\left| {\overrightarrow p } \right|}}} \right) = {{\overrightarrow p .\overrightarrow q } \over {{{\left| {\overrightarrow p } \right|}^2}}}\overrightarrow p $$

Let $$\overrightarrow r  = \overrightarrow {BX}  = \overrightarrow {BA}  + \overrightarrow {AX} $$ 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, =  - \overrightarrow q  + {{\overrightarrow p .\overrightarrow q } \over {{{\left| {\overrightarrow p } \right|}^2}}}\overrightarrow p $$

</details>

---

### Q272. (JEE ADVANCED 2012 · medium)

If  $$\overrightarrow a $$ and $$\overrightarrow b $$ are vectors such that $$\left| {\overrightarrow a  + \overrightarrow b } \right| = \sqrt {29} $$ and $$\,\overrightarrow a  \times \left( {2\widehat i + 3\widehat j + 4\widehat k} \right) = \left( {2\widehat i + 3\widehat j + 4\widehat k} \right) \times \widehat b,$$ then a possible value of $$\left( {\overrightarrow a  + \overrightarrow b } \right).\left( { - 7\widehat i + 2\widehat j + 3\widehat k} \right)$$ is

A. $$0$$
B. $$3$$
C. $$4$$
D. $$8$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Given, } \vec{a} \times(2 \hat{i}+3 \hat{j}+4 \hat{k})=(2 \hat{i}+3 \hat{j}+4 \hat{k}) \times \vec{b} \\
& \begin{aligned}
& \Rightarrow \vec{a} \times(2 \hat{i}+3 \hat{j}+4 \hat{k})-(2 \hat{i}+3 \hat{j}+4 \hat{k}) \times \vec{b}=0 \\
& \Rightarrow \vec{a} \times(2 \hat{i}+3 \hat{j}+4 \hat{k})+\vec{b} \times(2 \hat{i}+3 \hat{j}+4 \hat{k})=0 \\
& \therefore(\overrightarrow{\mathrm{A}} \times \overrightarrow{\mathrm{B}}=-\overrightarrow{\mathrm{B}} \times \overrightarrow{\mathrm{A}}) \\
& \Rightarrow \quad (\vec{a}+\vec{b}) \times(2 \hat{i}+3 \hat{j}+4 \hat{k})=0
\end{aligned}
\end{aligned}$$

Hence, $$\vec{a}+\vec{b}$$ is collinear to $$2 \hat{i}+3 \hat{j}+4 \hat{k}$$

Let $$\vec{a}+\vec{b}=\lambda(2 \hat{i}+3 \hat{j}+4 \hat{k})\quad \text{... (i)}$$

$$\begin{array}{l}
\Rightarrow & |\vec{a}+\vec{b}|=|\lambda| \sqrt{2^2+3^2+4^2} \\
\Rightarrow & \sqrt{29}=|\lambda| \sqrt{29} \quad \text { (Given, }|\vec{a}+\vec{b}|=\sqrt{29}) \\
\Rightarrow & |\lambda|=1 \\
\Rightarrow & |\lambda|= \pm 1 \\
\therefore & \vec{a}+\vec{b}= \pm(2 \hat{i}+3 \hat{j}+4 \hat{k})
\end{array}$$

$$\begin{aligned}
\text { Now, } &(\vec{a}+\vec{b}) \cdot(-7 \hat{i}+2 \hat{j}+3 \hat{k}) \\
&= \pm(2 \hat{i}+3 \hat{j}+4 \hat{k}) \cdot(-7 \hat{i}+2 \hat{j}+3 \hat{k}) \\
&= \pm(-14+6+12) \\
&= \pm 4
\end{aligned}$$

</details>

---

### Q273. (JEE ADVANCED 2012 · medium)

If $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c $$ are unit vectors satisfying 

$${\left| {\overrightarrow a  - \overrightarrow b } \right|^2} + {\left| {\overrightarrow b  - \overrightarrow c } \right|^2} + {\left| {\overrightarrow c  - \overrightarrow a } \right|^2} = 9,$$ then $$\left| {2\overrightarrow a  + 5\overrightarrow b  + 5\overrightarrow c } \right|$$ is


**Answer:** 3

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Given, }|\vec{a}-\vec{b}|^2+|\vec{b}-\vec{c}|^2+|\vec{c}-\vec{a}|^2=9 \\
& \Rightarrow|\vec{a}|^2+|\vec{b}|^2-2 \vec{a} \cdot \vec{b}+|\vec{b}|^2 \\
&|\vec{c}|^2-2 \vec{b} \cdot \vec{c}+|\vec{c}|^2+|\vec{a}|^2-2 \vec{c} \cdot \vec{a}=9 \\
& \Rightarrow 2\left(|\vec{a}|^2+|\vec{b}|^2+|\vec{c}|^2\right)-2(\vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a})=9 \\
& \Rightarrow 2(1+1+1)-2(\vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a})=9 \\
& \Rightarrow(\vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a})=\frac{-3}{2} \quad \text{... (i)} \\
& \operatorname{Now},|\vec{a}+\vec{b}+\vec{c}|^2 \geq 0 \\
& \Rightarrow|\vec{a}|^2+|\vec{b}|^2+|\vec{c}|^2+2(\vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a}) \geq 0 \\
& \Rightarrow 1+1+1+2(\vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a}) \geq 0 \\
& \Rightarrow(\vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a}) \geq \frac{-3}{2} \quad \text{... (ii)}
\end{aligned}$$

From (i) and (ii), we get

$$\begin{array}{lr}
\Rightarrow & (\vec{a} \cdot \vec{b}+\vec{b} \cdot \vec{c}+\vec{c} \cdot \vec{a})=\frac{-3}{2} \\
\Rightarrow & |\vec{a}+\vec{b}+\vec{c}|=0 \\
\Rightarrow & \vec{a}+\vec{b}+\vec{c}=0 \\
\Rightarrow & \vec{b}+\vec{c}=-\vec{a} \quad \text{.... (iii)}
\end{array}$$

$$\begin{aligned}
\therefore \quad|2 \vec{a}+5 \vec{b}+5 \vec{c}| & =|2 \vec{a}+5(\vec{b}+\vec{c})| \\
& =|2 \vec{a}+5(-\vec{a})| \quad[\text { [from (iii)] } \\
& =|-3 \vec{a}| \\
\begin{aligned}
& =|3 \vec{a}| \\
& =3 \quad[\because \vec{a} \text { is unit vector }]
\end{aligned}
\end{aligned}$$

</details>

---

### Q274. (JEE MAIN 2011 · medium)

The vectors $$\overrightarrow a $$ and $$\overrightarrow b $$ are not perpendicular and $$\overrightarrow c $$ and $$\overrightarrow d $$ are two vectors satisfying $$\overrightarrow b  \times \overrightarrow c  = \overrightarrow b  \times \overrightarrow d $$ and $$\overrightarrow a .\overrightarrow d  = 0\,\,.$$ Then the vector $$\overrightarrow d $$ is equal to :

A. $$\overrightarrow c  + \left( {{{\overrightarrow a .\overrightarrow c } \over {\overrightarrow a .\overrightarrow b }}} \right)\overrightarrow b $$
B. $$\overrightarrow b  + \left( {{{\overrightarrow b .\overrightarrow c } \over {\overrightarrow a .\overrightarrow b }}} \right)\overrightarrow c $$
C. $$\overrightarrow c  - \left( {{{\overrightarrow a .\overrightarrow c } \over {\overrightarrow a .\overrightarrow b }}} \right)\overrightarrow b $$
D. $$\overrightarrow b  - \left( {{{\overrightarrow b .\overrightarrow c } \over {\overrightarrow a .\overrightarrow b }}} \right)\overrightarrow c $$

**Answer:** C

<details><summary>Solution</summary>

$$\overrightarrow a .\overrightarrow b  \ne 0,\overrightarrow a .\overrightarrow d  = 0$$

Now, $$\overrightarrow b  \times \overrightarrow c  = \overrightarrow b  \times \overrightarrow d $$

$$ \Rightarrow \overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow c } \right) = \overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow d } \right)$$

$$ \Rightarrow \left( {\overrightarrow a .\overrightarrow c } \right)\overrightarrow b  - \left( {\overrightarrow a .\overrightarrow b } \right)\overrightarrow c  = \left( {\overrightarrow a .\overrightarrow d } \right)\overrightarrow b  - \left( {\overrightarrow a .\overrightarrow b } \right)\overrightarrow d $$

$$ \Rightarrow \left( {\overrightarrow a .\overrightarrow b } \right)\overrightarrow d  =  - \left( {\overrightarrow a .\overrightarrow c } \right)\overrightarrow b  + \left( {\overrightarrow a .\overrightarrow b } \right)\overrightarrow c $$

$$\overrightarrow d  = \overrightarrow c  - \left( {{{\overrightarrow a .\overrightarrow c } \over {\overrightarrow a .\overrightarrow b }}} \right)\overrightarrow b $$

</details>

---

### Q275. (JEE MAIN 2011 · medium)

If $$\overrightarrow a  = {1 \over {\sqrt {10} }}\left( {3\widehat i + \widehat k} \right)$$ and $$\overrightarrow b  = {1 \over 7}\left( {2\widehat i + 3\widehat j - 6\widehat k} \right),$$ then the value 

of $$\left( {2\overrightarrow a  - \overrightarrow b } \right)\left[ {\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \left( {\overrightarrow a  + 2\overrightarrow b } \right)} \right]$$ is :

A. $$-3$$
B. $$5$$
C. $$3$$
D. $$-5$$

**Answer:** D

<details><summary>Solution</summary>

We have $$\overrightarrow a .\overrightarrow b  = 0,\,\,\overrightarrow a .\overrightarrow a  = 1,\,\,\overrightarrow b .\overrightarrow b  = 1$$

$$\left( {2\overrightarrow a  - \overrightarrow b } \right).\left[ {\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \left( {\overrightarrow a  + 2\overrightarrow b } \right)} \right]$$

$$ = \left( {2\overrightarrow a  - \overrightarrow b } \right).\left[ {\left\{ {\overrightarrow a .\left( {\overrightarrow a  + 2\overrightarrow b } \right)} \right\}\overrightarrow b  - \left\{ {\overrightarrow b .\left( {\overrightarrow a  + 2\overrightarrow b } \right)\overrightarrow a } \right\}} \right]$$

$$ = \left( {2\overrightarrow a  - \overrightarrow b } \right).\left[ {\left( {\overrightarrow a .\overrightarrow a  + 2\overrightarrow a .\overrightarrow b } \right)\overrightarrow b  - \left( {\overrightarrow a .\overrightarrow b  + 2\overrightarrow b .\overrightarrow b } \right)\overrightarrow a } \right]$$

$$ = \left( {2\overrightarrow a  - \overrightarrow b } \right).\left[ {\overrightarrow b  - 2\overrightarrow a } \right]$$

$$ = 4\overrightarrow a .\overrightarrow b  - \overrightarrow b .\overrightarrow b  - 4\overrightarrow a .\overrightarrow a $$

$$ =  - 5$$

</details>

---

### Q276. (JEE MAIN 2011 · medium)

Let $$\overrightarrow a $$, $$\overrightarrow b $$, $$\overrightarrow c $$ be three non-zero vectors which are pairwise non-collinear. If $\overrightarrow a+3 \overrightarrow b$ is collinear with $\overrightarrow c$ and $\overrightarrow b+2 \overrightarrow c$ is collinear with $\overrightarrow a$, then $\overrightarrow a+\overrightarrow b+6 \overrightarrow c$ is :

A. $\overrightarrow a+\overrightarrow c$
B. $\overrightarrow c$
C. $\overrightarrow a$
D. $\overrightarrow 0$

**Answer:** D

<details><summary>Solution</summary>

We are given that $\overrightarrow a + 3 \overrightarrow b$ is collinear with $\overrightarrow c$, and $\overrightarrow b + 2 \overrightarrow c$ is collinear with $\overrightarrow a$. This means we can write:

- $\overrightarrow a + 3 \overrightarrow b = \lambda \overrightarrow c \quad ...(i)$

- $\overrightarrow b + 2 \overrightarrow c = \mu \overrightarrow a \quad ...(ii)$

for some scalars $\lambda$ and $\mu$.

We are trying to find $\overrightarrow a + \overrightarrow b + 6\overrightarrow c$ in terms of $\overrightarrow a$, $\overrightarrow b$, and $\overrightarrow c$. We can also express this as :

$\overrightarrow a + 3 \overrightarrow b + 6\overrightarrow c = (\lambda + 6) \overrightarrow c \quad ...(iii)$

by adding $6\overrightarrow c$ to both sides of equation (i).

Now, from equation (ii), multiplying by 3 gives us :

$3\overrightarrow b + 6 \overrightarrow c = 3\mu \overrightarrow a \quad ...(iv)$

Adding $\overrightarrow a$ to both sides of equation (iv) gives :

$\overrightarrow a + 3 \overrightarrow b + 6\overrightarrow c = (1 + 3\mu) \overrightarrow a \quad ...(v)$

Now, we have two expressions for $\overrightarrow a + 3 \overrightarrow b + 6\overrightarrow c$, one in terms of $\overrightarrow c$ (from equation iii) and one in terms of $\overrightarrow a$ (from equation v). Setting these equal to each other gives :

$(\lambda + 6) \overrightarrow c = (1 + 3\mu) \overrightarrow a \quad ...(vi)$

Since $\overrightarrow a$ and $\overrightarrow c$ are not collinear, this equation can only hold if the coefficients on both sides are zero, hence :

$\lambda + 6 = 0$ and $1 + 3\mu = 0$

This gives $\lambda = -6$ and $\mu = -\frac{1}{3}$.

Finally, substituting $\lambda = -6$ into equation (iii) gives :

$\overrightarrow a + 3 \overrightarrow b + 6\overrightarrow c = 0$

So, $\overrightarrow a + \overrightarrow b + 6\overrightarrow c = \overrightarrow 0$.

Therefore, the correct answer is Option D : $\overrightarrow 0$.

</details>

---

### Q277. (JEE ADVANCED 2011 · hard)

Match the statements given in Column -$$I$$ with the values given in Column-$$II.$$
$$\,\,\,\,$$ $$\,\,\,\,$$ $$\,\,\,\,$$ **Column-$$I$$**

(A) $$\,\,\,\,$$If $$\overrightarrow a  = \widehat j + \sqrt 3 \widehat k,\overrightarrow b  =  - \widehat j + \sqrt 3 \widehat k$$ and $$\overrightarrow c  = 2\sqrt 3 \widehat k$$ form a triangle, then the internal angle of the triangle between $$\overrightarrow a $$ and $$\overrightarrow b $$ is 

(B)$$\,\,\,\,$$ If $$\int\limits_a^b {\left( {f\left( x \right) - 3x} \right)dx = {a^2} - {b^2},} $$ then the value of $$f$$ $$\left( {{\pi  \over 6}} \right)$$ is 

(C)$$\,\,\,\,$$ The value of $${{{\pi ^2}} \over {\ell n3}}\int\limits_{7/6}^{5/6} {\sec \left( {\pi x} \right)dx} $$ is 

(D)$$\,\,\,\,$$ The maximum value of $$\left| {Arg\left( {{1 \over {1 - z}}} \right)} \right|$$ for $$\left| z \right| = 1,\,z \ne 1$$ is given by 

$$\,\,\,\,$$ $$\,\,\,\,$$ $$\,\,\,\,$$ **Column-$$II$$**

(p)$$\,\,\,\,$$ $${{\pi  \over 6}}$$

(q)$$\,\,\,\,$$ $${{2\pi  \over 3}}$$

(r)$$\,\,\,\,$$ $${{\pi  \over 3}}$$

(s)$$\,\,\,\,$$ $$\pi $$

(t) $$\,\,\,\,$$ $${{\pi  \over 2}}$$

A. $$\left( A \right) \to q;\,\,\left( B \right) \to p;\,\,\left( C \right) \to s;\,\,\left( D \right) \to t$$
B. $$\left( A \right) \to q;\,\,\left( B \right) \to p;\,\,\left( C \right) \to t;\,\,\left( D \right) \to s$$
C. $$\left( A \right) \to p;\,\,\left( B \right) \to q;\,\,\left( C \right) \to s;\,\,\left( D \right) \to t$$
D. $$\left( A \right) \to q;\,\,\left( B \right) \to s;\,\,\left( C \right) \to p;\,\,\left( D \right) \to t$$

**Answer:** A

<details><summary>Solution</summary>

(A) We have, $$\overrightarrow a  - \overrightarrow b  =  - 1 + 3 = 2$$, where $$|\overrightarrow a | = 2$$ and $$|\overrightarrow b | = 2$$.

$$\cos \theta  = {2 \over {2 \times 2}} = {1 \over 2}$$

$$\theta  = {\pi  \over 3},\,{{2\pi } \over 3}$$ ; however, it is $${{2\pi } \over 3}$$ as its opposite to side of maximum length.

(B) $$\int\limits_a^b {(f(x) - 3x)dx = {a^2} - {b^2}} $$

$$\int\limits_a^b {f(x)dx = {3 \over 2}({b^2} - {a^2}) + {a^2} - {b^2} = {{ - {a^2} + {b^2}} \over 2} \Rightarrow f(x) = x} $$

Therefore, $$f(\pi /6) = ({\pi ^2}/6)$$

(C) $${{{\pi ^2}} \over {\ln 3}}\left( {{{\ln |(\sec \pi x + \tan \pi x)|_{7/6}^{5/6}} \over \pi }} \right)$$

$$ = {\pi  \over {\ln 3}}\left( {\ln \left| {\sec {{5\pi } \over 6} + \tan {{5\pi } \over 6}} \right| - \ln \left| {\sec {{7\pi } \over 6} + \tan {{7\pi } \over 6}} \right|} \right) = \pi $$

(D) Let us consider,

$$u = {1 \over {1 - z}} \Rightarrow z = 1 - {1 \over u}$$

$$|z| = 1 \Rightarrow \left| {1 - {1 \over u}} \right| = 1 \Rightarrow |u - 1| = |u|$$

Hence, the locus of u is perpendicular bisector of line segment joining 0 and 1.

Therefore, the maximum arg(u) approaches $$\pi$$/2, but it will not attain.

</details>

---

### Q278. (JEE ADVANCED 2011 · medium)

Let $$\overrightarrow a  = \widehat i + \widehat j + \widehat k,\,\overrightarrow b  = \widehat i - \widehat j + \widehat k$$  and $$\overrightarrow c  = \widehat i - \widehat j - \widehat k$$ be three vectors. A vector $$\overrightarrow v $$ in the plane of $$\overrightarrow a $$ and $$\overrightarrow b ,$$ whose projection on $$\overrightarrow c $$  is $${{1 \over {\sqrt 3 }}}$$ , is given by

A. $$\widehat i - 3\widehat j + 3\widehat k$$
B. $$-3\widehat i - 3\widehat j - \widehat k$$
C. $$3\widehat i - \widehat j + 3\widehat k$$
D. $$\widehat i + 3\widehat j - 3\widehat k$$

**Answer:** C

<details><summary>Solution</summary>

We have,

$$\overrightarrow v  = \lambda \overline a  + \mu \overline b $$

$$ = \lambda (\widehat i + \widehat j + \widehat k) + \mu (\widehat i - \widehat j + \widehat k)$$

Projection of $$\overrightarrow v $$ on $$\overline c $$

$${{\overline v \,.\,\overline c } \over {\left| {\overline c } \right|}} = {1 \over {\sqrt 3 }}$$

$$ \Rightarrow {{\left[ {(\lambda  + \mu )\widehat i + (\lambda  - \mu )\widehat j + (\lambda  + \mu )\widehat k} \right]\,.\,\left( {\widehat i - \widehat j - \widehat k} \right)} \over {\sqrt 3 }} = {1 \over {\sqrt 3 }}$$

$$ \Rightarrow \lambda  + \mu  - \lambda  + \mu  - \lambda  - \mu  = 1 \Rightarrow \mu  - \lambda  = 1 \Rightarrow \lambda  = \mu  - 1$$

$$\overline v  = (\mu  - 1)(\widehat i + \widehat j + \widehat k) + \mu (\widehat i - \widehat j + \widehat k) = \mu (2\widehat i + 2\widehat k) - \widehat i - \widehat j - \widehat k$$

$$\overline v  = (2\mu  - 1)\widehat i - \widehat j + (2\mu  - 1)\widehat k$$

At $$\mu  = 2$$, $$\overline v  = 3\widehat i - \widehat j + 3\widehat k$$.

</details>

---

### Q279. (JEE ADVANCED 2011 · medium)

Let $$\overrightarrow a  =  - \widehat i - \widehat k,\overrightarrow b  =  - \widehat i + \widehat j$$ and $$\overrightarrow c  = \widehat i + 2\widehat j + 3\widehat k$$ be three given vectors. If $$\overrightarrow r $$ is a vector such that $$\overrightarrow r  \times \overrightarrow b  = \overrightarrow c  \times \overrightarrow b $$ and $$\overrightarrow r .\overrightarrow a  = 0,$$ then the value of $$\overrightarrow r .\overrightarrow b $$ is


**Answer:** 9

<details><summary>Solution</summary>

Since it is given that $$\overrightarrow r  \times \overrightarrow b  = \overrightarrow c  \times \overrightarrow b $$, taking cross product with

$$\overrightarrow a  \times (\overrightarrow r  \times \overrightarrow b ) = \overrightarrow a  \times (\overrightarrow c  \times \overrightarrow b )$$

$$(\overrightarrow a \,.\,\overrightarrow b )\overrightarrow r  - (\overrightarrow a \,.\,\overrightarrow r )\overrightarrow b  = \overrightarrow a  \times (\overrightarrow c  \times \overrightarrow b )$$

$$ \Rightarrow \overrightarrow r  =  - 3\widehat i + 6\widehat j + 3\widehat k$$

$$\overrightarrow r \,.\,\overrightarrow b  = 3 + 6 = 9$$

</details>

---

### Q280. (JEE ADVANCED 2011 · easy)

The vector (s) which is/are coplanar with vectors $${\widehat i + \widehat j + 2\widehat k}$$ and $${\widehat i + 2\widehat j + \widehat k,}$$ and perpendicular to the vector $${\widehat i + \widehat j + \widehat k}$$  is/are

A. $$\widehat j - \widehat k$$
B. $$-\widehat i + \widehat j$$
C. $$\widehat i - \widehat j$$
D. $$-\widehat j + \widehat k$$

**Answer:** D

<details><summary>Solution</summary>

Let $$\overrightarrow a  = \widehat i + \widehat j + 2\widehat k$$, $$\overrightarrow b  = \widehat i + 2\widehat j + \widehat k$$ and $$\overrightarrow c  = \widehat i + \widehat j + \widehat k$$.

Any vector in the plane of $$\widehat i + \widehat j + 2\widehat k$$ and $$\widehat i + 2\widehat j + \widehat k$$ is given by

$$\overrightarrow r  = \lambda \overrightarrow a  + \mu \overrightarrow b $$

$$ = \lambda (\widehat i + \widehat j + 2\widehat k) + \mu (\widehat i + 2\widehat j + \widehat k)$$

$$ = (\lambda  + \mu )\widehat i + (\lambda  + 2\mu )\widehat j + (2\lambda  + \mu )\widehat k$$

Also, $$\overrightarrow r \,.\,\overrightarrow c  = 0$$

$$ \Rightarrow (\lambda  + \mu )\,.\,1 + (\lambda  + 2\mu )\,.\,1 + (2\lambda  + \mu )\,.\,1 = 0$$

$$ \Rightarrow 4\lambda  + 4\mu  = 0$$

$$ \Rightarrow \lambda  + \mu  = 0$$

$$ \Rightarrow \left[ {\matrix{
   {\overrightarrow r } & {\overrightarrow a } & {\overrightarrow b }  \cr 

 } } \right] = 0$$

So, vectors $$\widehat j - \widehat k$$ and $$ - \widehat j + \widehat k$$ satisfy this.

</details>

---

### Q281. (JEE MAIN 2010 · medium)

Let $$\overrightarrow a  = \widehat j - \widehat k$$ and $$\overrightarrow c  = \widehat i - \widehat j - \widehat k.$$ Then the vector $$\overrightarrow b $$ satisfying $$\overrightarrow a  \times \overrightarrow b  + \overrightarrow c  = \overrightarrow 0 $$ and $$\overrightarrow a .\overrightarrow b  = 3$$ :

A. $$2\widehat i - \widehat j + 2\widehat k$$
B. $$\widehat i - \widehat j - 2\widehat k$$
C. $$\widehat i + \widehat j - 2\widehat k$$
D. $$-\widehat i +\widehat j - 2\widehat k$$

**Answer:** D

<details><summary>Solution</summary>

$$\overrightarrow c  = \overrightarrow b  \times \overrightarrow a $$

$$ \Rightarrow \overrightarrow b .\overrightarrow c  = \overrightarrow b .\left( {\overrightarrow b  \times \overrightarrow a } \right) \Rightarrow \overrightarrow b .\overrightarrow c  = 0$$

$$ \Rightarrow \left( {{b_1}\widehat i + {b_2}\widehat j + {b_3}\widehat k} \right).\left( {\widehat i - \widehat j - \widehat k} \right) = 0,$$

where $$\overrightarrow b  = {b_1}\widehat i + {b_2}\widehat j + {b_3}\widehat k$$

$${b_1} - {b_2} - {b_3} = 0\,\,\,\,\,\,\,\,\,\,\,....\left( i \right)$$

and $$\,\,\,\,\overrightarrow a .\overrightarrow b  = 3$$

$$ \Rightarrow \left( {\widehat j - \widehat k} \right).\left( {{b_1}\widehat i + {b_2}\widehat j + {b_3}\widehat k} \right) = 3$$

$$ \Rightarrow {b_2} - {b_3} = 3$$ 

From equation $$(i)$$

$${b_1} = {b_2} + {b_3} = \left( {3 + {b_3}} \right) + {b_3} = 3 + 2{b_3}$$

$$\overrightarrow b  = \left( {3 + 2{b_3}} \right)\widehat i + \left( {3 + {b_3}} \right)\widehat j + {b_3}\widehat k$$ 

From the option given, it is clear that $${b_3}$$ equal to either $$2$$ or $$-2.$$ 

$${b_3} = 2$$ 

then $$\overrightarrow b  = 7\widehat i + 5\widehat j + 2\widehat k$$ which is not possible

If $${b_3} =  - 2,$$ then $$\overrightarrow b  =  - \widehat i + \widehat j - 2\widehat k$$

</details>

---

### Q282. (JEE MAIN 2010 · easy)

If the vectors $$\overrightarrow a  = \widehat i - \widehat j + 2\widehat k,\,\,\,\,\,\overrightarrow b  = 2\widehat i + 4\widehat j + \widehat k\,\,\,$$  and $$\,\overrightarrow c  = \lambda \widehat i + \widehat j + \mu \widehat k$$ are mutually orthogonal, then $$\,\left( {\lambda ,\mu } \right)$$ is equal to :

A. $$(2, -3)$$
B. $$(-2, 3)$$
C. $$(3, -2)$$
D. $$(-3, 2)$$

**Answer:** D

<details><summary>Solution</summary>

Since, $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c $$ are mutually orthogonal 

 $$\overrightarrow a .\overrightarrow b  = 0,\,\,\overrightarrow b .\overrightarrow c  = 0,\,\,\overrightarrow c .\overrightarrow a  = 0$$

$$ \Rightarrow 2\lambda  + 4 + \mu  = 0\,\,\,\,\,\,\,\,\,\,\,...\left( i \right)$$

$$ \Rightarrow \lambda  - 1 + 2\mu  = 0\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( {ii} \right)$$

On solving $$(i)$$ and $$(ii)$$, we get $$\lambda  =  - 3,\mu  = 2$$

</details>

---

### Q283. (JEE ADVANCED 2010 · medium)

Let $$P,Q,R$$ and $$S$$ be the points on the plane with position vectors $${ - 2\widehat i - \widehat j,4\widehat i,3\widehat i + 3\widehat j}$$ and $${ - 3\widehat i + 2\widehat j}$$ respectively. The quadrilateral $$PQRS$$ must be a

A. parallelogram, which is neither a rhombus nor a rectangle
B. square
C. rectangle, but not a square
D. rhombus, but not a square

**Answer:** A

<details><summary>Solution</summary>

We have $$PS = \sqrt {{1^2} + {3^2}}  = \sqrt {10} $$

$$SR = \sqrt {{6^2} + {1^2}}  = \sqrt {37} $$, $$RQ = \sqrt {{1^2} + {3^2}}  = \sqrt {10} $$

![](https://app-content.cdn.examgoal.net/image/1l308fk5v/36548a69-3fb2-4efd-ab5d-cdf20d018c10/3dd72230-d06b-11ec-bfa4-213dbe55022f/file-1l308fk5w.png)

$$QP = \sqrt {{6^2} + {1^2}}  = \sqrt {37} $$

Then PQRS is a parallelogram. It can be a rectangle, so let's check the product of slopes of PS and SR

$$({m_{PS}})\,.\,({m_{SR}}) = {3 \over { - 1}} \times {1 \over 6} =  - {1 \over 2} \ne  - 1$$

Thus PS and SR are not perpendicular. So, it's not a rectangle.

Also, $${m_{PR}}\,.\,{m_{QS}} = {4 \over 5} \times {2 \over { - 7}} =  - {8 \over {35}} \ne  - 1$$

Thus, PR and QS are also not perpendicular. So it's not a rhombus either.

</details>

---

### Q284. (JEE ADVANCED 2010 · hard)

Two adjacent sides of a parallelogram $$ABCD$$ are given by 

$$\overrightarrow {AB}  = 2\widehat i + 10\widehat j + 11\widehat k$$ and $$\,\overrightarrow {AD}  = -\widehat i + 2\widehat j + 2\widehat k$$ 

The side $$AD$$ is rotated by an acute angle $$\alpha $$ in the plane of the parallelogram so that $$AD$$ becomes $$AD'.$$ If $$AD'$$ makes a right angle with the side $$AB,$$ then the cosine of the angle  $$\alpha $$ is given by

A. $${{8 \over 9}}$$
B. $${{{\sqrt {17} } \over 9}}$$
C. $${{1 \over 9}}$$
D. $${{{4\sqrt 5 } \over 9}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\overrightarrow {AB}  = 2\widehat i + 10\widehat j + 11\widehat k$$

![](https://app-content.cdn.examgoal.net/image/1l6amzruo/b637a299-03e1-4b19-a6ec-4dd93e8bfc5a/ac66dc00-1188-11ed-be43-e3f2ba4dcf27/file-1l6amzrup.png)

$$\overrightarrow {AD}  =  - \widehat i + 2\widehat j + 2\widehat k$$

Angle '$$\theta$$' between $$\overrightarrow {AB} $$ and $$\overrightarrow {AD} $$ is

$$\cos (\theta ) = \left| {{{\overrightarrow {AB} \,.\,\overrightarrow {AD} } \over {\left| {\overrightarrow {AB} } \right|\left| {\overrightarrow {AD} } \right|}}} \right|$$

$$ = \left| {{{ - 2 + 20 + 22} \over {(15)(3)}}} \right| = {8 \over 9}$$

$$ \Rightarrow \sin (\theta ) = {{\sqrt {17} } \over 9}$$

Since, $$\alpha  + \theta  = 90^\circ $$

$$\therefore$$ $$\cos (\alpha ) = \cos (90^\circ  - \theta )$$

$$ = \sin (\theta ) = {{\sqrt {17} } \over 9}$$

</details>

---

### Q285. (JEE ADVANCED 2010 · medium)

If $$\overrightarrow a $$ and $$\overrightarrow b $$ are vectors in space given by $$\overrightarrow a  = {{\widehat i - 2\widehat j} \over {\sqrt 5 }}$$ and $$\overrightarrow b  = {{2\widehat i + \widehat j + 3\widehat k} \over {\sqrt {14} }},$$ then find the value of $$\,\left( {2\overrightarrow a  + \overrightarrow b } \right).\left[ {\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \left( {\overrightarrow a  - 2\overrightarrow b } \right)} \right].$$


**Answer:** 5

<details><summary>Solution</summary>

$$ \begin{aligned} & (2 \vec{a}+\vec{b})[(\vec{a} \times \vec{b}) \times(\vec{a}-2 \vec{b})] \\\\ & =4(\vec{a} \cdot \vec{a})+\vec{b} \cdot \vec{b}+4 \vec{a} \cdot \vec{b} \text { where } \\\\ & \vec{a} \cdot \vec{b}=\frac{2-2}{\sqrt{70}}=0 \quad|\vec{a}|=1 \text { and }|\vec{b}|=1 \\\\ & =5 \end{aligned} $$

</details>

---

### Q286. (JEE MAIN 2009 · medium)

If $$\overrightarrow u ,\overrightarrow v ,\overrightarrow w $$ are non-coplanar vectors and $$p,q$$ are real numbers, then the equality $$\left[ {3\overrightarrow u \,\,p\overrightarrow v \,\,p\overrightarrow w } \right] - \left[ {p\overrightarrow v \,\,\overrightarrow w \,\,q\overrightarrow u } \right] - \left[ {2\overrightarrow w \,\,q\overrightarrow v \,\,q\overrightarrow u } \right] = 0$$ holds for :

A. exactly two values of $$(p,q)$$
B. more than  two but not all values of $$(p,q)$$
C. all values of $$(p,q)$$
D. exactly one value of $$(p,q)$$

**Answer:** D

<details><summary>Solution</summary>

$$\left[ {3\overrightarrow u \,\,p\overrightarrow v \,\,p\overrightarrow \omega  } \right] - \left[ {p\overrightarrow v \,\,\overrightarrow \omega  \,\,q\overrightarrow u } \right] - \left[ {2\overrightarrow \omega  \,\,q\overrightarrow v \,\,q\overrightarrow u } \right] = 0$$

$$ \Rightarrow \left( {3{p^2} - pq + 2{q^2}} \right)\left[ {\overrightarrow u \,\,\overrightarrow v \,\,\overrightarrow \omega  } \right] = 0$$

$$ \Rightarrow 3{p^2} - pq + 2{q^2} = 0\,\,$$ $$\,\,\,\,\left( \, \right.$$ As $$\,\,\,\,\left[ {\overrightarrow u \,\,\overrightarrow v \,\,\overrightarrow \omega  } \right] \ne 0$$ $$\left. {} \right)$$

$$ \Rightarrow 2{p^2} + {p^2} - pq + {{{q^2}} \over 4} + {{7{q^2}} \over 4} = 0$$

$$ \Rightarrow 2{p^2} + {\left( {p - {q \over 2}} \right)^2} + {7 \over 4}{q^2} = 0$$

$$ \Rightarrow p = 0,q = 0,p = {q \over 2}$$ $$ \Rightarrow p = 0,q = 0$$

$$\therefore$$ Exactly one value of $$\left( {p,q} \right)$$

</details>

---

### Q287. (JEE ADVANCED 2009 · hard)

If $$\overrightarrow a ,\overrightarrow b ,\overrightarrow c $$ and $$\overrightarrow d $$ are unit vectors such that $$(\overrightarrow a  \times \overrightarrow b )\,.\,(\overrightarrow c  \times \overrightarrow d ) = 1$$ and $$\overrightarrow a \,.\,\overrightarrow c  = {1 \over 2}$$, then

A. $$\overrightarrow a \,,\,\overrightarrow b ,\overrightarrow c $$ are non-coplanar
B. $$\overrightarrow b \,,\,\overrightarrow c ,\overrightarrow d $$ are non-coplanar
C. $$\overrightarrow b \,,\overrightarrow d $$ are non-parallel
D. $$\overrightarrow a ,\overrightarrow d $$ parallel and $$\overrightarrow b ,\overrightarrow c $$ are parallel

**Answer:** C

<details><summary>Solution</summary>

The given equation, $$(\overrightarrow a  \times \overrightarrow b )\,.\,(\overrightarrow c  \times \overrightarrow d ) = 1$$, is possible only when $$|\overrightarrow a  \times \overrightarrow b | = |\overrightarrow c  \times \overrightarrow d | = 1$$ and $$(\overrightarrow a  \times \overrightarrow b )||(\overrightarrow c  \times \overrightarrow d )$$.

Since $$\overrightarrow a \,.\,\overrightarrow c  = 1/2$$ and $$\overrightarrow b ||\overrightarrow d $$, we get $$|\overrightarrow c  \times \overrightarrow d | \ne 1$$; hence, we conclude that the vectors $$\overrightarrow b $$ and $$\overrightarrow d $$ are non-parallel.

</details>

---

### Q288. (JEE MAIN 2008 · easy)

The vector $$\overrightarrow a  = \alpha \widehat i + 2\widehat j + \beta \widehat k$$  lies in the plane of the vectors 

$$\overrightarrow b  = \widehat i + \widehat j$$ and $$\overrightarrow c  = \widehat j + \widehat k$$ and bisects the angle between $$\overrightarrow b $$ and $$\overrightarrow c $$.Then which one of the following gives possible values of $$\alpha $$ and $$\beta $$ ?

A. $$\alpha  = 2,\,\,\beta  = 2$$
B. $$\alpha  = 1,\,\,\beta  = 2$$
C. $$\alpha  = 2,\,\,\beta  = 1$$
D. $$\alpha  = 1,\,\,\beta  = 1$$

**Answer:** D

<details><summary>Solution</summary>

As $$\overrightarrow a $$ lies in the plane of $$\overrightarrow b $$ and $$\overrightarrow c $$

$$\therefore$$ $$\overrightarrow a  = \overrightarrow b  + \lambda \overrightarrow c $$

$$ \Rightarrow \alpha \widehat i + 2\widehat j + \beta \widehat k = \widehat i + \widehat j + \lambda \left( {\widehat j + \widehat k} \right)$$

$$ \Rightarrow \alpha  = 1,2 = 1 + \lambda ,\,\beta  = \lambda  \Rightarrow \alpha  = 1,\beta  = 1$$

</details>

---

### Q289. (JEE MAIN 2008 · easy)

The non-zero vectors are $${\overrightarrow a ,\overrightarrow b }$$ and $${\overrightarrow c }$$ are related by $${\overrightarrow a  = 8\overrightarrow b }$$ and $${\overrightarrow c  =  - 7\overrightarrow b \,\,.}$$ Then the angle between $${\overrightarrow a }$$ and $${\overrightarrow c }$$ is :

A. $$0$$
B. $${\pi  \over 4}$$
C. $${\pi  \over 2}$$
D. $$\pi $$

**Answer:** D

<details><summary>Solution</summary>

Clearly $$\overrightarrow a  =  - {8 \over 7}\overrightarrow c $$

$$ \Rightarrow \overrightarrow a ||\overrightarrow c $$ and are opposite in direction 

$$\therefore$$ Angle between $$\overrightarrow a $$ and $$\overrightarrow c $$ is $$\pi .$$

</details>

---

### Q290. (JEE ADVANCED 2008 · easy)

The unit vector perpendicular to both $${L_1}$$ and $${L_2}$$ is :

A. $${{ - \widehat i + 7\widehat j + 7\widehat k} \over {\sqrt {99} }}$$
B. $${{ - \widehat i - 7\widehat j + 5\widehat k} \over {5\sqrt 3 }}$$
C. $${{ - \widehat i + 7\widehat j + 5\widehat k} \over {5\sqrt 3 }}$$
D. $${{7\widehat i - 7\widehat j - \widehat k} \over {\sqrt {99} }}$$

**Answer:** B

<details><summary>Solution</summary>

Vector in the direction of $${L_1} = \overrightarrow {{n_1}}  = 3\widehat i + \widehat j + 2\widehat k$$

Vector in the direction of $${L_2} = \overrightarrow {{n_2}}  = \widehat i + 2\widehat j + 3\widehat k$$

$$\therefore$$ Vector perpendicular to both L$$_1$$ and L$$_2$$

$$\overrightarrow {{n_1}}  \times \overrightarrow {{n_2}} $$

$$ = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & 1 & 2  \cr 
   1 & 2 & 3  \cr 

 } } \right|$$

$$ =  - \widehat i - 7\widehat j + 5\widehat k$$

$$\therefore$$ Required unit vector

$$ = \widehat n = {{ - \widehat i - 7\widehat j + 5\widehat k} \over {\sqrt {1 + 49 + 25} }} = {{ - \widehat i - 7\widehat j + 5\widehat k} \over {5\sqrt 3 }}$$

</details>

---

### Q291. (JEE ADVANCED 2008 · medium)

The shortest distance between $${L_1}$$ and $${L_2}$$ is :

A. $$0$$
B. $${17 \over {\sqrt 3 }}$$
C. $${41 \over {5\sqrt 3 }}$$
D. $${17 \over {5\sqrt 3 }}$$

**Answer:** D

<details><summary>Solution</summary>

The shortest distance between L$$_1$$ and L$$_2$$ is

$${{(\overrightarrow {{a_2}}  - \overrightarrow {{a_1}} )(\overrightarrow {{b_1}}  \times \overrightarrow {{b_2}} )} \over {|\overrightarrow {{b_1}}  \times \overrightarrow {{b_2}} |}} = (\overrightarrow {{a_2}}  - \overrightarrow {{a_1}} )\,.\,\widehat n$$

Where, $${a_1} =  - \widehat i - 2\widehat j - \widehat k$$

$${a_2} = 2\widehat i - 2\widehat j + 3\widehat k$$

$$\therefore$$ $$\overrightarrow {{a_2}}  - \overrightarrow {{a_1}}  = 3\widehat i + 4\widehat k$$

$$\therefore$$ $$({\widehat a_2} - {\widehat a_1})\,.\,\widehat n$$

$$ = (3\widehat i + 4\widehat k)\,.\,\left( {{{ - \widehat i - 7\widehat j + 5\widehat k} \over {5\sqrt 3 }}} \right)$$

$$ = {{ - 3 + 20} \over {5\sqrt 3 }} = {{17} \over {5\sqrt 3 }}$$

</details>

---

### Q292. (JEE ADVANCED 2008 · medium)

Let two non-collinear unit vectors $$\widehat a$$ and $$\widehat b$$ form an acute angle. A point $$P$$ moves so that at any time $$t$$ the position vector $$\overrightarrow {OP} $$ (where $$O$$ is the origin) is given by $$\widehat a\cos t + \widehat b\sin t.$$ When $$P$$ is farthest from origin $$O,$$ let $$M$$ be the length of $$\overrightarrow {OP} $$  and $$\widehat u$$ be the unit vector along $$\overrightarrow {OP} $$. Then :

A. $$\widehat u = {{\widehat a + \widehat b} \over {\left| {\widehat a + \widehat b} \right|}}\,\,and\,\,M = {\left( {1 + \widehat a.\,\widehat b} \right)^{1/2}}$$
B. $$\widehat u = {{\widehat a - \widehat b} \over {\left| {\widehat a - \widehat b} \right|}}\,\,and\,\,M = {\left( {1 + \widehat a.\,\widehat b} \right)^{1/2}}$$
C. $$\widehat u = {{\widehat a + \widehat b} \over {\left| {\widehat a + \widehat b} \right|}}\,\,and\,\,M = {\left( {1 + 2\widehat a.\,\widehat b} \right)^{1/2}}$$
D. $$\widehat u = {{\widehat a - \widehat b} \over {\left| {\widehat a - \widehat b} \right|}}\,\,and\,\,M = {\left( {1 + 2\widehat a.\,\widehat b} \right)^{1/2}}$$

**Answer:** A

<details><summary>Solution</summary>

$$|\overrightarrow {OP} | = |\widehat a\cos t + \widehat b\sin t|$$

$$|\overrightarrow {OP} {|^2} = (\widehat a\cos t + \widehat b\sin t)\,.\,(\widehat a\cos t + \widehat b\sin t)$$

$$ = |\widehat a{|^2}{\cos ^2}t + 2\widehat a\,.\,\widehat b\cos t\sin t + |\widehat b{|^2}{\sin ^2}t$$

$$ = {\cos ^2}t + \widehat a\,.\,\widehat b\sin 2t + {\sin ^2}t$$

$$ = 1 + \widehat a\,.\,\widehat b\sin 2t$$

The greatest value of $$|\overrightarrow {OP} |$$ is reached when $$\sin 2t = 1$$

i.e., $$t = {\pi  \over 4}$$

$$M = |\overrightarrow {OP} |$$ greatest $$ = \sqrt {1 + \widehat a\,.\,\widehat b} $$

The direction of $$\overrightarrow {OP} $$ is given by

$$\widehat u = {{\widehat a + \widehat b} \over {\sqrt 2 \,.\,{{|\widehat a + \widehat b|} \over {\sqrt 2 }}}} = {{\widehat a + \widehat b} \over {|\widehat a + \widehat b|}}$$

</details>

---

### Q293. (JEE ADVANCED 2008 · medium)

The edges of a parallelopiped are of unit length and are parallel to non-coplanar unit vectors $$\overrightarrow a \,,\,\overrightarrow b ,\overrightarrow c $$ such that $$\widehat a\,.\,\widehat b = \widehat b\,.\,\widehat c = \widehat c\,.\,\widehat a = {1 \over 2}.$$ Then, the volume of the parallelopiped is :

A. $${1 \over {\sqrt 2 }}$$
B. $${1 \over {2\sqrt 2 }}$$
C. $${{\sqrt 3 } \over 2}$$
D. $${1 \over {\sqrt 3 }}$$

**Answer:** A

<details><summary>Solution</summary>

The important thing to remember in this is the formula

$${\left[ {\overrightarrow x \,.\,\overrightarrow y \,.\,\overrightarrow z } \right]^2} = \left| {\matrix{
   {\overrightarrow x \,.\,\overrightarrow x } & {\overrightarrow x \,.\,\overrightarrow y } & {\overrightarrow x \,.\,\overrightarrow z }  \cr 
   {\overrightarrow y \,.\,\overrightarrow x } & {\overrightarrow y \,.\,\overrightarrow y } & {\overrightarrow y \,.\,\overrightarrow z }  \cr 
   {\overrightarrow z \,.\,\overrightarrow x } & {\overrightarrow z \,.\,\overrightarrow y } & {\overrightarrow z \,.\,\overrightarrow z }  \cr 

 } } \right|$$

Volume of the parallelopiped $$v = \left[ {\matrix{
   {\widehat a} & {\widehat b} & {\widehat c}  \cr 

 } } \right]$$

$$\therefore$$ $${v^2} = {\left[ {\matrix{
   {\widehat a} & {\widehat b} & {\widehat c}  \cr 

 } } \right]^2} = \left| {\matrix{
   {\widehat a\,.\,\widehat a} & {\widehat a\,.\,\widehat b} & {\widehat a\,.\,\widehat c}  \cr 
   {\widehat b\,.\,\widehat a} & {\widehat b\,.\,\widehat b} & {\widehat b\,.\,\widehat c}  \cr 
   {\widehat c\,.\,\widehat a} & {\widehat c\,.\,\widehat b} & {\widehat c\,.\,\widehat c}  \cr 

 } } \right|$$

$$ = \left| {\matrix{
   1 & {{1 \over 2}} & {{1 \over 2}}  \cr 
   {{1 \over 2}} & 1 & {{1 \over 2}}  \cr 
   {{1 \over 2}} & {{1 \over 2}} & 1  \cr 

 } } \right| = {1 \over 2}$$ (on evaluation)

$$ \Rightarrow v = \left[ {\matrix{
   {\widehat a} & {\widehat b} & {\widehat c}  \cr 

 } } \right] = {1 \over {\sqrt 2 }}$$

</details>

---

### Q294. (JEE MAIN 2007 · easy)

If $$\widehat u$$ and $$\widehat v$$ are unit vectors and $$\theta $$ is the acute angle between them, then $$2\widehat u \times 3\widehat v$$ is a unit vector for :

A. no value of $$\theta $$
B. exactly one value of $$\theta $$
C. exactly two values of $$\theta $$
D. more than two values of $$\theta $$

**Answer:** B

<details><summary>Solution</summary>

Given $$\left| {2\widehat u \times 3\widehat v} \right| = 1$$ 

and $$\theta $$ is acute angle between $$\widehat u$$ 

and $$\widehat v,\,\,\left| {\widehat u} \right| = 1,\,\,\left| {\widehat v} \right| = 1\,\,\,$$

$$ \Rightarrow \,\,\,6\left| {\widehat u} \right|\left| {\widehat v} \right|\left| {\sin \theta } \right| = 1$$

$$ \Rightarrow 6\left| {\sin \theta } \right| = 1 \Rightarrow \sin \theta  = {1 \over 6}$$

Hence, there is exactly one value of $$\theta $$ 

for which $$2\widehat u \times 3\widehat v$$ is a unit vector.

</details>

---

### Q295. (JEE MAIN 2007 · medium)

Let $$\overrightarrow a  = \widehat i + \widehat j + \widehat k,\overrightarrow b  = \widehat i - \widehat j + 2\widehat k$$ and $$\overrightarrow c  = x\widehat i + \left( {x - 2} \right)\widehat j - \widehat k\,\,.$$  If the vectors $$\overrightarrow c $$ lies in the plane of $$\overrightarrow a $$ and $$\overrightarrow b $$, then $$x$$ equals :

A. $$-4$$
B. $$-2$$
C. $$0$$
D. $$1.$$

**Answer:** B

<details><summary>Solution</summary>

Given $$\overrightarrow a  = \widehat i + \widehat j + \widehat k,\overrightarrow b  = \widehat i - \widehat j + 2\widehat k$$ 

and $$\overrightarrow c  = x\widehat i + \left( {x - 2} \right)\widehat j - \widehat k$$

If $$\overrightarrow c $$ lies in the plane of $$\overrightarrow a $$ and $$\overrightarrow b ,$$  

then $$\left[ {\overrightarrow a \,\overrightarrow {b\,} \overrightarrow c } \right] = 0$$

i.e.$$\left| {\matrix{
   1 & 1 & 1  \cr 
   1 & { - 1} & 2  \cr 
   x & {\left( {x - 2} \right)} & { - 1}  \cr 

 } } \right| = 0$$

$$ \Rightarrow 1\left[ {1 - 2\left( {x - 2} \right)} \right] - 1\left[ { - 1 - 2x} \right]$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, + 1\left[ {x - 2 + x} \right] = 0$$

$$ \Rightarrow 1 - 2x + 4 + 1 + 2x + 2x - 2 = 0$$

$$ \Rightarrow 2x =  - 4\,\,\,\,\,\,\,\,\, \Rightarrow x =  - 2$$

</details>

---

### Q296. (JEE ADVANCED 2007 · medium)

Let the vectors $$\overrightarrow {PQ} ,\,\,\overrightarrow {QR} ,\,\,\overrightarrow {RS} ,\,\,\overrightarrow {ST} ,\,\,\overrightarrow {TU} ,$$ and $$\overrightarrow {UP} ,$$ represent the sides of a regular hexagon.
**STATEMENT-1**: $$\overrightarrow {PQ}  \times \left( {\overrightarrow {RS}  + \overrightarrow {ST} } \right) \ne \overrightarrow 0 .$$ **because**

**STATEMENT-2**: $$\overrightarrow {PQ}  \times \overrightarrow {RS}  = \overrightarrow 0 $$ and $$\overrightarrow {PQ}  \times \overrightarrow {ST}  \ne \overrightarrow 0 \,\,.$$

A. Statement-1 is True, Statement-2 is True; Statement-2 is a correct explanation for Statement-1.
B. Statement-1 is True, Statement-2 is True; Statement-2 is NOT a correct explanation for Statement-1.
C. Statement-1 is True, Statement-2 is False
D. Statement-1 is False, Statement-2 is True.

**Answer:** C

---

### Q297. (JEE ADVANCED 2007 · medium)

Let $$\overrightarrow a \,,\,\overrightarrow b ,\overrightarrow c $$  be unit vectors such that $${\overrightarrow a  + \overrightarrow b  + \overrightarrow c  = \overrightarrow 0 .}$$ Which one of the following is correct ?

A. $$\overrightarrow a  \times \overrightarrow b  = b \times \overrightarrow c  = \overrightarrow c  \times \overrightarrow a  = \overrightarrow 0 $$
B. $$\overrightarrow a  \times \overrightarrow b  = b \times \overrightarrow c  = \overrightarrow c  \times \overrightarrow a  \ne \overrightarrow 0 $$
C. $$\overrightarrow a  \times \overrightarrow b  = b \times \overrightarrow c  = \overrightarrow a  \times \overrightarrow c  \ne \overrightarrow 0 $$
D. $$\overrightarrow a  \times \overrightarrow b ,b \times \overrightarrow c ,\overrightarrow c  \times \overrightarrow a $$ are muturally perpendicular

**Answer:** B

---

### Q298. (JEE ADVANCED 2007 · medium)

The minimum of distinct real values of $$\lambda ,$$ for which the vectors $$ - {\lambda ^2}\widehat i + \widehat j + \widehat k,$$ $$\widehat i - {\lambda ^2}\widehat j + \widehat k$$ and $$\widehat i + \widehat j - {\lambda ^2}\widehat k$$ are coplanar, is

A. zero
B. one
C. two
D. three

**Answer:** C

---

### Q299. (JEE ADVANCED 2007 · )

Let $$\vec{a}, \vec{b}, \vec{c}$$ be unit vectors such that $$\vec{a}+\vec{b}+\vec{c}=\overrightarrow{0}$$. Which one of the following is correct?

A. $$\vec{a} \times \vec{b}=\vec{b} \times \vec{c}=\vec{c} \times \vec{a}=\overrightarrow{0}$$
B. $$\vec{a} \times \vec{b}=\vec{b} \times \vec{c}=\vec{c} \times \vec{a} \neq \overrightarrow{0}$$
C. $$\vec{a} \times \vec{b}=\vec{b} \times \vec{c}=\vec{a} \times \vec{c} \neq \overrightarrow{0}$$
D. $$\vec{a} \times \vec{b}, \vec{b} \times \vec{c}, \vec{c} \times \vec{a}$$ are mutually perpendicular

**Answer:** B

<details><summary>Solution</summary>

Given, $$\quad \vec{a}+\vec{b}+\vec{c}=0$$

$$\Rightarrow \vec{a}+\vec{b}=-\vec{c}$$

$$\Rightarrow \vec{a} \times \vec{c}+\vec{b} \times \vec{c}=\overrightarrow{0}$$

$$-\vec{c} \times \vec{a}=-\vec{b} \times \vec{c}$$

$$\vec{c} \times \vec{a}=\vec{b} \times \vec{c}$$

Similarly, we shall obtain

$$\vec{b} \times \vec{c}=\vec{a} \times \vec{b}$$

Note that no two of $$\vec{a}, \vec{b}, \vec{c}$$ are parallel.

If $$\theta$$ is the angle between $$\vec{a}$$ and $$\vec{b}$$ then

$$\begin{aligned}& \vec{a}+\vec{b}+\vec{c}=\overrightarrow{0} \\
& \vec{a}+\vec{b}=-\vec{c} \\
& (\vec{a}+\vec{b}) \cdot(\vec{a}+\vec{b})=|\vec{c}|^{2} \\
& \vec{a} \cdot \vec{a}+\vec{b} \cdot \vec{b}+2 \vec{a} \cdot \vec{b}=|\vec{c}|^{2} \\
& 1+1+2 \times 1 \times 1 \cos \theta \approx 1 \\
& \cos \theta=\frac{-1}{2} \Rightarrow \theta=\frac{2 \pi}{3} \\
& \text { so } \vec{a} \neq \vec{b} \text { similarly, } \vec{b} \neq \vec{c}, \vec{a} \neq \vec{c} \\
& \therefore \vec{a} \times \vec{b}=\vec{b} \times \vec{c}=\vec{c} \times \vec{a} \neq 0
\end{aligned}$$

</details>

---

### Q300. (JEE ADVANCED 2007 · )

The number of distinct real values of $$\lambda$$, for which the vectors $$ - {\lambda ^2}\widehat i + \widehat j + \widehat k,\widehat i - {\lambda ^2}\widehat j + \widehat k$$ and $$\widehat i + \widehat j - {\lambda ^2}\widehat k$$ are coplanar, is :

A. zero
B. one
C. two
D. three

**Answer:** C

<details><summary>Solution</summary>

We know that for coplanar of vector

$$\left| {\matrix{
   { - {\lambda ^2}} & 1 & 1  \cr 
   1 & { - {\lambda ^2}} & 1  \cr 
   1 & 1 & { - {\lambda ^2}}  \cr 

 } } \right| = 0$$

$${R_1} \to {R_1} + {R_2} + {R_3}$$

$$\left| {\matrix{
   {2 - {\lambda ^2}} & {2 - {\lambda ^2}} & {2 - {\lambda ^2}}  \cr 
   1 & { - {\lambda ^2}} & 1  \cr 
   1 & 1 & { - {\lambda ^2}}  \cr 

 } } \right| = 0$$

$$(2 - {\lambda ^2})\left| {\matrix{
   1 & 1 & 1  \cr 
   1 & { - {\lambda ^2}} & 1  \cr 
   1 & 1 & { - {\lambda ^2}}  \cr 

 } } \right| = 0$$

$$(2 - {\lambda ^2})\left| {\matrix{
   1 & 1 & 1  \cr 
   0 & { - (1 + {\lambda ^2})} & 0  \cr 
   0 & 0 & { - (1 + {\lambda ^2})}  \cr 

 } } \right| = 0$$

$$({R_1} - {R_1},{R_3} - {R_1})$$

$$ \Rightarrow (2 - {\lambda ^2}){(1 + {\lambda ^2})^2} = 0$$

$$\lambda  = \, \pm \sqrt 2 $$

$$\therefore$$ Two real solutions.

</details>

---

### Q301. (JEE ADVANCED 2007 · )

Let the vector $$\overrightarrow {PQ} ,\overrightarrow {QR} ,\overrightarrow {RS} ,\overrightarrow {ST} ,\overrightarrow {TU} $$ and $$\overrightarrow {UP} $$, represent the sides of a regular hexagon.

**Statement 1 :** $$\overrightarrow {PQ}  \times \left( {\overrightarrow {RS}  + \overrightarrow {ST} } \right) \ne \overrightarrow 0 $$

**Statement 2 :** $$\overrightarrow {PQ}  \times \overrightarrow {RS}  = \overrightarrow 0 $$ and $$\overrightarrow {PQ}  \times \overrightarrow {ST}  \ne \overrightarrow 0 $$

A. Statement 1 is True, Statement 2 is True, Statement 2 is a CORRECT explanation for Statement 1
B. Statement 1 is True, Statement 2 is True, Statement 2 is NOT a CORRECT explanation for Statement 1
C. Statement 1 is True, Statement 2 is False
D. Statement 1 is False, Statement 2 is True

**Answer:** C

<details><summary>Solution</summary>

Statement 1 : $$\overrightarrow {PQ}  \times (\overrightarrow {RS}  + \overrightarrow {ST} ) \ne 0$$ since $$\overrightarrow {PQ} $$ is not parallel to $$\overrightarrow {RT} $$,

We get,

$$\overrightarrow {PQ}  \times \overrightarrow {RT} $$

That is statement 1 is true.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mggpsc35/8a22e97d-6bf4-47b3-bea0-0aa521190337/40460a10-a392-11f0-a089-8f220d161699/file-jaoe38c1mggpsc36.png)

$$\overrightarrow {PQ}  \times \overrightarrow {RT}  \ne 0$$

Statement 2 : $$\overrightarrow {PQ}  \times \overrightarrow {RS}  \ne \overrightarrow 0 $$ and $$\overrightarrow {PQ}  \times \overrightarrow {ST}  \ne \overrightarrow 0 $$ since $$\overrightarrow {PQ} $$ is not parallel to $$\overrightarrow {RS} $$.

Statement 2 is false.

</details>

---

### Q302. (JEE MAIN 2006 · medium)

If $$\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \overrightarrow c  = \overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow c } \right)$$ where $${\overrightarrow a ,\overrightarrow b }$$ and $${\overrightarrow c }$$ are any three vectors such that $$\overrightarrow a .\overrightarrow b  \ne 0,\,\,\overrightarrow b .\overrightarrow c  \ne 0$$ then $${\overrightarrow a }$$ and $${\overrightarrow c }$$ are :

A. inclined at an angle of $${\pi  \over 3}$$ between them
B. inclined at an angle of $${\pi  \over 6}$$ between them
C. perpendicular
D. parallel

**Answer:** D

<details><summary>Solution</summary>

$$\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \overrightarrow c $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\, = \overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow c } \right),\overrightarrow a .\overrightarrow b  \ne 0,\,\,\overrightarrow b .\overrightarrow c  \ne 0$$

$$ \Rightarrow \left( {\overrightarrow a .\overrightarrow c } \right).\overrightarrow b  - \left( {\overrightarrow b .\overrightarrow c } \right)\overrightarrow a $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = \left( {\overrightarrow a .\overrightarrow c } \right).\overrightarrow b  - \left( {\overrightarrow a .\overrightarrow b } \right).\overrightarrow c $$

$$ \Rightarrow \left( {\overrightarrow a .\overrightarrow b } \right).\overrightarrow c  = \left( {\overrightarrow b .\overrightarrow c } \right)\overrightarrow a $$

$$ \Rightarrow \overrightarrow a ||\overrightarrow c .$$

</details>

---

### Q303. (JEE MAIN 2006 · medium)

The  values of a, for which the points $$A, B, C$$ with position vectors $$2\widehat i - \widehat j + \widehat k,\,\,\widehat i - 3\widehat j - 5\widehat k$$ and $$a\widehat i - 3\widehat j + \widehat k$$ respectively are the vertices of a right angled triangle  with $$C = {\pi  \over 2}$$ are :

A. $$2$$ and $$1$$
B. $$-2$$ and $$-1$$
C. $$-2$$ and $$1$$
D. $$2$$ and $$-1$$

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow {CA}  = \left( {2 - a} \right)\widehat i + 2\widehat j;$$

$$\overrightarrow {CB}  = \left( {1 - a} \right)\widehat i - 6\widehat k$$

$$\overrightarrow {CA} .\overrightarrow {CB}  = 0$$

$$\,\,\,\,\,\,\,\, \Rightarrow \left( {2 - a} \right)\left( {1 - a} \right) = 0$$

$$ \Rightarrow a = 2,1$$

</details>

---

### Q304. (JEE ADVANCED 2006 · medium)

Let $$\overrightarrow a  = \widehat i + 2\widehat j + \widehat k,\,\overrightarrow b  = \widehat i - \widehat j + \widehat k$$  and $$\overrightarrow c  = \widehat i + \widehat j - \widehat k.$$ A vector in the plane of $$\overrightarrow a $$ and $$\overrightarrow b $$ whose projection on $$\overrightarrow c $$  is $${1 \over {\sqrt 3 }},$$  is

A. $$4\widehat i - \widehat j + 4\widehat k$$
B. $$3\widehat i + \widehat j - 3\widehat k$$
C. $$2\widehat i + \widehat j - 2\widehat k$$
D. $$4\widehat i + \widehat j - 4\widehat k$$

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} \vec{a} & =\hat{i}+2 \hat{j}+\hat{k} \\ \vec{b} & =\hat{i}-\hat{j}+\hat{k} \\ \vec{c} & =\hat{i}-\hat{j}-\hat{k} \end{aligned} $$

**Step 1: Write the vector in the plane of $\vec{a}$ and $\vec{b}$**

Any vector in the plane made by $\vec{a}$ and $\vec{b}$ can be written as:

$$ \vec{r} = \vec{a} + \lambda \vec{b} $$

Substituting the values:

$$ \vec{r} = (\hat{i} + 2\hat{j} + \hat{k}) + \lambda (\hat{i} - \hat{j} + \hat{k}) $$

$$ \vec{r} = (1+\lambda)\hat{i} + (2-\lambda)\hat{j} + (1+\lambda)\hat{k} $$

**Step 2: Use the projection condition**

The question asks for a vector whose projection onto $\vec{c}$ is $\frac{1}{\sqrt{3}}$. The formula for the projection of $\vec{r}$ on $\vec{c}$ is:

$$ \frac{\vec{r} \cdot \vec{c}}{|\vec{c}|} = \frac{1}{\sqrt{3}} $$

First, find $|\vec{c}|$:

$$ \vec{c} = \hat{i} - \hat{j} - \hat{k} $$

So, $|\vec{c}| = \sqrt{1^2 + (-1)^2 + (-1)^2} = \sqrt{3}$

**Step 3: Calculate the dot product**

Find $\vec{r} \cdot \vec{c}$:

$$ \left[ (1+\lambda)\hat{i} + (2-\lambda)\hat{j} + (1+\lambda)\hat{k} \right] \cdot (\hat{i} - \hat{j} - \hat{k})  $$

Multiply out each part:

$\hat{i}$ part: $1+\lambda$ 

$-\hat{j}$ part: $- (2-\lambda)$ 

$-\hat{k}$ part: $- (1+\lambda)$

So,

$$ (1+\lambda) - (2-\lambda) - (1+\lambda) $$

Simplify:

$(1+\lambda) - 2 + \lambda - 1 - \lambda = 1+\lambda - 2 + \lambda - 1 - \lambda$ 

Combine like terms:

$1 - 2 - 1 + \lambda + \lambda - \lambda = -2 + \lambda$

**Step 4: Set the projection equal to the given value and solve for $\lambda$**

$$ \frac{-2 + \lambda}{\sqrt{3}} = \frac{1}{\sqrt{3}} $$

Multiply both sides by $\sqrt{3}$:

$$ -2 + \lambda = 1 $$

So,

$$ \lambda = 3 $$

**Step 5: Find the required vector**

Plug $\lambda = 3$ back into the vector expression:

$$ \vec{r} = (1+3)\hat{i} + (2-3)\hat{j} + (1+3)\hat{k} = 4\hat{i} - \hat{j} + 4\hat{k} $$

</details>

---

### Q305. (JEE ADVANCED 2006 · )

.tg  {border-collapse:collapse;border-spacing:0;}

.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;

  overflow:hidden;padding:10px 5px;word-break:normal;}

.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;

  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}

.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}

  

    (i)

    Two rays in the first quadrant $x+y=|a|$ and $a x-y=1$ Intersects each other in the interval $a \in\left(a_0, \infty\right)$, the value of $a_0$ is

    (A)

    2

  

  

    (ii)

    Point $(\alpha, \beta, \gamma)$ lies on the plane $x+y+z=2$.
Let $\vec{a}=\alpha \hat{i}+\beta \hat{j}+\gamma \hat{k}, \hat{k} \times(\hat{k} \times \vec{a})=0$, then $\gamma=$

    (B)

    4/3

  

  

    (iii)

    $$
\left|\int_0^1\left(1-y^2\right) d y\right|+\left|\int_1^0\left(y^2-1\right) d y\right|
$$

    (C)

    $$
\left|\int_0^1 \sqrt{1-x} d x\right|+\left|\int_1^0 \sqrt{1+x} d x\right|
$$

  

  

    (iv)

    If $\sin A \sin B \sin C+\cos A \cos B=1$, then the value of $\sin C=$

    (D)

    1

A. $$ \begin{aligned} & \text { (i)-(D); (ii)-(B); (iii)-(B),(C); } \text { (iv)-(A) } \end{aligned} $$
B. $$ \begin{aligned} & \text { (i)-(D); (ii)-(A); (iii)-(B); } \text { (iv)-(D) } \end{aligned} $$
C. $$ \begin{aligned} & \text { (i)-(A); (ii)-(D); (iii)-(B),(C); } \text { (iv)-(D) } \end{aligned} $$
D. $$ \begin{aligned} & \text { (i)-(D); (ii)-(A); (iii)-(B),(C); } \text { (iv)-(D) } \end{aligned} $$

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{array}{ll}  (i)& \quad x+y=(a) \text { and } a x-y=1 \\ & \quad x+a x-1=|a| \\ \Rightarrow & \quad x=\frac{|a|+1}{a+1}>0 \quad y=\frac{|a|-1}{a+1}>0 \\ & \quad a+1>0 \text { also }|a|-1>0 \quad|a|>1 \\ \therefore & \quad a_0=1 \end{array}\\ &\text { (ii) since, } \vec{a} \cdot \hat{k}=\gamma \end{aligned} $$

$$ \begin{aligned} & \text { Now, } \quad \hat{k} \times(\hat{k} \times \vec{a})=(\hat{k} \cdot \vec{a}) \hat{k}-(\hat{k} \cdot \hat{k}) \cdot \vec{a}=0 \\ & \Rightarrow \quad y \hat{k}-(\alpha \hat{i}+\beta \hat{j}+y \hat{k})=0 \end{aligned} $$

$$ \begin{array}{lrl} \Rightarrow & -(\alpha \hat{i}+\beta \hat{j}) & =0 \\ \Rightarrow & \alpha=\beta & =0 \\ \text { Also } & \alpha+\beta+\gamma & =2 \\ \Rightarrow & \gamma & =2 \end{array} $$

$$ \begin{aligned} &\text { }\\ &\begin{aligned} (iii) & \left|\int_0^1\left(1-y^2\right) d y\right|+\left|\int_0^1\left(y^2-1\right) d y\right| \\ & =2\left|\int_0^1\left(1-y^2\right) d y\right|=\frac{4}{3} \\ & \left|\int_0^1 \sqrt{1-x} d x\right|+\left|\int_{-1}^0 \sqrt{1+x} d x\right| \\ & =2 \int_0^1 \sqrt{1-x} d x \\ & =2 \int_0^1 \sqrt{x} d x \end{aligned} \end{aligned} $$

$$ =2 \cdot \frac{2}{3}\left[x^{3 / 2}\right]_0^1=\frac{4}{3} $$

(concept)

$$ \because \int_{-1}^0 \sqrt{1+x} $$

Put $x=-t$

$$ \begin{aligned} \Rightarrow \quad d x= & -d t \\ & \int_1^0 \sqrt{1-t}(-d t) \\ = & \int_0^1 \sqrt{1-t} d t \\ = & \int_1^1 \sqrt{1-t} d x \end{aligned} $$

(iv) $\sin A \sin B \sin C+\cos A \cos B$

$$ \begin{aligned} & \leq \sin \mathrm{A} \sin \mathrm{~B}+\cos \mathrm{A} \cos \mathrm{~B} \\ & \leq \cos (\mathrm{A}-\mathrm{B}) \\ & \cos (\mathrm{A}-\mathrm{B}) \geq 1 \quad \Rightarrow \quad \cos (\mathrm{~A}-\mathrm{B})=1 \\ & \sin \mathrm{C}=1 \end{aligned} $$

</details>

---

### Q306. (JEE MAIN 2005 · easy)

If $$C$$ is the mid point of $$AB$$ and $$P$$ is any point outside $$AB,$$  then :

A. $$\overrightarrow {PA}  + \overrightarrow {PB}  = 2\overrightarrow {PC} $$
B. $$\overrightarrow {PA}  + \overrightarrow {PB}  = \overrightarrow {PC} $$
C. $$\overrightarrow {PA}  + \overrightarrow {PB}  = 2\overrightarrow {PC}  = \overrightarrow 0 $$
D. $$\overrightarrow {PA}  + \overrightarrow {PB}  = \overrightarrow {PC}  = \overrightarrow 0 $$

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow {PA}  + \overrightarrow {AP = 0} $$ and $$\overrightarrow {PC}  + \overrightarrow {CP}  = 0$$

$$ \Rightarrow \overrightarrow {PA}  + \overrightarrow {AC}  + \overrightarrow {CP}  = 0$$ 

and 

$$\overrightarrow {PB}  + \overrightarrow {BC}  + \overrightarrow {CP}  = 0$$

Adding, we get 

$$\overrightarrow {PA}  + \overrightarrow {PB}  + \overrightarrow {AC}  + \overrightarrow {BC}  + 2\overrightarrow {CP}  = 0.$$

Since 

$$\overrightarrow {AC}  =  - \overrightarrow {BC} $$ $$\,\,\,\,\,\,$$ & $$\,\,\,\,\,\,$$ $$\overrightarrow {CP}  =  - \overrightarrow {PC} $$

$$ \Rightarrow \overrightarrow {PA}  + \overrightarrow {PB}  - 2\overrightarrow {PC}  = 0.$$

![](https://imagex.cdn.examgoal.net/y2ftkcbazvpvJgIwI/hX5rZvNqCVKH3zV4v9JvMufrvm9T8/uimAbSVRQfRevppnlI630v/image.png)

</details>

---

### Q307. (JEE MAIN 2005 · medium)

Let $$a, b$$ and $$c$$ be distinct non-negative numbers. If the vectors $$a\widehat i + a\widehat j + c\widehat k,\,\,\widehat i + \widehat k$$ and $$c\widehat i + c\widehat j + b\widehat k$$ lie in a plane, then $$c$$ is :

A. the Geometric Mean of $$a$$  and  $$b$$
B. the Arithmetic Mean of $$a$$  and  $$b$$
C. equal to zero
D. the Harmonic Mean of $$a$$ and $$b$$

**Answer:** A

<details><summary>Solution</summary>

Vector $$a\overrightarrow i  + a\overrightarrow j  + c\overrightarrow k ,\,\,\overrightarrow i  + \overrightarrow k $$ 

and $$c\overrightarrow i  + c\overrightarrow j  + b\overrightarrow k $$ are coplanar

$$\left| {\matrix{
   a & a & c  \cr 
   1 & 0 & 1  \cr 
   c & c & b  \cr 

 } } \right| = 0 \Rightarrow {c^2} = ab$$ 

$$ \Rightarrow c = \sqrt {ab} $$

$$\therefore$$ $$c$$ is $$G.M.$$ of $$a$$ and $$b.$$

</details>

---

### Q308. (JEE MAIN 2005 · medium)

If $$\overrightarrow a ,\overrightarrow b ,\overrightarrow c $$ are non coplanar vectors and $$\lambda $$ is a real number then 

$$\left[ {\lambda \left( {\overrightarrow a  + \overrightarrow b } \right)\,\,\,\,\,\,\,\,{\lambda ^2}\overrightarrow b \,\,\,\,\,\,\,\,\lambda \overrightarrow c } \right] = \left[ {\overrightarrow a \,\,\,\,\,\,\,\,\overrightarrow b  + \overrightarrow c \,\,\,\,\,\,\,\,\overrightarrow b } \right]$$ for :

A. exactly one value of $$\lambda $$
B. no value of $$\lambda $$
C. exactly three values of $$\lambda $$
D. exactly two values of $$\lambda $$

**Answer:** B

<details><summary>Solution</summary>

$$\left[ {\lambda \left( {\overrightarrow a  + \overrightarrow b } \right){\lambda ^2}\overrightarrow b \,\,\,\lambda \overrightarrow c } \right] = \left[ {\overrightarrow a \,\,\overrightarrow b  + \overrightarrow c \,\,\overrightarrow b } \right]$$

$$ \Rightarrow {\lambda ^4}\left[ {\overrightarrow a  + \overrightarrow b \,\,\overrightarrow b \overrightarrow c } \right] = \left[ {\overrightarrow a \,\,\overrightarrow b  + \overrightarrow c \,\,\overrightarrow b } \right]$$

$$ \Rightarrow {\lambda ^4}\left\{ {\left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right] + \left[ {\overrightarrow b \,\overrightarrow b \,\overrightarrow c } \right]} \right\} = \left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow b } \right] + \left[ {\overrightarrow a \,\overrightarrow c \,\overrightarrow b } \right]$$

$$ \Rightarrow {\lambda ^4}\left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right] =  - \left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right]$$

$$ \Rightarrow {\lambda ^4} =  - 1$$

$$ \Rightarrow \lambda \,\,$$ has no real values.

</details>

---

### Q309. (JEE MAIN 2005 · medium)

For  any vector $${\overrightarrow a }$$ , the value of $${\left( {\overrightarrow a  \times \widehat i} \right)^2} + {\left( {\overrightarrow a  \times \widehat j} \right)^2} + {\left( {\overrightarrow a  \times \widehat k} \right)^2}$$ is equal to :

A. $$3{\overrightarrow a ^2}$$
B. $${\overrightarrow a ^2}$$
C. $$2{\overrightarrow a ^2}$$
D. $$4{\overrightarrow a ^2}$$

**Answer:** C

<details><summary>Solution</summary>

Let $$\overrightarrow a  = x\overrightarrow i  + y\overrightarrow j  + z\overrightarrow k $$

$$\overrightarrow a  \times \overrightarrow i  = z\overrightarrow j  - y\overrightarrow k $$

$$ \Rightarrow {\left( {\overrightarrow a  \times \overrightarrow i } \right)^2} = {y^2} + {z^2}$$

Similarly, $${\left( {\overrightarrow a  \times \overrightarrow j } \right)^2} = {x^2} + {z^2}\,\,$$

and $${\left( {\overrightarrow a  \times \overrightarrow k } \right)^2} = {x^2} + {y^2}$$

$$ \Rightarrow {\left( {\overrightarrow a  \times \overrightarrow i } \right)^2} + {\left( {\overrightarrow a  \times \overrightarrow j } \right)^2} + {\left( {\overrightarrow a  \times \overrightarrow k } \right)^2}$$

$$ = 2\left( {{x^2} + {y^2} + {z^2}} \right) = 2\overrightarrow a 2$$

</details>

---

### Q310. (JEE MAIN 2005 · medium)

Let $$\overrightarrow a \,\, = \,\,\widehat i - \widehat k,\,\,\,\,\,\overrightarrow b \,\,\, = \,\,\,x\widehat i + \widehat j\,\,\, + \,\,\,\left( {1 - x} \right)\widehat k$$ and $$\overrightarrow c \,\, = \,\,y\widehat i + x\widehat j + \left( {1 + x - y} \right)\widehat k.$$ Then $$\left[ {\overrightarrow a ,\overrightarrow b ,\overrightarrow c } \right]$$ depends on :

A. only $$y$$
B. only $$x$$
C. both $$x$$ and $$y$$
D. neither $$x$$ nor $$y$$

**Answer:** D

<details><summary>Solution</summary>

$$\overrightarrow a  = \widehat j - \widehat k,\overrightarrow b  = x\widehat i + \overrightarrow j  + \left( {1 - x} \right)\widehat k$$ 

and $$\overrightarrow c  = y\widehat i + x\widehat j + \left( {1 + x - y} \right)\widehat k$$

$$\left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right] = \overrightarrow a .\overrightarrow b  \times \overrightarrow c  = \left| {\matrix{
   1 & 0 & { - 1}  \cr 
   x & 1 & {1 - x}  \cr 
   y & x & {1 + x - y}  \cr 

 } } \right|$$

$$ = 1\left[ {1 + x - y - x + {x^2}} \right] - \left[ { - {x^2} - y} \right]$$

$$ = 1 - y + {x^2} - {x^2} + y = 1$$

Hence $$\left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right]$$ is independent of $$x$$ and $$y$$ both.

</details>

---

### Q311. (JEE ADVANCED 2005 · medium)

If $$\overrightarrow a \,,\,\overrightarrow b ,\overrightarrow c $$  are three non-zero, non-coplanar vectors and 

$$\overrightarrow {{b_1}}  = \overrightarrow b  - {{\overrightarrow b .\,\overrightarrow a } \over {{{\left| {\overrightarrow a } \right|}^2}}}\overrightarrow a ,\overrightarrow {{b_2}}  = \overrightarrow b  + {{\overrightarrow b .\,\overrightarrow a } \over {{{\left| {\overrightarrow a } \right|}^2}}}\overrightarrow a ,$$

$$\overrightarrow {{c_1}}  = \overrightarrow c  - {{\overrightarrow c .\,\overrightarrow a } \over {{{\left| {\overrightarrow a } \right|}^2}}}\overrightarrow a  + {{\overrightarrow b .\,\overrightarrow c } \over {{{\left| c \right|}^2}}}{\overrightarrow b _1},\,\,\overrightarrow {{c_2}}  = \overrightarrow c  - {{\overrightarrow c .\,\overrightarrow a } \over {{{\left| {\overrightarrow a } \right|}^2}}}\overrightarrow a  - {{\overrightarrow b \,.\,\overrightarrow c } \over {{{\left| {{{\overrightarrow b }_1}} \right|}^2}}}{\overrightarrow b _1},$$

$$\overrightarrow {{c_3}}  = \overrightarrow c  - {{\overrightarrow c .\,\overrightarrow a } \over {{{\left| {\overrightarrow c } \right|}^2}}}\overrightarrow a  + {{\overrightarrow b .\,\overrightarrow c } \over {{{\left| c \right|}^2}}}{\overrightarrow b _1},\,\,\overrightarrow {{c_4}}  = \overrightarrow c  - {{\overrightarrow c .\,\overrightarrow a } \over {{{\left| {\overrightarrow c } \right|}^2}}}\overrightarrow a  - {{\overrightarrow b \,.\,\overrightarrow c } \over {{{\left| {{{\overrightarrow b }_1}} \right|}^2}}}{\overrightarrow b _1},$$ 

then the set of orthogonal vectors is

A. $$\left( {\overrightarrow a ,\overrightarrow {{b_1}} ,\overrightarrow {{c_3}} } \right)$$
B. $$\left( {\overrightarrow a ,\overrightarrow {{b_1}} ,\overrightarrow {{c_2}} } \right)$$
C. $$\left( {\overrightarrow a ,\overrightarrow {{b_1}} ,\overrightarrow {{c_1}} } \right)$$
D. $$\left( {\overrightarrow a ,\overrightarrow {{b_2}} ,\overrightarrow {{c_2}} } \right)$$

**Answer:** B

---

### Q312. (JEE ADVANCED 2005 · )

Incident ray is along the unit vector $$\hat{v}$$ and the reflected ray is along the unit vector $$\widehat{w}$$. The normal is along unit vector $$\hat{a}$$ outwards. Express $$\hat{w}$$, in terms of $$\hat{a}$$ and $$\hat{v}$$.

A. $$\widehat{w}=\hat{v}-2(\hat{a} \cdot \hat{v}) \cdot \hat{a}$$
B. $$\widehat{w}=\hat{v}+2(\hat{a} \cdot \hat{v}) \cdot \hat{a}$$
C. $$\widehat{w}=\hat{v}-3(\hat{a} \cdot \hat{v}) \cdot \hat{a}$$
D. $$\widehat{w}=5\hat{v}+3(\hat{a} \cdot \hat{v}) \cdot \hat{a}$$

**Answer:** A

<details><summary>Solution</summary>

Since $$\hat{v}$$ unit vector along the incident ray and $$\widehat{w}$$ unit vector along the reflected ray

Hence, $$\hat{a}$$ is a unit vector along the external bisector of $$\hat{v}$$ and $$\widehat{w}$$

$$\therefore \quad \hat{w}-\hat{v}=\lambda \hat{a}$$

Squaring on both sides

$${(\widehat w - \widehat v)^2} = {(\lambda \widehat a)^2}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mhdrshd7/c8b31c60-ef7d-4b15-ae7f-efac156fa414/f40a6bb0-b5bf-11f0-951a-4917ed83fbe2/file-jaoe38c1mhdrshd8.png)

$$\Rightarrow 1+1-2\cos2\theta=\lambda^2$$

$$\Rightarrow \quad \lambda^2=2(1-cos2\theta)$$

$$\Rightarrow \quad \lambda^{2}=2 \cdot 2 \sin ^{2} \theta$$

$$\Rightarrow \quad \lambda=2 \sin \theta$$

Hence, $$\quad \widehat{w}-\hat{v}=2 \sin \theta \cdot \hat{a}$$

$$\begin{aligned}
& =2 \cos \left(90^{\circ}-\theta\right) \cdot \hat{a} \\
& =-(2 \hat{a} \cdot \hat{v}) \cdot \hat{a} \\
\widehat{w} & =\hat{v}-2(\hat{a} \cdot \hat{v}) \cdot \hat{a}
\end{aligned}$$

</details>

---

### Q313. (JEE ADVANCED 2005 · easy)

If the incident ray on a surface is along the unit vector $$\widehat v\,\,,$$ the reflected ray is along the unit vector $$\widehat w\,\,$$ and the normal is along unit vector $$\widehat a\,\,$$ outwards. Express $$\widehat w\,\,$$  in terms of $$\widehat a\,\,$$ and $$\widehat v\,\,.$$
![](https://imagex.cdn.examgoal.net/8dQVCYVwFNvL2QjoU/C0Q7GdDEhnHakVn89HJFso7sSnGVs/a7Wdg5GaSy386Q9OJGRfa1/image.svg)


**Answer:** $$\widehat w = \widehat v - 2\left( {\widehat a\,.\,\widehat v} \right)\widehat a$$  

---

### Q314. (JEE MAIN 2004 · medium)

Let $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c $$ be three non-zero vectors such that no two of these are collinear. If the vector $$\overrightarrow a  + 2\overrightarrow b $$ is collinear with $$\overrightarrow c $$ and $$\overrightarrow b  + 3\overrightarrow c $$ is collinear with $$\overrightarrow a $$ ($$\lambda $$ being some non-zero scalar) then $$\overrightarrow a  + 2\overrightarrow b  + 6\overrightarrow c $$  equals to :

A. $\overrightarrow{0}$
B. $$\lambda \overrightarrow b $$
C. $$\lambda \overrightarrow c $$
D. $$\lambda \overrightarrow a $$

**Answer:** A

<details><summary>Solution</summary>

If $\overrightarrow{\mathbf{a}}+2 \overrightarrow{\mathbf{b}}$ is collinear with $\overrightarrow{\mathbf{c}}$, then

$$
\overrightarrow{\mathbf{a}}+2 \overrightarrow{\mathbf{b}}=t \overrightarrow{\mathbf{c}}
$$

Also, if $\overrightarrow{\mathbf{b}}+3 \overrightarrow{\mathbf{c}}$ is collinear with $\overrightarrow{\mathbf{a}}$, then

$$
\begin{aligned}
& \overrightarrow{\mathbf{b}}+3 \overrightarrow{\mathbf{c}}=\lambda \overrightarrow{\mathbf{a}} \\\\
& \Rightarrow \overrightarrow{\mathbf{b}}=\lambda \overrightarrow{\mathbf{a}}-3 \overrightarrow{\mathbf{c}}
\end{aligned}
$$

On putting this value in Eq. (i), we get

$$
\overrightarrow{\mathbf{a}}+2(\lambda \overrightarrow{\mathbf{a}}-3 \overrightarrow{\mathbf{c}})=t \overrightarrow{\mathbf{c}}
$$

$$

\Rightarrow  \overrightarrow{\mathbf{a}}+2 \lambda \overrightarrow{\mathbf{a}}-6 \overrightarrow{\mathbf{c}}=t \overrightarrow{\mathbf{c}} $$

$$
\Rightarrow (\overrightarrow{\mathbf{a}}-6 \overrightarrow{\mathbf{c}})=t \overrightarrow{\mathbf{c}}-2 \lambda \overrightarrow{\mathbf{a}}

$$

On comparing, we get

and $-6=t $

$\Rightarrow t=-6$

From Eq. (i),

$$\vec{a}+2 \vec{b}=-6 \vec{c} $$

$$\Rightarrow \vec{a}+2 \vec{b}+6 \vec{c}=\overrightarrow{0}$$

</details>

---

### Q315. (JEE MAIN 2004 · medium)

Let $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c $$ be non-zero vectors such that $$\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \overrightarrow c  = {1 \over 3}\left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right|\overrightarrow a \,\,.$$ If $$\theta $$ is the acute angle between the vectors $${\overrightarrow b }$$ and $${\overrightarrow c },$$  then $$sin\theta $$ equals :

A. $${{2\sqrt 2 } \over 3}$$
B. $${{\sqrt 2 } \over 3}$$
C. $${2 \over 3}$$
D. $${1 \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

Given $$\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \overrightarrow c  = {1 \over 3}\left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right|\overrightarrow a $$

Clearly $$\overrightarrow a $$ and $$\overrightarrow b $$ are noncollinear

$$ \Rightarrow \left( {\overrightarrow a .\overrightarrow c } \right)\overrightarrow b  - \left( {\overrightarrow b .\overrightarrow c } \right)\overrightarrow a  = {1 \over 3}\left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right|\overrightarrow a $$

$$\therefore$$ $$\overrightarrow a .\overrightarrow c  = 0$$ 

and $$ - \overrightarrow b .\overrightarrow c  = {1 \over 3}\left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right| \Rightarrow \cos \theta  = {{ - 1} \over 3}$$

$$\therefore$$ $$\sin \theta  = \sqrt {1 - {1 \over 9}}  = {{2\sqrt 2 } \over 3}$$

$$\,\,\,\,\,\,\,\left[ {} \right.$$ $$\theta $$ is acute angle between $$\overrightarrow b $$ and $$\overrightarrow c $$ $$\left. {} \right]$$

</details>

---

### Q316. (JEE MAIN 2004 · medium)

Let $$\overrightarrow u ,\overrightarrow v ,\overrightarrow w $$ be such that $$\left| {\overrightarrow u } \right| = 1,\,\,\,\left| {\overrightarrow v } \right|2,\,\,\,\left| {\overrightarrow w } \right|3.$$ If the projection $${\overrightarrow v }$$ along $${\overrightarrow u }$$ is equal to that of $${\overrightarrow w }$$ along $${\overrightarrow u }$$ and $${\overrightarrow v },$$  $${\overrightarrow w }$$ are perpendicular to each other then $$\left| {\overrightarrow u  - \overrightarrow v  + \overrightarrow w } \right|$$ equals :

A. $$14$$
B. $${\sqrt {7} }$$
C. $${\sqrt {14} }$$
D. $$2$$

**Answer:** C

<details><summary>Solution</summary>

Projection of $$\overrightarrow v $$ along $$\overrightarrow u  = {{\overrightarrow v .\overrightarrow u } \over {\left| {\overrightarrow u } \right|}} = {{\overrightarrow v .\overrightarrow u } \over 2}$$

projection of $$\overrightarrow w $$  along $$\overrightarrow u  = {{\overrightarrow w .\overrightarrow u } \over {\left| {\overrightarrow u } \right|}} = {{\overrightarrow w .\overrightarrow u } \over 2}$$

Given $${{\overrightarrow v .\overrightarrow u } \over 2} = {{\overrightarrow w .\overrightarrow u } \over 2}\,\,\,\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

Also, $$\overrightarrow v .\overrightarrow w  = 0\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 2 \right)$$

Now $${\left| {\overrightarrow u  - \overrightarrow v  + \overrightarrow w } \right|^2}$$ 

$$ = {\left| {\overrightarrow u } \right|^2} + {\left| {\overrightarrow v } \right|^2} + {\left| {\overrightarrow w } \right|^2} - $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,2\overrightarrow u .\overrightarrow v  - 2\overrightarrow v .\overrightarrow w  + 2\overrightarrow u .\overrightarrow w $$

$$ = 1 + 4 + 9 + 0$$  [ From $$(1)$$ and $$(2)$$ ]  $$=14$$ 

$$\therefore$$ $$\left| {\overrightarrow u  - \overrightarrow v  + \overrightarrow w } \right| = \sqrt {14} $$

</details>

---

### Q317. (JEE MAIN 2004 · easy)

A particle acted on by constant forces $$4\widehat i + \widehat j - 3\widehat k$$ and $$3\widehat i + \widehat j - \widehat k$$ is displaced from the point $$\widehat i + 2\widehat j + 3\widehat k$$ to the point $$\,5\widehat i + 4\widehat j + \widehat k.$$ The total work done by the forces is :

A. $$50$$ units
B. $$20$$ units
C. $$30$$ units
D. $$40$$ units

**Answer:** D

<details><summary>Solution</summary>

The work done by a force on a particle is given by the dot product of the force and the displacement vector of the particle. The displacement vector can be found by subtracting the initial position from the final position:

$$\mathbf{displacement} = \mathbf{final\ position} - \mathbf{initial\ position} = (5\widehat i + 4\widehat j + \widehat k) - (\widehat i + 2\widehat j + 3\widehat k) = 4\widehat i + 2\widehat j - 2\widehat k$$

The total work done by the two forces is equal to the sum of the work done by each force. The work done by each force can be calculated as the dot product of the force and the displacement:

$$\mathbf{work\ done\ by\ force\ 1} = (4\widehat i + \widehat j - 3\widehat k) \cdot (4\widehat i + 2\widehat j - 2\widehat k) = 4 \cdot 4 + 1 \cdot 2 - 3 \cdot -2 = 16 + 2 + 6 = 24$$

$$\mathbf{work\ done\ by\ force\ 2} = (3\widehat i + \widehat j - \widehat k) \cdot (4\widehat i + 2\widehat j - 2\widehat k) = 3 \cdot 4 + 1 \cdot 2 - 1 \cdot -2 = 12 + 2 + 2 = 16$$

The total work done by the forces is the sum of the work done by each force:

$$\mathbf{total\ work\ done} = 24 + 16 = 40$$

Therefore, the total work done by the forces is 40 J (joules) or 40 units.

</details>

---

### Q318. (JEE MAIN 2004 · medium)

If $${\overrightarrow a ,\overrightarrow b ,\overrightarrow c }$$ are non-coplanar vectors and $$\lambda $$ is a real number, then the vectors $${\overrightarrow a  + 2\overrightarrow b  + 3\overrightarrow c ,\,\,\lambda \overrightarrow b  + 4\overrightarrow c }$$ and $$\left( {2\lambda  - 1} \right)\overrightarrow c $$ are non coplanar for :

A. no value of $$\lambda $$
B. all except one value of $$\lambda $$
C. all except two values of $$\lambda $$
D. all values of $$\lambda $$

**Answer:** C

<details><summary>Solution</summary>

Vectors $$\overrightarrow a  + 2\overrightarrow b  + 3\overrightarrow c ,\lambda \overrightarrow b  + 4\overrightarrow c ,\,\,\,$$ 

and $$\left( {2\lambda  - 1} \right)\overrightarrow c $$ are 

coplanar if $$\left| {\matrix{
   1 & 2 & 3  \cr 
   0 & \lambda  & 4  \cr 
   0 & 0 & {2\lambda  - 1}  \cr 

 } } \right| = 0$$

$$ \Rightarrow \lambda \left( {2\lambda  - 1} \right) = 0 \Rightarrow \lambda  = 0$$ or $${1 \over 2}$$

$$\therefore$$ Forces are noncoplanar for all $$\lambda ,$$ 

except $$\lambda  = 0,{1 \over 2}$$

</details>

---

### Q319. (JEE ADVANCED 2004 · easy)

The unit vector which is orthogonal to the vector $$3\overrightarrow i  + 2\overrightarrow j  + 6\overrightarrow k $$ and is coplanar with the vectors $$\,2\widehat i + \widehat j + \widehat k$$ and $$\,\widehat i - \widehat j + \widehat k$$$$\,\,\,$$ is

A. $${{2\widehat i - 6\widehat j + \widehat k} \over {\sqrt {41} }}$$
B. $${{2\widehat i - 3\widehat j} \over {\sqrt {13} }}$$
C. $${{3\widehat i - \widehat k} \over {\sqrt {10} }}$$
D. $${{4\widehat i + 3\widehat j - 3\widehat k} \over {\sqrt {34} }}$$

**Answer:** C

---

### Q320. (JEE ADVANCED 2004 · medium)

If $$\overrightarrow a  = \left( {\widehat i + \widehat j + \widehat k} \right),\overrightarrow a .\overrightarrow b  = 1$$ and $$\overrightarrow a  \times \overrightarrow b  = \widehat j - \widehat k,$$ then $$\overrightarrow b $$  is

A. $$\widehat i - \widehat j + \widehat k$$
B. $$2\widehat j - \widehat k$$
C. $$\widehat i$$
D. $$2\widehat i$$

**Answer:** C

---

### Q321. (JEE ADVANCED 2004 · hard)

If $$\overrightarrow a ,\overrightarrow b ,\overrightarrow c $$ and $$\overrightarrow d $$ are distinct vectors such that 

$$\,\overrightarrow a  \times \overrightarrow c  = \overrightarrow b  \times \overrightarrow d $$ and $$\overrightarrow a  \times \overrightarrow b  = \overrightarrow c  \times \overrightarrow d \,.$$ Prove  that 

$$\left( {\overrightarrow a  - \overrightarrow d } \right).\left( {\overrightarrow b  - \overrightarrow c } \right) \ne 0\,\,i.e.\,\,\,\overrightarrow a .\overrightarrow b  + \overrightarrow d .\overrightarrow c  \ne \overrightarrow d .\overrightarrow b  + \overrightarrow a .\overrightarrow c $$


**Answer:** Solve it.

---

### Q322. (JEE MAIN 2003 · medium)

If $$\overrightarrow a  \times \overrightarrow b  = \overrightarrow b  \times \overrightarrow c  = \overrightarrow c  \times \overrightarrow a $$ then $$\overrightarrow a  + \overrightarrow b  + \overrightarrow c  = $$

A. $$abc$$
B. $$-1$$
C. $$0$$
D. $$2$$

**Answer:** C

<details><summary>Solution</summary>

Let $$\overrightarrow a  + \overrightarrow b  + \overrightarrow c  = \overrightarrow r .$$ Then

$$\overrightarrow a  \times \left( {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right) = \overrightarrow a  \times \overrightarrow r $$

$$ \Rightarrow 0 + \overrightarrow a  \times \overrightarrow b  + \overrightarrow a  \times \overrightarrow c  = \overrightarrow a  \times \overrightarrow r $$

$$ \Rightarrow \overrightarrow a  \times \overrightarrow b  - \overrightarrow c  \times \overrightarrow a  = \overrightarrow a  \times \overrightarrow r $$

$$ \Rightarrow \overrightarrow a  \times \overrightarrow r  = \overrightarrow 0 $$

Similarly $$\overrightarrow b  \times \overrightarrow r  = \overrightarrow 0 \,\,\,\& \,\,\,\overrightarrow c  \times \overrightarrow r  = \overrightarrow 0 $$

Above three conditions will be satisfied for non-zero vectors if and only if $$\overrightarrow r  = \overrightarrow 0 $$

</details>

---

### Q323. (JEE MAIN 2003 · medium)

Let $$\overrightarrow u  = \widehat i + \widehat j,\,\overrightarrow v  = \widehat i - \widehat j$$ and $$\overrightarrow w  = \widehat i + 2\widehat j + 3\widehat k\,\,.$$ If $$\widehat n$$ is a unit vector such that $$\overrightarrow u .\widehat n = 0$$ and $$\overrightarrow v .\widehat n = 0\,\,,$$ then $$\left| {\overrightarrow w .\widehat n} \right|$$ is equal to :

A. $$3$$
B. $$0$$
C. $$1$$
D. $$2$$

**Answer:** A

<details><summary>Solution</summary>

Since, $\hat{\mathbf{n}} \perp \overrightarrow{\mathbf{u}}$ and $\hat{\mathbf{n}} \perp \overrightarrow{\mathbf{v}}$

$$
\begin{aligned}
\Rightarrow \hat{\mathbf{n}} & =\frac{\overrightarrow{\mathbf{u}} \times \overrightarrow{\mathbf{v}}}{|\overrightarrow{\mathbf{u}} \times \overrightarrow{\mathbf{v}}|} \\\\
\therefore|\overrightarrow{\mathbf{w}} \cdot \hat{\mathbf{n}}| & =\left|\frac{\overrightarrow{\mathbf{w}} \cdot(\overrightarrow{\mathbf{u}} \times \overrightarrow{\mathbf{v}})}{|\overrightarrow{\mathbf{u}} \times \overrightarrow{\mathbf{v}}|}\right| \\\\
& =\frac{|\overrightarrow{\mathbf{w}} \cdot(\overrightarrow{\mathbf{u}} \times \overrightarrow{\mathbf{v}})|}{|\overrightarrow{\mathbf{u}} \times \overrightarrow{\mathbf{v}}|}
\end{aligned}
$$

$$
\begin{aligned}
& \text { Now, } \overrightarrow{\mathbf{w}} \cdot(\overrightarrow{\mathbf{u}} \times \overrightarrow{\mathbf{v}})=\left|\begin{array}{rrr}
1 & 2 & 3 \\
1 & 1 & 0 \\
1 & -1 & 0
\end{array}\right|=-6 \\\\
& \begin{array}{ll}
\Rightarrow  |\overrightarrow{\mathbf{w}} \cdot(\overrightarrow{\mathbf{u}} \times \overrightarrow{\mathbf{v}})|=6 \\\\
\text { and }  \overrightarrow{\mathbf{u}} \times \overrightarrow{\mathbf{v}}=(\hat{\mathbf{i}}+\hat{\mathbf{j}}) \times(\hat{\mathbf{i}}-\hat{\mathbf{j}})-2 \hat{\mathbf{k}} \\\\
\Rightarrow  |\overrightarrow{\mathbf{u}} \times \overrightarrow{\mathbf{v}}|=2 \\\\
\therefore  |\overrightarrow{\mathbf{w}} \cdot \hat{\mathbf{n}}|=\frac{6}{2}=3
\end{array}
\end{aligned}
$$

</details>

---

### Q324. (JEE MAIN 2003 · easy)

The vectors $$\overrightarrow {AB}  = 3\widehat i + 4\widehat k\,\,\& \,\,\overrightarrow {AC}  = 5\widehat i - 2\widehat j + 4\widehat k$$ are the sides of triangle $$ABC.$$ The length of the median through $$A$$ is :

A. $$\sqrt {288} $$
B. $$\sqrt {18} $$
C. $$\sqrt {72} $$
D. $$\sqrt {33} $$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/nlN8TOHdMaAyDG829/NavHIZJHjqeOtZPOBdZnSmBtua9FJ/bkAy9DXynVLetNttFTpO45/image.png)

$$PV\,\,$$ of $$\,\,\overrightarrow {AD} $$ $$ = {{\left( {3 + 5} \right)i + \left( {0 - 2} \right)j + \left( {4 + 4} \right)k} \over 2}$$

$$ = 4i - j + 4k\,\,$$ 

or $$\,\,\,\left| {\overrightarrow {AD} } \right| = \sqrt {16 + 16 + 1}  = \sqrt {33} $$

</details>

---

### Q325. (JEE MAIN 2003 · easy)

$$\overrightarrow a \,,\overrightarrow b \,,\overrightarrow c $$  are $$3$$ vectors, such that 

$$\overrightarrow a  + \overrightarrow b  + \overrightarrow c  = 0$$ , $$\left| {\overrightarrow a } \right| = 1\,\,\,\left| {\overrightarrow b } \right| = 2,\,\,\,\left| {\overrightarrow c } \right| = 3,$$,

 then $${\overrightarrow a .\overrightarrow b  + \overrightarrow b .\overrightarrow c  + \overrightarrow c .\overrightarrow a }$$ is equal to :

A. $$1$$
B. $$0$$
C. $$-7$$
D. $$7$$

**Answer:** C

<details><summary>Solution</summary>

$$\overrightarrow a  + \overrightarrow b  + \overrightarrow c  = 0$$ 

$$ \Rightarrow \left( {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right).\left( {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right) = 0$$

$${\left| {\overrightarrow a } \right|^2} + {\left| {\overrightarrow b } \right|^2} + {\left| {\overrightarrow c } \right|^2} + 2\left( {\overrightarrow a .\overrightarrow b  + \overrightarrow b .\overrightarrow c  + \overrightarrow c .\overrightarrow a } \right) = 0$$

$$\overrightarrow a .\overrightarrow b  + \overrightarrow b .\overrightarrow c  + \overrightarrow c .\overrightarrow a  = {{ - 1 - 4 - 9} \over 2}$$

$$ =  - 7$$

</details>

---

### Q326. (JEE MAIN 2003 · medium)

A tetrahedron has vertices at $$O(0,0,0), A(1,2,1) B(2,1,3)$$ and $$C(-1,1,2).$$ Then the angle between the faces $$OAB$$ and $$ABC$$ will be :

A. $${90^ \circ }$$
B. $${\cos ^{ - 1}}\left( {{{19} \over {35}}} \right)$$
C. $${\cos ^{ - 1}}\left( {{{17} \over {31}}} \right)$$
D. $${30^ \circ }$$

**Answer:** B

<details><summary>Solution</summary>

Vector perpendicular to the face $$OAB$$

$$ = \overrightarrow {OA}  \times \overrightarrow {OB}  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & 2 & 1  \cr 
   2 & 1 & 3  \cr 

 } } \right| = 5\widehat i - \widehat j - 3\widehat k$$

Vector perpendicular to the face $$ABC$$

$$ = \overrightarrow {AB}  \times \overrightarrow {AC}  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & { - 1} & 2  \cr 
   { - 2} & { - 1} & 1  \cr 

 } } \right| = \widehat i - 5\widehat j - 3\widehat k$$

Angle between the faces $$=$$ angle between their normals

$$\cos \theta  = \left| {{{5 + 5 + 9} \over {\sqrt {35} \sqrt {35} }}} \right| = {{19} \over {35}}$$ 

or $$\theta  = {\cos ^{ - 1}}\left( {{{19} \over {35}}} \right)$$

</details>

---

### Q327. (JEE MAIN 2003 · medium)

If $$\left| {\matrix{
   a & {{a^2}} & {1 + {a^3}}  \cr 
   b & {{b^2}} & {1 + {b^3}}  \cr 
   c & {{c^2}} & {1 + {c^3}}  \cr 

 } } \right| = 0$$ and vectors $$\left( {1,a,{a^2}} \right),\,\,$$

$$\left( {1,b,{b^2}} \right)$$ and $$\left( {1,c,{c^2}} \right)\,$$ are non-coplanar, then the product $$abc$$ equals :

A. $$0$$
B. $$2$$
C. $$-1$$
D. $$1$$

**Answer:** C

<details><summary>Solution</summary>

$$\left| {\matrix{
   a & {{a^2}} & {1 + {a^3}}  \cr 
   b & {{b^2}} & {1 + {b^3}}  \cr 
   c & {{c^2}} & {1 + {c^3}}  \cr 

 } } \right| = 0$$

$$ \Rightarrow \left| {\matrix{
   a & {{a^2}} & 1  \cr 
   b & {{b^2}} & 1  \cr 
   c & {{c^2}} & 1  \cr 

 } } \right| + \left| {\matrix{
   a & {{a^2}} & {{a^3}}  \cr 
   b & {{b^2}} & {{b^3}}  \cr 
   c & {{c^2}} & {{c^3}}  \cr 

 } } \right| = 0$$

$$ \Rightarrow \left( {1 + abc} \right)\left| {\matrix{
   1 & a & {{a^2}}  \cr 
   1 & b & {{b^2}}  \cr 
   1 & c & {{c^2}}  \cr 

 } } \right| = 0$$

As $$\,\,\,\left| {\matrix{
   1 & a & {{a^2}}  \cr 
   1 & b & {{b^2}}  \cr 
   1 & c & {{c^2}}  \cr 

 } } \right| \ne 0$$  (given condition) 

$$\therefore$$ $$abc=-1$$

</details>

---

### Q328. (JEE MAIN 2003 · easy)

Consider points $$A, B, C$$ and $$D$$ with position 

vectors $$7\widehat i - 4\widehat j + 7\widehat k,\widehat i - 6\widehat j + 10\widehat k, - \widehat i - 3\widehat j + 4\widehat k$$     and $$5\widehat i - \widehat j + 5\widehat k$$ respectively. Then $$ABCD$$ is a :

A. parallelogram but not a rhombus
B. square
C. rhombus
D. None

**Answer:** D

<details><summary>Solution</summary>

$$A = \left( {7, - 4,7} \right),B = \left( {1, - 6,10} \right),$$

$$C = \left( { - 1, - 3,4} \right)$$ and $$D = \left( {5, - 1,5} \right)$$

$$AB = \sqrt {{{\left( {7 - 1} \right)}^2} + {{\left( { - 4 + 6} \right)}^2} + {{\left( {7 - 10} \right)}^2}} $$

$$ = \sqrt {36 + 4 + 9}  = 7$$

Similarly $$BC = 7,\,\,CD = \sqrt {41} ,\,\,DA = \sqrt {17} $$ 

$$\therefore$$ None of the options is satisfied

</details>

---

### Q329. (JEE MAIN 2003 · medium)

If $$\overrightarrow u \,,\overrightarrow v $$ and $$\overrightarrow w $$ are three non-coplanar vectors, then $$\,\left( {\overrightarrow u  + \overrightarrow v  - \overrightarrow w } \right).\left( {\overrightarrow u  - \overrightarrow v } \right) \times \left( {\overrightarrow v  - \overrightarrow w} \right)$$ equals :

A. $$3\overrightarrow u .\overrightarrow v  \times \overrightarrow w $$
B. $$0$$
C. $$\overrightarrow u .\overrightarrow v  \times \overrightarrow w $$
D. $$\overrightarrow u .\overrightarrow w  \times \overrightarrow v $$

**Answer:** C

<details><summary>Solution</summary>

$$\left( {\overrightarrow u  + \overrightarrow v  - \overrightarrow w } \right).\left( {\overrightarrow u  \times \overrightarrow v  - \overrightarrow u  \times \overrightarrow w  - \overrightarrow v  \times \overrightarrow v  + \overrightarrow v  \times \overrightarrow w } \right)$$

$$ = \left( {\overrightarrow u  + \overrightarrow v  - \overrightarrow w } \right).\left( {\overrightarrow u  \times \overrightarrow v  - \overrightarrow u  \times \overrightarrow w  + \overrightarrow v  \times \overrightarrow w } \right) = \overrightarrow u .\left( {\overrightarrow u  \times \overrightarrow v } \right)$$

$$ - \overrightarrow u .\left( {\overrightarrow u  \times \overrightarrow w } \right) + \overrightarrow u .\left( {\overrightarrow v  \times \overrightarrow w } \right) + \overrightarrow v .\left( {\overrightarrow u  \times \overrightarrow v } \right) - \overrightarrow v .\left( {\overrightarrow u  \times \overrightarrow w } \right)$$

$$ + \overrightarrow v .\left( {\overrightarrow v  \times \overrightarrow w } \right) - \overrightarrow w .\left( {\overrightarrow u  \times \overrightarrow v } \right) + \overrightarrow w .\left( {\overrightarrow u  \times \overrightarrow w } \right) - \overrightarrow w .\left( {\overrightarrow u  \times \overrightarrow w } \right)$$

$$ = \overrightarrow u .\left( {\overrightarrow v  \times \overrightarrow w } \right) - \overrightarrow v .\left( {\overrightarrow u  \times \overrightarrow w } \right) - \overrightarrow w .\left( {\overrightarrow u  \times \overrightarrow v } \right)$$

$$ = \left[ {\left. {\overrightarrow u \overrightarrow v \overrightarrow w } \right)} \right] + \left[ {\left. {\overrightarrow v \overrightarrow w \overrightarrow u } \right)} \right] - \left[ {\overrightarrow w \overrightarrow u \overrightarrow v } \right]$$

$$ = \overrightarrow u .\left( {\overrightarrow v  \times \overrightarrow w } \right)$$

</details>

---

### Q330. (JEE ADVANCED 2003 · medium)

The value of $$'a'$$ so that the volume of parallelopiped formed by $$\widehat i + a\widehat j + \widehat k,\widehat j + a\widehat k$$ and $$a\widehat i + \widehat k$$ becomes minimum is

A. $$-3$$
B. $$3$$
C. $$1/\sqrt 3 $$
D. $$\sqrt 3 $$

**Answer:** C

---

### Q331. (JEE ADVANCED 2003 · hard)

If $$\overrightarrow u ,\overrightarrow v ,\overrightarrow w ,$$ are three non-coplanar unit vectors and $$\alpha ,\beta ,\gamma $$ are the angles between $$\overrightarrow u $$ and $$\overrightarrow v $$ and $$\overrightarrow w ,$$  $$\overrightarrow w $$ and $$\overrightarrow u $$ respectively and $$\overrightarrow x ,\overrightarrow y ,\overrightarrow z ,$$ are unit vectors along the bisectors of the angles $$\alpha ,\,\,\beta ,\,\,\gamma $$ respectively. Prove that $$\,\left[ {\overrightarrow x  \times \overrightarrow y \,\,\overrightarrow y  \times \overrightarrow z \,\,\overrightarrow z  \times \overrightarrow x } \right] = {1 \over {16}}{\left[ {\overrightarrow u \,\,\overrightarrow v \,\,\overrightarrow w } \right]^2}\,{\sec ^2}{\alpha  \over 2}{\sec ^2}{\beta  \over 2}{\sec ^2}{\gamma  \over 2}.$$


**Answer:** Solve it.

---

### Q332. (JEE MAIN 2002 · medium)

If $$\overrightarrow a \,\,,\,\,\overrightarrow b \,\,,\,\,\overrightarrow c $$ are vectors such that $$\left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right] = 4$$ then $$\left[ {\overrightarrow a \, \times \overrightarrow b \,\,\overrightarrow b  \times \,\overrightarrow c \,\,\overrightarrow c \, \times \overrightarrow a } \right] = $$

A. $$16$$
B. $$64$$
C. $$4$$
D. $$8$$

**Answer:** A

<details><summary>Solution</summary>

We have, $$\left[ {\overrightarrow a  \times \overrightarrow b \,\,\overrightarrow b  \times \overrightarrow c \,\,\overrightarrow c  \times \overrightarrow a } \right]$$

$$ = \left( {\overrightarrow a  \times \overrightarrow b } \right).\,\,\left\{ {\left( {\overrightarrow b  \times \overrightarrow c } \right) \times \left( {\overrightarrow c  \times \overrightarrow a } \right)} \right\}$$

$$ = \left( {\overrightarrow a  \times \overrightarrow b } \right).\,\,\left\{ {\left( {\overrightarrow m \,.\,\overrightarrow a } \right)\overrightarrow c  - \left( {\overrightarrow m \,.\,\overrightarrow c } \right)\overrightarrow a } \right\}$$

( where $$\overrightarrow m  = \overrightarrow b  \times \overrightarrow c $$ )

$$ = \left\{ {\left( {\overrightarrow a  \times \overrightarrow b } \right).\overrightarrow c } \right\}.\,\left\{ {\overrightarrow a \,.\,\left( {\overrightarrow b  \times \overrightarrow c } \right)} \right\}$$

$$ = {\left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right]^2} = {4^2} = 16.$$

</details>

---

### Q333. (JEE MAIN 2002 · medium)

If the vectors $\overrightarrow{\mathbf{a}}, \overrightarrow{\mathbf{b}}$ and $\overrightarrow{\mathbf{c}}$ from the sides $B C, C A$ and $A B$ respectively of a triangle $A B C$, then :

A. $\overrightarrow{\mathbf{a}} \cdot \overrightarrow{\mathbf{b}}=\overrightarrow{\mathbf{b}} \cdot \overrightarrow{\mathbf{c}}=\overrightarrow{\mathbf{c}} \cdot \overrightarrow{\mathbf{b}}=0$
B. $\overrightarrow{\mathbf{a}} \times \overrightarrow{\mathbf{b}}=\overrightarrow{\mathbf{b}} \times \overrightarrow{\mathbf{c}}=\overrightarrow{\mathbf{c}} \times \overrightarrow{\mathbf{a}}$
C. $\overrightarrow{\mathbf{a}} \cdot \overrightarrow{\mathbf{b}}=\overrightarrow{\mathbf{b}} \cdot \overrightarrow{\mathbf{c}}=\overrightarrow{\mathbf{c}} \cdot \overrightarrow{\mathbf{a}}=0$
D. $\overrightarrow{\mathbf{a}} \times \overrightarrow{\mathbf{a}}+\overrightarrow{\mathbf{a}} \times \overrightarrow{\mathbf{c}}+\overrightarrow{\mathbf{c}} \times \overrightarrow{\mathbf{a}}=\overrightarrow{\mathbf{0}}$

**Answer:** B

<details><summary>Solution</summary>

If $\overrightarrow{\mathbf{a}}, \overrightarrow{\mathbf{b}}$ and $\overrightarrow{\mathbf{c}}$ are the sides of $\mathbf{a}$ triangle, then 

$\overrightarrow{\mathbf{a}}+\overrightarrow{\mathbf{b}}+\overrightarrow{\mathbf{c}}=\overrightarrow{\mathbf{0}}$

Since,

$$
\begin{aligned}
\vec{a}+\vec{b}+\vec{c} & =\overrightarrow{0} \\\\
\vec{a}+\vec{b} & =-\vec{c}
\end{aligned}
$$

$$
\begin{array}{ll}
\Rightarrow & (\vec{a}+\vec{b}) \times \vec{c}=-\vec{c} \times \vec{c} \\\\
\Rightarrow & \vec{a} \times \vec{c}+\vec{b} \times \vec{c}=\overrightarrow{0} \\\\
\Rightarrow & \vec{b} \times \vec{c}=\vec{c} \times \vec{a} \\\\
\text { Similarly, } & \vec{a} \times \vec{b}=\vec{b} \times \vec{c} \\\\
\text { Hence, } & \vec{a} \times \vec{b}=\vec{b} \times \vec{c}=\vec{c} \times \vec{a}
\end{array}
$$

</details>

---

### Q334. (JEE MAIN 2002 · easy)

If $$\left| {\overrightarrow a } \right| = 5,\left| {\overrightarrow b } \right| = 4,\left| {\overrightarrow c } \right| = 3$$ thus what will be the value of $$\left| {\overrightarrow a .\overrightarrow b  + \overrightarrow b .\overrightarrow c  + \overrightarrow c .\overrightarrow a } \right|,$$ given that $$\overrightarrow a  + \overrightarrow b  + \overrightarrow c  = 0$$ :

A. $$25$$
B. $$50$$
C. $$-25$$
D. $$-50$$

**Answer:** A

<details><summary>Solution</summary>

We have, $$\overrightarrow a  + \overrightarrow b  + \overrightarrow c  = \overrightarrow 0 $$

$$ \Rightarrow {\left( {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right)^2} = 0$$

$$ \Rightarrow {\left| {\overrightarrow a } \right|^2} + {\left| {\overrightarrow b } \right|^2} + {\left| {\overrightarrow c } \right|^2}$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\, + 2\left( {\overrightarrow a \,.\,\overrightarrow b  + \overrightarrow b \,.\,\overrightarrow c  + \overrightarrow c \,.\,\overrightarrow a } \right) = 0$$

$$ \Rightarrow 25 + 16 + 9 + 2\left( {\overrightarrow a \,.\,\overrightarrow b  + \overrightarrow b \,.\,\overrightarrow c  + \overrightarrow c \,.\,\overrightarrow a } \right) = 0$$

$$ \Rightarrow \left( {\overrightarrow a \,.\,\overrightarrow b  + \overrightarrow b \,.\,\overrightarrow c  + \overrightarrow c \,.\,\overrightarrow a } \right) =  - 25.$$

$$\therefore$$ $$\left| {\overrightarrow a \,.\,\overrightarrow b  + \overrightarrow b \,.\,\overrightarrow c  + \overrightarrow c \,.\,\overrightarrow a } \right| = 25.$$

</details>

---

### Q335. (JEE MAIN 2002 · easy)

$$\overrightarrow a  = 3\widehat i - 5\widehat j$$ and $$\overrightarrow b  = 6\widehat i + 3\widehat j$$ are two vectors and $$\overrightarrow c $$ is a vector such that $$\overrightarrow c  = \overrightarrow a  \times \overrightarrow b $$ then $$\left| {\overrightarrow a } \right|:\left| {\overrightarrow b } \right|:\left| {\overrightarrow c } \right|$$ =

A. $$\sqrt {34} :\sqrt {45} :\sqrt {39} $$
B. $$\sqrt {34} :\sqrt {45} :39$$
C. $$34:39:45$$
D. $$\,39:35:34$$

**Answer:** B

<details><summary>Solution</summary>

To solve this problem, let's take it step by step, beginning with calculating each of the vector magnitudes (or norms) and then finding the magnitude of the cross product vector $\overrightarrow{c}$.

Given vectors $\overrightarrow{a}$ and $\overrightarrow{b}$ are:

$\overrightarrow{a} = 3\widehat{i} - 5\widehat{j}$

$\overrightarrow{b} = 6\widehat{i} + 3\widehat{j}$

- **Magnitude of $\overrightarrow{a}$**

The magnitude of vector $\overrightarrow{a}$ is calculated using the formula:

$\left| \overrightarrow{a} \right| = \sqrt{(3)^2 + (-5)^2} = \sqrt{9 + 25} = \sqrt{34}.$

- **Magnitude of $\overrightarrow{b}$**

Similarly, the magnitude of vector $\overrightarrow{b}$ is calculated as:

$\left| \overrightarrow{b} \right| = \sqrt{(6)^2 + (3)^2} = \sqrt{36 + 9} = \sqrt{45}.$

- **Calculating $\overrightarrow{c} = \overrightarrow{a} \times \overrightarrow{b}$**

The cross product of two vectors $\overrightarrow{a}$ and $\overrightarrow{b}$ in 3-dimensional space is given by:

$\overrightarrow{c} = \overrightarrow{a} \times \overrightarrow{b} = \left| \begin{array}{ccc} \widehat{i} & \widehat{j} & \widehat{k} \\ 3 & -5 & 0 \\ 6 & 3 & 0 \end{array} \right|$

For our provided vectors, the $k$ component of both vectors is $0$, thus their cross product will be purely in the $k$ direction. The determinant simplifies to:

$\overrightarrow{c} = (3 \times 3 - (-5) \times 6)\widehat{k} = (9 + 30)\widehat{k} = 39\widehat{k}.$

- **Magnitude of $\overrightarrow{c}$**

The magnitude of vector $\overrightarrow{c}$ is:

$\left| \overrightarrow{c} \right| = \sqrt{39^2} = 39.$

Finally, the ratio of the magnitudes of vectors $\overrightarrow{a}$, $\overrightarrow{b}$, and $\overrightarrow{c}$ is thus:

$\sqrt{34}:\sqrt{45}:39.$

Therefore, the correct answer is:

Option B) $\sqrt{34}:\sqrt{45}:39.$

</details>

---

### Q336. (JEE MAIN 2002 · easy)

If the vectors $$\overrightarrow c ,\overrightarrow a  = x\widehat i + y\widehat j + z\widehat k$$ and $$\widehat b = \widehat j$$ are such that $$\overrightarrow a ,\overrightarrow c $$ and $$\overrightarrow b $$ form a right handed system then $${\overrightarrow c }$$ is :

A. $$z\widehat i - x\widehat k$$
B. $$\overrightarrow 0 $$
C. $$y\widehat j$$
D. $$ - z\widehat i + x\widehat k$$

**Answer:** A

<details><summary>Solution</summary>

Since $$\overrightarrow a ,\overrightarrow c ,\overrightarrow b $$ form a right handed system,

$$\therefore$$ $$\overrightarrow c  = \overrightarrow b  \times \overrightarrow a  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   0 & 1 & 0  \cr 
   x & y & z  \cr 

 } } \right|$$

$$ = z\widehat i - x\widehat k$$

</details>

---

### Q337. (JEE MAIN 2002 · easy)

If $$\left| {\overrightarrow a } \right| = 4,\left| {\overrightarrow b } \right| = 2$$ and the angle between $${\overrightarrow a }$$ and $${\overrightarrow b }$$ is $$\pi /6$$ then $${\left( {\overrightarrow a  \times \overrightarrow b } \right)^2}$$ is equal to :

A. $$48$$
B. $$16$$
C. $$\overrightarrow a $$
D. none of these

**Answer:** B

<details><summary>Solution</summary>

$${\left( {\overrightarrow a  \times \overrightarrow b } \right)^2} = {\left| {\overrightarrow a } \right|^2}{\left| {\overrightarrow b } \right|^2}\,\,{\sin ^2}{\pi  \over 6}$$ 

$$ = 16 \times 4 \times {1 \over 4} = 16$$

</details>

---

### Q338. (JEE ADVANCED 2002 · medium)

Let $$\overrightarrow V  = 2\overrightarrow i  + \overrightarrow j  - \overrightarrow k $$ and $$\overrightarrow W  = \overrightarrow i  + 3\overrightarrow k .$$  If $$\overrightarrow U $$ is a unit vector, then the maximum value of the scalar triple product $$\left| {\overrightarrow U \overrightarrow V \overrightarrow W } \right|$$ is

A. $$-1$$
B. $$\sqrt {10}  + \sqrt 6 $$
C. $$\sqrt {59} $$
D. $$\sqrt {60} $$

**Answer:** C

---

### Q339. (JEE ADVANCED 2002 · easy)

If $${\overrightarrow a }$$ and $${\overrightarrow b }$$ are two unit vectors such that $${\overrightarrow a  + 2\overrightarrow b }$$ and $${5\overrightarrow a  - 4\overrightarrow b }$$ are perpendicular to each other then the angle between $$\overrightarrow a $$ and $$\overrightarrow b $$ is

A. $${45^ \circ }$$
B. $${60^ \circ }$$
C. $${\cos ^{ - 1}}\left( {{1 \over 3}} \right)$$
D. $${\cos ^{ - 1}}\left( {{2 \over 7}} \right)$$

**Answer:** B

---

### Q340. (JEE ADVANCED 2002 · hard)

Let $$V$$ be the volume of the parallelopiped formed by the vectors $$\overrightarrow a  = {a_1}\widehat i + {a_2}\widehat j + {a_3}\widehat k,$$   $$\,\,\,\,\overrightarrow b  = {b_1}\widehat i + {b_2}\widehat j + {b_3}\widehat k,$$ $$\,\,\,\,\,\overrightarrow c  = {c_1}\widehat i + {c_2}\widehat j + {c_3}\widehat k.$$ where $$r=1, 2, 3,$$ are non-negative real numbers and $$\sum\limits_{r = 1}^3 {\left( {{a_r} + {b_r} + {c_r}} \right) = 3L,} $$ show that $$V \le {L^3}\,\,.$$


**Answer:** Solve it.

---

### Q341. (JEE ADVANCED 2001 · medium)

If $$\overrightarrow a \,,\,\overrightarrow b $$ and $$\overrightarrow c $$ are unit vectors, then $${\left| {\overrightarrow a  - \overrightarrow b } \right|^2} + {\left| {\overrightarrow b  - \overrightarrow c } \right|^2} + {\left| {\overrightarrow c  - \overrightarrow a } \right|^2}$$ does NOT exceed

A. $$4$$
B. $$9$$
C. $$8$$
D. $$6$$

**Answer:** B

---

### Q342. (JEE ADVANCED 2001 · medium)

Let $$\overrightarrow a  = \overrightarrow i  - \overrightarrow k ,\overrightarrow b  = x\overrightarrow i  + \overrightarrow j  + \left( {1 - x} \right)\overrightarrow k $$ and 

$$\overrightarrow c  = y\overrightarrow i  - x\overrightarrow j  + \left( {1 + x - y} \right)\overrightarrow k .$$ Then $$\left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right]$$  depends on

A. only $$x$$
B. only $$y$$
C. Neither $$x$$ Nor $$y$$
D. both $$x$$ and $$y$$

**Answer:** C

---

### Q343. (JEE ADVANCED 2001 · medium)

Let $$\overrightarrow A \left( t \right) = {f_1}\left( t \right)\widehat i + {f_2}\left( t \right)\widehat j$$ and 
$$$\overrightarrow B \left( t \right) = {g_1}\left( t \right)\overrightarrow i  + {g_2}\left( t \right)\widehat j,t \in \left[ {0,1} \right],$$$

where $${f_1},{f_2},{g_1},{g_2}$$ are continuous functions. If $$\overrightarrow A \left( t \right)$$ and $$\overrightarrow B \left( t \right)$$ are nonzero vectors for all $$t$$ and $$\overrightarrow A \left( 0 \right) = 2\widehat i + 3\widehat j,$$ $$\,\overrightarrow A \left( 1 \right) = 6\widehat i + 2\widehat j,$$ $$\,\overrightarrow B \left( 0 \right) = 3\widehat i + 2\widehat j$$ and $$\,\overrightarrow B \left( 1 \right) = 2\widehat i + 6\widehat j.$$ Then show that $$\,\overrightarrow A \left( t \right)$$ and $$\,\overrightarrow B \left( t \right)$$ are parallel for some $$t.$$


**Answer:** Solve it.

---

### Q344. (JEE ADVANCED 2001 · hard)

Show, by vector methods, that the angular bisectors of a triangle are concurrent and find an expression for the position vector of the point of concurrency in terms of the position vectors of the vertices.


**Answer:** Solve it.

---

### Q345. (JEE ADVANCED 2001 · medium)

Find $$3-$$dimensional vectors  $${\overrightarrow v _1},{\overrightarrow v _2},{\overrightarrow v _3}$$ satisfying 

$$\,{\overrightarrow v _1}.{\overrightarrow v _1} = 4,\,{\overrightarrow v _1}.{\overrightarrow v _2} =  - 2,\,{\overrightarrow v _1}.{\overrightarrow v _3} = 6,\,\,{\overrightarrow v _2}.{\overrightarrow v _2}$$

$$ = 2,\,{\overrightarrow v _2}.{\overrightarrow v _3} =  - 5,\,{\overrightarrow v _3}.{\overrightarrow v _3} = 29$$


**Answer:** $${\overrightarrow V _1} = 2\widehat i\,;\,\,\,{\overrightarrow V _2} =  - \widehat i \pm \widehat j\,;\,\,\,{\overrightarrow V _3} = 3\widehat i \pm 2\widehat j \pm 4\widehat k$$ 

---

### Q346. (JEE ADVANCED 2000 · easy)

Let the vectors $$\overrightarrow a ,\overrightarrow b ,\overrightarrow c $$ and $$\overrightarrow d $$ be such that 

$$\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \left( {\overrightarrow c  \times \overrightarrow d } \right) = 0.$$ Let $${P_1}$$ and $${P_2}$$ be planes determined 

by the pairs of vectors $$\overrightarrow a .\overrightarrow b $$ and $$\overrightarrow c .\overrightarrow d $$ respectively. Then the angle between $${P_1}$$ and $${P_2}$$ is

A. $$0$$
B. $${\pi  \over 4}$$
C. $${\pi  \over 3}$$
D. $${\pi  \over 2}$$

**Answer:** A

---

### Q347. (JEE ADVANCED 2000 · easy)

If $$\overrightarrow a \,,\,\overrightarrow b $$ and $$\overrightarrow c $$ are unit coplanar vectors, then the scalar triple product $$\left[ {2\overrightarrow a  - \overrightarrow b ,2\overrightarrow b  - \overrightarrow c ,2\overrightarrow c  - \overrightarrow a } \right] = $$

A. $$0$$
B. $$1$$
C. $$ - \sqrt 3 $$
D. $$  \sqrt 3 $$

**Answer:** A

---

### Q348. (JEE ADVANCED 2000 · easy)

If the vectors $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c $$ form the sides $$BC,$$ $$CA$$ and $$AB$$ respectively of a triangle $$ABC,$$ then

A. $$\overrightarrow a .\overrightarrow b  + \overrightarrow b .\overrightarrow c  + \overrightarrow c .\overrightarrow a  = 0$$
B. $$\overrightarrow a  \times \overrightarrow b  = \overrightarrow b  \times \overrightarrow c  = \overrightarrow c  \times \overrightarrow a $$
C. $$\overrightarrow a .\overrightarrow b  = \overrightarrow b .\overrightarrow c  = \overrightarrow c .\overrightarrow a$$
D. $$\overrightarrow a  \times \overrightarrow b  + \overrightarrow b  \times \overrightarrow c  + \overrightarrow c  \times \overrightarrow a  = \overrightarrow 0 $$

**Answer:** B

---

### Q349. (JEE ADVANCED 1999 · medium)

Let  $$a=2i+j+k, b=i+2j-k$$ and a unit vector $$c$$ be coplanar. If $$c$$ is perpendicular to $$a,$$ then $$c =$$

A. $${1 \over {\sqrt 2 }}\left( { - j + k} \right)$$
B. $${1 \over {\sqrt 3 }}\left( {- i - j - k} \right)$$
C. $${1 \over {\sqrt 5 }}\left( {i - 2j} \right)$$
D. $${1 \over {\sqrt 3 }}\left( {i - j - k} \right)$$

**Answer:** A

---

### Q350. (JEE ADVANCED 1999 · medium)

Let $$a=2i+j-2k$$ and $$b=i+j.$$ If $$c$$ is a vector such that $$a.$$  $$c = \left| c \right|,\left| {c - a} \right| = 2\sqrt 2 $$ and the angle between $$\left( {a \times b} \right)$$ and $$c$$ is $${30^ \circ },$$ then $$\left| {\left( {a \times b} \right) \times c} \right| = $$

A. $$2/3$$
B. $$3/2$$
C. $$2$$
D. $$3$$

**Answer:** B

---

### Q351. (JEE ADVANCED 1999 · easy)

Let $$a$$ and $$b$$ two non-collinear unit vectors. If $$u = a - \left( {a\,.\,b} \right)\,b$$ and $$v = a \times b,$$ then $$\left| v \right|$$ is

A. $$\left| u \right|$$
B. $$\,\left| u \right| + \left| {u\,.\,a} \right|$$
C. $$\,\left| u \right| + \left| {u\,.\,b} \right|$$
D. $$\left| u \right| + u.\left( {a + b} \right)$$

**Answer:** A

---

### Q352. (JEE ADVANCED 1999 · hard)

Let $$u$$ and $$v$$ be units vectors. If $$w$$ is a vector such that $$w + \left( {w \times u} \right) = v,$$ then prove that $$\left| {\left( {u \times v} \right) \cdot w} \right| \le 1/2$$ and that the equality holds if and only if $$u$$ is perpendicular to $$v .$$


**Answer:** Solve it.

---

### Q353. (JEE ADVANCED 1998 · easy)

For three vectors $$u,v,w$$ which of the following expression is not equal to any of the remaining three?

A. $$\,u \bullet \left( {v \times w} \right)$$
B. $$\left( {v \times w} \right) \bullet u$$
C. $$\,v \bullet \left( {u \times w} \right)$$
D. $$\left( {u \times v} \right) \bullet w$$

**Answer:** C

---

### Q354. (JEE ADVANCED 1998 · easy)

If $$a = i + j + k,\overrightarrow b  = 4i + 3j + 4k$$  and $$c = i + \alpha j + \beta k$$ are linearly dependent vectors and $$\left| c \right| = \sqrt 3 ,$$  then

A. $$\alpha  = 1,\,\,\beta  =  - 1$$
B. $$\alpha  = 1,\,\,\beta  =  \pm 1$$
C. $$\alpha  =  - 1,\,\,\beta  =  \pm 1$$
D. $$\alpha  =  \pm 1,\,\,\beta  = 1$$

**Answer:** D

---

### Q355. (JEE ADVANCED 1998 · easy)

Which of the following expressions are meaningful?

A. $$u\left( {v \times w} \right)$$
B. $$\left( {u \bullet v} \right) \bullet w$$
C. $$\left( {u \bullet v} \right)w$$
D. $$\,u\, \times \left( {v \bullet w} \right)$$

**Answer:** A

---

### Q356. (JEE ADVANCED 1998 · hard)

Prove, by vector methods or otherwise, that the point of intersection of the diagonals of a trapezium lies on the line passing through the mid-points of the parallel sides. (You may assume that the trapezium is not a parallelogram.)


**Answer:** Solve it.

---

### Q357. (JEE ADVANCED 1998 · medium)

For any two vectors $$u$$ and $$v,$$ prove that 

(a) $${\left( {u\,.\,v} \right)^2} + {\left| {u \times v} \right|^2} = {\left| u \right|^2}{\left| v \right|^2}$$ and 

(b)  $$\left( {1 + {{\left| u \right|}^2}} \right)\left( {1 + {{\left| v \right|}^2}} \right) = {\left( {1 - u.v} \right)^2} + {\left| {u + v + \left( {u \times v} \right)} \right|^2}.$$


**Answer:** Solve it.

---

### Q358. (JEE ADVANCED 1997 · medium)

If $$A,B$$ and $$C$$ are vectors such that $$\left| B \right| = \left| C \right|.$$ Prove that 

$$\left[ {\left( {A + B} \right) \times \left( {A + C} \right)} \right] \times \left( {B \times C} \right)\left( {B + C} \right) = 0\,\,.$$


**Answer:** Solve it.

---

### Q359. (JEE ADVANCED 1997 · easy)

Let $$OA=a,$$ $$OB=10a+2b$$ and $$OC=b$$ where $$O,A$$ and $$C$$ are non-collinear points. Let $$p$$ denote the area of the quadrilateral $$OABC,$$ and let $$q$$ denote the area of the parallelogram with $$OA$$ and $$OC$$ as adjacent sides. If $$p=kq,$$ then $$k=$$.........


**Answer:** $$6$$

---

### Q360. (JEE ADVANCED 1996 · medium)

If $$\overrightarrow b \,$$ and $$\overrightarrow c \,$$ are two non-collinear unit vectors and $$\overrightarrow a \,$$ is any vector, then $$\left( {\overrightarrow a .\overrightarrow b } \right)\overrightarrow b  + \left( {\overrightarrow a .\overrightarrow c } \right)\overrightarrow c  + {{\overrightarrow a .\left( {\overrightarrow b  \times \overrightarrow c } \right)} \over {\left| {\overrightarrow b  \times \overrightarrow c } \right|}}\left( {\overrightarrow b  \times \overrightarrow c } \right) = $$ ..............


**Answer:** $${\overrightarrow a }$$ 

---

### Q361. (JEE ADVANCED 1996 · medium)

A nonzero vector $$\overrightarrow a $$ is parallel to the line of intersection of the plane determined by the vectors $$\widehat i,\widehat i + \widehat j$$ and the plane determined by the vectors $$\widehat i - \widehat j,\widehat i + \widehat k.$$ The angle between $$\overrightarrow a $$ and the vector $$\widehat i - 2\widehat j + 2\widehat k$$ is ................


**Answer:** $${\pi  \over 4}$$ or $${3\pi  \over 4}$$

---

### Q362. (JEE ADVANCED 1995 · medium)

If $$\overrightarrow a ,$$ $$\overrightarrow b $$ and $$\overrightarrow c $$ are three non coplanar vectors,  then 

$$\left( {\overrightarrow a  + \overrightarrow b  + \overrightarrow c } \right).\left[ {\left( {\overrightarrow a  + \overrightarrow b } \right) \times \left( {\overrightarrow a  + \overrightarrow c } \right)} \right]$$ equals

A. $$0$$
B. $$\left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right]$$
C. $$2\left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right]$$
D. $$-\left[ {\overrightarrow a \,\overrightarrow b \,\overrightarrow c } \right]$$

**Answer:** D

---

### Q363. (JEE ADVANCED 1995 · medium)

Let $$\overrightarrow a  = \widehat i - \widehat j,\overrightarrow b  = \widehat j - \widehat k,\overrightarrow c  = \widehat k - \widehat i.$$  If $$\overrightarrow d $$  is a unit vector such that $$\overrightarrow a .\overrightarrow d  = 0 = \left[ {\overrightarrow b \overrightarrow c \overrightarrow d } \right],$$ then $$\overrightarrow d $$ equals

A. $$ \pm {{\widehat i + \widehat j - 2k} \over {\sqrt 6 }}$$
B. $$ \pm {{\widehat i + \widehat j - k} \over {\sqrt 3 }}$$
C. $$ \pm {{\widehat i + \widehat j + k} \over {\sqrt 3 }}$$
D. $$ \pm \widehat k$$

**Answer:** A

---

### Q364. (JEE ADVANCED 1995 · easy)

If $$\overrightarrow a ,\overrightarrow b ,\overrightarrow c $$ are non coplanar unit vectors such that $$\overrightarrow a  \times \left( {\overrightarrow b  \times \overrightarrow c } \right) = {{\left( {\overrightarrow b  + \overrightarrow c } \right)} \over {\sqrt 2 }},\,\,$$ then the angle between $$\overrightarrow a $$ and $$\overrightarrow b $$ is

A. $${{3\pi } \over 4}$$
B. $${{\pi } \over 4}$$
C. $$\pi /2$$
D. $$\pi $$

**Answer:** A

---

### Q365. (JEE ADVANCED 1995 · easy)

Let $$\overrightarrow u ,\overrightarrow v $$ and $$\overrightarrow w $$ be vectors such that $$\overrightarrow u  + \overrightarrow v  + \overrightarrow w  = 0.$$ If $$\left| {\overrightarrow u } \right| = 3,\left| {\overrightarrow v } \right| = 4$$ and $$\left| {\overrightarrow w } \right| = 5,$$ then $$\overrightarrow u .\overrightarrow v  + \overrightarrow v .\overrightarrow w  + \overrightarrow w .\overrightarrow u $$ is

A. $$47$$
B. $$-25$$
C. $$0$$
D. $$25$$

**Answer:** B

---

### Q366. (JEE ADVANCED 1994 · easy)

The vector $$\,{1 \over 3}\left( {2\widehat i - 2\widehat j + \widehat k} \right)$$ is

A. a unit vector
B. makes an angle $${\pi  \over 3}$$ with the vector $$\left( {2\widehat i - 4\widehat j + 3\widehat k} \right)$$
C. parallel to the vector $$\left( { - \widehat i + \widehat j - {1 \over 2}\widehat k} \right)$$
D. perpendicular to the vector $${3\widehat i + 2\widehat j - 2\widehat k}$$

**Answer:** A

---

### Q367. (JEE ADVANCED 1994 · hard)

If the vectors $$\overrightarrow b ,\overrightarrow c ,\overrightarrow d ,$$ are not coplanar, then prove that the vector 

$$\left( {\overrightarrow a  \times \overrightarrow b } \right) \times \left( {\overrightarrow c  \times \overrightarrow d } \right) + \left( {\overrightarrow a  \times \overrightarrow c } \right) \times \left( {\overrightarrow d  \times \overrightarrow b } \right) + \left( {\overrightarrow a  \times \overrightarrow d } \right) \times \left( {\overrightarrow b  \times \overrightarrow c } \right)$$ is parallel to $$\overrightarrow a .$$


**Answer:** Solve it.

---

### Q368. (JEE ADVANCED 1993 · easy)

Let $$a, b, c$$ be distinct non-negative numbers. If the vectors $$a\widehat i + a\widehat j + c\widehat k,\widehat i + \widehat k$$ and $$c\widehat i + c\widehat j + b\widehat k$$ lie in a plane, then $$c$$ is

A. the Arithmetic Mean of $$a$$ and $$b$$
B. the Geometric Mean of $$a$$ and $$b$$
C. the Harmonic Mean of $$a$$ and $$b$$
D. equal to zero

**Answer:** B

---

### Q369. (JEE ADVANCED 1993 · medium)

Let $$\vec a = 2\hat i - \hat j + \hat k,\vec b = \hat i + 2\hat j - \hat k$$  and $$\overrightarrow c  = \widehat i + \widehat j - 2\widehat k - 2\widehat k$$  be three vectors. A vector in the plane of $${\overrightarrow b }$$ and $${\overrightarrow c }$$, whose projection on $${\overrightarrow a }$$ is of magnitude $$\sqrt {2/3,} $$ is :

A. $$2\widehat i + 3\widehat j - 3\widehat k$$
B. $$2\widehat i + 3\widehat j + 3\widehat k$$
C. $$-2\widehat i - \widehat j + 5\widehat k$$
D. $$2\widehat i + \widehat j + 5\widehat k$$

**Answer:** A

---

### Q370. (JEE ADVANCED 1993 · medium)

In a triangle $$ABC, D$$ and $$E$$ are points on $$BC$$ and $$AC$$ respectively, such that $$BD=2DC$$ and $$AE=3EC.$$ Let $$P$$ be the point of intersection of $$AD$$ and $$BE.$$ Find $$BP/PE$$ using vector methods.


**Answer:** $$8:3$$ 

---

### Q371. (JEE ADVANCED 1992 · medium)

A unit vector coplanar with $$\overrightarrow i  + \overrightarrow j  + 2\overrightarrow k $$ and $$\overrightarrow i  + 2\overrightarrow j  + \overrightarrow k $$ and perpendicular to $$\overrightarrow i  + \overrightarrow j  + \overrightarrow k $$ is ...........


**Answer:** $${{\widehat j - \widehat k} \over {\sqrt 2 }}$$ or $${{-\widehat j + \widehat k} \over {\sqrt 2 }}$$

---

### Q372. (JEE ADVANCED 1991 · medium)

Determine the value of $$'c'$$ so that for all real $$x,$$ the vector 

$$cx\widehat i - 6\widehat j - 3\widehat k$$ and $$x\widehat i + 2\widehat j + 2cx\widehat k$$ make an obtuse angle with each other.


**Answer:** $$ - {4 \over 3} &lt; C &lt; 0$$ 

---

### Q373. (JEE ADVANCED 1991 · medium)

Given that $$\overrightarrow a  = \left( {1,1,1} \right),\,\,\overrightarrow c  = \left( {0,1, - 1} \right),\,\overrightarrow a .\overrightarrow b  = 3$$ and $$\overrightarrow a  \times \overrightarrow b  = \overrightarrow c ,$$ then $$\overrightarrow b \, = $$.........


**Answer:** $${{5\widehat i + 2\widehat j + 2\widehat k} \over 3}$$ 

---

### Q374. (JEE ADVANCED 1990 · medium)

Let $$\overrightarrow A  = 2\overrightarrow i  + \overrightarrow k ,\,\overrightarrow B  = \overrightarrow i  + \overrightarrow j  + \overrightarrow k ,$$ and $$\overrightarrow C  = 4\overrightarrow i  - 3\overrightarrow j  + 7\overrightarrow k .$$ Determine a vector $$\overrightarrow R .$$ Satisfying $$\overrightarrow R  \times \overrightarrow B  = \overrightarrow C  \times \overrightarrow B $$ and $$\overrightarrow R \,.\,\overrightarrow A  = 0$$


**Answer:** $$ - \widehat i - 8\widehat j + 2\widehat k$$ 

---

### Q375. (JEE ADVANCED 1989 · medium)

If vectors $$\overrightarrow A ,\overrightarrow B ,\overrightarrow C $$ are coplanar, show that 
$$$\left| {\matrix{
   {} & {\overrightarrow {a.} } & {} & {\overrightarrow {b.} } & {} & {\overrightarrow {c.} }  \cr 
   {\overrightarrow {a.} } & {\overrightarrow {a.} } & {\overrightarrow {a.} } & {\overrightarrow {b.} } & {\overrightarrow {a.} } & {\overrightarrow {c.} }  \cr 
   {\overrightarrow {b.} } & {\overrightarrow {a.} } & {\overrightarrow {b.} } & {\overrightarrow {b.} } & {\overrightarrow {b.} } & {\overrightarrow {c.} }  \cr 

 } } \right| = \overrightarrow 0 $$$


**Answer:** Solve it.

---

### Q376. (JEE ADVANCED 1989 · medium)

In a triangle $$OAB,E$$ is the midpoint of $$BO$$ and $$D$$ is a point on $$AB$$ such that $$AD:DB=2:1.$$ If $$OD$$ and $$AE$$ intersect at $$P,$$ determine the ratio $$OP:PD$$ using vector methods.


**Answer:** $$3:2$$

---

### Q377. (JEE ADVANCED 1989 · medium)

For any three vectors $${\overrightarrow a ,\,\overrightarrow b ,}$$ and $${\overrightarrow c ,}$$ 

$$\left( {\overrightarrow a  - \overrightarrow b } \right)\,.\,\left( {\overrightarrow b  - \overrightarrow c } \right)\, \times \,\left( {\overrightarrow c  - \overrightarrow a } \right)\, = \,2\overrightarrow {a\,} .\,\overrightarrow {b\,}  \times \,\overrightarrow c .$$

A. TRUE
B. FALSE

**Answer:** B

---

### Q378. (JEE ADVANCED 1988 · medium)

Let $$\overrightarrow a ,\overrightarrow b ,\overrightarrow c ,$$ be three non-coplanar vectors and $$\overrightarrow p ,\overrightarrow q ,\overrightarrow r,$$ are vectors defined by the relations $$\overrightarrow p  = {{\overrightarrow b  \times \overrightarrow c } \over {\left[ {\overrightarrow a \overrightarrow b \overrightarrow c } \right]}},\,\,\overrightarrow q  = {{\overrightarrow c  \times \overrightarrow a } \over {\left[ {\overrightarrow a \overrightarrow b \overrightarrow c } \right]}},\,\,\overrightarrow r  = {{\overrightarrow a  \times \overrightarrow b } \over {\left[ {\overrightarrow a \overrightarrow b \overrightarrow c } \right]}}$$ then the value of the expression $$\left( {\overrightarrow a  + \overrightarrow b } \right).\overrightarrow p  + \left( {\overrightarrow b  + \overrightarrow c } \right).\overrightarrow q  + \left( {\overrightarrow c  + \overrightarrow a } \right),\overrightarrow r $$ is equal to

A. $$0$$
B. $$1$$
C. $$2$$
D. $$3$$

**Answer:** D

---

### Q379. (JEE ADVANCED 1988 · medium)

Let $$OA$$  $$CB$$ be a parallelogram with $$O$$ at the origin and $$OC$$ a diagonal. Let $$D$$ be the midpoint of $$OA.$$ Using vector methods prove that $$BD$$ and $$CO$$ intersect in the same ratio. Determine this ratio.


**Answer:** $$2:1$$

---

### Q380. (JEE ADVANCED 1988 · easy)

The components of a vector $$\overrightarrow a $$ along and perpendicular to a non-zero vector $$\overrightarrow b $$ are ......and .....respectively.


**Answer:** $$\,\left( {{{\overrightarrow {a\,} .\,\overrightarrow b } \over {{{\left| {\overrightarrow b } \right|}^2}}}} \right)\overrightarrow b \,.\,,\,\,\overrightarrow a  - \left( {{{\overrightarrow a \,.\,\overrightarrow b } \over {\left| {\overrightarrow b } \right|}}} \right)\overrightarrow b $$ 

---

### Q381. (JEE ADVANCED 1987 · easy)

The number of vectors of unit length perpendicular to vectors $$\overrightarrow a  = \left( {1,1,0} \right)$$ and $$\overrightarrow b  = \left( {0,1,1} \right)$$ is

A. one
B. two
C. three
D. infinite

**Answer:** B

---

### Q382. (JEE ADVANCED 1987 · medium)

If $$A, B, C, D$$ are any four points in space, prove that - 

$$\left| {\overrightarrow {AB}  \times \overrightarrow {CD}  + \overrightarrow {BC}  \times \overrightarrow {AD}  + \overrightarrow {CA}  \times \overrightarrow {BD} } \right| = 4$$ (area of triangle $$ABC$$)


**Answer:** Solve it.

---

### Q383. (JEE ADVANCED 1987 · medium)

Let $$b = 4\widehat i + 3\widehat j$$ and $$\overrightarrow c $$ be two vectors perpendicular to each other in the $$xy$$-plane. All vectors in the same plane having projecttions $$1$$ and $$2$$ along $$\overrightarrow b $$ and $$\overrightarrow c, $$ respectively, are given by ...........


**Answer:** $$2\widehat i - \widehat j$$ 

---

### Q384. (JEE ADVANCED 1987 · medium)

If the vectors $$a\widehat i + \widehat j + \widehat k,\,\,\widehat i + b\widehat j + \widehat k$$  and $$\widehat i + \widehat j + c\widehat k$$ 

$$\left( {a \ne b \ne c \ne 1} \right)$$ are coplannar, then the value of $${1 \over {\left( {1 - a} \right)}} + {1 \over {\left( {1 - b} \right)}} + {1 \over {\left( {1 - c} \right)}} = ..........$$


**Answer:** $$1$$

---

### Q385. (JEE ADVANCED 1986 · medium)

Let $$\overrightarrow a  = {a_1}i + {a_2}j + {a_3}k,\,\,\,\overrightarrow b  = {b_1}i + {b_2}j + {b_3}k$$ and $$\overrightarrow c  = {c_1}i + {c_2}j + {c_3}k$$ be three non-zero vectors such that $$\overrightarrow c $$ is a unit vector perpendicular to both the vectors $$\overrightarrow a $$ and $$\overrightarrow b .$$ If the angle between  $$\overrightarrow a $$ and $$\overrightarrow b $$ is $${\pi  \over 6},$$ then 

$${\left| {\matrix{
   {{a_1}} & {{a_2}} & {{a_3}}  \cr 
   {{b_1}} & {{b_2}} & {{b_3}}  \cr 
   {{c_1}} & {{c_2}} & {{c_3}}  \cr 

 } } \right|^2}$$ is equal to

A. $$0$$
B. $$1$$
C. $${1 \over 4}\left( {a_1^2 + a_2^2 + a_2^3} \right)\left( {b_1^2 + b_2^2 + b_3^2} \right)$$
D. $${3 \over 4}\left( {a_1^2 + a_2^2 + a_3^2} \right)\left( {b_1^2 + b_2^2 + b_3^2} \right)\left( {c_1^2 + c_2^2 + c_3^2} \right)$$

**Answer:** C

---

### Q386. (JEE ADVANCED 1986 · medium)

The position vectors of the points $$A, B, C$$ and $$D$$ are $$3\widehat i - 2\widehat j - \widehat k,\,2\widehat i + 3\widehat j - 4\widehat k,\, - \widehat i + \widehat j + 2\widehat k$$ and $$4\widehat i + 5\widehat j + \lambda \widehat k,$$  

respectively. If the points $$A, B, C$$ and $$D$$ lie on a plane, find the value of $$\lambda .$$


**Answer:** $${{146} \over {17}}$$ 

---

### Q387. (JEE ADVANCED 1985 · easy)

If $$\overrightarrow A \overrightarrow {\,B} \overrightarrow {\,C} $$ are three non-coplannar vectors, then - 

$${{\overrightarrow A .\overrightarrow B  \times \overrightarrow C } \over {\overrightarrow C  \times \overrightarrow A .\overrightarrow B }} + {{\overrightarrow B .\overrightarrow A  \times \overrightarrow C } \over {\overrightarrow C .\overrightarrow A  \times \overrightarrow B }} = $$ ................


**Answer:** $$0$$

---

### Q388. (JEE ADVANCED 1985 · medium)

If $$\overrightarrow A  = \left( {1,1,1} \right),\,\,\overrightarrow C  = \left( {0,1, - 1} \right)$$ are given vectors, then a vector $$B$$ satifying the equations $$\overrightarrow A  \times \overrightarrow B  = \overrightarrow {\,C} $$ and $$\overrightarrow A .\overrightarrow B  = \overrightarrow {3\,} $$ ..........


**Answer:** $${5 \over 3}\widehat i + {2 \over 3}\widehat j + {2 \over 3}\widehat k$$ 

---

### Q389. (JEE ADVANCED 1984 · easy)

$$A, B, C$$ and $$D,$$ are four points in a plane with position vectors $$a, b, c$$ and $$d$$ respectively such that
$$$\left( {\overrightarrow a  - \overrightarrow d } \right)\left( {\overrightarrow b  - \overrightarrow c } \right) = \left( {\overrightarrow b  - \overrightarrow d } \right)\left( {\overrightarrow c  - \overrightarrow a } \right) = 0$$$
The point $$D,$$ then, is the ................ of the triangle $$ABC.$$


**Answer:** Orthocenter 

---

### Q390. (JEE ADVANCED 1984 · easy)

The points with position vectors $$a+b,$$ $$a-b,$$ and $$a+kb$$ are collinear for all real values of $$k.$$

A. TRUE
B. FALSE

**Answer:** B

---

### Q391. (JEE ADVANCED 1983 · easy)

If $$X.A=0, X.B=0, X.C=0$$ for some non-zero vector $$X,$$ then $$\left[ {A\,B\,C} \right] = 0$$

A. TRUE
B. FALSE

**Answer:** B

---

### Q392. (JEE ADVANCED 1982 · medium)

For non-zero vectors $${\overrightarrow a ,\,\overrightarrow b ,\overrightarrow c },$$ $$\left| {\left( {\overrightarrow a  \times \overrightarrow b } \right).\overrightarrow c } \right| = \left| {\overrightarrow a } \right|\left| {\overrightarrow b } \right|\left| {\overrightarrow c } \right|$$ holds if and only if

A. $$\overrightarrow a \,.\,\overrightarrow b  = 0,\overrightarrow b \,.\,\overrightarrow c  = 0$$
B. $$\overrightarrow b \,.\,\overrightarrow c  = 0,\overrightarrow c \,.\,\overrightarrow a  = 0$$
C. $$\overrightarrow c \,.\,\overrightarrow a  = 0,\overrightarrow a \,.\,\overrightarrow b  = 0$$
D. $$\overrightarrow a \,.\,\overrightarrow b  = \overrightarrow b \,.\,\overrightarrow c  = \overrightarrow c \,.\,\overrightarrow a  = 0$$

**Answer:** D

---

### Q393. (JEE ADVANCED 1982 · medium)

Find all values of $$\lambda $$ such that $$x, y, z,$$$$\, \ne $$$$(0,0,0)$$ and 

$$\left( {\overrightarrow i  + \overrightarrow j  + 3\overrightarrow k } \right)x + \left( {3\overrightarrow i  - 3\overrightarrow j  + \overrightarrow k } \right)y + \left( { - 4\overrightarrow i  + 5\overrightarrow j } \right)z$$

$$ = \lambda \left( {x\overrightarrow i  \times \overrightarrow j \,\,y + \overrightarrow k \,z} \right)$$ where $$\overrightarrow i ,\,\,\overrightarrow j ,\,\,\overrightarrow k $$ are unit vectors along the coordinate axes.


**Answer:** $$\lambda  = 0,\, - 1$$ 

---

### Q394. (JEE ADVANCED 1982 · easy)

$${A_1},{A_2},.................{A_n}$$ are the vertices of a regular plane polygon with $$n$$ sides and $$O$$ is its centre. Show that 

$$\sum\limits_{i = 1}^{n - 1} {\left( {\overrightarrow {O{A_i}}  \times {{\overrightarrow {OA} }_{i + 1}}} \right) = \left( {1 - n} \right)\left( {{{\overrightarrow {OA} }_2} \times {{\overrightarrow {OA} }_1}} \right)} $$


**Answer:** Solve it 

---

### Q395. (JEE ADVANCED 1981 · easy)

The scalar $$\overrightarrow A .\left( {\overrightarrow B  + \overrightarrow C } \right) \times \left( {\overrightarrow A  + \overrightarrow B  + \overrightarrow C } \right)$$ equals :

A. $$0$$
B. $$\left[ {\overrightarrow A \,\overrightarrow B \,\overrightarrow C } \right] + \left[ {\overrightarrow B \,\overrightarrow C \,\overrightarrow A } \right]$$
C. $$\left[ {\overrightarrow A \,\overrightarrow B \,\overrightarrow C } \right]$$
D. None of these

**Answer:** A

---

### Q396. (JEE ADVANCED 1981 · medium)

Let $$\overrightarrow A ,\overrightarrow B ,\overrightarrow C $$ be vectors of length $$3, 4, 5$$ respectively. Let $$\overrightarrow A $$ be perpendicular to $$\overrightarrow B  + \overrightarrow C ,\overrightarrow B $$ to $$\overrightarrow C  + \overrightarrow A $$ to $$\overrightarrow A  + \overrightarrow B .$$ Then the length of vector $$\overrightarrow A  + \overrightarrow B  + \overrightarrow C $$ is ..........


**Answer:** $$5\sqrt 2 $$ 

---

### Q397. (JEE ADVANCED 1981 · easy)

Let $$\overrightarrow A ,\overrightarrow B $$ and $${\overrightarrow C }$$ be unit vectors suppose that $$\overrightarrow A .\overrightarrow B  = \overrightarrow A .\overrightarrow C  = 0,$$ and thatthe angle between $${\overrightarrow B }$$ and $${\overrightarrow C }$$ is $$\pi /6.$$ Then $$\overrightarrow A  =  \pm 2\left( {\overrightarrow B  \times \overrightarrow C } \right).$$

A. TRUE
B. FALSE

**Answer:** B

---

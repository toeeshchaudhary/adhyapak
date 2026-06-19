# 3D Geometry — Previous-Year Questions

_453 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

Let the foot of perpendicular from the point $(\lambda, 2,3)$ on the line $\frac{x-4}{1}=\frac{y-9}{2}=\frac{z-5}{1}$ be the point ( $1, \mu, 2$ ). Then the distance between the lines $\frac{x-1}{2}=\frac{y-2}{3}=\frac{z+4}{6}$ and $\frac{x-\lambda}{2}=\frac{y-\mu}{3}=\frac{z+5}{6}$ is equal to :

A. $\frac{12}{7}$
B. $\frac{\sqrt{145}}{7}$
C. $$ \frac{\sqrt{146}}{7} $$
D. $$ \frac{\sqrt{143}}{7} $$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1moxcgmhz/b383f6c7-fb7a-4ab0-b595-3d3944fdb9ba/31ffcf70-4b19-11f1-8028-b3715afc15f3/file-6y3zli1moxcgmi0.png)

$\frac{x-4}{1}=\frac{y-9}{2}=\frac{z-5}{1}$

$\mathrm{Q}(1, \mu, 2)$ satisfies the line L

$$ \therefore \frac{1-4}{1}=\frac{\mu-9}{2}=\frac{2-5}{1} $$

$$ \Rightarrow-3=\frac{\mu-9}{2}=-3 \quad \Rightarrow \mu=3 $$

D.R. of PQ : $\lambda-1,2-\mu, 1$

Since $\mathrm{PQ} \perp \mathrm{L} \Rightarrow(\lambda-1) .1+2(2-\mu)+1.1=0$

$$ \Rightarrow \lambda-2 \mu+4=0 \quad \therefore \lambda=2 $$

Now lines : $\frac{x-1}{2}=\frac{y-2}{3}=\frac{z+4}{6}$ \&

$$ \frac{x-2}{2}=\frac{y-3}{3}=\frac{z+5}{6} $$

$\begin{aligned} & \text { i.e. } \vec{r}=(\hat{i}+2 \hat{j}-4 \hat{k})+t_1(2 \hat{i}+3 \hat{j}+6 \hat{k}) \\ & \& \vec{r}=(2 \hat{i}+3 \hat{j}-5 \hat{k})+t_2(2 \hat{i}+3 \hat{j}+6 \hat{k})\end{aligned}$

Distance

$$ \begin{aligned} & =\frac{|((\hat{i}+2 \hat{j}-4 \hat{k})-(2 \hat{i}+3 \hat{j}-5 \hat{k})) \times(2 \hat{i}+3 \hat{j}+6 \hat{k})|}{|2 \hat{i}+3 \hat{j}+6 \hat{k}|} \\ & =\frac{|-9 \hat{i}+8 \hat{j}-\hat{k}|}{7}=\frac{\sqrt{146}}{7} \end{aligned} $$

</details>

---

### Q2. (JEE MAIN 2026 · medium)

The shortest distance between the lines $\frac{x-4}{1}=\frac{y-3}{2}=\frac{z-2}{-3}$ and $\frac{x+2}{2}=\frac{y-6}{4}=\frac{z-5}{-5}$ is:

A. $$ \frac{5 \sqrt{6}}{6} $$
B. $$ 2 \sqrt{5} $$
C. $$ 3 \sqrt{5} $$
D. $$ 4 \sqrt{5} $$

**Answer:** C

<details><summary>Solution</summary>

For the two lines

$$ \frac{x-4}{1}=\frac{y-3}{2}=\frac{z-2}{-3} $$

and

$$ \frac{x+2}{2}=\frac{y-6}{4}=\frac{z-5}{-5}, $$

we use the NCERT formula for the shortest distance between two skew lines:

$$ \text{Shortest distance}= \frac{\left|(\vec{a_2}-\vec{a_1})\cdot(\vec{b_1}\times \vec{b_2})\right|}{\left|\vec{b_1}\times \vec{b_2}\right|} $$

where:

- $\vec{a_1}$ is a point on the first line

- $\vec{a_2}$ is a point on the second line

- $\vec{b_1}, \vec{b_2}$ are direction vectors of the two lines

Step 1: Identify points and direction vectors

From the first line,

$$ \frac{x-4}{1}=\frac{y-3}{2}=\frac{z-2}{-3} $$

a point on it is

$$ A(4,3,2) $$

and its direction vector is

$$ \vec{b_1}=\hat{i}+2\hat{j}-3\hat{k} $$

From the second line,

$$ \frac{x+2}{2}=\frac{y-6}{4}=\frac{z-5}{-5} $$

a point on it is

$$ B(-2,6,5) $$

and its direction vector is

$$ \vec{b_2}=2\hat{i}+4\hat{j}-5\hat{k} $$

Step 2: Find $\vec{AB}$

$$ \vec{AB}=B-A=(-2-4,\ 6-3,\ 5-2)=(-6,3,3) $$

So,

$$ \vec{AB}=-6\hat{i}+3\hat{j}+3\hat{k} $$

Step 3: Find $\vec{b_1}\times \vec{b_2}$

$$ \vec{b_1}\times \vec{b_2} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k}\\ 1 & 2 & -3\\ 2 & 4 & -5 \end{vmatrix} $$

Expanding,

$$ = \hat{i}\left(2(-5)-(-3)(4)\right) -\hat{j}\left(1(-5)-(-3)(2)\right) +\hat{k}\left(1\cdot 4-2\cdot 2\right) $$

$$ = \hat{i}(-10+12)-\hat{j}(-5+6)+\hat{k}(4-4) $$

$$ = 2\hat{i}-\hat{j}+0\hat{k} $$

So,

$$ \vec{b_1}\times \vec{b_2}=(2,-1,0) $$

Its magnitude is

$$ \left|\vec{b_1}\times \vec{b_2}\right| =\sqrt{2^2+(-1)^2+0^2} =\sqrt{5} $$

Step 4: Find scalar triple product

$$ \vec{AB}\cdot(\vec{b_1}\times \vec{b_2}) =(-6,3,3)\cdot(2,-1,0) $$

$$ = (-6)(2)+(3)(-1)+(3)(0) $$

$$ = -12-3=-15 $$

So,

$$ \left| \vec{AB}\cdot(\vec{b_1}\times \vec{b_2}) \right|=15 $$

Step 5: Find shortest distance

$$ d=\frac{15}{\sqrt{5}}=3\sqrt{5} $$

Hence, the shortest distance is

$$ \boxed{3\sqrt{5}} $$

So, the correct option is:

$$ \boxed{\text{Option C}} $$

</details>

---

### Q3. (JEE MAIN 2026 · medium)

Let the image of the point $\mathrm{P}(1,6, a)$ in the line $\mathrm{L}: \frac{x}{1}=\frac{y-1}{2}=\frac{z-a+1}{b}, b>0$, be $\left(\frac{a}{3}, 0, a+c\right)$. If $\mathrm{S}(\alpha, \beta, \gamma), \alpha>0$, is the point on L such that the distance of S from the foot of perpendicular from the point P on L is $2 \sqrt{14}$, then $\alpha+\beta+\gamma$ is equal to:

A. 19
B. 20
C. 21
D. 22

**Answer:** C

<details><summary>Solution</summary>

Let the line be written in parametric form as

$$ L:\ \frac{x}{1}=\frac{y-1}{2}=\frac{z-a+1}{b}=t $$

So a general point on $L$ is

$$ Q(t)=(t,\ 1+2t,\ a-1+bt). $$

We are given:

- Point $P=(1,6,a)$

- Its image in the line $L$ is $\left(\frac a3,0,a+c\right)$

For reflection in a line in 3D, the line is the perpendicular bisector of the segment joining the point and its image.

So if image of $P$ is $P'=\left(\frac a3,0,a+c\right)$, then:

- Midpoint of $PP'$ lies on $L$

- The line $L$ is perpendicular to $\overrightarrow{PP'}$

1. Midpoint of $P$ and $P'$

Midpoint $M$ is

$$ M=\left(\frac{1+\frac a3}{2},\frac{6+0}{2},\frac{a+(a+c)}{2}\right) =\left(\frac{a+3}{6},3,\frac{2a+c}{2}\right) $$

Since $M$ lies on $L$, for some parameter $t$,

$$ (t,1+2t,a-1+bt)=\left(\frac{a+3}{6},3,\frac{2a+c}{2}\right) $$

From the $y$-coordinate,

$$ 1+2t=3 \implies 2t=2 \implies t=1 $$

Then from the $x$-coordinate,

$$ t=\frac{a+3}{6} $$

So

$$ 1=\frac{a+3}{6}\implies a+3=6\implies a=3 $$

Now from the $z$-coordinate,

$$ a-1+b=\frac{2a+c}{2} $$

Substitute $a=3$:

$$ 3-1+b=\frac{6+c}{2} $$

$$ 2+b=\frac{6+c}{2} $$

$$ 4+2b=6+c $$

$$ c=2b-2 $$

2. Perpendicularity condition

Direction vector of line $L$ is

$$ \vec d=(1,2,b) $$

Now

$$ \overrightarrow{PP'}=\left(\frac a3-1,\ 0-6,\ a+c-a\right) =\left(\frac a3-1,-6,c\right) $$

Since $a=3$,

$$ \overrightarrow{PP'}=(0,-6,c) $$

This must be perpendicular to $\vec d=(1,2,b)$, so

$$ (0,-6,c)\cdot(1,2,b)=0 $$

$$ 0-12+bc=0 $$

$$ bc=12 $$

But we already have

$$ c=2b-2 $$

So

$$ b(2b-2)=12 $$

$$ 2b^2-2b-12=0 $$

$$ b^2-b-6=0 $$

$$ (b-3)(b+2)=0 $$

Given $b>0$, so

$$ b=3 $$

Then

$$ c=2b-2=6-2=4 $$

Thus the line is

$$ L:\ \frac{x}{1}=\frac{y-1}{2}=\frac{z-2}{3} $$

and the image point is

$$ P'=\left(1,0,7\right). $$

3. Foot of perpendicular from $P$ to $L$

Let the foot be $F$. Since midpoint of $P$ and its image lies on the mirror line, $F$ is exactly the midpoint of $P$ and $P'$:

$$ F=\left(\frac{1+1}{2},\frac{6+0}{2},\frac{3+7}{2}\right)=(1,3,5) $$

Check that this lies on $L$:

For $t=1$,

$$ Q(1)=(1,3,5) $$

Correct.

4. Point $S(\alpha,\beta,\gamma)$ on $L$ such that $SF=2\sqrt{14}$

A general point on $L$ is

$$ S(t)=(t,1+2t,2+3t) $$

Since $F=(1,3,5)$ corresponds to $t=1$, we get

$$ \overrightarrow{FS}=(t-1,\ 2t-2,\ 3t-3)=(t-1)(1,2,3) $$

Hence

$$ SF=\sqrt{(t-1)^2+(2t-2)^2+(3t-3)^2} $$

$$ =|t-1|\sqrt{1+4+9}=|t-1|\sqrt{14} $$

Given

$$ SF=2\sqrt{14} $$

So

$$ |t-1|=2 $$

Thus

$$ t=3 \quad \text{or} \quad t=-1 $$

Since $\alpha>0$ and $\alpha=x=t$, we need

$$ t>0 \implies t=3 $$

Therefore

$$ S=(3,7,11) $$

So

$$ \alpha+\beta+\gamma=3+7+11=21 $$

Hence the correct answer is

$$ \boxed{21} $$

So, Option C is correct.

</details>

---

### Q4. (JEE MAIN 2026 · medium)

Let a line L be perpendicular to both the lines $\mathrm{L}_1: \frac{x+1}{3}=\frac{y+3}{5}=\frac{z+5}{7}$ and $\mathrm{L}_2: \frac{x-2}{1}=\frac{y-4}{4}=\frac{z-6}{7}$.

If $\theta$ is the acute angle between the lines L and $\mathrm{L}_3: \frac{x-\frac{8}{7}}{2}=\frac{y-\frac{4}{7}}{1}=\frac{z}{2}$, then $\tan \theta$ is equal to:

A. $\frac{3}{2} \sqrt{2}$
B. $\frac{5}{2} \sqrt{2}$
C. $\frac{5}{3} \sqrt{2}$
D. $\frac{4}{3} \sqrt{2}$

**Answer:** B

<details><summary>Solution</summary>

For a line $L$ to be perpendicular to both lines $L_1$ and $L_2$, its direction ratios must be perpendicular to the direction ratios of both $L_1$ and $L_2$.

So first let us find the direction vectors.

For $L_1$:

$$ \frac{x+1}{3}=\frac{y+3}{5}=\frac{z+5}{7} $$

Direction ratios of $L_1$ are

$$ \vec{d_1}=(3,5,7) $$

For $L_2$:

$$ \frac{x-2}{1}=\frac{y-4}{4}=\frac{z-6}{7} $$

Direction ratios of $L_2$ are

$$ \vec{d_2}=(1,4,7) $$

Since line $L$ is perpendicular to both, its direction vector will be parallel to

$$ \vec{d}=\vec{d_1}\times \vec{d_2} $$

Now,

$$ \vec{d_1}\times \vec{d_2} = \begin{vmatrix} \hat i & \hat j & \hat k\\ 3 & 5 & 7\\ 1 & 4 & 7 \end{vmatrix} $$

$$ = \hat i(35-28)-\hat j(21-7)+\hat k(12-5) $$

$$ = 7\hat i-14\hat j+7\hat k $$

$$ =7(1,-2,1) $$

So direction ratios of line $L$ can be taken as

$$ (1,-2,1) $$

Now for $L_3$:

$$ \frac{x-\frac{8}{7}}{2}=\frac{y-\frac{4}{7}}{1}=\frac{z}{2} $$

Direction ratios of $L_3$ are

$$ (2,1,2) $$

Let $\theta$ be the acute angle between $L$ and $L_3$.

Using the formula

$$ \tan\theta=\frac{|\vec a\times \vec b|}{|\vec a\cdot \vec b|} $$

where

$$ \vec a=(1,-2,1), \qquad \vec b=(2,1,2) $$

First find dot product:

$$ \vec a\cdot \vec b = 1\cdot 2+(-2)\cdot 1+1\cdot 2 $$

$$ =2-2+2=2 $$

Now find cross product:

$$ \vec a\times \vec b= \begin{vmatrix} \hat i & \hat j & \hat k\\ 1 & -2 & 1\\ 2 & 1 & 2 \end{vmatrix} $$

$$ =\hat i((-2)(2)-1\cdot 1)-\hat j(1\cdot 2-1\cdot 2)+\hat k(1\cdot 1-(-2)\cdot 2) $$

$$ =\hat i(-4-1)-\hat j(2-2)+\hat k(1+4) $$

$$ =-5\hat i+0\hat j+5\hat k $$

So,

$$ |\vec a\times \vec b| = \sqrt{(-5)^2+0^2+5^2} = \sqrt{50} = 5\sqrt{2} $$

Hence,

$$ \tan\theta=\frac{5\sqrt{2}}{2} $$

Therefore,

$$ \boxed{\tan\theta=\frac{5}{2}\sqrt{2}} $$

So the correct option is:

$$ \boxed{\text{Option B}} $$

</details>

---

### Q5. (JEE MAIN 2026 · medium)

Let a triangle PQR be such that P and Q lie on the line $\frac{x+3}{8}=\frac{y-4}{2}=\frac{z+1}{2}$ and are at a distance of 6 units from $R(1,2,3)$. If $(\alpha, \beta, \gamma)$ is the centroid of $\Delta P Q R$, then $\alpha+\beta+\gamma$ is equal to :

A. 4
B. 5
C. 6
D. 8

**Answer:** C

<details><summary>Solution</summary>

Write the given line in parametric form.

$ \frac{x+3}{8}=\frac{y-4}{2}=\frac{z+1}{2}=t $

So any point on the line is

$ P(t) = (-3+8t,\; 4+2t,\; -1+2t) $

Since both $P$ and $Q$ lie on this line and are at a distance $6$ from $R(1,2,3)$, we find the points on the line whose distance from $R$ is $6$.

Distance condition:

$ \sqrt{(x-1)^2+(y-2)^2+(z-3)^2}=6 $

Substitute $x=-3+8t,\; y=4+2t,\; z=-1+2t$:

$ (-3+8t-1)^2+(4+2t-2)^2+(-1+2t-3)^2=36 $

$ (8t-4)^2+(2t+2)^2+(2t-4)^2=36 $

Now expand:

$ 64t^2-64t+16 + 4t^2+8t+4 + 4t^2-16t+16 = 36 $

$ 72t^2-72t+36=36 $

$ 72t^2-72t=0 $

$ 72t(t-1)=0 $

So,

$ t=0 \quad \text{or} \quad t=1 $

Hence the two points are:

For $t=0$,

$ P=(-3,4,-1) $

For $t=1$,

$ Q=(5,6,1) $

Now centroid of triangle $PQR$ is

$ (\alpha,\beta,\gamma)=\left(\frac{x_P+x_Q+x_R}{3},\frac{y_P+y_Q+y_R}{3},\frac{z_P+z_Q+z_R}{3}\right) $

Substitute $P=(-3,4,-1)$, $Q=(5,6,1)$, $R=(1,2,3)$:

$ \alpha=\frac{-3+5+1}{3}=\frac{3}{3}=1 $

$ \beta=\frac{4+6+2}{3}=\frac{12}{3}=4 $

$ \gamma=\frac{-1+1+3}{3}=\frac{3}{3}=1 $

Therefore,

$ \alpha+\beta+\gamma = 1+4+1 = 6 $

So the correct answer is:

$ \boxed{6} $

Hence, Option C is correct.

</details>

---

### Q6. (JEE MAIN 2026 · medium)

If the distance of the point $(a, 2,5)$ from the image of the point $(1,2,7)$ in the line $\frac{x}{1}=\frac{y-1}{1}=\frac{z-2}{2}$ is 4 , then the sum of all possible values of $a$ is equal to :

A. 11
B. 9
C. 6
D. 4

**Answer:** C

<details><summary>Solution</summary>

Let the point $P(1,2,7)$.

We need the image of $P$ in the line

$$ \frac{x}{1}=\frac{y-1}{1}=\frac{z-2}{2} $$

This means the line passes through the point

$$ A(0,1,2) $$

and has direction ratios

$$ \vec d=(1,1,2). $$

If $P'$ is the image of $P$ in this line, then the given line is the perpendicular bisector of the segment joining $P$ and $P'$ in the sense of reflection about a line in 3D. So first we find the foot of perpendicular from $P$ to the line.

Let the foot be $M$.

A general point on the line is

$$ M(t)=(t,1+t,2+2t). $$

Now,

$$ \overrightarrow{PM}=(t-1,\; t-1,\; 2t-5). $$

Since $PM$ is perpendicular to the line, we must have

$$ \overrightarrow{PM}\cdot \vec d=0 $$

So,

$$ (t-1)(1)+(t-1)(1)+(2t-5)(2)=0 $$

$$ t-1+t-1+4t-10=0 $$

$$ 6t-12=0 $$

$$ t=2 $$

Hence,

$$ M=(2,3,6). $$

Since $M$ is the midpoint of $P(1,2,7)$ and its image $P'$, we get

$$ P'=2M-P $$

$$ P'=(4,6,12)-(1,2,7)=(3,4,5). $$

So the image of $(1,2,7)$ in the given line is

$$ (3,4,5). $$

Now the distance of $(a,2,5)$ from this image is $4$:

$$ \sqrt{(a-3)^2+(2-4)^2+(5-5)^2}=4 $$

$$ \sqrt{(a-3)^2+4}=4 $$

Squaring,

$$ (a-3)^2+4=16 $$

$$ (a-3)^2=12 $$

$$ a-3=\pm 2\sqrt{3} $$

So,

$$ a=3\pm 2\sqrt{3}. $$

Therefore, the sum of all possible values of $a$ is

$$ (3+2\sqrt{3})+(3-2\sqrt{3})=6. $$

Hence, the correct option is

$$ \boxed{6} $$

So, option C is correct.

</details>

---

### Q7. (JEE MAIN 2026 · medium)

The square of the distance of the point $\mathrm{P}(5,6,7)$ from the line $\frac{x-2}{2}=\frac{y-5}{3}=\frac{z-2}{4}$ is equal to:

A. 3
B. 5
C. 6
D. 8

**Answer:** C

<details><summary>Solution</summary>

Write the given line in vector form.

From  

$$ \frac{x-2}{2}=\frac{y-5}{3}=\frac{z-2}{4}, $$

a point on the line is  

$$ A(2,5,2) $$

and its direction vector is  

$$ \vec{b} = 2\hat{i}+3\hat{j}+4\hat{k}. $$

Given point is  

$$ P(5,6,7). $$

Now,

$$ \overrightarrow{AP} = (5-2)\hat{i}+(6-5)\hat{j}+(7-2)\hat{k} = 3\hat{i}+\hat{j}+5\hat{k}. $$

The distance $d$ of point $P$ from the line is given by

$$ d = \frac{|\overrightarrow{AP}\times \vec{b}|}{|\vec{b}|}. $$

Since we need the square of the distance,

$$ d^2=\frac{|\overrightarrow{AP}\times \vec{b}|^2}{|\vec{b}|^2}. $$

Now calculate the cross product:

$$ \overrightarrow{AP}\times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k}\\ 3 & 1 & 5\\ 2 & 3 & 4 \end{vmatrix} $$

$$ = \hat{i}(1\cdot 4-5\cdot 3)-\hat{j}(3\cdot 4-5\cdot 2)+\hat{k}(3\cdot 3-1\cdot 2) $$

$$ = \hat{i}(4-15)-\hat{j}(12-10)+\hat{k}(9-2) $$

$$ = -11\hat{i}-2\hat{j}+7\hat{k}. $$

So,

$$ |\overrightarrow{AP}\times \vec{b}|^2 = (-11)^2+(-2)^2+7^2 = 121+4+49=174. $$

Also,

$$ |\vec{b}|^2 = 2^2+3^2+4^2=4+9+16=29. $$

Therefore,

$$ d^2=\frac{174}{29}=6. $$

So, the square of the distance is  

$$ \boxed{6} $$

Hence, the correct option is **Option C**.

</details>

---

### Q8. (JEE MAIN 2026 · easy)

$\vec{r}=(\hat{i}+\hat{j}-\hat{k})+\lambda(a \hat{i}-\hat{j}), a \neq 0$ and $\vec{r}=(4 \hat{i}-\hat{k})+\mu(2 \hat{i}+a \hat{k})$ from the origin is :

A. 5
B. 10
C. 17
D. 26

**Answer:** C

<details><summary>Solution</summary>

For the first line, the equation is:

$$ \vec{r}_1 = (\hat{i} + \hat{j} - \hat{k}) + \lambda(a \hat{i} - \hat{j}) $$

We can group the components along the $\hat{i}$, $\hat{j}$, and $\hat{k}$ directions:

$$ \vec{r}_1 = (1 + a\lambda)\hat{i} + (1 - \lambda)\hat{j} - \hat{k} $$

For the second line, the equation is:

$$ \vec{r}_2 = (4 \hat{i} - \hat{k}) + \mu(2 \hat{i} + a \hat{k}) $$

Grouping the components similarly:

$$ \vec{r}_2 = (4 + 2\mu)\hat{i} + 0\hat{j} + (a\mu - 1)\hat{k} $$

If the two lines intersect, there must be a common point. This means that for some value of $\lambda$ and $\mu$, their position vectors will be exactly the same. We can find this by equating the corresponding components of $\vec{r}_1$ and $\vec{r}_2$:

- Equating the $\hat{j}$ components:

$$ 1 - \lambda = 0 $$

$$ \lambda = 1 $$

- Equating the $\hat{k}$ components:

$$ -1 = a\mu - 1 $$

$$ a\mu = 0 $$

Since the question specifies that $a \neq 0$, it must be true that $\mu = 0$.

- Equating the $\hat{i}$ components:

$$ 1 + a\lambda = 4 + 2\mu $$

Now, substitute the values of $\lambda = 1$ and $\mu = 0$ into this equation:

$$ 1 + a(1) = 4 + 2(0) $$

$$ 1 + a = 4 $$

$$ a = 3 $$

Now that we have $\mu = 0$ (and $\lambda = 1$), we can substitute either of these back into the respective line equations to find the position vector of the point of intersection. Let us use the second line's equation by substituting $\mu = 0$:

$$ \vec{r} = (4 + 2(0))\hat{i} + (3(0) - 1)\hat{k} $$

$$ \vec{r} = 4\hat{i} - \hat{k} $$

So, the coordinates of the point of intersection are $(4, 0, -1)$.

Next, we calculate the distance $d$ of this point of intersection from the origin $(0,0,0)$ using the distance formula:

$$ d = \sqrt{x^2 + y^2 + z^2} $$

$$ d = \sqrt{(4)^2 + (0)^2 + (-1)^2} $$

$$ d = \sqrt{16 + 0 + 1} $$

$$ d = \sqrt{17} $$

Looking at the given options, the problem asks for the square of the distance from the origin. 

The square of the distance is:

$$ d^2 = (\sqrt{17})^2 = 17 $$

Therefore, the correct choice is Option C.

</details>

---

### Q9. (JEE MAIN 2026 · medium)

The shortest distance between the lines

$$ \vec{r}=\left(\frac{1}{3} \hat{\mathrm{i}}+2 \hat{\mathrm{j}}+\frac{8}{3} \hat{\mathrm{k}}\right)+\lambda(2 \hat{\mathrm{i}}-5 \hat{\mathrm{j}}+6 \hat{\mathrm{k}}) $$

and $\vec{r}=\left(-\frac{2}{3} \hat{\mathrm{i}}-\frac{1}{3} \hat{\mathrm{k}}\right)+\mu(\hat{\mathrm{j}}-\hat{\mathrm{k}}), \lambda, \mu \in \mathbb{R}$, is:

A. $\sqrt{5}$
B. 3
C. $2 \sqrt{3}$
D. $\sqrt{15}$

**Answer:** B

<details><summary>Solution</summary>

For two skew lines,

$$ \vec r=\vec a_1+\lambda \vec b_1 \quad \text{and} \quad \vec r=\vec a_2+\mu \vec b_2, $$

the shortest distance is

$$ d=\frac{|(\vec a_2-\vec a_1)\cdot (\vec b_1\times \vec b_2)|}{|\vec b_1\times \vec b_2|}. $$

Now compare with the given lines.

First line:

$$ \vec r=\left(\frac13 \hat i+2\hat j+\frac83 \hat k\right)+\lambda(2\hat i-5\hat j+6\hat k) $$

So,

$$ \vec a_1=\left(\frac13,2,\frac83\right), \qquad \vec b_1=(2,-5,6) $$

Second line:

$$ \vec r=\left(-\frac23 \hat i-\frac13 \hat k\right)+\mu(\hat j-\hat k) $$

So,

$$ \vec a_2=\left(-\frac23,0,-\frac13\right), \qquad \vec b_2=(0,1,-1) $$

Now find

$$ \vec a_2-\vec a_1 =\left(-\frac23-\frac13,\;0-2,\;-\frac13-\frac83\right) =(-1,-2,-3) $$

Next, calculate $\vec b_1\times \vec b_2$:

$$ \vec b_1\times \vec b_2 = \begin{vmatrix} \hat i & \hat j & \hat k\\ 2 & -5 & 6\\ 0 & 1 & -1 \end{vmatrix} $$

$$ = \hat i\big[(-5)(-1)-6(1)\big] -\hat j\big[2(-1)-6(0)\big] +\hat k\big[2(1)-(-5)(0)\big] $$

$$ = \hat i(5-6)-\hat j(-2)+\hat k(2) = -\hat i+2\hat j+2\hat k $$

So,

$$ \vec b_1\times \vec b_2=(-1,2,2) $$

Its magnitude is

$$ |\vec b_1\times \vec b_2| =\sqrt{(-1)^2+2^2+2^2} =\sqrt{1+4+4} =3 $$

Now find the scalar triple product:

$$ (\vec a_2-\vec a_1)\cdot (\vec b_1\times \vec b_2) =(-1,-2,-3)\cdot(-1,2,2) $$

$$ = (-1)(-1)+(-2)(2)+(-3)(2) =1-4-6 =-9 $$

Therefore,

$$ d=\frac{|-9|}{3}=3 $$

Hence, the shortest distance is

$$ \boxed{3} $$

So, the correct option is **Option B**.

</details>

---

### Q10. (JEE MAIN 2026 · medium)

If $\left(2 \alpha+1, \alpha^2-3 \alpha, \frac{\alpha-1}{2}\right)$ is the image of $(\alpha, 2 \alpha, 1)$ in the line $\frac{x-2}{3}=\frac{y-1}{2}=\frac{z}{1}$, then the possible value(s) of $\alpha$ is (are)

A. Only 3
B. Only 3 and - 1
C. Only $3, \frac{1}{4}$ and -1
D. Only 3 and $\frac{1}{4}$

**Answer:** A

<details><summary>Solution</summary>

$\therefore \mathrm{P}$ is mid point of AB and lies on the given line

$$ \Rightarrow \mathrm{P}\left(\frac{3 \alpha+1}{2}, \frac{\alpha^2-\alpha}{2}, \frac{\alpha+1}{4}\right) $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mozf3yv4/c03fe3ca-4169-4e55-b355-80dfe2534085/1eb7e400-4c3d-11f1-b7ba-d7d50994dc72/file-6y3zli1mozf3yv5.png)

Now put coordinates of P in the line

$$ \begin{aligned} & \Rightarrow \frac{\frac{3 \alpha+1}{2}-2}{3}=\frac{\frac{\alpha^2-\alpha}{2}-1}{2}=\frac{\alpha+1}{4} \\ & \Rightarrow \frac{\alpha-1}{2}=\frac{\alpha+1}{4}=\frac{\alpha^2-\alpha-2}{4} \\ & \Rightarrow \alpha=3 \end{aligned} $$

Now for $\alpha=3$, clearly AB is perpendicular to $3 \hat{i}+2 \hat{j}+\mathrm{k}$

for $\alpha=3$ point B is image of point A

</details>

---

### Q11. (JEE MAIN 2026 · medium)

A line with direction ratios $1,-1,2$ intersects the lines $\frac{x}{2}=\frac{y}{3}=\frac{z+1}{3}$ and $\frac{x+1}{-1}=\frac{y-2}{1}=\frac{z}{4}$ at the points P and Q , respectively. If the length of the line segment PQ is $\alpha$, then $225 \alpha^2$ is equal to:

A. 1024
B. 1014
C. 1104
D. 1204

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mozy4fk4/0136b60c-7139-484b-a870-cc4d88c01778/79117840-4c87-11f1-8557-21d2ff4ed907/file-6y3zli1mozy4fk5.png)
P$(2\lambda, 3\lambda, 3\lambda - 1)$ and Q$(-\mu - 1, \mu + 2, 4\mu)$

D.R of PQ $2\lambda + \mu + 1$, $3\lambda - \mu - 2$, $3\lambda - 4\mu - 1$,

$$\frac{2\lambda + \mu + 1}{1} = \frac{3\lambda - \mu - 2}{-1} = \frac{3\lambda - 4\mu - 1}{2}$$

Solving $\lambda = \frac{1}{5}$ and $\mu = -\frac{8}{15}$

P$\left(\frac{2}{5}, \frac{3}{5}, -\frac{2}{5}\right)$ & Q$\left(-\frac{7}{15}, \frac{22}{15}, -\frac{32}{15}\right)$

$$\mathrm{PQ}^2 = \left(\frac{13}{15}\right)^2 + \left(\frac{13}{15}\right)^2 + \left(\frac{26}{15}\right)^2$$

$$\alpha^2 = \frac{1014}{225} \therefore 225\alpha^2 = 1014$$

</details>

---

### Q12. (JEE MAIN 2026 · medium)

The square of the distance of the point $(-2,-8,6)$ from the line $\frac{x-1}{1}=\frac{y-1}{2}=\frac{z}{-1}$ along the line $\frac{x+5}{1}=\frac{y+5}{-1}=\frac{z}{2}$ is equal to:

A. 3
B. 6
C. 8
D. 12

**Answer:** B

<details><summary>Solution</summary>

Let the given point be $P(-2, -8, 6)$. We are looking for the distance of point $P$ from the first line, measured parallel to the second line. 

Let the first line be $L_1$:

$$ \frac{x-1}{1} = \frac{y-1}{2} = \frac{z}{-1} $$

And the second line be $L_2$:

$$ \frac{x+5}{1} = \frac{y+5}{-1} = \frac{z}{2} $$

The direction ratios of the line $L_2$ are $(1, -1, 2)$. Since we need to measure the distance parallel to $L_2$, we will form the equation of a new line, say $L_3$, which passes through the point $P(-2, -8, 6)$ and is parallel to $L_2$. 

The direction ratios of $L_3$ will be the same as those of $L_2$. Using the point-direction form from 3D geometry, the equation of the line $L_3$ is:

$$ \frac{x - (-2)}{1} = \frac{y - (-8)}{-1} = \frac{z - 6}{2} $$

$$ \frac{x + 2}{1} = \frac{y + 8}{-1} = \frac{z - 6}{2} $$

Let the line $L_3$ intersect the line $L_1$ at a point $Q$. To find the coordinates of $Q$, we can take a general point on $L_1$. 

Let:

$$ \frac{x-1}{1} = \frac{y-1}{2} = \frac{z}{-1} = \lambda $$

From this, the coordinates of any general point on $L_1$ can be expressed in terms of $\lambda$:

$$ x = \lambda + 1 $$

$$ y = 2\lambda + 1 $$

$$ z = -\lambda $$

So, we can assume the intersection point is $Q(\lambda + 1, 2\lambda + 1, -\lambda)$.

Since $Q$ also lies on the line $L_3$, its coordinates must satisfy the equation of $L_3$. Substituting the coordinates of $Q$ into the equation of $L_3$, we get:

$$ \frac{(\lambda + 1) + 2}{1} = \frac{(2\lambda + 1) + 8}{-1} = \frac{-\lambda - 6}{2} $$

$$ \frac{\lambda + 3}{1} = \frac{2\lambda + 9}{-1} = \frac{-\lambda - 6}{2} $$

Now, let us solve for $\lambda$ by equating the first two expressions:

$$ \lambda + 3 = -(2\lambda + 9) $$

$$ \lambda + 3 = -2\lambda - 9 $$

$$ 3\lambda = -12 $$

$$ \lambda = -4 $$

We can verify this value by substituting $\lambda = -4$ into the third expression: 

$$ \frac{-(-4) - 6}{2} = \frac{4 - 6}{2} = \frac{-2}{2} = -1 $$

This matches the first part $ (-4) + 3 = -1 $. Thus, $\lambda = -4$ is correct.

Now, substitute $\lambda = -4$ back into our assumption to find the exact coordinates of $Q$:

$$ x = (-4) + 1 = -3 $$

$$ y = 2(-4) + 1 = -7 $$

$$ z = -(-4) = 4 $$

So, the point of intersection is $Q(-3, -7, 4)$.

We are asked to find the square of the distance between point $P$ and the line $L_1$ measured along $L_3$. This naturally corresponds to the square of the distance between points $P(-2, -8, 6)$ and $Q(-3, -7, 4)$. 

Using the distance formula $d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2$:

$$ PQ^2 = (-3 - (-2))^2 + (-7 - (-8))^2 + (4 - 6)^2 $$

$$ PQ^2 = (-3 + 2)^2 + (-7 + 8)^2 + (-2)^2 $$

$$ PQ^2 = (-1)^2 + (1)^2 + (-2)^2 $$

$$ PQ^2 = 1 + 1 + 4 $$

$$ PQ^2 = 6 $$

The square of the required distance is $6$.

Option B

</details>

---

### Q13. (JEE MAIN 2026 · medium)

Let the point A be the foot of perpendicular drawn from the point P$(a, b, 0)$ on the line

$$\frac{x-1}{2} = \frac{y-2}{1} = \frac{z-\alpha}{3}.$$

If the midpoint of the line segment PA is $$\left(0, \frac{3}{4}, -\frac{1}{4}\right),$$ then the value of $a^2 + b^2 + \alpha^2$ is equal to :

A. 1
B. 2
C. 6
D. 9

**Answer:** A

<details><summary>Solution</summary>

Let the given line be written in parametric form by taking

$$\frac{x-1}{2}=\frac{y-2}{1}=\frac{z-\alpha}{3}=r.$$

Then a general point $A$ on the line is

$$A(1+2r,\;2+r,\;\alpha+3r).$$

Given $P(a,b,0)$ and the midpoint of $PA$ is $\left(0,\frac{3}{4},-\frac{1}{4}\right)$. Using midpoint formula coordinate-wise:

$$\begin{aligned} & \frac{2 r+1+a}{2}=0 \Rightarrow 2 r+a=-1 \\\\ & \frac{r+2+b}{2}=\frac{3}{4} \Rightarrow r+b=-\frac{1}{2}\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mp00ozpq/2e25b12a-9396-42dd-8d33-df0bd6cf0aad/87144ee0-4c91-11f1-9864-53d65aa0ef81/file-6y3zli1mp00ozpr.png)

Similarly, from the $z$-coordinate of the midpoint:

$$\begin{aligned} & \frac{3 r+\alpha}{2}=\frac{-1}{4} \Rightarrow 3 r+\alpha=\frac{-1}{2} \\\\ \end{aligned}$$

Now, $A$ is the foot of the perpendicular from $P$ to the line, so $\overrightarrow{PA}$ is perpendicular to the direction vector of the line.

The direction ratios of the line are $(2,1,3)$, so we use the dot product condition:

$$2(x_A-a)+1(y_A-b)+3(z_A-0)=0.$$

Using the midpoint point $\left(0,\frac{3}{4},-\frac{1}{4}\right)$, we can write $\overrightarrow{PA}=2\left(\left(0,\frac{3}{4},-\frac{1}{4}\right)-P\right)$, so its components are proportional to $\left(-a,\frac{3}{4}-b,-\frac{1}{4}\right)$. Hence the perpendicularity condition becomes:

$$\begin{aligned} & 2 \cdot a+1 \cdot(b-3 / 4)+3 \cdot \frac{1}{4}=0 \Rightarrow a+b=0 \\\\ \end{aligned}$$

From $2r+a=-1$, we get $a=-1-2r$.

From $r+b=-\frac{1}{2}$, we get $b=-\frac{1}{2}-r$.

Substitute in $a+b=0$:

$$\begin{aligned} & \Rightarrow 2(-1-2 r)+(-r-1 / 2)=0 \\\\ & \Rightarrow-3 / 2=3 r=1 \Rightarrow r=-1 / 2, a=0, b=0, \alpha=1 \\\\ & \therefore a^2+b^2+\alpha^2=1\end{aligned}$$

</details>

---

### Q14. (JEE MAIN 2026 · medium)

If the point of intersection of the lines $ \frac{x+1}{3} = \frac{y+a}{5} = \frac{z+b+1}{7} $ and $ \frac{x-2}{1} = \frac{y-b}{4} = \frac{z-2a}{7} $  lies on xy-plane, then the value of $a+b$ is:

A. 2
B. 5
C. 7
D. 9

**Answer:** C

<details><summary>Solution</summary>

Let the common point of intersection of the two lines be $P$.

Since the point lies on the $xy$-plane, its $z$-coordinate must be $0$.

We write both lines in parametric form.

For the first line,

$$ \frac{x+1}{3}=\frac{y+a}{5}=\frac{z+b+1}{7}=\lambda $$

So,

$$ x=3\lambda-1,\qquad y=5\lambda-a,\qquad z=7\lambda-b-1 $$

For the second line,

$$ \frac{x-2}{1}=\frac{y-b}{4}=\frac{z-2a}{7}=\mu $$

So,

$$ x=\mu+2,\qquad y=4\mu+b,\qquad z=7\mu+2a $$

At the point of intersection, coordinates are equal.

So we get:

$$ 3\lambda-1=\mu+2 $$

$$ 5\lambda-a=4\mu+b $$

$$ 7\lambda-b-1=7\mu+2a $$

Also, since the point lies on the $xy$-plane,

$$ z=0 $$

Hence from both lines:

$$ 7\lambda-b-1=0 $$

and

$$ 7\mu+2a=0 $$

Now solve step by step.

From

$$ 3\lambda-1=\mu+2 $$

we get

$$ 3\lambda-\mu=3 \qquad \Rightarrow \qquad \mu=3\lambda-3 $$

From $z=0$ in the first line,

$$ b=7\lambda-1 $$

From $z=0$ in the second line,

$$ 2a=-7\mu \qquad \Rightarrow \qquad a=-\frac{7\mu}{2} $$

Now use

$$ 5\lambda-a=4\mu+b $$

Substitute $\mu=3\lambda-3$, $b=7\lambda-1$:

$$ 5\lambda-a=4(3\lambda-3)+(7\lambda-1) $$

$$ 5\lambda-a=12\lambda-12+7\lambda-1 $$

$$ 5\lambda-a=19\lambda-13 $$

$$ -a=14\lambda-13 $$

$$ a=13-14\lambda $$

Also,

$$ a=-\frac{7\mu}{2}=-\frac{7(3\lambda-3)}{2} $$

$$ a=\frac{-21\lambda+21}{2} $$

Equate the two values of $a$:

$$ 13-14\lambda=\frac{-21\lambda+21}{2} $$

Multiply by $2$:

$$ 26-28\lambda=-21\lambda+21 $$

$$ 5=7\lambda $$

$$ \lambda=\frac{5}{7} $$

Then

$$ \mu=3\lambda-3=3\cdot \frac{5}{7}-3=\frac{15}{7}-\frac{21}{7}=-\frac{6}{7} $$

Now find $a$ and $b$.

$$ b=7\lambda-1=5-1=4 $$

$$ a=-\frac{7\mu}{2}=-\frac{7}{2}\left(-\frac{6}{7}\right)=3 $$

Therefore,

$$ a+b=3+4=7 $$

So the correct answer is:

$$ \boxed{7} $$

Option C

</details>

---

### Q15. (JEE MAIN 2026 · medium)

Let a line L passing through the point (1, 1, 1) be perpendicular to both the vectors $2\hat{i} + 2\hat{j} + \hat{k}$ and $\hat{i} + 2\hat{j} + 2\hat{k}$. If $P(a, b, c)$ is the foot of perpendicular from the origin on the line L, then the value of $34(a + b + c)$ is :

A. 50
B. 80
C. 100
D. 120

**Answer:** C

<details><summary>Solution</summary>

Direction vector of line is

$$ =\left|\begin{array}{ccc} \hat{i} & \hat{j} & \hat{k} \\ 1 & 2 & 2 \\ 2 & 2 & 1 \end{array}\right|=-2 \hat{i}+3 \hat{j}-2 \hat{k} $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mp02ssmx/b9a390be-9a35-43c6-a754-f843e10724ea/c31b4e90-4c99-11f1-9864-53d65aa0ef81/file-6y3zli1mp02ssmy.png)

So equation of line is

$$ \frac{x-1}{2}=\frac{y-1}{-3}=\frac{z-1}{2}=\lambda \text { let } $$

let ( $2 \lambda+1,-3 \lambda+1,2 \lambda+1$ ) be the foot of perpendicular from $(0,0,0)$ upon given line

$$ \begin{aligned} & \Rightarrow \overrightarrow{\mathrm{OM}} \cdot(2 \hat{\mathrm{i}}-3 \mathrm{j}+2 \hat{\mathrm{k}})=0 \\ & \Rightarrow 2(2 \lambda+1)-3(-3 \lambda+1)+2(2 \lambda+1)=0 \\ & \Rightarrow \lambda=-\frac{1}{17} \end{aligned} $$

So $(\mathrm{a}, \mathrm{b}, \mathrm{c}) \equiv\left(\frac{-2}{17}+1, \frac{3}{17}+1, \frac{-2}{17}+1\right)$

$$ \Rightarrow 34(a+b+c)=100 $$

</details>

---

### Q16. (JEE MAIN 2026 · medium)

Let Q(a, b, c) be the image of the point P(3, 2, 1) in the line $\frac{x-1}{1} = \frac{y}{2} = \frac{z-1}{1}$. Then the distance of Q from the line $\frac{x-9}{3} = \frac{y-9}{2} = \frac{z-5}{-2}$ is

A. 8
B. 7
C. 6
D. 5

**Answer:** B

<details><summary>Solution</summary>

Point $P(3,2,1)$ 

Let Line $L_1: \frac{x-1}{1}=\frac{y}{2}=\frac{z-1}{1}$ and $L_2: \frac{x-9}{3}=\frac{y-9}{2}=\frac{z-5}{-2}$

Direction vector of $L_1:(1,2,1)$

Let the first line be $L_1: \frac{x-1}{1}=\frac{y}{2}=\frac{z-1}{1}=\lambda$. 

Any general point $M$ on this line is $M(\lambda+ 1,2 \lambda, \lambda+1)$.

If $M$ is the foot of the perpendicular from $P(3,2,1)$ to $L_1$, the direction ratio of $P M$ is $(\lambda- 2,2 \lambda-2, \lambda)$. 

Since $P M \perp L_1$ : Since $P M \perp L_1$ :

$$1(\lambda-2)+2(2 \lambda-2)+1(\lambda)=0 $$

$$\Rightarrow $$ $$ \lambda-2+4 \lambda-4+\lambda=0 \Longrightarrow 6 \lambda=6 \Longrightarrow \lambda=1 $$

The foot of the perpendicular $M$ is $(2,2,2)$. Since $M$ is the midpoint of $P Q$, where $Q$ is $(a, b, c)$ :

- $\frac{a+3}{2}=2 \Longrightarrow a=1$

- $\frac{b+2}{2}=2 \Longrightarrow b=2$

- $\frac{c+1}{2}=2 \Longrightarrow c=3$

So, $Q=(1,2,3)$.

Find the distance of $Q(1,2,3)$ from the second line

The second line is $L_2: \frac{x-9}{3}=\frac{y-9}{2}=\frac{z-5}{-2}=\mu$. 

Let $A(9,9,5)$ be a point on $L_2$ and $d= 3 \hat{i}+2 \hat{j}-2 \hat{k}$ be its direction vector.

The vector $A Q=(1-9) \hat{i}+(2-9) \hat{j}+(3-5) \hat{k}=-8 \hat{i}-7 \hat{j}-2 \hat{k}$.

The distance $D$ of a point from a line is given by:

Distance of point from line :

$$ D=\frac{|\overrightarrow{A Q} \times \vec{d}|}{|\vec{d}|} $$

Cross product

$$ \begin{gathered} \overrightarrow{A Q} \times \vec{d}=\left|\begin{array}{ccc} \hat{i} & \hat{j} & \hat{k} \\ -8 & -7 & -2 \\ 3 & 2 & -2 \end{array}\right| \\ =\hat{i}[(-7)(-2)-(-2)(2)]-\hat{j}[(-8)(-2)-(-2)(3)]+\hat{k}[(-8)(2)-(-7)(3)] \\ =\hat{i}(14+4)-\hat{j}(16+6)+\hat{k}(-16+21) \\ \overrightarrow{A Q} \times \vec{d}=18 \hat{i}-22 \hat{j}+5 \hat{k} \end{gathered} $$

Magnitudes

$$ \begin{gathered} |\overrightarrow{A Q} \times \vec{d}|=\sqrt{18^2+(-22)^2+5^2}=\sqrt{833} \\ |\vec{d}|=\sqrt{3^2+2^2+(-2)^2}=\sqrt{17} \end{gathered} $$

Distance of point from line

$$ D=\frac{|\overrightarrow{A Q} \times \vec{d}|}{|\vec{d}|}=\sqrt{\frac{833}{17}}=\sqrt{49}=7 $$

</details>

---

### Q17. (JEE MAIN 2026 · medium)

If the distances of the point $(1,2, a)$ from the line $\frac{x-1}{1}=\frac{y}{2}=\frac{z-1}{1}$ along the lines $\mathrm{L}_1: \frac{x-1}{3}=\frac{y-2}{4}=\frac{z-a}{b}$ and $\mathrm{L}_2: \frac{x-1}{1}=\frac{y-2}{4}=\frac{z-a}{c}$ are equal, then $a+b+c$ is equal to

A. 4
B. 6
C. 7
D. 5

**Answer:** C

<details><summary>Solution</summary>

Let line $L: \frac{x-1}{1}=\frac{y}{2}=\frac{z-1}{1}$, point $P(1,2, a)$.

$$ \begin{aligned} & L_1: \frac{x-1}{3}=\frac{y-2}{4}=\frac{z-a}{b}=\lambda_1, \\ & L_2: \frac{x-1}{1}=\frac{y-2}{4}=\frac{z-a}{c}=\lambda_2 . \end{aligned} $$

Aany point $Q$ on $L$ is $(t+1,2 t, t+1)$.

Let $Q_1\left(t_1+1,2 t_1, t_1+1\right)$ be point on $L$ and $d_1$ be the distance measured from $P(1,2, a)$ along $L_1$ such that $\left|P Q_1\right|=d_1$.

So, direction ratio of $\overrightarrow{P Q_1}$ and line $L_1$ are proportional.

Direction ratio of $\overrightarrow{P Q_1}$

$$ \begin{gathered} =Q_1-P=\left(t_1+1,2 t_1, t_1+1\right)-(1,2, a) =\left(t_1, 2 t_1-2, t_1+1-a\right) \end{gathered} $$

Direction ratio of $L_1=(3,4, b)$.

So,

$$ \frac{t_1}{3}=\frac{2 t_1-2}{4}=\frac{t_1-a+1}{b} $$

Equating

$$ \frac{t_1}{3}=\frac{2 t_1-2}{4} \quad \text { and } \quad \frac{t_1}{3}=\frac{t_1-a+1}{b} $$

$4 t_1=6 t_1-6 \quad$ and put $t_1=3$

$t_1=3 \quad$ and $\quad \frac{3}{3}=\frac{3-a+1}{b} \Rightarrow a+b=4$…….(1)

Similarly, let $Q_2\left(t_2+1,2 t_2, t_2+1\right)$ be point on $L$ and $d_2$ be the distance measured from $P(1,2, a)$ along $L_2$ such that $\left|P Q_2\right|=d_2$.

so, direction ratio of $\overrightarrow{P Q_2}$ and $d_2$ are proportional.

direction ratio of $\overrightarrow{PQ}$,

$\begin{gathered}=Q_2-P=\left(t_2+1,2 t_2, t_2+1\right)-(1,2, a) \\\\ =\left(t_2, 2 t_2-2, t_2+1-a\right)\end{gathered}$

Direction ratio of $L_2=(1,4, c)$.

$$ \frac{t_2}{1}=\frac{2 t_2-2}{4}=\frac{t_2+1-a}{c} $$

Equating

$$ \frac{t_2}{1}=\frac{2 t_2-2}{4} \quad \text { and } \quad \frac{t_2}{1}=\frac{t_2+1-a}{c} $$

$4 t_2=2 t_2-2 \quad$ and put $t_2=-1$

$2 t_2=-2 \quad$ and $\quad \frac{-1}{1}=\frac{-1+1-a}{c}$

$$\Rightarrow $$ $-1=\frac{-a}{c} \Rightarrow a=c$ ........(2)

Now, calculating

$$ d_1^2=\left|P Q_1\right|^2=t_1^2+\left(2 t_1-2\right)^2+\left(t_1+1-a\right)^2, \text { use } t_1=3 $$

$$\Rightarrow $$ $d_1^2=(3)^2+(2 \times 3-2)^2+(3+1-a)^2$

$=9+16+(4-a)^2=25+16+a^2-8 a$

$=a^2-8 a+41$

Similarly,

$$ d_2^2=\left|P Q_2\right|^2=t_2^2+\left(2 t_2-2\right)^2+\left(t_2+1-a\right)^2 $$

$$\Rightarrow $$ $d_2^2=(-1)^2+(2 \times(-1)-2)^2+(-1+1-a)^2\left\{\right.$ use $\left.t_2=-1\right\}$

$$\Rightarrow $$ $$ d_2^2=1+16+a^2=17+a^2 $$

It is given that $\left|P Q_1\right|=\left|P Q_2\right| \Rightarrow d_1^2=d_2^2$

$$\Rightarrow $$ $a^2-8 a+41=17+a^2$

$\Rightarrow-8 a+41=17$

$$\Rightarrow $$ $8 a=41-17=24 \Rightarrow a=3$

from (1) & (2)

$$ b=4-a=4-3=1 \quad \text { and } \quad c=a=3 $$

So value of $a+b+c=3+1+3=7$

</details>

---

### Q18. (JEE MAIN 2026 · medium)

The sum of all values of $\alpha$, for which the shortest distance between the lines $\frac{x+1}{\alpha}=\frac{y-2}{-1}=\frac{z-4}{-\alpha}$ and $\frac{x}{\alpha}=\frac{y-1}{2}=\frac{z-1}{2 \alpha}$ is $\sqrt{2}$, is

A. -6
B. -8
C. 8
D. 6

**Answer:** A

<details><summary>Solution</summary>

Lines into vector form

$$ \begin{gathered} L_1: \vec{r}=-\hat{i}+2 \hat{j}+4 \hat{k}+\lambda(\alpha \hat{i}-\hat{j}-\alpha \hat{k}) \\ L_2: \vec{r}=\hat{j}+\hat{k}+\mu(\alpha \hat{i}+2 \hat{j}+2 \alpha \hat{k}) \end{gathered} $$

Lines are not parallel because direction ratios are not proportional

$$ \frac{\alpha}{\alpha} \neq \frac{-1}{2} $$

So lines are skew lines.

Minimum distance between two skew lines $\vec{r}=\vec{a}+\lambda \vec{b}$ and $\vec{r}=\vec{c}+\mu \vec{d}$ is given as

$$ d=\left|\frac{(\vec{a}-\vec{c}) \cdot(\vec{b} \times \vec{d})}{|\vec{b} \times \vec{b}|}\right| $$

$\vec{a}=-\hat{i}+2 \hat{j}+4 \hat{k}, \quad \vec{c}=\hat{j}+\hat{k}$

$\vec{b}=\alpha \hat{i}-\hat{j}-\alpha \hat{k}, \quad \vec{d}=\alpha \hat{i}+2 \hat{j}+2 \alpha \hat{k} $

$ \vec{b} \times \vec{d}=\left|\begin{array}{ccc}\hat{i} & \hat{j} & \hat{k} \\ \alpha & -1 & -\alpha \\ \alpha & 2 & 2 \alpha\end{array}\right|$

$=\hat{i}(-2 \alpha+2 \alpha)-\hat{j}\left(2 \alpha^2+\alpha^2\right)+\hat{k}(2 \alpha+\alpha)$

$$\therefore $$ $\vec{b} \times \vec{d}=-3 \alpha^2 \hat{j}+3 \alpha \hat{k}$

$$\Rightarrow $$ $|\vec{b} \times \vec{d}|=\sqrt{9 \alpha^4+9 \alpha^2}$

$$\Rightarrow $$ $\vec{a}-\vec{c}=-\hat{i}+\hat{j}+3 \hat{k}$

$$\Rightarrow $$ $\left|\frac{(\vec{a}-\vec{c}) \cdot(\vec{b} \times \vec{d})}{|\vec{b} \times \vec{d}|}\right|=\sqrt{2}$

$$\Rightarrow $$ $\left|\frac{(-\hat{i}+\hat{j}+3 \hat{k}) \cdot\left(-3 \alpha^2 \hat{j}+3 \alpha \hat{k}\right)}{\sqrt{9 \alpha^4+9 \alpha^2}}\right|=\sqrt{2}$

$$\Rightarrow $$ $\left|\frac{-3 \alpha^2+9 \alpha}{3 \sqrt{\alpha^4+\alpha^2}}\right|=\sqrt{2}$

$$\Rightarrow $$ $\left|\frac{-3 \alpha(\alpha-3)}{3 \alpha \sqrt{\alpha^2+1}}\right|=\sqrt{2}$

$$\Rightarrow $$ $$ \left|\frac{\alpha-3}{\sqrt{1+\alpha^2}}\right|=\sqrt{2} $$

squaring

$$\Rightarrow $$ $$ \frac{(\alpha-3)^2}{1+\alpha^2}=2 $$

$$\Rightarrow $$ $\alpha^2+9-6 \alpha=2+2 \alpha^2$

$$\Rightarrow $$ $$ \alpha^2+6 \alpha-7=0 $$

This equation has two roots say $\alpha_1$ and $\alpha_2$

So, sum of roots $=-\frac{\text { coefficient of } \alpha}{\text { coefficient of } \alpha^2} $

$$\therefore $$ $\alpha_1+\alpha_2=-6$

</details>

---

### Q19. (JEE MAIN 2026 · medium)

Let the direction cosines of two lines satisfy the equations : $4 l+m-n=0$ and $2 m n+10 n l+3 l m=0$.

Then the cosine of the acute angle between these lines is :

A. $\frac{10}{7 \sqrt{38}}$
B. $\frac{10}{\sqrt{38}}$
C. $\frac{10}{3 \sqrt{38}}$
D. $\frac{20}{3 \sqrt{38}}$

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} & n=4 I+m \\ & n(2 m+10 I)+3 I m=0 \\ & \Rightarrow 2(4 I+m)(m+5 I)+3 I m=0 \\ & \Rightarrow 8 I m+2 m^2+10 m l+40 l^2+3 I m=0 \end{aligned} $$

$$ \begin{aligned} & \Rightarrow 40 l^2+21 m l+2 m^2=0 \\ & \Rightarrow 40 l^2+16 m l+5 m l+2 m^2=0 \\ & \Rightarrow(8 l+m)(5 l+2 m)=0 \end{aligned} $$

$$ m=-8 I ; 2 m=-5 I $$

$$ n=-4 i \quad \Rightarrow m=\frac{-5 l}{2} $$

$$ \begin{aligned} &\begin{aligned} D \cdot R_1 & =\left(l_1, m_1, n_1\right) \\ & =(-1,-8,-4) \\ D R_2 & =\left(l_2, m_2, n_2\right) \\ & =\left(l_2, \frac{-5 l_2}{2}, \frac{3 l_2}{2}\right) \\ =(2,-5,3) & \\ \cos \theta & =\left|\frac{2+40-12}{9 \cdot \sqrt{38}}\right| \\ \cos \theta & =\frac{10}{3 \sqrt{38}} \end{aligned}\\ &\text { i.e. option (1) is correct } \end{aligned} $$

</details>

---

### Q20. (JEE MAIN 2026 · medium)

The vertices B and C of a triangle ABC lie on the line $\frac{x}{1}=\frac{1-y}{-2}=\frac{\mathrm{z}-2}{3}$. The coordinates of A and $B$ are $(1,6,3)$ and $(4,9, \alpha)$ respectively and $C$ is at a distance of 10 units from $B$. The area (in sq. units) of $\triangle A B C$ is :

A. $20 \sqrt{13}$
B. $5 \sqrt{13}$
C. $15 \sqrt{13}$
D. $10 \sqrt{13}$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm53fxol/e1b52743-4bd5-43c1-8fe0-ebc18ebc89b7/8bb9b750-13f7-11f1-a5aa-9180806cce30/file-jaoe38c1mm53fxom.png)$L: \frac{x}{1}=\frac{y-1}{2}=\frac{z-2}{3}=\lambda$

Any point $(\lambda, 2 \lambda+1,3 \lambda+2)$

Also $B$ lies on $L$

$$ \begin{aligned} & \Rightarrow \frac{4}{1}=\frac{\alpha-2}{3} \Rightarrow \alpha=14 \quad \therefore B(4,9,14) \\ & C \equiv\langle 4,9,14\rangle \pm \frac{10}{\sqrt{14}}\langle 1,2,3\rangle \end{aligned} $$

Area of $\triangle A B C=\frac{1}{2}|\overrightarrow{A B} \times \overrightarrow{A C}|$

$$ \begin{aligned} & =\overrightarrow{A B}=\langle 3,3,11\rangle \\ & \overrightarrow{A C}=\overrightarrow{A B}+\frac{10}{\sqrt{11}}\langle 1,2,3\rangle \end{aligned} $$

Cross product of $\overrightarrow{A B}$ to eliminate parallel component

So, area $=\frac{1}{2} \times \frac{10}{\sqrt{14}}(\overrightarrow{A B} \times\langle 1,2,3\rangle)$

$$ \overrightarrow{A B} \times\langle 1,2,3\rangle\left|\begin{array}{ccc} \hat{i} & \hat{j} & \hat{k} \\ 3 & 3 & 11 \\ 1 & 2 & 3 \end{array}\right| $$

$$ \begin{aligned} & =\langle-13,2,3\rangle \\ & \text { Area }=\frac{1}{2} \times \frac{10}{\sqrt{14}} \cdot \sqrt{182}=5 \sqrt{13} \end{aligned} $$

</details>

---

### Q21. (JEE MAIN 2026 · medium)

Let L be the line $\frac{x+1}{2}=\frac{y+1}{3}=\frac{z+3}{6}$ and let S be the set of all points $(\mathrm{a}, \mathrm{b}, \mathrm{c})$ on L , whose distance from the line $\frac{x+1}{2}=\frac{y+1}{3}=\frac{z-9}{0}$ along the line $L$ is 7 . Then $\sum\limits_{(a, b, c) \in S}(a+b+c)$ is equal to :

A. 28
B. 6
C. 40
D. 34

**Answer:** D

<details><summary>Solution</summary>

M is the point of intersection of $L_1 \& L_2$

$$ \begin{aligned} & \Rightarrow 2 \lambda-1=2 \mu-1,3 \lambda-1=3 \mu-1,6 \lambda-3=9 \Rightarrow \lambda=2=\mu \\ & M(3,5,9) \end{aligned} $$

Now let point P be $(2 K-1,3 K-1,6 K-3)$ on $L_2$

Such that $\mathrm{PM}=7$

$$ \begin{aligned} &\begin{aligned} & \Rightarrow \sqrt{(2 K-4)^2+(3 K-6)+(6 K-12)^2}=7 \\ & \Rightarrow 49 K^2+196-196 K=49 \\ & \Rightarrow K^2+4-4 K=1 \Rightarrow K^2-4 K+3=0 \Rightarrow K=1,3 \end{aligned}\\ &\text { So points } \mathrm{P} \& \mathrm{Q} \text { are }(1,2,3) \&(5,8,15) \text { So sum of all co-ordinates of } \mathrm{P} \& \mathrm{Q}=34 \end{aligned} $$

</details>

---

### Q22. (JEE MAIN 2026 · hard)

Let $\mathrm{P}(\alpha, \beta, \gamma)$ be the point on the line $\frac{x-1}{2}=\frac{y+1}{-3}=z$ at a distance $4 \sqrt{14}$ from the point $(1,-1,0)$ and nearer to the origin. Then the shortest distance, between the lines $\frac{x-\alpha}{1}=\frac{y-\beta}{2}=\frac{z-\gamma}{3}$ and $\frac{x+5}{2}=\frac{y-10}{1}=\frac{z-3}{1}$, is equal to

A. $4 \sqrt{\frac{7}{5}}$
B. $7 \sqrt{\frac{5}{4}}$
C. $4 \sqrt{\frac{5}{7}}$
D. $2 \sqrt{\frac{7}{4}}$

**Answer:** A

<details><summary>Solution</summary>

$$ \frac{x-1}{2}=\frac{y+1}{-3}=\frac{z}{1}=t $$

$$ \begin{aligned} & (1+2 t,-1-3 t, t) \\ & 4 t^2+9 t^2+t^2=16 \times 14 \\ & t= \pm 4 \\ & \text { Points are }(9,-13,4),(-7,11,-4) \\ & (\alpha, \beta, \gamma)=(-7,11,-4) \\ & \bar{a}=(-7,11,-4), \bar{c}=(-5,10,3) \\ & \bar{c}-\bar{a}=(2,-1,7) \\ & b \times d=(-1,5,-3) \\ & S . D=\left|\frac{-2-5-21}{\sqrt{1+25+9}}\right|=\frac{28}{\sqrt{35}} \end{aligned} $$

</details>

---

### Q23. (JEE MAIN 2026 · medium)

If the image of the point $\mathrm{P}(1,2, a)$ in the line $\frac{x-6}{3}=\frac{y-7}{2}=\frac{7-\mathrm{z}}{2}$ is $\mathrm{Q}(5, b, \mathrm{c})$, then $a^2+b^2+c^2$ is equal to

A. 298
B. 264
C. 293
D. 283

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & P(1,2, a), Q(5, b, c) \frac{x-6}{3}=\frac{y-7}{2}=\frac{7-z}{2} \\ & P Q \perp \text { line } \\ & P Q(4, b-2, c-a) \\ & 3(4)+2(b-2)-2(c-a)=0 \\ & a-c=-12 \\ & a=3, c=15, b=8 \\ & a^2+b^2+c^2=9+64+225=298 \end{aligned} $$

</details>

---

### Q24. (JEE MAIN 2026 · medium)

Let the line L pass through the point $(-3, 5, 2)$ and make equal angles with the positive coordinate axes. If the distance of L from the point $(-2, r, 1)$ is $\sqrt{\frac{14}{3}}$, then the sum of all possible values of $r$ is :

A. 16
B. 12
C. 6
D. 10

**Answer:** D

<details><summary>Solution</summary>

Equation line is : $\frac{x+3}{1}=\frac{y-5}{1}=\frac{z-2}{1}=\lambda$

∴ General point R on line is $r(\lambda-3, \lambda+5, \lambda+2)$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm2elfwx/ecdedce6-805f-4a8f-9506-eb4f3438a774/cf53b410-127c-11f1-9713-0b51d8aa583a/file-jaoe38c1mm2elfwy.png)

$$ \begin{aligned} &\overrightarrow{P R}=(\lambda-1, \lambda+5-r, \lambda+1)\\ &\text { Now } \overrightarrow{P R}=\vec{d}=0\\ &\Rightarrow(\lambda-1) 1+(\lambda+5-r) 1+(\lambda+1) 1=0 \end{aligned} $$

$$ \begin{aligned} &\begin{aligned} & \Rightarrow 3 \lambda+5=0 \\ & \Rightarrow \lambda=\frac{r-5}{3} \\ & \therefore R \equiv\left(\frac{r-5}{3}-3, \frac{r-5}{3}+5, \frac{r-5}{3}+2\right) \\ & \therefore R \equiv\left(\frac{r-14}{3}, \frac{r+10}{3}, \frac{r+1}{3}\right) \\ & \text { Now } P R=\sqrt{\frac{14}{3}} \Rightarrow(P R)^2=\frac{14}{3} \\ & \Rightarrow\left(\frac{r-14}{3}+2\right)+\left(\frac{r+10}{3}-r\right)^2+\left(\frac{r+1}{3}-1\right)^2=\frac{14}{3} \\ & \Rightarrow \frac{(r-8)^2}{9}+\frac{(10-2 r)^2}{9}+\frac{(r-2)^2}{9}=\frac{14}{3} \\ & \Rightarrow\left(r^2-16 r+64\right)+\left(100+4 r^2-40 r\right)+\left(r^2-4 r+4\right)=42 \\ & \Rightarrow 6 r^2-60 r+126=0 \\ & \Rightarrow r^2-10 r+21=0 \\ & \Rightarrow r=3,7 \end{aligned}\\ &\text { Sum of possible value of } r \text { is }=10 \end{aligned} $$

</details>

---

### Q25. (JEE MAIN 2026 · medium)

Let the line $L_1$ be parallel to the vector $-3\hat{i} + 2\hat{j} + 4\hat{k}$ and pass through the point $(2, 6, 7)$, and the line $L_2$ be parallel to the vector $2\hat{i} + \hat{j} + 3\hat{k}$ and pass through the point $(4, 3, 5)$. If the line $L_3$ is parallel to the vector $-3\hat{i} + 5\hat{j} + 16\hat{k}$ and intersects the lines $L_1$ and $L_2$ at the points $C$ and $D$, respectively, then $\left|\overrightarrow{CD}\right|^2$ is equal to:

A. 290
B. 171
C. 89
D. 312

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & L_1: \frac{x-2}{-3}=\frac{y-6}{2}=\frac{z-7}{4}=t \\ & L_2: \frac{x-4}{2}=\frac{y-3}{1}=\frac{z-5}{3}=s \end{aligned} $$

Any point on $L_1$ is $C=(-3 t+2,2 t+6,4 t+7)$

Any point on $L_2$ is $D=(2 s+4, s+3,3 s+5)$

d.r's of $\overrightarrow{C D}=(2 s+3 t+2, s-2 t-3,3 s-4 t-2)$

CD is parallel to $-3 i+5 j+16 k$

$$ \begin{aligned} & \frac{2 s+3 t+2}{-3}=\frac{s-2 t-3}{5}=\frac{3 s-4 t-2}{16} \\ & 13 s+9 t+1=0 \ldots .(i) \\ & 41 s+36 t+26=0 \ldots .(2) \end{aligned} $$

Solve (i) \& (2) $s=2 ; t=-3$

$$ \begin{aligned} & C=(11,0,-5) \\ & D=(8,5,11) \\ & C D^2=290 \end{aligned} $$

</details>

---

### Q26. (JEE MAIN 2026 · medium)

Let a line $L_1$ pass through the origin and be perpendicular to the lines

$\mathrm{L}_2: \overrightarrow{\mathrm{r}}=(3+\mathrm{t}) \hat{i}+(2 \mathrm{t}-1) \hat{j}+(2 \mathrm{t}+4) \hat{k}$ and

$\mathrm{L}_3: \overrightarrow{\mathrm{r}}=(3+2 \mathrm{~s}) \hat{i}+(3+2 \mathrm{~s}) \hat{j}+(2+\mathrm{s}) \hat{k}, \mathrm{t}, \mathrm{s} \in \mathbf{R}$.

If $(a, b, c), a \in \mathbf{Z}$, is the point on $\mathrm{L}_3$ at a distance of $\sqrt{17}$ from the point of intersection of $\mathrm{L}_1$ and $\mathrm{L}_2$, then $(\mathrm{a}+\mathrm{b}+\mathrm{c})^2$ is equal to $\_\_\_\_$ .


**Answer:** 4

<details><summary>Solution</summary>

A pair of lines in 3D have the vector equations :

$$ \begin{array}{|l|l|l|} \hline \boldsymbol{L}_2 & \boldsymbol{L}_3 & (\boldsymbol{t}, s) \\ \hline \overrightarrow{\boldsymbol{r}}=(3+\boldsymbol{t}) \hat{\boldsymbol{i}}+(2 \boldsymbol{t}-1) \hat{\boldsymbol{j}}+(2 \boldsymbol{t}+4) \hat{\boldsymbol{k}} & \overrightarrow{\boldsymbol{r}}=(3+2 \boldsymbol{s}) \hat{\boldsymbol{i}}+(3+2 \boldsymbol{s}) \hat{\boldsymbol{j}}+(2+\boldsymbol{s}) \hat{\boldsymbol{k}} & \in \mathbb{R} \\ \hline \end{array} $$

A third line $\boldsymbol{L}_1$ passes through the origin and is ⟂ to both the lines $\boldsymbol{L}_2$ and $\boldsymbol{L}_3$ defined just above

The point of intersection of $\boldsymbol{L}_1$ and $\boldsymbol{L}_2$ is at a distance $\sqrt{17}$ units from another point with coordinates $(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c})$ and lying on $\boldsymbol{L}_3$ where $a \in Z$

$\begin{aligned} & \mathrm{L}_2: \frac{\mathrm{x}-3}{1}=\frac{\mathrm{y}+1}{2}=\frac{\mathrm{z}-4}{2}=\mathrm{t} \\ & \mathrm{L}_5: \frac{\mathrm{x}-3}{2}=\frac{\mathrm{y}-3}{2}=\frac{\mathrm{z}-2}{1}=\mathrm{s} \\ & \text { vector } \perp \text { to } \mathrm{L}_2 \& \mathrm{~L}_3\end{aligned}$

$\begin{aligned} & \Rightarrow\left|\begin{array}{lll}i & j & k \\ 1 & 2 & 2 \\ 2 & 2 & 1\end{array}\right|=\hat{i}(-2)-\hat{j}(-3)+\hat{k}(-2) \\ & =-2 \hat{i}+3 \hat{j}-2 \hat{k} \\ & =-(2 \hat{i}-3 \hat{j}+2 \hat{k})\end{aligned}$

Now, $\mathrm{L}_1: \frac{\mathrm{x}}{2}=\frac{\mathrm{y}}{-3}=\frac{\mathrm{z}}{2}=\ell$

intersection of $\mathrm{L}_1$ \& $\mathrm{L}_2$

$$ \Rightarrow \mathrm{t}+3=2 \ell, 2 \mathrm{t}-1=-3 \ell, 2 \mathrm{t}+4=2 \ell $$

$$\Rightarrow $$ $t+3=2 t+4$

$$ \begin{aligned} & t=-1 \\ & \Rightarrow P \equiv(2,-3,2) \end{aligned} $$

A point on $\mathrm{L}_3$ is $\mathrm{Q}(2 \mathrm{~s}+3,2 \mathrm{~s}+3, \mathrm{~s}+2)$

$$ \begin{aligned} & \Rightarrow P Q^2=(2 s+1)^2+(2 s+6)^2+s^2=17 \\ & \Rightarrow 9 s^2+28 s+20=0 \\ & \Rightarrow(9 s+10)(s+2)=0 \Rightarrow s=-2 \\ & \therefore Q \equiv(-1,-1,0) \equiv(a, b, c) \Rightarrow(a+b+c)^2=4 \end{aligned} $$

</details>

---

### Q27. (JEE MAIN 2026 · hard)

Let the image of the point $\mathrm{P}(0,-5,0)$ in the line $\frac{x-1}{2}=\frac{y}{1}=\frac{z+1}{-2}$ be the point R and the image of the point $\mathrm{Q}\left(0, \frac{-1}{2}, 0\right)$ in the line $\frac{x-1}{-1}=\frac{y+9}{4}=\frac{z+1}{1}$ be the point S . Then the square of the area of the parallelogram PQRS is $\_\_\_\_$ .


**Answer:** 162

<details><summary>Solution</summary>

Let us find the reflected points $R$ and $S$, and then use vectors to get the area of parallelogram $PQRS$.

1. Reflection of $P(0,-5,0)$ in the line

$ \frac{x-1}{2}=\frac{y}{1}=\frac{z+1}{-2} $

Write the line in parametric form:

$ x=1+2t,\quad y=t,\quad z=-1-2t $

So, a point on the line is

$ A(1,0,-1) $

and its direction vector is

$ \vec d_1=(2,1,-2) $

To reflect point $P$ in the line, first find the foot of perpendicular from $P$ to the line.

Let the foot be

$ M=A+t\vec d_1=(1+2t,\ t,\ -1-2t) $

Since $PM\perp \vec d_1$,

$ (\vec{PM})\cdot \vec d_1=0 $

Now,

$ \vec{PM}=M-P=(1+2t,\ t+5,\ -1-2t) $

So,

$ (1+2t,\,t+5,\,-1-2t)\cdot (2,1,-2)=0 $

$ 2(1+2t)+(t+5)+(-2)(-1-2t)=0 $

$ 2+4t+t+5+2+4t=0 $

$ 9+9t=0 $

$ t=-1 $

Hence,

$ M=(1+2(-1),\ -1,\ -1-2(-1))=(-1,-1,1) $

Since $M$ is the midpoint of $PR$,

$ R=2M-P $

$ R=2(-1,-1,1)-(0,-5,0)=(-2,3,2) $

So,

$ R=(-2,3,2) $

2. Reflection of $Q\left(0,-\frac12,0\right)$ in the line

$ \frac{x-1}{-1}=\frac{y+9}{4}=\frac{z+1}{1} $

Write the line in parametric form:

$ x=1-u,\quad y=-9+4u,\quad z=-1+u $

So, a point on the line is

$ B(1,-9,-1) $

and direction vector is

$ \vec d_2=(-1,4,1) $

Let the foot of perpendicular from $Q$ to this line be

$ N=B+u\vec d_2=(1-u,\ -9+4u,\ -1+u) $

Since $QN\perp \vec d_2$,

$ (\vec{QN})\cdot \vec d_2=0 $

Now,

$ \vec{QN}=N-Q=\left(1-u,\ -9+4u+\frac12,\ -1+u\right) =\left(1-u,\ -\frac{17}{2}+4u,\ -1+u\right) $

So,

$ \left(1-u,\ -\frac{17}{2}+4u,\ -1+u\right)\cdot (-1,4,1)=0 $

$ -(1-u)+4\left(-\frac{17}{2}+4u\right)+(-1+u)=0 $

$ -1+u-34+16u-1+u=0 $

$ 18u-36=0 $

$ u=2 $

Hence,

$ N=(1-2,\ -9+8,\ -1+2)=(-1,-1,1) $

Again, $N$ is the midpoint of $QS$, so

$ S=2N-Q $

$ S=2(-1,-1,1)-\left(0,-\frac12,0\right) =\left(-2,-2+\frac12,2\right) =\left(-2,-\frac32,2\right) $

So,

$ S=\left(-2,-\frac32,2\right) $

3. Check the parallelogram sides

Now,

$ P=(0,-5,0),\quad Q=\left(0,-\frac12,0\right),\quad R=(-2,3,2),\quad S=\left(-2,-\frac32,2\right) $

Take adjacent sides from $P$:

$ \vec{PQ}=Q-P=\left(0,\frac{9}{2},0\right) $

and

$ \vec{PR}=R-P=(-2,8,2) $

Also,

$ \vec{QS}=S-Q=(-2,-1,2) $

which is not equal to $\vec{PR}$, so let us check the correct order of parallelogram.

Observe:

$ \vec{PS}=S-P=\left(-2,\frac72,2\right) $

and

$ \vec{QR}=R-Q=\left(-2,\frac72,2\right) $

Thus, $PS\parallel QR$.

Also,

$ \vec{PQ}=\left(0,\frac92,0\right),\quad \vec{SR}=R-S=\left(0,\frac92,0\right) $

So the correct parallelogram order is $PQR S$, with adjacent sides

$ \vec{PQ}\quad \text{and} \quad \vec{PS} $

Hence area of parallelogram is

$ \left|\vec{PQ}\times \vec{PS}\right| $

4. Compute cross product

$ \vec{PQ}=\left(0,\frac92,0\right),\qquad \vec{PS}=\left(-2,\frac72,2\right) $

$ \vec{PQ}\times \vec{PS} = \begin{vmatrix} \hat i & \hat j & \hat k\\ 0 & \frac92 & 0\\ -2 & \frac72 & 2 \end{vmatrix} $

$ = \hat i\left(\frac92\cdot 2-0\cdot \frac72\right) -\hat j(0\cdot 2-0\cdot (-2)) +\hat k\left(0\cdot \frac72-\frac92\cdot (-2)\right) $

$ =9\hat i+0\hat j+9\hat k $

So,

$ \left|\vec{PQ}\times \vec{PS}\right| =\sqrt{9^2+9^2} =\sqrt{162} =9\sqrt2 $

Therefore, the square of the area is

$ (9\sqrt2)^2=162 $

$ \boxed{162} $

</details>

---

### Q28. (JEE MAIN 2026 · medium)

Let a line L passing through the point $\mathrm{P}(1,1,1)$ be perpendicular to the lines $\frac{x-4}{4}=\frac{y-1}{1}=\frac{z-1}{1}$ and $\frac{x-17}{1}=\frac{y-71}{1}=\frac{z}{0}$. Let the line L intersect the $y z-$ plane at the point Q . Another line parallel to L and passing through the point $\mathrm{S}(1,0,-1)$ intersects the $y z$-plane at the point R . Then the square of the area of the parallelogram PQRS is equal to $\_\_\_\_$ .


**Answer:** 6

<details><summary>Solution</summary>

$$ \begin{aligned} & \text { let } L_1: \frac{x-4}{4}=\frac{y-1}{1}=\frac{z-1}{1}=\lambda_1 \\ & L_2: \frac{x-17}{1}=\frac{y-71}{1}=\frac{z}{0}=\lambda_2 \end{aligned} $$

given that $L$ is passing through $P(1,1,1)$

and perpendicular to $L_1$ and $L_2$.

dr's of $L=$ dr's of $L_1 \times$ dr's of $L_2$

$\begin{aligned} & =\left|\begin{array}{lll}\hat{i} & \hat{j} & \hat{k} \\ 4 & 1 & 1 \\ 1 & 1 & 0\end{array}\right| \\\\ = & \hat{i}(0-1)-\hat{j}(0-1)+\hat{k}(4-1) \\\\ = & -\hat{i}+\hat{j}+3 \hat{k}\end{aligned}$

Equation of line $L: \frac{x-1}{-1}=\frac{y-1}{1}=\frac{z-1}{3}=\lambda$ 

It is given that $L$ intersect $y z$ plane at $Q$ for $Q$ on $y-z$ plane $x=0 $

$\lambda=\frac{0-1}{-1}=1$

$\frac{y-1}{1}=\lambda \Rightarrow y-1=1 \Rightarrow y=2$

$\frac{z-1}{3}=\lambda \Rightarrow \frac{z-1}{3}=1 \Rightarrow z=4$ 

Point $Q$ is $(0,2,4)$

Another line parallel to $L$ let $L^{\prime}$ passing through $S(1,0,-1)$.

The area of parallelogram $P Q R S$

$$ \begin{aligned} = & |\overrightarrow{P Q} \times \overrightarrow{P S}| \\ & \overrightarrow{P Q}=Q-P=(0,2,4)-(1,1,1)=(-1,1,3) \\ & \overrightarrow{P S}=S-P=(1,0,-1)-(1,1,1)=(0,-1,-2) \end{aligned} $$

$=\hat{i}(-2+3)-\hat{j}(2-0)+\hat{k}(1-0)$

$=\hat{i}-2 \hat{j}+\hat{k}$

$$ \text { Area }=|\overrightarrow{P Q} \times \overrightarrow{P S}|=\sqrt{1^2+(-2)^2+(1)^2}=\sqrt{6} $$

Square of area $=6$

</details>

---

### Q29. (JEE MAIN 2026 · medium)

If the image of the point $\mathrm{P}(a, 2, a)$ in the line $\frac{x}{2}=\frac{y+a}{1}=\frac{z}{1}$ is Q and the image 

of Q in the line $\frac{x-2 b}{2}=\frac{y-a}{1}=\frac{z+2 b}{-5}$ is P , then $a+b$ is equal to $\_\_\_\_$ .


**Answer:** 3

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mmao5y0p/424d276c-5fbe-417e-a245-f393c7706927/80da6690-1708-11f1-a55e-8fc0a6e2251b/file-6y3zli1mmao5y0q.png)For line 1 :

$$ \frac{x}{2}=\frac{y+a}{1}=\frac{z}{1}=\lambda $$

general point $M$ on line is $(2 \lambda, \lambda-a, \lambda)$

$$ \begin{aligned} & P \text { is }(a, 2, a) \\ & \overrightarrow{P M}=(2 \lambda-a, \lambda-a-2, \lambda-a) \end{aligned} $$

since $P M$ is perpendicular to line 1 , their dot product is 0

$$ \begin{aligned} & \overrightarrow{P M} \cdot(2,1,1)=0 \\ & 2(2 \lambda-a)+1(\lambda-a-2)+1(\lambda-a)=0 \\ & 6 \lambda-4 a-2=0 \Rightarrow \lambda=\frac{2 a+1}{3} \\ & \text { midpoint } M=\left(\frac{4 a+2}{3}, \frac{1-a}{3}, \frac{2 a+1}{3}\right) \end{aligned} $$

for line 2:

$$ \frac{x-2 b}{2}=\frac{y-a}{1}=\frac{z+2 b}{-5} $$

since $P$ is the image of $Q$, midpoint $M$ lies on line 2

$$ \begin{aligned} & \frac{\frac{4 a+2}{3}-2 b}{2}=\frac{\frac{1-a}{3}-a}{1}=\frac{\frac{2 a+1}{3}+2 b}{-5} \\ & \frac{4 a+2-6 b}{6}=\frac{1-4 a}{3}=\frac{2 a+1+6 b}{-15} \end{aligned} $$

from first two parts:

$$ \begin{aligned} & 4 a+2-6 b=2(1-4 a) \\ & 4 a+2-6 b=2-8 a \Rightarrow 12 a=6 b \Rightarrow b=2 a \end{aligned} $$

from last two parts:

$$ \begin{aligned} & -5(1-4 a)=2 a+1+6 b \\ & -5+20 a=2 a+1+6(2 a) \\ & 20 a-5=14 a+1 \\ & 6 a=6 \Rightarrow a=1 \\ & b=2(1)=2 \\ & a+b=1+2=3 \end{aligned} $$

the value of $a+b$ is 3 .

</details>

---

### Q30. (JEE ADVANCED 2026 · hard)

Let L be the straight line joining the points **P**(1, 2, –1) and **Q**(2, 3, 1). Let **S** be the foot of the perpendicular drawn from the point **R**(4, –1, 5) to the line L. Another line passing through **R** intersects L at a point **T** such that the point **S** divides the line segment **PT** internally in the ratio $|PS| : |ST| = 1 : 2$, where $|PS|$ and $|ST|$ are the lengths of the line segments **PS** and **ST**, respectively.

Then which of the following statements is (are) TRUE?

A. The orthocentre of the triangle **PRT** is $\left(\frac{23}{5}, -4, \frac{31}{5}\right)$
B. The orthocentre of the triangle **PRT** is (4, 3, 5)
C. The area of the triangle **PRT** is $6\sqrt{5}$
D. The area of the triangle **PRT** is $18\sqrt{5}$

**Answer:** A

<details><summary>Solution</summary>

Equation of the line joining points $ P(1, 2, -1) $ and $ Q(2, 3, 1) $ is

$$\frac{x - 1}{1} = \frac{y - 2}{1} = \frac{z + 1}{2} = \lambda$$

![](https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mpbhom9n/1fb871c9-446f-4afb-b3be-d45a45c9cf39/9707f8b0-52e0-11f1-a726-4353228e48da/file-6y3zli1mpbhom9o.png?format=png)

Let the equation of line $ L $ be as above. The point $ S $ is the foot of the perpendicular from $ R(4, -1, 5) $ to line $ L $.

The direction ratio of line $ L $ is $ (1, 1, 2) $.

We use the condition for perpendicularity, which says the dot product of direction ratios of the line and of the line joining $ R $ and $ S $ is zero.

So,

$$ (\lambda - 3)(1) + (\lambda + 3)(1) + (2\lambda - 6)(2) = 0 $$

Simplifying,

$$ \lambda - 3 + \lambda + 3 + 4\lambda - 12 = 0 $$

$$ 6\lambda - 12 = 0 \Rightarrow \lambda = 2 $$

Therefore, coordinates of point $ S $ are $ S(3, 4, 3) $.

![](https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mpbhse9d/5384a906-0b20-433f-b5ad-303812e58c83/0014fa10-52e1-11f1-a726-4353228e48da/file-6y3zli1mpbhse9e.png?format=png)

Now, the point $ S $ divides the line segment $ PT $ internally in the ratio $ 1:2 $.

Using the section formula,

$$ \frac{a + 2}{3} = 3, \quad \frac{b + 4}{3} = 4, \quad \frac{c - 2}{3} = 3 $$

Hence,

$$ a = 7, \ b = 8, \ c = 11 $$

Therefore, $ T(7, 8, 11) $.

![](https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mpbi96er/a1296a34-d0b2-4944-9976-28fc0859fe2b/d2c5f030-52e2-11f1-a726-4353228e48da/file-6y3zli1mpbi96es.png?format=png)

Now, the area of triangle $ PRT $ is given by

$$ \text{Area} = \frac{1}{2} (PT)(RS) $$

Substituting given values,

$$ \text{Area} = \frac{1}{2} \times 6\sqrt{6} \times \sqrt{30} = 18\sqrt{5} $$

Therefore, Option (D) is correct.

![](https://app-content.cdn.examgoal.net/fly/@width/image/6y3zli1mpbics7r/a4cd4e83-cfd9-41a6-963a-4877bb1a7903/370b7e70-52e3-11f1-a726-4353228e48da/file-6y3zli1mpbics7s.png?format=png)

The equation of line $ RS $ is

$$ \frac{x - 4}{1} = \frac{y + 1}{-5} = \frac{z - 5}{2} $$

Let point $ H $ lie on line $ RS $.

The direction ratios of $ PH $ are

$$ \left( \frac{23}{5} - 1, -4 - 2, \frac{31}{5} + 1 \right) = \left( \frac{18}{5}, -6, \frac{36}{5} \right) $$

The direction ratios of $ RT $ are $ (-3, -9, -6) $.

The dot product of $ \overrightarrow{PH} $ and $ \overrightarrow{RT} $ is

$$ \overrightarrow{PH} \cdot \overrightarrow{RT} = -3\left(\frac{18}{5}\right) - 9(-6) - 6\left(\frac{36}{5}\right) $$

$$ = \frac{-54}{5} + 54 - \frac{216}{5} = 0 $$

Since the dot product is zero, the two lines are perpendicular. Hence, point $ H $ is the orthocentre of triangle $ PRT $.

Therefore, Option (A) is correct.

</details>

---

### Q31. (JEE ADVANCED 2026 · hard)

Let **P** be the plane such that it contains the straight line $\frac{x-1}{2}=\frac{y-3}{3}=\frac{z+2}{1}$ and is perpendicular to the plane $x+2y+3z=4$. Let $P_1$ be the plane which passes through the point $(4,2,2)$ and is parallel to **P**.

Then which of the following statements is (are) TRUE?

A. The equation of the plane **P** is $7x - 5y + z = -10$
B. The distance between the planes **P** and $P_1$ is $30$
C. The distance of the plane **P** from the origin is $2\sqrt{3}$
D. The acute angle between the plane **P** and the plane $2x+2y+z=3$ is $\cos^{-1}\left(\frac{1}{3\sqrt{3}}\right)$

**Answer:** A

<details><summary>Solution</summary>

The plane **P** contains the line

$$\mathrm{L}: \frac{\mathrm{x}-1}{2}=\frac{\mathrm{y}-3}{3}=\frac{\mathrm{z}+2}{1}$$

and is also perpendicular to the plane $x + 2y + 3z = 4.$

The direction ratios of line $L$ are $2, 3, 1.$
 The normal vector of the given plane $x + 2y + 3z = 4$ is $1, 2, 3.$

Since plane $P$ is perpendicular to this plane, its normal vector $\vec{n}$ must be perpendicular to $(1, 2, 3)$ and also perpendicular to the line’s direction $(2, 3, 1).$

Thus, $\vec{n}$ is given by the cross product:

$$\vec{n}=\begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 3 & 1 \\ 1 & 2 & 3 \end{vmatrix}$$

On simplifying,

$$\vec{n}=7\hat{i}-5\hat{j}+\hat{k}$$

The line passes through the point $(1, 3, -2)$, and since this point lies on the plane $P$, we use the point-normal form:

$$7(x-1) - 5(y-3) + (z+2) = 0$$

On simplifying,

$$7x - 5y + z + (-7 + 15 + 2) = 0 \Rightarrow 7x - 5y + z = -10$$

Hence, equation of plane $P$ is:

$$7x - 5y + z = -10$$

**Option A is correct.**

Plane $P_1$ is parallel to $P$. Hence it will have the same normal vector, so the general equation is:

$$7x - 5y + z = d$$

Since $P_1$ passes through the point $(4, 2, 2)$, substitute these coordinates:

$$7(4) - 5(2) + 2 = d$$

$$28 - 10 + 2 = d \Rightarrow d = 20$$

Therefore, equation of $P_1$ is

$$7x - 5y + z = 20$$

The distance between two parallel planes $A x + B y + C z + D_1 = 0$ and $A x + B y + C z + D_2 = 0$ is:

$$\frac{|D_1 - D_2|}{\sqrt{A^2 + B^2 + C^2}}$$

Here, $D_1 = -10$, $D_2 = -20$ (taking standard form). So,

$$\text{Distance} = \frac{|-10 - 20|}{\sqrt{7^2 + (-5)^2 + 1^2}} = \frac{30}{\sqrt{75}}$$

**Option B is incorrect.**

The formula for the perpendicular distance from point $(x_1, y_1, z_1)$ to plane $A x + B y + C z + D = 0$ is:

$$\frac{|A x_1 + B y_1 + C z_1 + D|}{\sqrt{A^2 + B^2 + C^2}}$$

For origin $(0, 0, 0)$:

$$\text{Distance} = \frac{|0 + 0 + 0 - 10|}{\sqrt{75}} = \frac{10}{\sqrt{75}} = \frac{2}{\sqrt{3}} = \frac{2\sqrt{3}}{3}$$

**Option C is incorrect.**

**Acute angle between planes P and $2x + 2y + z = 3$**

Let the normal vectors be:

$\vec{n}_1 = (7, -5, 1)$ and $\vec{n}_2 = (2, 2, 1)$.

The cosine of the angle between two planes is given by:

$$\cos\theta = \frac{|\vec{n}_1 \cdot \vec{n}_2|}{|\vec{n}_1| |\vec{n}_2|}$$

Substitute the values:

$$\cos\theta = \frac{|7(2) + (-5)(2) + 1(1)|}{\sqrt{75} \times 3} = \frac{1}{3\sqrt{3}}$$

Hence,

$$\theta = \cos^{-1}\left(\frac{1}{3\sqrt{3}}\right)$$

**Option D is correct.**

</details>

---

### Q32. (JEE MAIN 2025 · medium)

Let the values of $\lambda$ for which the shortest distance between the lines $\frac{x-1}{2} = \frac{y-2}{3} = \frac{z-3}{4}$ 

and $\frac{x-\lambda}{3} = \frac{y-4}{4} = \frac{z-5}{5}$ is $\frac{1}{\sqrt{6}}$ be $\lambda_1$ and $\lambda_2$. Then the radius of the circle passing through the 
points $(0, 0), (\lambda_1, \lambda_2)$ and $(\lambda_2, \lambda_1)$ is

A. $3$
B. $\frac{5\sqrt{2}}{3}$
C. $\frac{\sqrt{2}}{3}$
D. $4$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \overrightarrow{\mathrm{p}}=2 \hat{\mathrm{i}}+3 \hat{\mathrm{j}}+4 \hat{\mathrm{k}}, \overrightarrow{\mathrm{q}}=3 \hat{\mathrm{i}}+4 \hat{\mathrm{j}}+5 \hat{\mathrm{k}} \\
& \Rightarrow \overrightarrow{\mathrm{p}} \times \overrightarrow{\mathrm{q}}=\left|\begin{array}{ccc}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
2 & 3 & 4 \\
3 & 4 & 5
\end{array}\right|=-\hat{\mathrm{i}}+2 \hat{\mathrm{j}}-\hat{\mathrm{k}} \\
& \mathrm{~A} \equiv(1,2,3) \mathrm{B} \equiv(\lambda, 4,5) \\
& \text { Shortest Distance }=\left|\frac{\overrightarrow{\mathrm{AB}} \cdot(\overrightarrow{\mathrm{P}} \times \overrightarrow{\mathrm{q}})}{|\overrightarrow{\mathrm{p}} \times \overrightarrow{\mathrm{q}}|}\right| \\
& \frac{1}{\sqrt{6}}=\left|\frac{(\lambda-1) \hat{\mathrm{i}}+2 \hat{\mathrm{j}}+2 \hat{\mathrm{k}}) \cdot(-\hat{\mathrm{i}}+2 \hat{\mathrm{j}}-\hat{\mathrm{k}})}{\sqrt{6}}\right| \\
& \Rightarrow|-\lambda+1+4-2|=1 \Rightarrow|\lambda-3|=1 \\
& \Rightarrow \lambda=3 \pm 1=4,2
\end{aligned}\\
&\text { Radius of circle passing through points }\\
&\begin{aligned}
& (0,0),(4,2) \&(2,4) \\
& =\frac{a b c}{4 \Delta}=\frac{\sqrt{20} \times \sqrt{20} \times \sqrt{8}}{4 \times \frac{1}{2}\left|\begin{array}{lll}
1 & 1 & 1 \\
0 & 4 & 2 \\
0 & 2 & 4
\end{array}\right|}=\frac{20 \times 2 \sqrt{2}}{2 \times 12} \\
& =\frac{5 \sqrt{2}}{3}
\end{aligned}
\end{aligned}$$

</details>

---

### Q33. (JEE MAIN 2025 · medium)

If the equation of the line passing through the point $ \left( 0, -\frac{1}{2}, 0 \right) $ and perpendicular to the lines $ \vec{r} = \lambda \left( \hat{i} + a\hat{j} + b\hat{k} \right) $ and $ \vec{r} = \left( \hat{i} - \hat{j} - 6\hat{k} \right) + \mu \left( -b \hat{i} + a\hat{j} + 5\hat{k} \right) $ is $ \frac{x-1}{-2} = \frac{y+4}{d} = \frac{z-c}{-4} $, then $ a+b+c+d $ is equal to :

A. 13
B. 14
C. 12
D. 10

**Answer:** B

<details><summary>Solution</summary>

The line we need to find should be orthogonal to two given lines, meaning it will be parallel to the cross product of their direction vectors: 

$ (\hat{i} + a \hat{j} + b \hat{k}) \times (-b \hat{i} + a \hat{j} + 5 \hat{k}) $

Calculating the cross product results in the vector:

$ \hat{i}(5a - ab) - \hat{j}(b^2 + 5) + \hat{k}(a + ab) $

This shows that the direction ratios of the required line are proportional to:

$ \alpha(5a - ab), - (b^2 + 5), (a + ab) $

Since the line is also expressed as $ \frac{x-1}{-2} = \frac{y+4}{d} = \frac{z-c}{-4} $, the direction ratios based on this equation are:

$ \alpha(-2), d, -4 $

Thus, we have the equation:

$ \frac{5a - ab}{-2} = \frac{- (b^2 + 5)}{d} = \frac{a + ab}{-4} $

The point $\left(0, -\frac{1}{2}, 0 \right)$ lies on the line, which implies:

$ \frac{0-1}{-2} = \frac{-\frac{1}{2} + 4}{d} = \frac{0-c}{-4} $

Simplifying these gives $ d = 7 $ and $ c = 2 $.

Substitute into the main equation:

$ \frac{5a - ab}{-2} = \frac{a + ab}{-4} $

$ \frac{-b^2 - 5}{7} = \frac{a + ab}{-4} $

Solving these yields:

$  \begin{array}{c|c} -20a + 4ab = -2a - 2ab & 4b^2 + 20 = 70 + 7ab \\ 18a = 6ab & 36 + 20 = 70 + 21a \\ b = 3 & 56 = 28a \Rightarrow a = 2 \end{array}  $

Substituting these into the variables, we find:

$ a + b + c + d = 2 + 3 + 2 + 7 = 14 $

</details>

---

### Q34. (JEE MAIN 2025 · medium)

Consider the lines **L_{1}**: x - 1 = y - 2 = z and **L_{2}**: x - 2 = y = z - 1. Let the feet of the perpendiculars from the point P(5, 1, -3) on the lines **L_{1}** and **L_{2}** be Q and R respectively. If the area of the triangle PQR is A, then 4A^{2} is equal to :

A. 151
B. 147
C. 139
D. 143

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{L}_1: \frac{\mathrm{x}-1}{1}=\frac{\mathrm{y}-2}{1}=\frac{\mathrm{z}-0}{2} \\
& \text { Let } \mathrm{Q}(\lambda+1, \lambda+2, \lambda) \\
& \overrightarrow{\mathrm{PQ}}=(\lambda-4, \lambda-1, \lambda+3) \\
& \overrightarrow{\mathrm{PQ}} \cdot \overrightarrow{\mathrm{~m}}=0
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9jingpq/c76e21bc-ff7e-44f1-8f9a-450b6f54f0c9/2f31b7e0-1a87-11f0-b2bf-61e6e294e88a/file-jaoe38c1m9jingpr.png)

$$\begin{aligned}
&\begin{aligned}
& \Rightarrow \lambda-4+\lambda+1, \lambda+3=0 \\
& \Rightarrow 3 \lambda=0 \\
& \Rightarrow \lambda=0 \\
& \Rightarrow \mathrm{Q}(1,2,0) \\
& \mathrm{L}_2: \frac{\mathrm{x}-2}{1}=\frac{\mathrm{y}-0}{1}=\frac{\mathrm{z}-1}{2}
\end{aligned}\\
&\text { Let } \mathrm{R}(\mu+2, \mu, \mu+1) \overrightarrow{\mathrm{PR}}=(\mu-3, \mu-1, \mu+4)\\
&\overrightarrow{\mathrm{PR}} \cdot \overrightarrow{\mathrm{n}}=0\\
&\mu-3+\mu-1+\mu+4=0\\
&\neq \mu=0\\
&\mathrm{R}(2,0,1)
\end{aligned}$$

$$\begin{aligned}
& \text { Area of } \triangle \mathrm{PQR}(\mathrm{~A})=\frac{1}{2}|\overrightarrow{\mathrm{PQ}} \times \overrightarrow{\mathrm{PR}}| \\
& \mathrm{A}=\frac{1}{2}|(-4 \hat{\mathrm{i}}+\hat{\mathrm{j}}+3 \hat{\mathrm{k}}) \times(-3 \hat{\mathrm{i}}+\hat{\mathrm{j}}+4 \hat{\mathrm{k}})| \\
& \mathrm{A}=\frac{1}{2}|7(\hat{\mathrm{i}}+\hat{\mathrm{j}}+\hat{\mathrm{k}})| \\
& \left|\begin{array}{lrr}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
-4 & 1 & 3 \\
-3 & -1 & 4
\end{array}\right| \\
& =7 \hat{\mathrm{i}}+7 \hat{\mathrm{j}}+7 \hat{\mathrm{k}} \\
& 4 \mathrm{~A}^2=49 \times 3=147
\end{aligned}$$

</details>

---

### Q35. (JEE MAIN 2025 · medium)

Let the line L pass through $(1,1,1)$ and intersect the lines $\frac{x-1}{2}=\frac{y+1}{3}=\frac{z-1}{4}$ and $\frac{x-3}{1}=\frac{y-4}{2}=\frac{z}{1}$. Then, which of the following points lies on the line $L$ ?

A. $(7,15,13)$
B. $(4,22,7)$
C. $(10,-29,-50)$
D. $(5,4,3)$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9l4sxxq/8c9a95a7-c026-4c4b-9fde-abc544516fc2/99121db0-1b6a-11f0-bbff-0f04539847fe/file-jaoe38c1m9l4sxzf.png)

$$\begin{aligned}
& L: \frac{x-1}{a}=\frac{y-1}{b}=\frac{z-1}{c} \\
& L_1: \frac{x-1}{2}=\frac{y+1}{3}=\frac{z-1}{4}=\lambda \text { (say) }
\end{aligned}$$

Any point on $L_1$ be $A(2 \lambda+1,3 \lambda+1,4 \lambda+1)$

$$L_2: \frac{x-3}{1}=\frac{y-4}{2}=\frac{z}{1}=\mu \text { (say) }$$

Any point on $L_2$ be $B(\mu+3,2 \mu-4, \mu)$

$D$ of $L$ be : $<2 \lambda, 3 \lambda-2,4 \lambda>$ or $<\mu+2,2 \mu+3$, $\mu-1>$

Now $\frac{2 \lambda}{\mu+2}=\frac{3 \lambda-7}{2 \mu+3}=\frac{4 \lambda}{\mu-1}$

$$\begin{aligned}
&\begin{aligned}
& \Rightarrow \lambda=\frac{-6}{5} \quad \mu=-5 \\
& \therefore< a, b, c >\equiv\langle-3,-7,-6 >\text { or }<3,7,6> \\
& \therefore \quad L: \frac{x-1}{3}=\frac{y-1}{7}=\frac{z-1}{6}
\end{aligned}\\
&(7,15,13) \text { lies on the line. }
\end{aligned}$$

</details>

---

### Q36. (JEE MAIN 2025 · medium)

If the shortest distance between the lines $\frac{x-1}{2}=\frac{y-2}{3}=\frac{z-3}{4}$ and $\frac{x}{1}=\frac{y}{\alpha}=\frac{z-5}{1}$ is $\frac{5}{\sqrt{6}}$, then the sum of all possible values of $\alpha$ is

A. $\frac{3}{2}$
B. $3$
C. $-3$
D. $-\frac{3}{2}$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& d=\left|\frac{(\vec{a}-\vec{b}) \cdot \vec{p}_1 \times \vec{p}_2}{\left|\vec{p}_1 \times \vec{p}_2\right|}\right|=\frac{5}{\sqrt{6}} \\
& \vec{a}-\vec{b}=\hat{i}+2 \hat{j}-2 \hat{k} \\
& \overrightarrow{p_1} \times \overrightarrow{p_2}=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
2 & 3 & 4 \\
1 & \alpha & 1
\end{array}\right| \\
& \quad=\hat{i}(3-4 \alpha)-\hat{j}(-2)+\hat{k}(2 \alpha-3) \\
& (\vec{a}-\vec{b}) \cdot\left|\overrightarrow{p_1} \times \overrightarrow{p_2}\right|=3-4 \alpha+4-4 \alpha+6 \\
& =13-8 \alpha
\end{aligned}$$

$$\begin{aligned}
& \left|\frac{13-8 \alpha}{\sqrt{(3-4 \alpha)^2+4+(2 \alpha-3)^2}}\right|=\frac{5}{\sqrt{6}} \\
& \left|\frac{13-8 \alpha}{\sqrt{20 \alpha^2-36 \alpha+22}}\right|=\frac{5}{\sqrt{6}} \\
& =6(13-8 \alpha)^2=25\left(20 \alpha^2-36 \alpha+22\right) \\
& =116 \alpha^2+348 \alpha-464=0 \\
& \text { Sum of roots }=-3
\end{aligned}$$

</details>

---

### Q37. (JEE MAIN 2025 · medium)

Let A be the point of intersection of the lines $\mathrm{L}_1: \frac{x-7}{1}=\frac{y-5}{0}=\frac{z-3}{-1}$ and $\mathrm{L}_2: \frac{x-1}{3}=\frac{y+3}{4}=\frac{z+7}{5}$. Let B and C be the points on the lines $\mathrm{L}_1$ and $\mathrm{L}_2$ respectively such that $A B=A C=\sqrt{15}$. Then the square of the area of the triangle $A B C$ is :

A. 63
B. 57
C. 60
D. 54

**Answer:** D

<details><summary>Solution</summary>

$L_1: \frac{x-7}{1}=\frac{y-5}{0}=\frac{z-3}{-1} ; L_2: \frac{x-1}{3}=\frac{y+3}{4}=\frac{z+7}{5}$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9rtqr4o/dc52769b-cede-4a37-a379-1be6d4cc985d/d4487580-1f18-11f0-9588-0d31893f02ea/file-jaoe38c1m9rtqr4p.png)

$$\begin{aligned}
& \cos \theta=\left|\frac{3+0-5}{\sqrt{2} \times \sqrt{50}}\right| \\
& =\frac{2}{10}=\frac{1}{5} \\
& \therefore \sin \theta=\frac{2 \sqrt{6}}{5} \\
& \text { Area }=\frac{1}{2} a b \sin \theta \\
& =\frac{1}{2} \times \sqrt{15} \times \sqrt{15} \times \frac{2 \sqrt{6}}{5} \\
& =3 \sqrt{6} \\
& (\text { Area })^2=9 \times 6=54
\end{aligned}$$

</details>

---

### Q38. (JEE MAIN 2025 · medium)

Let the values of p , for which the shortest distance between the lines $\frac{x+1}{3}=\frac{y}{4}=\frac{z}{5}$ and $\overrightarrow{\mathrm{r}}=(\mathrm{p} \hat{i}+2 \hat{j}+\hat{k})+\lambda(2 \hat{i}+3 \hat{j}+4 \hat{k})$ is $\frac{1}{\sqrt{6}}$, be $\mathrm{a}, \mathrm{b},(\mathrm{a}<\mathrm{b})$. Then the length of the latus rectum of the ellipse $\frac{x^2}{\mathrm{a}^2}+\frac{y^2}{\mathrm{~b}^2}=1$ is :

A. $\frac{3}{2}$
B. 9
C. 18
D. $\frac{2}{3}$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{x+1}{3}=\frac{y}{4}=\frac{z}{5} ;(p \hat{i}+2 \hat{j}+\hat{k})+\lambda(2 \hat{i}+3 \hat{j}+4 \hat{k}) \\
& d=\left|\frac{(\vec{a}-\vec{b}) \cdot\left(\vec{p}_1 \times \vec{p}_2\right)}{\left|\vec{p}_1 \times \vec{p}_2\right|}\right|=\frac{1}{\sqrt{6}} \\
& \vec{a}-\vec{b}=(p+1) \hat{i}+2 \hat{j}+\hat{k} \\
& \vec{p}_1 \times \vec{p}_2=\left|\begin{array}{lll}
\hat{i} & \hat{j} & \hat{k} \\
3 & 4 & 5 \\
2 & 3 & 4
\end{array}\right|=\hat{i}-2 \hat{j}+\hat{k} \\
& \frac{1}{\sqrt{6}}=\left|\frac{(p+1)-4+1}{\sqrt{6}}\right| \\
& =|p-2|=1 \Rightarrow p=3,1 \\
& a=1, b=3 \\
& \frac{x^2}{1}+\frac{y^2}{9}=1
\end{aligned}$$

Length of $L R=\frac{2 a^2}{b}=\frac{2}{3}$

</details>

---

### Q39. (JEE MAIN 2025 · medium)

Let the shortest distance between the lines $\frac{x-3}{3}=\frac{y-\alpha}{-1}=\frac{z-3}{1}$ and $\frac{x+3}{-3}=\frac{y+7}{2}=\frac{z-\beta}{4}$ be $3 \sqrt{30}$. Then the positive value of $5 \alpha+\beta$ is

A. 42
B. 40
C. 48
D. 46

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& L_1: \frac{x-3}{3}=\frac{y-\alpha}{-1}=\frac{z-3}{1} \\
& L_2: \frac{x+3}{-3}=\frac{y+7}{2}=\frac{z-\beta}{4}
\end{aligned}$$

$$\begin{aligned}
& a_1:(3, \alpha, 3) \quad a^2=(-3,-7, \beta) \\
& \vec{b}_1=3 \hat{i}-\hat{j}+\hat{k} \quad \vec{b}_2=-3 \hat{i}+2 \hat{j}+4 \hat{k}
\end{aligned}$$

$d=\frac{\left|\left(\vec{a}_2-\vec{a}_1\right) \cdot\left(\vec{b}_1 \times \vec{b}_2\right)\right|}{\left|\vec{b}_1 \times \vec{b}_2\right|}=3 \sqrt{30}$

$=\frac{\left|\begin{array}{ccc}6 & \alpha+7 & 3-\beta \\ 3 & -1 & 1 \\ -3 & 2 & 4\end{array}\right|}{\sqrt{6^2+15^2+3^2}}=3 \sqrt{30}$

$$\begin{aligned}
\Rightarrow & |-15 \alpha-3 \beta-132|=270 \\
& |5 \alpha+\beta+44|=90 \\
\Rightarrow & 5 \alpha+\beta=90-44=46
\end{aligned}$$

</details>

---

### Q40. (JEE MAIN 2025 · medium)

Let $A$ and $B$ be two distinct points on the line $L: \frac{x-6}{3}=\frac{y-7}{2}=\frac{z-7}{-2}$. Both $A$ and $B$ are at a distance $2 \sqrt{17}$ from the foot of perpendicular drawn from the point $(1,2,3)$ on the line $L$. If $O$ is the origin, then $\overrightarrow{O A} \cdot \overrightarrow{O B}$ is equal to

A. 49
B. 21
C. 47
D. 62

**Answer:** C

<details><summary>Solution</summary>

$$L: \frac{x-6}{3}=\frac{y-7}{2}=\frac{z-7}{-2}$$

Point $A(3 \lambda+6,2 \lambda+7,7-2 \lambda)$

$$B(3 \mu+6,2 \mu+7,7-2 \mu)$$

Let $P(3 k+6,2 k+7,7-2 k)$ be foot of perpendicular from $P^{\prime}(1,2,3)$

$$\begin{aligned}
& \therefore \quad P P^{\prime}\langle 3,2,-2\rangle=0 \\
& 3(3 k+5)+(2 k+5) 2+(4-2 k)(-2)=0 \\
& 9 k+15+4 k+10-8+4 k=0 \\
& 17 k+17=0 \\
& \Rightarrow k=-1 \qquad \therefore \quad P(3,5,9)\\
& |\overrightarrow{A P}|=2 \sqrt{17}
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow(3 \lambda+3)^2+(2 \lambda+2)^2+(-2-2 \lambda)^2=17 \times 4 \\
& =17(\lambda+1)^2=17 \times 4 \\
& \Rightarrow \lambda+1= \pm 2 \Rightarrow \lambda=1 \text { or } \lambda=-3 \\
& \therefore A(9,9,5), B(-3,1,13) \\
& \overrightarrow{O A} \cdot \overrightarrow{O B}=(9 \hat{i}+9 \hat{j}+5 \hat{k}) \cdot(-3 \hat{i}+\hat{j}+13 \hat{k}) \\
& =-27+9+65=47
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2025 · medium)

Each of the angles $\beta$ and $\gamma$ that a given line makes with the positive $y$ - and $z$-axes, respectively, is half of the angle that this line makes with the positive $x$-axes. Then the sum of all possible values of the angle $\beta$ is

A. $\frac{\pi}{2}$
B. $\pi$
C. $\frac{3 \pi}{4}$
D. $\frac{3 \pi}{2}$

**Answer:** C

<details><summary>Solution</summary>

Given:

Each of the angles $\beta$ and $\gamma$ is half of the angle that the line makes with the positive $x$-axis, i.e., $\beta = \gamma = \frac{\alpha}{2}$.

The equation for the direction cosines of angles a line makes with the coordinate axes is given by:

$ \cos^2 \alpha + \cos^2 \beta + \cos^2 \gamma = 1 $

Since $\beta = \gamma$, we substitute to get:

$ \cos^2 \alpha + 2 \cos^2 \beta = 1 $

Substitute $\cos \beta = \cos \gamma$:

$ \cos \alpha = 2 \cos^2 \beta - 1 $

Replacing back into the equation:

$ (2 \cos^2 \beta - 1)^2 + 2 \cos^2 \beta = 1 $

Simplify:

$ (2 \cos^2 \beta - 1)(2 \cos^2 \beta + 1) = 0 $

Solving for $\cos^2 \beta$, we have:

$ 2 \cos^2 \beta - 1 = 0 \quad \text{or} \quad 2 \cos^2 \beta + 1 = 0 $

The latter gives no real solutions, thus:

$ \cos^2 \beta = \frac{1}{2} $

Therefore, $\beta = \frac{\pi}{4}$ or $\beta = \frac{\pi}{2}$.

Thus, the sum of all possible values of $\beta$ is:

$ \frac{\pi}{4} + \frac{\pi}{2} = \frac{3\pi}{4} $

</details>

---

### Q42. (JEE MAIN 2025 · medium)

The distance of the point $(7,10,11)$ from the line $\frac{x-4}{1}=\frac{y-4}{0}=\frac{z-2}{3}$ along the line $\frac{x-9}{2}=\frac{y-13}{3}=\frac{z-17}{6}$ is

A. 16
B. 12
C. 18
D. 14

**Answer:** D

<details><summary>Solution</summary>

Equation of line passing through $P(7,10,11)$ along the line $\frac{x-9}{2}=\frac{y-13}{3}=\frac{z-17}{6}$ is

$$\frac{x-7}{2}=\frac{y-10}{3}=\frac{z-11}{6}=\lambda$$

Let the point on the line is

$$Q(2 \lambda+7,3 \lambda+10,6 \lambda+11)$$

$Q$ lies on line $\frac{x-4}{1}=\frac{y-4}{0}=\frac{z-2}{3}$

$$\begin{aligned}
& 3 \lambda+10=4 \Rightarrow \lambda=-2 \\
& \therefore \quad Q(3,4,-1) \\
& P Q=\sqrt{16+36+144}=14
\end{aligned}$$

</details>

---

### Q43. (JEE MAIN 2025 · medium)

Let a line passing through the point $(4,1,0)$ intersect the line $\mathrm{L}_1: \frac{x-1}{2}=\frac{y-2}{3}=\frac{z-3}{4}$ at the point $A(\alpha, \beta, \gamma)$ and the line $\mathrm{L}_2: x-6=y=-z+4$ at the point $B(a, b, c)$. Then $\left|\begin{array}{lll}1 & 0 & 1 \\ \alpha & \beta & \gamma \\ a & b & c\end{array}\right|$ is equal to

A. 16
B. 6
C. 8
D. 12

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9zocx6b/efe58957-d010-433b-9908-dff651c72b9c/0b2cdb40-236a-11f0-b5f7-cfeab3fea8ed/file-jaoe38c1m9zocx6c.png)

$$\begin{aligned}
& A=(\alpha, \beta, 4)=(2 \lambda+1,3 \lambda+2,4 \lambda+3) \\
& \text { and } B=(a, b, c)=(\mu+6, \mu,-\mu+4) \\
& \because \frac{\mu+2}{2 \lambda-3}=\frac{\mu-1}{3 \lambda+1}=\frac{-\mu+4}{4 \lambda+3} \\
& \therefore \quad \lambda \mu+8 \lambda+4 \mu=1  \quad \ldots(1)\\
& \text { and } 7 \lambda \mu-16 \lambda+4 \mu=7 \quad \ldots(2)
\end{aligned}$$

from equation (1) and (2)

$$\lambda=-1 \text { and } \mu=3$$

Or $\lambda=-\frac{1}{3}$ and $\mu=1$

By taking, $\lambda=-1$ and $\mu=3$, we get

$$\begin{aligned}
& \therefore \quad A(\alpha, \beta, 4)=(-1,-1,-1) \\
& \text { and } B(a, b, c)=(9,3,1)
\end{aligned}$$

$$\therefore\left|\begin{array}{ccc}
1 & 0 & 1 \\
-1 & -1 & -1 \\
9 & 3 & 1
\end{array}\right|=8$$

</details>

---

### Q44. (JEE MAIN 2025 · hard)

Line $L_1$ passes through the point $(1,2,3)$ and is parallel to $z$-axis. Line $L_2$ passes through the point $(\lambda, 5,6)$ and is parallel to $y$-axis. Let for $\lambda=\lambda_1, \lambda_2, \lambda_2<\lambda_1$, the shortest distance between the two lines be 3 . Then the square of the distance of the point $\left(\lambda_1, \lambda_2, 7\right)$ from the line $L_1$ is

A. 25
B. 32
C. 40
D. 37

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9zq7nzz/9775e7a0-f58d-4245-9c5a-44fcebe2c3fa/4b4c8cf0-2371-11f0-be72-d7d0880a3028/file-jaoe38c1m9zq7o00.png)

$$\begin{aligned}
& 3=\frac{|[(\lambda-1) \hat{i}+3 \hat{j}+3 \hat{k}] .(\hat{k} \times \hat{j})|}{|\hat{k} \times \hat{j}|}=|\lambda-1|=3 \\
& \Rightarrow \lambda=4 \text { or }-2, \lambda_2<\lambda_1 \Rightarrow \lambda_2=-2 \\
& \lambda_1=4
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9zq8udd/ec887931-577f-4c6e-9dc0-31ab9306fbeb/6c07c310-2371-11f0-be72-d7d0880a3028/file-jaoe38c1m9zq8ude.png)

$$\begin{aligned}
& (3,-4,4-k) \perp \hat{k} \\
& 4-k=0 \Rightarrow k=4 \\
& \Rightarrow \text { Distance between }(4,-2,7) \&(1,2,7) \\
& \Rightarrow \sqrt{3^2+4^2}=5
\end{aligned}$$

</details>

---

### Q45. (JEE MAIN 2025 · medium)

If the image of the point $\mathrm{P}(1,0,3)$ in the line joining the points $\mathrm{A}(4,7,1)$ and $\mathrm{B}(3,5,3)$ is $Q(\alpha, \beta, \gamma)$, then $\alpha+\beta+\gamma$ is equal to :

A. $\frac{46}{3}$
B. 18
C. 13
D. $\frac{47}{3}$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mafda6gm/7b7e6f1a-0082-4b92-af9a-a74a798fa332/44e3fd60-2c0b-11f0-bf88-ff84dceebac9/file-jaoe38c1mafda6gn.png)

Let $X$ be mid point of $P$ and $Q$, which would be also feet of perpendicular.

Let $X$ divides $A$ and $B$ in $\lambda: 1, \lambda \neq-1$

$$\begin{aligned}
&X=\left(\frac{3 \lambda+4}{\lambda+1}, \frac{5 \lambda+7}{\lambda+1}, \frac{3 \lambda+1}{\lambda+1}\right)\\
&\text { Now } P X \perp A B \Rightarrow \overrightarrow{P X} \cdot \overrightarrow{A B}=0\\
&\begin{aligned}
&\left(\frac{3 \lambda+4}{\lambda+1}-1\right) \cdot(4-3)+\left(\frac{5 \lambda+7}{\lambda+1}-0\right)(7-5) \\
&+\left(\frac{3 \lambda+1}{\lambda+1}-3\right) \cdot(1-3)=0
\end{aligned}
\end{aligned}$$

$$\begin{aligned}
&\begin{aligned}
& \frac{2 \lambda+3}{\lambda+1}+\frac{10 \lambda+14}{\lambda+1}+\frac{4}{\lambda+1}=0 \\
& \Rightarrow \frac{12 \lambda+21}{\lambda+1}=0 \Rightarrow \lambda=\frac{-7}{4} \\
& X=\left(\frac{5}{3}, \frac{7}{3}, \frac{17}{3}\right)
\end{aligned}\\
&X \text { is mid point of } P Q\\
&\begin{aligned}
& Q \equiv\left(2 \cdot \frac{5}{3}-1,2 \cdot \frac{7}{3}-0,2 \cdot \frac{17}{3}-3\right) \equiv(\alpha, \beta, \gamma) \\
& \Rightarrow \quad \alpha+\beta+\gamma=\frac{2(5+7+17)}{3}-4=\frac{58}{3}-4=\frac{46}{3}
\end{aligned}
\end{aligned}$$

</details>

---

### Q46. (JEE MAIN 2025 · medium)

The line $\mathrm{L}_1$ is parallel to the vector $\overrightarrow{\mathrm{a}}=-3 \hat{i}+2 \hat{j}+4 \hat{k}$ and passes through the point $(7,6,2)$ and the line $\mathrm{L}_2$ is parallel to the vector $\overrightarrow{\mathrm{b}}=2 \hat{i}+\hat{j}+3 \hat{k}$ and passes through the point $(5,3,4)$. The shortest distance between the lines $L_1$ and $L_2$ is :

A. $\frac{23}{\sqrt{38}}$
B. $\frac{21}{\sqrt{38}}$
C. $\frac{23}{\sqrt{57}}$
D. $\frac{21}{\sqrt{57}}$

**Answer:** A

<details><summary>Solution</summary>

The line $ L_1 $ is parallel to the vector $ \overrightarrow{\mathrm{a}} = -3 \hat{i} + 2 \hat{j} + 4 \hat{k} $ and passes through the point $ (7, 6, 2) $. The line $ L_2 $ is parallel to the vector $ \overrightarrow{\mathrm{b}} = 2 \hat{i} + \hat{j} + 3 \hat{k} $ and passes through the point $ (5, 3, 4) $.

**Equations of the Lines:**

Equation of $ L_1 $: 

$   \mathbf{r} = 7 \hat{i} + 6 \hat{j} + 2 \hat{k} + \lambda(-3 \hat{i} + 2 \hat{j} + 4 \hat{k})   $

Equation of $ L_2 $: 

$   \mathbf{r} = 5 \hat{i} + 3 \hat{j} + 4 \hat{k} + \mu(2 \hat{i} + \hat{j} + 3 \hat{k})   $

**Shortest Distance Between $ L_1 $ and $ L_2 $:**

The formula for the shortest distance between two skew lines is given by:

$ \text{Distance} = \left|\frac{\left(\vec{a}_2 - \vec{a}_1\right) \cdot \left(\vec{b}_1 \times \vec{b}_2\right)}{\left|\vec{b}_1 \times \vec{b}_2\right|}\right| $

**Calculations:**

Vector between the points:

$    \vec{a}_2 - \vec{a}_1 = (5 \hat{i} + 3 \hat{j} + 4 \hat{k}) - (7 \hat{i} + 6 \hat{j} + 2 \hat{k}) = -2 \hat{i} - 3 \hat{j} + 2 \hat{k}    $

Cross product of direction vectors:

$    \vec{b}_1 = -3 \hat{i} + 2 \hat{j} + 4 \hat{k}, \quad \vec{b}_2 = 2 \hat{i} + \hat{j} + 3 \hat{k}    $

$    \vec{b}_1 \times \vec{b}_2 = \begin{vmatrix}    \hat{i} & \hat{j} & \hat{k} \\    -3 & 2 & 4 \\    2 & 1 & 3    \end{vmatrix} = 2 \hat{i} + 17 \hat{j} - 7 \hat{k}    $

Magnitude of the cross product:

$    \left|\vec{b}_1 \times \vec{b}_2\right| = \sqrt{2^2 + 17^2 + (-7)^2} = \sqrt{342}    $

Dot product:

$    \left(\vec{a}_2 - \vec{a}_1\right) \cdot \left(\vec{b}_1 \times \vec{b}_2\right) = (-2 \hat{i} - 3 \hat{j} + 2 \hat{k}) \cdot (2 \hat{i} + 17 \hat{j} - 7 \hat{k})    $

$    = (-2)(2) + (-3)(17) + (2)(-7) = -4 - 51 - 14 = -69    $

**Shortest Distance:**

$ \text{Distance} = \left|\frac{-69}{\sqrt{342}}\right| = \frac{23}{\sqrt{38}} $

</details>

---

### Q47. (JEE MAIN 2025 · medium)

Let the vertices Q and R of the triangle PQR lie on the line $\frac{x+3}{5}=\frac{y-1}{2}=\frac{z+4}{3}, \mathrm{QR}=5$ and the coordinates of the point $P$ be $(0,2,3)$. If the area of the triangle $P Q R$ is $\frac{m}{n}$ then :

A. $2 \mathrm{~m}-5 \sqrt{21} \mathrm{n}=0$
B. $\mathrm{m}-5 \sqrt{21} \mathrm{n}=0$
C. $5 \mathrm{~m}-21 \sqrt{2} \mathrm{n}=0$
D. $5 \mathrm{~m}-2 \sqrt{21} \mathrm{n}=0$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mahra0g1/83b3d710-9d36-4f4a-bbfd-4ba7934c377a/9159a310-2d5b-11f0-ba89-416c860861c7/file-jaoe38c1mahra0g2.png)

$$\begin{aligned}
& H:(5 \lambda-3,2 \lambda+1,3 \lambda-4) \\
& <\mathrm{DR} \text { of } \mathrm{PH}> \\
& <5 \lambda-3,2 \lambda-1,3 \lambda-7> \\
& \overrightarrow{P H} \cdot \overrightarrow{Q R}=0 \\
& \Rightarrow(5 \lambda-3) 5+(2 \lambda-1) 2+(3 \lambda-7) 3=0 \\
& \Rightarrow 25 \lambda-15+4 \lambda-2+9 \lambda-21=0 \\
& \Rightarrow 38 \lambda=38 \\
& \Rightarrow \lambda=1 \\
& \therefore \quad H(2,3,-1) \\
& P H=\sqrt{4+1+16}=\sqrt{21} \\
& \therefore \quad \text { Area }=\frac{1}{2} \times P H \text { QR } \\
& \quad=\frac{1}{2} \times \sqrt{21} \times 5=\frac{5 \sqrt{21}}{2}=\frac{m}{n} \\
& 2 m-5 \sqrt{21} n=0
\end{aligned}$$

</details>

---

### Q48. (JEE MAIN 2025 · medium)

Let $A B C D$ be a tetrahedron such that the edges $A B, A C$ and $A D$ are mutually perpendicular. Let the areas of the triangles $\mathrm{ABC}, \mathrm{ACD}$ and ADB be 5,6 and 7 square units respectively. Then the area (in square units) of the $\triangle B C D$ is equal to :

A. $\sqrt{110}$
B. 12
C. $\sqrt{340}$
D. $7 \sqrt{3}$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mahnmjqh/dc5313d1-6a6c-408a-af82-9d0aa2184ac9/4971c590-2d4d-11f0-8000-8fc9ddec6757/file-jaoe38c1mahnmjqi.png)

$$\begin{aligned}
& \operatorname{ar}(\triangle A B C)=5 \\
& \frac{1}{2} \times b c=5 \\
& \Rightarrow \quad b c=10 \\
& \operatorname{ar}(\triangle A C D)=6 \\
& \frac{1}{2} \times c d=6 \\
& \Rightarrow \quad c d=12 \\
& \operatorname{ar}(\triangle A B D)=7 \\
& b d=14
\end{aligned}$$

$$\begin{aligned}
& \operatorname{area}(\triangle B C D)=\frac{1}{2}|\overrightarrow{B C} \times \overrightarrow{B D}| \\
& \overrightarrow{B C}=<-b, c, 0> \\
& \overrightarrow{B D}=<-b, 0, d> \\
& |\overrightarrow{B C} \times \overrightarrow{B D}|=\sqrt{c^2 d^2+b^2 d^2+b^2 c^2} \\
& =\sqrt{12^2+14^2+10^2} \\
& =\sqrt{440} \\
& \operatorname{ar}(\triangle B C D)=\sqrt{110}
\end{aligned}$$

</details>

---

### Q49. (JEE MAIN 2025 · medium)

Let a straight line $L$ pass through the point $P(2, -1, 3)$ and be perpendicular to the lines $ \frac{x - 1}{2} = \frac{y + 1}{1} = \frac{z - 3}{-2} $ and $ \frac{x - 3}{1} = \frac{y - 2}{3} = \frac{z + 2}{4} $. If the line $L$ intersects the $yz$-plane at the point $Q$, then the distance between the points $P$ and $Q$ is:

A. $\sqrt{10}$
B. $2$
C. $2\sqrt{3}$
D. $3$

**Answer:** D

<details><summary>Solution</summary>

To find the distance between the points $ P $ and $ Q $, let's consider the following steps:

**Determine the direction vector of line $ L $:**  

For the line $ L $ to be perpendicular to both given lines, we find the direction vector of $ L $ using the cross product of the direction vectors of the given lines.

The first line has direction vector $ \langle 2, 1, -2 \rangle $ and the second line has direction vector $ \langle 1, 3, 4 \rangle $. The cross product is:

$    \begin{vmatrix}    \hat{i} & \hat{j} & \hat{k} \\    2 & 1 & -2 \\    1 & 3 & 4    \end{vmatrix}    = 10\hat{i} - 10\hat{j} + 5\hat{k}    = 5(2\hat{i} - 2\hat{j} + \hat{k})    $

Thus, the direction vector of line $ L $ is $ \langle 2, -2, 1 \rangle $.

**Equation of line $ L $:**  

Since $ L $ passes through point $ P(2, -1, 3) $ with direction vector $ \langle 2, -2, 1 \rangle $, its parametric form is:

$    \frac{x-2}{2} = \frac{y+1}{-2} = \frac{z-3}{1} = \lambda    $

**Find the intersection with the $ yz $-plane:**  

On the $ yz $-plane, $ x = 0 $. Substitute into the line equation to find $ \lambda $:

$    2\lambda + 2 = 0 \implies \lambda = -1    $

Substitute $ \lambda = -1 $ back into the parametric equations to find $ Q $:

$    x = 2(-1) + 2 = 0, \quad y = -2(-1) - 1 = 1, \quad z = (-1) + 3 = 2    $

Therefore, the intersection point $ Q $ is $ (0, 1, 2) $.

**Calculate the distance between $ P $ and $ Q $:**

$    \text{d}(P, Q) = \sqrt{(2-0)^2 + (-1-1)^2 + (3-2)^2} = \sqrt{4 + 4 + 1} = \sqrt{9} = 3    $

Thus, the distance between points $ P $ and $ Q $ is 3.

</details>

---

### Q50. (JEE MAIN 2025 · medium)

Let P be the foot of the perpendicular from the point $(1,2,2)$ on the line $\mathrm{L}: \frac{x-1}{1}=\frac{y+1}{-1}=\frac{z-2}{2}$. 
Let the line $\vec{r}=(-\hat{i}+\hat{j}-2 \hat{k})+\lambda(\hat{i}-\hat{j}+\hat{k}), \lambda \in \mathbf{R}$, intersect the line L at Q . Then $2(\mathrm{PQ})^2$ is equal to :

A. 25
B. 27
C. 19
D. 29

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m71ej7rz/ed179328-07c0-4a08-8c9a-5b715f5c6e84/8a16faf0-e8f8-11ef-b48b-c3f51ea93f48/file-jaoe38c1m71ej7s0.png)

$$\begin{aligned}
& \mathrm{L}: \frac{\mathrm{x}-1}{1}=\frac{\mathrm{y}+1}{-1}=\frac{\mathrm{z}-2}{2}=\mu \\
& \mathrm{P}(\mu+1,-\mu-1,2 \mu+2) \\
& \overrightarrow{\mathrm{AP}} \cdot \overrightarrow{\mathrm{~d}}=0 \Rightarrow(\mu,-\mu-3,2 \mu) \cdot(1,-1,2)=0 \\
& \Rightarrow \mu+\mu+3+4 \mu=0 \Rightarrow \mu=-\frac{1}{2} \\
& \therefore \mathrm{P}\left(\frac{-1}{2}+1,+\frac{1}{2}-1,2\left(\frac{-1}{2}\right)+2\right) \\
& \mathrm{P}\left(\frac{1}{2}, \frac{-1}{2}, 1\right)
\end{aligned}$$

$$\begin{array}{c|c|c}
\mu+1=-1+\lambda & -\mu-1=1-\lambda & 2 \mu+2=-2+\lambda \\
\mu=\lambda-2 & \mu=\lambda-2 & \downarrow
\end{array}$$

$$\qquad\qquad\qquad\qquad\qquad\qquad\qquad\begin{aligned}
& 2(\lambda-2)+2=-2+\lambda \\
& 2 \lambda-4+2=-2+\lambda
\end{aligned}$$

$$\begin{aligned}
& \therefore \quad \mu=-2, \lambda=0 \\
& \therefore \quad \mathrm{Q} \equiv(-1,1-2) \\
& \mathrm{P}\left(\frac{1}{2}, \frac{-1}{2}, 1\right) \text { and } \mathrm{Q}(-1,1,-2) \\
& \mathrm{PQ}=\sqrt{\left(\frac{1}{2}+1\right)^2+\left(\frac{-1}{2}-1\right)^2+(1+2)^2} \\
& =\sqrt{\frac{9}{4}+\frac{9}{4}+9}=\sqrt{\frac{54}{4}} \\
& \therefore \quad 2(\mathrm{PQ})^2=2\left(\frac{54}{4}\right)=27
\end{aligned}$$

</details>

---

### Q51. (JEE MAIN 2025 · medium)

Let $\mathrm{L}_1: \frac{x-1}{1}=\frac{y-2}{-1}=\frac{z-1}{2}$ and $\mathrm{L}_2: \frac{x+1}{-1}=\frac{y-2}{2}=\frac{z}{1}$ be two lines.

Let $L_3$ be a line passing through the point $(\alpha, \beta, \gamma)$ and be perpendicular to both $L_1$ and $L_2$. If $L_3$ intersects $\mathrm{L}_1$, then $|5 \alpha-11 \beta-8 \gamma|$ equals :

A. 25
B. 20
C. 16
D. 18

**Answer:** A

<details><summary>Solution</summary>

**Step 1. Identify the Given Lines**

The line 

$$ \mathrm{L}_1:\; \frac{x-1}{1}=\frac{y-2}{-1}=\frac{z-1}{2} $$ 

passes through the point 

$$ P_1=(1,2,1) $$ 

with direction vector 

$$ \mathbf{u}=(1,-1,2). $$

Similarly, the line 

$$ \mathrm{L}_2:\; \frac{x+1}{-1}=\frac{y-2}{2}=\frac{z}{1} $$ 

passes through the point 

$$ P_2=(-1,2,0) $$ 

with direction vector 

$$ \mathbf{v}=(-1,2,1). $$

**Step 2. Determine the Direction of $ L_3 $**

Since $ L_3 $ is perpendicular to both $ L_1 $ and $ L_2 $, its direction vector must be parallel to the cross product of $ \mathbf{u} $ and $ \mathbf{v} $. Compute:

$$ \mathbf{d} = \mathbf{u}\times\mathbf{v} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 1 & -1 & 2 \\ -1 & 2 & 1 \end{vmatrix}. $$

Using the determinant, we obtain:

$$ \begin{aligned} d_x &= (-1)(1) - (2)(2) = -1-4=-5,\\[1mm] d_y &= (2)(-1) - (1)(1) = -2-1=-3,\\[1mm] d_z &= (1)(2) - (-1)(-1) = 2-1=1. \end{aligned} $$

Thus, a valid direction vector is 

$$ \mathbf{d}=(-5,-3,1). $$

**Step 3. Express $ L_3 $ in Terms of Its Intersection with $ L_1 $**

Since $ L_3 $ intersects $ L_1 $, let the intersection point (on $ L_1 $) be expressed using a parameter $ t $ as:

$$ A(t) = (1+t,\, 2-t,\, 1+2t). $$

Since $ L_3 $ passes through $ A(t) $ and also through the given point 

$$ Q=(\alpha,\beta,\gamma), $$ 

its parametric form can be written as:

$$ (\alpha,\beta,\gamma)=A(t) + s\,\mathbf{d} = (1+t,\,2-t,\,1+2t) + s(-5,-3,1) $$

for some parameters $ s $ and $ t $.

**Step 4. Express $\alpha,\beta,\gamma$ in Terms of $t$ and $s$**

Comparing coordinates, we have:

$$ \begin{cases} \alpha = 1 + t - 5s,\\[1mm] \beta = 2 - t - 3s,\\[1mm] \gamma = 1 + 2t + s. \end{cases} $$

**Step 5. Compute $5\alpha - 11\beta - 8\gamma$**

Substitute the expressions for $\alpha$, $\beta$, and $\gamma$:

$$ \begin{aligned} 5\alpha - 11\beta - 8\gamma &= 5(1+t-5s) - 11(2-t-3s) - 8(1+2t+s)\\[1mm] &= (5 + 5t - 25s) - (22 - 11t - 33s) - (8 + 16t + 8s)\\[1mm] &= \left(5 - 22 - 8\right) + \left(5t + 11t - 16t\right) + \left(-25s + 33s - 8s\right)\\[1mm] &= -25 + 0t + 0s\\[1mm] &= -25. \end{aligned} $$

Taking the absolute value yields:

$$ \left|5\alpha-11\beta-8\gamma\right| = 25. $$

**Conclusion**

The value of 

$$ \left|5\,\alpha - 11\,\beta - 8\,\gamma\right| $$ is $$ \boxed{25}. $$

</details>

---

### Q52. (JEE MAIN 2025 · medium)

The square of the distance of the point $ \left( \frac{15}{7}, \frac{32}{7}, 7 \right) $ from the line $ \frac{x + 1}{3} = \frac{y + 3}{5} = \frac{z + 5}{7} $ in the direction of the vector $ \hat{i} + 4\hat{j} + 7\hat{k} $ is:

A. 66
B. 54
C. 41
D. 44

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m74vtkpt/b8cc281d-42f6-44f5-a5a0-eafdbdeaf325/7f521910-eae2-11ef-b903-374a4031b0cb/file-jaoe38c1m74vtkpu.png)

$$\begin{aligned}
& L=\frac{x+1}{3}=\frac{y+3}{5}=\frac{z+5}{7} \\
& P Q=\frac{x-\frac{15}{7}}{1}=\frac{y-\frac{32}{7}}{4}=\frac{z-7}{7}=\lambda
\end{aligned}$$

$$\begin{aligned}
&\Rightarrow \mathrm{Q}\left(\lambda+\frac{15}{7}, 4 \lambda+\frac{32}{7}, 7 \lambda+7\right)\\
&\text { Since } \mathrm{Q} \text { lies on line } \mathrm{L}\\
&\begin{aligned}
& \text { So, } \frac{\lambda+\frac{15}{7}+1}{3}=\frac{7 \lambda+7+5}{7} \\
& \Rightarrow 7 \lambda+22=21 \lambda+36 \\
& \Rightarrow \lambda=-1 \\
& \therefore \text { Point } Q\left(\frac{8}{7}, \frac{4}{7}, 0\right) \\
& \mathrm{PQ}=\sqrt{\left(\frac{15}{7}-\frac{8}{7}\right)^2+\left(\frac{32}{7}-\frac{4}{7}\right)^2+(7-0)} \\
& \mathrm{PQ}=\sqrt{66} \\
& \Rightarrow(\mathrm{PQ})^2=66
\end{aligned}
\end{aligned}$$

</details>

---

### Q53. (JEE MAIN 2025 · medium)

Let $\mathrm{A}(x, y, z)$ be a point in $x y$-plane, which is equidistant from three points $(0,3,2),(2,0,3)$ and $(0,0,1)$.

Let $\mathrm{B}=(1,4,-1)$ and $\mathrm{C}=(2,0,-2)$. Then among the statements

(S1) : $\triangle \mathrm{ABC}$ is an isosceles right angled triangle, and

(S2) : the area of $\triangle \mathrm{ABC}$ is $\frac{9 \sqrt{2}}{2}$,

A. both are false
B. only (S2) is true
C. only (S1) is true
D. both are true

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& A(x, y, z) \text { Let } P(0,3,2), Q(2,0,3), R(0,0,1) \\
& A P=A Q=A R \\
& x^2+(y-3)^2+(z-2)^2=(x-2)^2+y^2+(z-3)^2=x^2+ \\
& y^2+(z-1)^2
\end{aligned}$$

In xy plane $\mathrm{z}=0$

So, $x^2-4 x+4+y^2+9=x^2+y^2+1$

$$\begin{aligned}
& \Rightarrow y=2 \\
& x=3 \\
& 9+y^2-6 y+9+4=x^2+y^2+1
\end{aligned}$$

So, $A(3,2,0)$ also $B(1,4,-1) \& C(2,0,-2)$

Now $A B=\sqrt{4+4+1}=3$

$$\begin{aligned}
&\begin{aligned}
& \mathrm{AC}=\sqrt{1+4+4}=3 \\
& \mathrm{BC}=\sqrt{1+16+1}=\sqrt{18} \\
& \mathrm{AB}=\mathrm{AC} \\
& \text { isosceles } \Delta \& \mathrm{AB}^2+\mathrm{AC}^2=\mathrm{BC}^2 \\
& \text { right angle } \Delta \\
& \text { Area of } \triangle \mathrm{ABC}=\frac{1}{2} \times \text { base.height } \\
& \frac{1}{2} \times 3 \times 3=\frac{9}{2}
\end{aligned}\\
&\text { So only } S_1 \text { is true }
\end{aligned}$$

</details>

---

### Q54. (JEE MAIN 2025 · medium)

If the image of the point $(4,4,3)$ in the line $\frac{x-1}{2}=\frac{y-2}{1}=\frac{z-1}{3}$ is $(\alpha, \beta, \gamma)$, then $\alpha+\beta+\gamma$ is equal to

A. 12
B. 9
C. 7
D. 8

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m77mt379/15802126-76bc-45da-a81c-2c5ebc5ab0bd/99938a50-ec65-11ef-a7f5-ed1df7ab36a3/file-jaoe38c1m77mt37a.png)

$$\begin{aligned}
&\begin{aligned}
& \overrightarrow{\mathrm{PQ}} \perp(2 \hat{\mathrm{i}}+\hat{\mathrm{j}}+3 \hat{\mathrm{k}}) \\
& \Rightarrow 2(2 \lambda-3)+1(\lambda-2)+3(3 \lambda-2)=0 \\
& \Rightarrow 14 \lambda-14=0, \lambda=1 \\
& \text { So, } \mathrm{Q}(3,3,4)
\end{aligned}\\
&\text { Let image in } R(\alpha, \beta, \gamma)\\
&\begin{aligned}
& \frac{\alpha+4}{2}=3, \frac{\beta+4}{2}=3, \frac{\gamma+3}{2}=4 \\
& (\alpha, \beta, \gamma)=(2,2,5) \\
& \Rightarrow \alpha+\beta+\gamma=9
\end{aligned}
\end{aligned}$$

</details>

---

### Q55. (JEE MAIN 2025 · medium)

Let in a $\triangle A B C$, the length of the side $A C$ be 6 , the vertex $B$ be $(1,2,3)$ and the vertices $A, C$ lie on the line $\frac{x-6}{3}=\frac{y-7}{2}=\frac{z-7}{-2}$. Then the area (in sq. units) of $\triangle A B C$ is:

A. 42
B. 17
C. 56
D. 21

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7dbel5i/a2f1f034-e79b-4a8e-8395-e60c6087fa6c/b5c85a70-ef85-11ef-a31c-61942b0d8216/file-jaoe38c1m7dbel5j.png)

$$\begin{aligned}
& \text { Let } \mathrm{M}(3 \lambda+6,2 \lambda+7,-2 \lambda+7) \\
& \overrightarrow{\mathrm{BM}}=(3 \lambda+5) \hat{\mathrm{i}}+(2 \lambda+5) \hat{\mathrm{j}}+(-2 \lambda+4) \hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{AC}} \cdot \overrightarrow{\mathrm{BM}}=0=3(3 \lambda+5)+2(2 \lambda+5)-2(-2 \lambda+4) \\
& \overrightarrow{\mathrm{BM}}=2 \hat{\mathrm{i}}+3 \hat{\mathrm{j}}+6 \hat{\mathrm{k}} \\
& \mid \overrightarrow{\mathrm{BM}}=7 \\
& \text { Area }=\frac{1}{2} \times 6 \times 7=21
\end{aligned}$$

</details>

---

### Q56. (JEE MAIN 2025 · medium)

Let the line passing through the points $(-1,2,1)$ and parallel to the line $\frac{x-1}{2}=\frac{y+1}{3}=\frac{z}{4}$ intersect the line $\frac{x+2}{3}=\frac{y-3}{2}=\frac{z-4}{1}$ at the point $P$. Then the distance of $P$ from the point $Q(4,-5,1)$ is

A. $5 \sqrt{6}$
B. $5$
C. $5 \sqrt{5}$
D. $10$

**Answer:** C

<details><summary>Solution</summary>

Equation of line through point $(-1,2,1)$ is $\rightarrow$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7dekqon/847385e7-8886-42d8-a7fd-a83043876c72/1c4c2270-ef92-11ef-b7f2-b1a037ccbb53/file-jaoe38c1m7dekqoo.png)

$$\begin{aligned}
&\Rightarrow \frac{x+1}{2}=\frac{y-2}{3}=\frac{z-1}{4}-(2)=\lambda\\
&\text { So, }\left[\begin{array}{l}
x=2 \lambda-1 \\
y=3 \lambda+2 \\
z=4 \lambda+1
\end{array}\right.
\end{aligned}$$

By $(1) \rightarrow \frac{x+2}{3}=\frac{y-3}{2}=\frac{z-4}{1}=\mu($ Let $)$

So, $\left[\begin{array}{l}x=3 \mu-2 \\ y=2 \mu+3 \\ z=\mu+4\end{array}\right.$

For intersection point 'P'

$$\begin{aligned}
& \mathrm{x}=2 \lambda-1=3 \mu-2 \\
& \mathrm{y}=3 \lambda+2=2 \mu+3 \quad\left[\begin{array}{l}
\lambda=1 \\
\mu=1
\end{array}\right] \\
& \mathrm{z}=4 \lambda+1=\mu+4 \\
& \text { So, point } \mathrm{P}(\mathrm{x}, \mathrm{y}, \mathrm{z})=(1,5,5) \\
& \& \mathrm{Q}(4,-5,1) \\
& \therefore \mathrm{PQ}=\sqrt{9+100+16} \\
& =\sqrt{125}=5 \sqrt{5}
\end{aligned}$$

</details>

---

### Q57. (JEE MAIN 2025 · medium)

If the square of the shortest distance between the lines $\frac{x-2}{1}=\frac{y-1}{2}=\frac{z+3}{-3}$ and $\frac{x+1}{2}=\frac{y+3}{4}=\frac{z+5}{-5}$ is $\frac{m}{n}$, where $m$, $n$ are coprime numbers, then $m+n$ is equal to :

A. 14
B. 6
C. 21
D. 9

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \overrightarrow{\mathrm{a}}=(2,1,-3) \\
& \overrightarrow{\mathrm{b}}=(-1,-3,-5) \\
& \overrightarrow{\mathrm{p}} \times \overrightarrow{\mathrm{q}}=\left|\begin{array}{ccc}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
1 & 2 & -3 \\
2 & 4 & -5
\end{array}\right| \\
& =2 \hat{\mathrm{i}}-\hat{\mathrm{j}} \\
& \overrightarrow{\mathrm{~b}}-\overrightarrow{\mathrm{a}}=-3 \hat{\mathrm{i}}-4 \hat{\mathrm{j}}-2 \hat{\mathrm{k}} \\
& \mathrm{~S}_{\mathrm{d}}=\frac{|(\overrightarrow{\mathrm{b}}-\overrightarrow{\mathrm{a}}) \cdot(\overrightarrow{\mathrm{p}} \times \overrightarrow{\mathrm{q}})|}{|\overrightarrow{\mathrm{p}} \times \overrightarrow{\mathrm{q}}|} \\
& =\frac{2}{\sqrt{5}} \\
& \left(\mathrm{~S}_{\mathrm{d}}\right)^2=\frac{4}{5} \\
& \mathrm{~m}=4, \mathrm{n}=5 \Rightarrow \mathrm{~m}+\mathrm{n}=9
\end{aligned}$$

</details>

---

### Q58. (JEE MAIN 2025 · medium)

The distance of the line $\frac{x-2}{2}=\frac{y-6}{3}=\frac{z-3}{4}$ from the point $(1,4,0)$ along the line $\frac{x}{1}=\frac{y-2}{2}=\frac{z+3}{3}$ is :

A. $\sqrt{17}$
B. $\sqrt{13}$
C. $\sqrt{15}$
D. $\sqrt{14}$

**Answer:** D

<details><summary>Solution</summary>

To find the distance from the line 

$ \frac{x-2}{2} = \frac{y-6}{3} = \frac{z-3}{4} $

to the point $(1,4,0)$ along the line 

$ \frac{x}{1} = \frac{y-2}{2} = \frac{z+3}{3}, $

we first consider a parallel line passing through the point $(1,4,0)$. The equation of this parallel line is:

$ \frac{x-1}{1} = \frac{y-4}{2} = \frac{z-0}{3}. $

Next, we find the point of intersection between the given line and the parallel line, which can be expressed in parameter form as:

$ (\lambda + 1, 2\lambda + 4, 3\lambda) = (2t + 2, 3t + 6, 4t + 3). $

Solving for $\lambda$ in terms of $t$, from the first coordinate:

$ \lambda = 2t + 1. $

Using the second coordinates, we equate:

$ 2\lambda + 4 = 3t + 6 \quad \Rightarrow \quad 2(2t + 1) + 4 = 3t + 6. $

Simplifying gives:

$ 4t + 2 + 4 = 3t + 6 \quad \Rightarrow \quad 4t + 6 = 3t + 6 \quad \Rightarrow \quad t = 0. $

Substituting $t = 0$ into either line equation yields the point of intersection (POI) as:

$ (2, 6, 3). $

The distance from the point $(1, 4, 0)$ to the POI $(2, 6, 3)$ is computed as:

$ \sqrt{(2-1)^2 + (6-4)^2 + (3-0)^2} = \sqrt{1^2 + 2^2 + 3^2} = \sqrt{14}. $

</details>

---

### Q59. (JEE MAIN 2025 · medium)

Let P be the foot of the perpendicular from the point $\mathrm{Q}(10,-3,-1)$ on the line $\frac{x-3}{7}=\frac{y-2}{-1}=\frac{z+1}{-2}$. Then the area of the right angled triangle $P Q R$, where $R$ is the point $(3,-2,1)$, is

A. $\sqrt{30}$
B. $9 \sqrt{15}$
C. $3 \sqrt{30}$
D. $8 \sqrt{15}$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7eagi0u/80c52d73-a2dd-49e5-ad1b-b984e73ec1d2/ca80c5e0-f00e-11ef-9717-875b14a45511/file-jaoe38c1m7eagi0v.png)

$$\begin{aligned}
&\begin{aligned}
& \frac{x-3}{7}=\frac{y-2}{-1}=\frac{z+1}{-2}=\lambda \\
& \Rightarrow 7 \lambda+3,-\lambda+2,-2 \lambda-1 \\
& \text { dr's of QP } \Rightarrow \\
& 7 \lambda-7,-\lambda+5,-2 \lambda
\end{aligned}\\
&\text { Now }\\
&\begin{aligned}
& (7 \lambda-7) \cdot 7-(-\lambda+5)+(2 \lambda) \cdot 2=0 \\
& 54 \lambda-54=0 \Rightarrow \lambda=1 \\
& \therefore \mathrm{P}=(10,1,-3) \\
& \overrightarrow{\mathrm{PQ}}=-4 \hat{\mathrm{j}}+2 \hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{PR}}=-7 \hat{\mathrm{i}}-3 \hat{\mathrm{j}}+4 \hat{\mathrm{k}}
\end{aligned}
\end{aligned}$$

Area $$=\left| {{1 \over 2}\left| {\matrix{
   i & j & k  \cr 
   0 & { - 4} & 2  \cr 
   { - 7} & { - 3} & 4  \cr 

 } } \right|} \right| = 3\sqrt {30} $$

</details>

---

### Q60. (JEE MAIN 2025 · medium)

Let a line pass through two distinct points $P(-2,-1,3)$ and $Q$, and be parallel to the vector $3 \hat{i}+2 \hat{j}+2 \hat{k}$. If the distance of the point Q from the point $\mathrm{R}(1,3,3)$ is 5 , then the square of the area of $\triangle P Q R$ is equal to :

A. 148
B. 144
C. 136
D. 140

**Answer:** C

<details><summary>Solution</summary>

$$ P = (-2, -1, 3) $$

Since the line through $ P $ is parallel to the vector 

$$ \vec{d} = (3, 2, 2), $$ 

any point $ Q $ on this line can be expressed as:

$$ Q = P + t\,\vec{d} = (-2 + 3t,\, -1 + 2t,\, 3 + 2t), $$

where $ t $ is a real number. Given that $ P $ and $ Q $ must be distinct, we require $ t \neq 0 $.

The point $ R $ is given by:

$$ R = (1, 3, 3). $$

The distance from $ Q $ to $ R $ is $ 5 $, so we have:

$$ \left[ (-2 + 3t - 1)^2 + (-1 + 2t - 3)^2 + (3 + 2t - 3)^2 \right] = 5^2. $$

Simplify each coordinate difference:

For the $ x $-coordinate: 

$$ -2 + 3t - 1 = 3t - 3 = 3(t - 1). $$

For the $ y $-coordinate:

$$ -1 + 2t - 3 = 2t - 4 = 2(t - 2). $$

For the $ z $-coordinate:

$$ 3 + 2t - 3 = 2t. $$

So the equation becomes:

$$ [3(t - 1)]^2 + [2(t - 2)]^2 + (2t)^2 = 25. $$

Expanding the squares:

$$ 9(t - 1)^2 + 4(t - 2)^2 + 4t^2 = 25. $$

Expand each term:

$$ 9(t^2 - 2t + 1) + 4(t^2 - 4t + 4) + 4t^2 = 25, $$

which simplifies to:

$$ 9t^2 - 18t + 9 + 4t^2 - 16t + 16 + 4t^2 = 25. $$

Combine like terms:

$$ (9t^2 + 4t^2 + 4t^2) - (18t + 16t) + (9 + 16) = 25, $$

$$ 17t^2 - 34t + 25 = 25. $$

Subtract 25 from both sides:

$$ 17t^2 - 34t = 0. $$

Factor out $ 17t $:

$$ 17t(t - 2) = 0. $$

Since $ t \neq 0 $, we must have:

$$ t = 2. $$

Substitute $ t = 2 $ back into the equation for $ Q $:

$$ Q = (-2 + 3(2),\, -1 + 2(2),\, 3 + 2(2)) = (4, 3, 7). $$

Next, to find the square of the area of triangle $ PQR $, first compute the vectors:

$$ \vec{PQ} = Q - P = (4 - (-2),\, 3 - (-1),\, 7 - 3) = (6, 4, 4), $$

$$ \vec{PR} = R - P = (1 - (-2),\, 3 - (-1),\, 3 - 3) = (3, 4, 0). $$

The area of the triangle is given by:

$$ \text{Area} = \frac{1}{2} \, \| \vec{PQ} \times \vec{PR} \|. $$

Calculate the cross product:

$$ \vec{PQ} \times \vec{PR} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 6 & 4 & 4 \\ 3 & 4 & 0 \\ \end{vmatrix}. $$

Expanding the determinant:

$ \hat{i} $-component:

$$ 4 \times 0 - 4 \times 4 = -16, $$

$ \hat{j} $-component:

$$ -(6 \times 0 - 4 \times 3) = 12, $$

$ \hat{k} $-component:

$$ 6 \times 4 - 4 \times 3 = 24 - 12 = 12. $$

Thus,

$$ \vec{PQ} \times \vec{PR} = (-16,\, 12,\, 12). $$

Find the magnitude squared of the cross product:

$$ \| \vec{PQ} \times \vec{PR} \|^2 = (-16)^2 + 12^2 + 12^2 = 256 + 144 + 144 = 544. $$

The square of the area of triangle $ PQR $ is:

$$ (\text{Area})^2 = \left(\frac{1}{2}\right)^2 \| \vec{PQ} \times \vec{PR} \|^2 = \frac{1}{4} \times 544 = 136. $$

Thus, the square of the area of $ \triangle PQR $ is $$136.$$

</details>

---

### Q61. (JEE MAIN 2025 · medium)

The perpendicular distance, of the line $\frac{x-1}{2}=\frac{y+2}{-1}=\frac{z+3}{2}$ from the point $\mathrm{P}(2,-10,1)$, is :

A. $6$
B. $4 \sqrt{3}$
C. $3 \sqrt{5}$
D. $5 \sqrt{2}$

**Answer:** C

<details><summary>Solution</summary>

To find the perpendicular distance from the point $$P(2,-10,1)$$ to the line given by

$$\frac{x-1}{2}=\frac{y+2}{-1}=\frac{z+3}{2},$$

follow these steps:

**Parametrize the Line:**

From the given symmetric equations, set the common parameter as $$t$$:

$$x = 1 + 2t$$

$$y = -2 - t$$

$$z = -3 + 2t$$

This shows that:

A point on the line is $$A(1,-2,-3)$$ (when $$t=0$$).

The direction vector is $$\vec{d} = \langle 2, -1, 2 \rangle.$$ 

**Determine the Vector from Point A to P:**

Calculate

$$\vec{AP} = P - A = \langle 2 - 1, \; -10 - (-2), \; 1 - (-3) \rangle = \langle 1, \; -8, \; 4 \rangle.$$

**Compute the Cross Product:**

The formula for the perpendicular distance from a point to a line in 3D is:

$$d = \frac{\|\vec{AP} \times \vec{d}\|}{\|\vec{d}\|}.$$

First, find the cross product $$\vec{AP} \times \vec{d}$$:

$$    \vec{AP} \times \vec{d} =     \begin{vmatrix}    \mathbf{i} & \mathbf{j} & \mathbf{k} \\    1 & -8 & 4 \\    2 & -1 & 2     \end{vmatrix}    =    \Big( (-8)(2) - (4)(-1), \; (4)(2) - (1)(2), \; (1)(-1) - (-8)(2) \Big).    $$

Evaluate each component:

First component: $$(-8 \times 2) - (4 \times -1) = -16 + 4 = -12.$$

Second component: $$ (4 \times 2) - (1 \times 2) = 8 - 2 = 6.$$

Third component: $$ (1 \times -1) - (-8 \times 2) = -1 + 16 = 15.$$

So, 

$$\vec{AP} \times \vec{d} = \langle -12, 6, 15 \rangle.$$

**Calculate the Magnitudes:**

For the cross product:

$$      \|\vec{AP} \times \vec{d}\| = \sqrt{(-12)^2 + 6^2 + 15^2} = \sqrt{144 + 36 + 225} = \sqrt{405} = 9\sqrt{5}.      $$

For the direction vector:

$$      \|\vec{d}\| = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = \sqrt{9} = 3.      $$

**Compute the Distance:**

Substitute the magnitudes into the distance formula:

$$    d = \frac{9\sqrt{5}}{3} = 3\sqrt{5}.    $$

Thus, the perpendicular distance from the point $$P(2,-10,1)$$ to the line is $$3\sqrt{5}$$.

Comparing with the options given, the correct answer is:

Option C: $$3\sqrt{5}$$.

</details>

---

### Q62. (JEE MAIN 2025 · medium)

Let $\mathrm{L}_1: \frac{x-1}{2}=\frac{y-2}{3}=\frac{z-3}{4}$ and $\mathrm{L}_2: \frac{x-2}{3}=\frac{y-4}{4}=\frac{z-5}{5}$ be two lines. Then which of the following points lies on the line of the shortest distance between $\mathrm{L}_1$ and $\mathrm{L}_2$ ?

A. $\left(\frac{14}{3},-3, \frac{22}{3}\right)$
B. $\left(2,3, \frac{1}{3}\right)$
C. $\left(\frac{8}{3},-1, \frac{1}{3}\right)$
D. $\left(-\frac{5}{3},-7,1\right)$

**Answer:** A

<details><summary>Solution</summary>

$\begin{aligned} & L_1: \frac{x-1}{2}=\frac{y-2}{3}=\frac{z-3}{4} \\\\ & L_2: \frac{x-2}{3}=\frac{y-4}{4}=\frac{z-5}{5}\end{aligned}$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7bincwn/ee47a0c4-2728-4780-a3ad-d9d39b9ebabf/784cb270-ee88-11ef-a27a-976df0f68c87/file-jaoe38c1m7bincwo.png)

$$ \begin{aligned} & P(2 \lambda+1,3 \lambda+2,4 \lambda+3) \\ & Q(3 \mu+2,4 \mu+4,5 \mu+5) \end{aligned} $$

Dr's of $P Q<2 \lambda-3 \mu-1,3 \lambda-4 \mu-2$,

$$ \begin{aligned} & 4 \lambda-5 \mu-2> \\ & P Q=\left|\begin{array}{lll} \hat{i} & \hat{j} & \hat{k} \\ 2 & 3 & 4 \\ 3 & 4 & 5 \end{array}\right|=-\hat{i}+2 \hat{j}-\hat{k} \end{aligned} $$

$$ \begin{aligned} & \Rightarrow \quad \frac{2 \lambda-3 \mu-1}{-1}=\frac{3 \lambda-4 \mu-2}{2}=\frac{4 \lambda-5 \mu-2}{-1} \\ & \Rightarrow \quad \lambda=\frac{1}{3} \mu=\frac{-1}{6} \\ & \Rightarrow \quad P\left(\frac{5}{3}, 3, \frac{13}{3}\right) \quad Q\left(\frac{3}{2}, \frac{10}{3}, \frac{25}{6}\right) \end{aligned} $$

Dr's $P Q\langle 1,-2,1\rangle$

$\therefore$ Line

$$ \frac{y-\frac{5}{3}}{1}=\frac{y-3}{-2}=\frac{y-\frac{13}{3}}{1} $$

</details>

---

### Q63. (JEE MAIN 2025 · medium)

Let the area of the triangle formed by the lines $x+2=y-1=z, \frac{x-3}{5}=\frac{y}{-1}=\frac{z-1}{1}$ and $\frac{x}{-3}=\frac{y-3}{3}=\frac{z-2}{1}$ be $A$. Then $A^2$ is equal to ________.


**Answer:** 56

<details><summary>Solution</summary>

$$\begin{aligned}
& L_1: x+2=y-1=z=\ell \\
& L_2: \frac{x-3}{5}=\frac{y}{-1}=\frac{z-1}{1}=m \\
& L_3: \frac{x}{-3}=\frac{y-3}{5}=\frac{z-2}{1}=n
\end{aligned}$$

$$\begin{aligned}
&\text { Point of intersection of } L_1 \text { and } L_2\\
&\left.\begin{array}{r}
\ell-2=5 \mathrm{~m}+3 \\
\ell+1=-\mathrm{m} \\
\ell=\mathrm{m}+1
\end{array}\right\} \ell=0, \mathrm{~m}=-1 \quad \mathrm{~A}(-2,1,0)
\end{aligned}$$

Point of intersection of $L_2$ and $L_3$

$$\left.\begin{array}{l}
5 m+3=-3 n \\
-m=3 n+3 \\
m+1=n+2
\end{array}\right\} m=0, n=-1, B(3,0,1)$$

Point of intersection $L_3$ and $L_4$

$$\left.\begin{array}{r}
-3 \mathrm{n}=\ell-2 \\
3 \mathrm{n}+3=\ell+1 \\
\mathrm{n}+2=\ell
\end{array}\right\} \ell=2, \mathrm{n}=0, \mathrm{C}(0,3,2)$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9h1byaq/4f3aec88-5a8f-4803-b0c4-a440a538d26d/e292a420-1929-11f0-aa66-05ee025e30bb/file-jaoe38c1m9h1byar.png)

$$\begin{aligned}
& \operatorname{Ar}(\triangle \mathrm{ABC})=\left|\frac{1}{2}\right| \begin{array}{ccc}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
-5 & 1 & -1 \\
-3 & 3 & 1
\end{array}| | \\
& \mathrm{A}=\frac{1}{2}|\hat{\mathrm{i}}(4)-\hat{\mathrm{j}}(-8)+\hat{\mathrm{k}}(-12)| \\
& \mathrm{A}=\frac{1}{2} \sqrt{16+64+144}=\sqrt{56} \\
& \mathrm{~A}^2=56
\end{aligned}$$

</details>

---

### Q64. (JEE MAIN 2025 · medium)

Let P be the image of the point $\mathrm{Q}(7,-2,5)$ in the line $\mathrm{L}: \frac{x-1}{2}=\frac{y+1}{3}=\frac{z}{4}$ and $\mathrm{R}(5, \mathrm{p}, \mathrm{q})$ be a point on $L$. Then the square of the area of $\triangle P Q R$ is _________.


**Answer:** 957

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7c3htun/3255bb4a-5a80-4641-851d-952c88411427/fe3efef0-eed9-11ef-81d9-610d814056f7/file-jaoe38c1m7c3htuo.png)

$$\begin{aligned}
&\text { Let } \mathrm{R}(2 \lambda+1,3 \lambda-1,4 \lambda)\\
&\begin{aligned}
& 2 \lambda+1=5 \\
& \lambda=2 \\
& \mathrm{R}(5,5,8) \\
& \text { let } \mathrm{T}(2 \lambda+1,3 \lambda-1,4 \lambda) \\
& \overrightarrow{\mathrm{QT}}=(2 \lambda-6) \hat{\mathrm{i}}+(3 \lambda+1) \hat{\mathrm{j}}+(4 \lambda-5) \hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{~b}}=2 \hat{\mathrm{i}}+3 \hat{\mathrm{j}}+4 \hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{QT}} \cdot \overrightarrow{\mathrm{~b}}=0
\end{aligned}\\
&4 \lambda-12+9 \lambda+3+16 \lambda-20=0
\end{aligned}$$

$$\begin{aligned}
& \lambda=1 \\
& \mathrm{~T}(3,2,4) \\
& \mathrm{QT}=\sqrt{33} \quad \mathrm{RT}=\sqrt{29} \\
& (\text { area of } \Delta \mathrm{PQR})^2=\left(\frac{1}{2} \sqrt{29} \cdot 2 \sqrt{33}\right)^2 \\
& =957
\end{aligned}$$

</details>

---

### Q65. (JEE MAIN 2025 · medium)

Let $\mathrm{L}_1: \frac{x-1}{3}=\frac{y-1}{-1}=\frac{z+1}{0}$ and $\mathrm{L}_2: \frac{x-2}{2}=\frac{y}{0}=\frac{z+4}{\alpha}, \alpha \in \mathbf{R}$, be two lines, which intersect at the point $B$. If $P$ is the foot of perpendicular from the point $A(1,1,-1)$ on $L_2$, then the value of $26 \alpha(\mathrm{~PB})^2$ is _________ .


**Answer:** 216

<details><summary>Solution</summary>

**Explanation**

To find the value of $26 \alpha(\mathrm{PB})^2$, we proceed as follows:

**Intersection Point $ B $ of $\mathrm{L}_1$ and $\mathrm{L}_2$**

We are given the equations of the lines:

$ \mathrm{L}_1 : \frac{x-1}{3} = \frac{y-1}{-1} = \frac{z+1}{0} $

$ \mathrm{L}_2 : \frac{x-2}{2} = \frac{y}{0} = \frac{z+4}{\alpha} $

For $\mathrm{L}_1$, $ z+1 = 0 $, which implies $ z = -1 $.

For $\mathrm{L}_2$, since $ y = 0 $, the direction ratios can be matched using the parameter $\mu$:

$ \begin{aligned} & x = 3\lambda + 1, \quad y = -\lambda + 1, \quad z = -1, \\ & x = 2\mu + 2, \quad y = 0, \quad z = \alpha \mu - 4. \end{aligned} $

Setting the coordinates equal for intersection:

$ \begin{aligned} & 3\lambda + 1 = 2\mu + 2, \\ & -\lambda + 1 = 0, \\ & -1 = \alpha \mu - 4. \end{aligned} $

From $-\lambda + 1 = 0$, we find $\lambda = 1$.

Substituting $\lambda = 1$ into  $3\lambda + 1 = 2\mu + 2$ gives:

$ 3(1) + 1 = 2\mu + 2 \implies \mu = 1. $

Also, substituting $\mu = 1$ into $-1 = \alpha \mu - 4$ gives:

$ -1 = \alpha(1) - 4 \implies \alpha = 3. $

So, the intersection point $B$ is:

$ B(4, 0, -1). $

**Foot of Perpendicular from $A$ to $\mathrm{L}_2$**

The point $P$ on $\mathrm{L}_2$ is given by:

$ P(2\delta + 2, 0, 3\delta - 4). $

For vector $\overrightarrow{AP} = (2\delta + 1, -1, 3\delta - 3)$, since $AP$ is perpendicular to $\mathrm{L}_2$, the dot product should be zero:

$ \begin{aligned} (2\delta + 1)\cdot 2 + (-1)\cdot 0 + (3\delta - 3)\cdot 3 &= 0. \end{aligned} $

Simplifying gives:

$ 4\delta + 2 + 9\delta - 9 = 0 \implies 13\delta = 7 \implies \delta = \frac{7}{13}. $

So, the coordinates of point $P$ are:

$ P\left(\frac{40}{13}, 0, \frac{-31}{13}\right). $

**Distance $\mathrm{PB}$ and Calculation**

The vector $\overrightarrow{PB}$ is:

$ \overrightarrow{PB} = \left(4 - \frac{40}{13}, 0 - 0, -1 - \left(\frac{-31}{13}\right)\right). $

Calculating the components:

$ \overrightarrow{PB} = \left(\frac{12}{13}, 0, \frac{18}{13}\right). $

The square of the distance $(PB)^2$ is:

$ \left(\frac{12}{13}\right)^2 + \left(0\right)^2 + \left(\frac{18}{13}\right)^2 = \frac{144}{169} + \frac{324}{169} = \frac{468}{169}. $

Thus, $26 \alpha (PB)^2$ is:

$ 26 \times 3 \times \frac{468}{169} = 216. $ 

So, the final value is 216.

</details>

---

### Q66. (JEE ADVANCED 2025 · medium)

Let $L_1$ be the line of intersection of the planes given by the equations

$2x + 3y + z = 4$ and $x + 2y + z = 5$.

Let $L_2$ be the line passing through the point $P(2, -1, 3)$ and parallel to $L_1$. Let $M$ denote the plane given by the equation

$2x + y - 2z = 6$.

Suppose that the line $L_2$ meets the plane $M$ at the point $Q$. Let $R$ be the foot of the perpendicular drawn from $P$ to the plane $M$.

Then which of the following statements is (are) TRUE?

A. The length of the line segment $PQ$ is $9\sqrt{3}$
B. The length of the line segment $QR$ is $15$
C. The area of $\triangle PQR$ is $\dfrac{3}{2}\sqrt{234}$
D. The acute angle between the line segments $PQ$ and $PR$ is $\cos^{-1}\left(\dfrac{1}{2\sqrt{3}}\right)$

**Answer:** A

<details><summary>Solution</summary>

To find the line of intersection $ L_1 $ of the two planes given by the equations $ 2x + 3y + z = 4 $ and $ x + 2y + z = 5 $, we use these equations to obtain the line in standard form:

$ \begin{aligned} & L_1: 2x + 3y + z = 4 \\ & x + 2y + z = 5  \end{aligned} $

Solving these equations gives us the line $ L_1 $ in standard form:

$ \frac{x+7}{1} = \frac{y-6}{-1} = \frac{z}{1} $

For the line $ L_2 $ that passes through the point $ P(2, -1, 3) $ and is parallel to $ L_1 $, the equation is:

$ \frac{x-2}{1} = \frac{y+1}{-1} = \frac{z-3}{1} $

The equation of the plane $ M $ is:

$ 2x + y - 2z = 6 $

To find the coordinates of the point $ Q $ where $ L_2 $ meets the plane $ M $, assume the coordinates of $ Q $ are $ (\lambda+2, -\lambda-1, \lambda+3) $. Since $ Q $ lies on the plane $ M $, substituting these into the equation of the plane gives:

$ 2(\lambda+2) + (-\lambda-1) - 2(\lambda+3) = 6 $

Solving, we find:

$ \lambda = -9 $

Thus, the coordinates of $ Q $ are $ (-7, 8, -6) $.

For the foot of the perpendicular $ R(x_1, y_1, z_1) $ from $ P $ to the plane $ M $, using the formula for the distance from a point to a plane:

$ \frac{x_1-2}{2} = \frac{y_1+1}{1} = \frac{z_1-3}{-2} = \frac{-(4-1-6-6)}{9} $

The solution provides the coordinates of $ R $ as $ (4, 0, 1) $.

![](https://app-content.cdn.examgoal.net/fly/@width/image/jaoe38c1mb2gbpkj/0064fc5a-6776-4b76-8e87-4530f7a8f339/31c8e830-38bd-11f0-b6a5-9d73f07d03e8/file-jaoe38c1mb2gbpkk.png?format=png)

Calculating the line segments:

$ PQ = 9\sqrt{3} $ units

$ QR = \sqrt{234} $ units

$ PR = 3 $ units

For the acute angle $ \theta $ between $ PQ $ and $ PR $:

$ \cos \theta = \frac{1}{3 \sqrt{3}} $

$ \sin \theta = \sqrt{\frac{26}{27}} $

The area of triangle $ \triangle PQR $ is given by:

$ \text{Area} = \frac{1}{2} \times PQ \times PR \times \sin \theta = \frac{3}{2} \sqrt{234} \text{ square units} $

</details>

---

### Q67. (JEE MAIN 2024 · medium)

Consider the line $$\mathrm{L}$$ passing through the points $$(1,2,3)$$ and $$(2,3,5)$$. The distance of the point $$\left(\frac{11}{3}, \frac{11}{3}, \frac{19}{3}\right)$$ from the line $$\mathrm{L}$$ along the line $$\frac{3 x-11}{2}=\frac{3 y-11}{1}=\frac{3 z-19}{2}$$ is equal to

A. 6
B. 3
C. 5
D. 4

**Answer:** B

<details><summary>Solution</summary>

$$L: \frac{x-1}{1}=\frac{y-2}{1}=\frac{z-3}{2}=\mu$$

Measured along $$L_2: \frac{x-\frac{11}{3}}{\frac{2}{3}}=\frac{y-\frac{11}{3}}{\frac{1}{3}}=\frac{z-\frac{19}{3}}{\frac{2}{3}}=\lambda$$

Any point on $$L_1:(\mu+1, \mu+2,2 \mu+3)$$

Any point on $$L_2\left(\frac{2}{3} \lambda+\frac{11}{3}, \frac{\lambda}{3}+\frac{11}{3}, \frac{2}{3} \lambda+\frac{19}{3}\right)$$

![](https://app-content.cdn.examgoal.net/image/1lw1mpu79/db1f9115-bd83-4afa-bbc1-7bdbc6f490b3/2a21d550-0f52-11ef-91cd-f19f7dc20f18/file-1lw1mpu7a.png)

Now

$$\begin{aligned}
& \mu+1=\frac{2}{3} \lambda+\frac{11}{3} \\
& \frac{\mu+2=\frac{\lambda}{3}+\frac{11}{3}}{\lambda=-3} \\
& \mu=\frac{2}{3} \\
\end{aligned}$$

$$\begin{aligned}
& \text { Point on } L=\left(\frac{5}{3}, \frac{8}{3}, \frac{13}{3}\right) \\
& d=\sqrt{\left(\frac{11}{3}-\frac{5}{3}\right)^2+\left(\frac{8}{3}-\frac{11}{3}\right)^2+\left(\frac{19}{3}-\frac{13}{3}\right)^2} \\
& d=\sqrt{4+1+4} \\
& d=3
\end{aligned}$$

</details>

---

### Q68. (JEE MAIN 2024 · medium)

The shortest distance between the lines $$\frac{x-3}{4}=\frac{y+7}{-11}=\frac{z-1}{5}$$ and $$\frac{x-5}{3}=\frac{y-9}{-6}=\frac{z+2}{1}$$ is:

A. $$\frac{185}{\sqrt{563}}$$
B. $$\frac{187}{\sqrt{563}}$$
C. $$\frac{178}{\sqrt{563}}$$
D. $$\frac{179}{\sqrt{563}}$$

**Answer:** B

<details><summary>Solution</summary>

Given lines are

$$\frac{x-3}{4}=\frac{y-(-7)}{-11}=\frac{z-1}{5}$$ and

$$\frac{x-5}{3}=\frac{y-9}{-6}=\frac{z-(-2)}{1}$$

Shortest distance between two lines,

$$\begin{aligned}
& d=\frac{\left|\left(\vec{a}_2-\vec{a}_1\right) \cdot\left(\vec{b}_1 \times \vec{b}_2\right)\right|}{\left|\left(\vec{b}_1 \times \vec{b}_2\right)\right|} \\
& \vec{a}_2-\vec{a}_1=2 \hat{i}+16 \hat{j}-3 \hat{k} \text { and } \\
& \vec{b}_1 \times \vec{b}_2=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
4 & -11 & 5 \\
3 & -6 & 1
\end{array}\right|=19 \hat{i}+11 \hat{j}+9 \hat{k} \\
& \therefore \quad d=\frac{187}{\sqrt{563}}
\end{aligned}$$

</details>

---

### Q69. (JEE MAIN 2024 · hard)

Let the line $$\mathrm{L}$$ intersect the lines $$x-2=-y=z-1,2(x+1)=2(y-1)=z+1$$ and be parallel to the line $$\frac{x-2}{3}=\frac{y-1}{1}=\frac{z-2}{2}$$. Then which of the following points lies on $$\mathrm{L}$$ ?

A. $$\left(-\frac{1}{3}, 1,-1\right)$$
B. $$\left(-\frac{1}{3},-1,1\right)$$
C. $$\left(-\frac{1}{3},-1,-1\right)$$
D. $$\left(-\frac{1}{3}, 1,1\right)$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& L_1: \frac{x-2}{1}=\frac{y}{-1}=\frac{z-1}{1}=\lambda \\
& L_2: \frac{x+1}{(1 / 2)}=\frac{y-1}{(1 / 2)}=\frac{z+1}{1}=\mu
\end{aligned}$$

Any point of $$L_1$$ and $$L_2$$ will be $$(\lambda+2,-\lambda, \lambda+1)$$ and
$$\left(\frac{\mu}{2}-1, \frac{\mu}{2}+1, \mu-1\right)$$

Now Dr of line $$$$

Now $$\frac{\lambda-\frac{\mu}{3}+3}{3}=\frac{-\lambda-\frac{\mu}{2}-1}{1}=\frac{\lambda-\mu+2}{2}$$

$$\left. {\matrix{
   {\lambda  - {\mu  \over 3} + 3 =  - 3\lambda  - {{3\mu } \over 2} - 3\,\,\,...(1)}  \cr 
   {2\left( {\lambda  - {\mu  \over 3} + 3} \right) = 3(\lambda  - \mu  + 2)\,\,...(2)}  \cr 

 } } \right\}\lambda  = {{ - 4} \over 3},\mu  = {{ - 2} \over 3}$$

$$\therefore \quad$$ Points will be $$\left(\frac{2}{3}, \frac{4}{3}, \frac{-1}{3}\right)$$ and $$\left(\frac{-4}{3}, \frac{2}{3}, \frac{-5}{3}\right)$$

$$\therefore \quad L$$ will be $$\frac{x-\frac{2}{3}}{3}=\frac{y-\frac{4}{3}}{1}=\frac{z+\frac{1}{3}}{2}$$

$$\therefore \quad\left(\frac{-1}{3}, 1,-1\right)$$ will satisfy $$L$$

</details>

---

### Q70. (JEE MAIN 2024 · medium)

If the shortest distance between the lines $$\frac{x-\lambda}{2}=\frac{y-4}{3}=\frac{z-3}{4}$$ and $$\frac{x-2}{4}=\frac{y-4}{6}=\frac{z-7}{8}$$ is $$\frac{13}{\sqrt{29}}$$, then a value of $$\lambda$$ is :

A. $$\frac{13}{25}$$
B. 1
C. $$-$$1
D. $$-\frac{13}{25}$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \vec{l}_1=2 \hat{i}+3 \hat{j}+4 \hat{k} \\
& \vec{l}_2=4 \hat{i}+6 \hat{j}+8 \hat{k}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lw4lkbz1/158cd7a8-1619-430b-bf76-8b2ddd399871/01d314d0-10f4-11ef-8553-fdfc6347789d/file-1lw4lkbz2.png)

$$S . D .=\frac{|(2 \hat{i}+3 \hat{j}+4 \hat{k}) \times((\lambda-2) \hat{i}-4 \hat{k})|}{|2 \hat{i}+3 \hat{j}+4 \hat{k}|}$$

$$\begin{aligned}
& \left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
2 & 3 & 4 \\
\lambda-2 & 0 & -4
\end{array}\right|=-12 \hat{i}-\hat{j}(-8-4 \lambda+8)+\hat{k}(6-3 \lambda) \\
& =-12 \hat{i}+4 \lambda \hat{j}+(6-3 \lambda) \hat{k} \\
& \frac{\sqrt{144+16 \lambda^2+(6-3 \lambda)^2}}{\sqrt{29}}=\frac{13}{\sqrt{29}} \\
& 144+16 \lambda^2+(6-3 \lambda)^2=169 \\
& \Rightarrow 16 \lambda^2+9 \lambda^2+36-36 \lambda+144-169=0 \\
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow 25 \lambda^2-36 \lambda+11=0 \\
& \Rightarrow 25 \lambda^2-25 \lambda-11 \lambda+11=0 \\
& \Rightarrow(25 \lambda-11)(\lambda-1)=0 \\
& \Rightarrow \lambda=1, \frac{11}{25}
\end{aligned}$$

</details>

---

### Q71. (JEE MAIN 2024 · medium)

Let $$P(x, y, z)$$ be a point in the first octant, whose projection in the $$x y$$-plane is the point $$Q$$. Let $$O P=\gamma$$; the angle between $$O Q$$ and the positive $$x$$-axis be $$\theta$$; and the angle between $$O P$$ and the positive $$z$$-axis be $$\phi$$, where $$O$$ is the origin. Then the distance of $$P$$ from the $$x$$-axis is

A. $$\gamma \sqrt{1-\sin ^2 \phi \cos ^2 \theta}$$
B. $$\gamma \sqrt{1+\cos ^2 \theta \sin ^2 \phi}$$
C. $$\gamma \sqrt{1+\cos ^2 \phi \sin ^2 \theta}$$
D. $$\gamma \sqrt{1-\sin ^2 \theta \cos ^2 \phi}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \overrightarrow{O P}=x \hat{i}+y \hat{j}+z \hat{k} \\
& \overrightarrow{O Q}=x \hat{i}+y \hat{j} \\
& |O P|=\gamma=\sqrt{x^2+y^2+z^2} \\
& \cos \theta=\frac{x}{\sqrt{x^2+y^2}} \Rightarrow \cos ^2 \theta=\frac{x^2}{\gamma^2-z^2}=\frac{x^2}{\gamma^2-\gamma^2 \cos ^2 \phi} \\
& \cos \phi=\frac{z}{\sqrt{x^2+y^2+z^2}}=\frac{z}{\gamma} \\
& \text { Distance of } P \text { from } x \text {-axis }=\sqrt{y^2+z^2} \\
& d=\sqrt{\gamma^2-x^2} \\
& \Rightarrow x^2=\gamma^2 \sin ^2 \phi \cos ^2 \theta \\
& \Rightarrow d=\sqrt{\gamma^2-\gamma^2 \sin ^2 \phi \cos ^2 \theta} \\
& =\gamma \sqrt{1-\sin ^2 \phi \cos ^2 \theta}
\end{aligned}$$

</details>

---

### Q72. (JEE MAIN 2024 · medium)

If the shortest distance between the lines

$$\begin{array}{ll}
L_1: \vec{r}=(2+\lambda) \hat{i}+(1-3 \lambda) \hat{j}+(3+4 \lambda) \hat{k}, & \lambda \in \mathbb{R} \\
L_2: \vec{r}=2(1+\mu) \hat{i}+3(1+\mu) \hat{j}+(5+\mu) \hat{k}, & \mu \in \mathbb{R}
\end{array}$$

is $$\frac{m}{\sqrt{n}}$$, where $$\operatorname{gcd}(m, n)=1$$, then the value of $$m+n$$ equals

A. 384
B. 387
C. 390
D. 377

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& L_1: \vec{r}=(2+\lambda) \hat{i}+(1-3 \lambda) \hat{j}+(3+4 \lambda) \hat{k} \\
& L_1=2 \hat{i}+\hat{j}+3 \hat{k}+\lambda(\hat{i}-3 \hat{j}+4 \hat{k}) \\
& L_2: \vec{r}=2 \hat{i}+3 \hat{j}+5 \hat{k}+\mu(2 \hat{i}+3 \hat{j}+\hat{k}) \\
& \vec{a}_1=2 \hat{i}+\hat{j}+3 \hat{k} \\
& \vec{a}_2=2 \hat{i}+3 \hat{j}+5 \hat{k} \\
& \vec{a}_2-\vec{a}_1=2 \hat{j}+2 \hat{k} \\
& \vec{b}_1=\hat{i}-3 \hat{j}+4 \hat{k}, \vec{b}_2=2 \hat{i}+3 \hat{j}+\hat{k} \\
& \vec{b}_1 \times \vec{b}_2=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
1 & -3 & 4 \\
2 & 3 & 1
\end{array}\right|
\end{aligned}$$

$$\begin{aligned}
& \hat{i}(-3-12)-\hat{j}(1-8)+\hat{k}(3+6) \\
& =-15 \hat{i}+7 \hat{j}+9 \hat{k} \\
& \left|\vec{b}_1 \times \vec{b}_2\right|=\sqrt{225+49+81} \\
& \left|\frac{\left(\vec{a}_2-\vec{a}_1\right) \cdot\left(\vec{b}_1 \times \vec{b}_2\right)}{\left|\vec{b}_1 \times \vec{b}_2\right|}\right|=\frac{14+18}{\sqrt{355}}=\frac{32}{\sqrt{355}} \\
& m+n=387
\end{aligned}$$

</details>

---

### Q73. (JEE MAIN 2024 · medium)

Let $$\mathrm{P}(\alpha, \beta, \gamma)$$ be the image of the point $$\mathrm{Q}(3,-3,1)$$ in the line $$\frac{x-0}{1}=\frac{y-3}{1}=\frac{z-1}{-1}$$ and $$\mathrm{R}$$ be the point $$(2,5,-1)$$. If the area of the triangle $$\mathrm{PQR}$$ is $$\lambda$$ and $$\lambda^2=14 \mathrm{~K}$$, then $$\mathrm{K}$$ is equal to :

A. 18
B. 81
C. 72
D. 36

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lwad7urv/960c0402-e139-4dd9-89a4-53df9b260717/11b135b0-1420-11ef-90c1-6758c45d5635/file-1lwad7urw.png)

$$\text { Line } L \Rightarrow \frac{x-0}{1}=\frac{y-3}{1}=\frac{z-1}{-1}=\mu$$

Point $$M(\mu, \mu+3,-\mu+1)$$

Direction vector of $$Q M=(\mu-3, \mu+6,-\mu)$$

Direction vector of line $$L=(1,1,-1)$$

Both direction vector are perpendicular so

$$\begin{aligned}
& 1 \times(\mu-3)+1 \times(\mu+6)-1 \times(-\mu)=0 \\
& \mu=-1
\end{aligned}$$

Point $$M(-1,2,2)$$ midpoint of $$P Q$$

So point $$P(\alpha, \beta, \gamma)=(-5,7,3)$$

Area of $$\triangle P Q R=\frac{1}{2}|\overrightarrow{P Q} \times \overrightarrow{Q R}|$$

$$\begin{aligned}
& \overrightarrow{P Q}=(8,-10,-2) \\
& \overrightarrow{Q R}=(-1,8,-2) \\
& \overrightarrow{P Q} \times \overrightarrow{Q R}=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
8 & -10 & -2 \\
-1 & 8 & -2
\end{array}\right|=36 \hat{i}+18 \hat{j}+54 \hat{k}
\end{aligned}$$

Area of $$\triangle P Q R=\lambda$$

$$\lambda=\frac{1}{2} \sqrt{(36)^2+(18)^2+(54)^2}$$

$$\begin{aligned}
& \lambda^2=\frac{1}{4}(4536) \\
& \lambda^2=1134 \\
& \lambda^2=14 K \text { (given) } \\
& 14 K=1134 \\
& K=\frac{1134}{14}=81 \\
& K=81
\end{aligned}$$

</details>

---

### Q74. (JEE MAIN 2024 · medium)

If $$A(3,1,-1), B\left(\frac{5}{3}, \frac{7}{3}, \frac{1}{3}\right), C(2,2,1)$$ and $$D\left(\frac{10}{3}, \frac{2}{3}, \frac{-1}{3}\right)$$ are the vertices of a quadrilateral $$A B C D$$, then its area is

A. $$\frac{4 \sqrt{2}}{3}$$
B. $$\frac{2 \sqrt{2}}{3}$$
C. $$\frac{5 \sqrt{2}}{3}$$
D. $$2 \sqrt{2}$$

**Answer:** A

<details><summary>Solution</summary>

$$A(3,1,-1), B\left(\frac{5}{3}, \frac{7}{3}, \frac{1}{3}\right), C(2,2,1), D\left(\frac{10}{3}, \frac{2}{3}, \frac{-1}{3}\right)$$ are vertices of a quadrilateral

$$\begin{aligned}
& \overrightarrow{A C}=(2 \hat{i}+2 \hat{j}+\hat{k})-(3 \hat{i}+\hat{j}-\hat{k}) \\
& =-\hat{i}+\hat{j}+2 \hat{k} \\
& \overrightarrow{B D}=\left(\frac{10}{3} \hat{i}+\frac{2}{3} \hat{j}-\frac{1}{3} \hat{k}\right)-\left(\frac{5}{3} \hat{i}+\frac{7}{3} \hat{j}+\frac{1}{3} \hat{k}\right) \\
& \overrightarrow{B D}=\frac{5}{3} \hat{i}-\frac{5}{3} \hat{j}-\frac{2}{3} \hat{k} \\
& \text { Area }=\frac{1}{2}|\overrightarrow{A C} \times \overrightarrow{B D}| \\
& =\frac{1}{2}\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
-1 & 1 & 2 \\
\frac{5}{3} & \frac{-5}{3} & \frac{-2}{3}
\end{array}\right| \\
& =\frac{1}{2} \sqrt{\left(\frac{8}{3}\right)^2+\left(\frac{8}{3}\right)^2}\left[\because \overrightarrow{A C} \times \overrightarrow{B D}=\frac{8}{3} \hat{i}+\frac{8}{3} \hat{j}\right] \\
& =\frac{1}{2} \times \frac{8}{3} \times \sqrt{2}=\frac{4 \sqrt{2}}{3} \\
\end{aligned}$$

</details>

---

### Q75. (JEE MAIN 2024 · easy)

The shortest distance between the lines $$\frac{x-3}{2}=\frac{y+15}{-7}=\frac{z-9}{5}$$ and $$\frac{x+1}{2}=\frac{y-1}{1}=\frac{z-9}{-3}$$ is

A. $$8 \sqrt{3}$$
B. $$6 \sqrt{3}$$
C. $$5 \sqrt{3}$$
D. $$4 \sqrt{3}$$

**Answer:** D

<details><summary>Solution</summary>

Given two lines are represented as:

$ \frac{x-3}{2} = \frac{y+15}{-7} = \frac{z-9}{5} $

and

$ \frac{x+1}{2} = \frac{y-1}{1} = \frac{z-9}{-3} $

The formula for the shortest distance between two lines is:

$ d = \frac{|\left(\vec{a}_2 - \vec{a}_1\right) \cdot \left(\vec{b}_1 \times \vec{b}_2\right)|}{|\vec{b}_1 \times \vec{b}_2|} $

From the given lines:

$ \vec{a}_1 = (3, -15, 9) $

$ \vec{a}_2 = (-1, 1, 9) $

$ \vec{b}_1 = (2, -7, 5) $

$ \vec{b}_2 = (2, 1, -3) $

Calculate the difference:

$ \vec{a}_2 - \vec{a}_1 = (-1-3, 1+15, 9-9) = (-4, 16, 0) $

Next, compute the cross product:

$ \vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & -7 & 5 \\ 2 & 1 & -3 \end{vmatrix}  = (16\hat{i} + 16\hat{j} + 16\hat{k}) $

The magnitude of the cross product is:

$ |\vec{b}_1 \times \vec{b}_2| = |(16\hat{i} + 16\hat{j} + 16\hat{k})| = 16\sqrt{3} $

Calculate the dot product:

$ (\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2) = (-4\hat{i} + 16\hat{j} + 0\hat{k}) \cdot (16\hat{i} + 16\hat{j} + 16\hat{k})  = -64 + 256 + 0 = 192 $

Finally, find the shortest distance:

$ d = \frac{|192|}{16\sqrt{3}} = \frac{192}{16\sqrt{3}} = 4\sqrt{3} $

Thus, the shortest distance is:

$ \boxed{4 \sqrt{3}} $

</details>

---

### Q76. (JEE MAIN 2024 · medium)

Let $$(\alpha, \beta, \gamma)$$ be the image of the point $$(8,5,7)$$ in the line $$\frac{x-1}{2}=\frac{y+1}{3}=\frac{z-2}{5}$$. Then $$\alpha+\beta+\gamma$$ is equal to :

A. 16
B. 20
C. 18
D. 14

**Answer:** D

<details><summary>Solution</summary>

$$(x, y, z) \equiv(2 \lambda+1,3 \lambda+1,5 \lambda+2)$$

![](https://app-content.cdn.examgoal.net/image/1lwenv6x5/39fb95d9-cd80-4c68-91b8-1f5c0166f573/d8931b90-167c-11ef-9070-f523f4c6bd4b/file-1lwenv6x6.png)

DR of $$P Q$$ :

$$(2 \lambda-7,3 \lambda-6,5 \lambda-5)$$

DR of line : $$(2,3,5)$$

$$\begin{array}{ll}
\therefore & 2(2 \lambda-7)+3(3 \lambda-6)+5(5 \lambda-5)=0 \\
\Rightarrow & \lambda=\frac{3}{2} \\
\therefore \quad & Q\left(4, \frac{7}{2}, \frac{19}{2}\right) \\
\therefore \quad & (\alpha, \beta, y) \equiv(0,2,12) \quad\left(Q \text { is mid point of } P \& P^{\prime}\right) \\
& \alpha+\beta+y \equiv 14
\end{array}$$

</details>

---

### Q77. (JEE MAIN 2024 · medium)

If the line $$\frac{2-x}{3}=\frac{3 y-2}{4 \lambda+1}=4-z$$ makes a right angle with the line $$\frac{x+3}{3 \mu}=\frac{1-2 y}{6}=\frac{5-z}{7}$$, then $$4 \lambda+9 \mu$$ is equal to :

A. 4
B. 13
C. 5
D. 6

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& L_1: \frac{x-2}{(-3)}=\frac{y-\frac{2}{3}}{\left(\frac{4 \lambda+1}{3}\right)}=\frac{}{(-1)} \\
& L_2: \frac{x+3}{3 \mu}=\frac{y-\frac{1}{2}}{-3}=\frac{z-5}{-7} \\
& \because L_1 \perp L_2 \\
& \Rightarrow(-3)(3 \mu)+\left(\frac{4 \lambda+1}{3}\right)(-3)+(-1)(-7)=0 \\
& -9 \mu-4 \lambda-1+7=0 \\
& \Rightarrow 4 \lambda+9 \mu=6 \\
&
\end{aligned}$$

</details>

---

### Q78. (JEE MAIN 2024 · medium)

Let $$\mathrm{d}$$ be the distance of the point of intersection of the lines $$\frac{x+6}{3}=\frac{y}{2}=\frac{z+1}{1}$$ and $$\frac{x-7}{4}=\frac{y-9}{3}=\frac{z-4}{2}$$ from the point $$(7,8,9)$$. Then $$\mathrm{d}^2+6$$ is equal to :

A. 75
B. 78
C. 72
D. 69

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& P_1:(3 k-6,2 k, k-1) \\
& P_2(4 \alpha+7,3 \alpha+9,2 \alpha+4) \\
& P_1 \equiv P_2 \\
& 3 k-6=4 \alpha+7 \Rightarrow 3 k-4 \alpha=13 \\
& 2 k=3 \alpha+9 \Rightarrow 2 k-3 \alpha=9 \\
& \therefore k=3, \alpha=-1 \\
& \therefore P_1:(3,6,2)
\end{aligned}$$

Distance of $$(3,6,2)$$ and $$(7,8,9)$$

$$\begin{aligned}
& =\sqrt{16+4+49}=\sqrt{69}=d \\
& d^2+6=69+6=75
\end{aligned}$$

</details>

---

### Q79. (JEE MAIN 2024 · medium)

Let $$\mathrm{P}$$ be the point of intersection of the lines $$\frac{x-2}{1}=\frac{y-4}{5}=\frac{z-2}{1}$$ and $$\frac{x-3}{2}=\frac{y-2}{3}=\frac{z-3}{2}$$. Then, the shortest distance of $$\mathrm{P}$$ from the line $$4 x=2 y=z$$ is

A. $$\frac{3 \sqrt{14}}{7}$$
B. $$\frac{5 \sqrt{14}}{7}$$
C. $$\frac{\sqrt{14}}{7}$$
D. $$\frac{6 \sqrt{14}}{7}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& L_1: \frac{x-2}{1}=\frac{y-4}{5}=\frac{z-2}{1} \\
& L_2: \frac{x-3}{2}=\frac{y-2}{3}=\frac{z-3}{2}
\end{aligned}$$

Point of intersection of $$L_1$$ and $$L_2$$ is $$(-1,1,-1)$$

Distance of point $$P$$ from $$L_3: 4 x=2 y=z$$

$$L_3: \frac{x}{\frac{1}{4}}=\frac{y}{\frac{1}{2}}=\frac{z}{1}$$

![](https://app-content.cdn.examgoal.net/image/1lwhgb1g0/feeaa3f8-43fb-402d-a95e-980c0569abe3/a234b100-1805-11ef-b156-f754785ad3ce/file-1lwhgb1g1.png)

Any point on $$L_3$$ be

$$\begin{aligned}
& \left(\frac{\lambda}{4}, \frac{\lambda}{2}, \lambda\right) \\
& P R:\left\langle\frac{\lambda}{4}+1, \frac{\lambda}{2}-1, \lambda+1\right\rangle \\
& \because P R \perp\left\langle\frac{1}{4}, \frac{1}{2}, 1\right\rangle
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow\left(\frac{\lambda}{4}+1\right) \frac{1}{4}+\frac{1}{2}\left(\frac{\lambda}{2}-1\right)+\lambda+1=0 \\
& \quad \frac{\lambda}{16}+\frac{1}{4}+\frac{\lambda}{4}-\frac{1}{2}+\lambda+1=0 \\
& \Rightarrow \quad \lambda=\frac{-4}{7} \\
& \therefore \quad R\left(\frac{-1}{7}, \frac{-2}{7}, \frac{-4}{7}\right) \\
& \text { Now } R P: \sqrt{\left(\frac{-1}{7}+1\right)^2+\left(\frac{-2}{7}-1\right)^2+\left(\frac{-4}{7}+1\right)^2} \\
& \quad=\sqrt{\frac{36}{49}+\frac{81}{49}+\frac{9}{49}}=\frac{\sqrt{126}}{7}=\frac{3 \sqrt{14}}{7}
\end{aligned}$$

</details>

---

### Q80. (JEE MAIN 2024 · medium)

Let the point, on the line passing through the points $$P(1,-2,3)$$ and $$Q(5,-4,7)$$, farther from the origin and at a distance of 9 units from the point $$P$$, be $$(\alpha, \beta, \gamma)$$. Then $$\alpha^2+\beta^2+\gamma^2$$ is equal to :

A. 150
B. 155
C. 160
D. 165

**Answer:** B

<details><summary>Solution</summary>

Line through $$P Q$$

$$\frac{x-1}{4}=\frac{y+2}{-2}=\frac{z-3}{4}$$

Any point on $$P Q$$. be $$R(4 \lambda+1,-2 \lambda-2,4 \lambda+3)$$

$$P R=9$$ unit

$$(P R)^2=81$$

$$(4 \lambda+1-1)^2+(-2 \lambda-2+2)^2+(4 \lambda+3-3)^2=81$$

$$16 \lambda^2+4 \lambda^2+16 \lambda^2=81$$

$$36 \lambda^2=81$$

$$\lambda= \pm \frac{9}{6}= \pm \frac{3}{2}$$

$$\therefore R$$ can be $$(7,-5,9)$$ or $$(-5,1,-3)$$

Distance from origin for both points be $$\sqrt{49+25+81}$$ and $$\sqrt{25+1+9}=\sqrt{35}$$

$$\therefore$$ Distance of $$(7,-5,9)$$ is farthest from origin

$$\therefore(\alpha, \beta, \gamma)=(7,-5,9)$$

Now $$7^2+(-5)^2+9^2=155$$

</details>

---

### Q81. (JEE MAIN 2024 · medium)

Consider a $\triangle A B C$ where $A(1,3,2), B(-2,8,0)$ and $C(3,6,7)$. If the angle bisector of $\angle B A C$ meets
the line $B C$ at $D$, then the length of the projection of the vector $\overrightarrow{A D}$ on the vector $\overrightarrow{A C}$ is :

A. $\frac{37}{2 \sqrt{38}}$
B. $\sqrt{19}$
C. $\frac{39}{2 \sqrt{38}}$
D. $\frac{\sqrt{38}}{2}$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsqeg6dq/195e875b-1d41-47ba-b7a7-6f56da027c9a/8f22c6e0-cdc0-11ee-9f50-677e7e372eae/file-6y3zli1lsqeg6dr.png)

$D$ divides $B C$ in ratio $1: 1$

$$
D:\left(\frac{1}{2}, 7, \frac{7}{2}\right)
$$

$\begin{aligned} & \overrightarrow{A D}=\left(\frac{1}{2}-1\right) \hat{i}+(7-3) \hat{j}+\left(\frac{7}{2}-2\right) \hat{k} \\\\ & =-\frac{1}{2} \hat{i}+4 \hat{j}+\frac{3}{2} \hat{k} \\\\ & \overrightarrow{A C}=2 \hat{i}+3 \hat{j}+5 \hat{k}\end{aligned}$

Projection of $\overrightarrow{A D}$ on $\overrightarrow{A C}$

$$
=\frac{-1+12+\frac{15}{2}}{\sqrt{4+9+25}}=\frac{37}{2 \sqrt{38}}
$$

</details>

---

### Q82. (JEE MAIN 2024 · medium)

Let $\mathrm{P}$ and $\mathrm{Q}$ be the points on the line $\frac{x+3}{8}=\frac{y-4}{2}=\frac{z+1}{2}$ which are at a distance of 6 units from the point $\mathrm{R}(1,2,3)$. If the centroid of the triangle PQR is $(\alpha, \beta, \gamma)$, then $\alpha^2+\beta^2+\gamma^2$ is :

A. 18
B. 24
C. 26
D. 36

**Answer:** A

<details><summary>Solution</summary>

Any point on line $\frac{x+3}{8}=\frac{y-4}{2}=\frac{z+1}{2}$ 

can be taken as $(8 \lambda-3,2 \lambda+4,2 \lambda-1)$

 If at a distance of 6 units from $R(1,2,3)$

$$
\begin{aligned}
& \Rightarrow(8 \lambda-3-1)^2+(2 \lambda+4-2)^2+(2 \lambda-1-3)^2=36 \\\\
& \left.\Rightarrow \lambda^2-\lambda=0 \text { \{on simplification }\right\} \\\\
& \Rightarrow \lambda=0, \lambda=1
\end{aligned}
$$

Here $P \& Q$ are $(-3,4,-1)$ and $(5,6,1)$ Centroid of $\triangle P Q R$

$$
\begin{aligned}
& (\alpha, \beta, \gamma) \equiv\left(\frac{5-3+1}{3}, \frac{6+4+2}{3}, \frac{1-1+3}{3}\right) \\\\
& \Rightarrow \alpha=1, \beta=4, \gamma=1 \\\\
& \Rightarrow \alpha^2+\beta^2+\gamma^2=18
\end{aligned}
$$

</details>

---

### Q83. (JEE MAIN 2024 · medium)

If the mirror image of the point $P(3,4,9)$ in the line 

$\frac{x-1}{3}=\frac{y+1}{2}=\frac{z-2}{1}$ is $(\alpha, \beta, \gamma)$, then 14 $(\alpha+\beta+\gamma)$ is :

A. 102
B. 138
C. 132
D. 108

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsohd1pb/c1eafb9f-de3f-4c37-82e0-908506938702/622ee6f0-ccb2-11ee-aa98-13f456b8f7af/file-6y3zli1lsohd1pc.png)

$\begin{aligned} & \overrightarrow{\mathrm{PN}}. \overrightarrow{\mathrm{b}}=0\\\\ & 3(3 \lambda-2)+2(2 \lambda-5)+(\lambda-7)=0 \\\\ & 14 \lambda=23 \Rightarrow \lambda=\frac{23}{14}\end{aligned}$

$\begin{aligned} & \mathrm{N}\left(\frac{83}{14}, \frac{32}{14}, \frac{51}{14}\right) \\\\ & \therefore \frac{\alpha+3}{2}=\frac{83}{14} \Rightarrow \alpha=\frac{62}{7}\end{aligned}$

$\begin{aligned} & \frac{\beta+4}{2}=\frac{32}{14} \Rightarrow \beta=\frac{4}{7} \\\\ & \frac{\gamma+9}{2}=\frac{51}{14} \Rightarrow \gamma=\frac{-12}{7}\end{aligned}$

Now, $14(\alpha+\beta+\gamma)=14\left(\frac{62+4-12}{7}\right)=108$

</details>

---

### Q84. (JEE MAIN 2024 · medium)

If the shortest distance between the lines 

$\frac{x-\lambda}{-2}=\frac{y-2}{1}=\frac{z-1}{1}$ and $\frac{x-\sqrt{3}}{1}=\frac{y-1}{-2}=\frac{z-2}{1}$ is 1 , then the sum of all possible values of $\lambda$ is :

A. 0
B. $2 \sqrt{3}$
C. $3 \sqrt{3}$
D. $-2 \sqrt{3}$

**Answer:** B

<details><summary>Solution</summary>

Given the two lines:

$$ L_1: \frac{x-\lambda}{-2} = \frac{y-2}{1} = \frac{z-1}{1} $$

$$ L_2: \frac{x-\sqrt{3}}{1} = \frac{y-1}{-2} = \frac{z-2}{1} $$

We observe that these lines are not parallel as their directional vectors are not proportional. The directional vector for $L_1$ is $(-2,1,1)$ and for $L_2$ is $(1,-2,1)$. The shortest distance between two skew (non-intersecting and non-parallel) lines in the three-dimensional space is along the line that is perpendicular to both lines. This implies we can find a vector that is perpendicular to both directional vectors by taking their cross product.

The directional vector for $L_1$ is $d_1 = \langle -2, 1, 1 \rangle$, and for $L_2$ is $d_2 = \langle 1, -2, 1 \rangle$. The cross product of $d_1$ and $d_2$, which will be perpendicular to both lines, is given by:

$$ d = d_1 \times d_2 = \left| \begin{matrix}

\mathbf{i} & \mathbf{j} & \mathbf{k} \\

-2 & 1 & 1 \\
1 & -2 & 1 \\

\end{matrix} \right| $$

Expanding the determinate gives:

$$ d = \mathbf{i}((1)(1) - (1)(-2)) - \mathbf{j}((-2)(1) - (1)(1)) + \mathbf{k}((-2)(-2) - (1)(1)) $$

$$ d = \mathbf{i}(1 + 2) - \mathbf{j}(-2 - 1) + \mathbf{k}(4 - 1) $$

$$ d = 3\mathbf{i} + 3\mathbf{j} + 3\mathbf{k} $$

$$ d = \langle 3, 3, 3 \rangle $$

The shortest distance $D$ between the two lines can then be given by the formula:

$$ D = \frac{\left| (\mathbf{a_2} - \mathbf{a_1}) \cdot d \right|}{\|d\|} $$

Where $\mathbf{a_1}$ and $\mathbf{a_2}$ are position vectors to any points on line $L_1$ and line $L_2$, respectively, and '$\cdot$' denotes the dot product.

From the lines' equations, we can choose a point on each line (when the parameter is zero). Thus, for $L_1$, let's choose the point $A(\lambda, 2, 1)$, and for $L_2$, let's choose the point $B(\sqrt{3}, 1, 2)$. These points correspond to the vectors $\mathbf{a_1} = \langle \lambda, 2, 1 \rangle$ and $\mathbf{a_2} = \langle \sqrt{3}, 1, 2 \rangle$, respectively.

The vector $\mathbf{a_2} - \mathbf{a_1}$ is:

$$ \mathbf{a_2} - \mathbf{a_1} = \langle \sqrt{3}, 1, 2 \rangle - \langle \lambda, 2, 1 \rangle $$

$$ \mathbf{a_2} - \mathbf{a_1} = \langle \sqrt{3} - \lambda, 1 - 2, 2 - 1 \rangle $$

$$ \mathbf{a_2} - \mathbf{a_1} = \langle \sqrt{3} - \lambda, -1, 1 \rangle $$

We can now substitute this, along with $d$, into the distance formula:

$$ D = \frac{\left| (\langle \sqrt{3} - \lambda, -1, 1 \rangle) \cdot \langle 3, 3, 3 \rangle \right|}{\|\langle 3, 3, 3 \rangle\|} $$

$$ D = \frac{\left| 3(\sqrt{3} - \lambda) + 3(-1) + 3(1) \right|}{\sqrt{3^2 + 3^2 + 3^2}} $$

$$ D = \frac{\left| 3\sqrt{3} - 3\lambda - 3 + 3 \right|}{\sqrt{27}} $$

$$ D = \frac{\left| 3\sqrt{3} - 3\lambda \right|}{3\sqrt{3}} $$

$$ D = \frac{\left| \sqrt{3} - \lambda \right|}{\sqrt{3}} $$

Given that the shortest distance $D$ between the lines is 1, we can equate the above result to 1, and solve for $\lambda$:

$$ \frac{\left| \sqrt{3} - \lambda \right|}{\sqrt{3}} = 1 $$

$$ \left| \sqrt{3} - \lambda \right| = \sqrt{3} $$

This absolute value equation gives us two possible cases:

Case 1: $\sqrt{3} - \lambda = \sqrt{3}$, which gives $\lambda = 0$.

Case 2: $\sqrt{3} - \lambda = -\sqrt{3}$, which gives $\lambda = 2\sqrt{3}$.

Therefore, the sum of all possible values of $\lambda$ is:

$$ \lambda_{sum} = \lambda_1 + \lambda_2 = 0 + 2\sqrt{3} = 2\sqrt{3} $$

Hence, option B ($2 \sqrt{3}$) is the correct answer.

</details>

---

### Q85. (JEE MAIN 2024 · medium)

Let $$(\alpha, \beta, \gamma)$$ be the mirror image of the point $$(2,3,5)$$ in the line $$\frac{x-1}{2}=\frac{y-2}{3}=\frac{z-3}{4}$$. Then, $$2 \alpha+3 \beta+4 \gamma$$ is equal to

A. 32
B. 31
C. 33
D. 34

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsjwr9eg/7ae9597b-3dbe-4745-92d2-f1eee5f94c62/ab25ed80-ca2e-11ee-8854-3b5a6c9e9092/file-6y3zli1lsjwr9eh.png)

$$\begin{aligned}
& \because \overrightarrow{\mathrm{PR}} \perp(2,3,4) \\
& \therefore \overrightarrow{\mathrm{PR}} \cdot(2,3,4)=0 \\
& (\alpha-2, \beta-3, \gamma-5) \cdot(2,3,4)=0 \\
& \Rightarrow 2 \alpha+3 \beta+4 \gamma=4+9+20=33
\end{aligned}$$

</details>

---

### Q86. (JEE MAIN 2024 · medium)

The shortest distance, between lines $$L_1$$ and $$L_2$$, where $$L_1: \frac{x-1}{2}=\frac{y+1}{-3}=\frac{z+4}{2}$$ and $$L_2$$ is the line, passing through the points $$\mathrm{A}(-4,4,3), \mathrm{B}(-1,6,3)$$ and perpendicular to the line $$\frac{x-3}{-2}=\frac{y}{3}=\frac{z-1}{1}$$, is

A. $$\frac{141}{\sqrt{221}}$$
B. $$\frac{24}{\sqrt{117}}$$
C. $$\frac{42}{\sqrt{117}}$$
D. $$\frac{121}{\sqrt{221}}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{L}_2=\frac{\mathrm{x}+4}{3}=\frac{\mathrm{y}-4}{2}=\frac{\mathrm{z}-3}{0} \\
& \therefore \mathrm{S} . \mathrm{D}=\frac{\left|\begin{array}{ccc}
\mathrm{x}_2-\mathrm{x}_1 & \mathrm{y}_2-\mathrm{y}_1 & \mathrm{z}_2-\mathrm{z}_1 \\
2 & -3 & 2 \\
3 & 2 & 0
\end{array}\right|}{\left|\overrightarrow{\mathrm{n}_1} \times \overrightarrow{\mathrm{n}_2}\right|} \\
& =\frac{\left|\begin{array}{ccc}
5 & -5 & -7 \\
2 & -3 & 2 \\
3 & 2 & 0
\end{array}\right|}{\left|\overrightarrow{\mathrm{n}_1} \times \overrightarrow{\mathrm{n}_2}\right|} \\
& =\frac{141}{|-4 \hat{\mathrm{i}}+6 \hat{\mathrm{j}}+13 \hat{\mathrm{k}}|} \\
& =\frac{141}{\sqrt{16+36+169}} \\
& =\frac{141}{\sqrt{221}}
\end{aligned}$$

</details>

---

### Q87. (JEE MAIN 2024 · medium)

Let $$L_1: \vec{r}=(\hat{i}-\hat{j}+2 \hat{k})+\lambda(\hat{i}-\hat{j}+2 \hat{k}), \lambda \in \mathbb{R}$$,

$$L_2: \vec{r}=(\hat{j}-\hat{k})+\mu(3 \hat{i}+\hat{j}+p \hat{k}), \mu \in \mathbb{R} \text {, and } L_3: \vec{r}=\delta(\ell \hat{i}+m \hat{j}+n \hat{k}), \delta \in \mathbb{R}$$

be three lines such that $$L_1$$ is perpendicular to $$L_2$$ and $$L_3$$ is perpendicular to both $$L_1$$ and $$L_2$$. Then, the point which lies on $$L_3$$ is

A. $$(1,7,-4)$$
B. $$(1,-7,4)$$
C. $$(-1,7,4)$$
D. $$(-, 1-7,4)$$

**Answer:** C

<details><summary>Solution</summary>

$$\mathrm{L}_1 \perp \mathrm{L}_2 \quad \mathrm{~L}_3 \perp \mathrm{L}_1, \mathrm{~L}_2$$

$$\begin{aligned}
& 3-1+2 \mathrm{P}=0 \\
& \mathrm{P}=-1 \\
& \left|\begin{array}{ccc}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
1 & -1 & 2 \\
3 & 1 & -1
\end{array}\right|=-\hat{\mathrm{i}}+7 \hat{\mathrm{j}}+4 \hat{\mathrm{k}} \\
& \therefore(-\delta, 7 \delta, 4 \delta) \text { will lie on } \mathrm{L}_3
\end{aligned}$$

For $$\delta=1$$ the point will be $$(-1,7,4)$$

</details>

---

### Q88. (JEE MAIN 2024 · medium)

Let $$(\alpha, \beta, \gamma)$$ be the foot of perpendicular from the point $$(1,2,3)$$ on the line $$\frac{x+3}{5}=\frac{y-1}{2}=\frac{z+4}{3}$$. Then $$19(\alpha+\beta+\gamma)$$ is equal to :

A. 99
B. 102
C. 101
D. 100

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsqnidnf/3617c118-3469-40cf-b021-2c95fa43dbe8/fe8826b0-cde3-11ee-a0d3-7b75c4537559/file-6y3zli1lsqnidng.png)

Let foot $$P(5 k-3,2 k+1,3 k-4)$$

DR's $$\rightarrow$$ AP : $$5 \mathrm{k}-4,2 \mathrm{k}-1,3 \mathrm{k}-7$$

DR's $$\rightarrow$$ Line: $$5,2,3$$

Condition of perpendicular lines $$(25 k-20)+(4 k-2)+(9 k-21)=0$$

Then $$\mathrm{k}=\frac{43}{38}$$

Then $$19(\alpha+\beta+\gamma)=\mathbf{1 0 1}$$

</details>

---

### Q89. (JEE MAIN 2024 · medium)

Let $$A(2,3,5)$$ and $$C(-3,4,-2)$$ be opposite vertices of a parallelogram $$A B C D$$. If the diagonal $$\overrightarrow{\mathrm{BD}}=\hat{i}+2 \hat{j}+3 \hat{k}$$, then the area of the parallelogram is equal to :

A. $$\frac{1}{2} \sqrt{410}$$
B. $$\frac{1}{2} \sqrt{306}$$
C. $$\frac{1}{2} \sqrt{586}$$
D. $$\frac{1}{2} \sqrt{474}$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Area }=|\overrightarrow{\mathrm{AC}} \times \overrightarrow{\mathrm{BD}}| \\
& =\left|\begin{array}{ccc}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
5 & -1 & 7 \\
1 & 2 & 3
\end{array}\right| \\
& =\frac{1}{2}|-17 \hat{\mathrm{i}}-8 \hat{\mathrm{j}}+11 \hat{\mathrm{k}}|=\frac{1}{2} \sqrt{474}
\end{aligned}$$

</details>

---

### Q90. (JEE MAIN 2024 · easy)

Let $$\mathrm{P}(3,2,3), \mathrm{Q}(4,6,2)$$ and $$\mathrm{R}(7,3,2)$$ be the vertices of $$\triangle \mathrm{PQR}$$. Then, the angle $$\angle \mathrm{QPR}$$ is

A. $$\cos ^{-1}\left(\frac{7}{18}\right)$$
B. $$\frac{\pi}{6}$$
C. $$\cos ^{-1}\left(\frac{1}{18}\right)$$
D. $$\frac{\pi}{3}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsr8wgd3/6b24122f-fe39-4086-be4a-889687b965f8/a5aaee70-ce37-11ee-9412-cd4f9c6f2c40/file-6y3zli1lsr8wgd4.png)

Direction ratio of $$\mathrm{PR}=(4,1,-1)$$

Direction ratio of $$\mathrm{PQ}=(1,4,-1)$$

Now, $$\cos \theta=\left|\frac{4+4+1}{\sqrt{18} \cdot \sqrt{18}}\right|$$

$$\theta=\frac{\pi}{3}$$

</details>

---

### Q91. (JEE MAIN 2024 · medium)

Let $$O$$ be the origin and the position vectors of $$A$$ and $$B$$ be $$2 \hat{i}+2 \hat{j}+\hat{k}$$ and $$2 \hat{i}+4 \hat{j}+4 \hat{k}$$ respectively. If the internal bisector of $$\angle \mathrm{AOB}$$ meets the line $$\mathrm{AB}$$ at $$\mathrm{C}$$, then the length of $$O C$$ is

A. $$\frac{3}{2} \sqrt{34}$$
B. $$\frac{2}{3} \sqrt{31}$$
C. $$\frac{2}{3} \sqrt{34}$$
D. $$\frac{3}{2} \sqrt{31}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lt2yowkb/31073c70-5b0c-4f0f-80c0-62ea5ac61070/2035eab0-d4a9-11ee-bdd1-01c80c3e2d9a/file-1lt2yowkc.png)

$$\text { length of } O C=\frac{\sqrt{136}}{3}=\frac{2 \sqrt{34}}{3}$$

</details>

---

### Q92. (JEE MAIN 2024 · medium)

Let $$P Q R$$ be a triangle with $$R(-1,4,2)$$. Suppose $$M(2,1,2)$$ is the mid point of $$\mathrm{PQ}$$. The distance of the centroid of $$\triangle \mathrm{PQR}$$ from the point of intersection of the lines $$\frac{x-2}{0}=\frac{y}{2}=\frac{z+3}{-1}$$ and $$\frac{x-1}{1}=\frac{y+3}{-3}=\frac{z+1}{1}$$ is

A. 69
B. $$\sqrt{99}$$
C. $$\sqrt{69}$$
D. 9

**Answer:** C

<details><summary>Solution</summary>

Centroid $$G$$ divides MR in $$1: 2$$

$$\mathrm{G}(1,2,2)$$

Point of intersection $$A$$ of given lines is $$(2,-6,0)$$

$$\mathrm{AG}=\sqrt{69}$$

</details>

---

### Q93. (JEE MAIN 2024 · hard)

Let the image of the point $$(1,0,7)$$ in the line $$\frac{x}{1}=\frac{y-1}{2}=\frac{z-2}{3}$$ be the point $$(\alpha, \beta, \gamma)$$. Then which one of the following points lies on the line passing through $$(\alpha, \beta, \gamma)$$ and making angles $$\frac{2 \pi}{3}$$ and $$\frac{3 \pi}{4}$$ with $$y$$-axis and $$z$$-axis respectively and an acute angle with $$x$$-axis ?

A. $$(1,-2,1+\sqrt{2})$$
B. $$(3,-4,3+2 \sqrt{2})$$
C. $$(3,4,3-2 \sqrt{2})$$
D. $$(1,2,1-\sqrt{2})$$

**Answer:** C

<details><summary>Solution</summary>

$$\mathrm{L}_1=\frac{\mathrm{x}}{1}=\frac{\mathrm{y}-1}{2}=\frac{\mathrm{z}-2}{3}=\lambda$$

![](https://app-content.cdn.examgoal.net/image/1lt1toimr/45988a05-1bb2-47f1-9316-43cb63fa6ccd/bf271320-d408-11ee-b9d5-0585032231f0/file-1lt1toimt.png)

$$\begin{aligned}
& \mathrm{M}(\lambda, 1+2 \lambda, 2+3 \lambda) \\
& \overrightarrow{\mathrm{PM}}=(\lambda-1) \hat{\mathrm{i}}+(1+2 \lambda) \hat{\mathrm{j}}+(3 \lambda-5) \hat{\mathrm{k}}
\end{aligned}$$

$$\overrightarrow{\mathrm{PM}}$$ is perpendicular to line $$\mathrm{L}_1$$

$$\begin{aligned}
& \overrightarrow{\mathrm{PM}} \overrightarrow{\mathrm{b}}=0 \quad(\overrightarrow{\mathrm{b}}=\hat{\mathrm{i}}+2 \hat{\mathrm{j}}+3 \hat{\mathrm{k}}) \\
& \Rightarrow \lambda-1+4 \lambda+2+9 \lambda-15=0 \\
& 14 \lambda=14 \Rightarrow \lambda=1 \\
& \therefore \mathrm{M}=(1,3,5) \\
& \overrightarrow{\mathrm{Q}}=2 \overrightarrow{\mathrm{M}}-\overrightarrow{\mathrm{P}}[\mathrm{M} \text { is midpoint of } \overrightarrow{\mathrm{P}} \& \overrightarrow{\mathrm{Q}}]
\end{aligned}$$

$$\begin{aligned}
& \overrightarrow{\mathrm{Q}}=2 \hat{\mathrm{i}}+6 \hat{\mathrm{j}}+10 \hat{\mathrm{k}}-\hat{\mathrm{i}}-7 \hat{\mathrm{k}} \\
& \overrightarrow{\mathrm{Q}}=\hat{\mathrm{i}}+6 \hat{\mathrm{j}}+3 \hat{\mathrm{k}} \\
& \therefore(\alpha, \beta, \gamma)=(1,6,3)
\end{aligned}$$

Required line having direction cosine $$(l, \mathrm{~m}, \mathrm{n})$$

$$\begin{aligned}
& l^2+m^2+n^2=1 \\
& \Rightarrow l^2+\left(-\frac{1}{2}\right)^2+\left(-\frac{1}{\sqrt{2}}\right)^2=1
\end{aligned}$$

$$l^2=\frac{1}{4}$$

$$\therefore l=\frac{1}{2}$$ [Line make acute angle with $$\mathrm{x}$$-axis]

Equation of line passing through $$(1,6,3)$$ will be

$$\overrightarrow{\mathrm{r}}=(\hat{\mathrm{i}}+6 \hat{\mathrm{j}}+3 \hat{\mathrm{k}})+\mu\left(\frac{1}{2} \hat{\mathrm{i}}-\frac{1}{2} \hat{\mathrm{j}}-\frac{1}{\sqrt{2}} \hat{\mathrm{k}}\right)$$

Option (3) satisfying for $$\mu=4$$

</details>

---

### Q94. (JEE MAIN 2024 · medium)

The distance, of the point $(7,-2,11)$ from the line 

$\frac{x-6}{1}=\frac{y-4}{0}=\frac{z-8}{3}$ along the line $\frac{x-5}{2}=\frac{y-1}{-3}=\frac{z-5}{6}$, is :

A. 12
B. 18
C. 21
D. 14

**Answer:** D

<details><summary>Solution</summary>

$$\mathrm{B}=(2 \lambda+7,-3 \lambda-2,6 \lambda+11)$$

![](https://app-content.cdn.examgoal.net/image/1lt1c0zyx/3ef0ec08-6ff8-4ca7-97e0-1c5c0fde9c3c/b5ee7090-d3c3-11ee-a50b-bb659a2e1d74/file-1lt1c0zyy.png)

Point B lies on $$\frac{x-6}{1}=\frac{y-4}{0}=\frac{z-8}{3}$$

$$\frac{2 \lambda+7-6}{1}=\frac{-3 \lambda-2-4}{0}=\frac{6 \lambda+11-8}{3}$$

$$-3 \lambda-6=0$$

$$\lambda=-2$$

$$\mathrm{B} \Rightarrow(3,4,-1)$$

$$\mathrm{AB}=\sqrt{(7-3)^2+(4+2)^2+(11+1)^2}$$

$$=\sqrt{16+36+144}$$

$$=\sqrt{196}=14$$

</details>

---

### Q95. (JEE MAIN 2024 · medium)

If the shortest distance between the lines 

$\frac{x-4}{1}=\frac{y+1}{2}=\frac{z}{-3}$ and $\frac{x-\lambda}{2}=\frac{y+1}{4}=\frac{z-2}{-5}$ is $\frac{6}{\sqrt{5}}$, then the sum of all possible values of $\lambda$ is :

A. 10
B. 5
C. 7
D. 8

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{x-4}{1}=\frac{y+1}{2}=\frac{z}{-3} \\
& \frac{x-\lambda}{2}=\frac{y+1}{4}=\frac{z-2}{-5}
\end{aligned}$$

the shortest distance between the lines

$$=\left|\frac{(\overrightarrow{\mathrm{a}}-\overrightarrow{\mathrm{b}}) \cdot\left(\overrightarrow{\mathrm{d}_1} \times \overrightarrow{\mathrm{d}_2}\right)}{\left|\overrightarrow{\mathrm{d}_1} \times \overrightarrow{\mathrm{d}_2}\right|}\right|$$

$$=\left|\frac{\left|\begin{array}{ccc}\lambda-4 & 0 & 2 \\ 1 & 2 & -3 \\ 2 & 4 & -5\end{array}\right|}{\left|\begin{array}{ccc}\hat{i} & \hat{j} & \hat{k} \\ 1 & 2 & -3 \\ 2 & 4 & -5\end{array}\right|}\right|$$

$$=\left|\frac{(\lambda-4)(-10+12)-0+2(4-4)}{|2 \hat{i}-1 \hat{j}+0 \hat{k}|}\right|$$

$$\begin{aligned}
& \frac{6}{\sqrt{5}}=\left|\frac{2(\lambda-4)}{\sqrt{5}}\right| \\
& 3=|\lambda-4| \\
& \lambda-4= \pm 3 \\
& \lambda=7,1
\end{aligned}$$

Sum of all possible values of $$\lambda$$ is $$=8$$

</details>

---

### Q96. (JEE MAIN 2024 · medium)

The square of the distance of the image of the point $$(6,1,5)$$ in the line $$\frac{x-1}{3}=\frac{y}{2}=\frac{z-2}{4}$$, from the origin is __________.


**Answer:** 62

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lw1my772/a7f8567c-57ab-46bd-a498-b733b7e930a6/12a4b0e0-0f53-11ef-91cd-f19f7dc20f18/file-1lw1my773.png)

$$\begin{aligned}
& \overrightarrow{P A}=(3 \lambda-5) \hat{i}+(2 \lambda-1) \hat{j}+(4 \lambda-3) \hat{k} \\
& (3 \lambda-5) 3+(2 \lambda-1) 2+(4 \lambda-3) 4=0 \\
& \Rightarrow 9 \lambda-15+4 \lambda-2+16 \lambda-12=0 \\
& \Rightarrow 29 \lambda=29 \\
& \therefore \lambda=1 \\
& \therefore \quad A(4,2,6) \\
& \therefore \quad P^{\prime}: \text { mirror image of } P \\
& \Rightarrow P^{\prime}(2,3,7) \\
& \left(O P^{\prime}\right)^2=4+9+49 \\
& =62 \\
&
\end{aligned}$$

</details>

---

### Q97. (JEE MAIN 2024 · medium)

Let $$\mathrm{P}(\alpha, \beta, \gamma)$$ be the image of the point $$\mathrm{Q}(1,6,4)$$ in the line $$\frac{x}{1}=\frac{y-1}{2}=\frac{z-2}{3}$$. Then $$2 \alpha+\beta+\gamma$$ is equal to ________


**Answer:** 11

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lw4mrnop/6ea8698b-9387-47c8-8aca-29425e7a83aa/b6aa6990-10f8-11ef-b50f-395513bc7af2/file-1lw4mrnoq.png)

$$\begin{aligned}
& \overrightarrow{Q R} \cdot(\hat{i}+2 \hat{j}+3 \hat{k})=0 \\
& (t-1)+(2 t-5) \times 2+(3 t-2) \times 3=0 \Rightarrow t=\frac{17}{14} \\
& \Rightarrow R \equiv\left(\frac{17}{14}, \frac{48}{14}, \frac{79}{14}\right) \\
& \Rightarrow \frac{\alpha+1}{2}=\frac{17}{14}, \frac{\beta+6}{2}=\frac{48}{14}, \frac{\gamma+4}{2}=\frac{79}{14} \\
& 2 \alpha+\beta+\gamma=\frac{68}{14}-2+\frac{96}{14}-6+\frac{158}{14}-4=11
\end{aligned}$$

</details>

---

### Q98. (JEE MAIN 2024 · medium)

If the shortest distance between the lines $$\frac{x-\lambda}{3}=\frac{y-2}{-1}=\frac{z-1}{1}$$ and $$\frac{x+2}{-3}=\frac{y+5}{2}=\frac{z-4}{4}$$ is $$\frac{44}{\sqrt{30}}$$, then the largest possible value of $$|\lambda|$$ is equal to _________.


**Answer:** 43

<details><summary>Solution</summary>

$$\begin{aligned}
& L_1: \frac{x-\lambda}{3}=\frac{y-2}{-1}=\frac{z-1}{1} \\
& L_2: \frac{x+2}{-3}=\frac{y+5}{2}=\frac{z-4}{4}
\end{aligned}$$

$$\begin{aligned}
& n_1 \times n_2=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
3 & -1 & 1 \\
-3 & 2 & 4
\end{array}\right| \\
& =-6 \hat{i}-15 \hat{j}+3 \hat{k} \\
& d=\left|\frac{[(\lambda+2) \hat{i}+7 \hat{j}-3 \hat{k}][-6 \hat{i}-15 \hat{j}+3 \hat{k}]}{|-6 \hat{i}-15 \hat{j}+3 \hat{k}|}\right|=\frac{44}{\sqrt{30}} \\
& \left|\frac{-6 \lambda-12-105-9}{\sqrt{270}}\right|=\frac{44}{\sqrt{30}} \\
& |6 \lambda+126|=132 \\
& |\lambda+21|=22 \\
& \lambda+21= \pm 22 \\
& |\lambda|_{\max }=43
\end{aligned}$$

</details>

---

### Q99. (JEE MAIN 2024 · medium)

Let $$P$$ be the point $$(10,-2,-1)$$ and $$Q$$ be the foot of the perpendicular drawn from the point $$R(1,7,6)$$ on the line passing through the points $$(2,-5,11)$$ and $$(-6,7,-5)$$. Then the length of the line segment $$P Q$$ is equal to _________.


**Answer:** 13

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lwd5pdpk/204a0778-5148-47b3-a659-091fdb696421/09fd8280-15a9-11ef-99cc-63deb36dcc4a/file-1lwd5pdpl.png)

$$\begin{aligned}
& P(10,-2,-1) \\
& M N: \frac{x-2}{8}=\frac{y+5}{-12}=\frac{z-11}{16}
\end{aligned}$$

General point

$$(8k + 2, - 12k - 5,16k + 11)$$

$$\overrightarrow {RQ}  = (8k + 2 - 1)\widehat i + ( - 12k - 5 - 7)\widehat j + (16k + 11 - 6)\widehat k$$

$$\overrightarrow {RQ}  = (8k + 1)\widehat i - (12k + 12)\widehat j + (16k + 5)\widehat k$$

$$\overrightarrow {RQ} \,.\,\overrightarrow {MN}  = 0$$ (as both are perpendicular)

$$8(8 k+1)+12(12 k+12)+16(16 k+5)=0$$

$$\begin{aligned}
& 64 k+8+144 k+144+256 k+80=0 \\
& 464 k=-232 \\
& k=\frac{-232}{464}=\frac{-1}{2} \\
& Q(-4+2,6-5,-8+11) \\
& Q(-2,1,3) \\
& P Q=\sqrt{(10+2)^2+(-3)^2+(4)^2} \\
& P Q=\sqrt{12^2+3^2+4^2} \\
& P Q=\sqrt{169}=13
\end{aligned}$$

</details>

---

### Q100. (JEE MAIN 2024 · medium)

Let the point $$(-1, \alpha, \beta)$$ lie on the line of the shortest distance between the lines $$\frac{x+2}{-3}=\frac{y-2}{4}=\frac{z-5}{2}$$ and $$\frac{x+2}{-1}=\frac{y+6}{2}=\frac{z-1}{0}$$. Then $$(\alpha-\beta)^2$$ is equal to _________.


**Answer:** 25

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lweuubn4/2752e8cb-54f7-4c91-8212-691518b0463e/20511700-1698-11ef-ad74-71e0a1829759/file-1lweuubn5.png)

$$\overrightarrow{A B} \perp \vec{L}_1 \text { and } \overrightarrow{A B} \perp \vec{L}_2$$

$$\begin{aligned}
& \overrightarrow{A B}=(-3 m-2+n+2,4 m+2-2 n+6,2 m+5-1) \\
& =(-3 m+n, 4 m-2 n+8,2 m+4) \\
& \overrightarrow{A B} \perp \vec{L}_1 \\
& \Rightarrow-3(-3 m+n)+4(4 m-2 n+8)+2(2 m+4)=0 \\
& (9 m+16 m+4 m)+(-3 n-8 n)+32+8=0 \\
& \Rightarrow 29 m-11 n+40=0 \quad \ldots(1) \\
& \overrightarrow{A B} \perp \vec{L}_2 \\
& \Rightarrow-1(-3 m+n)+2(4 m-2 n+8)+0(2 m+4)=0 \\
& \Rightarrow 3 m-n+8 m-4 n+16=0 \\
& \Rightarrow 11 m-5 n+16=0 \Rightarrow m=-1, n=1 \\
& \Rightarrow A \equiv(1,-2,3), \quad B \equiv(-3,-4,1) \\
& A B \text { line } \Rightarrow \frac{x-1}{2}=\frac{y+2}{1}=\frac{z-3}{1} \\
& \Rightarrow \alpha=-2, \quad \beta=3 \\
& \Rightarrow(\alpha-\beta)^2=25
\end{aligned}$$

</details>

---

### Q101. (JEE MAIN 2024 · medium)

Consider a line $$\mathrm{L}$$ passing through the points $$\mathrm{P}(1,2,1)$$ and $$\mathrm{Q}(2,1,-1)$$. If the mirror image of the point $$\mathrm{A}(2,2,2)$$ in the line $$\mathrm{L}$$ is $$(\alpha, \beta, \gamma)$$, then $$\alpha+\beta+6 \gamma$$ is equal to __________.


**Answer:** 6

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lwhk80oi/a0341b0b-ecfa-449a-9d8f-e828635e1020/f2b47520-1814-11ef-a08c-4f00e8f9a4da/file-1lwhk80oj.png)

$$\begin{aligned}
& A(2,2,2) \\
& P Q: \frac{x-1}{1}=\frac{y-2}{-1}=\frac{z-1}{-2}
\end{aligned}$$

General point,

$$(k+1,-k+2,-2 k+1)$$

$$\begin{aligned}
& \overrightarrow{O A}=(k+1-2) \hat{i}+(-k+2-2) \hat{j}+(-2 k+1-2) \hat{k} \\
& \overrightarrow{O A}=(k-1) \hat{i}-k \hat{j}+(-2 k-1) \hat{k} \\
& \overrightarrow{P Q}=1 \hat{i}-\hat{j}-2 \hat{k} \\
& \overrightarrow{O A} \cdot \overrightarrow{P Q}=0 \\
& (k-1)+k+2(2 k+1)=0 \\
& k-1+k+4 k+2=0 \\
& 6 k+1=0 \\
& k=\frac{-1}{6} \\
& 0\left(\frac{-1}{6}+1, \frac{+1}{6}+2,-2\left(\frac{-1}{6}\right)+1\right) \\
& 0\left(\frac{5}{6}, \frac{13}{6}, \frac{-8}{6}\right) \\
& 0\left(\frac{5}{6}, \frac{13}{6}, \frac{8}{6}\right)=\left(\frac{\alpha+2}{2}, \frac{\beta+2}{2}, \frac{\gamma+2}{2}\right)
\end{aligned}$$

$$\begin{array}{l|l}
\alpha+2=\frac{10}{6} & \beta+2=\frac{26}{6} \\
\alpha=\frac{10}{6}-2 & \beta=\frac{26-12}{6} \\
\alpha=\frac{-2}{6} & \beta=\frac{14}{6} \\
\alpha =-\frac{1}{3} & \beta=\frac{7}{3}
\end{array}$$

$$\begin{aligned}
& \gamma+2=\frac{16}{6} \\
& \gamma=\frac{16-12}{6} \\
& \gamma=\frac{4}{6} \\
& \Rightarrow \alpha+\beta+6 \gamma \\
& \Rightarrow \frac{-1}{3}+\frac{7}{3}+6 \times \frac{4}{6} \\
& \Rightarrow 2+4=6
\end{aligned}$$

</details>

---

### Q102. (JEE MAIN 2024 · medium)

Let the line of the shortest distance between the lines

$$
\begin{aligned}
& \mathrm{L}_1: \overrightarrow{\mathrm{r}}=(\hat{i}+2 \hat{j}+3 \hat{k})+\lambda(\hat{i}-\hat{j}+\hat{k}) \text { and } \\\\
& \mathrm{L}_2: \overrightarrow{\mathrm{r}}=(4 \hat{i}+5 \hat{j}+6 \hat{k})+\mu(\hat{i}+\hat{j}-\hat{k})
\end{aligned}
$$

intersect $\mathrm{L}_1$ and $\mathrm{L}_2$ at $\mathrm{P}$ and $\mathrm{Q}$ respectively. If $(\alpha, \beta, \gamma)$ is the mid point of the line segment $\mathrm{PQ}$, then $2(\alpha+\beta+\gamma)$ is equal to ____________.


**Answer:** 21

<details><summary>Solution</summary>

$\begin{array}{ll}L_1 \equiv \vec{r}=(1,2,3)+\lambda(1,-1,1) & \left(\vec{r}=\vec{a}_1+\lambda \vec{b}_1\right) \\\\ L_2 \equiv \vec{r}=(4,5,6)+\mu(1,1,-1) & \left(\vec{r}=\vec{a}_2+\lambda \vec{b}_2\right)\end{array}$

$P \equiv(\lambda+1,-\lambda+2, \lambda+3)$

$Q \equiv(\mu+4, \mu+5,-\mu+6)$

$\overrightarrow{P Q}=(\mu-\lambda+3, \mu+\lambda+3,-\mu-\lambda+3)$

$\overrightarrow{P Q} \cdot \vec{b}_1=0 \Rightarrow 3 \lambda+\mu=3$ ..........(i)

$\overrightarrow{P Q} \cdot \vec{b}_2=0 \Rightarrow 3 \mu+\lambda=3$ ..........(ii)

From (i) and (ii),

$$
\begin{aligned}
& P \equiv\left(\frac{5}{2}, \frac{1}{2}, \frac{9}{2}\right) \& Q \equiv\left(\frac{5}{2}, \frac{7}{2}, \frac{15}{2}\right) \\\\
& \alpha=\frac{5}{2}, \beta=\frac{4}{2}, \gamma=\frac{12}{2} \\\\
& 2(\alpha+\beta+\gamma)=21
\end{aligned}
$$

</details>

---

### Q103. (JEE MAIN 2024 · medium)

A line passes through $$A(4,-6,-2)$$ and $$B(16,-2,4)$$. The point $$P(a, b, c)$$, where $$a, b, c$$ are non-negative integers, on the line $$A B$$ lies at a distance of 21 units, from the point $$A$$. The distance between the points $$P(a, b, c)$$ and $$Q(4,-12,3)$$ is equal to __________.


**Answer:** 22

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{x-4}{12}=\frac{x+6}{4}=\frac{z+2}{6} \\
& \frac{x-4}{\frac{6}{7}}=\frac{y+6}{\frac{2}{7}}=\frac{z+2}{\frac{3}{7}}=21 \\
& \left(21 \times \frac{6}{7}+4, \frac{2}{7} \times 21-6, \frac{3}{7} \times 21-2\right) \\
& =(22,0,7)=(a, b, c) \\
& \therefore \sqrt{324+144+16}=22
\end{aligned}$$

</details>

---

### Q104. (JEE MAIN 2024 · medium)

Let $$\mathrm{Q}$$ and $$\mathrm{R}$$ be the feet of perpendiculars from the point $$\mathrm{P}(a, a, a)$$ on the lines $$x=y, z=1$$ and $$x=-y, z=-1$$ respectively. If $$\angle \mathrm{QPR}$$ is a right angle, then $$12 a^2$$ is equal to _________.


**Answer:** 12

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{x}{1}=\frac{y}{1}=\frac{z-1}{0}=r \rightarrow Q(r, r, 1) \\
& \frac{x}{1}=\frac{y}{-1}=\frac{z+1}{0}=k \rightarrow R(k,-k,-1) \\
& \overline{P Q}=(a-r) \hat{i}+(a-r) \hat{j}+(a-1) \hat{k} \\
& a=r+a-r=0 \\
& 2 a=2 r \rightarrow a=r \\
& \overline{P R}=(a-k) i+(a+k) \hat{j}+(a+1) \hat{k} \\
& a-k-a-k=0 \Rightarrow k=0 \\
& A s, P Q \perp P R \\
& (a-r)(a-k)+(a-r)(a+k)+(a-1)(a+1)=0 \\
& a=1 \text { or }-1 \\
& 12 a^2=12
\end{aligned}$$

</details>

---

### Q105. (JEE MAIN 2024 · hard)

Let a line passing through the point $$(-1,2,3)$$ intersect the lines $$L_1: \frac{x-1}{3}=\frac{y-2}{2}=\frac{z+1}{-2}$$ at $$M(\alpha, \beta, \gamma)$$ and $$L_2: \frac{x+2}{-3}=\frac{y-2}{-2}=\frac{z-1}{4}$$ at $$N(a, b, c)$$. Then, the value of $$\frac{(\alpha+\beta+\gamma)^2}{(a+b+c)^2}$$ equals __________.


**Answer:** 196

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{M}(3 \lambda+1,2 \lambda+2,-2 \lambda-1) \quad \therefore \alpha+\beta+\gamma=3 \lambda+2 \\
& \mathrm{~N}(-3 \mu-2,-2 \mu+2,4 \mu+1) \quad \therefore \mathrm{a}+\mathrm{b}+\mathrm{c}=-\mu+1
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsoxte3w/356f1335-5223-47e5-b5cc-ef41c9b2c27b/bac74ec0-ccf2-11ee-a330-494dca5e9a63/file-6y3zli1lsoxte3x.png)

$$\begin{aligned}
& \frac{3 \lambda+2}{-3 \mu-1}=\frac{2 \lambda}{-2 \mu}=\frac{-2 \lambda-4}{4 \mu-2} \\
& 3 \lambda \mu+2 \mu=3 \lambda \mu+\lambda \\
& 2 \mu=\lambda \\
& 2 \lambda \mu-\lambda=\lambda \mu+2 \mu \\
& \lambda \mu=\lambda+2 \mu \\
&\Rightarrow \lambda \mu=2 \lambda
\end{aligned}$$

$$\begin{aligned}
\Rightarrow \quad & \mu=2 \quad(\lambda \neq 0) \\
\therefore \quad & \lambda=4 \\
& \alpha+\beta+\gamma=14 \\
& a+b+c=-1 \\
& \frac{(\alpha+\beta+\gamma)^2}{(a+b+c)^2}=196
\end{aligned}$$

</details>

---

### Q106. (JEE MAIN 2024 · medium)

If $$\mathrm{d}_1$$ is the shortest distance between the lines $$x+1=2 y=-12 z, x=y+2=6 z-6$$ and $$\mathrm{d}_2$$ is the shortest distance between the lines $$\frac{x-1}{2}=\frac{y+8}{-7}=\frac{z-4}{5}, \frac{x-1}{2}=\frac{y-2}{1}=\frac{z-6}{-3}$$, then the value of $$\frac{32 \sqrt{3} \mathrm{~d}_1}{\mathrm{~d}_2}$$ is :


**Answer:** 16

<details><summary>Solution</summary>

$$\mathrm{L}_1: \frac{\mathrm{x}+1}{1}=\frac{\mathrm{y}}{1 / 2}=\frac{\mathrm{z}}{-1 / 12}, \mathrm{~L}_2: \frac{\mathrm{x}}{1}=\frac{\mathrm{y}+2}{1}=\frac{\mathrm{z}-1}{\frac{1}{6}}$$

$$\mathrm{d}_1=$$ shortest distance between $$\mathrm{L}_1 ~\& \mathrm{~L}_2$$

$$\begin{aligned}
& =\left|\frac{\left(\vec{a}_2-\vec{a}_1\right) \cdot\left(\vec{b}_1 \times \vec{b}_2\right)}{\left|\left(\vec{b}_1 \times \vec{b}_2\right)\right|}\right| \\
& d_1=2 \\
& \mathrm{~L}_3: \frac{\mathrm{x}-1}{2}=\frac{\mathrm{y}+8}{-7}=\frac{\mathrm{z}-4}{5}, \mathrm{~L}_4: \frac{\mathrm{x}-1}{2}=\frac{\mathrm{y}-2}{1}=\frac{\mathrm{z}-6}{-3} \\
& \mathrm{~d}_2=\text { shortest distance between } \mathrm{L}_3 ~\& \mathrm{~L}_4 \\
& \mathrm{~d}_2=\frac{12}{\sqrt{3}} \text { Hence } \\
& =\frac{32 \sqrt{3} \mathrm{~d}_1}{\mathrm{~d}_2}=\frac{32 \sqrt{3} \times 2}{\frac{12}{\sqrt{3}}}=16
\end{aligned}$$

</details>

---

### Q107. (JEE MAIN 2024 · medium)

Let O be the origin, and M and $$\mathrm{N}$$ be the points on the lines $$\frac{x-5}{4}=\frac{y-4}{1}=\frac{z-5}{3}$$ and $$\frac{x+8}{12}=\frac{y+2}{5}=\frac{z+11}{9}$$ respectively such that $$\mathrm{MN}$$ is the shortest distance between the given lines. Then $$\overrightarrow{O M} \cdot \overrightarrow{O N}$$ is equal to _________.


**Answer:** 9

<details><summary>Solution</summary>

$$\mathrm{L}_1: \frac{\mathrm{x}-5}{4}=\frac{\mathrm{y}-4}{1}=\frac{\mathrm{z}-5}{3}=\lambda \quad \operatorname{drs}(4,1,3)=\mathrm{b}_1$$

$$\begin{aligned}
& \mathrm{M}(4 \lambda+5, \lambda+4,3 \lambda+5) \\
& \mathrm{L}_2: \frac{\mathrm{x}+8}{12}=\frac{\mathrm{y}+2}{5}=\frac{\mathrm{z}+11}{9}=\mu \\
& \mathrm{N}(12 \mu-8,5 \mu-2,9 \mu-11) \\
& \overrightarrow{\mathrm{MN}}=(4 \lambda-12 \mu+13, \lambda-5 \mu+6,3 \lambda-9 \mu+16) \quad \text{..... (1)}
\end{aligned}$$

Now

$$\overrightarrow{\mathrm{b}}_1 \times \overrightarrow{\mathrm{b}}_2=\left|\begin{array}{ccc}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
4 & 1 & 3 \\
12 & 5 & 9
\end{array}\right|=-6 \hat{\mathrm{i}}+8 \hat{\mathrm{k}} \quad \text{.... (2)}$$

Equation (1) and (2)

$$\therefore \frac{4 \lambda-12 \mu+13}{-6}=\frac{\lambda-5 \mu+6}{0}=\frac{3 \lambda-9 \mu+16}{8}$$

I and II

$$\lambda-5 \mu+6=0 \quad \text{.... (3)}$$

I and III

$$\lambda-3 \mu+4=0 \quad \text{.... (4)}$$

Solve (3) and (4) we get

$$\begin{aligned}
\lambda= & -1, \mu=1 \\
\therefore \quad & \mathrm{M}(1,3,2) \\
& \mathrm{N}(4,3,-2) \\
\therefore \quad & \overrightarrow{\mathrm{OM}} \cdot \overrightarrow{\mathrm{ON}}=4+9-4=9
\end{aligned}$$

</details>

---

### Q108. (JEE MAIN 2024 · hard)

A line with direction ratios $$2,1,2$$ meets the lines $$x=y+2=z$$ and $$x+2=2 y=2 z$$ respectively at the points $$\mathrm{P}$$ and $$\mathrm{Q}$$. If the length of the perpendicular from the point $$(1,2,12)$$ to the line $$\mathrm{PQ}$$ is $$l$$, then $$l^2$$ is __________.


**Answer:** 65

<details><summary>Solution</summary>

Let $$\mathrm{P}(\mathrm{t}, \mathrm{t}-2, \mathrm{t})$$ and $$\mathrm{Q}(2 \mathrm{~s}-2, \mathrm{~s}, \mathrm{~s})$$

D.R's of PQ are 2, 1, 2

$$\begin{aligned}
& \frac{2 \mathrm{~s}-2-\mathrm{t}}{2}=\frac{\mathrm{s}-\mathrm{t}+2}{1}=\frac{\mathrm{s}-\mathrm{t}}{2} \\
& \Rightarrow \mathrm{t}=6 \text { and } \mathrm{s}=2 \\
& \Rightarrow \mathrm{P}(6,4,6) \text { and } \mathrm{Q}(2,2,2) \\
& \mathrm{PQ}: \frac{\mathrm{x}-2}{2}=\frac{\mathrm{y}-2}{1}=\frac{\mathrm{z}-2}{2}=\lambda
\end{aligned}$$

Let $$\mathrm{F}(2 \lambda+2, \lambda+2,2 \lambda+2)$$

$$\mathrm{A}(1,2,12)$$

$$\overrightarrow{\mathrm{AF}} \cdot \overrightarrow{\mathrm{PQ}}=0$$

$$\therefore \lambda=2$$

So $$F(6,4,6)$$ and $$A F=\sqrt{65}$$

![](https://app-content.cdn.examgoal.net/image/1lt30pn5h/00c97644-b936-4207-92b6-5fa8af4c0084/0701ea50-d4b1-11ee-8384-811001421c41/file-1lt30pn5i.png)

</details>

---

### Q109. (JEE MAIN 2024 · medium)

The lines $$\frac{x-2}{2}=\frac{y}{-2}=\frac{z-7}{16}$$ and $$\frac{x+3}{4}=\frac{y+2}{3}=\frac{z+2}{1}$$ intersect at the point $$P$$. If the distance of $$\mathrm{P}$$ from the line $$\frac{x+1}{2}=\frac{y-1}{3}=\frac{z-1}{1}$$ is $$l$$, then $$14 l^2$$ is equal to __________.


**Answer:** 108

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{\mathrm{x}-2}{1}=\frac{\mathrm{y}}{-1}=\frac{\mathrm{z}-7}{8}=\lambda \\
& \frac{\mathrm{x}+3}{4}=\frac{\mathrm{y}+2}{3}=\frac{\mathrm{z}+2}{1}=\mathrm{k} \\
& \Rightarrow \lambda+2=4 \mathrm{k}-3 \\
& -\lambda=3 \mathrm{k}-2 \\
& \Rightarrow \mathrm{k}=1, \lambda=-1 \\
& 8 \lambda+7=\mathrm{k}-2 \\
& \therefore \mathrm{P}=(1,1,-1)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lt1xgjzw/7313cfc0-b5bf-4cc6-9a03-217f83a625f3/86406ed0-d417-11ee-b9d5-0585032231f0/file-1lt1xgjzx.png)

Projection of $$2 \hat{i}-2 \hat{k}$$ on $$2 \hat{i}+3 \hat{j}+\hat{k}$$ is

$$\begin{aligned}
& =\frac{4-2}{\sqrt{4+9+1}}=\frac{2}{\sqrt{14}} \\
& \therefore l^2=8-\frac{4}{14}=\frac{108}{14} \\
& \Rightarrow 14 l^2=108
\end{aligned}$$

</details>

---

### Q110. (JEE ADVANCED 2024 · medium)

Let $\gamma \in \mathbb{R}$ be such that the lines $L_1: \frac{x+11}{1}=\frac{y+21}{2}=\frac{z+29}{3}$ and $L_2: \frac{x+16}{3}=\frac{y+11}{2}=\frac{z+4}{\gamma}$ intersect. Let $R_1$ be the point of intersection of $L_1$ and $L_2$. Let $O=(0,0,0)$, and $\hat{n}$ denote a unit normal vector to the plane containing both the lines $L_1$ and $L_2$.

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
        
    
    
        
            (P) $\gamma$ equals
            (1) $-\hat{i} - \hat{j} + \hat{k}$
        
        
            (Q) A possible choice for $\hat{n}$ is
            (2) $\sqrt{\frac{3}{2}}$
        
        
            (R) $\overrightarrow{OR_1}$ equals
            (3) $1$
        
        
            (S) A possible value of $\overrightarrow{OR_1} \cdot \hat{n}$ is
            (4) $\frac{1}{\sqrt{6}} \hat{i} - \frac{2}{\sqrt{6}} \hat{j} + \frac{1}{\sqrt{6}} \hat{k}$
        
        
            
            (5) $\sqrt{\frac{2}{3}}$
        
    

The correct option is :

A. $(\mathrm{P}) \rightarrow(3) \quad(\mathrm{Q}) \rightarrow(4) \quad(\mathrm{R}) \rightarrow(1) \quad(\mathrm{S}) \rightarrow(2)$
B. $(\mathrm{P}) \rightarrow(5) \quad(\mathrm{Q}) \rightarrow(4) \quad(\mathrm{R}) \rightarrow(1) \quad(\mathrm{S}) \rightarrow(2)$
C. $(\mathrm{P}) \rightarrow(3) \quad$ (Q) $\rightarrow(4) \quad(\mathrm{R}) \rightarrow(1) \quad$ (S) $\rightarrow(5)$
D. $(\mathrm{P}) \rightarrow(3) \quad(\mathrm{Q}) \rightarrow(1) \quad(\mathrm{R}) \rightarrow(4) \quad$ (S) $\rightarrow(5)$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& L_1: \frac{x+11}{1}=\frac{y+21}{2}=\frac{z+29}{3}=a \\
& L_2: \frac{x+16}{3}=\frac{y+11}{2}=\frac{z+4}{\gamma}=b
\end{aligned}$$

$$\begin{aligned}
& x=a-11=3 b-16 \Rightarrow a-3 b=-5 \quad \text{.... (1)}\\
& y=2 a-21=2 b-11 \Rightarrow 2 a-2 b=10 \quad \text{.... (2)}\\
& z=3 a-29=b r-4 \Rightarrow 3 a-b y=25 \quad \text{.... (3)}
\end{aligned}$$

$$\begin{aligned}
& \text { from (1) & (2) } \\
& a=10, b=5
\end{aligned}$$

Now from (3)

$$\begin{aligned}
& 3(10)-5 \gamma=25 \quad \therefore \gamma=1 \\
& \mathrm{R}_1 \equiv(-1,-1,1) \\
& \mathrm{OR}_1=-\hat{\mathrm{i}}-\hat{\mathrm{j}}+\hat{\mathrm{k}}
\end{aligned}$$

$$\begin{aligned}
& \vec{n}=\left|\begin{array}{lll}
i & j & k \\
1 & 2 & 3 \\
3 & 2 & 1
\end{array}\right|=-4 \hat{i}-(-8) \hat{j}-4 \hat{k} \\
& \vec{n}=-4 \hat{i}+8 \hat{j}+4 \hat{k}=-4(\hat{i}-2 \hat{j}+\hat{k}) \\
& \hat{n}= \pm \frac{4(\hat{i}-2 \hat{j}+\hat{k})}{4 \sqrt{6}}= \pm \frac{(\hat{i}-2 \hat{j}+\hat{k})}{\sqrt{6}} \\
& \overrightarrow{O R} \cdot \hat{n}= \pm(-\hat{i}-\hat{j}+\hat{k})\left(\frac{\hat{i}-2 \hat{j}+\hat{k}}{\sqrt{6}}\right)= \pm \frac{2}{\sqrt{6}}= \pm \sqrt{\frac{4}{6}}= \pm \sqrt{\frac{2}{3}}
\end{aligned}$$

</details>

---

### Q111. (JEE ADVANCED 2024 · medium)

A straight line drawn from the point $P(1,3,2)$, parallel to the line $\frac{x-2}{1}=\frac{y-4}{2}=\frac{z-6}{1}$, intersects the plane $L_1: x-y+3 z=6$ at the point $Q$. Another straight line which passes through $Q$ and is perpendicular to the plane $L_1$ intersects the plane $L_2: 2 x-y+z=-4$ at the point $R$. Then which of the following statements is (are) TRUE?

A. The length of the line segment $P Q$ is $\sqrt{6}$
B. The coordinates of $R$ are $(1,6,3)$
C. The centroid of the triangle $P Q R$ is $\left(\frac{4}{3}, \frac{14}{3}, \frac{5}{3}\right)$
D. The perimeter of the triangle $P Q R$ is $\sqrt{2}+\sqrt{6}+\sqrt{11}$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { line }: \frac{x-1}{1}=\frac{y-3}{2}=\frac{z-2}{1} \\
& (x, y, z)=(\lambda+1,2 \lambda+3, \lambda+2) \\
& \text { Put in } L_1: x-y+3 z=6 \\
& (\lambda+1)-(2 \lambda+3)+3(\lambda+2)=6 \\
& 2 \lambda=2 \Rightarrow \lambda=1 \\
& Q=(2,5,3)
\end{aligned}$$

line: $$\frac{x-2}{1}=\frac{y-5}{-1}=\frac{z-3}{3}$$

$$(\mathrm{x}, \mathrm{y}, \mathrm{z})=(\mathrm{t}+2,5-\mathrm{t}, 3 \mathrm{t}+3)$$

Put in $$L_2: 2 x-y+z=-4$$

$$\begin{aligned}
& 2(t+4)-(5-t)+(3 t+3)=-4 \\
& 6 t=-6 \Rightarrow t=-1 \\
& R=(1,6,0)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lze8f5v1/87e4791d-ed67-4296-b374-c88daf262d7b/1802b8e0-51a5-11ef-bd25-890ddf541e6c/file-jaoe38c1lze8f5v2.png)

$$\begin{aligned}
& \text { Perimeter }=\sqrt{6}+\sqrt{13}+\sqrt{11} \\
& \text { Centroid }=\left(\frac{4}{3}, \frac{14}{3}, \frac{5}{3}\right)
\end{aligned}$$

</details>

---

### Q112. (JEE ADVANCED 2024 · hard)

Let $\mathbb{R}^3$ denote the three-dimensional space. Take two points $P=(1,2,3)$ and $Q=(4,2,7)$. Let $\operatorname{dist}(X, Y)$ denote the distance between two points $X$ and $Y$ in $\mathbb{R}^3$. Let

$$ \begin{gathered} S=\left\{X \in \mathbb{R}^3:(\operatorname{dist}(X, P))^2-(\operatorname{dist}(X, Q))^2=50\right\} \text { and } \\ T=\left\{Y \in \mathbb{R}^3:(\operatorname{dist}(Y, Q))^2-(\operatorname{dist}(Y, P))^2=50\right\} . \end{gathered} $$

Then which of the following statements is (are) TRUE?

A. There is a triangle whose area is 1 and all of whose vertices are from $S$.
B. There are two distinct points $L$ and $M$ in $T$ such that each point on the line segment $L M$ is also in $T$.
C. There are infinitely many rectangles of perimeter 48 , two of whose vertices are from $S$ and the other two vertices are from $T$.
D. There is a square of perimeter 48 , two of whose vertices are from $S$ and the other two vertices are from $T$.

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{S}=\left\{\mathrm{X}:(\mathrm{XP})^2-(\mathrm{XQ})^2=50\right\} \\
& \mathrm{T}=\left\{\mathrm{Y}:(\mathrm{YQ})^2-(\mathrm{YP})^2=50\right\}
\end{aligned}$$

for finding $$S \equiv X(x, y, z)$$ and for $$T \equiv Y(x, y, z)$$

$$\begin{aligned}
& \left((x-1)^2+(y-1)^2+(z-1)^2\right)-\left((x-4)^2+(y-2)^2+(z-7)^2\right)=50 \\
& \Rightarrow \quad S=\{(x, y, z): 6 x+8 z=105\} \\
& \quad \quad T=\{(x, y, z): 6 x+8 z=5\}
\end{aligned}$$

Since S and T both are plane;

(A) There exist a triangle in plane S whose area $$=1$$ (always)

(B) L & M lies on plane T, hence line segment joining L & M will lie on plane T.

(C) Distance between $$\mathrm{S}$$ & $$\mathrm{T}$$

$$\mathrm{d}=\left|\frac{105-5}{10}\right|=10$$

Hence for rectangle of perimeter 48 can exist.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzdit9v6/b4b98460-9da5-433f-aa70-de604b6142db/f312b120-5140-11ef-a18d-b11057c77886/file-jaoe38c1lzdit9v7.png)

There will be infinite such rectangle possible.

(D) For square

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzdit9v6/b4b98460-9da5-433f-aa70-de604b6142db/f312b120-5140-11ef-a18d-b11057c77886/file-jaoe38c1lzdit9v7.png)

Hence Answers A, B, C, D are correct.

</details>

---

### Q113. (JEE MAIN 2023 · medium)

Let the foot of perpendicular of the point $P(3,-2,-9)$ on the plane passing through the points $(-1,-2,-3),(9,3,4),(9,-2,1)$ be $Q(\alpha, \beta, \gamma)$. Then the distance of $Q$ from the origin is :

A. $\sqrt{38}$
B. $\sqrt{29}$
C. $\sqrt{42}$
D. $\sqrt{35}$

**Answer:** C

<details><summary>Solution</summary>

The equation of the plane passing through points $A(-1, -2, -3)$, $B(9, 3, 4)$, and $C(9, -2, 1)$ can be written using the determinant :

$$
\left|\begin{array}{ccc}
x+1 & y+2 & z+3 \\
10 & 5 & 7 \\
10 & 0 & 4
\end{array}\right|=0
$$

Expanding the determinant, we get :

$$
2x + 3y - 5z - 7 = 0
$$

Next, we find the foot of the perpendicular from point $P(3, -2, -9)$ to the plane. Using the coordinates of $P$ and the equation of the plane, we can find the ratio of the perpendicular distance to the sum of the squares of the coefficients of $x$, $y$, and $z$ :

$$
\frac{2(3) + 3(-2) - 5(-9) - 7}{2^2 + 3^2 + (-5)^2} = \frac{-38}{38}
$$

We can now find the coordinates of the foot of the perpendicular, $Q(\alpha, \beta, \gamma)$ :

$$
\frac{\alpha - 3}{2} = \frac{\beta + 2}{3} = \frac{\gamma + 9}{-5} = -\frac{38}{38}
$$

Solving for $\alpha$, $\beta$, and $\gamma$ :

$$
\alpha = 3 - 2\left(-\frac{38}{38}\right) = 1
$$

$$
\beta = -2 + 3\left(-\frac{38}{38}\right) = -5
$$

$$
\gamma = -9 - 5\left(-\frac{38}{38}\right) = -4
$$

So, the coordinates of the foot of the perpendicular are $Q(1, -5, -4)$. Now, we can find the distance of point $Q$ from the origin :

$$
OQ = \sqrt{\alpha^2 + \beta^2 + \gamma^2} = \sqrt{1^2 + (-5)^2 + (-4)^2} = \sqrt{42}
$$

</details>

---

### Q114. (JEE MAIN 2023 · medium)

Let the system of linear equations

$-x+2 y-9 z=7$

$-x+3 y+7 z=9$

$-2 x+y+5 z=8$

$-3 x+y+13 z=\lambda$

has a unique solution $x=\alpha, y=\beta, z=\gamma$. Then the distance of the point

$(\alpha, \beta, \gamma)$ from the plane $2 x-2 y+z=\lambda$ is :

A. 11
B. 7
C. 13
D. 9

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& -x+2 y-9 z=7-(1) \\\\
& -x+3 y-7 z=9-(2) \\\\
& -2 x+y+5 z=8-(3) \\\\
& (2)-(1) \\\\
& y+16 z=2 \quad(4) \\\\
& (3)-2 \times(1) \\\\
& -3 y+23 z=-6-(5) \\\\
& 3 \times(4)+(5) \\\\
& 71 z=0 \Rightarrow z=0 \\\\
& \quad y=2 \\\\
& (-3,2,0) \rightarrow(\alpha, \beta, \gamma) \\\\
& \text { Put in }-3 x+y+13 z=\lambda \\\\
& \lambda=9+2=11 
\end{aligned}
$$

The equation of the plane is:

$$
2x - 2y + z = \lambda
$$

We already know that $\lambda = 11$. So the equation of the plane becomes:

$$
2x - 2y + z = 11
$$

Now, let's find the distance $d$ of the point $(\alpha, \beta, \gamma) = (-3, 2, 0)$ from the plane using the formula :

$$
d = \frac{|Ax + By + Cz + D|}{\sqrt{A^2 + B^2 + C^2}}
$$

Plugging in the values for the point and the plane equation, we get:

$$
d = \frac{|2(-3) - 2(2) + 0 - 11|}{\sqrt{2^2 + (-2)^2 + 1^2}} = \frac{|-6 - 4 - 11|}{\sqrt{4 + 4 + 1}} = \frac{21}{\sqrt{9}} = 7
$$

So, the distance of the point $(-3, 2, 0)$ from the plane $2x - 2y + z = 11$ is 7.

</details>

---

### Q115. (JEE MAIN 2023 · medium)

Let $\mathrm{S}$ be the set of all values of $\lambda$, for which the shortest distance between

 the lines $\frac{x-\lambda}{0}=\frac{y-3}{4}=\frac{z+6}{1}$ and $\frac{x+\lambda}{3}=\frac{y}{-4}=\frac{z-6}{0}$ is 13. Then $8\left|\sum\limits_{\lambda \in S} \lambda\right|$ is equal to :

A. 306
B. 304
C. 308
D. 302

**Answer:** A

<details><summary>Solution</summary>

Given the two lines :

$$
\frac{x-\lambda}{0}=\frac{y-3}{4}=\frac{z+6}{1} \\\\
\frac{x+\lambda}{3}=\frac{y}{-4}=\frac{z-6}{0}
$$

Let's find the direction vectors of these lines: $\vec{d_1} = \langle 0, 4, 1 \rangle$ and $\vec{d_2} = \langle 3, -4, 0 \rangle$.

Now, let's find the cross product of the direction vectors, which will give a vector that is perpendicular to both lines :

$\vec{n} = \vec{d_1} \times \vec{d_2} = \langle 4, 3, -12 \rangle$

Let's find the vector connecting a point on line 1 to a point on line 2 :

$\vec{c} = \langle 2\lambda, 3, -12 \rangle$

The shortest distance between the two lines is the projection of $\vec{c}$ onto $\vec{n}$ :

$d = \left|\frac{\vec{c} \cdot \vec{n}}{|\vec{n}|}\right| = \left|\frac{(2\lambda)(4) + (3)(3) - (12)(-12)}{\sqrt{16 + 9 + 144}}\right|$

We are given that the shortest distance is 13 :

$13 = \left|\frac{8\lambda + 153}{13}\right|$

$|8\lambda + 153| = 169$

We have two cases :

1. $8\lambda + 153 = 169$

$\lambda = \frac{16}{8}$

2. $8\lambda + 153 = -169$

$\lambda = \frac{-322}{8}$

Now, let's calculate $8\left|\sum\limits_{\lambda \in S} \lambda\right|$ :

$8\left|\frac{16}{8} + \frac{-322}{8}\right| = 8\left|\frac{-306}{8}\right| = 306$

Thus, the correct answer is Option A : 306.

</details>

---

### Q116. (JEE MAIN 2023 · medium)

The line, that is coplanar to the line $$\frac{x+3}{-3}=\frac{y-1}{1}=\frac{z-5}{5}$$, is :

A. $$\frac{x+1}{-1}=\frac{y-2}{2}=\frac{z-5}{4}$$
B. $$\frac{x+1}{-1}=\frac{y-2}{2}=\frac{z-5}{5}$$
C. $$\frac{x-1}{-1}=\frac{y-2}{2}=\frac{z-5}{5}$$
D. $$\frac{x+1}{1}=\frac{y-2}{2}=\frac{z-5}{5}$$

**Answer:** B

<details><summary>Solution</summary>

Given two lines:

$\frac{x - x_1}{a_1} = \frac{y - y_1}{b_1} = \frac{z - z_1}{c_1}$

and 

$\frac{x - x_2}{a_2} = \frac{y - y_2}{b_2} = \frac{z - z_2}{c_2}$

These lines are coplanar if the determinant of the matrix

$$
\begin{vmatrix}
x_2-x_1 & y_2-y_1 & z_2-z_1 \\
a_1 & b_1 & c_1 \\
a_2 & b_2 & c_2
\end{vmatrix}
$$ = 0

Now let's apply this condition to the given problem. The given line is :

$\frac{x + 3}{-3} = \frac{y - 1}{1} = \frac{z - 5}{5}$

So, the coordinates of any point on this line are $(-3, 1, 5)$ and the direction ratios are $(-3, 1, 5)$.

Now, let's calculate the determinants for each option and check which one equals zero.

For Option A :

$\frac{x + 1}{-1} = \frac{y - 2}{2} = \frac{z - 5}{4}$ 

The coordinates of any point on this line are $(-1, 2, 5)$ and the direction ratios are $(-1, 2, 4)$.

The determinant is :

$$
\begin{vmatrix}
-1 - (-3) & 2 - 1 & 5 - 5 \\
-3 & 1 & 5 \\
-1 & 2 & 4
\end{vmatrix}
=
\begin{vmatrix}
2 & 1 & 0 \\
-3 & 1 & 5 \\
-1 & 2 & 4
\end{vmatrix}
$$

Applying the formula :

= $2(1 \times 4 - 5\times2) - 1((-3\times4) - (5\times-1)) + 0((-3\times2) - (1\times-1))$

= $2(4 - 10) - 1(-12 - (-5)) + 0(-6 - (-1))$

= $2(-6) - 1(-7) + 0(-5)$

= $-12 + 7 + 0$

= $-5$ 

The determinant for Option A is not equal to zero, so this line is not coplanar with the given line.

For Option B, we have :

$\frac{x + 1}{-1} = \frac{y - 2}{2} = \frac{z - 5}{5}$

The coordinates of any point on this line are $(-1, 2, 5)$ and the direction ratios are $(-1, 2, 5)$.

$$
\begin{vmatrix}
-1 - (-3) & 2 - 1 & 5 - 5 \\
-3 & 1 & 5 \\
-1 & 2 & 5
\end{vmatrix}
=
\begin{vmatrix}
2 & 1 & 0 \\
-3 & 1 & 5 \\
-1 & 2 & 5
\end{vmatrix}
$$

Applying the formula, we get :

= $2(1*5 - 5*2) - 1((-3*5) - (5*-1)) + 0((-3*2) - (1*-1))$

= $2(5 - 10) - 1(-15 - (-5)) + 0(-6 - (-1))$

= $2(-5) - 1(-10) + 0(-5)$

= $-10 + 10 + 0$

= $0$

So, the determinant for Option B equals zero, which confirms that the line in Option B is coplanar with the given line.

For Option C :

$\frac{x - 1}{-1} = \frac{y - 2}{2} = \frac{z - 5}{5}$ 

The coordinates of any point on this line are $(1, 2, 5)$ and the direction ratios are $(-1, 2, 5)$.

The determinant is:

$$
\begin{vmatrix}
1 - (-3) & 2 - 1 & 5 - 5 \\
-3 & 1 & 5 \\
-1 & 2 & 5
\end{vmatrix}
=
\begin{vmatrix}
4 & 1 & 0 \\
-3 & 1 & 5 \\
-1 & 2 & 5
\end{vmatrix}
$$

Applying the formula :

= $4(1*5 - 5*2) - 1((-3*5) - (5*-1)) + 0((-3*2) - (1*-1))$

= $4(5 - 10) - 1(-15 - (-5)) + 0(-6 - (-1))$

= $4(-5) - 1(-10) + 0(-5)$

= $-20 + 10 + 0$

= $-10$

The determinant for Option C is not equal to zero, so this line is not coplanar with the given line.

For Option D :

$\frac{x + 1}{1} = \frac{y - 2}{2} = \frac{z - 5}{5}$ 

The coordinates of any point on this line are $(-1, 2, 5)$ and the direction ratios are $(1, 2, 5)$.

The determinant is :

$$
\begin{vmatrix}
-1 - (-3) & 2 - 1 & 5 - 5 \\
-3 & 1 & 5 \\
1 & 2 & 5
\end{vmatrix}
=
\begin{vmatrix}
2 & 1 & 0 \\
-3 & 1 & 5 \\
1 & 2 & 5
\end{vmatrix}
$$

Applying the formula :

= $2(1*5 - 5*2) - 1((-3*5) - (5*1)) + 0((-3*2) - (1*1))$

= $2(5 - 10) - 1(-15 - 5) + 0(-6 - 1)$

= $2(-5) - 1(-20) + 0(-7)$

= $-10 + 20 + 0$

= $10$

So the determinant for Option D is not equal to zero, which means the line in Option D is not coplanar with the given line.

</details>

---

### Q117. (JEE MAIN 2023 · medium)

The plane, passing through the points $$(0,-1,2)$$ and $$(-1,2,1)$$ and parallel to the line passing through $$(5,1,-7)$$ and $$(1,-1,-1)$$, also passes through the point :

A. $$(0,5,-2)$$
B. $$(2,0,1)$$
C. $$(1,-2,1)$$
D. $$(-2,5,0)$$

**Answer:** D

<details><summary>Solution</summary>

The first step is to find the normal vector to the desired plane. Since the plane is parallel to the line passing through the points (5, 1, -7) and (1, -1, -1), the direction vector of that line is also parallel to the plane. The direction vector is the difference between the coordinates of the two points, which is (5-1, 1-(-1), -7-(-1)) = (4, 2, -6).

Next, let's find another vector that is parallel to the plane. This vector can be obtained by taking the difference between the coordinates of the points (0, -1, 2) and (-1, 2, 1), which the plane passes through. This gives us a vector of (0-(-1), -1-2, 2-1) = (1, -3, 1).

The normal to the plane is perpendicular to both these vectors. It can be found by taking the cross product of the two vectors. 

The cross product of vectors (4, 2, -6) and (1, -3, 1) is :

$$
\begin{aligned}
& \vec{n}=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
4 & 2 & -6 \\
1 & -3 & 1
\end{array}\right|=\hat{i}(-16)-\hat{j}(+10)+\hat{k}(-14) \\\\
& =-16 \hat{i}-10 \hat{j}-14 \hat{k}
\end{aligned}
$$
The equation of the plane can now be written in the form :

-16x - 10y - 14z = d

We can find the constant 'd' by substituting one of the points through which the plane passes, say (0, -1, 2) :

d = -16.0 -10.(-1) -14.2 = 10 - 28 = -18

So, the equation of the plane is -16x - 10y - 14z = -18.

Now, we substitute the given options into the equation to check which one satisfies it :

Option A: (-16.0 -10.5 -14.(-2) = -18) => -50 + 28 = -22 ≠ -18, so A is not correct.

Option B: (-16.2 -10.0 -14.1 = -18) => -32 - 14 = -46 ≠ -18, so B is not correct.

Option C: (-16.1 -10.(-2) -14.1 = -18) => -16 + 20 -14 = -10 ≠ -18, so C is not correct.

Option D: (-16.(-2) -10.5 -14.0 = -18) => 32 - 50 = -18, so D is correct.

So, the plane also passes through the point given in Option D, which is (-2, 5, 0).

</details>

---

### Q118. (JEE MAIN 2023 · medium)

Let $$\mathrm{N}$$ be the foot of perpendicular from the point $$\mathrm{P}(1,-2,3)$$ on the line passing through the points $$(4,5,8)$$ and $$(1,-7,5)$$. Then the distance of $$N$$ from the plane $$2 x-2 y+z+5=0$$ is :

A. 7
B. 6
C. 9
D. 8

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lh2hc8pe/d4ba8260-fd3b-48a4-aed6-cb4a8b6ea85d/ac53ff20-e6d2-11ed-b683-39a79c7e644a/file-1lh2hc8pf.png)

Equation of line
$$
\frac{x-4}{4-1}=\frac{y-5}{5-(-7)}=\frac{z-8}{8-5}
$$

$$
\frac{x-4}{3}=\frac{y-5}{12}=\frac{z-8}{3}
$$

Let point $\mathrm{N}(3 \lambda+4,12 \lambda+5,3 \lambda+8)$

$$
\overrightarrow{\mathrm{PN}}=(3 \lambda+4-1) \hat{i}+(12 \lambda+5-(-2)) \hat{j}+(3 \lambda+8-3) \hat{\mathrm{k}}
$$

$$
\overrightarrow{\mathrm{PN}}=(3 \lambda+3) \hat{i}+(12 \lambda+7) \hat{\mathrm{j}}+(3 \lambda+5) \hat{\mathrm{k}}
$$

And parallel vector to line (say $\vec{a}=3 \hat{i}+12 \hat{j}+3 \hat{k}$ )

Now, $\overrightarrow{\mathrm{PN}} \cdot \overrightarrow{\mathrm{a}}=0$

$$
\begin{aligned}
& (3 \lambda+3) 3+(12 \lambda+7) 12+(3 \lambda+5) 3=0 \\\\
& 162 \lambda+108=0 \Rightarrow \lambda=\frac{-108}{162}=\frac{-2}{3}
\end{aligned}
$$

So point $\mathrm{N}$ is $(2,-3,6)$

Now distance of
N(2, -3, 6) from
$$2 x-2 y+z+5=0$$ is

 $=\left|\frac{2(2)-2(-3)+6+5}{\sqrt{4+4+1}}\right|=7$

</details>

---

### Q119. (JEE MAIN 2023 · hard)

Let the equation of plane passing through the line of intersection of the planes $$x+2 y+a z=2$$ and $$x-y+z=3$$ be $$5 x-11 y+b z=6 a-1$$. For $$c \in \mathbb{Z}$$, if the distance of this plane from the point $$(a,-c, c)$$ is $$\frac{2}{\sqrt{a}}$$, then $$\frac{a+b}{c}$$ is equal to :

A. $$-$$2
B. 4
C. 2
D. $$-$$4

**Answer:** D

<details><summary>Solution</summary>

Given the equation of the plane passing through the intersection of the two given planes:

$$P: (x + 2y + az - 2) + \lambda(x - y + z - 3) = 0$$

$$\Rightarrow x(\lambda+1)+y(2-\lambda)+z(a+\lambda)-2-3 \lambda=0$$

This is the same as the given equation $$5x - 11y + bz = 6a - 1$$.

Now, comparing the coefficients of the corresponding variables in both equations:

$$\frac{\lambda+1}{5} = \frac{2-\lambda}{-11} = \frac{a+\lambda}{b} = \frac{2+3\lambda}{6a-1}$$

Solving for $$\lambda$$:

$$-11\lambda -11 = 10 - 5\lambda$$

$$6\lambda = -21 \Rightarrow \lambda = -\frac{7}{2}$$

Now, substituting the value of $$\lambda$$ back into the equations:

$$\frac{2-\lambda}{-11} = \frac{2+3\lambda}{6a-1} \Rightarrow \frac{2+\frac{7}{2}}{-11} = \frac{2-\frac{21}{2}}{6a-1}$$

From this equation, we find the value of a :

$$6a - 1 = 17 \Rightarrow a = 3$$

Now, substituting the value of $$a$$ and $$\lambda$$ into the equation:

$$\frac{2-\lambda}{-11} = \frac{a+\lambda}{b} \Rightarrow -\frac{1}{2} = \frac{3 - \frac{7}{2}}{b}$$

$$\Rightarrow -\frac{b}{2} = -\frac{1}{2} \Rightarrow b = 1$$

Therefore, the point $$(a, -c, c) \equiv (3, -c, c)$$.

The given distance is $$\frac{2}{\sqrt{a}} = \frac{2}{\sqrt{3}}$$.

The plane is: $$5x - 11y + z = 17$$.

Now, let's find the distance:

$$\left|\frac{15 + 11c + c - 17}{\sqrt{147}}\right| = \frac{2}{\sqrt{3}}$$

$$\Rightarrow c = -1, \frac{4}{3}$$

Since $$c \in \mathbb{Z}$$, we have $$c = -1$$.

Therefore, $$\frac{a+b}{c} = \frac{3+1}{-1} = -4$$.

</details>

---

### Q120. (JEE MAIN 2023 · medium)

The distance of the point $$(-1,2,3)$$ from the plane $$\vec{r} \cdot(\hat{i}-2 \hat{j}+3 \hat{k})=10$$ parallel to the line of the shortest distance between the lines $$\vec{r}=(\hat{i}-\hat{j})+\lambda(2 \hat{i}+\hat{k})$$ and $$\vec{r}=(2 \hat{i}-\hat{j})+\mu(\hat{i}-\hat{j}+\hat{k})$$ is :

A. $$3 \sqrt{6}$$
B. $$3 \sqrt{5}$$
C. $$2 \sqrt{6}$$
D. $$2 \sqrt{5}$$

**Answer:** C

<details><summary>Solution</summary>

1. Determine the line of shortest distance between the given two lines:

Direction vector of line 1: $$\vec{d_1} = 2\hat{i} + \hat{k}$$

Direction vector of line 2: $$\vec{d_2} = \hat{i} - \hat{j} + \hat{k}$$

Now, let's find the cross product $$\vec{N} = \vec{d_1} \times \vec{d_2}$$

$$
\vec{N} = \begin{vmatrix}
\hat{i} & \hat{j} & \hat{k} \\
2 & 0 & 1 \\
1 & -1 & 1 \\
\end{vmatrix}
= (\hat{i}(0+1) - \hat{j}(2-1) + \hat{k}(-2-0))
= \hat{i} - \hat{j} - 2\hat{k}
$$

So, the direction vector of the line of shortest distance is $$\vec{N} = \hat{i} - \hat{j} - 2\hat{k}$$.

2. Find the equation of a line passing through point $$A(-1, 2, 3)$$ and having the direction vector $$\vec{N}$$:

$$
\frac{x + 1}{1} = \frac{y - 2}{-1} = \frac{z - 3}{-2} = \lambda
$$

3. Find the point $$P$$ where the line intersects the given plane:

Let the coordinates of point $$P$$ be in terms of $$\lambda$$:

$$
P(\lambda - 1, -\lambda + 2, -2\lambda + 3)
$$

Since $$P$$ lies on the plane $$x - 2y + 3z = 10$$, we can substitute the coordinates of $$P$$ in terms of $$\lambda$$ into the equation of the plane:

$$
(\lambda - 1) - 2(-\lambda + 2) + 3(-2\lambda + 3) = 10 $$

$$
 \lambda = -2 $$

$$
 P(-3, 4, 7)
$$

4. Calculate the distance between points $$A$$ and $$P$$:

$$
AP = \sqrt{(-3 - (-1))^2 + (4 - 2)^2 + (7 - 3)^2} = 2\sqrt{6}
$$

</details>

---

### Q121. (JEE MAIN 2023 · hard)

Let the lines $$l_{1}: \frac{x+5}{3}=\frac{y+4}{1}=\frac{z-\alpha}{-2}$$ and $$l_{2}: 3 x+2 y+z-2=0=x-3 y+2 z-13$$ be coplanar. If the point $$\mathrm{P}(a, b, c)$$ on $$l_{1}$$ is nearest to the point $$\mathrm{Q}(-4,-3,2)$$, then $$|a|+|b|+|c|$$ is equal to

A. 12
B. 14
C. 10
D. 8

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& (3 \mathrm{x}+2 \mathrm{y}+\mathrm{z}-2)+\mu(\mathrm{x}-3 \mathrm{y}+2 \mathrm{z}-13)=0 \\\\
& 3(3+\mu)+1 \cdot(2-3 \mu)-2(1+2 \mu)=0 \\\\
& 9-4 \mu=0 \\\\
& \mu=\frac{9}{4} \\\\
& 4(-15-8+\alpha-2)+9(-5+12+2 \alpha-13)=0 \\\\
& -100+4 \alpha-54+18 \alpha=0 \\\\
& \Rightarrow \alpha=7 \\\\
& \text { Let } \mathrm{P} \equiv(3 \lambda-5, \lambda-4,-2 \lambda+7) \\\\
& \text { Direction ratio of } \mathrm{PQ}(3 \lambda-1, \lambda-1,-2 \lambda+5) \\\\
& \text { But PQ } \perp \ell_1 \\\\
& \Rightarrow 3(3 \lambda-1)+1 \cdot(\lambda-1)-2(-2 \lambda+5)=0 \\\\
& \Rightarrow \lambda=1 \\\\
& \mathrm{P}(-2,-3,5) \Rightarrow|\mathrm{a}|+|\mathrm{b}|+|\mathrm{c}|=10
\end{aligned}
$$

</details>

---

### Q122. (JEE MAIN 2023 · medium)

Let the plane P: $$4 x-y+z=10$$ be rotated by an angle $$\frac{\pi}{2}$$ about its line of intersection with the plane $$x+y-z=4$$. If $$\alpha$$ is the distance of the point $$(2,3,-4)$$ from the new position of the plane $$\mathrm{P}$$, then $$35 \alpha$$ is equal to :

A. 126
B. 105
C. 85
D. 90

**Answer:** A

<details><summary>Solution</summary>

Equation of plane after rotation :

$$
\begin{aligned}
& (4 x-y+z-10)+\lambda(x+y-z-y)=0 \\\\
\Rightarrow & (4+\lambda) x+y(\lambda-1)+z(1-\lambda)-4 \lambda-10=0 \\\\
& \overrightarrow{n_1} \cdot \overrightarrow{n_2}=0 \\\\
\Rightarrow & (4+\lambda) 4+(\lambda-1)(-1)+(1-\lambda) 1=0 \\\\
\Rightarrow & 16+4 \lambda-\lambda+1+1-\lambda=0 \\\\
\Rightarrow & 2 \lambda=-18 \\\\
\Rightarrow & \lambda=-9
\end{aligned}
$$

$\therefore$ equation of plane : $-5 x-10 y+10 z+26=0$

Distance of plane from $(2,3,-4)$

$$
\begin{aligned}
& =\left|\frac{-10-30-40+26}{\sqrt{100+100+26}}\right|=\frac{54}{15}=\alpha \\\\
 \therefore 35 \alpha & =35 \cdot \frac{54}{15}=7 \times \frac{54}{3}=7 \times 18=126
\end{aligned}
$$

</details>

---

### Q123. (JEE MAIN 2023 · hard)

Let the line passing through the points $$\mathrm{P}(2,-1,2)$$ and $$\mathrm{Q}(5,3,4)$$ meet the plane $$x-y+z=4$$ at the point $$\mathrm{R}$$. Then the distance of the point $$\mathrm{R}$$ from the plane $$x+2 y+3 z+2=0$$ measured parallel to the line $$\frac{x-7}{2}=\frac{y+3}{2}=\frac{z-2}{1}$$ is equal to :

A. $$\sqrt{31}$$
B. $$\sqrt{189}$$
C. $$\sqrt{61}$$
D. 3

**Answer:** D

<details><summary>Solution</summary>

Equation of line $P Q$ :

$$
\frac{x-2}{3}=\frac{y+1}{4}=\frac{z-2}{2}=\lambda
$$

Let $R$ be $(3 \lambda+2,4 \lambda-1,2 \lambda+2)$

$\mathrm{R}$ lies on plane $x-y+z=4$

$$
\begin{aligned}
& \therefore \quad 3 \lambda+2-4 \lambda+1+2 \lambda+2=4 \\\\
& \Rightarrow \quad \lambda=-1 \\\\
& \therefore \quad R(-1,-5,0)
\end{aligned}
$$

$$
\text { Let } S R \text { be }: \frac{x+1}{2}=\frac{y+5}{2}=\frac{z - 0}{1}=k
$$

![](https://app-content.cdn.examgoal.net/image/1lifho571/8169bced-736c-4022-8d65-aab144d24688/5f25cfd0-01c6-11ee-a619-03f3ffceb323/file-1lifho572.png)

Point $$
S:(2 k-1,2 k-5, k)
$$

$S$ lies on plane: $x+2 y+3 z+2=0$

$$
\begin{aligned}
& \Rightarrow(2 k-1)+(4 k-10)+3 k+2=0 \\\\
& \Rightarrow 9 k-9=0 \Rightarrow k=1
\end{aligned}
$$

$$
\therefore \mathrm{S}=(1,-3,1)
$$

$$
\therefore S R=\sqrt{4+4+1}=3
$$

</details>

---

### Q124. (JEE MAIN 2023 · medium)

Let P be the plane passing through the points $$(5,3,0),(13,3,-2)$$ and $$(1,6,2)$$.

For $$\alpha \in \mathbb{N}$$, if the distances of the points $$\mathrm{A}(3,4, \alpha)$$ and $$\mathrm{B}(2, \alpha, a)$$ from the plane P are 2 and 3 respectively, then the positive value of a is :

A. 6
B. 4
C. 5
D. 3

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lig7g1t0/e607e161-c3d1-45fc-96f7-d8420574551c/2b69fe40-022b-11ee-8eea-09e354b91938/file-1lig7g1t1.png)

$$
\begin{aligned}
& \overrightarrow{A B}=8 \hat{i}-2 \hat{k} \\\\
& \overrightarrow{A C}=-4 \hat{i}+3 \hat{j}+2 \hat{k}
\end{aligned}
$$

$$
\begin{aligned}
& \overrightarrow{A B} \times \overrightarrow{A C}=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
8 & 0 & -2 \\
-4 & 3 & 2
\end{array}\right| \\\\
& =6 \hat{i}-8 \hat{j}+24 \hat{k}
\end{aligned}
$$

Equation of plane : $6 x-8 y+24 z=d$ passes through $(5,3,0)$

$$
\begin{aligned}
& 6 \times 5-8 \times 3+24 \times 0=d \\\\
& \Rightarrow d=6 \\\\
& 6 x-8 y+24 z=6 \\\\
& \Rightarrow 3 x-4 y+12 z=3
\end{aligned}
$$

Distance of point $(3,4, \alpha)$

$$
\frac{9-16+12 \alpha-3}{\sqrt{9+16+144}}=2 \Rightarrow \alpha=3
$$

Distance of point $(2, \alpha, a)$

$$
\begin{aligned}
& \frac{3 \times 2-4 \times 3+12 \times a-3}{13}=3 \\\\
& \Rightarrow 12 a-9=39 \\\\
& \Rightarrow 12 a=48 \\\\
& \Rightarrow a=4
\end{aligned}
$$

</details>

---

### Q125. (JEE MAIN 2023 · medium)

Let $$(\alpha, \beta, \gamma)$$ be the image of the point $$\mathrm{P}(2,3,5)$$ in the plane $$2 x+y-3 z=6$$. Then $$\alpha+\beta+\gamma$$ is equal to :

A. 10
B. 9
C. 5
D. 12

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1ln74ubxe/c878026c-5267-42b0-b10f-7150edf4c2a2/04392c20-602b-11ee-84d4-f1c1aec911f3/file-6y3zli1ln74ubxf.png)

Co-ordinate of image of point $P(2,3,5)$ in the plane $2 x+y-3 z=6$ is

$$
\begin{aligned}
\frac{\alpha-2}{2} & =\frac{\beta-3}{1}=\frac{\gamma-5}{-3}=\frac{-2(2 \times 2+3-3 \times 5-6)}{2^2+1^2+(-3)^2} \\\\
\frac{\alpha-2}{2} & =\frac{\beta-3}{1}=\frac{\gamma-5}{-3}=2 \\\\
\frac{\alpha-2}{2} & =2, \frac{\beta-3}{1}=2, \frac{\gamma-5}{-3}=2 \\\\
\alpha  & =6, \beta=5, \gamma=-1
\end{aligned}
$$

Hence, $\alpha+\beta+\gamma=6+5-1=10$

</details>

---

### Q126. (JEE MAIN 2023 · medium)

If equation of the plane that contains the point $$(-2,3,5)$$ and is perpendicular to each of the planes $$2 x+4 y+5 z=8$$ and $$3 x-2 y+3 z=5$$ is $$\alpha x+\beta y+\gamma z+97=0$$ then $$\alpha+\beta+\gamma=$$

A. 15
B. 16
C. 17
D. 18

**Answer:** A

<details><summary>Solution</summary>

The equation of plane that passes through the point $(-2,3,5)$ is

$$
a(x+2)+b(y-3)+c(z-5)=0
$$ ..........(i)

The plane is perpendicular to

$$
\begin{array}{ll}
2 x+4 y+5 z  =8 \text { and } 3 x-2 y+3 z=5 \\\\

\end{array}
$$

$$
\begin{array}{ll}
 \therefore   2 a+4 b+5 c=0 ..........(ii)\\\\
\text { and }  3 a-2 b+3 c=0 ..........(iii)
\end{array}
$$

$$
\begin{aligned}
& \therefore \quad \frac{\mathrm{a}}{\left|\begin{array}{cc}
4 & 5 \\
-2 & 3
\end{array}\right|}=\frac{-\mathrm{b}}{\left|\begin{array}{ll}
2 & 5 \\
3 & 3
\end{array}\right|}=\frac{\mathrm{c}}{\left|\begin{array}{cc}
2 & 4 \\
3 & -2
\end{array}\right|} \\\\
& \Rightarrow \frac{\mathrm{a}}{22}=\frac{\mathrm{b}}{9}=\frac{\mathrm{c}}{-16}
\end{aligned}
$$

$\therefore$ From Equation (i)
equation of plane

$$
\begin{aligned}
&22(x+2)+9(y-3)-16(z-5)=0 \\\\
&\Rightarrow 22 x+9 y-16 z+97=0
\end{aligned}
$$

Here, $\alpha=22, \beta=9, \gamma=-16$

$$
\therefore \alpha+\beta+\gamma=22+9-16=15
$$

</details>

---

### Q127. (JEE MAIN 2023 · medium)

Let the image of the point $$\mathrm{P}(1,2,6)$$ in the plane passing through the points $$\mathrm{A}(1,2,0), \mathrm{B}(1,4,1)$$ and $$\mathrm{C}(0,5,1)$$ be $$\mathrm{Q}(\alpha, \beta, \gamma)$$. Then $$\left(\alpha^{2}+\beta^{2}+\gamma^{2}\right)$$ is equal to :

A. 76
B. 62
C. 70
D. 65

**Answer:** D

<details><summary>Solution</summary>

Equation of plane passing through the points $A(1,2$, $0), B(1,4,1)$ and $C(0,5,1)$ is

$$
\begin{aligned}
& \left|\begin{array}{ccc}
x-1 & y-2 & z-0 \\
0 & 2 & 1 \\
-1 & 3 & 1
\end{array}\right|=0 \\\\
& \Rightarrow x+y-2 z=3
\end{aligned}
$$

Now $Q(\alpha, \beta, \gamma)$ is the image of the point $P(1,2,6)$ in the plane $x+y-2 z-3=0$

$$
\begin{array}{ll}
&\therefore  \frac{\alpha-1}{1}=\frac{\beta-2}{1}=\frac{\gamma-6}{-2}=\frac{-2[1+2-2(6)-3]}{1^2+1^2+(-2)^2} \\\\
&\Rightarrow  \frac{\alpha-1}{1}=\frac{\beta-2}{1}=\frac{\gamma-6}{-2}=4 \\\\
&\Rightarrow  \alpha=5, \beta=6, \gamma=-2
\end{array}
$$

$$
\text { Hence, } \alpha^2+\beta^2+\gamma^2=5^2+6^2+(-2)^2=65
$$

</details>

---

### Q128. (JEE MAIN 2023 · medium)

Let the line $$\frac{x}{1}=\frac{6-y}{2}=\frac{z+8}{5}$$ intersect the lines $$\frac{x-5}{4}=\frac{y-7}{3}=\frac{z+2}{1}$$ and $$\frac{x+3}{6}=\frac{3-y}{3}=\frac{z-6}{1}$$ at the points $$\mathrm{A}$$ and $$\mathrm{B}$$ respectively. Then the distance of the mid-point of the line segment $$\mathrm{AB}$$ from the plane $$2 x-2 y+z=14$$ is :

A. 3
B. $$\frac{10}{3}$$
C. 4
D. $$\frac{11}{3}$$

**Answer:** C

<details><summary>Solution</summary>

We have, $\frac{x}{1}=\frac{6-y}{2}=\frac{z+8}{5}$ intersect the line 

$\frac{x-5}{4}=\frac{y-7}{3}=\frac{z+2}{1}$ and $\frac{x+3}{6}=\frac{3-y}{3}=\frac{z-6}{1}$

$$
\begin{array}{ll}
& \text { Now, }  \frac{x}{1}=\frac{6-y}{2}=\frac{z+8}{5}=\lambda ...........(i)\\\\
& \Rightarrow  x=\lambda, y=6-2 \lambda, z=5 \lambda-8
\end{array}
$$

$$
\begin{array}{ll}
&\text { Also, } \frac{x-5}{4} =\frac{y-7}{3}=\frac{z+2}{1}=k ...........(ii)\\\\
&\Rightarrow x =4 k+5, y=3 k+7, z=k-2
\end{array}
$$

$$
\begin{array}{rlrl} 
& \frac{x+3}{6}=\frac{3-y}{3}=\frac{z-6}{1}=\mu ..........(iii)\\\\
&\Rightarrow x = 6 \mu-3, y=3-3 \mu, z=\mu+6
\end{array}
$$

On solving Eqs. (i) and (ii), we get $\lambda=1, k=-1$

$\therefore$ Co-ordinate of $A$ is $(1,4,-3)$

On solving Eqs. (i) and (iii), we get $\lambda=3, \mu=1$

$\therefore$ Co-ordinate of $\beta$ is $(3,0,7)$

Co-ordinate of mid-point of $A B$ is $\left(\frac{1+3}{2}, \frac{4+0}{2}, \frac{-3+7}{2}\right)$ or $(2,2,2)$

Perpendicular distance of mid-point of $A B$ from the plane $2 x-2 y+z=14$ is

$$
\frac{|2(2)-2(2)+2-14|}{\sqrt{2^2+(-2)^2+1^2}}=4
$$

</details>

---

### Q129. (JEE MAIN 2023 · medium)

The shortest distance between the lines $${{x + 2} \over 1} = {y \over { - 2}} = {{z - 5} \over 2}$$ and $${{x - 4} \over 1} = {{y - 1} \over 2} = {{z + 3} \over 0}$$ is :

A. 8
B. 7
C. 6
D. 9

**Answer:** D

<details><summary>Solution</summary>

Given, the lines are

$$
\begin{aligned}
\frac{x+2}{1} & =\frac{y}{-2}=\frac{z-5}{2} ~~~~..........(i)\\\\
\text { and } \frac{x-4}{1} & =\frac{y-1}{2}=\frac{z+3}{0} ~~~~..........(ii)
\end{aligned}
$$

Formula for shortest distance between two skew-lines,

$$
\begin{aligned}
S D & =\left|\frac{\left|\begin{array}{ccc}
x_2-x_1 & y_2-y_1 & z_2-z_1 \\
a_1 & b_1 & c_1 \\
a_2 & b_2 & c_2
\end{array}\right|}{\left|\begin{array}{ccc}
\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\
a_1 & b_1 & c_1 \\
a_2 & b_2 & c_2
\end{array}\right|}\right|=\left|\frac{\left|\begin{array}{ccc}
6 & 1 & -8 \\
1 & -2 & 2 \\
1 & 2 & 0
\end{array}\right|}{\left|\begin{array}{ccc}
\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\
1 & -2 & 2 \\
1 & 2 & 0
\end{array}\right|}\right| \\\\
& =\left|\frac{6(-4)-1(-2)-8(4)}{|-4 \hat{\mathbf{i}}+2 \hat{\mathbf{j}}+4 \hat{\mathbf{k}}|}\right| \\\\
& =\left|\frac{-24+2-32}{\sqrt{36}}\right| \\\\
& =\left|\frac{-54}{6}\right|=|-9|=9
\end{aligned}
$$

</details>

---

### Q130. (JEE MAIN 2023 · medium)

Let two vertices of a triangle ABC be (2, 4, 6) and (0, $$-$$2, $$-$$5), and its centroid be (2, 1, $$-$$1). If the image of the third vertex in the plane $$x+2y+4z=11$$ is $$(\alpha,\beta,\gamma)$$, then $$\alpha\beta+\beta\gamma+\gamma\alpha$$ is equal to :

A. 72
B. 74
C. 76
D. 70

**Answer:** B

<details><summary>Solution</summary>

Given that two vertex of a $\triangle A B C$ be $A(2,4,6)$ and 

$B(0,-2,-5)$ and $G=$ centroid $=(2,1,-1)$
[Given]

Let, the other vertex is $C(x, y, z)$

According to the question,

$$
\begin{aligned}
& \frac{2+0+x}{3}=2 \\\\
&\Rightarrow x  =4
\end{aligned}
$$

$$
\begin{aligned}
&\frac{4-2+y}{3}=1 \\\\
&\Rightarrow y=1
\end{aligned}
$$

$$
\begin{aligned}
& \frac{6-5+z}{3}=-1 \\\\
&\Rightarrow z=1
\end{aligned}
$$

Hence, third vertex is $C(4,1,-4)$

Now, if image of $C(4,1,-4)$ in the plane $x+2 y+4 z=11$ is $D(\alpha, \beta, \gamma)$.

So, $\frac{\alpha-4}{1}=\frac{\beta-1}{2}=\frac{\gamma+4}{4}=k$
(say)

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnbbqc7r/6c542301-d903-4fd1-a7ae-79fb8e9918bd/17b8dca0-6279-11ee-9a72-3138802cff89/file-6y3zli1lnbbqc8b.png)

$$
\Rightarrow \alpha=k+4, \beta=2 k+1, \gamma=4 k-4
$$

Then, co-ordinates of $D$ is $(k+4,2 k+1,4 k-4)$

Let, $E$ be the mid-point of $C D$, which lies on the plane $x+2 y+4 z=11$. 

Then, co-ordinates of $E$ is

$$
\left(\frac{k+8}{2}, \frac{2 k+2}{2}, \frac{4 k-8}{2}\right)=\left(\frac{k+8}{2}, k+1,2 k-4\right)
$$

Since, $E$ lies on the plane, $x+2 y+4 z-11=0$

$$
\begin{aligned}
& \text { So, } \frac{k+8}{2}+2 k+2+8 k-16-11=0 \\\\
& \Rightarrow \frac{k+8+4 k+4+16 k-54}{2}=0
\end{aligned}
$$

$$
\begin{array}{rlrl}
& \Rightarrow  21 k  =42 \\\\
& \Rightarrow  k  =2
\end{array}
$$

Hence, $D \equiv(6,5,4) \equiv(\alpha, \beta, \gamma)$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnbbyfva/975f2e66-a12d-4dc9-903b-55c6281e4359/f9019760-6279-11ee-9a72-3138802cff89/file-6y3zli1lnbbyfvb.png)

So, $\alpha=6, \beta=5, \gamma=4$

Now, $\alpha \beta+\beta \gamma+\gamma \alpha=6 \times 5+5 \times 4+4 \times 6$ 

$=30+20+24=74$

</details>

---

### Q131. (JEE MAIN 2023 · medium)

Let P be the point of intersection of the line $${{x + 3} \over 3} = {{y + 2} \over 1} = {{1 - z} \over 2}$$ and the plane $$x+y+z=2$$. If the distance of the point P from the plane $$3x - 4y + 12z = 32$$ is q, then q and 2q are the roots of the equation :

A. $${x^2} + 18x - 72 = 0$$
B. $${x^2} - 18x - 72 = 0$$
C. $${x^2} + 18x + 72 = 0$$
D. $${x^2} - 18x + 72 = 0$$

**Answer:** D

<details><summary>Solution</summary>

Given, equation of line is

$$
\begin{aligned}
& \frac{x+3}{3}=\frac{y+2}{1}=\frac{1-z}{2}=k \\\\
& \therefore x=3 k-3, y=k-2, z=1-2 k
\end{aligned}
$$

Since, given that $P \equiv(3 k-3, k-2,1-2 k)$ be the point of intersection of the given line and the plane $x+y+z=2$

$$
\begin{aligned}
&\text { So, }(3 k-3)+(k-2)+(1-2 k)  =2 \\\\
&\Rightarrow 2 k-4=2 \Rightarrow k =3
\end{aligned}
$$

Thus, $P=(6,1,-5)$

Now, distance of point $P$ from the plane $3 x-4 y+12 z=32$ is

$$
\begin{array}{rlrl} 
 &q =\left|\frac{18-4-60-32}{\sqrt{9+16+144}}\right|=\left|\frac{-78}{\sqrt{169}}\right| \\\\
&\Rightarrow  q  =\left|\frac{-78}{13}\right|=\frac{78}{13}=6 \\\\
&\therefore  q  =6 \Rightarrow 2 q=12
\end{array}
$$

Thus, $q$ and $2 q$ are roots of the equation $x^2-18 x+72=0$

</details>

---

### Q132. (JEE MAIN 2023 · hard)

For $$\mathrm{a}, \mathrm{b} \in \mathbb{Z}$$ and $$|\mathrm{a}-\mathrm{b}| \leq 10$$, let the angle between the plane $$\mathrm{P}: \mathrm{ax}+y-\mathrm{z}=\mathrm{b}$$ and the line $$l: x-1=\mathrm{a}-y=z+1$$ be $$\cos ^{-1}\left(\frac{1}{3}\right)$$. If the distance of the point $$(6,-6,4)$$ from the plane P is $$3 \sqrt{6}$$, then $$a^{4}+b^{2}$$ is equal to :

A. 48
B. 85
C. 32
D. 25

**Answer:** C

<details><summary>Solution</summary>

We have, $\theta=\cos ^{-1} \frac{1}{3}$

$$
\begin{aligned}
& \Rightarrow \cos \theta=\frac{1}{3} \\\\
& \therefore \sin \theta=\sqrt{1-\left(\frac{1}{3}\right)^2}=\sqrt{\frac{8}{9}}=\frac{2 \sqrt{2}}{3}
\end{aligned}
$$

The given plane line and are

$$
a x+y-z=b $$

$$ x-1=a-y=z+1
$$

$$
\begin{aligned}
& \therefore \sin \theta=\frac{a \cdot 1+(1)(-1)+(-1)(1)}{\sqrt{a^2+1^2+1^2} \sqrt{1^2+1^2+1^2}} \\\\
& \Rightarrow \frac{a-1-1}{\sqrt{a^2+2} \sqrt{3}}=\frac{2 \sqrt{2}}{3} \\\\
& \Rightarrow 3(a-2)=2 \sqrt{6} \sqrt{a^2+2} \\\\
& \Rightarrow 9\left(a^2+4-4 a\right)=24\left(a^2+2\right) \\\\
& \Rightarrow 9 a^2+36-36 a=24 a^2+48 \\\\
& \Rightarrow 15 a^2+36 a+12=0 \\\\
& \Rightarrow 5 a^2+12 a+4=0 \\\\
& \Rightarrow 5 a^2+10 a+2 a+4=0 \\\\
& \Rightarrow 5 a(a+2)+2(a+2)=0 \\\\
& \Rightarrow a=\frac{-2}{5},-2
\end{aligned}
$$

So, $a=-2$ [$$
\because a \in Z
$$]

Hence, the eqn. of plane is $-2 x+y-z-b=0$

$$
\begin{aligned}
& \text { Now, } d=\left|\frac{-12-6-4-b}{\sqrt{4+1+1}}\right|=3 \sqrt{6} \\\\
& \Rightarrow|-(b+22)|=18 \\\\
& \Rightarrow b=18-22=-4 \\\\
& \therefore a^4+b^2=(-2)^4+(-4)^2 \\\\
& =16+16=32
\end{aligned}
$$

</details>

---

### Q133. (JEE MAIN 2023 · medium)

Let $$\mathrm{P}$$ be the plane passing through the line 

$$\frac{x-1}{1}=\frac{y-2}{-3}=\frac{z+5}{7}$$ and the point $$(2,4,-3)$$. 

If the image of the point $$(-1,3,4)$$ in the plane P 

is $$(\alpha, \beta, \gamma)$$ then $$\alpha+\beta+\gamma$$ is equal to :

A. 10
B. 12
C. 9
D. 11

**Answer:** A

<details><summary>Solution</summary>

Equation of line : $\frac{x-1}{1}=\frac{y-2}{-3}=\frac{z+5}{7}$

Let $B \equiv(2,4,-3)$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lmyvtkfw/de189598-fad7-463c-a96b-e9cf1720e557/77a21fc0-5ba1-11ee-b31c-37f6bf9b942e/file-6y3zli1lmyvtkfx.png)

So, $\overrightarrow{\mathrm{AB}}=(2-1) \hat{i}+(4-2) \hat{j}+(-3+5) \hat{k}$ 

$=\hat{i}+2 \hat{j}+2 \hat{k}$

$$
\begin{aligned}
& \vec{n}=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
1 & -3 & 7 \\
1 & 2 & 2
\end{array}\right|=(-6-14) \hat{i}-(2-7) \hat{j}+(2+3) \hat{k} \\\\
& =-20 \hat{i}+5 \hat{j}+5 \hat{k} \\\\
& =-5(4 \hat{i}-\hat{j}-\hat{k})
\end{aligned}
$$

$\therefore$ Equation of plane is :

$$
4(x-1)+(-1)(y-2)-1(z+5)=0
$$

$$
\begin{aligned}
& \Rightarrow 4 x-4-y+2-z-5=0 \\\\
& \Rightarrow 4 x-y-z-7=0
\end{aligned}
$$

$\because$ Image of point $(-1,3,4)$ is $(\alpha, \beta, \gamma)$

$$
\begin{aligned}
& \text { So, } \frac{\alpha+1}{4}=\frac{\beta-3}{-1}=\frac{\gamma-4}{-1}=\frac{-2(-4-3-4-7)}{16+1+1}=2 \\\\
& \Rightarrow \alpha=7, \beta=1, \gamma=2 \\\\
& \text { So, } \alpha+\beta+\gamma=10
\end{aligned}
$$

</details>

---

### Q134. (JEE MAIN 2023 · medium)

The shortest distance between the lines $$\frac{x-4}{4}=\frac{y+2}{5}=\frac{z+3}{3}$$ and $$\frac{x-1}{3}=\frac{y-3}{4}=\frac{z-4}{2}$$ is :

A. $$3 \sqrt{6}$$
B. $$6 \sqrt{2}$$
C. $$6 \sqrt{3}$$
D. $$2 \sqrt{6}$$

**Answer:** A

<details><summary>Solution</summary>

The given lines are

$$\frac{x-4}{4}=\frac{y+2}{5}=\frac{z+3}{3}$$ and $$\frac{x-1}{3}=\frac{y-3}{4}=\frac{z-4}{2}$$

$$
\begin{aligned}
& \text { So, } \vec{b}_1=4 \hat{i}+5 \hat{j}+3 \hat{k} \\\\
& \vec{b}_2=3 \hat{i}+4 \hat{j}+2 \hat{k} \\\\
& \vec{a}_1=4 \hat{i}-2 \hat{j}-3 \hat{k} \\\\
&\vec{a}_2=\hat{i}+3 \hat{j}+4 \hat{k}
\end{aligned}
$$

$$
\begin{aligned}
& \therefore \vec{b}_1 \times \vec{b}_2=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
4 & 5 & 3 \\
3 & 4 & 2
\end{array}\right| \\\\
& =(10-12) \hat{i}-(8-9) \hat{j}+(16-15) \hat{k} \\\\
& =-2 \hat{i}+\hat{j}+\hat{k}
\end{aligned}
$$

$$
\begin{aligned}
& \text { Shortest distance, } d=\left|\frac{\left(\vec{a}_2-\vec{a}_1\right) \cdot\left(\vec{b}_1 \times \vec{b}_2\right)}{\left|\vec{b}_1 \times \vec{b}_2\right|}\right| \\\\
& =\left|\frac{(3 \hat{i}-5 \hat{j}-7 \hat{k}) \cdot(-2 \hat{i}+\hat{j}+\hat{k})}{\sqrt{4+1+1}}\right| \\\\
& =\left|\frac{-6-5-7}{\sqrt{6}}\right|=\frac{18}{\sqrt{6}}=3 \sqrt{6} \text { units }
\end{aligned}
$$

</details>

---

### Q135. (JEE MAIN 2023 · medium)

If the equation of the plane containing the line 

$$x+2 y+3 z-4=0=2 x+y-z+5$$ and perpendicular to the plane 

$\vec{r}=(\hat{i}-\hat{j})+\lambda(\hat{i}+\hat{j}+\hat{k})+\mu(\hat{i}-2 \hat{j}+3 \hat{k})$

 is $a x+b y+c z=4$, then $$(a-b+c)$$ is equal to :

A. 18
B. 22
C. 20
D. 24

**Answer:** B

<details><summary>Solution</summary>

Equation of plane $\mathrm{P}$ containing the given lines is

$$
\begin{aligned}
& (x+2 y+3 z-4)+\lambda(2 x+y-z+5)=0 \\\\
& \Rightarrow(1+2 \lambda) x+(2+\lambda) y+(3-\lambda) z+(-4+5 \lambda)=0
\end{aligned}
$$

Now, plane $\mathrm{P}$ is perpendicular to plane $\mathrm{P}^{\prime}$

$$
\vec{r}=(\hat{i}-\hat{j})+\lambda(\hat{i}+\hat{j}+\hat{k})+\mu(\hat{i}-2 \hat{j}+3 \hat{k})
$$

So, normal to plane $\mathrm{P}^{\prime}$ is

$$
\begin{aligned}
& \vec{n}=(\hat{i}+\hat{j}+\hat{k}) \times(\hat{i}-2 \hat{j}+3 \hat{k}) \\\\
& \Rightarrow \vec{n}=5 \hat{i}-2 \hat{j}-3 \hat{k}
\end{aligned}
$$

$\therefore \mathrm{P}$ and $\mathrm{P}^{\prime}$ are perpendicular

$$
\begin{aligned}
& \therefore 5(1+2 \lambda)-2(2+\lambda)-3(3-\lambda)=0 \\\\
& \Rightarrow 5+10 \lambda-4-2 \lambda-9+3 \lambda=0 \\\\
& \Rightarrow 11 \lambda=8 \Rightarrow \lambda=\frac{8}{11}
\end{aligned}
$$

$$
\begin{array}{r}
\therefore P:\left(1+\frac{16}{11}\right) x+\left(2+\frac{8}{11}\right) y+\left(3-\frac{8}{11}\right) z+\left(5 \times \frac{8}{11}-4\right) 
=0
\end{array}
$$

i.e., $27 x+30 y+25 z=4$

which is same as $a x+b y+c z=4$

$$
\begin{aligned}
& \therefore a=27, b=30 \text { and } c=25 \\\\
& \Rightarrow a-b+c=27-30+25=22
\end{aligned}
$$

</details>

---

### Q136. (JEE MAIN 2023 · medium)

A plane P contains the line of intersection of the plane $$\vec{r} \cdot(\hat{i}+\hat{j}+\hat{k})=6$$ and $$\vec{r} \cdot(2 \hat{i}+3 \hat{j}+4 \hat{k})=-5$$. If $$\mathrm{P}$$ passes through the point $$(0,2,-2)$$, then the square of distance of the point $$(12,12,18)$$ from the plane $$\mathrm{P}$$ is :

A. 310
B. 620
C. 1240
D. 155

**Answer:** B

<details><summary>Solution</summary>

Given plane $\vec{r} \cdot(\hat{i}+\hat{j}+\hat{k})=6$ and

$$
\vec{r} \cdot(2 \hat{i}+3 \hat{j}+4 \hat{k})=-5
$$

Equation of plane passing through both plane

$$
\begin{aligned}
& \mathrm{P}_1 \rightarrow(x \hat{i}+y \hat{j}+2 \hat{k})(\hat{i}+\hat{j}+\hat{k})=6 \\\\
& \mathrm{P}_1=x+y+z=6 \\\\
& \mathrm{P}_2 \rightarrow(x \hat{i}+y \hat{j}+z \hat{k}) \cdot(2 \hat{i}+3 \hat{j}+4 \hat{k})=-5 \\\\
& \mathrm{P}_2 \rightarrow=2 x+3 y+4 z=-5
\end{aligned}
$$

$$
\begin{aligned}
& \mathrm{P}_1+\lambda \mathrm{P}_2=0 \\\\
& \Rightarrow(x+y+z-6)+\lambda(2 x+3 y+4 z+5)=0
\end{aligned}
$$

passes through $(0,2,-2)$

$$
\begin{aligned}
& \Rightarrow(0+2-2-6)+\lambda(2 \times 0+3 \times 2+4 \times(-2)+5)=0 \\\\
& \Rightarrow \lambda=2
\end{aligned}
$$

Equation of plane

$$5 x+7 y+9 z+4=0$$

$\therefore$ Distance of the point $(12,12,18)$ from the plane

$$
\begin{aligned}
d & =\frac{5 \times 12+7 \times 12+9 \times 18+4}{\sqrt{5^2+7^2+9^2}} \\\\
& =\frac{60+84+162+4}{\sqrt{155}}=\frac{310}{\sqrt{155}} \\\\
\therefore d^2 & =\frac{310 \times 310}{155}=620
\end{aligned}
$$

</details>

---

### Q137. (JEE MAIN 2023 · medium)

Let the line $$\mathrm{L}$$ pass through the point $$(0,1,2)$$, intersect the line $$\frac{x-1}{2}=\frac{y-2}{3}=\frac{z-3}{4}$$ and be parallel to the plane $$2 x+y-3 z=4$$. Then the distance of the point $$\mathrm{P}(1,-9,2)$$ from the line $$\mathrm{L}$$ is :

A. 9
B. $$\sqrt{74}$$
C. $$\sqrt{69}$$
D. $$\sqrt{54}$$

**Answer:** B

<details><summary>Solution</summary>

Given line, $\frac{x-1}{2}=\frac{y-2}{3}=\frac{z-3}{1}=\lambda$ .........(i)

$\therefore$ Any point on the line $A(2 \lambda+1,3 \lambda+2, \lambda+3)$

Since, line $L$ pass through the point $B(0,1,2)$ and intersects line (i)

$\therefore$ Direction ratio of $A B$ are

$$
\begin{array}{ll} 
& 0-2 \lambda-1,1-3 \lambda-2,2-\lambda-3 \\\\
&\text { i.e., }  -2 \lambda-1,-3 \lambda-1,-\lambda-1
\end{array}
$$

Line $L$ parallel to the plane $2 x+y-3 z=4$

$$
\begin{aligned}
& \therefore 2(-2 \lambda-1)+1(-3 \lambda-1)-3(-\lambda-1)=0 \\\\
& \Rightarrow-4 \lambda-2-3 \lambda-1+3 \lambda+3=0 \\\\
& \Rightarrow -4 \lambda=0 \\\\
& \Rightarrow  \lambda=0 \\\\
& \therefore \text { Direction ratio of } A B=-1,-1,-1 \\\\
& \text { i.e., } 1,1,1
\end{aligned}
$$

$\therefore$ Equation of line $L$ is $\frac{x-0}{1}=\frac{y-1}{1}=\frac{z-2}{1}=\mu$

$$
\Rightarrow x=\mu, y=\mu+1, z=\mu+2
$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1locplbnw/62b80666-6a84-4264-9637-5115e1fdf309/4c1321b0-7708-11ee-a563-572884a00dbd/file-6y3zli1locplbnx.png)

$\therefore$ Direction ratios of $P Q=\mu-1, \mu+10, \mu$ 

Since, $P Q \perp L$

$$
\begin{aligned}
& \therefore  1(\mu-1)+1(\mu+10)+\mu(1)=0 \\\\
& \Rightarrow  \mu-1+\mu+10+\mu=0 \\\\
& \Rightarrow 3 \mu+9=0 \\\\
& \Rightarrow  \mu=-3 \\\\
& \therefore Q \text { is }(-3,-2,-1)
\end{aligned}
$$

$\therefore$ Distance of the point $P(1,-9,2)$ from the line $L$ is

$$
\begin{array}{r}
= \sqrt{(-3-1)^2+(-2+9)^2+(-1-2)^2} \\\\
= \sqrt{16+49+9}=\sqrt{74}
\end{array}
$$

</details>

---

### Q138. (JEE MAIN 2023 · medium)

If the equation of the plane passing through the line of intersection of the planes $$2 x-y+z=3,4 x-3 y+5 z+9=0$$ and parallel to the line $$\frac{x+1}{-2}=\frac{y+3}{4}=\frac{z-2}{5}$$ is $$a x+b y+c z+6=0$$, then $$a+b+c$$ is equal to :

A. 13
B. 15
C. 14
D. 12

**Answer:** C

<details><summary>Solution</summary>

Equation of plane intersection of two plane

$$
\mathrm{P}_1+\lambda \mathrm{P}_2=0
$$

$$
\mathrm{P}_1: 2 x-y+z=3, \text { and } \mathrm{P}_2: 4 x-3 y+5 z+9=0
$$

Equation of any plane passing through the intersection of given planes is 

$(2 x-y+z-3)+\lambda(4 x-3 y+5 z+9)=0$

$$
\Rightarrow(2+4 \lambda) x+(-1-3 \lambda) y+(1+5 \lambda) z+(-3+9 \lambda)=0
$$ ..........(i)

Plane (i) is parallel to given line

$$
\begin{aligned}
& \therefore  (-2)(2+4 \lambda)+4(-1-3 \lambda)+5(1+5 \lambda)  =0 \\\\
& \Rightarrow  -4-8 \lambda-4-12 \lambda+5+25 \lambda =0 \\\\
& \Rightarrow  5 \lambda-3 =0 \\\\
& \Rightarrow  \lambda =\frac{3}{5}
\end{aligned}
$$

Putting the value of $\lambda$ in Eq. (i), we get

$$
\begin{aligned}
& (2 x-y+z-3)+\frac{3}{5}(4 x-3 y+5 z+9)=0 \\\\
& \Rightarrow 11 x-7 y+10 z+6=0 \\\\
& \therefore a=11, b=-7, c=10 \text { and } d=6 \\\\
& \therefore a+b+c=11-7+10=14
\end{aligned}
$$

</details>

---

### Q139. (JEE MAIN 2023 · medium)

One vertex of a rectangular parallelopiped is at the origin $$\mathrm{O}$$ and the lengths of its edges along $$x, y$$ and $$z$$ axes are $$3,4$$ and $$5$$ units respectively. Let $$\mathrm{P}$$ be the vertex $$(3,4,5)$$. Then the shortest distance between the diagonal OP and an edge parallel to $$\mathrm{z}$$ axis, not passing through $$\mathrm{O}$$ or $$\mathrm{P}$$ is :

A. $$\frac{12}{\sqrt{5}}$$
B. $$12 \sqrt{5}$$
C. $$\frac{12}{5}$$
D. $$\frac{12}{5 \sqrt{5}}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnq8po6g/d220c54e-806e-4b56-ac43-a5312272c160/0b7f4280-6aad-11ee-822f-a9d01571f2aa/file-6y3zli1lnq8po6h.png)

Equation of $O P$ is

$$
\begin{aligned}
&\frac{x-0}{3-0}=\frac{y-0}{4-0}  =\frac{z-0}{5-0} \\\\
&\Rightarrow  \frac{x}{3} =\frac{y}{4}=\frac{z}{5}
\end{aligned}
$$

Equation of edge parallel to $Z$-axis is

$$
\frac{x-3}{0}=\frac{y-0}{0}=\frac{z-5}{1}
$$

$\therefore$ Shortest distance

$$
=\frac{\left|\begin{array}{ccc}
x_2-x_1 & y_2-y_1 & z_2-z_1 \\
a_1 & b_1 & c_1 \\
a_2 & b_2 & c_2
\end{array}\right|}{\sqrt{\begin{array}{r}
\left(a_1 b_2-a_2 b_1\right)^2+\left(b_1 c_2-b_2 c_1\right)^2
+\left(c_1 a_2-c_2 a_1\right)^2
\end{array}}}
$$

Here,

$$
\begin{aligned}
& x_1=0, y_1=0, z_1=0 \\\\
& x_2=3, y_2=0, z_2=5 \\\\
& a_1=3, b_1=4, c_1=5 \\\\
& a_2=0, b_2=0, c_2=1
\end{aligned}
$$

$$
\therefore\left|\begin{array}{ccc}
x_2-x_1 & y_2-y_1 & z_2-z_1 \\
a_1 & b_1 & c_1 \\
a_2 & b_2 & c_2
\end{array}\right|=\left|\begin{array}{ccc}
3 & 0 & 5 \\
3 & 4 & 5 \\
0 & 0 & 1
\end{array}\right|=4(3)=12
$$

$\begin{aligned} & \text { and } \sqrt{\left(a_1 b_2-a_2 b_1\right)^2+\left(b_1 c_2-b_2 c_1\right)^2+\left(c_1 a_2-c_2 a_1\right)^2} \\\\ & =\sqrt{0+(4-0)^2+(0-3)^2} \\\\ & =\sqrt{16+9}=5 \\\\ & \therefore \text { Required shortest distance }=\frac{12}{5} \\\\ & \end{aligned}$

</details>

---

### Q140. (JEE MAIN 2023 · medium)

Let the plane P pass through the intersection of the planes $$2x+3y-z=2$$ and $$x+2y+3z=6$$, and be perpendicular to the plane $$2x+y-z+1=0$$. If d is the distance of P from the point ($$-$$7, 1, 1), then $$\mathrm{d^{2}}$$ is equal to :

A. $$\frac{250}{83}$$
B. $$\frac{250}{82}$$
C. $$\frac{15}{53}$$
D. $$\frac{25}{83}$$

**Answer:** A

<details><summary>Solution</summary>

Plane $P$, is passing through intersection of the two planes, so,

$$
\begin{aligned}
& 2 x+3 y-z-2+\lambda(x+2 y+3 z-6)=0 \\\\
& x(2+\lambda)+y(3+2 \lambda)+z(3 \lambda-1)-2-6 \lambda=0
\end{aligned}
$$

It is perpendicular with plane, $2 x+y-2+1=0$

So, $(2+\lambda) 2+(3+2 \lambda) 1+(3 \lambda-1)(-1)=0$

$\lambda=-8$

So, plane $p_1:-6 x-13 y-25 z+46=0$

Distance of plane $p$ from the point $(-7,1,1)$

$$
\begin{aligned}
& d=\frac{|+42-13-25+46|}{\sqrt{36+169+625}}=\frac{50}{\sqrt{830}} \\\\
& d^2=\frac{2500}{830}=\frac{250}{83}
\end{aligned}
$$

</details>

---

### Q141. (JEE MAIN 2023 · medium)

The shortest distance between the lines 

$${{x - 5} \over 1} = {{y - 2} \over 2} = {{z - 4} \over { - 3}}$$ and 

$${{x + 3} \over 1} = {{y + 5} \over 4} = {{z - 1} \over { - 5}}$$ is :

A. $$7\sqrt 3 $$
B. $$5\sqrt 3 $$
C. $$4\sqrt 3 $$
D. $$6\sqrt 3 $$

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{L}_1: \frac{x-5}{1}=\frac{y-2}{2}=\frac{z-4}{-3} \\\\
& \overrightarrow{a_1}=5 \hat{i}+2 \hat{j}+4 \hat{k} \\\\
& \overrightarrow{r_1}=\hat{i}+2 \hat{j}-3 \hat{k} \\\\
& \mathrm{~L}_2: \frac{x+3}{1}=\frac{y+5}{4}=\frac{z-1}{-5} \\\\
& \overrightarrow{a_2}=-3 \hat{i}-5 \hat{j}+\hat{k} \\\\
& \overrightarrow{r_2}=\hat{i}+4 \hat{j}-5 \hat{k} \\\\
& \overrightarrow{r_1} \times \overrightarrow{r_2}=\left|\begin{array}{lll}
\hat{i} & \hat{j} & \hat{k} \\
1 & 2 & -3 \\
1 & 4 & -5
\end{array}\right| \\\\
& =2 \hat{i}+2 \hat{j}+2 \hat{k}
\end{aligned}
$$

$$
\begin{aligned}
& \text { Shortest distance (d) }=\left|\frac{\left(\overrightarrow{r_1} \times \overrightarrow{r_2}\right) \cdot\left(\overrightarrow{a_1}-\overrightarrow{a_2}\right)}{\left|\overrightarrow{r_1} \times \overrightarrow{r_2}\right|}\right| \\\\
& =\frac{36}{2 \sqrt{3}}=6 \sqrt{3}
\end{aligned}
$$

</details>

---

### Q142. (JEE MAIN 2023 · medium)

Let the image of the point $$P(2,-1,3)$$ in the plane $$x+2 y-z=0$$ be $$Q$$. 

Then the distance of the plane $$3 x+2 y+z+29=0$$ from the point $$Q$$ is :

A. $$2\sqrt{14}$$
B. $$\frac{22\sqrt2}{7}$$
C. $$\frac{24\sqrt2}{7}$$
D. $$3\sqrt{14}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lea9v38f/9887ff8f-08e7-4f18-9711-257b854f4854/0e8003e0-afb7-11ed-a5f0-99851f9df37c/file-1lea9v38g.png)

Equation of line PM $\frac{x-2}{1}=\frac{y+1}{2}=\frac{z-3}{-1}=\lambda$

Any point on line $=(\lambda+2,2 \lambda-1,-\lambda+3)$

For point ' $m$ ' $(\lambda+2)+2(2 \lambda-1)-(3-\lambda)=0$

$$ \Rightarrow $$ $$
\lambda=\frac{1}{2}
$$

Point $\mathrm{m}\left(\frac{1}{2}+2,2 \times \frac{1}{2}-1, \frac{-1}{2}+3\right)$

$$
=\left(\frac{5}{2}, 0, \frac{5}{2}\right)
$$

For Image $\mathrm{Q}(\alpha, \beta, \gamma)$

$$
\begin{aligned}
& \frac{\alpha+2}{2}=\frac{5}{2}, \frac{\beta-1}{2}=0, \\\\
& \frac{\gamma+3}{2}=\frac{5}{2}
\end{aligned}
$$

$$
\begin{aligned}
& Q:(3,1,2) \\\\
& d=\left|\frac{3(3)+2(1)+2+29}{\sqrt{3^2+2^2+1^2}}\right| \\\\
& \Rightarrow d=\frac{42}{\sqrt{14}}=3 \sqrt{14}
\end{aligned}
$$

</details>

---

### Q143. (JEE MAIN 2023 · medium)

Let the plane $\mathrm{P}: 8 x+\alpha_{1} y+\alpha_{2} z+12=0$ be parallel to

 the line $\mathrm{L}: \frac{x+2}{2}=\frac{y-3}{3}=\frac{z+4}{5}$. If the

intercept of $\mathrm{P}$

 on the $y$-axis is 1 , then the distance between $\mathrm{P}$ and $\mathrm{L}$ is :

A. $\frac{6}{\sqrt{14}}$
B. $\sqrt{14}$
C. $\sqrt{\frac{2}{7}}$
D. $\sqrt{\frac{7}{2}}$

**Answer:** B

<details><summary>Solution</summary>

P: $8 x+\alpha_{1} \mathrm{y}+\alpha_{2} \mathrm{z}+12=0$

L: $\frac{\mathrm{x}+2}{2}=\frac{\mathrm{y}-3}{3}=\frac{\mathrm{z}+4}{5}$

$\because \mathrm{P}$ is parallel to $\mathrm{L}$

$\Rightarrow 8(2)+\alpha_{1}(3)+5\left(\alpha_{2}\right)=0$

$\Rightarrow 3 \alpha_{1}+5\left(\alpha_{2}\right)=-16$

Also $y$-intercept of plane $P$ is 1

$\Rightarrow \alpha_{1}=-12$

And $\alpha_{2}=4$

$\Rightarrow$ Equation of plane $\mathrm{P}$ is $2 \mathrm{x}-3 \mathrm{y}+\mathrm{z}+3=0$

$\Rightarrow$ Distance of line L from Plane $\mathrm{P}$ is

$=\left|\frac{0-3(6)+1+3}{\sqrt{4+9+1}}\right|$

$=\sqrt{14}$

</details>

---

### Q144. (JEE MAIN 2023 · medium)

The foot of perpendicular from the origin $\mathrm{O}$ to a plane $\mathrm{P}$ which meets the co-ordinate axes at the points $\mathrm{A}, \mathrm{B}, \mathrm{C}$ is $(2, \mathrm{a}, 4), \mathrm{a} \in \mathrm{N}$. If the volume of the tetrahedron $\mathrm{OABC}$ is 144 unit$^{3}$, then which of the following points is **NOT** on P ?

A. $(3,0,4)$
B. $(0,6,3)$
C. $(0,4,4)$
D. $(2,2,4)$

**Answer:** A

<details><summary>Solution</summary>

Equation of Plane:

$$
\begin{aligned}
& (2 \hat{i}+a \hat{j}+4 \hat{\mathrm{k}}) \cdot[(\mathrm{x}-2) \hat{\mathrm{i}}+(\mathrm{y}-\mathrm{a}) \hat{\mathrm{j}}+(\mathrm{z}-4) \hat{\mathrm{k}}]=0 \\\\
& \Rightarrow 2 \mathrm{x}+\mathrm{ay}+4 \mathrm{z}=20+\mathrm{a}^{2} \\\\
& \Rightarrow \mathrm{A} \equiv\left(\frac{20+\mathrm{a}^{2}}{2}, 0,0\right) \\\\
& \mathrm{B} \equiv\left(0, \frac{20+\mathrm{a}^{2}}{\mathrm{a}}, 0\right) \\\\
& \mathrm{C} \equiv\left(0,0, \frac{20+\mathrm{a}^{2}}{4}\right) \\\\
& \Rightarrow \text { Volume of tetrahedron } \\\\
& =\frac{1}{6}\left[ {\matrix{
   {\overrightarrow a } & {\overrightarrow b } & {\overrightarrow c }  \cr 

 } } \right] \\\\
& =\frac{1}{6} \overrightarrow{\mathrm{a}} \cdot(\overrightarrow{\mathrm{b}} \times \overrightarrow{\mathrm{c}}) \\\\
& \Rightarrow \frac{1}{6}\left(\frac{20+\mathrm{a}^{2}}{2}\right) \cdot\left(\frac{20+\mathrm{a}^{2}}{\mathrm{a}}\right) \cdot\left(\frac{20+\mathrm{a}^{2}}{4}\right)=144 \\\\
& \Rightarrow\left(20+\mathrm{a}^{2}\right)^{3}=144 \times 48 \times \mathrm{a} \\\\
& \Rightarrow \mathrm{a}=2 \\\\
& \Rightarrow \text { Equation of plane is } 2 \mathrm{x}+2 \mathrm{y}+4 \mathrm{z}=24 \\\\
& \text { Or } \mathrm{x}+\mathrm{y}+2 \mathrm{z}=12 \\\\
& \Rightarrow(3,0,4) \quad \text { Not }  \text { lies on }  \text { the } \\\\
& \mathrm{x}+\mathrm{y}+2 \mathrm{z}=12
\end{aligned}
$$

</details>

---

### Q145. (JEE MAIN 2023 · easy)

Let $P$ be the plane, passing through the point $(1,-1,-5)$ and perpendicular to the line joining the points $(4,1,-3)$ and $(2,4,3)$. Then the distance of $P$ from the point $(3,-2,2)$ is :

A. 5
B. 4
C. 6
D. 7

**Answer:** A

<details><summary>Solution</summary>

Equation of Plane :

$$
2(x-1)-3(y+1)-6(z+5)=0
$$

or $2 x-3 y-6 z=35$

$\Rightarrow$ Required distance $=$

$$
\frac{|2(3)-3(-2)-6(2)-35|}{\sqrt{4+9+36}}
$$ = 5

</details>

---

### Q146. (JEE MAIN 2023 · medium)

If a point $\mathrm{P}(\alpha, \beta, \gamma)$ satisfying

$$\left( {\matrix{
   \alpha  & \beta  & \gamma   \cr 

 } } \right)\left( {\matrix{
   2 & {10} & 8  \cr 
   9 & 3 & 8  \cr 
   8 & 4 & 8  \cr 

 } } \right) = \left( {\matrix{
   0 & 0 & 0  \cr 

 } } \right)$$

lies on the plane $2 x+4 y+3 z=5$, then $6 \alpha+9 \beta+7 \gamma$ is equal to :

A. $\frac{11}{5}$
B. 11
C. $-1$
D. $\frac{5}{4}$

**Answer:** B

<details><summary>Solution</summary>

Point $\mathrm{P}(\alpha, \beta, \gamma)$ lies on the plane $2 x+4 y+3 z=5$,

$$ \therefore $$ $2 \alpha+4 \beta+3 \gamma=5$ ........(1)

Given, $$\left( {\matrix{
   \alpha  & \beta  & \gamma   \cr 

 } } \right)\left( {\matrix{
   2 & {10} & 8  \cr 
   9 & 3 & 8  \cr 
   8 & 4 & 8  \cr 

 } } \right) = \left( {\matrix{
   0 & 0 & 0  \cr 

 } } \right)$$

$$ \therefore $$ $2 \alpha+9 \beta+8 \gamma=0$ .......(2)

and $10 \alpha+3 \beta+4 \gamma=0$ ........(3)

and $8 \alpha+8 \beta+8 \gamma=0$ ..........(4)

Subtract (4) from (2)

$-6 \alpha+\beta=0$

$\beta=6 \alpha$

From equation (4)

$8 \alpha+48 \alpha+8 \gamma=0$

$\gamma=-7 \alpha$

From equation (1)

$2 \alpha+24 \alpha-21 \alpha=5$

$5 \alpha=5$

$\alpha=1$

$\beta=+6, \quad \gamma=-7$

$\therefore 6 \alpha+9 \beta+7 \gamma$

$=6+54-49$

$=11$

</details>

---

### Q147. (JEE MAIN 2023 · medium)

Let the shortest distance between the lines 

$$L: \frac{x-5}{-2}=\frac{y-\lambda}{0}=\frac{z+\lambda}{1}, \lambda \geq 0$$ and 

$$L_{1}: x+1=y-1=4-z$$ be $$2 \sqrt{6}$$. If $$(\alpha, \beta, \gamma)$$ lies on $$L$$, 

then which of the following is NOT possible?

A. $$\alpha+2 \gamma=24$$
B. $$2 \alpha+\gamma=7$$
C. $$\alpha-2 \gamma=19$$
D. $$2 \alpha-\gamma=9$$

**Answer:** A

<details><summary>Solution</summary>

$\frac{x-5}{-2}=\frac{y-\lambda}{0}=\frac{z+\lambda}{1}, \lambda \geq 0$

$$
\begin{aligned}
& \frac{x+1}{1}=\frac{y-1}{1}=\frac{z-4}{-1} \\\\
& \vec{a}_{1}=5 \hat{i}+\lambda \hat{j}-\lambda \hat{k}_{,} \vec{a}_{2}=-\hat{i}+\hat{j}+4 \hat{k} \\\\
& \vec{a}_{1}-\vec{a}_{2}=6 \hat{i}+(\lambda-1) \hat{j}-(\lambda+4) \hat{k} \\\\
& \vec{b}_{1}=-2 \hat{i}+\hat{k}, \vec{b}=\hat{i}+\hat{j}-\hat{k} \\\\
& \vec{b}_{1} \times \vec{b}_{2}=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
-2 & 0 & 1 \\
1 & 1 & -1
\end{array}\right| \\
& =-\hat{i}-\hat{j}-2 \hat{k}
\end{aligned}
$$

$\left(\vec{a}_{1}-\vec{a}_{2}\right) \cdot \vec{b}_{1} \times \vec{b}_{2}=-6+1-\lambda+2 \lambda+8=\lambda+3$

and $\left|\vec{b}_{1} \times \vec{b}_{2}\right|=\sqrt{6}$

$\because \frac{|\lambda+3|}{\sqrt{6}}=2 \sqrt{6}$

$\therefore \lambda=9, \because \lambda \geq 0$

$\therefore \quad L: \frac{x-5}{-2}=\frac{y-9}{0}=\frac{z+9}{1}=k$

$\therefore \quad \alpha=-2 k+5, \beta=9, \gamma=k-9$

Here $k$ is real then

$\alpha+2 \gamma=-13 \neq 24$.

But all other are in terms of $k$ hence possible.

</details>

---

### Q148. (JEE MAIN 2023 · medium)

A vector $\vec{v}$ in the first octant is inclined to the $x$-axis at $60^{\circ}$, to the $y$-axis at 45 and to the $z$-axis at an acute angle. If a plane passing through the points $(\sqrt{2},-1,1)$ and $(a, b, c)$, is normal to $\vec{v}$, then :

A. $a+b+\sqrt{2} c=1$
B. $\sqrt{2} a+b+c=1$
C. $\sqrt{2} a-b+c=1$
D. $a+\sqrt{2} b+c=1$

**Answer:** D

<details><summary>Solution</summary>

$$l = {1 \over 2},m = {1 \over {\sqrt 2 }},n = \cos \theta $$

$${l^2} + {m^2} + {n^2} = 1$$

$$ \Rightarrow {1 \over 4} + {1 \over 2} + {n^2} = 1 \Rightarrow {n^2} = {1 \over 4} \Rightarrow n = \, + \,{1 \over 2}$$

$$\theta$$ is acute $$\therefore$$ $$n = {1 \over 2}$$

$$\therefore$$ $$\overrightarrow v  = k\left( {{1 \over 2}\widehat i + {1 \over {\sqrt 2 }}\widehat j + {1 \over 2}\widehat k} \right),k \in R$$

$$\overrightarrow v .\,(\overrightarrow a  - \overrightarrow b ) = 0$$

$$(\sqrt 2  - a){1 \over 2} + ( - 1 - b){1 \over {\sqrt 2 }} + (1 - c){1 \over 2} = 0$$

$$ \Rightarrow {a \over 2} + {b \over {\sqrt 2 }} + {c \over 2} = {1 \over 2}$$

$$ \Rightarrow a + \sqrt 2 b + c = 1$$

</details>

---

### Q149. (JEE MAIN 2023 · medium)

If a plane passes through the points $(-1, k, 0),(2, k,-1),(1,1,2)$ and is parallel to the line $\frac{x-1}{1}=\frac{2 y+1}{2}=\frac{z+1}{-1}$, then the value of $\frac{k^2+1}{(k-1)(k-2)}$ is :

A. $\frac{17}{5}$
B. $\frac{6}{13}$
C. $\frac{13}{6}$
D. $\frac{5}{17}$

**Answer:** C

<details><summary>Solution</summary>

Let $$P \equiv ( - 1,k,0),Q \equiv (2,k, - 1)$$ & $$R(1,1,2)$$

$$\overrightarrow P R = 2\widehat i + (1 - k)\widehat j + 2\widehat k$$

& $$\overrightarrow Q R =  - \widehat i + (1 - k)\widehat j + 3\widehat k$$

$$\therefore$$ Normal to plane will be

$$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   2 & {(1 - k)} & 2  \cr 
   { - 1} & {(1 - k)} & 3  \cr 

 } } \right| = \widehat i(1 - k) - \widehat j(8) + 3\widehat k(1 - k)$$

If line is parallel to this we have

$$1(1 - k) + 1( - 8) + ( - 3)(1 - k) = 0$$

$$ \Rightarrow 2(1 - k) =  - 8$$

$$ \Rightarrow 1 - k =  - 4 \Rightarrow k = 5$$

$$\therefore$$ $${{{k^2} + 1} \over {(k - 1)(k - 2)}} = {{26} \over {4.3}} = {{13} \over 6}$$

</details>

---

### Q150. (JEE MAIN 2023 · medium)

The line $$l_1$$ passes through the point (2, 6, 2) and is perpendicular to the plane $$2x+y-2z=10$$. Then the shortest distance between the line $$l_1$$ and the line $$\frac{x+1}{2}=\frac{y+4}{-3}=\frac{z}{2}$$ is :

A. 9
B. 7
C. $$\frac{19}{3}$$
D. $$\frac{13}{3}$$

**Answer:** A

<details><summary>Solution</summary>

Equation of $${l_1} = {{x - 2} \over 2} = {{y - 6} \over 1} = {{z - 2} \over { - 2}}$$

Shortest distance with $${{x + 1} \over 2} = {{y + 4} \over { - 3}} = {z \over 2}$$ is

S.d $$ = \left| {{{\matrix{
   3 & {10} & 2  \cr 
   2 & 1 & { - 2}  \cr 
   2 & { - 3} & 2  \cr 

 } } \over {\left| { - 4\widehat i - 8\widehat j - 8\widehat k} \right|}}} \right| = \left| {{{( - 12) - 10(8) + 2( - 8)} \over {12}}} \right|$$

= 9 units

</details>

---

### Q151. (JEE MAIN 2023 · medium)

The plane $$2x-y+z=4$$ intersects the line segment joining the points A ($$a,-2,4)$$ and B ($$2,b,-3)$$ at the point C in the ratio 2 : 1 and the distance of the point C from the origin is $$\sqrt5$$. If $$ab < 0$$ and P is the point $$(a-b,b,2b-a)$$ then CP$$^2$$ is equal to :

A. $$\frac{17}{3}$$
B. $$\frac{97}{3}$$
C. $$\frac{16}{3}$$
D. $$\frac{73}{3}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1let6xptn/17e2a896-c42e-490f-a47a-4034b21a373c/808505a0-ba1e-11ed-b1c7-2f0d4a78b053/file-1let6xpto.png)

$$C:\left( {{{a + 4} \over 3},{{ - 2 + 2b} \over 3},{{4 - 6} \over 3}} \right)$$

$$ = \left( {{{a + 4} \over 3},{{ - 2 + 2b} \over 3},{{ - 2} \over 3}} \right)$$

C lies on plane $$2x - y + z = 4$$

$$2\left( {{{a + 4} \over 3}} \right) - \left( {{{2b - 2} \over 3}} \right) - {2 \over 3} = 4$$

$$ \Rightarrow 2a + 8 - 2b + 2 - 2 = 12$$

$$ \Rightarrow a - b = 2$$ ..... (i)

Now, $$OP = \sqrt 5 $$

$${\left( {{{a + 4} \over 3}} \right)^2} + {\left( {{{2b - 2} \over 3}} \right)^2} + {4 \over 9} = 5$$ and using (i)

$$a = {{11} \over 5},1$$

$$ \Rightarrow b = {1 \over 5}, - 1$$

as also $$ \Rightarrow a = 1,b =  - 1$$

$$P(2, - 1, - 3),c\left( {{5 \over 3},{{ - 4} \over 3},{{ - 2} \over 3}} \right)$$

$$C{P^2} = {1 \over 9} + {1 \over 9} + {{49} \over 9} = {{17} \over 3}$$

</details>

---

### Q152. (JEE MAIN 2023 · medium)

If the lines $${{x - 1} \over 1} = {{y - 2} \over 2} = {{z + 3} \over 1}$$ and $${{x - a} \over 2} = {{y + 2} \over 3} = {{z - 3} \over 1}$$ intersect at the point P, then the distance of the point P from the plane $$z = a$$ is :

A. 28
B. 22
C. 10
D. 16

**Answer:** A

<details><summary>Solution</summary>

$${{x - 1} \over 1} = {{y - 2} \over 2} = {{z + 3} \over 1} = \lambda $$ (say)

& $${{x - a} \over 2} = {{y + 2} \over 3} = {{z - 3} \over 1} = \mu $$ (say)

$$\therefore$$ $$\lambda  + 1 = 2\mu  + a$$ ...... (i)

$$2\lambda  + 2 = 3\mu  - 2$$ ..... (ii)

$$\lambda  - 3 = \mu  + 3$$ .... (iii)

By (i) & (ii)

$$ \Rightarrow 3\mu  - 2 = 4\mu  + 2a + 2$$

$$\mu=-2(1+a)$$ & $$\lambda=5-3a$$

Put $$\lambda$$ & $$\mu$$ in (iii) we get

$$a=-9$$

$$\mu=16$$

$$\lambda=22$$

$$\therefore$$ Point of intersection $$\equiv(23,46,19)$$

Distance from $$z=-9$$ is 28

</details>

---

### Q153. (JEE MAIN 2023 · medium)

The shortest distance between the lines $${{x - 1} \over 2} = {{y + 8} \over -7} = {{z - 4} \over 5}$$ and $${{x - 1} \over 2} = {{y - 2} \over 1} = {{z - 6} \over { - 3}}$$ is :

A. $$2\sqrt3$$
B. $$3\sqrt3$$
C. $$4\sqrt3$$
D. $$5\sqrt3$$

**Answer:** C

<details><summary>Solution</summary>

$${\overrightarrow r _1} = \widehat i - 8\widehat j + 4\widehat k$$

$${\overrightarrow r _2} = \widehat i + 2\widehat j + 6\widehat k$$

$$\overrightarrow a  = 2\widehat i - 7\widehat j + 5\widehat k$$

$$\overrightarrow b  = 2\widehat i + \widehat j - 3\widehat k$$

S.D. $$ = {{\left| {\matrix{
   {{{\overrightarrow r }_1} - {{\overrightarrow r }_2}} & {\matrix{
   {\overrightarrow a } & {\overrightarrow b }  \cr 

 } }  \cr 

 } } \right|} \over {\left| {\overrightarrow a  \times \overrightarrow b } \right|}}$$

$$\left[ {\matrix{
   {{{\overrightarrow r }_1} - {{\overrightarrow r }_2}} & {\matrix{
   {\overrightarrow a } & {\overrightarrow b }  \cr 

 } }  \cr 

 } } \right] = \left| {\matrix{
   0 & { - 10} & { - 2}  \cr 
   2 & { - 7} & 5  \cr 
   2 & 1 & { - 3}  \cr 

 } } \right|$$

$$\therefore$$ $$10( - 16) - 2(16) =  - 192$$

$$\left| {\left[ {\matrix{
   {{{\overrightarrow r }_1} - {{\overrightarrow r }_2}} & {\matrix{
   {\overrightarrow a } & {\overrightarrow b }  \cr 

 } }  \cr 

 } } \right]} \right| = 192$$

$$\overrightarrow a  \times \overrightarrow b  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   2 & { - 7} & 5  \cr 
   2 & 1 & { - 3}  \cr 

 } } \right| = 16\widehat i + 16\widehat j + 16\widehat k$$

$$\overrightarrow a  \times \overrightarrow b  = 16\sqrt 3 $$

S.D. $$ = {{192} \over {16\sqrt 3 }} = 4\sqrt 3 $$

</details>

---

### Q154. (JEE MAIN 2023 · medium)

The foot of perpendicular of the point (2, 0, 5) on the line $${{x + 1} \over 2} = {{y - 1} \over 5} = {{z + 1} \over { - 1}}$$ is ($$\alpha,\beta,\gamma$$). Then, which of the following is NOT correct?

A. $$\frac{\alpha}{\beta}=-8$$
B. $$\frac{\alpha \beta}{\gamma}=\frac{4}{15}$$
C. $$\frac{\beta}{\gamma}=-5$$
D. $$\frac{\gamma}{\alpha}=\frac{5}{8}$$

**Answer:** C

<details><summary>Solution</summary>

$$
\mathrm{L}: \frac{\mathrm{x}+1}{2}=\frac{y-1}{5}=\frac{z+1}{-1}=\lambda \text { (let) }
$$

![](https://app-content.cdn.examgoal.net/image/1lef5vgns/9610cbeb-a0ae-4272-89c8-8cbf8a31b61b/5f9aceb0-b267-11ed-9d4d-b96eca78f2e5/file-1lef5vgnx.png)

Let foot of perpendicular is

$$
\begin{aligned}
& \mathrm{P}(2 \lambda-1,5 \lambda+1,-\lambda-1) \\\\
& \overrightarrow{\mathrm{PA}}=(3-2 \lambda) \hat{\mathrm{i}}-(5 \lambda+1) \hat{\mathrm{j}}+(6+\lambda) \hat{\mathrm{k}} \\\\
& \text { Direction ratio of line } \Rightarrow \overrightarrow{\mathrm{b}}=2 \hat{\mathrm{i}}+5 \hat{\mathrm{j}}-\hat{\mathrm{k}} \\\\
& \text { Now, } \Rightarrow \overrightarrow{\mathrm{PA}} \cdot \overrightarrow{\mathrm{b}}=0 \\\\
& \Rightarrow 2(3-2 \lambda)-5(5 \lambda+1)-(6+\lambda)=0 \\\\
& \Rightarrow \lambda=\frac{-1}{6} \\\\
& \mathrm{P}(2 \lambda-1,5 \lambda+1,-\lambda-1) \equiv \mathrm{P}(\alpha, \beta, \gamma) \\\\
& \Rightarrow \alpha=2\left(-\frac{1}{6}\right)-1=-\frac{4}{3} \Rightarrow \alpha=-\frac{4}{3} \\\\
& \Rightarrow \beta=5\left(-\frac{1}{6}\right)+1=\frac{1}{6} \Rightarrow \beta=\frac{1}{6} \\\\
& \Rightarrow \gamma=-\lambda-1=\frac{1}{6}-1 \Rightarrow \gamma=-\frac{5}{6}
\end{aligned}
$$

</details>

---

### Q155. (JEE MAIN 2023 · medium)

The shortest distance between the lines $$x+1=2y=-12z$$ and $$x=y+2=6z-6$$ is :

A. 3
B. $$\frac{5}{2}$$
C. $$\frac{3}{2}$$
D. 2

**Answer:** D

<details><summary>Solution</summary>

$L_{1}: \frac{x+1}{1}=\frac{y}{\frac{1}{2}}=\frac{z}{\frac{-1}{12}}$

$$
\begin{aligned}
& L_{2}: \frac{x}{1}=\frac{y+2}{1}=\frac{z-1}{\frac{1}{6}} \\\\
& \text { S.D }=\left|\frac{(-\hat{i}+2 \hat{j}-\hat{k}) \cdot(2 \hat{i}-3 \hat{j}+6 \hat{k})}{7}\right| \\\\
& =\left|\frac{-2-6-6}{7}\right|=2 \text { units }
\end{aligned}
$$

</details>

---

### Q156. (JEE MAIN 2023 · medium)

The distance of the point P(4, 6, $$-$$2) from the line passing through the point ($$-$$3, 2, 3) and parallel to a line with direction ratios 3, 3, $$-$$1 is equal to :

A. 3
B. $$\sqrt{14}$$
C. $$\sqrt6$$
D. $$2\sqrt3$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lebz24vh/fd89cb9d-00d8-44b0-a190-8609bc533a04/5f4f5dd0-b0a6-11ed-8017-e30f07067392/file-1lebz24vi.png)

$\overrightarrow{A P}=7 \hat{i}+4 \hat{j}-5 \hat{k} \Rightarrow|\overrightarrow{A P}|=\sqrt{49+16+25}=\sqrt{90} A N$

$=$ projection of $\overrightarrow{A P}$ on $\vec{b}=\overrightarrow{A P} \cdot \vec{b}=\frac{21+12+5}{\sqrt{19}}=\frac{38}{\sqrt{19}}$

$(P N)^{2}=(A P)^{2}-(A N)^{2}=90-76=14 \Rightarrow P N=\sqrt{14}$

</details>

---

### Q157. (JEE MAIN 2023 · medium)

Consider the lines $$L_1$$ and $$L_2$$ given by

$${L_1}:{{x - 1} \over 2} = {{y - 3} \over 1} = {{z - 2} \over 2}$$

$${L_2}:{{x - 2} \over 1} = {{y - 2} \over 2} = {{z - 3} \over 3}$$.

A line $$L_3$$ having direction ratios 1, $$-$$1, $$-$$2, intersects $$L_1$$ and $$L_2$$ at the points $$P$$ and $$Q$$ respectively. Then the length of line segment $$PQ$$ is

A. $$4\sqrt3$$
B. $$2\sqrt6$$
C. 4
D. $$3\sqrt2$$

**Answer:** B

<details><summary>Solution</summary>

Let,

$$
\begin{aligned}
& P \equiv(2 \lambda+1, \lambda+3,2 \lambda+2) \text { and } Q(\mu+2,2 \mu+2 \text {, } 3 \mu+3) \\\\
& \text { d.r's of } P Q \equiv \\\\
& \therefore \quad \frac{2 \lambda-\mu-1}{1}-\frac{\lambda-2 \mu-1}{-1}=\frac{2 \lambda-3 \mu-1}{-2} \\\\
& \therefore \quad-2 \lambda+\mu+1=\lambda-2 \mu+1 \text { and }-2 \lambda+4 \mu-2= \\\\
& -2 \lambda+3 \mu+1 \\\\
& \Rightarrow 3 \lambda-3 \mu=0 \text { and } \mu=3 \\\\
& \therefore \quad \lambda=\pm 3 \text { and } \mu=3 \\\\
& \therefore \quad P \equiv(7,6,8) \text { and } Q(5,8,12) \\\\
& \therefore|P O|=\sqrt{2^{2}+2^{2}+4^{2}}=\sqrt{24}=2 \sqrt{6}
\end{aligned}
$$

</details>

---

### Q158. (JEE MAIN 2023 · medium)

If the foot of the perpendicular drawn from (1, 9, 7) to the line passing through the point (3, 2, 1) and parallel to the planes $$x+2y+z=0$$ and $$3y-z=3$$ is ($$\alpha,\beta,\gamma$$), then $$\alpha+\beta+\gamma$$ is equal to :

A. 3
B. 1
C. $$-$$1
D. 5

**Answer:** D

<details><summary>Solution</summary>

Direction of line

$$
\begin{aligned}
\vec{b} & =\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
1 & 2 & 1 \\
0 & 3 & -1
\end{array}\right| \\\\
& =\hat{i}(-5)-\hat{j}(-1)+\hat{k}(3) \\\\
& =-5 \hat{i}+\hat{j}+3 \hat{k}
\end{aligned}
$$

Equation of line

$$
\frac{x-3}{-5}=\frac{y-2}{1}=\frac{z-1}{3}
$$

Let foot of perpendicular be $=(-5 k+3, k+2,3 k+1)$

$\Rightarrow(-5 k+2)(-5)+(k-7)(1)+(3 k-6)(3)=0$

Or $25 k-10+k-7+9 k-18=0$

Or $k=1$

$\alpha+\beta+\gamma=-k+6=5$

</details>

---

### Q159. (JEE MAIN 2023 · medium)

Let the plane containing the line of intersection of the planes 

P_{1} : $$x+(\lambda+4)y+z=1$$ and 

P_{2} : $$2x+y+z=2$$ 

pass through the points (0, 1, 0) and (1, 0, 1). Then the distance of 

the point (2$$\lambda,\lambda,-\lambda$$) from the plane P_{2} is :

A. $$2\sqrt6$$
B. $$3\sqrt6$$
C. $$4\sqrt6$$
D. $$5\sqrt6$$

**Answer:** B

<details><summary>Solution</summary>

Equation of plane passing through point of intersection of $\mathrm{P} 1$ and $\mathrm{P} 2$

$$
\begin{aligned}
& \mathrm{P}_1+\mathrm{kP}_2 = 0 \\\\
& (\mathrm{x}+(\lambda+4) \mathrm{y}+\mathrm{z}-1)+\mathrm{k}(2 \mathrm{x}+\mathrm{y}+\mathrm{z}-2)=0
\end{aligned}
$$

Passing through $(0,1,0)$ and $(1,0,1)$

$$
\begin{aligned}
& (\lambda+4-1)+\mathrm{k}(1-2)=0 \\\\
& (\lambda+3)-\mathrm{k}=0\quad...(1)
\end{aligned}
$$

Also passing $(1,0,1)$

$$
\begin{aligned}
& (1+1-1)+\mathrm{k}(2+1-2)=0 \\\\
& 1+\mathrm{k}=0 \\\\
& \mathrm{k}=-1
\end{aligned}
$$

put in (1)

$$
\begin{aligned}
& \lambda+3+1=0 \\\\
& \lambda=-4
\end{aligned}
$$

Then point $(2 \lambda, \lambda,-\lambda)$

$$
\begin{aligned}
& (-8,-4,4) \\\\
& d=\left|\frac{-16-4+4-2}{\sqrt{6}}\right| \\\\
& d=\frac{18}{\sqrt{6}} \times \frac{\sqrt{6}}{\sqrt{6}}=3 \sqrt{6}
\end{aligned}
$$

</details>

---

### Q160. (JEE MAIN 2023 · medium)

The distance of the point (7, $$-$$3, $$-$$4) from the plane passing through the points (2, $$-$$3, 1), ($$-$$1, 1, $$-$$2) and (3, $$-$$4, 2) is :

A. $$4\sqrt2$$
B. 4
C. 5
D. $$5\sqrt2$$

**Answer:** D

<details><summary>Solution</summary>

$A(2,-3,1), B(-1,1,-2), C(3,-4,2)$

$$
\begin{aligned}
& \overrightarrow{A B}=-3 \hat{i}+4 \hat{j}-3 \hat{k} \quad \overrightarrow{A C}=\hat{i}-\hat{j}+\hat{k} \\\\
& \vec{n}=\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\\\
-3 & 4 & -3 \\\\
1 & -1 & 1
\end{array}\right|=\hat{i}-\hat{k}
\end{aligned}
$$

Let equation of plane is $x-z+\lambda=0$ passes through point $A(2,-3,1) \Rightarrow \lambda=-1$

Equation of plane is $x-z-1=0$

Distance of point $(7,-3,-4)$ from the plane $x-z-$ $1=0$ is $5 \sqrt{2}$

</details>

---

### Q161. (JEE MAIN 2023 · medium)

The distance of the point ($$-1,9,-16$$) from the plane 

$$2x+3y-z=5$$ measured parallel to the line 

$${{x + 4} \over 3} = {{2 - y} \over 4} = {{z - 3} \over {12}}$$ is :

A. 13$$\sqrt2$$
B. 26
C. 20$$\sqrt2$$
D. 31

**Answer:** B

<details><summary>Solution</summary>

Given, $${{x + 4} \over 3} = {{2 - y} \over 4} = {{z - 3} \over {12}}$$

$$ \Rightarrow $$ $${{x + 4} \over 3} = {{y - 2} \over -4} = {{z - 3} \over {12}}$$

![](https://app-content.cdn.examgoal.net/image/1leyorqpr/6043abe7-b1a8-4575-ada8-a5ec43b191a3/29ee5170-bd24-11ed-8df0-25e8b2ace386/file-1leyorqpz.png)

Equation of line passing through the point P$(-1,9,-16)$ and parallel to line $\frac{x+4}{3}=\frac{2-y}{4}=\frac{z-3}{12}$ is $\frac{x+1}{3}=\frac{y-9}{-4}=\frac{z+16}{12}=\lambda$

Any point on this line (A) $=(3 \lambda-1,-4 \lambda+9,12 \lambda-16)$

Point of intersection line and plane

$$
\begin{aligned}
& 2(3 \lambda-1)+3(-4 \lambda+9)-1(12 \lambda-16)=5 \\\\
\Rightarrow & 6 \lambda-2-12 \lambda+27-12 \lambda+16=5 \\\\
\Rightarrow & \lambda=2 \quad \\\\
\therefore & \text { Point A }=(5,1,8) \\\\
\therefore & \text { Distance (AP) } \\\\
= & \sqrt{(5+1)^2+(9-1)^2+(-16-8)^2}\\\\
= & \sqrt{36+64+576}\\\\
= & 26 \text { units }
\end{aligned}
$$

</details>

---

### Q162. (JEE MAIN 2023 · hard)

Let the plane $P$ contain the line $2 x+y-z-3=0=5 x-3 y+4 z+9$ and be

 parallel to the line $\frac{x+2}{2}=\frac{3-y}{-4}=\frac{z-7}{5}$. Then the distance of the point

 $\mathrm{A}(8,-1,-19)$ from the plane $\mathrm{P}$ measured parallel to the line $\frac{x}{-3}=\frac{y-5}{4}=\frac{2-z}{-12}$

 is equal to ______________.


**Answer:** 26

<details><summary>Solution</summary>

Plane $\mathrm{P} \equiv \mathrm{P}_1+\lambda \mathrm{P}_2=0$

$$
\begin{aligned}
& (2 x+y-z-3)+\lambda(5 x-3 y)+4 z+9)=0 \\\\
& (5 \lambda+2) x+(1-3 \lambda) y+(4 \lambda-1) z+9 \lambda-3=0 \\\\
& \overrightarrow{\mathrm{n}} \cdot \overrightarrow{\mathrm{b}}=0 \text { where } \overrightarrow{\mathrm{b}}(2,4,5) \\\\
& 2(5 \lambda+2)+4(1-3 \lambda)+5(4 \lambda-1)=0 \\\\
& \lambda=-\frac{1}{6}
\end{aligned}
$$

Plane $7 x+9 y-10 z-27=0$

![](https://app-content.cdn.examgoal.net/image/1lgrmtdff/7b21977a-d096-41a4-aa81-a71dc07e4eb1/773bf0b0-e0db-11ed-900a-094cf67a472f/file-1lgrmtdfg.png)

Equation of line $\mathrm{AB}$ is

$$
\frac{\mathrm{x}-8}{-3}=\frac{\mathrm{y}+1}{4}=\frac{z+19}{12}=\lambda
$$

Let $B=(8-3 \lambda,-1+4 \lambda,-19+12 \lambda)$ lies on plane $P$

$$
\begin{aligned}
& \therefore 7(8-3 \lambda)+9(4 \lambda-1)-10(12 \lambda-19)=27 \\\\
& \lambda=2 \\\\
& \therefore \text { Point } B=(2,7,5) \\\\
& A B=\sqrt{6^2+8^2+24^2}=26
\end{aligned}
$$

</details>

---

### Q163. (JEE MAIN 2023 · medium)

Let the image of the point $$\left(\frac{5}{3}, \frac{5}{3}, \frac{8}{3}\right)$$ in the plane $$x-2 y+z-2=0$$ be P. If the distance of the point $$Q(6,-2, \alpha), \alpha > 0$$, from $$\mathrm{P}$$ is 13 , then $$\alpha$$ is equal to ___________.


**Answer:** 15

<details><summary>Solution</summary>

Image of point $\left(\frac{5}{3}, \frac{5}{3}, \frac{8}{3}\right)$

$$
\begin{aligned}
& \frac{x-\frac{5}{3}}{1}=\frac{y-\frac{5}{3}}{-2}=\frac{\mathrm{z}-\frac{8}{3}}{1}=\frac{-2\left(1 \times \frac{5}{3}+(-2) \times \frac{8}{3}+1 \times \frac{8}{3}-2\right)}{1^2+2^2+1^2} =\frac{1}{3} \\\\
& \therefore x=2, y=1, \mathrm{z}=3 \\\\
&PQ^2 = 13^2=(6-2)^2+(-2-1)^2+(\alpha-3)^2 \\\\
& \Rightarrow(\alpha-3)^2=144 \Rightarrow \alpha=15(\because \alpha>0)
\end{aligned}
$$

</details>

---

### Q164. (JEE MAIN 2023 · medium)

Let the plane $$x+3 y-2 z+6=0$$ meet the co-ordinate axes at the points A, B, C. If the orthocenter of the triangle $$\mathrm{ABC}$$ is $$\left(\alpha, \beta, \frac{6}{7}\right)$$, then $$98(\alpha+\beta)^{2}$$ is equal to ___________.


**Answer:** 288

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{A}(-6,0,0) \quad \mathrm{B}(0,-2,0) \mathrm{C}=(0,0,3) \\\\
& \overrightarrow{\mathrm{AB}}=6 \hat{\mathrm{i}}-2 \hat{\mathrm{j}}, \quad \overrightarrow{\mathrm{BC}}=2 \hat{\mathrm{j}}+3 \hat{\mathrm{k}}, \\\\
& \overrightarrow{\mathrm{AC}}=6 \hat{\mathrm{i}}+3 \hat{\mathrm{k}}
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1li9wiey7/d8727013-7167-49ce-a48e-7f381925a62f/b4de6bf0-feb3-11ed-9a3f-cb8a261721bd/file-1li9wiey8.png)

$$
\begin{aligned}
& \overrightarrow{\mathrm{AH}} \cdot \overrightarrow{\mathrm{BC}}=0 \\\\
& \left(\alpha+6, \beta, \frac{6}{7}\right) \cdot(0,2,3)=0 \\\\
& \beta=\frac{-9}{7} \\\\
& \overrightarrow{\mathrm{CH}} \cdot \overrightarrow{\mathrm{AB}}=0 \\\\
& \left(\alpha, \beta, \frac{-15}{7}\right) \cdot(6,-2,0)=0 \\\\
& 6 \alpha-2 \beta=0 \\\\
& \alpha=\frac{-3}{7}
\end{aligned}
$$

$$
98(\alpha+\beta)^2=(98) \frac{(144)}{49}=288
$$

</details>

---

### Q165. (JEE MAIN 2023 · medium)

Let the line $$l: x=\frac{1-y}{-2}=\frac{z-3}{\lambda}, \lambda \in \mathbb{R}$$ meet the plane $$P: x+2 y+3 z=4$$ at the point $$(\alpha, \beta, \gamma)$$. If the angle between the line $$l$$ and the plane $$P$$ is $$\cos ^{-1}\left(\sqrt{\frac{5}{14}}\right)$$, then $$\alpha+2 \beta+6 \gamma$$ is equal to ___________.


**Answer:** 11

<details><summary>Solution</summary>

$L: \frac{x-0}{1}=\frac{y-1}{2}=\frac{z-3}{\lambda} $

$ P: x+2 y+3 z=4$

Vector parallel to line : $\langle 1,2, \lambda\rangle=\bar{b}$

Normal vector to plane $P:\cdot}{\sqrt{1^2+2^2+\lambda^2} \cdot \sqrt{1^2+2^2+3^2}}$

$$
\Rightarrow \frac{3}{\sqrt{14}}=\frac{1+4+3 \lambda}{\sqrt{\lambda^2+5} \sqrt{14}} \Rightarrow \lambda=\frac{2}{3}
$$

$$
L_1 \equiv \frac{x-0}{3}=\frac{y-1}{6}=\frac{z-3}{2}=\mu
$$

Any point on line : $(3 \mu, 6 \mu+1,2 \mu+3)$

It lies on P

$$
\begin{aligned}
& \therefore 3 \mu+12 \mu+2+6 \mu+9=4 \\\\
& \Rightarrow \mu=\frac{-1}{3}
\end{aligned}
$$

Hence, $\alpha=3 \mu=-1, \beta=6 \mu+1=-1, \gamma=2 \mu+3=\frac{7}{3}$

Now, $\alpha+2 \beta+6 \gamma=11$

</details>

---

### Q166. (JEE MAIN 2023 · medium)

Let a line $$l$$ pass through the origin and be perpendicular to the lines

$$l_{1}: \vec{r}=(\hat{\imath}-11 \hat{\jmath}-7 \hat{k})+\lambda(\hat{i}+2 \hat{\jmath}+3 \hat{k}), \lambda \in \mathbb{R}$$ and

$$l_{2}: \vec{r}=(-\hat{\imath}+\hat{\mathrm{k}})+\mu(2 \hat{\imath}+2 \hat{\jmath}+\hat{\mathrm{k}}), \mu \in \mathbb{R}$$.

If $$\mathrm{P}$$ is the point of intersection of $$l$$ and $$l_{1}$$, and $$\mathrm{Q}(\propto, \beta, \gamma)$$ is the foot of perpendicular from P on $$l_{2}$$, then $$9(\alpha+\beta+\gamma)$$ is equal to _____________.


**Answer:** 5

<details><summary>Solution</summary>

We have,

$$l_{1}: \vec{r}=(\hat{\imath}-11 \hat{\jmath}-7 \hat{k})+\lambda(\hat{i}+2 \hat{\jmath}+3 \hat{k}), \lambda \in \mathbb{R}$$ and

$$l_{2}: \vec{r}=(-\hat{\imath}+\hat{\mathrm{k}})+\mu(2 \hat{\imath}+2 \hat{\jmath}+\hat{\mathrm{k}}), \mu \in \mathbb{R}$$.

Let direction ratio of line $l$ be $a, b$ and $c$ Equation of line $l$

$$
\begin{aligned}
\vec{r} & =(0 \hat{\mathbf{i}}+0 \hat{\mathbf{j}}+0 \hat{\mathbf{k}})+\delta(a \hat{\mathbf{i}}+b \hat{\mathbf{j}}+c \hat{\mathbf{k}}) \\\\
& =\delta(a \hat{\mathbf{i}}+b \hat{\mathbf{j}}+c \hat{\mathbf{k}})
\end{aligned}
$$

As, line $l$ is perpendicular to $l_1$ and $l_2$,

$$
a \hat{\mathbf{i}}+b \hat{\mathbf{j}}+c \hat{\mathbf{k}}=\left|\begin{array}{ccc}
\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\
1 & 2 & 3 \\
2 & 2 & 1
\end{array}\right|=-4 \hat{\mathbf{i}}+5 \hat{\mathbf{j}}-2 \hat{\mathbf{k}}
$$

$\therefore$ Equation of line $l: \vec{r}=\delta(-4 \hat{\mathbf{i}}+5 \hat{\mathbf{j}}-2 \hat{\mathbf{k}})$

As, $P$ is the intersecting point of $l$ and $l_1$

$$
-4 \delta=1+\lambda, 5 \delta=-11+2 \lambda,-2 \delta=-7+3 \lambda
$$

After solving the above three equation, we get

$$
\delta=-1 \text { and } \lambda=3
$$

$\therefore$ Co-ordinate of point $P$ is $(4,-5,2)$.

$Q$ is a point on line $l_2$

Let co-ordinate of $Q$ be $(-1+2 \mu, 2 \mu, 1+\mu)$

$$
\begin{gathered}
\overrightarrow {PQ}=(-5+2 \mu) \hat{\mathbf{i}}+(2 \mu+5) \hat{\mathbf{j}}+(\mu-1) \hat{\mathbf{k}} \\\\
\overrightarrow {PQ} \cdot(2 \hat{\mathbf{i}}+2 \hat{\mathbf{j}}+\hat{\mathbf{k}})=0  \left[\because \overrightarrow {PQ} \perp l_2\right]\\\\
2(-5+2 \mu)+2(2 \mu+5)+\mu-1=0 \\\\
9 \mu-1=0 \Rightarrow \mu=\frac{1}{9}
\end{gathered}
$$

$$
\begin{aligned}
& \therefore \alpha=-1+\frac{2}{9}=\frac{-7}{9}, \beta=2 \times \frac{1}{9}=\frac{2}{9}, r=1+\frac{1}{9}=\frac{10}{9} \\\\
& \text { Hence, } 9(\alpha+\beta+\gamma)=9\left(-\frac{7}{9}+\frac{2}{9}+\frac{10}{9}\right)=5
\end{aligned}
$$

</details>

---

### Q167. (JEE MAIN 2023 · medium)

Let the foot of perpendicular from the point $$\mathrm{A}(4,3,1)$$ on the plane $$\mathrm{P}: x-y+2 z+3=0$$ be N. If B$$(5, \alpha, \beta), \alpha, \beta \in \mathbb{Z}$$ is a point on plane P such that the area of the triangle ABN is $$3 \sqrt{2}$$, then $$\alpha^{2}+\beta^{2}+\alpha  \beta$$ is equal to ___________.


**Answer:** 7

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnkifvys/3c8e033b-fa69-4b24-96b7-4df950fb761d/62d0e540-6786-11ee-8adf-57893cbbad41/file-6y3zli1lnkifvyt.png)

We have, equation of plane $P$ is $x-y+2 z+3=0$ 

Perpendicular distance from $A$ to a plane $P$ i.e. N 

$=\frac{|4-3+2(1)+3|}{\sqrt{1^2+(-1)^2+2^2}}$ 

$B(5, \alpha, \beta)$ lies on the plane $P$, so 

$5-\alpha+2 \beta+3=0 \Rightarrow \alpha=2 \beta+8$ .........(i)

Direction ratio of $A N$ is $<1,-1,2>$

Equation of $A N$ is $\frac{x-4}{1}=\frac{y-3}{-1}=\frac{z-1}{2}$

Co-ordinate of $N: \frac{x-4}{1}=\frac{y-3}{-1}=\frac{z-1}{2}=\frac{-(4-3+2+3)}{1+1+4}$ $=-1$ 

$\Rightarrow x=3, y=4, z=-1$

$\therefore$ Co-ordinate of $N$ is $(3,4,-1)$

$$
\begin{aligned}
& \text { Also, } \operatorname{Area of}(\triangle \mathrm{ABN})=3 \sqrt{2} \\\\
& \Rightarrow \frac{1}{2} \times \mathrm{AN} \times \mathrm{BN}=3 \sqrt{2} \\\\
& \Rightarrow \frac{1}{2} \times \sqrt{6} \times \mathrm{BN}=3 \sqrt{2} \Rightarrow \mathrm{BN}=2 \sqrt{3} \\\\
& \text { or } \mathrm{BN}^2=12
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow(5-3)^2+(\alpha-4)^2+(\beta+1)^2=12 \\\\
& 4+(2 \beta+4)^2+(\beta+1)^2=12(\text { using eqn (i)) } \\\\
& \Rightarrow 4 \beta^2+16+16 \beta+\beta^2+1+2 \beta=8 \\\\
& \Rightarrow 5 \beta^2+18 \beta+9=0
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow(5 \beta+3)(\beta+3)=0 \\\\
& \Rightarrow \beta=-3 \left[\because \beta \in z \text {, so rejecting } \beta=\frac{-3}{5}\right]\\\\
&\text { and } 
\alpha=2 \beta+8=2(-3)+8=2\\\\
& \text { also } \alpha^2+\beta^2+\alpha \beta=9+4-6=7
\end{aligned}
$$

</details>

---

### Q168. (JEE MAIN 2023 · medium)

Let $$\mathrm{P}_{1}$$ be the plane $$3 x-y-7 z=11$$ and $$\mathrm{P}_{2}$$ be the plane passing through the points $$(2,-1,0),(2,0,-1)$$, and $$(5,1,1)$$. If the foot of the perpendicular drawn from the point $$(7,4,-1)$$ on the line of intersection of the planes $$P_{1}$$ and $$P_{2}$$ is $$(\alpha, \beta, \gamma)$$, then $$\alpha+\beta+\gamma$$ is equal to ___________.


**Answer:** 11

<details><summary>Solution</summary>

Equation of plane $\mathrm{P}_2$ passing through $(2,-1,0),(2,0$, $-1)$ and $(5,1,1)$ is

$$
\begin{aligned}
& \left|\begin{array}{ccc}
x-5 & y-1 & z-1 \\
3 & 2 & 1 \\
3 & 1 & 2
\end{array}\right|=0 \\\\
& \Rightarrow(x-5)(4-1)-(y-1)(6-3)+(z-1)(3-6)=0 \\\\
& \Rightarrow 3 x-15-3 y+3-3 z+3=0 \\\\
& \Rightarrow 3 x-3 y-3 z-9=0 \\\\
& \Rightarrow x-y-z=3 .......(i)
\end{aligned}
$$

Now, direction ratios of line of intersection of $P_1$ and $\mathrm{P}_2$ is

$$
\begin{aligned}
& \left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
1 & -1 & -1 \\
3 & -1 & -7
\end{array}\right| \\\\
& =\hat{i}(7-1)-\hat{j}(-7+3)+\hat{k}(-1+3) \\\\
& =6 \hat{i}+4 \hat{j}+2 \hat{k}
\end{aligned}
$$

At $z=0, x-y=3$
[from (i)]

$$
3 x-y=11
$$

On solving, we get

$$
x=4 \text { and } y=1
$$

So, equation of line is

$$
\frac{x-4}{6}=\frac{y-1}{4}=\frac{z-2}{6}=k
$$

$$
\begin{aligned}
& \therefore(\alpha, \beta, \gamma)=(6 k+4,4 k+1,2 k) \\\\
& \Rightarrow(6)(\alpha-7)+4(\beta-4)+2(\gamma+1)=0 \\\\
& \Rightarrow 6(6 k+4-7)+4(4 k+1-4)+2(2 k+1)=0 \\\\
& \Rightarrow 36 k-18+16 k-12+4 k+4=0 \\\\
& \Rightarrow 56 k=26 \Rightarrow k=\frac{1}{2} \\\\
& \text { So, } \alpha=7, \beta=3 \text { and } \gamma=1 \\\\
& \therefore \alpha+\beta+\gamma=7+3+1=11
\end{aligned}
$$

</details>

---

### Q169. (JEE MAIN 2023 · medium)

Let $$\lambda_{1}, \lambda_{2}$$ be the values of $$\lambda$$ for which the points $$\left(\frac{5}{2}, 1, \lambda\right)$$ and $$(-2,0,1)$$ are at equal distance from the plane $$2 x+3 y-6 z+7=0$$. If $$\lambda_{1} > \lambda_{2}$$, then the distance of the point $$\left(\lambda_{1}-\lambda_{2}, \lambda_{2}, \lambda_{1}\right)$$ from the line $$\frac{x-5}{1}=\frac{y-1}{2}=\frac{z+7}{2}$$ is ____________.


**Answer:** 9

<details><summary>Solution</summary>

Since $\left(\frac{5}{2}, 1, \lambda\right)$ and $(-2,0,1)$ are equidistant 

from plane $2 x+3 y-6 z+7=0$

$$
\begin{aligned}
& \therefore\left|\frac{2\left(\frac{5}{2}\right)+3(1)-6(\lambda)+7}{\sqrt{2^2+3^2+6^2}}\right|=\left|\frac{2(-2)+3(0)-6(1)+7}{\sqrt{2^2+3^2+6^2}}\right| \\\\
& \Rightarrow|5+3-6 \lambda+7|=|-4-6+7| \\\\
& \Rightarrow|15-6 \lambda|=|-3| \\\\
& \Rightarrow 15-6 \lambda= \pm 3 \\\\
& \Rightarrow 15-6 \lambda=3 \text { or } 15-6 \lambda=-3 \\\\
& \Rightarrow 6 \lambda=12 \text { or } 6 \lambda=18 \\\\
& \Rightarrow \lambda=2 \text { or } \lambda=3
\end{aligned}
$$

$$
\begin{aligned}
& \because \lambda_1>\lambda_2 \\\\
& \therefore \lambda_1=3 \text { and } \lambda_2=2
\end{aligned}
$$

So, point will be $(1,2,3)$

Let $\mathrm{M}_0=(1,2,3)$

$M_1$ is the point through which line passes i.e, $(5,1,-7)$

and $\vec{s}=\hat{i}+2 \hat{j}+2 \hat{k}$

$$
\therefore \overrightarrow{\mathrm{M}_0 \mathrm{M}_1}=4 \hat{i}-\hat{j}-10 \hat{k}
$$

Now, required distance $=\left|\frac{\overrightarrow{\mathrm{M}_0 \mathrm{M}_1} \times \vec{s}}{|\vec{s}|}\right|$

$$
\begin{aligned}
& =\frac{|(4 \hat{i}-\hat{j}-10 \hat{k}) \times(\hat{i}+2 \hat{j}+2 \hat{k})|}{\sqrt{1+4+4}} \\\\
& =\frac{|18 \hat{i}-18 \hat{j}+9 \hat{k}|}{3}=9
\end{aligned}
$$

</details>

---

### Q170. (JEE MAIN 2023 · medium)

If the lines $$\frac{x-1}{2}=\frac{2-y}{-3}=\frac{z-3}{\alpha}$$ and $$\frac{x-4}{5}=\frac{y-1}{2}=\frac{z}{\beta}$$ intersect, then the magnitude of the minimum value of $$8 \alpha \beta$$ is _____________.


**Answer:** 18

<details><summary>Solution</summary>

Given, lines

$$
\begin{aligned}
& \frac{x-1}{2}  =\frac{2-y}{-3}=\frac{z-3}{\alpha} \\\\
&\Rightarrow \frac{x-1}{2} =\frac{y-2}{3}=\frac{z-3}{\alpha}=\lambda .........(i)
\end{aligned}
$$

Any point on the line (i)

$$
x=2 \lambda+1, y=3 \lambda+2, z=\alpha \lambda+3
$$

and line $\frac{x-4}{5}=\frac{y-1}{2}=\frac{z}{\beta}=\mu$ ............(ii)

Any point on line (ii)

$$
\Rightarrow x=5 \mu+4, y=2 \mu+1, z=\beta \mu
$$

Since, given lines intersects

$$
\begin{aligned}
& \therefore 2 \lambda+1=5 \mu+4  ..........(iii)\\\\
& 3 \lambda+2=2 \mu+1 ............(iv)\\\\
& \text { and } \alpha \lambda+3=\beta \mu ..........(iv)
\end{aligned}
$$

On solving (iii) and (iv), we get

$$
\lambda=-1, \mu=-1
$$

On putting value of $\lambda$ and $\mu$ in (v), we get

$$
\begin{array}{cc} 
& \alpha(-1)+3=-\beta \\\\
&\Rightarrow \alpha=\beta+3
\end{array}
$$

Now,

$$
\begin{aligned}
& 8 \alpha \beta=8 (\beta+3)(\beta) \\\\
&= 8\left(\beta^2+3 \beta\right) \\\\
& =8\left(\beta^2+3 \beta+\frac{9}{4}-\frac{9}{4}\right) \\\\
& =8\left\{\left(\beta+\frac{3}{2}\right)^2-\frac{9}{4}\right\}
\end{aligned}
$$

$$=8\left(\beta+\frac{3}{2}\right)^2-18$$

Here, minimum value $=-18$

$\therefore$ Magnitude of the minimum value of $8 \alpha \beta$ is 18 .

</details>

---

### Q171. (JEE MAIN 2023 · medium)

Let the image of the point $$\mathrm{P}(1,2,3)$$ in the plane $$2 x-y+z=9$$ be $$\mathrm{Q}$$. If the coordinates of the point $$\mathrm{R}$$ are $$(6,10,7)$$, then the square of the area of the triangle $$\mathrm{PQR}$$ is _____________.


**Answer:** 594

<details><summary>Solution</summary>

Let $Q(x, y, z)$ be the image of $P(1,2,3)$ in the plane

$$
\begin{aligned}
& 2 x-y+z=9 \\\\
& \therefore \frac{x-1}{2}=\frac{y-2}{-1}=\frac{z-3}{1} 
 =\frac{-2(2 \times 1+(-1)(2)+(1)(3)(-9)}{(2)^2+(-1)^2+(1)^2}
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow \frac{x-1}{2}=\frac{y-2}{-1}=\frac{z-3}{1}=\frac{-2(-6)}{6}=2 \\\\
& \Rightarrow x=5, y=0, z=5
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lo34mk9p/c7b53e64-218a-4775-ad23-59117bd05abd/40f9acd0-71c3-11ee-84b8-cf7c0a25cec4/file-6y3zli1lo34mk9q.png)

Now, $\overrightarrow {PQ} =4 \hat{\mathbf{i}}-2 \hat{\mathbf{j}}+2 \hat{\mathbf{k}}$ and 

$\overrightarrow{P R}=5 \hat{\mathbf{i}}+8 \hat{\mathbf{j}}+4 \hat{\mathbf{k}}$

$\therefore$ Area of the $\triangle P Q R=\frac{1}{2}|\overrightarrow{P Q} \times \overrightarrow{P R}|$

Now, $\overrightarrow{P Q} \times \overrightarrow{P R}$

$$
\begin{aligned}
& =\left|\begin{array}{ccc}
\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\
4 & -2 & 2 \\
5 & 8 & 4
\end{array}\right| \\\\
& =\hat{\mathbf{i}}(-8-16)-\hat{\mathbf{j}}(16-10)+\hat{\mathbf{k}}(32+10) \\\\
& =-24 \hat{\mathbf{i}}-6 \hat{\mathbf{j}}+42 \hat{\mathbf{k}}
\end{aligned}
$$

$$
\begin{aligned}
\therefore \frac{1}{2} \mid(-24 \hat{\mathbf{i}} & -6 \hat{\mathbf{j}}+42 \hat{\mathbf{k}})|=|-12 \hat{\mathbf{i}}-3 \hat{\mathbf{j}}+21 \hat{\mathbf{k}} \mid \\\\
& =\sqrt{(-12)^2+(-3)^2+(21)^2} \\\\
& =\sqrt{144+9+441}=\sqrt{594}
\end{aligned}
$$

$\therefore$ The square of the area of the $\triangle P Q R=594$

</details>

---

### Q172. (JEE MAIN 2023 · medium)

The point of intersection $$\mathrm{C}$$ of the plane $$8 x+y+2 z=0$$ and the line joining the points $$\mathrm{A}(-3,-6,1)$$ and $$\mathrm{B}(2,4,-3)$$ divides the line segment $$\mathrm{AB}$$ internally in the ratio $$\mathrm{k}: 1$$. If $$\mathrm{a}, \mathrm{b}, \mathrm{c}(|\mathrm{a}|,|\mathrm{b}|,|\mathrm{c}|$$ are coprime) are the direction ratios of the perpendicular from the point $$\mathrm{C}$$ on the line $$\frac{1-x}{1}=\frac{y+4}{2}=\frac{z+2}{3}$$, then $$|\mathrm{a}+\mathrm{b}+\mathrm{c}|$$ is equal to ___________.


**Answer:** 10

<details><summary>Solution</summary>

Plane: $8 x+y+2 z=0$

Given line $\mathrm{AB}: \frac{\mathrm{x}-2}{5}=\frac{\mathrm{y}-4}{10}=\frac{\mathrm{z}+3}{-4}=\lambda$

Any point on line $(5 \lambda+2,10 \lambda+4,-4 \lambda-3)$

Point of intersection of line and plane

$$
\begin{aligned}
& 8(5 \lambda+2)+10 \lambda+4-8 \lambda-6=0 \\\\
& \lambda=-\frac{1}{3}
\end{aligned}
$$

$\mathrm{C}\left(\frac{1}{3}, \frac{2}{3},-\frac{5}{3}\right)$

$\mathrm{L}: \frac{\mathrm{x}-1}{-1}=\frac{\mathrm{y}+4}{2}=\frac{\mathrm{z}+2}{3}=\mu$

![](https://app-content.cdn.examgoal.net/image/1le5mhm7e/af25a820-04bf-4a34-b4b6-12307077c8f7/834270a0-ad28-11ed-831c-57e1cd79ae86/file-1le5mhm7f.png)

$\begin{aligned} & \overrightarrow{\mathrm{CD}}=\left(-\mu+\frac{2}{3}\right) \hat{\mathrm{i}}+\left(2 \mu-\frac{14}{3}\right) \hat{\mathrm{j}}+\left(3 \mu-\frac{1}{3}\right) \hat{\mathrm{k}} \\\\ & \left(-\mu+\frac{2}{3}\right)(-1)+\left(2 \mu-\frac{14}{3}\right) 2+\left(3 \mu-\frac{1}{3}\right) 3=0 \\\\ & \Rightarrow \mu=\frac{11}{14} \\\\ & \overrightarrow{\mathrm{CD}}=\frac{-5}{42}, \frac{-130}{42}, \frac{85}{42} \\\\ & \text { Direction ratios } \rightarrow(-1,-26,17) \\\\ & |\mathrm{a}+\mathrm{b}+\mathrm{c}|=10\end{aligned}$

</details>

---

### Q173. (JEE MAIN 2023 · easy)

Let $$\alpha x+\beta y+\gamma z=1$$ be the equation of a plane passing through the point $$(3,-2,5)$$ and perpendicular to the line joining the points $$(1,2,3)$$ and $$(-2,3,5)$$. Then the value of $$\alpha \beta y$$ is equal to _____________.


**Answer:** 6

<details><summary>Solution</summary>

Plane :

$$
a(x-3)+b(y+2)+c(z-5)=0
$$

Dr's of plane : $3 \hat{i}-\hat{j}-2 \hat{k}$

$$
\begin{aligned}
&  \\\\
& P: 3(x-3)-1(y+2)-2(z-5)=0 \\\\
& 3 x-9-y-2-2 z+10=0 \\\\
& 3 x-y-2 z=1 \\\\
& \therefore \alpha=3, \beta=-1, \gamma=-2 \\\\
& \Rightarrow \alpha \beta \gamma=6
\end{aligned}
$$

</details>

---

### Q174. (JEE MAIN 2023 · medium)

Let the line $$L: \frac{x-1}{2}=\frac{y+1}{-1}=\frac{z-3}{1}$$ intersect the plane $$2 x+y+3 z=16$$ at the point 
$$P$$. Let the point $$Q$$ be the foot of perpendicular from the point $$R(1,-1,-3)$$ on the line $$L$$. If $$\alpha$$ is the area of triangle $$P Q R$$, then $$\alpha^{2}$$ is equal to __________.


**Answer:** 180

<details><summary>Solution</summary>

$\quad L: \frac{x-1}{2}=\frac{y+1}{-1}=\frac{z-3}{1}=r$ (say)

Let $P \equiv\left(2 r_{1}+1,-r_{1}, r_{1}+3\right)$

$P$ lies on $2 x+y+3 z=16$

$\therefore 2\left(2 r_{1}+1\right)+\left(-r_{1}-1\right)+3\left(r_{1}+3\right)=16$

$r_{1}=1$

$P \equiv(3,-2,4)$

$R \equiv(1,-1,-3)$

Let $Q \equiv\left(2 r_{2}+1,-r_{2}-1, r_{2}+3\right)$

$D R$ s of $Q R \equiv\left(2 r_{2}-r_{2} r_{2}+6\right)$

DRs of $L \equiv(2,-1,1)$

$Q R \perp L \Rightarrow 4 r_{2}+r_{2}+r_{2}+6=0$

$r_{2}=-1$

$Q \equiv(-1,0,2)$

$\overrightarrow{Q P} \times \overrightarrow{R P}=\left|\begin{array}{ccc}\hat{i} & \hat{j} & \hat{k} \\ 4 & -2 & 2 \\ 2 & -1 & 7\end{array}\right|=-12 \hat{i}-24 \hat{j}+0 \hat{k}$

$\alpha=[P Q R]=\frac{1}{2}|\overrightarrow{Q P} \times \overrightarrow{R P}|=\frac{1}{2} \times 12 \sqrt{5}$

$=6 \sqrt{5}$

$\alpha^{2}=180$

</details>

---

### Q175. (JEE MAIN 2023 · medium)

Let $$\theta$$ be the angle between the planes $$P_{1}: \vec{r} \cdot(\hat{i}+\hat{j}+2 \hat{k})=9$$ and $$P_{2}: \vec{r} \cdot(2 \hat{i}-\hat{j}+\hat{k})=15$$. Let $$\mathrm{L}$$ be the line that meets $$P_{2}$$ at the point $$(4,-2,5)$$ and makes an angle $$\theta$$ with the normal of $$P_{2}$$. If $$\alpha$$ is the angle between $$\mathrm{L}$$ and $$P_{2}$$, then $$\left(\tan ^{2} \theta\right)\left(\cot ^{2} \alpha\right)$$ is equal to ____________.


**Answer:** 9

<details><summary>Solution</summary>

$P_{1}: \vec{r} \cdot(\hat{i}+\hat{j}+2 \hat{k})=9$

$$
\begin{aligned}
& P_{2}: \vec{r} \cdot(2 \hat{i}-\hat{j}+\hat{k})=15 \\\\
& \text { then } \cos \theta=\frac{3}{\sqrt{6} \cdot \sqrt{6}}=\frac{1}{2} \\\\
& \begin{aligned}
& \therefore  \theta=\frac{\pi}{3},  \text { Now } \alpha=\frac{\pi}{2}-\theta \\\\
& \therefore  \tan ^{2} \theta \cdot \cot ^{2} \alpha=\tan ^{4} \theta \\\\
&=(\sqrt{3})^{4}=9
\end{aligned}
\end{aligned}
$$

</details>

---

### Q176. (JEE MAIN 2023 · medium)

Let a line $L$ pass through the point $P(2,3,1)$ and be parallel to the line $x+3 y-2 z-2=0=x-y+2 z$. If the distance of $L$ from the point $(5,3,8)$ is $\alpha$, then $3 \alpha^2$ is equal to :


**Answer:** 158

<details><summary>Solution</summary>

$$L:{{x - 2} \over 1} = {{y - 3} \over { - 1}} = {{z - 1} \over { - 1}} = \lambda $$

Any point on L can be taken as

$$B(\lambda  + 2, - \lambda  + 3, - \lambda  + 1)$$

Let $$A(5,3,8)$$

So, $$AB\,.\,(\widehat i - \widehat j - \widehat k) = 0$$

$$[(\lambda  - 3)\widehat i - \lambda \widehat j - (\lambda  + 7)\widehat k]\,.\,[\widehat i - \widehat j - \widehat k] = 0$$

$$\lambda  - 3 + \lambda  + \lambda  + 7 = 0$$

$$\therefore$$ $$\lambda  = {{ - 4} \over 3}$$

$$\overrightarrow {AB}  = {{13} \over 3}\widehat i + {4 \over 3}\widehat i - {{17} \over 3}\widehat k$$

$$|\overrightarrow {AB} | = \sqrt {{{169} \over 9} + {{16} \over 9} + {{289} \over 9}} $$

$$ = {{\sqrt {474} } \over 3} = \alpha $$

$$3{\alpha ^2} = {{474} \over 9} \times 3 = 158$$

</details>

---

### Q177. (JEE MAIN 2023 · medium)

If the equation of the plane passing through the point $$(1,1,2)$$ and perpendicular to the line $$x-3 y+ 2 z-1=0=4 x-y+z$$ is $$\mathrm{A} x+\mathrm{B} y+\mathrm{C} z=1$$, then $$140(\mathrm{C}-\mathrm{B}+\mathrm{A})$$ is equal to ___________.


**Answer:** 15

<details><summary>Solution</summary>

Line of intersection of the planes $$x - 3y + 2z - 1 = 0$$ and $$4x - y + z = 0$$ is normal $$(\overrightarrow n )$$ to the required plane.

$$\overrightarrow n  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & { - 3} & 2  \cr 
   4 & { - 1} & 1  \cr 

 } } \right| =  - \widehat i + 7\widehat j + 11\widehat k$$

Equation of plane is

$$ - x + 7y + 11z = \lambda $$

It passes through (1, 1, 2)

$$\therefore$$ $$\lambda  = 28$$

So, the plane is

$$ - x + 7y + 11z = 28$$

$$ \Rightarrow {{ - 1} \over {28}}x + {7 \over {28}}y + {{11} \over {28}}z = 1$$

$$A = {{ - 1} \over {28}},B = {7 \over {28}},C = {{11} \over {28}}$$

$$140(C - B + A) = 15$$

</details>

---

### Q178. (JEE MAIN 2023 · medium)

If $$\lambda_{1} < \lambda_{2}$$ are two values of $$\lambda$$ such that the angle between the planes $$P_{1}: \vec{r}(3 \hat{i}-5 \hat{j}+\hat{k})=7$$ and 
$$P_{2}: \vec{r} \cdot(\lambda \hat{i}+\hat{j}-3 \hat{k})=9$$ is $$\sin ^{-1}\left(\frac{2 \sqrt{6}}{5}\right)$$, then the square of the length of perpendicular from the point $$\left(38 \lambda_{1}, 10 \lambda_{2}, 2\right)$$ to the plane $$P_{1}$$ is ______________.


**Answer:** 315

<details><summary>Solution</summary>

$${P_1}:\overrightarrow r \,.\,(3\widehat i - 5\widehat j + \widehat k) = 7$$

$${P_2}:\overrightarrow r \,.\,(\lambda \widehat i + \widehat j - 3\widehat k) = 9$$

Let angle between P_{1} and P_{2} is $$\theta$$

Then $$\cos \theta  = {{3\lambda  - 5 - 3} \over {\sqrt {35} \sqrt {{\lambda ^2} + 10} }}$$

But $$\sin \theta  = {{2\sqrt 6 } \over 5}$$

$$\therefore$$ $${{{{(3\lambda  - 8)}^2}} \over {35({\lambda ^2} + 10)}} = 1 - {{24} \over {25}}$$

$$ \Rightarrow 5(9{\lambda ^2} + 64 - 48\lambda ) = 7{\lambda ^2} + 70$$

$$ \Rightarrow 38{\lambda ^2} - 240\lambda  + 250 = 0$$

$$ \Rightarrow 19{\lambda ^2} - 120\lambda  + 125 = 0$$

$$ \Rightarrow (19\lambda  - 25)(\lambda  - 5) = 0$$

$$\therefore$$ $${\lambda _1} = {{25} \over {19}},{\lambda _2} = 5$$

So, point (50, 50, 2)

$$\therefore$$ $$d = {{|150 - 250 + 2 - 7|} \over {\sqrt {35} }} = 315$$

</details>

---

### Q179. (JEE MAIN 2023 · medium)

Let the equation of the plane P containing the line $$x+10=\frac{8-y}{2}=z$$ be $$ax+by+3z=2(a+b)$$ and the distance of the plane $$P$$ from the point (1, 27, 7) be $$c$$. Then $$a^2+b^2+c^2$$ is equal to __________.


**Answer:** 355

<details><summary>Solution</summary>

The line $\frac{x+10}{1}=\frac{y-8}{-2}=\frac{z}{1}$ have a point $(-10,8,0)$ with d. r. $(1,-2,1)$

$\because$ the plane $a x+b y+3 z=2(a+b)$

$\Rightarrow \mathrm{b}=2 \mathrm{a}$

$\&$ dot product of d.r.'s is zero

$\therefore \mathrm{a}-2 \mathrm{~b}+3=0$ $\therefore \mathrm{a}=1 \& \mathrm{~b}=2$

Distance from $(1,27,7)$ is

$c=\frac{1+54+21-6}{\sqrt{14}}=\frac{70}{\sqrt{14}}=5 \sqrt{14}$

$\therefore \mathrm{a}^{2}+\mathrm{b}^{2}+\mathrm{c}^{2}=1+4+350$

$=355$

</details>

---

### Q180. (JEE MAIN 2023 · hard)

Let the co-ordinates of one vertex of $$\Delta ABC$$ be $$A(0,2,\alpha)$$ and the other two vertices lie on the line $${{x + \alpha } \over 5} = {{y - 1} \over 2} = {{z + 4} \over 3}$$. For $$\alpha \in \mathbb{Z}$$, if the area of $$\Delta ABC$$ is 21 sq. units and the line segment $$BC$$ has length $$2\sqrt{21}$$ units, then $$\alpha^2$$ is equal to ___________.


**Answer:** 9

<details><summary>Solution</summary>

A. $\left(\mathrm{O}_{1} 2, \alpha\right)$

![](https://app-content.cdn.examgoal.net/image/1lekt8kqs/c8535748-1d32-4d4a-8b11-6aa2b4c12893/a97e5c40-b582-11ed-b66a-d501f51666d6/file-1lekt8kqt.png)

$\left|\frac{1}{2} \cdot 2 \sqrt{21}.\right| \begin{array}{ccc}\mathrm{i} & \mathrm{j} & \mathrm{k} \\ \alpha & 1 & \alpha+4 \\ 5 & 2 & 3\end{array}\left|\frac{1}{\sqrt{25+4+9}}\right|=21 \sqrt{21}$

$\sqrt{(2 \alpha+5)^{2}+(2 \alpha+20)^{2}+(2 \alpha-5)^{2}}=\sqrt{21} \sqrt{38}$

$\Rightarrow 12 \alpha^{2}+80 \alpha+450=798$

$\Rightarrow 12 \alpha^{2}+80 \alpha-348=0$

$\Rightarrow \alpha=3 \Rightarrow \alpha^{2}=9$

</details>

---

### Q181. (JEE MAIN 2023 · medium)

If the shortest distance between the line joining the points (1, 2, 3) and (2, 3, 4), and the line $${{x - 1} \over 2} = {{y + 1} \over { - 1}} = {{z - 2} \over 0}$$ is $$\alpha$$, then 28$$\alpha^2$$ is equal to ____________.


**Answer:** 18

<details><summary>Solution</summary>

Points $(1,2,3)$ and $(2,3,4)$

$L_{1}: \frac{(x-1)}{1}=\frac{(y-2)}{1}=\frac{(2-3)}{1}$

$L_{2}: \frac{x-1}{2}=\frac{y+1}{-1}=\frac{z-2}{0}$

$\vec{b}_{1}=\hat{i}+\hat{j}+\hat{k}$

$\vec{b}_{2}=2 \hat{i}-\hat{j}+0 \hat{k}$

$$
\begin{aligned}
& \overrightarrow{a_{1}}-\overrightarrow{a_{2}}=0 \hat{i}-3 \hat{j}-\hat{k} \\\\
& d=\left|\frac{\left(\bar{a}_{1}-\bar{a}_{2}\right) \cdot\left(n_{1} \times n_{2}\right)}{\left|n_{1} \times n_{2}\right|}\right| \\\\
&=\left|\frac{6-3}{\sqrt{9+1+4}}\right|=\frac{3}{\sqrt{14}}=\alpha \\\\
& 28 \alpha^{2}=\frac{28 \times 9}{14}=18
\end{aligned}
$$

</details>

---

### Q182. (JEE MAIN 2023 · medium)

Let the equation of the plane passing through the line $$x - 2y - z - 5 = 0 = x + y + 3z - 5$$ and parallel to the line $$x + y + 2z - 7 = 0 = 2x + 3y + z - 2$$ be $$ax + by + cz = 65$$. Then the distance of the point (a, b, c) from the plane $$2x + 2y - z + 16 = 0$$ is ____________.


**Answer:** 9

<details><summary>Solution</summary>

Let the equation of the plane is

$(x-2 y-z-5)+\lambda(x+y+3 z-5)=0$

$\because \quad$ it's parallel to the line

$x+y+2 z-7=0=2 x+3 y+z-2$ 

So, vector along the line $\left|\begin{array}{lll}\hat{i} & \hat{j} & \hat{k} \\ 1 & 1 & 2 \\ 2 & 3 & 1\end{array}\right|$

$$
=-5 \hat{i}+3 \hat{j}+\hat{k}
$$

$\because $ Plane is parallel to line

$\therefore -5(1+\lambda)+3(-2+\lambda)+1(-1+3 \lambda)=0$

$$
\lambda=12
$$

So, by (i)

$13 x+10 y+35 z=65$

$\therefore a=13, b=10, c=35$

and $d=\frac{26+20-35+16}{\sqrt{9}}=9$

</details>

---

### Q183. (JEE MAIN 2023 · hard)

If the shortest between the lines $${{x + \sqrt 6 } \over 2} = {{y - \sqrt 6 } \over 3} = {{z - \sqrt 6 } \over 4}$$ and $${{x - \lambda } \over 3} = {{y - 2\sqrt 6 } \over 4} = {{z + 2\sqrt 6 } \over 5}$$ is 6, then the square of sum of all possible values of $$\lambda$$ is :


**Answer:** 384

<details><summary>Solution</summary>

Shortest distance between the lines

 $\frac{x+\sqrt{6}}{2}=\frac{y-\sqrt{6}}{3}=\frac{z-\sqrt{6}}{4}$

 $\frac{x-\lambda}{3}=\frac{y-2 \sqrt{6}}{4}=\frac{2+2 \sqrt{6}}{5}$ is 6

Vector along line of shortest distance

 $=\left|\begin{array}{lll}\mathrm{i} & \mathrm{j} & \mathrm{k} \\ 2 & 3 & 4 \\ 3 & 4 & 5\end{array}\right|, \Rightarrow-\hat{\mathrm{i}}+2 \hat{\mathrm{j}}-\mathrm{k}$ (its magnitude is $\sqrt{6}$ )

Now $\frac{1}{\sqrt{6}}\left|\begin{array}{ccc}\sqrt{6}+\lambda & \sqrt{6} & -3 \sqrt{6} \\ 2 & 3 & 4 \\ 3 & 4 & 5\end{array}\right|=\pm 6$ 

$\Rightarrow \lambda=-2 \sqrt{6}, 10 \sqrt{6}$

So, square of sum of these values

$$
=(10 \sqrt{6}-2 \sqrt{6})^2=(8 \sqrt{6})^2=384
$$

</details>

---

### Q184. (JEE MAIN 2023 · medium)

The shortest distance between the lines $${{x - 2} \over 3} = {{y + 1} \over 2} = {{z - 6} \over 2}$$ and $${{x - 6} \over 3} = {{1 - y} \over 2} = {{z + 8} \over 0}$$ is equal to ________


**Answer:** 14

<details><summary>Solution</summary>

For $${L_1}:$$$${{x - 2} \over 3} = {{y + 1} \over 2} = {{z - 6} \over 2}$$

$$\therefore$$ Point on line is $$A(2,-1,6)$$

Parallel vector to this line is,

$$\overrightarrow p  = 3\widehat i + 2\widehat j + 2\widehat k$$

For $${L_2}:$$$${{x - 6} \over 3} = {{y - 1} \over -2} = {{z + 8} \over 0}$$

$$\therefore$$ Point on line is $$B(6,1,-8)$$

Parallel vector to this line is,

$$\overrightarrow q  = 3\widehat i - 2\widehat j + 0\widehat k$$

![](https://app-content.cdn.examgoal.net/image/1le2m97s7/2871d106-b3b3-42e5-b023-ab35f716d2cf/3fb28b70-ab81-11ed-88fd-4faade8d5a9f/file-1le2m97s8.png)

Now shortest distance between this two lines is,

$$ = \left| {{{\overrightarrow {AB} \,.\,\left( {\overrightarrow p  \times \overrightarrow q } \right)} \over {\left| {\overrightarrow p  \times \overrightarrow q } \right|}}} \right|$$

Now, $$\overrightarrow {AB}  =  4 \widehat i + 2\widehat j -14\widehat k$$

$$\overrightarrow p  \times \overrightarrow q  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & 2 & 2  \cr 
   3 & -2 & 0  \cr 

 } } \right|$$

$$ = 4\widehat i +6\widehat j -12\widehat k$$

$$\therefore$$ $|\vec{p} \times \vec{q}|=\sqrt{16+36+144}=\sqrt{196}=14$

and $$\overrightarrow {AB} \,.\,\left( {\overrightarrow p  \times \overrightarrow q } \right) =  + 16 + 12 + 168 =  +196$$

$$\therefore$$ Shortest distance $$ = \left| {{{ 196} \over {14 }}} \right| = 14$$

</details>

---

### Q185. (JEE ADVANCED 2023 · hard)

Let $\ell_1$ and $\ell_2$ be the lines $\vec{r}_1=\lambda(\hat{i}+\hat{j}+\hat{k})$ and $\vec{r}_2=(\hat{j}-\hat{k})+\mu(\hat{i}+\hat{k})$, respectively. Let $X$ be the set of all the planes $H$ that contain the line $\ell_1$. For a plane $H$, let $d(H)$ denote the smallest possible distance between the points of $\ell_2$ and $H$. Let $H_0$ be a plane in $X$ for which $d\left(H_0\right)$ is the maximum value of $d(H)$ as $H$ varies over all planes in $X$.

Match each entry in **List-I** to the correct entries in **List-II**.

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-1wig{font-weight:bold;text-align:left;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    List - I
    List - II
  

  
    (P) The value of $d\left(H_0\right)$ is
    (1) $\sqrt{3}$
  
  
    (Q) The distance of the point $(0,1,2)$ from $H_0$ is
    (2) $\frac{1}{\sqrt{3}}$
  
  
    (R) The distance of origin from $H_0$ is
    (3) 0
  
  
    (S) The distance of origin from the point of intersection of planes $y=z, x=1$ and $H_0$ is
    (4) $\sqrt{2}$
  
  
    
    (5) $\frac{1}{\sqrt{2}}$
  

The correct option is:

A. $$
(P) \rightarrow(2) \quad(Q) \rightarrow(4) \quad(R) \rightarrow(5) \quad(S) \rightarrow(1)
$$
B. $$
(P) \rightarrow(5) \quad(Q) \rightarrow(4) \quad(R) \rightarrow(3) \quad(S) \rightarrow(1)
$$
C. $$
(P) \rightarrow(2) \quad(Q) \rightarrow(1) \quad(R) \rightarrow(3) \quad(S) \rightarrow(2)
$$
D. $$
(P) \rightarrow(5) \quad(Q) \rightarrow(1) \quad(R) \rightarrow(4) \quad(S) \rightarrow(2)
$$

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} & l_1:  \vec{r}=\lambda(\hat{i}+\hat{j}+\hat{k}) \\\\ & l_2: \vec{r}=\hat{j}-\hat{k}+\mu(\hat{i}+\hat{k}) \\ & \end{aligned}$

For plane

$d(H)=$ Smallest possible distance between the points of $l_2$ and Plane.

$d\left(H_0\right)=$ Maximum value of $d(H)$

For $d\left(H_0\right)$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ls7s8n6g/dd569083-4353-46fa-ae82-2f13c8787b6a/991b9d80-c383-11ee-abd5-33912c53cccd/file-6y3zli1ls7s8n6h.png)

$l_2$ is Parallel to plane containing $l_1$

Equation of plane

$$
a(x)+b y+c z=0
$$

$\because$ It contain $\mathrm{l}_1$

$$
\therefore \mathrm{a}+\mathrm{b}+\mathrm{c}=0
$$ ..........(1)

For largest possible distance between plane (1) and $\mathrm{l}_2$ the line $\mathrm{l}_2$ must be parallel to plane (1)

$$
\therefore \mathrm{a}+\mathrm{c}=0
$$ .........(2)

By (1) and (2) $a=-c, b=0$

$\therefore$ Equation of plane $x-z=0$

(P) $ d\left(H_0\right)=P M=\left|\frac{0-(-1)}{\sqrt{1+1}}\right|=\frac{1}{\sqrt{2}}$

(Q) Distance from $(0,1,2)$

$$
=\left|\frac{0-2}{\sqrt{2}}\right|=\sqrt{2}
$$

(R) Distance from origin $(0,0,0)$

$$
=\left|\frac{0}{\sqrt{2}}\right|=0
$$

(S) Point of Intersection,

$$
x-z=0
$$

and

$$
\begin{aligned}
& x=1, y=z \\\\
& \therefore x=1=z=y
\end{aligned}
$$

$\therefore$ Point of intersection $(1,1,1)$ Distance from origin

$$
=\sqrt{1^2+1^2+1^2}=\sqrt{3}
$$

</details>

---

### Q186. (JEE MAIN 2022 · medium)

Let $$Q$$ be the foot of perpendicular drawn from the point $$P(1,2,3)$$ to the plane $$x+2 y+z=14$$. If $$R$$ is a point on the plane such that $$\angle P R Q=60^{\circ}$$, then the area of  $$\triangle P Q R$$ is equal to :

A. $$\frac{\sqrt{3}}{2}$$
B. $$ \sqrt{3}$$
C. $$2 \sqrt{3}$$
D. 3

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7xrxbtg/d0e01ee5-c717-48d4-b80a-6a1b9ae27182/345bdd40-320e-11ed-bab2-5faeb0367b9d/file-1l7xrxbth.png)

$$
P Q=\left|\frac{1+4+3-14}{\sqrt{6}}\right|=\sqrt{6}
$$

$$
Q R=\frac{P Q}{\tan 60^{\circ}}=\frac{\sqrt{6}}{\sqrt{3}}=\sqrt{2}
$$

$$
\text { Area }(\triangle P Q R)=\frac{1}{2} \cdot P Q \cdot Q R=\sqrt{3}
$$

</details>

---

### Q187. (JEE MAIN 2022 · medium)

If $$(2,3,9),(5,2,1),(1, \lambda, 8)$$ and $$(\lambda, 2,3)$$ are coplanar, then the product of all possible values of $$\lambda$$ is:

A. $$\frac{21}{2}$$
B. $$\frac{59}{8}$$
C. $$\frac{57}{8}$$
D. $$\frac{95}{8}$$

**Answer:** D

<details><summary>Solution</summary>

$\because A(2,3,9), B(5,2,1), C(1, \lambda, 8)$ and D$(\lambda, 2,3)$ are coplanar.

$$ \therefore $$ $[\overrightarrow{\mathrm{AB}}  \,\,\,\,\overrightarrow{\mathrm{AC}} \,\,\,\, \overrightarrow{\mathrm{AD}}]=0$

$\left|\begin{array}{ccc}3 & -1 & -8 \\ -1 & \lambda-3 & -1 \\ \lambda-2 & -1 & -6\end{array}\right|=0$

$\Rightarrow[-6(\lambda-3)-1]-8(1-(\lambda-3)(\lambda-2))+(6+(\lambda$
$-2)=0$

$$ \Rightarrow $$ $3(-6 \lambda+17)-8\left(-\lambda^2+5 \lambda-5\right)+(\lambda+4)=8$

$$ \Rightarrow $$ $8 \lambda^2-57 \lambda+95=0$

$$ \therefore $$ $\lambda_1 \lambda_2=\frac{95}{8}$

</details>

---

### Q188. (JEE MAIN 2022 · medium)

If the foot of the perpendicular from the point $$\mathrm{A}(-1,4,3)$$ on the plane $$\mathrm{P}: 2 x+\mathrm{m} y+\mathrm{n} z=4$$, is $$\left(-2, \frac{7}{2}, \frac{3}{2}\right)$$, then the distance of the point A from the plane P, measured parallel to a line with direction ratios $$3,-1,-4$$, is equal to :

A. 1
B. $$\sqrt{26}$$
C. 2$$\sqrt{2}$$
D. $$\sqrt{14}$$

**Answer:** B

<details><summary>Solution</summary>

$$\left( { - 2,{7 \over 2},{3 \over 2}} \right)$$ satisfies the plane $$P:2x + my + nz = 4$$

$$ - 4 + {{7m} \over 2} + {{3n} \over 2} = 4 \Rightarrow 7m + 3n = 16$$ ...... (i)

Line joining $$A( - 1,\,4,\,3)$$ and $$\left( { - 2,{7 \over 2},{3 \over 2}} \right)$$ is perpendicular to $$P:2x + my + nz = 4$$

$${1 \over 2} = {{{1 \over 2}} \over m} = {{{3 \over 2}} \over n} \Rightarrow m = 1$$ & $$n = 3$$

Plane $$P:2x + y + 3z = 4$$

Distance of P from $$A( - 1,\,4,\,3)$$ parallel to the line

$${{x + 1} \over 3} = {{y - 4} \over { - 1}} = {{z - 3} \over { - 4}}:L$$

for point of intersection of P & L

$$2(3r - 1) + ( - r + 4) + 3( - 4r + 3) = 4 \Rightarrow r = 1$$

Point of intersection : $$(2,\,3,\, - 1)$$

Required distance $$ = \sqrt {{3^2} + {1^2} + {4^2}}  = \sqrt {26} $$

</details>

---

### Q189. (JEE MAIN 2022 · medium)

Let the lines 

$$\frac{x-1}{\lambda}=\frac{y-2}{1}=\frac{z-3}{2}$$ and 

$$\frac{x+26}{-2}=\frac{y+18}{3}=\frac{z+28}{\lambda}$$ be coplanar 

and $$\mathrm{P}$$ be the plane containing these two lines. 

Then which of the following points does **NOT** lie on P?

A. $$(0,-2,-2)$$
B. $$(-5,0,-1)$$
C. $$(3,-1,0)$$
D. $$(0,4,5)$$

**Answer:** D

<details><summary>Solution</summary>

$${L_1}:{{x - 1} \over \lambda } = {{y - 2} \over 1} = {{z - 3} \over 2}$$,

through a point $${\overrightarrow a _1} \equiv (1,2,3)$$

parallel to $${\overrightarrow b _1} \equiv (\lambda ,1,2)$$

$${L_2}:{{x + 26} \over { - 2}} = {{y + 18} \over 3} = {{z + 28} \over \lambda }$$

through a point $${\overrightarrow a _2} = ( - 26, - 18, - 28)$$

parallel to $${\overrightarrow b _2} = ( - 2,3,1)$$

If lines are coplanar then, $$({\overrightarrow a _2} - {\overrightarrow a _1})\,.\,{\overrightarrow b _1} \times {\overrightarrow b _2} = 0$$

$$ \Rightarrow \left| {\matrix{
   {27} & {20} & {31}  \cr 
   \lambda  & 1 & 2  \cr 
   { - 2} & 3 & \lambda   \cr 

 } } \right| = 0 \Rightarrow \lambda  = 3$$

Vector normal to the required plane $$\overrightarrow n  = {\overrightarrow b _1} \times {\overrightarrow b _2}$$

$$ \Rightarrow \overrightarrow n  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & 1 & 2  \cr 
   { - 2} & 3 & 3  \cr 

 } } \right| =  - 3\widehat i - 13\widehat j + 11\widehat k$$

Equation of plane

$$ \equiv ((x - 1),(y - 2),(z - 3))\,.\,( - 3, - 13,11) = 0$$

$$ \Rightarrow 3x + 13y - 11z + 4 = 0$$

Checking the option gives (0, 4, 5) does not lie on the plane.

</details>

---

### Q190. (JEE MAIN 2022 · medium)

A plane P is parallel to two lines whose direction ratios are $$-2,1,-3$$ and $$-1,2,-2$$ and it contains the point $$(2,2,-2)$$. Let P intersect the co-ordinate axes at the points $$\mathrm{A}, \mathrm{B}, \mathrm{C}$$ making the intercepts $$\alpha, \beta, \gamma$$. If $$\mathrm{V}$$ is the volume of the tetrahedron $$\mathrm{OABC}$$, where $$\mathrm{O}$$ is the origin, and $$\mathrm{p}=\alpha+\beta+\gamma$$, then the ordered pair $$(\mathrm{V}, \mathrm{p})$$ is equal to :

A. $$(48,-13)$$
B. $$(24,-13)$$
C. $$(48,11)$$
D. $$(24,-5)$$

**Answer:** B

<details><summary>Solution</summary>

Let $${\overrightarrow a _1} = ( - 2,1, - 3)$$ and $${\overrightarrow a _2} = ( - 1,2, - 2)$$

Vector normal to plane $$\overline n  = {\overrightarrow a _1} \times {\overrightarrow a _2}$$

$$\overline n  = (4, - 1, - 3)$$

Plane through $$(2,2, - 2)$$ and normal to $$\overline n $$

$$(x - 2,y - 2,z + 2)\,.\,(4, - 1, - 3) = 0$$

$$ \Rightarrow 4x - y - 3z = 12$$

$$ \Rightarrow {x \over 3} + {y \over { - 12}} + {z \over { - 4}} = 1$$

Intercepts $$\alpha$$, $$\beta$$, $$\gamma$$ are $$3, - 12, - 4$$

$$P = \alpha  + \beta  + \gamma  =  - 13$$

$$V = {1 \over 6} \times 3 \times 12 \times 4 = 24$$

</details>

---

### Q191. (JEE MAIN 2022 · medium)

The foot of the perpendicular from a point on the circle $$x^{2}+y^{2}=1, z=0$$ to the plane $$2 x+3 y+z=6$$ lies on which one of the following curves?

A. $$(6 x+5 y-12)^{2}+4(3 x+7 y-8)^{2}=1, z=6-2 x-3 y$$
B. $$(5 x+6 y-12)^{2}+4(3 x+5 y-9)^{2}=1, z=6-2 x-3 y$$
C. $$(6 x+5 y-14)^{2}+9(3 x+5 y-7)^{2}=1, z=6-2 x-3 y$$
D. $$(5 x+6 y-14)^{2}+9(3 x+7 y-8)^{2}=1, z=6-2 x-3 y$$

**Answer:** B

<details><summary>Solution</summary>

Any point on $${x^2} + {y^2} = 1$$, $$z = 0$$ is $$p(\cos \theta ,\,\sin \theta ,\,0)$$

If foot of perpendicular of p on the plane $$2x + 3y + z = 6$$ is $$(h,k,l)$$ then

$${{h - \cos \theta } \over 2} = {{k - \sin \theta } \over 3} = {{l - 0} \over 1}$$

$$ =  - \left( {{{2\cos \theta  + 3\sin \theta  + 0 - 6} \over {{2^2} + {3^2} + {1^2}}}} \right) = r$$ (let)

$$h = 2r + \cos \theta ,\,k = 3r + \sin \theta ,\,l = r$$

Hence, $$h - 2l = \cos \theta $$ and $$k - 3l = \sin \theta $$

Hence, $${(h - 2l)^2} + {(k - 3l)^2} = 1$$

When $$l = 6 - 2h - 3k$$

Hence required locus is

$${(x - 2(6 - 2x - 3y))^2} + {(y - 3(6 - 2x - 3y))^2} = 1$$

$$ \Rightarrow {(5x + 6y - 12)^2} + 4{(3x + 5y - 9)^2} = 1,\,z = 6 - 2x - 3y$$

</details>

---

### Q192. (JEE MAIN 2022 · medium)

If the length of the perpendicular drawn from the point $$P(a, 4,2)$$, a $$>0$$ on the line $$\frac{x+1}{2}=\frac{y-3}{3}=\frac{z-1}{-1}$$ is $$2 \sqrt{6}$$ units and $$Q\left(\alpha_{1}, \alpha_{2}, \alpha_{3}\right)$$ is the image of the point P in this line, then $$\mathrm{a}+\sum\limits_{i=1}^{3} \alpha_{i}$$ is equal to :

A. 7
B. 8
C. 12
D. 14

**Answer:** B

<details><summary>Solution</summary>

$$\because$$ PR is perpendicular to given line, so

![](https://app-content.cdn.examgoal.net/image/1l7qa9n3e/85e3a21e-e14a-4db6-947b-e473de8b2f29/a9e898a0-2def-11ed-a744-1fb8f3709cfa/file-1l7qa9n3f.png)

$$2(2\lambda  - 1 - a) + 3(3\lambda  - 1) - 1( - \lambda  - 1) = 0$$

$$ \Rightarrow a = 7\lambda  - 2$$

Now,

$$\because$$ $$PR = 2\sqrt 6 $$

$$ \Rightarrow {( - 5\lambda  + 1)^2} + {(3\lambda  - 1)^2} + {(\lambda  + 1)^2} = 24$$

$$ \Rightarrow 5{\lambda ^2} - 2\lambda  - 3 = 0 \Rightarrow \lambda  = 1$$ or $$ - {3 \over 5}$$

$$\because$$ $$a > 0$$ so $$\lambda  = 1$$ and $$a = 5$$

Now $$\sum\limits_{i = 1}^3 {{\alpha _i} = 2} $$ (Sum of co-ordinate of R) $$-$$ (Sum of coordinates of P)

$$ = 2(7) - 11 = 3$$

$$a + \sum\limits_{i = 1}^3 {{\alpha _i} = 5 + 3 = 8} $$

</details>

---

### Q193. (JEE MAIN 2022 · medium)

If the line of intersection of the planes $$a x+b y=3$$ and $$a x+b y+c z=0$$, a $$>0$$ makes an angle $$30^{\circ}$$ with the plane $$y-z+2=0$$, then the direction cosines of the line are :

A. $$\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0$$
B. $$\frac{1}{\sqrt{2}}, \pm \,\frac{1}{\sqrt{2}}, 0$$
C. $$\frac{1}{\sqrt{5}},-\frac{2}{\sqrt{5}}, 0$$
D. $$\frac{1}{2},-\frac{\sqrt{3}}{2}, 0$$

**Answer:** B

<details><summary>Solution</summary>

$${P_1}:ax + by + 0z = 3$$, normal vector : $${\overrightarrow n _1} = (a,b,0)$$

$${P_2}:ax + by + cz = 0$$, normal vector : $${\overrightarrow n _2} = (a,b,c)$$

Vector parallel to the line of intersection $$ = {\overrightarrow n _1} \times {\overrightarrow n _2}$$

$${\overrightarrow n _1} \times {\overrightarrow n _2} = (bc, - ac,0)$$

Vector normal to $$0\,.\,x + y - z + 2 = 0$$ is $${\overrightarrow n _3} = (0,1, - 1)$$

Angle between line and plane is 30$$^\circ$$

$$ \Rightarrow \left| {{{0 - ac + 0} \over {\sqrt {{b^2}{c^2} + {c^2}{a^2}} \sqrt 2 }}} \right| = {1 \over 2}$$

$$ \Rightarrow {a^2} = {b^2}$$

Hence, $${\overrightarrow n _1} \times {\overrightarrow n _2} = (ac, - ac,0)$$

Direction ratios $$ = \left( {{1 \over {\sqrt 2 }}, - {1 \over {\sqrt 2 }},0} \right)$$

</details>

---

### Q194. (JEE MAIN 2022 · medium)

If the plane $$P$$ passes through the intersection of two mutually perpendicular planes $$2 x+k y-5 z=1$$ and $$3 k x-k y+z=5, k<3$$ and intercepts a unit length on positive $$x$$-axis, then the intercept made by the plane $$P$$ on the $$y$$-axis is :

A. $$\frac{1}{11}$$
B. $$\frac{5}{11}$$
C. 6
D. 7

**Answer:** D

<details><summary>Solution</summary>

$${P_1}:2x + ky - 5z = 1$$

$${P_2}:3kx - ky + z = 5$$

$$\because$$ $${P_1}\, \bot \,{P_2} \Rightarrow 6k - {k^2} + 5 = 0$$

$$ \Rightarrow k = 1,5$$

$$\because$$ $$k $$\therefore$$ $$k = 1$$

$${P_1}:2x + y - 5z = 1$$

$${P_2}:3x - y + z = 5$$

$$P:(2x + y - 5z - 1) + \lambda (3x - y + z - 5) = 0$$

Positive x-axis intercept = 1

$$ \Rightarrow {{1 + 5\lambda } \over {2 + 3\lambda }} = 1$$

$$ \Rightarrow \lambda  = {1 \over 2}$$

$$\therefore$$ $$P:7x + y - 4z = 7$$

y intercept = 7.

</details>

---

### Q195. (JEE MAIN 2022 · medium)

A vector $$\vec{a}$$ is parallel to the line of intersection of the plane determined by the vectors $$\hat{i}, \hat{i}+\hat{j}$$ and the plane determined by the vectors $$\hat{i}-\hat{j}, \hat{i}+\hat{k}$$. The obtuse angle between $$\vec{a}$$ and the vector $$\vec{b}=\hat{i}-2 \hat{j}+2 \hat{k}$$ is :

A. $$\frac{3 \pi}{4}$$
B. $$\frac{2 \pi}{3}$$
C. $$\frac{4 \pi}{5}$$
D. $$\frac{5 \pi}{6}$$

**Answer:** A

<details><summary>Solution</summary>

If $${\overrightarrow n _1}$$ is a vector normal to the plane determined by $$\widehat i$$ and $$\widehat i + \widehat j$$ then

$${\overrightarrow n _1} = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & 0 & 0  \cr 
   1 & 1 & 0  \cr 

 } } \right| = \widehat k$$

If $${\overrightarrow n _2}$$ is a vector normal to the plane determined by $$\widehat i - \widehat j$$ and $$\widehat i + \widehat k$$ then

$${\overline n _2} = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & { - 1} & 0  \cr 
   1 & 0 & 1  \cr 

 } } \right| =  - \widehat i - \widehat j + \widehat k$$

Vector $$\overrightarrow a $$ is parallel to $${\overrightarrow n _1} \times {\overrightarrow n _2}$$

i.e. $$\overrightarrow a $$ is parallel to $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   0 & 0 & 1  \cr 
   { - 1} & { - 1} & 1  \cr 

 } } \right| = \widehat i - \widehat j$$

Given $$\overrightarrow b  = \widehat i - 2\widehat j + 2\widehat k$$

Cosine of acute angle between

$$\overrightarrow a $$ and $$\overrightarrow b  = \left| {{{\overrightarrow a \,.\,\overrightarrow b } \over {|\overrightarrow a |\,.\,|\overrightarrow b |}}} \right| = {1 \over {\sqrt 2 }}$$

Obtuse angle between $$\overrightarrow a $$ and $$\overrightarrow b  = {{3\pi } \over 4}$$

</details>

---

### Q196. (JEE MAIN 2022 · medium)

The length of the perpendicular from the point $$(1,-2,5)$$ on the line passing through $$(1,2,4)$$ and parallel to the line $$x+y-z=0=x-2 y+3 z-5$$ is :

A. $$\sqrt{\frac{21}{2}}$$
B. $$\sqrt{\frac{9}{2}}$$
C. $$\sqrt{\frac{73}{2}}$$
D. 1

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7nbsbor/276c38c8-004d-4184-95dc-ab0e753739ef/40a706c0-2c4f-11ed-9dc0-a1792fcc650d/file-1l7nbsbos.png) 

The line $$x + y - z = 0 = x - 2y + 3z - 5$$ is parallel to the vector

$$\overrightarrow b  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & 1 & { - 1}  \cr 
   1 & { - 2} & 3  \cr 

 } } \right| = (1,4, - 3)$$

Equation of the line through $$P(1,2,4)$$ and parallel to $$\overrightarrow b $$

$${{x - 1} \over 1} = {{y - 2} \over { - 4}} = {{z - 4} \over { - 3}}$$

Let $$N \equiv (\lambda  + 1, - 4\lambda  + 2, - 3\lambda  + 4)$$

$$\overrightarrow {QN}  = (\lambda , - 4\lambda  + 4, - 3\lambda  - 1)$$

$$\overrightarrow {QN} $$ is perpendicular to $$\overrightarrow {b} $$

$$ \Rightarrow (\lambda , - 4\lambda  + 4, - 3\lambda  - 1)\,.\,(1,4, - 3) = 0$$

$$ \Rightarrow \lambda  = {1 \over 2}$$

Hence $$\overrightarrow {QN}  = \left( {{1 \over 2},2,{{ - 5} \over 2}} \right)$$ and $$\left| {\overrightarrow {QN} } \right| = \sqrt {{{21} \over 2}} $$

</details>

---

### Q197. (JEE MAIN 2022 · medium)

A plane $$E$$ is perpendicular to the two planes $$2 x-2 y+z=0$$ and $$x-y+2 z=4$$, and passes through the point $$P(1,-1,1)$$. If the distance of the plane $$E$$ from the  point $$Q(a, a, 2)$$ is $$3 \sqrt{2}$$, then $$(P Q)^{2}$$ is equal to :

A. 9
B. 12
C. 21
D. 33

**Answer:** C

<details><summary>Solution</summary>

First plane, $${P_1} = 2x - 2y + z = 0$$, normal vector $$ \equiv {\overline n _1} = (2, - 2,1)$$

Second plane, $${P_2} \equiv x - y + 2z = 4$$, normal vector $$ \equiv {\overline n _2} = (1, - 1,2)$$

Plane perpendicular to P_{1} and P_{2} will have normal vector $${\overline n _3}$$

Where $${\overline n _3} = \left( {{{\overline n }_1} \times {{\overline n }_2}} \right)$$

Hence, $${\overline n _3} = ( - 3, - 3,0)$$

Equation of plane E through $$P(1, - 1,1)$$ and $${\overline n _3}$$ as normal vector

$$(x - 1,y + 1,z - 1)\,.\,( - 3, - 3,0) = 0$$

$$ \Rightarrow x + y = 0 \equiv E$$

Distance of $$PQ(a,a,2)$$ from $$E = \left| {{{2a} \over {\sqrt 2 }}} \right|$$

as given, $$\left| {{{2a} \over {\sqrt 2 }}} \right| = 3\sqrt 2  \Rightarrow a = \, \pm \,3$$

Hence, $$Q \equiv ( \pm \,3, \pm \,3,2)$$

Distance $$7Q = \sqrt {21}  \Rightarrow {(PQ)^2} = 21$$

</details>

---

### Q198. (JEE MAIN 2022 · medium)

The shortest distance between the lines $$\frac{x+7}{-6}=\frac{y-6}{7}=z$$ and $$\frac{7-x}{2}=y-2=z-6$$ is :

A. $$2 \sqrt{29}$$
B. 1
C. $$\sqrt{\frac{37}{29}}$$
D. $$\frac{\sqrt{29}}{2}$$

**Answer:** A

<details><summary>Solution</summary>

$${L_1}:{{x + 7} \over 6} = {{y - 6} \over 7} = {{z - 0} \over 1}$$

Any point on it $${\overrightarrow a _1}( - 7,6,0)$$ and L_{1} is parallel to $${\overrightarrow b _1}( - 6,7,1)$$

$${L_2}:{{x - 7} \over { - 2}} = {{y - 2} \over 1} = {{z - 6} \over 1}$$

Any point on it $${\overrightarrow a _2}(7,2,6)$$ and L_{2} is parallel to $${\overrightarrow b _2}( - 2,1,1)$$

Shortest distance between L_{1} and L_{2}

$$ = \left| {{{({{\overrightarrow a }_2} - {{\overrightarrow a }_1})\,.\,({{\overrightarrow b }_1} \times {{\overrightarrow b }_2})} \over {\left| {{{\overrightarrow b }_1} \times {{\overrightarrow b }_2}} \right|}}} \right| = \left| {{{( - 14,4, - 6)\,.\,(3,2,4)} \over {\sqrt {9 + 4 + 16} }}} \right|$$

$$ = 2\sqrt {29} $$.

</details>

---

### Q199. (JEE MAIN 2022 · medium)

Let $$\mathrm{P}$$ be the plane containing the straight line $$\frac{x-3}{9}=\frac{y+4}{-1}=\frac{z-7}{-5}$$ and perpendicular to the plane containing the straight lines $$\frac{x}{2}=\frac{y}{3}=\frac{z}{5}$$ and $$\frac{x}{3}=\frac{y}{7}=\frac{z}{8}$$. If $$\mathrm{d}$$ is the distance of $$\mathrm{P}$$ from the point $$(2,-5,11)$$, then $$\mathrm{d}^{2}$$ is equal to :

A. $$\frac{147}{2}$$
B. 96
C. $$\frac{32}{3}$$
D. 54

**Answer:** C

<details><summary>Solution</summary>

Let $\langle a, b, c\rangle$ be direction ratios of plane containing

$$
\begin{aligned}
&\text { lines } \frac{x}{2}=\frac{y}{3}=\frac{z}{5} \text { and } \frac{x}{3}=\frac{y}{7}=\frac{z}{8} . \\\\
&\therefore \quad 2 a+3 b+5 c=0 \quad \ldots \text { (i) } \\\\
&\text { and } 3 a+7 b+8 c=0 \quad \ldots \text { (ii) } \\\\
&\text { from eq. (i) and (ii) }: \frac{a}{24-35}=\frac{b}{15-16}=\frac{c}{14-9} \\\\
&\therefore \text { D. R's}  \text {. of plane are }<11,1,-5>
\end{aligned}
$$

Let $D . R$'s of plane $P$ be $$ then.

 
$11 a_{1}+b_{1}-5 c_{1}=0$

and $9 a_{1}-b_{1}-5 c_{1}=0$

From eq. (iii) and (iv) :

$$
\begin{aligned}
&\frac{a_{1}}{-5-5}=\frac{b_{1}}{-45+55}=\frac{c_{1}}{-11-9} \\\\
&\therefore \text { D.R's }  \text { of plane } P \text { are }
\end{aligned}
$$

Equation plane $P$ is : $1(x-3)-1(y+4)+2(z-7)=0$

$$
\Rightarrow x-y+2 z-21=0
$$

Distance from point $(2,-5,11)$ is $d=\frac{|2+5+22-2|}{\sqrt{6}}$

 $\therefore d^{2}=\frac{32}{3}$

</details>

---

### Q200. (JEE MAIN 2022 · medium)

The distance of the point (3, 2, $$-$$1) from the plane $$3x - y + 4z + 1 = 0$$ along the line $${{2 - x} \over 2} = {{y - 3} \over 2} = {{z + 1} \over 1}$$ is equal to :

A. 9
B. 6
C. 3
D. 2

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l65uoj8c/397fdd39-a2f5-49e7-9863-c285adbe3668/d1a0d9c0-0ee6-11ed-a7de-eff776fdb55c/file-1l65uoj8d.png)

Line PQ is parallel to line $${{2 - x} \over 2} = {{y - 3} \over 2} = {{z + 1} \over 1}$$

$$\therefore$$ DR of PQ = DR of line = <$$-$$2, 2, 1>

$$\therefore$$ Equation of line PQ passing through P(3, 2, $$-$$1) and DR = <$$-$$2, 2, 1> is

$${{x - 3} \over { - 2}} = {{y - 2} \over 2} = {{z + 1} \over 1}$$

Any General point on line PQ = (x_{1}, y_{1}, z_{1})

$$\therefore$$ $${{{x_1} - 3} \over { - 2}} = {{{y_1} - 2} \over 2} = {{{z_1} + 1} \over 1} = \lambda $$

$$ \Rightarrow {x_1} =  - 2\lambda  + 3$$

$${y_1} = 2\lambda  + 2$$

$${z_1} = \lambda  - 1$$

$$\therefore$$ Point Q = ($$-$$2$$\lambda$$ + 3, 2$$\lambda$$ + 2, $$\lambda$$ $$-$$ 1)

Point Q lies on the plane $$3x - y + 4z + 1 = 0$$. So point Q satisfy the equation.

$$3( - 2\lambda  + 3) - (2\lambda  + 2) + 4(\lambda  - 1) + 1 = 0$$

$$ \Rightarrow  - 6\lambda  + 9 - 2\lambda  - 2 + 4\lambda  - 4 + 1 = 0$$

$$ \Rightarrow  - 4\lambda  + 4 = 0$$

$$ \Rightarrow \lambda  = 1$$

$$\therefore$$ Point Q = ($$-$$2 $$\times$$ 1 + 3, 2 $$\times$$ 1 + 2, 1 $$-$$ 1)

= (1, 4, 0)

$$\therefore$$ Distance of the point P(3, 2, $$-$$1) from the plane = Length of PQ

$$ = \sqrt {{{(3 - 1)}^2} + {{(2 - 4)}^2} + {{( - 1 - 0)}^2}} $$

$$ = \sqrt {{2^2} + {{( - 2)}^2} + {{( - 1)}^2}} $$

$$ = \sqrt {4 + 4 + 1} $$

$$ = \sqrt 9 $$

$$ = 3$$

</details>

---

### Q201. (JEE MAIN 2022 · medium)

Let $${{x - 2} \over 3} = {{y + 1} \over { - 2}} = {{z + 3} \over { - 1}}$$ lie on the plane $$px - qy + z = 5$$, for some p, q $$\in$$ R. The shortest distance of the plane from the origin is :

A. $$\sqrt {{3 \over {109}}} $$
B. $$\sqrt {{5 \over {142}}} $$
C. $${5 \over {\sqrt {71} }}$$
D. $${1 \over {\sqrt {142} }}$$

**Answer:** B

<details><summary>Solution</summary>

$\frac{x-2}{3}=\frac{y+1}{-2}=\frac{z+3}{-1}=\lambda$

$(3 \lambda+2,-2 \lambda-1,-\lambda-3)$ lies on plane $p x-q y+z=5$ 

$p(3 \lambda+2)-q(-2 \lambda-1)+(-\lambda-3)=5$

$\lambda(3 p+2 q-1)+(2 p+q-8)=0$

$3 p+2 q-1=0\} p=15$

$2 p+q-8=0\} q=-22$

Equation of plane $15 x+22 y+z-5=0$

Shortest distance from origin $=\frac{|0+0+0-5|}{\sqrt{15^{2}+22^{2}+1}}$

$=\frac{5}{\sqrt{710}}$

$=\sqrt{\frac{5}{142}}$

</details>

---

### Q202. (JEE MAIN 2022 · medium)

Let Q be the mirror image of the point P(1, 2, 1) with respect to the plane x + 2y + 2z = 16. Let T be a plane passing through the point Q and contains the line $$\overrightarrow r  =  - \widehat k + \lambda \left( {\widehat i + \widehat j + 2\widehat k} \right),\,\lambda  \in R$$. Then, which of the following points lies on T?

A. (2, 1, 0)
B. (1, 2, 1)
C. (1, 2, 2)
D. (1, 3, 2)

**Answer:** B

<details><summary>Solution</summary>

$P(1,2,1)$ image in plane $x+2 y+2 z=16$

$$
\begin{aligned}
& \frac{x-1}{1}=\frac{y-2}{2}=\frac{z-1}{2}=\frac{-2(1+2 \times 2+2 \times 1-16)}{1^{2}+2^{2}+2^{2}} \\\\
& \frac{x-1}{1}=\frac{y-2}{2}=\frac{z-1}{2}=2 \\\\
& Q(3,6,5) \\\\
& \vec{r}=-\hat{k}+\lambda(\hat{i}+\hat{j}+2 \hat{k})
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1lc5qpgrl/6590d524-93d7-4f0f-8cfb-f2167895c70e/934a1200-85a0-11ed-95b6-d9b2225f1c8e/file-1lc5qpgrm.png)

$A Q=3 \hat{i}+6 \hat{j}+6 \hat{k}$

$$
\begin{aligned}
& =3(\hat{i}+2 \hat{j}+2 \hat{k}) \\\\
& \vec{n}=(\hat{i}+2 \hat{j}+2 \hat{k}) \times(\hat{i}+\hat{j}+2 \hat{k}) \\\\
& \left|\begin{array}{lll}\hat{i} & \hat{j} & \hat{k} \\1 & 2 & 2 \\1 & 1 & 2\end{array}\right| \\\\
& =2 \hat{i}-0 \hat{j}-\hat{k}
\end{aligned}
$$

Equation of plane $\equiv 2(x-0)+0(y-0)-1(z+1)$ $=0$

$2 x-z=1$

Point lying on plane from the option is $(1,2,1)$ i.e., option (B)

</details>

---

### Q203. (JEE MAIN 2022 · medium)

If the mirror image of the point (2, 4, 7) in the plane 3x $$-$$ y + 4z = 2 is (a, b, c), then 2a + b + 2c is equal to :

A. 54
B. 50
C. $$-$$6
D. $$-$$42

**Answer:** C

<details><summary>Solution</summary>

We know mirror image of point (x_{1}, y_{1}, z_{1}) in the plane ax + by + cz = d

$${{x - {x_1}} \over a} = {{y - {y_1}} \over b} = {{z - {z_1}} \over c} = {{ - 2(a{x_1} + b{y_1} + c{z_1} - d)} \over {{a^2} + {b^2} + {c^2}}}$$

Here given point (2, 4, 7) and plane $$3x - y + 4z = 2$$ then mirror image is

$${{x - 2} \over 3} = {{y - 4} \over { - 1}} = {{z - 7} \over 4} = {{ - 2(6 - 4 + 28 - 2)} \over {9 + 1 + 16}}$$

$$ \Rightarrow {{x - 2} \over 3} = {{y - 4} \over { - 1}} = {{z - 7} \over 4} =  - {{28} \over {13}}$$

$$\therefore$$ $$x =  - {{58} \over {13}} = a$$

$$y = {{80} \over {13}} = b$$

$$z =  - {{21} \over {13}} = c$$

$$\therefore$$ $$2a + b + 2c$$

$$ = 2\left( { - {{58} \over {13}}} \right) + {{80} \over {13}} + 2\left( { - {{21} \over {13}}} \right)$$

$$ = {{ - 116 + 80 - 42} \over {13}} = {{ - 78} \over {13}} =  - 6$$

</details>

---

### Q204. (JEE MAIN 2022 · medium)

Let the plane ax + by + cz = d pass through (2, 3, $$-$$5) and is perpendicular to the planes 
2x + y $$-$$ 5z = 10 and 3x + 5y $$-$$ 7z = 12. If a, b, c, d are integers d > 0 and gcd (|a|, |b|, |c|, d) = 1, then the value of a + 7b + c + 20d is equal to :

A. 18
B. 20
C. 24
D. 22

**Answer:** D

<details><summary>Solution</summary>

Equation of pane through point (2, 3, $$-$$5) and perpendicular to planes 2x + y $$-$$ 5z = 10 and 3x + 5y $$-$$ 7z = 12 is

$$\left| {\matrix{
   {x - 2} & {y - 3} & {z + 5}  \cr 
   2 & 1 & { - 5}  \cr 
   3 & 5 & { - 7}  \cr 

 } } \right| = 0$$

$$\therefore$$ Equation of plane is $$(x - 2)( - 7 + 25) - (y - 3)$$

$$( - 14 + 15) + (z + 5)\,.\,7 = 0$$

$$\therefore$$ $$18x - y + 7z + 2 = 0$$

$$ \Rightarrow 18x - y + 7z =  - 2$$

$$\therefore$$ $$ - 18x + y - 7z = 2$$

On comparing with $$ax + by + cz = d$$ where d > 0 is a = $$-$$ 18, b = 1, c = $$-$$ 7, d = 2

$$\therefore$$ $$a + 7b + c + 20d = 22$$

</details>

---

### Q205. (JEE MAIN 2022 · hard)

If two distinct point Q, R lie on the line of intersection of the planes $$ - x + 2y - z = 0$$ and $$3x - 5y + 2z = 0$$ and $$PQ = PR = \sqrt {18} $$ where the point P is (1, $$-$$2, 3), then the area of the triangle PQR is equal to :

A. $${2 \over 3}\sqrt {38} $$
B. $${4 \over 3}\sqrt {38} $$
C. $${8 \over 3}\sqrt {38} $$
D. $$\sqrt {{{152} \over 3}} $$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5obyhm8/67807093-6d4d-453b-a541-6801368b15df/45fa9b00-0544-11ed-987f-3938cfc0f7f1/file-1l5obyhm9.png) 

Line L is x = y = z

$$\overrightarrow {PQ} .\,(\widehat i + \widehat j + \widehat k) = 0$$

$$ \Rightarrow (\alpha  - 3) + \alpha  + 2 + \alpha  - 1 = 0$$

$$ \Rightarrow \alpha  = {2 \over 3}$$ so, $$T = \left( {{2 \over 3},{2 \over 3},{2 \over 3}} \right)$$

$$PT = \sqrt {{{38} \over 3}} $$

$$ \Rightarrow QT = {4 \over {\sqrt 3 }}$$

So, Area $$ = \left( {{1 \over 2} \times {4 \over {\sqrt 3 }} \times {{\sqrt {38} } \over {\sqrt 3 }}} \right).\,2$$

$$ = {{4\sqrt {38} } \over 3}$$ sq. units

</details>

---

### Q206. (JEE MAIN 2022 · medium)

The acute angle between the planes P_{1} and P_{2}, when P_{1} and P_{2} are the planes passing through the intersection of the planes $$5x + 8y + 13z - 29 = 0$$ and $$8x - 7y + z - 20 = 0$$ and the points (2, 1, 3) and (0, 1, 2), respectively, is :

A. $${\pi  \over 3}$$
B. $${\pi  \over 4}$$
C. $${\pi  \over 6}$$
D. $${\pi  \over 12}$$

**Answer:** A

<details><summary>Solution</summary>

Family of Plane's equation can be given by

$$(5 + 8\lambda )x + (8 - 7\lambda )y + (13 + \lambda )z - (29 + 20\lambda ) = 0$$

P_{1} passes through (2, 1, 3)

$$ \Rightarrow (10 + 16\lambda ) + (8 - 7\lambda ) + (39 + 3\lambda ) - (29 + 20\lambda ) = 0$$

$$ \Rightarrow  - 8\lambda  + 28 = 0 \Rightarrow \lambda  = {7 \over 2}$$

d.r, s of normal to P_{1}

$$\left\langle {33,{{ - 33} \over 2},{{33} \over 2}} \right\rangle $$ or $$\left\langle {1, - {1 \over 2},{1 \over 2}} \right\rangle $$

P_{2} passes through (0, 1, 2)

$$ \Rightarrow 8 - 7\lambda  + 26 + 2\lambda  - (29 + 20\lambda ) = 0$$

$$ \Rightarrow 5 - 25\lambda  = 0$$

$$ \Rightarrow \lambda  = {1 \over 5}$$

d.r, s of normal to P_{2}

$$\left\langle {{{33} \over 5},{{33} \over 5},{{66} \over 5}} \right\rangle $$ or $$\left\langle {1,1,2} \right\rangle $$

Angle between normals

$$ = {{\left( {\widehat i - {1 \over 2}\widehat j + {1 \over 2}\widehat k} \right).\,\left( {\widehat i + \widehat j + 2\widehat k} \right)} \over {{{\sqrt 3 } \over 2}\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\sqrt 6 }}$$

$$\cos \theta  = {{1 - {1 \over 2} + 1} \over 3} = {1 \over 2}$$

$$\theta  = {\pi  \over 3}$$

</details>

---

### Q207. (JEE MAIN 2022 · medium)

Let the plane $$P:\overrightarrow r \,.\,\overrightarrow a  = d$$ contain the line of intersection of two planes $$\overrightarrow r \,.\,\left( {\widehat i + 3\widehat j - \widehat k} \right) = 6$$ and $$\overrightarrow r \,.\,\left( { - 6\widehat i + 5\widehat j - \widehat k} \right) = 7$$. If the plane P passes through the point $$\left( {2,3,{1 \over 2}} \right)$$, then the value of $${{|13\overrightarrow a {|^2}} \over {{d^2}}}$$ is equal to :

A. 90
B. 93
C. 95
D. 97

**Answer:** B

<details><summary>Solution</summary>

$${P_1}:x + 3y - z = 6$$

$${P_2}: - 6x + 5y - z = 7$$

Family of planes passing through line of intersection of P_{1} and P_{2} is given by $$x(1 - 6\lambda ) + y(3 + 5\lambda ) + z( - 1 - \lambda ) - (6 + 7\lambda ) = 0$$

It passes through $$\left( {2,3,{1 \over 2}} \right)$$

So, $$2(1 - 6\lambda ) + 3(3 + 5\lambda ) + {1 \over 2}( - 1 - \lambda ) - (6 + 7\lambda ) = 0$$

$$ \Rightarrow 2 - 12\lambda  + 9 + 15\lambda  - {1 \over 2} - {\lambda  \over 2} - 6 - 7\lambda  = 0$$

$$ \Rightarrow {9 \over 2} - {{9\lambda } \over 2} = 0 \Rightarrow \lambda  = 1$$

Required plane is

$$ - 5x + 8y - 2z - 13 = 0$$

Or $$\overrightarrow r .\,( - 5\widehat i + 8\widehat j - 2\widehat k) = 13$$

$${{|13\overrightarrow a {|^2}} \over {|d{|^2}}} = {{{{13}^2}} \over {{{(13)}^2}}}.\,|\overrightarrow a {|^2} = 93$$

</details>

---

### Q208. (JEE MAIN 2022 · medium)

Let the foot of the perpendicular from the point (1, 2, 4) on the line $${{x + 2} \over 4} = {{y - 1} \over 2} = {{z + 1} \over 3}$$ be P. Then the distance of P from the plane $$3x + 4y + 12z + 23 = 0$$ is :

A. 5
B. $${{50} \over {13}}$$
C. 4
D. $${{63} \over {13}}$$

**Answer:** A

<details><summary>Solution</summary>

$$L:{{x + 2} \over 4} = {{y - 1} \over 2} = {{z + 1} \over 3} = t$$

Let P = (4t $$-$$ 2, 2t + 1, 3t $$-$$ 1)

$$\because$$ P is the foot of perpendicular of (1, 2, 4)

$$\therefore$$ $$4(4t - 3) + 2(2t - 1) + 3(3t - 5) = 0$$

$$ \Rightarrow 29t = 29 \Rightarrow t = 1$$

$$\therefore$$ P = (2, 3, 2)

Now, distance of P from the plane

$$3x + 4y + 12z + 23 = 0$$, is

$$\left| {{{6 + 12 + 24 + 23} \over {\sqrt {9 + 16 + 144} }}} \right| = {{65} \over {13}} = 5$$

</details>

---

### Q209. (JEE MAIN 2022 · medium)

The shortest distance between the lines 

$${{x - 3} \over 2} = {{y - 2} \over 3} = {{z - 1} \over { - 1}}$$ and $${{x + 3} \over 2} = {{y - 6} \over 1} = {{z - 5} \over 3}$$, is :

A. $${{18} \over {\sqrt 5 }}$$
B. $${{22} \over {3\sqrt 5 }}$$
C. $${{46} \over {3\sqrt 5 }}$$
D. $$6\sqrt 3 $$

**Answer:** A

<details><summary>Solution</summary>

$${L_1}:{{x - 3} \over 2} = {{y - 2} \over 3} = {{z - 1} \over { - 1}}$$

$${L_2}:{{x + 3} \over 2} = {{y - 6} \over 1} = {{z - 5} \over 3}$$

Now, $$\overrightarrow p  \times \overrightarrow q  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   2 & 3 & { - 1}  \cr 
   2 & 1 & 3  \cr 

 } } \right| = 10\widehat i - 8\widehat j - 4\widehat k$$

and $${\overrightarrow a _2} - {\overrightarrow a _1} = 6\widehat i - 4\widehat j - 4\widehat k$$

$$\therefore$$ $$S.D. = \left| {{{60 + 32 + 16} \over {\sqrt {100 + 64 + 16} }}} \right| = {{108} \over {\sqrt {180} }} = {{18} \over {\sqrt 5 }}$$

</details>

---

### Q210. (JEE MAIN 2022 · medium)

If two straight lines whose direction cosines are given by the relations $$l + m - n = 0$$, $$3{l^2} + {m^2} + cnl = 0$$ are parallel, then the positive value of c is :

A. 6
B. 4
C. 3
D. 2

**Answer:** A

<details><summary>Solution</summary>

Given that the direction cosines satisfy $l + m - n = 0$, we find that $n = l + m$.

The other equation is $3l^2 + m^2 + cnl = 0$, and substituting $n = l + m$ gives $3l^2 + m^2 + cl(l + m) = 0$.

This simplifies to $(3 + c)l^2 + clm + m^2 = 0$.

As the lines are parallel, they share the same direction ratios, so we can express $l$ in terms of $m$, say $l = km$. Substituting this into our equation gives $(3 + c)(km)^2 + ckm^2 + m^2 = 0$.

This simplifies to $m^2[k^2(3 + c) + kc + 1] = 0$.

Since $m \neq 0$, we must have $k^2(3 + c) + kc + 1 = 0$. Here, we consider the ratio $k = \frac{l}{m}$ to be constant, since the lines are parallel. The equation then becomes a quadratic equation in $k$.

As the lines are parallel, the discriminant of the quadratic equation must be equal to zero for the equation to have equal roots. Hence, the discriminant $D = (c^2 - 4(3 + c)) = 0$.

Solving this quadratic equation gives $c^2 - 4c - 12 = 0$. 

Factoring this equation gives $(c - 6)(c + 2) = 0$.

Solving for $c$ gives $c = 6, -2$. 

However, we are looking for the positive value of $c$, so $c = 6$.

Therefore, the correct answer is 6

</details>

---

### Q211. (JEE MAIN 2022 · medium)

If the plane $$2x + y - 5z = 0$$ is rotated about its line of intersection with the plane $$3x - y + 4z - 7 = 0$$ by an angle of $${\pi  \over 2}$$, then the plane after the rotation passes through the point :

A. (2, $$-$$2, 0)
B. ($$-$$2, 2, 0)
C. (1, 0, 2)
D. ($$-$$1, 0, $$-$$2)

**Answer:** C

<details><summary>Solution</summary>

$${P_1}:2x + y - 52 = 0$$, $${P_2}:3x - y + 4z - 7 = 0$$

Family of planes P_{1} and P_{2}

$$P:{P_1} + \lambda {P_2}$$

$$\therefore$$ $$P:(2 + 3\lambda )x + (1 - \lambda )y + ( - 5 + 4\lambda )z - 7\lambda  = 0$$

$$\because$$ $$P \bot {P_1}$$

$$\therefore$$ $$4 + 6\lambda  + 1 - \lambda  + 25 - 20\lambda  = 0$$

$$\lambda  = 2$$

$$\therefore$$ $$P:8x - y + 32 - 14 = 0$$

It passes through the point (1, 0, 2)

</details>

---

### Q212. (JEE MAIN 2022 · medium)

If the lines $$\overrightarrow r  = \left( {\widehat i - \widehat j + \widehat k} \right) + \lambda \left( {3\widehat j - \widehat k} \right)$$ and $$\overrightarrow r  = \left( {\alpha \widehat i - \widehat j} \right) + \mu \left( {2\widehat i - 3\widehat k} \right)$$ are co-planar, then the distance of the plane containing these two lines from the point ($$\alpha$$, 0, 0) is :

A. $${2 \over 9}$$
B. $${2 \over 11}$$
C. $${4 \over 11}$$
D. 2

**Answer:** B

<details><summary>Solution</summary>

$$\because$$ Both lines are coplanar, so

$$\left| {\matrix{
   {\alpha  - 1} & 0 & { - 1}  \cr 
   0 & 3 & { - 1}  \cr 
   2 & 0 & { - 3}  \cr 

 } } \right| = 0$$

$$ \Rightarrow \alpha  = {5 \over 3}$$

Equation of plane containing both lines

$$\left| {\matrix{
   {x - 1} & {y + 1} & {z - 1}  \cr 
   0 & 3 & { - 1}  \cr 
   2 & 0 & { - 3}  \cr 

 } } \right| = 0$$

$$ \Rightarrow 9x + 2y + 6z = 13$$

So, distance of $$\left( {{5 \over 3},0,0} \right)$$ from this plane

$$ = {2 \over {\sqrt {81 + 4 + 36} }} = {2 \over {11}}$$

</details>

---

### Q213. (JEE MAIN 2022 · medium)

Let $$\overrightarrow a  = \widehat i + \widehat j + 2\widehat k$$, $$\overrightarrow b  = 2\widehat i - 3\widehat j + \widehat k$$ and $$\overrightarrow c  = \widehat i - \widehat j + \widehat k$$ be three given vectors. Let $$\overrightarrow v $$ be a vector in the plane of $$\overrightarrow a $$ and $$\overrightarrow b $$ whose projection on $$\overrightarrow c $$ is $${2 \over {\sqrt 3 }}$$. If $$\overrightarrow v \,.\,\widehat j = 7$$, then $$\overrightarrow v \,.\,\left( {\widehat i + \widehat k} \right)$$ is equal to :

A. 6
B. 7
C. 8
D. 9

**Answer:** D

<details><summary>Solution</summary>

Let $$\overrightarrow v  = {\lambda _1}\overrightarrow a  + {\lambda _2}\overrightarrow b $$, where $${\lambda _1},\,{\lambda _2} \in R$$.

$$ = ({\lambda _1} + 2{\lambda _2})\widehat i + ({\lambda _1} - 3{\lambda _2})\widehat j + (2{\lambda _1} + {\lambda _2})\widehat k$$

$$\because$$ Projection of $$\overrightarrow v $$ on $$\overrightarrow c $$ is $${2 \over {\sqrt 3 }}$$

$$\therefore$$ $${{{\lambda _1} + 2{\lambda _2} - {\lambda _1} + 3{\lambda _2} + 2{\lambda _1} + {\lambda _2}} \over {\sqrt 3 }} = {2 \over {\sqrt 3 }}$$

$$\therefore$$ $${\lambda _1} + 3{\lambda _2} = 1$$ ..... (i)

and $$\overrightarrow v \,.\,\widehat j = 7 \Rightarrow {\lambda _1} - 3{\lambda _2} = 7$$ ... (ii)

from equation (i) and (ii)

$${\lambda _1} = 4$$, $${\lambda _2} =  - 1$$

$$\therefore$$ $$\overrightarrow v  = 2\widehat i + 7\widehat j + 7\widehat k$$

$$\therefore$$ $$\overrightarrow v \,.\,(\widehat i + \widehat k) = 2 + 7$$

$$ = 9$$

</details>

---

### Q214. (JEE MAIN 2022 · medium)

If the two lines $${l_1}:{{x - 2} \over 3} = {{y + 1} \over {-2}},\,z = 2$$ and $${l_2}:{{x - 1} \over 1} = {{2y + 3} \over \alpha } = {{z + 5} \over 2}$$ are perpendicular, then an angle between the lines l_{2} and $${l_3}:{{1 - x} \over 3} = {{2y - 1} \over { - 4}} = {z \over 4}$$ is :

A. $${\cos ^{ - 1}}\left( {{{29} \over 4}} \right)$$
B. $${\sec ^{ - 1}}\left( {{{29} \over 4}} \right)$$
C. $${\cos ^{ - 1}}\left( {{2 \over {29}}} \right)$$
D. $${\cos ^{ - 1}}\left( {{2 \over {\sqrt {29} }}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$\because$$ L_{1} and L_{2} are perpendicular, so

$$3 \times 1 + ( - 2)\left( {{\alpha  \over 2}} \right) + 0 \times 2 = 0$$

$$ \Rightarrow \alpha  = 3$$

Now angle between l_{2} and l_{3},

$$\cos \theta  = {{1( - 3) + {\alpha  \over 2}( - 2) + 2(4)} \over {\sqrt {1 + {{{\alpha ^2}} \over 4} + } 4\sqrt {9 + 4 + 16} }}$$

$$ \Rightarrow \cos \theta  = {2 \over {{{29} \over 2}}} \Rightarrow \theta  = {\cos ^{ - 1}}\left( {{4 \over {29}}} \right) = {\sec ^{ - 1}}\left( {{{29} \over 4}} \right)$$

</details>

---

### Q215. (JEE MAIN 2022 · hard)

Let the plane 2x + 3y + z + 20 = 0 be rotated through a right angle about its line of intersection with the plane x $$-$$ 3y + 5z = 8. If the mirror image of the point $$\left( {2, - {1 \over 2},2} \right)$$ in the rotated plane is B(a, b, c), then :

A. $${a \over 8} = {b \over 5} = {c \over { - 4}}$$
B. $${a \over 4} = {b \over 5} = {c \over { - 2}}$$
C. $${a \over 8} = {b \over { - 5}} = {c \over 4}$$
D. $${a \over 4} = {b \over 5} = {c \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

Consider the equation of plane,

$$P:(2x + 3y + z + 20) + \lambda (x - 3y + 5z - 8) = 0$$

$$P:(2 + \lambda )x + 3(3 - 3\lambda )y + 1(1 + 5\lambda )z + (20 - 8\lambda ) = 0$$

$$\because$$ Plane P is perpendicular to $$2x + 3y + z + 20 = 0$$

So, $$4 + 2\lambda  + 9 - 9\lambda  + 1 + 5\lambda  = 0$$

$$ \Rightarrow \lambda  = 7$$

$$P:9x - 18y + 36z - 36 = 0$$

or $$P:x - 2y + 4z = 4$$

If image of $$\left( {2, - {1 \over 2},2} \right)$$ in plane P is (a, b, c) then

$${{a - 2} \over 1} = {{b + {1 \over 2}} \over { - 2}} = {{c - 2} \over 4}$$

and $$\left( {{{a + 2} \over 2}} \right) - 2\left( {{{b - {1 \over 2}} \over 2}} \right) + 4\left( {{{c + 2} \over 2}} \right) = 4$$

Clearly $$a = {4 \over 3}$$, $$b = {5 \over 6}$$ and $$c =  - {2 \over 3}$$

So, $$a:b:c = 8:5: - 4$$

</details>

---

### Q216. (JEE MAIN 2022 · medium)

Let p be the plane passing through the intersection of the planes $$\overrightarrow r \,.\,\left( {\widehat i + 3\widehat j - \widehat k} \right) = 5$$ and $$\overrightarrow r \,.\,\left( {2\widehat i - \widehat j + \widehat k} \right) = 3$$, and the point (2, 1, $$-$$2). Let the position vectors of the points X and Y be $$\widehat i - 2\widehat j + 4\widehat k$$ and $$5\widehat i - \widehat j + 2\widehat k$$ respectively. Then the points :

A. X and X + Y are on the same side of P
B. Y and Y $$-$$ X are on the opposite sides of P
C. X and Y are on the opposite sides of P
D. X + Y and X $$-$$ Y are on the same side of P

**Answer:** C

<details><summary>Solution</summary>

Let the equation of required plane

$$\pi :(x + 3y - z - 5) + \lambda (2x - y + z - 3) = 0$$

$$\because$$ (2, 1, $$-$$2) lies on it so, $$2 + \lambda ( - 2) = 0$$

$$ \Rightarrow \lambda  = 1$$

Hence, $$\pi :3x + 2y - 8 = 0$$

$$\because$$ $${\pi _x} =  - 9$$, $${\pi _y} = 5$$, $${\pi _{x + y}} = 4$$

$${\pi _{x - y}} =  - 22$$ and $${\pi _{y - x}} = 6$$

Clearly X and Y are on opposite sides of plane $$\pi$$

</details>

---

### Q217. (JEE MAIN 2022 · medium)

Let Q be the mirror image of the point P(1, 0, 1) with respect to the plane S : x + y + z = 5. If a line L passing through (1, $$-$$1, $$-$$1), parallel to the line PQ meets the plane S at R, then QR^{2} is equal to :

A. 2
B. 5
C. 7
D. 11

**Answer:** B

<details><summary>Solution</summary>

As L is parallel to PQ d.r.s of S is 

$$\therefore$$ $$L \equiv {{x - 1} \over 1} = {{y + 1} \over 1} = {{z + 1} \over 1}$$

Point of intersection of L and S be $$\lambda$$

$$ \Rightarrow (\lambda  + 1) + (\lambda  - 1) + (\lambda  - 1) = S$$

$$ \Rightarrow \lambda  = 2$$

$$\therefore$$ $$R \equiv (3,1,1)$$

Let $$Q(\alpha ,\beta ,\gamma )$$

$$ \Rightarrow {{\alpha  - 1} \over 1} = {\beta  \over 1} = {{\gamma  - 1} \over 1} = {{ - 2( - 3)} \over 3}$$

$$ \Rightarrow \alpha  = 3,\,\beta  = 2,\,\gamma  = 3$$

$$ \Rightarrow Q \equiv (3,2,3)$$

$${(QR)^2} = {0^2} + {(1)^2} + {(2)^2} = 5$$

</details>

---

### Q218. (JEE MAIN 2022 · medium)

If the shortest distance between the lines $${{x - 1} \over 2} = {{y - 2} \over 3} = {{z - 3} \over \lambda }$$ and $${{x - 2} \over 1} = {{y - 4} \over 4} = {{z - 5} \over 5}$$ is $${1 \over {\sqrt 3 }}$$, then the sum of all possible value of $$\lambda$$ is :

A. 16
B. 6
C. 12
D. 15

**Answer:** A

<details><summary>Solution</summary>

Let $${\overrightarrow a _1} = \widehat i + 2\widehat j + 3\widehat k$$

$${\overrightarrow a _2} = 2\widehat i + 4\widehat j + 5\widehat k$$

$$\overrightarrow p  = 2\widehat i + 3\widehat j + \lambda \widehat k,\,\overrightarrow q  = \widehat i + 4\widehat j + 5\widehat k$$

$$\therefore$$ $$\overrightarrow p  \times \overrightarrow q  = (15 - 4\lambda )\widehat i - (10 - \lambda )\widehat j + 5\widehat k$$

$${\overrightarrow a _2} - {\overrightarrow a _1} = \widehat i + 2\widehat j + 2\widehat k$$

$$\therefore$$ Shortest distance

$$ = \left| {{{(15 - 4\lambda ) - 2(10 - \lambda ) + 10} \over {\sqrt {{{(15 - 4\lambda )}^2} + {{(10 - \lambda )}^2} + 25} }}} \right| = {1 \over {\sqrt 3 }}$$

$$ \Rightarrow 3{(5 - 2\lambda )^2} = {(15 - 4\lambda )^2} + {(10 - \lambda )^2} + 25$$

$$ \Rightarrow 5{\lambda ^2} - 80\lambda  + 275 = 0$$

$$\therefore$$ Sum of values of $$\lambda  = {{80} \over 5} = 16$$

</details>

---

### Q219. (JEE MAIN 2022 · medium)

Let the points on the plane P be equidistant from the points ($$-$$4, 2, 1) and (2, $$-$$2, 3). Then the acute angle between the plane P and the plane 2x + y + 3z = 1 is :

A. $${\pi  \over 6}$$
B. $${\pi  \over 4}$$
C. $${\pi  \over 3}$$
D. $${5\pi  \over 12}$$

**Answer:** C

<details><summary>Solution</summary>

Let P(x, y, z) be any point on plane P_{1}

Then $${(x + 4)^2} + {(y - 2)^2} + {(z - 1)^2} = {(x - 2)^2} + {(y + 2)^2} + {(z - 3)^2}$$

$$ \Rightarrow 12x - 8y + 4z + 4 = 0$$

$$ \Rightarrow 3x - 2y + z + 1 = 0$$

And $${P_2}:2x + y + 3z = 0$$

$$\therefore$$ angle between P_{1} and P_{2}

$$\cos \theta =\left| {{{6 - 2 + 3} \over {14}}} \right| \Rightarrow \theta  = {\pi  \over 3}$$

</details>

---

### Q220. (JEE MAIN 2022 · medium)

Let a line with direction ratios $$a,-4 a,-7$$ be perpendicular to the lines with direction ratios $$3,-1,2 b$$ and $$b, a,-2$$. If the point of intersection of the line $$\frac{x+1}{a^{2}+b^{2}}=\frac{y-2}{a^{2}-b^{2}}=\frac{z}{1}$$ and the plane $$x-y+z=0$$ is $$(\alpha, \beta, \gamma)$$, then $$\alpha+\beta+\gamma$$ is equal to _________.


**Answer:** 10

<details><summary>Solution</summary>

Given $$a\,.\,3 + ( - 4a)( - 1) + ( - 7)2b = 0$$ ...... (1)

and $$ab - 4{a^2} + 14 = 0$$ ....... (2)

$$ \Rightarrow {a^2} = 4$$ and $${b^2} = 1$$

$$\therefore$$ $$L \equiv {{x + 1} \over 5} = {{y - 2} \over 3} = {z \over 1} = \lambda $$ (say)

$$\Rightarrow$$ General point on line is $$(5\lambda  - 1,\,3\lambda  + 2,\,\lambda )$$ for finding point of intersection with $$x - y + z = 0$$ we get $$(5\lambda  - 1) - (3\lambda  + 2) + (\lambda ) = 0$$

$$ \Rightarrow 3\lambda  - 3 = 0 \Rightarrow \lambda  = 1$$

$$\therefore$$ Point at intersection $$(4,\,5,\,1)$$

$$\therefore$$ $$\alpha  + \beta  + \gamma  = 4 + 5 + 1 = 10$$

</details>

---

### Q221. (JEE MAIN 2022 · medium)

Let $$\mathrm{P}(-2,-1,1)$$ and $$\mathrm{Q}\left(\frac{56}{17}, \frac{43}{17}, \frac{111}{17}\right)$$ be the vertices of the rhombus PRQS. If the direction ratios of the diagonal RS are $$\alpha,-1, \beta$$, where both $$\alpha$$ and $$\beta$$ are integers of minimum absolute values, then $$\alpha^{2}+\beta^{2}$$ is equal to ____________.


**Answer:** 450

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7rb45xm/29b2975e-d397-4ba9-941a-4cc0bd7b15f1/c362a6a0-2e7f-11ed-8702-156c00ced081/file-1l7rb45xn.png)

d.r's of $$RS =  < \alpha , - 1,\beta  > $$

d.r's of $$PQ =  < {{90} \over {17}},{{60} \over {17}},{{94} \over {17}} > \, = \, < 45,30,47 > $$

as PQ and RS are diagonals of rhombus

$$\alpha (45) + 30( - 1) + 47(\beta ) = 0$$

$$ \Rightarrow 45\alpha  + 47\beta  = 30$$

i.e., $$\alpha  = {{30 - 47\beta } \over {45}}$$

for minimum integral value $$\alpha  =  - 15$$ and $$\beta  = 15$$

$$ \Rightarrow {\alpha ^2} + {\beta ^2} = 450$$.

</details>

---

### Q222. (JEE MAIN 2022 · medium)

Let the line $$\frac{x-3}{7}=\frac{y-2}{-1}=\frac{z-3}{-4}$$ intersect the plane containing the lines $$\frac{x-4}{1}=\frac{y+1}{-2}=\frac{z}{1}$$ and $$4 a x-y+5 z-7 a=0=2 x-5 y-z-3, a \in \mathbb{R}$$ at the point $$P(\alpha, \beta, \gamma)$$. Then the value of $$\alpha+\beta+\gamma$$ equals _____________.


**Answer:** 12

<details><summary>Solution</summary>

Equation of plane containing the line $$4ax - y + 5z - 7a = 0 = 2x - 5y - z - 3$$ can be written as

$$4ax - y + 5z - 7a + \lambda (2x - 5y - z - 3) = 0$$

$$(4a + 2\lambda )x - (1 + 5\lambda )y + (5 - \lambda )z - (7z + 3\lambda ) = 0$$

Which is coplanar with the line

$${{x - 4} \over 1} = {{y + 1} \over { - 2}} = {z \over 1}$$

$$4(4a + 2\lambda ) + (1 + 5\lambda ) - (7a + 3\lambda ) = 0$$

$$9a + 10\lambda  + 1 = 0$$ ..... (1)

$$(4a + 2\lambda )1 + (1 + 5\lambda )2 + 5 - \lambda  = 0$$

$$4a + 11\lambda  + 7 = 0$$ ...... (2)

$$a = 1,\,\lambda  =  - 1$$

Equation of plane is $$x + 2y + 3z - 2 = 0$$

Intersection with the line

$${{x - 3} \over 7} = {{y - 2} \over { - 1}} = {{z - 3} \over { - 4}}$$

$$(7t + 3) + 2( - t + 2) + 3( - 4t + 3) - 2 = 0$$

$$ - 7t + 14 = 0$$

$$t = 2$$

So, the required point is $$(17,0, - 5)$$

$$\alpha  + \beta  + \gamma  = 12$$

</details>

---

### Q223. (JEE MAIN 2022 · medium)

The largest value of $$a$$, for which the perpendicular distance of the plane containing the lines $$
\vec{r}=(\hat{i}+\hat{j})+\lambda(\hat{i}+a \hat{j}-\hat{k})$$ and $$\vec{r}=(\hat{i}+\hat{j})+\mu(-\hat{i}+\hat{j}-a \hat{k})$$ from the point $$(2,1,4)$$ is $$\sqrt{3}$$, is _________.


**Answer:** 2

<details><summary>Solution</summary>

Normal to plane $$ = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & a & { - 1}  \cr 
   { - 1} & 1 & { - a}  \cr 

 } } \right|$$

$$ = \widehat i(1 - {a^2}) - \widehat j( - a - 1) + \widehat k(1 + a)$$

$$ = (1 - a)\widehat i + \widehat j + \widehat k$$

$$\therefore$$ Plane $$(1 - a)(x - 1) + (y - 1) + z = 0$$

Distance from (2, 1, 4) is $$\sqrt 3 $$ i.e.

$$ \Rightarrow \left| {{{(1 - a) + 0 + 4} \over {\sqrt {{{(1 - a)}^2} + 1 + 1} }}} \right| = \sqrt 3 $$

$$ \Rightarrow 25 + {a^2} - 10a = 3{a^2} - 6a + 9$$

$$ \Rightarrow 2{a^2} + 4a - 16 = 0$$

$$ \Rightarrow {a^2} + 2a - 8 = 0$$

$$a = 2$$ or $$ - 4$$

$$\therefore$$ $${a_{\max }} = 2$$

</details>

---

### Q224. (JEE MAIN 2022 · medium)

The plane passing through the line $$L: l x-y+3(1-l) z=1, x+2 y-z=2$$ and perpendicular to the plane $$3 x+2 y+z=6$$ is $$3 x-8 y+7 z=4$$. If $$\theta$$ is the acute angle  between the line $$L$$ and the $$y$$-axis, then $$415 \cos ^{2} \theta$$ is equal to _____________.


**Answer:** 125

<details><summary>Solution</summary>

$$L:lx - y + 3(1 - l)z = 1$$, $$x + 2y - z = 2$$ and plane containing the line $$p:3x - 8y + 7z = 4$$

Let $$\overrightarrow n $$ be the vector parallel to L.

then $$\overrightarrow n  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   l & { - 1} & {3(1 - l)}  \cr 
   1 & 2 & { - 1}  \cr 

 } } \right|$$

$$ = (6l - 5)\widehat i + (3 - 2l)\widehat j + (2l + 1)\widehat k$$

$$\because$$ R containing L

$$3(6l - 5) - 8(3 - 2l) + 7(2l + 1) = 0$$

$$18l + 16l + 14l - 15 - 24 + 7 = 0$$

$$\therefore$$ $$l = {{32} \over {48}} = {2 \over 3}$$

Let $$\theta$$ be the acute angle between L and y-axis

$$\therefore$$ $$\cos \theta  = {{{5 \over 3}} \over {\sqrt {1 + {{25} \over 9} + {{49} \over 9}} }} = {5 \over {\sqrt {83} }}$$

$$\therefore$$ $$415{\cos ^2}\theta  = 125$$

</details>

---

### Q225. (JEE MAIN 2022 · medium)

Let $$\mathrm{Q}$$ and $$\mathrm{R}$$ be two points on the line $$\frac{x+1}{2}=\frac{y+2}{3}=\frac{z-1}{2}$$ at a distance $$\sqrt{26}$$ from the point $$P(4,2,7)$$. Then the square of the area of the triangle $$P Q R$$ is ___________.


**Answer:** 153

<details><summary>Solution</summary>

$$L:{{x + 1} \over 2} = {{y + 2} \over 3} = {{2 - 1} \over 2}$$

 ![](https://app-content.cdn.examgoal.net/image/1l7nc1t7n/ab3c067b-907d-4d61-90d4-40c5dd219f33/4878de40-2c50-11ed-9dc0-a1792fcc650d/file-1l7nc1t7o.png) 

Let $$T(2t - 1,\,3t - 2,\,2t + 1)$$

$$\because$$ $$PT\,{ \bot ^r}\,QR$$

$$\therefore$$ $$2(2t - 5) + 3(3t - 4) + 2(2t - 6) = 0$$

$$17t = 34$$

$$\therefore$$ $$t = 2$$

So $$T(3,4,5)$$

$$\therefore$$ $$PT = \sqrt {1 + 4 + 4}  = 3$$

$$\therefore$$ $$QT = \sqrt {26 - 9}  = \sqrt {17} $$

$$\therefore$$ Area of $$\Delta PQR = {1 \over 2} \times 2\sqrt {17}  \times 3 = 3\sqrt {17} $$

$$\therefore$$ Square of $$ar(\Delta PQR) = 153$$.

</details>

---

### Q226. (JEE MAIN 2022 · hard)

The line of shortest distance between the lines $$\frac{x-2}{0}=\frac{y-1}{1}=\frac{z}{1}$$ and $$\frac{x-3}{2}=\frac{y-5}{2}=\frac{z-1}{1}$$ makes an angle of $$\cos ^{-1}\left(\sqrt{\frac{2}{27}}\right)$$ with the plane $$\mathrm{P}: \mathrm{a} x-y-z=0$$, $$(a>0)$$. If the image of the point $$(1,1,-5)$$ in the plane $$P$$ is $$(\alpha, \beta, \gamma)$$, then $$\alpha+\beta-\gamma$$ is equal to _________________.


**Answer:** 3

<details><summary>Solution</summary>

DR's of line of shortest distance

$$
\left|\begin{array}{lll}
\hat{\mathrm{i}} & \hat{\mathrm{j}} & \hat{\mathrm{k}} \\
0 & 1 & 1 \\
2 & 2 & 1
\end{array}\right|=-\hat{\mathrm{i}}+2 \hat{\mathrm{j}}-2 \hat{\mathrm{k}}
$$

angle between line and plane is $\cos ^{-1} \sqrt{\frac{2}{27}}=\alpha$

$$
\cos \alpha=\sqrt{\frac{2}{27}}, \sin \alpha=\frac{5}{3 \sqrt{3}}
$$

DR's normal to plane $(1,-1,-1)$

$$
\sin \alpha=\left|\frac{-a-2+2}{\sqrt{4+4+1} \sqrt{a^2+1+1}}\right|=\frac{5}{3 \sqrt{3}}
$$

$\sqrt{3}|a|=5 \sqrt{a^2+2}$

$$
3 a^2=25 a^2+50
$$

No value of (a)

</details>

---

### Q227. (JEE MAIN 2022 · medium)

Consider a triangle ABC whose vertices are A(0, $$\alpha$$, $$\alpha$$), B($$\alpha$$, 0, $$\alpha$$) and C($$\alpha$$, $$\alpha$$, 0), $$\alpha$$ > 0. Let D be a point moving on the line x + z $$-$$ 3 = 0 = y and G be the centroid of $$\Delta$$ABC. If the minimum length of GD is $$\sqrt {{{57} \over 2}} $$, then $$\alpha$$ is equal to ____________.


**Answer:** 6

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l6dmv11z/765801b8-1a82-4486-8b88-3108e93f1dbd/8269d270-132e-11ed-941a-4dd6502f33e3/file-1l6dmv120.png)

Given, G is the centroid of $$\Delta$$ABC

$$\therefore$$ $$G = \left( {{{0 + \alpha  + \alpha } \over 3},\,{{\alpha  + 0 + \alpha } \over 3},\,{{\alpha  + \alpha  + 0} \over 3}} \right)$$

$$ = \left( {{{2\alpha } \over 3},\,{{2\alpha } \over 3},\,{{2\alpha } \over 3}} \right)$$

Also given, D is a point moving on the line $$x + z - 3 = 0 = y$$

Let $$D = (h,\,0,\,k)$$

$$x + z - 3 = 0 \Rightarrow h + k - 3 = 0 \Rightarrow h = 3 - k$$

$$\therefore$$ $$D = (3 - k,\,0,\,k)$$

Now, length of $$GD = d$$

$$ = \sqrt {{{\left( {{{2\alpha } \over 3} - 3 + k} \right)}^2} + {{\left( {{{2\alpha } \over 3}} \right)}^2} + {{\left( {{{2\alpha } \over 3} - k} \right)}^2}} $$

$$ \Rightarrow {d^2} = {\left( {{{2\alpha } \over 3} - 3 + k} \right)^2} + {\left( {{{2\alpha } \over 3}} \right)^2} + {\left( {{{2\alpha } \over 3} - k} \right)^2}$$

Differentiating both side with respect to k, we get

$$2dd' = 2\left( {{{2\alpha } \over 3} - 3 + k} \right) + 0 + 2\left( {{{2\alpha } \over 3} - k} \right) \times ( - 1)$$

For maximum or minimum value of k, $$d' = 0$$

$$\therefore$$ $$0 = 2\left( {{{2\alpha } \over 3} - 3 + k} \right) - 2\left( {{{2\alpha } \over 3} - k} \right)$$

$$ \Rightarrow 2\left( {{{2\alpha } \over 3} - 3 + k} \right) = 2\left( {{{2\alpha } \over 3} - k} \right)$$

$$ \Rightarrow  - 3 + k =  - k$$

$$ \Rightarrow k = {3 \over 2}$$

$$\therefore$$ $$G{D^2} = {\left( {{{2\alpha } \over 3} - 3 + {3 \over 2}} \right)^2} + {\left( {{{2\alpha } \over 3}} \right)^2} + {\left( {{{2\alpha } \over 3} - {3 \over 2}} \right)^2} = {{57} \over 2}$$

$$ \Rightarrow {{{{(4\alpha  - 9)}^2}} \over {36}} + {{16{\alpha ^2}} \over {36}} + {{{{(4\alpha  - 9)}^2}} \over {36}} = {{57} \over 2}$$

$$ \Rightarrow {(4\alpha  - 9)^2} + 16{\alpha ^2} + {(4\alpha  - 9)^2} = 57 \times 18$$

$$ \Rightarrow 16{\alpha ^2} - 72\alpha  + 81 + 16{\alpha ^2} + 16{\alpha ^2} - 72\alpha  + 81 = 57 \times 18$$

$$ \Rightarrow 48{\alpha ^2} - 144\alpha  + 162 = 1026$$

$$ \Rightarrow 24{\alpha ^2} - 72\alpha  + 81 - 513 = 0$$

$$ \Rightarrow 24{\alpha ^2} - 72\alpha  - 432 = 0$$

$$ \Rightarrow {\alpha ^2} - 3\alpha  - 18 = 0$$

$$ \Rightarrow {\alpha ^2} - 6\alpha  + 3\alpha  - 18 = 0$$

$$ \Rightarrow \alpha (\alpha  - 6) + 3(\alpha  - 6) = 0$$

$$ \Rightarrow (\alpha  - 6)(\alpha  + 3) = 0$$

$$ \Rightarrow \alpha  = 6,\, - 3$$

Given, $$\alpha  > 0$$

$$\therefore$$ Possible value of $$\alpha  = 6$$.

</details>

---

### Q228. (JEE MAIN 2022 · medium)

Let d be the distance between the foot of perpendiculars of the points P(1, 2, $$-$$1) and Q(2, $$-$$1, 3) on the plane $$-$$x + y + z = 1. Then d^{2} is equal to ___________.


**Answer:** 26

<details><summary>Solution</summary>

Foot of perpendicular from P

$${{x - 1} \over { - 1}} = {{y - 2} \over 1} = {{z + 1} \over 1} = {{ - ( - 1 + 2 - 1 - 1)} \over 3}$$

$$ \Rightarrow p' \equiv \left( {{2 \over 3},{7 \over 3},{{ - 2} \over 3}} \right)$$

and foot of perpendicular from Q

$${{x - 2} \over { - 1}} = {{y + 1} \over 1} = {{z - 3} \over 1} = {{ - ( - 2 - 1 + 3 - 1)} \over 3}$$

$$ \Rightarrow Q' \equiv \left( {{5 \over 3},{{ - 2} \over 3},{{10} \over 3}} \right)$$

$$P'Q' = \sqrt {{{(1)}^2} + {{(3)}^2} + {{(4)}^2}}  = d = \sqrt {26} $$

$$ \Rightarrow {d^2} = 26$$

</details>

---

### Q229. (JEE MAIN 2022 · medium)

Let $${P_1}:\overrightarrow r \,.\,\left( {2\widehat i + \widehat j - 3\widehat k} \right) = 4$$ be a plane. Let P_{2} be another plane which passes through the points (2, $$-$$3, 2), (2, $$-$$2, $$-$$3) and (1, $$-$$4, 2). If the direction ratios of the line of intersection of P_{1} and P_{2} be 16, $$\alpha$$, $$\beta$$, then the value of $$\alpha$$ + $$\beta$$ is equal to ________________.


**Answer:** 28

<details><summary>Solution</summary>

Direction ratio of normal to $${P_1} \equiv   $$

and that of $${P_2} \equiv \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   0 & 1 & { - 5}  \cr 
   { - 1} & { - 2} & 5  \cr 

 } } \right| =  - 5\widehat i - \widehat j( - 5) + \widehat k(1)$$

i.e. $$  $$

d.r's of line of intersection are along vector

$$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   2 & 1 & { - 3}  \cr 
   { - 5} & 5 & 1  \cr 

 } } \right| = \widehat i(16) - \widehat j( - 13) + \widehat k(15)$$

i.e. $$  $$

$$\therefore$$ $$\alpha  + \beta  = 13 + 15 = 28$$

</details>

---

### Q230. (JEE MAIN 2022 · medium)

Let the image of the point P(1, 2, 3) in the line $$L:{{x - 6} \over 3} = {{y - 1} \over 2} = {{z - 2} \over 3}$$ be Q. Let R ($$\alpha$$, $$\beta$$, $$\gamma$$) be a point that divides internally the line segment PQ in the ratio 1 : 3. Then the value of 22 ($$\alpha$$ + $$\beta$$ + $$\gamma$$) is equal to __________.


**Answer:** 125

<details><summary>Solution</summary>

The point dividing PQ in the ratio 1 : 3 will be mid-point of P & foot of perpendicular from P on the line.

$$\therefore$$ Let a point on line be $$\lambda$$

$$ \Rightarrow {{x - 6} \over 3} = {{y - 1} \over 2} = {{z - 2} \over 3} = \lambda $$

$$ \Rightarrow P'(3\lambda  + 6,\,2\lambda  + 1,\,3\lambda  + 2)$$

as P' is foot of perpendicular

$$(3\lambda  + 5)3 + (2\lambda  - 1)2 + (3\lambda  - 1)3 = 0$$

$$ \Rightarrow 22\lambda  + 15 - 2 - 3 = 0$$

$$ \Rightarrow \lambda  = {{ - 5} \over {11}}$$

$$\therefore$$ $$P'\left( {{{51} \over {11}},{1 \over {11}},{7 \over {11}}} \right)$$

Mid-point of $$PP' \equiv \left( {{{{{51} \over {11}} + 1} \over 2},{{{1 \over {11}} + 2} \over 2},{{{7 \over {11}} + 3} \over 2}} \right)$$

$$ \equiv \left( {{{62} \over {22}},{{23} \over {22}},{{40} \over {22}}} \right) \equiv (\alpha ,\beta ,\gamma )$$

$$ \Rightarrow 22(\alpha ,\beta ,\gamma ) = 62 + 23 + 40 = 125$$

</details>

---

### Q231. (JEE MAIN 2022 · medium)

Let the mirror image of the point (a, b, c) with respect to the plane 3x $$-$$ 4y + 12z + 19 = 0 be (a $$-$$ 6, $$\beta$$, $$\gamma$$). If a + b + c = 5, then 7$$\beta$$ $$-$$ 9$$\gamma$$ is equal to ______________.


**Answer:** 137

<details><summary>Solution</summary>

$${{x - a} \over 3} = {{y - b} \over { - 4}} = {{z - c} \over {12}} = {{ - 2(3a - 4b + 12c + 19)} \over {{3^2} + {{( - 4)}^2} + {{12}^2}}}$$

$${{x - a} \over 3} = {{y - b} \over { - 4}} = {{z - c} \over {12}} = {{ - 6a + 8b - 24c - 38} \over {169}}$$

$$(x,y,z) \equiv (a - 6,\,\beta ,\gamma )$$

$${{(a - 6) - a} \over 3} = {{\beta  - b} \over { - 4}} = {{\gamma  - c} \over {12}} = {{ - 6a + 8b - 24c - 38} \over {169}}$$

$${{\beta  - b} \over { - 4}} =  - 2 \Rightarrow \beta  = 8 + b$$

$${{\gamma  - c} \over {12}} =  - 2 \Rightarrow \gamma  =  - 24 + c$$

$${{ - 6a + 8b - 24c - 38} \over {169}} =  - 2$$

$$ \Rightarrow 3a - 4b + 12c = 150$$ ..... (1)

$$a + b + c = 5$$

$$3a + 3b + 3c = 15$$ ...... (2)

Applying (1) - (2)

$$ - 7b + 9c = 135$$

$$7b - 9c =  - 135$$

$$7\beta  - 9\gamma  = 7(8 + b) - 9( - 24 + c)$$

$$ = 56 + 216 + 7b - 9c$$

$$ = 56 + 216 - 135 = 137$$

</details>

---

### Q232. (JEE MAIN 2022 · hard)

Let l_{1} be the line in xy-plane with x and y intercepts $${1 \over 8}$$ and $${1 \over {4\sqrt 2 }}$$ respectively, and l_{2} be the line in zx-plane with x and z intercepts $$ - {1 \over 8}$$ and $$ - {1 \over {6\sqrt 3 }}$$ respectively. If d is the shortest distance between the line l_{1} and l_{2}, then d^{$$-$$2} is equal to _______________.


**Answer:** 51

<details><summary>Solution</summary>

$${{x - {1 \over 8}} \over {{1 \over 8}}} = {y \over { - {1 \over {4\sqrt 2 }}}} = {z \over 0}\,\,\,\,\,\,\,\,\,\,\,\,\,$$ ______L_{1}

or $${{x - {1 \over 8}} \over 1} = {y \over { - \sqrt 2 }} = {z \over 0}$$ ..... (i)

Equation of L_{2}

$${{x + {1 \over 8}} \over { - 6\sqrt 3 }} = {y \over 0} = {z \over 8}$$ ...... (ii)

$$d = \left| {{{(\overrightarrow c  - \overrightarrow a )\,.\,(\overrightarrow b  \times \overrightarrow d )} \over {\left| {\overrightarrow b  \times \overrightarrow d } \right|}}} \right|$$

$$ = {{\left( {{1 \over 4}\widehat i} \right)\,.\,\left( {4\sqrt 2 \widehat i + 4\widehat j + 3\sqrt 6 \widehat k} \right)} \over {\sqrt {{{\left( {4\sqrt 2 } \right)}^2} + {4^2} + {{\left( {3\sqrt 6 } \right)}^2}} }}$$

$$ = {{\sqrt 2 } \over {\sqrt {32 + 16 + 54} }} = {1 \over {\sqrt {51} }}$$

$${d^{ - 2}} = 51$$

</details>

---

### Q233. (JEE MAIN 2022 · medium)

Let the lines

$${L_1}:\overrightarrow r  = \lambda \left( {\widehat i + 2\widehat j + 3\widehat k} \right),\,\lambda  \in R$$

$${L_2}:\overrightarrow r  = \left( {\widehat i + 3\widehat j + \widehat k} \right) + \mu \left( {\widehat i + \widehat j + 5\widehat k} \right);\,\mu  \in R$$,

intersect at the point S. If a plane ax + by $$-$$ z + d = 0 passes through S and is parallel to both the lines L_{1} and L_{2}, then the value of a + b + d is equal to ____________.


**Answer:** 5

<details><summary>Solution</summary>

As plane is parallel to both the lines we have d.r's of normal to the plane as 

$$\left( {from\,\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & 2 & 3  \cr 
   1 & 1 & 5  \cr 

 } } \right| = 7\widehat i - \widehat j(2) + \widehat k( - 1)} \right)$$

Also point of intersection of lines is $$2\widehat i + 4\widehat j + 6\widehat k$$

$$\therefore$$ Equation of plane is

$$7(x - 2) - 2(y - 4) - 1(z - 6) = 0$$

$$ \Rightarrow 7x - 2y - z = 0$$

$$a + b + d = 7 - 2 + 0 = 5$$

</details>

---

### Q234. (JEE MAIN 2022 · medium)

Let a line having direction ratios, 1, $$-$$4, 2 intersect the lines $${{x - 7} \over 3} = {{y - 1} \over { - 1}} = {{z + 2} \over 1}$$ and $${x \over 2} = {{y - 7} \over 3} = {z \over 1}$$ at the points A and B. Then (AB)^{2} is equal to ___________.


**Answer:** 84

<details><summary>Solution</summary>

Let $A(3 \lambda+7,-\lambda+1, \lambda-2)$ and $B(2 \mu, 3 \mu+7, \mu)$ 

So, DR's of $A B \propto 3 \lambda-2 \mu+7,-(\lambda+3 \mu+6), \lambda-\mu$ $-2$

Clearly $\frac{3 \lambda-2 \mu+7}{1}=\frac{\lambda+3 \mu+6}{4}=\frac{\lambda-\mu-2}{2}$

$\Rightarrow 5 \lambda-3 \mu=-16$

And $\lambda-5 \mu=10$

From (i) and (ii) we get $\lambda=-5, \mu=-3$

So, $A$ is $(-8,6,-7)$ and $B$ is $(-6,-2,-3)$

$$
A B=\sqrt{4+64+16} \Rightarrow(A B)^{2}=84
$$

</details>

---

### Q235. (JEE MAIN 2022 · medium)

If the shortest distance between the lines 

$$\overrightarrow r  = \left( { - \widehat i + 3\widehat k} \right) + \lambda \left( {\widehat i - a\widehat j} \right)$$ 

and $$\overrightarrow r  = \left( { - \widehat j + 2\widehat k} \right) + \mu \left( {\widehat i - \widehat j + \widehat k} \right)$$ is $$\sqrt {{2 \over 3}} $$, then the integral value of a is equal to ___________.


**Answer:** 2

<details><summary>Solution</summary>

$\vec{b}_{1} \times \vec{b}_{2}=\left|\begin{array}{ccc}\hat{i} & \hat{j} & \hat{k} \\ 1 & -a & 0 \\ 1 & -1 & 1\end{array}\right|=-a \hat{i}-\hat{j}+(a-1) \hat{k}$ 

$\vec{a}_{1}-\vec{a}_{2}=-\hat{i}+\hat{j}+\hat{k}$

Shortest distance $=\left|\frac{\left(\vec{a}_{1}-\vec{a}_{2}\right) \cdot\left(\vec{b}_{1} \times \vec{b}_{2}\right)}{\left|\vec{b}_{1} \times \vec{b}_{2}\right|}\right|$

$$
\begin{aligned}
&\Rightarrow \quad \sqrt{\frac{2}{3}}=\frac{2(a-1)}{\sqrt{a^{2}+1+(a-1)^{2}}} \\\\
&\Rightarrow 6\left(a^{2}-2 a+1\right)=2 a^{2}-2 a+2 \\\\
&\Rightarrow \quad(a-2)(2 a-1)=0 \Rightarrow a=2 \text { because } a \in z .
\end{aligned}
$$

</details>

---

### Q236. (JEE ADVANCED 2022 · medium)

Let $$P_{1}$$ and $$P_{2}$$ be two planes given by

$$
\begin{aligned}
&P_{1}: 10 x+15 y+12 z-60=0 \\\\
&P_{2}:-2 x+5 y+4 z-20=0
\end{aligned}
$$

Which of the following straight lines can be an edge of some tetrahedron whose two faces lie on $$P_{1}$$ and $$P_{2}$$ ?

A. $$\frac{x-1}{0}=\frac{y-1}{0}=\frac{z-1}{5}$$
B. $$\frac{x-6}{-5}=\frac{y}{2}=\frac{z}{3}$$
C. $$\frac{x}{-2}=\frac{y-4}{5}=\frac{z}{4}$$
D. $$\frac{x}{1}=\frac{y-4}{-2}=\frac{z}{3}$$

**Answer:** A

<details><summary>Solution</summary>

$\mathrm{P}_1$ and $\mathrm{P}_2$ be two planes given by

$$
\begin{aligned}
& P_1: 10 x+15 y+12 z-60=0 \\\\
& P_2:-2 x+5 y+4 z-20=0
\end{aligned}
$$

Now finding line of intersection of both the planes,

Let $z=\lambda$, then

$$
\begin{aligned}
10 x+15 y & =60-12 \lambda .........(1) \\\\
-2 x+5 y & =20-4 \lambda .........(2)
\end{aligned}
$$

Now solving the eq. (1) and (2) we get,

$$
\frac{x}{0}=\frac{y-4}{-4}=\frac{z}{5} \quad(\because \lambda=z)
$$

Now any skew line with the line of intersection of given plane can be edge of tertrahedron.

Now using above concept we will solve all options.

**For option (A)**

$$
\frac{x-1}{0}=\frac{y-1}{0}=\frac{z-1}{5}
$$

Point is $(1,1,5 \lambda+1)$

Now satisfying this point in given plane we have,

$$
\begin{aligned}
& 10 \times 1+15 \times 1+12 \times(5 \lambda+1)-60=0 \\\\
& \Rightarrow 60 \lambda=23 \\\\
& \Rightarrow \lambda=\frac{23}{60}
\end{aligned}
$$

Now we can see line is intersecting the plane $\mathrm{P}_1$, at some point.

Now checking for plane $\left(\mathrm{P}_2\right)$

$$
  \begin{aligned}
& -2 \times 1+5 \times 1  +4(5 \lambda+1)=20 \\\\
& \Rightarrow 20 \lambda =13 \\\\
& \Rightarrow \lambda  =\frac{13}{20}
\end{aligned}
$$

Also intersecting plane $\left(\mathrm{P}_2\right)$

Hence, it can be the edge of tetrahedron.

**For option (B)**

$$
\frac{x-6}{-5}=\frac{y}{2}=\frac{z}{3} \text { point is }(-5 \lambda+6,2 \lambda, 3 \lambda)
$$

this point is sytisfying plane $P_1$

$$
\begin{aligned}
& 10(-5 \lambda+6)+15 \times 2 \lambda+12 \times 3 \lambda=60 \\\\
& \Rightarrow -50 \lambda+60+30 \lambda+36 \lambda=60 \\\\
& \Rightarrow  16 \lambda  =0 \\\\
& \Rightarrow \lambda =0
\end{aligned}
$$

Now checking for plane $\mathrm{P}_2$

$$
\begin{aligned}
& -2(-5 \lambda+6)+5 \times 2 \lambda+4 \times 3 \lambda=20 \\\\
& \Rightarrow  +10 \lambda-12+10 \lambda+12 \lambda=20 \\\\
& \Rightarrow  32 \lambda=32 \\\\
& \Rightarrow  \lambda =1
\end{aligned}
$$

Hence, it can be the edge of tetrahedron.

**For option (C)**

$$
\frac{x}{-2}=\frac{y-4}{5}=\frac{z}{4}
$$

point is $(-2 \lambda, 5 \lambda+4,4 \lambda)$

Similarly checking in plane $\mathrm{P}_1$ we get.

$$
\begin{aligned}
& \lambda \text { for } P_1=0 \\\\
& \lambda \text { for } P_2=0
\end{aligned}
$$

Hence, it can not be the edge of tetrahedron 

**For option (D),**

$$
\frac{x}{1}=\frac{y-4}{-2}=\frac{z}{3}
$$

point $(\lambda,-2 \lambda+4,3 \lambda)$ and for $\lambda=0$ point will be $(0,-4,0)$ which is lying on line of intersection and DR of plane $\mathrm{P}_2$ is $(-2,5,4)$ and DR of line is $(1,-2,3)$

Now line is lying completely on $\mathrm{P}_2$

Hence, it can be the edge of tetrahedron.

</details>

---

### Q237. (JEE ADVANCED 2022 · hard)

Let $$S$$ be the reflection of a point $$Q$$ with respect to the plane given by

$$
\vec{r}=-(t+p) \hat{\imath}+t \hat{\jmath}+(1+p) \hat{k}
$$

where $$t, p$$ are real parameters and $$\hat{\imath}, \hat{\jmath}, \hat{k}$$ are the unit vectors along the three positive coordinate axes. If the position vectors of $$Q$$ and $$S$$ are $$10 \hat{\imath}+15 \hat{\jmath}+20 \hat{k}$$ and $$\alpha \hat{\imath}+\beta \hat{\jmath}+\gamma \hat{k}$$ respectively, then which of the following is/are TRUE ?

A. $$3(\alpha+\beta)=-101$$
B. $$3(\beta+\gamma)=-71$$
C. $$3(\gamma+\alpha)=-86$$
D. $$3(\alpha+\beta+\gamma)=-121$$

**Answer:** A

<details><summary>Solution</summary>

Given : equation of plane

$$
\vec{r}=-(t+p) \hat{i}+t \hat{j}+(1+p) \hat{k}
$$

on rearranging we get,

$$
\vec{r}=k+t+(-\hat{i}+\hat{j})+p(-\hat{i}+\hat{k})
$$

So, equation of plane in standard form is given by

$$
\begin{aligned}
& {[\vec{r}-\hat{k}\,\,\,\,\,\,\,\,-\hat{i}+\hat{j}\,\,\,\,\,\,\,\,-\hat{i}+\hat{k}]=0} \\\\
& \Rightarrow\left[\begin{array}{rrr}
x & y & z-1 \\
-1 & 1 & 0 \\
-1 & 0 & 1
\end{array}\right]=0 \\\\
& \Rightarrow  x+y+z=1 .........(1)
\end{aligned}
$$

Now given co-ordinate of $Q=(10,15,20)$

And Co-ordinates of $S=(\alpha, \beta, \gamma)$

Now using the image formula of point and plane we get,

$$
\begin{aligned}
& \frac{\alpha-10}{1}=\frac{\beta-15}{1}=\frac{\gamma-20}{1}=\frac{-2(10+15+20-1)}{3} \\\\
& \Rightarrow \alpha-10=\beta-15=\gamma-20=\frac{-88}{3} \\\\
& \Rightarrow \alpha=\frac{-58}{3}, \beta=\frac{-43}{3}, \gamma=\frac{-28}{3}
\end{aligned}
$$

Now solving all options.

$$
\begin{aligned}
3(\alpha+\beta) & =-101 \\\\
3(\beta+\gamma) & =-71 \\\\
3(\gamma+\alpha) & =-86 \\\\
3(\alpha+\beta+\gamma) & =-129
\end{aligned}
$$

</details>

---

### Q238. (JEE MAIN 2021 · medium)

Let the acute angle bisector of the two planes x $$-$$ 2y $$-$$ 2z + 1 = 0 and 2x $$-$$ 3y $$-$$ 6z + 1 = 0 be the plane P. Then which of the following points lies on P?

A. $$\left( {3,1, - {1 \over 2}} \right)$$
B. $$\left( { - 2,0, - {1 \over 2}} \right)$$
C. (0, 2, $$-$$4)
D. (4, 0, $$-$$2)

**Answer:** B

<details><summary>Solution</summary>

$${P_1}:x - 2y - 2z + 1 = 0$$

$${P_2}:2x - 3y - 6z + 1 = 0$$

$$\left| {{{x - 2y - 2z + 1} \over {\sqrt {1 + 4 + 4} }}} \right| = \left| {{{2x - 3y - 6z + 1} \over {\sqrt {{2^2} + {3^2} + {6^2}} }}} \right|$$

$${{x - 2y - 2z + 1} \over 3} =  \pm {{2x - 3y - 6z + 1} \over 7}$$

Since $${a_1}{a_2} + {b_1}{b_2} + {c_1}{c_2} = 20 > 0$$

$$\therefore$$ Negative sign will give acute bisector

$$7x - 14y - 14z + 7 =  - [6x - 9y - 18z + 3]$$

$$ \Rightarrow 13x - 23y - 32z + 10 = 0$$

$$\left( { - 2,0, - {1 \over 2}} \right)$$ satisfy it $$\therefore$$ Ans. (b)

</details>

---

### Q239. (JEE MAIN 2021 · medium)

The distance of line $$3y - 2z - 1 = 0 = 3x - z + 4$$ from the point (2, $$-$$1, 6) is :

A. $$\sqrt {26} $$
B. $$2\sqrt 5 $$
C. $$2\sqrt 6 $$
D. $$4\sqrt 2 $$

**Answer:** C

<details><summary>Solution</summary>

$$3y - 2z - 1 = 0 = 3x - z + 4$$

$$3y - 2z - 1 = 0$$

D.R's $$\Rightarrow$$ (0, 3, $$-$$2)

$$3x - z + 4$$ = 0

D.R's $$\Rightarrow$$ (3, $$-$$1, 0)

Let DR's of given line are a, b, c

Now, 3b $$-$$ 2c = 0 & 3a $$-$$ c = 0

$$\therefore$$ 6a = 3b = 2c

a : b : c = 3 : 6 : 9

Any point on line

3K $$-$$ 1, 6K + 1, 9K + 1

Now, 3(3K $$-$$ 1) + 6(6K + 1)1 + 9(9K + 1) = 0

$$\Rightarrow$$ K = $${1 \over 3}$$

Point on line $$\Rightarrow$$ (0, 3, 4)

Given point (2, $$-$$1, 6)

$$\Rightarrow$$ Distance = $$\sqrt {4 + 16 + 4}  = 2\sqrt 6 $$

Option (c)

</details>

---

### Q240. (JEE MAIN 2021 · medium)

The distance of the point ($$-$$1, 2, $$-$$2) from the line of intersection of the planes 2x + 3y + 2z = 0 and x $$-$$ 2y + z = 0 is :

A. $${1 \over {\sqrt 2 }}$$
B. $${5 \over 2}$$
C. $${{\sqrt {42} } \over 2}$$
D. $${{\sqrt {34} } \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

P_{1} : 2x + 3y + 2z = 0

$$\Rightarrow$$ $${\overrightarrow n _1} = 2\widehat i + 3\widehat j + 2\widehat k$$

P_{2} : x $$-$$ 2y + z = 0

$$\Rightarrow$$ $${\overrightarrow n _2} = \widehat i - 2\widehat j + \widehat k$$

Direction vector of line L which is line of intersection of P_{1} & P_{2}

$$\overrightarrow r  = {\overrightarrow n _1} \times {\overrightarrow n _2} = 7\widehat i - 7\widehat k$$

DR's of L are (1, 0, $$-$$1)

$$\Rightarrow$$ Equation of L : $${x \over 1} = {y \over 0} = {z \over { - 1}} = \lambda $$

 ![](https://imagex.cdn.examgoal.net/1kuwq57dt/dc5b10af-0cbb-4373-a399-d44ae7b87edb/a4928a00-301b-11ec-a05e-f9fdf2f1e21a/file-1kuwq57du.jpeg) 

DR's of $$\overrightarrow {PQ} $$ = ($$\lambda$$ + 1, $$-$$2, 2 $$-$$ $$\lambda$$)

$$\because$$ $$\overrightarrow {PQ}  \bot \overrightarrow r $$

$$ \Rightarrow (\lambda  + 1)(1) + ( - 2)(0) + (2 - \lambda )( - 1) = 0$$

$$ \Rightarrow \lambda  = {1 \over 2} \Rightarrow Q\left( {{1 \over 2},0,{{ - 1} \over 2}} \right)$$

$$ \Rightarrow PQ = {{\sqrt {34} } \over 2}$$

</details>

---

### Q241. (JEE MAIN 2021 · medium)

Let the equation of the plane, that passes through the point (1, 4, $$-$$3) and contains the line of intersection of the 
planes 3x $$-$$ 2y + 4z $$-$$ 7 = 0 
and x + 5y $$-$$ 2z + 9 = 0, be 
$$\alpha$$x + $$\beta$$y + $$\gamma$$z + 3 = 0, then $$\alpha$$ + $$\beta$$ + $$\gamma$$ is equal to :

A. $$-$$23
B. $$-$$15
C. 23
D. 15

**Answer:** A

<details><summary>Solution</summary>

3x $$-$$ 2y + 4z $$-$$ 7 + $$\lambda$$(x + 5y $$-$$ 2z + 9) = 0

(3 + $$\lambda$$)x + (5$$\lambda$$ $$-$$ 2)y + (4 $$-$$ 2$$\lambda$$)z + 9$$\lambda$$ $$-$$ 7 = 0

passing through (1, 4, $$-$$3)

$$\Rightarrow$$ 3 + $$\lambda$$ + 20$$\lambda$$ $$-$$ 8 $$-$$ 12 + 6$$\lambda$$ + 9$$\lambda$$ $$-$$ 7 = 0

$$\Rightarrow$$ $$\lambda$$ = $${2 \over 3}$$

$$\Rightarrow$$ equation of plane is

$$-$$11x $$-$$ 4y $$-$$ 8z + 3 = 0

$$\Rightarrow$$ $$\alpha$$ + $$\beta$$ + $$\gamma$$ = $$-$$23

</details>

---

### Q242. (JEE MAIN 2021 · medium)

The angle between the straight lines, whose direction cosines are given by the equations 2l + 2m $$-$$ n = 0 and mn + nl + lm = 0, is :

A. $${\pi  \over 2}$$
B. $$\pi  - {\cos ^{ - 1}}\left( {{4 \over 9}} \right)$$
C. $${\cos ^{ - 1}}\left( {{8 \over 9}} \right)$$
D. $${\pi  \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

n = 2 (l + m)

lm + n(l + m) = 0

lm + 2(l + m)^{2} = 0

2l^{2} + 2m^{2} + 5ml = 0

$$2{\left( {{l \over m}} \right)^2} + 2 + 5\left( {{l \over m}} \right) = 0$$

2t^{2} + 5t + 2 = 0

(t + 2)(2t + 1) = 0

$$ \Rightarrow t =  - 2; - {1 \over 2}$$

(i) $${l \over m} =  - 2$$

$${n \over m} =  - 2$$

($$-$$2m, m, $$-$$2m)

($$-$$2, 1, $$-$$2)

(ii) $${l \over m} =  - {1 \over 2}$$

n = $$-$$2l

(l, $$-$$2l, $$-$$2l)

(1, $$-$$2, $$-$$2)

$$\cos \theta  = {{ - 2 - 2 + 4} \over {\sqrt 9 \sqrt 9 }} = 0 \Rightarrow 0 = {\pi  \over 2}$$

</details>

---

### Q243. (JEE MAIN 2021 · medium)

The equation of the plane passing through the line of intersection of the planes $$\overrightarrow r .\left( {\widehat i + \widehat j + \widehat k} \right) = 1$$ and $$\overrightarrow r .\left( {2\widehat i + 3\widehat j - \widehat k} \right) + 4 = 0$$ and parallel to the x-axis is :

A. $$\overrightarrow r .\left( {\widehat j - 3\widehat k} \right) + 6 = 0$$
B. $$\overrightarrow r .\left( {\widehat i + 3\widehat k} \right) + 6 = 0$$
C. $$\overrightarrow r .\left( {\widehat i - 3\widehat k} \right) + 6 = 0$$
D. $$\overrightarrow r .\left( {\widehat j - 3\widehat k} \right) - 6 = 0$$

**Answer:** A

<details><summary>Solution</summary>

Equation of planes are

$$\overrightarrow r .\left( {\widehat i + \widehat j + \widehat k} \right) - 1 = 0 \Rightarrow x + y + z - 1 = 0$$

and $$\overrightarrow r .\left( {2\widehat i + 3\widehat j - \widehat k} \right) + 4 = 0 \Rightarrow 2x + 3y - z + 4 = 0$$

equation of planes through line of intersection of these planes is :-

$$(x + y + z - 1) + \lambda (2x + 3y - z + 4) = 0$$

$$ \Rightarrow (1 + 2\lambda )x + (1 + 3\lambda )y + (1 - \lambda )z - 1 + 4\lambda  = 0$$

But this plane is parallel to x-axis whose direction are (1, 0, 0)

$$\therefore$$ $$(1 + 2\lambda )1 + (1 + 3\lambda )0 + (1 - \lambda )0 = 0$$

$$\lambda  =  - {1 \over 2}$$

$$\therefore$$ Required plane is 

$$0x + \left( {1 - {3 \over 2}} \right)y + \left( {1 + {1 \over 2}} \right)z - 1 + 4\left( {{{ - 1} \over 2}} \right) = 0$$

$$ \Rightarrow {{ - y} \over 2} + {3 \over 2}z - 3 = 0$$

$$ \Rightarrow y - 3z + 6 = 0$$

$$ \Rightarrow \overrightarrow r .\left( {\widehat j - 3\widehat k} \right) + 6 = 0$$ Ans.

</details>

---

### Q244. (JEE MAIN 2021 · medium)

The distance of the point (1, $$-$$2, 3) from the plane x $$-$$ y + z = 5 measured parallel to a line, whose direction ratios are 2, 3, $$-$$6 is :

A. 3
B. 5
C. 2
D. 1

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ktp1kxix/fe99d524-9e5f-4ff7-8441-e425ee0e1756/e1c02a90-1815-11ec-872b-bb20e4927270/file-1ktp1kxiy.png)

$$(1 + 2\lambda ) + 2 - 3\lambda  + 3 - 6\lambda  = 5$$

$$ \Rightarrow 6 - 7\lambda  = 5 \Rightarrow \lambda  = {1 \over 7}$$

so, $$P = \left( {{9 \over 7}, - {{11} \over 7},{{15} \over 7}} \right)$$

$$AP = \sqrt {{{\left( {1 - {9 \over 7}} \right)}^2} + {{\left( { - 2 + {{11} \over 7}} \right)}^2} + {{\left( {3 - {{15} \over 7}} \right)}^2}} $$

$$AP = \sqrt {\left( {{4 \over {49}}} \right) + {9 \over {49}} + {{36} \over {49}}}  = 1$$

</details>

---

### Q245. (JEE MAIN 2021 · medium)

Equation of a plane at a distance $$\sqrt {{2 \over {21}}} $$ from the origin, which contains the line of intersection of the planes x $$-$$ y $$-$$ z $$-$$ 1 = 0 and 2x + y $$-$$ 3z + 4 = 0, is :

A. $$3x - y - 5z + 2 = 0$$
B. $$3x - 4z + 3 = 0$$
C. $$ - x + 2y + 2z - 3 = 0$$
D. $$4x - y - 5z + 2 = 0$$

**Answer:** D

<details><summary>Solution</summary>

Required equation of plane

$${P_1} + \lambda {P_2} = 0$$

$$(x - y - z - 1) + \lambda (2x + y - 3z + 4) = 0$$

Given that its dist. From origin is $${2 \over {\sqrt {21} }}$$

Thus, $${{|4\lambda  - 1|} \over {\sqrt {{{(2\lambda  + 1)}^2} + {{(\lambda  - 1)}^2} + {{( - 3\lambda  - 1)}^2}} }} = {{\sqrt 2 } \over {\sqrt {21} }}$$

$$ \Rightarrow 21{(4\lambda  - 1)^2} = 2(14{\lambda ^2} + 8\lambda  + 3)$$

$$ \Rightarrow 336{\lambda ^2} - 168\lambda  + 21 = 28{\lambda ^2} + 16\lambda  + 6$$

$$ \Rightarrow 308{\lambda ^2} - 184\lambda  + 15 = 0$$

$$ \Rightarrow 308{\lambda ^2} - 154\lambda  - 30\lambda  + 15 = 0$$

$$ \Rightarrow (2\lambda  - 1)(154\lambda  - 15) = 0$$

$$ \Rightarrow \lambda  = {1 \over 2}$$ or $${{15} \over {154}}$$

for $$\lambda  = {1 \over 2}$$ reqd. plane is $$4x - y - 5z + 2 = 0$$

</details>

---

### Q246. (JEE MAIN 2021 · medium)

Let P be the plane passing through the point (1, 2, 3) and the line of intersection of the planes $$\overrightarrow r \,.\,\left( {\widehat i + \widehat j + 4\widehat k} \right) = 16$$ and $$\overrightarrow r \,.\,\left( { - \widehat i + \widehat j + \widehat k} \right) = 6$$. Then which of the following points does NOT lie on P?

A. (3, 3, 2)
B. (6, $$-$$6, 2)
C. (4, 2, 2)
D. ($$-$$8, 8, 6)

**Answer:** C

<details><summary>Solution</summary>

$$(x + y + 4z - 16) + \lambda ( - x + y + z - 6) = 0$$

Passes through (1, 2, 3)

$$ - 1 + \lambda ( - 2) \Rightarrow \lambda  =  - {1 \over 2}$$

$$2(x + y + 4z - 16) - ( - x + y + z - 6) = 0$$

$$3x + y + 7z - 26 = 0$$

</details>

---

### Q247. (JEE MAIN 2021 · medium)

A plane P contains the line  $$x + 2y + 3z + 1 = 0 = x - y - z - 6$$, and is perpendicular to the plane $$ - 2x + y + z + 8 = 0$$. Then which of the following points lies on P?

A. ($$-$$1, 1, 2)
B. (0, 1, 1)
C. (1, 0, 1)
D. (2, $$-$$1, 1)

**Answer:** B

<details><summary>Solution</summary>

Equation of plane P can be assumed as

P : x + 2y + 3z + 1 + $$\lambda$$ (x $$-$$ y $$-$$ z $$-$$ 6) = 0

$$\Rightarrow$$ P : (1 + $$\lambda$$)x + (2 $$-$$ $$\lambda$$)y + (3 $$-$$ $$\lambda$$)z + 1 $$-$$ 6$$\lambda$$ = 0

$$ \Rightarrow {\overrightarrow n _1} = (1 + \lambda )\widehat i + (2 - \lambda )\widehat j + (3 - \lambda )\widehat k$$

$$\therefore$$ $${\overrightarrow n _1}\,.\,{\overrightarrow n _2} = 0$$

$$\Rightarrow$$ 2(1 + $$\lambda$$) $$-$$ (2 $$-$$ $$\lambda$$) $$-$$ (3 $$-$$ $$\lambda$$) = 0

$$\Rightarrow$$ 2 + 2$$\lambda$$ $$-$$ 2 + $$\lambda$$ $$-$$ 3 + $$\lambda$$ = 0 $$\Rightarrow$$ $$\lambda$$ = $${3 \over 4}$$

$$\Rightarrow$$ $$P:{{7x} \over 4} + {5 \over 4}y + {{9z} \over 4} - {{14} \over 4} = 0$$

$$\Rightarrow$$ 7x + 5y + 9z = 14

(0, 1, 1) lies on P.

</details>

---

### Q248. (JEE MAIN 2021 · medium)

For real numbers $$\alpha$$ and $$\beta$$ $$\ne$$ 0, if the point of intersection of the straight lines

$${{x - \alpha } \over 1} = {{y - 1} \over 2} = {{z - 1} \over 3}$$ and $${{x - 4} \over \beta } = {{y - 6} \over 3} = {{z - 7} \over 3}$$, lies on the plane x + 2y $$-$$ z = 8, then $$\alpha$$ $$-$$ $$\beta$$ is equal to :

A. 5
B. 9
C. 3
D. 7

**Answer:** D

<details><summary>Solution</summary>

First line is ($$\phi$$ + $$\alpha$$, 2$$\phi$$ + 1, 3$$\phi$$ + 1)

and second line is (q$$\beta$$ + 4, 3q + 6, 3q + 7)

For intersection

$$\phi$$ + $$\alpha$$ = q$$\beta$$ + 4 ...... (i)

2$$\phi$$ + 1 = 3q + 6 .... (ii)

3$$\phi$$ + 1 = 3q + 7 ...... (iii)

for (ii) & (iii) $$\phi$$ = 1, q = $$-$$1

So, from (i) $$\alpha$$ + $$\beta$$ = 3

Now, point of intersection is ($$\alpha$$ + 1, 3, 4)

It lies on the plane.

Hence, $$\alpha$$ = 5 & $$\beta$$ = $$-$$2

</details>

---

### Q249. (JEE MAIN 2021 · medium)

Let the plane passing through the point ($$-$$1, 0, $$-$$2) and perpendicular to each of the planes 2x + y $$-$$ z = 2 and x $$-$$ y $$-$$ z = 3 be ax + by + cz + 8 = 0. Then the value of a + b + c  is equal to :

A. 3
B. 8
C. 5
D. 4

**Answer:** D

<details><summary>Solution</summary>

Normal of required plane $$\left( {2\widehat i + \widehat j - \widehat k} \right) \times \left( {\widehat i - \widehat j - \widehat k} \right)$$

$$ =  - 2\widehat i + \widehat j - 3\widehat k$$

Equation of plane 

$$ - 2(x + 1) + 1(y - 0) - 3(z + 2) = 0$$

$$ - 2x + y - 3z - 8 = 0$$

$$2x - y + 3z + 8 = 0$$

$$a + b + c = 4$$

</details>

---

### Q250. (JEE MAIN 2021 · medium)

Let the foot of perpendicular from a point P(1, 2, $$-$$1) to the straight line $$L:{x \over 1} = {y \over 0} = {z \over { - 1}}$$ be N. Let a line be drawn from P parallel to the plane x + y + 2z = 0 which meets L at point Q. If $$\alpha$$ is the acute angle between the lines PN and PQ, then cos$$\alpha$$ is equal to ________________.

A. $${1 \over {\sqrt 5 }}$$
B. $${{\sqrt 3 } \over 2}$$
C. $${1 \over {\sqrt 3 }}$$
D. $${1 \over {2\sqrt 3 }}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krwhzy1k/2dbca7e0-e9bd-4fc6-835a-9bd8dba4c187/23249090-f497-11eb-9dc6-a7061d629865/file-1krwhzy1l.png)
$$\overrightarrow {PN} .(\widehat i - \widehat k) = 0$$

$$\Rightarrow$$ N(1, 0, $$-$$1)

Now, 

![](https://imagex.cdn.examgoal.net/1krwi0goj/fd356eef-d99a-45ac-9493-77d311a7ea04/318a2c30-f497-11eb-9dc6-a7061d629865/file-1krwi0gok.png)
$$\overrightarrow {PQ} .(\widehat i + \widehat j + 2\widehat k) = 0$$

$$\Rightarrow$$ $$\mu$$ = $$-$$ 1

$$\Rightarrow$$ Q ($$-$$1, 0, 1)

$$\overrightarrow {PN} $$ = 2$$\widehat j$$ and $$\overrightarrow {PQ} $$ = $$2\widehat i + 2\widehat j - 2\widehat k$$

$$ \Rightarrow \cos \alpha  = {1 \over {\sqrt 3 }}$$

</details>

---

### Q251. (JEE MAIN 2021 · medium)

Let L be the line of intersection of planes $$\overrightarrow r .(\widehat i - \widehat j + 2\widehat k) = 2$$ and $$\overrightarrow r .(2\widehat i + \widehat j - \widehat k) = 2$$. If $$P(\alpha ,\beta ,\gamma )$$ is the foot of perpendicular on L from the point (1, 2, 0), then the value of $$35(\alpha  + \beta  + \gamma )$$ is equal to :

A. 101
B. 119
C. 143
D. 134

**Answer:** B

<details><summary>Solution</summary>

$${P_1}:x - y + 2z = 2$$

$${P_2}:2x + y - 3 = 2$$

![](https://imagex.cdn.examgoal.net/1krutu3cj/1f54ce4d-3a30-4592-bcab-7e0c9e26d899/dca2dc30-f3ab-11eb-a605-b34dacb82f1b/file-1krutu3ck.png)
Let line of Intersection of planes P_{1} and P_{2} cuts xy plane in point Q.

$$\Rightarrow$$ z-coordinate of point Q is zero

$$ \Rightarrow \left. {\matrix{
   {x - y = 2}  \cr 
   {and\,2x + y = 2}  \cr 

 } } \right\} \Rightarrow x = {4 \over 3},y = {{ - 2} \over 3}$$

$$ \Rightarrow Q\left( {{4 \over 3},{{ - 2} \over 3},0} \right)$$

Vector parallel to the line of intersection

$$\overrightarrow a  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & { - 1} & 2  \cr 
   2 & 1 & { - 1}  \cr 

 } } \right| =  - \widehat i + 5\widehat j + 3\widehat k$$

Equation of Line of intersection

$${{x - {4 \over 3}} \over { - 1}} = {{y + {2 \over 3}} \over 5} = {{z - 0} \over 3} = \lambda $$ (say)

Let coordinates of foot of perpendicular be 

$$F\left( { - \lambda  + {4 \over 3},5\lambda  - {2 \over 3},3\lambda } \right)$$

$$\overrightarrow {PF}  = \left( { - \lambda  + {1 \over 3}} \right)\widehat i + \left( {5\lambda  - {8 \over 3}} \right)\widehat j + (3\lambda )\widehat k$$

$$\overrightarrow {PF} .\overrightarrow a  = 0$$

$$ \Rightarrow \lambda  - {1 \over 3} + 25\lambda {{ - 40} \over 3} + 9\lambda  = 0$$

$$ \Rightarrow 35\lambda  = {{41} \over 3} \Rightarrow \lambda  = {{41} \over {105}}$$

Now, $$\alpha  =  - \lambda  + {4 \over 3},\beta  = 5\lambda  - {2 \over 3},\gamma  = 3\lambda $$

$$ \Rightarrow \alpha  + \beta  + \gamma  = 7\lambda  + {2 \over 3}$$

$$ = 7\left( {{{41} \over {105}}} \right) + {2 \over 3}$$

$$ = {{51} \over {15}}$$

$$ \Rightarrow 35(\alpha  + \beta  + \gamma ) = {{51} \over {15}} \times 35 = 119$$

</details>

---

### Q252. (JEE MAIN 2021 · medium)

If the shortest distance between the straight lines $$3(x - 1) = 6(y - 2) = 2(z - 1)$$ and $$4(x - 2) = 2(y - \lambda ) = (z - 3),\lambda  \in R$$ is $${1 \over {\sqrt {38} }}$$, then the integral value of $$\lambda$$ is equal to :

A. 3
B. 2
C. 5
D. $$-$$1

**Answer:** A

<details><summary>Solution</summary>

$${L_1}:{{(x - 1)} \over 2} = {{(y - 2)} \over 1} = {{(z - 1)} \over 3}\overrightarrow {{r_1}}  = 2\widehat i + \widehat j + 3\widehat k$$

$${L_2}:{{(x - 2)} \over 1} = {{y - \lambda } \over 2} = {{z - 3} \over 4}\overrightarrow {{r_2}}  = \widehat i + 2\widehat j + 4\widehat k$$

![](https://imagex.cdn.examgoal.net/1kruufy06/fdd3a601-c9af-4a1c-afcb-9c24ca55fd2d/3c4f6f70-f3ae-11eb-a605-b34dacb82f1b/file-1kruufy07.png)
Shortest distance = Projection of $${\overrightarrow a }$$ on $${\overrightarrow {{r_1}}  \times \overrightarrow {{r_2}} }$$

$$ = {{\left| {\overrightarrow a .\left( {\overrightarrow {{r_1}}  \times \overrightarrow {{r_2}} } \right)} \right|} \over {\left| {\overrightarrow {{r_1}}  \times \overrightarrow {{r_2}} } \right|}}$$

$$\left| {\overrightarrow a .\left( {\overrightarrow {{r_1}}  \times \overrightarrow {{r_2}} } \right)} \right| = \left| {\matrix{
   1 & {\lambda  - 2} & 2  \cr 
   2 & 1 & 3  \cr 
   1 & 2 & 4  \cr 

 } } \right| = \left| {14 - 5\lambda } \right|$$

$$\left| {\overrightarrow {{r_1}}  \times \overrightarrow {{r_2}} } \right| = \sqrt {38} $$

$$\therefore$$ $${1 \over {\sqrt {38} }} = {{\left| {14 - 5\lambda } \right|} \over {\sqrt {38} }}$$

$$ \Rightarrow \left| {14 - 5\lambda } \right| = 1$$

$$ \Rightarrow 14 - 5\lambda  = 1$$ or $$14 - 5\lambda  =  - 1$$

$$ \Rightarrow \lambda  = {{13} \over 5}$$ or 3

$$\therefore$$ Integral value of $$\lambda$$ = 3.

</details>

---

### Q253. (JEE MAIN 2021 · medium)

The lines x = ay $$-$$ 1 = z $$-$$ 2 and x = 3y $$-$$ 2 = bz $$-$$ 2, (ab $$\ne$$ 0) are coplanar, if :

A. b = 1, a$$\in$$R $$-$$ {0}
B. a = 1, b$$\in$$R $$-$$ {0}
C. a = 2, b = 2
D. a = 2, b = 3

**Answer:** A

<details><summary>Solution</summary>

Lines are $$x = ay - 1 = z - 2$$

$$\therefore$$ $${x \over 1} = {{y - {1 \over a}} \over {{1 \over a}}} = {{z - 2} \over 1}$$ .... (i)

and $$x = 3y - 2 = bz - 2$$

$$\therefore$$ $${x \over 1} = {{y - {2 \over 3}} \over {{1 \over 3}}} = {{z - {2 \over b}} \over {{1 \over b}}}$$ .... (ii)

$$\therefore$$ lines are co-planar

$$\therefore$$ $$\left| {\matrix{
   0 & { - {1 \over a} + {2 \over 3}} & { - 2 + {2 \over b}}  \cr 
   1 & {{1 \over a}} & 1  \cr 
   1 & {{1 \over 3}} & {{1 \over b}}  \cr 

 } } \right| = 0$$

$$\therefore$$ $$\left| {\matrix{
   0 & {{2 \over 3} - {1 \over a}} & {{2 \over b} - 2}  \cr 
   0 & {{1 \over a} - {1 \over 3}} & {1 - {1 \over b}}  \cr 
   1 & {{1 \over 3}} & {{1 \over b}}  \cr 

 } } \right| = 0$$

$$\therefore$$ $${1 \over a} - {1 \over {ab}} = 0$$

$$\Rightarrow$$ b = 1 and a $$\in$$ R $$-$$ {0}

</details>

---

### Q254. (JEE MAIN 2021 · medium)

Consider the line L given by the equation 

$${{x - 3} \over 2} = {{y - 1} \over 1} = {{z - 2} \over 1}$$. 

Let Q be the mirror image of the point (2, 3, $$-$$1) with respect to L. Let a plane P be such that it passes through Q, and the line L is perpendicular to P. Then which of the following points is on the plane P?

A. ($$-$$1, 1, 2)
B. (1, 1, 1)
C. (1, 1, 2)
D. (1, 2, 2)

**Answer:** D

<details><summary>Solution</summary>

Plane p is $${ \bot ^r}$$ to line $${{x - 3} \over 2} = {{y - 1} \over 1} = {{z - 2} \over 1}$$ & passes through pt. (2, 3) equation of plane p 

2(x $$-$$ 2) + 1(y $$-$$ 3) + 1 (z + 1) = 0

2x + y + z $$-$$ 6 = 0

Point (1, 2, 2) satisfies above equation

</details>

---

### Q255. (JEE MAIN 2021 · medium)

If the equation of plane passing through the mirror image of a point (2, 3, 1) with respect to line $${{x + 1} \over 2} = {{y - 3} \over 1} = {{z + 2} \over { - 1}}$$ and containing the line $${{x - 2} \over 3} = {{1 - y} \over 2} = {{z + 1} \over 1}$$ is $$\alpha$$x + $$\beta$$y + $$\gamma$$z = 24, then $$\alpha$$ + $$\beta$$ + $$\gamma$$ is equal to :

A. 21
B. 19
C. 18
D. 20

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kq4a7rxf/084bf256-0ba4-4a77-840a-e12d2bb436bf/8a4bc730-d146-11eb-8aa0-dbc12cd6ac56/file-1kq4a7rxg.png)

Let point M is (2$$\lambda$$ $$-$$ 1, $$\lambda$$ + 3, $$-$$ $$\lambda$$ $$-$$ 2)

D.R.'s of AM line are < 2$$\lambda$$ $$-$$ 1 $$-$$ 2, $$\lambda$$ + 3 $$-$$ 3, $$-$$$$\lambda$$ $$-$$ 2 $$-$$ 1>

= < 2$$\lambda$$ $$-$$ 3, $$\lambda$$, $$-$$$$\lambda$$ $$-$$3 >

AM $$ \bot $$ line L_{1}

$$ \therefore $$ $$2(2\lambda  - 3) + 1(\lambda ) - 1( - \lambda  - 3) = 0$$

$$6\lambda  = 3,\lambda  = {1 \over 2}$$ $$ \therefore $$ $$M \equiv \left( {0,{7 \over 2},{{ - 5} \over 2}} \right)$$

M is mid-point of A & B

$$M = {{A + B} \over 2}$$

B = 2M $$-$$ A

B $$ \equiv $$ ($$-$$2, 4, $$-$$6)

Now we have to find equation of plane passing through B($$-$$2, 4, $$-$$6) & also containing the line

$${{x - 2} \over 3} = {{1 - y} \over 2} = {{z + 1} \over 1}$$ ....... (1)

$${{x - 2} \over 3} = {{y - 1} \over { - 2}} = {{z + 1} \over 1}$$

![](https://imagex.cdn.examgoal.net/1kq4a89z9/a5ca355f-0b8f-4e05-8cc1-53bd33d116c1/983d6b50-d146-11eb-8aa0-dbc12cd6ac56/file-1kq4a89za.png)

Point P on line is (2, 1, $$-$$1)

$${\overrightarrow b _2}$$ of line L_{2} is 3, $$-$$2, 1

$$\overrightarrow n ||({\overrightarrow b _2} \times \overrightarrow {PB} )$$

$${\overrightarrow b _2} = 3\widehat i - 2\widehat j + \widehat k$$

$$\overrightarrow {PB}  =  - 4\widehat i + 3\widehat j - 5\widehat k$$

$$\overrightarrow n  = 7\widehat i + 11\widehat j + \widehat k$$

$$ \therefore $$ equation of plane is $$\overrightarrow r \,.\,\overrightarrow n  = \overrightarrow a \,.\,\overrightarrow n $$

$$\overrightarrow r \,.\,(7\widehat i + 11\widehat j + \widehat k) = ( - 2\widehat i + 4\widehat j - 6\widehat k).(7\widehat i + 11\widehat j + \widehat k)$$

7x + 11y + z = $$-$$14 + 44 $$-$$6

7x + 11y + z = 24

$$ \therefore $$ $$\alpha$$ = 7

$$\beta$$ = 11

$$\gamma$$ = 1

$$ \therefore $$ $$\alpha$$ + $$\beta$$ + $$\gamma$$ = 19

</details>

---

### Q256. (JEE MAIN 2021 · medium)

The equation of the plane which contains the y-axis and passes through the point (1, 2, 3) is :

A. x + 3z = 0
B. 3x $$-$$ z = 0
C. x + 3z = 10
D. 3x + z = 6

**Answer:** B

<details><summary>Solution</summary>

Let the equation of the plane is a (x $$-$$ 1) + b(y $$-$$ 2) + c(z $$-$$ 3) = 0

Y-axis lies on it.

D.R.'s of y-axis are 0, 1, 0

$$ \therefore $$ 0.a + 1.b + 0.c = 0 $$ \Rightarrow $$ b = 0

$$ \therefore $$ Equation of plane is a(x $$-$$ 1) + c(z $$-$$ 3) = 0

x = 0, z = 0 also satisfy it $$-$$a $$-$$3c = 0 $$ \Rightarrow $$ a = $$-$$3c

$$-$$3c (x $$-$$ 1) + c (z $$-$$ 3) = 0

$$-$$3 + 3 + z $$-$$ 3 = 0

3x $$-$$ z = 0

</details>

---

### Q257. (JEE MAIN 2021 · medium)

If the foot of the perpendicular from point (4, 3, 8) on the line $${L_1}:{{x - a} \over l} = {{y - 2} \over 3} = {{z - b} \over 4}$$, l $$\ne$$ 0 is (3, 5, 7), then the shortest distance between the line L_{1} and line $${L_2}:{{x - 2} \over 3} = {{y - 4} \over 4} = {{z - 5} \over 5}$$ is equal to :

A. $${1 \over {\sqrt 6 }}$$
B. $${1 \over 2}$$
C. $${1 \over {\sqrt 3 }}$$
D. $$\sqrt {{2 \over 3}} $$

**Answer:** A

<details><summary>Solution</summary>

(3, 5, 7) lie on given line L_{1}

$${{3 - a} \over l} = {3 \over 3} = {{7 - b} \over 4}$$

$${{7 - b} \over 4} = 1 \Rightarrow b = 3$$

$${{3 - a} \over l} = 1 \Rightarrow 3 - a = l$$

M(4, 3, 8)

N(3, 5, 7)

DR'S of MN = (1, $$-$$2, 1)

MN $$ \bot $$ line L_{1}

(1)(l) + ($$-$$2)(3) + 4(1) = 0

$$ \Rightarrow $$ l = 2

a = 1

a = 1, b = 3, l = 2

$${{x - 1} \over 2} = {{y - 2} \over 3} = {{z - 3} \over 4}$$

$${{x - 2} \over 3} = {{y - 4} \over 4} = {{z - 5} \over 5}$$

$$A = \, < 1,2,3 > $$

$$B = \, < 2,4,5 > $$

$$\overrightarrow {AB}  = \, < 1,2,2 > $$

$$\overrightarrow p  = 2\widehat i + 3\widehat j + 4\widehat k$$

$$\overrightarrow q  = 3\widehat i + 4\widehat j + 5\widehat k$$

$$\overrightarrow p \, \times \overrightarrow q  =  - \widehat i + 2\widehat j - \widehat k$$

Shortest distance = $$\left| {{{\overrightarrow {AB} \,.\,(\overrightarrow p  \times \overrightarrow q )} \over {|\overrightarrow p  \times \overrightarrow q |}}} \right|\, = {1 \over {\sqrt 6 }}$$

</details>

---

### Q258. (JEE MAIN 2021 · medium)

If (x, y, z) be an arbitrary point lying on a plane P which passes through the points (42, 0, 0), (0, 42, 0) and (0, 0, 42), then the value of the expression 
$$3 + {{x - 11} \over {{{(y - 19)}^2}{{(z - 12)}^2}}} + {{y - 19} \over {{{(x - 11)}^2}{{(z - 12)}^2}}} + {{z - 12} \over {{{(x - 11)}^2}{{(y - 19)}^2}}} - {{x + y + z} \over {14(x - 11)(y - 19)(z - 12)}}$$ is equal to :

A. 3
B. 39
C. $$-$$45
D. 0

**Answer:** A

<details><summary>Solution</summary>

From intercept from, equation of plane is x + y + z = 42

$$ \Rightarrow $$ (x $$-$$ 11) + (y $$-$$ 19) + (z $$-$$ 12) = 0

let a = x $$-$$ 11, b = y $$-$$ 19, c = z $$-$$ 12

a + b + c = 0

Now, given expression is

$$3 + {a \over {{b^2}{c^2}}} + {b \over {{a^2}{c^2}}} + {c \over {{a^2}{b^2}}} - {{42} \over {14abc}}$$

$$3 + {{{a^3} + {b^3} + {c^3} - 3abc} \over {{a^2}{b^2}{c^2}}}$$

If a + b + c = 0

$$ \Rightarrow $$ a^{3} + b^{3} + c^{3} = 3 abc

$$ \therefore $$ $$3 + {0 \over {{a^2}{b^2}{c^2}}}$$

$$ = 3$$

</details>

---

### Q259. (JEE MAIN 2021 · hard)

Let the position vectors of two points P and Q be 3$$\widehat i$$ $$-$$ $$\widehat j$$ + 2$$\widehat k$$ and $$\widehat i$$ + 2$$\widehat j$$ $$-$$ 4$$\widehat k$$, respectively. Let R and S be two points such that the direction ratios of lines PR and QS are (4, $$-$$1, 2) and ($$-$$2, 1, $$-$$2), respectively. Let lines PR and QS intersect at T. If the vector $$\overrightarrow {TA} $$ is perpendicular to both $$\overrightarrow {PR} $$ and $$\overrightarrow {QS} $$ and the length of vector $$\overrightarrow {TA} $$ is $$\sqrt 5 $$ units, then the modulus of a position vector of A is :

A. $$\sqrt {171} $$
B. $$\sqrt {227} $$
C. $$\sqrt {482} $$
D. $$\sqrt {5} $$

**Answer:** A

<details><summary>Solution</summary>

$$\overrightarrow p  = 3\widehat i - \widehat j + 2\widehat k$$ & $$\overrightarrow Q   = \widehat i + 2\widehat j - 4\widehat k$$

$${\overrightarrow v _{PR}} = (4, - 1,2)$$ & $${\overrightarrow v _{QS}} = ( - 2,1, - 2)$$

![](https://imagex.cdn.examgoal.net/1kooc538c/9ec0045c-b98f-40e4-a79f-9bf1bc9e4629/5016bdc0-b4b5-11eb-8621-259cd7dab099/file-1kooc538d.jpg)

$${L_{PR}}:\overrightarrow r  = (3\widehat i - \widehat j + 2\widehat k) + \lambda (4, - 1,2)$$

$${L_{QS}}:\overrightarrow r  = (\widehat i + 2\widehat j - 4\widehat k) + \mu ( - 2,1, - 2)$$

Now T on PR = $$\left\langle {3 + 4\lambda , - 1 - \lambda ,2 + 2\lambda } \right\rangle $$

Similarly T on QS = (1 $$-$$ 2$$\mu$$, 2 + $$\mu$$, $$-$$4 $$-$$ 2$$\mu$$)

For $$\lambda$$ & $$\mu$$ : $$\left. \matrix{
  3 + 4\lambda  = 1 - 2\mu  \Rightarrow \mu  + 2\lambda  =  - 1 \hfill \cr 
   - 1 - \lambda  = 2 + \mu  \Rightarrow \mu  + \lambda  =  - 3 \hfill \cr}  \right\}\matrix{
   {\lambda  = 2}  \cr 
   {\mu  =  - 5}  \cr 

 } $$

$$ \Rightarrow $$ T : (11, $$-$$3, 6)

D.R. of TA = $${\overrightarrow v _{QS}}$$ $$\times$$ $${\overrightarrow v _{PR}}$$

= $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   { - 2} & 1 & { - 2}  \cr 
   4 & { - 1} & 2  \cr 

 } } \right| = 0\widehat i - 4\widehat j - 2\widehat k$$

$${L_{TA}}:\overrightarrow r  = \left( {11\widehat i - 3\widehat j + 6\widehat k} \right) + \lambda ( - 4\widehat j - 2\widehat k)$$

Now A = (11, $$-$$3 $$-$$4$$\lambda$$, 6 $$-$$ 2$$\lambda$$)

Given, TA = $$\sqrt 5 $$

$${( - 3 + 4\lambda  + 3)^2} + {(6 + 2\lambda  - 6)^2} = 5$$

$$16{\lambda ^2} + 4{\lambda ^2} = 5$$

20$$\lambda$$^{2} = 5

$$\lambda$$ = $$\pm$$$${1 \over 2}$$

$$\matrix{
   {A:(11, - 3 - 2,6 - 1)} & ; & {A:(11, - 3 + 2,6 + 1)}  \cr 
   {|A|\, = \sqrt {121 + 25 + 25} } & ; & {|A|\, = \sqrt {121 + 1 + 49} }  \cr 
   { = \sqrt {171} } & ; & {\sqrt {171} }  \cr 

 } $$

</details>

---

### Q260. (JEE MAIN 2021 · medium)

Let P be a plane lx + my + nz = 0 containing 

the line, $${{1 - x} \over 1} = {{y + 4} \over 2} = {{z + 2} \over 3}$$. If plane P divides the line segment AB joining 

points A($$-$$3, $$-$$6, 1) and B(2, 4, $$-$$3) in ratio k : 1 then the value of k is equal to :

A. 2
B. 3
C. 1.5
D. 4

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1koh64ihw/000e8667-dfe3-4a09-90c9-5238d6493c12/4cc04640-b0c4-11eb-bc09-a3c96de0a05d/file-1koh64ihx.jpg)

Line lies on plane

$$ - l + 2m + 3n = 0$$ ..... (1)

Point on line (1, $$-$$4, $$-$$2) lies on plane

$$l - 4m - 2n = 0$$ .... (2)

from (1) & (2)

$$ - 2m + n = 0 \Rightarrow 2m = n$$

$$l = 3n + 2m \Rightarrow l = 4n$$

$$l:m:n::4n:{n \over 2}:n$$

$$l:m:n::8n:n:2n$$

$$l:m:n::8:1:2$$

Now equation of plane is 8x + y + 2z = 0

R divide AB is ratio k : 1

$$R:\left( {{{ - 3 + 2k} \over {k + 1}},{{ - 6 + 4k} \over {k + 1}},{{1 - 3k} \over {k + 1}}} \right)$$ lies on plane

$$8\left( {{{ - 3 + 2k} \over {k + 1}}} \right) + \left( {{{ - 6 + 4k} \over {k + 1}}} \right) + 2\left( {{{1 - 3k} \over {k + 1}}} \right) = 0$$

$$ - 24 + 16k - 6 + 4k + 2 - 6k = 0$$

$$ - 28 + 14k = 0$$

$$k = 2$$

</details>

---

### Q261. (JEE MAIN 2021 · hard)

If for a > 0, the feet of perpendiculars from the points A(a, $$-$$2a, 3) and B(0, 4, 5) on the plane lx + my + nz = 0 are points C(0, $$-$$a, $$-$$1) and D respectively, then the length of line segment CD is equal to :

A. $$\sqrt {41} $$
B. $$\sqrt {55} $$
C. $$\sqrt {31} $$
D. $$\sqrt {66} $$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kp3scjf3/ecfba5ce-8e9c-4018-a148-b342d934c7fc/731076e0-bd34-11eb-9b93-ddbbaf4f20e8/file-1kp3scjf4.jpg)

Let $$\phi $$ is the angle between $$\overrightarrow {AB} $$ and $$\overrightarrow n $$.

CD = AR = | AB |sin$$\phi$$

CD = | AB | $$\sqrt {1 - {{\cos }^2}\phi } $$

CD = | AB | $$\sqrt {1 - {{\left( {{{\overrightarrow {AB} .\,\overrightarrow n } \over {|AB|}}} \right)}^2}} $$

$$ = \sqrt {{{(AB)}^2} - {{(\overrightarrow {AB} \,.\,\overrightarrow n )}^2}} $$

[ $$\cos \phi  = {{\overrightarrow {AB} \,.\,\overrightarrow n } \over {|\overrightarrow n ||\overrightarrow {AB} |}}$$]

$$|\overrightarrow {AB} |\, = a\widehat i - (2a + 4)\widehat j - 2\widehat k$$

$$\overrightarrow {AB} \,.\,\overrightarrow n  = la - (2a + 4) - 2n$$

C on plane

(0)l $$-$$ am $$-$$ n = 0 ..... (1)

Also, $$\overrightarrow {AC} $$ || $$\overrightarrow n $$

$${a \over l} = {{ - a} \over m} = {4 \over n}$$

m = $$-$$l & an + 4m = 0 ..... (2)

From (1) and (2)

a^{2}m + an = 0

$$\underline {4m + an = 0} $$

(a^{2} $$-$$ 4)m = 0 $$ \Rightarrow $$ a = 2

2m + n = 0 .... (1)

m + l = 0

l^{2} + m^{2} + n^{2} = 1

m^{2} + m^{2} + 4m^{2} = 1

m^{2} = $${1 \over 6}$$

m = $${1 \over {\sqrt 6 }}$$

n = $${{ - 2} \over {\sqrt 6 }}$$

l = $${{ - 1} \over {\sqrt 6 }}$$

Now, $$\overrightarrow {AB} \,.\,\overrightarrow n  = 2\left( {{{ - 1} \over {\sqrt 6 }}} \right) - 8\left( {{{ - 1} \over {\sqrt 6 }}} \right) - 2\left( {{{ - 2} \over {\sqrt 6 }}} \right)$$

$$ = {{ - 2 - 8 + 4} \over {\sqrt 6 }} =  - \sqrt 6 $$

$$|\overrightarrow {AB} |\, = \sqrt {4 + 64 + 4}  = \sqrt {72} $$

$$CD = \sqrt {72 - 6} $$

$$CD = \sqrt {66} $$

</details>

---

### Q262. (JEE MAIN 2021 · medium)

If the mirror image of the point (1, 3, 5) with respect to the plane 

4x $$-$$ 5y + 2z = 8 is ($$\alpha$$, $$\beta$$, $$\gamma$$), then 5($$\alpha$$ + $$\beta$$ + $$\gamma$$) equals :

A. 39
B. 41
C. 47
D. 43

**Answer:** C

<details><summary>Solution</summary>

Image of (1, 3, 5) in the plane 4x $$-$$ 5y + 2z = 8 is ($$\alpha$$, $$\beta$$, $$\gamma$$)

$$ \Rightarrow {{\alpha  - 1} \over 4} = {{\beta  - 3} \over { - 5}} = {{\gamma  - 5} \over 2} =  - {{(4(1) - 5(3) + 2(5) - 8)} \over {{4^2} + {5^2} + {2^2}}} = {2 \over 5}$$

$$ \therefore $$ $$\alpha  = 1 + 4\left( {{2 \over 5}} \right) = {{13} \over 5}$$

$$\beta  = 3 - 5\left( {{2 \over 5}} \right) = 1 = {5 \over 5}$$

$$\gamma  = 5 + 2\left( {{2 \over 5}} \right) = {{29} \over 5}$$

Thus, $$5(\alpha  + \beta  + \gamma ) = 5\left( {{{13} \over 5} + {5 \over 5} + {{29} \over 5}} \right) = 47$$

</details>

---

### Q263. (JEE MAIN 2021 · medium)

Let L be a line obtained from the intersection of two planes x + 2y + z = 6 and y + 2z = 4. If point P($$\alpha$$, $$\beta$$, $$\gamma$$) is the foot of perpendicular from (3, 2, 1) on L, then the 
value of 21($$\alpha$$ + $$\beta$$ + $$\gamma$$) equals :

A. 102
B. 142
C. 136
D. 68

**Answer:** A

<details><summary>Solution</summary>

Dr's of line $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & 2 & 1  \cr 
   0 & 1 & 2  \cr 

 } } \right| = 3\widehat i - 2\widehat j + \widehat k$$

Dr/s : - (3, $$-$$2, 1)

Points on the line ($$-$$2, 4, 0)

Equation of the line $${{x + 2} \over 3} = {{y - 4} \over { - 2}} = {z \over 1} = \lambda $$

![](https://imagex.cdn.examgoal.net/1kmg8tiox/b4a304ed-22f0-4a03-8a12-b7161774152e/9efb4510-88a9-11eb-b86e-cb3577c30dae/file-1kmg8tioy.png)

Dr's of PQ : $$3\lambda  - 5, - 2\lambda  + 2,\lambda  - 1$$

Dr's of y lines are (3, $$-$$2, 1)

Since $$PQ \bot $$ line

$$3(3\lambda  - 5) - 2( - 2\lambda  + 2) + 1(\lambda  - 1) = 0$$

$$\lambda  = {{10} \over 7}$$

$$P\left( {{{16} \over 7},{8 \over 7},{{10} \over 7}} \right)$$

$$21(\alpha  + \beta  + \gamma ) = 21\left( {{{34} \over 7}} \right) = 102$$

</details>

---

### Q264. (JEE MAIN 2021 · easy)

Consider the three planes

P_{1} : 3x + 15y + 21z = 9,

P_{2} : x $$-$$ 3y $$-$$ z = 5, and 

P_{3} : 2x + 10y + 14z = 5

Then, which one of the following is true?

A. P_{1} and P_{2} are parallel.
B. P_{1}, P_{2} and P_{3} all are parallel.
C. P_{1} and P_{3} are parallel.
D. P_{2} and P_{3} are parallel.

**Answer:** C

<details><summary>Solution</summary>

P_{1} : 3x + 15y + 21z = 9,

P_{2} : x $$-$$ 3y $$-$$ z = 5

P_{3} : x + 5y + 7z = 5/2

$$ \therefore $$ P_{1} and P_{3} are parallel.

</details>

---

### Q265. (JEE MAIN 2021 · medium)

If (1, 5, 35), (7, 5, 5), (1, $$\lambda$$, 7) and (2$$\lambda$$, 1, 2) are coplanar, then the sum of all possible values of $$\lambda$$ is :

A. $$ - {{44} \over 5}$$
B. $$ - {{39} \over 5}$$
C. $${{44} \over 5}$$
D. $${{39} \over 5}$$

**Answer:** C

<details><summary>Solution</summary>

A(1, 5, 35), B(7, 5, 5), C(1, $$\lambda$$, 7), D(2$$\lambda$$, 1, 2)

$$\overrightarrow {AB} $$ = 6$$\widehat i$$ $$-$$ 30$$\widehat k$$, 

$$\overrightarrow {BC} $$ = $$-$$6$$\widehat i$$ ($$\lambda$$ $$-$$ 5)$$\widehat j$$ + 2$$\widehat k$$,

$$\overrightarrow {CD} $$ = (2$$\lambda$$ $$-$$ 1)$$\widehat i$$ + (1 $$-$$ $$\lambda$$)$$\widehat j$$ $$-$$ 5$$\widehat k$$

Points are coplanar

$$ \Rightarrow 0 = \left| {\matrix{
   6 & 0 & { - 30}  \cr 
   { - 6} & {\lambda  - 5} & 2  \cr 
   {2\lambda  - 1} & {1 - \lambda } & { - 5}  \cr 

 } } \right|$$

= 6($$-$$5$$\lambda$$ + 25 $$-$$ 2 + 2$$\lambda$$) $$-$$ 30($$-$$6 + 6$$\lambda$$ $$-$$ (2$$\lambda$$^{2} $$-$$ $$\lambda$$ $$-$$ 10$$\lambda$$ + 5))

= 6($$-$$3$$\lambda$$ + 23) $$-$$ 30($$-$$2$$\lambda$$^{2} + 11$$\lambda$$ $$-$$ 5 $$-$$ 6 + 6$$\lambda$$)

= 6($$-$$3$$\lambda$$ + 23) $$-$$ 30($$-$$2$$\lambda$$^{2} + 17$$\lambda$$ $$-$$11)

= 6($$-$$3$$\lambda$$ + 23 + 10$$\lambda$$^{2} $$-$$ 85$$\lambda$$ + 55)

= 6(10$$\lambda$$^{2} $$-$$ 88$$\lambda$$ + 78) = 12(5$$\lambda$$^{2} $$-$$ 44$$\lambda$$ + 39)

$$ \Rightarrow $$ 0 = 12(5$$\lambda$$^{2} $$-$$ 44$$\lambda$$ + 39)

$$ \Rightarrow $$ 5$$\lambda$$^{2} $$-$$ 44$$\lambda$$ + 39 = 0

this quadratic equation has two values $$\lambda$$_{1} and $$\lambda$$_{2}

$$ \therefore $$ $$\lambda$$_{1} + $$\lambda$$_{2} = $${{44} \over 5}$$

</details>

---

### Q266. (JEE MAIN 2021 · medium)

A plane passes through the points A(1, 2, 3), B(2, 3, 1) and C(2, 4, 2). If O is the origin and P is (2, $$-$$1, 1), then the projection of $$\overrightarrow {OP} $$ on this plane is of length :

A. $$\sqrt {{2 \over 7}} $$
B. $$\sqrt {{2 \over 5}} $$
C. $$\sqrt {{2 \over 3}} $$
D. $$\sqrt {{2 \over 11}} $$

**Answer:** D

<details><summary>Solution</summary>

A(1, 2, 3), B(2, 3, 1), C(2, 4, 2), O(0, 0, 0)

Equation of plane passing through A, B, C will be

$$\left| {\matrix{
   {x - 1} & {y - 2} & {z - 3}  \cr 
   {2 - 1} & {3 - 2} & {1 - 3}  \cr 
   {2 - 1} & {4 - 2} & {2 - 3}  \cr 

 } } \right| = 0$$

$$ \Rightarrow \left| {\matrix{
   {x - 1} & {y - 2} & {z - 3}  \cr 
   1 & 1 & { - 2}  \cr 
   1 & 2 & { - 1}  \cr 

 } } \right| = 0$$

$$ \Rightarrow (x - 1)( - 1 + 4) - (y - 2)( - 1 + 2) + (z - 3)(2 - 1) = 0$$

$$ \Rightarrow (x - 1)(3) - (y - 2)(1) + (z - 3)(1) = 0$$

$$ \Rightarrow 3x - 3 - y + 2 + z - 3 = 0$$

$$ \Rightarrow 3x - y + z - 4 = 0$$, is the required plane.

Now, O(0, 0, 0) & P(2, $$-$$1, 1)

![](https://imagex.cdn.examgoal.net/1kr00pfkb/cb1ee15c-86c0-4982-9e1b-f07d84176055/6ecc9db0-e2ba-11eb-bdd2-7fe09049309d/file-1kr00pfkc.png)

Plane is $$3x - y + z - 4 = 0$$

O' & P' are foot of perpendiculars.

For O'

$${{x - 0} \over 3} = {{y - 0} \over { - 1}} = {{z - 0} \over 1} = {{ - (0 - 0 + 0 - 4)} \over {9 + 1 + 1}}$$

$${x \over 3} = {y \over { - 1}} = {z \over 1} = {4 \over {11}}$$

$$ \Rightarrow O'\left( {{{12} \over {11}},{{ - 4} \over {11}},{4 \over {11}}} \right)$$

for P'

$${{x - 2} \over 3} = {{y + 1} \over { - 1}} = {{z - 1} \over 1} = {{ - (3(2) - ( - 1) + 1 - 4)} \over {9 + 1 + 1}}$$

$${{x - 2} \over 3} = {{y + 1} \over { - 1}} = {{z - 1} \over 1} = \left( {{{ - 4} \over {11}}} \right)$$

$$P'\left( {{{ - 12} \over {11}} + 2,{4 \over {11}} - 1,{{ - 4} \over {11}} + 1} \right)$$

$$ \Rightarrow P'\left( {{{10} \over {11}},{{ - 7} \over {11}},{7 \over {11}}} \right)$$

$$O'P' = \sqrt {{{\left( {{{10} \over {11}} - {{12} \over {11}}} \right)}^2} + {{\left( {{{ - 7} \over {11}} + {4 \over {11}}} \right)}^2} + {{\left( {{7 \over {11}} - {4 \over {11}}} \right)}^2}} $$

$$ \Rightarrow O'P' = {1 \over {11}}\sqrt {4 + 9 + 9} $$

$$ \Rightarrow O'P' = {{\sqrt {22} } \over {11}}$$

$$ \Rightarrow O'P' = {{\sqrt 2  \times \sqrt {11} } \over {11}}$$

$$ \Rightarrow O'P' = \sqrt {{2 \over {11}}} $$

</details>

---

### Q267. (JEE MAIN 2021 · medium)

The equation of the line through the point (0, 1, 2) and perpendicular to the line 

$${{x - 1} \over 2} = {{y + 1} \over 3} = {{z - 1} \over { - 2}}$$ is :

A. $${x \over 3} = {{y - 1} \over { - 4}} = {{z - 2} \over 3}$$
B. $${x \over 3} = {{y - 1} \over 4} = {{z - 2} \over { - 3}}$$
C. $${x \over { - 3}} = {{y - 1} \over 4} = {{z - 2} \over 3}$$
D. $${x \over 3} = {{y - 1} \over 4} = {{z - 2} \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

$${{x - 1} \over 2} = {{y + 1} \over 3} = {{z - 1} \over { - 2}} = \lambda $$

Any point on this line $$(2\lambda  + 1,3\lambda  - 1, - 2\lambda  + 1)$$

![](https://imagex.cdn.examgoal.net/1kreebwme/d85c9773-07e8-44be-9386-fc5e24606685/af8c4860-eaa2-11eb-a7ea-ab6bba998c7f/file-1kreebwmf.png)

Direction ratio of given line $$(2,3, - 2)$$

Direction ratio of line to be found $$(2\lambda  + 1,3\lambda  - 2, - 2\lambda  - 1)$$

$$ \therefore $$ $${\overrightarrow d _1}\,.\,{\overrightarrow d _2} = 0$$

$$ \Rightarrow $$ $$\lambda  = 2/17$$

Direction ratio of line $$(21, - 28, - 21) \equiv (3, - 4, - 3) \equiv ( - 3,4,3)$$

</details>

---

### Q268. (JEE MAIN 2021 · medium)

Let $$\alpha$$ be the angle between the lines whose direction cosines satisfy the equations l + m $$-$$ n = 0 and l^{2} + m^{2} $$-$$ n^{2} = 0. Then the value of sin^{4}$$\alpha$$ + cos^{4}$$\alpha$$ is :

A. $${{3 \over 8}}$$
B. $${{3 \over 4}}$$
C. $${{1 \over 2}}$$
D. $${{5 \over 8}}$$

**Answer:** D

<details><summary>Solution</summary>

$${l^2} + {m^2} + {n^2} = 1$$

$$ \therefore $$ $$2{n^2} = 1 $$ ($$ \because $$ l^{2} + m^{2} $$-$$ n^{2} = 0)

$$\Rightarrow n =  \pm {1 \over {\sqrt 2 }}$$

$$ \therefore $$ $${l^2} + {m^2} = {1 \over 2}$$ & $$l + m = {1 \over {\sqrt 2 }}$$

$$ \Rightarrow {1 \over 2} - 2lm = {1 \over 2}$$

$$ \Rightarrow lm = 0$$ or $$m = 0$$

$$ \therefore $$ $$l = 0,m = {1 \over {\sqrt 2 }}$$ or $$l = {1 \over {\sqrt 2 }}$$

$$ < 0,{1 \over {\sqrt 2 }},{1 \over {\sqrt 2 }} > $$ or $$ < {1 \over {\sqrt 2 }},0,{1 \over {\sqrt 2 }} > $$

$$ \therefore $$ $$\cos \alpha  = 0 + 0 + {1 \over 2} = {1 \over 2}$$

$$ \therefore $$ $${\sin ^4}\alpha  + {\cos ^4}\alpha  = 1 - {1 \over 2}{\sin ^2}(2\alpha ) = 1 - {1 \over 2}.{3 \over 4} = {5 \over 8}$$

</details>

---

### Q269. (JEE MAIN 2021 · medium)

Let a, b$$ \in $$R. If the mirror image of the point P(a, 6, 9) with respect to the line 

$${{x - 3} \over 7} = {{y - 2} \over 5} = {{z - 1} \over { - 9}}$$ is (20, b, $$-$$a$$-$$9), then | a + b |, is equal to :

A. 88
B. 90
C. 86
D. 84

**Answer:** A

<details><summary>Solution</summary>

Given, P(a, 6, 9)

Equation of line $${{x - 3} \over 7} = {{y - 2} \over 5} = {{z - 1} \over { - 9}}$$

Image of point P with respect to line is point Q(20, b, $$-$$a $$-$$9)

Mid-point of P and Q = $$\left( {{{a + 20} \over 2},{{6 + b} \over 2},{{ - a} \over 2}} \right)$$

This point lies on line

$$\therefore$$ $${{{{a + 20} \over 2} - 3} \over 7} = {{{{6 + b} \over 2} - 2} \over 5} = {{{{ - a} \over 2} - 1} \over { - 9}}$$

$$ \Rightarrow {{a + 14} \over {14}} = {{b + 2} \over {10}} = {{a + 2} \over {18}}$$

$$ \Rightarrow {{a + 14} \over {14}} = {{a + 2} \over {18}}$$ and $${{b + 2} \over {10}} = {{a + 2} \over {18}}$$

Solving, we get a = $$-$$ 56, b = $$-$$ 32

$$\therefore$$ $$\left| {a + b} \right| = \left| { - 56 - 32} \right| = 88$$

</details>

---

### Q270. (JEE MAIN 2021 · medium)

The vector equation of the plane passing through the intersection

 of the planes $$\overrightarrow r .\left( {\widehat i + \widehat j + \widehat k} \right) = 1$$ and $$\overrightarrow r .\left( {\widehat i - 2\widehat j} \right) =  - 2$$, and the point (1, 0, 2) is :

A. $$\overrightarrow r .\left( {\widehat i + 7\widehat j + 3\widehat k} \right) = {7 \over 3}$$
B. $$\overrightarrow r .\left( {\widehat i + 7\widehat j + 3\widehat k} \right) = 7$$
C. $$\overrightarrow r .\left( {3\widehat i + 7\widehat j + 3\widehat k} \right) = 7$$
D. $$\overrightarrow r .\left( {\widehat i - 7\widehat j + 3\widehat k} \right) = {7 \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

Given, point (1, 0, 2)

Equation of plane = 

$$\overrightarrow r\,.\,(\widehat i + \widehat j + \widehat k) = 1$$ and $$\overrightarrow r\,.\,(\widehat i - 2\widehat j) =  - 2$$

Equation of plane passing through the intersection of given planes is

$$[\overrightarrow r\,.\,(\widehat i + \widehat j + \widehat k) - 1] + \lambda [\overrightarrow r\,.\,(\widehat i - 2\widehat j) + 2] = 0$$

$$\because$$ This plane passes through point (1, 0, 2) i.e., 

vector $$(\widehat i + 2\widehat k)$$

$$\therefore$$ $$[(\widehat i + 2\widehat k)\,.\,(\widehat i + \widehat j + \widehat k) - 1] + \lambda [(\widehat i + 2\widehat k)\,.\,(\widehat i - 2\widehat j) + 2] = 0$$

$$ \Rightarrow (3 - 1) + \lambda (1 + 2) = 0$$

$$ \Rightarrow 2 + \lambda  \times 3 = 0$$

$$ \Rightarrow \lambda  =  - 2/3$$

Hence, equation of required plane is

$$[\overrightarrow r\,.\,(\widehat i + \widehat j + \widehat k) - 1] + \left( {{{ - 2} \over 3}} \right)[\overrightarrow r\,.\,(\widehat i - 2\widehat j) + 2] = 0$$

$$ \Rightarrow $$  $$3[\overrightarrow r\,.\,(\widehat i + \widehat j + \widehat k) - 1] - 2[\overrightarrow r\,.\,(\widehat i - 2\widehat j) + 2] = 0$$

$$ \Rightarrow $$  $$\overrightarrow r\,.\,(\widehat i + 7\widehat j + 3\widehat k) = 7$$

</details>

---

### Q271. (JEE MAIN 2021 · medium)

The equation of the plane passing through the point (1, 2, -3) and perpendicular to the
planes 

3x + y - 2z = 5 and 2x - 5y - z = 7, is :

A. 6x - 5y + 2z + 10 =0
B. 3x - 10y - 2z + 11 = 0
C. 6x - 5y - 2z - 2 = 0
D. 11x + y + 17z + 38 = 0

**Answer:** D

<details><summary>Solution</summary>

Given, equation of planes are

3x + y - 2z = 5 

2x - 5y - z = 7

and point ( 1, 2, 3).

Normal vector of required plane = n = $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & 1 & { - 2}  \cr 
   2 & { - 5} & { - 1}  \cr 

 } } \right|$$

= $${\widehat i}$$(-1 - 10) - $${\widehat j}$$( -3 + 4) + $${\widehat k}$$( -15 - 2)

= -11$${\widehat i}$$ - $${\widehat j}$$ - 17$${\widehat k}$$

Now, the equation of plane passing through (1, 2, -3) having normal
vector -11$${\widehat i}$$ - $${\widehat j}$$ - 17$${\widehat k}$$ is

-[11(x - 1) + (y - 2) + 17(z + 3)] = 0

$$ \Rightarrow $$ 11x + y + 17z + 38 = 0

</details>

---

### Q272. (JEE MAIN 2021 · medium)

The distance of the point (1, 1, 9) from the point of intersection of the line
$${{x - 3} \over 1} = {{y - 4} \over 2} = {{z - 5} \over 2}$$
and the plane x + y + z = 17 is :

A. $$19\sqrt 2 $$
B. $$2\sqrt {19} $$
C. 38
D. $$\sqrt {38} $$

**Answer:** D

<details><summary>Solution</summary>

Given, P(1, 1, 9).

Equation of plane x + y + z = 17

Equation of line $$\Rightarrow$$ $${{x - 3} \over 1} = {{y - 4} \over 2} = {{z - 5} \over 2}$$

$$\Rightarrow$$ $${{x - 3} \over 1} = {{y - 4} \over 2} = {{z - 5} \over 2} = \lambda $$ (let)

$$\Rightarrow$$ x = $$\lambda$$ + 3; y = 2$$\lambda$$ + 4; z = 2$$\lambda$$ + 5

$$\therefore$$ The point we have is ($$\lambda$$ + 3, 2$$\lambda$$ + 4, 2$$\lambda$$ + 5).

$$\because$$ This point lies on the plane x + y + z = 17.

$$\therefore$$ $$\lambda$$ + 3 + 2$$\lambda$$ + 4 + 2$$\lambda$$ + 5 = 17

$$\Rightarrow$$ $$\lambda$$ = 1

$$\therefore$$ The coordinate of point is (4, 6, 7)

$$\therefore$$ Required distance between (1, 1, 9) and (4, 6, 7) is

$$ = \sqrt {{{(4 - 1)}^2} + {{(6 - 1)}^2} + {{(7 - 9)}^2}} $$

$$ = \sqrt {9 + 25 + 4}  = \sqrt {38} $$

</details>

---

### Q273. (JEE MAIN 2021 · medium)

Suppose, the line $${{x - 2} \over \alpha } = {{y - 2} \over { - 5}} = {{z + 2} \over 2}$$ lies on the plane $$x + 3y - 2z + \beta  = 0$$. Then $$(\alpha  + \beta )$$ is equal to _______.


**Answer:** 7

<details><summary>Solution</summary>

Given equation of line

$${{x - 2} \over \alpha } = {{y - 2} \over { - 5}} = {{z + 2} \over 2}$$ ...... (i)

and plane x + 3y $$-$$ 2z + $$\beta$$ = 0 ...... (ii)

Line (i) passes through (2, 2, $$-$$2)

which lies on plane (ii).

$$\therefore$$ 2 + 6 + 4 + $$\beta$$ = 0 $$\Rightarrow$$ $$\beta$$ = $$-$$ 12

Also, given line is perpendicular to normal of the plane

$$\alpha$$(1) $$-$$ 5(3) + 2($$-$$2) = 0 $$\Rightarrow$$ $$\alpha$$ = 19

$$\therefore$$ $$\alpha$$ + $$\beta$$ = 19 + (-12) = 19 - 12 = 7

</details>

---

### Q274. (JEE MAIN 2021 · medium)

The square of the distance of the point of intersection 

of the line $${{x - 1} \over 2} = {{y - 2} \over 3} = {{z + 1} \over 6}$$ and the plane $$2x - y + z = 6$$ from the point ($$-$$1, $$-$$1, 2) is __________.


**Answer:** 61

<details><summary>Solution</summary>

$${{x - 1} \over 2} = {{y - 2} \over 3} = {{z + 1} \over 6} = \lambda $$

$$x = 2\lambda  + 1,y = 3\lambda  + 2,z = 6\lambda  - 1$$

for point of intersection of line & plane

$$2(2\lambda  + 1) - (3\lambda  + 2) + (6\lambda  - 1) = 6$$

$$7\lambda  = 7 \Rightarrow \lambda  = 1$$

point : (3, 5, 5)

(distance)^{2} = $${(3 + 1)^2} + {(5 + 1)^2} + {(5 - 2)^2}$$

$$ = 16 + 36 + 9 = 61$$

</details>

---

### Q275. (JEE MAIN 2021 · medium)

Let S be the mirror image of the point Q(1, 3, 4) with respect to the plane 2x $$-$$ y + z + 3 = 0 and let R(3, 5, $$\gamma$$) be a point of this plane. Then the square of the length of the line segment SR is ___________.


**Answer:** 72

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ktsskxkt/a2ddf348-3ced-4a2c-b24f-19e3b7649302/d239fad0-1a25-11ec-a0b7-9b5a0860a9f1/file-1ktsskxku.jpeg) 

Since R(3, 5, $$\gamma$$) lies on the plane 2x $$-$$ y + z + 3 = 0. 

Therefore, 6 $$-$$ 5 + $$\gamma$$ + 3 = 0

$$\Rightarrow$$ $$\gamma$$ = $$-$$4

Now, 

dr's of line QS are 2, $$-$$1, 1

equation of line QS is 

$${{x - 1} \over 2} = {{y - 3} \over { - 1}} = {{z - 4} \over 1} = \lambda $$ (say)

$$ \Rightarrow F(2\lambda  + 1, - \lambda  + 3,\lambda  + 4)$$

F lies in the plane

$$ \Rightarrow 2(2\lambda  + 1) - ( - \lambda  + 3) + (\lambda  + 4) + 3$$ = 0

$$ \Rightarrow 4\lambda  + 2 + \lambda  - 3 + \lambda  + 7 = 0$$

$$ \Rightarrow 6\lambda  + 6 = 0 \Rightarrow \lambda  =  - 1$$

$$\Rightarrow$$ F($$-$$1, 4, 3)

Since, F is mid-point of QS.

Therefore, coordinated of S are  ($$-$$3, 5, 2).

So, SR = $$\sqrt {36 + 0 + 36}  = \sqrt {72} $$

SR^{2} = 72.

</details>

---

### Q276. (JEE MAIN 2021 · medium)

Let Q be the foot of the perpendicular from the point P(7, $$-$$2, 13) on the plane containing the lines $${{x + 1} \over 6} = {{y - 1} \over 7} = {{z - 3} \over 8}$$ and $${{x - 1} \over 3} = {{y - 2} \over 5} = {{z - 3} \over 7}$$. Then (PQ)^{2}, is equal to ___________.


**Answer:** 96

<details><summary>Solution</summary>

Containing the line $$\left| {\matrix{
   {x + 1} & {y - 1} & {z - 3}  \cr 
   6 & 7 & 8  \cr 
   3 & 5 & 7  \cr 

 } } \right| = 0$$

$$9(x + 1) - 18(y - 1) + 9(z - 3) = 0$$

$$x - 2y + z = 0$$

$$PQ = \left| {{{7 + 4 + 13} \over {\sqrt 6 }}} \right| = 4\sqrt 6 $$

$$P{Q^2} = 96$$

</details>

---

### Q277. (JEE MAIN 2021 · medium)

Let the line L be the projection of the line $${{x - 1} \over 2} = {{y - 3} \over 1} = {{z - 4} \over 2}$$ in the plane x $$-$$ 2y $$-$$ z = 3. If d is the distance of the point (0, 0, 6) from L, then d^{2} is equal to _______________.


**Answer:** 26

<details><summary>Solution</summary>

To find the projection let's find the foot of perpendicular from $(1,3$,
4) to plane $x-2 y-z=3$

![](https://app-content.cdn.examgoal.net/image/1lfg2ca35/20453aa3-5bf8-445c-837d-c8b6d848626f/8ecab100-c6b2-11ed-b4b3-b306e87ca523/file-1lfg2ca36.png)

$$
\begin{aligned}
& \frac{x-1}{1}=\frac{y-3}{-2}=\frac{z-4}{-1}=\lambda_1 \\\\
& \left(\lambda_1+1\right)-2\left(-2 \lambda_1+3\right)-\left(-\lambda_1+4\right)=3 \\\\
& \Rightarrow 6 \lambda_1=12 \Rightarrow \lambda_1=2
\end{aligned}
$$

So, foot of perpendicular from $(1,3,4)$ to plane $x-2 y-z=3$ is $A$ $(3,-1,2)$.

Let us also find the intersection point of the plane and line

$$
\begin{gathered}
\frac{x-1}{2}=\frac{y-3}{1}=\frac{z-4}{2}=\lambda_2 \\\\
\left(2 \lambda_2+1\right)-2\left(\lambda_2+3\right)-\left(2 \lambda_2+4\right)=3-2 \lambda_2=12 \Rightarrow \lambda_2=-6
\end{gathered}
$$

The intersection point of the plane and line is $B(-11,-3,-8)$ Line passing through $A$ and $B$ is

$$
\begin{aligned}
& \frac{x-3}{-14}=\frac{y+1}{-2}=\frac{z-2}{-10}=\mu \\\\
& \frac{x-3}{7}=\frac{y+1}{1}=\frac{z-2}{5}=\mu
\end{aligned}
$$

Now, let's find the distance from $O(0,0,6)$ to this line $L$.

Let's say $C(7 \mu+3, \mu-1,5 \mu+2)$ is any point on $L$. Then,

$$
\begin{aligned}
& \{(7 \mu+3)-0\} \cdot 7+\{(\mu-1)-0\} \cdot 1+\{(5 \mu+2)-6\} \cdot 5=0 \\\\
& \Rightarrow 49 \mu+21+\mu-1+25 \mu-20=0 \Rightarrow \mu=0 \\\\
& \therefore C(3,-1,2) \\\\
& \text { Distance }=\sqrt{(3-0)^2+(-1-0)^2+(2-6)^2}=\sqrt{26} \\\\
& d^2=26
\end{aligned}
$$

</details>

---

### Q278. (JEE MAIN 2021 · medium)

The distance of the point P(3, 4, 4) from the point of intersection of the line joining the points. Q(3, $$-$$4, $$-$$5) and R(2, $$-$$3, 1) and the plane 2x + y + z = 7, is equal to ______________.


**Answer:** 7

<details><summary>Solution</summary>

$$\overrightarrow {QR} : - {{x - 3} \over 1} = {{y + 4} \over { - 1}} = {{z + 5} \over { - 6}} = r$$

$$ \Rightarrow (x,y,z) \equiv (r + 3, - r - 4, - 6r - 5)$$

Now, satisfying it in the given plane.

We get r = $$-$$2

so, required point of intersection is T(1, $$-$$2, 7).

Hence, PT = 7.

</details>

---

### Q279. (JEE MAIN 2021 · medium)

Let a plane P pass through the point (3, 7, $$-$$7) and contain the line, $${{x - 2} \over { - 3}} = {{y - 3} \over 2} = {{z + 2} \over 1}$$. If distance of the plane P from the origin is d, then d^{2} is equal to ______________.


**Answer:** 3

<details><summary>Solution</summary>

$$\overrightarrow {BA}  = (\widehat i + 4\widehat j - 5\widehat k)$$

$$\overrightarrow {BA}  \times \overrightarrow l  = \overrightarrow n  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   { - 3} & 2 & 1  \cr 
   1 & 4 & { - 5}  \cr 

 } } \right|$$

$$a\widehat i + b\widehat j + c\widehat k =  - 14\widehat i - \widehat j(14) + \widehat k( - 14)$$

a = 1, b = 1, c = 1

Plane is (x $$-$$ 2) + (y $$-$$ 3) + (z + 2) = 0

$$ \Rightarrow $$ x + y + z $$-$$ 3 = 0

$$ \therefore $$ d = $$\sqrt 3 $$ $$\Rightarrow$$ d^{2} = 3

</details>

---

### Q280. (JEE MAIN 2021 · medium)

If the lines $${{x - k} \over 1} = {{y - 2} \over 2} = {{z - 3} \over 3}$$ and 
$${{x + 1} \over 3} = {{y + 2} \over 2} = {{z + 3} \over 1}$$ are co-planar, then the value of k is _____________.


**Answer:** 1

<details><summary>Solution</summary>

$$\left| {\matrix{
   {k + 1} & 4 & 6  \cr 
   1 & 2 & 3  \cr 
   3 & 2 & 1  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ $$(k + 1)[2 - 6] - 4[1 - 9] + 6[2 - 6] = 0$$

$$ \Rightarrow $$ $$k = 1$$

</details>

---

### Q281. (JEE MAIN 2021 · medium)

Let P be a plane passing through the points (1, 0, 1), (1, $$-$$2, 1) and (0, 1, $$-$$2). Let a vector $$\overrightarrow a  = \alpha \widehat i + \beta \widehat j + \gamma \widehat k$$ be such that $$\overrightarrow a $$ is parallel to the plane P, perpendicular to $$(\widehat i + 2\widehat j + 3\widehat k)$$ and $$\overrightarrow a \,.\,(\widehat i + \widehat j + 2\widehat k) = 2$$, then $${(\alpha  - \beta  + \gamma )^2}$$ equals ____________.


**Answer:** 81

<details><summary>Solution</summary>

Equation of plane :

$$\left| {\matrix{
   {x - 1} & {y - 0} & {z - 1}  \cr 
   {1 - 1} & 2 & {1 - 1}  \cr 
   {1 - 0} & {0 - 1} & {1 + 2}  \cr 

 } } \right| = 0$$

$$ \Rightarrow 3x - z - 2 = 0$$

$$\overrightarrow a  = \alpha \widehat i + \beta \widehat j + \gamma \widehat k$$ || to 3x $$-$$ z $$-$$ 2 = 0

$$ \Rightarrow 3\alpha  - 8 = 0$$ ..... (1)

$$\overrightarrow a  \bot \widehat i + \widehat j + 3\widehat k$$

$$ \Rightarrow \alpha  + 2\beta  + 3\gamma = 0$$ ...... (2)

$$\overrightarrow a .(\widehat i + \widehat j + 2\widehat k) = 0$$

$$\Rightarrow$$ $$\alpha$$ + $$\beta$$ + 2$\gamma$ = 2 ........ (3)

On solving 1, 2 & 3

$$\alpha$$ = 1, $$\beta$$ = $$-$$5, $\gamma$ = 3

So, ($$\alpha$$ $$-$$ $$\beta$$ + $\gamma$)^{2} = 81

</details>

---

### Q282. (JEE MAIN 2021 · medium)

Let the mirror image of the point (1, 3, a) with respect to the plane $$\overrightarrow r .\left( {2\widehat i - \widehat j + \widehat k} \right) - b = 0$$ be ($$-$$3, 5, 2). Then, the value of | a + b | is equal to ____________.


**Answer:** 1

<details><summary>Solution</summary>

Given equation of plane in vector form is $$\overrightarrow r \,.\,(2\widehat i - \widehat j + \widehat k) - b = 0$$

![](https://app-content.cdn.examgoal.net/image/1l3b0s96m/cc9e3c18-ff43-4aab-b277-327a534afd5b/f4fd09e0-d659-11ec-9a06-bd4ec5b93eb4/file-1l3b0s96n.png)

Its Cartesian form will be

$$2x - y + z = b$$ ...... (i)

$$\because$$ R is the mid-point of PQ.

$$\therefore$$ $$R \equiv {{P + Q} \over 2} \Rightarrow R \equiv \left( { - 1,4,{{a + 2} \over 2}} \right)$$

$$\because$$ R lies on the plane (i).

$$\therefore$$ $$ - 2 - 4 + {{a + 2} \over 2} = b \Rightarrow a + 2 = 2b + 12$$

$$ \Rightarrow a = 2b + 10$$ ....... (ii)

$$\because$$ Direction ratio's of QP is $$(1 - ( - 3),3 - 5,a - 2)$$

i.e. $$(4, - 2,a - 2)$$

and direction ratios of normal to the given plane are (2, $$-$$1, 1)

$$\because$$ n and QP are parallel.

$$\therefore$$ $${2 \over 4} = {{ - 1} \over { - 2}} = {1 \over {a - 2}}$$

$$\therefore$$ $$a - 2 = 2 \Rightarrow a = 4$$

From Eq. (ii), b = $$-$$3

$$\therefore$$ $$|a + b| = |4 - 3| = |1| = 1$$

</details>

---

### Q283. (JEE MAIN 2021 · medium)

Let P be a plane containing the line $${{x - 1} \over 3} = {{y + 6} \over 4} = {{z + 5} \over 2}$$ and parallel to the line $${{x - 1} \over 4} = {{y - 2} \over { - 3}} = {{z + 5} \over 7}$$. If the point (1, $$-$$1, $$\alpha$$) lies on the plane P, then the value of |5$$\alpha$$| is equal to ____________.


**Answer:** 38

<details><summary>Solution</summary>

Equation of required plane is $$\left| {\matrix{
   {x - 1} & {y + 6} & {z + 5}  \cr 
   3 & 4 & 2  \cr 
   4 & { - 3} & 7  \cr 

 } } \right| = 0$$

Since, (1, $$-$$1, $$\alpha$$) lies on it,

So, replace x by 1, y by ($$-$$1) and z and $$\alpha$$.

$$\left| {\matrix{
   0 & 5 & {\alpha  + 5}  \cr 
   3 & 4 & 2  \cr 
   4 & { - 3} & 7  \cr 

 } } \right| = 0$$

$$ \Rightarrow 5\alpha  + 38 = 0 \Rightarrow 5\alpha  =  - 38$$

$$\therefore$$ $$\left| {5\alpha } \right| = \left| { - 38} \right| = 38$$

</details>

---

### Q284. (JEE MAIN 2021 · medium)

Let the plane ax + by + cz + d = 0 bisect the line joining the points (4, $$-$$3, 1) and (2, 3, $$-$$5) at the right angles. If a, b, c, d are integers, then the 
minimum value of (a^{2} + b^{2} + c^{2} + d^{2}) is _________.


**Answer:** 28

<details><summary>Solution</summary>

Normal of plane = $$\overrightarrow {PQ}  =  - 2\widehat i + 6\widehat j - 6\widehat k$$

a = $$-$$2, b = 6, c = $$-$$6

& equation of plane is 

$$-$$2x + 6y $$-$$ 6z + d = 0

$$ M(3,0, - 2)$$ is the midpoint of the line  which present on the plane

which satisfy the plane

$$ \therefore $$ d = $$-$$6

![](https://imagex.cdn.examgoal.net/1kq5ld1p4/a1a58d6a-99e1-4d22-ada6-bbcd7d33e355/e9f55580-d1fe-11eb-b164-fbc945a8b343/file-1kq5ld1p5.png)

Now equation of plane is

$$-$$2x + 6y $$-$$ 6z $$-$$ 6 = 0

x $$-$$ 3y + 3z + 3 = 0

$$ \Rightarrow $$ (a^{2} + b^{2} + c^{2} + d^{2})_{min} = 1^{2} + 9 + 9 + 9 = 28

</details>

---

### Q285. (JEE MAIN 2021 · medium)

The equation of the planes parallel to the plane x $$-$$ 2y + 2z $$-$$ 3 = 0 which are at unit distance from the point (1, 2, 3) is ax + by + cz + d = 0. If (b $$-$$ d) = k(c $$-$$ a), then the positive value of k is :


**Answer:** 4

<details><summary>Solution</summary>

The equation of the planes parallel to the plane x $$-$$ 2y + 2z $$-$$ 3 = 0

$$x - 2y + 2z + \lambda  = 0$$

Now given

$$d = {{\left| {1 - 4 + 6 + \lambda } \right|} \over {\sqrt 9 }} = 1$$

$$\left| {\lambda  + 3} \right| = 3$$

$$\lambda  + 3 =  \pm 3 \Rightarrow \lambda  = 0, - 6$$

So planes are : $$x - 2y + 2z - 6 = 0$$

and $$x - 2y + 2z = 0$$

$$b - d =  - 2 + 6 = 4$$

$$c - a = 2 - 1 = 1$$

$$ \therefore $$ $$  {{b - d} \over {c - a}} = k$$

$$ \Rightarrow k = 4$$

</details>

---

### Q286. (JEE MAIN 2021 · medium)

Let P be an arbitrary point having sum of the squares of the distances from the planes x + y + z = 0, lx $$-$$ nz = 0 and x $$-$$ 2y + z = 0, equal to 9. If the locus of the point P is x^{2} + y^{2} + z^{2} = 9, then the value of l $$-$$ n is equal to _________.


**Answer:** 0

<details><summary>Solution</summary>

Let point P is ($$\alpha$$, $$\beta$$, $$\gamma$$)

$${\left( {{{\alpha  + \beta  + \gamma } \over {\sqrt 3 }}} \right)^2} + {\left( {{{l\alpha  - n\gamma } \over {\sqrt {{l^2} + {n^2}} }}} \right)^2} + {\left( {{{\alpha  - 2\beta  + \gamma } \over {\sqrt 6 }}} \right)^2} = 9$$

Locus is $${{{{(x + y + z)}^2}} \over 3} + {{{{(\ln  - nz)}^2}} \over {{l^2} + {n^2}}} + {{{{(x - 2y + z)}^2}} \over 6} = 9$$

$${x^2}\left( {{1 \over 2} + {{{l^2}} \over {{l^2} + {n^2}}}} \right) + {y^2} + {z^2}\left( {{1 \over 2} + {{{n^2}} \over {{l^2} + {n^2}}}} \right) + 2zx\left( {{1 \over 2} - {{\ln } \over {{l^2} + {n^2}}}} \right) - 9 = 0$$

Since its given that $${x^2} + {y^2} + {z^2} = 9$$

After solving l = n,

then, l $$-$$ n = 0

</details>

---

### Q287. (JEE MAIN 2021 · medium)

If the equation of the plane passing through the line of intersection of the planes 2x $$-$$ 7y + 4z $$-$$ 3 = 0, 3x $$-$$ 5y + 4z + 11 = 0 and the point ($$-$$2, 1, 3) is ax + by + cz $$-$$ 7 = 0, then the value of 2a + b + c $$-$$ 7 is ____________.


**Answer:** 4

<details><summary>Solution</summary>

Equation of plane can be written using family of planes : P_{1} + $$\lambda$$P_{2} = 0

(2x $$-$$ 7y + 4z $$-$$ 3) + $$\lambda$$ (3x $$-$$ 5y + 4z + 11) = 0

It passes through ($$-$$2, 1, 3)

$$ \therefore $$ ($$-$$4 + 7 + 12 $$-$$ 3) + $$\lambda$$ ($$-$$6 $$-$$ 5 + 12 + 11) = 0

$$-$$2 + $$\lambda$$ (12) = 0

$$\lambda$$ = $${1 \over 6}$$.

$$ \therefore $$ 12x $$-$$ 42y + 24z $$-$$ 18 + 3x $$-$$ 5y + 4z + 11 = 0

15x $$-$$ 47y + 28z $$-$$ 7 = 0

$$ \therefore $$ a = 15, b = $$-$$47, c = 28

$$ \therefore $$ 2a + b + c $$-$$ 7 = 30 $$-$$ 47 + 28 $$-$$ 7 = 4

</details>

---

### Q288. (JEE MAIN 2021 · medium)

If the distance of the point (1, $$-$$2, 3) from the plane x + 2y $$-$$ 3z + 10 = 0 measured parallel to the line, $${{x - 1} \over 3} = {{2 - y} \over m} = {{z + 3} \over 1}$$ is $$\sqrt {{7 \over 2}} $$, then the value of |m| is equal to _________.


**Answer:** 2

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ko9sfyle/24ee6592-d318-4dda-b1c9-8d46cb3facf4/4ebb7c20-acb5-11eb-bf54-c57ad44d0811/file-1ko9sfylf.jpg)

Given line L,

$${{x - 1} \over 3} = {{2 - y} \over m} = {{z + 3} \over 1}$$

$$ \Rightarrow $$ $${{x - 1} \over 3} = {{y - 2} \over -m} = {{z + 3} \over 1}$$

$$ \therefore $$ D.R of line = <3, -m, 1>

D.R of parallel line PQ will also be same.

$$ \therefore $$ Equation of line PQ,

$${{x - 1} \over 3} = {{y + 2} \over { - m}} = {{z - 3} \over 1} = \lambda $$

Pt. $$Q(3\lambda  + 1, - m\lambda  - 2,\lambda  + 3)$$ lie on plane

$$(3\lambda  + 1) + 2( - m\lambda  - 2) - 3(\lambda  + 3) + 10 = 0$$

$$ \Rightarrow 3\lambda  - 2m\lambda  - 3\lambda  + 1 - 4 - 9 + 10 = 0$$

$$ \Rightarrow  - 2m\lambda  = 2$$

$$m\lambda  =  - 1 \Rightarrow \lambda  =  - {1 \over m}$$

$$Q\left[ { - {3 \over m} + 1, - 1, - {1 \over m} + 3} \right]$$

Given, $$PQ = \sqrt {{7 \over 2}} $$

$$ \Rightarrow $$ $$\sqrt {{{\left( { - {3 \over m}} \right)}^2} + 1 + {{\left( { - {1 \over m}} \right)}^2}}  = \sqrt {{7 \over 2}} $$

$$ \Rightarrow {{10 + {m^2}} \over {{m^2}}} = {7 \over 2}$$

$$ \Rightarrow 20 + 2{m^2} = 7{m^2}$$

$$ \Rightarrow $$ $${m^2} = 4 \Rightarrow |m| = 2$$

</details>

---

### Q289. (JEE MAIN 2021 · medium)

Let ($$\lambda$$, 2, 1) be a point on the plane which passes through the point (4, $$-$$2, 2). If the plane is perpendicular to the line joining the points ($$-$$2, $$-$$21, 29) and ($$-$$1, $$-$$16, 23), then $${\left( {{\lambda  \over {11}}} \right)^2} - {{4\lambda } \over {11}} - 4$$ is equal to __________.


**Answer:** 8

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kmg9piy1/efa677eb-f860-4aa1-9442-4ec275322f9d/1911d190-88ad-11eb-b86e-cb3577c30dae/file-1kmg9piy2.png)

$$\overrightarrow {AB}  \bot \overrightarrow {PQ} $$

$$\left[ {(4 - \lambda )\widehat i - 4\widehat j + \widehat k} \right].\left[ { + \widehat i + 5\widehat j - 6\widehat k} \right] = 0$$

$$4 - \lambda  - 20 - 6 = 0$$

$$ \Rightarrow $$ $$\lambda $$ = -22

Now, $${\lambda  \over {11}} =  - 2$$

$$ \Rightarrow {\left( {{\lambda  \over {11}}} \right)^2} - {{4\lambda } \over {11}} - 4$$

$$ \Rightarrow 4 + 8 - 4 = 8$$

</details>

---

### Q290. (JEE MAIN 2021 · medium)

A line 'l' passing through origin is perpendicular to the lines

$${l_1}:\overrightarrow r  = (3 + t)\widehat i + ( - 1 + 2t)\widehat j + (4 + 2t)\widehat k$$

$${l_2}:\overrightarrow r  = (3 + 2s)\widehat i + (3 + 2s)\widehat j + (2 + s)\widehat k$$

If the co-ordinates of the point in the first octant on 'l_{2}‘ at a distance of $$\sqrt {17} $$ from the point of intersection of 'l' and 'l_{1}' are (a, b, c) then 18(a + b + c) is equal to ___________.


**Answer:** 44

<details><summary>Solution</summary>

$${l_1}:\overrightarrow r  = (3 + t)\widehat i + ( - 1 + 2t)\widehat j + (4 + 2t)\widehat k$$

$${l_1}:{{x - 3} \over 1} = {{y + 1} \over 2} = {{z - 4} \over 2} \Rightarrow $$ D.R. of $${l_1} = 1,2,2$$

$${l_2}:\overrightarrow r  = (3 + 2s)\widehat i + (3 + 2s)\widehat j + (2 + s)\widehat k$$

$${l_2}:{{x - 3} \over 2} = {{y - 3} \over 2} = {{z - 2} \over 1} \Rightarrow $$ D.R. of $${l_2} = 2,2,1$$

D.R. of l is $$ \bot $$ to l_{1} & k_{2}

$$ \therefore $$ D.R. of $$l\,||\,({l_1} \times {l_2}) \Rightarrow ( - 2,3 - 2)$$

$$ \therefore $$ Equation of $$l:{x \over 2} = {y \over { - 3}} = {z \over 2}$$

Solving l & l_{1}

$$(2\lambda , - 3\lambda ,2\lambda ) = (\mu  + 3,2\mu  - 1,2\mu  + \mu )$$

$$ \Rightarrow 2\lambda  = \mu  + 3$$

$$ - 3\lambda  = 2\mu  - 1$$

$$2\lambda  = 2\mu  + 4$$

$$ \Rightarrow \mu  + 3 = 2\mu  + 4$$

$$\mu  =  - 1$$

$$\lambda  = 1$$

$$P(2, - 3,2)$$ {intersection point}

Let, $$Q(2v + 3,2v + 3,v + 2)$$ be point on l_{2}

Now, $$PQ = \sqrt {{{(2v + 3 - 2)}^2} + {{(2v + 3 + 3)}^2} + {{(v + 2 - 2)}^2}}  = \sqrt {17} $$

$$ \Rightarrow {(2v + 1)^2} + {(2v + 6)^2} + {(v)^2} = 17$$

$$ \Rightarrow 9{v^2} + 28v + 36 + 1 - 17 = 0$$

$$ \Rightarrow 9{v^2} + 28v + 20 = 0$$

$$ \Rightarrow 9{v^2} + 18v + 10v + 20 = 0$$

$$ \Rightarrow (9v + 10)(v + 2) = 0$$

$$ \Rightarrow v =  - 2$$ (rejected), $$ - {{10} \over 9}$$ (accepted)

$$Q\left( {3 - {{20} \over 9},3 - {{20} \over 9},2 - {{10} \over 9}} \right)$$

$$\left( {{7 \over 9},{7 \over 9},{8 \over 9}} \right)$$

$$ \therefore $$ $$18(a + b + c)$$

$$ = 18\left( {{7 \over 9},{7 \over 9},{8 \over 9}} \right)$$

$$ = 44$$

</details>

---

### Q291. (JEE MAIN 2021 · medium)

Let $$\lambda$$ be an integer. If the shortest distance between the lines 

x $$-$$ $$\lambda$$ = 2y $$-$$ 1 = $$-$$2z and x = y + 2$$\lambda$$ = z $$-$$ $$\lambda$$ is $${{\sqrt 7 } \over {2\sqrt 2 }}$$, then the value of | $$\lambda$$ | is _________.


**Answer:** 1

<details><summary>Solution</summary>

$${{x - \lambda } \over 1} = {{y - {1 \over 2}} \over {{1 \over 2}}} = {z \over { - {1 \over 2}}}$$

$${{x - \lambda } \over 2} = {{y - {1 \over 2}} \over 1} = {2 \over { - 1}}$$ ....... (1)

Point on line = $$\left( {\lambda ,{1 \over 2},0} \right)$$

$${x \over 1} = {{y + 2\lambda } \over 1} = {{z - \lambda } \over 1}$$ ....... (2)

Point on line = $$(0, - 2\lambda ,\lambda )$$

Distance between skew lines $$ = {{\left[ {{{\overrightarrow a }_2} - {{\overrightarrow a }_1}{{\overrightarrow b }_1}{{\overrightarrow b }_2}} \right]} \over {\left| {{{\overrightarrow b }_1} \times {{\overrightarrow b }_2}} \right|}}$$

$$\left| {\matrix{
   \lambda  & {{1 \over 2} + 2\lambda } & { - \lambda }  \cr 
   2 & 1 & { - 1}  \cr 
   1 & 1 & 1  \cr 

 } } \right|$$

$$\overline {\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   2 & 1 & { - 1}  \cr 
   1 & 1 & 1  \cr 

 } } \right|} $$

$$ = {{\left| { - 5\lambda  - {3 \over 2}} \right|} \over {\sqrt {14} }} = {{\sqrt 7 } \over {2\sqrt 2 }}$$

$$ = |10\lambda  + 3| = 7 \Rightarrow \lambda  =  - 1$$

$$ \Rightarrow |\lambda | = 1$$

</details>

---

### Q292. (JEE MAIN 2020 · medium)

A plane P meets the coordinate axes at A, B
and C respectively. The centroid of $$\Delta $$ABC is
given to be (1, 1, 2). Then the equation of the
line through this centroid and perpendicular to
the plane P is :

A. $${{x - 1} \over 1} = {{y - 1} \over 1} = {{z - 2} \over 2}$$
B. $${{x - 1} \over 2} = {{y - 1} \over 1} = {{z - 2} \over 1}$$
C. $${{x - 1} \over 2} = {{y - 1} \over 2} = {{z - 2} \over 1}$$
D. $${{x - 1} \over 1} = {{y - 1} \over 2} = {{z - 2} \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

Let, Equation of plane is

$${x \over a} + {y \over b} + {z \over c}$$ = 1

A = ($$a$$, 0, 0) B
= (0, b, 0), C
= (0, 0, c)

$$ \therefore $$ Centroid = $$\left( {{a \over 3},{b \over 3},{c \over 3}} \right)$$ = (1, 1, 2)

$$ \Rightarrow $$ $$a$$ = 3, b = 3, c = 6

$$ \therefore $$ Plane : $${x \over 3} + {y \over 3} + {z \over 6}$$ = 1

$$ \Rightarrow $$ 2x + 2y + z = 6

The equation of the
line through this centroid (1, 1, 2) and 
perpendicular to
the plane 2x + 2y + z = 6 is :

$${{x - 1} \over 2} = {{y - 1} \over 2} = {{z - 2} \over 1}$$

</details>

---

### Q293. (JEE MAIN 2020 · medium)

The shortest distance between the lines

$${{x - 1} \over 0} = {{y + 1} \over { - 1}} = {z \over 1}$$ 

and x + y + z + 1 = 0, 2x – y + z
+ 3 = 0 is :

A. 1
B. $${1 \over 2}$$
C. $${1 \over {\sqrt 2 }}$$
D. $${1 \over {\sqrt 3 }}$$

**Answer:** D

<details><summary>Solution</summary>

Plane through line of intersection is

x + y + z + 1 + $$\lambda $$ (2x –y + z + 3) = 0

It should be parallel to given line $${{x - 1} \over 0} = {{y + 1} \over { - 1}} = {z \over 1}$$

$$ \therefore $$ 0(1 + 2$$\lambda $$) - 1(1 - $$\lambda $$) + 1(1 + $$\lambda $$) = 0 $$ \Rightarrow $$ $$\lambda $$ = 0

$$ \therefore $$ Required Plane : x + y + z + 1 = 0

Shortest distance of (1, –1, 0) from this plane

= $${{\left| {1 - 1 + 0 + 1} \right|} \over {\sqrt {{1^2} + {1^2} + {1^2}} }}$$ = $${1 \over {\sqrt 3 }}$$

</details>

---

### Q294. (JEE MAIN 2020 · medium)

If for some $$\alpha $$ $$ \in $$ R, the lines

L_{1} : $${{x + 1} \over 2} = {{y - 2} \over { - 1}} = {{z - 1} \over 1}$$ and

L_{2} : $${{x + 2} \over \alpha } = {{y + 1} \over {5 - \alpha }} = {{z + 1} \over 1}$$ are coplanar,

then the line L_{2}
 passes through the point :

A. (10, 2, 2)
B. (2, –10, –2)
C. (10, –2, –2)
D. (–2, 10, 2)

**Answer:** B

<details><summary>Solution</summary>

L_{1} : $${{x + 1} \over 2} = {{y - 2} \over { - 1}} = {{z - 1} \over 1}$$ and

L_{2} : $${{x + 2} \over \alpha } = {{y + 1} \over {5 - \alpha }} = {{z + 1} \over 1}$$ are coplanar.

$$ \therefore $$ $$\left| {\matrix{
   1 & 3 & 2  \cr 
   2 & { - 1} & 1  \cr 
   \alpha  & {5 - \alpha } & 1  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ –1(–1 + $$\alpha $$ - 5) + 3(2 - $$\alpha $$) - 2(10 - 2$$\alpha $$ + $$\alpha $$) = 0

$$ \Rightarrow $$ 6 - $$\alpha $$ + 6 - 3$$\alpha $$ + 2$$\alpha $$ - 20 = 0

$$ \Rightarrow $$ –8 –2$$\alpha $$ = 0

$$ \Rightarrow $$ $$\alpha $$ = -4

$$ \therefore $$ Equation of L_{2} : $${{x + 2} \over { - 4}} = {{y + 1} \over 9} = {{z + 1} \over 1}$$

Check options (2, –10, –2) lies on L_{2}.

</details>

---

### Q295. (JEE MAIN 2020 · medium)

If (a, b, c) is the image of the point (1, 2, -3) in

 the line $${{x + 1} \over 2} = {{y - 3} \over { - 2}} = {z \over { - 1}}$$,  then a + b + c is :

A. 1
B. 2
C. 3
D. -1

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kkf4xw1b/c50b73db-d741-48d4-bd7c-397d7a3423e5/3c9a2ff0-6075-11eb-81da-cfbaf2241254/file-1kkf4xw1c-320w.png)

Equation of line :  $${{x + 1} \over 2} = {{y - 3} \over { - 2}} = {z \over { - 1}}$$ = $$\lambda $$ (Assume)

A point on line L is
= R(2$$\lambda $$ – 1, –2$$\lambda $$ + 3, –$$\lambda $$)

DR's of PR = < 2$$\lambda $$ – 2, –2$$\lambda $$ + 1, –$$\lambda $$ + 3 >

$$ \because $$ PR is perpendicular to line L

$$ \therefore $$ 2(2$$\lambda $$ –2) –2 (–2$$\lambda $$ + 1) –1 (–$$\lambda $$ + 3) = 0

$$ \Rightarrow $$ 4$$\lambda $$ – 4 + 4$$\lambda $$ – 2 + $$\lambda $$ – 3 = 0

$$ \Rightarrow $$ 9$$\lambda $$ – 9 = 0

$$ \Rightarrow $$ $$\lambda $$ = 1

$$ \therefore $$ Coordinate of foot of perpendicular = R = (1, 1, –1)

As R is the midpoint of line PQ, so

$${{a + 1} \over 2} = 1$$ $$ \Rightarrow $$ a = 1

$${{b + 2} \over 2} = 1$$ $$ \Rightarrow $$ b = 0

$${{c - 3} \over 2} =  - 1$$ $$ \Rightarrow $$ c = 1

$$ \therefore $$ a + b + c = 2

</details>

---

### Q296. (JEE MAIN 2020 · medium)

The distance of the point (1, –2, 3) from

 the plane x – y + z = 5 measured parallel to 

the line $${x \over 2} = {y \over 3} = {z \over { - 6}}$$ is :

A. 7
B. 1
C. $${1 \over 7}$$
D. $${7 \over 5}$$

**Answer:** B

<details><summary>Solution</summary>

Equation of line parallel to $${x \over 2} = {y \over 3} = {z \over { - 6}}$$ passes through $$(1, - 2,3)$$ is

$${{x - 1} \over 2} = {{y + 2} \over 3} = {{z - 3} \over { - 6}} = r$$

$$x = 2r + 1$$

$$y = 3r - 2$$, 

$$z =  - 6r + 3$$

A point on whole line = (2r + 1, 3r – 2, – 6r + 3).

This point lies on plane x – y + 2 = 5

so, $$2r + 1 - 3r + 2 - 6r + 3 = 5$$

$$ \Rightarrow $$ $$r = {1 \over 7}$$

$$ \therefore $$ $$x = {9 \over 7}$$, $$y = {{ - 11} \over 7}$$, $$z = {{15} \over 7}$$

Distance is = $$\sqrt {{{\left( {{9 \over 7} - 1} \right)}^2} + {{\left( {2 - {{11} \over 7}} \right)}^2} + {{\left( {3 - {{15} \over 7}} \right)}^2}} $$

$$ = \sqrt {{{\left( {{2 \over 7}} \right)}^2} + {{\left( {{3 \over 7}} \right)}^2} + {{\left( {{6 \over 7}} \right)}^2}} $$

$$ = {1 \over 7}\sqrt {4 + 9 + 36} $$ = 1

</details>

---

### Q297. (JEE MAIN 2020 · medium)

The plane which bisects the line joining, the
points (4, –2, 3) and (2, 4, –1) at right angles
also passes through the point :

A. (4, 0, 1)
B. (0, –1, 1)
C. (0, 1, –1)
D. (4, 0, –1)

**Answer:** D

<details><summary>Solution</summary>

Direction ratios of normal to plane are < 2, –6, 4 >

 Also plane passes through (3, 1, 1)

$$ \therefore $$ Equation of plane 

2(x–3)–6(y–1)+4(z–1) = 0

$$ \Rightarrow $$ x – 3y + 2z = 2

By checking all options we can see this equation passes through (4, 0, –1)

</details>

---

### Q298. (JEE MAIN 2020 · medium)

The foot of the perpendicular drawn from the
point (4, 2, 3) to the line joining the points
(1, –2, 3) and (1, 1, 0) lies on the plane :

A. x – 2y + z = 1
B. x + 2y – z = 1
C. x – y – 2y = 1
D. 2x + y – z = 1

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kj5vv3oi/f8fad418-fde0-481e-972e-3fc23bd152e6/77b1a420-4792-11eb-b50b-250ef113c544/file-1kj5vv3oj-428w.png)

Equation of AB,

$${{x - 1} \over 0} = {{y + 2} \over 3} = {{z - 3} \over { - 3}} = \lambda $$

$$ \therefore $$ Coordinates of any point on the line (M) = $$\left( { - 3,3\lambda  - 2, - 3\lambda } \right)$$

$$\overrightarrow {PM}  =  - 3\widehat i + \left( {3\lambda  - 4} \right)\widehat j - 3\lambda \widehat k$$

$$\overrightarrow {AB}  = 3\widehat j - 3\widehat k$$

As $$\overrightarrow {PM}  \bot \overrightarrow {AB} $$

$$ \therefore $$ $$\overrightarrow {PM} .\overrightarrow {AB}  = 0$$

$$ \Rightarrow $$ $$\left( { - 3} \right).0 + \left( {3\lambda  - 4} \right)\left( 3 \right) + \left( { - 3\lambda } \right)\left( { - 3} \right)$$ = 0

$$ \Rightarrow $$ $$\lambda $$ = $${2 \over 3}$$

$$ \therefore $$ M = (1, 0, 1)

By checking each options we can see M lies on 2x + y – z = 1.

</details>

---

### Q299. (JEE MAIN 2020 · medium)

A plane passing through the point (3, 1, 1)
contains two lines whose direction ratios are 1,
–2, 2 and 2, 3, –1 respectively. If this plane also
passes through the point ($$\alpha $$, –3, 5), then
$$\alpha $$ is
equal to:

A. -10
B. 10
C. 5
D. -5

**Answer:** C

<details><summary>Solution</summary>

As normal is perpendicular to both the lines so normal vector to the plane is

$$\overrightarrow n  = \left( {\widehat i - 2\widehat j + 2\widehat k} \right) \times \left( {2\widehat i + 3\widehat j - \widehat k} \right)$$

$$\overrightarrow n  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & { - 2} & 2  \cr 
   2 & 3 & { - 1}  \cr 

 } } \right|$$

$$\overrightarrow n  = \left( {2 - 6} \right)\widehat i - \left( { - 1 - 4} \right)\widehat j + \left( {3 + 4} \right)\widehat k$$

$$\overrightarrow n  =  - 4\widehat i + 5\widehat j + 7\widehat k$$

Now equation of plane passing through (3,1,1) is

$$ \Rightarrow $$ –4(x – 3) + 5(y – 1) + 7(z – 1) = 0

$$ \Rightarrow $$ –4x + 12 + 5y – 5 + 7z – 7 = 0

$$ \Rightarrow $$ –4x + 5y + 7z = 0    ...(1)

Plane is also passing through ($$\alpha $$, –3, 5) so this point satisfies the equation of plane so put in equation (1)

–4$$\alpha $$ + 5 × (–3) + 7 × (5) = 0

$$ \Rightarrow $$ –4$$\alpha $$ – 15 + 35 = 0

$$  \Rightarrow\alpha $$ = 5

</details>

---

### Q300. (JEE MAIN 2020 · medium)

The plane passing through the points (1, 2, 1),

(2, 1, 2) and parallel to the line, 2x = 3y, z = 1

also passes through the point :

A. (0, 6, –2)
B. (–2, 0, 1)
C. (0, –6, 2)
D. (2, 0 –1)

**Answer:** B

<details><summary>Solution</summary>

Equation of plane passing through (2, 1, 2)

a(x $$-$$ 2) + b(y $$-$$ 1) + c(z $$-$$ 2) = 0 ......(1)

As point (1, 2, 1) also passes through the plane, so it satisfy the equation, 

a(1 $$-$$ 2) + b(2 $$-$$ 1) + c(1 $$-$$ 2) = 0

$$ \Rightarrow $$ $$-$$a + b $$-$$ c = 0 ....(2)

Given line 2x = 3y and z = 1,

So, symmetric form of the line

$${x \over 3} = {y \over 2} = {{z - 1} \over 0}$$

$$ \therefore $$ Direction ratio of this line is (3, 2, 0) and Direction ration of plane = (a, b, c)

As plane is parallel to the line so the normal of the plane is perpendicular to the line.

$$ \therefore $$ Dot product of direction ratio = 0

3a + 2b + 0(c) = 0 .....(3)

Equation of plane, 

$$\left| {\matrix{
   {x - 2} & {y - 1} & {z - 2}  \cr 
   { - 1} & 1 & { - 1}  \cr 
   3 & 2 & 0  \cr 

 } } \right| = 0$$

$$ \Rightarrow 3(1 - y + 2 - z) - 2( - x + 2 + z - 2) = 0$$

$$ \Rightarrow 9 - 3y - 3z + 2x - 2z = 0$$

$$ \Rightarrow 2x - 3y - 5z + 9 = 0$$

By checking all options you can see ($$-$$2, 0, 1) satisfy the equation.

</details>

---

### Q301. (JEE MAIN 2020 · medium)

The mirror image of the point (1, 2, 3) in a plane
is

 $$\left( { - {7 \over 3}, - {4 \over 3}, - {1 \over 3}} \right)$$. Which of the following
points lies on this plane ?

A. (1, –1, 1)
B. (–1, –1, –1)
C. (–1, –1, 1)
D. (1, 1, 1)

**Answer:** A

<details><summary>Solution</summary>

Let A(1, 2, 3), B$$\left( { - {7 \over 3}, - {4 \over 3}, - {1 \over 3}} \right)$$

$$ \therefore $$ Midpoint of AB = M =  $$\left( {{{{{ - 7} \over 3} + 1} \over 2},{{{{ - 4} \over 3} + 2} \over 2},{{{{ - 1} \over 3} + 3} \over 2}} \right)$$

= $$\left( {{{ - 2} \over 3},{1 \over 3},{4 \over 3}} \right)$$

DR of AM = $$\left( {1 + {2 \over 3},2 - {1 \over 3},3 - {4 \over 3}} \right)$$

= $$\left( {{5 \over 3},{5 \over 3},{5 \over 3}} \right)$$

= (1, 1, 1)

Equation of plane 

$$a\left( {x + {2 \over 3}} \right) + b\left( {y - {1 \over 3}} \right) + c\left( {z - {4 \over 3}} \right)$$ = 0

$$ \Rightarrow $$ $$1\left( {x + {2 \over 3}} \right) + 1\left( {y - {1 \over 3}} \right) + 1\left( {z - {4 \over 3}} \right)$$ = 0

$$ \Rightarrow $$ x + y + z = 1

$$ \therefore $$ (1, –1, 1) lies on the plane.

</details>

---

### Q302. (JEE MAIN 2020 · medium)

The shortest distance between the lines

$${{x - 3} \over 3} = {{y - 8} \over { - 1}} = {{z - 3} \over 1}$$ and

$${{x + 3} \over { - 3}} = {{y + 7} \over 2} = {{z - 6} \over 4}$$ is :

A. 3
B. $${7 \over 2}\sqrt {30} $$
C. $$3\sqrt {30} $$
D. $$2\sqrt {30} $$

**Answer:** C

<details><summary>Solution</summary>

$$\overrightarrow a $$
 = < 3, 8, 3 >

$$\overrightarrow b $$
 = < – 3, – 7, 6 >

$$\overrightarrow p $$
 = < 3, – 1, 1 >

$$\overrightarrow q $$
 = < –3, 2, 4 >

$$\overrightarrow p  \times \overrightarrow q  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & { - 1} & 1  \cr 
   { - 3} & 2 & 4  \cr 

 } } \right|$$ = < -6, -15, 3 >

Shortest distance = $$\left| {{{\left( {\overrightarrow b  - \overrightarrow a } \right).\left( {\overrightarrow p  \times \overrightarrow q } \right)} \over {\left| {\overrightarrow p  \times \overrightarrow q } \right|}}} \right|$$

= $$\left| {{{\left( { - 6, - 15,3} \right).\left( { - 6, - 15,3} \right)} \over {\sqrt {36 + 225 + 9} }}} \right|$$

= $$\left| {{{36 + 225 + 9} \over {\sqrt {36 + 225 + 9} }}} \right|$$

= $$\sqrt {270} $$ = $$3\sqrt {30} $$

</details>

---

### Q303. (JEE MAIN 2020 · medium)

Let P be a plane passing through the points (2, 1, 0), (4, 1, 1) and (5, 0, 1) and R be any point
(2, 1, 6). Then the image of R in the plane P is :

A. (4, 3, 2)
B. (6, 5, - 2)
C. (3, 4, -2)
D. (6, 5, 2)

**Answer:** B

<details><summary>Solution</summary>

Plane passing through  (2, 1, 0), (4, 1, 1) and
(5, 0, 1) is

$$\left| {\matrix{
   {x - 2} & {y - 1} & {z - 0}  \cr 
   {4 - 2} & {1 - 1} & {1 - 0}  \cr 
   {5 - 2} & {0 - 1} & {1 - 0}  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$  x + y – 2z = 3

$$ \therefore $$  Image of R(2, 1, 6) in this plane is

$${{x - 2} \over 1} = {{y - 1} \over 1} = {{z - 6} \over { - 2}} =  - 2{{\left( {2 + 1 - 12 - 3} \right)} \over {1 + 1 + 4}}$$

$$ \therefore $$ (x, y, z) = (6, 5, –2)

</details>

---

### Q304. (JEE MAIN 2020 · medium)

If the equation of a plane P, passing through the intersection of the planes, 
x + 4y - z + 7 = 0
and 3x + y + 5z = 8 is ax + by + 6z = 15 for some a, b $$ \in $$ R, then the distance of the point
(3, 2, -1) from the plane P is...........


**Answer:** 3

<details><summary>Solution</summary>

Equation of plane P is

$$(x + 4y - z + 7) + \lambda (3x + y + 5z - 8) = 0$$

$$ \Rightarrow x(1 + 3\lambda ) + y(4 + \lambda ) + z( - 1 + 5\lambda ) + (7 - 8\lambda ) = 0$$

$${{1 + 3\lambda } \over a} = {{4 + \lambda } \over b} = {{5\lambda  - 1} \over 6} = {{7 - 8\lambda } \over { - 15}}$$

$$ \therefore $$ 15 - 75$$\lambda $$ = 42 - 48$$\lambda $$

$$ \Rightarrow $$ -27 = 27$$\lambda $$

$$ \Rightarrow $$ $$\lambda $$ = -1

$$ \therefore $$ Plane is $$(x + 4y - z + 7) - 1 (3x + y + 5z - 8) = 0$$

$$ \Rightarrow $$ $$2x - 3y + 6z - 15 = 0$$

Distance of (3, 2, -1) from the plane P 

= $${{\left| {6 - 6 - 6 - 15} \right|} \over 7} = {{21} \over 7} = 3$$

</details>

---

### Q305. (JEE MAIN 2020 · medium)

Let a plane P contain two lines

$$\overrightarrow r  = \widehat i + \lambda \left( {\widehat i + \widehat j} \right)$$, $$\lambda  \in R$$ and

$$\overrightarrow r  =  - \widehat j + \mu \left( {\widehat j - \widehat k} \right)$$, $$\mu  \in R$$

If Q($$\alpha $$, $$\beta $$, $$\gamma $$) is the foot of the perpendicular
drawn from the point M(1, 0, 1) to P, then
3($$\alpha $$ + $$\beta $$ + $$\gamma $$) equals _______.


**Answer:** 5

<details><summary>Solution</summary>

Given lines,

$$\overrightarrow r  = \widehat i + \lambda (\widehat i + \widehat j)$$ parallel to $$(\widehat i + \widehat j)$$

Let, $$\overrightarrow {{n_1}}  = (\widehat i + \widehat j)$$

and $$\overrightarrow r  =  - \widehat j + \mu (\widehat j - \widehat k)$$ parallel to $$(\widehat j - \widehat k)$$

Let, $$\overrightarrow {{n_2}}  = (\widehat j - \widehat k)$$

$$ \therefore $$ Normal of plane, $$\overrightarrow n  = \overrightarrow {{n_1}}  \times \overrightarrow {{n_2}} $$

$$\overrightarrow n  = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   2 & 1 & 0  \cr 
   0 & 1 & { - 1}  \cr 

 } } \right|$$

$$ =  - \widehat i + \widehat j + \widehat k$$

Line $$\overrightarrow r  = \widehat i + \lambda (\widehat i + \widehat j)$$ is on the plane so, point on the line (1, 0, 0) will be also on the plane.

$$ \therefore $$ Equation of the plane, 

$$ - 1(x - 1) + 1(y - 0) + 1(z - 0) = 0$$

$$ \Rightarrow x - y - z - 1 = 0$$

Foot of perpendicular from (x_{1}, y_{1}, z_{1}) on the plane,

$${{x - {x_1}} \over a} = {{y - {y_1}} \over b} = {{z - {z_1}} \over c} =  - {{(a{x_1} + b{y_1} + c{z_1} + d)} \over {{a^2} + {b^2} + {c^2}}}$$

Here foot of perpendicular is drawn from M(1, 0, 1),

$$ \therefore $$ $${{x - 1} \over 1} = {{y - 0} \over { - 1}} = {{z - 1} \over { - 1}} =  - {{(1 - 0 - 1 - 1)} \over 3}$$

$$ \therefore $$ $$x - 1 = {1 \over 3} \Rightarrow x = {4 \over 3}$$

$${y \over { - 1}} = {1 \over 3} \Rightarrow y =  - {1 \over 3}$$

$${{z - 1} \over { - 1}} = {1 \over 3} \Rightarrow z = {2 \over 3}$$

According to the question,

$$x = \alpha $$, $$y = \beta $$, $$z = \gamma $$

$$ \therefore $$ $$\alpha  = {4 \over 3}$$, $$\beta  =  - {1 \over 3}$$, $$\gamma  = {2 \over 3}$$

$$ \therefore $$ $$3(\alpha  + \beta  + \gamma ) = 3\left( {{4 \over 3} - {1 \over 3} + {2 \over 3}} \right) = 5$$**

</details>

---

### Q306. (JEE MAIN 2020 · medium)

If the distance between the plane,
23x – 10y – 2z + 48 = 0 and the plane

containing the lines
$${{x + 1} \over 2} = {{y - 3} \over 4} = {{z + 1} \over 3}$$

 and
$${{x + 3} \over 2} = {{y + 2} \over 6} = {{z - 1} \over \lambda }\left( {\lambda  \in R} \right)$$

 is equal to
$${k \over {\sqrt {633} }}$$, then k is equal to ______.


**Answer:** 3

<details><summary>Solution</summary>

Required distance = perpendicular distance of plane 23x – 10y – 2z + 48 = 0 either from (–1, 3, –1) or (–3, –2, 1)

$$ \Rightarrow $$ $$\left| {{{ - 23 - 30 + 2 + 48} \over {\sqrt {{{\left( {23} \right)}^2} + {{\left( {10} \right)}^2} + {{\left( 2 \right)}^2}} }}} \right|$$ = $${k \over {\sqrt {633} }}$$

$$ \Rightarrow $$ $$\left| {{3 \over {\sqrt {633} }}} \right|$$ = $${k \over {\sqrt {633} }}$$

$$ \Rightarrow $$ k = 3

</details>

---

### Q307. (JEE MAIN 2020 · easy)

The projection of the line segment joining the
points (1, –1, 3) and (2, –4, 11) on the line
joining the points (–1, 2, 3) and (3, –2, 10)
is ____________.


**Answer:** 8

<details><summary>Solution</summary>

Let A (1, – 1, 3), B(2, – 4, 11), C (–1, 2, 3) & D (3, –2, 10)

$$ \therefore $$ $$\overrightarrow {AB}  = \widehat i - 3\widehat j + 8\widehat k$$

$$ \Rightarrow $$ $$\overrightarrow {CD}  = 4\widehat i - 4\widehat j + 7\widehat k$$

Projection of $$\overrightarrow {AB} $$ on $$\overrightarrow {CD} $$ = $${{\overrightarrow {AB} .\overrightarrow {CD} } \over {\left| {\overrightarrow {CD} } \right|}}$$

 = $${{4 + 12 + 56} \over {\sqrt {16 + 16 + 49} }}$$

 = $${{72} \over 9}$$

 = 8

</details>

---

### Q308. (JEE MAIN 2020 · medium)

If the foot of the perpendicular drawn from the point (1, 0, 3) on a line passing through ($$\alpha $$, 7, 1)
is
$$\left( {{5 \over 3},{7 \over 3},{{17} \over 3}} \right)$$, then $$\alpha $$ is equal to______.


**Answer:** 4

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk6w9kf7i/ab52a27e-4ed7-4b6e-92c8-266dd62eade7/9f7721e0-54b5-11ea-b62d-51ccc5d4afb6/file-7kd4dk6w9kf7j-487w.jpg)

Direction Ratio of PQ are

= ($${5 \over 3} - 1$$, $${7 \over 3} - 0$$, $${{17} \over 3} - 3$$)

= (2, 7, 8)

Direction ratio of line QA are

= ($$\alpha  - {5 \over 3}$$, $$7 - {7 \over 3}$$, 1 - $${{17} \over 3}$$)

= (3$$\alpha $$ – 5, 14, –14)

PQ is perpendicular to line QA

$$ \therefore $$ $$\overrightarrow {PQ} .\overrightarrow {QA} $$ = 0

$$ \Rightarrow $$ 2(3$$\alpha $$ – 5) + 7.14 + (–14).8 = 0

$$ \Rightarrow $$ $$\alpha $$ = 4

</details>

---

### Q309. (JEE ADVANCED 2020 · medium)

Let $$\alpha $$^{2} + $$\beta $$^{2} + $$\gamma $$^{2} $$ \ne $$ 0 and $$\alpha $$ + $$\gamma $$ = 1. Suppose the point (3, 2, $$-$$1) is the mirror image of the point (1, 0, $$-$$1) with respect to the plane $$\alpha $$x + $$\beta $$y + $$\gamma $$z = $$\delta $$. Then which of the following statements is/are TRUE?

A. $$\alpha $$ + $$\beta $$ = 2
B. $$\delta $$ $$-$$ $$\gamma $$ = 3
C. $$\delta $$ + $$\beta $$ = 4
D. $$\alpha $$ + $$\beta $$ + $$\gamma $$ = $$\delta $$

**Answer:** A

<details><summary>Solution</summary>

Since, the point A(3, 2, $$-$$1) is the mirror image of the point B(1, 0, $$-$$1) with respect to the plane $$\alpha $$x + $$\beta $$y + $$\gamma $$z = $$\delta $$, then

$${\alpha  \over {3 - 1}} = {\beta  \over {2 - 0}} = {\gamma  \over {( - 1) - ( - 1)}}$$

$$ \Rightarrow {\alpha  \over 1} = {\beta  \over 1} = {\gamma  \over 0} \Rightarrow \gamma  = 0$$

it is given that $$\alpha  + \gamma  = 1 \Rightarrow \alpha  = 1$$, so $$\beta  = 1$$.

And, the mid-point of AB, M(2, 1, $$-$$1) lies on the given plane, so

$$2\alpha  + \beta  - \gamma  = \delta $$

$$ \Rightarrow 2(1) + (1) - 0 = \delta  \Rightarrow \delta  = 3$$

$$ \therefore $$ $$\alpha  + \beta  = 2$$, $$\delta  - \gamma  = 0$$, $$\delta  + \beta  = 4$$.

</details>

---

### Q310. (JEE ADVANCED 2020 · hard)

Let L_{1} and L_{2} be the following straight lines.

$${L_1}:{{x - 1} \over 1} = {y \over { - 1}} = {{z - 1} \over 3}$$ and $${L_2}:{{x - 1} \over { - 3}} = {y \over { - 1}} = {{z - 1} \over 1}$$.

Suppose the straight line 

$$L:{{x - \alpha } \over l} = {{y - 1} \over m} = {{z - \gamma } \over { - 2}}$$

lies in the plane containing L_{1} and L_{2} and passes through the point of intersection of L_{1} and L_{2}. If the line L bisects the acute angle between the lines L_{1} and L_{2}, then which of the following statements is/are TRUE?

A. $$\alpha $$ $$-$$ $$\gamma $$ = 3
B. l + m = 2
C. $$\alpha $$ $$-$$ $$\gamma $$ = 1
D. l + m = 0

**Answer:** A

<details><summary>Solution</summary>

Equation of given straight lines

$${L_1}:{{x - 1} \over 1} = {y \over { - 1}} = {{z - 1} \over 3}$$

and $${L_2}:{{x - 1} \over { - 3}} = {y \over { - 1}} = {{z - 1} \over 1}$$

having vector form respectively, are

and $$\eqalign{
  & r = (\widehat i + \widehat k) + \lambda (\widehat i - \widehat j + 3\widehat k)  \cr 
  & r = (\widehat i + \widehat k) + v( - 3\widehat i - \widehat j + \widehat k) \cr} $$

$$ \because $$ $$(\widehat i - \widehat j + 3\widehat k)\,.\,( - 3\widehat i - \widehat j + \widehat k)$$

= $$-$$3 + 1 + 3 = 1 is positive,

$$ \therefore $$ Angle between supporting line vectors of lines L_{1} and L_{2} is acute, and point of intersection of given lines L_{1} and L_{2} is (1, 0, 1)

Now, vector along the acute angle bisector of vectors $$(\widehat i - \widehat j + 3\widehat k)$$ and $$( - 3\widehat i - \widehat j + \widehat k)$$ is $$(\widehat i - \widehat j + 2\widehat k)$$ or $$(\widehat i + \widehat j - 2\widehat k)$$

It is given that line 

$$L:{{x - \alpha } \over l} = {{y - 1} \over m} = {{z - \gamma } \over { - 2}}$$ is the bisector of the acute angle between the lines L_{1} and L_{2}, so

l = 1 and m = 1

and $${{I - \alpha } \over 1} = {{0 - 1} \over 1} = {{1 - \gamma } \over { - 2}}$$

$$ \Rightarrow \alpha  = 2,\,\gamma  =  - 1$$

$$ \therefore $$ $$\alpha  - \gamma  = 3,\,l + m = 2$$

</details>

---

### Q311. (JEE MAIN 2019 · medium)

The length of the perpendicular drawn from the point (2, 1, 4) to the plane containing the lines 

$$\overrightarrow r  = \left( {\widehat i + \widehat j} \right) + \lambda \left( {\widehat i + 2\widehat j - \widehat k} \right)$$ and $$\overrightarrow r  = \left( {\widehat i + \widehat j} \right) + \mu \left( { - \widehat i + \widehat j - 2\widehat k} \right)$$ is :

A. $${1 \over 3}$$
B. $${1 \over {\sqrt 3 }}$$
C. 3
D. $${\sqrt 3 }$$

**Answer:** D

<details><summary>Solution</summary>

Vector of the plane is 

$$\left| {\matrix{
   {\hat i} & {\hat j} & {\hat k}  \cr 
   1 & 2 & { - 1}  \cr 
   { - 1} & 1 & { - 2}  \cr 

 } } \right| =  - 3\hat i + 3\hat j + 3\hat k$$

Now equation of plane is 

$$ - 3x + 3y + 3z = c$$

(1, 1, 0) will satisfy the plane

$$ \Rightarrow  - 3 + 3 + 0 = c$$

$$ \Rightarrow $$ c = 0

$$  - 3x + 3y + 3z = 0$$

distance  from (2, 1, 4) is

$$ \Rightarrow \left| {{{ - 6 + 3 + 12} \over {\sqrt {27} }}} \right| = \left| {{9 \over {3\sqrt 3 }}} \right| = \sqrt 3 \,\,units$$

</details>

---

### Q312. (JEE MAIN 2019 · easy)

A plane which bisects the angle between the two given planes 2x – y + 2z – 4 = 0 and x + 2y + 2z – 2 = 0,
passes through the point :

A. (1, –4, 1)
B. (1, 4, –1)
C. (2, 4, 1)
D. (2, –4, 1)

**Answer:** D

<details><summary>Solution</summary>

Planes bisecting the given planes are

$${{2x - y + 2z - 4} \over 3} =  \pm {{x + 2y + 2z - 2} \over 3}$$

$$ \Rightarrow $$ x - 3y = 2 or 3x + y + 4z = 6

Out of the four given points in question's options only (2, -4, 1) lies on the plane 3x + y + 4z = 6

</details>

---

### Q313. (JEE MAIN 2019 · medium)

If the line $${{x - 2} \over 3} = {{y + 1} \over 2} = {{z - 1} \over { - 1}}$$
 intersects the plane 2x + 3y – z + 13 = 0 at a point P and the plane
3x + y + 4z = 16 at a point Q, then PQ is equal to :

A. $$2\sqrt 7 $$
B. 14
C. $$2\sqrt {14} $$
D. $$\sqrt {14} $$

**Answer:** C

<details><summary>Solution</summary>

$${{x - 2} \over 3} = {{y + 1} \over 2} = {{z - 1} \over { - 1}} = \lambda $$

$$A(3\lambda  + 2,2\lambda  - 1, - \lambda  + 1)$$ line on 2x + 3y -z + 13 = 0

$$ \Rightarrow 2(3\lambda  + 2) + 3(2\lambda  - 1) - ( - \lambda  + 1) + 13 = 0$$

$$ \Rightarrow 13\lambda  + 13 = 0 \Rightarrow \lambda  =  - 1$$

Now point P(-1, -3, 2) lie on 3x + y + 4z = 16

$$ \Rightarrow 3(3\lambda  + 2) + (3\lambda  + 2) + 4(3\lambda  + 2) = 16$$

$$ \Rightarrow 9\lambda  + 6 + 2\lambda  - 4\lambda  - 1 + 4 = 16$$

$$ \Rightarrow 7\lambda  = 7 \Rightarrow \lambda  = 1$$

$$ \Rightarrow $$ Q(5, 1, 0)

$$ \therefore $$ PQ = $$\sqrt {36 + 16 + 4}  = \sqrt {56}  = 2\sqrt {14} $$

</details>

---

### Q314. (JEE MAIN 2019 · medium)

A perpendicular is drawn from a point on the line $${{x - 1} \over 2} = {{y + 1} \over { - 1}} = {z \over 1}$$  to the plane x + y + z = 3 such that the
foot of the perpendicular Q also lies on the plane x – y + z = 3. Then the co-ordinates of Q are :

A. (4, 0, – 1)
B. (2, 0, 1)
C. (1, 0, 2)
D. (– 1, 0, 4)

**Answer:** B

<details><summary>Solution</summary>

$${{x - 1} \over 2} = {{y + 1} \over { - 1}} = {z \over 1} = \lambda $$

Let a point P on the line is 

(2$$\lambda $$ + 1, – $$\lambda $$ –1, + $$\lambda $$)

Foot of $${ \bot ^r}Q$$ is given by

$${{x - 2\lambda  - 1} \over 1} = {{y + \lambda  + 1} \over 1} = {{z - \lambda } \over 1} =  - {{\left( {2\lambda  - 3} \right)} \over 3}$$

$$ \therefore $$  Q lies on x + y + z = 3 & x – y + z = 3

$$ \Rightarrow $$  x + z = 3 & y = 0

$$ \therefore $$ $$y = 0 \Rightarrow \lambda  + 1 = {{ - 2\lambda  + 3} \over 3} \Rightarrow \lambda  = 0$$

$$ \therefore $$ Q is (2, 0, 1)

</details>

---

### Q315. (JEE MAIN 2019 · medium)

If the plane 2x – y + 2z + 3 = 0 has the distances
$${1 \over 3}$$
 and
$${2 \over 3}$$
 units from the planes 4x – 2y + 4z + $$\lambda $$ = 0 and
2x – y + 2z + $$\mu $$ = 0, respectively, then the maximum value of $$\lambda $$ + $$\mu $$ is equal to :

A. 13
B. 9
C. 5
D. 15

**Answer:** A

<details><summary>Solution</summary>

Distance formula

(i) $${{\left| {\lambda  - 6} \right|} \over {\sqrt {16 + 4 + 16} }} = \left| {{{\lambda  - 6} \over 6}} \right| = {1 \over 3}$$

$$ \Rightarrow $$ $$\left| {\lambda  - 6} \right| = 2$$

$$ \Rightarrow $$ $$\lambda  = 8,4$$

(ii) $${{\left| {\mu  - 3} \right|} \over {\sqrt {4 + 4 + 1} }} = {2 \over 3}$$

$$ \Rightarrow $$ $$\left| {\mu  - 3} \right| = 2$$

$$ \Rightarrow $$ $$\mu  = 5,1$$

$$ \therefore $$ $${\left( {\mu  + \lambda } \right)_{\max }} = 13$$

</details>

---

### Q316. (JEE MAIN 2019 · medium)

If the length of the perpendicular from the point ($$\beta $$, 0, $$\beta $$) ($$\beta $$ $$ \ne $$ 0) to the line,

$${x \over 1} = {{y - 1} \over 0} = {{z + 1} \over { - 1}}$$ is $$\sqrt {{3 \over 2}} $$,  then
$$\beta $$ is equal to :

A. 2
B. 1
C. -2
D. -1

**Answer:** D

<details><summary>Solution</summary>

$${x \over 1} = {{y - 1} \over 0} = {{z + 1} \over { - 1}} = p\,\,P\left( {\beta ,0,\beta } \right)$$

any point on line A = (p, 1, – p – 1)

Now, DR of AP $$ \equiv $$ < p – $$\beta $$, 1 – 0, – p – 1 – $$\beta $$ >

Which is perpendicular to line so

(p – $$\beta $$). 1 + 0.1 – 1(– p – 1 – $$\beta $$) = 0

$$ \Rightarrow $$ p – $$\beta $$ + p + 1 + $$\beta $$ = 0

$$p = {{ - 1} \over 2}$$

Point $$A\left( {{{ - 1} \over 2},1 - {1 \over 2}} \right)$$

Now, distance AP = $$\sqrt {{3 \over 2}} $$

$$ \Rightarrow A{P^2} = {3 \over 2}$$

$$ \Rightarrow {\left( {\beta  + {1 \over 2}} \right)^2} + 1 + {\left( {\beta  + {1 \over 2}} \right)^2} = {3 \over 2}$$

$$ \Rightarrow 2{\left( {\beta  + {1 \over 2}} \right)^2} = {1 \over 2}$$

$$ \Rightarrow {\left( {\beta  + {1 \over 2}} \right)^2} = {1 \over 4}$$

$$ \Rightarrow \beta  = 0, - 1,\left( {\beta  \ne 0} \right)$$

$$ \therefore \beta  =  - 1$$

</details>

---

### Q317. (JEE MAIN 2019 · medium)

If Q(0, –1, –3) is the image of the point P in the plane 3x – y + 4z = 2 and R is the point (3, –1, –2), then the
area (in sq. units) of $$\Delta $$PQR is :

A. $${{\sqrt {65} } \over 2}$$
B. $$2\sqrt {13} $$
C. $${{\sqrt {91} } \over 2}$$
D. $${{\sqrt {91} } \over 4}$$

**Answer:** C

<details><summary>Solution</summary>

Image of Q in plane

$${{\left( {x - 0} \right)} \over 3} = {{\left( {y + 1} \right)} \over { - 1}} = {{z + 3} \over { + 4}} = {{ - 2(1 - 12 - 2)} \over {9 + 1 + 16}} = 1$$

x = 3, y = –2, z = 1

P(3, –2, 1), Q(0, –1, –3), R(3, –1, –2)

Now area of $$\Delta $$PQR is

$${1 \over 2}\left| {\overline {PQ}  \times \overline {QR} } \right| = {1 \over 2}\left| {\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & { - 1} & 4  \cr 
   3 & 0 & 1  \cr 

 } } \right|} \right|$$

$$ \Rightarrow {1 \over 2}\left| {\left\{ {\widehat i( - 1) - \widehat j(3 - 12) + \widehat k(3)} \right\}} \right|$$

$$ \Rightarrow {1 \over 2}\sqrt {(1 + 81 + 9)} $$

$$ \Rightarrow {{\sqrt {91} } \over 2}$$

</details>

---

### Q318. (JEE MAIN 2019 · medium)

The vertices B and C of a $$\Delta $$ABC lie on the line, 

$${{x + 2} \over 3} = {{y - 1} \over 0} = {z \over 4}$$ such that BC = 5 units. 

Then the
area (in sq. units) of this triangle, given that the
point A(1, –1, 2), is :

A. 6
B. $$5\sqrt {17} $$
C. $$\sqrt {34} $$
D. $$2\sqrt {34} $$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jf769xsjzdvqxt4/dfa96bc2-3063-4283-a373-a206cdf271bb/f589e280-c003-11e9-bec9-eb7a83e2b7e4/file-jf769xsjzdvqxt5-680w.jpg)
Area of  $$\Delta $$ABC = $${1 \over 2} \times BC \times AD$$

Given BC = 5 so we need perpendicular
distance of A from line BC.

Let a point D on BC = (3$$\lambda $$ - 2, 1, 4$$\lambda $$)

Direction ratio of AD

3$$\lambda $$ - 3, 2, 4$$\lambda $$ - 2

 As AD perpendicular to the BC, so

DR of AD. DR of BC = 0

$$(3\lambda  - 3)3 + 2(0) + (4\lambda  - 2)4 = 0$$

$$9\lambda  - 9 + 16\lambda  - 8 = 0 \Rightarrow \lambda  = {{17} \over {25}}$$

Hence, $$D = \left( {{1 \over {25}},1,{{68} \over {25}}} \right)$$

$$\left| {\overline {AD} } \right| = \sqrt {{{\left( {{1 \over {25}} - 1} \right)}^2} + {{\left( 2 \right)}^2} + {{\left( {{{68} \over {25}} - 2} \right)}^2}} $$

$$ \Rightarrow \sqrt {{{\left( {{{ - 24} \over {25}}} \right)}^2} + 4 + {{\left( {{{18} \over {25}}} \right)}^2}} $$

$$ \Rightarrow \sqrt {{{{{\left( {24} \right)}^2} + 4{{\left( {25} \right)}^2} + {{\left( {18} \right)}^2}} \over {{{25}^2}}}} $$

$$ \Rightarrow \sqrt {{{576 + 2500 + 324} \over {{{25}^2}}}} $$

$$ \Rightarrow \sqrt {{{3400} \over {{{25}^2}}}}  \Rightarrow {{\sqrt {34} .10} \over {25}} = {{2\sqrt {34} } \over 5}$$

Area of triangle = $${1 \over 2} \times \left| {\overline {BC} } \right| \times \left| {\overline {AD} } \right|$$

= $${1 \over 2} \times 5 \times {{2\sqrt {34} } \over 5} = \sqrt {34} $$

</details>

---

### Q319. (JEE MAIN 2019 · medium)

Let P be the plane, which contains the line of
intersection of the planes, x + y + z – 6 = 0 and
2x + 3y + z + 5 = 0 and it is perpendicular to the
xy-plane. Then the distance of the point (0, 0, 256)
from P is equal to :

A. 205$$\sqrt5$$
B. 63$$\sqrt5$$
C. 11/$$\sqrt5$$
D. 17/$$\sqrt5$$

**Answer:** C

<details><summary>Solution</summary>

P_{1} : x + y + z – 6 = 0

P_{2} : 2x + 3y + z + 5 = 0

Equation of plane which passes through the line of intersection of P_{1} and P_{2} is

P_{1} + $$\lambda $$P_{2} = 0

$$ \Rightarrow $$ (x + y + z – 6) + $$\lambda $$(2x + 3y + z + 5) = 0

$$ \Rightarrow $$ (1 + 2$$\lambda $$)x + (1 + 3$$\lambda $$)y + (1 + $$\lambda $$) + (5$$\lambda $$ - 6) = 0

As the above plane is perpendicular to xy plane

$$ \therefore $$ $$\overrightarrow n .\widehat k = 0$$

$$ \Rightarrow $$ $$\left[ {\left( {2 + \lambda } \right)\widehat i + \left( {3 + \lambda } \right)\widehat j + \left( {1 + \lambda } \right)\widehat k} \right].\widehat k$$ = 0

$$ \Rightarrow $$ 1 + $$\lambda $$ = 0

$$ \Rightarrow $$ $$\lambda $$ = -1

So, equation of plane

- x - 2y - 11 = 0

$$ \Rightarrow $$ x + 2y + 11 = 0

Distance of the point (0, 0, 256) from this plane

= $$\left| {{{0 + 0 + 11} \over {\sqrt 5 }}} \right|$$ = $${{11} \over {\sqrt 5 }}$$

</details>

---

### Q320. (JEE MAIN 2019 · medium)

A plane passing through the points (0, –1, 0)
and (0, 0, 1) and making an angle $${\pi  \over 4}$$ with the
plane y – z + 5 = 0, also passes through the
point

A. $$\left( {\sqrt 2 ,1,4} \right)$$
B. $$\left(- {\sqrt 2 ,1,4} \right)$$
C. $$\left( -{\sqrt 2 ,-1,-4} \right)$$
D. $$\left( {\sqrt 2 ,-1,4} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Let ax + by + cz = 1 be the equation of the plane

it passed through point (0, –1, 0).

$$ \therefore $$ -b = 1

$$ \Rightarrow $$ b = -1

Also it passes through point (0, 0, 1)

$$ \therefore $$ c = 1

So the plane is ax - y + z = 1.

This plane an angle $${\pi  \over 4}$$ with the
plane y – z + 5 = 0.

Normal to the plane ax - y + z = 1 is

$${\overrightarrow a }$$ = $$a\widehat i - \widehat j + \widehat k$$

Normal to the plane y – z + 5 = 0 is

$${\overrightarrow b }$$ = $$\widehat j - \widehat k$$

cos $$\theta $$ = $$\left| {{{\overrightarrow a .\overrightarrow b } \over {\left| {\overrightarrow a } \right|\left| {\overrightarrow b } \right|}}} \right|$$

$$ \Rightarrow $$ $${1 \over {\sqrt 2 }}$$ = $$\left| {{{\overrightarrow a .\overrightarrow b } \over {\left| {\overrightarrow a } \right|\left| {\overrightarrow b } \right|}}} \right|$$

$$ \Rightarrow $$ $${{\left| {0 - 1 - 1} \right|} \over {\sqrt {{a^2} + 1 + 1} \sqrt {{1^2} + {1^2}} }}$$ = $${1 \over {\sqrt 2 }}$$

$$ \Rightarrow $$ $${a^2} + 2 = 4$$

$$ \Rightarrow $$ a = $$ \pm $$ $$\sqrt 2 $$

$$ \therefore $$ Equation of plane

$$ \pm $$ $$\sqrt 2 $$x - y + z = 1

Now by checking each options you can see

equation - $$\sqrt 2 $$x - y + z = 1  satisfy by the point $$\left( {\sqrt 2 ,1,4} \right)$$.

</details>

---

### Q321. (JEE MAIN 2019 · easy)

If the line, $${{x - 1} \over 2} = {{y + 1} \over 3} = {{z - 2} \over 4}$$ meets the plane,
x + 2y + 3z = 15 at a point P, then the distance of P from the origin is :

A. $${{\sqrt 5 } \over 2}$$
B. 2$$\sqrt 5$$
C. 9/2
D. 7/2

**Answer:** C

<details><summary>Solution</summary>

Let $${{x - 1} \over 2} = {{y + 1} \over 3} = {{z - 2} \over 4}$$ = $$\lambda $$

Any arbitary point on the line is P( 2$$\lambda $$ + 1, 3$$\lambda $$ - 1, 4$$\lambda $$ + 2).

This point also lies on the plane x + 2y + 3z = 15.

$$ \therefore $$ (2$$\lambda $$ + 1) + 2(3$$\lambda $$ - 1) + 3(4$$\lambda $$ + 2) = 15

$$ \Rightarrow $$ 20$$\lambda $$ = 10

$$ \Rightarrow $$ $$\lambda $$ = $${1 \over 2}$$

So point P is (2, $${1 \over 2}$$, 4).

Distance from the origin(O) of point P(2, $${1 \over 2}$$, 4) is

OP = $$\sqrt {{{\left( 2 \right)}^2} + {{\left( {{1 \over 2}} \right)}^2} + {{\left( 4 \right)}^2}} $$

= $$\sqrt {4 + {1 \over 4} + 16} $$

= $$\sqrt {{{81} \over 4}} $$

= $${9 \over 2}$$

</details>

---

### Q322. (JEE MAIN 2019 · easy)

If a point R(4, y, z) lies on the line segment joining
the points P(2, –3, 4) and Q(8, 0, 10), then the
distance of R from the origin is :

A. $$2 \sqrt {14}$$
B. $$ \sqrt {53}$$
C. $$2 \sqrt {21}$$
D. 6

**Answer:** A

<details><summary>Solution</summary>

Equation of PQ is

 $${{x - 2} \over {8 - 2}} = {{y + 3} \over {0 - \left( { - 3} \right)}} = {{z - 4} \over {10 - 4}}$$

$$ \Rightarrow $$ $${{x - 2} \over 6} = {{y + 3} \over 3} = {{z - 4} \over 6}$$

Point R (4, y, z) lies on this

$$ \therefore $$ $${{4 - 2} \over 6} = {{y + 3} \over 3} = {{z - 4} \over 6}$$

$$ \Rightarrow $$ $${1 \over 3} = {{y + 3} \over 3} = {{z - 4} \over 6}$$

y = -2 and y = 6

$$ \therefore $$ R = (4, -2, 6)

Distance of R(4, -2, 6) from the origin O(0, 0, 0) is

RO = $$\sqrt {{4^2} + {{\left( { - 2} \right)}^2} + {6^2}} $$

= $$\sqrt {56}  = 2\sqrt {14} $$

</details>

---

### Q323. (JEE MAIN 2019 · medium)

The vector equation of the plane through the line
of intersection of the planes x + y + z = 1 and 2x
+ 3y+ 4z = 5 which is perpendicular to the plane
x – y + z = 0 is :

A. $$\mathop r\limits^ \to   \times \left( {\mathop i\limits^ \wedge   - \mathop k\limits^ \wedge  } \right) - 2 = 0$$
B. $$\mathop r\limits^ \to   . \left( {\mathop i\limits^ \wedge   + \mathop k\limits^ \wedge  } \right) + 2 = 0$$
C. $$\mathop r\limits^ \to   . \left( {\mathop i\limits^ \wedge   - \mathop k\limits^ \wedge  } \right) + 2 = 0$$
D. $$\mathop r\limits^ \to   \times \left( {\mathop i\limits^ \wedge   - \mathop k\limits^ \wedge  } \right) + 2 = 0$$

**Answer:** C

<details><summary>Solution</summary>

Given,

P_{1} : x + y + z = 1

P_{1} : 2x
+ 3y + 4z = 5

Equation of the plane passing through the line
of intersection of the plane P_{1} and P_{2} is :

P_{1} + $$\lambda $$P_{2} = 0

$$ \Rightarrow $$ (x + y + z –1) + $$\lambda $$(2x + 3y + 4z – 5) = 0

$$ \Rightarrow $$ x(1 + 2$$\lambda $$) + y(1 + 3$$\lambda $$) + z(1 + 4$$\lambda $$) - 5$$\lambda $$ - 1 = 0 .....(1)

Direction Ratio (D.R) of this plane = (1 + 2$$\lambda $$, 1 + 3$$\lambda $$, 1 + 4$$\lambda $$)

Plane (1) is perpendicular to x - y + z = 0, whose D.R = (1, -1, 1)

As they are perpendicular so dot product of D.R = 0

$$ \therefore $$ (1) (1 + 2$$\lambda $$) + (–1) (1 + 3$$\lambda $$) + (1) (1 + 4$$\lambda $$) = 0

$$ \Rightarrow $$ 1 + 2$$\lambda $$ –1 – 3$$\lambda $$ + 1 + 4$$\lambda $$ = 0

$$ \Rightarrow $$ $$\lambda $$ = $$ - {1 \over 3}$$

Putting the value of $$\lambda $$ in equation (1), we get

$$ \Rightarrow $$ $${x \over 3} - {z \over 3} + {2 \over 3} = 0$$

$$ \Rightarrow $$ x - z + 2 = 0

Vector form of this plane,

$$\mathop r\limits^ \to   . \left( {\mathop i\limits^ \wedge   - \mathop k\limits^ \wedge  } \right) + 2 = 0$$

</details>

---

### Q324. (JEE MAIN 2019 · medium)

The magnitude of the projection of the vector
$$\mathop {2i}\limits^ \wedge   + \mathop {3j}\limits^ \wedge   + \mathop k\limits^ \wedge  $$ on the vector perpendicular to the plane
containing the vectors $$\mathop {i}\limits^ \wedge   + \mathop {j}\limits^ \wedge   + \mathop k\limits^ \wedge  $$ and $$\mathop {i}\limits^ \wedge   + \mathop {2j}\limits^ \wedge   + \mathop {3k}\limits^ \wedge  $$ , is :

A. $${{\sqrt 3 } \over 2}$$
B. $$\sqrt 6 $$
C. $$\sqrt {3 \over 2} $$
D. 3$$\sqrt 6 $$

**Answer:** C

<details><summary>Solution</summary>

Let vector $$\overrightarrow p $$ is perpendicular to the both vectors $$\mathop {i}\limits^ \wedge   + \mathop {j}\limits^ \wedge   + \mathop k\limits^ \wedge  $$ and $$\mathop {i}\limits^ \wedge   + \mathop {2j}\limits^ \wedge   + \mathop {3k}\limits^ \wedge  $$.

$$ \therefore $$ $$\overrightarrow p $$ = ($$\mathop {i}\limits^ \wedge   + \mathop {j}\limits^ \wedge   + \mathop k\limits^ \wedge  $$) $$ \times $$ ($$\mathop {i}\limits^ \wedge   + \mathop {2j}\limits^ \wedge   + \mathop {3k}\limits^ \wedge  $$)

= $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & 1 & 1  \cr 
   1 & 2 & 3  \cr 

 } } \right|$$

= $$\widehat i - 2\widehat j + \widehat k$$

Now a vector $$\overrightarrow a $$ = $$\mathop {2i}\limits^ \wedge   + \mathop {3j}\limits^ \wedge   + \mathop k\limits^ \wedge  $$ is given and we have to findout projection of vector $$\overrightarrow a $$ on $$\overrightarrow p $$.

$$ \therefore $$ Projection of vector  $$\overrightarrow a $$ on $$\overrightarrow p $$

= $$\left| {\overrightarrow a } \right|\cos \theta $$

= $$\left| {\overrightarrow a } \right| \times {{\overrightarrow a .\overrightarrow p } \over {\left| {\overrightarrow a } \right|\left| {\overrightarrow p } \right|}}$$

= $${{\overrightarrow a .\overrightarrow p } \over {\left| {\overrightarrow p } \right|}}$$

= $${{\left( {2\widehat i + 3\widehat j + \widehat k} \right).\left( {\widehat i - 2\widehat j + \widehat k} \right)} \over {\sqrt {1 + 4 + 1} }}$$

= $${{2 - 6 + 1} \over {\sqrt 6 }}$$

= $${{ - 3} \over {\sqrt 6 }}$$

Magnitude of projection of vector  $$\overrightarrow a $$ on $$\overrightarrow p $$

= $$\left| {{{ - 3} \over {\sqrt 6 }}} \right|$$ = $${{3 \over {\sqrt 6 }}}$$ = $${{\sqrt 3 } \over {\sqrt 2 }}$$

</details>

---

### Q325. (JEE MAIN 2019 · medium)

The equation of a plane containing the line of
intersection of the planes 2x – y – 4 = 0 and
y + 2z – 4 = 0 and passing through the point
(1, 1, 0) is :

A. x – 3y – 2z = –2
B. 2x – z = 2
C. x – y – z = 0
D. x + 3y + z = 4

**Answer:** C

<details><summary>Solution</summary>

The equation of any plane passing through the intersection of the planes 2x – y – 4 = 0 and
y + 2z – 4 = 0 is :

(2x – y – 4) + $$\lambda $$(y + 2z – 4) = 0 ........(1)

As this plane passes through (1, 1, 0) then this point satisfy the equation (1).

$$ \therefore $$ (2 – 1 – 4) + $$\lambda $$(1 + 0 – 4) = 0

$$ \Rightarrow $$ $$\lambda $$ = -1

Equation of required plane will be

(2x – y – 4) – (y + 2z – 4) = 0

$$ \Rightarrow $$ 2x – 2y – 2z = 0

$$ \Rightarrow $$ x – y – z = 0

</details>

---

### Q326. (JEE MAIN 2019 · medium)

The length of the perpendicular from the point
(2, –1, 4) on the straight line,

$${{x + 3} \over {10}}$$= $${{y - 2} \over {-7}}$$ = $${{z} \over {1}}$$
 is :

A. less than 2
B. greater than 4
C. greater than 2 but less than 3
D. greater than 3 but less than 4

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7km5fk0va3b8a/06304413-745a-44c0-8245-e1c86b28fea3/97d7cfa0-dd61-11e9-acf6-6d09a288f7f2/file-7km5fk0va3b8b-500w.jpg)

Let $${{x + 3} \over {10}}$$= $${{y - 2} \over {-7}}$$ = $${{z} \over {1}}$$ = $$\lambda $$

$$ \therefore $$ General point Q(10$$\lambda $$ - 3, -7$$\lambda $$ + 2, $$\lambda $$).

$$\overrightarrow {PQ} $$ = (10$$\lambda $$ - 5)$$\widehat i$$ + (3 - 7$$\lambda $$)$$\widehat j$$ + ($$\lambda $$ - 4)$$\widehat k$$

The vector parrallel to the given line is

= 10$$\widehat i$$ - 7$$\widehat j$$ + $$\widehat k$$

As $$\overrightarrow {PQ} $$ and (10$$\widehat i$$ - 7$$\widehat j$$ + $$\widehat k$$) are perpendicular to the each other.

$$\overrightarrow {PQ} $$ . (10$$\widehat i$$ - 7$$\widehat j$$ + $$\widehat k$$) = 0

$$ \Rightarrow $$ (10$$\lambda $$ - 5)10 + (3 - 7$$\lambda $$)(-7) + ($$\lambda $$ - 4)(1) = 0

$$ \Rightarrow $$ 100$$\lambda $$ – 50 + 49$$\lambda $$ – 21 + $$\lambda $$ – 4 = 0

$$ \Rightarrow $$ 150$$\lambda $$ = 75

$$ \Rightarrow $$ $$\lambda $$ = $${1 \over 2}$$

$$ \therefore $$ The point Q = (2, $$ - {3 \over 2}$$, $${1 \over 2}$$)

$$ \therefore $$ Length of perpendicular (PQ) = $$\sqrt {0 + {1 \over 4} + {{49} \over 4}} $$

= $$\sqrt {{{50} \over 4}}  = {5 \over {\sqrt 2 }}$$ = 3.53

</details>

---

### Q327. (JEE MAIN 2019 · medium)

Let S be the set of all real values of $$\lambda $$ such that a plane passing through the points (–$$\lambda $$^{2}, 1, 1), (1, –$$\lambda $$^{2}, 1) and (1, 1, – $$\lambda $$^{2}) also passes through the point (–1,   –1, 1). Then S is equal to :

A. {1, $$-$$1}
B. {3, $$-$$ 3}
C. $$\left\{ {\sqrt 3 } \right\}$$
D. $$\left\{ {\sqrt 3 , - \sqrt 3 } \right\}$$

**Answer:** D

<details><summary>Solution</summary>

All four points are coplanar so

$$\left| {\matrix{
   {1 - {\lambda ^2}} & 2 & 0  \cr 
   2 & { - {\lambda ^2} + 1} & 0  \cr 
   2 & 2 & { - {\lambda ^2} - 1}  \cr 

 } } \right| = 0$$

($$\lambda $$^{2} + 1)^{2} (3 $$-$$ $$\lambda $$^{2}) = 0

$$\lambda $$  = $$ \pm $$$$\sqrt 3 $$

</details>

---

### Q328. (JEE MAIN 2019 · medium)

If an angle between the line, $${{x + 1} \over 2} = {{y - 2} \over 1} = {{z - 3} \over { - 2}}$$ and the plane, $$x - 2y - kz = 3$$ is $${\cos ^{ - 1}}\left( {{{2\sqrt 2 } \over 3}} \right),$$ then a value of k is :

A. $$\sqrt {{3 \over 5}} $$
B. $$ - {5 \over 2}$$
C. $$ - {3 \over 2}$$
D. $$\sqrt {{5 \over 3}} $$

**Answer:** D

<details><summary>Solution</summary>

DR's of line are 2, 1, $$-$$2

normal vector of plane is $$\widehat i$$ $$-$$ 2$$\widehat j$$ $$-$$ k$$\widehat k$$

sin$$\alpha $$ = $${{\left( {2\widehat i + \widehat j - 2\widehat k} \right).\left( {\widehat i - 2\widehat j - k\widehat k} \right)} \over {3\sqrt {1 + 4 + {k^2}} }}$$

sin $$\alpha $$ = $${{2k} \over {3\sqrt {{k^2} + 5} }}$$         . . . . . . (1)

cos $$\alpha $$ =$${{2\sqrt 2 } \over 3}$$         . . . . .. . (2)

(1)^{2} + (2)^{2} = 1 $$ \Rightarrow $$ k^{2} = $${5 \over 3}$$

</details>

---

### Q329. (JEE MAIN 2019 · medium)

The perpendicular distance from the origin to the plane containing the two lines, 

$${{x + 2} \over 3} = {{y - 2} \over 5} = {{z + 5} \over 7}$$ and 

$${{x - 1} \over 1} = {{y - 4} \over 4} = {{z + 4} \over 7},$$ is :

A. $$6\sqrt {11} $$
B. $${{11} \over {\sqrt 6 }}$$
C. 11
D. 11$$\sqrt 6 $$

**Answer:** B

<details><summary>Solution</summary>

$$\left| {\matrix{
   i & j & k  \cr 
   3 & 5 & 7  \cr 
   1 & 4 & 7  \cr 

 } } \right|$$

= $$\widehat i$$(35 $$-$$ 28) $$-$$ $$\widehat j$$(21.7) + $$\widehat k$$(12 $$-$$ 5)

= 7$$\widehat i$$ $$-$$ 14$$\widehat j$$ + 7$$\widehat k$$

= $$\widehat i$$ $$-$$ 2$$\widehat j$$ + $$\widehat k$$

1(x + 2) $$-$$ 2(y $$-$$ 2) + 1 (z + 15) = 0

x $$-$$ 2y + z + 11 = 0

$${{11} \over {\sqrt {4 + 1 + 1} }} = {{11} \over {\sqrt 6 }}$$

</details>

---

### Q330. (JEE MAIN 2019 · medium)

A tetrahedron has vertices P(1, 2, 1), Q(2, 1, 3), R(–1, 1, 2) and O(0, 0, 0). The angle between the faces OPQ and PQR is :

A. cos^{$$-$$1}$$\left( {{{17} \over {31}}} \right)$$
B. cos^{$$-$$1}$$\left( {{{9} \over {35}}} \right)$$
C. cos^{$$-$$1}$$\left( {{{19} \over {35}}} \right)$$
D. cos^{$$-$$1}$$\left( {{7 \over {31}}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/51FMw9eWRrBAhnas0/bfGOAfakFpHg8jccPawFjJ9HvnzzW/p811bxz4OTHIM7LF6Sh8Lv/image.png)

$$\overrightarrow {OP}  \times \overrightarrow {OQ}  = \left( {\widehat i + 2\widehat j + \widehat k} \right) \times \left( {2\widehat i + \widehat j + 3\widehat k} \right)$$

= 5$$\widehat i$$ $$-$$ $$\widehat j$$ $$-$$ 3$$\widehat k$$

$$\overrightarrow {PQ}  \times \overrightarrow {PR}  = \left( {\widehat i - \widehat j + 2\widehat k} \right) \times \left( { - 2\widehat i - \widehat j + \widehat k} \right)$$

= $$\widehat i$$ $$-$$ 5$$\widehat j$$ $$-$$ 3$$\widehat k$$

cos$$\theta $$ = $${{5 + 5 + 9} \over {{{\left( {\sqrt {25 + 9 + 1} } \right)}^2}}} = {{19} \over {35}}$$

</details>

---

### Q331. (JEE MAIN 2019 · medium)

If the point (2, $$\alpha $$, $$\beta $$) lies on the plane which passes through the points (3, 4, 2) and (7, 0, 6) and is perpendicular to the plane 2x – 5y = 15, then 2$$\alpha $$ – 3$$\beta $$ is equal to

A. 12
B. 7
C. 17
D. 5

**Answer:** B

<details><summary>Solution</summary>

Normal vector of plane

$$ = \left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   2 & { - 5} & 0  \cr 
   4 & { - 4} & 5  \cr 

 } } \right|$$

$$ =  - 4\left( {5\widehat i + 2\widehat j - 3\widehat k} \right)$$

equation of plane is 

5(x $$-$$ 7) + 2y $$-$$ 3(z $$-$$ 6) = 0

5x + 2y $$-$$ 3z = 17

5 $$ \times $$ 2 + 2$$\alpha $$ $$-$$ 3$$\beta $$ = 17

$$ \therefore $$  2$$\alpha $$ $$-$$ 3$$\beta $$ = 17 $$-$$ 10 = 7

</details>

---

### Q332. (JEE MAIN 2019 · medium)

Two lines $${{x - 3} \over 1} = {{y + 1} \over 3} = {{z - 6} \over { - 1}}$$ and $${{x + 5} \over 7} = {{y - 2} \over { - 6}} = {{z - 3} \over 4}$$  intersect at the point R. The reflection of R in the xy-plane has coordinates :

A. (2, 4, 7)
B. (2, $$-$$ 4, $$-$$7)
C. (2, $$-$$ 4, 7)
D. ($$-$$ 2, 4, 7)

**Answer:** B

<details><summary>Solution</summary>

Point on L_{1} ($$\lambda $$ + 3, 3$$\lambda $$ $$-$$ 1, $$-$$$$\lambda $$ + 6)

Point on L_{2} (7$$\mu $$ $$-$$ 5, $$-$$6$$\mu $$ + 2, 4$$\mu $$ + 3

$$ \Rightarrow $$  $$\lambda $$ + 3 = 7$$\mu $$ $$-$$ 5      . . . . (i)

3$$\lambda $$ $$-$$ 1 = $$-$$6$$\mu $$ + 2       . . . .(ii)

$$ \Rightarrow $$  $$\lambda $$ = $$-$$1, $$\mu $$ = 1

point R(2, $$-$$ 4, 7)

Reflection is (2, $$-$$4, $$-$$ 7)

</details>

---

### Q333. (JEE MAIN 2019 · medium)

The plane containing the line $${{x - 3} \over 2} = {{y + 2} \over { - 1}} = {{z - 1} \over 3}$$  and also containing its projection on the plane 2x + 3y $$-$$ z = 5, contains which one of the following points ?

A. ($$-$$ 2, 2, 2)
B. (2, 2, 0)
C. (2, 0, $$-$$ 2)
D. (0, $$-$$ 2, 2)

**Answer:** C

<details><summary>Solution</summary>

The normal vector of required plane

$$ = \left( {2\widehat i - \widehat j + 3\widehat k} \right) \times \left( {2\widehat i + 3\widehat j - \widehat k} \right)$$

$$ =  - 8\widehat i + 8\widehat j + 8\widehat k$$

So, direction ratio of normal is $$\left( { - 1,1,1} \right)$$

So required plane is 

$$ - \left( {x - 3} \right) + \left( {y + 2} \right) + \left( {z - 1} \right) = 0$$

$$ \Rightarrow  - x + y + z + 4 = 0$$

Which is satisfied by $$\left( {2,0, - 2} \right)$$

</details>

---

### Q334. (JEE MAIN 2019 · medium)

The direction ratios of normal to the plane through the points (0, –1, 0) and (0, 0, 1) and making an angle $${\pi  \over 4}$$ with the plane y $$-$$ z + 5 = 0 are :

A. 2, $$-$$1, 1
B. $$2\sqrt 3 ,1, - 1$$
C. $$\sqrt 2 ,1, - 1$$
D. $$\sqrt 2 , - \sqrt 2 $$

**Answer:** C

<details><summary>Solution</summary>

Let the equation of plane be 

a(x $$-$$ 0) + b(y + 1) + c(z $$-$$ 0) = 0

It passes through (0, 0, 1) then

b + c = 0     . . . . (1)

Now cos $${\pi  \over 4}$$ = $${{a\left( 0 \right) + b\left( 1 \right) + c\left( { - 1} \right)} \over {\sqrt 2 \sqrt {{a^2} + {b^2} + {c^2}} }}$$

$$ \Rightarrow $$  a^{2} $$=$$ $$-$$ 2bc  and  b $$=$$ $$-$$ c

we get a^{2} $$=$$ 2c^{2}

$$ \Rightarrow $$  a $$=$$ $$ \pm $$ $$\sqrt 2 $$ c

$$ \Rightarrow $$  direction ratio (a, b, c) = ($$\sqrt 2 $$, $$-$$1, 1)  or  ($$\sqrt 2 $$, 1, $$-$$ 1)

</details>

---

### Q335. (JEE MAIN 2019 · easy)

On which of the following lines lies the point of intersection of the line,   $${{x - 4} \over 2} = {{y - 5} \over 2} = {{z - 3} \over 1}$$  and the plane,
x + y + z = 2 ?

A. $${{x - 4} \over 1} = {{y - 5} \over 1} = {{z - 5} \over { - 1}}$$
B. $${{x - 2} \over 2} = {{y - 3} \over 2} = {{z + 3} \over 3}$$
C. $${{x - 1} \over 1} = {{y - 3} \over 2} = {{z + 4} \over { - 5}}$$
D. $${{x + 3} \over 3} = {{4 - y} \over 3} = {{z + 1} \over { - 2}}$$

**Answer:** C

<details><summary>Solution</summary>

General point on the given line is 

x = 2$$\lambda $$ + 4

y = 2$$\lambda $$ + 5

z = $$\lambda $$ + 3

Solving with plane, 

2$$\lambda $$ + 4 + 2$$\lambda $$ + 5 + $$\lambda $$ + 3 = 2

5$$\lambda $$ + 12 = 2

5$$\lambda $$ = $$-$$ 10

$$\lambda $$ = $$-$$ 2

</details>

---

### Q336. (JEE MAIN 2019 · medium)

The plane which bisects the line segment joining the points (–3, –3, 4) and (3, 7, 6) at right angles, passes through which one of the following points ?

A. (2, 1, 3)
B. (4, $$-$$ 1, 2)
C. (4, 1, $$-$$ 2)
D. ($$-$$ 2, 3, 5)

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/FZuyuubr0SlUq1N6X/XphWIcnMcX8WefhcOew5TiM1O0s9f/TmCU4iKopyNbmovZX9AFN9/image.png)

p : 3(x $$-$$ 0) + 5(y $$-$$ 2) + 1 (z $$-$$ 5) = 0

3x + 5y + z = 15

On checking all the options, the option (4, 1, − 2)
satisfy the equation of plane.

</details>

---

### Q337. (JEE MAIN 2019 · medium)

The plane passing through the point (4, –1, 2) and parallel to the lines  $${{x + 2} \over 3} = {{y - 2} \over { - 1}} = {{z + 1} \over 2}$$  and  $${{x - 2} \over 1} = {{y - 3} \over 2} = {{z - 4} \over 3}$$ also passes through the point -

A. (1, 1, $$-$$ 1)
B. (1, 1, 1)
C. ($$-$$ 1, $$-$$ 1, $$-$$1)
D. ($$-$$ 1, $$-$$ 1, 1)

**Answer:** B

<details><summary>Solution</summary>

Let  $$\overrightarrow n $$ be the normal vector to the plane passing through (4, $$-$$1, 2) and parallel to the lines L_{1} & L_{2}

then $$\overrightarrow n $$ = $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & { - 1} & 2  \cr 
   1 & 2 & 3  \cr 

 } } \right|$$

$$ \therefore $$  $$\overrightarrow n $$ = $$ - 7\widehat i - 7\widehat j + 7\widehat k$$

$$ \therefore $$  Equation of plane is 

$$-$$ 1(x $$-$$ 4) $$-$$ 1(y + 1) + 1(z $$-$$ 2) = 0

$$ \therefore $$  x + y $$-$$ z $$-$$ 1 = 0

Now check options

</details>

---

### Q338. (JEE MAIN 2019 · medium)

Let A be a point on the line $$\overrightarrow r  = \left( {1 - 3\mu } \right)\widehat i + \left( {\mu  - 1} \right)\widehat j + \left( {2 + 5\mu } \right)\widehat k$$ and B(3, 2, 6)  be a point in the space. Then the value of $$\mu $$ for which the vector $$\overrightarrow {AB} $$  is parallel to the plane x $$-$$ 4y + 3z = 1 is -

A. $${1 \over 8}$$
B. $${1 \over 2}$$
C. $${1 \over 4}$$
D. $$-$$ $${1 \over 4}$$

**Answer:** C

<details><summary>Solution</summary>

Let point A is 

$$\left( {1 - 3\mu } \right)\widehat i + \left( {\mu  - 1} \right)\widehat j + \left( {2 + 5\mu } \right)\widehat k$$

and point B is (3, 2, 6)

then $$\overrightarrow {AB}  = \left( {2 + 3\mu } \right)\widehat i + \left( {3 - \mu } \right)\widehat j + \left( {4 - 5\mu } \right)\widehat k$$

which is parallel to the the plane x $$-$$ 4y + 3z = 1

$$ \therefore $$  2 + 3$$\mu $$ $$-$$ 12 + 4$$\mu $$ + 12 $$-$$ 15$$\mu $$ = 0

8$$\mu $$ = 2

$$\mu $$ = $${1 \over 4}$$

</details>

---

### Q339. (JEE MAIN 2019 · medium)

The equation of the plane containing the straight line $${x \over 2} = {y \over 3} = {z \over 4}$$ and perpendicular to the plane containing the straight lines $${x \over 3} = {y \over 4} = {z \over 2}$$ and $${x \over 4} = {y \over 2} = {z \over 3}$$ is :

A. x $$-$$ 2y + z = 0
B. 3x + 2y $$-$$ 3z = 0
C. x + 2y $$-$$ 2z = 0
D. 5x + 2y $$-$$ 4z = 0

**Answer:** A

<details><summary>Solution</summary>

Vector $$ \bot $$ to given plane = $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & 4 & 2  \cr 
   4 & 2 & 3  \cr 

 } } \right|$$

= $$\widehat i\left( {12 - 4} \right) - \widehat j\left( {9 - 8} \right) + \widehat k\left( {6 - 16} \right)$$

=  $$8\widehat i - \widehat j - 10\widehat k\,$$      . . . . (1)

Vector parallel to given line 

= $$2\widehat i + 3\widehat j + 4\widehat k\,\,\,\,$$      . . . (2)

Vector $$ \bot \,\,\,$$ to both (1) & (2) vector

=  $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   8 & { - 1} & { - 10}  \cr 
   2 & 3 & 4  \cr 

 } } \right|$$

=  $$\widehat i\left( { - 4 + 30} \right) - \widehat j\left( {32 + 20} \right) + \widehat k\left( {24 + 2} \right)$$

=  $$26\widehat i - 52\widehat j + 26\widehat k$$

Dr's of normal of required plane is 

(26, $$-$$52, 26)  $$ \Rightarrow $$  (1, $$-$$2, 1)

Equation of plane whose Dr's of Normal is (1, $$-$$2, 1) and passes through origin

1.(x $$-$$ 0) $$-$$ 2(y $$-$$ 0) + 1.(z $$-$$ 0) = 0

x $$-$$ 2y + z = 0

</details>

---

### Q340. (JEE MAIN 2019 · medium)

If the lines x = ay + b,   z = cy + d  and x = a'z + b',  y = c'z + d'  are perpendicular,  then :

A. ab'  +  bc'  +  1  =  0
B. cc'  +  a   +  a'  =  0
C. bb'  +  cc'  +  1  =  0
D. aa'  +  c  +  c'  =  0

**Answer:** D

<details><summary>Solution</summary>

Equation of 1^{st} line is 

$${{x - b} \over a} = {y \over 1} = {{z - d} \over c}$$

Dr's of 1^{st} line = ($$a$$, 1 , c)

Equation of 2^{nd} line is 

$${{x - b'} \over {a'}} = {{y - b'} \over {c'}} = {z \over 1}$$

Dr's of 2^{nd} line = ($$a'$$, c' , 1)

Lines are perpendicular, so the dot product of the Dr's of two lines are zero.

$$ \therefore $$ $$aa$$' + c + c' = 0

</details>

---

### Q341. (JEE MAIN 2019 · medium)

The plane through the intersection of the planes x + y + z = 1 and 2x + 3y – z  + 4 = 0 and parallel to y-axis
also passes through the point :

A. (–3, 0, -1)
B. (3, 2, 1)
C. (3, 3, -1)
D. (–3, 1, 1)

**Answer:** B

<details><summary>Solution</summary>

The equation of plane 

(x + y + z $$-$$ 1) + $$\lambda $$ (2x + 3y $$-$$ z + 4) = 0

$$ \Rightarrow $$  (1 + 2$$\lambda $$)x + (1 + 3$$\lambda $$)y + (1 $$-$$ $$\lambda $$)z + 4$$\lambda $$ $$-$$ 1 = 0

As plane is parallel to y axis so the normal vector of plane and dot product of $$\widehat j$$ is zero. 

$$ \therefore $$  1 + 3$$\lambda $$ = 0

$$ \Rightarrow $$  $$\lambda $$ = $$-$$ $${1 \over 3}$$

$$ \therefore $$  So the equation of the plane is 

x(1 $$-$$ $${2 \over 3}$$) + (1 $$-$$ $${3 \over 3}$$) y + (1 + $${1 \over 3}$$) $$-$$ $${4 \over 3}$$ $$-$$ 1 = 0

$$ \Rightarrow $$  x ($${1 \over 3}$$) + z($${4 \over 3}$$) $$-$$ $${7 \over 3}$$ = 0

$$ \Rightarrow $$  x + 4z $$-$$ 7 = 0

By checking each options you can see only point (3, 2, 1) lies on the plane.

</details>

---

### Q342. (JEE MAIN 2019 · medium)

The equation of the line passing through (–4, 3, 1), parallel 

to the plane x + 2y – z – 5 = 0 and intersecting

the line $${{x + 1} \over { - 3}} = {{y - 3} \over 2} = {{z - 2} \over { - 1}}$$ is :

A. $${{x + 4} \over 3} = {{y - 3} \over {-1}} = {{z - 1} \over 1}$$
B. $${{x + 4} \over 1} = {{y - 3} \over {1}} = {{z - 1} \over 3}$$
C. $${{x + 4} \over -1} = {{y - 3} \over {1}} = {{z - 1} \over 1}$$
D. $${{x - 4} \over 2} = {{y + 3} \over {1}} = {{z + 1} \over 4}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/gn6BRi2doa3iG1nU7/RkMldfl0fRlsq1l3VW5Y8f7h8vjb8/a68eyoMz8onQ6HjBtpUJ3V/image.png)

The line L is parallel to the plane P and intersect with line 4 at point R. 

Let the coordinate of point R is, (x_{1}, y_{1}, z_{1}) and it passes through L_{2}.

$${{{x_1} + 1} \over { - 3}} = {{{y_1} - 3} \over 2} = {{{z_1} - 2} \over { - 1}} = t$$

$$ \therefore $$&#160;&#160;&#160;x_{1} = $$-$$1 $$-$$ 3t, y_{1} = 3 + 2t, z_{1} = 2 $$-$$ t

$$\overrightarrow {AR}  = \left( {3 - 3t} \right)\widehat i + \left( {2t} \right)\widehat j + \left( {1 - t} \right)\widehat k$$

$$\overrightarrow n  = \widehat i + 2\widehat j - \widehat k$$

As $$\overrightarrow {AR} $$ and $$\overrightarrow n $$ are perpendicular  to each other, So

$$\overrightarrow {AR} $$  $$ \cdot $$  $$\overrightarrow n $$ = 0

$$ \Rightarrow $$&#160;&#160;(3 $$-$$ 3t) 1 + (2t)2 + (1 $$-$$ t) ($$-$$ 1) = 0

$$ \Rightarrow $$&#160;&#160;3 $$-$$ 3t + 4t $$-$$ 1 + t = 0

$$ \Rightarrow $$&#160;&#160;2 + 2t = 0

$$ \Rightarrow $$&#160;&#160;t = $$-$$ 1

$$ \therefore $$&#160;&#160;&#160;point R = (2, 1, 3)

$$ \therefore $$&#160;&#160;DR of line L is 

= (2 $$-$$ ($$-$$ 4), $$1$$ $$-$$ 3, 3 $$-$$ 1)

= (6, $$-$$ 2, 2)

$$ \therefore $$&#160;&#160;Equation of line is 

$${{x + 4} \over 6} = {{y - 3} \over { - 2}} = {{z - 1} \over 2}$$

or $${{x + 4} \over 3} = {{y - 3} \over { - 1}} = {{z - 1} \over 1}$$

</details>

---

### Q343. (JEE ADVANCED 2019 · hard)

Three lines $${L_1}:r = \lambda \widehat i$$, $$\lambda $$ $$ \in $$ R,

$${L_2}:r = \widehat k + \mu \widehat j$$, $$\mu $$ $$ \in $$ R and 

$${L_3}:r = \widehat i + \widehat j + v\widehat k$$, v $$ \in $$ R are given.

For which point(s) Q on L_{2} can we find a point P on L_{1} and a point R on L_{3} so that P, Q and R are collinear?

A. $$\widehat k$$
B. $$\widehat k$$ + $$\widehat j$$
C. $$\widehat k$$ + $${1 \over 2}$$$$\widehat j$$
D. $$\widehat k$$ $$-$$ $${1 \over 2}$$$$\widehat j$$

**Answer:** C

<details><summary>Solution</summary>

Given lines,

$${L_1}:r = \lambda \widehat i$$, $$\lambda $$ $$ \in $$ R .......(i)

$${L_2}:r = \widehat k + \mu \widehat j$$, $$\mu $$ $$ \in $$ R .......(ii)

and $${L_3}:r = \widehat i + \widehat j + v\widehat k$$, v $$ \in $$ R .......(iii)

Now, let the point P on L_{1} = ($$\lambda $$, 0, 0)

the point Q on L_{2} = (0, $$\mu $$, 1), and 

the point R on L_{3} = (1, 1, v)

For collinearity of points P, Q and R, there should be a non-zero scalar 'm', such that PQ = m PR

$$ \Rightarrow ( - \lambda \widehat i + \mu \widehat j + \widehat k) = m[(1 - \lambda )\widehat i + \widehat j + v\widehat k]$$

$$ \Rightarrow {\lambda  \over {\lambda  - 1}} = {\mu  \over 1} = {1 \over v}$$

$$ \Rightarrow v = {1 \over \mu }$$ and $$\lambda  = {\mu  \over {\mu  - 1}}$$

where, $$\mu  \ne 0$$ and $$\mu  \ne 1$$

$$ \Rightarrow $$ $$Q \ne \widehat k$$ and $$Q \ne \widehat k + \widehat j$$

Hence, Q can not have coordinator (0, 0, 1 ) and (0, 1, 1)

Hence, options (c) and (d) are correct.

</details>

---

### Q344. (JEE ADVANCED 2019 · hard)

Let L_{1} and L_{2} denote the lines

$$r = \widehat i + \lambda ( - \widehat i + 2\widehat j + 2\widehat k)$$, $$\lambda $$$$ \in $$ R 

and $$r = \mu (2\widehat i - \widehat j + 2\widehat k),\,\mu  \in R$$ 

respectively. If L_{3} is a line which is perpendicular to both L_{1} and L_{2} and cuts both of them, then which of the following options describe(s) L_{3}?

A. $$r = {2 \over 9}(2\widehat i - \widehat j + 2\widehat k) + t(2\widehat i + 2\widehat j - \widehat k),\,t \in R$$
B. $$r = {1 \over 3}(2\widehat i + k) + t(2\widehat i + 2\widehat j - \widehat k),\,t \in R$$
C. $$r = {2 \over 9}(4\widehat i + \widehat j + \widehat k) + t(2\widehat i + 2\widehat j - \widehat k),\,t \in R$$
D. r = $$t(2\widehat i + 2\widehat j - \widehat k)$$, $$t \in R$$

**Answer:** A

<details><summary>Solution</summary>

Given lines

$${L_1}:r = \widehat i + \lambda ( - \widehat i + 2\widehat j + 2\widehat k),\,\lambda  \in R$$ and 

$${L_2}:r = \mu (2\widehat i - \widehat j + 2\widehat k),\,\mu  \in R$$

and since line L_{3} is perpendicular to both lines L_{1} and L_{2}.

Then a vector along L_{3} will be,

$$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   { - 1} & 2 & 2  \cr 
   2 & { - 1} & 2  \cr 

 } } \right| = \widehat i(4 + 2) - \widehat j( - 2 - 4) + \widehat k(1 - 4)$$

$$ = 6\widehat i + 6\widehat j - 3\widehat k = 3(2\widehat i + 2\widehat j - \widehat k)$$ ....(i)

Now, let a general point on line L_{1}.

$$P(1 - \lambda ,\,2\lambda ,\,2\lambda )$$ and on line L_{2} as $$Q(2\mu  - \mu ,\,2\mu )$$ and let P and Q are point of intersection of lines L_{1}, L_{3} and L_{2}, L_{3}, so direction ratio's of L_{3}

$$(2\mu  + \lambda  - 1,\, - \mu  - 2\lambda ,\,\,2\mu  - 2\lambda )$$ ....(ii)

Now, $${{2\mu  + \lambda  - 1} \over 2} = {{\, - \mu  - 2\lambda } \over 2}\, = {{\,2\mu  - 2\lambda } \over 1}$$

[from Eqs. (i) and (ii)]

$$ \Rightarrow \lambda  = {1 \over 9}$$ and $$\mu  = {2 \over 3}$$

So, $$P\left( {{8 \over 9},{2 \over 9},{2 \over 9}} \right)$$ and $$Q\left( {{4 \over 9}, - {2 \over 9},{4 \over 9}} \right)$$

Now, we can take equation of line L_{3} as $$r = a + t(2\widehat i + 2\widehat j - \widehat k)$$, where a is position vector of any point on line L_{3} and possible vector of a are

$$\left( {{8 \over 9}\widehat i + {2 \over 9}\widehat j + {2 \over 9}\widehat k} \right)$$ or $$\left( {{4 \over 9}\widehat i - {2 \over 9}\widehat j + {4 \over 9}\widehat k} \right)$$ or $$\left( {{2 \over 3}\widehat i + {1 \over 3}\widehat k} \right)$$

Hence, options (a), (b) and (c) are correct.

</details>

---

### Q345. (JEE ADVANCED 2019 · medium)

Three lines are given by 

$$r = \lambda \widehat i,\,\lambda  \in R$$, 

$$r = \mu (\widehat i + \widehat j),\,\mu  \in R$$ and 

$$r = v(\widehat i + \widehat j + \widehat k),\,v\, \in R$$

Let the lines cut the plane x + y + z = 1 at the points A, B and C respectively. If the area of the triangle ABC is $$\Delta $$ then the value of (6$$\Delta $$)^{2} equals ..............


**Answer:** 0.75

<details><summary>Solution</summary>

Given three lines

$$r = \lambda \widehat i,\,\lambda  \in R$$, $$r = \mu (\widehat i + \widehat j),\,\mu  \in R$$ and $$r = v(\widehat i + \widehat j + \widehat k),\,v\, \in R$$

cuts the plane x + y + z = 1 at the points A, B and C, respectively. So, for point A, put ($$\lambda $$, 0, 0) in the plane, we get $$\lambda $$ + 0 + 0 = 1 $$ \Rightarrow $$ $$\lambda $$ = 1 $$ \Rightarrow $$ A $$ \equiv $$ (1, 0, 0).

Similarly, for point B, put ($$\mu $$, $$\mu $$, 0) in the plane, we get $$\mu $$ + $$\mu $$ + 0 = 1 $$ \Rightarrow $$ $$\mu $$ = $${1 \over 2}$$

$$ \Rightarrow $$ B $$ \equiv $$ $$\left( {{1 \over 2},{1 \over 2},0} \right)$$.

and for point C, p;ut (v, v, v) in the plane we get

v + v + v = 1 $$ \Rightarrow $$ v = $${{1 \over 3}}$$ $$ \Rightarrow $$ C $$ \equiv $$ $$\left( {{1 \over 3},{1 \over 3},{1 \over 3}} \right)$$

Now, are of $$\Delta $$ABC = $${{1 \over 2}|AB \times AC| = \Delta }$$

$$ \because $$ AB = $${ - {1 \over 2}\widehat i + {1 \over 2}\widehat j}$$,

and AC = $${ - {2 \over 3}\widehat i + {1 \over 3}\widehat j + {1 \over 3}\widehat k}$$

$$ \therefore $$ AB $$ \times $$ AC = $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   { - 1/2} & {1/2} & 0  \cr 
   { - 2/3} & {1/3} & {1/3}  \cr 

 } } \right|$$

= $$\widehat i\left( {{1 \over 6}} \right) - \widehat j\left( { - {1 \over 6}} \right) + \widehat k\left( { - {1 \over 6} + {2 \over 6}} \right)$$

$$ = {1 \over 6}(\widehat i + \widehat j + \widehat k)$$

$$ \Rightarrow |AB \times AC| = {1 \over 6}\sqrt 3  = {1 \over {2\sqrt 3 }}$$

$$ \Rightarrow \Delta  = {1 \over {4\sqrt 3 }}$$

$$ \Rightarrow {(6\Delta )^2} = 36{1 \over {16 \times 3}} = {3 \over 4} = 0.75$$

</details>

---

### Q346. (JEE MAIN 2018 · medium)

The sum of the intercepts on the coordinate axes of the plane passing through the point ($$-$$2, $$-2,$$ 2) and containing the line joining the points (1, $$-$$1, 2) and (1, 1, 1) is :

A. 4
B. $$-$$ 4
C. $$-$$ 8
D. 12

**Answer:** B

<details><summary>Solution</summary>

Equation of plane passing  through three given points is :

$$\left| {\matrix{
   {x - {x_1}} & {y - {y_1}} & {z - {z_1}}  \cr 
   {{x_2} - {x_1}} & {{y_2} - {y_1}} & {{z_2} - {z_1}}  \cr 
   {{x_3} - {x_1}} & {{y_3} - {y_1}} & {{z_3} - {z_1}}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$  $$\left| {\matrix{
   {x + 2} & {y + 2} & {z - 2}  \cr 
   {1 + 2} & { - 1 + 2} & {2 - 2}  \cr 
   {1 + 2} & {1 + 2} & {1 - 2}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$  $$\left| {\matrix{
   {x + 2} & {y + 2} & {z - 2}  \cr 
   3 & 1 & 0  \cr 
   3 & {30} & { - 1}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$  $$ - x + 3y + 6z - 8 = 0$$

$$ \Rightarrow $$  $${x \over 8} - {{3y} \over 8} - {{6z} \over 8} + {8 \over 8} = 0$$

$$ \Rightarrow $$  $${x \over 8} - {y \over {{8 \over 3}}} - {z \over {{8 \over 6}}} =  - 1$$

$$ \Rightarrow $$  $${x \over { - 8}} + {y \over {{8 \over 3}}} + {z \over {{8 \over 6}}} = 1$$

$$ \therefore $$   Sum of intercepts $$ =  - 8 + {8 \over 3} + {8 \over 6} =  - 4$$

</details>

---

### Q347. (JEE MAIN 2018 · medium)

If the angle between the lines, $${x \over 2} = {y \over 2} = {z \over 1}$$ 

and $${{5 - x} \over { - 2}} = {{7y - 14} \over p} = {{z - 3} \over 4}\,\,$$ is $${\cos ^{ - 1}}\left( {{2 \over 3}} \right),$$  then p is equal to :

A. $${7 \over 2}$$
B. $${2 \over 7}$$
C. $$-$$ $${7 \over 4}$$
D. $$-$$ $${4 \over 7}$$

**Answer:** A

<details><summary>Solution</summary>

Let $$\theta $$ be the angle between the two lines 

Here direction  cosines of $${x \over 2}$$ = $${y \over 2}$$ = $${z \over 1}$$ are 2, 2, 1

Also second line can be  written as : 

$${{x - 5} \over 2} = {{y - 2} \over {{P \over 7}}} = {{z - 3} \over 4}$$

$$ \therefore $$  its direction cosines are 2, $${{P \over 7}}$$, 4

Also, cos$$\theta $$  = $${2 \over 3}$$ (Given)

$$ \because $$ cos$$\theta $$ $$ = \left| {{{{a_1}{a_2} + {b_1}{b_2} + {c_1}{c_2}} \over {\sqrt {a_1^2 + b_1^2 + c_1^2\sqrt {a_2^2 + b_2^2 + c_2^2} } }}} \right|$$

$$ \Rightarrow $$   $${2 \over 3}$$ $$ = \left| {{{\left( {2 \times 2} \right) + \left( {2 \times {P \over 7}} \right) + \left( {1 \times 4} \right)} \over {\sqrt {{2^2} + {2^2} + {1^2}} \sqrt {{2^2} + {{{P^2}} \over {49}} + {4^2}} }}} \right|$$

           $$ = {{4 + {{2P} \over 7} + 4} \over {3 \times \sqrt {{2^2} + {{{P^2}} \over {49}} + {4^2}} }}$$

$$ \Rightarrow $$ $${\left( {4 + {P \over 7}} \right)^2} = 20 + {{{P^2}} \over {49}}$$

$$ \Rightarrow $$  16 + $${{8P} \over 7} + {{{P^2}} \over {49}}$$ = 20 + $${{{P^2}} \over {49}}$$

$$ \Rightarrow $$ $${{8P} \over 7} = 4$$ $$ \Rightarrow $$ $$P = {7 \over 2}$$

</details>

---

### Q348. (JEE MAIN 2018 · medium)

The length of the projection of the line segment joining the points (5, -1, 4) and (4, -1, 3) on the plane,
x + y + z = 7 is :

A. $$\sqrt {{2 \over 3}} $$
B. $${2 \over {\sqrt 3 }}$$
C. $${2 \over 3}$$
D. $${1 \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/rOzDWMNNxnvW48xq0/zruvru0lnDjUZsgeNq6aZOA1DDg4G/LOkNmoFuD0Pu60AvCAVcug/image.png)

PQ  is the projection of line segment AB  on the plane x + y + z = 7

P and Q are called foot of perpendicular on the plane x + y + z = 7

Let P = (x, y, z) then  

$${{x - 5} \over 1} = {{y + 1} \over 1} = {{z - 4} \over 1} = {{ - \left( {5 - 1 + 4} \right)} \over {{1^2} + {1^2} + {1^2}}}$$ 

$$ \Rightarrow \,\,\,\,x - 5 = y + 1 = z - 4 =  - {8 \over 3}$$ 

$$\therefore\,\,\,$$  x = $${7 \over 3}$$ ,  y = $$-$$ $${{11} \over 3},$$ z = $${4 \over 3}$$ 

$$\therefore\,\,\,$$ Point P = $$\left( {{7 \over 3}, - {{11} \over 3},{4 \over 3}} \right)$$ 

Let Q = (x_{1}, y_{1}, z_{1}) then 

$${{{a_1} - 4} \over 1} = {{{y_1} + 1} \over 1} = {{{z_1} - 3} \over 1} = {{ - \left( {4 - 1 + 3} \right)} \over {{1^2} + {1^2} + {1^2}}}$$

$$ \Rightarrow \,\,\,\,$$ x_{1} $$-$$ 4 = y_{1} +1= z_{1} $$-$$ 3 = $$-$$ 2

$$\therefore\,\,\,$$  x = 2, y = $$-$$ 3,  z = 1

$$\therefore\,\,\,$$  Point Q = (2, $$-$$ 3, 1) 

Now length of PQ is 

$$\sqrt {{{\left( {{7 \over 3} - 2} \right)}^2} + {{\left( { - {{11} \over 3} + 3} \right)}^2} + {{\left( {{4 \over 3} - 1} \right)}^2}} $$

$$ = \sqrt {{1 \over 9} + {4 \over 9} + {1 \over 9}} $$ 

$$ = \sqrt {{6 \over 9}} $$

$$ = \sqrt {{2 \over 3}} $$

</details>

---

### Q349. (JEE MAIN 2018 · medium)

If L_{1} is the line of intersection of the planes 2x - 2y + 3z - 2 = 0, x - y + z + 1 = 0 and L_{2} is the line of
intersection of the planes x + 2y - z - 3 = 0, 3x - y + 2z - 1 = 0, then the distance of the origin from the
plane, containing the lines L_{1} and L_{2}, is :

A. $${1 \over {\sqrt 2 }}$$
B. $${1 \over {4\sqrt 2 }}$$
C. $${1 \over {3\sqrt 2 }}$$
D. $${1 \over {2\sqrt 2 }}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/J1wk0afdrkCxep7fW/UE5MxHRugjMsQdNi5ui6KJ56jHQpv/VtHUfru962f1XSsk3hwhKg/image.png)

L_{1} is the line of intersection of plane 1 and plane 2.

L_{2} is the line of intersection of plane $$3$$ and plane 4.

Line L_{1} and L_{2} are present on plane 5.

Now we have to find the distance of origin from the plane 5.

The plane 5 is passing through the Line L_{1}, 

and L_{1} is the line of intersection of first two planes. 

$$\therefore$$ Equation of plane 5,

$$(2x-2y+3z-2)$$ + $$\lambda \left( {x - y + z + 1} \right)0$$

Now find a point on L_{2} which is line of intersection of 

x + 2y $$-$$ z $$-$$ 3 = 0 $$\,\,\,\,$$ .....(1)

and 3x $$-$$ y + 2z $$-$$ 1 = 0 $$\,\,\,\,$$ .....(2)

Put x = 0 at both (1) and (2),

2y $$-$$ z = 3 $$\,\,\,\,.....$$(3)

$$-$$y + 2z = 1 $$\,\,\,\,....$$ (4)

by solving  (3) and (4) we get

$$y = {7 \over 3},\,z = {5 \over 3}$$ 

So, the point on line L_{2} is $$ = \left( {0,{7 \over 3},{5 \over 3}} \right)$$

This point is also present on the plane $$5.$$ 

So, putting this point on equation of plane $$5,$$ 

$$ - {{14} \over 5} + 5 - 2 + \lambda \left( { - {7 \over 3} + {5 \over 3}} \right) = 0$$

$$ \Rightarrow  - {5 \over 3} + {\lambda  \over 3} = 0$$

$$ \Rightarrow \lambda  = 5$$ 

$$\therefore$$ equation of plane 5 is 

2x $$-$$ 2y + 3z $$-$$ 2 + $$\lambda $$(x $$-$$ y + z + 1) = 0

$$ \Rightarrow $$ 2x $$-$$ 2y + 3z $$-$$ 2 + 5 (x $$-$$ y + z + 1) = 0

$$ \Rightarrow $$ 7x $$-$$ 7y + 8z + 3 = 0

Distance of this plane 5 from (0, 0, 0)

$$ = {3 \over {\sqrt {49 + 49 + 64} }}$$

$$ = {3 \over {\sqrt {162} }}$$

$$ = {3 \over {9\sqrt 2 }}$$

$$ = {1 \over {3\sqrt 2 }}$$

</details>

---

### Q350. (JEE MAIN 2018 · medium)

An angle between the lines whose direction cosines are gien by the equations,  

$$l$$ + 3m + 5n = 0 and 5$$l$$m $$-$$ 2mn + 6n$$l$$ = 0, is :

A. $${\cos ^{ - 1}}\left( {{1 \over 3}} \right)$$
B. $${\cos ^{ - 1}}\left( {{1 \over 4}} \right)$$
C. $${\cos ^{ - 1}}\left( {{1 \over 6}} \right)$$
D. $${\cos ^{ - 1}}\left( {{1 \over 8}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

Given

l + 3m + 5n = 0

and 5$$l$$m $$-$$ 2mn + 6n$$l$$  = 0

From  eq. (1) we have 

$$l$$ = $$-$$ 3m $$-$$ 5n 

Put the value of $$l$$ in eq. (2), we get ;

5 ($$-$$3m $$-$$5n) m $$-$$ 2mn + 6n ($$-$$ 3m $$-$$ 5n) = 0

$$ \Rightarrow $$  15m^{2} + 45mn + 30n^{2} = 0

$$ \Rightarrow $$ m^{2} + 3mn + 2n^{2} = 0

$$ \Rightarrow $$  m^{2} + 2mn + mn + 2n^{2} = 0

$$ \Rightarrow $$ $$\,\,\,$$ (m + n) (m + 2n) = 0

$$ \therefore $$  m = $$-$$ n   or   m = $$-$$ 2n

For m = $$-n, $$ $$l$$ = $$-$$ 2n

And for m = $$-$$ 2n,  $$l$$ = n

$$ \therefore $$   ($$l$$, m, n) = ($$-$$2n, $$-$$n, n) Or ($$l$$, m, n) = (n, $$-$$ 2n, n)

$$ \Rightarrow $$  ($$l$$, m, n) = ($$-$$2,  $$-$$1, 1) Or ($$l$$, m, n) = (1, $$-$$ 2, 1)

Therefore,  angle between  the lines is given as : 

cos ($$\theta $$) =  $${{\left( { - 2} \right)\left( 1 \right) + \left( { - 1} \right).\left( { - 2} \right) + \left( 1 \right)\left( 1 \right)} \over {\sqrt 6 .\sqrt 6 }}$$

$$ \Rightarrow $$ cos ($$\theta $$) = $${1 \over 6}$$ $$ \Rightarrow $$  $$\theta $$ =cos^{$$-$$1} $$\left( {{1 \over 6}} \right)$$

</details>

---

### Q351. (JEE MAIN 2018 · medium)

A plane bisects the line segment joining the points (1, 2, 3) and ($$-$$ 3, 4, 5) at rigt angles. Then this plane also passes through the point :

A. ($$-$$ 3, 2, 1)
B. (3, 2, 1)
C. ($$-$$ 1, 2, 3)
D. (1, 2, $$-$$ 3)

**Answer:** A

<details><summary>Solution</summary>

Since the plane bisects the line joining the points (1, 2, 3) and ($$-$$3, 4, 5) then the plane passes through the midpoint of the line which is : 

$$\left( {{{1 - 3} \over 2},{{2 + 4} \over 2},{{5 + 3} \over 2}} \right)$$  $$ \equiv $$  $$\left( {{{ - 2} \over 2},{6 \over 2},{8 \over 2}} \right)$$ $$ \equiv $$ ($$-$$1, 3, 4).

As plane cuts the line segment at right angle, so the direction cosines of the normal  of the plane are ($$-$$ 3 $$-$$ 1, 4 $$-$$ 2, 5 $$-$$ 3)  = ($$-$$ 4, 2, 2)

So the equation of the plane is : $$-$$ 4x + 2y + 2z = $$\lambda $$

As plane passes through ($$-$$ 1, 3, 4) 

So, $$-$$ 4($$-$$ 1) + 2(3) + 2(4) = $$\lambda $$ $$ \Rightarrow $$ $$\lambda $$ = 18

Therefore, equation of plane is : $$-$$ 4x + 2y + 2z = 18

Now, only ($$-$$ 3, 2, 1) satiesfies the given plane as 

$$-$$ 4($$-$$ 3) + 2(2) + 2(1) = 18

</details>

---

### Q352. (JEE MAIN 2018 · medium)

A variable plane passes through a fixed point (3,2,1) and meets x, y and z axes at A, B and C respectively. A plane is drawn parallel to yz -plane through A, a second plane is drawn parallel zx-plane through B and a third plane is drawn parallel to xy-plane through C. Then the locus of the point of intersection of these three planes, is :

A. $${x \over 3} + {y \over 2} + {z \over 1} = 1$$
B. x + y + z = 6
C. $${1 \over x} + {1 \over y} + {1 \over z} = {{11} \over 6}$$
D. $${3 \over x} + {2 \over y} + {1 \over z} = 1$$

**Answer:** D

<details><summary>Solution</summary>

If a, b, c are the intercepts of the variable plane on the x,y,z axes respectively, then the equation of the plane is 

$${x \over a} + {y \over b} + {z \over c} = 1$$

And  the point of intersection of the planes parallel to  the xy, yz and zx planes is $$\left( {a,b,c} \right)$$.

As the point (3, 2, 1) lies on the variables plane, 

so  $${3 \over a} + {2 \over b} + {1 \over c} = 1$$ 

Therefore, the  required locus is 

$${3 \over x} + {2 \over y} + {1 \over z} = 1$$

</details>

---

### Q353. (JEE MAIN 2018 · medium)

An angle between the plane, x + y + z = 5 and the line of intersection of the planes, 3x + 4y + z $$-$$ 1 = 0 and 5x + 8y + 2z + 14 =0, is :

A. $${\sin ^{ - 1}}\left( {\sqrt {{\raise0.5ex\hbox{$\scriptstyle 3$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle {17}$}}} } \right)$$
B. $${\cos ^{ - 1}}\left( {\sqrt {{\raise0.5ex\hbox{$\scriptstyle 3$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle {17}$}}} } \right)$$
C. $${\cos ^{ - 1}}\left( {{\raise0.5ex\hbox{$\scriptstyle 3$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle {17}$}}} \right)$$
D. $${\sin ^{ - 1}}\left( {{\raise0.5ex\hbox{$\scriptstyle 3$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle {17}$}}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Normal to $$3x + 4y + z = 1$$    is $$3\widehat i + 4\widehat j + \widehat k$$

Normal to $$5x + 8y + 2z =$$ $$ - 14$$ is $$5\widehat i + 8\widehat j + 2\widehat k$$

The line of intersection of the planes is perpendicular to  both normals, so, direction ratios of the intersection line are directly proportional to the cross product of the normal vectors.

Therefore the direction ratios of the line is $$ - \widehat j + 4\widehat k$$

Hence the angle between the plane x + y + z + 5 = 0 

and the intersection line is $${\sin ^{ - 1}}\left( {{{ - 1 + 4} \over {\sqrt {17} \sqrt 3 }}} \right) = {\sin ^{ - 1}}\left( {\sqrt {{3 \over {17}}} } \right)$$

</details>

---

### Q354. (JEE ADVANCED 2018 · medium)

Let P_{1} : 2x + y $$-$$ z = 3 and P_{2} : x + 2y  + z = 2 be two planes. Then, which of the following statement(s) is(are) TRUE?

A. The line of intersection of P_{1} and P_{2} has direction ratios 1, 2, $$-$$1
B. The line $${{3x - 4} \over 9} = {{1 - 3y} \over 9} = {z \over 3}$$ is perpendicular to the line of intersection of P_{1} and P_{2}
C. The acute angle between P_{1} and P_{2} is 60$$^\circ $$
D. If P_{3} is the plane passing through the point (4, 2, $$-$$2) and perpendicular to the line of intersection of P_{1} and P_{2}, then the distance of the point (2, 1, 1) from the plane P_{3} is $${2 \over {\sqrt 3 }}$$

**Answer:** C

<details><summary>Solution</summary>

We have, 

and $$\eqalign{
  & {P_1}:2x + y - z = 3  \cr 
  & {P_2}:x + 2y + z = 2 \cr} $$

Here, $$\overrightarrow {{n_1}}  = 2\widehat i + \widehat j - \widehat k$$

and $$\overrightarrow {{n_2}}  = \widehat i + 2\widehat j + \widehat k$$

(a) Direction ratio of the line of intersection of P_{1} and P_{2} is $$\theta $$ $$\overrightarrow {{n_1}}  \times \overrightarrow {{n_2}} $$

i.e. $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   2 & 1 & { - 1}  \cr 
   1 & 2 & 1  \cr 

 } } \right|$$

$$ = (1 + 2)\widehat i - (2 + 1)\widehat j + (4 - 1)\widehat k$$

$$ = 3(\widehat i - \widehat j + \widehat k)$$

Hence, statement a is false.

(b) We have,

$${{3x - 4} \over 9} = {{1 - 3y} \over 9} = {z \over 3}$$

$$ \Rightarrow {{x - {4 \over 3}} \over 3} = {{\left( {y - {1 \over 3}} \right)} \over { - 3}} = {z \over 3}$$

This line is parallel to the line of intersection of P_{1} and P_{2}.

Hence, statement (b) is false.

(c) Let acute angle between P_{1} and P_{2} be $$\theta $$.

We know that,

$$\cos \theta  = {{\overrightarrow {{n_1}} .\overrightarrow {{n_2}} } \over {|\overrightarrow {{n_1}} ||\overrightarrow {{n_2}} |}}$$

$$ = {{(2\widehat i + \widehat j - \widehat k).(\widehat i + 2\widehat j + \widehat k)} \over {|2\widehat i + \widehat j - \widehat k||\widehat i + 2\widehat j + \widehat k|}}$$

$$ = {{2 + 2 - 1} \over {\sqrt 6  \times \sqrt 6 }} = {1 \over 2}$$

$$\theta  = 60^\circ $$

Hence, statement (c) is true.

(d) Equation of plane passing through the point (4, 2, $$-$$2) and perpendicular to the line of intersection of P_{1} and P_{2} is

$$\eqalign{
  & 3(x - 4) - 3(y - 2) + 3(z + 2) = 0  \cr 
  &  \Rightarrow 3x - 3y + 3z - 12 + 6 + 6 = 0 \cr} $$

$$ \Rightarrow 3x - 3y + 3z - 12 + 6 + 6 = 0$$

$$ \Rightarrow x - y + z = 0$$

Now, distance of the point (2, 1, 1) from the plane x $$-$$ y + z = 0 is

$$D = \left| {{{2 - 1 + 1} \over {\sqrt {1 + 1 + 1} }}} \right| = {2 \over {\sqrt 3 }}$$

Hence, statement (d) is true.

</details>

---

### Q355. (JEE ADVANCED 2018 · medium)

Let P be a point in the first octant, whose image Q in the plane x + y = 3 (that is, the line segment PQ is perpendicular to the plane x + y = 3 and the mid-point of PQ lies in the plane x + y = 3) lies on the Z-axis. Let the distance of P from the X-axis be 5. If R is the image of P in the XY-plane, then the length of PR is ...............


**Answer:** 8

<details><summary>Solution</summary>

Let P($$\alpha $$, $$\beta $$, $$\gamma $$) and R is image of P in the XY-plane.

$$ \therefore $$ R($$\alpha $$, $$\beta $$, $$-$$$$\gamma $$)

Also, Q is the image of P in the plane x + y = 3

$$ \therefore $$ $${{x - \alpha } \over 1} = {{y - \beta } \over 1} = {{z - \gamma } \over 0}$$

$$ = {{ - 2(\alpha  + \beta  - 3)} \over 2}$$

$$x = 3 - \beta ,\,y = 3 - \alpha ,\,z = \gamma $$

Since, Q is lies on Z-axis

$$ \therefore $$ $$\beta  = 3,\,\alpha  = 3,\,z = \gamma $$

$$ \therefore $$ $$P(3,3,\gamma )$$

Given, distance of P from X-axis be 5

$$ \therefore $$ $$5 = \sqrt {{3^2} + {\gamma ^2}} $$

$$25 - 9 = {\gamma ^2}$$

$$ \Rightarrow \gamma  =  \pm 4$$

Then, $$PR = |2\gamma | = |2 \times 4| = 8$$

</details>

---

### Q356. (JEE ADVANCED 2018 · medium)

Consider the cube in the first octant with sides OP, OQ and OR of length 1, along the X-axis, Y-axis and Z-axis, respectively, where O(0, 0, 0) is the origin. Let $$S\left( {{1 \over 2},{1 \over 2},{1 \over 2}} \right)$$ be the centre of the cube and T be the vertex of the cube opposite to the origin O such that S lies on the diagonal OT. If p = SP, q = SQ, r = SR and t = ST, then the value of |(p $$ \times $$ q) $$ \times $$ (r $$ \times $$ t)| is ............


**Answer:** 0.5

<details><summary>Solution</summary>

Here, P(1, 0, 0), Q(0, 1, 0), R(0, 0, 1), T = (1, 1, 1) and $$S\left( {{1 \over 2},{1 \over 2},{1 \over 2}} \right)$$.

Image

Now, $$\overrightarrow p  = \overrightarrow {SP}  = \overrightarrow {OP}  - \overrightarrow {OS} $$

$$ = \left( {{1 \over 2}\widehat i - {1 \over 2}\widehat j - {1 \over 2}\widehat k} \right) = {1 \over 2}(\widehat i - \widehat j - \widehat k)$$

$$\overrightarrow q  = \overrightarrow {SQ}  = {1 \over 2}( - \widehat i + \widehat j - \widehat k)$$

$$\overrightarrow r  = \overrightarrow {SR}  = {1 \over 2}( - \widehat i - \widehat j + \widehat k)$$

and $$\overrightarrow t  = \overrightarrow {ST}  = {1 \over 2}(\widehat i + \widehat j + \widehat k)$$

$$\overrightarrow p  \times \overrightarrow q  = {1 \over 4}\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & { - 1} & { - 1}  \cr 
   { - 1} & 1 & { - 1}  \cr 

 } } \right| = {1 \over 4}(2\widehat i + 2\widehat j)$$

and $$\overrightarrow r \, \times \,\overrightarrow t  = {1 \over 4}\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   { - 1} & { - 1} & 1  \cr 
   1 & 1 & 1  \cr 

 } } \right| = {1 \over 4}( - 2\widehat i + 2\widehat j)$$

Now, $$(\overrightarrow p \, \times \,\overrightarrow q )\, \times \,(\overrightarrow r \, \times \,\overrightarrow t ) = {1 \over {16}}\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   2 & 2 & 0  \cr 
   { - 2} & 2 & 0  \cr 

 } } \right| = {1 \over {16}}(8\widehat k) = {1 \over 2}\widehat k$$

$$ \therefore $$ $$|(p \times q) \times (\overrightarrow r \, \times \,\overrightarrow t )|\, = \,\left| {{1 \over 2}\widehat k} \right| = {1 \over 2} = 0.5$$

</details>

---

### Q357. (JEE MAIN 2017 · medium)

If a variable plane, at a distance of 3 units from the origin, intersects the coordinate
axes at A, B and C, then the locus of the centroid of $$\Delta $$ABC is :

A. $${1 \over {{x^2}}} + {1 \over {{y^2}}} + {1 \over {{z^2}}} = 1$$
B. $${1 \over {{x^2}}} + {1 \over {{y^2}}} + {1 \over {{z^2}}} = 3$$
C. $${1 \over {{x^2}}} + {1 \over {{y^2}}} + {1 \over {{z^2}}} = {1 \over 9}$$
D. $${1 \over {{x^2}}} + {1 \over {{y^2}}} + {1 \over {{z^2}}} = 9$$

**Answer:** A

<details><summary>Solution</summary>

Suppose centroid be (h, k, $$l$$)

$$ \therefore $$   x $$-$$ intp $$=$$ 3h, y $$-$$ intp $$=$$ 3k, z $$-$$ intp $$=$$ 3$$l$$

Equation $${x \over {3h}} + {y \over {3k}} + {z \over {3l}} = 1$$

$$ \therefore $$   Distance from (0, 0, 0)

$$\left| {{{ - 1} \over {\sqrt {{1 \over {9{h^2}}} + {1 \over {9{k^2}}} + {1 \over {9{l^2}}}} }}} \right| = 3$$

$$ \Rightarrow $$   $${1 \over {{x^2}}} + {1 \over {{y^2}}} + {1 \over {{z^2}}} = 1$$

</details>

---

### Q358. (JEE MAIN 2017 · medium)

If the line, $${{x - 3} \over 1} = {{y + 2} \over { - 1}} = {{z + \lambda } \over { - 2}}$$ lies in the plane, 2x−4y+3z=2, then the shortest distance between this line and the line,  $${{x - 1} \over {12}} = {y \over 9} = {z \over 4}$$  is :

A. 2
B. 1
C. 0
D. 3

**Answer:** C

<details><summary>Solution</summary>

Point (3, $$-$$ 2, $$-$$ $$\lambda $$) on p line 2x $$-$$ 4y + 3z $$-$$ 2 $$=$$ 0

$$=$$ 6 + 8 $$-$$ 3$$\lambda $$ $$-$$ 2 = 0

$$=$$ 3$$\lambda $$ $$=$$ 12

**$$\lambda $$ $$=$$ 4**

Now,

$${{x - 3} \over 1} = {{y + 2} \over { - 1}} = {{z + 4} \over { - 2}} = {k_1}$$          . . .(i)

$${{x - 1} \over {12}} = {y \over 9} = {z \over 4} = {k_2}$$                 . . .(ii)

Point on equation (i) P (k_{1} + 3, $$-$$ k_{1} $$-$$ 2, $$-$$ 2k_{1} $$-$$ 4)

Point on equation (ii) Q(12k_{2} + 1, 9k_{2}, 4k_{2})

k_{1} + 3 $$=$$ 12k_{2} + 1 $$\left| { - {k_1} - 2 = 9{k_2}} \right|$$ $$-$$ 2k_{1} $$-$$ 4 $$=$$ 4k_{2}

k_{2}  $$=$$  0

k_{1}   $$=$$  $$-$$ 2

p (1, 0, 0) lie on equation of a line 1

gives shortest distance $$=$$ 0

</details>

---

### Q359. (JEE MAIN 2017 · medium)

If x = a, y = b, z = c is a solution of the system of linear equations

x + 8y + 7z = 0

9x + 2y + 3z = 0

x + y + z = 0

such that the point (a, b, c) lies on the plane x + 2y + z = 6, then 2a + b + c equals :

A. $$-$$ 1
B. 0
C. 1
D. 2

**Answer:** C

<details><summary>Solution</summary>

Given,

x + 8y + 7z = 0

9x + 2y + 3z = 0

x + y + z = 0

Solving those equations, we get

x = $$\lambda $$, y = 6$$\lambda $$, z = -7$$\lambda $$

This point lies on the plane x + 2y + z = 6

$$ \therefore $$ $$\lambda $$ + 2(6$$\lambda $$)  + (-7$$\lambda $$)  = 0

$$ \Rightarrow $$ $$\lambda $$ = 1

$$ \therefore $$ x = 1, y = 6, z = -7

$$ \therefore $$ a = 1, b = 6, c = -7

So, 2a + b + c = 2(1) + 6 + (-7) = 1

</details>

---

### Q360. (JEE MAIN 2017 · medium)

The line of intersection of the planes $$\overrightarrow r .\left( {3\widehat i - \widehat j + \widehat k} \right) = 1\,\,$$ and 

$$\overrightarrow r .\left( {\widehat i + 4\widehat j - 2\widehat k} \right) = 2,$$ is :

A. $${{x - {4 \over 7}} \over { - 2}} = {y \over 7} = {{z - {5 \over 7}} \over {13}}$$
B. $${{x - {4 \over 7}} \over 2} = {y \over { - 7}} = {{z + {5 \over 7}} \over {13}}$$
C. $${{x - {6 \over {13}}} \over 2} = {{y - {5 \over {13}}} \over { - 7}} = {z \over { - 13}}$$
D. $${{x - {6 \over {13}}} \over 2} = {{y - {5 \over {13}}} \over 7} = {z \over { - 13}}$$

**Answer:** C

<details><summary>Solution</summary>

$$\overrightarrow n  = \overrightarrow {{n_1}}  \times \overrightarrow {{n_2}} $$

$$ \Rightarrow $$   $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   3 & { - 1} & 1  \cr 
   1 & 4 & { - 2}  \cr 

 } } \right| = \widehat i\left( { - 2} \right) - \widehat j\left( { - 7} \right) + \widehat k\left( {13} \right)$$

$$\overrightarrow n  =  - 2\widehat i + 7\widehat j + 13\widehat k$$

Now, 

        $$3x - y + z = 1$$

        $$x + 4y - 2z = 2$$

but   z $$=$$ 0 & solving the given

        x $$=$$ 6/13 & y = 5/13

$$ \therefore $$   required equation of a line is 

$${{x - 6/13} \over 2} = {{y - 5/13} \over { - 7}} = {z \over { - 13}}$$

</details>

---

### Q361. (JEE MAIN 2017 · medium)

The coordinates of the foot of the perpendicular from the point (1, $$-$$2, 1) on the plane containing the lines, $${{x + 1} \over 6} = {{y - 1} \over 7} = {{z - 3} \over 8}$$ and $${{x - 1} \over 3} = {{y - 2} \over 5} = {{z - 3} \over 7},$$ is :

A. (2, $$-$$4, 2)
B. ($$-$$ 1, 2, $$-$$1)
C. (0, 0, 0)
D. (1, 1, 1)

**Answer:** C

<details><summary>Solution</summary>

$$\overrightarrow n $$ = $$\overrightarrow {{n_1}}  \times \overrightarrow {{n_2}} $$ = $$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   6 & 7 & 8  \cr 
   3 & 5 & 7  \cr 

 } } \right|$$

= (9, $$-$$ 18, 9)

= (1, $$-$$2, 1)

$$ \therefore $$   Equation of plane is 

1(x + 1) $$-$$ 2(y $$-$$ 1) + (z $$-$$ 3) = 0

$$ \Rightarrow $$   x $$-$$ 2y + z = 0

foot to z

$${{x - 1} \over 1}$$ = $${{y + 2} \over { - 2}}$$ = $${{z - 1} \over 1}$$ = $$ - {{\left[ {1 + 4 + 1} \right]} \over 6}$$

**x = 0,**   **y = 0,**   **z = 0**

</details>

---

### Q362. (JEE MAIN 2017 · medium)

The distance of the point (1, 3, – 7) from the plane passing through the point (1, –1, – 1), having normal
perpendicular to both the lines

$${{x - 1} \over 1} = {{y + 2} \over { - 2}} = {{z - 4} \over 3}$$

and

$${{x - 2} \over 2} = {{y + 1} \over { - 1}} = {{z + 7} \over { - 1}}$$ is :

A. $${{10} \over {\sqrt {83} }}$$
B. $${{5} \over {\sqrt {83} }}$$
C. $${{10} \over {\sqrt {74} }}$$
D. $${{20} \over {\sqrt {74} }}$$

**Answer:** A

<details><summary>Solution</summary>

Let the plane be 

a(x $$-$$ 1) + b(y + 1) + c (z + 1) = 0

Normal vector

$$\left| {\matrix{
   {\widehat i} & {\widehat j} & {\widehat k}  \cr 
   1 & { - 2} & 3  \cr 
   2 & { - 1} & { - 1}  \cr 

 } } \right| = 5\widehat i + 7\widehat j + 3\widehat k$$

So plane is 5(x $$-$$ 1) + 7(y + 1) + 3(z + 1) = 0

$$ \Rightarrow $$   5x + 7y + 3z + 5 = 0

Distance of point (1, 3, $$-$$ 7) from the plane is 

$${{5 + 21 - 21 + 5} \over {\sqrt {25 + 49 + 9} }} = {{10} \over {\sqrt {83} }}$$

</details>

---

### Q363. (JEE MAIN 2017 · medium)

If the image of the point P(1, –2, 3) in the plane, 2x + 3y – 4z + 22 = 0 measured parallel to the line,

$${x \over 1} = {y \over 4} = {z \over 5}$$  is Q, then PQ is equal to:

A. $$2\sqrt {42} $$
B. $$\sqrt {42} $$
C. $$6\sqrt 5 $$
D. $$3\sqrt 5 $$

**Answer:** A

<details><summary>Solution</summary>

Equation of line PQ is $${{x - 1} \over 1} = {{y + 2} \over 4} = {{z - 3} \over 5}$$

Let F be ($$\lambda $$ + 1, 4$$\lambda $$ $$-$$ 2, 5$$\lambda $$ + 3)

![](https://imagex.cdn.examgoal.net/8yLyAytvepAJa1Ti6/ZwQWU86lli3Xmhx2YouD3mQGU2KgL/dR1YafFj8TjMpr3FAcdnUp/image.png)

Since F lies on the plane

$$ \therefore $$&#160;&#160;&#160;2($$\lambda $$ + 1) + 3(4$$\lambda $$ $$-$$ 2) $$-$$ 4(5$$\lambda $$ + 3) + 22 $$=$$ 0

$$ \Rightarrow $$&#160;&#160;&#160;$$-$$ 6$$\lambda $$ + 6 = 0&#160;$$ 
\Rightarrow $$ &#160;$$\lambda $$&#160;=&#160;1

$$ \therefore $$&#160;&#160;&#160;F is (2, 2, 8)

PQ = 2 PF = 2$$\sqrt {{1^2} + {4^2} + {5^2}} $$ = 2$$\sqrt {42} $$

</details>

---

### Q364. (JEE ADVANCED 2017 · medium)

The equation of the plane passing through the point (1, 1, 1) and perpendicular to the planes 2x + y $$-$$ 2z = 5 and 3x $$-$$ 6y $$-$$ 2z = 7 is

A. 14x + 2y $$-$$ 15z = 1
B. $$-$$14x + 2y + 15z = 3
C. 14x $$-$$ 2y + 15z = 27
D. 14x + 2y + 15z = 31

**Answer:** D

<details><summary>Solution</summary>

Let the equation of plane be ax + by + cz = 1. Then

a + b + c = 1

2a + b $$-$$ 2c = 0

3a $$-$$ 6b $$-$$ 2c = 0

$$ \Rightarrow $$ a = 7b

c = $${{15b} \over 2}$$

b = $${{2} \over 31}$$, a = $${{14} \over 31}$$, c = $${{15} \over 31}$$

$$ \therefore $$ 14x + 2y + 15z = 31

</details>

---

### Q365. (JEE MAIN 2016 · medium)

The number of distinct real values of $$\lambda $$ for which the lines 

$${{x - 1} \over 1} = {{y - 2} \over 2} = {{z + 3} \over {{\lambda ^2}}}$$  and $${{x - 3} \over 1} = {{y - 2} \over {{\lambda ^2}}} = {{z - 1} \over 2}$$ are coplanar is :

A. 4
B. 1
C. 2
D. 3

**Answer:** D

<details><summary>Solution</summary>

As lines are coplanar, so

$$\left| {\matrix{
   {3 - 1} & {2 - 2} & {1 - \left( { - 3} \right)}  \cr 
   1 & 2 & {{\lambda ^2}}  \cr 
   1 & {{\lambda ^2}} & 2  \cr 

 } } \right| $$ = 0

$$ \Rightarrow $$   $$\left| {\matrix{
   2 & 0 & 4  \cr 
   1 & 2 & {{\lambda ^2}}  \cr 
   1 & {{\lambda ^2}} & 2  \cr 

 } } \right| $$ = 0

$$ \Rightarrow $$   2(4 $$-$$ $$\lambda $$^{4}) + 4($$\lambda $$^{2} $$-$$ 2) = 0

$$ \Rightarrow $$   4 $$-$$ $$\lambda $$^{4} + 2$$\lambda $$^{2} $$-$$ 4 = 0

$$ \Rightarrow $$   $$\lambda $$^{2}($$\lambda $$^{2} $$-$$ 2) = 0

$$ \Rightarrow $$   $$\lambda $$ = 0,  $$\sqrt 2 , - \sqrt 2 $$

$$ \therefore $$   3 distinct real values are possible.

</details>

---

### Q366. (JEE MAIN 2016 · medium)

ABC is a triangle in a plane with vertices

 A(2, 3, 5), B(−1, 3, 2) and C($$\lambda $$, 5, $$\mu $$). 

If the median through A is equally inclined to the coordinate axes, then the value of ($$\lambda $$^{3} + $$\mu $$^{3} + 5) is :

A. 1130
B. 1348
C. 676
D. 1077

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/9YtXr4SkTHW282vM6/pNIwz2kxoEOPxHPcjObFUzdvvDLi3/bnKxgI203cmGAPI3wKQmtN/image.png)

DR's of AD are

$${{\lambda  - 1} \over 2} - 2,{{5 + 3} \over 2} - 3,{{\mu  + 2} \over 2} - 5$$

i.e.&#160;&#160;$${{\lambda  - 5} \over 2},\,\,1,\,\,{{\mu  - 8} \over 2}$$

As medium is making equal angles with coordinate axes,

$$ \therefore $$&#160;&#160;&#160;$${{\lambda  - 5} \over 2} = 1 = {{\mu  - 8} \over 2}$$

$$ \Rightarrow $$&#160;&#160;&#160;$$\lambda $$ = 7, &#160;&#160;$$\mu $$ = 10

$$ \therefore $$&#160;&#160;&#160;$$\lambda $$^{3} + $$\mu $$^{3} + 5 = 7^{3} + 10^{3} + 5 = 1348

</details>

---

### Q367. (JEE MAIN 2016 · medium)

The shortest distance between the lines $${x \over 2} = {y \over 2} = {z \over 1}$$ and 

$${{x + 2} \over { - 1}} = {{y - 4} \over 8} = {{z - 5} \over 4}$$ lies in the interval :

A. [0, 1)
B. [1, 2)
C. (2,  3]
D. (3, 4]

**Answer:** C

<details><summary>Solution</summary>

Shortest distance between the lines

$${{x - {x_1}} \over {{a_1}}} = {{y - {y_1}} \over {{b_1}}} = {{z - {z_1}} \over {{c_1}}}$$

and  $${{x - {x_2}} \over {{a_2}}} = {{y - {y_2}} \over {{b_2}}} = {{z - {z_2}} \over {{c_2}}}$$   is 

   $$\left| {{{\left| {\matrix{
   {{x_2} - {x_1}} & {{y_2} - {y_1}} & {{z_2} - {z_1}}  \cr 
   {{a_1}} & {{b_1}} & {{c_1}}  \cr 
   {{a_2}} & {{b_2}} & {{c_2}}  \cr 

 } } \right|} \over {\sqrt {{{\left( {{b_1}{c_2} - {b_2}{c_1}} \right)}^2} + {{\left( {{c_1}{a_2} - {c_2}{a_1}} \right)}^2} + {{\left( {{a_1}{b_2} - {a_2}{b_1}} \right)}^2}} }}} \right|$$

$$ \therefore $$   Shortest distance between two given lines are, 

   $$\left| {{{\left| {\matrix{
   { - 2} & 4 & 5  \cr 
   2 & 2 & 1  \cr 
   { - 1} & 8 & 4  \cr 

 } } \right|} \over {\sqrt {{{\left( {8 - 8} \right)}^2} + {{\left( { - 1 - 8} \right)}^2} + {{\left( {16 + 2} \right)}^2}} }}} \right|$$

=   $$\left| {{{ - 36 + 90} \over {\sqrt {405} }}} \right|$$

=   $${{54} \over {20.1}}$$

=   2.68

</details>

---

### Q368. (JEE MAIN 2016 · medium)

The distance of the point (1, − 2, 4) from the plane passing through the point
(1, 2, 2) and perpendicular to the planes x − y + 2z = 3 and 2x − 2y + z + 12 = 0, is :

A. $$2\sqrt 2 $$
B. 2
C. $$\sqrt 2 $$
D. $${1 \over {\sqrt 2 }}$$

**Answer:** A

<details><summary>Solution</summary>

Equation of plane passing through point (1, 2, 2) is,

a(x $$-$$ 1) + b(y $$-$$ 2) + c(z $$-$$ 2) = 0        . . .(1)

This plane is perpendicular to the plane 

x $$-$$ y + 2z = 3   and  2x $$-$$ 2y + z + 12 = 0

When two planes,

a_{1}x + b_{1}y + c_{1}z + d_{1} = 0

and a_{2}x + b_{2}y + c_{2}z + d_{2} = 0

are perpendicular to each other then

a_{1}a_{2} + b_{1}b_{2} + c_{1}c_{2} = 0

So, we can say,

a $$ \times $$ 1 + b $$ \times $$ ($$-$$ 1) + c $$ \times $$ 2 = 0

$$ \Rightarrow $$   a $$-$$ b + 2c = 0           . . . (2)

and, a $$ \times $$ 2 + b($$-$$2) + c(1) = 0

$$ \Rightarrow $$   2a $$-$$ 2b + c = 0           . . .(3)

Solving (2) and (3)

$${a \over { - 1 + 4}}$$ = $${b \over {4 - 1}}$$ = $${c \over { - 2 + 2}}$$ = $$\lambda $$

$$ \Rightarrow $$    a = 3$$\lambda $$, b = 3$$\lambda $$, c = 0

Putting the values of a, b, c in equation (1) we get, 

3$$\lambda $$ (x $$-$$ 1) + 3$$\lambda $$ (y $$-$$ 2) = 0

$$ \Rightarrow $$   3(x $$-$$ 1) + 3(y $$-$$ 2) = 0

$$ \Rightarrow $$   3x + 3y $$-$$ 9 = 0

$$ \Rightarrow $$   x + y $$-$$ 3 = 0

$$ \therefore $$   Distance of point (1, $$-$$2,  4) from plane x + y $$-$$ 3 = 0 is,

= $$\left| {{{1 - 2 - 3} \over {\sqrt {1 + 1} }}} \right|$$ = $${4 \over {\sqrt 2 }}$$ = 2$$\sqrt 2 $$

</details>

---

### Q369. (JEE MAIN 2016 · easy)

The distance of the point $$(1,-5,9)$$ from the plane $$x-y+z=5$$ measured along the line $$x=y=z$$ is :

A. $${{10} \over {\sqrt 3 }}$$
B. $${20 \over 3}$$
C. $$3\sqrt {10} $$
D. $$10\sqrt {3} $$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/AstMGsjiCvZQm0zxn/j1XRO3pIGEQCq0PNo4DOnD5gNuyNT/TX1rSSERl0qnnS0pcVJaFC/image.png) 

$$e{q^n}\,\,$$ of $$\,\,PO:\,\,$$ $${{x - 1} \over 1} = {{y + 5} \over 1} = {{z - 9} \over 1} = \lambda $$

$$ \Rightarrow x = \lambda  + 1;\,\,y = \lambda  - 5;\,\,z = \lambda  + 9$$

Putting these in $$e{q^n}$$ of plane :-

$$\lambda  + 1 - \lambda  + 5 + \lambda  + 9 = 5$$

$$ \Rightarrow \lambda  =  - 10$$

$$ \Rightarrow O$$ is $$\left( { - 9, - 15, - 1} \right)$$

$$ \Rightarrow $$ $$\,\,\,$$ Distance $$OP = 10\sqrt 3 .$$

</details>

---

### Q370. (JEE MAIN 2016 · medium)

If the line, $${{x - 3} \over 2} = {{y + 2} \over { - 1}} = {{z + 4} \over 3}\,$$ lies in the planes, $$lx+my-z=9,$$ then $${l^2} + {m^2}$$  is equal to :

A. $$5$$
B. $$2$$
C. $$26$$
D. $$18$$

**Answer:** B

<details><summary>Solution</summary>

Line lies in the plane $$ \Rightarrow \left( {3, - 2, - 4} \right)$$ lie in the plane 

$$ \Rightarrow 3\ell  - 2m + 4 = 9$$ or $$3\ell  - 2m = 5....\left( 1 \right)$$

Also, $$\ell ,$$ $$m, - 1$$ are dr's of line perpendicular to plane 

and $$2, - 1,3$$ are dr's of line lying in the plane 

$$ \Rightarrow 2\ell  - m - 3 = 0\,\,\,$$ or $$\,\,\,2\ell  - m = 3....\left( 2 \right)$$

Solving $$(1)$$ and $$(2)$$ we get $$\ell  = 1$$ and $$m=-1$$ 

$$ \Rightarrow {\ell ^2} + {m^2} = 2.$$

</details>

---

### Q371. (JEE ADVANCED 2016 · medium)

Let $$P$$ be the image of the point $$(3,1,7)$$ with respect to the plane $$x-y+z=3.$$ Then the equation of the plane passing through $$P$$ and containing the straight line $${x \over 1} = {y \over 2} = {z \over 1}$$ is

A. $$x+y-3z=0$$
B. $$3x+z=0$$
C. $$x-4y+7z=0$$
D. $$2x-y=0$$

**Answer:** C

<details><summary>Solution</summary>

Let P(x_{1}, y_{1}, z_{1}) image of Q(3, 1, 7) w.r.t. the plane x $$-$$ y + z = 3.

Let R be the point on plane which is midpoint of the line joining P and Q.

The equation of the line PQ is

$${{x - 3} \over 1} = {{y - 1} \over { - 1}} = {{z - 7} \over 1} = \lambda $$

Therefore, (x, y, z) = (3 + $$\lambda$$, 1 $$-$$ $$\lambda$$, 7 + $$\lambda$$) lies on plane.

$$3 + \lambda  - 1 + \lambda  + 7 + \lambda  = 3$$

$$3\lambda  + 6 = 0 \Rightarrow \lambda  =  - 2$$

The point R is (3 $$-$$ 2, 3, 7 $$-$$ 2) = (1, 3, 5).

Now, $${{{x_1} + 3} \over 2} = 1 \Rightarrow {x_1} =  - 1$$

$${{{y_1} + 1} \over 2} = 3 \Rightarrow {y_1} = 5$$

$${{{z_1} + 7} \over 2} = 5 \Rightarrow {z_1} =  + 3$$

That is, the point P is P($$-$$1, 5, +3).

Now, the equation of the plane passing through P is

$$a(x + 1) + b(y - 5) + c(z - 3) = 0$$

This plane contains the line:

$${x \over 1} = {y \over 2} = {z \over 1}$$

This is, $$a(0 + 1) + b(0 - 5) + c(0 - 3) = 0 \Rightarrow a = 5b + 3c$$

$$a + 2b + c = 0 \Rightarrow 7b + 4c = 0 \Rightarrow b = {{ - 4c} \over 7}$$

$$a =  - {{20c} \over 7} + 3c = {c \over 7}$$

![](https://app-content.cdn.examgoal.net/image/1l0rimdyb/cc3689f0-d0df-4c39-aa77-d79c202c3c75/9a657730-a407-11ec-9e3c-d721fdc6a078/file-1l0rimdyc.png)

Now, the equation of the plane is obtained as follows:

$${c \over 7}(x + 1) - {{4c} \over 7}(y - 5) + c(z - 3) = 0$$

$$(x + 1) - 4(y - 5) + 7(z - 3) = 0$$

$$x + 1 - 4y + 20 + 7z - 21 = 0$$

$$x - 4y + 7z = 0$$

</details>

---

### Q372. (JEE ADVANCED 2016 · hard)

Consider a pyramid $$OPQRS$$ located in the first octant $$\left( {x \ge 0,y \ge 0,z \ge 0} \right)$$ with $$O$$ as origin, and $$OP$$ and $$OR$$ along the $$x$$-axis and the $$y$$-axis, respectively. The base $$OPQR$$ of the pyramid is a square with $$OP=3.$$ The point $$S$$ is directly above the mid-point, $$T$$ of diagonal $$OQ$$ such that $$TS=3.$$ Then

A. the acute angle between $$OQ$$ and $$OS$$ is $${\pi  \over 3}$$
B. the equation of the plane containing the triangle $$OQS$$ is $$x-y=0$$
C. the length of the perpendicular from $$P$$ to the plane containing the triangle $$OQS$$ is $${3 \over {\sqrt 2 }}$$
D. the perpendicular distance from $$O$$ to the straight line containing $$RS$$ is $$\sqrt {{{15} \over 2}} $$

**Answer:** B

<details><summary>Solution</summary>

Let us consider a pyramid OPQRS in the first octant with
O as origin as shown in the following figure:

![](https://app-content.cdn.examgoal.net/image/1li8fztdb/01c5cbe1-ee41-41fc-9cd1-0a6688d6d1e4/54eb3700-fde6-11ed-9c21-5fb8e6c5c251/file-1li8fztdc.png)

Now, the midpoint of $O Q$ is $T\left(\frac{3}{2}, \frac{3}{2}, 0\right)$.

Also, it is obvious that the point $S$ is given by $S\left(\frac{3}{2}, \frac{3}{2}, 3\right)$.

Now, $O T=\sqrt{\left(\frac{3}{2}\right)^2+\left(\frac{3}{2}\right)^2+0}=\frac{3}{2} \sqrt{2}$

Therefore, $\cos \theta=\frac{3}{2} \frac{\sqrt{2}}{3}=\frac{1}{\sqrt{2}} \Rightarrow \theta=\frac{\pi}{4}$

where $\theta$ is the angle between $O Q$ and $O S$, which is calculated as follows:

The ratio of the plane containing triangle $\triangle O Q S$ can be written as

$$
\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
3 & 3 & 0 \\
3 / 2 & 3 / 2 & 3
\end{array}\right|=i(9)-i(9)+k(0)=i(i-j)
$$

Therefore, the ratio is $(1,-1,0)$.

Now, the equation of the plane is

$$
\begin{aligned}
&1(x-0)-1(y-0)+0(z-0) =0 \\\\
&x-y =0
\end{aligned}
$$

Hence, option (B) is correct.

The coordinates of the length of perpendicular from point $P$ to the plane $x-y=0$ is $(3,0,0)$.

Hence, the length of perpendicular from point $P$ to the plane containing the triangle $O Q S$ is

$$
\frac{z-0}{\sqrt{2}}=\frac{3}{\sqrt{2}}
$$

Hence, option (C) is correct.

Now, points $R$ and $S$, respectively, are $R(0,3,0)$ and
$$
S\left(\frac{3}{2}, \frac{3}{2}, 3\right) \text {. }
$$

The equation of line $R S$ is

$$
\begin{aligned}
\bar{r} & =3 \hat{j}+\lambda\left(\frac{3}{2} \hat{i}+\left(\frac{3}{2}-3\right) \hat{j}+3 \hat{k}\right) \\\\
& =3 \hat{j}+\lambda\left(\frac{3}{2} \hat{i}-\frac{3}{2} \hat{j}+3 \hat{k}\right)
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1li8g4f3u/a65a6aa0-2de5-4b66-9398-78fc400d0687/d4f22da0-fde6-11ed-9c21-5fb8e6c5c251/file-1li8g4f3v.png)

Let point A be the feet of perpendicular from O to line RS:

$$
\begin{aligned}
& A\left(3 \hat{j}+\mu\left(\frac{3}{2} \hat{i}-\frac{3}{2} \hat{j}+3 \hat{k}\right)\right) \\\\
& \text {Now, } \overrightarrow{O A}=3 \hat{j}+\mu\left(\frac{3}{2} \hat{i}-\frac{3}{2} \hat{j}+3 \hat{k}\right)
\end{aligned}
$$

That is, $(\vec{b}-\vec{a})=\left(\frac{3}{2} \hat{i}-\frac{3}{2} \hat{j}+3 \hat{k}\right)$

Therefore,

$$
\overrightarrow{O A} \cdot(\vec{b}-\vec{a})=0
$$

$$
\begin{aligned}
&\left(3 \hat{j}+\mu\left(\frac{3}{2} \hat{i}-\frac{3}{2} \hat{j}+3 \hat{k}\right)\right) \cdot\left(\frac{3}{2} \hat{i}-\frac{3}{2} \hat{j}+3 \hat{k}\right)=0 \\\\
&\frac{-9}{2}+\mu\left(\frac{9}{4}+\frac{9}{4}+9\right)=0 \\\\
&\frac{-9}{2}+\mu\left(\frac{9}{2}+9\right)=0 \\\\
&\Rightarrow-\frac{1}{2}+\mu\left(\frac{3}{2}\right)=0 \\\\
&\Rightarrow \mu=\frac{1}{3}
\end{aligned}
$$

Therefore, $A\left(3 \hat{j}+\frac{\hat{i}}{2}-\frac{\hat{j}}{2}+\hat{k}\right)=A\left(\frac{\hat{i}}{2}+\frac{5 \hat{j}}{2}+\hat{k}\right)$ and hence the perpendicular distance from point $O$ to the straight line containing the line $R S$ is

$$
|\overrightarrow{O A}|=\sqrt{\frac{1}{4}+\frac{25}{4}+\frac{4}{4}}=\sqrt{\frac{30}{4}}=\sqrt{\frac{15}{2}}
$$

Hence, option (D) is correct.

</details>

---

### Q373. (JEE MAIN 2015 · medium)

The distance of the point $$(1, 0, 2)$$ from the point of intersection of the line $${{x - 2} \over 3} = {{y + 1} \over 4} = {{z - 2} \over {12}}$$ and the plane $$x - y + z = 16,$$ is :

A. $$3\sqrt {21} $$
B. $$13$$
C. $$2\sqrt {14} $$
D. $$8$$

**Answer:** B

<details><summary>Solution</summary>

General point on given line $$ \equiv P\left( {3r + 2,4r - 1,12r + 2} \right)$$

Point $$P$$ must satisfy equation of plane 

$$\left( {3r + 2} \right) - \left( {4r - 1} \right) + \left( {12r + 2} \right) = 16$$

$$11r + 5 = 16$$

$$r=1$$ 

$$P\left( {3 \times 1 + 2,4 \times 1 - 1,12 \times 1 + 2} \right) = P\left( {5,3,14} \right)$$

Distance between $$P$$ and $$(1,0,2)$$ 

$$D = \sqrt {{{\left( {5 - 1} \right)}^2} + {3^2} + {{\left( {14 - 2} \right)}^2}}  = 13$$

</details>

---

### Q374. (JEE MAIN 2015 · medium)

The equation of the plane containing the line $$2x-5y+z=3; x+y+4z=5,$$ and parallel to the plane, $$x+3y+6z=1,$$ is :

A. $$x+3y+6z=7$$
B. $$2x+6y+12z=-13$$
C. $$2x+6y+12z=13$$
D. $$x+3y+6z=-7$$

**Answer:** A

<details><summary>Solution</summary>

Equation of the plane containing the lines 

$$2x - 5y + z = 3$$ and $$x + y + 4z = 5$$ is 

$$2x - 5y + z - 3 + \lambda \left( {x + y + 4z - 5} \right) = 0$$

$$ \Rightarrow \left( {2 + \lambda } \right)x + \left( { - 5 + \lambda } \right)y + \left( {1 + 4\lambda } \right)z + $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\left( { - 3 - 5\lambda } \right) = 0....\left( i \right)$$

Since the plane $$(i)$$ parallel to the given plane 

$$x + 3y + 6z = 1$$

$$\therefore$$  $$\,\,\,{{2 + \lambda } \over 1} = {{ - 5 + \lambda } \over 3} = {{1 + 4\lambda } \over 6}$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, \Rightarrow \lambda  =  - {{11} \over 2}$$

Hence equation of the required plane is 

$$\left( {2 - {{11} \over 2}} \right)x + \left( { - 5 - {{11} \over 2}} \right)y + \left( {1 - {{44} \over 2}} \right)z + $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\left( { - 3 + {{55} \over 2}} \right) = 0$$

$$ \Rightarrow x + 3y + 6z = 7$$

</details>

---

### Q375. (JEE ADVANCED 2015 · medium)

In $${R^3},$$  let $$L$$ be a straight lines passing through the origin. Suppose that all the points on $$L$$ are at a constant distance from the two planes $${P_1}:x + 2y - z + 1 = 0$$ and $${P_2}:2x - y + z - 1 = 0.$$ Let $$M$$ be the locus of the feet of the perpendiculars drawn from the points on $$L$$ to the plane $${P_1}.$$  Which of the following points lie (s) on $$M$$?

A. $$\left( {0, - {5 \over 6}, - {2 \over 3}} \right)$$
B. $$\left( { - {1 \over 6}, - {1 \over 3},{1 \over 6}} \right)$$
C. $$\left( { - {5 \over 6},0,{1 \over 6}} \right)$$
D. $$\left( { - {1 \over 3},0,{2 \over 3}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Let the equation of the line passing through the origin be $$\mathrm{L}: \frac{x}{l}=\frac{y}{m}=\frac{z}{n}\quad \text{... (i)}$$

Given, planes

$$\begin{aligned}
& \mathrm{P}_1: x+2 y-z+1=0 \quad \text{... (ii)}\\
& \mathrm{P}_2: 2 x-y+z-1=0 \quad \text{... (iii)}
\end{aligned}$$

since, all the points on $$\mathrm{L}$$ are at a constant distance from the planes $$\mathrm{P}_1$$ and $$\mathrm{P}_2$$

$$\therefore$$ Line $$\mathrm{L}$$ is perpendicular to normal of plane $$\mathrm{P}_1$$ and $$\mathrm{P}_2$$

As we know if two lines are perpendicular then the sum of products of their respective direction ratios is zero.

$$\begin{aligned}
& \Rightarrow l+2 m-n=0 \ldots \ldots . \text { (iv) } \quad \left\{\because L \perp P_1\right\}\\
& \Rightarrow 2 l-m+n=0 \ldots \ldots . \text { (v) } \quad \left\{\because L \perp P_2\right\}
\end{aligned}$$

On solving equation (iv) and equation (v), we get

$$\frac{l}{1}=\frac{m}{-3}=\frac{n}{-5}$$

$$\therefore \quad$$ Equation of line L is $$\frac{x}{1}=\frac{y}{-3}=\frac{z}{-5}$$

Let any point on L is $$\mathrm{A}(k,-3 k,-5 k)$$

Now foot of perpendicular from $$A$$ to plane $$P_1$$ is given by

$$\begin{aligned}
& \frac{x-k}{1}=\frac{y+3 k}{2}=\frac{z+5 k}{-1}=-\frac{(k-6 k+5 k+1)}{1^2+2^2+1^2} \\
\Rightarrow \quad & \frac{x-k}{1}=\frac{y+3 k}{2}=\frac{z+5 k}{-1}=-\frac{1}{6} \\
\Rightarrow \quad & x=k-\frac{1}{6}, y=-3 k-\frac{1}{3}, z=-5 k+\frac{1}{6}
\end{aligned}$$

So, coordinates of foot of perpendicular is $$\left(k-\frac{1}{6},-3 k-\frac{1}{3},-5 k+\frac{1}{6}\right)$$

For $$k=0$$, foot of perpendicular $$\left(-\frac{1}{6},-\frac{1}{3}, \frac{1}{6}\right)$$

For $$k=\frac{1}{6}$$, foot of perpendicular $$\left(0,-\frac{5}{6},-\frac{2}{3}\right)$$

Hint :

(i) since all points on L are at constant distance from the planes $$\mathrm{P}_1$$ and $$\mathrm{P}_2$$. So line $$L$$ is perpendicular to normal of $$P_1$$ and $$P_2$$.

(ii) Find equation of line L using above condition and assume any point on L .

(iii) Use coordinates of foot of perpendicular drawn from a point $$\left(x_1 y_1 z_1\right)$$ to the plane $$a x+b y+c z+d=0$$ is given by

$$\frac{x-x_1}{a}=\frac{y-y_1}{b}=\frac{z-z_1}{c}=-\frac{a x_1+b y_1+c z_1+d}{a^2+b^2+c^2}$$

</details>

---

### Q376. (JEE ADVANCED 2015 · medium)

In $${R^3},$$ consider the planes $$\,{P_1}:y = 0$$ and $${P_2}:x + z = 1.$$ Let $${P_3}$$ be the plane, different from $${P_1}$$ and $${P_2}$$, which passes through the intersection of $${P_1}$$ and $${P_2}.$$ If the distance of the point $$(0,1, 0)$$ from $${P_3}$$ is $$1$$ and the distance of a point $$\left( {\alpha ,\beta ,\gamma } \right)$$ from $${P_3}$$ is $$2,$$ then which of the following relations is (are) true?

A. $$2\alpha  + \beta  + 2\gamma  + 2 = 0$$
B. $$2\alpha  - \beta  + 2\gamma  + 4 = 0$$
C. $$2\alpha  + \beta  - 2\gamma  - 10 = 0$$
D. $$2\alpha  - \beta  + 2\gamma  - 8 = 0$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Given, } \mathrm{P}_1: y=0 \quad \text{... (i)}\\
& \mathrm{P}_2: x+z-1=0 \quad \text{... (ii)}
\end{aligned}$$

Equation of plane $$P_3$$ passing through the intersection of plane $$P_1$$ and $$P_2$$ is given by

$$\mathrm{P}_3: x+z-1+\lambda y=0 \quad \text{... (iii)}$$

$$\because$$ Distance of the point $$(0,1,0)$$ from $$P_3$$ is 1.

$$\begin{aligned}
& \therefore \quad\left|\frac{0+\lambda+0-1}{\sqrt{1^2+\lambda^2+1^2}}\right|=1 \\
& \Rightarrow \quad\left|\frac{\lambda-1}{\sqrt{2+\lambda^2}}\right|=1 \\
& \Rightarrow \quad(\lambda-1)^2=1\left(\sqrt{2+\lambda^2}\right)^2 \\
& \Rightarrow \quad \lambda^2+1-2 \lambda=\lambda^2+2 \\
& \Rightarrow \quad \lambda=-\frac{1}{2} \\
\end{aligned}$$

Put the value of $$\lambda$$ in equation (iii), we get

$$\begin{aligned}
& \mathrm{P}_3: \quad x+z-1-\frac{1}{2} y=0 \\
& \Rightarrow \quad 2 x-y+2 z-2=0
\end{aligned}$$

$$\because$$ Distance of a point $$(\alpha, \beta, \gamma)$$ from $$\mathrm{P}_3$$ is 2

$$\begin{array}{ll}
\therefore & \left|\frac{2 \alpha-\beta+2 \gamma-2}{\sqrt{2^2+1^2+2^2}}\right|=2 \\
\Rightarrow & \left|\frac{2 \alpha-\beta+2 \gamma-2}{3}\right|=2 \\
\Rightarrow & 2 \alpha-\beta+2 \gamma-2= \pm 6 \\
\Rightarrow & 2 \alpha-\beta+2 \gamma=8 \text { or }-4 \\
\Rightarrow & 2 \alpha-\beta+2 \gamma-8=0 \text { or } 2 \alpha-\beta+2 \gamma+4=0
\end{array}$$

Hint :

(i) Equation of plane passing through the intersection of two plane $$P_1$$ and $$P_2$$ is given by $$\mathrm{P}_1+\lambda \mathrm{P}_2=0$$; where $$\lambda$$ is a constant.

(ii) Distance of a point $$\left(x_1 y_1 z_1\right)$$ from plane $$a x +b y+c z+d=0$$ is $$\left|\frac{a x_1+b y_1+c z_1+d}{\sqrt{a^2+b^2+c^2}}\right|$$

</details>

---

### Q377. (JEE MAIN 2014 · medium)

The image of the line $${{x - 1} \over 3} = {{y - 3} \over 1} = {{z - 4} \over { - 5}}\,$$ in the plane $$2x-y+z+3=0$$ is the line :

A. $${{x - 3} \over 3} = {{y + 5} \over 1} = {{z - 2} \over { - 5}}$$
B. $${{x - 3} \over { - 3}} = {{y + 5} \over { - 1}} = {{z - 2} \over 5}\,$$
C. $${{x + 3} \over 3} = {{y - 5} \over 1} = {{z - 2} \over { - 5}}\,$$
D. $${{x + 3} \over { - 3}} = {{y - 5} \over { - 1}} = {{z + 2} \over 5}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/vapA7Pwue0tGrrsYa/1p0cGsbymWkBs2OZu0vgPyDZoLlh1/HrhKbEjow1M9mlj3wHmiBW/image.png)

$${{a - 1} \over 2} = {{b - 3} \over { - 1}} = {{c - 4} \over 1} = \lambda \left( {let} \right)$$

$$ \Rightarrow a = 2\lambda  + 1,\,\,b = 3 - \lambda ,\,\,c = 4 + \lambda $$

$$p = \left( {{{a + 1} \over 2},{{b + 3} \over 2},{{c + 4} \over 2}} \right)$$

$$ = \left( {\lambda  + 1,{{6 - \lambda } \over 2},{{\lambda  + 8} \over 2}} \right)$$

$$\therefore$$ $$2\left( {\lambda  + 1} \right) - {{6 - \lambda } \over 2} + {{\lambda  + 8} \over 2} + 3 = 0$$

$$3\lambda  + 6 = 0 \Rightarrow \lambda  =  - 2$$

$$a =  - 3,b = 5,c = 2$$ 

Required line is $${{x + 3} \over 3} = {{y - 5} \over 1} = {{z - 2} \over { - 5}}$$

</details>

---

### Q378. (JEE MAIN 2014 · medium)

The angle between the lines whose direction cosines satisfy the equations $$l+m+n=0$$ and $${l^2} = {m^2} + {n^2}$$ is :

A. $${\pi  \over 6}$$
B. $${\pi  \over 2}$$
C. $${\pi  \over 3}$$
D. $${\pi  \over 4}$$

**Answer:** C

<details><summary>Solution</summary>

Given 

$$l + m + n = 0$$ and $${l^2} = {m^2} + {n^2}$$

Now, $${\left( { - m - n} \right)^2} = {m^2} + {n^2}$$

$$ \Rightarrow mn = 0 \Rightarrow m = 0\,\,$$ or $$\,\,n = 0$$

If $$m=0$$ then $$l=-n$$ 

We know 

$${l^2} + {m^2} + {n^2} = 1 \Rightarrow n =  \pm {1 \over {\sqrt 2 }}$$

i.e.$$\left( {{l_1},{m_1},{n_1}} \right) = \left( { - {1 \over {\sqrt 2 }},0,{1 \over {\sqrt 2 }}} \right)$$

If $$n=0$$ then $$l=-m$$ 

$${l^2} + {m^2} + {n^2} = 1\,\,\, \Rightarrow 2{m^2} = 1$$

$$ \Rightarrow m =  \pm {1 \over {\sqrt 2 }}$$

Let $$m = {1 \over {\sqrt 2 }} \Rightarrow l =  - {1 \over {\sqrt 2 }}$$ 

and $$n=0$$ 

$$\left( {{l_2},{m_2},{n_2}} \right) = \left( { - {1 \over {\sqrt 2 }},{1 \over {\sqrt 2 }},0} \right)$$

$$\therefore$$ $$\cos \theta  = {1 \over 2} \Rightarrow \theta  = {\pi  \over 3}$$

</details>

---

### Q379. (JEE ADVANCED 2014 · medium)

From a point $$P\left( {\lambda ,\lambda ,\lambda } \right),$$ perpendicular $$PQ$$ and $$PR$$ are drawn respectively on the lines $$y=x, z=1$$ and $$y=-x, z=-1.$$ If $$P$$ is such that $$\angle QPR$$ is a right angle, then the possible value(s) of $$\lambda $$ is/(are)

A. $$\sqrt 2 $$
B. $$1$$
C. $$-1$$
D. $$-\sqrt 2 $$

**Answer:** C

<details><summary>Solution</summary>

Line $L_1$ given by $y=x ; z=1$ can be expressed

$$
L_1: \frac{X}{1}=\frac{Y}{1}=\frac{z-1}{0}
$$

$$
\begin{aligned}
\frac{x}{1} & =\frac{y}{1}=\frac{z-1}{0}=\alpha (say)\\\\
\Rightarrow  x & =\alpha, y=\alpha, z=1
\end{aligned}
$$

Let the coordinates of $Q$ on $L_1$ be $(\alpha, \alpha, 1)$ 

Line $L_2$ given by $y=-x, z=-1$ can be expressed as

$L_2: \frac{x}{1}=\frac{y}{-1}=\frac{z+1}{0}$

$\frac{x}{1}=\frac{y}{-1}=\frac{z+1}{0}=\beta $ (say)

$$
\Rightarrow \quad x=\beta, y=-\beta, z=-1
$$

Let the coordinates of $R$ on $L_2$ be $(\beta,-\beta,-1)$.

Direction ratios of $P Q$ are $\lambda-\alpha, \lambda-\alpha, \lambda-1$.

Now, $P Q \perp L_1$

$\begin{aligned} & \therefore 1(\lambda-\alpha)+1 \cdot(\lambda-\alpha)+0 \cdot(\lambda-1)=0 \\\\ & \Rightarrow  \lambda=\alpha \\\\ & \therefore Q(\lambda, \lambda, 1)\end{aligned}$

Direction ratio of $P R$ are

$$
\lambda-\beta, \lambda+\beta, \lambda+1 \text {. }
$$

Now, $P R \perp L_2$

$\begin{aligned} & \therefore 1(\lambda-\beta)+(-1)(\lambda+\beta)+0(\lambda+1)=0 \\\\ & \lambda-\beta-\lambda-\beta=0 \\\\ & \Rightarrow  \beta=0 \\ & \end{aligned}$

$\therefore R(0,0,-1)$

Now, as $ \angle Q P R=90^{\circ}$

$$
\text { (as } a_1 a_2+b_1 b_2+c_1 c_2=0 \text {, }
$$
if two lines with DR's
$a_1, b_1, c_1 ; a_2, b_2, c_2$ are perpendicular)

$\begin{array}{cc}\therefore & (\lambda-\lambda)(\lambda-0)+(\lambda-\lambda)(\lambda-0)  +(\lambda-1)(\lambda+1)=0 \\\\ 
&\Rightarrow  (\lambda-1)(\lambda+1)=0 \\\\ 
&\Rightarrow  \lambda=1 \text { or } \lambda=-1\end{array}$

$\lambda=1$, rejected as $P$ and $Q$ are different points.

$$
\Rightarrow \lambda=-1
$$

</details>

---

### Q380. (JEE MAIN 2013 · medium)

If the lines $${{x - 2} \over 1} = {{y - 3} \over 1} = {{z - 4} \over { - k}}$$ and $${{x - 1} \over k} = {{y - 4} \over 2} = {{z - 5} \over 1}$$ are coplanar, then $$k$$ can have :

A. any value
B. exactly one value
C. exactly two values
D. exactly three values

**Answer:** C

<details><summary>Solution</summary>

Given lines will be coplanar

If $$\,\,\,\,\left| {\matrix{
   { - 1} & 1 & 1  \cr 
   1 & 1 & { - k}  \cr 
   k & 2 & 1  \cr 

 } } \right| = 0$$ 

$$ \Rightarrow  - 1\left( {1 + 2k} \right) - \left( {1 + {k^2}} \right) + 1\left( {2 - k} \right) = 0$$

$$ \Rightarrow k = 0, - 3$$

</details>

---

### Q381. (JEE MAIN 2013 · easy)

Distance between two parallel planes $$2x+y+2z=8$$ and $$4x+2y+4z+5=0$$ is :

A. $${3 \over 2}$$
B. $${5 \over 2}$$
C. $${7 \over 2}$$
D. $${9 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

$$2x + y + 2z - 8 = 0\,\,\,\,\,\,\,\,\,\,\,\,...\left( {Plane\,\,1} \right)$$

$$2x + y + 2z + {5 \over 2} = 0\,\,\,\,\,\,\,\,\,\,\,...\left( {Plane\,\,2} \right)$$ 

Distance between Plane $$1$$ and $$2$$ 

$$ = \left| {{{ - 8 - {5 \over 2}} \over {\sqrt {{2^2} + {1^2} + {2^2}} }}} \right|$$

$$ = \left| {{{ - 21} \over 6}} \right| = {7 \over 2}$$

</details>

---

### Q382. (JEE ADVANCED 2013 · medium)

Consider the lines 

$${L_1}:{{x - 1} \over 2} = {y \over { - 1}} = {{z + 3} \over 1},{L_2} : {{x - 4} \over 1} = {{y + 3} \over 1} = {{z + 3} \over 2}$$ 

and the planes $${P_1}:7x + y + 2z = 3,{P_2} = 3x + 5y - 6z = 4.$$ Let $$ax+by+cz=d$$ be the equation of the plane passing through the point of intersection of lines $${L_1}$$ and $${L_2},$$ and perpendicular to planes $${P_1}$$ and $${P_2}.$$
Match List $$I$$ with List $$II$$ and select the correct answer using the code given below the lists: 

**List $$I$$**

**(P.)** $$a=$$

**(Q.)** $$b=$$

**(R.)** $$c=$$

**(S.)** $$d=$$ 

**List $$II$$**

**(1.)** $$13$$

**(2.)** $$-3$$

**(3.)** $$1$$

**(4.)** $$-2$$

A. $$P = 3,Q = 2,R = 4,S = 1$$
B. $$P = 1,Q = 3,R = 4,S = 2$$
C. $$P = 3,Q = 2,R = 1,S = 4$$
D. $$P = 2,Q = 4,R = 1,S = 3$$

**Answer:** A

<details><summary>Solution</summary>

Let $$Q$$ is the point of intersection of lines

$$\begin{aligned}
& \mathrm{L}_1: \frac{x-1}{2}=\frac{y}{-1}=\frac{z+3}{1}=\lambda \text { and } \\
& \mathrm{L}_2: \frac{x-4}{1}=\frac{y+3}{1}=\frac{z+3}{2}=\mu \\
& \mathrm{Q}=(1+2 \lambda,-\lambda,-3+\lambda) \\
& =(4+\mu,-3+\mu,-3+2 \mu) \\
& \Rightarrow \lambda=3-\mu \text { and } \lambda=2 \mu \\
& \Rightarrow \lambda=2 \mu=3-\mu \\
& \Rightarrow \mu=1, \lambda=2 \\
& \therefore \quad Q=(5,-2,-1) \\
\end{aligned}$$

Given, the plane $$a x+b y+c z=d$$ passing through the intersection of lines $$\mathrm{L}_1$$ and $$\mathrm{L}_2$$

$$\therefore \quad \mathrm{Q}(5,-2,-1)$$ satisfy the equation

$$\begin{aligned}
& a x+b y+c z=d \\
\Rightarrow & 5 a-2 b-c=d \quad \text{... (i)}
\end{aligned}$$

Given, the plane $$a x+b y+c z=d$$ is perpendicular to both the planes $$3 x+5 y-6 z =4$$ and $$7 x+y+2 z=3$$

$$\therefore \quad a \hat{i}+b \hat{j}+c \hat{k}$$ is parallel to

$$\begin{aligned}
& (7 \hat{i}+\hat{j}+2 \hat{k}) \times(3 \hat{i}+5 \hat{j}-6 \hat{k}) \\
\Rightarrow & a \hat{i}+b \hat{j}+c \hat{k}=\gamma\left|\begin{array}{ccc}
\hat{i} & \hat{j} & \hat{k} \\
7 & 1 & 2 \\
3 & 5 & -6
\end{array}\right| \\
\Rightarrow & a \hat{i}+b \hat{j}+c \hat{k}=-16 \gamma \hat{i}+48 \gamma \hat{j}+32 \gamma \hat{k} \\
\Rightarrow & a=-16 \gamma, b=48 \gamma, c=32 \gamma
\end{aligned}$$

If $$\gamma=\frac{-1}{16}$$

$$\Rightarrow a=1, b=-3, c=-2$$

Put $$a=1, b=-3$$ and $$c=-2$$ in the equation (i)

$$\begin{aligned}
& \Rightarrow d=5+6+2 \\
& \Rightarrow d=13
\end{aligned}$$

Hints:

(i) If a plane $$\mathrm{P}=0$$ is perpendicular to both planes $$P_1=0$$ and $$P_2=0$$, then normal vector of $$P$$ is parallel to cross Product of normals of planes $$\mathrm{P}_1$$ and $$\mathrm{P}_2$$.

(ii) Recall the method of finding the point of intersection of two lines in three Dimensional co-ordinate geometry.

</details>

---

### Q383. (JEE ADVANCED 2013 · medium)

Perpendiculars are drawn from points on the line $\frac{x+2}{2}=\frac{y+1}{-1}=\frac{z}{3}$ to the plane $x+y+$ $z=3$. The foot of perpendiculars lie on the line

A. $\frac{x}{5}=\frac{y-1}{8}=\frac{z-2}{-13}$
B. $\frac{x}{2}=\frac{y-1}{3}=\frac{z-2}{-5}$
C. $\frac{x}{4}=\frac{y-1}{3}=\frac{z-2}{-7}$
D. $\frac{x}{2}=\frac{y-1}{-7}=\frac{z-2}{5}$

**Answer:** D

<details><summary>Solution</summary>

Let $ P $ be a general point on the line :

$$ \frac{x+2}{2} = \frac{y+1}{-1} = \frac{z}{3} = \lambda $$

Therefore, the coordinates of $ P $ can be expressed as :

$$ P = (-2 + 2\lambda, -1 - \lambda, 3\lambda) $$

Now, let $(h, k, w)$ represent the foot of the perpendicular from $ P $ to the plane $ x + y + z = 3 $.

We use the formula for the foot of the perpendicular from a point to a plane :

$$  h = \frac{-1 \cdot (-2 + 2\lambda - 1 - \lambda + 3\lambda - 3)}{1^2 + 1^2 + 1^2} + (-2 + 2\lambda), \\   k = \frac{-1 \cdot (-2 + 2\lambda - 1 - \lambda + 3\lambda - 3)}{1^2 + 1^2 + 1^2} + (-1 - \lambda), \\  w = \frac{-1 \cdot (-2 + 2\lambda - 1 - \lambda + 3\lambda - 3)}{1^2 + 1^2 + 1^2} + 3\lambda  $$

Simplifying these, we get :

$$  h = \frac{+2\lambda}{3}, \\  k = \frac{-7\lambda}{3} + 1, \\  w = \frac{5\lambda}{3} + 2  $$

So, we can express $ \lambda $ and the coordinates $ (h, k, w) $ as :

$$  \frac{h}{2} = \frac{k - 1}{-7} = \frac{w - 2}{5} = \frac{\lambda}{3}  $$

Therefore, the locus of the foot of the perpendiculars is :

$$  \frac{x}{2} = \frac{y - 1}{-7} = \frac{z - 2}{5} = \frac{\lambda}{3}  $$

Thus, the line on which the feet of the perpendiculars lie is represented as :

$$ \frac{x}{2} = \frac{y - 1}{-7} = \frac{z - 2}{5} $$

</details>

---

### Q384. (JEE ADVANCED 2013 · medium)

Two lines $${L_1}:x = 5,{y \over {3 - \alpha }} = {z \over { - 2}}$$ and $${L_2}:x = \alpha ,{y \over { - 1}} = {z \over {2 - \alpha }}$$  are coplanar. Then $$\alpha $$ can take value(s)

A. $$1$$
B. $$2$$
C. $$3$$
D. $$4$$

**Answer:** D

<details><summary>Solution</summary>

Given two line

$$\mathrm{L}_1: \frac{x-5}{0}=\frac{y}{3-\alpha}=\frac{z}{-2}$$ and

$$\mathrm{L}_2: \frac{x-\alpha}{0}=\frac{y}{-1}=\frac{z}{2-\alpha}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzry5p9o/e1b5c16a-9d73-4112-ae9f-64883db99d95/eeb5c6c0-592f-11ef-8186-a7426c236a15/file-jaoe38c1lzry5p9p.png)

$$\Rightarrow \overrightarrow{\mathrm{AB}}=(\alpha-5) \hat{i}+0 \hat{j}+0 \hat{k}$$

$$\therefore \quad \mathrm{L}_1$$ and $$\mathrm{L}_2$$ are coplanar

$$\therefore$$ The scalar triple product of $$\overrightarrow{\mathrm{AB}}, 0 \hat{i}+(3-\alpha) \hat{j}-2 \hat{k}$$ and $$0 \hat{i}-\hat{j}+(2-\alpha) \hat{k}$$ is zero.

$$\begin{aligned}
& \\
\Rightarrow \quad & \left|\begin{array}{ccc}
\alpha-5 & 0 & 0 \\
0 & 3-\alpha & -2 \\
\alpha & -1 & (2-\alpha)
\end{array}\right|=0 \\
\Rightarrow \quad & (\alpha-5)[(3-\alpha)(2-\alpha)-2]=0 \\
\Rightarrow \quad & (\alpha-5)\left(\alpha^2-5 \alpha+4\right)=0 \\
\Rightarrow \quad & (\alpha-5)(\alpha-1)(\alpha-4)=0 \\
\Rightarrow \quad & \alpha=1,4,5
\end{aligned}$$

Hints :

If two line $$\frac{x-x_1}{a_1}=\frac{y-y_1}{b_1}=\frac{z-z_1}{c_1}$$ and $$\frac{x-x_2}{a_2}=\frac{y-y_2}{b_2}=\frac{z-z_2}{c_2}$$ are coplanar, then $$\left|\begin{array}{ccc}x_1-x_2 & y_1-y_2 & y_2-y_3 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2\end{array}\right|=0$$

</details>

---

### Q385. (JEE ADVANCED 2013 · medium)

A line $$l$$ passing through the origin is perpendicular to the lines 
$$$\,{l_1}:\left( {3 + t} \right)\widehat i + \left( { - 1 + 2t} \right)\widehat j + \left( {4 + 2t} \right)\widehat k,\,\,\,\,\, - \infty  < t < \infty $$$
$$${l_2}:\left( {3 + 2s} \right)\widehat i + \left( {3 + 2s} \right)\widehat j + \left( {2 + s} \right)\widehat k,\,\,\,\,\, - \infty  < s < \infty $$$

Then, the coordinate(s) of the points(s) on $${l_2}$$ at a distance of $$\sqrt {17} $$ from the point of intersection of $$l$$ and $${l_1}$$ is (are)

A. $$\left( {{7 \over 3},{7 \over 3},{5 \over 3}} \right)$$
B. $$\left( { - 1, - 1,0} \right)$$
C. $$\left( {1,1,1} \right)$$
D. $$\left( {{7 \over 9},{7 \over 9},{8 \over 9}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Given two lines.

$$\begin{gathered}
l_1:(3+t) \hat{i}+(-1+2 t) \hat{j}+(4+2 t) \hat{k} \text { and } \\
l_2:(3+2 s) \hat{i}+(3+2 s) \hat{j}+(2+s) \hat{k} \\
\Rightarrow l_1: \frac{x-3}{1}=\frac{y+1}{2}=\frac{z-4}{2}=t \text { and } \\
\quad l_2: \frac{x-3}{2}=\frac{y-3}{2}=\frac{z-2}{1}=s
\end{gathered}$$

Given, a line $$l$$ is perpendicular to $$l_1$$ and $$l_2$$

$$\therefore \quad l$$ is parallel to $$l_1 \times l_2$$

$$\begin{aligned}
& \Rightarrow \vec{l}_1 \times \vec{l}_2=\left|\begin{array}{lll}
\hat{i} & \hat{j} & \hat{k} \\
1 & 2 & 2 \\
2 & 2 & 1
\end{array}\right| \\
& \Rightarrow \vec{l}_1 \times \vec{l}_2=-2 \hat{i}+3 \hat{j}-2 \hat{k}
\end{aligned}$$

The equation of line $$l$$ passing through origin and parallel to $$-2 \hat{i}+3 \hat{j}-2 \hat{k}$$ is

$$l: \frac{x}{-2}=\frac{y}{3}=\frac{z}{-2}=\lambda$$

Let P is the point of intersection of $$l$$ and $$l_1$$

$$\begin{aligned}
& \Rightarrow \mathrm{P}=(-2 \lambda, 3 \lambda,-2 \lambda)=(3+t,-1+2 t, 4+2 t) \\
& \Rightarrow \lambda=\frac{3+t}{-2}=\frac{-1+2 t}{3}=\frac{4+2 t}{-2} \\
& \Rightarrow t=-1, \lambda=-1
\end{aligned}$$

$$\text { So, } \mathrm{P}=(2,-3,2)$$

Let Q is a point on the line $$l_2$$

$$Q=(3+2 s, 3+2 s, 2+s)$$

Apply $$|\mathrm{PQ}|=\sqrt{17}$$

$$\begin{aligned}
& \Rightarrow \sqrt{(3+2 s-2)^2+(3+2 s+3)^2+(2+s-2)^2} \\
& =\sqrt{17} \\
& \Rightarrow \sqrt{9 s^2+28 s+37}=\sqrt{17} \\
& \Rightarrow \quad 9 s^2+28 s+37=17 \\
& \Rightarrow \quad 9 s^2+28 s+20=0 \\
& \Rightarrow \mathrm{s}=\frac{-28 \pm \sqrt{28^2-4 \times 9 \times 20}}{2.9} \\
& \Rightarrow \mathrm{s}=\frac{-28 \pm 8}{18} \\
& \Rightarrow \mathrm{s}=\frac{-10}{9},-2 \\
\end{aligned}$$

If $$s=-2$$, then $$Q=(-1,-1,0)$$

$$\text { If } s=-\frac{10}{9} \text {, then } Q=\left(\frac{7}{9}, \frac{7}{9}, \frac{8}{9}\right)$$

Hints :

(i) If $$l$$ is perpendicular to $$\vec{l}_1$$ and $$\vec{l}_2$$, then $$l$$ is parallel to $$\vec{l}_1 \times \vec{l}_2$$.

(ii) A general point on the line

$$\begin{gathered}
\quad \frac{x-x_1}{a}=\frac{y-y_1}{b}=\frac{z-z_1}{c}=\lambda \text { is } \\
\left(x_1+\lambda a, y_1+\lambda b, z_1+\lambda c\right) .
\end{gathered}$$

</details>

---

### Q386. (JEE MAIN 2012 · medium)

If the line $${{x - 1} \over 2} = {{y + 1} \over 3} = {{z - 1} \over 4}$$ and $${{x - 3} \over 1} = {{y - k} \over 2} = {z \over 1}$$ intersect, then $$k$$ is equal to :

A. $$-1$$
B. $${2 \over 9}$$
C. $${9 \over 2}$$
D. $$0$$

**Answer:** C

<details><summary>Solution</summary>

Given lines in vector form are 

$$\overrightarrow r  = \left( {\widehat i - \overrightarrow j  + \overrightarrow k } \right) + \lambda \left( {2\overrightarrow i  + 3\overrightarrow j  + 4\overrightarrow j } \right)$$ 

and $$\overrightarrow r  = \left( {3\widehat i + k\widehat j} \right) + \mu \left( {\widehat i + 2\widehat j + \widehat k} \right)$$

These will intersect if shortest distance between them $$=0$$ 

i.e.$$\left( {{{\overrightarrow a }_2} - {{\overrightarrow a }_1}} \right).\overrightarrow {{b_1}}  \times {\overrightarrow b _2} = 0$$ 

$$ \Rightarrow \left| {\matrix{
   {3 - 1} & {k + 1} & { - 1}  \cr 
   2 & 3 & 4  \cr 
   1 & 2 & 1  \cr 

 } } \right| = 0$$

$$ \Rightarrow 2\left( { - 5} \right) - \left( {k + 1} \right)\left( { - 2} \right) - 1\left( 1 \right) = 0$$

$$ \Rightarrow k = 9/2$$

</details>

---

### Q387. (JEE MAIN 2012 · easy)

A equation of a plane parallel to the plane $$x-2y+2z-5=0$$ and at a unit distance from the origin is :

A. $$x-2y+2z-3=0$$
B. $$x-2y+2z+1=0$$
C. $$x-2y+2z-1=0$$
D. $$x-2y+2z+5=0$$

**Answer:** A

<details><summary>Solution</summary>

Given equation of a plane is 

$$x - 2y + 2z - 5 = 0$$

So, Equation of parallel plane is given by 

$$x - 2y + 2z + d = 0$$

Now, it is given that distance from origin to the parallel planes is $$1.$$ 

$$\therefore$$ $$\left| {{d \over {\sqrt {{1^2} + {2^2} + {2^3}} }}} \right| = 1 \Rightarrow d =  \pm 3$$

So equation of required plane 

$$x - 2y + 2z \pm 3 = 0$$

</details>

---

### Q388. (JEE ADVANCED 2012 · medium)

The equation of a plane passing through the line of intersection of the planes $$x+2y+3z=2$$ and $$x-y+z=3$$ and at a distance $${2 \over {\sqrt 3 }}$$ from the point $$(3, 1, -1)$$ is

A. $$5x-11y+z=17$$
B. $$\sqrt 2 x + y = 3\sqrt 2  - 1$$
C. $$x + y + z = \sqrt 3 $$
D. $$x - \sqrt 2 y = 1 - \sqrt 2 $$

**Answer:** A

<details><summary>Solution</summary>

The equation of plane passing through the intersection of planes $$x+2 y+3 z-2=0$$ and $$x-y+z-3=0$$ is

$$\begin{aligned}
& \Rightarrow(x+2 y+3 z-2)+\lambda(x-y+z-3)=0 \\
& \Rightarrow(\lambda+1) x+(-\lambda+2) y+(\lambda+3) z-(3 \lambda+2)=0 \quad \text{... (i)}
\end{aligned}$$

$$\text { Given, the distance from }(3,1,-1) \text { is } \frac{2}{\sqrt{3}}$$

$$\begin{aligned}
& \Rightarrow \frac{2}{\sqrt{3}}=\frac{|3(\lambda+1)+1 \cdot(-\lambda+2)-1 \cdot(\lambda+3)-(3 \lambda+2)|}{\sqrt{(\lambda+1)^2+(-\lambda+2)^2+(\lambda+3)^2}} \\
& \Rightarrow \frac{2}{\sqrt{3}}=\frac{|-2 \lambda|}{\sqrt{3 \lambda^2+4 \lambda+14}} \\
& \Rightarrow 2 \sqrt{3 \lambda^2+4 \lambda+14}=2|\lambda| \sqrt{3} \\
& \Rightarrow \sqrt{3 x^2+4 \lambda+14}=\sqrt{3}|\lambda|
\end{aligned}$$

On squaring both side

$$\begin{aligned}
& \Rightarrow 3 \lambda^2+4 \lambda+14=3 \lambda^2 \\
& \Rightarrow \lambda=-\frac{7}{2}
\end{aligned}$$

Put $$\lambda=-\frac{7}{2}$$ in the equation (i)

$$\begin{aligned}
& \Rightarrow\left(-\frac{7}{2}+1\right) x+\left(\frac{7}{2}+2\right) y+\left(-\frac{7}{2}+3\right) z  +\frac{21}{2}-2=0 \\
& \Rightarrow \frac{-5}{2} x+\frac{11}{2} y-\frac{1}{2} z+\frac{17}{2}=0 \\
& \Rightarrow \quad 5 x-11 y+z=17 \\
\end{aligned}$$

</details>

---

### Q389. (JEE ADVANCED 2012 · medium)

The point $$P$$ is the intersection of the straight line joining the points $$Q(2, 3, 5)$$ and $$R(1, -1, 4)$$ with the plane $$5x-4y-z=1.$$ If $$S$$ is the foot of the perpendicular drawn from the point $$T(2, 1, 4)$$ to $$QR,$$ then the length of the line segment $$PS$$ is

A. $${{1 \over {\sqrt 2 }}}$$
B. $${\sqrt 2 }$$
C. $$2$$
D. $${2\sqrt 2 }$$

**Answer:** A

<details><summary>Solution</summary>

Equation of line QR is

$$\frac{x-2}{1}=\frac{y-3}{4}=\frac{z-5}{1}=\lambda$$

General point on QR will be $$(\lambda+2,4 \lambda+3, \lambda+5)$$

Let $$P \equiv(\lambda+2,4 \lambda+3, \lambda+5)$$

Since, point P also lies on the plane.

$$\begin{array}{rrrl}
\therefore & 5(\lambda+2)-4(4 \lambda+3)-(\lambda+5) & =1 \\
\Rightarrow & 5 \lambda+10-16 \lambda-12-\lambda-5 & =1 \\
\Rightarrow & -12 \lambda-7 & =1
\end{array}$$

$$\begin{array}{rrrl}
\Rightarrow & \lambda &=\frac{-8}{12} \\
\Rightarrow & \lambda &=\frac{-2}{3}
\end{array}$$

Hence,

$$\begin{aligned}
P & \equiv\left(\frac{-2}{3}+2,4\left(\frac{-2}{3}\right)+3, \frac{-2}{3}+5\right) \\
& \equiv\left(\frac{4}{3}, \frac{1}{3}, \frac{13}{3}\right)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzuwxm49/44378e34-9c00-487b-9faa-50c90ace73f7/7e9f5290-5ad1-11ef-8c7b-af8cf9e332e1/file-jaoe38c1lzuwxm4a.png)

Now, for TS to be perpendicular to QR,

$$
\begin{array}{rlrl} 
& \lambda+4(4 \lambda+2)+(\lambda+1) & =0 \\
\Rightarrow & \lambda \lambda+16 \lambda+8+\lambda+1 & =0 \\
\Rightarrow & 18 \lambda =-9 \\
\Rightarrow &  \lambda =\frac{-1}{2}
\end{array}$$

$$\begin{aligned}
\therefore \quad \text { Point } S & \equiv\left(\frac{-1}{2}+2,4\left(\frac{-1}{2}\right)+3, \frac{-1}{2}+5\right) \\
& \equiv\left(\frac{3}{2}, 1, \frac{9}{2}\right)
\end{aligned}$$

$$\therefore$$ Length of line segment PS

$$\begin{aligned}
& =\sqrt{\left(\frac{4}{3}-\frac{3}{2}\right)^2+\left(\frac{1}{3}-1\right)^2+\left(\frac{13}{3}-\frac{9}{2}\right)^2} \\
& =\sqrt{\frac{1}{36}+\frac{4}{9}+\frac{1}{36}} \\
& =\sqrt{\frac{1+16+1}{36}} \\
& =\sqrt{\frac{18}{36}} \\
& =\frac{1}{\sqrt{2}}
\end{aligned}$$

</details>

---

### Q390. (JEE ADVANCED 2012 · medium)

If the straight lines $$\,{{x - 1} \over 2} = {{y + 1} \over k} = {z \over 2}$$ and $${{x + 1} \over 5} = {{y + 1} \over 2} = {z \over k}$$ are coplanar, then the plane (s) containing these two lines is (are)

A. $$y+2z=-1$$
B. $$y+z=-1$$
C. $$y-z=-1$$
D. $$y-2z=-1$$

**Answer:** B

<details><summary>Solution</summary>

Given, the lines $$\frac{x-1}{2}=\frac{y+1}{k}=\frac{z}{2}$$ and $$\frac{x+1}{5}=\frac{y+1}{2}=\frac{z}{k}$$ are coplanar.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzvkbzyo/c9c658b3-e4e6-437d-a25e-a66022367d2b/009d9d00-5b2d-11ef-946b-7ff9f6873b9c/file-jaoe38c1lzvkbzyp.png)

Apply the scalar triple product of $$(2 \hat{i}+k \hat{j}+2 \hat{k}),(5 \hat{i}+2 \hat{j}+k \hat{k})$$ and $$(-2 \hat{i}+0 \hat{j}+0 \hat{k})$$ is zero.

$$\begin{aligned}
& \Rightarrow\left|\begin{array}{ccc}
-2 & 0 & 0 \\
2 & k & 2 \\
5 & 2 & k
\end{array}\right|=0 \\
& \Rightarrow-2\left(k^2-4\right)=0 \\
& \Rightarrow \quad k= \pm 2 \\
\end{aligned}$$

For the equation of plane containing given lines, apply scalar triple product of $$(x-1) \hat{i}+(y+1) \hat{j}+z \hat{k}, 2 \hat{i}$$ and $$2 \hat{i}+k \hat{j}+2 \hat{k}$$ is zero.

$$\begin{array}{lrl}
\Rightarrow & \left|\begin{array}{ccc}
x-1 & y+1 & z \\
-2 & 0 & 0 \\
2 & \pm 2 & 2
\end{array}\right|=0 \\
\Rightarrow & 4(y+1)-2 k z=0 \\
\Rightarrow & 2(y+1)-( \pm 2) z=0 \\
\Rightarrow & y+1 \mp z=0 \\
\Rightarrow & y-z+1=0, y+z+1=0
\end{array}$$

</details>

---

### Q391. (JEE MAIN 2011 · medium)

If the angle between the line $$x = {{y - 1} \over 2} = {{z - 3} \over \lambda }$$ and the plane 

$$x+2y+3z=4$$ is $${\cos ^{ - 1}}\left( {\sqrt {{5 \over {14}}} } \right),$$ then $$\lambda $$ equals :

A. $${3 \over 2}$$
B. $${2 \over 5}$$
C. $${5 \over 3}$$
D. $${2 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

If $$\theta $$ be the angle between the given line and plane, then 

$$\sin \theta  = {{1 \times 1 + 2 \times 2 + \lambda  \times 3} \over {\sqrt {{1^2} + {2^2} + {\lambda ^2}} .\sqrt {{1^2} + {2^2} + {3^2}} }}$$

$$ = {{5 + 3\lambda } \over {\sqrt {14} .\sqrt {5 + {\lambda ^2}} }}$$ 

But it is given that 

$$\theta  = {\cos ^{ - 1}}\sqrt {{5 \over {14}}}  \Rightarrow \sin \theta  = {3 \over {\sqrt {14} }}$$

$$\therefore$$ $${{5 + 3\lambda } \over {\sqrt {14} \sqrt {5 + {\lambda ^2}} }} = {3 \over {\sqrt {14} }} \Rightarrow \lambda  = {2 \over 3}$$

</details>

---

### Q392. (JEE MAIN 2011 · medium)

**Statement - 1 :** The point $$A(1,0,7)$$ is the mirror image of the point 

$$B(1,6,3)$$ in the line : $${x \over 1} = {{y - 1} \over 2} = {{z - 2} \over 3}$$ 

**Statement - 2 :** The line $${x \over 1} = {{y - 1} \over 2} = {{z - 2} \over 3}$$ bisects the line 

segment joining $$A(1,0,7)$$ and $$B(1, 6, 3)$$

A. Statement -1 is true, Statement -2 is true; Statement -2 is **not** a correct explanation for Statement -1.
B. Statement -1 is true, Statement - 2 is false.
C. Statement - 1 is false , Statement -2 is true.
D. Statement -1 is true, Statement -2 is true; Statement -2 is  a correct explanation for Statement -1.

**Answer:** A

<details><summary>Solution</summary>

The directions ratios of the line segment joining points 

$$A\left( {1,0,7} \right)\,\,$$ and $$\,\,\,B\left( {1,6,3} \right)$$ are $$0,6, - 4.$$

The direction ratios of the given line are $$1,2,3.$$

Clearly $$1 \times 0 + 2 \times 6 + 3 \times \left( { - 4} \right) = 0$$

So, the given line is perpendicular to line $$AB.$$

Also, the mid point of $$A$$ and $$B$$ is $$\left( {1,3,5} \right)$$ which lies on the given line. 

So, the image of $$B$$ in the given line is $$A$$, because the given line is the perpendicular bisector of line segment joining points $$A$$ and $$B$$, But statement -$$2$$ is not a correct explanation for statement$$-1.$$

</details>

---

### Q393. (JEE MAIN 2010 · easy)

A line $$AB$$ in three-dimensional space makes angles $${45^ \circ }$$ and $${120^ \circ }$$ with the positive $$x$$-axis and the positive $$y$$-axis respectively. If $$AB$$ makes an acute angle $$\theta $$ with the positive  $$z$$-axis, then $$\theta $$ equals :

A. $${45^ \circ }$$
B. $${60^ \circ }$$
C. $${75^ \circ }$$
D. $${30^ \circ }$$

**Answer:** B

<details><summary>Solution</summary>

Direction cosines of the line :

$$\ell  = \cos {45^ \circ } = {1 \over {\sqrt 2 }},m = \cos {120^ \circ } = {{ - 1} \over 2},\pi  = \cos \theta $$

where $$\theta $$ is the angle, which line makes with positive $$z$$-axis.

Now $${\ell ^2} + {m^2} + {n^2} = 1$$

$$ \Rightarrow {1 \over 2} + {1 \over 4} + {\cos ^2}\theta  = 1,\,\,{\cos ^2}\theta  = {1 \over 4}$$

$$ \Rightarrow \cos \theta  = {1 \over 2}\,\,\,\,\left( \theta  \right.$$ being acute)

$$ \Rightarrow 0 = {\pi  \over 3}$$

</details>

---

### Q394. (JEE MAIN 2010 · medium)

**Statement-1 :** The point $$A(3, 1, 6)$$ is the mirror image of the point $$B(1, 3, 4)$$ in the plane $$x-y+z=5.$$ 

**Statement-2 :**  The plane $$x-y+z=5$$ bisects the line segment joining $$A(3, 1, 6)$$ and $$B(1, 3, 4).$$

A. Statement - 1 is true, Statement - 2 is true; Statement - 2 is **not** a correct explanation for Statement - 1.
B. Statement - 1 is true, Statement - 2 is false.
C. Statement - 1 is false , Statement - 2 is true.
D. Statement - 1 is true, Statement - 2 is true; Statement - 2 is  a correct explanation for Statement - 1.

**Answer:** A

<details><summary>Solution</summary>

$$A\left( {3,1,6} \right);\,\,B = \left( {1,3,4} \right)$$

Mid-point of $$AB = \left( {2,2,5} \right)$$ lies on the plane. 

and d.r's of $$AB=(2,-2,2)$$

d.r's of normal to plane $$ = \left( {1, - 1,1} \right).$$

Direction ratio of $$AB$$ and normal to the plane are proportional therefore, 

$$AB$$ is perpendicular to the plane 

$$\therefore$$ $$A$$ is image of $$B$$ 

Statement-$$2$$ is correct but it is not correct explanation.

</details>

---

### Q395. (JEE ADVANCED 2010 · medium)

Equation of the plane containing the straight line $${x \over 2} = {y \over 3} = {z \over 4}$$ and perpendicular to the plane containing the straight lines $${x \over 3} = {y \over 4} = {z \over 2}$$ and $${x \over 4} = {y \over 2} = {z \over 3}$$ is

A. $$x+2y-2z=0$$
B. $$3x+2y-2z=0$$
C. $$x-2y+z=0$$
D. $$5x+2y-4z=0$$

**Answer:** C

<details><summary>Solution</summary>

Plane 1 : $$ax + by + cz = 0$$ contains line $${x \over 2} = {y \over 3} = {z \over 4}$$. Therefore,

$$2a + 3b + 4c = 0$$ ..... (1)

Plane 2 : $$a'x + b'y + c'z = 0$$ is perpendicular to plane containing line $${x \over 3} = {y \over 4} = {z \over 2}$$ and $${x \over 4} = {y \over 2} = {z \over 3}$$.

Hence, $$3a' + 4b' + 2c' = 0$$ and $$4a' + 2b' + 3c' = 0$$.

$$ \Rightarrow {{a'} \over {12 - 4}} = {{b'} \over {8 - 9}} = {{c'} \over {6 - 16}}$$

$$ \Rightarrow 8a - b - 10c = 0$$ .... (2)

From Eq. (1) and (2), we get

$${a \over { - 30 + 4}} = {b \over {32 + 20}} = {c \over { - 2 - 24}}$$

$$\Rightarrow$$ Equation of plane is $$x - 2y + z = 0$$

</details>

---

### Q396. (JEE ADVANCED 2010 · hard)

Match the statement in **Column-$$I$$** with the values in  **Column-$$II$$** 
$$\,\,\,\,$$ $$\,\,\,\,$$ $$\,\,\,\,$$ **Column-$$I$$** 

(A)$$\,\,\,\,$$ A line from the origin meets the lines $$\,{{x - 2} \over 1} = {{y - 1} \over { - 2}} = {{z + 1} \over 1}$$

and $${{x - {8 \over 3}} \over 2} = {{y + 3} \over { - 1}} = {{z - 1} \over 1}$$ at $$P$$ and $$Q$$ respectively. If length $$PQ=d,$$ then $${d^2}$$ is

(B)$$\,\,\,\,$$ The values of $$x$$ satisfying $${\tan ^{ - 1}}\left( {x + 3} \right) - {\tan ^{ - 1}}\left( {x - 3} \right) = {\sin ^{ - 1}}\left( {{3 \over 5}} \right)$$ are 

(C)$$\,\,\,\,$$ Non-zero vectors $$\overrightarrow a ,\overrightarrow b $$ and $$\overrightarrow c \,\,$$ satisfy $$\overrightarrow a \,.\,\overrightarrow b \, = 0.$$

$$\left( {\overrightarrow b  - \overrightarrow a } \right).\left( {\overrightarrow b  + \overrightarrow c } \right) = 0$$ and $$2\left| {\overrightarrow b  + \overrightarrow c } \right| = \left| {\overrightarrow b  - \overrightarrow a } \right|.$$

If $$\overrightarrow a  = \mu \overrightarrow b  + 4\overrightarrow c \,\,,$$ then the possible values of $$\mu $$ are

(D)$$\,\,\,\,$$ Let $$f$$ be the function on $$\left[ { - \pi ,\pi } \right]$$ given by $$f(0)=9$$ 

and $$f\left( x \right) = \sin \left( {{{9x} \over 2}} \right)/\sin \left( {{x \over 2}} \right)$$ for $$x \ne 0$$

The value of $${2 \over \pi }\int_{ - \pi }^\pi  {f\left( x \right)dx} $$ is

$$\,\,\,\,$$ $$\,\,\,\,$$ $$\,\,\,\,$$**Column-$$II$$**

(p)$$\,\,\,\,$$ $$-4$$

(q)$$\,\,\,\,$$ $$0$$

(r)$$\,\,\,\,$$ $$4$$

(s)$$\,\,\,\,$$ $$5$$

(t)$$\,\,\,\,$$ $$6$$

A. $$\left( A \right) \to t;\,\,\left( B \right) \to p,r;\,\,\left( C \right) \to q,s;\,\,\left( D \right) \to r$$
B. $$\left( A \right) \to r;\,\,\left( B \right) \to p;\,\,\left( C \right) \to q,s;\,\,\left( D \right) \to r$$
C. $$\left( A \right) \to t;\,\,\left( B \right) \to p,r;\,\,\left( C \right) \to q;\,\,\left( D \right) \to r$$
D. $$\left( A \right) \to t;\,\,\left( B \right) \to r;\,\,\left( C \right) \to q,s;\,\,\left( D \right) \to r$$

**Answer:** A

<details><summary>Solution</summary>

(A) Equation of the line passing through origin is

$${x \over a} = {y \over b} = {z \over c}$$

$$\therefore$$ $$\left| {\matrix{
   2 & 1 & { - 1}  \cr 
   1 & { - 2} & 1  \cr 
   a & b & c  \cr 

 } } \right| = 0$$

$$ \Rightarrow a( - 1) - b(3) + c( - 5) = 0$$

$$ \Rightarrow  - a - 3b - 5c = 0$$

$$ \Rightarrow a + 3b + 5c = 0$$ ....... (i)

Also, $$\left| {\matrix{
   {{8 \over 3}} & { - 3} & 1  \cr 
   2 & { - 1} & 1  \cr 
   a & b & c  \cr 

 } } \right| = 0$$

$$\therefore$$ $$a( - 2) - b\left( {{2 \over 3}} \right) + c\left( {{{10} \over 3}} \right) = 0$$

$$ \Rightarrow 2a + {{2b} \over 3} - {{10c} \over 3} = 0$$

$$3a + b - 5c = 0$$ ...... (ii)

From Eqs. (i) and (ii),

$${a \over { - 20}} = {b \over {20}} = {c \over { - 8}}$$

$${a \over 5} = {b \over { - 5}} = {c \over 4}$$

Equation of line is

$${x \over 5} = {y \over { - 5}} = {z \over 4} = \lambda $$ (say) ....... (iii)

Also, $${{x - 2} \over 1} = {{y - 1} \over 2} = {{z + 1} \over 1} = {k_1}$$ (say) ...... (iv)

Now, $${{x - {8 \over 3}} \over 2} = {{y + 3} \over { - 1}} = {{z - 1} \over 1} = {k_2}$$ (say) ...... (v)

Point on (iii) is $$(5\lambda ,\, - 5\lambda ,\, + 4\lambda )$$

Point on (iv) is $$(2 + {k_1},\,1 - 2{k_1},\, - 1 + {k_1})$$

Point on (v) is $$\left( {{8 \over 3} + 2{k_2},\, - 3 - {k_2},\,1 + {k_2}} \right)$$

On solving, $$2 + {k_1} + 1 - 2{k_1} = 0$$

$$ - {k_1} + 3 = 0$$

$${k_1} = 3$$

$$P \equiv (5,\, - 5,\,2)$$

Again, for Q

$${8 \over 3} + 2{k_2} - 3 - {k_2} = 0$$

$${k_2} - {1 \over 3} = 0$$

$${k_2} = {1 \over 3}$$

$$Q \equiv \left( {{{10} \over 3},{{ - 10} \over 3},{4 \over 3}} \right)$$

Now, $$PQ = \sqrt {{{\left( {{5 \over 3}} \right)}^2} + {{\left( {{5 \over 3}} \right)}^2} + {{\left( {{2 \over 3}} \right)}^2}} $$

$$ = {{\sqrt {54} } \over 3}$$

$$P{Q^2} = {d^2} = {{54} \over 9} = 6$$

(B) $${\tan ^{ - 1}}\left( {{{x + 3 - x + 3} \over {1 + ({x^2} - 9)}}} \right) = {\tan ^{ - 1}}\left( {{3 \over 4}} \right)$$

$$ \Rightarrow {6 \over {{x^2} - 8}} = {3 \over 4}$$

$$ \Rightarrow 3{x^2} = 48$$

$$ \Rightarrow x = \, \pm \,4$$

(C) $$\left( {\overrightarrow b  - \overrightarrow a } \right)\,.\,\left( {\overrightarrow b  + {{\overrightarrow a  - \mu \overrightarrow b } \over 4}} \right) = 0$$

$$ \Rightarrow \left( {\overrightarrow b  - \overrightarrow a } \right)\,.\,\left( {4\overrightarrow b  + \overrightarrow a  - \mu \overrightarrow b } \right) = 0$$

$$\left( {4 - \mu } \right){\overrightarrow b ^2} - {\overrightarrow a ^2} = 0$$ ...... (i)

Also, $$2\left| {\overrightarrow b  + {{\overrightarrow a  - \mu \overrightarrow b } \over 4}} \right| = \left| {\overrightarrow b  - \overrightarrow a } \right|$$

$$ \Rightarrow 2\left| {{{(4 - \mu )\overrightarrow b  + \overrightarrow a } \over 4}} \right| = \left| {\overrightarrow b  - \overrightarrow a } \right|$$

</details>

---

### Q397. (JEE ADVANCED 2010 · medium)

If the distance of the point $$P(1, -2, 1)$$ from the plane $$x+2y-2z$$$$\, = \alpha ,$$  where $$\alpha  > 0,$$ is $$5,$$ then the foot of the perpendicular from $$P$$ to the planes is

A. $$\left( {{8 \over 3},{4 \over 3}, - {7 \over 3}} \right)$$
B. $$\left( {{4 \over 3},-{4 \over 3},  {1 \over 3}} \right)$$
C. $$\left( {{1 \over 3},{2 \over 3},  {10 \over 3}} \right)$$
D. $$\left( {{2 \over 3},-{1 \over 3},  {5 \over 3}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l6anahx8/331655cd-cc6b-4600-8612-f44a34e74625/d6a20ed0-1189-11ed-be43-e3f2ba4dcf27/file-1l6anahx9.png)

Distance of point P from plane = 5

$$\therefore$$ $$5 = \left| {{{1 - 4 - 2 - \alpha } \over 3}} \right|$$

$$\alpha  = 10$$

Foot of perpendicular

$${{x - 1} \over 1} = {{y + 2} \over 2} = {{z - 1} \over { - 2}} = {5 \over 3}$$

$$ \Rightarrow x = {8 \over 3},y = {4 \over 3},z =  - {7 \over 3}$$

Thus, the foot of the perpendicular is

$$A\left( {{8 \over 3},{4 \over 3}, - {7 \over 3}} \right)$$

</details>

---

### Q398. (JEE ADVANCED 2010 · medium)

If the distance between the plane $$Ax-2y+z=d$$ and the plane containing the lines $${{x - 1} \over 2} = {{y - 2} \over 3} = {{z - 3} \over 4}$$ and $${{x - 2} \over 3} = {{y - 3} \over 4} = {{z - 4} \over 5}\,$$ is   $$\sqrt 6 \,\,,$$ then $$\left| d \right|$$ is ___________.


**Answer:** 6

<details><summary>Solution</summary>

We have a plane

$ Ax - 2y + z = d $

and another plane that contains the two lines

$ \text{Line 1:}\quad \frac{x - 1}{2} \;=\; \frac{y - 2}{3} \;=\; \frac{z - 3}{4}, $

$ \text{Line 2:}\quad \frac{x - 2}{3} \;=\; \frac{y - 3}{4} \;=\; \frac{z - 4}{5}. $

We know the distance between these two planes is $\sqrt{6}$, and we want to find $\lvert d\rvert.$

1. Find the equation of the plane containing the two given lines

Step 1a: Parametric forms of the lines

**Line 1**: Let the parameter be $t$. Then

$   \frac{x - 1}{2} = \frac{y - 2}{3} = \frac{z - 3}{4} \;=\; t    \;\;\Longrightarrow\;\;   \begin{cases}     x = 1 + 2t,\\     y = 2 + 3t,\\     z = 3 + 4t.   \end{cases}   $

A direction vector for Line 1 is $\mathbf{v}_1 = (2,\,3,\,4)$.  

A point on Line 1 is $\mathbf{P}_1 = (1,2,3)$.

**Line 2**: Let the parameter be $s$. Then

$   \frac{x - 2}{3} = \frac{y - 3}{4} = \frac{z - 4}{5} \;=\; s   \;\;\Longrightarrow\;\;   \begin{cases}     x = 2 + 3s,\\     y = 3 + 4s,\\     z = 4 + 5s.   \end{cases}   $

A direction vector for Line 2 is $\mathbf{v}_2 = (3,\,4,\,5)$.  

A point on Line 2 is $\mathbf{P}_2 = (2,3,4)$.

Step 1b: Normal to the plane containing these lines

A plane that contains both lines must contain their direction vectors $\mathbf{v}_1$ and $\mathbf{v}_2$.  Therefore, a normal to this plane is given by the cross product $\mathbf{v}_1 \times \mathbf{v}_2$.

$ \mathbf{v}_1 = (2,\,3,\,4),  \quad \mathbf{v}_2 = (3,\,4,\,5). $

Compute the cross product:

$ \mathbf{v}_1 \times \mathbf{v}_2 = \det\!\begin{pmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k}\\ 2 & 3 & 4\\ 3 & 4 & 5 \end{pmatrix} = \bigl(3\cdot 5 - 4\cdot 4,\; 4\cdot 3 - 2\cdot 5,\; 2\cdot 4 - 3\cdot 3\bigr) = (15 - 16,\; 12 - 10,\; 8 - 9) = (-1,\; 2,\; -1). $

Hence a normal vector to the plane is $\mathbf{n} = (-1,\,2,\,-1)$.  Equivalently, we can multiply by $-1$ (which does not change the plane) to get $\mathbf{n} = (1, -2, 1)$.  

Thus the plane containing the two lines has the form

$ 1\cdot x \;-\; 2\cdot y \;+\; 1\cdot z \;=\; K, $

i.e.

$ x \;-\; 2y \;+\; z \;=\; K. $

Step 1c: Find the constant $K$

To find $K$, just plug in any point on either line.  For instance, the point $\mathbf{P}_1 = (1,2,3)$ on Line 1:

$ 1(1)\;-\;2(2)\;+\;1(3) \;=\; 1 -4 +3 = 0. $

So $K=0$.  

Check also with $\mathbf{P}_2 = (2,3,4)$ from Line 2:

$ 2 - 2\cdot 3 + 4 = 2 -6 +4 = 0. $

That also gives $0$.  So indeed the plane containing both lines is

$ \boxed{x - 2y + z = 0}. $

2. Determine $A$ so that the planes can be parallel

We are given the plane

$ Ax - 2y + z = d $

and have found that the plane containing the lines is

$ x - 2y + z = 0. $

For these two planes to have a finite, nonzero distance between them, they must be parallel.  Two planes are parallel precisely when their normal vectors are scalar multiples of each other.

The normal to $Ax - 2y + z = d$ is $\,(A,\,-2,\,1)$.

The normal to $x - 2y + z = 0$ is $\,(1,\,-2,\,1)$.

Set

$ (A,\,-2,\,1) \;=\; \lambda\,\bigl(1,\,-2,\,1\bigr). $

Matching components:

$A = \lambda\cdot 1 = \lambda$.

$-2 = \lambda\cdot (-2)$ $\implies$ $\lambda = 1$.

$1 = \lambda\cdot (1)$ $\implies$ $\lambda = 1$.

Hence $\lambda=1$ and $A=1$.  

Therefore, the given plane must be

$ \boxed{x - 2y + z = d}. $

3. Use the formula for the distance between two parallel planes

Now we have two parallel planes:

$x - 2y + z = 0$,

$x - 2y + z = d$.

The normal vector to both is $\mathbf{n} = (1, -2, 1)$. Its magnitude is

$ \|\mathbf{n}\| \;=\; \sqrt{\,1^2 + (-2)^2 + 1^2\,}  \;=\; \sqrt{\,1 + 4 + 1\,} \;=\; \sqrt{6}. $

The distance $D$ between two parallel planes

$ \alpha_1: \quad \mathbf{n}\cdot\mathbf{x} = k_1, \quad \alpha_2: \quad \mathbf{n}\cdot\mathbf{x} = k_2 $

is given by

$ D \;=\; \frac{\lvert k_1 - k_2\rvert}{\|\mathbf{n}\|}. $

In our case:

For the plane $x - 2y + z = 0$, we have $k_1 = 0$.

For the plane $x - 2y + z = d$, we have $k_2 = d$.

The distance is given to be $\sqrt{6}$.

Thus

$ \sqrt{6} \;=\; \frac{\lvert 0 - d\rvert}{\sqrt{6}} \;=\; \frac{\lvert d\rvert}{\sqrt{6}} \;\;\Longrightarrow\;\; \lvert d\rvert = 6. $

4. Conclusion

$ \boxed{\lvert d\rvert = 6}. $

</details>

---

### Q399. (JEE MAIN 2009 · medium)

Let the line $$\,\,\,\,\,$$ $${{x - 2} \over 3} = {{y - 1} \over { - 5}} = {{z + 2} \over 2}$$ lie in the plane $$\,\,\,\,\,$$ $$x + 3y - \alpha z + \beta  = 0.$$  Then $$\left( {\alpha ,\beta } \right)$$ equals

A. $$(-6,7)$$
B. $$(5,-15)$$
C. $$(-5,5)$$
D. $$(6, -17)$$

**Answer:** A

<details><summary>Solution</summary>

As the line $${{x - 2} \over 3} = {{y - 1} \over { - 5}} = {{z + 2} \over 2}$$ lie in the plane

$$x + 3y - \alpha z + \beta  = 0$$

$$\therefore$$ $$Pt\left( {2,1, - 2} \right)$$ lies on the plane

i.e. $$2 + 3 + 2\alpha  + \beta  = 0$$ 

or $$\,\,\,\,2\alpha  + \beta  + 5 = 0\,\,\,\,\,\,\,\,\,\,\,\,\,....\left( i \right)$$

Also normal to plane will be perpendicular to line, 

$$\therefore$$ $$\,\,\,3 \times 1 - 5 \times 3 + 2 \times \left( { - \alpha } \right) = 0$$

$$ \Rightarrow \alpha  =  - 6$$

From equation $$(i)$$ then, $$\beta  = 7$$

$$\therefore$$ $$\left( {\alpha ,\beta } \right) = \left( { - 6,7} \right)$$

</details>

---

### Q400. (JEE MAIN 2009 · easy)

The projections of a vector on the three coordinate axis are $$6,-3,2$$ respectively. The direction cosines of the vector are :

A. $${6 \over 5},{{ - 3} \over 5},{2 \over 5}$$
B. $${6 \over 7 },{{ - 3} \over 7},{2 \over 7}$$
C. $${- 6 \over 7 },{{ - 3} \over 7},{2 \over 7}$$
D. $$6, -3, 2$$

**Answer:** B

<details><summary>Solution</summary>

Let $$P\left( {{x_1},{y_1},{z_1}} \right)$$ and $$Q\left( {{x_2},{y_2},{z_2}} \right)$$ be the initial and final points of the vector whose projections on the three coordinates axes are $${6, - 3,2}$$ then 

$${x_2} - {x_1}, = 6;\,\,{y_2} - {y_1} =  - 3;\,\,{z_2} - {z_1} = 2$$

So that directions ratios of $$\overrightarrow {PQ} $$ are $${6, - 3,2}$$

$$\therefore$$ Direction cosines of $$\overrightarrow {PQ} $$ are 

$${6 \over {\sqrt {{6^2} + {{\left( { - 3} \right)}^2} + {2^2}} }},{{ - 3} \over {\sqrt {{6^2} + {{\left( { - 3} \right)}^2} + {2^2}} }},$$

$$\,\,\,\,\,\,\,\,$$ $${2 \over {\sqrt {{6^2} + {{\left( { - 3} \right)}^2} + {2^2}} }} = {6 \over 7},{{ - 3} \over 7},{2 \over 7}$$

</details>

---

### Q401. (JEE ADVANCED 2009 · easy)

A line with positive direction cosines passes through the point P(2, $$-$$1, 2) and makes equal angles with the coordinate axes. The line meets the plane $$2x + y + z = 9$$ at point Q. The length of the line segment PQ equals

A. $$1$$
B. $${\sqrt 2 }$$
C. $${\sqrt 3 }$$
D. $$2$$

**Answer:** C

<details><summary>Solution</summary>

The D.C. of the line are $${1 \over {\sqrt 3 }},{1 \over {\sqrt 3 }},{1 \over {\sqrt 3 }}$$.

We find that any point on the line at a distance $$t$$ from $$P(2, - 1,2)$$ is 

$$\left( {2 + {t \over {\sqrt 3 }}, - 1 + {t \over {\sqrt 3 }},2 + {t \over {\sqrt 3 }}} \right)$$ which lies on $$2x + y + z = 9 $$

$$\Rightarrow t = \sqrt 3 $$.

</details>

---

### Q402. (JEE ADVANCED 2009 · easy)

Let $$P(3,2,6)$$ be a point in space and $$Q$$ be a point on the line 
$$$\widehat r = \left( {\widehat i - \widehat j + 2\widehat k} \right) + \mu \left( { - 3\widehat i + \widehat j + 5\widehat k} \right)$$$
Then the value of $$\mu $$ for which the vector $${\overrightarrow {PQ} }$$ is parallel to the plane $$x - 4y + 3z = 1$$ is :

A. $${1 \over 4}$$
B. $$-{1 \over 4}$$
C. $${1 \over 8}$$
D. $$-{1 \over 8}$$

**Answer:** A

<details><summary>Solution</summary>

We see that any point on the line is given as

$$Q \equiv \{ (1 - 3\mu ),(\mu  - 1),(5\mu  + 2)\} $$

$$\overrightarrow {PQ}  \equiv \{  - 3\mu  - 2,\mu  - 3,5\mu  - 4\} $$

Now, we have

$$1( - 3\mu  - 2) - 4(\mu  - 3) + 3(5\mu  - 4) = 0$$

$$ \Rightarrow  - 3\mu  - 2 - 4\mu  + 12 + 15\mu  - 12 = 0$$

That is, $$8\mu  = 2 \Rightarrow \mu  = {1 \over 4}$$

</details>

---

### Q403. (JEE MAIN 2008 · medium)

The line passing through the points $$(5,1,a)$$ and $$(3, b, 1)$$  crosses the $$yz$$-plane at the point $$\left( {0,{{17} \over 2}, - {{ - 13} \over 2}} \right)$$ .  Then

A. $$a=2,$$ $$b=8$$
B. $$a=4,$$ $$b=6$$
C. $$a=6,$$ $$b=4$$
D. $$a=8,$$ $$b=2$$

**Answer:** C

<details><summary>Solution</summary>

Equation of line through $$\left( {5,1,a} \right)$$ and 

$$\left( {3,b,1} \right)$$ is $${{x - 5} \over { - 2}} = {{y - 1} \over {b - 1}} = {{z - a} \over {1 - a}} = \lambda $$

$$\therefore$$ Any point on this line is a 

$$\left[ { - 2\lambda  + 5,\left( {b - 1} \right)\lambda  + 1,\left( {1 - \alpha } \right)\lambda  + a} \right]$$

It crosses $$yz$$ plane where $${ - 2\lambda  + 5 = 0}$$

$$\lambda  = {5 \over 2}$$ 

$$\therefore$$ $$\left( {0,\left( {b - 1} \right){5 \over 2} + 1,\left( {1 - a} \right){5 \over 2} + a} \right) = \left( {0,{{17} \over 2},{{ - 17} \over 2}} \right)$$

$$ \Rightarrow \left( {b - 1} \right){5 \over 2} + 1 = {{17} \over 2}$$ 

and $$\left( {1 - a} \right){5 \over 2} + a =  - {{13} \over 2}$$

$$ \Rightarrow b = 4$$ and $$a = 6$$

</details>

---

### Q404. (JEE MAIN 2008 · medium)

If the straight lines $$\,\,\,\,\,$$ $$\,\,\,\,\,$$ $${{x - 1} \over k} = {{y - 2} \over 2} = {{z - 3} \over 3}$$ $$\,\,\,\,\,$$ and$$\,\,\,\,\,$$  $${{x - 2} \over 3} = {{y - 3} \over k} = {{z - 1} \over 2}$$ intersects at a point, then the integer $$k$$ is equal to

A. $$-5$$
B. $$5$$
C. $$2$$
D. $$-2$$

**Answer:** A

<details><summary>Solution</summary>

The two lines intersect if shortest distance between them is zero $$i.e.$$ 

$${{\left( {{{\overrightarrow a }_2} - {{\overrightarrow a }_1}} \right).{{\overrightarrow b }_1} \times {{\overrightarrow b }_2}} \over {\left| {{{\overrightarrow b }_1} \times {{\overrightarrow b }_2}} \right|}} = 0$$

$$ \Rightarrow \left( {{{\overrightarrow a }_2} - {{\overrightarrow a }_1}} \right).{\overrightarrow b _1} \times {\overrightarrow b _2} = 0$$

where $${\overrightarrow a _1} = \widehat i + 2\widehat j + 3\widehat k,{\overrightarrow b _1} = k\widehat i + 2\widehat j + 3\widehat k$$

$$\,\,\,\,\,\,\,{\overrightarrow a _2} = 2\widehat i + 3\widehat j + \widehat k,\,\,{\widehat b_2} = 3\widehat i + k\widehat j + 2\widehat k$$

$$ \Rightarrow \left| {\matrix{
   1 & 1 & { - 2}  \cr 
   k & 2 & 3  \cr 
   3 & k & 2  \cr 

 } } \right| = 0$$

$$ \Rightarrow 1\left( {4 - 3k} \right) - 1\left( {2k - 9} \right) - 2\left( {{k^2} - 6} \right) = 0$$

$$ \Rightarrow  - 2{k^2} - 5k + 25 = 0 \Rightarrow k =  - 5$$ $$\,\,\,\,$$ or $$\,\,\,\,$$ $${5 \over 2}$$

As $$k$$ is an integer, therefore $$k=-5$$

</details>

---

### Q405. (JEE ADVANCED 2008 · medium)

The distance of the point $$(1, 1, 1)$$ from the plane passing through the point $$(-1, -2, -1)$$ and whose normal is perpendicular to both the lines $${L_1}$$ and $${L_2}$$ is :

A. $${2 \over {\sqrt {75} }}$$
B. $${7 \over {\sqrt {75} }}$$
C. $${13 \over {\sqrt {75} }}$$
D. $${23 \over {\sqrt {75} }}$$

**Answer:** C

<details><summary>Solution</summary>

The equation of the plane passing through the point ($$-1,-2,-1$$) and whose normal is perpendicular to both the given lines L$$_1$$ and L$$_2$$ written as

$$(x + 1) + 7(y + 2) - 5(z + 1) = 0$$

i.e., $$x + 7y - 5z + 10 = 0$$

The distance of the point (1, 1, 1) from the plane

$$ = \left| {{{1 + 7 - 5 + 10} \over {\sqrt {1 + 49 + 25} }}} \right|$$

$$ = {{13} \over {\sqrt {75} }}$$ units

</details>

---

### Q406. (JEE ADVANCED 2008 · medium)

Consider three planes 
$$${P_1}:x - y + z = 1$$$
$$${P_2}:x + y - z = 1$$$
$$${P_3}:x - 3y + 3z = 2$$$
Let $${L_1},$$ $${L_2},$$ $${L_3}$$ be the lines of intersection of the planes $${P_2}$$ and  $${P_3},$$  $${P_3}$$ and  $${P_1},$$  $${P_1}$$ and  $${P_2},$$ respectively. 

**STATEMENT - 1Z:** At least two of the lines $${L_1},$$ $${L_2}$$ and $${L_3}$$ are non-parallel and 

**STATEMENT - 2:** The three planes doe not have a common point.

A. STATEMENT - 1 is True, STATEMENT - 2 is True; STATEMENT - 2 is a correct explanation for STATEMENT - 1
B. STATEMENT - 1 is True, STATEMENT - 2 is True; STATEMENT - 2 is **NOT** a correct explanation for STATEMENT - 1
C. STATEMENT - 1 is True, STATEMENT - 2 is False
D. STATEMENT - 1 is False, STATEMENT - 2 is True

**Answer:** D

<details><summary>Solution</summary>

We have,

$${P_1}:x - y + z =  - 1$$

$${P_2}:x + y - z =  - 1$$

$${P_3}:x - 3y + 3z = 2$$

Let dr's of the lines of L$$_1$$, L$$_2$$ and L$$_3$$ are $${a_1},{b_1},{c_1}:{a_2},{b_2},{c_2}$$ and $${a_3},{b_3},{c_3}$$ respectively.

Therefore,

$${a_1} + {b_1} - {c_1} = 0$$

$${a_1} - 3{b_1} + 3{c_1} = 0$$

$$ \Rightarrow {{{a_1}} \over 0} = {{{b_1}} \over { - 4}} = {{{c_1}} \over { - 4}}$$

$${a_1},{b_1},{c_1} = 0,1,1$$

again $${a_2} - {b_2} + {c_2} = 0$$

$${a_2} - 3{b_2} + 3{c_2} = 0$$

$${{{a_2}} \over 0} = {{{b_2}} \over { - 2}} = {{{c_2}} \over { - 2}}$$

$${a_2},{b_2},{c_2} = 0,1,1$$

Again $${a_3} - {b_3} + {c_3} = 0$$

$${a_3} + {b_3} - {c_3} = 0$$

$$ \Rightarrow {{{a_3}} \over 0} = {{{b_3}} \over 2} = {{{c_3}} \over 2} \Rightarrow {a_3},{b_3},{c_3} = 0,1,1$$

L$$_1$$, L$$_2$$ and L$$_3$$ are parallel.

</details>

---

### Q407. (JEE MAIN 2007 · medium)

If $$(2,3,5)$$ is one end of a diameter of the sphere $${x^2} + {y^2} + {z^2} - 6x - 12y - 2z + 20 = 0,$$ then the coordinates of the other end of the diameter are

A. $$(4, 3, 5)$$
B. $$(4, 3, -3)$$
C. $$(4, 9, -3)$$
D. $$(4, -3, 3)$$

**Answer:** C

<details><summary>Solution</summary>

For given sphere center is $$\left( {3,6,1} \right)$$

Coordinates of one end of diameter of the sphere are $$\left( {2,3,5} \right).$$ 

Let the coordinates of the other end of diameter are $$\left( {\alpha ,\beta ,\gamma } \right)$$

$$\therefore$$ $${{\alpha  + 2} \over 2} = 3,\,\,{{\beta  + 3} \over 2} = 6,\,\,{{\gamma  + 5} \over 2} = 1$$

$$ \Rightarrow \alpha  = 4,\,\,\beta  = 9\,\,$$ and $$\,\,\gamma  =  - 3$$

$$\therefore$$ Coordinate of other end of diameter are $$\left( {4,9, - 3} \right)$$

</details>

---

### Q408. (JEE MAIN 2007 · medium)

Let $$L$$ be the line of intersection of the planes $$2x+3y+z=1$$ and $$x+3y+2z=2.$$ If $$L$$ makes an angle $$\alpha $$ with the positive $$x$$-axis, then cos $$\alpha $$ equals

A. $$1$$
B. $${1 \over {\sqrt 2 }}$$
C. $${1 \over {\sqrt 3 }}$$
D. $${1 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

Let the direction cosines of line $$L$$ be $$l,m,n,$$ 

then $$2l+3m+n=0$$ $$\,\,\,\,\,\,\,....\left( i \right)$$

and $$l + 3m + 2n = 0\,\,\,\,\,\,\,\,\,\,....\left( {ii} \right)$$

on solving equation $$(i)$$ and $$(ii),$$  we get 

$${l \over {6 - 3}} = {m \over {1 - 4}} = {n \over {6 - 3}}$$

$$\,\,\,\,\,\,\,\,\,\, \Rightarrow {l \over 3} = {m \over { - 3}} = {n \over 3}$$

Now $$ \Rightarrow {l \over 3} = {m \over { - 3}} = {n \over 3} = {{\sqrt {{l^2} + {m^2} + {n^2}} } \over {\sqrt {{3^2} + {{\left( { - 3} \right)}^2} + {3^2}} }}$$

As  $${l^2} + {m^2} + {n^2} = 1$$

$$\therefore$$ $${l \over 3} = {m \over { - 3}} = {n \over 3} = {1 \over {\sqrt {27} }}$$

$$ \Rightarrow l = {3 \over {\sqrt {27} }} = {1 \over {\sqrt 3 }},\,\,m =  - {1 \over {\sqrt 3 }},n = {1 \over {\sqrt 3 }}$$

Line $$L,$$  makes an angle $$\alpha $$ with $$+ve$$ $$x$$-axis

$$\therefore$$ $$l = \cos \,\alpha \,\,\,\, \Rightarrow \,\,\,\cos \alpha \,\, = {1 \over {\sqrt 3 }}$$

</details>

---

### Q409. (JEE MAIN 2007 · easy)

If a line makes an angle of $$\pi /4$$ with the positive directions of each of $$x$$-axis and $$y$$-axis, then the angle that the line makes with the positive direction of the $$z$$-axis is :

A. $${\pi  \over 4}$$
B. $${\pi  \over 2}$$
C. $${\pi  \over 6}$$
D. $${\pi  \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

Let the angle of line makes with the positive direction of $$z$$-axis is $$\alpha $$ direction cosines of line with the $$+ve$$ directions of $$x$$-axis, $$y$$-axis, and $$z$$-axis is $$l,$$ $$m,$$ $$n$$ respectively. 

$$\therefore$$ $$l = \cos {\pi  \over 4},m = \cos {\pi  \over 4},\,\,n = cos\,\alpha $$ 

as we know that, $${l^2} + {m^2} + {n^2} = 1$$

$$\therefore$$ $${\cos ^2}{\pi  \over 4} + {\cos ^2}{\pi  \over 4} + {\cos ^2}\alpha  = 1$$

$$ \Rightarrow {1 \over 2} + {1 \over 2} + {\cos ^2}\alpha  = 1$$

$$ \Rightarrow {\cos ^2}\alpha  = 0 \Rightarrow \alpha  = {\pi  \over 2}$$

Hence, angle with positive direction of the $$z$$-axis is $${\pi  \over 2}$$

</details>

---

### Q410. (JEE ADVANCED 2007 · medium)

Consider the planes $$3x-6y-2z=15$$ and $$2x+y-2z=5.$$ 
**STATEMENT-1**: The parametric equations of the line of intersection of the given planes are $$x=3+14t,y=1+2t,z=15t.$$ **because**

**STATEMENT-2**: The vector $${14\widehat i + 2\widehat j + 15\widehat k}$$ is parallel to the line of intersection of given planes.

A. Statement-1 is True, Statement-2 is True; Statement-2 is a correct explanation for Statement-1
B. Statement-1 is True, Statement-2 is True; Statement-2 is NOT a correct explanation for Statement-1
C. Statement-1 is True, Statement-2 is False
D. Statement-1 is False, Statement-2 is True.

**Answer:** D

---

### Q411. (JEE ADVANCED 2007 · )

Consider the planes $$3 x-6 y-2 z=15$$ and $$2 x+y-2 z=5$$.

**STATEMENT - 1 :** The parametric equations of the line of intersection of the given planes are $$x=3+14 t, y=1+2 t, z=15 t$$

**STATEMENT - 2 :** The vectors $$14 \hat{i}+2 \hat{j}+15 \hat{k}$$ is parallel to the line of intersection of the given planes.

A. Statement-1 is True, Statement-2 is True; Statement-2 is a correct explanation for Statement-1
B. Statement-1 is True, Statement-2 is True; Statement-2 is NOT a correct explanation for Statement-1
C. Statement-1 is True, Statement-2 is False
D. Statement-1 is False, Statement-2 is True

**Answer:** D

<details><summary>Solution</summary>

The line of intersection of given plane is

$$3 x-6 y-2 z-15=0$$

$$2 x+y-2 z=5 \Rightarrow 2 x+y-2 z-5=0$$

For $$z=0$$, we obtain

$$x=3$$ and $$y=-1$$

$$\therefore$$ line passes through $$(3,-1,0)$$

Let $$a, b, c$$ be the d'rs of line of intersection, then $$3 a-6 b-2 c=0$$ and $$2 a+b-2 c=0$$

Solving the above equation using cross product method

$$a: b: c=14: 2: 15$$

$$\therefore$$ Equation of line is

$$\frac{x-3}{14}=\frac{y+1}{2}=\frac{z}{15}=t$$

Whose parametric form is $$x=3+14 t, y=-1+2 t, z=15 t$$

$$\therefore$$ Statement $$\mathrm{I}$$ is false

Since $$\mathrm{dr}$$'s of line intersection of given planes are $$14,2,15$$

$$\therefore 14 \hat{i}+2 \hat{j}+15 \hat{k}$$ is parallel to this line.

Statement 2 is true.

</details>

---

### Q412. (JEE ADVANCED 2007 · hard)

Consider the following linear equations $$ax+by+cz=0;$$ $$\,\,\,$$ $$bx+cy+az=0;$$ $$\,\,\,$$ $$cx+ay+bz=0$$ 
Match the conditions/expressions in **Column $$I$$** with statements in **Column $$II$$** and indicate your answer by darkening the appropriate bubbles in the $$4 \times 4$$ matrix given in the $$ORS.$$ 

$$\,\,\,$$ **Column $$I$$**

(A)$$\,\,a + b + c \ne 0$$ and $${a^2} + {b^2} + {c^2} = ab + bc + ca$$

(B)$$\,\,$$ $$a + b + c = 0$$ and $${a^2} + {b^2} + {c^2} \ne ab + bc + ca$$ 

(C)$$\,\,a + b + c \ne 0$$ and $${a^2} + {b^2} + {c^2} \ne ab + bc + ca$$

(D)$$\,\,$$ $$a + b + c = 0$$ and $${a^2} + {b^2} + {c^2} = ab + bc + ca$$

$$\,\,\,$$ **Column $$II$$**

(p)$$\,\,\,$$ the equations represents planes meeting only at asingle point

(q)$$\,\,\,$$ the equations represents the line $$x=y=z.$$

(r)$$\,\,\,$$ the equations represent identical planes.

(s) $$\,\,\,$$ the equations represents the whole of the three dimensional space.


**Answer:** $$\left( A \right) \to r;\,\,\left( B \right) \to q;\,\,\left( C \right) \to p;\,\,\left( D \right) \to s$$ 

---

### Q413. (JEE MAIN 2006 · medium)

The two lines $$x=ay+b, z=cy+d;$$ and $$x=a'y+b' ,$$ $$z=c'y+d'$$ are perpendicular to each other if :

A. $$aa'+cc'=-1$$
B. $$aa'+cc'=1$$
C. $${a \over {a'}} + {c \over {c'}} =  - 1$$
D. $${a \over {a'}} + {c \over {c'}} =   1$$

**Answer:** A

<details><summary>Solution</summary>

Equation of lines 

$${{x - b} \over a} = {y \over 1} = {{z - d} \over c}$$

$${{x - b'} \over {a'}} = {y \over 1} = {{z - d'} \over {c'}}$$

Line are perpendicular  

$$ \Rightarrow aa' + 1 + cc' = 0$$

</details>

---

### Q414. (JEE MAIN 2006 · medium)

The image of the point $$(-1, 3,4)$$ in the plane $$x-2y=0$$ is :

A. $$\left( { - {{17} \over 3}, - {{19} \over 3},4} \right)$$
B. $$(15,11,4)$$
C. $$\left( { - {{17} \over 3}, - {{19} \over 3},1} \right)$$
D. None of these

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/9DSsmbrzvQ1wsWWkI/aUwJ5szIz8qpEDOzAhtaz1FuHo5Gm/JDN3WWYP99TcfkRcHnQyVX/image.png)

$$E{q^n}\,\,\,\,$$ of $$\,\,\,\,PN:  $$-

$${{x + 1} \over 1} = {{y - 3} \over { - 2}} = {{z - 4} \over 0} = \lambda $$

$$N\left( {\lambda  - 1, - 2\lambda  + 3 - 4} \right)$$ 

It lies on $$x-2y=0$$ 

$$ \Rightarrow \lambda  - 1 + 4\lambda  - 6 = 0$$

$$ \Rightarrow \lambda  = 7/5$$

$$N\left( {{2 \over 5},{1 \over 5},4} \right)$$

$$N$$ is mid point of $$PP'$$ 

$$\therefore$$ $$\alpha  - 1 = {4 \over 5},\beta  + 3 = {2 \over 5},r + 4 = 8$$

$$ \Rightarrow \alpha  = {9 \over 5},\beta  = {{ - 13} \over 5},r = 4$$

$$\therefore$$ Image is $$\left( {{9 \over 5},{{ - 13} \over 5},4} \right)$$

</details>

---

### Q415. (JEE ADVANCED 2006 · )

Match the following:

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}

  
    (i)
    $$\sum\limits_{i = 1}^\infty  {{{\tan }^{ - 1}}\left( {{1 \over {2{i^2}}}} \right) = t} $$ then $$\tan t=$$
    (A)
    0
  

  
    (ii)
    Sides $$a,b,c$$ of a triangle ABC are in AP and $$\cos {\theta _1} = {a \over {b + c}},\cos {\theta _2} = {b \over {a + c}},\cos {\theta _3} = {c \over {a + b}}$$, then $${\tan ^2}\left( {{{{\theta _1}} \over 2}} \right) + {\tan ^2}\left( {{{{\theta _3}} \over 2}} \right) = $$
    (B)
    1
  
  
    (iii)
    A line is perpendicular to $$x + 2y + 2z = 0$$ and passes through (0, 1, 0). The perpendicular distance of this line from the origin is
    (C)
    $${{\sqrt 5 } \over 3}$$
  
  
    
    
    (D)
    2/3

A. (i)-(A); (ii)-(D); (iii)-(C)
B. (i)-(B); (ii)-(D); (iii)-(C)
C. (i)-(B); (ii)-(A); (iii)-(C)
D. (i)-(A); (ii)-(D); (iii)-(B)

**Answer:** B

<details><summary>Solution</summary>

(i) We need to find the value of $$\tan t$$ where $$t = \sum\limits_{i=1}^\infty \tan^{-1}\left(\frac{1}{2i^2}\right)$$.

We rewrite the sum: 

$$\tan^{-1}\left(\frac{1}{2i^2}\right)$$ can be written as $$\tan^{-1}\left(\frac{2}{(2i+1)-(2i-1)}\right)$$.

Using the formula: 

$$\tan^{-1} A - \tan^{-1} B = \tan^{-1}\left(\frac{A-B}{1+AB}\right)$$,

we turn the sum into a telescoping series:

$$\sum\limits_{i=1}^\infty [\tan^{-1}(2i+1) - \tan^{-1}(2i-1)]$$.

When you write out the terms, most of them cancel out. What is left is:

$$t = \lim_{n \to \infty} [\tan^{-1}(2n+1) - \tan^{-1}(1)]$$.

As $$n$$ becomes very large, $$\tan^{-1}(2n+1)$$ approaches $$\frac{\pi}{2}$$, so:

$$t = \frac{\pi}{2} - \tan^{-1}(1)$$.

We know that $$\tan^{-1}(1) = \frac{\pi}{4}$$, so:

$$t = \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4}$$.

So, $$\tan t = \tan \left(\frac{\pi}{4}\right) = 1$$.

(ii) The sides $$a, b, c$$ of a triangle are in arithmetic progression (AP). 

We have:

$$\cos \theta_1 = \frac{a}{b+c}, \cos \theta_2 = \frac{b}{a+c}, \cos \theta_3 = \frac{c}{a+b}$$.

We know:

$$\cos 2\theta = \frac{1-\tan^2\theta}{1+\tan^2\theta}$$.

So,

$$\cos \theta_1 = \frac{1-\tan^2\left(\frac{\theta_1}{2}\right)}{1+\tan^2\left(\frac{\theta_1}{2}\right)} = \frac{a}{b+c}$$.

Using componendo and dividendo, we get:

$$\tan^2\left(\frac{\theta_1}{2}\right) = \frac{b+c-a}{a+b+c}$$.

Similarly,

$$\tan^2\left(\frac{\theta_3}{2}\right) = \frac{a+b-c}{a+b+c}$$.

So if we add them:

$$\tan^2\left(\frac{\theta_1}{2}\right) + \tan^2\left(\frac{\theta_3}{2}\right) = \frac{b+c-a + a+b-c}{a+b+c} = \frac{2b}{a+b+c}$$.

If $$a,b,c$$ are in AP, then $$a + c = 2b$$, so $$a + b + c = 3b$$.

Therefore,

$$\tan^2\left(\frac{\theta_1}{2}\right) + \tan^2\left(\frac{\theta_3}{2}\right) = \frac{2b}{3b} = \frac{2}{3}$$.

(iii) The line passes through (0, 1, 0) and is perpendicular to the plane $$x + 2y + 2z = 0$$.

The normal vector to the plane is (1, 2, 2). So, the direction vector for the line is (1, 2, 2).

The equation of the line is: 

$$\frac{x-0}{1} = \frac{y-1}{2} = \frac{z-0}{2} = r$$.

Let $$P(r, 2r+1, 2r)$$ be a point on the line. To find the value of $$r$$ where the vector from the origin (0, 0, 0) to the point on the line is perpendicular to the direction vector (1, 2, 2), set up:

$$(r, 2r+1, 2r) \cdot (1, 2, 2) = 0$$

That is:

$$r \times 1 + (2r+1)\times 2 + 2r \times 2 = 0$$

So:

$$r + 4r + 2 + 4r = 0$$

$$9r + 2 = 0$$

$$r = -\frac{2}{9}$$

So the point is:

$$\left(-\frac{2}{9}, \frac{5}{9}, -\frac{4}{9}\right)$$

The distance from the origin to this point is:

$$\sqrt{\left(-\frac{2}{9}\right)^2 + \left(\frac{5}{9}\right)^2 + \left(-\frac{4}{9}\right)^2} = \sqrt{\frac{4+25+16}{81}} = \sqrt{\frac{45}{81}} = \frac{\sqrt{5}}{3}$$

</details>

---

### Q416. (JEE ADVANCED 2006 · )

A plane passes through $(1,-2,1)$ and is perpendicular to two planes $2 x-2 y+z=0$ and $x-y+2 z=4$. The distance of the plane from the point $(1,2,2)$ is:

A. 0
B. 1
C. $\sqrt{2}$
D. $2 \sqrt{2}$

**Answer:** D

<details><summary>Solution</summary>

We know that equation of plane passes through ( $1,-2,1$ )

$$ a(x-1)+b(y+2)+c(z+1)=0 $$

above plane is $\perp^r$ on $2 x-2 y+z=0$

$$ \therefore \quad 2 a-2 b+c=0 $$

Similarly      $$ a-b+2 c=0 $$

(as it is $\perp^r$ on $x-y+2 z=0$ )

$$ \frac{a}{1}=\frac{b}{1}=\frac{c}{0} $$

$\therefore \quad$ equation of plane is $x+y+1=0$

Distance of the plane from the point ( $1,2,2$ )

$$ \begin{aligned} & =\frac{1+2+1}{\sqrt{1^2+1^2}} \\ & =2 \sqrt{2} \end{aligned} $$

</details>

---

### Q417. (JEE ADVANCED 2006 · medium)

Let $${\overrightarrow A }$$  be vector parallel to line of intersection of planes $${P_1}$$ and $${P_2}.$$ Planes $${P_1}$$ is parallel to the vectors $$2\widehat j + 3\widehat k$$ and $$4\widehat j - 3\widehat k$$ and that $${P_2}$$ is parallel to $$\widehat j - \widehat k$$ and $$3\widehat i + 3\widehat j,$$ then the angle between vector $${\overrightarrow A }$$ and a given vector $$2\widehat i + \widehat j - 2\widehat k$$ is

A. $${\pi  \over 2}$$
B. $${\pi  \over 4}$$
C. $${\pi  \over 6}$$
D. $${3\pi  \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

Let vector AO be parallel to line of intersection of planes $P_1$ and $P_2$ through origin.

$\therefore$ Normal to plane $\mathrm{P}_1$ is

$$ \vec{a}_1=(2 \hat{j}+3 \hat{k}) \times(4 \hat{j}-3 \hat{k})=-18 \hat{i} $$

Normal to plane $P_2$ is

$$ \begin{aligned} \vec{a}_2 & =(\hat{j}-\hat{k}) \times(3 \hat{i}+3 \hat{j}) \\ & =3 \hat{i}-3 \hat{j}-3 \hat{k} \end{aligned} $$

$\therefore \quad \overrightarrow{\mathrm{OA}}$ is parallel to $\pm\left(\overrightarrow{n_1} \times \overrightarrow{n_2}\right)$

$$ =54 \hat{j}-54 \hat{k} $$

Angle between $54(\hat{j}-\hat{k})$ and $(2 \hat{i}+\hat{j}-2 \hat{k})$

is $\cos \theta= \pm\left(\frac{54+108}{3 \times 54-\sqrt{2}}\right)= \pm \frac{1}{\sqrt{2}}$

$$ \theta=\frac{\pi}{4}, \frac{3 \pi}{4} $$

</details>

---

### Q418. (JEE MAIN 2005 · medium)

The plane $$x+2y-z=4$$ cuts the sphere $${x^2} + {y^2} + {z^2} - x + z - 2 = 0$$ in a circle of radius

A. $$3$$
B. $$1$$
C. $$2$$
D. $${\sqrt 2 }$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/Ud7hwRPNON5FJAwyV/fy8IK4Y57tFlEGeCr3geRRVGR2r7O/lyWOvLjJM3Kra97MaUFPuF/image.png)

Perpendicular distance of center $$\left( {{1 \over 2},0, - {1 \over 2}} \right)$$

from $$x+2y-2=4$$  is given by 

$${{\left| {{1 \over 2} + {1 \over 2} - 4} \right| = \sqrt {{3 \over 2}} } \over {\sqrt 6 }}$$

radius of sphere 

$$ = \sqrt {{1 \over 4} + {1 \over 4} + 2}  = \sqrt {{5 \over 2}} $$

$$\therefore$$ radius of circle 

$$ = \sqrt {{5 \over 2} - {3 \over 2}}  = 1.$$

</details>

---

### Q419. (JEE MAIN 2005 · easy)

The angle between the lines $$2x=3y=-z$$ and $$6x=-y=-4z$$ is :

A. $${0^ \circ }$$
B. $${90^ \circ }$$
C. $${45^ \circ }$$
D. $${30^ \circ }$$

**Answer:** B

<details><summary>Solution</summary>

The given lines are $$2x = 3y =  - z$$

or $$\,\,\,\,\,\,\,\,\,\,{x \over 3} = {y \over 2} = {z \over { - 6}}$$ $$\,\,\,\left[ {} \right.$$ Dividing by $$6$$ $$\left. {} \right]$$

and $$6x =  - y =  - 4z$$

or $$\,\,\,\,\,\,\,\,\,{x \over 2} = {y \over { - 12}} = {z \over { - 3}}$$ $$\,\,\,\,\left[ {} \right.$$ Dividing by $$12$$ $$\left. {} \right]$$

$$\therefore$$ Angle between two lines is 

$$\cos \theta  = {{3.2 + 2.\left( { - 12} \right) + \left( { - 6} \right).\left( { - 3} \right)} \over {\sqrt {{3^2} + {2^2} + {{\left( { - 6} \right)}^2}} \sqrt {{2^2} + {{\left( { - 12} \right)}^2} + {{\left( { - 3} \right)}^2}} }}$$ 

$$ = {{6 - 24 + 18} \over {\sqrt {49} \sqrt {157} }} = 0 \Rightarrow \theta  = {90^ \circ }$$

</details>

---

### Q420. (JEE MAIN 2005 · easy)

If the plane $$2ax-3ay+4az+6=0$$ passes through the midpoint of the line joining the centres of the spheres 

$${x^2} + {y^2} + {z^2} + 6x - 8y - 2z = 13$$ and 

$${x^2} + {y^2} + {z^2} - 10x + 4y - 2z = 8$$ then a equals :

A. $$-1$$
B. $$1$$
C. $$-2$$
D. $$2$$

**Answer:** C

<details><summary>Solution</summary>

Centers of given spheres are $$\left( { - 3,4,1} \right)$$ and $$\left( {5, - 2,1} \right).$$

Mid point of centers is $$\left( {1,1,1} \right).$$

Satisfying this in the equation of plane, we get

$$2a - 3a + 4a + 6 = 0$$

$$ \Rightarrow a =  - 2$$

</details>

---

### Q421. (JEE MAIN 2005 · medium)

The distance between the line 

$$\overrightarrow r  = 2\widehat i - 2\widehat j + 3\widehat k + \lambda \left( {i - j + 4k} \right),$$ and the plane 

$$\overrightarrow r .\left( {\widehat i + 5\widehat j + \widehat k} \right) = 5$$ is

A. $${{10} \over 9}$$
B. $${{10} \over {3\sqrt 3 }}$$
C. $${{3} \over 10}$$
D. $${{10} \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

A point on lines is $$\left( {2, - 2,3} \right)$$ its perpendicular distance 

from the plane $$x + 5y + z - 5 = 0$$ is 

$$ = \left| {{{2 - 10 + 3 - 5} \over {\sqrt {1 + 25 + 1} }}} \right| = {{10} \over {3\sqrt 3 }}$$

</details>

---

### Q422. (JEE MAIN 2005 · medium)

If the angel $$\theta $$ between the line $${{x + 1} \over 1} = {{y - 1} \over 2} = {{z - 2} \over 2}$$ and 

the plane $$2x - y + \sqrt \lambda  \,\,z + 4 = 0$$ is such that $$\sin \,\,\theta  = {1 \over 3}$$ then value of $$\lambda $$ is :

A. $${5 \over 3}$$
B. $${-3 \over 5}$$
C. $${3 \over 4}$$
D. $${-4 \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

If $$\theta $$ is the angle between line and plane then $$\left( {{\pi  \over 2} - 0} \right)$$ 

is the angle between line and normal to plane given by 

$$\cos \left( {{\pi  \over 2} - 0} \right) = {{\left( {\widehat i + 2\widehat j + 2\widehat k} \right).\left( {2\widehat i - \widehat j + \sqrt \lambda  \widehat k} \right)} \over {3\sqrt {4 + 1 + \lambda } }}$$

$$\cos \left( {{\pi  \over 2} - \theta } \right) = {{2 - 2 + 2\sqrt \lambda  } \over {3 \times \sqrt 5  + \lambda }}$$

$$ \Rightarrow \sin \theta  = {{2\sqrt \lambda  } \over {3\sqrt 5  + \lambda }} = {1 \over 3}$$

$$ \Rightarrow 4\lambda  = 5 + \lambda  \Rightarrow \lambda  = {5 \over 3}$$

</details>

---

### Q423. (JEE ADVANCED 2005 · easy)

A variable plane at a distance of the one unit from the origin cuts the coordinates axes at $$A,$$ $$B$$ and $$C.$$ If the centroid $$D$$ $$(x, y, z)$$ of triangle $$ABC$$ satisfies the relation $${1 \over {{x^2}}} + {1 \over {{y^2}}} + {1 \over {{z^2}}} = k,$$  then the value $$k$$ is

A. $$3$$
B. $$1$$
C. $${1 \over 3}$$
D. $$9$$

**Answer:** D

---

### Q424. (JEE ADVANCED 2005 · )

Find the equation of the plane containing the line $$2 x-y+z-3=0,3 x+y+z=5$$ and at a distance of $$\frac{1}{\sqrt{6}}$$ from the point $$(2,1,-1)$$.

A. $$62x+19y+29z-105=0$$
B. $$62x+29y+z-105=0$$
C. $$29x+62y+19z-105=0$$
D. $$62x+29y+19z-105=0$$

**Answer:** D

<details><summary>Solution</summary>

Required equation of plane is

$$62 x+29 y+19 z-105=0$$

The required line is the intersection of planes

$$2 x-y+z-3=0$$ ..... (i)

and $$3 x+y+z-5=0$$ .... (ii)

Thus, the plane containing required line is

$$(2 x-y+z-3)+\lambda(3 x+y+z-5)=0$$

$$\Rightarrow(2+3 \lambda) x+(\lambda-1) y+(\lambda+1) z+(-5 \lambda-3)=0$$

As its distance from point $$(2,1,-1)$$ is $$\frac{1}{\sqrt{6}}$$

$$\Rightarrow\left|\frac{(3 \lambda+2) 2+(\lambda-1) 1-(\lambda+1)+(-5 \lambda-3)}{\sqrt{11 \lambda^{2}+12 \lambda+6}}\right|=\frac{1}{\sqrt{6}}$$

$$\Rightarrow \frac{6 \lambda+4+\lambda-1-\lambda-1-5 \lambda-3}{\sqrt{11 \lambda^{2}+12 \lambda+6}}=\frac{1}{\sqrt{6}}$$

$$\Rightarrow 6(\lambda-1)^{2}=11 \lambda^{2}+12 \lambda+6$$ (Squaring both side)

$$\Rightarrow 6\left(\lambda^{2}+1-2 \lambda\right)=11 \lambda^{2}+12 \lambda+6$$

$$\Rightarrow \quad 5 \lambda^{2}+24 \lambda=0$$

$$\Rightarrow \quad \lambda(5 \lambda+24)=0$$

$$\Rightarrow \quad \lambda=0, \frac{-24}{5}$$

Required planes are

$$\begin{aligned}
& \begin{array}{l}
2 x-y+z-3=0 \text { and } \\
62 x+29 y+19 z-105=0 \\
\text { Or } \\
3 x+y+z-5=0 \\
62 x+29 y+19 z-105=0
\end{array} \\
\end{aligned}$$

</details>

---

### Q425. (JEE ADVANCED 2005 · hard)

Find the equation of the plane containing the line $$2x-y+z-3=0,3x+y+z=5$$ and at a distance of $${1 \over {\sqrt 6 }}$$ from the point $$(2, 1, -1).$$


**Answer:** $$62x+29y+19z-105=0$$


---

### Q426. (JEE MAIN 2004 · easy)

A line makes the same angle $$\theta $$, with each of the $$x$$ and $$z$$  axis.

If the angle $$\beta \,$$, which it makes with y-axis, is such that $$\,{\sin ^2}\beta  = 3{\sin ^2}\theta ,$$ then $${\cos ^2}\theta $$ equals :

A. $${2 \over 5}$$
B. $${1 \over 5}$$
C. $${3 \over 5}$$
D. $${2 \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

**Concept :** If a line makes the angle $$\alpha ,\beta ,\gamma $$ with x, y, z axis respectively then
$$${\cos ^2}\alpha  + {\cos ^2}\beta  + {\cos ^2}\gamma  = 1$$$

In this question given that the line makes angle θ with x and z-axis and β with y−axis.

$$\therefore\: cos^2\theta+cos^2\beta+cos^2\theta=1$$

$$\Rightarrow\:2cos^2\theta=1-cos^2\beta$$

$$ \Rightarrow 2{\cos ^2}\theta  = {\sin ^2}\beta $$

But given that $$sin^2\beta=3sin^2\theta$$

$$\therefore$$ $$2{\cos ^2}\theta  = 3{\sin ^2}\theta $$

$$ \Rightarrow 2{\cos ^2}\theta  = 3\left( {1 - {{\cos }^2}\theta } \right)$$

$$ \Rightarrow 2{\cos ^2}\theta  = 3 - 3{\cos ^2}\theta $$

$$ \Rightarrow 5{\cos ^2}\theta  = 3$$

$$ \Rightarrow {\cos ^2}\theta  = {3 \over 5}$$

</details>

---

### Q427. (JEE MAIN 2004 · easy)

The intersection of the spheres

$${x^2} + {y^2} + {z^2} + 7x - 2y - z = 13$$ and 

$${x^2} + {y^2} + {z^2} - 3x + 3y + 4z = 8$$ 

is the same as the intersection of one of the sphere and the plane

A. $$2x-y-z=1$$
B. $$x-2y-z=1$$
C. $$x-y-2z=1$$
D. $$x-y-z=1$$

**Answer:** A

<details><summary>Solution</summary>

The equation of spheres are 

$${S_1}:{x^2} + {y^2} + {z^2} + 7x - 2y - z - 13 = 0$$ and 

$${S_2}:{x^2} + {y^2} + {z^2} - 3x + 3y + 4z - 8 = 0$$

Their plane of intersection is $${S_1} - {S_2} = 0$$

$$ \Rightarrow 10x - 5y - 5z - 5 = 0$$

$$ \Rightarrow 2x - y - z = 1$$

</details>

---

### Q428. (JEE MAIN 2004 · medium)

Distance between two parallel  planes 

$$\,2x + y + 2z = 8$$ and $$4x + 2y + 4z + 5 = 0$$  is :

A. $${9 \over 2}$$
B. $${5 \over 2}$$
C. $${7 \over 2}$$
D. $${3 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

The planes are $$2x + y + 2x - 8 = 0\,\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

and $$4x + 2y + 4z + 5 = 0$$ 

or $$2x + y + 2z + {5 \over 2} = 0\,\,\,\,\,\,\,\,\,\,...\left( 2 \right)$$

$$\therefore$$ Distance between $$\left( 1 \right)$$ and $$\,\left( 2 \right)$$

$$ = \left| {{{{5 \over 2} + 8} \over {\sqrt {{2^2} + {1^2} + {2^2}} }}} \right|$$

$$ = \left| {{{21} \over {2\sqrt 9 }}} \right|$$

$$ = {7 \over 2}$$

</details>

---

### Q429. (JEE MAIN 2004 · medium)

A line with direction cosines proportional to $$2,1,2$$ meets each of the lines $$x=y+a=z$$ and $$x+a=2y=2z$$  . The co-ordinates of each of the points of intersection are given by :

A. $$\left( {2a,3a,3a} \right),\left( {2a,a,a} \right)$$
B. $$\left( {3a,2a,3a} \right),\left( {a,a,a} \right)$$
C. $$\left( {3a,2a,3a} \right),\left( {a,a,2a} \right)$$
D. $$\left( {3a,3a,3a} \right),\left( {a,a,a} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Let a point on the line 

$$x = y + a = z$$ is $$\left( {\lambda ,\lambda  - a,\lambda } \right)$$ 

and a point on the line 

$$x + a = 2y = 2z$$ is $$\left( {\mu  - a,{\mu  \over 2},{\mu  \over 2}} \right),$$ 

then direction ratio of the line joining these points are 

$$\lambda  - \mu  + a,\,\,\lambda  - a - {\mu  \over 2},\,\,\lambda  - {\mu  \over 2}$$

If it represents the required line, then

$${{\lambda  - \mu  + a} \over 2}$$ 

$$ = {{\lambda  - a - {\mu  \over 2}} \over 1}$$

$$ = {{\lambda  - {\mu  \over 2}} \over 2}$$

on solving we get $$\lambda  = 3a,\,\mu  = 2a$$

$$\therefore$$ The required points of intersection are 

$$\left( {3a,3a - a,3a} \right)$$ and $$\left( {2a - a,{{2a} \over 2},{{2a} \over 2}} \right)$$

or $$\left( {3a,2a,3a} \right)$$ and $$\left( {a,a,a} \right)$$

</details>

---

### Q430. (JEE MAIN 2004 · medium)

If the straight lines 

$$x=1+s,y=-3$$$$ - \lambda s,$$ $$z = 1 + \lambda s$$ and $$x = {t \over 2},y = 1 + t,z = 2 - t,$$ with parameters $$s$$ and $$t$$ respectively, are co-planar, then $$\lambda $$ equals :

A. $$0$$
B. $$-1$$
C. $$ - {1 \over 2}$$
D. $$-2$$

**Answer:** D

<details><summary>Solution</summary>

The given lines are 

$$x - 1 = {{y + 3} \over { - \lambda }} = {{z - 1} \over \lambda } = s.........\left( 1 \right)$$

and $$2x = y - 1 = {{z - 2} \over { - 1}} = t..........\left( 2 \right)$$

The lines are coplanar, if 

$$\left| {\matrix{
   {0 - \left( { - 1} \right)} & { - 1 - 3} & { - 2 - \left( { - 1} \right)}  \cr 
   1 & { - \lambda } & \lambda   \cr 
   {{1 \over 2}} & 1 & { - 1}  \cr 

 } } \right| = 0$$

$${c_2} \to {c_2} + {c_3};\left| {\matrix{
   1 & { - 5} & 1  \cr 
   1 & 0 & \lambda   \cr 
   {{1 \over 2}} & 0 & { - 1}  \cr 

 } } \right| = 0$$ 

$$ \Rightarrow 5\left( { - 1 - {\lambda  \over 2}} \right) = 0 \Rightarrow \lambda  =  - 2$$

</details>

---

### Q431. (JEE ADVANCED 2004 · medium)

If the lines $${{x - 1} \over 2} = {{y + 1} \over 3} = {{z - 1} \over 4}$$ and $$\,{{x - 3} \over 1} = {{y - k} \over 2} = {z \over 1}$$  intersect, then the value of $$k$$ is

A. $$3/2$$
B. $$9/2$$
C. $$-2/9$$
D. $$-3/2$$

**Answer:** B

---

### Q432. (JEE ADVANCED 2004 · medium)

A parallelopiped $$'S'$$ has base points $$A, B, C$$ and $$D$$ and upper face points $$A',$$ $$B',$$ $$C'$$ and $$D'.$$ This parallelopiped is compressed by upper face $$A'B'C'D'$$ to form a new parallelopiped $$'T'$$ having upper face points $$A'',B'',C''$$ and $$D''.$$ Volume of parallelopiped $$T$$ is $$90$$ percent of the volume of parallelopiped $$S.$$ Prove that the locus of $$'A''',$$ is a plane.


**Answer:** Solve it.

---

### Q433. (JEE ADVANCED 2004 · medium)

$${P_1}$$ and $${P_2}$$ are planes passing through origin. $${L_1}$$ and $${L_2}$$ are two line on $${P_1}$$ and $${P_2}$$ respectively such that their intersection is origin. Show that there exists points $$A, B, C,$$ whose permutation $$A',B',C'$$ can be chosen such that (i) $$A$$ is on $${L_1},$$  $$B$$ on $${P_1}$$ but not on $${L_1}$$ and $$C$$ not on $${P_1}$$ (ii) $$A'$$ is on $${L_2},$$ $$B'$$ on $${P_2}$$ but not on $${L_2}$$ and $$C'$$ not on $${P_2}$$


**Answer:** Solve it.

---

### Q434. (JEE ADVANCED 2004 · easy)

Find the equation of plane passing through $$(1, 1, 1)$$ & parallel to the lines $${L_1},{L_2}$$ having direction ratios $$(1,0,-1),(1,-1,0).$$ Find the volume of tetrahedron formed by origin and the points where these planes intersect the coordinate axes.


**Answer:** $$\,x + y + z = 3;$$
<br>$${9 \over 2}$$ cubic units.

---

### Q435. (JEE MAIN 2003 · medium)

The shortest distance from the plane $$12x+4y+3z=327$$ to the sphere 

$${x^2} + {y^2} + {z^2} + 4x - 2y - 6z = 155$$ is

A. $$39$$
B. $$26$$
C. $$11{4 \over {13}}$$
D. $$13$$

**Answer:** D

<details><summary>Solution</summary>

Shortest distance $$=$$ perpendicular distance between the plane and sphere $$=$$ distance of plane from center of sphere $$-$$ radius

$$ = \left| {{{ - 2 \times 12 + 4 \times 1 + 3 \times 3 - 327} \over {\sqrt {144 + 9 + 16} }}} \right| - \sqrt {4 + 1 + 9 + 155} $$

$$ = 26 - 13 = 13$$

</details>

---

### Q436. (JEE MAIN 2003 · easy)

Two systems of rectangular axes have the same origin. If a plane cuts then at distances $$a,b,c$$ and $$a', b', c'$$ from the origin then

A. $${1 \over {{a^2}}} + {1 \over {{b^2}}} + {1 \over {{c^2}}} - {1 \over {a{'^2}}} - {1 \over {b{'^2}}} - {1 \over {c{'^2}}} = 0$$
B. $$\,{1 \over {{a^2}}} + {1 \over {{b^2}}} + {1 \over {{c^2}}} + {1 \over {a{'^2}}} + {1 \over {b{'^2}}} + {1 \over {c{'^2}}} = 0$$
C. $${1 \over {{a^2}}} + {1 \over {{b^2}}} - {1 \over {{c^2}}} + {1 \over {a{'^2}}} - {1 \over {b{'^2}}} - {1 \over {c{'^2}}} = 0$$
D. $${1 \over {{a^2}}} - {1 \over {{b^2}}} - {1 \over {{c^2}}} + {1 \over {a{'^2}}} - {1 \over {b{'^2}}} - {1 \over {c{'^2}}} = 0$$

**Answer:** A

<details><summary>Solution</summary>

Equation of planes be $${x \over a} + {y \over b} + {z \over c} = 1\,\,\& \,\,{x \over {a'}} + {y \over {b'}} + {z \over {c'}} = 1$$

So the distance from (0, 0, 0) to both the plane is same.

$$ \therefore $$ $$\left| {{{ - 1} \over {\sqrt {{1 \over {{a^2}}} + {1 \over {{b^2}}} + {1 \over {{c^2}}}} }}} \right| = \left| {{{ - 1} \over {\sqrt {{1 \over {a{'^2}}} + {1 \over {b{'^2}}} + {1 \over {c{'^2}}}} }}} \right|$$

$$ \Rightarrow $$ $${1 \over {{a^2}}} + {1 \over {{b^2}}} + {1 \over {{c^2}}} - {1 \over {{{a'}^{2}}}} - {1 \over {{{b'}^{2}}}} - {1 \over {{{c'}^{2}}}} = 0$$

</details>

---

### Q437. (JEE MAIN 2003 · medium)

The radius of the circle in which the sphere 

$${x^2} + {y^2} + {z^2} + 2x - 2y - 4z - 19 = 0$$ is cut by the plane 

$$x+2y+2z+7=0$$ is

A. $$4$$
B. $$1$$
C. $$2$$
D. $$3$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/H5RxAZnkifEhRRLqZ/12mkdzdA6cWzcB5tiMLSb8mLpj5Et/epa8Bd5MNbpg1Wia91Uj1J/image.png)

Center of sphere $$ = \left( { - 1,1,2} \right)$$

Radius of sphere $$\sqrt {1 + 1 + 4 + 19}  = 5$$

Perpendicular distance from center to the plane 

$$OC = d = \left| {{{ - 1 + 2 + 4 + 7} \over {\sqrt {1 + 4 + 4} }}} \right| = {{12} \over 3} = 4.$$

$$A{C^2} = A{O^2} - O{C^2} = {5^2} - {4^2} = 9$$

$$ \Rightarrow AC = 3$$

</details>

---

### Q438. (JEE MAIN 2003 · medium)

The lines $${{x - 2} \over 1} = {{y - 3} \over 1} = {{z - 4} \over { - k}}$$ and $${{x - 1} \over k} = {{y - 4} \over 2} = {{z - 5} \over 1}$$ are coplanar if :

A. $$k=3$$ or $$-2$$
B. $$k=0$$ or $$-1$$
C. $$k=1$$ or $$-1$$
D. $$k=0$$ or $$-3$$

**Answer:** D

<details><summary>Solution</summary>

Coplanar if

$$\left| {\matrix{
   {{x_2} - {x_1}} & {{y_2} - {y_1}} & {{z_2} - {z_1}}  \cr 
   {{l_1}} & {{m_1}} & {{n_1}}  \cr 
   {{l_2}} & {{m_2}} & {{n_2}}  \cr 

 } } \right| = 0$$

$$\therefore$$ $$\left| {\matrix{
   1 & { - 1} & { - 1}  \cr 
   1 & 1 & { - k}  \cr 
   k & 2 & 1  \cr 

 } } \right| = 0$$

$$ \Rightarrow \left| {\matrix{
   0 & 0 & { - 1}  \cr 
   2 & {1 + k} & { - k}  \cr 
   {k + 2} & 1 & 1  \cr 

 } } \right| = 0$$

$${k^2} + 3k = 0 \Rightarrow k\left( {k + 3} \right) = 0$$

or $$k = 0$$ or $$-3$$

</details>

---

### Q439. (JEE MAIN 2003 · medium)

The two lines $$x=ay+b,z=cy+d$$ and $$x = a'y + b',z = c'y + d'$$ will be perpendicular, if and only if :

A. $$aa' + cc' + 1 = 0$$
B. $$aa' + bb'cc' + 1 = 0$$
C. $$aa' + bb'cc' = 0$$
D. $$\left( {a + a'} \right)\left( {b + b'} \right) + \left( {c + c'} \right) = 0$$

**Answer:** A

<details><summary>Solution</summary>

$${{x - b} \over a} = {y \over 1} = {{z - d} \over c};$$

$${{x - b'} \over {a'}}$$ 
$$ = {y \over 1} = {{z - d'} \over c'}$$

For perpenedicularity of lines $$aa' + 1 + cc' = 0$$

</details>

---

### Q440. (JEE ADVANCED 2003 · easy)

The value of $$k$$ such that $${{x - 4} \over 1} = {{y - 2} \over 1} = {{z - k} \over 2}$$ lies in the plane $$2x -4y +z = 7,$$ is

A. $$7$$
B. $$-7$$
C. no real value
D. $$4$$

**Answer:** A

---

### Q441. (JEE ADVANCED 2003 · hard)

(i) Find the equation of the plane passing through the points $$(2, 1, 0), (5, 0, 1)$$ and $$(4, 1, 1).$$ 

(ii) If $$P$$ is the point $$(2, 1, 6)$$ then find the point $$Q$$ such that $$PQ$$ is perpendicular to the plane in (i) and the mid point of $$PQ$$ lies on it.


**Answer:** (i) $$x + y - 2z = 3$$
<br>(ii) $$Q$$  $$(6, 5, -2)$$

---

### Q442. (JEE MAIN 2002 · easy)

A plane which passes through the point $$(3,2,0)$$ and the line 

$${{x - 4} \over 1} = {{y - 7} \over 5} = {{z - 4} \over 4}$$ is :

A. $$x-y+z=1$$
B. $$x+y+z=5$$
C. $$x+2y-z=1$$
D. $$2x-y+z=5$$

**Answer:** A

<details><summary>Solution</summary>

As the point $$\left( {3,2,0} \right)$$ lies on the given line 

$${{x - 4} \over 1} = {{y - 7} \over 5} = {{z - 4} \over 4}$$

$$\therefore$$ There can be infinite many planes passing through this line. But here out of the four options only first option is satisfied by the coordinates of both the points $$\left( {3,\,2,\,0} \right)$$ and $$\left( {4,\,7,\,4} \right)$$

$$\therefore$$ $$x - y + z = 1$$ is the required plane.

</details>

---

### Q443. (JEE MAIN 2002 · medium)

The $$d.r.$$ of normal to the plane through $$(1, 0, 0), (0, 1, 0)$$ which makes an angle $$\pi /4$$ with plane $$x+y=3$$ are :

A. $$1,\sqrt 2 ,1$$
B. $$1,1,\sqrt 2 $$
C. $$1, 1, 2$$
D. $$\sqrt 2 ,1,1$$

**Answer:** B

<details><summary>Solution</summary>

Equation of plane through $$\left( {1,0,0} \right)$$ is 

$$a\left( {x - 1} \right) + by + cz = 0\,\,\,\,\,\,\,\,\,\,...\left( i \right)$$

$$(i)$$ passes through $$\left( {0,1,0} \right).$$

$$ - a + b = 0 \Rightarrow b = a;$$

Also, $$\cos {45^ \circ }$$

$$ = {{a + a} \over {\sqrt {2\left( {2{a^2} + {c^2}} \right)} }} \Rightarrow 2a = \sqrt {2{a^2} + {c^2}} $$

$$ \Rightarrow 2{a^2} = {c^2}$$ 

$$ \Rightarrow c = \sqrt 2 a.$$

So $$d.r$$ of normal area $$a,$$ $$a\sqrt {2a} $$ i.e. $$1,$$ $$1,\sqrt 2 .$$

</details>

---

### Q444. (JEE ADVANCED 1996 · hard)

The position vectors of the vertices $$A, B$$ and $$C$$ of a tetrahedron $$ABCD$$ are $$\widehat i + \widehat j + \widehat k,\,\widehat i$$ and $$3\widehat i\,,$$ respectively. The altitude from vertex $$D$$ to the opposite face $$ABC$$ meets the median line through $$A$$ of the triangle $$ABC$$ at a point $$E.$$  If the length of the side $$AD$$ is $$4$$ and the volume of the tetrahedron is $${{2\sqrt 2 } \over 3},$$ find the position vector of the point $$E$$ for all its possible positions.


**Answer:** $$(-1, 3, 3)$$ 

---

### Q445. (JEE ADVANCED 1994 · easy)

Let $$\alpha ,\beta ,\gamma $$ be distinct real numbers. The points with position 

vectors $$\alpha \widehat i + \beta \widehat j + \gamma \widehat k,\,\,\beta \widehat i + \gamma \widehat j + \alpha \widehat k,\,\,\gamma \widehat i + \alpha \widehat j + \beta \widehat k$$

A. are collinear
B. form an equilateral triangle
C. form a scalene triangle
D. form a right-angled triangle

**Answer:** B

---

### Q446. (JEE ADVANCED 1994 · medium)

Let $$\overrightarrow p $$ and $$\overrightarrow q $$ be the position vectors of $$P$$ and $$Q$$ respectively, with respect to $$O$$ and $$\left| {\overrightarrow p } \right| = p,\left| {\overrightarrow q } \right| = q.$$ The points $$R$$ and $$S$$ divide $$PQ$$ internally and externally in the ratio $$2:3$$ respectively. If $$OR$$ and $$OS$$ are perpendicular then

A. $$9{q^2} = 4{q^2}$$
B. $$4{p^2} = 9{q^2}$$
C. $$9p = 4q$$
D. $$4p = 9q$$

**Answer:** A

---

### Q447. (JEE ADVANCED 1994 · easy)

A unit vector perpendicular to the plane determined by the points $$P\left( {1, - 1,2} \right)Q\left( {2,0, - 1} \right)$$ and $$R\left( {0,2,1} \right)$$ is ............


**Answer:** $$ - \left( {{{2\widehat i + \widehat j + \widehat k} \over {\sqrt 6 }}} \right)$$ 

---

### Q448. (JEE ADVANCED 1983 · easy)

The volume of the parallelopiped whose sides are given by 

$$\overrightarrow {OA}  = 2i - 2j,\,\overrightarrow {OB}  = i + j - k,\,\overrightarrow {OC}  = 3i - k,$$ is

A. $${4 \over {13}}$$
B. $$4$$
C. $${2 \over 7}$$
D. none of these

**Answer:** D

---

### Q449. (JEE ADVANCED 1983 · easy)

The points with position vectors $$60i+3j,$$ $$40i-8j,$$ $$ai-52j$$ are collinear if

A. $$a=-40$$
B. $$a=40$$
C. $$a=20$$
D. none of these

**Answer:** A

---

### Q450. (JEE ADVANCED 1983 · medium)

A vector $$\overrightarrow A $$ has components $${A_1},{A_2},{A_3}$$ in a right -handed rectangular Cartesian coordinate system $$oxyz.$$ The coordinate system is rotated about the $$x$$-axis through an angle $${\pi  \over 2}.$$ Find the components of $$A$$ in the new coordinate system in terms of $${A_1},{A_2},{A_3}.$$


**Answer:** $${A_2}\widehat i - {A_1}\widehat j + {A_3}\widehat k$$ 

---

### Q451. (JEE ADVANCED 1983 · easy)

The unit vector perpendicular to the plane determined by $$P\left( {1, - 1,2} \right),\,Q\left( {2,0, - 1} \right)$$ and $$R\left( {0,2,1} \right)$$ is ...........


**Answer:** $$ \pm {{2\widehat i + \widehat j + \widehat k} \over {\sqrt 6 }}$$ 

---

### Q452. (JEE ADVANCED 1983 · easy)

The area of the triangle whose vertices are $$A(1, -1, 2), B(2, 1, -1), C(3, -1, 2)$$ is ..........


**Answer:** $${\sqrt {13} }$$ 

---

### Q453. (JEE ADVANCED 1978 · hard)

From a point $$O$$ inside a triangle $$ABC,$$ perpendiculars $$OD$$, $$OE, OF$$ are drawn to the sides $$BC, CA, AB$$ respectively.  Prove that the perpendiculars from $$A, B, C$$ to the sides $$EF, FD, DE$$ are concurrent.


**Answer:** Solve it.

---

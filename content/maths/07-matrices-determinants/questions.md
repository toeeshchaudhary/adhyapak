# Matrices & Determinants — Previous-Year Questions

_437 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · easy)

If the system of linear equations :

$$ \begin{aligned} & x+y+z=6 \\ & x+2 y+5 z=10 \\ & 2 x+3 y+\lambda z=\mu \end{aligned} $$

has infinitely many solutions, then the value of $\lambda+\mu$ equals:

A. 12
B. 16
C. 22
D. 28

**Answer:** C

<details><summary>Solution</summary>

To find the condition for infinitely many solutions, we first calculate the determinant $ D $ of the coefficients of $ x, y, z $:

$$  D=\left|\begin{array}{lll}  1 & 1 & 1 \\  1 & 2 & 5 \\  2 & 3 & \lambda  \end{array}\right|  =\lambda - 6  $$

For infinitely many solutions, $ D = 0 $.  

So, $ \lambda - 6 = 0 \Rightarrow \lambda = 6. $

Now, let us find $ D_1 $, the determinant obtained by replacing the first column with the constants:

$$  D_1=\left|\begin{array}{ccc}  6 & 1 & 1 \\  10 & 2 & 5 \\  \mu & 3 & \lambda  \end{array}\right| =2\lambda + 3\mu - 60  $$

Next, the determinant $ D_2 $ is obtained by replacing the second column with the constants:

$$  D_2=\left|\begin{array}{ccc}  1 & 6 & 1 \\  1 & 10 & 5 \\  2 & \mu & \lambda  \end{array}\right| =4(\lambda - \mu + 10)  $$

Finally, $ D_3 $ is obtained by replacing the third column with the constants:

$$  D_3=\left|\begin{array}{ccc}  1 & 1 & 6 \\  1 & 2 & 10 \\  2 & 3 & \mu  \end{array}\right| =\mu - 16  $$

For the system to have infinitely many solutions, all the determinants must be zero:

$$  D = D_1 = D_2 = D_3 = 0  $$

Substitute $ \lambda = 6 $:

From $ D_3 = 0 $,  

$ \mu - 16 = 0 \Rightarrow \mu = 16. $

Thus,

$$  \lambda + \mu = 6 + 16 = 22  $$

</details>

---

### Q2. (JEE MAIN 2026 · medium)

Let $A=\left[\begin{array}{lll}\alpha & 1 & 2 \\ 2 & 3 & 0 \\ 0 & 4 & 5\end{array}\right]$ and $B=\left[\begin{array}{ccc}1 & 0 & 0 \\ 0 & -5 \alpha & 0 \\ 0 & 4 \alpha & -2 \alpha\end{array}\right]+\operatorname{adj}(A)$. If $\operatorname{det}(B)=66$, then $\operatorname{det}(\operatorname{adj}(A))$ equals :

A. 289
B. 361
C. 441
D. 529

**Answer:** C

<details><summary>Solution</summary>

$A=\left[\begin{array}{lll}\alpha & 1 & 2 \\ 2 & 3 & 0 \\ 0 & 4 & 5\end{array}\right]$

$\Rightarrow|\boldsymbol{A}|=15 \boldsymbol{\alpha}-10+16=15 \boldsymbol{\alpha}+6$

Now adj $A=\left[\begin{array}{ccc}15 & 3 & -6 \\ -10 & 5 \alpha & 4 \\ 8 & -4 \alpha & 3 \alpha-2\end{array}\right]$

$\therefore \mathrm{B}=\left[\begin{array}{ccc}1 & 0 & 0 \\ 0 & -5 \alpha & 0 \\ 0 & 4 \alpha & -2 \alpha\end{array}\right]+\operatorname{adj}(\mathrm{A})$

$B=\left[\begin{array}{ccc}16 & 3 & -6 \\ -10 & 0 & 4 \\ 8 & 0 & \alpha-2\end{array}\right]$

$\begin{aligned} & \&|\mathrm{~B}|=6(5 \alpha+6)=66 \text { (given in question) } \\ & \Rightarrow \alpha=1 \\ & \Rightarrow|\mathrm{~A}|=21\end{aligned}$

$\boldsymbol{A} \cdot \operatorname{Adj}(\boldsymbol{A})=|\boldsymbol{A}| \boldsymbol{I} \Rightarrow|\boldsymbol{A} \cdot \operatorname{Adj}(\boldsymbol{A})|=\| \boldsymbol{A}|\boldsymbol{I}|=\left(|\boldsymbol{A}|^3\right)|\boldsymbol{I}|=|\boldsymbol{A}|^3$

$$\Rightarrow $$ $|\boldsymbol{A}||\operatorname{Adj}(\boldsymbol{A})|=|\boldsymbol{A}|^3 \Rightarrow|\operatorname{Adj}(\boldsymbol{A})|=|\boldsymbol{A}|^2=(21)^2=441$

</details>

---

### Q3. (JEE MAIN 2026 · medium)

The sum of all possible values of $\theta \in[0,2 \pi]$, for which the system of equations :

$$ \begin{aligned} & x \cos 3 \theta-8 y-12 z=0 \\ & x \cos 2 \theta+3 y+3 z=0 \\ & x+y+3 z=0 \end{aligned} $$

has a non-trivial solution, is equal to :

A. ${ }\pi$
B. $2 \pi$
C. $3 \pi$
D. $4 \pi$

**Answer:** D

<details><summary>Solution</summary>

$\begin{aligned} & \left|\begin{array}{ccc}\cos 3 \theta & -8 & -12 \\ \cos 2 \theta & 3 & 3 \\ 1 & 1 & 3\end{array}\right|=0 \\ & \left|\begin{array}{ccc}\cos 3 \theta & -8 & -4 \\ \cos 2 \theta & 3 & 1 \\ 1 & 1 & 1\end{array}\right|=0\end{aligned}$

$\begin{aligned} & \left(C_1 \rightarrow C_1-C_2\right) \& C_2 \rightarrow C_2-C_3 \\ & \left|\begin{array}{ccc}\cos 3 \theta+8 & -4 & -3 \\ \cos 2 \theta-3 & 2 & 1 \\ 0 & 0 & 1\end{array}\right|=0\end{aligned}$

$\begin{aligned} & 2 \cos 3 \theta+16+4 \cos 2 \theta-12=0 \\ & \left(4 \cos ^3 \theta-3 \cos \theta\right)+2\left(2 \cos ^2 \theta-1\right)+2=0 \\ & 4 \cos ^3 \theta+4 \cos ^2 \theta-3 \cos \theta=0 \\ & \cos \theta\left(4 \cos ^2 \theta+4 \cos \theta-3\right)=0 \\ & \cos \theta(2 \cos \theta+3)(2 \cos \theta-1)=0 \\ & \cos \theta=0, \frac{1}{2},-\frac{3}{2} \text { (rejected) } \\ & \theta=\frac{\pi}{2}, \frac{3 \pi}{2}, \frac{\pi}{3}, \frac{5 \pi}{3} \\ & \text { Sum }=4 \pi\end{aligned}$

</details>

---

### Q4. (JEE MAIN 2026 · medium)

Let $\mathrm{A}=\left[\begin{array}{lll}1 & 0 & 0 \\ 3 & 1 & 0 \\ 9 & 3 & 1\end{array}\right]$ and $\mathrm{B}=\left[\mathrm{b}_{i j}\right], 1 \leq i, j \leq 3$. If $\mathrm{B}=\mathrm{A}^{99}-\mathrm{I}$, then the value of $\frac{\mathrm{b}_{31}-\mathrm{b}_{21}}{\mathrm{~b}_{32}}$ is :

A. 99
B. 199
C. 149
D. 159

**Answer:** C

<details><summary>Solution</summary>

$\begin{aligned} & \mathrm{A}=\mathrm{P}+\mathrm{I} \\ & \mathrm{A}=\left[\begin{array}{lll}0 & 0 & 0 \\ 3 & 0 & 0 \\ 9 & 3 & 0\end{array}\right]+\left[\begin{array}{lll}1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{array}\right] \\ & \mathrm{A}=\mathrm{P}+\mathrm{I} \text { where } \mathrm{P}^3=0 \\ & \mathrm{~A}^{99}=\mathrm{I}+99 \mathrm{P}+{ }^{99} \mathrm{C}_2 \mathrm{P}^2\end{aligned}$

$\begin{aligned} & \mathrm{A}^{99}-\mathrm{I}=99\left[\begin{array}{lll}0 & 0 & 0 \\ 3 & 0 & 0 \\ 9 & 3 & 0\end{array}\right]+{ }^{99} \mathrm{C}_2\left[\begin{array}{lll}0 & 0 & 0 \\ 0 & 0 & 0 \\ 9 & 0 & 0\end{array}\right] \\ & =\left[\begin{array}{ccc}0 & 0 & 0 \\ 99 \times 3 & 0 & 0 \\ 44550 & 99 \times 3 & 0\end{array}\right]\end{aligned}$

$b_{31}=44550, b_{21}=99 \times 3, b_{32}=99 \times 3$

$$\therefore $$ $\frac{\mathrm{b}_{31}-\mathrm{b}_{21}}{\mathrm{~b}_{32}}$ = $\frac{44550-297}{297}=149$

</details>

---

### Q5. (JEE MAIN 2026 · medium)

If $f: \mathbf{N} \rightarrow \mathbf{Z}$ is defined by

$$ f(n)=\left|\begin{array}{ccc} n & -1 & -5 \\ -2 n^2 & 3(2 k+1) & 2 k+1 \\ -3 n^3 & 3 k(2 k+1) & 3 k(k+2)+1 \end{array}\right|, k \in N, $$

and $\sum\limits_{n=1}^k f(n)=98$, then $k$ is equal to :

A. 3
B. 4
C. 5
D. 6

**Answer:** A

<details><summary>Solution</summary>

$$ f(n)=\left|\begin{array}{ccc} n & -1 & -5 \\ -2 n^2 & 3(2 k+1) & 2 k+1 \\ -3 n^3 & 3 k(2 k+1) & 3 k(k+2)+1 \end{array}\right|$$

$\sum\limits_{n=1}^k f(n)=\left|\begin{array}{ccc}\frac{k(k+1)}{2} & -1 & -5 \\ -2 \frac{k(k+1)(2 k+1)}{6} & 3(2 k+1) & 2 k+1 \\ -3 \frac{k^2(k+1)^2}{4} & 3 k(2 k+1) & 3 k(k+2)+1\end{array}\right|=98$

$\begin{aligned} & \Rightarrow \frac{\mathrm{k}(\mathrm{k}+1)(2 \mathrm{k}+1)}{2} \cdot \frac{7}{3}=98 \\ & \Rightarrow \mathrm{k}(\mathrm{k}+1)(2 \mathrm{k}+1)=84 \\ & \Rightarrow \mathrm{k}=3\end{aligned}$

</details>

---

### Q6. (JEE MAIN 2026 · medium)

Let M be a $3 \times 3$ matrix such that $\mathrm{M}\left(\begin{array}{l}1 \\ 0 \\ 0\end{array}\right)=\left(\begin{array}{l}1 \\ 2 \\ 3\end{array}\right), \mathrm{M}\left(\begin{array}{l}0 \\ 1 \\ 0\end{array}\right)=\left(\begin{array}{l}0 \\ 1 \\ 2\end{array}\right)$ and $\mathrm{M}\left(\begin{array}{l}0 \\ 0 \\ 1\end{array}\right)=\left(\begin{array}{c}-1 \\ 1 \\ 1\end{array}\right)$. If $\mathrm{M}\left(\begin{array}{l}x \\ y \\ z\end{array}\right)=\left(\begin{array}{c}1 \\ 7 \\ 11\end{array}\right)$, then $x+y+z$ equals :

A. 4
B. 5
C. 7
D. 11

**Answer:** B

<details><summary>Solution</summary>

Since the images of the standard basis vectors are given, the columns of matrix $M$ are exactly these vectors.

So,

$$ M= \begin{pmatrix} 1 & 0 & -1 \\ 2 & 1 & 1 \\ 3 & 2 & 1 \end{pmatrix} $$

Now we are given

$$ M\begin{pmatrix}x\\y\\z\end{pmatrix} = \begin{pmatrix}1\\7\\11\end{pmatrix} $$

So,

$$ \begin{pmatrix} 1 & 0 & -1 \\ 2 & 1 & 1 \\ 3 & 2 & 1 \end{pmatrix} \begin{pmatrix}x\\y\\z\end{pmatrix} = \begin{pmatrix}1\\7\\11\end{pmatrix} $$

This gives the system:

$$ x-z=1 $$

$$ 2x+y+z=7 $$

$$ 3x+2y+z=11 $$

Now solve step by step.

From the first equation,

$$ x=1+z $$

Substitute into the second equation:

$$ 2(1+z)+y+z=7 $$

$$ 2+3z+y=7 $$

$$ y+3z=5 \quad \Rightarrow \quad y=5-3z $$

Now substitute $x=1+z$ and $y=5-3z$ into the third equation:

$$ 3(1+z)+2(5-3z)+z=11 $$

$$ 3+3z+10-6z+z=11 $$

$$ 13-2z=11 $$

$$ -2z=-2 $$

$$ z=1 $$

Then,

$$ x=1+z=2 $$

and

$$ y=5-3z=2 $$

Therefore,

$$ x+y+z=2+2+1=5 $$

So the correct answer is:

$$ \boxed{5} $$

Option B

</details>

---

### Q7. (JEE MAIN 2026 · hard)

Let A be a $3 \times 3$ matrix such that

$$ \mathrm{A}^{\mathrm{T}}\left[\begin{array}{l} 1 \\ 0 \\ 1 \end{array}\right]=\left[\begin{array}{l} 5 \\ 2 \\ 2 \end{array}\right], \mathrm{A}^{\mathrm{T}}\left[\begin{array}{l} 0 \\ 0 \\ 1 \end{array}\right]=\left[\begin{array}{l} 3 \\ 1 \\ 1 \end{array}\right], \mathrm{A}\left[\begin{array}{l} 1 \\ 0 \\ 1 \end{array}\right]=\left[\begin{array}{l} 3 \\ 4 \\ 4 \end{array}\right] \text { and } \mathrm{A}\left[\begin{array}{l} 0 \\ 0 \\ 1 \end{array}\right]=\left[\begin{array}{l} 1 \\ 3 \\ 1 \end{array}\right] . $$

If $\operatorname{det}(A)=1$, then $\operatorname{det}\left(\operatorname{adj}\left(A^2+A\right)\right)$ is equal to:

A. 16
B. 25
C. 49
D. 64

**Answer:** D

<details><summary>Solution</summary>

Let

$$ u=\begin{bmatrix}1\\0\\1\end{bmatrix}, \qquad v=\begin{bmatrix}0\\0\\1\end{bmatrix} $$

We are given

$$ A^T u=\begin{bmatrix}5\\2\\2\end{bmatrix}, \qquad A^T v=\begin{bmatrix}3\\1\\1\end{bmatrix} $$

and

$$ Au=\begin{bmatrix}3\\4\\4\end{bmatrix}, \qquad Av=\begin{bmatrix}1\\3\\1\end{bmatrix} $$

We have to find

$$ \det\left(\operatorname{adj}(A^2+A)\right) $$

given that

$$ \det(A)=1 $$

Step 1: Use the relation $A(u-v)$

First note that

$$ u-v=\begin{bmatrix}1\\0\\1\end{bmatrix}-\begin{bmatrix}0\\0\\1\end{bmatrix} =\begin{bmatrix}1\\0\\0\end{bmatrix} $$

So,

$$ A\begin{bmatrix}1\\0\\0\end{bmatrix}=A(u-v)=Au-Av $$

Now,

$$ Au-Av= \begin{bmatrix}3\\4\\4\end{bmatrix}- \begin{bmatrix}1\\3\\1\end{bmatrix} = \begin{bmatrix}2\\1\\3\end{bmatrix} $$

Hence the first column of $A$ is

$$ A\begin{bmatrix}1\\0\\0\end{bmatrix} = \begin{bmatrix}2\\1\\3\end{bmatrix} $$

Also, since

$$ A\begin{bmatrix}0\\0\\1\end{bmatrix} = \begin{bmatrix}1\\3\\1\end{bmatrix} $$

the third column of $A$ is

$$ \begin{bmatrix}1\\3\\1\end{bmatrix} $$

Now use

$$ A\begin{bmatrix}1\\0\\1\end{bmatrix} = A\begin{bmatrix}1\\0\\0\end{bmatrix} + A\begin{bmatrix}0\\0\\1\end{bmatrix} $$

which gives

$$ \begin{bmatrix}3\\4\\4\end{bmatrix} = \begin{bmatrix}2\\1\\3\end{bmatrix} + \begin{bmatrix}1\\3\\1\end{bmatrix} $$

This is consistent.

So let

$$ A= \begin{bmatrix} 2 & a & 1\\ 1 & b & 3\\ 3 & c & 1 \end{bmatrix} $$

Now use $\det(A)=1$.

Step 2: Find the second column using determinant

Compute determinant:

$$ \det(A)= \begin{vmatrix} 2 & a & 1\\ 1 & b & 3\\ 3 & c & 1 \end{vmatrix} $$

Expanding along the first row,

$$ \det(A)=2\begin{vmatrix}b&3\\ c&1\end{vmatrix} -a\begin{vmatrix}1&3\\ 3&1\end{vmatrix} +1\begin{vmatrix}1&b\\ 3&c\end{vmatrix} $$

$$ =2(b-3c)-a(1-9)+(c-3b) $$

$$ =2b-6c+8a+c-3b $$

$$ =8a-b-5c $$

Given $\det(A)=1$,

$$ 8a-b-5c=1 $$

But we still need more information. For that use the conditions involving $A^T$.

Step 3: Use transpose conditions

Since

$$ A^T\begin{bmatrix}0\\0\\1\end{bmatrix} = \begin{bmatrix}3\\1\\1\end{bmatrix} $$

this means the third column of $A^T$ is $\begin{bmatrix}3\\1\\1\end{bmatrix}$, so the third row of $A$ is

$$ \begin{bmatrix}3&1&1\end{bmatrix} $$

Thus,

$$ c=1 $$

Now $A$ becomes

$$ A= \begin{bmatrix} 2 & a & 1\\ 1 & b & 3\\ 3 & 1 & 1 \end{bmatrix} $$

Next, use

$$ A^T\begin{bmatrix}1\\0\\1\end{bmatrix} = \begin{bmatrix}5\\2\\2\end{bmatrix} $$

But

$$ A^T\begin{bmatrix}1\\0\\1\end{bmatrix} = A^T\begin{bmatrix}1\\0\\0\end{bmatrix} + A^T\begin{bmatrix}0\\0\\1\end{bmatrix} $$

Now $A^T\begin{bmatrix}1\\0\\0\end{bmatrix}$ is the first column of $A^T$, i.e. the first row of $A$, which is

$$ \begin{bmatrix}2\\a\\1\end{bmatrix} $$

And

$$ A^T\begin{bmatrix}0\\0\\1\end{bmatrix} = \begin{bmatrix}3\\1\\1\end{bmatrix} $$

Therefore,

$$ \begin{bmatrix}2\\a\\1\end{bmatrix} + \begin{bmatrix}3\\1\\1\end{bmatrix} = \begin{bmatrix}5\\2\\2\end{bmatrix} $$

So,

$$ \begin{bmatrix}5\\a+1\\2\end{bmatrix} = \begin{bmatrix}5\\2\\2\end{bmatrix} $$

Hence,

$$ a=1 $$

Now use $\det(A)=1$:

$$ 8a-b-5c=1 $$

with $a=1,\ c=1$,

$$ 8-b-5=1 $$

$$ 3-b=1 $$

$$ b=2 $$

Thus,

$$ A= \begin{bmatrix} 2&1&1\\ 1&2&3\\ 3&1&1 \end{bmatrix} $$

Step 4: Find $A^2+A$

First compute $A^2$:

$$ A^2= \begin{bmatrix} 2&1&1\\ 1&2&3\\ 3&1&1 \end{bmatrix} \begin{bmatrix} 2&1&1\\ 1&2&3\\ 3&1&1 \end{bmatrix} $$

Multiplying row by column:

$$ A^2= \begin{bmatrix} 8&5&6\\ 13&8&10\\ 10&6&7 \end{bmatrix} $$

So,

$$ A^2+A= \begin{bmatrix} 8&5&6\\ 13&8&10\\ 10&6&7 \end{bmatrix} + \begin{bmatrix} 2&1&1\\ 1&2&3\\ 3&1&1 \end{bmatrix} = \begin{bmatrix} 10&6&7\\ 14&10&13\\ 13&7&8 \end{bmatrix} $$

Step 5: Use determinant property

For a $3\times 3$ matrix $M$,

$$ \det(\operatorname{adj} M)=\det(M)^{3-1}=\det(M)^2 $$

So we first find

$$ \det(A^2+A) $$

Now,

$$ A^2+A=A(A+I) $$

Hence,

$$ \det(A^2+A)=\det(A)\det(A+I) $$

Given $\det(A)=1$, so

$$ \det(A^2+A)=\det(A+I) $$

Now

$$ A+I= \begin{bmatrix} 3&1&1\\ 1&3&3\\ 3&1&2 \end{bmatrix} $$

Its determinant is

$$ \det(A+I)= \begin{vmatrix} 3&1&1\\ 1&3&3\\ 3&1&2 \end{vmatrix} $$

Expanding along the first row:

$$ =3\begin{vmatrix}3&3\\1&2\end{vmatrix} -1\begin{vmatrix}1&3\\3&2\end{vmatrix} +1\begin{vmatrix}1&3\\3&1\end{vmatrix} $$

$$ =3(6-3)-(2-9)+(1-9) $$

$$ =3\cdot 3-(-7)-8 $$

$$ =9+7-8=8 $$

So,

$$ \det(A^2+A)=8 $$

Therefore,

$$ \det(\operatorname{adj}(A^2+A))=\det(A^2+A)^2=8^2=64 $$

Final Answer

$$ \boxed{64} $$

So, the correct option is **D**.

</details>

---

### Q8. (JEE MAIN 2026 · medium)

Consider the system of linear equations in $x, y, z$ :

$$ \begin{aligned} & x+2 y+t z=0 \\ & 6 x+y+5 t z=0 \\ & 3 x+t^2 y+f(t) z=0 \end{aligned} $$

where $f: \mathbb{R} \rightarrow \mathbb{R}$ is a differentiable function. If this system has infinitely many solutions for all $t \in \mathbb{R}$, then $f$

A. is a constant function
B. is strictly increasing on $\mathbb{R}$
C. is strictly decreasing on $R$
D. has two critical points

**Answer:** B

<details><summary>Solution</summary>

For a homogeneous system of three linear equations in $x,y,z$ to have infinitely many solutions, the coefficient matrix must be singular for every $t \in \mathbb{R}$.

So, we form the coefficient matrix:

$$ A= \begin{pmatrix} 1 & 2 & t\\ 6 & 1 & 5t\\ 3 & t^2 & f(t) \end{pmatrix} $$

Since the system has infinitely many solutions for all $t$, we must have

$$ \det(A)=0 \quad \text{for all } t \in \mathbb{R}. $$

Now compute the determinant.

$$ \det(A)= \begin{vmatrix} 1 & 2 & t\\ 6 & 1 & 5t\\ 3 & t^2 & f(t) \end{vmatrix} $$

Expanding along the first row,

$$ \det(A)= 1\begin{vmatrix}1&5t\\ t^2&f(t)\end{vmatrix} -2\begin{vmatrix}6&5t\\ 3&f(t)\end{vmatrix} +t\begin{vmatrix}6&1\\ 3&t^2\end{vmatrix} $$

Now evaluate each minor:

$$ \begin{vmatrix}1&5t\\ t^2&f(t)\end{vmatrix} = f(t)-5t^3 $$

$$ \begin{vmatrix}6&5t\\ 3&f(t)\end{vmatrix} = 6f(t)-15t $$

$$ \begin{vmatrix}6&1\\ 3&t^2\end{vmatrix} = 6t^2-3 $$

So,

$$ \det(A)=\big(f(t)-5t^3\big)-2\big(6f(t)-15t\big)+t(6t^2-3) $$

$$ = f(t)-5t^3-12f(t)+30t+6t^3-3t $$

$$ = -11f(t)+t^3+27t $$

Since this is zero for all $t$,

$$ -11f(t)+t^3+27t=0 $$

Hence,

$$ f(t)=\frac{t^3+27t}{11} $$

Now differentiate:

$$ f'(t)=\frac{3t^2+27}{11} =\frac{3(t^2+9)}{11} $$

Since $t^2+9>0$ for all $t\in\mathbb{R}$, we get

$$ f'(t)>0 \quad \text{for all } t\in\mathbb{R}. $$

Therefore, $f$ is strictly increasing on $\mathbb{R}$.

Hence, the correct option is:

$$ \boxed{\text{Option B}} $$

</details>

---

### Q9. (JEE MAIN 2026 · easy)

If the system of equations :

$$ \begin{aligned} & x+y+z=5 \\ & x+2 y+3 z=9 \\ & x+3 y+\lambda z=\mu \end{aligned} $$

has infinitely many solutions, then the value of $\lambda+\mu$ is :

A. 16
B. 18
C. 19
D. 21

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & D=\lambda-5 \\ & D_1=\lambda+\mu-18 \\ & D_2=4 \lambda-2 \mu+6 \\ & D_3=\mu-13 \\ & \text { Here } x=\frac{D_1}{D} ; y=\frac{D_2}{D} ; z=\frac{D_3}{D} \end{aligned} $$

For the system to have infinitely many solutions, the determinant of the coefficient matrix and all the corresponding determinants must be zero.

$$ \begin{aligned} & D=D_1=D_2=D_3=0 \end{aligned} $$

First, set $D=0$:

$$ \begin{aligned} & \lambda-5=0 \Rightarrow \lambda=5 \end{aligned} $$

Next, set $D_3=0$:

$$ \begin{aligned} & \mu-13=0 \Rightarrow \mu=13 \end{aligned} $$

Now check $D_1=0$ using $\lambda=5$ and $\mu=13$:

$$ \begin{aligned} & \lambda+\mu-18=5+13-18=0 \end{aligned} $$

Also check $D_2=0$:

$$ \begin{aligned} & 4\lambda-2\mu+6=4(5)-2(13)+6=20-26+6=0 \end{aligned} $$

So the values are consistent. Therefore,

$$ \begin{aligned} & \therefore \lambda+\mu=5+13=18 \end{aligned} $$

</details>

---

### Q10. (JEE MAIN 2026 · medium)

Let $A=\left[\begin{array}{ccc}1 & 2 & 7 \\ 4 & -2 & 8 \\ 3 & 8 & -7\end{array}\right]$ and $\operatorname{det}(A-\alpha I)=0$, where $\alpha$ is a real number. If the largest possible value of $\alpha$ is $p$, then the circle $(x-p)^2+(y-2 p)^2=320$, intersects the co-ordinate axes at

A. 1 point
B. 2 points
C. 3 points
D. 4 points

**Answer:** C

<details><summary>Solution</summary>

We need the largest real value of $\alpha$ such that

$$ \det(A-\alpha I)=0 $$

That means $\alpha$ is an eigenvalue of the matrix

$$ A=\begin{bmatrix} 1&2&7\\ 4&-2&8\\ 3&8&-7 \end{bmatrix}. $$

So first we find the eigenvalues of $A$.

Step 1: Form $A-\alpha I$

$$ A-\alpha I= \begin{bmatrix} 1-\alpha & 2 & 7\\ 4 & -2-\alpha & 8\\ 3 & 8 & -7-\alpha \end{bmatrix} $$

Now,

$$ \det(A-\alpha I)= \begin{vmatrix} 1-\alpha & 2 & 7\\ 4 & -2-\alpha & 8\\ 3 & 8 & -7-\alpha \end{vmatrix} =0 $$

Step 2: Expand the determinant

Expanding along the first row:

$$ \det(A-\alpha I) =(1-\alpha)\begin{vmatrix}-2-\alpha & 8\\ 8 & -7-\alpha\end{vmatrix} -2\begin{vmatrix}4 & 8\\ 3 & -7-\alpha\end{vmatrix} +7\begin{vmatrix}4 & -2-\alpha\\ 3 & 8\end{vmatrix} $$

Now calculate each minor:

$$ \begin{vmatrix}-2-\alpha & 8\\ 8 & -7-\alpha\end{vmatrix} =(-2-\alpha)(-7-\alpha)-64 $$

$$ =(\alpha+2)(\alpha+7)-64 =\alpha^2+9\alpha+14-64 =\alpha^2+9\alpha-50 $$

Next,

$$ \begin{vmatrix}4 & 8\\ 3 & -7-\alpha\end{vmatrix} =4(-7-\alpha)-24 =-28-4\alpha-24 =-52-4\alpha $$

And,

$$ \begin{vmatrix}4 & -2-\alpha\\ 3 & 8\end{vmatrix} =32-3(-2-\alpha) =32+6+3\alpha =38+3\alpha $$

So,

$$ \det(A-\alpha I) =(1-\alpha)(\alpha^2+9\alpha-50)-2(-52-4\alpha)+7(38+3\alpha) $$

Now simplify:

$$ (1-\alpha)(\alpha^2+9\alpha-50) =\alpha^2+9\alpha-50-\alpha^3-9\alpha^2+50\alpha $$

$$ =-\alpha^3-8\alpha^2+59\alpha-50 $$

Also,

$$ -2(-52-4\alpha)=104+8\alpha $$

and

$$ 7(38+3\alpha)=266+21\alpha $$

Therefore,

$$ \det(A-\alpha I) =-\alpha^3-8\alpha^2+59\alpha-50+104+8\alpha+266+21\alpha $$

$$ =-\alpha^3-8\alpha^2+88\alpha+320 $$

So the equation becomes

$$ -\alpha^3-8\alpha^2+88\alpha+320=0 $$

Multiplying by $-1$:

$$ \alpha^3+8\alpha^2-88\alpha-320=0 $$

Step 3: Factorise

Try integer roots. On putting $\alpha=8$:

$$ 8^3+8(8^2)-88(8)-320=512+512-704-320=0 $$

So $(\alpha-8)$ is a factor.

Divide:

$$ \alpha^3+8\alpha^2-88\alpha-320=(\alpha-8)(\alpha^2+16\alpha+40) $$

Now solve

$$ \alpha^2+16\alpha+40=0 $$

$$ \alpha=\frac{-16\pm\sqrt{256-160}}{2} =\frac{-16\pm\sqrt{96}}{2} =\frac{-16\pm 4\sqrt6}{2} =-8\pm 2\sqrt6 $$

Hence the eigenvalues are

$$ 8,\quad -8+2\sqrt6,\quad -8-2\sqrt6 $$

So the largest possible value is

$$ p=8 $$

Step 4: Put $p=8$ in the circle

Given circle:

$$ (x-p)^2+(y-2p)^2=320 $$

Substitute $p=8$:

$$ (x-8)^2+(y-16)^2=320 $$

Its centre is $(8,16)$ and radius is

$$ r=\sqrt{320}=8\sqrt5 $$

Step 5: Find intersections with the coordinate axes

On the $x$-axis

For points on the $x$-axis, $y=0$.

$$ (x-8)^2+(0-16)^2=320 $$

$$ (x-8)^2+256=320 $$

$$ (x-8)^2=64 $$

$$ x-8=\pm 8 $$

So,

$$ x=16 \quad \text{or} \quad x=0 $$

Thus the circle meets the $x$-axis at

$$ (16,0),\ (0,0) $$

On the $y$-axis

For points on the $y$-axis, $x=0$.

$$ (0-8)^2+(y-16)^2=320 $$

$$ 64+(y-16)^2=320 $$

$$ (y-16)^2=256 $$

$$ y-16=\pm 16 $$

So,

$$ y=32 \quad \text{or} \quad y=0 $$

Thus the circle meets the $y$-axis at

$$ (0,32),\ (0,0) $$

Step 6: Count distinct intersection points

The distinct points are

$$ (16,0),\ (0,0),\ (0,32) $$

So the circle intersects the coordinate axes at

$$ \boxed{3\text{ points}} $$

Hence, the correct option is:

$$ \boxed{\text{Option C}} $$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Let $\mathrm{S}=\left\{\mathrm{A}=\left[\begin{array}{ll}a & b \\ c & d\end{array}\right]: a, b, c, d \in\{0,1,2,3,4\}\right.$ and $\left.\mathrm{A}^2-4 \mathrm{~A}+3 \mathrm{I}=0\right\}$ be a set of $2 \times 2$ matrices. Then the number of matrices in S , for which the sum of the diagonal elements is equal to 4 , is :

A. 20
B. 17
C. 21
D. 19

**Answer:** D

<details><summary>Solution</summary>

Let

$$ A=\begin{bmatrix} a & b \\ c & d \end{bmatrix}, \qquad a,b,c,d \in \{0,1,2,3,4\} $$

and it satisfies

$$ A^2-4A+3I=0. $$

We have to count those matrices for which the sum of diagonal elements is

$$ a+d=4. $$

So we must find the number of matrices satisfying both:

- $A^2-4A+3I=0$

- $\operatorname{tr}(A)=a+d=4$

Step 1: Factor the matrix equation

We write

$$ A^2-4A+3I=(A-I)(A-3I)=0. $$

So the matrix $A$ satisfies the polynomial

$$ (x-1)(x-3)=0. $$

Hence the only possible eigenvalues are $1$ and $3$.

Now the trace is given to be $4$. Since trace is sum of eigenvalues, the eigenvalues must be

$$ 1 \text{ and } 3. $$

So every such matrix has distinct eigenvalues $1$ and $3$, hence it is diagonalizable.

Step 2: Use trace and determinant

For a $2\times 2$ matrix with eigenvalues $1$ and $3$,

- trace $=1+3=4$

- determinant $=1\cdot 3=3$

So we need all matrices with entries in $\{0,1,2,3,4\}$ such that

$$ a+d=4,\qquad ad-bc=3. $$

Let $d=4-a$. Then

$$ a(4-a)-bc=3 $$

that is,

$$ bc=a(4-a)-3. $$

Now check all possible values of $a\in\{0,1,2,3,4\}$.

Step 3: Case-wise counting

Case 1: $a=0$

Then $d=4$, and

$$ bc=0\cdot 4-3=-3 $$

not possible.

Case 2: $a=1$

Then $d=3$, and

$$ bc=1\cdot 3-3=0 $$

So we need ordered pairs $(b,c)$ with $b,c\in\{0,1,2,3,4\}$ and $bc=0$.

That means at least one of $b,c$ is $0$.

Number of such ordered pairs:

- $b=0$: $5$ choices for $c$

- $c=0$: $5$ choices for $b$

- but $(0,0)$ counted twice

So total

$$ 5+5-1=9 $$

matrices.

Case 3: $a=2$

Then $d=2$, and

$$ bc=2\cdot 2-3=1 $$

So

$$ bc=1. $$

Since $b,c\in\{0,1,2,3,4\}$, this is possible only for

$$ (b,c)=(1,1). $$

So total matrices in this case:

$$ 1 $$

Case 4: $a=3$

Then $d=1$, and

$$ bc=3\cdot 1-3=0 $$

Again, number of ordered pairs $(b,c)$ with $bc=0$ is

$$ 9. $$

Case 5: $a=4$

Then $d=0$, and

$$ bc=4\cdot 0-3=-3 $$

not possible.

Step 4: Total count

Total number of matrices is

$$ 9+1+9=19. $$

Hence the required number of matrices is

$$ \boxed{19} $$

So, the correct option is:

$$ \boxed{\text{Option D}} $$

</details>

---

### Q12. (JEE MAIN 2026 · medium)

Let $A=\left[\begin{array}{ccc}1 & 1 & 2 \\ -2 & 0 & 1 \\ 1 & 3 & 5\end{array}\right]$. Then the sum of all elements of the matrix $\operatorname{adj}\left(\operatorname{adj}\left(2(\operatorname{adj} \mathrm{~A})^{-1}\right)\right)$ is equal to:

A. 3
B. 4
C. -4
D. -3

**Answer:** D

<details><summary>Solution</summary>

Given

$$ A=\begin{bmatrix} 1 & 1 & 2\\ -2 & 0 & 1\\ 1 & 3 & 5 \end{bmatrix} $$

We have to find the sum of all elements of

$$ \operatorname{adj}\left(\operatorname{adj}\left(2(\operatorname{adj}A)^{-1}\right)\right) $$

$$ \det A= 1\begin{vmatrix} 0 & 1\\ 3 & 5 \end{vmatrix} -1\begin{vmatrix} -2 & 1\\ 1 & 5 \end{vmatrix} +2\begin{vmatrix} -2 & 0\\ 1 & 3 \end{vmatrix} $$

$$ =1(0\cdot 5-1\cdot 3)-1((-2)\cdot 5-1\cdot 1)+2((-2)\cdot 3-0\cdot 1) $$

$$ =-3-(-11)+2(-6) $$

$$ =-3+11-12=-4 $$

So,

$$ \det A=-4 $$

For an $n\times n$ matrix,

$$ \det(\operatorname{adj}A)=(\det A)^{n-1} $$

Since $A$ is $3\times 3$,

$$ \det(\operatorname{adj}A)=(\det A)^2=(-4)^2=16 $$

Now let

$$ B=2(\operatorname{adj}A)^{-1} $$

We need $\operatorname{adj}(\operatorname{adj}B)$.

For a $3\times 3$ matrix, the property is:

$$ \operatorname{adj}(\operatorname{adj}B)=(\det B)\,B $$

Since

$$ B=2(\operatorname{adj}A)^{-1} $$

and for a $3\times 3$ matrix,

$$ \det(2M)=2^3\det(M)=8\det(M) $$

therefore,

$$ \det B=8\det\left((\operatorname{adj}A)^{-1}\right) $$

Also,

$$ \det\left((\operatorname{adj}A)^{-1}\right)=\frac{1}{\det(\operatorname{adj}A)}=\frac{1}{16} $$

Hence,

$$ \det B=8\cdot \frac{1}{16}=\frac{1}{2} $$

So,

$$ \operatorname{adj}(\operatorname{adj}B)=(\det B)B=\frac12\,B $$

But

$$ B=2(\operatorname{adj}A)^{-1} $$

Thus,

$$ \operatorname{adj}(\operatorname{adj}B)=\frac12 \cdot 2(\operatorname{adj}A)^{-1}=(\operatorname{adj}A)^{-1} $$

So the required matrix is simply

$$ (\operatorname{adj}A)^{-1} $$

We know,

$$ \operatorname{adj}A=(\det A)A^{-1} $$

Hence,

$$ (\operatorname{adj}A)^{-1}=\frac{1}{\det A}A $$

Since $\det A=-4$,

$$ (\operatorname{adj}A)^{-1}=\frac{1}{-4}A=-\frac14 A $$

Therefore the required matrix is

$$ -\frac14 A $$

First find the sum of elements of $A$:

$$ 1+1+2-2+0+1+1+3+5=12 $$

Therefore sum of elements of $-\frac14 A$ is

$$ -\frac14 \cdot 12=-3 $$

Final Answer

$$ \boxed{-3} $$

So, the correct option is **D**.

</details>

---

### Q13. (JEE MAIN 2026 · medium)

If the system of equations

 $x + 5y + 6z = 4$

 $2x + 3y + 4z = 7$

 $x + 6y + az = b$

 has infinitely many solutions, then the point $(a, b)$ lies on the line

A. $y - x = 3$
B. $x - y = 3$
C. $x + y = 11$
D. $x + y = 12$

**Answer:** B

<details><summary>Solution</summary>

The given system of equations is:

$$x + 5y + 6z = 4$$

$$2x + 3y + 4z = 7$$

$$x + 6y + az = b$$

**Find the determinant of the coefficient matrix ($\Delta$)**

The coefficient matrix is formed by the coefficients of $x$, $y$, and $z$.

$$ \Delta = \begin{vmatrix} 1 & 5 & 6 \\ 2 & 3 & 4 \\ 1 & 6 & a \end{vmatrix} $$

Let us expand this determinant along the first row:

$$ \Delta = 1(3 \cdot a - 6 \cdot 4) - 5(2 \cdot a - 1 \cdot 4) + 6(2 \cdot 6 - 1 \cdot 3) $$

$$ \Delta = 1(3a - 24) - 5(2a - 4) + 6(12 - 3) $$

$$ \Delta = 3a - 24 - 10a + 20 + 6(9) $$

$$ \Delta = -7a - 4 + 54 $$

$$ \Delta = -7a + 50 $$

For the system to have infinitely many solutions, we equate $\Delta$ to $0$:

$$ -7a + 50 = 0 \implies 7a = 50 \implies a = \frac{50}{7} $$

**Find the determinant $\Delta_z$**

To find $\Delta_z$, we replace the $z$-column (third column) with the constant terms from the right-hand side of the equations. 

$$ \Delta_z = \begin{vmatrix} 1 & 5 & 4 \\ 2 & 3 & 7 \\ 1 & 6 & b \end{vmatrix} $$

We again expand along the first row:

$$ \Delta_z = 1(3 \cdot b - 6 \cdot 7) - 5(2 \cdot b - 1 \cdot 7) + 4(2 \cdot 6 - 1 \cdot 3) $$

$$ \Delta_z = 1(3b - 42) - 5(2b - 7) + 4(12 - 3) $$

$$ \Delta_z = 3b - 42 - 10b + 35 + 4(9) $$

$$ \Delta_z = -7b - 7 + 36 $$

$$ \Delta_z = -7b + 29 $$

Equating $\Delta_z$ to zero for infinitely many solutions, we get:

$$ -7b + 29 = 0 \implies 7b = 29 \implies b = \frac{29}{7} $$

**Check the options for the point $(a, b)$**

We have obtained the point coordinates as $(a, b) = \left( \frac{50}{7}, \frac{29}{7} \right)$.

Let us evaluate the difference $a - b$ to find out which linear profile equation matches our outcome:

$$ a - b = \frac{50}{7} - \frac{29}{7} $$

$$ a - b = \frac{50 - 29}{7} $$

$$ a - b = \frac{21}{7} = 3 $$

Writing this relation in terms of $x$ and $y$ (where $x = a$ and $y = b$), it perfectly satisfies the line equation:

$$ x - y = 3 $$

Thus, the point $(a, b)$ lies on the line given in Option B.

</details>

---

### Q14. (JEE MAIN 2026 · medium)

Let $\alpha, \beta \in \mathbb{R}$ be such that the system of linear equations

$ \begin{aligned} x + 2y + z &= 5 \\ 2x + y + \alpha z &= 5 \\ 8x + 4y + \beta z &= 18 \end{aligned} $

has no solution. Then $\frac{\beta}{\alpha}$ is equal to :

A. -4
B. 4
C. 8
D. -8

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & x+2 y+z=5 \\ & 2 x+y+\alpha z=5 \\ & 8 x+4 y+\beta z=18 \end{aligned} $$

For a system of three linear equations to have **no solution**, it is necessary that the coefficient matrix be **singular**, i.e. its determinant is zero: $\,\Delta=0$.

$$ \begin{aligned} & \Delta=\left|\begin{array}{lll} 1 & 2 & 1 \\ 2 & 1 & \alpha \\ 8 & 4 & \beta \end{array}\right|=0 \\ & \Delta=1(\beta-4 \alpha)-2(2 \beta-8 \alpha)+1(0)=0 \\ & =\beta-4 \alpha-4 \beta+16 \alpha=0 \\ & \Rightarrow 4 \alpha=\beta \end{aligned} $$

Now substitute $\beta=4\alpha$ in the third equation. Then the left side of the third equation becomes $8x+4y+4\alpha z$, which is exactly $4$ times the left side of the second equation $2x+y+\alpha z$.

But the constants do not match: $4\times 5=20$, whereas the third equation has $18$. So we get $4\times(2x+y+\alpha z)=20$ but $8x+4y+4\alpha z=18$, which is a contradiction. Hence, the system is inconsistent and has **no solution**.

Therefore, $\dfrac{\beta}{\alpha}=\dfrac{4\alpha}{\alpha}=4$.

</details>

---

### Q15. (JEE MAIN 2026 · medium)

Let $A = \begin{bmatrix} 1 & 2 \\ 1 & \alpha \end{bmatrix}$ and $B = \begin{bmatrix} 3 & 3 \\ \beta & 2 \end{bmatrix}$. If $A^2 - 4A + I = O$ and $B^2 - 5B - 6I = O$, then among the two statements:

**(S1) :** $[(B-A)(B+A)]^T = \begin{bmatrix} 13 & 15 \\ 7 & 10 \end{bmatrix}$

and

**(S2) :** $\det(\mathrm{adj}(A+B)) = -5$

A. only (S1) is correct
B. only (S2) is correct
C. both (S1) and (S2) are correct
D. both (S1) and (S2) are wrong

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & \mathrm{A}=\left[\begin{array}{ll} 1 & 2 \\ 1 & \alpha \end{array}\right] \\ & \mathrm{A}^2-4 \mathrm{~A}+\mathrm{I}=0 \end{aligned} $$

trace of matrix

$$ \begin{aligned} & \alpha+1=4 \\ & \alpha=3 \\ & \mathrm{~B}=\left[\begin{array}{ll} 3 & 3 \\ \beta & 2 \end{array}\right] \\ & \mathrm{B}^2-5 \mathrm{~B}-6 \mathrm{I}=0 \end{aligned} $$

$\begin{aligned} & \operatorname{det} .(B)=6-3 \beta=-6 \\ & 3 \beta=12 \\ & \beta=4 \\ & B-A=\left[\begin{array}{cc}2 & 1 \\ 3 & -1\end{array}\right] ; B+A=\left[\begin{array}{ll}4 & 5 \\ 5 & 5\end{array}\right] \\ & (B-A)(B+A)=\left[\begin{array}{cc}13 & 15 \\ 7 & 10\end{array}\right] \\ & \operatorname{adj}(A)=\left[\begin{array}{cc}3 & -2 \\ -1 & 1\end{array}\right], \operatorname{adjB}=\left[\begin{array}{cc}2 & -3 \\ -4 & 3\end{array}\right] \\ & \operatorname{adj}(A+B)=\left[\begin{array}{cc}5 & -5 \\ -5 & 4\end{array}\right]\end{aligned}$

</details>

---

### Q16. (JEE MAIN 2026 · medium)

Let $A, B$ and $C$ be three $2 \times 2$ matrices with real entries such that $B=(I+A)^{-1}$ and $\mathrm{A}+\mathrm{C}=\mathrm{I}$. 

If $\mathrm{BC}=\left[\begin{array}{cc}1 & -5 \\ -1 & 2\end{array}\right]$ and $\mathrm{CB}\left[\begin{array}{l}x_1 \\ x_2\end{array}\right]=\left[\begin{array}{l}12 \\ -6\end{array}\right]$, then $x_1+x_2$ is

A. 4
B. 2
C. 0
D. -2

**Answer:** C

<details><summary>Solution</summary>

We are given:

- $B=(I+A)^{-1} \Longrightarrow B^{-1}=I+A$

- $A+C=I \Longrightarrow A=I-C$

Substitute $A$ into the first equation:

$$ B^{-1}=I+(I-C) $$

$$ B^{-1}=2 I-C........\text { (1) } $$

pre-multiply $B: B \cdot B^{-1}=B(2 I-C) I=2 B-B C \Longrightarrow B C=2 B-I$ ........ (2)

post multiply in eqn (1): $B^{-1} B=(2 I-C) \cdot B I=2 B-C B \Longrightarrow C B=2 B-I$ .......(3)

from (2) & (3), $B C=C B$

- Set up the System of Equations Since $B C=C B$, we use the given matrix for $B C$ :

$$ C B=\left[\begin{array}{cc} 1 & -5 \\ -1 & 2 \end{array}\right] $$

Now, substitute this into the vector equation :

$$ \left[\begin{array}{cc} 1 & -5 \\ -1 & 2 \end{array}\right]\left[\begin{array}{l} x_1 \\ x_2 \end{array}\right]=\left[\begin{array}{c} 12 \\ -6 \end{array}\right] $$

This results in two linear equations :

- $x_1-5 x_2=12$

- $-x_1+2 x_2=-6$

- Solve for $x_1$ and $x_2$ 

Adding the two equations :

$$ \left(x_1-x_1\right)+\left(-5 x_2+2 x_2\right)=12-6 $$

$$\Rightarrow $$ $x_2=-2$

Substitute $x_2=-2$ into the second equation :

$$ \begin{gathered} -x_1+2(-2)=-6 \\ -x_1-4=-6 \Longrightarrow-x_1=-2 \Longrightarrow \mathbf{x}_1=\mathbf{2} \end{gathered} $$

Final result $x_1+x_2=2+(-2)=\mathbf{0}$

</details>

---

### Q17. (JEE MAIN 2026 · medium)

Let $P=\left[p_{i j}\right]$ and $Q=\left[q_{i j}\right]$ be two square matrices of order 3 such that $q_{\mathrm{ij}}=2^{(\mathrm{i}+\mathrm{j}-1)} \mathrm{p}_{\mathrm{ij}}$ and $\operatorname{det}(\mathrm{Q})=2^{10}$. Then the value of $\operatorname{det}(\operatorname{adj}(\operatorname{adj} \mathrm{P}))$ is:

A. 81
B. 16
C. 124
D. 32

**Answer:** B

<details><summary>Solution</summary>

Given two $3 \times 3$ matrices $P=\left[p_{i j}\right], Q=\left[q_{i j}\right]$ are given

$$ q_{i j}=2^{(i+j-1)} p_{i j}, \operatorname{det}(Q)=2^{10} . $$

To calculate $\operatorname{det}(\operatorname{adj}(\operatorname{adj} P))$

We know $\operatorname{det}(\operatorname{adj}(\operatorname{adj} P))=(\operatorname{det}(P))^{(n-1)^2}$

where $n$ is order of matrix which is 3

so, $\operatorname{det}(\operatorname{adj}(\operatorname{adj} P))=(\operatorname{det}(P))^4-(1)$

Let P matrix

$P=\left[\begin{array}{lll}p_{11} & p_{12} & p_{13} \\ p_{21} & p_{22} & p_{23} \\ p_{31} & p_{32} & p_{33}\end{array}\right]$

and $Q=\left[\begin{array}{lll}q_{11} & q_{12} & q_{13} \\ q_{21} & q_{22} & q_{23} \\ q_{31} & q_{32} & q_{33}\end{array}\right]$

use $q_{i j}=2^{i+j-1} p_{i j}$ to find Q matrix

$$ \text { e.g. } q_{11}=2^{1+1-1} p_{11}=2 p_{11}, q_{23}=2^{2+3-1} p_{23}=2^4 p_{23} $$

$$ Q=\left[\begin{array}{ccc} 2 p_{11} & 2^2 p_{12} & 2^3 p_{13} \\ 2^2 p_{21} & 2^3 p_{22} & 2^4 p_{23} \\ 2^3 p_{31} & 2^4 p_{32} & 2^5 p_{33} \end{array}\right] $$

$\begin{aligned} & Q=\left[\begin{array}{ccc}2 p_{11} & 2^2 p_{12} & 2^3 p_{13} \\ 2^2 p_{21} & 2^3 p_{22} & 2^4 p_{23} \\ 2^3 p_{31} & 2^4 p_{32} & 2^5 p_{33}\end{array}\right] \\ & \operatorname{det}(Q)=\left|\begin{array}{ccc}2 p_{11} & 2^2 p_{12} & 2^3 p_{13} \\ 2^2 p_{21} & 2^3 p_{22} & 2^4 p_{23} \\ 2^3 p_{31} & 2^4 p_{32} & 2^5 p_{33}\end{array}\right|=2^{10}\end{aligned}$

taking common 2 from $R_1, 2^2$ from $R_2 \& 2^3$ from $R_3$

$$ \operatorname{det}(Q)=2 \cdot 2^2 \cdot 2^3\left|\begin{array}{lll} p_{11} & 2 p_{12} & 2^2 p_{13} \\ p_{21} & 2 p_{22} & 2^2 p_{23} \\ p_{31} & 2 p_{32} & 2^2 p_{33} \end{array}\right|=2^{10} $$

taking common 2 from $C_2$ and $2^2$ from $C_3$

$$ 2 \cdot 2^2 \cdot 2^3 \cdot 2 \cdot 2^2\left|\begin{array}{lll} p_{11} & p_{12} & p_{13} \\ p_{21} & p_{22} & p_{23} \\ p_{31} & p_{32} & p_{33} \end{array}\right|=2^{10} $$

$\begin{aligned} & \Rightarrow 2^9 \cdot \operatorname{det}(P)=2^{10} \\ & \Rightarrow \operatorname{det}(P)=2 \\ & \text { from }(1) \operatorname{det}(\operatorname{adj}(\operatorname{adj} P))=(\operatorname{det}(P))^4=2^4=16\end{aligned}$

</details>

---

### Q18. (JEE MAIN 2026 · medium)

Let $f(x)=\int \frac{7 x^{10}+9 x^8}{\left(1+x^2+2 x^9\right)^2} d x, x>0, \lim\limits_{x \rightarrow 0} f(x)=0$ and $f(1)=\frac{1}{4}$.

If $\mathrm{A}=\left[\begin{array}{ccc}0 & 0 & 1 \\ \frac{1}{4} & f^{\prime}(1) & 1 \\ \alpha^2 & 4 & 1\end{array}\right]$ and $\mathrm{B}=\operatorname{adj}(\operatorname{adj} \mathrm{A})$ be such that $|\mathrm{B}|=81$, then $\alpha^2$ is equal to

A. 2
B. 4
C. 3
D. 1

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & \mathrm{f}(\mathrm{x})=\int \frac{7 x^{10}+9 x^8}{\left(1+x^2+2 x^9\right)^2} d x \\ & =\int \frac{7 x^{10}+9 x^8}{x^{18}\left(\frac{1}{x^9}+\frac{1}{x^7}+2\right)^2}=\int \frac{\frac{7}{x^8}+\frac{9}{x^{10}}}{\left(\frac{1}{x^9}+\frac{1}{x^7}+2\right)^2} \end{aligned} $$

substitute $\frac{1}{x^9}+\frac{1}{x^7}+2=t$

$$ \begin{aligned} & \left(\frac{-9}{x^{10}}-\frac{7}{x^8}\right) d x=d t \Rightarrow\left(\frac{7}{x^8}+\frac{9}{x^{10}}\right) d x=-d t \\ & f(t)=-\int \frac{d t}{t^2}=\frac{1}{t}+C \end{aligned} $$

put value of t

$$ \begin{aligned} &\begin{aligned} & f(x)=\frac{1}{\frac{1}{x^9}+\frac{1}{x^7}+2}+C \\ & f(x)=\frac{x^9}{2 x^9+x^2+1}+C \end{aligned}\\ &\text { It is given that } \lim _{x \rightarrow 0} f(x)=0\\ &\begin{aligned} & \lim _{x \rightarrow 0} \frac{x^9}{2 x^9+x^2+1}+C=0 \\ & 0+C=0 \Rightarrow C=0 \\ & \text { so } f(x)=\frac{x^9}{2 x^9+x^2+1} \\ & f^{\prime}(x)=\frac{9 x^8\left(2 x^9+x^2+1\right)-x^9\left(18 x^8+2 x\right)}{\left(2 x^9+x^2+1\right)^2} \\ & f^{\prime}(1)=\frac{9(1)^8\left(2(1)^9+(1)^2+1\right)-(1)^9\left(18(1)^8+2(1)\right)}{\left(2(1)^9+(1)^2+1\right)^2} \\ & =\frac{9 \times 4-20}{16}=\frac{16}{16}=1 \end{aligned} \end{aligned} $$

It is given that $\mathrm{A}=\left[\begin{array}{ccc}0 & 0 & 1 \\ \frac{1}{4} & f^{\prime}(1) & 1 \\ \alpha^2 & 4 & 1\end{array}\right]$

$$ \begin{aligned} & \text { substitute } f^{\prime}(1)=1 \Rightarrow A=\left[\begin{array}{ccc} 0 & 0 & 1 \\ \frac{1}{4} & 1 & 1 \\ \alpha^2 & 4 & 1 \end{array}\right] \\ & |A|=1\left(4 \times \frac{1}{4}-\alpha^2\right)=1-\alpha^2 \end{aligned} $$

It is given that $\mathrm{B}=\operatorname{adj}(\operatorname{adj} \mathrm{A}) \&|B|=81$

$|B|=|A|^{(n-1)^2}, \mathrm{n}=3$ as A is $3 \times 3$ matrix

$$ \begin{aligned} & |B|=|A|^{(3-1)^2}=81 \\ & |A|^4=81=3^4 \\ & |A|= \pm 3 \end{aligned} $$

$1-\alpha^2= \pm 3\left\{|A|=1-\alpha^2\right\}$

$$ 1-\alpha^2=-3 \text { or } 1-\alpha^2=3 $$

$\alpha^2=4$ or $\alpha^2=-2$ not possible

so value of $\alpha^2$ is 4

</details>

---

### Q19. (JEE MAIN 2026 · medium)

The system of linear equations

$$ \begin{aligned} & x+y+z=6 \\ & 2 x+5 y+a z=36 \\ & x+2 y+3 z=b \end{aligned} $$

has :

A. unique solution for $a=8$ and $b=16$
B. infinitely many solutions for $a=8$ and $b=14$
C. infinitely many solutions for $a=8$ and $b=16$
D. unique solution for $a=8$ and $b=14$

**Answer:** B

<details><summary>Solution</summary>

For the system to have infinitely many solutions, the determinant of the coefficient matrix ( $\Delta$ ) must be zero.

$$ \begin{aligned} & \Delta=\left|\begin{array}{lll} 1 & 1 & 1 \\ 2 & 5 & a \\ 1 & 2 & 3 \end{array}\right|=0 \\ & 1(15-2 a)-1(6-a)+1(4-5)=0 \\ & 15-2 a-6+a-1=0 \\ & 8-a=0 \Rightarrow a=8 \end{aligned} $$

Now, for infinitely many solutions, $\Delta_x=\Delta_y=\Delta_z=0$.

Check $\Delta_x$ :

$$ \begin{aligned} & \Delta_x=\left|\begin{array}{ccc} 6 & 1 & 1 \\ 36 & 5 & 8 \\ b & 2 & 3 \end{array}\right|=0 \\ & 6(15-16)-1(108-8 b)+1(72-5 b)=0 \\ & 6(-1)-108+8 b+72-5 b=0 \\ & -6-108+72+3 b=0 \\ & -42+3 b=0 \Rightarrow 3 b=42 \Rightarrow b=14 \\ & \Delta_y=\left|\begin{array}{ccc} 1 & 6 & 1 \\ 2 & 36 & 8 \\ 1 & 14 & 3 \end{array}\right|=1(108-112)-6(6-8)+1(28-36)=-4+12-8=0 \\ & \Delta_z=\left|\begin{array}{ccc} 1 & 1 & 6 \\ 2 & 5 & 36 \\ 1 & 2 & 14 \end{array}\right|=1(70-72)-1(28-36)+6(4-5)=-2+8-6=0 \end{aligned} $$

If $a=8$ and $b \neq 14$, the system has no solution.

If $a=8$ and $b=14$, the system has infinitely many solutions.

If $a \neq 8$, the system has a unique solution regardless of $b$.

</details>

---

### Q20. (JEE MAIN 2026 · medium)

Among the statements :

I: If $\left|\begin{array}{ccc}1 & \cos \alpha & \cos \beta \\ \cos \alpha & 1 & \cos \gamma \\ \cos \beta & \cos \gamma & 1\end{array}\right|=\left|\begin{array}{ccc}0 & \cos \alpha & \cos \beta \\ \cos \alpha & 0 & \cos \gamma \\ \cos \beta & \cos \gamma & 0\end{array}\right|$, then $\cos ^2 \alpha+\cos ^2 \beta+\cos ^2 \gamma=\frac{3}{2}$, and

II: If $\left|\begin{array}{ccc}x^2+x & x+1 & x-2 \\ 2 x^2+3 x-1 & 3 x & 3 x-3 \\ x^2+2 x+3 & 2 x-1 & 2 x-1\end{array}\right|=\mathrm{p} x+\mathrm{q}$, then $\mathrm{p}^2=196 \mathrm{q}^2$,

A. both are true
B. both are false
C. only I is true
D. only II is true

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & \left|\begin{array}{ccc} 1 & \cos \alpha & \cos \beta \\ \cos \alpha & 1 & \cos \gamma \\ \cos \beta & \cos \gamma & 1 \end{array}\right|=1\left(\begin{array}{c} \left.1-\cos ^2 \gamma\right)-\cos \alpha(\cos \alpha-\cos \beta \cos \gamma)  +\cos \beta(\cos \alpha \cos \gamma-\cos \beta) \end{array}\right. \\ & =1-\cos ^2 \gamma-\cos ^2 \alpha-\cos ^2 \beta+2 \cos \beta+2+\cos \alpha \cos \beta \cos \gamma \\ & \left|\begin{array}{ccc} 0 & \cos \alpha & \cos \beta \\ \cos \alpha & 0 & \cos \gamma \\ \cos \beta & \cos \gamma & 0 \end{array}\right|=-\cos \alpha(-\cos \beta \cos \gamma)+\cos \beta(\cos \alpha \cos \gamma)  =2 \cos \alpha \cos \beta-\cos \gamma \\ & \Rightarrow \cos ^2 \alpha+\cos ^2 \beta+\cos ^2 \gamma=1 \end{aligned} $$

$$ \begin{aligned} &\begin{aligned} & \because q=\left|\begin{array}{ccc} 0 & 1 & -2 \\ -1 & 0 & -3 \\ 3 & -1 & -1 \end{array}\right|=-10-2=-12 \\ & \text { And }-p+q=\left|\begin{array}{ccc} 0 & 0 & -3 \\ -2 & -3 & -6 \\ 2 & -3 & -3 \end{array}\right|=-36 \\ & \Rightarrow p=q+36=24 \\ & \Rightarrow p^2 \neq 196 q^2 \end{aligned}\\ &\text { Option (4) is correct. } \end{aligned} $$

</details>

---

### Q21. (JEE MAIN 2026 · medium)

Let n be the number obtained on rolling a fair die. If the probability that the system

$$ \begin{aligned} & x-\mathrm{n} y+z=6 \\ & x+(\mathrm{n}-2) y+(\mathrm{n}+1) z=8 \\ & \quad(\mathrm{n}-1) y+z=1 \end{aligned} $$

has a unique solution is $\frac{k}{6}$, then the sum of $k$ and all possible values of $n$ is :

A. 22
B. 20
C. 24
D. 21

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & x-n y+z=6 \\ & x-(n-2) y+(n+1) z=8 \\ & (n-1) y+z=1 \end{aligned} $$

$$ \left|\begin{array}{ccc} 1 & -n & 1 \\ 1 & (n-2) & n+1 \\ 0 & n-1 & 1 \end{array}\right|=0 \Rightarrow n=1,2 \text { or } n=-1 \text { (rejected) } $$

For unique solution $\mathrm{n}=3,4,5,6$

Now P (Probability when system of equations has unique solution) $=\frac{4}{6}$

So $\mathrm{k}=4$

Now required sum $=4+(3+4+5+6)=22$

</details>

---

### Q22. (JEE MAIN 2026 · medium)

If $X=\left[\begin{array}{l}x \\ y \\ z\end{array}\right]$ is a solution of the system of equations $A X=B$, where $\operatorname{adj} A=\left[\begin{array}{ccc}4 & 2 & 2 \\ -5 & 0 & 5 \\ 1 & -2 & 3\end{array}\right]$ and $\mathrm{B}=\left[\begin{array}{l}4 \\ 0 \\ 2\end{array}\right]$, then $|x+y+z|$ is equal to :

A. 3
B. 2
C. $\frac{3}{2}$
D. 1

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} X & =A^{-1} B=\left(\frac{\operatorname{adj} A}{|A|}\right) B= \pm \frac{1}{10}\left(\begin{array}{ccc} 4 & 2 & 2 \\ -5 & 0 & 5 \\ 1 & -2 & 3 \end{array}\right)\left(\begin{array}{l} 4 \\ 0 \\ 2 \end{array}\right)= \pm \frac{1}{10}\left(\begin{array}{l} 20 \\ -10 \\ 10 \end{array}\right)= \pm\left(\begin{array}{l} 2 \\ -1 \\ 1 \end{array}\right) \\ & \therefore|x+y+z|=2 \end{aligned} $$

</details>

---

### Q23. (JEE MAIN 2026 · medium)

If $\mathrm{A}=\left[\begin{array}{ll}2 & 3 \\ 3 & 5\end{array}\right]$, then the determinant of the matrix $\left(\mathrm{A}^{2025}-3 \mathrm{~A}^{2024}+\mathrm{A}^{2023}\right)$ is

A. 12
B. 24
C. 28
D. 16

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} &A=\left(\begin{array}{ll} 2 & 3 \\ 3 & 5 \end{array}\right),|A|=1\\ &\left|A^{2025}-3 A^{2024}+A^{2023}\right|=\left|A^{2023}\right|\left|A^2-3 A+I\right|=16 \end{aligned} $$

</details>

---

### Q24. (JEE MAIN 2026 · medium)

If the system of equations

 $ 3x + y + 4z = 3 $ 

 $ 2x + \alpha y - z = -3 $ 

 $ x + 2y + z = 4 $ 

has no solution, then the value of $ \alpha $ is equal to:

A. 13
B. 4
C. 19
D. 23

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} & \Delta=\left|\begin{array}{ccc} 3 & 1 & 4 \\ 2 & \alpha & -1 \\ 1 & 2 & 1 \end{array}\right| \\ & \operatorname{det}(\Delta)=0 \\ & \alpha=19 \end{aligned} $$

</details>

---

### Q25. (JEE MAIN 2026 · medium)

For the matrices $A = \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix}$ and $B = \begin{bmatrix} -29 & 49 \\ -13 & 18 \end{bmatrix}$, if $(A^{15} + B) \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$, then among the following which one is **true**?

A. $x = 16$, $y = 3$
B. $x = 5$, $y = 7$
C. $x = 11$, $y = 2$
D. $x = 18$, $y = 11$

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} &A=\left[\begin{array}{ll} 3 & -4 \\ 1 & -1 \end{array}\right], B=\left[\begin{array}{ll} 23 & 49 \\ 45 & 21 \end{array}\right]\\ &\text { Characteristic equation of A, }\\ &\begin{aligned} & (3-\lambda)(-1-\lambda)+4=0 \\ & (\lambda-3)(\lambda+1)+4=\lambda^2-2 \lambda+=0 \\ & \Rightarrow A^2-2 A+I=0 \\ & A^2=2 A-I, A^3=2 A^2-A=2(2 A-I)-A=3 A-2 I \\ & A^4=4 A^2+I-4 A=4(2 A-I)-4 A+I \\ & =4(2 A-I)-3 A=5 A-4 I \\ & \left(A^5\right)^3=(5 A-4 I)^3 \\ & =125 A^3-3 \times 25 A^2(4)+3(5 A)\left(4^2\right)-64 I \\ & =125(3 A-2 I)-300(2 A-I)+240 A-64 I \\ & =A(375-600+240)+I(-250+300-64) \\ & =15 A-14 I \\ & \Rightarrow A^{15}+B=15 A-14 I+B \\ & =\left[\begin{array}{ll} 2 & -11 \\ 1 & -11 \end{array}\right] \quad\left(A^{15}+B\right)\left[\begin{array}{l} x \\ y \end{array}\right]=\left[\begin{array}{l} 0 \\ 0 \end{array}\right] \Rightarrow 2 x=11 y \end{aligned} \end{aligned} $$

</details>

---

### Q26. (JEE MAIN 2026 · medium)

Let $A=\left[\begin{array}{ccc}-1 & 1 & -1 \\ 1 & 0 & 1 \\ 0 & 0 & 1\end{array}\right]$ satisfy

$\mathrm{A}^2+\alpha(\operatorname{adj}(\operatorname{adj}(\mathrm{A})))+\beta(\operatorname{adj}(\mathrm{A})(\operatorname{adj}(\operatorname{adj}(\mathrm{A}))))=\left[\begin{array}{ccc}2 & -2 & 2 \\ -2 & 0 & -1 \\ 0 & 0 & -1\end{array}\right]$ for some $\alpha, \beta \in \mathbb{R}$.

Then $(\alpha-\beta)^2$ is equal to $\_\_\_\_$


**Answer:** 4

<details><summary>Solution</summary>

We need to find $\alpha$ and $\beta$ from

$$ A^2+\alpha\big(\operatorname{adj}(\operatorname{adj}(A))\big)+\beta\big(\operatorname{adj}(A)\operatorname{adj}(\operatorname{adj}(A))\big) = \begin{bmatrix} 2 & -2 & 2\\ -2 & 0 & -1\\ 0 & 0 & -1 \end{bmatrix}. $$

Let us solve step by step.

1. Given matrix

$$ A= \begin{bmatrix} -1 & 1 & -1\\ 1 & 0 & 1\\ 0 & 0 & 1 \end{bmatrix} $$

2. Find $\det(A)$

Since the third row is $(0,0,1)$, expand along the third row:

$$ \det(A)=1\cdot \begin{vmatrix} -1 & 1\\ 1 & 0 \end{vmatrix} = (-1)(0)-(1)(1)=-1. $$

So,

$$ \det(A)=-1 \neq 0. $$

Hence $A$ is invertible.

3. Use NCERT property of adjoint of adjoint

For an $n\times n$ invertible matrix,

$$ \operatorname{adj}(\operatorname{adj}(A))=(\det A)^{\,n-2}A. $$

Here $n=3$, so

$$ \operatorname{adj}(\operatorname{adj}(A))=(\det A)^1 A = (-1)A = -A. $$

Thus,

$$ \operatorname{adj}(\operatorname{adj}(A))=-A. $$

Also, for any invertible matrix,

$$ A\operatorname{adj}(A)=\det(A)I. $$

So,

$$ A\operatorname{adj}(A)=-I. $$

Multiplying both sides by $A^{-1}$ is not necessary; instead use

$\operatorname{adj}(A)=\det(A)A^{-1}=-A^{-1}$ if needed.

Now,

$$ \operatorname{adj}(A)\operatorname{adj}(\operatorname{adj}(A)) =\operatorname{adj}(A)(-A) =-(\operatorname{adj}(A)A). $$

And since

$$ \operatorname{adj}(A)A=\det(A)I=-I, $$

we get

$$ \operatorname{adj}(A)\operatorname{adj}(\operatorname{adj}(A)) =-(-I)=I. $$

So the given equation becomes

$$ A^2+\alpha(-A)+\beta I= \begin{bmatrix} 2 & -2 & 2\\ -2 & 0 & -1\\ 0 & 0 & -1 \end{bmatrix}. $$

That is,

$$ A^2-\alpha A+\beta I= \begin{bmatrix} 2 & -2 & 2\\ -2 & 0 & -1\\ 0 & 0 & -1 \end{bmatrix}. $$

4. Compute $A^2$

$$ A= \begin{bmatrix} -1 & 1 & -1\\ 1 & 0 & 1\\ 0 & 0 & 1 \end{bmatrix} $$

Now multiply $A$ by itself:

$$ A^2= \begin{bmatrix} -1 & 1 & -1\\ 1 & 0 & 1\\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} -1 & 1 & -1\\ 1 & 0 & 1\\ 0 & 0 & 1 \end{bmatrix}. $$

Entrywise calculation:

- First row:

$$   (1,1): (-1)(-1)+(1)(1)+(-1)(0)=2   $$

$$   (1,2): (-1)(1)+(1)(0)+(-1)(0)=-1   $$

$$   (1,3): (-1)(-1)+(1)(1)+(-1)(1)=1   $$

- Second row:

$$   (2,1): (1)(-1)+(0)(1)+(1)(0)=-1   $$

$$   (2,2): (1)(1)+(0)(0)+(1)(0)=1   $$

$$   (2,3): (1)(-1)+(0)(1)+(1)(1)=0   $$

- Third row:

$$   (3,1)=0,\quad (3,2)=0,\quad (3,3)=1   $$

Hence

$$ A^2= \begin{bmatrix} 2 & -1 & 1\\ -1 & 1 & 0\\ 0 & 0 & 1 \end{bmatrix}. $$

5. Form $A^2-\alpha A+\beta I$

First,

$$ -\alpha A= \begin{bmatrix} \alpha & -\alpha & \alpha\\ -\alpha & 0 & -\alpha\\ 0 & 0 & -\alpha \end{bmatrix} $$

and

$$ \beta I= \begin{bmatrix} \beta & 0 & 0\\ 0 & \beta & 0\\ 0 & 0 & \beta \end{bmatrix}. $$

So,

$$ A^2-\alpha A+\beta I = \begin{bmatrix} 2+\alpha+\beta & -1-\alpha & 1+\alpha\\ -1-\alpha & 1+\beta & -\alpha\\ 0 & 0 & 1-\alpha+\beta \end{bmatrix}. $$

This must equal

$$ \begin{bmatrix} 2 & -2 & 2\\ -2 & 0 & -1\\ 0 & 0 & -1 \end{bmatrix}. $$

6. Compare corresponding entries

From the $(1,2)$ entry:

$$ -1-\alpha=-2 \quad\Rightarrow\quad \alpha=1. $$

From the $(2,2)$ entry:

$$ 1+\beta=0 \quad\Rightarrow\quad \beta=-1. $$

These also satisfy the other entries:

- $(1,1)$:

$$   2+\alpha+\beta=2+1-1=2   $$

- $(1,3)$:

$$   1+\alpha=2   $$

- $(2,1)$:

$$   -1-\alpha=-2   $$

- $(2,3)$:

$$   -\alpha=-1   $$

- $(3,3)$:

$$   1-\alpha+\beta=1-1-1=-1   $$

All correct.

Thus,

$$ \alpha=1,\qquad \beta=-1. $$

7. Find $(\alpha-\beta)^2$

$$ \alpha-\beta=1-(-1)=2 $$

Therefore,

$$ (\alpha-\beta)^2=2^2=4. $$

So the required answer is

$$ \boxed{4}. $$

</details>

---

### Q27. (JEE MAIN 2026 · medium)

Consider the matrices $A = \begin{bmatrix} 2 & -2 \\ 4 & -2 \end{bmatrix}$ and $B = \begin{bmatrix} 3 & 9 \\ 1 & 3 \end{bmatrix}$. If matrices $P$ and $Q$ are such that $PA = B$ and $AQ = B$, then the absolute value of the sum of the diagonal elements of $2(P + Q)$ is ________.


**Answer:** 34

<details><summary>Solution</summary>

$$A^{-1}=\frac{1}{4}\begin{bmatrix}-2 & 2\\-4 & 2\end{bmatrix}=\frac{1}{2}\begin{bmatrix}-1 & 1\\-2 & 1\end{bmatrix}$$

$$\therefore\ PA=B$$

$$\Rightarrow\ P=BA^{-1}$$

$$=\frac{1}{2}\begin{bmatrix}3 & 9\\1 & 3\end{bmatrix}\begin{bmatrix}-1 & 1\\-2 & 1\end{bmatrix}=\frac{1}{2}\begin{bmatrix}-21 & 12\\-7 & 4\end{bmatrix}$$

$$\therefore\ AQ=B$$

$$\Rightarrow\ Q=A^{-1}B$$

$$=\frac{1}{2}\begin{bmatrix}-1 & 1\\-2 & 1\end{bmatrix}\begin{bmatrix}3 & 9\\1 & 3\end{bmatrix}=\frac{1}{2}\begin{bmatrix}-2 & -6\\-5 & -15\end{bmatrix}$$

$$\therefore\ |\operatorname{tr}(2(P+Q))|=|(-21)+(4)+(-2)+(-15)|$$

$$=|-34|=34$$

</details>

---

### Q28. (JEE MAIN 2026 · medium)

Let $A = \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix}$ and $B$ be two matrices such that $A^{100} = 100B + I$. Then the sum of all the elements of $B^{100}$ is _______


**Answer:** 0

<details><summary>Solution</summary>

Decompose Matrix A We can write matrix $A$ as the sum of the Identity matrix $I$ and a $\text {residual matrix } C:$

$$ \begin{aligned} &  \quad A=I+C=\left[\begin{array}{ll} 1 & 0 \\ 0 & 1 \end{array}\right]+\left[\begin{array}{ll} 2 & -4 \\ 1 & -2 \end{array}\right], \quad \text { Let } C=\left[\begin{array}{ll} 2 & -4 \\ 1 & -2 \end{array}\right] . \\ & C^2=\left[\begin{array}{ll} 2 & -4 \\ 1 & -2 \end{array}\right]\left[\begin{array}{ll} 2 & -4 \\ 1 & -2 \end{array}\right]=\left[\begin{array}{ll} 4-4 & -8+8 \\ 2-2 & -4+4 \end{array}\right]=\left[\begin{array}{ll} 0 & 0 \\ 0 & 0 \end{array}\right]=0 \end{aligned} $$

Since $C^2=0, C$ is a nilpotent matrix. Consequently, $C^n=0$ for all $n \geq 2$.

**Find $A^{100}$ using Binomial Expansion :**

$$ A^{100}=(I+C)^{100}={ }^{100} C_0 I^{100}+{ }^{100} C_1 I^{99} C+{ }^{100} C_2 I^{98} C^2+\cdots+{ }^{100} C_{100} C^{100} $$

Since $C^2=C^3=\cdots=C^{100}=0$, the expansion simplifies to :

$$ \begin{gathered} A^{100}={ }^{100} C_0 I+{ }^{100} C_1 C \\ A^{100}=1 \cdot I+100 \cdot C \\ A^{100}=I+100 C \end{gathered} $$

**Find Matrix B :**

The problem states that $A^{100}=100 B+I$. Comparing this to our result:

$$ \begin{gathered} 100 B+I=100 C+I \\ 100 B=100 C \\ B=C \end{gathered} $$

**Calculate the Sum of Elements of $B^{100}$ :**

Since $B=C$ and we know $C^2=0$, then: $\quad B^2=0$

Consequently, $B^{100}=0$ (the zero matrix).

$B^{100}=\left[\begin{array}{ll}0 & 0 \\ 0 & 0\end{array}\right]$ 

The sum of all the elements of $B^{100}$ is 0 .

</details>

---

### Q29. (JEE MAIN 2026 · hard)

The number of $3 \times 2$ matrices A , which can be formed using the elements of the set $\{-2,-1,0,1,2\}$ such that the sum of all the diagonal elements of $\mathrm{A}^{\mathrm{T}} \mathrm{A}$ is 5 , is

$\_\_\_\_$


**Answer:** 312

<details><summary>Solution</summary>

Let matrix $A$ of order $3 \times 2$ is

$A=\left[\begin{array}{ll}a & b \\ c & d \\ e & f\end{array}\right], a, b, c, d, e, f \in\{-2,-1,0,1,2\}$

$A^T=\left[\begin{array}{lll}a & c & e \\ b & d & f\end{array}\right]$

$$ A^T A=\left[\begin{array}{lll} a & c & e \\ b & d & f \end{array}\right]\left[\begin{array}{ll} a & b \\ c & d \\ e & f \end{array}\right]=\left[\begin{array}{cc} a^2+c^2+e^2 & a b+c d+e f \\ a b+c d+e f & b^2+d^2+f^2 \end{array}\right] $$

sum of diagonal elements of $A^T A=5$

$$ a^2+c^2+e^2+b^2+d^2+f^2=5 $$

possible values of squares is $\{0,1,4\}$

**Case 1 :** one element is 4,1 element is 1 and four elements are 0 . 

one element is $4=2$ choices $\{-2,2\}$ 

one element is $1=2$ choices $\{-1,1\}$ 

4 element is zero $=1$ choice $\{0\}$

Selecting one element 4 out of 6 choice $\left\{a^2, b^2, c^2, d^2, e^2, f^2\right\}$, and have 2 choice $\{-2,2\}$, total $={ }^6 C_1 \times 2=12$ 

Selecting one element which is 1 from remaining 5 element $={ }^5 C_1$, and have two choice $\{-1,1\}$, total $={ }^5 C_1 \times 2=10$ 

Selecting 4 element which is zero from remaining 4 elements $={ }^4 C_4=1$ total matrices for Case $1=12 \times 10 \times 1=120$

**Case 2 :** five elements are 1 and one element is 0 .

squares $a^2, b^2, c^2, d^2, e^2, f^2 \in\{1,1,1,1,1,0\}$

selection of 5 one from $a^2, b^2, c^2, d^2, e^2, f^2={ }^6 C_5$

and for 1 there are two choice for each elements $a, b, c, d, e, f=\{-1,1\}$, total $=2^5$

for 0 only 1 choices

total matrices of case $2={ }^6 C_5 \times 2^5=192$

total number of such matrices = Case $1+$ Case 2

$=120+192=312$

</details>

---

### Q30. (JEE MAIN 2026 · medium)

Let $A=\left[\begin{array}{ccc}0 & 2 & -3 \\ -2 & 0 & 1 \\ 3 & -1 & 0\end{array}\right]$ and $B$ be a matrix such that $B(I-A)=I+A$. Then the sum of the diagonal elements of $\mathrm{B}^{\mathrm{T}} \mathrm{B}$ is equal to $\_\_\_\_$


**Answer:** 3

<details><summary>Solution</summary>

Observing properties of Matrix $A$

$$ \begin{aligned} A & =\left[\begin{array}{ccc} 0 & 2 & -3 \\ -2 & 0 & 1 \\ 3 & -1 & 0 \end{array}\right] \\ A^T & =\left[\begin{array}{ccc} 0 & -2 & 3 \\ 2 & 0 & -1 \\ -3 & 1 & 0 \end{array}\right]=-A \end{aligned} $$

Rearranging the given equation

$$ \begin{aligned} & B(I-A)=I+A \\ & B=(I+A)(I-A)^{-1} \end{aligned} $$

Finding $B^T$

$$ \begin{aligned} B^T & =\left[(I+A)(I-A)^{-1}\right]^T \\ B^T & =\left((I-A)^{-1}\right)^T(I+A)^T \\ B^T & =\left(I-A^T\right)^{-1}\left(I+A^T\right) \end{aligned} $$

Since $A^T=-A$ :

$$ \begin{aligned} B^T & =(I+A)^{-1}(I-A) \\ B^T B & =\left[(I+A)^{-1}(I-A)\right] \cdot\left[(I+A)(I-A)^{-1}\right] \\ B^T B & =(I+A)^{-1}(I+A)(I-A)(I-A)^{-1} \\ B^T B & =I \cdot I=I \\ B^T B & =\left[\begin{array}{lll} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array}\right] \end{aligned} $$

the sum of diagonal elements $=1+1+1=3$

The sum of the diagonal elements of $B^T B$ is 3 .

</details>

---

### Q31. (JEE MAIN 2026 · medium)

Let $|\mathrm{A}|=6$, where A is a $3 \times 3$ matrix. If $\left|\operatorname{adj}\left(3\operatorname{adj}\left(\mathrm{A}^2 \cdot \operatorname{adj}(2 \mathrm{~A})\right)\right)\right|=2^{\mathrm{m}} \cdot 3^{\mathrm{n}}, \mathrm{m}, \mathrm{n} \in \mathbf{N}$, then $\mathrm{m}+\mathrm{n}$ is equal to

$\_\_\_\_$ .


**Answer:** 62

<details><summary>Solution</summary>

Let  

$$ X=A^2\cdot \operatorname{adj}(2A) $$

so the given expression is

$$ \left|\operatorname{adj}\left(3\operatorname{adj}(X)\right)\right|. $$

Since $A$ is a $3\times 3$ matrix and $|A|=6$:

Step 1: Find $|A^2|$

$$ |A^2|=|A|^2=6^2=36 $$

Step 2: Find $|\operatorname{adj}(2A)|$

First,

$$ |2A|=2^3|A|=8\cdot 6=48 $$

For a $3\times 3$ matrix $M$,

$$ |\operatorname{adj}(M)|=|M|^{3-1}=|M|^2 $$

So,

$$ |\operatorname{adj}(2A)|=|2A|^2=48^2 $$

Step 3: Find $|X|$

$$ |X|=|A^2|\cdot |\operatorname{adj}(2A)| =36\cdot 48^2 $$

Now,

$$ 36=2^2\cdot 3^2,\qquad 48=2^4\cdot 3 $$

So,

$$ 48^2=2^8\cdot 3^2 $$

Hence,

$$ |X|=(2^2\cdot 3^2)(2^8\cdot 3^2)=2^{10}\cdot 3^4 $$

Step 4: Find $\left|3\operatorname{adj}(X)\right|$

First,

$$ |\operatorname{adj}(X)|=|X|^2=(2^{10}\cdot 3^4)^2=2^{20}\cdot 3^8 $$

Since $3\operatorname{adj}(X)$ is a $3\times 3$ matrix,

$$ \left|3\operatorname{adj}(X)\right|=3^3\cdot |\operatorname{adj}(X)| $$

Therefore,

$$ \left|3\operatorname{adj}(X)\right| =27\cdot 2^{20}\cdot 3^8 =2^{20}\cdot 3^{11} $$

Step 5: Find the required determinant

Again using

$$ |\operatorname{adj}(M)|=|M|^2 $$

we get

$$ \left|\operatorname{adj}\left(3\operatorname{adj}(X)\right)\right| =\left(2^{20}\cdot 3^{11}\right)^2 =2^{40}\cdot 3^{22} $$

So,

$$ m=40,\qquad n=22 $$

and

$$ m+n=40+22=62 $$

$$ \boxed{62} $$

</details>

---

### Q32. (JEE MAIN 2026 · hard)

Let A be a $3 \times 3$ matrix such that $\mathrm{A}+\mathrm{A}^{\mathrm{T}}=\mathrm{O}$. If $\mathrm{A}\left[\begin{array}{c}1 \\ -1 \\ 0\end{array}\right]=\left[\begin{array}{l}3 \\ 3 \\ 2\end{array}\right], \mathrm{A}^2\left[\begin{array}{c}1 \\ -1 \\ 0\end{array}\right]=\left[\begin{array}{c}-3 \\ 19 \\ -24\end{array}\right]$ and $\operatorname{det}(\operatorname{adj}(2 \operatorname{adj}(\mathrm{~A}+\mathrm{I})))=(2)^\alpha \cdot(3)^\beta \cdot(11)^\gamma, \alpha, \beta, \gamma$ are non-negative integers, then $\alpha+\beta+\gamma$ is equal to $\_\_\_\_$


**Answer:** 18

<details><summary>Solution</summary>

$$ \begin{aligned} & A=-A^T \\ & A=\left[\begin{array}{ccc} 0 & \alpha & \beta \\ -\alpha & 0 & \gamma \\ -\beta & -\gamma & 0 \end{array}\right] \\ & {\left[\begin{array}{ccc} 0 & \alpha & \beta \\ -\alpha & 0 & \gamma \\ -\beta & -\gamma & 0 \end{array}\right]\left[\begin{array}{c} 1 \\ -1 \\ 0 \end{array}\right]=\left[\begin{array}{l} 3 \\ 3 \\ 2 \end{array}\right]} \\ & \alpha=-3,-\beta+\gamma=2 \\ & {\left[\begin{array}{ccc} 0 & \alpha & \beta \\ -\alpha & 0 & \gamma \\ -\beta & -\gamma & 0 \end{array}\right]\left[\begin{array}{l} 3 \\ 3 \\ 2 \end{array}\right]=\left[\begin{array}{c} -3 \\ 19 \\ \beta=3 \end{array}\right]} \end{aligned} $$

$$ \begin{aligned} & |A+I|=\left|\begin{array}{ccc} 1 & -3 & 3 \\ 3 & 1 & 5 \\ -3 & -5 & 1 \end{array}\right|=44 \\ & \operatorname{det}(\operatorname{adj}(2 \operatorname{adj}(A+I)))=2^6 \operatorname{det}(\operatorname{adj}(\operatorname{adj}(A+I)))=2^6(44)^4=2^{14} \times 11^4 \end{aligned} $$

</details>

---

### Q33. (JEE MAIN 2026 · medium)

For some $\alpha, \beta \in \mathbf{R}$, let $A=\left[\begin{array}{ll}\alpha & 2 \\ 1 & 2\end{array}\right]$ and $B=\left[\begin{array}{ll}1 & 1 \\ 1 & \beta\end{array}\right]$ be such that $A^2-4 A+2 I=B^2-3 B+I=O$. Then $\left(\operatorname{det}\left(\operatorname{adj}\left(A^3-B^3\right)\right)\right)^2$ is equal to $\_\_\_\_$ .


**Answer:** 225

<details><summary>Solution</summary>

$$ \begin{aligned} &\text { Using characteristic equation, }\\ &\begin{aligned} & \left|\begin{array}{cc} \alpha-\lambda & 2 \\ 1 & 2-\lambda \end{array}\right|=0 \\ & (\lambda-2)(\lambda-\alpha)-2=0 \\ & \lambda^2+\lambda(-2-\alpha)+2 \alpha-2=0 \\ & \Rightarrow A^2+A(-2-\alpha)+(2 \alpha-2) I=0 \\ & \Rightarrow-2-\alpha=-4 \Rightarrow \alpha=2 \end{aligned} \end{aligned} $$

$$ \begin{aligned} &\text { Similarly, }\\ &\begin{aligned} &\left|\begin{array}{cc} 1-K & 2 \\ 1 & \beta-K \end{array}\right|=0 \\ & \Rightarrow(K-\beta)(K-1)-1=0 \\ & K^2+K(-1-\beta)+\beta-1=0 \\ & \Rightarrow-1-\beta=-3 \Rightarrow \beta=2 \end{aligned} \end{aligned} $$

$$ \begin{aligned} & \Rightarrow A=\left[\begin{array}{ll} 2 & 2 \\ 1 & 2 \end{array}\right], B=\left[\begin{array}{ll} 1 & 1 \\ 1 & 2 \end{array}\right] \\ & \text { Let } A^3-B^3=\left[\begin{array}{cc} 15 & 20 \\ 6 & 7 \end{array}\right]=C, \operatorname{det}(C)=-15 \\ & \mid \text { adj }\left.C\right|^2=|C|^2=225 \end{aligned} $$

</details>

---

### Q34. (JEE ADVANCED 2026 · easy)

Which one of the following matrices can be obtained by performing elementary row transformations on the $3 \times 3$ identity matrix?

A. $$\begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$
B. $$\begin{bmatrix} 1 & 1 & 1 \\ 2 & 3 & 4 \\ 1 & 2 & 1 \end{bmatrix}$$
C. $$\begin{bmatrix} 1 & 1 & 1 \\ 2 & 3 & 4 \\ 2 & 5 & 8 \end{bmatrix}$$
D. $$\begin{bmatrix} 1 & 1 & 1 \\ -1 & 1 & 2 \\ 0 & 2 & 3 \end{bmatrix}$$

**Answer:** B

<details><summary>Solution</summary>

Let us assume that the new matrix we get after performing elementary row operations on the identity matrix is $A$.

This means,

$$A = E_n E_{n-1} \ldots E_1 I$$

Here, each $E_i$ represents an elementary matrix (a matrix obtained by performing one elementary row operation on the identity matrix).

Now, the determinant of $A$ can be written as:

$$\det(A) = \prod\limits_{k=1}^{n} \det(E_k)$$

For an elementary matrix, $\det(E_k)$ can be either $1$, $-1$, or any non-zero number $k$. Therefore,

$$\det(A) \ne 0$$

This tells us that any matrix obtained from the identity matrix through elementary row transformations must have a non-zero determinant.

Now, let’s check the determinant of each given option:

(A) $$\det\left(\begin{bmatrix}1 & 1 & 1\\1 & 1 & 1\\1 & 1 & 1\end{bmatrix}\right) = 0$$

(B) $$\det\left(\begin{bmatrix}1 & 1 & 1\\2 & 3 & 4\\1 & 2 & 1\end{bmatrix}\right) = -2 \ne 0$$

(C) $$\det\left(\begin{bmatrix}1 & 1 & 1\\2 & 3 & 4\\2 & 5 & 8\end{bmatrix}\right) = 0$$

(D) $$\det\left(\begin{bmatrix}1 & 1 & 1\\-1 & 1 & 2\\0 & 2 & 3\end{bmatrix}\right) = 0$$

Since only option (B) has a non-zero determinant, this means that it can be obtained from the identity matrix through elementary row operations.

The steps to obtain matrix (B) from the $3 \times 3$ identity matrix are shown below:

Start with:

$$I = \begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\\0 & 0 & 1\end{bmatrix}$$

Perform $R_2 \rightarrow R_2 + 2R_3$ :

$$\begin{bmatrix}1 & 0 & 0\\0 & 1 & 2\\0 & 0 & 1\end{bmatrix}$$

Next, $R_1 \rightarrow R_1 - R_3$ :

$$\begin{bmatrix}1 & 0 & -1\\0 & 1 & 2\\0 & 0 & 1\end{bmatrix}$$

Then, $R_3 \rightarrow -2R_3$ :

$$\begin{bmatrix}1 & 0 & -1\\0 & 1 & 2\\0 & 0 & -2\end{bmatrix}$$

Now, $R_3 \rightarrow R_3 + R_2$ :

$$\begin{bmatrix}1 & 0 & -1\\0 & 1 & 2\\0 & 1 & 0\end{bmatrix}$$

Next, $R_1 \rightarrow R_1 + R_2$ :

$$\begin{bmatrix}1 & 1 & 1\\0 & 1 & 2\\0 & 1 & 0\end{bmatrix}$$

Then, $R_3 \rightarrow R_3 + R_1$ :

$$\begin{bmatrix}1 & 1 & 1\\0 & 1 & 2\\1 & 2 & 1\end{bmatrix}$$

Finally, $R_2 \rightarrow R_2 + 2R_1$ :

$$\begin{bmatrix}1 & 1 & 1\\2 & 3 & 4\\1 & 2 & 1\end{bmatrix}$$

Hence, option (B) can indeed be obtained by performing elementary row transformations on the $3 \times 3$ identity matrix.

</details>

---

### Q35. (JEE ADVANCED 2026 · hard)

Consider the matrix

 $$ M = \begin{bmatrix} 2 & -1 \\ 1 & 0 \end{bmatrix}. $$

 Let $p, q, r, s, a, b, c$ and $d$ be integers such that

 $$ M^{26} = \begin{bmatrix} p & q \\ r & s \end{bmatrix} \quad \text{and} \quad \sum\limits_{k=1}^{26} M^k = \begin{bmatrix} a & b \\ c & d \end{bmatrix}. $$

 Then which of the following statements is (are) TRUE?

A. There exists a $2 \times 2$ invertible matrix $N$ with real entries such that

$$ MN = N \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} $$
B. The value of $a$ is $378$
C. For any two given integers $m$ and $n$, there exist unique integers $x$ and $y$ such that

$$ px + qy = m \quad \text{and} \quad rx + sy = n $$
D. For each positive real number $t$, the system of linear equations

 \begin{align*} (a + t)x + by &= 1 \\ cx + (d + t)y &= -1 \end{align*} 

has a unique solution

**Answer:** A

<details><summary>Solution</summary>

We can write the matrix as

$$ M = \begin{bmatrix}2 & -1 \\ 1 & 0\end{bmatrix} = \begin{bmatrix}1 & -1 \\ 1 & -1\end{bmatrix} + \begin{bmatrix}1 & 0 \\ 0 & 1\end{bmatrix} $$

So, let $ B = \begin{bmatrix}1 & -1 \\ 1 & -1\end{bmatrix} $. Then $ M = B + I $.

**Find $ B^2 $**

$$ B^2 = \begin{bmatrix}1 & -1 \\ 1 & -1\end{bmatrix} \begin{bmatrix}1 & -1 \\ 1 & -1\end{bmatrix} = \begin{bmatrix}0 & 0 \\ 0 & 0\end{bmatrix} $$

This means $ B $ is a nilpotent matrix, i.e., its square is a zero matrix.

**Expand $ M^{26} $ using the Binomial Theorem**

$$ M^{26} = (B + I)^{26} = {^{26}C_0} I + {^{26}C_1} B + {^{26}C_2} B^2 + \ldots + {^{26}C_{26}} B^{26} $$

As $ B^2 = 0 $, all higher powers of $ B $ are zero. So,

$$ M^{26} = I + 26B $$

**Substitute the values**

$$ M^{26} = \begin{bmatrix}1 & 0 \\ 0 & 1\end{bmatrix} + 26 \begin{bmatrix}1 & -1 \\ 1 & -1\end{bmatrix} = \begin{bmatrix}27 & -26 \\ 26 & -25\end{bmatrix} $$

So, $ p = 27, \, q = -26, \, r = 26, \, s = -25. $

**Find the sum $ D = \sum_{k=1}^{26} M^k $**

$$ D = M + M^2 + M^3 + \ldots + M^{26} $$

Substitute $ M = B + I $:

$$ D = (B + I) + (B + I)^2 + (B + I)^3 + \ldots + (B + I)^{26} $$

Since $ (B + I)^k = I + kB $, we have

$$ D = (I + B) + (I + 2B) + (I + 3B) + \ldots + (I + 26B) $$

Combine like terms:

$$ D = 26I + B(1 + 2 + 3 + \ldots + 26) $$

The sum $ 1 + 2 + 3 + \ldots + 26 = 351 $, so

$$ D = 26I + 351B $$

Substitute the matrices:

$$ \sum_{k=1}^{26} M^k = \begin{bmatrix}377 & -351 \\ 351 & -325\end{bmatrix} = \begin{bmatrix}a & b \\ c & d\end{bmatrix} $$

Hence, $ a = 377, \, b = -351, \, c = 351, \, d = -325. $

So, option (B) is incorrect.

**Check option (C)**

Given system of equations:

$$ 27x - 26y = m $$

$$ 26x - 25y = n $$

Determinant of coefficients:

$$ \left|\begin{array}{rr} 27 & -26 \\ 26 & -25 \end{array}\right| \neq 0 $$

Since the determinant is non-zero, a unique solution exists.

On solving, we get:

$$ x = -24n - 25m, \quad y = -23n - 26m $$

Both $ x $ and $ y $ are integers. Hence, option (C) is correct.

**Check option (D)**

We have:

$$ \left|\begin{array}{cc} a + t & b \\ c & d + t \end{array}\right| = ad + at + dt + t^2 - bc $$

Substitute $ a = 377, b = -351, c = 351, d = -325 $:

$$ = (377)(-325) + t(52) + t^2 + (351)(351) = t^2 + 52t + 676 = (t + 26)^2 $$

Since $ (t + 26)^2 \neq 0 $ for all $ t > 0 $, the determinant is non-zero, so a unique solution exists. Option (D) is correct.

**Check option (A)**

Let $ N = \begin{bmatrix}j & k \\ l & m\end{bmatrix} $.

Compute $ MN $:

$$ MN = \begin{bmatrix}2 & -1 \\ 1 & 0\end{bmatrix} \begin{bmatrix}j & k \\ l & m\end{bmatrix} = \begin{bmatrix}2j - l & 2k - m \\ j & k\end{bmatrix} $$

Compute $ N\begin{bmatrix}1 & 1 \\ 0 & 1\end{bmatrix} $:

$$ N\begin{bmatrix}1 & 1 \\ 0 & 1\end{bmatrix} = \begin{bmatrix}j & j + k \\ l & l + m\end{bmatrix} $$

Comparing both, we get $ j = l $ and $ 2k - m = j + k $ ⟹ $ m - k = j $.

Determinant of $ N $:

$$ |N| = jm - lk = j(m - k) $$

This is not always zero if $ j \neq 0 $ and $ m \neq k $, which means $ N $ can be invertible. Hence, option (A) is correct.

</details>

---

### Q36. (JEE MAIN 2025 · medium)

Let α be a solution of $x^2 + x + 1 = 0$, and for some a and b in

 $R, \begin{bmatrix} 4 & a & b \end{bmatrix} \begin{bmatrix} 1 & 16 & 13 \\ -1 & -1 & 2 \\ -2 & -14 & -8 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 0 \end{bmatrix}$. If $\frac{4}{\alpha^4} + \frac{m}{\alpha^a} + \frac{n}{\alpha^b} = 3$, then m + n is equal to _______

A. 11
B. 3
C. 8
D. 7

**Answer:** A

<details><summary>Solution</summary>

Let $ \alpha $ be a solution of the equation $ x^2 + x + 1 = 0 $. This implies that $ \alpha $ is a cube root of unity, denoted as $ \omega $, where $ \alpha^2 + \alpha + 1 = 0 $.

We are given matrix equations with parameters $ a $ and $ b $ as follows:

$ \begin{bmatrix} 4 & a & b \end{bmatrix}  \begin{bmatrix}  1 & 16 & 13 \\  -1 & -1 & 2 \\  -2 & -14 & -8  \end{bmatrix}  = \begin{bmatrix} 0 & 0 & 0 \end{bmatrix} $

Solving these equations:

$ \begin{aligned} & \left[4 - a - 2b, 64 - a - 14b, 52 + 2a - 8b\right] = \left[0, 0, 0\right] \\ & \Rightarrow a + 2b = 4 \\ & \Rightarrow a + 14b = 64 \end{aligned} $

From these, solve for $ a $ and $ b $:

$ \begin{aligned} & 12b = 60 \Rightarrow b = 5 \\ & a = -6 \end{aligned} $

We now substitute $ a $ and $ b $ into the given function:

$ \frac{4}{\alpha^4} + \frac{m}{\alpha^a} + \frac{n}{\alpha^b} = 3 $

We substitute $ \alpha = \omega $ and simplify:

$ \begin{aligned} & \frac{4}{\omega} + \frac{m}{1} + \frac{n}{\omega^2} = 3 \\ & \Rightarrow 4\omega^2 + m + n\omega = 3 \end{aligned} $

Substitute $ \omega = -\frac{1}{2} + \frac{\sqrt{3}}{2}i $ and $ \omega^2 = -\frac{1}{2} - \frac{\sqrt{3}}{2}i $:

$ \begin{aligned} & 4\left(-\frac{1}{2} - \frac{\sqrt{3}}{2}i\right) + m + n\left(-\frac{1}{2} + \frac{\sqrt{3}}{2}i\right) = 3 \\ & \Rightarrow -2 + m - \frac{n}{2} = 3 \\ & \text{and } \frac{-4\sqrt{3}}{2} + \frac{n\sqrt{3}}{2} = 0 \end{aligned} $

From the above, solve for $ n $ and $ m $:

$ \begin{aligned} & n = 4 \\ & m = 7 \end{aligned} $

Thus, $ m + n = 11 $.

</details>

---

### Q37. (JEE MAIN 2025 · medium)

Let $ A = \begin{bmatrix} 2 & 2+p & 2+p+q \\ 4 & 6+2p & 8+3p+2q \\ 6 & 12+3p & 20+6p+3q \end{bmatrix} $.

If $ \det(\text{adj}(\text{adj}(3A))) = 2^m \cdot 3^n $, $ m, n \in \mathbb{N} $, then $ m + n $ is equal to

A. 22
B. 20
C. 24
D. 26

**Answer:** C

<details><summary>Solution</summary>

$|A|=\left|\begin{array}{ccc}2 & 2+p & 2+p+q \\ 4 & 6+2 p & 8+3 p+2 q \\ 6 & 12+3 p & 20+6 p+3 q\end{array}\right|$

$$\begin{aligned}
&\mathrm{C}_3 \rightarrow \mathrm{C}_3-\mathrm{C}_2-\mathrm{C}_1 \times \frac{\mathrm{q}}{2}\\
&\text { Then } \mathrm{C}_3 \rightarrow \mathrm{C}_2-\mathrm{C}_1 \mathrm{X}\left(1+\frac{\mathrm{p}}{2}\right)\\
&\Rightarrow|\mathrm{A}|=\left|\begin{array}{ccc}
2 & 0 & 0 \\
4 & 2 & 2+\mathrm{p} \\
6 & 6 & 8+3 \mathrm{p}
\end{array}\right|
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow|\mathrm{A}|=2(16+6 \mathrm{p}-12-6 \mathrm{p})=8=2^3 \\
& |\operatorname{adj}(\operatorname{adj}(3 \mathrm{~A}))|=|3 \mathrm{~A}|^{(3-1)^2}=|3 \mathrm{~A}|^4 \\
& =\left(3^3|\mathrm{~A}|\right)^4=\left(3^3 \times 2^3\right)^4=2^{12} \times 3^{12} \\
& \Rightarrow \mathrm{~m}+\mathrm{n}=24
\end{aligned}$$

</details>

---

### Q38. (JEE MAIN 2025 · hard)

Let the system of equations

x + 5y - z = 1

4x + 3y - 3z = 7

24x + y + λz = μ

λ, μ ∈ ℝ, have infinitely many solutions. Then the number of the solutions of this system, 

if x, y, z are integers and satisfy 7 ≤ x + y + z ≤ 77, is :

A. 4
B. 5
C. 3
D. 6

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\text { For infinitely many solution }\\
&\begin{aligned}
& \Delta=0 \\
& \left|\begin{array}{ccc}
1 & 5 & -1 \\
4 & 3 & -3 \\
24 & 1 & \lambda
\end{array}\right|=0 \\
& \Rightarrow 1(3 \lambda+3)-5(4 \lambda+72)-1(4-72)=0 \\
& \Rightarrow-17 \lambda+3-4 \times 72-4=0 \\
& \Rightarrow 17 \lambda=-289 \\
& \Rightarrow \lambda=-17 \\
& \Delta 1=0
\end{aligned}
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow\left|\begin{array}{ccc}
1 & 5 & -1 \\
7 & 3 & -3 \\
\mu & 1 & -17
\end{array}\right|=0 \\
& \Rightarrow 1(-51+3)-5(-119+3 \mu)-1(7-3 \mu)=0 \\
& \Rightarrow-48+595-15 \mu-7+3 \mu=0 \\
& \Rightarrow 12 \mu=540 \\
& \mu=45 \\
& x+5 y-z=1 \\
& 4 x+3 y-3 z=7 \\
& 24 x+y-17 z=45 \\
& \text { Let } z=1 \\
& x+5 y=1+\lambda] \times 4 \\
& 4 x+3 y=7+3 \lambda
\end{aligned}$$

$\frac{\underset{-}{4 \mathrm{x}}+20 \mathrm{y}=\underset{-}{4+4 \lambda}}{-17 \mathrm{y}=3-\lambda}$

$$\begin{aligned}
\begin{aligned}
\mathrm{y} & =\frac{\lambda-3}{17}, \mathrm{x}=1+\lambda-\frac{5 \lambda-15}{17} \\
& =\frac{32-12 \lambda}{17} \\
7 & \leq \frac{\lambda-3}{17}+\frac{32+12 \lambda}{17}+\lambda \leq 77 \\
7 & \leq \frac{30 \lambda+29}{17} \leq 77 \\
3 & \leq \lambda \leq 42 \\
\lambda & =3,20,37
\end{aligned}
\end{aligned}$$

</details>

---

### Q39. (JEE MAIN 2025 · medium)

Let $A$ be a $3 \times 3$ matrix such that $|\operatorname{adj}(\operatorname{adj}(\operatorname{adj} \mathrm{A}))|=81$. 

If $S=\left\{n \in \mathbb{Z}:(|\operatorname{adj}(\operatorname{adj} A)|)^{\frac{(n-1)^2}{2}}=|A|^{\left(3 n^2-5 n-4\right)}\right\}$, then $\sum_\limits{n \in S}\left|A^{\left(n^2+n\right)}\right|$ is equal to :

A. 820
B. 866
C. 750
D. 732

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& |\operatorname{adj}(\operatorname{adj}(\operatorname{adj} A))|=81 \\
& =|A|^{(n-1)^3}=(3)^4 \Rightarrow|A|^8=3^4 \Rightarrow|A|=3^{1 / 2} \\
& |\operatorname{adj}(\operatorname{adj} A)|^{\frac{(n-1)^2}{2}}=|A|^{\left(3 n^2-5 n-4\right)} \\
& {\left[|A|^{(n-1)^2}\right]^{\frac{(n-1)^2}{2}}=|A|^{3 n^2-5 n-4}} \\
& |A|^{2(n-1)^2}=|A|^{3 n^2-5 n-4} \\
& \Rightarrow 2(n-1)^2=3 n^2-5 n-4 \\
& \quad n^2-n-6=0 \\
& \Rightarrow n=-2,3 \\
& \sum_{x \leftarrow 5}\left|A^{n^2+n}\right|=\left|A^2\right|+\left|A^{12}\right| \\
& =3+3^6=732
\end{aligned}$$

</details>

---

### Q40. (JEE MAIN 2025 · medium)

Let the system of equations :

$$ \begin{aligned} & 2 x+3 y+5 z=9 \\ & 7 x+3 y-2 z=8 \\ & 12 x+3 y-(4+\lambda) z=16-\mu \end{aligned}$$

have infinitely many solutions. Then the radius of the circle centred at $(\lambda, \mu)$ and touching the line $4 x=3 y$ is :

A. $\frac{7}{5}$
B. $\frac{21}{5}$
C. 7
D. $\frac{17}{5}$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \Delta=\left|\begin{array}{ccc}
2 & 3 & 5 \\
7 & 3 & -2 \\
12 & 3 & -(4+\lambda)
\end{array}\right| \\
& =2(-12-3 \lambda+6)-3(-28-7 \lambda+24)+5(21-36) \\
& =-12-6 \lambda+12+21 \lambda-75 \\
& =15 \lambda-75 \\
& \Rightarrow 15 \lambda-75=0 \\
& \Rightarrow \lambda=5 \\
& \Delta_1=\left|\begin{array}{ccc}
9 & 3 & 5 \\
8 & 3 & -2 \\
16-\mu & 3 & -9
\end{array}\right| \\
& =9(-27+6)-3(-72+32-2 \mu)+5(24-48+3 \mu) \\
& =-189+120+6 \mu-120+15 \mu \\
& =21 \mu-189=0 \\
& \Rightarrow \mu=9
\end{aligned}$$

$$\begin{aligned}
& \therefore r=\left|\frac{4(5)-3(9)}{\sqrt{(4)^2+(3)^2}}\right| \\
& r=\frac{7}{5}
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2025 · medium)

Let the matrix $A=\left[\begin{array}{lll}1 & 0 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0\end{array}\right]$ satisfy $A^n=A^{n-2}+A^2-I$ for $n \geqslant 3$. Then the sum of all the elements of $\mathrm{A}^{50}$ is :

A. 44
B. 39
C. 52
D. 53

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& A=\left[\begin{array}{lll}
1 & 0 & 0 \\
1 & 0 & 1 \\
0 & 1 & 0
\end{array}\right] \\
& A^2=\left[\begin{array}{lll}
1 & 0 & 0 \\
1 & 0 & 1 \\
0 & 1 & 0
\end{array}\right]\left[\begin{array}{lll}
1 & 0 & 0 \\
1 & 0 & 1 \\
0 & 1 & 0
\end{array}\right]=\left[\begin{array}{lll}
1 & 0 & 0 \\
1 & 1 & 0 \\
1 & 0 & 1
\end{array}\right] \\
& A^3=A+A^2-I \\
& A^3=\left[\begin{array}{lll}
1 & 0 & 0 \\
2 & 0 & 1 \\
1 & 1 & 0
\end{array}\right] \\
& A^4=A^2+A^2-I=2 A^2-I \\
& A^4=\left[\begin{array}{lll}
1 & 0 & 0 \\
2 & 1 & 0 \\
2 & 0 & 1
\end{array}\right] \text { and } A^5=\left[\begin{array}{lll}
1 & 0 & 0 \\
3 & 0 & 1 \\
2 & 1 & 0
\end{array}\right] \\
& A^{50}=\left[\begin{array}{lll}
1 & 0 & 0 \\
25 & 1 & 0 \\
25 & 0 & 1
\end{array}\right]
\end{aligned}\\
&\text { Sum of elements }=53
\end{aligned}$$

</details>

---

### Q42. (JEE MAIN 2025 · hard)

Let $A$ be a matrix of order $3 \times 3$ and $|A|=5$. If $|2 \operatorname{adj}(3 A \operatorname{adj}(2 A))|=2^\alpha \cdot 3^\beta \cdot 5^\gamma, \alpha, \beta, \gamma \in N$, then $\alpha+\beta+\gamma$ is equal to

A. 26
B. 27
C. 25
D. 28

**Answer:** B

<details><summary>Solution</summary>

To find the expression $|2 \operatorname{adj}(3 A \operatorname{adj}(2 A))|$, we break it down as follows:

Recognize that:

$    |2 \operatorname{adj}(3 A \operatorname{adj}(2 A))| = 2^3 |3A (\operatorname{adj}(2A))|^2    $

Apply properties of determinants:

$    = 2^3 (3^3)^2 |A|^2 \left|\operatorname{adj}(2A)\right|^2    $

Further simplify using $|\operatorname{adj}(B)| = |B|^{n-1}$ for a $3 \times 3$ matrix:

$    = 2^3 \cdot 3^6 \cdot 5^2 \cdot (|2A|^2)^2    $

Simplify $|2A|$:

$    = 2^3 \cdot 3^6 \cdot 5^2 \cdot (2^3)^4 \cdot |A|^4    $

Continue to simplify:

$    = 2^3 \cdot 3^6 \cdot 5^2 \cdot (2^3)^4 \cdot 5^4    $

Expand and combine powers:

$    = 2^{15} \cdot 3^6 \cdot 5^6    $

Therefore, $\alpha = 15$, $\beta = 6$, and $\gamma = 6$. So, $\alpha + \beta + \gamma = 15 + 6 + 6 = 27$.

</details>

---

### Q43. (JEE MAIN 2025 · medium)

If the system of equations

$$ \begin{aligned} & 2 x+\lambda y+3 z=5 \\ & 3 x+2 y-z=7 \\ & 4 x+5 y+\mu z=9 \end{aligned} $$

has infinitely many solutions, then $\left(\lambda^2+\mu^2\right)$ is equal to :

A. 30
B. 26
C. 22
D. 18

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& 2 x+\lambda y+3 z=5 \\
& 3 x+2 y-z=7 \\
& 4 x+5 y+\mu z=9
\end{aligned}\\
&\text { For infinite solutions } \Rightarrow \Delta=0=\Delta_1=\Delta_2=\Delta_3
\end{aligned}$$

$$\begin{aligned}
& \Delta=\left|\begin{array}{lll}
2 & \lambda & 3 \\
3 & 2 & -1 \\
4 & 5 & \mu
\end{array}\right|=0 \\
& \Rightarrow-4 \lambda-3 \lambda \mu+4 \mu+31=0 \\
& \Delta_1=\left|\begin{array}{ccc}
5 & \lambda & 3 \\
7 & 2 & -1 \\
9 & 5 & \mu
\end{array}\right|=0 \Rightarrow-9 \lambda-7 \lambda \mu+10 \mu+76=0 \\
& \Delta_2=\left|\begin{array}{ccc}
2 & 3 & 5 \\
3 & -1 & 7 \\
4 & \mu & 9
\end{array}\right|=0 \Rightarrow \mu+5=0 \Rightarrow \mu=-5 \\
& \Delta_3=\left|\begin{array}{lll}
2 & \lambda & 5 \\
3 & 2 & 7 \\
4 & 5 & 9
\end{array}\right|=0 \Rightarrow \lambda+1=0 \Rightarrow \lambda=-1
\end{aligned}$$

$$\begin{aligned}
&\therefore \text { For infinite solution } \mu=-5 \text { and } \lambda=-1\\
&\begin{aligned}
\text { Now } \mu^2+\lambda^2 & =25+1 \\
& =26
\end{aligned}
\end{aligned}$$

</details>

---

### Q44. (JEE MAIN 2025 · medium)

Let $A$ be a $3 \times 3$ real matrix such that $A^2(A-2 I)-4(A-I)=O$, where $I$ and $O$ are the identity and null matrices, respectively. If $A^5=\alpha A^2+\beta A+\gamma I$, where $\alpha, \beta$, and $\gamma$ are real constants, then $\alpha+\beta+\gamma$ is equal to :

A. 76
B. 12
C. 4
D. 20

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& A^2(A-2 I)-4(A-I)=0 \\
& A^3-2 A^2-4 A+4 I=0
\end{aligned}$$

Multiply by $A$

$$\begin{aligned}
& A^4=2 A^3+4 A^2-4 A \\
& A^4=2\left(2 A^2+4 A-4 I\right)+4 A^2-4 A \\
& A^4=8 A^2+4 A-8 I
\end{aligned}$$

Multiply again by $A$

$$\begin{aligned}
& \Rightarrow A^5=8 A^3+4 A^2-8 A \\
& \Rightarrow A^5=8\left(2 A^2+4 A-4 I\right)+4 A^2-8 A \\
& \Rightarrow A^5=20 A^2+24 A-32 I
\end{aligned}$$

Comparing with $A^5=\alpha A^2+\beta A+\gamma I$

$$\begin{aligned}
& \alpha=20, \beta=24, \gamma=-32 \\
& \therefore \alpha+\beta+\gamma=20+24-32 \\
& =44-32 \\
& =12
\end{aligned}$$

</details>

---

### Q45. (JEE MAIN 2025 · medium)

Let $\mathrm{A}=\left[\begin{array}{cc}\alpha & -1 \\ 6 & \beta\end{array}\right], \alpha>0$, such that $\operatorname{det}(\mathrm{A})=0$ and $\alpha+\beta=1$. If I denotes $2 \times 2$ identity matrix, then the matrix $(I+A)^8$ is :

A. $\left[\begin{array}{cc}257 & -64 \\ 514 & -127\end{array}\right]$
B. $\left[\begin{array}{cc}766 & -255 \\ 1530 & -509\end{array}\right]$
C. $\left[\begin{array}{cc}1025 & -511 \\ 2024 & -1024\end{array}\right]$
D. $\left[\begin{array}{ll}4 & -1 \\ 6 & -1\end{array}\right]$

**Answer:** B

<details><summary>Solution</summary>

Let $|A|=0 \Rightarrow \alpha \beta-(-6)=0 \Rightarrow \alpha \beta=-6$ and $\alpha+\beta=1 \Rightarrow \alpha \beta$ are roots of the equation

$$\begin{aligned}
& x^2-x-6=0 \Rightarrow x=3,-2 . \text { Since } \alpha>0 \\
& \Rightarrow \quad \alpha=3, \beta=-2 \\
& \Rightarrow \quad A=\left[\begin{array}{ll}
3 & -1 \\
6 & -2
\end{array}\right] \Rightarrow I+A=\left[\begin{array}{ll}
4 & -1 \\
6 & -1
\end{array}\right] \\
& (I+A)^2=\left[\begin{array}{ll}
10 & -3 \\
18 & -5
\end{array}\right] \Rightarrow(I+A)^4=\left[\begin{array}{ll}
46 & -15 \\
90 & -29
\end{array}\right] \\
& \Rightarrow \quad(I+A)^8=\left[\begin{array}{cc}
766 & -255 \\
1530 & -509
\end{array}\right]
\end{aligned}$$

</details>

---

### Q46. (JEE MAIN 2025 · hard)

Let $a \in R$ and $A$ be a matrix of order $3 \times 3$ such that $\operatorname{det}(A)=-4$ and $A+I=\left[\begin{array}{lll}1 & a & 1 \\ 2 & 1 & 0 \\ a & 1 & 2\end{array}\right]$, where $I$ is the identity matrix of order $3 \times 3$. If $\operatorname{det}((a+1) \operatorname{adj}((a-1) A))$ is $2^{\mathrm{m}} 3^{\mathrm{n}}, \mathrm{m}$, $\mathrm{n} \in\{0,1,2, \ldots, 20\}$, then $\mathrm{m}+\mathrm{n}$ is equal to :

A. 14
B. 17
C. 15
D. 16

**Answer:** D

<details><summary>Solution</summary>

Given

$$A+I=\begin{bmatrix}1 & a & 1\\ 2 & 1 & 0\\ a & 1 & 2\end{bmatrix}$$

So,

$$A=\begin{bmatrix}1-1 & a & 1\\ 2 & 1-1 & 0\\ a & 1 & 2-1\end{bmatrix} =\begin{bmatrix}0 & a & 1\\ 2 & 0 & 0\\ a & 1 & 1\end{bmatrix}$$

1) Find $a$ using $\det(A)=-4$

Compute $\det(A)$ by expanding along the first row:

$ \det(A)=0\cdot C_{11}+a\cdot C_{12}+1\cdot C_{13} $

Now,

$ C_{12}=(-1)^{1+2}\begin{vmatrix}2&0\\ a&1\end{vmatrix} =-\,(2\cdot 1-0\cdot a)=-2 $

$ C_{13}=(-1)^{1+3}\begin{vmatrix}2&0\\ a&1\end{vmatrix} =+\,(2\cdot 1-0\cdot a)=2 $

So,

$ \det(A)=a(-2)+1(2)=2-2a=2(1-a) $

Given $\det(A)=-4$:

$ 2(1-a)=-4 \implies 1-a=-2 \implies a=3 $

2) Evaluate $\det\left((a+1)\,\operatorname{adj}((a-1)A)\right)$

Use properties for a $3\times 3$ matrix:

- $\det(kM)=k^3\det(M)$

- $\det(\operatorname{adj}(M))=(\det M)^{3-1}=(\det M)^2$

- $\det((a-1)A)=(a-1)^3\det(A)$

Let $B=(a-1)A$. Then

$ \det\left((a+1)\operatorname{adj}(B)\right)=(a+1)^3\det(\operatorname{adj}(B)) =(a+1)^3(\det B)^2 $

Now,

$ \det B=((a-1)^3)(\det A)=(a-1)^3(-4) $

So,

$ \det\left((a+1)\operatorname{adj}((a-1)A)\right) =(a+1)^3\left[(-4)(a-1)^3\right]^2 =(a+1)^3\cdot 16\cdot (a-1)^6 $

Put $a=3$:

$ (a+1)^3=4^3=2^6,\quad (a-1)^6=2^6,\quad 16=2^4 $

Hence,

$ \text{Determinant}=2^6\cdot 2^4\cdot 2^6=2^{16}=2^m3^n $

So $m=16,\; n=0 \implies m+n=16$.

**Answer: 16 (Option D)**

</details>

---

### Q47. (JEE MAIN 2025 · medium)

If the system of linear equations

$$ \begin{aligned} & 3 x+y+\beta z=3 \\ & 2 x+\alpha y-z=-3 \\ & x+2 y+z=4 \end{aligned} $$

has infinitely many solutions, then the value of $22 \beta-9 \alpha$ is :

A. 31
B. 37
C. 43
D. 49

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& 3 x+y+\beta z=3 \\
& 2 x+\alpha y-z=-3 \\
& x+2 y+z=4
\end{aligned}\\
&\text { has infinite solution }\\
&\begin{aligned}
& \Rightarrow \Delta=0, \Delta_1=\Delta_2=\Delta_3 \\
& \Delta=0 \Rightarrow\left|\begin{array}{ccc}
3 & 1 & \beta \\
2 & \alpha & -1 \\
1 & 2 & 1
\end{array}\right|=0 \\
& \Delta_2=0 \Rightarrow\left|\begin{array}{ccc}
3 & 3 & \beta \\
2 & -3 & -1 \\
1 & 4 & 1
\end{array}\right|=0 \\
& \Rightarrow 3(-3+4)-3(2+1)+\beta(8+3)=0 \\
& \Rightarrow 3-9+11 \beta=0 \\
& \Rightarrow \quad \beta=\frac{6}{11} \\
& \Delta_3=0 \Rightarrow\left|\begin{array}{ccc}
3 & 1 & 3 \\
2 & \alpha & -3 \\
1 & 2 & 4
\end{array}\right|=0 \\
& \Rightarrow \quad 3(4 \alpha+6)-1(8+3)+3(4-\alpha)=0 \\
& \quad 12 \alpha+18-11+12-3 \alpha=0 \\
& \quad 9 \alpha=-19 \\
& \quad \alpha=\frac{-19}{9}
\end{aligned}
\end{aligned}$$

$\therefore \quad 22 \beta-9 \alpha=31$

</details>

---

### Q48. (JEE MAIN 2025 · medium)

Let $A = [a_{ij}]$ be a $2 \times 2$ matrix such that $a_{ij} \in \{0, 1\}$ for all $i$ and $j$. Let the random variable $X$ denote the possible values of the determinant of the matrix $A$. Then, the variance of $X$ is:

A. $\frac{5}{8}$
B. $\frac{1}{4}$
C. $\frac{3}{4}$
D. $\frac{3}{8}$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& |A|=\left|\begin{array}{ll}
a_{11} & a_{12} \\
a_{21} & a_{22}
\end{array}\right| \\
& =a_{11} a_{22}-a_{21} a_{12} \\
& =\{-1,0,1\}
\end{aligned}$$

$$\begin{array}{c|c|c|c}
\mathrm{x} & \mathrm{P}_{\mathrm{i}} & \mathrm{P}_{\mathrm{i}} \mathrm{X}_{\mathrm{i}} & \mathrm{P}_1 \mathrm{X}_{\mathrm{i}}{ }^2 \\
-1 & \frac{3}{16} & -\frac{3}{16} & \frac{3}{16} \\
0 & \frac{10}{16} & 0 & 0 \\
1 & \frac{3}{16} & \frac{3}{16} & \frac{3}{16} \\
\hline & & \sum \mathrm{P}_{\mathrm{i}} \mathrm{X}_{\mathrm{i}}=0 & \sum \mathrm{P}_{\mathrm{i}} \mathrm{X}_{\mathrm{i}}{ }^2=\frac{3}{8}
\end{array}$$

$$\begin{aligned}
& \therefore \operatorname{var}(\mathrm{x})=\sum \mathrm{P}_{\mathrm{i}} \mathrm{X}_{\mathrm{i}}^2-\left(\sum \mathrm{P}_{\mathrm{i}} X_{\mathrm{i}}\right)^2 \\
& =\frac{3}{8}-0=\frac{3}{8}
\end{aligned}$$

</details>

---

### Q49. (JEE MAIN 2025 · medium)

Let $ \alpha, \beta \ (\alpha \neq \beta) $ be the values of $ m $, for which the equations $ x+y+z=1 $, $ x+2y+4z=m $ and $ x+4y+10z=m^2 $ have infinitely many solutions. Then the value of $ \sum\limits_{n=1}^{10} (n^{\alpha}+n^{\beta}) $ is equal to :

A. 3410
B. 560
C. 3080
D. 440

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
\Delta & =\left|\begin{array}{ccc}
1 & 1 & 1 \\
1 & 2 & 4 \\
1 & 4 & 10
\end{array}\right|=1(20-16)-1(10-4)+1(4-2) \\
& =4-6+2=0
\end{aligned}\\
&\text { For infinite solutions }\\
&\begin{aligned}
& \Delta_{\mathrm{x}}=\Delta_{\mathrm{y}}=\Delta_{\mathrm{z}}=0 \\
& \mathrm{~m}^2-3 \mathrm{x}+2=0 \\
& \mathrm{~m}=1,2 \\
& \alpha=1, \beta=2 \\
& \therefore \sum_{\mathrm{n}=1}^{10}\left(\mathrm{n}^\alpha+\mathrm{n}^\beta\right)=\sum_{\mathrm{n}=1}^{10} \mathrm{n}^1+\sum_{\mathrm{n}=1}^{10} \mathrm{n}^2 \\
&= \frac{10(11)}{2}+\frac{10(11)(21)}{6} \\
&= 55+385 \\
&= 440
\end{aligned}
\end{aligned}$$

</details>

---

### Q50. (JEE MAIN 2025 · medium)

Let $\mathrm{A}=\left[a_{i j}\right]$ be a matrix of order $3 \times 3$, with $a_{i j}=(\sqrt{2})^{i+j}$. If the sum of all the elements in the third row of $A^2$ is $\alpha+\beta \sqrt{2}, \alpha, \beta \in \mathbf{Z}$, then $\alpha+\beta$ is equal to :

A. 210
B. 280
C. 224
D. 168

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& A=\left[\begin{array}{lll}
(\sqrt{2})^2 & (\sqrt{2})^3 & (\sqrt{2})^4 \\
(\sqrt{2})^3 & (\sqrt{2})^4 & (\sqrt{2})^5 \\
(\sqrt{2})^4 & (\sqrt{2})^5 & (\sqrt{2})^6
\end{array}\right] \\
& A=\left[\begin{array}{ccc}
2 & 2 \sqrt{2} & 4 \\
2 \sqrt{2} & 4 & 4 \sqrt{2} \\
4 & 4 \sqrt{2} & 8
\end{array}\right] \\
& A^2=2^2\left[\begin{array}{ccc}
1 & \sqrt{2} & 2 \\
\sqrt{2} & 2 & 2 \sqrt{2} \\
2 & 2 \sqrt{2} & 4
\end{array}\right]\left[\begin{array}{ccc}
1 & \sqrt{2} & 2 \\
\sqrt{2} & 2 & 2 \sqrt{2} \\
2 & 2 \sqrt{2} & 4
\end{array}\right]
\end{aligned}$$

$$\begin{aligned}
&=4\left[\begin{array}{ccc}
- & - & - \\
- & - & - \\
(2+4+8) & (2 \sqrt{2}+4 \sqrt{2}+8 \sqrt{2}) & (4+8+16)
\end{array}\right]\\
&\text { Sum of elements of } 3^{\text {rd }} \text { row }=4(14+14 \sqrt{2}+28)\\
&\begin{aligned}
& =4(42+14 \sqrt{2}) \\
& =168+56 \sqrt{2} \\
& \alpha+\beta \sqrt{2} \\
\therefore \quad & \alpha+\beta=168+56=224
\end{aligned}
\end{aligned}$$

</details>

---

### Q51. (JEE MAIN 2025 · medium)

Let $ A = \begin{bmatrix} a_{ij} \end{bmatrix} = \begin{bmatrix} \log_5 128 & \log_4 5 \\ \log_5 8 & \log_4 25 \end{bmatrix} $. If $ A_{ij} $ is the cofactor of $ a_{ij} $, $ C_{ij} = \sum\limits_{k=1}^{2} a_{ik} A_{jk} , 1 \leq i, j \leq 2 $, and $ C=[C_{ij}] $, then $ 8|C| $ is equal to :

A. 288
B. 262
C. 222
D. 242

**Answer:** D

<details><summary>Solution</summary>

To solve the problem, we need to determine the determinant of matrix $ A $:

$  A = \begin{bmatrix}  \log_5 128 & \log_4 5 \\  \log_5 8 & \log_4 25  \end{bmatrix}  $

The determinant of $ A $, denoted as $|A|$, is calculated as:

$  |A| = (\log_5 128)(\log_4 25) - (\log_4 5)(\log_5 8)  $

Evaluating each component:

$\log_5 128$ can be simplified using change of base formula:  

$\log_5 128 = \frac{\log_{10}128}{\log_{10}5}$

$\log_4 5$ using change of base:  

$\log_4 5 = \frac{\log_{10}5}{\log_{10}4}$

$\log_5 8$:  

$\log_5 8 = \frac{\log_{10}8}{\log_{10}5}$

$\log_4 25$:  

$\log_4 25 = \frac{\log_{10}25}{\log_{10}4}$

Now, substitute these values into $|A|$:

$ |A| = \left(\frac{\log_{10}128}{\log_{10}5}\right) \left(\frac{\log_{10}25}{\log_{10}4}\right) - \left(\frac{\log_{10}5}{\log_{10}4}\right) \left(\frac{\log_{10}8}{\log_{10}5}\right) $

Next, we find the cofactors of matrix $ A $:

$ A_{11} = \log_4 25 $

$ A_{12} = -\log_5 8 $

$ A_{21} = -\log_4 5 $

$ A_{22} = \log_5 128 $

Then, calculate matrix $ C $ whose elements are given by $ C_{ij} = \sum\limits_{k=1}^{2} a_{ik} A_{jk} $:

$ C_{11} = a_{11}A_{11} + a_{12}A_{12} = |A| = \frac{11}{2} $

$ C_{12} = a_{11}A_{21} + a_{12}A_{22} = 0 $

$ C_{21} = a_{21}A_{11} + a_{22}A_{12} = 0 $

$ C_{22} = a_{21}A_{21} + a_{22}A_{22} = |A| = \frac{11}{2} $

Thus, matrix $ C $ is:

$ C = \begin{bmatrix}  \frac{11}{2} & 0 \\  0 & \frac{11}{2}  \end{bmatrix}  $

To find $|C|$, we compute:

$  |C| = \left(\frac{11}{2}\right)\left(\frac{11}{2}\right) = \frac{121}{4}  $

Finally, calculate $ 8|C| $:

$  8|C| = 8 \times \frac{121}{4} = 242  $

</details>

---

### Q52. (JEE MAIN 2025 · medium)

Let M and m respectively be the maximum and the minimum values of

$f(x)=\left|\begin{array}{ccc}1+\sin ^2 x & \cos ^2 x & 4 \sin 4 x \\ \sin ^2 x & 1+\cos ^2 x & 4 \sin 4 x \\ \sin ^2 x & \cos ^2 x & 1+4 \sin 4 x\end{array}\right|, x \in R$

Then $ M^4 - m^4 $ is equal to :

A. 1280
B. 1040
C. 1215
D. 1295

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \left|\begin{array}{ccc}
1+\sin ^2 x & \cos ^2 x & 4 \sin 4 x \\
\sin ^2 x & 1+\cos ^2 x & 4 \sin 4 x \\
\sin ^2 x & \cos ^2 x & 1+4 \sin 4 x
\end{array}\right|, x \in R \\
& R_2 \rightarrow R_2-R_1 \& R_3 \rightarrow R_3-R_1 \\
& f(x)\left|\begin{array}{ccc}
1+\sin ^2 x & \cos ^2 x & 4 \sin 4 x \\
-1 & 1 & 0 \\
-1 & 0 & 1
\end{array}\right|
\end{aligned}$$

Expand about $\mathrm{R}_1$, we get

$$f(x)=2+4 \sin 4 x$$

$\therefore M=\max$ value of $f(x)=6$

$\mathrm{m}=\mathrm{min}$ value of $\mathrm{f}(\mathrm{x})=-2$

$$\therefore \mathrm{M}^4-\mathrm{m}^4=1280$$

</details>

---

### Q53. (JEE MAIN 2025 · medium)

Let $\mathrm{A}=\left[\begin{array}{cc}\frac{1}{\sqrt{2}} & -2 \\ 0 & 1\end{array}\right]$ and $\mathrm{P}=\left[\begin{array}{cc}\cos \theta & -\sin \theta \\ \sin \theta & \cos \theta\end{array}\right], \theta>0$. If $\mathrm{B}=\mathrm{PAP}{ }^{\top}, \mathrm{C}=\mathrm{P}^{\top} \mathrm{B}^{10} \mathrm{P}$ and the sum of the diagonal elements of $C$ is $\frac{m}{n}$, where $\operatorname{gcd}(m, n)=1$, then $m+n$ is :

A. 127
B. 2049
C. 258
D. 65

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{P}=\left[\begin{array}{cc}
\cos \theta & -\sin \theta \\
\sin \theta & \cos \theta
\end{array}\right] \\
& \because \mathrm{P}^{\mathrm{T}} \mathrm{P}=\mathrm{I} \\
& \mathrm{~B}=\mathrm{PAPT}
\end{aligned}$$

Pre multiply by $\mathrm{P}^{\mathrm{T}}$ ( Given)

$$\mathrm{P}^{\mathrm{T}} \mathrm{~B}=\mathrm{P}^{\mathrm{T}} \mathrm{PA} \mathrm{P}^{\mathrm{T}}=\mathrm{AP}^{\mathrm{T}}$$

Now post multiply by P

$$\mathrm{P}^{\mathrm{T}} \mathrm{BP}=\mathrm{AP}^{\mathrm{T}} \mathrm{P}=\mathrm{A}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m74wkbr3/15289430-2791-404b-8744-de621acf0f8a/673e20f0-eae5-11ef-b903-374a4031b0cb/file-jaoe38c1m74wkbr4.png)

$$\mathrm{A}^2=\mathrm{P}^{\mathrm{T}} \mathrm{~B}^2 \mathrm{P}$$

Similarly $A^{10}=P^T B^{10} P=C$

$$\begin{aligned}
& A=\left[\begin{array}{cc}
\frac{1}{\sqrt{2}} & -2 \\
0 & 1
\end{array}\right] \text { (Given) } \\
& \Rightarrow A^2=\left[\begin{array}{cc}
\frac{1}{2} & -\sqrt{2}-2 \\
0 & 1
\end{array}\right]
\end{aligned}$$

Similarly check $\mathrm{A}^3$ and so on since $\mathrm{C}=\mathrm{A}^{10}$

 $\Rightarrow$ Sum of diagonal elements of C is $\left(\frac{1}{\sqrt{2}}\right)^{10}+1$

$$\begin{aligned}
& =\frac{1}{32}+1=\frac{33}{32}=\frac{\mathrm{m}}{\mathrm{n}} \\
& \mathrm{~g} \mathrm{~cd}(\mathrm{~m}, \mathrm{n})=1 \text { (Given) } \\
& \Rightarrow \mathrm{m}+\mathrm{n}=65
\end{aligned}$$

</details>

---

### Q54. (JEE MAIN 2025 · medium)

For some $a, b,$ let $f(x)=\left|\begin{array}{ccc}\mathrm{a}+\frac{\sin x}{x} & 1 & \mathrm{~b} \\ \mathrm{a} & 1+\frac{\sin x}{x} & \mathrm{~b} \\ \mathrm{a} & 1 & \mathrm{~b}+\frac{\sin x}{x}\end{array}\right|, x \neq 0, \lim \limits_{x \rightarrow 0} f(x)=\lambda+\mu \mathrm{a}+\nu \mathrm{b}.$ Then $(\lambda+\mu+v)^2$ is equal to :

A. 25
B. 16
C. 9
D. 36

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \lim _{x \rightarrow 0} f(x)=\left|\begin{array}{ccc}
a+1 & 1 & b \\
a & 1+1 & b \\
a & 1 & b+1
\end{array}\right| \\
& =(a+1)(2(b+1)-b)+1(a b-a(b+1))+b a \\
& =(a+1)(b+2)-a+a b \\
& =b+a+2=\lambda+\mu a+v b \\
& \lambda=2, \mu=1, v=1 \Rightarrow(\lambda+\mu+v)^2=16
\end{aligned}$$

</details>

---

### Q55. (JEE MAIN 2025 · medium)

If the system of equations

$$
\begin{aligned}
& x+2 y-3 z=2 \\
& 2 x+\lambda y+5 z=5 \\
& 14 x+3 y+\mu z=33
\end{aligned}
$$

has infinitely many solutions, then $\lambda+\mu$ is equal to :

A. 13
B. 10
C. 12
D. 11

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \mathrm{D}=\left|\begin{array}{rrr}
1 & 2 & -3 \\
2 & \lambda & 5 \\
14 & 3 & \mu
\end{array}\right|=0, \lambda \mu+42 \lambda-4 \mu+107=0 \\
& \mathrm{D}_1=2 \lambda \mu+99 \lambda-10 \mu+255 \\
& \mathrm{D}_2=13-\mu \\
& D_3=5 \lambda+5 \\
& D_2=0 \Rightarrow \mu=13 \& D_3=0 \Rightarrow \lambda=-1
\end{aligned}\\
&\text { check & verify for these values } \mathrm{D} \& \mathrm{D}_2=0
\end{aligned}$$

</details>

---

### Q56. (JEE MAIN 2025 · medium)

If the system of equations

$$\begin{aligned}
& 2 x-y+z=4 \\
& 5 x+\lambda y+3 z=12 \\
& 100 x-47 y+\mu z=212
\end{aligned}$$

has infinitely many solutions, then $\mu-2 \lambda$ is equal to

A. 56
B. 59
C. 57
D. 55

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \Delta=0 \Rightarrow\left|\begin{array}{ccc}
2 & -1 & 1 \\
5 & \lambda & 3 \\
100 & -47 & \mu
\end{array}\right|=0 \\
& 2(\lambda \mu+141)+(5 \mu-300)-235-100 \lambda=0 \ldots (1)\\
& \Delta_3=0 \Rightarrow\left|\begin{array}{ccc}
2 & -1 & 4 \\
5 & \lambda & 12 \\
100 & -47 & 212
\end{array}\right|=0 \\
& 6 \lambda=-12 \Rightarrow \lambda=-2 \\
& \text { Put } \lambda=2 \text { in }(1) \\
& 2(-2 \mu+141)+5 \mu-300-235+200=0 \\
& \mu=53 \\
& \therefore 57
\end{aligned}$$

</details>

---

### Q57. (JEE MAIN 2025 · medium)

The system of equations

$$\begin{aligned}
& x+y+z=6, \\
& x+2 y+5 z=9, \\
& x+5 y+\lambda z=\mu,
\end{aligned}$$

has no solution if

A. $\lambda=17, \mu=18$
B. $\lambda=17, \mu \neq 18$
C. $\lambda=15, \mu \neq 17$
D. $\lambda \neq 17, \mu \neq 18$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{D}=\left|\begin{array}{lll}
1 & 1 & 1 \\
1 & 2 & 5 \\
1 & 5 & \lambda
\end{array}\right|=0 \\
& \lambda=17 \\
& D_z=\left|\begin{array}{lll}
1 & 1 & 6 \\
1 & 2 & 9 \\
1 & 5 & \mu
\end{array}\right| \neq 0 \\
& \mu \neq 18
\end{aligned}$$

</details>

---

### Q58. (JEE MAIN 2025 · medium)

Let $A=\left[a_{i j}\right]$ be a $3 \times 3$ matrix such that $A\left[\begin{array}{l}0 \\ 1 \\ 0\end{array}\right]=\left[\begin{array}{l}0 \\ 0 \\ 1\end{array}\right], A\left[\begin{array}{l}4 \\ 1 \\ 3\end{array}\right]=\left[\begin{array}{l}0 \\ 1 \\ 0\end{array}\right]$ and $A\left[\begin{array}{l}2 \\ 1 \\ 2\end{array}\right]=\left[\begin{array}{l}1 \\ 0 \\ 0\end{array}\right]$, then $a_{23}$ equals :

A. 2
B. $-$1
C. 1
D. 0

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Let } A=\left[\begin{array}{lll}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{array}\right] \\
& A\left[\begin{array}{l}
0 \\
1 \\
0
\end{array}\right]=\left[\begin{array}{l}
0 \\
0 \\
1
\end{array}\right] \Rightarrow\left[\begin{array}{l}
a_{12} \\
a_{22} \\
a_{32}
\end{array}\right]=\left[\begin{array}{l}
0 \\
1 \\
0
\end{array}\right] \Rightarrow \begin{array}{l}
a_{22}=0 ; a_{12}=0 \\
a_{32}=1
\end{array}
\end{aligned}$$

$$\begin{aligned}
A\left[\begin{array}{l}
4 \\
1 \\
3
\end{array}\right]=\left[\begin{array}{l}
0 \\
1 \\
0
\end{array}\right] \Rightarrow \begin{array}{l}
4 a_{11}+a_{12}+3 a_{13}=0 \\
4 a_{21}+a_{22}+3 a_{23}=1 \Rightarrow 4 a_{21}+3 a_{23}=1 \\
4 a_{31}+a_{32}+3 a_{33}=0
\end{array} \\
A\left[\begin{array}{l}
2 \\
1 \\
2
\end{array}\right]=\left[\begin{array}{l}
1 \\
0 \\
0
\end{array}\right] \Rightarrow \begin{array}{l}
2 a_{11}+a_{12}+2 a_{13}=1 \\
2 a_{21}+a_{22}+2 a_{23}=0 \Rightarrow a_{21}+a_{23}=0 \\
2 a_{31}+a_{32}+2 a_{33}=0
\end{array} \\
-4 a_{23}+3 a_{23}=1 \Rightarrow a_{23}=-1
\end{aligned}$$

</details>

---

### Q59. (JEE MAIN 2025 · medium)

If the system of equations

$$
\begin{aligned}
& (\lambda-1) x+(\lambda-4) y+\lambda z=5 \\
& \lambda x+(\lambda-1) y+(\lambda-4) z=7 \\
& (\lambda+1) x+(\lambda+2) y-(\lambda+2) z=9
\end{aligned}$$

has infinitely many solutions, then $\lambda^2+\lambda$ is equal to

A. 20
B. 10
C. 6
D. 12

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& (\lambda-1) x+(\lambda-4) y+\lambda z=5 \\
& \lambda x+(\lambda-1) y+(\lambda-4) z=7 \\
& (\lambda+1) x+(\lambda+2) y-(\lambda+2) z=9
\end{aligned}\\
&\text { For infinitely many solutions }\\
&\begin{aligned}
& \mathrm{D}=\left|\begin{array}{ccc}
\lambda-1 & \lambda-4 & \lambda \\
\lambda & \lambda-1 & \lambda-4 \\
\lambda+1 & \lambda+2 & -(\lambda+2)
\end{array}\right|=0 \\
& (\lambda-3)(2 \lambda+1)=0 \\
& \mathrm{D}_{\mathrm{x}}=\left|\begin{array}{ccc}
5 & \lambda-4 & \lambda \\
7 & \lambda-1 & \lambda-4 \\
9 & \lambda+2 & -(\lambda+2)
\end{array}\right|=0 \\
& 2(3-\lambda)(23-2 \lambda)=0 \\
& \lambda=3 \\
& \therefore \lambda^2+\lambda=9+3=12
\end{aligned}
\end{aligned}$$

</details>

---

### Q60. (JEE MAIN 2025 · medium)

If $\mathrm{A}, \mathrm{B}, \operatorname{and}\left(\operatorname{adj}\left(\mathrm{A}^{-1}\right)+\operatorname{adj}\left(\mathrm{B}^{-1}\right)\right)$ are non-singular matrices of same order, then the inverse of $A\left(\operatorname{adj}\left(A^{-1}\right)+\operatorname{adj}\left(B^{-1}\right)\right)^{-1} B$, is equal to

A. $\frac{A B^{-1}}{|A|}+\frac{B A^{-1}}{|B|}$
B. $\operatorname{adj}\left(\mathrm{B}^{-1}\right)+\operatorname{adj}\left(\mathrm{A}^{-1}\right)$
C. $\mathrm{AB}^{-1}+\mathrm{A}^{-1} \mathrm{~B}$
D. $\frac{1}{|A B|}(\operatorname{adj}(B)+\operatorname{adj}(A))$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& {\left[\mathrm{A}\left(\operatorname{adj}\left(\mathrm{~A}^{-1}\right)+\operatorname{adj}\left(\mathrm{B}^{-1}\right)\right)^{-1} \cdot \mathrm{~B}\right]^{-1}} \\
& \mathrm{~B}^{-1} \cdot\left(\operatorname{adj}\left(\mathrm{~A}^{-1}\right)+\operatorname{adj}\left(\mathrm{B}^{-1}\right)\right) \cdot \mathrm{A}^{-1} \\
& \mathrm{~B}^{-1} \operatorname{adj}\left(\mathrm{~A}^{-1}\right) \mathrm{A}^{-1}+\mathrm{B}^{-1}\left(\operatorname{adj}\left(\mathrm{~B}^{-1}\right)\right) \cdot \mathrm{A}^{-1} \\
& \mathrm{~B}^{-1}\left|\mathrm{~A}^{-1}\right| \mathrm{I}+\left|\mathrm{B}^{-1}\right| \mathrm{IA}^{-1} \\
& \frac{\mathrm{~B}^{-1}}{|\mathrm{~A}|}+\frac{\mathrm{A}^{-1}}{|\mathrm{~B}|} \\
& \Rightarrow \frac{\operatorname{adjB}}{|\mathrm{B}||\mathrm{A}|}+\frac{\operatorname{adj}}{|\mathrm{A}||\mathrm{B}|} \\
& =\frac{1}{|\mathrm{~A}||\mathrm{B}|}(\operatorname{adjB}+\operatorname{adjA})
\end{aligned}$$

</details>

---

### Q61. (JEE MAIN 2025 · medium)

If the system of linear equations :

$$\begin{aligned}
& x+y+2 z=6 \\
& 2 x+3 y+\mathrm{az}=\mathrm{a}+1 \\
& -x-3 y+\mathrm{b} z=2 \mathrm{~b}
\end{aligned}$$

where $a, b \in \mathbf{R}$, has infinitely many solutions, then $7 a+3 b$ is equal to :

A. 12
B. 9
C. 22
D. 16

**Answer:** D

<details><summary>Solution</summary>

We begin with the system:

$$ \begin{aligned} x+y+2z &= 6, \\ 2x+3y+az &= a+1, \\ -x-3y+bz &= 2b. \end{aligned} $$

**Step 1.** Solve the first equation for $$x$$:

$$ x = 6 - y - 2z. $$

**Step 2.** Substitute $$x = 6-y-2z$$ into the second equation:

$$ 2(6-y-2z) + 3y + az = a+1. $$

Expanding and simplifying:

$$ 12 - 2y - 4z + 3y + az = a+1 \quad \Longrightarrow \quad y + (a-4)z = a - 11. $$

Call this **Equation (I)**.

**Step 3.** Substitute $$x = 6-y-2z$$ into the third equation:

$$ -(6-y-2z) - 3y + bz = 2b. $$

Expanding and simplifying:

$$ -6 + y + 2z - 3y + bz = 2b \quad \Longrightarrow \quad -2y + (b+2)z = 2b + 6. $$

Call this **Equation (II)**.

**Step 4.** For the system to have infinitely many solutions, the two equations in $$y$$ and $$z$$ must be dependent—that is, one must be a constant multiple of the other. Assume there exists a constant $$k$$ such that

$$ -2 = k \cdot 1 \quad \Longrightarrow \quad k = -2. $$

Apply this to the coefficient of $$z$$ and the constant term.

For the $$z$$-coefficient in Equations (I) and (II):

$$ b+2 = k(a-4) = -2(a-4) = -2a+8. $$

Thus,

$$ b = -2a+6. $$

For the constant term:

$$ 2b+6 = k(a-11) = -2(a-11) = -2a + 22. $$

Substitute $$b = -2a+6$$ into this equation:

$$ 2(-2a+6) + 6 = -2a + 22 \quad \Longrightarrow \quad -4a + 12 + 6 = -2a + 22. $$

Simplify:

$$ -4a + 18 = -2a + 22. $$

Solve for $$a$$:

$$ -4a + 18 + 4a = -2a + 22 + 4a \quad \Longrightarrow \quad 18 = 2a + 22, $$

$$ 2a = 18 - 22 = -4 \quad \Longrightarrow \quad a = -2. $$

Substitute $$a = -2$$ into $$b = -2a+6$$:

$$ b = -2(-2) + 6 = 4 + 6 = 10. $$

**Step 5.** We now compute

$$ 7a + 3b = 7(-2) + 3(10) = -14 + 30 = 16. $$

Thus, the value of $$7a+3b$$ is

$$ \boxed{16}. $$

</details>

---

### Q62. (JEE MAIN 2025 · medium)

For a $3 \times 3$ matrix $M$, let trace $(M)$ denote the sum of all the diagonal elements of $M$. Let $A$ be a $3 \times 3$ matrix such that $|A|=\frac{1}{2}$ and trace $(A)=3$. If $B=\operatorname{adj}(\operatorname{adj}(2 A))$, then the value of $|B|+$ trace $(B)$ equals :

A. 56
B. 132
C. 174
D. 280

**Answer:** D

<details><summary>Solution</summary>

$$ B = \operatorname{adj}(\operatorname{adj}(2A)) = \det(2A) \cdot (2A) $$

Since $ A $ is a $ 3 \times 3 $ matrix with

$$ \det(A) = \frac{1}{2}, $$

the determinant of $ 2A $ is computed as

$$ \det(2A) = 2^3 \det(A) = 8 \cdot \frac{1}{2} = 4. $$

Thus,

$$ B = 4 \cdot (2A) = 8A. $$

Now, compute the determinant and the trace of $ B $:

Determinant of $ B $:

$$ \det(B) = \det(8A) = 8^3 \det(A) = 512 \cdot \frac{1}{2} = 256. $$

Trace of $ B $:

$$ \operatorname{trace}(B) = \operatorname{trace}(8A) = 8 \cdot \operatorname{trace}(A) = 8 \cdot 3 = 24. $$

Finally, adding these results:

$$ \det(B) + \operatorname{trace}(B) = 256 + 24 = 280. $$

</details>

---

### Q63. (JEE MAIN 2025 · medium)

The number of singular matrices of order 2 , whose elements are from the set $\{2,3,6,9\}$, is __________.


**Answer:** 36

<details><summary>Solution</summary>

Let $A=\left[\begin{array}{ll}a & b \\ c & d\end{array}\right]$

for $A$ to be singular matrix

$$a d=b c$$

Case 1: exactly 1 number is used $\Rightarrow{ }^4 C_1$ ways

Case 2 : exactly 2 numbers is used $\Rightarrow{ }^4 C_2$ ways

Case 3 : exactly 3 numbers used $\Rightarrow$ none will be singular.

Case 4: exactly 4 numbers is used

$$\begin{aligned}
& \Rightarrow a b=c d \Rightarrow 2 \times 9=3 \times 6 \\
& \Rightarrow{ }^4 C_1 \times 2!=8 \text { matrix } .
\end{aligned}$$

$\therefore$ Total ways $\Rightarrow 4+6 \times 4+8=36$ matrices.

</details>

---

### Q64. (JEE MAIN 2025 · medium)

Let $A=\left[\begin{array}{ccc}\cos \theta & 0 & -\sin \theta \\ 0 & 1 & 0 \\ \sin \theta & 0 & \cos \theta\end{array}\right]$. If for some $\theta \in(0, \pi), A^2=A^T$, then the sum of the diagonal elements of the matrix $(\mathrm{A}+\mathrm{I})^3+(\mathrm{A}-\mathrm{I})^3-6 \mathrm{~A}$ is equal to _________ .


**Answer:** 6

<details><summary>Solution</summary>

Note that $A$ is orthogonal:

$$A A^T=A^T A=I \text { and } A^T=A^{-1}$$

Given $A^2=A^T$, then:

$$\begin{aligned}
& A^3=I \\
& \operatorname{Tr}(A+I)^3+(A-l)^3-6 A=\operatorname{Tr}\left(2 A^3+6 A-6 A\right) \\
& =\operatorname{Tr}\left(2 A^3\right)=\operatorname{Tr}(2 I) \\
& \left(\text { Using }(A+l)^3+(A-I)^3=2 A^3+6 A \text { and } 2 A^3=2 I\right)= \\
& 6
\end{aligned}$$

</details>

---

### Q65. (JEE MAIN 2025 · hard)

Let $I$ be the identity matrix of order $3 \times 3$ and for the matrix $A=\left[\begin{array}{ccc}\lambda & 2 & 3 \\ 4 & 5 & 6 \\ 7 & -1 & 2\end{array}\right],|A|=-1$. Let $B$ be the inverse of the matrix $\operatorname{adj}\left(\operatorname{Aadj}\left(A^2\right)\right)$. Then $|(\lambda \mathrm{B}+\mathrm{I})|$ is equal to______


**Answer:** 38OR-38

<details><summary>Solution</summary>

$$\begin{aligned}
& B=\left[\operatorname{adj}\left(A \operatorname{adj}\left(A^2\right)\right)\right]^{-1} \\
& \operatorname{Adj}\left(A^2\right)=(\operatorname{adj} A)^2 \Rightarrow A \operatorname{adj}\left(A^2\right)=A \operatorname{adj}(A) \cdot(\operatorname{adj} A) \\
& =A\left(|A| A^{-1}\right)^2=|A|^2\left(A^{-1}\right)=A^{-1} \\
& \Rightarrow B=\left(\operatorname{adj}\left(A^{-1}\right)\right)^{-1}=\left(\left|\left(A^{-1}\right)\right| A\right)^{-1}=\frac{A^{-1}}{-1}=-A^{-1} \\
& \Rightarrow B=-A^{-1}
\end{aligned}$$

$$\begin{aligned}
& |A|=-1=\left|\begin{array}{lll}
\lambda & 2 & 3 \\
4 & 5 & 6 \\
7 & -1 & 2
\end{array}\right|=-1 \Rightarrow \lambda=3 \\
& |3 B+I|=\left|I-3 A^{-1}\right|=\frac{|A|\left|I-3 A^{-1}\right|}{|A|}=\frac{|A-3 I|}{|A|} \\
& =\frac{|A-3 I|}{-1}=\frac{\left|\begin{array}{ccc}
0 & 2 & 3 \\
4 & 2 & 6 \\
7 & -1 & -1
\end{array}\right|}{-1}=38 \\
& \Rightarrow|3 B+I|=38
\end{aligned}$$

</details>

---

### Q66. (JEE MAIN 2025 · medium)

Let $S=\left\{m \in \mathbf{Z}: A^{m^2}+A^m=3 I-A^{-6}\right\}$, where $A=\left[\begin{array}{cc}2 & -1 \\ 1 & 0\end{array}\right]$. Then $n(S)$ is equal to __________.


**Answer:** 2

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& A=\left[\begin{array}{cc}
2 & -1 \\
1 & 0
\end{array}\right] \\
& A^2=\left[\begin{array}{ll}
3 & -2 \\
2 & -1
\end{array}\right], A^3=\left[\begin{array}{ll}
4 & -3 \\
3 & -2
\end{array}\right], A^4=\left[\begin{array}{ll}
5 & -4 \\
4 & -3
\end{array}\right]
\end{aligned}\\
&\text { and so on }\\
&\begin{aligned}
& \mathrm{A}^6=\left[\begin{array}{ll}
7 & -6 \\
6 & -5
\end{array}\right] \\
& \mathrm{A}^{\mathrm{m}}=\left[\begin{array}{cc}
\mathrm{m}+1 & -\mathrm{m} \\
\mathrm{~m} & -\mathrm{m}+1
\end{array}\right], \\
& \mathrm{A}^{\mathrm{m}^2}=\left[\begin{array}{cc}
\mathrm{m}^2+1 & -\mathrm{m}^2 \\
\mathrm{~m}^2 & -\left(\mathrm{m}^2-1\right)
\end{array}\right] \\
& \mathrm{A}^{\mathrm{m}^2}+\mathrm{A}^{\mathrm{m}}=3 \mathrm{I}-\mathrm{A}^{-6} \\
& {\left[\begin{array}{cc}
\mathrm{m}^2+1 & -\mathrm{m}^2 \\
\mathrm{~m}^2 & -\left(\mathrm{m}^2-1\right)
\end{array}\right]+\left[\begin{array}{cc}
\mathrm{m}+1 & -\mathrm{m} \\
\mathrm{~m} & -\mathrm{m}+1
\end{array}\right]}
\end{aligned}
\end{aligned}$$

$$\begin{aligned}
& =3\left[\begin{array}{ll}
1 & 0 \\
0 & 1
\end{array}\right]-\left[\begin{array}{ll}
-5 & 6 \\
-6 & 7
\end{array}\right] \\
& =\left[\begin{array}{ll}
8 & -6 \\
6 & -4
\end{array}\right] \\
& =\mathrm{m}^2+1+\mathrm{m}+1=8 \\
& =\mathrm{m}^2+\mathrm{m}-6=0 \Rightarrow \mathrm{~m}=-3,2 \\
& \mathrm{n}(\mathrm{~s})=2
\end{aligned}$$

</details>

---

### Q67. (JEE MAIN 2025 · hard)

Let M denote the set of all real matrices of order $3 \times 3$ and let $\mathrm{S}=\{-3,-2,-1,1,2\}$. Let

$$\begin{aligned}
& \mathrm{S}_1=\left\{\mathrm{A}=\left[a_{\mathrm{ij}}\right] \in \mathrm{M}: \mathrm{A}=\mathrm{A}^{\mathrm{T}} \text { and } a_{\mathrm{ij}} \in \mathrm{~S}, \forall \mathrm{i}, \mathrm{j}\right\}, \\
& \mathrm{S}_2=\left\{\mathrm{A}=\left[a_{\mathrm{ij}}\right] \in \mathrm{M}: \mathrm{A}=-\mathrm{A}^{\mathrm{T}} \text { and } a_{\mathrm{ij}} \in \mathrm{~S}, \forall \mathrm{i}, \mathrm{j}\right\}, \\
& \mathrm{S}_3=\left\{\mathrm{A}=\left[a_{\mathrm{ij}}\right] \in \mathrm{M}: a_{11}+a_{22}+a_{33}=0 \text { and } a_{\mathrm{ij}} \in \mathrm{~S}, \forall \mathrm{i}, \mathrm{j}\right\} .
\end{aligned}$$

If $n\left(S_1 \cup S_2 \cup S_3\right)=125 \alpha$, then $\alpha$ equls __________.


**Answer:** 1613

<details><summary>Solution</summary>

$$\left[\begin{array}{lll}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{array}\right]$$

No. of elements in $\mathrm{S}_1: \mathrm{A}=\mathrm{A}^{\mathrm{T}} \Rightarrow 5^3 \times 5^3$

No. of elements in $S_2: A=-A^T \Rightarrow 0$

since no zero in $\mathrm{S}_2$

No. of elements in $\mathrm{S}_3 \Rightarrow$

$\left.\begin{array}{c}a_{11}+a_{22}+a_{33}=0 \Rightarrow(1,2,-3) \Rightarrow 31 \\ \text { or } \\ (1,1,-2) \Rightarrow 3 \\ \text { or } \\ (-1,-1,2) \Rightarrow 3\end{array}\right\} \Rightarrow 12 \times 5^6$

$$\begin{aligned}
& \mathrm{n}\left(\mathrm{~S}_1 \cap \mathrm{~S}_3\right)=12 \times 5^3 \\
& \mathrm{n}\left(\mathrm{~S}_1 \cup \mathrm{~S}_2 \cup \mathrm{~S}_3\right)=5^6(1+12)-12 \times 5^3 \\
& \quad \Rightarrow 5^3 \times\left[13 \times 5^3-12\right]=125 \alpha \\
& \quad \alpha=1613
\end{aligned}$$

</details>

---

### Q68. (JEE MAIN 2025 · hard)

Let A be a $3 \times 3$ matrix such that $\mathrm{X}^{\mathrm{T}} \mathrm{AX}=\mathrm{O}$ for all nonzero $3 \times 1$ matrices $X=\left[\begin{array}{l}x \\ y \\ z\end{array}\right]$. If $\mathrm{A}\left[\begin{array}{l}1 \\ 1 \\ 1\end{array}\right]=\left[\begin{array}{c}1 \\ 4 \\ -5\end{array}\right], \mathrm{A}\left[\begin{array}{l}1 \\ 2 \\ 1\end{array}\right]=\left[\begin{array}{c}0 \\ 4 \\ -8\end{array}\right]$, and $\operatorname{det}(\operatorname{adj}(2(\mathrm{~A}+\mathrm{I})))=2^\alpha 3^\beta 5^\gamma, \alpha, \beta, \gamma \in N$, then $\alpha^2+\beta^2+\gamma^2$ is


**Answer:** 44

<details><summary>Solution</summary>

$$\begin{aligned}
& X^T A X=0 \\
& (x y z)\left(\begin{array}{lll}
a_1 & a_2 & a_3 \\
b_1 & b_2 & b_3 \\
c_1 & c_2 & c_3
\end{array}\right)\left(\begin{array}{l}
x \\
y \\
z
\end{array}\right)=0 \\
& (x y z)\left(\begin{array}{l}
a_1 x+a_2 y+a_3 z \\
b_1 x+b_2 y+b_3 z \\
c_1 x+c_2 y+c_3 z
\end{array}\right)=0
\end{aligned}$$

$$\begin{aligned}
& x\left(a_1 x+a_2 y+a_3 z\right)+y\left(b_1 x+b_2 y+b_3 z\right) \\
& +z\left(c_1 x+c_2 y+c_3 z\right)=0 \\
& a_1=0, b_2=0 c_3=0 \\
& a_2+b_1=0, a_3+c_1=0, b_3=c_2=0
\end{aligned}$$

$$\begin{aligned}
& A=\text { skew symm matrix } \\
& A=\left(\begin{array}{ccc}
0 & x & y \\
-x & 0 & z \\
-y & -z & 0
\end{array}\right) ; \quad A=\left(\begin{array}{l}
1 \\
1 \\
1
\end{array}\right)=\left(\begin{array}{l}
1 \\
4 \\
-5
\end{array}\right) \\
& \Rightarrow A=\left(\begin{array}{ccc}
0 & x & y \\
-x & 0 & z \\
-y & -z & 0
\end{array}\right)\left(\begin{array}{l}
1 \\
1 \\
1
\end{array}\right)=\left(\begin{array}{l}
1 \\
4 \\
-5
\end{array}\right)
\end{aligned}$$

$$\begin{aligned}
& x+y=1 \\
& -x+z=4 \\
& y+z=5 \\
& \left(\begin{array}{ccc}
0 & x & y \\
-x & 0 & z \\
-y & -z & 0
\end{array}\right)\left(\begin{array}{l}
1 \\
2 \\
1
\end{array}\right)=\left(\begin{array}{l}
1 \\
4 \\
-8
\end{array}\right)
\end{aligned}$$

$$\begin{array}{ll}
2 x+y=0 & x=-1 \\
-x+z=4 & y=2 \\
-y-2 z=-8 & z=3
\end{array}$$

$$\begin{aligned}
& A=\left(\begin{array}{ccc}
0 & -1 & 2 \\
1 & 0 & 3 \\
-2 & -3 & 0
\end{array}\right) \\
& 2(\mathrm{~A}+\mathrm{I})=\left(\begin{array}{ccc}
2 & -2 & 4 \\
2 & 2 & 6 \\
-2 & -6 & 2
\end{array}\right) \\
& 2(\mathrm{~A}+\mathrm{I})=120 \Rightarrow \operatorname{det}|\operatorname{adi}(2(\mathrm{~A}+\mathrm{I}))| \\
& =120^2=2^6 \cdot 3^2 \cdot 5^2 \\
& \alpha=6, \beta=2, \gamma=2
\end{aligned}$$

</details>

---

### Q69. (JEE MAIN 2025 · medium)

Let $A$ be a square matrix of order 3 such that $\operatorname{det}(A)=-2$ and $\operatorname{det}(3 \operatorname{adj}(-6 \operatorname{adj}(3 A)))=2^{m+n} \cdot 3^{m n}, m>n$. Then $4 m+2 n$ is equal to __________.


**Answer:** 34

<details><summary>Solution</summary>

$\begin{aligned} & \text { As } A \operatorname{adj} A=|A| I, \operatorname{det}(\lambda A)=\lambda^n \operatorname{det} A \\\\ & \operatorname{det}(3 \operatorname{adj}(-6 \operatorname{adj}(3 A)))=3^3 \operatorname{det}(\operatorname{adj}(-6 \operatorname{adj}(3 A))) \\\\ & =3^3(-6 \operatorname{adj}(3 A))^2 \\\\ & =3^3(-6)^6|3 A|^4 \\\\ & =3^9 2^6 \cdot 3^{12} \cdot(-2)^4 \\\\ & =3^{21} \cdot 2^{10}\end{aligned}$

Now comparing with given condition

$$ \begin{aligned} & 2^{m+n} 3^{m n}=2^{10} \cdot 3^{21} \\\\ & m+n=10, m n=21 \\\\ & \Rightarrow m=7, n=3(m>n) \\\\ & \therefore  4 m+2 n=28+6=34 \end{aligned} $$

</details>

---

### Q70. (JEE ADVANCED 2025 · hard)

Consider the matrix

$$ P = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}. $$

Let the transpose of a matrix $X$ be denoted by $X^T$. Then the number of $3 \times 3$ invertible matrices $Q$ with integer entries, such that

$$ Q^{-1} = Q^T \quad \text{and} \quad PQ = QP, $$

is

A. 32
B. 8
C. 16
D. 24

**Answer:** C

<details><summary>Solution</summary>

To find the number of $3 \times 3$ invertible matrices $Q$ with integer entries that satisfy both $Q^{-1} = Q^T$ and $PQ = QP$, consider the given matrix $P$:

$ P = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix} $

The condition $PQ = QP$ implies:

$ \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix} \begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix} = \begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix} \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix} $

This results in:

$ \begin{pmatrix} 2a & 2b & 2c \\ 2d & 2e & 2f \\ 3g & 3h & 3i \end{pmatrix} = \begin{pmatrix} 2a & 2b & 3c \\ 2d & 2e & 3f \\ 2g & 2h & 3i \end{pmatrix} $

From this, we derive that:

$ c = 0, \quad f = 0, \quad h = 0, \quad g = 0 $

Thus, the matrix $Q$ is of the form:

$ Q = \begin{pmatrix} a & b & 0 \\ c & d & 0 \\ 0 & 0 & e \end{pmatrix} $

Next, using the condition $Q^T = Q^{-1}$, we have the equation:

$ Q Q^T = I $

This results in:

$ \begin{pmatrix} a & b & 0 \\ c & d & 0 \\ 0 & 0 & i \end{pmatrix} \begin{pmatrix} a & c & 0 \\ b & d & 0 \\ 0 & 0 & i \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} $

This simplifies to:

$ \begin{pmatrix} a^2 + b^2 & ac + bd & 0 \\ ac + bd & c^2 + d^2 & 0 \\ 0 & 0 & i^2 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} $

From which we conclude:

$ a^2 + b^2 = 1, \quad ac + bd = 0, \quad c^2 + d^2 = 1, \quad i^2 = 1 $

Considering all possible integer solutions for these equations:

**Case I:** 

$(a, b) = (0, 1)$ or $(0, -1)$,

$(c, d) = (1, 0)$ or $(-1, 0)$

**Case II:** 

$(a, b) = (1, 0)$ or $(-1, 0)$,

$(c, d) = (0, 1)$ or $(0, -1)$

For each case, $e$ can be either 1 or -1 since $i^2=1$. Therefore, $e = \pm 1$.

Combining these options, we find a total of 16 possible matrices $Q$.

</details>

---

### Q71. (JEE ADVANCED 2025 · hard)

Let $I=\left(\begin{array}{ll}1 & 0 \\ 0 & 1\end{array}\right)$ and $P=\left(\begin{array}{ll}2 & 0 \\ 0 & 3\end{array}\right)$. Let $Q=\left(\begin{array}{ll}x & y \\ z & 4\end{array}\right)$ for some non-zero real numbers $x, y$, and $z$, for which there is a $2 \times 2$ matrix $R$ with all entries being non-zero real numbers, such that $Q R=R P$.
Then which of the following statements is (are) TRUE?

A. The determinant of $Q - 2I$ is zero
B. The determinant of $Q - 6I$ is 12
C. The determinant of $Q - 3I$ is 15
D. $yz = 2$

**Answer:** A

<details><summary>Solution</summary>

Let us consider the matrices given:

$ I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} $

$ P = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} $

$ Q = \begin{pmatrix} x & y \\ z & 4 \end{pmatrix} $

$ R = \begin{pmatrix} a & b \\ c & d \end{pmatrix} $

where $ x, y, z, a, b, c, d $ are non-zero real numbers. We aim to verify properties of matrix $ Q $ given the relation $ Q R = R P $.

Steps and Calculations

**Matrix Equation Analysis:**

Given $ Q R = R P $, we equate both sides:

$    \begin{pmatrix} a x + c y & b x + d y \\ a z + 4c & b z + 4d \end{pmatrix} = \begin{pmatrix} 2a & 3b \\ 2c & 3d \end{pmatrix}    $

From the matrix equality, we derive the following key equations:

$ a x + c y = 2a $

$ b x + d y = 3b $

$ a z + 4c = 2c $

$ b z + 4d = 3d $

**Determinant Condition:**

Comparing the equations:

Set $ a z = -2c $ and $ b z = -d $, resulting in $ \frac{a}{b} = \frac{2c}{d} $.

The requirement $ |R| \neq 0 $ implies $ |P| = |Q| $. So, equating determinants gives us:

$      |P| = |Q| \Rightarrow 6 = 4x - yz \quad \text{(Equation 1)}      $

**Condition for Non-Trivial Solutions:**

From:

$ a(x - z) + c y = 0 $ 

$ a z + 2c = 0 $

implies a non-trivial solution matrix must have:

$    \left|\begin{array}{cc} x-2 & y \\ z & 2 \end{array}\right| = 0 \Rightarrow 2x - yz = 4 \quad \text{(Equation 2)}    $

**Solve for $ x $, $ yz $:**

Solving Equations 1 and 2:

$ 4x - yz = 6 $ 

$ 2x - yz = 4 $

Subtract the second from the first:

$    (4x - yz) - (2x - yz) = 6 - 4 \Rightarrow 2x = 2 \Rightarrow x = 1    $

Plugging $ x = 1 $ back, we find:

$    4(1) - yz = 6 \Rightarrow 4 - yz = 6 \Rightarrow yz = -2    $

**Verify Determinants:**

**For $ Q - 2I $:**

$      |Q - 2I| = \left|\begin{array}{cc} x-2 & y \\ z & 2 \end{array}\right| = 2x - yz = 0      $

**For $ Q - 6I $:**

$      |Q - 6I| = \left|\begin{array}{cc} x-6 & y \\ z & -2 \end{array}\right| = -2x + 12 - yz = 12      $

**For $ Q - 3I $:**

$      |Q - 3I| = \left|\begin{array}{cc} x-3 & y \\ z & 1 \end{array}\right| = x - 3 - yz = 0      $

Therefore, using the derived values, the statements for the determinants align correctly. The findings are:

$ |Q - 2I| = 0 $

$ |Q - 6I| = 12 $

$ yz = -2 $

These calculations validate the conditions for matrix $ Q $ concerning the predefined matrix properties.

</details>

---

### Q72. (JEE MAIN 2024 · medium)

Let $$B=\left[\begin{array}{ll}1 & 3 \\ 1 & 5\end{array}\right]$$ and $$A$$ be a $$2 \times 2$$ matrix such that $$A B^{-1}=A^{-1}$$. If $$B C B^{-1}=A$$ and $$C^4+\alpha C^2+\beta I=O$$, then $$2 \beta-\alpha$$ is equal to

A. 16
B. 10
C. 8
D. 2

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& B=\left[\begin{array}{ll}
1 & 3 \\
1 & 5
\end{array}\right] \\
& A B^{-1}=A^{-1} \\
& \Rightarrow A^2=B
\end{aligned}$$

Also, $$B C B^{-1}=A$$

$$\begin{aligned}
\Rightarrow C & =B^{-1} A B \\
\Rightarrow C^4 & =\left(B^{-1} A B\right)\left(B^{-1} A B\right)\left(B^{-1} A B\right)\left(B^{-1} A B\right) \\
& =B^{-1} A^4 B \\
& =B^{-1} B^2 B \\
\Rightarrow \quad C^4 & =B^2
\end{aligned}$$

Also, $$C^2=\left(B^{-1} A B\right)\left(B^{-1} A B\right)$$

$$\begin{aligned}
& =B^{-1} A^2 B \\
& =B^{-1} B B
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow C^2=B \\
& \Rightarrow C^4+\alpha C^2+\beta I=0 \\
& \Rightarrow B^2+\alpha B+\beta I=0 \\
& B^2=\left[\begin{array}{ll}
1 & 3 \\
1 & 5
\end{array}\right]\left[\begin{array}{ll}
1 & 3 \\
1 & 5
\end{array}\right]=\left[\begin{array}{ll}
4 & 18 \\
6 & 28
\end{array}\right] \\
& \Rightarrow\left[\begin{array}{ll}
4 & 18 \\
6 & 28
\end{array}\right]+\alpha\left[\begin{array}{ll}
1 & 3 \\
1 & 5
\end{array}\right]+\left[\begin{array}{ll}
\beta & 0 \\
0 & \beta
\end{array}\right]=\left[\begin{array}{ll}
0 & 0 \\
0 & 0
\end{array}\right] \\
& \Rightarrow 4+\alpha+\beta=0
\end{aligned}$$

and $$18+3 \alpha=0$$

$$\begin{aligned}
& \Rightarrow \alpha=-6 \\
& \Rightarrow \beta=2 \\
& \Rightarrow 2 \beta-\alpha=10
\end{aligned}$$

</details>

---

### Q73. (JEE MAIN 2024 · medium)

Let $$\lambda, \mu \in \mathbf{R}$$. If the system of equations

$$\begin{aligned}
& 3 x+5 y+\lambda z=3 \\
& 7 x+11 y-9 z=2 \\
& 97 x+155 y-189 z=\mu
\end{aligned}$$

has infinitely many solutions, then $$\mu+2 \lambda$$ is equal to :

A. 24
B. 25
C. 27
D. 22

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& 3 x+5 y+\lambda z=3 \\
& 7 x+11 y-9 z=2 \\
& 97 x+155 y-189 z=\mu
\end{aligned}$$

$$\begin{aligned}
& {\left[\begin{array}{ccc}
3 & 5 & \lambda \\
7 & 11 & -9 \\
97 & 155 & -189
\end{array}\right]\left[\begin{array}{l}
x \\
y \\
z
\end{array}\right]=\left[\begin{array}{l}
3 \\
2 \\
\mu
\end{array}\right]} \\
& A X=B \\
& X=A^{-1} B \\
& X=\frac{\operatorname{adj} A}{|A|} B
\end{aligned}$$

For Infinitely many solution

$$\begin{aligned}
& |A|=0 \text { and }(\operatorname{adj} A) B=0 \\
& \left|\begin{array}{ccc}
3 & 5 & \lambda \\
7 & 11 & -9 \\
97 & 155 & -189
\end{array}\right|=0 \\
& -2052+2250+18 \lambda=0 \\
& \Rightarrow \lambda=-11 \\
& \operatorname{adj} A=\left[\begin{array}{ccc}
-684 & -760 & 76 \\
450 & 500 & -50 \\
18 & 20 & -2
\end{array}\right] \\
& (\operatorname{adj} A) B=\left[\begin{array}{ccc}
684 & -760 & 76 \\
450 & 500 & -50 \\
18 & 20 & -2
\end{array}\right]\left[\begin{array}{l}
3 \\
2 \\
\mu
\end{array}\right]=\left[\begin{array}{l}
0 \\
0 \\
0
\end{array}\right] \\
& \Rightarrow 54+40-2 \mu=0 \\
& \Rightarrow 2 \mu=94 \\
& \Rightarrow \mu=47 \\
& \Rightarrow \mu+2 \lambda=25
\end{aligned}$$

</details>

---

### Q74. (JEE MAIN 2024 · medium)

If $$\alpha \neq \mathrm{a}, \beta \neq \mathrm{b}, \gamma \neq \mathrm{c}$$ and $$\left|\begin{array}{lll}\alpha & \mathrm{b} & \mathrm{c} \\ \mathrm{a} & \beta & \mathrm{c} \\ \mathrm{a} & \mathrm{b} & \gamma\end{array}\right|=0$$, then $$\frac{\mathrm{a}}{\alpha-\mathrm{a}}+\frac{\mathrm{b}}{\beta-\mathrm{b}}+\frac{\gamma}{\gamma-\mathrm{c}}$$ is equal to :

A. 2
B. 3
C. 1
D. 0

**Answer:** D

<details><summary>Solution</summary>

$$\left|\begin{array}{lll}
\alpha & b & c \\
a & \beta & c \\
a & b & \gamma
\end{array}\right|=0$$

$$\begin{aligned}
& R_1 \rightarrow R_1-R_2, R_2 \rightarrow R_2-R_3 \\
& \Rightarrow\left|\begin{array}{ccc}
\alpha-a & b-\beta & 0 \\
0 & \beta-b & c-\gamma \\
a & b & \gamma
\end{array}\right|=0
\end{aligned}$$

Take $$\alpha$$-a, $$\beta$$-b, $$\gamma$$-c common from column-1, 2 and 3 respectively

$$\begin{aligned}
& (\alpha-a)(\beta-b)(\gamma-c)\left|\begin{array}{ccc}
1 & -1 & 0 \\
0 & 1 & -1 \\
\frac{a}{\alpha-a} & \frac{b}{\beta-b} & \frac{\gamma}{\gamma-c}
\end{array}\right|=0 \\
& \Rightarrow \frac{\gamma}{\gamma-c}+\frac{b}{\beta-b}+\frac{a}{\alpha-a}=0
\end{aligned}$$

</details>

---

### Q75. (JEE MAIN 2024 · medium)

If the system of equations $$x+4 y-z=\lambda, 7 x+9 y+\mu z=-3,5 x+y+2 z=-1$$ has infinitely many solutions, then $$(2 \mu+3 \lambda)$$ is equal to :

A. $$-2$$
B. 2
C. 3
D. $$-3$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& x+4 y-z=\lambda \\
& 7 x+9 y+\mu z=-3 \\
& 5 x+y+2 z=-1 \\
& {\left[\begin{array}{ccc}
1 & 4 & -1 \\
7 & 9 & \mu \\
5 & 1 & 2
\end{array}\right]\left[\begin{array}{l}
x \\
y \\
z
\end{array}\right]=\left[\begin{array}{c}
\lambda \\
-3 \\
-1
\end{array}\right]} \\
& A=\left[\begin{array}{lll}
1 & 4 & -1 \\
7 & 9 & \mu \\
5 & 1 & 2
\end{array}\right], B=\left[\begin{array}{c}
\lambda \\
-3 \\
-1
\end{array}\right] \\
& A X=B \\
& X=A^{-1} B \\
& \quad=\frac{\operatorname{adj} A}{|A|} B
\end{aligned}$$

If $$|A|=0$$ and $$(\operatorname{adj} A) \cdot B=0$$, system has infinitely many solutions.

$$\begin{aligned}
& |A|=18-\mu-4(14-5 \mu)-1(7-45)=0 \\
& \Rightarrow 18-\mu-56+20 \mu+38=0 \\
& \Rightarrow 19 \mu=0 \\
& \Rightarrow \mu=0 \\
& \text { Also adjA }=\left[\begin{array}{ccc}
18 & -9 & 9 \\
-14 & 7 & -7 \\
-38 & 19 & -19
\end{array}\right] \\
& (\text { adj } A) \cdot B=0 \\
& {\left[\begin{array}{ccc}
18 & -9 & 9 \\
-14 & 7 & -7 \\
-38 & 19 & -19
\end{array}\right]\left[\begin{array}{c}
\lambda \\
-3 \\
-1
\end{array}\right]=\left[\begin{array}{l}
0 \\
0 \\
0
\end{array}\right]} \\
& 18 \lambda+27-9=0 \\
& \Rightarrow 18 \lambda=-18 \\
& \Rightarrow \lambda=-1 \\
& \Rightarrow 2 \mu+3 \lambda=3(-1)=-3
\end{aligned}$$

</details>

---

### Q76. (JEE MAIN 2024 · medium)

Let $$A=\left[\begin{array}{lll}2 & a & 0 \\ 1 & 3 & 1 \\ 0 & 5 & b\end{array}\right]$$. If $$A^3=4 A^2-A-21 I$$, where $$I$$ is the identity matrix of order $$3 \times 3$$, then $$2 a+3 b$$ is equal to

A. $$-10$$
B. $$-12$$
C. $$-13$$
D. $$-9$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& |A-\lambda I|=0 \\
& \left|\begin{array}{ccc}
2-\lambda & a & 0 \\
1 & 3-\lambda & 1 \\
0 & 5 & b-\lambda
\end{array}\right|=0 \\
& (2-\lambda)[(3-\lambda)(b-\lambda)-5]-a[b-\lambda-0]+0=0 \\
& (2-\lambda)\left[3 b-3 \lambda-b \lambda+\lambda^2-5\right]-a b+a \lambda=0 \\
& \lambda^3-(b+5) \lambda^2+(1-a+5 b) \lambda+(10-6 b+a b)=0 \\
& A^3-(b+5) A^2+(1-a+5 b) A+(10-6 b+a b) I=0 \\
& \Rightarrow \mathrm{b}+5=4,1-a+5 b=1,10-6 b+a b=21 \\
& \Rightarrow a=-5, b=-1 \\
& \Rightarrow 2 a+3 b=-13
\end{aligned}$$

</details>

---

### Q77. (JEE MAIN 2024 · medium)

If $$A$$ is a square matrix of order 3 such that $$\operatorname{det}(A)=3$$ and $$\operatorname{det}\left(\operatorname{adj}\left(-4 \operatorname{adj}\left(-3 \operatorname{adj}\left(3 \operatorname{adj}\left((2 \mathrm{~A})^{-1}\right)\right)\right)\right)\right)=2^{\mathrm{m}} 3^{\mathrm{n}}$$, then $$\mathrm{m}+2 \mathrm{n}$$ is equal to :

A. 2
B. 4
C. 3
D. 6

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& |A|=3 \\
& \left|\operatorname{adj}\left(-4 \operatorname{adj}\left(-3 \operatorname{adj}\left(3 \operatorname{adj}(2 A)^{-1}\right)\right)\right)\right| \\
& =\left|-4 \operatorname{adj}\left(-3 \operatorname{adj}\left(3 \operatorname{adj}\left((2 A)^{-1}\right)\right)\right)\right|^2
\end{aligned}$$

$$\begin{aligned}
& =4^6\left|-3 \operatorname{adj}\left(\operatorname{aadj}\left((2 A)^{-1}\right)\right)\right|^4 \\
& =4^6 \cdot 3^{12}\left|\operatorname{aadj}\left((2 A)^{-1}\right)\right|^8 \\
& =4^6 \cdot 3^{12} \cdot 3^{24}\left|(2 A)^{-1}\right|^{16} \\
& =4^6 \cdot 3^{36} 2^{-48}\left|A^{-1}\right|^{16} \\
& =\frac{2^{-36} 3^{36}}{3^{16}}=2^{-36} 3^{20} \\
& m=-36 \\
& n=20 \\
& m+2 n=4
\end{aligned}$$

</details>

---

### Q78. (JEE MAIN 2024 · easy)

For $$\alpha, \beta \in \mathbb{R}$$ and a natural number $$n$$, let $$A_r=\left|\begin{array}{ccc}r & 1 & \frac{n^2}{2}+\alpha \\ 2 r & 2 & n^2-\beta \\ 3 r-2 & 3 & \frac{n(3 n-1)}{2}\end{array}\right|$$. Then $$2 A_{10}-A_8$$ is

A. $$4 \alpha+2 \beta$$
B. 0
C. $$2 n$$
D. $$2 \alpha+4 \beta$$

**Answer:** A

<details><summary>Solution</summary>

We are given a determinant $A_r$ defined as:

$$A_r=\left|\begin{array}{ccc}r & 1 & \frac{n^2}{2}+\alpha \\ 2 r & 2 & n^2-\beta \\ 3 r-2 & 3 & \frac{n(3 n-1)}{2}\end{array}\right|$$

We need to find the value of $2 A_{10} - A_8$.

Let's calculate the determinant $A_r$. We can use properties of determinants or expand it directly. A helpful trick is to use row operations to simplify the determinant before expanding. Let's perform the following row operations:

Replace Row 2 with (Row 2) - 2 $\times$ (Row 1)

Replace Row 3 with (Row 3) - 3 $\times$ (Row 1)

The determinant becomes:

$$A_r=\left|\begin{array}{ccc}r & 1 & \frac{n^2}{2}+\alpha \\ 2 r - 2r & 2 - 2(1) & (n^2-\beta) - 2(\frac{n^2}{2}+\alpha) \\ (3 r-2) - 3r & 3 - 3(1) & \frac{n(3 n-1)}{2} - 3(\frac{n^2}{2}+\alpha)\end{array}\right|$$

Let's simplify the entries in the new rows:

Row 2:

First element: $2r - 2r = 0$

Second element: $2 - 2 = 0$

Third element: $(n^2-\beta) - 2(\frac{n^2}{2}+\alpha) = n^2 - \beta - n^2 - 2\alpha = -2\alpha - \beta$

Row 3:

First element: $(3r-2) - 3r = -2$

Second element: $3 - 3 = 0$

Third element: $\frac{n(3 n-1)}{2} - 3(\frac{n^2}{2}+\alpha) = \frac{3n^2 - n}{2} - \frac{3n^2}{2} - 3\alpha = \frac{3n^2 - n - 3n^2}{2} - 3\alpha = -\frac{n}{2} - 3\alpha$

So the determinant simplifies to:

$$A_r=\left|\begin{array}{ccc}r & 1 & \frac{n^2}{2}+\alpha \\ 0 & 0 & -2\alpha - \beta \\ -2 & 0 & -\frac{n}{2} - 3\alpha\end{array}\right|$$

Now, we can easily calculate this determinant by expanding along the second column, since it has two zeros. The expansion along the second column is:

$$A_r = -1 \cdot \left|\begin{array}{cc} 0 & -2\alpha - \beta \\ -2 & -\frac{n}{2} - 3\alpha \end{array}\right|$$

$$A_r = -1 \cdot \left( (0) \times (-\frac{n}{2} - 3\alpha) - (-2) \times (-2\alpha - \beta) \right)$$

$$A_r = -1 \cdot \left( 0 - (4\alpha + 2\beta) \right)$$

$$A_r = -1 \cdot (-4\alpha - 2\beta)$$

$$A_r = 4\alpha + 2\beta$$

Notice that the value of the determinant $A_r$ does not depend on $r$ at all! It's a constant value determined by $\alpha$ and $\beta$.

Now we need to find the value of $2 A_{10} - A_8$.

Since $A_r = 4\alpha + 2\beta$ for any value of $r$, we have:

$A_{10} = 4\alpha + 2\beta$

$A_8 = 4\alpha + 2\beta$

So, $2 A_{10} - A_8 = 2 (4\alpha + 2\beta) - (4\alpha + 2\beta)$

$2 A_{10} - A_8 = 8\alpha + 4\beta - 4\alpha - 2\beta$

$2 A_{10} - A_8 = (8\alpha - 4\alpha) + (4\beta - 2\beta)$

$2 A_{10} - A_8 = 4\alpha + 2\beta$

The value of the expression $2 A_{10} - A_8$ is $4\alpha + 2\beta$.

</details>

---

### Q79. (JEE MAIN 2024 · medium)

The values of $$m, n$$, for which the system of equations

$$\begin{aligned}
& x+y+z=4, \\
& 2 x+5 y+5 z=17, \\
& x+2 y+\mathrm{m} z=\mathrm{n}
\end{aligned}$$

has infinitely many solutions, satisfy the equation :

A. $$\mathrm{m}^2+\mathrm{n}^2-\mathrm{m}-\mathrm{n}=46$$
B. $$\mathrm{m}^2+\mathrm{n}^2+\mathrm{mn}=68$$
C. $$\mathrm{m}^2+\mathrm{n}^2-\mathrm{mn}=39$$
D. $$\mathrm{m}^2+\mathrm{n}^2+\mathrm{m}+\mathrm{n}=64$$

**Answer:** C

<details><summary>Solution</summary>

The given system of linear equations can be represented as,

$$\begin{aligned}
& \left(\begin{array}{ccc|c}
1 & 1 & 1 & 4 \\
2 & 5 & 5 & 17 \\
1 & 2 & m & n
\end{array}\right) \\
& \sim\left(\begin{array}{ccc|c}
1 & 1 & 1 & 4 \\
0 & 3 & 3 & 9 \\
0 & 1 & m-1 & n-4
\end{array}\right) \\
& \sim\left(\begin{array}{ccc|c}
1 & 1 & 1 & 4 \\
0 & 1 & 1 & 3 \\
0 & 0 & m-2 & n-7
\end{array}\right)
\end{aligned}$$

$$\because$$ System of equations has infinitely many solutions

$$\therefore m=2 \& n=7$$

Which satisfy equation given in option (1).

$$\text { (i.e., } 2^2+7^2-14=39 \text { ) }$$

</details>

---

### Q80. (JEE MAIN 2024 · medium)

Let $$\alpha \beta \neq 0$$ and $$A=\left[\begin{array}{rrr}\beta & \alpha & 3 \\ \alpha & \alpha & \beta \\ -\beta & \alpha & 2 \alpha\end{array}\right]$$. If $$B=\left[\begin{array}{rrr}3 \alpha & -9 & 3 \alpha \\ -\alpha & 7 & -2 \alpha \\ -2 \alpha & 5 & -2 \beta\end{array}\right]$$ is the matrix of cofactors of the elements of $$A$$, then $$\operatorname{det}(A B)$$ is equal to :

A. 64
B. 343
C. 125
D. 216

**Answer:** D

<details><summary>Solution</summary>

$$A=\left[\begin{array}{ccc}
\beta & \alpha & 3 \\
\alpha & \alpha & \beta \\
-\beta & \alpha & 2 \alpha
\end{array}\right], B=\left[\begin{array}{ccc}
3 \alpha & -9 & 3 \alpha \\
-\alpha & 7 & -2 \alpha \\
-2 \alpha & 5 & -2 \beta
\end{array}\right]$$

Cofactor of $$A$$-matrix is

$$=\left[\begin{array}{ccc}
2 \alpha^2-\alpha \beta & -\left(2 \alpha^2+\beta^2\right) & \alpha^2+\alpha \beta \\
-\left(2 \alpha^2-3 \alpha\right) & (2 \alpha \beta+3 \beta) & -(2 \alpha \beta) \\
\alpha \beta-3 \alpha & -\left(\beta^2-3 \alpha\right) & \beta \alpha-\alpha^2
\end{array}\right]$$

which is equal to matrix $$B$$

So, by comparing elements of two matrix

$$\begin{aligned}
& \Rightarrow \alpha \beta-3 \alpha=-2 \alpha \\
& \Rightarrow \alpha \beta-\alpha=0 \\
& \Rightarrow \alpha(\beta-1)=0 \\
& \Rightarrow \alpha=0 \text { or } \beta=1[\because \alpha \text { cannot be } 0] \\
& \Rightarrow \beta=1 \\
& \text { and }-\beta^2+3 \alpha=5 \\
& \Rightarrow 3 \alpha=6 \\
& \Rightarrow \alpha=2 \\
& A=\left[\begin{array}{ccc}
1 & 2 & 3 \\
2 & 2 & 1 \\
-1 & 2 & 4
\end{array}\right] \\
& \operatorname{Det}(A B)=|A||B|=|A|\left|(\operatorname{adj} A)^{\top}\right| \\
& =|A| \cdot|A|^2 \\
& =|A|^3 \\
& =(6-18+18)^3 \\
& =6^3 \\
& =216 \\
\end{aligned}$$

</details>

---

### Q81. (JEE MAIN 2024 · medium)

Let A and B be two square matrices of order 3 such that $$\mathrm{|A|=3}$$ and $$\mathrm{|B|=2}$$. Then $$|\mathrm{A}^{\mathrm{T}} \mathrm{A}(\operatorname{adj}(2 \mathrm{~A}))^{-1}(\operatorname{adj}(4 \mathrm{~B}))(\operatorname{adj}(\mathrm{AB}))^{-1} \mathrm{AA}^{\mathrm{T}}|$$ is equal to :

A. 32
B. 81
C. 64
D. 108

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& |A|=3 \\
& |B|=2 \\
& \left.\left|A^T\right||A| \mid(\operatorname{adj}(2 A))^{-1}\|\operatorname{adj}(4 B)\|(\operatorname{adj}(A B))^{-1}\right)|A|\left|A^T\right| \\
& 3 \cdot 3 \frac{1}{64 \cdot 9}(64)^2 \cdot 4 \cdot \frac{1}{9 \cdot 4} 3 \cdot 3 \\
& =64
\end{aligned}$$

</details>

---

### Q82. (JEE MAIN 2024 · medium)

If the system of equations

$$\begin{array}{r}
11 x+y+\lambda z=-5 \\
2 x+3 y+5 z=3 \\
8 x-19 y-39 z=\mu
\end{array}$$

has infinitely many solutions, then $$\lambda^4-\mu$$ is equal to :

A. 51
B. 45
C. 47
D. 49

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& 11 x+y+\lambda z=-5 \\
& 2 x+3 y+5 z=3 \\
& 8 x-19 y-39 z=\mu \\
& \Delta=0 \Rightarrow\left|\begin{array}{ccc}
11 & 1 & \lambda \\
2 & 3 & 5 \\
8 & -19 & -39
\end{array}\right|=0 \\
& 11(-39.3+19.5)-1(-39.2-40)+\lambda(-38-24)=0 \\
& =11(-117+95)-1(-118)-62 \lambda=0 \\
& =-242+118=62 \lambda \\
& \Rightarrow \lambda=-2 \\
& \Delta 2=0 \\
& \Rightarrow\left|\begin{array}{ccc}
11 & 1 & -5 \\
2 & 3 & 3 \\
8 & -19 & \mu
\end{array}\right|=0
\end{aligned}$$

$$\begin{aligned}
& 11(3 \mu+57)-1(2 \mu-24)-5(-38-24)=0 \\
& 33 \mu+627-2 \mu+24+310=0 \\
& \mu=-31 \\
& \Rightarrow \lambda^4-31 \\
& =16+31 \\
& =47
\end{aligned}$$

</details>

---

### Q83. (JEE MAIN 2024 · medium)

Let $$A=\left[\begin{array}{ll}1 & 2 \\ 0 & 1\end{array}\right]$$ and $$B=I+\operatorname{adj}(A)+(\operatorname{adj} A)^2+\ldots+(\operatorname{adj} A)^{10}$$.
Then, the sum of all the elements of the matrix $$B$$ is:

A. $$-$$110
B. 22
C. $$-$$124
D. $$-$$88

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \operatorname{adj}(A)=\left[\begin{array}{ll}
1 & -2 \\
0 & 1
\end{array}\right] \\
& (\operatorname{adj} A)^2=\left[\begin{array}{ll}
1 & -4 \\
0 & 1
\end{array}\right] \\
& (\operatorname{adj} A)^3=\left[\begin{array}{cc}
1 & -6 \\
0 & 1
\end{array}\right] \\
& (\operatorname{adj} A)^4=\left[\begin{array}{cc}
1 & -8 \\
0 & 1
\end{array}\right] \\
& (\operatorname{adj} A)^r=\left[\begin{array}{cc}
1 & (-2 r) \\
0 & 1
\end{array}\right]
\end{aligned}$$

$$\begin{aligned}
& B=\sum_{r=0}^{10}(\operatorname{adj} A)^r=\left[\begin{array}{ll}
\sum_\limits{r=0}^{10} 1 & \sum_\limits{r=0}^{10}(-2 r) \\
\sum_\limits{r=0}^{10}(0) & \sum_\limits{r=0}^{10}(1)
\end{array}\right] \\
& B=\left[\begin{array}{cc}
11 & -110 \\
0 & 11
\end{array}\right]
\end{aligned}$$

$$\text { Sum of elements }=-110+11+11=-88$$

</details>

---

### Q84. (JEE MAIN 2024 · medium)

Let $$\alpha \in(0, \infty)$$ and $$A=\left[\begin{array}{lll}1 & 2 & \alpha \\ 1 & 0 & 1 \\ 0 & 1 & 2\end{array}\right]$$. If $$\operatorname{det}\left(\operatorname{adj}\left(2 A-A^T\right) \cdot \operatorname{adj}\left(A-2 A^T\right)\right)=2^8$$, then $$(\operatorname{det}(A))^2$$ is equal to:

A. 16
B. 36
C. 49
D. 1

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \left|\operatorname{adj}\left(A-2 A^T\right) \cdot \operatorname{adj}\left(2 A-A^T\right)\right|=2^8 \\
& P=A-2 A^{\top} \\
& Q=2 A^T-A \Rightarrow Q^T=2 A^T-A=-P \\
& |\operatorname{adj}(P) \operatorname{adj}(Q)| \Rightarrow|P Q|=-2^4 \\
& \Rightarrow|P|(-|P|)=-2^4 \Rightarrow|P|=4 \text { and }|Q|=-4 \\
& \left|A-2 A^T\right|=4 \\
& A-2 A^T=\left[\begin{array}{lll}
1 & 2 & \alpha \\
1 & 0 & 1 \\
0 & 1 & 2
\end{array}\right]-2\left[\begin{array}{lll}
1 & 1 & 0 \\
2 & 0 & 1 \\
\alpha & 1 & 2
\end{array}\right]=\left[\begin{array}{ccc}
-1 & 0 & \alpha \\
-3 & 0 & -1 \\
-2 \alpha & -1 & -2
\end{array}\right] \\
& \Rightarrow\left|A-2 A^T\right|=1+3 \alpha=4 \Rightarrow \alpha=1 \Rightarrow|A|=-4 \\
& \Rightarrow|A|^2=16
\end{aligned}$$

</details>

---

### Q85. (JEE MAIN 2024 · medium)

If the system of equations

$$\begin{aligned}
& x+(\sqrt{2} \sin \alpha) y+(\sqrt{2} \cos \alpha) z=0 \\
& x+(\cos \alpha) y+(\sin \alpha) z=0 \\
& x+(\sin \alpha) y-(\cos \alpha) z=0
\end{aligned}$$

has a non-trivial solution, then $$\alpha \in\left(0, \frac{\pi}{2}\right)$$ is equal to :

A. $$\frac{5 \pi}{24}$$
B. $$\frac{11 \pi}{24}$$
C. $$\frac{7 \pi}{24}$$
D. $$\frac{3 \pi}{4}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& x+(\sqrt{2} \sin \alpha) y+(\sqrt{2} \cos \alpha) z=0 \\
& x+(\cos \alpha) y+(\sin \alpha) z=0 \\
& x+(\sin \alpha) y-(\cos \alpha) z=0
\end{aligned}$$

$$\because$$ Non-trivial solution

$$\Rightarrow D=0$$

$$\begin{aligned}
& \left|\begin{array}{ccc}
1 & \sqrt{2} \sin \alpha & \sqrt{2} \cos \\
1 & \cos \alpha & \sin \alpha \\
1 & \sin \alpha & -\cos \alpha
\end{array}\right|=0 \\
& 1{\left[ { - {{\cos }^2}\alpha  - \sin \alpha } \right]^{ - 1}}\left[ { - \sqrt 2 \sin \alpha \cos \alpha  - \sqrt 2 \sin \alpha \cos \alpha } \right] + 1\left[ {\sqrt 2 {{\sin }^2}\alpha  - \sqrt 2 {{\cos }^2}\alpha } \right] = 0 \\
\end{aligned}$$

$$\begin{aligned}
& -1+2 \sqrt{2} \sin \alpha \cos \alpha+\sqrt{2}\left(\sin ^2 \alpha-\cos ^2 \alpha\right)=0 \\
& \sqrt{2} \sin 2 \alpha-\sqrt{2} \cos 2 \alpha=1 \\
& \frac{\sin 2 \alpha}{\sqrt{2}}-\frac{\cos 2 \alpha}{\sqrt{2}}=\frac{1}{2} \\
& \sin \left(2 \alpha-\frac{\pi}{4}\right)=\sin \frac{\pi}{6} \\
& \Rightarrow 2 \alpha-\frac{\pi}{4}=n \pi+(-1)^n \frac{\pi}{6} \text { for } n=0 \\
& \Rightarrow \alpha=\frac{5 \pi}{24}
\end{aligned}$$

</details>

---

### Q86. (JEE MAIN 2024 · medium)

Let the system of equations $x+2 y+3 z=5,2 x+3 y+z=9,4 x+3 y+\lambda z=\mu$ have infinite number of solutions. Then $\lambda+2 \mu$ is equal to :

A. 22
B. 17
C. 15
D. 28

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& x+2 y+3 z=5 \\\\
& 2 x+3 y+z=9 \\\\
& 4 x+3 y+\lambda z=\mu
\end{aligned}
$$

For infinite following $\Delta=\Delta_1=\Delta_2=\Delta_3=0$

$\begin{aligned} & \Delta=\left|\begin{array}{lll}1 & 2 & 3 \\ 2 & 3 & 1 \\ 4 & 3 & \lambda\end{array}\right|=0 \Rightarrow \lambda=-13 \\\\ & \Delta_1=\left|\begin{array}{llc}5 & 2 & 3 \\ 9 & 3 & 1 \\ \mu & 3 & -13\end{array}\right|=0 \Rightarrow \mu=15 \\\\ & \Delta_2=\left|\begin{array}{ccc}1 & 5 & 3 \\ 2 & 9 & 1 \\ 4 & 15 & -13\end{array}\right|=0\end{aligned}$

$$
\Delta_3=\left|\begin{array}{ccc}
1 & 2 & 5 \\
2 & 3 & 9 \\
4 & 3 & 15
\end{array}\right|=0
$$

For $\lambda=-13, \mu=15$ system of equation has infinite solution hence $\lambda+2 \mu=17$

</details>

---

### Q87. (JEE MAIN 2024 · medium)

If $\mathrm{A}=\left[\begin{array}{cc}\sqrt{2} & 1 \\ -1 & \sqrt{2}\end{array}\right], \mathrm{B}=\left[\begin{array}{ll}1 & 0 \\ 1 & 1\end{array}\right], \mathrm{C}=\mathrm{ABA}^{\mathrm{T}}$ and $\mathrm{X}=\mathrm{A}^{\mathrm{T}} \mathrm{C}^2 \mathrm{~A}$, then $\operatorname{det} \mathrm{X}$ is equal to :

A. 243
B. 729
C. 27
D. 891

**Answer:** B

<details><summary>Solution</summary>

The solution involves understanding matrix operations and properties such as multiplication, transpose, and determinant. Given $\mathrm{A}$, $\mathrm{B}$, and that $\mathrm{C} = \mathrm{ABA}^{\mathrm{T}}$, and $\mathrm{X} = \mathrm{A}^{\mathrm{T}} \mathrm{C}^2 \mathrm{A}$, we find $\operatorname{det} \mathrm{X}$ as follows:

First, we express $|\mathrm{C}|$, the determinant of $\mathrm{C}$, in terms of the determinants of $\mathrm{A}$ and $\mathrm{B}$, using the property that $|\mathrm{ABC}| = |\mathrm{A}| \cdot |\mathrm{B}| \cdot |\mathrm{C}|$:

$\begin{aligned} |\mathrm{C}| &= |\mathrm{ABA}^{\mathrm{T}}| = |\mathrm{A}| \cdot |\mathrm{B}| \cdot |\mathrm{A}^{\mathrm{T}}| \\\\ &= |\mathrm{A}|^2 \cdot |\mathrm{B}| \quad \text{since } |\mathrm{A}^{\mathrm{T}}| = |\mathrm{A}|. \end{aligned}$

Next, we find $|\mathrm{X}|$, using the property $|\mathrm{ABC}| = |\mathrm{A}| \cdot |\mathrm{B}| \cdot |\mathrm{C}|$ and substituting $|\mathrm{C}|$:

$\begin{aligned} |\mathrm{X}| &= |\mathrm{A}^{\mathrm{T}} \mathrm{C}^2 \mathrm{A}| = |\mathrm{A}^{\mathrm{T}}| \cdot |\mathrm{C}|^2 \cdot |\mathrm{A}| \\\\ &= |\mathrm{A}|^2 \cdot |\mathrm{C}|^2. \end{aligned}$

Substituting the expression for $|\mathrm{C}|$ obtained earlier:

$\begin{aligned} |\mathrm{X}| &= |\mathrm{A}|^2 \cdot (|\mathrm{A}|^2 \cdot |\mathrm{B}|)^2 \\\\ &= (|\mathrm{A}|^3 \cdot |\mathrm{B}|)^2. \end{aligned}$

The determinants of $\mathrm{A}$ and $\mathrm{B}$ are calculated as:

$$
|A|=\left|\begin{array}{cc}
\sqrt{2} & 1 \\
-1 & \sqrt{2}
\end{array}\right|=2+1=3
$$

$$
|B|=\left|\begin{array}{ll}
1 & 0 \\
1 & 1
\end{array}\right|=1
$$
Finally, substituting these values into our expression for $|\mathrm{X}|$:

$\begin{aligned} |\mathrm{X}| &= (3^3 \cdot 1)^2 \\\\ &= 729. \end{aligned}$

Therefore, $\operatorname{det} \mathrm{X} = 729$.

</details>

---

### Q88. (JEE MAIN 2024 · medium)

If the system of equations

$$
\begin{aligned}
& 2 x+3 y-z=5 \\\\
& x+\alpha y+3 z=-4 \\\\
& 3 x-y+\beta z=7
\end{aligned}
$$

has infinitely many solutions, then $13 \alpha \beta$ is equal to :

A. 1110
B. 1120
C. 1210
D. 1220

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} & \text { Given } 2 x+3 y-z=5 \\\\ & x+\alpha y+3 z=-4 \\\\ & 3 x-y+\beta z=7 \\\\ & \Delta_2=\left|\begin{array}{ccc}2 & -1 & 5 \\ 1 & 3 & -4 \\ 3 & \beta & 7\end{array}\right| \\\\ & \Delta_2=2(21+4 \beta)+1(7+12)+5(\beta-9)  \\\\& \Delta_2=42+8 \beta+19+5 \beta-45 \\\\ & \Delta_2=13 \beta+16 \\\\ & \Delta_2=0\end{aligned}$

$\begin{aligned} & \therefore \beta=-\frac{16}{13} \\\\ & \Delta_3=\left|\begin{array}{lll}2 & 3 & 5 \\ 1 & \alpha & -4 \\ 3 & -1 & 7\end{array}\right| \\\\ & \Delta_3=2(7 \alpha-4)-3(7+12)+5(-1-3 \alpha) \\\\ & \Delta_3=14 \alpha-8-57-5-15 \alpha \\\\ & \Delta_3=-\alpha-70\end{aligned}$

$\begin{aligned} & \Delta_3=0 \\\\ & \alpha=-70 \\\\ & 13 \alpha \beta=(13)(-70)\left(-\frac{16}{13}\right) \\\\ & =+1120\end{aligned}$

</details>

---

### Q89. (JEE MAIN 2024 · medium)

Let $$A$$ be a $$3 \times 3$$ real matrix such that

$$A\left(\begin{array}{l}
1 \\
0 \\
1
\end{array}\right)=2\left(\begin{array}{l}
1 \\
0 \\
1
\end{array}\right), A\left(\begin{array}{l}
-1 \\
0 \\
1
\end{array}\right)=4\left(\begin{array}{l}
-1 \\
0 \\
1
\end{array}\right), A\left(\begin{array}{l}
0 \\
1 \\
0
\end{array}\right)=2\left(\begin{array}{l}
0 \\
1 \\
0
\end{array}\right) \text {. }$$

Then, the system $$(A-3 I)\left(\begin{array}{l}x \\ y \\ z\end{array}\right)=\left(\begin{array}{l}1 \\ 2 \\ 3\end{array}\right)$$ has :

A. exactly two solutions
B. infinitely many solutions
C. unique solution
D. no solution

**Answer:** C

<details><summary>Solution</summary>

$$\text { Let } A=\left[\begin{array}{lll}
x_1 & y_1 & z_1 \\
x_2 & y_2 & z_2 \\
x_3 & y_3 & z_3
\end{array}\right]$$

$$\text { Given } A\left[\begin{array}{l}
1 \\
0 \\
1
\end{array}\right]=\left[\begin{array}{l}
2 \\
0 \\
2
\end{array}\right] \quad \text{ ..... (1)}$$

$$\therefore\left[\begin{array}{l}
\mathrm{x}_1+\mathrm{z}_1 \\
\mathrm{x}_2+\mathrm{z}_2 \\
\mathrm{x}_3+\mathrm{z}_3
\end{array}\right]=\left[\begin{array}{l}
2 \\
0 \\
2
\end{array}\right]$$

$$\begin{aligned}
\therefore \mathrm{x}_1+\mathrm{z}_1 & =2 \quad \text{.... (2)}\\
\mathrm{x}_2+\mathrm{z}_2 & =0 \quad \text{.... (3)}\\
\mathrm{x}_3+\mathrm{z}_3 & =0 \quad \text{.... (4)}
\end{aligned}$$

$$\begin{aligned}
& \text { Given } A\left[\begin{array}{l}
-1 \\
0 \\
1
\end{array}\right]=\left[\begin{array}{l}
-4 \\
0 \\
4
\end{array}\right] \\
& \therefore\left[\begin{array}{l}
-\mathrm{x}_1+\mathrm{z}_1 \\
-\mathrm{x}_2+\mathrm{z}_2 \\
-\mathrm{x}_3+\mathrm{z}_3
\end{array}\right]=\left[\begin{array}{l}
4 \\
0 \\
4
\end{array}\right]
\end{aligned}$$

$$\begin{array}{r}
\Rightarrow-\mathrm{x}_1+\mathrm{z}_1=-4 \quad \text{... (5)}\\
-\mathrm{x}_2+\mathrm{x}_2=0 \quad \text{... (6)}\\
-\mathrm{x}_3+\mathrm{z}_3=4
\end{array}$$

$$\begin{aligned}
& \text { Given } A\left[\begin{array}{l}
0 \\
1 \\
0
\end{array}\right]=\left[\begin{array}{l}
0 \\
2 \\
0
\end{array}\right] \\
& \therefore\left[\begin{array}{l}
\mathrm{y}_1 \\
\mathrm{y}_2 \\
\mathrm{y}_3
\end{array}\right]=\left[\begin{array}{l}
0 \\
2 \\
0
\end{array}\right]
\end{aligned}$$

$$\begin{aligned}
& \therefore \mathrm{y}_1=0, \mathrm{y}_2=2, \mathrm{y}_3=0 \\
& \therefore \text { from }(2),(3),(4),(5),(6) \text { and }(7) \\
& \mathrm{x}_1=3 \mathrm{x}, \mathrm{x}_2=0, \mathrm{x}_3=-1 \\
& \mathrm{y}_1=0, \mathrm{y}_2=2, \mathrm{y}_3=0 \\
& \mathrm{z}_1=-1, \mathrm{z}_2=0, \mathrm{z}_3=3
\end{aligned}$$

$$\begin{gathered}
\therefore A=\left[\begin{array}{ccc}
3 & 0 & -1 \\
0 & 2 & 0 \\
-1 & 0 & 3
\end{array}\right] \\
\therefore \text { Now }(A-31)\left[\begin{array}{l}
x \\
y \\
z
\end{array}\right]=\left[\begin{array}{l}
-1 \\
2 \\
3
\end{array}\right] \\
\therefore\left[\begin{array}{ccc}
0 & 0 & -1 \\
0 & -1 & 0 \\
-1 & 0 & 0
\end{array}\right]\left[\begin{array}{l}
x \\
y \\
z
\end{array}\right]=\left[\begin{array}{r}
-1 \\
2 \\
3
\end{array}\right] \\
{\left[\begin{array}{c}
-z \\
-y \\
-x
\end{array}\right]=\left[\begin{array}{l}
1 \\
2 \\
3
\end{array}\right]} \\
{[z=-1],[y=-2],[x=-3]}
\end{gathered}$$

</details>

---

### Q90. (JEE MAIN 2024 · medium)

If the system of linear equations

$$\begin{aligned}
& x-2 y+z=-4 \\
& 2 x+\alpha y+3 z=5 \\
& 3 x-y+\beta z=3
\end{aligned}$$

has infinitely many solutions, then $$12 \alpha+13 \beta$$ is equal to

A. 60
B. 54
C. 64
D. 58

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& D=\left|\begin{array}{ccc}
1 & -2 & 1 \\
2 & \alpha & 3 \\
3 & -1 & \beta
\end{array}\right| \\
& =1(\alpha \beta+3)+2(2 \beta-9)+1(-2-3 \alpha) \\
& =\alpha \beta+3+4 \beta-18-2-3 \alpha
\end{aligned}$$

For infinite solutions $$\mathrm{D}=0, \mathrm{D}_1=0, \mathrm{D}_2=0$$ and

$$\begin{aligned}
& \mathrm{D}_3=0 \\
& \mathrm{D}=0
\end{aligned}$$

$$\alpha \beta-3 \alpha+4 \beta=17$$ ..... (1)

$$\begin{aligned}
& \mathrm{D}_1=\left|\begin{array}{ccc}
-4 & -2 & 1 \\
5 & \alpha & 3 \\
3 & -1 & \beta
\end{array}\right|=0 \\
& \mathrm{D}_2=\left|\begin{array}{ccc}
1 & -4 & 1 \\
2 & 5 & 3 \\
3 & 3 & \beta
\end{array}\right|=0 \\
& \Rightarrow 1(5 \beta-9)+4(2 \beta-9)+1(6-15)=0 \\
& 13 \beta-9-36-9=0
\end{aligned}$$

$$13 \beta=54, \beta=\frac{54}{13}$$ put in (1)

$$\frac{54}{13} \alpha-3 \alpha+4\left(\frac{54}{13}\right)=17$$

$$54 \alpha-39 \alpha+216=221$$

$$15 \alpha=5 \quad \alpha=\frac{1}{3}$$

Now, $$12 \alpha+13 \beta=12 \cdot \frac{1}{3}+13 \cdot \frac{54}{13}$$

 $$=4+54=58$$

</details>

---

### Q91. (JEE MAIN 2024 · hard)

Let $$R=\left(\begin{array}{ccc}x & 0 & 0 \\ 0 & y & 0 \\ 0 & 0 & z\end{array}\right)$$ be a non-zero $$3 \times 3$$ matrix, where $$x \sin \theta=y \sin \left(\theta+\frac{2 \pi}{3}\right)=z \sin \left(\theta+\frac{4 \pi}{3}\right) \neq 0, \theta \in(0,2 \pi)$$. For a square matrix $$M$$, let trace $$(M)$$ denote the sum of all the diagonal entries of $$M$$. Then, among the statements:

(I) Trace $$(R)=0$$

(II) If trace $$(\operatorname{adj}(\operatorname{adj}(R))=0$$, then $$R$$ has exactly one non-zero entry.

A. Only (I) is true
B. Only (II) is true
C. Both (I) and (II) are true
D. Neither (I) nor (II) is true

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& x \sin \theta=y \sin \left(\theta+\frac{2 \pi}{3}\right)=z \sin \left(\theta+\frac{4 \pi}{3}\right) \neq 0 \\
& \Rightarrow x, y, z \neq 0
\end{aligned}$$

Also,

$$\begin{aligned}
& \sin \theta+\sin \left(\theta+\frac{2 \pi}{3}\right)+\sin \left(\theta+\frac{4 \pi}{3}\right)=0 \forall \theta \in \mathrm{R} \\
& \Rightarrow \frac{1}{\mathrm{x}}+\frac{1}{\mathrm{y}}+\frac{1}{\mathrm{z}}=0 \\
& \Rightarrow \mathrm{xy}+\mathrm{yz}+\mathrm{zx}=0
\end{aligned}$$

(i) $$\quad \operatorname{Trace}(\mathrm{R})=\mathrm{x}+\mathrm{y}+\mathrm{z}$$

If $$x+y+z=0$$ and $$x y+y z+z x=0$$

$$\Rightarrow \mathrm{x}=\mathrm{y}=\mathrm{z}=0$$

Statement (i) is False

(ii) $$\quad \operatorname{Adj}(\operatorname{Adj}(\mathrm{R}))=|\mathrm{R}| \mathrm{R}$$

Trace $$(\operatorname{Adj}(\operatorname{Adj}(\mathrm{R})))$$

$$=x y z(x+y+z) \neq 0$$

Statement (ii) is also False

</details>

---

### Q92. (JEE MAIN 2024 · medium)

Consider the system of linear equations $$x+y+z=5, x+2 y+\lambda^2 z=9, x+3 y+\lambda z=\mu$$, where $$\lambda, \mu \in \mathbb{R}$$. Then, which of the following statement is NOT correct?

A. System is consistent if $$\lambda \neq 1$$ and $$\mu=13$$
B. System is inconsistent if $$\lambda=1$$ and $$\mu \neq 13$$
C. System has unique solution if $$\lambda \neq 1$$ and $$\mu \neq 13$$
D. System has infinite number of solutions if $$\lambda=1$$ and $$\mu=13$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \left|\begin{array}{ccc}
1 & 1 & 1 \\
1 & 2 & \lambda^2 \\
1 & 3 & \lambda
\end{array}\right|=0 \\
& \Rightarrow 2 \lambda^2-\lambda-1=0 \\
& \lambda=1,-\frac{1}{2} \\
& \left|\begin{array}{ccc}
1 & 1 & 5 \\
2 & \lambda^2 & 9 \\
3 & \lambda & \mu
\end{array}\right|=0 \Rightarrow \mu=13
\end{aligned}$$

Infinite solution $$\lambda=1 \& \mu=13$$

For unique $$\operatorname{sol}^{\mathrm{n}} \lambda \neq 1$$

For no $$\operatorname{sol}^{\mathrm{n}} \lambda=1 \& \mu \neq 13$$

If $$\lambda \neq 1$$ and $$\mu \neq 13$$

Considering the case when $$\lambda=-\frac{1}{2}$$ and $$\mu \neq 13$$ this will generate no solution case

</details>

---

### Q93. (JEE MAIN 2024 · medium)

Consider the system of linear equations $$x+y+z=4 \mu, x+2 y+2 \lambda z=10 \mu, x+3 y+4 \lambda^2 z=\mu^2+15$$ where $$\lambda, \mu \in \mathbf{R}$$. Which one of the following statements is NOT correct ?

A. The system has unique solution if $$\lambda \neq \frac{1}{2}$$ and $$\mu \neq 1,15$$
B. The system has infinite number of solutions if $$\lambda=\frac{1}{2}$$ and $$\mu=15$$
C. The system is consistent if $$\lambda \neq \frac{1}{2}$$
D. The system is inconsistent if $$\lambda=\frac{1}{2}$$ and $$\mu \neq 1$$

**Answer:** D

<details><summary>Solution</summary>

$$x+y+z=4 \mu, x+2 y+2 \lambda z=10 \mu, x+3 y+4 \lambda{ }^2 z=\mu^2+15$$,

$$\Delta=\left|\begin{array}{ccc}
1 & 1 & 1 \\
1 & 2 & 2 \lambda \\
1 & 3 & 4 \lambda^2
\end{array}\right|=(2 \lambda-1)^2$$

For unique solution $$\Delta \neq 0,2 \lambda-1 \neq 0,\left(\lambda \neq \frac{1}{2}\right)$$

Let $$\Delta=0, \lambda=\frac{1}{2}$$

$$\begin{aligned}
& \Delta_y=0, \Delta_x=\Delta_z=\left|\begin{array}{ccc}
4 \mu & 1 & 1 \\
10 \mu & 2 & 1 \\
\mu^2+15 & 3 & 1
\end{array}\right| \\
& =(\mu-15)(\mu-1)
\end{aligned}$$

For infinite solution $$\lambda=\frac{1}{2}, \mu=1$$ or 15

</details>

---

### Q94. (JEE MAIN 2024 · medium)

Let $$A=\left[\begin{array}{ccc}2 & 1 & 2 \\ 6 & 2 & 11 \\ 3 & 3 & 2\end{array}\right]$$ and $$P=\left[\begin{array}{lll}1 & 2 & 0 \\ 5 & 0 & 2 \\ 7 & 1 & 5\end{array}\right]$$. The sum of the prime factors of $$\left|P^{-1} A P-2 I\right|$$ is equal to

A. 66
B. 27
C. 23
D. 26

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
\left|\mathrm{P}^{-1} \mathrm{AP}-2 \mathrm{I}\right| & =\left|\mathrm{P}^{-1} \mathrm{AP}-2 \mathrm{P}^{-1} \mathrm{P}\right| \\
& =\left|\mathrm{P}^{-1}(\mathrm{~A}-2 \mathrm{I}) \mathrm{P}\right| \\
& =\left|\mathrm{P}^{-1}\right||\mathrm{A}-2 \mathrm{I}||\mathrm{P}| \\
& =|\mathrm{A}-2 \mathrm{I}| \\
& =\left|\begin{array}{ccc}
0 & 1 & 2 \\
6 & 0 & 11 \\
3 & 3 & 0
\end{array}\right|=69
\end{aligned}$$

So, Prime factor of 69 is 3 & 23

So, sum = 26

</details>

---

### Q95. (JEE MAIN 2024 · medium)

$$\text { Let } A=\left[\begin{array}{lll}
1 & 0 & 0 \\
0 & \alpha & \beta \\
0 & \beta & \alpha
\end{array}\right] \text { and }|2 \mathrm{~A}|^3=2^{21} \text { where } \alpha, \beta \in Z \text {, Then a value of } \alpha \text { is }$$

A. 9
B. 17
C. 3
D. 5

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& |\mathrm{A}|=\alpha^2-\beta^2 \\
& |2 \mathrm{~A}|^3=2^{21} \Rightarrow|\mathrm{A}|=2^4 \\
& \alpha^2-\beta^2=16 \\
& (\alpha+\beta)(\alpha-\beta)=16 \Rightarrow \alpha=4 \text { or } 5
\end{aligned}$$

</details>

---

### Q96. (JEE MAIN 2024 · medium)

Let $$\mathrm{A}$$ be a square matrix such that $$\mathrm{AA}^{\mathrm{T}}=\mathrm{I}$$. Then $$\frac{1}{2} A\left[\left(A+A^T\right)^2+\left(A-A^T\right)^2\right]$$ is equal to

A. $$\mathrm{A}^2+\mathrm{A}^{\mathrm{T}}$$
B. $$\mathrm{A}^3+\mathrm{I}$$
C. $$\mathrm{A}^3+\mathrm{A}^{\mathrm{T}}$$
D. $$\mathrm{A}^2+\mathrm{I}$$

**Answer:** C

<details><summary>Solution</summary>

$$\mathrm{AA}^{\mathrm{T}}=\mathrm{I}=\mathrm{A}^{\mathrm{T}} \mathrm{A}$$

On solving given expression, we get

$$\begin{aligned}
& \frac{1}{2} \mathrm{~A}\left[\mathrm{~A}^2+\left(\mathrm{A}^{\mathrm{T}}\right)^2+2 \mathrm{~A} \mathrm{~A}^{\mathrm{T}}+\mathrm{A}^2+\left(\mathrm{A}^{\mathrm{T}}\right)^2-2 \mathrm{~A} \mathrm{~A}^{\mathrm{T}}\right] \\
& =\mathrm{A}\left[\mathrm{A}^2+\left(\mathrm{A}^{\mathrm{T}}\right)^2\right]=\mathrm{A}^3+\mathrm{A}^{\mathrm{T}}
\end{aligned}$$

</details>

---

### Q97. (JEE MAIN 2024 · medium)

The values of $$\alpha$$, for which $$\left|\begin{array}{ccc}1 & \frac{3}{2} & \alpha+\frac{3}{2} \\ 1 & \frac{1}{3} & \alpha+\frac{1}{3} \\ 2 \alpha+3 & 3 \alpha+1 & 0\end{array}\right|=0$$, lie in the interval

A. $$(-2,1)$$
B. $$\left(-\frac{3}{2}, \frac{3}{2}\right)$$
C. $$(-3,0)$$
D. $$(0,3)$$

**Answer:** C

<details><summary>Solution</summary>

$$\left|\begin{array}{ccc}
1 & \frac{3}{2} & \alpha+\frac{3}{2} \\
1 & \frac{1}{3} & \alpha+\frac{1}{3} \\
2 \alpha+3 & 3 \alpha+1 & 0
\end{array}\right|=0$$

$$\begin{aligned}
& \Rightarrow(2 \alpha+3)\left\{\frac{7 \alpha}{6}\right\}-(3 \alpha+1)\left\{\frac{-7}{6}\right\}=0 \\
& \Rightarrow(2 \alpha+3) \cdot \frac{7 \alpha}{6}+(3 \alpha+1) \cdot \frac{7}{6}=0 \\
& \Rightarrow 2 \alpha^2+3 \alpha+3 \alpha+1=0 \\
& \Rightarrow 2 \alpha^2+6 \alpha+1=0 \\
& \Rightarrow \alpha=\frac{-3+\sqrt{7}}{2}, \frac{-3-\sqrt{7}}{2}
\end{aligned}$$

Hence option (C) is correct.

</details>

---

### Q98. (JEE MAIN 2024 · medium)

Consider the matrix $f(x)=\left[\begin{array}{ccc}\cos x & -\sin x & 0 \\ \sin x & \cos x & 0 \\ 0 & 0 & 1\end{array}\right]$.

Given below are two statements :

Statement I : $ f(-x)$ is the inverse of the matrix $f(x)$.

Statement II : $f(x) f(y)=f(x+y)$.

In the light of the above statements, choose the correct answer from the options given below :

A. Statement I is false but Statement II is true
B. Both Statement I and Statement II are false
C. Both Statement I and Statement II are true
D. Statement I is true but Statement II is false

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& f(-x)=\left[\begin{array}{ccc}
\cos x & \sin x & 0 \\
-\sin x & \cos x & 0 \\
0 & 0 & 1
\end{array}\right] \\
& f(x) \cdot f(-x)=\left[\begin{array}{lll}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{array}\right]=I
\end{aligned}$$

Hence statement- I is correct

Now, checking statement II

$$\begin{aligned}
& f(y)=\left[\begin{array}{ccc}
\cos y & -\sin y & 0 \\
\sin y & \cos y & 0 \\
0 & 0 & 1
\end{array}\right] \\
& f(x) \cdot f(y)=\left[\begin{array}{ccc}
\cos (x+y) & -\sin (x+y) & 0 \\
\sin (x+y) & \cos (x+y) & 0 \\
0 & 0 & 1
\end{array}\right] \\
& \Rightarrow f(x) \cdot f(y)=f(x+y)
\end{aligned}$$

Hence statement-II is also correct.

</details>

---

### Q99. (JEE MAIN 2024 · hard)

Consider the matrices : $$A=\left[\begin{array}{cc}2 & -5 \\ 3 & m\end{array}\right], B=\left[\begin{array}{l}20 \\ m\end{array}\right]$$ and $$X=\left[\begin{array}{l}x \\ y\end{array}\right]$$. Let the set of all $$m$$, for which the system of equations $$A X=B$$ has a negative solution (i.e., $$x<0$$ and $$y<0$$), be the interval $$(a, b)$$. Then $$8 \int_\limits a^b|A| d m$$ is equal to _________.


**Answer:** 450

<details><summary>Solution</summary>

$$\begin{aligned}
& A X=B \\
& 2 x-5 y=20 \\
& 3 x+m y=m \\
& \Rightarrow 3\left(\frac{20+5 y}{2}\right)+m y=m
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow 30+\frac{15}{2} y+m y=m \\
& \Rightarrow y\left(\frac{15}{2}+m\right)=m-30 \\
& \Rightarrow y=\frac{m-30}{\frac{15}{2}+m}Similarly : $$3 x+m\left(\frac{2 x-20}{5}\right)=m$$

$$\begin{aligned}
\Rightarrow & 3 x+\frac{2 m x}{5}-\frac{20 m}{5}=m \\
\Rightarrow & \frac{15 x+2 m x}{5}=5 m \Rightarrow x=\frac{25 m}{15+2 m} \\
& x<0 \Rightarrow \frac{25 m}{15+2 m}<0 \Rightarrow m \in\left(-\frac{15}{2}, 0\right) \\
\therefore \quad & m \in\left(-\frac{15}{2}, 0\right) \\
& a=-\frac{15}{2}, b=0 \\
& 8 \int_\limits{-\frac{15}{2}}^0(2 m+15) d m=450 \\
\end{aligned}$$

</details>

---

### Q100. (JEE MAIN 2024 · hard)

Let $$A$$ be a non-singular matrix of order 3. If $$\operatorname{det}(3 \operatorname{adj}(2 \operatorname{adj}((\operatorname{det} A) A)))=3^{-13} \cdot 2^{-10}$$ and $$\operatorname{det}(3\operatorname{adj}(2 \mathrm{A}))=2^{\mathrm{m}} \cdot 3^{\mathrm{n}}$$, then $$|3 \mathrm{~m}+2 \mathrm{n}|$$ is equal to _________.


**Answer:** 14

<details><summary>Solution</summary>

$$|\operatorname{adj}(2 \operatorname{adj}(|A| A))|=3^{-13} \cdot 2^{-10}$$

Let $$|A| A=B \Rightarrow|B|=\| A|A|=|A|^3|A|=|A|^4$$

$$\begin{aligned}
\Rightarrow \quad & \operatorname{adj}(|A| A)=(\operatorname{adj} B) \\
\Rightarrow \quad & 2 \operatorname{adj}(|A| A)=(2 \operatorname{adj} B)=C \text { (say) } \\
& |\operatorname{3adj}(C)|=3^3 \cdot|C|^2
\end{aligned}$$

$$\begin{aligned}
& |C|=|(2 \operatorname{adj} B)|=2^3|B|^2=2^3 \cdot\left|A^4\right|^2=2^3 \cdot|A|^8 \\
& \Rightarrow|\operatorname{3adj} C|=3^3 \cdot\left(2^3|A|^8\right)^2=3^{-13} \cdot 2^{-10} \\
& \quad=2^6|A|^{16}=3^{-16} \cdot 2^{-10} \\
& \Rightarrow|A|^{16}=(3 \cdot 2)^{-16}=\left(\frac{1}{6}\right)^{16} \\
& \Rightarrow|A|= \pm \frac{1}{6}
\end{aligned}$$

$$\begin{array}{r}
\mid \text { 3adj }\left.2 A\left|=3^3\right| 2 A\right|^2=3^3 \cdot\left(2^3|A|\right)^2=3^3 \cdot 2^6|A|^2 \\
=3^3 \cdot 2^6 \cdot \frac{1}{36}=\frac{27 \times 64}{36}=48
\end{array}$$

$$
\begin{aligned}
& \Rightarrow 2^m \cdot 3^n=2^4 \cdot 3^1 \Rightarrow m=4 \\
& \qquad n=1 \\
& \Rightarrow|3 \times 4+2 \times 1|=14 \\
\end{aligned}$$

</details>

---

### Q101. (JEE MAIN 2024 · medium)

Let $$A=\left[\begin{array}{cc}2 & -1 \\ 1 & 1\end{array}\right]$$. If the sum of the diagonal elements of $$A^{13}$$ is $$3^n$$, then $$n$$ is equal to ________.


**Answer:** 7

<details><summary>Solution</summary>

$$\begin{aligned}
& A=\left[\begin{array}{cc}
2 & -1 \\
1 & 1
\end{array}\right] \\
& A^2=\left[\begin{array}{cc}
2 & -1 \\
1 & 1
\end{array}\right]\left[\begin{array}{cc}
2 & -1 \\
1 & 1
\end{array}\right] \\
& A^2=\left[\begin{array}{cc}
3 & -3 \\
3 & 0
\end{array}\right]=3\left[\begin{array}{cc}
1 & -1 \\
1 & 0
\end{array}\right] \\
& A^4=9\left[\begin{array}{ll}
0 & -1 \\
1 & -1
\end{array}\right] \\
& A^8=81\left[\begin{array}{ll}
-1 & 1 \\
-1 & 0
\end{array}\right] \\
& A^{12}=729\left[\begin{array}{ll}
1 & 0 \\
0 & 1
\end{array}\right] \\
& A^{13}=729\left[\begin{array}{ll}
1 & 0 \\
0 & 1
\end{array}\right]\left[\begin{array}{cc}
2 & -1 \\
1 & 1
\end{array}\right] \\
& A^{13}=\left[\begin{array}{cc}
1458 & -729 \\
729 & 729
\end{array}\right]
\end{aligned}$$

$$\begin{aligned}
& \text { Sum }=2187=3^n \\
& 3^7=3^n \\
& n=7
\end{aligned}$$

</details>

---

### Q102. (JEE MAIN 2024 · medium)

If the system of equations

$$\begin{aligned}
& 2 x+7 y+\lambda z=3 \\
& 3 x+2 y+5 z=4 \\
& x+\mu y+32 z=-1
\end{aligned}$$

has infinitely many solutions, then $$(\lambda-\mu)$$ is equal to ______ :


**Answer:** 38

<details><summary>Solution</summary>

To determine if the system of equations:

$$\begin{aligned} 2x + 7y + \lambda z = 3 \\ 3x + 2y + 5z = 4 \\ x + \mu y + 32z = -1 \end{aligned}$$

has infinitely many solutions, we must use Cramer's rule.

The determinants are calculated as follows:

$$\begin{aligned} \Delta &= -2\lambda + 3\lambda\mu - 10\mu - 509 \\ \Delta_1 &= 2\lambda + 3\lambda\mu - 15\mu - 739 \\ \Delta_2 &= -7\lambda - 7 \\ \Delta_3 &= \mu + 39  \end{aligned}$$

To have infinitely many solutions, the determinants must satisfy:

$$\begin{aligned} \Delta = \Delta_1 = \Delta_2 = \Delta_3 = 0  \end{aligned}$$

Solving these equations, we find:

$$\lambda = -1, \mu = -39$$

Thus, the value of $ \lambda - \mu $ is:

$$ \lambda - \mu = 38 $$

</details>

---

### Q103. (JEE MAIN 2024 · easy)

Let $$\alpha \beta \gamma=45 ; \alpha, \beta, \gamma \in \mathbb{R}$$. If $$x(\alpha, 1,2)+y(1, \beta, 2)+z(2,3, \gamma)=(0,0,0)$$ for some $$x, y, z \in \mathbb{R}, x y z \neq 0$$, then $$6 \alpha+4 \beta+\gamma$$ is equal to _________.


**Answer:** 55

<details><summary>Solution</summary>

Given that $\alpha \beta \gamma = 45$ and $\alpha, \beta, \gamma \in \mathbb{R}$, consider the equation $x(\alpha, 1, 2) + y(1, \beta, 2) + z(2, 3, \gamma) = (0, 0, 0)$ for some $x, y, z \in \mathbb{R}$ where $x y z \neq 0$. To find the value of $6 \alpha + 4 \beta + \gamma$, follow these steps:

- Express the given equation in matrix form:

$    \begin{aligned}    & \alpha x + y + 2 z = 0 \\    & x + \beta y + 3 z = 0 \\    & 2 x + 2 y + \gamma z = 0    \end{aligned}    $

- Since $x, y, z \neq 0$, the determinant of the coefficients matrix must be zero:

$    \left|\begin{array}{ccc}    \alpha & 1 & 2 \\    1 & \beta & 3 \\    2 & 2 & \gamma    \end{array}\right| = 0    $

- Calculate the determinant of the matrix:

$    \alpha \beta \gamma - 6 \alpha - 4 \beta - \gamma + 10 = 0    $

- Given $\alpha \beta \gamma = 45$, substitute this value into the equation:

$    45 - 6 \alpha - 4 \beta - \gamma + 10 = 0    $

- Simplify the equation:

$    45 + 10 = 6 \alpha + 4 \beta + \gamma    $

- Thus,

$    6 \alpha + 4 \beta + \gamma = 55    $

So, the value of $6 \alpha + 4 \beta + \gamma$ is 55.

</details>

---

### Q104. (JEE MAIN 2024 · medium)

Let $$A$$ be a $$2 \times 2$$ symmetric matrix such that $$A\left[\begin{array}{l}1 \\ 1\end{array}\right]=\left[\begin{array}{l}3 \\ 7\end{array}\right]$$ and the determinant of $$A$$ be 1 . If $$A^{-1}=\alpha A+\beta I$$, where $$I$$ is an identity matrix of order $$2 \times 2$$, then $$\alpha+\beta$$ equals _________.


**Answer:** 5

<details><summary>Solution</summary>

Let $$A=\left[\begin{array}{ll}a & b \\ b & c\end{array}\right]$$

$$|A|=1 \Rightarrow a c-b^2=0 \quad \text{... (i)}$$

$$\text { Given }\left[\begin{array}{ll}
a & b \\
b & c
\end{array}\right]\left[\begin{array}{l}
1 \\
1
\end{array}\right]=\left[\begin{array}{l}
3 \\
7
\end{array}\right]$$

$$\begin{aligned}
& \Rightarrow \quad a+b=3 \quad \text{... (ii)}\\
& \text { and } b+c=7 \quad \text{... (iii)}
\end{aligned}$$

from (i), (ii) and (iii) $$a=1, b=2, c=5$$

$$\begin{aligned}
\Rightarrow & A=\left[\begin{array}{ll}
1 & 2 \\
2 & 5
\end{array}\right] \Rightarrow A^{-1}=\left[\begin{array}{cc}
5 & -2 \\
-2 & 1
\end{array}\right] \\
& \text { Given } A^{-1}=\alpha A+\beta I \\
\Rightarrow & {\left[\begin{array}{cc}
5 & -2 \\
-2 & 1
\end{array}\right]=\alpha\left[\begin{array}{ll}
1 & 2 \\
2 & 5
\end{array}\right]+\beta\left[\begin{array}{ll}
1 & 0 \\
0 & 1
\end{array}\right] } \\
\Rightarrow & \alpha=-1 \text { and } \beta=6 \\
& \alpha+\beta=5
\end{aligned}$$

</details>

---

### Q105. (JEE MAIN 2024 · hard)

Let $$A$$ be a square matrix of order 2 such that $$|A|=2$$ and the sum of its diagonal elements is $$-$$3 . If the points $$(x, y)$$ satisfying $$\mathrm{A}^2+x \mathrm{~A}+y \mathrm{I}=\mathrm{O}$$ lie on a hyperbola, whose transverse axis is parallel to the $$x$$-axis, eccentricity is $$\mathrm{e}$$ and the length of the latus rectum is $$l$$, then $$\mathrm{e}^4+l^4$$ is equal to ________.


**Answer:** 25

<details><summary>Solution</summary>

$$|A|=2 \sum \mathrm{dia}=-3$$

$$\therefore \quad$$ character equation : $$A^2+3 A+2 I=0$$

$$\Rightarrow x=3 \quad y=2$$

$$\because$$ We are getting only one point $$(3,2)$$ but its given many points satisfy this equation.

Moreover hyperbola whose transverse axis is $$x$$ axis and passing through $$(3,2)$$ is not unique.

$$\therefore$$ multiple value of '$$e$$' and $$L(L R)$$ is possible.

We'll not get a unique result.

</details>

---

### Q106. (JEE MAIN 2024 · medium)

Let $$A$$ be a $$3 \times 3$$ matrix of non-negative real elements such that $$A\left[\begin{array}{l}1 \\ 1 \\ 1\end{array}\right]=3\left[\begin{array}{l}1 \\ 1 \\ 1\end{array}\right]$$. Then the maximum value of $$\operatorname{det}(\mathrm{A})$$ is _________.


**Answer:** 27

<details><summary>Solution</summary>

Let $$A = \left[ {\matrix{
   {{a_{11}}} & {{a_{12}}} & {{a_{13}}}  \cr 
   {{a_{21}}} & {{a_{22}}} & {{a_{23}}}  \cr 
   {{a_{31}}} & {{a_{32}}} & {{a_{33}}}  \cr 

 } } \right]$$

Now

$$A\left[\begin{array}{l}
1 \\
1 \\
1
\end{array}\right]=3\left[\begin{array}{l}
1 \\
1 \\
1
\end{array}\right]$$

$$\left[ {\matrix{
   {{a_{11}}} & {{a_{12}}} & {{a_{13}}}  \cr 
   {{a_{21}}} & {{a_{22}}} & {{a_{23}}}  \cr 
   {{a_{31}}} & {{a_{32}}} & {{a_{33}}}  \cr 

 } } \right]\left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   3  \cr 
   3  \cr 
   3  \cr 

 } } \right]$$

$$\begin{aligned}
& a_{11}+a_{12}+a_{13}=3 \\
& a_{21}+a_{22}+a_{23}=3 \\
& a_{31}+a_{32}+a_{33}=3
\end{aligned}$$

Now for maximum value of $$\operatorname{det}(A)=a_{i j}\left\{\begin{array}{ll}0 & i \neq j \\ 3 & i=j\end{array}\right\}$$

$$\therefore|A|=27$$

</details>

---

### Q107. (JEE MAIN 2024 · medium)

Let $A=I_2-2 M M^T$, where $M$ is a real matrix of order $2 \times 1$ such that the relation $M^T M=I_1$ holds. If $\lambda$ is a real number such that the relation $A X=\lambda X$ holds for some non-zero real matrix $X$ of order $2 \times 1$, then the sum of squares of all possible values of $\lambda$ is equal to __________.


**Answer:** 2

<details><summary>Solution</summary>

$\begin{aligned} & A=I_2-2 M^T \\\\ & A^2=\left(I_2-2 M M^T\right)\left(I_2-2 M^T\right) \\\\ & =I_2-2 M^T-2 M M^T+4 M^T M^T \\\\ & =I_2-4 M M^T+4 M M^T \\\\ & =I_2\end{aligned}$

$\begin{aligned} & \mathrm{AX}=\lambda \mathrm{X} \\\\ & \mathrm{A}^2 \mathrm{X}=\lambda \mathrm{AX} \\\\ & \mathrm{X}=\lambda(\lambda \mathrm{X}) \\\\ & \mathrm{X}=\lambda^2 \mathrm{X} \\\\ & \mathrm{X}\left(\lambda^2-1\right)=0 \\\\ & \lambda^2=1 \\\\ & \lambda= \pm 1\end{aligned}$

Sum of square of all possible values $=2$

</details>

---

### Q108. (JEE MAIN 2024 · hard)

Let A be a $$3 \times 3$$ matrix and $$\operatorname{det}(A)=2$$. If $$n=\operatorname{det}(\underbrace{\operatorname{adj}(\operatorname{adj}(\ldots . .(\operatorname{adj} A))}_{2024-\text { times }}))$$, then the remainder when $$n$$ is divided by 9 is equal to __________.


**Answer:** 7

<details><summary>Solution</summary>

$$\begin{aligned}
& |\mathrm{A}|=2 \\
& \underbrace{\operatorname{adj}(\operatorname{adj}(\operatorname{adj} \ldots . .(\mathrm{a})))}_{2024 \text { times }}=|\mathrm{A}|^{(\mathrm{n}-1)^{2024}} \\
& =|\mathrm{A}|^{2024} \\
& =2^{2^{2024}}
\end{aligned}$$

$$\begin{aligned}
& 2^{2024}=\left(2^2\right) 2^{2022}=4(8)^{674}=4(9-1)^{674} \\
& \Rightarrow 2^{2024} \equiv 4(\bmod 9) \\
& \Rightarrow 2^{2024} \equiv 9 \mathrm{~m}+4, \mathrm{~m} \leftarrow \text { even } \\
& 2^{9 \mathrm{~m}+4} \equiv 16 \cdot\left(2^3\right)^{3 \mathrm{~m}} \equiv 16(\bmod 9) \\
& \quad \equiv 7
\end{aligned}$$

</details>

---

### Q109. (JEE MAIN 2024 · medium)

Let for any three distinct consecutive terms $$a, b, c$$ of an A.P, the lines $$a x+b y+c=0$$ be concurrent at the point $$P$$ and $$Q(\alpha, \beta)$$ be a point such that the system of equations

$$\begin{aligned}
& x+y+z=6, \\
& 2 x+5 y+\alpha z=\beta \text { and }
\end{aligned}$$

$$x+2 y+3 z=4$$, has infinitely many solutions. Then $$(P Q)^2$$ is equal to _________.


**Answer:** 113

<details><summary>Solution</summary>

$$\because \mathrm{a}, \mathrm{b}, \mathrm{c}$$ and in A.P

$$\Rightarrow 2 b=a+c \Rightarrow a-2 b+c=0$$

$$\therefore \mathrm{ax}+\mathrm{by}+\mathrm{c}$$ passes through fixed point $$(1,-2)$$

$$\therefore \mathrm{P}=(1,-2)$$

For infinite solution,

$$\begin{aligned}
& D=D_1=D_2=D_3=0 \\
& D:\left|\begin{array}{lll}
1 & 1 & 1 \\
2 & 5 & \alpha \\
1 & 2 & 3
\end{array}\right|=0 \\
& \Rightarrow \alpha=8 \\
& D_1:\left|\begin{array}{lll}
6 & 1 & 1 \\
\beta & 5 & \alpha \\
4 & 2 & 3
\end{array}\right|=0 \Rightarrow \beta=6 \\
& \therefore Q=(8,6) \\
& \therefore Q^2=113
\end{aligned}$$

</details>

---

### Q110. (JEE MAIN 2024 · medium)

Let $$A$$ be a $$2 \times 2$$ real matrix and $$I$$ be the identity matrix of order 2. If the roots of the equation $$|\mathrm{A}-x \mathrm{I}|=0$$ be $$-1$$ and 3, then the sum of the diagonal elements of the matrix $$\mathrm{A}^2$$ is


**Answer:** 10

<details><summary>Solution</summary>

$$|A-x I|=0$$

Roots are $$-$$1 and 3

Sum of roots $$=\operatorname{tr}(A)=2$$

Product of roots $$=|\mathrm{A}|=-3$$

Let $$A=\left[\begin{array}{ll}a & b \\ c & d\end{array}\right]$$

We have $$\mathrm{a}+\mathrm{d}=2$$

$$\mathrm{ad}-\mathrm{bc}=-3$$

$$A^2=\left[\begin{array}{ll}a & b \\
c & d
\end{array}\right] \times\left[\begin{array}{ll}
a & b \\
c & d
\end{array}\right]=\left[\begin{array}{ll}
a^2+b c & a b+b d \\
a c+c d & b c+d^2
\end{array}\right]$$

We need $$a^2+b c+b c+d^2$$

$$\begin{aligned}
& =a^2+2 b c+d^2 \\
& =(a+d)^2-2 a d+2 b c \\
& =4-2(a d-b c) \\
& =4-2(-3) \\
& =4+6 \\
& =10
\end{aligned}$$

</details>

---

### Q111. (JEE MAIN 2024 · medium)

Let $A=\left[\begin{array}{lll}2 & 0 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1\end{array}\right], B=\left[B_1, B_2, B_3\right]$, where $B_1, B_2, B_3$ are column matrics, and

$$
\mathrm{AB}_1=\left[\begin{array}{l}
1 \\
0 \\
0
\end{array}\right], \mathrm{AB}_2=\left[\begin{array}{l}
2 \\
3 \\
0
\end{array}\right], \quad \mathrm{AB}_3=\left[\begin{array}{l}
3 \\
2 \\
1
\end{array}\right]
$$

If $\alpha=|B|$ and $\beta$ is the sum of all the diagonal elements of $B$, then $\alpha^3+\beta^3$ is equal to ____________.


**Answer:** 28

<details><summary>Solution</summary>

$$\mathrm{A}=\left[\begin{array}{lll}
2 & 0 & 1 \\
1 & 1 & 0 \\
1 & 0 & 1
\end{array}\right] \quad \mathrm{B}=\left[\mathrm{B}_1, \mathrm{~B}_2, \mathrm{~B}_3\right]$$

$$\mathrm{B}_1=\left[\begin{array}{l}
\mathrm{x}_1 \\
\mathrm{y}_1 \\
\mathrm{z}_1
\end{array}\right], \quad \mathrm{B}_2=\left[\begin{array}{l}
\mathrm{x}_2 \\
\mathrm{y}_2 \\
\mathrm{z}_2
\end{array}\right], \quad \mathrm{B}_3=\left[\begin{array}{l}
\mathrm{x}_3 \\
\mathrm{y}_3 \\
\mathrm{z}_3
\end{array}\right]$$

$$\mathrm{AB}_1=\left[\begin{array}{lll}
2 & 0 & 1 \\
1 & 1 & 0 \\
1 & 0 & 1
\end{array}\right]\left[\begin{array}{l}
\mathrm{x}_1 \\
\mathrm{y}_1 \\
\mathrm{z}_1
\end{array}\right]=\left[\begin{array}{l}
1 \\
0 \\
0
\end{array}\right]$$

$$\begin{gathered}
\mathrm{x}_1=1, \mathrm{y}_1=-1, \mathrm{z}_1=-1 \\
\mathrm{AB}_2=\left[\begin{array}{lll}
2 & 0 & 1 \\
1 & 1 & 0 \\
1 & 0 & 1
\end{array}\right]\left[\begin{array}{l}
\mathrm{x}_2 \\
\mathrm{y}_2 \\
\mathrm{z}_2
\end{array}\right]=\left[\begin{array}{l}
2 \\
3 \\
0
\end{array}\right] \\
\mathrm{x}_2=2, \mathrm{y}_2=1, \mathrm{z}_2=-2 \\
\mathrm{AB}_3=\left[\begin{array}{lll}
2 & 0 & 1 \\
1 & 1 & 0 \\
1 & 0 & 1
\end{array}\right]\left[\begin{array}{l}
\mathrm{x}_3 \\
\mathrm{y}_3 \\
\mathrm{z}_3
\end{array}\right]=\left[\begin{array}{l}
3 \\
2 \\
1
\end{array}\right] \\
\mathrm{x}_3=2, \mathrm{y}_3=0, \mathrm{z}_3=-1 \\
\mathrm{~B}=\left[\begin{array}{ccc}
1 & 2 & 2 \\
-1 & 1 & 0 \\
-1 & -2 & -1
\end{array}\right] \\
\alpha=|\mathrm{B}|=3 \\
\beta=1 \\
\alpha^3+\beta^3=27+1=28
\end{gathered}$$

</details>

---

### Q112. (JEE ADVANCED 2024 · hard)

Let $\alpha$ and $\beta$ be the distinct roots of the equation $x^2+x-1=0$. Consider the set $T=\{1, \alpha, \beta\}$. For a $3 \times 3$ matrix $M=\left(a_{i j}\right)_{3 \times 3}$, define $R_i=a_{i 1}+a_{i 2}+a_{i 3}$ and $C_j=a_{1 j}+a_{2 j}+a_{3 j}$ for $i=1,2,3$ and $j=1,2,3$.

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
        
    

    
        
            List-I
            List-II
        
    
    
        
            (P) The number of matrices $ M = (a_{ij})_{3x3} $ with all entries in $ T $ such that $ R_i = C_j = 0 $ for all $ i, j $, is
            (1) 1
        
        
            (Q) The number of symmetric matrices $ M = (a_{ij})_{3x3} $ with all entries in $ T $ such that $ C_j = 0 $ for all $ j $, is
            (2) 12
        
        
            (R) Let $ M = (a_{ij})_{3x3} $ be a skew symmetric matrix such that $ a_{ij} \in T $ for $ i > j $. 

Then the number of elements in the set 

                $ \left\{ 
                    \begin{pmatrix}
                        x \\
                        y \\
                        z 
                    \end{pmatrix} : x, y, z \in \mathbb{R}, M 
                    \begin{pmatrix}
                        x \\
                        y \\
                        z 
                    \end{pmatrix} = 
                    \begin{pmatrix}
a_{12} \\
                        0 \\
                        
                        a_{13} 
                    \end{pmatrix}
                \right\} $ 
                is
            (3) infinite
        
        
            (S) Let $ M = (a_{ij})_{3x3} $ be a matrix with all entries in $ T $ such that $ R_i = 0 $ for all $ i $. Then the absolute value of the determinant of $ M $ is
            (4) 6
        
    

The correct option is

A. (P) $\rightarrow$ (4) $\quad$ (Q) $\rightarrow(2) \quad(\mathrm{R}) \rightarrow(5) \quad$ (S) $\rightarrow$ (1)
B. $(\mathrm{P}) \rightarrow(2) \quad(\mathrm{Q}) \rightarrow(4) \quad(\mathrm{R}) \rightarrow(1) \quad(\mathrm{S}) \rightarrow(5)$
C. $(\mathrm{P}) \rightarrow(2) \quad$ (Q) $\rightarrow(4) \quad(\mathrm{R}) \rightarrow(3) \quad$ (S) $\rightarrow$ (5)
D. (P) $\rightarrow$ (1) $\quad$ (Q) $\rightarrow$ (5) $\quad$ (R) $\rightarrow$ (3) $\quad$ (S) $\rightarrow$ (4)

**Answer:** C

<details><summary>Solution</summary>

$$\alpha, \beta$$ are roots of $$x^2+x-1=0$$

$$\begin{aligned}
& \therefore \alpha+\beta=-1 \Rightarrow 1+\alpha+\beta=0 \\
& M=\left[\begin{array}{lll}
\mathrm{a}_{11} & \mathrm{a}_{12} & \mathrm{a}_{13} \\
\mathrm{a}_{21} & \mathrm{a}_{22} & \mathrm{a}_{23} \\
\mathrm{a}_{31} & \mathrm{a}_{32} & \mathrm{a}_{33}
\end{array}\right]
\end{aligned}$$

(P) $$\quad M=\left[\begin{array}{lll}1 & \alpha & \beta \\ \alpha & \beta & 1 \\ \beta & 1 & \alpha\end{array}\right] \Rightarrow 3 ! \times 2=12$$

For one arrangement of row 1 we can arrange other two rows exactly in two ways and row 1 can be arranged in 3! ways

$$\therefore 3!\times 2=12 \text { ways }$$

(Q) $$\quad M=\left[\begin{array}{lll}x & a & b \\ a & y & c \\ b & c & z\end{array}\right] \Rightarrow$$ Consider one such arrangement with $$a=\alpha, b=\beta, c=1$$

a, b, c can be arranged in 3! ways and corresponding entries can be arranged in 1 way.

(R)

$$\begin{aligned}
& {\left[\begin{array}{ccc}
0 & a & b \\
-a & 0 & c \\
-b & -c & 0
\end{array}\right]\left[\begin{array}{l}
x \\
y \\
z
\end{array}\right]=\left[\begin{array}{c}
a \\
0 \\
-c
\end{array}\right]} \\
& a y+b z=a \\
& -a x+c z=0 \\
& -b x-c y=-c
\end{aligned}$$

It is observed that $$\mathrm{D}=\mathrm{D}_{\mathrm{x}}=\mathrm{D}_{\mathrm{y}}=\mathrm{D}_{\mathrm{z}}=0$$

$$\therefore$$ infinite solution

(S)

$$\begin{aligned}
& {\left[\begin{array}{lll}
1 & \alpha & \beta \\
\beta & \alpha & 1 \\
\alpha & 1 & \beta
\end{array}\right] } \\
& \Rightarrow \alpha \beta-1-\alpha \beta^2+\alpha^2+\beta^2-\alpha^2 \beta=0 \quad(\text { since } \alpha \beta=\alpha+\beta=-1)
\end{aligned}$$

</details>

---

### Q113. (JEE ADVANCED 2024 · hard)

Let $\mathbb{R}^2$ denote $\mathbb{R} \times \mathbb{R}$. Let

$$ S=\left\{(a, b, c): a, b, c \in \mathbb{R} \text { and } a x^2+2 b x y+c y^2>0 \text { for all }(x, y) \in \mathbb{R}^2-\{(0,0)\}\right\} . $$

Then which of the following statements is (are) TRUE?

A. $\left(2, \frac{7}{2}, 6\right) \in S$
B. If $\left(3, b, \frac{1}{12}\right) \in S$, then $|2 b|<1$.
C. For any given $(a, b, c) \in S$, the system of linear equations

$$ \begin{aligned} & a x+b y=1 \\ & b x+c y=-1 \end{aligned} $$

has a unique solution.
D. For any given $(a, b, c) \in S$, the system of linear equations

$$ \begin{aligned} & (a+1) x+b y=0 \\ & b x+(c+1) y=0 \end{aligned} $$

has a unique solution.

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
\text{(A)}\quad & \mathrm{ax}^2+2 \mathrm{bxy}+\mathrm{cy}^2>0 \forall(\mathrm{x}, \mathrm{y}) \in \mathbb{R}^2-\{(0,0)\} \\
& \Rightarrow \mathrm{ax}+2 \mathrm{bxy}+\mathrm{cy}^2 \text { must represent pair of imaginary lines and } \mathrm{a}, \mathrm{c}>0 . \\
& \Rightarrow \mathrm{b}^2$$\mathrm{(B)}\quad\mathrm{b}^2$$\mathrm{(C)}\quad$$ since $$\mathrm{b}^2 \neq \mathrm{ac}$$

$$\Rightarrow \mathrm{ax}+\mathrm{by}=1 \text { and } \mathrm{bx}+\mathrm{cy}=-1$$

are not parallel lines.

$$\mathrm{(D)}\quad\mathrm{ac}+\mathrm{a}+\mathrm{c}>\mathrm{b}^2 \Rightarrow$$ lines are not parallel.

$$\Rightarrow$$ Options (B), (C), (D) are Correct.

</details>

---

### Q114. (JEE ADVANCED 2024 · medium)

Let $S=\left\{A=\left(\begin{array}{lll}0 & 1 & c \\ 1 & a & d \\ 1 & b & e\end{array}\right): a, b, c, d, e \in\{0,1\}\right.$ and $\left.|A| \in\{-1,1\}\right\}$, where $|A|$ denotes the determinant of $A$. Then the number of elements in $S$ is __________.


**Answer:** 16

<details><summary>Solution</summary>

$$\begin{aligned}
& |A|=0(a e-b d)-1(e-d)+c(b-a) \\
& =c(b-a)+(d-e)
\end{aligned}$$

$$|\mathrm{A}| \in\{-1,1\}$$ and $$\mathrm{a}, \mathrm{b}, \mathrm{c}, \mathrm{d}, \mathrm{e} \in\{0,1\}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzdk0sq1/4cd749d7-9250-41b4-8311-5332e8c41e34/ad6eae80-5145-11ef-bb15-997f1b6a93a1/file-jaoe38c1lzdk0sq2.png)

</details>

---

### Q115. (JEE MAIN 2023 · medium)

Let the determinant of a square matrix A of order $m$ be $m-n$, where $m$ and $n$

 satisfy $4 m+n=22$ and $17 m+4 n=93$.

 If $\operatorname{det}(n \operatorname{adj}(\operatorname{adj}(m A)))=3^{a} 5^{b} 6^{c}$ then $a+b+c$ is equal to :

A. 96
B. 84
C. 109
D. 101

**Answer:** A

<details><summary>Solution</summary>

Given that $|A|=m-n$, and let's solve the system of linear equations to find the values of $m$ and $n$ :

$4m + n = 22$ ...... (1)

$17m + 4n = 93$ ....... (2)

We can multiply equation (1) by 4 to make the coefficients of $n$ in both equations equal:

$16m + 4n = 88$ ......... (3)

Now, subtract equation (3) from equation (2):

$(17m + 4n) - (16m + 4n) = 93 - 88$

$m = 5$

Now, we can find the value of $n$ by substituting $m$ into equation (1):

$4(5) + n = 22$

$20 + n = 22$

$n = 2$

Since the order of matrix A is $m$, the order is 5. Now, let's find the determinant of $n \operatorname{adj}(\operatorname{adj}(mA))$:

We know that $\operatorname{det}(A) = m-n = 3$.

$$
\begin{aligned}
& \therefore \operatorname{det}(n \operatorname{adj}(\operatorname{adj}(m A))) \\\\
& =|2 \operatorname{adj}(\operatorname{adj}(5 A))| \\\\
& =2^5|5 A|^{16} \\\\
& =2^5 5^{80}|A|^{16}=2^5 \cdot 3^{16} \cdot 5^{80} \\\\
& =3^{11} 5^{80} 6^5
\end{aligned}
$$

So, $a+b+c=96$

</details>

---

### Q116. (JEE MAIN 2023 · hard)

Let for $$A = \left[ {\matrix{
   1 & 2 & 3  \cr 
   \alpha  & 3 & 1  \cr 
   1 & 1 & 2  \cr 

 } } \right],|A| = 2$$. If $$\mathrm{|2\,adj\,(2\,adj\,(2A))| = {32^n}}$$, then $$3n + \alpha $$ is equal to

A. 11
B. 9
C. 12
D. 10

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& A=\left[\begin{array}{lll}
1 & 2 & 3 \\
\alpha & 3 & 1 \\
1 & 1 & 2
\end{array}\right] \\\\
& |A|=2
\end{aligned}
$$

$$
\begin{aligned}
\Rightarrow&1(6-1)-2(2 \alpha-1)+3(\alpha-3)=2\\\\
\Rightarrow&5-4 \alpha+2+3 \alpha-9=2\\\\
\Rightarrow&-\alpha-4=0\\\\
\Rightarrow&\alpha=-4
\end{aligned}
$$

Now, $$\mathrm{|2\,adj\,(2\,adj\,(2A))| = {32^n}}$$

$$ \Rightarrow $$ $$2^3|\operatorname{adj}(2 \operatorname{adj}(2 A))|$$ = ${32^n}$

$$
\begin{aligned}
\Rightarrow & 8|\operatorname{Adj}(2 \operatorname{Adj}(2 \mathrm{~A}))| = {32^n}\\\\
\Rightarrow &  8\left|\operatorname{Adj}\left(2 \times 2^2 \operatorname{Adj}(\mathrm{A})\right)\right| = {32^n} \\\\
\Rightarrow & 8\left|\operatorname{Adj}\left(2^3 \operatorname{AdjA}\right)\right| = {32^n} \\\\
\Rightarrow & 8\left|2^6 \operatorname{Adj}(\operatorname{AdjA})\right| = {32^n} \\\\
\Rightarrow & 2^3\left(2^6\right)^3|\operatorname{Adj}(\operatorname{Adj})| = {32^n} \\\\
\Rightarrow & 2^3 \cdot 2^{18}|\mathrm{~A}|^4 = {32^n} \\\\
\Rightarrow& 2^{21} \cdot 2^4 = {32^n}\\\\
\Rightarrow& 2^{25}  = {32^n}\\\\
\Rightarrow& \left(2^5\right)^5  = {32^n}\\\\
\Rightarrow& (32)^5  = {32^n}
\end{aligned}
$$

$$
\begin{array}{ll}
\therefore n=5 \\\\
\Rightarrow 3 n+\alpha=15-4=11
\end{array}
$$

</details>

---

### Q117. (JEE MAIN 2023 · medium)

If the system of equations

$$2 x+y-z=5$$

$$2 x-5 y+\lambda z=\mu$$

$$x+2 y-5 z=7$$

has infinitely many solutions, then $$(\lambda+\mu)^{2}+(\lambda-\mu)^{2}$$ is equal to

A. 916
B. 912
C. 920
D. 904

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& 2 x+y-z=5 \\
& 2 x-5 y+\lambda z=\mu \\
& x+2 y-5 z=7
\end{aligned}
$$

For infinite solution $\Delta=0=\Delta_1=\Delta_2=\Delta_3$

$$
\Delta=\left|\begin{array}{ccc}
2 & 1 & -1 \\
2 & -5 & \lambda \\
1 & 2 & -5
\end{array}\right|=0
$$

$$
\begin{aligned}
\Rightarrow& 2(25-2 \lambda)-(-10-\lambda)-(4+5)=0 \\\\
\Rightarrow& 50-4 \lambda+10+\lambda-9=0 \\\\
\Rightarrow& 51=3 \lambda \Rightarrow \lambda=17
\end{aligned}
$$

$$
\Delta_3=\left|\begin{array}{ccc}
5 & 2 & 1 \\
\mu & 2 & -5 \\
7 & 1 & 2
\end{array}\right|=0
$$

$$
\begin{aligned}
\Rightarrow & 2(-35-2 \mu)-(14-\mu)+5(4+5)=0 \\\\
\Rightarrow & -70-4 \mu-14+\mu+45=0 \\\\
\Rightarrow & -3 \mu=39 \\\\
\Rightarrow & -\mu=13
\end{aligned}
$$

Now $(\lambda+\mu)^2+(\lambda-\mu)^2$

$$
\begin{aligned}
& (17+13)^2+(17-13)^2 \\\\
& 900+16 \\\\
& =916
\end{aligned}
$$

</details>

---

### Q118. (JEE MAIN 2023 · medium)

For the system of linear equations

$$2 x+4 y+2 a z=b$$

$$x+2 y+3 z=4$$

$$2 x-5 y+2 z=8$$

which of the following is NOT correct?

A. It has infinitely many solutions if $$a=3, b=8$$
B. It has infinitely many solutions if $$a=3, b=6$$
C. It has unique solution if $$a=b=8$$
D. It has unique solution if $$a=b=6$$

**Answer:** B

<details><summary>Solution</summary>

The given system of equations is :

1. $$2x + 4y + 2az = b$$

2. $$x + 2y + 3z = 4$$

3. $$2x - 5y + 2z = 8$$

We can write this in matrix form :

$$
\begin{bmatrix}
2 & 4 & 2a \\
1 & 2 & 3 \\
2 & -5 & 2
\end{bmatrix}
\begin{bmatrix}
x \\
y \\
z
\end{bmatrix}
=
\begin{bmatrix}
b \\
4 \\
8
\end{bmatrix}
$$

First, we need to find the determinant of the coefficient matrix, which we'll call Δ. The coefficient matrix is :

$$
\begin{bmatrix}
2 & 4 & 2a \\
1 & 2 & 3 \\
2 & -5 & 2
\end{bmatrix}
$$

We find its determinant for 3 $$ \times $$ 3 matrices :

$$
\Delta = 2(2)(2) + 4(3)(2) + 2a(1)(-5) - 2a(2)(2) - 4(1)(2) - 2(3)(-5)
$$

$$
\Delta = 8 + 24 - 10a - 8a - 8 + 30
$$

$$
\Delta = -18a + 54
$$

$$
\Delta = -18(a - 3)
$$

Next, we substitute the third column of our matrix with the column of constants (b, 4, 8) and calculate the determinant Δ₃ :

$$
\begin{bmatrix}
2 & 4 & b \\
1 & 2 & 4 \\
2 & -5 & 8
\end{bmatrix}
$$

We find its determinant :

$$
\Delta_3 = 2(2)(8) + 4(4)(2) + b(1)(-5) - b(2)(2) - 4(1)(8) - 2(4)(-5)
$$

$$
\Delta_3 = 32 + 32 - 5b - 4b - 32 + 40
$$

$$
\Delta_3 = -9b + 72
$$

$$
\Delta_3 = 9(8 - b)
$$

Now, let's analyze the options :

1. For a=3 and b=8, we have Δ = 0 and Δ₃ = 0, which indicates an infinite number of solutions.

2. For a=3 and b=6, we have Δ = 0 and Δ₃ ≠ 0, which indicates no solution.

3. For a=8 and b=8, we have Δ ≠ 0, which indicates a unique solution.

4. For a=6 and b=6, we have Δ ≠ 0, which indicates a unique solution.

Therefore, the statement that is NOT correct is Option B: "It has infinitely many solutions if a=3, b=6", because in this case the system actually has no solution.

</details>

---

### Q119. (JEE MAIN 2023 · medium)

Let $$B=\left[\begin{array}{lll}1 & 3 & \alpha \\ 1 & 2 & 3 \\ \alpha & \alpha & 4\end{array}\right], \alpha > 2$$ be the adjoint of a matrix $$A$$ and $$|A|=2$$. Then 
$$\left[\begin{array}{ccc}\alpha & -2 \alpha & \alpha\end{array}\right] B\left[\begin{array}{c}\alpha \\ -2 \alpha \\ \alpha\end{array}\right]$$ is equal to :

A. 32
B. $$-$$16
C. 0
D. 16

**Answer:** B

<details><summary>Solution</summary>

$$
B=\left[\begin{array}{lll}
1 & 3 & \alpha \\
1 & 2 & 3 \\
\alpha & \alpha & 4
\end{array}\right], \alpha>2
$$

And $\operatorname{adj}(A)=B,|A|=2$

$$
\begin{aligned}
& \Rightarrow|\operatorname{adj}(A)|=|B| \\\\
& \Rightarrow 2^2=(8-3 \alpha)-3(4-3 \alpha)+\alpha(-\alpha) \\\\
& \Rightarrow \alpha^2-6 \alpha+8=0
\end{aligned}
$$

$$
\begin{aligned}
\Rightarrow & (\alpha-4)(\alpha-2)=0 \\\\
& \alpha=4,2 \text { but } \alpha>2 \text { so } \alpha=4
\end{aligned}
$$

Now

$$
\begin{aligned}
& {\left[\begin{array}{ccc}\alpha & -2 \alpha & \alpha\end{array}\right] B\left[\begin{array}{c}
\alpha \\
-2 \alpha \\
\alpha
\end{array}\right]=\left[\begin{array}{lll}
4-8 & 4
\end{array}\right]\left[\begin{array}{lll}
1 & 3 & 4 \\
1 & 2 & 3 \\
4 & 4 & 4
\end{array}\right]\left[\begin{array}{c}
4 \\
-8 \\
4
\end{array}\right]} \\\\
& =\left[\begin{array}{lll}
12 & 12 & 8
\end{array}\right]\left[\begin{array}{c}
4 \\
-8 \\
4
\end{array}\right] \\\\
& = {48-96+32=-16}
\end{aligned}
$$

</details>

---

### Q120. (JEE MAIN 2023 · easy)

The number of symmetric matrices of order 3, with all the entries from the set $$\{0,1,2,3,4,5,6,7,8,9\}$$ is :

A. $$10^{9}$$
B. $$9^{10}$$
C. $$10^{6}$$
D. $$6^{10}$$

**Answer:** C

<details><summary>Solution</summary>

Sure! A symmetric matrix is a square matrix that is equal to its transpose. For a matrix to be symmetric, the element at row i and column j must be equal to the element at row j and column i. In other words, $$A_{ij} = A_{ji}$$. 

For a 3 $$ \times $$ 3 symmetric matrix, it looks like this:

$$
\begin{pmatrix}
a & b & c \\
b & d & e \\
c & e & f \\
\end{pmatrix}
$$

Notice that there are only 6 unique elements we need to fill because of the symmetry:

- $$a$$ in the (1,1) position

- $$b$$ in the (1,2) and (2,1) positions

- $$c$$ in the (1,3) and (3,1) positions

- $$d$$ in the (2,2) position

- $$e$$ in the (2,3) and (3,2) positions

- $$f$$ in the (3,3) position

Each of these unique elements can take a value from the set $${0,1,2,3,4,5,6,7,8,9}$$, which has 10 elements. 

We have 10 choices for each of the 6 unique elements, so the total number of symmetric matrices can be calculated as:

$$10 \times 10 \times 10 \times 10 \times 10 \times 10 = 10^{6}$$

Thus, the total number of symmetric matrices of order 3 with entries from this set is $$10^{6}$$.

</details>

---

### Q121. (JEE MAIN 2023 · medium)

Let $$A=\left[\begin{array}{cc}1 & \frac{1}{51} \\ 0 & 1\end{array}\right]$$. If $$\mathrm{B}=\left[\begin{array}{cc}1 & 2 \\ -1 & -1\end{array}\right] A\left[\begin{array}{cc}-1 & -2 \\ 1 & 1\end{array}\right]$$, then the sum of all the elements of the matrix $$\sum_\limits{n=1}^{50} B^{n}$$ is equal to

A. 50
B. 75
C. 100
D. 125

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Let } C=\left[\begin{array}{cc}
1 & 2 \\
-1 & -1
\end{array}\right], \mathrm{D}=\left[\begin{array}{cc}
-1 & -2 \\
1 & 1
\end{array}\right] \\\\
& \mathrm{DC}=\left[\begin{array}{cc}
1 & 2 \\
-1 & -1
\end{array}\right]\left[\begin{array}{cc}
-1 & -2 \\
1 & 1
\end{array}\right]=\left[\begin{array}{ll}
1 & 0 \\
0 & 1
\end{array}\right]=\mathrm{I}
\end{aligned}
$$

$$
\begin{aligned}
& \mathrm{B}=\mathrm{CAD} \\\\
& \mathrm{B}^{\mathrm{n}}=\underbrace{(\mathrm{CAD})(\mathrm{CAD})(\mathrm{CAD}) \ldots(\mathrm{CAD})}_{\text {n-times }}
\end{aligned}
$$

$$
\Rightarrow \mathrm{B}^{\mathrm{n}}=\mathrm{CA}^{\mathrm{n}} \mathrm{D}
$$

$$
\mathrm{A}^2=\left[\begin{array}{cc}
1 & \frac{1}{51} \\
0 & 1
\end{array}\right]\left[\begin{array}{cc}
1 & \frac{1}{51} \\
0 & 1
\end{array}\right]=\left[\begin{array}{cc}
1 & \frac{2}{51} \\
0 & 1
\end{array}\right]
$$

$$
\mathrm{A}^3=\left[\begin{array}{cc}
1 & \frac{1}{51} \\
0 & 1
\end{array}\right]\left[\begin{array}{cc}
1 & \frac{2}{51} \\
0 & 1
\end{array}\right]=\left[\begin{array}{cc}
1 & \frac{3}{51} \\
0 & 1
\end{array}\right]
$$

$$
\text { Similarly } A^{\mathrm{n}}=\left[\begin{array}{cc}
1 & \frac{\mathrm{n}}{51} \\
0 & 1
\end{array}\right]
$$

$$
\begin{aligned}
\mathrm{B}^{\mathrm{n}} & =\left[\begin{array}{cc}
1 & 2 \\
-1 & -1
\end{array}\right]\left[\begin{array}{cc}
1 & \frac{\mathrm{n}}{51} \\
0 & 1
\end{array}\right]\left[\begin{array}{cc}
-1 & -2 \\
1 & 1
\end{array}\right] \\\\
& =\left[\begin{array}{cc}
1 & \frac{\mathrm{n}}{51}+2 \\
-1 & -\frac{\mathrm{n}}{51}-1
\end{array}\right]\left[\begin{array}{cc}
-1 & -2 \\
1 & 1
\end{array}\right] \\\\
& =\left[\begin{array}{cc}
\frac{\mathrm{n}}{51}+1 & \frac{\mathrm{n}}{51} \\
-\frac{\mathrm{n}}{51} & 1-\frac{\mathrm{n}}{51}
\end{array}\right]
\end{aligned}
$$

$$
\sum\limits_{n=1}^{50} B^n=\left[\begin{array}{cc}
50+\frac{50 \cdot 51}{2 \cdot 51} & \frac{50 \cdot 51}{2 \cdot 51} \\\\
\frac{-50 \cdot 51}{2 \cdot 51} & 50-\frac{50 \cdot 51}{2 \cdot 51}
\end{array}\right]=\left[\begin{array}{cc}
75 & 25 \\
-25 & 25
\end{array}\right]
$$

$$ \therefore $$ Sum of the elements = 100

</details>

---

### Q122. (JEE MAIN 2023 · medium)

If the system of linear equations

$$
\begin{aligned}
& 7 x+11 y+\alpha z=13 \\\\
& 5 x+4 y+7 z=\beta \\\\
& 175 x+194 y+57 z=361
\end{aligned}
$$

has infinitely many solutions, then $$\alpha+\beta+2$$ is equal to :

A. 6
B. 4
C. 5
D. 3

**Answer:** B

<details><summary>Solution</summary>

Given, 

$$
\begin{aligned}
& 7 x+11 y+\alpha z=13 \\\\
& 5 x+4 y+7 z=\beta \\\\
& 175 x+194 y+57 z=361
\end{aligned}
$$

$$
\text { For infinite solution, }\left|\begin{array}{ccc}
7 & 11 & \alpha \\
5 & 4 & 7 \\
175 & 194 & 57
\end{array}\right|=0
$$

$$
\Rightarrow\left|\begin{array}{ccc}
7 & 11 & \alpha \\
5 & 4 & 7 \\
0 & -81 & 57-25 \alpha
\end{array}\right|=0
$$

$$
\begin{aligned}
& \Rightarrow 81(49-5 \alpha)+(57-25 \alpha)(-27)=0 \\\\
& \Rightarrow 270 \alpha=-2430 \Rightarrow \alpha=-9
\end{aligned}
$$

And $\Delta_1=0$

$$
\begin{aligned}
& \left|\begin{array}{ccc}
13 & 11 & -9 \\
\beta & 4 & 7 \\
361 & 194 & 57
\end{array}\right|=0 \\\\
& \Rightarrow \beta=11
\end{aligned}
$$

$$
\therefore \alpha+\beta+2=4
$$

</details>

---

### Q123. (JEE MAIN 2023 · medium)

$$\left|\begin{array}{ccc}x+1 & x & x \\ x & x+\lambda & x \\ x & x & x+\lambda^{2}\end{array}\right|=\frac{9}{8}(103 x+81)$$, then $$\lambda, \frac{\lambda}{3}$$ are the roots of the equation :

A. $$4 x^{2}+24 x-27=0$$
B. $$4 x^{2}-24 x+27=0$$
C. $$4 x^{2}-24 x-27=0$$
D. $$4 x^{2}+24 x+27=0$$

**Answer:** B

<details><summary>Solution</summary>

$$\left|\begin{array}{ccc}x+1 & x & x \\ x & x+\lambda & x \\ x & x & x+\lambda^{2}\end{array}\right|=\frac{9}{8}(103 x+81)$$

Put $x=0$

$$
\begin{aligned}
& \left|\begin{array}{ccc}
1 & 0 & 0 \\
0 & \lambda & 0 \\
0 & 0 & \lambda^2
\end{array}\right|=\frac{9}{8} \times 81 \\\\
& \lambda^3=\frac{3^6}{2^3}
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow  \lambda=\frac{9}{2} \\\\
& \Rightarrow \frac{\lambda}{3}=\frac{3}{2}
\end{aligned}
$$

$$
\begin{aligned}
& \text { Equation: } x^2-\left(\frac{9}{2}+\frac{3}{2}\right) x+\frac{9}{2} \times \frac{3}{2}=0 \\\\
& \Rightarrow 4 x^2-24 x+27=0
\end{aligned}
$$

</details>

---

### Q124. (JEE MAIN 2023 · hard)

Let $$\mathrm{A}$$ be a $$2 \times 2$$ matrix with real entries such that $$\mathrm{A}'=\alpha \mathrm{A}+\mathrm{I}$$, where $$\alpha \in \mathbb{R}-\{-1,1\}$$. If $$\operatorname{det}\left(A^{2}-A\right)=4$$, then the sum of all possible values of $$\alpha$$ is equal to :

A. 2
B. $$\frac{3}{2}$$
C. 0
D. $$\frac{5}{2}$$

**Answer:** D

<details><summary>Solution</summary>

We have, $A^T=\alpha A+I$, where $A$ is $2 \times 2$ matrix and $\alpha \in R-\{-1,1\}$

$$
\begin{aligned}
\left(A^T\right)^T & =\alpha A^T+I \\\\
A & =\alpha A^T+I \\\\
A & =\alpha(\alpha A+I)+I  \left[\because A^T=\alpha A+I\right]\\\\
A & =\alpha^2 A+(\alpha+1) I \\\\
A & \left(1-\alpha^2\right)=(\alpha+1) I \\\\
A & =\frac{(\alpha+1)}{(1-\alpha)(1+\alpha)} I
\end{aligned}
$$

$$
\begin{aligned}
A & =\frac{1}{1-\alpha} I ..........(i)\\\\
|A| & =\frac{1}{(1-\alpha)^2} ...........(ii)
\end{aligned}
$$

Also,

$$
\begin{aligned}
\left|A^2-A\right| & =4 \\\\
|A||A-I| & =4 \\\\
\frac{1}{(1-\alpha)^2}\left|\left(\frac{1}{1-\alpha}-1\right) I\right| & =4 \\\\
\frac{1}{(1-\alpha)^2}\left|\left(\frac{\alpha}{1-\alpha}\right) I\right| & =4 \\\\
\frac{1}{(1-\alpha)^2} \times \frac{\alpha^2}{(1-\alpha)^2} & =4 \\\\
\frac{\alpha^2}{(1-\alpha)^4} & =4 \\\\
\frac{\alpha}{(1-\alpha)^2} & = \pm 2 \\\\
2(1-\alpha)^2 & = \pm \alpha
\end{aligned}
$$

If $2(1-\alpha)^2=\alpha$, then $2 \alpha^2-5 \alpha+2=0$

Sum of value of $\alpha=\frac{5}{2} \quad\left[\because\right.$ Sum of zero $\left.=\frac{\text {-Coefficient of } x}{\text { Coefficient of } x^2}\right]$

If $2(1-\alpha)^2=-\alpha$, then $2 \alpha^2-3 \alpha+2=0$

$\therefore$ No real value of $\alpha$

Hence, sum of all values of $\alpha=\frac{5}{2}$

</details>

---

### Q125. (JEE MAIN 2023 · medium)

If $$\mathrm{A}=\frac{1}{5 ! 6 ! 7 !}\left[\begin{array}{ccc}5 ! & 6 ! & 7 ! \\ 6 ! & 7 ! & 8 ! \\ 7 ! & 8 ! & 9 !\end{array}\right]$$, then $$|\operatorname{adj}(\operatorname{adj}(2 \mathrm{~A}))|$$ is equal to :

A. $$2^{12}$$
B. $$2^{20}$$
C. $$2^{8}$$
D. $$2^{16}$$

**Answer:** D

<details><summary>Solution</summary>

Given that

$$
\begin{aligned}
& A=\frac{1}{5 ! 6 ! 7 !}\left[\begin{array}{lll}
5 ! & 6 ! & 7 ! \\
6 ! & 7 ! & 8 ! \\
7 ! & 8 ! & 9 !
\end{array}\right] \\\\
& \Rightarrow|A|=\frac{1}{5 ! 6 ! 7 !}\left|\begin{array}{lll}
5 ! & 6 ! & 7 ! \\
6 ! & 7 ! & 8 ! \\
7 ! & 8 ! & 9 !
\end{array}\right| \\\\
& \Rightarrow|A|=\frac{1}{5 ! 6 ! 7 !} \times 5 ! 6 ! 7 !\left|\begin{array}{lll}
1 & 6 & 7 \times 6 \\
1 & 7 & 8 \times 7 \\
1 & 8 & 9 \times 8
\end{array}\right|
\end{aligned}
$$

$$
\begin{aligned}
& R_3 \rightarrow R_3-R_2 \text { and } R_2 \rightarrow R_2-R_1 \\\\
& |A|=\left|\begin{array}{lll}
1 & 6 & 42 \\
0 & 1 & 14 \\
0 & 1 & 16
\end{array}\right|=2 \\\\
& |\operatorname{adj}(\operatorname{adj}(2 A))|=|2 A|^{(n-1)^2} \\\\
& =|2 A|^4=\left(2^3|A|\right)^4=2^{12}|A|^4=2^{16}
\end{aligned}
$$

</details>

---

### Q126. (JEE MAIN 2023 · medium)

If A is a 3 $$\times$$ 3 matrix and $$|A| = 2$$, then $$|3\,adj\,(|3A|{A^2})|$$ is equal to :

A. $${3^{12}}\,.\,{6^{10}}$$
B. $${3^{11}}\,.\,{6^{10}}$$
C. $${3^{12}}\,.\,{6^{11}}$$
D. $${3^{10}}\,.\,{6^{11}}$$

**Answer:** B

<details><summary>Solution</summary>

Given that $A$ is $3 \times 3$ matrix and $|A|=2$

$$
\begin{aligned}
& \text { Now, | 3adj }\left(|3 A| A^2\right) \text { | } \\\\
& =3^3\left|\operatorname{adj}\left(|3 A| A^2\right)\right| \\\\
& =3^3\left|\operatorname{adj}\left(54 A^2\right)\right| \\\\
& =3^3\left|54 A^2\right|^2 \\\\
& =3^3 \times\left(54^3\right)^2 \times|A|^4 \\\\
& =3^3 \times(54)^6 \times 2^4 ~~~~~ {[|A|=2 \text { given }]} \\\\
& =3^3 \times\left(3^3 \times 2\right)^6 \times 2^4 ~~~~~ {\left[\left(a^m\right)^n=a^{m n}\right]} \\\\
& =3^{11} \times 3^{10} \times 2^{10} ~~~~~~~ {\left[(a b)^m=a^m b^m\right]} \\\\
& =(3)^{11} \times(6)^{10}
\end{aligned}
$$

</details>

---

### Q127. (JEE MAIN 2023 · medium)

For the system of linear equations

$$2x - y + 3z = 5$$

$$3x + 2y - z = 7$$

$$4x + 5y + \alpha z = \beta $$,

which of the following is **NOT** correct?

A. The system has infinitely many solutions for $$\alpha=-6$$ and $$\beta=9$$
B. The system has a unique solution for $$\alpha$$ $$ \ne $$ $$-5$$ and $$\beta=8$$
C. The system is inconsistent for $$\alpha=-5$$ and $$\beta=8$$
D. The system has infinitely many solutions for $$\alpha=-5$$ and $$\beta=9$$

**Answer:** A

<details><summary>Solution</summary>

Given system of linear equation is

$$
\begin{gathered}
2 x-y+3 z=5 \\\\
3 x+2 y-z=7 \\\\
4 x+5 y+\alpha z=\beta \\\\
\text { Now, } \Delta=\left|\begin{array}{ccc}
2 & -1 & 3 \\
3 & 2 & -1 \\
4 & 5 & \alpha
\end{array}\right|=7(\alpha+5)
\end{gathered}
$$

So, this system of equation has unique solution, if $\alpha \neq-5$

and $\Delta_1=\left|\begin{array}{ccc}5 & -1 & 3 \\ 7 & 2 & -1 \\ \beta & 5 & \alpha\end{array}\right|=17 \alpha-5 \beta+30$

and $\Delta_2=\left|\begin{array}{ccc}2 & 5 & 3 \\ 3 & 7 & -1 \\ 4 & \beta & \alpha\end{array}\right|=-11 \beta+\alpha+104$

and $\Delta_3=\left|\begin{array}{ccc}2 & -1 & 5 \\ 3 & 2 & 7 \\ 4 & 5 & \beta\end{array}\right|=7(\beta-9)$

For infinitely many solutions,

$$
\Delta=\Delta_1=\Delta_2=\Delta_3=0
$$

$$
\begin{aligned}
& \text { So, }  \Delta=0 \\\\
& \Rightarrow 7(\alpha+5)=0 \\\\
& \Rightarrow \alpha=-5
\end{aligned}
$$

$$
\begin{aligned}
& \Delta_3 =0 \\\\
& \Rightarrow 7(\beta-9) =0 \\\\
& \Rightarrow  \beta  =9
\end{aligned}
$$

If $\alpha=-5$ and $\beta=8$, then $\Delta$ equals zero but $\Delta_3$ does not, which would imply the system is inconsistent for $\alpha=-5$ and $\beta=8$.

Therefore, the option "The system is inconsistent for $\alpha=-5$ and $\beta=8$ " is correct.

</details>

---

### Q128. (JEE MAIN 2023 · medium)

If $$A=\left[\begin{array}{cc}1 & 5 \\ \lambda & 10\end{array}\right], \mathrm{A}^{-1}=\alpha \mathrm{A}+\beta \mathrm{I}$$ and $$\alpha+\beta=-2$$, then $$4 \alpha^{2}+\beta^{2}+\lambda^{2}$$ is equal to :

A. 12
B. 10
C. 19
D. 14

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{A}=\left[\begin{array}{cc}
1 & 5 \\
\lambda & 10
\end{array}\right] \\\\
& \Rightarrow|\mathrm{A}-x \mathrm{I}|=0 \\\\
& \Rightarrow\left|\begin{array}{cc}
1-x & 5 \\
\lambda & 10-x
\end{array}\right|=0 \\\\
& \Rightarrow(1-x)(10-x)-5 \lambda=0 \\\\
& \Rightarrow 10-11 x+x^2-5 \lambda=0
\end{aligned}
$$

Also, $\Rightarrow \mathrm{A}^{-1}=\alpha \mathrm{A}+\beta \mathrm{I}$

$$
\Rightarrow \alpha A^2+\beta A-I=0
$$

and $A^2-11 A+(10-5 \lambda) I=0$

On solving, we get

$$
\alpha=\frac{1}{5}, \beta=-\frac{11}{5}
$$

$$
\begin{aligned}
& \text { So, } 5 \lambda-10=5 \Rightarrow \lambda=3 \\\\
& \therefore 4 \alpha^2+\beta^2+\lambda^2 \\\\
& =4\left(\frac{1}{25}\right)+\left(\frac{121}{25}\right)+9 \\\\
& =\frac{125}{25}+9=14
\end{aligned}
$$

</details>

---

### Q129. (JEE MAIN 2023 · medium)

Let S be the set of all values of $$\theta \in[-\pi, \pi]$$ for which the system of linear equations

$$x+y+\sqrt{3} z=0$$

$$-x+(\tan \theta) y+\sqrt{7} z=0$$

$$x+y+(\tan \theta) z=0$$

has non-trivial solution. Then $$\frac{120}{\pi} \sum_\limits{\theta \in \mathrm{s}} \theta$$ is equal to :

A. 40
B. 30
C. 10
D. 20

**Answer:** D

<details><summary>Solution</summary>

Since, the given system has a non trivial solution,

$$
\text { So, } \Delta=0
$$

$$
\Rightarrow \Delta=\left|\begin{array}{ccc}
1 & 1 & \sqrt{3} \\
-1 & \tan \theta & \sqrt{7} \\
1 & 1 & \tan \theta
\end{array}\right|=0
$$

$$
\begin{aligned}
& \Rightarrow 1\left(\tan ^2 \theta-\sqrt{7}\right)-1(-\tan \theta-\sqrt{7})+\sqrt{3}(-1-\tan \theta)=0 \\\\
& \Rightarrow \tan ^2 \theta-\sqrt{7}+\tan \theta+\sqrt{7}-\sqrt{3}-\sqrt{3} \tan \theta=0 \\\\
& \Rightarrow \tan \theta(\tan \theta-\sqrt{3})+1(\tan \theta-\sqrt{3})=0 \\\\
& \Rightarrow \tan \theta=\sqrt{3} \text { or } \tan \theta=-1 \\\\
& \therefore \theta=\left\{\frac{\pi}{3}, \frac{-2 \pi}{3}, \frac{-\pi}{4}, \frac{3 \pi}{4}\right\} \\\\
& \text { So, } \frac{120}{\pi} \sum \theta=\frac{120}{\pi}\left\{\frac{4 \pi-8 \pi-3 \pi+9 \pi}{12}\right\} \\\\
& =\frac{120}{\pi}\left[\frac{2 \pi}{12}\right]=20
\end{aligned}
$$

</details>

---

### Q130. (JEE MAIN 2023 · hard)

Let $$A=\left[\begin{array}{ccc}2 & 1 & 0 \\ 1 & 2 & -1 \\ 0 & -1 & 2\end{array}\right]$$. If $$|\operatorname{adj}(\operatorname{adj}(\operatorname{adj} 2 A))|=(16)^{n}$$, then $$n$$ is equal to :

A. 9
B. 8
C. 10
D. 12

**Answer:** C

<details><summary>Solution</summary>

We have,

$$
\begin{aligned}
& |\mathrm{A}|=\left|\begin{array}{ccc}
2 & 1 & 0 \\
1 & 2 & -1 \\
0 & -1 & 2
\end{array}\right|=2(4-1)-1(2-0)+0 \\\\
& =6-2=4 \\\\
& \text { So, }|2 \mathrm{~A}|=2^3|\mathrm{~A}|=8 \times 4=32 \\\\
& \text { Now, }|\operatorname{adj}(\operatorname{adj}(\operatorname{adj} 2 \mathrm{~A}))|=|2 \mathrm{~A}|^{(n-1)^3} \\\\
& =(32)^{2^3}=32^8 \\\\
& \Rightarrow 16^n=(32)^8=2^8 \times 16^8 \\\\
& \Rightarrow 16^n=16^{2+8} \Rightarrow n=10
\end{aligned}
$$

**Concepts :**

(a) $|k \mathrm{~A}|=k^n|\mathrm{~A}|$

(b) $|\operatorname{adj} \mathrm{A}|=|\mathrm{A}|^{n-1}$

</details>

---

### Q131. (JEE MAIN 2023 · medium)

Let $$P=\left[\begin{array}{cc}\frac{\sqrt{3}}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{\sqrt{3}}{2}\end{array}\right], A=\left[\begin{array}{ll}1 & 1 \\ 0 & 1\end{array}\right]$$ and $$Q=P A P^{T}$$. If $$P^{T} Q^{2007} P=\left[\begin{array}{ll}a & b \\ c & d\end{array}\right]$$, then $$2 a+b-3 c-4 d$$ equal to :

A. 2004
B. 2006
C. 2007
D. 2005

**Answer:** D

<details><summary>Solution</summary>

$$
\text { Here, } P=\left[\begin{array}{cc}
\frac{\sqrt{3}}{2} & \frac{1}{2} \\
\frac{-1}{2} & \frac{\sqrt{3}}{2}
\end{array}\right], A=\left[\begin{array}{ll}
1 & 1 \\
0 & 1
\end{array}\right]
$$

$$
\text { Here, } \mathrm{PP}^{\mathrm{T}}=\left[\begin{array}{cc}
\frac{\sqrt{3}}{2} & \frac{1}{2} \\
\frac{-1}{2} & \frac{\sqrt{3}}{2}
\end{array}\right]\left[\begin{array}{cc}
\frac{\sqrt{3}}{2} & \frac{-1}{2} \\
\frac{1}{2} & \frac{\sqrt{3}}{2}
\end{array}\right]
$$

$$
=\left[\begin{array}{cc}
\frac{3}{4}+\frac{1}{4} & -\frac{\sqrt{3}}{4}+\frac{\sqrt{3}}{4} \\
\frac{-\sqrt{3}}{4}+\frac{\sqrt{3}}{4} & \frac{1}{4}+\frac{3}{4}
\end{array}\right]=\left[\begin{array}{ll}
1 & 0 \\
0 & 1
\end{array}\right]=\mathrm{I}
$$

Similarly $P^T P=1$

$$ \because $$ $$Q=P A P^{T}$$

Now, $Q^{2007}=\left(P A P^T\right)\left(P A P^T\right) \ldots 2007$ times $=P A^{2007} P^T$

$$
\begin{aligned}
& \text { As, } A=\left[\begin{array}{ll}
1 & 1 \\
0 & 1
\end{array}\right] \\\\
& \Rightarrow A^2=\left[\begin{array}{ll}
1 & 1 \\
0 & 1
\end{array}\right]\left[\begin{array}{ll}
1 & 1 \\
0 & 1
\end{array}\right]=\left[\begin{array}{ll}
1+0 & 1+1 \\
0+0 & 0+1
\end{array}\right]=\left[\begin{array}{ll}
1 & 2 \\
0 & 1
\end{array}\right]
\end{aligned}
$$

$$
A^3=\left[\begin{array}{ll}
1 & 3 \\
0 & 1
\end{array}\right]
$$

.

.

.

.

$$
A^{2007}=\left[\begin{array}{cc}
1 & 2007 \\
0 & 1
\end{array}\right]
$$

$$
\begin{aligned}
& \text { Hence, } \mathrm{P}^{\mathrm{T}} \mathrm{Q}^{2007} \mathrm{P}=\mathrm{A}^{2007}=\left[\begin{array}{cc}
1 & 2007 \\
0 & 1
\end{array}\right] \\\\
& \Rightarrow\left[\begin{array}{ll}
a & b \\
c & d
\end{array}\right]=\left[\begin{array}{cc}
1 & 2007 \\
0 & 1
\end{array}\right]
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow a=1, b=2007, c=0, d=1 \\\\
& \therefore 2 a+b-3 c-4 d=2(1)+2007-3(0)-4(1) \\\\
& =2+2007-4=2005
\end{aligned}
$$

</details>

---

### Q132. (JEE MAIN 2023 · medium)

Let $$P$$ be a square matrix such that $$P^{2}=I-P$$. For $$\alpha, \beta, \gamma, \delta \in \mathbb{N}$$, if $$P^{\alpha}+P^{\beta}=\gamma I-29 P$$ and $$P^{\alpha}-P^{\beta}=\delta I-13 P$$, then $$\alpha+\beta+\gamma-\delta$$ is equal to :

A. 18
B. 22
C. 24
D. 40

**Answer:** C

<details><summary>Solution</summary>

We have, $P^2=I-P$

$$
\begin{aligned}
\Rightarrow P^4 & =(I-P)^2=I+P^2-2 P \\\\
& =2 I-3 P \text { [Using Eq. (i)] }
\end{aligned}
$$

$$
\begin{aligned}
\Rightarrow P^8 & =(2 I-3 P)^2 \\\\
& =4 I+9 P^2-12 P \\\\
& =13 I-21 P \text { [Using Eq. (i)] }
\end{aligned}
$$

and

$$
\begin{aligned}
P^6 & =(I-P)(2 I-3 P) \\\\
& =2 I-3 P-2 P+3 P^2 \\\\
& =5 I-8 P \text { [Using Eq. (i)] }
\end{aligned}
$$

$\begin{aligned} & \text { Now, } P^8+P^6=18 I-29 P \\\\ & \text { and } P^8-P^6=8 I-13 P \\\\ & \therefore \alpha=8, \beta=6, \gamma=18, \delta=8 \\\\ & \therefore \alpha+\beta+\gamma-\delta=8+6+18-8=24\end{aligned}$

</details>

---

### Q133. (JEE MAIN 2023 · medium)

For the system of equations

$$x+y+z=6$$

$$x+2 y+\alpha z=10$$

$$x+3 y+5 z=\beta$$, which one of the following is **NOT** true?

A. System has a unique solution for $$\alpha=3,\beta\ne14$$.
B. System has infinitely many solutions for $$\alpha=3, \beta=14$$.
C. System has no solution for $$\alpha=3, \beta=24$$.
D. System has a unique solution for $$\alpha=-3, \beta=14$$.

**Answer:** A

<details><summary>Solution</summary>

Given system of equations,

$$
\begin{aligned}
x+y+z & =6 ........(i)\\\\
x+2 y+\alpha z & =10 ........(ii)\\\\
x+3 y+5 z & =\beta ........(iii)
\end{aligned}
$$

Here, 

$$
\begin{aligned}
\Delta & =\left|\begin{array}{lll}
1 & 1 & 1 \\
1 & 2 & \alpha \\
1 & 3 & 5
\end{array}\right| \\\\
& =1(10-3 \alpha)-1(5-\alpha)+1(3-2) \\\\
& =10-3 \alpha-5+\alpha+1 \\\\
& =6-2 \alpha
\end{aligned}
$$

For unique solution, $\Delta \neq 0$

$$
\Rightarrow 6-2 \alpha \neq 0 \Rightarrow \alpha \neq 3
$$

When, $\alpha=3$

$$
\begin{aligned}
\Delta_1 & =\left|\begin{array}{ccc}
6 & 1 & 1 \\
10 & 2 & 3 \\
\beta & 3 & 5
\end{array}\right| \\\\
& =\left|\begin{array}{ccc}
0 & 1 & 0 \\
-2 & 2 & 1 \\
\beta-18 & 3 & 2
\end{array}\right|=-1(-4-\beta+18) \\\\
& =\beta-14
\end{aligned}
$$

and 

$\begin{aligned} \Delta_2 & =\left|\begin{array}{ccc}1 & 6 & 1 \\ 1 & 10 & 3 \\ 1 & \beta & 5\end{array}\right| \\\\ & =1(50-3 \beta)-6(5-3)+1(\beta-10) \\\\ & =50-3 \beta-12+\beta-10 \\\\ & =28-2 \beta=2(14-\beta)\end{aligned}$

and

$$
 \begin{aligned}
\Delta_3 & =\left|\begin{array}{ccc}
1 & 1 & 6 \\
1 & 2 & 10 \\
1 & 3 & \beta
\end{array}\right| \\
& =1(2 \beta-30)-1(\beta-10)+6(3-2) \\\\
& =2 \beta-30-\beta+10+6 \\\\
& =\beta-14
\end{aligned}
$$

Thus, at $\beta=14, \Delta_1=\Delta_2=\Delta_3=0$

$$
\Rightarrow \alpha=3, \beta=14$$

So, system has infinite solutions.

</details>

---

### Q134. (JEE MAIN 2023 · medium)

If the system of equations

$$x+y+a z=b$$

$$2 x+5 y+2 z=6$$

$$x+2 y+3 z=3$$

has infinitely many solutions, then $$2 a+3 b$$ is equal to :

A. 28
B. 25
C. 20
D. 23

**Answer:** D

<details><summary>Solution</summary>

Given system of equations,

$$
\text { and } \quad \begin{aligned}
x+y+a z & =b \\
2 x+5 y+2 z & =6 \\
x+2 y+3 z & =3
\end{aligned}
$$

Since, given system of equation has infinitely many solutions

$$
\therefore D=0 \text { and } D_1=D_2=D_3=0
$$

$$
\begin{aligned}
& \text { Here, } D=\left|\begin{array}{lll}
1 & 1 & a \\
2 & 5 & 2 \\
1 & 2 & 3
\end{array}\right|=0 \\\\
& \Rightarrow 1(15-4)-1(6-2)+a(4-5)=0 \\\\
& \Rightarrow -a+11-4=0 \\\\
& \Rightarrow  a=7
\end{aligned}
$$

$$
\begin{aligned}
& \text { and } D_1=\left|\begin{array}{ccc}
b & 1 & a \\
6 & 5 & 2 \\
3 & 2 & 3
\end{array}\right|=0 \\\\
& \Rightarrow b(15-4)-1(18-6)+a(12-15)=0 \\\\
& \Rightarrow 11 b-12-3 a=0 \\\\
& \Rightarrow 11 b-12-21=0 ~~~~~~~(\because a=7)\\\\
& \Rightarrow 11 b-33=0 \\\\
& \Rightarrow b=3 \\\\
& \therefore 2 a+3 b=2(7)+3(3)=14+9=23
\end{aligned}
$$

</details>

---

### Q135. (JEE MAIN 2023 · medium)

Let $$\mathrm{A}=\left[\mathrm{a}_{\mathrm{ij}}\right]_{2 \times 2}$$, where $$\mathrm{a}_{\mathrm{ij}} \neq 0$$ for all $$\mathrm{i}, \mathrm{j}$$ and $$\mathrm{A}^{2}=\mathrm{I}$$. Let a be the sum of all diagonal elements of $$\mathrm{A}$$ and $$\mathrm{b}=|\mathrm{A}|$$. Then $$3 a^{2}+4 b^{2}$$ is equal to :

A. 4
B. 3
C. 14
D. 7

**Answer:** A

<details><summary>Solution</summary>

Given, $A^2=I$

and $b=|A|$

Let
$$
A=\left[\begin{array}{ll}
a_1 & b_1 \\
a_2 & b_2
\end{array}\right]
$$

$$
\begin{aligned}
\therefore \quad A^2 & =\left[\begin{array}{ll}
a_1 & b_1 \\
a_2 & b_2
\end{array}\right]\left[\begin{array}{ll}
a_1 & b_1 \\
a_2 & b_2
\end{array}\right] \\\\
& =\left[\begin{array}{cc}
a_1^2+b_1 a_2 & a_1 b_1+b_1 b_2 \\
a_1 a_2+a_2 b_2 & b_1 a_2+b_2^2
\end{array}\right]=\left[\begin{array}{ll}
1 & 0 \\
0 & 1
\end{array}\right] \left(\because A^2=I\right)
\end{aligned}
$$

By equality of matrices, we get

$$
\begin{aligned}
& a_1 a_2+a_2 b_2=0 \text { and } a_1 b_1+b_1 b_2=0 \\\\
&\Rightarrow  a_2\left(a_1+b_2\right)=0 \text { and } b_1\left(a_1+b_2\right)=0 \\\\
&\Rightarrow  a_1+b_2=0 \text { (since, } b_1, a_2 \neq 0 \text { ) }\\\\
&\Rightarrow  \text { Sum of diagonal elements }=0 \\\\
&\Rightarrow a=0
\end{aligned}
$$

$$
\begin{aligned}
& \text { Now, } A^2=I \\\\
& \Rightarrow \left|A^2\right|=1 \\\\
& \Rightarrow |A|^2=1 ~~~~~~~\left(\because\left|A^n\right|=|A|^n\right)\\\\
& \Rightarrow  b^2=1 ~~~~~~~~~~~(\because|A|=b)\\\\
& \therefore 3 a^2+4 b^2=3(0)+4(1)=4
\end{aligned}
$$

</details>

---

### Q136. (JEE MAIN 2023 · medium)

For the system of linear equations $$\alpha x+y+z=1,x+\alpha y+z=1,x+y+\alpha z=\beta$$, which one of the following statements is **NOT** correct?

A. It has infinitely many solutions if $$\alpha=1$$ and $$\beta=1$$
B. It has infinitely many solutions if $$\alpha=2$$ and $$\beta=-1$$
C. $$x+y+z=\frac{3}{4}$$ if $$\alpha=2$$ and $$\beta=1$$
D. It has no solution if $$\alpha=-2$$ and $$\beta=1$$

**Answer:** B

<details><summary>Solution</summary>

For infinite solution $\Delta=\Delta_x=\Delta_y=\Delta_z=0$

$$
\Delta=\left|\begin{array}{lll}
\alpha & 1 & 1 \\
1 & \alpha & 1 \\
1 & 1 & \alpha
\end{array}\right|=0 \Rightarrow\left(\alpha^3-3 \alpha+2\right)=0 \Rightarrow \alpha=1,-2
$$

If $\beta=1$, then all planes are overlapping

$\therefore$ Option (A) is correct.

**Option (B) :**

If $\alpha=2 \Rightarrow \Delta \neq 0$

$\therefore $ Unique solution exist

$\therefore$ Option (B) is incorrect.

**Option (C) :**

$$
\begin{aligned}
& \alpha=2, \beta=1 \\\\
& 2 x+y+z=1 \\\\
& x+2 y+z=1 \\\\
& x+y+2 z=1
\end{aligned}
$$

Adding all three equations,

$$
x+y+z=\frac{3}{4}
$$

$\therefore$ option (C) is correct.

**Option (D) :**

If $\alpha=-2$ and $\beta=1$, then $\Delta=0, \Delta_x \neq 0$

$\therefore$ No solution.

$\therefore$ Option (D) is correct.

</details>

---

### Q137. (JEE MAIN 2023 · medium)

If $$A = {1 \over 2}\left[ {\matrix{
   1 & {\sqrt 3 }  \cr 
   { - \sqrt 3 } & 1  \cr 

 } } \right]$$, then :

A. $$\mathrm{A^{30}-A^{25}=2I}$$
B. $$\mathrm{A^{30}+A^{25}-A=I}$$
C. $$\mathrm{A^{30}=A^{25}}$$
D. $$\mathrm{A^{30}+A^{25}+A=I}$$

**Answer:** B

<details><summary>Solution</summary>

$$A = {1 \over 2}\left[ {\matrix{
   1 & {\sqrt 3 }  \cr 
   { - \sqrt 3 } & 1  \cr 

 } } \right]$$

Let $\theta=\frac{\pi}{3}$

$$
\begin{aligned}
A^2 & =\left[\begin{array}{cc}
\cos \theta & \sin \theta \\\\
-\sin \theta & \cos \theta
\end{array}\right]\left[\begin{array}{cc}
\cos \theta & \sin \theta \\\\
-\sin \theta & \cos \theta
\end{array}\right] \\\\
& =\left[\begin{array}{cc}
\cos 2 \theta & \sin 2 \theta \\\\
-\sin 2 \theta & \cos 2 \theta
\end{array}\right] \\\\
A^3 & =\left[\begin{array}{cc}
\cos 2 \theta & \sin 2 \theta \\\\
-\sin 2 \theta & \cos 2 \theta
\end{array}\right]\left[\begin{array}{cc}
\cos \theta & \sin \theta \\\\
-\sin \theta & \cos \theta
\end{array}\right] \\\\
& =\left[\begin{array}{cc}
\cos 3 \theta & \sin 3 \theta \\\\
-\sin 3 \theta & \cos 3 \theta
\end{array}\right]
\end{aligned}
$$

$\begin{aligned} & \therefore \quad A^{30}=\left[\begin{array}{cc}\cos 30 \theta & \sin 30 \theta \\\\ -\sin 30 \theta & \cos 30 \theta\end{array}\right]=\left[\begin{array}{ll}1 & 0 \\ 0 & 1\end{array}\right] \\\\ & A^{25}=\left[\begin{array}{cc}\cos 25 \theta & \sin 25 \theta \\\\ -\sin 25 \theta & \cos 25 \theta\end{array}\right]=\frac{1}{2}\left[\begin{array}{cc}1 & \sqrt{3} \\ -\sqrt{3} & 1\end{array}\right]=A \\\\ & \therefore \quad A^{30}+A^{25}-A=I\end{aligned}$

</details>

---

### Q138. (JEE MAIN 2023 · medium)

Let $$S$$ denote the set of all real values of $$\lambda$$ such that the system of equations

$$\lambda x+y+z=1$$

$$x+\lambda y+z=1$$

$$x+y+\lambda z=1$$

is inconsistent, then $$\sum_\limits{\lambda \in S}\left(|\lambda|^{2}+|\lambda|\right)$$ is equal to

A. 12
B. 2
C. 4
D. 6

**Answer:** D

<details><summary>Solution</summary>

$\left|\begin{array}{lll}\lambda & 1 & 1 \\ 1 & \lambda & 1 \\ 1 & 1 & \lambda\end{array}\right|=0$

$$
\begin{aligned}
& \lambda\left(\lambda^{2}-1\right)-1(\lambda-1)+1(1-\lambda)=0 \\\\
& \Rightarrow \lambda^{3}-\lambda-\lambda+1+1-\lambda=0 \\\\
& \Rightarrow \lambda^{3}-3 \lambda+2=0 \\\\
& \Rightarrow (\lambda-1)\left(\lambda^{2}+\lambda-2\right)=0
\end{aligned}
$$

$\Rightarrow$ $\lambda=1,-2$

For $\lambda=1 \Rightarrow \infty$ solution

$\lambda=-2 \Rightarrow$ no solution

$\sum\limits_{\lambda \in S}|\lambda|^{2}+|\lambda|=6$

</details>

---

### Q139. (JEE MAIN 2023 · medium)

For the system of linear equations

$$x+y+z=6$$

$$\alpha x+\beta y+7 z=3$$

$$x+2 y+3 z=14$$

which of the following is **NOT** true ?

A. If $$\alpha=\beta=7$$, then the system has no solution
B. For every point $$(\alpha, \beta) \neq(7,7)$$ on the line $$x-2 y+7=0$$, the system has infinitely many solutions
C. There is a unique point $$(\alpha, \beta)$$ on the line $$x+2 y+18=0$$ for which the system has infinitely many solutions
D. If $$\alpha=\beta$$ and $$\alpha \neq 7$$, then the system has a unique solution

**Answer:** B

<details><summary>Solution</summary>

$\Delta=\left|\begin{array}{ccc}1 & 1 & 1 \\ \alpha & \beta & 7 \\ 1 & 2 & 3\end{array}\right|$

$$
\begin{aligned}
& =1(3 \beta-14)-1(3 \alpha-7)+1(2 \alpha-\beta) \\\\
& =3 \beta-14+7-3 \alpha+2 \alpha-\beta \\\\
& =2 \beta-\alpha-7
\end{aligned}
$$

So, for $\alpha=\beta \neq 7, \Delta \neq 0$ so unique solution.

$\alpha=\beta=7$, equation (i) and (ii) represent 2 parallel planes so no solution.

If $\alpha-2 \beta+7=0$, but $(\alpha, \beta) \neq(7,7)$, then no solution.

</details>

---

### Q140. (JEE MAIN 2023 · medium)

Let $$A = \left( {\matrix{
   1 & 0 & 0  \cr 
   0 & 4 & { - 1}  \cr 
   0 & {12} & { - 3}  \cr 

 } } \right)$$. Then the sum of the diagonal elements of the matrix $${(A + I)^{11}}$$ is equal to :

A. 4094
B. 2050
C. 6144
D. 4097

**Answer:** D

<details><summary>Solution</summary>

$A^{2}=\left[\begin{array}{ccc}1 & 0 & 0 \\ 0 & 4 & -1 \\ 0 & 12 & -3\end{array}\right]\left[\begin{array}{ccc}1 & 0 & 0 \\ 0 & 4 & -1 \\ 0 & 12 & -3\end{array}\right]$

$$
=\left[\begin{array}{ccc}
1 & 0 & 0 \\
0 & 4 & -1 \\
0 & 12 & -3
\end{array}\right]=A
$$

$$\Rightarrow \mathrm{A}_{3}=\mathrm{A}_{4}=.......=\mathrm{A}$$

Now,

$$
\begin{aligned}
(A+I)^{11} & ={ }^{11} C_{0} A^{11}+{ }^{11} C_{1} A^{10}+\ldots{ }^{11} C_{11} I \\\\
& =A\left({ }^{11} C_{0}+{ }^{11} C_{1} \ldots{ }^{11} C_{10}\right)+I \\\\
& =A\left(2^{11}-1\right)+I
\end{aligned}
$$

Trace of 

$$
\begin{aligned}
(A+I)^{11} & =2^{11}+4\left(2^{11}-1\right)+1-3\left(2^{11}-1\right)+1 \\\\
& =2 \times 2^{11}-4+3+2 \\\\
& =2^{12}+1 \\\\
& =4097
\end{aligned}
$$

</details>

---

### Q141. (JEE MAIN 2023 · medium)

For $\alpha, \beta \in \mathbb{R}$, suppose the system of linear equations

$$
\begin{aligned}
& x-y+z=5 \\
& 2 x+2 y+\alpha z=8 \\
& 3 x-y+4 z=\beta
\end{aligned}
$$

has infinitely many solutions. Then $\alpha$ and $\beta$ are the roots of :

A. $x^2+18 x+56=0$
B. $x^2-10 x+16=0$
C. $x^2+14 x+24=0$
D. $x^2-18 x+56=0$

**Answer:** D

<details><summary>Solution</summary>

$$\Delta  = \left| {\matrix{
   1 & { - 1} & 1  \cr 
   2 & 2 & \alpha   \cr 
   3 & { - 1} & 4  \cr 

 } } \right| = 0$$

$$ \Rightarrow \alpha  = 4$$

$${\Delta _3} = 0$$

$$ = \left| {\matrix{
   1 & { - 1} & 5  \cr 
   2 & 2 & 8  \cr 
   3 & { - 1} & \beta   \cr 

 } } \right| = 0$$

$$ \Rightarrow \beta  = 14$$

$$\therefore$$ $${x^2} - 18x + 56 = 0$$

</details>

---

### Q142. (JEE MAIN 2023 · medium)

If $P$ is a $3 \times 3$ real matrix such that $P^T=a P+(a-1) I$, where $a>1$, then :

A. $|A d j P|=1$
B. $|A d j P|>1$
C. $|A d j P|=\frac{1}{2}$
D. $P$ is a singular matrix

**Answer:** A

<details><summary>Solution</summary>

$$P = \left[ {\matrix{
   {{a_1}} & {{b_1}} & {{c_1}}  \cr 
   {{a_2}} & {{b_2}} & {{c_2}}  \cr 
   {{a_3}} & {{b_3}} & {{c_3}}  \cr 

 } } \right]$$

Given : $${P^T} = aP + (a - 1)I$$

$$\left[ {\matrix{
   {{a_1}} & {{a_2}} & {{a_3}}  \cr 
   {{b_1}} & {{b_2}} & {{b_3}}  \cr 
   {{c_1}} & {{c_2}} & {{c_3}}  \cr 

 } } \right] = \left[ {\matrix{
   {a{a_1} + a - 1} & {a{b_1}} & {a{c_1}}  \cr 
   {a{a_2}} & {a{b_2} + a - 1} & {a{c_2}}  \cr 
   {a{a_3}} & {a{b_3}} & {a{c_3} + a - 1}  \cr 

 } } \right]$$

$$ \Rightarrow {a_1} = a{a_1} + a - 1 \Rightarrow {a_1}(1 - a) = a - 1 \Rightarrow {a_1} =  - 1$$

Similarly, $${a_1} = {b_2} = {c_3} =  - 1$$

Now, $$\left. \matrix{
  {a_2} = a{b_1} \hfill \cr 
  {b_1} = a{a_2} \hfill \cr}  \right] \to {a_2} = {a^2}{a_2} \Rightarrow {a_2} = 0 \Rightarrow {b_1} = 0$$

$${c_1} = a{a_3}$$

Similarly, all other elements will also be 0

$${a_2} = {a_3} = {b_1} = {b_3} = {c_1} = {c_2} = 0$$

$$\therefore$$ $$P = \left[ {\matrix{
   { - 1} & 0 & 0  \cr 
   0 & { - 1} & 0  \cr 
   0 & 0 & { - 1}  \cr 

 } } \right]$$

$$|P| =  - 1$$

$$|Adj(P){|_{n \times n}} = |A{|^{(n - 1)}}$$

$$ \Rightarrow |Adj(P)| = {( - 1)^2} = 1$$

</details>

---

### Q143. (JEE MAIN 2023 · medium)

Let the system of linear equations

$$x+y+kz=2$$

$$2x+3y-z=1$$

$$3x+4y+2z=k$$

have infinitely many solutions. Then the system

$$(k+1)x+(2k-1)y=7$$

$$(2k+1)x+(k+5)y=10$$

has :

A. unique solution satisfying $$x-y=1$$
B. infinitely many solutions
C. no solution
D. unique solution satisfying $$x+y=1$$

**Answer:** D

<details><summary>Solution</summary>

$$x + y + kz = 2$$ ............(i)

$$2x + 3y - z = 1$$ ..........(ii)

$$3x + 4y + 2z = k$$ ......(iii)

(1) + (2)

$$3x + 4y + z(k - 1) = 3$$

Comparing with (3)

$$k = 3$$

Now, $$4x + 5y = 7$$

$$ \Rightarrow 3x + 3y = 3$$

$$7x + 8y = 10$$

as $${4 \over 7} \ne {5 \over 8}$$

$$\therefore$$ Unique solution satisfying $$x + y = 1$$

</details>

---

### Q144. (JEE MAIN 2023 · medium)

Let $$A=\left(\begin{array}{cc}\mathrm{m} & \mathrm{n} \\ \mathrm{p} & \mathrm{q}\end{array}\right), \mathrm{d}=|\mathrm{A}| \neq 0$$ and $$\mathrm{|A-d(A d j A)|=0}$$. Then

A. $$1+\mathrm{d}^{2}=\mathrm{m}^{2}+\mathrm{q}^{2}$$
B. $$1+d^{2}=(m+q)^{2}$$
C. $$(1+d)^{2}=m^{2}+q^{2}$$
D. $$(1+d)^{2}=(m+q)^{2}$$

**Answer:** D

<details><summary>Solution</summary>

$$\left| {A - d\left( {\matrix{
   q & { - n}  \cr 
   { - p} & m  \cr 

 } } \right)} \right| = 0$$

$$\left| {\matrix{
   {m - qd} & {n(1 + d)}  \cr 
   {p(1 + d)} & {q - md}  \cr 

 } } \right| = 0$$

$$(m - qd)(q - md) = np{(1 + d)^2}$$

$$mq - ({q^2} + {m^2})d + qm{d^2} = np(1 + {d^2}) + 2npd$$

$${d^2}(mq - np) + 1(mq - np) = (2np + {m^2} + {q^2})d$$

$$({d^2} + 1)(mq - np) = (2np + m + a)d$$

$${d^2} + 1 = 2np + {m^2} + {q^2}$$

$$2d = 2mq - 2np$$

$$ \Rightarrow {(1 + d)^2} = {(m + q)^2}$$

</details>

---

### Q145. (JEE MAIN 2023 · medium)

The set of all values of $$\mathrm{t\in \mathbb{R}}$$, for which the matrix 

$$\left[ {\matrix{
   {{e^t}} & {{e^{ - t}}(\sin t - 2\cos t)} & {{e^{ - t}}( - 2\sin t - \cos t)}  \cr 
   {{e^t}} & {{e^{ - t}}(2\sin t + \cos t)} & {{e^{ - t}}(\sin t - 2\cos t)}  \cr 
   {{e^t}} & {{e^{ - t}}\cos t} & {{e^{ - t}}\sin t}  \cr 

 } } \right]$$ is invertible, is :

A. $$\left\{ {k\pi ,k \in \mathbb{Z}} \right\}$$
B. $$\mathbb{R}$$
C. $$\left\{ {(2k + 1){\pi  \over 2},k \in \mathbb{Z}} \right\}$$
D. $$\left\{ {k\pi  + {\pi  \over 4},k \in \mathbb{Z}} \right\}$$

**Answer:** B

<details><summary>Solution</summary>

If the matrix is invertible then its determinant
should not be zero.

So, $$
\left|\begin{array}{ccc}
e^t & e^{-t}(\sin t-2 \cos t) & e^{-t}(-2 \sin t-\cos t) \\
e^t & e^{-t}(2 \sin t+\cos t) & e^{-t}(\sin t-2 \cos t) \\
e^t & e^{-t} \cos t & e^{-t} \sin t
\end{array}\right| \neq 0
$$

$$
\Rightarrow e^t \times e^{-t} \times e^{-t}\left|\begin{array}{ccc}
1 & \sin t-2 \cos t & -2 \sin t-\cos t \\
1 & 2 \sin t+\cos t & \sin t-2 \cos t \\
1 & \cos t & \sin t
\end{array}\right| \neq 0
$$

Applying, $R_1 \rightarrow R_1-R_2$ then $R_2 \rightarrow R_2-R_3$,

$$
\begin{aligned}
& e^{-t}\left|\begin{array}{ccc}
0 & -\sin t-3 \cos t & -3 \sin t+\cos t \\
0 & 2 \sin t & -2 \cos t \\
1 & \cos t & \sin t
\end{array}\right| \neq 0 \\\\
& \Rightarrow e^{-t}\left(2 \sin t \cos t+6 \cos ^2 t+6 \sin ^2 t-2 \sin t \cos t\right) \neq 0 \\\\
& \Rightarrow 6e^{-t} \neq 0, \text { for } \forall t \in R .
\end{aligned}
$$

</details>

---

### Q146. (JEE MAIN 2023 · medium)

Let $$\alpha$$ and $$\beta$$ be real numbers. Consider a 3 $$\times$$ 3 matrix A such that $$A^2=3A+\alpha I$$. If $$A^4=21A+\beta I$$, then

A. $$\alpha=1$$
B. $$\alpha=4$$
C. $$\beta=8$$
D. $$\beta=-8$$

**Answer:** D

<details><summary>Solution</summary>

$\mathrm{A}^{2}=3 \mathrm{~A}+\alpha \mathrm{I}$

$A^{3}=3 A^{2}+\alpha A$

$\mathrm{A}^{3}=3(3 \mathrm{~A}+\alpha \mathrm{I})+\alpha \mathrm{A}$

$\mathrm{A}^{3}=9 \mathrm{~A}+\alpha \mathrm{A}+3 \alpha \mathrm{I}$

$\mathrm{A}^{4}=(9+\alpha) \mathrm{A}^{2}+3 \alpha \mathrm{A}$

$=(9+\alpha)(3 \mathrm{~A}+\alpha \mathrm{I})+3 \alpha \mathrm{A}$

$=\mathrm{A}(27+6 \alpha)+\alpha(9+\alpha)$

$\Rightarrow 27+6 \alpha=21 \Rightarrow \alpha=-1$

$\Rightarrow \beta=\alpha(9+\alpha)=-8$

</details>

---

### Q147. (JEE MAIN 2023 · medium)

Consider the following system of equations

$$\alpha x+2y+z=1$$

$$2\alpha x+3y+z=1$$

$$3x+\alpha y+2z=\beta$$

for some $$\alpha,\beta\in \mathbb{R}$$. Then which of the following is NOT correct.

A. It has a solution for all $$\alpha\ne-1$$ and $$\beta=2$$
B. It has no solution if $$\alpha=-1$$ and $$\beta\ne2$$
C. It has no solution for $$\alpha=-1$$ and for all $$\beta \in \mathbb{R}$$
D. It has no solution for $$\alpha=3$$ and for all $$\beta\ne2$$

**Answer:** C

<details><summary>Solution</summary>

$D=\left|\begin{array}{ccc}\alpha & 2 & 1 \\ 2 \alpha & 3 & 1 \\ 3 & \alpha & 2\end{array}\right|=0 \Rightarrow \alpha=-1,3$

$D_{x}=\left|\begin{array}{ccc}2 & 1 & 1 \\ 3 & 1 & 1 \\ \alpha & 2 & \beta\end{array}\right|=0 \Rightarrow \beta=2$

$D_{y}=\left|\begin{array}{ccc}\alpha & 1 & 1 \\ 2 \alpha & 1 & 1 \\ 3 & 2 & \beta\end{array}\right|=0$

$D_{z}=\left|\begin{array}{ccc}\alpha & 2 & 1 \\ 2 \alpha & 3 & 1 \\ 3 & \alpha & \beta\end{array}\right|=0$

$\beta=2, \alpha=-1$

$\alpha=-1, \beta=2$ Infinite solution

</details>

---

### Q148. (JEE MAIN 2023 · medium)

Let A, B, C be 3 $$\times$$ 3 matrices such that A is symmetric and B and C are skew-symmetric. Consider the statements

(S1) A$$^{13}$$ B$$^{26}$$ $$-$$ B$$^{26}$$ A$$^{13}$$ is symmetric

(S2) A$$^{26}$$ C$$^{13}$$ $$-$$ C$$^{13}$$ A$$^{26}$$ is symmetric

Then,

A. Only S2 is true
B. Only S1 is true
C. Both S1 and S2 are false
D. Both S1 and S2 are true

**Answer:** A

<details><summary>Solution</summary>

$A^{T}=A, B^{T}=-B, C^{T}=-C$

$$
\begin{aligned}
P & =A^{13} B^{26}-B^{26} A^{13} \\\\
P^{T} & =\left(A^{13} B^{26}-B^{26} A^{13}\right)^{T}=\left(A^{13} B^{26}\right)^{T}-\left(B^{26} A^{B}\right)^{T} \\\\
& =\left(B^{26}\right)^{T}\left(A^{13}\right)^{T}-\left(A^{13}\right)^{T}\left(B^{26}\right)^{T} \\\\
& =\left(B^{T}\right)^{26}\left(A^{T}\right)^{13}-\left(A^{T}\right)^{13}\left(A^{T}\right)^{26} \\\\
& =B^{26} A^{13}-A^{13} B^{26}=-\left(A^{13} B^{26}-B^{26} A^{13}\right)=-P
\end{aligned}
$$

$P$ is skew-symmetric matrix $\Rightarrow S_{1}$ is false

$Q=A^{26} C^{13}-C^{13} A^{26}=Q^{T}=\left(A^{26} C^{13}-C^{13} A^{26}\right)^{T}$

$Q=\left(A^{26} C^{13}\right)^{T}-\left(C^{13} A^{26}\right)^{T}=\left(C^{13}\right)^{T}\left(A^{26}\right)^{T}-\left(A^{26}\right)^{T}\left(C^{13}\right)^{T}$

$=\left(C^{T}\right)^{13}\left(A^{T}\right)^{26}-\left(A^{T}\right)^{26}\left(C^{T}\right)^{13}=-C^{13} A^{26}+A^{26} C^{13}$

$=A^{26} C^{13}+C^{13} A^{26}$

$\Rightarrow Q^{T}=Q \Rightarrow Q$ is symmetric matrix $\Rightarrow S_{2}$ is true.

</details>

---

### Q149. (JEE MAIN 2023 · hard)

Let $$A = \left[ {\matrix{
   {{1 \over {\sqrt {10} }}} & {{3 \over {\sqrt {10} }}}  \cr 
   {{{ - 3} \over {\sqrt {10} }}} & {{1 \over {\sqrt {10} }}}  \cr 

 } } \right]$$ and $$B = \left[ {\matrix{
   1 & { - i}  \cr 
   0 & 1  \cr 

 } } \right]$$, where $$i = \sqrt { - 1} $$. If $$\mathrm{M=A^T B A}$$, then the inverse of the matrix $$\mathrm{AM^{2023}A^T}$$ is

A. $$\left[ {\matrix{
   1 & { - 2023i}  \cr 
   0 & 1  \cr 

 } } \right]$$
B. $$\left[ {\matrix{
   1 & 0  \cr 
   {2023i} & 1  \cr 

 } } \right]$$
C. $$\left[ {\matrix{
   1 & {2023i}  \cr 
   0 & 1  \cr 

 } } \right]$$
D. $$\left[ {\matrix{
   1 & 0  \cr 
   { - 2023i} & 1  \cr 

 } } \right]$$

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{AA}^{\mathrm{T}}=\left[\begin{array}{cc}
\frac{1}{\sqrt{10}} & \frac{3}{\sqrt{10}} \\
\frac{-3}{\sqrt{10}} & \frac{1}{\sqrt{10}}
\end{array}\right]\left[\begin{array}{cc}
\frac{1}{\sqrt{10}} & \frac{-3}{\sqrt{10}} \\
\frac{3}{\sqrt{10}} & \frac{1}{\sqrt{10}}
\end{array}\right]=\left[\begin{array}{ll}
1 & 0 \\
0 & 1
\end{array}\right] = I \\\\\
& \mathrm{B}^2=\left[\begin{array}{cc}
1 & -\mathrm{i} \\
0 & 1
\end{array}\right]\left[\begin{array}{cc}
1 & -\mathrm{i} \\
0 & 1
\end{array}\right]=\left[\begin{array}{cc}
1 & -2 \mathrm{i} \\
0 & 1
\end{array}\right] \\\\
& \mathrm{B}^3=\left[\begin{array}{cc}
1 & -3 \mathrm{i} \\
0 & 1
\end{array}\right]
\end{aligned}
$$

Similarly, 

$$
\begin{aligned}
& \mathrm{B}^{2023}=\left[\begin{array}{cc}
1 & -2023 \mathrm{i} \\
0 & 1
\end{array}\right] \\\\
& \mathrm{M}=\mathrm{A}^{\mathrm{T}} \mathrm{BA} \\\\
& \mathrm{M}^2=\mathrm{M} \cdot \mathrm{M}=\mathrm{A}^{\mathrm{T}} \mathrm{BA} \mathrm{A}^{\mathrm{T}} \mathrm{BA}=\mathrm{A}^{\mathrm{T}} \mathrm{B}^2 \mathrm{~A} \\\\
& \mathrm{M}^3=\mathrm{M}^2 \cdot \mathrm{M}=\mathrm{A}^{\mathrm{T}} \mathrm{B}^2 \mathrm{AA}^{\mathrm{T}} \mathrm{BA}=\mathrm{A}^{\mathrm{T}} \mathrm{B}^3 \mathrm{~A}
\end{aligned}
$$

Similarly,

$$
\begin{aligned}
& \mathrm{M}^{2023}= \mathrm{A}^{\mathrm{T}} \mathrm{B}^{2023} \mathrm{~A} \\\\
& \mathrm{AM}^{2023} \mathrm{~A}^{\mathrm{T}}=\mathrm{AA}^{\mathrm{T}} \mathrm{B}^{2023} \mathrm{AA}^{\mathrm{T}} = \mathrm{I}.\mathrm{B}^{2023}.\mathrm{I}=\mathrm{B}^{2023} \\\\
& =\left[\begin{array}{cc}
1 & -2023 \mathrm{i} \\
0 & 1
\end{array}\right]
\end{aligned}
$$

$$ \therefore $$ $$
\text { Inverse of }\left(\mathrm{AM}^{2023} \mathrm{~A}^{\mathrm{T}}\right) \text { is }\left[\begin{array}{cc}
1 & 2023 i \\
0 & 1
\end{array}\right]
$$

</details>

---

### Q150. (JEE MAIN 2023 · medium)

Let $$x,y,z > 1$$ and $$A = \left[ {\matrix{
   1 & {{{\log }_x}y} & {{{\log }_x}z}  \cr 
   {{{\log }_y}x} & 2 & {{{\log }_y}z}  \cr 
   {{{\log }_z}x} & {{{\log }_z}y} & 3  \cr 

 } } \right]$$. Then $$\mathrm{|adj~(adj~A^2)|}$$ is equal to

A. $$6^4$$
B. $$2^8$$
C. $$4^8$$
D. $$2^4$$

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& |A|=\frac{1}{\log x \log y \log z}\left|\begin{array}{ccc}
\log x & \log y & \log z \\
\log x & 2 \log y & \log z \\
\log x & \log y & 3 \log z
\end{array}\right|=\left|\begin{array}{ccc}
1 & 1 & 1 \\
1 & 2 & 1 \\
1 & 1 & 3
\end{array}\right|=2 \\\\
& \Rightarrow\left|\operatorname{adj}\left(\operatorname{adj} A^2\right)\right|=\left|\operatorname{adj}\left(A^2\right)\right|^2=\left(\left|A^2\right|^2\right)^2=|A|^8=2^8
\end{aligned}
$$

</details>

---

### Q151. (JEE MAIN 2023 · medium)

Let S$$_1$$ and S$$_2$$ be respectively the sets of all $$a \in \mathbb{R} - \{ 0\} $$ for which the system of linear equations

$$ax + 2ay - 3az = 1$$

$$(2a + 1)x + (2a + 3)y + (a + 1)z = 2$$

$$(3a + 5)x + (a + 5)y + (a + 2)z = 3$$

has unique solution and infinitely many solutions. Then

A. $$\mathrm{n({S_1}) = 2}$$ and S$$_2$$ is an infinite set
B. $$\mathrm{{S_1} = \Phi} $$ and $$\mathrm{{S_2} = \mathbb{R} - \{ 0\}}$$
C. $$\mathrm{{S_1} = \mathbb{R} - \{ 0\}}$$ and $$\mathrm{{S_2} = \Phi} $$
D. S$$_1$$ is an infinite set and n(S$$_2$$) = 2

**Answer:** C

<details><summary>Solution</summary>

Given system of equations

$$
\begin{aligned}
& a x+2 a y-3 a z=1 \\\\
& (2 a+1) x+(2 a+3) y+(a+1) z=2 \\\\
& (3 a+5) x+(a+5) y+(a+2) z=3 \\\\
& \text { Let } A=\left|\begin{array}{ccc}
a & 2 a & -3 a \\\\
2 a+1 & 2 a+3 & a+1 \\\\
3 a+5 & a+5 & a+2
\end{array}\right| \\\\
& =a\left|\begin{array}{ccc}
1 & 0 & 0 \\\\
2 a+1 & 1-2 a & 7 a+4 \\\\
3 a+5 & -5 a-5 & 10 a+17
\end{array}\right| \\\\
& =a\left(15 a^{2}+31 a+37\right) \\\\
& \text { Now } A=0 \\\\
& \Rightarrow a=0
\end{aligned}
$$

So, $S_{1}=R-\{0\}$ and at $a=0$

System has infinite solution but $a \in R-\{0\}$

$\therefore S_{2}=\Phi$

</details>

---

### Q152. (JEE MAIN 2023 · medium)

Let A be a 3 $$\times$$ 3 matrix such that $$\mathrm{|adj(adj(adj~A))|=12^4}$$. Then $$\mathrm{|A^{-1}~adj~A|}$$ is equal to

A. 12
B. 2$$\sqrt3$$
C. 1
D. $$\sqrt6$$

**Answer:** B

<details><summary>Solution</summary>

$|A|^{(n-1)^{3}}=12^{4}$

$$
\begin{aligned}
&|A|^{8}=12^{4} \\\\
&|A|=\sqrt{12} \\\\
&\left|A^{-1} \operatorname{adj} A\right|=\left|A^{-1}\right| \cdot|A|^{2} \\\\
&=|A| = 2\sqrt3
\end{aligned}
$$

</details>

---

### Q153. (JEE MAIN 2023 · medium)

If the system of equations

$$x+2y+3z=3$$

$$4x+3y-4z=4$$

$$8x+4y-\lambda z=9+\mu$$

has infinitely many solutions, then the ordered pair ($$\lambda,\mu$$) is equal to :

A. $$\left( {{{72} \over 5},{{21} \over 5}} \right)$$
B. $$\left( { - {{72} \over 5}, - {{21} \over 5}} \right)$$
C. $$\left( { - {{72} \over 5},{{21} \over 5}} \right)$$
D. $$\left( {{{72} \over 5}, - {{21} \over 5}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

For infinite many solution, $\Delta=0$ and $\Delta_x=0$

$$
\begin{aligned}
& \Delta=\left|\begin{array}{ccc}
1 & 2 & 3 \\
4 & 3 & -4 \\
8 & 4 & -\lambda
\end{array}\right|=0 \\\\
& \Rightarrow  1(-3 \lambda+16)-2(-4 \lambda+32)+3(16-24)=0 \\\\
& \Rightarrow  16-3 \lambda+8 \lambda-64-24=0 \Rightarrow 5 \lambda=72 \\\\
& \therefore  \lambda=\frac{72}{5} \\\\
& \Delta_x=\left|\begin{array}{ccc}
3 & 2 & 3 \\
4 & 3 & -4 \\
9+\mu & 4 & -\lambda
\end{array}\right|=0
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow \quad 3(-3 \lambda+16)-2(-4 \lambda+36+4 \mu)+3(16-27-3 \mu)=0 \\\\
& \Rightarrow-9 \lambda+48+8 \lambda-72-8 \mu-33-9 \mu=0 \\\\
& \Rightarrow-\lambda-17 \mu=57 \\\\
& \Rightarrow-17 \mu=57+\lambda \\\\
& \therefore -\mu=\frac{57+\frac{72}{5}}{17}\\\\
& \Rightarrow \mu=\frac{-357}{85}=\frac{-21}{5}
\end{aligned}
$$

$$
\text { Thus, }(\lambda, \mu) \equiv\left(\frac{72}{5}, \frac{-21}{5}\right)
$$

</details>

---

### Q154. (JEE MAIN 2023 · medium)

If A and B are two non-zero n $$\times$$ n matrices such that $$\mathrm{A^2+B=A^2B}$$, then :

A. $$\mathrm{A^2B=I}$$
B. $$\mathrm{A^2=I}$$ or $$\mathrm{B=I}$$
C. $$\mathrm{A^2B=BA^2}$$
D. $$\mathrm{AB=I}$$

**Answer:** C

<details><summary>Solution</summary>

Given : $A^{2}+B=A^{2} B\quad...(i)$

$\Rightarrow A^{2}+B-I=A^{2} B-I$

$\Rightarrow A^{2} B-A^{2}-B+I=I$

$\Rightarrow A^{2}(B-I)-I(B-I)=I$

$\Rightarrow\left(A^{2}-I\right)(B-I)=I$

$\therefore A^{2}-I$ is the inverse matrix of $B-I$ and vice versa.

So, $(B-I)\left(A^{2}-I\right)=I$

$\Rightarrow B A^{2}-B-A^{2}+I=I$

$\therefore A^{2}+B=B A^{2} \quad...(ii)$

So, by (i) and (ii)

$A^{2} B=B A^{2}$

</details>

---

### Q155. (JEE MAIN 2023 · hard)

Let $$\alpha$$ be a root of the equation $$(a - c){x^2} + (b - a)x + (c - b) = 0$$ where a, b, c are distinct real numbers such that the matrix $$\left[ {\matrix{
   {{\alpha ^2}} & \alpha  & 1  \cr 
   1 & 1 & 1  \cr 
   a & b & c  \cr 

 } } \right]$$ is singular. Then, the value of $${{{{(a - c)}^2}} \over {(b - a)(c - b)}} + {{{{(b - a)}^2}} \over {(a - c)(c - b)}} + {{{{(c - b)}^2}} \over {(a - c)(b - a)}}$$ is

A. 3
B. 6
C. 12
D. 9

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& \Delta=0=\left|\begin{array}{ccc}
\alpha^2 & \alpha & 1 \\\\
1 & 1 & 1 \\\\
\mathrm{a} & \mathrm{b} & \mathrm{c}
\end{array}\right| \\\\
& \Rightarrow \alpha^2(\mathrm{c}-\mathrm{b})-\alpha(\mathrm{c}-\mathrm{a})+(\mathrm{b}-\mathrm{a})=0
\end{aligned}
$$

It is singular when $\alpha=1$

$$
\begin{aligned}
& \frac{(a-c)^2}{(b-a)(c-b)}+\frac{(b-a)^2}{(a-c)(c-b)}+\frac{(c-b)^2}{(a-c)(b-a)} \\\\
& \frac{(a-b)^3+(b-c)^3+(c-a)^3}{(a-b)(b-c)(c-a)} \\\\
& =3 \frac{(a-b)(b-c)(c-a)}{(a-b)(b-c)(c-a)}=3
\end{aligned}
$$

</details>

---

### Q156. (JEE MAIN 2023 · medium)

Let $$\mathrm{D}_{\mathrm{k}}=\left|\begin{array}{ccc}1 & 2 k & 2 k-1 \\
n & n^{2}+n+2 & n^{2} \\
n & n^{2}+n & n^{2}+n+2\end{array}\right|$$. If $$\sum_\limits{k=1}^{n} \mathrm{D}_{\mathrm{k}}=96$$, then $$n$$ is equal to _____________.


**Answer:** 6

<details><summary>Solution</summary>

$$
\begin{aligned}
& \sum_{k=1}^n D_k=\left|\begin{array}{ccc}
\sum 1 & 2 \sum k & 2 \sum k-\sum 1 \\
n & n^2+n+2 & n^2 \\
n & n^2+n & n^2+n+2
\end{array}\right| \\\\
& =\left|\begin{array}{ccc}
n & n(n+1) & n^2 \\
n & n^2+n+2 & n^2 \\
n & n^2+n & n^2+n+2
\end{array}\right| \\\\
& =\left|\begin{array}{ccc}
0 & -2 & 0 \\
0 & 2 & -n-2 \\
n & n^2+n & n^2+n+2
\end{array}\right| \\\\
& =2((-n)(-n-2))=96 \\\\
& \Rightarrow n^2+2 n=48 \\\\
& \Rightarrow n=6,-8 \\\\
& \Rightarrow  n=6
\end{aligned}
$$

</details>

---

### Q157. (JEE MAIN 2023 · medium)

Let $$A=\left[\begin{array}{lll}0 & 1 & 2 \\ a & 0 & 3 \\ 1 & c & 0\end{array}\right]$$, where $$a, c \in \mathbb{R}$$. If $$A^{3}=A$$ and the positive value of $$a$$ belongs to the interval $$(n-1, n]$$, where $$n \in \mathbb{N}$$, then $$n$$ is equal to ___________.


**Answer:** 2

<details><summary>Solution</summary>

$$
\text { We have, } A=\left[\begin{array}{lll}
0 & 1 & 2 \\
a & 0 & 3 \\
1 & c & 0
\end{array}\right] \text {, where } a, c \in R
$$

$$
\begin{aligned}
A^2 & =\left[\begin{array}{lll}
0 & 1 & 2 \\
a & 0 & 3 \\
1 & c & 0
\end{array}\right]\left[\begin{array}{lll}
0 & 1 & 2 \\
a & 0 & 3 \\
1 & c & 0
\end{array}\right] \\\\
& =\left[\begin{array}{ccc}
a+2 & 2 c & 3 \\
3 & a+3 c & 2 a \\
a c & 1 & 2+3 c
\end{array}\right]
\end{aligned}
$$

$$
\begin{aligned}
A^3 & =\left[\begin{array}{ccc}
a+2 & 2 c & 3 \\
3 & a+3 c & 2 a \\
a c & 1 & 2+3 c
\end{array}\right]\left[\begin{array}{ccc}
0 & 1 & 2 \\
a & 0 & 3 \\
1 & c & 0
\end{array}\right] \\\\
& =\left[\begin{array}{ccc}
2 a c+3 & a+2+3 c & 2 a+4+6 c \\
a(a+3 c)+2 a & 3+2 a c & 6+3 a+9 c \\
a+2+3 c & a c+2 c+3 c^2 & 2 a c+3
\end{array}\right]
\end{aligned}
$$

$$
\begin{aligned}
& A^3  =A [Given]\\\\
& 2 a c+3=  0 \text { and } a+2+3 c=1 \\\\
& a^2+2 a+3 a c  =a \\\\
& \Rightarrow a^2  +a+3\left(-\frac{3}{2}\right)=0\\\\
& \Rightarrow 2 a^2+2 a-9=0
\end{aligned}
$$

When, $a=1,2 a^2+2 a-90$

$\therefore$ Positive value of $a \in(1,2]$

Hence, $n=2$

</details>

---

### Q158. (JEE MAIN 2023 · medium)

Let $$\mathrm{S}$$ be the set of values of $$\lambda$$, for which the system of equations 

$$6 \lambda x-3 y+3 z=4 \lambda^{2}$$, 

$$2 x+6 \lambda y+4 z=1$$, 

$$3 x+2 y+3 \lambda z=\lambda$$ has no solution. Then $$12 \sum_\limits{i \in S}|\lambda|$$ is equal to ___________.


**Answer:** 24

<details><summary>Solution</summary>

Given that $S$ be the set of values of $\lambda$ for which given system of equations has no solution.

Therefore for the given set of equations

$$
\Delta=\left|\begin{array}{ccc}
6 \lambda & -3 & 3 \\
2 & 6 \lambda & 4 \\
3 & 2 & 3 \lambda
\end{array}\right|=0
$$

$$
\begin{aligned}
&\Rightarrow6 \lambda\left(18 \lambda^2-8\right)+3(6 \lambda-12)+3(4-18 \lambda)=0 \\\\
&\Rightarrow18 \lambda^3-14 \lambda-4=0 \\\\
&\Rightarrow(\lambda-1)(3 \lambda+1)(3 \lambda+2)=0 \\\\
&\Rightarrow \lambda=1,-\frac{1}{3},-\frac{2}{3}
\end{aligned}
$$

Also for each values of $\lambda=1, \frac{-1}{3}, \frac{-2}{3}$, we have

$$
\left|\begin{array}{ccc}
6 \lambda & -3 & 4 \lambda^2 \\
2 & 6 \lambda & 1 \\
3 & 2 & \lambda
\end{array}\right| \neq 0
$$

which implies that, for each values of $\lambda$, the given system of equations has no solution.

$$
\begin{aligned}
& \text { Therefore } S \in\left\{1, \frac{-1}{3}, \frac{-2}{3}\right\} \text { and } \\\\
&12 \sum_{\lambda \in S}|\lambda| \\\\
& =12\left(|1|+\left|\frac{-1}{3}\right|+\left|\frac{-2}{3}\right|\right) \\\\
& =12\left(1+\frac{1}{3}+\frac{2}{3}\right)=12\left(\frac{6}{3}\right)=24
\end{aligned}
$$

</details>

---

### Q159. (JEE MAIN 2023 · medium)

Let A be a $n \times n$ matrix such that $|\mathrm{A}|=2$. If the determinant of the matrix

$\operatorname{Adj}\left(2 \cdot \operatorname{Adj}\left(2 \mathrm{~A}^{-1}\right)\right) \cdot$ is $2^{84}$, then $\mathrm{n}$ is equal to :


**Answer:** 5

<details><summary>Solution</summary>

$\because\left|\operatorname{adj}\left(2 \cdot \operatorname{adj}\left(2 A^{-1}\right)\right)\right|=2^{84}$

$\Rightarrow  2^{n \cdot(n-1)}\left|\operatorname{adj}\left(2 A^{-1}\right)\right|^{(n-1)}=2^{84}$

$\Rightarrow  2^{n(n-1)}\left|2 A^{-1}\right|^{(n-1)^{2}}=2^{84}$

$\Rightarrow  2^{n(n-1)} \cdot 2^{n(n-1)^{2}} \cdot \frac{1}{|A|^{(n-1)^{2}}}=2^{84}$

$\Rightarrow 2^{n(n-1)+n(n-1)^{2}-(n-1)^{2}}=2^{84}\{\because|4|=2\}$

$\therefore  n(n-1)+(n-1)^{3}=84$

$\therefore n=5$

</details>

---

### Q160. (JEE MAIN 2023 · medium)

Let A be a symmetric matrix such that $$\mathrm{|A|=2}$$ and $$\left[ {\matrix{
   2 & 1  \cr 
   3 & {{3 \over 2}}  \cr 

 } } \right]A = \left[ {\matrix{
   1 & 2  \cr 
   \alpha  & \beta   \cr 

 } } \right]$$. If the sum of the diagonal elements of A is $$s$$, then $$\frac{\beta s}{\alpha^2}$$ is equal to __________.


**Answer:** 5

<details><summary>Solution</summary>

$$A = \left( {\matrix{
   a & c  \cr 
   c & b  \cr 

 } } \right)$$

$$|A| = ab - {c^2} = 2$$ ...... (1)

$$\left( {\matrix{
   2 & 1  \cr 
   3 & {{3 \over 2}}  \cr 

 } } \right)\left( {\matrix{
   a & c  \cr 
   c & b  \cr 

 } } \right) = \left( {\matrix{
   1 & 2  \cr 
   \alpha  & \beta   \cr 

 } } \right)$$

$$2a + c = 1$$ ..... (2)

$$2c + b = 2$$ ..... (3)

$$3a + {3 \over 2}c = \alpha $$ .... (4)

$$3c + {3 \over 2}b = \beta $$ ..... (5)

From (1), (2) and (3)

$$a = {3 \over 4},b = 3,c =  - {1 \over 2}$$

$$\Rightarrow$$ Now $$\alpha  = {6 \over 4}$$

$$\beta  = 3$$

$$s = {{15} \over 4}$$

$${{\beta s} \over {{\alpha ^2}}} = {{3 \times {{15} \over 4}} \over {{{\left( {{6 \over 4}} \right)}^2}}} = {{{{45} \over 4}} \over {{9 \over 4}}} = 5$$

</details>

---

### Q161. (JEE MAIN 2023 · medium)

Let $$\mathrm{A_1,A_2,A_3}$$ be the three A.P. with the same common difference d and having their first terms as $$\mathrm{A,A+1,A+2}$$, respectively. Let a, b, c be the $$\mathrm{7^{th},9^{th},17^{th}}$$ terms of $$\mathrm{A_1,A_2,A_3}$$, respective such that $$\left| {\matrix{
   a & 7 & 1  \cr 
   {2b} & {17} & 1  \cr 
   c & {17} & 1  \cr 

 } } \right| + 70 = 0$$.

If $$a=29$$, then the sum of first 20 terms of an AP whose first term is $$c-a-b$$ and common difference is $$\frac{d}{12}$$, is equal to ___________.


**Answer:** 495

<details><summary>Solution</summary>

$a=A+6 d$

$$
\begin{aligned}
& b=A+8 d+1 \\\\
& c=A+16 d+2 \\\\
& \left|\begin{array}{ccc}
a & 7 & 1 \\
26 & 17 & 1 \\
c & 17 & 1
\end{array}\right|=-70 \\\\
& \Rightarrow\left|\begin{array}{ccc}
A+6 d & 7 & 1 \\
2 A+16 d+2 & 17 & 1 \\
A+16 d+2 & 17 & 1
\end{array}\right|=-70 \\\\
& R_{3} \rightarrow R_{3}-R_{2}, \quad R_{2} \rightarrow R_{2}-R_{1} \\\\
& \Rightarrow\left|\begin{array}{ccc}
A+6 d & 7 & 1 \\
A+10 d+2 & 10 & 0 \\
-A & 0 & 0
\end{array}\right|=-70
\end{aligned}
$$

$$
\begin{aligned}
\Rightarrow \quad & A=-7 \\\\
& a=A+6 d=29 \Rightarrow d=6 \\\\
& b=-7+48+1=42 \\\\
& c=-7+96+2=91 \\\\
& c-a-b=91-29-42=20 \\\\
& \text { Sum }=\frac{20}{2}\left[2 \times 20+19 \times \frac{6}{12}\right]=10\left[40+\frac{19}{2}\right]=495
\end{aligned}
$$

</details>

---

### Q162. (JEE ADVANCED 2023 · medium)

Let $\alpha, \beta$ and $\gamma$ be real numbers. Consider the following system of linear equations

$$
\begin{aligned}
& x+2 y+z=7 \\\\
& x+\alpha z=11 \\\\
& 2 x-3 y+\beta z=\gamma
\end{aligned}
$$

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
  

  
    (P) If $\beta=\frac{1}{2}(7 \alpha-3)$ and $\gamma=28$, then the system has
    (1) a unique solution
  
  
    (Q) If $\beta=\frac{1}{2}(7 \alpha-3)$ and $\gamma \neq 28$, then the system has
    (2) no solution 
  
  
    (R) If $\beta \neq \frac{1}{2}(7 \alpha-3)$ where $\alpha=1$ and $\gamma \neq 28$, then the system has
    (3) infinitely many solutions 
  
  
    (S) If $\beta \neq \frac{1}{2}(7 \alpha-3)$ where $\alpha=1$ and $\gamma=28$, then the system has
    (4) $x=11, y=-2$ and $z=0$ as a solution 
  
  
    
    (5) $x=-15, y=4$ and $z=0$ as a solution
  

The correct option is:

A. $(P) \rightarrow(3) ~~ (Q) \rightarrow(2) ~~(R) \rightarrow(1)~~ (S) \rightarrow(4)$
B. $(P) \rightarrow(3) ~~(Q) \rightarrow(2) ~~(R) \rightarrow(5)~~ (S) \rightarrow(4)$
C. $(P) \rightarrow(2)~~  (Q) \rightarrow(1) ~~ (R) \rightarrow(4) ~~ (S) \rightarrow(5)$
D. $(P) \rightarrow(2) ~~ (Q) \rightarrow(1) ~~  (R) \rightarrow(1) ~~ (S) \rightarrow(3)$

**Answer:** A

<details><summary>Solution</summary>

Given 

$\begin{gathered}x+2 y+z=7 \\\\ x+\alpha z=11 \\\\ 2 x-3 y+\beta z=\gamma\end{gathered}$

Using Cramer's rule

$$
\begin{aligned}
\Delta & =\left|\begin{array}{ccc}
1 & 2 & 1 \\
1 & 0 & \alpha \\
2 & -3 & \beta
\end{array}\right| \\\\
& =1(3 \alpha)-2(\beta-2 \alpha)+1(-3) \\\\
& =3 \alpha-2 \beta+4 \alpha-3 \\\\
& =7 \alpha-2 \beta-3
\end{aligned}
$$

$\begin{aligned} \Delta_x & =\left|\begin{array}{ccc}7 & 2 & 1 \\ 11 & 0 & \alpha \\ \gamma & -3 & \beta\end{array}\right| \\\\ & =7(3 \alpha)-2(11 \beta-\gamma \alpha)+1(-33) \\\\ & =21 \alpha-22 \beta+22 \gamma-33\end{aligned}$

$\begin{aligned} \Delta_y & =\left|\begin{array}{ccc}1 & 7 & 1 \\ 1 & 11 & \alpha \\ 2 & \gamma & \beta\end{array}\right| \\\\ & =1(11 \beta-\alpha \gamma)-7(\beta-2 \alpha)+1(\gamma-22) \\\\ & =11 \beta-\alpha \gamma-7 \beta+14 \alpha+\gamma-22 \\\\ & =14 \alpha+4 \beta+\gamma-\alpha \gamma-22\end{aligned}$

$\begin{aligned} \Delta_z & =\left|\begin{array}{ccc}1 & 2 & 7 \\ 1 & 0 & 11 \\ 2 & -3 & \gamma\end{array}\right| \\\\ & =1(33)-2(\gamma-22)+7(-3) \\\\ & =33-2 \gamma+44-21 \\\\ & =-2 \gamma+56\end{aligned}$

For unique solution $\Delta \neq 0$

For infinite solution

$$
\Delta=\Delta x=\Delta y=\Delta z=0
$$

For no solution $\Delta=0$ and atleast one in $\Delta x, \Delta y, \Delta z$ is non zero.

$$
\Delta=0
$$

$$
\Rightarrow \beta=\frac{1}{2}(7 \alpha-3)
$$

(P) $ \beta=\frac{1}{2}(7 \alpha-3)$ and $\gamma=28$

then $ \Delta=0, \Delta x=\Delta y=\Delta z=0$

$\therefore$ Infinite solution

(Q) $ \beta=\frac{1}{2}(7 \alpha-3)$ and $\gamma \neq 28$

$\therefore \Delta=0$ and $\Delta_2 \neq 0$

$\Rightarrow$ No solution.

$$
\begin{aligned}
& \text { (R) } \beta \neq \frac{1}{2}(7 \alpha-3), \alpha=1, \gamma \neq 28 \\\\
& \Rightarrow \Delta \neq 0=\text { unique solution } \\\\
& \begin{aligned}
& \text { (S) } \beta \neq \frac{1}{2}(7 \alpha-3), \alpha=1, \gamma=28 \\\\
& \therefore \Delta \neq 0, \Delta=4-2 \beta \\\\
& \Delta x=44-22 \beta \\\\
& \Delta y=4 \beta-8 \\\\
& \Delta z=0
\end{aligned}
\end{aligned}
$$

$\therefore x=11, y=-2, z=0$ is the solution.

</details>

---

### Q163. (JEE ADVANCED 2023 · medium)

Let $M=\left(a_{i j}\right), i, j \in\{1,2,3\}$, be the $3 \times 3$ matrix such that $a_{i j}=1$ if $j+1$ is divisible by $i$, otherwise $a_{i j}=0$. Then which of the following statements is(are) true?

A. $M$ is invertible
B. There exists a nonzero column matrix $\left(\begin{array}{l}a_1 \\ a_2 \\ a_3\end{array}\right)$ such that $M\left(\begin{array}{l}a_1 \\ a_2 \\ a_3\end{array}\right)=\left(\begin{array}{l}-a_1 \\ -a_2 \\ -a_3\end{array}\right)$
C. The set $\left\{X \in \mathbb{R}^3: M X=\mathbf{0}\right\} \neq\{\mathbf{0}\}$, where $\mathbf{0}=\left(\begin{array}{l}0 \\ 0 \\ 0\end{array}\right)$
D. The matrix $(M-2 I)$ is invertible, where $I$ is the $3 \times 3$ identity matrix

**Answer:** B

<details><summary>Solution</summary>

$M=\left[\begin{array}{lll}a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33}\end{array}\right]=\left[\begin{array}{ccc}1 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0\end{array}\right]$

$|M|=-1+1=0 \Rightarrow M$ is singular so non-invertible $$ \Rightarrow $$ [A] is wrong.

(B) $M\left[\begin{array}{l}a_1 \\ a_2 \\ a_3\end{array}\right]=\left[\begin{array}{l}-a_1 \\ -a_2 \\ -a_3\end{array}\right] \Rightarrow\left[\begin{array}{lll}1 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0\end{array}\right]\left[\begin{array}{l}a_1 \\ a_2 \\ a_3\end{array}\right]=\left[\begin{array}{l}-a_1 \\ -a_2 \\ -a_3\end{array}\right]$

$$
\left.\begin{array}{l}
a_1+a_2+a_3=-a_1 \\
a_1+a_3=-a_2 \\
a_2=-a_3
\end{array}\right\} \Rightarrow a_1=0 \text { and } a_2+a_3=0 \text { infinite solutions exists [B] is correct. }
$$

Option (D) :

$$
\begin{aligned}
& M-2 I=\left[\begin{array}{lll}
1 & 1 & 1 \\
1 & 0 & 1 \\
0 & 1 & 0
\end{array}\right]-2\left[\begin{array}{lll}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{array}\right]=\left[\begin{array}{ccc}
-1 & 1 & 1 \\
1 & -2 & 1 \\
0 & 1 & -2
\end{array}\right] \\\\
& |M-2 I|=0 \Rightarrow[D] \text { is wrong }
\end{aligned}
$$

Option (C) :

$$
\begin{aligned}
& \mathrm{MX}=0 \Rightarrow\left[\begin{array}{lll}
1 & 1 & 1 \\
1 & 0 & 1 \\
0 & 1 & 0
\end{array}\right]\left[\begin{array}{l}
x \\
y \\
z
\end{array}\right]=\left[\begin{array}{l}
0 \\
0 \\
0
\end{array}\right] \\\\
& x+y+z=0 \\\\
& x+z=0 \\\\
& y=0 \\\\
& \therefore \text { Infinite solution }
\end{aligned}
$$

$[\mathrm{C}]$ is correct

</details>

---

### Q164. (JEE ADVANCED 2023 · medium)

Let $R=\left\{\left(\begin{array}{lll}a & 3 & b \\ c & 2 & d \\ 0 & 5 & 0\end{array}\right): a, b, c, d \in\{0,3,5,7,11,13,17,19\}\right\}$.

Then the number of invertible matrices in $R$ is :


**Answer:** 3780

<details><summary>Solution</summary>

$\begin{gathered}R=\left[\begin{array}{lll}a & 3 & b \\ c & 2 & d \\ 0 & 5 & 0\end{array}\right] \\\\ a, b, c, d, \in\{0,3,5,7,11,13,17,19\}\end{gathered}$

Number of invertible matrices $=$ (Total matrices $)-$ (Non Invertible matrices)

$\begin{aligned} & \text { Total matrices }=\begin{array}{cccc}a, & b, & c, & d \\  \downarrow& \downarrow & \downarrow & \downarrow \\ 8 & 8 & 8 & 8\end{array} \\\\ & =8 \times 8 \times 8 \times 8=8^4=4096 \\ & \end{aligned}$

For Non-invertible matrices,

$$

\begin{aligned}

& |R|=0 \\\\

& |R|=-5(a d-b c)=0

\end{aligned}

$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ltxujzco/88cb65fc-2415-4803-99a2-274fb27dcdcd/3eef0380-e5a5-11ee-8041-251a62321629/file-6y3zli1ltxujzcp.png)

Cases when both side are zero.

(i) All four $a, b, c, d$ are zero.

$$

a d=b c=0 \quad 1 \text { ways }

$$

(ii) Three zero and one different digit used for $a, b$, $c, d$.

$$

\Rightarrow a d=b c

$$

Select three from four $a, b, c, d$ assign them zero.

$$

\text { i.e., }{ }^4 C_3 \times 1 \times 7=28 \text { ways }

$$

(iii) Two zero and two different digits

![](https://app-content.cdn.examgoal.net/image/6y3zli1ltxupnhs/c44cd20e-8226-4d24-89d1-ee378ba47fe8/dca0e300-e5a5-11ee-8041-251a62321629/file-6y3zli1ltxupnht.png)

Hence $2 \times 7 \times 2 \times 7=196$ ways

Case II: When both side are same but non zero number.

$$
a d=b c \neq 0
$$

(i) All four $a, b, c, d$ are same.

i.e., $a d=b c$ ( 7 ways)

(ii) Two alike & two alike of another.

$$
a d=b c
$$

$$
{ }^7 \mathrm{C}_1 \times{ }^6 \mathrm{C}_1 \times 2 !=84 \text { ways }
$$

Total number of non invertible matrices are

$$
\begin{aligned}
& =1+28+196+7+84 \\\\
& =316
\end{aligned}
$$

Hence number of invertible matric

$$
\begin{aligned}
& =8^4-316 \\\\
& =3780
\end{aligned}
$$

</details>

---

### Q165. (JEE MAIN 2022 · medium)

Which of the following matrices can NOT be obtained from the matrix $$\left[\begin{array}{cc}-1 & 2 \\ 1 & -1\end{array}\right]$$ by a single elementary row operation ?

A. $$\left[\begin{array}{cc}0 & 1 \\ 1 & -1\end{array}\right]$$
B. $$\left[\begin{array}{cc}1 & -1 \\ -1 & 2\end{array}\right]$$
C. $$\left[\begin{array}{rr}-1 & 2 \\ -2 & 7\end{array}\right]$$
D. $$\left[\begin{array}{ll}-1 & 2 \\ -1 & 3\end{array}\right]$$

**Answer:** C

<details><summary>Solution</summary>

Given matrix $$A = \left[ {\matrix{
   { - 1} & 2  \cr 
   1 & { - 1}  \cr 

 } } \right]$$

For option A :

$${R_1} \to {R_1} + {R_2}$$

$$A = \left[ {\matrix{
   0 & 1  \cr 
   1 & { - 1}  \cr 

 } } \right]$$

$$\therefore$$ Option A can be obtained.

For option B :

$${R_1} \leftrightarrow {R_2}$$

$$A = \left[ {\matrix{
   1 & { - 1}  \cr 
   { - 1} & 2  \cr 

 } } \right]$$

$$\therefore$$ Option B can be obtained.

Option C :

Not possible by a single elementary row operation.

Option D :

$${R_2} \to {R_2} + 2{R_1}$$

$$A = \left[ {\matrix{
   { - 1} & 2  \cr 
   { - 1} & 3  \cr 

 } } \right]$$

$$\therefore$$ Option D can be obtained.

</details>

---

### Q166. (JEE MAIN 2022 · medium)

If the system of equations

$$
\begin{aligned}
&x+y+z=6 \\
&2 x+5 y+\alpha z=\beta \\
&x+2 y+3 z=14
\end{aligned}
$$

has infinitely many solutions, then $$\alpha+\beta$$ is equal to

A. 8
B. 36
C. 44
D. 48

**Answer:** C

<details><summary>Solution</summary>

Given,

$$x + y + z = 6$$ ...... (1)

$$2x + 5y + \alpha z = \beta $$ ..... (2)

$$x + 2y + 3z = 14$$ ...... (3)

System of equation have infinite many solutions.

$$\therefore$$ $${\Delta _x} = {\Delta _y} = {\Delta _z} = 0$$ and $$\Delta  = 0$$

Now, $$\Delta  = \left| {\matrix{
   1 & 1 & 1  \cr 
   2 & 5 & \alpha   \cr 
   1 & 2 & 3  \cr 

 } } \right| = 0$$

$${C_1} \to {C_1} - {C_3}$$

$${C_2} \to {C_2} - {C_3}$$

$$ \Rightarrow \left| {\matrix{
   0 & 0 & 1  \cr 
   {2 - \alpha } & {5 - \alpha } & \alpha   \cr 
   { - 2} & { - 1} & 3  \cr 

 } } \right| = 0$$

$$ \Rightarrow  - 2 + \alpha  + 10 - 2\alpha  = 0$$

$$ \Rightarrow 8 - \alpha  = 0$$

$$ \Rightarrow \alpha  = 8$$

Now, $$x + y + z = 6$$

$$2x + 5y + 8z = \beta $$

$$x + 2y + 3z = 14$$

$$\therefore$$ $${\Delta _x} = \left| {\matrix{
   6 & 1 & 1  \cr 
   \beta  & 5 & 8  \cr 
   {14} & 2 & 3  \cr 

 } } \right| = 0$$

$${C_1} \to {C_1} - 6{C_3}$$

$${C_2} \to {C_2} - {C_3}$$

$$ \Rightarrow \left| {\matrix{
   0 & 0 & 1  \cr 
   {\beta  - 48} & { - 3} & 8  \cr 
   { - 4} & { - 1} & 3  \cr 

 } } \right| = 0$$

$$ \Rightarrow  - \beta  + 48 - 12 = 0$$

$$ \Rightarrow \beta  = 36$$

$$\therefore$$ $$\alpha  + \beta  = 8 + 36 = 44$$

</details>

---

### Q167. (JEE MAIN 2022 · medium)

Let A and B be two $$3 \times 3$$ non-zero real matrices such that AB is a zero matrix. Then

A. the system of linear equations $$A X=0$$ has a unique solution
B. the system of linear equations $$A X=0$$ has infinitely many solutions
C. B is an invertible matrix
D. $$\operatorname{adj}(\mathrm{A})$$ is an invertible matrix

**Answer:** B

<details><summary>Solution</summary>

AB is zero matrix

$$ \Rightarrow |A| = |B| = 0$$

So neither A nor B is invertible

If $$|A| = 0$$

$$ \Rightarrow |\mathrm{adj}\,A| = 0$$ so $$\mathrm{adj}\,A$$

$$AX = 0$$ is homogeneous system and $$|A| = 0$$

So, it is having infinitely many solutions

</details>

---

### Q168. (JEE MAIN 2022 · medium)

Let $$\mathrm{A}$$ and $$\mathrm{B}$$ be any two $$3 \times 3$$ symmetric and skew symmetric matrices respectively. Then which of the following is NOT true?

A. $$\mathrm{A}^{4}-\mathrm{B}^{4}$$ is a smmetric matrix
B. $$\mathrm{AB}-\mathrm{BA}$$ is a symmetric matrix
C. $$\mathrm{B}^{5}-\mathrm{A}^{5}$$ is a skew-symmetric matrix
D. $$\mathrm{AB}+\mathrm{BA}$$ is a skew-symmetric matrix

**Answer:** C

<details><summary>Solution</summary>

(A) $$M = {A^4} - {B^4}$$

$${M^T} = {({A^4} - {B^4})^T} = {({A^T})^4} - {({B^T})^4}$$

$$ = {A^4} - {( - B)^4} = {A^4} - {B^4} = M$$

(B) $$M = AB - BA$$

$${M^T} = {(AB - BA)^T} = {(AB)^T} - {(BA)^T}$$

$$ = {B^T}{A^T} - {A^T}{B^T}$$

$$ =  - BA - A( - B)$$

$$ = AB - BA = M$$

(C) $$M = {B^5} - {A^5}$$

$${M^T} = {({B^T})^5} - {({A^T})^5} =  - ({B^5} + {A^5}) \ne  - M$$

(D) $$M = AB + BA$$

$${M^T} = {(AB)^T} + {(BA)^T}$$

$$ = {B^T}{A^T} + {A^T}{B^T} =  - BA - AB =  - M$$

</details>

---

### Q169. (JEE MAIN 2022 · hard)

Let the matrix $$A=\left[\begin{array}{lll}0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0\end{array}\right]$$ and the matrix $$B_{0}=A^{49}+2 A^{98}$$. If $$B_{n}=A d j\left(B_{n-1}\right)$$ for all $$n \geq 1$$, then $$\operatorname{det}\left(B_{4}\right)$$ is equal to :

A. $$3^{28}$$
B. $$3^{30}$$
C. $$3^{32}$$
D. $$3^{36}$$

**Answer:** C

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right]$$

$$ \Rightarrow {A^2} = \left[ {\matrix{
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right] \times \left[ {\matrix{
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right] = \left[ {\matrix{
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 

 } } \right]$$

$$ \Rightarrow {A^3} = \left[ {\matrix{
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 

 } } \right]\left[ {\matrix{
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right] = l$$

Now $${B_0} = {A^{49}} + 2{A^{98}} = {({A^3})^{16}}\,.\,A + 2{({A^3})^{32}}\,.\,{A^2}$$

$${B_0} = A + 2{A^2} = \left[ {\matrix{
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right] + \left[ {\matrix{
   0 & 0 & 2  \cr 
   2 & 0 & 0  \cr 
   0 & 2 & 0  \cr 

 } } \right] = \left[ {\matrix{
   0 & 1 & 2  \cr 
   2 & 0 & 1  \cr 
   1 & 2 & 0  \cr 

 } } \right]$$

$$|{B_0}| = 9$$

Since, $${B_n} = Adj\,|{B_{n - 1}}| \Rightarrow |{B_n}| = |{B_{n - 1}}{|^2}$$

Hence $$|{B_4}| = |{B_3}{|^2} = |{B_2}{|^4} = |{B_1}{|^8} = |{B_0}{|^{16}}$$

$$ = |{3^2}{|^{16}} = {3^{32}}$$

</details>

---

### Q170. (JEE MAIN 2022 · medium)

Let $$A=\left(\begin{array}{rr}4 & -2 \\ \alpha & \beta\end{array}\right)$$.

If $$\mathrm{A}^{2}+\gamma \mathrm{A}+18 \mathrm{I}=\mathrm{O}$$, then $$\operatorname{det}(\mathrm{A})$$ is equal to _____________.

A. $$-$$18
B. 18
C. $$-$$50
D. 50

**Answer:** B

<details><summary>Solution</summary>

Characteristic equation of A is given by

$$\left| {A - \lambda I} \right| = 0$$

$$\left| {\matrix{
   {4 - \lambda } & { - 2}  \cr 
   \alpha  & {\beta  - \lambda }  \cr 

 } } \right| = 0$$

$$ \Rightarrow {\lambda ^2} - (4 + \beta )\lambda  + (4\beta  + 2\alpha ) = 0$$

So, $${A^2} - (4 + \beta )A + (4\beta  + 2\alpha )I = 0$$

$$|A| = 4\beta  + 2\alpha  = 18$$

</details>

---

### Q171. (JEE MAIN 2022 · medium)

Let $$A=\left(\begin{array}{cc}1 & 2 \\ -2 & -5\end{array}\right)$$. Let $$\alpha, \beta \in \mathbb{R}$$ be such that $$\alpha A^{2}+\beta A=2 I$$. Then $$\alpha+\beta$$ is equal to

A. $$-$$10
B. $$-$$6
C. 6
D. 10

**Answer:** D

<details><summary>Solution</summary>

$${A^2} = \left[ {\matrix{
   1 & 2  \cr 
   { - 2} & { - 5}  \cr 

 } } \right]\left[ {\matrix{
   1 & 2  \cr 
   { - 2} & { - 5}  \cr 

 } } \right] = \left[ {\matrix{
   { - 3} & { - 8}  \cr 
   8 & {21}  \cr 

 } } \right]$$

$$\alpha {A^2} + \beta A = \left[ {\matrix{
   { - 3\alpha } & { - 8\alpha }  \cr 
   {8\alpha } & {21\alpha }  \cr 

 } } \right] + \left[ {\matrix{
   \beta  & {2\beta }  \cr 
   { - 2\beta } & { - 5\beta }  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   { - 3\alpha  + \beta } & { - 8\alpha  + 2\beta }  \cr 
   {8\alpha  - 2\beta } & {21\alpha  - 5\beta }  \cr 

 } } \right] = \left[ {\matrix{
   2 & 0  \cr 
   0 & 2  \cr 

 } } \right]$$

On Comparing

$$8\alpha  = 2\beta ,\, - 3\alpha  + \beta  = 2,\,21\alpha  - 5\beta  = 2$$

$$ \Rightarrow \alpha  = 2,\,\beta  = 8$$

So, $$\alpha  + \beta  = 10$$

</details>

---

### Q172. (JEE MAIN 2022 · easy)

$$
\text { Let } A=\left[\begin{array}{l}
1 \\
1 \\
1
\end{array}\right] \text { and } B=\left[\begin{array}{ccc}
9^{2} & -10^{2} & 11^{2} \\
12^{2} & 13^{2} & -14^{2} \\
-15^{2} & 16^{2} & 17^{2}
\end{array}\right] \text {, then the value of } A^{\prime} B A \text { is: }
$$

A. 1224
B. 1042
C. 540
D. 539

**Answer:** D

<details><summary>Solution</summary>

$$A'BA = \left[ {\matrix{
   1 & 1 & 1  \cr 

 } } \right]\left[ {\matrix{
   {{9^2}} & { - {{10}^2}} & {{{11}^2}}  \cr 
   {{{12}^2}} & {{{13}^2}} & { - {{14}^2}}  \cr 
   { - {{15}^2}} & {{{16}^2}} & {{{17}^2}}  \cr 

 } } \right]A$$

$$ = \left[ {\matrix{
   {{9^2} + {{12}^2} - {{15}^2}} & { - {{10}^2} + {{13}^2} + {{16}^2}} & {{{11}^2} - {{14}^2} + {{17}^2}}  \cr 

 } } \right]\left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right]$$

$$ = \left[ {{9^2} + {{12}^2} - {{15}^2} - {{10}^2} + {{13}^2} + {{16}^2} + {{11}^2} - {{14}^2} + {{17}^2}} \right]$$

$$ = [({9^2} - {10^2}) + ({11^2} + {12^2}) + ({13^2} - {14^2}) + ({16^2} - {15^2}) + {17^2}]$$

$$ = [ - 19 + 265 + ( - 27) + 31 + 289]$$

$$ = [585 - 46] = [539]$$

</details>

---

### Q173. (JEE MAIN 2022 · medium)

If the system of linear equations.

$$8x + y + 4z =  - 2$$

$$x + y + z = 0$$

$$\lambda x - 3y = \mu $$

has infinitely many solutions, then the distance of the point $$\left( {\lambda ,\mu , - {1 \over 2}} \right)$$ from the plane $$8x + y + 4z + 2 = 0$$ is :

A. $$3\sqrt 5 $$
B. 4
C. $${{26} \over 9}$$
D. $${{10} \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

$$\Delta  = \left| {\matrix{
   8 & 1 & 4  \cr 
   1 & 1 & 1  \cr 
   \lambda  & { - 3} & 0  \cr 

 } } \right|$$

$$ = 8(3) - 1( - \lambda ) + 4( - 3 - \lambda )$$

$$ = 24 + \lambda  - 12 - 4\lambda $$

$$ = 12 - 3\lambda $$

So for $$\lambda  = 4$$, it is having infinitely many solutions.

$${\Delta _x} = \left| {\matrix{
   { - 2} & 1 & 4  \cr 
   0 & 1 & 1  \cr 
   \mu  & { - 3} & 0  \cr 

 } } \right|$$

$$ =  - 2(3) - 1( - \mu )+4( - \mu )$$

$$ =  - 6 - 3\mu  = 0$$

For $$\mu  =  - 2$$

Distance of $$(4, - 2,{{ - 1} \over 2})$$ from $$8x + y + 4z + 2 = 0$$

$$ = {{32 - 2 - 2 + 2} \over {\sqrt {64 + 1 + 16} }} = {{10} \over 3}$$ units

</details>

---

### Q174. (JEE MAIN 2022 · hard)

Let A be a 2 $$\times$$ 2 matrix with det (A) = $$-$$ 1 and det ((A + I) (Adj (A) + I)) = 4. Then the sum of the diagonal elements of A can be :

A. $$-$$1
B. 2
C. 1
D. $$- \sqrt2$$

**Answer:** B

<details><summary>Solution</summary>

$$|(A + I)(adj\,A + I)| = 4$$

$$ \Rightarrow |A\,adj\,A + A + adj\,A + I| = 4$$

$$ \Rightarrow |(A)I + A + adj\,A + I| = 4$$

$$|A| =  - 1 \Rightarrow |A + adj\,A| = 4$$

$$A = \left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right]\,adj\,A = \left[ {\matrix{
   a & { - b}  \cr 
   { - c} & d  \cr 

 } } \right]$$

$$ \Rightarrow \left| {\matrix{
   {(a + d)} & 0  \cr 
   0 & {(a + d)}  \cr 

 } } \right| = 4$$

$$ \Rightarrow a + d = \, \pm \,2$$

</details>

---

### Q175. (JEE MAIN 2022 · medium)

The number of real values of $$\lambda$$, such that the system of linear equations

2x $$-$$ 3y + 5z = 9

x + 3y $$-$$ z = $$-$$18

3x $$-$$ y + ($$\lambda$$^{2} $$-$$ | $$\lambda$$ |)z = 16

has no solutions, is

A. 0
B. 1
C. 2
D. 4

**Answer:** C

<details><summary>Solution</summary>

$$\Delta  = \left| {\matrix{
   2 & { - 3} & 5  \cr 
   1 & 3 & { - 1}  \cr 
   3 & { - 1} & {{\lambda ^2} - |\lambda |}  \cr 

 } } \right| = 2\left( {3{\lambda ^2} - 3|\lambda | - 1} \right) + 3\left( {{\lambda ^2} - |\lambda | + 3} \right) + 5( - 1 - 9)$$

$$ = 9{\lambda ^2} - 9|\lambda | - 43$$

$$ = 9|\lambda {|^2} - 9|\lambda | - 43$$

$$\Delta  = 0$$ for 2 values of $$|\lambda |$$ out of which one is $$-\mathrm{ve}$$ and other is $$+\mathrm{ve}$$

So, 2 values of $$\lambda$$ satisfy the system of equations to obtain no solution.

</details>

---

### Q176. (JEE MAIN 2022 · medium)

The number of $$\theta \in(0,4 \pi)$$ for which the system of linear equations

$$
\begin{aligned}
&3(\sin 3 \theta) x-y+z=2 \\\\
&3(\cos 2 \theta) x+4 y+3 z=3 \\\\
&6 x+7 y+7 z=9
\end{aligned}
$$

has no solution, is :

A. 6
B. 7
C. 8
D. 9

**Answer:** B

<details><summary>Solution</summary>

Given,

$$3(\sin 3\theta )x - y + z = 2$$

$$3(\cos 2\theta )x + 4y + 3z = 3$$

$$6x + 7y + 7z = 9$$

For no solutions determinant of coefficient will be = 0

$$\therefore$$ $$D = \left| {\matrix{
   {3\sin 3\theta } & { - 1} & 1  \cr 
   {3\cos 2\theta } & 4 & 3  \cr 
   6 & 7 & 7  \cr 

 } } \right| = 0$$

$$ \Rightarrow 3\sin 3\theta (28 - 21) + 1(21\cos 2\theta  - 18) + 1(21\cos 2\theta  - 24) = 0$$

$$ \Rightarrow 21\sin 3\theta  + 42\cos 2\theta  - 42 = 0$$

$$ \Rightarrow \sin 3\theta  + 2\cos 2\theta  - 2 = 0$$

$$ \Rightarrow 3\sin \theta  - 4{\sin ^3}\theta  + 2(1 - 2{\sin ^2}\theta ) - 2 = 0$$

$$ \Rightarrow 3\sin \theta  - 4{\sin ^3}\theta  - 4{\sin ^2}\theta  = 0$$

$$ \Rightarrow 4{\sin ^3}\theta  + 4{\sin ^2}\theta  - 3\sin \theta  = 0$$

$$ \Rightarrow \sin \theta (4{\sin ^2}\theta  + 4\sin \theta  - 3) = 0$$

$$\therefore$$ $$\sin \theta  = 0$$

$$ \Rightarrow \theta  = \pi ,2\pi ,3\pi $$ when $$\theta  \in (0,4\pi )$$

or,

$$4{\sin ^2}\theta  + 4\sin \theta  - 3 = 0$$

$$ \Rightarrow 4{\sin ^2}\theta  + 6\sin \theta  - 2\sin \theta  - 3 = 0$$

$$ \Rightarrow 2\sin \theta (2\sin \theta  + 3) - 1(2\sin \theta  + 3) = 0$$

$$ \Rightarrow (2\sin \theta  - 1)(2\sin \theta  + 3) = 0$$

$$\therefore$$ $$\sin \theta  = {1 \over 2}$$

or,

$$\sin \theta  =  - {3 \over 2}$$ [not possible as $$\sin  \in [ - 1,1]$$]

$$\therefore$$ $$\sin \theta  = {1 \over 2}$$

$$ \Rightarrow \theta  = {\pi  \over 6},{{5\pi } \over 6},{{13\pi } \over 6},{{17\pi } \over 6}$$

$$\therefore$$ Possible values of $$\theta  = \pi ,2\pi ,3\pi ,{\pi  \over 6},{{5\pi } \over 6},{{13\pi } \over 6},{{17\pi } \over 6}$$

$$\therefore$$ Total 7 values of $$\theta$$ possible.

</details>

---

### Q177. (JEE MAIN 2022 · medium)

Let $$A = \left[ {\matrix{
   1 & { - 2} & \alpha   \cr 
   \alpha  & 2 & { - 1}  \cr 

 } } \right]$$ and $$B = \left[ {\matrix{
   2 & \alpha   \cr 
   { - 1} & 2  \cr 
   4 & { - 5}  \cr 

 } } \right],\,\alpha  \in C$$. Then the absolute value of the sum of all values of $$\alpha$$ for which det(AB) = 0 is :

A. 3
B. 4
C. 2
D. 5

**Answer:** A

<details><summary>Solution</summary>

Given,

$$A = \left[ {\matrix{
   1 & { - 2} & \alpha   \cr 
   \alpha  & 2 & { - 1}  \cr 

 } } \right]$$

and $$B = \left[ {\matrix{
   2 & \alpha   \cr 
   { - 1} & 2  \cr 
   4 & { - 5}  \cr 

 } } \right]$$

$$AB = \left[ {\matrix{
   1 & { - 2} & \alpha   \cr 
   \alpha  & 2 & { - 1}  \cr 

 } } \right]\left[ {\matrix{
   2 & \alpha   \cr 
   { - 1} & 2  \cr 
   4 & { - 5}  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   {4 + 4\alpha } & { - 4\alpha  - 4}  \cr 
   {2\alpha  - 6} & {{\alpha ^2} + 9}  \cr 

 } } \right]$$

Given,

$$|AB| = 0$$

$$\therefore$$ $$\left| {\matrix{
   {4 + 4\alpha } & { - 4\alpha  - 4}  \cr 
   {2\alpha  - 6} & {{\alpha ^2} + 9}  \cr 

 } } \right| = 0$$

$$ \Rightarrow (4\alpha  + 4)\left| {\matrix{
   1 & { - 1}  \cr 
   {2\alpha  - 6} & {{\alpha ^2} + 9}  \cr 

 } } \right| = 0$$

$$ \Rightarrow (4\alpha  + 4)({\alpha ^2} + 9 + 2\alpha  - 6) = 0$$

$$ \Rightarrow (4\alpha  + 4)({\alpha ^2} + 2\alpha  + 3) = 0$$

$$\therefore$$ $$\alpha  -  =  - 1$$

or $${\alpha ^2} + 2\alpha  + 3 = 0$$

$${\alpha _1} + {\alpha _2} =  - 2$$

$$\therefore$$ Sum of all values of $$\alpha  =  - 1 - 2 =  - 3$$

$$\therefore$$ Absolute value of $$\alpha  = | - 3| = 3$$

</details>

---

### Q178. (JEE MAIN 2022 · medium)

Let A and B be two square matrices of order 2. If $$det\,(A) = 2$$, $$det\,(B) = 3$$ and $$\det \left( {(\det \,5(det\,A)B){A^2}} \right) = {2^a}{3^b}{5^c}$$ for some a, b, c, $$\in$$ N, then a + b + c is equal to :

A. 10
B. 12
C. 13
D. 14

**Answer:** B

<details><summary>Solution</summary>

Given,

$$\det (A) = 2$$,

$$\det (B) = 3$$

and $$\det \left( {\left( {\det \left( {5\left( {\det A} \right)B} \right)} \right){A^2}} \right) = {2^a}{3^b}{5^c}$$

$$ \Rightarrow \left| {\det \left( {5\left( {\det A} \right)B} \right){A^2}} \right| = {2^a}{3^b}{5^c}$$

$$ \Rightarrow \left| {\left| {5\left( {\det A} \right)\left. B \right|{A^2}} \right.} \right| = {2^a}{3^b}{5^c}$$

$$ \Rightarrow \left| {\left| {5\left| {A\left| B \right.\left| {{A^2}} \right.} \right.} \right.} \right| = {2^a}{3^b}{5^c}$$

$$ \Rightarrow \left| {\left| {5\,.\,2\,.\,B} \right|{A^2}} \right| = {2^a}\,.\,{3^b}\,.\,{5^c}$$

$$\Rightarrow \left| {\left| {10B} \right|{A^2}} \right| = {2^a}\,.\,{3^b}\,.\,{5^c}$$

$$ \Rightarrow \left| {{{10}^2}\,.\,\left| B \right|{A^2}} \right| = {2^a}\,.\,{3^b}\,.\,{5^c}$$

As $$\left| {k\,.\,A} \right| = {k^n}|A|$$

$$ \Rightarrow \left| {100 \times 3{A^2}} \right| = {2^a}\,.\,{3^b}\,.\,{5^c}$$

$$ \Rightarrow {(300)^2}\,.\,|{A^2}| = {2^a}\,.\,{3^b}\,.\,{5^c}$$

$$ \Rightarrow {(300)^2}\,.\,|A{|^2} = {2^a}\,.\,{3^b}\,.\,{5^c}$$

$$ \Rightarrow {(300)^2}\,.\,{2^2} = {2^a}\,.\,{3^b}\,.\,{5^c}$$

$$ \Rightarrow 9 \times 100 \times 100 \times {2^2} = {2^a}\,.\,{3^b}\,.\,{5^c}$$

$$ \Rightarrow {3^2} \times {2^2} \times {5^2} \times {2^2} \times {5^2} \times {2^2} = {2^a}\,.\,{3^b}\,.\,{5^c}$$

$$ \Rightarrow {2^6}\,.\,{3^2}\,.\,{5^4} = {2^a}\,.\,{3^b}\,.\,{5^c}$$

Comparing both sides, we get

$$a = 6$$, $$b = 2$$, $$c = 4$$

$$\therefore$$ $$a + b + c = 6 + 2 + 4 = 12$$

</details>

---

### Q179. (JEE MAIN 2022 · medium)

Let $$A = \left( {\matrix{
   2 & { - 1}  \cr 
   0 & 2  \cr 

 } } \right)$$. If $$B = I - {}^5{C_1}(adj\,A) + {}^5{C_2}{(adj\,A)^2} - \,\,.....\,\, - {}^5{C_5}{(adj\,A)^5}$$, then the sum of all elements of the matrix B is

A. $$-$$5
B. $$-$$6
C. $$-$$7
D. $$-$$8

**Answer:** C

<details><summary>Solution</summary>

Given $$A = \left[ {\matrix{
   2 & { - 1}  \cr 
   0 & 2  \cr 

 } } \right]$$

and

$$B = I - {5_{{C_1}}}(adj\,A) + {5_{{C_2}}}{(adj\,A)^2} - {5_{{C_3}}}{(adj\,A)^3} + {5_{{C_4}}}{(adj\,A)^4} - {5_{{C_5}}}{(adj\,A)^5}$$

$$ = {\left( {I - (adj\,A)} \right)^5}$$

Cofactor of $$A = \left[ {\matrix{
   {{{( - 1)}^{1 + 1}}\,.\,2} & {{{( - 1)}^{1 + 2}}\,.\,0}  \cr 
   {{{( - 1)}^{2 + 1}}\,.\,( - 1)} & {{{( - 1)}^{2 + 2}}\,.\,2}  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   2 & 0  \cr 
   1 & 2  \cr 

 } } \right]$$

Transpose of cofactor of $$A = \left[ {\matrix{
   2 & 1  \cr 
   0 & 2  \cr 

 } } \right]$$

$$\therefore$$ $$adj\,A = \left[ {\matrix{
   2 & 1  \cr 
   0 & 2  \cr 

 } } \right]$$

Now, $$I - adj\,A$$

$$ = \left[ {\matrix{
   1 & 0  \cr 
   0 & 1  \cr 

 } } \right] - \left[ {\matrix{
   2 & 1  \cr 
   0 & 2  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   { - 1} & { - 1}  \cr 
   0 & { - 1}  \cr 

 } } \right]$$

Now let,

$$P = I - adj\,A = \left[ {\matrix{
   { - 1} & { - 1}  \cr 
   0 & { - 1}  \cr 

 } } \right]$$

$$\therefore$$ $${P^2} = \left[ {\matrix{
   { - 1} & { - 1}  \cr 
   0 & { - 1}  \cr 

 } } \right]\left[ {\matrix{
   { - 1} & { - 1}  \cr 
   0 & { - 1}  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   1 & 2  \cr 
   0 & 1  \cr 

 } } \right]$$

$${P^4} = {P^2}\,.\,{P^2} = \left[ {\matrix{
   1 & 2  \cr 
   0 & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 2  \cr 
   0 & 1  \cr 

 } } \right] = \left[ {\matrix{
   1 & 4  \cr 
   0 & 1  \cr 

 } } \right]$$

$${P^5} = {P^4}\,.\,P = \left[ {\matrix{
   1 & 4  \cr 
   0 & 1  \cr 

 } } \right]\left[ {\matrix{
   { - 1} & { - 1}  \cr 
   0 & { - 1}  \cr 

 } } \right] = \left[ {\matrix{
   { - 1} & { - 5}  \cr 
   0 & { - 1}  \cr 

 } } \right]$$

$$\therefore$$ $$B = \left[ {\matrix{
   { - 1} & { - 5}  \cr 
   0 & { - 1}  \cr 

 } } \right]$$

Now sum of elements $$ =  - 1 - 5 - 1 + 0 =  - 7$$

</details>

---

### Q180. (JEE MAIN 2022 · medium)

If the system of linear equations

2x + y $$-$$ z = 7

x $$-$$ 3y + 2z = 1

x + 4y + $$\delta$$z = k, where $$\delta$$, k $$\in$$ R has infinitely many solutions, then $$\delta$$ + k is equal to:

A. $$-$$3
B. 3
C. 6
D. 9

**Answer:** B

<details><summary>Solution</summary>

$$2x + y - z = 7$$

$$x - 3y + 2z = 1$$

$$x + 4y + \delta z = k$$

$$\Delta  = \left| {\matrix{
   2 & 1 & { - 1}  \cr 
   1 & { - 3} & 2  \cr 
   1 & 4 & \delta   \cr 

 } } \right| =  - 7\delta  - 21 = 0$$

$$\delta  =  - 3$$

$${\Delta _1} = \left| {\matrix{
   7 & 1 & { - 1}  \cr 
   1 & { - 3} & 2  \cr 
   k & 4 & { - 3}  \cr 

 } } \right|$$

$$ \Rightarrow 6 - k = 0 \Rightarrow k = 6$$

$$\delta  + k =  - 3 + 6 = 3$$

</details>

---

### Q181. (JEE MAIN 2022 · medium)

Let $$A = [{a_{ij}}]$$ be a square matrix of order 3 such that $${a_{ij}} = {2^{j - i}}$$, for all i, j = 1, 2, 3. Then, the matrix A^{2} + A^{3} + ...... + A^{10} is equal to :

A. $$\left( {{{{3^{10}} - 3} \over 2}} \right)A$$
B. $$\left( {{{{3^{10}} - 1} \over 2}} \right)A$$
C. $$\left( {{{{3^{10}} + 1} \over 2}} \right)A$$
D. $$\left( {{{{3^{10}} + 3} \over 2}} \right)A$$

**Answer:** A

<details><summary>Solution</summary>

Given, $${a_{ij}} = {2^{j - i}}$$

Now, $$A = \left[ {\matrix{
   {{2^0}} & {{2^1}} & {{2^2}}  \cr 
   {{2^{ - 1}}} & {{2^0}} & {{2^1}}  \cr 
   {{2^{ - 2}}} & {{2^{ - 1}}} & {{2^0}}  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   1 & 2 & 4  \cr 
   {{1 \over 2}} & 1 & 2  \cr 
   {{1 \over 4}} & {{1 \over 2}} & 1  \cr 

 } } \right]$$

$${A^2} = \left[ {\matrix{
   1 & 2 & 4  \cr 
   {{1 \over 2}} & 1 & 2  \cr 
   {{1 \over 4}} & {{1 \over 2}} & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 2 & 4  \cr 
   {{1 \over 2}} & 1 & 2  \cr 
   {{1 \over 4}} & {{1 \over 2}} & 1  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   {1 + 1 + 1} & {2 + 2 + 2} & {4 + 4 + 4}  \cr 
   {{1 \over 2} + {1 \over 2} + {1 \over 2}} & {1 + 1 + 1} & {2 + 2 + 2}  \cr 
   {{1 \over 4} + {1 \over 4} + {1 \over 4}} & {{1 \over 2} + {1 \over 2} + {1 \over 2}} & {1 + 1 + 1}  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   3 & 6 & {12}  \cr 
   {{3 \over 2}} & 3 & 6  \cr 
   {{3 \over 4}} & {{3 \over 2}} & 3  \cr 

 } } \right]$$

$$ = 3\left[ {\matrix{
   1 & 2 & 4  \cr 
   {{1 \over 2}} & 1 & 2  \cr 
   {{1 \over 4}} & {{1 \over 2}} & 1  \cr 

 } } \right]$$

$$ = 3A$$

Similarly, $${A^3} = {3^2}A$$

$${A^4} = {3^3}A$$

$$\therefore$$ $${A^2} + {A^3} + \,\,......\,\, + \,\,{A^{10}}$$

$$ = 3A + {3^2}A + {3^3}A + \,\,......\,\, + \,\,{3^9}A$$

$$ = A(3 + {3^2} + {3^3} + \,\,......\,\, + \,\,{3^9})$$

$$ = A\left( {{{3({3^9} - 1)} \over {3 - 1}}} \right) = {{3({3^9} - 1)} \over 2}A$$ = $$\left( {{{{3^{10}} - 3} \over 2}} \right)A$$

</details>

---

### Q182. (JEE MAIN 2022 · medium)

If the system of linear equations

$$2x + 3y - z =  - 2$$

$$x + y + z = 4$$

$$x - y + |\lambda |z = 4\lambda  - 4$$

where, $$\lambda$$ $$\in$$ R, has no solution, then

A. $$\lambda$$ = 7
B. $$\lambda$$ = $$-$$7
C. $$\lambda$$ = 8
D. $$\lambda$$^{2} = 1

**Answer:** B

<details><summary>Solution</summary>

$$\Delta  = \left| {\matrix{
   2 & 3 & { - 1}  \cr 
   1 & 1 & 1  \cr 
   1 & { - 1} & {|\lambda |}  \cr 

 } } \right| = 0 \Rightarrow |\lambda | = 7$$

But at $$\lambda  = 7,\,{D_x} = {D_y} = {D_z} = 0$$

$${P_1}:2x + 3y - z =  - 2$$

$${P_2}:x + y + z = 4$$

$${P_3}:x - y + |\lambda |z = 4\lambda  - 4$$

So clearly $$5{P_2} - 2{P_1} = {P_3}$$, so at $$\lambda  = 7$$, system of equation is having infinite solutions.

So $$\lambda  =  - 7$$ is correct answer.

</details>

---

### Q183. (JEE MAIN 2022 · hard)

Let A be a matrix of order 3 $$\times$$ 3 and det (A) = 2. Then det (det (A) adj (5 adj (A^{3}))) is equal to _____________.

A. 512 $$\times$$ 10^{6}
B. 256 $$\times$$ 10^{6}
C. 1024 $$\times$$ 10^{6}
D. 256 $$\times$$ 10^{11}

**Answer:** A

<details><summary>Solution</summary>

$$|A| = 2$$

$$||A| = adj\,(5\,adj\,{A^3})|$$

$$ = |25|A|adj\,(adj\,{A^3})|$$

$$ = {25^3}|A{|^3}\,.\,|adj\,{A^3}{|^2}$$

$$ = {25^3}\,.\,{2^3}\,.\,|{A^3}{|^4}$$

$$ = {25^3}\,.\,{2^3}\,.\,{2^{12}} = {10^6}\,.\,512$$

</details>

---

### Q184. (JEE MAIN 2022 · medium)

Let $$f(x) = \left| {\matrix{
   a & { - 1} & 0  \cr 
   {ax} & a & { - 1}  \cr 
   {a{x^2}} & {ax} & a  \cr 

 } } \right|,\,a \in R$$. Then the sum of the squares of all the values of a, for which $$2f'(10) - f'(5) + 100 = 0$$, is

A. 117
B. 106
C. 125
D. 136

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = \left| {\matrix{
   a & { - 1} & 0  \cr 
   {ax} & a & { - 1}  \cr 
   {a{x^2}} & {ax} & a  \cr 

 } } \right|,\,a \in R$$

$$f(x) = a({a^2} + ax) + 1({a^2}x + a{x^2})$$

$$ = a{(x + a)^2}$$

$$f'(x) = 2a(x + a)$$

Now, $$2f'(10) - f'(5) + 100 = 0$$

$$ \Rightarrow 2.\,2a(10 + a) - 2a(5 + a) + 100 = 0$$

$$ \Rightarrow 2a(a + 15) + 100 = 0$$

$$ \Rightarrow {a^2} + 15a + 50 = 0$$

$$ \Rightarrow a =  - 10,\, - 5$$

$$\therefore$$ Sum of squares of values of a = 125.

</details>

---

### Q185. (JEE MAIN 2022 · medium)

Let A and B be two 3 $$\times$$ 3 matrices such that $$AB = I$$ and $$|A| = {1 \over 8}$$. Then $$|adj\,(B\,adj(2A))|$$ is equal to

A. 16
B. 32
C. 64
D. 128

**Answer:** C

<details><summary>Solution</summary>

A and B are two matrices of order 3 $$\times$$ 3.

and $$AB = I$$,

$$|A| = {1 \over 8}$$

Now, $$|A||B| = 1$$

$$|B| = 8$$

$$\therefore$$ $$|adj(B(adj(2A))| = |B(adj(2A)){|^2}$$

$$ = |B{|^2}|adj(2A){|^2}$$

$$ = {2^6}|2A{|^{2 \times 2}}$$

$$ = {2^6}.\,{2^{12}}.\,{1 \over {{2^{12}}}} = 64$$

</details>

---

### Q186. (JEE MAIN 2022 · medium)

Let the system of linear equations 
$$x + 2y + z = 2$$, 
$$\alpha x + 3y - z = \alpha $$, 
$$ - \alpha x + y + 2z =  - \alpha $$ 
be inconsistent. Then $$\alpha$$ is equal to :

A. $${5 \over 2}$$
B. $$-$$$${5 \over 2}$$
C. $${7 \over 2}$$
D. $$-$$$${7 \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

$$x + 2y + z = 2$$

$$\alpha x + 3y - z = \alpha $$

$$ - \alpha x + y + 2z =  - \alpha $$

$$\Delta  = \left| {\matrix{
   1 & 2 & 1  \cr 
   \alpha  & 3 & { - 1}  \cr 
   { - \alpha } & 1 & 2  \cr 

 } } \right| = 1(6 + 1) - 2(2\alpha  - \alpha ) + 1(\alpha  + 3\alpha )$$

$$ = 7 + 2\alpha $$

$$\Delta  = 0 \Rightarrow \alpha  =  - {7 \over 2}$$

$${\Delta _1} = \left| {\matrix{
   2 & 2 & 1  \cr 
   \alpha  & 3 & { - 1}  \cr 
   { - \alpha } & 1 & 2  \cr 

 } } \right| = 14 + 2\alpha  \ne 0$$ for $$\alpha  =  - {7 \over 2}$$

$$\therefore$$ For no solution $$\alpha  =  - {7 \over 2}$$

</details>

---

### Q187. (JEE MAIN 2022 · medium)

If the system of equations

$$\alpha$$x + y + z = 5, x + 2y + 3z = 4, x + 3y + 5z = $$\beta$$

has infinitely many solutions, then the ordered pair ($$\alpha$$, $$\beta$$) is equal to :

A. (1, $$-$$3)
B. ($$-$$1, 3)
C. (1, 3)
D. ($$-$$1, $$-$$3)

**Answer:** C

<details><summary>Solution</summary>

Given system of equations

$$\alpha x + y + z = 5$$

$$x + 2y + 3z = 4$$, has infinite solution

$$x + 3y + 5z = \beta $$

$$\therefore$$ $$\Delta  = \left| {\matrix{
   \alpha  & 1 & 1  \cr 
   1 & 2 & 3  \cr 
   1 & 3 & 5  \cr 

 } } \right| = 0 \Rightarrow \alpha (1) - 1(2) + 1(1) = 0$$

$$ \Rightarrow \alpha  = 1$$

and $${\Delta _1} = \left| {\matrix{
   5 & 1 & 1  \cr 
   4 & 2 & 3  \cr 
   \beta  & 3 & 5  \cr 

 } } \right| = 0$$

$$ \Rightarrow 5(1) - 1(20 - 3\beta ) + 1(12 - 2\beta ) = 0$$

$$ \Rightarrow \beta  = 3$$

and $${\Delta _2} = \left| {\matrix{
   1 & 5 & 1  \cr 
   1 & 4 & 3  \cr 
   1 & \beta  & 5  \cr 

 } } \right| = 0 \Rightarrow (20 - 3\beta ) - 5(2) + 1(\beta  - 4) = 0$$

$$ \Rightarrow  - 2\beta  + 6 = 0$$

$$ \Rightarrow \beta  = 3$$

Similarly,

$$ \Rightarrow {\Delta _3} = \left| {\matrix{
   1 & 1 & 5  \cr 
   1 & 2 & 4  \cr 
   1 & 3 & \beta   \cr 

 } } \right| = 0 \Rightarrow \beta  = 3$$

$$\therefore$$ ($$\alpha$$, $$\beta$$) = (1, 3)

</details>

---

### Q188. (JEE MAIN 2022 · medium)

Let A be a 3 $$\times$$ 3 invertible matrix. If |adj (24A)| = |adj (3 adj (2A))|, then |A|^{2} is equal to :

A. 6^{6}
B. 2^{12}
C. 2^{6}
D. 1

**Answer:** C

<details><summary>Solution</summary>

We know, $$|adj\,A| = |A{|^{n - 1}}$$

Now, $$|adj\,24A| = |adj\,3(adj\,2A)|$$

$$ \Rightarrow |24A{|^{3 - 1}} = |3\,adj\,2A{|^{3 - 1}}$$

$$ \Rightarrow |24A{|^2} = |3\,adj\,2A{|^2}$$

Also, we know, $$|KA| = {K^n}|A|$$

$$ \Rightarrow {\left( {{{(24)}^2}} \right)^2}|A{|^2} = {\left( {{{(3)}^3}} \right)^2}|adj\,2A{|^2}$$

$$ \Rightarrow {(24)^6}|A{|^2} = {3^6}\,.\,{\left( {|2A{|^{3 - 1}}} \right)^2}$$

$$ \Rightarrow {(24)^6}|A{|^2} = {3^6}\,.\,|2A{|^4}$$

$$ \Rightarrow {(24)^6}|A{|^2} = {3^6}\,.\,{\left( {{2^3}} \right)^4}\,.\,|A{|^4}$$

$$ \Rightarrow {3^6}\,.\,{8^6}\,.\,|A{|^2} = {3^6}\,.\,{8^4}\,.\,|A{|^4}$$

$$ \Rightarrow {8^2} = |A{|^2}$$

$$ \Rightarrow |A{|^2} = 64$$ = 2^{6}

</details>

---

### Q189. (JEE MAIN 2022 · medium)

The ordered pair (a, b), for which the system of linear equations

3x $$-$$ 2y + z = b

5x $$-$$ 8y + 9z = 3

2x + y + az = $$-$$1

has no solution, is :

A. $$\left( {3,{1 \over 3}} \right)$$
B. $$\left( { - 3,{1 \over 3}} \right)$$
C. $$\left( { - 3, - {1 \over 3}} \right)$$
D. $$\left( {3, - {1 \over 3}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$\left| {\matrix{
   3 & { - 2} & 1  \cr 
   5 & { - 8} & 9  \cr 
   2 & 1 & a  \cr 

 } } \right| = 0 \Rightarrow  - 14a - 42 = 0 \Rightarrow a =  - 3$$

Now 3 (equation (1)) $$-$$ (equation (2)) $$-$$ 2 (equation (3)) is

$$3(3x - 2y + z - b) - (5x - 8y + 9z - 3) - 2(2x + y + az + 1) = 0$$

$$ \Rightarrow  - 3b + 3 - 2 = 0 \Rightarrow b = {1 \over 3}$$

So for no solution $$a =  - 3$$ and $$b \ne {1 \over 3}$$

</details>

---

### Q190. (JEE MAIN 2022 · medium)

The system of equations

$$ - kx + 3y - 14z = 25$$

$$ - 15x + 4y - kz = 3$$

$$ - 4x + y + 3z = 4$$

is consistent for all k in the set

A. R
B. R $$-$$ {$$-$$11, 13}
C. R $$-$$ {13}
D. R $$-$$ {$$-$$11, 11}

**Answer:** D

<details><summary>Solution</summary>

The system may be inconsistent if

$$\left| {\matrix{
   { - k} & 3 & { - 14}  \cr 
   { - 15} & 4 & { - k}  \cr 
   { - 4} & 1 & 3  \cr 

 } } \right| = 0 \Rightarrow k = \, \pm \,11$$

Hence if system is consistent then $$k \in R - \{ 11, - 11\} $$.

</details>

---

### Q191. (JEE MAIN 2022 · medium)

Let A be a 3 $$\times$$ 3 real matrix such that

$$A\left( {\matrix{
   1  \cr 
   1  \cr 
   0  \cr 

 } } \right) = \left( {\matrix{
   1  \cr 
   1  \cr 
   0  \cr 

 } } \right);A\left( {\matrix{
   1  \cr 
   0  \cr 
   1  \cr 

 } } \right) = \left( {\matrix{
   { - 1}  \cr 
   0  \cr 
   1  \cr 

 } } \right)$$ and $$A\left( {\matrix{
   0  \cr 
   0  \cr 
   1  \cr 

 } } \right) = \left( {\matrix{
   1  \cr 
   1  \cr 
   2  \cr 

 } } \right)$$.

If $$X = {({x_1},{x_2},{x_3})^T}$$ and I is an identity matrix of order 3, then the system $$(A - 2I)X = \left( {\matrix{
   4  \cr 
   1  \cr 
   1  \cr 

 } } \right)$$ has :

A. no solution
B. infinitely many solutions
C. unique solution
D. exactly two solutions

**Answer:** B

<details><summary>Solution</summary>

Let $$A = \left[ {\matrix{
   a & b & c  \cr 
   d & e & f  \cr 
   g & h & i  \cr 

 } } \right]$$

$$A = \left[ {\matrix{
   1  \cr 
   1  \cr 
   0  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   1  \cr 
   0  \cr 

 } } \right] \Rightarrow \left[ {\matrix{
   a & b & c  \cr 
   d & e & f  \cr 
   g & h & i  \cr 

 } } \right]\left[ {\matrix{
   1  \cr 
   1  \cr 
   0  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   1  \cr 
   0  \cr 

 } } \right] \Rightarrow \matrix{
   {a + b = 1}  \cr 
   {d + e = 1}  \cr 
   {g + h = 0}  \cr 

 } $$

$$A = \left[ {\matrix{
   1  \cr 
   0  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   { - 1}  \cr 
   0  \cr 
   1  \cr 

 } } \right] \Rightarrow \left[ {\matrix{
   a & b & c  \cr 
   d & e & f  \cr 
   g & h & i  \cr 

 } } \right]\left[ {\matrix{
   1  \cr 
   0  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   { - 1}  \cr 
   0  \cr 
   1  \cr 

 } } \right] \Rightarrow \matrix{
   {a + c =  - 1}  \cr 
   {d + f = 1}  \cr 
   {g + i = 0}  \cr 

 } $$

$$A = \left[ {\matrix{
   0  \cr 
   0  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   1  \cr 
   2  \cr 

 } } \right] \Rightarrow \left[ {\matrix{
   a & b & c  \cr 
   d & e & f  \cr 
   g & h & i  \cr 

 } } \right]\left[ {\matrix{
   0  \cr 
   0  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   1  \cr 
   2  \cr 

 } } \right] \Rightarrow \matrix{
   {c = 1}  \cr 
   {f = 1}  \cr 
   {i = 2}  \cr 

 } $$

Solving will get

$$a =  - 2,\,b = 3,\,c = 1,\,d =  - 1,\,e = 2,\,f = 1,\,g =  - 1,\,h = 1,\,i = 2$$

$$A = \left[ {\matrix{
   { - 2} & 3 & 1  \cr 
   { - 1} & 2 & 1  \cr 
   { - 1} & 1 & 2  \cr 

 } } \right] \Rightarrow A = 2I = \left[ {\matrix{
   { - 4} & 3 & 1  \cr 
   { - 1} & 0 & 1  \cr 
   { - 1} & 1 & 0  \cr 

 } } \right]$$

$$(A - 2I)x = \left[ {\matrix{
   4  \cr 
   1  \cr 
   1  \cr 

 } } \right]$$

$$ \Rightarrow  - 4{x_1} + 3{x_2} + {x_3} = 4$$ ..... (i)

$$ - {x_1} + {x_3} = 1$$ ...... (ii)

$$ - {x_1} + {x_2} = 1$$ ...... (iii)

So 3(iii) + (ii) = (i)

$$\therefore$$ Infinite solution

</details>

---

### Q192. (JEE MAIN 2022 · hard)

Let $$A = \left[ {\matrix{
   0 & { - 2}  \cr 
   2 & 0  \cr 

 } } \right]$$. If M and N are two matrices given by $$M = \sum\limits_{k = 1}^{10} {{A^{2k}}} $$ and $$N = \sum\limits_{k = 1}^{10} {{A^{2k - 1}}} $$ then MN^{2} is :

A. a non-identity symmetric matrix
B. a skew-symmetric matrix
C. neither symmetric nor skew-symmetric matrix
D. an identity matrix

**Answer:** A

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   0 & { - 2}  \cr 
   2 & 0  \cr 

 } } \right]$$

$${A^2} = \left[ {\matrix{
   0 & { - 2}  \cr 
   2 & 0  \cr 

 } } \right]\left[ {\matrix{
   0 & { - 2}  \cr 
   2 & 0  \cr 

 } } \right] = \left[ {\matrix{
   { - 4} & 0  \cr 
   0 & { - 4}  \cr 

 } } \right] =  - 4I$$

$$M = {A^2} + {A^4} + {A^6} + \,\,.....\,\, + \,\,{A^{20}}$$

$$ =  - 4I + 16I - 64I\,\, + $$ ..... upto 10 terms

$$ =  - I$$ [$$4 - 16 + 64$$ .... + upto 10 terms]

$$ =  - I\,.\,4\left[ {{{{{( - 4)}^{10}} - 1} \over { - 4 - 1}}} \right] = {4 \over 5}({2^{20}} - 1)I$$

$$N = {A^1} + {A^3} + {A^5} + \,\,....\,\, + \,\,{A^{19}}$$

$$ = A - 4A + 16A\,\, + $$ ..... upto 10 terms

$$ = A\left( {{{{{( - 4)}^{10}} - 1} \over { - 4 - 1}}} \right) =  - \left( {{{{2^{20}} - 1} \over 5}} \right)A$$

$${N^2} = {{{{({2^{20}} - 1)}^2}} \over {{2^5}}}{A^2} = {{ - 4} \over {24}}{({2^{20}} - 1)^2}I$$

$$M{N^2} = {{ - 16} \over {125}}{({2^{20}} - 1)^3}I = KI\,\,\,\,\,(K \ne  \pm \,1)$$

$${(M{N^2})^T} = {(KI)^T} = KI$$

$$\therefore$$ A is correct

</details>

---

### Q193. (JEE MAIN 2022 · medium)

Let the system of linear equations

x + y + $$\alpha$$z = 2

3x + y + z = 4

x + 2z = 1

have a unique solution (x$$^ * $$, y$$^ * $$, z$$^ * $$). If ($$\alpha$$, x$$^ * $$), (y$$^ * $$, $$\alpha$$) and (x$$^ * $$, $$-$$y$$^ * $$) are collinear points, then the sum of absolute values of all possible values of $$\alpha$$ is

A. 4
B. 3
C. 2
D. 1

**Answer:** C

<details><summary>Solution</summary>

Given system of equations

$$x + y + az = 2$$ ..... (i)

$$3x + y + z = 4$$ ..... (ii)

$$x + 2z = 1$$ ..... (iii)

Solving (i), (ii) and (iii), we get

x = 1, y = 1, z = 0 (and for unique solution a $$\ne$$ $$-$$3)

Now, ($$\alpha$$, 1), (1, $$\alpha$$) and (1, $$-$$1) are collinear

$$\therefore$$ $$\left| {\matrix{
   \alpha  & 1 & 1  \cr 
   1 & \alpha  & 1  \cr 
   1 & { - 1} & 1  \cr 

 } } \right| = 0$$

$$ \Rightarrow \alpha (\alpha  + 1) - 1(0) + 1( - 1 - \alpha ) = 0$$

$$ \Rightarrow {\alpha ^2} - 1 = 0$$

$$\therefore$$ $$\alpha  = \, \pm \,1$$

$$\therefore$$ Sum of absolute values of $$\alpha  = 1 + 1 = 2$$

</details>

---

### Q194. (JEE MAIN 2022 · medium)

The number of values of $$\alpha$$ for which the system of equations :

x + y + z = $$\alpha$$

$$\alpha$$x + 2$$\alpha$$y + 3z = $$-$$1

x + 3$$\alpha$$y + 5z = 4

is inconsistent, is

A. 0
B. 1
C. 2
D. 3

**Answer:** B

<details><summary>Solution</summary>

$\Delta=\left|\begin{array}{ccc}1 & 1 & 1 \\ \alpha & 2 \alpha & 3 \\ 1 & 3 \alpha & 5\end{array}\right|$

$$
\begin{aligned}
&=1(10 \alpha-9 \alpha)-1(5 \alpha-3)+1\left(3 \alpha^{2}-2 \alpha\right) \\\\
&=\alpha-5 \alpha+3+3 \alpha^{2}-2 \alpha \\\\
&=3 \alpha^{2}-6 \alpha+3
\end{aligned}
$$

For inconsistency $\Delta=0$ i.e. $\alpha=1$

Now check for $\alpha=1$

$$
x+y+z=1\quad\quad...(i)
$$

$x+2 y+3 z=-1\quad\quad...(ii)$

$x+3 y+5 z=4\quad\quad...(iii)$

By (ii) $\times 2-$ (i) $\times 1$

$$
x+3 y+5 z=-3
$$

so equations are inconsistent for $\alpha=1$

</details>

---

### Q195. (JEE MAIN 2022 · medium)

Let S = {$$\sqrt{n}$$ : 1 $$\le$$ n $$\le$$ 50 and n is odd}.

Let a $$\in$$ S and $$A = \left[ {\matrix{
   1 & 0 & a  \cr 
   { - 1} & 1 & 0  \cr 
   { - a} & 0 & 1  \cr 

 } } \right]$$.

If $$\sum\limits_{a\, \in \,S}^{} {\det (adj\,A) = 100\lambda } $$, then $$\lambda$$ is equal to :

A. 218
B. 221
C. 663
D. 1717

**Answer:** B

<details><summary>Solution</summary>

Given, $$A = {\left[ {\matrix{
   1 & 0 & a  \cr 
   { - 1} & 1 & 0  \cr 
   { - a} & 0 & 1  \cr 

 } } \right]_{3 \times 3}}$$

S = {$$\sqrt{n}$$ : 1 $$\le$$ n $$\le$$ 50 and n is odd}

$$ \therefore $$ S = $$\left\{ {1,\sqrt 3 ,\sqrt 5 ,\sqrt 7 ,....,\sqrt {49} } \right\}$$

We know,

$$\left| {adj\,A} \right| = {\left| A \right|^{n - 1}}$$

Here, n = order of matrix.

Here, n = 3

$$\therefore$$ $$\left| {adj\,A} \right| = {\left| A \right|^{3 - 1}} = {\left| A \right|^2}$$

Now, $$\left| A \right| = \left| {\matrix{
   1 & 0 & a  \cr 
   { - 1} & 1 & 0  \cr 
   { - a} & 0 & 1  \cr 

 } } \right|$$

$$ = 1(1 - 0) - 0 + a(0 - ( - a))$$

$$ = {a^2} + 1$$

$$\therefore$$ $$\left| {adj\,A} \right| = {\left| A \right|^2} = {({a^2} + 1)^2}$$

Now, $$\sum\limits_{a\, \in \,S}^{} {\det (adj\,A)} $$

$$ = \sum\limits_{a\, \in \,S}^{} {{{({a^2} + 1)}^2}} $$

= $${\left( {{1^2} + 1} \right)^2} + {\left( {{{\left( {\sqrt 3 } \right)}^2} + 1} \right)^2} + {\left( {{{\left( {\sqrt 5 } \right)}^2} + 1} \right)^2} + .... + {\left( {{{\left( {\sqrt {49} } \right)}^2} + 1} \right)^2}$$

= $${\left( {{1^2} + 1} \right)^2} + {\left( {3 + 1} \right)^2} + {\left( {5 + 1} \right)^2} + .... + {\left( {49 + 1} \right)^2}$$

= $${2^2} + {4^2} + {6^2} + .... + {50^2}$$

= $${2^2}\left( {{1^2} + {2^2} + {3^2} + .... + {{25}^2}} \right)$$

= $$4.{{25.26.51} \over 6} = 100.221$$

$$\therefore$$ $$100K = 100.221$$

$$ \Rightarrow K = 221$$

</details>

---

### Q196. (JEE MAIN 2022 · medium)

Let $$X=\left[\begin{array}{l}1 \\ 1 \\ 1\end{array}\right]$$ and $$A=\left[\begin{array}{ccc}-1 & 2 & 3 \\ 0 & 1 & 6 \\ 0 & 0 & -1\end{array}\right]$$. For $$\mathrm{k} \in N$$, if $$X^{\prime} A^{k} X=33$$, then $$\mathrm{k}$$ is equal to _______.


**Answer:** 10

<details><summary>Solution</summary>

Given $A=\left[\begin{array}{ccc}-1 & 2 & 3 \\ 0 & 1 & 6 \\ 0 & 0 & -1\end{array}\right]$

$A^{2}=\left[\begin{array}{lll}1 & 0 & 6 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{array}\right], \quad A^{4}=\left[\begin{array}{ccc}1 & 0 & 12 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{array}\right]$

$\Rightarrow A^{k}=\left[\begin{array}{ccc}1 & 0 & 3 k \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{array}\right]$

$\therefore \quad X^{\prime} A^{k} X=[111]\left[\begin{array}{ccc}1 & 0 & 3 k \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{array}\right]\left[\begin{array}{l}1 \\ 1 \\ 1\end{array}\right]=[3 k+3]$

$\Rightarrow[3 k+3]=33$ (here it shall be [33] as matrix can't be equal to a scalar)

i.e. $[3 k+3]=33$

$3 k+3=[33] \quad \Rightarrow k=10$

If $k$ is odd and apply above process, we don't get odd value of $k$

$\therefore k=10$

</details>

---

### Q197. (JEE MAIN 2022 · hard)

Let p and p + 2 be prime numbers and let

$$
\Delta=\left|\begin{array}{ccc}
\mathrm{p} ! & (\mathrm{p}+1) ! & (\mathrm{p}+2) ! \\
(\mathrm{p}+1) ! & (\mathrm{p}+2) ! & (\mathrm{p}+3) ! \\
(\mathrm{p}+2) ! & (\mathrm{p}+3) ! & (\mathrm{p}+4) !
\end{array}\right|
$$

Then the sum of the maximum values of $$\alpha$$ and $$\beta$$, such that $$\mathrm{p}^{\alpha}$$ and $$(\mathrm{p}+2)^{\beta}$$ divide $$\Delta$$, is __________.


**Answer:** 4

<details><summary>Solution</summary>

$$\Delta  = \left| {\matrix{
   {p!} & {(p + 1)!} & {(p + 2)!}  \cr 
   {(p + 1)!} & {(p + 2)!} & {(p + 3)!}  \cr 
   {(p + 2)!} & {(p + 3)!} & {(p + 4)!}  \cr 

 } } \right|$$

$$ = p!\,.\,(p + 1)!\,.\,(p + 2)!\left| {\matrix{
   1 & {(p + 1)} & {(p + 1)(p + 2)}  \cr 
   1 & {(p + 2)} & {(p + 2)(p + 3)}  \cr 
   1 & {(p + 3)} & {(p + 3)(p + 4)}  \cr 

 } } \right|$$

$$ = p!\,.\,(p + 1)!\,.\,(p + 2)!\left| {\matrix{
   1 & {p + 1} & {{p^2} + 3p + 2}  \cr 
   0 & 1 & {2p + 4}  \cr 
   0 & 1 & {2p + 6}  \cr 

 } } \right|$$

$$ = 2(p!)\,.\,\left( {(p + 1)!} \right)\,.\,\left( {(p + 2)!} \right)$$

$$ = 2(p + 1)\,.\,{(p!)^2}\,.\,\left( {(p + 2)!} \right)$$

$$ = 2{(p + 1)^2}\,.\,{(p!)^3}\,.\,\left( {(p + 2)!} \right)$$

$$\therefore$$ Maximum value of $$\alpha$$ is 3 and $$\beta$$ is 1.

$$\therefore$$ $$\alpha  + \beta  = 4$$

</details>

---

### Q198. (JEE MAIN 2022 · medium)

Let $$A=\left[\begin{array}{cc}1 & -1 \\ 2 & \alpha\end{array}\right]$$ and $$B=\left[\begin{array}{cc}\beta & 1 \\ 1 & 0\end{array}\right], \alpha, \beta \in \mathbf{R}$$. Let $$\alpha_{1}$$ be the value of $$\alpha$$ which satisfies $$(\mathrm{A}+\mathrm{B})^{2}=\mathrm{A}^{2}+\left[\begin{array}{ll}2 & 2 \\ 2 & 2\end{array}\right]$$ and $$\alpha_{2}$$ be the value of $$\alpha$$ which satisfies $$(\mathrm{A}+\mathrm{B})^{2}=\mathrm{B}^{2}$$. Then $$\left|\alpha_{1}-\alpha_{2}\right|$$ is equal to ___________.


**Answer:** 2

<details><summary>Solution</summary>

$${(A + B)^2} = {A^2} + {B^2} + AB + BA$$

$$ = {A^2} + \left[ {\matrix{
   2 & 2  \cr 
   2 & 2  \cr 

 } } \right]$$

$$\therefore$$ $${B^2} + AB + BA = \left[ {\matrix{
   2 & 2  \cr 
   2 & 2  \cr 

 } } \right]$$ ..... (1)

$$AB = \left[ {\matrix{
   1 & { - 1}  \cr 
   2 & \alpha   \cr 

 } } \right]\left[ {\matrix{
   \beta  & 1  \cr 
   1 & 0  \cr 

 } } \right] = \left[ {\matrix{
   {\beta  - 1} & 1  \cr 
   {\alpha  + 2\beta } & 2  \cr 

 } } \right]$$

$$BA = \left[ {\matrix{
   \beta  & 1  \cr 
   1 & 0  \cr 

 } } \right]\left[ {\matrix{
   1 & { - 1}  \cr 
   2 & \alpha   \cr 

 } } \right] = \left[ {\matrix{
   {\beta  + 2} & {\alpha  - \beta }  \cr 
   1 & { - 1}  \cr 

 } } \right]$$

$${B^2} = \left[ {\matrix{
   \beta  & 1  \cr 
   1 & 0  \cr 

 } } \right]\left[ {\matrix{
   \beta  & 1  \cr 
   1 & 0  \cr 

 } } \right] = \left[ {\matrix{
   {{\beta ^2} + 1} & \beta   \cr 
   \beta  & 1  \cr 

 } } \right]$$

By (1) we get

$$\left[ {\matrix{
   {{\beta ^2} + 2\beta } + 2 & {\alpha  + 1}  \cr 
   {\alpha  + 3\beta  + 1} & 2  \cr 

 } } \right] = \left[ {\matrix{
   2 & 2  \cr 
   2 & 2  \cr 

 } } \right]$$

$$\therefore$$ $$\alpha  = 1\,\,\beta  = 0\,\, \Rightarrow {\alpha _1} = 1$$

Similarly if $${A^2} + AB + BA = 0$$ then

$$\left( {{A^2} = \left[ {\matrix{
   1 & { - 1}  \cr 
   2 & \alpha   \cr 

 } } \right]\left[ {\matrix{
   1 & { - 1}  \cr 
   2 & \alpha   \cr 

 } } \right] = \left[ {\matrix{
   { - 1} & { - 1 - \alpha }  \cr 
   {2 + 2\alpha } & {{\alpha ^2} - 2}  \cr 

 } } \right]} \right)$$

$$\left[ {\matrix{
   {2\beta } & {\alpha  - \beta  + 1 - 1 - \alpha }  \cr 
   {\alpha  + 2\beta  + 1 + 2 + 2\alpha } & {{\alpha ^2} - 2 + 1}  \cr 

 } } \right] = \left[ {\matrix{
   0 & 0  \cr 
   0 & 0  \cr 

 } } \right]$$

$$ \Rightarrow \beta  = 0$$ and $$\alpha  =  - 1\,\, \Rightarrow {\alpha _2} =  - 1$$

$$\therefore$$ $$|{\alpha _1} - {\alpha _2}| = |2| = 2.$$

</details>

---

### Q199. (JEE MAIN 2022 · hard)

Consider a matrix $$A=\left[\begin{array}{ccc}\alpha & \beta & \gamma \\ \alpha^{2} & \beta^{2} & \gamma^{2} \\ \beta+\gamma & \gamma+\alpha & \alpha+\beta\end{array}\right]$$, where $$\alpha, \beta, \gamma$$ are three distinct natural numbers.

If $$\frac{\operatorname{det}(\operatorname{adj}(\operatorname{adj}(\operatorname{adj}(\operatorname{adj} A))))}{(\alpha-\beta)^{16}(\beta-\gamma)^{16}(\gamma-\alpha)^{16}}=2^{32} \times 3^{16}$$, then the number of such 3 - tuples $$(\alpha, \beta, \gamma)$$ is ____________.


**Answer:** 42

<details><summary>Solution</summary>

$$\det (A) = \left| {\matrix{
   \alpha  & \beta  & \gamma   \cr 
   {{\alpha ^2}} & {{\beta ^2}} & {{\gamma ^2}}  \cr 
   {\beta  + \gamma } & {\gamma  + \alpha } & {\alpha  + \beta }  \cr 

 } } \right|$$

$${R_3} \to {R_3} + {R_1}$$

$$ \Rightarrow (\alpha  + \beta  + \gamma )\left| {\matrix{
   \alpha  & \beta  & \gamma   \cr 
   {{\alpha ^2}} & {{\beta ^2}} & {{\gamma ^2}}  \cr 
   1 & 1 & 1  \cr 

 } } \right|$$

$$\therefore$$ $$\det (A) = (\alpha  + \beta  + \gamma )(\alpha  - \beta )(\beta  - \gamma )(\gamma  - \alpha )$$

Also, $$\det (adj\,(adj\,(adj\,(adj\,(A)))))$$

$$ = {(\det (A))^{{2^4}}} = (\det {(A)^{16}}$$

$$\therefore$$ $${{{{(\alpha  + \beta  + \gamma )}^{16}}{{(\alpha  - \beta )}^{16}}{{(\beta  - \gamma )}^{16}}{{(\gamma  - \alpha )}^{16}}} \over {{{(\alpha  - \beta )}^{16}}{{(\beta  - \gamma )}^{16}}{{(\gamma  - \alpha )}^{16}}}} = {(4.13)^{16}}$$

$$ \Rightarrow \alpha  + \beta  + \gamma  = 12$$

$$ \Rightarrow (\alpha ,\beta ,\gamma )$$ distinct natural triplets

$$ = {}^{11}{C_2} - 1 - {}^3{C_2}(4) = 55 - 1 - 12$$

$$ = 42$$

</details>

---

### Q200. (JEE MAIN 2022 · medium)

Let $$S$$ be the set containing all $$3 \times 3$$ matrices with entries from $$\{-1,0,1\}$$. The total number of matrices $$A \in S$$ such that the sum of all the diagonal elements of $$A^{\mathrm{T}} A$$ is 6 is ____________.


**Answer:** 5376

<details><summary>Solution</summary>

Sum of all diagonal elements is equal to sum of square of each element of the matrix.

i.e., $$A = \left[ {\matrix{
   {{a_1}} & {{a_2}} & {{a_3}}  \cr 
   {{b_1}} & {{b_2}} & {{b_3}}  \cr 
   {{c_1}} & {{c_2}} & {{c_3}}  \cr 

 } } \right]$$

then $${t_r}\,(A\,.\,{A^T})$$

$$ = a_1^2 + a_2^2 + a_3^2 + b_1^2 + b_2^2 + b_3^2 + c_1^2 + c_2^2 + c_3^2$$

$$\because$$ $${a_i},{b_i},{c_i} \in \{  - 1,0,1\} $$ for $$i = 1,2,3$$

$$\therefore$$ Exactly three of them are zero and rest are 1 or $$-$$1.

Total number of possible matrices $${}^9{C_3} \times {2^6}$$

$$ = {{9 \times 8 \times 7} \over 6} \times 64$$

$$ = 5376$$

</details>

---

### Q201. (JEE MAIN 2022 · medium)

The number of matrices $$A=\left(\begin{array}{ll}a & b \\ c & d\end{array}\right)$$, where $$a, b, c, d \in\{-1,0,1,2,3, \ldots \ldots, 10\}$$, such that $$A=A^{-1}$$, is ___________.


**Answer:** 50

<details><summary>Solution</summary>

$$\because$$ $$A = \left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right]$$ then $${A^2} = \left[ {\matrix{
   {{a^2} + bc} & {b(a + d)}  \cr 
   {c(a + d)} & {bc + {d^2}}  \cr 

 } } \right]$$

For A^{$$-$$1} must exist $$ad - bc \ne 0$$ ...... (i)

and $$A = {A^{ - 1}} \Rightarrow {A^2} = I$$

$$\therefore$$ $${a^2} + bc = {d^2} + bc = 1$$ ...... (ii)

and $$b(a + d) = c(a + d) = 0$$ ...... (iii)

Case I : When a = d = 0, then possible values of (b, c) are (1, 1), ($$-$$1, 1) and (1, $$-$$1) and ($$-$$1, 1).

Total four matrices are possible.

Case II : When a = $$-$$d then (a, d) be (1, $$-$$1) or ($$-$$1, 1).

Then total possible values of (b, c) are $$(12 + 11) \times 2 = 46$$.

$$\therefore$$ Total possible matrices $$= 46 + 4 = 50$$.

</details>

---

### Q202. (JEE MAIN 2022 · medium)

Let $$A=\left[\begin{array}{lll}
1 & a & a \\
0 & 1 & b \\
0 & 0 & 1
\end{array}\right], a, b \in \mathbb{R}$$. If for some 

$$n \in \mathbb{N}, A^{n}=\left[\begin{array}{ccc}
1 & 48 & 2160 \\
0 & 1 & 96 \\
0 & 0 & 1
\end{array}\right]
$$ then $$n+a+b$$ is equal to ____________.


**Answer:** 24

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right] + \left[ {\matrix{
   0 & a & a  \cr 
   0 & 0 & b  \cr 
   0 & 0 & 0  \cr 

 } } \right] = I + B$$

$${B^2} = \left[ {\matrix{
   0 & a & a  \cr 
   0 & 0 & b  \cr 
   0 & 0 & 0  \cr 

 } } \right] + \left[ {\matrix{
   0 & a & a  \cr 
   0 & 0 & b  \cr 
   0 & 0 & 0  \cr 

 } } \right] = \left[ {\matrix{
   0 & 0 & {ab}  \cr 
   0 & 0 & 0  \cr 
   0 & 0 & 0  \cr 

 } } \right]$$

$${B^3} = 0$$

$$\therefore$$ $${A^n} = {(1 + B)^n} = {}^n{C_0}I + {}^n{C_1}B + {}^n{C_2}{B^2} + {}^n{C_3}{B^3} + \,\,....$$

$$ = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right] + \left[ {\matrix{
   0 & {na} & {na}  \cr 
   0 & 0 & {nb}  \cr 
   0 & 0 & 0  \cr 

 } } \right] + \left[ {\matrix{
   0 & 0 & {{{n(n - 1)ab} \over 2}}  \cr 
   0 & 0 & 0  \cr 
   0 & 0 & 0  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   1 & {na} & {na + {{n(n - 1)} \over 2}ab}  \cr 
   0 & 1 & {nb}  \cr 
   0 & 0 & 1  \cr 

 } } \right] = \left[ {\matrix{
   1 & {48} & {2160}  \cr 
   0 & 1 & {48}  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

On comparing we get $$na = 48$$, $$nb = 96$$ and

$$na + {{n(n - 1)} \over 2}ab = 2160$$

$$ \Rightarrow a = 4,n = 12$$ and $$b = 8$$

$$n + a + b = 24$$

</details>

---

### Q203. (JEE MAIN 2022 · hard)

Let $$A=\left(\begin{array}{rrr}2 & -1 & -1 \\ 1 & 0 & -1 \\ 1 & -1 & 0\end{array}\right)$$ and $$B=A-I$$. If $$\omega=\frac{\sqrt{3} i-1}{2}$$, then the number of elements in the $$\operatorname{set}\left\{n \in\{1,2, \ldots, 100\}: A^{n}+(\omega B)^{n}=A+B\right\}$$ is equal to ____________.


**Answer:** 17

<details><summary>Solution</summary>

Here $A=\left(\begin{array}{ccc}2 & -1 & -1 \\ 1 & 0 & -1 \\ 1 & -1 & 0\end{array}\right)$

We get $A^{2}=A$ and similarly for

$$
B=A-I=\left[\begin{array}{lll}
1 & -1 & -1 \\
1 & -1 & -1 \\
1 & -1 & -1
\end{array}\right]
$$

We get $B^{2}=-B \Rightarrow B^{3}=B$

$$
\therefore A^{n}+(\omega B)^{n}=A+(\omega B)^{n} \quad \text { for } n \in \mathrm{N}
$$

For $\omega^{n}$ to be unity $n$ shall be multiple of 3 and for $B^{n}$ to be $B . n$ shell be $3,5,7, \ldots 99$

$\therefore n=\{3,9,15, \ldots . .99\}$

Number of elements $=17$

</details>

---

### Q204. (JEE MAIN 2022 · medium)

Let $$M = \left[ {\matrix{
   0 & { - \alpha }  \cr 
   \alpha  & 0  \cr 

 } } \right]$$, where $$\alpha$$ is a non-zero real number an $$N = \sum\limits_{k = 1}^{49} {{M^{2k}}} $$. If $$(I - {M^2})N =  - 2I$$, then the positive integral value of $$\alpha$$ is ____________.


**Answer:** 1

<details><summary>Solution</summary>

$M=\left[\begin{array}{cc}0 & -\alpha \\ \alpha & 0\end{array}\right], M^{2}=\left[\begin{array}{cc}-\alpha^{2} & 0 \\ 0 & -\alpha^{2}\end{array}\right]=-\alpha^{2}$ I

$N=M^{2}+M^{4}+\ldots+M^{98}$

$=\left[-\alpha^{2}+\alpha^{4}-\alpha^{6}+\ldots\right] I$

$=\frac{-\alpha^{2}\left(1-\left(-\alpha^{2}\right)^{49}\right)}{1+\alpha^{2}} \cdot 1$

$I-M^{2}=\left(1+\alpha^{2}\right) I$

$\left(I-M^{2}\right) N=-\alpha^{2}\left(\alpha^{98}+1\right)=-2$

$\therefore \alpha=1$

</details>

---

### Q205. (JEE MAIN 2022 · medium)

If the system of linear equations 
$$2x - 3y = \gamma  + 5$$, 
$$\alpha x + 5y = \beta  + 1$$, where $$\alpha$$, $$\beta$$, $$\gamma$$ $$\in$$ R has infinitely many solutions then the value 
of | 9$$\alpha$$ + 3$$\beta$$ + 5$$\gamma$$ | is equal to ____________.


**Answer:** 58

<details><summary>Solution</summary>

If 2x $$-$$ 3y = $$\gamma$$ + 5 and $$\alpha$$x + 5y = $$\beta$$ + 1 have infinitely many solutions then

$${2 \over \alpha } = {{ - 3} \over 5} = {{\gamma  + 5} \over {\beta  + 1}}$$

$$ \Rightarrow \alpha  =  - {{10} \over 3}$$ and $$3\beta  + 5\gamma  =  - 28$$

So $$|9\alpha  + 3\beta  + 5\gamma | = | - 30 - 28| = 58$$

</details>

---

### Q206. (JEE MAIN 2022 · medium)

Let $$A = \left( {\matrix{
   {1 + i} & 1  \cr 
   { - i} & 0  \cr 

 } } \right)$$ where $$i = \sqrt { - 1} $$. Then, the number of elements in the set { n $$\in$$ {1, 2, ......, 100} : A^{n} = A } is ____________.


**Answer:** 25

<details><summary>Solution</summary>

$$\therefore$$ $${A^2} = \left[ {\matrix{
   {1 + i} & 1  \cr 
   { - i} & 0  \cr 

 } } \right]\left[ {\matrix{
   {1 + i} & 1  \cr 
   { - 1} & 0  \cr 

 } } \right] = \left[ {\matrix{
   i & {1 + i}  \cr 
   {1 - i} & { - i}  \cr 

 } } \right]$$

$${A^4} = \left[ {\matrix{
   i & {1 + i}  \cr 
   {1 - i} & { - i}  \cr 

 } } \right]\left[ {\matrix{
   i & {1 + i}  \cr 
   {1 - i} & { - i}  \cr 

 } } \right] = I$$

So A^{5} = A, A^{9} = A and so on.

Clearly n = 1, 5, 9, ......, 97

Number of values of n = 25

</details>

---

### Q207. (JEE MAIN 2022 · medium)

The positive value of the determinant of the matrix A, whose

Adj(Adj(A)) = $$\left( {\matrix{
   {14} & {28} & { - 14}  \cr 
   { - 14} & {14} & {28}  \cr 
   {28} & { - 14} & {14}  \cr 

 } } \right)$$, is _____________.


**Answer:** 14

<details><summary>Solution</summary>

$$\left| {adj(adj(A))} \right| = {\left| A \right|^{{2^2}}} = {\left| A \right|^4}$$

$$\therefore$$ $${\left| A \right|^4} = \left| {\matrix{
   {14} & {28} & { - 14}  \cr 
   { - 14} & {14} & {28}  \cr 
   {28} & { - 14} & {14}  \cr 

 } } \right|$$

$$ = {(14)^3}\left| {\matrix{
   1 & 2 & { - 1}  \cr 
   { - 1} & 1 & 2  \cr 
   2 & { - 1} & 1  \cr 

 } } \right|$$

$$ = {(14)^3}(3 - 2( - 5) - 1( - 1))$$

$${\left| A \right|^4} = {(14)^4} \Rightarrow \left| A \right| = 14$$

</details>

---

### Q208. (JEE MAIN 2022 · medium)

Let $$X = \left[ {\matrix{
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 0 & 0  \cr 

 } } \right],\,Y = \alpha I + \beta X + \gamma {X^2}$$ and $$Z = {\alpha ^2}I - \alpha \beta X + ({\beta ^2} - \alpha \gamma ){X^2}$$, $$\alpha$$, $$\beta$$, $$\gamma$$ $$\in$$ R. If $${Y^{ - 1}} = \left[ {\matrix{
   {{1 \over 5}} & {{{ - 2} \over 5}} & {{1 \over 5}}  \cr 
   0 & {{1 \over 5}} & {{{ - 2} \over 5}}  \cr 
   0 & 0 & {{1 \over 5}}  \cr 

 } } \right]$$, then ($$\alpha$$ $$-$$ $$\beta$$ + $$\gamma$$)^{2} is equal to ____________.


**Answer:** 100

<details><summary>Solution</summary>

$$\because$$ $$X = \left[ {\matrix{
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 0 & 0  \cr 

 } } \right]$$

$$\therefore$$ $${X^2} = \left[ {\matrix{
   0 & 0 & 1  \cr 
   0 & 0 & 0  \cr 
   0 & 0 & 0  \cr 

 } } \right]$$

$$\therefore$$ $$Y = \alpha I + \beta X + \gamma {X^2}\left[ {\matrix{
   \alpha  & \beta  & \gamma   \cr 
   0 & \alpha  & \beta   \cr 
   0 & 0 & \alpha   \cr 

 } } \right]$$

$$\because$$ $$Y\,.\,{Y^{ - 1}} = I$$

$$\therefore$$ $$\left[ {\matrix{
   \alpha  & \beta  & \gamma   \cr 
   0 & \alpha  & \beta   \cr 
   0 & 0 & \alpha   \cr 

 } } \right]\left[ {\matrix{
   {{1 \over 5}} & {{{ - 2} \over 5}} & {{1 \over 5}}  \cr 
   0 & {{1 \over 5}} & {{{ - 2} \over 5}}  \cr 
   0 & 0 & {{1 \over 5}}  \cr 

 } } \right]\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$$\therefore$$ $$\left[ {\matrix{
   {{\alpha  \over 5}} & {{{\beta  - 2\alpha } \over 5}} & {{{\alpha  - 2\beta  + \gamma } \over 5}}  \cr 
   0 & {{\alpha  \over 5}} & {{{\beta  - 2\alpha } \over 5}}  \cr 
   0 & 0 & {{\alpha  \over 5}}  \cr 

 } } \right] = \left[ {\matrix{
   0 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$$\therefore$$ $$\alpha$$ = 5, $$\beta$$ = 10, $$\gamma$$ =15

$$\therefore$$ ($$\alpha$$ $$-$$ $$\beta$$ + $$\gamma$$)^{2} = 100

</details>

---

### Q209. (JEE MAIN 2022 · medium)

Let $$A = \left( {\matrix{
   2 & { - 2}  \cr 
   1 & { - 1}  \cr 

 } } \right)$$ and $$B = \left( {\matrix{
   { - 1} & 2  \cr 
   { - 1} & 2  \cr 

 } } \right)$$. Then the number of elements in the set {(n, m) : n, m $$\in$$ {1, 2, .........., 10} and nA^{n} + mB^{m} = I} is ____________.


**Answer:** 1

<details><summary>Solution</summary>

$${A^2} = \left[ {\matrix{
   2 & { - 2}  \cr 
   1 & { - 1}  \cr 

 } } \right]\left[ {\matrix{
   2 & { - 2}  \cr 
   1 & { - 1}  \cr 

 } } \right] = \left[ {\matrix{
   2 & { - 2}  \cr 
   1 & { - 1}  \cr 

 } } \right] = A$$

$$ \Rightarrow {A^K} = A,\,K \in I$$

$${B^2} = \left[ {\matrix{
   { - 1} & 2  \cr 
   { - 1} & 2  \cr 

 } } \right]\left[ {\matrix{
   { - 1} & 2  \cr 
   { - 1} & 2  \cr 

 } } \right] = \left[ {\matrix{
   { - 1} & 2  \cr 
   { - 1} & 2  \cr 

 } } \right] = B$$

So, $${B^K} = B,\,K \in I$$

$$n{A^n} + m{B^m} = nA + mB$$

$$ = \left[ {\matrix{
   {2n - 2n}  \cr 
   {n - n}  \cr 

 } } \right] + \left[ {\matrix{
   { - m} & {2m}  \cr 
   { - m} & {2m}  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   1 & 0  \cr 
   0 & 1  \cr 

 } } \right]$$

So, $$2n - m = 1,\, - n + m = 0,\,2m - n = 1$$

So, $$(m,n) = (1,1)$$

</details>

---

### Q210. (JEE MAIN 2022 · medium)

Let $$S = \left\{ {\left( {\matrix{
   { - 1} & a  \cr 
   0 & b  \cr 

 } } \right);a,b \in \{ 1,2,3,....100\} } \right\}$$ and let $${T_n} = \{ A \in S:{A^{n(n + 1)}} = I\} $$. Then the number of elements in $$\bigcap\limits_{n = 1}^{100} {{T_n}} $$ is ___________.


**Answer:** 100

<details><summary>Solution</summary>

$$
\begin{aligned}
&\mathrm{A}=\left[\begin{array}{cc}
-1 & \mathrm{a} \\\\
0 & \mathrm{~b}
\end{array}\right] \\\\
&\mathrm{A}^2=\left[\begin{array}{cc}
-1 & \mathrm{a} \\\\
0 & \mathrm{~b}
\end{array}\right]\left[\begin{array}{cc}
-1 & \mathrm{a} \\\\
0 & \mathrm{~b}
\end{array}\right] \\\\
&=\left[\begin{array}{cc}
1 & -\mathrm{a}+\mathrm{ab} \\\\
0 & \mathrm{~b}^2
\end{array}\right] \\\\
&\therefore \mathrm{T}_{\mathrm{n}}=\left\{\mathrm{A} \in \mathrm{S} ; \mathrm{A}^{\mathrm{n}(\mathrm{n}+1)}=\mathrm{I}\right\}
\end{aligned}
$$

$\therefore$ b must be equal to 1

$\therefore$ In this case $\mathrm{A}^2$ will become identity matrix and a can take any value from 1 to 100

$\therefore$ Total number of common element will be 100 .

</details>

---

### Q211. (JEE ADVANCED 2022 · hard)

If $M=\left(\begin{array}{rr}\frac{5}{2} & \frac{3}{2} \\ -\frac{3}{2} & -\frac{1}{2}\end{array}\right)$, then which of the 

following matrices is equal to $M^{2022} ?$

A. $\left(\begin{array}{rr}3034 & 3033 \\ -3033 & -3032\end{array}\right)$
B. $\left(\begin{array}{ll}3034 & -3033 \\ 3033 & -3032\end{array}\right)$
C. $\left(\begin{array}{rr}3033 & 3032 \\ -3032 & -3031\end{array}\right)$
D. $\left(\begin{array}{rr}3032 & 3031 \\ -3031 & -3030\end{array}\right)$

**Answer:** A

<details><summary>Solution</summary>

$$A=\left(\begin{array}{cc}\frac{5}{2} & \frac{3}{2} \\ -\frac{3}{2} & -\frac{1}{2}\end{array}\right)$$

$$A^{2}=\left(\begin{array}{cc}4 & 3 \\ -3 & -2\end{array}\right)$$

$$A^{3}=\left(\begin{array}{cc}\frac{11}{2} & \frac{9}{2} \\ -\frac{9}{2} & -\frac{7}{2}\end{array}\right)$$

$$A^{4}=\left(\begin{array}{cc}7 & 6 \\ -6 & -5\end{array}\right)$$

and so on

$A^n=\left(\begin{array}{cc}\frac{3 n}{2}+1 & \frac{3 n}{2} \\ -\frac{3 n}{2} & -\frac{3 n}{2}+1\end{array}\right)$

Now

$$
\begin{aligned}
A^{2022} & =\left(\begin{array}{ll}
\frac{3 \times 2022}{2}+1 & \frac{3 \times 2022}{2} \\
\frac{-3 \times 2022}{2} & \frac{-3 \times 2022}{2}+1
\end{array}\right) \\\\
& =\left(\begin{array}{cc}
3034 & 3033 \\
-3033 & -3032
\end{array}\right)
\end{aligned}
$$

$\therefore$ Option $(\mathrm{A})$ is correct

</details>

---

### Q212. (JEE ADVANCED 2022 · hard)

Let $$p, q, r$$ be nonzero real numbers that are, respectively, the $$10^{\text {th }}, 100^{\text {th }}$$ and $$1000^{\text {th }}$$ terms of a harmonic progression. Consider the system of linear equations

$$$
\begin{gathered}
x+y+z=1 \\
10 x+100 y+1000 z=0 \\
q r x+p r y+p q z=0
\end{gathered}
$$$

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}

  
    List-I
    List-II
  

  
    (I) If $$\frac{q}{r}=10$$, then the system of linear equations has
    (P) $$x=0, \quad y=\frac{10}{9}, z=-\frac{1}{9}$$ as a solution
  
  
    (II) If $$\frac{p}{r} \neq 100$$, then the system of linear equations has
    (Q) $$x=\frac{10}{9}, y=-\frac{1}{9}, z=0$$ as a solution
  
  
    (III) If $$\frac{p}{q} \neq 10$$, then the system of linear equations has
    (R) infinitely many solutions
  
  
    (IV) If $$\frac{p}{q}=10$$, then the system of linear equations has
    (S) no solution
  
  
    
    (T) at least one solution
  

The correct option is:

A. (I) $$\rightarrow$$ (T); (II) $$\rightarrow$$ (R); (III) $$\rightarrow$$ (S); (IV) $$\rightarrow$$ (T)
B. (I) $$\rightarrow$$ (Q); (II) $$\rightarrow$$ (S); (III) $$\rightarrow$$ (S); (IV) $$\rightarrow$$ (R)
C. (I) $$\rightarrow(\mathrm{Q})$$; (II) $$\rightarrow$$ (R); (III) $$\rightarrow(\mathrm{P})$$; (IV) $$\rightarrow$$ (R)
D. (I) $$\rightarrow$$ (T); (II) $$\rightarrow$$ (S); (III) $$\rightarrow$$ (P); (IV) $$\rightarrow$$ (T)

**Answer:** B

<details><summary>Solution</summary>

Given:

$$
\begin{gathered}
x+y+z=1 ..........(1)\\\\
10 x+100 y+1000 z=0 .........(2)\\\\
q r x+p r y+p q z=0 ............(3)
\end{gathered}
$$

Now equation (3) can be re-written as

$$
\frac{x}{p}=\frac{y}{q}=\frac{z}{r}=0 \quad \because\{p, q, r \neq 0\}
$$

Now given $p, q$ and $r$ are $10^{\text {th }}, 100^{\text {th }}$ and $1000^{\text {th }}$ term of an. H.P.,

So let $p=\frac{y}{a+9 d}, q=\frac{1}{a+99 d}, r=\frac{1}{a+999 d}$

Now from equation (3)

$$
(a+9 d) x+(a+99 d) y+(a+999 d) z=0
$$

Now from and (1), (2) and (3) we get

$$
\begin{aligned}
\Delta & =\left|\begin{array}{ccc}
1 & 1 & 1 \\
10 & 100 & 1000 \\
a+9 d & a+99 d & a+999 d
\end{array}\right|=0 \\\\
\Delta x & =\left|\begin{array}{ccc}
1 & 1 & 1 \\
0 & 100 & 1000 \\
0 & a+99 d & a+999 d
\end{array}\right|=900(d-a) \\\\
\Delta y & =\left|\begin{array}{ccc}
10 & 0 & 1000 \\
1+9 d & 0 & a+999 d
\end{array}\right|=990(a-d) \\\\
\Delta z & =\left|\begin{array}{ccc}
1 & 1 & 1 \\
1 & 1 & 1 \\
10 & 100 & 0 \\
a+9 d & a+99 d & 0
\end{array}\right|=90(d-a)
\end{aligned}
$$

(I) If $\frac{q}{r}=10 \Rightarrow a=d$

$$
\Delta=\Delta_x=\Delta_y=\Delta_z=0
$$

And equation (1) and equation (2) represents non-parallel plane equation (2) and equation (3) represents same plane 

$\Rightarrow$ Infinitely many solutions.

Now finding solution by taking $z=\lambda$ then

$$
 \begin{aligned}
& x+y  =1-\lambda \\\\
& x+10 y  =-100 \lambda \\\\
& x  =\frac{10}{9}+100 \lambda \\\\
& y  =\frac{-1}{9}-11 \lambda \\\\
& \Rightarrow (x, y, z)  \in\left(\frac{10}{9}+10 \lambda, \frac{-1}{9}-11 \lambda, \lambda\right)
\end{aligned}
$$

So $\mathrm{P}$ is not valid for any value of $\lambda \rightarrow \mathrm{Q}$

(II) $\frac{p}{r} \neq 100 \Rightarrow a \neq d$

$$
\Delta=0 \,\text{and}\, \Delta_{x^{\prime}} \Delta_{y^{\prime}} \Delta_z \neq 0
$$

So no solution.

$$
\text { II } \rightarrow \mathrm{S}
$$

(III) If
$$
\frac{p}{q} \neq 10 \Rightarrow a \neq d \text { then } \Delta_z \neq 0
$$

So no solution.

$$
\text { III } \rightarrow \mathrm{S}
$$

(IV) If
$$
\Rightarrow a=d \text { then } \Delta_z=0 \Rightarrow \Delta_x=\Delta_y=0
$$

So infinitely many solutions.

$$
\mathrm{IV} \rightarrow \mathrm{R}
$$

</details>

---

### Q213. (JEE ADVANCED 2022 · hard)

Let $\beta$ be a real number. Consider the matrix

$$
A=\left(\begin{array}{ccc}
\beta & 0 & 1 \\
2 & 1 & -2 \\
3 & 1 & -2
\end{array}\right)
$$

If $A^{7}-(\beta-1) A^{6}-\beta A^{5}$ is a singular matrix, then the value of $9 \beta$ is _________.


**Answer:** 3

<details><summary>Solution</summary>

$${A^7} - (\beta  - 1){A^6} - \beta {A^5}$$ is a singular matrix. So determinant of this matrix equal to zero.

$$\therefore$$ $$|{A^7} - (\beta  - 1){A^6} - \beta {A^5}| = 0$$

$$ \Rightarrow |{A^5}({A^2} - (\beta  - 1)A - \beta I)| = 0$$

$$ \Rightarrow |{A^5}||({A^2} - \beta A + A - \beta I)| = 0$$

$$ \Rightarrow |A{|^5}|A(A + I) - \beta (A + I)| = 0$$

$$ \Rightarrow |A{|^5}|(A - \beta I)(A + I)| = 0$$

$$ \Rightarrow |A{|^5}|A - \beta I||A + I| = 0$$

Now given,

$$A = \left[ {\matrix{
   \beta  & 0 & 1  \cr 
   2 & 1 & { - 2}  \cr 
   3 & 1 & { - 2}  \cr 

 } } \right]$$

$$\therefore$$ $$|A| = 2 - 3 =  - 1$$

$$|A + I| = \left| {\matrix{
   {\beta  + 1} & 0 & 1  \cr 
   2 & 2 & { - 2}  \cr 
   3 & 1 & { - 1}  \cr 

 } } \right|$$

$$ = (\beta  + 1)( - 2 + 2) + 1(2 - 6)$$

$$ =  - 4$$

$$\therefore$$ We get $$|A| \ne 0$$ and $$|A + I| \ne 0$$

$$\therefore$$ $$|A{|^5}|A - \beta I||A + I| = 0$$ is possible only when $$|A - \beta I| = 0$$

$$\therefore$$ $$|A - \beta I| = \left| {\matrix{
   0 & 0 & 1  \cr 
   2 & {1 - \beta } & { - 2}  \cr 
   3 & 1 & { - 2 - \beta }  \cr 

 } } \right|$$

$$ = 2 - 3 - 3\beta $$

$$\therefore$$ $$2 - 3 + 3\beta  = 0$$

$$ \Rightarrow 3\beta  = 1$$

$$ \Rightarrow 9\beta  = 3$$

</details>

---

### Q214. (JEE MAIN 2021 · medium)

Consider the system of linear equations

$$-$$x + y + 2z = 0

3x $$-$$ ay + 5z = 1

2x $$-$$ 2y $$-$$ az = 7

Let S_{1} be the set of all a$$\in$$R for which the system is inconsistent and S_{2} be the set of all a$$\in$$R for which the system has infinitely many solutions. If n(S_{1}) and n(S_{2}) denote the number of elements in S_{1} and S_{2} respectively, then

A. n(S_{1}) = 2, n(S_{2}) = 2
B. n(S_{1}) = 1, n(S_{2}) = 0
C. n(S_{1}) = 2, n(S_{2}) = 0
D. n(S_{1}) = 0, n(S_{2}) = 2

**Answer:** C

<details><summary>Solution</summary>

$$\Delta  = \left| {\matrix{
   { - 1} & 1 & 2  \cr 
   3 & { - a} & 5  \cr 
   2 & { - 2} & { - a}  \cr 

 } } \right|$$

$$ =  - 1({a^2} + 10) - 1( - 3a - 10) + 2( - 6 + 2a)$$

$$ =  - {a^2} - 10 + 3a + 10 - 12 + 4a$$

$$\Delta  =  - {a^2} + 7a - 12$$

$$\Delta  =  - [{a^2} - 7a + 12]$$

$$\Delta  =  - [(a - 3)(a - 4)]$$

$${\Delta _1} = \left| {\matrix{
   0 & 1 & 2  \cr 
   1 & { - a} & 5  \cr 
   7 & { - 2} & { - a}  \cr 

 } } \right|$$

$$ = a + 35 - 4 + 14a$$

= $$15a + 31$$

Now, $${\Delta _1} = 15a + 31$$

For inconsistent $$\Delta$$ = 0 $$\therefore$$ a = 3, a = 4 and for a = 3 and 4, $$\Delta$$_{1} $$\ne$$ 0

n(S_{1}) = 2

For infinite solution : $$\Delta$$ = 0 and $$\Delta$$_{1} = $$\Delta$$_{2} = $$\Delta$$_{3} = 0

Not possible

$$\therefore$$ n(S_{2}) = 0

</details>

---

### Q215. (JEE MAIN 2021 · hard)

If $$\alpha$$ + $$\beta$$ + $$\gamma$$ = 2$$\pi$$, then the system of equations 

x + (cos $$\gamma$$)y + (cos $$\beta$$)z = 0

(cos $$\gamma$$)x + y + (cos $$\alpha$$)z = 0

(cos $$\beta$$)x  + (cos $$\alpha$$)y + z = 0

has :

A. no solution
B. infinitely many solution
C. exactly two solutions
D. a unique solution

**Answer:** B

<details><summary>Solution</summary>

Given $$\alpha$$ + $$\beta$$ + $$\gamma$$ = 2$$\pi$$

$$\Delta  = \left| {\matrix{
   1 & {\cos \gamma } & {\cos \beta }  \cr 
   {\cos \gamma } & 1 & {\cos \alpha }  \cr 
   {\cos \beta } & {\cos \alpha } & 1  \cr 

 } } \right|$$

$$ = 1 - {\cos ^2}\alpha  - \cos \gamma (\cos \gamma  - \cos \alpha \cos \beta ) + \cos \beta (\cos \alpha \cos \gamma  - \cos \beta )$$

$$ = 1 - {\cos ^2}\alpha  - {\cos ^2}\beta  - {\cos ^2}\gamma  + 2\cos \alpha \cos \beta \cos \gamma $$

$$ = {\sin ^2}\alpha  - {\cos ^2}\beta  - \cos \gamma (\cos \gamma  - 2\cos \alpha \cos \beta )$$

$$ =  - \cos (\alpha  + \beta )\cos (\alpha  - \beta ) - \cos \gamma (\cos (2\pi  - (\alpha  - \beta )) - 2\cos \alpha \cos \beta )$$

$$ =  - \cos (2\pi  - \gamma )\cos (\alpha  - \beta ) - \cos \gamma (\cos (\alpha  + \beta ) - 2\cos \alpha \cos \beta )$$

$$ =  - \cos \gamma \cos (\alpha  - \beta ) + \cos \gamma (\cos \alpha \cos \beta  + \sin \alpha \sin \beta )$$

$$ =  - \cos \gamma \cos (\alpha  - \beta ) + \cos \gamma \cos (\alpha  - \beta )$$

$$ = 0$$

So, the system of equation has infinitely many solutions.

</details>

---

### Q216. (JEE MAIN 2021 · medium)

If the following system of linear equations

2x + y + z = 5

x $$-$$ y + z = 3

x + y + az = b

has no solution, then :

A. $$a =  - {1 \over 3},b \ne {7 \over 3}$$
B. $$a \ne {1 \over 3},b = {7 \over 3}$$
C. $$a \ne  - {1 \over 3},b = {7 \over 3}$$
D. $$a = {1 \over 3},b \ne {7 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

Here $$D = \left| {\matrix{
   2 & 1 & 1  \cr 
   1 & { - 1} & 1  \cr 
   1 & 1 & a  \cr 

 } } \right|\matrix{
   { = 2(a - 1) - 1(a - 1) + 1 + 1}  \cr 
   { = 1 - 3a}  \cr 

 } $$

$${D_3} = \left| {\matrix{
   2 & 1 & 5  \cr 
   1 & { - 1} & 3  \cr 
   1 & 1 & b  \cr 

 } } \right|\matrix{
   { = 2( - b - 3) - 1(b - 3) + 5(1 + 1)}  \cr 
   { = 7 - 3b}  \cr 

 } $$

for $$a = {1 \over 3},b \ne {7 \over 3}$$, system has no solutions.

</details>

---

### Q217. (JEE MAIN 2021 · medium)

If $${a_r} = \cos {{2r\pi } \over 9} + i\sin {{2r\pi } \over 9}$$, r = 1, 2, 3, ....., i = $$\sqrt { - 1} $$, then
 the determinant $$\left| {\matrix{
   {{a_1}} & {{a_2}} & {{a_3}}  \cr 
   {{a_4}} & {{a_5}} & {{a_6}}  \cr 
   {{a_7}} & {{a_8}} & {{a_9}}  \cr 

 } } \right|$$ is equal to :

A. a_{2}a_{6} $$-$$ a_{4}a_{8}
B. a_{9}
C. a_{1}a_{9} $$-$$ a_{3}a_{7}
D. a_{5}

**Answer:** C

<details><summary>Solution</summary>

$${a_r} = {e^{{{i2\pi r} \over 9}}}$$, r = 1, 2, 3, ......, a_{1}, a_{2}, a_{3}, ..... are in G.P.

$$\left| {\matrix{
   {{a_1}} & {{a_2}} & {{a_3}}  \cr 
   {{a_n}} & {{a_5}} & {{a_6}}  \cr 
   {{a_7}} & {{a_8}} & {{a_9}}  \cr 

 } } \right| = \left| {\matrix{
   {{a_1}} & {a_1^2} & {a_1^3}  \cr 
   {a_1^4} & {a_1^5} & {a_1^6}  \cr 
   {a_1^7} & {a_1^8} & {a_1^9}  \cr 

 } } \right| $$

$$= {a_1}\,.\,a_1^4\,.\,a_1^7\left| {\matrix{
   1 & {{a_1}} & {a_1^2}  \cr 
   1 & {{a_1}} & {a_1^2}  \cr 
   1 & {{a_1}} & {a_1^2}  \cr 

 } } \right| = 0$$

Now, $${a_1}{a_9} - {a_3}{a_7} = {a_1}^{10} - {a_1}^{10} = 0$$

</details>

---

### Q218. (JEE MAIN 2021 · easy)

Let $$A = \left( {\matrix{
   {[x + 1]} & {[x + 2]} & {[x + 3]}  \cr 
   {[x]} & {[x + 3]} & {[x + 3]}  \cr 
   {[x]} & {[x + 2]} & {[x + 4]}  \cr 

 } } \right)$$, where [t] denotes the greatest integer less than or equal to t. If det(A) = 192, then the set of values of x is the interval :

A. [68, 69)
B. [62, 63)
C. [65, 66)
D. [60, 61)

**Answer:** B

<details><summary>Solution</summary>

$$\left| {\matrix{
   {[x + 1]} & {[x + 2]} & {[x + 3]}  \cr 
   {[x]} & {[x + 3]} & {[x + 3]}  \cr 
   {[x]} & {[x + 2]} & {[x + 4]}  \cr 

 } } \right| = 192$$

R_{1} $$\to$$ R_{1} $$-$$ R_{3} & R_{2} $$\to$$ R_{2} $$-$$ R_{3}

$$\left[ {\matrix{
   1 & 0 & { - 1}  \cr 
   0 & 1 & { - 1}  \cr 
   {[x]} & {[x] + 2} & {[x] + 4}  \cr 

 } } \right] = 192$$

$$2[x] + 6 + [x] = 192 \Rightarrow [x] = 62$$

</details>

---

### Q219. (JEE MAIN 2021 · medium)

_{}Let A(a, 0), B(b, 2b + 1) and C(0, b), b $$\ne$$ 0, |b| $$\ne$$ 1, be points such that the area of triangle ABC is 1 sq. unit, then the sum of all possible values of a is :

A. $${{ - 2b} \over {b + 1}}$$
B. $${{2b} \over {b + 1}}$$
C. $${{2{b^2}} \over {b + 1}}$$
D. $${{ - 2{b^2}} \over {b + 1}}$$

**Answer:** D

<details><summary>Solution</summary>

$$\left| {{1 \over 2}\left| {\matrix{
   a & 0 & 1  \cr 
   b & {2b + 1} & 1  \cr 
   0 & b & 1  \cr 

 } } \right|} \right| = 1$$

$$ \Rightarrow \left| {\matrix{
   a & 0 & 1  \cr 
   b & {2b + 1} & 1  \cr 
   0 & b & 1  \cr 

 } } \right| =  \pm \,2$$

$$ \Rightarrow a(2b + 1 - b) - 0 + 1({b^2} - 0) =  \pm \,2$$

$$ \Rightarrow a = {{ \pm \,2 - {b^2}} \over {b + 1}}$$

$$\therefore$$ $$a = {{2 - {b^2}} \over {b + 1}}$$ and $$a = {{ - 2 - {b^2}} \over {b + 1}}$$

Sum of possible values of 'a' is 

$$ = {{ - 2{b^2}} \over {a + 1}}$$

</details>

---

### Q220. (JEE MAIN 2021 · medium)

Let [$$\lambda$$] be the greatest integer less than or equal to $$\lambda$$. The set of all values of $$\lambda$$ for which the system of linear equations 
x + y + z = 4, 
3x + 2y + 5z = 3, 
9x + 4y + (28 + [$$\lambda$$])z = [$$\lambda$$] has a solution is :

A. R
B. ($$-$$$$\infty$$, $$-$$9) $$\cup$$ ($$-$$9, $$\infty$$)
C. [$$-$$9, $$-$$8)
D. ($$-$$$$\infty$$, $$-$$9) $$\cup$$ [$$-$$8, $$\infty$$)

**Answer:** A

<details><summary>Solution</summary>

$$D = \left| {\matrix{
   1 & 1 & 1  \cr 
   3 & 2 & 5  \cr 
   9 & 4 & {28 + [\lambda ]}  \cr 

 } } \right| =  - 24 - [\lambda ] + 15 =  - [\lambda ] - 9$$

if $$[\lambda ] + 9 \ne 0$$ then unique solution

if $$[\lambda ] + 9 = 0$$ then D_{1} = D_{2} = D_{3} = 0

so infinite solutions

Hence, $$\lambda$$ can be any red number.

</details>

---

### Q221. (JEE MAIN 2021 · medium)

If the matrix $$A = \left( {\matrix{
   0 & 2  \cr 
   K & { - 1}  \cr 

 } } \right)$$ satisfies $$A({A^3} + 3I) = 2I$$, then the value of K is :

A. $${1 \over 2}$$
B. $$-$$$${1 \over 2}$$
C. $$-$$1
D. 1

**Answer:** A

<details><summary>Solution</summary>

Given matrix $$A = \left[ {\matrix{
   0 & 2  \cr 
   k & { - 1}  \cr 

 } } \right]$$

$${A^4} + 3IA = 2I$$

$$ \Rightarrow {A^4} = 2I - 3A$$

Also characteristic equation of A is $$|A - \lambda I|\, = 0$$

$$ \Rightarrow \left| {\matrix{
   {0 - \lambda } & 2  \cr 
   k & { - 1 - \lambda }  \cr 

 } } \right| = 0$$

$$ \Rightarrow \lambda  + {\lambda ^2} - 2k = 0$$

$$ \Rightarrow A + {A^2} = 2K.I$$

$$ \Rightarrow {A^2} = 2KI - A$$

$$ \Rightarrow {A^4} = 4{K^2}I + {A^2} - 4AK$$

Put $${A^2} = 2KI - A$$

and $${A^4} = 2I - 3A$$

$$2I - 3A = 4{K^2}I + 2KI - A - 4AK$$

$$ \Rightarrow I(2 - 2K - 4{K^2}) = A(2 - 4K)$$

$$ \Rightarrow  - 2I(2{K^2} + K - 1) = 2A(1 - 2K)$$

$$ \Rightarrow  - 2I(2K - 1)(K + 1) = 2A(1 - 2K)$$

$$ \Rightarrow (2K - 1)(2A) - 2I(2K - 1)(K + 1) = 0$$

$$ \Rightarrow (2K - 1)[2A - 2I(K + 1)] = 0$$

$$ \Rightarrow K = {1 \over 2}$$

</details>

---

### Q222. (JEE MAIN 2021 · medium)

Let $$A = \left( {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right)$$. Then A^{2025} $$-$$ A^{2020} is equal to :

A. A^{6} $$-$$ A
B. A^{5}
C. A^{5} $$-$$ A
D. A^{6}

**Answer:** A

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right] \Rightarrow {A^2} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   1 & 1 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right]$$

$${A^3} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   2 & 1 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right] \Rightarrow {A^4} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   3 & 1 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right]$$

$${A^n} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   {n - 1} & 1 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right]$$

$${A^{2025}} - {A^{2020}} = \left[ {\matrix{
   0 & 0 & 0  \cr 
   5 & 0 & 0  \cr 
   0 & 0 & 0  \cr 

 } } \right]$$

$${A^6} - A = \left[ {\matrix{
   0 & 0 & 0  \cr 
   5 & 0 & 0  \cr 
   0 & 0 & 0  \cr 

 } } \right]$$

</details>

---

### Q223. (JEE MAIN 2021 · medium)

Let $$\theta  \in \left( {0,{\pi  \over 2}} \right)$$. If the system of linear equations

$$(1 + {\cos ^2}\theta )x + {\sin ^2}\theta y + 4\sin 3\,\theta z = 0$$

$${\cos ^2}\theta x + (1 + {\sin ^2}\theta )y + 4\sin 3\,\theta z = 0$$

$${\cos ^2}\theta x + {\sin ^2}\theta y + (1 + 4\sin 3\,\theta )z = 0$$

has a non-trivial solution, then the value of $$\theta$$ is :

A. $${{4\pi } \over 9}$$
B. $${{7\pi } \over {18}}$$
C. $${\pi  \over {18}}$$
D. $${{5\pi } \over {18}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\left| {\matrix{
   {1 + {{\cos }^2}\theta } & {{{\sin }^2}\theta } & {4\sin 3\,\theta }  \cr 
   {{{\cos }^2}\theta } & {1 + {{\sin }^2}\theta } & {4\sin 3\,\theta }  \cr 
   {{{\cos }^2}\theta } & {{{\sin }^2}\theta } & {1 + 4\sin 3\,\theta }  \cr 

 } } \right| = 0$$

$${C_1} \to {C_1} + {C_2}$$

$$\left| {\matrix{
   2 & {{{\sin }^2}\theta } & {4\sin 3\,\theta }  \cr 
   2 & {1 + {{\sin }^2}\theta } & {4\sin 3\,\theta }  \cr 
   1 & {{{\sin }^2}\theta } & {1 + 4\sin 3\,\theta }  \cr 

 } } \right| = 0$$

$${R_1} \to {R_1} - {R_2},{R_2} \to {R_2} - {R_3}$$

$$\left| {\matrix{
   0 & { - 1} & 0  \cr 
   1 & 1 & { - 1}  \cr 
   1 & {{{\sin }^2}\theta } & {1 + 4\sin 3\,\theta }  \cr 

 } } \right| = 0$$

or $$4\sin 3\theta  =  - 2$$

$$\sin 3\theta  =  - {1 \over 2}$$

$$\theta  = {{7\pi } \over {18}}$$

</details>

---

### Q224. (JEE MAIN 2021 · medium)

If $$A = \left( {\matrix{
   {{1 \over {\sqrt 5 }}} & {{2 \over {\sqrt 5 }}}  \cr 
   {{{ - 2} \over {\sqrt 5 }}} & {{1 \over {\sqrt 5 }}}  \cr 

 } } \right)$$, $$B = \left( {\matrix{
   1 & 0  \cr 
   i & 1  \cr 

 } } \right)$$, $$i = \sqrt { - 1} $$, and Q = A^{T}BA, then the inverse of the matrix A Q^{2021} A^{T} is equal to :

A. $$\left( {\matrix{
   {{1 \over {\sqrt 5 }}} & { - 2021}  \cr 
   {2021} & {{1 \over {\sqrt 5 }}}  \cr 

 } } \right)$$
B. $$\left( {\matrix{
   1 & 0  \cr 
   { - 2021i} & 1  \cr 

 } } \right)$$
C. $$\left( {\matrix{
   1 & 0  \cr 
   {2021i} & 1  \cr 

 } } \right)$$
D. $$\left( {\matrix{
   1 & { - 2021i}  \cr 
   0 & 1  \cr 

 } } \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$A{A^T} = \left( {\matrix{
   {{1 \over {\sqrt 5 }}} & {{2 \over {\sqrt 5 }}}  \cr 
   {{{ - 2} \over {\sqrt 5 }}} & {{1 \over {\sqrt 5 }}}  \cr 

 } } \right)\left( {\matrix{
   {{1 \over {\sqrt 5 }}} & {{{ - 2} \over {\sqrt 5 }}}  \cr 
   {{2 \over {\sqrt 5 }}} & {{1 \over {\sqrt 5 }}}  \cr 

 } } \right)$$

$$A{A^T} = \left( {\matrix{
   1 & 0  \cr 
   0 & 1  \cr 

 } } \right) = I$$

$${Q^2} = {A^T}BA\,{A^T}BA = {A^T}BIBA$$

$$ \Rightarrow {Q^2} = {A^T}{B^2}A$$

$${Q^3} = {A^T}{B^2}A{A^T}BA \Rightarrow {Q^3} = {A^T}{B^3}A$$

Similarly : $${Q^{2021}} = {A^T}{B^{2021}}A$$

Now, $${B^2} = \left( {\matrix{
   1 & 0  \cr 
   i & 1  \cr 

 } } \right)\left( {\matrix{
   1 & 0  \cr 
   i & 1  \cr 

 } } \right) = \left( {\matrix{
   1 & 0  \cr 
   {2i} & 1  \cr 

 } } \right)$$

$${B^3} = \left( {\matrix{
   1 & 0  \cr 
   {2i} & 1  \cr 

 } } \right)\left( {\matrix{
   1 & 0  \cr 
   i & 1  \cr 

 } } \right) \Rightarrow {B^3} = \left( {\matrix{
   1 & 0  \cr 
   {3i} & 1  \cr 

 } } \right)$$

Similarly $${B^{2021}} = \left( {\matrix{
   1 & 0  \cr 
   {2021i} & 1  \cr 

 } } \right)$$

$$\therefore$$ $$A{Q^{2021}} = {A^T} = A{A^T}{B^{2021}}\,A{A^T} = I{B^{2021}}I$$

$$ \Rightarrow A{Q^{2021}}\,{A^T} = {B^{2021}} = \left( {\matrix{
   1 & 0  \cr 
   {2021i} & 1  \cr 

 } } \right)$$

$$\therefore$$ $${(A{Q^{2021}}\,{A^T})^{ - 1}} = {\left( {\matrix{
   1 & 0  \cr 
   {2021i} & 1  \cr 

 } } \right)^{ - 1}} = \left( {\matrix{
   1 & 0  \cr 
   { - 2021i} & 1  \cr 

 } } \right)$$

</details>

---

### Q225. (JEE MAIN 2021 · medium)

Let A and B be two 3 $$\times$$ 3 real matrices such that (A^{2} $$-$$ B^{2}) is invertible matrix. If A^{5} = B^{5} and A^{3}B^{2} = A^{2}B^{3}, then the value of the determinant of the matrix A^{3} + B^{3} is equal to :

A. 2
B. 4
C. 1
D. 0

**Answer:** D

<details><summary>Solution</summary>

C = A^{2} $$-$$ B^{2}; | C | $$\ne$$ 0

A^{2} = B^{5} and A^{3}B^{2} = A^{2}B^{2}

Now, A^{5} $$-$$ A^{3}B^{2} = B^{5} $$-$$ A^{2}B^{3}

$$\Rightarrow$$ A^{3} (A^{2} $$-$$ B^{2}) + B^{3} (A^{2} $$-$$ B^{2}) = 0

$$\Rightarrow$$ (A^{3} + B^{3}(A^{2} $$-$$ B^{2}) = 0

$$ \Rightarrow $$ A^{3} + B^{3} = 0 $$\left( \because{\left| {{A^2} - {B^2} \ne 0} \right|} \right)$$

</details>

---

### Q226. (JEE MAIN 2021 · medium)

Let $$A = \left[ {\matrix{
   1 & 2  \cr 
   { - 1} & 4  \cr 

 } } \right]$$. If A^{$$-$$1} = $$\alpha$$I + $$\beta$$A, $$\alpha$$, $$\beta$$ $$\in$$ R, I is a 2 $$\times$$ 2 identity matrix then 4($$\alpha$$ $$-$$ $$\beta$$) is equal to :

A. 5
B. $${8 \over 3}$$
C. 2
D. 4

**Answer:** D

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   1 & 2  \cr 
   { - 1} & 4  \cr 

 } } \right],|A| = 6$$

$${A^{ - 1}} = {{adjA} \over {|A|}} = {1 \over 6}\left[ {\matrix{
   4 & { - 2}  \cr 
   1 & 1  \cr 

 } } \right] = \left[ {\matrix{
   {{2 \over 3}} & { - {1 \over 3}}  \cr 
   {{1 \over 6}} & {{1 \over 6}}  \cr 

 } } \right]$$

$$\left[ {\matrix{
   {{2 \over 3}} & { - {1 \over 3}}  \cr 
   {{1 \over 6}} & {{1 \over 6}}  \cr 

 } } \right] = \left[ {\matrix{
   \alpha  & 0  \cr 
   0 & \alpha   \cr 

 } } \right] + \left[ {\matrix{
   \beta  & {2\beta }  \cr 
   { - \beta } & {4\beta }  \cr 

 } } \right]$$

$$\left. \matrix{
  \alpha  + \beta  = {2 \over 3} \hfill \cr 
  \beta  =  - {1 \over 6} \hfill \cr}  \right\} \Rightarrow \alpha  = {2 \over 3} + {1 \over 6} = {5 \over 6}$$

$$ \therefore $$ $$4(\alpha  - \beta ) = 4(1) = 4$$

</details>

---

### Q227. (JEE MAIN 2021 · medium)

The number of distinct real roots 

of $$\left| {\matrix{
   {\sin x} & {\cos x} & {\cos x}  \cr 
   {\cos x} & {\sin x} & {\cos x}  \cr 
   {\cos x} & {\cos x} & {\sin x}  \cr 

 } } \right| = 0$$ in the interval $$ - {\pi  \over 4} \le x \le {\pi  \over 4}$$ is :

A. 4
B. 1
C. 2
D. 3

**Answer:** B

<details><summary>Solution</summary>

$$\left| {\matrix{
   {\sin x} & {\cos x} & {\cos x}  \cr 
   {\cos x} & {\sin x} & {\cos x}  \cr 
   {\cos x} & {\cos x} & {\sin x}  \cr 

 } } \right| = 0, - {\pi  \over 4} \le x \le {\pi  \over 4}$$

Apply : $${R_1} \to {R_1} - {R_2}$$ & $${R_2} \to {R_2} - {R_3}$$

$$ \Rightarrow $$ $$\left| {\matrix{
   {\sin x - \cos x} & {\cos x - \sin x} & 0  \cr 
   0 & {\sin x - \cos x} & {\cos x - \sin x}  \cr 
   {\cos x} & {\cos x} & {\sin x}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ $${(\sin x - \cos x)^2}\left| {\matrix{
   1 & { - 1} & 0  \cr 
   0 & 1 & { - 1}  \cr 
   {\cos x} & {\cos x} & {\sin x}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ $${(\sin x - \cos x)^2}(\sin x + 2\cos x) = 0$$

$$\therefore$$ $$x = {\pi  \over 4}$$

</details>

---

### Q228. (JEE MAIN 2021 · easy)

If $$P = \left[ {\matrix{
   1 & 0  \cr 
   {{1 \over 2}} & 1  \cr 

 } } \right]$$, then P^{50} is :

A. $$\left[ {\matrix{
   1 & 0  \cr 
   {25} & 1  \cr 

 } } \right]$$
B. $$\left[ {\matrix{
   1 & {50}  \cr 
   0 & 1  \cr 

 } } \right]$$
C. $$\left[ {\matrix{
   1 & {25}  \cr 
   0 & 1  \cr 

 } } \right]$$
D. $$\left[ {\matrix{
   1 & 0  \cr 
   {50} & 1  \cr 

 } } \right]$$

**Answer:** A

<details><summary>Solution</summary>

$$P = \left[ {\matrix{
   1 & 0  \cr 
   {{1 \over 2}} & 1  \cr 

 } } \right]$$

$${P^2} = \left[ {\matrix{
   1 & 0  \cr 
   {{1 \over 2}} & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 0  \cr 
   {{1 \over 2}} & 1  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0  \cr 
   1 & 1  \cr 

 } } \right]$$

$${P^3} = \left[ {\matrix{
   1 & 0  \cr 
   1 & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 0  \cr 
   {{1 \over 2}} & 1  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0  \cr 
   {{3 \over 2}} & 1  \cr 

 } } \right]$$

$${P^4} = \left[ {\matrix{
   1 & 0  \cr 
   1 & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 0  \cr 
   1 & 1  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0  \cr 
   2 & 1  \cr 

 } } \right]$$

$$ \vdots $$

$$\therefore$$ $${P^{50}} = \left[ {\matrix{
   1 & 0  \cr 
   {25} & 1  \cr 

 } } \right]$$

</details>

---

### Q229. (JEE MAIN 2021 · medium)

The values of a and b, for which the system of equations 

2x + 3y + 6z = 8

x + 2y + az = 5

3x + 5y + 9z = b

has no solution, are :

A. a = 3, b $$\ne$$ 13
B. a $$\ne$$ 3, b $$\ne$$ 13
C. a $$\ne$$ 3, b = 3
D. a = 3, b = 13

**Answer:** A

<details><summary>Solution</summary>

$$D = \left| {\matrix{
   2 & 3 & 6  \cr 
   1 & 2 & a  \cr 
   3 & 5 & 9  \cr 

 } } \right| = 3 - a$$

$$D = \left| {\matrix{
   2 & 3 & 8  \cr 
   1 & 2 & 5  \cr 
   3 & 5 & b  \cr 

 } } \right| = b - 13$$

If a = 3, b $$\ne$$ 13, no solution.

</details>

---

### Q230. (JEE MAIN 2021 · medium)

The values of $$\lambda$$ and $$\mu$$ such that the system of equations $$x + y + z = 6$$, $$3x + 5y + 5z = 26$$, $$x + 2y + \lambda z = \mu $$ has no solution, are :

A. $$\lambda$$ = 3, $$\mu$$ = 5
B. $$\lambda$$ = 3, $$\mu$$ $$\ne$$ 10
C. $$\lambda$$ $$\ne$$ 2, $$\mu$$ = 10
D. $$\lambda$$ = 2, $$\mu$$ $$\ne$$ 10

**Answer:** D

<details><summary>Solution</summary>

$$x + y + z = 6$$ ..... (i)

$$3x + 5y + 5z = 26$$ .... (ii)

$$x + 2y + \lambda z = \mu $$ ..... (iii)

$$5 \times (i) - (ii) \Rightarrow 2x = 4 \Rightarrow x = 2$$

$$\therefore$$ from (i) and (iii)

$$y + z = 4$$ ..... (iv)

$$2y + \lambda z = \mu  - 2$$ .....(v)

$$(v) - 2 \times (iv)$$

$$ \Rightarrow (\lambda  - 2)z = \mu  - 10$$

$$ \Rightarrow z = {{\mu  - 10} \over {\lambda  - 2}}$$ & $$y = 4 - {{\mu  - 10} \over {\lambda  - 2}}$$

$$\therefore$$ For no solution $$\lambda$$ = 2 and $$\mu$$ $$\ne$$ 10.

</details>

---

### Q231. (JEE MAIN 2021 · medium)

Let A = [a_{ij}] be a real matrix of order 3 $$\times$$ 3, such that a_{i1} + a_{i2} + a_{i3} = 1, for i = 1, 2, 3. Then, the sum of all the entries of the matrix A^{3} is equal to :

A. 2
B. 1
C. 3
D. 9

**Answer:** C

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   {{a_{11}}} & {{a_{12}}} & {{a_{13}}}  \cr 
   {{a_{21}}} & {{a_{22}}} & {{a_{23}}}  \cr 
   {{a_{31}}} & {{a_{32}}} & {{a_{33}}}  \cr 

 } } \right]$$

Let $$x = \left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right]$$

$$AX = \left[ {\matrix{
   {{a_{11}} + {a_{12}} + {a_{13}}}  \cr 
   {{a_{21}} + {a_{22}} + {a_{23}}}  \cr 
   {{a_{31}} + {a_{32}} + {a_{33}}}  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right]$$

$$\Rightarrow$$ AX = X

Replace X by AX

A^{2}X = AX = X

Replace X by AX

A^{3}X = AX = X

Let $${A^3} = \left[ {\matrix{
   {{x_1}} & {{x_2}} & {{x_3}}  \cr 
   {{y_1}} & {{y_2}} & {{y_3}}  \cr 
   {{z_1}} & {{z_2}} & {{z_3}}  \cr 

 } } \right]$$

$${A^3}\left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   {{x_1}} & {{x_2}} & {{x_3}}  \cr 
   {{y_1}} & {{y_2}} & {{y_3}}  \cr 
   {{z_1}} & {{z_2}} & {{z_3}}  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right]$$

Sum of all the element = 3

</details>

---

### Q232. (JEE MAIN 2021 · medium)

The value of k $$\in$$R, for which the following system of linear equations

3x $$-$$ y + 4z = 3,

x + 2y $$-$$ 3z = $$-$$2

6x + 5y + kz = $$-$$3,

has infinitely many solutions, is :

A. 3
B. $$-$$5
C. 5
D. $$-$$3

**Answer:** B

<details><summary>Solution</summary>

$$\left| {\matrix{
   3 & { - 1} & 4  \cr 
   1 & 2 & { - 3}  \cr 
   6 & 5 & k  \cr 

 } } \right| = 0$$

$$\Rightarrow$$ 3(2k + 15) + K + 18 $$-$$ 28 = 0

$$\Rightarrow$$ 7k + 35 = 0 

$$\Rightarrow$$ k = $$-$$ 5

</details>

---

### Q233. (JEE MAIN 2021 · medium)

Let $$A = \left[ {\matrix{
   2 & 3  \cr 
   a & 0  \cr 

 } } \right]$$, a$$\in$$R be written as P + Q where P is a symmetric matrix and Q is skew symmetric matrix. If det(Q) = 9, then the modulus of the sum of all possible values of determinant of P is equal to :

A. 36
B. 24
C. 45
D. 18

**Answer:** A

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   2 & 3  \cr 
   a & 0  \cr 

 } } \right]$$, $${A^T} = \left[ {\matrix{
   2 & a  \cr 
   3 & 0  \cr 

 } } \right]$$

$$A = {{A + {A^T}} \over 2} + {{A - {A^T}} \over 2}$$

Let $$P = {{A + {A^T}} \over 2}$$ and $$Q = {{A - {A^T}} \over 2}$$

$$Q = \left( {\matrix{
   0 & {{{3 - a} \over 2}}  \cr 
   {{{a - 3} \over 2}} & 0  \cr 

 } } \right)$$

Det (Q) = 9

$$0 - \left( {{{3 - a} \over 2}} \right)\left( {{{a - 3} \over 2}} \right) = 9$$

$$ \Rightarrow {\left( {{{a - 3} \over 2}} \right)^2} = 9 \Rightarrow {(a - 3)^2} = 36$$

$$a - 3 =  \pm \,6 \Rightarrow a = 9, - 3$$

$$P = \left[ {\matrix{
   2 & {{{a + 3} \over 2}}  \cr 
   {{{a + 3} \over 2}} & 0  \cr 

 } } \right]$$

$$P = \left[ {\matrix{
   2 & 6  \cr 
   6 & 0  \cr 

 } } \right]$$ or $$\left[ {\matrix{
   2 & 0  \cr 
   0 & 0  \cr 

 } } \right]$$

 | P | = - 36 or 0

$$\therefore$$ | $$-$$36 + 0 | = 36

</details>

---

### Q234. (JEE MAIN 2021 · medium)

Let the system of linear equations 

4x + $$\lambda$$y + 2z = 0

2x $$-$$ y + z = 0

$$\mu$$x + 2y + 3z = 0, $$\lambda$$, $$\mu$$$$\in$$R.

has a non-trivial solution. Then which of the following is true?

A. $$\mu$$ = 6, $$\lambda$$$$\in$$R
B. $$\lambda$$ = 3, $$\mu$$$$\in$$R
C. $$\mu$$ = $$-$$6, $$\lambda$$$$\in$$R
D. $$\lambda$$ = 2, $$\mu$$$$\in$$R

**Answer:** A

<details><summary>Solution</summary>

Given, system of linear equations

4x + $$\lambda$$y + 2z = 0

2x $$-$$ y + z = 0

$$\mu$$x + 2y + 3z = 0

For non-trivial solution, $$\Delta$$ = 0

$$\left| {\matrix{
   4 & \lambda  & 2  \cr 
   2 & { - 1} & 1  \cr 
   \mu  & 2 & 3  \cr 

 } } \right| = 0$$

$$ \Rightarrow 4( - 3 - 2) - \lambda (6 - \mu ) + 2(4 + \mu ) = 0$$

$$ \Rightarrow  - \lambda (6 - \mu ) - 2(6 - \mu ) = 0$$

$$ \Rightarrow (6 - \mu )(\lambda  + 2) = 0$$

$$ \Rightarrow \lambda  =  - 2$$ and $$\mu  \in R$$ or $$\mu$$ = 6 and $$\lambda  \in R$$.

</details>

---

### Q235. (JEE MAIN 2021 · medium)

The solutions of the equation $$\left| {\matrix{
   {1 + {{\sin }^2}x} & {{{\sin }^2}x} & {{{\sin }^2}x}  \cr 
   {{{\cos }^2}x} & {1 + {{\cos }^2}x} & {{{\cos }^2}x}  \cr 
   {4\sin 2x} & {4\sin 2x} & {1 + 4\sin 2x}  \cr 

 } } \right| = 0,(0 < x < \pi )$$, are

A. $${\pi  \over {12}},{\pi  \over 6}$$
B. $${\pi  \over 6},{{5\pi } \over 6}$$
C. $${{5\pi } \over {12}},{{7\pi } \over {12}}$$
D. $${{7\pi } \over {12}},{{11\pi } \over {12}}$$

**Answer:** D

<details><summary>Solution</summary>

By using C_{1} $$ \to $$ C_{1} $$-$$ C_{2} and C_{3} $$ \to $$ C_{3} $$-$$ C_{2} we get

$$\left| {\matrix{
   1 & {{{\sin }^2}x} & 0  \cr 
   { - 1} & {1 + {{\cos }^2}x} & { - 1}  \cr 
   0 & {4\sin 2x} & 1  \cr 

 } } \right| = 0$$

Expanding by R_{1} we get

$$1(1 + {\cos ^2}x + 4\sin 2x) - {\sin ^2}x( - 1) = 0$$

$$ \Rightarrow 2 + 4\sin 2x = 0$$

$$ \Rightarrow \sin 2x = {{ - 1} \over 2}$$

$$ \Rightarrow 2x = n\pi  + {( - 1)^n}\left( {{{ - \pi } \over 6}} \right),n \in Z$$

$$ \therefore $$ $$2x = {{7\pi } \over 6},{{11\pi } \over 6} $$

$$\Rightarrow x = {{7\pi } \over {12}},{{11\pi } \over 2}$$

</details>

---

### Q236. (JEE MAIN 2021 · medium)

Let $$\alpha$$, $$\beta$$, $$\gamma$$ be the real roots of the equation, x^{3} + ax^{2} + bx + c = 0, (a, b, c $$\in$$ R and a, b $$\ne$$ 0). If the system of equations (in u, v, w) given by $$\alpha$$u + $$\beta$$v + $$\gamma$$w = 0, $$\beta$$u + $$\gamma$$v + $$\alpha$$w = 0; $$\gamma$$u + $$\alpha$$v + $$\beta$$w = 0 has non-trivial solution, then the value of $${{{a^2}} \over b}$$ is

A. 5
B. 3
C. 1
D. 0

**Answer:** B

<details><summary>Solution</summary>

x^{3} + ax^{2} + bx + c = 0 

Roots are $$\alpha$$, $$\beta$$, $$\gamma$$.

For non-trivial solutions,

$$\left| {\matrix{
   \alpha  & \beta  & \gamma   \cr 
   \beta  & \gamma  & \alpha   \cr 
   \gamma  & \alpha  & \beta   \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ $${\alpha ^3} + {\beta ^3} + {\gamma ^3} - 3\alpha \beta \gamma  = 0$$

$$ \Rightarrow $$ $$(\alpha  + \beta  + \gamma )\left[ {{{\left( {\alpha  + \beta  + \alpha } \right)}^2} - 3\left( {\sum {\alpha \beta } } \right)} \right] = 0$$

$$ \Rightarrow $$ $$( - a)[{a^2} - 3b] = 0$$

$$ \Rightarrow $$ $${a^2} = 3b$$ ($$ \because $$ a $$ \ne $$ 0)

$$ \Rightarrow {{{a^2}} \over b} = 3$$

</details>

---

### Q237. (JEE MAIN 2021 · easy)

Let $$A + 2B = \left[ {\matrix{
   1 & 2 & 0  \cr 
   6 & { - 3} & 3  \cr 
   { - 5} & 3 & 1  \cr 

 } } \right]$$ and $$2A - B = \left[ {\matrix{
   2 & { - 1} & 5  \cr 
   2 & { - 1} & 6  \cr 
   0 & 1 & 2  \cr 

 } } \right]$$. If Tr(A) denotes the sum of all diagonal elements of the matrix A, then Tr(A) $$-$$ Tr(B) has value equal to

A. 1
B. 2
C. 0
D. 3

**Answer:** B

<details><summary>Solution</summary>

$$A = {1 \over 5}((A + 2B) + 2(2A - B))$$

$$ = {1 \over 5}\left( {\left[ {\matrix{
   1 & 2 & 0  \cr 
   6 & { - 3} & 3  \cr 
   { - 5} & 3 & 1  \cr 

 } } \right] + \left[ {\matrix{
   4 & { - 2} & {10}  \cr 
   4 & { - 2} & {12}  \cr 
   0 & 2 & 4  \cr 

 } } \right]} \right)$$

$$ = {1 \over 5}\left[ {\matrix{
   5 & 0 & {10}  \cr 
   {10} & { - 5} & {15}  \cr 
   { - 5} & 5 & 5  \cr 

 } } \right] \Rightarrow tr(A) = 1$$

Similarly,

$$B = {1 \over 5}(2(A + 2B) - (2A - B))$$

$$ = {1 \over 5}\left( {\left[ {\matrix{
   2 & 4 & 0  \cr 
   {12} & { - 6} & 6  \cr 
   { - 10} & 6 & 2  \cr 

 } } \right] - \left[ {\matrix{
   2 & { - 1} & 5  \cr 
   2 & { - 1} & 6  \cr 
   0 & 1 & 2  \cr 

 } } \right]} \right)$$

$$ = {1 \over 5}\left[ {\matrix{
   0 & 6 & { - 5}  \cr 
   {10} & { - 5} & 0  \cr 
   { - 10} & 5 & 0  \cr 

 } } \right] \Rightarrow tr(B) =  - 1$$

$$Tr(A) - Tr(B) = 1 - ( - 1) = 2$$

</details>

---

### Q238. (JEE MAIN 2021 · medium)

If x, y, z are in arithmetic progression with common difference d, x $$\ne$$ 3d, and the determinant of the matrix $$\left[ {\matrix{
   3 & {4\sqrt 2 } & x  \cr 
   4 & {5\sqrt 2 } & y  \cr 
   5 & k & z  \cr 

 } } \right]$$ is zero, then the value of k^{2} is :

A. 72
B. 12
C. 36
D. 6

**Answer:** A

<details><summary>Solution</summary>

$$\left| {\matrix{
   3 & {4\sqrt 2 } & x  \cr 
   4 & {5\sqrt 2 } & y  \cr 
   5 & k & z  \cr 

 } } \right| = 0$$

$${R_1} \to {R_1} + {R_3} - 2{R_2}$$

$$ \Rightarrow $$ $$\left| {\matrix{
   0 & {4\sqrt 2  - k - 10\sqrt 2 } & 0  \cr 
   4 & {5\sqrt 2 } & y  \cr 
   5 & k & z  \cr 

 } } \right| = 0$$ { $$ \because $$ 2y = x + z}

$$ \Rightarrow (k - 6\sqrt 2 )(4z - 5y) = 0$$

$$ \Rightarrow $$ k = $$6\sqrt 2 $$ or 4z = 5y (Not possible $$ \because $$ x, y, z in A.P.)

So, k^{2} = 72

$$ \therefore $$ Option (A)

</details>

---

### Q239. (JEE MAIN 2021 · medium)

The system of equations kx + y + z = 1, x + ky + z = k and x + y + zk = k^{2} has no solution if k is equal to :

A. 0
B. $$-$$1
C. $$-$$2
D. 1

**Answer:** C

<details><summary>Solution</summary>

$$D = \left| {\matrix{
   k & 1 & 1  \cr 
   1 & k & 1  \cr 
   1 & 1 & k  \cr 

 } } \right| = 0$$

$$ \Rightarrow k({k^2} - 1) - (k - 1) + (1 - k) = 0$$

$$ \Rightarrow (k - 1)({k^2} + k - 1 - 1) = 0$$

$$ \Rightarrow (k - 1)({k^2} + k - 2) = 0$$

$$ \Rightarrow (k - 1)(k - 1)(k + 2) = 0$$

$$ \Rightarrow k = 1,k = -2$$

for k = 1 equation identical so k = $$-$$2 for no solution.

</details>

---

### Q240. (JEE MAIN 2021 · medium)

If $$A = \left( {\matrix{
   0 & {\sin \alpha }  \cr 
   {\sin \alpha } & 0  \cr 

 } } \right)$$ and $$\det \left( {{A^2} - {1 \over 2}I} \right) = 0$$, then a possible value of $$\alpha$$ is :

A. $${\pi  \over 4}$$
B. $${\pi  \over 6}$$
C. $${\pi  \over 2}$$
D. $${\pi  \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

$${A^2} = \left[ {\matrix{
   0 & {\sin \alpha }  \cr 
   {\sin \alpha } & 0  \cr 

 } } \right]\left[ {\matrix{
   0 & {\sin \alpha }  \cr 
   {\sin \alpha } & 0  \cr 

 } } \right] = \left[ {\matrix{
   {{{\sin }^2}\alpha } & 0  \cr 
   0 & {{{\sin }^2}\alpha }  \cr 

 } } \right]$$

$${A^2} - {1 \over 2}I = \left[ {\matrix{
   {{{\sin }^2}\alpha } & 0  \cr 
   0 & {{{\sin }^2}\alpha }  \cr 

 } } \right] - \left[ {\matrix{
   {{1 \over 2}} & 0  \cr 
   0 & {{1 \over 2}}  \cr 

 } } \right] = \left[ {\matrix{
   {{{\sin }^2}\alpha  - {1 \over 2}} & 0  \cr 
   0 & {{{\sin }^2}\alpha  - {1 \over 2}}  \cr 

 } } \right]$$

Given, $$\left| {{A^2} - {1 \over 2}I} \right| = 0$$

$$ \Rightarrow \left| {\matrix{
   {{{\sin }^2}\alpha  - {1 \over 2}} & 0  \cr 
   0 & {{{\sin }^2}\alpha  - {1 \over 2}}  \cr 

 } } \right| = 0$$

$$ \Rightarrow {\left( {{{\sin }^2}\alpha  - {1 \over 2}} \right)^2} = 0 $$

$$\Rightarrow {\sin ^2}\alpha  = {1 \over 2} \Rightarrow \sin \alpha  = {1 \over {\sqrt 2 }}, - {1 \over {\sqrt 2 }}$$

$$ \therefore $$ $$\alpha  = {\pi  \over 4}$$

</details>

---

### Q241. (JEE MAIN 2021 · medium)

Let $$A = \left[ {\matrix{
   i & { - i}  \cr 
   { - i} & i  \cr 

 } } \right],i = \sqrt { - 1} $$. Then, the system of linear equations $${A^8}\left[ {\matrix{
   x  \cr 
   y  \cr 

 } } \right] = \left[ {\matrix{
   8  \cr 
   {64}  \cr 

 } } \right]$$ has :

A. Exactly two solutions
B. Infinitely many solutions
C. A unique solution
D. No solution

**Answer:** D

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   i & { - i}  \cr 
   { - i} & i  \cr 

 } } \right]$$

$${A^2} = \left[ {\matrix{
   i & { - i}  \cr 
   { - i} & i  \cr 

 } } \right]\left[ {\matrix{
   i & { - i}  \cr 
   { - i} & i  \cr 

 } } \right] = \left[ {\matrix{
   { - 2} & 2  \cr 
   2 & { - 2}  \cr 

 } } \right] = 2\left[ {\matrix{
   { - 1} & 1  \cr 
   1 & { - 1}  \cr 

 } } \right]$$

$${A^4} = 4\left[ {\matrix{
   { - 1} & 1  \cr 
   1 & { - 1}  \cr 

 } } \right]\left[ {\matrix{
   { - 1} & 1  \cr 
   1 & { - 1}  \cr 

 } } \right] = 4\left[ {\matrix{
   2 & { - 2}  \cr 
   { - 2} & 2  \cr 

 } } \right] = 8\left[ {\matrix{
   1 & { - 1}  \cr 
   { - 1} & 1  \cr 

 } } \right]$$

$${A^8} = 64\left[ {\matrix{
   1 & { - 1}  \cr 
   { - 1} & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & { - 1}  \cr 
   { - 1} & 1  \cr 

 } } \right] = 64\left[ {\matrix{
   2 & { - 2}  \cr 
   { - 2} & 2  \cr 

 } } \right] = 128\left[ {\matrix{
   1 & { - 1}  \cr 
   { - 1} & 1  \cr 

 } } \right]$$

$$128\left[ {\matrix{
   1 & { - 1}  \cr 
   { - 1} & 1  \cr 

 } } \right]\left[ {\matrix{
   x  \cr 
   y  \cr 

 } } \right] = \left[ {\matrix{
   8  \cr 
   {64}  \cr 

 } } \right]$$

$$128\left[ {\matrix{
   {x - y}  \cr 
   { - x + y}  \cr 

 } } \right] = \left[ {\matrix{
   8  \cr 
   {64}  \cr 

 } } \right] $$

$$\Rightarrow 128(x - y) = 8$$

$$ \Rightarrow x - y = {1 \over {16}}$$ .... (1)

and $$128( - x + y) = 64 \Rightarrow x - y = {{ - 1} \over 2}$$ .... (2)

$$ \Rightarrow $$ No solution (from eq. (1) & (2))

</details>

---

### Q242. (JEE MAIN 2021 · medium)

Consider the following system of equations :

x + 2y $$-$$ 3z = a

2x + 6y $$-$$ 11z = b

x $$-$$ 2y + 7z = c,

where a, b and c are real constants. Then the system of equations :

A. has no solution for all a, b and c
B. has a unique solution when 5a = 2b + c
C. has infinite number of solutions when 5a = 2b + c
D. has a unique solution for all a, b and c

**Answer:** C

<details><summary>Solution</summary>

$$D = \left| {\matrix{
   1 & 2 & { - 3}  \cr 
   2 & 6 & { - 11}  \cr 
   1 & { - 2} & 7  \cr 

 } } \right|$$

= 20 $$-$$ 2(25) $$-$$3($$-$$10)

= 20 $$-$$ 50 + 30 = 0

$${D_1} = \left| {\matrix{
   a & 2 & { - 3}  \cr 
   b & 6 & { - 11}  \cr 
   c & { - 2} & 7  \cr 

 } } \right|$$

= 20a $$-$$ 2(7b + 11c) $$-$$3($$-$$2b $$-$$ 6c)

= 20a $$-$$ 14b $$-$$ 22c + 6b +18c

= 20a $$-$$ 8b $$-$$ 4c

= 4(5a $$-$$ 2b $$-$$ c)

$${D_2} = \left| {\matrix{
   1 & a & { - 3}  \cr 
   2 & b & { - 11}  \cr 
   1 & c & 7  \cr 

 } } \right|$$

= 7b + 11c $$-$$ a(25) $$-$$3(2c $$-$$ b)

= 7b + 11c $$-$$ 25a $$-$$ 6c + 3b

= $$-$$25a + 10b + 5c

= $$-$$5(5a $$-$$ 2b $$-$$ c)

$${D_3} = \left| {\matrix{
   1 & 2 & a  \cr 
   2 & 6 & b  \cr 
   1 & { - 2} & c  \cr 

 } } \right|$$

= 6c + 2b $$-$$ 2(2c $$-$$ b) $$-$$ 10a

= $$-$$10a + 4b + 2c

= $$-$$2(5a $$-$$ 2b $$-$$ c)

for infinite solution 

$$D = {D_1} = {D_2} = {D_3} = 0$$

$$ \Rightarrow $$ 5a = 2b + c

</details>

---

### Q243. (JEE MAIN 2021 · easy)

Let A be a symmetric matrix of order 2 with integer entries. If the sum of the diagonal elements of A^{2} is 1, then the possible number of such matrices is :

A. 6
B. 4
C. 1
D. 12

**Answer:** B

<details><summary>Solution</summary>

Let $$A = \left[ {\matrix{
   a & b  \cr 
   b & c  \cr 

 } } \right]$$

$${A^2} = \left[ {\matrix{
   a & b  \cr 
   b & c  \cr 

 } } \right]\left[ {\matrix{
   a & b  \cr 
   b & c  \cr 

 } } \right] = \left[ {\matrix{
   {{a^2} + {b^2}} & {ab + bc}  \cr 
   {ab + bc} & {{c^2} + {b^2}}  \cr 

 } } \right]$$

$$ = {a^2} + 2{b^2} + {c^2} = 1$$

$$a = 1,b = 0,c = 0$$

$$a = 0,b = 0,c = 1$$

$$a =  - 1,b = 0,c = 0$$

$$c =  - 1,b = 0,a = 0$$

</details>

---

### Q244. (JEE MAIN 2021 · easy)

The value of $$\left| {\matrix{
   {(a + 1)(a + 2)} & {a + 2} & 1  \cr 
   {(a + 2)(a + 3)} & {a + 3} & 1  \cr 
   {(a + 3)(a + 4)} & {a + 4} & 1  \cr 

 } } \right|$$ is :

A. $$-$$2
B. 0
C. (a + 2)(a + 3)(a + 4)
D. (a + 1)(a + 2)(a + 3)

**Answer:** A

<details><summary>Solution</summary>

Given, $$\Delta $$ = $$\left| {\matrix{
   {(a + 1)(a + 2)} & {a + 2} & 1  \cr 
   {(a + 2)(a + 3)} & {a + 3} & 1  \cr 
   {(a + 3)(a + 4)} & {a + 4} & 1  \cr 

 } } \right|$$

R_{2} $$ \to $$ R_{2} $$-$$ R_{1} and R_{3} $$ \to $$ R_{3} $$-$$ R_{1}

$$\Delta$$ = $$\left| {\matrix{
   {(a + 1)(a + 2)} & {a + 2} & 1  \cr 
   {(a + 2)(a + 3 - a - 1)} & 1 & 0  \cr 
   {{a^2} + 7a + 12 - {a^2} - 3a - 2} & 2 & 0  \cr 

 } } \right|$$

$$ = \left| {\matrix{
   {{a^2} + 3a + 2} & {a + 2} & 1  \cr 
   {2(a + 2)} & 1 & 0  \cr 
   {4a + 10} & 2 & 0  \cr 

 } } \right|$$

$$ = 4(a + 2) - 4a - 10$$

$$ = 4a + 8 - 4a - 10 =  - 2$$

</details>

---

### Q245. (JEE MAIN 2021 · medium)

Let A be a 3 $$\times$$ 3 matrix with det(A) = 4. Let R_{i} denote the i^{th} row of A. If a matrix B is obtained by performing the operation R_{2} $$ \to $$ 2R_{2} + 5R_{3} on 2A, then det(B) is equal to :

A. 64
B. 16
C. 128
D. 80

**Answer:** A

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   {{R_{11}}} & {{R_{12}}} & {{R_{13}}}  \cr 
   {{R_{21}}} & {{R_{22}}} & {{R_{23}}}  \cr 
   {{R_{31}}} & {{R_{32}}} & {{R_{33}}}  \cr 

 } } \right]$$

$$2A = \left[ {\matrix{
   {2{R_{11}}} & {2{R_{12}}} & {2{R_{13}}}  \cr 
   {2{R_{21}}} & {2{R_{22}}} & {2{R_{23}}}  \cr 
   {2{R_{31}}} & {2{R_{32}}} & {2{R_{33}}}  \cr 

 } } \right]$$

$${R_2} \to 2{R_2} + 5{R_3}$$

$$B = \left[ {\matrix{
   {2{R_{11}}} & {2{R_{12}}} & {2{R_{13}}}  \cr 
   {4{R_{21}} + 10{R_{31}}} & {4{R_{22}} + 10{R_{32}}} & {4{R_{23}} + 10{R_{33}}}  \cr 
   {2{R_{31}}} & {2{R_{32}}} & {2{R_{33}}}  \cr 

 } } \right]$$

$${R_2} \to {R_2} - 5{R_3}$$

$$B = \left[ {\matrix{
   {2{R_{11}}} & {2{R_{12}}} & {2{R_{13}}}  \cr 
   {4{R_{21}}} & {4{R_{22}}} & {4{R_{23}}}  \cr 
   {2{R_{31}}} & {2{R_{32}}} & {2{R_{33}}}  \cr 

 } } \right]$$

$$\left| B \right| = \left[ {\matrix{
   {2{R_{11}}} & {2{R_{12}}} & {2{R_{13}}}  \cr 
   {4{R_{21}}} & {4{R_{22}}} & {4{R_{23}}}  \cr 
   {2{R_{31}}} & {2{R_{32}}} & {2{R_{33}}}  \cr 

 } } \right]$$

$$\left| B \right| = 2 \times 2 \times 4\left| {\matrix{
   {{R_{11}}} & {{R_{12}}} & {{R_{13}}}  \cr 
   {{R_{21}}} & {{R_{22}}} & {{R_{23}}}  \cr 
   {{R_{31}}} & {{R_{32}}} & {{R_{33}}}  \cr 

 } } \right|$$

$$ = 16 \times 4$$

$$ = 64$$

</details>

---

### Q246. (JEE MAIN 2021 · easy)

If for the matrix, $$A = \left[ {\matrix{
   1 & { - \alpha }  \cr 
   \alpha  & \beta   \cr 

 } } \right]$$, $$A{A^T} = {I_2}$$, then the value of $${\alpha ^4} + {\beta ^4}$$ is :

A. 3
B. 2
C. 1
D. 4

**Answer:** C

<details><summary>Solution</summary>

$$\left[ {\matrix{
   1 & { - \alpha }  \cr 
   \alpha  & \beta   \cr 

 } } \right]\left[ {\matrix{
   1 & \alpha   \cr 
   { - \alpha } & \beta   \cr 

 } } \right] = \left[ {\matrix{
   {1 + {\alpha ^2}} & {\alpha  - \alpha \beta }  \cr 
   {\alpha  - \alpha \beta } & {{\alpha ^2} + {\beta ^2}}  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0  \cr 
   0 & 1  \cr 

 } } \right]$$

1 + $$\alpha$$^{2} = 1

$$\alpha$$^{2} = 0

$$\alpha$$^{2} + $$\beta$$^{2} = 1

$$\beta$$^{2} = 1

$$\alpha$$^{4} = 0

$$\beta$$^{4} = 1

$$\alpha$$^{4} + $$\beta$$^{4} = 1

</details>

---

### Q247. (JEE MAIN 2021 · easy)

The following system of linear equations

2x + 3y + 2z = 9

3x + 2y + 2z = 9

x $$-$$ y + 4z = 8

A. does not have any solution
B. has a solution ($$\alpha$$, $$\beta$$, $$\gamma$$) satisfying $$\alpha$$ + $$\beta$$^{2} + $$\gamma$$^{3} = 12
C. has a unique solution
D. has infinitely many solutions

**Answer:** C

<details><summary>Solution</summary>

$$\Delta  = \left| {\matrix{
   2 & 3 & 2  \cr 
   3 & 2 & 2  \cr 
   1 & { - 1} & 4  \cr 

 } } \right| =  - 20 \ne 0$$ $$ \therefore $$ unique solution

$${\Delta _x} = \left| {\matrix{
   9 & 3 & 2  \cr 
   9 & 2 & 2  \cr 
   8 & { - 1} & 4  \cr 

 } } \right| = 0$$

$${\Delta _y} = \left| {\matrix{
   2 & 9 & 2  \cr 
   3 & 9 & 2  \cr 
   1 & 8 & 4  \cr 

 } } \right| =  - 20$$

$${\Delta _z} = \left| {\matrix{
   2 & 3 & 9  \cr 
   3 & 2 & 9  \cr 
   1 & { - 1} & 8  \cr 

 } } \right| =  - 40$$

$$ \therefore $$ $$x = {{{\Delta _x}} \over \Delta } = 0$$

$$y = {{{\Delta _y}} \over \Delta } = 1$$

$$z = {{{\Delta _z}} \over \Delta } = 2$$

Unique solution : (0, 1, 2)

</details>

---

### Q248. (JEE MAIN 2021 · medium)

Let A and B be 3 $$\times$$ 3 real matrices such that A is symmetric matrix and B is skew-symmetric matrix. Then the system of linear equations (A^{2}B^{2} $$-$$ B^{2}A^{2}) X = O, where X is a 3 $$\times$$ 1 column matrix of unknown variables and O is a 3 $$\times$$ 1 null matrix, has :

A. no solution
B. exactly two solutions
C. infinitely many solutions
D. a unique solution

**Answer:** C

<details><summary>Solution</summary>

A^{T} = A, B^{T} = $$-$$B

Let A^{2}B^{2} $$-$$ B^{2}A^{2} = P

P^{T} = (A^{2}B^{2} $$-$$ B^{2}A^{2})^{T} = (A^{2}B^{2})^{T} $$-$$ (B^{2}A^{2})^{T}

= (B^{2})^{T} (A^{2})^{T} $$-$$ (A^{2})^{T} (B^{2})^{T}

= B^{2}A^{2} $$-$$ A^{2}B^{2}

$$ \Rightarrow $$ P is skew-symmetric matrix

$$\left[ {\matrix{
   0 & a & b  \cr 
   { - a} & 0 & c  \cr 
   { - b} & { - c} & 0  \cr 

 } } \right]\left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$

$$ \therefore $$ ay + bz = 0 ..... (1)

$$-$$ax + cz = 0 .... (2)

$$-$$bx $$-$$cy = 0 ..... (3)

From equation 1, 2, 3

$$\Delta$$ = 0 & $$\Delta$$_{1} = $$\Delta$$_{2} = $$\Delta$$_{3} = 0

$$ \therefore $$ equation have infinite number of solution

</details>

---

### Q249. (JEE MAIN 2021 · medium)

For the system of linear equations:

$$x - 2y = 1,x - y + kz =  - 2,ky + 4z = 6,k \in R$$,

consider the following statements :

(A) The system has unique solution if $$k \ne 2,k \ne  - 2$$.

(B) The system has unique solution if k = $$-$$2

(C) The system has unique solution if k = 2

(D) The system has no solution if k = 2

(E) The system has infinite number of solutions if k $$ \ne $$ $$-$$2.

Which of the following statements are correct?

A. (B) and (E) only
B. (C) and (D) only
C. (A) and (E) only
D. (A) and (D) only

**Answer:** D

<details><summary>Solution</summary>

$$x - 2y + 0.z = 1$$

$$x - y + kz =  - 2$$

$$0.x + ky + 4z = 6$$

$$\Delta  = \left| {\matrix{
   1 & { - 2} & 0  \cr 
   1 & { - 1} & k  \cr 
   0 & k & 4  \cr 

 } } \right| = 4 - {k^2}$$

For unique solution $$4 - {k^2} \ne 0$$

$$ \Rightarrow $$ k $$ \ne $$ $$ \pm $$ 2

**For k = 2 :**

$$x - 2y + 0.z = 1$$

$$x - y + 2z =  - 2$$

$$0.x + 2y + 4z = 6$$

$$\Delta x = \left| {\matrix{
   1 & { - 2} & 0  \cr 
   2 & { - 1} & 2  \cr 
   6 & 2 & 4  \cr 

 } } \right| = ( - 8) + 2[ - 20]$$

$$\Delta x =  - 48 \ne 0$$

For k = 2, $$\Delta x \ne 0$$

$$ \therefore $$ For K = 2; The system has no solution.

</details>

---

### Q250. (JEE MAIN 2021 · medium)

The system of linear equations

3x - 2y - kz = 10

2x - 4y - 2z = 6

x+2y - z = 5m

is inconsistent if :

A. k $$ \ne $$ 3, m $$ \in $$ **R**
B. k = 3, m $$ \ne $$ $${4 \over 5}$$
C. k = 3, m $$ = $$ $${4 \over 5}$$
D. k $$ \ne $$ 3, m $$ \ne $$ $${4 \over 5}$$

**Answer:** B

<details><summary>Solution</summary>

$$\Delta  = \left| {\matrix{
   3 & { - 2} & { - k}  \cr 
   1 & { - 4} & { - 2}  \cr 
   1 & 2 & { - 1}  \cr 

 } } \right| = 0$$

$$3(4 + 4) + 2( - 2 + 2) - k(4 + 4) = 0$$

$$ \Rightarrow k = 3$$

$${\Delta _x} = \left| {\matrix{
   {10} & { - 2} & { - 3}  \cr 
   6 & { - 4} & { - 2}  \cr 
   {5m} & 2 & { - 1}  \cr 

 } } \right| \ne 0$$

$$10(4 + 4) + 2( - 6 + 10m) - 3(12 + 20m) \ne 0$$

$$80 - 12 + 20m - 36 - 60m \ne 0$$

$$40m \ne 32 \Rightarrow m \ne {4 \over 5}$$

$${\Delta _y} = \left| {\matrix{
   3 & {10} & { - 3}  \cr 
   2 & 6 & { - 2}  \cr 
   1 & {5m} & { - 1}  \cr 

 } } \right| \ne 0$$

$$3( - 6 + 10m) - 10( - 2 + 2) - 3(10m - 6) \ne 0$$

$$ - 18 + 30m - 30m + 18 \ne 0 \Rightarrow 0$$

$${\Delta _z} = \left| {\matrix{
   3 & { - 2} & {10}  \cr 
   2 & { - 4} & 6  \cr 
   1 & 2 & {5m}  \cr 

 } } \right| \ne 0$$

$$3( - 20m - 12) + 2(10m - 6) + 10(4 + 4) - 40m + 32 \ne 0 \Rightarrow m \ne {4 \over 5}$$

</details>

---

### Q251. (JEE MAIN 2021 · medium)

The number of elements in the set $$\left\{ {A = \left( {\matrix{
   a & b  \cr 
   0 & d  \cr 

 } } \right):a,b,d \in \{  - 1,0,1\} \,and\,{{(I - A)}^3} = I - {A^3}} \right\}$$, where I is 2 $$\times$$ 2 identity matrix, is :


**Answer:** 8

<details><summary>Solution</summary>

$${(I - A)^3} = {I^3} - {A^3} - 3A(I - A) = I - {A^3}$$

$$ \Rightarrow 3A(I - A) = 0$$ or $${A^2} = A$$

$$ \Rightarrow \left[ {\matrix{
   {{a^2}} & {ab + bd}  \cr 
   0 & {{d^2}}  \cr 

 } } \right] = \left[ {\matrix{
   a & b  \cr 
   0 & d  \cr 

 } } \right]$$

$$ \Rightarrow {a^2} = a,b(a + d - 1) = 0,{d^2} = d$$

If b $$\ne$$ 0, a + d = 1 $$\Rightarrow$$ 4 ways

If b = 0, a = 0, 1 & d = 0, 1 $$\Rightarrow$$ 4 ways

$$\Rightarrow$$ Total 8 matrices

</details>

---

### Q252. (JEE MAIN 2021 · medium)

If the system of linear equations

2x + y $$-$$ z = 3

x $$-$$ y $$-$$ z = $$\alpha$$

3x + 3y + $$\beta$$z = 3

has infinitely many solution, then $$\alpha$$ + $$\beta$$ $$-$$ $$\alpha$$$$\beta$$ is equal to _____________.


**Answer:** 5

<details><summary>Solution</summary>

2 $$\times$$ (i) $$-$$ (ii) $$-$$ (iii) gives :

$$-$$ (1 + $$\beta$$)z = 3 $$-$$ $$\alpha$$

For infinitely many solution

$$\beta$$ + 1 = 0 = 3 $$-$$ $$\alpha$$ $$\Rightarrow$$ ($$\alpha$$, $$\beta$$) = (3, $$-$$1)

Hence, $$\alpha$$ + $$\beta$$ $$-$$ $$\alpha$$$$\beta$$ = 5

</details>

---

### Q253. (JEE MAIN 2021 · medium)

Let A be a 3 $$\times$$ 3 real matrix. If det(2Adj(2 Adj(Adj(2A)))) = 2^{41}, then the value of det(A^{2}) equal __________.


**Answer:** 4

<details><summary>Solution</summary>

adj (2A) = 2^{2} adjA

$$\Rightarrow$$ adj(adj (2A)) = adj(4 adjA) = 16 adj (adj A)

= 16 | A | A

$$\Rightarrow$$ adj (32 | A | A) = (32 | A |)^{2} adj A

12(32| A |)^{2} |adj A | = 2^{3} (32 | A |)^{6} | adj A |

2^{3} . 2^{30} | A |^{6} . | A |^{2} = 2^{41}

| A |^{8} = 2^{8} $$\Rightarrow$$ | A | = $$\pm$$2

| A |^{2} = | A |^{2} = 4

</details>

---

### Q254. (JEE MAIN 2021 · medium)

If $$A = \left[ {\matrix{
   1 & 1 & 1  \cr 
   0 & 1 & 1  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$ and M = A + A^{2} + A^{3} + ....... + A^{20}, then the sum of all the elements of the matrix M is equal to _____________.


**Answer:** 2020

<details><summary>Solution</summary>

$${A^n} = \left[ {\matrix{
   1 & n & {{{{n^2} + n} \over 2}}  \cr 
   0 & 1 & n  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

So, required sum

$$ = 20 \times 3 + 2 \times \left( {{{20 \times 21} \over 2}} \right) + \sum\limits_{r = 1}^{20} {\left( {{{{r^2} + r} \over 2}} \right)} $$

$$ = 60 + 420 + 105 + 35 \times 41 = 2020$$

</details>

---

### Q255. (JEE MAIN 2021 · medium)

For real numbers $$\alpha$$ and $$\beta$$, consider the following system of linear equations :

x + y $$-$$ z = 2, x + 2y + $$\alpha$$z = 1, 2x $$-$$ y + z = $$\beta$$. If the system has infinite solutions, then $$\alpha$$ + $$\beta$$ is equal to ______________.


**Answer:** 5

<details><summary>Solution</summary>

For infinite solutions

$$\Delta$$ = $$\Delta$$_{1} = $$\Delta$$_{2} = $$\Delta$$_{3} = 0

$$\Delta$$ = $$\left| {\matrix{
   1 & 1 & { - 1}  \cr 
   1 & 2 & \alpha   \cr 
   2 & { - 1} & 1  \cr 

 } } \right| = 0$$

$$\Delta  = \left| {\matrix{
   3 & 0 & 0  \cr 
   1 & 2 & \alpha   \cr 
   2 & { - 1} & 1  \cr 

 } } \right| = 0$$

$$\Delta$$ = 3(2 + $$\alpha$$) = 0

$$\Rightarrow$$ $$\alpha$$ = $$-$$2

$${\Delta _2} = \left| {\matrix{
   1 & 2 & { - 1}  \cr 
   1 & 1 & { - 2}  \cr 
   2 & \beta  & 1  \cr 

 } } \right| = 0$$

1(1 + 2$$\beta$$) $$-$$2(1 + 4) $$-$$ ($$\beta$$ $$-$$ 2) = 0

 $$\beta$$ $$-$$ 7 = 0

$$\beta$$ = 7

$$\therefore$$ $$\alpha$$ + $$\beta$$ = 5

</details>

---

### Q256. (JEE MAIN 2021 · medium)

Let $$f(x) = \left| {\matrix{
   {{{\sin }^2}x} & { - 2 + {{\cos }^2}x} & {\cos 2x}  \cr 
   {2 + {{\sin }^2}x} & {{{\cos }^2}x} & {\cos 2x}  \cr 
   {{{\sin }^2}x} & {{{\cos }^2}x} & {1 + \cos 2x}  \cr 

 } } \right|,x \in [0,\pi ]$$. Then the maximum value of f(x) is equal to ______________.


**Answer:** 6

<details><summary>Solution</summary>

$$\left| {\matrix{
   { - 2} & { - 2} & 0  \cr 
   2 & 0 & { - 1}  \cr 
   {{{\sin }^2}x} & {{{\cos }^2}x} & {1 + \cos 2x}  \cr 

 } } \right|\left( \matrix{
  {R_1} \to {R_1} - {R_2} \hfill \cr 
  \& \,{R_2} \to {R_2} - {R_3} \hfill \cr}  \right)$$

= $$ - 2({\cos ^2}x) + 2(2 + 2\cos 2x + {\sin ^2}x)$$

= $$4 + 4\cos 2x - 2({\cos ^2}x - {\sin ^2}x)$$

$$ \therefore $$ $$f(x) = 4 + \underbrace {2\cos 2x}_{\max  = 1}$$

$$ \Rightarrow $$ $$f{(x)_{\max }} = 4 + 2 = 6$$

</details>

---

### Q257. (JEE MAIN 2021 · medium)

Let $$M = \left\{ {A = \left( {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right):a,b,c,d \in \{  \pm 3, \pm 2, \pm 1,0\} } \right\}$$. Define f : M $$\to$$ Z, as f(A) = det(A), for all A$$\in$$M, where z is set of all integers. Then the number of A$$\in$$M such that f(A) = 15 is equal to _____________.


**Answer:** 16

<details><summary>Solution</summary>

| A | = ad $$-$$ bc = 15

where $${a,b,c,d \in \{  \pm 3, \pm 2, \pm 1,0\} }$$

Case I ad = 9 & bc = $$-$$6

For ad possible pairs are (3, 3), ($$-$$3, $$-$$3)

For bc possible pairs are (3, $$-$$2), ($$-$$3, 2), ($$-$$2, 3), (2, $$-$$3)

So total matrix = 2 $$\times$$ 4 = 8

Case II ad = 6 & bc = $$-$$9

Similarly total matrix = 2 $$\times$$ 4 = 8

$$\Rightarrow$$ Total such matrices are = 16

</details>

---

### Q258. (JEE MAIN 2021 · medium)

Let $$A = \left[ {\matrix{
   0 & 1 & 0  \cr 
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$. Then the number of 3 $$\times$$ 3 matrices B with entries from the set {1, 2, 3, 4, 5} and satisfying AB = BA is ____________.


**Answer:** 3125

<details><summary>Solution</summary>

Let matrix $$B = \left[ {\matrix{
   a & b & c  \cr 
   d & e & f  \cr 
   g & h & i  \cr 

 } } \right]$$

$$\because$$ $$AB = BA$$

$$\left[ {\matrix{
   0 & 1 & 0  \cr 
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]\left[ {\matrix{
   a & b & c  \cr 
   d & e & f  \cr 
   g & h & i  \cr 

 } } \right] = \left[ {\matrix{
   a & b & c  \cr 
   d & e & f  \cr 
   g & h & i  \cr 

 } } \right]\left[ {\matrix{
   0 & 1 & 0  \cr 
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$$\left[ {\matrix{
   d & e & f  \cr 
   a & b & c  \cr 
   g & h & i  \cr 

 } } \right] = \left[ {\matrix{
   b & a & c  \cr 
   e & d & f  \cr 
   h & g & i  \cr 

 } } \right]$$

$$ \Rightarrow d = b,e = a,f = c,g = h$$

$$\therefore$$ Matrix $$B = \left[ {\matrix{
   a & b & c  \cr 
   b & a & c  \cr 
   g & g & i  \cr 

 } } \right]$$

No. of ways of selecting a, b, c, g, i

$$ = 5 \times 5 \times 5 \times 5 \times 5$$

$$ = {5^5} = 3125$$

$$\therefore$$ No. of matrices B = 3125

</details>

---

### Q259. (JEE MAIN 2021 · medium)

Let $$A = \{ {a_{ij}}\} $$ be a 3 $$\times$$ 3 matrix, 

where $${a_{ij}} = \left\{ {\matrix{
   {{{( - 1)}^{j - i}}} & {if} & {i < j,}  \cr 
   2 & {if} & {i = j,}  \cr 
   {{{( - 1)}^{i + j}}} & {if} & {i > j}  \cr 

 } } \right.$$ 

then $$\det (3Adj(2{A^{ - 1}}))$$ is equal to _____________.


**Answer:** 108

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   2 & { - 1} & 1  \cr 
   { - 1} & 2 & { - 1}  \cr 
   1 & { - 1} & 2  \cr 

 } } \right]$$

$$|A| = 4$$

$$\det (3adj(2{A^{ - 1}}))$$

$$ = {3^3}\left| {adj(2{a^{ - 1}})} \right|$$

$$ = {3^2}{\left| {2{A^{ - 1}}} \right|^2}$$

$$ = {3^3}{.2^2}|{A^{ - 1}}{|^2} = {3^3}{.2^2}.{1 \over {|A{|^2}}} = {3^2}{.2^2}.{1 \over {{4^2}}} = 108$$

</details>

---

### Q260. (JEE MAIN 2021 · medium)

Let $$A = \left( {\matrix{
   1 & { - 1} & 0  \cr 
   0 & 1 & { - 1}  \cr 
   0 & 0 & 1  \cr 

 } } \right)$$ and B = 7A^{20} $$-$$ 20A^{7} + 2I, where I is an identity matrix of order 3 $$\times$$ 3. If B = [b_{ij}], then b_{13}is equal to _____________.


**Answer:** 910

<details><summary>Solution</summary>

Let $$A = \left( {\matrix{
   1 & { - 1} & 0  \cr 
   0 & 1 & { - 1}  \cr 
   0 & 0 & 1  \cr 

 } } \right) = I + C$$

where, $$I = \left( {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right),C = \left( {\matrix{
   0 & { - 1} & 0  \cr 
   0 & 0 & { - 1}  \cr 
   0 & 0 & 0  \cr 

 } } \right)$$

$${C^2} = \left( {\matrix{
   0 & 0 & 1  \cr 
   0 & 0 & 0  \cr 
   0 & 0 & 0  \cr 

 } } \right),$$

$${C^3} = \left( {\matrix{
   0 & 0 & 0  \cr 
   0 & 0 & 0  \cr 
   0 & 0 & 0  \cr 

 } } \right) = {C^4} = {C^5} = ........$$

$$B = 7{A^{20}} - 20{A^7} + 2I$$

$$ = 7{(I + C)^{20}} + 20{(I + C)^7} + 2I$$

$$ = 7(I + 20C + {}^{20}{C_2}{C^2}) - 20(I + 7C + {}^7{C_2}{C^2}) + 2I$$

 So

$${b_{13}} = 7 \times {}^{20}{C_2}{C^2} - 20 \times {}^7{C_2} = 910$$

</details>

---

### Q261. (JEE MAIN 2021 · medium)

Let a, b, c, d in arithmetic progression with common difference $$\lambda$$. If $$\left| {\matrix{
   {x + a - c} & {x + b} & {x + a}  \cr 
   {x - 1} & {x + c} & {x + b}  \cr 
   {x - b + d} & {x + d} & {x + c}  \cr 

 } } \right| = 2$$, then value of $$\lambda$$^{2} is equal to ________________.


**Answer:** 1

<details><summary>Solution</summary>

$$\left| {\matrix{
   {x + a - c} & {x + b} & {x + a}  \cr 
   {x - 1} & {x + c} & {x + b}  \cr 
   {x - b + d} & {x + d} & {x + c}  \cr 

 } } \right| = 2$$

$${C_2} \to {C_2} - {C_3}$$

$$ \Rightarrow \left| {\matrix{
   {x - 2\lambda } & \lambda  & {x + a}  \cr 
   {x - 1} & \lambda  & {x + b}  \cr 
   {x + 2\lambda } & \lambda  & {x + c}  \cr 

 } } \right| = 2$$

$${R_2} \to {R_2} - {R_1},{R_3} \to {R_3} - {R_1}$$

$$ \Rightarrow \left| {\matrix{
   {x - 2\lambda } & 1 & {x + a}  \cr 
   {2\lambda  - 1} & 0 & \lambda   \cr 
   {4\lambda } & 0 & {2\lambda }  \cr 

 } } \right| = 2$$

$$ \Rightarrow 1(4{\lambda ^2} - 4{\lambda ^2} + 2\lambda ) = 2$$

$$ \Rightarrow {\lambda ^2} = 1$$

</details>

---

### Q262. (JEE MAIN 2021 · medium)

Let I be an identity matrix of order 2 $$\times$$ 2 and P = $$\left[ {\matrix{
   2 & { - 1}  \cr 
   5 & { - 3}  \cr 

 } } \right]$$. Then the value of n$$\in$$N for which P^{n} = 5I $$-$$ 8P is equal to ____________.


**Answer:** 6

<details><summary>Solution</summary>

$$P = \left[ {\matrix{
   2 & { - 1}  \cr 
   5 & { - 3}  \cr 

 } } \right]$$

$$\left| {\matrix{
   {2 - \lambda } & { - 1}  \cr 
   5 & { - 3 - \lambda }  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ $$\lambda$$^{2} + $$\lambda$$ $$-$$ 1 = 0

$$ \Rightarrow $$ P^{2} + P $$-$$ I = 0

$$ \Rightarrow $$ P^{2} = I $$-$$ P

$$ \Rightarrow $$ P^{4} = I + P^{2} $$-$$ 2P

$$ \Rightarrow $$ P^{4} = 2I $$-$$ 3P

Now, P^{4} . P^{2} = (2I $$-$$ 3P)(I $$-$$ P) = 2I $$-$$ 5P + 3P^{2}

$$ \Rightarrow $$ P^{6} = 5I $$-$$ 8P

So n = 6

</details>

---

### Q263. (JEE MAIN 2021 · medium)

Let $$A = \left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right]$$ and $$B = \left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 

 } } \right] \ne \left[ {\matrix{
   0  \cr 
   0  \cr 

 } } \right]$$ such that AB = B and a + d = 2021, then the value of ad $$-$$ bc is equal to ___________.


**Answer:** 2020

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right],\,B = \left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 

 } } \right]$$

$$AB = B$$

$$\left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right]\left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 

 } } \right] = \left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 

 } } \right]$$

$$\left[ {\matrix{
   {a\alpha  + b\beta }  \cr 
   {c\alpha  + d\beta }  \cr 

 } } \right] = \left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 

 } } \right]$$$$ \Rightarrow $$ $$\eqalign{
  & a\alpha  + b\beta  = \alpha \,......(1)  \cr 
  & c\alpha  + d\beta  = \beta \,......(2) \cr} $$

$$\alpha (a - 1) =  - b\beta $$ and $$c\alpha  = \beta (1 - d)$$

$${\alpha  \over \beta } = {{ - b} \over {a - 1}}$$ & $${\alpha  \over \beta } = {{1 - d} \over c}$$

$$ \therefore $$ $${{ - b} \over {a - 1}} = {{1 - d} \over c}$$

$$ - bc = (a - 1)(1 - d)$$

$$ - bc = a - ad - 1 + d$$

$$ad - bc = a + d - 1$$

$$ = 2021 - 1 = 2020$$

</details>

---

### Q264. (JEE MAIN 2021 · medium)

If 1, log_{10}(4^{x} $$-$$ 2) and log_{10}$$\left( {{4^x} + {{18} \over 5}} \right)$$ are in arithmetic progression for a real number x, then the value of the determinant $$\left| {\matrix{
   {2\left( {x - {1 \over 2}} \right)} & {x - 1} & {{x^2}}  \cr 
   1 & 0 & x  \cr 
   x & 1 & 0  \cr 

 } } \right|$$ is equal to :


**Answer:** 2

<details><summary>Solution</summary>

1, $$lo{g_{10}}({4^x} - 2),\,lo{g_{10}}\left( {{4^x} + {{18} \over 5}} \right)$$ in AP.

$$ \therefore $$ 2$$ \times $$$$lo{g_{10}}({4^x} - 2) = 1 + \,lo{g_{10}}\left( {{4^x} + {{18} \over 5}} \right)$$ 

$$lo{g_{10}}{({4^x} - 2)^2} = \,lo{g_{10}}\left( {10.\left( {{4^x} + {{18} \over 5}} \right)} \right)$$

$${({4^x} - 2)^2} = 10.\left( {{4^x} + {{18} \over 5}} \right)$$

$${({4^x})^2} + 4 - {4.4^x} = {10.4^x} + 36$$

$${({4^x})^2} - {14.4^x} - 32 = 0$$

$${({4^x})^2} + {2.4^x} - {16.4^x} - 32 = 0$$

$${4^x}({4^x} + 2) - 16.({4^x} + 2) = 0$$

$$({4^x} + 2)({4^x} - 16) = 0$$

4^{x} = -2 (Not Possible)

Or 4^{x} = 16

$$ \Rightarrow $$ x = 2

Therefore $$\left| {\matrix{
   {2(x - 1/2)} & {x - 1} & {{x^2}}  \cr 
   1 & 0 & x  \cr 
   x & 1 & 0  \cr 

 } } \right|$$

$$ = \left| {\matrix{
   3 & 1 & 4  \cr 
   1 & 0 & 2  \cr 
   2 & 1 & 0  \cr 

 } } \right|$$

$$ = 3( - 2) - 1(0 - 4) + 4(1 - 0)$$

$$ =  - 6 + 4 + 4 = 2$$

</details>

---

### Q265. (JEE MAIN 2021 · medium)

If $$A = \left[ {\matrix{
   2 & 3  \cr 
   0 & { - 1}  \cr 

 } } \right]$$, then the value of det(A^{4}) + det(A^{10} $$-$$ (Adj(2A))^{10}) is equal to _____________.


**Answer:** 16

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   2 & 3  \cr 
   0 & { - 1}  \cr 

 } } \right]$$

$$|A|\, =  - 2 \Rightarrow |A{|^4} = 16$$

$${A^2} = \left[ {\matrix{
   4 & 3  \cr 
   0 & 1  \cr 

 } } \right]$$

$${A^3} = \left[ {\matrix{
   8 & 9  \cr 
   0 & { - 1}  \cr 

 } } \right]$$

$$ \therefore $$ $${A^{10}} = \left[ {\matrix{
   {{2^{10}}} & {{2^{10}} - 1}  \cr 
   0 & 1  \cr 

 } } \right] = \left[ {\matrix{
   {1024} & {1023}  \cr 
   0 & 1  \cr 

 } } \right]$$

$$2A = \left[ {\matrix{
   4 & 6  \cr 
   0 & { - 2}  \cr 

 } } \right]$$

$$adj(2A) = \left[ {\matrix{
   { - 2} & { - 6}  \cr 
   0 & 4  \cr 

 } } \right]$$

$$adj(2A) =  - 2\left[ {\matrix{
   1 & 3  \cr 
   0 & { - 2}  \cr 

 } } \right]$$

$${(adj(2A))^{10}} = {2^{10}}{\left[ {\matrix{
   1 & 3  \cr 
   0 & { - 2}  \cr 

 } } \right]^{10}}$$

$$ = {2^{10}}\left[ {\matrix{
   1 & { - ({2^{10}} - 1)}  \cr 
   0 & {{2^{10}}}  \cr 

 } } \right]$$

$$ = {2^{10}}\left[ {\matrix{
   1 & { - 1023}  \cr 
   0 & {1024}  \cr 

 } } \right]$$

$${A^{10}} - {(adj(2A))^{10}} = \left[ {\matrix{
   0 & {{2^{11}} \times 1023}  \cr 
   0 & {1 - {{(1024)}^2}}  \cr 

 } } \right]$$

$$|{A^{10}} - adj{(2A)^{10}}| = 0$$

$$ \therefore $$ 
det(A^{4}) + det(A^{10} $$-$$ (Adj(2A))^{10})

 = 16 + 0 = 16

</details>

---

### Q266. (JEE MAIN 2021 · easy)

Let $$A = \left[ {\matrix{
   {{a_1}}  \cr 
   {{a_2}}  \cr 

 } } \right]$$ and $$B = \left[ {\matrix{
   {{b_1}}  \cr 
   {{b_2}}  \cr 

 } } \right]$$ be two 2 $$\times$$ 1 matrices with real entries such that A = XB, where 

$$X = {1 \over {\sqrt 3 }}\left[ {\matrix{
   1 & { - 1}  \cr 
   1 & k  \cr 

 } } \right]$$, and k$$\in$$R. 

If $$a_1^2$$ + $$a_2^2$$ = $${2 \over 3}$$(b$$_1^2$$ + b$$_2^2$$) and (k^{2} + 1) b$$_2^2$$ $$\ne$$ $$-$$2b_{1}b_{2}, then the value of k is __________.


**Answer:** 1

<details><summary>Solution</summary>

$$XB = A$$

$$ \Rightarrow $$ $${1 \over {\sqrt 3 }}\left[ {\matrix{
   1 & { - 1}  \cr 
   1 & k  \cr 

 } } \right]\left[ {\matrix{
   {{b_1}}  \cr 
   {{b_2}}  \cr 

 } } \right] = \left[ {\matrix{
   {{a_1}}  \cr 
   {{a_2}}  \cr 

 } } \right]$$

$$ \Rightarrow $$  $${1 \over {\sqrt 3 }}\left[ {\matrix{
   {{b_1} - {b_2}}  \cr 
   {{b_1} + k{b_2}}  \cr 

 } } \right] = \left[ {\matrix{
   {{a_1}}  \cr 
   {{a_2}}  \cr 

 } } \right]$$

$${b_1} - {b_2} = \sqrt 3 {a_1} \Rightarrow 3a_1^2 = b_1^2 + b_2^2 - 2{b_1}{b_2}$$

$${b_1} + k{b_2} = \sqrt 3 {a_2} \Rightarrow 3a_2^2 = b_1^2 + {k^2}b_2^2 + 2k{b_1}{b_2}$$

$$3\left( {a_1^2 + a_2^2} \right) = 2b_1^2 + \left( {{k^2} + 1} \right)b_2^2 + 2{b_1}{b_2}(k - 1)$$

$$ \Rightarrow $$ $${a_1^2 + a_2^2} $$ = $${2 \over 3}b_1^2 + {{\left( {{k^2} + 1} \right)} \over 3}b_2^2 + {2 \over 3}{b_1}{b_2}\left( {k - 1} \right)$$

Given $$a_1^2$$ + $$a_2^2$$ = $${2 \over 3}$$(b$$_1^2$$ + b$$_2^2$$)

$$ \therefore $$ $${2 \over 3}$$(b$$_1^2$$ + b$$_2^2$$) = $${2 \over 3}b_1^2 + {{\left( {{k^2} + 1} \right)} \over 3}b_2^2 + {2 \over 3}{b_1}{b_2}\left( {k - 1} \right)$$

$$ \Rightarrow $$ $${2 \over 3}b_2^2 = {{\left( {{k^2} + 1} \right)} \over 3}b_2^2 + {2 \over 3}{b_1}{b_2}\left( {k - 1} \right)$$

Comparing both sides, We get

$${{\left( {{k^2} + 1} \right)} \over 3} = {2 \over 3}$$

$$ \Rightarrow $$ k^{2} = 1

$$ \Rightarrow $$ k = $$ \pm $$ 1 ......(1)

and $${2 \over 3}\left( {k - 1} \right) = 0$$ $$ \Rightarrow $$ k = 1 ....(2)

From (1) and (2),

k = 1

</details>

---

### Q267. (JEE MAIN 2021 · medium)

Let $$P = \left[ {\matrix{
   { - 30} & {20} & {56}  \cr 
   {90} & {140} & {112}  \cr 
   {120} & {60} & {14}  \cr 

 } } \right]$$ and

 $$A = \left[ {\matrix{
   2 & 7 & {{\omega ^2}}  \cr 
   { - 1} & { - \omega } & 1  \cr 
   0 & { - \omega } & { - \omega  + 1}  \cr 

 } } \right]$$ where 

$$\omega  = {{ - 1 + i\sqrt 3 } \over 2}$$, and I_{3} be the identity matrix of order 3. If the 
determinant of the matrix (P^{$$-$$1}AP$$-$$I_{3})^{2} is $$\alpha$$$$\omega$$^{2}, then the value of $$\alpha$$ is equal to ______________.


**Answer:** 36

<details><summary>Solution</summary>

$$|{P^{ - 1}}AP - I{|^2}$$

$$ = |({P^{ - 1}}AP - I){({P^{ - 1}}AP - 1)^2}|$$

$$ = |{P^{ - 1}}AP{P^{ - 1}}AP - 2{P^{ - 1}}AP + I|$$

$$ = |{P^{ - 1}}{A^2}P - 2{P^{ - 1}}AP + {P^{ - 1}}IP|$$

$$ = |{P^{ - 1}}({A^2} - 2A + I)P|$$

$$ = |{P^{ - 1}}{(A - I)^2}P|$$

$$ = |{P^{ - 1}}||A - I{|^2}|P|$$

$$ = |A - I{|^2}$$

$$ = \left| {\matrix{
   1 & 7 & {{\omega ^2}}  \cr 
   { - 1} & { - \omega  - 1} & 1  \cr 
   0 & { - \omega } & { - \omega }  \cr 

 } } \right|$$

$$ = {(1(\omega (\omega  + 1) + \omega ) - 7\omega  + {\omega ^2}.\omega )^2}$$

$$ = {({\omega ^2} + 2\omega  - 7\omega  + 1)^2}$$

$$ = {({\omega ^2} - 5\omega  + 1)^2}$$

$$ = {( - 6\omega )^2}$$

$$ = 36{\omega ^2} $$

$$ \therefore $$ $$\alpha$$$$\omega$$^{2} = $$36{\omega ^2} $$

$$\Rightarrow \alpha  = 36$$

</details>

---

### Q268. (JEE MAIN 2021 · medium)

The total number of 3 $$\times$$ 3 matrices A having entries from the set {0, 1, 2, 3} such that the sum of all the diagonal entries of AA^{T} is 9, is equal to _____________.


**Answer:** 766

<details><summary>Solution</summary>

$$A{A^T} = \left[ {\matrix{
   x & y & z  \cr 
   a & b & c  \cr 
   d & e & f  \cr 

 } } \right]\left[ {\matrix{
   x & a & d  \cr 
   y & b & e  \cr 
   z & c & f  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   {{x^2} + {y^2} + {z^2}} & {ax + by + cz} & {dx + ey + fz}  \cr 
   {ax + by + cz} & {{a^2} + {b^2} + {c^2}} & {ad + be + cf}  \cr 
   {dx + ey + fz} & {ad + be + cf} & {{d^2} + {e^2} + {f^2}}  \cr 

 } } \right]$$

$$Tr(A{A^T}) = {x^2} + {y^2} + {z^2} + {a^2} + {b^2} + {c^2} + {d^2} + {e^2} + {f^2} = 9$$

Case-I : Nine ones = 1 case

Case-II : 8 zeroes and one entry is 3 =  $${{{9!} \over {8!}} = 9}$$ cases

Case-III : Two 2’s, one 1’s and 6 zeroes = $${{9!} \over {2!6!}} = 63 \times 4 = 252$$

Case IV : one 2, five 1, rest 0 $${{9!} \over {5!3!}} = 63 \times 8 = 504$$

$$ \therefore $$ Total cases = 9 + 252 + 504 + 1 = 766

</details>

---

### Q269. (JEE MAIN 2021 · medium)

If the matrix $$A = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 2 & 0  \cr 
   3 & 0 & { - 1}  \cr 

 } } \right]$$ satisfies the equation

 $${A^{20}} + \alpha {A^{19}} + \beta A = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 4 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$ for some real numbers $$\alpha$$ and $$\beta$$, then $$\beta$$ $$-$$ $$\alpha$$ is equal to ___________.


**Answer:** 4

<details><summary>Solution</summary>

$${A^2} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 2 & 0  \cr 
   3 & 0 & { - 1}  \cr 

 } } \right]\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 2 & 0  \cr 
   3 & 0 & { - 1}  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 4 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$${A^3} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 4 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 2 & 0  \cr 
   3 & 0 & { - 1}  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 8 & 0  \cr 
   3 & 0 & { - 1}  \cr 

 } } \right]$$

$${A^4} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 4 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 4 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & {16} & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$$\eqalign{
  & .  \cr 
  & .  \cr 
  & .  \cr 
  & .  \cr 
  & .  \cr 
  & . \cr} $$

$${A^{19}} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & {{2^{19}}} & 0  \cr 
   3 & 0 & { - 1}  \cr 

 } } \right],{A^{20}} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & {{2^{20}}} & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$$L.H.S. = {A^{20}} + \alpha {A^{19}} + \beta A = $$

$$\left[ {\matrix{
   {1 + \alpha  + \beta } & 0 & 0  \cr 
   0 & {{2^{20}} + \alpha {2^{19}} + 2\beta } & 0  \cr 
   {3\alpha  + 3\beta } & 0 & {1 - \alpha  - \beta }  \cr 

 } } \right]$$

$$R.H.S. = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 4 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right] $$

$$\Rightarrow \alpha  + \beta  = 0$$ and $${2^{20}} + \alpha {2^{19}} + 2\beta  = 4$$

$$ \Rightarrow {2^{20}} + \alpha ({2^{19}} - 2) = 4$$

$$ \Rightarrow \alpha  = {{4 - {2^{20}}} \over {{2^{19}} - 2}} =  - 2$$

$$ \Rightarrow \beta  = 2$$

$$ \therefore $$ $$\beta  - \alpha  = 4$$

</details>

---

### Q270. (JEE MAIN 2021 · medium)

If $$A = \left[ {\matrix{
   0 & { - \tan \left( {{\theta  \over 2}} \right)}  \cr 
   {\tan \left( {{\theta  \over 2}} \right)} & 0  \cr 

 } } \right]$$ and 
$$({I_2} + A){({I_2} - A)^{ - 1}} = \left[ {\matrix{
   a & { - b}  \cr 
   b & a  \cr 

 } } \right]$$, then $$13({a^2} + {b^2})$$ is equal to


**Answer:** 13

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   0 & { - \tan {\theta  \over 2}}  \cr 
   {\tan {\theta  \over 2}} & 0  \cr 

 } } \right]$$

$$ \Rightarrow I + A = \left[ {\matrix{
   1 & { - \tan {\theta  \over 2}}  \cr 
   {\tan {\theta  \over 2}} & 1  \cr 

 } } \right]$$

$$ \Rightarrow I - A = \left[ {\matrix{
   1 & {\tan {\theta  \over 2}}  \cr 
   { - \tan {\theta  \over 2}} & 1  \cr 

 } } \right]$$ { $$\therefore$$ $$\left| {I - A} \right| = {\sec ^2}\theta /2$$}

$$ \Rightarrow {(I - A)^{ - 1}} = {1 \over {{{\sec }^2}{\theta  \over 2}}}\left[ {\matrix{
   1 & { - \tan {\theta  \over 2}}  \cr 
   {\tan {\theta  \over 2}} & 1  \cr 

 } } \right]$$

$$ \Rightarrow (1 + A){(I - A)^{ - 1}} $$

$$= {1 \over {{{\sec }^2}{\theta  \over 2}}}\left[ {\matrix{
   1 & { - \tan {\theta  \over 2}}  \cr 
   {\tan {\theta  \over 2}} & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & { - \tan {\theta  \over 2}}  \cr 
   {\tan {\theta  \over 2}} & 1  \cr 

 } } \right]$$

$$ = {1 \over {{{\sec }^2}{\theta  \over 2}}}\left[ {\matrix{
   {1 - {{\tan }^2}{\theta  \over 2}} & { - 2\tan {\theta  \over 2}}  \cr 
   {2\tan {\theta  \over 2}} & {1 - {{\tan }^2}{\theta  \over 2}}  \cr 

 } } \right]$$

$$a = {{1 - {{\tan }^2}{\theta  \over 2}} \over {{{\sec }^2}{\theta  \over 2}}}$$

$$b = {{2\tan {\theta  \over 2}} \over {{{\sec }^2}{\theta  \over 2}}}$$

$$\therefore$$ $${a^2} + {b^2} = 1$$

$$ \Rightarrow $$ $$13({a^2} + {b^2})$$ = 13

</details>

---

### Q271. (JEE MAIN 2021 · medium)

Let $$A = \left[ {\matrix{
   x & y & z  \cr 
   y & z & x  \cr 
   z & x & y  \cr 

 } } \right]$$, where x, y and z are real numbers such that x + y + z > 0 and xyz = 2. If $${A^2} = {I_3}$$, then the value of $${x^3} + {y^3} + {z^3}$$ is ____________.


**Answer:** 7

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   x & y & z  \cr 
   y & z & x  \cr 
   z & x & y  \cr 

 } } \right]$$ 

$$ \therefore $$  $$|A| = \left( {{x^3} + {y^3} + {z^3} - 3xyz} \right)$$

Given $${A^2} = {I_3}$$

$$|{A^2}| = 1$$

$$ \therefore $$ $${({x^3} + {y^3} + {z^3} - 3xyz)^2} = 1$$

$$ \Rightarrow {x^3} + {y^3} + {z^3} - 3xyz = 1$$ only as $$(x + y + z > 0)$$

$$ \Rightarrow {x^3} + {y^3} + {z^3} = 6 + 1 = 7$$

</details>

---

### Q272. (JEE MAIN 2021 · medium)

If the system of equations

kx + y + 2z = 1

3x $$-$$ y $$-$$ 2z = 2

$$-$$2x $$-$$2y $$-$$4z = 3

has infinitely many solutions, then k is equal to __________.


**Answer:** 21

<details><summary>Solution</summary>

D = 0

$$ \Rightarrow \left| {\matrix{
   k & 1 & 2  \cr 
   3 & { - 1} & { - 2}  \cr 
   { - 2} & { - 2} & { - 4}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ k (4 $$-$$ 4) $$-$$ 1 ($$-$$ 12 $$-$$ 4) + 2 ($$-$$ 6 $$-$$ 2)

$$ \Rightarrow $$ 16 $$-$$ 16 = 0

Also, $${D_1} = {D_2} = {D_3} = 0$$

$$ \Rightarrow {D_2} = \left| {\matrix{
   k & 1 & 2  \cr 
   3 & 2 & { - 2}  \cr 
   { - 2} & 3 & { - 4}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ k($$-$$8 + 6) $$-$$ 1($$-$$ 12 $$-$$ 4) + 2(9 + 4) = 0

$$ \Rightarrow $$ $$-$$ 2k + 16 + 26 = 0

$$ \Rightarrow $$ 2k = 42

$$ \Rightarrow $$ k = 21

</details>

---

### Q273. (JEE MAIN 2021 · hard)

Let P = $$\left[ {\matrix{
   3 & { - 1} & { - 2}  \cr 
   2 & 0 & \alpha   \cr 
   3 & { - 5} & 0  \cr 

 } } \right]$$, where $$\alpha $$ $$ \in $$ R. Suppose Q = [ q_{ij}] is a matrix satisfying PQ = kl_{3} for some non-zero k $$ \in $$ R. 
If q_{23} = $$ - {k \over 8}$$
and |Q| = $${{{k^2}} \over 2}$$, then a^{2} + k^{2} is equal to ______.


**Answer:** 17

<details><summary>Solution</summary>

As $$PQ = kI \Rightarrow Q = k{P^{ - 1}}I$$

now $$Q = {k \over {|P|}}(adjP)I $$

$$\Rightarrow Q = {k \over {(20 + 12\alpha )}}\left[ {\matrix{
    -  &  -  &  -   \cr 
    -  &  -  & {( - 3\alpha  - 4)}  \cr 
    -  &  -  &  -   \cr 

 } } \right]\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$$ \because $$ $${q_{23}} = {{ - k} \over 8} $$

$$\Rightarrow {k \over {(20 + 12\alpha )}}( - 3\alpha  - 4) = {{ - k} \over 8} $$

$$\Rightarrow 2(3\alpha  + 4) = 5 + 3\alpha $$

$$3\alpha  =  - 3 \Rightarrow \alpha  =  - 1$$

also $$|Q| = {{{k^3}|I|} \over {|P|}} \Rightarrow {{{k^2}} \over 2} = {{{k^3}} \over {(20 + 12\alpha )}}$$

$$ \Rightarrow $$ $$(20 + 12\alpha ) = 2k \Rightarrow 8 = 2k \Rightarrow k = 4$$

</details>

---

### Q274. (JEE MAIN 2021 · medium)

Let M be any 3 $$ \times $$ 3 matrix with entries from the set {0, 1, 2}. The maximum number of such matrices, for which the sum of diagonal elements of M^{T}M is seven, is ________.


**Answer:** 540

<details><summary>Solution</summary>

$$\left[ {\matrix{
   a & b & c  \cr 
   d & e & f  \cr 
   g & h & i  \cr 

 } } \right]\left[ {\matrix{
   a & d & g  \cr 
   b & e & h  \cr 
   c & f & i  \cr 

 } } \right]$$

$${a^2} + {b^2} + {c^2} + {d^2} + {e^2} + {f^2} + {g^2} + {h^2} + {i^2} = 7$$

**Case I :** Seven (1's) and two (0's)

Number of such matrices = $${}^9{C_2} = 36$$

**Case II :** One (2) and three (1's) and five (0's)

Number of such matrices = $${{9!} \over {5!3!}} = 504$$

$$ \therefore $$ Total = 540

</details>

---

### Q275. (JEE ADVANCED 2021 · hard)

For any 3 $$\times$$ 3 matrix M, let | M | denote the determinant of M. Let

$$E = \left[ {\matrix{
   1 & 2 & 3  \cr 
   2 & 3 & 4  \cr 
   8 & {13} & {18}  \cr 

 } } \right]$$, $$P = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 

 } } \right]$$ and $$F = \left[ {\matrix{
   1 & 3 & 2  \cr 
   8 & {18} & {13}  \cr 
   2 & 4 & 3  \cr 

 } } \right]$$

If Q is a nonsingular matrix of order 3 $$\times$$ 3, then which of the following statements is(are) TRUE?

A. F = PEP and $${P^2} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$
B. | EQ + PFQ^{$$-$$1} | = | EQ | + | PFQ^{$$-$$1} |
C. | (EF)^{3} | > | EF |^{2}
D. Sum of the diagonal entries of P^{$$-$$1}EP + F is equal to the sum of diagonal entries of E + P^{$$-$$1}FP

**Answer:** A

<details><summary>Solution</summary>

For option (a)

$$PEP = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 

 } } \right]\left[ {\matrix{
   1 & 2 & 3  \cr 
   2 & 3 & 4  \cr 
   8 & {13} & {18}  \cr 

 } } \right]\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   1 & 2 & 3  \cr 
   8 & {13} & {18}  \cr 
   2 & 3 & 4  \cr 

 } } \right]\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 

 } } \right] = \left[ {\matrix{
   1 & 3 & 2  \cr 
   8 & {18} & {13}  \cr 
   2 & 4 & 3  \cr 

 } } \right] = F$$

and $${P^2} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 

 } } \right]\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

Hence, option (a) is correct.

For option (b)

$$\left| {EQ + PF{Q^{ - 1}}} \right| = \left| {EQ} \right| + \left| {PF{Q^{ - 1}}} \right|$$ .... (i)

$$\because$$ | E | = 0 and | F | = 0 and | Q | $$\ne$$ 0

$$\therefore$$ $$\left| {EQ} \right| = \left| E \right|\left| Q \right| = 0$$

and $$\left| {PF{Q^{ - 1}}} \right| = {{\left| P \right|\left| F \right|} \over {\left| Q \right|}} = 0$$

Let $$R = EQ + PF{Q^{ - 1}}$$ .... (ii)

$$ \Rightarrow RQ = E{Q^2} + PF = E{Q^2} + {P^2}EP = E{Q^2} + EP$$ [$$\because$$ P^{2} = I]

$$ = E({Q^2} + P)$$

$$ \Rightarrow \left| {RQ} \right| = \left| {E({Q^2} + P)} \right|$$

$$ \Rightarrow \left| R \right|\left| Q \right| = \left| E \right|\left| {{Q^2} + P} \right| = 0$$ [$$\because$$ | E | = O]

$$ \Rightarrow \left| R \right| = 0$$ (as $$\left| Q \right| \ne 0$$) ..... (iii)

From Eqs. (ii) and (iii), we get Eq. (i) is true.

Hence, option (b) is correct.

For option (c)

$$\left| {{{(EF)}^3}} \right| > {\left| {EF} \right|^2}$$

i.e. 0 > 0 which is false.

For option (d)

$$\because$$ $${P^2} = I \Rightarrow {P^{ - 1}} = P$$

$$\therefore$$ $${P^{ - 1}}FP = PFP = PPEPP = E$$

So, $$E + {P^{ - 1}}FP = E + E = 2E$$

$$ \Rightarrow Tr(E + {P^{ - 1}}FP) = Tr(2E) = 2Tr(E)$$ ..... (iv)

and $${P^{ - 1}}EP + F$$

$$ \Rightarrow PEP + F = 2PEP$$ [$$\because$$ F = PEP]

$$\therefore$$ $$Tr(2PEP) = 2Tr(PEP) = 2Tr(F) = 2Tr(E)$$ ..... (v)

From Eqs. (iv) and (v) option (d) is also correct.

</details>

---

### Q276. (JEE ADVANCED 2021 · medium)

For any 3 $$\times$$ 3 matrix M, let |M| denote the determinant of M. Let I be the 3 $$\times$$ 3 identity matrix. Let E and F be two 3 $$\times$$ 3 matrices such that (I $$-$$ EF) is invertible. If G = (I $$-$$ EF)^{$$-$$1}, then which of the following statements is (are) TRUE?

A. | FE | = | I $$-$$ FE| | FGE |
B. (I $$-$$ FE)(I + FGE) = I
C. EFG = GEF
D. (I $$-$$ FE)(I $$-$$ FGE) = I

**Answer:** A

<details><summary>Solution</summary>

$$\because$$ I $$-$$ EF = G^{$$-$$1} $$\Rightarrow$$ G $$-$$ GEF = I ..... (i)

and G $$-$$ EFG = I ..... (ii)

Clearly, GEF = EFG $$\to$$ option (c) is correct.

Also, (I $$-$$ FE) (I + FGE)

= I $$-$$ FE + FGE $$-$$ FEFGE

= I $$-$$ FE + FGE $$-$$ F(G $$-$$ I) E

= I $$-$$ FE + FGE $$-$$ FGE + FE

= I $$\to$$ option (b) is correct but option (d) is incorrect.

$$\because$$ (I $$-$$ FE) (I $$-$$ FGE) = I $$-$$ FE $$-$$ FGE + F(G $$-$$ I) E

= I $$-$$ 2FE

Now, (I $$-$$ FE) ($$-$$ FGE) = $$-$$ FE

$$\Rightarrow$$ | I $$-$$ FE | | FGE | = | FE |

$$\to$$ option (a) is correct.

</details>

---

### Q277. (JEE ADVANCED 2021 · medium)

Let $$\alpha$$, $$\beta$$ and $$\gamma$$ be real numbers such that the system of linear equations

x + 2y + 3z = $$\alpha$$

4x + 5y + 6z = $$\beta$$

7x + 8y + 9z = $$\gamma $$ $$-$$ 1

is consistent. Let | M | represent the determinant of the matrix

$$M = \left[ {\matrix{
   \alpha  & 2  & \gamma   \cr 
   \beta  & 1 & 0  \cr 
   { - 1} & 0 & 1  \cr 

 } } \right]$$

Let P be the plane containing all those ($$\alpha$$, $$\beta$$, $$\gamma$$) for which the above system of linear equations is consistent, and D be the square of the distance of the point (0, 1, 0) from the plane P.

The value of | M | is _________.


**Answer:** 1

<details><summary>Solution</summary>

$$7x + 8y + 9z - (\gamma  - 1) = A(4x + 5y + 6z - \beta ) + B(x + 2y + 3z - \alpha )$$

On equating the coefficients,

4A + B = 7 .... (i)

5A + 2B = 8 .... (ii)

and $$-$$ ($$\gamma$$ $$-$$ 1) = $$-$$ A$$\beta$$ $$-$$ $$\alpha$$B ..... (iii)

On solving Eqs. (i) and (ii), we get A = 2 and B = $$-$$1

From Eq. (iii), we get

$$-$$ $$\gamma$$ + 1 = $$-$$ 2$$\beta$$ $$-$$ $$\alpha$$($$-$$1)

$$\Rightarrow$$ $$\alpha$$ $$-$$ 2$$\beta$$ + $$\gamma$$ = 1 ..... (iv)

Now, determinant of

$$M = \left| M \right| = \left| {\matrix{
   \alpha  & 2 & \gamma   \cr 
   \beta  & 1 & 0  \cr 
   { - 1} & 0 & 1  \cr 

 } } \right| = \alpha  - 2\beta  + \gamma  = 1$$ [from Eq. (iv)]

</details>

---

### Q278. (JEE ADVANCED 2021 · medium)

Let $$\alpha$$, $$\beta$$ and $$\gamma$$ be real numbers such that the system of linear equations

x + 2y + 3z = $$\alpha$$

4x + 5y + 6z = $$\beta$$

7x + 8y + 9z = $$\gamma $$ $$-$$ 1

is consistent. Let | M | represent the determinant of the matrix

$$M = \left[ {\matrix{
   \alpha  & 2  & \gamma   \cr 
   \beta  & 1 & 0  \cr 
   { - 1} & 0 & 1  \cr 

 } } \right]$$

Let P be the plane containing all those ($$\alpha$$, $$\beta$$, $$\gamma$$) for which the above system of linear equations is consistent, and D be the square of the distance of the point (0, 1, 0) from the plane P.

The value of D is _________.


**Answer:** 1.5

<details><summary>Solution</summary>

$$7x + 8y + 9z - (\gamma  - 1) = A(4x + 5y + 6z - \beta ) + B(x + 2y + 3z - \alpha )$$

On equating the coefficients,

4A + B = 7 .... (i)

5A + 2B = 8 .... (ii)

and $$-$$ ($$\gamma$$ $$-$$ 1) = $$-$$ A$$\beta$$ $$-$$ $$\alpha$$B ..... (iii)

On solving Eqs. (i) and (ii), we get A = 2 and B = $$-$$1

From Eq. (iii), we get

$$-$$ $$\gamma$$ + 1 = $$-$$ 2$$\beta$$ $$-$$ $$\alpha$$($$-$$1)

$$\Rightarrow$$ $$\alpha$$ $$-$$ 2$$\beta$$ + $$\gamma$$ = 1 ..... (iv)

Now, determinant of

$$M = \left| M \right| = \left| {\matrix{
   \alpha  & 2 & \gamma   \cr 
   \beta  & 1 & 0  \cr 
   { - 1} & 0 & 1  \cr 

 } } \right| = \alpha  - 2\beta  + \gamma  = 1$$ [from Eq. (iv)]

Equation of plane P is given by $$x - 2y + z = 1$$

Hence, perpendicular distance of the point (0, 1, 0) from the plane 

$$P = {{\left| {0 - 2 \times 1 + 0 - 1} \right|} \over {\sqrt {{1^2} + {{( - 2)}^2} + {1^2}} }} = {{\left| 3 \right|} \over {\sqrt 6 }}$$

$$ \Rightarrow D = {\left( {{{\left| 3 \right|} \over {\sqrt 6 }}} \right)^2} = {9 \over 6} = 1.5$$

</details>

---

### Q279. (JEE MAIN 2020 · medium)

Let $$\theta  = {\pi  \over 5}$$ and $$A = \left[ {\matrix{
   {\cos \theta } & {\sin \theta }  \cr 
   { - \sin \theta } & {\cos \theta }  \cr 

 } } \right]$$. 

 If B = A + A^{4}
, then det (B) :

A. lies in (1, 2)
B. lies in (2, 3).
C. is zero.
D. is one.

**Answer:** A

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   {\cos \theta } & {\sin \theta }  \cr 
   { - \sin \theta } & {\cos \theta }  \cr 

 } } \right]$$

A^{2} = $$\left[ {\matrix{
   {\cos \theta } & {\sin \theta }  \cr 
   { - \sin \theta } & {\cos \theta }  \cr 

 } } \right]$$$$\left[ {\matrix{
   {\cos \theta } & {\sin \theta }  \cr 
   { - \sin \theta } & {\cos \theta }  \cr 

 } } \right]$$

$$ \Rightarrow $$ A^{2} = $$\left[ {\matrix{
   {\cos 2\theta } & {\sin 2\theta }  \cr 
   { - \sin 2\theta } & {\cos 2\theta }  \cr 

 } } \right]$$

Similarly, A^{n} = $$\left[ {\matrix{
   {\cos n\theta } & {\sin n\theta }  \cr 
   { - \sin n\theta } & {\cos n\theta }  \cr 

 } } \right]$$

$$ \therefore $$ B = A + A^{4}

= $$\left[ {\matrix{
   {\cos \theta } & {\sin \theta }  \cr 
   { - \sin \theta } & {\cos \theta }  \cr 

 } } \right]$$ + $$\left[ {\matrix{
   {\cos 4\theta } & {\sin 4\theta }  \cr 
   { - \sin 4\theta } & {\cos 4\theta }  \cr 

 } } \right]$$

= $$\left[ {\matrix{
   {\cos 4\theta  + \cos \theta } & {\sin 4\theta  + \sin \theta }  \cr 
   { - \sin 4\theta  - \sin \theta } & {\cos 4\theta  + \cos \theta }  \cr 

 } } \right]$$

detB = (cos4$$\theta $$ + cos$$\theta $$)^{2}
 + (sin4$$\theta $$ + sin$$\theta $$)^{2}

= cos^{2}4$$\theta $$ + cos^{2}$$\theta $$ + 2cos4$$\theta $$ cos$$\theta $$

+ sin^{2}4$$\theta $$ + sin2$$\theta $$ + 2sin4$$\theta $$ –sin$$\theta $$

= 2 + 2 ( cos4$$\theta $$ cos$$\theta $$ + sin4$$\theta $$ sin$$\theta $$)

$$ \Rightarrow $$ detB = 2 + 2 cos3$$\theta $$

at $$\theta $$ = $${\pi  \over 5}$$

detB = 2 + 2cos $${{3\pi } \over 5}$$

 = 2(1 - sin18)

= 2(1 - $${{\sqrt 5  - 1} \over 4}$$)

= 2$$\left( {{{5 - \sqrt 5 } \over 4}} \right)$$

= $${{{5 - \sqrt 5 } \over 2}}$$ $$ \simeq $$ 1.385

$$ \therefore $$ detB $$ \in $$ (1, 2)

</details>

---

### Q280. (JEE MAIN 2020 · medium)

The values of $$\lambda $$ and $$\mu $$ for which the system of linear equations

x + y + z = 2

x + 2y + 3z = 5

x + 3y + $$\lambda $$z = $$\mu $$

has infinitely many solutions are, respectively:

A. 6 and 8
B. 5 and 8
C. 5 and 7
D. 4 and 9

**Answer:** B

<details><summary>Solution</summary>

For infinite many solutions

D = D_{1} = D_{2} = D_{3} = 0

Now D = $$\left| {\matrix{
   1 & 1 & 1  \cr 
   1 & 2 & 3  \cr 
   1 & 3 & \lambda   \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ 1. (2$$\lambda $$ – 9) –1.($$\lambda $$ – 3) + 1.(3 – 2) = 0

$$ \Rightarrow $$ $$\lambda $$ = 5

Now D_{1} = $$\left| {\matrix{
   2 & 1 & 1  \cr 
   5 & 2 & 3  \cr 
   \mu  & 3 & 5  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ 2(10 – 9) –1(25 – 3$$\mu $$) + 1(15 – 2$$\mu $$) = 0

$$ \Rightarrow $$ $$\mu $$ = 8

</details>

---

### Q281. (JEE MAIN 2020 · medium)

Let m and M be respectively the minimum and maximum values of

$$\left| {\matrix{
   {{{\cos }^2}x} & {1 + {{\sin }^2}x} & {\sin 2x}  \cr 
   {1 + {{\cos }^2}x} & {{{\sin }^2}x} & {\sin 2x}  \cr 
   {{{\cos }^2}x} & {{{\sin }^2}x} & {1 + \sin 2x}  \cr 

 } } \right|$$

Then the ordered pair (m, M) is equal to :

A. (–3, –1)
B. (–4, –1)
C. (1, 3)
D. (–3, 3)

**Answer:** A

<details><summary>Solution</summary>

$$\left| {\matrix{
   {{{\cos }^2}x} & {1 + {{\sin }^2}x} & {\sin 2x}  \cr 
   {1 + {{\cos }^2}x} & {{{\sin }^2}x} & {\sin 2x}  \cr 
   {{{\cos }^2}x} & {{{\sin }^2}x} & {1 + \sin 2x}  \cr 

 } } \right|$$

R_{1} $$ \to $$ R_{1} – R_{2}, R_{2} $$ \to $$ R_{2} – R_{3}

$$\left| {\matrix{
   { - 1} & 1 & 0  \cr 
   1 & 0 & { - 1}  \cr 
   {{{\cos }^2}x} & {{{\sin }^2}x} & {1 + \sin 2x}  \cr 

 } } \right|$$

= –1(sin^{2}
x) – 1(1 + sin2x + cos^{2}
x)

= - sin2x - 2

$$ \therefore $$ minimum value when sin2x = 1

m = - 2 - 1 = -3

$$ \therefore $$ Maximum value when sin2x = –1

 M = -2 + 1 = -1

$$ \therefore $$ (m, M) = (–3, –1)

</details>

---

### Q282. (JEE MAIN 2020 · medium)

If the system of linear equations

x + y + 3z = 0

x + 3y + k^{2}z = 0

3x + y + 3z = 0

has a non-zero solution (x, y, z) for some k $$ \in $$ R,
then x + $$\left( {{y \over z}} \right)$$ is equal to :

A. 9
B. 3
C. -9
D. -3

**Answer:** D

<details><summary>Solution</summary>

x + y + 3z = 0 .....(i)

x + 3y + k^{2}z = 0  .........(ii)

3x + y + 3z = 0 ......(iii)

$$\left| {\matrix{
   1 & 1 & 3  \cr 
   1 & 3 & {{k^2}}  \cr 
   3 & 1 & 3  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ 9 + 3 + 3k^{2}
– 27 – k^{2}
– 3 = 0

$$ \Rightarrow $$ k^{2} = 9

Perform (i) – (iii),

–2x = 0 $$ \Rightarrow $$ x = 0

Now from (i),  y + 3z = 0

$$ \Rightarrow $$ $${y \over z} =  - 3$$

$$ \therefore $$ x + $$\left( {{y \over z}} \right)$$ = -3

</details>

---

### Q283. (JEE MAIN 2020 · medium)

If a + x = b + y = c + z + 1, where a, b, c, x, y, z

are non-zero distinct real numbers, then

$$\left| {\matrix{
   x & {a + y} & {x + a}  \cr 
   y & {b + y} & {y + b}  \cr 
   z & {c + y} & {z + c}  \cr 

 } } \right|$$ is equal to :

A. y(b – a)
B. y(a – b)
C. y(a – c)
D. 0

**Answer:** B

<details><summary>Solution</summary>

$$\left| {\matrix{
   x & {a + y} & {x + a}  \cr 
   y & {b + y} & {y + b}  \cr 
   z & {c + y} & {z + c}  \cr 

 } } \right|$$

C_{3} $$ \to $$ C_{3} – C_{1}

= $$\left| {\matrix{
   x & {a + y} & a  \cr 
   y & {b + y} & b  \cr 
   z & {c + y} & c  \cr 

 } } \right|$$

C_{2} $$ \to $$ C_{2} – C_{3}

= $$\left| {\matrix{
   x & y & a  \cr 
   y & y & b  \cr 
   z & y & c  \cr 

 } } \right|$$

R_{3} $$ \to $$ R_{3} – R_{1}, R_{2} $$ \to $$ R_{2} – R_{1}

= $$\left| {\matrix{
   x & y & a  \cr 
   {y - x} & 0 & {b - a}  \cr 
   {z - x} & 0 & {c - a}  \cr 

 } } \right|$$

= (–y)[(y – x) (c – a) – (b – a) (z – x)]

Given, a + x = b + y = c + z + 1

=  (–y)[(a – b) (c – a) + (a – b) (a – c – 1)]

= (–y)[(a – b) (c – a) + (a – b) (a – c) + b – a)

= –y(b – a) = y(a – b)

</details>

---

### Q284. (JEE MAIN 2020 · medium)

Let $$\lambda  \in $$ R . The system of linear equations

2x_{1}
- 4x_{2} + $$\lambda $$x_{3} = 1

x_{1} - 6x_{2} + x_{3} = 2

$$\lambda $$x_{1} - 10x_{2} + 4x_{3} = 3

is inconsistent for:

A. exactly one positive value of $$\lambda $$
B. exactly one negative value of $$\lambda $$
C. exactly two values of $$\lambda $$
D. every value of $$\lambda $$

**Answer:** B

<details><summary>Solution</summary>

D = $$\left| {\matrix{
   2 & { - 4} & \lambda   \cr 
   1 & { - 6} & 1  \cr 
   \lambda  & { - 10} & 4  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ $$\lambda $$ = 3, $$ - {2 \over 3}$$

D_{1} = $$\left| {\matrix{
   1 & { - 4} & \lambda   \cr 
   2 & { - 6} & 1  \cr 
   3 & { - 10} & 4  \cr 

 } } \right|$$

= 14 + 4(5) + $$\lambda $$(–2)

= –2$$\lambda $$ + 6

D_{2} = $$\left| {\matrix{
   2 & 1 & \lambda   \cr 
   1 & 2 & 1  \cr 
   \lambda  & 3 & 4  \cr 

 } } \right|$$

= –2($$\lambda $$ – 3)($$\lambda $$ + 1)

D_{3} = $$\left| {\matrix{
   2 & { - 4} & 1  \cr 
   1 & { - 6} & 2  \cr 
   \lambda  & { - 10} & 3  \cr 

 } } \right|$$

= – 2$$\lambda $$ + 6

When , $$\lambda $$ = 3 then

D = D_{1} = D_{2} = D_{3} = 0

$$ \Rightarrow $$ Infinite many solution

When $$\lambda $$ = $$ - {2 \over 3}$$ then D_{1}, D_{2}, D_{3} none of them is zero so equations are inconsistant.

$$ \therefore $$ $$\lambda $$ = $$ - {2 \over 3}$$

</details>

---

### Q285. (JEE MAIN 2020 · medium)

If the minimum and the maximum values of the function $$f:\left[ {{\pi  \over 4},{\pi  \over 2}} \right] \to R$$, defined by 

$$f\left( \theta  \right) = \left| {\matrix{
   { - {{\sin }^2}\theta } & { - 1 - {{\sin }^2}\theta } & 1  \cr 
   { - {{\cos }^2}\theta } & { - 1 - {{\cos }^2}\theta } & 1  \cr 
   {12} & {10} & { - 2}  \cr 

 } } \right|$$  are m and M respectively, then the ordered pair (m,M) is
equal to :

A. $$\left( {0,2\sqrt 2 } \right)$$
B. (-4, 0)
C. (-4, 4)
D. (0, 4)

**Answer:** B

<details><summary>Solution</summary>

Given 
$$f\left( \theta  \right) = \left| {\matrix{
   { - {{\sin }^2}\theta } & { - 1 - {{\sin }^2}\theta } & 1  \cr 
   { - {{\cos }^2}\theta } & { - 1 - {{\cos }^2}\theta } & 1  \cr 
   {12} & {10} & { - 2}  \cr 

 } } \right|$$

C_{1} $$ \to $$ C_{1}
 – C_{2}
, C_{3} $$ \to $$ C_{3}
 + C_{2}

= $$\left| {\matrix{
   1 & { - 1 - {{\sin }^2}\theta } & { - {{\sin }^2}\theta }  \cr 
   1 & { - 1 - {{\cos }^2}\theta } & { - {{\cos }^2}\theta }  \cr 
   2 & {10} & 8  \cr 

 } } \right|$$

C_{2} $$ \to $$ C_{2}
 – C_{3}

= $$\left| {\matrix{
   1 & { - 1} & { - {{\sin }^2}\theta }  \cr 
   1 & { - 1} & { - {{\cos }^2}\theta }  \cr 
   2 & 2 & 8  \cr 

 } } \right|$$

= 1(2cos^{2}$$\theta $$ – 8) + (8 + 2cos^{2}$$\theta $$) – 4sin^{2}$$\theta $$

= 4cos^{2}$$\theta $$ - 4cos^{2}$$\theta $$

= 4 cos 2$$\theta $$

$$\theta $$ $$ \in $$ $$\left[ {{\pi  \over 4},{\pi  \over 2}} \right]$$

$$ \Rightarrow $$ 2$$\theta $$ $$ \in $$ $$\left[ {{\pi  \over 2},{\pi  }} \right]$$

$$ \Rightarrow $$ cos 2$$\theta $$ $$ \in $$ [-1, 0]

$$ \Rightarrow $$ 4cos 2$$\theta $$ $$ \in $$ [-4, 0]

$$ \Rightarrow $$ $$f\left( \theta  \right)$$ $$ \in $$ [-4, 0]

$$ \therefore $$ (m, M) = (–4, 0)

</details>

---

### Q286. (JEE MAIN 2020 · medium)

Suppose the vectors x_{1}, x_{2} and x_{3} are the 
solutions of the system of linear equations,
 Ax = b when the vector b on the right side is equal to b_{1}, b_{2} and b_{3} respectively. if

$${x_1} = \left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right]$$, $${x_2} = \left[ {\matrix{
   0  \cr 
   2  \cr 
   1  \cr 

 } } \right]$$, $${x_3} = \left[ {\matrix{
   0  \cr 
   0  \cr 
   1  \cr 

 } } \right]$$

$${b_1} = \left[ {\matrix{
   1  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$, $${b_2} = \left[ {\matrix{
   0  \cr 
   2  \cr 
   0  \cr 

 } } \right]$$ and $${b_3} = \left[ {\matrix{
   0  \cr 
   0  \cr 
   2  \cr 

 } } \right]$$, 
then the determinant of A is equal to :

A. $${3 \over 2}$$
B. 4
C. 2
D. $${1 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

Let A = $$\left[ {\matrix{
   {{a_1}} & {{a_2}} & {{a_3}}  \cr 
   {{a_4}} & {{a_5}} & {{a_6}}  \cr 
   {{a_7}} & {{a_8}} & {{a_9}}  \cr 

 } } \right]$$

For Ax_{1} = b_{1} :

$$ \Rightarrow $$ $$\left[ {\matrix{
   {{a_1}} & {{a_2}} & {{a_3}}  \cr 
   {{a_4}} & {{a_5}} & {{a_6}}  \cr 
   {{a_7}} & {{a_8}} & {{a_9}}  \cr 

 } } \right]\left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$

$$ \therefore $$ $${a_1} + {a_2} + {a_3} = 1$$ ....(1)

$${a_4} + {a_5} + {a_6} = 0$$ ......(2)

$${a_7} + {a_8} + {a_9} = 0$$ .....(3)

For Ax_{2} = b_{2} :

$$\left[ {\matrix{
   {{a_1}} & {{a_2}} & {{a_3}}  \cr 
   {{a_4}} & {{a_5}} & {{a_6}}  \cr 
   {{a_7}} & {{a_8}} & {{a_9}}  \cr 

 } } \right]\left[ {\matrix{
   0  \cr 
   2  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   2  \cr 
   0  \cr 

 } } \right]$$

$$ \therefore $$ $$2{a_2} + {a_3} = 0$$ .....(4)

$$2{a_5} + {a_6} = 2$$ ....(5)

$$2{a_8} + {a_9} = 0$$ ....(6)

For Ax_{3} = b_{3} :

$$\left[ {\matrix{
   {{a_1}} & {{a_2}} & {{a_3}}  \cr 
   {{a_4}} & {{a_5}} & {{a_6}}  \cr 
   {{a_7}} & {{a_8}} & {{a_9}}  \cr 

 } } \right]\left[ {\matrix{
   0  \cr 
   0  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   2  \cr 

 } } \right]$$

$$ \therefore $$ $${{a_3} = 0}$$

$${{a_6} = 0}$$

$${{a_9} = 2}$$

Putting value of $${{a_3}}$$ in equation (4), we get

$${{a_2}}$$ = 0

Putting value of $${{a_6}}$$ in equation (5), we get

$${{a_5}}$$ = 1

Putting value of $${{a_9}}$$ in equation (6), we get

$${{a_8}}$$ = -1

Putting value of $${{a_2}}$$ and $${{a_3}}$$ in equation (1), we get

$${{a_1}}$$ = 1

Putting value of $${{a_5}}$$ and $${{a_6}}$$ in equation (6), we get

$${{a_4}}$$ = -1

Putting value of $${{a_5}}$$ and $${{a_6}}$$ in equation (6), we get

$${{a_4}}$$ = -1

Putting value of $${{a_8}}$$ and $${{a_9}}$$ in equation (6), we get

$${{a_7}}$$ = -1

$$ \therefore $$ A = $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   { - 1} & 1 & 0  \cr 
   { - 1} & { - 1} & 2  \cr 

 } } \right]$$

So, |A| = 2(1) = 2

</details>

---

### Q287. (JEE MAIN 2020 · medium)

If the system of equations

x+y+z=2

2x+4y–z=6

3x+2y+$$\lambda $$z=$$\mu $$

has infinitely many solutions, then

A. 2$$\lambda $$ - $$\mu $$ = 5
B. $$\lambda $$ - 2$$\mu $$ = -5
C. 2$$\lambda $$ + $$\mu $$ = 14
D. $$\lambda $$ + 2$$\mu $$ = 14

**Answer:** C

<details><summary>Solution</summary>

$$D = 0\,\left| {\matrix{
   1 & 1 & 1  \cr 
   2 & 4 & { - 1}  \cr 
   3 & 2 & \lambda   \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ $$(4\lambda  + 2) - 1(2\lambda  + 3) + 1(4 - 12) = 0$$

$$ \Rightarrow $$ $$4\lambda  + 2$$ $$ - 2\lambda  - 3$$$$ - $$8$$ = 0$$

$$ \Rightarrow $$ $$2\lambda  = 9 \Rightarrow \lambda  = {9 \over 2}$$

$${D_x} = \left| {\matrix{
   2 & 1 & 1  \cr 
   6 & 4 & { - 1}  \cr 
   \mu  & 2 & { - 9/2}  \cr 

 } } \right| = 0$$

$$ \Rightarrow \mu  = 5$$

By checking all the options we find (C) is correct 

$$2\lambda  + \mu  = 14$$

</details>

---

### Q288. (JEE MAIN 2020 · medium)

If $$A = \left[ {\matrix{
   {\cos \theta } & {i\sin \theta }  \cr 
   {i\sin \theta } & {\cos \theta }  \cr 

 } } \right]$$, $$\left( {\theta  = {\pi  \over {24}}} \right)$$

and $${A^5} = \left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right]$$, where $$i = \sqrt { - 1} $$  then which one of the following is
not true?

A. $$a$$^{2} - $$c$$^{2} = 1
B. $$0 \le {a^2} + {b^2} \le 1$$
C. $$ a$$^{2} - $$d$$^{2} = 0
D. $${a^2} - {b^2} = {1 \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

$$ \because $$ $$A = \left[ {\matrix{
   {\cos \theta } & {i\sin \theta }  \cr 
   {i\sin \theta } & {\cos \theta }  \cr 

 } } \right]$$

$$ \therefore $$ $${A^n} = \left[ {\matrix{
   {\cos \,n\theta } & {i\sin \,n\theta }  \cr 
   {i\sin \,n\theta } & {\cos \,n\theta }  \cr 

 } } \right],n \in N$$

$$ \therefore $$$${A^5} = \left[ {\matrix{
   {\cos \,5\theta } & {i\sin \,5\theta }  \cr 
   {i\sin \,5\theta } & {\cos \,5\theta }  \cr 

 } } \right] = \left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right]$$

$$ \therefore $$ $$a = \cos 5\theta ,\,b = i\sin 5\theta  = c,\,d = \cos 5\theta $$

$$ \therefore $$ $${a^2} - {b^2} = {\cos ^2}5\theta  + {\sin ^2}5\theta  = 1$$

$${a^2} - {c^2} = {\cos ^2}5\theta  + {\sin ^2}5\theta  = 1$$

$${a^2} - {d^2} = {\cos ^2}5\theta  - {\cos ^2}5\theta  = 1$$

$${a^2} + {b^2} = {\cos ^2}5\theta  - {\sin ^2}5\theta  = \cos 10\theta  = \cos {{10\pi } \over {24}}$$

and $$0 < \cos {{5\pi } \over {12}} < 1 $$

$$\Rightarrow 0 \le {a^2} + {b^2} \le 1$$

</details>

---

### Q289. (JEE MAIN 2020 · medium)

Let A be a 3 $$ \times $$ 3 matrix such that

adj A = $$\left[ {\matrix{
   2 & { - 1} & 1  \cr 
   { - 1} & 0 & 2  \cr 
   1 & { - 2} & { - 1}  \cr 

 } } \right]$$ and B = adj(adj A).

If |A| = $$\lambda $$ and |(B^{-1})^{T}| = $$\mu $$ , then the ordered pair,

(|$$\lambda $$|, $$\mu $$) is equal to :

A. (3, 81)
B. $$\left( {9,{1 \over 9}} \right)$$
C. $$\left( {3,{1 \over {81}}} \right)$$
D. $$\left( {9,{1 \over {81}}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$adj\,A = \left[ {\matrix{
   2 & { - 1} & 1  \cr 
   { - 1} & 0 & 2  \cr 
   1 & { - 2} & { - 1}  \cr 

 } } \right]$$

$$B = adj\,(adj\,A)$$

$$ = |A{|^{n - 2}}A$$

$$ = |A{|^{3 - 2}}.A$$ [As here n = 3]

$$ = |A|.A$$ .....(1)

Now, $$|adj\,A| = \left[ {\matrix{
   2 & { - 1} & 1  \cr 
   { - 1} & 0 & 2  \cr 
   1 & { - 2} & { - 1}  \cr 

 } } \right]$$

$$ =  + 2(0 + 4) + 1(1 - 2) + 1(2 - 0)$$

$$ = 8 - 1 + 2$$

$$ = 9$$

Also we know, |adj A| = |A|^{n$$-$$1}

$$ \therefore $$ Here |adj A| = |A|^{3 $$-$$ 1} = |A|^{2}

$$ \therefore $$ |A|^{2} = 9

$$ \Rightarrow $$ |A| = $$ \pm $$3

Given, |A| = $$\lambda $$

$$ \therefore $$ $$\lambda $$ = $$ \pm $$3

$$ \Rightarrow $$ |$$\lambda $$| = 3

From (1)

B = ($$ \pm $$3)A

Given, |(B^{$$-$$1})^{T}| = $$\mu $$

$$ \Rightarrow $$ |(B^{T})^{$$-$$1}| = $$\mu $$

$$ \Rightarrow $$ $${1 \over {|{B^T}|}} = \mu $$

$$ \Rightarrow $$ $${1 \over {|B|}} = \mu $$ [As |B^{T}| = |B|]

$$ \Rightarrow $$ $${1 \over {| \pm 3A|}} = \mu $$

$$ \Rightarrow $$ $${1 \over {{{\left( { \pm 3} \right)}^3}\left| A \right|}} = \mu $$ [As |KA| = K^{n} |A|]

$$ \Rightarrow {1 \over {( \pm 27)|A|}} = \mu $$

$$ \Rightarrow \mu  = {1 \over {( \pm 27)( \pm 3)}} =  \pm {1 \over {81}}$$

$$ \therefore $$ $$(|\lambda |,\,\mu ) = \left( {3,\, \pm {1 \over {81}}} \right)$$

Here correct option will be $$\left( {3,\,{1 \over {81}}} \right)$$

</details>

---

### Q290. (JEE MAIN 2020 · medium)

If $$\Delta $$ = $$\left| {\matrix{
   {x - 2} & {2x - 3} & {3x - 4}  \cr 
   {2x - 3} & {3x - 4} & {4x - 5}  \cr 
   {3x - 5} & {5x - 8} & {10x - 17}  \cr 

 } } \right|$$ =

Ax^{3} + Bx^{2} + Cx + D, then B + C is equal to :

A. -1
B. -3
C. 9
D. 1

**Answer:** B

<details><summary>Solution</summary>

$$\Delta $$ = $$\left| {\matrix{
   {x - 2} & {2x - 3} & {3x - 4}  \cr 
   {2x - 3} & {3x - 4} & {4x - 5}  \cr 
   {3x - 5} & {5x - 8} & {10x - 17}  \cr 

 } } \right|$$

R_{2} $$ \to $$ R_{2} – R_{1} 

R_{3} $$ \to $$ R_{3} – R_{2}

= $$\left| {\matrix{
   {x - 2} & {2x - 3} & {3x - 4}  \cr 
   {x - 1} & {x - 1} & {x - 1}  \cr 
   {x - 2} & {2\left( {x - 2} \right)} & {6\left( {x - 2} \right)}  \cr 

 } } \right|$$

= $$\left( {x - 1} \right)\left( {x - 2} \right)\left| {\matrix{
   {x - 2} & {2x - 3} & {3x - 4}  \cr 
   1 & 1 & 1  \cr 
   1 & 2 & 6  \cr 

 } } \right|$$

C_{1} $$ \to $$ C_{1} - C_{2}

C_{2} $$ \to $$ C_{2} - C_{3}

= $$\left( {x - 1} \right)\left( {x - 2} \right)\left| {\matrix{
   { - x + 1} & { - x + 1} & {3x - 4}  \cr 
   0 & 0 & 1  \cr 
   { - 1} & { - 4} & 6  \cr 

 } } \right|$$

= -(x - 1)(x - 2)[-4(1 - x) + 1(1 - x)]

= -(x^{2} - 3x + 2)[3x - 3]

= -3x^{3} + 9x^{2} - 6x + 3x^{2} - 9x + 6

= -3x^{3} + 12x^{2} - 15x + 6 = Ax^{3} + Bx^{2} + Cx + D

$$ \therefore $$ A = -3, B = 12, C = -15

$$ \therefore $$ B + C = 12 – 15 = – 3

</details>

---

### Q291. (JEE MAIN 2020 · medium)

Let a, b, c $$ \in $$ R be all non-zero and satisfy

a^{3} + b^{3} + c^{3} = 2. If the matrix

A = $$\left( {\matrix{
   a & b & c  \cr 
   b & c & a  \cr 
   c & a & b  \cr 

 } } \right)$$

satisfies A^{T}A = I, then a value of **abc** can be :

A. 3
B. $${1 \over 3}$$
C. -$${1 \over 3}$$
D. $${2 \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

Given, 

$${a^3} + {b^3} + {c^3} = 2$$

$${A^T}A = I$$

$$ \Rightarrow \left[ {\matrix{
   a & b & c  \cr 
   b & c & a  \cr 
   c & a & b  \cr 

 } } \right]\left[ {\matrix{
   a & b & c  \cr 
   b & c & a  \cr 
   c & a & b  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$$ \Rightarrow {a^2} + {b^2} + {c^2} = 1$$

and ab + bc + ca = 0

Now (a + b + c)^{2} = 1

$$ \Rightarrow (a + b + c) =  \pm 1$$

So, $${a^3} + {b^3} + {c^3} - 3abc$$

$$ \Rightarrow (a + b + c)\left( {{a^2} + {b^2} + {c^2} - ab - bc - ca} \right)$$

$$ \Rightarrow  \pm 1(1 - 0) = \pm 1$$

$$ \therefore 2 - 3abc =  \pm 1$$

$$ \Rightarrow 3abc = 2 \pm 1 = 3,1$$

$$ \Rightarrow abc = 1,{1 \over 3}$$

</details>

---

### Q292. (JEE MAIN 2020 · medium)

Let A = {X = (x, y, z)^{T}: PX = 0 and

x^{2} + y^{2} + z^{2} = 1} where

$$P = \left[ {\matrix{
   1 & 2 & 1  \cr 
   { - 2} & 3 & { - 4}  \cr 
   1 & 9 & { - 1}  \cr 

 } } \right]$$,

then the set A :

A. is an empty set.
B. contains more than two elements.
C. contains exactly two elements.
D. is a singleton.

**Answer:** C

<details><summary>Solution</summary>

Let $$X = \left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right]$$

PX = O

$$\left[ {\matrix{
   1 & 2 & 1  \cr 
   { - 2} & 3 & { - 4}  \cr 
   1 & 9 & { - 1}  \cr 

 } } \right]\left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$

x + 2y + z = 0........(1)

-2x + 3y – 4z = 0....(2)

x + 9y - z = 0..........(3)

from (1) & (3)

$$ \Rightarrow $$ 2x+11y =0

from (1) & (2)

$$ \Rightarrow $$ 2x + 11y = 0

from (2) & (3)

–6x –33y = 0

$$ \Rightarrow $$ 2x +11y = 0

putting value of x in (1), we get

–7y + 2z = 0

Now $${\left( {{{11y} \over 2}} \right)^2} + {y^2} + {\left( {{{7y} \over 2}} \right)^2} = 1$$

y^{2}(121 + 1 + 49) = 4

y^{2}(171) = 4

$$y =  \pm {2 \over {\sqrt {171} }}$$

$$ \Rightarrow x =  \pm {7 \over {\sqrt {171} }}$$

$$ \Rightarrow z =  \pm {{11} \over {\sqrt {171} }}$$

$$ \therefore $$ So, there are 2 solution set of (x, y, z)

</details>

---

### Q293. (JEE MAIN 2020 · medium)

Let A be a 2 $$ \times $$ 2 real matrix with entries from
{0, 1} and |A|
$$ \ne $$ 0. Consider the following two
statements :

(P) If A $$ \ne $$ I_{2}
, then |A| = –1

(Q) If |A| = 1, then tr(A) = 2,

where I_{2}
 denotes 2 $$ \times $$ 2 identity matrix and tr(A)
denotes the sum of the diagonal entries of A. Then :

A. (P) is true and (Q) is false
B. Both (P) and (Q) are false
C. Both (P) and (Q) are true
D. (P) is false and (Q) is true

**Answer:** D

<details><summary>Solution</summary>

Let A = $$\left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right]$$, where a, b, c, d $$ \in $$ {0, 1}

$$ \Rightarrow $$ |A| =  ad – bc

$$ \therefore $$ ad = 0 or 1 and bc = 0 or 1

So possible values of |A| are 1, 0 or –1

(P) If A $$ \ne $$ I_{2}
 then |A| is either 0 or –1

(Q) If |A| = 1 then ad = 1 and bc = 0

$$ \Rightarrow $$ a = d = 1 $$ \Rightarrow $$ Tr(A) = 2

</details>

---

### Q294. (JEE MAIN 2020 · medium)

Let S be the set of all $$\lambda $$ $$ \in $$ R for which the system
of linear equations

2x – y + 2z = 2

x – 2y +
$$\lambda $$z = –4

x +
$$\lambda $$y + z = 4

has no solution. Then the set S :

A. contains more than two elements.
B. contains exactly two elements.
C. is a singleton.
D. is an empty set.

**Answer:** B

<details><summary>Solution</summary>

For no solution :

$$\Delta $$ = 0 and $$\Delta $$_{1}/$$\Delta $$_{2}/$$\Delta $$_{3} $$ \ne $$ 0

$$\Delta $$ = $$\left| {\matrix{
   2 & { - 1} & 2  \cr 
   1 & { - 2} & \lambda   \cr 
   1 & \lambda  & 1  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ 2(–2 – $$\lambda $$^{2}) + 1 (1 – $$\lambda $$) + 2($$\lambda $$ + 2) = 0

$$ \Rightarrow $$ –2$$\lambda $$^{2}
+ $$\lambda $$ + 1 = 0

$$ \Rightarrow $$ $$\lambda $$ = 1, $$ - {1 \over 2}$$

When **$$\lambda $$ = 1**

2x – y + 2z = 2 ...(1)

x – 2y + z = –4 ...(2)

x + y + z = 4 ...(3)

Adding (2) and (3), we get

2x – y + 2z = 0 (contradiction) hence no solution.

$$ \therefore $$ $$\lambda $$ = 1 belongs to set S.

When $$\lambda $$ = $$ - {1 \over 2}$$

2x – y + 2z = 2 ...(1)

x – 2y $$ - {1 \over 2}$$z
 = –4 ...(2)

x $$ - {1 \over 2}$$y
 + z = 4 ...(3)

(1) and (3) contradict each other, hence no
solution.

$$ \therefore $$ $$\lambda $$ = $$ - {1 \over 2}$$ belongs to set S.

</details>

---

### Q295. (JEE MAIN 2020 · medium)

The following system of linear equations

7x + 6y – 2z = 0

3x + 4y + 2z = 0

x – 2y – 6z = 0, has

A. no solution
B. infinitely many solutions, (x, y, z) satisfying
y = 2z
C. infinitely many solutions, (x, y, z) satisfying
x = 2z
D. only the trivial solution

**Answer:** C

<details><summary>Solution</summary>

Given

7x + 6y – 2z = 0 .......(1)

3x + 4y + 2z = 0 ......(2)

x – 2y – 6z = 0 .......(3)

$$\Delta $$ = $$\left| {\matrix{
   7 & 6 & { - 2}  \cr 
   3 & 4 & 2  \cr 
   1 & { - 2} & { - 6}  \cr 

 } } \right|$$

=  7(–24 + 4) – 6(–18 – 2) – 2(–6 – 4) = 0

$$ \therefore $$ $$\Delta $$ = 0

The system of equation has infinite non-trival solution.

Also adding equation (1) and 3$$ \times $$(3), we get

10x = 20z

$$ \Rightarrow $$ x = 2z

</details>

---

### Q296. (JEE MAIN 2020 · medium)

If the matrices A = $$\left[ {\matrix{
   1 & 1 & 2  \cr 
   1 & 3 & 4  \cr 
   1 & { - 1} & 3  \cr 

 } } \right]$$,

B = adjA and
C = 3A, then $${{\left| {adjB} \right|} \over {\left| C \right|}}$$ is equal to :

A. 8
B. 2
C. 72
D. 16

**Answer:** A

<details><summary>Solution</summary>

A = $$\left[ {\matrix{
   1 & 1 & 2  \cr 
   1 & 3 & 4  \cr 
   1 & { - 1} & 3  \cr 

 } } \right]$$

$$ \Rightarrow $$ |A| = 6

$${{\left| {adjB} \right|} \over {\left| C \right|}}$$

= $${{\left| {adj\left( {adjA} \right)} \right|} \over {\left| {3A} \right|}}$$

= $${{{{\left| A \right|}^4}} \over {{3^3}\left| A \right|}}$$

= $${{{{\left| A \right|}^3}} \over {{3^3}}}$$

= $${{{6^3}} \over {{3^3}}}$$ = 8

</details>

---

### Q297. (JEE MAIN 2020 · medium)

If for some $$\alpha $$ and $$\beta $$ in R, the intersection of the
following three places

x + 4y – 2z = 1

x + 7y – 5z = b

x + 5y + $$\alpha $$z = 5

is a line in R^{3}, then $$\alpha $$ + $$\beta $$ is equal to :

A. -10
B. 0
C. 10
D. 2

**Answer:** C

<details><summary>Solution</summary>

For planes to intersect on a line there should be infinite solution of the
given system of equations.

For infinite solutions

$$\Delta $$ = $$\left| {\matrix{
   1 & 4 & { - 2}  \cr 
   1 & 7 & { - 5}  \cr 
   1 & 5 & \alpha   \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ 1(7$$\alpha $$ + 25) – 4($$\alpha $$ + 5) – 2(5 – 7) = 0

$$ \Rightarrow $$ 7$$\alpha $$ + 25 – 4$$\alpha $$ – 20 + 4 = 0

$$ \Rightarrow $$ 3$$\alpha $$ + 9 = 0

$$ \Rightarrow $$ $$\alpha $$ = -3

Also $$\Delta $$_{z} = 0

$$ \Rightarrow $$ $$\left| {\matrix{
   1 & 4 & 1  \cr 
   1 & 7 & \beta   \cr 
   1 & 5 & 5  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ 1(35 – 5$$\beta $$) – 4(5 – $$\beta $$) + 1(5 – 7) = 0

$$ \Rightarrow $$ 35 - 5$$\beta $$ - 20 + 4$$\beta $$ - 2 = 0

$$ \Rightarrow $$ $$\beta $$ = 13

$$ \therefore $$ $$\alpha $$ + $$\beta $$ = -3 + 13 = 10

</details>

---

### Q298. (JEE MAIN 2020 · medium)

The system of linear equations

$$\lambda $$x + 2y + 2z = 5

2$$\lambda $$x + 3y + 5z = 8

4x + $$\lambda $$y + 6z = 10 has

A. a unique solution when $$\lambda $$ = –8
B. no solution when $$\lambda $$ = 2
C. infinitely many solutions when $$\lambda $$ = 2
D. no solution when $$\lambda $$ = 8

**Answer:** B

<details><summary>Solution</summary>

$$\Delta $$ = $$\left| {\matrix{
   \lambda  & 2 & 2  \cr 
   {2\lambda } & 3 & 5  \cr 
   4 & \lambda  & 6  \cr 

 } } \right|$$

=  $$\lambda $$ ( 18 – 5$$\lambda $$) – 2(12$$\lambda $$ – 20) + 2(2$$\lambda $$^{2}
 – 12)

= 18$$\lambda $$ – 5$$\lambda $$^{2}
 – 24$$\lambda $$ + 40 + 4$$\lambda $$^{2}
 – 24

= – $$\lambda $$^{2}
 – 6$$\lambda $$ + 16

= – ($$\lambda $$ + 8)($$\lambda $$ – 2)

For no solutions $$\lambda $$ = 0 $$ \Rightarrow $$ $$\lambda $$ = – 8, $$\lambda $$ = 2

when $$\lambda $$ = 2

$$\Delta $$_{x} = $$\left| {\matrix{
   5 & 2 & 2  \cr 
   8 & 3 & 5  \cr 
   {10} & 2 & 6  \cr 

 } } \right|$$

= 5 (18 – 10) – 2 (48 – 50) + 2 (16 – 30) 

= 40 + 4 – 28 $$ \ne $$ 0

So no solution for $$\lambda $$ = 2

</details>

---

### Q299. (JEE MAIN 2020 · medium)

If $$A = \left( {\matrix{
   2 & 2  \cr 
   9 & 4  \cr 

 } } \right)$$ and $$I = \left( {\matrix{
   1 & 0  \cr 
   0 & 1  \cr 

 } } \right)$$ then 10A^{–1} is
equal to :

A. 6I – A
B. 4I – A
C. A – 6I
D. A – 4I

**Answer:** C

<details><summary>Solution</summary>

According to Cayley Hamilton equation

|A – $$\lambda $$I| = 0

$$ \Rightarrow $$ $$\left| {\matrix{
   {2 - \lambda } & 2  \cr 
   9 & {4 - \lambda }  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ (2 – $$\lambda $$)(4 – $$\lambda $$) – 18 = 0

$$ \Rightarrow $$ 8 – 2$$\lambda $$ – 4$$\lambda $$ + $$\lambda $$^{2}
 – 18 = 0

$$ \Rightarrow $$ $$\lambda $$^{2}
 – 6$$\lambda $$ – 10 = 0

$$ \therefore $$ A^{2}
 – 6A– 10 = 0

$$ \Rightarrow $$ A^{–1}(A^{2}) – 6A^{–1}A – 10A^{–1} = 0

$$ \Rightarrow $$ A – 6I – 10A^{–1} = 0

$$ \Rightarrow $$ 10A^{–1} = A – 6I

</details>

---

### Q300. (JEE MAIN 2020 · medium)

For which of the following ordered pairs ($$\mu $$, $$\delta $$),
the system of linear equations

x + 2y + 3z = 1

3x + 4y + 5z = $$\mu $$

4x + 4y + 4z = $$\delta $$

is inconsistent ?

A. (1, 0)
B. (4, 3)
C. (4, 6)
D. (3, 4)

**Answer:** B

<details><summary>Solution</summary>

For inconsistent system we need

$$\Delta $$ = 0 and atleast one of $$\Delta $$x, $$\Delta $$y, $$\Delta $$z $$ \ne $$ 0

$$ \therefore $$ $$\Delta $$ = $$\left| {\matrix{
   1 & 2 & 3  \cr 
   3 & 4 & 5  \cr 
   4 & 4 & 4  \cr 

 } } \right|$$ = 0

$$\Delta $$_{x} = $$\left| {\matrix{
   1 & 2 & 3  \cr 
   \mu  & 4 & 5  \cr 
   \delta  & 4 & 4  \cr 

 } } \right|$$

= (-4) - 2($$\mu $$ - 5$$\delta $$) + 3(4$$\mu $$ - 4$$\delta $$)

$$ \Rightarrow $$ 2$$\mu $$ $$ \ne $$ $$\delta $$ + 2   ....(1)

Only ($$\mu $$, $$\delta $$) = (4, 3) does satisfy the equation (1).

</details>

---

### Q301. (JEE MAIN 2020 · medium)

Let A = [a_{ij}] and B = [b_{ij}] be two 3 × 3 real matrices such that b_{ij} = (3)^{(i+j-2)}a_{ji}, where i, j = 1, 2, 3.
If the determinant of B is 81, then the determinant of A is:

A. 3
B. $${1 \over 3}$$
C. $${1 \over 9}$$
D. $${1 \over {81}}$$

**Answer:** C

<details><summary>Solution</summary>

|B| = $$\left| {\matrix{
   {{b_{11}}} & {{b_{12}}} & {{b_{13}}}  \cr 
   {{b_{21}}} & {{b_{22}}} & {{b_{23}}}  \cr 
   {{b_{31}}} & {{b_{32}}} & {{b_{33}}}  \cr 

 } } \right|$$

= $$\left| {\matrix{
   {{3^0}{a_{11}}} & {{3^1}{a_{12}}} & {{3^2}{a_{13}}}  \cr 
   {{3^1}{a_{21}}} & {{3^2}{a_{22}}} & {{3^3}{a_{23}}}  \cr 
   {{3^2}{a_{31}}} & {{3^3}{a_{32}}} & {{3^4}{a_{33}}}  \cr 

 } } \right|$$

= $${3.3^2}\left| {\matrix{
   {{a_{11}}} & {{3^1}{a_{12}}} & {{3^2}{a_{13}}}  \cr 
   {{a_{21}}} & {{3^1}{a_{22}}} & {{3^2}{a_{23}}}  \cr 
   {{a_{31}}} & {{3^1}{a_{32}}} & {{3^2}{a_{33}}}  \cr 

 } } \right|$$

= $${3.3^2}{.3.3^2}\left| {\matrix{
   {{a_{11}}} & {{a_{12}}} & {{a_{13}}}  \cr 
   {{a_{21}}} & {{a_{22}}} & {{a_{23}}}  \cr 
   {{a_{31}}} & {{a_{32}}} & {{a_{33}}}  \cr 

 } } \right|$$

= 3^{6}.|A|

$$ \therefore $$ 3^{6}.|A| = 81

$$ \Rightarrow $$ |A| = $${1 \over 9}$$

</details>

---

### Q302. (JEE MAIN 2020 · medium)

Let $$\alpha $$ be a root of the equation x^{2} + x + 1 = 0 and the 
matrix A = $${1 \over {\sqrt 3 }}\left[ {\matrix{
   1 & 1 & 1  \cr 
   1 & \alpha  & {{\alpha ^2}}  \cr 
   1 & {{\alpha ^2}} & {{\alpha ^4}}  \cr 

 } } \right]$$

  then the matrix
A^{31} is equal to

A. A^{2}
B. A
C. I_{3}
D. A^{3}

**Answer:** D

<details><summary>Solution</summary>

x^{2} + x + 1 = 0

$$ \Rightarrow $$ x = $${{ - 1 + i\sqrt 3 } \over 2}$$ = $$\omega $$ or $${{ - 1 - i\sqrt 3 } \over 2}$$ = $${\omega ^2}$$

Let $$\alpha $$ = $$\omega $$

$$ \therefore $$ A = $${1 \over {\sqrt 3 }}\left[ {\matrix{
   1 & 1 & 1  \cr 
   1 & \omega  & {{\omega ^2}}  \cr 
   1 & {{\omega ^2}} & {{\omega ^4}}  \cr 

 } } \right]$$

A^{2} = $${1 \over 3}\left[ {\matrix{
   3 & 0 & 0  \cr 
   0 & 0 & 3  \cr 
   0 & 3 & 0  \cr 

 } } \right]$$ = $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 

 } } \right]$$

Now A^{4} = $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$ = I

$$ \therefore $$ A^{31} = A^{28}A^{3} = A^{3}

</details>

---

### Q303. (JEE MAIN 2020 · medium)

If the system of linear equations

2x + 2ay + az = 0

2x + 3by + bz = 0

2x + 4cy + cz = 0,

where a, b, c $$ \in $$ R are non-zero distinct; has a non-zero solution, then:

A. $${1 \over a},{1 \over b},{1 \over c}$$ are in A.P.
B. a + b + c = 0
C. a, b, c are in G.P.
D. a,b,c are in A.P.

**Answer:** A

<details><summary>Solution</summary>

For non-zero solution

$$\left| {\matrix{
   2 & {2a} & a  \cr 
   2 & {3b} & b  \cr 
   2 & {4c} & c  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ $$\left| {\matrix{
   1 & {2a} & a  \cr 
   0 & {3b - 2a} & {b - a}  \cr 
   0 & {4c - 2a} & {c - a}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$  (3b – 2a) (c –a) – (b – a) (4c – 2a) = 0

$$ \Rightarrow $$ 2ac = bc + ab

$$ \Rightarrow $$ $${2 \over b} = {1 \over a} + {1 \over c}$$

$$ \therefore $$ $${1 \over a},{1 \over b},{1 \over c}$$ are in A.P.

</details>

---

### Q304. (JEE MAIN 2020 · medium)

The sum of distinct values of $$\lambda $$ for which the
system of equations

$$\left( {\lambda  - 1} \right)x + \left( {3\lambda  + 1} \right)y + 2\lambda z = 0$$
$$\left( {\lambda  - 1} \right)x + \left( {4\lambda  - 2} \right)y + \left( {\lambda  + 3} \right)z = 0$$
$$2x + \left( {3\lambda  + 1} \right)y + 3\left( {\lambda  - 1} \right)z = 0$$

has non-zero solutions, is ________ .


**Answer:** 3

<details><summary>Solution</summary>

$$\left| {\matrix{
   {\lambda  - 1} & {3\lambda  + 1} & {2\lambda }  \cr 
   {\lambda  - 1} & {4\lambda  - 2} & {\lambda  + 3}  \cr 
   2 & {3\lambda  + 1} & {3\left( {\lambda  - 1} \right)}  \cr 

 } } \right|$$ = 0

R_{2} $$ \to $$ R_{2}
 – R_{1}

R_{3} $$ \to $$ R_{3}
 – R_{1}

$$\left| {\matrix{
   {\lambda  - 1} & {3\lambda  + 1} & {2\lambda }  \cr 
   0 & {\lambda  - 3} & { - \lambda  + 3}  \cr 
   {3 - \lambda } & 0 & {\lambda  - 3}  \cr 

 } } \right| = 0$$

C_{1} $$ \to $$ C_{1}
 + C_{3}

$$\left| {\matrix{
   {3\lambda  - 1} & {3\lambda  + 1} & {2\lambda }  \cr 
   { - \lambda  + 3} & {\lambda  - 3} & { - \lambda  + 3}  \cr 
   0 & 0 & {\lambda  - 3}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ ($$\lambda $$ - 3) [(3$$\lambda $$ - 1) ($$\lambda $$ - 3) – (3 – $$\lambda $$) (3$$\lambda $$ + 1)] = 0

$$ \Rightarrow $$ ($$\lambda $$ – 3) [3$$\lambda $$^{2}
 – 10$$\lambda $$ + 3 –(8$$\lambda $$ –3$$\lambda $$^{2}
 + 3)] = 0

$$ \Rightarrow $$ ($$\lambda $$ – 3) (6$$\lambda $$^{2}
 – 18$$\lambda $$) = 0

$$ \Rightarrow $$ (6$$\lambda $$) ($$\lambda $$ – 3)^{2} = 0

$$ \Rightarrow $$ $$\lambda $$ = 0, 3

$$ \therefore $$ sum of values of $$\lambda $$ = 0 + 3 = 3

</details>

---

### Q305. (JEE MAIN 2020 · medium)

If the system of equations

x - 2y + 3z = 9

2x + y + z = b

x - 7y + az = 24, 
has infinitely many solutions, then a - b is equal to.........


**Answer:** 5

<details><summary>Solution</summary>

D = 0

$$\left| {\matrix{
   1 & { - 2} & 3  \cr 
   2 & 1 & 1  \cr 
   1 & { - 7} & a  \cr 

 } } \right| = 0$$

$$1(a + 7) + 2(2a - 1) + 3( - 14 - 1) = 0$$

$$a + 7 + 4a - 2 - 45 = 0$$

$$5a = 40$$

$$a = 8$$

$${D_1} = \left| {\matrix{
   9 & { - 2} & 3  \cr 
   b & 1 & 1  \cr 
   {24} & { - 7} & 8  \cr 

 } } \right| = 0$$

$$ \Rightarrow 9(8 + 7) + 2(8b - 24) + 3( - 7b - 24) = 0$$

$$ \Rightarrow 135 + 16b - 48 - 21b - 72 = 0$$

$$ \Rightarrow $$ $$15 = 5b$$

$$ \Rightarrow b = 3$$

$$a - b = 5$$

</details>

---

### Q306. (JEE MAIN 2020 · medium)

Let S be the set of all integer solutions, (x, y, z),
of the system of equations

x – 2y + 5z = 0

–2x + 4y + z = 0

–7x + 14y + 9z = 0

such that 15 $$ \le $$ x^{2}
 + y^{2}
 + z^{2} $$ \le $$ 150. Then, the
number of elements in the set S is equal to
______ .


**Answer:** 8

<details><summary>Solution</summary>

$$x - 2y + 5z = 0$$ ....(1)

$$ - 2x + 4y + z = 0$$ .....(2)

$$ - 7x + 14y + 9z = 0$$ ....(3)

2.(1) + (2) we get z = 0, x = 2y

15 $$ \le $$ 4y^{2} + y^{2} $$ \le $$ 150

$$ \Rightarrow $$ 3 $$ \le $$ y^{2} $$ \le $$ 30

$$y \in \left[ { - \sqrt {30} , - \sqrt 3 } \right] \cup \left[ {\sqrt 3 ,\sqrt {30} } \right]$$

$$y =  \pm 2,\, \pm 3,\, \pm 4,\, \pm 5$$

$$ \therefore $$ no. of integer's in S is 8

</details>

---

### Q307. (JEE MAIN 2020 · medium)

Let A = $$\left[ {\matrix{
   x & 1  \cr 
   1 & 0  \cr 

 } } \right]$$, x $$ \in $$ R and A^{4} = [a_{ij}].

If
a_{11} = 109, then a_{22} is equal to _______ .


**Answer:** 10

<details><summary>Solution</summary>

$${A^2} = \left[ {\matrix{
   x & 1  \cr 
   1 & 0  \cr 

 } } \right]\left[ {\matrix{
   x & 1  \cr 
   1 & 0  \cr 

 } } \right] = \left[ {\matrix{
   {{x^2} + 1} & x  \cr 
   x & 1  \cr 

 } } \right]$$

$${A^4} = \left[ {\matrix{
   {{x^2} + 1} & x  \cr 
   x & 1  \cr 

 } } \right]\left[ {\matrix{
   {{x^2} + 1} & x  \cr 
   x & 1  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   {{{({x^2} + 1)}^2} + {x^2}} & {x({x^2} + 1) + x}  \cr 
   {x({x^2} + 1) + x} & {{x^2} + 1}  \cr 

 } } \right]$$

Given $${({x^2} + 1)^2} + {x^2} = 109$$

Let $${x^2} + 1$$ = t

$${t^2} + t - 1 = 109$$

$$ \Rightarrow $$ (t $$ - $$ 10) (t + 11) = 0

$$ \therefore $$ t = 10 = x^{2} + 1 = a_{22}

</details>

---

### Q308. (JEE MAIN 2020 · medium)

The number of all 3 × 3 matrices A, with
enteries from the set {–1, 0, 1} such that the sum
of the diagonal elements of AA^{T} is 3, is


**Answer:** 672

<details><summary>Solution</summary>

Let A = $$\left[ {\matrix{
   {{a_{11}}} & {{a_{12}}} & {{a_{13}}}  \cr 
   {{a_{21}}} & {{a_{22}}} & {{a_{23}}}  \cr 
   {{a_{31}}} & {{a_{32}}} & {{a_{33}}}  \cr 

 } } \right]$$

$$ \therefore $$ A^{T} = $$\left[ {\matrix{
   {{a_{11}}} & {{a_{21}}} & {{a_{31}}}  \cr 
   {{a_{12}}} & {{a_{22}}} & {{a_{32}}}  \cr 
   {{a_{13}}} & {{a_{23}}} & {{a_{33}}}  \cr 

 } } \right]$$

diagonal elements of AA^{T}
 are $$a_{11}^2 + a_{12}^2 + a_{13}^2$$
, 
$$a_{21}^2 + a_{22}^2 + a_{23}^2$$
, $$a_{31}^2 + a_{32}^2 + a_{33}^2$$

Given Sum = ($$a_{11}^2 + a_{12}^2 + a_{13}^2$$) + 
($$a_{21}^2 + a_{22}^2 + a_{23}^2$$) + ($$a_{31}^2 + a_{32}^2 + a_{33}^2$$) = 3

This is only possible when  three enteries must be either 1 or – 1 and all other six enteries are 0.

$$ \therefore $$ Number of matrices = ^{9}C_{3} $$ \times $$ 2 $$ \times $$ 2 $$ \times $$ 2

= 672

</details>

---

### Q309. (JEE MAIN 2020 · medium)

If the system of linear equations,

x + y + z = 6

x + 2y + 3z = 10

3x + 2y + $$\lambda $$z = $$\mu $$

has more than two solutions, then $$\mu $$ - $$\lambda $$^{2}
 is equal to ______.


**Answer:** 13

<details><summary>Solution</summary>

Given system of equation more than
2 solutions.
Hence system of equation has infinite many
solution.

$$ \therefore $$ $$\Delta $$ = $$\Delta $$_{1} = $$\Delta $$_{2} = $$\Delta $$_{3} = 0

$$\Delta $$ = $$\left| {\matrix{
   1 & 1 & 1  \cr 
   1 & 2 & 3  \cr 
   3 & 2 & \lambda   \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$ 1(2λ – 6) – 1(λ – 9) + 1(– 4) = 0

$$ \Rightarrow $$ 2λ – 6 – λ + 9 – 4 = 0

$$ \Rightarrow $$ λ = 1

$$\Delta $$_{1} = $$\left| {\matrix{
   6 & 1 & 1  \cr 
   {10} & 2 & 3  \cr 
   \mu  & 2 & \lambda   \cr 

 } } \right|$$ = 0

 6(2λ – 6) – 1(10λ – 3μ) + 1(20 – 2μ) = 0

$$ \Rightarrow $$ 12λ – 36 – 10λ + 3μ + 20 – 2μ = 0

$$ \Rightarrow $$ 2λ + μ = 16

$$ \Rightarrow $$ 2 + μ = 16

$$ \Rightarrow $$ $$\mu $$ = 14

 $$ \therefore $$ $$\mu $$ - $$\lambda $$^{2} = 14 - 1 = 13

</details>

---

### Q310. (JEE ADVANCED 2020 · medium)

Let M be a 3 $$ \times $$ 3 invertible matrix with real entries and let I denote the 3 $$ \times $$ 3 identity matrix. If M^{$$-$$1} = adj(adj M), then which of the following statements is/are ALWAYS TRUE?

A. M = I
B. det M = 1
C. M^{2} = I
D. (adj M)^{2} = I

**Answer:** B

<details><summary>Solution</summary>

It is given that matrix M be a 3 $$ \times $$ 3 invertible matrix, such that

M^{$$-$$1} = adj(adj M) $$ \Rightarrow $$ M^{$$-$$1} = |M| M

($$ \because $$ for a matrix A of order 'n' adj(adjA) = |A|^{n$$-$$2} A}

$$ \Rightarrow $$ M^{$$-$$1} M = |M|M^{2} $$ \Rightarrow $$ M^{2}|M| = I .....(i)

$$ \because $$ det(M^{2} |M|) = det(I) = 1

$$ \Rightarrow $$ |M|^{3}|M|^{2} = 1 $$ \Rightarrow $$ |M| = 1 .....(ii)

from Eqs. (i) and (ii), we get

M^{2} = I

As, adj M = |M|M^{$$-$$1} = M

$$ \Rightarrow $$ (adj M)^{2} = M^{2} (adj M)^{2} = I

</details>

---

### Q311. (JEE ADVANCED 2020 · medium)

The trace of a square matrix is defined to be the sum of its diagonal entries. If A is a 2 $$ \times $$ 2 matrix such that the trace of A is 3 and the trace of A^{3} is $$-$$18, then the value of the determinant of A is .............


**Answer:** 5

<details><summary>Solution</summary>

Let a square matrix 'A' of order 2 $$ \times $$ 2, such that t_{r}(A) = 3, is

$$A = \left[ {\matrix{
   x & y  \cr 
   z & {3 - x}  \cr 

 } } \right]$$

So, $${A^2} = \left[ {\matrix{
   x & y  \cr 
   z & {3 - x}  \cr 

 } } \right]\left[ {\matrix{
   x & y  \cr 
   z & {3 - x}  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   {{x^2} + yz} & {xy + 3y - xy}  \cr 
   {xz + 3z - xz} & {yz + {{(3 - x)}^2}}  \cr 

 } } \right]$$

$$ \therefore $$ $${A^3} = \left[ {\matrix{
   {{x^2} + yz} & {3y}  \cr 
   { + 3z} & {yz + 9 + {x^2} - 6x}  \cr 

 } } \right]\left[ {\matrix{
   x & y  \cr 
   z & {3 - x}  \cr 

 } } \right]$$

$$ \because $$ $${t_r}({A^3}) = {x^3} + xyz + 3yz + 3yz + 3yz - xyz + 27 - 9x + 3{x^2} - {x^3} - 18x + 6{x^2}$$

$$ = 9yz + 27 - 27x + 9{x^2} =  - 18$$ (given)

$$ \Rightarrow yz + 3 - 3x + {x^2} =  - 2$$

$$ \Rightarrow 3x - {x^2} - yz = 5$$

$$ \because $$ $$|A|\, = \,\left[ {\matrix{
   x & y  \cr 
   z & {3 - x}  \cr 

 } } \right]$$

$$ = 3x - {x^2} - yz = 5$$

</details>

---

### Q312. (JEE MAIN 2019 · medium)

A value of $$\theta  \in \left( {0,{\pi  \over 3}} \right)$$, for which

$$\left| {\matrix{
   {1 + {{\cos }^2}\theta } & {{{\sin }^2}\theta } & {4\cos 6\theta }  \cr 
   {{{\cos }^2}\theta } & {1 + {{\sin }^2}\theta } & {4\cos 6\theta }  \cr 
   {{{\cos }^2}\theta } & {{{\sin }^2}\theta } & {1 + 4\cos 6\theta }  \cr 

 } } \right| = 0$$, is :

A. $${\pi  \over {18}}$$
B. $${\pi  \over {9}}$$
C. $${{7\pi } \over {24}}$$
D. $${{7\pi } \over {36}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\left| {\matrix{
   {1 + {{\cos }^2}\theta } & {{{\sin }^2}\theta } & {4\cos 6\theta }  \cr 
   {{{\cos }^2}\theta } & {1 + {{\sin }^2}\theta } & {4\cos 6\theta }  \cr 
   {{{\cos }^2}\theta } & {{{\sin }^2}\theta } & {1 + 4\cos 6\theta }  \cr 

 } } \right| = 0$$

R_{1} $$ \to $$ R_{1} - R_{2}, R_{2} $$ \to $$ R_{2} - _{R3}

$$ \Rightarrow \left| {\matrix{
   1 & { - 1} & 0  \cr 
   0 & 1 & { - 1}  \cr 
   {{{\cos }^2}\theta } & {{{\sin }^2}\theta } & {1 + 4\cos 6\theta }  \cr 

 } } \right| = 0$$

C_{2} $$ \to $$ C_{2} + C_{1}

$$ \Rightarrow \left| {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & { - 1}  \cr 
   {{{\cos }^2}\theta } & 1 & {1 + 4\cos 6\theta }  \cr 

 } } \right| = 0$$

$$ \Rightarrow 1 + 4\cos 6\theta  + 1 = 0$$

$$ \Rightarrow 2\cos 6\theta  =  - 1 \Rightarrow \cos 6\theta  =  - {1 \over 2}$$ = $$\cos {{2\pi } \over 3}$$

$$ \Rightarrow 6\theta  = 2n\pi  \pm {{2\pi } \over 3}$$

$$ \Rightarrow \theta  = {{n\pi } \over 3} \pm {\pi  \over 9}\,\,\,n \in 1$$

$$ \Rightarrow \theta  = {\pi  \over 9},{{2\pi } \over 9},{{4\pi } \over 9}$$

</details>

---

### Q313. (JEE MAIN 2019 · medium)

If $$B = \left[ {\matrix{
   5 & {2\alpha } & 1  \cr 
   0 & 2 & 1  \cr 
   \alpha  & 3 & { - 1}  \cr 

 } } \right]$$ is the inverse of a 3 × 3 matrix A, then the sum of all values of $$\alpha $$ for which
det(A) + 1 = 0, is :

A. 2
B. - 1
C. 0
D. 1

**Answer:** D

<details><summary>Solution</summary>

Given |A| + 1 = 0

$$ \Rightarrow $$ |A| = -1

$$\left| B \right| = \left| {{A^{ - 1}}} \right| = {1 \over {\left| A \right|}} =  - 1$$

$$\left| {\matrix{
   5 & {2\alpha } & 1  \cr 
   0 & 2 & 1  \cr 
   \alpha  & 3 & { - 1}  \cr 

 } } \right| $$ = -1

$$ \Rightarrow $$ $$ 5( - 2 - 3) + 2\alpha (\alpha ) + 1( - 2\alpha ) =  - 1$$

$$ \Rightarrow $$ $$2{\alpha ^2} - 2\alpha  - 24 = 0$$

$$ \therefore $$ sum of value of $$\alpha $$ = $${{ - ( - 2)} \over 2} = 1$$

</details>

---

### Q314. (JEE MAIN 2019 · medium)

If A is a symmetric matrix and B is a skew-symmetric matrix such that A + B = $$\left[ {\matrix{
   2 & 3  \cr 
   5 & { - 1}  \cr 

 } } \right]$$, then AB is equal
to :

A. $$\left[ {\matrix{
   4 & { - 2}  \cr 
   1 & { - 4}  \cr 

 } } \right]$$
B. $$\left[ {\matrix{
   { - 4} & { - 2}  \cr 
   { - 1} & 4  \cr 

 } } \right]$$
C. $$\left[ {\matrix{
   { - 4} & 2  \cr 
   1 & 4  \cr 

 } } \right]$$
D. $$\left[ {\matrix{
   4 & { - 2}  \cr 
   { - 1} & { - 4}  \cr 

 } } \right]$$

**Answer:** D

<details><summary>Solution</summary>

$$A + B = \left[ {\matrix{
   2 & 3  \cr 
   5 & { - 1}  \cr 

 } } \right] = P(say)$$

Now $$A = {{P + {P^T}} \over 2}\& B = {{P - {P^T}} \over 2}$$

So $$A = {1 \over 2}\left( {\left[ {\matrix{
   2 & 3  \cr 
   5 & { - 1}  \cr 

 } } \right] + \left[ {\matrix{
   2 & 5  \cr 
   3 & { - 1}  \cr 

 } } \right]} \right) = \left[ {\matrix{
   2 & 4  \cr 
   4 & { - 1}  \cr 

 } } \right]$$

$$B = {1 \over 2}\left( {\left[ {\matrix{
   2 & 3  \cr 
   5 & { - 1}  \cr 

 } } \right] - \left[ {\matrix{
   2 & 5  \cr 
   3 & { - 1}  \cr 

 } } \right]} \right) = \left[ {\matrix{
   0 & { - 1}  \cr 
   1 & 0  \cr 

 } } \right]$$

So $$AB = \left( {\left[ {\matrix{
   2 & 4  \cr 
   4 & { - 1}  \cr 

 } } \right]\left[ {\matrix{
   0 & { - 1}  \cr 
   1 & 0  \cr 

 } } \right]} \right) = \left[ {\matrix{
   4 & { - 2}  \cr 
   { - 1} & { - 4}  \cr 

 } } \right]$$

</details>

---

### Q315. (JEE MAIN 2019 · medium)

Let $$\lambda $$ be a real number for which the system of linear equations x + y + z = 6, 4x + $$\lambda $$y – $$\lambda $$z = $$\lambda $$ – 2,
3x + 2y – 4z = – 5 has infinitely many solutions. Then $$\lambda $$ is a root of the quadratic equation:

A. $$\lambda $$^{2} + $$\lambda $$ - 6 = 0
B. $$\lambda $$^{2} - $$\lambda $$ - 6 = 0
C. $$\lambda $$^{2} - 3$$\lambda $$ - 4 = 0
D. $$\lambda $$^{2} + 3$$\lambda $$ - 4 = 0

**Answer:** B

<details><summary>Solution</summary>

$$\Delta  = 0$$

$$\left| {\matrix{
   1 & 1 & 1  \cr 
   4 & \lambda  & { - \lambda }  \cr 
   3 & 2 & { - 4}  \cr 

 } } \right| = 0$$

On solving we get $$\lambda $$ = 3

</details>

---

### Q316. (JEE MAIN 2019 · medium)

The sum of the real roots of the equation

$$\left| {\matrix{
   x & { - 6} & { - 1}  \cr 
   2 & { - 3x} & {x - 3}  \cr 
   { - 3} & {2x} & {x + 2}  \cr 

 } } \right| = 0$$, is equal to :

A. - 4
B. 0
C. 1
D. 6

**Answer:** B

<details><summary>Solution</summary>

x(-3x $$ \times $$ (x + 2) - 2x(x - 3)) + (– 6) (2(x + 2) + 3 (x – 3)) + (–1) (4x + 3 (–3x))

$$ \Rightarrow $$ – 5x^{3} + 30x –30 + 5x = 0

$$ \Rightarrow $$ x^{3} – 7x + 6 = 0

$$ \therefore $$ sum of roots = 0

</details>

---

### Q317. (JEE MAIN 2019 · medium)

If the system of linear equations

x + y + z = 5

x + 2y + 2z = 6

x + 3y + $$\lambda $$z = $$\mu $$, ($$\lambda $$, $$\mu $$ $$ \in $$ R), has infinitely many solutions, then the value of $$\lambda $$ + $$\mu $$ is :

A. 10
B. 9
C. 7
D. 12

**Answer:** A

<details><summary>Solution</summary>

x + y + z = 5

x + 2y + 2z = 6

x + 3y + $$\lambda $$z = $$\mu $$ have infinite solution

$$\Delta $$ = 0, $$\Delta $$x = $$\Delta $$y = $$\Delta $$z = 0

$$\Delta  = \left| {\matrix{
   1 & 1 & 1  \cr 
   1 & 2 & 2  \cr 
   1 & 3 & \lambda   \cr 

 } } \right| = 0$$

$$ \Rightarrow 1(2\lambda  - 6) - 1(\lambda  - 2) + 1(3 - 2) = 0$$

$$ \Rightarrow 2\lambda  - 6 - \lambda  + 2 + 1 = 0$$

$$ \Rightarrow \lambda  = 3$$

Now, $$\Delta x = \left| {\matrix{
   5 & 1 & 1  \cr 
   6 & 2 & 2  \cr 
   \mu  & 3 & 3  \cr 

 } } \right| = 0$$,

 $$\Delta $$y = $$\left| {\matrix{
   1 & 5 & 1  \cr 
   1 & 6 & 2  \cr 
   1 & \mu  & 3  \cr 

 } } \right| = 0$$

$$ \Rightarrow \left| {\matrix{
   1 & 5 & 1  \cr 
   0 & 1 & 1  \cr 
   0 & {\mu  - 5} & 2  \cr 

 } } \right| = 0$$

$$ \Rightarrow \mu  = 7$$

$$\Delta z = \left| {\matrix{
   1 & 1 & 5  \cr 
   1 & 2 & 6  \cr 
   1 & 3 & \mu   \cr 

 } } \right| = \left| {\matrix{
   1 & 1 & 5  \cr 
   0 & { - 1} & { - 1}  \cr 
   0 & 2 & {\mu  - 5}  \cr 

 } } \right|$$

$$ \Rightarrow 1(5 - \mu  + 2) = 0$$

$$ \Rightarrow \mu  = 7$$

So, $$\lambda  + \mu  = 10$$

</details>

---

### Q318. (JEE MAIN 2019 · medium)

If $${\Delta _1} = \left| {\matrix{
   x & {\sin \theta } & {\cos \theta }  \cr 
   { - \sin \theta } & { - x} & 1  \cr 
   {\cos \theta } & 1 & x  \cr 

 } } \right|$$ and 

$${\Delta _2} = \left| {\matrix{
   x & {\sin 2\theta } & {\cos 2\theta }  \cr 
   { - \sin 2\theta } & { - x} & 1  \cr 
   {\cos 2\theta } & 1 & x  \cr 

 } } \right|$$, $$x \ne 0$$ ;

 then for all $$\theta  \in \left( {0,{\pi  \over 2}} \right)$$ :

A. $${\Delta _1} - {\Delta _2}$$ =  x (cos 2$$\theta $$ – cos 4$$\theta $$)
B. $${\Delta _1} + {\Delta _2}$$ = - 2x^{3}
C. $${\Delta _1} + {\Delta _2}$$ =  – 2(x^{3} + x –1)
D. $${\Delta _1} - {\Delta _2}$$ = - 2x^{3}

**Answer:** B

<details><summary>Solution</summary>

$${\Delta _1} = \left| {\matrix{
   x & {\sin \theta } & {\cos \theta }  \cr 
   { - \sin \theta } & { - x} & 1  \cr 
   {\cos \theta } & 1 & x  \cr 

 } } \right|$$

= x(–x^{2} –1) – sin$$\theta $$(–xsin$$\theta $$ – cos$$\theta $$) + cos$$\theta $$(–sin$$\theta $$+ xcos$$\theta $$)

= –x^{3} – x + xsin^{2}$$\theta $$ + sin$$\theta $$cos$$\theta $$ – cos$$\theta $$sin$$\theta $$
+ xcos^{2}$$\theta $$

= –x^{3} – x + x = –x^{3}

Similarly $${\Delta _2} =  - {x^3}$$

$${\Delta _1} + {\Delta _2} =  - 2{x^3}$$

</details>

---

### Q319. (JEE MAIN 2019 · medium)

If the system of equations 2x + 3y – z = 0, x + ky
– 2z = 0 and 2x – y + z = 0 has a non-trival solution
(x, y, z), then $${x \over y} + {y \over z} + {z \over x} + k$$
is equal to :-

A. -4
B. $${3 \over 4}$$
C. $${1 \over 2}$$
D. $$-{1 \over 4}$$

**Answer:** C

<details><summary>Solution</summary>

Given 2x + 3y – z = 0, 

x + ky – 2z = 0

2x – y + z = 0

For non trivial solution

$$\Delta  = 0 \Rightarrow \left| {\matrix{
   2 & 3 & { - 1}  \cr 
   1 & k & { - 2}  \cr 
   2 & { - 1} & 1  \cr 

 } } \right| = 0$$

$$ \Rightarrow k = {9 \over 2}$$

$$ \therefore $$ Equations are 2x + 3y – z = 0 ...(i)

2x – y + z = 0 ...(ii)

2x + 9y – 4z = 0 ...(iii)

By (i) – (ii) we get,

4y - 2z = 0

$$ \Rightarrow $$ 2y = z .......(iv)

$$ \Rightarrow $$ $${y \over z} = {1 \over 2}$$

From equation (i) and (iv)

2x + 3y - 2y = 0

$$ \Rightarrow $$ 2x + y = 0

$$ \Rightarrow $$ $${x \over y} =  - {1 \over 2}$$

$$ \Rightarrow $$ $${x \over y} \times {y \over z} =  - {1 \over 2} \times {1 \over 2} =  - {1 \over 4}$$

$$ \Rightarrow $$ $${z \over x} =  - 4$$

$$ \therefore $$ $${x \over y} + {y \over z} + {z \over x} + k = {{ - 1} \over 2} + {1 \over 2} - 4 + {9 \over 2}$$ = $${1 \over 2}$$

</details>

---

### Q320. (JEE MAIN 2019 · medium)

The total number of matrices

$$A = \left( {\matrix{
   0 & {2y} & 1  \cr 
   {2x} & y & { - 1}  \cr 
   {2x} & { - y} & 1  \cr 

 } } \right)$$

(x, y $$ \in $$ R,x $$ \ne $$ y) for which A^{T}A = 3I_{3} is :-

A. 3
B. 4
C. 2
D. 6

**Answer:** B

<details><summary>Solution</summary>

Given A^{T}A = 3I_{3}

$$ \Rightarrow $$ $$\left[ {\matrix{
   0 & {2x} & {2x}  \cr 
   {2y} & y & { - y}  \cr 
   1 & { - 1} & 1  \cr 

 } } \right]\left[ {\matrix{
   0 & {2y} & 1  \cr 
   {2x} & y & { - 1}  \cr 
   {2x} & { - y} & 1  \cr 

 } } \right]$$

 = $$3\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$$ \Rightarrow $$ $$\left[ {\matrix{
   {8{x^2}} & 0 & 0  \cr 
   0 & {6{y^2}} & 0  \cr 
   0 & 0 & 3  \cr 

 } } \right]$$ = $$\left[ {\matrix{
   3 & 0 & 0  \cr 
   0 & 3 & 0  \cr 
   0 & 0 & 3  \cr 

 } } \right]$$

$$ \therefore $$ 8x^{2} = 3, 6y^{2} = 3

$$ \Rightarrow $$ x = $$ \pm \sqrt {{3 \over 8}} $$, y = $$ \pm \sqrt {{1 \over 2}} $$

Total possible combination of x and y = 2 $$ \times $$ 2 = 4

</details>

---

### Q321. (JEE MAIN 2019 · medium)

If $$\left[ {\matrix{
   1 & 1  \cr 
   0 & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 2  \cr 
   0 & 1  \cr 

 } } \right]$$$$\left[ {\matrix{
   1 & 3  \cr 
   0 & 1  \cr 

 } } \right]$$....$$\left[ {\matrix{
   1 & {n - 1}  \cr 
   0 & 1  \cr 

 } } \right] = \left[ {\matrix{
   1 & {78}  \cr 
   0 & 1  \cr 

 } } \right]$$, 

then  the inverse of  $$\left[ {\matrix{
   1 & n  \cr 
   0 & 1  \cr 

 } } \right]$$ is

A. $$\left[ {\matrix{
   1 & { 0}  \cr 
   {12} & 1  \cr 

 } } \right]$$
B. $$\left[ {\matrix{
   1 & { 0}  \cr 
   {13} & 1  \cr 

 } } \right]$$
C. $$\left[ {\matrix{
   1 & { - 13}  \cr 
   0 & 1  \cr 

 } } \right]$$
D. $$\left[ {\matrix{
   1 & { - 12}  \cr 
   0 & 1  \cr 

 } } \right]$$

**Answer:** C

<details><summary>Solution</summary>

Given

$$\left[ {\matrix{
   1 & 1  \cr 
   0 & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 2  \cr 
   0 & 1  \cr 

 } } \right]$$$$\left[ {\matrix{
   1 & 3  \cr 
   0 & 1  \cr 

 } } \right]$$....$$\left[ {\matrix{
   1 & {n - 1}  \cr 
   0 & 1  \cr 

 } } \right] = \left[ {\matrix{
   1 & {78}  \cr 
   0 & 1  \cr 

 } } \right]$$

$$ \Rightarrow $$ $$\left[ {\matrix{
   1 & 3  \cr 
   0 & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 3  \cr 
   0 & 1  \cr 

 } } \right].....\left[ {\matrix{
   1 & {n - 1}  \cr 
   0 & 1  \cr 

 } } \right]$$ = $$\left[ {\matrix{
   1 & {78}  \cr 
   0 & 1  \cr 

 } } \right]$$

$$ \Rightarrow $$ $$\left[ {\matrix{
   1 & 6  \cr 
   0 & 1  \cr 

 } } \right].....\left[ {\matrix{
   1 & {n - 1}  \cr 
   0 & 1  \cr 

 } } \right]$$ = $$\left[ {\matrix{
   1 & {78}  \cr 
   0 & 1  \cr 

 } } \right]$$

$$ \Rightarrow $$ $$\left[ {\matrix{
   1 & {1 + 2 + 3}  \cr 
   0 & 1  \cr 

 } } \right].....\left[ {\matrix{
   1 & {n - 1}  \cr 
   0 & 1  \cr 

 } } \right]$$ = $$\left[ {\matrix{
   1 & {78}  \cr 
   0 & 1  \cr 

 } } \right]$$

.

.

.

.

$$ \Rightarrow $$ $$\left[ {\matrix{
   1 & {1 + 2 + 3 + .... + \left( {n - 1} \right)}  \cr 
   0 & 1  \cr 

 } } \right]$$ = $$\left[ {\matrix{
   1 & {78}  \cr 
   0 & 1  \cr 

 } } \right]$$

By comparing both sides we get,

1 + 2 + 3 + ........+ (n - 1) = 78

$$ \Rightarrow $$ $${{n\left( {n - 1} \right)} \over 2}$$ = 78

$$ \Rightarrow $$ n = 13, - 12(not possible)

$$ \therefore $$ The inverse of  $$\left[ {\matrix{
   1 & 13  \cr 
   0 & 1  \cr 

 } } \right]$$ = $$\left[ {\matrix{
   1 & -13  \cr 
   0 & 1  \cr 

 } } \right]$$

</details>

---

### Q322. (JEE MAIN 2019 · medium)

Let $$\alpha $$ and $$\beta $$ be the roots of the equation
x^{2} + x + 1 = 0. Then for y $$ \ne $$ 0 in R,

$$$\left| {\matrix{
   {y + 1} & \alpha  & \beta   \cr 
   \alpha  & {y + \beta } & 1  \cr 
   \beta  & 1 & {y + \alpha }  \cr 

 } } \right|$$$
is equal to

A. y(y^{2} – 1)
B. y(y^{2} – 3)
C. y^{3}
D. y^{3} – 1

**Answer:** C

<details><summary>Solution</summary>

$$\alpha $$ and $$\beta $$ are the roots of the equation
x^{2} + x + 1 = 0.

$$ \therefore $$ $$\alpha $$ = $$\omega $$ and $$\beta $$ = $${\omega ^2}$$

$$\left| {\matrix{
   {y + 1} & \alpha  & \beta   \cr 
   \alpha  & {y + \beta } & 1  \cr 
   \beta  & 1 & {y + \alpha }  \cr 

 } } \right|$$

= $$\left| {\matrix{
   {y + 1} & \omega  & {{\omega ^2}}  \cr 
   \omega  & {y + {\omega ^2}} & 1  \cr 
   {{\omega ^2}} & 1 & {y + \omega }  \cr 

 } } \right|$$

C_{1} $$ \to $$ C_{1} + C_{2} + C_{3}

= $$\left| {\matrix{
   {y + 1 + \omega  + {\omega ^2}} & \omega  & {{\omega ^2}}  \cr 
   {y + 1 + \omega  + {\omega ^2}} & {y + {\omega ^2}} & 1  \cr 
   {y + 1 + \omega  + {\omega ^2}} & 1 & {y + \omega }  \cr 

 } } \right|$$

= $$\left| {\matrix{
   y & \omega  & {{\omega ^2}}  \cr 
   y & {y + {\omega ^2}} & 1  \cr 
   y & 1 & {y + \omega }  \cr 

 } } \right|$$

As $$1 + \omega  + {\omega ^2}$$ = 0

= $$y\left| {\matrix{
   1 & \omega  & {{\omega ^2}}  \cr 
   1 & {y + {\omega ^2}} & 1  \cr 
   1 & 1 & {y + \omega }  \cr 

 } } \right|$$

R_{2} $$ \to $$ R_{2} - R_{1}

R_{3} $$ \to $$ R_{3} - R_{1}

= $$y\left| {\matrix{
   1 & \omega  & {{\omega ^2}}  \cr 
   0 & {y + {\omega ^2} - \omega } & {1 - {\omega ^2}}  \cr 
   0 & {1 - \omega } & {y + \omega  - {\omega ^2}}  \cr 

 } } \right|$$

= y$$\left[ {\left( {y + {\omega ^2} - \omega } \right)\left( {y + \omega  - {\omega ^2}} \right) - \left( {1 - {\omega ^2}} \right)\left( {1 - \omega } \right)} \right]$$

= y(y^{2}) = y^{3}

</details>

---

### Q323. (JEE MAIN 2019 · medium)

Let the number 2,b,c be in an A.P. and

A = $$\left[ {\matrix{
   1 & 1 & 1  \cr 
   2 & b & c  \cr 
   4 & {{b^2}} & {{c^2}}  \cr 

 } } \right]$$. If det(A) $$ \in $$ [2, 16], then c
lies in the interval :

A. [2, 3)
B. [4, 6]
C. (2 + 2^{3/4}, 4)
D. [3, 2 + 2^{3/4}]

**Answer:** B

<details><summary>Solution</summary>

2, b, c are in AP.

Let common difference = d

$$ \therefore $$ b = 2 + d and c = 2 + 2d

|A| = $$\left[ {\matrix{
   1 & 1 & 1  \cr 
   2 & b & c  \cr 
   4 & {{b^2}} & {{c^2}}  \cr 

 } } \right]$$

C_{2} = C_{2} - C_{1}

C_{3} = C_{3} - C_{1}

= $$\left| {\matrix{
   1 & 0 & 0  \cr 
   2 & {b - 2} & {c - 2}  \cr 
   4 & {{b^2} - 4} & {{c^2} - 4}  \cr 

 } } \right|$$

= $$\left( {b - 2} \right)\left( {c - 2} \right)\left| {\matrix{
   1 & 0 & 0  \cr 
   2 & 1 & 1  \cr 
   4 & {b + 2} & {c + 2}  \cr 

 } } \right|$$

= $$\left( {b - 2} \right)\left( {c - 2} \right)\left[ {c + 2 - b - 2} \right]$$

= $$\left( {b - 2} \right)\left( {c - 2} \right)\left( {c - b} \right)$$

[ As b = 2 + d and c = 2 + 2d, then b - 2 = 4, c - 2 = 2d and c - b = d]

= (d) (2d) (d)

= 2d^{3}

Given |A| $$ \in $$ [2, 16]

$$ \therefore $$ 2d^{3} $$ \in $$ [2, 16]

$$ \Rightarrow $$ d^{3} $$ \in $$ [1, 8]

$$ \Rightarrow $$ d $$ \in $$ [1, 2]

As c = 2 + 2d

then c $$ \in $$ [4, 6]

</details>

---

### Q324. (JEE MAIN 2019 · medium)

The greatest value of c $$ \in $$ R for which the system
of linear equations

x – cy – cz = 0

cx – y + cz = 0

cx + cy – z = 0

has a non-trivial solution, is :

A. -1
B. 0
C. 1/2
D. 2

**Answer:** C

<details><summary>Solution</summary>

If the system of equations has non-trivial
solutions, then

D = 0

$$\left| {\matrix{
   1 & { - c} & { - c}  \cr 
   c & { - 1} & c  \cr 
   c & c & { - 1}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ (1 - c^{2}) + c(-c - c^{2}) - c(c^{2} + c) = 0

$$ \Rightarrow $$ (1 + c)(1 - c - 2c^{2}) = 0

$$ \Rightarrow $$ (1 + c)^{2} (1 - 2c) = 0

$$ \Rightarrow $$ c = -1 or $${1 \over 2}$$

$$ \therefore $$ Greatest value of c is $${1 \over 2}$$.

</details>

---

### Q325. (JEE MAIN 2019 · easy)

Let $$A = \left( {\matrix{
   {\cos \alpha } & { - \sin \alpha }  \cr 
   {\sin \alpha } & {\cos \alpha }  \cr 

 } } \right)$$, ($$\alpha $$ $$ \in $$ R)
 such that $${A^{32}} = \left( {\matrix{
   0 & { - 1}  \cr 
   1 & 0  \cr 

 } } \right)$$ then a value of $$\alpha $$ is

A. 0
B. $${\pi  \over {16}}$$
C. $${\pi  \over {32}}$$
D. $${\pi  \over {64}}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7km5fk0qbzhhv/274ad913-d4cf-4b9f-8da0-43596a6aa9bc/14754a30-daa9-11e9-acf6-6d09a288f7f2/file-7km5fk0qbzhhw-1580w.jpg)

From here sin 32$$\alpha $$ = 1 and cos 32$$\alpha $$ = 0

$$ \therefore $$ 32$$\alpha $$ = 2n$$\pi $$ + $${\pi  \over 2}$$

$$ \Rightarrow $$ $$\alpha $$ = $${\pi  \over {64}} + {{n\pi } \over {16}}$$

Putting n = 0, $$\alpha $$ = $${\pi  \over {64}}$$

</details>

---

### Q326. (JEE MAIN 2019 · medium)

The set of all values of $$\lambda $$ for which the system of linear equations

x – 2y – 2z = $$\lambda $$x

x + 2y + z = $$\lambda $$y

– x – y = $$\lambda $$z

has a non-trivial solutions :

A. is an empty set
B. contains more than two elements
C. is a singleton
D. contains exactly two elements

**Answer:** C

<details><summary>Solution</summary>

$$\left| {\matrix{
   {\lambda  - 1} & 2 & 2  \cr 
   1 & {2 - \lambda } & 1  \cr 
   1 & 1 & 1  \cr 

 } } \right| = 0$$

$$ \Rightarrow {\left( {\lambda  - 1} \right)^3} = 0 \Rightarrow \lambda  = 1$$

</details>

---

### Q327. (JEE MAIN 2019 · medium)

If   A = $$\left[ {\matrix{
   1 & {\sin \theta } & 1  \cr 
   { - \sin \theta } & 1 & {\sin \theta }  \cr 
   { - 1} & { - \sin \theta } & 1  \cr 

 } } \right]$$; 

then for all $$\theta $$ $$ \in $$ $$\left( {{{3\pi } \over 4},{{5\pi } \over 4}} \right)$$, det (A) lies in the interval :

A. $$\left( {{3 \over 2},3} \right]$$
B. $$\left( {0,{3 \over 2}} \right]$$
C. $$\left[ {{5 \over 2},4} \right)$$
D. $$\left( {1,{5 \over 2}} \right]$$

**Answer:** A

<details><summary>Solution</summary>

$$\left| A \right| = \left| {\matrix{
   1 & {\sin \theta } & 1  \cr 
   { - \sin \theta } & 1 & {\sin \theta }  \cr 
   { - 1} & { - \sin \theta } & 1  \cr 

 } } \right|$$

= 2(1 + sin^{2}$$\theta $$)

$$\theta $$ $$ \in $$ $$\left( {{{3\pi } \over 4},{{5\pi } \over 4}} \right) \Rightarrow {1 \over {\sqrt 2 }} < \sin \theta  < {1 \over {\sqrt 2 }}$$

       $$ \Rightarrow $$  0 $$ \le $$ sin^{2}$$\theta $$ < $${1 \over 2}$$

$$ \therefore $$  $$\left| A \right| \in \left[ {2,3} \right)$$

</details>

---

### Q328. (JEE MAIN 2019 · medium)

Let P = $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   3 & 1 & 0  \cr 
   9 & 3 & 1  \cr 

 } } \right]$$ and Q = [q_{ij}] be two 3 $$ \times $$ 3 matrices such that Q – P^{5} = I_{3}.  

Then  $${{{q_{21}} + {q_{31}}} \over {{q_{32}}}}$$ is equal  to :

A. 15
B. 9
C. 135
D. 10

**Answer:** D

<details><summary>Solution</summary>

$$P = \left[ {\matrix{
   1 & 0 & 0  \cr 
   3 & 1 & 0  \cr 
   9 & 3 & 1  \cr 

 } } \right]$$

$${P^2} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   {3 + 3} & 1 & 0  \cr 
   {9 + 9 + 9} & {3 + 3} & 1  \cr 

 } } \right]$$

$${P^3} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   {3 + 3 + 3} & 1 & 0  \cr 
   {6.9} & {3 + 3 + 3} & 1  \cr 

 } } \right]$$

$${P^n} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   {3n} & 1 & 0  \cr 
   {{{n\left( {n + 1} \right)} \over 2}{3^2}} & {3n} & 1  \cr 

 } } \right]$$

$${P^5} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   {5.3} & 1 & 0  \cr 
   {15.9} & {5.3} & 1  \cr 

 } } \right]$$

$$Q = {P^5} + {{\rm I}_3}$$

$$Q = \left[ {\matrix{
   2 & 0 & 0  \cr 
   {15} & 2 & 0  \cr 
   {135} & {15} & 2  \cr 

 } } \right]$$

$${{{q_{21}} + {q_{31}}} \over {{q_{32}}}} = {{15 + 135} \over {15}} = 10$$

Aliter

$$P = \left( {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right) + \left( {\matrix{
   0 & 0 & 0  \cr 
   3 & 0 & 0  \cr 
   9 & 3 & 0  \cr 

 } } \right)$$

$$P = {\rm I} + X$$

$$X = \left( {\matrix{
   0 & 0 & 0  \cr 
   3 & 0 & 0  \cr 
   9 & 3 & 0  \cr 

 } } \right)$$

$${X^2} = \left( {\matrix{
   0 & 0 & 0  \cr 
   0 & 0 & 0  \cr 
   9 & 0 & 0  \cr 

 } } \right)$$

$${{X_3} = 0}$$

$${{P^5} = {\rm I} + 5X + 10{X^2}}$$

$${Q = {P^5} + {\rm I} = 2{\rm I} + 5X + 10{X^2}}$$

$$Q = \left( {\matrix{
   2 & 0 & 0  \cr 
   0 & 2 & 0  \cr 
   0 & 0 & 2  \cr 

 } } \right) + \left( {\matrix{
   0 & 0 & 0  \cr 
   {15} & 0 & 0  \cr 
   {15} & {15} & 0  \cr 

 } } \right) + \left( {\matrix{
   0 & 0 & 0  \cr 
   0 & 0 & 0  \cr 
   {90} & 0 & 0  \cr 

 } } \right)$$

$$ \Rightarrow \,\,Q = \left( {\matrix{
   2 & 0 & 0  \cr 
   {15} & 2 & 0  \cr 
   {135} & {15} & 2  \cr 

 } } \right)$$

</details>

---

### Q329. (JEE MAIN 2019 · easy)

An ordered pair ($$\alpha $$, $$\beta $$) for which the system of linear equations 

(1 + $$\alpha $$) x + $$\beta $$y + z = 2 

$$\alpha $$x + (1 + $$\beta $$)y + z = 3 

$$\alpha $$x + $$\beta $$y + 2z = 2 

has a unique solution, is :

A. (–3, 1)
B. (1, –3)
C. (–4, 2)
D. (2, 4)

**Answer:** D

<details><summary>Solution</summary>

For unique solution

$$\Delta $$  $$ \ne $$ 0  $$ \Rightarrow $$ $$\left| {\matrix{
   {1 + \alpha } & \beta  & 1  \cr 
   \alpha  & {1 + \beta } & 1  \cr 
   \alpha  & \beta  & 2  \cr 

 } } \right| \ne 0$$

$$\left| {\matrix{
   1 & { - 1} & 0  \cr 
   0 & 1 & { - 1}  \cr 
   \alpha  & \beta  & 2  \cr 

 } } \right| \ne 0 \Rightarrow \alpha  + \beta  \ne  - 2$$

</details>

---

### Q330. (JEE MAIN 2019 · medium)

If  $$\left| {\matrix{
   {a - b - c} & {2a} & {2a}  \cr 
   {2b} & {b - c - a} & {2b}  \cr 
   {2c} & {2c} & {c - a - b}  \cr 

 } } \right|$$ 

      = (a + b + c) (x + a + b + c)^{2}, x $$ \ne $$ 0,

then x is equal to :

A. –2(a + b + c)
B. 2(a + b + c)
C. abc
D. –(a + b + c)

**Answer:** A

<details><summary>Solution</summary>

$$\left| {\matrix{
   {a - b - c} & {2a} & {2a}  \cr 
   {2b} & {b - c - a} & {2b}  \cr 
   {2c} & {2c} & {c - a - b}  \cr 

 } } \right|$$ 

R_{1} $$ \to $$ R_{1} + R_{2} + R_{3}

$$ = \left| {\matrix{
   {a + b + c} & {a + b + c} & {a + b + c}  \cr 
   {2b} & {b - c - a} & {2b}  \cr 
   {2c} & {2c} & {c - a - b}  \cr 

 } } \right|$$

$$ = \left( {a + b + c} \right)\left| {\matrix{
   1 & 0 & 0  \cr 
   {2b} & { - \left( {a + b + c} \right)} & 0  \cr 
   {2c} & {2c} & {c - a - b}  \cr 

 } } \right|$$

$$=$$ (a + b + c) (a + b + c)^{2}

$$ \Rightarrow $$  x $$=$$ $$-$$ 2(a + b + c)

</details>

---

### Q331. (JEE MAIN 2019 · medium)

Let A and B be two invertible matrices of order 3 $$ \times $$ 3. If det(ABA^{T}) = 8 and det(AB^{–1}) = 8, 

then det (BA^{–1} B^{T}) is equal to :

A. $${1 \over 4}$$
B. 16
C. $${1 \over {16}}$$
D. 1

**Answer:** C

<details><summary>Solution</summary>

$${\left| A \right|^2}.\left| B \right| = 8$$  

and  $${{\left| A \right|} \over {\left| B \right|}} = 8 \Rightarrow \left| A \right| = 4$$ 

and $$\left| B \right| = {1 \over 2}$$

$$ \therefore $$  det(BA^{$$-$$1}. B^{T})  $$ = {1 \over 4} \times {1 \over 4} = {1 \over {16}}$$

</details>

---

### Q332. (JEE MAIN 2019 · easy)

If the system of linear equations

2x + 2y + 3z = a

3x – y + 5z = b

x – 3y + 2z = c

where a, b, c are non zero real numbers, has more one solution, then :

A. b – c – a = 0
B. a + b + c = 0
C. b – c + a = 0
D. b + c – a = 0

**Answer:** A

<details><summary>Solution</summary>

P_{1} : 2x + 2y + 3z = a

P_{2} : 3x $$-$$ y + 5z = b

P_{3} : x $$-$$ 3y + 2z = c

We find

P_{1} + P_{3} = P_{2} $$ \Rightarrow $$ a + c = b

</details>

---

### Q333. (JEE MAIN 2019 · easy)

Let A = $$\left( {\matrix{
   0 & {2q} & r  \cr 
   p & q & { - r}  \cr 
   p & { - q} & r  \cr 

 } } \right).$$   If  AA^{T} = I_{3},   then   $$\left| p \right|$$ is :

A. $${1 \over {\sqrt 2 }}$$
B. $${1 \over {\sqrt 5 }}$$
C. $${1 \over {\sqrt 6 }}$$
D. $${1 \over {\sqrt 3 }}$$

**Answer:** A

<details><summary>Solution</summary>

A is orthogonal matrix

$$ \Rightarrow $$  0^{2} + p^{2} + p^{2} = 1 

$$ \Rightarrow $$  $$\left| p \right| = {1 \over {\sqrt 2 }}$$

</details>

---

### Q334. (JEE MAIN 2019 · medium)

Let A = $$\left[ {\matrix{
   2 & b & 1  \cr 
   b & {{b^2} + 1} & b  \cr 
   1 & b & 2  \cr 

 } } \right]$$  where  b > 0. 

Then the minimum value of  $${{\det \left( A \right)} \over b}$$ is -

A. $$\sqrt 3 $$
B. $$-$$ $$2\sqrt 3 $$
C. $$ - \sqrt 3 $$
D. $$2\sqrt 3 $$

**Answer:** D

<details><summary>Solution</summary>

A = $$\left[ {\matrix{
   2 & b & 1  \cr 
   b & {{b^2} + 1} & b  \cr 
   1 & b & 2  \cr 

 } } \right]$$  (b > 0)

$$\left| A \right|$$  =  2(2b^{2} + 2 $$-$$ b^{2}) $$-$$ b(2b $$-$$ b) + 1(b_{2} $$-$$ b_{2} $$-$$ 1)

$$\left| A \right|$$  =  2(b^{2} + 2) $$-$$ b^{2} $$-$$ 1

$$\left| A \right|$$  =  b^{2} + 3

$${{\left| A \right|} \over b} = b + {3 \over b} \Rightarrow {{b + {3 \over b}} \over 2} \ge \sqrt 3 $$

$$b + {3 \over b} \ge 2\sqrt 3 $$

</details>

---

### Q335. (JEE MAIN 2019 · medium)

The number of values of $$\theta $$ $$ \in $$ (0, $$\pi $$) for which the system of linear equations

x + 3y + 7z = 0

$$-$$ x + 4y + 7z = 0

(sin3$$\theta $$)x + (cos2$$\theta $$)y + 2z = 0.

has a non-trival solution, is -

A. two
B. one
C. four
D. three

**Answer:** A

<details><summary>Solution</summary>

$$\left| {\matrix{
   1 & 3 & 7  \cr 
   { - 1} & 4 & 7  \cr 
   {\sin 3\theta } & {\cos 2\theta } & 2  \cr 

 } } \right| = 0$$

(8 $$-$$ 7 cos 2$$\theta $$) $$-$$ 3($$-$$2 $$-$$ 7 sin 3$$\theta $$)

      +7 ($$-$$ cos 2$$\theta $$ $$-$$ 4 sin 3$$\theta $$) = 0

14 $$-$$ 7 cos 2$$\theta $$ + 21 sin 3$$\theta $$ $$-$$ 7 cos 2$$\theta $$

      $$-$$ 28 sin 3$$\theta $$ = 0

14 $$-$$ 7 sin 3$$\theta $$ $$-$$ 14 cos 2$$\theta $$ = 0

14 $$-$$ 7 (3 sin $$\theta $$ $$-$$ 4 sin^{3}$$\theta $$ ) $$-$$ 14 (1 $$-$$ 2 sin^{2} $$\theta $$) = 0

$$-$$ 21 sin $$\theta $$ + 28 sin^{3} $$\theta $$ + 28 sin^{2} $$\theta $$ = 0

7 sin $$\theta $$ [$$-$$ 3 + 4 sin^{2} $$\theta $$ + 4 sin $$\theta $$] = 0 sin$$\theta $$,

4 sin^{2} $$\theta $$ + 6 sin $$\theta $$ $$-$$ 2 sin $$\theta $$ $$-$$ 3 = 0

2 sin $$\theta $$(2 sin $$\theta $$ + 3) $$-$$ 1 (2 sin $$\theta $$ + 3) = 0

sin $$\theta $$ = $${{ - 3} \over 2}$$; sin$$\theta $$ = $${1 \over 2}$$

Hence, 2 solutions in (0, $$\pi $$)

</details>

---

### Q336. (JEE MAIN 2019 · medium)

If the system of equations

x + y + z = 5

x + 2y + 3z = 9

x + 3y + az = $$\beta $$

has infinitely many solutions, then $$\beta $$ $$-$$ $$\alpha $$ equals -

A. 8
B. 21
C. 18
D. 5

**Answer:** A

<details><summary>Solution</summary>

$$D = \left| {\matrix{
   1 & 1 & 1  \cr 
   1 & 2 & 3  \cr 
   1 & 3 & \alpha   \cr 

 } } \right| = \left| {\matrix{
   1 & 1 & 1  \cr 
   0 & 1 & 2  \cr 
   0 & 2 & {\alpha  - 1}  \cr 

 } } \right|$$

      $$ = \left( {\alpha  - 1} \right) - 4 = \left( {\alpha  - 5} \right)$$

for infinite solutions $$D = 0 \Rightarrow \alpha  = 5$$

$${D_x} = 0 \Rightarrow \left| {\matrix{
   5 & 1 & 1  \cr 
   9 & 2 & 3  \cr 
   \beta  & 3 & 5  \cr 

 } } \right| = 0$$

$$ \Rightarrow \left| {\matrix{
   0 & 0 & 1  \cr 
   { - 1} & { - 1} & 3  \cr 
   {\beta  - 15} & { - 2} & 5  \cr 

 } } \right| = 0$$

$$ \Rightarrow 2 + \beta  - 15 = 0 \Rightarrow \beta  - 13 = 0$$

on $$\beta  = 13$$ we get $${D_y} = {D_z} = 0$$

$$\alpha  = 5,\beta  = 13$$

</details>

---

### Q337. (JEE MAIN 2019 · medium)

Let  d $$ \in $$ R, and 

$$A = \left[ {\matrix{
   { - 2} & {4 + d} & {\left( {\sin \theta } \right) - 2}  \cr 
   1 & {\left( {\sin \theta } \right) + 2} & d  \cr 
   5 & {\left( {2\sin \theta } \right) - d} & {\left( { - \sin \theta } \right) + 2 + 2d}  \cr 

 } } \right],$$

$$\theta  \in \left[ {0,2\pi } \right]$$ If the minimum value of det(A) is 8,
then a value of d is -

A. $$-$$ 7
B. $$2\left( {\sqrt 2  + 2} \right)$$
C. $$-$$ 5
D. $$2\left( {\sqrt 2  + 1} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$\det A = \left| {\matrix{
   { - 2} & {4 + d} & {\sin \theta  - 2}  \cr 
   1 & {\sin \theta  + 2} & d  \cr 
   5 & {2\sin \theta  - d} & { - \sin \theta  + 2 + 2d}  \cr 

 } } \right|$$

(R_{1} $$ \to $$ R_{1} + R_{3} $$-$$ 2R_{2})

$$ = \left| {\matrix{
   1 & 0 & 0  \cr 
   1 & {\sin \theta  + 2} & d  \cr 
   5 & {2\sin \theta  - d} & {2 + 2d - \sin \theta }  \cr 

 } } \right|$$

= (2 + sin $$\theta $$) ( 2 + 2d $$-$$ sin$$\theta $$) $$-$$ d(2sin$$\theta $$ $$-$$ d)

= 4 + 4d $$-$$ 2sin$$\theta $$ + 2sin$$\theta $$ + 2dsin$$\theta $$ $$-$$ sin^{2}$$\theta $$ $$-$$ 2dsin$$\theta $$ + d^{2}

d^{2} + 4d + 4 $$-$$ sin^{2}$$\theta $$

= (d + 2)^{2} $$-$$ sin^{2}$$\theta $$

For a given d, minimum value of 

det(A) = (d + 2)^{2} $$-$$ 1 = 8

$$ \Rightarrow $$  d = 1 or $$-$$ 5

</details>

---

### Q338. (JEE MAIN 2019 · medium)

If the system of linear equations 

x $$-$$ 4y + 7z = g

       3y $$-$$ 5z = h

$$-$$2x + 5y $$-$$ 9z = k

is consistent, then :

A. g + 2h + k = 0
B. g + h + 2k = 0
C. 2g + h + k = 0
D. g + h + k = 0

**Answer:** C

<details><summary>Solution</summary>

x $$-$$ $$4y + 7z = g$$

      $$3y$$ $$-$$ $$5z = h$$

$$-$$$$2x + 5y$$ $$-$$ $$9z = k$$

$$D = \left| {\matrix{
   1 & { - 4} & 7  \cr 
   0 & 3 & { - 5}  \cr 
   { - 2} & 5 & { - 9}  \cr 

 } } \right|$$

$$D = 1\left( { - 27 + 25} \right) - 2\left( {20 - 21} \right)$$

$$D =  - 2 + 2 = 0$$

If system is consistent then $${D_1} = {D_2} = {D_3} = 0$$

$$\left| {\matrix{
   1 & { - 4} & g  \cr 
   0 & 3 & h  \cr 
   { - 2} & 5 & k  \cr 

 } } \right| = 0$$

$$1\left( {3k - 5h} \right) - 2\left( { - 4h - 3g} \right) = 0$$

$$3k - 5h + 8h + 6g = 0$$

$$6g + 3h + 3k = 0$$

$$2g + h + k = 0$$

</details>

---

### Q339. (JEE MAIN 2019 · medium)

If   $$A = \left[ {\matrix{
   {{e^t}} & {{e^{ - t}}\cos t} & {{e^{ - t}}\sin t}  \cr 
   {{e^t}} & { - {e^{ - t}}\cos t - {e^{ - t}}\sin t} & { - {e^{ - t}}\sin t + {e^{ - t}}co{\mathop{\rm s}\nolimits} t}  \cr 
   {{e^t}} & {2{e^{ - t}}\sin t} & { - 2{e^{ - t}}\cos t}  \cr 

 } } \right]$$

then A is :

A. invertible for all t$$ \in $$**R**.
B. invertible only if t $$=$$ $$\pi $$
C. not invertible for any t$$ \in $$**R**
D. invertible only if t $$=$$ $${\pi  \over 2}$$.

**Answer:** A

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   {{e^t}} & {{e^{ - t}}\cos t} & {{e^{ - t}}\sin t}  \cr 
   {{e^t}} & { - {e^{ - t}}\cos t - {e^{ - t}}\sin t} & { - {e^{ - t}}\sin t + {e^{ - t}}co{\mathop{\rm s}\nolimits} t}  \cr 
   {{e^t}} & {2{e^{ - t}}\sin t} & { - 2{e^{ - t}}\cos t}  \cr 

 } } \right]$$

$$\left| A \right| = {e^t}.\,{e^{ - t}}.{e^{ - t}}\left| {\matrix{
   1 & {\cos t} & {\sin t}  \cr 
   1 & { - \cos t - \sin t} & { - \sin t + \cos t}  \cr 
   1 & {2\sin t} & { - 2\cos t}  \cr 

 } } \right|$$

Apply operations R_{2} < R_{2} $$-$$R_{1}, R_{3} < R_{3} $$-$$ R_{1}, R_{1} < R_{1}

$$\left| A \right| = {e^{ - t}}\left| {\matrix{
   1 & {\cos t} & {\sin t}  \cr 
   0 & { - \sin t - 2\cos t} & { - 2\sin t + \cos t}  \cr 
   0 & {2\sin t - \cos t} & { - 2\cos t - \sin t}  \cr 

 } } \right|$$

Open the determinant by R_{1}

$$\left| A \right| = 5{e^{ - t}}$$

Invertible for all t $$ \in $$ R

</details>

---

### Q340. (JEE MAIN 2019 · medium)

The system of linear equations

 x + y + z = 2

2x + 3y + 2z = 5 

2x + 3y + (a^{2} – 1) z = a + 1 then

A. has infinitely many solutions for a = 4
B. has a unique solution for |a| = $$\sqrt3$$
C. is inconsistent when |a| = $$\sqrt3$$
D. is inconsistent when a = 4

**Answer:** C

<details><summary>Solution</summary>

$$D = \left| {\matrix{
   1 & 1 & 1  \cr 
   2 & 3 & 2  \cr 
   2 & 3 & {{\alpha ^2} - 1}  \cr 

 } } \right|$$

D = 3$$a$$^{2} $$-$$ 3 $$-$$ 6 $$-$$ 2$$a$$^{2} + 2 + 4 + 2$$a$$^{2} $$-$$ 2 $$-$$ 4

D = ($$a$$^{2} $$-$$ 3)

When D $$ \ne $$ 0 then system of equiation has unique solution. 

$$ \therefore $$  3($$a$$^{2} $$-$$ 3) $$ \ne $$ 0

$$ \Rightarrow $$  $$\left| a \right|$$ $$ \ne \sqrt 3 $$

When $$3({a^2} - 3) = 0$$

$$ \Rightarrow $$  $$\left| a \right| = \sqrt 3 $$ then D = 0

If D  = 0 then  two cases possible 

(1)  System of equation has infinite many solution. 

(2) System of equation has no solution and inconsistent. 

Here D_{1} = $$\left| {\matrix{
   2 & 1 & 1  \cr 
   5 & 3 & 2  \cr 
   {a + 1} & 3 & {{a^2} - 1}  \cr 

 } } \right| = {a^2} - a + 1$$

D_{2} = $$\left| {\matrix{
   1 & 2 & 1  \cr 
   2 & 5 & 2  \cr 
   2 & {a + 1} & {{a^2} - 1}  \cr 

 } } \right| = {a^2} - 3$$

D_{3}  =  $$\left| {\matrix{
   1 & 1 & 2  \cr 
   2 & 3 & 5  \cr 
   2 & 3 & {a + 1}  \cr 

 } } \right| = a - 4$$

System of equation will have infinite solution if D_{1} = D_{2} = D_{3} = 0.

And system of equation will have no solution if at last one of D_{1}, D_{2}, D_{2} is non zero.

At  $$\left| a \right| = \sqrt 3 $$   we get  D = 0

But  D_{1}  = 3 $$ \pm $$ $$\sqrt 3  + 1$$ $$ \ne $$ 0

and  D_{3}  = $$ \pm $$ $$\sqrt 3  - 4$$ $$ \ne $$ 0

So, system of equations has no solution at $$\left| a \right| = \sqrt 3 $$ then system is in consistent

</details>

---

### Q341. (JEE MAIN 2019 · medium)

If $$A = \left[ {\matrix{
   {\cos \theta } & { - \sin \theta }  \cr 
   {\sin \theta } & {\cos \theta }  \cr 

 } } \right]$$, then the matrix A^{–50} when $$\theta $$ = $$\pi \over 12$$,  is equal to :

A. $$\left[ {\matrix{
   {  {{\sqrt 3 } \over 2}} & { - {1 \over 2}}  \cr 
   {{{  1} \over 2}} & {{{\sqrt 3 } \over 2}}  \cr 

 } } \right]$$
B. $$\left[ {\matrix{
   {{1 \over 2}} & -{{{\sqrt 3 } \over 2}}  \cr 
   {{{\sqrt 3 } \over 2}} & {{{ - 1} \over 2}}  \cr 

 } } \right]$$
C. $$\left[ {\matrix{
   {{{\sqrt 3 } \over 2}} & {{1 \over 2}}  \cr 
   -{{1 \over 2}} & {{{\sqrt 3 } \over 2}}  \cr 

 } } \right]$$
D. $$\left[ {\matrix{
   {{1 \over 2}} & {{{\sqrt 3 } \over 2}}  \cr 
   {-{{\sqrt 3 } \over 2}} & {{{  1} \over 2}}  \cr 

 } } \right]$$

**Answer:** C

<details><summary>Solution</summary>

(A^{$$-$$50}) = (A^{$$-$$1})^{50}

We know, 

A^{$$-$$1} = $${{adjA} \over {\left| A \right|}}$$

$$\left| A \right|$$ = cos^{2}$$\theta $$ + sin^{2}$$\theta $$ = 1

cofactor of A = $$\left[ {\matrix{
   {\cos \theta } & { - \sin \theta }  \cr 
   {\sin \theta } & {\cos \theta }  \cr 

 } } \right]$$

Adjoint of A = Transpose of cofactor matrix

$$ \therefore $$  Adj A = $$\left[ {\matrix{
   {\cos \theta } & {\sin \theta }  \cr 
   { - \sin \theta } & {\cos \theta }  \cr 

 } } \right]$$

$$ \therefore $$  A^{$$-$$1} = $$\left[ {\matrix{
   {\cos \theta } & {\sin \theta }  \cr 
   { - \sin \theta } & {\cos \theta }  \cr 

 } } \right]$$

$$ \therefore $$  (A^{$$-$$1})^{2} = $$\left[ {\matrix{
   {\cos \theta } & {\sin \theta }  \cr 
   { - \sin \theta } & {\cos \theta }  \cr 

 } } \right]\left[ {\matrix{
   {\cos \theta } & {\sin \theta }  \cr 
   { - \sin \theta } & {\cos \theta }  \cr 

 } } \right]$$

= $$\left[ {\matrix{
   {\cos 2\theta } & {\sin 2\theta }  \cr 
   { - \sin 2\theta } & {\cos 2\theta }  \cr 

 } } \right]$$

Similarly, 

(A^{$$-$$1})^{3} = $$\left[ {\matrix{
   {\cos 3\theta } & {\sin 3\theta }  \cr 
   { - \sin 3\theta } & {\cos 3\theta }  \cr 

 } } \right]$$

:

:

:

(A^{$$-$$1})^{50} = $$\left[ {\matrix{
   {\cos 50\theta } & {\sin 50\theta }  \cr 
   { - \sin 50\theta } & {\cos 50\theta }  \cr 

 } } \right]$$

when  $$\theta $$ = $${\pi  \over {12}}$$ then

$${A^{ - 50}}$$ = $$\left[ {\matrix{
   {\cos {{25\pi } \over 6}} & {\sin {{25\pi } \over 6}}  \cr 
   { - \sin {{25\pi } \over 6}} & {\cos {{25\pi } \over 6}}  \cr 

 } } \right]$$

= $$\left[ {\matrix{
   {{{\sqrt 3 } \over 2}} & {{1 \over 2}}  \cr 
   { - {1 \over 2}} & {{{\sqrt 3 } \over 2}}  \cr 

 } } \right]$$

Note:

$$\cos {{25\pi } \over 6} = \cos \left( {4\pi  + {\pi  \over 6}} \right) = \cos {\pi  \over 6} = {{\sqrt 3 } \over 2}$$

</details>

---

### Q342. (JEE ADVANCED 2019 · hard)

Let $$M = \left[ {\matrix{
   {{{\sin }^4}\theta }  \cr 
   {1 + {{\cos }^2}\theta }  \cr 

 } \matrix{
   { - 1 - {{\sin }^2}\theta }  \cr 
   {{{\cos }^4}\theta }  \cr 

 } } \right] = \alpha I + \beta {M^{ - 1}}$$,

where $$\alpha $$ = $$\alpha $$($$\theta $$) and $$\beta $$ = $$\beta $$($$\theta $$) are real numbers, and I is the 2 $$ \times $$ 2 identity matrix. If $$\alpha $$^{*} is the minimum of the set {$$\alpha $$($$\theta $$) : $$\theta $$ $$ \in $$ [0, 2$$\pi $$)} and {$$\beta $$($$\theta $$) : $$\theta $$ $$ \in $$ [0, 2$$\pi $$)}, then the value of $$\alpha $$^{*} + $$\beta $$^{*} is

A. $$ - {{17} \over {16}}$$
B. $$ - {{31} \over {16}}$$
C. $$ - {{37} \over {16}}$$
D. $$ - {{29} \over {16}}$$

**Answer:** D

<details><summary>Solution</summary>

It is given that matrix 

$$M = \left[ {\matrix{
   {{{\sin }^4}\theta }  \cr 
   {1 + {{\cos }^2}\theta }  \cr 

 } \matrix{
   { - 1 - {{\sin }^2}\theta }  \cr 
   {{{\cos }^4}\theta }  \cr 

 } } \right] = \alpha I + \beta {M^{ - 1}}$$, where

$$\alpha $$ = $$\alpha $$($$\theta $$) and $$\beta $$ = $$\beta $$($$\theta $$) are real numbers and I is the 2 $$ \times $$ 2 identity matrix.

Now, 

$$(M) = \left| M \right| = {\sin ^4}\theta {\cos ^4}\theta  + 1 + {\sin ^2}\theta  + {\cos ^2}\theta  + {\sin ^2}\theta {\cos ^2}\theta$$

= $${\sin ^4}\theta {\cos ^4}\theta  + {\sin ^2}\theta {\cos ^2}\theta  + 2$$

and$$\left[ {\matrix{
   {{{\sin }^4}\theta }  \cr 
   {1 + {{\cos }^2}\theta }  \cr 

 } \matrix{
   { - 1 - {{\sin }^2}\theta }  \cr 
   {{{\cos }^4}\theta }  \cr 

 } } \right] = \left[ {\matrix{
   \alpha   \cr 
   0  \cr 

 } \,\matrix{
   0  \cr 
   \alpha   \cr 

 } } \right]$$$$ + {\beta  \over {\left| M \right|}}(adj\,M)$$

$$ \because $$ $$\left[ {{M^{ - 1}} = {{adj\,M} \over {\left| M \right|}}} \right]$$

$$ \Rightarrow $$ $$\left[ {\matrix{
   {{{\sin }^4}\theta }  \cr 
   {1 + {{\cos }^2}\theta }  \cr 

 } \matrix{
   { - 1 - {{\sin }^2}\theta }  \cr 
   {{{\cos }^4}\theta }  \cr 

 } } \right] = \left[ {\matrix{
   \alpha   \cr 
   0  \cr 

 } \,\matrix{
   0  \cr 
   \alpha   \cr 

 } } \right] + {\beta  \over {\left| M \right|}}\left[ {\matrix{
   {{{\cos }^4}\theta }  \cr 
   { - 1 - {{\cos }^2}\theta }  \cr 

 } \matrix{
   {1 + {{\sin }^2}\theta }  \cr 
   {{{\sin }^4}\theta }  \cr 

 } } \right]$$

$$ \because $$ $$\left\{ {adj\left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right] = \left[ {\matrix{
   d & { - b}  \cr 
   { - c} & a  \cr 

 } } \right]} \right\}$$

$$ \Rightarrow \beta  =  - \left| M \right|$$ and $$\alpha  = {\sin ^4}\theta  + {\cos ^4}\theta $$

$$ \Rightarrow \alpha  = \alpha (\theta ) = 1 - {1 \over 2}{\sin ^2}(2\theta )$$, and $$\beta  = \beta (\theta ) =  - \left\{ {{{\left( {{{\sin }^2}\theta {{\cos }^2}\theta  + {1 \over 2}} \right)}^2} + {7 \over 4}} \right\} =  - \left\{ {{{\left( {{{{{\sin }^2}(2\theta )} \over 4} + {1 \over 2}} \right)}^2} + {7 \over 4}} \right\}$$

Now, $${\alpha ^*} = {\alpha _{\min }} = {1 \over 2}$$

and $${\beta ^*} = {\beta _{\min }} =  - {{37} \over {16}}$$

$$ \because $$ $$\alpha $$ is minimum at sin^{2}(2$$\theta $$) = 1 and $$\beta $$ is minimum at sin^{2}(2$$\theta $$) = 1

So, $${\alpha ^*} + {\beta ^*} = {1 \over 2} - {{37} \over {16}} =  - {{29} \over {16}}$$

</details>

---

### Q343. (JEE ADVANCED 2019 · medium)

Let x $$ \in $$ R and let $$P = \left[ {\matrix{
   1 & 1 & 1  \cr 
   0 & 2 & 2  \cr 
   0 & 0 & 3  \cr 

 } } \right]$$, $$Q = \left[ {\matrix{
   2 & x & x  \cr 
   0 & 4 & 0  \cr 
   x & x & 6  \cr 

 } } \right]$$ and R = PQP^{$$-$$1},  which of the following options is/are correct?

A. There exists a real, number x such that PQ = QP
B. For $$x = 0$$, if $$R \left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right] = 6\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right]$$, then a + b =5
C. For x = 1, there exists a unit vector $$\alpha \widehat i + \beta \widehat j + \gamma \widehat k$$ for which $$R\left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 
   \gamma   \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$
D. $$\det R = \det \left[ {\matrix{
   2 & x & x  \cr 
   0 & 4 & 0  \cr 
   x & x & 5  \cr 

 } } \right] + 8$$, for all x $$ \in $$ R

**Answer:** B

<details><summary>Solution</summary>

It is given, that matrices

$$P = \left[ {\matrix{
   1 & 1 & 1  \cr 
   0 & 2 & 2  \cr 
   0 & 0 & 3  \cr 

 } } \right]$$, $$Q = \left[ {\matrix{
   2 & x & x  \cr 
   0 & 4 & 0  \cr 
   x & x & 6  \cr 

 } } \right]$$

$$ \therefore $$ $${P^{ - 1}} = {{adj(P)} \over {|P|}}$$

as |P| = 6 and adj P = $${\left[ {\matrix{
   6 & 0 & 0  \cr 
   { - 3} & 3 & 0  \cr 
   0 & { - 2} & 2  \cr 

 } } \right]^T}$$

$$ \Rightarrow $$ $${P^{ - 1}} = {1 \over 6}\left[ {\matrix{
   6 & { - 3} & 0  \cr 
   0 & 3 & { - 2}  \cr 
   0 & 0 & 2  \cr 

 } } \right]$$

$$ \therefore $$ |R| = |PQP^{$$-$$1}| [$$ \because $$ R = PQP^{$$-$$1} (given)]

$$ \Rightarrow $$ |R| = |P||Q||P^{$$-$$1}| = |Q| [$$ \because $$ |P| |P^{$$-$$1}| = |I| = 1]

$$ = \left[ {\matrix{
   2 & x & x  \cr 
   0 & 4 & 0  \cr 
   x & x & 6  \cr 

 } } \right] = \left[ {\matrix{
   2 & x & x  \cr 
   0 & 4 & 0  \cr 
   x & x & 5  \cr 

 } } \right] + \left[ {\matrix{
   2 & x & 0  \cr 
   0 & 4 & 0  \cr 
   x & x & 1  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   2 & x & x  \cr 
   0 & 4 & 0  \cr 
   x & x & 5  \cr 

 } } \right] + 2(4 - 0) - x(0 - 0) + 0(0 - 4x)$$

$$ = \left[ {\matrix{
   2 & x & x  \cr 
   0 & 4 & 0  \cr 
   x & x & 5  \cr 

 } } \right] + 8$$, for all x $$ \in $$ R

$$ \because $$ $$PQ = \left[ {\matrix{
   1 & 1 & 1  \cr 
   0 & 2 & 2  \cr 
   0 & 0 & 3  \cr 

 } } \right]\left[ {\matrix{
   2 & x & x  \cr 
   0 & 4 & 0  \cr 
   x & x & 6  \cr 

 } } \right] = \left[ {\matrix{
   {2 + x} & {4 + 2x} & {x + 6}  \cr 
   {2x} & {2x + 8} & {12}  \cr 
   {3x} & {3x} & {18}  \cr 

 } } \right]$$

and $$QP = \left[ {\matrix{
   2 & x & x  \cr 
   0 & 4 & 0  \cr 
   x & x & 6  \cr 

 } } \right]\left[ {\matrix{
   1 & 1 & 1  \cr 
   0 & 2 & 2  \cr 
   0 & 0 & 3  \cr 

 } } \right] = \left[ {\matrix{
   2 & {2 + 2x} & {2 + 5x}  \cr 
   0 & 8 & 8  \cr 
   x & {3x} & {3x + 18}  \cr 

 } } \right]$$

There is no common value of 'x', for which each corresponding element of matrices PQ and QP is equal.

For x = 0, $$Q = \left[ {\matrix{
   2 & 0 & 0  \cr 
   0 & 4 & 0  \cr 
   0 & 0 & 6  \cr 

 } } \right]$$

then, if  $$R\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right] = 6\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right]$$

$$ \Rightarrow $$ $$PQ{P^{ - 1}}\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right] = 6\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right]$$ [$$ \because $$ R = PQP^{$$-$$1}]

$$ \Rightarrow {1 \over 6}\left[ {\matrix{
   1 & 1 & 1  \cr 
   0 & 2 & 2  \cr 
   0 & 0 & 3  \cr 

 } } \right]\left[ {\matrix{
   2 & 0 & 0  \cr 
   0 & 4 & 0  \cr 
   0 & 0 & 6  \cr 

 } } \right]\left[ {\matrix{
   6 & { - 3} & 0  \cr 
   0 & 3 & { - 2}  \cr 
   0 & 0 & 2  \cr 

 } } \right]\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right] = 6\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right]$$

$$ \Rightarrow {1 \over 6}\left[ {\matrix{
   2 & 4 & 6  \cr 
   0 & 8 & {12}  \cr 
   0 & 0 & {18}  \cr 

 } } \right]\left[ {\matrix{
   6 & { - 3} & 0  \cr 
   0 & 3 & { - 2}  \cr 
   0 & 0 & 2  \cr 

 } } \right]\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right] = 6\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right]$$

$$ \Rightarrow \left[ {\matrix{
   {12} & 6 & 4  \cr 
   0 & {24} & 8  \cr 
   0 & 0 & {36}  \cr 

 } } \right]\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right] = 36\left[ {\matrix{
   1  \cr 
   a  \cr 
   b  \cr 

 } } \right]$$

$$ \Rightarrow \left[ {\matrix{
   {12} &  +  & {6a} &  +  & {4b}  \cr 
   0 &  +  & {24a} &  +  & {8b}  \cr 
   0 &  +  & 0 &  +  & {36b}  \cr 

 } } \right] = \left[ {\matrix{
   {36}  \cr 
   {36a}  \cr 
   {36b}  \cr 

 } } \right]$$

$$ \Rightarrow 6a + 4b = 24$$ and $$12a = 8b$$

$$ \Rightarrow 3a + 2b = 12$$ and $$3a = 2b$$

$$ \Rightarrow a = 2$$ and $$b = 3$$

So, a + b = 5.

Now, $$R\left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 
   \gamma   \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$

and $$\alpha \widehat i + \beta \widehat j + \gamma \widehat k$$ is a unit vector,

so det (R) = 0

$$ \Rightarrow $$ det (Q) = 0 [$$ \because $$ R = PQP^{$$-$$1} So, |R| = |Q|]

$$ \Rightarrow \left| {\matrix{
   2 & x & x  \cr 
   0 & 4 & 0  \cr 
   x & x & 6  \cr 

 } } \right| = 0$$

$$ \Rightarrow 2(24 - 0) - x(0 - 0) + x(0 - 4x) = 0 \Rightarrow 48 - 4{x^2} = 0$$

$$ \Rightarrow {x^2} = 12 \Rightarrow x =  \pm 2\sqrt 3 $$

So, for x = 1, there does not exist a unit vector $$\alpha \widehat i + \beta \widehat j + \gamma \widehat k$$, for which $$R\left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 
   \gamma   \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$

Hence, options (b) and (d) are correct.

</details>

---

### Q344. (JEE ADVANCED 2019 · medium)

$${P_1} = I = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right],\,{P_2} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 

 } } \right],\,{P_3} = \left[ {\matrix{
   0 & 1 & 0  \cr 
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right],\,{P_4} = \left[ {\matrix{
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right],\,{P_5} = \left[ {\matrix{
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 

 } } \right],\,{P_6} = \left[ {\matrix{
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 
   1 & 0 & 0  \cr 

 } } \right]$$ and $$X = \sum\limits_{k = 1}^6 {{P_k}} \left[ {\matrix{
   2 & 1 & 3  \cr 
   1 & 0 & 2  \cr 
   3 & 2 & 1  \cr 

 } } \right]P_k^T$$

where $$P_k^T$$ denotes the transpose of the matrix P_{k}. Then which of the following option is/are correct?

A. X is a symmetric matrix
B. The sum of diagonal entries of X is 18
C. X $$-$$ 30I is an invertible matrix
D. If $$X\left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right] = \alpha \left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right]$$, then $$\alpha  = 30$$

**Answer:** A

<details><summary>Solution</summary>

$${P_1} = I = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right],\,{P_2} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 

 } } \right],\,{P_3} = \left[ {\matrix{
   0 & 1 & 0  \cr 
   1 & 0 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right],\,{P_4} = \left[ {\matrix{
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 

 } } \right],\,{P_5} = \left[ {\matrix{
   0 & 0 & 1  \cr 
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 

 } } \right],\,{P_6} = \left[ {\matrix{
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 
   1 & 0 & 0  \cr 

 } } \right]$$ and $$X = \sum\limits_{k = 1}^6 {{P_k}} \left[ {\matrix{
   2 & 1 & 3  \cr 
   1 & 0 & 2  \cr 
   3 & 2 & 1  \cr 

 } } \right]P_k^T$$

$$ \because $$ $$P_1^T = {P_1},\,P_2^T = {P_2},\,P_3^T = {P_3},\,P_4^T = {P_5},\,P_5^T = {P_4}$$ and $$P_6^T = {P_6}$$

and Let $$Q = \left[ {\matrix{
   2 & 1 & 3  \cr 
   1 & 0 & 2  \cr 
   3 & 2 & 1  \cr 

 } } \right]$$

and $$ \because $$ Q^{T} = Q

Now, 

$$X = ({P_1}QP_1^T) + ({P_2}QP_2^T) + ({P_3}QP_3^T) + ({P_4}QP_4^T) + ({P_5}QP_5^T) + ({P_6}QP_6^T)$$

So, $${X^T} = {({P_1}QP_1^T)^T} + {({P_2}QP_2^T)^T} + {({P_3}QP_3^T)^T} + {({P_4}QP_4^T)^T} + {({P_5}QP_5^T)^T} + {({P_6}QP_6^T)^T}$$

= $${P_1}QP_1^T$$ + $${P_2}QP_2^T$$ + $${P_3}QP_3^T$$ + $${P_4}QP_4^T$$ + $${P_5}QP_5^T$$ + $${P_6}QP_6^T$$

[$$ \because $$ (ABC)^{T} = C^{T}B^{T}A^{T} and (A^{T})^{T} = A and Q^{T} = Q]

$$ \Rightarrow $$ X^{T} = X

$$ \Rightarrow $$ X is a symmetric matrix.

The sum of diagonal entries of X = Tr(X)

$$ = \sum\limits_{i = 1}^6 {{T_r}({P_i}QP_i^T) = \sum\limits_{i = 1}^6 {{T_r}(QP_i^T{P_i})} } $$ [$$ \because $$ T_{r}(ABC) = T_{r}(BCA)]

$$ = \sum\limits_{i = 1}^6 {{T_r}(QI)} $$

[$$ \because $$ P_{i}'s are orthogonal matrices]

$$ = \sum\limits_{i = 1}^6 {{T_r}(Q) = 6{T_r}(Q) = 6 \times 3 = 18} $$

Now, Let $$R = \left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right]$$, then

$$XR = \sum\limits_{K = 1}^6 {({P_K}} QP_K^T)R = \sum\limits_{K = 1}^6 {({P_K}QP_K^TR)} $$

$$ = \sum\limits_{K = 1}^6 {({P_K}QR)} $$ [$$ \because $$ $$P_K^T$$R = R]

$$ = \sum\limits_{K = 1}^6 {{P_K}\left[ {\matrix{
   6  \cr 
   3  \cr 
   6  \cr 

 } } \right]} $$

$$ = \sum\limits_{K = 1}^6 {{P_K}\left[ {\matrix{
   6  \cr 
   3  \cr 
   6  \cr 

 } } \right]}  = \left[ {\matrix{
   2 & 2 & 2  \cr 
   2 & 2 & 2  \cr 
   2 & 2 & 2  \cr 

 } } \right]\left[ {\matrix{
   6  \cr 
   3  \cr 
   6  \cr 

 } } \right]$$

$$ \Rightarrow XR = \left[ {\matrix{
   {30}  \cr 
   {30}  \cr 
   {30}  \cr 

 } } \right] \Rightarrow XR = 30R$$

$$ \Rightarrow X\left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right] = 30\left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right]$$

$$ \Rightarrow $$ (X $$-$$ 30I) R = 0 $$ \Rightarrow $$ |X $$-$$ 30I| = 0

So, (X $$-$$ 30I) is not invertible and value of $$\alpha $$ = 30.

Hence, options (a), (b) and (d) are correct.

</details>

---

### Q345. (JEE ADVANCED 2019 · medium)

Let $$M = \left[ {\matrix{
   0 & 1 & a  \cr 
   1 & 2 & 3  \cr 
   3 & b & 1  \cr 

 } } \right]$$ and

adj $$M = \left[ {\matrix{
   { - 1} & 1 & { - 1}  \cr 
   8 & { - 6} & 2  \cr 
   { - 5} & 3 & { - 1}  \cr 

 } } \right]$$

where a and b are real numbers. Which of the following options is/are correct?

A. det(adj M^{2}) = 81
B. If $$M\left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 
   \gamma   \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   2  \cr 
   3  \cr 

 } } \right]$$, then $$\alpha  - \beta  + \gamma  = 3$$
C. $${(adj\,M)^{ - 1}} + adj\,{M^{ - 1}} =  - M$$
D. a + b = 3

**Answer:** B

<details><summary>Solution</summary>

Given square matrix

$$M = \left[ {\matrix{
   0 & 1 & a  \cr 
   1 & 2 & 3  \cr 
   3 & b & 1  \cr 

 } } \right]$$

and adj $$(M) = \left[ {\matrix{
   { - 1} & 1 & { - 1}  \cr 
   8 & { - 6} & 2  \cr 
   { - 5} & 3 & { - 1}  \cr 

 } } \right]$$

$$ \because $$ |adj (M)| = |M|^{2} = $$\left[ {\matrix{
   { - 1} & 1 & { - 1}  \cr 
   8 & { - 6} & 2  \cr 
   { - 5} & 3 & { - 1}  \cr 

 } } \right]$$

$$ \Rightarrow $$ $$|M{|^2} =  - 1(6 - 6) - 1( - 8 + 10) - 1(24 - 30) =  - 2 + 6 = 4$$

$$ \Rightarrow $$ $$|M| =  \pm 2$$

$$ \therefore $$ det (adj M^{2}) = $$|{M^2}{|^2} = |M{|^4} = 16$$

As we know A(adj A) = |A| I

$$ \Rightarrow $$ M = |M| (adj M)^{-1} ....(i)

$$ \because $$ (adj M)^{-1} = $${1 \over {|adj\,M|}}{\left[ {\matrix{
   0 & { - 2} & { - 6}  \cr 
   { - 2} & { - 4} & { - 2}  \cr 
   { - 4} & { - 6} & { - 2}  \cr 

 } } \right]^T}$$

= $${1 \over 4}\left[ {\matrix{
   0 & { - 2} & { - 4}  \cr 
   { - 2} & { - 4} & { - 6}  \cr 
   { - 6} & { - 2} & { - 2}  \cr 

 } } \right]$$

So$$\left[ {\matrix{
   0 & 1 & a  \cr 
   1 & 2 & 3  \cr 
   3 & b & 1  \cr 

 } } \right] = {{|M|} \over 4}\left[ {\matrix{
   0 & { - 2} & { - 4}  \cr 
   { - 2} & { - 4} & { - 6}  \cr 
   { - 6} & { - 2} & { - 2}  \cr 

 } } \right]$$

$$ \Rightarrow $$ M = $$\left[ {\matrix{
   0 & 1 & 2  \cr 
   1 & 2 & 3  \cr 
   3 & 1 & 1  \cr 

 } } \right]$$

Now, If M$$\left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 
   \gamma   \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   2  \cr 
   3  \cr 

 } } \right]$$

$$ \Rightarrow $$ $$\left[ {\matrix{
   0 & 1 & 2  \cr 
   1 & 2 & 3  \cr 
   3 & 1 & 1  \cr 

 } } \right]\left[ {\matrix{
   \alpha   \cr 
   \beta   \cr 
   \gamma   \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   2  \cr 
   3  \cr 

 } } \right]$$

$$ \Rightarrow $$ $$\beta $$ + 2$$\gamma $$ = 1, $$\alpha $$ + 2$$\beta $$ + 3$$\gamma $$ = 2 and 3$$\alpha $$ + $$\beta $$ + $$\gamma $$ = 3

$$ \Rightarrow $$ $$\alpha $$ = 1, $$\beta $$ = -1 and $$\gamma $$ = 1

$$ \therefore $$ $$\alpha $$ - $$\beta $$ + $$\gamma $$ = 3

And $${(adj\,M)^{ - 1}} + adj\,({M^{ - 1}}) = 2{(adj\,M)^{ - 1}}$$

[$$ \because $$ adj (M^{-1}) = (adj M)^{-1}]

= $$2\left( { - {M \over 2}} \right) =  - M$$

[$$ \because $$ (adj M)-^{1} = $${M \over {|M|}}$$ from Eq. (i) ]

and $$ \because $$ a = 2 and b = 1, so a + b = 3

Hence, options (b), (c) and (d) are correct.

</details>

---

### Q346. (JEE ADVANCED 2019 · medium)

Suppose 

det$$\left| {\matrix{
   {\sum\limits_{k = 0}^n k } & {\sum\limits_{k = 0}^n {{}^n{C_k}{k^2}} }  \cr 
   {\sum\limits_{k = 0}^n {{}^n{C_k}.k} } & {\sum\limits_{k = 0}^n {{}^n{C_k}{3^k}} }  \cr 

 } } \right| = 0$$

 holds for some positive integer n. Then $$\sum\limits_{k = 0}^n {{{{}^n{C_k}} \over {k + 1}}} $$ equals ..............


**Answer:** 6.20

<details><summary>Solution</summary>

It is given that,

$$\left| {\matrix{
   {\sum\limits_{k = 0}^n k } & {\sum\limits_{k = 0}^n {{}^n{C_k}{k^2}} }  \cr 
   {\sum\limits_{k = 0}^n {{}^n{C_k}.k} } & {\sum\limits_{k = 0}^n {{}^n{C_k}{3^k}} }  \cr 

 } } \right| = 0$$

$$ \Rightarrow \left| {\matrix{
   {{{n(n + 1)} \over 2}} & {n(n + 1){2^{n - 2}}}  \cr 
   {n{{.2}^{n - 1}}} & {{4^n}}  \cr 

 } } \right| = 0$$

$$ \because $$ $$\left[ \matrix{
  \sum\limits_{k = 0}^n k  = {{n(n + 1)} \over 2},\,\sum\limits_{k = 0}^n {{}^n{C_k}k = n{{.2}^{n - 1}}}  \hfill \cr 
  \sum\limits_{k = 0}^n {} {}^n{C_k}{k^2} = n(n + 1){2^{n - 2}}\,\,and\,\,\sum\limits_{k = 0}^n {} {}^n{C_k}{3^k} = {4^n} \hfill \cr}  \right]$$

$$ \Rightarrow {{n(n + 1)} \over 2}{4^n} - {n^2}(n + 1)\,{2^{2n - 3}} = 0$$

$$ \Rightarrow {{{4^n}} \over 2} - n{{{4^{n - 1}}} \over 2} = 0$$

$$ \Rightarrow n = 4$$

$$ \therefore $$ $$\sum\limits_{k = 0}^n {} {{{}^n{C_k}} \over {k + 1}} = \sum\limits_{k = 0}^4 {} {{{}^4{C_k}} \over {k + 1}}$$

= $${1 \over 5}\sum\limits_{k = 0}^4 {} {}^5{C_{k + 1}} = {1 \over 5}({2^5} - 1)$$

$$ = {1 \over 5}(32 - 1) = {{31} \over 5} = 6.20$$

</details>

---

### Q347. (JEE MAIN 2018 · medium)

Let A = $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   1 & 1 & 0  \cr 
   1 & 1 & 1  \cr 

 } } \right]$$ and B = A^{20}. Then the sum of the elements of the first column of B is :

A. 210
B. 211
C. 231
D. 251

**Answer:** C

<details><summary>Solution</summary>

A = $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   1 & 1 & 0  \cr 
   1 & 1 & 1  \cr 

 } } \right]$$

A^{2} = A.A = $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   1 & 1 & 0  \cr 
   1 & 1 & 1  \cr 

 } } \right] \times \left[ {\matrix{
   1 & 0 & 0  \cr 
   1 & 1 & 0  \cr 
   1 & 1 & 1  \cr 

 } } \right]$$

=   $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   2 & 1 & 0  \cr 
   3 & 2 & 1  \cr 

 } } \right]$$

A^{3} = A^{2}.A =  $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   2 & 1 & 0  \cr 
   3 & 2 & 1  \cr 

 } } \right] \times \left[ {\matrix{
   1 & 0 & 0  \cr 
   1 & 1 & 0  \cr 
   1 & 1 & 1  \cr 

 } } \right]$$

=     $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   3 & 1 & 0  \cr 
   6 & 3 & 1  \cr 

 } } \right]$$

Similarly

A^{4} =   $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   4 & 1 & 0  \cr 
   {10} & 4 & 1  \cr 

 } } \right]$$

From this we can say, 

A^{n} =   $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   n & 1 & 0  \cr 
   {{{n\left( {n + 1} \right)} \over 2}} & n & 1  \cr 

 } } \right]$$

$$\therefore\,\,\,$$ A^{20} =   $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   {20} & 1 & 0  \cr 
   {210} & {20} & 1  \cr 

 } } \right]$$

$$\therefore\,\,\,$$ Sum of the first column 

= 1 + 20 + 210

= 231

</details>

---

### Q348. (JEE MAIN 2018 · medium)

The number of values of k for which the system of linear equations,  

(k + 2)x + 10y = k

kx + (k +3)y = k -1

has **no solution,** is :

A. 1
B. 2
C. 3
D. infinitely many

**Answer:** A

<details><summary>Solution</summary>

System of linear equation have no solution, 

$$\therefore\,\,\,$$  determinant of coefficient = 0

$$\left| {\matrix{
   {k + 2} & {10}  \cr 
   k & {k + 3}  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ $$\,\,\,\,$$ (k + 2) (k + 3) $$-$$ 10 K = 0

$$ \Rightarrow $$ $$\,\,\,\,$$ k^{2} $$-$$ 5k + 6 = 0

$$\therefore\,\,\,\,$$ k = 2, 3

When, k = 2 then equations become, 

4x + 10y = 2

and 2x + 5y = 1

It has in finite number of solutions. 

When k = 3, equations becomes 

5x + 10y = 3

3x + 6y = 2

Those equation has no solutions. 

$$\therefore\,\,\,\,$$  When k = 3, then system of equations have no solutions.

</details>

---

### Q349. (JEE MAIN 2018 · medium)

If $$\left| {\matrix{
   {x - 4} & {2x} & {2x}  \cr 
   {2x} & {x - 4} & {2x}  \cr 
   {2x} & {2x} & {x - 4}  \cr 

 } } \right| = \left( {A + Bx} \right){\left( {x - A} \right)^2}$$

then the ordered pair (A, B) is equal to :

A. (4, 5)
B. (-4, -5)
C. (-4, 3)
D. (-4, 5)

**Answer:** D

<details><summary>Solution</summary>

$$\left| {\matrix{
   {x - 4} & {2x} & {2x}  \cr 
   {2x} & {x - 4} & {2x}  \cr 
   {2x} & {2x} & {x - 4}  \cr 

 } } \right|$$ 

Applying c_{1} $$ \to $$ c_{1} + c_{2} + c_{3}

$$ = \,\,\,\,\left| {\matrix{
   {5x - 4} & {2x} & {2x}  \cr 
   {5x - 4} & {x - 4} & {2x}  \cr 
   {5x - 4} & {2x} & {x - 4}  \cr 

 } } \right|$$

Taking common (5x $$-$$ 4) from c_{1} 

$$ = \,\,\,\,\left( {5x - 4} \right)\left| {\matrix{
   1 & {2x} & {2x}  \cr 
   1 & {x - 4} & {2x}  \cr 
   1 & {2x} & {x - 4}  \cr 

 } } \right|$$

Apply R_{2} $$ \to $$R_{2} $$-$$ R_{1}  and R_{3} $$ \to $$R_{3} $$-$$ R_{1}

$$ = \,\,\,\,\left( {5x - 4} \right)\left| {\matrix{
   1 & {2x} & {2x}  \cr 
   0 & { - \left( {x + 4} \right)} & 0  \cr 
   0 & 0 & { - \left( {x + 4} \right)}  \cr 

 } } \right|$$ 

$$ = \,\,\,\,\left( {5x - 4} \right){\left( {x + 4} \right)^2}$$

So, (A + Bx) (x $$-$$ A)^{2}  = (5x $$-$$ 4) (x + 4)^{2} 

By comparing both sides we get,  A = $$-$$ 4  and B  =  5

</details>

---

### Q350. (JEE MAIN 2018 · medium)

If the system of linear equations

x + ky + 3z = 0

3x + ky - 2z = 0

2x + 4y - 3z = 0

has a non-zero solution (x, y, z), then $${{xz} \over {{y^2}}}$$ is equal to

A. 30
B. -10
C. 10
D. -30

**Answer:** C

<details><summary>Solution</summary>

System of equations has non-zero solution when determinant of coefficient = 0.

So, in this questions, 

$$\left| {\matrix{
   1 & K & 3  \cr 
   3 & K & { - 2}  \cr 
   2 & 4 & { - 3}  \cr 

 } } \right| = 0$$

$$ \Rightarrow \,\,\,\,$$ ($$-$$ 3K + 8) $$-$$ K ($$-$$9 + 4) + 3(12 $$-$$ 2K) = 0

$$ \Rightarrow \,\,\,\,$$ $$-$$ 3K + 8 + 9K $$-$$ 4K + 36 $$-$$ 6K = 0

$$ \Rightarrow \,\,\,\,$$ $$-$$ 4K + 44 = 0

$$ \Rightarrow \,\,\,\,$$ K = 11

Now the equations become

x + 11y + 3z = 0 . . . (1)

3x + 11y $$-$$ 2z = 0 . . . (2)

2x + 4y $$-$$ 3z = 0 . . . (3)

By adding equation (1) and (3) we get, 

3x + 15y = 0

$$ \Rightarrow \,\,\,\,$$ x = $$-$$ 5y

Putting x = $$-$$ 5y in equation (1) we get  

$$-$$ 5y + 11y + 3z = 0

$$ \Rightarrow \,\,\,\,$$ 6y + 3z = 0

$$ \Rightarrow \,\,\,\,$$ z = $$-$$ 2y

$$\therefore\,\,\,\,$$  $${{xz} \over {{y^2}}}$$

$$ = {{\left( { - 5y} \right)\left( { - 2y} \right)} \over {{y^2}}}$$

$$ = {{10{y^2}} \over {{y^2}}}$$

$$ = 10$$

</details>

---

### Q351. (JEE MAIN 2018 · medium)

If the system of linear equations 

x + ay + z = 3

x + 2y + 2z = 6

x + 5y + 3z = b

has no solution, then :

A. a = $$-$$ 1,    b = 9
B. a = $$-$$ 1,    b $$ \ne $$ 9
C. a $$ \ne $$ $$-$$ 1,    b = 9
D. a = 1,    b $$ \ne $$ 9

**Answer:** B

<details><summary>Solution</summary>

As the given  system of equations has no solution then 

 $$\Delta $$ = 0 and at least one of $$\Delta $$_{1}, $$\Delta $$_{2} and $$\Delta $$_{2}  should not be zero.

$$ \therefore $$ $$\Delta $$ = $$\left| {\matrix{
   1 & a & 1  \cr 
   1 & 2 & 2  \cr 
   1 & 5 & 3  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ - $$a$$ - 1 = 0

$$ \Rightarrow $$ a = - 1

$$\Delta $$_{2} = $$\left| {\matrix{
   1 & 3 & 1  \cr 
   1 & 6 & 2  \cr 
   1 & b & 3  \cr 

 } } \right| \ne 0$$

$$ \Rightarrow $$ b $$ \ne $$ 0

</details>

---

### Q352. (JEE MAIN 2018 · medium)

Suppose A is any 3$$ \times $$ 3 non-singular matrix and ( A $$-$$ 3I) (A $$-$$ 5I) = O where I = I_{3} and O = O_{3}. If $$\alpha $$A + $$\beta $$A^{-1} = 4I, then $$\alpha $$ + $$\beta $$ is equal to :

A. 8
B. 7
C. 13
D. 12

**Answer:** A

<details><summary>Solution</summary>

Given,

( A $$-$$ 3I) (A $$-$$ 5I) = O

$$ \Rightarrow $$ A^{2} - 8A  + 15I = O

Multiplying both sides by A^{- 1}, we get,

A^{- 1}A.A - 8A^{- 1}A + 15A^{- 1}I = A^{- 1}O

$$ \Rightarrow $$ A - 8I + 15A^{- 1} = O

$$ \Rightarrow $$ A + 15A^{- 1} = 8I

$$ \Rightarrow $$$${A \over 2} + {{15{A^{ - 1}}} \over 2} = 4I$$

Comparing with the equation $$\alpha $$A + $$\beta $$A^{-1} = 4I, we get

$$\alpha $$ = $${1 \over 2}$$ and $$\beta $$ = $${15 \over 2}$$

$$ \therefore $$ $$\alpha $$ + $$\beta $$ =  $${1 \over 2}$$ +  $${15 \over 2}$$ =  $${16 \over 2}$$ = 8

</details>

---

### Q353. (JEE MAIN 2018 · medium)

Let $$A$$ be a matrix such that $$A.\left[ {\matrix{
   1 & 2  \cr 
   0 & 3  \cr 

 } } \right]$$ is a scalar matrix and |3A| = 108. 

Then A^{2} equals :

A. $$\left[ {\matrix{
   4 & { - 32}  \cr 
   0 & {36}  \cr 

 } } \right]$$
B. $$\left[ {\matrix{
   {36} & 0  \cr 
   { - 32} & 4  \cr 

 } } \right]$$
C. $$\left[ {\matrix{
   4 & 0  \cr 
   { - 32} & {36}  \cr 

 } } \right]$$
D. $$\left[ {\matrix{
   {36} & { - 32}  \cr 
   0 & 4  \cr 

 } } \right]$$

**Answer:** D

<details><summary>Solution</summary>

According to questions, 

A. $$\left[ {\matrix{
   1 & 2  \cr 
   0 & 3  \cr 

 } } \right]$$ =  $$\left[ {\matrix{
   \lambda & 0  \cr 
   0 & \lambda  \cr 

 } } \right]$$

$$ \Rightarrow $$ A = $$\left[ {\matrix{
   \lambda & 0  \cr 
   0 & \lambda  \cr 

 } } \right]$$ $$\left[ {\matrix{
   1 & 2  \cr 
   0 & 3 \cr 

 } } \right]^{-1}$$

$$ \Rightarrow $$ A = $$1 \over 3$$$$\left[ {\matrix{
   \lambda & 0  \cr 
   0 & \lambda  \cr 

 } } \right]$$ $$\left[ {\matrix{
   3 & {-2}  \cr 
   0 & 1 \cr 

 } } \right]$$

$$ \Rightarrow $$ A = $$\left[ {\matrix{
   \lambda & 0  \cr 
   0 & \lambda  \cr 

 } } \right]$$ $$\left[ {\matrix{
   1 & { - {2 \over 3}}  \cr 
   0 & {{1 \over 3}}  \cr 

 } } \right]$$

$$ \Rightarrow $$ A = $$\left[ {\matrix{
   \lambda  & { - {2 \over 3}\lambda }  \cr 
   0 & {{\lambda  \over 3}}  \cr 

 } } \right]$$

As $$\left| {3A} \right|$$ = 108

$$ \Rightarrow $$ 108 = $$\left| {\matrix{
   {3\lambda } & { - 2\lambda }  \cr 
   0 & \lambda   \cr 

 } } \right|$$

$$ \Rightarrow $$ 3$$\lambda $$^{2} = 108

$$ \Rightarrow $$ $$\lambda $$^{2} = 36

$$ \Rightarrow $$ $$\lambda $$ = $$ \pm $$6

When $$\lambda $$ = +6

then A = $$\left[ {\matrix{
   6 & { - 4}  \cr 
   0 & 2  \cr 

 } } \right]$$

$$ \Rightarrow $$ A^{2} = $$\left[ {\matrix{
   {36} & { - 32}  \cr 
   0 & 4  \cr 

 } } \right]$$

For $$\lambda $$ = -6

A = $$\left[ {\matrix{
   { - 6} & 4  \cr 
   0 & { - 2}  \cr 

 } } \right]$$

$$ \Rightarrow $$ A^{2} = $$\left[ {\matrix{
   {36} & { - 32}  \cr 
   0 & 4  \cr 

 } } \right]$$

</details>

---

### Q354. (JEE MAIN 2018 · medium)

Let S be the set of all real values of k for which the systemof linear equations

x + y + z = 2

2x + y $$-$$ z = 3

3x + 2y + kz = 4

has a unique solution. Then S is :

A. an empty set
B. equal to {0}
C. equal to **R**
D. equal to **R** $$-$$ {0}

**Answer:** D

<details><summary>Solution</summary>

As system of linear equations have unique solutions so, determinant of coefficient $$ \ne $$ 0

$$ \therefore $$ $$\left| {\matrix{
   1 & 1 & 1  \cr 
   2 & 1 & { - 1}  \cr 
   3 & 2 & k  \cr 

 } } \right|$$ $$ \ne $$ 0

$$ \Rightarrow $$ k + 2 - (2k + 3) + 1 $$ \ne $$ 0

$$ \Rightarrow $$ k $$ \ne $$ 0

$$ \therefore $$ k $$ \in $$ R - {0}

</details>

---

### Q355. (JEE ADVANCED 2018 · hard)

Let S be the set of all column matrices $$\left[ {\matrix{
   {{b_1}}  \cr 
   {{b_2}}  \cr 
   {{b_3}}  \cr 

 } } \right]$$ such that $${b_1},{b_2},{b_3} \in R$$ and the system of equations (in real variables)

$$\eqalign{
  &  - x + 2y + 5z = {b_1}  \cr 
  & 2x - 4y + 3z = {b_2}  \cr 
  & x - 2y + 2z = {b_3} \cr} $$

has at least one solution. Then, which of the following system(s) (in real variables) has (have) at least one solution for each $$\left[ {\matrix{
   {{b_1}}  \cr 
   {{b_2}}  \cr 
   {{b_3}}  \cr 

 } } \right]$$$$ \in $$S?

A. $$x + 2y + 3z = {b_1}$$, $$\,4y + 5z = {b_2}$$ and $$x + 2y + 6z = {b_3}$$
B. $$x + y + 3z = {b_1}$$, $$5x + 2y + 6z = {b_2}$$ and $$ - 2x - y - 3z = {b_3}$$
C. $$ - x + 2y - 5z = {b_1}$$, $$\,2x - 4y + 10z = {b_2}$$ and $$x - 2y + 5z = {b_3}$$
D. $$x + 2y + 5z = {b_1}$$, $$2x + 3z = {b_2}$$ and $$x + 4y - 5z = {b_3}$$

**Answer:** A

<details><summary>Solution</summary>

We have, 

$$\eqalign{
  &  - x + 2y + 5z = {b_1}  \cr 
  & 2x - 4y + 3z = {b_2}  \cr 
  & x - 2y + 2z = {b_3} \cr} $$

has at least one solution.

$$ \therefore $$ $$D = \left| {\matrix{
   { - 1} & 2 & 5  \cr 
   2 & { - 4} & 3  \cr 
   1 & { - 2} & 2  \cr 

 } } \right|$$

and $${D_1} = {D_2} = {D_3} = 0$$

$$ \Rightarrow {D_1} = \left| {\matrix{
   {{b_1}} & 2 & 5  \cr 
   {{b_2}} & { - 4} & 3  \cr 
   {{b_3}} & { - 2} & 2  \cr 

 } } \right|$$

$$ =  - 2{b_1} - 14{b_2} + 26{b_3} = 0$$

$$ \Rightarrow {b_1} + 7{b_2} = 13{b_3}$$ ....(i)

(a) $$ \Rightarrow D = \left| {\matrix{
   1 & 2 & 3  \cr 
   0 & 4 & 5  \cr 
   1 & 2 & 6  \cr 

 } } \right| = 1(24 - 10) + 1(10 - 12)$$

$$ = 14 - 2 = 12 \ne 0$$

Here, D $$ \ne $$ 0 $$ \Rightarrow $$ unique solution for any b_{1}, b_{2}, b_{3}.

(b) $$D = \left| {\matrix{
   1 & 1 & 3  \cr 
   5 & 2 & 6  \cr 
   { - 2} & { - 1} & { - 3}  \cr 

 } } \right|$$

$$ = 1( - 6 + 6) - 1( - 15 + 12) + 3( - 5 + 4) = 0$$

For at least one solution

$${D_1} = {D_2} = {D_3} = 0$$

Now, $${D_1} = \left| {\matrix{
   {{b_1}} & 1 & 3  \cr 
   {{b_2}} & 2 & 6  \cr 
   {{b_3}} & { - 1} & { - 3}  \cr 

 } } \right|$$

$$ = {b_1}( - 6 + 6) - {b_2}( - 3 + 3) + {b_3}(6 - 6) = 0$$

$${D_2} = \left| {\matrix{
   1 & {{b_1}} & 3  \cr 
   5 & {{b_2}} & 6  \cr 
   { - 2} & {{b_3}} & { - 3}  \cr 

 } } \right|$$

$$ = {b_1}( - 15 + 12) + {b_2}( - 3 + 6) - {b_3}(6 - 15)$$

$$ = 3{b_1} + 3{b_2} + 9{b_3} = 0 \Rightarrow {b_1} + {b_2} + 3{b_3} = 0$$

not satisfies the Eq. (i)

$$ \therefore $$ It has no solution.

(c) $$D = \left| {\matrix{
   { - 1} & 2 & { - 5}  \cr 
   2 & { - 4} & {10}  \cr 
   1 & { - 2} & 5  \cr 

 } } \right|$$

= $$ - 1( - 20 + 20) - 2(10 - 10) - 5( - 4 + 4) = 0$$

Here, b_{2} = $$-$$2b_{1} and b_{3} = $$-$$b_{1} satisfies the Eq. (i)

Planes are parallel.

(d) $$D = \left| {\matrix{
   1 & 2 & 5  \cr 
   2 & 0 & 3  \cr 
   1 & 4 & { - 5}  \cr 

 } } \right|$$

$$ = 1(0 - 12) - 2( - 10 - 3) + 5(8 - 0) = 54$$

$$D \ne 0$$

$$ \therefore $$ It has unique solutino for any b_{1}, b_{2}, b_{3}.

</details>

---

### Q356. (JEE ADVANCED 2018 · hard)

Let P be a matrix of order 3 $$ \times $$ 3 such that all the entries in P are from the set {$$-$$1, 0, 1}. Then, the maximum possible value of the determinant of P is ............ .


**Answer:** 4

<details><summary>Solution</summary>

Let $$Det(P) = \left| {\matrix{
   {{a_2}} & {{b_2}} & {{c_3}}  \cr 
   {{a_3}} & {{b_3}} & {{c_3}}  \cr 

 } } \right|$$

$$ = {a_1}({b_2}{c_3} - {b_3}{c_2}) - {a_2}({b_1}{c_3} - {b_3}{c_1}) + {a_3}({b_1}{c_2} - {b_2}{c_1})$$

Now, maximum value of Det (P) = 6

If $${a_1} = 1$$, $${a_2} =  - 1$$, $${a_3} = 1$$, $${b_2}{c_3} = {b_1}{c_3} = {b_1}{c_2} = 1$$ and $${b_3}{c_2} = {b_3}{c_1} = {b_2}{c_1} =  - 1$$

But it is not possible as

$$({b_2}{c_3})({b_3}{c_1})({b_1}{c_2})$$ = $$-$$1

and $$({b_1}{c_3})({b_3}{c_2})({b_2}{c_1})$$ = 1

i.e., $${b_1}{c_2}{b_3}{c_1}{c_2}{c_3}$$ = 1 and $$-$$1

Similar contradiction occurs when

$${a_1} = 1$$, $${a_2} = 1$$, $${a_3} = 1$$, $${b_2}{c_1} = {b_3}{c_1} = {b_1}{c_2}$$ = 1 and $${b_3}{c_2} = {b_1}{c_3} = {b_1}{c_2} =  - 1$$

Now, for value to be 5 one of the terms must be zero but that will make 2 terms zero which means answer cannot be 5

Now, 

$$\left| {\matrix{
   1 & 1 & 1  \cr 
   { - 1} & 1 & 1  \cr 
   1 & { - 1} & 1  \cr 

 } } \right| = 4$$

Hence, maximum value is 4

</details>

---

### Q357. (JEE MAIN 2017 · medium)

For two 3 × 3 matrices A and B, let A + B = 2B^{T} and 3A + 2B = I_{3}, where B^{T} is
the transpose of B and I_{3}  is 3 × 3 identity matrix. Then :

A. 5A + 10B = 2I_{3}
B. 10A + 5B = 3I_{3}
C. B + 2A = I_{3}
D. 3A + 6B = 2I_{3}

**Answer:** B

<details><summary>Solution</summary>

Given, A + B = 2B^{T} .......(1)

$$ \Rightarrow $$ (A + B)^{T} = (2B^{T})^{T}

$$ \Rightarrow $$ A^{T} + B^{T} = 2B

$$ \Rightarrow $$ B = $${{{A^T} + {B^T}} \over 2}$$

Now put this in equation (1)

So, A + $${{{A^T} + {B^T}} \over 2}$$ = 2B^{T}

$$ \Rightarrow $$2A + A^{T} = 3B^{T}

$$ \Rightarrow $$ A = $${{3{B^T} - {A^T}} \over 2}$$

Also, 3A + 2B = I_{3} .......(2)

$$ \Rightarrow $$ $$3\left( {{{3{B^T} - {A^T}} \over 2}} \right) + 2\left( {{{{A^T} + {B^T}} \over 2}} \right)$$ = I_{3}

$$ \Rightarrow $$ 11B^{T} - A^{T} = 2I_{3}

$$ \Rightarrow $$ (11B^{T} - A^{T})^{T} = (2I_{3})^{T}

$$ \Rightarrow $$ 11B - A = 2I_{3} ........(3)

Multiply (3) by 3 and then adding  (2) and (3) we get,

35B = 7I_{3}

$$ \Rightarrow $$ B = $${{{I_3}} \over 5}$$

From (3), 11$${{{I_3}} \over 5}$$ - A = 2I_{3}

$$ \Rightarrow $$ A = $${{{I_3}} \over 5}$$

$$ \therefore $$ 5A = 5B = I_{3}

$$ \Rightarrow $$ 10A + 5B = 3I_{3}

</details>

---

### Q358. (JEE MAIN 2017 · medium)

The number of real values of $$\lambda $$ for which the system of linear equations

2x + 4y $$-$$ $$\lambda $$z = 0

4x + $$\lambda $$y + 2z = 0

$$\lambda $$x + 2y + 2z = 0

has infinitely many solutions, is :

A. 0
B. 1
C. 2
D. 3

**Answer:** B

<details><summary>Solution</summary>

The system of equations can be written in the matrix form as

$$\left[ {\matrix{
   2 & 4 & { - \lambda }  \cr 
   4 & \lambda  & 2  \cr 
   \lambda  & 2 & 2  \cr 

 } } \right]\left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$

The system has infinite solutions; thus, we get

$$\left| {\matrix{
   2 & 4 & { - \lambda }  \cr 
   4 & \lambda  & 2  \cr 
   \lambda  & 2 & 2  \cr 

 } } \right| = 0$$

$$ \Rightarrow 0 = 2(2\lambda  - 4) - 4(8 - 2\lambda ) - \lambda (8 - {\lambda ^2})$$

$$ \Rightarrow 4\lambda  - 8 - 32 + 8\lambda  - 8\lambda  + {\lambda ^3} = 0$$

$$ \Rightarrow {\lambda ^3} + 4\lambda  - 40 = 0$$

We can solve this by graphical method:

$$y = {x^3} + 4x - 40$$

![](https://app-content.cdn.examgoal.net/image/1l3bip55r/c48ed0bf-90ff-469a-a2d8-184046732c50/02c6fef0-d6a0-11ec-a354-cb09522b689a/file-1l3bip55s.png)

For x = 0, y = $$-$$40: If we take y = $$-$$40, then we have

$$ - 40 = {x^3} + 4x - 40$$

$$ \Rightarrow {x^3} + 4x = 0$$

$$ \Rightarrow x({x^2} + 4) = 0$$

$$ \Rightarrow x = 0,{x^2} + 4 = 0$$

$$ \Rightarrow x =  \pm \,2i$$

The given equation of line intersects x only at one point; therefore, the real value of $$\lambda$$ is only one.

</details>

---

### Q359. (JEE MAIN 2017 · medium)

Let A be any 3 $$ \times $$ 3 invertible matrix. Then which one of the following is **not** always true ?

A. adj (A) = $$\left|  \right.$$A$$\left| \right.$$.A^{$$-$$1}
B. adj (adj(A)) = $$\left| \right.$$A$$\left|  \right.$$.A
C. adj (adj(A)) = $$\left| \right.$$A$$\left|  \right.$$^{2}.(adj(A))^{$$-$$1}
D. adj (adj(A)) = $$\left| \, \right.$$A $$\left| \, \right.$$.(adj(A))^{$$-$$1}

**Answer:** D

<details><summary>Solution</summary>

We know, the formula

A^{-1} = $${{adj\left( A \right)} \over {\left| A \right|}}$$

$$ \therefore $$ adj (A) = $$\left|  \right.$$A$$\left| \right.$$.A^{$$-$$1}

**So, Option (A) is true.**

We know, the formula

adj (adj (A)) = $${\left| A \right|^{n - 2}}.A$$

Now if we put n = 3 as given that A is a 3 $$ \times $$ 3 matrix, we get

adj (adj (A)) = $${\left| A \right|^{3 - 2}}.A$$ = $$\left| A \right|.A$$

**So, Option (B) is also true.**

We know, the formula

adj (adj (A)) = $${\left| A \right|^{n - 1}}{\left( {adj\left( A \right)} \right)^{ - 1}}$$

Now if we put n = 3 as given that A is a 3 $$ \times $$ 3 matrix, we get

adj (adj (A)) = $${\left| A \right|^{3 - 1}}{\left( {adj\left( A \right)} \right)^{ - 1}}$$ = $${\left| A \right|^{2}}{\left( {adj\left( A \right)} \right)^{ - 1}}$$

**So, Option (C) is also true.**

Now in this formula

adj (adj (A)) = $${\left| A \right|^{n - 1}}{\left( {adj\left( A \right)} \right)^{ - 1}}$$

if we put n = 2, we get

adj (adj (A)) = $${\left| A \right|^{2 - 1}}{\left( {adj\left( A \right)} \right)^{ - 1}}$$ = $${\left| A \right|}{\left( {adj\left( A \right)} \right)^{ - 1}}$$

But as A is a 3 $$ \times $$ 3 matrix so we can not take n = 2, so we can say for a 3 $$ \times $$ 3 matrix option (D) is not true.

**So, Option (D) is false.**

</details>

---

### Q360. (JEE MAIN 2017 · medium)

If 

$$S = \left\{ {x \in \left[ {0,2\pi } \right]:\left| {\matrix{
   0 & {\cos x} & { - \sin x}  \cr 
   {\sin x} & 0 & {\cos x}  \cr 
   {\cos x} & {\sin x} & 0  \cr 

 } } \right| = 0} \right\},$$

then $$\sum\limits_{x \in S} {\tan \left( {{\pi  \over 3} + x} \right)} $$ is equal to :

A. $$4 + 2\sqrt 3 $$
B. $$ - 2 + \sqrt 3 $$
C. $$ - 2 - \sqrt 3 $$
D. $$-\,\,4 - 2\sqrt 3 $$

**Answer:** C

<details><summary>Solution</summary>

Given, 

        $$\left| {\matrix{
   0 & {\cos x} & { - \sin x}  \cr 
   {\sin x} & 0 & {\cos x}  \cr 
   {\cos x} & {\sin x} & 0  \cr 

 } } \right|$$ = 0

$$ \Rightarrow $$$$\,\,\,$$ 0 (0 $$-$$ cosx sinx) $$-$$ cosx (0 $$-$$ cos^{2}x)  $$-$$ sinx(sin^{2}x) = 0

$$ \Rightarrow $$$$\,\,\,$$ cos^{3}x $$-$$ sin^{3} x = 0

$$ \Rightarrow $$$$\,\,\,$$ tan^{3}x = 1

$$ \Rightarrow $$$$\,\,\,$$ tanx = 1

$$ \therefore $$ $$\,\,\,$$  $$\sum\limits_{x\, \in \,\,S} {\,\tan \left( {{\pi  \over 3} + x} \right)} $$

= $${{\tan {\pi  \over 3} + \tan x} \over {1 - \tan {\pi  \over 3}\tan x}}$$

= $${{\sqrt 3  + 1} \over {1 - \sqrt 3 }}$$

= $${{\left( {\sqrt 3  + 1} \right)} \over {\left( {1 - \sqrt 3 } \right)}} \times {{1 + \sqrt 3 } \over {1 + \sqrt 3 }}$$

= $${{1 + 3 + 2\sqrt 3 } \over { - 2}}$$

= $$-$$ 2 $$-$$ $$\sqrt 3 $$

</details>

---

### Q361. (JEE MAIN 2017 · medium)

If S is the set of distinct values of 'b' for which the following system of linear equations 

x + y + z = 1

x + ay + z = 1

ax + by + z = 0

has no solution, then S is :

A. an empty set
B. an infinite set
C. a finite set containing two or more elements
D. a singleton

**Answer:** D

<details><summary>Solution</summary>

$$\left| {\matrix{
   1 & 1 & 1  \cr 
   1 & a & 1  \cr 
   a & b & 1  \cr 

 } } \right| = 0$$

$$ \Rightarrow $$ 1 [a – b] – 1 [1 – a] + 1 [b – a^{2}] = 0

$$ \Rightarrow $$ (a - 1)^{2} = 0

$$ \Rightarrow $$ a = 1

For a = 1, the equations become

x + y + z = 1

x + y + z = 1

x + by + z = 0

These equations give no solution for b = 1

$$ \Rightarrow $$ S is singleton set.

</details>

---

### Q362. (JEE MAIN 2017 · easy)

If $$A = \left[ {\matrix{
   2 & { - 3}  \cr 
   { - 4} & 1  \cr 

 } } \right]$$,

then adj(3A^{2} + 12A) is equal to

A. $$\left[ {\matrix{
   {51} & {63}  \cr 
   {84} & {72}  \cr 

 } } \right]$$
B. $$\left[ {\matrix{
   {51} & {84}  \cr 
   {63} & {72}  \cr 

 } } \right]$$
C. $$\left[ {\matrix{
   {72} & {-63}  \cr 
   {-84} & {51}  \cr 

 } } \right]$$
D. $$\left[ {\matrix{
   {72} & {-84}  \cr 
   {-63} & {51}  \cr 

 } } \right]$$

**Answer:** A

<details><summary>Solution</summary>

We have, $$A = \left[ {\matrix{
   2 & { - 3}  \cr 
   { - 4} & 1  \cr 

 } } \right]$$

$$ \therefore $$ A^{2} = A.A = $$\left[ {\matrix{
   2 & { - 3}  \cr 
   { - 4} & 1  \cr 

 } } \right]\left[ {\matrix{
   2 & { - 3}  \cr 
   { - 4} & 1  \cr 

 } } \right]$$

= $$\left[ {\matrix{
   {4 + 12} & { - 6 - 3}  \cr 
   { - 8 - 4} & {12 + 1}  \cr 

 } } \right]$$

= $$\left[ {\matrix{
   {16} & { - 9}  \cr 
   { - 12} & {13}  \cr 

 } } \right]$$

Now, 3A^{2} + 12A 

= $$3\left[ {\matrix{
   {16} & { - 9}  \cr 
   { - 12} & {13}  \cr 

 } } \right] + 12\left[ {\matrix{
   2 & { - 3}  \cr 
   { - 4} & 1  \cr 

 } } \right]$$

= $$\left[ {\matrix{
   {48} & { - 27}  \cr 
   { - 36} & {39}  \cr 

 } } \right] + \left[ {\matrix{
   {24} & { - 36}  \cr 
   { - 48} & {12}  \cr 

 } } \right]$$

= $$\left[ {\matrix{
   {72} & { - 63}  \cr 
   { - 84} & {51}  \cr 

 } } \right]$$

$$ \therefore $$ adj(3A^{2} + 12A) = $$\left[ {\matrix{
   {51} & {63}  \cr 
   {84} & {72}  \cr 

 } } \right]$$

</details>

---

### Q363. (JEE ADVANCED 2017 · medium)

How many 3 $$ \times $$ 3 matrices M with entries from {0, 1, 2} are there, for which the sum of the diagonal entries of M^{T}M is 5?

A. 198
B. 162
C. 126
D. 135

**Answer:** A

<details><summary>Solution</summary>

Sum of diagonal entries of M^{T}M is $$\sum\limits_{}^{} {a_i^2} $$

$$\sum\limits_{i = 1}^9 {a_i^2}  = 5$$

Possibilities

I. 2, 1, 0, 0, 0, 0, 0, 0, 0, which gives $${{9!} \over {7!}}$$ matrices

II. 1, 1, 1, 1, 1, 0, 0, 0, 0, which gives $${{9!} \over {4!\, \times 5!}}$$ matrices

Total matrices = 9 $$ \times $$ 8 + 9 $$ \times $$ 7 $$ \times $$ 2 = 198

</details>

---

### Q364. (JEE ADVANCED 2017 · medium)

Which of the following is(are) NOT the square of a 3 $$ \times $$ 3 matrix with real entries?

A. $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & { - 1}  \cr 

 } } \right]$$
B. $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & { - 1} & 0  \cr 
   0 & 0 & { - 1}  \cr 

 } } \right]$$
C. $$\left[ {\matrix{
   { - 1} & 0 & 0  \cr 
   0 & { - 1} & 0  \cr 
   0 & 0 & { - 1}  \cr 

 } } \right]$$
D. $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

**Answer:** A

<details><summary>Solution</summary>

For a matrix to be square of matrix with real entries, its determinant should be positive.

Option (A) : $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & { - 1}  \cr 

 } } \right]$$, determinant is NOT possible:

1($$-$$1) $$-$$ 0(0) + 0(0) = $$-$$1

Option (B) : $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & { - 1} & 0  \cr 
   0 & 0 & { - 1}  \cr 

 } } \right]$$, determinant is possible:

1(1) $$-$$ 0(0) + 0(0) = +1

Option (C) : $$\left[ {\matrix{
   { - 1} & 0 & 0  \cr 
   0 & { - 1} & 0  \cr 
   0 & 0 & { - 1}  \cr 

 } } \right]$$, determinant is NOT possible :

$$-$$1(1) $$-$$ 0(0) + 0(0) = $$-$$1

Option (D) : $$\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$, determinant is possible:

(1) $$-$$ 0(0) + 0(0) = +1

Thus, options (A) and (C) are NOT the square of a 3 $$\times$$ 3 matrix with real entries.

</details>

---

### Q365. (JEE ADVANCED 2017 · medium)

For a real number $$\alpha $$, if the system

$$\left[ {\matrix{
   1 & \alpha  & {{\alpha ^2}}  \cr 
   \alpha  & 1 & \alpha   \cr 
   {{\alpha ^2}} & \alpha  & 1  \cr 

 } } \right]\left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   { - 1}  \cr 
   1  \cr 

 } } \right]$$

of linear equations, has infinitely many solutions, then 1 + $$\alpha $$ + $$\alpha $$^{2} =


**Answer:** 1

<details><summary>Solution</summary>

It is given that

$$\left[ {\matrix{
   1 & \alpha  & {{\alpha ^2}}  \cr 
   \alpha  & 1 & \alpha   \cr 
   {{\alpha ^2}} & \alpha  & 1  \cr 

 } } \right]\left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   { - 1}  \cr 
   1  \cr 

 } } \right]$$

$$\left[ {\matrix{
   1 & \alpha  & {{\alpha ^2}}  \cr 
   \alpha  & 1 & \alpha   \cr 
   {{\alpha ^2}} & \alpha  & 1  \cr 

 } } \right] = 0$$

$$ \Rightarrow 1(1 - {\alpha ^2}) - \alpha (\alpha  - {\alpha ^3}) + {\alpha ^2}({\alpha ^2} - {\alpha ^2}) = 0$$

$$ \Rightarrow \alpha (1 - {\alpha ^2}) - {\alpha ^2}(1 - {\alpha ^2}) = 0$$

$$ \Rightarrow (1 - {\alpha ^2})(1 - {\alpha ^2}) = 0$$

$$ \Rightarrow {(1 - {\alpha ^2})^2} = 0$$

$$ \Rightarrow {\alpha ^2} = 1 \Rightarrow \alpha  =  \pm 1$$

For $$\alpha$$ = 1, the given system of linear equations has no solution.

$$\left[ {\matrix{
   { + 1} & { + 1} & { + 1}  \cr 
   { + 1} & { + 1} & { + 1}  \cr 
   { + 1} & { + 1} & { + 1}  \cr 

 } } \right]\left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   { - 1}  \cr 
   1  \cr 

 } } \right]$$

$$x + y + z = 1$$

$$x + y + z =  - 1$$

$$x + y + z = 1$$

Since two planes are parallel. So, $$\alpha$$ = 1 is rejected for $$\alpha$$ = $$-$$1 the given system of linear equations has coincident planes

$$\left[ {\matrix{
   1 & { - 1} & 1  \cr 
   { - 1} & 1 & { - 1}  \cr 
   1 & { - 1} & 1  \cr 

 } } \right]\left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   { - 1}  \cr 
   1  \cr 

 } } \right]$$

$$x - y + z = 1$$

$$ \Rightarrow  - x + y - z =  - 1 \Rightarrow x - y + z = 1$$

$$x - y + 1 = 1$$

Therefore, $$\alpha$$ = $$-$$1 is accepted. That is,

$$1 + \alpha  + {\alpha ^2} = 1 + ( - 1) + {( - 1)^2} = 1 - 1 + 1 = 1$$

$$ \Rightarrow 1 + \alpha  + {\alpha ^2} = 1$$

</details>

---

### Q366. (JEE MAIN 2016 · medium)

If    A = $$\left[ {\matrix{
   { - 4} & { - 1}  \cr 
   3 & 1  \cr 

 } } \right]$$, 

then the determinant of the matrix (A^{2016} − 2A^{2015} − A^{2014}) is :

A. 2014
B. $$-$$ 175
C. 2016
D. $$-$$ 25

**Answer:** D

<details><summary>Solution</summary>

Given,

$$A = \left[ {\matrix{
   { - 4} & { - 1}  \cr 
   3 & 1  \cr 

 } } \right]$$

$${A^2} = \left[ {\matrix{
   { - 4} & { - 1}  \cr 
   3 & 1  \cr 

 } } \right]\left[ {\matrix{
   { - 4} & { - 1}  \cr 
   3 & 1  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   {13} & 3  \cr 
   { - 9} & { - 2}  \cr 

 } } \right]$$

A^{2} $$-$$ 2A $$-$$ I

$$ = \left[ {\matrix{
   {13} & 3  \cr 
   { - 9} & { - 2}  \cr 

 } } \right] - \left[ {\matrix{
   { - 8} & { - 2}  \cr 
   6 & 2  \cr 

 } } \right] - \left[ {\matrix{
   1 & 0  \cr 
   0 & 1  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   {20} & 5  \cr 
   { - 15} & { - 5}  \cr 

 } } \right]$$

$$\left| A \right| = \left| {\matrix{
   { - 4} & { - 1}  \cr 
   3 & 1  \cr 

 } } \right|$$ $$=$$ $$-$$ 4 + 3 $$=$$ $$-$$ 1

Now, 

$$\left| {{A^{2016}} - 2{A^{2015}} - {A^{2014}}} \right|$$

$$=$$ $${\left| A \right|^{2014}}\left| {{A^2} - 2A - {\rm I}} \right|$$

$$ = {\left( { - 1} \right)^{2014}}\left| {\matrix{
   {20} & 5  \cr 
   { - 15} & { - 5}  \cr 

 } } \right|$$

$$=$$ 1 $$ \times $$ ($$-$$ 100 + 75)

$$=$$ $$-$$ 25

</details>

---

### Q367. (JEE MAIN 2016 · medium)

Let A be a 3 $$ \times $$ 3 matrix such that A^{2} $$-$$ 5A + 7I = 0

**Statement - I :**   

A^{$$-$$1} = $${1 \over 7}$$ (5I $$-$$ A).

**Statement - II :** 

The polynomial A^{3} $$-$$ 2A^{2} $$-$$ 3A + I can be reduced to 5(A $$-$$ 4I).

Then :

A. Statement-I is true, but Statement-II is false.
B. Statement-I is false, but Statement-II is true.
C. Both the statements are true.
D. Both the statements are false

**Answer:** C

<details><summary>Solution</summary>

Given,

A^{2} $$-$$ 5A + 7I = 0

$$ \Rightarrow $$   A^{2} $$-$$ 5A = $$-$$ 7I

$$ \Rightarrow $$   AAA^{$$-$$1} $$-$$ 5AA^{$$-$$1} = $$-$$ 7IA^{$$-$$1}

$$ \Rightarrow $$   AI $$-$$ 5I = $$-$$ 7A^{$$-$$1}

$$ \Rightarrow $$   A $$-$$ 5I = $$-$$ 7A^{$$-$$1}

$$ \Rightarrow $$   A^{$$-$$1} = $${1 \over 7}$$(5I $$-$$ A)

Hence, statement 1 is true.

Now A^{3} $$-$$ 2A^{2} $$-$$ 3A + I

=   A(A^{2}) $$-$$ 2A^{2} $$-$$ 3A + I

=   A(5A $$-$$ 7I) $$-$$ 2A^{2} $$-$$ 3A + I

=   5A^{2} $$-$$ 7A $$-$$ 2A^{2} $$-$$ 3A + I

=   3A^{2} $$-$$ 10A + I

=   3(5A $$-$$ 7I) $$-$$ 10A + I

=   15A $$-$$ 21A $$-$$ 10A + I

=   5A $$-$$ 20I

=   5(A $$-$$ 4I)

So, statement 2 is also correct.

</details>

---

### Q368. (JEE MAIN 2016 · medium)

If P = $$\left[ {\matrix{
   {{{\sqrt 3 } \over 2}} & {{1 \over 2}}  \cr 
   { - {1 \over 2}} & {{{\sqrt 3 } \over 2}}  \cr 

 } } \right],A = \left[ {\matrix{
   1 & 1  \cr 
   0 & 1  \cr 

 } } \right]\,\,\,$$ 

Q = PAP^{T},  then P^{T} Q^{2015} P is :

A. $$\left[ {\matrix{
   0 & {2015}  \cr 
   0 & 0  \cr 

 } } \right]$$
B. $$\left[ {\matrix{
   {2015} & 1  \cr 
   0 & {2015}  \cr 

 } } \right]$$
C. $$\left[ {\matrix{
   {2015} & 0  \cr 
   1 & {2015}  \cr 

 } } \right]$$
D. $$\left[ {\matrix{
   1 & {2015}  \cr 
   0 & 1  \cr 

 } } \right]$$

**Answer:** D

<details><summary>Solution</summary>

P = $$\left[ {\matrix{
   {{{\sqrt 3 } \over 2}} & {{1 \over 2}}  \cr 
   { - {1 \over 2}} & {{{\sqrt 3 } \over 2}}  \cr 

 } } \right]$$

$$ \therefore $$   P^{T} = $$\left[ {\matrix{
   {{{\sqrt 3 } \over 2}} & { - {1 \over 2}}  \cr 
   {{1 \over 2}} & {{{\sqrt 3 } \over 2}}  \cr 

  } } \right]$$

As    PP^{T} = P^{T}P = I

given, Q = PAP^{T}

$$ \therefore $$   P^{T}Q = P^{T}P AP^{T}

$$ \Rightarrow $$   P^{T}Q = IAP^{T} = AP^{T} [ as    P^{T}P = I]

Now, 

P^{T}  Q^{2015}  P

=  P^{T}Q   .   Q^{2014}  .  P

=  AP^{T}  Q^{2014}  P

=  AP^{T}  .  Q  .  Q^{2013}  .  P

=  A^{2}P^{T}  .  Q^{2013}  .  P

.

.

.

**=  A^{2014}  .  P^{T}QP

=  A^{2014}   .   AP^{T}P

=  A^{2015}

As   A = $$\left[ {\matrix{
   1 & 1  \cr 
   0 & 1  \cr 

 } } \right]$$

$$ \therefore $$  A^{2} =   $$\left[ {\matrix{
   1 & 1  \cr 
   0 & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 1  \cr 
   0 & 1  \cr 

 } } \right]$$   =  $$\left[ {\matrix{
   1 & 2  \cr 
   0 & 1  \cr 

 } } \right]$$

A^{3}  =  
$$\left[ {\matrix{
   1 & 2  \cr 
   0 & 1  \cr 

 } } \right]$$ $$\left[ {\matrix{
   1 & 1  \cr 
   0 & 1  \cr 

 } } \right]$$  =  $$\left[ {\matrix{
   1 & 3  \cr 
   0 & 1  \cr 

 } } \right]$$

A^{2015}  =  $$\left[ {\matrix{
   1 & {2015}  \cr 
   0 & 1  \cr 

 } } \right]$$**

</details>

---

### Q369. (JEE MAIN 2016 · medium)

The number of distinct real roots of the equation,  

$$\left| {\matrix{
   {\cos x} & {\sin x} & {\sin x}  \cr 
   {\sin x} & {\cos x} & {\sin x}  \cr 
   {\sin x} & {\sin x} & {\cos x}  \cr 

 } } \right| = 0$$ in the interval $$\left[ { - {\pi  \over 4},{\pi  \over 4}} \right]$$ is :

A. 4
B. 3
C. 2
D. 1

**Answer:** C

<details><summary>Solution</summary>

Given, 

$$\left| {\matrix{
   {\cos x} & {\sin x} & {\sin x}  \cr 
   {\sin x} & {\cos x} & {\sin x}  \cr 
   {\sin x} & {\sin x} & {\cos x}  \cr 

 } } \right| = 0$$

R_{1}  $$ \to $$  R_{1}  $$-$$  R_{3}

R_{1}  $$ \to $$  R_{2}  $$-$$  R_{3}

$$\left| {\matrix{
   {\cos x - \sin x} & 0 & {\sin x - \cos x}  \cr 
   0 & {\cos x - \sin x} & {\sin x - \cos x}  \cr 
   {\sin x} & {\sin x} & { \cos x}  \cr 

 } } \right| = 0$$

C_{3}  $$ \to $$  C_{3}  +  C_{2}

$$\left| {\matrix{
   {\cos x - \sin x} & 0 & {\sin x - \cos x}  \cr 
   0 & {\cos x - \sin x} & 0  \cr 
   {\sin x} & {\sin x} & {\sin x + \cos x}  \cr 

 } } \right| = 0$$

Expanding using  first column, 

(cosx $$-$$ sinx)(cos $$-$$ sinx) (sinx + cos x) 

      + sinx (cosx $$-$$ sinx) (sinx $$-$$ cosx)  =  0

$$ \Rightarrow $$   (cosx $$-$$ sinx)^{2} (sinx + cosx)

     $$+$$ sinx (cosx $$-$$ sinx)^{2} = 0

$$ \Rightarrow $$    (cosx $$-$$ sinx)^{2} (sinx + cosx $$+$$ sinx) =  0

$$ \Rightarrow $$    (2sinx + cosx )(cosx $$-$$ sinx)^{2} = 0

$$ \therefore $$   cosx = -2sinx   or  cosx   =  sinx

$$ \Rightarrow $$ tanx = $$ - {1 \over 2}$$ or tanx = 1

$$ \therefore $$ x = $$ - {\tan ^{ - 1}}\left( {{1 \over 2}} \right)$$, $${\pi  \over 4}$$

$$ \therefore $$   Number of solutions   =  2

</details>

---

### Q370. (JEE MAIN 2016 · medium)

The system of linear equations 

$$\matrix{
   {x + \lambda y - z = 0}  \cr 
   {\lambda x - y - z = 0}  \cr 
   {x + y - \lambda z = 0}  \cr 

 } $$ 

has a non-trivial solution for :

A. infinitely many values of $$\lambda .$$
B. exactly one value of $$\lambda .$$
C. exactly two values of $$\lambda .$$
D. exactly three values of $$\lambda .$$

**Answer:** D

<details><summary>Solution</summary>

For non-trivial solution, we have

$$\left| {\matrix{
   1 & \lambda  & { - 1}  \cr 
   \lambda  & { - 1} & { - 1}  \cr 
   1 & 1 & { - \lambda }  \cr 

 } } \right| = 0$$

$$ \Rightarrow 1(\lambda  + 1) - \lambda ( - {\lambda ^2} + 1) - 1(\lambda  + 1) = 0$$

$$ \Rightarrow \lambda ({\lambda ^2} - 1) = 0$$

$$ \Rightarrow \lambda  =  - 1,0,1$$

</details>

---

### Q371. (JEE MAIN 2016 · medium)

If $$A = \left[ {\matrix{
   {5a} & { - b}  \cr 
   3 & 2  \cr 

 } } \right]$$  and $$A$$ adj $$A=A$$ $${A^T},$$ then $$5a+b$$ is equal to :

A. $$4$$
B. $$13$$
C. $$-1$$
D. $$5$$

**Answer:** D

<details><summary>Solution</summary>

$$A\left( {Adj\,\,A} \right) = A\,{A^T}$$

$$ \Rightarrow {A^{ - 1}}A\left( {adj\,\,A} \right) = {A^{ - 1}}A\,{A^T}$$

$$Adj\,\,A = {A^T}$$

$$ \Rightarrow \left[ {\matrix{
   2 & b  \cr 
   { - 3} & {5a}  \cr 

 } } \right] = \left[ {\matrix{
   {5a} & 3  \cr 
   { - b} & 2  \cr 

 } } \right]$$

$$ \Rightarrow a = {2 \over 5}\,\,$$ and $$\,\,b = 3$$

$$ \Rightarrow 5a + b = 5$$

</details>

---

### Q372. (JEE ADVANCED 2016 · medium)

Let $$P = \left[ {\matrix{
   1 & 0 & 0  \cr 
   4 & 1 & 0  \cr 
   {16} & 4 & 1  \cr 

 } } \right]$$ and I be the identity matrix of order 3. If $$Q = [{q_{ij}}]$$ is a matrix such that $${P^{50}} - Q = I$$ and $${{{q_{31}} + {q_{32}}} \over {{q_{21}}}}$$ equals

A. 52
B. 103
C. 201
D. 205

**Answer:** B

<details><summary>Solution</summary>

Here, $$P = \left[ {\matrix{
   1 & 0 & 0  \cr 
   4 & 1 & 0  \cr 
   {16} & 4 & 1  \cr 

 } } \right]$$

$$\therefore$$ $${P^2} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   4 & 1 & 0  \cr 
   {16} & 4 & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 0 & 0  \cr 
   4 & 1 & 0  \cr 
   {16} & 4 & 1  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   1 & 0 & 0  \cr 
   {4 + 4} & 1 & 0  \cr 
   {16 + 32} & {4 + 4} & 1  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   1 & 0 & 0  \cr 
   {4 \times 2} & 1 & 0  \cr 
   {16(1 + 2)} & {4 \times 2} & 1  \cr 

 } } \right]$$ ...... (i)

and $${P^3} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   {4 \times 2} & 1 & 0  \cr 
   {16(1 + 2)} & {4 \times 2} & 1  \cr 

 } } \right]\left[ {\matrix{
   1 & 0 & 0  \cr 
   4 & 1 & 0  \cr 
   {16} & 4 & 1  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   1 & 0 & 0  \cr 
   {4 \times 3} & 1 & 0  \cr 
   {16(1 + 2 + 3)} & {4 \times 3} & 1  \cr 

 } } \right]$$ ..... (ii)

From symmetry,

$${P^{50}} = \left[ {\matrix{
   1 & 0 & 0  \cr 
   {4 \times 50} & 1 & 0  \cr 
   {16(1 + 2 + 3 + .... + 50)} & {4 \times 50} & 1  \cr 

 } } \right]$$

$$\because$$ $${P^{50}} - Q = I$$ [given]

$$\therefore$$ $$\left[ {\matrix{
   {1 - {q_{11}}} & { - {q_{12}}} & { - {q_{13}}}  \cr 
   {200 - {q_{21}}} & {1 - {q_{22}}} & { - {q_{23}}}  \cr 
   {16 \times {{50} \over 2}(51) - {q_{31}}} & {200 - {q_{32}}} & {1 - {q_{33}}}  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$$ \Rightarrow 200 - {q_{21}} = 0$$, $${{16 \times 50 \times 51} \over 2} - {q_{31}} = 0$$, $$200 - {q_{32}} = 0$$

$$\therefore$$ $${q_{21}} = 200$$, $${q_{32}} = 200$$, $${q_{31}} = 20400$$

Thus, $${{{q_{31}} + {q_{32}}} \over {{q_{21}}}} = {{20400 + 200} \over {200}}$$

$$ = {{20600} \over {200}} = 103$$

</details>

---

### Q373. (JEE ADVANCED 2016 · easy)

Let a, $$\lambda$$, m $$\in$$ R. Consider the system of linear equations

ax + 2y = $$\lambda$$

3x $$-$$ 2y = $$\mu$$

Which of the following statements is(are) correct?

A. If a = $$-$$3, then the system has infinitely many solutions for all values of $$\lambda$$ and $$\mu$$.
B. If a $$\ne$$ $$-$$3, then the system has a unique solution for all values of $$\lambda$$ and $$\mu$$.
C. If $$\lambda$$  + $$\mu$$ = 0, then the system has infinitely many solutions for a = $$-$$3.
D. If $$\lambda$$ + $$\mu$$ $$\ne$$ 0, then the system has no solution for a = -3.

**Answer:** B

<details><summary>Solution</summary>

The given system of linear equation is

ax + 2y = $$\lambda$$

3x $$-$$ 2y = $$\mu$$

By Cramer's rule, we have

$$\Delta  = \left| {\matrix{
   a & 2  \cr 
   3 & { - 2}  \cr 

 } } \right| =  - 2a - 6 =  - 2(a + 3)$$

$${\Delta _1} = \left| {\matrix{
   \lambda  & 2  \cr 
   \mu  & { - 2}  \cr 

 } } \right| =  - 2\lambda  - 2\mu  =  - 2(\lambda  + \mu )$$

$${\Delta _2} = \left| {\matrix{
   a & \lambda   \cr 
   3 & \mu   \cr 

 } } \right| = (a\mu  - 3\lambda )$$

For unique solution: $$\Delta$$ $$\ne$$ 0 $$\Rightarrow$$ a + 3 $$\ne$$ 0 $$\Rightarrow$$ a $$\ne$$ $$-$$3, where $$\lambda$$ and $$\mu$$ can take any values.

Hence, option (B) is correct.

For infinite solution: $$\Delta$$ = 0, $$\Delta$$_{1} and $$\Delta$$_{2} are zero.

That is, a = $$-$$3 and $$\lambda$$ + $$\mu$$ = 0 or a$$\mu$$ $$-$$ 3$$\lambda$$ = 0.

Hence, options (C) are correct.

For no solution: $$\Delta$$ = 0 and either $$\Delta$$_{1} or $$\Delta$$_{2} is non-zero.

That is, a = $$-$$3 and $$\lambda$$ + $$\mu$$ $$\ne$$ 0.

Hence, option (D) is correct.

</details>

---

### Q374. (JEE ADVANCED 2016 · hard)

Let $$P = \left[ {\matrix{
   3 & { - 1} & { - 2}  \cr 
   2 & 0 & \alpha   \cr 
   3 & { - 5} & 0  \cr 

 } } \right]$$, where $$\alpha$$ $$\in$$ R. Suppose $$Q = [{q_{ij}}]$$ is a matrix such that PQ = kl, where k $$\in$$ R, k $$\ne$$ 0 and I is the identity matrix of order 3. If $${q_{23}} =  - {k \over 8}$$ and $$\det (Q) = {{{k^2}} \over 2}$$, then

A. $$\alpha$$ = 0, k = 8
B. $$4\alpha  - k + 8 = 0$$
C. $$\det (Padj(Q)) = {2^9}$$
D. $$\det (Qadj(P)) = {2^{13}}$$

**Answer:** B

<details><summary>Solution</summary>

$$P = \left[ {\matrix{
   3 & { - 1} & { - 2}  \cr 
   2 & 0 & \alpha   \cr 
   3 & { - 5} & 0  \cr 

 } } \right]$$

Now, $$\left| P \right| = 3(5\alpha ) + 1( - 3\alpha ) - 2( - 10)$$

$$ = 12\alpha  + 20$$ ....... (i)

$$\therefore$$ $$(P) = {\left[ {\matrix{
   {5\alpha } & {2\alpha } & { - 10}  \cr 
   { - 10} & 6 & {12}  \cr 
   { - \alpha } & { - (3\alpha  + 4)} & 2  \cr 

 } } \right]^T}$$

$$ = \left[ {\matrix{
   {5\alpha } & { - 10} & { - \alpha }  \cr 
   {2\alpha } & 6 & { - 3\alpha  - 4}  \cr 
   { - 10} & {12} & 2  \cr 

 } } \right]$$ ...... (ii)

As, $$PQ = kI$$

$$ \Rightarrow \left| P \right|\left| Q \right| = \left| {kI} \right|$$

$$ \Rightarrow \left| P \right|\left| Q \right| = {k^3}$$

$$ \Rightarrow \left| P \right|\left( {{{{k^2}} \over 2}} \right) = {k^3}$$ [given, $$\left| Q \right| = {{{k^2}} \over 2}$$]

$$ \Rightarrow \left| P \right| = 2k$$ ......(iii)

$$\because$$ $$PQ = ki$$

$$\therefore$$ $$Q = k{p^{ - 1}}I$$

$$ = k\,.\,{{adj\,P} \over {\left| P \right|}} = {{k(adj\,P)} \over {2k}}$$ [from Eq. (iii)]

$$ = {{adj\,P} \over 2}$$

$$ = {1 \over 2}\left[ {\matrix{
   {5\alpha } & { - 10} & { - \alpha }  \cr 
   {2\alpha } & 6 & { - 3\alpha  - 4}  \cr 
   { - 10} & {12} & 2  \cr 

 } } \right]$$

$$\therefore$$ $${q_{23}} = {{ - 3\alpha  - 4} \over 2}$$ [given, $${q_{23}} =  - {k \over 8}$$]

$$ \Rightarrow  - {{(3\alpha  + 4)} \over 2} =  - {k \over 8}$$

$$ \Rightarrow (3\alpha  + 4) \times 4 = k$$

$$ \Rightarrow 12\alpha  + 16 = k$$ ...... (iv)

From Eq. (iii), $$\left| P \right| = 2k$$

$$ \Rightarrow 12\alpha  + 20 = 2k$$ [from Eq. (i)] ...... (v)

On solving Eqs. (iv) and (v), we get

$$\alpha$$ = $$-$$1 and k = 4 ....... (vi)

$$\therefore$$ $$4\alpha  - k + 8 =  - 4 - 4 + 8 = 0$$

$$\therefore$$ Option (b) is correct.

Now, $$\left| {P\,adj(Q)} \right| = \left| P \right|\left| {adj\,Q} \right|$$

$$ = 2k{\left( {{{{k^2}} \over 2}} \right)^2} = {{{k^5}} \over 2} = {{{2^{10}}} \over 2} = {2^9}$$

$$\therefore$$ Option (c) is correct.

</details>

---

### Q375. (JEE ADVANCED 2016 · medium)

The total number of distinct x $$\in$$ R for which

$$\left| {\matrix{
   x & {{x^2}} & {1 + {x^3}}  \cr 
   {2x} & {4{x^2}} & {1 + 8{x^3}}  \cr 
   {3x} & {9{x^2}} & {1 + 27{x^3}}  \cr 

 } } \right| = 10$$ is ______________.


**Answer:** 2

<details><summary>Solution</summary>

Given, $$\left| {\matrix{
   x & {{x^2}} & {1 + {x^3}}  \cr 
   {2x} & {4{x^2}} & {1 + 8{x^3}}  \cr 
   {3x} & {9{x^2}} & {1 + 27{x^3}}  \cr 

 } } \right| = 10$$

$$ \Rightarrow x\,.\,{x^2}\left| {\matrix{
   1 & 1 & {1 + {x^3}}  \cr 
   2 & 4 & {1 + 8{x^3}}  \cr 
   3 & 9 & {1 + 27{x^3}}  \cr 

 } } \right| = 10$$

Apply R_{2} $$\to$$ R_{2} $$-$$ 2R_{1} and R_{3} $$\to$$ R_{3} $$-$$ 3R_{1}, we get

$${x^3}\left| {\matrix{
   1 & 1 & {1 + {x^3}}  \cr 
   0 & 2 & { - 1 + 6{x^3}}  \cr 
   0 & 6 & { - 2 + 24{x^3}}  \cr 

 } } \right| = 10$$

$$ \Rightarrow {x^3}\,.\,\left| {\matrix{
   2 & {6{x^2} - 1}  \cr 
   6 & {24{x^3} - 2}  \cr 

 } } \right| = 10$$

$$ \Rightarrow {x^3}(48{x^3} - 4 - 36{x^3} + 6) = 10$$

$$ \Rightarrow 12{x^6} + 2{x^3} = 10$$

$$ \Rightarrow 6{x^6} + {x^3} - 5 = 0$$

$$ \Rightarrow 6{({x^3})^2} + {x^3} - 5 = 6$$

$$ \Rightarrow 6{({x^3})^2} + 6{x^3} - 5{x^3} - 5 = 0$$

$$ \Rightarrow 6{x^3}({x^3} + 1) - 5({x^3} + 1) = 0$$

$$ \Rightarrow (6{x^3} - 5)({x^2} - x + 1)(x + 1) = 0$$

$$\therefore$$ $$x = {\left( {{5 \over 6}} \right)^{1/3}}, - 1$$

Hence, the number of real solutions is 2.

</details>

---

### Q376. (JEE ADVANCED 2016 · medium)

Let $$z = {{ - 1 + \sqrt 3 i} \over 2}$$, where $$i = \sqrt { - 1} $$, and r, s $$\in$$ {1, 2, 3}. Let $$P = \left[ {\matrix{
   {{{( - z)}^r}} & {{z^{2s}}}  \cr 
   {{z^{2s}}} & {{z^r}}  \cr 

 } } \right]$$ and I be the identity matrix of order 2. Then the total number of ordered pairs (r, s) for which P^{2} = $$-$$I is ____________.


**Answer:** 1

<details><summary>Solution</summary>

Here, $$z = {{ - 1 + i\sqrt 3 } \over 2} = \omega $$

$$\because$$ $$P = \left[ {\matrix{
   {{{( - \omega )}^r}} & {{\omega ^{2s}}}  \cr 
   {{\omega ^{2s}}} & {{\omega ^r}}  \cr 

 } } \right]$$

$${P^2} = \left[ {\matrix{
   {{{( - \omega )}^r}} & {{\omega ^{2s}}}  \cr 
   {{\omega ^{2s}}} & {{\omega ^r}}  \cr 

 } } \right]\left[ {\matrix{
   {{{( - \omega )}^r}} & {{\omega ^{2s}}}  \cr 
   {{\omega ^{2s}}} & {{\omega ^r}}  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   {{\omega ^{2r}} + {\omega ^{4s}}} & {{\omega ^{r + 2s}}[{{( - 1)}^r} + 1]}  \cr 
   {{\omega ^{r + 2s}}[{{( - 1)}^r} + 1]} & {{\omega ^{4s}} + {\omega ^{2r}}}  \cr 

 } } \right]$$

Given, $${P^2} =  - I$$

$$\therefore$$ $${\omega ^{2r}} + {\omega ^{4s}} =  - 1$$

and $${\omega ^{r + 2s}}[{( - 1)^r} + 1] = 0$$

Since, r $$\in$$ {1, 2, 3} and ($$-$$1)^{r} + 1 = 0

$$\Rightarrow$$ r = {1, 3}

Also, $${\omega ^{2r}} + {\omega ^{4s}} =  - 1$$

If r = 1, then $${\omega ^2} + {\omega ^{4s}} =  - 1$$

which is only possible, when s = 1.

As, $${\omega ^2} + {\omega ^4} =  - 1$$

$$\therefore$$ r = 1, s = 1

Again, if r = 3, then

$${\omega ^6} + {\omega ^{4s}} =  - 1$$

$$ \Rightarrow {\omega ^{4s}} =  - 2$$ [never possible]

$$\therefore$$ r $$\ne$$ 3

$$\Rightarrow$$ (r, s) = (1, 1) is the only solution.

Hence, the total number of ordered pairs is 1.

</details>

---

### Q377. (JEE MAIN 2015 · medium)

If $$A = \left[ {\matrix{
   1 & 2 & 2  \cr 
   2 & 1 & { - 2}  \cr 
   a & 2 & b  \cr 

 } } \right]$$ is a matrix satisfying the equation 

$$A{A^T} = 9\text{I},$$ where $$I$$ is $$3 \times 3$$ identity matrix, then the ordered 

pair $$(a, b)$$ is equal to :

A. $$(2, 1)$$
B. $$(-2, -1)$$
C. $$(2, -1)$$
D. $$(-2, 1)$$

**Answer:** B

<details><summary>Solution</summary>

$$\left[ {\matrix{
   1 & 2 & 2  \cr 
   2 & 1 & { - 2}  \cr 
   a & 2 & b  \cr 

 } } \right]\left[ {\matrix{
   1 & 2 & a  \cr 
   2 & 1 & 2  \cr 
   2 & { - 2} & b  \cr 

 } } \right] = \left[ {\matrix{
   9 & 0 & 0  \cr 
   0 & 9 & 0  \cr 
   0 & 0 & 9  \cr 

 } } \right]$$

$$ \Rightarrow \left[ {\matrix{
   {1 + 4 + 4} & {2 + 2 - 4} & {a + 4 + 2b}  \cr 
   {2 + 2 - 4} & {4 + 1 + 4} & {2a + 2 - 2b}  \cr 
   {a + 4 + 2b} & {2a + 2 - 2b} & {{a^2} + 4 + {b^2}}  \cr 

 } } \right]$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = \left[ {\matrix{
   9 & 0 & 0  \cr 
   0 & 9 & 0  \cr 
   0 & 0 & 9  \cr 

 } } \right]$$

$$ \Rightarrow a + 4 + 2b = 0$$  $$ \Rightarrow a + 2b =  - 4\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( i \right)$$

$$2a + 2 - 2b = 0 \Rightarrow 2a - 2b =  - 2$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$\,\,\,\,\,\,\,\,\\,$$ $$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, \Rightarrow a - b =  - 1\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( {ii} \right)$$

On solving $$(i)$$ and $$(ii)$$ we get 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$\,\,\,\,\,\,\,\,$$ $$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, - 1 + b + 2b =  - 4\,\,\,\,\,\,\,\,\,\,\,\,...\left( i \right)$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$$$b=-1$$ and $$a=-2$$

$$\left( {a,b} \right) = \left( { - 2, - 1} \right)$$

</details>

---

### Q378. (JEE MAIN 2015 · medium)

The set of all values of $$\lambda $$ for which the system of linear equations:

$$\matrix{
   {2{x_1} - 2{x_2} + {x_3} = \lambda {x_1}}  \cr 
   {2{x_1} - 3{x_2} + 2{x_3} = \lambda {x_2}}  \cr 
   { - {x_1} + 2{x_2} = \lambda {x_3}}  \cr 

 } $$

has a non-trivial solution

A. contains two elements
B. contains more than two elements
C. in an empty set
D. is a singleton

**Answer:** A

<details><summary>Solution</summary>

$$\left. {\matrix{
   {2{x_1} - 2{x_2} + {x^3} = \lambda {x_1}}  \cr 
   {2{x_1} - 3{x_2} + 2{x_3} = \lambda {x_2}}  \cr 
   {\,\,\,\,\,\,\,\,\,\, - {x_1} + 2{x_2} = \lambda {x_3}}  \cr 

 } } \right\}$$

$$\eqalign{
  &  \Rightarrow \,\,\,\,\,\,\,\left( {2 - \lambda } \right){x_1} - 2{x_2} + {x_3} = 0  \cr 
  & \,\,\,\,\,\,\,\,\,\,\,\,2{x_1} - \left( {3 + \lambda } \right){x_2} + 2{x_3} = 0  \cr 
  & \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, - {x_1} + 2{x_2} - \lambda {x_3} = 0 \cr} $$

For non-trivial solution, $$\Delta  = 0$$

i.e. $$\,\,\,\left| {\matrix{
   {2 - \lambda } & { - 2} & 1  \cr 
   2 & { - \left( {3 + \lambda } \right)} & 2  \cr 
   { - 1} & 2 & { - \lambda }  \cr 

 } } \right| = 0$$

$$ \Rightarrow \left( {2 - \lambda } \right)\left[ {\lambda \left( {3 + \lambda } \right) - 4} \right] + $$

$$\,\,\,\,\,\,\,\,\,2\left[ { - 2\lambda  + 2} \right] + 1\left[ {4 - \left( {3 + \lambda } \right)} \right] = 0$$

$$ \Rightarrow {\lambda ^3} + {\lambda ^2} - 5\lambda  + 3 = 0$$

$$ \Rightarrow \lambda  = 1,1,3$$

Hence, $$\lambda $$ has $$2$$ values.

</details>

---

### Q379. (JEE ADVANCED 2015 · medium)

Let X and Y be two arbitrary, 3 $$\times$$ 3, non-zero, skew-symmetric matrices and Z be an arbitrary 3 $$\times$$ 3, non-zero, symmetric matrix. Then which of the following matrices is(are) skew symmetric?

A. Y^{3}Z^{4} $$-$$ Z^{4}Y^{3}
B. X^{44} + Y^{44}
C. X^{4}Z^{3} $$-$$ Z^{3}X^{4}
D. X^{23} + Y^{23}

**Answer:** C

<details><summary>Solution</summary>

Given,

$${X^T} =  - X,{Y^T} =  - Y,{Z^T} = Z$$

(a) Let $$P = {Y^3}{Z^4} - {Z^4}{Y^3}$$

Then, $${P^T} = {({Y^3}{Z^4})^T} - {({Z^4}{Y^3})^T}$$

$$ = {({Z^T})^4}{({Y^T})^3} - {({Y^T})^3}{({Z^T})^4}$$

$$ =  - {Z^4}{Y^3} + {Y^3}{Z^4} = P$$

$$\therefore$$ P is symmetric matrix.

(b) Let $$P = {X^{44}} + {Y^{44}}$$

Then, $${P^T} = {({X^T})^{44}} + {({Y^T})^{44}}$$

$$ = {X^{44}} + {Y^{44}} = P$$

$$\therefore$$ P is symmetric matrix.

(c) Let $$P = {X^4}{Z^3} - {Z^3}{X^4}$$

Then, $${P^T} = {({X^4}{Z^3})^T} - {({Z^3}{X^4})^T}$$

$$ = {({Z^T})^3}{({X^T})^4} - {({X^T})^4}{({Z^T})^3}$$

$$ = {Z^3}{X^4} - {X^4}{Z^3}$$

$$ =  - P$$

$$\therefore$$ P is skew-symmetric matrix.

(d) Let $$P = {X^{23}} + {Y^{23}}$$

Then, $${P^T} = {({X^T})^{23}} + {({Y^T})^{23}}$$

$$ =  - {X^{23}} - {Y^{23}}$$

$$ =  - P$$

$$\therefore$$ P is skew-symmetric matrix.

</details>

---

### Q380. (JEE ADVANCED 2015 · hard)

Which of the following values of $$\alpha$$ satisfy the equation

$$\left| {\matrix{
   {{{(1 - \alpha )}^2}} & {{{(1 + 2\alpha )}^2}} & {{{(1 + 3\alpha )}^2}}  \cr 
   {{{(2 + \alpha )}^2}} & {{{(2 + 2\alpha )}^2}} & {{{(2 + 3\alpha )}^2}}  \cr 
   {{{(3 + \alpha )}^2}} & {{{(3 + 2\alpha )}^2}} & {{{(3 + 3\alpha )}^2}}  \cr 

 } } \right| =  - 648\alpha $$ ?

A. $$-$$4
B. 9
C. $$-$$9
D. 4

**Answer:** B

<details><summary>Solution</summary>

$$\left| {\matrix{
   {{{(1 - \alpha )}^2}} & {{{(1 + 2\alpha )}^2}} & {{{(1 + 3\alpha )}^2}}  \cr 
   {{{(2 + \alpha )}^2}} & {{{(2 + 2\alpha )}^2}} & {{{(2 + 3\alpha )}^2}}  \cr 
   {{{(3 + \alpha )}^2}} & {{{(3 + 2\alpha )}^2}} & {{{(3 + 3\alpha )}^2}}  \cr 

 } } \right| =  - 648\alpha $$

Applying $${R_3} \to {R_3} - {R_2},{R_2} \to {R_2},{R_1}$$, we get

$$\left| {\matrix{
   {{{(1 - \alpha )}^2}} & {{{(1 + 2\alpha )}^2}} & {{{(1 + 3\alpha )}^2}}  \cr 
   {3 + 2\alpha } & {3 + 4\alpha } & {3 + 6\alpha }  \cr 
   {5 + 2\alpha } & {5 + 4\alpha } & {5 + 6\alpha }  \cr 

 } } \right| =  - 648\alpha $$

Applying $${R_3} \to {R_3} - {R_2}$$, we get

$$\left| {\matrix{
   {{{(1 - \alpha )}^2}} & {{{(1 + 2\alpha )}^2}} & {{{(1 + 3\alpha )}^2}}  \cr 
   {3 + 2\alpha } & {3 + 4\alpha } & {3 + 6\alpha }  \cr 
   2 & 2 & 2  \cr 

 } } \right| =  - 648\alpha $$

Applying $${C_3} \to {C_3} - {C_2},{C_2} \to {C_2} - {C_1}$$, we get

$$\left| {\matrix{
   {{{(1 - \alpha )}^2}} & {{{(1 + 2\alpha )}^2}} & {{{(1 + 3\alpha )}^2}}  \cr 
   {3 + 2\alpha } & {2\alpha } & {2\alpha }  \cr 
   2 & 0 & 0  \cr 

 } } \right| =  - 648\alpha $$

Expanding, $$2{\alpha ^2}(3\alpha  + 2) - 2{\alpha ^2}(5\alpha  + 2) =  - 324\alpha $$

$$ \Rightarrow  - 4{\alpha ^3} =  - 324\alpha  \Rightarrow \alpha ({\alpha ^2} - 81) = 0$$

$$\therefore$$ $$\alpha  = 0, - 9,9$$

</details>

---

### Q381. (JEE MAIN 2014 · medium)

If $$A$$ is a $$3 \times 3$$ non-singular matrix such that $$AA'=A'A$$ and 

$$B = {A^{ - 1}}A',$$ then $$BB'$$ equals:

A. $${B^{ - 1}}$$
B. $$\left( {{B^{ - 1}}} \right)'$$
C. $$I+B$$
D. $$I$$

**Answer:** D

<details><summary>Solution</summary>

$$BB' = B\left( {{A^{ - 1}}A'} \right)' = B\left( {A'} \right)'\left( {{A^{ - 1}}} \right)' = BA\left( {{A^{ - 1}}} \right)'$$

$$ = \left( {{A^{ - 1}}A'} \right)\left( {A\left( {{A^{ - 1}}} \right)'} \right)$$

$$ = {A^{ - 1}}A.A'.\left( {{A^{ - 1}}} \right)'\,\,\,\,\,\,$$ $$\left\{ {} \right.$$ as $$\,\,\,\,\,\,$$ $$AA' = A'A$$ $$\left. \, \right\}$$

$$ = I\left( {{A^{ - 1}}A} \right)'$$

$$ = I.I = {I^2} = I$$

</details>

---

### Q382. (JEE MAIN 2014 · medium)

If $$\alpha ,\beta  \ne 0,$$ and $$f\left( n \right) = {\alpha ^n} + {\beta ^n}$$ and 
$$$\left| {\matrix{
   3 & {1 + f\left( 1 \right)} & {1 + f\left( 2 \right)}  \cr 
   {1 + f\left( 1 \right)} & {1 + f\left( 2 \right)} & {1 + f\left( 3 \right)}  \cr 
   {1 + f\left( 2 \right)} & {1 + f\left( 3 \right)} & {1 + f\left( 4 \right)}  \cr 

 } } \right|$$$

 $$ = K{\left( {1 - \alpha } \right)^2}{\left( {1 - \beta } \right)^2}{\left( {\alpha  - \beta } \right)^2},$$ then $$K$$ is equal to :

A. $$1$$
B. $$-1$$
C. $$\alpha \beta $$
D. $${1 \over {\alpha \beta }}$$

**Answer:** A

<details><summary>Solution</summary>

Consider

$$\left| {\matrix{
   3 & {1 + f\left( 1 \right)} & {1 + f\left( 2 \right)}  \cr 
   {1 + f\left( 1 \right)} & {1 + f\left( 2 \right)} & {1 + f\left( 3 \right)}  \cr 
   {1 + f\left( 2 \right)} & {1 + f\left( 3 \right)} & {1 + f\left( 4 \right)}  \cr 

 } } \right|$$

$$\,\,\,\,\,\,\,\,\,\,\, = \left| {\matrix{
   {1 + 1 + 1} & {1 + \alpha  + \beta } & {1 + {\alpha ^2} + {\beta ^2}}  \cr 
   {1 + \alpha  + \beta } & {1 + {\alpha ^2} + {\beta ^2}} & {1 + {\alpha ^3} + {\beta ^3}}  \cr 
   {1 + {\alpha ^2} + {\beta ^2}} & {1 + {\alpha ^3} + {\beta ^3}} & {1 + {\alpha ^4} + {\beta ^4}}  \cr 

 } } \right|$$

$$\,\,\,\,\,\,\,\,\,\,\, = \left| {\matrix{
   1 & 1 & 1  \cr 
   1 & \alpha  & \beta   \cr 
   1 & {{\alpha ^2}} & {{\beta ^2}}  \cr 

 } } \right| \times \left| {\matrix{
   1 & 1 & 1  \cr 
   1 & \alpha  & \beta   \cr 
   1 & {{\alpha ^2}} & {{\beta ^2}}  \cr 

 } } \right|$$

$$\,\,\,\,\,\,\,\,\,\,\, = {\left| {\matrix{
   1 & 1 & 1  \cr 
   1 & \alpha  & \beta   \cr 
   1 & {{\alpha ^2}} & {{\beta ^2}}  \cr 

 } } \right|^2}$$

$$\,\,\,\,\,\,\,\,\,\,\, = {\left[ {\left( {1 - \alpha } \right)\left( {1 - \beta } \right)\left( {\alpha  - \beta } \right)} \right]^2}$$

So, $$k=1$$

</details>

---

### Q383. (JEE ADVANCED 2014 · medium)

Let M be a 2 $$\times$$ 2 symmetric matrix with integer entries. Then, M is invertible, if

A. the first column of M is the transpose of the second row of M
B. the second row of M is the transpose of the first column of M
C. M is a diagonal matrix with non-zero entries in the main diagonal
D. the product of entries in the main diagonal of M is not the square of an integer

**Answer:** C

<details><summary>Solution</summary>

Note : A square matrix M is invertible if det(M) or | M | $$\ne$$ 0.

Let $$M = \left[ {\matrix{
   a & b  \cr 
   b & c  \cr 

 } } \right]$$

(a) Given that $$\left[ {\matrix{
   a  \cr 
   b  \cr 

 } } \right] = \left[ {\matrix{
   b  \cr 
   c  \cr 

 } } \right]$$

$$ \Rightarrow a = b = c = \alpha $$ (let)

$$ \Rightarrow M = \left[ {\matrix{
   \alpha  & \alpha   \cr 
   \alpha  & \alpha   \cr 

 } } \right]$$

$$\Rightarrow$$ | M | = 0

$$\Rightarrow$$ M is non-invertible.

(b) Given that [bc] = [ab]

$$ \Rightarrow a = b = c = \alpha $$ (let)

Again | M | = 0

$$\Rightarrow$$ M is non-invertible.

(c) As given $$M = \left[ {\matrix{
   a & 0  \cr 
   0 & c  \cr 

 } } \right]$$

$$ \Rightarrow \left| M \right| = ac \ne 0$$ ($$\because$$ a and c are non-zero)

$$\Rightarrow$$ M is invertible.

(d) $$M = \left[ {\matrix{
   a & b  \cr 
   b & c  \cr 

 } } \right] \Rightarrow \left| M \right| = ac - {b^2} \ne 0$$

$$\because$$ ac is not equal to square of an integer.

$$\therefore$$ M is invertible.

</details>

---

### Q384. (JEE ADVANCED 2014 · medium)

Let M and N be two 3 $$\times$$ 3 matrices such that MN = NM. Further, if M $$\ne$$ N^{2} and M^{2} = N^{4}, then

A. determinant of (M^{2} + MN^{2}) is 0
B. there is a 3 $$\times$$ 3 non-zero matrix U such that (M^{2} + MN^{2}) U is zero matrix
C. determinant of (M^{2} + MN^{2}) $$\ge$$ 1
D. for a 3 $$\times$$ 3 matrix U, if (M^{2} + MN^{2}) U equals the zero matrix, then U is the zero matrix

**Answer:** A

<details><summary>Solution</summary>

Given MN = NM. Therefore, a^{2} $$-$$ b^{2} = (a + b) (a $$-$$ b) of algebra of numbers is applicable.

Now, M^{2} = N^{4} $$\Rightarrow$$ M^{2} $$-$$ N^{4} = 0 (Null matrix)

$$\Rightarrow$$ (M + N^{2}) (M $$-$$ N^{2}) = 0

Since M $$\ne$$ N^{2} (given), the possibilities are

(M + N^{2}) = 0 and M $$-$$ N^{2} $$\ne$$ 0 (1)

or (M + N^{2}) $$\ne$$ 0 and M + N^{2} $$\ne$$ 0 (2)

Now, we know if A and B are non-null square matrix nd AB = 0, then A and B both are singular, that is, | A | = 0 and | B | = 0 and AB = 0.

Note : For example, let A be non-singular. Therefore, B = In(2) = A^{$$-$$1} AB = 0 (since AB = 0 is assumed).

Hence, B is singular, which is a contradiction and A has to be singular. Similarly, B also has to be singular.

Therefore, from Eqs. (1) and (2), we conclude the only possibility is | M + N^{2} | = 0.

Now checking options :

(A) | M^{2} + MN^{2} | = | M || M + N^{2} | = 0

Hence, option (A) is correct.

(B) (M^{2} + MN^{2}) U = 0

Since, M^{2} + MN^{2} is singular. Therefore, U has infinitely many possible values (non-trivial solutions). Hence, option (B) is true.

(C) False since | M^{2} + MN^{2} | = 0.

(D) Since | M^{2} + MN^{2} | = 0, U is not a necessarily a zero matrix.

</details>

---

### Q385. (JEE MAIN 2013 · medium)

The number of values of $$k$$, for which the system of equations : $$$\matrix{
   {\left( {k + 1} \right)x + 8y = 4k}  \cr 
   {kx + \left( {k + 3} \right)y = 3k - 1}  \cr 

 } $$$

has no solution, is

A. infinite
B. 1
C. 2
D. 3

**Answer:** B

<details><summary>Solution</summary>

From the given system, we have 

$${{k + 1} \over k} = {8 \over {k + 3}} \ne {{4k} \over {3k - 1}}$$

( as System has no solution)

$$ \Rightarrow {k^2} + 4k + 3 = 8k$$

$$ \Rightarrow k = 1,3$$

If $$k = 1$$ then $${8 \over {1 + 3}} \ne {{4.1} \over 2}$$ which is false

And if $$k = 3$$

Then $${8 \over 6} \ne {{4.3} \over {9 - 1}}$$ which is true, therefore $$k=3$$

Hence for only one value of $$k.$$ System has no solution.

</details>

---

### Q386. (JEE MAIN 2013 · medium)

If $$P = \left[ {\matrix{
   1 & \alpha  & 3  \cr 
   1 & 3 & 3  \cr 
   2 & 4 & 4  \cr 

 } } \right]$$ is the adjoint of a $$3 \times 3$$ matrix $$A$$ and 

$$\left| A \right| = 4,$$ then $$\alpha $$ is equal to :

A. $$4$$
B. $$11$$
C. $$5$$
D. $$0$$

**Answer:** B

<details><summary>Solution</summary>

$$\left| P \right| = 1\left( {12 - 12} \right) - \alpha \left( {4 - 6} \right) + $$ 

$$\,\,\,\,\,\,\,\,\,\,\,3\left( {4 - 6} \right) = 2\alpha  - 6$$ 

Now, $$adj\,\,A = P\,$$ $$\,\,\,\,\,\,\,\, \Rightarrow \left| {adj\,A} \right| = \left| P \right|$$

$$ \Rightarrow {\left| A \right|^2} = \left| P \right|$$

$$ \Rightarrow \left| P \right| = 16$$ 

$$ \Rightarrow 2\alpha  - 6 = 16$$

$$ \Rightarrow \alpha  = 11$$

</details>

---

### Q387. (JEE ADVANCED 2013 · medium)

Let $$\omega$$ be a complex cube root of unity with $$\omega$$ $$\ne$$ 1 and P = [p_{ij}] be a n $$\times$$ n matrix with p_{ij} = $$\omega$$^{i + j}. Then P^{2} $$\ne$$ 0, when n = ?

A. 57
B. 55
C. 58
D. 56

**Answer:** B

<details><summary>Solution</summary>

The given matrix $ P = [p_{ij}] $ is an $ n \times n $ matrix where $ p_{ij} = \omega^{i + j} $ and $ \omega $ is a complex cube root of unity with $\omega \neq 1$. We need to determine when $ P^2 \neq 0 $.

For $ n = 1 $:

$ P = [p_{ij}]_{1 \times 1} = [\omega^2] $

$ \Rightarrow P^2 = [\omega^4] \neq 0 $

For $ n = 2 $:

$ P = [p_{ij}]_{2 \times 2} = \begin{bmatrix} \omega^2 & \omega^3 \\  \omega^3 & \omega^4 \end{bmatrix} = \begin{bmatrix} \omega^2 & 1 \\  1 & \omega \end{bmatrix} $

$ P^2 = \begin{bmatrix} \omega^2 & 1 \\  1 & \omega \end{bmatrix} \begin{bmatrix} \omega^2 & 1 \\  1 & \omega \end{bmatrix} = \begin{bmatrix} \omega^4 + 1 & \omega^2 + \omega \\  \omega^2 + \omega & 1 + \omega^2 \end{bmatrix} \neq 0 $

For $ n = 3 $:

$ P = [p_{ij}]_{3 \times 3} = \begin{bmatrix} \omega^2 & \omega^3 & \omega^4 \\  1 & \omega & \omega^2 \\  \omega & \omega^2 & 1 \end{bmatrix} = \begin{bmatrix} \omega^2 & 1 & \omega \\  1 & \omega & \omega^2 \\  \omega & \omega^2 & 1 \end{bmatrix} $

$ P^2 = \begin{bmatrix} \omega^2 & 1 & \omega \\  1 & \omega & \omega^2 \\  \omega & \omega^2 & 1 \end{bmatrix} \begin{bmatrix} \omega^2 & 1 & \omega \\  1 & \omega & \omega^2 \\  \omega & \omega^2 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 0 \\  0 & 0 & 0 \\  0 & 0 & 0 \end{bmatrix} = 0 $

Thus, $ P^2 = 0 $ when $ n $ is a multiple of 3. Therefore, $ P^2 \neq 0 $ when $ n $ is not a multiple of 3.

The possible values of $ n $ where $ P^2 \neq 0 $ are:

$ \Rightarrow n = 55, 58, 56 $

table {

width: 100%;

border-collapse: collapse;

margin: 20px 0;

}

th {

background-color: blue;

color: white;

border: 1px solid lightgrey;

padding: 10px;

}

td {

border: 1px solid lightgrey;

padding: 10px;

text-align: left;

}

</details>

---

### Q388. (JEE ADVANCED 2013 · medium)

For 3 × 3 matrices M and N, which of the following statement(s)
is(are) NOT correct?

A. N^{T}MN is symmetric or skew symmetric, according as M
is symmetric or skew symmetric.
B. MN – NM is skew symmetric for all symmetric matrices
M and N.
C. MN is symmetric for all symmetric matrices M and N.
D. (adj M)·(adj N) = adj(MN) for all invertible matrices M
and N.

**Answer:** C

<details><summary>Solution</summary>

In case of option (A),

$${({N^T}MN)^T} = {N^T}{M^T}{({N^T})^T} = {N^T}{M^T}N$$

Now, $${N^T}{M^T}N = \left\{ \matrix{
  {N^T}MN,\,when\,{M^T} = M \hfill \cr 
   - {N^T}MN,\,when\,{M^T} =  - M \hfill \cr}  \right.$$

$$\therefore$$ N^{T}MN is symmetric or skew symmetric according as M is symmetric or skew symmetric.

In case of option (B),

$${(MN - NM)^T} = {(MN)^T} - {(NM)^T}$$

$$ = {N^T}{M^T} - {M^T}{N^T}$$

$$ = NM - MN$$ [$$\because$$ $${M^T} = M,\,{N^T} = N$$]

$$ =  - (MN - NM)$$

$$\therefore$$ $$MN - NM$$ is skew symmetric matrix.

In case of option (C),

$${(MN)^T} = {N^T}{M^T} = NM$$ [$$\because$$ $${M^T} = M,\,{N^T} = N$$]

Now, MN cannot always be equal to NM

$$\therefore$$ MN is not symmetric matrix.

In case of option (D),

$$(Adj\,M)(Adj\,N) = Adj(NM) \ne Adj(MN)$$

Therefore, (C) and (D) are the correct options.

</details>

---

### Q389. (JEE MAIN 2012 · medium)

Let $$P$$ and $$Q$$ be $$3 \times 3$$ matrices $$P \ne Q.$$ If $${P^3} = {Q^3}$$ and

 $${P^2}Q = {Q^2}P$$ then determinant of $$\left( {{P^2} + {Q^2}} \right)$$ is equal to :

A. $$-2$$
B. $$1$$
C. $$0$$
D. $$-1$$

**Answer:** C

<details><summary>Solution</summary>

Given 

$${P^3} = {q^3}\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

$${P^2}Q = {Q^2}p\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 2 \right)$$

Subtracting $$(1)$$ and $$(2)$$, we get

$${P^3} - {P^2}Q = {Q^3} - {Q^2}P$$

$$ \Rightarrow {P^2}\left( {P - Q} \right) + {Q^2}\left( {P - Q} \right) = 0$$

$$ \Rightarrow \left( {{P^2} + {Q^2}} \right)\left( {P - Q} \right) = 0$$

$$ \Rightarrow \left| {{p^2} + {Q^2}} \right| = 0$$

as $$P \ne Q$$

</details>

---

### Q390. (JEE MAIN 2012 · medium)

Let $$A = \left( {\matrix{
   1 & 0 & 0  \cr 
   2 & 1 & 0  \cr 
   3 & 2 & 1  \cr 

 } } \right)$$. If $${u_1}$$ and $${u_2}$$ are column matrices such 

 that $$A{u_1} = \left( {\matrix{
   1  \cr 
   0  \cr 
   0  \cr 

 } } \right)$$ and $$A{u_2} = \left( {\matrix{
   0  \cr 
   1  \cr 
   0  \cr 

 } } \right),$$ then $${u_1} + {u_2}$$ is equal to :

A. $$\left( {\matrix{
   -1  \cr 
   1  \cr 
   0  \cr 

 } } \right)$$
B. $$\left( {\matrix{
   -1  \cr 
   1  \cr 
   -1  \cr 

 } } \right)$$
C. $$\left( {\matrix{
   -1  \cr 
   -1  \cr 
   0  \cr 

 } } \right)$$
D. $$\left( {\matrix{
   1  \cr 
   -1  \cr 
   -1  \cr 

 } } \right)$$

**Answer:** D

<details><summary>Solution</summary>

Let $$A{u_1} = \left( {\matrix{
   1  \cr 
   0  \cr 
   0  \cr 

 } } \right)\,\,\,\,\,\,A{u_2} = \left( {\matrix{
   0  \cr 
   1  \cr 
   0  \cr 

 } } \right)$$ 

Then, $$A{u_1} + A{u_2} = \left( {\matrix{
   1  \cr 
   0  \cr 
   0  \cr 

 } } \right) + \left( {\matrix{
   0  \cr 
   1  \cr 
   0  \cr 

 } } \right)$$ 

$$ \Rightarrow A\left( {{u_1} + {u_2}} \right) = \left( {\matrix{
   1  \cr 
   1  \cr 
   0  \cr 

 } } \right)\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( 1 \right)$$

Also, $$A = \left( {\matrix{
   1 & 0 & 0  \cr 
   2 & 1 & 0  \cr 
   3 & 2 & 1  \cr 

 } } \right)$$

$$ \Rightarrow \left| A \right| = 1\left( 1 \right) - 0\left( 2 \right) + 0\left( {4 - 3} \right) = 1$$

We know,

$${A^{ - 1}} = {1 \over {\left| A \right|}}\,adjA \Rightarrow {A^{ - 1}} = adj\left( A \right)$$

( as $$\left| A \right| = 1$$ )

Now, from equation $$(1)$$, we have

$${u_1} + {u_2} = {A^{ - 1}}\left( {\matrix{
   1  \cr 
   1  \cr 
   0  \cr 

 } } \right)$$ 

$$ = \left[ {\matrix{
   1 & 0 & 0  \cr 
   { - 2} & 1 & 0  \cr 
   1 & { - 2} & 1  \cr 

 } } \right]\left( {\matrix{
   1  \cr 
   1  \cr 
   0  \cr 

 } } \right)$$

$$ = \left[ {\matrix{
   1  \cr 
   { - 1}  \cr 
   { - 1}  \cr 

 } } \right]$$

</details>

---

### Q391. (JEE ADVANCED 2012 · easy)

If P is a 3 $$\times$$ 3 matrix such that P^{T} = 2P + I, where P^{T} is the transpose of P and I is the 3 $$\times$$ 3 identity matrix, then there exists a column matrix $$X = \left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right] \ne \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$ such that

A. $$PX = \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$
B. PX = X
C. PX = 2X
D. PX = $$-$$X

**Answer:** D

<details><summary>Solution</summary>

We have $${P^T} = 2P + I$$

We get $${P^T} - 2P = I$$ ..... (i)

Taking transpose, we have $${({P^T} - 2P)^T} = {I^T}$$

$$ \Rightarrow P - 2{P^T} = I$$ ..... (ii)

From (i) and (ii) on eliminating P^{T} we have

$$ - 4P + P = 3I \Rightarrow P =  - I$$ $$\therefore$$ $$P + I = 0$$

Thus, $$(P + 1)X = 0 \Rightarrow PX =  - X$$

</details>

---

### Q392. (JEE ADVANCED 2012 · easy)

Let $$P = [{a_{ij}}]$$ be a 3 $$\times$$ 3 matrix and let $$Q = [{b_{ij}}]$$, where $${b_{ij}} = {2^{i + j}}{a_{ij}}$$ for $$1 \le i,j \le 3$$. If the determinant of P is 2, then the determinant of the matrix Q is

A. 2^{10}
B. 2^{11}
C. 2^{12}
D. 2^{13}

**Answer:** D

<details><summary>Solution</summary>

Here, $$P = {[{a_{ij}}]_{3 \times 3}} = \left[ {\matrix{
   {{a_{11}}} & {{a_{12}}} & {{a_{13}}}  \cr 
   {{a_{21}}} & {{a_{22}}} & {{a_{23}}}  \cr 
   {{a_{31}}} & {{a_{32}}} & {{a_{33}}}  \cr 

 } } \right]$$

$$Q = {[{b_{ij}}]_{3 \times 3}} = \left[ {\matrix{
   {{b_{11}}} & {{b_{12}}} & {{b_{13}}}  \cr 
   {{b_{21}}} & {{b_{22}}} & {{b_{23}}}  \cr 
   {{b_{31}}} & {{b_{32}}} & {{b_{33}}}  \cr 

 } } \right]$$

where, $${b_{ij}} = {2^{i + j}}{a_{ij}}$$

$$\therefore$$ $$\left| Q \right| = \left| {\matrix{
   {4{a_{11}}} & {8{a_{12}}} & {16{a_{13}}}  \cr 
   {8{a_{21}}} & {16{a_{22}}} & {32{a_{23}}}  \cr 
   {16{a_{31}}} & {32{a_{32}}} & {64{a_{33}}}  \cr 

 } } \right|$$

$$ = 4 \times 8 \times 16\left| {\matrix{
   {{a_{11}}} & {{a_{12}}} & {{a_{13}}}  \cr 
   {2{a_{21}}} & {2{a_{22}}} & {2{a_{23}}}  \cr 
   {4{a_{31}}} & {4{a_{32}}} & {4{a_{33}}}  \cr 

 } } \right|$$

$$ = {2^9} \times 2 \times 4\left| {\matrix{
   {{a_{11}}} & {{a_{12}}} & {{a_{13}}}  \cr 
   {{a_{21}}} & {{a_{22}}} & {{a_{23}}}  \cr 
   {{a_{31}}} & {{a_{32}}} & {{a_{33}}}  \cr 

 } } \right|$$

$$ = {2^{12}}.\left| P \right| = {2^{12}}.2 = {2^{13}}$$

</details>

---

### Q393. (JEE ADVANCED 2012 · easy)

If the ad joint of a 3 $$\times$$ 3 matrix P is $$\left[ {\matrix{
   1 & 4 & 4  \cr 
   2 & 1 & 7  \cr 
   1 & 1 & 3  \cr 

 } } \right]$$, then the possible value(s) of the determinant of P is(are)

A. $$-$$2
B. $$-$$1
C. 1
D. 2

**Answer:** A

<details><summary>Solution</summary>

Concept Involved If $$\left| {{A_{n \times n}}} \right| = \Delta $$, then $$\left| {adj\,A} \right| = {\Delta ^{n - 1}}$$

Here, $${P_{3 \times 3}} = \left[ {\matrix{
   1 & 4 & 4  \cr 
   2 & 1 & 7  \cr 
   1 & 1 & 3  \cr 

 } } \right]$$

$$ \Rightarrow \left| {adj\,P} \right| = {\left| P \right|^2}$$

$$\therefore$$ $$\left| {adj\,P} \right| = \left| {\matrix{
   1 & 4 & 4  \cr 
   2 & 1 & 7  \cr 
   1 & 1 & 3  \cr 

 } } \right|$$

$$ = 1(3 - 7) - 4(6 - 7) + 4(2 - 1)$$

$$ =  - 4 + 4 + 4 = 4$$

$$ \Rightarrow \left| P \right| =  \pm \,2$$

</details>

---

### Q394. (JEE MAIN 2011 · medium)

The number of values of $$k$$ for which the linear equations 

$$4x + ky + 2z = 0,kx + 4y + z = 0$$ and $$2x+2y+z=0$$ possess a non-zero solution is :

A. $$2$$
B. $$1$$
C. zero
D. $$3$$

**Answer:** A

<details><summary>Solution</summary>

$$\Delta  = 0 \Rightarrow \left| {\matrix{
   4 & k & 2  \cr 
   k & 4 & 1  \cr 
   2 & 2 & 1  \cr 

 } } \right| = 0$$

$$ \Rightarrow 4\left( {4 - 2} \right) - k\left( {k - 2} \right) + $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,2\left( {2k - 8} \right) = 0$$

$$ \Rightarrow 8 - {k^2} + 2k + 4k - 16 = 0$$

$$ \Rightarrow {k^2} - 6k + 8 = 0$$

$$ \Rightarrow \left( {k - 4} \right)\left( {k - 2} \right) = 0,k = 4,2$$

</details>

---

### Q395. (JEE MAIN 2011 · medium)

Let  $$A$$ and $$B$$ be two symmetric matrices of order $$3$$. 

**Statement - 1 :** $$A(BA)$$ and $$(AB)$$$$A$$ are symmetric matrices. 

**Statement - 2 :** $$AB$$ is symmetric matrix if matrix multiplication of $$A$$ with $$B$$ is commutative.

A. statement - 1 is true, statement - 2 is true; statement - 2 is **not** a correct explanation for statement - 1.
B. statement - 1 is true, statement - 2 is false.
C. statement - 1 is false, statement -2 is true
D. statement -1 is true, statement - 2 is true; statement - 2 is a correct explanation for statement - 1.

**Answer:** A

<details><summary>Solution</summary>

$$\therefore$$ $$A' = A,B' = B$$ 

Now $$\,\,\,\left( {A\left( {BA} \right)} \right)' = \left( {BA} \right)'A'$$ 

$$ = \left( {A'B'} \right)A' = \left( {AB} \right)A = A\left( {BA} \right)$$ 

Similarly $$\left( {\left( {AB} \right)A} \right)' = \left( {AB} \right)A$$

So, $$A\left( {BA} \right)\,\,\,\,$$ and $$A\left( {BA} \right)\,\,\,\,$$ are symmetric matrices.

Again $$\left( {AB} \right)' = B'A' = BA$$

Now if $$BA=AB$$, then $$AB$$ is symmetric matrix.

</details>

---

### Q396. (JEE ADVANCED 2011 · medium)

Let $$\omega$$ $$\ne$$ 1 be a cube root of unity and S be the set of all non-singular matrices of the form $$\left[ {\matrix{
   1 & a & b  \cr 
   \omega  & 1 & c  \cr 
   {{\omega ^2}} & \omega  & 1  \cr 

 } } \right]$$, where each of a, b, and c is either $$\omega$$ or $$\omega$$^{2}. Then the number of distinct matrices in the set S is

A. 2
B. 6
C. 4
D. 8

**Answer:** A

<details><summary>Solution</summary>

$$\left| A \right| \ne 0$$, as non-singular.

$$\therefore$$ $$\left| {\matrix{
   1 & a & b  \cr 
   \omega  & 1 & c  \cr 
   {{\omega ^2}} & \omega  & 1  \cr 

 } } \right| \ne 0$$

$$ \Rightarrow 1(1 - c\omega ) - a(\omega  - c{\omega ^2}) + b({\omega ^2} - {\omega ^2}) \ne 0$$

$$ \Rightarrow 1 - c\omega  - a\omega  + ac{\omega ^2} \ne 0$$

$$ \Rightarrow (1 - c\omega )(1 - a\omega ) \ne 0$$

$$ \Rightarrow a \ne {1 \over \omega },c \ne {1 \over \omega } \Rightarrow a = \omega ,c = \omega $$

and $$b \in \{ \omega ,{\omega ^2}\}  \Rightarrow 2$$ solutions

</details>

---

### Q397. (JEE ADVANCED 2011 · medium)

If the point P(a, b, c), with reference to (E), lies on the plane 2x + y + z = 1, then the value of 7a + b + c is

A. 0
B. 12
C. 7
D. 6

**Answer:** D

<details><summary>Solution</summary>

Given, $${[\matrix{
   a & b & c  \cr 

 } ]_{1 \times 3}}{\left[ {\matrix{
   1 & 9 & 7  \cr 
   8 & 2 & 7  \cr 
   7 & 3 & 7  \cr 

 } } \right]_{3 \times 3}} = [\matrix{
   0 & 0 & 0  \cr 

 } ]$$

$$ \Rightarrow \left[ {\matrix{
   {a + 8b + 7c}  \cr 
   {9a + 2b + 3c}  \cr 
   {7a + 7b + 7c}  \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$

$$ \Rightarrow a + 8b + 7c = 0$$ ..... (i)

$$ \Rightarrow 9a + 2b + 3c = 0$$ .... (ii)

$$ \Rightarrow a + b + c = 0$$ ....... (iii)

On multiplying Eq. (iii) by 2, then subtract from Eq. (ii), we get

$$7a + c = 0$$ ..... (iv)

Again multiplying Eq. (iii) by 3, then subtract from Eq. (ii), we get

$$6a - b = 0$$ ..... (v)

$$\therefore$$ $$b = 6a$$ and $$c =  - 7a$$

As (a, b, c) lies on $$2x + y + z = 1$$

$$ \Rightarrow 2a + b + c = 1$$

$$ \Rightarrow 2a + 6a - 7a = 1$$

$$\Rightarrow$$ a = 1, b = 6 and c = $$-$$7

$$\therefore$$ $$7a + b + c = 7 + 6 - 7 = 6$$

</details>

---

### Q398. (JEE ADVANCED 2011 · medium)

Let $$\omega$$ be a solution of $${x^3} - 1 = 0$$ with $${\mathop{\rm Im}\nolimits} (\omega ) > 0$$. If a = 2 with b and c satisfying (E), then the value of $${3 \over {{\omega ^a}}} + {1 \over {{\omega ^b}}} + {3 \over {{\omega ^c}}}$$ is equal to

A. $$-$$2
B. 2
C. 3
D. $$-$$3

**Answer:** A

<details><summary>Solution</summary>

Given, $${[\matrix{
   a & b & c  \cr 

 } ]_{1 \times 3}}{\left[ {\matrix{
   1 & 9 & 7  \cr 
   8 & 2 & 7  \cr 
   7 & 3 & 7  \cr 

 } } \right]_{3 \times 3}} = [\matrix{
   0 & 0 & 0  \cr 

 } ]$$

$$ \Rightarrow \left[ {\matrix{
   {a + 8b + 7c}  \cr 
   {9a + 2b + 3c}  \cr 
   {7a + 7b + 7c}  \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$

$$ \Rightarrow a + 8b + 7c = 0$$ ..... (i)

$$ \Rightarrow 9a + 2b + 3c = 0$$ .... (ii)

$$ \Rightarrow a + b + c = 0$$ .... (iii)

On multiplying Eq. (iii) by 2, then subtract from Eq. (ii), we get

$$7a + c = 0$$ ..... (iv)

Again multiplying Eq. (iii) by 3, then subtract from Eq. (ii), we get

$$6a - b = 0$$ ..... (v)

$$\therefore$$ b = 6a and c = $$-$$ 7a

If a = 2, b = 12 and c = $$-$$14

$$\therefore$$ $${3 \over {{\omega ^a}}} + {1 \over {{\omega ^b}}} + {3 \over {{\omega ^c}}}$$

$$ \Rightarrow {3 \over {{\omega ^2}}} + {1 \over {{\omega ^{12}}}} + {3 \over {{\omega ^{ - 14}}}} = {3 \over {{\omega ^2}}} + 1 + 3{\omega ^2}$$

$$ = 3\omega  + 1 + 3{\omega ^2}$$

$$ = 1 + 3(\omega  + {\omega ^2})$$

$$ = 1 - 3 =  - 2$$

</details>

---

### Q399. (JEE ADVANCED 2011 · medium)

Let b = 6, with a and c satisfying (E). If $$\alpha$$ and $$\beta$$ are the roots of the quadratic equation ax^{2} + bx + c = 0, then $$\sum\limits_{n = 0}^\infty  {{{\left( {{1 \over \alpha } + {1 \over \beta }} \right)}^n}} $$ is

A. 6
B. 7
C. $${6 \over 7}$$
D. $$\infty$$

**Answer:** B

<details><summary>Solution</summary>

Given, $${[\matrix{
   a & b & c  \cr 

 } ]_{1 \times 3}}{\left[ {\matrix{
   1 & 9 & 7  \cr 
   8 & 2 & 7  \cr 
   7 & 3 & 7  \cr 

 } } \right]_{3 \times 3}} = [\matrix{
   0 & 0 & 0  \cr 

 } ]$$

$$ \Rightarrow \left[ {\matrix{
   {a + 8b + 7c}  \cr 
   {9a + 2b + 3c}  \cr 
   {7a + 7b + 7c}  \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$

$$ \Rightarrow a + 8b + 7c = 0$$ ..... (i)

$$ \Rightarrow 9a + 2b + 3c = 0$$ .... (ii)

$$ \Rightarrow a + b + c = 0$$ .... (iii)

On multiplying Eq. (iii) by 2, then subtract from Eq. (ii), we get

$$7a + c = 0$$ ..... (iv)

Again multiplying Eq. (iii) by 3, then subtract from Eq. (ii), we get

$$6a - b = 0$$ ..... (v)

$$\therefore$$ b = 6a and c = $$-$$ 7a

If b = 6, a = 1 and c = $$-$$7

$$\therefore$$ $$a{x^2} + bx + c = 0$$

$$ \Rightarrow {x^2} + 6x - 7 = 0$$

$$ \Rightarrow (x + 7)(x - 1) = 0$$

$$\therefore$$ $$x = 1,7$$

$$ \Rightarrow \sum\limits_{n = 0}^\infty  {{{\left( {{1 \over 1} - {1 \over 7}} \right)}^n} \Rightarrow \sum\limits_{n = 0}^\infty  {{{\left( {{6 \over 7}} \right)}^n}} } $$

$$ \Rightarrow 1 + {6 \over 7} + {\left( {{6 \over 7}} \right)^n} + ....\infty $$

$$ = {1 \over {1 - {6 \over 7}}} = {1 \over {1/7}} = 7$$

</details>

---

### Q400. (JEE ADVANCED 2011 · medium)

Let M and N be two 3 $$\times$$ 3 non-singular skew symmetric matrices such that MN = NM. If P^{T} denotes the transpose of P, then M^{2}N^{2}(M^{T}N)^{$$-$$1}(MN^{$$-$$1})^{T} is equal to

A. M^{2}
B. $$-$$N^{2}
C. $$-$$M^{2}
D. MN

**Answer:** C

<details><summary>Solution</summary>

Given, $${M^T} =  - M$$, $${N^T} =  - N$$

and $$MN = NM$$ ..... (i)

$$\therefore$$ $${M^2}{N^2}{({M^T}N)^{ - 1}}{(M{N^{ - 1}})^T}$$

$$ = {M^2}{N^2}{N^{ - 1}}{({M^T})^{ - 1}}{({N^{ - 1}})^T}.{M^T}$$

$$ = {M^2}N(N{M^{ - 1}}){( - M)^{ - 1}}{({N^T})^{ - 1}}( - M)$$

$$ = {M^2}NI( - {M^{ - 1}}){( - N)^{ - 1}}( - M)$$

$$ =  - {M^2}N{M^{ - 1}}{N^{ - 1}}M$$

$$ =  - M.(MN){M^{ - 1}}{N^{ - 1}}M$$

$$ =  - M(NM){M^{ - 1}}{N^{ - 1}}M$$

$$ =  - MN(N{M^{ - 1}}){N^{ - 1}}M$$

$$ =  - M(N{N^{ - 1}})M =  - {M^2}$$

Note : This question is wrong, as given. An odd order skew symmetric matrix can't be invertible. Had the matrix be of even order, it could have been correct.

</details>

---

### Q401. (JEE ADVANCED 2011 · medium)

Let M be a 3 $$\times$$ 3 matrix satisfying $$M\left[ {\matrix{
   0  \cr 
   1  \cr 
   0  \cr 

 } } \right] = \left[ {\matrix{
   { - 1}  \cr 
   2  \cr 
   3  \cr 

 } } \right]$$, $$M\left[ {\matrix{
   1  \cr 
   { - 1}  \cr 
   0  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   1  \cr 
   { - 1}  \cr 

 } } \right]$$ and $$M\left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   {12}  \cr 

 } } \right]$$. Then the sum of the diagonal entries of M is ___________.


**Answer:** 9

<details><summary>Solution</summary>

Let $$M = \left[ {\matrix{
   a & b & c  \cr 
   d & e & f  \cr 
   g & h & i  \cr 

 } } \right]$$

$$M = \left[ {\matrix{
   0  \cr 
   1  \cr 
   0  \cr 

 } } \right] = \left[ {\matrix{
   { - 1}  \cr 
   2  \cr 
   3  \cr 

 } } \right] \Rightarrow b =  - 1,\,e = 2,\,h = 3$$

$$M = \left[ {\matrix{
   1  \cr 
   { - 1}  \cr 
   0  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   1  \cr 
   { - 1}  \cr 

 } } \right] \Rightarrow a = 0,\,d = 3,\,g = 2$$

$$M = \left[ {\matrix{
   1  \cr 
   1  \cr 
   1  \cr 

 } } \right] = \left[ {\matrix{
   0  \cr 
   0  \cr 
   {12}  \cr 

 } } \right] \Rightarrow g + h + i = 12 \Rightarrow i = 7$$

Hence, the sum of diagonal elements is 9.

</details>

---

### Q402. (JEE MAIN 2010 · medium)

The number of $$3 \times 3$$ non-singular matrices, with four entries as $$1$$ and all other entries as $$0$$, is :

A. $$5$$
B. $$6$$
C. at least $$7$$
D. less than $$4$$

**Answer:** C

<details><summary>Solution</summary>

$$\left[ {\matrix{
   1 & {...} & {...}  \cr 
   {...} & 1 & {...}  \cr 
   {...} & {...} & 1  \cr 

 } } \right]\,\,$$ are $$6$$ non-singular matrices because $$6$$

blanks will be filled by $$5$$ zeros and $$1$$ one.

Similarly, $$\left[ {\matrix{
   {...} & {...} & 1  \cr 
   {...} & 1 & {...}  \cr 
   1 & {...} & {...}  \cr 

 } } \right]\,\,$$ are $$6$$ non-singular matrices.

So, required cases are more than $$7,$$ non-singular $$3 \times 3$$ matrices.

</details>

---

### Q403. (JEE MAIN 2010 · medium)

Let $$A$$ be a $$\,2 \times 2$$ matrix with non-zero entries and let $${A^2} = I,$$ 

where $$I$$ is $$2 \times 2$$ identity matrix. Define 

$$Tr$$$$(A)=$$ sum of diagonal elements of $$A$$ and $$\left| A \right| = $$ determinant of matrix $$A$$.

**Statement- 1:** $$Tr$$$$(A)=0$$.

**Statement- 2:** $$\left| A \right| = 1$$ .

A. statement - 1 is true, statement - 2 is true; statement - 2 is **not** a correct explanation for statement - 1.
B. statement - 1 is true, statement - 2 is false.
C. statement - 1 is false, statement -2 is true
D. statement -1 is true, statement - 2 is true; statement - 2 is a correct explanation for statement - 1.

**Answer:** B

<details><summary>Solution</summary>

Let $$A = \left( {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right)$$ where $$a,b,c,d$$ $$ \ne 0$$ 

$${A^2} = \left( {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right)\left( {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right)$$

$$ \Rightarrow {A^2} = \left( {\matrix{
   {{a^2} + bc} & {ab + bd}  \cr 
   {ac + cd} & {bc + {d^2}}  \cr 

 } } \right)$$

$$ \Rightarrow {a^2} + bc = 1,\,bc + {d^2} = 1$$

$$ab + bd = ac + cd = 0$$

$$c \ne 0\,\,\,\,\,b \ne 0$$

$$ \Rightarrow a + d = 0 \Rightarrow Tr\left( A \right) = 0$$

$$\left| A \right| = ad - bc =  - {a^2} - bc =  - 1$$

</details>

---

### Q404. (JEE MAIN 2010 · easy)

Consider the system of linear equations; 
$$$\matrix{
   {{x_1} + 2{x_2} + {x_3} = 3}  \cr 
   {2{x_1} + 3{x_2} + {x_3} = 3}  \cr 
   {3{x_1} + 5{x_2} + 2{x_3} = 1}  \cr 

 } $$$

The system has :

A. exactly $$3$$ solutions
B. a unique solution
C. no solution
D. infinitenumber of solutions

**Answer:** C

<details><summary>Solution</summary>

$$D = \left| {\matrix{
   1 & 2 & 1  \cr 
   2 & 3 & 1  \cr 
   3 & 5 & 2  \cr 

 } } \right| = 0$$

$${D_1}\left| {\matrix{
   3 & 2 & 1  \cr 
   3 & 3 & 1  \cr 
   1 & 5 & 2  \cr 

 } } \right| \ne 0$$

$$ \Rightarrow $$ Given system, does not have any solution.

$$ \Rightarrow $$ No solution

</details>

---

### Q405. (JEE ADVANCED 2010 · easy)

The number of $3 \times 3$ matrices A whose entries are either 0 or 1 and for which the system 

$\mathrm{A}\left[\begin{array}{l}x \\ y \\ z\end{array}\right]=\left[\begin{array}{l}1 \\ 0 \\ 0\end{array}\right]$ has exactly two distinct solutions, is

A. 0
B. $2^9-1$
C. 168
D. 2

**Answer:** A

<details><summary>Solution</summary>

Given,

A $\left[\begin{array}{l}x \\ y \\ z\end{array}\right]=\left[\begin{array}{l}1 \\ 0 \\ 0\end{array}\right]$ has two distinct solution we know that three Planes cannot intersect at two distinct point.

Hence, number of $3 \times 3$ matrix $A$ is zero.

</details>

---

### Q406. (JEE ADVANCED 2010 · medium)

The number of $A$ in $T_p$ such that $A$ is either symmetric or skew-symmetric or both, and $\operatorname{det}(\mathrm{A}) \operatorname{divisible}$ by $p$ is :

A. $(p-1)^2$
B. $2(p-1)$
C. $(p-1)^2+1$
D. $2 p-1$

**Answer:** D

<details><summary>Solution</summary>

We must have $a^2-b^2=1 $$ (a+b)(a-b)=1 Either $a-b=0$ or $a+b$ is a multiple of $p$ when $a=b$ number of matrices is $p$ and when $a+b$ $=$ multiple of $p$.

$$ \Rightarrow a, b \text { has } p-1 $$

$$ \begin{aligned} \text { Total number of matrices } & =p+p-1 \\\\ & =2 p-1 \end{aligned} $$

</details>

---

### Q407. (JEE ADVANCED 2010 · medium)

The number of A in $\mathrm{T}_p$ such that the trace of A is not divisible by $p$ but $\operatorname{det}(\mathrm{A})$ is divisible by $p$ is

[**Note :** The trace of a matrix is the sum of its diagonal entries.]

A. $(p-1)\left(p^2-p+1\right)$
B. $p^3-(p-1)^2$
C. $(p-1)^2$
D. $(p-1)\left(p^2-2\right)$

**Answer:** C

<details><summary>Solution</summary>

We have an odd prime $p$.  Consider the set

$ T_p \;=\;  \Bigl\{ A \;=\;\begin{pmatrix} a & b \\[6pt] c & a \end{pmatrix} \;:\; a,b,c \in \{0,1,2,\dots,p-1\} \Bigr\}. $

We want to count the number of such matrices $A$ that satisfy:

$\text{trace}(A) \not\equiv 0 \pmod{p}$.  

Since $\text{trace}(A) = a + a = 2a$, this means

$    2a \;\not\equiv\; 0 \pmod{p}.    $

Because $p$ is an odd prime, $2$ is invertible $\bmod\,p$.  

Hence $2a \equiv 0 \pmod{p}$ if and only if $a \equiv 0 \pmod{p}$.  

Thus the condition 

$\text{trace}(A) \not\equiv 0 \pmod{p}$

is equivalent to 

$    a \;\neq\; 0 \pmod{p}.    $

In other words, $a$ must be a nonzero element modulo $p$; so

$a\in\{1,2,\dots,p-1\}.$

$\det(A) \equiv 0 \pmod{p}$.  

For the matrix 

$\begin{pmatrix} a & b \\ c & a \end{pmatrix},$ we have

$    \det(A) \;=\; a^2 - bc.    $

The condition $\det(A)\equiv 0\pmod{p}$ means

$    a^2 \;-\; bc     \;\equiv\; 0     \pmod{p}    \quad\Longleftrightarrow\quad    bc     \;\equiv\; a^2     \pmod{p}.    $

Putting these two pieces together:

$a$ is nonzero ($a \in \{1,\dots,p-1\}$).

$bc \equiv a^2 \pmod{p}.$

Counting the solutions

We must count the number of triples $(a,b,c)$ with $a\neq 0$ and $bc \equiv a^2$.

**Range for $a$**  

Since $a\in \{1,2,\dots,p-1\}$, there are $p-1$ possible values of $a$.

**Condition $bc \equiv a^2$ for given $a$**  

Since $a \neq 0$, $a^2$ is also nonzero $\bmod\,p$.  

If $b = 0$, then $bc \equiv 0$, which would only be equal to $a^2$ if $a^2 \equiv 0$.  But $a^2\neq 0$ since $a\neq 0$.  So $b=0$ gives no solutions.

Similarly, if $c=0$, then $bc=0$, which again cannot equal the nonzero $a^2$.  So $c=0$ gives no solutions either.

Therefore $b$ and $c$ must both be nonzero modulo $p$.  

Once $b$ is chosen to be any nonzero element in $\{1,\dots,p-1\}$, there is a unique $c \equiv a^2 \,b^{-1} \pmod{p}$.  Hence:

For each nonzero $b$ (that is, $b\in\{1,\dots,p-1\}$), there is exactly **one** $c\in\{1,\dots,p-1\}$ satisfying $bc \equiv a^2$.

Consequently, for each fixed nonzero $a$, the number of $(b,c)$-pairs is $p-1$.

**Putting it all together**  

We have $p-1$ choices for $a\neq 0$.

For each such $a$, there are $p-1$ pairs $(b,c)$ satisfying $bc\equiv a^2$.

Therefore, in total, the number of matrices is

$      (p-1)\,\times\,(p-1)      \;=\;      (p-1)^2.      $

Hence the correct answer matches option **C**, which is

$ \boxed{(p-1)^2.} $

</details>

---

### Q408. (JEE ADVANCED 2010 · medium)

The number of A in $\mathrm{T}_p$ such that $\operatorname{det}(\mathrm{A})$ is not divisible by $p$ is :

A. $2 p^2$
B. $p^3-5 p$
C. $p^3-3 p$
D. $p^3-p^2$

**Answer:** D

<details><summary>Solution</summary>

Let $p$ be an odd prime number, and consider the set

$ T_{p} \;=\;  \Bigl\{ A \;=\;\begin{pmatrix} a & b\\[6pt] c & a \end{pmatrix} \;:\; a,b,c \in \{0,1,2,\dots,p-1\} \Bigr\}. $

We want to count the number of matrices $A \in T_p$ whose determinant is **not** divisible by $p$. 

Recall that for

$ A \;=\; \begin{pmatrix}  a & b \\  c & a  \end{pmatrix}, $

the determinant is

$ \det(A) \;=\; a^2 \;-\; b\,c. $

Hence $\det(A)$ is **not** divisible by $p$ precisely when

$ a^2 \;-\; b\,c \;\not\equiv\; 0 \pmod{p}, \quad\text{i.e.,}\quad a^2 \;\neq\; b\,c \pmod{p}. $

Total number of matrices

Since $a,b,c$ each range over $\{0,1,\dots,p-1\}$, there are

$ p^3 $

total possible matrices in $T_p$.

Step 1: Count how many $(a,b,c)$ **do** satisfy $a^2 \equiv b\,c \pmod{p}$

It will be easier to first count the number of triples $(a,b,c)$ for which

$ a^2 \;\equiv\; b\,c \pmod{p}, $

and then subtract that from $p^3$.

Case A: $a = 0$

Then $a^2 = 0$.  We need 

$ b\,c \;\equiv\; 0 \pmod{p}. $

Over the field $\mathbf{F}_p$, the product $b\,c\equiv 0$ if and only if at least one of $b$ or $c$ is $0$ (since $p$ is prime).

If $b=0$, then $c$ can be anything in $\{0,\dots,p-1\}$.  

This gives $p$ possibilities.  

If $c=0$, then $b$ can be anything in $\{0,\dots,p-1\}$.  

This also gives $p$ possibilities.  

However, the pair $(b=0, c=0)$ is counted in both cases, so we must subtract it out once.

Hence, for $a=0$, the number of $(b,c)$ such that $b\,c \equiv 0$ is

$ p \;+\; p \;-\; 1  \;=\; 2p \;-\; 1. $

Case B: $a \neq 0$

Then $a$ can be any nonzero element in $\{1,2,\dots,p-1\}$; there are $p-1$ such choices.  In that scenario, $a^2 \neq 0\pmod{p}$.  We want

$ b\,c \;\equiv\; a^2 \pmod{p}. $

Over $\mathbf{F}_p$, a nonzero right-hand side $a^2$ can be written as $b\,c$ in the following way:

If $b=0$, then $b\,c = 0$, which cannot equal $a^2\neq 0$.  

No solutions in that subcase.

If $b \neq 0$, then for each nonzero $b$ there is **exactly one** $c$ satisfying $b\,c \equiv a^2\pmod{p}$, namely $c \equiv a^2 b^{-1}\pmod{p}$.  

Since $b$ can be any of the $p-1$ nonzero elements, we get $p-1$ solutions $(b,c)$ for each nonzero $a$.  

Thus, for each $a\neq 0$, there are $p-1$ pairs $(b,c)$.  Hence, for $p-1$ values of $a$, the total number of solutions in this case is

$ (p-1)\,\times\,(p-1) \;=\; (p-1)^2. $

Total number of solutions to $a^2 = b\,c$

Summing these two cases:

Case A $(a=0)$: $2p - 1$ solutions.

Case B $(a\neq 0)$: $(p-1)^2$ solutions.

Hence the total count of $(a,b,c)$ satisfying $a^2 \equiv b\,c$ is

$ (2p -1) \;+\; (p-1)^2  \;=\; (2p -1) \;+\; \bigl(p^2 \;-\;2p \;+\;1\bigr) \;=\; p^2. $

(A classic result: there are exactly $p^2$ solutions to $b\,c = a^2$ over $\mathbf{F}_p^3$.)

Step 2: Count how many $(a,b,c)$ satisfy $a^2 \neq b\,c$

Since there are $p^3$ total triples $(a,b,c)$, the number that satisfy

$ a^2 \;\neq\; b\,c \pmod{p} $

is simply

$ p^3 \;-\; p^2. $

This directly corresponds to matrices $A$ whose determinant $a^2 - b\,c$ is $\not\equiv 0\pmod{p}$.  

Hence, the number of matrices in $T_p$ with $\det(A)$ **not** divisible by $p$ is

$ \boxed{p^3 - p^2}. $

The expression $p^3 - p^2$ matches **Option D**.

</details>

---

### Q409. (JEE ADVANCED 2010 · medium)

Let $k$ be a positive real number and let

$$ \begin{aligned} A & =\left[\begin{array}{ccc} 2 k-1 & 2 \sqrt{k} & 2 \sqrt{k} \\ 2 \sqrt{k} & 1 & -2 k \\ -2 \sqrt{k} & 2 k & -1 \end{array}\right] \text { and } \\\\ \mathbf{B} & =\left[\begin{array}{ccc} 0 & 2 k-1 & \sqrt{k} \\ 1-2 k & 0 & 2 \sqrt{k} \\ -\sqrt{k} & -2 \sqrt{k} & 0 \end{array}\right] . \end{aligned} $$

If $\operatorname{det}(\operatorname{adj} A)+\operatorname{det}(\operatorname{adj} B)=10^6$, then $[k]$ 

is equal to _________. 

[ **Note :** adj M denotes the adjoint of a square matrix M and $[k]$ denotes the largest integer less than or equal to $k$ ].


**Answer:** 4

<details><summary>Solution</summary>

$$ |A|=(2 k+1)^3,|B|=0 $$

( $\therefore$ B is a skew - symmetric matrix of order 3 )

$$ \begin{aligned} \text { Let }(\operatorname{adj} \mathrm{A}) & =|\mathrm{A}|^{n-1} \\\\ \left((2 k+1)^3\right)^2 & =10^6 \\\\ (2 k+1)^6 & =10^6 \Rightarrow 2 k+1=10 \\\\ 2 k=9 \Rightarrow[k] & =4 \end{aligned} $$

</details>

---

### Q410. (JEE MAIN 2009 · medium)

Let $$A$$ be a $$\,2 \times 2$$ matrix

**Statement - 1 :** $$adj\left( {adj\,A} \right) = A$$

**Statement - 2 :**$$\left| {adj\,A} \right| = \left| A \right|$$

A. statement - 1 is true, statement - 2 is true; statement - 2 is not a correct explanation for statement - 1.
B. statement - 1 is true, statement - 2 is false.
C. statement - 1 is false, statement -2 is true
D. statement -1 is true, statement - 2 is true; statement - 2 is a correct explanation for statement - 1.

**Answer:** D

<details><summary>Solution</summary>

We know that $$\left| {adj\left( {adj\,\,A} \right)} \right| = {\left| {Adj\,\,A} \right|^{2 - 1}}$$b 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$\,\,\,\,\,\,\,\,\,\,\,\,$$ $$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = {\left| A \right|^{2 - 1}} = \left| A \right|$$ 

$$\therefore$$ $$\,\,\,\,\,\,$$ Both the statements are true and statement $$-2$$  is a correct explanation for statement - $$1.$$

</details>

---

### Q411. (JEE MAIN 2009 · hard)

Let $$a, b, c$$ be such that $$b\left( {a + c} \right) \ne 0$$ if
$$\left| {\matrix{
   a & {a + 1} & {a - 1}  \cr 
   { - b} & {b + 1} & {b - 1}  \cr 
   c & {c - 1} & {c + 1}  \cr 

 } } \right| + \left| {\matrix{
   {a + 1} & {b + 1} & {c - 1}  \cr 
   {a - 1} & {b - 1} & {c + 1}  \cr 
   {{{\left( { - 1} \right)}^{n + 2}}a} & {{{\left( { - 1} \right)}^{n + 1}}b} & {{{\left( { - 1} \right)}^n}c}  \cr 

 } } \right| = 0$$

then the value of $$n$$ :

A. any even integer
B. any odd integer
C. any integer
D. zero

**Answer:** B

<details><summary>Solution</summary>

$$\left| {\matrix{
   a & {a + 1} & {a - 1}  \cr 
   { - b} & {b + 1} & {b - 1}  \cr 
   c & {c - 1} & {c + 1}  \cr 

 } } \right| + \left| {\matrix{
   {a + 1} & {b + 1} & {c - 1}  \cr 
   {a - 1} & {b - 1} & {c + 1}  \cr 
   {{{\left( { - 1} \right)}^{n + 2}}a} & {{{\left( { - 1} \right)}^{n + 1}}b} & {{{\left( { - 1} \right)}^n}c}  \cr 

 } } \right| = 0$$ 

$$ \Rightarrow \left| {\matrix{
   a & {a + 1} & {a - 1}  \cr 
   { - b} & {b + 1} & {b - 1}  \cr 
   c & {c - 1} & {c + 1}  \cr 

 } } \right| + \left| {\matrix{
   {a + 1} & {a - 1} & {{{\left( { - 1} \right)}^{n + 2}}a}  \cr 
   {b + 1} & {b - 1} & {{{\left( { - 1} \right)}^{n + 1}}b}  \cr 
   {c - 1} & {c + 1} & {{{\left( { - 1} \right)}^n}c}  \cr 

 } } \right| = 0$$

(Taking transpose of second determinant)

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,{C_1} \Leftrightarrow {C_3}$$

$$ \Rightarrow \left| {\matrix{
   a & {a + 1} & {a - 1}  \cr 
   { - b} & {b + 1} & {b - 1}  \cr 
   c & {c - 1} & {c + 1}  \cr 

 } } \right| - \left| {\matrix{
   {{{\left( { - 1} \right)}^{n + 2}}a} & {a - 1} & {a + 1}  \cr 
   {{{\left( { - 1} \right)}^{n + 2}}\left( { - b} \right)} & {b - 1} & {b + 1}  \cr 
   {{{\left( { - 1} \right)}^{n + 2}}c} & {c + 1} & {c - 1}  \cr 

 } } \right| = 0$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,{C_2} \Leftrightarrow {C_3}$$

$$ \Rightarrow \left| {\matrix{
   a & {a + 1} & {a - 1}  \cr 
   { - b} & {b + 1} & {b - 1}  \cr 
   c & {c - 1} & {c + 1}  \cr 

 } } \right| + {\left( 1 \right)^{n + 2}}\left| {\matrix{
   a & {a + 1} & {a - 1}  \cr 
   { - b} & {b + 1} & {b - 1}  \cr 
   c & {c - 1} & {c + 1}  \cr 

 } } \right| = 0$$

$$ \Rightarrow \left[ {1 + {{\left( { - 1} \right)}^{n + 2}}} \right]\left| {\matrix{
   a & {a + 1} & {a - 1}  \cr 
   { - b} & {b + 1} & {b - 1}  \cr 
   c & {c - 1} & {c + 1}  \cr 

 } } \right| = 0$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,{C_2} - {C_1},{C_3} - {C_1}$$

$$ \Rightarrow \left[ {1 + {{\left( { - 1} \right)}^{n + 2}}} \right]\left| {\matrix{
   a & 1 & { - 1}  \cr 
   { - b} & {2b + 1} & {2b - 1}  \cr 
   c & { - 1} & 1  \cr 

 } } \right| = 0$$

$${R_1} + {R_3}$$

$$ \Rightarrow \left[ {1 + {{\left( { - 1} \right)}^{n + 2}}} \right]\left| {\matrix{
   {a + c} & 0 & 0  \cr 
   { - b} & {2b + 1} & {2b - 1}  \cr 
   c & { - 1} & 1  \cr 

 } } \right| = 0$$

$$ \Rightarrow \left[ {1 + {{\left( { - 1} \right)}^{n + 2}}} \right]\left( {a + c} \right)\left( {2b + 1 + 2b - 1} \right) = 0$$

$$ \Rightarrow 4b\left( {a + c} \right)\left[ {1 + {{\left( { - 1} \right)}^{n + 2}}} \right] = 0$$

$$ \Rightarrow 1 + {\left( { - 1} \right)^{n + 2}} = 0$$  $$\,\,\,\,\,$$ as  $$\,\,\,\,\,b\left( {a + c} \right) \ne 0$$

$$ \Rightarrow n$$ should be an odd integer.

</details>

---

### Q412. (JEE ADVANCED 2009 · medium)

The number of matrices in A is

A. 12
B. 6
C. 9
D. 3

**Answer:** A

<details><summary>Solution</summary>

Here,

Matrix [A]_{3 × 3} is symmetric

Here, 5 be the number of 1’s and 4 be the 0’s
entry in matrix A

Let x be the number of 1’s on main diagonal.

Since A is symmetric so, y be the number of 1’s
below the main diagonal

So , x + 2y = 5

 x = 1 and y = 2

or x = 3 and y = 1

**Case I :** x = 1 and y = 2

Here, Main diagonal entries in 0, 0 and 1. Hence,
we can choose main diagonal in 3 ways, and element above the diagonal is 1, 1, 0 . Hence, we
can choose it element above the main diagonal
in 3 ways , element of below diagonal depends
on above the main diagonal.

Hence, total way = 3 × 3 = 9

**Case II :** x = 3 and y = 1

Here, Main diagonal entries in 1, 1 and 1.

Hence, we can choose main diagonal 1 ways
and element above the diagonal is 1, 0, 0.
Hence, we can choose it element above the
main diagonal in 3 ways, element of below
diagonal depends on above the main diagonal.

Hence, total ways = 3 × 4 = 12

So, Total matrices = 9 + 3 = 12

</details>

---

### Q413. (JEE ADVANCED 2009 · medium)

The number of matrices A in A for which the system of linear equations $$A\left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$ has a unique solution, is

A. less than 4
B. at least 4 but less than 7
C. at least 7 but less than 10
D. at least 10

**Answer:** B

<details><summary>Solution</summary>

We have

$$\left[ {\matrix{
   0 & a & b  \cr 
   a & 0 & c  \cr 
   b & c & 1  \cr 

 } } \right]$$

We can see that either $$b = 0$$ or $$c = 0 \Rightarrow |A| \ne 0$$; therefore two matrices.

$$\left[ {\matrix{
   0 & a & b  \cr 
   a & 1 & c  \cr 
   b & c & 0  \cr 

 } } \right]$$

Now, either $$a = 0$$ or $$c = 0 \Rightarrow |A| \ne 0$$; therefore, two matrices

$$\left[ {\matrix{
   1 & a & b  \cr 
   a & 0 & c  \cr 
   b & c & 0  \cr 

 } } \right]$$

Now, either $$a = 0$$ or $$b = 0 \Rightarrow |A| \ne 0$$; therefore two matrices.

$$\left[ {\matrix{
   1 & a & b  \cr 
   a & 1 & c  \cr 
   b & c & 1  \cr 

 } } \right]$$

When $$a = b = 0 \Rightarrow |A| = 0$$

When $$a = c = 0 \Rightarrow |A| = 0$$

When $$b = c = 0 \Rightarrow |A| = 0$$

Therefore, there are only six matrices.

</details>

---

### Q414. (JEE ADVANCED 2009 · hard)

The number of matrices A in A for which the system of linear equations $$A\left[ {\matrix{
   x  \cr 
   y  \cr 
   z  \cr 

 } } \right] = \left[ {\matrix{
   1  \cr 
   0  \cr 
   0  \cr 

 } } \right]$$ is inconsistent, is

A. 0
B. more than 2
C. 2
D. 1

**Answer:** B

<details><summary>Solution</summary>

The six matrices A for which $$|A| = 0$$ are as follows:

$$\left[ {\matrix{
   0 & 0 & 1  \cr 
   0 & 0 & 1  \cr 
   1 & 1 & 1  \cr 

 } } \right] \Rightarrow $$ inconsistent.

$$\left[ {\matrix{
   0 & 1 & 0  \cr 
   1 & 1 & 1  \cr 
   0 & 1 & 0  \cr 

 } } \right] \Rightarrow $$ inconsistent.

$$\left[ {\matrix{
   1 & 1 & 1  \cr 
   1 & 0 & 0  \cr 
   1 & 0 & 0  \cr 

 } } \right] \Rightarrow $$ infinite solutions.

$$\left[ {\matrix{
   1 & 1 & 0  \cr 
   1 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right] \Rightarrow $$ inconsistent.

$$\left[ {\matrix{
   1 & 0 & 1  \cr 
   0 & 1 & 0  \cr 
   1 & 0 & 1  \cr 

 } } \right] \Rightarrow $$ inconsistent.

$$\left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 1  \cr 
   0 & 1 & 1  \cr 

 } } \right] \Rightarrow $$ infinite solutions.

</details>

---

### Q415. (JEE MAIN 2008 · medium)

Let $$a, b, c$$ be any real numbers. Suppose that there are real numbers $$x, y, z$$ not all zero such that $$x=cy+bz,$$ $$y=az+cx,$$ and $$z=bx+ay.$$ Then $${a^2} + {b^2} + {c^2} + 2abc$$ is equal to :

A. $$2$$
B. $$-1$$
C. $$0$$
D. $$1$$

**Answer:** D

<details><summary>Solution</summary>

The given equations are 

$$\matrix{
   { - x + cy + bz = 0}  \cr 
   {cx - y + az = 0}  \cr 
   {bx + ay - z = 0}  \cr 

 } $$

As $$x,y,z$$ are not all zero

$$\therefore$$  The above system should not have unique (zero) solution 

$$ \Rightarrow \Delta  = 0 \Rightarrow \left| {\matrix{
   { - 1} & c & b  \cr 
   c & { - 1} & a  \cr 
   b & a & { - 1}  \cr 

 } } \right| = 0$$ 

$$ \Rightarrow  - 1\left( {1 - {a^2}} \right) - c\left( { - c - ab} \right) + b\left( {ac + b} \right) = 0$$ 

$$ \Rightarrow  - 1 + {a^2} + {b^2} + {c^2} + 2abc = 0$$ 

$$ \Rightarrow {a^2} + {b^2} + {c^2} + 2abc = 1$$

</details>

---

### Q416. (JEE MAIN 2008 · medium)

Let $$A$$ be $$a\,2 \times 2$$ matrix with real entries. Let $$I$$ be the $$2 \times 2$$ identity matrix. Denote by tr$$(A)$$, the sum of diagonal entries of $$a$$. Assume that $${a^2} = I.$$ 

**Statement-1 :** If $$A \ne I$$ and $$A \ne  - I$$, then det$$(A)=-1$$

**Statement- 2 :** If $$A \ne I$$ and $$A \ne  - I$$, then tr $$(A)$$ $$ \ne 0$$.

A. statement - 1 is false, statement -2 is true
B. statement -1 is true, statement - 2 is true; statement - 2 is a correct explanation for statement - 1.
C. statement - 1 is true, statement - 2 is true; statement - 2 is not a correct explanation for statement - 1.
D. statement - 1 is true, statement - 2 is false.

**Answer:** D

<details><summary>Solution</summary>

Let $$A = \left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right]$$ $$\,\,\,$$ then $${A^2} = 1$$

$$ \Rightarrow {a^2} + bc = 1\,\,\,\,ab + bd = 0$$

$$ac + cd = 0\,\,\,\,bc + {d^2} = 1$$

From these four relations, 

$${a^2} + bc = bc + {d^2} \Rightarrow {a^2} = {d^2}$$

and $$\,\,b\left( {a + d} \right) = 0 = c\left( {a + d} \right)$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\, \Rightarrow a =  - d$$

We can take $$a = 1,b = 0,c = 0,d =  - 1$$ 

as one possible set of values, then 

$$A = \left[ {\matrix{
   1 & 0  \cr 
   0 & { - 1}  \cr 

 } } \right]$$ 

Clearly $$A \ne I\,\,\,$$ and $$\,\,\,\,A \ne  - I\,\,$$ and $$\,\,\,A =  - 1$$

$$\therefore$$ $$\,\,\,\,\,$$ Statement $$1$$ is true. 

Also if $$A \ne I\,\,\,\,\,tr\left( A \right) = 0$$ 

$$\therefore$$ $$\,\,\,\,\,$$ Statement $$2$$ is false.

</details>

---

### Q417. (JEE MAIN 2008 · easy)

Let $$A$$ be a square matrix all of whose entries are integers. 

Then which one of the following is true?

A. If det $$A =  \pm 1,$$ then $${A^{ - 1}}$$ exists but all its entries are not necessarily integers
B. If det $$A \ne  \pm 1,$$ then $${A^{ - 1}}$$ exists and all its entries are non integers
C. If det $$A =  \pm 1,$$  then $${A^{ - 1}}$$ exists but all its entries are integers
D. If det $$A =  \pm 1,$$  then  $${A^{ - 1}}$$ need not exists

**Answer:** C

<details><summary>Solution</summary>

As all entries of square matrix $$A$$ are integers, therefore all co-factors should also be integers. 

If det $$A =  \pm 1\,\,$$  then $${A^{ - 1}}\,\,$$ exists. Also all entries of $${A^{ - 1}}$$ are integers.

</details>

---

### Q418. (JEE ADVANCED 2008 · medium)

Consider the system of equations:

$$x-2y+3z=-1$$

$$-x+y-2z=k$$

$$x-3y+4z=1$$

Statement - 1 : The system of equations has no solution for $$k\ne3$$.

and

Statement - 2 : The determinant $$\left| {\matrix{
   1 & 3 & { - 1}  \cr 
   { - 1} & { - 2} & k  \cr 
   1 & 4 & 1  \cr 

 } } \right| \ne 0$$, for $$k \ne 3$$.

A. Statement - 1 is True, Statement - 2 is True; Statement - 2 is a correct explanation for Statement - 1
B. Statement - 1 is True, Statement - 2 is True; Statement - 2 is NOT a correct explanation for Statement - 1
C. Statement - 1 is True, Statement - 2 is False
D. Statement - 1 is False, Statement - 2 is True

**Answer:** A

<details><summary>Solution</summary>

The given equations are

$$x - 2y + 3z =  - 1$$

$$ - x + y - 2z = k$$

$$x - 3y + 4z = 1$$

$$D = \left| {\matrix{
   1 & { - 2} & 3  \cr 
   { - 1} & 1 & { - 2}  \cr 
   1 & { - 3} & 4  \cr 

 } } \right| = 0$$

$$D = \left| {\matrix{
   1 & { - 1} & 3  \cr 
   { - 1} & k & { - 2}  \cr 
   1 & 1 & 4  \cr 

 } } \right| = k - 3 \ne 0$$

If $$k \ne 3$$, the system has no solutions.

Hence, Statement - 1 is True Statement - 2 is correct explanation for Statement - 1.

</details>

---

### Q419. (JEE MAIN 2007 · easy)

Let $$A = \left| {\matrix{
   5 & {5\alpha } & \alpha   \cr 
   0 & \alpha  & {5\alpha }  \cr 
   0 & 0 & 5  \cr 

 } } \right|.$$ If $$\,\,\left| {{A^2}} \right| = 25,$$ then $$\,\left| \alpha  \right|$$ equals

A. $$1/5$$
B. $$5$$
C. $${5^2}$$
D. $$1$$

**Answer:** A

<details><summary>Solution</summary>

$$\left| {{A^2}} \right| = 25 \Rightarrow {\left| A \right|^2} = 25$$ 

$$ \Rightarrow {\left( {25\alpha } \right)^2} = 25 \Rightarrow \left| \alpha  \right| = {1 \over 5}$$

</details>

---

### Q420. (JEE MAIN 2007 · easy)

If $$D = \left| {\matrix{
   1 & 1 & 1  \cr 
   1 & {1 + x} & 1  \cr 
   1 & 1 & {1 + y}  \cr 

 } } \right|$$ for $$x \ne 0,y \ne 0,$$ then $$D$$ is :

A. divisible by $$x$$ but not $$y$$
B. divisible by $$y$$ but not $$x$$
C. divisible by neither $$x$$ nor $$y$$
D. divisible by both $$x$$ and $$y$$

**Answer:** D

<details><summary>Solution</summary>

Given, $$D = \left| {\matrix{
   1 & 1 & 1  \cr 
   1 & {1 + x} & 1  \cr 
   1 & 1 & {1 + y}  \cr 

 } } \right|$$

Apply $$\,\,\,{R^2} \to {R_2} - {R_1}$$ $$\,\,\,\,$$ 

and $$\,\,\,\,$$ $$R \to {R_3} - {R_1}$$

$$\therefore$$ $$\,\,\,\,\,D = \left| {\matrix{
   1 & 1 & 1  \cr 
   0 & x & 0  \cr 
   0 & 0 & y  \cr 

 } } \right| = xy$$ 

Hence, $$D$$ is divisible by both $$x$$ and $$y$$

</details>

---

### Q421. (JEE MAIN 2006 · easy)

If $$A$$ and $$B$$ are square matrices of size $$n\, \times \,n$$ such that 

$${A^2} - {B^2} = \left( {A - B} \right)\left( {A + B} \right),$$ then which of the following will be always true?

A. $$A=B$$
B. $$AB=BA$$
C. either of $$A$$ or $$B$$ is a zero matrix
D. either of $$A$$ or $$B$$ is identity matrix

**Answer:** B

<details><summary>Solution</summary>

$${A^2} - {B^2} = \left( {A - B} \right)\left( {A + B} \right)$$ 

$${A^2} - {B^2} = {A^2} + AB - BA - {B^2}$$ 

$$ \Rightarrow AB = BA$$

</details>

---

### Q422. (JEE MAIN 2006 · medium)

Let $$A = \left( {\matrix{
   1 & 2  \cr 
   3 & 4  \cr 

 } } \right)$$ and $$B = \left( {\matrix{
   a & 0  \cr 
   0 & b  \cr 

 } } \right),a,b \in N.$$ Then

A. there cannot exist any $$B$$ such that $$AB=BA$$
B. there exist more then one but finite number of $$B'$$s such that $$AB=BA$$
C. there exists exactly one $$B$$ such that $$AB=BA$$
D. there exist infinitely many $$B'$$s such that $$AB=BA$$

**Answer:** D

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   1 & 2  \cr 
   3 & 4  \cr 

 } } \right]\,\,\,\,B = \left[ {\matrix{
   a & 0  \cr 
   0 & b  \cr 

 } } \right]$$

$$AB = \left[ {\matrix{
   a & {2b}  \cr 
   {3a} & {4b}  \cr 

 } } \right]$$

$$BA = \left[ {\matrix{
   a & 0  \cr 
   0 & b  \cr 

 } } \right]\left[ {\matrix{
   1 & 2  \cr 
   3 & 4  \cr 

 } } \right] = \left[ {\matrix{
   a & {2a}  \cr 
   {3b} & {4b}  \cr 

 } } \right]$$

Hence, $$AB=BA$$ only when $$a=b$$ 

$$\therefore$$ There can be infinitely many $$B's$$ 

for which $$AB=BA$$

</details>

---

### Q423. (JEE ADVANCED 2006 · )

The value of $$|U|$$ is :

A. 3
B. $$-3$$
C. $$3 / 2$$
D. 2

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& A=\left[\begin{array}{lll}
1 & 0 & 0 \\
2 & 1 & 0 \\
3 & 2 & 1
\end{array}\right] \\
& \text { Let, } \quad \mathrm{U}_{1}=\left[\begin{array}{l}
x \\
y \\
z
\end{array}\right] \\
& \mathrm{AU}_{1}=\left[\begin{array}{l}
1 \\
0 \\
0
\end{array}\right] \\
& \Rightarrow\left[\begin{array}{lll}
1 & 0 & 0 \\
2 & 1 & 0 \\
3 & 2 & 1
\end{array}\right]\left[\begin{array}{l}
x \\
y \\
z
\end{array}\right]=\left[\begin{array}{l}
1 \\
0 \\
0
\end{array}\right] \\
& \Rightarrow \quad\left[\begin{array}{c}
x \\
2 x+y \\
3 x+2 y+z
\end{array}\right]=\left[\begin{array}{l}
1 \\
0 \\
0
\end{array}\right] \\
& \Rightarrow \quad x=1,2 x+y=0,3 x+2 y+z=0 \\
& y=-2,3-4+z=0 \\
& z=1 \text {. } \\
& \mathrm{U}_{1}=\left[\begin{array}{c}
1 \\
-2 \\
1
\end{array}\right]
\end{aligned}$$

$$\begin{aligned}
\text { Similarly } U_{2} & =\left[\begin{array}{c}
2 \\
-1 \\
-4
\end{array}\right] U_{3}=\left[\begin{array}{c}
2 \\
-1 \\
-3
\end{array}\right] \\
\therefore \quad U & =\left[\begin{array}{ccc}
1 & 2 & 2 \\
-2 & -1 & -1 \\
1 & -4 & -3
\end{array}\right] \\
|U| & =1(3-4)-2 \times 7+2 \times 5 \\
& =-15+18=3
\end{aligned}$$

</details>

---

### Q424. (JEE ADVANCED 2006 · )

The sum of the elements of $\mathrm{U}^{-1}$ is:

A. -1
B. 0
C. 1
D. 3

**Answer:** B

<details><summary>Solution</summary>

$$ \mathrm{U}^{-1} \text { can be calculated by following shortcut } $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgulq0ui/197a2f5c-a757-4f33-a6a1-72dda23c9ab8/548c42a0-ab35-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mgulq0uj.png)$$ \begin{aligned} &\mathrm{U}^{-1}=\frac{1}{3}\left[\begin{array}{ccc} -1 & -2 & 0 \\ -7 & -5 & -3 \\ 9 & 6 & 3 \end{array}\right]\\ &\text { Sum of elements of } \mathrm{U}^{-1}=0 \end{aligned} $$

</details>

---

### Q425. (JEE ADVANCED 2006 · )

The value of $\left[\begin{array}{lll}3 & 2 & 0\end{array}\right] U\left[\begin{array}{l}3 \\ 2 \\ 0\end{array}\right]$ is :

A. 5
B. $5 / 2$
C. 4
D. $3 / 2$

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} \text { Solution } & =\left[\begin{array}{lll} 3 & 2 & 0 \end{array}\right] \cup\left[\begin{array}{l} 3 \\ 2 \\ 0 \end{array}\right] \\ & =\left[\begin{array}{lll} 3 & 2 & 0 \end{array}\right]\left[\begin{array}{ccc} 1 & 2 & 2 \\ -2 & -1 & -1 \\ 1 & -4 & -3 \end{array}\right]\left[\begin{array}{l} 3 \\ 2 \\ 0 \end{array}\right] \\ & =\left[\begin{array}{lll} -1 & 4 & 4 \end{array}\right]\left[\begin{array}{l} 3 \\ 2 \\ 0 \end{array}\right]=-3+8=5 \end{aligned} $$

</details>

---

### Q426. (JEE MAIN 2005 · medium)

The system of equations 

$$\matrix{
   {\alpha \,x + y + z = \alpha  - 1}  \cr 
   {x + \alpha y + z = \alpha  - 1}  \cr 
   {x + y + \alpha \,z = \alpha  - 1}  \cr 

 } $$

has no solutions, if $$\alpha $$ is :

A. $$-2$$
B. either $$-2$$ or $$1$$
C. not $$-2$$
D. $$1$$

**Answer:** A

<details><summary>Solution</summary>

$$ax + y + z = \alpha  - 1$$

$$x + \alpha \,y + z = \alpha  - 1;$$

$$x + y + z\alpha  = \alpha  - 1$$

$$\Delta  = \left| {\matrix{
   \alpha  & 1 & 1  \cr 
   1 & \alpha  & 1  \cr 
   1 & 1 & \alpha   \cr 

 } } \right|$$

$$ = \alpha \left( {{\alpha ^2} - 1} \right) - 1\left( {\alpha  - 1} \right) + 1\left( {1 - \alpha } \right)$$

$$ = \alpha \left( {\alpha  - 1} \right)\left( {\alpha  + 1} \right) - 1\left( {\alpha  - 1} \right) - 1\left( {\alpha  - 1} \right)$$

For infinite solutions, $$\Delta  = 0$$

$$ \Rightarrow \left( {\alpha  - 1} \right)\left[ {{\alpha ^2} + \alpha  - 1 - 1} \right] = 0$$

$$ \Rightarrow \left( {\alpha  - 1} \right)\left[ {{\alpha ^2} + \alpha  - 2} \right] = 0$$ 

$$ \Rightarrow \alpha  =  - 2,1;$$

But $$\alpha  \ne 1.\,\,\,$$ $$\therefore$$ $$\,\,\alpha  =  - 2$$

</details>

---

### Q427. (JEE MAIN 2005 · medium)

If $${a_1},{a_2},{a_3},........,{a_n},.....$$ are in G.P., then the determinant 
$$$\Delta = \left| {\matrix{
   {\log {a_n}} & {\log {a_{n + 1}}} & {\log {a_{n + 2}}}  \cr 
   {\log {a_{n + 3}}} & {\log {a_{n + 4}}} & {\log {a_{n + 5}}}  \cr 
   {\log {a_{n + 6}}} & {\log {a_{n + 7}}} & {\log {a_{n + 8}}}  \cr 

 } } \right|$$$

is equal to :

A. $$1$$
B. $$0$$
C. $$4$$
D. $$2$$

**Answer:** B

<details><summary>Solution</summary>

As $$\,\,\,\,{a_1},{a_2},{a_3},.........$$ are in $$G.P.$$ 

$$\therefore$$ Using $${a_n} = a{r^{n - 1}},\,\,\,$$ we get the given determinant, 

as $$\,\,\,\,\,\,\,\left| {\matrix{
   {\log a{r^{n - 1}}} & {\log a{r^n}} & {\log a{r^{n + 1}}}  \cr 
   {\log a{r^{n + 2}}} & {\log a{r^{n + 3}}} & {\log a{r^{n + 4}}}  \cr 
   {\log a{r^{n + 5}}} & {\log a{r^{n + 6}}} & {\log a{r^{n + 7}}}  \cr 

 } } \right|$$

Operating $${C_3} - {C_2}$$ and $${C_2} - {C_1}$$ and using 

$$\log m - \log n = \log {m \over n}\,\,\,\,$$ we get 

$$ = \left| {\matrix{
   {\log a{r^{n - 1}}} & {\log r} & {\log r}  \cr 
   {\log a{r^{n + 2}}} & {\log r} & {\log r}  \cr 
   {\log a{r^{n + 5}}} & {\log r} & {\log r}  \cr 

 } } \right| $$ 

$$=0$$ (two columns being identical)

</details>

---

### Q428. (JEE MAIN 2005 · medium)

If $${A^2} - A + 1 = 0$$, then the inverse of $$A$$ is :

A. $$A+I$$
B. $$A$$
C. $$A-I$$
D. $$I-A$$

**Answer:** D

<details><summary>Solution</summary>

Given $${A^2} - A + I = 0$$

$${A^{ - 1}}{A^2} - {A^{ - 1}}A + {A^{ - 1}}.I = {A^{ - 1}}.0$$

(Multiplying $$\,\,\,{A^{ - 1}}$$ on both sides)

$$ \Rightarrow A - 1 + {A^{ - 1}} = 0$$ 

or $${A^{ - 1}} = 1 - A$$

</details>

---

### Q429. (JEE MAIN 2005 · medium)

If $${a^2} + {b^2} + {c^2} =  - 2$$ and 
f$$\left( x \right) = \left| {\matrix{
   {1 + {a^2}x} & {\left( {1 + {b^2}} \right)x} & {\left( {1 + {c^2}} \right)x}  \cr 
   {\left( {1 + {a^2}} \right)x} & {1 + {b^2}x} & {\left( {1 + {c^2}} \right)x}  \cr 
   {\left( {1 + {a^2}} \right)x} & {\left( {1 + {b^2}} \right)x} & {1 + {c^2}x}  \cr 

 } } \right|,$$

then f$$(x)$$ is a polynomial of degree :

A. $$1$$
B. $$0$$
C. $$3$$
D. $$2$$

**Answer:** D

<details><summary>Solution</summary>

Applying,  $${C_1} \to {C_1} + {C_2} + {C_3}\,\,\,$$ we get

$$f\left( x \right) = \left| {\matrix{
   {1 + \left( {{a^2} + {b^2} + {c^2} + 2} \right)x} & {\left( {1 + {b^2}} \right)x} & {\left( {1 + {c^2}} \right)x}  \cr 
   {1 + \left( {{a^2} + {b^2} + {c^2} + 2} \right)x} & {1 + {b^2}x} & {\left( {1 + {c^2}x} \right)}  \cr 
   {1 + \left( {{a^2} + {b^2} + {c^2} + 2} \right)x} & {\left( {1 + {b^2}} \right)x} & {1 + {c^2}x}  \cr 

 } } \right|$$

$$ = \left| {\matrix{
   1 & {\left( {1 + {b^2}} \right)x} & {\left( {1 + {c^2}} \right)x}  \cr 
   1 & {1 + {b^2}x} & {\left( {1 + {c^2}x} \right)}  \cr 
   1 & {\left( {1 + {b^2}} \right)x} & {1 + {c^2}x}  \cr 

 } } \right|$$

$$\left[ \, \right.$$ As given that $${a^2} + {b^2} + {c^2} =  - 2$$ $$\left. {} \right]$$

$$\therefore$$ $${a^2} + {b^2} + {c^2} + 2 = 0$$ 

Applying $${R_1} \to {R_1} - {R_2},\,\,\,{R_2} \to {R_2} - {R_3}$$ 

$$\therefore$$ $$f\left( x \right) = \left| {\matrix{
   0 & {x - 1} & 0  \cr 
   0 & {1 - x} & {x - 1}  \cr 
   1 & {\left( {1 + {b^2}} \right)x} & {1 + {c^2}x}  \cr 

 } } \right|$$

$$f\left( x \right) = {\left( {x - 1} \right)^2}$$ 

Hence degree $$=2.$$

</details>

---

### Q430. (JEE MAIN 2004 · easy)

Let  $$A = \left( {\matrix{
   1 & { - 1} & 1  \cr 
   2 & 1 & { - 3}  \cr 
   1 & 1 & 1  \cr 

 } } \right).$$ and $$10$$ $$B = \left( {\matrix{
   4 & 2 & 2  \cr 
   { - 5} & 0 & \alpha   \cr 
   1 & { - 2} & 3  \cr 

 } } \right)$$. if $$B$$ is 
the inverse of matrix $$A$$, then $$\alpha $$ is

A. $$5$$
B. $$-1$$
C. $$2$$
D. $$-2$$

**Answer:** A

<details><summary>Solution</summary>

Given that $$10B$$ $$\,\,\, = \left[ {\matrix{
   4 & 2 & 2  \cr 
   { - 5} & 0 & \alpha   \cr 
   1 & { - 2} & 3  \cr 

 } } \right]$$

$$ \Rightarrow B = {1 \over {10}}\left[ {\matrix{
   4 & 2 & 2  \cr 
   { - 5} & 0 & \alpha   \cr 
   1 & { - 2} & 3  \cr 

 } } \right]$$

Also since, $$B = {A^{ - 1}} \Rightarrow AB = I$$

$$ \Rightarrow {1 \over {10}}\left[ {\matrix{
   1 & { - 1} & 1  \cr 
   2 & 1 & { - 3}  \cr 
   1 & 1 & 1  \cr 

 } } \right]\left[ {\matrix{
   4 & 2 & 2  \cr 
   { - 5} & 0 & \alpha   \cr 
   1 & { - 2} & 3  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$ 

$$ \Rightarrow {1 \over {10}}\left[ {\matrix{
   {10} & 0 & {5 - 2}  \cr 
   0 & {10} & { - 5 + \alpha }  \cr 
   0 & 0 & {5 + \alpha }  \cr 

 } } \right] = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right]$$

$$ \Rightarrow {{5 - \alpha } \over {10}} = 0$$

$$ \Rightarrow \alpha  = 5$$

</details>

---

### Q431. (JEE MAIN 2004 · easy)

If $${a_1},{a_2},{a_3},.........,{a_n},......$$ are in G.P., then the value of the determinant 
$$\left| {\matrix{
   {\log {a_n}} & {\log {a_{n + 1}}} & {\log {a_{n + 2}}}  \cr 
   {\log {a_{n + 3}}} & {\log {a_{n + 4}}} & {\log {a_{n + 5}}}  \cr 
   {\log {a_{n + 6}}} & {\log {a_{n + 7}}} & {\log {a_{n + 8}}}  \cr 

 } } \right|,$$ is

A. $$-2$$
B. $$1$$
C. $$2$$
D. $$0$$

**Answer:** D

<details><summary>Solution</summary>

$$\left| {\matrix{
   {\log {a_n}} & {\log {a_{n + 1}}} & {\log {a_{n + 2}}}  \cr 
   {\log {a_{n + 3}}} & {\log {a_{n + 4}}} & {\log {a_{n + 5}}}  \cr 
   {\log {a_{n + 6}}} & {\log {a_{n + 7}}} & {\log {a_{n + 8}}}  \cr 

 } } \right|$$

$$ = \left| {\matrix{
   {\log {a_1}r{}^{n - 1}} & {\log {a_1}r{}^n} & {\log {a_1}r{}^{n + 1}}  \cr 
   {\log {a_1}r{}^{n + 2}} & {\log {a_1}r{}^{n + 3}} & {\log {a_1}r{}^{n + 4}}  \cr 
   {\log {a_1}r{}^{n + 5}} & {\log {a_1}r{}^{n + 6}} & {\log {a_1}r{}^{n + 7}}  \cr 

 } } \right|$$

$$ = \left| {\matrix{
   {\log {a_1} + \left( {n - 1} \right)\log r} & {\log {a_1} + n\log r} & {\log {a_1} + \left( {n + 1} \right)\log r}  \cr 
   {\log {a_1} + \left( {n + 2} \right)\log r} & {\log {a_1} + \left( {n + 3} \right)\log r} & {\log {a_1} + \left( {n + 4} \right)\log r}  \cr 
   {\log {a_1} + \left( {n + 5} \right)\log r} & {\log {a_1} + \left( {n + 6} \right)\log r} & {\log {a_1} + \left( {n + 7} \right)\log r}  \cr 

 } } \right|$$

$$ = 0\left[ \, \right.$$ Apply $$\,\,\,\,{c_2} \to {c_2} - {1 \over 2}{c_1} - {1 \over 2}{c_3}\,\left. \, \right]$$

</details>

---

### Q432. (JEE MAIN 2004 · easy)

Let $$A = \left( {\matrix{
   0 & 0 & { - 1}  \cr 
   0 & { - 1} & 0  \cr 
   { - 1} & 0 & 0  \cr 

 } } \right)$$. The only correct
statement about the matrix $$A$$ is

A. $${A^2} = 1$$
B. $$A=(-1)I,$$ where $$I$$ is a unit matrix
C. $${A^{ - 1}}$$ does not exist
D. $$A$$ is a zero matrix

**Answer:** A

<details><summary>Solution</summary>

$$A = \left[ {\matrix{
   0 & 0 & { - 1}  \cr 
   0 & { - 1} & 0  \cr 
   { - 1} & 0 & 0  \cr 

 } } \right]$$

clearly $$\,\,\,A \ne 0.\,$$ Also $$\,\,\left| A \right| =  - 1 \ne 0$$

$$\therefore$$ $${A^{ - 1}}\,\,$$ exists, further 

$$\left( { - 1} \right)I = \left[ {\matrix{
   { - 1} & 0 & 0  \cr 
   0 & { - 1} & 0  \cr 
   0 & 0 & { - 1}  \cr 

 } } \right] \ne A$$

Also $${A^2} = \left[ {\matrix{
   0 & 0 & { - 1}  \cr 
   0 & { - 1} & 0  \cr 
   { - 1} & 0 & 0  \cr 

 } } \right]\left[ {\matrix{
   0 & 0 & { - 1}  \cr 
   0 & { - 1} & 0  \cr 
   { - 1} & 0 & 0  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   0 & 0 & 1  \cr 

 } } \right] = I$$

</details>

---

### Q433. (JEE MAIN 2003 · medium)

If $$1,$$ $$\omega ,{\omega ^2}$$  are the cube roots of unity, then 
$$\Delta  = \left| {\matrix{
   1 & {{\omega ^n}} & {{\omega ^{2n}}}  \cr 
   {{\omega ^n}} & {{\omega ^{2n}}} & 1  \cr 
   {{\omega ^{2n}}} & 1 & {{\omega ^n}}  \cr 

 } } \right|$$ is equal to

A. $${\omega ^2}$$
B. $$0$$
C. $$1$$
D. $$\omega $$

**Answer:** B

<details><summary>Solution</summary>

$$\Delta  = \left| {\matrix{
   1 & {{\omega ^n}} & {{\omega ^{2n}}}  \cr 
   {{\omega ^n}} & {{\omega ^{2n}}} & 1  \cr 
   {{\omega ^{2n}}} & 1 & {{\omega ^n}}  \cr 

 } } \right|$$

$$ = 1\left( {{\omega ^{3n}} - 1} \right) - {\omega ^n}\left( {{\omega ^{2n}} - {\omega ^{2n}}} \right) + $$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,{\omega ^{2n}}\left( {{\omega ^n} - {\omega ^{4n}}} \right)$$

$$ = {\omega ^{3n}} - 1 - 0 + {\omega ^{3n}} - {\omega ^{6n}}$$

$$ = 1 - 1 + 1 - 1 = 0$$ $$\left[ {} \right.$$ as $$\,\,\,\,\,$$ $${\omega ^{3n}} = 1$$ $$\left. {} \right]$$

</details>

---

### Q434. (JEE MAIN 2003 · medium)

If the system of linear equations 

$$x + 2ay + az = 0;$$ $$x + 3by + bz = 0;\,\,x + 4cy + cz = 0;$$ 

has a non - zero solution, then $$a, b, c$$.

A. satisfy $$a+2b+3c=0$$
B. are in A.P
C. are in G.P
D. are in H.P.

**Answer:** D

<details><summary>Solution</summary>

For homogeneous system of equations to have non zero solution, $$\Delta  = 0$$

$$\left| {\matrix{
   1 & {2a} & a  \cr 
   1 & {3b} & b  \cr 
   1 & {4c} & c  \cr 

 } } \right| = 0\,{C_2} \to {C_2} - 2{C_3}$$

$$\left| {\matrix{
   1 & 0 & a  \cr 
   1 & b & b  \cr 
   1 & {2c} & c  \cr 

 } } \right| = 0\,\,{R_3} \to {R_3} - {R_2},{R_2} \to {R_2} - {R_1}$$

$$\left| {\matrix{
   1 & 0 & a  \cr 
   0 & b & {b - a}  \cr 
   0 & {2c - b} & {c - b}  \cr 

 } } \right| = 0$$ 

$$b\left( {c - b} \right) - \left( {b - a} \right)\left( {2c - b} \right) = 0$$

On simplification, $${2 \over b} = {1 \over a} + {1 \over c}$$

$$\therefore$$ $$a,b,c$$ are in Harmonic Progression.

</details>

---

### Q435. (JEE MAIN 2003 · easy)

If $$A = \left[ {\matrix{
   a & b  \cr 
   b & a  \cr 

 } } \right]$$ and $${A^2} = \left[ {\matrix{
   \alpha  & \beta   \cr 
   \beta  & \alpha   \cr 

 } } \right]$$, then

A. $$\alpha  = 2ab,\,\beta  = {a^2} + {b^2}$$
B. $$\alpha  = {a^2} + {b^2},\,\beta  = ab$$
C. $$\alpha  = {a^2} + {b^2},\,\beta  = 2ab$$
D. $$\alpha  = {a^2} + {b^2},\,\beta  = {a^2} - {b^2}$$

**Answer:** C

<details><summary>Solution</summary>

$${A^2} = \left[ {\matrix{
   \alpha  & \beta   \cr 
   \beta  & \alpha   \cr 

 } } \right] = \left[ {\matrix{
   a & b  \cr 
   b & a  \cr 

 } } \right]\left[ {\matrix{
   a & b  \cr 
   b & a  \cr 

 } } \right]$$

$$ = \left[ {\matrix{
   {{a^2} + {b^2}} & {2ab}  \cr 
   {2ab} & {{a^2} + {b^2}}  \cr 

 } } \right]$$

$$\alpha  = {a^2} + {b^2};\,\,\beta  = 2ab$$

</details>

---

### Q436. (JEE MAIN 2002 · medium)

If $$a>0$$ and discriminant of $$\,a{x^2} + 2bx + c$$ is $$-ve$$, then

$$\left| {\matrix{
   a & b & {ax + b}  \cr 
   b & c & {bx + c}  \cr 
   {ax + b} & {bx + c} & 0  \cr 

 } } \right|$$ is equal to

A. $$+ve$$
B. $$\left( {ac - {b^2}} \right)\left( {a{x^2} + 2bx + c} \right)$$
C. $$-ve$$
D. $$0$$

**Answer:** C

<details><summary>Solution</summary>

We have $$\left| {\matrix{
   a & b & {ax + b}  \cr 
   b & c & {bx + c}  \cr 
   {ax + b} & {bx + c} & 0  \cr 

 } } \right|$$

By $$\,\,\,{R_3} \to {R_3} - \left( {x{R_1} + {R_2}} \right);$$

$$ = \left| {\matrix{
   a & b & {ax + b}  \cr 
   b & c & {bx + c}  \cr 
   0 & 0 & { - \left( {a{x^2} + 2bx + C} \right)}  \cr 

 } } \right|$$

$$ = \left( {a{x^2} + 2bx + c} \right)\left( {{b^2} - ac} \right)$$

$$ = \left(  +  \right)\left(  -  \right) =  - ve.$$

</details>

---

### Q437. (JEE ADVANCED 1985 · medium)

If $$\left| {\matrix{
   a & {{a^2}} & {1 + {a^3}}  \cr 
   b & {{b^2}} & {1 + {b^3}}  \cr 
   c & {{c^2}} & {1 + {c^3}}  \cr 

 } } \right| = 0$$ and the vectors 

$$\overrightarrow A  = \left( {1,a,{a^2}} \right),\,\,\overrightarrow B  = \left( {1,b,{b^2}} \right),\,\,\overrightarrow C  = \left( {1,c,{c^2}} \right),$$ are non-coplannar, then the product $$abc=$$ .......


**Answer:** $$-1$$

---

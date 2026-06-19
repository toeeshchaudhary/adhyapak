# Quadratic Equations — Previous-Year Questions

_304 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

Let $\mathop {\lim }\limits_{x \to 2} \frac{(\tan (x-2))\left(\mathrm{r} x^2+(\mathrm{p}-2) x-2 \mathrm{p}\right)}{(x-2)^2}=5$ for some $\mathrm{r}, \mathrm{p} \in \boldsymbol{R}$. If the set of all possible values of q , such that the roots of the equation $\mathrm{r} x^2-\mathrm{p} x+\mathrm{q}=0$ lie in $(0,2)$, be the interval $(\alpha, \beta]$, then $4(\alpha+\beta)$ equals :

A. 11
B. 13
C. 17
D. 21

**Answer:** C

<details><summary>Solution</summary>

We are given

$$ \lim_{x \to 2} \frac{\tan(x-2)\left(rx^2+(p-2)x-2p\right)}{(x-2)^2}=5. $$

We have to first find the relation between $r$ and $p$, and then determine all values of $q$ for which the roots of

$$ rx^2-px+q=0 $$

lie in $(0,2)$.

Step 1: Simplify the limit

Let

$$ f(x)=rx^2+(p-2)x-2p. $$

Then the given limit becomes

$$ \lim_{x\to 2}\frac{\tan(x-2)\,f(x)}{(x-2)^2}=5. $$

Now, as $x\to 2$,

$$ \tan(x-2)\sim x-2. $$

So the limit becomes

$$ \lim_{x\to 2}\frac{(x-2)f(x)}{(x-2)^2} = \lim_{x\to 2}\frac{f(x)}{x-2}. $$

For this limit to be finite, we must have

$$ f(2)=0. $$

Now,

$$ f(2)=r(2)^2+(p-2)(2)-2p=4r+2p-4-2p=4r-4. $$

So,

$$ 4r-4=0 \implies r=1. $$

Then

$$ f(x)=x^2+(p-2)x-2p. $$

Since $f(2)=0$, factor $(x-2)$:

$$ x^2+(p-2)x-2p=(x-2)(x+p). $$

Hence the limit becomes

$$ \lim_{x\to 2}\frac{\tan(x-2)(x-2)(x+p)}{(x-2)^2} = \lim_{x\to 2}\frac{\tan(x-2)}{x-2}(x+p). $$

Using

$$ \lim_{t\to 0}\frac{\tan t}{t}=1, $$

we get

$$ 1\cdot (2+p)=5. $$

So,

$$ p+2=5 \implies p=3. $$

Thus,

$$ r=1,\qquad p=3. $$

Step 2: Form the quadratic equation

Now the equation becomes

$$ x^2-3x+q=0. $$

We want both roots to lie in $(0,2)$.

Let the roots be $\alpha_1,\alpha_2$. Then

$$ \alpha_1+\alpha_2=3,\qquad \alpha_1\alpha_2=q. $$

Since both roots lie in $(0,2)$, let us find the condition on $q$.

Step 3: Use condition for both roots in $(0,2)$

Let

$$ f(x)=x^2-3x+q. $$

Since coefficient of $x^2$ is positive, parabola opens upward.

For both roots to lie in $(0,2)$, we need:

1. Real roots

So discriminant must be non-negative:

$$ \Delta=9-4q\ge 0 \implies q\le \frac94. $$

2. Both roots positive

Since product of roots is $q$,

$$ q>0. $$

3. Both roots less than $2$

Now check value at $x=2$:

$$ f(2)=4-6+q=q-2. $$

If both roots are less than $2$, then for an upward parabola, point $x=2$ lies to the right of both roots, so we need

$$ f(2)>0. $$

Thus,

$$ q-2>0 \implies q>2. $$

Now combine:

$$ 2So the set of all possible values of $q$ is

$$ (\alpha,\beta]=(2,\tfrac94]. $$

Hence,

$$ \alpha=2,\qquad \beta=\frac94. $$

Therefore,

$$ 4(\alpha+\beta)=4\left(2+\frac94\right) =4\left(\frac{17}{4}\right)=17. $$

Final Answer

$$ \boxed{17} $$

So, the correct option is **Option C**.

</details>

---

### Q2. (JEE MAIN 2026 · medium)

If the quadratic equation $(\lambda+2) x^2-3 \lambda x+4 \lambda=0, \lambda \neq-2$, has two positive roots, then the number of possible integral values of $\lambda$ is :

A. 1
B. 2
C. 3
D. 4

**Answer:** B

<details><summary>Solution</summary>

For the quadratic equation  

$$ (\lambda+2)x^2-3\lambda x+4\lambda=0,\qquad \lambda\neq -2 $$

to have **two positive roots**, let us use the NCERT conditions for a quadratic equation.

If the roots are $\alpha$ and $\beta$, then for both roots to be positive, we need:

- Discriminant $\ge 0$ so that roots are real,

- Sum of roots $>0$,

- Product of roots $>0$.

1. Identify coefficients

Comparing with $ax^2+bx+c=0$, we get

$$ a=\lambda+2,\qquad b=-3\lambda,\qquad c=4\lambda $$

2. Condition for real roots

Discriminant:

$$ D=b^2-4ac $$

So,

$$ D=(-3\lambda)^2-4(\lambda+2)(4\lambda) $$

$$ D=9\lambda^2-16\lambda(\lambda+2) $$

$$ D=9\lambda^2-16\lambda^2-32\lambda $$

$$ D=-7\lambda^2-32\lambda $$

For real roots,

$$ -7\lambda^2-32\lambda \ge 0 $$

$$ -\lambda(7\lambda+32)\ge 0 $$

Multiplying by $-1$ reverses the inequality:

$$ \lambda(7\lambda+32)\le 0 $$

This gives

$$ -\frac{32}{7}\le \lambda \le 0 $$

So possible integral values from this condition are

$$ \lambda=-4,-3,-2,-1,0 $$

But given $\lambda\ne -2$, so remaining are

$$ \lambda=-4,-3,-1,0 $$

3. Condition for sum of roots positive

Sum of roots is

$$ \alpha+\beta = -\frac{b}{a}=\frac{3\lambda}{\lambda+2} $$

For two positive roots,

$$ \frac{3\lambda}{\lambda+2}>0 $$

Since $3>0$, this means

$$ \frac{\lambda}{\lambda+2}>0 $$

This is positive when numerator and denominator have same sign:

- $\lambda>0$ and $\lambda+2>0$, or

- $\lambdaSo,

$$ \lambda>0 \quad \text{or} \quad \lambdaFrom our shortlisted values $-4,-3,-1,0$, this keeps only

$$ \lambda=-4,-3 $$

4. Condition for product of roots positive

Product of roots is

$$ \alpha\beta=\frac{c}{a}=\frac{4\lambda}{\lambda+2} $$

For positive roots,

$$ \frac{4\lambda}{\lambda+2}>0 $$

Again,

$$ \frac{\lambda}{\lambda+2}>0 $$

This gives the same condition:

$$ \lambda>0 \quad \text{or} \quad \lambdaAmong the shortlisted values, again we get

$$ \lambda=-4,-3 $$

5. Check both values

- For $\lambda=-4$:

$$   D=-7(16)-32(-4)=-112+128=16>0   $$

So roots are real and distinct.

- For $\lambda=-3$:

$$   D=-7(9)-32(-3)=-63+96=33>0   $$

So roots are real and distinct.

Hence both values give **two positive roots**.

Therefore, the number of possible integral values of $\lambda$ is

$$ \boxed{2} $$

So, the correct option is **B**.

</details>

---

### Q3. (JEE MAIN 2026 · medium)

If the set of all solutions of $\left|x^2+x-9\right|=|x|+\left|x^2-9\right|$ is $[\alpha, \beta] \cup[\gamma, \infty)$, then ( $\alpha^2+\beta^2+\gamma^2$ ) is equal to:

A. 9
B. 18
C. 36
D. 72

**Answer:** B

<details><summary>Solution</summary>

We need to solve

$$ |x^2+x-9|=|x|+|x^2-9|. $$

We will do it by considering intervals where the expressions inside modulus change sign.

The critical points are obtained from:

- $x=0$ from $|x|$

- $x=\pm 3$ from $|x^2-9|$

- roots of $x^2+x-9=0$, but for NCERT-style interval splitting here, it is enough to use the main sign-change points $-3,0,3$ and then check sign of $x^2+x-9$ in each interval.

Now solve interval-wise.

1. For $x\le -3$

Here,

- $|x|=-x$

- $|x^2-9|=x^2-9$

- Also $x^2+x-9>0$, so $|x^2+x-9|=x^2+x-9$

Thus,

$$ x^2+x-9=-x+(x^2-9) $$

$$ x^2+x-9=x^2-x-9 $$

$$ x=-x $$

$$ 2x=0 \Rightarrow x=0 $$

But $0\not\le -3$, so no solution here.

2. For $-3\le x\le 0$

Here,

- $|x|=-x$

- $|x^2-9|=9-x^2$

Now we check $x^2+x-9$ on this interval.

At $x=-3$,

$$ x^2+x-9=9-3-9=-3At $x=0$,

$$ x^2+x-9=-9So throughout this interval,

$$ |x^2+x-9|=-(x^2+x-9)=-x^2-x+9. $$

Hence equation becomes

$$ -x^2-x+9=-x+(9-x^2). $$

Simplify RHS:

$$ -x^2-x+9=-x+9-x^2. $$

Both sides are identical, so this is true for every $x\in[-3,0]$.

So all $x\in[-3,0]$ are solutions.

3. For $0\le x\le 3$

Here,

- $|x|=x$

- $|x^2-9|=9-x^2$

Also on this interval,

$$ x^2+x-9 $$

At $x=0$, it is $-90$.

So the sign changes inside this interval.  

Let us find the root:

$$ x^2+x-9=0 $$

$$ x=\frac{-1\pm\sqrt{37}}{2}. $$

The positive root is

$$ \frac{-1+\sqrt{37}}{2}. $$

So split further.

(i) For $0\le x\le \frac{-1+\sqrt{37}}{2}$

Here $x^2+x-9\le 0$, so

$$ |x^2+x-9|=-x^2-x+9. $$

Equation:

$$ -x^2-x+9=x+(9-x^2) $$

$$ -x^2-x+9=-x^2+x+9 $$

$$ -x=x $$

$$ 2x=0 \Rightarrow x=0. $$

So only $x=0$, already included in previous interval.

(ii) For $\frac{-1+\sqrt{37}}{2}\le x\le 3$

Here $x^2+x-9\ge 0$, so

$$ |x^2+x-9|=x^2+x-9. $$

Equation:

$$ x^2+x-9=x+(9-x^2) $$

$$ x^2-9=9-x^2 $$

$$ 2x^2=18 $$

$$ x^2=9 $$

$$ x=\pm 3. $$

In this interval, only $x=3$ is valid.

So from $[0,3]$, only $x=0,3$ are solutions.

4. For $x\ge 3$

Here,

- $|x|=x$

- $|x^2-9|=x^2-9$

- $x^2+x-9>0$, so $|x^2+x-9|=x^2+x-9$

Thus,

$$ x^2+x-9=x+(x^2-9) $$

$$ x^2+x-9=x^2+x-9 $$

This is true for every $x\ge 3$.

So all $x\in[3,\infty)$ are solutions.

Complete solution set

Combining all intervals:

$$ [-3,0]\cup[3,\infty). $$

Thus,

$$ \alpha=-3,\quad \beta=0,\quad \gamma=3. $$

Now,

$$ \alpha^2+\beta^2+\gamma^2=(-3)^2+0^2+3^2=9+0+9=18. $$

So the correct answer is

$$ \boxed{18} $$

Hence, **Option B** is correct.

</details>

---

### Q4. (JEE MAIN 2026 · medium)

Let $\alpha, \beta$ be the roots of the equation $x^2 - 3x + r = 0$, and $\frac{\alpha}{2}, 2\beta$ be the roots of the equation $x^2 + 3x + r = 0$.

If the roots of the equation $x^2 + 6x = m$ are $2\alpha + \beta + 2r$ and $\alpha - 2\beta - \frac{r}{2}$, then $m$ is equal to :

A. -135
B. -567
C. 135
D. 567

**Answer:** D

<details><summary>Solution</summary>

For the equation $x^2 - 3x + r = 0$ with roots $\alpha, \beta$, by using the standard results:

$$ \begin{aligned} & \alpha+\beta=3 \\ & \frac{\alpha}{2}+2 \beta=-3 \end{aligned} $$

The first line comes from “sum of roots” $= -\dfrac{\text{coefficient of }x}{\text{coefficient of }x^2} = -\dfrac{-3}{1}=3$.

The second line comes from the equation $x^2 + 3x + r = 0$, whose roots are $\dfrac{\alpha}{2}$ and $2\beta$. So, their sum is:

$$\frac{\alpha}{2} + 2\beta = -\frac{3}{1} = -3$$

Now solve the two equations:

$$\alpha+\beta=3 \Rightarrow \alpha=3-\beta$$

Substitute into $\dfrac{\alpha}{2}+2\beta=-3$:

$$\frac{3-\beta}{2}+2\beta=-3$$

Multiply by $2$:

$$3-\beta+4\beta=-6 \Rightarrow 3+3\beta=-6 \Rightarrow 3\beta=-9 \Rightarrow \beta=-3$$

Then $\alpha=3-(-3)=6$.

Now use “product of roots” for $x^2 - 3x + r = 0$:

$$\alpha\beta=r \Rightarrow r=6\times(-3)=-18$$

Now consider the equation $x^2 + 6x = m$. Rewrite it in standard form:

$$x^2 + 6x - m = 0$$

So, product of its roots $= \dfrac{-m}{1}=-m$.

The roots are given as $2\alpha + \beta + 2r$ and $\alpha - 2\beta - \dfrac{r}{2}$. Substitute $\alpha=6$, $\beta=-3$, $r=-18$:

First root:

$$2\alpha + \beta + 2r = 2(6)+(-3)+2(-18)=12-3-36=-27$$

Second root:

$$\alpha - 2\beta - \frac{r}{2} = 6-2(-3)-\frac{-18}{2}=6+6+9=21$$

Now product of roots:

$$ \begin{aligned} & =(2 \alpha+\beta+2 \mathrm{r})\left(\alpha-2 \beta-\frac{\mathrm{r}}{2}\right) \\ & \Rightarrow-\mathrm{m}=(-27)(21) \\ & \Rightarrow \mathrm{m}=567 \end{aligned} $$

</details>

---

### Q5. (JEE MAIN 2026 · medium)

Let $\alpha, \alpha+2, \alpha \in \mathbf{Z}$, be the roots of the quadratic equation $x(x+2)+(x+1)(x+3)+(x+2)(x+4)+\ldots .+(x+\mathrm{n}-1)(x+\mathrm{n}+1)=4 \mathrm{n}$ for some $\mathrm{n} \in \mathbf{N}$. Then $\mathrm{n}+\alpha$ is equal to :

A. 0
B. 1
C. 2
D. 3

**Answer:** C

<details><summary>Solution</summary>

We are given that  

the quadratic equation is  

$ (x)(x+2) + (x+1)(x+3) + (x+2)(x+4) + \ldots + (x + n - 1)(x + n + 1) = 4n $

and the roots are $ \alpha, \alpha + 2 $ (both integers).  

We need to find the value of $ n + \alpha $.

Step 1: Expand the general term

The $k^{th}$ term of the left-hand side is:

$ (x + k)(x + k + 2) $

Expanding this:

$ (x + k)(x + k + 2) = x^2 + 2(k+1)x + k(k+2) $

Step 2: Sum over all $k$ from $0$ to $n-1$

$ \text{LHS} = \sum_{k=0}^{n-1} [x^2 + 2(k+1)x + k(k+2)] $

Let's compute each part separately.

- **For $x^2$:**

$    \sum_{k=0}^{n-1} x^2 = n x^2    $

- **For $2(k+1)x$:**

$    \sum_{k=0}^{n-1} 2(k+1)x = 2x \sum_{k=0}^{n-1} (k+1) = 2x \cdot \frac{n(n+1)}{2} = n(n+1)x    $

- **For $k(k+2)$:**

$    \sum_{k=0}^{n-1} k(k+2) = \sum_{k=0}^{n-1} (k^2 + 2k) = \sum k^2 + 2\sum k    $

Now,

$ \sum_{k=0}^{n-1} k = \frac{n(n-1)}{2}, \quad \sum_{k=0}^{n-1} k^2 = \frac{(n-1)n(2n-1)}{6} $

Therefore,

$ \sum_{k=0}^{n-1} k(k+2) = \frac{(n-1)n(2n-1)}{6} + n(n-1) $

Simplify:

$ = n(n-1)\left( \frac{2n-1}{6} + 1 \right) = n(n-1)\left( \frac{2n-1+6}{6} \right) = \frac{n(n-1)(2n+5)}{6} $

Step 3: Combine all terms

$ \text{LHS} = n x^2 + n(n+1)x + \frac{n(n-1)(2n+5)}{6} $

The equation is

$ n x^2 + n(n+1)x + \frac{n(n-1)(2n+5)}{6} = 4n $

Step 4: Simplify by dividing both sides by $n$ (since $n > 0$)

$ x^2 + (n+1)x + \frac{(n-1)(2n+5)}{6} = 4 $

$ x^2 + (n+1)x + \left[\frac{(n-1)(2n+5)}{6} - 4\right] = 0 $

Simplify the constant term:

$ \frac{(n-1)(2n+5)}{6} - 4 = \frac{(n-1)(2n+5) - 24}{6} = \frac{2n^2 + 3n -29}{6} $

Thus, the equation is

$ x^2 + (n+1)x + \frac{2n^2 + 3n - 29}{6} = 0 $

Step 5: Use relation between roots and coefficients

Let roots be $ \alpha $ and $ \alpha + 2 $.

Then,  

**Sum of roots:**

$ \alpha + (\alpha + 2) = 2\alpha + 2 = - (n+1) $

so,

$ \alpha = \frac{ - (n+1) - 2}{2} = -\frac{n+3}{2} $

**Product of roots:**

$ \alpha(\alpha + 2) = \frac{2n^2 + 3n - 29}{6} $

Substitute $ \alpha = -\frac{n+3}{2} $:

$ \alpha(\alpha + 2) = \left(-\frac{n+3}{2}\right)\left(-\frac{n-1}{2}\right) = \frac{(n+3)(n-1)}{4} $

Step 6: Equate the two expressions for product

$ \frac{(n+3)(n-1)}{4} = \frac{2n^2 + 3n - 29}{6} $

Simplify:

$ 3(n+3)(n-1) = 2(2n^2 + 3n - 29) $

Expand:

$ 3(n^2 + 2n - 3) = 4n^2 + 6n - 58 $

$ 3n^2 + 6n - 9 = 4n^2 + 6n - 58 $

Simplify:

$ 3n^2 + 6n - 9 - 4n^2 - 6n + 58 = 0 $

$  -n^2 + 49 = 0 \implies n^2 = 49 $

$ n = 7 \text{ (since } n \in \mathbf{N}) $

Step 7: Find $ \alpha $ and hence $ n + \alpha $

$ \alpha = -\frac{n+3}{2} = -\frac{7+3}{2} = -5 $

$ n + \alpha = 7 + (-5) = 2 $

$ \boxed{n + \alpha = 2} $

**Correct Option: C (2)**

</details>

---

### Q6. (JEE MAIN 2026 · easy)

If $\alpha, \beta$, where $\alpha<\beta$, are the roots of the equation $\lambda x^2-(\lambda+3) x+3=0$ such that $\frac{1}{\alpha}-\frac{1}{\beta}=\frac{1}{3}$, then the sum of all possible values of $\lambda$ is

A. 2
B. 6
C. 8
D. 4

**Answer:** B

<details><summary>Solution</summary>

The given equation is $\lambda x^2-(\lambda+3) x+3=0$. We can find the roots by factoring:

$$ \lambda x^2-\lambda x-3 x+3=0 $$

$$\Rightarrow $$ $$ \lambda x(x-1)-3(x-1)=0 $$

$$\Rightarrow $$ $$ (x-1)(\lambda x-3)=0 $$

The two roots are : $ x=1, \quad x=\frac{3}{1}$

We are given that $\alpha$ and $\beta$ are the roots such that $\alpha$$ \frac{1}{\alpha}-\frac{1}{\beta}=\frac{1}{3} $$

Because we don't know if 1 is smaller or larger than $\frac{3}{\lambda}$, we must consider two distinct cases.

Case A : $\alpha=1$ and $\beta=\frac{3}{\lambda}$

Substitute these into the condition $\frac{1}{\alpha}-\frac{1}{\beta}=\frac{1}{3}$ :

$$ \begin{array}{r} \frac{1}{1}-\frac{1}{3 / \lambda}=\frac{1}{3} \\ 1-\frac{\lambda}{3}=\frac{1}{3} \\ 1-\frac{1}{3}=\frac{\lambda}{3} \\ 1-\frac{1}{3}=\frac{\lambda}{3} \\ \frac{2}{3}=\frac{\lambda}{3} \Longrightarrow \lambda=\mathbf{2} \end{array} $$

Check the constraint $\alphaCase B : $\alpha=\frac{3}{\lambda}$ and $\beta=1$

Substitute these into the condition $\frac{1}{\alpha}-\frac{1}{\beta}=\frac{1}{3}$ :

$$ \begin{aligned} & \frac{1}{3 / \lambda}-\frac{1}{1}=\frac{1}{3} \\ & \frac{\lambda}{3}-1=\frac{1}{3} \\ & \frac{\lambda}{3}=1+\frac{1}{3} \\ & \frac{\lambda}{3}=\frac{4}{3} \Longrightarrow \lambda=4 \end{aligned} $$

Check the constraint $\alphaThe possible values for $\lambda$ are 2 and 4 .

$$ \text { Sum }=2+4=6 $$

The sum of all possible values of $\lambda$ is 6.

</details>

---

### Q7. (JEE MAIN 2026 · medium)

Let $\mathrm{S}=\left\{x^3+a x^2+b x+c: a, b, c \in \mathrm{~N}\right.$ and $\left.a, b, c \leq 20\right\}$ be a set of polynomials. Then the number of polynomials in S , which are divisible by $x^2+2$, is

A. 6
B. 120
C. 20
D. 10

**Answer:** D

<details><summary>Solution</summary>

$$ S=\left\{x^3+a x^2+b x+c: a, b, c \in \mathbb{N} \text { and } a, b, c \leq 20\right\} \text { so } a, b, c \in\{1,2,3, \ldots 20\} $$

$x^3+a x^2+b x+c$ is divisible by $x^2+2$

$$\therefore $$ $ x^3+a x^2+b x+c=\left(x^2+2\right) L(x)$

Let $L(x)=x+n$ because L.H.S is cubic have leading coefficient 1 .

$$ \begin{aligned} x^3+a x^2+b x+c & =\left(x^2+2\right)(x+n) \\ & =x^3+x^2 n+2 x+2 n \end{aligned} $$

Compare $n=a, b=2,2 n=c \Longrightarrow c=2 a$

so, $c=2 a$ and $b=2$

**Finding the Number of Possible Polynomials**

- For $b$ : There is only $\mathbf{1}$ choice $(b=2)$, which is within the range $[1,20]$.

- For $a$ and $c$ : Since $c=2 a$, we must ensure $c \leq 20$.

- If $a=1, c=2$

- If $a=2, c=4$

- …

- If $a=10, c=20$ 

There are 10 possible values for the pair ( $a, c$ ).

Total polynomials $=($ Choices for $b) \times($ Choices for $a, c$ pairs $)=1 \times 10=\mathbf{1 0}$

</details>

---

### Q8. (JEE MAIN 2026 · medium)

The smallest positive integral value of $a$, for which all the roots of $x^4-a x^2+9=0$ are real and distinct, is equal to

A. 7
B. 3
C. 4
D. 9

**Answer:** A

<details><summary>Solution</summary>

Given equation

$$ x^4-a x^2+9=0--- \text { (1) } $$

let $x^2=t$, equation (1) become

$$ t^2-a t+9=0--- \text { (2) } $$

If $t_1$ & $t_2$ are roots of equation (2) then four distinct roots of equation (1) is $\left\{-\sqrt{t_1},-\sqrt{t_2}, \sqrt{t_1}, \sqrt{t_2}\right\}$

roots of this equation are real and distinct if $\mathrm{D}>0$

$$ \begin{aligned} & (-a)^2-4 \times 9>0 \\\\ & \Rightarrow a^2-36>0 \end{aligned} $$

so $a \in(-\infty,-6) \cup(6, \infty)$

so smallest positive integral value of $a$ is 7 as $a>6$.

</details>

---

### Q9. (JEE MAIN 2026 · medium)

The number of the real solutions of the equation: $x|x+3|+|x-1|-2=0$ is

A. 3
B. 2
C. 5
D. 4

**Answer:** A

<details><summary>Solution</summary>

given $x|x+3|+|x-1|-2=0$.

critical points $x=-3,1$.

two critical points means 3 cases.

**Case 1 :** $ x$$ \begin{aligned} & -x(x+3)-(x-1)-2=0 \\ & -x^2-3 x-x+1-2=0 \\ & -x^2-4 x-1=0 \Longrightarrow x^2+4 x+1=0 \\ & x=\frac{-4 \pm \sqrt{16-4}}{2}=\frac{-4 \pm 2 \sqrt{3}}{2}=-2 \pm \sqrt{3} \end{aligned} $$

since $x**Case  2 :** $-3 \leq x \leq 1,|x+3|=x+3$ and $|x-1|=-(x-1)$. equation become

$$ \begin{aligned} & x(x+3)-(x-1)-2=0 . \\ & x^2+3 x-x+1-2=0 . \\ & x^2+2 x-1=0 . \\ & x=\frac{-2 \pm \sqrt{4+4}}{2}=\frac{-2 \pm 2 \sqrt{2}}{2}=-1 \pm \sqrt{2} . \end{aligned} $$

since $-3 \leq x \leq 1$ so $x=-1+\sqrt{2},-1-\sqrt{2}$ both accepted.

**Case 3 :** $$x>1,|x+3|=x+3 \text { and }|x-1|=x-1 \text {. } $$

equation become

$$ x(x+3)+x-1-2=0 . $$

$$ x^2+4 x-3=0 . $$

$x=\frac{-4 \pm \sqrt{16+12}}{2}=\frac{-4 \pm 2 \sqrt{7}}{2}=-2 \pm \sqrt{7}$. Checking positive solution. since $x>1$, so $x=\sqrt{7}-2 \approx 0.645$, so no solution.

so final solution is

$$ x=-2-\sqrt{3},-1+\sqrt{2},-1-\sqrt{2} . $$

Number of solution = 3

</details>

---

### Q10. (JEE MAIN 2026 · medium)

If the domain of the function

$$ f(x)=\log _{\left(10 x^2-17 x+7\right)}\left(18 x^2-11 x+1\right) $$

is $(-\infty, a) \cup(b, c) \cup(d, \infty)-\{e\}$, then

$90(a+b+c+d+e)$ equals:

A. 170
B. 316
C. 177
D. 307

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & \text {  } f(x)=\log _{\left(10 x^2-17 x+7\right)}\left(18 x^2-11 x+1\right) \\ & \log _b a \text { is defined if } a>0 \text { and } b>0 \text { and } b \neq 1 \text {. } \\ & 18 x^2-11 x+1>0 \\ & 18 x^2-9 x-2 x+1>0 \\ & 9 x(2 x-1)-1(2 x-1)>0 \\ & (2 x-1)(9 x-1)>0 \\ & S_1: x \in(-\infty, 1 / 9) \cup(1 / 2, \infty) \text {. } \\ & 10 x^2-17 x+7>0 \\ & 10 x^2-10 x-7 x+7>0 \\ & 10 x(x-1)-7(x-1)>0 \\ & (10 x-7)(x-1)>0 \\ & S_2: x \in(-\infty, 7 / 10) \cup(1, \infty) \text {. } \\ & \text { And } 10 x^2-17 x+7 \neq 1 \end{aligned} $$

$$ \begin{aligned} & 10 x^2-17 x+6 \neq 0 \\ & 10 x^2-12 x-5 x+6 \neq 0 \\ & 2 x(5 x-6)-1(5 x-6) \neq 0 \\ & (2 x-1)(5 x-6) \neq 0 \\ & S_3: x \neq 1 / 2,6 / 5 \Rightarrow x \neq 0.5,1.2 . \\ & \text { Final solution } x \in\left[S_1 \cap S_2\right]-\{0.5,1.2\} . \\ & x \in[(-\infty, 1 / 9) \cup(1 / 2, \infty)] \cap[(-\infty, 7 / 10) \cup(1, \infty)]-\{0.5,1.2\} . \\ & x \in(-\infty, 1 / 9) \cup(1 / 2,7 / 10) \cup(1, \infty)-\{1.2\} . \end{aligned} $$

Since 0.5 is not included, it need not to be subtracted.

Compare final solution with $(-\infty, a) \cup(b, c) \cup(d, \infty)-\{e\}$.

$$ \begin{aligned} & a=1 / 9, b=1 / 2, c=7 / 10, d=1 \text { and } e=1.2 . \\ & 90(a+b+c+d+e)=90(1 / 9+1 / 2+7 / 10+1+1.2) \\ & =10+45+63+90+108=316 . \end{aligned} $$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

If $\alpha$ and $\beta(\alpha<\beta)$ are the roots of the equation $(-2+\sqrt{3})(|\sqrt{x}-3|)+(x-6 \sqrt{x})+(9-2 \sqrt{3})=0, x \geqslant 0$, then $\sqrt{\frac{\beta}{\alpha}}+\sqrt{\alpha \beta}$ is equal to :

A. 8
B. 10
C. 9
D. 11

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} & (-2+\sqrt{3})(|\sqrt{x}-3|)+(x-6 \sqrt{x}+9)-2 \sqrt{3}=0, x \geq 0 \\ & \text { put }|\sqrt{x}-3|=t \\ & \Rightarrow(-2+\sqrt{3}) t+t^2-2 \sqrt{3}=0 \\ & \Rightarrow t(t-2)+\sqrt{3}(t-2)=0 \\ & \Rightarrow(t+\sqrt{3})(t-2)=0 \\ & t+\sqrt{3} \neq 0 \Rightarrow t=2 \\ & \Rightarrow|\sqrt{x}-3|=2 \\ & \sqrt{x}-3= \pm 2 \\ & \sqrt{x}=5,1 \\ & x=25,1 \\ & \Rightarrow \alpha=1, \beta=25 \\ & \Rightarrow \sqrt{\frac{\beta}{\alpha}}+\sqrt{\alpha \beta}=10 \end{aligned}\\ &\text { Option (2) is Correct. } \end{aligned} $$

</details>

---

### Q12. (JEE MAIN 2026 · easy)

A building construction work can be completed by two masons A and B together in 22.5 days. Mason A alone can complete the construction work in 24 days less than mason B alone. Then mason A alone will complete the construction work in :

A. 36 days
B. 24 days
C. 30 days
D. 42 days

**Answer:** A

<details><summary>Solution</summary>

$$ \text { Let B's time }=x \text { days } $$

$$ \begin{aligned} & \Rightarrow \text { As time }=(x-24) \text { day } \\ & \text { Rate of } \mathrm{A}=\frac{1}{x-24} \\ & \text { Rate of } \mathrm{B}=\frac{1}{x} \\ & \frac{1}{x-24}+\frac{1}{x}=\frac{1}{22.5} \\ & \frac{2 x-24}{x(x-24)}=\frac{1}{22.5} \\ & 45 x-540=x^2-24 x \\ & x^2-69 x+540=0 \\ & (x-60)(x-9)=0 \\ & \Rightarrow x=60 \\ & \text { At time }=60-24 \\ & =36 \text { days } \end{aligned} $$

</details>

---

### Q13. (JEE MAIN 2026 · medium)

Let $\alpha, \beta$ be the roots of the quadratic equation $12 x^2-20 x+3 \lambda=0, \lambda \in \mathbf{Z}$. If $\frac{1}{2} \leqslant|\beta-\alpha| \leqslant \frac{3}{2}$, then the sum of all possible values of $\lambda$ is :

A. 3
B. 6
C. 1
D. 4

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & \frac{1}{2} \leq|\alpha-\beta| \leq \frac{3}{2} \\ & \frac{1}{4} \leq|\alpha-\beta|^2 \leq \frac{9}{4} \\ & \frac{1}{4} \leq(\alpha+\beta)^2-4 \alpha \beta \leq \frac{9}{4} \\ & \frac{1}{4} \leq \frac{25}{9}-4 \times \frac{\lambda}{4} \leq \frac{9}{4} \\ & -\frac{91}{36} \leq-\lambda \leq \frac{-19}{36} \\ & \frac{19}{36} \leq \lambda \leq \frac{91}{36} \\ & \lambda=1,2 \\ & \text { Sum }=3 \end{aligned} $$

</details>

---

### Q14. (JEE MAIN 2026 · medium)

The number of distinct real solutions of the equation $x|x+4|+3|x+2|+10=0$ is

A. 2
B. 3
C. 0
D. 1

**Answer:** D

<details><summary>Solution</summary>

To find the number of distinct real solutions for the given equation, we need to understand how the expressions inside the absolute values behave. The absolute value expressions are $|x+4|$ and $|x+2|$. The signs of $x+4$ and $x+2$ change at $x = -4$ and $x = -2$. These two critical points divide the real number line into three intervals: 

- $x \ge -2$

- $-4 \le x $x Let's analyze the equation $x|x+4| + 3|x+2| + 10 = 0$ for each case separately.

**Case 1: When $x \ge -2$**

In this interval, both $x+4$ and $x+2$ are positive (or zero). So, $|x+4| = x+4$ and $|x+2| = x+2$.

Substitute these into the equation:

$$x(x+4) + 3(x+2) + 10 = 0$$

$$x^2 + 4x + 3x + 6 + 10 = 0$$

$$x^2 + 7x + 16 = 0$$

Now, we check the discriminant $D$ (where $D = b^2 - 4ac$) of this quadratic equation:

$$D = 7^2 - 4(1)(16) = 49 - 64 = -15$$

Since $D **Case 2: When $-4 \le x Here, $x+4$ is positive (or zero), but $x+2$ is negative. So, $|x+4| = x+4$ and $|x+2| = -(x+2)$.

The equation becomes:

$$x(x+4) - 3(x+2) + 10 = 0$$

$$x^2 + 4x - 3x - 6 + 10 = 0$$

$$x^2 + x + 4 = 0$$

Let's check the discriminant for this equation:

$$D = 1^2 - 4(1)(4) = 1 - 16 = -15$$

Again, $D **Case 3: When $x In this case, both $x+4$ and $x+2$ are negative. So, $|x+4| = -(x+4)$ and $|x+2| = -(x+2)$.

The equation changes to:

$$-x(x+4) - 3(x+2) + 10 = 0$$

$$-x^2 - 4x - 3x - 6 + 10 = 0$$

$$-x^2 - 7x + 4 = 0$$

Multiplying by $-1$ makes it easier to solve:

$$x^2 + 7x - 4 = 0$$

Let's find the discriminant:

$$D = 7^2 - 4(1)(-4) = 49 + 16 = 65$$

Since $D > 0$, this quadratic equation gives two real roots. Using the quadratic formula $x = \frac{-b \pm \sqrt{D}}{2a}$, the roots are:

$$x = \frac{-7 \pm \sqrt{65}}{2}$$

Now we must verify if these roots actually lie in our current interval, which is $x We know that $\sqrt{65}$ is slightly larger than $8$ (because $\sqrt{64} = 8$). Let's roughly estimate it as $8.06$.

For the first root (taking the positive sign):

$$x_1 = \frac{-7 + \sqrt{65}}{2} \approx \frac{-7 + 8.06}{2} \approx 0.53$$

This value is greater than $-4$, so it does not lie in the given interval $x For the second root (taking the negative sign):

$$x_2 = \frac{-7 - \sqrt{65}}{2} \approx \frac{-7 - 8.06}{2} \approx -7.53$$

This value is strictly less than $-4$, so it falls correctly within our interval. 

This means there is exactly $1$ valid real solution for the entire equation.

Option D is correct.

</details>

---

### Q15. (JEE MAIN 2026 · medium)

Let $\alpha$ and $\beta$ be the roots of the equation $x^2+2 a x+(3 a+10)=0$ such that $\alpha<1<\beta$. Then the set of all possible values of $a$ is :

A. $\left(-\infty, \frac{-11}{5}\right) \cup(5, \infty)$
B. $\left(-\infty, \frac{-11}{5}\right)$
C. $(-\infty,-3)$
D. $(-\infty,-2) \cup(5, \infty)$

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & \because \alpha<1<\beta \\ & f(1)<0 \\ & \Rightarrow 1+2 a+(3 a+10)<0 \\ & \Rightarrow 5 a+11<0 \\ & a<\frac{-11}{5} \\ & \therefore a \in\left(-\infty, \frac{-11}{5}\right) \end{aligned} $$

</details>

---

### Q16. (JEE MAIN 2026 · easy)

The sum of all the roots of the equation $(x-1)^2-5|x-1|+6=0$, is :

A. 3
B. 1
C. 4
D. 5

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} & |x-1| 2-5|x-1|+6=0 \\ & \text { Let }|x-1|=t \\ & t^2-5+6=0 \\ & (t-3)(t-2)=0 \\ & t=2,3 \\ & |x-1|=2 \text { or }|x-1|=3 \\ & x-1= \pm 2 \text { or } x-1= \pm 3 \\ & \Rightarrow x=3,-1,4,-2 \\ & \Rightarrow \text { Sum }=3-1+4-2 \\ & \quad=4 \end{aligned} $$

</details>

---

### Q17. (JEE ADVANCED 2026 · hard)

Let a, b, c be positive integers in arithmetic progression such that the equation

**$$ax^2 + bx + c = 0$$**

has only integer solutions.

Then which of the following statements is (are) TRUE?

A. c - b is an integer multiple of a
B. Both the roots of the equation $ax^2 + bx + c = 0$ are odd integers
C. If $c = 15$, then $ab = 8$
D. If $b = 8$, then $x = 3$ is a root of the equation $ax^2 + bx + c = 0$

**Answer:** A

<details><summary>Solution</summary>

Let the roots of the quadratic equation be $ \alpha $ and $ \beta $.

From the relation between coefficients and roots, we know that:

$$ \alpha + \beta = \frac{-b}{a} = k_1 \quad \Rightarrow \quad b = -a k_1 \, \text{where} \, k_1 \in \mathbb{Z} $$

Also,

$$ \alpha \beta = \frac{c}{a} = k_2 \quad \Rightarrow \quad c = a k_2 \, \text{where} \, k_2 \in \mathbb{Z} $$

Since $ a, b, c $ are in arithmetic progression, we have:

$$ c - b = b - a $$

Substituting the values of $ b $ and $ c $ from above:

$$ a k_2 + a k_1 = 2a k_1 + a \Rightarrow k_2 = -2k_1 - 1 $$

Now, the quadratic equation becomes:

$$ x^2 - k_1 x + k_2 = 0 $$

Substituting the value of $ k_2 $:

$$ x^2 - k_1 x - 2k_1 - 1 = 0 $$

Since $ \alpha \beta = k_2 $ is odd, both roots $ \alpha $ and $ \beta $ must be odd integers.

Let us test some possible integer values. For example, if $ c = 15 $, the pairs of integer roots could be $ (-1, -15) $ or $ (-3, -5) $.

If the roots are $ -1 $ and $ -15 $, then:

Sum of roots $ = -16 \Rightarrow b = 16, \; a = 17 $

The quadratic becomes $ 17x^2 + 16x + 15 = 0 $.

This does not satisfy the condition because its roots are not the expected $ -1 $ and $ -15 $.

Now, if the roots are $ -3 $ and $ -5 $, then:

Sum of roots $ = -8, \; \text{Product} = 15 $

Hence, the quadratic is $ x^2 + 8x + 15 = 0 $.

This equation fits our condition with integer roots.

For the equation $ x^2 - k_1 x - 2k_1 - 1 = 0 $, substitute $ x = 3 $:

$$ 9 - 3k_1 - 2k_1 - 1 = 0 \Rightarrow 8 - 5k_1 = 0 \Rightarrow k_1 = \frac{5}{8} $$

Since $ k_1 $ must be an integer, this is not possible. Hence, 3 cannot be a root of the quadratic equation.

</details>

---

### Q18. (JEE MAIN 2025 · hard)

The sum of the squares of the roots of $ |x-2|^2 + |x-2| - 2 = 0 $ and the squares of the roots of $ x^2 - 2|x-3| - 5 = 0 $, is

A. 24
B. 26
C. 36
D. 30

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& |\mathrm{x}-2|^2+2|\mathrm{x}-2|-|\mathrm{x}-2|-2=0 \\
& \Rightarrow(|\mathrm{x}-2|+2)(|\mathrm{x}-2|-1)=0 \\
& \Rightarrow|\mathrm{x}-2|=1 \\
& \Rightarrow \mathrm{x}=2 \pm 1=3,1 \\
& \Rightarrow \text { sum of square of roots }=9+1=10 \\
& \mathrm{x}^2-2|\mathrm{x}-3|-5=0 \\
& \text { Case-I } \mathrm{x}-3 \geq 0 \\
& \Rightarrow \mathrm{x}^2-2 \mathrm{x}+1=0 \\
& \Rightarrow(\mathrm{x}-1)^2=0 \\
& \Rightarrow \mathrm{x}=1 \\
& \text { But } \mathrm{x} \geq 3 \\
& \Rightarrow \mathrm{x} \in \phi \\
& \text { Case-II } \mathrm{x}-30 \Rightarrow \text { Real & distinct roots } \\
& \mathrm{f}(\mathrm{x})=\mathrm{x}^2+2 \mathrm{x}-11 \\
& \mathrm{f}(3)>0, \frac{-\mathrm{p}}{2 \mathrm{a}}=-1<3 \\
& \Rightarrow \text { both roots }<3, \text { both roots acceptable } \\
& \text { Sum of square of roots }=(\alpha+\beta)^2-2 \alpha \beta \\
& =4+22=26 \\
& \Rightarrow \text { Final sum }=10+26=36
\end{aligned}$$

</details>

---

### Q19. (JEE MAIN 2025 · medium)

The number of real roots of the equation $x |x - 2| + 3|x - 3| + 1 = 0$ is :

A. 4
B. 3
C. 2
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { (I) } x$$\begin{aligned}
& \text { (II) } 2 \leq x$$\mathrm{x}=\frac{-1+\sqrt{32}}{2}, \frac{-1-\sqrt{32}}{2}$$

$\quad \quad \times \qquad \qquad \times$

1 real roots

</details>

---

### Q20. (JEE MAIN 2025 · medium)

Let the set of all values of $p \in \mathbb{R}$, for which both the roots of the equation $x^2-(p+2) x+(2 p+9)=0$ are negative real numbers, be the interval $(\alpha, \beta]$. Then $\beta-2 \alpha$ is equal to

A. 5
B. 0
C. 20
D. 9

**Answer:** A

<details><summary>Solution</summary>

To find the set of all values of $ p \in \mathbb{R} $ for which both roots of the equation $ x^2-(p+2)x+(2p+9)=0 $ are negative real numbers, follow these steps:

**Discriminant Condition**: 

The equation's discriminant $ D $ must be non-negative for real roots:

$    (p+2)^2 - 4(2p+9) \geq 0     $

Simplifying this:

$    p^2 + 4p + 4 - 8p - 36 \geq 0 \quad \Rightarrow \quad p^2 - 4p - 32 \geq 0     $

This can be factored as:

$    (p-8)(p+4) \geq 0     $

Meaning $ p \in (-\infty, -4] \cup [8, \infty) $.  …… (1)

**Sum of Roots Condition**: 

The sum of the roots (which is $ p+2 $) must be negative:

$    p + 2 **Product of Roots Condition**:

The product of the roots $ (2p + 9) $ must be positive:

$    2p + 9 > 0 \quad \Rightarrow \quad p > -\frac{9}{2}     $ …… (3)

**Determine the Valid Interval**:

Combine the results from conditions (1), (2), and (3). From conditions (1) and (2), we find $ p Intersection of $ (-\infty, -4] $ and $ (-\frac{9}{2}, -2) $ gives:

$    p \in \left(-\frac{9}{2}, -4\right]    $

**Calculate $\beta - 2\alpha$**:

With $\alpha = -\frac{9}{2}$ and $\beta = -4$, compute:

$    \beta - 2\alpha = -4 - 2\left(-\frac{9}{2}\right) = -4 + 9 = 5    $

Therefore, the difference $\beta - 2\alpha$ is 5.

</details>

---

### Q21. (JEE MAIN 2025 · medium)

Consider the equation $x^2+4 x-n=0$, where $n \in[20,100]$ is a natural number. Then the number of all distinct values of $n$, for which the given equation has integral roots, is equal to

A. 6
B. 5
C. 8
D. 7

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& x^2+4 x-n=0 \text { has integer roots } \\
& \Rightarrow x=\frac{-4 \pm \sqrt{16+4 n}}{2}=-2 \pm \sqrt{4+n}
\end{aligned}$$

For $x$ to be integer $4+n$ must be perfect squares

$$\begin{aligned}
& n \in[20,100] \\
& n+4 \in[24,104]=S
\end{aligned}$$

$\left\{25,36, \ldots 10^2\right\} \in S \Rightarrow 5^2, 6^2, \ldots 10^2 \Rightarrow 6$ values of $n$

</details>

---

### Q22. (JEE MAIN 2025 · medium)

Let the equation $x(x+2)(12-k)=2$ have equal roots. Then the distance of the point $\left(k, \frac{k}{2}\right)$ from the line $3 x+4 y+5=0$ is

A. 15
B. 12
C. $5 \sqrt{3}$
D. $15 \sqrt{5}$

**Answer:** A

<details><summary>Solution</summary>

Given the equation $ x(x+2)(12-k) = 2 $, we want it to have equal roots. To achieve this, we need to manipulate it into a quadratic form in terms of $ x $:

$ x^2 + 2x - \frac{2}{12-k} = 0 $

For this quadratic equation to have equal (repeated) roots, the discriminant $ D $ must be zero. The discriminant $ D $ for the equation $ ax^2 + bx + c = 0 $ is given by:

$ D = b^2 - 4ac $

Substituting $ a = 1 $, $ b = 2 $, and $ c = -\frac{2}{12-k} $ into the discriminant formula, we get:

$ 4 - 4\left(-\frac{2}{12-k}\right) = 0 $

Simplifying the expression:

$ 1 + \frac{2}{12-k} = 0 $

Solving for $ k $:

$ \frac{2}{12-k} = -1 \quad \Rightarrow \quad 2 = -(12 - k) \quad \Rightarrow \quad 2 = -12 + k \quad \Rightarrow \quad k = 14 $

Now, consider the point $(k, \frac{k}{2})$, which becomes $(14, 7)$. We need to find its distance from the line $3x + 4y + 5 = 0$. The formula for the distance $ d $ from a point $(x_1, y_1)$ to a line $Ax + By + C = 0$ is:

$ d = \frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}} $

Substituting $ (x_1, y_1) = (14, 7) $ and the line coefficients $ A = 3 $, $ B = 4 $, $ C = 5 $:

$ d = \frac{|3(14) + 4(7) + 5|}{\sqrt{3^2 + 4^2}} $

Calculating the numerator:

$ 3 \times 14 + 4 \times 7 + 5 = 42 + 28 + 5 = 75 $

And the denominator:

$ \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5 $

Therefore, the distance is:

$ d = \frac{75}{5} = 15 $

Thus, the distance is 15.

</details>

---

### Q23. (JEE MAIN 2025 · hard)

Let $\alpha$ and $\beta$ be the roots of $x^2+\sqrt{3} x-16=0$, and $\gamma$ and $\delta$ be the roots of $x^2+3 x-1=0$. If $P_n=$ $\alpha^n+\beta^n$ and $Q_n=\gamma^n+\hat{o}^n$, then $\frac{P_{25}+\sqrt{3} P_{24}}{2 P_{23}}+\frac{Q_{25}-Q_{23}}{Q_{24}}$ is equal to

A. 4
B. 3
C. 5
D. 7

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9zqp83o/02181b99-757f-4382-9776-557dfa3155f5/33955040-2373-11f0-be72-d7d0880a3028/file-jaoe38c1m9zqp83p.png)

$$\begin{aligned}
& \Rightarrow \quad P^n=\gamma^n+\delta^n \\
& P_{25}-P_{23}=\left(\gamma^{25}-\gamma^{23}\right)+\left(\delta^{25}-\delta^{23}\right) \\
& =\gamma^{23}\left(\gamma^2-1\right)+\delta^{23}\left(\delta^2-1\right) \\
& =\gamma^{23}(-3 \gamma)+\delta^{23}(-3 \delta)=-3\left[\gamma^{24}+\delta^{24}\right]
\end{aligned}$$

$$\begin{aligned}
&\Rightarrow \frac{P_{25}-P_{23}}{P_{24}}=(-3)\\
&\text { Similarly, }
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9zqr07r/20341c5d-9700-467c-b24b-239b497a9184/651bfe70-2373-11f0-be72-d7d0880a3028/file-jaoe38c1m9zqr07s.png)

$$\begin{aligned}
& \Rightarrow Q_{25}+\sqrt{3} Q_{24}=\left(\alpha^{25}+\sqrt{3} \alpha^{24}\right)+\left(\beta^{25}+\sqrt{3} \beta^{24}\right) \\
& =\alpha^{23}\left(\alpha^2+\sqrt{3} \alpha\right)+\beta^{23}\left(\beta^2+\sqrt{3} \beta\right) \\
& =\alpha^{23}(16)+16 \beta^{23} \\
& \Rightarrow \frac{Q_{25}+\sqrt{3} Q_{24}}{2 \cdot Q_{23}}=\frac{16\left(\alpha^{23}+\beta^{23}\right)}{2\left(\alpha^{23}+\beta^{23}\right)}=8 \\
& \Rightarrow \frac{Q_{25}+\sqrt{3} Q_{24}}{2 Q_{23}}+\frac{\left(P_{25}-P_{23}\right)}{P_{24}}=8+(-3)=5
\end{aligned}$$

</details>

---

### Q24. (JEE MAIN 2025 · medium)

Let $\mathrm{P}_{\mathrm{n}}=\alpha^{\mathrm{n}}+\beta^{\mathrm{n}}, \mathrm{n} \in \mathrm{N}$. If $\mathrm{P}_{10}=123, \mathrm{P}_9=76, \mathrm{P}_8=47$ and $\mathrm{P}_1=1$, then the quadratic equation having roots $\frac{1}{\alpha}$ and $\frac{1}{\beta}$ is :

A. $x^2+x-1=0$
B. $x^2-x+1=0$
C. $x^2+x+1=0$
D. $x^2-x-1=0$

**Answer:** A

<details><summary>Solution</summary>

Given

$$P_n=\alpha^n+\beta^n$$

and

$$P_{10}=123,\quad P_9=76,\quad P_8=47,\quad P_1=1.$$

We want the quadratic equation whose roots are $\dfrac{1}{\alpha}$ and $\dfrac{1}{\beta}$.

For numbers $\alpha,\beta$, the sequence $P_n=\alpha^n+\beta^n$ satisfies

$$P_n=(\alpha+\beta)P_{n-1}-(\alpha\beta)P_{n-2}.$$

Now use the given values:

$$P_{10}=(\alpha+\beta)P_9-(\alpha\beta)P_8.$$

So,

$$123=(\alpha+\beta)\cdot 76-(\alpha\beta)\cdot 47.$$

Also, since $P_1=\alpha+\beta=1$, we get

$$123=76-47\alpha\beta.$$

Thus,

$$47=-47\alpha\beta,$$

so

$$\alpha\beta=-1.$$

Now the roots needed are $\dfrac{1}{\alpha}$ and $\dfrac{1}{\beta}$.

Their sum is

$$\frac{1}{\alpha}+\frac{1}{\beta} =\frac{\alpha+\beta}{\alpha\beta} =\frac{1}{-1}=-1.$$

Their product is

$$\frac{1}{\alpha\beta}=\frac{1}{-1}=-1.$$

A quadratic equation with roots $r_1,r_2$ is

$$x^2-(r_1+r_2)x+r_1r_2=0.$$

Here,

$$x^2-(-1)x+(-1)=0,$$

which gives

$$x^2+x-1=0.$$

So the correct option is:

$$\boxed{x^2+x-1=0}$$

Option A.

</details>

---

### Q25. (JEE MAIN 2025 · hard)

If the set of all $a \in \mathbf{R}$, for which the equation $2 x^2+(a-5) x+15=3 a$ has no real root, is the interval ( $\alpha, \beta$ ), and $X=|x \in Z ; \alpha < x < \beta|$, then $\sum\limits_{x \in X} x^2$ is equal to:

A. 2139
B. 2119
C. 2109
D. 2129

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& (a-5)^2-8(15-3 a)<0 \\
& a^2+14 a+25-120<0 \\
& a^2+14 a-95<0 \\
& (a+19)(a-5)<0 \\
& a \in(-19,5) \\
& \therefore-19< x<5 \\
& \therefore \sum_{x \in X} x^2=\left(1^2+2^2+\ldots .+4^2\right)+\left(1^2+2^2+\ldots+18^2\right) \\
& =\frac{4 \times 5 \times 9}{6}+\frac{18 \times 19 \times 37}{6} \\
& =30+2109 \\
& =2139
\end{aligned}$$

</details>

---

### Q26. (JEE MAIN 2025 · easy)

The number of solutions of the equation 

$ \left( \frac{9}{x} - \frac{9}{\sqrt{x}} + 2 \right) \left( \frac{2}{x} - \frac{7}{\sqrt{x}} + 3 \right) = 0 $ is :

A. 3
B. 2
C. 1
D. 4

**Answer:** D

<details><summary>Solution</summary>

Consider $\frac{1}{\sqrt{\mathrm{x}}}=\alpha \quad \mathrm{x}>0$

$$\begin{aligned}
& \left(9 \alpha^2-9 \alpha+2\right)\left(2 \alpha^2-7 \alpha+3\right)=0 \\
& (3 \alpha-2)(3 \alpha-1)(\alpha-3)(2 \alpha-1)=0 \\
& \alpha=\frac{1}{3}, \frac{1}{2}, \frac{2}{3}, 3 \\
& x=9,4, \frac{9}{4}, \frac{1}{9}
\end{aligned}$$

So, no. of solutions $=4$

</details>

---

### Q27. (JEE MAIN 2025 · medium)

Let $f: \mathbf{R}-\{0\} \rightarrow(-\infty, 1)$ be a polynomial of degree 2 , satisfying $f(x) f\left(\frac{1}{x}\right)=f(x)+f\left(\frac{1}{x}\right)$. If $f(\mathrm{~K})=-2 \mathrm{~K}$, then the sum of squares of all possible values of K is :

A. 9
B. 1
C. 6
D. 7

**Answer:** C

<details><summary>Solution</summary>

as $f(x)$ is a polynomial of degree two let it be

$$f(x)=a x^2+b x+c \quad(a \neq 0)$$

on satisfying given conditions we get

$$C=1 \& a= \pm 1$$

hence $f(x)=1 \pm x^2$

also range $\in(-\infty, 1]$ hence

$$\begin{gathered}
f(x)=1-x^2 \\
\text { now } f(k)=-2 k
\end{gathered}$$

$$1-\mathrm{k}^2=-2 \mathrm{k} \rightarrow \mathrm{k}^2-2 \mathrm{k}-1=0$$

let roots of this equation be $\alpha \& \beta$ then $\alpha^2+\beta^2=(\alpha+\beta)^2-2 \alpha \beta$

$$=4-2(-1)=6$$

</details>

---

### Q28. (JEE MAIN 2025 · medium)

The sum, of the squares of all the roots of the equation $x^2+|2 x-3|-4=0$, is

A. $6(2-\sqrt{2})$
B. $3(3-\sqrt{2})$
C. $3(2-\sqrt{2})$
D. $6(3-\sqrt{2})$

**Answer:** A

<details><summary>Solution</summary>

To find the sum of the squares of all the roots of the equation $ x^2 + |2x - 3| - 4 = 0 $:

Case I: $ x \geq \frac{3}{2} $

For $ x \geq \frac{3}{2} $, the expression $ |2x - 3| $ becomes $ 2x - 3 $. Thus, the equation becomes:

$ x^2 + 2x - 3 - 4 = 0 $

Simplifying gives:

$ x^2 + 2x - 7 = 0 $

Solving this quadratic equation, we find:

$ x = 2\sqrt{2} - 1 $

Case II: $ x For $ x $ x^2 + 3 - 2x - 4 = 0 $

Simplifying gives:

$ x^2 - 2x - 1 = 0 $

Solving this quadratic equation, we obtain:

$ x = 1 - \sqrt{2} $

Sum of the Squares of the Roots

The sum of the squares of the roots is:

$ (2\sqrt{2} - 1)^2 + (1 - \sqrt{2})^2 $

Calculating each term:

$(2\sqrt{2} - 1)^2 = (2\sqrt{2})^2 - 2 \cdot 2\sqrt{2} \cdot 1 + 1^2 = 8 - 4\sqrt{2} + 1 = 9 - 4\sqrt{2}$

$(1 - \sqrt{2})^2 = 1^2 - 2 \cdot 1 \cdot \sqrt{2} + (\sqrt{2})^2 = 1 - 2\sqrt{2} + 2 = 3 - 2\sqrt{2}$

Adding these results:

$ (9 - 4\sqrt{2}) + (3 - 2\sqrt{2}) = 12 - 6\sqrt{2} $

This simplifies to $ 6(2 - \sqrt{2}) $.

Thus, the sum of the squares of the roots is $ 6(2 - \sqrt{2}) $.

</details>

---

### Q29. (JEE MAIN 2025 · medium)

The number of real solution(s) of the equation $x^2+3 x+2=\min \{|x-3|,|x+2|\}$ is :

A. 2
B. 3
C. 1
D. 0

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7c31fk0/48b101ac-1435-419d-8276-5cdf0622671e/3641c000-eed8-11ef-81d9-610d814056f7/file-jaoe38c1m7c31fk1.png)

Only 2 solutions.

</details>

---

### Q30. (JEE MAIN 2025 · medium)

The product of all the rational roots of the equation $\left(x^2-9 x+11\right)^2-(x-4)(x-5)=3$, is equal to

A. 7
B. 21
C. 28
D. 14

**Answer:** D

<details><summary>Solution</summary>

To solve the given equation, start by rewriting the expression:

$ (x^2 - 9x + 11)^2 - (x - 4)(x - 5) = 3 $

First, simplify the second part of the expression:

$ (x - 4)(x - 5) = x^2 - 9x + 20 $

Now the equation becomes:

$ (x^2 - 9x + 11)^2 - (x^2 - 9x + 20) = 3 $

Introduce a substitution for simplification:

$ \text{Let } t = x^2 - 9x  $

Thus, the equation transforms to:

$ t^2 + 22t + 121 - t - 20 - 3 = 0 $

Simplify further:

$ t^2 + 21t + 98 = 0 $

Factor the quadratic:

$ (t + 14)(t + 7) = 0 $

This gives:

$ t = -7 \quad \text{or} \quad t = -14 $

Address each case where $ t = x^2 - 9x $:

$ x^2 - 9x = -7 $

$    x^2 - 9x + 7 = 0    $

Solving this quadratic equation, we find the roots:

$    x = \frac{9 \pm \sqrt{81 - 4 \times 7}}{2} = \frac{9 \pm \sqrt{53}}{2}    $

$ x^2 - 9x = -14 $

$    x^2 - 9x + 14 = 0    $

Solving this quadratic equation:

$    x = \frac{9 \pm \sqrt{81 - 4 \times 14}}{2} = \frac{9 \pm \sqrt{25}}{2}    $

$    x = \frac{9 \pm 5}{2} = 7 \quad \text{or} \quad x = 2    $

The rational roots from the second equation are 7 and 2. Thus, the product of all the rational roots is:

$ 7 \times 2 = 14 $

</details>

---

### Q31. (JEE MAIN 2025 · medium)

Let $\alpha_\theta$ and $\beta_\theta$ be the distinct roots of $2 x^2+(\cos \theta) x-1=0, \theta \in(0,2 \pi)$. If m and M are the minimum and the maximum values of $\alpha_\theta^4+\beta_\theta^4$, then $16(M+m)$ equals :

A. 27
B. 17
C. 25
D. 24

**Answer:** C

<details><summary>Solution</summary>

To find the sum of the fourth powers of the roots $\alpha_\theta$ and $\beta_\theta$ of the quadratic equation $2x^2 + (\cos \theta)x - 1 = 0$, we start analyzing the expression $\alpha_\theta^4 + \beta_\theta^4$.

The equation can be rewritten with its roots using:

$    \alpha + \beta = -\frac{\cos \theta}{2}, \quad \alpha \beta = -\frac{1}{2}    $

We need to calculate $\alpha^2 + \beta^2$ and $\alpha^2 \beta^2$:

$    \alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = \left(-\frac{\cos \theta}{2}\right)^2 - 2\left(-\frac{1}{2}\right) = \frac{\cos^2 \theta}{4} + 1    $

$    \alpha^2 \beta^2 = (\alpha \beta)^2 = \left(-\frac{1}{2}\right)^2 = \frac{1}{4}    $

Substitute these into:

$    \alpha^4 + \beta^4 = (\alpha^2 + \beta^2)^2 - 2\alpha^2 \beta^2 = \left(\frac{\cos^2 \theta}{4} + 1\right)^2 - \frac{1}{2}    $

Maximize and minimize $\left(\frac{\cos^2 \theta}{4} + 1\right)^2$:

Zero of $\cos\theta$ leads to:

$      \left(\frac{0^2}{4} + 1\right)^2 = 1      $

Max value $\cos^2 \theta = 1$:

$      \left(\frac{1}{4} + 1\right)^2 = \left(\frac{5}{4}\right)^2 = \frac{25}{16}      $

Substitute back:

$      \text{Max: } \frac{25}{16} - \frac{1}{2} = \frac{25}{16} - \frac{8}{16} = \frac{17}{16}      $

$      \text{Min: } 1 - \frac{1}{2} = \frac{1}{2}      $

Finally, compute $16(M + m)$:

$    16\left(\frac{17}{16} + \frac{1}{2}\right) = 16\left(\frac{17}{16} + \frac{8}{16}\right) = 16 \times \frac{25}{16} = 25    $

</details>

---

### Q32. (JEE MAIN 2025 · medium)

If the set of all $\mathrm{a} \in \mathbf{R}-\{1\}$, for which the roots of the equation $(1-\mathrm{a}) x^2+2(\mathrm{a}-3) x+9=0$ are positive is $(-\infty,-\alpha] \cup[\beta, \gamma)$, then $2 \alpha+\beta+\gamma$ is equal to $\qquad$ .


**Answer:** 7

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=(1-a) x^2+2(a-3) x+9, f(0)=9>0 \\
& D \geq 0 \Rightarrow 4(a-3)^2 \geq 4(1-a) \cdot 9
\end{aligned}$$

$\Rightarrow a \in(-\infty,-3] \cup[0, \infty)\quad\text{..... (i)}$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mafdv48j/295610a6-cf92-4eb7-be8d-1da5b5cddcc7/8b2a0830-2c0d-11f0-bf88-ff84dceebac9/file-jaoe38c1mafdv48k.png)

$$\begin{aligned}
& x_1+x_2=\frac{-2(a-3)}{1-a}, x_1 x_2=\frac{9}{1-a} \\
& x_1+x_2>0 \Rightarrow \frac{a-3}{a-1}>0 \Rightarrow a \in(-\infty, 1) \cup(3, \infty) \ldots \text { (ii) }
\end{aligned}$$

$x_1 x_2>0 \Rightarrow 1-a>0 \Rightarrow a \in(-\infty, 1) \ldots($ iii $)$

$$\begin{aligned}
&\Rightarrow \text { Interaction of (i), (ii) and (iii) }\\
&\begin{aligned}
& a \in(-\infty,-3] \cup[0,1) \\
\Rightarrow \quad & \alpha=3, \beta=0, \gamma=1 \Rightarrow 2 \alpha+\beta+\gamma=7
\end{aligned}
\end{aligned}$$

</details>

---

### Q33. (JEE MAIN 2025 · medium)

If the equation $\mathrm{a}(\mathrm{b}-\mathrm{c}) \mathrm{x}^2+\mathrm{b}(\mathrm{c}-\mathrm{a}) \mathrm{x}+\mathrm{c}(\mathrm{a}-\mathrm{b})=0$ has equal roots, where $\mathrm{a}+\mathrm{c}=15$ and $\mathrm{b}=\frac{36}{5}$, then $a^2+c^2$ is equal to _________


**Answer:** 117

<details><summary>Solution</summary>

To solve the given problem, we start with the quadratic equation:

$ a(b-c) x^2 + b(c-a) x + c(a-b) = 0 $

Given that the roots are equal (let’s assume both roots are 1), we know the sum of the roots, $\alpha + \beta$, is twice the value of one root, which leads us to:

$ \alpha + \beta = 2 $

Using the formula for the sum of roots for a quadratic equation, $\alpha + \beta = -\frac{b(c-a)}{a(b-c)}$, we set this equal to 2:

$ -\frac{b(c-a)}{a(b-c)} = 2 $

Solving for this:

$ -bc + ab = 2ab - 2ac \\ 2ac = ab + bc \\ 2ac = b(a + c) $

Given that $a + c = 15$ and $b = \frac{36}{5}$, substitute these into the equation:

$ 2ac = 15b \\ 2ac = 15 \times \frac{36}{5} = 108 \\ ac = 54 $

Now, using the equation $a + c = 15$ and $ac = 54$, find $a^2 + c^2$:

$ a^2 + c^2 = (a + c)^2 - 2ac = 15^2 - 2 \times 54 \\ a^2 + c^2 = 225 - 108 = 117 $

Therefore, $a^2 + c^2$ is equal to 117.

</details>

---

### Q34. (JEE ADVANCED 2025 · hard)

Let $\mathbb{R}$ denote the set of all real numbers. Let $a_i, b_i \in \mathbb{R}$ for $i \in \{1, 2, 3\}$.

Define the functions $f: \mathbb{R} \to \mathbb{R}$, $g: \mathbb{R} \to \mathbb{R}$, and $h: \mathbb{R} \to \mathbb{R}$ by

$f(x) = a_1 + 10x + a_2 x^2 + a_3 x^3 + x^4$

$g(x) = b_1 + 3x + b_2 x^2 + b_3 x^3 + x^4$

$h(x) = f(x + 1) - g(x + 2)$

If $f(x) \neq g(x)$ for every $x \in \mathbb{R}$, then the coefficient of $x^3$ in $h(x)$ is

A. 8
B. 2
C. -4
D. -6

**Answer:** C

<details><summary>Solution</summary>

To solve for the coefficient of $ x^3 $ in the function $ h(x) = f(x + 1) - g(x + 2) $, we start by expanding both $ f(x + 1) $ and $ g(x + 2) $.

First, expand $ f(x + 1) $:

$ f(x+1) = a_1 + 10(x+1) + a_2 (x+1)^2 + a_3 (x+1)^3 + (x+1)^4 $

From this expansion, the coefficient of $ x^3 $ in $ f(x+1) $ is $ a_3 + 4 $.

Next, expand $ g(x + 2) $:

$ g(x+2) = b_1 + 3(x+2) + b_2 (x+2)^2 + b_3 (x+2)^3 + (x+2)^4 $

Here, the coefficient of $ x^3 $ in $ g(x+2) $ is $ b_3 + 8 $.

Now, calculate the coefficient of $ x^3 $ in $ h(x) = f(x+1) - g(x+2) $:

$ \text{Coefficient of } x^3 \text{ in } h(x) = (a_3 + 4) - (b_3 + 8) = a_3 - b_3 - 4 $

Given that $ f(x) \neq g(x) $ for every $ x \in \mathbb{R} $, it follows that $ f(x) - g(x) \neq 0 $ for any $ x $. This means the equation:

$ (a_1 - b_1) + 7x + (a_2 - b_2)x^2 + (a_3 - b_3)x^3 = 0 $

cannot have any real roots. For this polynomial to have no real roots, the degree of the polynomial must be less than or equal to zero, implying that the coefficients of the highest degree terms must equate to zero. Thus, $ a_3 - b_3 = 0 $.

Substituting $ a_3 - b_3 = 0 $ into our earlier expression for the coefficient of $ x^3 $ in $ h(x) $ gives:

$ a_3 - b_3 - 4 = -4 $

Thus, the coefficient of $ x^3 $ in $ h(x) $ is $-4$.

</details>

---

### Q35. (JEE MAIN 2024 · medium)

Let $$\alpha, \beta ; \alpha>\beta$$, be the roots of the equation $$x^2-\sqrt{2} x-\sqrt{3}=0$$. Let $$\mathrm{P}_n=\alpha^n-\beta^n, n \in \mathrm{N}$$. Then $$(11 \sqrt{3}-10 \sqrt{2}) \mathrm{P}_{10}+(11 \sqrt{2}+10) \mathrm{P}_{11}-11 \mathrm{P}_{12}$$ is equal to

A. $$10 \sqrt{3} \mathrm{P}_9$$
B. $$11 \sqrt{3} \mathrm{P}_9$$
C. $$11 \sqrt{2} \mathrm{P}_9$$
D. $$10 \sqrt{2} \mathrm{P}_9$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& x^2-\sqrt{2} x-\sqrt{3}=0 \\
& P_n=\alpha^n-\beta^n
\end{aligned}$$

$$\alpha$$ and $$\beta$$ are the roots of the equation

Using Newton's theorem

$$\begin{aligned}
& P_{n+2}-\sqrt{2} P_{n+1}-\sqrt{3} P_n=0 \\
& \text { Put } n=10 \\
& P_{12}-\sqrt{2} P_{11}-\sqrt{3} P_{10}=0
\end{aligned}$$

$$P_{12}=\sqrt{2} P_{11}+\sqrt{3} P_{10}$$

Put $$n=9$$

$$\begin{aligned}
& P_{11}-\sqrt{2} P_{10}-\sqrt{3} P_9=0 \\
& P_{11}=\sqrt{2} P_{10}+\sqrt{3} P_9 \\
& (11 \sqrt{3}-10 \sqrt{2}) P_{10}+(11 \sqrt{2}+10) P_{11}-11 P_{12}
\end{aligned}$$

Put the value of $$P_{12}$$ & $$P_{12}$$ in above equation.

$$\begin{aligned}
= & (11 \sqrt{3}-10 \sqrt{2}) P_{10}+(11 \sqrt{2}+10)\left(\sqrt{2} P_{10}+\sqrt{3} P_9\right)-11\left(\sqrt{2} P_{11}+\sqrt{3} P_{10}\right) \\
= & 11 \sqrt{3} P_{10}-10 \sqrt{2} P_{10}+22 P_{10}+10 \sqrt{2} P_{10}+11 \sqrt{6} P_9+10 \sqrt{3} P_9-11 \sqrt{2} P_{11}-11 \sqrt{3} P_{10} \\
= & 22 P_{10}+11 \sqrt{6} P_9+10 \sqrt{3} P_9-11 \sqrt{2}\left(\sqrt{2} P_{10}+\sqrt{3} P_9\right) \\
= & 22 P_{10}+11 \sqrt{6} P_9+10 \sqrt{3} P_9-22 P_{10}-11 \sqrt{6} P_9 \\
= & 10 \sqrt{3} P_9
\end{aligned}$$

</details>

---

### Q36. (JEE MAIN 2024 · medium)

Let $$\alpha, \beta$$ be the roots of the equation $$x^2+2 \sqrt{2} x-1=0$$. The quadratic equation, whose roots are $$\alpha^4+\beta^4$$ and $$\frac{1}{10}(\alpha^6+\beta^6)$$, is:

A. $$x^2-180 x+9506=0$$
B. $$x^2-195 x+9506=0$$
C. $$x^2-190 x+9466=0$$
D. $$x^2-195 x+9466=0$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& x^2+2 \sqrt{2 x}-1=0 \\
& \alpha+\beta=-2 \sqrt{2} \text { and } \alpha \beta=-1 \\
& \alpha^2+\beta^2=(\alpha+\beta)^2-2 \alpha \beta \\
& =8+2=10 \\
& \alpha^4+\beta^4=\left(\alpha^2+\beta^2\right)^2-2(\alpha \beta)^2 \\
& =100-2=98 \\
& \alpha^6+\beta^6=\left(\alpha^2+\beta^2\right)^3-3 \alpha^2 \beta^2\left(\alpha^2+\beta^2\right) \\
& =1000-3(10) \\
& =970 \\
& \therefore \quad \frac{1}{10}\left(\alpha^6+\beta^6\right)=97
\end{aligned}$$

Equation whose roots are $$\alpha^4+\beta^4$$ and $$\frac{1}{10}\left(\alpha^6+\beta^6\right)$$ is

$$\begin{aligned}
& x^2-(98+97) x+98 \times 97=0 \\
& x^2-195 x+9506=0
\end{aligned}$$

</details>

---

### Q37. (JEE MAIN 2024 · medium)

The sum of all the solutions of the equation $$(8)^{2 x}-16 \cdot(8)^x+48=0$$ is :

A. $$1+\log _8(6)$$
B. $$1+\log _6(8)$$
C. $$\log _8(6)$$
D. $$\log _8(4)$$

**Answer:** A

<details><summary>Solution</summary>

First, let's start by substituting $$y = (8)^x$$ in the given equation. By substituting, the equation $$8^{2x} - 16 \cdot 8^x + 48 = 0$$ will be transformed into

$$ y^2 - 16y + 48 = 0 $$

Now, we have a quadratic equation in $$y$$. To find the roots of this quadratic equation, we can use the quadratic formula:

$$ y = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} $$

In this case, $$a = 1$$, $$b = -16$$, and $$c = 48$$. Substituting these values into the formula, we get:

$$ y = \frac{16 \pm \sqrt{256 - 192}}{2} $$

$$ y = \frac{16 \pm \sqrt{64}}{2} $$

$$ y = \frac{16 \pm 8}{2} $$

Solving for the two possible values of $$y$$, we have:

$$ y = \frac{16 + 8}{2} = 12 $$

$$ y = \frac{16 - 8}{2} = 4 $$

Now, recall that we substituted $$y = (8)^x$$. So, we need to solve for $$x$$ when $$y = 12$$ and $$y = 4$$:

$$ 8^x = 12 $$

$$ x = \log_8(12) $$

$$ 8^x = 4 $$

$$ x = \log_8(4) $$

Therefore, the solutions for $$x$$ are $$\log_8(12)$$ and $$\log_8(4)$$. The sum of these solutions is:

$$ \log_8(12) + \log_8(4) $$

Using the logarithmic property that $$\log_b(m) + \log_b(n) = \log_b(m \cdot n)$$, we get:

$$ \log_8(12) + \log_8(4) = \log_8(12 \cdot 4) $$

$$ = \log_8(48) $$

Now, we note that:

$$ 48 = 8 \cdot 6 $$

Thus,

$$ \log_8(48) = \log_8(8 \cdot 6) = \log_8(8) + \log_8(6) = 1 + \log_8(6) $$

Therefore, the sum of all the solutions of the equation is:

Option A $$1 + \log_8(6)$$.

</details>

---

### Q38. (JEE MAIN 2024 · medium)

Let $$\alpha, \beta$$ be the distinct roots of the equation $$x^2-\left(t^2-5 t+6\right) x+1=0, t \in \mathbb{R}$$ and $$a_n=\alpha^n+\beta^n$$. Then the minimum value of $$\frac{a_{2023}+a_{2025}}{a_{2024}}$$ is

A. $$-1 / 2$$
B. $$-1 / 4$$
C. $$1 / 4$$
D. $$1 / 2$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& x^2-\left(t^2-5 t+6\right) x+1=0 \\
& \therefore a_{2025}-\left(t^2-5 t+6\right) a_{2024}+a_{2023}=0 \\
& \Rightarrow \frac{a_{2025}+a_{2023}}{a_{2024}}=t^2-5 t+6 \\
& =\left(t+\frac{5}{2}\right)^2+\left(\frac{-1}{4}\right) \\
& \text { Minimum value }=\frac{-1}{4}
\end{aligned}$$

</details>

---

### Q39. (JEE MAIN 2024 · medium)

If 2 and 6 are the roots of the equation $$a x^2+b x+1=0$$, then the quadratic equation, whose roots are $$\frac{1}{2 a+b}$$ and $$\frac{1}{6 a+b}$$, is :

A. $$x^2+8 x+12=0$$
B. $$2 x^2+11 x+12=0$$
C. $$4 x^2+14 x+12=0$$
D. $$x^2+10 x+16=0$$

**Answer:** A

<details><summary>Solution</summary>

Given that the roots of the quadratic equation are $2$ and $6$, we can use Vieta's formulas which relate the coefficients of the polynomial to sums and products of its roots.

The given quadratic equation is:

$$a x^2 + b x + 1 = 0$$

By Vieta's formulas, the sum of the roots is:

$$2 + 6 = -\frac{b}{a}$$

So:

$$8 = -\frac{b}{a} \Rightarrow b = -8a$$

And the product of the roots is:

$$2 \times 6 = \frac{1}{a} \Rightarrow 12 = \frac{1}{a} \Rightarrow a = \frac{1}{12}$$

Therefore, $b = -8a = -8 \left( \frac{1}{12} \right) = -\frac{2}{3}$.

Given the roots of the new quadratic equation are:

$$\frac{1}{2a+b}$$ and $$\frac{1}{6a+b}$$

We know $a = \frac{1}{12}$ and $b = -\frac{2}{3}$, so:

$$2a + b = 2 \left(\frac{1}{12}\right) - \frac{2}{3} = \frac{1}{6} - \frac{2}{3} = \frac{1 - 4}{6} = -\frac{3}{6} = -\frac{1}{2}$$

and:

$$6a + b = 6 \left(\frac{1}{12}\right) - \frac{2}{3} = \frac{1}{2} - \frac{2}{3} = \frac{3 - 4}{6} = -\frac{1}{6}$$

Thus, the roots of the new quadratic equation are:

$$\frac{1}{-\frac{1}{2}} = -2$$

and:

$$\frac{1}{-\frac{1}{6}} = -6$$

The new quadratic equation with roots $-2$ and $-6$ can be formulated as:

$$x^2 - (\text{sum of roots}) x + (\text{product of roots}) = 0$$

The sum of the roots is:

$$-2 + (-6) = -8$$

The product of the roots is:

$$(-2) \times (-6) = 12$$

Thus, the quadratic equation becomes:

$$x^2 - (-8)x + 12 = x^2 + 8x + 12 = 0$$

Hence, the correct option is:

Option A

$$x^2 + 8 x + 12 = 0$$

</details>

---

### Q40. (JEE MAIN 2024 · medium)

Let $\alpha$ and $\beta$ be the roots of the equation $p x^2+q x-r=0$, where $p \neq 0$. If $p, q$ and $r$ be the consecutive terms of a non constant G.P. and $\frac{1}{\alpha}+\frac{1}{\beta}=\frac{3}{4}$, then the value of $(\alpha-\beta)^2$ is :

A. 8
B. 9
C. $\frac{20}{3}$
D. $\frac{80}{9}$

**Answer:** D

<details><summary>Solution</summary>

Given : $p x^2+q x-r=0$

Let $p=\frac{a}{r_1}, q=a, r=a r_1$

$\begin{aligned} & \text { and } \frac{1}{\alpha}+\frac{1}{\beta}=\frac{3}{4} \\\\ & \Rightarrow \frac{\alpha+\beta}{\alpha \beta}=\frac{3}{4} \\\\ & \Rightarrow \frac{-\frac{q}{p}}{-\frac{r}{p}}=\frac{3}{4} \\\\ & \Rightarrow \frac{q}{r}=\frac{3}{4} \\\\ & \Rightarrow \frac{1}{r_1}=\frac{3}{4} \\\\ & \Rightarrow r_1=\frac{4}{3}\end{aligned}$

$\begin{aligned}(\alpha-\beta)^2 & =(\alpha+\beta)^2-4 \alpha \beta \\\\ & =\left(\frac{-q}{p}\right)^2-4\left(\frac{-r}{p}\right) \\\\ & =\frac{q^2}{p^2}+\frac{4 r}{p} \\\\ & =r_1^2+4 r_1^2=5 r_1^2 \\\\ & =5\left(\frac{4}{3}\right)^2=\frac{80}{9}\end{aligned}$

</details>

---

### Q41. (JEE MAIN 2024 · medium)

Let $\mathbf{S}=\left\{x \in \mathbf{R}:(\sqrt{3}+\sqrt{2})^x+(\sqrt{3}-\sqrt{2})^x=10\right\}$. Then the number of elements in $\mathrm{S}$ is :

A. 4
B. 0
C. 2
D. 1

**Answer:** C

<details><summary>Solution</summary>

Notice that $(\sqrt{3} + \sqrt{2})$ and $(\sqrt{3} - \sqrt{2})$ are reciprocals of each other because :

- $(\sqrt{3} + \sqrt{2})(\sqrt{3} - \sqrt{2}) = 3 - 2 = 1$

**Using the Reciprocal Property :**

- This means $(\sqrt{3} - \sqrt{2})^x = \frac{1}{(\sqrt{3} + \sqrt{2})^x} $

**Let**  $a = (\sqrt{3} + \sqrt{2})^x $. The equation given in the problem becomes :

-  $a + \frac{1}{a} = 10$

**Simplifying**

Multiplying both sides by *a*, we get a quadratic equation :

-  $a^2 + 1 = 10a$

-  $a^2 - 10a + 1 = 0$

**Solving the Quadratic**

Using the quadratic formula, we find :

-  $a = \frac{10 \pm \sqrt{96}}{2} = 5 \pm 2\sqrt{6}$

**Possible values of x**

Since $a = (\sqrt{3} + \sqrt{2})^x $, we have two cases :

- $(\sqrt{3} + \sqrt{2})^x =  5 + 2\sqrt{6}$ = $(\sqrt{3} + \sqrt{2})^2$. There is one real solution for x in this case which is x = 2.

- $(\sqrt{3} + \sqrt{2})^x =  5 - 2\sqrt{6}$ = $(\sqrt{3} - \sqrt{2})^2= \frac{1}{(\sqrt{3} + \sqrt{2})^2} $ = $(\sqrt{3} + \sqrt{2})^{-2}$. There is one real solution for x in this case which is x = - 2.

**Conclusion**

There are **two** real solutions for *x*. Therefore, the number of elements in the set S is **2**. This corresponds with option **(C)**.

</details>

---

### Q42. (JEE MAIN 2024 · medium)

Let $$\mathrm{S}$$ be the set of positive integral values of $$a$$ for which $$\frac{a x^2+2(a+1) x+9 a+4}{x^2-8 x+32} < 0, \forall x \in \mathbb{R}$$. Then, the number of elements in $$\mathrm{S}$$ is :

A. 0
B. $$\infty$$
C. 3
D. 1

**Answer:** A

<details><summary>Solution</summary>

$x^2-8 x+32>0 \forall x \in R$ as discriminant of this quadratic is $64-4 \times 32<0$

$$
\Rightarrow a x^2+2(a+1) x+9 a+4<0 \forall x \in R
$$

$\Rightarrow$ Only possible when $a<0$ and $D<0$

$\Rightarrow$ Since $S$ is set of positive
values of $a \Rightarrow S$ is a null set

$$
\Rightarrow n(S)=0
$$

</details>

---

### Q43. (JEE MAIN 2024 · medium)

If $$\alpha, \beta$$ are the roots of the equation, $$x^2-x-1=0$$ and $$S_n=2023 \alpha^n+2024 \beta^n$$, then :

A. $$2 S_{12}=S_{11}+S_{10}$$
B. $$S_{12}=S_{11}+S_{10}$$
C. $$S_{11}=S_{10}+S_{12}$$
D. $$2 S_{11}=S_{12}+S_{10}$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& x^2-x-1=0 \\
& S_n=2023 \alpha^n+2024 \beta^n \\
& S_{n-1}+S_{n-2}=2023 \alpha^{n-1}+2024 \beta^{n-1}+2023 \alpha^{n-2}+2024 \beta^{n-2} \\
& =2023 \alpha^{n-2}[1+\alpha]+2024 \beta^{n-2}[1+\beta] \\
& =2023 \alpha^{n-2}\left[\alpha^2\right]+2024 \beta^{n-2}\left[\beta^2\right] \\
& =2023 \alpha^n+2024 \beta^n \\
& S_{n-1}+S_{n-2}=S_n \\
& P_{u t} n=12 \\
& S_{11}+S_{10}=S_{12}
\end{aligned}$$

</details>

---

### Q44. (JEE MAIN 2024 · medium)

The number of distinct real roots of the equation $$|x+1||x+3|-4|x+2|+5=0$$, is _______


**Answer:** 2

<details><summary>Solution</summary>

Let's analyze the equation $ |x+1||x+3|-4|x+2|+5=0 $ based on different intervals of $ x $.

![](https://app-content.cdn.examgoal.net/image/1lw4nlbkg/60bbafa8-f162-4063-8d33-6f852bb91330/ef943d00-10fb-11ef-aaa0-17ca36a32505/file-1lw4nlbkh.png)

(I) If $ x < -3 $ :

$ \begin{aligned} & |x+1| = -(x+1), \\ & |x+3| = -(x+3), \\ & |x+2| = -(x+2), \\ & -(x+1)*(-(x+3)) - 4(-(x+2)) + 5 = 0 \\ & x^2 + 4x + 3 + 4x + 8 + 5 = 0 \\ & x^2 + 8x + 16 = 0 \\ & \Rightarrow x = -4 \quad (\text{one solution}) \end{aligned} $

(II) If $ -3 \leq x < -2 $ :

$ \begin{aligned} & |x+1| = -(x+1), \\ & |x+3| = -(x+3), \\ & |x+2| = -(x+2), \\ & -(x+1)*(-(x+3)) - 4(-(x+2)) + 5 = 0 \\ & x^2 - 10 = 0 \\ & \Rightarrow x = \pm \sqrt{10} \\ & \text{(Do not satisfy } -3 \leq x < -2) \end{aligned} $

(III) If $ -2 \leq x < -1 $ :

$ \begin{aligned} & |x+1|=-(x+1), \\ & |x+3|=x+3, \\ & |x+2|=-(x+2), \\ & -(x+1)(x+3)-4(-(x+2))+5=0 \\ & -x^2-4x-3-4x-8+5=0 \\ & -x^2-8x-6=0 \\ & \Rightarrow x^2+8x+6=0 \\ & x=\frac{-8 \pm 2\sqrt{10}}{2} = -4 \pm \sqrt{10} \end{aligned} $

(IV) If $ x \geq -1 $ :

$ \begin{aligned} & |x+1|=x+1, \\ & |x+3|=x+3, \\ & |x+2|=x+2, \\ & (x+1)(x+3)-4(x+2)+5=0 \\ & x^2+4x+3-4x-8+5=0 \\ & x^2=0 \\ & \Rightarrow x=0 \quad (\text{one solution}) \end{aligned} $

$\Rightarrow$ The number of distinct real roots are two : $ x = -4 $ and $ x = 0 $.

</details>

---

### Q45. (JEE MAIN 2024 · medium)

Let $$\alpha, \beta$$ be roots of $$x^2+\sqrt{2} x-8=0$$. If $$\mathrm{U}_{\mathrm{n}}=\alpha^{\mathrm{n}}+\beta^{\mathrm{n}}$$, then $$\frac{\mathrm{U}_{10}+\sqrt{2} \mathrm{U}_9}{2 \mathrm{U}_8}$$ is equal to ________.


**Answer:** 4

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lwapcytl/545aa1a6-edf5-4e15-9137-baf3d0f62d19/8d6a2390-144f-11ef-860c-d121cbcdd1fc/file-1lwapcytm.png)

$$\Rightarrow \alpha^2+\sqrt{2} \alpha=8$$

$$\begin{aligned}
\alpha+\beta=\sqrt{2}, \quad \alpha \beta=-8, & \Rightarrow \alpha+\sqrt{2}=\frac{8}{\alpha} \\
& \Rightarrow \beta+\sqrt{2}=\frac{8}{\beta}
\end{aligned}$$

$$\begin{aligned}
& \frac{U_{10}+\sqrt{2} U_9}{2 U_8}=\frac{\alpha^{10}+\beta^{10}+\sqrt{2} \alpha^9+\sqrt{2} \beta^9}{2 \alpha^8+2 \beta^8} \\
& =\frac{\alpha^9(\alpha+\sqrt{2})+\beta^9(\beta+\sqrt{2})}{2\left(\alpha^8+\beta^8\right)} \\
& =\frac{\alpha^9 \cdot\left(\frac{8}{\alpha}\right)+\beta^9\left(\frac{8}{\beta}\right)}{2\left(\alpha^8+\beta^8\right)}=\frac{8}{2}=4
\end{aligned}$$

</details>

---

### Q46. (JEE MAIN 2024 · hard)

Let $$x_1, x_2, x_3, x_4$$ be the solution of the equation $$4 x^4+8 x^3-17 x^2-12 x+9=0$$ and $$\left(4+x_1^2\right)\left(4+x_2^2\right)\left(4+x_3^2\right)\left(4+x_4^2\right)=\frac{125}{16} m$$. Then the value of $$m$$ is _________.


**Answer:** 221

<details><summary>Solution</summary>

First, observe that for a degree-4 polynomial  

$$P(x)=4x^4+8x^3-17x^2-12x+9$$  

with roots $x_1,\dots,x_4$, we have  

$$\prod_{i=1}^4(x_i^2+4) =\prod_{i=1}^4\bigl[(x_i-2i)(x_i+2i)\bigr] =\frac{P(2i)\,P(-2i)}{4^2}\,. $$

Compute $P(2i)$:  

$      P(2i)      =4(2i)^4+8(2i)^3-17(2i)^2-12(2i)+9      =64-64i+68-24i+9      =141-88i.    $

By conjugation,  

$      P(-2i)=141+88i.    $

Hence  

$      \prod_{i=1}^4(x_i^2+4)      =\frac{(141-88i)(141+88i)}{16}      =\frac{141^2+88^2}{16}      =\frac{19881+7744}{16}      =\frac{27625}{16}.    $

We are told  

$      \prod_{i=1}^4(x_i^2+4)=\frac{125}{16}\,m      =\frac{27625}{16},    $  

so  

$      125\,m=27625      \quad\Longrightarrow\quad      m=221.    $

Answer: $ \displaystyle 221.$

</details>

---

### Q47. (JEE MAIN 2024 · medium)

The number of real solutions of the equation $$x|x+5|+2|x+7|-2=0$$ is __________.


**Answer:** 3

<details><summary>Solution</summary>

$$x|x+5|+2|x+7|-2=0$$

![](https://app-content.cdn.examgoal.net/image/1lwexk63n/0315e6c4-33b6-4400-9e04-b71afe90ed53/c1552330-16a2-11ef-afc3-d53e649859cd/file-1lwexk63o.png)

$$\begin{aligned}
& \text { (i) } d x \geq-5 \Rightarrow x(x+5)+2(x+7)-2=0 \\
& x^2+7 x+12=0 \Rightarrow x=-3,-4
\end{aligned}$$

$$\begin{aligned}
\text{(ii)} \quad & x \in(-7,-5) \\
& x(-x-5)+2(x+7)-2=0 \\
& -x^2-3 x+12=0 \\
& \Rightarrow x^2+3 x-12=0 \\
& \Rightarrow x=\frac{-3-\sqrt{57}}{2} \text { satisfy }
\end{aligned}$$

$$\begin{aligned}
\text{(iii)} \quad & x \leq-7 \\
& \Rightarrow x(-x-5)+2(-x-7)-2=0 \\
& -x^2-7 x-16=0 \Rightarrow x^2+7 x+16=0
\end{aligned}$$

No solution

</details>

---

### Q48. (JEE MAIN 2024 · hard)

The number of distinct real roots of the equation $$|x||x+2|-5|x+1|-1=0$$ is __________.


**Answer:** 3

<details><summary>Solution</summary>

$$|x| \quad|x+2|-5|x+1|-1=0$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lwgkotns/48dc3e18-87b2-4fd8-a3b9-f30ede35fcf3/fd635a80-1789-11ef-b185-b7bdfa18e39b/file-jaoe38c1lwgkotnt.png)

$$\begin{aligned}
& \text { (I) if } x<-2 \\
& x^2+2 x+5 x+5-1=0 \\
& x^2+7 x+4=0 \Rightarrow \text { one root satisfying } x<-2
\end{aligned}$$

$$\begin{aligned}
& \text { (II) if }-2 \leq x<-1 \\
& -x^2-2 x+5 x+5-1=0 \\
& x^2-3 x-4=0 \Rightarrow \text { not root satisfying }-2 \leq x<-1
\end{aligned}$$

$$\begin{aligned}
& \text { (III) if }-1 \leq x<0 \\
& -x^2-2 x-5 x-5-1=0 \\
& x^2+7 x+6=0 \\
& x=-1 \text { is only root satisfying }-1 \leq x<0
\end{aligned}$$

(IV) if $$x \geq 0$$

$$\begin{aligned}
& x^2+2 x-5 x-5-1=0 \\
& x^2-3 x-6=0
\end{aligned}$$

one root satisfying $$x \geq 0$$

$$\Rightarrow$$ The number of distinct real roots are three.

</details>

---

### Q49. (JEE MAIN 2024 · hard)

Let $$a, b, c$$ be the lengths of three sides of a triangle satistying the condition $$\left(a^2+b^2\right) x^2-2 b(a+c) x+\left(b^2+c^2\right)=0$$. If the set of all possible values of $$x$$ is the interval $$(\alpha, \beta)$$, then $$12\left(\alpha^2+\beta^2\right)$$ is equal to __________.


**Answer:** 36

<details><summary>Solution</summary>

$$\left(a^2+b^2\right) x^2-2 b(a+c) x+b^2+c^2=0$$

$$\begin{aligned}
& \Rightarrow a^2 x^2-2 a b x+b^2+b^2 x^2-2 b c x+c^2=0 \\
& \Rightarrow(a x-b)^2+(b x-c)^2=0 \\
& \Rightarrow a x-b=0, \quad b x-c=0 \\
& \Rightarrow a+b>c \quad b+c>a \quad c+a>b
\end{aligned}$$

$$\begin{array}{l|l|l}
a+a x>b x & a x+b x>a & a x^2+a>a x \\
a+a x>a x^2 & a x+a x^2>a & x^2-x+1>0 \\
x^2-x-10 & \text { always true }
\end{array}$$

$$\begin{aligned}
& \frac{1-\sqrt{5}}{2}\frac{-1+\sqrt{5}}{2}
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow \frac{\sqrt{5}-1}{2}< x<\frac{\sqrt{5}+1}{2} \\
& \Rightarrow \alpha=\frac{\sqrt{5}-1}{2}, \beta=\frac{\sqrt{5}+1}{2} \\
& 12\left(\alpha^2+\beta^2\right)=12\left(\frac{(\sqrt{5}-1)^2+(\sqrt{5}+1)^2}{4}\right)=36
\end{aligned}$$

</details>

---

### Q50. (JEE MAIN 2024 · medium)

The number of real solutions of the equation $$x\left(x^2+3|x|+5|x-1|+6|x-2|\right)=0$$ is _________.


**Answer:** 1

<details><summary>Solution</summary>

The given equation is $$x(x^2+3|x|+5|x-1|+6|x-2|)=0$$, which can be solved by analyzing it in parts. It can be broken down into: $$x=0$$ and $$x^2+3|x|+5|x-1|+6|x-2|=0$$. 

For $$x=0$$, it's clear that it is a solution to the equation since it makes the entire expression equal to zero.

**Case (I)**

$$
x 2 \\\\
& x^2+3 x+5(x-1)+6(x-2)=0 \\\\
& x^2+14 x-19=0
\end{aligned}
$$

All roots less than 2

$\Rightarrow$ no solution

Here $x=0$ is only solution.

</details>

---

### Q51. (JEE MAIN 2024 · hard)

Let $$\alpha, \beta \in \mathbf{N}$$ be roots of the equation $$x^2-70 x+\lambda=0$$, where $$\frac{\lambda}{2}, \frac{\lambda}{3} \notin \mathbf{N}$$. If $$\lambda$$ assumes the minimum possible value, then $$\frac{(\sqrt{\alpha-1}+\sqrt{\beta-1})(\lambda+35)}{|\alpha-\beta|}$$ is equal to :


**Answer:** 60

<details><summary>Solution</summary>

$$\begin{aligned}
& x^2-70 x+\lambda=0 \\
& \alpha+\beta=70 \\
& \alpha \beta=\lambda \\
& \therefore \alpha(70-\alpha)=\lambda
\end{aligned}$$

Since, 2 and 3 does not divide $$\lambda$$

$$\therefore \alpha=5, \beta=65, \lambda=325$$

By putting value of $$\alpha, \beta, \lambda$$ we get the required value $$60$$.

</details>

---

### Q52. (JEE MAIN 2024 · medium)

Let the set $$C=\left\{(x, y) \mid x^2-2^y=2023, x, y \in \mathbb{N}\right\}$$. Then $$\sum_\limits{(x, y) \in C}(x+y)$$ is equal to _________.


**Answer:** 46

<details><summary>Solution</summary>

First, let's consider the equation $$x^2 - 2^y = 2023$$ where $$x$$ and $$y$$ are natural numbers. Our goal is to find all the pairs $$(x, y)$$ that satisfy this equation and then sum the values of $$x+y$$ for each pair in set $$C$$.

Since $$2023$$ is an odd number, and $$x^2$$, the square of any natural number, is even when $$x$$ is even and odd when $$x$$ is odd, we can determine that for the left-hand side of the equation to be odd (thus equal to $$2023$$), $$x$$ must be odd since the right-hand side of the equation ($$2^y$$) is always even as it represents a power of two.

Also, $$2023$$ can be factored into prime factors to further analyze the possible solutions:

$$2023 = 7 \times 17 \times 17$$

Thus, allowing us to rewrite the equation as:

$$x^2 - 2^y = 7 \times 17^2$$

The next step is to check for potential values of $$x$$ that would fit the equation, keeping in mind that $$x$$ must be odd. We can try to express $$x^2$$ as $$7 \times 17^2$$ plus a power of $$2$$, recognizing that we are looking for the decomposition of the form:

$$x^2 = 7 \times 17^2 + 2^y$$

By examining the powers of $$2$$ and keeping in mind that they grow very quickly, we can reason that $$y$$ cannot be very large because $$x^2$$ must not exceed $$2023$$ by a large margin.

Let's start by trying the lowest values for $$y$$ since that would make $$2^y$$ small and $$x$$ has a better chance of being a natural number:

- For $$y=1$$:

$$x^2 = 2023 + 2^1 = 2023 + 2 = 2025$$

Surprisingly, we find a perfect square since $$45^2 = 2025$$. Therefore, $$(x, y) = (45, 1)$$ is one solution.

- For $$y=2$$ or higher:

$$2^y$$ becomes at least $$4$$ and increases exponentially, so $$x^2$$ must be at least $$2027$$ or higher in such cases. There's no natural number between $$45$$ and $$46$$, and $$46^2$$ far exceeds the target (2116), making it impossible for $$x^2$$ to be less than $$2116$$ for any larger $$y$$.

Hence, it appears there is only one possible solution: $$(x, y) = (45, 1)$$.

Therefore, the sum $$\sum_\limits{(x, y) \in C}(x+y)$$ for this set will consist of only this one pair:

$$\sum_\limits{(x, y) \in C}(x+y) = 45 + 1 = 46$$

So the answer is $$46$$.

</details>

---

### Q53. (JEE ADVANCED 2024 · medium)

Let $a=3 \sqrt{2}$ and $b=\frac{1}{5^{1 / 6} \sqrt{6}}$. If $x, y \in \mathbb{R}$ are such that

$$ \begin{aligned} & 3 x+2 y=\log _a(18)^{\frac{5}{4}} \quad \text { and } \\ & 2 x-y=\log _b(\sqrt{1080}), \end{aligned} $$

then $4 x+5 y$ is equal to __________.


**Answer:** 8

<details><summary>Solution</summary>

Given:

$ a = 3\sqrt{2} \Rightarrow a^2 = 18 $

**Simplification of $\log_a(18)^{\frac{5}{4}}$**

Since $a^2 = 18$, we have:

$ \log_a(18) = \log_a(a^2) = 2 $

Therefore:

$ \log_a(18)^{\frac{5}{4}} = \frac{5}{4} \log_a(18) = \frac{5}{4} \cdot 2 = \frac{5}{2} $

So the equation becomes:

$ 3x + 2y = \frac{5}{2} $

**Simplification of $\log_b(\sqrt{1080})$**

Given:

$ 1080 = 2^3 \cdot 3^3 \cdot 5 = 6^3 \cdot 5 $

$ b = \frac{1}{5^{1/6} \sqrt{6}} $

$ \Rightarrow \frac{1}{b} = 5^{1/6} \sqrt{6} $

$ \Rightarrow 1080^{1/6} = 5^{1/6} \cdot 6^{1/2} = \frac{1}{b} $

Taking the square root of both sides:

$ \sqrt{1080} = \frac{1}{b^3} $

Thus:

$ \log_b(\sqrt{1080}) = \log_b\left(\frac{1}{b^3}\right) = \log_b(b^{-3}) = -3 $

So the second equation becomes:

$ 2x - y = -3 $

**Solving the System of Equations**

Now we have:

$ 3x + 2y = \frac{5}{2} $

$ 2x - y = -3 $

Multiply the second equation by 2:

$ 4x - 2y = -6 $

Add this to the first equation:

$ 3x + 2y + 4x - 2y = \frac{5}{2} - 6 $

$ 7x = \frac{5}{2} - 6 $

$ 7x = \frac{5}{2} - \frac{12}{2} $

$ 7x = \frac{5 - 12}{2} $

$ 7x = -\frac{7}{2} $

$ x = -\frac{1}{2} $

Substitute $x$ back into $2x - y = -3$:

$ 2\left(-\frac{1}{2}\right) - y = -3 $

$ -1 - y = -3 $

$ -y = -2 $

$ y = 2 $

Finding $4x + 5y$

$ 4x + 5y = 4 \left(-\frac{1}{2}\right) + 5 \cdot 2 $

$ = -2 + 10 $

$ = 8 $

Thus, the value of $4x + 5y$ is $\boxed{8}$.

</details>

---

### Q54. (JEE MAIN 2023 · medium)

The number of real roots of the equation $x|x|-5|x+2|+6=0$, is :

A. 4
B. 3
C. 5
D. 6

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& x|x|-5|x+2|+6=0 \\\\
& \text { Case-I : } \\\\
& \text { When } x<-2 \text { then } \\\\
& -x^2+5(x+2)+6=0 \\\\
& \Rightarrow  x^2-5 x-16=0 \\\\
& \Rightarrow  x=\frac{5 \pm \sqrt{25+64}}{2} \\\\
& \therefore  x=\frac{5-\sqrt{89}}{2} \text { is accepted }
\end{aligned}
$$

**Case-II :**

$$
\begin{aligned}
& \text { When } -2 \leq x < 0 \text { then } \\\\
& -x^2-5(x+2)+6=0 \\\\
\Rightarrow & x^2+5 x+4=0 \\\\
\Rightarrow & (x+1)(x+4)=0 \\\\
& x=-1 \text { is accepted }
\end{aligned}
$$

**Case-III :**

$$
\begin{aligned}
& \text { When } x \geq 0 \text { then } \\\\
& x^2-5(x+2)+6=0 \\\\
\Rightarrow & x^2-5 x-4=0 \\\\
& x=\frac{5 \pm \sqrt{25+16}}{2} \\\\
& =\frac{5 \pm \sqrt{41}}{2} \\\\
& x=\frac{5 - \sqrt{41}}{2} \text { is accepted } \\\\
\therefore  & 3 \text { real roots are possible. }
\end{aligned}
$$

</details>

---

### Q55. (JEE MAIN 2023 · medium)

Let $$\alpha, \beta$$ be the roots of the equation $$x^{2}-\sqrt{2} x+2=0$$. Then $$\alpha^{14}+\beta^{14}$$ is equal to

A. $$-64$$
B. $$-64 \sqrt{2}$$
C. $$-128 \sqrt{2}$$
D. $$-128$$

**Answer:** D

<details><summary>Solution</summary>

- **Find the roots of the quadratic equation:**

The quadratic formula is $$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$. For the quadratic equation $$x^2 - \sqrt{2}x + 2 = 0$$, we have $$a = 1, b = -\sqrt{2}, c = 2$$. Plugging these into the quadratic formula gives:

$$x = \frac{\sqrt{2} \pm \sqrt{(-\sqrt{2})^2 - 4(1)(2)}}{2(1)} = \frac{\sqrt{2} \pm \sqrt{2 - 8}}{2} = \frac{\sqrt{2} \pm \sqrt{6}i}{2}.$$

So, we have two roots, $\alpha$ and $\beta$, which are:

$$\alpha = \frac{\sqrt{2} + \sqrt{6}i}{2},$$

$$\beta = \frac{\sqrt{2} - \sqrt{6}i}{2}.$$

- **Express the roots in exponential form:**

We can express complex numbers in the form $$re^{i\theta}$$. For $\alpha$ and $\beta$, we find the magnitude $$r = \sqrt{2}$$ and the arguments $$\theta = \frac{\pi}{3}, -\frac{\pi}{3}$$ respectively. So, we have:

$$\alpha = \sqrt{2}e^{i\frac{\pi}{3}},$$

$$\beta = \sqrt{2}e^{-i\frac{\pi}{3}}.$$

- **Calculate the 14th power of the roots:**

To find $$\alpha^{14}$$ and $$\beta^{14}$$, we use the property of exponents which says that $$(a^m)^n = a^{mn}$$. So, we have:

$$\alpha^{14} = (\sqrt{2}e^{i\frac{\pi}{3}})^{14} = 2^7e^{i\frac{14\pi}{3}} = 128e^{i\frac{2\pi}{3}},$$

$$\beta^{14} = (\sqrt{2}e^{-i\frac{\pi}{3}})^{14} = 2^7e^{-i\frac{14\pi}{3}} = 128e^{-i\frac{2\pi}{3}}.$$

- **Add the 14th powers of the roots:**

We want to find the real part of $$\alpha^{14} + \beta^{14}$$. To do this, we use the property that $$e^{ix} = \cos(x) + i\sin(x)$$. We have:

$$\alpha^{14} + \beta^{14} = 128e^{i\frac{2\pi}{3}} + 128e^{-i\frac{2\pi}{3}} = 128(2)\cos\left(\frac{2\pi}{3}\right) = -128.$$

</details>

---

### Q56. (JEE MAIN 2023 · hard)

The set of all $$a \in \mathbb{R}$$ for which the equation $$x|x-1|+|x+2|+a=0$$ has exactly one real root, is :

A. $$(-\infty, \infty)$$
B. $$(-6, \infty)$$
C. $$(-\infty,-3)$$
D. $$(-6,-3)$$

**Answer:** A

<details><summary>Solution</summary>

$$
x|x-1|+|x+2|+a=0
$$

Case I : If $x<-2$ then

$$
-x^2+x-x-2+a=0
$$

$$
a=x^2+2
$$

$y=x^2+2$ is decreasing $\forall x \in(-\infty,-2)$

Case II : If $-2 \leq x<1$ then

$$
\begin{aligned}
& -x^2+x+x+2+a=0 \\\\
& a=x^2-2 x-2
\end{aligned}
$$

$y=x^2-2 x-2$ is decreasing $\forall x \in[-2,1)$.

Case III: If $x \geq 1$ then

$$
\begin{aligned}
& x^2-x+x+2+a=0 \\\\
& a=-\left(x^2+2\right)
\end{aligned}
$$

$y=-\left(x^2+2\right)$ is decreasing $\forall x \in[1, \infty)$

$\therefore$ Exactly one real root $\forall x \in R$

</details>

---

### Q57. (JEE MAIN 2023 · medium)

Let $$\alpha, \beta$$ be the roots of the quadratic equation $$x^{2}+\sqrt{6} x+3=0$$. Then $$\frac{\alpha^{23}+\beta^{23}+\alpha^{14}+\beta^{14}}{\alpha^{15}+\beta^{15}+\alpha^{10}+\beta^{10}}$$ is equal to :

A. 72
B. 9
C. 729
D. 81

**Answer:** D

<details><summary>Solution</summary>

Given quadratic equation: $$x^{2}+\sqrt{6} x+3=0$$

We can find the roots using the quadratic formula: $$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

Here, $$a = 1$$, $$b = \sqrt{6}$$, and $$c = 3$$.

Substituting these values into the quadratic formula, we have:

$$x = \frac{-\sqrt{6} \pm \sqrt{(\sqrt{6})^2 - 4(1)(3)}}{2(1)}$$

Simplifying further :

$$x = \frac{-\sqrt{6} \pm \sqrt{6 - 12}}{2}$$

$$x = \frac{-\sqrt{6} \pm \sqrt{-6}}{2}$$

Since the discriminant is negative, the roots are complex numbers. We can express them using the imaginary unit $$i$$ :

$$x = \frac{-\sqrt{6} \pm \sqrt{6}i}{2}$$

$$ \Rightarrow $$ $$x = \frac{-1}{2}\sqrt{6} \pm \frac{1}{2}\sqrt{6}i$$

$$ \therefore $$ $$\alpha, \beta=\sqrt{3} \mathrm{e}^{ \pm \frac{3 \pi \mathrm{i}}{4}}$$.

The required expression can be rewritten in terms of the argument of the exponential form of the roots, which simplifies the calculation:

$$
\begin{aligned}
& =\frac{(\sqrt{3})^{23}\left(2 \cos \frac{69 \pi}{4}\right)+(\sqrt{3})^{14}\left(2 \cos \frac{42 \pi}{4}\right)}{(\sqrt{3})^{15}\left(2 \cos \frac{45 \pi}{4}\right)+(\sqrt{3})^{10}\left(2 \cos \frac{30 \pi}{4}\right)} \\\\
\end{aligned}
$$

Here, the exponential power of $$\sqrt{3}$$ in the numerator is larger by 8 compared to the denominator, so we can divide the numerator and denominator by $$(\sqrt{3})^{8} = 81$$ to simplify:

$$
\begin{aligned}
& =\frac{(\sqrt{3})^{15}\left(2 \cos \frac{69 \pi}{4}\right)+(\sqrt{3})^{6}\left(2 \cos \frac{42 \pi}{4}\right)}{(\sqrt{3})^{7}\left(2 \cos \frac{45 \pi}{4}\right)+(\sqrt{3})^{2}\left(2 \cos \frac{30 \pi}{4}\right)} \\\\
\end{aligned}
$$

Since the cosine function has a period of $$2\pi$$, we can reduce the arguments of the cosine function in the numerator and denominator. 

We have $$69\pi/4 = \pi/4 + 17\pi = \pi/4$$, 

$$42\pi/4 = 2\pi/4 + 10\pi = \pi/2$$, 

$$45\pi/4 = \pi/4 + 11\pi = \pi/4$$, and 

$$30\pi/4 = 2\pi/4 + 7\pi = \pi/2$$.

Therefore, the required expression simplifies to :

$$
\begin{aligned}
& =\frac{(\sqrt{3})^{15}\left(2 \cos \frac{\pi}{4}\right)+(\sqrt{3})^{6}\left(2 \cos \frac{\pi}{2}\right)}{(\sqrt{3})^{7}\left(2 \cos \frac{\pi}{4}\right)+(\sqrt{3})^{2}\left(2 \cos \frac{\pi}{2}\right)} \\\\
& =\frac{(\sqrt{3})^{15}\sqrt{2}+(\sqrt{3})^{6}\cdot 0}{(\sqrt{3})^{7}\sqrt{2}+(\sqrt{3})^{2}\cdot 0} \\\\
& =\frac{(\sqrt{3})^{15}\sqrt{2}}{(\sqrt{3})^{7}\sqrt{2}} \\\\
& = (\sqrt{3})^{15-7} \\\\
& = (\sqrt{3})^{8} \\\\
& = 81.
\end{aligned}
$$

</details>

---

### Q58. (JEE MAIN 2023 · medium)

Let $$\alpha, \beta, \gamma$$ be the three roots of the equation $$x^{3}+b x+c=0$$. If $$\beta \gamma=1=-\alpha$$, then $$b^{3}+2 c^{3}-3 \alpha^{3}-6 \beta^{3}-8 \gamma^{3}$$ is equal to :

A. 21
B. 19
C. $$\frac{169}{8}$$
D. $$\frac{155}{8}$$

**Answer:** B

<details><summary>Solution</summary>

Given cubic equation is :

$$
x^3+b x+c=0
$$

$\because \alpha, \beta, \gamma$ are the roots of above equation.

And $\beta \gamma=1=-\alpha$

$$
\begin{aligned}
& \text { So, product of roots }=-c \\\\
& \Rightarrow \alpha \beta \gamma=-c \\\\
& \Rightarrow(-1)(1)=-c \\\\
& \Rightarrow c=1
\end{aligned}
$$

Since, $\alpha=-1$ is the root. So,

$$
\begin{aligned}
& \Rightarrow-1-b+c=0 \\\\
& \Rightarrow c-b=1 \\\\
& \Rightarrow 1-b=1 \Rightarrow b=0
\end{aligned}
$$

The given equation becomes $x^3+1=0$

So, roots are $-1,-\omega,-\omega^2$

$$
\begin{aligned}
& \therefore b^3+2 c^3-3 \alpha^3-6 \beta^3-8 \gamma^3 \\\\
& =0+2-3(-1)^3-6(-\omega)^3-8\left(-\omega^2\right)^3 \\\\
& =2+3+6 \omega^3+8 \omega^6 \\\\
& =5+6+8=19
\end{aligned}
$$

**Concept :**

For a cubic equation, $a x^3+b x^2+c x+d=0$

Sum of roots $=\frac{-b}{a}$

Product of roots taken two at a time $=\frac{c}{a}$

Product of roots $=\frac{-d}{a}$

</details>

---

### Q59. (JEE MAIN 2023 · medium)

Let $$A = \{ x \in R:[x + 3] + [x + 4] \le 3\} ,$$

$$B = \left\{ {x \in R:{3^x}{{\left( {\sum\limits_{r = 1}^\infty  {{3 \over {{{10}^r}}}} } \right)}^{x - 3}} < {3^{ - 3x}}} \right\},$$ where [t] denotes greatest integer function. Then,

A. $$B \subset C,A \ne B$$
B. $$A \subset B,A \ne B$$
C. $$A = B$$
D. $$A \cap B = \phi $$

**Answer:** C

<details><summary>Solution</summary>

We have,

$$
\begin{aligned}
& A=\{x \in R:[x+3]+[x+4] \leq 3\} \\\\
& \text { Here, }[x+3]+[x+4] \leq 3 \\\\
& \Rightarrow [x]+3+[x]+4 \leq 3 \\\\
& (\because[x+n]=[x]+n, n \in I) \\\\
& \Rightarrow 2[x]+4 \leq 0 \Rightarrow[x] \leq-2 \\\\
& \Rightarrow  x \in(-\infty,-1) \\\\
& A \equiv(-\infty,-1) ...........(i)
\end{aligned}
$$

Also,

$$
B=\left\{x \in R: 3^x\left(\sum\limits_{r=1}^{\infty} \frac{3}{10^r}\right)^{x-3}3 \Rightarrow x<-1 \\\\
\Rightarrow & x \in(-\infty,-1) \\\\
\Rightarrow & B \equiv(-\infty,-1) ...........(ii)
\end{array}
$$

From equations (i) and (ii), we get

$$
A=B
$$

</details>

---

### Q60. (JEE MAIN 2023 · medium)

The sum of all the roots of the equation $$\left|x^{2}-8 x+15\right|-2 x+7=0$$ is :

A. $$11+\sqrt{3}$$
B. $$9+\sqrt{3}$$
C. $$9-\sqrt{3}$$
D. $$11-\sqrt{3}$$

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { We have, }\left|x^2-8 x+15\right|-2 x+7=0 \\\\
& \Rightarrow |(x-3)(x-5)|-2 x+7=0
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnkn5295/e47cf7ce-efd4-4752-9bbb-34637d3af9f9/c36b1990-6798-11ee-97fe-41fa1903ca4f/file-6y3zli1lnkn5296.png)

Now, when $x \leq 3$ or $x \geq 5$, then

$$
\begin{array}{ccrl} 
& x^2-8 x+15-2 x+7  =0 \\\\
&\Rightarrow  x^2-10 x+22=0 \\\\
&\Rightarrow  x^2-10 x+25-3=0 \\\\
&\Rightarrow  (x-5)^2-3=0 \\\\
&\Rightarrow  (x-5)= \pm \sqrt{3} \\\\
&\Rightarrow  x=5+\sqrt{3}, 5-\sqrt{3}
\end{array}
$$

Since, $x \leq 3$ or $x \geq 5$

$$
\therefore x=5+\sqrt{3}
$$

When, $3 < x < 5$, then

$$
\begin{array}{rlrl} 
& -\left(x^2-8 x+15\right)-2 x+7  =0 \\\\
& \Rightarrow  -x^2+8 x-15-2 x+7  =0 \\\\
& \Rightarrow  -x^2+6 x-8  =0 \\\\
& \Rightarrow  x^2-6 x+8  =0 \\\\
& \Rightarrow   (x-4)(x-2)  =0 \Rightarrow x=2,4
\end{array}
$$

Since, $3 < x < 5$

$$
\therefore x=4
$$

$$
\therefore \text { Sum of roots }=(5+\sqrt{3})+4=9+\sqrt{3}
$$

</details>

---

### Q61. (JEE MAIN 2023 · medium)

The number of integral values of k, for which one root of the equation $$2x^2-8x+k=0$$ lies in the interval (1, 2) and its other root lies in the interval (2, 3), is :

A. 2
B. 0
C. 1
D. 3

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1le5hv330/3bf12c29-312e-4d43-a5a3-c05d3e6a864c/6c2ba9c0-ad16-11ed-8a8c-4d67f5492755/file-1le5hv331.png)

$$
\begin{aligned}
& f(1)>0 \Rightarrow k>6 \\\\
& f(2)<0 \Rightarrow k<8 \\\\
& f(3)>0 \Rightarrow k>6 \\\\
& k \in(6,8)
\end{aligned}
$$

Only 1 integral value of $k$ is 7.

</details>

---

### Q62. (JEE MAIN 2023 · medium)

Let $$S = \left\{ {x:x \in \mathbb{R}\,\mathrm{and}\,{{(\sqrt 3  + \sqrt 2 )}^{{x^2} - 4}} + {{(\sqrt 3  - \sqrt 2 )}^{{x^2} - 4}} = 10} \right\}$$. Then $$n(S)$$ is equal to

A. 6
B. 4
C. 0
D. 2

**Answer:** B

<details><summary>Solution</summary>

Let $(\sqrt{3}+\sqrt{2})^{x^{2}-4}=t$

$$
\begin{aligned}
& t+\frac{1}{t}=10 \\\\
\Rightarrow & t^{2}-10 t+1=0 \\\\
\Rightarrow & t=\frac{10 \pm \sqrt{100-4}}{2}=5 \pm 2 \sqrt{6}
\end{aligned}
$$

**Case-I**

$$
\begin{aligned}
& t=5+2 \sqrt{6} = (\sqrt{3}+\sqrt{2})^{2} \\\\
\Rightarrow & (\sqrt{3}+\sqrt{2})^{x^{2}-4}=(\sqrt{3}+\sqrt{2})^{2} \\\\
\Rightarrow & x^{2}-4=2 \Rightarrow x^{2}=6 \Rightarrow x=\pm \sqrt{6}
\end{aligned}
$$

**Case-II :**

$t=5-2 \sqrt{6}$ = $(\sqrt{3}-\sqrt{2})^{2}$

$(\sqrt{3}+\sqrt{2})^{x^{2}-4}=(\sqrt{3}-\sqrt{2})^{2}$

$\Rightarrow\left((\sqrt{3}-\sqrt{2})^{-1}\right)^{x^{2}-4}=(\sqrt{3}-\sqrt{2})^{2}$

$\Rightarrow 4-x^{2}=2$

$\Rightarrow x^{2}=2$

$\Rightarrow x=\pm \sqrt{2}$

</details>

---

### Q63. (JEE MAIN 2023 · medium)

The equation $\mathrm{e}^{4 x}+8 \mathrm{e}^{3 x}+13 \mathrm{e}^{2 x}-8 \mathrm{e}^{x}+1=0, x \in \mathbb{R}$ has :

A. two solutions and both are negative
B. two solutions and only one of them is negative
C. four solutions two of which are negative
D. no solution

**Answer:** A

<details><summary>Solution</summary>

$e^{4 x}+8 e^{3 x}+13 e^{2 x}-8 e^{x}+1=0$

Let $\mathrm{e}^{\mathrm{x}}=\mathrm{t}$

Now, $\mathrm{t}^{4}+8 \mathrm{t}^{3}+13 \mathrm{t}^{2}-8 \mathrm{t}+1=0$

Dividing equation by $\mathrm{t}^{2}$

$$
\begin{aligned}
& t^{2}+8 t+13-\frac{8}{t}+\frac{1}{t^{2}}=0 \\\\
& t^{2}+\frac{1}{t^{2}}+8\left(t-\frac{1}{t}\right)+13=0 \\\\
& \left(t-\frac{1}{t}\right)^{2}+2+8\left(t-\frac{1}{t}\right)+13=0
\end{aligned}
$$

Let $\mathrm{t}-\frac{1}{\mathrm{t}}=\mathrm{z}$

$$
z^{2}+8 z+15=0
$$

$$
\begin{aligned}
& (z+3)(z+5)=0
\end{aligned}
$$

$$
z=-3 \text { or } z=-5
$$

So, $\mathrm{t}-\frac{1}{\mathrm{t}}=-3$ or $\mathrm{t}-\frac{1}{\mathrm{t}}=-5$

$t^{2}+3 t-1=0$ or $t^{2}+5 t-1=0$

$\mathrm{t}=\frac{-3 \pm \sqrt{13}}{2}$ or $\mathrm{t}=\frac{-5 \pm \sqrt{29}}{2}$

as $t=e^{x}$ so $t$ must be positive,

$$
t=\frac{\sqrt{13}-3}{2} \text { or } \frac{\sqrt{29}-5}{2}
$$

So, $x=\ln \left(\frac{\sqrt{13}-3}{2}\right)$ or $x=\ln \left(\frac{\sqrt{29}-5}{2}\right)$

Hence two solutions and both are negative.

</details>

---

### Q64. (JEE MAIN 2023 · medium)

The number of real roots of the equation $$\sqrt{x^{2}-4 x+3}+\sqrt{x^{2}-9}=\sqrt{4 x^{2}-14 x+6}$$, is :

A. 0
B. 1
C. 3
D. 2

**Answer:** B

<details><summary>Solution</summary>

$\sqrt{(x-1)(x-3)}+\sqrt{(x-3)(x+3)}$

$=\sqrt{4\left(x-\frac{12}{4}\right)\left(x-\frac{2}{4}\right)}$

$\Rightarrow \sqrt{\mathrm{x}-3}=0 \Rightarrow \mathrm{x}=3$ which is in domain

or

$\sqrt{\mathrm{x}-1}+\sqrt{\mathrm{x}+3}=\sqrt{4 \mathrm{x}-2}$

$2 \sqrt{(x-1)(x+3)}=2 x-4$

$x^{2}+2 x-3=x^{2}-4 x+4$

$6 \mathrm{x}=7$

$\mathrm{x}=7 / 6$ (rejected)

</details>

---

### Q65. (JEE MAIN 2023 · medium)

Let $$\lambda  \ne 0$$ be a real number. Let $$\alpha,\beta$$ be the roots of the equation $$14{x^2} - 31x + 3\lambda  = 0$$ and $$\alpha,\gamma$$ be the roots of the equation $$35{x^2} - 53x + 4\lambda  = 0$$. Then $${{3\alpha } \over \beta }$$ and $${{4\alpha } \over \gamma }$$ are the roots of the equation

A. $$7{x^2} - 245x + 250 = 0$$
B. $$49{x^2} - 245x + 250 = 0$$
C. $$49{x^2} + 245x + 250 = 0$$
D. $$7{x^2} + 245x - 250 = 0$$

**Answer:** B

<details><summary>Solution</summary>

$14 x^{2}-31 x+3 \lambda=0$

$$
\begin{aligned}
& \alpha+\beta=\frac{31}{14} \ldots .(1) \text { and } \alpha \beta=\frac{3 \lambda}{14}\quad...(2) \\\\
& 35 x^{2}-53 x+4 \lambda=0 \\\\
& \alpha+\gamma=\frac{53}{35} \ldots(3) \text { and } \alpha \gamma=\frac{4 \lambda}{35} \quad\ldots(4) \\\\
& \frac{(2)}{(4)} \Rightarrow \frac{\beta}{\gamma}=\frac{3 \times 35}{4 \times 14}=\frac{15}{8} \Rightarrow \beta=\frac{15}{8} \gamma
\end{aligned}
$$

(1) $-(3) \Rightarrow \beta-\gamma=\frac{31}{14}-\frac{53}{35}=\frac{155-106}{70}=\frac{7}{10}$

$\frac{15}{8} \gamma-\gamma=\frac{7}{10} \Rightarrow \gamma=\frac{4}{5}$

$\Rightarrow \beta=\frac{15}{8} \times \frac{4}{5}=\frac{3}{2}$

$\Rightarrow \alpha=\frac{31}{14}-\beta=\frac{31}{14}-\frac{3}{2}=\frac{5}{7}$

$\Rightarrow \lambda=\frac{14}{3} \alpha \beta=\frac{14}{3} \times \frac{5}{7} \times \frac{3}{2}=5$

so, sum of roots $\frac{3 \alpha}{\beta}+\frac{4 \alpha}{\gamma}=\left(\frac{3 \alpha \gamma+4 \alpha \beta}{\beta \gamma}\right)$

$$
\begin{aligned}
& =\frac{\left(3 \times \frac{4 \lambda}{35}+4 \times \frac{3 \lambda}{14}\right)}{\beta \gamma}=\frac{12 \lambda(14+35)}{14 \times 35 \beta \gamma} \\\\
& =\frac{49 \times 12 \times 5}{490 \times \frac{3}{2} \times \frac{4}{5}}=5
\end{aligned}
$$

Product of roots

$$
=\frac{3 \alpha}{\beta} \times \frac{4 \alpha}{\gamma}=\frac{12 \alpha^{2}}{\beta \gamma}=\frac{12 \times \frac{25}{49}}{\frac{3}{2} \times \frac{4}{5}}=\frac{250}{49}
$$

So, required equation is $x^{2}-5 x+\frac{250}{49}=0$

$\Rightarrow 49 \mathrm{x}^{2}-245 \mathrm{x}+250=0$

</details>

---

### Q66. (JEE MAIN 2023 · medium)

The number of real solutions of the equation $$3\left( {{x^2} + {1 \over {{x^2}}}} \right) - 2\left( {x + {1 \over x}} \right) + 5 = 0$$, is

A. 3
B. 4
C. 0
D. 2

**Answer:** C

<details><summary>Solution</summary>

$3\left(x^{2}+\frac{1}{x^{2}}\right)-2\left(x+\frac{1}{x}\right)+5=0$

$3\left[\left(x+\frac{1}{x}\right)^{2}-2\right]-2\left(x+\frac{1}{x}\right)+5=0$

Put $x+\frac{1}{x}=t \Rightarrow t \in(-\infty,-2] \cup[2, \infty)$

$$
\begin{aligned}
& 3 t^{2}-2 t-1=0 \\\\
& 3 t^{2}-3 t+t-1=0 \\\\
& \Rightarrow 3 t(t-1)+1(t-1)=0 \Rightarrow t=1,=-\frac{1}{3} \\\\
& \Rightarrow \quad t=1,-\frac{1}{3} \\\\
& \because t \in(-\infty,-2] \cup[2, \infty)
\end{aligned}
$$

No real value of $t \Rightarrow$ no real value of $x$.

</details>

---

### Q67. (JEE MAIN 2023 · medium)

The equation $${x^2} - 4x + [x] + 3 = x[x]$$, where $$[x]$$ denotes the greatest integer function, has :

A. exactly two solutions in ($$-\infty,\infty$$)
B. no solution
C. a unique solution in ($$-\infty,\infty$$)
D. a unique solution in ($$-\infty,1$$)

**Answer:** C

<details><summary>Solution</summary>

$${x^2} - 4x + [x] + 3 = x[x]$$

$$ \Rightarrow {x^2} - 4x + [x] + 3 - x[x] = 0$$

$$ \Rightarrow (x - 1)(x - 3) - [x](x - 1) = 0$$

$$ \Rightarrow (x - 1)(x - [x] - 3) = 0$$

$$\therefore$$ $$x = 1$$

or

$$x - [x] - 3 = 0$$

$$ \Rightarrow \{ x\}  - 3 = 0$$ [As $$\{ x\}  = x - [x]$$]

$$ \Rightarrow \{ x\}  = 3$$

But we know, $$0 $$\therefore$$ $$\{ x\}  \ne 3$$

$$\therefore$$ $$x$$ has only one solution in ($$-\infty,\infty$$) which is $$x = 1$$.

</details>

---

### Q68. (JEE MAIN 2023 · medium)

Let $$[\alpha]$$ denote the greatest integer $$\leq \alpha$$. Then $$[\sqrt{1}]+[\sqrt{2}]+[\sqrt{3}]+\ldots+[\sqrt{120}]$$ is equal to __________


**Answer:** 825

<details><summary>Solution</summary>

$$
\begin{aligned}
& {[\sqrt{1}]+[\sqrt{2}]+[\sqrt{3}]+\ldots .+[120]} \\\\
& E=1+1+1+2+2+2+2+2+3+3+3+3+3 \\\\
& +3+3+4+4+\ldots \\\\
& E=3 \times 1+5 \times 2+7 \times 3+\ldots .+19 \times 9+10 \times 21 \\\\
& =\sum_{r=1}^{10}(2 r+1) r=2\left[\frac{10 \times 11 \times 21}{6}\right]+\frac{10 \times 11}{2} \\\\
& =770+55 \\\\
& =825 \\\\
&
\end{aligned}
$$

</details>

---

### Q69. (JEE MAIN 2023 · medium)

The number of points, where the curve $$f(x)=\mathrm{e}^{8 x}-\mathrm{e}^{6 x}-3 \mathrm{e}^{4 x}-\mathrm{e}^{2 x}+1, x \in \mathbb{R}$$ cuts $$x$$-axis, is equal to _________.


**Answer:** 2

<details><summary>Solution</summary>

Firstly, we know that the given function 

$f(x)=e^{8x}-e^{6x}-3e^{4x}-e^{2x}+1$ intersects the x-axis 

where $f(x) = 0$. Setting $f(x)$ equal to zero gives us :

$e^{8x}-e^{6x}-3e^{4x}-e^{2x}+1=0.$

Let $t = e^{2x}$. The equation now becomes :

$t^4 - t^3 - 3t^2 - t + 1 = 0.$

Dividing by $t^2$ and rearranging the equation gives :

$t^2 - t - 3 - \frac{1}{t} + \frac{1}{t^2} = 0.$

If we let $y = t + \frac{1}{t}$, we get :

$y^2 - y - 5 = 0.$

This quadratic equation in y can be solved using the quadratic formula to give two roots :

$y = \frac{1 \pm \sqrt{21}}{2}.$

Since $y = t + \frac{1}{t}$, and $t > 0$ (as $t = e^{2x}$), we must choose the root where $y > 2$. Thus, we take $y = \frac{1 + \sqrt{21}}{2}$.

So, we have :

$t + \frac{1}{t} = \frac{1 + \sqrt{21}}{2}.$

Solving for $t$ gives us :

$t^2 - yt + 1 = 0,$

or

$t = \frac{y \pm \sqrt{y^2 - 4}}{2}.$

Substituting $y = \frac{1 + \sqrt{21}}{2}$ into the formula gives :

$t = \frac{\frac{1 + \sqrt{21}}{2} \pm \sqrt{\left(\frac{1 + \sqrt{21}}{2}\right)^2 - 4}}{2}.$

This quadratic formula for $t$ yields two possible values (t = 2.37 and t = 0.42). Both of them are positive, thus both are acceptable values for $t = e^{2x}$.

Finally, to get $x$, take the natural log of both sides and divide by 2 :

$x = \frac{1}{2}\ln(t).$

This gives us two solutions for $x$, corresponding to the two positive solutions for $t$. So, the number of points where the curve $f(x) = e^{8x} - e^{6x} - 3e^{4x} - e^{2x} + 1$ intersects the x-axis is 2.

</details>

---

### Q70. (JEE MAIN 2023 · medium)

If $$a$$ and $$b$$ are the roots of the equation $$x^{2}-7 x-1=0$$, then the value of $$\frac{a^{21}+b^{21}+a^{17}+b^{17}}{a^{19}+b^{19}}$$ is equal to _____________.


**Answer:** 51

<details><summary>Solution</summary>

We have, $a$ and $b$ are the roots of the equation

$$
\begin{aligned}
& x^2-7 x-1=0 \\\\
& \Rightarrow a^2-7 a-1=0 \Rightarrow a^2-1=7 a .........(i)
\end{aligned}
$$

On squaring both sides, we get $a^4+1=51 a^2$

Similarly, $b^4+1=51 b^2$ ...........(ii)

$$
\text { Now, } \frac{a^{21}+b^{21}+a^{17}+b^{17}}{a^{19}+b^{19}}=\frac{a^{17}\left(a^4+1\right)+b^{17}\left(b^4+1\right)}{a^{19}+b^{19}}
$$

$$
\begin{aligned}
& =\frac{a^{17}\left(51 a^2\right)+b^{17}\left(51 b^2\right)}{a^{19}+b^{19}} \quad[\because \text { From Eq. (i) and (ii) }] \\\\
& =\frac{51\left[a^{19}+b^{19}\right]}{a^{19}+b^{19}}=51
\end{aligned}
$$

</details>

---

### Q71. (JEE MAIN 2023 · medium)

Let m and $$\mathrm{n}$$ be the numbers of real roots of the quadratic equations $$x^{2}-12 x+[x]+31=0$$ and $$x^{2}-5|x+2|-4=0$$ respectively, where $$[x]$$ denotes the greatest integer $$\leq x$$. Then $$\mathrm{m}^{2}+\mathrm{mn}+\mathrm{n}^{2}$$ is equal to __________.


**Answer:** 9

<details><summary>Solution</summary>

The givne eqn is : $x^2-12 x+[x]+31=0$

$$
\begin{aligned}
& \Rightarrow\{x\}-x=x^2-12 x+31 \\\\
& \Rightarrow\{x\}=x^2-11 x+31
\end{aligned}
$$

So, $0 \leq x^2-11 x+31<1$

$$
\begin{aligned}
& \Rightarrow x^2-11 x+30 \leq 0 \\\\
& \Rightarrow(x-5)(x-6)<0 \\\\
& \Rightarrow x \in(5,6) \\\\
& \therefore[x]=5
\end{aligned}
$$

$$
\begin{aligned}
& \therefore x^2-12 x+5+31=0 \\\\
& \Rightarrow x^2-12 x+36=0 \\\\
& \Rightarrow(x-6)^2=0 \Rightarrow x=6
\end{aligned}
$$

Hence, $x \in \phi$

$$
(\because x \in(5,6))
$$

$$
\therefore m=0
$$

Another equation is $x^2-5[x+2]-4=0$

**Case I :** $x \geq-2$

$$
x^2-5 x-14=0 \Rightarrow x=7,-2
$$

**Case II :** $x<-2$

$$
\begin{aligned}
& x^2+5 x+6=0 \Rightarrow x=-3-2 \\\\
& \therefore x \in\{-3,-2,7\}
\end{aligned}
$$

$$
\therefore n=3
$$

Hence, $m^2+m x+n^2=0+0+9=9$

</details>

---

### Q72. (JEE MAIN 2023 · medium)

If the value of real number $a>0$ for which $x^2-5 a x+1=0$ and $x^2-a x-5=0$

have a common real root is $\frac{3}{\sqrt{2 \beta}}$ then $\beta$ is equal to ___________.


**Answer:** 13

<details><summary>Solution</summary>

$${x^2} - 5\alpha x + 1 = 0$$ ..... (1)

$${x^2} - \alpha x - 5 = 0$$ ...... (2)

have a common root.

Subtracting (1) with (2) we'll get $$x = {6 \over {4\alpha }}$$

Substituting in (1)

$${{36} \over {16{\alpha ^2}}} - {{30} \over 4} + 1 = 0$$

$$ \Rightarrow {\alpha ^2} = {9 \over {26}}$$

$$\alpha  = {3 \over {\sqrt {2 \times 13} }}$$

$$\therefore$$ $$\beta  = 13$$

</details>

---

### Q73. (JEE MAIN 2023 · medium)

Let $$\alpha_1,\alpha_2,....,\alpha_7$$ be the roots of the equation $${x^7} + 3{x^5} - 13{x^3} - 15x = 0$$ and $$|{\alpha _1}| \ge |{\alpha _2}| \ge \,...\, \ge \,|{\alpha _7}|$$. Then $$\alpha_1\alpha_2-\alpha_3\alpha_4+\alpha_5\alpha_6$$ is equal to _________.


**Answer:** 9

<details><summary>Solution</summary>

$${x^7} + 3{x^5} - 13{x^3} - 15x = 0$$

$$x({x^6} + 3{x^4} - 13{x^2} - 15) = 0$$

$$x = 0 = {\alpha _7}$$

Let $${x^2} = t$$

$${t^3} + 3{t^2} - 13t - 15 = 0$$

$$(t + 1)(t + 5)(t - 3) = 0$$

$$t = {x^2} =  - 1, - 5,3$$

$$x\, = \, \pm \,i, \pm \,\sqrt 5 i, \pm \,\sqrt 3 $$

$${\alpha _1},{\alpha _2} =  \pm \,\sqrt 5 i,{\alpha _3},{\alpha _4} =  \pm \,\sqrt 3 ,{\alpha _5},{\alpha _6} =  \pm \,i$$

$${\alpha _1}{\alpha _2} - {\alpha _3}{\alpha _4} + {\alpha _5}{\alpha _6} = 5 + 3 + 1 = 9$$

</details>

---

### Q74. (JEE MAIN 2023 · medium)

Let $$\alpha \in\mathbb{R}$$ and let $$\alpha,\beta$$ be the roots of the equation $${x^2} + {60^{{1 \over 4}}}x + a = 0$$. If $${\alpha ^4} + {\beta ^4} =  - 30$$, then the product of all possible values of $$a$$ is ____________.


**Answer:** 45

<details><summary>Solution</summary>

$x^{2}+60^{\frac{1}{4}} x+a=0$

$$
\therefore \alpha+\beta=-60^{\frac{1}{4}}, \alpha \beta=a
$$

Now $\alpha^{4}+\beta^{4}=-30$

$\Rightarrow\left(\alpha^{2}+\beta^{2}\right)^{2}-2 a^{2}=-30$

$\Rightarrow\left[(\alpha+\beta)^{2}-2 a\right]^{2}-2 a^{2}=-30$

$\Rightarrow\left(60^{\frac{1}{2}}-2 a\right)^{2}-2 a^{2}=-30$

$\Rightarrow 60+4 a^{2}-4 \cdot 60^{\frac{1}{2}} a-2 a^{2}+30=0$

$\Rightarrow 2 a^{2}-8 \sqrt{15} a+90=0$

Product of value of $a=45$

</details>

---

### Q75. (JEE MAIN 2023 · medium)

Let $$\lambda \in \mathbb{R}$$ and let the equation E be $$|x{|^2} - 2|x| + |\lambda  - 3| = 0$$. Then the largest element in the set S = {$$x+\lambda:x$$ is an integer solution of E} is ______


**Answer:** 5

<details><summary>Solution</summary>

$D \geq 0 \Rightarrow 4-4|\lambda-3| \geq 0$

$|\lambda-3| \leq 1$

$-1 \leq \lambda-3 \leq 1$

$2 \leq \lambda \leq 4$

$|x|=\frac{2 \pm \sqrt{4-4|\lambda-3|}}{2}$

$=1 \pm \sqrt{1-|\lambda-3|}$

$x_{\text {largest }}=1+1=2$, when $\lambda=3$

Largest element of $S=2+3=5$

</details>

---

### Q76. (JEE MAIN 2022 · medium)

If $$\frac{1}{(20-a)(40-a)}+\frac{1}{(40-a)(60-a)}+\ldots+\frac{1}{(180-a)(200-a)}=\frac{1}{256}$$, then the maximum value of $$\mathrm{a}$$ is :

A. 198
B. 202
C. 212
D. 218

**Answer:** C

<details><summary>Solution</summary>

$${1 \over {20}}\left( {{1 \over {20 - a}} - {1 \over {40 - a}} + {1 \over {40 - a}} - {1 \over {60 - a}}\, + \,....\, + \,{1 \over {180 - a}} - {1 \over {200 - a}}} \right) = {1 \over {256}}$$

$$ \Rightarrow {1 \over {20}}\left( {{1 \over {20 - a}} - {1 \over {200 - a}}} \right) = {1 \over {256}}$$

$$ \Rightarrow {1 \over {20}}\left( {{{180} \over {(20 - a)(200 - a)}}} \right) = {1 \over {256}}$$

$$ \Rightarrow (20 - a)(200 - a) = 9.256$$

OR $${a^2} - 220a + 1696 = 0$$

$$ \Rightarrow a = 212,\,8$$

</details>

---

### Q77. (JEE MAIN 2022 · medium)

$$
\text { Let } S=\left\{x \in[-6,3]-\{-2,2\}: \frac{|x+3|-1}{|x|-2} \geq 0\right\} \text { and } $$

$$T=\left\{x \in \mathbb{Z}: x^{2}-7|x|+9 \leq 0\right\} \text {. }
$$

Then the number of elements in $$\mathrm{S} \cap \mathrm{T}$$ is :

A. 7
B. 5
C. 4
D. 3

**Answer:** D

<details><summary>Solution</summary>

$$|{x^2}| - 7|x| + 9 \le 0$$

$$ \Rightarrow |x| \in \left[ {{{7 - \sqrt {13} } \over 2},{{7 + \sqrt {13} } \over 2}} \right]$$

As $$x \in Z$$

So, x can be $$ \pm \,2, \pm \,3, \pm \,4, \pm \,5$$

Out of these values of x,

$$x = 3, - 4, - 5$$

satisfy S as well

$$n(S \cap T) = 3$$

</details>

---

### Q78. (JEE MAIN 2022 · medium)

Let $$\alpha$$, $$\beta$$ be the roots of the equation $$x^{2}-\sqrt{2} x+\sqrt{6}=0$$ and $$\frac{1}{\alpha^{2}}+1, \frac{1}{\beta^{2}}+1$$ be the roots of the equation $$x^{2}+a x+b=0$$. Then the roots of the equation $$x^{2}-(a+b-2) x+(a+b+2)=0$$ are :

A. non-real complex numbers
B. real and both negative
C. real and both positive
D. real and exactly one of them is positive

**Answer:** B

<details><summary>Solution</summary>

$$\alpha  + \beta  = \sqrt 2 $$, $$\alpha \beta  = \sqrt 6 $$

$${1 \over {{\alpha ^2}}} + 1 + {1 \over {{\beta ^2}}} + 1 = 2 + {{{\alpha ^2} + {\beta ^2}} \over 6}$$

$$ = 2 + {{2 - 2\sqrt 6 } \over 6} =  - a$$

$$\left( {{1 \over {{\alpha ^2}}} + 1} \right)\left( {{1 \over {{\beta ^2}}} + 1} \right) = 1 + {1 \over {{\alpha ^2}}} + {1 \over {{\beta ^2}}} + {1 \over {{\alpha ^2}{\beta ^2}}}$$

$$ = {7 \over 6} + {{2 - 2\sqrt 6 } \over 6} = b$$

$$ \Rightarrow a + b = {{ - 5} \over 6}$$

So, equation is $${x^2} + {{17x} \over 6} + {7 \over 6} = 0$$

OR $$6{x^2} + 17x + 7 = 0$$

Both roots of equation are $$-$$ve and distinct

</details>

---

### Q79. (JEE MAIN 2022 · medium)

If $$\alpha, \beta$$ are the roots of the equation

$$
x^{2}-\left(5+3^{\sqrt{\log _{3} 5}}-5^{\sqrt{\log _{5} 3}}\right)x+3\left(3^{\left(\log _{3} 5\right)^{\frac{1}{3}}}-5^{\left(\log _{5} 3\right)^{\frac{2}{3}}}-1\right)=0
$$,

then the equation, whose roots are $$\alpha+\frac{1}{\beta}$$ and $$\beta+\frac{1}{\alpha}$$, is :

A. $$3 x^{2}-20 x-12=0$$
B. $$3 x^{2}-10 x-4=0$$
C. $$3 x^{2}-10 x+2=0$$
D. $$3 x^{2}-20 x+16=0$$

**Answer:** B

<details><summary>Solution</summary>

$${3^{\sqrt {{{\log }_3}5} }} - {5^{\sqrt {{{\log }_5}3} }} = {3^{\sqrt {{{\log }_3}5} }} - {\left( {{3^{{{\log }_3}5}}} \right)^{\sqrt {{{\log }_5}3} }}$$

$${3^{{{\left( {{{\log }_3}5} \right)}^{{1 \over 3}}}}} - {5^{{{\left( {{{\log }_5}3} \right)}^{{2 \over 3}}}}} = {5^{{{\left( {{{\log }_5}3} \right)}^{{2 \over 3}}}}} - {5^{{{\left( {{{\log }_5}3} \right)}^{{2 \over 3}}}}} = 0$$

Note : In the given equation 'x' is missing.

So ![](https://app-content.cdn.examgoal.net/image/1l7q9vxzm/482edcf8-ee96-45ef-83c7-507c2a3fb4dc/2cff2b20-2dee-11ed-a744-1fb8f3709cfa/file-1l7q9vxzn.png)

$$\alpha  + \beta  + {1 \over \alpha } + {1 \over \beta } = (\alpha  + \beta ) + {{\alpha  + \beta } \over {\alpha \beta }}$$

$$ = 5 - {5 \over 3} = {{10} \over 3}$$

$$\left( {\alpha  + {1 \over \beta }} \right)\left( {\beta  + {1 \over \alpha }} \right) = 2 + \alpha \beta  + {1 \over {\alpha \beta }} = 2 - 3 - {1 \over 3} = {{ - 4} \over 3}$$

So Equation must be option (B).

</details>

---

### Q80. (JEE MAIN 2022 · medium)

The minimum value of the sum of the squares of the roots of $$x^{2}+(3-a) x+1=2 a$$ is:

A. 4
B. 5
C. 6
D. 8

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7nny14a/71f56c77-eb10-4874-b074-072a3d7a554d/cce478a0-2c7e-11ed-a18d-5933e4fde865/file-1l7nny14b.png)

$$\alpha  + \beta  = a - 3,\,\alpha \beta  = 1 - 2a$$

$$ \Rightarrow {\alpha ^2} + {\beta ^2} = {(a - 3)^2} - 2(1 - 2a)$$

$$ = {a^2} - 6a + 9 - 2 + 4a$$

$$ = {a^2} - 2a + 7$$

$$ = {(a - 1)^2} + 6$$

So, $${\alpha ^2} + {\beta ^2} \ge 6$$

</details>

---

### Q81. (JEE MAIN 2022 · medium)

If $$\alpha, \beta, \gamma, \delta$$ are the roots of the equation $$x^{4}+x^{3}+x^{2}+x+1=0$$, then $$\alpha^{2021}+\beta^{2021}+\gamma^{2021}+\delta^{2021}$$ is equal to :

A. $$-$$4
B. $$-$$1
C. 1
D. 4

**Answer:** B

<details><summary>Solution</summary>

When, $${x^5} = 1$$

then $${x^5} - 1 = 0$$

$$ \Rightarrow (x - 1)({x^4} + {x^3} + {x^2} + x + 1) = 0$$

Given, $${x^4} + {x^3} + {x^2} + x + 1 = 0$$ has roots $$\alpha$$, $$\beta$$, $$\gamma$$ and 8.

$$\therefore$$ Roots of $${x^5} - 1 = 0$$ are 1, $$\alpha$$, $$\beta$$, $$\gamma$$ and 8.

We know, Sum of p^{th} power of n^{th} roots of unity = 0. (If p is not multiple of n) or n (If p is multiple of n)

$$\therefore$$ Here, Sum of p^{th} power of n^{th} roots of unity

$$ = {1^p} + {\alpha ^p} + {\beta ^p} + {\gamma ^p} + {8^p} = \left\{ {\matrix{
   0 & ; & {\mathrm{If\,p\,is\,not\,multiple\,of\,5}}  \cr 
   5 & ; & {\mathrm{If\,p\,is\,multiple\,of\,5}}  \cr 

 } } \right.$$

Here, $$p = 2021$$, which is not multiple of 5.

$$\therefore$$ $${1^{2021}} + {\alpha ^{2021}} + {\beta ^{2021}} + {\gamma ^{2021}} + {8^{2021}} = 0$$

$$ \Rightarrow {\alpha ^{2021}} + {\beta ^{2021}} + {\gamma ^{2021}} + {8^{2021}} =  - 1$$

</details>

---

### Q82. (JEE MAIN 2022 · medium)

Let $${S_1} = \left\{ {x \in R - \{ 1,2\} :{{(x + 2)({x^2} + 3x + 5)} \over { - 2 + 3x - {x^2}}} \ge 0} \right\}$$ and $${S_2} = \left\{ {x \in R:{3^{2x}} - {3^{x + 1}} - {3^{x + 2}} + 27 \le 0} \right\}$$. Then, $${S_1} \cup {S_2}$$ is equal to :

A. $$( - \infty , - 2] \cup (1,2)$$
B. $$( - \infty , - 2] \cup [1,2]$$
C. $$( - 2,1] \cup [2,\infty )$$
D. $$( - \infty ,2]$$

**Answer:** B

<details><summary>Solution</summary>

Given,

$${{(x + 2)({x^2} + 3x + 5)} \over { - 2 + 3x - {x^2}}} \ge 0$$

$${x^2} + 3x + 5$$ is a quadratic equation

$$a = 1 > 0$$ and $$D = {( - 3)^2} - 4\,.\,1\,.\,5 =  - 11 < 0$$

$$\therefore$$ $${x^2} + 3x + 5 > 0$$ (always)

So, we can ignore this quadratic term

$${{(x + 2)} \over { - 2 + 3x - {x^2}}} \ge 0$$

$$ \Rightarrow {{x + 2} \over { - ({x^2} - 3x + 2)}} \ge 0$$

$$ \Rightarrow {{x + 2} \over {{x^2} - 3x + 2}} \le 0$$

$$ \Rightarrow {{x + 2} \over {{x^2} - 2x - x + 2}} \le 0$$

$$ \Rightarrow {{x + 2} \over {(x - 1)(x - 2)}} \le 0$$

![](https://app-content.cdn.examgoal.net/image/1l5xuvzep/d1d9533f-57ee-41d4-a9fe-c531cfba2e5b/5b97b000-0a81-11ed-808f-7334e319a570/file-1l5xuvzeq.png)

$$\therefore$$ $$x \in ( - \alpha , - 2] \cup (1,2)$$

$$\therefore$$ $${S_1} = ( - \alpha , - 2] \cup (1,2)$$

Now,

$${3^{2x}} - {3^{x + 1}} - {3^{x + 2}} + 27 \le 0$$

$$ \Rightarrow {({3^x})^2} - 3\,.\,{3^x} - {3^2}\,.\,{3^x} + 27 \le 0$$

Let $${3^x} = t$$

$$ \Rightarrow {t^2} - 3\,.\,t - {3^2}\,.\,t + 27 \le 0$$

$$ \Rightarrow t(t - 3) - 9(t - 3) \le 0$$

$$ \Rightarrow (t - 3)(t - 9) \le 0$$

![](https://app-content.cdn.examgoal.net/image/1l5xuwndt/2f07a224-3889-4add-a96c-03b381708852/6e1d0d10-0a81-11ed-808f-7334e319a570/file-1l5xuwndu.png)

$$\therefore$$ $$3 \le t \le 9$$

$$ \Rightarrow {3^1} \le {3^x} \le {3^2}$$

$$ \Rightarrow 1 \le x \le 2$$

$$\therefore$$ $$x \in [1,2]$$

$$\therefore$$ $${S_2} = [1,2]$$

$$\therefore$$ $${S_1} \cup {S_2} = ( - \alpha ,2] \cup (1,2) \cup [1,2]$$

$$ = ( - \alpha ,2] \cup [1,2]$$

</details>

---

### Q83. (JEE MAIN 2022 · hard)

Let S be the set of all integral values of $$\alpha$$ for which the sum of squares of two real roots of the quadratic equation $$3{x^2} + (\alpha  - 6)x + (\alpha  + 3) = 0$$ is minimum. Then S :

A. is an empty set
B. is a singleton
C. contains exactly two elements
D. contains more than two elements

**Answer:** A

<details><summary>Solution</summary>

Given quadratic equation,

$$3{x^2} + (\alpha  - 6)x + (\alpha  + 3) = 0$$

Let, a and b are the roots of the equation,

$$\therefore$$ $$a + b =  - {{\alpha  - 6} \over 3}$$

and $$ab = {{\alpha  + 3} \over 3}$$

For real roots,

$$D \ge 0$$

$$ \Rightarrow {(\alpha  - 6)^2} - 4\,.\,3\,.\,(\alpha  + 9) \ge 0$$

$$ \Rightarrow {\alpha ^2} - 12\alpha  + 36 - 12\alpha  - 36 \ge 0$$

$$ \Rightarrow {\alpha ^2} - 24\alpha  \ge 0$$

$$ \Rightarrow \alpha (\alpha  - 24) \ge 0$$

![](https://app-content.cdn.examgoal.net/image/1l5ykeybm/9c9e29ec-41a0-441a-a6fa-621f2f2c715d/2f5b3b10-0ae5-11ed-a51c-73986e88f75f/file-1l5ykeybn.png)

$$\therefore$$ $$\alpha  > 24$$ or $$\alpha  < 0$$

$$\therefore$$ Real roots of the equation possible for $$\alpha  > 24$$ or $$\alpha  < 0$$.

Now, sum of square of roots

$$ = {a^2} + {b^2}$$

$$ = {(a + b)^2} - 2ab$$

$$ = {{{{(\alpha  - 6)}^2}} \over 9} - 2\,.\,{{(\alpha  + 3)} \over 3}$$

$$ = {{{\alpha ^2} - 12\alpha  + 36 - 6\alpha  - 18} \over 9}$$

$$ = {{{\alpha ^2} - 18\alpha  + 18} \over 9} = f(x)$$

$$\therefore$$ Sum of square of roots are minimum when $${a^2} + {b^2} = $$ minimum.

$$\therefore$$ $$f{(\alpha )_{\min }} = {{{\alpha ^2} - 18\alpha  + 18} \over 9}$$

Value of quadratic equation $${\alpha ^2} - 18\alpha  + 18$$ is minimum at $$\alpha  =  - {b \over {2a}} =  - {{( - 18)} \over {2\,.\,1}} = 9$$

But for real roots $$\alpha$$ should be less than 0 or greater than 24.

So, there is no value of $$\alpha$$ in the range $$\alpha  > 24 \cup \alpha  < 0$$ where sum of squares of two real roots is minimum.

$$\therefore$$ S is an empty set.

</details>

---

### Q84. (JEE MAIN 2022 · medium)

Let $$\alpha$$ be a root of the equation 1 + x^{2} + x^{4} = 0. Then, the value of $$\alpha$$^{1011} + $$\alpha$$^{2022} $$-$$ $$\alpha$$^{3033} is equal to :

A. 1
B. $$\alpha$$
C. 1 + $$\alpha$$
D. 1 + 2$$\alpha$$

**Answer:** A

<details><summary>Solution</summary>

Given, $$\alpha$$ is a root of the equation 1 + x^{2} + x^{4} = 0

$$\therefore$$ $$\alpha$$ will satisfy the equation.

$$\therefore$$ 1 + $$\alpha$$^{2} + $$\alpha$$^{4} = 0

$${\alpha ^2} = {{ - 1 \pm \sqrt {1 - 4} } \over 2}$$

$$ = {{ - 1 \pm \sqrt 3 i} \over 2}$$

$$\therefore$$ $${\alpha ^2} = \omega \,ar\,{\omega ^2}$$

Now,

$${\alpha ^{1011}} + {\alpha ^{2022}} - {\alpha ^{3033}}$$

$$ = \alpha \,.\,{({\alpha ^2})^{505}} + {({\alpha ^2})^{1011}} - \alpha \,.\,{({\alpha ^2})^{1516}}$$

$$ = \alpha {(\omega )^{505}} + {(\omega )^{1011}} - \alpha \,.\,{(\omega )^{1516}}$$

$$ = \alpha \,.\,{({\omega ^3})^{168}}\,.\,\omega  + {({\omega ^3})^{337}} - \alpha \,.\,{({\omega ^3})^{505}}\,.\,\omega $$

$$ = \alpha \,\omega  + 1 - \alpha \,\omega $$

$$ = 1$$

</details>

---

### Q85. (JEE MAIN 2022 · medium)

Let f(x) be a quadratic polynomial such that f($$-$$2) + f(3) = 0. If one of the roots of f(x) = 0 is $$-$$1, then the sum of the roots of f(x) = 0 is equal to :

A. $${{11} \over 3}$$
B. $${{7} \over 3}$$
C. $${{13} \over 3}$$
D. $${{14} \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

$$\because$$ x = $$-$$1 be the roots of f(x) = 0

$$\therefore$$ Let $$f(x) = A(x + 1)(x - 1)$$ ...... (i)

Now, $$f( - 2) + f(3) = 0$$

$$ \Rightarrow A[ - 1( - 2 - b) + 4(3 - b)] = 0$$

$$b = {{14} \over 3}$$

$$\therefore$$ Second root of f(x) = 0 will be $${{14} \over 3}$$

$$\therefore$$ Sum of roots $$ = {{14} \over 3} - 1 = {{11} \over 3}$$

</details>

---

### Q86. (JEE MAIN 2022 · medium)

The number of distinct real roots of x^{4} $$-$$ 4x + 1 = 0 is :

A. 4
B. 2
C. 1
D. 0

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = {x^4} - 4x + 1 = 0$$

$$f'(x) = 4{x^3} - 4$$

$$ = 4(x - 1)({x^2} + 1 + x)$$

 ![](https://app-content.cdn.examgoal.net/image/1l5q9sp3c/20ce78f3-fabd-4839-b609-84bc56bb070f/63f06880-0655-11ed-903e-c9687588b3f3/file-1l5q9sp3d.png) 

$$\Rightarrow$$ Two solution

</details>

---

### Q87. (JEE MAIN 2022 · medium)

Let $$A = \{ x \in R:|x + 1| < 2\} $$ and $$B = \{ x \in R:|x - 1| \ge 2\} $$. Then which one of the following statements is NOT true?

A. $$A - B = ( - 1,1)$$
B. $$B - A = R - ( - 3,1)$$
C. $$A \cap B = ( - 3, - 1]$$
D. $$A \cup B = R - [1,3)$$

**Answer:** B

<details><summary>Solution</summary>

A = ($$-$$3, 1) and B = ($$-$$ $$\infty$$, $$-$$1] $$\cup$$ [3, $$\infty$$)

So, A $$-$$ B = ($$-$$1, 1)

B $$-$$ A = ($$-$$ $$\infty$$, $$-$$3] $$\cup$$ [3, $$\infty$$) = R $$-$$ ($$-$$3, 3)

A $$\cap$$ B = ($$-$$3, $$-$$1]

and A $$\cup$$ B = ($$-$$ $$\infty$$, 1) $$\cup$$ [3, $$\infty$$) = R $$-$$ [1, 3)

</details>

---

### Q88. (JEE MAIN 2022 · medium)

Let a, b $$\in$$ R be such that the equation $$a{x^2} - 2bx + 15 = 0$$ has a repeated root $$\alpha$$. If $$\alpha$$ and $$\beta$$ are the roots of the equation $${x^2} - 2bx + 21 = 0$$, then $${\alpha ^2} + {\beta ^2}$$ is equal to :

A. 37
B. 58
C. 68
D. 92

**Answer:** B

<details><summary>Solution</summary>

$$a{x^2} - 2bx + 15 = 0$$ has repeated root so $${b^2} = 15a$$ and $$\alpha  = {{15} \over b}$$

$$\because$$ $$\alpha$$ is a root of $${x^2} - 2bx + 21 = 0$$

So $${{225} \over {{b^2}}} = 9 \Rightarrow {b^2} = 25$$

Now $${\alpha ^2} + {\beta ^2} = {(\alpha  + \beta )^2} - 2\alpha \beta  = 4{b^2} - 42 = 100 - 42 = 58$$

</details>

---

### Q89. (JEE MAIN 2022 · medium)

The sum of all the real roots of the equation 

$$({e^{2x}} - 4)(6{e^{2x}} - 5{e^x} + 1) = 0$$ is

A. $${\log _e}3$$
B. $$ - {\log _e}3$$
C. $${\log _e}6$$
D. $$ - {\log _e}6$$

**Answer:** B

<details><summary>Solution</summary>

$$({e^{2x}} - 4)(6{e^{2x}} - 5{e^x} + 1) = 0$$

Let $${e^x} = t$$

$$\therefore$$ $$({t^2} - 4)(6{t^2} - 5t + 1) = 0$$

$$ \Rightarrow ({t^2} - 4)(2t - 1)(3t - 1) = 0$$

$$\therefore$$ t = 2, $$-$$2, $${1 \over 2}$$, $${1 \over 3}$$

$$\therefore$$ $${e^x} = 2 \Rightarrow x = \ln 2$$

$${e^x} =  - 2$$ (not possible)

$${e^x} = {1 \over 2} \Rightarrow x =  - \ln 2$$

$${e^x} = {1 \over 3} \Rightarrow x =  - \ln 3$$

$$\therefore$$ Sum of all real roots

$$ = \ln 2 - \ln 2 - \ln 3$$

$$ =  - \ln 3$$

</details>

---

### Q90. (JEE MAIN 2022 · medium)

The number of distinct real roots of the equation 

x^{7} $$-$$ 7x $$-$$ 2 = 0 is

A. 5
B. 7
C. 1
D. 3

**Answer:** D

<details><summary>Solution</summary>

Given equation $${x^7} - 7x - 2 = 0$$

Let $$f(x) = {x^7} - 7x - 2$$

$$f'(x) = 7{x^6} - 7 = 7({x^6} - 1)$$

and $$f'(x) = 0 \Rightarrow x = \, + \,1$$

and $$f( - 1) =  - 1 + 7 - 2 = 5 > 0$$

$$f(1) = 1 - 7 - 2 =  - 8 < 0$$

So, roughly sketch of f(x) will be

![](https://app-content.cdn.examgoal.net/image/1l5v5wwhx/6e6ad712-3c5b-4e48-ba35-59fbeae28bd0/1fa05b50-0906-11ed-a790-b11fa70c8a36/file-1l5v5wwhy.png)

So, number of real roots of f(x) = 0 and 3

</details>

---

### Q91. (JEE MAIN 2022 · medium)

If the sum of the squares of the reciprocals of the roots $$\alpha$$ and $$\beta$$ of 

the equation 3x^{2} + $$\lambda$$x $$-$$ 1 = 0 is 15, then 6($$\alpha$$^{3} + $$\beta$$^{3})^{2} is equal to :

A. 18
B. 24
C. 36
D. 96

**Answer:** B

<details><summary>Solution</summary>

$$3{x^2} + \lambda x  - 1 = 0$$

Given, two roots are $$\alpha$$ and $$\beta$$.

$$\therefore$$ Sum of roots $$ = \alpha  + \beta  = {-\lambda  \over 3}$$

And product of roots $$ = \alpha \beta  = {-1 \over 3}$$

Given that,

Sum of square of reciprocal of roots $$\alpha$$ and $$\beta$$ is 15.

$$\therefore$$ $${1 \over {{\alpha ^2}}} + {1 \over {{\beta ^2}}} = 15$$

$$ \Rightarrow {{{\alpha ^2} + {\beta ^2}} \over {{\alpha ^2}{\beta ^2}}} = 15$$

$$ \Rightarrow {{{{(\alpha  + \beta )}^2} - 2\alpha \beta } \over {{{(\alpha \beta )}^2}}} = 15$$

$$ \Rightarrow {{{{{\lambda ^2}} \over 9} + 2 \times {1 \over 3}} \over {{1 \over 9}}} = 15$$

$$ \Rightarrow {{{{{\lambda ^2} + 6} \over 9}} \over {{1 \over 9}}} = 15$$

$$ \Rightarrow {\lambda ^2} + 6 = 15$$

$$ \Rightarrow {\lambda ^2} = 9$$

Now, $$6{({\alpha ^3} + {\beta ^3})^2}$$

$$ = 6{\{ (\alpha  + \beta )({\alpha ^2} + {\beta ^2} - \alpha \beta )\} ^2}$$

$$ = 6{(\alpha  + \beta )^2}{\left[ {{{(\alpha  + \beta )}^2} - 2\alpha \beta  - \alpha \beta } \right]^2}$$

$$ = 6{\left( {{-\lambda  \over 3}} \right)^2}{\left[ {{{\left( {{-\lambda  \over 3}} \right)}^2} - 3\,.\,{-1 \over 3}} \right]^2}$$

$$ = 6 \times {{{\lambda ^2}} \over 9} \times \left[ {{{{\lambda ^2}} \over 9} + 1} \right]$$

$$ = 6 \times {{9} \over 9} \times {\left[ {{{9} \over 9} + 1} \right]^2}$$

$$ = 6 \times {\left( {{2}} \right)^2}$$

$$ = {{6 \times 4}} = 24$$

</details>

---

### Q92. (JEE MAIN 2022 · medium)

Let $$\alpha, \beta(\alpha>\beta)$$ be the roots of the quadratic equation $$x^{2}-x-4=0 .$$ If $$P_{n}=\alpha^{n}-\beta^{n}$$, $$n \in \mathrm{N}$$, then $$\frac{P_{15} P_{16}-P_{14} P_{16}-P_{15}^{2}+P_{14} P_{15}}{P_{13} P_{14}}$$ is equal to __________.


**Answer:** 16

<details><summary>Solution</summary>

$$\alpha$$ and $$\beta$$ are the roots of the quadratic equation $${x^2} - x - 4 = 0$$.

$$\therefore$$ $$\alpha$$ and $$\beta$$ are satisfy the given equation.

$${\alpha ^2} - \alpha  - 4 = 0$$

$$ \Rightarrow {\alpha ^{n + 1}} - {\alpha ^n} - 4{\alpha ^{n - 1}} = 0$$ ...... (1)

and $${\beta ^2} - \beta  - 4 = 0$$

$$ \Rightarrow {\beta ^{n + 1}} - {\beta ^n} - 4{\beta ^{n - 1}} = 0$$ ...... (2)

 Subtracting (2) from (1), we get,

$$({\alpha ^{n + 1}} - {\beta ^{n + 1}}) - ({\alpha ^n} - {\beta ^n}) - 4({\alpha ^{n - 1}} - {\beta ^{n - 1}}) = 0$$

$$ \Rightarrow {P_{n + 1}} - {P_n} - 4{P_{n - 1}} = 0$$

$$ \Rightarrow {P_{n + 1}} = {P_n} + 4{P_{n - 1}}$$

$$ \Rightarrow {P_{n + 1}} - {P_n} = 4{P_{n - 1}}$$

For $$n = 14$$, $${P_{15}} - {P_{14}} = 4{P_{13}}$$

For $$n = 15$$, $${P_{16}} - {P_{15}} = 4{P_{14}}$$

Now, $${{{P_{15}}{P_{16}} - {P_{14}}{P_{16}} - P_{15}^2 + {P_{14}}{P_{15}}} \over {{P_{13}}{P_{14}}}}$$

$$ = {{{P_{16}}({P_{15}} - {P_{14}}) - {P_{15}}({P_{15}} - {P_{14}})} \over {{P_{13}}{P_{14}}}}$$

$$ = {{({P_{15}} - {P_{14}})({P_{16}} - {P_{15}})} \over {{P_{13}}{P_{14}}}}$$

$$ = {{(4{P_{13}})(4{P_{14}})} \over {{P_{13}}{P_{14}}}}$$

$$ = 16$$

</details>

---

### Q93. (JEE MAIN 2022 · medium)

The sum of all real values of $$x$$ for which $$\frac{3 x^{2}-9 x+17}{x^{2}+3 x+10}=\frac{5 x^{2}-7 x+19}{3 x^{2}+5 x+12}$$ is equal to __________.


**Answer:** 6

<details><summary>Solution</summary>

$${{3{x^2} - 9x + 17} \over {{x^2} + 3x + 10}} = {{5{x^2} - 7x + 19} \over {3{x^2} + 5x + 12}}$$

$$ \Rightarrow {{3{x^2} - 9x + 17} \over {5{x^2} - 7x + 19}} = {{{x^2} + 3x + 10} \over {3{x^2} + 5x + 12}}$$

$${{ - 2{x^2} - 2x - 2} \over {5{x^2} - 7x + 19}} = {{ - 2{x^2} - 2x - 2} \over {3{x^2} + 5x + 12}}$$

Either $${x^2} + x + 1 = 0$$ or No real roots

$$ \Rightarrow 5{x^2} - 7x + 19 = 3{x^2} + 5x + 12$$

$$2{x^2} - 12x + 7 = 0$$

sum of roots = 6

</details>

---

### Q94. (JEE MAIN 2022 · hard)

If for some $$\mathrm{p}, \mathrm{q}, \mathrm{r} \in \mathbf{R}$$, not all have same sign, one of the roots of the equation $$\left(\mathrm{p}^{2}+\mathrm{q}^{2}\right) x^{2}-2 \mathrm{q}(\mathrm{p}+\mathrm{r}) x+\mathrm{q}^{2}+\mathrm{r}^{2}=0$$ is also a root of the equation $$x^{2}+2 x-8=0$$, then $$\frac{\mathrm{q}^{2}+\mathrm{r}^{2}}{\mathrm{p}^{2}}$$ is equal to ____________,


**Answer:** 272

<details><summary>Solution</summary>

Let roots of

 ![](https://app-content.cdn.examgoal.net/image/1l7nbuiql/3cbb58ae-c17d-4fc8-9ae2-606226e918d5/7db780d0-2c4f-11ed-9dc0-a1792fcc650d/file-1l7nbuiqm.png) 

$$\therefore$$ $$\alpha$$ + $$\beta$$ > 0 and $$\alpha$$$$\beta$$ > 0

Also, it has a common root with $${x^2} + 2x - 8 = 0$$

$$\therefore$$ The common root between above two equations is 4.

$$ \Rightarrow 16({p^2} + {q^2}) - 8q(p + r) + {q^2} + {r^2} = 0$$

$$ \Rightarrow (16{p^2} - 8pq + {q^2}) + (16{q^2} - 8qr + {r^2}) = 0$$

$$ \Rightarrow {(4p - q)^2} + {(4q - r)^2} = 0$$

$$ \Rightarrow q = 4p$$ and $$r = 16p$$

$$\therefore$$ $${{{q^2} + {r^2}} \over {{p^2}}} = {{16{p^2} + 256{p^2}} \over {{p^2}}} = 272$$

</details>

---

### Q95. (JEE MAIN 2022 · medium)

The number of distinct real roots of the equation $$x^{5}\left(x^{3}-x^{2}-x+1\right)+x\left(3 x^{3}-4 x^{2}-2 x+4\right)-1=0$$ is ______________.


**Answer:** 3

<details><summary>Solution</summary>

$${x^8} - {x^7} - {x^6} + {x^5} + 3{x^4} - 4{x^3} - 2{x^2} + 4x - 1 = 0$$

$$ \Rightarrow {x^7}(x - 1) - {x^5}(x - 1) + 3{x^3}(x - 1) - x({x^2} - 1) + 2x(1 - x) + (x - 1) = 0$$

$$ \Rightarrow (x - 1)({x^7} - {x^5} + 3{x^3} - x(x + 1) - 2x + 1) = 0$$

$$ \Rightarrow (x - 1)({x^7} - {x^5} + 3{x^3} - {x^2} - 3x + 1) = 0$$

$$ \Rightarrow (x - 1)({x^5}({x^2} - 1) + 3x({x^2} - 1) - 1({x^2} - 1)) = 0$$

$$ \Rightarrow (x - 1)({x^2} - 1)({x^5} + 3x - 1) = 0$$

$$\therefore$$ $$x = \, \pm \,1$$ are roots of above equation and $${x^5} + 3x - 1$$ is a monotonic term hence vanishs at exactly one value of x other than 1 or $$-$$1.

$$\therefore$$ 3 real roots.

</details>

---

### Q96. (JEE MAIN 2022 · medium)

The number of real solutions of the equation $${e^{4x}} + 4{e^{3x}} - 58{e^{2x}} + 4{e^x} + 1 = 0$$ is ___________.


**Answer:** 2

<details><summary>Solution</summary>

Dividing by e^{2x}

$${e^{2x}} + 4{e^x} - 58 + 4{e^{ - x}} + {e^{ - 2x}} = 0$$

$$ \Rightarrow {({e^x} + {e^{ - x}})^2} + 4({e^x} + {e^{ - x}}) - 60 = 0$$

Let $${e^x} + {e^{ - x}} = t \in [2,\infty )$$

$$ \Rightarrow {t^2} + 4t - 60 = 0$$

$$ \Rightarrow t = 6$$ is only possible solution

$${e^x} + {e^{ - x}} = 6 \Rightarrow {e^{2x}} - 6{e^x} + 1 = 0$$

Let $${e^x} = p$$,

$${p^2} - 6p + 1 = 0$$

$$ \Rightarrow p = {{3 + \sqrt 5 } \over 2}$$ or $${{3 - \sqrt 5 } \over 2}$$

So $$x = \ln \left( {{{3 + \sqrt 5 } \over 2}} \right)$$ or $$\ln \left( {{{3 - \sqrt 5 } \over 2}} \right)$$

</details>

---

### Q97. (JEE MAIN 2022 · hard)

Let $$\alpha$$, $$\beta$$ be the roots of the equation $${x^2} - 4\lambda x + 5 = 0$$ and $$\alpha$$, $$\gamma$$ be the roots of the equation $${x^2} - \left( {3\sqrt 2  + 2\sqrt 3 } \right)x + 7 + 3\lambda \sqrt 3  = 0$$, $$\lambda$$ > 0. If $$\beta  + \gamma  = 3\sqrt 2 $$, then $${(\alpha  + 2\beta  + \gamma )^2}$$ is equal to __________.


**Answer:** 98

<details><summary>Solution</summary>

$$\because$$ $$\alpha$$, $$\beta$$ are roots of x^{2} $$-$$ 4$$\lambda$$x + 5 = 0

$$\therefore$$ $$\alpha$$ + $$\beta$$ = 4$$\lambda$$ and $$\alpha$$$$\beta$$ = 5

Also, $$\alpha$$, $$\gamma$$ are roots of

$${x^2} - (3\sqrt 2  + 2\sqrt 3 )x + 7 + 3\sqrt 3 \lambda  = 0,\,\lambda  > 0$$

$$\therefore$$ $$\alpha  + \gamma  = 3\sqrt 2  + 2\sqrt 3 $$, $$\alpha \gamma  = 7 + 3\sqrt 3 \lambda $$

$$\because$$ $$\alpha$$ is common root

$$\therefore$$ $${\alpha ^2} - 4\lambda \,\,\alpha  + 5 = 0$$ ....... (i)

and $${\alpha ^2} - (3\sqrt 2  + 2\sqrt 3 )\alpha  + 7 + 3\sqrt 3 \lambda  = 0$$ ...... (ii)

From (i) - (ii) : we get $$\alpha  = {{2 + 3\sqrt 3 \lambda } \over {3\sqrt 2  + 2\sqrt 3  - 4\lambda }}$$

$$\because$$ $$\beta  + \gamma  = 3\sqrt 2 $$

$$\therefore$$ $$4\lambda  + 3\sqrt 2  + 2\sqrt 3  - 2\alpha  = 3\sqrt 2 $$

$$ \Rightarrow 3\sqrt 2  = 4\lambda  + 3\sqrt 2  + 2\sqrt 3  - {{4 + 6\sqrt 3 \lambda } \over {3\sqrt 2  + 2\sqrt 3  - 4\lambda }}$$

$$ \Rightarrow 8{\lambda ^2} + 3(\sqrt 3  + 2\sqrt 2 )\lambda  - 4 - 3\sqrt 6  = 0$$

$$\therefore$$ $$\lambda  = {{6\sqrt 2  - 3\sqrt 2  \pm \sqrt {9(11 - 4\sqrt 6 ) + 32(4 + 3\sqrt 6 )} } \over {16}}$$

$$\therefore$$ $$\lambda  = \sqrt 2 $$

$$\therefore$$ $${(\alpha  + 2\beta  + \gamma )^2} = {(\alpha  + \beta  + \beta  + \gamma )^2}$$

$$ = {(4\sqrt 2  + 3\sqrt 2 )^2}$$

$$ = {(7\sqrt 2 )^2} = 98$$

</details>

---

### Q98. (JEE MAIN 2022 · medium)

If the sum of all the roots of the equation 

$${e^{2x}} - 11{e^x} - 45{e^{ - x}} + {{81} \over 2} = 0$$ is $${\log _e}p$$, then p is equal to ____________.


**Answer:** 45

<details><summary>Solution</summary>

Given that

$$e^{2 x}-11 e^x-45 e^{-x}+\frac{81}{2}=0 $$

$$\Rightarrow  2 e^{3 x}-22 e^{2 x}-90+81 e^x=0 $$

$$\Rightarrow  2\left(e^x\right)^3-22\left(e^x\right)^2+81 e^x-90=0$$

Let $ e^x=y$

$$
\Rightarrow 2 y^3-22 y^2+81 y-90=0
$$

Product of roots $\left(y_1, y_2, y_3\right)$

$$
y_1 \cdot y_2 \cdot y_3=\frac{-(-90)}{2}=45
$$

Let $x_1, x_2$, and $x_3$ be roots of given equation

$$\Rightarrow e^{x_1} \cdot e^{x_2} \cdot e^{x_3}  = 45 $$

$$\Rightarrow e^{x_1+x_2+x_3}  =45$$

$$\Rightarrow x_1+x_2+x_3  =\log _e 45=\log _e p $$

$$\Rightarrow p  = 45$$

</details>

---

### Q99. (JEE MAIN 2022 · medium)

Let p and q be two real numbers such that p + q = 3 and p^{4} + q^{4} = 369. Then $${\left( {{1 \over p} + {1 \over q}} \right)^{ - 2}}$$ is equal to _________.


**Answer:** 4

<details><summary>Solution</summary>

$$\because$$ $$p + q = 3$$ ...... (i)

and $${p^4} + {q^4} = 369$$ ...... (ii)

$${\{ {(p + q)^2} - 2pq\} ^2} - 2{p^2}{q^2} = 369$$

or $${(9 - 2pq)^2} - 2{(pq)^2} = 369$$

or $${(pq)^2} - 18pq - 144 = 0$$

$$\therefore$$ $$pq =  - 6$$ or 24

But $$pq = 24$$ is not possible

$$\therefore$$ $$pq =  - 6$$

Hence, $${\left( {{1 \over p} + {1 \over q}} \right)^{ - 2}} = {\left( {{{pq} \over {p + q}}} \right)^2} = {( - 2)^2} = 4$$

</details>

---

### Q100. (JEE MAIN 2022 · medium)

The sum of the cubes of all the roots of the equation 

$${x^4} - 3{x^3} - 2{x^2} + 3x + 1 = 0$$ is _________.


**Answer:** 36

<details><summary>Solution</summary>

$${x^4} - 3{x^3} - {x^2} - {x^2} + 3x + 1 = 0$$

$$({x^2} - 1)({x^2} - 3x - 1) = 0$$

Let the root of $${x^2} - 3x - 1 = 0$$ be $$\alpha$$ and $$\beta$$ and other two roots of given equation are 1 and $$-$$1

So sum of cubes of roots

$$ = {1^3} + {( - 1)^3} + {\alpha ^3} + {\beta ^3}$$

$$ = {(\alpha  + \beta )^3} - 3\alpha \beta (\alpha  + \beta )$$

$$ = {(3)^3} - 3( - 1)(3)$$

$$ = 36$$

</details>

---

### Q101. (JEE ADVANCED 2022 · medium)

The product of all positive real values of $x$ satisfying the equation

$$
x^{\left(16\left(\log _{5} x\right)^{3}-68 \log _{5} x\right)}=5^{-16}
$$

is __________.


**Answer:** 1

<details><summary>Solution</summary>

Taking log to the base 5 on both sides

$\left(16\left(\log _{5} x\right)^{3}-68\left(\log _{5} x\right)\right)\left(\log _{5} x\right)=-16$

Let $\left(\log _{5} x\right)=t$

$16 t^{4}-68 t^{2}+16=0$

$$ \Rightarrow $$ $4 t^{4}-16 t^{2}-t^{2}+4=0$

$$ \Rightarrow $$ $\left(4 t^{2}-1\right)\left(t^{2}-4\right)=0$

$$ \Rightarrow $$ $t=\pm \frac{1}{2}, \pm 2$

So $\log _{5} x=\pm \frac{1}{2}$ or $\pm 2$

$\Rightarrow x=5^{\frac{1}{2}}, 5^{\frac{-1}{2}}, 5^{2}, 5^{-2}$

</details>

---

### Q102. (JEE MAIN 2021 · hard)

The numbers of pairs (a, b) of real numbers, such that whenever $$\alpha$$ is a root of the equation x^{2} + ax + b = 0, $$\alpha$$^{2} $$-$$ 2 is also a root of this equation, is :

A. 6
B. 2
C. 4
D. 8

**Answer:** A

<details><summary>Solution</summary>

Consider the equation x^{2} + ax + b = 0

If has two roots (not necessarily real $$\alpha$$ & $$\beta$$)

Either $$\alpha$$ = $$\beta$$ or $$\alpha$$ $$\ne$$ $$\beta$$

Case (1) If $$\alpha$$ = $$\beta$$, then it is repeated root. Given that $$\alpha$$^{2} $$-$$ 2 is also a root

So, $$\alpha$$ = $$\alpha$$^{2} $$-$$ 2 $$\Rightarrow$$ ($$\alpha$$ + 1)($$\alpha$$ $$-$$ 2) = 0

$$\Rightarrow$$ $$\alpha$$ = $$-$$1 or $$\alpha$$ = 2

When $$\alpha$$ = $$-$$1 then (a, b) = (2, 1)

$$\alpha$$ = 2 then (a, b) = ($$-$$4, 4)

Case (2) If $$\alpha$$ $$\ne$$ $$\beta$$

Then

(I) $$\alpha$$ = $$\alpha$$^{2} $$-$$ 2 and $$\beta$$ = $$\beta$$^{2} $$-$$ 2

Hence, (a, b) = ($$-$$($$\alpha$$ + $$\beta$$), $$\alpha$$$$\beta$$)

($$-$$1, $$-$$2)

(II) $$\alpha$$ = $$\beta$$^{2} $$-$$ 2 and $$\beta$$ = $$\alpha$$^{2} $$-$$ 2

Then $$\alpha$$ $$-$$ $$\beta$$ = $$\beta$$^{2} $$-$$ $$\alpha$$^{2} = ($$\beta$$ $$-$$ $$\alpha$$) ($$\beta$$ + $$\alpha$$)

Since $$\alpha$$ $$\ne$$ $$\beta$$ we get $$\alpha$$ + $$\beta$$ = $$\beta$$^{2} + $$\alpha$$^{2} $$-$$ 4

$$\alpha$$ + $$\beta$$ = ($$\alpha$$ + $$\beta$$)^{2} $$-$$ 2$$\alpha$$$$\beta$$ $$-$$ 4

Thus $$-$$1 = 1 $$-$$2 $$\alpha$$$$\beta$$ $$-$$ 4 which implies

$$\alpha$$$$\beta$$ = $$-$$1 Therefore (a, b) = ($$-$$($$\alpha$$ + $$\beta$$), $$\alpha$$$$\beta$$)

= (1, $$-$$1)

(III) $$\alpha$$ = $$\alpha$$^{2} $$-$$ 2 = $$\beta$$^{2} $$-$$ 2 and $$\alpha$$ $$\ne$$ $$\beta$$

$$\Rightarrow$$ $$\alpha$$ = $$-$$ $$\beta$$

Thus $$\alpha$$ = 2, $$\beta$$ = $$-$$2

$$\alpha$$ = $$-$$1, $$\beta$$ = 1

Therefore (a, b) = (0, $$-$$4) & (0, 1)

(IV) $$\beta$$ = $$\alpha$$^{2} $$-$$ 2 = $$\beta$$^{2} $$-$$ 2 and $$\alpha$$ $$\ne$$ $$\beta$$ is same as (III) Therefore we get 6 pairs of (a, b)

Which are (2, 1), ($$-$$4, 4), ($$-$$1, $$-$$2), (1, $$-$$1), (0, $$-$$4)

Option (a)

</details>

---

### Q103. (JEE MAIN 2021 · medium)

The sum of the roots of the equation 

$$x + 1 - 2{\log _2}(3 + {2^x}) + 2{\log _4}(10 - {2^{ - x}}) = 0$$, is :

A. log_{2} 14
B. log_{2} 11
C. log_{2} 12
D. log_{2} 13

**Answer:** B

<details><summary>Solution</summary>

$$x + 1 - 2{\log _2}(3 + {2^x}) + 2{\log _4}(10 - {2^{ - x}}) = 0$$

$${\log _2}({2^{x + 1}}) - {\log _2}{(3 + {2^x})^2} + {\log _2}(10 - {2^{ - x}}) = 0$$

$$lo{g_2}\left( {{{{2^{x + 1}}.(10 - {2^{ - x}})} \over {{{(3 + {2^x})}^2}}}} \right) = 0$$

$${{2({{10.2}^{ - x}} - 1)} \over {{{(3 + {2^x})}^2}}} = 1$$

$$ \Rightarrow {20.2^x} - 2 = 9 + {2^{2x}} + {6.2^x}$$

$$\therefore$$ $${({2^x})^2} - 14({2^x}) + 11 = 0$$

Roots are 2^{x_{1}} & 2^{x_{2}}

$$\therefore$$ 2^{x_{1}} . 2^{x_{2}} = 11

x_{1} + x_{2} = log_{2}(11)

</details>

---

### Q104. (JEE MAIN 2021 · easy)

cosec18$$^\circ$$ is a root of the equation :

A. x^{2} + 2x $$-$$ 4 = 0
B. 4x^{2} + 2x $$-$$ 1 = 0
C. x^{2} $$-$$ 2x + 4 = 0
D. x^{2} $$-$$ 2x $$-$$ 4 = 0

**Answer:** D

<details><summary>Solution</summary>

$$\cos ec18^\circ  = {1 \over {\sin 18^\circ }} = {4 \over {\sqrt 5  - 1}} = \sqrt 5  + 1$$

Let $$\cos ec18^\circ  = x = \sqrt 5  + 1$$

$$ \Rightarrow x - 1 = \sqrt 5 $$

Squaring both sides, we get

$${x^2} - 2x + 1 = 5$$

$$ \Rightarrow {x^2} - 2x - 4 = 0$$

</details>

---

### Q105. (JEE MAIN 2021 · medium)

The set of all values of K > $$-$$1, for which the equation $${(3{x^2} + 4x + 3)^2} - (k + 1)(3{x^2} + 4x + 3)(3{x^2} + 4x + 2) + k{(3{x^2} + 4x + 2)^2} = 0$$ has real roots, is :

A. $$\left( {1,{5 \over 2}} \right]$$
B. [2, 3)
C. $$\left[ { - {1 \over 2},1} \right)$$
D. $$\left( {{1 \over 2},{3 \over 2}} \right] - \{ 1\} $$

**Answer:** A

<details><summary>Solution</summary>

$${(3{x^2} + 4x + 3)^2} - (k + 1)(3{x^2} + 4x + 3)(3{x^2} + 4x + 2) + k{(3{x^2} + 4x + 2)^2} = 0$$

Let $$3{x^2} + 4x + 3 = a$$

and $$3{x^2} + 4x + 2 = b \Rightarrow b = a - 1$$

Given equation becomes

$$ \Rightarrow {a^2} - (k + 1)ab + k{b^2} = 0$$

$$ \Rightarrow a(a - kb) - b(a - kb) = 0$$

$$ \Rightarrow (a - kb)(a - b) = 0 \Rightarrow a = kb$$ or a = b (reject) $$\because$$ a = kb

$$ \Rightarrow 3{x^2} + 4x + 3 = k(3{x^2} + 4x + 2)$$

$$ \Rightarrow 3(k - 1){x^2} + 4(k - 1)x + (2k - 3) = 0$$ for real roots

D $$\ge$$ 0

$$ \Rightarrow 16{(k - 1)^2} - 4(3(k - 1))(2k - 3) \ge 0$$

$$ \Rightarrow 4(k - 1)\{ 4(k - 1) - 3(2k - 3)\}  \ge 0$$

$$ \Rightarrow 4(k - 1)\{  - 2k + 5\}  \ge 0$$

$$ \Rightarrow  - 4(k - 1)\{ 2k - 5\}  \ge 0$$

$$ \Rightarrow (k - 1)(2k - 5) \le 0$$

 ![](https://imagex.cdn.examgoal.net/1ktspksub/97cdca85-848e-4d3b-bc2b-71c3b47b25ac/132e3530-1a1a-11ec-936d-39bc2204656a/file-1ktspksuc.jpeg) 

$$\therefore$$ $$k \in \left[ {1,{5 \over 2}} \right]$$

$$\therefore$$ $$k \ne 1$$

$$\therefore$$ $$k \in \left( {1,{5 \over 2}} \right]$$

</details>

---

### Q106. (JEE MAIN 2021 · medium)

Let $$\alpha  = \mathop {\max }\limits_{x \in R} \{ {8^{2\sin 3x}}{.4^{4\cos 3x}}\} $$ and $$\beta  = \mathop {\min }\limits_{x \in R} \{ {8^{2\sin 3x}}{.4^{4\cos 3x}}\} $$. If $$8{x^2} + bx + c = 0$$ is a quadratic equation whose roots are $$\alpha$$^{1/5} and $$\beta$$^{1/5}, then the value of c $$-$$ b is equal to :

A. 42
B. 47
C. 43
D. 50

**Answer:** A

<details><summary>Solution</summary>

$$\alpha  = \mathop {\max }\limits_{x \in R} \{ {8^{2\sin 3x}}{.4^{4\cos 3x}}\} $$

$$ = \max \{ {2^{6\sin 3x}}{.2^{8\cos 3x}}\} $$

$$ = max\{ {2^{6\sin 3x + 8\cos 3x}}\} $$

and $$\beta  = \min \{ {8^{2\sin 3x}}{.4^{4\cos 3x}}\}  = \min \{ {2^{6\sin 3x + 8\cos 3x}}\} $$

Now range of $$6sin3x + 8cos3x$$

$$ = \left[ { - \sqrt {{6^2} + {8^2}} , + \sqrt {{6^2} + {8^2}} } \right] = [ - 10,10]$$

$$\alpha$$ = 2^{10} & $$\beta$$ = 2^{$$-$$10}

So, $$\alpha$$^{1/5} = 2^{2} = 4

$$\Rightarrow$$ $$\beta$$^{1/5} = 2^{$$-$$2} = 1/4

quadratic 8x^{2} + bx + c = 0

$$ - {b \over 8} = {{17} \over 4}$$ $$ \Rightarrow $$ b = -34

$${c \over 8} = 1$$ $$ \Rightarrow $$ c = 8

$$ \therefore $$ c – b = 8 + 34 = 42

</details>

---

### Q107. (JEE MAIN 2021 · medium)

Let $$\alpha$$, $$\beta$$ be two roots of the 

equation x^{2} + (20)^{1/4}x + (5)^{1/2} = 0. Then $$\alpha$$^{8} + $$\beta$$^{8} is equal to

A. 10
B. 100
C. 50
D. 160

**Answer:** C

<details><summary>Solution</summary>

x^{2} + (20)^{1/4}x + (5)^{1/2} = 0

$$ \Rightarrow $$ x^{2} + $$\sqrt 5$$ = - (20)^{1/4}x

Squaring both sides, we get

$${\left( {{x^2} + \sqrt 5 } \right)^2} = \sqrt {20} {x^2}$$

$$ \Rightarrow $$ x^{4} = $$-$$5 $$\Rightarrow$$ x^{8} = 25

$$ \Rightarrow $$ $$\alpha$$^{8} + $$\beta$$^{8} = 50

</details>

---

### Q108. (JEE MAIN 2021 · medium)

If [x] be the greatest integer less than or equal to x, 

then $$\sum\limits_{n = 8}^{100} {\left[ {{{{{( - 1)}^n}n} \over 2}} \right]} $$ is equal to :

A. 0
B. 4
C. $$-$$2
D. 2

**Answer:** B

<details><summary>Solution</summary>

$$\sum\limits_{n = 8}^{100} {\left[ {{{{{( - 1)}^n}n} \over 2}} \right]} $$

= [4] + [-4.5] + [5] + [-5.5] + [6] +..... + [-49.5] + [50]

= 4 - 5 + 5 - 6 + 6 ......-50 + 50

 = 4

</details>

---

### Q109. (JEE MAIN 2021 · easy)

The number of real solutions of the equation, x^{2} $$-$$ |x| $$-$$ 12 = 0 is :

A. 2
B. 3
C. 1
D. 4

**Answer:** A

<details><summary>Solution</summary>

|x|^{2} $$-$$ |x| $$-$$ 12 = 0

$$ \Rightarrow $$ (|x| + 3)(|x| $$-$$ 4) = 0

$$ \Rightarrow $$ |x| = 4 

$$\Rightarrow$$ x = $$\pm$$4

</details>

---

### Q110. (JEE MAIN 2021 · medium)

The number of real roots of the equation $${e^{6x}} - {e^{4x}} - 2{e^{3x}} - 12{e^{2x}} + {e^x} + 1 = 0$$ is :

A. 2
B. 4
C. 6
D. 1

**Answer:** A

<details><summary>Solution</summary>

$${e^{6x}} - {e^{4x}} - 2{e^{3x}} - 12{e^{2x}} + {e^x} + 1 = 0$$

$$ \Rightarrow {\left( {{e^{3x}} - 1} \right)^2} - {e^x}\left( {{e^{3x}} - 1} \right) = 12{e^{2x}}$$

$${\left( {{e^{3x}} - 1} \right)^2}\left( {{e^x} - {e^{ - x}} - {e^{ - 2x}}} \right) = 12$$

$$ \Rightarrow \underbrace {{e^x} - {e^{ - x}} - {e^{ - 2x}}}_{increa{\mathop{\rm sing}\nolimits} \,(let\,f(x))} = {{12} \over {\underbrace {{e^{3x}} - 1}_{decrea{\mathop{\rm sing}\nolimits} \,(let\,g(x))}}}$$

![](https://imagex.cdn.examgoal.net/1krwhy01u/03ac3c45-8431-41f0-b8a7-9234d9d18626/ed132a20-f496-11eb-9dc6-a7061d629865/file-1krwhy01v.png)
$$\Rightarrow$$ No. of real roots = 2

</details>

---

### Q111. (JEE MAIN 2021 · medium)

Let [x] denote the greatest integer less than or equal to x. Then, the values of x$$\in$$R satisfying the equation $${[{e^x}]^2} + [{e^x} + 1] - 3 = 0$$ lie in the interval :

A. $$\left[ {0,{1 \over e}} \right)$$
B. [log_{e}2, log_{e}3)
C. [1, e)
D. [0, log_{e}2)

**Answer:** D

<details><summary>Solution</summary>

$${[{e^x}]^2} + [{e^x} + 1] - 3 = 0$$

$$ \Rightarrow {[{e^x}]^2} + [{e^x}] + 1 - 3 = 0$$

Let $$[{e^x}] = t$$

$$ \Rightarrow {t^2} + t - 2 = 0$$

$$ \Rightarrow t =  - 2,1$$

$$[{e^x}] =  - 2$$ (Not possible)

or $$[{e^x}] = 1$$ $$\therefore$$ $$1 \le {e^x} < 2$$

$$ \Rightarrow \ln (1) \le x < \ln (2)$$

$$ \Rightarrow 0 \le x < \ln (2)$$

$$ \Rightarrow x \in [0,\ln 2)$$

</details>

---

### Q112. (JEE MAIN 2021 · hard)

If $$\alpha$$ and $$\beta$$ are the distinct roots of the equation $${x^2} + {(3)^{1/4}}x + {3^{1/2}} = 0$$, then the value of $${\alpha ^{96}}({\alpha ^{12}} - 1) + {\beta ^{96}}({\beta ^{12}} - 1)$$ is equal to :

A. 56 $$\times$$ 3^{25}
B. 56 $$\times$$ 3^{24}
C. 52 $$\times$$ 3^{24}
D. 28 $$\times$$ 3^{25}

**Answer:** C

<details><summary>Solution</summary>

As, $$({\alpha ^2} + \sqrt 3 ) =  - {(3)^{1/4}}.\alpha $$

$$ \Rightarrow ({\alpha ^4} + 2\sqrt 3 {\alpha ^2} + 3) = \sqrt 3 {\alpha ^2}$$ (On squaring)

$$\therefore$$ $$({\alpha ^4} + 3) = ( - )\sqrt 3 {\alpha ^2}$$

$$ \Rightarrow {\alpha ^8} + 6{\alpha ^4} + 9 = 3{\alpha ^4}$$ (Again squaring)

$$\therefore$$ $${\alpha ^8} + 3{\alpha ^4} + 9 = 0$$

$$ \Rightarrow {\alpha ^8} =  - 9 - 3{\alpha ^4}$$

(Multiply by $$\alpha$$^{4})

So, $${\alpha ^{12}} =  - 9{\alpha ^4} - 3{\alpha ^8}$$

$$\therefore$$ $${\alpha ^{12}} =  - 9{\alpha ^4} - 3( - 9 - 3{\alpha ^4})$$

$$ \Rightarrow {\alpha ^{12}} =  - 9{\alpha ^4} + 27 + 9{\alpha ^4}$$

Hence, $${\alpha ^{12}} = {(27)^2}$$

$$ \Rightarrow {({\alpha ^{12}})^8} = {(27)^8}$$

$$ \Rightarrow {\alpha ^{96}} = {(3)^{24}}$$

Similarly $${\beta ^{96}} = {(3)^{24}}$$

$$\therefore$$ $${\alpha ^{96}}({\alpha ^{12}} - 1) + {\beta ^{96}}({\beta ^{12}} - 1) = {(3)^{24}} \times 52$$

$$\Rightarrow$$ Option (3) is correct.

</details>

---

### Q113. (JEE MAIN 2021 · medium)

The value of $$3 + {1 \over {4 + {1 \over {3 + {1 \over {4 + {1 \over {3 + ....\infty }}}}}}}}$$ is equal to

A. 1.5 + $$\sqrt 3 $$
B. 2 + $$\sqrt 3 $$
C. 3 + 2$$\sqrt 3 $$
D. 4 + $$\sqrt 3 $$

**Answer:** A

<details><summary>Solution</summary>

Let $$x = 3 + {1 \over {4 + {1 \over {3 + {1 \over {4 + {1 \over {3 + ....\infty }}}}}}}}$$

So, $$x = 3 + {1 \over {4 + {1 \over x}}} = 3 + {1 \over {{{4x + 1} \over x}}}$$

$$ \Rightarrow (x - 3) = {x \over {(4x + 1)}}$$

$$ \Rightarrow (4x + 1)(x - 3) = x$$

$$ \Rightarrow 4{x^2} - 12x + x - 3 = x$$

$$ \Rightarrow 4{x^2} - 12x - 3 = 0$$

$$x = {{12 \pm \sqrt {{{(12)}^2} + 12 \times 4} } \over {2 \times 4}} = {{12 \pm \sqrt {12(16)} } \over 8}$$

$$ = {{12 \pm 4 \times 2\sqrt 3 } \over 8} = {{3 \pm 2\sqrt 3 } \over 2}$$

$$x = {3 \over 2} \pm \sqrt 3  = 1.5 \pm \sqrt 3 $$.

But only positive value is accepted

So, x = $$1.5 + \sqrt 3 $$

</details>

---

### Q114. (JEE MAIN 2021 · medium)

The value of $$4 + {1 \over {5 + {1 \over {4 + {1 \over {5 + {1 \over {4 + ......\infty }}}}}}}}$$ is :

A. 2 + $${2 \over 5}\sqrt {30} $$
B. 2 + $${4 \over {\sqrt 5 }}\sqrt {30} $$
C. 5 + $${2 \over 5}\sqrt {30} $$
D. 4  + $${4 \over {\sqrt 5 }}\sqrt {30} $$

**Answer:** A

<details><summary>Solution</summary>

$$y = 4 + {1 \over {5 + {1 \over y}}}$$

$$ \Rightarrow y = 4 + {y \over {5y + 1}}$$

$$ \Rightarrow 5{y^2} - 20y - 4 = 0$$

$$ \Rightarrow y = {{20 \pm \sqrt {400 + 80} } \over {10}}$$

$$ \Rightarrow y = {{20 \pm 4\sqrt {30} } \over {10}},y > 0$$

$$ \therefore $$ $$y = {{10 + 2\sqrt {30} } \over 5}$$

</details>

---

### Q115. (JEE MAIN 2021 · medium)

Let $$\alpha$$ and $$\beta$$ be the roots of x^{2} $$-$$ 6x $$-$$ 2 = 0. If a_{n} = $$\alpha$$^{n} $$-$$ $$\beta$$^{n} for n $$ \ge $$ 1, then the value of $${{{a_{10}} - 2{a_8}} \over {3{a_9}}}$$ is :

A. 3
B. 2
C. 4
D. 1

**Answer:** B

<details><summary>Solution</summary>

Given, $$\alpha$$ and $$\beta$$ be the roots of $${x^2} - 6x - 2 = 0$$

$$\matrix{
   {\alpha  + \beta  = 6}  \cr 
   {\alpha \beta  =  - 2}  \cr 

 } $$

and $${\alpha ^2} - 6\alpha  - 2 = 0 \Rightarrow {\alpha ^2} - 2 = 6\alpha $$

$${\beta ^2} - 6\beta  - 2 = 0 \Rightarrow {\beta ^2} - 2 = 6\beta $$

$${{{a_{10}} - 2{a_8}} \over {3{a_9}}} = {{\left( {{\alpha ^{10}} - {\beta ^{10}}} \right) - 2\left( {{\alpha ^8} - {\beta ^8}} \right)} \over {3\left( {{\alpha ^9} - {\beta ^9}} \right)}}$$

$$ = {{\left( {{\alpha ^{10}} - 2{\alpha ^8}} \right) - \left( {{\beta ^{10}} - 2{\beta ^8}} \right)} \over {3\left( {{\alpha ^9} - {\beta ^9}} \right)}}$$

Now, $$ = {{{\alpha ^8}\left( {{\alpha ^2} - 2} \right) - {\beta ^8}\left( {{\beta ^2} - 2} \right)} \over {3\left( {{\alpha ^9} - {\beta ^9}} \right)}}$$

$$ = {{{\alpha ^8}(6\alpha ) - {\beta ^8}(6\beta )} \over {3\left( {{\alpha ^9} - {\beta ^9}} \right)}} = {{6\left( {{\alpha ^9} - {\beta ^9}} \right)} \over {3\left( {{\alpha ^9} - {\beta ^9}} \right)}} = {6 \over 3} = 2$$

</details>

---

### Q116. (JEE MAIN 2021 · easy)

The integer 'k', for which the inequality x^{2} $$-$$ 2(3k $$-$$ 1)x + 8k^{2} $$-$$ 7 > 0 is valid for every x in R, is :

A. 4
B. 2
C. 3
D. 0

**Answer:** C

<details><summary>Solution</summary>

$${x^2} - 2(3k - 1)x + 8{k^2} - 7 > 0$$

Now, D < 0

$$ \Rightarrow 4{(3k - 1)^2} - 4 \times 1 \times (8{k^2} - 7) < 0$$

$$ \Rightarrow 9{k^2} - 6k + 1 - 8{k^2} + 7 < 0$$

$$ \Rightarrow {k^2} - 6k + 8 < 0$$

$$ \Rightarrow (k - 4)(k - 2) < 0$$

2 < k < 4

then k = 3

</details>

---

### Q117. (JEE MAIN 2021 · medium)

Let p and q be two positive numbers such that p + q = 2 and p^{4}+q^{4} = 272. Then p and q are
roots of the equation :

A. x^{2} – 2x + 8 = 0
B. x^{2} - 2x + 136=0
C. x^{2} – 2x + 16 = 0
D. x^{2} – 2x + 2 = 0

**Answer:** C

<details><summary>Solution</summary>

$${p^2} + {q^2} = {(p + q)^2} - 2pq$$

$$ = 4 - 2pq$$

Now, $${\left( {{p^2} + {q^2}} \right)^2} = {p^4} + {q^4} + 2{p^2}{q^2}$$

$$ \Rightarrow {\left( {4 - 2pq} \right)^2} = 272 + 2{p^2}{q^2}$$

$$ \Rightarrow 16 + 4{p^2}{q^2} - 16pq = 272 + 2{p^2}{q^2}$$

$$ \Rightarrow 2{p^2}{q^2} - 16pq - 256 = 0$$

$$ \Rightarrow {p^2}{q^2} - 8pq - 128 = 0$$

$$ \Rightarrow (pq - 16)(pq + 8) = 0$$

$$ \Rightarrow pq = 16, - 8$$

Here, pq = - 8 is not possible as p and q are positive.

$$ \therefore $$ pq = 16

Now, the equation whose roots are p and q is

$${x^2} - 2x + 16 = 0$$

</details>

---

### Q118. (JEE MAIN 2021 · medium)

Let f(x) be a polynomial of degree 3 such that
 $$f(k) =  - {2 \over k}$$ for k = 2, 3, 4, 5. Then the value of 52 $$-$$ 10f(10) is equal to :


**Answer:** 26

<details><summary>Solution</summary>

$$k\,f(k) + 2 = \lambda (x - 2)(x - 3)(x - 4)(x - 5)$$ .... (1)

put x = 0

we get $$\lambda  = {1 \over {60}}$$

Now, put $$\lambda$$ in equation (1)

$$ \Rightarrow kf(k) + 2 = {1 \over {60}}(x - 2)(x - 3)(x - 4)(x - 5)$$

Put x = 10

$$ \Rightarrow 10f(10) + 2 = {1 \over {60}}(8)(7)(6)(5)$$

$$ \Rightarrow 52 - 10f(10) = 52 - 26 = 26$$

</details>

---

### Q119. (JEE MAIN 2021 · medium)

Let $$\lambda$$ $$\ne$$ 0 be in R. If $$\alpha$$ and $$\beta$$ are the roots of the equation x^{2} $$-$$ x + 2$$\lambda$$ = 0, and $$\alpha$$ and $$\gamma$$ are the roots of equation 3x^{2} $$-$$ 10x + 27$$\lambda$$ = 0, then $${{\beta \gamma } \over \lambda }$$ is equal to ____________.


**Answer:** 18

<details><summary>Solution</summary>

3$$\alpha$$^{2} $$-$$ 10$$\alpha$$ + 27$$\lambda$$ = 0 ..... (1)

$$\alpha$$^{2} $$-$$ $$\alpha$$ + 2$$\lambda$$ = 0 ...... (2)

(1) $$-$$ 3(2) gives

$$-$$7$$\alpha$$ + 21$$\lambda$$ = 0 $$\Rightarrow$$ $$\alpha$$ = 3$$\lambda$$

Put $$\alpha$$ = 3$$\lambda$$ in equation (1) we get

9$$\lambda$$^{2} $$-$$ 3$$\lambda$$ + 2$$\lambda$$ $$-$$ 0

9$$\lambda$$^{2} = $$\lambda$$ $$\Rightarrow$$ $$\lambda$$ = $${1 \over 9}$$ as $$\lambda$$ $$\ne$$ 0

Now, $$\alpha$$ = 3$$\lambda$$ $$\Rightarrow$$ $$\lambda$$ = $${1 \over 3}$$ 

$$\alpha$$ + $$\beta$$ = 1 $$\Rightarrow$$ $$\beta$$ = 2/3

$$\alpha$$ + $$\gamma$$ = $${10 \over 3}$$ $$\Rightarrow$$ $$\gamma$$ = 3

$${{\beta \gamma } \over \lambda } = {{{2 \over 3} \times 3} \over {{1 \over 9}}} = 18$$

</details>

---

### Q120. (JEE MAIN 2021 · medium)

The sum of all integral values of k (k $$\ne$$ 0) for which the equation $${2 \over {x - 1}} - {1 \over {x - 2}} = {2 \over k}$$ in x has no real roots, is ____________.


**Answer:** 66

<details><summary>Solution</summary>

$${2 \over {x - 1}} - {1 \over {x - 2}} = {2 \over k}$$

$$x \in R - \{ 1,2\} $$

$$ \Rightarrow k(2x - 4 - x + 1) = 2({x^2} - 3x + 2)$$

$$ \Rightarrow k(x - 3) = 2({x^2} - 3x + 2)$$

for x $$\ne$$ 3, $$k = 2\left( {x - 3 + {2 \over {x - 3}} + 3} \right)$$

$$x - 3 + {2 \over {x - 3}} \ge 2\sqrt 2 ,\forall x > 3$$

& $$x - 3 + {2 \over {x - 3}} \le  - 2\sqrt 2 ,\forall x <  - 3$$

$$ \Rightarrow 2\left( {x - 3 + {2 \over {x - 3}} + 3} \right) \in \left( { - \infty ,6 - 4\sqrt 2 } \right] \cup \left[ {6 + 4\sqrt 2 ,\infty } \right)$$

for no real roots

$$k \in (6 - 4\sqrt 2 ,6 + 4\sqrt 2 ) - \{ 0\} $$

Integral k$$\in$${1, 2 ..... 11}

Sum of k = 66

</details>

---

### Q121. (JEE MAIN 2021 · medium)

The number of real roots of the equation e^{4x} $$-$$ e^{3x} $$-$$ 4e^{2x} $$-$$ e^{x} + 1 = 0 is equal to ______________.


**Answer:** 2

<details><summary>Solution</summary>

t^{4} $$-$$ t^{3} $$-$$ 4t^{2} $$-$$ t + 1 = 0, e^{x} = t > 0

$$ \Rightarrow {t^2} - t - 4 - {1 \over t} + {1 \over {{t^2}}} = 0$$

$$ \Rightarrow {\alpha ^2} - \alpha  - 6 = 0,\alpha  = t + {1 \over t} \ge 2$$

$$ \Rightarrow \alpha  = 3, - 2$$ (reject)

$$ \Rightarrow t + {1 \over t} = 3$$

$$\Rightarrow$$ The number of real roots = 2

</details>

---

### Q122. (JEE MAIN 2021 · medium)

If a + b + c = 1, ab + bc + ca = 2 and abc = 3, then the value of a^{4} + b^{4} + c^{4} is equal to ______________.


**Answer:** 13

<details><summary>Solution</summary>

(a + b + c)^{2} = 1

$$ \Rightarrow $$ a^{2}
 + b^{2}
 + c^{2}
 + 2(ab + bc + ca) = 1

$$ \Rightarrow $$ a^{2} + b^{2}
 + c^{2} = – 3 ….(i)

$$ \Rightarrow $$ ab + bc + ca = 2 ….(ii)
 

Squaring of equation (ii),

$$ \Rightarrow $$ a^{2}b^{2}
 + b^{2}c^{2}
 + c^{2}a^{2}
 + 2(ab^{2}c + bc^{2}a + ca^{2}b) = 4

$$ \Rightarrow $$ a^{2}b^{2}
 + b^{2}c^{2}
 + c^{2}a^{2}
 + 2abc(a + b + c) = 4

$$ \Rightarrow $$ a^{2}b^{2}
 + b^{2}c^{2}
 + c^{2}a^{2}
 + 6 = 4

$$ \Rightarrow $$ a^{2}b^{2}
 + b^{2}c^{2}
 + c^{2}a^{2} = – 2 ….(iii)
 

Squaring of equation (i),

$$ \Rightarrow $$ a^{4}
 + b^{4}
 + c^{4}
 + 2(a^{2}b^{2}
 + b^{2}c^{2}
 + c^{2}a^{2}) = 9

$$ \Rightarrow $$ a^{4}
 + b^{4}
 + c^{4} – 4 = 9

$$ \Rightarrow $$ a^{4}
 + b^{4}
 + c^{4}
 = 13

</details>

---

### Q123. (JEE MAIN 2021 · medium)

If $$\alpha$$, $$\beta$$ are roots of the equation $${x^2} + 5(\sqrt 2 )x + 10 = 0$$, $$\alpha$$ > $$\beta$$ and $${P_n} = {\alpha ^n} - {\beta ^n}$$ for each positive integer n, then the value of $$\left( {{{{P_{17}}{P_{20}} + 5\sqrt 2 {P_{17}}{P_{19}}} \over {{P_{18}}{P_{19}} + 5\sqrt 2 P_{18}^2}}} \right)$$ is equal to _________.


**Answer:** 1

<details><summary>Solution</summary>

$${x^2} + 5\sqrt 2 x + 10 = 0$$

& $${P_n} = {\alpha ^n} - {\beta ^n}$$ (Given)

Now, $${{{{P_{17}}{P_{20}} + 5\sqrt 2 {P_{17}}{P_{19}}} \over {{P_{18}}{P_{19}} + 5\sqrt 2 P_{18}^2}}}$$ = $${{{{P_{17}}({P_{20}} + 5\sqrt 2 {P_{19}})} \over {{P_{18}}({P_{19}} + 5\sqrt 2 P_{18}^{})}}}$$

$${{{P_{17}}({\alpha ^{20}} - {\beta ^{20}} + 5\sqrt 2 ({\alpha ^{19}} - {\beta ^{19}}))} \over {{P_{18}}({\alpha ^{19}} - {\beta ^{19}} + 5\sqrt 2 ({\alpha ^{18}} - {\beta ^{18}}))}}$$

$${{{P_{17}}({\alpha ^{19}}(\alpha  + 5\sqrt 2 ) - {\beta ^{19}}(\beta  + 5\sqrt 2 ))} \over {{P_{18}}({\alpha ^{18}}(\alpha  + 5\sqrt 2 ) - {\beta ^{18}}(\beta  + 5\sqrt 2 ))}}$$

Since, $$\alpha  + 5\sqrt 2  =  - 10/\alpha $$ ..... (1)

& $$\beta  + 5\sqrt 2  =  - 10/\beta $$ ....... (2)

Now, put there values in above expression $$ =  - {{10{P_{17}}{P_{18}}} \over { - 10{P_{18}}{P_{17}}}} = 1$$

</details>

---

### Q124. (JEE MAIN 2021 · medium)

Let $$\alpha$$ and $$\beta$$ be two real numbers such that $$\alpha$$ + $$\beta$$ = 1 and $$\alpha$$$$\beta$$ = $$-$$1. Let p_{n} = ($$\alpha$$)^{n} + ($$\beta$$)^{n}, p_{n$$-$$1} = 11 and p_{n+1} = 29 for some integer n $$ \ge $$ 1. Then, the value of p$$_n^2$$ is ___________.


**Answer:** 324

<details><summary>Solution</summary>

Given, $$\alpha$$ + $$\beta$$ = 1, $$\alpha$$$$\beta$$ = $$-$$ 1

$$ \therefore $$ Quadratic equation with roots $$\alpha$$, $$\beta$$ is x^{2} $$-$$ x $$-$$ 1 = 0

$$ \Rightarrow $$ $$\alpha$$^{2} = $$\alpha$$ + 1

Multiplying both sides by $$\alpha$$^{n$$-$$1}

$$\alpha$$^{n$$+$$1} = $$\alpha$$^{n} + $$\alpha$$^{n$$-$$1} ......(1)

Similarly,

$$\beta$$^{n + 1} = $$\beta$$^{n} + $$\beta$$^{n + 1} ..... (2)

Adding (1) & (2)

$${\alpha ^{n + 1}} + {\beta ^{n + 1}} = ({\alpha ^n} + {\beta ^n}) + ({\alpha ^{n - 1}} + {\beta ^{n - 1}})$$

$$ \Rightarrow $$ P_{n+1} = P_{n} + P_{n$$-$$1}

$$ \Rightarrow $$ 29 = P_{n} + 11 (Given, P_{n + 1} = 29, P_{n $$-$$ 1} = 11)

$$ \Rightarrow $$ P_{n} = 18

$$ \therefore $$ $$P_n^2$$ = 18^{2} = 324

</details>

---

### Q125. (JEE MAIN 2021 · medium)

The sum of 162^{th} power of the roots of the equation x^{3} $$-$$ 2x^{2} + 2x $$-$$ 1 = 0 is ________.


**Answer:** 3

<details><summary>Solution</summary>

x^{3} $$-$$ 2x^{2} + 2x $$-$$ 1 = 0

x = 1 satisfying the equation

$$ \therefore $$ x $$-$$ 1 is factor of 

x^{3} $$-$$ 2x^{2} + 2x $$-$$ 1

= (x $$-$$ 1) (x^{2} $$-$$ x + 1) = 0

x = 1, $${{1 + i\sqrt 3 } \over 2},{{1 - i\sqrt 3 } \over 2}$$

x = 1, $$-$$ $$\omega$$^{2}, $$-$$$$\omega$$

Sum of 162^{th} power of roots

= (1)^{162} + ($$-$$$$\omega$$^{2})^{162} + ($$-$$$$\omega$$)^{162}

= 1 + ($$\omega$$)^{324} + ($$\omega$$)^{162}

= 1 + 1 + 1 = 3

</details>

---

### Q126. (JEE MAIN 2021 · medium)

The number of the real roots of the equation $${(x + 1)^2} + |x - 5| = {{27} \over 4}$$ is ________.


**Answer:** 2

<details><summary>Solution</summary>

When $$x > 5$$

$${(x + 1)^2} + (x - 5) = {{27} \over 4}$$

$$ \Rightarrow {x^2} + 3x - 4 = {{27} \over 4}$$

$$ \Rightarrow {x^2} + 3x - {{43} \over 4} = 0$$

$$ \Rightarrow 4{x^2} + 12x - 43 = 0$$

$$x = {{ - 12 \pm \sqrt {144 + 688} } \over 8}$$

$$x = {{ - 12 \pm \sqrt {832} } \over 8} = {{ - 12 \pm 28.8} \over 8}$$

$$ = {{ - 3 + 7.2} \over 2}$$

$$ = {{ - 3 + 7.2} \over 2},{{ - 3 - 7.2} \over 2}$$ 

= 2.1, -5.1 [ both are rejected as x should be > 5 ]

(Therefore no solution)

For $$x \le 5$$

$${(x + 1)^2} - (x - 5) = {{27} \over 4}$$

$${x^2} + x + 6 - {{27} \over 4} = 0$$

$$4{x^2} + 4x - 3 = 0$$

$$x = {{ - 4 \pm \sqrt {16 + 48} } \over 8}$$

$$x = {{ - 4 \pm 8} \over 8} \Rightarrow x =  - {{12} \over 8},{4 \over 8}$$

$$ \therefore $$ So, the equation have two real roots.

</details>

---

### Q127. (JEE ADVANCED 2021 · medium)

For x $$\in$$ R, the number of real roots of the equation $$3{x^2} - 4\left| {{x^2} - 1} \right| + x - 1 = 0$$ is ________.


**Answer:** 4

<details><summary>Solution</summary>

Given,

$$3{x^2} - 4\left| {{x^2} - 1} \right| + x - 1 = 0$$ .... (i)

 ![](https://app-content.cdn.examgoal.net/image/1kxxgupyn/f3e83ccd-4d6a-4a72-ae5f-b76d08b79bf0/bda5d7f0-6be8-11ec-9d38-9bb0736ec41a/file-1kxxgupyo.png)
For $$-$$1 $$\le$$ x $$\le$$ 1 i.e., x$$\in$$[$$-$$1, 1]

From Eq. (i), we get

$$3{x^2} - 4( - {x^2} + 1) + x - 1 = 0$$

$$ \Rightarrow 3{x^2} + 4{x^2} - 4 + x - 1 = 0$$

$$ \Rightarrow 7{x^2} + x - 5 = 0$$

$$ \Rightarrow x = {{ - 1 \pm \sqrt {1 + 140} } \over {(2 \times 7)}}$$

Here, both values of x are acceptable.

For | x | > | i.e. x $$\in$$($$-$$ $$\infty$$, $$-$$1) $$\cup$$ (1, $$\infty$$)

From Eq. (i), we get

$$3{x^2} - 4({x^2} - 1) + x - 1 = 0$$

$$ \Rightarrow {x^2} - x - 3 = 0$$

$$ \Rightarrow x = {{1 \pm \sqrt {1 + 12} } \over 2}$$

Again here, both values of x are acceptable.

Hence, total number of solutions is 4.

</details>

---

### Q128. (JEE MAIN 2020 · easy)

If $$\alpha $$ and $$\beta $$ are the roots of the equation

2x(2x + 1) = 1, then $$\beta $$ is equal to :

A. $$ - 2\alpha \left( {\alpha  + 1} \right)$$
B. $$ 2\alpha \left( {\alpha  + 1} \right)$$
C. $$2{\alpha ^2}$$
D. $$ 2\alpha \left( {\alpha  - 1} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$$\alpha $$ and
$$\beta $$ are the roots of the equation

4x^{2} + 2x – 1 = 0.

$$ \therefore $$ $$\alpha $$ + $$\beta $$ = $$ - {1 \over 2}$$

$$ \Rightarrow $$ -1 = 2$$\alpha $$ + 2$$\beta $$

and 4$$\alpha $$^{2} + 2$$\alpha $$ - 1 = 0

$$ \Rightarrow $$ 4$$\alpha $$^{2} + 2$$\alpha $$ + 2$$\alpha $$ + 2$$\beta $$ = 0

$$ \Rightarrow $$ $$\beta $$ = $$ - 2\alpha \left( {\alpha  + 1} \right)$$

</details>

---

### Q129. (JEE MAIN 2020 · medium)

If $$\alpha $$ and $$\beta $$ be two roots of the equation
 x^{2} – 64x + 256 = 0. Then the value of

$${\left( {{{{\alpha ^3}} \over {{\beta ^5}}}} \right)^{1/8}} + {\left( {{{{\beta ^3}} \over {{\alpha ^5}}}} \right)^{1/8}}$$ is :

A. 1
B. 3
C. 2
D. 4

**Answer:** C

<details><summary>Solution</summary>

x^{2} – 64x + 256 = 0

$$\alpha $$ + $$\beta $$ = 64, $$\alpha $$$$\beta $$ = 256

$${\left( {{{{\alpha ^3}} \over {{\beta ^5}}}} \right)^{1/8}} + {\left( {{{{\beta ^3}} \over {{\alpha ^5}}}} \right)^{1/8}}$$

= $${{{\alpha ^{{3 \over 8}}}} \over {{\beta ^{{5 \over 8}}}}} + {{{\beta ^{{3 \over 8}}}} \over {{\alpha ^{{5 \over 8}}}}}$$

= $${{\alpha  + \beta } \over {{{\left( {\alpha \beta } \right)}^{{5 \over 8}}}}}$$

= $${{64} \over {{{\left( {256} \right)}^{{5 \over 8}}}}}$$

= 2

</details>

---

### Q130. (JEE MAIN 2020 · medium)

If $$\alpha $$ and $$\beta $$ are the roots of the equation,

7x^{2} – 3x – 2 = 0, then the value of

$${\alpha  \over {1 - {\alpha ^2}}} + {\beta  \over {1 - {\beta ^2}}}$$ is equal to :

A. $${1 \over {24}}$$
B. $${{27} \over {32}}$$
C. $${{27} \over {16}}$$
D. $${3 \over 8}$$

**Answer:** C

<details><summary>Solution</summary>

Given, 7x^{2} – 3x – 2 = 0

$$ \therefore $$ $$\alpha $$ + $$\beta $$ = $${3 \over 7}$$

$$\alpha $$$$\beta $$ = - $${2 \over 7}$$

$${\alpha  \over {1 - {\alpha ^2}}} + {\beta  \over {1 - {\beta ^2}}}$$

= $${{\alpha  + \beta  - \alpha \beta \left( {\alpha  + \beta } \right)} \over {1 - {\alpha ^2} - {\beta ^2} + {\alpha ^2}{\beta ^2}}}$$

= $${{{3 \over 7} + {2 \over 7}\left( {{3 \over 7}} \right)} \over {1 - {{\left( {\alpha  + \beta } \right)}^2} + 2\alpha \beta  + {{\left( { - {2 \over 7}} \right)}^2}}}$$

= $${{{3 \over 7} + {2 \over 7}\left( {{3 \over 7}} \right)} \over {1 - {{\left( {{3 \over 7}} \right)}^2} + 2\left( { - {2 \over 7}} \right) + {{\left( { - {2 \over 7}} \right)}^2}}}$$

= $${{27} \over {16}}$$

</details>

---

### Q131. (JEE MAIN 2020 · easy)

The product of the roots of the 
equation 9x^{2} - 18|x| + 5 = 0 is :

A. $${{5} \over {9}}$$
B. $${{5} \over {27}}$$
C. $${{25} \over {81}}$$
D. $${{25} \over {9}}$$

**Answer:** C

<details><summary>Solution</summary>

$$9{x^2} - 18\left| x \right| + 5 = 0$$

$$ \Rightarrow $$ $$9{x^2} - 15\left| x \right| - 3\left| x \right| + 5 = 0$$ ($$ \because $$ x^{2} = $${\left| x \right|^2}$$)

$$ \Rightarrow $$ $$3\left| x \right|(3\left| x \right| - 5) - (3\left| x \right| - 5) = 0$$

$$ \Rightarrow $$$$\left| x \right| = {1 \over 3},\,{5 \over 3}$$

$$ \Rightarrow $$ $$x =  \pm {1 \over 3}, \pm \,{5 \over 3}$$

$$ \therefore $$ Product of roots 

= $$\left( \frac{1}{3} \right)  \left( -\frac{1}{3} \right)  \left( \frac{5}{3} \right)  \left( -\frac{5}{3} \right)  $$
= $${{25} \over {81}}$$

</details>

---

### Q132. (JEE MAIN 2020 · medium)

Let $$\lambda  \ne 0$$  be in R. If $$\alpha $$ and $$\beta $$ are the roots of the 
equation, x^{2} - x + 2$$\lambda $$ = 0 and $$\alpha $$ and $$\gamma $$ are the roots of 
the equation, $$3{x^2} - 10x + 27\lambda  = 0$$, then $${{\beta \gamma } \over \lambda }$$  is equal to:

A. 36
B. 9
C. 27
D. 18

**Answer:** D

<details><summary>Solution</summary>

$$\alpha $$ and $$\beta $$ are the roots of the 
equation x^{2} - x + 2$$\lambda $$ = 0 .....(1)

$$ \therefore $$ $$\alpha  + \beta  = 1,\,\alpha \beta  = 2\lambda $$

$$\alpha $$ and $$\gamma $$ are the roots of 
the equation, $$3{x^2} - 10x + 27\lambda  = 0$$ ......(2)

$$ \therefore $$ $$\alpha  + \gamma $$ = $${{10} \over 3}$$, $$\alpha \gamma $$ = $${{27\lambda } \over 3}$$ = 9$$\lambda $$

Multiplying equation (1) by 3 and subtracting form equation (2) we get

-7x + 21$$\lambda $$ = 0

$$ \Rightarrow $$ x = 3$$\lambda $$

$$ \therefore $$ $$\alpha $$ = 3$$\lambda $$

As $$\alpha $$ is root of equation (1) so

$$\alpha $$^{2} - $$\alpha $$ +  2$$\lambda $$ = 0

$$ \Rightarrow $$ 9$$\lambda $$^{2} - 3$$\lambda $$ +  2$$\lambda $$ = 0

$$ \Rightarrow $$ $$\lambda $$ = $${1 \over 9}$$

$$ \Rightarrow $$ $$\alpha $$ = 3$$ \times $$ $${1 \over 9}$$ = $${1 \over 3}$$

Also $$\alpha \beta  = 2\lambda $$ = $${2 \over 9}$$

$$ \Rightarrow $$ $$\beta $$ = $${2 \over 3}$$

Also $$\alpha \gamma $$  = 9$$\lambda $$ = 9$$ \times $$ $${1 \over 9}$$ = 1

$$ \Rightarrow $$ $$\gamma $$ = 3

$$ \therefore $$ $${{\beta \gamma } \over \lambda }$$ = $${{{2 \over 3}.3} \over {{1 \over 9}}}$$ = 18

</details>

---

### Q133. (JEE MAIN 2020 · medium)

Let $$\alpha $$ and $$\beta $$ be the roots of x^{2} - 3x + p=0 and $$\gamma $$ and $$\delta $$ be the roots of x^{2} - 6x + q = 0. If $$\alpha, \beta, \gamma, \delta $$
form a geometric progression.Then ratio (2q + p) : (2q - p) is:

A. 9 : 7
B. 5 : 3
C. 3 : 1
D. 33 :31

**Answer:** A

<details><summary>Solution</summary>

$$\alpha $$ and $$\beta $$ are the roots of x^{2} $$-$$ 3x + p = 0

$$ \therefore $$ $$\alpha $$ + $$\beta $$ = 3 and $$\alpha \beta $$ = p

$$\gamma $$ and $$\delta $$ are the roots of x^{2} $$-$$ 6x + q = 0

$$ \therefore $$ $$\gamma $$ + $$\delta $$ = 6 and $$\gamma \delta $$ = q

Given that, $$\alpha $$, $$\beta $$, $$\gamma $$, $$\delta $$ are in G.P.

$$ \therefore $$ Let $$\alpha $$ = a, $$\beta $$ = ar, $$\gamma $$ = ar^{2} and $$\delta $$ = ar^{3}

As $$\alpha $$ + $$\beta $$ = 3

$$ \Rightarrow $$ a + ar = 3

$$ \Rightarrow $$ a(1 + r) = 3 ...(1)

Also $$\gamma $$ + $$\delta $$ = 6

$$ \Rightarrow $$ ar^{2} + ar^{3} = 6

$$ \Rightarrow $$ ar^{2} (1 + r) = 6 ... (2)

Dividing (2) by (1),

r^{2} = 2

$$ \Rightarrow r = \sqrt 2 $$

$$ \therefore $$ $$a = {3 \over {1 + \sqrt 2 }}$$

So, $$\alpha  = {3 \over {1 + \sqrt 2 }}$$, $$\beta  = {{3\sqrt 2 } \over {1 + \sqrt 2 }}$$, $$\gamma  = {{3 \times 2} \over {1 + \sqrt 2 }}$$, $$\delta  = {{3(2\sqrt {2)} } \over {1 + \sqrt 2 }}$$

$$ \therefore $$ $$p = \alpha \beta  = {{9\sqrt 2 } \over {{{\left( {1 + \sqrt 2 } \right)}^2}}}$$

and $$q = \gamma \delta  = {{36\sqrt 2 } \over {{{\left( {1 + \sqrt 2 } \right)}^2}}}$$

Now, $${{2q + p} \over {2q - p}}$$

$$ = {{{{72\sqrt 2 } \over {{{\left( {1 + \sqrt 2 } \right)}^2}}} + {{9\sqrt 2 } \over {{{\left( {1 + \sqrt 2 } \right)}^2}}}} \over {{{72\sqrt 2 } \over {{{\left( {1 + \sqrt 2 } \right)}^2}}} - {{9\sqrt 2 } \over {{{\left( {1 + \sqrt 2 } \right)}^2}}}}}$$

$$ = {{72\sqrt 2  + 9\sqrt 2 } \over {72\sqrt 2  - 9\sqrt 2 }}$$

$$ = {{81} \over {63}}$$

$$ = {9 \over 7}$$

</details>

---

### Q134. (JEE MAIN 2020 · medium)

Let [t] denote the greatest integer $$ \le $$ t. Then the equation in x,

[x]^{2} + 2[x+2] - 7 = 0 has :

A. no integral solution.
B. exactly two solutions.
C. exactly four integral solutions.
D. infinitely many solutions.

**Answer:** D

<details><summary>Solution</summary>

$${[x]^2} + 2[x + 2] - 7 = 0$$

$$ \Rightarrow $$ $${[x]^2} + 2[x]  + 4 - 7 = 0$$

Using the property [x + n] = [x] + n ; n $$ \in $$ I

$$ \Rightarrow $$ $${[x]^2} + 2[x] - 3 = 0$$

let [x] = y

$${y^2} + 3y - y - 3 = 0$$

$$ \Rightarrow $$ $$(y - 1)(y + 3) = 0$$

$$[x] = 1\,or\,[x] =  - 3$$

$$ \therefore $$ $$x \in \left[ {1,2} \right)\,\& \, \in \left[ { - 3, - 2} \right)$$

</details>

---

### Q135. (JEE MAIN 2020 · medium)

The set of all real values of $$\lambda $$ for which the
quadratic equations, 
($$\lambda $$^{2}
 + 1)x^{2}
 – 4$$\lambda $$x + 2 = 0
always have exactly one root in the interval
(0, 1) is :

A. (–3, –1)
B. (2, 4]
C. (0, 2)
D. (1, 3]

**Answer:** D

<details><summary>Solution</summary>

Given quadratic equation,

$$({\lambda ^2} + 1){x^2} - 4\lambda x + 2 = 0$$

Here coefficient of x^{2} is ($$\lambda $$^{2} + 1) which is always positive. So quadratic equation is upward parabola.

![](https://imagex.cdn.examgoal.net/1kk1kdnqq/2605942f-0ad2-47fa-bcc5-943d306c530c/a2fcb520-58fe-11eb-9b14-c18ca6002bd8/file-1kk1kdnqr-1760w.jpeg)

So, either f(0) < 0 and f(1) > 1

or f(0) > 0 and f(1) < 0

$$ \therefore $$ In both those cases,

f(0) f(1) $$ \le $$ 0

$$ \Rightarrow $$ 2($$\lambda $$^{2} $$-$$ 4$$\lambda $$ + 3) $$ \le $$ 0

$$ \Rightarrow $$ $$\lambda $$$$ \in $$ [1, 3]

At $$\lambda $$ = 1 :

Quadratic equation becomes

2x^{2} $$-$$ 4x + 2 = 0

$$ \Rightarrow $$ (x $$-$$ 1)^{2} = 0

$$ \Rightarrow $$ x = 1, 1

As both roots can't lie between (0, 1)

So, $$\lambda $$ = 1 can't be possible.

At $$\lambda $$ = 3 :

10x^{2} $$-$$ 12x + 2 = 0

$$ \Rightarrow $$ 5x^{2} $$-$$ 6x + 1 = 0

$$ \Rightarrow $$ (5x $$-$$ 1) (x $$-$$ 1) = 0

$$ \Rightarrow $$ x = 1, $${1 \over 5}$$

In the interval (0, 1) exactly one root $${1 \over 5}$$ present.

$$ \therefore $$ $$\lambda $$ $$ \in $$ (1, 3]

</details>

---

### Q136. (JEE MAIN 2020 · medium)

If $$\alpha $$ and $$\beta $$ are the roots of the equation

x^{2}
 + px + 2 = 0 and $${1 \over \alpha }$$ and $${1 \over \beta }$$ are the
 roots of
the equation 2x^{2}
 + 2qx + 1 = 0, then

$$\left( {\alpha  - {1 \over \alpha }} \right)\left( {\beta  - {1 \over \beta }} \right)\left( {\alpha  + {1 \over \beta }} \right)\left( {\beta  + {1 \over \alpha }} \right)$$ is equal to :

A. $${9 \over 4}\left( {9 - {q^2}} \right)$$
B. $${9 \over 4}\left( {9 + {q^2}} \right)$$
C. $${9 \over 4}\left( {9 - {p^2}} \right)$$
D. $${9 \over 4}\left( {9 + {p^2}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$\alpha $$ and $$\beta $$ are the roots of the 

equation
x^{2}
 + px + 2 = 0

$$ \therefore $$ $$\alpha  + \beta  =  - p,\,\alpha \beta  = 2$$

$${1 \over \alpha }$$ and $${1 \over \beta }$$ are the roots of
the 

equation 2x^{2}
 + 2qx + 1 = 0

$$ \therefore $$ $${1 \over \alpha } + {1 \over \beta } =  - q,\,{1 \over {\alpha \beta }} = {1 \over 2}$$

$$ \Rightarrow $$ $${{\alpha  + \beta } \over {\alpha \beta }} =  - q \Rightarrow {{ - p} \over 2} =  - q$$

$$ \Rightarrow p = 2q$$

$$\left( {\alpha  + {1 \over \beta }} \right)\left( {\beta  + {1 \over \alpha }} \right) = \alpha \beta  + {1 \over {\alpha \beta }} + 2$$ $$ = 2 + {1 \over 2} + 2 = {9 \over 2}$$

$$\left( {\alpha  - {1 \over \alpha }} \right)\left( {\beta  - {1 \over \beta }} \right) = \alpha \beta  + {1 \over {\alpha \beta }} - {\alpha  \over \beta } - {\beta  \over \alpha }$$

$$ = 2 + {1 \over 2} - \left[ {{{{\alpha ^2} + {\beta ^2}} \over {\alpha \beta }}} \right]$$$$

= {5 \over 2} - \left[ {{{{{\left( {\alpha  + \beta } \right)}^2} - 2\alpha \beta } \over {\alpha \beta }}} \right]$$

$$ = {5 \over 2} - \left[ {{{{p^2} - 4} \over 2}} \right]$$

$$ = {{9 - {p^2}} \over 2}$$

$$\left( {\alpha  - {1 \over \alpha }} \right)\left( {\beta  - {1 \over \beta }} \right)\left( {\alpha  + {1 \over \beta }} \right)\left( {\beta  + {1 \over \alpha }} \right) = \left( {{{9 - {p^2}} \over 2}} \right)\left( {{9 \over 2}} \right)$$

$$ = {9 \over 4}(9 - {p^2})$$

</details>

---

### Q137. (JEE MAIN 2020 · easy)

Let f(x) be a quadratic polynomial such that

f(–1) + f(2) = 0. If one of the roots of f(x) = 0

is 3, then its other root lies in :

A. (–3, –1)
B. (1, 3)
C. (–1, 0)
D. (0, 1)

**Answer:** C

<details><summary>Solution</summary>

Let the other root is $$\alpha $$.

$$ \therefore $$ f(x)

=

a(x

–

3)

(x

–

$$\alpha $$)

f(2) = a($$\alpha $$– 2)

f(–1) = 4a(1 + $$\alpha $$)

Given f(–1) + f(2) = 0

$$ \Rightarrow $$a($$\alpha $$ – 2 + 4 + 4$$\alpha $$) = 0

$$ \Rightarrow $$ 5$$\alpha $$ = -2      As a $$ \ne $$ 0

$$ \Rightarrow $$ $$\alpha $$ = $$-\frac{2}{5} $$ = - 0.4

$$ \therefore $$ $$\alpha $$ $$ \in $$ (–1, 0)

</details>

---

### Q138. (JEE MAIN 2020 · medium)

Let
$$\alpha $$ and
$$\beta $$ be the roots of the equation

5x^{2} + 6x – 2 = 0. If S_{n}
 =
$$\alpha $$^{n} +
$$\beta $$^{n}, n = 1, 2, 3....,
then :

A. 5S_{6}
 + 6S_{5}
 = 2S_{4}
B. 5S_{6}
 + 6S_{5}
 + 2S_{4} = 0
C. 6S_{6}
 + 5S_{5}
 + 2S_{4} = 0
D. 6S_{6}
 + 5S_{5}
 = 2S_{4}

**Answer:** A

<details><summary>Solution</summary>

$$\alpha $$ and
$$\beta $$ be the roots of the equation

5x^{2} + 6x – 2 = 0.

$$ \Rightarrow $$ 5$$\alpha $$^{2} + 6$$\alpha $$ - 2 = 0

$$ \Rightarrow $$ 5$$\alpha $$^{n + 2} + 6$$\alpha $$^{n + 2} - 2$$\alpha $$^{n} = 0  ......(1)

(By multiplying $$\alpha $$^{n})

Similarly 5$$\beta $$^{n + 2} + 6$$\beta $$^{n + 2} - 2$$\beta $$^{n} = 0  ......(2)

By adding (1) & (2)

5S_{n+2} + 6S_{n+1} – 2S_{n} = 0

For n = 4

5S_{6}
 + 6S_{5}
 = 2S_{4}

</details>

---

### Q139. (JEE MAIN 2020 · medium)

Let a, b $$ \in $$ R, a $$ \ne $$ 0 be such that the equation,
ax^{2} – 2bx + 5 = 0 has a repeated root $$\alpha $$, which
is also a root of the equation, x^{2} – 2bx – 10 = 0.
If $$\beta $$ is the other root of this equation, then
$$\alpha $$^{2} + $$\beta $$^{2} is equal to :

A. 28
B. 24
C. 26
D. 25

**Answer:** D

<details><summary>Solution</summary>

Roots of equation ax^{2}
– 2bx + 5 = 0 are $$\alpha $$, $$\alpha $$.

$$ \therefore $$ $$\alpha $$ + $$\alpha $$ = $${{2b} \over a}$$

$$ \Rightarrow $$ 2$$\alpha $$ = $${{2b} \over a}$$

$$ \Rightarrow $$ $$\alpha $$ = $${{b} \over a}$$ ....(1)

and $$\alpha $$^{2} = $${5 \over a}$$ ....(2)

From (1) and (2), we get

$${{{b^2}} \over {{a^2}}} = {5 \over a}$$

$$ \Rightarrow $$ b^{2} = 5a

$$\alpha $$, $$\beta $$ are the roots  of equation x^{2}
– 2bx – 10 = 0

$$ \therefore $$ $$\alpha $$ + $$\beta $$ = 2b

and $$\alpha $$$$\beta $$ = -10

As $$\alpha $$ is a root of the equation x^{2}
– 2bx – 10 = 0.

$$ \therefore $$ $$\alpha $$^{2} - 2b$$\alpha $$ - 10 = 0

$$ \Rightarrow $$ $${{{b^2}} \over {{a^2}}} - {{2{b^2}} \over a} - 10 = 0$$

$$ \Rightarrow $$ $${{5a} \over {{a^2}}} - {{10a} \over a} - 10 = 0$$

$$ \Rightarrow $$ $${5 \over a} - 10 - 10 = 0$$

$$ \Rightarrow $$ $$a$$ = $${1 \over 4}$$

$$ \Rightarrow $$ $${\alpha ^2}$$ = 20

$$\alpha $$$$\beta $$ = -10

$$ \Rightarrow $$$${\beta ^2}$$ = 5

$$ \therefore $$ $${\alpha ^2} + {\beta ^2}$$ = 20 + 5 = 25

</details>

---

### Q140. (JEE MAIN 2020 · medium)

The number of real roots of the equation,

e^{4x} + e^{3x} – 4e^{2x} + e^{x} + 1 = 0 is :

A. 1
B. 2
C. 3
D. 4

**Answer:** A

<details><summary>Solution</summary>

e^{4x} + e^{3x} – 4e^{2x} + e^{x} + 1 = 0

Dividing by e^{2x}, we get

e^{2x} + e^{x} - 4 + $${1 \over {{e^x}}}$$ + $${1 \over {{e^{2x}}}}$$ = 0

$$ \Rightarrow $$ $$\left( {{e^{2x}} + {1 \over {{e^{2x}}}}} \right) + \left( {{e^x} + {1 \over {{e^x}}}} \right)$$ - 4 = 0

$$ \Rightarrow $$ $${\left( {{e^x} + {1 \over {{e^x}}}} \right)^2} - 2$$ + $$\left( {{e^x} + {1 \over {{e^x}}}} \right)$$ - 4 = 0

Let $${{e^x} + {1 \over {{e^x}}} = z}$$

(z^{2}
– 2) + (z) – 4 = 0

$$ \Rightarrow $$ z^{2}
 + z – 6 = 0

$$ \Rightarrow $$ z = –3, 2

$$ \therefore $$ $${{e^x} + {1 \over {{e^x}}} = 2}$$

$$ \Rightarrow $$ (e^{x} – 1)^{2} = 0 $$ \Rightarrow $$ x = 0.

$$ \therefore $$ Number of real roots = 1

</details>

---

### Q141. (JEE MAIN 2020 · medium)

Let S be the set of all real roots of the equation,

3^{x}(3^{x} – 1) + 2 = |3^{x} – 1| + |3^{x} – 2|. Then S :

A. contains exactly two elements.
B. is an empty set.
C. is a singleton.
D. contains at least four elements.

**Answer:** C

<details><summary>Solution</summary>

Let 3^{x} = t ; t $$>$$ 0

t(t – 1) + 2 = |t – 1| + |t – 2|

t^{2} – t + 2 = |t – 1| + |t – 2|

**Case-I** : t $$<$$ 1

t^{2} – t + 2 = 1 – t + 2 – t

$$ \Rightarrow $$ t^{2} + 2 = 3 – t

$$ \Rightarrow $$ t^{2} + t – 1 = 0

$$ \Rightarrow $$ t = $${{ - 1 \pm \sqrt 5 } \over 2}$$

$$ \Rightarrow $$ t = $${{\sqrt 5  - 1} \over 2}$$ [ As t $$>$$ 0]

**Case-II** : 1 $$ \le $$ t $$<$$ 2

$$ \Rightarrow $$ t^{2} – t + 2 = t – 1 + 2 – t

$$ \Rightarrow $$ t^{2} – t + 1 = 0

D $$<$$ 0 so no real solution.

**Case-III** : t $$ \ge $$ 2

$$ \Rightarrow $$ t^{2} – t + 2 = t – 1 + t – 2

$$ \Rightarrow $$ t^{2} – 3t - 5 = 0 

$$ \Rightarrow $$ D $$<$$ 0 so no real solution.

</details>

---

### Q142. (JEE MAIN 2020 · medium)

Let $$\alpha  = {{ - 1 + i\sqrt 3 } \over 2}$$. 
If $$a = \left( {1 + \alpha } \right)\sum\limits_{k = 0}^{100} {{\alpha ^{2k}}} $$ and
 $$b = \sum\limits_{k = 0}^{100} {{\alpha ^{3k}}} $$, then a and b are the roots of the quadratic equation :

A. x^{2} + 101x + 100 = 0
B. x^{2} + 102x + 101 = 0
C. x^{2} – 102x + 101 = 0
D. x^{2} – 101x + 100 = 0

**Answer:** C

<details><summary>Solution</summary>

$$\alpha  = {{ - 1 + i\sqrt 3 } \over 2}$$ = $$\omega $$

$$a = \left( {1 + \alpha } \right)\sum\limits_{k = 0}^{100} {{\alpha ^{2k}}} $$

= $$\left( {1 + \omega } \right)\sum\limits_{k = 0}^{100} {{\omega ^{2k}}} $$

= $$\left( {1 + \omega } \right){{1\left( {1 - {{\left( {{\omega ^2}} \right)}^{101}}} \right)} \over {1 - {\omega ^2}}}$$

= $${{1 - {\omega ^{202}}} \over {1 - \omega }}$$

= $${{1 - \omega } \over {1 - \omega }}$$ = 1

$$b = \sum\limits_{k = 0}^{100} {{\alpha ^{3k}}} $$

= $$\sum\limits_{k = 0}^{100} {{\omega ^{3k}}} $$

= 101 [as $${\omega ^3}$$ = 1]

$$ \therefore $$ roots are 101 and 1

Then  equation is = x^{2}
 – 102x + 101 = 0

</details>

---

### Q143. (JEE MAIN 2020 · medium)

Let $$\alpha $$ and $$\beta $$ be the roots of the equation x^{2}
 - x - 1 = 0. 
If p_{k}
 = $${\left( \alpha  \right)^k} + {\left( \beta  \right)^k}$$
, k $$ \ge $$ 1, then which one
of the following statements is not true?

A. (p_{1} + p_{2} + p_{3} + p_{4} + p_{5}) = 26
B. p_{5} = 11
C. p_{3} = p_{5} – p_{4}
D. p_{5} = p_{2} · p_{3}

**Answer:** D

<details><summary>Solution</summary>

x^{2}
 - x - 1 = 0

$$ \therefore $$ $$\alpha $$^{2}
 - $$\alpha $$ - 1 = 0

$$ \Rightarrow $$ $$\alpha $$^{2} = $$\alpha $$ + 1

$$ \therefore $$ $$\alpha $$^{3} = $$\alpha $$^{2} + $$\alpha $$

= $$\alpha $$ + 1 + $$\alpha $$

= 2$$\alpha $$ + 1

Now $$\alpha $$^{4} = 2$$\alpha $$^{2} + $$\alpha $$

= 2($$\alpha $$ + 1) + $$\alpha $$

= 3$$\alpha $$ + 2

Now $$\alpha $$^{5} = 3$$\alpha $$^{2} + 2$$\alpha $$

= 3($$\alpha $$ + 1) + 2$$\alpha $$

= 5$$\alpha $$ + 3

Given p_{k}
 = $${\left( \alpha  \right)^k} + {\left( \beta  \right)^k}$$

$$ \therefore $$ p_{5} = $${\left( \alpha  \right)^5} + {\left( \beta  \right)^5}$$

= 5$$\alpha $$ + 3 + 5$$\beta $$ + 3

= 5($$\alpha $$ + $$\beta $$) + 6

= 5(1) + 6 [As $$\alpha $$ + $$\beta $$ = 1]

= 11

Now p_{2} · p_{3}

= ($$\alpha $$^{2} + $$\beta $$^{2}).($$\alpha $$^{3} + $$\beta $$^{3})

= ( $$\alpha $$ + 1 + $$\beta $$ + 1)(2$$\alpha $$ + 1 + 2$$\beta $$ + 1)

= ( $$\alpha $$ + $$\beta $$ + 2)(2($$\alpha $$ + $$\beta $$) + 2)

= (1 + 2)(2 + 2) = 12

$$ \therefore $$ p_{5} $$ \ne $$ p_{2} ·p_{3}

So option (D) is wrong.

</details>

---

### Q144. (JEE MAIN 2020 · medium)

Let $$\alpha $$ and $$\beta $$ be two real roots of the equation 
(k + 1)tan^{2}x - $$\sqrt 2 $$ . $$\lambda $$tanx = (1 - k), where k($$ \ne $$ - 1)
and $$\lambda $$ are real numbers. if tan^{2} ($$\alpha $$ + $$\beta $$) = 50, then a value of $$\lambda $$ is:

A. 5$$\sqrt 2 $$
B. 10
C. 5
D. 10$$\sqrt 2 $$

**Answer:** B

<details><summary>Solution</summary>

Let tan$$\alpha $$ and tan$$\beta $$ are the roots of

(k + 1)tan^{2}x - $$\sqrt 2 $$ . $$\lambda $$tanx - (1 - k) = 0

$$ \therefore $$ tan$$\alpha $$ + tan$$\beta $$ = $${{\sqrt 2 \lambda } \over {k + 1}}$$

and an$$\alpha $$.tan$$\beta $$ = $${{k - 1} \over {k + 1}}$$

Now tan($$\alpha $$ + $$\beta $$)

= $${{\tan \alpha  + \tan \beta } \over {1 - \tan \alpha \tan \beta }}$$

= $${{{{\lambda \sqrt 2 } \over {k + 1}}} \over {1 - {{k - 1} \over {k + 1}}}}$$

= $${{{\lambda \sqrt 2 } \over 2}}$$ = $${{\lambda  \over {\sqrt 2 }}}$$

Given $${{{{\lambda ^2}} \over 2}}$$ = 50

$$ \Rightarrow $$ $$\lambda $$ = 10

</details>

---

### Q145. (JEE MAIN 2020 · easy)

The least positive value of 'a' for which the
equation 

2x^{2} + (a – 10)x + $${{33} \over 2}$$
= 2a has real
roots is


**Answer:** 8

<details><summary>Solution</summary>

For real roots Discriminate $$ \ge $$ 0.

(a – 10)^{2}
– 4$$\left( {{{33} \over 2} - 2a} \right).2$$ $$ \ge $$ 0

$$ \Rightarrow $$ a^{2}
 + 100 – 20a – 132 + 16a $$ \ge $$ 0

$$ \Rightarrow $$ a
^{2}
– 4a – 32 $$ \ge $$ 0

$$ \Rightarrow $$ (a – 8) (a + 4) $$ \ge $$ 0

$$ \Rightarrow $$ a $$ \le $$ -4 $$ \cup $$ a $$ \ge $$ 8

$$ \therefore $$ least positive a = 8

</details>

---

### Q146. (JEE ADVANCED 2020 · medium)

Suppose a, b denote the distinct real roots of the quadratic polynomial x^{2} + 20x $$-$$ 2020 and suppose c, d denote the distinct complex roots of the quadratic polynomial x^{2} $$-$$ 20x + 2020. Then the value of 

ac(a $$-$$ c) + ad(a $$-$$ d) + bc(b $$-$$ c) + bd(b $$-$$ d) is

A. 0
B. 8000
C. 8080
D. 16000

**Answer:** D

<details><summary>Solution</summary>

Given quadratic polynomials, x^{2} + 20x $$-$$ 2020 and x^{2} $$-$$ 20x + 2020 having a, b distinct real and c, d  distinct complex roots respectively.

So, a + b = $$-$$20, ab = $$-$$2020

and c + d = 20, cd = 2020

Now, ac(a $$-$$c) + ad(a $$-$$ d) + bc(b $$-$$c) + bd(b $$-$$ d)

= a^{2}(c + d) $$-$$ a(c^{2} + d^{2}) + b^{2}(c + d) $$-$$ b(c^{2} + d^{2})

= (c + d) (a^{2} + b^{2}) $$-$$ (c^{2} + d^{2}) (a + b)

= (c + d)[(a + b)^{2} $$-$$ 2ab] $$-$$ (a + b)[(c + d)^{2} $$-$$ 2cd]

= 20[(20)^{2} + 4040] + 20[(20)^{2} $$-$$ 4040]

= 2 $$ \times $$ 20 $$ \times $$ (20)^{2} = 40 $$ \times $$ 400 = 16000

</details>

---

### Q147. (JEE MAIN 2019 · medium)

If $$\alpha $$, $$\beta $$ and $$\gamma $$ are three consecutive terms of a non-constant G.P. such that the equations $$\alpha $$x
^{2}
 + 2$$\beta $$x + $$\gamma $$ = 0 and
x^{2}
 + x – 1 = 0 have a common root, then $$\alpha $$($$\beta $$ + $$\gamma $$) is equal to :

A. $$\alpha $$$$\gamma $$
B. 0
C. $$\beta $$$$\gamma $$
D. $$\alpha $$$$\beta $$

**Answer:** C

<details><summary>Solution</summary>

Let the common ratio of G.P is **r**

Then the equation of  $$\alpha {x^2} + 2\beta x + \gamma  = 0$$

$$ \Rightarrow $$ $$\alpha {x^2} + 2\alpha rx + \alpha {r^2} = 0$$

$$ \Rightarrow $$ x^{2} + 2rx + r^{2} = 0 ........**(i)**

Equation (i) and x^{2} + x - 1 = 0 ......... **(ii)** has a common root.

Now (i) - (ii) $$ \Rightarrow $$ (2r-1)x + (r^{2}+1) = 0

$$ \Rightarrow $$ x = $${{ - \left( {{r^2} + 1} \right)} \over {2r - 1}}$$ ....... **(iii)**

Now putting (iii) in equation (ii) 

$$ \Rightarrow $$ (r^{2}+1)^{2} - (r^{2}+1) (2r - 1) -  (2r - 1)^{2} = 0

$$ \Rightarrow $$ r^{4} - 2r^{3} - r^{2} + 2r + 1 = 0 ..........** (iv)**

dividing equation (iv) by r^{2}

$$ \Rightarrow $$ r^{2} - 2r - 1 + $${2 \over r} + {1 \over {{r^2}}} = 0$$

$$ \Rightarrow $$ $${\left( {r - {1 \over r}} \right)^2} - 2\left( {r - {1 \over r}} \right) + 1 = 0$$

$$ \Rightarrow $$ $${\left( {r - {1 \over r} - r} \right)^2} = 0$$

$$ \Rightarrow $$ $${{{r^2} - 1} \over r} = 1$$ $$ \Rightarrow $$ r^{2} = 1 + r

Now $$\alpha $$($$\beta $$ + $$\gamma $$) $$ \Rightarrow $$ $$\alpha $$($$\alpha $$r + $$\alpha $$r^{2})

 $$ \Rightarrow $$ $$\alpha ^2 r (1 + r)$$   [$$ \because $$  r^{2} = 1 + r]

$$ \Rightarrow $$ $$\alpha ^2 r . r^2$$ $$ \Rightarrow $$ $$( \alpha r )\,( \alpha r^2 )$$ $$ \Rightarrow $$ $$\beta $$$$\gamma $$

</details>

---

### Q148. (JEE MAIN 2019 · medium)

The number of real roots of the equation

 5 + |2^{x}
– 1| = 2^{x}
(2^{x}
– 2) is

A. 2
B. 1
C. 3
D. 4

**Answer:** B

<details><summary>Solution</summary>

When 2^{x} $$ \ge $$ 1 

5 + 2^{x} –1 = 2^{x} (2^{x} – 2) 

Let 2x = t 

$$ \Rightarrow $$5 + t – 1 = t (t – 2) 

$$ \Rightarrow $$ t = 4, – 1(rejected) 

$$ \Rightarrow $$ 2x = 4 

$$ \Rightarrow $$ x = 2 

Now when 2^{x} < 1 

5 + 1 – 2^{x} = 2^{x} (2^{x} – 2)

Let 2^{x} = t 

$$ \Rightarrow $$ 5 + 1 – t = t (t – 2) 

$$ \Rightarrow $$ 0 = t^{2} – t – 6 

$$ \Rightarrow $$ 0 = (t – 3) (t – 2) 

$$ \Rightarrow $$ t = 3, – 2 

2^{x} = 3, 2^{x} = – 2 (rejected)

$$ \therefore $$ Only one real roots.

</details>

---

### Q149. (JEE MAIN 2019 · medium)

If $$\alpha $$ and $$\beta $$ are the roots of the quadratic equation, 

x^{2} + x sin $$\theta $$ - 2 sin $$\theta $$ = 0, $$\theta  \in \left( {0,{\pi  \over 2}} \right)$$, then

$${{{\alpha ^{12}} + {\beta ^{12}}} \over {\left( {{\alpha ^{ - 12}} + {\beta ^{ - 12}}} \right).{{\left( {\alpha  - \beta } \right)}^{24}}}}$$ is equal to :

A. $${{{2^{12}}} \over {{{\left( {\sin \theta  - 8} \right)}^6}}}$$
B. $${{{2^6}} \over {{{\left( {\sin \theta  + 4} \right)}^{12}}}}$$
C. $${{{2^{12}}} \over {{{\left( {\sin \theta  + 8} \right)}^{12}}}}$$
D. $${{{2^{12}}} \over {{{\left( {\sin \theta  - 4} \right)}^{12}}}}$$

**Answer:** C

<details><summary>Solution</summary>

Given $$\alpha  + \beta  =  - \sin \theta $$ and$$\alpha \beta  =  - 2\sin \theta $$

$${{\left( {{\alpha ^{12}} + {\beta ^{12}}} \right){\alpha ^{12}}{\beta ^{12}}} \over {\left( {{\alpha ^{12}} + {\beta ^{12}}} \right){{\left( {\alpha  - \beta } \right)}^{24}}}} = {{{{\left( {\alpha \beta } \right)}^{12}}} \over {{{\left( {\alpha  - \beta } \right)}^{24}}}}$$

$$\left| {\alpha  - \beta } \right| = \sqrt {{{\left( {\alpha  + \beta } \right)}^2} - 4\alpha \beta }  = \sqrt {{{\sin }^2}\theta  + 8\sin \theta } $$

Hence required quantity

$${{{{\left( {\alpha \beta } \right)}^{12}}} \over {{{\left( {\alpha  - \beta } \right)}^{24}}}} = {{{{\left( {2\sin \theta } \right)}^{12}}} \over {{{\sin }^{12}}\theta {{\left( {\sin \theta  + 8} \right)}^{12}}}} = {{{2^{12}}} \over {{{\left( {\sin \theta  + 8} \right)}^{12}}}}$$

</details>

---

### Q150. (JEE MAIN 2019 · medium)

All the pairs (x, y) that satisfy the inequality

$${2^{\sqrt {{{\sin }^2}x - 2\sin x + 5} }}.{1 \over {{4^{{{\sin }^2}y}}}} \le 1$$

also satisfy the equation

A. sin x = |sin y|
B. sin x = 2sin y
C. 2 sin x = sin y
D. 2 |sin x | = 3 sin y

**Answer:** A

<details><summary>Solution</summary>

$${2^{\sqrt {{{\sin }^2}x - 2\sin x + 5} }} \le {2^{2{{\sin }^2}y}}$$

$$ \Rightarrow $$ $$\sqrt {{{\sin }^2}x - 2\sin x + 5}  \le 2{\sin ^2}y$$

$$ \Rightarrow \sqrt {{{\left( {\sin x - 1} \right)}^2} + 4}  \le 2{\sin ^2}y$$

it is true when sinx = 1, |siny| = 1

so sinx = |siny|

</details>

---

### Q151. (JEE MAIN 2019 · medium)

If m is chosen in the quadratic equation 

(m^{2} + 1)
x^{2} – 3x + (m^{2} + 1)^{2} = 0 

such that the sum of its
roots is greatest, then the absolute difference of
the cubes of its roots is :-

A. $$4\sqrt 3 $$
B. $$8\sqrt 3 $$
C. $$8\sqrt 5 $$
D. $$10\sqrt 5 $$

**Answer:** C

<details><summary>Solution</summary>

Given quadratic equation 

(m^{2} + 1)
x^{2} – 3x + (m^{2} + 1)^{2} = 0

Let roots of the equation $$\alpha $$ and $$\beta $$.

$$ \therefore $$ Sum of roots = $$\alpha $$ + $$\beta $$ = $${3 \over {{m^2} + 1}}$$

Product of roots = $$\alpha $$$$\beta $$ = m^{2} + 1

$${3 \over {{m^2} + 1}}$$ is maximum when m = 0

Hence equation becomes x^{2} – 3x + 1 = 0

$$\alpha  + \beta  = 3$$,    $$\alpha \beta  = 1$$    

$$\left| {\alpha  - \beta } \right|$$ = $$\sqrt {{{\left( {\alpha  + \beta } \right)}^2} - 4\alpha \beta } $$ = $$\sqrt {{{\left( 3 \right)}^2} - 4.1} $$ = $$\sqrt 5 $$

$$\left| {{\alpha ^3} - {\beta ^3}} \right| = \left| {(\alpha  - \beta )({\alpha ^2} + {\beta ^2} + \alpha \beta )} \right| $$

= $$\sqrt 5 \left| {{{\left( {\alpha  + \beta } \right)}^2} - \alpha \beta } \right|$$

$$= \sqrt 5 (9 - 1) = 8\sqrt 5 $$

</details>

---

### Q152. (JEE MAIN 2019 · easy)

Let p, q $$ \in $$ R. If 2 - $$\sqrt 3$$ is a root of the quadratic
equation, x^{2} + px + q = 0, then :

A. p^{2} – 4q – 12 = 0
B. q^{2} – 4p – 16 = 0
C. q^{2} + 4p + 14 = 0
D. p^{2} – 4q + 12 = 0

**Answer:** A

<details><summary>Solution</summary>

If a quadratic equation with rational coefficient has one irrational root then other root will be the conjugate of the irrational root.

Here x^{2} + px + q = 0 has one root 2 - $$\sqrt 3$$.

$$ \therefore $$ Other root will be 2 + $$\sqrt 3$$.

Sum of the roots = -p = 4

and product of the roots = q = 1

You can see p^{2} – 4q – 12 = 0 satisfy value of p = -4 and q = 1.

</details>

---

### Q153. (JEE MAIN 2019 · easy)

The number of integral values of m for which the
equation

(1 + m^{2}
)x^{2}
 – 2(1 + 3m)x + (1 + 8m) = 0
has no real root is :

A. 2
B. infinitely many
C. 1
D. 3

**Answer:** B

<details><summary>Solution</summary>

(1 + m^{2}
)x^{2}
 – 2(1 + 3m)x + (1 + 8m) = 0

Given equation has no real solution,

$$ \therefore $$ Discriminant (D) < 0

$$ \Rightarrow $$ 4(1 + 3m)^{2} - 4(1 + m^{2})(1 + 8m) < 0

$$ \Rightarrow $$ 4[9m^{2} + 6m + 1 - 8m - 1 - 8m^{3} -  m^{2}] < 0

$$ \Rightarrow $$ -8m^{3} + 8m^{2} - 2m < 0

$$ \Rightarrow $$ -2m(4m^{2} - 4m + 1) < 0

$$ \Rightarrow $$ m(2m - 1)^{2} > 0

$$ \therefore $$ m > 0 and m $$ \ne $$ $${{1 \over 2}}$$

So we can say number of integral values of m are infinitely
many.

</details>

---

### Q154. (JEE MAIN 2019 · medium)

The sum of the solutions of the equation 

$$\left| {\sqrt x  - 2} \right| + \sqrt x \left( {\sqrt x  - 4} \right) + 2 = 0$$

(x > 0) is equal to:

A. 9
B. 12
C. 4
D. 10

**Answer:** D

<details><summary>Solution</summary>

**Case 1 :** When $$\sqrt x  \ge 2$$

then $$\left| {\sqrt x  - 2} \right| = \sqrt x  - 2$$

$$ \therefore $$ The given equation becomes,

$$\left( {\sqrt x  - 2} \right)$$ + $$\sqrt x \left( {\sqrt x  - 4} \right) + 2$$ = 0

$$ \Rightarrow $$ $$\left( {\sqrt x  - 2} \right)$$ + $$x - 4\sqrt x $$ + 2 = 0

$$ \Rightarrow $$ $$x - 3\sqrt x $$ = 0

$$ \Rightarrow $$ $$\sqrt x \left( {\sqrt x  - 3} \right)$$ = 0

$$ \therefore $$ $$\sqrt x $$ = 0 or 3

$$\sqrt x $$ = 0 is not possible as $$\sqrt x  \ge 2$$.

So, $$\sqrt x $$ = 3

or $$x$$ = 9

**Case 2 :** When $$\sqrt x  < 2$$

then $$\left| {\sqrt x  - 2} \right| = $$$$ - \left( {\sqrt x  - 2} \right)$$ = $$2 - \sqrt x $$

$$ \therefore $$ The given equation becomes,

$$\left( {2 - \sqrt x } \right)$$ + $$\sqrt x \left( {\sqrt x  - 4} \right) + 2$$ = 0

$$ \Rightarrow $$ $${2 - \sqrt x }$$ + $$x - 4\sqrt x $$ + 2 = 0

$$ \Rightarrow $$ $$x - 5\sqrt x  + 4$$ = 0

$$ \Rightarrow $$ $$x - 4\sqrt x - \sqrt x  + 4$$ = 0

$$ \Rightarrow $$ $$\sqrt x \left( {\sqrt x  - 4} \right)$$$$-\left( {\sqrt x  - 4} \right)$$ = 0

$$ \Rightarrow $$ $$\left( {\sqrt x  - 4} \right)$$$$\left( {\sqrt x  - 1} \right)$$ = 0

$$ \therefore $$ $$\sqrt x $$ = 4 or 1

$$\sqrt x $$ = 4 is not possible as $$\sqrt x  < 2$$.

$$ \therefore $$ $$\sqrt x $$ = 1

or $$x$$ = 1

So, Sum of all solutions = 9 + 1 = 10

</details>

---

### Q155. (JEE MAIN 2019 · medium)

The number of integral values of m for which the quadratic expression, (1 + 2m)x^{2} – 2(1 + 3m)x + 4(1 + m), x $$ \in $$ R, is always positive, is :

A. 7
B. 8
C. 3
D. 6

**Answer:** A

<details><summary>Solution</summary>

Expression is always positive it

2m + 1 > 0 $$ \Rightarrow $$  m > $$-$$ $${1 \over 2}$$  &

D < 0 $$ \Rightarrow $$  m^{2} $$-$$ 6m $$-$$ 3 < 0

      3 $$-$$ $$\sqrt {12} $$ < m < 3 + $$\sqrt {12} $$ . . . . (iii)

$$ \therefore $$  Common interval is 

3 $$-$$ $$\sqrt {12} $$ < m < 3 + $$\sqrt {12} $$

$$ \therefore $$  Intgral value of m {0, 1, 2, 3, 4, 5, 6}

</details>

---

### Q156. (JEE MAIN 2019 · medium)

If $$\lambda $$ be the ratio of the roots of the quadratic equation in x, 3m^{2}x^{2} + m(m – 4)x + 2 = 0, then the least value of m for which $$\lambda  + {1 \over \lambda } = 1,$$ is

A. $$ - 2 + \sqrt 2 $$
B. 4$$-$$3$$\sqrt 2 $$
C. 2 $$-$$ $$\sqrt 3 $$
D. 4 $$-$$ 2$$\sqrt 3 $$

**Answer:** B

<details><summary>Solution</summary>

3m^{2}x^{2} + m(m $$-$$ 4) x + 2 = 0

$$\lambda  + {1 \over \lambda } = 1,{\alpha  \over \beta } + {\beta  \over \alpha } = 1,{\alpha ^2} + {\beta ^2} = \alpha \beta $$

($$\alpha $$ + $$\beta $$)^{2} = 3$$\alpha $$$$\beta $$

$${\left( { - {{m\left( {m - 4} \right)} \over {3{m^2}}}} \right)^2} = {{3\left( 2 \right)} \over {3{m^2}}},{{{{\left( {m - 4} \right)}^2}} \over {9{m^2}}} = {6 \over {3m}}$$

$${\left( {m - 4} \right)^2} = 18,m = 4 \pm \sqrt {18,} \,\,4 \pm 3\sqrt 2 $$

</details>

---

### Q157. (JEE MAIN 2019 · medium)

Let $$\alpha $$ and $$\beta $$ be the roots of the quadratic equation x^{2}
 sin $$\theta $$ – x(sin $$\theta $$ cos $$\theta $$ + 1) + cos $$\theta $$ = 0 (0 < $$\theta $$ < 45^{o}), and $$\alpha $$ < $$\beta $$. Then $$\sum\limits_{n = 0}^\infty  {\left( {{\alpha ^n} + {{{{\left( { - 1} \right)}^n}} \over {{\beta ^n}}}} \right)} $$ is equal to :

A. $${1 \over {1 + \cos \theta }} + {1 \over {1 - \sin \theta }}$$
B. $${1 \over {1 - \cos \theta }} + {1 \over {1 + \sin \theta }}$$
C. $${1 \over {1 - \cos \theta }} - {1 \over {1 + \sin \theta }}$$
D. $${1 \over {1 + \cos \theta }} - {1 \over {1 - \sin \theta }}$$

**Answer:** B

<details><summary>Solution</summary>

D = (1 + sin$$\theta $$ cos$$\theta $$)^{2} $$-$$ 4sin$$\theta $$cos$$\theta $$ = (1 $$-$$ sin$$\theta $$ cos$$\theta $$)^{2}

$$ \Rightarrow $$  roots are $$\beta $$ = cosec$$\theta $$ and $$\alpha $$ = cos$$\theta $$

$$\sum\limits_{n = 0}^\infty  {\left( {{\alpha ^n} + {{\left( { - {1 \over \beta }} \right)}^n}} \right)}  = \sum\limits_{n = 0}^\infty  {{{\left( {\cos \theta } \right)}^n}}  + \sum\limits_{n = 0}^n {{{\left( { - \sin \theta } \right)}^n}} $$

$$ = {1 \over {1 - \cos \theta }} + {1 \over {1 + \sin \theta }}$$

</details>

---

### Q158. (JEE MAIN 2019 · medium)

If one real root of the quadratic equation 81x^{2} + kx + 256 = 0 is cube of the other root, then a value of k is

A. $$-$$ 81
B. $$-$$ 300
C. 100
D. 144

**Answer:** B

<details><summary>Solution</summary>

81x^{2} + kx + 256 = 0  ;   x = $$\alpha $$, $$\alpha $$^{3}

$$ \Rightarrow $$  $$\alpha $$^{4} = $${{256} \over {81}}$$ $$ \Rightarrow $$   $$\alpha $$ = $$ \pm $$ $${{4} \over {3}}$$

Now   $$-$$ $${k \over {81}}$$ = $$\alpha $$ + $$\alpha $$^{3} = $$ \pm $$ $${{100} \over {27}}$$

$$ \Rightarrow $$  k = $$ \pm $$300

</details>

---

### Q159. (JEE MAIN 2019 · easy)

The value of $$\lambda $$ such that sum of the squares of the roots of the quadratic equation, x^{2} + (3 – $$\lambda $$)x + 2 = $$\lambda $$ has the least value is -

A. 1
B. 2
C. $${{15} \over 8}$$
D. $${4 \over 9}$$

**Answer:** B

<details><summary>Solution</summary>

$$\alpha $$ + $$\beta $$ = $$\lambda $$ $$-$$ 3

$$\alpha $$$$\beta $$ = 2 $$-$$ $$\lambda $$

$$\alpha $$^{2} + $$\beta $$^{2} = ($$\alpha $$ + $$\beta $$)^{2} $$-$$ 2$$\alpha $$$$\beta $$ = ($$\lambda $$ $$-$$ 3)^{2} $$-$$ 2$$\left( {2 - \lambda } \right)$$

= $$\lambda $$^{2} + 9 $$-$$ 6$$\lambda $$ $$-$$ 4 + 2$$\lambda $$

= $$\lambda $$^{2} $$-$$ 4$$\lambda $$ + 5

=  ($$\lambda $$ $$-$$ 2)^{2} + 1

$$ \therefore $$  $$\lambda $$ = 2

</details>

---

### Q160. (JEE MAIN 2019 · medium)

Consider the quadratic equation (c – 5)x^{2} – 2cx + (c – 4) = 0, c $$ \ne $$ 5. Let S be the set of all integral values of c for which one root of the equation lies in the interval (0, 2) and its other root lies in the interval (2, 3). Then the number of elements in S is -

A. 12
B. 18
C. 10
D. 11

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/ysa5p5hg8bwg1xCpN/hGJwhISYcCW0E35JtRh3S4Gk0yL6u/Vd8eNF854ofEQemiTRgcj9/image.png)

Let f(x) = (c $$-$$ 5)x^{2} $$-$$ 2cx + c $$-$$ 4

$$ \therefore $$  f(0)f(2) < 0      . . . . .(1)

& f(2)f(3) < 0      . . . .    .(2)

from (1) and (2)

(c $$-$$ 4)(c $$-$$ 24) < 0

& (c $$-$$ 24)(4c $$-$$ 49) < 0

$$ \Rightarrow $$  $${{49} \over 4}$$ < c < 24

$$ \therefore $$  s = {113, 14, 15, . . . . . 23}

Number of elements in set S = 11

</details>

---

### Q161. (JEE MAIN 2019 · medium)

If both the roots of the quadratic equation x^{2} $$-$$ mx + 4 = 0 are real and distinct and they lie in the interval [1, 5], then m lies in the interval :

A. ($$-$$5, $$-$$4)
B. (4, 5)
C. (5, 6)
D. (3, 4)

**Answer:** B

<details><summary>Solution</summary>

x^{2} $$-$$mx + 4 = 0

![](https://imagex.cdn.examgoal.net/vMTlkt0hKSXHtj8Fo/GSc6UEzIPJaVqCxRUs54NHFFr70LW/AOmaknNeRZTBO6J37rZuWB/image.png)
**Case-I :**

D > 0

m^{2} $$-$$ 16 > 0

$$ \Rightarrow $$  m $$ \in $$ ($$-$$ $$\infty $$, $$-$$ 4) $$ \cup $$ (4, $$\infty $$)

**Case-II :**

$$ \Rightarrow \,\,1 < {{ - b} \over {2a}} < 5$$

$$ \Rightarrow \,\,1 < {m \over 2} < 5 \Rightarrow \,m \in \left( {2,10} \right)$$

**Case-III :**

f(1) > 0   and f(5) > 0

1 $$-$$ m + 4 > 0   and  25 $$-$$ 5m + 4 > 0

m < 5   and  m < $${{29} \over 5}$$

**Case-IV :**

Let one root is x = 1

1 $$-$$ m + 4 = 0

m = 5

Now equation x^{2} $$-$$ 5x + 4 = 0

(x $$-$$ 1) (x $$-$$ 4) = 0

x = 1 i.e. m = 5 is also included

hence m $$ \in $$ (4, 5]

So given option is (4, 5)

</details>

---

### Q162. (JEE MAIN 2019 · medium)

The number of all possible positive integral values of  $$\alpha $$  for which the roots of the quadratic equation, 6x^{2} $$-$$ 11x + $$\alpha $$ = 0 are rational numbers is :

A. 3
B. 2
C. 4
D. 5

**Answer:** A

<details><summary>Solution</summary>

For rational D must be perfect square

D = 121 $$-$$ 24$$\alpha $$

for 121 $$-$$ 24$$\alpha $$ to be perfect square a must be 3, 4, 5 

So, ans $$\alpha $$  = 3

</details>

---

### Q163. (JEE ADVANCED 2019 · hard)

Let $$\alpha $$ and $$\beta $$ be the roots of$${x^2} - x - 1 = 0$$, with $$\alpha $$ > $$\beta $$. For all positive integers n, define

$${a_n} = {{{\alpha ^n} - {\beta ^n}} \over {\alpha  - \beta }},\,n \ge 1$$

$${b_1} = 1\,and\,{b_n} = {a_{n - 1}} + {a_{n + 1}},\,n \ge 2$$

Then which of the following options is/are correct?

A. $$\sum\limits_{n = 1}^\infty  {{{{b_n}} \over {{{10}^n}}}}  = {8 \over {89}}$$
B. b_{n} = $$\alpha $$^{n} + $$\beta $$^{n} for all n $$ \ge $$ 1
C. a_{1} + a_{2} + a_{3} + ... + a_{n} = a_{n+2} $$ - $$ 1 for all n $$ \ge $$ 1
D. $$\sum\limits_{n = 1}^\infty  {{{{a_n}} \over {{{10}^n}}}}  = {10 \over {89}}$$

**Answer:** B

<details><summary>Solution</summary>

Given quadratic equation

$${x^2} - x - 1 = 0$$ having roots $$\alpha $$ and $$\beta $$, ($$\alpha $$ > $$\beta $$)

So, $$\alpha  = {{1 + \sqrt 5 } \over 2}$$ and $$\beta  = {{1 - \sqrt 5 } \over 2}$$

and $$\alpha  + \beta  = 1$$, $$\alpha $$$$\beta $$ = $$ - 1$$

$$ \because $$ $${a_n} = {{{\alpha ^n} - {\beta ^n}} \over {\alpha  - \beta }},\,n \ge 1$$

So, $${a_{n + 1}} = {{{\alpha ^{n + 1}} - {\beta ^{n + 1}}} \over {\alpha  - \beta }}$$

$${\alpha ^n} + {\alpha ^{n - 1}}\beta  + {\alpha ^{n - 2}}{\beta ^2} + ... + \alpha {\beta ^{n - 1}} + {\beta ^n}$$

$${\alpha ^n} - {\alpha ^{n - 2}} - {\alpha ^{n - 3}}\beta  - ... - {\beta ^{n - 2}} + {\beta ^n}$$

[as $$\alpha $$$$\beta $$ = $$ - $$1]

= $${\alpha ^n} + {\beta ^n} - ({\alpha ^{n - 2}} + {\alpha ^{n - 3}}\beta  + ... + {\beta ^{n - 2}})$$

= $${\alpha ^n} + {\beta ^n} - {a_{n - 1}}$$

$$\left[ {as\,{a_{n - 1}} = {{{\alpha ^{n - 1}} - {\beta ^{n - 1}}} \over {\alpha  - \beta }} = {\alpha ^{n - 2}} + {\alpha ^{n - 3}}\beta  + ... + {\beta ^{n - 2}}} \right]$$

$$ \Rightarrow $$ $${a_{n + 1}} + {a_{n - 1}} = {\alpha ^n} + {\beta ^n} = {b_n},\,\forall n \ge 1$$

So, option (b) is correct.

Now, $$\sum\limits_{n = 1}^\infty  {{{{b_n}} \over {{{10}^n}}}}  = \sum\limits_{n = 1}^\infty  {{{{\alpha ^n} + {\beta ^n}} \over {{{10}^n}}}} $$

[as, b_{n} = $$\alpha $$^{n} + $$\beta $$^{n}]

= $$\sum\limits_{n = 1}^\infty  {{{\left( {{\alpha  \over {10}}} \right)}^n}}  + \sum\limits_{n = 1}^\infty  {{{\left( {{\beta  \over {10}}} \right)}^n}} $$

$$ \because $$ $$\left[ {\left| {{\alpha  \over {10}}} \right| < 1\,and\,\left| {{\beta  \over {10}}} \right| < 1} \right]$$

$$ = {{{\alpha  \over {10}}} \over {1 - {\alpha  \over {10}}}} + {{{\beta  \over {10}}} \over {1 - {\beta  \over {10}}}} = {\alpha  \over {10 - \alpha }} + {\beta  \over {10 - \beta }}$$

$$ = {{10\alpha  - \alpha \beta  + 10\beta  - \alpha \beta } \over {(10 - \alpha )(10 - \beta )}}$$

$$ = {{10(\alpha  + \beta ) - 2\alpha \beta } \over {100 - 10(\alpha  + \beta ) + \alpha \beta }}$$

$$ = {{10(1) - 2( - 1)} \over {100 - 10(1) - 1}}$$

[as $$\alpha $$ + $$\beta $$ = 1 and $$\alpha $$$$\beta $$ = $$ - $$1]

$$ = {{12} \over {89}}$$

So, option (a) is not correct.

$$ \because $$ $${\alpha ^2} = \alpha  + 1$$ and $${\beta ^2} = \beta  + 1$$

$$ \Rightarrow $$$${\alpha ^{n + 2}} = {\alpha ^{n + 1}} + {\alpha ^n}$$ and $${\beta ^{n + 2}} = {\beta ^{n + 1}} + {\beta ^n}$$

$$ \Rightarrow $$ $$({\alpha ^{n + 2}} + {\beta ^{n + 2}}) = ({\alpha ^{n + 1}} + {\beta ^{n + 1}}) + ({\alpha ^n} + {\beta ^n})$$

$$ \Rightarrow {a_{n + 2}} = {a_{n + 1}} + {a_n}$$

Similarly, $${a_{n + 1}} = {a_n} + {a_{n - 1}}$$

$${a_n} = {a_{n - 1}} + {a_{n - 2}}$$

..............

............

$${a_3} = {a_2} + {a_1}$$

On adding, we get

$${a_{n + 2}} = ({a_n} + {a_{n - 1}} + {a_{n - 2}} + ... + {a_2} + {a_1}) + {a_2}$$

$$ \because $$ $$\left[ {{a_2} = {{{\alpha ^2} - {\beta ^2}} \over {\alpha  - \beta }} = \alpha  + \beta  = 1} \right]$$

So, $${a_{n + 2}} - 1 = {a_1} + {a_2} + {a_3} + ...... + {a_n}$$

So, option (c) is also correct.

And, now $$\sum\limits_{n = 1}^\infty  {{{{a_n}} \over {{{10}^n}}}}  = \sum\limits_{n = 1}^\infty  {{{{\alpha ^n} - {\beta ^n}} \over {(\alpha  - \beta ){{10}^n}}}} $$

$$ = {1 \over {\alpha  - \beta }}\left[ {\sum\limits_{n = 1}^\infty  {{{\left( {{a \over {10}}} \right)}^n}}  - \sum\limits_{n = 1}^\infty  {{{\left( {{\beta  \over {10}}} \right)}^n}} } \right]$$

$$ = {1 \over {\alpha  - \beta }}\left[ {{{{\alpha  \over {10}}} \over {1 - {\alpha  \over {10}}}} - {{{\beta  \over {10}}} \over {1 - {\beta  \over {10}}}}} \right]$$,

$$\left[ {as\left| {{\alpha  \over {10}}} \right| < 1\,and\,\left| {{\beta  \over {10}}} \right| < 1} \right]$$

$$ = {{10(\alpha  - \beta )} \over {(\alpha  - \beta )[100 - 10(\alpha  + \beta ) + \alpha \beta ]}}$$

$$ = {{10} \over {100 - 10 - 1}} = {{10} \over {89}}$$

Hence, options (b), (c) and (d) are correct.

</details>

---

### Q164. (JEE MAIN 2018 · medium)

If an angle A of a $$\Delta $$ABC satiesfies 5 cosA + 3 = 0,  then the roots of the quadratic equation, 9x^{2} + 27x + 20 = 0 are :

A. secA, cotA
B. sinA, secA
C. secA, tanA
D. tanA, cosA

**Answer:** C

<details><summary>Solution</summary>

Here, 9x^{2} + 27x + 20 = 0

$$\therefore\,\,\,$$ x = $${{ - b \pm \sqrt {{b^2} - 4ac} } \over {2a}}$$

$$ \Rightarrow $$$$\,\,\,$$ x = $${{ - 27 \pm \sqrt {{{27}^2} - 4 \times 9 \times 20} } \over {2 \times 9}}$$

$$ \Rightarrow $$$$\,\,\,$$ x = $$-$$ $${4 \over 3}$$, $$-$$ $${5 \over 3}$$

Given, cosA = $$-$$ $${3 \over 5}$$

$$\therefore\,\,\,$$ sec A = $${1 \over {\cos A}}$$ = $$-$$ $${5 \over 3}$$

Here, A is an obtuse angle.

$$\therefore\,\,\,$$ tan A = $$-$$ $$\sqrt {{{\sec }^2}A - 1}  =  - {4 \over 3}.$$

Hence, roots of the equation are sec A and tan A.

</details>

---

### Q165. (JEE MAIN 2018 · medium)

Let p, q and r be real numbers (p $$ \ne $$ q,  r $$ \ne $$ 0), such that the roots of the equation $${1 \over {x + p}} + {1 \over {x + q}} = {1 \over r}$$ are equal in  magnitude but opposite in sign, then the sum of squares of these roots is equal to :

A. $${{{p^2} + {q^2}} \over 2}$$
B. p^{2} + q^{2}
C. 2(p^{2} + q^{2})
D. p^{2} + q^{2} + r^{2}

**Answer:** B

<details><summary>Solution</summary>

Given, 

$${1 \over {x + p}} + {1 \over {x + q}} = {1 \over r}$$

$$ \Rightarrow $$$$\,\,\,$$ $${{x + p + x + q} \over {\left( {x + p} \right)\left( {x + q} \right)}} = {1 \over r}$$

$$ \Rightarrow $$$$\,\,\,$$ (2x + p + q) r = x^{2} + px + qx + pq

$$ \Rightarrow $$$$\,\,\,$$ x^{2} + (p + q $$-$$ 2r) x + pq $$-$$ pr $$-$$ qr = 0

Let $$\alpha $$ and $$\beta $$ are the roots, 

$$\therefore\,\,\,$$ $$\alpha $$ + $$\beta $$ = $$-$$ (p + q $$-$$ 2r)

and $$\alpha $$ $$\beta $$ = pq $$-$$ pr $$-$$ qr

Given that,  $$\alpha $$ = $$-$$ $$\beta $$ $$ \Rightarrow $$ $$\alpha $$
 + $$\beta $$ = 0

$$\therefore\,\,\,$$ $$-$$ (p + q $$-$$ 2r) = 0

Now, $$\alpha $$^{2} + $$\beta $$^{2}

= ($$\alpha $$ + $$\beta $$)^{2} $$-$$ 2$$\alpha $$ $$\beta $$

= ($$-$$ (p + q $$-$$ 2r))^{2}  $$-$$ 2 (pq $$-$$ pr $$-$$ qr)

= p^{2} +q^{2} + 4r^{2} + 2pq $$-$$ 4pr $$-$$ 4qr $$-$$  2pq + 2pr + 2qr

= p^{2} + q^{2} + 4r^{2} $$-$$ 2pr $$-$$ 2qr

= p^{2} + q^{2} $$-$$ 2r (p + q $$-$$ 2r)

= p^{2} + q^{2} $$-$$  2r (0)

= p^{2} + q^{2}

</details>

---

### Q166. (JEE MAIN 2018 · medium)

Let S = { $$x$$ $$ \in $$ R : $$x$$ $$ \ge $$ 0 and

$$2\left| {\sqrt x  - 3} \right| + \sqrt x \left( {\sqrt x  - 6} \right) + 6 = 0$$}. Then S

A. contains exactly four elements
B. is an empty set
C. contains exactly one element
D. contains exactly two elements

**Answer:** D

<details><summary>Solution</summary>

Given, 

$$2\left| {\sqrt x  - 3} \right| + \sqrt x \left( {\sqrt x  - 6} \right) + 6 = 0$$

**Case 1 :** 

When $$\sqrt x  - 3 \ge 0,$$  then equation becomes 

$$2\left( {\sqrt x  - 3} \right) + \sqrt x \left( {\sqrt x  - 6} \right) + 6 = 0$$

$$ \Rightarrow \,\,\,\,2\sqrt x  - 6 + x - 6\sqrt x  + 6 = 0$$

$$ \Rightarrow \,\,\,\,x\, - 4\sqrt x  = 0$$ 

$$ \Rightarrow \,\,\,\,\sqrt x \left( {\sqrt x  - 4} \right) = 0$$

$$\therefore\,\,\,$$ $$\sqrt x  = 0,4$$

but as $$\sqrt x  - 3 \ge 0$$ or $$\sqrt x  \ge 3$$ then $$\sqrt x  \ne 0$$ 

$$\therefore\,\,\,$$ $$\sqrt x  = 4$$  value is possible. 

**Case 2 :** 

When $$\sqrt x  - 3 < 0$$ or $$\sqrt x  < 3.$$  There equation becomes

$$ - 2\left( {\sqrt x  - 3} \right) + \sqrt x \left( {\sqrt x  - 6} \right) + 6 = 0$$

$$ \Rightarrow \,\,\,\,\, - 2\sqrt x  + 6 + x - 6\sqrt x  + 6 = 0$$

$$ \Rightarrow \,\,\,\,x - 8\sqrt x  + 12 = 0$$

$$ \Rightarrow \,\,\,\,x - 6\sqrt x  - 2\sqrt x  + 12 = 0$$

$$ \Rightarrow \,\,\,\,\sqrt x \left( {\sqrt x  - 6} \right) - 2\left( {\sqrt x  - 6} \right) = 0$$

$$ \Rightarrow \,\,\,\,\left( {\sqrt x  - 2} \right)\left( {\sqrt x  - 6} \right) = 0$$

$$\therefore\,\,\,$$ $$\sqrt x  = 2,6$$ 

as $$\sqrt x  < 3$$ so $$\sqrt x  \ne 6$$ 

$$\therefore\,\,\,$$  $$\sqrt x  = 2$$  is possible. 

So, total possible value of $$\sqrt x  = 2,4$$

or for x possible values are 4, 16.

$$\therefore\,\,\,$$ Set S contains exactly two elements 4 and 16.

</details>

---

### Q167. (JEE MAIN 2018 · easy)

If f(x) is a quadratic expression such that f (1) + f (2) = 0, and $$-$$ 1 is a root of f (x) = 0, then the other root of f(x) = 0 is :

A. $$-$$ $${5 \over 8}$$
B. $$-$$ $${8 \over 5}$$
C. $${5 \over 8}$$
D. $${8 \over 5}$$

**Answer:** D

<details><summary>Solution</summary>

Let $$\alpha $$ and $$\beta $$ = - 1 are the roots of the polynomial, then we get

f(x) = x^{2} + (1 - $$\alpha $$)x - $$\alpha $$

$$ \therefore $$ f(1) = 2 - 2$$\alpha $$

and f(2) = 6 - 3$$\alpha $$

Also given,

 f (1) + f (2) = 0

$$ \therefore $$ 2 - 2$$\alpha $$ + 6 - 3$$\alpha $$ = 0

$$ \Rightarrow $$ $$\alpha $$ = $${8 \over 5}$$

</details>

---

### Q168. (JEE MAIN 2018 · medium)

If tanA and tanB are the roots of the quadratic equation, 3x^{2} $$-$$ 10x $$-$$ 25 = 0, then the value of 3 sin^{2}(A + B) $$-$$ 10 sin(A + B).cos(A + B) $$-$$ 25 cos^{2}(A + B) is :

A. $$-$$ 10
B. 10
C. $$-$$ 25
D. 25

**Answer:** C

<details><summary>Solution</summary>

As tan A and tan B are the roots of 3x^{2} $$-$$ 10x $$-$$ 25 = 0, 

So, tan(A + B) = $${{\tan A + \tan B} \over {1 - \tan A\tan B}}$$ 

= $${{{{10} \over 3}} \over {1 + {{25} \over 3}}}$$ = $${{10/3} \over {28/3}}$$ = $${5 \over {14}}$$

Now, cos^{2} (A + B) = $$-$$ 1 + 2 cos^{2} (A + B)

= $${{1 - {{\tan }^2}(A + B)} \over {1 + {{\tan }^2}(A + B)}}\,$$ $$ \Rightarrow $$ cos^{2}(A + B) = $${{196} \over {221}}$$

$$\therefore\,\,\,$$ 3sin^{2}(A + B) $$-$$ 10sin(A + B)cos(A + B) $$-$$ 25 cos^{2}(A + B)

= cos^{2}(A + B) [ 3tan^{2}(A + B) $$-$$ 10tan(A + B) $$-$$ 25]

= $${{75 - 700 - 4900} \over {196}} \times {{196} \over {221}}$$ 

= $$-$$ $${{5525} \over {196}}$$ $$ \times $$ $${{196} \over {221}}$$ = $$-$$ 25

</details>

---

### Q169. (JEE MAIN 2018 · medium)

If $$\lambda $$ $$ \in $$ **R** is such that the sum of the cubes of the roots of the equation, 

x^{2} + (2 $$-$$ $$\lambda $$) x + (10 $$-$$ $$\lambda $$) = 0  is minimum, then the magnitude of the difference of the roots of this equation is :

A. $$4\sqrt 2 $$
B. $$2\sqrt 5 $$
C. $$2\sqrt 7 $$
D. 20

**Answer:** B

<details><summary>Solution</summary>

Let $$\alpha $$, $$\beta $$ are the roots of the equation, 

$$ \therefore $$ $$\alpha $$ + $$\beta $$ = $$\lambda $$ $$-$$ 2 and $$\alpha $$$$\beta $$ = 10 $$-$$ $$\lambda $$

$${\alpha ^3} + {\beta ^3}$$ = ($$\alpha $$ + $$\beta $$)^{3} $$-$$ 3$$\alpha $$$$\beta $$ ($$\alpha $$ + $$\beta $$)

= ($$\lambda $$ $$-$$ 2)^{3} $$-$$ 3(10 $$-$$ $$\lambda $$)($$\lambda $$ $$-$$ 2)

= $$\lambda ^3$$ $$-$$ 3$$\lambda ^2$$ $$-$$ 24$$\lambda $$ + 52

Let $$f(\lambda $$) = $$\lambda ^3$$ $$-$$ 3$$\lambda ^2$$ $$-$$ 24$$\lambda $$ + 52

$$ \therefore $$ $${{df(\lambda )} \over {d\lambda }}$$ = 3$$\lambda ^2$$ $$-$$ 6$$\lambda $$ $$-$$ 24

$$ \therefore $$ at maximum of minimum $${{df(\lambda )} \over {d\lambda }}$$ = 0

$$ \therefore $$ $$\lambda ^2$$ $$-$$ 2$$\lambda $$ $$-$$ 8 = 0

$$ \Rightarrow $$ ($$\lambda $$ + 2) ($$\lambda $$ $$-$$ 4) = 0

$$ \Rightarrow $$ $$\lambda $$ = $$-$$2, 4

$${{{d^2}f(\lambda )} \over {d{\lambda ^2}}}$$ = 2$$\lambda $$ $$-$$ 2

When $$\lambda $$ = $$-$$2

$${{{d^2}f(\lambda )} \over {d{\lambda ^2}}}$$ = $$-$$ 6 < 0

$$ \therefore $$ at $$\lambda $$ = $$-$$2, f($$\lambda $$) has maximum value.

When $$\lambda $$ = 4

$${{{d^2}f(\lambda )} \over {d{\lambda ^2}}}$$ = 6 > 0

$$ \therefore $$ at $$\lambda $$ = 4, f($$\lambda $$) has minimum value.

$$ \therefore $$ When $$\lambda $$ = 4 equation is, 

x^{2} $$-$$ 2x + 6 = 0

$$ \therefore $$ ($$\alpha $$ $$-$$ $$\beta $$)^{2} = ($$\alpha $$ + $$\beta $$)^{2} $$-$$ 4$$\alpha \beta$$

$$ \Rightarrow $$ x^{2} $$-$$ 4 $$ \times $$ 6

= $$-$$ 20

$$ \Rightarrow $$ ($$\alpha $$ $$-$$ $$\beta $$) = $$2\sqrt 5 i$$

$$ \Rightarrow $$ $$\left| {\alpha  - \beta } \right|$$ = $$2\sqrt 5$$ (ans)

</details>

---

### Q170. (JEE ADVANCED 2018 · medium)

Let a, b, c three non-zero real numbers such that the equation $$\sqrt 3 a\cos x + 2b\sin x = c,x \in \left[ { - {\pi  \over 2},{\pi  \over 2}} \right]$$, has two distinct real roots $$\alpha $$ and $$\beta $$ with $$\alpha  + \beta  = {\pi  \over 3}$$. Then, the value of $${b \over a}$$ is ............


**Answer:** 0.5

<details><summary>Solution</summary>

We have, $$\alpha $$, $$\beta $$ are the roots of 

$$\sqrt 3 a\cos x + 2b\sin x = c$$

$$ \therefore $$ $$\sqrt 3 a\cos \alpha + 2b\sin \alpha  = c$$ ... (i)

and $$\sqrt 3 a\cos \beta  + 2b\sin \beta  = c$$ ... (ii)

On subtracting Eq. (ii) from Eq. (i), we get

$$\sqrt 3 a(\cos \alpha  - \cos \beta ) + 2b(\sin \alpha  - \sin \beta ) = 0$$

$$ \Rightarrow \sqrt 3 a\left( { - 2\sin \left( {{{\alpha  + \beta } \over 2}} \right)} \right)\sin \left( {{{\alpha  - \beta } \over 2}} \right) + 2b\left( {2\cos \left( {{{\alpha  + \beta } \over 2}} \right)} \right)\sin \left( {{{\alpha  - \beta } \over 2}} \right) = 0$$

$$ \Rightarrow \sqrt 3 a\sin \left( {{{\alpha  + \beta } \over 2}} \right) = 2b\cos \left( {{{\alpha  + \beta } \over 2}} \right)$$

$$ \Rightarrow \tan \left( {{{\alpha  + \beta } \over 2}} \right) = {{2b} \over {\sqrt 3 a}}$$

$$ \Rightarrow \tan \left( {{\pi  \over 6}} \right) = {{2b} \over {\sqrt 3 a}}$$ [$$ \because $$ $$\alpha $$ + $$\beta $$ = $${\pi  \over 3}$$, given]

$$ \Rightarrow {1 \over {\sqrt 3 }} = {{2b} \over {\sqrt 3 a}} \Rightarrow {b \over a} = {1 \over 2}$$

$$ \Rightarrow {b \over a} = 0.5$$

</details>

---

### Q171. (JEE MAIN 2017 · easy)

The sum of all the real values of x satisfying the equation 

2^{(x$$-$$1)(x2} + 5x $$-$$ 50) = 1 is :

A. 16
B. 14
C. $$-$$4
D. $$-$$ 5

**Answer:** C

<details><summary>Solution</summary>

We know, 2^{x} = 1 only when  x = 0.

Similarly, 2^{(x$$-$$1)(x2} + 5x $$-$$ 50) = 1 when

(x$$-$$1)(x^{2} + 5x $$-$$ 50) = 0

$$ \Rightarrow $$ (x - 1)(x + 10)(x - 5) = 0

$$ \therefore $$ x = 1, -10, 5

Sum of real values of x = 1 + (-10) + 5 = -4

</details>

---

### Q172. (JEE MAIN 2017 · medium)

Let p(x) be a quadratic polynomial such that p(0)=1. If p(x) leaves remainder 4 when divided by x$$-$$ 1 and it leaves remainder 6 when divided by x + 1; then :

A. p(2) = 11
B. p(2) = 19
C. p($$-$$ 2) = 19
D. p($$-$$ 2) = 11

**Answer:** C

<details><summary>Solution</summary>

Let, P(x) = ax^{2} + bx + c

As, P(0) = 1,

$$\therefore\,\,\,$$ a(0)^{2} + b(0) + c = 1

$$ \Rightarrow $$$$\,\,\,$$ c = 1

$$\therefore\,\,\,$$ P(x) = ax^{2} + bx + 1

If   P(x) is divided by x $$-$$ 1,  remainder = 4

$$ \Rightarrow $$$$\,\,\,$$ P$$\left( 1 \right) = 4$$

$$\therefore\,\,\,$$ a + b + 1 = 4 . . . . . (1)

If    P(x) is divided by x + 1, remainder = 6

$$ \Rightarrow $$$$\,\,\,$$ P($$-$$ 1) = 6

$$\therefore\,\,\,$$ a $$-$$ b + 1 = 6 . . . .(2)

By solving (1) and (2) we get, 

a = 4, and b = $$-$$1

$$\therefore\,\,\,$$ P(x) = 4x^{2} $$-$$ x + 1

P(2) = 4(2)^{2} $$-$$ 2 + 1 = 15

P($$-$$ 2) = 4 ($$-$$2)^{2} $$-$$ ($$-$$ 2) + 1 = 19

</details>

---

### Q173. (JEE MAIN 2017 · medium)

If for a positive integer n, the quadratic equation

$$x\left( {x + 1} \right) + \left( {x + 1} \right)\left( {x + 2} \right)$$$$ + .... + \left( {x + \overline {n - 1} } \right)\left( {x + n} \right)$$$$ = 10n$$

has two consecutive integral solutions, then n is equal to :

A. 9
B. 10
C. 11
D. 12

**Answer:** C

<details><summary>Solution</summary>

$$\sum\limits_{r = 1}^n {\left( {x + r - 1} \right)\left( {x + r} \right)}  = 10n$$

$$ \Rightarrow $$ $$\sum\limits_{r = 1}^n {\left( {{x^2} + xr + \left( {r - 1} \right)x + {r^2} - r} \right)}  = 10n$$

$$ \Rightarrow $$ $$\sum\limits_{r = 1}^n {\left( {{x^2} + \left( {2r - 1} \right)x + r\left( {r - 1} \right)} \right)}  = 10n$$

$$ \Rightarrow $$ $$n{x^2} + \left\{ {1 + 3 + 5 + .... + \left( {2n - 1} \right)} \right\}x$$

$$ + \left\{ {1.2 + 2.3 + ... + \left( {n - 1} \right)n} \right\}$$ = 10n

$$ \Rightarrow $$ $$n{x^2} + {n^2}x + {{n\left( {{n^2} - 1} \right)} \over 3} = 10n$$

$$ \Rightarrow $$ $${x^2} + nx + {{\left( {{n^2} - 31} \right)} \over 3} = 0$$

Let $$\alpha $$ and $$\alpha $$ + 1 be its two solutions

$$ \therefore $$ $$\alpha $$ + ($$\alpha $$ + 1) = -n

$$ \Rightarrow $$ $$\alpha $$ = $${{ - n - 1} \over 2}$$ ....(1)

Also $$\alpha $$($$\alpha $$ + 1) = $${{\left( {{n^2} - 31} \right)} \over 3}$$ ......(2)

Putting value of (1) in (2), we get

$$ - \left( {{{n + 1} \over 2}} \right)\left( {{{1 - n} \over 2}} \right) = {{\left( {{n^2} - 31} \right)} \over 3}$$

$$ \Rightarrow $$ n^{2} = 121

$$ \Rightarrow $$ n = 11

</details>

---

### Q174. (JEE ADVANCED 2017 · easy)

a_{12} = ?

A. a_{11} + 2a_{10}
B. 2a_{11} + a_{10}
C. a_{11} $$-$$ a_{10}
D. a_{11} + a_{10}

**Answer:** D

<details><summary>Solution</summary>

$$\alpha $$^{2} = $$\alpha $$ + 1

$$\beta $$^{2} = $$\beta $$ + 1

a_{n} = p$$\alpha $$^{n} + q$$\beta $$^{n}

= p($$\alpha $$^{n$$-$$1} + $$\alpha $$^{n$$-$$2}) + q($$\beta $$^{n$$-$$1} + $$\beta $$^{n$$-$$2})

= a_{n$$-$$1} + a_{n$$-$$2}

$$ \therefore $$ a_{12} = a_{11} + a_{10}

</details>

---

### Q175. (JEE ADVANCED 2017 · medium)

If a_{4} = 28, then p + 2q =

A. 14
B. 7
C. 21
D. 12

**Answer:** D

<details><summary>Solution</summary>

$$\alpha  = {{1 + \sqrt 5 } \over 2}$$,

$$\beta  = {{1 - \sqrt 5 } \over 2}$$

$${a_4} = {a_3} + {a_2}$$

$$ = 2{a_2} + {a_1}$$

$$ = 3{a_1} + 2{a_0}$$

$$28 = p(3\alpha  + 2) + q(3\beta  + 2)$$

$$28 = (p + q)\left( {{3 \over 2} + 2} \right) + (p - q)\left( {{{3\sqrt 5 } \over 2}} \right)$$

$$ \therefore $$ p $$-$$ q = 0

and $$(p + q) \times {7 \over 2} = 28$$

$$ \Rightarrow $$ p + q = 8

$$ \Rightarrow $$ p = q = 4

$$ \therefore $$ p + 2q = 12

</details>

---

### Q176. (JEE MAIN 2016 · medium)

If x is a solution of the equation, $$\sqrt {2x + 1} $$ $$ - \sqrt {2x - 1}  = 1,$$ $$\,\,\left( {x \ge {1 \over 2}} \right),$$ then $$\sqrt {4{x^2} - 1} $$  is equal to :

A. $${3 \over 4}$$
B. $${1 \over 2}$$
C. 2
D. $$2\sqrt 2 $$

**Answer:** A

<details><summary>Solution</summary>

Given, 

$$\sqrt {2x + 1}  - \sqrt {2x - 1}  = 1$$

$$ \Rightarrow $$   $$\sqrt {2x + 1}  = 1 + \sqrt {2x - 1} $$

Squaring both sides, we get

2x + 1 $$=$$ 1 + 2x $$-$$ 1 + 2$$\sqrt {2x - 1} $$

$$ \Rightarrow $$   1 $$=$$ 2$$\sqrt {2x - 1} $$

$$ \Rightarrow $$   1 $$=$$ 4(2x $$-$$ 1)

$$ \Rightarrow $$   8x $$-$$ 4 $$=$$ 1

$$ \Rightarrow $$   x $$=$$ $${5 \over 8}$$

So,    $$\sqrt {4{x^2} - 1} $$

$$ = \sqrt {4\left( {{{25} \over {64}}} \right) - 1} $$

$$ = \sqrt {{{36} \over {64}}} $$

$$ = {6 \over 8}$$

$$ = {3 \over 4}$$

</details>

---

### Q177. (JEE MAIN 2016 · medium)

If the equations x^{2} + bx−1 = 0 and x^{2} + x + b = 0 have a common root different from −1, then $$\left| b \right|$$ is equal to :

A. $$\sqrt 2 $$
B. 2
C. 3
D. $$\sqrt 3 $$

**Answer:** D

<details><summary>Solution</summary>

Given,

x^{2} + bx $$-$$ 1 = 0 . . . . .(1)

and x^{2} + x + b = 0 . . . . . (2)

Performing (1) $$-$$ (2) we get, 

bx $$-$$ 1 $$-$$ x $$-$$ b = 0

$$ \Rightarrow $$    x(b $$-$$ 1) = b + 1

$$ \Rightarrow $$   x = $${{b + 1} \over {b - 1}}$$

putting value of x in equation (2),

$${\left( {{{b + 1} \over {b - 1}}} \right)^2} + \left( {{{b + 1} \over {b - 1}}} \right) + b = 0$$

$$ \Rightarrow $$   (b + 1)^{2} + (b + 1) (b $$-$$ 1) + b (b $$-$$ 1)^{2} = 0

$$ \Rightarrow $$    b^{2} + 2b + 1 + b^{2} $$-$$ 1 + b (b^{2} $$-$$ 2b + 1) = 0

$$ \Rightarrow $$    2b^{3} + 2b + b^{3} $$-$$ 2b^{2}  + b = 0

$$ \Rightarrow $$     b^{3} + 3b = 0

$$ \Rightarrow $$    b(b^{2} + 3) = 0

b^{2} = $$-$$ 3, b = 0

$$ \therefore $$    b = $$ \pm \sqrt 3 i$$

$$ \Rightarrow $$    $$\left| b \right|$$ = $$\sqrt 3 $$

</details>

---

### Q178. (JEE MAIN 2016 · medium)

The sum of all real values of $$x$$ satisfying the equation $${\left( {{x^2} - 5x + 5} \right)^{{x^2} + 4x - 60}}\, = 1$$ is :

A. $$6$$
B. $$5$$
C. $$3$$
D. $$-4$$

**Answer:** C

<details><summary>Solution</summary>

Given equation,
$${\left( {{x^2} - 5x + 5} \right)^{{x^2} + 4x - 60}} = 1$$

**Case 1 : **When x^{2} - 5x + 5 = 1 and x^{2} + 4x - 60 is any real no then this equation satisfy.

**Note :** When we put any real number as a power of 1 the value stays always 1 (1^{ any real no} = 1).

 x^{2} - 5x + 5 = 1

(x - 1)(x - 4) = 0

$$\therefore$$ x = 1, 4

**Case 2 : **When x^{2} - 5x + 5 is a real no and x^{2} + 4x - 60 = 0 then the given equation satisfy. As we know if power of any real no is zero then it will become 1((any real number)^{0} = 1).

For, x^{2} + 4x - 60 = 0

(x - 6)(x + 10) = 0

$$\therefore$$ x = 6, -10

**Case 3 :** When x^{2} - 5x + 5 = -1 and x^{2} + 4x - 60 is even this equation satisfy. As we know (-1)^{even} = 1.

For, x^{2} - 5x + 5 = -1

(x - 2)(x - 3) = 0

$$\therefore$$ x = 2, 3

But x can't be 3 because when x = 3 the value of x^{2} + 4x - 60 becomes 3^{2} + 4.3 - 60 = - 39 which is an odd number, then (-1)^{-39} = -1. So for x = 3 equation does not satisfy.
$$\therefore$$ The sum of all the real values = 1 + 4 + 6 + (-10) + 2 = 3

</details>

---

### Q179. (JEE ADVANCED 2016 · medium)

Let $$ - {\pi  \over 6} < \theta  <  - {\pi  \over {12}}.$$  Suppose $${\alpha _1}$$ and $${\beta_1}$$ are the roots of the equation $${x^2} - 2x\sec \theta  + 1 = 0$$ and $${\alpha _2}$$ and $${\beta _2}$$ are the roots of the equation $${x^2} + 2x\,\tan \theta  - 1 = 0.$$ $$If\,{\alpha _1} > {\beta _1}$$ and $${\alpha _2} > {\beta _2},$$  then $${\alpha _1} + {\beta _2}$$ equals

A. $$2\left( {\sec \theta  - \tan \theta } \right)$$
B. $$2\,\sec \,\theta $$
C. $$ - 2\tan \theta $$
D. $$0$$

**Answer:** C

<details><summary>Solution</summary>

Given, first equation $x^2-2 x \sec \theta+1=0$

Using quadratic equation formula we get,

$$
\begin{aligned}
x & =\frac{-(-2 \sec \theta) \pm \sqrt{(-2 \sec \theta)^2-4}}{2} \\\\
\Rightarrow & x=\frac{2 \sec \theta \pm \sqrt{4 \sec ^2 \theta-4}}{2} \\\\
\Rightarrow & x=\frac{2 \sec \theta \pm 2 \tan \theta}{2} \\\\
\Rightarrow & x=\sec \theta \pm \tan \theta \text { as } \theta \in\left(\frac{-\pi}{6}, \frac{-\pi}{2}\right) \\\\
\Rightarrow & \alpha_1=\sec \theta-\tan \theta \text { and } \beta_1=\sec \theta+\tan \theta
\end{aligned}
$$

Now, for the equation $x^2+2 x \tan \theta-1=0$

$$
\begin{aligned}
& x=\frac{-2 \tan \theta \pm \sqrt{4 \tan ^2 \theta+4}}{2} \\\\
\Rightarrow & x=\frac{-2 \tan \theta \pm 2 \sec \theta}{2} \\\\
\Rightarrow & x=-\tan \theta \pm \sec \theta \\\\
\Rightarrow & x=(\sec \theta-\tan \theta),-(\sec \theta+\tan \theta)
\end{aligned}
$$

Given, that $\alpha_2$ and $\beta_2$ are the roots of equation and $\alpha_2>\beta_2$

$$
\begin{aligned}
&\Rightarrow \alpha_2  =\sec \theta-\tan \theta, \beta_2=-(\sec \theta+\tan \theta) \\\\
&\Rightarrow \alpha_1+\beta_2  =(\sec \theta-\tan \theta)-(\sec \theta+\tan \theta) \\\\
& =\sec \theta-\tan \theta-\sec \theta-\tan \theta \\\\
&\Rightarrow \alpha_1+\beta_2  =-2 \tan \theta
\end{aligned}
$$

</details>

---

### Q180. (JEE MAIN 2015 · medium)

Let $$\alpha $$ and $$\beta $$ be the roots of equation $${x^2} - 6x - 2 = 0$$. If $${a_n} = {\alpha ^n} - {\beta ^n},$$  for $$n \ge 1,$$ then the value of $${{{a_{10}} - 2{a_8}} \over {2{a_9}}}$$  is equal to :

A. $$3$$
B. $$ - 3$$
C. $$6$$
D. $$ - 6$$

**Answer:** A

<details><summary>Solution</summary>

Given equation, x^{2} - 6x - 2 = 0

 Roots are $$\alpha $$ and $$\beta $$.

So, $$\alpha  + \beta  = 6$$ and $$\alpha \beta  =  - 2$$

In the question given, $${a_n} = {\alpha ^n} - {\beta ^n}$$

$$\therefore$$ $${a_8} = {\alpha ^8} - {\beta ^8}$$

and $${a_9} = {\alpha ^9} - {\beta ^9}$$

and $${a_{{10}}} = {\alpha ^{{10}}} - {\beta ^{10}}$$

Now, the given equation

$${{{a_{10}} - 2{a_8}} \over {2{a_9}}}$$

= $${{{\alpha ^{10}} - {\beta ^{10}} - 2\left( {{\alpha ^8} - {\beta ^8}} \right)} \over {2\left( {{\alpha ^9} - {\beta ^9}} \right)}}$$

=$${{{\alpha ^{10}} - {\beta ^{10}} + \alpha \beta \left( {{\alpha ^8} - {\beta ^8}} \right)} \over {2\left( {{\alpha ^9} - {\beta ^9}} \right)}}$$ (as $$\alpha \beta  =  - 2$$)

=$${{{\alpha ^{10}} - {\beta ^{10}} + {\alpha ^9}\beta  - \alpha {\beta ^9}} \over {2\left( {{\alpha ^9} - {\beta ^9}} \right)}}$$

= $${{{\alpha ^9}\left( {\alpha  + \beta } \right) - {\beta ^9}\left( {\alpha  + \beta } \right)} \over {2\left( {{\alpha ^9} - {\beta ^9}} \right)}}$$

= $${{\left( {\alpha  + \beta } \right)\left( {{\alpha ^9} - {\beta ^9}} \right)} \over {2\left( {{\alpha ^9} - {\beta ^9}} \right)}}$$

= $${{\left( {\alpha  + \beta } \right)} \over 2}$$

= $${6 \over 2}$$ (as $${ {\alpha  + \beta } }$$ = 6)

= 3

</details>

---

### Q181. (JEE ADVANCED 2015 · medium)

Let $$S$$ be the set of all non-zero real numbers $$\alpha $$ such that the quadratic equation $$\alpha {x^2} - x + \alpha  = 0$$ has two distinct real roots $${x_1}$$ and $${x_2}$$ satisfying the inequality $$\left| {{x_1} - {x_2}} \right| < 1.$$ Which of the following intervals is (are) $$a$$ subset(s) os $$S$$?

A. $$\left( { - {1 \over 2} - {1 \over {\sqrt 5 }}} \right)$$
B. $$\left( { - {1 \over {\sqrt 5 }},0} \right)$$
C. $$\left( {0,{1 \over {\sqrt 5 }}} \right)$$
D. $$\left( {{1 \over {\sqrt 5 }},{1 \over 2}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Given, x_{1} and x_{2} are roots of

$$\alpha {x^2} - x + \alpha  = 0$$

$$\therefore$$ $${x_1} + {x_2} = {1 \over \alpha }$$ and $${x_1}{x_2} = 1$$

Also, $$\left| {{x_1} - {x_2}} \right| $$ \Rightarrow {\left| {{x_1} - {x_2}} \right|^2} or, $${({x_1} + {x_2})^2} - 4{x_1}{x_2} $$ \Rightarrow {1 \over {{\alpha ^2}}} - 4 $$ \Rightarrow 5{\alpha ^2} - 1 > 0$$

or, $$(\sqrt 5 \alpha  - 1)(\sqrt 5 \alpha  + 1) > 0$$

$$\therefore$$ $$\alpha  \in \left( { - \infty , - {1 \over {\sqrt 5 }}} \right) \cup \left( {{1 \over {\sqrt 5 }},\infty } \right)$$ .....(i)

Also, $$D > 0$$

$$ \Rightarrow 1 - 4{\alpha ^2} > 0$$ or $$\alpha  \in \left( { - {1 \over 2},{1 \over 2}} \right)$$ ...... (ii)

$$\alpha  \in \left( { - {1 \over 2},{{ - 1} \over {\sqrt 5 }}} \right) \cup \left( {{1 \over {\sqrt 5 }},{1 \over 2}} \right)$$

</details>

---

### Q182. (JEE MAIN 2014 · medium)

Let $$\alpha $$ and $$\beta $$ be the roots of equation $$p{x^2} + qx + r = 0,$$ $$p \ne 0.$$ If $$p,\,q,\,r$$ in A.P. and $${1 \over \alpha } + {1 \over \beta } = 4,$$ then the value of $$\left| {\alpha  - \beta } \right|$$  is :

A. $${{\sqrt {34} } \over 9}$$
B. $${{2\sqrt 13 } \over 9}$$
C. $${{\sqrt {61} } \over 9}$$
D. $${{2\sqrt 17 } \over 9}$$

**Answer:** B

<details><summary>Solution</summary>

Let $$p,q,r$$ are in $$AP$$ 

$$ \Rightarrow 2q = p + r\,\,\,\,\,\,\,\,\,\,\,\,...\left( i \right)$$

Given $${1 \over \alpha } + {1 \over \beta } = 4 \Rightarrow {{\alpha  + \beta } \over {\alpha \beta }} = 4$$

We have $$\alpha  + \beta  =  - q/p$$ and $$\alpha \beta  = {r \over p}$$

$$ \Rightarrow {{ - {q \over p}} \over {{r \over p}}} = 4 \Rightarrow q =  - 4r\,\,\,\,\,\,\,\,...\left( {ii} \right)$$

From $$(i),$$ we have 

$$2\left( { - 4r} \right) = p + r \Rightarrow p =  - 9r$$

$$q =  - 4r$$

Now $$\left| {\alpha  - \beta } \right| = \sqrt {{{\left( {\alpha  + \beta } \right)}^2} - 4\alpha \beta } $$

$$ = \sqrt {{{\left( {{{ - q} \over p}} \right)}^2} - {{4r} \over p}} $$

$$ = {{\sqrt {{q^2} - 4pr} } \over {\left| p \right|}}$$

$$ = {{\sqrt {16{r^2} + 36{r^2}} } \over {\left| { - 9r} \right|}}$$

$$ = {{2\sqrt {13} } \over 9}$$

</details>

---

### Q183. (JEE MAIN 2014 · medium)

If $$a \in R$$ and the equation $$ - 3{\left( {x - \left[ x \right]} \right)^2} + 2\left( {x - \left[ x \right]} \right) + {a^2} = 0$$ (where [$$x$$] denotes the greater integer $$ \le x$$) has no integral solution, then all possible values of a lie in the interval :

A. $$\left( { - 2, - 1} \right)$$
B. $$\left( { - \infty , - 2} \right) \cup \left( {2,\infty } \right)$$
C. $$\left( { - 1,0} \right) \cup \left( {0,1} \right)$$
D. $$\left( {1,2} \right)$$

**Answer:** C

<details><summary>Solution</summary>

Given, $$ - 3{\left( {x - \left[ x \right]} \right)^2} + 2\left( {x - \left[ x \right]} \right) + {a^2} = 0$$

As we know, $$\left[ x \right] + \left\{ x \right\} = x$$

where $$\left[ x \right]$$ is integral part and $$\left\{ x \right\}$$ is fractional part.

$$\therefore$$$$\left\{ x \right\} = x - \left[ x \right]$$

Now put $$\left\{ x \right\}$$ inplace of $$x - \left[ x \right]$$ in the equation.

The new equation is $$ - 3{\left\{ x \right\}^2} + 2\left\{ x \right\} + {a^2} = 0$$
[**Note :** Question says this equation has no integral solution, it means $$\left\{ x \right\} \ne $$ 0. So, $$x$$ is not a integer.]

$$\therefore$$ $$\left\{ x \right\}$$ = $${{ - 2 \pm \sqrt {4 - 4 \times \left( { - 3} \right){a^2}} } \over { - 6}}$$

             = $${{ - 2 \pm \sqrt {4 + 12{a^2}} } \over { - 6}}$$

As $$\left\{ x \right\}$$ is fractional part so it is lies between 0 to 1($$0 \le \left\{ x \right\} < 1$$).

By considering positive sign, we get

$$0 \le {{ - 2 + \sqrt {4 + 12{a^2}} } \over { - 6}} < 1$$

$$ \Rightarrow $$$$0 \ge  - 2 + \sqrt {4 + 12{a^2}}  >  - 6$$

$$ \Rightarrow $$$$2 \ge  + \sqrt {4 + 12{a^2}}  >  - 4$$

$$\because$$$$ + \sqrt {4 + 12{a^2}} $$ is always positive which is greater than any negative no. So can ignore the inequality $$ + \sqrt {4 + 12{a^2}}  >  - 4$$

Consider this inequality, 

$$2 \ge  + \sqrt {4 + 12{a^2}} $$

$$ \Rightarrow $$ $$4 \ge 4 + 12{a^2}$$

$$ \Rightarrow $$ $$12{a^2} \le 0$$

$$ \Rightarrow $$ $${a^2} \le 0$$

$$ \Rightarrow $$ $${a^2} = 0$$

$$ \Rightarrow $$ $${a} = 0$$

If $$a$$ = 0 then $$ - 3{\left\{ x \right\}^2} + 2\left\{ x \right\} = 0$$ so $$\left\{ x \right\}$$ becomes 0 but question says $$\left\{ x \right\}$$ $$ \ne $$ 0.

So $$a$$ can't be 0.

Now by considering negative sign, we get

$$0 \le {{ - 2 - \sqrt {4 + 12{a^2}} } \over { - 6}} < 1$$

$$ \Rightarrow $$$$0 \ge  - 2 - \sqrt {4 + 12{a^2}}  >  - 6$$

$$ \Rightarrow $$$$2 \ge  - \sqrt {4 + 12{a^2}}  >  - 4$$

As 2 is always greater than $${ - \sqrt {4 + 12{a^2}} }$$. Ignore this inequality.

Now consider this inequality,

$$ - \sqrt {4 + 12{a^2}}  >  - 4$$

$$ \Rightarrow $$ $$\sqrt {4 + 12{a^2}}  < 4$$

$$ \Rightarrow $$  $$4 + 12{a^2} < 16$$

$$ \Rightarrow $$  $$12{a^2} < 12$$

$$ \Rightarrow $$  $${a^2} < 1$$

$$ \Rightarrow $$ $$\left( {{a^2} - 1} \right) < 0$$

$$ \Rightarrow $$ $$\left( {a + 1} \right)\left( {a - 1} \right) < 0$$

$$ \Rightarrow $$ $$ - 1 < a < 1$$

But earlier we found that $$a$$ $$ \ne $$ 0.

So, the range of $$a$$ is = $$\left( { - 1,0} \right) \cup \left( {0,1} \right)$$

</details>

---

### Q184. (JEE ADVANCED 2014 · medium)

The quadratic equation $$p(x)$$ $$ = 0$$  with real coefficients has purely imaginary roots. Then the equation $$p(p(x))=0$$ has

A. one purely imaginary root
B. all real roots
C. two real and two purely imaginary  roots
D. neither real nor purely imaginary roots

**Answer:** D

<details><summary>Solution</summary>

Given, a quadratic equation $$p(x)=0$$ with real coefficients has purely imaginary roots.

Let $$i \lambda$$ and $$-i \lambda$$ are the roots of $$p(x)=0$$ where $$i=\sqrt{-1}$$ and $$\lambda$$ is a real number except zero.

$$\begin{aligned}
& \therefore p(x)=a(x-i \lambda)(x+i \lambda) \\
& \Rightarrow p(x)=a\left(x^2+\lambda^2\right)
\end{aligned}$$

Now, $$\quad p(p(x))=0$$

$$\Rightarrow \quad a\left((p(x))^2+\lambda^2\right)=0$$

$$\Rightarrow a\left[a^2\left(x^2+\lambda^2\right)^2+\lambda^2\right]=0$$

$$\Rightarrow a^2\left(x^2+\lambda^2\right)^2+\lambda^2=0$$

$$\Rightarrow \quad\left(x^2+\lambda^2\right)^2=-\frac{\lambda^2}{a^2}$$

$$\Rightarrow \quad x^2+\lambda^2= \pm i \frac{\lambda}{a}$$

$$\Rightarrow \quad x^2= \pm i \frac{\lambda}{a}-\lambda^2$$

$$\Rightarrow \quad x= \pm \sqrt{ \pm i \frac{\lambda}{a}-\lambda^2}$$

Hence, $$p(p(x))=0$$ has four roots but all the roots are neither purely real nor purely imaginary.

Hint:

(i) In a quadratic equation imaginary roots are always in conjugate pair i.e, if one root is $$p+i q$$, then other root must be $$p-i q$$

(ii) A quadratic equation with real coefficients has purely imaginary roots, then consider $$\pm i \lambda$$ are the roots of the given quadratic, where $$\lambda \in \mathrm{R}-\{0\}$$.

</details>

---

### Q185. (JEE MAIN 2013 · easy)

If the equations $${x^2} + 2x + 3 = 0$$ and $$a{x^2} + bx + c = 0,$$ $$a,\,b,\,c\, \in \,R,$$  have a common root, then $$a\,:b\,:c\,$$ is

A. $$1:2:3$$
B. $$3:2:1$$
C. $$1:3:2$$
D. $$3:1:2$$

**Answer:** A

<details><summary>Solution</summary>

Given equations are 

$$\,\,\,\,\,\,\,\,\,\,\,\,{x^2} + 2x + 3 = 0\,\,\,\,\,...\left( i \right)$$

$$\,\,\,\,\,\,\,\,\,\,\,\,a{x^2} + bx + c = 0\,\,\,...\left( {ii} \right)$$

Roots of equation $$(i)$$  are imaginary roots.

According to the question $$(ii)$$ will also have both roots same as $$(i).$$ 

Thus $${a \over 1} = {b \over 2} = {c \over 3} = \lambda \left( {say} \right)$$

$$ \Rightarrow a = \lambda ,b = 2\lambda ,c = 3\lambda $$

Hence, required ratio is $$1:2:3$$

</details>

---

### Q186. (JEE ADVANCED 2013 · easy)

If $${3^x}\, = \,{4^{x - 1}},$$ then $$x\, = $$

A. $${{2{{\log }_3}\,2} \over {2{{\log }_3}\,2 - 1}}$$
B. $${2 \over {2 - {{\log }_2}\,3}}$$
C. $${1 \over {1 - {{\log }_4}\,3}}$$
D. $${{2{{\log }_2}\,3} \over {2{{\log }_2}\,3 - 1}}$$

**Answer:** A

<details><summary>Solution</summary>

Given, $$3^x=4^{x-1}$$

Taking $$\log$$ on both side with base 3

$$\begin{aligned}
& \Rightarrow \log _3 3^x=\log _3\left(4^{x-1}\right) \\
& \Rightarrow x \log _3 3=(x-1) \log _3 4 \\
& \Rightarrow \quad x .1=(x-1) \log _3 4 \\
& \Rightarrow \quad x=\frac{\log _3 4}{\log _3 4-1} \\
& \Rightarrow \quad x=\frac{1}{1-\frac{1}{\log _3 4}} \\
\end{aligned}$$

$$\text { According to base changing rule } \frac{1}{\log _3 4}=\log _4 3$$

$$\begin{array}{ll}
\therefore & x=\frac{1}{1-\log _4 3} \quad \text{... (i)}\\
\Rightarrow & x=\frac{1}{1-\log _{2^2} 3} \\
\Rightarrow & x=\frac{1}{1-\frac{1}{2} \log _2 3} \quad\left[\log _{a^m} x=\frac{1}{m} \log _a x\right] \\
\Rightarrow & x=\frac{2}{2-\log _2 3} \quad \text{... (ii)}
\end{array}$$

$$\begin{aligned}
& \Rightarrow \quad x=\frac{2}{2-\frac{1}{\log _3 2}} \\
& \Rightarrow \quad x=\frac{2 \log _3 2}{2 \log _3 2-1} \quad \text{... (iii)}
\end{aligned}$$

From equation (i), (ii) and (iii), it is clear that option (A), (B) and (C) are correct.

Hints:

(i) Base changing Rule $$\log _b^a=\frac{1}{\log _a^b}$$

(ii) $$\log _a x^n=n \log _a x$$

(iii) $$\log _{a^m} x=\frac{1}{m} \log _a x$$

</details>

---

### Q187. (JEE MAIN 2012 · medium)

The equation $${e^{\sin x}} - {e^{ - \sin x}} - 4 = 0$$  has:

A. infinite number of real roots
B. no real roots
C. exactly one real root
D. exactly four real roots

**Answer:** B

<details><summary>Solution</summary>

Given equation is $${e^{\sin x}} - {e^{ - \sin x}} - 4 = 0$$

Put $${e^{{\mathop{\rm sinx}\nolimits} \,}} = t$$ in the given equation, 

we get $${t^2} - 4t - 1 = 0$$

$$ \Rightarrow t = {{4 \pm \sqrt {16 + 4} } \over 2}$$

$$\,\,\,\,\,\,\,\,\,\,\, = {{4 \pm \sqrt {20} } \over 2}$$

$$\,\,\,\,\,\,\,\,\,\,\, = {{4 \pm 2\sqrt 5 } \over 2}$$

$$\,\,\,\,\,\,\,\,\,\,\, = 2 \pm \sqrt 5 $$

$$ \Rightarrow {e^{\sin x}} = 2 \pm \sqrt 5 $$ $$\,\,\,\,\,$$ (as $$t = {e^{\sin x}}$$)

$$ \Rightarrow {e^{\sin x}} = 2 - \sqrt 5 $$ and 

$$\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $${e^{\sin x}} = 2 + \sqrt 5 $$

$$ \Rightarrow {e^{\sin x}} = 2 - \sqrt 5  < 0$$  

and $$\,\,\,\,\,\,\sin x = \ln \left( {2 + \sqrt 5 } \right) > 1$$ So, rejected

Hence given equation has no solution.

$$\therefore$$ The equation has no real roots.

</details>

---

### Q188. (JEE ADVANCED 2012 · medium)

Let $$\alpha$$(a) and $$\beta$$(a) be the roots of the equation $$(\root 3 \of {1 + a}  - 1){x^2} + (\sqrt {1 + a}  - 1)x + (\root 6 \of {1 + a}  - 1) = 0$$ where $$a >  - 1$$. Then $$\mathop {\lim }\limits_{a \to {0^ + }} \alpha (a)$$ and $$\mathop {\lim }\limits_{a \to {0^ + }} \beta (a)$$ are

A. $$ - {5 \over 2}$$
B. $$ - {1 \over 2}$$
C. $$ - {7 \over 2}$$
D. $$ - {9 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

Let a + 1 = t^{6}. Thus, when a $$\to$$ 0, t $$\to$$ 1.

$$\therefore$$ $$({t^2} - 1){x^2} + ({t^3} - 1)x + (t - 1) = 0$$

$$ \Rightarrow (t - 1)\{ (t + 1){x^2} + ({t^2} + t + 1)x + 1\}  = 0$$,

as t $$\to$$ 1

$$2{x^2} + 3x + 1 = 0$$

$$ \Rightarrow 2{x^2} + 2x + x + 1 = 0$$

$$ \Rightarrow (2x + 1)(x + 1) = 0$$

Thus, x = $$-$$1, $$-$$1/2

or, $$\mathop {\lim }\limits_{a \to {0^ + }} \alpha (a) =  - {1 \over 2}$$

and $$\mathop {\lim }\limits_{a \to {0^ + }} \beta (a) =  - 1$$

</details>

---

### Q189. (JEE ADVANCED 2012 · medium)

The value of $$6 + {\log _{3/2}}\left( {{1 \over {3\sqrt 2 }}\sqrt {4 - {1 \over {3\sqrt 2 }}\sqrt {4 - {1 \over {3\sqrt 2 }}\sqrt {4 - {1 \over {3\sqrt 2 }}...} } } } \right)$$ is __________.


**Answer:** 4

<details><summary>Solution</summary>

$$6 + {\log _{{3 \over 2}}}\left( {{1 \over {3\sqrt 2 }}\sqrt {4 - {1 \over {3\sqrt 2 }}\sqrt {4 - {1 \over {3\sqrt 2 }}\sqrt {4 - {1 \over {3\sqrt 2 }}...} } } } \right)$$

Let $$\sqrt {4 - {1 \over {3\sqrt 2 }}\sqrt {4 - {1 \over {3\sqrt 2 }}} \sqrt {...} }  = y$$

$$\therefore$$ $$y = \sqrt {4 - {1 \over {3\sqrt 2 }}y} $$

$$ \Rightarrow {y^2} + {1 \over {3\sqrt 2 }}y - 4 = 0$$

$$ \Rightarrow 3\sqrt 2 {y^2} + y - 12\sqrt 2  = 0$$
$$\therefore$$ $$y = {{ - 1 \pm 17} \over {6\sqrt 2 }}$$ or $$y = {8 \over {3\sqrt 2 }}$$

Now,

$$6 + {\log _{{3 \over 2}}}\left( {{1 \over {3\sqrt 2 }}.y} \right) = 6 + {\log _{{3 \over 2}}}\left( {{1 \over {3\sqrt 2 }}.{8 \over {3\sqrt 2 }}} \right)$$

$$ = 6 + {\log _{{3 \over 2}}}\left( {{4 \over 9}} \right) = 6 + {\log _{{3 \over 2}}}{\left( {{3 \over 2}} \right)^{ - 2}}$$

$$ = 6 - 2.{\log _{{3 \over 2}}}\left( {{3 \over 2}} \right) = 4$$

</details>

---

### Q190. (JEE ADVANCED 2011 · medium)

A value of $$b$$ for which the equations 
$$$\matrix{
   {{x^2} + bx - 1 = 0}  \cr 
   {{x^2} + x + b = 0}  \cr 

 } $$$
have one root in common is

A. $$ - \sqrt 2 $$
B. $$ - i\sqrt 3$$
C. $$i\sqrt 5 $$
D. $$\sqrt 2 $$

**Answer:** B

<details><summary>Solution</summary>

The given equations are

$${x^2} + bx - 1 = 0$$

$${x^2} + x + b = 0$$ ....... (1)

Common root is $$(b - 1)x - 1 - b = 0$$.

$$ \Rightarrow x = {{b + 1} \over {b - 1}}$$

This value of x satisfies Eq. (1), we get

$${{{{(b + 1)}^2}} \over {{{(b - 1)}^2}}} + {{b + 1} \over {b - 1}} + b = 0$$

$$ \Rightarrow b = i\sqrt 3 ,\, - i\sqrt 3 ,\,0$$

</details>

---

### Q191. (JEE ADVANCED 2011 · medium)

Let $$\left( {{x_0},{y_0}} \right)$$ be the solution  of the following equations 

$$\matrix{
   {{{\left( {2x} \right)}^{\ell n2}}\, = {{\left( {3y} \right)}^{\ell n3}}}  \cr 
   {{3^{\ell nx}}\, = {2^{\ell ny}}}  \cr 

 } $$

Then $${x_0}$$ is

A. $${1 \over 6}$$
B. $${1 \over 3}$$
C. $${1 \over 2}$$
D. $$6$$

**Answer:** C

<details><summary>Solution</summary>

We have,

$${(2x)^{\ln 2}} = {(3y)^{\ln 3}}$$ ...... (1)

$${3^{\ln x}} = {2^{\ln y}}$$ ....... (2)

$$ \Rightarrow (\log x)(\log 3) = (\log y)\log 2$$

$$ \Rightarrow \log y = {{(\log x)(\log 3)} \over {\log 2}}$$ ........ (3)

Taking log both sides of Eq. (1), we get

$$(\log 2)\{ \log 2 + \log x\}  = \log 3\{ \log 3 + \log y\} $$

$${(\log 2)^2} + (\log 2)(\log x) = {(\log 3)^2} + {{{{(\log 3)}^2}(\log x)} \over {\log 2}}$$ from Eq. (3)

$$ \Rightarrow {(\log 2)^2} - {(\log 3)^2} = {{{{(\log 3)}^2} - {{(\log 2)}^2}} \over {\log 2}}(\log x)$$

$$ \Rightarrow  - \log 2 = \log x$$

$$ \Rightarrow x = {1 \over 2} \Rightarrow {x_0} = {1 \over 2}$$.

</details>

---

### Q192. (JEE ADVANCED 2011 · medium)

Let $$\alpha $$ and $$\beta $$  be the roots of $${x^2} - 6x - 2 = 0,$$ with $$\alpha  > \beta .$$  If $${a_n} = {\alpha ^n} - {\beta ^n}$$  for $$\,n \ge 1$$ then the value of $${{{a_{10}} - 2{a_8}} \over {2{a_9}}}$$  is

A. 1
B. 2
C. 3
D. 4

**Answer:** C

<details><summary>Solution</summary>

We have, $${a_n} = {\alpha ^n} - {\beta ^n}$$

$${\alpha ^2} - 6\alpha  - 2 = 0$$

Multiplying with $$\alpha$$^{8} on both sides, we get

$${\alpha ^{10}} - 6{\alpha ^9} - 2{\alpha ^8} = 0$$ ..... (1)

Similarly, $${\beta ^{10}} - 6{\beta ^9} - 2{\beta ^8} = 0$$ ..... (2)

From Eqs. (1) and (2), we get

$${\alpha ^{10}} - {\beta ^{10}} - 6({\alpha ^9} - {\beta ^9}) = 2({\alpha ^8} - {\beta ^8})$$

$$ \Rightarrow {a_{10}} - 6{a_9} = 2{a_8} \Rightarrow {{{a_{10}} - 2{a_8}} \over {2{a_9}}} = 3$$.

</details>

---

### Q193. (JEE ADVANCED 2011 · medium)

The number of distinct real roots of $${x^4} - 4{x^3} + 12{x^2} + x - 1 = 0$$


**Answer:** 2

<details><summary>Solution</summary>

Let $$f(x) = {x^4} - 4{x^3} + 12{x^2} + x - 1 = 0$$

$$f'(x) = 4{x^3} - 12{x^2} + 24x + 1 = 4({x^3} - 3{x^2} + 6x) + 1$$

$$f''(x) = 12{x^2} - 24x + 24 = 12({x^2} - 2x + 2)$$

f''(x) has 0 real roots.

f(x) has maximum two distinct real roots as f(0) = $$-$$1.

</details>

---

### Q194. (JEE ADVANCED 2011 · easy)

The minimum value of the sum of real numbers $${a^{ - 5}},\,{a^{ - 4}},\,3{a^{ - 3}},\,1,\,{a^8}$$ and $${a^{10}}$$ where $$a > 0$$ is


**Answer:** 8

<details><summary>Solution</summary>

We have $${{{a^{ - 5}} + {a^{ - 4}} + {a^{ - 3}} + {a^{ - 3}} + {a^{ - 3}} + {a^8} + {a^{10}} + 1} \over 8} \ge 1$$

Therefore, the minimum value is 8.

</details>

---

### Q195. (JEE MAIN 2010 · medium)

If $$\alpha $$ and $$\beta $$ are the roots of the equation $${x^2} - x + 1 = 0,$$  then $${\alpha ^{2009}} + {\beta ^{2009}} = $$

A. $$\, - 1$$
B. $$\,  1$$
C. $$\,  2$$
D. $$\, - 2$$

**Answer:** B

<details><summary>Solution</summary>

$${x^2} - x + 1 = 0$$

$$ \Rightarrow x = {{1 \pm \sqrt {1 - 4} } \over 2}$$

$$x = {{1 \pm \sqrt 3 i} \over 2}$$

$$\alpha  = {1 \over 2} + i{{\sqrt 3 } \over 2} =  - {\omega ^2}$$

$$\beta  = {1 \over 2} - {{i\sqrt 3 } \over 2} =  - \omega $$

$${\alpha ^{2009}} + {\beta ^{2009}} = {\left( { - {\omega ^2}} \right)^{2009}} + {\left( { - \omega } \right)^{2009}}$$

$$ =  - {\omega ^2} - \omega  = 1$$

</details>

---

### Q196. (JEE ADVANCED 2010 · medium)

Let $$p$$ and $$q$$  be real numbers such that $$p \ne 0,\,{p^3} \ne q$$ and $${p^3} \ne  - q.$$ If $${p^3} \ne  - q.$$ and $$\,\beta $$ are nonzero complex numbers satisfying $$\alpha \, + \beta  =  - p\,$$ and $${\alpha ^3} + {\beta ^3} = q,$$  then a quadratic equation having $${\alpha  \over \beta }$$ and $${\beta  \over \alpha }$$  as its roots is

A. $$\left( {{p^3} + q} \right){x^2} - \left( {{p^3} + 2q} \right)x + \left( {{p^3} + q} \right) = 0$$
B. $$\left( {{p^3} + q} \right){x^2} - \left( {{p^3} - 2q} \right)x + \left( {{p^3} + q} \right) = 0$$
C. $$\left( {{p^3} - q} \right){x^2} - \left( {5{p^3} - 2q} \right)x + \left( {{p^3} - q} \right) = 0$$
D. $$\left( {{p^3} - q} \right){x^2} - \left( {5{p^3} + 2q} \right)x + \left( {{p^3} - q} \right) = 0$$

**Answer:** B

<details><summary>Solution</summary>

Sum of roots = $${{{\alpha ^2} + {\beta ^2}} \over {\alpha \beta }}$$ and product = 1

Given, $$\alpha$$ + $$\beta$$ = $$-$$ p and $$\alpha$$^{3} + $$\beta$$^{3} = q

$$ \Rightarrow (\alpha  + \beta )({\alpha ^2} - \alpha \beta  + {\beta ^2}) = q$$

$$\therefore$$ $${\alpha ^2} + {\beta ^2} - \alpha \beta  = {{ - q} \over p}$$ ..... (i)

and $${(\alpha  + \beta )^2} = {p^2}$$

$$ \Rightarrow {\alpha ^2} + {\beta ^2} + 2\alpha \beta  = {p^2}$$ ..... (ii)

From Eq. (i) and (ii), we get

$${\alpha ^2} + {\beta ^2} = {{{p^3} - 2q} \over {3p}}$$

and $$\alpha \beta  = {{{p^3} + q} \over {3p}}$$

$$\therefore$$ Required equation is

$${x^2} - {{({p^2} - 2q)x} \over {({p^3} + q)}} + 1 = 0$$

$$ \Rightarrow ({p^3} + q){x^2} - ({p^3} - 2q)x + ({p^3} + q) = 0$$

</details>

---

### Q197. (JEE MAIN 2009 · medium)

If the roots of the equation $$b{x^2} + cx + a = 0$$ imaginary, then for all real values of $$x$$, the expression $$3{b^2}{x^2} + 6bcx + 2{c^2}$$ is :

A. less than $$4ab$$
B. greater than $$-4ab$$
C. less than $$-4ab$$
D. greater than $$4ab$$

**Answer:** B

<details><summary>Solution</summary>

Given that roots of the equation 

$$b{x^2} + cx + a = 0$$ are imaginary

$$\therefore$$ $${c^2} - 4ab < 0\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( i \right)$$

Let $$y = 3{b^2}{x^2} + 6bc\,x + 2{c^2}$$

$$ \Rightarrow 3{b^2}{x^2} + 6bc\,x + 2{c^2} - y = 0$$

As $$x$$ is real, $$D \ge 0$$

$$ \Rightarrow 36{b^2}{c^2} - 12{b^2}\left( {2{c^2} - y} \right) \ge 0$$

$$ \Rightarrow 12{b^2}\left( {3{c^2} - 2{c^2} + y} \right) \ge 0$$

$$ \Rightarrow {c^2} + y \ge 0$$

$$ \Rightarrow y \ge  - {c^2}$$

But from eqn. $$(i),$$ $${c^2} < 4ab$$ 

or $$ - {c^2} >  - 4ab$$

$$\therefore$$ we get $$y \ge  - {c^2} >  - 4ab$$

$$y >  - 4ab$$

</details>

---

### Q198. (JEE ADVANCED 2009 · medium)

The smallest value of $$k$$, for which both the roots of the equation 
$$${x^2} - 8kx + 16\left( {{k^2} - k + 1} \right) = 0$$$
are real, distinct and have values at least 4, is


**Answer:** 2

<details><summary>Solution</summary>

We have $${x^2} - 8kx + 16({k^2} - k + 1) = 0$$

$$D > 0 \Rightarrow k > 1$$ ..... (1)

$${{ - b} \over {2a}} > 4 \Rightarrow {{8k} \over 2} > 4$$

$$ \Rightarrow k > 1$$ ..... (2)

Now, $$f(4) \ge 0 \Rightarrow 16 - 32k + 16({k^2} - k + 1) \ge 0$$

$${k^2} - 3k + 2 \ge 0$$

$$k \le 1 \cup k \ge 2$$ ..... (3)

Using Eqs. (1), (2) and (3), we get $${k_{\min }} = 2$$.

</details>

---

### Q199. (JEE MAIN 2008 · medium)

**STATEMENT - 1 :** For every natural number $$n \ge 2,$$ 
$$${1 \over {\sqrt 1 }} + {1 \over {\sqrt 2 }} + ........ + {1 \over {\sqrt n }} > \sqrt n .$$$
**STATEMENT - 2 :** For every natural number  $$n \ge 2,$$, 
$$$\sqrt {n\left( {n + 1} \right)}  < n + 1.$$$

A. Statement - 1 is false, Statement - 2 is true
B. Statement - 1 is true, Statement - 2 is true; Statement - 2 is a correct explanation for statement - 1
C. Statement - 1 is true, Statement - 2 is true; Statement - 2 is not a correct explanation for Statement - 1
D. Statement - 1 is true, Statement - 2 is false

**Answer:** B

<details><summary>Solution</summary>

Statements $$2$$ is  $$\sqrt {n\left( {n + 1} \right)}  < n + 1,n \ge 2$$

$$ \Rightarrow \sqrt n  < \sqrt {n + 1} ,n \ge 2$$ which is true

$$ \Rightarrow \sqrt 2  < \sqrt 3  < \sqrt 4  < \sqrt 5  <  -  -  -  -  -  - \sqrt n $$

Now $$\sqrt 2  < \sqrt n  \Rightarrow {1 \over {\sqrt 2 }} > {1 \over {\sqrt n }}$$

$$\sqrt 3  < \sqrt n  \Rightarrow {1 \over {\sqrt 3 }} > {1 \over {\sqrt n }};$$ 

$$\sqrt n  \le \sqrt n  \Rightarrow {1 \over {\sqrt n }} \ge {1 \over {\sqrt n }}$$

Also $${1 \over {\sqrt 1 }} > {1 \over {\sqrt n }}$$ 

$$\therefore$$ Adding all, we get 

$${1 \over {\sqrt 1 }} + {1 \over {\sqrt 2 }} + {1 \over {\sqrt 3 }} + ....... + {1 \over n} > {n \over {\sqrt n }} = \sqrt n $$

Hence both the statements are correct and statement $$2$$ is a correct explanation of statement $$-1.$$

</details>

---

### Q200. (JEE MAIN 2008 · medium)

The quadratic equations $${x^2} - 6x + a = 0$$ and $${x^2} - cx + 6 = 0$$ have one root in common. The other roots of the first and second equations are integers in the ratio 4 : 3. Then the common root is

A. 1
B. 4
C. 3
D. 2

**Answer:** D

<details><summary>Solution</summary>

Let the roots of equation $${x^2} - 6x + a = 0$$ be $$\alpha $$ 

and $$4$$ $$\beta $$ and that of the equation 

$${x^2} - cx + 6 = 0$$ be $$\alpha $$ and $$3\beta .$$ Then

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\alpha  + 4\beta  = 6;\,\,\,\,\,\,\,4\alpha \beta  = a$$

and $$\,\,\,\,\,\,\,\,\,\,\,\,\,\alpha  + 3\beta  = c;\,\,\,\,\,\,\,3\alpha \beta  = 6$$

$$ \Rightarrow \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,a = 8$$

$$\therefore$$ The equation becomes 

$${x^2} - 6x + 8 = 0$$

$$ \Rightarrow \left( {x - 2} \right)\left( {x - 4} \right) = 0$$

$$ \Rightarrow $$ roots are $$2$$ and $$4$$

$$ \Rightarrow \alpha  = 2,\beta  = 1$$

$$\therefore$$ Common root is $$2.$$

</details>

---

### Q201. (JEE ADVANCED 2008 · hard)

Let $$a,\,b,c$$, $$p,q$$ be real numbers. Suppose $$\alpha ,\,\beta $$ are the roots of the equation $${x^2} + 2px + q = 0$$ and $$\alpha ,{1 \over \beta }$$ are the roots of the equation $$a{x^2} + 2bx + c = 0,$$ where $${\beta ^2} \in \left\{ { - 1,\,0,\,1} \right\}$$ 
**STATEMENT - 1 :** $$\left( {{p^2} - q} \right)\left( {{b^2} - ac} \right) \ge 0$$ 

and
**STATEMENT - 2 :** $$b \ne pa$$ or $$c \ne qa$$

A. STATEMENT - 1 is True, STATEMENT - 2 is True;

STATEMENT - 2 is a correct explanation for 

STATEMENT - 1
B. STATEMENT - 1 is True, STATEMENT - 2 is True;

STATEMENT - 2 is **NOT** a correct explanation for

STATEMENT - 1
C. STATEMENT - 1 is True, STATEMENT - 2 is False
D. STATEMENT - 1 is False, STATEMENT - 2 is True

**Answer:** B

<details><summary>Solution</summary>

As a, b, c, p, q $$\in$$ R and the two given equations have exactly one common root.

$$\Rightarrow$$ Either both equations have real roots.

Or both equations have imaginary roots.

$$\Rightarrow$$ Either $$\Delta_1\ge0$$ and $$\Delta_2 > 0$$ or

$$\Delta_1 $$\Rightarrow~p^2-q\ge0$$ and $$b^2-ac\ge0$$

or $$p^2-q\le0$$ and $$b^2-ac\le0$$

$$\Rightarrow~(p^2-q)(b^2-ac)\ge0$$

$$\therefore$$ Statement 1 is true.

Also, we have $$\alpha\beta=q$$ and $${\alpha  \over \beta } = {c \over a}$$

$$\therefore$$ $${{\alpha \beta } \over {{\alpha  \over \beta }}} = {q \over c} \times a \Rightarrow {\beta ^2} = {{qa} \over c}$$

As $$\beta  \ne 1$$ or $$-1$$

$$ \Rightarrow {\beta ^2} \ne 1$$

$$ \Rightarrow {{qa} \over c} \ne 1$$ or $$c \ne qa$$

Again as exactly one root $$\alpha$$ is common and $$\beta\ne1$$

$$\therefore$$ $$\alpha  + \beta  \ne \alpha  + {1 \over \beta } \Rightarrow {{ - 2b} \over a} \ne  - 2P$$

$$ \Rightarrow b \ne ap$$

$$\therefore$$ Statement 2 is correct.

But Statement 2 is not correct explanation of Statement 1.

</details>

---

### Q202. (JEE MAIN 2007 · medium)

If the difference between the roots of the equation $${x^2} + ax + 1 = 0$$ is less than $$\sqrt 5 ,$$ then the set of possible values of $$a$$ is

A. $$\left( {3,\infty } \right)$$
B. $$\left( { - \infty , - 3} \right)$$
C. $$\left( { - 3,3} \right)$$
D. $$\left( { - 3,\infty } \right)$$

**Answer:** C

<details><summary>Solution</summary>

Let $$\alpha $$ and $$\beta $$ are roots of the equation $${x^2} + ax + 1 = 0$$

So, $$\alpha  + \beta  =  - a$$ and $$\alpha \beta  = 1$$

given $$\left| {\alpha  - \beta } \right| < \sqrt 5 $$

$$ \Rightarrow \sqrt {{{\left( {\alpha  - \beta } \right)}^2} - 4\alpha \beta }  < \sqrt 5 $$

(as $${\left( {\alpha  - \beta } \right)^2} = {\left( {\alpha  + \beta } \right)^2} - 4\alpha \beta $$ )

$$ \Rightarrow \sqrt {{a^2} - 4}  < \sqrt 5 $$

$$ \Rightarrow {a^2} - 4 < 5$$

$$ \Rightarrow {a^2} - 9 < 0 \Rightarrow {a^2} < 9$$

$$ \Rightarrow  - 3 < a < 3$$

$$ \Rightarrow a \in \left( { - 3,3} \right)$$

</details>

---

### Q203. (JEE ADVANCED 2007 · easy)

Let $$\alpha ,\,\beta $$ be the roots of the equation $${x^2} - px + r = 0$$ and $${\alpha  \over 2},\,2\beta $$ be the roots of the equation $${x^2} - qx + r = 0$$. Then the value of $$r$$

A. $${2 \over 9}\left( {p - q} \right)\left( {2q - p} \right)$$
B. $${2 \over 9}\left( {q - p} \right)\left( {2p - q} \right)$$
C. $${2 \over 9}\left( {q - 2p} \right)\left( {2q - p} \right)$$
D. $${2 \over 9}\left( {2p - q} \right)\left( {2q - p} \right)$$

**Answer:** D

---

### Q204. (JEE ADVANCED 2007 · )

Let $$\alpha,\beta$$ be the roots of the equation $$x^2-px+r=0$$ and $$\frac{\alpha}{2},2\beta$$ be the roots of the equation $$x^2-qx+r=0$$. Then the value of r is

A. $$\frac{2}{9}(p-q)(2q-p)$$
B. $$\frac{2}{9}(q-p)(2p-q)$$
C. $$\frac{2}{9}(q-2p)(2q-p)$$
D. $$\frac{2}{9}(2p-q)(2q-p)$$

**Answer:** D

<details><summary>Solution</summary>

Since $$\alpha,\beta$$ are the roots of

$${x^2} - px + r = 0$$

$$\therefore$$ $$\alpha  + \beta  = p$$ and $$\alpha \beta  = r$$

We know that

$${\alpha  \over 2}$$ and 2$$\beta$$ are the roots of the equation $${x^2} - qx + r = 0$$

$$\therefore$$ $${\alpha  \over 2} + 2\beta  = q$$ and $${\alpha  \over 2} \times 2\beta  = r$$

Solving $$\alpha  + \beta  = p$$ and $${\alpha  \over 2} + 2\beta  = q$$

We get $$\alpha  = {2 \over 3}(2p - q)$$ and $$\beta  = {1 \over 3}(2q - p)$$

$$\alpha \beta  = r$$

$$r = {2 \over 9}(2p - q)(2q - p)$$

</details>

---

### Q205. (JEE MAIN 2006 · medium)

If $$x$$ is real, the maximum value of $${{3{x^2} + 9x + 17} \over {3{x^2} + 9x + 7}}$$ is

A. $${1 \over 4}$$
B. $$41$$
C. $$1$$
D. $${17 \over 7}$$

**Answer:** B

<details><summary>Solution</summary>

$$y = {{3{x^2} + 9x + 17} \over {3{x^2} + 9x + 7}}$$

$$3{x^2}\left( {y - 1} \right) + 9x\left( {y - 1} \right) + 7y - 17 = 0$$

$$D \ge 0$$ as $$x$$ is real

$$81{\left( {y - 1} \right)^2} - 4 \times 3\left( {y - 1} \right)\left( {7y - 17} \right) \ge 0$$

$$ \Rightarrow \left( {y - 1} \right)\left( {y - 41} \right) \le 0$$

$$ \Rightarrow 1 \le y \le 41$$

$$\therefore$$ Max value of $$y$$ is $$41$$

</details>

---

### Q206. (JEE MAIN 2006 · easy)

All the values of $$m$$ for which both roots of the equation $${x^2} - 2mx + {m^2} - 1 = 0$$ are greater than $$ - 2$$ but less then 4, lie in the interval

A. $$ - 2 < m < 0$$
B. $$m > 3$$
C. $$ - 1 < m < 3$$
D. $$1 < m < 4$$

**Answer:** C

<details><summary>Solution</summary>

Equation $${x^2} - 2mx + {m^2} - 1 = 0$$

$${\left( {x - m} \right)^2} - 1 = 0$$

or $$\left( {x - m + 1} \right)\left( {x - m - 1} \right) = 0$$

$$x = m - 1,m + 1$$

$$m - 1 >  - 2$$ and $$m + 1 < 4$$

$$ \Rightarrow m >  - 1$$ and $$m<3$$ 

or $$\,\,\, - 1 < m < 3$$

</details>

---

### Q207. (JEE MAIN 2006 · medium)

If the roots of the quadratic equation $${x^2} + px + q = 0$$ are $$\tan {30^ \circ }$$ and $$\tan {15^ \circ }$$, respectively, then the value of $$2 + q - p$$  is

A. 2
B. 3
C. 0
D. 1

**Answer:** B

<details><summary>Solution</summary>

$${x^2} + px + q = 0$$ 

Sum of roots $$ = \tan {30^ \circ } + \tan {15^ \circ } =  - p$$

Products of roots $$ = \tan {30^ \circ }.\tan {15^ \circ } = q$$

$$\tan {45^ \circ } = {{\tan {{30}^ \circ } + \tan {{15}^ \circ }} \over {1 - \tan {{30}^ \circ }.\tan {{15}^ \circ }}}$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, = {{ - p} \over {1 - q}} = 1$$

$$ \Rightarrow  - p = 1 - q \Rightarrow q - p = 1$$

$$\therefore$$ $$2 + q - p = 3$$

</details>

---

### Q208. (JEE ADVANCED 2006 · )

Let $$a, b, c$$ be the sides of a triangle. No two of them are equal and $$\lambda \in R$$. If the roots of the equation $$x^{2}+2(a+b+c) x+3 \lambda(a b+b c+c a)=0$$ are real, then,

A. $$\lambda<\frac{4}{3}$$
B. $$\lambda>\frac{5}{3}$$
C. $$\lambda \in\left(\frac{1}{3}, \frac{5}{3}\right)$$
D. $$\lambda \in\left(\frac{4}{3}, \frac{5}{3}\right)$$

**Answer:** A

<details><summary>Solution</summary>

$$x^{2}+2(a+b+c) x+3 \lambda(a b+b c+c a)=0$$

For the given quadratic equation has real roots, we must have

$$\{2(a+b+c)\}^{2}-4 \times 3 \lambda(a b+b c+c a) \geq 0$$

i.e, Discriminant $$\geq 0$$

$$\Rightarrow 4(a+b+c)^{2} \geq 12 \lambda(a b+b c+a c)$$

$$\Rightarrow \lambda \leq \frac{4}{12} \frac{(a+b+c)^{2}}{(a b+b c+a c)}$$

$$\Rightarrow \lambda \leq \frac{(a+b+c)^{2}}{3(a b+b c+a c)}=\frac{\left(a^{2}+b^{2}+c^{2}\right)}{3(a b+b c+a c)}+\frac{2}{3}$$ ...... (i)

$$\left(\because(a+b+c)^{2}=a^{2}+b^{2}+c^{2}+2 a b+2 b c+2 a c\right)$$

In $$\triangle \mathrm{ABC}$$

$$|a-b| $$\Rightarrow \quad(a-b)^{2} $$\Rightarrow \quad a^{2}+b^{2}-2 a b Similarly $$b^{2}+c^{2}-2 b c $$a^{2}+c^{2}-2 a c Adding (ii), (iii) and (iv)

$$2\left(a^{2}+b^{2}+c^{2}\right)-2(a b+b c+a c) $$\left(a^{2}+b^{2}+c^{2}\right)$$

$$\Rightarrow a^{2}+b^{2}+c^{2} $$\Rightarrow \frac{a^{2}+b^{2}+c^{2}}{a b+b c+a c} From (i), we have

$$\lambda \leq \frac{a^{2}+b^{2}+c^{2}}{3(a b+b c+a c)}+\frac{2}{3}$$

$$\begin{array}{ll}
\Rightarrow  \lambda < \frac{2}{3}+\frac{2}{3} \quad \because \frac{a^{2}+b^{2}+c^{2}}{a b+b c+c a} < 2 \\
\Rightarrow \lambda < \frac{4}{3}
\end{array}$$

</details>

---

### Q209. (JEE ADVANCED 2006 · )

If roots of the equation $x^2-10 c x-11 d=0$ are $a, b$ and those of $x^2-10 a x-11 b=0$ are $c, d$, then the value of $a+b+c+d$ is $(a, b, c$ and $d$ are distinct numbers)


**Answer:** 1210

<details><summary>Solution</summary>

( $a, b$ ) roots of $x^2-10 c x-11 d=0$

( $c, \mathrm{~d}$ ) roots of $x^2-10 a x-11 b=0$

We know sum of roots

$$ \quad \begin{aligned} a+b=10 c \text { and } c+d & =10 a \\ \Rightarrow \quad a+b+c+d & =10(c+a) \end{aligned} $$

$$ \Rightarrow \quad(b+d)=9(a+c) $$

Now, we calculate $(c+a)$

Here product of root

$$ \begin{aligned} & & a b=-11 d \text { and } c d & =-11 b \\ \Rightarrow & & a b c d & =121 b d \\ \Rightarrow & & a c & =121 \end{aligned} $$

$$ \begin{aligned} & \text { Also } \,\,\,\,\,\,\,\,\, \,\,\,\,\,\,\,\,\, \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\quad a^2-10 c a-11 d=0 \\ &\,\,\,\,\,\,\,\,\, \,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, c^2-10 a c-11 b=0 \\ & \Rightarrow \quad \,\,\,\,\,\,\,\,\, \,\,\,\,\,\,\,\,\, c^2+a^2-20 a c-11(b+\mathrm{d})=0 \\ & \Rightarrow\,\,\, c^2+a^2+2 a c-22 a c-11 \times 9(a+c)=0 \\ & \Rightarrow \quad(a+c)^2-22 \times 121-11 \times 9(a+c)=0 \\ & \Rightarrow\,\,\,\,\,\,\,\,\, \quad(a+c)^2-99(a+c)-22 \times 121=0 \end{aligned} $$

$$ \begin{aligned} a+c & =\frac{99 \pm \sqrt{9801+88 \times 121}}{2} \\ & =\frac{99 \pm \sqrt{9801+10648}}{2} \\ & =\frac{99 \pm \sqrt{20449}}{2}=\frac{99 \pm 143}{2} \\ & =\frac{242}{2}, \frac{-44}{2}=121,-22 \end{aligned} $$

Discard the value of $a+c=-22$

$$ \begin{aligned}Hence,\,\, a+b+c+d & =121 \times 10 \\ & =1210 \end{aligned} $$

</details>

---

### Q210. (JEE MAIN 2005 · medium)

The value of $$a$$ for which the sum of the squares of the roots of  the equation $${x^2} - \left( {a - 2} \right)x - a - 1 = 0$$ 
 assume the least value is :

A. $$1$$
B. $$0$$
C. $$3$$
D. $$2$$

**Answer:** A

<details><summary>Solution</summary>

$${x^2} - \left( {a - 2} \right)x - a - 1 = 0$$

$$ \Rightarrow \alpha  + \beta  = a - 2;\,\,\alpha \beta  =  - \left( {a + 1} \right)$$

$${\alpha ^2} + {\beta ^2} = {\left( {\alpha  + \beta } \right)^2} - 2\alpha \beta $$

$$ = {a^2} - 2a + 6 = {\left( {a - 1} \right)^2} + 5$$

For min. value of $${\alpha ^2} + {\beta ^2}$$ where $$\alpha $$ is an integer

$$ \Rightarrow \,\,a = 1.$$

</details>

---

### Q211. (JEE MAIN 2005 · easy)

If the roots of the equation $${x^2} - bx + c = 0$$ be two consecutive integers, then $${b^2} - 4c$$ equals

A. $$-2$$
B. $$3$$
C. $$2$$
D. $$1$$

**Answer:** D

<details><summary>Solution</summary>

Let $$\alpha ,\,\,\alpha  + 1\,\,$$ be roots

Then $$\alpha  + \alpha  + 1 = b = $$ sum of -

roots $$\alpha \left( {\alpha  + 1} \right) = c$$

$$=$$ product of roots

$$\therefore$$ $${b^2} - 4c  $$ 

$$ = {\left( {2\alpha  + 1} \right)^2} - 4\alpha \left( {\alpha  + 1} \right)$$

$$ = 1.$$

</details>

---

### Q212. (JEE MAIN 2005 · easy)

If the roots of the equation $${x^2} - bx + c = 0$$ be two consecutive integers, then $${b^2} - 4c$$ equals

A. $$-2$$
B. $$3$$
C. $$2$$
D. $$1$$

**Answer:** D

<details><summary>Solution</summary>

Let n and (n + 1) be the roots of x^{2} $$-$$ bx + c = 0.

Then, n + (n + 1) = b and n(n + 1) = c

$$\therefore$$ b^{2} $$-$$ 4c = (2n + 1)^{2} $$-$$ 4n(n + 1)

= 4n^{2} + 4n + 1 $$-$$ 4n^{2} $$-$$ 4n = 1

</details>

---

### Q213. (JEE MAIN 2005 · medium)

The value of $$a$$ for which the sum of the squares of the roots of the equation 
$${x^2} - \left( {a - 2} \right)x - a - 1 = 0$$ assume the least value is

A. $$1$$
B. $$0$$
C. $$3$$
D. $$2$$

**Answer:** A

<details><summary>Solution</summary>

Given quadratic equation,

$${x^2} - \left( {a - 2} \right)x - a - 1 = 0$$

Let $$\alpha $$ and $$\beta $$ are the roots of the equation.

$$ \therefore $$ $$\alpha $$ + $$\beta $$ = $$a - 2$$

and $$\alpha $$$$\beta $$ = $$ - a - 1$$

Now $${\alpha ^2} + {\beta ^2} = {\left( {\alpha  + \beta } \right)^2} - 2\alpha \beta $$

$$ \Rightarrow $$ $${\alpha ^2} + {\beta ^2} = {\left( {a - 2} \right)^2} + 2\left( {a + 1} \right)$$

$$ \Rightarrow $$ $${\alpha ^2} + {\beta ^2} = {a^2} - 2a + 6$$

$$ \Rightarrow $$ $${\alpha ^2} + {\beta ^2} = {\left( {a - 1} \right)^2} + 5$$

$$ \Rightarrow $$ The value of $${\alpha ^2} + {\beta ^2}$$ will be minimum, when $${a - 1}$$ = 0

$$ \Rightarrow $$ $${a = 1}$$

</details>

---

### Q214. (JEE MAIN 2005 · medium)

In a triangle $$PQR,\;\;\angle R = {\pi  \over 2}.\,\,If\,\,\tan \,\left( {{P \over 2}} \right)$$ and $$ \tan \left( {{Q \over 2}} \right)$$ are the roots of $$a{x^2} + bx + c = 0,\,\,a \ne 0$$  then

A. $$a = b + c$$
B. $$c = a + b$$
C. $$b = c$$
D. $$b = a + c$$

**Answer:** B

<details><summary>Solution</summary>

$$\angle $$R = 90^{o} $$ \therefore $$ $$\angle $$P + $$\angle $$Q = 90^{o}

$$ \Rightarrow $$ $${P \over 2} + {Q \over 2} = {{90} \over 2} = 45$$^{o}

$$\tan \left( {{P \over 2}} \right),\tan \left( {{Q \over 2}} \right)$$ are the roots of $$a{x^2} + bx + c = 0$$

$$ \therefore $$ $$\tan \left( {{P \over 2}} \right) + \tan \left( {{Q \over 2}} \right) =  - {b \over a},\,\,$$ 

and $$\tan \left( {{P \over 2}} \right).\tan \left( {{Q \over 2}} \right) = {c \over a}$$ 

$${{\tan \left( {{P \over 2}} \right) + \tan \left( {{Q \over 2}} \right)} \over {1 - \tan \left( {{P \over 2}} \right)\tan \left( {{Q \over 2}} \right)}}$$

$$ = \tan \left( {{P \over 2} + {Q \over 2}} \right) $$= tan 45^{o} = 1

$$ \Rightarrow {{ - {b \over a}} \over {1 - {c \over a}}} = 1$$

$$ \Rightarrow  - {b \over a} = {a \over a} - {c \over a}$$

$$ \Rightarrow  - b = a - c$$ or $$c = a + b.$$

</details>

---

### Q215. (JEE MAIN 2005 · medium)

If both the roots of the quadratic equation $${x^2} - 2kx + {k^2} + k - 5 = 0$$  are less than 5, then $$k$$ lies in the interval

A. $$\left( {5,6} \right]$$
B. $$\left( {6,\,\infty } \right)$$
C. $$\left( { - \infty ,\,4} \right)$$
D. $$\left[ {4,\,5} \right]$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/HiOh1ToCX63QRtf2j/dHIRX4qS9FptwV6VHyC6M7ePchH4r/Zwp6TiixU9Jv3jtfuKZ0t8/image.png)

both roots are less than $$5,$$ 

then $$(i)$$ Discriminant $$ \ge 0$$

$$\left( {ii} \right)\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,p\left( 5 \right) > 0$$

$$\left( {iii} \right)\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,{{Sum\,\,of\,\,roots} \over 2} < 5$$

Hence $$\left( i \right)\,\,\,\,\,\,4{k^2} - 4\left( {{k^2} + k - 5} \right) \ge 0$$

$$4{k^2} - 4{k^2} - 4k + 20 \ge 0$$

$$4k \le 20 \Rightarrow k \le 5$$

$$\left( {ii} \right)\,\,\,\,\,f\left( 5 \right) > 0;25 - 10k + {k^2} + k - 5 > 0$$

or $${k^2} - 9k + 20 > 0$$

or $$k\left( {k - 4} \right) - 5\left( {k - 4} \right) > 0$$

or $$\left( {k - 5} \right)\left( {k - 4} \right) > 0$$

$$ \Rightarrow k \in \left( { - \infty ,4} \right) \cup \left( { - \infty ,5} \right)$$ 

$$\left( {iii} \right)\,\,\,\,\,\,{{Sum\,\,of\,\,roots} \over 2}$$

$$ =  - {b \over {2a}} = {{2k} \over 2} < 5$$

The intersection of $$(i)$$, $$(ii)$$ & $$(iii)$$ gives 

$$k \in \left( { - \infty ,4} \right).$$

</details>

---

### Q216. (JEE MAIN 2004 · easy)

Let two numbers have arithmetic mean 9 and geometric mean 4. Then these numbers are the roots of the quadratic equation

A. $${x^2} - 18x - 16 = 0$$
B. $${x^2} - 18x + 16 = 0$$
C. $${x^2} + 18x - 16 = 0$$
D. $${x^2} + 18x + 16 = 0$$

**Answer:** B

<details><summary>Solution</summary>

Let two numbers be a and b then $${{a + b} \over 2} = 9$$ 

and $$\sqrt {ab}  = 4$$

$$\therefore$$ Equation with roots $$a$$ and $$b$$ is 

$${x^2} - \left( {a + b} \right)x + ab = 0$$ 

$$ \Rightarrow {x^2} - 18x + 16 = 0$$

</details>

---

### Q217. (JEE MAIN 2004 · easy)

If $$\left( {1 - p} \right)$$   is a root of quadratic equation $${x^2} + px + \left( {1 - p} \right) = 0$$  then its root are

A. $$ - 1,2$$
B. $$ - 1,1$$
C. $$  0,-1$$
D. $$0,1$$

**Answer:** C

<details><summary>Solution</summary>

Let the second root be $$\alpha .$$

Then $$\alpha  + \left( {1 - p} \right) =  - p \Rightarrow \alpha  =  - 1$$

Also $$\alpha .\left( {1 - p} \right) = 1 - p$$

$$ \Rightarrow \left( {\alpha  - 1} \right)\left( {1 - p} \right) = 0$$

$$ \Rightarrow p = 1$$ [as $$\alpha  =  - 1$$]

$$\therefore$$ Roots are $$\alpha  =  - 1$$ and $$p-1=0$$

</details>

---

### Q218. (JEE MAIN 2004 · easy)

If one root of the equation $${x^2} + px + 12 = 0$$  is 4, while the equation $${x^2} + px + q = 0$$ has equal roots, 

then the value of $$'q'$$ is

A. 4
B. 12
C. 3
D. $${{49} \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

$$4$$ is a root of $${x^2} + px + 12 = 0$$

$$ \Rightarrow 16 + 4p + 12 = 0$$

$$ \Rightarrow p =  - 7$$

Now, the equation $${x^2} + px + q = 0$$

has equal roots. 

$$\therefore$$ $${p^2} - 4q = 0$$ $$ \Rightarrow q = {{{p^2}} \over 4} = {{49} \over 4}$$

</details>

---

### Q219. (JEE ADVANCED 2004 · easy)

For all $$'x',{x^2} + 2ax + 10 - 3a > 0,$$  then the interval in which '$$a$$' lies is

A. $$a <  - 5$$
B. $$ - 5 < a < 2$$
C. $$a > 5$$
D. $$2 < a < 5$$

**Answer:** B

---

### Q220. (JEE ADVANCED 2004 · medium)

If one root is square of the other root of the equation $${x^2} + px + q = 0$$, then the realation between $$p$$ and $$q$$ is

A. $${p^3} - q\left( {3p - 1} \right) + {q^2} = 0$$
B. $${p^3} - q\left( {3p + 1} \right) + {q^2} = 0$$
C. $${p^3} + q\left( {3p - 1} \right) + {q^2} = 0$$
D. $${p^3} + q\left( {3p + 1} \right) + {q^2} = 0$$

**Answer:** A

---

### Q221. (JEE ADVANCED 2004 · hard)

If $$a,\,b,c$$ are positive real numbers. Then prove that 
$$${\left( {a + 1} \right)^7}{\left( {b + 1} \right)^7}{\left( {c + 1} \right)^7} > {7^7}\,{a^4}{b^4}{c^4}$$$


**Answer:** Solve it.

---

### Q222. (JEE MAIN 2003 · medium)

If the sum of the roots of the quadratic equation $$a{x^2} + bx + c = 0$$ is equal to the sum of the squares of their reciprocals, then $${a \over c},\,{b \over a}$$ and $${c \over b}$$ are in

A. Arithmetic - Geometric Progression
B. Arithmetic Progression
C. Geometric Progression
D. Harmonic Progression

**Answer:** D

<details><summary>Solution</summary>

$$a{x^2} + bx + c = 0,$$ $$\alpha  + \beta  = {{ - b} \over a},\alpha \beta  = {c \over a}$$

As for given condition, $$\alpha  + \beta  = {1 \over {{\alpha ^2}}} + {1 \over {{\beta ^2}}}$$

$$\alpha  + \beta  = {{{\alpha ^2} + {\beta ^2}} \over {{\alpha ^2}{\beta ^2}}} - {b \over a}$$

$$ = {{{{{b^2}} \over {{a^2}}} - {{2c} \over a}} \over {{{{c^2}} \over {{a^2}}}}}$$

On simplification $$2{a^2}c = a{b^2} + b{c^2}$$

$$ \Rightarrow {{2a} \over b} = {c \over a} + {b \over c}$$

$$ \Rightarrow {c \over a},{a \over b},{b \over c}$$ are in $$A.P.$$ 

$$\therefore$$ $${a \over c},{b \over a},\,\,\& \,\,$$ are in $$H.P.$$

</details>

---

### Q223. (JEE MAIN 2003 · medium)

The value of '$$a$$' for which one root of the quadratic equation 
$$$\left( {{a^2} - 5a + 3} \right){x^2} + \left( {3a - 1} \right)x + 2 = 0$$$

is twice as large as the other is

A. $$ - {1 \over 3}$$
B. $$  {2 \over 3}$$
C. $$ - {2 \over 3}$$
D. $$  {1 \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

Let the roots of given equation be $$\alpha $$ and $$2$$$$\alpha $$ then 

$$\alpha  + 2\alpha  = 3\alpha  = {{1 - 3a} \over {{a^2} - 5a + 3}}$$

and $$\alpha .2\alpha  = 2{\alpha ^2} = {2 \over {{a^2} - 5a + 3}}$$

$$ \Rightarrow \alpha  = {{1 - 3a} \over {3\left( {{a^2} - 5a + 3} \right)}}$$

$$\therefore$$ $$2\left[ {{1 \over 9}{{{{\left( {1 - 3a} \right)}^2}} \over {{{\left( {{a^2} - 5a + 3} \right)}^2}}}} \right]$$

$$ = {2 \over {{a^2} - 5a + 3}}$$

$${{{{\left( {1 - 3a} \right)}^2}} \over {\left( {{a^2} - 5a + 3} \right)}} = 9$$

or $$9{a^2} - 6a + 1$$

$$ = 9{a^2} - 45a + 27$$

or $$39a = 26$$ or $$a = {2 \over 3}$$

</details>

---

### Q224. (JEE MAIN 2003 · easy)

The number of real solutions of the equation $${x^2} - 3\left| x \right| + 2 = 0$$ is

A. 3
B. 2
C. 4
D. 1

**Answer:** C

<details><summary>Solution</summary>

$${x^2} - 3\left| x \right| + 2 = 0$$

$$ \Rightarrow {\left| x \right|^2} - 3\left| x \right| + 2 = 0$$

$$\left( {\left| x \right| - 2} \right)\left( {\left| x \right| - 1} \right) = 0$$

$$\left| x \right| = 1,2$$ or $$x =  \pm 1, \pm 2$$

$$\therefore$$ No. of solution $$=4$$

</details>

---

### Q225. (JEE ADVANCED 2003 · easy)

If $$\,\alpha  \in \left( {0,{\pi  \over 2}} \right)\,\,then\,\,\sqrt {{x^2} + x}  + {{{{\tan }^2}\alpha } \over {\sqrt {{x^2} + x} }}$$ is always greater than or equal to

A. $$2\,\tan \alpha \,$$
B. 1
C. 2
D. $${\sec ^2}\,\alpha $$

**Answer:** A

---

### Q226. (JEE ADVANCED 2003 · medium)

If $${x^2} + \left( {a - b} \right)x + \left( {1 - a - b} \right) = 0$$ where $$a,\,b\, \in \,R$$ then find the values of a for which equation has unequal real roots for all values of $$b$$.


**Answer:** $$a &gt; 1$$ 

---

### Q227. (JEE MAIN 2002 · medium)

Product of real roots of equation $${t^2}{x^2} + \left| x \right| + 9 = 0$$

A. is always positive
B. is always negative
C. does not exist
D. none of these

**Answer:** A

<details><summary>Solution</summary>

Product of real roots $$ = {9 \over {{t^2}}} > 0,\forall \,t\, \in R$$

$$\therefore$$ Product of real roots is always positive.

</details>

---

### Q228. (JEE MAIN 2002 · medium)

If $$\alpha  \ne \beta $$ but $${\alpha ^2} = 5\alpha  - 3$$ and $${\beta ^2} = 5\beta  - 3$$ then the equation having $$\alpha /\beta $$ and $$\beta /\alpha \,\,$$ as its roots is

A. $$3{x^2} - 19x + 3 = 0$$
B. $$3{x^2} + 19x - 3 = 0$$
C. $$3{x^2} - 19x - 3 = 0$$
D. $${x^2} - 5x + 3 = 0$$

**Answer:** A

<details><summary>Solution</summary>

We have $${\alpha ^2} = 5\alpha  - 3$$ and $${\beta ^2} = 5\beta  - 3;$$

$$ \Rightarrow \alpha \,\,\& \,\,\beta $$ are roots of 

equation,  $${x^2} = 5x - 3$$ or $${x^2} - 5x + 3 = 0$$

$$\therefore$$ $$\alpha  + \beta  = 5$$ and $$\alpha \beta  = 3$$

Thus, the equation having $${\alpha  \over \beta }\,\,\& \,\,{\beta  \over \alpha }$$ as its roots is 

$${x^2} - x\left( {{\alpha  \over \beta } + {\beta  \over \alpha }} \right) + {{\alpha \beta } \over {\alpha \beta }} = 0$$

$$ \Rightarrow {x^2} - x\left( {{{{\alpha ^2} + {\beta ^2}} \over {\alpha \beta }}} \right) + 1 = 0$$ 

or $$3{x^2} - 19x + 3 = 0$$

</details>

---

### Q229. (JEE MAIN 2002 · medium)

If $$a,\,b,\,c$$ are distinct $$ + ve$$ real numbers and $${a^2} + {b^2} + {c^2} = 1$$ then $$ab + bc + ca$$ is

A. less than 1
B. equal to 1
C. greater than 1
D. any real no.

**Answer:** A

<details><summary>Solution</summary>

As $$\,\,\,\,\,{\left( {a - b} \right)^2} + {\left( {b - c} \right)^2} + {\left( {c - a} \right)^2} > 0$$

$$ \Rightarrow 2\left( {{a^2} + {b^2} + {c^2} - ab - bc - ca} \right) > 0$$

$$ \Rightarrow 2 > 2\left( {ab + bc + ca} \right)$$

$$ \Rightarrow ab + bc + ca < 1$$

</details>

---

### Q230. (JEE MAIN 2002 · medium)

Difference between the corresponding roots of $${x^2} + ax + b = 0$$ and $${x^2} + bx + a = 0$$  is same and $$a \ne b,$$ then

A. $$a + b + 4 = 0$$
B. $$a + b - 4 = 0$$
C. $$a - b - 4 = 0$$
D. $$a - b + 4 = 0$$

**Answer:** A

<details><summary>Solution</summary>

Let $$\alpha ,\beta $$ and $$\gamma ,\delta $$ be the roots of the equations $${x^2} + ax + b = 0$$  

and $${x^2} + bx + a = 0$$ respectively.

$$\therefore$$ $$\alpha  + \beta  =  - a,\alpha \beta  = b$$ 

and $$\gamma  + \delta  =  - b,\gamma \delta  = a.$$

Given $$\left| {\alpha  - \beta } \right| = \left| {\gamma  - \delta } \right|$$

$$ \Rightarrow {\left( {\alpha  - \beta } \right)^2} = {\left( {\gamma  - \delta } \right)^2}$$

$$ \Rightarrow {\left( {\alpha  + \beta } \right)^2} - 4\alpha \beta  = {\left( {\gamma  + \delta } \right)^2} - 4\gamma \delta $$

$$ \Rightarrow {a^2} - 4b = {b^2} - 4a$$

$$ \Rightarrow \left( {{a^2} - {b^2}} \right) + 4\left( {a - b} \right) = 0$$ 

$$ \Rightarrow a + b + 4 = 0$$ 

( as $$a \ne b$$ )

</details>

---

### Q231. (JEE MAIN 2002 · medium)

If $$p$$ and $$q$$ are the roots of the equation $${x^2} + px + q = 0,$$ then

A. $$p = 1,\,\,q =  - 2$$
B. $$p = 0,\,\,q = 1$$
C. $$p =  - 2,\,\,q = 0$$
D. $$p =  - 2,\,\,q = 1$$

**Answer:** A

<details><summary>Solution</summary>

$$p + q =  - p$$ and $$pq = q \Rightarrow q\left( {p - 1} \right) = 0$$

$$ \Rightarrow q = 0$$ or $$p=1.$$ 

If $$q = 0,$$ then $$p=0.$$ i.e.$$p=q$$ 

$$\therefore$$ $$p=1$$ and $$q=-2.$$

</details>

---

### Q232. (JEE ADVANCED 2002 · easy)

If $${a_1},{a_2}.......,{a_n}$$ are positive real numbers whose product is a fixed number c, then the minimum value of $${a_1} + {a_2} + ..... + {a_{n - 1}} + 2{a_n}$$ is

A. $$n{(2c)^{1/n}}$$
B. $$(n + 1){c^{1/n}}$$
C. $$2n{c^{1/n}}$$
D. $$(n + 1)\,{(2c)^{1/n}}$$

**Answer:** A

---

### Q233. (JEE ADVANCED 2002 · medium)

The set of all real numbers x for which $${x^2} - \left| {x + 2} \right| + x > 0$$, is

A. $$( - \infty ,\, - 2) \cup (2,\infty )$$
B. $$( - \infty ,\, - \sqrt 2 ) \cup (\sqrt 2 ,\infty )$$
C. $$( - \infty ,\, - 1) \cup (1,\infty )$$
D. $$(\sqrt 2 ,\infty )$$

**Answer:** B

---

### Q234. (JEE ADVANCED 2001 · medium)

Let $$a,\,b,\,c$$ be real numbers with $$a \ne 0$$ and let $$\alpha ,\,\beta $$ be the roots of the equation $$a{x^2} + bx + c = 0$$. Express the roots of $${a^3}{x^2} + abcx + {c^3} = 0$$ in terms of $$\alpha ,\,\beta \,$$.


**Answer:** $${\alpha ^2}\beta ,\,\,\alpha {\beta ^2}$$ 

---

### Q235. (JEE ADVANCED 2000 · easy)

If a, b, c, d are positive real numbers such that a + b + c + d = 2, then M = (a + b) (c + d) satisfies the relation

A. $$0 \le M \le 1$$
B. $$1 \le M \le 2$$
C. $$2 \le M \le 3$$
D. $$3 \le M \le 4$$

**Answer:** A

---

### Q236. (JEE ADVANCED 2000 · easy)

If b > a, then the equation (x - a) (x - b) - 1 = 0 has

A. both roots in (a, b)
B. both roots in (- $$\infty $$, a)
C. both roots in (b, + $$\infty $$)
D. one root in (-  $$\infty $$, a) and the other in (b, +  $$\infty $$)

**Answer:** D

---

### Q237. (JEE ADVANCED 2000 · medium)

For the equation $$3{x^2} + px + 3 = 0$$. p > 0, if one of the root is square of the other, then p is equal to

A. 1/3
B. 1
C. 3
D. 2/3

**Answer:** C

---

### Q238. (JEE ADVANCED 2000 · easy)

If $$\alpha \,\text{and}\,\beta $$ $$(\alpha \, < \,\beta )$$ are the roots of the equation $${x^2} + bx + c = 0\,$$, where $$c < 0 < b$$, then

A. $$0 < \alpha \, < \,\beta \,$$
B. $$\alpha \, < \,0 < \beta \,<\left| \alpha  \right|$$
C. $$\alpha \, < \beta \, < 0\,$$
D. $$\alpha \, < \,0 < \left| \alpha  \right| < \beta $$

**Answer:** B

---

### Q239. (JEE ADVANCED 2000 · medium)

If $$\alpha ,\,\beta $$ are the roots of $$a{x^2} + bx + c = 0$$,  $$\,\left( {a \ne 0} \right)$$ and $$\alpha  + \delta ,\,\,\beta  + \delta $$ are the roots of $$A{x^2} + Bx + c = 0,$$   $$\left( {A \ne 0\,} \right)\,$$ for some contant $$\delta $$, then prove that $${{{b^2} - 4ac} \over {{a^2}}} = {{{B^2} - 4Ac} \over {{A^2}}}$$.


**Answer:** Solve it. 

---

### Q240. (JEE ADVANCED 1999 · medium)

If the roots of the equation $${x^2} - 2ax + {a^2} + a - 3 = 0$$ are real and less than 3, then

A. $$a < 2$$
B. $$2 \le a \le 3$$
C. $$3 < a \le 4$$
D. $$a > 4$$

**Answer:** A

---

### Q241. (JEE ADVANCED 1998 · easy)

Number of divisor of the form 4$$n$$$$ + 2\left( {n \ge 0} \right)$$ of the integer 240 is

A. 4
B. 8
C. 10
D. 3

**Answer:** A

---

### Q242. (JEE ADVANCED 1997 · medium)

Let $$S$$ be a square of unit area. Consider any quadrilateral which has one vertex on each side of $$S$$. If $$a,\,b,\,c$$ and $$d$$ denote the lengths of the sides of the quadrilateral, prove that $$2 \le {a^2} + {b^2} + {c^2} + {d^2} \le 4.$$


**Answer:** Solve it.

---

### Q243. (JEE ADVANCED 1997 · easy)

The sum of all the real roots of the equation $${\left| {x - 2} \right|^2} + \left| {x - 2} \right| - 2 = 0$$ is ............................


**Answer:** 4

---

### Q244. (JEE ADVANCED 1996 · easy)

Let n and k be positive such that $$n \ge {{k(k + 1)} \over 2}$$ . The number of solutions $$\,({x_1},\,{x_2},\,.....{x_k}),\,{x_1}\,\, \ge \,1,\,{x_2}\, \ge \,2,.......,{x_k} \ge k$$, all integers, satisfying $${x_1} + {x_2} + \,..... + {x_k} = n,\,$$ is......................................


**Answer:** $${{\left[ {k + \left( {n - {{k(k + 1)} \over 2}} \right) - 1} \right]!} \over {\left[ {n - {{k(k + 1)} \over 2}} \right]!\,(k - 1)\,!}}$$ 

---

### Q245. (JEE ADVANCED 1995 · medium)

Let $$a,\,b,\,c$$ be real. If $$a{x^2} + bx + c = 0$$ has two real roots $$\alpha $$ and $$\beta ,$$ where $$\alpha  <  - 1$$ and $$\beta  > 1,$$ then show that $$1 + {c \over a} + \left| {{b \over a}} \right| < 0.$$


**Answer:** Solve it. 

---

### Q246. (JEE ADVANCED 1994 · medium)

If p, q, r are + ve and are on A.P., the roots of quadratic equation $$p{x^2} + qx + r = 0$$ are all real for

A. $$\left| {{r \over p} - 7} \right| \ge 4\sqrt 3 $$
B. $$\left| {{p \over r} - 7} \right| \ge 4\sqrt 3 $$
C. all p and r
D. no p and r

**Answer:** B

---

### Q247. (JEE ADVANCED 1994 · easy)

Let $$p,q \in \left\{ {1,2,3,4} \right\}\,$$. The number of equations of the form $$p{x^2} + qx + 1 = 0$$ having real roots is

A. 15
B. 9
C. 7
D. 8

**Answer:** C

---

### Q248. (JEE ADVANCED 1994 · easy)

The number of points of intersection of two curves y = 2 sin x and y $$ = 5{x^2} + 2x + 3$$ is

A. 0
B. 1
C. 2
D. $$\infty $$

**Answer:** A

---

### Q249. (JEE ADVANCED 1992 · easy)

Let $$\alpha \,,\,\beta $$ be the roots of the equation (x - a) (x - b) = c, $$c \ne 0$$. Then the roots of the equation $$(x - \alpha \,)\,(x - \beta ) + c = 0$$ are

A. a, c
B. b, c
C. a, b
D. a + c, b + c

**Answer:** C

---

### Q250. (JEE ADVANCED 1991 · easy)

The product of $$n$$ positive numbers is unity.  Then their sum is

A. a positive integer
B. divisible by  $$n$$
C. equal to $$n + {1 \over n}$$
D. never less than $$n$$

**Answer:** D

---

### Q251. (JEE ADVANCED 1990 · easy)

The number of solutions of the equation sin$${(e)^x} = {5^x} + {5^{ - x}}$$ is

A. 0
B. 1
C. 2
D. Infinitely many

**Answer:** A

---

### Q252. (JEE ADVANCED 1990 · medium)

If $$\,x < 0,\,\,y < 0,\,\,x + y + {x \over y} = {1 \over 2}$$ and $$(x + y)\,{x \over y} =  - {1 \over 2}$$, then x =..........and y =.........


**Answer:** $$ - {\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 4$}}$$ ,$$ - {\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 4$}}$$

---

### Q253. (JEE ADVANCED 1989 · medium)

If $$\alpha $$ and $$\beta $$ are the roots of $${x^2}$$+ px + q = 0 and $${\alpha ^4},{\beta ^4}$$ are the roots of $$\,{x^2} - rx + s = 0$$, then the equation $${x^2} - 4qx + 2{q^2} - r = 0$$ has always

A. two real roots
B. two positive roots
C. two negative roots
D. one positive and one negative root.

**Answer:** D

---

### Q254. (JEE ADVANCED 1989 · medium)

Let a, b, c be real numbers, $$a \ne 0$$. If $$\alpha \,$$ is a root of $${a^2}{x^2} + bx + c = 0$$. $$\beta \,$$ is the root of $${a^2}{x^2} - bx - c = 0$$ and $$0 < \alpha \, < \,\beta $$, then the equation $${a^2}{x^2} + 2bx + 2c = 0$$ has a root $$\gamma $$ that always satisfies

A. $$\gamma  = {{\alpha  + \beta } \over 2}$$
B. $$\gamma  = \alpha + {\beta  \over 2}$$
C. $$\gamma  = \alpha $$
D. $$\alpha  < \gamma  < \beta $$

**Answer:** D

---

### Q255. (JEE ADVANCED 1989 · medium)

The equation $${x^{3/4{{\left( {{{\log }_2}\,\,x} \right)}^2} + {{\log }_2}\,\,x - 5/4}} = \sqrt 2 $$  has

A. at least one real solution
B. exactly three solutions
C. exactly one irrational solution
D. complex roots.

**Answer:** A

---

### Q256. (JEE ADVANCED 1989 · easy)

If x and y are positive real numbers and m, n are any positive integers, then $${{{x^n}\,{y^m}} \over {(1 + {x^{2n}})\,(1 + {y^{2m}})}} > {1 \over 4}$$

A. TRUE
B. FALSE

**Answer:** B

---

### Q257. (JEE ADVANCED 1988 · medium)

Solve $$\left| {{x^2} + 4x + 3} \right| + 2x + 5 = 0$$


**Answer:** $$ - 4,\,\left( { - 1\, - \sqrt 3 } \right)$$ 

---

### Q258. (JEE ADVANCED 1987 · medium)

If $$a,\,b,\,c,\,d$$ and p are distinct real numbers such that 
$$$\left( {{a^2} + {b^2} + {c^2}} \right){p^2} - 2\left( {ab + bc + cd} \right)p + \left( {{b^2} + {c^2} + {d^2}} \right) \le 0$$$

then  $$a,\,b,\,c,\,d$$

A. are in A. P.
B. are in G P.
C. are in H. P.
D. satisfy $$ab = cd$$

**Answer:** B

---

### Q259. (JEE ADVANCED 1987 · medium)

Find the set of all $$x$$ for which $${{2x} \over {\left( {2{x^2} + 5x + 2} \right)}}\, > \,{1 \over {\left( {x + 1} \right)}}$$


**Answer:** $$\left( { - 2,\, - 1} \right) \cup \left( {{{ - 2} \over 3},\,{{ - 1} \over 2}} \right)$$ 

---

### Q260. (JEE ADVANCED 1986 · medium)

If $$a,\,b$$ and $$c$$ are distinct positive numbers, then the expression 

$$\left( {b + c - a} \right)\left( {c + a - b} \right)\left( {a + b - c} \right) - abc$$ is

A. positive
B. negative
C. non-positive
D. non-negative

**Answer:** B

---

### Q261. (JEE ADVANCED 1986 · medium)

If $$S$$ is the set of all real $$x$$ such that $${{2x - 1} \over {2{x^3} + 3{x^2} + x}}$$ is positive, then $$S$$ contains

A. $$\left( { - \infty ,\, - {\textstyle{3 \over 2}}} \right)$$
B. $$\left( { - {3 \over 2},\, - {1 \over 4}} \right)$$
C. $$\left( { - {1 \over 4},\,{1 \over 2}} \right)$$
D. $$\left( {{1 \over 2},\,3} \right)\,\,\,\,$$

**Answer:** D

---

### Q262. (JEE ADVANCED 1986 · hard)

For $$a \le 0,$$  determine all real roots of the equation $$${x^2} - 2a\left| {x - a} \right| - 3{a^2} = 0$$$


**Answer:** $$\left\{ {a \pm a\sqrt 2 ,\,\, - a \pm a\sqrt 6 } \right\}$$ 

---

### Q263. (JEE ADVANCED 1986 · easy)

The solution of equation $${\log _7}\,{\log _5}\,\left( {\sqrt {x + 5}  + \sqrt x } \right) = 0$$ is ........................


**Answer:** 4 

---

### Q264. (JEE ADVANCED 1986 · easy)

If the quadratic equations $${x^2} + ax + b = 0$$  and $${x^2} + bx + a = 0$$ $$(a \ne b)$$ have a common root, then the numerical value of a + b is..........................


**Answer:** 1

---

### Q265. (JEE ADVANCED 1985 · medium)

If $${\log _{0.3}}\,(x\, - \,1) < {\log _{0.09}}(x - 1)$$, then x lies in the interval-

A. $$(2,\infty )$$
B. (1, 2)
C. (- 2, - 1)
D. none of these

**Answer:** A

---

### Q266. (JEE ADVANCED 1985 · medium)

Solve for $$x$$ ;   $${\left( {5 + 2\sqrt 6 } \right)^{{x^2} - 3}} + {\left( {5 - 2\sqrt 6 } \right)^{{x^2} - 3}} = 10$$


**Answer:** $$ \pm 2,\, \pm \sqrt 2 $$ 

---

### Q267. (JEE ADVANCED 1985 · medium)

If $$P(x) = a{x^2} + bx + c\,\,and\,\,Q(x) =  - a{x^2} + dx + c$$, where $$ac \ne \,0$$, then P(x) Q(x) = 0 has at least two real roots.

A. TRUE
B. FALSE

**Answer:** B

---

### Q268. (JEE ADVANCED 1985 · easy)

If $${n_1}$$, $${n_2}$$,.......$${n_p}$$ are p positive integers, whose sum is an even number, then the number of odd integers among them is odd.

A. TRUE
B. FALSE

**Answer:** B

---

### Q269. (JEE ADVANCED 1984 · easy)

The equation $$x - {2 \over {x - 1}} = 1 - {2 \over {x - 1}}$$ has

A. no root
B. one root
C. two equal root
D. infinitely many roots

**Answer:** A

---

### Q270. (JEE ADVANCED 1984 · easy)

If $$\,{a^2} + {b^2} + {c^2} = 1$$, then ab + bc + ca lies in the interval

A. $$[{1 \over 2},2]\,\,$$
B. $$[ - 1,2]$$
C. $$\,[ - {1 \over 2},1]\,$$
D. $$\,[ - 1,{1 \over 2}]\,\,$$

**Answer:** C

---

### Q271. (JEE ADVANCED 1984 · medium)

For real $$x$$, the function $$\,{{\left( {x - a} \right)\left( {x - b} \right)} \over {x - c}}$$ will assume all real values provided

A. $$a > b > c$$
B. $$a < b < c$$
C. $$a > c > b$$
D. $$a < c < b$$

**Answer:** C

---

### Q272. (JEE ADVANCED 1984 · medium)

If the product of the roots of the equation $$\,{x^2} - 3\,k\,x + 2\,{e^{2lnk}} - 1 = 0\,\,\,\,is\,7$$, then the roots are real for k = .................................


**Answer:** 2

---

### Q273. (JEE ADVANCED 1984 · medium)

If a < b < c < d, then the roots of the equation (x - a) (x - c) + 2 ( x - b) (x - d) = 0 are real and distinct.

A. TRUE
B. FALSE

**Answer:** B

---

### Q274. (JEE ADVANCED 1983 · medium)

If one root of the quadratic equation $$a{x^2} + bx + c = 0$$ is equal to the $$n$$-th power of the other, then show that 
$$${\left( {a{c^n}} \right)^{{1 \over {n + 1}}}} + {\left( {{a^n}c} \right)^{{1 \over {n + 1}}}} + b = 0$$$


**Answer:** Solve it.

---

### Q275. (JEE ADVANCED 1983 · medium)

Find all real values of $$x$$ which satisfy $${x^2} - 3x + 2 > 0$$ and $${x^2} - 2x - 4 \le 0$$


**Answer:** $$\left[ { - 1,1} \right) \cup \left( {2,4} \right]$$ 

---

### Q276. (JEE ADVANCED 1983 · easy)

The equation $$2{x^2} + 3x + 1 = 0$$ has an irrational root.

A. TRUE
B. FALSE

**Answer:** B

---

### Q277. (JEE ADVANCED 1982 · easy)

The number of real solutions of the equation $${\left| x \right|^2} - 3\left| x \right| + 2 = 0$$ is

A. 4
B. 1
C. 3
D. 2

**Answer:** A

---

### Q278. (JEE ADVANCED 1982 · easy)

Two towns A and B are 60 km apart. A school is to be built to serve 150 students in town A and 50 students in town B. If the total distance to be travelled by all 200 students is to be as small as possible, then the school should be built at

A. town B
B. 45 km from town A
C. town A
D. 45 km from town B

**Answer:** C

---

### Q279. (JEE ADVANCED 1982 · easy)

If p, q, r are any real numbers, then

A. max (p, q) < max (p, q, r )
B. min (p, q) = $${1 \over 2}\left( {p + q - \left| {p - q} \right|} \right)$$
C. max (p, q) < min (p, q, r)
D. none of these

**Answer:** B

---

### Q280. (JEE ADVANCED 1982 · medium)

The largest interval for which $${x^{12}} - {x^9} + {x^4} - x + 1 > 0$$ is

A. $$ - 4 < x \le 0$$
B. $$\,0 < x < 1$$
C. $$ - 100 < x < 100$$
D. $$ - \infty  < x < \infty $$

**Answer:** D

---

### Q281. (JEE ADVANCED 1982 · hard)

$$mn$$ squares of equal size are arranged to from a rectangle of dimension $$m$$ by $$n$$, where $$m$$ and $$n$$ are natural numbers. Two squares will be called ' neighbours ' if they have exactly one common side. A natural number is written in each square such that the number written in any square is the arithmetic mean of the numbers written in its neighbouring squares.Show that this is possible only if all the numbers used are equal.


**Answer:** Solve it. 

---

### Q282. (JEE ADVANCED 1982 · medium)

Show that the equation $${e^{\sin x}} - {e^{ - \sin x}} - 4 = 0$$ has no real solution.


**Answer:** Solve it.

---

### Q283. (JEE ADVANCED 1982 · easy)

If $$2 + i\sqrt 3 $$ is root of the equation $${x^2} + px + q = 0$$, where p and q are real, then (p, q) = (..........,....................).


**Answer:** - 4, 7

---

### Q284. (JEE ADVANCED 1982 · easy)

The coeffcient of $${x^{99}}$$ in the polynomial (x -1) (x - 2)...(x - 100) is ..............


**Answer:** - 5050

---

### Q285. (JEE ADVANCED 1981 · easy)

For every integer n > 1, the inequality $${(n!)^{1/n}} < {{n + 1} \over 2}$$ holds.

A. TRUE
B. FALSE

**Answer:** B

---

### Q286. (JEE ADVANCED 1980 · medium)

The least value of the expression $$2\,\,{\log _{10}}\,x\, - \,{\log _x}(0.01)$$ for x > 1, is

A. 10
B. 2
C. - 0.01
D. none of these.

**Answer:** B

---

### Q287. (JEE ADVANCED 1980 · medium)

If $$\,({x^2} + px + 1)\,$$ is a factor of $$(a{x^3} + bx + c)$$, then

A. $${a^2} + {c^2} =  - ab\,$$
B. $${a^2} - {c^2} =  - ab$$
C. $${a^2} - {c^2} = ab$$
D. none of these

**Answer:** C

---

### Q288. (JEE ADVANCED 1980 · medium)

Both the roots of the equation (x - b) (x - c) + (x - a) (x - c) + (x - a) (x - b) = 0 are always

A. positive
B. real
C. negative
D. none of these.

**Answer:** B

---

### Q289. (JEE ADVANCED 1980 · easy)

Let $$y = \sqrt {{{\left( {x + 1} \right)\left( {x - 3} \right)} \over {\left( {x - 2} \right)}}} $$ 
Find all the real values of $$x,$$ for which $$y$$ takes real values.


**Answer:** $$\left[ { - 1,\left. 1 \right)\, \cup \left[ {3,\left. \alpha  \right)} \right.} \right.$$ 

---

### Q290. (JEE ADVANCED 1980 · medium)

Find the solution set of the system 
$$$\matrix{
   {x + 2y + z = 1;}  \cr 
   {2x - 3y - w = 2;}  \cr 
   {x \ge 0;\,y \ge 0;\,z \ge 0;\,w \ge 0.}  \cr 

 } $$$


**Answer:** $$x = 1,\,y = 0,\,z = 0,\,w = 0$$ 

---

### Q291. (JEE ADVANCED 1980 · medium)

Given $${n^4} < {10^n}$$ for a fixed positive integer $$n \ge 2,$$ prove that $${\left( {n + 1} \right)^4} < {10^{n + 1}}.$$


**Answer:** Solve it.

---

### Q292. (JEE ADVANCED 1980 · medium)

For what values of $$m,$$ does the system of equations 
$$$\matrix{
   {3x + my = m}  \cr 
   {2x - 5y = 20}  \cr 

 } $$$
has solution satisfying the conditions $$x > 0,\,y > 0.$$


**Answer:** $$m \in \left( { - \alpha ,\, - {{15} \over 2}} \right) \cup \left( {30,\,\alpha } \right)$$ 

---

### Q293. (JEE ADVANCED 1979 · easy)

The equation x + 2y + 2z = 1 and 2x + 4y + 4z = 9 have

A. only one solution
B. only two solution
C. Infinite number of solutions
D. None of these.

**Answer:** D

---

### Q294. (JEE ADVANCED 1979 · medium)

If x, y and z are real and different and $$\,u = {x^2} + 4{y^2} + 9{z^2} - 6yz - 3zx - 2xy$$, then u is always.

A. non negative
B. zero
C. non positive
D. none of these

**Answer:** A

---

### Q295. (JEE ADVANCED 1979 · medium)

Let a > 0, b > 0 and c > 0. Then the roots of the equation $$a{x^2} + bx + c = 0$$

A. are real and negative
B. have negative real parts
C. both (a) and (b)
D. none of these

**Answer:** C

---

### Q296. (JEE ADVANCED 1979 · easy)

If $$\ell $$, m, n are real, $$\ell  \ne m$$, then the roots by the equation :

 $$(\ell  - m)\,{x^2} - 5\,(\ell  + m)\,x - 2\,(\ell  - m) = 0$$ are

A. Real and equal
B. Complex
C. Real and unequal
D. None of these.

**Answer:** C

---

### Q297. (JEE ADVANCED 1979 · medium)

If $$\alpha ,\,\beta $$ are the roots of $${x^2} + px + q = 0$$ and $$\gamma ,\,\delta $$ are the roots of $${x^2} + rx + s = 0,$$ evaluate $$\left( {\alpha  - \gamma } \right)\left( {\alpha  - \delta } \right)\left( {\beta  - \gamma } \right)$$ $$\left( {\beta  - \delta } \right)$$ in terms of $$p,\,q,\,r$$ and $$s$$. 
deduce the condition that the equations have a common root.


**Answer:** $$q{\left( {r - p} \right)^2} - p\left( {r - p} \right)\left( {s - q} \right) + {\left( {s - q} \right)^2};\,\,{\left( {q - s} \right)^2} = \left( {r - p} \right)\left( {ps - qr} \right)$$ 

---

### Q298. (JEE ADVANCED 1978 · medium)

Sketch the solution set of the following system of inequalities: 
$$${x^2} + {y^2} - 2x \ge 0;\,\,3x - y - 12 \le 0;\,\,y - x \le 0;\,\,y \ge 0.$$$


**Answer:** Solve it. 

---

### Q299. (JEE ADVANCED 1978 · medium)

Find all integers $$x$$ for which $$\left( {5x - 1} \right) < {\left( {x + 1} \right)^2} < \left( {7x - 3} \right).$$


**Answer:** 3

---

### Q300. (JEE ADVANCED 1978 · medium)

Show that the square of $$\,{{\sqrt {26 - 15\sqrt 3 } } \over {5\sqrt 2  - \sqrt {38 + 5\sqrt 3 } }}$$ is a rational number.


**Answer:** Solve it.

---

### Q301. (JEE ADVANCED 1978 · medium)

If $$\left( {m\,,\,n} \right) = {{\left( {1 - {x^m}} \right)\left( {1 - {x^{m - 1}}} \right).......\left( {1 - {x^{m - n + 1}}} \right)} \over {\left( {1 - x} \right)\left( {1 - {x^2}} \right).........\left( {1 - {x^n}} \right)}}$$ 
where $$m$$ and $$n$$ are positive integers $$\left( {n \le m} \right),$$ show that 

$$\left( {m,n + 1} \right) = \left( {m - 1,\,n + 1} \right) + {x^{m - n - 1}}\left( {m - 1,n} \right).$$


**Answer:** Solve it. 

---

### Q302. (JEE ADVANCED 1978 · medium)

Solve for $$x:{4^x} - {3^{^{x - {1 \over 2}}}}\, = {3^{^{x + {1 \over 2}}}}\, - {2^{2x - 1}}$$


**Answer:** $${3 \over 2}$$ 

---

### Q303. (JEE ADVANCED 1978 · easy)

Solve for $$x:\,\sqrt {x + 1}  - \sqrt {x - 1}  = 1.$$


**Answer:** $${5 \over 4}$$ 

---

### Q304. (JEE ADVANCED 1978 · medium)

Solve the following equation for $$x:\,\,2\,{\log _x}a + {\log _{ax}}a + 3\,\,{\log _{{a^2}x}}\,a = 0,a > 0$$


**Answer:** $${a^{{\raise0.5ex\hbox{$\scriptstyle { - 1}$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 2$}}}},\,\,{a^{{\raise0.5ex\hbox{$\scriptstyle { - 4}$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 3$}}}}$$ 

---

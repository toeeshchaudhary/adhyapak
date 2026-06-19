# Statistics — Previous-Year Questions

_153 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

A set of four observations has mean 1 and variance 13. Another set of six observations has mean 2 and variance 1 . Then, the variance of all these 10 observations is equal to :

A. 5.96
B. 6.14
C. 6.04
D. 6.24

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{array}{|l|l|l|l|l|l|l|l|l|l|l|l|l|l|} \hline \text { Observation } & \boldsymbol{x}_1 & \boldsymbol{x}_2 & \boldsymbol{x}_3 & \boldsymbol{x}_4 & \boldsymbol{n} & \text { Observation } & \boldsymbol{y}_1 & \boldsymbol{y}_2 & \boldsymbol{y}_3 & \boldsymbol{y}_4 & \boldsymbol{y}_5 & \boldsymbol{y}_6 & \boldsymbol{n} \\ \hline \text { Set } & 1 & 1 & 1 & 1 & 4 & \text { Set } & 2 & 2 & 2 & 2 & 2 & 2 & 6 \\ \hline \end{array} $$

$$  \text { Set } 1 \rightrightarrows \mu_x=\frac{\sum\limits_{i=1}^4 x_i}{4}=1 \ldots . (i)  $$

$\sigma_x^2=\left\lfloor\left(\frac{\sum\limits_{i=1}^4 x_i^2}{4}\right)-\mu_x^2\right\rfloor=13 \ldots \ldots(i i)$

Set $2 \rightrightarrows \mu_y=\frac{\sum\limits_{j=1}^6 y_j}{6}=2 \ldots \ldots(i i i)$

$\sigma_y^2=\left[\left(\frac{\sum\limits_{j=1}^6 y_j^2}{6}\right)-\mu_y^2\right]=1 \ldots \ldots(i v)$

We mathematically extract from equations $(i)$ and $(i i)$ :

$$ \sum\limits_{i=1}^4 x_i=4 \ldots .(\boldsymbol{v}) \quad \sum\limits_{i=1}^4 x_i^2=4\left(\mu_x^2+13\right)=4(1+13)=56 \ldots \ldots(\boldsymbol{v} \boldsymbol{i}) $$

We mathematically extract from equations (iii) and (iv) :

$$ \sum\limits_{j=1}^6 \boldsymbol{y}_j=12 \ldots .(\boldsymbol{v i i}) \quad \sum\limits_{j=1}^6 y_j^2=6\left(\boldsymbol{\mu}_y^2+1\right)=6(4+1)=30 \ldots \ldots(\boldsymbol{v i i i}) $$

We have mathematically compiled a summary of all the information in equations (v) through (viii) to compute the mean and the variance for the 10 datapoints in set $1 \cup$ set 2 :

$\mu_t=\frac{\sum\limits_{i=1}^4 x_i+\sum\limits_{j=1}^6 y_j}{4+6}=\frac{4+12}{10}=1.6 \ldots . .(\boldsymbol{i x})$

$\sigma_t^2=\left[\left(\frac{\sum_{i=1}^4 \boldsymbol{x}_i^2+\sum_{j=1}^6 \boldsymbol{y}_j^2}{4+6}\right)-\boldsymbol{\mu}_t^2\right]$

$=\frac{56+30}{4+6}-\begin{gathered} (1.6)^2\end{gathered}$

$=8.6-2.56=6.04$

</details>

---

### Q2. (JEE MAIN 2026 · medium)

Let the mean and the variance of seven observations $2,4, \alpha, 8, \beta, 12,14, \alpha<\beta$, be 8 and 16 respectively. Then the quadratic equation whose roots are $3 \alpha+2$ and $2 \beta+1$ is :

A. $x^2-35 x+306=0$
B. $x^2-41 x+420=0$
C. $x^2-45 x+506=0$
D. $x^2-37 x+342=0$

**Answer:** B

<details><summary>Solution</summary>

To find the required quadratic equation, we must first find the values of $\alpha$ and $\beta$. 

Given that there are 7 observations: $2, 4, \alpha, 8, \beta, 12, 14$. Let $n = 7$.

The mean of these observations ($\bar{x}$) is $8$. 

According to the formula for the mean:

$$ \bar{x} = \frac{\sum x_i}{n} $$

Substituting the given values:

$$ 8 = \frac{2 + 4 + \alpha + 8 + \beta + 12 + 14}{7} $$

$$ 56 = 40 + \alpha + \beta $$

$$ \alpha + \beta = 16 \quad \text{--- (1)} $$

Next, the variance ($\sigma^2$) is given as $16$. The formula for variance is:

$$ \sigma^2 = \frac{\sum x_i^2}{n} - (\bar{x})^2 $$

Substituting the known values:

$$ 16 = \frac{2^2 + 4^2 + \alpha^2 + 8^2 + \beta^2 + 12^2 + 14^2}{7} - (8)^2 $$

$$ 16 = \frac{4 + 16 + \alpha^2 + 64 + \beta^2 + 144 + 196}{7} - 64 $$

$$ 16 + 64 = \frac{424 + \alpha^2 + \beta^2}{7} $$

$$ 80 \times 7 = 424 + \alpha^2 + \beta^2 $$

$$ 560 = 424 + \alpha^2 + \beta^2 $$

$$ \alpha^2 + \beta^2 = 136 \quad \text{--- (2)} $$

Now, using the algebraic identity $(\alpha + \beta)^2 = \alpha^2 + \beta^2 + 2\alpha \beta $, we can find the product $\alpha \beta$:

$$ (16)^2 = 136 + 2\alpha \beta $$

$$ 256 = 136 + 2\alpha \beta $$

$$ 2\alpha \beta = 120 $$

$$ \alpha \beta = 60 $$

The numbers $\alpha$ and $\beta$ are the roots of the quadratic equation $t^2 - (\alpha + \beta)t + \alpha \beta = 0$:

$$ t^2 - 16t + 60 = 0 $$

$$ t^2 - 10t - 6t + 60 = 0 $$

$$ t(t - 10) - 6(t - 10) = 0 $$

$$ (t - 6)(t - 10) = 0 $$

Thus, the values are $6$ and $10$. Since we are given that $\alpha $$ \alpha = 6 $$

$$ \beta = 10 $$

We are asked to find the quadratic equation whose roots are $3\alpha + 2$ and $2\beta + 1$. Let's evaluate these roots:

$$ \text{First root} = 3(6) + 2 = 18 + 2 = 20 $$

$$ \text{Second root} = 2(10) + 1 = 20 + 1 = 21 $$

Now, let's find the sum and the product of the roots for our new quadratic equation:

$$ \text{Sum of roots} = 20 + 21 = 41 $$

$$ \text{Product of roots} = 20 \times 21 = 420 $$

The standard form of a quadratic equation is $x^2 - (\text{Sum of roots})x + (\text{Product of roots}) = 0$.

Substituting the values:

$$ x^2 - 41x + 420 = 0 $$

Hence, the correct option is Option B.

</details>

---

### Q3. (JEE MAIN 2026 · medium)

A data consists of 20 observations $x_1, x_2, \ldots, x_{20}$. If $\sum\limits_{i=1}^{20}\left(x_i+5\right)^2=2500$ and $\sum\limits_{i=1}^{20}\left(x_i-5\right)^2=100$, then the ratio of mean to standard deviation of this data is :

A. 2 : 1
B. 3 : 1
C. 3 : 2
D. 4 : 1

**Answer:** B

<details><summary>Solution</summary>

Let the mean of the 20 observations be $\bar{x}$ and the standard deviation be $\sigma$.

We are given:

$$ \sum_{i=1}^{20}(x_i+5)^2 = 2500 $$

and

$$ \sum_{i=1}^{20}(x_i-5)^2 = 100 $$

We will expand both expressions.

First,

$$ \sum_{i=1}^{20}(x_i+5)^2 = \sum_{i=1}^{20}(x_i^2+10x_i+25) $$

$$ = \sum x_i^2 + 10\sum x_i + 20\cdot 25 $$

$$ = \sum x_i^2 + 10\sum x_i + 500 $$

So,

$$ \sum x_i^2 + 10\sum x_i + 500 = 2500 $$

$$ \sum x_i^2 + 10\sum x_i = 2000 \qquad ...(1) $$

Now expand the second one:

$$ \sum_{i=1}^{20}(x_i-5)^2 = \sum_{i=1}^{20}(x_i^2-10x_i+25) $$

$$ = \sum x_i^2 - 10\sum x_i + 500 $$

So,

$$ \sum x_i^2 - 10\sum x_i + 500 = 100 $$

$$ \sum x_i^2 - 10\sum x_i = -400 \qquad ...(2) $$

Now add (1) and (2):

$$ 2\sum x_i^2 = 1600 $$

$$ \sum x_i^2 = 800 $$

Now subtract (2) from (1):

$$ 20\sum x_i = 2400 $$

$$ \sum x_i = 120 $$

Hence mean:

$$ \bar{x}=\frac{\sum x_i}{20}=\frac{120}{20}=6 $$

Now use the formula for standard deviation:

$$ \sigma = \sqrt{\frac{\sum x_i^2}{20} - \bar{x}^2} $$

$$ = \sqrt{\frac{800}{20} - 6^2} $$

$$ = \sqrt{40-36} $$

$$ = \sqrt{4}=2 $$

Therefore, the ratio of mean to standard deviation is

$$ \bar{x} : \sigma = 6:2 = 3:1 $$

So, the correct option is:

$$ \boxed{3:1} $$

Option B

</details>

---

### Q4. (JEE MAIN 2026 · hard)

A variable $X$ takes values $0,0,2,6,12,20, \ldots, n(n-1)$ with frequencies ${ }^n C_0,{ }^n C_1,{ }^n C_2,{ }^n C_3,{ }^n C_4,{ }^n C_5, \ldots,{ }^n C_n$, respectively. If the mean of this data is 60 , then its median is :

A. 56
B. 42
C. 72
D. 90

**Answer:** A

<details><summary>Solution</summary>

The given variable $X$ takes values

$$ 0,0,2,6,12,20,\ldots,n(n-1) $$

with corresponding frequencies

$$ {}^nC_0,{}^nC_1,{}^nC_2,{}^nC_3,{}^nC_4,{}^nC_5,\ldots,{}^nC_n $$

We notice that the values of $X$ follow the pattern

$$ X=r(r-1), \quad r=0,1,2,\ldots,n $$

and the corresponding frequency is

$$ {}^nC_r $$

So this is a discrete frequency distribution with:

- variate value $x_r=r(r-1)$

- frequency $f_r={}^nC_r$

Step 1: Use the formula for mean

Mean is given by

$$ \bar X=\frac{\sum f_r x_r}{\sum f_r} $$

So,

$$ \bar X=\frac{\sum_{r=0}^n {}^nC_r \, r(r-1)}{\sum_{r=0}^n {}^nC_r} $$

Given mean $=60$, so

$$ \frac{\sum_{r=0}^n {}^nC_r \, r(r-1)}{\sum_{r=0}^n {}^nC_r}=60 $$

Now use standard binomial identities:

$$ \sum_{r=0}^n {}^nC_r = 2^n $$

and

$$ \sum_{r=0}^n r(r-1)\,{}^nC_r = n(n-1)2^{n-2} $$

Hence,

$$ \bar X=\frac{n(n-1)2^{n-2}}{2^n} =\frac{n(n-1)}{4} $$

Given this is $60$:

$$ \frac{n(n-1)}{4}=60 $$

$$ n(n-1)=240 $$

$$ n^2-n-240=0 $$

$$ (n-16)(n+15)=0 $$

So,

$$ n=16 $$

Step 2: Write the values and frequencies for $n=16$

Now total frequency is

$$ N=\sum_{r=0}^{16} {}^{16}C_r = 2^{16}=65536 $$

To find the median, we need the value of $X$ whose cumulative frequency just exceeds $\dfrac{N}{2}$.

$$ \frac{N}{2}=32768 $$

Now frequencies are:

$$ {}^{16}C_0,{}^{16}C_1,{}^{16}C_2,\ldots,{}^{16}C_{16} $$

Using symmetry of binomial coefficients:

$$ {}^{16}C_0+{}^{16}C_1+\cdots+{}^{16}C_7 = \frac{1}{2}\left(2^{16}-{}^{16}C_8\right) $$

Since

$$ {}^{16}C_8=12870 $$

we get

$$ {}^{16}C_0+{}^{16}C_1+\cdots+{}^{16}C_7 = \frac{65536-12870}{2} =26333 $$

Now add ${}^{16}C_8$:

$$ 26333+12870=39203 $$

So the cumulative frequency crosses $32768$ at $r=8$.

Hence the median corresponds to

$$ X=8(8-1)=56 $$

Final Answer

$$ \boxed{56} $$

So, the correct option is **A**.

</details>

---

### Q5. (JEE MAIN 2026 · easy)

The mean deviation about the mean for the data

$$ \begin{array}{|c|c|c|c|c|c|c|} \hline x_i & 5 & 7 & 9 & 10 & 12 & 15 \\ \hline f_i & 8 & 6 & 2 & 2 & 2 & 6 \\ \hline \end{array} $$

$$ \text { is equal to: } $$

A. $$ \frac{40}{13} $$
B. $$ \frac{42}{13} $$
C. $$ \frac{44}{13} $$
D. $$ \frac{46}{13} $$

**Answer:** C

<details><summary>Solution</summary>

For a discrete frequency distribution, the mean deviation about the mean is

$$ \text{M.D. about mean}=\frac{\sum f_i |x_i-\bar{x}|}{\sum f_i} $$

First, find the mean $\bar{x}$.

Step 1: Calculate $\sum f_i$ and $\sum f_i x_i$

$ \begin{array}{|c|c|c|c|} \hline x_i & f_i & f_i x_i \\ \hline 5 & 8 & 40 \\ 7 & 6 & 42 \\ 9 & 2 & 18 \\ 10 & 2 & 20 \\ 12 & 2 & 24 \\ 15 & 6 & 90 \\ \hline \end{array} $

Now,

$$ \sum f_i = 8+6+2+2+2+6=26 $$

and

$$ \sum f_i x_i = 40+42+18+20+24+90=234 $$

So, the mean is

$$ \bar{x}=\frac{\sum f_i x_i}{\sum f_i}=\frac{234}{26}=9 $$

Step 2: Calculate $\sum f_i |x_i-\bar{x}|$

Since $\bar{x}=9$, we find $|x_i-9|$:

$ \begin{array}{|c|c|c|c|} \hline x_i & f_i & |x_i-9| & f_i|x_i-9| \\ \hline 5 & 8 & 4 & 32 \\ 7 & 6 & 2 & 12 \\ 9 & 2 & 0 & 0 \\ 10 & 2 & 1 & 2 \\ 12 & 2 & 3 & 6 \\ 15 & 6 & 6 & 36 \\ \hline \end{array} $

Now,

$$ \sum f_i |x_i-\bar{x}| = 32+12+0+2+6+36=88 $$

Step 3: Find mean deviation about the mean

$$ \text{M.D. about mean}=\frac{88}{26}=\frac{44}{13} $$

So, the correct answer is

$$ \boxed{\frac{44}{13}} $$

Hence, Option C is correct.

</details>

---

### Q6. (JEE MAIN 2026 · medium)

For 10 observations $x_1, x_2, \ldots, x_{10}$, if $\sum\limits_{i=1}^{10}\left(x_i+2\right)^2=180$ and $\sum\limits_{i=1}^{10}\left(x_i-1\right)^2=90$, then their standard deviation is :

A. 2
B. $$ \sqrt{3} $$
C. $$ 2\sqrt{2} $$
D. 3

**Answer:** D

<details><summary>Solution</summary>

$$\sum\limits_{i=1}^{10} (x_i + 2)^2 = 180$$

$$\sum\limits_{i=1}^{10} x_i^2 + 4\sum\limits_{i=1}^{10} x_i + \sum\limits_{i=1}^{10} 4 = 180$$

$$\sum\limits_{i=1}^{10} x_i^2 + 4\sum\limits_{i=1}^{10} x_i = 180 - 40 \quad \ldots (1)$$

Also $$\sum\limits_{i=1}^{10} (x_i - 1)^2 = 90$$

$$\sum\limits_{i=1}^{10} x_i^2 - 2\sum\limits_{i=1}^{10} x_i + \sum\limits_{i=1}^{10} 1 = 90$$

$$\sum\limits_{i=1}^{10} x_i^2 - 2\sum\limits_{i=1}^{10} x_i = 90 - 10 \quad \ldots (2)$$

$$\sum\limits_{i=1}^{10} x_i^2 + 4\sum\limits_{i=1}^{10} x_i = 140$$

$$\sum\limits_{i=1}^{10} x_i^2 - 2\sum\limits_{i=1}^{10} x_i = 80$$

$$\sum\limits_{i=1}^{10} x_i^2 = 100 \quad \text{and} \quad \sum\limits_{i=1}^{10} x_i = 10$$

$$\sigma^2 = \frac{\sum\limits_{i=1}^{10} x_i^2}{N} - \left(\frac{\sum\limits_{i=1}^{10} x_i}{N}\right)^2$$

$$= \frac{100}{10} - \left(\frac{10}{10}\right)^2$$

$$\sigma^2 = 10 - 1 = 9$$

$$\Rightarrow \sigma = 3$$

</details>

---

### Q7. (JEE MAIN 2026 · medium)

Suppose that the mean and median of the non-negative numbers $21,8,17, a, 51,103, b, 13,67,(a>b)$, are 40 and 21 , respectively. If the mean deviation about the median is 26 , then $2 a$ is equal to :

A. 109
B. 117
C. 161
D. 131

**Answer:** D

<details><summary>Solution</summary>

The given data set has $n = 9$ observations: $21, 8, 17, a, 51, 103, b, 13, 67$.

The mean ($\bar{x}$) of these numbers is given as $40$. 

The formula for the mean is:

$$ \text{Mean} = \frac{\text{Sum of all observations}}{n} $$

Substitute the given values into the formula:

$$ 40 = \frac{21 + 8 + 17 + a + 51 + 103 + b + 13 + 67}{9} $$

Multiply both sides by 9:

$$ 360 = 280 + a + b $$

$$ a + b = 360 - 280 $$

$$ a + b = 80 \quad \text{--- (Equation 1)} $$

The median ($M$) of the data is $21$. For $n = 9$ (an odd number), the median is the $\left(\frac{9 + 1}{2}\right)^{\text{th}} = 5^{\text{th}}$ observation when aligned in ascending order.

Let's arrange the known numbers in ascending order:

$8, 13, 17, 21, 51, 67, 103$

Here, there are exactly three numbers less than $21$ ($8, 13, 17$) and three numbers greater than $21$ ($51, 67, 103$). 

For $21$ to remain the middle (5th) observation among all 9 numbers, one of the unknown variables ($a$ or $b$) must be less than or equal to $21$, and the other must be greater than or equal to $21$. 

Since it is given that $a > b$, we can conclude:

$a \ge 21$ and $b \le 21$

The formula for mean deviation about the median is:

$$ \text{M.D. (M)} = \frac{\sum_{i=1}^{n} |x_i - M|}{n} $$

We are given that $\text{M.D. (M)} = 26$. 

Substitute the values:

$$ 26 = \frac{|21 - 21| + |8 - 21| + |17 - 21| + |a - 21| + |51 - 21| + |103 - 21| + |b - 21| + |13 - 21| + |67 - 21|}{9} $$

Multiply by 9 and simplify the absolute values for the known numbers:

$$ 234 = 0 + 13 + 4 + |a - 21| + 30 + 82 + |b - 21| + 8 + 46 $$

$$ 234 = 183 + |a - 21| + |b - 21| $$

$$ |a - 21| + |b - 21| = 234 - 183 $$

$$ |a - 21| + |b - 21| = 51 $$

From Step 2, we know that $a \ge 21 \implies |a - 21| = a - 21$ and $b \le 21 \implies |b - 21| = 21 - b$. Replacing these in the equation:

$$ (a - 21) + (21 - b) = 51 $$

$$ a - b = 51 \quad \text{--- (Equation 2)} $$

Now we have a system of two linear equations:

1) $a + b = 80$

2) $a - b = 51$

To find $2a$, simply add Equation 1 and Equation 2:

$$ (a + b) + (a - b) = 80 + 51 $$

$$ 2a = 131 $$

Therefore, the value of $2a$ is $131$.

Option D is the correct answer.

</details>

---

### Q8. (JEE MAIN 2026 · medium)

The mean and variance of **n** observations are 8 and 16, respectively. If the sum of the first (n − 1) observations is 48 and the sum of squares of the first (n − 1) observations is 496, then the value of n is :

A. 21
B. 16
C. 13
D. 7

**Answer:** D

<details><summary>Solution</summary>

$$X_1 + X_2 + 	....... + X_{n-1} + X_n = 8n$$

$$48 + x_n = 8n$$

$$\Rightarrow x_n = 8n - 48 \,\, \ldots (1)$$

$$\Rightarrow 16 = \frac{496 + x_n^2}{n} - (8)^2$$

$$\Rightarrow 80n = 496 + x_n^2$$

$$\Rightarrow x_n^2 = 80n - 496 \,\, \ldots (2)$$

$$\Rightarrow (8n - 48)^2 = 80n - 496$$

$$\Rightarrow 64(n - 6)^2 = 8(10n - 62)$$

$$\Rightarrow 8(n - 6)^2 = 10n - 62$$

$$\Rightarrow 4(n - 6)^2 = 5n - 31$$

$$\Rightarrow 4(n^2 - 36 - 12n) = 5n - 31$$

$$\Rightarrow 4n^2 + 144 - 48n = 5n - 31$$

$$\Rightarrow 4n^2 - 53n + 175 = 0$$

$$\Rightarrow 4n^2 - 28n - 25n + 175 = 0$$

$$\Rightarrow 4n(n - 7) - 25(n - 7) = 0$$

$$n = 7$$

</details>

---

### Q9. (JEE MAIN 2026 · easy)

If the mean of the data

table {width: 100%;border-collapse: collapse;margin: 20px 0;}th {background-color: blue;color: white;border: 1px solid lightgrey;padding: 10px;}td {border: 1px solid lightgrey;padding: 10px;text-align: left;}Class5-1010-1515-2020-2525-3030-35Frequency2k2854k + 15is 21, then $k$ is one of the roots of the equation:

A. $2x^2 - 23x - 10 = 0$
B. $4x^2 - 35x + 24 = 0$
C. $2x^2 - 19x - 10 = 0$
D. $2x^2 - 35x + 98 = 0$

**Answer:** C

<details><summary>Solution</summary>

For the grouped data, we first find the class marks of each class interval.

The classes are:

$$5-10,\; 10-15,\; 15-20,\; 20-25,\; 25-30,\; 30-35$$

So their class marks are:

$$7.5,\; 12.5,\; 17.5,\; 22.5,\; 27.5,\; 32.5$$

The frequencies are:

$$2,\; k,\; 28,\; 54,\; k+1,\; 5$$

Now use the formula for mean of grouped data:

$$\bar{x}=\frac{\sum f_i x_i}{\sum f_i}$$

Given mean $=21$.

Now calculate $\sum f_i$:

$$\sum f_i = 2+k+28+54+(k+1)+5$$

$$\sum f_i = 2k+90$$

Now calculate $\sum f_i x_i$:

$$\sum f_i x_i = 2(7.5)+k(12.5)+28(17.5)+54(22.5)+(k+1)(27.5)+5(32.5)$$

Now simplify step by step:

$$2(7.5)=15$$

$$28(17.5)=490$$

$$54(22.5)=1215$$

$$5(32.5)=162.5$$

$$(k+1)(27.5)=27.5k+27.5$$

So,

$$\sum f_i x_i = 15+12.5k+490+1215+27.5k+27.5+162.5$$

$$\sum f_i x_i = 40k+1910$$

Now apply the mean formula:

$$21=\frac{40k+1910}{2k+90}$$

Cross-multiply:

$$21(2k+90)=40k+1910$$

$$42k+1890=40k+1910$$

$$2k=20$$

$$k=10$$

Now we check which equation has $k=10$ as a root.

Option A:

$$2x^2-23x-10=0$$

Put $x=10$:

$$2(10)^2-23(10)-10=200-230-10=-40\neq 0$$

Option B:

$$4x^2-35x+24=0$$

Put $x=10$:

$$4(10)^2-35(10)+24=400-350+24=74\neq 0$$

Option C:

$$2x^2-19x-10=0$$

Put $x=10$:

$$2(10)^2-19(10)-10=200-190-10=0$$

So $10$ is a root.

Hence, the correct option is:

$$\boxed{\text{Option C } \; 2x^2-19x-10=0}$$

</details>

---

### Q10. (JEE MAIN 2026 · medium)

The mean and variance of 10 observations are 9 and 34.2 , respectively. If 8 of these observations are $2,3,5,10,11,13,15,21$, then the mean deviation about the median of all the 10 observations is

A. 7
B. 4
C. 5
D. 6

**Answer:** C

<details><summary>Solution</summary>

Let the missing observations be $x$ and $y$.

$$ \text { Mean }(\bar{x})=9: \frac{2+3+5+10+11+13+15+21+x+y}{10}=9 $$

$$ 80+x+y=90 \Rightarrow \mathbf{x}+\mathbf{y}=\mathbf{1 0} $$

$$ \text { Variance }\left(\sigma^2\right)=34.2 : \sigma^2=\frac{\sum x_i^2}{n}-(\bar{x})^2 $$

$$ \frac{2^2+3^2+5^2+10^2+11^2+13^2+15^2+21^2+x^2+y^2}{10}-9^2=34.2 $$

$$ \frac{4+9+25+100+121+169+225+441+x^2+y^2}{10}-81=34.2 $$

$$ \frac{1094+x^2+y^2}{10}=115.2 $$

$$ 1094+x^2+y^2=1152 \Rightarrow \mathbf{x}^2+\mathbf{y}^2=\mathbf{5 8} $$

Solving $x+y=10$ and $x^2+y^2=58$

To solve the system $x+y=10$ and $x^2+y^2=58$ by finding $x-y$ use the formula $x-y=\sqrt{2\left(x^2+y^2\right)-(x+y)^2}$ :

$$ x-y=\sqrt{2\left(x^2+y^2\right)-(x+y)^2} $$

$$ x-y=\sqrt{2(58)-(10)^2}=\sqrt{116-100}=\sqrt{16} $$

$$ x-y=4 $$

Now add these equations $x+y=10 \& x-y=4$

$$ 2 x=14 \Longrightarrow x=7 $$

Put $x=7$ in $x+y=10$

$$ 7+y=10 \Longrightarrow y=3 $$

missing numbers are 3 and 7 .

**Find the Median**

The 10 observations in ascending order are: $2,3,3,5,7,10,11,13,15,21$.

- Since $n=10$, the median is the average of the 5th and 6th terms : 

Median $=\frac{7+10}{2}=$ 8.5

Calculate Mean Deviation about Median

$$ \begin{aligned} & \text { M.D. }(\text { median })=\frac{\sum \mid x_i-\text { Median } \mid}{n} \\ & = \frac{|2-8.5|+|3-8.5|+|3-8.5|+|5-8.5|+|7-8.5|+|10-8.5|+|11-8.5|+|13-8.5|+|15-8.5|+|21-8.5|}{10} \\ & =\frac{6.5+5.5+5.5+3.5+1.5+1.5+2.5+4.5+6.5+12.5}{10}=\frac{50}{10}=\mathbf{5} \end{aligned} $$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Let $\mathrm{X}=\{x \in \mathrm{~N}: 1 \leq x \leq 19\}$ and for some $a, b \in \mathbb{R}, \mathrm{Y}=\{a x+b: x \in \mathrm{X}\}$. If the mean and variance of the elements of Y are 30 and 750 , respectively, then the sum of all possible values of $b$ is

A. 20
B. 100
C. 80
D. 60

**Answer:** D

<details><summary>Solution</summary>

$$ Y=\{a x+b: x \in X\} . \text { and } X=\{x \in \mathbb{N}: 1 \leq x \leq 19\} $$

mean for $Y$ is 30. 

$$\therefore $$ $(\bar{Y}=30)$

$\bar{Y}=\frac{\sum\limits_{i=1}^{19} Y_i}{19}$

$\Rightarrow \frac{\sum\limits_{i=1}^{19} a x_i+b}{19}=30$

$$\Rightarrow $$ $\sum\limits_{i=1}^{19} a x_i+\sum\limits_{i=1}^{19} b=19 \times 30$

$$\Rightarrow $$ $a(1+2+\cdots+19)+19 b=19 \times 30$

$$\Rightarrow $$ $a \times \frac{19 \times 20}{2}+19 b=570$

$$\Rightarrow $$ $$ 10 a+b=30 \Rightarrow a=\frac{30-b}{10} $$ .......(1)

Variance for $Y$ is 750

$$ \sigma^2=\frac{\sum\limits_{i=1}^{19} Y_i^2}{19}-(\bar{Y})^2=750 $$

$$\Rightarrow $$ $\frac{\sum\limits_{i=1}^{19}\left(a x_i+b\right)^2}{19}-(30)^2=750$

$$\Rightarrow $$ $\sum\limits_{i=1}^{19} a^2 x_i^2+b^2+2 a x_i=(750+900) 19$

$$\Rightarrow $$ $a^2 \sum\limits_{i=1}^{19}\left(x_i^2+b^2+2 a \sum\limits_{i=1}^{19} x_i\right)=1650 \times 19$

$$\Rightarrow $$ $a^2\left(1^2+2^2+\cdots+19^2\right)+\sum\limits_{i=1}^{19} b^2+2 a b(1+2+\cdots+19)=1650 \times 19$

$$\Rightarrow $$ $a^2 \cdot \frac{19 \times 20 \times 39}{6}+19 b^2+\frac{2 a b \times 19 \times 20}{2}=1650 \times 19$

$$\Rightarrow $$ $$ 130 a^2+b^2+20 a b=1650 $$ ......(2)

Substitute value of $a$ from (1) in equation (2)

$$ 130\left(\frac{30-b}{10}\right)^2+b^2+20 b\left(\frac{30-b}{10}\right)=1650 $$

$$\Rightarrow $$ $\frac{13}{10}\left(900+b^2-60 b\right)+b^2+60 b-2 b^2=1650$

$$\Rightarrow $$ $1170+1.3 b^2-78 b+10 b^2+600 b-20 b^2=16500$

$$\Rightarrow $$ $3 b^2-180 b-4800=0$

$$\Rightarrow $$ $b^2-60 b-1600=0$

Let roots of quadratic equation is $b_1, b_2$ 

So sum of possible values of $b=$ sum of roots

$$ b_1+b_2=\frac{- \text { coefficient of } b}{\text { coefficient of } b^2}=60 $$

</details>

---

### Q12. (JEE MAIN 2026 · medium)

The mean and variance of a data of 10 observations are 10 and 2 , respectively. If an observations $\alpha$ in this data is replaced by $\beta$, then the mean and variance become 10.1 and 1.99 , respectively. Then $\alpha+\beta$ equals

A. 15
B. 10
C. 5
D. 20

**Answer:** D

<details><summary>Solution</summary>

Given, total observation $n=10$

Initial mean $\bar{x}_1=10 $

$\Rightarrow \frac{\sum\limits_{i=1}^{10} x_i}{10}=10$

Sum of 10 observation $\sum_{i=1}^{10} x_i=10 \times 10=100$

Initial variance $$\sigma _1^2$$$=2$

$\begin{aligned} & \Rightarrow \frac{\sum\limits_{i=1}^{10} x_i^2}{n}-\left(\bar{x}_1\right)^2=2 \\ & \Rightarrow \sum\limits_{i=1}^{10} x_i^2=n\left[2+\left(\bar{x}_1\right)^2\right] =10\left[2+\left(10^2\right)\right]=1020\end{aligned}$

It is given that if $\alpha$ is replace by $\beta$ 

then, new mean $\left(\bar{x}_2\right)=10.1$

$$ \begin{aligned} & \bar{x}_2=\frac{100-\alpha+\beta}{10}=10.1 \\ & \Rightarrow  100-\alpha+\beta=101 \\ & \Rightarrow  \beta-\alpha=1......(1) \end{aligned} $$

Also new variance $\sigma_2^2=1.99$ (given)

$$\Rightarrow $$ $\sigma_2^2=\frac{1020-\alpha^2+\beta^2}{10}-(10.1)^2=1.99$

$$\Rightarrow $$ $1020-\alpha^2+\beta^2=10[1.99+102.01]$$=10 \times 104=1040$

$\begin{aligned} & \Rightarrow \beta^2-\alpha^2=20 \\\\ & \Rightarrow (\beta+\alpha)(\beta-\alpha)=20\end{aligned}$

$$\Rightarrow $$$(\beta+\alpha)(1)=20$ (substitute $\beta-\alpha=1)$

$$\Rightarrow $$ $\alpha+\beta=20$

</details>

---

### Q13. (JEE MAIN 2026 · easy)

If the mean and the variance of the data

$$ \begin{array}{|c|c|c|c|c|} \hline \text { Class } & 4-8 & 8-12 & 12-16 & 16-20 \\ \hline \text { Frequency } & 3 & \lambda & 4 & 7 \\ \hline \end{array} $$

are $\mu$ and 19 respectively, then the value of $\lambda+\mu$ is :

A. 21
B. 19
C. 18
D. 20

**Answer:** B

<details><summary>Solution</summary>

Class

    f_{i}

    x_{i}

    f_{i}·x_{i}

    f_{i}·x_{i}^{2}

  

  

    4–8

    3

    6

    18

    108

  

  

    8–12

    λ

    10

    10λ

    100λ

  

  

    12–16

    4

    14

    56

    784

  

  

    16–20

    7

    18

    126

    2268

  

  

    Total

    14 + $$\lambda $$

    

    200 + 10$$\lambda $$

    3160 + 100$$\lambda $$ 

  

$\begin{aligned} & \sum f_i=14+\lambda \\ & \sum f_i x_i=18+10 \lambda+56+126=200+10 \lambda \\ & \text { Mean } \mu=\frac{\sum f_i x_i}{\sum f_i}=\frac{200+10 \lambda}{14+\lambda} \\ & \sum f_i x_i^2=3\left(6^2\right)+\lambda\left(10^2\right)+4\left(14^2\right)+7\left(18^2\right)=108+100 \lambda+784+2268=3160+100 \lambda\end{aligned}$

$\begin{aligned} & \text { Variance }=\frac{\sum f_i x_i^2}{\sum f_i}-\mu^2=19 \\ & 19=\frac{3160+100 \lambda}{14+\lambda}-\left(\frac{200+10 \lambda}{14+\lambda}\right)^2 \\ & 19(14+\lambda)^2=(3160+100 \lambda)(14+\lambda)-(200+10 \lambda)^2 \\ & 19\left(196+28 \lambda+\lambda^2\right)=44240+4560 \lambda+100 \lambda^2-40000-4000 \lambda-100 \lambda^2 \\ & 3724+532 \lambda+19 \lambda^2=4240+560 \lambda \\ & 19 \lambda^2-28 \lambda-516=0\end{aligned}$

Solving for $\lambda$ using the quadratic formula:

$$ \lambda=\frac{28 \pm \sqrt{28^2-4(19)(-516)}}{38}=\frac{28 \pm 200}{38} $$

Taking the positive value, $\lambda=\frac{228}{38}=6$

Finding the mean $\mu$ :

$$ \mu=\frac{200+10(6)}{14+6}=\frac{260}{20}=13 $$

The value of $\lambda+\mu$ is:

$$ 6+13=19 $$

</details>

---

### Q14. (JEE MAIN 2026 · medium)

Let the mean and variance of 8 numbers $-10,-7,-1, x, y, 9,2,16$ be $\frac{7}{2}$ and $\frac{293}{4}$, respectively.

Then the mean of 4 numbers $x, y, x+y+1,|x-y|$ is :

A. 11
B. 9
C. 10
D. 12

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & \text { Mean }=\frac{7}{2} \\ & \frac{-10-7-1+x+y+16+2+9}{8}=\frac{7}{2} \\ & \Rightarrow \mathrm{x}+\mathrm{y}+9=28 \\ & \Rightarrow x+y=19 \\ & \text { Variance }=\frac{293}{4} \\ & \frac{100+49+1+x^2+y^2+256+4+81}{8}-\frac{49}{4}=\frac{293}{4} \\ & \frac{491+x^2+y^2}{8}=\frac{342}{4} \\ & x^2+y^2=193 \end{aligned} $$

$$ \begin{aligned} & \Rightarrow(x, y)=(7,12) \text { or }(12,7) \\ & \text { Mean }=\frac{x+y+x+y+1+(x-y)}{4} \\ & =\frac{19+20+5}{4} \\ & =11 \end{aligned} $$

</details>

---

### Q15. (JEE MAIN 2026 · medium)

If the mean deviation about the median of the numbers $\mathrm{k}, 2 \mathrm{k}, 3 \mathrm{k}, \ldots ., 1000 \mathrm{k}$ is 500 , then $\mathrm{k}^2$ is equal to :

A. 1
B. 16
C. 9
D. 4

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & \because \text { median }=\frac{1001 k}{2}=X_M \\ & \therefore \text { mean deviation about median }=\frac{\sum\left|X_i-X_M\right|}{n} \\ & =\frac{2\left(\frac{k}{2}+\frac{3 k}{2}+\frac{5 k}{2}+\ldots . . .500 \text { terms }\right)}{1000}=\frac{2 . \frac{k}{2}(500)^2}{1000}=\frac{500 k}{2}=500(\text { given }) \\ & \therefore k=2 \\ & \therefore k^2=4 \end{aligned} $$

</details>

---

### Q16. (JEE MAIN 2026 · medium)

A random variable X takes values 0, 1, 2, 3 with probabilities $\frac{2a+1}{30}$, $\frac{8a-1}{30}$, $\frac{4a+1}{30}$, $b$ respectively, where $a, b \in \mathbb{R}$. 

Let $\mu$ and $\sigma$ respectively be the mean and standard deviation of $X$ such that $\sigma^2 + \mu^2 = 2$.

Then $\frac{a}{b}$ is equal to:

A. 12
B. 60
C. 30
D. 3

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{array}{|c|c|c|c|c|} \hline \mathrm{X} & 0 & 1 & 2 & 3 \\ \hline p(n) & \frac{2 a+1}{30} & \frac{8 a-1}{30} & \frac{4 a+1}{30} & \mathrm{~b} \\ \hline \end{array} $$

$$ \begin{aligned} &\begin{aligned} & \mu=\Sigma \times p(n)=0+\frac{8 a-1}{30}+2 \times \frac{4 a+1}{30}+3 b=\frac{16 a+90 b+1}{30} \\ & \sigma^2=\Sigma x^2 p(n)-\mu^2 \Rightarrow \sigma^2+\mu^2=\Sigma x^2 p(n)=2 \\ & \frac{8 a-1}{30}+\frac{4(4 a+1)}{30}+9 b=2 \\ & 8 a+90 b-19=0 \ldots \ldots \ldots(i) \\ & \Sigma p(n)=1 \Rightarrow 14 a+1+30 b=30 \\ & 14 a+30 b-29=0 \ldots \ldots . .(i i) \end{aligned}\\ &\text { From (i) and (ii) }\\ &a=2 \quad b=\frac{1}{30}=\frac{a}{b}=60 \end{aligned} $$

</details>

---

### Q17. (JEE ADVANCED 2026 · easy)

Consider a data consisting of 10 observations $x_1, x_2, \ldots, x_{10}$, whose mean is 5 and variance is 7 . If the mean and the variance of the first 8 observations $x_1, x_2, \ldots, x_8$ are 4 and 3.5 , respectively, and $x_9 < x_{10}$, then the value of $3 x_9+2 x_{10}$ is $\_\_\_\_$ .


**Answer:** 44

<details><summary>Solution</summary>

We know the mean of 10 observations is 5. So, the total sum of the 10 observations is:

$$\frac{x_1+x_2+x_3+\ldots+x_8+x_9+x_{10}}{10}=5$$

Multiplying both sides by 10 gives:

$$x_1+x_2+x_3+\ldots+x_8+x_9+x_{10}=50$$

The mean of the first 8 observations is 4, so their total sum is:

$$\frac{x_1+x_2+\ldots+x_8}{8}=4$$

Therefore,

$$x_1+x_2+\ldots+x_8=32$$

Subtracting, we get:

$$x_9+x_{10}=50-32=18$$

Next, we use the formula for variance of the 10 observations:

$$\text{Variance} = \frac{\sum\limits_{i=1}^{10} x_i^2}{10} - (\text{mean})^2$$

Substitute the given values to find the total of squares:

$$\frac{\sum\limits_{i=1}^{10} x_i^2}{10} - 25 = 7$$

$$\sum\limits_{i=1}^{10} x_i^2 = 320$$

Similarly, for the first 8 observations:

$$\frac{\sum\limits_{i=1}^{8} x_i^2}{8} - 16 = 3.5$$

$$\sum\limits_{i=1}^{8} x_i^2 = 156$$

Now, subtract the two results:

$$x_9^2 + x_{10}^2 = 320 - 156 = 164$$

We already know:

$$x_9 + x_{10} = 18$$

Expanding $ (x_9 + x_{10})^2 $, we get:

$$x_9^2 + x_{10}^2 + 2x_9x_{10} = 324$$

Substitute $x_9^2 + x_{10}^2 = 164$:

$$164 + 2x_9x_{10} = 324$$

$$x_9x_{10} = 80$$

Now, we have two equations:

$$x_9 + x_{10} = 18$$

$$x_9x_{10} = 80$$

Solving the quadratic $t^2 - 18t + 80 = 0$, we get $t = 8$ and $10$.  

Given $x_9 Finally,

$$3x_9 + 2x_{10} = 3(8) + 2(10) = 44$$

</details>

---

### Q18. (JEE MAIN 2025 · medium)

The mean and standard deviation of 100 observations are 40 and 5.1 , respectively. By mistake one observation is taken as 50 instead of 40 . If the correct mean and the correct standard deviation are $\mu$ and $\sigma$ respectively, then $10(\mu+\sigma)$ is equal to

A. 447
B. 445
C. 449
D. 451

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\text { Let the observations be } x_1, x_2, \ldots, x_{99}, 50\\
&\begin{aligned}
& \text { Mean }=\frac{x_1+x_2+\ldots+x_9+50}{100}=40 \\
& \Rightarrow x_1+x_2+\ldots+x_{99}=4000-50 \\
& \Rightarrow x_1+x_2+\ldots+x_{99}=3950 \\
& \text { Current Mean }=\frac{3950+40}{100} \\
& \mu=\frac{399}{10}=39.9 \\
& (\text { S.D })^2=\sum_{i=1}^{99} \frac{\left(x_i\right)^2+2500}{100}-(40)^2 \\
& \sum_{i=1}^{99} x_i^2=160101 \\
& (\text { Correct S.D })^2=\frac{160101+1600}{100}-\left(\frac{399}{10}\right)^2 \\
& \sigma=5 \\
& 10(\mu+\sigma)=10(39.9+5)=449
\end{aligned}
\end{aligned}$$

</details>

---

### Q19. (JEE MAIN 2025 · medium)

Let the mean and the standard deviation of the observation $2,3,3,4,5,7, a, b$ be 4 and $\sqrt{2}$ respectively. Then the mean deviation about the mode of these observations is :

A. $\frac{1}{2}$
B. $\frac{3}{4}$
C. 1
D. 2

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \frac{2+3+3+4+5+7+a+b}{8}=4 \\
& \Rightarrow a+b=8 \\
& (\sqrt{2})^2=\frac{2^2+3^2+3^2+4^2+5^2+7^2+a^2+b^2}{8}-16 \\
& 112+a^2+b^2=18 \times 8 \\
& \Rightarrow a^2+b^2=32 \\
& \Rightarrow a=b=4
\end{aligned}\\
&\text { Now numbers be }\\
&2,3,3,4,4,4,5,7
\end{aligned}$$

Mode $=4$

Mean deviation about mode :

$$\begin{aligned}
& \frac{|2-4|+|3-4|+|3-4|+0+0+0+|5-4|+|4-7|}{8} \\
= & \frac{2+1+1+1+3}{8}=\frac{8}{8}=1
\end{aligned}$$

</details>

---

### Q20. (JEE MAIN 2025 · medium)

Let the Mean and Variance of five observations $x_1=1, x_2=3, x_3=a, x_4=7$ and $x_5=\mathrm{b}, a>\mathrm{b}$, be 5 and 10 respectively. Then the Variance of the observations $n+x_n, n=1,2, \ldots, 5$ is

A. 17
B. 16
C. 16.4
D. 17.4

**Answer:** B

<details><summary>Solution</summary>

First, find the values of $a$ and $b$ using the given conditions:

**Mean Condition:**

$    5 = \frac{1 + 3 + a + 7 + b}{5}    $

This implies:

$    a + b = 14    $

**Variance Condition:**

$    \frac{1 + 9 + a^2 + 49 + b^2}{5} - (5)^2 = 10    $

Simplifying, we get:

$    a^2 + b^2 = 116    $

Using $a + b = 14$, we have:

$    b = 14 - a    $

Substitute $b$ into the equation for $a^2 + b^2$:

$    a^2 + (14 - a)^2 = 116    $

Expand and simplify:

$    a^2 + 196 - 28a + a^2 = 116    $

$    2a^2 - 28a + 80 = 0    $

Simplify further:

$    a^2 - 14a + 40 = 0    $

Solve the quadratic equation:

$    (a - 10)(a - 4) = 0    $

Thus, $a = 10$ and $b = 4$ (since $a > b$).

**New Observations:**

The transformed observations are:

$    1+1=2, \quad 3+2=5, \quad 10+3=13, \quad 7+4=11, \quad 4+5=9    $

**Calculate the Variance of the New Observations:**

First, find the mean of the new data:

$    \text{Mean} = \frac{2 + 5 + 13 + 11 + 9}{5} = 8    $

Calculate the variance:

$    \text{Variance} = \frac{(2-8)^2 + (5-8)^2 + (13-8)^2 + (11-8)^2 + (9-8)^2}{5}    $

$    = \frac{36 + 9 + 25 + 9 + 1}{5}     $

$    = \frac{80}{5} = 16    $

Therefore, the variance of the transformed observations is 16.

</details>

---

### Q21. (JEE MAIN 2025 · medium)

If the mean and the variance of $6,4, a, 8, b, 12,10,13$ are 9 and 9.25 respectively, then $a+b+a b$ is equal to :

A. 103
B. 106
C. 100
D. 105

**Answer:** A

<details><summary>Solution</summary>

Let’s set up two equations from the given mean and variance:

Mean = 9 ⇒ total sum = 8·9 = 72  

Known values sum to 6+4+8+12+10+13 = 53, so  

$$a + b = 72 - 53 = 19.$$

Population variance = 9.25 ⇒ 

$$\frac{\sum x_i^2}{8} - 9^2 = 9.25\quad\Longrightarrow\quad \sum x_i^2 = 8\,(81 + 9.25) = 722.$$  

Known squares sum to 6²+4²+8²+12²+10²+13² = 529, so  

$$a^2 + b^2 = 722 - 529 = 193.$$

Now use 

$$(a + b)^2 = a^2 + 2ab + b^2 \quad\Longrightarrow\quad 19^2 = 193 + 2ab$$  

so  

$$361 = 193 + 2ab\quad\Longrightarrow\quad ab = 84.$$

Finally,  

$$a + b + ab = 19 + 84 = 103.$$

Answer: 103 (Option A).

</details>

---

### Q22. (JEE MAIN 2025 · medium)

Let $x_1, x_2, ..., x_{10}$ be ten observations such that $\sum\limits_{i=1}^{10} (x_i - 2) = 30$, $\sum\limits_{i=1}^{10} (x_i - \beta)^2 = 98$, $\beta > 2$, and their variance is $\frac{4}{5}$. If $\mu$ and $\sigma^2$ are respectively the mean and the variance of $2(x_1 - 1) + 4\beta, 2(x_2 - 1) + 4\beta, ..., 2(x_{10} - 1) + 4\beta$, then $\frac{\beta\mu}{\sigma^2}$ is equal to :

A. 100
B. 90
C. 120
D. 110

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \sum_{\mathrm{i}=1}^{10} \mathrm{x}_{\mathrm{i}}=50, \quad \therefore \text { mean }=5 \\
& \text { Variance }=\frac{4}{5}=\frac{\sum \mathrm{x}_{\mathrm{i}}^2}{10}-\left(\frac{\sum \mathrm{x}_{\mathrm{i}}}{10}\right)^2 \\
& \frac{4}{5}=\frac{\sum \mathrm{x}_{\mathrm{i}}^2}{10}-25 \\
& \Rightarrow \sum \mathrm{x}_{\mathrm{i}}^2=258 \quad\text{.... (1)}\\
& \text { Now } \sum_{\mathrm{i}=1}^{10}\left(\mathrm{x}_{\mathrm{i}}-\beta\right)^2=98 \\
& \sum_{\mathrm{i}=1}^{10}\left(\mathrm{x}_{\mathrm{i}}^2-2 \beta \cdot \mathrm{x}_{\mathrm{i}}+\beta^2\right)=98 \\
& 258-2 \beta(50)+10 \beta^2=98 \\
& (\beta-8)(\beta-2)=0 \\
& \beta=\text { or } \beta=2 \quad(\text { as } \beta>2) \\
& \therefore \beta=8\quad\text{..... (2)}
\end{aligned}$$

Now as per the question

$$
\begin{aligned}
&2\left(\mathrm{x}_1-1\right)+4 \beta, 2\left(\mathrm{x}_2-1\right)+4 \beta, \ldots .2\left(\mathrm{x}_{10}-1\right)+4 \beta\\
&\text { can be simplified to }\\
&2 \mathrm{x}_1+30,2 \mathrm{x}_2+30, \ldots . .2 \mathrm{x}_{10}+30 \text { using eq. (2) }\\
&\mu=2(5)+30=40\quad\text{..... (3)}\\
&\sigma^2=2^2\left(\frac{4}{5}\right)=\frac{16}{5}\\
&\because \frac{\beta \mu}{\sigma^2}=\frac{8 \times 40}{16 / 5}=100
\end{aligned}$$

</details>

---

### Q23. (JEE MAIN 2025 · easy)

For a statistical data $\mathrm{x}_1, \mathrm{x}_2, \ldots, \mathrm{x}_{10}$ of 10 values, a student obtained the mean as 5.5 and $\sum_{i=1}^{10} x_i^2=371$. He later found that he had noted two values in the data incorrectly as 4 and 5 , instead of the correct values 6 and 8 , respectively. The variance of the corrected data is

A. 5
B. 7
C. 9
D. 4

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Mean } \overline{\mathrm{x}}=5.5 \\
& =\sum_{\mathrm{i}=1}^{10} \mathrm{x}_{\mathrm{i}}=5.5 \times 10=55 \\
& =\sum_{\mathrm{i}=1}^{10} \mathrm{x}_{\mathrm{i}}^2=371 \\
& \left(\sum \mathrm{x}_{\mathrm{i}}\right)_{\text {new }}=55-(4+5)+(6+8)=60 \\
& \left(\sum \mathrm{x}_{\mathrm{i}}\right)_{\text {new }}=371-\left(4^2+5^2\right)+\left(6^2+8^2\right)=430 \\
& \\
& \text { Variance } \sigma^2=\frac{\sum \mathrm{x}_{\mathrm{i}}^2}{10}-\left(\frac{\sum \mathrm{x}_{\mathrm{i}}}{10}\right)^2 \\
& \\
& \sigma^2=\frac{430}{10}-\left(\frac{60}{10}\right)^2 \\
& \sigma^2=43-36 \\
& \sigma^2=7
\end{aligned}$$

</details>

---

### Q24. (JEE MAIN 2025 · medium)

Marks obtains by all the students of class 12 are presented in a freqency distribution with classes of equal width. Let the median of this grouped data be 14 with median class interval 12-18 and median class frequency 12. If the number of students whose marks are less than 12 is 18 , then the total number of students is :

A. 52
B. 44
C. 40
D. 48

**Answer:** B

<details><summary>Solution</summary>

The median for grouped data is given by:

$$ \text{Median} = L + \left(\frac{\frac{n}{2} - CF}{f}\right) \times h $$

where

$$L$$ is the lower limit (or boundary) of the median class.

$$CF$$ is the cumulative frequency of all classes preceding the median class.

$$f$$ is the frequency of the median class.

$$h$$ is the class width.

$$n$$ is the total number of students.

Given:

Median $$= 14$$

Median class interval is $$12-18$$, so $$L = 12$$ and the class width $$h = 18 - 12 = 6$$.

Frequency of median class $$f = 12$$.

Cumulative frequency below the median class $$= 18$$ (i.e., $$CF = 18$$).

Plugging these into the formula:

$$ 14 = 12 + \left(\frac{\frac{n}{2} - 18}{12}\right) \times 6 $$

Step 1: Subtract 12 from both sides:

$$ 2 = \left(\frac{\frac{n}{2} - 18}{12}\right) \times 6 $$

Step 2: Simplify the multiplication factor:

$$ \left(\frac{6}{12}\right) = \frac{1}{2} $$

So the equation becomes:

$$ 2 = \frac{1}{2}\left(\frac{n}{2} - 18\right) $$

Step 3: Multiply both sides by 2 to remove the fraction:

$$ 4 = \frac{n}{2} - 18 $$

Step 4: Solve for $$\frac{n}{2}$$:

$$ \frac{n}{2} = 4 + 18 = 22 $$

Step 5: Multiply both sides by 2 to find $$n$$:

$$ n = 44 $$

Thus, the total number of students is $$44$$.

</details>

---

### Q25. (JEE MAIN 2025 · medium)

The variance of the numbers $8,21,34,47, \ldots, 320$ is _______.


**Answer:** 8788

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \operatorname{Var}(8,21,34,47, \ldots \ldots, 320) \\
& \operatorname{Var}(0,13,26,39, \ldots \ldots, 312) \\
& 13^2 \cdot \operatorname{Var}(0,1,2, \ldots \ldots, 24) \\
& 13^2 \cdot \operatorname{Var}(1,2,3, \ldots \ldots, 25)
\end{aligned}\\
&\text { So, } \sigma^2=13^2 \times\left(\frac{25^2-1}{12}\right)=8788\\
&\text { Alternate solution }\\
&\begin{aligned}
& 8+(n-1) 13=320 \\
& 13 n=325 \\
& n=25
\end{aligned}
\end{aligned}$$

$$\begin{aligned}
&\text { no. of terms }=25\\
&\begin{aligned}
& \text { mean }=\frac{\sum \mathrm{x}_{\mathrm{i}}}{\mathrm{n}}=\frac{8+21+\ldots+320}{25}=\frac{\frac{25}{2}(8+320)}{25} \\
& \text { variance } \sigma^2=\frac{\sum \mathrm{x}_{\mathrm{i}}^2}{\mathrm{n}}-(\text { mean })^2 \\
& =\frac{8^2+21^2+\ldots .+320^2}{13}-(164)^2 \\
& =8788
\end{aligned}
\end{aligned}$$

</details>

---

### Q26. (JEE ADVANCED 2025 · medium)

Consider the following frequency distribution:

table {width: 100%;border-collapse: collapse;margin: 20px 0;} th {background-color: blue;color: white;border: 1px solid lightgrey;padding: 10px;} td {border: 1px solid lightgrey;padding: 10px;text-align: left;} Value458961211Frequency5$f_1$$f_2$2113Suppose that the sum of the frequencies is 19 and the median of this frequency distribution is 6.

For the given frequency distribution, let $\alpha$ denote the mean deviation about the mean, $\beta$ denote the mean deviation about the median, and $\sigma^2$ denote the variance.

Match each entry in List-I to the correct entry in List-II and choose the correct option.

  
    List – I
    List – II
  
  
    (P) 7 f_{1} + 9 f_{2} is equal to
    (1) 146
  
  
    (Q) 19 α is equal to
    (2) 47
  
  
    (R) 19 β is equal to
    (3) 48
  
  
    (S) 19 σ_{2} is equal to
    (4) 145
  
  
    
    (5) 55

A. (P) → (5)    (Q) → (3)    (R) → (2)    (S) → (4)
B. (P) → (5)    (Q) → (2)    (R) → (3)    (S) → (1)
C. (P) → (5)    (Q) → (3)    (R) → (2)    (S) → (1)
D. (P) → (3)    (Q) → (2)    (R) → (5)    (S) → (4)

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mbdkszsx/17ad6406-ca2b-42e7-9c5a-4179f865d302/561aeb10-3edb-11f0-a83c-090ddc267f1c/file-jaoe38c1mbdkszsy.png)

Given $12+f_1+f_2=19$

Median = 6

$\Rightarrow \quad f_1+f_2=7$

Median $=\left(\frac{N+1}{2}\right)^{\text {th }}$ term $=\left(\frac{19+1}{2}\right)^{\text {th }}$ term $=10^{\text {th }}$ term

$$ \begin{aligned} & \Rightarrow \quad 6+f_1=10 \Rightarrow f_1=4 \text { and } f_2=3 \\ & \therefore \quad 7 f_1+9 f_2=7 \times 4+9 \times 3 \\ & =55 \Rightarrow P \rightarrow 5 \end{aligned} $$

Mean $(\bar{X})=\frac{\Sigma f_i x_i}{\Sigma f_i}=\frac{133}{19}=7$

$$ \begin{aligned} & \text { Mean deviation about mean }(\alpha)=\frac{\Sigma f_i\left|x_i-\bar{x}\right|}{\Sigma f_i} \\ & =\frac{5(3)+4(2)+1(1)+3(1)+2(2)+3(4)+1(5)}{19}=\frac{48}{19} \\ & \Rightarrow 19 \alpha=48 \quad Q \rightarrow 3 \end{aligned} $$

Mean deviation about median $(\beta)$

$$ \begin{aligned} & =\frac{\Sigma f_i\left|x_i-M\right|}{\Sigma f_i} \\ & =\frac{5(2)+4(1)+1(0)+3(2)+2(3)+3(5)+1(6)}{19} \\ & =\frac{47}{19} \\ & 19 \beta=47 \quad R \rightarrow 2 \end{aligned} $$

$\begin{aligned} & \text { Variance }\left(\sigma^2\right)=\frac{\Sigma f_i f_i^2}{\Sigma f_i}-(\bar{X})^2 \\ & =\frac{5 \times 16+4 \times 25+1 \times 36+3 \times 64+2 \times 81+3 \times 121+1 \times 144}{19}-(7)^2 \\ & =\frac{1077}{19}-49=\frac{146}{19} \\ & \Rightarrow 19 \sigma^2=146 \\ & S \rightarrow 1 \\ & P \rightarrow 5, Q \rightarrow 3, R \rightarrow 2, S \rightarrow 1\end{aligned}$

</details>

---

### Q27. (JEE MAIN 2024 · easy)

If the variance of the frequency distribution

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$x$$
    $$c$$
    $$2c$$
    $$3c$$
    $$4c$$
    $$5c$$
    $$6c$$
  

  
    $$f$$
    2
    1
    1
    1
    1
    1
  

is 160, then the value of $$c\in N$$ is

A. 5
B. 8
C. 6
D. 7

**Answer:** D

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$x_i$$
    $$f(x_i)$$
    $$x(f(x)$$
    $$x^2f(x)$$
  

  
    C
    2
    2C
    2C$$^2$$
  
  
    2C
    1
    2C
    4C$$^2$$
  
  
    3C
    1
    3C
    9C$$^2$$
  
  
    4C
    1
    4C
    16C$$^2$$
  
  
    5C
    1
    5C
    25C$$^2$$
  
  
    6C
    1
    6C
    36C$$^2$$
  

$$\begin{aligned}
& \sigma^2=E\left(x^2\right)-[E(x)], \sum f\left(x_i\right)=7 \\
& E(x)=\sum x f(x)=22 C \\
& E\left(x^2\right)=\sum x^2 f(x)=92 C^2
\end{aligned}$$

$$\begin{aligned}
& \sigma^2=160=\frac{92 C^2}{7}-\left(\frac{22 C}{7}\right)^2 \\
& \Rightarrow C= \pm 7 \text { but } C \in N \\
& \Rightarrow C=7
\end{aligned}$$

</details>

---

### Q28. (JEE MAIN 2024 · medium)

The frequency distribution of the age of students in a class of 40 students is given below.

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-1wig{font-weight:bold;text-align:left;vertical-align:top}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    Age
    15
    16
    17
    18
    19
    20
  

  
    No of Students
    5
    8
    5
    12
    $$x$$
    $$y$$
  

If the mean deviation about the median is 1.25, then $$4x+5y$$ is equal to :

A. 43
B. 46
C. 44
D. 47

**Answer:** C

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}

  
    Age
    No. of Students
    CF
  

  
    15
    5
    5
  
  
    16
    8
    13
  
  
    17
    5
    18
  
  
    18
    12
    30
  
  
    19
    $$x$$
    $$30+x$$
  
  
    20
    $$y$$
    $$30+x+y$$
  

$$\begin{aligned}
& 30+x+y=40 \\
& x+y=10
\end{aligned}$$

Median $$=\left(\frac{n+1}{2}\right)^{\text {th }}$$ observation

$$=\frac{40+1}{2}=\frac{41}{2}$$

Median $$=18$$

Mean deviation about median

$$\begin{aligned}
& 5.3+8.2+5.1+12.0+x \cdot 1+y \cdot 2=1.25 \times 40 \\
& 15+16+5+x+2 y=50 \\
& x+2 y=14 \\
& \quad x+y=10 \\
& \Rightarrow \quad x=4 \\
& \Rightarrow \quad y=6 \\
& \begin{aligned}
4 x+5 y & =24+20 \\
& =44
\end{aligned}
\end{aligned}$$

</details>

---

### Q29. (JEE MAIN 2024 · medium)

The mean and standard deviation of 20 observations are found to be 10 and 2 , respectively. On rechecking, it was found that an observation by mistake was taken 8 instead of 12. The correct standard deviation is

A. 1.94
B. $$\sqrt{3.96}$$
C. $$\sqrt{3.86}$$
D. 1.8

**Answer:** B

<details><summary>Solution</summary>

To find the correct standard deviation, we first need to adjust the mean and sum of squares of the observations based on the correction of the erroneous entry. The original erroneous observation was 8, and the correct observation is 12. The mean and standard deviation of the 20 observations before correction were 10 and 2, respectively.

The sum of all 20 original observations ($S_{\text{original}}$) can be calculated from the mean formula:

$ \text{Mean} = \frac{\text{Sum of all observations}}{\text{Number of observations}} $

$ 10 = \frac{S_{\text{original}}}{20} $

$ S_{\text{original}} = 10 \times 20 = 200 $

The corrected sum of observations ($S_{\text{correct}}$) will replace the incorrect observation (8) with the correct one (12):

$ S_{\text{correct}} = S_{\text{original}} - 8 + 12 = 200 - 8 + 12 = 204 $

The corrected mean ($\mu_{\text{correct}}$) is:

$ \mu_{\text{correct}} = \frac{S_{\text{correct}}}{20} = \frac{204}{20} = 10.2 $

To find the corrected standard deviation, we need the sum of squares of the deviations from the mean for both the original and corrected data. The original sum of squares ($SS_{\text{original}}$) is calculated from the original standard deviation formula, where $\sigma = 2$:

$ \sigma^2 = \frac{SS}{n} $

$ 4 = \frac{SS_{\text{original}}}{20} $

$ SS_{\text{original}} = 4 \times 20 = 80 $

To calculate the corrected sum of squares ($SS_{\text{correct}}$), we need to adjust $SS_{\text{original}}$ by removing the square of the deviation of the incorrect observation and adding the square of the deviation of the correct observation:

$ SS_{\text{correct}} = SS_{\text{original}} - (8 - 10)^2 + (12 - 10.2)^2 $

$ SS_{\text{correct}} = 80 - (-2)^2 + (1.8)^2 $

$ SS_{\text{correct}} = 80 - 4 + 3.24 = 79.24 $

Finally, the corrected standard deviation ($\sigma_{\text{correct}}$) is:

$ \sigma_{\text{correct}} = \sqrt{\frac{SS_{\text{correct}}}{20}} $

$ \sigma_{\text{correct}} = \sqrt{\frac{79.24}{20}} $

$ \sigma_{\text{correct}} = \sqrt{3.962} $

The corrected standard deviation is closest to the value given in Option B, which is

$ \sqrt{3.96} $

</details>

---

### Q30. (JEE MAIN 2024 · medium)

Let $$\alpha, \beta \in \mathbf{R}$$. Let the mean and the variance of 6 observations $$-3,4,7,-6, \alpha, \beta$$ be 2 and 23, respectively. The mean deviation about the mean of these 6 observations is :

A. $$\frac{16}{3}$$
B. $$\frac{11}{3}$$
C. $$\frac{14}{3}$$
D. $$\frac{13}{3}$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Mean }=\frac{-3+4+7+(-6)+\alpha+\beta}{6}=2 \\
& \Rightarrow \alpha+\beta=10 \\
& \text { Variance }=\frac{\sum x_i^2}{n}-\left(\frac{\bar{x}}{n}\right)^2=23 \\
& \Rightarrow \sum x_i^2=27 \times 6 \\
& \Rightarrow 9+16+49+36+\alpha^2+\beta^2=162 \\
& \Rightarrow \alpha^2+\beta^2=52
\end{aligned}$$

We get $$\alpha$$ and $$\beta$$ as 4 and 6

So, mean deviation about mean

$$\begin{aligned}
& =\frac{|-3-2|+|4-2|+|7-2|+|-6-2|+|4-2|+|6-2|}{6} \\
& =\frac{5+2+5+8+2+4}{6} \\
& =\frac{13}{3}
\end{aligned}$$

</details>

---

### Q31. (JEE MAIN 2024 · medium)

Consider 10 observations $x_1, x_2, \ldots, x_{10}$ such that $\sum\limits_{i=1}^{10}\left(x_i-\alpha\right)=2$ and $\sum\limits_{i=1}^{10}\left(x_i-\beta\right)^2=40$, where $\alpha, \beta$ are positive integers. Let the mean and the variance of the observations be $\frac{6}{5}$ and $\frac{84}{25}$ respectively. Then $\frac{\beta}{\alpha}$ is equal to :

A. 2
B. 1
C. $\frac{5}{2}$
D. $\frac{3}{2}$

**Answer:** A

<details><summary>Solution</summary>

We have given $\bar{x}($ mean $)=\frac{6}{5}$

$$
\begin{aligned}
& \text { Variance }=\frac{84}{25} \\\\
& \sum_{i=1}^{10}\left(x_i-\alpha\right)=2 \\\\
& \Rightarrow x_1+x_2+\ldots+x_{10}-10 \alpha=2 \\\\
& \Rightarrow \frac{x_1+x_2+\ldots+x_{10}}{10}-\alpha=\frac{2}{10} \\\\
& \Rightarrow \frac{6}{5}-\alpha=\frac{2}{10} \\\\
& \Rightarrow \alpha=1
\end{aligned}
$$

$\begin{aligned} & \text { and } \sum_{i=1}^{10}\left(x_i-\beta\right)^2=40 \\\\ & \left(x_1-\beta\right)^2+\left(x_2-\beta\right)^2+\ldots+\left(x_{10}-\beta\right)^2=40 \\\\ & x_1^2+x_2^2+\ldots+x_{10}^2+10 \beta^2-2 \beta\left(x_1+x_2+\ldots+x_{10}\right)=40 \\\\ & \Rightarrow \frac{x_1^2+x_2^2+\ldots+x_{10}^2}{10}+\beta^2-\frac{2 \beta\left(x_1+x_2+\ldots+x_{10}\right)}{10}=4 \\\\ & \Rightarrow \frac{x_1^2+x_2^2+\ldots+x_{10}^2}{10}-\frac{36}{25}+\frac{36}{25}+\beta^2-2 \beta \times \frac{6}{5}=4\end{aligned}$

$\left[\right.$ Variance $\left.=\frac{\sum_{i=1}^n x_i^2}{n}-(\bar{x})^2\right]$

$\begin{aligned} & \Rightarrow \frac{84}{25}+\frac{36}{25}+\beta^2-\frac{12 \beta}{5}-4=0 \\\\ & \Rightarrow \frac{120}{25}+\beta^2-\frac{12 \beta}{5}-4=0 \\\\ & \Rightarrow 25 \beta^2-60 \beta+20=0 \\\\ & \Rightarrow 5 \beta^2-12 \beta+4=0 \\\\ & \Rightarrow \beta=2, \frac{2}{5}\end{aligned}$

Take $\beta=2$

$$
\frac{\beta}{\alpha}=\frac{2}{1}=2
$$

</details>

---

### Q32. (JEE MAIN 2024 · medium)

Let the median and the mean deviation about the median of 7 observation $170,125,230,190,210$, a, b be 170 and $\frac{205}{7}$ respectively. Then the mean deviation about the mean of these 7 observations is :

A. 31
B. 28
C. 30
D. 32

**Answer:** C

<details><summary>Solution</summary>

$$
\text { Median }=170 \Rightarrow 125, \mathrm{a}, \mathrm{b}, 170,190,210,230
$$

Mean deviation about
Median $=$

$$
\begin{aligned}
& \frac{0+45+60+20+40+170-a+170-b}{7}=\frac{205}{7} \\\\
& \Rightarrow \mathrm{a}+\mathrm{b}=300 \\\\
& \text { Mean }=\frac{170+125+230+190+210+a+b}{7}=175
\end{aligned}
$$

Mean deviation
About mean $=$

$$
\frac{50+175-a+175-b+5+15+35+55}{7}=30
$$

</details>

---

### Q33. (JEE MAIN 2024 · medium)

Let the mean and the variance of 6 observations $$a, b, 68,44,48,60$$ be $$55$$ and $$194$$, respectively. If $$a>b$$, then $$a+3 b$$ is

A. 180
B. 210
C. 190
D. 200

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& a, b, 68,44,48,60 \\
& \text { Mean }=55 \quad a>b \\
& \text { Variance }=194 \quad a+3 b \\
& \frac{a+b+68+44+48+60}{6}=55 \\
& \Rightarrow 220+a+b=330 \\
& \therefore a+b=110 \ldots . .(1)
\end{aligned}$$

Also,

$$\begin{aligned}
& \sum \frac{\left(x_i-\bar{x}\right)^2}{n}=194 \\
& \Rightarrow(a-55)^2+(b-55)^2+(68-55)^2+(44-55)^2 \\
& +(48-55)^2+(60-55)^2=194 \times 6 \\
& \Rightarrow(a-55)^2+(b-55)^2+169+121+49+25=1164 \\
& \Rightarrow(a-55)^2+(b-55)^2=1164-364=800 \\
& a^2+3025-110 a+b^2+3025-110 b=800 \\
& \Rightarrow a^2+b^2=800-6050+12100 \\
& a^2+b^2=6850 \ldots \ldots . .(2)
\end{aligned}$$

Solve (1) & (2);

$$\begin{aligned}
& a=75, b=35 \\
& \therefore a+3 b=75+3(35)=75+105=180
\end{aligned}$$

</details>

---

### Q34. (JEE MAIN 2024 · easy)

Let M denote the median of the following frequency distribution

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    Class
    0 - 4
    4 - 8
    8 - 12
    12 - 16
    16 - 20
  

  
    Frequency
    3
    9
    10
    8
    6
  

Then 20M is equal to :

A. 104
B. 52
C. 208
D. 416

**Answer:** C

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}

  
    Class
    Frequency
    Cumulative
frequency
  

  
    0-4
    3
    3
  
  
    4-8
    9
    12
  
  
    8-12
    10
    22
  
  
    12-16
    8
    30
  
  
    16-20
    6
    36
  

$$\begin{aligned}
& \mathrm{M}=1+\left(\frac{\frac{\mathrm{N}}{2}-\mathrm{C}}{\mathrm{f}}\right) \mathrm{h} \\
& \mathrm{M}=8+\frac{18-12}{10} \times 4 \\
& \mathrm{M}=10.4 \\
& 20 \mathrm{M}=208
\end{aligned}$$

</details>

---

### Q35. (JEE MAIN 2024 · medium)

If the mean and variance of five observations are $$\frac{24}{5}$$ and $$\frac{194}{25}$$ respectively and the mean of the first four observations is $$\frac{7}{2}$$, then the variance of the first four observations in equal to

A. $$\frac{5}{4}$$
B. $$\frac{4}{5}$$
C. $$\frac{105}{4}$$
D. $$\frac{77}{12}$$

**Answer:** A

<details><summary>Solution</summary>

$$\bar{X}=\frac{24}{5} ; \sigma^2=\frac{194}{25}$$

Let first four observation be $$\mathrm{x}_1, \mathrm{x}_2, \mathrm{x}_3, \mathrm{x}_4$$

Here, $$\frac{x_1+x_2+x_3+x_4+x_5}{5}=\frac{24}{5}$$. ..... (1)

Also, $$\frac{\mathrm{x}_1+\mathrm{x}_2+\mathrm{x}_3+\mathrm{x}_4}{4}=\frac{7}{2}$$

$$\Rightarrow \mathrm{x}_1+\mathrm{x}_2+\mathrm{x}_3+\mathrm{x}_4=14$$

Now from eqn -1

$$\mathrm{x}_5=10$$

Now, $$\sigma^2=\frac{194}{25}$$

$$\begin{aligned}
& \frac{\mathrm{x}_1^2+\mathrm{x}_2^2+\mathrm{x}_3^2+\mathrm{x}_4^2+\mathrm{x}_5^2}{5}-\frac{576}{25}=\frac{194}{25} \\
& \Rightarrow \mathrm{x}_1^2+\mathrm{x}_2^2+\mathrm{x}_3^2+\mathrm{x}_4^2=54
\end{aligned}$$

Now, variance of first 4 observations

$$\begin{aligned}
\operatorname{Var} & =\frac{\sum_\limits{i=1}^4 x_i^2}{4}-\left(\frac{\sum_\limits{i=1}^4 x_i}{4}\right)^2 \\
& =\frac{54}{4}-\frac{49}{4}=\frac{5}{4}
\end{aligned}$$

</details>

---

### Q36. (JEE MAIN 2024 · medium)

Let $\mathrm{a}_1, \mathrm{a}_2, \ldots \mathrm{a}_{10}$ be 10 observations such that $\sum\limits_{\mathrm{k}=1}^{10} \mathrm{a}_{\mathrm{k}}=50$ and $\sum\limits_{\forall \mathrm{k} < \mathrm{j}} \mathrm{a}_{\mathrm{k}} \cdot \mathrm{a}_{\mathrm{j}}=1100$. Then the standard deviation of $\mathrm{a}_1, \mathrm{a}_2, \ldots, \mathrm{a}_{10}$ is equal to :

A. 5
B. $\sqrt{115}$
C. 10
D. $\sqrt{5}$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \sum_{\mathrm{k}=1}^{10} \mathrm{a}_{\mathrm{k}}=50 \\
& \mathrm{a}_1+\mathrm{a}_2+\ldots+\mathrm{a}_{10}=50 \quad \text{.... (i)}\\
& \sum_{\forall \mathrm{k}$$\begin{aligned}
& =\sqrt{\frac{\sum \mathrm{a}_{\mathrm{i}}^2}{10}-\left(\frac{\sum \mathrm{a}_{\mathrm{i}}}{10}\right)^2}=\sqrt{\frac{300}{10}-\left(\frac{50}{10}\right)^2} \\
& =\sqrt{30-25}=\sqrt{5}
\end{aligned}$$

</details>

---

### Q37. (JEE MAIN 2024 · medium)

Let $$\mathrm{a}, \mathrm{b}, \mathrm{c} \in \mathbf{N}$$ and $$\mathrm{a}< \mathrm{b}< \mathrm{c}$$. Let the mean, the mean deviation about the mean and the variance of the 5 observations $$9,25, a, b, c$$ be 18, 4 and $$\frac{136}{5}$$, respectively. Then $$2 a+b-c$$ is equal to ________


**Answer:** 33

<details><summary>Solution</summary>

$$\begin{aligned}
& a, b, c \in N \\
& a$$\begin{aligned}
& \frac{|9-18|+|25-18|+|a-18|+|b-18|+|c-18|}{5}=4 \\
& 9+7+|a-18|+|b-18|+|c-18|=20 \\
& |a-18|+|b-18|+|c-18|=4 \\
& \frac{136}{5}=\frac{706+a^2+b^2+c^2}{5}-(18)^2 \\
& \Rightarrow 136=706+a^2+b^2+c^2-1620 \\
& \Rightarrow a^2+b^2+c^2=1050 \\
& \text { Consider } a<19 < b< c \\
& \text { Solving } a=17, b=19, c=20 \\
& 2 a+b-c \\
& 34+19-20 \\
& =33
\end{aligned}$$

</details>

---

### Q38. (JEE MAIN 2024 · medium)

Let the mean and the standard deviation of the probability distribution

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$\mathrm{X}$$
    $$\alpha$$
    1
    0
    $$-$$3
  

  
    $$\mathrm{P(X)}$$
    $$\frac{1}{3}$$
    $$\mathrm{K}$$
    $$\frac{1}{6}$$
    $$\frac{1}{4}$$
  

be $$\mu$$ and $$\sigma$$, respectively. If $$\sigma-\mu=2$$, then $$\sigma+\mu$$ is equal to ________.


**Answer:** 5

<details><summary>Solution</summary>

Mean $$(\mu)=\Sigma x_i P\left(x_i\right)$$

Standard deviation $$(\sigma)=\sqrt{\left(\Sigma x_i^2 P\left(x_i\right)\right)-\mu^2}$$

$$\begin{aligned}
& \Rightarrow \quad \mu=\frac{1}{3} \alpha+K-\frac{3}{4} \\
& \sigma=\sqrt{\left(\frac{1}{3} \alpha^2+K+0+\frac{9}{4}\right)-\left(\frac{1}{3} \alpha+K-\frac{3}{4}\right)^2} \\
& \because \Sigma P_i=1 \Rightarrow \frac{1}{3}+K+\frac{1}{6}+\frac{1}{4}=1 \\
& \Rightarrow \quad K=\frac{1}{4} \Rightarrow \mu=\frac{1}{3} \alpha-\frac{1}{2} \\
& \because \sigma-\mu=2 \\
& \sigma^2=(\mu+2)^2
\end{aligned}$$

$$\begin{aligned}
& \frac{1}{3} \alpha^2+\frac{5}{2}-\mu^2=(\mu+2)^2 \\
& \frac{1}{3} \alpha^2+\frac{5}{2}=\left(\frac{1}{3} \alpha-\frac{1}{2}\right)^2+\left(\frac{1}{3} \alpha+\frac{3}{2}\right)^2 \\
& \Rightarrow \alpha=0,6
\end{aligned}$$

$$\begin{array}{ll}
\text { If } \alpha=0, K=\frac{1}{4} & \text { If } \alpha=6, K=\frac{1}{4} \\
\mu=-\frac{1}{2}, \sigma=\frac{3}{2} & \mu=\frac{3}{2}, \sigma=\frac{7}{2} \\
\sigma+\mu=1 & \sigma+\mu=5
\end{array}$$

Both (1) and (5) are correct but according to NTA
(5) is correct

</details>

---

### Q39. (JEE MAIN 2024 · easy)

The variance $$\sigma^2$$ of the data

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$x_i$$
    0
    1
    5
    6
    10
    12
    17
  

  
    $$f_i$$
    3
    2
    3
    2
    6
    3
    3
  

is _________.


**Answer:** 29

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$\mathrm{x_i}$$
    $$\mathrm{f_i}$$
    $$\mathrm{f_i x_i}$$
    $$\mathrm{f_i x^2_i}$$
  

  
    0
    3
    0
    0
  
  
    1
    2
    2
    2
  
  
    5
    3
    15
    75
  
  
    6
    2
    12
    72
  
  
    10
    6
    60
    600
  
  
    12
    3
    36
    432
  
  
    17
    3
    51
    867
  
  
    
    $$\Sigma \mathrm{f}_{\mathrm{i}}=22$$
    
    $$\Sigma \mathrm{f}_{\mathrm{i}} \mathrm{x}_{\mathrm{i}}^2=2048$$
  

$$\begin{aligned}
& \therefore \quad \Sigma \mathrm{f}_{\mathrm{i}} \mathrm{X}_{\mathrm{i}}=176 \\
& \text { So } \overline{\mathrm{x}}=\frac{\sum \mathrm{f}_{\mathrm{i}} \mathrm{x}_{\mathrm{i}}}{\sum \mathrm{f}_{\mathrm{i}}}=\frac{176}{22}=8 \\
& \text { for } \sigma^2=\frac{1}{\mathrm{~N}} \sum \mathrm{f}_{\mathrm{i}} \mathrm{x}_{\mathrm{i}}{ }^2-(\overline{\mathrm{x}})^2 \\
& =\frac{1}{22} \times 2048-(8)^2 \\
& =93.090964 \\
& =29.0909 \\
&
\end{aligned}$$

</details>

---

### Q40. (JEE MAIN 2024 · medium)

If the mean and variance of the data $$65,68,58,44,48,45,60, \alpha, \beta, 60$$ where $$\alpha> \beta$$, are 56 and 66.2 respectively, then $$\alpha^2+\beta^2$$ is equal to _________.


**Answer:** 6344

<details><summary>Solution</summary>

$$\begin{aligned}
& \overline{\mathrm{x}}=56 \\
& \sigma^2=66.2 \\
& \Rightarrow \frac{\alpha^2+\beta^2+25678}{10}-(56)^2=66.2 \\
& \therefore \alpha^2+\beta^2=6344
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2024 · medium)

The mean and standard deviation of 15 observations were found to be 12 and 3 respectively. On rechecking it was found that an observation was read as 10 in place of 12 . If $$\mu$$ and $$\sigma^2$$ denote the mean and variance of the correct observations respectively, then $$15\left(\mu+\mu^2+\sigma^2\right)$$ is equal to __________.


**Answer:** 2521

<details><summary>Solution</summary>

Let the incorrect mean be $$\mu^{\prime}$$ and standard deviation be $$\sigma^{\prime}$$

We have

$$\mu^{\prime}=\frac{\Sigma \mathrm{x}_{\mathrm{i}}}{15}=12 \Rightarrow \Sigma \mathrm{x}_{\mathrm{i}}=180$$

As per given information correct $$\Sigma \mathrm{x}_{\mathrm{i}}=180-10+12$$

$$\Rightarrow \mu(\text { correct mean})=\frac{182}{15}$$

Also

$$\sigma^{\prime}=\sqrt{\frac{\Sigma \mathrm{x}_{\mathrm{i}}^2}{15}-144}=3 \Rightarrow \Sigma \mathrm{x}_{\mathrm{i}}^2=2295$$

Correct $$\Sigma \mathrm{x}_{\mathrm{i}}{ }^2=2295-100+144=2339$$

$$\sigma^2(\text { correct variance })=\frac{2339}{15}-\frac{182 \times 182}{15 \times 15}
$$

Required value

$$\begin{aligned}
& =15\left(\mu+\mu^2+\sigma^2\right) \\
& =15\left(\frac{182}{15}+\frac{182 \times 182}{15 \times 15}+\frac{2339}{15}-\frac{182 \times 182}{15 \times 15}\right) \\
& =15\left(\frac{182}{15}+\frac{2339}{15}\right) \\
& =2521
\end{aligned}$$

</details>

---

### Q42. (JEE MAIN 2023 · medium)

The mean and standard deviation of 10 observations are 20 and 8 respectively. Later on, it was observed that one observation was recorded as 50 instead of 40. Then the correct variance is :

A. 11
B. 12
C. 13
D. 14

**Answer:** C

<details><summary>Solution</summary>

1. Calculate the sum of the original observations:

$$\frac{x_1+x_2+\ldots+x_9+50}{10}=20$$

$$x_1+x_2+\ldots+x_9=150$$

2. Calculate the sum of the squares of the original observations using the original variance:

$$\sigma^2 = 8^2 = 64$$

$$64 = \frac{x_1^2+x_2^2+\ldots+x_9^2+2500}{10} - 400$$

$$x_1^2+x_2^2+\ldots+x_9^2 = 2140$$

3. Calculate the new mean after correcting the error:

$$\text{New mean} = \frac{150+40}{10} = 19$$

4. Calculate the new variance using the corrected sum of observations and the corrected sum of squares of observations:

$$\text{New } \sigma^2 = \frac{2140+1600}{10} - (19)^2$$

$$ \Rightarrow $$ $$\sigma^2 = 13$$

The correct variance after correcting the error is 13 (Option C).

</details>

---

### Q43. (JEE MAIN 2023 · medium)

Let the mean of 6 observations $$1,2,4,5, \mathrm{x}$$ and $$\mathrm{y}$$ be 5 and their variance be 10 .

Then their mean deviation about the mean is equal to :

A. $$\frac{10}{3}$$
B. $$\frac{8}{3}$$
C. $$\frac{7}{3}$$
D. 3

**Answer:** B

<details><summary>Solution</summary>

Given that the mean of the observations ${x, y, 1, 2, 4, 5}$ is 5, we get the equation:

$x + y + 1 + 2 + 4 + 5 = 6 \cdot 5 \Rightarrow x + y = 18$ ..........$(1)$

We are also given that the variance of the observations is 10. Using the formula for variance, we have:

$V = \frac{\Sigma x_i^2}{n} - \bar{x}^2$, where $n$ is the number of observations, and $\bar{x}$ is the mean.

Substituting the given values in the variance formula, we get:

$10 = \frac{\Sigma x_i^2}{6} - 5^2 = \frac{\Sigma x_i^2}{6} - 25 \Rightarrow \Sigma x_i^2 = 210$.

Here, $\Sigma x_i^2$ is the sum of the squares of all the observations, thus:

$x^2 + y^2 + 1 + 4 + 16 + 25 = 210 \Rightarrow x^2 + y^2 = 164$ .........$(2)$

By solving the system of equations $(1)$ and $(2)$, we get $x = 8$ and $y = 10$.

Now, the mean deviation about the mean ($\bar{x} = 5$) is calculated by taking the average of the absolute differences of each observation from the mean:

$MD(5) = \frac{1}{6} [|1-5| + |2-5| + |4-5| + |5-5| + |8-5| + |10-5|] = \frac{16}{6} = \frac{8}{3}$.

So, the mean deviation about the mean is $\frac{8}{3}$, and the correct answer is Option B, $\frac{8}{3}$.

</details>

---

### Q44. (JEE MAIN 2023 · medium)

Let sets A and B have 5 elements each. Let the mean of the elements in sets A and B be 5 and 8 respectively and the variance of the elements in sets A and B be 12 and 20 respectively. A new set C of 10 elements is formed by subtracting 3 from each element of $$\mathrm{A}$$ and adding 2 to each element of $$\mathrm{B}$$. Then the sum of the mean and variance of the elements of $$\mathrm{C}$$ is ___________.

A. 36
B. 40
C. 38
D. 32

**Answer:** C

<details><summary>Solution</summary>

To solve this problem, let's break it down step by step :

**Step 1 :** Determine the mean of set C

The mean of set A = $5$

The mean of set B = $8$

After subtracting 3 from each element in set A, the new mean becomes $5 - 3 = 2$.
After adding 2 to each element in set B, the new mean becomes $8 + 2 = 10$.

When we combine both modified sets to form set C, the mean of set C is the weighted average of the means of these modified sets:

Mean of C = $\frac{5 \times 2 + 5 \times 10}{10} = \frac{10 + 50}{10} = 6$

**Step 2 :** Determine the variance of set C

Variance is defined as the expectation of the squared deviation of a random variable from its mean. One property of variance is that, if you add (or subtract) a constant from each data point in a set, the variance of the set does not change.

Thus, the variance of the elements in set A remains $12$ even after subtracting 3 from each element, and the variance of the elements in set B remains $20$ even after adding 2 to each element.

Now, when combining variances from two datasets into one :

Variance of C 

= $\frac{n_1 \times \text{Variance of A} + n_1 \times (\text{Mean of modified A} - \text{Mean of C})^2 + n_2 \times \text{Variance of B} + n_2 \times (\text{Mean of modified B} - \text{Mean of C})^2}{n_1 + n_2}$

Given :

$n_1 = n_2 = 5$

Variance of A = $12$, Variance of B = $20$

Mean of modified A = $2$, Mean of modified B = $10$, Mean of C = $6$

Plugging in the values, we get :

Variance of C = $\frac{5 \times 12 + 5 \times (2 - 6)^2 + 5 \times 20 + 5 \times (10 - 6)^2}{10}$

Variance of C = $\frac{60 + 80 + 100 + 80}{10} = \frac{320}{10} = 32$

**Step 3 :** Sum of the mean and variance of set C

Sum = Mean of C + Variance of C = $6 + 32 = 38$

So, the correct answer is :

Option C : 38.

</details>

---

### Q45. (JEE MAIN 2023 · medium)

Let $$\mu$$ be the mean and $$\sigma$$ be the standard deviation of the distribution

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $${x_i}$$
    0
    1
    2
    3
    4
    5
  

  
    $${f_i}$$
    $$k + 2$$
    $$2k$$
    $${k^2} - 1$$
    $${k^2} - 1$$
    $${k^2} + 1$$
    $$k - 3$$
  

where $$\sum f_{i}=62$$. If $$[x]$$ denotes the greatest integer $$\leq x$$, then $$\left[\mu^{2}+\sigma^{2}\right]$$ is equal to :

A. 9
B. 8
C. 6
D. 7

**Answer:** B

<details><summary>Solution</summary>

We have, $\Sigma f_i=62$

$$
\begin{aligned}
& \left.(K+2)+2 K+\left(K^2-1\right)\right)+\left(K^2-1\right)+\left(K^2+1\right)+(K-3)=62 \\\\
& \Rightarrow 3 K^2+4 K-64=0 \\\\
& \Rightarrow (3 K+16)(K-4)=0 \\\\
& \Rightarrow K=4 \quad
\end{aligned}
$$

$$
\left(\because k=\frac{-16}{3} \text { is not possible }\right)
$$

$$
\begin{array}{|r|c|c|c|}
\hline x_i & f_i & f_i x_i & f_i x_i^2 \\
\hline 0 & 6 & 0 & 0 \\
1 & 8 & 8 & 8 \\
2 & 15 & 30 & 60 \\
3 & 15 & 45 & 135 \\
4 & 17 & 68 & 272 \\
5 & 1 & 5 & 25 \\
\hline \text { Total } & 62 & 156 & 500 \\
\hline
\end{array}
$$

$$
\mu=\frac{\Sigma f_i x_i}{\Sigma f_i}=\frac{0+8+30+45+68+5}{62}=\frac{156}{62}
$$

$$
\begin{aligned}
\sigma^2= & \frac{\Sigma f_i x_i^2}{\Sigma f_i}-\left(\frac{\Sigma f_i x_i}{\Sigma f_i}\right)^2 \\\\
= & \frac{1 \times 8+4 \times 15+9 \times 15+16 \times 17+25 \times 1}{62}-\left(\frac{156}{62}\right)^2 \\\\
& =\frac{500}{62}-\left(\frac{156}{62}\right)^2=\frac{500}{62}-\mu^2
\end{aligned}
$$

$$
\begin{aligned}
& \therefore \sigma^2+\mu^2=\frac{500}{62} \\\\
& \text { Hence, }\left[\sigma^2+\mu^2\right]=8
\end{aligned}
$$

</details>

---

### Q46. (JEE MAIN 2023 · medium)

Let the mean and variance of 12 observations be $$\frac{9}{2}$$ and 4 respectively. Later on, it was observed that two observations were considered as 9 and 10 instead of 7 and 14 respectively. If the correct variance is $$\frac{m}{n}$$, where $$\mathrm{m}$$ and $$\mathrm{n}$$ are coprime, then $$\mathrm{m}+\mathrm{n}$$ is equal to :

A. 317
B. 316
C. 314
D. 315

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Since, Mean }=\frac{9}{2} \\\\
& \Rightarrow \Sigma x=\frac{9}{2} \times 12=54
\end{aligned}
$$

Also, variance $=4$

$$
\begin{aligned}
& \Rightarrow \frac{\sum x^2}{12}=\left[\frac{\sum x_i}{12}\right]^2=4 \\\\
& \Rightarrow \frac{\sum x^2}{12}=4+\frac{81}{4}=\frac{97}{4} \\\\
& \Rightarrow \sum x^2=291
\end{aligned}
$$

$$
\begin{aligned}
& \sum x^{\prime}=54-(9+10)+7+14 \\\\
& =54-19+21=56 \\\\
& \text { and } \sum x^2=291-(81+100)+49+196 \\\\
& =291-181+49+196=355
\end{aligned}
$$

$$
\begin{aligned}
& \text { So, } \sigma_{\text {new }}^2=\frac{\sum x_{\text {new }}^2}{12}-\left(\frac{\sum x_{\text {new }}}{12}\right)^2 \\\\
& =\frac{355}{12}-\left(\frac{56}{12}\right)^2 \\\\
& =\frac{4260-3136}{144}=\frac{1124}{144}=\frac{281}{36} \\\\
& =\frac{m}{n} \\\\
& \Rightarrow m=281, n=36 \\\\
& \Rightarrow m+n=281+36=317
\end{aligned}
$$

</details>

---

### Q47. (JEE MAIN 2023 · medium)

The mean and variance of a set of 15 numbers are 12 and 14 respectively. The mean and variance of another set of 15 numbers are 14 and $$\sigma^{2}$$ respectively. If the variance of all the 30 numbers in the two sets is 13 , then $$\sigma^{2}$$ is equal to :

A. 12
B. 11
C. 10
D. 9

**Answer:** C

<details><summary>Solution</summary>

We know that if $n_1, n_2$ are the sizes, $\bar{X}_1, \bar{X}_2$ are the means and $\sigma_1, \sigma_2$ are the standard deviation of the series, then the combine variance of the series.

$$
\begin{array}{ll} 
& \sigma^2=\frac{n_1 \sigma_1^2+n_2 \sigma_2^2}{n_1+n_2}+\frac{n_1 \cdot n_2}{\left(n_1+n_2\right)^2}\left(\bar{X}_1-\bar{X}_2\right)^2 \\\\
&\Rightarrow 13=\frac{15 \times 14+15 \times \sigma^2}{15+15}+\frac{15 \times 15}{(15+15)^2}(12-14)^2 \\\\
&\Rightarrow 13=\frac{14+\sigma^2}{2}+\frac{1}{4} \times 4 \\\\
&\Rightarrow 14+\sigma^2=2 \times 12 \\\\
&\Rightarrow \sigma^2=10
\end{array}
$$

</details>

---

### Q48. (JEE MAIN 2023 · medium)

Let $$9=x_{1} < x_{2} < \ldots < x_{7}$$ be in an A.P. with common difference d. If the standard deviation of $$x_{1}, x_{2}..., x_{7}$$ is 4 and the mean is $$\bar{x}$$, then $$\bar{x}+x_{6}$$ is equal to :

A. $$2\left(9+\frac{8}{\sqrt{7}}\right)$$
B. 25
C. $$18\left(1+\frac{1}{\sqrt{3}}\right)$$
D. 34

**Answer:** D

<details><summary>Solution</summary>

$\begin{aligned} & \text { Mean } \Rightarrow \bar{x}=\frac{\sum\limits_{i=1}^7 x_i}{7}=\frac{\frac{7}{2}[2 a+6 d]}{7}=a+3 d=x_4 \\\\ & \text { Variance }=\frac{\sum\limits_{i=1}^7\left(x_i-\bar{x}\right)^2}{7}=(4)^2 \Rightarrow \frac{\sum\limits_{i=1}^7\left(x_i-x_4\right)^2}{7}=16 \\\\ & \Rightarrow \frac{(3 d)^2+(2 d)^2+d^2+0+d^2+(2 d)^2+(3 d)^2}{7}=16 \\\\ & =4 d^2=16 \Rightarrow d=2 \\\\ & \Rightarrow \bar{x}=9+3(2)=15 \\\\ & x_6=a+5 d=9+5(2)=19 \Rightarrow \bar{x}+x_6=34\end{aligned}$

</details>

---

### Q49. (JEE MAIN 2023 · easy)

The mean and variance of 5 observations are 5 and 8 respectively. If 3 observations are 1, 3, 5, then the sum of cubes of the remaining two observations is :

A. 1792
B. 1216
C. 1456
D. 1072

**Answer:** D

<details><summary>Solution</summary>

Let observation $1,3,5, a, b$

$$
\begin{aligned}
& \text { Mean } = \frac{9+a+b}{5}=5 \\\\
& \text { Variance } = \frac{a^{2}+b^{2}+35}{5}-25=8 \\\\
& \Rightarrow a+b=16 \text { and } a^{2}+b^{2}=130 \\\\
& \therefore a \text { and } b \text { are } 7 \text { and } 9 \\\\
& \therefore a^{3}+b^{3}=7^{3}+9^{3}=1072
\end{aligned}
$$

</details>

---

### Q50. (JEE MAIN 2023 · medium)

Let the mean and standard deviation of marks of class A of 100 students be respectively 40 and $\alpha(>$

0 ), and the mean and standard deviation of marks of class $B$ of $n$ students be respectively 55 and 30

$-\alpha$. If the mean and variance of the marks of the combined class of $100+\mathrm{n}$ studants are

respectively 50 and 350 , then the sum of variances of classes $A$ and $B$ is :

A. 450
B. 900
C. 650
D. 500

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{array}{cll}
\quad \mathbf{A} & \mathbf{B} & \mathbf{A}+\mathbf{B} \\
\overline{\mathrm{x}}_{1}=40 & \overline{\mathrm{x}}_{2}=55 & \overline{\mathrm{x}}=50 \\
\sigma_{1}=\alpha & \sigma_{2}=30-\alpha & \sigma^{2}=350 \\
\mathrm{n}_{1}=100 & \mathrm{n}_{2}=\mathrm{n} & 100+\mathrm{n} \\\\
\overline{\mathrm{x}}=\frac{100 \times 40+55 \mathrm{n}}{100+\mathrm{n}} &
\end{array}
$$

$$
\begin{aligned}
& 5000+50 \mathrm{n}=4000+55 \mathrm{n} \\\\
& 1000=5 \mathrm{n} \\\\
& \mathrm{n}=200 \\\\
& \sigma_{1}^{2}=\frac{\sum \mathrm{x}_{\mathrm{i}}^{2}}{100}-40^{2} \\\\
& \sigma_{2}^{2}=\frac{\sum \mathrm{x}_{\mathrm{j}}^{2}}{100}-55^{2} \\\\
& 350=\sigma^{2}=\frac{\sum \mathrm{x}_{\mathrm{i}}{ }^{2}+\sum \mathrm{x}_{\mathrm{j}}^{2}}{300}-(\overline{\mathrm{x}})^{2} \\\\
& 350=\frac{\left(1600+\alpha^{2}\right) \times 100+\left[(30-\alpha)^{2}+3025\right] \times 200}{300}-(50)^{2} \\\\
& 2850 \times 3=\alpha^{2}+2(30-\alpha)^{2}+1600+6050 \\\\
& 8550=\alpha^{2}+2(30-\alpha)^{2}+7650 \\\\
& \alpha^{2}+2(30-\alpha)^{2}=900 \\\\
& \alpha^{2}-40 \alpha+300=0 \\\\
& \alpha=10,30 \\\\
& \sigma_{1}^{2}+\sigma_{2}^{2}=10^{2}+20^{2}=500
\end{aligned}
$$

</details>

---

### Q51. (JEE MAIN 2023 · medium)

Let $S$ be the set of all values of $a_1$ for which the mean deviation about the mean of 100 consecutive positive integers $a_1, a_2, a_3, \ldots ., a_{100}$ is 25 . Then $S$ is :

A. $\{9\}$
B. $\phi$
C. $\{99\}$
D. N

**Answer:** D

<details><summary>Solution</summary>

Let $${a_1} = a \Rightarrow {a_2} = a + 1,\,.....\,{a_{100}} = a + 90$$

$$\mu  = {{{{100a + (99 \times 100)} \over 2}} \over {100}} = a + {{99} \over 2}$$

M.D $$ = {{\sum {|{a_1} - \mu |} } \over {100}} = {{{{\left( {{{99} \over 2} + {{97} \over 2}\, + \,...\, + \,{1 \over 2}} \right)}^2}} \over {100}} = {{2500} \over {100}} = 25$$

$$\therefore$$ $$a \to z$$

</details>

---

### Q52. (JEE MAIN 2023 · medium)

Three rotten apples are mixed accidently with seven good apples and four apples are drawn one by one without replacement. Let the random variable X denote the number of rotten apples. If $$\mu$$ and $$\sigma^2$$ represent mean and variance of X, respectively, then $$10(\mu^2+\sigma^2)$$ is equal to :

A. 20
B. 30
C. 250
D. 25

**Answer:** A

<details><summary>Solution</summary>

3 rotten apples are mixed with 7 good apples.

$$\therefore$$ Total apples = 10

Among those 10 apples 4 are chosen randomly.

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}

  
    $${x_i}$$
    $${p_i}$$

    $${p_i}{x_i}$$
    $${p_i}{({x_i})^2}$$

  

  
    0
    $${{{}^7{C_4}} \over {{}^{10}{C_4}}} = {{35} \over {210}}$$
    0
    0
  
  
    1
    $${{{}^3{C_1} \times {}^7{C_3}} \over {{}^{10}{C_4}}} = {{105} \over {210}}$$
    $${{105} \over {210}}$$
    $${{105} \over {210}}$$
  
  
    2
    $${{{}^3{C_2} \times {}^7{C_2}} \over {{}^{10}{C_4}}} = {{63} \over {210}}$$
    $${{126} \over {210}}$$
    $${{252} \over {210}}$$
  
  
    3
    $${{{}^3{C_3} \times {}^7{C_1}} \over {{}^{10}{C_4}}} = {7 \over {210}}$$
    $${{21} \over {210}}$$
    $${{63} \over {210}}$$
  

$${x_i}$$ = Number of rotten apples drawn.

$${p_i}$$ = Probability of rotten apple.

We know,

Mean $$(\mu ) = \sum {{p_i}{x_i}} $$

$$ = 0 + {{105} \over {210}} + {{126} \over {210}} + {{21} \over {210}}$$

$$ = {{252} \over {210}} = {6 \over 5}$$

Also,

Variance $$({\sigma ^2}) = \left( {\sum {{p_i}{{({x_i})}^2}} } \right) - {\mu ^2}$$

$$ = {{105} \over {210}} + {{252} \over {210}} + {{63} \over {210}} - {{36} \over {25}}$$

$$ = {1 \over 2} + {{12} \over {10}} + {3 \over {10}} - {{36} \over {25}} = {{14} \over {25}}$$

$$\therefore$$ $$10(\mu^2  + {\sigma ^2})$$

$$ = 10\left( {({6 \over 5})^2 + {{14} \over {25}}} \right)$$

$$ = 10\left( {{{36 + 14} \over {25}}} \right)$$

$$ = 10 \times {{50} \over {25}} = 20$$

</details>

---

### Q53. (JEE MAIN 2023 · medium)

The mean and variance of the marks obtained by the students in a test are 10 and 4 respectively. Later, the marks of one of the students is increased from 8 to 12. If the new mean of the marks is 10.2, then their new variance is equal to :

A. 3.92
B. 4.08
C. 3.96
D. 4.04

**Answer:** C

<details><summary>Solution</summary>

$\bar{x}=10 ~\&~ \sigma^{2}=4$, No. of students $=N$ (let)

$$
\therefore \quad \frac{\sum x_{i}}{N}=10 ~\&~ \frac{\sum x_{i}^{2}}{N}-(10)^{2}=4
$$

Now if one of $x_{i}$ is changed from 8 to 12 we have

New mean $\frac{\sum x_{i}+4}{N}=10+\frac{4}{N}=10.2$

$\Rightarrow N=20$

and $\sigma_{\text {new }}^{2}=\frac{\sum x_{i}^{2}-(8)^{2}+(12)^{2}}{20}-(10 \cdot 2)^{2}$

$$
\begin{aligned}
& =\frac{\sum x_{i}^{2}}{20}+\frac{144-64}{20}-(10 \cdot 2)^{2} \\\\
& =104+4-(10 \cdot 2)^{2} \\\\
& =108-104.04=3.96
\end{aligned}
$$

</details>

---

### Q54. (JEE MAIN 2023 · medium)

Let the six numbers $$\mathrm{a_1,a_2,a_3,a_4,a_5,a_6}$$, be in A.P. and $$\mathrm{a_1+a_3=10}$$. If the mean of these six numbers is $$\frac{19}{2}$$ and their variance is $$\sigma^2$$, then 8$$\sigma^2$$ is equal to :

A. 220
B. 210
C. 105
D. 200

**Answer:** B

<details><summary>Solution</summary>

$${a_1},{a_2},{a_3},{a_4},{a_5},{a_6}$$ are in AP.

Let

$${a_1} = a$$

$${a_2} = a + d$$

$${a_3} = a + 2d$$

$${a_4} = a + 3d$$

$${a_5} = a + 4d$$

$${a_6} = a + 5d$$

Now Mean of $${a_1},{a_2},{a_3},{a_4},{a_5}$$ and $${a_6}$$ is

$$ = {{{a_1} + {a_2} + {a_3} + {a_4} + {a_5} + {a_6}} \over 6} = {{19} \over 2}$$

$$ \Rightarrow {{6a + 15d} \over 6} = {{19} \over 2}$$

$$ \Rightarrow 2a + 5d = 19$$ ...... (1)

Also, given,

$${a_1} + {a_3} = 10$$

$$ \Rightarrow a + a + 2d = 10$$

$$ \Rightarrow 2a + 2d = 10$$

$$ \Rightarrow a + d = 5$$ ..... (2)

From equation (1) and (2), we get $$a = 2$$ and $$d = 3$$

$$\therefore$$ AP is 2, 5, 8, 11, 14, 17

Now, Variance $$({\sigma ^2}) = {{\sum {x_i^2} } \over 6} - {\left( {\overline x } \right)^2}$$

$$ = {{{2^2} + {5^2} + {8^2} + {{11}^2} + {{14}^2} + {{17}^2}} \over 6} - {\left( {{{19} \over 2}} \right)^2}$$

$$ = {{105} \over 4}$$

$$\therefore$$ $$8{\sigma ^2} = 8 \times {{105} \over 4} = 210$$

</details>

---

### Q55. (JEE MAIN 2023 · medium)

The mean and standard deviation of the marks of 10 students were found to be 50 and 12 respectively. Later, it was observed that two marks 20 and 25 were wrongly read as 45 and 50 respectively. Then the correct variance is _________


**Answer:** 269

<details><summary>Solution</summary>

- The initial mean is given by:

$$\bar{x}=50$$

So, the total sum of the marks initially was:

$$\sum x_i = \bar{x} \times n = 50 \times 10 = 500$$

- We later realize that two marks were incorrectly read as 45 and 50, when they should have been 20 and 25. Therefore, the corrected sum of the marks is:

$$\sum x_{i{\text{correct}}} = \sum x_i - 45 - 50 + 20 + 25 = 500 - 45 - 50 + 20 + 25 = 450$$

- The initial variance is given as:

$$\sigma^2 = 144$$

We know that variance is calculated as the mean of the squares minus the square of the mean. Therefore, rearranging gives:

$$\frac{\sum x_i^2}{n} = \sigma^2 + \bar{x}^2 = 144 + 50^2 = 2644$$

Then, the sum of the squares of the initial marks is:

$$\sum x_i^2 = n \times \frac{\sum x_i^2}{n} = 10 \times 2594 = 26440$$

- The corrected sum of the squares of the marks is calculated by subtracting the squares of the incorrect marks and adding the squares of the correct marks:

$$\sum x_{i{\text{correct}}}^2 = \sum x_i^2 - 45^2 - 50^2 + 20^2 + 25^2 = 26400 - 45^2 - 50^2 + 20^2 + 25^2 = 22940$$

- Now we can calculate the corrected variance. The variance is the mean of the squares minus the square of the mean. Using the corrected values gives:

$$\sigma_{\text{correct}}^2 = \frac{\sum x_{i{\text{correct}}}^2}{n} - \left(\frac{\sum x{i_{\text{correct}}}}{n}\right)^2 = \frac{22940}{10} - \left(\frac{450}{10}\right)^2 = 2294 - 45^2 = 2294 - 2025 = 269$$

Therefore, the correct variance is 269.

</details>

---

### Q56. (JEE MAIN 2023 · medium)

Let the mean of the data

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    $$x$$
    1
    3
    5
    7
    9
  

  
    Frequency ($$f$$)
    4
    24
    28
    $$\alpha$$
    8
  

be 5. If $$m$$ and $$\sigma^{2}$$ are respectively the mean deviation about the mean and the variance of the data, then $$\frac{3 \alpha}{m+\sigma^{2}}$$ is equal to __________


**Answer:** 8

<details><summary>Solution</summary>

$$
\begin{aligned}
& 5=\bar{x}=\frac{\sum x_i f_i}{\sum f_i}=\frac{4+72+140+7 \alpha+72}{64+\alpha} \\\\
& \Rightarrow 320+5 \alpha=288+7 \alpha \Rightarrow 2 \alpha=32 \Rightarrow \alpha=16
\end{aligned}
$$

$$
\begin{aligned}
\sum f_i & =80 \\\\
\text { M.D } & =\frac{\sum f_i\left|x_i-5\right|}{\sum f_i} \\\\
& =\frac{4+4+24 \times 2+0+16 \times 2+8 \times 4}{80} \\\\
& =\frac{8}{5}
\end{aligned}
$$

$$
\begin{aligned}
\sigma^2 & =\frac{\sum f_i\left|x_i-5\right|}{\sum f_i} \\\\
& =\frac{4+16+24 \times 4+0+16 \times 4+8 \times 16}{80}=\frac{22}{5}
\end{aligned}
$$

So, $$
\frac{3 \alpha}{m+\sigma^2}=\frac{3 \times 16}{\frac{8}{5}+\frac{22}{5}}=8
$$

</details>

---

### Q57. (JEE MAIN 2023 · hard)

Let the positive numbers $$a_{1}, a_{2}, a_{3}, a_{4}$$ and $$a_{5}$$ be in a G.P. Let their mean and variance be $$\frac{31}{10}$$ and $$\frac{m}{n}$$ respectively, where $$m$$ and $$n$$ are co-prime. If the mean of their reciprocals is $$\frac{31}{40}$$ and $$a_{3}+a_{4}+a_{5}=14$$, then $$m+n$$ is equal to ___________.


**Answer:** 211

<details><summary>Solution</summary>

Since $a_1, a_2, a_3, a_4, a_5$ are in geometric progression, we can write :

$a_2 = r a$, 

$a_3 = r^2 a$,

$a_4 = r^3 a$,

$a_5 = r^4 a$.

where $r$ is the common ratio and $a_1$ = $$a$$ is the first term.

Given that the mean of the series is $\frac{31}{10}$, we get

$$\frac{1}{5}(a_1 + a_2 + a_3 + a_4 + a_5) = \frac{31}{10}$$

Substituting the terms with the values of $a_1$ and $r$ gives

$$\frac{1}{5}(a + r a + r^2 a + r^3 a + r^4 a) = \frac{31}{10}$$

Simplifying this gives 

$$a (1 + r + r^2 + r^3 + r^4) = \frac{31}{2}$$

$$
\begin{aligned}
& \frac{a\left(r^5-1\right)}{r-1}=\frac{31}{2} ......(1) \\\\
& \frac{1}{a}\left(1+\frac{1}{r}+\frac{1}{r^2}+\frac{1}{r^3}+\frac{1}{r^4}\right)=\frac{31}{40} \cdot 5=\frac{31}{8} \\\\
& \frac{1}{a}\left(\frac{1-\left(\frac{1}{r}\right)^5}{1-\frac{1}{r}}\right)=\frac{31}{8} \\\\
& \text { or } \frac{1}{a}\left(\frac{r^5-1}{r-1}\right) \frac{1}{r^4}=\frac{31}{8} .........(2)
\end{aligned}
$$

From (1) and (2)

$$
\frac{1}{a} \cdot \frac{31}{2 a} \cdot \frac{1}{r^4}=\frac{31}{8}
$$

$$
a r^2=2
$$

From (1)

$$
\begin{aligned}
& \frac{2}{r^2}\left(\frac{r^5-1}{r-1}\right)=\frac{31}{2} \\\\
& \frac{1+r+r^2+r^3+r^4}{r^2}=\frac{31}{4} \\\\
& \left(r^2+\frac{1}{r^2}\right)+\left(r+\frac{1}{r}\right)=\frac{27}{4} \\\\
& t^2-2+t=\frac{27}{4}
\end{aligned}
$$

$$
\begin{aligned}
&4 t^2+4 t-35=0\\\\
&4 t^2+14 t-10 t-35=0\\\\
&(2 t-5)(2 t+7)=0\\\\
&t=\frac{5}{2}, \frac{-7}{2} \Rightarrow r=2\\\\
& \therefore r=2, a=\frac{1}{2}
\end{aligned}
$$

$$
\text { Variance of data set }\left\{\frac{1}{2}, 1,2,4,8\right\}
$$

$$
\therefore \sigma^2=\frac{\sum{\mathrm{X}^2}}{\mathrm{~N}}-\left(\frac{\sum{\mathrm{X}}}{\mathrm{N}}\right)^2
$$

$$
\begin{aligned}
& =\frac{\left(\frac{341}{4}\right)}{5}-\left(\frac{31}{10}\right)^2 \\\\
& =\frac{341}{20}-\frac{961}{100}=\frac{1705-961}{100} \\\\
& =\frac{744}{100}
\end{aligned}
$$

$$
=\frac{186}{25}=\frac{\mathrm{m}}{\mathrm{n}} \Rightarrow 211=\mathrm{m}+\mathrm{n}
$$

</details>

---

### Q58. (JEE MAIN 2023 · easy)

If the mean of the frequency distribution

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    Class :
    0-10
    10-20
    20-30
    30-40
    40-50
  

  
    Frequency :
    2
    3
    $$x$$
    5
    4
  

is 28, then its variance is __________.


**Answer:** 151

<details><summary>Solution</summary>

Given mean is 28

$$
\begin{array}{ll}
\text { So, } \frac{2 \times 5+3 \times 15+x \times 25+5 \times 35+4 \times 45}{14+x}=28 \\\\
\Rightarrow \frac{10+45+25 x+175+180}{14+x}=28 \\\\
\Rightarrow 310+25 x=392+28 x \\\\
\Rightarrow  3 x=18 \Rightarrow x=6
\end{array}
$$

$$
\begin{aligned}
& \therefore \text { Variance }=\left(\frac{\sum x_i^2 f_i}{\sum f_i}\right)-(\text { mean })^2 \\\\
& =\left(\frac{2 \times 5^2+3 \times 15^2+6 \times 25^2+5 \times 35^2+4 \times 45^2}{20}\right)-(28)^2 \\\\
& =\left(\frac{50+675+3750+6125+8100}{20}\right)-(28)^2 \\\\
& =\left(\frac{18700}{20}\right)-(28)^2 \\\\
& =935-784=151
\end{aligned}
$$

</details>

---

### Q59. (JEE MAIN 2023 · medium)

Let the mean and variance of 8 numbers $$x, y, 10,12,6,12,4,8$$ be $$9$$ and $$9.25$$ respectively. If $$x > y$$, then $$3 x-2 y$$ is equal to _____________.


**Answer:** 25

<details><summary>Solution</summary>

$$
\begin{array}{|c|c|c|}
\hline x_i & (x_i-\bar{x}) & (x_i-\bar{x})^2 \\
\hline x & x-9 & (x-9)^2 \\
\hline y & y-9 & (y-9)^2 \\
\hline 10 & 1 & 1 \\
\hline 12 & 3 & 9 \\
\hline 6 & -3 & 9 \\
\hline 12 & 3 & 9 \\
\hline 4 & -5 & 25 \\
\hline 8 & -1 & 1 \\
\hline x+y+92 & & (x-9)^2+(y-9)^2+54 \\
\hline
\end{array}
$$

Now, mean $(\bar{x})=9$

$$
\begin{aligned}
& \Rightarrow \frac{x+y+52}{8}=9 \\\\
& \Rightarrow x+y=20
\end{aligned}
$$

Also, variance $=9.25$

$$
\begin{aligned}
& \Rightarrow \frac{(x-9)^2+(y-9)^2+54}{8}=9.25 \\\\
& \Rightarrow x^2+y^2+81+81-2 \times 9(x+y)=20 \\\\
& \Rightarrow x^2+y^2-18 \times 20=-142 \\\\
& \Rightarrow x^2+y^2=218 \\\\
& \Rightarrow x^2+(20-x)^2=218 \\\\
& \Rightarrow x^2+400+x^2-40 x=218 \\\\
& \Rightarrow 2 x^2-40 x+182=0 \\\\
& \Rightarrow x=\frac{40 \pm 12}{4} \\\\
& \Rightarrow x=13 \text { or } x=7 \Rightarrow y=7 \text { or } y=13 \\\\
& \text { But } x>y \\\\
& \therefore x=13 \text { and } y=7 \\\\
& \text { So, } 3 x-2 y=39-14=25
\end{aligned}
$$

**Concept :**

(a) Mean $=\frac{\Sigma x_i}{n}$

(b) Variance $=\frac{\Sigma\left(x_i-\bar{x}\right)^2}{n}$

</details>

---

### Q60. (JEE MAIN 2023 · medium)

If the mean and variance of the frequency distribution

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$x_i$$
    2
    4
    6
    8
    10
    12
    14
    16
  

  
    $$f_i$$
    4
    4
    $$\alpha$$
    15
    8
    $$\beta$$
    4
    5
  

are 9 and 15.08 respectively, then the value of $$\alpha^2+\beta^2-\alpha\beta$$ is ___________.


**Answer:** 25

<details><summary>Solution</summary>

$$
\begin{array}{lllll}
\hline x_i & f_i & x_i^2 & f_i x_i & f_i x_i^2 \\
\hline 2 & 4 & 4 & 8 & 16 \\
\hline 4 & 4 & 16 & 16 & 64 \\
\hline 6 & \alpha & 36 & 6 \alpha & 36 \alpha \\
\hline 8 & 15 & 64 & 120 & 960 \\
\hline 10 & 8 & 100 & 80 & 800 \\
\hline 12 & \beta & 144 & 12 \beta & 144 \beta \\
\hline 14 & 4 & 196 & 56 & 784 \\
\hline 16 & 5 & 256 & 80 & 1280 \\
\hline
\end{array}
$$

$$ \therefore $$ $\begin{aligned} & \Sigma f_i=40  +\alpha+\beta\end{aligned}$

$\begin{aligned} & \Sigma f_i x_i=360+  6 \alpha+12 \beta\end{aligned}$

$\begin{aligned} & \Sigma f_i x_i^2=3904 +36 \alpha+144 \beta\end{aligned}$

Given, mean $=9$

$$
\begin{aligned}
& \Rightarrow \frac{\Sigma f_i x_i}{\Sigma f_i}=9 \\\\
& \Rightarrow \frac{360+6 \alpha+12 \beta}{40+\alpha+\beta}=9 \\\\
& \Rightarrow 360+6 \alpha+12 \beta=9(40+\alpha+\beta) \\\\
& \Rightarrow 3 \beta=3 \alpha \\\\
& \Rightarrow \alpha=\beta .........(i)
\end{aligned}
$$

$\begin{aligned} & \text { Variance }=15.08 \\\\ & \Rightarrow \frac{\Sigma f_i x_i^2}{\Sigma f_i}-\left(\frac{\Sigma f_i x_i}{\Sigma f_i}\right)^2=15.08 \\\\ & \Rightarrow \frac{3904+36 \alpha+144 \beta}{40+\alpha+\beta}-(9)^2=15.08 \\\\ & \Rightarrow \frac{3904+180 \alpha}{40+2 \alpha}=81+15.08 \quad[\because \alpha=\beta] \\\\ & \Rightarrow 3904+180 \alpha=96.08(40+2 \alpha) \\\\ & \Rightarrow 3904+180 \alpha=3843.2+192.16 \alpha \\\\ & \Rightarrow 60.8=12.16 \alpha \\\\ & \Rightarrow \alpha=5=\beta \\\\ & \therefore \alpha^2+\beta^2-\alpha \beta=25+25-25=25\end{aligned}$

</details>

---

### Q61. (JEE MAIN 2023 · medium)

If the variance of the frequency distribution

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    $$x_i$$
    2
    3
    4
    5
    6
    7
    8
  

  
    Frequency $$f_i$$
    3
    6
    16
    $$\alpha$$
    9
    5
    6
  

is 3, then $$\alpha$$ is equal to _____________.


**Answer:** 5

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lek5dmcv/3fd2ee94-309d-415f-8593-3aa8daeaf873/5aaf9ff0-b525-11ed-ba8b-d3643e26f082/file-1lek5dmcw.png)

$\sigma_{\mathrm{x}}^{2}=\sigma_{\mathrm{d}}^{2}=\frac{\sum \mathrm{f}_{\mathrm{i}} \mathrm{d}_{\mathrm{i}}^{2}}{\sum \mathrm{f}_{\mathrm{i}}}-\left(\frac{\sum \mathrm{f}_{\mathrm{i}} \mathrm{d}_{\mathrm{i}}}{\sum \mathrm{f}_{\mathrm{i}}}\right)^{2}$

$=\frac{150}{45+\alpha}-0=3$

$\Rightarrow 150=135+3 \alpha$

$\Rightarrow 3 \alpha=15 \Rightarrow \alpha=5$

</details>

---

### Q62. (JEE MAIN 2023 · medium)

The mean and variance of 7 observations are 8 and 16 respectively. If one observation 14 is omitted and a and b are respectively mean and variance of remaining 6 observation, then $$\mathrm{a+3 b-5}$$ is equal to ___________.


**Answer:** 37

<details><summary>Solution</summary>

$$\sum {{x_i} = 7 \times 8 = 56} $$

$${{\sum {x_i^2} } \over n} - {\left( {{{\sum {{x_i}} } \over n}} \right)^2} = 16$$

$${{\sum {x_i^2} } \over 7} - 64 = 16$$

$$\sum {x_i^2 = 560} $$

when 14 is omitted

$$\sum {{x_i} = 56 - 14 = 42} $$

New mean $$ = a = {{\sum {{x_i}} } \over 6} = 7$$

$$\sum {x_i^2 = 560 - 196 = 364} $$

new variance, $$b = {{\sum {x_i^2} } \over 6} - {\left( {{{\sum {{x_i}} } \over 6}} \right)^2}$$

$$ = {{364} \over 6} - 49 = {{35} \over 3}$$

$$3b = 35$$

$$a + 3b - 5 = 7 + 35 - 5 = 37$$

</details>

---

### Q63. (JEE MAIN 2023 · medium)

Let $$X=\{11,12,13,....,40,41\}$$ and $$Y=\{61,62,63,....,90,91\}$$ be the two sets of observations. If $$\overline x $$ and $$\overline y $$ are their respective means and $$\sigma^2$$ is the variance of all the observations in $$\mathrm{X\cup Y}$$, then $$\left| {\overline x  + \overline y  - {\sigma ^2}} \right|$$ is equal to ____________.


**Answer:** 603

<details><summary>Solution</summary>

$$x = \{ 11,12,13\,....,40,41\} $$

$$y = \{ 61,62,63\,....,90,91\} $$

$$\overline x  = {{{{31} \over 2}(11 + 41)} \over {31}} = {1 \over 2} \times 52 = 26$$

$$\overline y  = {{{{31} \over 2}(61 + 91)} \over {31}} = {1 \over 2} \times 152 = 76$$

$${\sigma ^2} = {{\sum {x_i^2 + \sum {y_i^2} } } \over {62}} - {\left( {{{\sum {x + \sum y } } \over {62}}} \right)^2}$$

$$ = 705$$

Now,

$$\left| {\overline x  + \overline y  - {\sigma ^2}} \right|$$

$$ = |26 + 76 - 705| = 603$$

</details>

---

### Q64. (JEE ADVANCED 2023 · easy)

Consider the given data with frequency distribution

$$
\begin{array}{ccccccc}
x_i & 3 & 8 & 11 & 10 & 5 & 4 \\
f_i & 5 & 2 & 3 & 2 & 4 & 4
\end{array}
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
  

  
    (P) The mean of the above data is
    (1) 2.5
  
  
    (Q) The median of the above data is
    (2) 5
  
  
    (R) The mean deviation about the mean of the above data is
    (3) 6
  
  
    (S) The mean deviation about the median of the above data is
    (4) 2.7
  
  
    
    (5) 2.4
  

The correct option is:

A. $(P) \rightarrow(3) ~~ (Q) \rightarrow(2) ~~ (R) \rightarrow(4) ~~ (S) \rightarrow(5)$
B. $(P) \rightarrow(3) ~~ (Q) \rightarrow(2) ~~ (R) \rightarrow(1) ~~ (S) \rightarrow(5)$
C. $(P) \rightarrow(2) ~~ (Q) \rightarrow(3) ~~ (R) \rightarrow(4) ~~ (S) \rightarrow(1) $
D. $(P) \rightarrow(3) ~~ (Q) \rightarrow(3) ~~ (R) \rightarrow(5) ~~ (S) \rightarrow(5)$

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{array}{|c|c|c|c|c|}
\hline x_1 & f_i & f_i x_i & f_i\left|x_i-\bar{x}\right| & f_i\left|x_i-N\right| \\
\hline 3 & 5 & 15 & 15 & 10 \\
\hline 4 & 4 & 16 & 8 & 4 \\
\hline 5 & 4 & 20 & 4 & 0 \\
\hline 8 & 2 & 16 & 4 & 6 \\
\hline 10 & 2 & 20 & 8 & 10 \\
\hline 11 & 3 & 33 & 15 & 18 \\
\hline & \Sigma f_i=20 & \Sigma f_i x_i=120 & \text { sum }=54 & \text { sum }=48 \\
\hline
\end{array}
$$

(P) $\quad$ Mean $=\frac{\Sigma f_i x_i}{\Sigma f_i}=\frac{120}{20}=6$

(Q)

$$
\begin{aligned}
\text { Median } & =\frac{\left(10^{\text {th }}+11^{\text {th }}\right) \text { observation }}{2} \\\\
& =\frac{5+5}{2}=5
\end{aligned}
$$ 

(both observation are same)

(R) Mean deviation

$$
\begin{aligned}
& =\frac{\Sigma f_i\left|x_i-\bar{x}\right|}{\Sigma f_i}=\frac{54}{20} \\\\
& =2.7
\end{aligned}
$$

(S) Mean deviation about median

$$
\begin{aligned}
& =\frac{\Sigma f_i\left|x_i-\mathrm{M}\right|}{\Sigma f_i}=\frac{48}{20} \\\\
& =2.4
\end{aligned}
$$

</details>

---

### Q65. (JEE MAIN 2022 · medium)

If the mean deviation about median for the numbers 3, 5, 7, 2k, 12, 16, 21, 24, arranged in the ascending order, is 6 then the median is :

A. 11.5
B. 10.5
C. 12
D. 11

**Answer:** D

<details><summary>Solution</summary>

Median $$ = {{2k + 12} \over 2} = k + 6$$

Mean deviation $$ = \sum {{{|{x_i} - M|} \over n} = 6} $$

$$ \Rightarrow {{(k + 3) + (k + 1) + (k - 1) + (6 - k) + (6 - k) + (10 - k) + (15 - k) + (18 - k)} \over 8}$$

$$\therefore$$ $${{58 - 2k} \over 8} = 6$$

$$k = 5$$

Median $$ = {{2 \times 5 + 12} \over 2} = 11$$

</details>

---

### Q66. (JEE MAIN 2022 · medium)

The number of values of a $$\in$$ N such that the variance of 3, 7, 12, a, 43 $$-$$ a is a natural number is :

A. 0
B. 2
C. 5
D. infinite

**Answer:** A

<details><summary>Solution</summary>

Given,

5 numbers are 3, 7, 12, a, 43 $$-$$ a

$$\therefore$$ Mean $$(\overline x ) = {{3 + 7 + 12 + a + 43 - a} \over 5}$$

$$ = {{65} \over 5}$$

$$ = 13$$

We know,

Variance $$({\sigma ^2}) = {{\sum {x_1^2} } \over n} - {(\overline x )^2}$$

$$ = {{{3^2} + {7^2} + {{12}^2} + {a^2} + {{(43 - a)}^2}} \over 5} - {(13)^2}$$

$$ = {{9 + 49 + 144 + {a^2} + 1849 + {a^2} - 86a} \over 5} - 169$$

$$ = {{2{a^2} - 86a + 2051} \over 5} - 169$$

$$ = {{2{a^2} - 86a + 2051 - 845} \over 5}$$

$$ = {{2{a^2} - 86a + 1206} \over 5}$$

$$ = {2 \over 5}({a^2} - 43a + 603)$$

Variance will be natural number if $${a^2} - 43a + 603$$ in multiple of 5.

$$\therefore$$ $${a^2} - 43a + 603 = 5n$$

$$ \Rightarrow {a^2} - 43a + 603 - 5n = 0$$ ..... (1)

$$\therefore$$ $$a = {{43\, \pm \,\sqrt D } \over 2}$$

Now "a" will be natural number if

(1) D is a perfect square and

(2) $$43\, \pm \,\sqrt D $$ is multiple of 2

From equation (1),

$$D = {( - 43)^2} - 4\,.\,1\,.\,(603 - 5n)$$

$$ = 1849 - 2412 + 20n$$

$$ = 20n - 563$$

For any value of n, unit digit of 20n is always 0. Then 20n $$-$$ 563 will give a number whose unit digit is 7.

For perfect square numbers ex : 1^{2} = 1, 2^{2} = 4, 3^{2} = 9, 4^{2} = 16, 5^{2} = 25, 6^{2} = 36, 7^{2} = 49, 8^{2} = 64, 9^{2} = 81, 10^{2} = 100

So, unit digit is either 1, 4, 6, 5, 6, 9, 0 it can't be 7. So D can't be perfect square.

</details>

---

### Q67. (JEE MAIN 2022 · medium)

Let the mean and the variance of 5 observations x_{1}, x_{2}, x_{3}, x_{4}, x_{5} be $${24 \over 5}$$ and $${194 \over 25}$$ respectively. If the mean and variance of the first 4 observation are $${7 \over 2}$$ and a respectively, then (4a + x_{5}) is equal to:

A. 13
B. 15
C. 17
D. 18

**Answer:** B

<details><summary>Solution</summary>

Mean $$(\overline x ) = {{{x_1} + {x_2} + {x_3} + {x_4} + {x_5}} \over 5}$$

Given, $${{{x_1} + {x_2} + {x_3} + {x_4} + {x_5}} \over 5} = {{24} \over 5}$$

$$ \Rightarrow {x_1} + {x_2} + {x_3} + {x_4} + {x_5} = 24$$ ...... (1)

Now, Mean of first 4 observation

$$ = {{{x_1} + {x_2} + {x_3} + {x_4}} \over 4}$$

Given, $$ = {{{x_1} + {x_2} + {x_3} + {x_4}} \over 4} = {7 \over 2}$$

$$ \Rightarrow {x_1} + {x_2} + {x_3} + {x_4} = 14$$ ...... (2)

From equation (1) and (2), we get

$$14 + {x_5} = 24$$

$$ \Rightarrow {x_5} = 10$$

Now, variance of first 5 observation

$$ = {{\sum {x_i^2} } \over n} - {\left( {\overline x } \right)^2}$$

$$ = {{x_1^2 + x_2^2 + x_3^2 + x_4^2 + x_5^2} \over 5} - {\left( {{{24} \over 5}} \right)^2}$$

Given,

$${{x_1^2 + x_2^2 + x_3^2 + x_4^2 + x_5^2} \over 5} - {\left( {{{24} \over 5}} \right)^2} = {{194} \over {24}}$$

$$ \Rightarrow x_1^2 + x_2^2 + x_3^2 + x_4^2 + x_5^2 = 5\left( {{{194} \over {25}} + {{576} \over {25}}} \right)$$

$$ \Rightarrow x_1^2 + x_2^2 + x_3^2 + x_4^2 + x_5^2 = 154$$

$$ \Rightarrow x_1^2 + x_2^2 + x_3^2 + x_4^2 + {(10)^2} = 154$$

$$ \Rightarrow x_1^2 + x_2^2 + x_3^2 + x_4^2 = 54$$

Now, variance of first 4 observation

$$ = {{x_1^2 + x_2^2 + x_3^2 + x_4^2} \over 4} - {\left( {{7 \over 2}} \right)^2}$$

Given,

$${{x_1^2 + x_2^2 + x_3^2 + x_4^2} \over 4} - {\left( {{7 \over 2}} \right)^2} = a$$

$$ \Rightarrow {{54} \over 4} - {{49} \over 4} = a$$

$$ \Rightarrow a = {5 \over 4}$$

$$\therefore$$ $$4a + {x_5}$$

$$ = 4 \times {5 \over 4} + 10 = 15$$

</details>

---

### Q68. (JEE MAIN 2022 · medium)

The mean and variance of the data 4, 5, 6, 6, 7, 8, x, y, where x < y, are 6 and $${9 \over 4}$$ respectively. Then $${x^4} + {y^2}$$ is equal to :

A. 162
B. 320
C. 674
D. 420

**Answer:** B

<details><summary>Solution</summary>

Mean $$ = {{4 + 5 + 6 + 6 + 7 + 8 + x + y} \over 8} = 6$$

$$\therefore$$ $$x + y = 12$$ ..... (i)

And variance

$$ = {{{2^2} + {1^2} + {0^2} + {0^2} + {1^2} + {2^2} + {{(x - 6)}^2} + {{(y - 6)}^2}} \over 8}$$

$$ = {9 \over 4}$$

$$\therefore$$ $${(x - 6)^2} + {(y - 6)^2} = 8$$ ..... (ii)

From (i) and (ii)

x = 4 and y = 8

$$\therefore$$ $${x^4} + {y^2} = 320$$

</details>

---

### Q69. (JEE MAIN 2022 · medium)

The mean and standard deviation of 50 observations are 15 and 2 respectively. It was found that one incorrect observation was taken such that the sum of correct and incorrect observations is 70. If the correct mean is 16, then the correct variance is equal to :

A. 10
B. 36
C. 43
D. 60

**Answer:** C

<details><summary>Solution</summary>

Given $$\overline x  = 15,\,\sigma  = 2 \Rightarrow {\sigma ^2} = 4$$

$$\therefore$$ $${x_2} + {x_2} + \,\,.....\,\, + \,\,{x_{50}} = 15 \times 50 = 750$$

$$4 = {{x_1^2 + x_2^2 + \,\,.....\,\, + \,\,x_{50}^2} \over {50}} - 225$$

$$\therefore$$ $$x_1^2 + x_2^2 + \,\,.....\,\, + \,\,x_{50}^2 = 50 \times 229$$

Let a be the correct observation and b is the incorrect observation

then $$a + b = 70$$

and $$16 = {{750 - b + a} \over {50}}$$

$$\therefore$$ $$a - b = 50 \Rightarrow a = 60,\,b = 10$$

$$\therefore$$ Correct variance $$ = {{50 \times 229 + {{60}^2} - {{10}^2}} \over {50}} - 256 = 43$$

</details>

---

### Q70. (JEE MAIN 2022 · medium)

The mean of the numbers a, b, 8, 5, 10 is 6 and their variance is 6.8. If M is the mean deviation of the numbers about the mean, then 25 M is equal to :

A. 60
B. 55
C. 50
D. 45

**Answer:** A

<details><summary>Solution</summary>

$$\because$$ $$\overline x  = 6 = {{a + b + 8 + 5 + 10} \over 5} \Rightarrow a + b = 7$$ ...... (i)

And $${\sigma ^2} = {{{a^2} + {b^2} + {8^2} + {5^2} + {{10}^2}} \over 5} - {6^2} = 6.8$$

$$ \Rightarrow {a^2} + {b^2} = 25$$ ..... (ii)

From (i) and (ii) (a, b) = (3, 4) or (4, 3)

Now mean deviation about mean

$$M = {1 \over 5}(3 + 2 + 2 + 1 + 4) = {{12} \over 5}$$

$$ \Rightarrow 25M = 60$$

</details>

---

### Q71. (JEE MAIN 2022 · medium)

Let the mean and the variance of 20 observations $$x_{1}, x_{2}, \ldots, x_{20}$$ be 15 and 9 , respectively. For $$\alpha \in \mathbf{R}$$, if the mean of $$\left(x_{1}+\alpha\right)^{2},\left(x_{2}+\alpha\right)^{2}, \ldots,\left(x_{20}+\alpha\right)^{2}$$ is 178 , then the square of the maximum value of $$\alpha$$ is equal to ________.


**Answer:** 4

<details><summary>Solution</summary>

Given $$\sum\limits_{{{i = 1} \over {20}}}^{20} {{x_i} = 15 \Rightarrow \sum\limits_{i = 1}^{20} {{x_i} = 300} } $$

and $$\sum\limits_{{{i = 1} \over {20}}}^{20} {x_i^2 - {{\left( {\overline x } \right)}^2} = 9 \Rightarrow \sum\limits_{i = 1}^{20} {x_i^2 = 4680} } $$

Mean $$ = {{{{({x_i} + \alpha )}^2} + {{({x_2} + \alpha )}^2}\, + \,.....\, + \,{{({x_{20}} + \alpha )}^2}} \over {20}} = 178$$

$$ \Rightarrow {{\sum\limits_{i = 1}^{20} {x_i^2 + 2\alpha \sum\limits_{i = 1}^{20} {{x_i} + 20{\alpha ^2}} } } \over {20}} = 178$$

$$ \Rightarrow 4680 + 600\alpha  + 20{\alpha ^2} = 3560$$

$$ \Rightarrow {\alpha ^2} + 30\alpha  + 56 = 0$$

$$ \Rightarrow {\alpha ^2} + 28\alpha  + 2\alpha  + 56 = 0$$

$$ \Rightarrow (\alpha  + 28)(\alpha  + 2) = 0$$

$${\alpha _{\max }} =  - 2 \Rightarrow \alpha _{\max }^2 = 4.$$

</details>

---

### Q72. (JEE MAIN 2022 · hard)

Let $$x_{1}, x_{2}, x_{3}, \ldots, x_{20}$$ be in geometric progression with $$x_{1}=3$$ and the common ratio $$\frac{1}{2}$$. A new data is constructed replacing each $$x_{i}$$ by $$\left(x_{i}-i\right)^{2}$$. If $$\bar{x}$$ is the mean of new data, then the greatest integer less than or equal to $$\bar{x}$$ is ____________.


**Answer:** 142

<details><summary>Solution</summary>

$${x_1},{x_2},{x_3},\,.....,\,{x_{20}}$$ are in G.P.

$${x_1} = 3,\,r = {1 \over 2}$$

$$\overline x  = {{\sum {x_i^2 - 2{x_i}i + {i^2}} } \over {20}}$$

$$ = {1 \over {20}}\left[ {12\left( {1 - {1 \over {{2^{40}}}}} \right) - 6\left( {4 - {{11} \over {{2^{18}}}}} \right) + 70 \times 41} \right]$$

$$\left\{ {\matrix{
   {S = 1 + 2\,.\,{1 \over 2} + 3\,.\,{1 \over {{2^2}}}\, + \,....}  \cr 
   {{S \over 2} = {1 \over 2} + {2 \over {{2^2}}}\, + \,....}  \cr 

 } } \right.$$

$$\left. {{S \over 2} = 2\left( {1 - {1 \over {{2^{20}}}}} \right) - {{20} \over {{2^{20}}}} = 4 - {{11} \over {{2^{18}}}}} \right\}$$

$$\therefore$$ $$[\overline x ] = \left[ {{{2858} \over {20}} - \left( {{{12} \over {240}} - {{66} \over {{2^{18}}}}} \right)\,.\,{1 \over {20}}} \right]$$

$$ = 142$$

</details>

---

### Q73. (JEE MAIN 2022 · medium)

The mean and variance of 10 observations were calculated as 15 and 15 respectively by a student who took by mistake 25 instead of 15 for one observation. Then, the correct standard deviation is _____________.


**Answer:** 2

<details><summary>Solution</summary>

Given $${{\sum\limits_{i = 1}^{10} {{x_i}} } \over {10}} = 15$$ ..... (1)

$$ \Rightarrow \sum\limits_{i = 1}^{10} {{x_i} = 150} $$

and $${{\sum\limits_{i = 1}^{10} {x_i^2} } \over {10}} - {15^2} = 15$$

$$ \Rightarrow \sum\limits_{i = 1}^{10} {x_i^2 = 2400} $$

Replacing 25 by 15 we get

$$\sum\limits_{i = 1}^9 {{x_i} + 25 = 150} $$

$$ \Rightarrow \sum\limits_{i = 1}^9 {{x_i} = 125} $$

$$\therefore$$ Correct mean $$ = {{\sum\limits_{i = 1}^9 {{x_i} + 15} } \over {10}} = {{125 + 15} \over {10}} = 14$$

Similarly, $$\sum\limits_{i = 1}^2 {x_i^2 = 2400 - {{25}^2} = 1775} $$

$$\therefore$$ Correct variance $$ = {{\sum\limits_{i = 1}^9 {x_i^2 + {{15}^2}} } \over {10}} - {14^2}$$

$$ = {{1775 + 225} \over {10}} - {14^2} = 4$$

$$\therefore$$ Correct $$S.D = \sqrt 4  = 2$$.

</details>

---

### Q74. (JEE MAIN 2022 · medium)

The mean and standard deviation of 40 observations are 30 and 5 respectively. It was noticed that two of these observations 12 and 10 were wrongly recorded. If $$\sigma$$ is the standard deviation of the data after omitting the two wrong observations from the data, then $$38 \sigma^{2}$$ is equal to ___________.


**Answer:** 238

<details><summary>Solution</summary>

$$\mu  = {{\sum {{x_i}} } \over {40}} = 30 \Rightarrow \sum {{x_i} = 1200} $$

$${\sigma ^2} = {{\sum {x_i^2} } \over {40}} - {(30)^2} = 25 \Rightarrow \sum {x_i^2 = 37000} $$

After omitting two wrong observations

$$\sum {{y_i} = 1200 - 12 - 10 = 1178} $$

$$\sum {y_i^2 = 37000 - 144 - 100 = 36756} $$

Now $${\sigma ^2} = {{\sum {y_i^2} } \over {38}} - {\left( {{{\sum {{y_i}} } \over {38}}} \right)^2}$$

$$ = {{36756} \over {38}} - {\left( {{{1178} \over {38}}} \right)^2} =  - {31^2}$$

$$ = 38{\sigma ^2} = 36756 - 36518 = 238$$

</details>

---

### Q75. (JEE MAIN 2022 · medium)

Suppose a class has 7 students. The average marks of these students in the mathematics examination is 62, and their variance is 20. A student fails in the examination if he/she gets less than 50 marks, then in worst case, the number of students can fail is _________.


**Answer:** 0

<details><summary>Solution</summary>

According to given data

$${{\sum\limits_{i = 1}^7 {{{({x_i} - 62)}^2}} } \over 7} = 20$$

$$ \Rightarrow \sum\limits_{i = 1}^7 {{{({x_i} - 62)}^2} = 140} $$

So for any x_{i}, $${({x_i} - 62)^2} \le 140$$

$$ \Rightarrow {x_i} > 50\,\forall i = 1,2,3,\,\,.....\,\,7$$

So no student is going to score less than 50.

</details>

---

### Q76. (JEE MAIN 2022 · medium)

The mean and standard deviation of 15 observations are found to be 8 and 3 respectively. On rechecking it was found that, in the observations, 20 was misread as 5. Then, the correct variance is equal to _____________.


**Answer:** 17

<details><summary>Solution</summary>

$${{\sum {x_i^2} } \over {15}} - {8^2} = 9 \Rightarrow \sum {x_i^2 = 15 \times 73 = 1095} $$

Let $${\overline x _c}$$ be corrected mean $${\overline x _c}$$ = 9

$$\sum {x_c^2 = 1095 - 25 + 400 = 1470} $$

Correct variance $$ = {{1470} \over {15}} - {(9)^2} = 98 - 81 = 17$$

</details>

---

### Q77. (JEE MAIN 2022 · medium)

If the mean deviation about the mean of the numbers 1, 2, 3, .........., n, where n is odd, is $${{5(n + 1)} \over n}$$, then n is equal to ______________.


**Answer:** 21

<details><summary>Solution</summary>

Mean $$ = {{n{{(n + 1)} \over 2}} \over n} = {{n + 1} \over 2}$$

M.D. $$ = {{2\left( {{{n - 1} \over 2} + {{n - 3} \over 2} + {{n - 5} \over 2} + \,\,\,...\,\,\,0} \right)} \over n} = {{5(n + 1)} \over n}$$

$$ \Rightarrow ((n - 1) + (n - 3) + (n - 5) + \,\,...\,\,0) = 5(n + 1)$$

$$ \Rightarrow \left( {{{n + 1} \over 4}} \right)\,.\,(n - 1) = 5(n + 1)$$

So, $$n = 21$$

</details>

---

### Q78. (JEE MAIN 2021 · medium)

The mean and variance of 7 observations are 8 and 16 respectively. If two observations are 6 and 8, then the variance of the remaining 5 observations is :

A. $${{92} \over 5}$$
B. $${{134} \over 5}$$
C. $${{536} \over {25}}$$
D. $${{112} \over 5}$$

**Answer:** C

<details><summary>Solution</summary>

Let 8, 16, x_{1}, x_{2}, x_{3}, x_{4}, x_{5} be the observations.

Now, $${{{x_1} + {x_2} + .... + {x_5} + 14} \over 7} = 8$$

$$ \Rightarrow \sum\limits_{i = 1}^5 {{x_i} = 42} $$ .... (1)

Also, $${{x_1^2 + x_2^2 + ...x_5^2 + {8^2} + {6^2}} \over 7} - 64 = 16$$

$$ \Rightarrow \sum\limits_{i = 1}^5 {x_i^2 = 560 - 100 = 460} $$ ..... (2)

So variance of x_{1}, x_{2}, ......., x_{5}

$$ = {{460} \over 5} - {\left( {{{42} \over 5}} \right)^2} = {{2300 - 1764} \over {25}} = {{536} \over {25}}$$

</details>

---

### Q79. (JEE MAIN 2021 · medium)

The mean and standard deviation of 20 observations were calculated as 10 and 2.5 respectively. It was found that by mistake one data value was taken as 25 instead of 35. if $$\alpha$$ and $$\sqrt \beta  $$ are the mean and standard deviation respectively for correct data, then ($$\alpha$$, $$\beta$$) is :

A. (11, 26)
B. (10.5, 25)
C. (11, 25)
D. (10.5, 26)

**Answer:** D

<details><summary>Solution</summary>

Given :

Mean $$(\overline x ) = {{\sum {{x_i}} } \over {20}} = 10$$

or $$\Sigma$$x_{i} = 200 (incorrect)

or 200 $$-$$ 25 + 35 = 210 = $$\Sigma$$x_{i} (Correct)

Now correct $$\overline x  = {{210} \over {20}} = 10.5$$

again given S.D = 2.5 ($$\sigma$$)

$${\sigma ^2} = {{\sum {{x_i}^2} } \over {20}} - {(10)^2} = {(2.5)^2}$$

or $$\sum {{x_i}^2}  = 2125$$ (incorrect)

or $$\sum {{x_i}^2}  = 2125 - {25^2} + {35^2}$$

= 2725 (correct)

$$\therefore$$ correct $${\sigma ^2} = {{2725} \over {20}} - {(10.5)^2}$$

$${{\sigma } ^2}$$ = 26

or $$\sigma$$ = 26

$$\therefore$$ $$\alpha  $$ = 10.5, $$\beta$$ = 26

</details>

---

### Q80. (JEE MAIN 2021 · medium)

Let the mean and variance of the frequency distribution

$$\matrix{
   {x:} & {{x_1} = 2} & {{x_2} = 6} & {{x_3} = 8} & {{x_4} = 9}  \cr 
   {f:} & 4 & 4 & \alpha  & \beta   \cr 

 } $$

be 6 and 6.8 respectively. If x_{3} is changed from 8 to 7, then the mean for the new data will be :

A. 4
B. 5
C. $${{17} \over 3}$$
D. $${{16} \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

Given 32 + 8$$\alpha$$ + 9$$\beta$$ = (8 + $$\alpha$$ + $$\beta$$) $$\times$$ 6

$$\Rightarrow$$ 2$$\alpha$$ + 3$$\beta$$ = 16 ..... (i)

Also, 4 $$\times$$ 16 + 4 $$\times$$ $$\alpha$$ + 9$$\beta$$ = (8 + $$\alpha$$ + $$\beta$$) $$\times$$ 6.8

$$\Rightarrow$$ 640 + 40$$\alpha$$ + 90$$\beta$$ = 544 + 68$$\alpha$$ + 68$$\beta$$

$$\Rightarrow$$ 28$$\alpha$$ $$-$$ 22$$\beta$$ = 96

$$\Rightarrow$$ 14$$\alpha$$ $$-$$ 11$$\beta$$ = 48 ..... (ii)

from (i) & (ii)

$$\alpha$$ = 5 & $$\beta$$ = 2

So, new mean = $${{32 + 35 + 18} \over {15}} = {{85} \over {15}} = {{17} \over 3}$$

</details>

---

### Q81. (JEE MAIN 2021 · medium)

If the mean and variance of the following data : 6, 10, 7, 13, a, 12, b, 12 are 9 and $${{37} \over 4}$$ 

respectively, then (a $$-$$ b)^{2} is equal to :

A. 24
B. 12
C. 32
D. 16

**Answer:** D

<details><summary>Solution</summary>

Mean = $${{6 + 10 + 7 + 13 + a + 12 + b + 12} \over 8} = 9$$

60 + a + b = 72

a + b = 12 .....(1)

variance $$ = {{\sum {x_i^2} } \over n} - {\left( {{{\sum {x_i^{}} } \over n}} \right)^2} = {{37} \over 4}$$

$$\sum {x_i^2}  = {6^2} + {10^2} + {7^2} + {13^2} + {a^2} + {b^2} + {12^2} + {12^2} = {a^2} + {b^2} + 642$$

$${{{a^2} + {b^2} + 642} \over 8} - {(9)^2} = {{37} \over 4}$$

$${{{a^2} + {b^2}} \over 8} + {{321} \over 4} - 81 = {{37} \over 4}$$

$${{{a^2} + {b^2}} \over 8} = 81 + {{37} \over 4} - {{321} \over 4}$$

$${{{a^2} + {b^2}} \over 8} = 81 - 71$$

$$\therefore$$ a^{2} + b^{2} + 2ab = 144

80 + 2ab = 144

$$\therefore$$ 2ab = 64

$$ \therefore $$ $${(a - b)^2} = {a^2} + {b^2} - 2ab = 80 - 64 = 16$$

</details>

---

### Q82. (JEE MAIN 2021 · medium)

The first of the two samples in a group has 100 items with mean 15 and standard deviation 3. If the whole group has 250 items with mean 15.6 and standard deviation $$\sqrt {13.44} $$, then the standard deviation of the second sample is :

A. 8
B. 6
C. 4
D. 5

**Answer:** C

<details><summary>Solution</summary>

n_{1} = 100

m = 250

$$\overline X $$_{1} = 15

$$\overline X $$ = 15.6

V_{1}(x) = 9

Var(x) = 13.44

$${\sigma ^2} = {{{n_1}\sigma _1^2 + {n_2}\sigma _2^2} \over {{n_1} + {n_2}}} + {{{n_1}{n_2}} \over {{{({n_1} + {n_2})}^2}}}{({\overline x _1} - {\overline x _2})^2}$$

n_{2} = 150, $${\overline x _2}$$ = 16, V_{2}(x) = $$\sigma$$_{2}

$$13.44 = {{100 \times 9 + 150 \times \sigma _2^2} \over {250}} + {{100 \times 150} \over {{{(250)}^2}}} \times 1$$

$$\Rightarrow$$ $${\sigma _2}^2$$ = 16 $$\Rightarrow$$ $$\sigma$$_{2} = 4

</details>

---

### Q83. (JEE MAIN 2021 · easy)

If the mean and variance of six observations 7, 10, 11, 15, a, b are 10 and $${{20} \over 3}$$, respectively, then the value of | a $$-$$ b | is equal to :

A. 9
B. 11
C. 7
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$10 = {{7 + 10 + 11 + 15 + a + b} \over 6}$$

$$\Rightarrow$$ a + b = 17 ..... (i)

$${{20} \over 3} = {{{7^2} + {{10}^2} + {{11}^2} + {{15}^2} + {a^2} + {b^2}} \over 6} - {10^2}$$

a^{2} + b^{2} = 145 ...... (ii)

Solve (i) and (ii) a = 9, b = 8 or a = 8, b = 9

| a $$-$$ b | = 1

</details>

---

### Q84. (JEE MAIN 2021 · medium)

The mean of 6 distinct observations is 6.5 and their variance is 10.25. If 4 out of 6 observations are 2, 4, 5 and 7, then the remaining two observations are :

A. 10, 11
B. 3, 18
C. 8, 13
D. 1, 20

**Answer:** A

<details><summary>Solution</summary>

Let other two numbers be a, (21 $$-$$ a)

Now,

$$10.25 = {{(4 + 16 + 25 + 49 + {a^2} + {{(21 - a)}^2}} \over 6} - {(6.5)^2}$$

(Using formula for variance)

$$ \Rightarrow 6(10.25) + 6{(6.5)^2} = 94 + {a^2} + {(21 - a)^2}$$

$$ \Rightarrow {a^2} + {(21 - a)^2} = 221$$

$$\therefore$$ a = 10 and (21 $$-$$ a) = 21 $$-$$ 10 = 11

So, remaining two observations are 10, 11.

$$\Rightarrow$$ Option (1) is correct.

</details>

---

### Q85. (JEE MAIN 2021 · medium)

Let in a series of 2n observations, half of them are equal to a and remaining half are equal to $$-$$a. Also by adding a constant b in each of these observations, the mean and standard deviation of new set become 5 and 20, respectively. Then the value of a^{2} + b^{2} is equal to :

A. 425
B. 250
C. 925
D. 650

**Answer:** A

<details><summary>Solution</summary>

Given series

(a, a, a, ........ n times), ($$-$$a, $$-$$a, $$-$$a, ...... n times)

Now $$\overline x $$ = $${{\sum {{x_i}} } \over {2n}} = 0$$

as, x_{i} $$ \to $$ x_{i} + b

then $$\overline x $$ $$ \to $$ $$\overline x $$ + b

So, $$\overline x $$ + b = 5 $$ \Rightarrow $$ b = 5

No change in S.D. due to change in origin

Standard deviation ($$\sigma$$) = $$\sqrt {{{\sum\limits_{i = 1}^{2n} {{{({x_i} - \overline x )}^2}} } \over {2n}}}  $$

$$= \sqrt {{{\sum\limits_{i = 1}^{2n} {x_i^2} } \over {2n}}}  = \sqrt {{{2n{a^2}} \over {2n}}}  = \sqrt {{a^2}} $$

$$ \therefore $$ $$20 = \sqrt {{a^2}}  \Rightarrow a = 20$$

$$ \therefore $$ a^{2} + b^{2} = 425

</details>

---

### Q86. (JEE MAIN 2021 · medium)

Consider three observations a, b, and c such that b = a + c. If the standard deviation of a + 2, b + 2, c + 2 is d, then which of the following is true?

A. b^{2} = 3(a^{2} + c^{2}) + 9d^{2}
B. b^{2} = 3(a^{2} + c^{2}) $$-$$ 9d^{2}
C. b^{2} = 3(a^{2} + c^{2} + d^{2})
D. b^{2} = a^{2} + c^{2} + 3d^{2}

**Answer:** B

<details><summary>Solution</summary>

For a, b, c

mean = $$\overline x  = {{a + b + c} \over 3}$$

$$\overline x  = {{2b} \over 3}$$

We know, S.D. of a + 2, b + 2, c + 2 = S.D. of a, b, c = d

$${d^2} = {{{a^2} + {b^2} + {c^2}} \over 3} - {{4{b^2}} \over 9}$$

$${b^2} = 3{a^2} + 3{c^2} - 9{d^2}$$

</details>

---

### Q87. (JEE MAIN 2021 · medium)

The mean of 10 numbers 7 $$\times$$ 8, 10 $$\times$$ 10, 13 $$\times$$ 12, 16 $$\times$$ 14, ....... is ____________.


**Answer:** 398

<details><summary>Solution</summary>

7 $$\times$$ 8, 10 $$\times$$ 10, 13 $$\times$$ 12, 16 $$\times$$ 14 ........

T_{n} = (3n + 4) (2n + 6) = 2(3n + 4) (n + 3)

= 2(3n^{2} + 13n + 12) = 6n^{2} + 26n + 24

S_{10} = $$\sum\limits_{n = 1}^{10} {{T_n}}  = 6\sum\limits_{n = 1}^{10} {{n^2}}  + 26\sum\limits_{n = 1}^{10} n  + 24\sum\limits_{n = 1}^{10} 1 $$

$$ = {{6(10 \times 11 \times 21)} \over 6} + 26 \times {{10 \times 11} \over 2} + 24 \times 10$$

$$ = 10 \times 11(21 + 13) + 240$$

= 3980

Mean $$ = {{{S_{10}}} \over {10}} = {{3980} \over {10}} = 398$$

</details>

---

### Q88. (JEE MAIN 2021 · medium)

An online exam is attempted by 50 candidates out of which 20 are boys. The average marks obtained by boys is 12 with a variance 2. The variance of marks obtained by 30 girls is also 2. The average marks of all 50 candidates is 15. If $$\mu$$ is the average marks of girls and $$\sigma$$^{2} is the variance of marks of 50 candidates, then $$\mu$$ + $$\sigma$$^{2} is equal to ________________.


**Answer:** 25

<details><summary>Solution</summary>

$$\sigma _b^2$$ = 2 (variance of boys)

n_{1} = no. of boys

$${\overline x _b}$$ = 12

n_{2} = no. of girls

$$\sigma _g^2$$ = 2

$${\overline x _g}$$ = $${{50 \times 15 - 12 \times {\sigma _b}} \over {30}} = {{750 - 12 \times 20} \over {30}} = 17 = \mu $$

variance of combined series

$$\sigma _{}^2 = {{{n_1}\sigma _b^2 + {n_2}\sigma _g^2} \over {{n_1} + {n_2}}} + {{{n_1}.\,{n_2}} \over {{{({n_1} + {n_2})}^2}}}{\left( {{{\overline x }_b} - {{\overline x }_g}} \right)^2}$$

$$\sigma _{}^2 = {{20 \times 2 + 30 \times 2} \over {20 + 30}} + {{20 \times 30} \over {{{(20 + 30)}^2}}}{(12 - 17)^2}$$

$$\sigma$$^{2} = 8

$$\Rightarrow$$ $$\mu$$ + $$\sigma$$^{2} = 17 + 8 = 25

</details>

---

### Q89. (JEE MAIN 2021 · easy)

Let n be an odd natural number such that the variance of 1, 2, 3, 4, ......, n is 14. Then n is equal to _____________.


**Answer:** 13

<details><summary>Solution</summary>

$${{{n^2} - 1} \over {12}} = 14 \Rightarrow n = 13$$

</details>

---

### Q90. (JEE MAIN 2021 · medium)

Let the mean and variance of four numbers 3, 7, x and y(x > y) be 5 and 10 respectively. Then the mean of four numbers 3 + 2x, 7 + 2y, x + y and x $$-$$ y is ______________.


**Answer:** 12

<details><summary>Solution</summary>

$$5 = {{3 + 7 + x + y} \over 4} \Rightarrow x + y = 10$$

Var(x) = $$10 = {{{3^2} + {7^2} + {x^2} + {y^2}} \over 4} - 25$$

$$140 = 49 + 9 + {x^2} + {y^2}$$

$${x^2} + {y^2} = 82$$

x + y = 10

$$\Rightarrow$$ (x, y) = (9, 1)

Four numbers are 21, 9, 10, 8

Mean = $${{48} \over 4}$$ = 12

</details>

---

### Q91. (JEE MAIN 2021 · easy)

Consider the following frequency distribution :

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    Class :
    10-20
    20-30
    30-40
    40-50
    50-60
  

  
    Frequency :
    $$\alpha $$
    110
    54
    30
    $$\beta $$
  

If the sum of all frequencies is 584 and median is 45, then | $$\alpha$$ $$-$$ $$\beta$$ | is equal to _______________.


**Answer:** 164

<details><summary>Solution</summary>

$$\because$$ Sum of frequencies = 584

$$\Rightarrow$$ $$\alpha$$ + $$\beta$$ = 390

Now, median is at $${{584} \over 2}$$ = 292^{th}

$$\because$$ Median = 45 (lies in class 40 - 50)

$$\Rightarrow$$ $$\alpha$$ + 110 + 54 + 15 = 292

$$\Rightarrow$$ $$\alpha$$ = 113, $$\beta$$ = 277

$$\Rightarrow$$ | $$\alpha$$ $$-$$ $$\beta$$ | = 164

</details>

---

### Q92. (JEE MAIN 2021 · medium)

Consider the following frequency distribution :

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    Class :
    0-6
    6-12
    12-18
    18-24
    24-30
  

  
    Frequency :
    $$a $$
    $$b$$
    12
    9
    5
  

If mean = $${{309} \over {22}}$$ and median = 14, then the value (a $$-$$ b)^{2} is equal to _____________.


**Answer:** 4

<details><summary>Solution</summary>

Class
    Frequency
    $${x_i}$$
    $${f_i}{x_i}$$
  

  
    0-6
    a
    3
    3a
  
  
    6-12
    b
    9
    9b
  
  
    12-18
    12
    15
    180
  
  
    18-24
    9
    21
    189
  
  
    24-30
    5
    27
    135
  
  
    
    $$N = (26 + a + b)$$
    
    $$(504 + 3a + 9b)$$
  

 Mean = $${{3a + 9b + 180 + 189 + 135} \over {a + b + 26}} = {{309} \over {22}}$$

$$ \Rightarrow 66a + 198b + 11088 = 309a + 309b + 8034$$

$$ \Rightarrow 243a + 111b = 3054$$

$$ \Rightarrow 81a + 37b = 1018$$ $$\to$$ (1)

Now, Median $$ = 12 + {{{{a + b + c} \over 2} - (a + b)} \over {12}} \times 6 = 14$$

$$ \Rightarrow {{13} \over 2} - \left( {{{a + b} \over 4}} \right) = 2$$

$$ \Rightarrow {{a + b} \over 4} = {9 \over 2}$$

$$ \Rightarrow a + b = 18$$ $$\to$$ (2)

From equation (1) $ (2)

a = 8, b = 10

$$\therefore$$ $${(a - b)^2} = {(8 - 10)^2}$ = 4

</details>

---

### Q93. (JEE MAIN 2021 · easy)

The mean age of 25 teachers in a school is 40 years. A teacher retires at the age of 60 years and a new teacher is appointed in his place. If the mean age of the teachers in this school now is 39 years, then the age (in years) of the newly appointed teacher is _________.


**Answer:** 35

<details><summary>Solution</summary>

Mean $$\left( {\overline x } \right)$$ = $${{{x_1} + {x_2}..... + {x_n}} \over n}$$ = $${{\sum x } \over n}$$

Here, Mean = 40 of 25 teachers

$$\therefore$$ 40 = $${{\sum x } \over {25}}$$

$$ \Rightarrow $$ $$\sum x $$ = 40 $$ \times $$ 25 = 1000

After retireing of a 60 year old teacher, total age of 24 teachers, 

x_{1} + x_{2} + . . . . . .x_{24} = 1000 $$-$$ 60 = 940

Now a new teacher of age A year is appointed. 

$$\therefore$$ Now total age of this 25 teachers 

x_{1} + x_{2} + x_{3} + . . . . . + x_{25} = 940 + A

$$\therefore$$ Mean age = $${{940 + A} \over {25}}$$

According to question,

$${{940 + A} \over {25}}$$ = 39

$$ \Rightarrow $$ A = 35

</details>

---

### Q94. (JEE MAIN 2021 · medium)

Consider a set of 3n numbers having variance 4. In this set, the mean of first 2n numbers is 6 and the mean of the remaining n numbers is 3. A new set is constructed by adding 1 into each of first 2n numbers, and subtracting 1 from each of the remaining n numbers. If the variance of the new set is k, then 9k is equal to __________.


**Answer:** 68

<details><summary>Solution</summary>

Let first 2n observations are x_{1}, x_{2} ...................., x_{2n}

and last n observations are y_{1}, y_{2} ....................., y_{n}

Now, $${{\sum {{x_i}} } \over {2n}} = 6$$, $${{\sum {{y_i}} } \over n} = 3$$

$$ \Rightarrow \sum {{x_i}}  = 12n,\sum {{y_i}}  = 3n$$ 

$$ \therefore $$ $${{\sum {{x_i}}  + \sum {{y_i}} } \over {3n}} = {{15n} \over {3n}} = 5$$

Now, $${{\sum {x_i^2}  + \sum {y_i^2} } \over {3n}} - {5^2} = 4$$

$$ \Rightarrow \sum {x_i^2}  + \sum {y_i^2}  = 29 \times 3n = 87n$$

Now, mean is $${{\sum {({x_i} + 1) + \sum {({y_i} - 1)} } } \over {3n}} = {{15n + 2n - n} \over {3n}} = {{16} \over 3}$$

Now, variance is $${{{{\sum {{{({x_i} + 1)}^2} + \sum {({y_i} - 1)} } }^2}} \over {3n}} - {\left( {{{16} \over 3}} \right)^2}$$

$$ = {{\sum {x_i^2 + \sum {y_i^2}  + 2\left( {\sum {{x_i}}  - \sum {{y_i}} } \right) + 3n} } \over {3n}} - {\left( {{{16} \over 3}} \right)^2}$$

$$ = {{87n + 2(9n) + 3n} \over {3n}} - {\left( {{{16} \over 3}} \right)^2}$$

= $$29 + 6 + 1 - {\left( {{{16} \over 3}} \right)^2}$$

$$ = {{324 - 256} \over 9} = {{68} \over 9} = k$$

$$ \Rightarrow $$ 9k = 68

Therefore, the correct answer is 68.

</details>

---

### Q95. (JEE MAIN 2021 · medium)

Consider the statistics of two sets of observations as follows :

  
    
    Size
    Mean
    Variance
  

  
    Observation I
    10
    2
    2
  
  
    Observation II
    n
    3
    1
  

If the variance of the combined set of these two observations is $${{17} \over 9}$$, then the value of n is equal to ___________.


**Answer:** 5

<details><summary>Solution</summary>

For group - 1 : $${{\sum {{x_i}} } \over {10}} = 2 \Rightarrow \sum {{x_i}}  = 20$$

$${{\sum {{x_i^2}} } \over {10}} - {(2)^2} = 2 \Rightarrow \sum {x_i^2}  = 60$$

For group - 2 : $${{\sum {{y_i}} } \over n} = 3 \Rightarrow \sum {{y_i}}  = 3n$$

$${{\sum {y_i^2} } \over n} - {3^2} = 1 \Rightarrow \sum {y_i^2}  = 10n$$

Now, combined variance

$${\sigma ^2} = {{\sum {\left( {x_i^2 + y_i^2} \right)} } \over {10 + n}} - {\left( {{{\sum {\left( {{x_i} + {y_i}} \right)} } \over {10 + n}}} \right)^2}$$

$$ \Rightarrow {{17} \over 9} = {{60 + 10n} \over {10 + n}} - {{{{(20 + 3n)}^2}} \over {{{(10 + n)}^2}}}$$

$$ \Rightarrow $$ 17 (n^{2} + 20n + 100) = 9(n^{2} + 40n + 200)

$$ \Rightarrow $$ 8n^{2} $$-$$ 20n $$-$$ 100 = 0

$$ \Rightarrow $$ 2n^{2} $$-$$ 5n $$-$$ 25 = 0 $$ \Rightarrow $$ n = 5

</details>

---

### Q96. (JEE MAIN 2021 · medium)

Let X_{1}, X_{2}, ......., X_{18} be eighteen observations such 
that $$\sum\limits_{i = 1}^{18} {({X_i} - } \alpha ) = 36$$ and $$\sum\limits_{i = 1}^{18} {({X_i} - } \beta {)^2} = 90$$, where $$\alpha$$ and $$\beta$$ are distinct real numbers. If the standard deviation of these observations is 1, then the value of | $$\alpha$$ $$-$$ $$\beta$$ | is ____________.


**Answer:** 4

<details><summary>Solution</summary>

Given, $$\sum\limits_{i = 1}^{18} {({x_1} - \alpha ) = 36} $$

$$ \Rightarrow \sum {{x_i} - 18\alpha  = 36} $$

$$ \Rightarrow \sum {{x_i} = 18(\alpha  + 2)} $$ .... (1)

Also, $$\sum\limits_{i = 1}^{18} {{{({x_1} - \beta )}^2} = 90} $$

$$ \Rightarrow \sum {x_i^2 + 18{\beta ^2} - 2\beta \sum {{x_i} = 90} } $$

$$ \Rightarrow \sum {x_i^2 + 18{\beta ^2} + 2\beta  \times 18(\alpha  + 2) = 90} $$ (using equation (1))

$$ \Rightarrow \sum {x_i^2 = 90}  - 18{\beta ^2} + 36\beta (\alpha  + 2)$$

Given, $${\sigma ^2} = 1 \Rightarrow {1 \over {18}}{\sum {x_i^2 - \left( {{{\sum {{x_i}} } \over {18}}} \right)} ^2} = 1$$

$$ = {1 \over {18}}(90 - 18{\beta ^2} + 36\alpha \beta  + 72\beta ) - {\left( {{{18(\alpha  + 2)} \over {18}}} \right)^2} = 1$$

$$ \Rightarrow 90 - 18{\beta ^2} + 36\alpha \beta  + 72\beta  - 18{(\alpha  + 2)^2} = 18$$

$$ \Rightarrow 5 - {\beta ^2} + 2\alpha \beta  + 4\beta  - {(\alpha  + 2)^2} = 1$$

$$ \Rightarrow 5 - {\beta ^2} + 2\alpha \beta  + 4\beta  - {\alpha ^2} - 4 - 4\alpha  = 1$$

$$ \Rightarrow {\alpha ^2} - {\beta ^2} + 2\alpha \beta  + 4\beta  - 4\alpha  = 0$$

$$ \Rightarrow (\alpha  - \beta )(\alpha  - \beta  + 4) = 0$$

$$ \Rightarrow \alpha  - \beta  =  - 4$$

$$ \therefore $$ $$|\alpha  - \beta |\, = 4$$ $$(\alpha  \ne \beta )$$

</details>

---

### Q97. (JEE MAIN 2021 · medium)

If the variance of 10 natural numbers 1, 1, 1, ....., 1, k is less than 10, then the maximum possible value of k is ________.


**Answer:** 11

<details><summary>Solution</summary>

$${\sigma ^2} = {{\sum {{x^2}} } \over n} - {\left( {{{\sum x } \over n}} \right)^2}$$

$${\sigma ^2} = {{(9 + {k^2})} \over {10}} - {\left( {{{9 + k} \over {10}}} \right)^2} < 10$$

$$(90 + {k^2})10 - (81 + {k^2} + 8k) < 1000$$

$$90 + 10{k^2} - {k^2} - 18k - 81 < 1000$$

$$9{k^2} - 18k + 9 < 1000$$

$${(k - 1)^2} < {{1000} \over 9} \Rightarrow k - 1 < {{10\sqrt {10} } \over 3}$$

$$k < {{10\sqrt {10} } \over 3} + 1$$

k $$ \le $$ 11

Maximum integral value of k = 11.

</details>

---

### Q98. (JEE MAIN 2020 · medium)

If $$\sum\limits_{i = 1}^n {\left( {{x_i} - a} \right)}  = n$$ and $$\sum\limits_{i = 1}^n {{{\left( {{x_i} - a} \right)}^2}}  = na$$

(n, a > 1) then the standard deviation of n

observations x_{1}
, x_{2}
, ..., x_{n}
 is :

A. $$a$$ – 1
B. $$n\sqrt {a - 1} $$
C. $$\sqrt {n\left( {a - 1} \right)} $$
D. $$\sqrt {a - 1} $$

**Answer:** D

<details><summary>Solution</summary>

S.D = $$\sqrt {{{\sum\limits_{i = 1}^n {\left( {{x_i} - a} \right)} } \over n} - {{\left( {{{\sum\limits_{i = 1}^n {\left( {{x_i} - a} \right)} } \over n}} \right)}^2}} $$

= $$\sqrt {{{na} \over n} - {{\left( {{n \over n}} \right)}^2}} $$

= $$\sqrt {a - 1} $$

</details>

---

### Q99. (JEE MAIN 2020 · medium)

If the mean and the standard deviation of the

data 3, 5, 7, a, b are 5 and 2 respectively, then
a and b are the roots of the equation :

A. x^{2} – 20x + 18 = 0
B. 2x^{2} – 20x + 19 = 0
C. x^{2} – 10x + 18 = 0
D. x^{2} – 10x + 19 = 0

**Answer:** D

<details><summary>Solution</summary>

Mean = $${{3 + 5 + 7 + a + b} \over 5}$$ = 5

$$ \Rightarrow $$ $$a$$ + b = 10

Variance = $${{{3^2} + {5^2} + {7^2} + {a^2} + {b^2}} \over 5}$$ - (5)^{2} = 4

$$ \Rightarrow $$ $${{a^2} + {b^2}}$$ = 62

$$ \Rightarrow $$ $${\left( {a + b} \right)^2} - 2ab$$ = 62

$$ \Rightarrow $$ $$ab$$ = 19

So $$a$$ and b are the roots of the equation

x^{2} – 10x + 19 = 0

</details>

---

### Q100. (JEE MAIN 2020 · medium)

The mean and variance of 7 observations are 8 and 16, respectively. If five observations are 2, 4, 10, 12, 14, then the absolute difference of the remaining two observations is :

A. 2
B. 3
C. 1
D. 4

**Answer:** A

<details><summary>Solution</summary>

$$\overline x  = {{2 + 4 +  + 10 + 12 + 14 + x + y} \over 7} = 8$$

x + y = 14 ....(i)

$${(\sigma )^2} = {{\sum {{{({x_i})}^2}} } \over n} - {\left( {{{\sum {{x_i}} } \over n}} \right)^2}$$

$$ \Rightarrow $$ $$16 = {{4 + 16 + 100 + 144 + 196 + {x^2} + {y^2}} \over 2} - {8^2}$$

$$ \Rightarrow $$ $$16 + 64 = {{460 + {x^2} + {y^2}} \over 7}$$

$$ \Rightarrow $$ 560 = 460 + x^{2} + y^{2}

$$ \Rightarrow $$ x^{2} + y^{2} = 100 ......(ii)

Clearly by (i) and (ii), 

(x + y)^{2} - 2xy = 100

$$ \Rightarrow $$ (14)^{2} - 2xy = 100

$$ \Rightarrow $$ 2xy = 96

$$ \Rightarrow $$ xy = 48

Now, |x - y| = $$\sqrt {{{\left( {x + y} \right)}^2} - 4xy} $$

= $$\sqrt {196 - 192} $$

= 2

</details>

---

### Q101. (JEE MAIN 2020 · medium)

The mean and variance of 8 observations are 10 and 13.5, respectively. If 6 of these observations
are 5, 7, 10, 12, 14, 15, then the absolute difference of the remaining two observations is :

A. 5
B. 3
C. 7
D. 9

**Answer:** C

<details><summary>Solution</summary>

Let the two remaining observations be x and y.

$$ \because $$ $$\bar x = 10 = {{5 + 7 + 10 + 12 + 14 + 15 + x + y} \over 8}$$

$$ \Rightarrow x + y = 17$$ ....(1)

$$ \because $$ $${\mathop {\rm var}} (x) = 13.5 = {{25 + 49 + 100 + 144 + 196 + 225 + {x^2} + {y^2}} \over 8} - {(10)^2}$$

$$ \Rightarrow {x^2} + {y^2} = 169$$ ....(2)

From (1) and (2)

(x, y) = (12, 5) or (5, 12)

So $$\left| {x - y} \right| = 7$$

</details>

---

### Q102. (JEE MAIN 2020 · easy)

Let x_{i}
 (1 $$ \le $$ i $$ \le $$ 10) be ten observations of a
random variable X. If 
$$\sum\limits_{i = 1}^{10} {\left( {{x_i} - p} \right)}  = 3$$ and $$\sum\limits_{i = 1}^{10} {{{\left( {{x_i} - p} \right)}^2}}  = 9$$ 
where 0 $$ \ne $$ p $$ \in $$ R, then the
standard deviation of these observations is :

A. $${7 \over {10}}$$
B. $${9 \over {10}}$$
C. $${4 \over 5}$$
D. $$\sqrt {{3 \over 5}} $$

**Answer:** B

<details><summary>Solution</summary>

Standard deviation = $$\sqrt {Variance} $$

$$ = \sqrt {{{\sum {x_1^2} } \over n} - {{(\overline x )}^2}} $$

$$ = \sqrt {{{\sum\limits_{i = 1}^{10} {{{({x_i} - p)}^2}} } \over {10}} - {{\left( {{{\sum\limits_{i = 1}^{10} {({x_i} - p)} } \over {10}}} \right)}^2}} $$

[ Standard deviation
is free from shifting
of origin.]

$$ = \sqrt {{9 \over {10}} - {{\left( {{3 \over {10}}} \right)}^2}} $$

$$ = \sqrt {{9 \over {10}} - {9 \over {100}}} $$

$$ = \sqrt {{{90 - 9} \over {100}}} $$

$$ = \sqrt {{{81} \over {100}}} $$

$$ = {9 \over {10}}$$

</details>

---

### Q103. (JEE MAIN 2020 · hard)

For the frequency distribution :

Variate (x) :      x_{1}   x_{2}   x_{3}
 ....  x_{15}

Frequency (f) : f_{1}
   f_{2}
  f_{3}
...... f_{15}

where 0 < x_{1}
 < x_{2}
 < x_{3}
 < ... < x_{15} = 10 and

$$\sum\limits_{i = 1}^{15} {{f_i}} $$ > 0, the standard deviation cannot be :

A. 6
B. 1
C. 4
D. 2

**Answer:** A

<details><summary>Solution</summary>

If variate varries from m to M then variance

$${\sigma ^2} \le {1 \over 4}{\left( {M - m} \right)^2}$$

(M = upper bound of value of any random variable,

 m = Lower bound of value of any random variable)

Here M = 10 and m = 0

$$ \therefore $$ $${\sigma ^2} \le {1 \over 4}{\left( {10 - 0} \right)^2}$$

$$ \Rightarrow $$ $${\sigma ^2} \le 25$$

$$ \Rightarrow $$ $$ - 5 \le \sigma  \le 5$$

$$ \therefore $$ $$\sigma $$ $$ \ne $$ 6

</details>

---

### Q104. (JEE MAIN 2020 · medium)

Let X = {x
$$ \in $$ N : 1
$$ \le $$ x
$$ \le $$ 17} and

Y = {ax + b: x
$$ \in $$ X and a, b $$ \in $$ R, a > 0}. If mean

and variance of elements of Y are 17 and 216

respectively then a + b is equal to :

A. 7
B. 9
C. -7
D. -27

**Answer:** C

<details><summary>Solution</summary>

Mean of X = $${{\sum\limits_{x = 1}^{17} x } \over {17}}$$ = $${{17 \times 18} \over {17 \times 2}}$$ = 9

Mean of Y = $${{\sum\limits_{x = 1}^{17} {\left( {ax + b} \right)} } \over {17}}$$ = 17

$$ \Rightarrow $$ $$a{{\sum\limits_{x = 1}^{17} x } \over {17}} + b$$ = 17

$$ \Rightarrow $$ 9a + b = 17 ....(1)

Given Var(Y) = 216

$$ \Rightarrow $$ $${{\sum\limits_{x = 1}^{17} {{{\left( {ax + b} \right)}^2}} } \over {17}} - {\left( {17} \right)^2}$$ = 216

$$ \Rightarrow $$ $${\sum\limits_{x = 1}^{17} {{{\left( {ax + b} \right)}^2}} }$$ = 8585

$$ \Rightarrow $$ (a + b)^{2} + (2a + b)^{2} +....+ (17a + b)^{2} = 8585

$$ \Rightarrow $$ 105a^{2} + b^{2} + 18ab = 505 ....(2)

From equation (1) & (2)

a = 3 & b = -10

$$ \therefore $$ a + b = –7

</details>

---

### Q105. (JEE MAIN 2020 · medium)

Let the observations x_{i} (1 $$ \le $$ i $$ \le $$ 10) satisfy the

equations, $$\sum\limits_{i = 1}^{10} {\left( {{x_1} - 5} \right)} $$ = 10 and $$\sum\limits_{i = 1}^{10} {{{\left( {{x_1} - 5} \right)}^2}} $$ = 40.

If $$\mu $$ and $$\lambda $$ are the mean and the variance of the

observations, x_{1} – 3, x_{2} – 3, ...., x_{10} – 3, then

the ordered pair ($$\mu $$, $$\lambda $$) is equal to :

A. (6, 6)
B. (3, 3)
C. (3, 6)
D. (6, 3)

**Answer:** B

<details><summary>Solution</summary>

$$\sum\limits_{i = 1}^{10} {\left( {{x_1} - 5} \right)} $$ = 10

$$ \Rightarrow $$ x_{1} + x_{2} + .... + x_{10} = 60 ....(1)

$$\sum\limits_{i = 1}^{10} {{{\left( {{x_1} - 5} \right)}^2}} $$ = 40

$$ \Rightarrow $$ ($$x_1^2 + x_2^2 + ... + x_{10}^2$$) + 25 $$ \times $$ 10 - 
10( x_{1} + x_{2} + .... + x_{10}) = 40

$$ \Rightarrow $$ $$x_1^2 + x_2^2 + ... + x_{10}^2$$ = 390 .....(2)

From question,

 $$\mu $$ = $${{\left( {{x_1} - 3} \right) + \left( {{x_2} - 3} \right) + ... + \left( {{x_{10}} - 3} \right)} \over {10}}$$

= $${{60 - 3 \times 10} \over {10}}$$ = 3

And $$\lambda $$ = variance = $${{\sum\limits_{i = 1}^{10} {{{\left( {{x_i} - 3} \right)}^2}} } \over {10}}$$ - $$\mu $$^{2}

= $${{\left( {x_1^2 + x_2^2 + ... + x_{10}^2} \right) + 90 - 6\left( {\sum {{x_i}} } \right)} \over {10}}$$ - 9

= $${{390 + 90 - 360} \over {10}}$$ - 9

= 12 - 9 = 3

</details>

---

### Q106. (JEE MAIN 2020 · medium)

The mean and variance of 20 observations are
found to be 10 and 4, respectively. On
rechecking, it was found that an observation 9
was incorrect and the correct observation was
11. Then the correct variance is

A. 3.98
B. 3.99
C. 4.01
D. 4.02

**Answer:** B

<details><summary>Solution</summary>

Let 20 observation be x_{1}
 , x_{2}
 ,....., x_{20}

Mean = 
     x_{1}
 + x_{2}
 +, .....+ x_{20}

     20

 = 10

$$ \Rightarrow $$ x_{1}
 + x_{2}
 +, .....+ x_{20} = 200

Variance = $${{\sum\limits_{i = 1}^{i = n} {x_i^2} } \over n} - {\left( {\overline x } \right)^2}$$

$$ \Rightarrow $$ 4 = $${{x_1^2 + x_2^2 + ... + x_{20}^2} \over {20}}$$ - 10^{2}

$$ \Rightarrow $$ $${x_1^2 + x_2^2 + ... + x_{20}^2}$$ = 2080

Also x_{1}
 + x_{2}
 +, .....+ x_{20} - 9 + 11 = 202

new variance will be

= $${{x_1^2 + x_2^2 + ... + x_{20}^2 - 81 + 121} \over {20}}$$ - $${\left( {{{202} \over {20}}} \right)^2}$$

= 3.99

</details>

---

### Q107. (JEE MAIN 2020 · medium)

The mean and the standard deviation (s.d.) of
10 observations are 20 and 2 resepectively.
Each of these 10 observations is multiplied by
p and then reduced by q, where p $$ \ne $$ 0 and
q $$ \ne $$ 0. If the new mean and new s.d. become
half of their original values, then q is equal to

A. 10
B. -20
C. -10
D. -5

**Answer:** B

<details><summary>Solution</summary>

Let observations are
x_{1}, x_{2}, ...., x_{10}

Here mean = 20 and standard deviation(S.D) = 2

When each of these 10
observations is multiplied by p then new observations are
px_{1}, px_{2}, ....., px_{10}

and new mean = 20p and new standard deviation(S.D) = 2|p|

Now when Reduced by q then new observations are

px_{1} - q, px_{2} - q, ....., px_{10} - q

and new mean = 20p - q and new standard deviation(S.D) = 2|p|

Given 20p - q = $${{20} \over 2}$$ = 10

and 2|p| = $${2 \over 2}$$ = 1

$$ \Rightarrow $$ p = $$ \pm $$ $${1 \over 2}$$

If p = $${1 \over 2}$$ then q = 0 (not possible as given q $$ \ne $$ 0)

If p = - $${1 \over 2}$$ then q = -20

</details>

---

### Q108. (JEE MAIN 2020 · medium)

Consider the data on x taking the values
 0, 2, 4,
8,....., 2^{n} with frequencies
 ^{n}C_{0}
,
^{n}C_{1}
,
^{n}C_{2}
,....,
^{n}C_{n}
respectively. If the
 mean of this data is $${{728} \over {{2^n}}}$$, then n is equal to _________ .


**Answer:** 6

<details><summary>Solution</summary>

Mean = $${{\sum {{x_1}.{f_1}} } \over {\sum {{f_1}} }}$$

= $${{0.{}^n{C_0} + 2.{}^n{C_1} + {2^2}.{}^n{C_2} + ... + {2^n}.{}^n{C_n}} \over {{}^n{C_0} + {}^n{C_1} + ... + {}^n{C_n}}}$$

We know,

(1 + x)^{n} = $${{}^n{C_0} + {}^n{C_1}x + {}^n{C_2}{x^2} + ... + {}^n{C_n}{x^n}}$$ ...(1)

Put x = 2, at (1) we get

$$ \Rightarrow $$ 3^{n} - 1 = $${2.{}^n{C_1} + {2^2}.{}^n{C_2} + ... + {2^n}.{}^n{C_n}}$$

And Putting x = 1 in (1), we get

2^{n} = $${{}^n{C_0} + {}^n{C_1} + ... + {}^n{C_n}}$$

$$ \therefore $$ Mean = $${{{3^n} - 1} \over {{2^n}}}$$

According to question,

$${{{3^n} - 1} \over {{2^n}}}$$ = $${{728} \over {{2^n}}}$$

$$ \Rightarrow $$ 3^{n} = 729

$$ \Rightarrow $$ n = 6

</details>

---

### Q109. (JEE MAIN 2020 · easy)

If the variance of the following frequency
distribution :

Class         : 10–20 20–30 30–40

Frequency :    2          x          2

is 50, then x is equal to____


**Answer:** 4

<details><summary>Solution</summary>

x_{i} = midpoint of class interval

![](https://imagex.cdn.examgoal.net/1kkcywy1k/7c4077c2-f54f-4f5b-9bed-219c510a1753/1a450d80-5f44-11eb-baa5-b107b63e1123/file-1kkcywy1l-860w.jpeg)

Variance($$\sigma^{2})$$$$ =\frac{\sum f_{i}\left( x_{i}-\bar{x} \right)^{2}  }{\sum f_{i}} $$

Also, $$\bar{x} =\frac{\sum f_{i}x_{i}}{\sum f_{i}} $$

= $$\frac{30+25x+70}{2+2+x} $$ = 25

Given, Variance = 50

$$ \therefore $$ 50 = $$\frac{200+0+200}{2+2+x} $$

$$ \Rightarrow $$ x = 4

</details>

---

### Q110. (JEE MAIN 2020 · medium)

If the variance of the terms in an increasing A.P.,
 b_{1}
, b_{2}
, b_{3}
,....,b_{11} is 90, then the common
difference of this A.P. is_______.


**Answer:** 3

<details><summary>Solution</summary>

Let the common difference = d

and $${b_1} = a$$

$${b_2} = a + d$$

$${b_3} = a + 2d$$ 

... $${b_{11}} = a + 10d$$

Variance = $${{\sum {a_i^2} } \over {11}} - {\left( {{{\sum {{a_i}} } \over {11}}} \right)^2} = 90$$

$$ \Rightarrow {{{a^2} + {{\left( {a + d} \right)}^2} + ... + {{\left( {a + 10d} \right)}^2}} \over {11}} - {\left( {{{a + \left( {a + d} \right) + ... + \left( {a + 10d} \right)} \over {11}}} \right)^2} = 90$$

$$ \Rightarrow 11\left[ {11{a^2} + 385{d^2} + 110ad} \right] - {\left[ {11a + 55d} \right]^2} = 10890$$

$$ \Rightarrow 1210{d^2} = 10890$$

$$ \Rightarrow {d^2} = 9$$

$$ \Rightarrow d =  \pm 3$$

As A.P is increasing so d should be positive

$$ \therefore $$ d = 3

</details>

---

### Q111. (JEE MAIN 2020 · easy)

If the mean and variance of eight numbers 3, 7, 9, 12, 13, 20, x and y be 10 and 25 respectively,
then x.y is equal to _______.


**Answer:** 54

<details><summary>Solution</summary>

Mean = $${{3 + 7 + 9 + 12 + 13 + 20 + x + y} \over 8}$$ = 10

16 = x + y ....(1)

Variance ($${\sigma ^2}$$) = 25

$$ \Rightarrow $$ $${{{3^2} + {7^2} + {9^2} + {{12}^2} + {{13}^2} + {{20}^2} + {x^2} + {y^2}} \over 8}$$ - 100 = 25

$$ \Rightarrow $$ 125 × 8 = 9 + 49 + 81 + 144 + 169 + 400 + x^{2}
 + y^{2} - 800

$$ \Rightarrow $$ x^{2}
 + y^{2} = 148

We know, (x + y)^{2}
 = x^{2}
 + y^{2}
 + 2xy

$$ \Rightarrow $$ 256 = 148 + 2xy

$$ \Rightarrow $$ x.y = 54

</details>

---

### Q112. (JEE MAIN 2020 · medium)

If the variance of the first n natural numbers is 10 and the variance of the first m even natural
numbers is 16, then m + n is equal to_____.


**Answer:** 18

<details><summary>Solution</summary>

Variance $${\sigma ^2} = {{\sum {x_i^2} } \over N} - {\mu ^2}$$

variance of (1, 2, ….. n)

10 = $${{{1^2} + {2^2} + .... + {n^2}} \over n} - {\left( {{{1 + 2 + 3 + .... + n} \over n}} \right)^2}$$

on solving we get n = 11

variance of 2, 4, 6…….2m = 16

$$ \Rightarrow $$ $${{{2^2} + {4^2} + .... + {{\left( {2m} \right)}^2}} \over m} - {\left( {m + 1} \right)^2}$$ = 16

$$ \Rightarrow $$ m^{2} = 49

$$ \Rightarrow $$ m = 7

$$ \therefore $$ m + n = 18

</details>

---

### Q113. (JEE MAIN 2019 · easy)

If the data x_{1}, x_{2},......., x_{10} is such that the mean of first four of these is 11, the mean of the remaining six is
16 and the sum of squares of all of these is 2,000 ; then the standard deviation of this data is :

A. $$\sqrt 2 $$
B. 2
C. 2$$\sqrt 2 $$
D. 4

**Answer:** B

<details><summary>Solution</summary>

$${\sigma ^2} = {{\sum {x_i^2} } \over {10}} - {\left( {{{\sum {{x_i}} } \over {10}}} \right)^2} \to (i)$$

Now x_{1} + x_{2} +  x_{3} +  x_{4} = 44 &  x_{5} +  x_{6} + ......... +  x_{10} = 96

Hence $${\sigma ^2}$$ = $${{2000} \over {10}} - {\left( {{{140} \over {10}}} \right)^2}$$ = 200 - 196 = 4

Hence $$\sigma $$ = 2

</details>

---

### Q114. (JEE MAIN 2019 · medium)

If both the mean and the standard deviation of 50 observations x_{1}, x_{2},..., x_{50} are equal to 16, then the mean of (x_{1} – 4)^{2}
, (x_{2 }– 4)^{2}
,....., (x_{50} – 4)^{2}
 is :

A. 400
B. 480
C. 380
D. 525

**Answer:** A

<details><summary>Solution</summary>

$$Mean(\mu ) = {{\sum {{x_i}} } \over {50}} = 16$$

$$ \therefore $$ $$\sum {{x_i}}  = 16 \times 50$$

$$S.D.\left( \sigma  \right) = \sqrt {{{\sum {{x_i}^2} } \over {50}} - {{\left( \mu  \right)}^2}}  = 16$$

$$ \Rightarrow {{\sum {{x_i}^2} } \over {50}} = 256 \times 2$$

Required mean = $${{\sum {{{\left( {{x_i} - 4} \right)}^2}} } \over {50}}$$

$$ \Rightarrow {{\sum {{x_i}^2}  + 16 \times 50 - 8\sum {{x_i}} } \over {50}}$$

$$ \Rightarrow $$ 256 $$ \times $$ 2 + 16 - 8 $$ \times $$ 16

$$ \Rightarrow $$ 400

</details>

---

### Q115. (JEE MAIN 2019 · medium)

If for some x $$ \in $$ R, the frequency distribution of the marks obtained by 20 students in a test is :

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-s6z2{text-align:center}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-hgcj{font-weight:bold;text-align:center}

  
    Marks
    2
    3
    5
    7
  
  
    Frequency
    (x + 1)^{2}
    2x - 5
    x^{2} - 3x
    x
  

then the mean of the marks is

A. 3.0
B. 2.8
C. 2.5
D. 3.2

**Answer:** B

<details><summary>Solution</summary>

Number of students

$$ \Rightarrow {\left( {x + 1} \right)^2} + (2x - 5) + \left( {{x^2} - 3x} \right) + x = 20$$

$$ \Rightarrow 2{x^2} + 2x - 4 = 20$$

$$ \Rightarrow {x^2} + x - 12 = 0$$

$$ \Rightarrow (x + 4)(x - 3) = 0$$

$$x = 3$$

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-yla0{font-weight:bold;text-align:left;vertical-align:middle}
.tg .tg-nrix{text-align:center;vertical-align:middle}

  
    Marks
    2
    3
    5
    7
  
  
    No. of students
    16
    1
    0
    3
  

Average marks = $${{32 + 3 + 21} \over {20}} = {{56} \over {20}} = 2.8$$

</details>

---

### Q116. (JEE MAIN 2019 · easy)

The mean and the median of the following ten
numbers in increasing order 10, 22, 26, 29, 34, x,
42, 67, 70, y are 42 and 35 respectively, then $${y \over x}$$ is equal to

A. $${7 \over 2}$$
B. $${8 \over 3}$$
C. $${9 \over 4}$$
D. $${7 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

Given ten numbers are 10, 22, 26, 29, 34, x,
42, 67, 70, y.

As the numbers are in increasing order so 

Mediun = $${{34 + x} \over 2}$$ = 35

$$ \Rightarrow $$ x = 36

Also given mean = 42

$$ \Rightarrow $$ $${{10 + 22 + 26 + 29 + 34 + x + 42 + 67 + 70 + y} \over {10}}$$ = 42

$$ \Rightarrow $$ $${{300 + x + y} \over {10}}$$ = 42

$$ \Rightarrow $$ 300 + x + y = 420

$$ \Rightarrow $$ 336 + y = 420

$$ \Rightarrow $$ y = 84

$$ \therefore $$ $${y \over x} = {{84} \over {36}}$$ = $${7 \over 3}$$

</details>

---

### Q117. (JEE MAIN 2019 · easy)

If the standard deviation of the numbers
–1, 0, 1, k is $$\sqrt 5$$ where k > 0, then k is equal to

A. 2$$\sqrt 6 $$
B. $$\sqrt 6 $$
C. $$2\sqrt {{{5} \over 6}} $$
D. $$2\sqrt {{{10} \over 3}} $$

**Answer:** A

<details><summary>Solution</summary>

standard deviation = $$\sqrt 5$$

$$ \therefore $$ Variance = $${\left( {\sqrt 5 } \right)^2}$$ = 5

Also variance = $${{\sum {x_i^2} } \over N} - {\mu ^2}$$

Where $$\mu $$ = Mean = $${{ - 1 + 0 + 1 + k} \over 4}$$ = $${k \over 4}$$

$$ \therefore $$ Variance = $${{{{\left( { - 1} \right)}^2} + 0 + {1^2} + {k^2}} \over 4}$$ - $${{{k^2}} \over {16}}$$

$$ \Rightarrow $$ 5 = $${{2 + {k^2}} \over 4}$$ - $${{{k^2}} \over {16}}$$

$$ \Rightarrow $$ 8 + 3k^{2} = 80

$$ \Rightarrow $$ k^{2} = 24 = 2$$\sqrt 6 $$

</details>

---

### Q118. (JEE MAIN 2019 · easy)

A student scores the following marks in five tests
: 

45, 54, 41, 57, 43. 

His score is not known for the
sixth test. If the mean score is 48 in the six tests,
then the standard deviation of the marks in six tests
is

A. $$100 \over {\sqrt 3}$$
B. $$10 \over {\sqrt 3}$$
C. $$10 \over3$$
D. $$100 \over3$$

**Answer:** B

<details><summary>Solution</summary>

Let the score in the sixth test = x

Given, Mean ($$\overline x $$) = 48

$$ \Rightarrow $$  $${{45 + 54 + 41 + 57 + 43 + x} \over 6}$$ = 48

$$ \Rightarrow $$ x = 48

Standard deviation (SD)

= $$\sqrt {{{\sum\limits_{i = 1}^N {{{\left( {{x_i} - \overline x } \right)}^2}} } \over N}} $$

= $$\sqrt {{\matrix{
  {\left( {45 - 48} \right)^2} + {\left( {54 - 48} \right)^2} \hfill \cr 
   + {\left( {41 - 48} \right)^2} + {\left( {57 - 48} \right)^2} \hfill \cr 
   + {\left( {43 - 48} \right)^2} + {\left( {48 - 48} \right)^2} \hfill \cr}  \over 6}} $$

= $$\sqrt {{{9 + 36 + 49 + 81 + 25} \over 6}} $$

= $$\sqrt {{{200} \over 6}} $$

= $$\sqrt {{{100} \over 3}} $$

= $${{10} \over {\sqrt 3 }}$$

</details>

---

### Q119. (JEE MAIN 2019 · medium)

The mean and variance of seven observations are
8 and 16, respectively. If 5 of the observations are
2, 4, 10, 12, 14, then the product of the remaining
two observations is :

A. 40
B. 48
C. 49
D. 45

**Answer:** B

<details><summary>Solution</summary>

Given mean ($$\mu $$) = 8

variance ($${\sigma ^2}$$) = 16

No of observations (N) = 7

Let the two unknown observation = x and y

We know,

$${\sigma ^2} = {{\sum {x_i^2} } \over N} - {\mu ^2}$$ = 16

$$ \Rightarrow $$ $${{{2^2} + {4^2} + {{10}^2} + {{12}^2} + {{14}^2} + {x^2} + {y^2}} \over 7} - {\left( 8 \right)^2}$$ = 16

$$ \Rightarrow $$ x^{2} + y^{2} = 100 ........(1)

We know,

$$\mu $$ = $${{\sum {{x_i}} } \over N}$$ = 8

$$ \Rightarrow $$ $${{2 + 4 + 10 + 12 + 14 + x + y} \over 7}$$ = 8

$$ \Rightarrow $$ x + y = 14 ...........(2)

As (x + y)^{2} = x^{2} + y^{2} + 2xy

$$ \Rightarrow $$ (14)^{2} = 100 + 2xy

$$ \Rightarrow $$ 196 = 100 + 2xy

$$ \Rightarrow $$ xy = 48

</details>

---

### Q120. (JEE MAIN 2019 · medium)

The mean and the variance of five observations are 4 and 5.20, respectively. If three of the observations are
3, 4 and 4 ; then the absolute value of the difference of the other two observations, is :

A. 1
B. 7
C. 3
D. 5

**Answer:** B

<details><summary>Solution</summary>

mean $$\overline x $$ = 4, $$\sigma $$^{2} = 5.2, n = 5, . x_{1} = 3 x_{2} = 4 = x_{3}

$$\sum {{x_i}}  = 20$$

x_{4} + x_{5} = 9 . . . . . . (i)

$${{\sum {x_i^2} } \over x} - {\left( {\overline x } \right)^2} = \sigma  \Rightarrow \sum {x_i^2}  = 106$$

$$x_4^2 + x_5^2 = 65$$ . . . . . .(ii)

Using (i) and (ii) (x_{4} $$-$$ x_{5})^{2} = 49

$$\left| {{x_4} - {x_5}} \right| = 7$$

</details>

---

### Q121. (JEE MAIN 2019 · easy)

If the sum of the deviations of 50 observations from 30 is 50, then the mean of these observations is :

A. 31
B. 50
C. 51
D. 30

**Answer:** A

<details><summary>Solution</summary>

$$\sum\limits_{i = 1}^{50} {\left( {{x_i} - 30} \right) = 50} $$

$$\sum {{x_i}}  = 50 \times 30 = 50$$

$$\sum {{x_i}}  = 50 + 50 + 30$$

Mean $$ = \overline x  = {{\sum {{x_i}} } \over n} = {{50 \times 30 + 50} \over {50}}$$

$$ = 30 + 1 = 31$$

</details>

---

### Q122. (JEE MAIN 2019 · medium)

The outcome of each of 30 items was observed; 10 items gave an outcome $${1 \over 2}$$ – d each, 10 items gave outcome $${1 \over 2}$$ each and the remaining 10 items gave outcome $${1 \over 2}$$+ d each. If the variance of this outcome data is $${4 \over 3}$$ then |d| equals :

A. $${2 \over 3}$$
B. $${{\sqrt 5 } \over 2}$$
C. $${\sqrt 2 }$$
D. 2

**Answer:** C

<details><summary>Solution</summary>

Variance is independent of region. So we shift the given data by $${1 \over 2}$$.

so,   $${{10{d^2} + 10 \times {0^2} + 10{d^2}} \over {30}} - {\left( 0 \right)^2} = {4 \over 3}$$

$$ \Rightarrow $$  d^{2} $$=$$ 2 $$ \Rightarrow $$ $$\left| d \right| = \sqrt 2 $$

</details>

---

### Q123. (JEE MAIN 2019 · medium)

If mean and standard deviation of 5 observations x_{1}, x_{2}, x_{3}, x_{4}, x_{5} are 10 and 3, respectively, then the variance of 6 observations x_{1}, x_{2}, ….., x_{5} and –50 is equal to

A. 582.5
B. 507.5
C. 586.5
D. 509.5

**Answer:** B

<details><summary>Solution</summary>

$$\overline x  = 10 \Rightarrow \sum\limits_{i = 1}^5 {{x_i} = 50} $$

S.D.  $$ = \sqrt {{{\sum\limits_{i = 1}^5 {x_i^2} } \over 5} - {{\left( {\overline x } \right)}^2}}  = 8$$

$$ \Rightarrow \,\sum\limits_{i = 1}^5 {{{\left( {{x_i}} \right)}^2}}  = 109$$

variance $$ = \,\,{{\sum\limits_{i = 1}^5 {{{\left( {{x_i}} \right)}^2}}  + {{\left( { - 50} \right)}^2}} \over 6} - \left( {\sum\limits_{i = 1}^5 {{{{x_i} - 50} \over 6}} } \right)$$

$$ = \,\,507.5$$

</details>

---

### Q124. (JEE MAIN 2019 · medium)

The mean of five observations is 5 and their variance is 9.20. If three of the given five observations are 1, 3 and 8, then a ratio of other two observations is -

A. 6 : 7
B. 10 : 3
C. 4 : 9
D. 5 : 8

**Answer:** C

<details><summary>Solution</summary>

Let two observations are x_{1}  & x_{2}

mean = $${{\sum {{x_i}} } \over 5} = 5 $$

$$\Rightarrow 1 + 3 + 8 + {x_1} + {x_2} = 25$$

$$ \Rightarrow {x_1} + {x_2} = 13$$      . . . . (1)

variance $$\left( {{\sigma ^2}} \right)$$ = $${{\sum {x_i^2} } \over 5} - 25 = 9.20$$

$$ \Rightarrow $$  $${\sum {x_i^2 = 171} }$$

$$ \Rightarrow $$  $$x_1^2 + x_2^2 = 97$$      . . . . . (2)

$$ \Rightarrow $$(x_{1} + x_{2})^{2} $$-$$ 2x_{1}x_{2} = 97

$$ \Rightarrow $$ 169 - 2x_{1}x_{2} = 97

or   x_{1}x_{2} = 36

$$ \therefore $$  x_{1} : x_{2} = 4 : 9

</details>

---

### Q125. (JEE MAIN 2019 · medium)

A data consists of n observations : x_{1}, x_{2}, . . . . . . ., x_{n}.    

If     $$\sum\limits_{i = 1}^n {{{\left( {{x_i} + 1} \right)}^2}}  = 9n$$    and 

$$\sum\limits_{i = 1}^n {{{\left( {{x_i} - 1} \right)}^2}}  = 5n,$$ 

then the standard deviation of this data is :

A. 2
B. $$\sqrt 5 $$
C. 5
D. $$\sqrt 7 $$

**Answer:** B

<details><summary>Solution</summary>

$$\sum\limits_{i = 1}^n {{{\left( {{x_i} + 1} \right)}^2}}  = 9n $$

$$\Rightarrow \sum\limits_{i = 1}^n {x_i^2}  + 2\sum\limits_{i = 1}^n {{x_i}}  + n = 9n\,\,\,\,\,...\,(1)$$

$$\sum\limits_{i = 1}^n {{{\left( {{x_i} - 1} \right)}^2}}  = 5n $$

$$\Rightarrow \sum\limits_{i = 1}^n {x_i^2}  - 2\sum\limits_{i = 1}^n {{x_i}}  + n = 5n\,\,\,\,\,...\,(2)$$

Performing (1) + (2), we get

$$2\sum\limits_{i = 1}^n {x_i^2}  + 2n = 14n$$

$$\sum\limits_{i = 1}^n {x_i^2} = 6n$$

Performing (1) $$-$$ (2), we get

$$ \Rightarrow 4\sum\limits_{i = 1}^n {{x_i}}  = 4n$$

$$ \Rightarrow $$$$ \Rightarrow \sum\limits_{i = 1}^n {{x_i}}  = n$$

S.D($$\sigma $$)$$ = \sqrt {{{\sum {x_i^2} } \over n} - {{\left( {\overline x } \right)}^2}} $$

$$\sigma $$ $$ = \sqrt {{{6n} \over n} - \left( 1 \right)} $$

$$\sigma $$ $$ = \sqrt 5 $$

</details>

---

### Q126. (JEE MAIN 2019 · medium)

5 students of a class have an average height 150 cm and variance 18 cm^{2}. A new student, whose height is 156 cm, joined them. The variance (in cm^{2}) of the height of these six students is :

A. 16
B. 22
C. 20
D. 18

**Answer:** C

<details><summary>Solution</summary>

Average height of 5 students, 

$$\overline x  = {{{x_1} + {x_2} + {x_3} + {x_4} + {x_5}} \over 5} = 150$$

$$ \Rightarrow \,\,\,\sum\limits_{i = 1}^5 {{x_i}}  = 750$$

We know, 

Variance $$\left( \sigma  \right) = {{\sum {x_i^2} } \over 5} - {\left( {\overline x } \right)^2}$$

given that,

$${{\sum {x_i^2} } \over 5} - {\left( {150} \right)^2} = 18$$

$$ \Rightarrow \,\,\,\sum {x_i^2}  = 112590$$

Height of new student, x_{6} $$=$$ 156 cm

New average height  $$\left( {{{\overline x }_{new}}} \right) = {{750 + 156} \over 6} = 151$$

New variance   $$ = {{\,\sum\limits_{i = 1}^6 {x_i^2} } \over 6} - {\left( {{{\overline x }_{new}}} \right)^2}$$

$$ = {{112590 + {{\left( {156} \right)}^2}} \over 6} - {\left( {151} \right)^2}$$

$$ = 22821 - 22801$$

$$ = 20$$

</details>

---

### Q127. (JEE MAIN 2018 · medium)

The mean and the standard deviation(s.d.) of five observations are9 and 0, respectively. If one of the observations is changed such that the mean of the new set of five observations becomes 10, then their s.d. is :

A. 0
B. 1
C. 2
D. 4

**Answer:** C

<details><summary>Solution</summary>

Here mean = $$\overline x $$ = 9

$$ \Rightarrow $$   $$\overline x $$ =  $${{\sum {{x_i}} } \over n}$$ = 9

$$ \Rightarrow $$  $${\sum {{x_i}} }$$ = 9 $$ \times $$ 5 = 45

Now, standard deviation = 0

$$\therefore\,\,\,$$ all the five terms are same i.e.; 9

Now for changed observation

$${\overline x _{new}}$$ = $${{36 + {x_5}} \over 5} = 10$$

$$ \Rightarrow $$   x_{5} = 14

$$\therefore\,\,\,$$ $$\sigma $$_{new} = $$\sqrt {{{\sum {{{\left( {{x_i} - {{\overline x }_{new}}} \right)}^2}} } \over n}} $$

= $$\sqrt {{{4{{\left( {9 - 10} \right)}^2} + {{\left( {14 - 10} \right)}^2}} \over 5}} $$ = 2

</details>

---

### Q128. (JEE MAIN 2018 · easy)

If $$\sum\limits_{i = 1}^9 {\left( {{x_i} - 5} \right)}  = 9$$ and

$$\sum\limits_{i = 1}^9 {{{\left( {{x_i} - 5} \right)}^2}}  = 45$$, then the standard deviation of the 9 items

$${x_1},{x_2},.......,{x_9}$$ is

A. 3
B. 9
C. 4
D. 2

**Answer:** D

<details><summary>Solution</summary>

IMPORTANT POINT :-

When every number is added or subtracted by a fixed number then the standard Deviation remain unchanged. 

so let $${x_i} - 5 = {y_i}$$

So, new equation is $$\sum\limits_{i = 1}^9 {{y_i}}  = 9$$

and $$\sum\limits_{i = 1}^9 {y_i^2}  = 45$$ 

As, we know. Standard Deviation (S.D)

$$ = \sqrt {{{\sum\limits_{i = 1}^9 {y_i^2} } \over 9} - {{\left( {{{\sum\limits_{i = 1}^9 {yi} } \over 9}} \right)}^2}} $$ 

$$ = \sqrt {{{45} \over 9} - {{\left( {{9 \over 9}} \right)}^2}} $$ 

$$ = \sqrt {5 - 1} $$ 

$$=$$ $$\sqrt 4 $$ 

$$=2$$

</details>

---

### Q129. (JEE MAIN 2018 · easy)

If the mean of the data : 7, 8, 9, 7, 8, 7, $$\lambda $$, 8 is 8,  then the variance of this data is :

A. $${7 \over 8}$$
B. 1
C. $${9 \over 8}$$
D. 2

**Answer:** B

<details><summary>Solution</summary>

$$\overline x $$ = $${{7 + 8 + 9 + 7 + 8 + 7 + \lambda  + 8} \over 8}$$ = 8

$$ \Rightarrow $$$$\,\,\,$$ $${{54 + \lambda } \over 8}$$ = 8  $$ \Rightarrow $$  $$\lambda $$ = 10

Now variance = $$\sigma $$^{2}

= $${{{{\left( {7 - 8} \right)}^2} + {{\left( {8 - 8} \right)}^2} + {{\left( {9 - 8} \right)}^2} + {{\left( {7 - 8} \right)}^2} + {{\left( {8 - 8} \right)}^2} + {{\left( {7 - 8} \right)}^2} + {{\left( {10 - 8} \right)}^2} + {{\left( {8 - 8} \right)}^2}} \over 8}$$

$$ \Rightarrow $$  $$\sigma $$^{2} =  $${{1 + 0 + 1 + 1 + 0 + 1 + 4 + 0} \over 8}$$ = $${8 \over 8}$$ = 1

Hence, the variance is 1.

</details>

---

### Q130. (JEE MAIN 2018 · easy)

The mean of set of 30 observations is 75. If each observation is multiplied by a non-zero number $$\lambda $$ and then each of them is decreased by 25, their mean remains the same. Then $$\lambda $$ is equal to :

A. $${1 \over 3}$$
B. $${2 \over 3}$$
C. $${4 \over 3}$$
D. $${10 \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

As mean is a linear  operation, so if each observation is multiplied by $$\lambda $$ and decreased by 25 then the mean becomes 75$$\lambda $$$$-$$25.

According to the question,

75$$\lambda $$ $$-$$ 25 = 75 $$ \Rightarrow $$ $$\lambda $$ = $${4 \over 3}$$.

</details>

---

### Q131. (JEE MAIN 2017 · medium)

The sum of 100 observations and the sum of their squares are 400 and 2475,
respectively. Later on, three observations, 3, 4 and 5, were found to be incorrect. If
the incorrect observations are omitted, then the variance of the remaining observations
is :

A. 8.25
B. 8.50
C. 8.00
D. 9.00

**Answer:** D

<details><summary>Solution</summary>

We have

$$\sum\limits_{i = 1}^{100} {{x_i} = 400} $$

$$\sum\limits_{i = 1}^{100} {x_i^2 = 2425} $$

The variance of the remaining observations is

$${\sigma ^2} = {{\sum {x_i^2} } \over N} - {\left( {{{\sum {{x_i}} } \over N}} \right)^2}$$

$$ \Rightarrow {{2425} \over {97}} - {\left( {{{388} \over {97}}} \right)^2}$$

$$ \Rightarrow {{2425} \over {97}} - 16$$

$$ \Rightarrow {{2425 - 1552} \over {97}} = {{873} \over {97}} = 9$$

</details>

---

### Q132. (JEE MAIN 2017 · easy)

The mean age of 25 teachers in a school is 40 years.  A teacher retires at the age of 60 years and a new teacher is appointed in his place. If now the mean age of the teachers in this school is 39 years, then the age (in years) of the newly appointed teacher is :

A. 25
B. 30
C. 35
D. 40

**Answer:** C

<details><summary>Solution</summary>

Mean $$\left( {\overline x } \right)$$ = $${{{x_1} + {x_2}..... + {x_n}} \over n}$$ = $${{\sum x } \over n}$$

Here, Mean = 40 of 25 teachers

$$\therefore$$ 40 = $${{\sum x } \over {25}}$$

$$ \Rightarrow $$ $$\sum x $$ = 40 $$ \times $$ 25 = 1000

After retireing of a 60 year old teacher, total age of 24 teachers, 

x_{1} + x_{2} + . . . . . .x_{24} = 1000 $$-$$ 60 = 940

Now a new teacher of age A year is appointed. 

$$\therefore$$ Now total age of this 25 teachers 

x_{1} + x_{2} + x_{3} + . . . . . + x_{25} = 940 + A

$$\therefore$$ Mean age = $${{940 + A} \over {25}}$$

According to question,

$${{940 + A} \over {25}}$$ = 39

$$ \Rightarrow $$ A = 35

</details>

---

### Q133. (JEE MAIN 2016 · easy)

The mean of 5 observations is 5 and their variance is 124. If three of the observations
are 1, 2 and 6 ; then the mean deviation from the mean of the data is :

A. 2.4
B. 2.8
C. 2.5
D. 2.6

**Answer:** B

<details><summary>Solution</summary>

Let 5 observations are x_{1}, x_{2}, x_{3}, x_{4}, x_{5}

given,   x_{1} = 1,  x_{2} = 2,  x_{3} = 6

Mean = 5

$$ \therefore $$   Mean$$\left( {\overline x } \right)$$ = $${{{x_1} + {x_2} + {x_3} + {x_4} + {x_5}} \over 5}$$ = 5

$$ \Rightarrow $$   1 + 2 + 6 + x_{4} + x_{5} = 25

$$ \therefore $$   x_{4} + x_{5} = 16

$$ \Rightarrow $$   (x_{4} $$-$$ 5) + (x_{5} $$-$$ 5) + 10 = 16

$$ \Rightarrow $$   (x_{4} $$-$$ 5) + (x_{5} $$-$$ 5) = 6

$$ \therefore $$   Mean deviation about mean,

=   $${{\sum {\left| {{x_i} - \overline x } \right|} } \over n}$$

=    $${{\left| {1 - 5} \right| + \left| {2 - 5} \right| + \left| {6 - 5} \right| + \left| {{x_4} - 5} \right| + \left| {{x_5} - 5} \right|} \over 5}$$

=   $${{4 + 3 + 1 + 6} \over 5}$$

=    $${{14} \over 5}$$

=   2.8

</details>

---

### Q134. (JEE MAIN 2016 · medium)

If the mean deviation of the numbers 1, 1 + d, ..., 1 +100d from their mean is 255, then a value of d is :

A. 10.1
B. 20.2
C. 10
D. 5.05

**Answer:** A

<details><summary>Solution</summary>

Given numbers are, 

1, 1 + d, 1 + 2d . . . . . 1 + 100d

$$ \therefore $$   Total 101 number are present.

$$ \therefore $$   n = 101

$$ \therefore $$   mean $$\left( {\overline x } \right)$$ = $${{1 + \left( {1 + d} \right) + ......\left( {1 + 100d} \right)} \over {101}}$$

=   $${1 \over {101}} \times {{101} \over 2}$$ [1 + (1 + 100d)]

=   1 + 50d

$$ \therefore $$   Mean deviation from mean

=  $${1 \over {101}}$$ $$\left[ {\left| {1 - \left( {1 + 50d} \right)} \right| + \left| {\left( {1 + d} \right) - \left( {1 + 50d} \right)} \right|} \right.$$

          $$\left. { + ...... + \left| {\left( {1 + 100d} \right) - \left( {1 + 50d} \right)} \right|} \right]$$

=   $${{2\left| d \right|} \over {101}}$$ ( 1 + 2 + 3 + . . . . . + 50)

=   $${{2\left| d \right|} \over {101}} \times {{50 \times 51} \over 2}$$

=   $${{2550} \over {101}}\left| d \right|$$

From question,

$${{2550} \over {101}}\left| d \right|$$ = 255

$$ \Rightarrow $$   $$\left| d \right|$$ = 10.1

</details>

---

### Q135. (JEE MAIN 2016 · medium)

If the standard deviation of the numbers 2, 3, a and 11 is 3.5, then which of the following is true?

A. 3$$a$$^{2} - 26$$a$$ + 55 = 0
B. 3$$a$$^{2} - 32$$a$$ + 84 = 0
C. 3$$a$$^{2} - 34$$a$$ + 91 = 0
D. 3$$a$$^{2} - 23$$a$$ + 44 = 0

**Answer:** B

<details><summary>Solution</summary>

The formula for standard deviation (S.D)

$$ = \sqrt {{{\sum {x_i^2} } \over n} - {{\left( {{{\sum {{x_i}} } \over n}} \right)}^2}} $$ 

Where $$\sum {x_i^2 = } $$ Sum of square of the numbers 

$$ = {2^2} + {3^2} + {a^2} + {11^2}$$ 

$$ = 4 + 9 + {a^2} + 121$$

$$ = 134 + {a^2}$$ 

$$\sum {{x_i}}  = $$ Sum of numbers 

$$ = 2 + 3 + a + 11$$ 

$$ = 16 + a$$ 

$$\therefore\,\,\,$$ $$SD = \sqrt {{{134 + a{}^2} \over 4} - {{\left( {{{16 + a} \over 4}} \right)}^2}} $$ 

$$ \Rightarrow \sqrt {{{134 + {a^2}} \over 4} - {{\left( {{{16 + a} \over 4}} \right)}^2}}  = 3.5 = {7 \over 2}$$ (given)

$$ \Rightarrow {{134 + {a^2}} \over 4} - {\left( {{{16 + a} \over 4}} \right)^2} = {{49} \over 4}$$ 

$$ \Rightarrow 4\left( {134 + {a^2}} \right) - \left( {256 + 32a + {a^2}} \right) = 4 \times 49$$ 

$$ \Rightarrow 3{a^2} - 32a + 84 = 0$$

</details>

---

### Q136. (JEE MAIN 2015 · easy)

The mean of the data set comprising of 16 observations is 16. If one of the observation valued 16 is deleted
and three new observations valued 3, 4 and 5 are added to the data, then the mean of the resultant data, is :

A. 15.8
B. 14.0
C. 16.8
D. 16.0

**Answer:** B

<details><summary>Solution</summary>

Initially we have $$16$$ observations and among them one is $$16.$$ 

So, we have $$15$$ unknowns. Let those are $${a_1},a{}_2,{a_3}.....{a_{15}}$$ 

$$\therefore\,\,\,$$ Mean of $$16$$ datal set 

$$ = {{{a_1} + {a_2} + .....{a_{15}} + 16} \over {16}}$$

According to the question, 

$${{{a_1} + {a_2} + .....{a_{15}} + 16} \over {16}} = 16$$ 

$$ \Rightarrow {a_1} + {a_2} + ...... + {a_{15}} = 256 - 16 = 240$$ 

Now we deleted  $$16$$ and replaced by there new numbers $$3,4,$$ and $$5.$$ 

So, new mean 

$$ = {{{a_1} + {a_2} + .......{a_{15}} + \left( {3 + 4 + 5} \right)} \over {18}}$$ 

$$ = {{240 + \left( {3 + 4 + 5} \right)} \over {18}}$$ 

$$ = {{240 + 12} \over {18}}$$ 

$$=14$$

</details>

---

### Q137. (JEE MAIN 2014 · easy)

The variance of first 50 even natural numbers is

A. 833
B. 437
C. $${{437} \over 4}$$
D. $${{833} \over 4}$$

**Answer:** A

<details><summary>Solution</summary>

Here is total $$50$$ numbers, so $$N=50$$

Variance $$ = $$ $${{\sum {{x^2}} } \over {50}} - {\left( {{{\sum x } \over {50}}} \right)^2}$$ 

Here $$\sum {{x^2}}  = $$ sum of square of first $$50$$ even natural number. 

$$ = {2^2} + {4^2} + ..... + {100^2}$$ 

$$ = {2^2}\left[ {{1^2} + {2^2} + ....... + {{50}^2}} \right]$$

$$ = 4\left[ {{{50 \times 51 \times 101} \over 6}} \right]$$ 

So, $${{\sum {{x^2}} } \over {50}} = {{4 \times 51 \times 101} \over 6} = 3434$$ 

$$\sum {x = } $$ sum of first $$50$$ even natural numbers 

$$ = 2 + 4 + ...... + 100$$ 

$$ = 2\left[ {1 + 2 + .... + 50} \right]$$ 

$$ = 2\left[ {{{50 \times 51} \over 2}} \right]$$ 

$$ = 50 \times 51$$ 

$$\therefore\,\,\,$$ $${\left( {{{\sum x } \over {50}}} \right)^2} = {\left( {{{50 \times 51} \over {50}}} \right)^2} = 2601$$ 

$$\therefore\,\,\,$$ Variance $$ = 3434 - 2601$$ $$=833$$

</details>

---

### Q138. (JEE MAIN 2013 · easy)

All the students of a class performed poorly in Mathematics. The teacher decided to give grace marks of 10
to each of the students. Which of the following statistical measures will not change even after the grace
marks were given?

A. median
B. mode
C. variance
D. mean

**Answer:** C

<details><summary>Solution</summary>

As we know variance does not change with the change of origin. So, here even after adding grace marks $$10$$, the variance will be same. 

Let's see with an example, 

Assume initial variance $$ = {{\sum {{{\left( {{x_i} - \overline x } \right)}^2}} } \over N}$$ 

After adding grace marks $$10$$ with each student,

the final variance $$ = {{{\sum {\left[ {\left( {{x_i} + 10} \right) - \left( {\overline x  + 10} \right)} \right]} } \over N}^2}$$ 

$$ = {{\sum {{{\left( {{x_i} - \overline x } \right)}^2}} } \over N}$$ 

$$ = $$ Initial variance.

</details>

---

### Q139. (JEE MAIN 2012 · easy)

Let x_{1}, x_{2},........., x_{n} be n observations, and let $$\overline x $$ be their arithematic mean and $${\sigma ^2}$$ be their variance.

**Statement 1 :** Variance of 2x_{1}, 2x_{2},......., 2x_{n} is 4$${\sigma ^2}$$.

**Statement 2 :** : Arithmetic mean of 2x_{1}, 2x_{2},......, 2x_{n} is 4$$\overline x $$.

A. Statement 1 is false, statement 2 is true
B. Statement 1 is true, statement 2 is true; statement 2 is a correct explanation for statement 1
C. Statement 1 is true, statement 2 is true; statement 2 is not a correct explanation for statement 1
D. Statement 1 is true, statement 2 is false

**Answer:** D

<details><summary>Solution</summary>

Given that, 

for $${x_1},{x_2},....{x_n},$$ $$A.M = \overline x $$  

and variance $$ = {\sigma ^2}$$ 

Now A.M of 

$$2{x_1},2x{}_2.....2{x_n} = {{2\left( {{x_1} + {x_2} + ....{x_n}} \right)} \over n} = 2\overline x $$ 

But given $$A.M = 4\overline x $$

$$\therefore\,\,\,$$ Statement $${\rm I}{\rm I}$$ is false.

Variance of $$2{x_1},2{x_2}......2{x_n}$$ 

$$=$$ Variance of $$\left\{ {2{x_i}} \right\}$$ 

$$ = {2^2}$$ Variance of $$\left\{ {{x_i}} \right\} = 4{\sigma ^2}$$ 

So, statement $${\rm I}$$ is correct.

</details>

---

### Q140. (JEE MAIN 2011 · medium)

If the mean deviation about the median of the numbers a, 2a,........., 50a is 50, then |a| equals

A. 4
B. 5
C. 2
D. 3

**Answer:** A

<details><summary>Solution</summary>

**NOTE :** 

If total no of terms are even then median 

$$ = {1 \over 2}$$ [ $${n \over 2}$$th term $$ + \left( {{n \over 2} + 1} \right)$$ th term]

Here total terms $$ = 50,$$ which is even

$$\therefore$$ $$\,\,\,$$ Median $$ = {1 \over 2}$$ [ $${{50} \over 2}$$ th term $$ + \left( {{{50} \over 2} + 1} \right)$$ th term]

$$ = {1 \over 2}$$ [ $$25$$ th term $$+$$ $$26$$ th term ]

$$ = {1 \over 2}$$ [ $$25a$$ $$+$$ $$26a$$ ]

$$=25.5a$$ 

Mean deviation (M.D.) about the median 

$$ = {{\sum\limits_{i = 1}^{50} {\left| {{x_i} - Median} \right|} } \over N} = 50$$ (given)

$$\therefore$$ $${1 \over {50}}\left[ {2 \times \left| a \right| \times \left( {0.5 + 1.5 + 2.5 + ....24.5} \right)} \right] = 50$$ 

$$ \Rightarrow 2\left| a \right| \times {{25} \over 2} \times 25 = 2500$$ 

$$ \Rightarrow \left| a \right| = {{2500} \over {25 \times 25}} = 4$$

</details>

---

### Q141. (JEE MAIN 2010 · medium)

For two data sets, each of size 5, the variances are given to be 4 and 5 and the corresponding
means are given to be 2 and 4, respectively. The variance of the combined data set is

A. $${5 \over 2}$$
B. $${11 \over 2}$$
C. 6
D. $${13 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

Given that,

$${\sigma _1}^2 = 4$$ 

and $${\sigma _2}^2 = 5$$

And also given, 

$$\overline x  = 2\,\,$$ and $$\overline y  = 4\,\,$$

So, $$\,\,\,$$ $${{\sum {{x_i}} } \over 5} = 2$$ 

$$ \Rightarrow \sum {{x_i}}  = 10$$ v

and $${{\sum {{y_i}} } \over 5} = 4$$ 

$$ \Rightarrow \,\,\,\sum {{y_i}}  = 20$$ 

$$\therefore\,\,\,$$  $${\sigma _1}^2 = {{\sum {x_i^2} } \over 5} - {\left( {\overline x } \right)^2}$$

$$ \Rightarrow \,\,\,4 = {{\sum {x_i^2} } \over 5} - 4$$ 

$$ \Rightarrow \,\,\,\sum {x_i^2}  = 40$$ 

and $${\sigma _2}^2 = {{\sum {y_i^2} } \over 5} - {\left( {\overline y } \right)^2}$$

$$ \Rightarrow \,\,\,\,5 = {{\sum {y_i^2} } \over 5} - 16$$ 

$$ \Rightarrow \,\,\,\sum {y_i^2}  = 105$$ 

Variance of combined data set 

$${\sigma ^2} = {1 \over {10}}\left( {\sum {x_i^2 + \sum {y_i^2} } } \right) - {\left( {{{\overline x  + \overline y } \over 2}} \right)^2}$$ 

$$ = {1 \over {10}}\left( {40 + 105} \right) - 9$$ 

$$ = {{145 - 90} \over {10}}$$ 

$$ = {{55} \over {10}}$$ 

$$ = {{11} \over {2}}$$

</details>

---

### Q142. (JEE MAIN 2009 · medium)

If the mean deviation of number 1, 1 + d, 1 + 2d,........, 1 + 100d from their mean is 255, then the d is
equal to

A. 20.0
B. 10.1
C. 20.2
D. 10.0

**Answer:** B

<details><summary>Solution</summary>

Mean $$\,\,\,\,\left( {\overline x } \right) = {{Sum\,\,of\,\,numbers} \over n}$$ 

$$ = {{{n \over 2}\left( {a + l} \right)} \over n}$$

$$ = {1 \over 2}\left( {1 + l + 100d} \right)$$

$$ = 1 + 50\,d.$$ 

Mean deviation (M.D) $$ = {1 \over n}\sum\limits_{i = 1}^{101} {\left| {{x_i} - \overline x } \right|} $$

$$ = {1 \over {101}}$$[ 50d + 49d + 48d + .......d + 0 + ..... + 50d] 

$$ = {1 \over {101}}.2d\left( {1 + 2 + .... + 50} \right)$$

$$ = {1 \over {101}}.2d.{{50 \times 51} \over 2}$$

$$ = {{50 \times 51\,d} \over {101}}$$ 

Given that M.D = 255

$$\therefore\,\,\,$$ $${{50 \times 51\,d} \over {101}} = 255$$

$$ \Rightarrow \,\,\,d = {{101 \times 255} \over {51 \times 50}}$$ 

$$ = 10.1$$

</details>

---

### Q143. (JEE MAIN 2009 · medium)

**Statement - 1 :** The variance of first n even natural numbers is $${{{n^2} - 1} \over 4}$$

**Statement - 2 :** The sum of first n natural numbers is $${{n\left( {n + 1} \right)} \over 2}$$ and the sum of squares of first n natural numbers is $${{n\left( {n + 1} \right)\left( {2n + 1} \right)} \over 6}$$

A. Statement-1 is true, Statement-2 is true; Statement-2 is a correct explanation for Statement-1
B. Statement-1 is true, Statement-2 is true; Statement-2 is not a correct explanation for Statement-1
C. Statement-1 is true, Statement-2 is false
D. Statement-1 is false, Statement-2 is true

**Answer:** D

<details><summary>Solution</summary>

Let first n even natural numbers = 2,4, 6, 8 ...... 2n

$$\therefore$$ Sum of those num = 2 + 4 + 6 + ..... 2n

= 2 (1 + 2 + ..... n)

= $$2.{{n\left( {n + 1} \right)} \over 2}$$ 

= n (n + 1)

$$\therefore\,\,\,$$ Mean $$\left( {\overline x } \right) = {{n\left( {n + 1} \right)} \over n}$$ $$ = n + 1$$ 

$$\therefore\,\,\,$$ Variance $$ = {1 \over n}\sum {x_i^2}  - {\left( {\overline x } \right)^2}$$ 

$$ = {1 \over n}\left[ {{2^2} + {4^2} + ...... + {{\left( {2n} \right)}^2}} \right] - {\left( {n + 1} \right)^2}$$ 

$$ = {1 \over n}{2^2}\left[ {{1^2} + {2^2} + .......n{}^2} \right] - \left( {n + 1} \right){}^2$$ 

$$ = {4 \over n}\left[ {{{n\left( {n + 1} \right)\left( {2n + 1} \right)} \over 6}} \right] - {\left( {n + 1} \right)^2}$$ 

$$ = {{\left( {n + 1} \right)\left[ {2\left( {2n + 1} \right) - 3\left( {n + 1} \right)} \right]} \over 3}$$

$$ = {{\left( {n + 1} \right)\left( {n - 1} \right)} \over 3}$$ 

$$ = {{{n^2} - 1} \over 3}$$ 

$$\therefore$$ Statement 1 is false. 

Statement 2 is true as those are standard formula.

</details>

---

### Q144. (JEE MAIN 2008 · easy)

The mean of the numbers a, b, 8, 5, 10 is 6 and the variance is 6.80. Then which one of the following
gives possible values of a and b?

A. a = 0, b = 7
B. a = 5, b = 2
C. a = 1, b = 6
D. a = 3, b = 4

**Answer:** D

<details><summary>Solution</summary>

Given that, 

Mean of a, b, 8, 5, 10 = 6

$$\therefore\,\,\,$$ $${{a + b + 8 + 5 + 10} \over 5} = 6$$ 

$$ \Rightarrow \,\,\,$$ a + b + 23 = 30

$$ \Rightarrow \,\,\,$$ a + b = 7 ....... (1)

Variance $$ = {{\sum {{{\left( {{x_i} - A} \right)}^2}} } \over n} = 6.8$$ 

$$ \Rightarrow \,\,\,{{{{\left( {6 - a} \right)}^2} + {{\left( {6 - b} \right)}^2} + {{\left( {6 - 8} \right)}^2} + {{\left( {6 - 5} \right)}^2} + {{\left( {6 - 10} \right)}^2}} \over 5} = 6.5$$ 

$$ \Rightarrow \,\,\,{\left( {6 - a} \right)^2} + {\left( {6 - b} \right)^2} + 4 + 1 + 16 = 34$$ 

$$ \Rightarrow {\left( {6 - a} \right)^2} + {\left( {6 - b} \right)^2} = 13$$

$$ \Rightarrow \,\,\,{a^2} + {b^2} = 25$$ 

By using (1) we get, 

$${a^2} + \left( {7 - a} \right){}^2 = 25$$ 

$$ \Rightarrow \,\,\,a{}^2 - 7a + 12 = 0$$ 

$$\therefore\,\,\,$$  a = 3, 4 

then b = 4, 3.

</details>

---

### Q145. (JEE MAIN 2007 · easy)

The average marks of boys in a class is 52 and that of girls is 42. The average marks of boys
and girls combined is 50. The percentage of boys in the class is

A. 80
B. 60
C. 40
D. 20

**Answer:** A

<details><summary>Solution</summary>

Let x and y are number of boys and girls in a class respectively. 

$$\therefore$$ 52x + 42y = 50 (x + y)

$$ \Rightarrow$$ 52x + 42y = 50x + 50y

$$ \Rightarrow$$ 2x = 8y

$$ \Rightarrow$$ x = 4y

$$\therefore$$ Total no. of students = x + y = 4y + y = 5y

$$\therefore$$ Percentage of boys = $${{4y} \over {5y}} \times 100\,\% $$ = 80%

</details>

---

### Q146. (JEE MAIN 2006 · easy)

Suppose a population A has 100 observations 101, 102,........, 200, and another
population B has 100 observations 151, 152,......., 250. If V_{A} and V_{B} represent the
variances of the two populations, respectively, then $${{{V_A}} \over {{V_B}}}$$ is

A. 1
B. $${9 \over 4}$$
C. $${4 \over 9}$$
D. $${2 \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

Series A = 101, 102 ............ 200

Series B = 151, 152 ............ 250

Here series B can be obtained if we change the origin of A by 50 units. 

And we know the variance does not change by changing the origin. 

So,  $$\,\,\,\,$$ $${V_A} = {V_B}$$ 

$$ \Rightarrow \,\,\,\,\,{{{V_A}} \over {{V_B}}} = 1$$

</details>

---

### Q147. (JEE MAIN 2005 · easy)

If in a frequency distribution, the mean and median are 21 and 22 respectively, then
its mode is approximately :

A. 20.5
B. 22.0
C. 24.0
D. 25.5

**Answer:** C

<details><summary>Solution</summary>

Given that, 

Mean = 21  and median = 22

We know, 

Mode + 2 Mean = 3 Median

$$\therefore$$  Mode = 3 $$ \times $$ 22 $$-$$ 2 $$ \times $$ 21

= 66 $$-$$ 42

= 24

</details>

---

### Q148. (JEE MAIN 2005 · medium)

Let x_{1}, x_{2},...........,x_{n} be n observations such that

$$\sum {x_i^2}  = 400$$ and $$\sum {{x_i}}  = 80$$. Then a
possible value of n among the following is

A. 18
B. 15
C. 12
D. 9

**Answer:** A

<details><summary>Solution</summary>

As we know,

$${\sigma ^2} \ge 0$$ 

$$\therefore\,\,\,$$ $${{\sum {x_i^2} } \over n} - {\left( {{{\sum {{x_i}} } \over n}} \right)^2} \ge 0$$ 

$$ \Rightarrow \,\,\,{{400} \over n} - {{6400} \over {{n^2}}} \ge 0$$ 

$$ \Rightarrow \,\,\,n \ge 16$$ 

$$\therefore\,\,\,$$ Possible value of n according to the option is = 18

</details>

---

### Q149. (JEE MAIN 2004 · easy)

Consider the following statements:
 
(a) Mode can be computed from histogram
 
(b) Median is not independent of change of scale
 
(c) Variance is independent of change of origin and scale.

 Which of these is/are correct?

A. only (a)
B. only (b)
C. only (a) and (b)
D. (a), (b) and (c)

**Answer:** C

<details><summary>Solution</summary>

The statements are analyzed as follows :

(a) Mode can be computed from histogram : This is correct. The mode is the value that appears most frequently in a data set. A histogram provides a graphical representation of the frequency of each data value. The data value corresponding to the highest bar in a histogram is the mode.

(b) Median is not independent of change of scale : This is correct. The median is the middle value in a data set when the values are arranged in ascending or descending order. When you change the scale (e.g., by multiplying all data points by a constant), the median changes as well.

(c) Variance is independent of change of origin and scale : This is not correct. Variance, which measures the dispersion of a set of data points, is affected by changes in scale (it is not independent of scale). If you multiply all the values in a dataset by a constant, the variance gets multiplied by the square of that constant. However, it is true that variance is independent of the change of origin (it remains the same if you add or subtract a constant from all data points in the set).

Therefore, the correct answer is **Option C :** only (a) and (b) are correct.

</details>

---

### Q150. (JEE MAIN 2004 · easy)

In a series of 2n observations, half of them equal $$a$$ and remaining half equal $$–a$$. If the
standard deviation of the observations is 2, then $$|a|$$ equals

A. 2
B. $$\sqrt 2 $$
C. $${1 \over n}$$
D. $${{\sqrt 2 } \over n}$$

**Answer:** A

<details><summary>Solution</summary>

Mean $$\left( A \right) = {{a - a} \over {2n}} = 0$$

Given standard deviation (S.D) = 2

$$\therefore\,\,\,$$ $$\sqrt {{{\sum {{{\left( {x - A} \right)}^2}} } \over {2n}}}  = 2$$ 

$$ \Rightarrow \,\,\,\sqrt {{{{{\left( {a - 0} \right)}^2} + {{\left( {a - 0} \right)}^2} + ..... + {{\left( {0 - a} \right)}^2}} \over {2n}}}  = 2$$ 

$$ \Rightarrow \,\,\,\sqrt {{{{a^2} + {a^2}........2n\,times} \over {2n}}}  = 2$$ 

$$ \Rightarrow \,\,\,\sqrt {{{2n\,.\,{a^2}} \over {2n}}}  = 2$$ 

$$ \Rightarrow \,\,\,\sqrt {{a^2}}  = 2$$ 

$$ \Rightarrow \,\,\,\left| a \right| = 2$$

</details>

---

### Q151. (JEE MAIN 2003 · easy)

In an experiment with 15 observations on $$x$$, then following results were available:

$$\sum {{x^2}}  = 2830$$, $$\sum x  = 170$$

One observation that was 20 was found to be wrong and was replaced by the correct value
30. Then the corrected variance is :

A. 188.66
B. 177.33
C. 8.33
D. 78.00

**Answer:** D

<details><summary>Solution</summary>

Given that, 

N = 15,  $$\sum {x{}^2}  = 2830,\,\sum x  = 170$$ 

As, 20 was replaced by 30 then,

$$\sum x  = 170 - 20 + 30 = 180$$

and $$\sum {{x^2}}  = 2830 - 400 + 900 = 3330$$

So, the corrected variance 

$$ = {{\sum {{x^2}} } \over N} - {\left( {{{\sum x } \over N}} \right)^2}$$

$$ = {{3330} \over {15}} - {\left( {{{180} \over {15}}} \right)^2}$$

$$ = 222 - {12^2}$$

$$ = 222 - 144$$

$$ = 78$$

</details>

---

### Q152. (JEE MAIN 2003 · easy)

The median of a set of 9 distinct observations is 20.5. If each of the largest 4 observations of
the set is increased by 2, then the median of the new set :

A. is increased by 2
B. is decreased by 2
C. is two times the original median
D. remains the same as that of the original set

**Answer:** D

<details><summary>Solution</summary>

Here total no of observation is 9 which is a odd number. As we know for odd number 9 the median will be the 5^{th} term.

Now question says, you increase largest 4 number by 2 which does not affect the 5^{th} term so the new median will be the same.

</details>

---

### Q153. (JEE MAIN 2002 · easy)

In a class of 100 students there are 70 boys whose average marks in a subject are 75. If the average marks of the complete class is 72, then what is the average marks of the girls?

A. 73
B. 65
C. 68
D. 74

**Answer:** B

<details><summary>Solution</summary>

Given that, total students = 100

and number of boys = 70

$$\therefore$$ No. of  girls = 100 - 70 = 30

Average of 100 students = 72 

$$\therefore$$ Total marks of 100 students = 100 $$ \times $$ 72 = 7200 

Average of 70 boys = 75 

$$\therefore$$ Total marks of 70 boys = 70 $$ \times $$ 75 = 5250

$$\therefore$$ Total marks of 30 girls = 7200 $$ - $$ 5250 = 1950

$$\therefore$$ Average marks of 30 girls = $${{1950} \over {30}}$$ = 65

</details>

---

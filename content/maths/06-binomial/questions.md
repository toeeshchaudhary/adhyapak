# Binomial Theorem — Previous-Year Questions

_252 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · hard)

If $26\left(\frac{2^3}{3}\left({ }^{12} \mathrm{C}_2\right)+\frac{2^5}{5}\left({ }^{12} \mathrm{C}_4\right)+\frac{2^7}{7}\left({ }^{12} \mathrm{C}_6\right)+\cdots+\frac{2^{13}}{13}\left({ }^{12} \mathrm{C}_{12}\right)\right)=3^{13}-\alpha$, then $\alpha$ is equal to :

A. 45
B. 48
C. 51
D. 54

**Answer:** C

<details><summary>Solution</summary>

$\boldsymbol{S}_{\boldsymbol{r}}=26\left[\left(\frac{2^3}{3}\right) \cdot\left({ }^{12} \boldsymbol{C}_2\right)+\left(\frac{2^5}{5}\right) \cdot\left({ }^{12} \boldsymbol{C}_4\right)+\left(\frac{2^7}{7}\right) \cdot\left({ }^{12} \boldsymbol{C}_6\right)+\left(\frac{2^9}{9}\right) \cdot\left({ }^{12} \boldsymbol{C}_8\right)+\ldots .+\left(\frac{2^{13}}{13}\right) \cdot\left({ }^{12} \boldsymbol{C}_{12}\right)\right]$

$=26\left[\sum\limits_{r=1}^6\left(\frac{2^{2 r+1}}{2 r+1}\right) \cdot\left({ }^{12} \boldsymbol{C}_{2 r}\right)\right]$.

$\boldsymbol{S}_{\boldsymbol{r}}=\frac{26}{13}\left[\sum\limits_{r=1}^6\left(2^{2 r+1}\right) \cdot\left({ }^{13} \boldsymbol{C}_{2 r+1}\right)\right]$

$=2\left[\sum\limits_{r=0}^6\left(2^{2 r+1}\right) \cdot\left({ }^{13} \boldsymbol{C}_{2 r+1}\right)-\left({ }^{13} \boldsymbol{C}_1\right) \cdot 2^1\right]$

$=2\left[\sum\limits_{r=0}^6\left(2^{2 r+1}\right) \cdot\left({ }^{13} C_{2 r+1}\right)\right]-52$

$\begin{aligned} \boldsymbol{S}_{\boldsymbol{r}} & =2\left[\left({ }^{13} \boldsymbol{C}_1\right) \cdot 2^1+\left({ }^{13} \boldsymbol{C}_3\right) \cdot 2^3+\left({ }^{13} \boldsymbol{C}_5\right) \cdot 2^5+\left({ }^{13} \boldsymbol{C}_7\right) \cdot 2^7+\ldots . .+\left({ }^{13} \boldsymbol{C}_{13}\right) \cdot 2^{13}\right]-52 \\ & =(1+2)^{13}-(1-2)^{13}-52 \\ & =3^{13}+1-52 \\ & =3^{13}-51.....(i)\end{aligned}$

$$ \boldsymbol{S}_r=26\left[\left(\frac{2^3}{3}\right) \cdot\left({ }^{12} \boldsymbol{C}_2\right)+\left(\frac{2^5}{5}\right) \cdot\left({ }^{12} \boldsymbol{C}_4\right)+\left(\frac{2^7}{7}\right) \cdot\left({ }^{12} \boldsymbol{C}_6\right)+\left(\frac{2^9}{9}\right) \cdot\left({ }^{12} \boldsymbol{C}_8\right)+\ldots .+\left(\frac{2^{13}}{13}\right) \cdot\left({ }^{12} \boldsymbol{C}_{12}\right)\right]=3^{13}-\boldsymbol{\alpha} \ldots . (ii)$$

From the equivalence relationship between equation $(\boldsymbol{i})$ and $(\boldsymbol{i i})$ we conclude $\alpha=51$

</details>

---

### Q2. (JEE MAIN 2026 · medium)

If the coefficients of the middle terms in the binomial expansions of $(1+\alpha x)^{26}$ and $(1-\alpha x)^{28}, \alpha \neq 0$, are equal, then the value of $\alpha$ is:

A. 1
B. $\frac{14}{13}$
C. $\frac{27}{7}$
D. $$ \frac{7}{27} $$

**Answer:** D

<details><summary>Solution</summary>

For a binomial expansion $(a+b)^n$:

- if $n$ is even, there is only one middle term,

- and the middle term is the $\left(\dfrac{n}{2}+1\right)$th term.

We are given:

$$ (1+\alpha x)^{26} \quad \text{and} \quad (1-\alpha x)^{28} $$

and the coefficients of their middle terms are equal.

1. Middle term of $(1+\alpha x)^{26}$

Since $26$ is even, the middle term is the $\left(\dfrac{26}{2}+1\right)=14$th term.

The general term in $(1+\alpha x)^{26}$ is

$$ T_{r+1}=\binom{26}{r}(1)^{26-r}(\alpha x)^r $$

So the $14$th term corresponds to $r=13$:

$$ T_{14}=\binom{26}{13}(\alpha x)^{13} $$

Hence, the coefficient of the middle term is

$$ \binom{26}{13}\alpha^{13} $$

2. Middle term of $(1-\alpha x)^{28}$

Since $28$ is even, the middle term is the $\left(\dfrac{28}{2}+1\right)=15$th term.

The general term is

$$ T_{r+1}=\binom{28}{r}(1)^{28-r}(-\alpha x)^r $$

So the $15$th term corresponds to $r=14$:

$$ T_{15}=\binom{28}{14}(-\alpha x)^{14} $$

Since $14$ is even,

$$ (-\alpha x)^{14}=\alpha^{14}x^{14} $$

Thus, the coefficient of the middle term is

$$ \binom{28}{14}\alpha^{14} $$

3. Equate the coefficients

Given that these coefficients are equal:

$$ \binom{26}{13}\alpha^{13}=\binom{28}{14}\alpha^{14} $$

Since $\alpha\neq 0$, divide both sides by $\alpha^{13}$:

$$ \binom{26}{13}=\binom{28}{14}\alpha $$

So,

$$ \alpha=\frac{\binom{26}{13}}{\binom{28}{14}} $$

4. Simplify

$$ \alpha=\frac{\dfrac{26!}{13!13!}}{\dfrac{28!}{14!14!}} $$

$$ \alpha=\frac{26!}{13!13!}\cdot \frac{14!14!}{28!} $$

Now use

$$ 14!=14\cdot 13! $$

So,

$$ 14!14!=(14\cdot 13!)(14\cdot 13!)=14^2(13!)^2 $$

Thus,

$$ \alpha=\frac{26!\cdot 14^2(13!)^2}{(13!)^2\cdot 28!} =\frac{26!\cdot 14^2}{28!} $$

Also,

$$ 28!=28\cdot 27\cdot 26! $$

Therefore,

$$ \alpha=\frac{14^2}{28\cdot 27} =\frac{14}{2\cdot 27} =\frac{7}{27} $$

$$ \boxed{\alpha=\frac{7}{27}} $$

So, the correct option is **D**.

</details>

---

### Q3. (JEE MAIN 2026 · easy)

The coefficient of $x^2$ in the expansion of $\left(2 x^2+\frac{1}{x}\right)^{10}, x \neq 0$, is :

A. 3240
B. 3360
C. 3480
D. 3600

**Answer:** B

<details><summary>Solution</summary>

Using the binomial theorem,

$$ \left(2x^2+\frac{1}{x}\right)^{10} = \sum_{r=0}^{10} \binom{10}{r} (2x^2)^{10-r}\left(\frac{1}{x}\right)^r $$

Now simplify the general term:

$$ T_{r+1}=\binom{10}{r} 2^{10-r} x^{2(10-r)} x^{-r} $$

$$ T_{r+1}=\binom{10}{r} 2^{10-r} x^{20-2r-r} =\binom{10}{r} 2^{10-r} x^{20-3r} $$

We need the coefficient of $x^2$, so set the power of $x$ equal to $2$:

$$ 20-3r=2 $$

$$ 3r=18 $$

$$ r=6 $$

Now substitute $r=6$:

$$ \text{Required coefficient}=\binom{10}{6}2^{10-6} $$

$$ =\binom{10}{6}2^4 $$

$$ =210 \times 16 $$

$$ =3360 $$

So, the coefficient of $x^2$ is

$$ \boxed{3360} $$

Hence, the correct option is **B**.

</details>

---

### Q4. (JEE MAIN 2026 · easy)

In the expansion of $\left(9 x-\frac{1}{3 \sqrt{x}}\right)^{18}, x>0$, if the term independent of $x$ is (221)k, then k is equal to:

A. 84
B. 78
C. 168
D. 198

**Answer:** A

<details><summary>Solution</summary>

For the expansion of

$$ \left(9x-\frac{1}{3\sqrt{x}}\right)^{18}, $$

we use the general term in the binomial expansion:

$$ T_{r+1}=\binom{18}{r}(9x)^{18-r}\left(-\frac{1}{3\sqrt{x}}\right)^r $$

Now simplify the power of $x$ in this term.

Since

$$ (9x)^{18-r}=9^{18-r}x^{18-r} $$

and

$$ \left(\frac{1}{3\sqrt{x}}\right)^r=\frac{1}{3^r x^{r/2}}, $$

so the power of $x$ in the general term is

$$ x^{18-r-\frac r2}=x^{18-\frac{3r}{2}}. $$

For the term independent of $x$, the power of $x$ must be zero:

$$ 18-\frac{3r}{2}=0 $$

$$ \frac{3r}{2}=18 $$

$$ r=12 $$

So the required term is the $(12+1)$th term, i.e. $T_{13}$.

Now compute it:

$$ T_{13}=\binom{18}{12}(9x)^6\left(-\frac{1}{3\sqrt{x}}\right)^{12} $$

Since the power of $x$ becomes zero, only the numerical coefficient remains:

$$ T_{13}=\binom{18}{12}\cdot 9^6 \cdot \frac{1}{3^{12}} $$

Also,

$$ 9^6=(3^2)^6=3^{12} $$

So,

$$ T_{13}=\binom{18}{12} $$

and

$$ \binom{18}{12}=\binom{18}{6}=\frac{18!}{6!\,12!}=18564 $$

Given that the term independent of $x$ is $(221)k$, we have

$$ 221k=18564 $$

Thus,

$$ k=\frac{18564}{221}=84 $$

So the correct answer is:

$$ \boxed{84} $$

Hence, **Option A** is correct.

</details>

---

### Q5. (JEE MAIN 2026 · hard)

Let the smallest value of $k \in \mathbb{N}$, for which the coefficient of $x^3$ in $(1+x)^3+(1+x)^4+(1+x)^5+\ldots+(1+x)^{99}+(1+k x)^{100}, x \neq 0$, is $\left(43 n+\frac{101}{4}\right)\left({ }^{100} \mathrm{C}_3\right)$ for some $n \in \mathrm{~N}$, be $p$. Then the value of $p+n$ is :

A. 10
B. 11
C. 12
D. 13

**Answer:** B

<details><summary>Solution</summary>

Coefficient of $x^3$ in the given expression

$$ (1+x)^3+(1+x)^4+\cdots +(1+x)^{99}+(1+kx)^{100} $$

is obtained by adding the coefficients of $x^3$ from each term.

For $(1+x)^r$, coefficient of $x^3$ is

$$ {}^rC_3 $$

So, from

$$ (1+x)^3+(1+x)^4+\cdots +(1+x)^{99} $$

the total coefficient of $x^3$ is

$$ \sum_{r=3}^{99} {}^rC_3 $$

Also, in $(1+kx)^{100}$, coefficient of $x^3$ is

$$ {}^{100}C_3\,k^3 $$

Hence total coefficient of $x^3$ is

$$ \sum_{r=3}^{99} {}^rC_3 + {}^{100}C_3 k^3 $$

Now use the standard NCERT identity:

$$ \sum_{r=3}^{99} {}^rC_3 = {}^{100}C_4 $$

So coefficient becomes

$$ {}^{100}C_4 + {}^{100}C_3 k^3 $$

Given that this equals

$$ \left(43n+\frac{101}{4}\right){}^{100}C_3 $$

Therefore,

$$ {}^{100}C_4 + {}^{100}C_3 k^3 = \left(43n+\frac{101}{4}\right){}^{100}C_3 $$

Divide by ${}^{100}C_3$:

$$ \frac{{}^{100}C_4}{{}^{100}C_3}+k^3 = 43n+\frac{101}{4} $$

Now,

$$ \frac{{}^{100}C_4}{{}^{100}C_3} = \frac{100-3}{4} = \frac{97}{4} $$

So,

$$ k^3+\frac{97}{4}=43n+\frac{101}{4} $$

Thus,

$$ k^3=43n+1 $$

We need the smallest $k\in\mathbb N$ such that

$$ k^3-1 $$

is divisible by $43$.

That is,

$$ k^3\equiv 1 \pmod{43} $$

Now check smallest natural numbers:

$$ 1^3=1 \equiv 1 \pmod{43} $$

So the smallest value is

$$ k=1 $$

Hence,

$$ 1=43n+1 $$

which gives

$$ n=0 $$

But in the question, $n\in \mathbb N$. In school-level convention, if $\mathbb N=\{0,1,2,\dots\}$, then this is allowed.

Thus,

$$ p=1,\quad n=0 $$

and

$$ p+n=1 $$

But this is not among the options, so clearly the intended convention is $n\ge 1$.

Now take the smallest $n\in\mathbb N$ with $n\ge 1$ such that

$$ k^3=43n+1 $$

Try $n=1$:

$$ k^3=44 \quad \text{not a cube} $$

$n=2$:

$$ k^3=87 \quad \text{not a cube} $$

$n=3$:

$$ k^3=130 \quad \text{not a cube} $$

$n=4$:

$$ k^3=173 $$

$n=5$:

$$ k^3=216=6^3 $$

So smallest such $k$ is

$$ p=6,\quad n=5 $$

Therefore,

$$ p+n=6+5=11 $$

Hence the correct answer is:

$$ \boxed{11} $$

So, Option B is correct.

</details>

---

### Q6. (JEE MAIN 2026 · medium)

If for $3 \leq r \leq 30$, $\left({^{30}C_{30-r}}\right) + 3\left({^{30}C_{31-r}}\right) + 3\left({^{30}C_{32-r}}\right) + \left({^{30}C_{33-r}}\right) = {^mC_r}$, then m equals :

A. 31
B. 32
C. 33
D. 34

**Answer:** C

<details><summary>Solution</summary>

Given

$$ {^{30}C_{30-r}} + 3{^{30}C_{31-r}} + 3{^{30}C_{32-r}} + {^{30}C_{33-r}} = {^mC_r} $$

for $3 \le r \le 30$.

We have to find $m$.

First, use the symmetry property of combinations:

$$ {^nC_k} = {^nC_{n-k}} $$

So,

$$ {^{30}C_{30-r}} = {^{30}C_r} $$

$$ {^{30}C_{31-r}} = {^{30}C_{r-1}} $$

because

$$ 30-(31-r)=r-1 $$

Similarly,

$$ {^{30}C_{32-r}} = {^{30}C_{r-2}} $$

and

$$ {^{30}C_{33-r}} = {^{30}C_{r-3}} $$

Therefore the left-hand side becomes

$$ {^{30}C_r} + 3{^{30}C_{r-1}} + 3{^{30}C_{r-2}} + {^{30}C_{r-3}} $$

Now notice the coefficients:

$$ 1,\ 3,\ 3,\ 1 $$

These are the binomial coefficients in the expansion of

$$ (1+x)^3 $$

Also, by Vandermonde’s identity,

$$ {^{30}C_r} + 3{^{30}C_{r-1}} + 3{^{30}C_{r-2}} + {^{30}C_{r-3}} = {^{33}C_r} $$

Let us see this through binomial expansion:

Coefficient of $x^r$ in $(1+x)^{33}$ is

$$ {^{33}C_r} $$

But

$$ (1+x)^{33} = (1+x)^{30}(1+x)^3 $$

and

$$ (1+x)^3 = 1 + 3x + 3x^2 + x^3 $$

So coefficient of $x^r$ in $(1+x)^{30}(1+3x+3x^2+x^3)$ is

$$ {^{30}C_r} + 3{^{30}C_{r-1}} + 3{^{30}C_{r-2}} + {^{30}C_{r-3}} $$

Hence,

$$ {^{30}C_r} + 3{^{30}C_{r-1}} + 3{^{30}C_{r-2}} + {^{30}C_{r-3}} = {^{33}C_r} $$

Comparing with

$$ {^mC_r} $$

we get

$$ m = 33 $$

The correct answer is:

$$ \boxed{33} $$

So, Option C.

</details>

---

### Q7. (JEE MAIN 2026 · medium)

Given below are two statements :

**Statement I** :

$25^{13} + 20^{13} + 8^{13} + 3^{13}$ is divisible by 7.

**Statement II** :

The integral part of $(7 + 4\sqrt{3})^{25}$ is an odd number.

In the light of the above statements, choose the **correct answer** from the options given below :

A. **Statement I** is false but **Statement II** is true
B. Both **Statement I** and **Statement II** are false
C. Both **Statement I** and **Statement II** are true
D. **Statement I** is true but **Statement II** is false

**Answer:** C

<details><summary>Solution</summary>

**Statement I :** $25^{13}+20^{13}+8^{13}+3^{13}$ is divisible by 7.

Key concept : If $n$ is odd, $x^n+y^n=(x+y)\left(x^{n-1}-x^{n-2} y+x^{n-3} y^2-\cdots-x y^{n-2}+\right. y^{n-1}$ ) So, $x^n+y^n$ is divisible by $x+y$.

In the given statement :

- $25^{13}+3^{13}$ is divisible by $25+3=28$.

- $25^{13}+3^{13}$ is also divisible by 7 because 28 is divisible by 7 .

- So, $25^{13}+3^{13}=7 \cdot I_1$.........(1) ( $I_1$ is a positive integer).

Similarly :

- $20^{13}+8^{13}$ is divisible by $20+8=28$.

- $20^{13}+8^{13}$ is divisible by 7.

- So, $20^{13}+8^{13}=7 \cdot I_2$ ..........(2) ( $I_2$ is a positive integer).

Add (1) & (2) :

- $25^{13}+3^{13}+20^{13}+8^{13}=7\left(I_1+I_2\right)$

So, $25^{13}+20^{13}+8^{13}+3^{13}$ is divisible by 7 . Statement I is true.

**Statement :** The integral part of $(7+4 \sqrt{3})^{25}$ is an odd number.

Let $X=(7+4 \sqrt{3})^{25}$. Let $I$ be the integral part and $f$ be the fractional part ( $0Adding the two expansions:

$$ (7+4 \sqrt{3})^{25}+(7-4 \sqrt{3})^{25}=I+f+f^{\prime} $$

Using the binomial expansion $(a+b)^n+(a-b)^n=2\left[a^n+\binom{n}{2} a^{n-2} b^2+\ldots\right]$, we see that the sum is always an even integer because of the factor of 2 .

$$ I+f+f^{\prime}=\text { Even Integer } $$

Since $I$ is an integer, $f+f^{\prime}$ must also be an integer. Given $0 $$ I+1=\text { Even Integer } $$

$$ I=\text { Even Integer }-1=\text { Odd Integer } $$

The integral part I is indeed an odd number. Statement II is True.

</details>

---

### Q8. (JEE MAIN 2026 · medium)

The sum of the coefficients of $x^{499}$ and $x^{500}$ in $(1 + x)^{1000} + x(1 + x)^{999} + x^2(1 + x)^{998} + \ldots + x^{1000}$ is :

A. ${ }^{1002} C_{501}$
B. ${ }^{1001} C_{501}$
C. ${ }^{1000} C_{501}$
D. ${ }^{1002} C_{500}$

**Answer:** D

<details><summary>Solution</summary>

Let

$$ S=(1+x)^{1000}+x(1+x)^{999}+x^2(1+x)^{998}+\cdots+x^{1000} $$

Notice that this is a Geometric Progression (GP) with:

- First term (a): $(1+x)^{1000}$

- Common ratio $(r): \frac{x}{1+x}$

- Number of terms ( $n$ ): 1001

The sum of a GP is given by $S=a \frac{\left(1-r^n\right)}{(1-r)}$. Substituting our values:

$$ S=(1+x)^{1000}\left[\frac{1-\left(\frac{x}{1+x}\right)^{1001}}{1-\frac{x}{1+x}}\right] $$

Simplify the denominator: $1-\frac{x}{1+x}=\frac{1+x-x}{1+x}=\frac{1}{1+x}$.

$$ S=(1+x)^{1000} \cdot(1+x)\left[1-\frac{x^{1001}}{(1+x)^{1001}}\right] $$

$$ S=(1+x)^{1001}-x^{1001} $$

Now we need the coefficients of $x^{499}$ and $x^{500}$ in the simplified expression $(1+x)^{1001}- x^{1001}$. 

Since $x^{1001}$ only affects the term with power 1001, we only look at $(1+x)^{1001}$.

In the binomial expansion $(1+x)^n$

Coefficient of $x^r$ is ${ }^n C_r$

Coefficient of $x^{499}$ in $S$ :

$$ { }^{1001} C_{499} $$

Coefficient of $x^{500}$ in $S$ :

${ }^{1001} C_{500}$ (The term $x^{1001}$ does not contribute.)

$$ \text { Sum of coefficients } $$

$$ \begin{array}{ll} { }^{1001} C_{499}+{ }^{1001} C_{500}={ }^{1002} C_{500}  \end{array} $$

[$\text { Using pascal's identity } $

${ }^n C_r+{ }^n C_{r+1}={ }^{n+1} C_{r+1}$]

</details>

---

### Q9. (JEE MAIN 2026 · medium)

Let $\mathrm{S}=\frac{1}{25!}+\frac{1}{3!23!}+\frac{1}{5!21!}+\ldots$ up to 13 terms. If $13 \mathrm{~S}=\frac{2^k}{n!}, k \in \mathrm{~N}$, then $n+k$ is equal to

A. 50
B. 52
C. 49
D. 51

**Answer:** C

<details><summary>Solution</summary>

$$ S=\frac{1}{1!25!}+\frac{1}{3!23!}+\frac{1}{5!21!}+\ldots 13 \text { terms } $$

multiply in numerator and denominator by 26 !

$$ \begin{aligned} & S=\frac{1}{26!}\left[\frac{26!}{1!25!}+\frac{26!}{3!23!}+\frac{26!}{5!2!}+\ldots 13 \text { term }\right] \\ & S=\frac{1}{26!}\left[{ }^{26} C_1+{ }^{26} C_3+{ }^{26} C_5+\ldots 13 \text { term }\right],\left\{{ }^n C_r=\frac{n!}{(n-r)!r!}\right\} \end{aligned} $$

Lets find 13th term lower subscript are in A.P with, common difference $=2$

$$ \begin{aligned} & T_{13}=1+(13-1) 2=25 \\ & \text { so, } S=\frac{1}{26!}\left[{ }^{26} C_1+{ }^{26} C_3+{ }^{26} C_5+\ldots{ }^{26} C_{25}\right] \\ & S=\frac{1}{26!}\left[2^{26-1}\right],\left\{\text { because }{ }^n C_1+{ }^n C_3+{ }^n C_5 \cdots=2^{n-1}\right\} \end{aligned} $$

$$ S=\frac{2^{25}}{26!} $$

It is given that $13 S=\frac{2^K}{n!}$

substitute value of $S$

$$ \begin{aligned} & 13 \times \frac{2^{25}}{26!}=\frac{2^K}{n!} \\ & \frac{13 \times 2^{25}}{26 \times 25!}=\frac{2^K}{n!} \\ & \frac{2^{24}}{25!}=\frac{2^K}{n!} \end{aligned} $$

so $n=25, K=24$

$n+K=25+24=49$

</details>

---

### Q10. (JEE MAIN 2026 · medium)

The sum of all possible values of $\mathbf{n} \in \mathbf{N}$, so that the coefficients of $x, x^2$ and $x^3$ in the expansion of $\left(1+x^2\right)^2(1+x)^{\mathrm{n}}$, are in arithmetic progression is :

A. 12
B. 9
C. 3
D. 7

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & \left(1+x^2\right)^2\left(1+x^n\right) \\ & \left(1+x^4+2 x^2\right)(1+x)^n \\ & \text { Coeff of } x={ }^n C_1 \\ & \text { Coeff of } x^2={ }^n C_2+2 \cdot{ }^n C_0 \\ & \text { Coeff of } x^3={ }^n C_3+2 \cdot{ }^n C_1 \\ & \because \text { Coeff of } x, x^2, x^3 \rightarrow \mathrm{AP} \\ & \Rightarrow 2\left({ }^n C_2+2\right)={ }^n C_1+{ }^n C_3+2 n \\ & 2^n C_2+4={ }^n C_3+3 n \\ & \Rightarrow n^2-9 n^2+26 n-24=0 \\ & \Rightarrow n=2,3,4 \\ & \Rightarrow \text { Sum of all value of } n \text { is } 9 \end{aligned} $$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

The value of $\frac{{ }^{100} \mathrm{C}_{50}}{51}+\frac{{ }^{100} \mathrm{C}_{51}}{52}+\ldots .+\frac{{ }^{100} \mathrm{C}_{100}}{101}$ is:

A. $\frac{2^{101}}{101}$
B. $\frac{2^{100}}{101}$
C. $\frac{2^{100}}{100}$
D. $\frac{2^{101}}{100}$

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & (1+x)^{100}={ }^{100} C_0+{ }^{100} C_{1 x}+{ }^{100} C_{2 x^2}+\ldots \ldots . .+{ }^{100} C_{100 x^{100}} \\ & \sum_{r=50}^{100} \frac{{ }^{100} C_r}{r+1}=\frac{1}{101} \sum_{r=50}^{100}{ }^{101} C_{r+1} \\ & \Rightarrow \frac{1}{101} \sum_{r=51}^{100}{ }^{101} C_r \\ & \Rightarrow \frac{2^{100}}{101} \end{aligned} $$

</details>

---

### Q12. (JEE MAIN 2026 · hard)

Let $\mathrm{C}_{\mathrm{r}}$ denote the coefficient of $x^{\mathrm{r}}$ in the binomial expansion of $(1+x)^{\mathrm{n}}, \mathrm{n} \in \mathrm{N}, 0 \leq \mathrm{r} \leq \mathrm{n}$. If 

$P_n=C_0-C_1+\frac{2^2}{3} C_2-\frac{2^3}{4} C_3+\ldots . .+\frac{(-2)^n}{n+1} C_n$, then the value of $\sum\limits_{n=1}^{25} \frac{1}{P_{2 n}}$ equals.

A. 675
B. 580
C. 525
D. 650

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} P_n & =\sum_{r=0}^n \frac{{ }^n C_r(-2)^r}{r+1}=\sum_{r=0}^n \frac{1}{(n+1)}{ }^{n+1} C_{r+1}(-2)^r \\ & =\frac{-1}{2(n+1)} \sum_{r=0}^n{ }^{n+1} C_{r+1}(-2)^{r+1}=\frac{-1}{2(n+1)}\left[(1-2)^{n+1}-1\right] \\ P_n & =\frac{1}{2(n+1)}\left[1-(-1)^{n+1}\right] \end{aligned} $$

$$ \begin{aligned} & P_{2 n}=\frac{1}{2(2 n+1)}\left[1-(-1)^{2 n+1}\right] \\ & P_{2 n}=\frac{1}{2 n+1} \\ & \sum_{n=0} \frac{1}{P_{2 n}}=\sum_{n=1}^{25}(2 n+1)=3+5+\ldots . .+51=\frac{25}{2}[51+3]=25 \times 27=675 \end{aligned} $$

</details>

---

### Q13. (JEE MAIN 2026 · medium)

The coefficient of $x^{48}$ in $(1+x)+2(1+x)^2+3(1+x)^3+\ldots+100(1+x)^{100}$ is equal to

A. $100 \cdot{ }^{100} \mathrm{C}_{49}-{ }^{100} \mathrm{C}_{48}$
B. $100 \cdot{ }^{101} \mathrm{C}_{49}-{ }^{101} \mathrm{C}_{50}$
C. ${ }^{100} \mathrm{C}_{50}+{ }^{101} \mathrm{C}_{49}$
D. $100 \cdot{ }^{100} \mathrm{C}_{49}-{ }^{100} \mathrm{C}_{50}$

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & S=(1+x)+2(1+x)^2+3(1+x)^3+\ldots+100(1+x)^{100} \\ & (1+x) S=(1+x)^2+\ldots+99(1+x)^{100}+100(1+x)^{101} \\ & -x S=(1+x)\left(\frac{(1+x)^{100}-1}{x}\right)-100(1+x)^{101} \\ & S=\left(\frac{(1+x)-(1+x)^{101}}{x^2}\right)+\frac{100(1+x)^{101}}{x} \\ & \text { Coeff of } x^{48}=-{ }^{101} C_{50}+100 \times{ }^{(101)} C_{49} \end{aligned} $$

</details>

---

### Q14. (JEE MAIN 2026 · hard)

If the coefficient of $x$ in the expansion of $\left(a x^2+b x+c\right)(1-2 x)^{26}$ is -56 and the coefficients of $x^2$ and $x^3$ are both zero, then $\mathrm{a}+\mathrm{b}+\mathrm{c}$ is equal to :

A. 1483
B. 1300
C. 1500
D. 1403

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} & \left(a x^2+b x+c\right)(1-2 x)^{26} \\ & a x^2(1-2 x)^{26}+b x(1-2 x)^{26}+c(1-2 x)^{26} \end{aligned}\\ &\text { Coefficient of }\\ &\begin{aligned} & x \Rightarrow\left[0+b \cdot{ }^{26} C_0+c \cdot{ }^{26} C_1(-2)\right] x \\ & =b-52 c \end{aligned} \end{aligned} $$

Coefficient of

$$ \begin{aligned} & x^2=\left(a\left({ }^{26} C_0\right)+b \cdot{ }^{26} C_1(-2)+c{ }^{26} C_2(-2)^2\right) x^2 \\ & =a-52 b+{ }^{26} C_2 \times 4=a-52 b+1300 c \end{aligned} $$

Coefficient of

$$ \begin{aligned} & x^3=\left[a \cdot{ }^{26} C_1(-2)+b \cdot{ }^{26} C_2(26)^2+c^{26} C_3(-2)^3\right] \\ & =-52 a+1300 b-20800 c \\ & \Rightarrow b-52 c=-56 \\ & \Rightarrow b-52 c=-56 \\ & \begin{aligned} a-52 b+1300 c=0 \quad \Rightarrow & a=1300 \\ \quad-a+25 b-400 c=0 \quad & b=100 \\ & c=3 \\ \Rightarrow & a+b+c=1403 \end{aligned} \end{aligned} $$

</details>

---

### Q15. (JEE MAIN 2026 · medium)

If $\left(1-x^3\right)^{10}=\sum\limits_{\mathrm{r}=0}^{10} \mathrm{a}_{\mathrm{r}} x^{\mathrm{r}}(1-x)^{30-2 \mathrm{r}}$, then $\frac{9 \mathrm{a}_9}{\mathrm{a}_{10}}$ is equal to $\_\_\_\_$ .


**Answer:** 30

<details><summary>Solution</summary>

Given

$$ (1-x^3)^{10}=\sum_{r=0}^{10} a_r x^r(1-x)^{30-2r}. $$

We have to find

$$ \frac{9a_9}{a_{10}}. $$

Let us simplify the left side first.

Since

$$ 1-x^3=(1-x)(1+x+x^2), $$

so

$$ (1-x^3)^{10}=(1-x)^{10}(1+x+x^2)^{10}. $$

Also,

$$ 1+x+x^2=\frac{1-x^3}{1-x}. $$

Now notice that

$$ 1+x+x^2=(1-x)^ {-2}\big(x+(1-x)^2\big)? $$

This is not the most useful form here. So let us proceed in a better NCERT-style way.

We are given

$$ (1-x^3)^{10}=\sum_{r=0}^{10} a_r x^r(1-x)^{30-2r}. $$

Take out $(1-x)^{10}$ from the left side:

$$ (1-x^3)^{10}=(1-x)^{10}(1+x+x^2)^{10}. $$

Hence

$$ (1+x+x^2)^{10} =\sum_{r=0}^{10} a_r x^r(1-x)^{20-2r}. $$

Now observe that

$$ 1+x+x^2=(1-x)^2+3x. $$

Because

$$ (1-x)^2+3x=1-2x+x^2+3x=1+x+x^2. $$

Therefore

$$ (1+x+x^2)^{10}=\big((1-x)^2+3x\big)^{10}. $$

Using binomial theorem,

$$ \big((1-x)^2+3x\big)^{10} =\sum_{r=0}^{10} \binom{10}{r}(3x)^r\big((1-x)^2\big)^{10-r}. $$

So

$$ (1+x+x^2)^{10} =\sum_{r=0}^{10} \binom{10}{r}3^r x^r(1-x)^{20-2r}. $$

Comparing this with

$$ (1+x+x^2)^{10} =\sum_{r=0}^{10} a_r x^r(1-x)^{20-2r}, $$

we get

$$ a_r=\binom{10}{r}3^r. $$

Hence

$$ a_9=\binom{10}{9}3^9=10\cdot 3^9, $$

and

$$ a_{10}=\binom{10}{10}3^{10}=3^{10}. $$

Therefore

$$ \frac{9a_9}{a_{10}} =9\cdot \frac{10\cdot 3^9}{3^{10}} =9\cdot \frac{10}{3} =30. $$

So the required value is

$$ \boxed{30}. $$

</details>

---

### Q16. (JEE MAIN 2026 · medium)

If the sum of the coefficients of $x^7$ and $x^{14}$ in the expansion of $\left(\frac{1}{x^3}-x^4\right)^n, x \neq 0$, is zero, then the value of $n$ is $\_\_\_\_$ .


**Answer:** 21

<details><summary>Solution</summary>

For  

$$ \left(\frac{1}{x^3}-x^4\right)^n = \left(x^{-3}-x^4\right)^n, $$

let us write the general term in the expansion.

The general term is

$$ T_{r+1}=\binom{n}{r}(x^{-3})^{\,n-r}(-x^4)^r $$

$$ =\binom{n}{r}(-1)^r x^{-3(n-r)}x^{4r} $$

$$ =\binom{n}{r}(-1)^r x^{-3n+3r+4r} $$

$$ =\binom{n}{r}(-1)^r x^{-3n+7r}. $$

So, the coefficient of $x^k$ comes from the term for which

$$ -3n+7r=k. $$

Now find the coefficients of $x^7$ and $x^{14}$.

For $x^7$:

$$ -3n+7r=7 $$

$$ 7r=3n+7 $$

$$ r=\frac{3n+7}{7}. $$

For $x^{14}$:

$$ -3n+7r=14 $$

$$ 7r=3n+14 $$

$$ r=\frac{3n+14}{7}. $$

Since $r$ must be an integer, $3n+7$ and $3n+14$ must both be divisible by $7$.

Now,

$$ 3n+7\equiv 0 \pmod{7} \Rightarrow 3n\equiv 0 \pmod{7}. $$

Since $3$ and $7$ are coprime,

$$ n\equiv 0 \pmod{7}. $$

So let

$$ n=7m. $$

Then the two corresponding values of $r$ are

For $x^7$:

$$ r_1=\frac{3(7m)+7}{7}=3m+1. $$

For $x^{14}$:

$$ r_2=\frac{3(7m)+14}{7}=3m+2. $$

Hence the coefficients are

$$ \binom{n}{3m+1}(-1)^{3m+1} \quad \text{and} \quad \binom{n}{3m+2}(-1)^{3m+2}. $$

Their sum is zero, so

$$ \binom{n}{3m+1}(-1)^{3m+1}+\binom{n}{3m+2}(-1)^{3m+2}=0. $$

Taking common sign,

$$ -\binom{n}{3m+1}+\binom{n}{3m+2}=0 $$

or

$$ \binom{n}{3m+2}=\binom{n}{3m+1}. $$

Using the NCERT result:

$$ \binom{n}{r}=\binom{n}{r+1} \Rightarrow r+1=\frac{n}{2} $$

or equivalently,

$$ 2r+1=n. $$

Here,

$$ r=3m+1. $$

So,

$$ 2(3m+1)+1=7m $$

$$ 6m+2+1=7m $$

$$ 6m+3=7m $$

$$ m=3. $$

Therefore,

$$ n=7m=21. $$

Hence, the value of $n$ is

$$ \boxed{21}. $$

</details>

---

### Q17. (JEE MAIN 2026 · medium)

If $\left(\frac{1}{{ }^{15} \mathrm{C}_0}+\frac{1}{{ }^{15} \mathrm{C}_1}\right)\left(\frac{1}{{ }^{15} \mathrm{C}_1}+\frac{1}{{ }^{15} \mathrm{C}_2}\right) \ldots\left(\frac{1}{{ }^{15} \mathrm{C}_{12}}+\frac{1}{{ }^{15} \mathrm{C}_{13}}\right)=\frac{\alpha^{13}}{{ }^{14} \mathrm{C}_0{ }^{14} \mathrm{C}_1 \cdots{ }^{14} \mathrm{C}_{12}}$, then $30 \alpha$ is equal to
$\_\_\_\_$ .


**Answer:** 32

<details><summary>Solution</summary>

$$ \begin{aligned} & \frac{1}{{ }^n C_r}+\frac{1}{{ }^n C_{r+1}}=\frac{{ }^n C_{r+1}+{ }^n C_r}{{ }^n C_r \cdot{ }^n C_{r+1}}=\frac{{ }^{n+1} C_{r+1}}{{ }^n C_r \cdot{ }^n C_{r+1}}=\frac{\frac{n+1}{r+1}+{ }^n C_r}{{ }^n C_r \cdot{ }^n C_{r+1}}=\frac{(n+1)}{(r+1) \cdot \frac{n}{r+1} \cdot{ }^{n-1} C_r}=\frac{n+1}{n \cdot{ }^{n+1} C_r} \\ & \therefore\left(\frac{1}{15 C_0}+\frac{1}{15 C_1}\right)\left(\frac{1}{15 C_1}+\frac{1}{15 C_2}\right) \cdots\left(\frac{1}{15 C_{12}}+\frac{1}{15 C_{13}}\right)=\frac{16}{15 \cdot{ }^{14} C_0} \cdot \frac{16}{15 \cdot{ }^{14} C_1} \cdot \frac{16}{15 \cdot{ }^{14} C_{12}}=\frac{\left(\frac{16}{15}\right)^{13}}{{ }^{14} C_0 \cdot{ }^{14} C_1 \cdot{ }^{14} C_2 \cdot \cdots{ }^{14} C_{12}} \\ & \therefore \alpha=\frac{16}{15} \\ & \therefore 30 \alpha=32 \end{aligned} $$

</details>

---

### Q18. (JEE MAIN 2025 · medium)

The number of integral terms in the expansion of $ \left( {5^\frac{1}{2}} + 7^\frac{1}{8} \right)^{1016} $ is:

A. 127
B. 128
C. 130
D. 129

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \mathrm{T}_{\mathrm{r}}={ }^{1016} \mathrm{C}_{\mathrm{r}}(5)^{\frac{1016-\mathrm{r}}{2}} 7^{\frac{\mathrm{r}}{8}} \\
& \Rightarrow \mathrm{r}=0,8,16,24, \ldots ., 1016 \\
& 1016=0+(\mathrm{n}-1) 8 \\
& \Rightarrow \mathrm{n}-1=\frac{1016}{8}=127
\end{aligned}\\
&\text { So, } \mathrm{n}=128 \text {. }
\end{aligned}$$

</details>

---

### Q19. (JEE MAIN 2025 · easy)

The remainder when $\left((64)^{(64)}\right)^{(64)}$ is divided by 7 is equal to

A. 4
B. 6
C. 3
D. 1

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& 64^{64} \Rightarrow(63+1)^{64}=63 \lambda+1 \\
& 64^{664^{64}} \Rightarrow(63+1)^{64^{64}} \\
& 63 \lambda_1+1
\end{aligned}\\
&\text { Required remainder when divided } 7 \text { is } 1 \text {. }
\end{aligned}$$

</details>

---

### Q20. (JEE MAIN 2025 · medium)

If $1^2 \cdot\left({ }^{15} C_1\right)+2^2 \cdot\left({ }^{15} C_2\right)+3^2 \cdot\left({ }^{15} C_3\right)+\ldots+15^2 \cdot\left({ }^{15} C_{15}\right)=2^m \cdot 3^n \cdot 5^k$, where $m, n, k \in \mathbf{N}$, then $\mathrm{m}+\mathrm{n}+\mathrm{k}$ is equal to :

A. 20
B. 19
C. 18
D. 21

**Answer:** B

<details><summary>Solution</summary>

$\sum_{r=1}^{15} r^2 \cdot{ }^{15} C_r \quad\left(r^n C_r=n^{n-1} C_{r-1}\right)$

$$\begin{aligned}
& =15 \sum_{r=1}^{15} r \cdot{ }^{14} C_{r-1} \\
& =15 \sum_{r=1}^{15}(r-1+1){ }^{14} C_{r-1} \\
& =15 \cdot \sum_{r=1}^{15}(r-1){ }^{14} C_{r-1}+15 \cdot \sum_{r=1}^{15}{ }^{14} C_{r-1} \\
& =15 \cdot 14 \cdot 2^{13}+15 \cdot 2^{14} \\
& =15 \cdot 2^{14}(7+1) \\
& =5 \cdot 3 \cdot 2^{17} \\
& n+m+k=17+1+1=19
\end{aligned}$$

</details>

---

### Q21. (JEE MAIN 2025 · medium)

For an integer $n \geq 2$, if the arithmetic mean of all coefficients in the binomial expansion of $(x+y)^{2 n-3}$ is 16 , then the distance of the point $\mathrm{P}\left(2 n-1, n^2-4 n\right)$ from the line $x+y=8$ is

A. $\sqrt{2}$
B. $2 \sqrt{2}$
C. $5 \sqrt{2}$
D. $3 \sqrt{2}$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Mean }=\frac{{ }^{2 n-3} C_0+{ }^{2 n-3} C_1+{ }^{2 n-3} C_2+\cdots{ }^{2 n-3} C_{2 n-3}}{2 n-2}=16 \\
&=2^{2 n-3}=16(2 n-2) \\
&=2^{2 n-3}=2^5(n-1) \\
& \Rightarrow n=5 \\
& \therefore \quad P(9,5) \\
& d=\left|\frac{9+5-8}{\sqrt{2}}\right|=\frac{6}{\sqrt{2}}=3 \sqrt{2}
\end{aligned}$$

</details>

---

### Q22. (JEE MAIN 2025 · medium)

In the expansion of $\left(\sqrt[3]{2}+\frac{1}{\sqrt[3]{3}}\right)^n, n \in \mathrm{~N}$, if the ratio of $15^{\text {th }}$ term from the beginning to the $15^{\text {th }}$ term from the end is $\frac{1}{6}$, then the value of ${ }^n \mathrm{C}_3$ is

A. 4960
B. 2300
C. 1040
D. 4060

**Answer:** B

<details><summary>Solution</summary>

In the expansion of $(a+b)^n$

$15^{\text {th }}$ term from beginning: $T_{15}={ }^n C_{14} a^{n-14} b^{14}$
$15^{\text {th }}$ term from end: $T_{15}^{\prime}={ }^n C_{14} b^{n-14} a^{14}$

$$\begin{aligned}
& \therefore \quad \frac{T_{15}}{T_{15}^{\prime}}=\frac{1}{6} \\
& \left(\frac{a}{b}\right)^{n-28}=\frac{1}{6} \\
& \left(6^{\frac{1}{3}}\right)^{n-28}=6^{-1} \\
& \Rightarrow \quad \frac{n-28}{3}=-1 \\
& n=25 \\
& \therefore \quad{ }^{25} C_3=2300
\end{aligned}$$

</details>

---

### Q23. (JEE MAIN 2025 · medium)

The sum of all rational terms in the expansion of $(2+\sqrt{3})^8$ is :

A. 16923
B. 18817
C. 3763
D. 33845

**Answer:** B

<details><summary>Solution</summary>

To find the sum of all rational terms in the expansion of $(2+\sqrt{3})^8$, we consider the binomial expansion:

$ S = { }^8 C_0 (2)^8 + { }^8 C_1 (2)^7 (\sqrt{3}) + \ldots + { }^8 C_8 (\sqrt{3})^8 $

We need to identify and sum only the rational terms. In the binomial expansion, a term is rational if the exponent of $\sqrt{3}$ is even.

Thus, the rational terms are:

$ \begin{aligned} &{ }^8 C_0 (2)^8 + { }^8 C_2 (2)^6 (\sqrt{3})^2 + { }^8 C_4 (2)^4 (\sqrt{3})^4 + \\ &{ }^8 C_6 (2)^2 (\sqrt{3})^6 + { }^8 C_8 (\sqrt{3})^8 \end{aligned} $

Evaluating these terms:

${ }^8 C_0 (2)^8 = 256$

${ }^8 C_2 (2)^6 (3) = { }^8 C_2 \times 64 \times 3 = 1344$

${ }^8 C_4 (2)^4 (3)^2 = { }^8 C_4 \times 16 \times 9 = 3024$

${ }^8 C_6 (2)^2 (3)^3 = { }^8 C_6 \times 4 \times 27 = 4032$

${ }^8 C_8 (3)^4 = 1 \times 81 = 81$

Summing these rational terms gives:

$ 256 + 1344 + 3024 + 4032 + 81 = 18817 $

Therefore, the sum of all rational terms in the expansion is $18,817$.

</details>

---

### Q24. (JEE MAIN 2025 · hard)

If $\sum\limits_{r=1}^9\left(\frac{r+3}{2^r}\right) \cdot{ }^9 C_r=\alpha\left(\frac{3}{2}\right)^9-\beta, \alpha, \beta \in \mathbb{N}$, then $(\alpha+\beta)^2$ is equal to

A. 27
B. 81
C. 18
D. 9

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \sum_{r=1}^9\left(\frac{r+3}{2^r}\right) \cdot{ }^9 C_r=\sum_{r=1}^9 \frac{r}{2^r} \cdot \frac{9}{r} \cdot{ }^8 C_{r-1}+\sum_{r=1}^9 3 \cdot{ }^9 C_r\left(\frac{1}{2}\right)^r \\
& =\frac{9}{2} \sum_{r=1}^9{ }^8 C_{r-1}\left(\frac{1}{2}\right)^{r-1}+3 \sum_{r=1}^9 C_r\left(\frac{1}{2}\right)^r \\
& =\frac{9}{2} \sum_{r=0}^8{ }^8 C_{r-1}\left(\frac{1}{2}\right)^r+3 \sum_{r=1}^9{ }^9 C_r\left(\frac{1}{2}\right)^r \\
& =\frac{9}{2}\left(1+\frac{1}{2}\right)^8+3\left[\left(1+\frac{1}{2}\right)^9-{ }^9 C_0\left(\frac{1}{2}\right)^0\right] \\
& =\frac{9}{2} \cdot \frac{3^8}{2^8}+3\left[\frac{3^9}{2^9}-1\right] \\
& =\frac{3^{10}}{2^9}+\frac{3^{10}}{2^9}-3=4 \cdot \frac{3^{10}}{2^{10}}-3 \\
& =4\left(\frac{3}{2}\right)^{10}-3 \\
& =6\left(\frac{3}{2}\right)^9-3 \\
& \alpha=6, \beta=3 \Rightarrow(\alpha+\beta)^2=81
\end{aligned}$$

</details>

---

### Q25. (JEE MAIN 2025 · hard)

$$If\,\sum\limits_{r = 0}^{10} {({{{{10}^{r + 1}} - 1} \over {{{10}^r}}}).{}^{11}{C_{r + 1}} = {{{}_\alpha 11 - {{11}^{11}}} \over {{{10}^{10}}}},\,then\,\,\alpha \,\,is\,\,equal\,\,to:} $$

A. 11
B. 20
C. 24
D. 15

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} & \sum_{r=0}^{10}\left(\frac{10^{r-1}-1}{10^r}\right){ }^{11} \mathrm{C}_{\mathrm{r}+1} \\ & =\sum_{\mathrm{r}=0}^{10}\left(10-\frac{1}{10^r}\right){ }^{11} \mathrm{C}_{\mathrm{r}+1} \\ & =10 \sum_{\mathrm{r}=0}{ }^{11} \mathrm{C}_{\mathrm{r}+1}-10 \sum\left({ }^{11} \mathrm{C}_{\mathrm{r}+1}\left(\frac{1}{10}\right)^{r+1}\right) \\ & =10\left[{ }^{11} \mathrm{C}_1+{ }^{11} \mathrm{C}_2+\ldots . .+{ }^{11} \mathrm{C}_{11}\right] \\ & -10\left[{ }^{11} \mathrm{C}_1\left(\frac{1}{10}\right)^1+{ }^{11} \mathrm{C}_2\left(\frac{1}{10}\right)^2+\ldots . .+{ }^{11} \mathrm{C}_{11}\left(\frac{1}{10}\right)^{11}\right] \\ & =10\left[2^{11}-1\right]-10\left[\left(1+\frac{1}{10}\right)^{11}-1\right] \\ & =10(2)^{11}-10-\frac{11^{11}}{10^{10}}+10 \\ & =\frac{(20)^{11}-11^{11}}{10^{10}} \\ & \therefore \alpha=20\end{aligned}$

</details>

---

### Q26. (JEE MAIN 2025 · medium)

The largest $\mathrm{n} \in \mathbf{N}$ such that $3^{\mathrm{n}}$ divides 50 ! is :

A. 22
B. 20
C. 21
D. 23

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& V_3(50!)=\left[\frac{50}{3}\right]+\left[\frac{50}{9}\right]+\left[\frac{50}{27}\right]+\left[\frac{50}{81}\right]+\ldots+\left[\frac{50}{3^n}\right] \\
& =16+5+1+0+0+0 \ldots=22
\end{aligned}$$

</details>

---

### Q27. (JEE MAIN 2025 · hard)

The term independent of $x$ in the expansion of $\left(\frac{(x+1)}{\left(x^{2 / 3}+1-x^{1 / 3}\right)}-\frac{(x-1)}{\left(x-x^{1 / 2}\right)}\right)^{10}, x>1$, is :

A. 240
B. 120
C. 150
D. 210

**Answer:** D

<details><summary>Solution</summary>

$${\left( {{{x + 1} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{x - 1} \over {x - {x^{1/2}}}}} \right)^{10}}$$

= $${\left( {{{{{\left( {{x^{1/3}}} \right)}^3} + {{\left( {{1^{1/3}}} \right)}^3}} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{{{\left( {\sqrt x } \right)}^2} - {{\left( 1 \right)}^2}} \over {x - {x^{1/2}}}}} \right)^{10}}$$

= $${\left( {{{\left( {{x^{1/3}} + 1} \right)\left( {{x^{2/3}} - {x^{1/3}} + 1} \right)} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{\left( {\sqrt x  + 1} \right)\left( {\sqrt x  - 1} \right)} \over {\sqrt x \left( {\sqrt x  - 1} \right)}}} \right)^{10}}$$

= $${\left( {\left( {{x^{1/3}} + 1} \right) - {{\left( {\sqrt x  + 1} \right)} \over {\sqrt x }}} \right)^{10}}$$

= $${\left( {\left( {{x^{1/3}} + 1} \right) - \left( {1 + {1 \over {\sqrt x }}} \right)} \right)^{10}}$$

= $${\left( {{x^{1/3}} - {1 \over {{x^{1/2}}}}} \right)^{10}}$$

[**Note:**

For $${\left( {{x^\alpha } \pm {1 \over {{x^\beta }}}} \right)^n}$$ the $$\left( {r + 1} \right)$$^{th} term with power m of x is 

$$r = {{n\alpha  - m} \over {\alpha  + \beta }}$$]

Here $$\alpha  = {1 \over 3}$$, $$\beta  = {1 \over 2}$$ and m = 0

then $$r = {{10 \times {1 \over 3} - 0} \over {{1 \over 3} + {1 \over 2}}}$$ = $${{10} \over 3} \times {6 \over 5}$$ = 4

$$\therefore$$ T_{5} is the term independent of x.

$$\therefore$$ T_{5} = $${}^{10}{C_4}$$ = 210

</details>

---

### Q28. (JEE MAIN 2025 · medium)

The remainder, when $7^{103}$ is divided by 23, is equal to:

A. 9
B. 6
C. 14
D. 17

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& 7^{103}=7\left(7^{102}\right)=7(343)^{34}=7(345-2)^{34} \\
& 7^{103}=23 \mathrm{~K}_1+7.2^{34} \\
& \text { Now } 7.2^{34}=7 \cdot 2^2 \cdot 2^{32} \\
& =28 \cdot(256)^4 \\
& =28(253+3)^4 \\
& \therefore 28 \times 81 \Rightarrow(23+5)(69+12) \\
& 23 \mathrm{~K}_2+60 \\
& \therefore \text { Remainder }=14
\end{aligned}$$

</details>

---

### Q29. (JEE MAIN 2025 · medium)

The least value of **n** for which the number of integral terms in the Binomial expansion of $(\sqrt[3]{7}+\sqrt[12]{11})^n$ is 183, is :

A. 2184
B. 2172
C. 2196
D. 2148

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { General term }={ }^n C_r\left(7^{1 / 3}\right)^{n-r}\left(11^{1 / 12}\right)^r \\
& ={ }^n C_r(7)^{\frac{n-r}{3}}(11)^{r / 12}
\end{aligned}$$

For integral terms, $r$ must be multiple of 12

$$\therefore \mathrm{r}=12 \mathrm{k}, \mathrm{k} \in \mathrm{~W}$$

Total values of $\mathrm{r}=183$

Hence $\max r=12(182)$

$$=2184$$

Min value of $n=2184$

</details>

---

### Q30. (JEE MAIN 2025 · hard)

Let the coefficients of three consecutive terms $T_r$, $T_{r+1}$ and $T_{r+2}$ in the binomial expansion of $(a + b)^{12}$ be in a G.P. and let $p$ be the number of all possible values of $r$. Let $q$ be the sum of all rational terms in the binomial expansion of $(\sqrt[4]{3}+\sqrt[3]{4})^{12}$. Then $p + q$ is equal to:

A. 295
B. 283
C. 299
D. 287

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& (\mathrm{a}+\mathrm{b})^{\frac{1}{2}} \\
& \mathrm{~T}_{\mathrm{r}}, \mathrm{~T}_{\mathrm{r}+1}, \mathrm{~T}_{\mathrm{r}+2} \rightarrow \mathrm{GP} \\
& \text { So, } \frac{\mathrm{T}_{\mathrm{r}+1}}{\mathrm{~T}_{\mathrm{r}}}=\frac{\mathrm{T}_{\mathrm{r}+2}}{\mathrm{~T}_{\mathrm{r}+1}} \\
& \frac{{ }^{12} \mathrm{C}_{\mathrm{r}}}{{ }^{12} \mathrm{C}_{\mathrm{r}-1}}=\frac{{ }^{12} \mathrm{C}_{\mathrm{r}+1}}{{ }^{12} \mathrm{C}_{\mathrm{r}}} \\
& \frac{12-\mathrm{r}+1}{\mathrm{r}}=\frac{12-(\mathrm{r}+1)+1}{\mathrm{r}+1} \\
& (13-\mathrm{r})(\mathrm{r}+1)=(12-\mathrm{r})(\mathrm{r}) \\
& -\mathrm{r}+12 \mathrm{r}+13=12 \mathrm{r}-\mathrm{r}^2 \\
& 13=0
\end{aligned}$$

No value of r possible

So $\mathrm{P}=0$

$$\left(3^{\frac{1}{4}}+4^{\frac{1}{3}}\right)^{12}=\sum{ }^{12} C_r\left(3^{\frac{1}{4}}\right)^{12-\mathrm{r}}\left(4^{\frac{1}{3}}\right)^{\mathrm{r}}$$

Exponent of $\left(3^{\frac{1}{4}}\right)$ exponent of $\left(4^{\frac{1}{3}}\right)$ term

$$\begin{array}{ccc}
12 & 0 & 27 \\
0 & 12 & 256 \\
\mathrm{q}=27+256=283 & & \\
\mathrm{p}+\mathrm{q}=0+283=283 & &
\end{array}$$

</details>

---

### Q31. (JEE MAIN 2025 · medium)

Suppose $A$ and $B$ are the coefficients of $30^{\text {th }}$ and $12^{\text {th }}$ terms respectively in the binomial expansion of $(1+x)^{2 \mathrm{n}-1}$. If $2 \mathrm{~A}=5 \mathrm{~B}$, then n is equal to:

A. 20
B. 19
C. 22
D. 21

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& A={ }^{2 n-1} C_{29} \quad B={ }^{2 n-1} C_{11} \\
& 2{ }^{2 n-1} C_{29}=5{ }^{2 n-1} C_{11} \\
& 2 \frac{(2 n-1)!}{29!(2 n-30)!}=5 \frac{(2 n-1)!}{(2 n-12)!11!} \\
& \frac{1}{29 \ldots 12 \cdot 5}=\frac{1}{(2 n-12)(2 n-13) \ldots(2 n-29) 2} \\
& \frac{1}{30 \cdot 29 \ldots 12}=\frac{1}{(2 n-12)(2 n-13) \ldots(2 n-29) 12} \\
& 2 n-12=30 \\
& n=21
\end{aligned}$$

</details>

---

### Q32. (JEE MAIN 2025 · medium)

For some $\mathrm{n} \neq 10$, let the coefficients of the 5 th, 6 th and 7 th terms in the binomial expansion of $(1+\mathrm{x})^{\mathrm{n}+4}$ be in A.P. Then the largest coefficient in the expansion of $(1+\mathrm{x})^{\mathrm{n}+4}$ is:

A. 10
B. 35
C. 70
D. 20

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& (1+\mathrm{x})^{\mathrm{n+4}} \\
& { }^{\mathrm{n}+4} \mathrm{C}_4{ }^{\mathrm{n+4}} \mathrm{C}_5{ }^{\mathrm{n}+4} \mathrm{C}_6, \rightarrow \text { A.P. } \\
& \Rightarrow 2 \times{ }^{\mathrm{n}+4} \mathrm{C}_5={ }^{\mathrm{n+4}} \mathrm{C}_4+{ }^{\mathrm{n}+4} \mathrm{C}_6 \\
& \Rightarrow 4 \times{ }^{\mathrm{n+4}} \mathrm{C}_5=\left({ }^{n+4} \mathrm{C}_4+{ }^{\mathrm{n}+4} \mathrm{C}_5\right)+\left({ }^{\mathrm{n+4}} \mathrm{C}_5+{ }^{\mathrm{n}+4} \mathrm{C}_6\right) \\
& \Rightarrow 4 \times{ }^{n+4} \mathrm{C}_5={ }^{\mathrm{n}+5} \mathrm{C}_5+{ }^{\mathrm{n}+5} \mathrm{C}_6 \\
& \Rightarrow 4 \times \frac{(\mathrm{n}+4)!}{5!.(\mathrm{n}-1)!}=\frac{(\mathrm{n}+6)!}{6!\mathrm{n}!} \\
& \Rightarrow 4=\frac{(\mathrm{n}+6)(\mathrm{n}+5)}{6 \mathrm{n}} \\
& \Rightarrow \mathrm{n}^2+11 \mathrm{n}+30=24 \mathrm{n} \\
& \Rightarrow \mathrm{n}^2-13 \mathrm{n}+30=0 \\
& \Rightarrow \mathrm{n}=3,10(\text { rejected }) \\
& \because \mathrm{n} \neq 10
\end{aligned}$$

$\therefore$ Largest binomial coefficient in expansion of

$$\begin{aligned}
& (1+x)^7 \\
& (\because \mathrm{n}+4=7)
\end{aligned}$$

is coeff. of middle term

$$\Rightarrow{ }^7 \mathrm{C}_4={ }^7 \mathrm{C}_3=35$$

N.T.A. Ans Option (2)

</details>

---

### Q33. (JEE MAIN 2025 · medium)

If in the expansion of $(1+x)^{\mathrm{p}}(1-x)^{\mathrm{q}}$, the coefficients of $x$ and $x^2$ are 1 and -2 , respectively, then $\mathrm{p}^2+\mathrm{q}^2$ is equal to :

A. 8
B. 20
C. 13
D. 18

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& (1+\mathrm{x})^{\mathrm{p}}(1-\mathrm{x})^{\mathrm{q}}=\left({ }^{\mathrm{p}} \mathrm{C}_0+{ }^{\mathrm{p}} \mathrm{C}_1 \mathrm{x}+{ }^{\mathrm{p}} \mathrm{C}_2 \mathrm{x}^2+\ldots\right)\left({ }^q \mathrm{C}_0-{ }^q \mathrm{C}_1 \mathrm{x}+{ }^q \mathrm{C}_2 \mathrm{x}^2+\ldots\right) \\
& \text { coff of } \mathrm{x} \equiv{ }^{\mathrm{p}} \mathrm{C}_0{ }^{\mathrm{q}} \mathrm{C}_1-{ }^{\mathrm{p}} \mathrm{C}_1{ }^q \mathrm{C}_0=1 \\
& \mathrm{p}-\mathrm{q}=1 \\
& \text { coff of } \mathrm{x}^2 \equiv{ }^{\mathrm{p}} \mathrm{C}_0{ }^q \mathrm{C}_2-{ }^{\mathrm{p}} \mathrm{C}_1{ }^q \mathrm{C}_1+{ }^{\mathrm{p}} \mathrm{C}_2{ }^{\mathrm{q}} \mathrm{C}_0=-2 \\
& \frac{\mathrm{q}(\mathrm{q}-1)}{2}-\mathrm{pq}+\frac{\mathrm{p}(\mathrm{p}-1)}{2}=-2 \\
& \mathrm{q}^2-\mathrm{q}-2 \mathrm{pq}+\mathrm{p}^2-\mathrm{p}=-4 \\
& (\mathrm{p}-\mathrm{q})^2-(\mathrm{p}+\mathrm{q})=-4 \\
& \mathrm{p}+\mathrm{q}=5 \\
& \mathrm{p}=3 \\
& \mathrm{q}=2 \\
& \text { so } \mathrm{p}^2+\mathrm{q}^2=13
\end{aligned}$$

</details>

---

### Q34. (JEE MAIN 2025 · medium)

Let $\alpha, \beta, \gamma$ and $\delta$ be the coefficients of $x^7, x^5, x^3$ and $x$ respectively in the expansion of

$$\begin{aligned}
& \left(x+\sqrt{x^3-1}\right)^5+\left(x-\sqrt{x^3-1}\right)^5, x>1 \text {. If } u \text { and } v \text { satisfy the equations } \\\\
& \alpha u+\beta v=18, \\\\
& \gamma u+\delta v=20,
\end{aligned}$$

then $\mathrm{u+v}$ equals :

A. 4
B. 3
C. 5
D. 8

**Answer:** C

<details><summary>Solution</summary>

To find the sum of $ u $ and $ v $, we first need to expand the expression: 

$ \left(x+\sqrt{x^3-1}\right)^5+\left(x-\sqrt{x^3-1}\right)^5 $

Using the Binomial Theorem, the expansion yields:

$ = 2\left({}^5C_0 \cdot x^5 + {}^5C_2 \cdot x^3(x^3-1) + {}^5C_4 \cdot x(x^3-1)^2\right) $

Simplifying this, we obtain:

$ = 2\left(5x^7 + 10x^6 + x^5 - 10x^4 - 10x^3 + 5x\right) $

From this expansion, we can identify the coefficients:

The coefficient of $ x^7 $ is $ \alpha = 10 $

The coefficient of $ x^5 $ is $ \beta = 2 $

The coefficient of $ x^3 $ is $ \gamma = -20 $

The coefficient of $ x $ is $ \delta = 10 $

Given the equations:

$ \alpha u + \beta v = 18 $

$ \gamma u + \delta v = 20 $

Substituting in the coefficients:

$ 10u + 2v = 18 $

$ -20u + 10v = 20 $

By solving these equations, we find:

From $ 10u + 2v = 18 $, simplify to $ 5u + v = 9 $.

From $ -20u + 10v = 20 $, simplify to $ -2u + v = 2 $.

Solving these linear equations simultaneously, we find:

Subtracting equation 2 from equation 1:  

$ 5u + v = 9  $

$ - (-2u + v = 2) $

This yields:

$ 7u = 7 \quad \Rightarrow \quad u = 1 $

Substitute $ u = 1 $ back into $ 5u + v = 9 $:

$ 5(1) + v = 9 \quad \Rightarrow \quad v = 4 $

Thus, the sum $ u + v $ is:

$ u + v = 1 + 4 = 5 $

</details>

---

### Q35. (JEE MAIN 2025 · medium)

The product of the last two digits of $(1919)^{1919}$ is


**Answer:** 63

<details><summary>Solution</summary>

$$\begin{aligned}
& (1919)^{1919}=(1920-1)^{1919} \\
& ={ }^{1919} \mathrm{C}_0(1920)^{1919}-{ }^{1919} \mathrm{C}_1(1920)^{1918}+\ldots . \\
& +{ }^{1919} \mathrm{C}_{1918}(1920)^1-{ }^{1919} \mathrm{C}_{1919} \\
& =100 \lambda+1919 \times 1920-1 \\
& =100 \lambda+3684480-1 \\
& =100 \lambda+\ldots \ldots \ldots . .79 \text { (last two digit) } \\
& \Rightarrow \text { Number having last two digit } 79 \\
& \therefore \text { Product of last two digit } 63
\end{aligned}$$

</details>

---

### Q36. (JEE MAIN 2025 · medium)

The sum of the series $2 \times 1 \times{ }^{20} \mathrm{C}_4-3 \times 2 \times{ }^{20} \mathrm{C}_5+4 \times 3 \times{ }^{20} \mathrm{C}_6-5 \times 4 \times{ }^{20} \mathrm{C}_7+\cdots \cdots+18 \times 17 \times{ }^{20} \mathrm{C}_{20}$, is equal to
____________.


**Answer:** 34

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& (1-\mathrm{x})^{20}={ }^{20} \mathrm{C}_0-{ }^{20} \mathrm{C}_1 \mathrm{x}+{ }^{20} \mathrm{C}_2 \mathrm{x}^2 \ldots . .+{ }^{20} \mathrm{C}_{20} \mathrm{x}^{20} \\
& \frac{(1-\mathrm{x})^{20}}{\mathrm{x}^2}=\frac{{ }^{20} \mathrm{C}_0}{\mathrm{x}^2}-\frac{{ }^{20} \mathrm{C}_1}{\mathrm{x}}+{ }^{20} \mathrm{C}_2-{ }^{20} \mathrm{C}_3 \mathrm{x}+{ }^{20} \mathrm{C}_4 \mathrm{x}^2 \ldots .
\end{aligned}\\
&\text { Diff twice and put } \mathrm{x}=1\\
&\begin{aligned}
& =6-{ }^{20} \mathrm{C}_1(2)+\mathrm{A} \\
& \mathrm{~A}=40-6=34
\end{aligned}
\end{aligned}$$

</details>

---

### Q37. (JEE MAIN 2025 · hard)

Let $\left(1+x+x^2\right)^{10}=a_0+a_1 x+a_2 x^2+\ldots+a_{20} x^{20}$. If $\left(a_1+a_3+a_5+\ldots+a_{19}\right)-11 a_2=121 k$, then $k$ is equal to_________ .


**Answer:** 239

<details><summary>Solution</summary>

Let $f(x)=\left(1+x+x^2\right)^{10}=\sum_{r=0}^{20} a_r x^r$

The sum of odd coefficients: $S_{\text {odd }}=a_1+a_3+a_5+\cdots$ $+a_{19}$

Subtracting $11 a_2$ from above will give the answer

$$\begin{aligned}
& S_{\text {odd }}=\frac{f(1)-f(-1)}{2} \\
& f(1)=(1+1+1)^{10}=3^{10} \\
& f(-1)=(1-1+1)^{10}=(1)^{10}=1 \\
& S_{\text {odd }}=\sum_{\text {odd } r} a_r=\frac{3^{10}-1}{2}
\end{aligned}$$

Now for $a_2$

$$1+x+x^2=\frac{1-x^3}{1-x} \Rightarrow f(x)=\left(\frac{1-x^3}{1-x}\right)=\frac{\left(1-x^3\right)^{10}}{(1-x)^{10}}$$

Now use:

$$\begin{aligned}
& \left(1-x^3\right)^{10}=\sum_{x=0}^{10}(-1)^k\binom{10}{k} x^{3 k} \\
& (1-x)^{-10}=\sum_{r=0}^{\infty}\binom{r+9}{9} x^r
\end{aligned}$$

So

$$f(x)=\left(\sum_{k=0}^{10}(-1)^k\binom{10}{k} x^{3 k}\right) \cdot\left(\sum_{r=0}^{\infty}\binom{r+9}{9} x^r\right)$$

Only the term with $x^0$ from the first sum (i.e., $k=0$ ) can contribute to $x^2$, since all other $k \geq 1$ gives $x^{3 k} \geq$ $x^3$

From $\left(1-x^3\right)^{10}$ : the $x^0$ term is $\binom{10}{0}=1$

From $(1-x)^{-10}$ : the coefficient of $x^2$ is

$$\binom{2+9}{9}=\binom{11}{9}=55$$

Hence, $a_2=1.55=55$

$$\begin{aligned}
& \text { Now, } S_{\text {odd }}-11 a_2=\frac{3^{10}-1}{2}-11 \cdot 55=121 k \\
& 3^{10}=59049
\end{aligned}$$

So:

$$\begin{aligned}
& S=\frac{59049-1}{2}-605=\frac{59048}{2}-605 \\
& =29524-605=28919
\end{aligned}$$

So:

$$121 k=28919 \Rightarrow k=\frac{28919}{121}=239$$

</details>

---

### Q38. (JEE MAIN 2025 · medium)

If $\alpha=1+\sum\limits_{r=1}^6(-3)^{r-1} \quad{ }^{12} \mathrm{C}_{2 r-1}$,
then the distance of the point $(12, \sqrt{3})$ from the line $\alpha x-\sqrt{3} y+1=0$ is ________.


**Answer:** 5

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
\alpha & =1+\sum_{\mathrm{r}=1}^6(-1)^{\mathrm{r}-1}{ }^{12} \mathrm{C}_{2 \mathrm{r}-1} 3^{\mathrm{r}-1} \\
\alpha & =1+\sum_{\mathrm{r}=1}^6{ }^{12} \mathrm{C}_{2 \mathrm{r}-1} \frac{(\sqrt{3} \mathrm{i})^{2 \mathrm{t}-1}}{\sqrt{3} \mathrm{i}} \quad \mathrm{i}=\text { iota, let } \sqrt{3} \mathrm{i}=\mathrm{x} \\
\alpha & =1+\frac{1}{\sqrt{3} \mathrm{i}}\left({ }^{12} \mathrm{C}_1 \mathrm{x}+{ }^{12} \mathrm{C}_3 \mathrm{x}^3+\ldots .{ }^{12} \mathrm{C}_{11} \mathrm{x}^{11}\right) \\
& =1+\frac{1}{\sqrt{3} \mathrm{i}}\left(\frac{(1+\sqrt{3} \mathrm{i})^{12}-(1-\sqrt{3} \mathrm{i})^{12}}{2}\right) \\
& =1+\frac{1}{\sqrt{3} \mathrm{i}}\left(\frac{\left(-2 \omega^2\right)^{12}-(2 \omega)^{12}}{2}\right)=1
\end{aligned}\\
&\text { so distance of }(12, \sqrt{3}) \text { from } x-\sqrt{3} y+1=0 \text { is }\\
&\frac{12-3+1}{2}=5
\end{aligned}$$

</details>

---

### Q39. (JEE MAIN 2025 · medium)

The sum of all rational terms in the expansion of $\left(1+2^{1 / 3}+3^{1 / 2}\right)^6$ is equal to _________.


**Answer:** 612

<details><summary>Solution</summary>

$$\left(1+2^{\frac{1}{3}}+3^{\frac{1}{2}}\right)^6$$

$$ = {{\left| \!{\underline {\,
  6 \,}} \right. } \over {\left| \!{\underline {\,
  {{r_1}} \,}} \right. \left| \!{\underline {\,
  {{r_2}} \,}} \right. \left| \!{\underline {\,
  {{r_3}} \,}} \right. }}{(1)^{{r_1}}}{(2)^{{{{r_2}} \over 3}}}{(3)^{{{{r_3}} \over 2}}}$$

$$\begin{array}{l|l|l}
\mathrm{r}_1 & \mathrm{r}_2 & \mathrm{r}_3 \\
\hline 6 & 0 & 0 \\
4 & 0 & 2 \\
2 & 0 & 4 \\
0 & 0 & 6 \\
\hline 3 & 3 & 0 \\
1 & 3 & 2 \\
\hline 0 & 6 & 0 \\
\hline
\end{array}$$

$$ = {{\left| \!{\underline {\,
  6 \,}} \right. } \over {\left| \!{\underline {\,
  6 \,}} \right. \left| \!{\underline {\,
  0 \,}} \right. \left| \!{\underline {\,
  0 \,}} \right. }} + {{\left| \!{\underline {\,
  6 \,}} \right. } \over {\left| \!{\underline {\,
  4 \,}} \right. \left| \!{\underline {\,
  0 \,}} \right. \left| \!{\underline {\,
  2 \,}} \right. }}(3) + {{\left| \!{\underline {\,
  6 \,}} \right. } \over {\left| \!{\underline {\,
  2 \,}} \right. \left| \!{\underline {\,
  0 \,}} \right. \left| \!{\underline {\,
  4 \,}} \right. }}{(3)^2} + {{\left| \!{\underline {\,
  6 \,}} \right. } \over {\left| \!{\underline {\,
  0 \,}} \right. \left| \!{\underline {\,
  0 \,}} \right. \left| \!{\underline {\,
  6 \,}} \right. }}{(3)^3} + {{\left| \!{\underline {\,
  6 \,}} \right. } \over {\left| \!{\underline {\,
  3 \,}} \right. \left| \!{\underline {\,
  3 \,}} \right. \left| \!{\underline {\,
  0 \,}} \right. }}(2) + {{\left| \!{\underline {\,
  6 \,}} \right. } \over {\left| \!{\underline {\,
  1 \,}} \right. \left| \!{\underline {\,
  3 \,}} \right. \left| \!{\underline {\,
  2 \,}} \right. }}{(2)^1}{(3)^1} + {{\left| \!{\underline {\,
  6 \,}} \right. } \over {\left| \!{\underline {\,
  0 \,}} \right. \left| \!{\underline {\,
  6 \,}} \right. \left| \!{\underline {\,
  0 \,}} \right. }}{(2)^2}$$

$=1+45+135+27+40+360+4=612$

</details>

---

### Q40. (JEE MAIN 2025 · hard)

If $\sum_\limits{r=1}^{30} \frac{r^2\left({ }^{30} C_r\right)^2}{{ }^{30} C_{r-1}}=\alpha \times 2^{29}$, then $\alpha$ is equal to _________.


**Answer:** 465

<details><summary>Solution</summary>

$$\begin{aligned}
& \sum_{\mathrm{r}=1}^{30} \frac{\mathrm{r}^2\left({ }^{30} \mathrm{C}_{\mathrm{r}}\right)^2}{{ }^{30} \mathrm{C}_{\mathrm{r}-1}} \\
& =\sum_{\mathrm{r}=1}^{30} \mathrm{r}^2\left(\frac{31-\mathrm{r}}{\mathrm{r}}\right) \cdot \frac{30!}{\mathrm{r}!(30-\mathrm{r})!} \\
& \left(\because \frac{{ }^{30} \mathrm{C}_{\mathrm{r}}}{{ }^{30} \mathrm{C}_{\mathrm{r}-1}}=\frac{30-\mathrm{r}+1}{\mathrm{r}}=\frac{31-\mathrm{r}}{\mathrm{r}}\right) \\
& =\sum_{\mathrm{r}=1}^{30} \frac{(31-\mathrm{r}) 30!}{(\mathrm{r}-1)!(30-\mathrm{r})!} \\
& =30 \sum_{\mathrm{r}=1}^{30} \frac{(31-\mathrm{r}) 29!}{(\mathrm{r}-1)!(30-\mathrm{r})!} \\
& =30 \sum_{\mathrm{r}=1}^{30}(30-\mathrm{r}+1)^{29} \mathrm{C}_{30-\mathrm{r}} \\
& =30\left(\sum_{\mathrm{r}=1}^{30}(31-\mathrm{r})^{29} \mathrm{C}_{30-\mathrm{r}}+\sum_{\mathrm{r}=1}^{30}{ }^{29} \mathrm{C}_{30-\mathrm{r}}\right) \\
& =30\left(29 \times 2^{28}+2^{29}\right)=30(29+2) 2^{28} \\
& =15 \times 31 \times 2^{29} \\
& =465\left(2^{29}\right) \\
& \alpha=465
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2025 · hard)

If $\sum_\limits{r=0}^5 \frac{{ }^{11} C_{2 r+1}}{2 r+2}=\frac{\mathrm{m}}{\mathrm{n}}, \operatorname{gcd}(\mathrm{m}, \mathrm{n})=1$, then $\mathrm{m}-\mathrm{n}$ is equal to __________.


**Answer:** 2035

<details><summary>Solution</summary>

$\begin{aligned} & (1+x)^{11}={ }^{11} C_0+{ }^{11} C_1 x+{ }^{11} C_2 x^2+\cdots+{ }^{11} C_{11} x^{11} \\ & \int_0^1(1+x)^{11} d x=\int_0^1\left({ }^{11} C_0+{ }^{11} C_1 x+{ }^{11} C_2 x{ }^2+\cdots+{ }^{11} C_{11} x{ }^{11}\right) d x \\ & \left.\left.\frac{(1-x)^{12}}{12}\right]_0^1={ }^{11} C_{0 x}+\frac{{ }^{11} C_1 x^2}{2}+\frac{{ }^{11} C_2 x}{3}+\cdots+\frac{{ }^{11} C_{11} x^{12}}{12}\right]_0^1\end{aligned}$

$$\frac{2^{12}-1}{12}=C_0+\frac{C_1}{2}+\frac{C_2}{3}+\cdots+\frac{C_{11}}{12} \cdots$$ ........(1)

Now,

$$ \begin{aligned} & \int_{-1}^0(1+x)^{11} d x=\int_{-1}^0\left({ }^{11} C_0+{ }^{11} C_1 x+{ }^{11} C_2 x^2+\cdots+{ }^{11} C_{11} x^{11}\right) d x \\ & \left.\left.\frac{(1+x)^{12}}{12}\right]_{-1}^0={ }^{11} C_0 x+\frac{{ }^{11} C_1 x^2}{2}+\frac{{ }^{11} C_2 x^3}{3}+\cdots+\frac{{ }^{11} C_{11} x^{12}}{12}\right]_{-1}^0 \end{aligned} $$

$$\frac{1}{12}=C_0-\frac{C_1}{2}+\frac{C_2}{3} \cdots$$ …….(2)

$\begin{aligned} & \text { (1) }-(2) \\\\ & =\frac{2^{12}-2}{12}=2\left[\frac{C_1}{2}+\frac{C_3}{4}+\cdots\right] \\\\ & \Rightarrow \sum_{r=0}^5 \frac{C_{2 r+1}}{2 r+2}=\frac{2^{11}-1}{12}=\frac{2047}{12}=\frac{m}{n} \\\\ & =2047-12=2035\end{aligned}$

</details>

---

### Q42. (JEE MAIN 2024 · medium)

The sum of the coefficient of $$x^{2 / 3}$$ and $$x^{-2 / 5}$$ in the binomial expansion of $$\left(x^{2 / 3}+\frac{1}{2} x^{-2 / 5}\right)^9$$ is

A. 19/4
B. 69/16
C. 63/16
D. 21/4

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& T_{r+1}={ }^9 C_r\left(\frac{x^{-2 / 5}}{2}\right)^r\left(x^{2 / 3}\right)^{9-r} \\
& ={ }^9 C_r \frac{1}{2^r} x^{\frac{2}{3}(9-r)+\left(\frac{-2 r}{5}\right)} \\
& ={ }^9 C_r \cdot \frac{1}{2^r} \cdot x^{6-\frac{16 r}{15}}
\end{aligned}
$$

For coefficient of $$x^{2 / 3}$$

$$\begin{aligned}
& \Rightarrow 6-\frac{16 r}{15}=\frac{2}{3} \\
& \Rightarrow 90-16 r=10 \\
& \Rightarrow r=5
\end{aligned}$$

For coefficient of $$x^{-2 / 5}$$

$$\begin{aligned}
& \Rightarrow 6-\frac{16 r}{15}=\frac{-2}{5}\\
& \Rightarrow 90-16 r=-6 \\
& \Rightarrow r=6
\end{aligned}$$

Sum of coefficient of $$x^{2 / 3}$$ & $$x^{-2 / 5}$$

$$\begin{aligned}
& ={ }^9 C_5 \cdot \frac{1}{2^5}+{ }^9 C_6 \cdot \frac{1}{2^6} \\
& =\frac{9!}{5!4!}\left(\frac{1}{2^5}\right)+\frac{9!}{6!3!}\left(\frac{1}{2^6}\right)=\frac{21}{4}
\end{aligned}$$

</details>

---

### Q43. (JEE MAIN 2024 · hard)

The coefficient of $$x^{70}$$ in $$x^2(1+x)^{98}+x^3(1+x)^{97}+x^4(1+x)^{96}+\ldots+x^{54}(1+x)^{46}$$ is $${ }^{99} \mathrm{C}_{\mathrm{p}}-{ }^{46} \mathrm{C}_{\mathrm{q}}$$. Then a possible value of $$\mathrm{p}+\mathrm{q}$$ is :

A. 61
B. 83
C. 55
D. 68

**Answer:** B

<details><summary>Solution</summary>

$$x^2(1+x)^{98}+x^3(1+x)^{97}+\ldots+x^{54}(1+x)^{46}$$

It is a G.P. with first term $$=x^2(1+x)^{98}$$

and common ratio $$=\frac{x}{1+x}$$

sum of these term $$=x^2(1+x)^{98}\left(\frac{\left(\frac{x}{1+x}\right)^{53}-1}{\frac{x}{1+x}-1}\right)$$

$$=x^2(1+x)^{98}\left((1+x)-x^{53}(1+x)^{-52}\right)$$

![](https://app-content.cdn.examgoal.net/image/1lw38sytv/376c0654-e73d-4b44-b3e8-2fec8771109f/52a01a30-1035-11ef-b980-477f779c8c59/file-1lw38sytw.png)

$$\begin{aligned}
& ={ }^{99} \mathrm{C}_{68}-{ }^{46} \mathrm{C}_{15} \\
& \Rightarrow p=68, q=15 \\
& \Rightarrow p+q=83
\end{aligned}$$

</details>

---

### Q44. (JEE MAIN 2024 · medium)

If the term independent of $$x$$ in the expansion of $$\left(\sqrt{\mathrm{a}} x^2+\frac{1}{2 x^3}\right)^{10}$$ is 105 , then $$\mathrm{a}^2$$ is equal to :

A. 6
B. 4
C. 2
D. 9

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \left(\sqrt{a} x^2+\frac{1}{2 x^3}\right)^{10} \\
& T_{r+1}={ }^{10} C_r\left(\sqrt{a} x^2\right)^{10-r}\left(\frac{1}{2 x^3}\right)^r
\end{aligned}$$

Independent of $$x \Rightarrow 20-2 r-3 r=0$$

$$r=4$$

Independent of $$x$$ is $${ }^{10} C_4(\sqrt{a})^6\left(\frac{1}{2}\right)^4=105$$

$$\begin{gathered}
\frac{210}{2 \times 8} a^3=105 \\
\Rightarrow \quad a=2 \\
a^2=4
\end{gathered}$$

</details>

---

### Q45. (JEE MAIN 2024 · medium)

If the constant term in the expansion of $$\left(\frac{\sqrt[5]{3}}{x}+\frac{2 x}{\sqrt[3]{5}}\right)^{12}, x \neq 0$$, is $$\alpha \times 2^8 \times \sqrt[5]{3}$$, then $$25 \alpha$$ is equal to :

A. 724
B. 742
C. 693
D. 639

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \left(\frac{\sqrt[5]{3}}{x}+\frac{2 x}{\sqrt[5]{3}}\right)^{12} \\
& T_{r+1}={ }^{12} C r\left(\frac{\sqrt[5]{3}}{x}\right)^{12-r}\left(\frac{2 x}{\sqrt[3]{5}}\right)^r
\end{aligned}$$

For constant term $$-12+r+r=0$$

$$\begin{aligned}
& \Rightarrow \quad r=6 \\
& \therefore \quad \text { Constant term }={ }^{12} C_6 \frac{(3)^{\frac{6}{5}}}{(5)^{\frac{6}{3}}}(2)^6
\end{aligned}$$

$$\begin{aligned}
& ={ }^{12} C_6 \times \frac{2^6}{25} \times 3.3^{\frac{1}{5}} \\
& =\frac{231}{25} \times 2^8 \cdot 3^{\frac{1}{5}} \cdot 3 \\
& =\frac{693}{25} \cdot 2^8 \sqrt[5]{3} \\
& \therefore \quad \alpha=\frac{693}{25} \\
& 25 \alpha=693
\end{aligned}$$

</details>

---

### Q46. (JEE MAIN 2024 · medium)

If the coefficients of $$x^4, x^5$$ and $$x^6$$ in the expansion of $$(1+x)^n$$ are in the arithmetic progression, then the maximum value of $$n$$ is:

A. 28
B. 21
C. 7
D. 14

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& (1+x)^n={ }^n C_0+{ }^n C_1 x^1+{ }^n C_2 x^2+\ldots{ }^n C_n x^n \\
& { }^n C_4,{ }^n C_5 \&{ }^n C_6 \text { are in A.P. } \\
& { }^n C_5-{ }^n C_4={ }^n C_6-{ }^n C_5 \\
& \Rightarrow \frac{n!}{5!(n-5)!}-\frac{n!}{4!(n-4)!}=\frac{n!}{6!(n-6)!}-\frac{n!}{5!(n-5)!} \\
& \Rightarrow 30(n-9)(n-6)=5(n-4)(n-11) \\
& \Rightarrow 30 n^2-450 n+1620=5 n^2 \\
& \Rightarrow \frac{1}{n-5}\left[\frac{n-4-5}{5(n-4)}\right]=\frac{1}{5}\left[\frac{n-5-6}{6(n-5)}\right] \\
& \Rightarrow \frac{n-9}{5(n-4)}=\frac{1}{5}\left[\frac{n-11}{6}\right] \\
& \Rightarrow n^2-21 n+98=0 \\
& n_{\max }=14
\end{aligned}$$

</details>

---

### Q47. (JEE MAIN 2024 · medium)

The sum of all rational terms in the expansion of $$\left(2^{\frac{1}{5}}+5^{\frac{1}{3}}\right)^{15}$$ is equal to :

A. 633
B. 6131
C. 3133
D. 931

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& T_{r+1}={ }^{15} \mathrm{C}_r\left(2^{1 / 5}\right)^{15-r}\left(5^{1 / 3}\right)^r \\
& ={ }^{15} C_r 5^{r / 3} 2^{\left(3-\frac{r}{5}\right)}
\end{aligned}$$

For rational terms,

$$\frac{r}{3}$$ and $$\frac{r}{5}$$ must be integer

3 and 5 divide $$r \Rightarrow 15$$ divides $$r \Rightarrow r=0$$ and $$r=15$$

$${ }^{15} C_0 5^0 2^3+{ }^{15} C_{15} 5^5 2^{(0)}$$

$$\begin{aligned}
& =8+3125 \\
& =3133
\end{aligned}$$

</details>

---

### Q48. (JEE MAIN 2024 · medium)

Let $m$ and $n$ be the coefficients of seventh and thirteenth terms respectively

 in the expansion of $\left(\frac{1}{3} x^{\frac{1}{3}}+\frac{1}{2 x^{\frac{2}{3}}}\right)^{18}$. Then $\left(\frac{\mathrm{n}}{\mathrm{m}}\right)^{\frac{1}{3}}$ is :

A. $\frac{1}{9}$
B. $\frac{1}{4}$
C. $\frac{4}{9}$
D. $\frac{9}{4}$

**Answer:** D

<details><summary>Solution</summary>

$\begin{aligned} & \mathrm{t}_7={ }^{18} \mathrm{C}_6\left(\frac{\mathrm{x}^{\frac{1}{3}}}{3}\right)^{12}\left(\frac{\mathrm{x}^{\frac{-2}{3}}}{2}\right)^6={ }^{18} \mathrm{C}_6 \frac{1}{(3)^{12}} \cdot \frac{1}{2^6} \\\\ & \mathrm{t}_{13}={ }^{18} \mathrm{C}_{12}\left(\frac{\mathrm{x}^{\frac{1}{3}}}{3}\right)^6\left(\frac{\mathrm{x}^{\frac{-2}{3}}}{2}\right)^{12}={ }^{18} \mathrm{C}_{12} \frac{1}{(3)^6} \cdot \frac{1}{2^{12}} \cdot \mathrm{x}^{-6}\end{aligned}$

$$ \therefore $$ $m={ }^{18} C_6\left(\frac{1}{3}\right)^{12}\left(\frac{1}{2}\right)^6$

$n={ }^{18} C_{12}\left(\frac{1}{3}\right)^6\left(\frac{1}{2}\right)^{12}$

$\begin{aligned}\left(\frac{m}{n}\right)^{\frac{1}{3}} & =\left(\frac{{ }^{18} C_6\left(\frac{1}{3}\right)^{12}\left(\frac{1}{2}\right)^6}{{ }^{18} C_{12}\left(\frac{1}{3}\right)^6\left(\frac{1}{2}\right)^{12}}\right)^{\frac{1}{3}} \\\\ & =\left(\frac{\left(\frac{1}{3}\right)^6}{\left(\frac{1}{2}\right)^6}\right)^{\frac{1}{3}}=\left(\left(\frac{2}{3}\right)^6\right)^{\frac{1}{3}}=\frac{4}{9}\end{aligned}$

$\therefore\left(\frac{n}{m}\right)^{\frac{1}{3}}=\frac{9}{4}$

</details>

---

### Q49. (JEE MAIN 2024 · medium)

Let $$a$$ be the sum of all coefficients in the expansion of $$\left(1-2 x+2 x^2\right)^{2023}\left(3-4 x^2+2 x^3\right)^{2024}$$ and $$b=\lim _\limits{x \rightarrow 0}\left(\frac{\int_0^x \frac{\log (1+t)}{t^{2024}+1} d t}{x^2}\right)$$. If the equation $$c x^2+d x+e=0$$ and $$2 b x^2+a x+4=0$$ have a common root, where $$c, d, e \in \mathbb{R}$$, then $$\mathrm{d}: \mathrm{c}:$$ e equals

A. $$2: 1: 4$$
B. $$1: 1: 4$$
C. $$1: 2: 4$$
D. $$4: 1: 4$$

**Answer:** B

<details><summary>Solution</summary>

Put $$x=1$$

$$\therefore \mathrm{a}=1$$

$$\mathrm{b}=\lim _\limits{\mathrm{x} \rightarrow 0} \frac{\int_\limits0^{\mathrm{x}} \frac{\ln (1+\mathrm{t})}{1+\mathrm{t}^{2024}} \mathrm{dt}}{\mathrm{x}^2}$$

Using L' HOPITAL Rule

$$\mathrm{b}=\lim _\limits{\mathrm{x} \rightarrow 0} \frac{\ln (1+\mathrm{x})}{\left(1+\mathrm{x}^{2024}\right)} \times \frac{1}{2 \mathrm{x}}=\frac{1}{2}$$

Now, $$\mathrm{cx}^2+\mathrm{dx}+\mathrm{e}=0, \mathrm{x}^2+\mathrm{x}+4=0$$

$$(\mathrm{D}$$\therefore \frac{\mathrm{c}}{1}=\frac{\mathrm{d}}{1}=\frac{\mathrm{e}}{4}$$

</details>

---

### Q50. (JEE MAIN 2024 · medium)

Suppose $$2-p, p, 2-\alpha, \alpha$$ are the coefficients of four consecutive terms in the expansion of $$(1+x)^n$$. Then the value of $$p^2-\alpha^2+6 \alpha+2 p$$ equals

A. 8
B. 4
C. 6
D. 10

**Answer:** A

<details><summary>Solution</summary>

$$2-p, p, 2-\alpha, \alpha$$

Binomial coefficients are

$$\begin{aligned}
& { }^n C_r,{ }^n C_{r+1},{ }^n C_{r+2},{ }^n C_{r+3} \text { respectively } \\
\Rightarrow \quad & { }^n C_r+{ }^n C_{r+1}=2 \\
\Rightarrow \quad & { }^{n+1} C_{r+1}=2 \quad \ldots . .(1)
\end{aligned}$$

Also, $${ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}+2}+{ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}+3}=2$$

$$\Rightarrow \quad{ }^{n+1} C_{r+3}=2$$ $$\quad\text{..... (2)}$$

From (1) and (2)

$$\begin{aligned}
& { }^{n+1} C_{r+1}={ }^{n+1} C_{r+3} \\
& \Rightarrow \quad 2 \mathrm{r}+4=\mathrm{n}+1 \\
& \mathrm{n}=2 \mathrm{r}+3 \\
& { }^{2 \mathrm{r}+4} \mathrm{C}_{\mathrm{r}+1}=2 \\
\end{aligned}$$

Data Inconsistent

</details>

---

### Q51. (JEE MAIN 2024 · medium)

${ }^{n-1} C_r=\left(k^2-8\right){ }^n C_{r+1}$ if and only if  :

A. $2 \sqrt{2}<\mathrm{k}<2 \sqrt{3}$
B. $2 \sqrt{2}<\mathrm{k} \leq 3$
C. $2 \sqrt{3}<\mathrm{k}<3 \sqrt{3}$
D. $2 \sqrt{3}<\mathrm{k} \leq 3 \sqrt{2}$

**Answer:** B

<details><summary>Solution</summary>

$${ }^{\mathrm{n}-1} \mathrm{C}_{\mathrm{r}}=(\mathrm{k}^2-8){ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}+1}$$

$$\underbrace{\mathrm{r}+1 \geq 0, \quad \mathrm{r} \geq 0}_{\mathrm{r} \geq 0}$$

$$\begin{aligned}
& \frac{{ }^{n-1} C_r}{{ }^n C_{r+1}}=k^2-8 \\
& \frac{r+1}{n}=k^2-8 \\
& \Rightarrow k^2-8>0 \\
& (k-2 \sqrt{2})(k+2 \sqrt{2})>0
\end{aligned}$$

$$\mathrm{k} \in(-\infty,-2 \sqrt{2}) \cup(2 \sqrt{2}, \infty)\quad \text{.... (I)}$$

$$\begin{aligned}
\therefore & \mathrm{n} \geq \mathrm{r}+1, \frac{\mathrm{r}+1}{\mathrm{n}} \leq 1 \\
\Rightarrow & \mathrm{k}^2-8 \leq 1 \\
& \mathrm{k}^2-9 \leq 0 \\
& -3 \leq \mathrm{k} \leq 3 \quad \text{.... (II)}
\end{aligned}$$

From equation (I) and (II) we get

$$\mathrm{k} \in[-3,-2 \sqrt{2}) \cup(2 \sqrt{2}, 3]$$

</details>

---

### Q52. (JEE MAIN 2024 · easy)

If A denotes the sum of all the coefficients in the expansion of $\left(1-3 x+10 x^2\right)^{\mathrm{n}}$ and B denotes the sum of all the coefficients in the expansion of $\left(1+x^2\right)^n$, then :

A. $\mathrm{B}=\mathrm{A}^3$
B. $3 \mathrm{A}=\mathrm{B}$
C. $A=3 B$
D. $\mathrm{A}=\mathrm{B}^3$

**Answer:** D

<details><summary>Solution</summary>

Sum of coefficients in the expansion of $$\left(1-3 \mathrm{x}+10 \mathrm{x}^2\right)^{\mathrm{n}}=\mathrm{A}$$

then $$A=(1-3+10)^n=8^n$$ (put $$x=1$$)
and sum of coefficients in the expansion of

$$\begin{aligned}
& \left(1+x^2\right)^n=B \\
& \text { then } B=(1+1)^n=2^n \\
& A=B^3
\end{aligned}$$

</details>

---

### Q53. (JEE MAIN 2024 · medium)

The remainder when $$428^{2024}$$ is divided by 21 is __________.


**Answer:** 1

<details><summary>Solution</summary>

$$\begin{aligned}
& 428=21 \times 20+8 \\
\Rightarrow \quad & (428)^{2024} \equiv(20 \times 21+8)^{2024} \equiv 8^{2024}(\bmod 21) \\
& 8^2=21 \times 3+1 \\
& 8^{2024}=(21 \times 3+1)^{1012} \\
\Rightarrow \quad & 8^{2024} \equiv(21 \times 3+1)^{1012}(\bmod 21) \\
& \equiv 1^{2012}(\bmod 21) \\
& 428^{2024} \equiv 1(\bmod 21)
\end{aligned}$$

</details>

---

### Q54. (JEE MAIN 2024 · medium)

If the second, third and fourth terms in the expansion of $$(x+y)^n$$ are 135, 30 and $$\frac{10}{3}$$, respectively, then $$6\left(n^3+x^2+y\right)$$ is equal to __________.


**Answer:** 806

<details><summary>Solution</summary>

$$\begin{aligned}
& T_2={ }^n C_1 y^1 \cdot x^{n-1}=135 \\
& T_3={ }^n C_2 y^2 \cdot x^{n-2}=30 \\
& T_4={ }^n C_3 y^3 x^{n-3}=\frac{10}{3}
\end{aligned}$$

$$\begin{aligned}
\Rightarrow \frac{135}{30} & =\left(\frac{x}{y}\right) \frac{n \cdot 2}{n(n-1)}=\left(\frac{2}{n-1}\right)\left(\frac{x}{y}\right) \quad \text{... (i)}\\
\frac{30}{\frac{10}{3}} & =\frac{n(n-1)}{2} \frac{3!}{n(n-1)(n-2)}\left(\frac{x}{y}\right) \\
9 & =\left(\frac{3}{n-2}\right)\left(\frac{x}{y}\right)
\end{aligned}$$

$$\begin{aligned}
\Rightarrow & 3(n-2)=\frac{135}{60}(n-1) \Rightarrow n=5 \\
\Rightarrow & x=9 y \quad \text{.... (i)}\\
& y \cdot x^4=27 \Rightarrow \frac{x}{9} \cdot x^4=3^3 \\
\Rightarrow & x^5=3^5 \Rightarrow x=3 y=\frac{1}{3} \\
\Rightarrow & 6\left(5^3+3^2+\frac{1}{3}\right)=6\left(125+9+\frac{1}{3}\right)
\end{aligned}$$

$$=6(134)+2=806$$

</details>

---

### Q55. (JEE MAIN 2024 · medium)

If the constant term in the expansion of $$\left(1+2 x-3 x^3\right)\left(\frac{3}{2} x^2-\frac{1}{3 x}\right)^9$$ is $$\mathrm{p}$$, then $$108 \mathrm{p}$$ is equal to ________.


**Answer:** 54

<details><summary>Solution</summary>

$$\text { General term of }\left(\frac{3}{2} x^2-\frac{1}{3 x}\right)^9$$

$$T_{r+1}={ }^9 C_r\left(\frac{3}{2} x^2\right)^{9-r}\left(-\frac{1}{3 x}\right)^r={ }^9 C_r(-1)^r 3^{9-2 r} 2^{r-9} x^{18-35}$$

Constant term in expansion of $$\left(1+2 x-3 x^3\right)$$

$$\begin{aligned}
& \left(\frac{3}{2} x^2-\frac{1}{3 x}\right)^9 \\
& =T_7-3 T_8={ }^9 C_6 3^{-3} \cdot 2^{-3}+3{ }^9 C_7 \cdot 3^{-5} \cdot 2^{-2} \\
& =\frac{3 \times 4 \times 7}{3^3 \cdot 2^3}+\frac{3 \times 9 \times 4}{3^5 \times 2^2}= \\
& p=\frac{42+12}{108}=\frac{54}{108} \\
& 108 p=54
\end{aligned}$$

</details>

---

### Q56. (JEE MAIN 2024 · hard)

Let $$a=1+\frac{{ }^2 \mathrm{C}_2}{3 !}+\frac{{ }^3 \mathrm{C}_2}{4 !}+\frac{{ }^4 \mathrm{C}_2}{5 !}+...., \mathrm{b}=1+\frac{{ }^1 \mathrm{C}_0+{ }^1 \mathrm{C}_1}{1 !}+\frac{{ }^2 \mathrm{C}_0+{ }^2 \mathrm{C}_1+{ }^2 \mathrm{C}_2}{2 !}+\frac{{ }^3 \mathrm{C}_0+{ }^3 \mathrm{C}_1+{ }^3 \mathrm{C}_2+{ }^3 \mathrm{C}_3}{3 !}+....$$ Then $$\frac{2 b}{a^2}$$ is equal to _________.


**Answer:** 8

<details><summary>Solution</summary>

$$\begin{aligned}
& a=1+\frac{{ }^2 C_2}{3!}+\frac{{ }^3 C_2}{4!}+\frac{{ }^4 C_2}{5!}+\ldots \\
& b=1+\frac{{ }^1 C_0+{ }^1 C_1}{1!}+\frac{{ }^2 C_0+{ }^2 C_1+{ }^2 C_2}{2!}+\ldots \\
& b=1+\frac{2}{1!}+\frac{2^2}{2!}+\frac{2}{3!}+\ldots=e^2
\end{aligned}$$

Using $$e^x=1+\frac{x}{1!}+\frac{x^2}{2!}+\frac{x}{3!}+\ldots$$

$$\begin{aligned}
a= & 1+\sum_{r=2}^{\infty} \frac{{ }^r C_2}{(r+1)!}=1+\sum_{r=2} \frac{r(r-1)}{2(r+1)!} \\
& =1+\frac{1}{2} \sum_{r=2}^{\infty} \frac{(r+1) r-2 r}{(r+1)!} \\
& =1+\frac{1}{2} \sum_{r=2}^{\infty} \frac{1}{(r-1)!}-\frac{1}{2} \sum_{r=2} \frac{2 r}{(r+1)!} \\
& =1+\frac{1}{2}\left(\frac{1}{1!}+\frac{1}{2!}+\ldots\right)-\sum_{r=2}^{\infty} \frac{(r+1)-1}{(r+1)!} \\
& =1+\frac{1}{2}(e-1)-\sum_{r=2}^{\infty} \frac{1}{r!}+\sum_{r=2} \frac{1}{(r+1)!} \\
& =1+\frac{1}{2}(e-1)-\left(e-\frac{1}{1!}-\frac{1}{0!}\right)+\left(e-\frac{1}{1!}-\frac{1}{0!}-\frac{1}{2!}\right) \\
& =1+\frac{e}{2}-\frac{1}{2}-e+2+e-2-\frac{1}{2}=\frac{e}{2} \\
\Rightarrow & \frac{2 b}{a^2}=\frac{2}{\frac{e^2}{4}} 8
\end{aligned}$$

</details>

---

### Q57. (JEE MAIN 2024 · hard)

If the Coefficient of $x^{30}$ in the expansion of $\left(1+\frac{1}{x}\right)^6\left(1+x^2\right)^7\left(1-x^3\right)^8 ; x \neq 0$ is $\alpha$, then $|\alpha|$ equals ___________.


**Answer:** 678

<details><summary>Solution</summary>

$\begin{aligned} & \text { Coefficient of } x^{30} \text { in } \frac{(1+x)^6\left(1+x^2\right)^7\left(1-x^3\right)^8}{x^6} \\\\ & \Rightarrow \text { Coefficient of } x^{36} \text { in }(1+x)^6\left(1+x^2\right)^7\left(1-x^3\right)^8 \\\\ & \Rightarrow \text { General term }={ }^6 C_{r_1}{ }^7 C_{r_2}{ }^8 C_{r_3}(-1)^{r_3} x^{r_1+2 r_2+3 r_3} \\\\ & \Rightarrow r_1+2 r_2+3 r_3=36\end{aligned}$

$$
\text { Case-I : } \begin{array}{|c|c|c|}
\hline \mathrm{r}_1 & \mathrm{r}_2 & \mathrm{r}_3 \\
\hline 0 & 6 & 8 \\
\hline 2 & 5 & 8 \\
\hline 4 & 4 & 8 \\
\hline 6 & 3 & 8 \\
\hline
\end{array}
$$

$r_1+2 r_2=12 \quad\left(\right.$ Taking $\left.r_3=8\right)$

$$
\begin{aligned}
&\text { Case-II :}\\\\
&\begin{array}{|l|l|l|}
\hline r_1 & r_2 & r_3 \\
\hline 1 & 7 & 7 \\
\hline 3 & 6 & 7 \\
\hline 5 & 5 & 7 \\
\hline
\end{array}
\end{aligned}
$$

$r_1+2 r_2=15\left(\right.$ Taking $\left.r_3=7\right)$

$$
\begin{aligned}
&\text { Case-III : }\\\\
&\begin{array}{|l|l|l|}
\hline r_1 & r_2 & r_3 \\
\hline 4 & 7 & 6 \\
\hline 6 & 6 & 6 \\
\hline
\end{array}
\end{aligned}
$$

$\begin{aligned} & \text { Coefficient}=7+(15 \times 21)+(15 \times 35)+(35) \\\\ & -(6 \times 8)-(20 \times 7 \times 8)-(6 \times 21 \times 8)+(15 \times 28) \\\\ & +(7 \times 28)=-678=\alpha \\\\ & |\alpha|=678\end{aligned}$

</details>

---

### Q58. (JEE MAIN 2024 · hard)

Let the coefficient of $$x^r$$ in the expansion of $$(x+3)^{n-1}+(x+3)^{n-2}(x+2)+(x+3)^{n-3}(x+2)^2+\ldots \ldots \ldots .+(x+2)^{n-1}$$ be $$\alpha_r$$. If $$\sum_\limits{r=0}^n \alpha_r=\beta^n-\gamma^n, \beta, \gamma \in \mathbb{N}$$, then the value of $$\beta^2+\gamma^2$$ equals _________.


**Answer:** 25

<details><summary>Solution</summary>

$$\begin{aligned}
& (x+3)^{n-1}+(x+3)^{n-2}(x+2)+(x+3)^{n-3} \\
& (x+2)^2+\ldots \ldots .+(x+2)^{n-1} \\
& \sum \alpha_r=4^{n-1}+4^{n-2} \times 3+4^{n-3} \times 3^2 \ldots \ldots+3^{n-1} \\
& =4^{n-1}\left[1+\frac{3}{4}+\left(\frac{3}{4}\right)^2 \ldots .+\left(\frac{3}{4}\right)^{n-1}\right] \\
& =4^{n-1} \times \frac{1-\left(\frac{3}{4}\right)^n}{1-\frac{3}{4}} \\
& =4^n-3^n=\beta^n-\gamma^n \\
& \beta=4, \gamma=3 \\
& \beta^2+\gamma^2=16+9=25
\end{aligned}$$

</details>

---

### Q59. (JEE MAIN 2024 · hard)

In the expansion of $$(1+x)\left(1-x^2\right)\left(1+\frac{3}{x}+\frac{3}{x^2}+\frac{1}{x^3}\right)^5, x \neq 0$$, the sum of the coefficients of $x^3$ and $$x^{-13}$$ is equal to __________.


**Answer:** 118

<details><summary>Solution</summary>

$$\begin{aligned}
& (1+x)\left(1-x^2\right)\left(1+\frac{3}{x}+\frac{3}{x^2}+\frac{1}{x^3}\right)^5 \\
& =(1+x)\left(1-x^2\right)\left(\left(1+\frac{1}{x}\right)^3\right)^5 \\
& =\frac{(1+x)^2(1-x)(1+x)^{15}}{x^{15}} \\
& =\frac{(1+x)^{17}-x(1+x)^{17}}{x^{15}}
\end{aligned}$$

$$=\operatorname{coeff}\left(\mathrm{x}^3\right)$$ in the expansion $$\approx \operatorname{coeff}\left(\mathrm{x}^{18}\right)$$ in

$$\begin{aligned}
& (1+x)^{17}-x(1+x)^{17} \\
& =0-1 \\
& =-1
\end{aligned}$$

$$\operatorname{coeff}\left(\mathrm{x}^{-13}\right)$$ in the expansion $$\approx \operatorname{coeff}\left(\mathrm{x}^2\right)$$ in

$$\begin{aligned}
& (1+x)^{17}-x(1+x)^{17} \\
& =\left(\begin{array}{c}
17 \\
2
\end{array}\right)-\left(\begin{array}{c}
17 \\
1
\end{array}\right) \\
& =17 \times 8-17 \\
& =17 \times 7 \\
& =119
\end{aligned}$$

Hence Answer $$=119-1=118$$

</details>

---

### Q60. (JEE MAIN 2024 · hard)

Let $$\alpha=\sum_\limits{k=0}^n\left(\frac{\left({ }^n C_k\right)^2}{k+1}\right)$$ and $$\beta=\sum_\limits{k=0}^{n-1}\left(\frac{{ }^n C_k{ }^n C_{k+1}}{k+2}\right)$$ If $$5 \alpha=6 \beta$$, then $$n$$ equals _______.


**Answer:** 10

<details><summary>Solution</summary>

$$\begin{aligned}
\alpha= & \sum_{k=0}^n \frac{{ }^n C_k \cdot{ }^n C_k}{k+1} \cdot \frac{n+1}{n+1} \\
& =\frac{1}{n+1} \sum_{k=0}^n{ }^{n+1} C_{k+1} \cdot{ }^n C_{n-k} \\
\alpha & =\frac{1}{n+1} \cdot{ }^{2 n+1} C_{n+1} \\
\beta & =\sum_{k=0}^{n-1} C_k \cdot \frac{{ }^n C_{k+1}}{k+2} \frac{n+1}{n+1} \\
& \frac{1}{n+1} \sum_{k=0}^{n-1}{ }^n C_{n-k} \cdot{ }^{n+1} C_{k+2} \\
& =\frac{1}{n+1} \cdot{ }^{2 n+1} C_{n+2} \\
\frac{\beta}{\alpha} & =\frac{2 n+1}{2 n+1} C_{n+2} \\
\frac{\beta}{\alpha} & =\frac{2 n+1-(n+2)+1}{n+2}=\frac{5}{6} \\
n & =10
\end{aligned}$$

</details>

---

### Q61. (JEE MAIN 2024 · medium)

$$\text { Number of integral terms in the expansion of }\left\{7^{\left(\frac{1}{2}\right)}+11^{\left(\frac{1}{6}\right)}\right\}^{824} \text { is equal to _________. }$$


**Answer:** 138

<details><summary>Solution</summary>

General term in expansion of $$\left((7)^{1 / 2}+(11)^{1 / 6}\right)^{824}$$ is $$\mathrm{t}_{\mathrm{r}+1}={ }^{824} \mathrm{C}_{\mathrm{r}}(7)^{\frac{824-\mathrm{r}}{2}}(11)^{\mathrm{r} / 6}$$

For integral term, $$r$$ must be multiple of 6.

Hence $$r=0,6,12, ....... 822$$

</details>

---

### Q62. (JEE MAIN 2024 · easy)

Remainder when $$64^{32^{32}}$$ is divided by 9 is equal to ________.


**Answer:** 1

<details><summary>Solution</summary>

Let $$32^{32}=\mathrm{t}$$

$$\begin{aligned}
& 64^{32^{32}}=64^t=8^{2 t}=(9-1)^{2 t} \\
& =9 \mathrm{k}+1
\end{aligned}$$

Hence remainder $$=1$$

</details>

---

### Q63. (JEE MAIN 2024 · medium)

$$\text { If } \frac{{ }^{11} C_1}{2}+\frac{{ }^{11} C_2}{3}+\ldots+\frac{{ }^{11} C_9}{10}=\frac{n}{m} \text { with } \operatorname{gcd}(n, m)=1 \text {, then } n+m \text { is equal to }$$ _______.


**Answer:** 2041

<details><summary>Solution</summary>

$$\begin{aligned}
& \sum_{\mathrm{r}=1}^9 \frac{{ }^{11} \mathrm{C}_{\mathrm{r}}}{\mathrm{r}+1} \\
& =\frac{1}{12} \sum_{\mathrm{r}=1}^9{ }^{12} \mathrm{C}_{\mathrm{r}+1} \\
& =\frac{1}{12}\left[2^{12}-26\right]=\frac{2035}{6} \\
& \therefore \mathrm{m}+\mathrm{n}=2041
\end{aligned}$$

</details>

---

### Q64. (JEE MAIN 2024 · medium)

The coefficient of $$x^{2012}$$ in the expansion of $$(1-x)^{2008}\left(1+x+x^2\right)^{2007}$$ is equal to _________.


**Answer:** 0

<details><summary>Solution</summary>

$$\begin{aligned}
& (1-x)(1-x)^{2007}\left(1+x+x^2\right)^{2007} \\
& (1-x)\left(1-x^3\right)^{2007} \\
& (1-x)\left({ }^{2007} C_0-{ }^{2007} C_1\left(x^3\right)+\ldots \ldots .\right)
\end{aligned}$$

General term

$$\begin{aligned}
& (1-x)\left((-1)^r{ }^{2007} C_r x^{3 r}\right) \\
& (-1)^{r 2007} C_r x^{3 r}-(-1)^{r 2007} C_r x^{3 r+1} \\
& 3 r=2012 \\
& r \neq \frac{2012}{3} \\
& 3 r+1=2012 \\
& 3 r=2011 \\
& r \neq \frac{2011}{3}
\end{aligned}$$

Hence there is no term containing $$\mathrm{x}^{2012}$$.

So coefficient of $$\mathrm{x}^{2012}=0$$

</details>

---

### Q65. (JEE MAIN 2023 · medium)

Let $\left(a+b x+c x^{2}\right)^{10}=\sum\limits_{i=0}^{20} p_{i} x^{i}, a, b, c \in \mathbb{N}$.

 If $p_{1}=20$ and $p_{2}=210$, then

$2(a+b+c)$ is equal to :

A. 15
B. 8
C. 6
D. 12

**Answer:** D

<details><summary>Solution</summary>

We are given that $\left(a+bx+cx^2\right)^{10} = \sum_{i=0}^{20} p_i x^i$, and we are given that $p_1 = 20$ and $p_2 = 210$.

 We need to find the value of $2(a+b+c)$.

Using the multinomial theorem, we can express the expansion of $(a + bx + cx^2)^{10}$ as follows:

$$
\sum\limits_{k_1+k_2+k_3=10} {{10!} \over {{k_1}!{k_2}!{k_3}!}} a^{k_1} (bx)^{k_2} (cx^2)^{k_3}
$$

Now we need to find the coefficients of $x^1$ and $x^2$ in the expansion:

For $x^1$ term, we have:

$$
k_2 = 1, k_1 = 9, k_3 = 0
$$

So,

$$
p_1 = {{10!} \over {9!1!0!}} a^9 b^1 = 10a^9 b
$$

For $x^2$ term, there are two possibilities:

$$
k_2 = 2, k_1 = 8, k_3 = 0 \quad \text{and} \quad k_2 = 0, k_1 = 9, k_3 = 1
$$

So,

$$
p_2 = {{10!} \over {8!2!0!}} a^8 b^2 + {{10!} \over {9!0!1!}} a^9 c = 45a^8 b^2 + 10a^9 c
$$

Now we are given $p_1 = 20$ and $p_2 = 210$. So,
$$
10a^9 b = 20 \implies a^9 b = 2
$$

and $$
45a^8 b^2 + 10a^9 c = 210
$$

Now, divide the second equation by $a^8$:
$$
45b^2 + 10ac = 210
$$

We know that $a^9 b = 2$. Taking the $9^{th}$ root of both sides:
$$
ab = \sqrt[9]{2}
$$

Now, let $k = ab = \sqrt[9]{2}$. We can rewrite the equation for $x^2$ term as:
$$
45k^2 + 10k^9 = 210
$$

From the equation $ab = k = \sqrt[9]{2}$, we know that $a$ and $b$ are positive integers. Thus, $k = 2$ (as both $a$ and $b$ must be factors of 2). Now we have:

$$
a+b = 2
$$

and from the equation $a^9 b = 2$, we get $a = 1, b = 2$ or vice versa. 

Now we need to find the value of $c$. We can use the equation for the $x^2$ term again:

$$
45a^8 b^2 + 10a^9 c = 210
$$

Using $a=1$ and $b=2$, we get:

$$
45(1)^8 (2)^2 + 10(1)^9 c = 210 \implies 180 + 10c = 210 \implies c = 3
$$

So, $a=1$, $b=2$, and $c=3$. Now, we need to find the value of $2(a+b+c)$:

$$
2(a+b+c) = 2(1+2+3) = 2(6) = 12
$$

Therefore, the answer is $\boxed{12}$.

</details>

---

### Q66. (JEE MAIN 2023 · easy)

The coefficient of $$x^{5}$$ in the expansion of $$\left(2 x^{3}-\frac{1}{3 x^{2}}\right)^{5}$$ is :

A. $$\frac{26}{3}$$
B. $$\frac{80}{9}$$
C. 9
D. 8

**Answer:** B

<details><summary>Solution</summary>

Given, $$\left(2 x^{3}-\frac{1}{3 x^{2}}\right)^{5}$$

General term,

$$
\begin{aligned}
& T_{r+1}={ }^5 C_r\left(2 x^3\right)^{5-r}\left(\frac{-1}{3 x^2}\right)^r={ }^5 C_r \frac{(2)^{5-r}}{(-3)^r}(x)^{15-5 r} \\\\
& \therefore 15-5 \mathrm{r}=5 \\\\
& \therefore \mathrm{r}=2 \\\\
& T_3=10\left(\frac{8}{9}\right) x^5
\end{aligned}
$$

So, coefficient is $\frac{80}{9}$.

</details>

---

### Q67. (JEE MAIN 2023 · easy)

Fractional part of the number $$\frac{4^{2022}}{15}$$ is equal to

A. $$\frac{8}{15}$$
B. $$\frac{4}{15}$$
C. $$\frac{1}{15}$$
D. $$\frac{14}{15}$$

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \left\{\frac{4^{2022}}{15}\right\}=\left\{\frac{2^{4044}}{15}\right\} \\\\
& =\left\{\frac{(1+15)^{1011}}{15}\right\} \\\\
& =\frac{1}{15}
\end{aligned}
$$

</details>

---

### Q68. (JEE MAIN 2023 · medium)

If $$\frac{1}{n+1}{ }^{n} \mathrm{C}_{n}+\frac{1}{n}{ }^{n} \mathrm{C}_{n-1}+\ldots+\frac{1}{2}{ }^{n} \mathrm{C}_{1}+{ }^{n} \mathrm{C}_{0}=\frac{1023}{10}$$ then $$n$$ is equal to :

A. 9
B. 6
C. 7
D. 8

**Answer:** A

<details><summary>Solution</summary>

$$\frac{1}{n+1}{ }^{n} \mathrm{C}_{n}+\frac{1}{n}{ }^{n} \mathrm{C}_{n-1}+\ldots+\frac{1}{2}{ }^{n} \mathrm{C}_{1}+{ }^{n} \mathrm{C}_{0}=\frac{1023}{10}$$

$$
\begin{aligned}
& \Rightarrow \sum_{r=0}^n \frac{1}{r+1}{ }^n C_r=\frac{1023}{10} \\\\
& \quad\left( \because{ }^{n+1} C_{r+1}=\frac{n+1}{r+1}{ }^n C_r\right) \\\\
& \Rightarrow \sum_{r=0}^n \frac{1}{n+1}{ }^{n+1} C_{r+1}=\frac{1023}{10} \\\\
& \Rightarrow \frac{1}{n+1}\left[{ }^{n+1} C_1+{ }^{n+1} C_2+\ldots+{ }^{n+1} C_{n+1}\right]=\frac{1023}{10} \\\\
& \Rightarrow \frac{2^{n+1}-1}{n+1}=\frac{1023}{10}=\frac{2^{10}-1}{10} \\\\
& \Rightarrow n+1=10 \\\\
& \Rightarrow n=9
\end{aligned}
$$

</details>

---

### Q69. (JEE MAIN 2023 · medium)

The sum, of the coefficients of the first 50 terms in the binomial expansion of $$(1-x)^{100}$$, is equal to

A. $${ }^{99} \mathrm{C}_{49}$$
B. $${ }^{101} \mathrm{C}_{50}$$
C. $$-{ }^{99} \mathrm{C}_{49}$$
D. $$-{ }^{101} \mathrm{C}_{50}$$

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \left({ }^{100} C_0-{ }^{100} C_1+{ }^{100} C_2-\ldots . .{ }^{100} C_{49}\right)+{ }^{100} C_{50} \\\\
& +\left(-{ }^{100} C_{51}+{ }^{100} C_{52}-\ldots .+{ }^{100} C_{100}\right)=0 \\\\
& \lambda_1+{ }^{100} C_{50}+\lambda_2=0 \\\\
& \lambda_1=-\frac{1}{2}{ }^{100} C_{50} \quad\left(\because \lambda_1=\lambda_2\right) \\\\
& =-{ }^{99} C_{49}
\end{aligned}
$$

</details>

---

### Q70. (JEE MAIN 2023 · medium)

The sum of the coefficients of three consecutive terms in the binomial expansion of $$(1+\mathrm{x})^{\mathrm{n}+2}$$, which are in the ratio $$1: 3: 5$$, is equal to :

A. 63
B. 92
C. 25
D. 41

**Answer:** A

<details><summary>Solution</summary>

The problem asks for the sum of the coefficients of three consecutive terms in the binomial expansion of $(1+x)^{n+2}$, which are in the ratio 1 : 3 : 5. 

Given that the ratios of the coefficients are 1:3:5, we let the terms be $T_r$, $T_{r+1}$, and $T_{r+2}$. The coefficients of these terms are ${ }^{n+2} C_{r-1}$, ${ }^{n+2} C_{r}$, and ${ }^{n+2} C_{r+1}$, respectively. 

$$
\begin{aligned}
& \frac{T_{r+1}}{T_r}=\frac{{ }^{n+2} C_r}{{ }^{n+2} C_{r-1}}=\frac{n+2-r+1}{r}=\frac{n+3-r}{r}=3 \\\\
& n-4 r+3=0 ......(1) \\\\
& \frac{T_{r+2}}{T_{r+1}}=\frac{{ }^{n+2} C_{r+1}}{{ }^{n+2} C_r}=\frac{(n+2)-(r+1)+1}{r+1}=\frac{n-r+2}{r+1}=\frac{5}{3} \\\\
& 3 n-8 r+1=0 ......(2)
\end{aligned}
$$

By solving (1) and (2), we get

$\Rightarrow n=5, r=2$

$$
\begin{aligned}
T_r+T_{r+1}+T_{r+2} & ={ }^7 C_1+{ }^7 C_2+{ }^7 C_3 \\\\
& =7+21+35=63
\end{aligned}
$$

</details>

---

### Q71. (JEE MAIN 2023 · hard)

If the $$1011^{\text {th }}$$ term from the end in the binominal expansion of $$\left(\frac{4 x}{5}-\frac{5}{2 x}\right)^{2022}$$ is 1024 times $$1011^{\text {th }}$$R term from the beginning, then $$|x|$$ is equal to

A. $$
\frac{5}{16}
$$
B. 8
C. 12
D. 15

**Answer:** A

<details><summary>Solution</summary>

$\mathrm{T}_{1011}$ from beginning $=\mathrm{T}_{1010+1}$

$$
={ }^{2022} \mathrm{C}_{1010}\left(\frac{4 \mathrm{x}}{5}\right)^{1012}\left(\frac{-5}{2 \mathrm{x}}\right)^{1010}
$$

$\mathrm{T}_{1011}$ from end

$$
={ }^{2022} \mathrm{C}_{1010}\left(\frac{-5}{2 \mathrm{x}}\right)^{1012}\left(\frac{4 \mathrm{x}}{5}\right)^{1010}
$$

$$
\begin{aligned}
& \text { Given : }{ }^{2022} \mathrm{C}_{1010}\left(\frac{-5}{2 \mathrm{x}}\right)^{1012}\left(\frac{4 \mathrm{x}}{5}\right)^{1010} \\\\
& =2^{10} \cdot{ }^{2022} \mathrm{C}_{1010}\left(\frac{-5}{2 \mathrm{x}}\right)^{1010}\left(\frac{4 \mathrm{x}}{5}\right)^{1012}
\end{aligned}
$$

$$
\begin{aligned}
&\Rightarrow \left(\frac{-5}{2 x}\right)^2=2^{10}\left(\frac{4 x}{5}\right)^2 \\\\
&\Rightarrow  x^4=\frac{5^4}{2^{16}} \\\\
& \Rightarrow |x|=\frac{5}{16}
\end{aligned}
$$

</details>

---

### Q72. (JEE MAIN 2023 · medium)

Let the number $$(22)^{2022}+(2022)^{22}$$ leave the remainder $$\alpha$$ when divided by 3 and $$\beta$$ when divided by 7. Then $$\left(\alpha^{2}+\beta^{2}\right)$$ is equal to :

A. 13
B. 10
C. 20
D. 5

**Answer:** D

<details><summary>Solution</summary>

We have, $(22)^{2022}+(2022)^{22}$

As 2022 is completely divisible by 3

So, $(2022)^{22}$ is also divisible by 3

$(22)^{2022}=(21+1)^{2022}=(3 \times 7+1)^{2022}=7 m+1$

$\Rightarrow(22)^{2022}$ leave a remainder 1 , when divisible by 3 .

$\therefore(22)^{2022}+(2022)^{22}$ leave a remainder when divisible by 3

$\therefore \alpha=1$

$$
\begin{aligned}
(22)^{2022}+(2022)^{22} & =(21+1)^{2022}+(2023-1)^{22} \\\\
& =7 K+1+7 \mu+1=7(K+\mu)+2
\end{aligned}
$$

$\Rightarrow(22)^{2022}+(2022)^{22}$ leave a remainder 2 when divisible by 7

$$
\begin{aligned}
& \therefore  \beta=2 \\\\
& \text { Hence, }  \alpha^2+\beta^2=1^2+2^2=5
\end{aligned}
$$

</details>

---

### Q73. (JEE MAIN 2023 · medium)

If the coefficients of $$x$$ and $$x^{2}$$ in $$(1+x)^{\mathrm{p}}(1-x)^{\mathrm{q}}$$ are 4 and $$-$$5 respectively, then $$2 p+3 q$$ is equal to :

A. 66
B. 60
C. 69
D. 63

**Answer:** D

<details><summary>Solution</summary>

We have, coefficient of $x$ in $(1+x)^p(1-x)^q=4$ and 

coefficient of $x^2$ in $(1+x)^p(1-x)^q=-5$

$$
\begin{aligned}
& (1+x)^p(1-x)^q \\\\
& =\left(1+p x+\frac{p(p-1)}{2} x^2+\ldots\right)\left(1-q x+\frac{q(q-1)}{2} x^2+\ldots\right) \\\\
& =1+(p-q) x+\left(\frac{p(p-1)}{2}+\frac{q(q-1)}{2}-p q\right) x^2+\ldots \ldots
\end{aligned}
$$

Coefficient of $x$ in $(1+x)^p(1-x)^q=-q+p$ 

$\Rightarrow p-q=4$ ...........(i)

$$
\text { Coefficient of } x^2 \text { in }(1+x)^p(1-x)^q=\frac{q(q-1)}{2}-p q+\frac{p(p-1)}{2}
$$

$$
\begin{aligned}
& \Rightarrow \frac{q^2-q-2 p q+p^2-p}{2}  =-5 \\\\
& \Rightarrow \frac{p^2+q^2-2 p q-(p+q)}{2}  =-5 \\\\
& \Rightarrow (p-q)^2-(p+q)  =-10 \\\\
& \Rightarrow (4)^2-(p+q)  =-10 \quad[\because \text { From Eq. (i) }] \\\\
& \Rightarrow p+q  =26 ...........(ii)
\end{aligned}
$$

Form Eqs. (i) and (ii), we get $p=15, q=11$ 

$\therefore 2 p+3 q=2 \times 15+3 \times 11=30+33=63$

</details>

---

### Q74. (JEE MAIN 2023 · medium)

If the coefficient of $${x^7}$$ in $${\left( {ax - {1 \over {b{x^2}}}} \right)^{13}}$$ and the coefficient of $${x^{ - 5}}$$ in $${\left( {ax + {1 \over {b{x^2}}}} \right)^{13}}$$ are equal, then $${a^4}{b^4}$$ is equal to :

A. 22
B. 33
C. 44
D. 11

**Answer:** A

<details><summary>Solution</summary>

The given expression is $\left(a x-\frac{1}{b x^2}\right)^{13}$

So,

$$
\begin{aligned}
T_{r+1} & ={ }^{13} C_r(a x)^{13-r}\left(-\frac{1}{b x^2}\right)^r \\\\
& ={ }^{13} C_r(a)^{13-r} x^{13-r-2 r}(-1 / b)^r \\\\
& ={ }^{13} C_r(a)^{13-r}\left(-\frac{1}{b}\right)^r x^{13-3 r}
\end{aligned}
$$

For coefficient of $x^7$ in $\left(a x-\frac{1}{b x^2}\right)^{13}$

$$
\begin{aligned}
& \quad 13-3 r=7 \\\\
& \Rightarrow 3 r=6 \Rightarrow r=2 \\\\
& \therefore \text { Coefficient of } x^7={ }^{13} C_2 \cdot(a)^{11} \cdot \frac{1}{b^2}
\end{aligned}
$$

Again, the another expression is $\left(a x+\frac{1}{b x^2}\right)^{13}$

So, $T_{n+1}={ }^{13} C_r(a x)^{13-r}\left(\frac{1}{b x^2}\right)^r={ }^{13} C_r(a)^{13-r}\left(\frac{1}{b}\right)^r x^{13-3 r}$

For coefficient $x^{-5}$ in $\left(a x+\frac{1}{b x^2}\right)^{13}$

$$
\begin{aligned}
&13-3 r  =-5 \\\\
&\Rightarrow r  =6
\end{aligned}
$$

So, coefficient of $x^{-5}={ }^{13} C_6(a)^7 \frac{1}{b^6}$

Now, according to the question, 

${ }^{13} C_2(a)^{11} \frac{1}{b^2}={ }^{13} C_6(a)^7 \frac{1}{b^6}$

$$
\begin{aligned}
& \Rightarrow a^4 b^4=\frac{{ }^{13} C_6}{{ }^{13} C_2} \\\\
& \therefore a^4 b^4=22
\end{aligned}
$$

</details>

---

### Q75. (JEE MAIN 2023 · medium)

$$25^{190}-19^{190}-8^{190}+2^{190}$$ is divisible by :

A. 14 but not by 34
B. neither 14 nor 34
C. both 14 and 34
D. 34 but not by 14

**Answer:** D

<details><summary>Solution</summary>

The given expression is divisible by 6 and 17 .

Also, $25^{190}-8^{190}$ is not divisible by 7

but $19^{190}-2^{190}$ is divisible by 7 ,

So, $25^{190}-19^{190}-8^{190}+2^{190}$ is divisible by 34 but not by 14 .

</details>

---

### Q76. (JEE MAIN 2023 · medium)

The absolute difference of the coefficients of $$x^{10}$$ and $$x^{7}$$ in the expansion of $$\left(2 x^{2}+\frac{1}{2 x}\right)^{11}$$ is equal to :

A. $$11^{3}-11$$
B. $$13^{3}-13$$
C. $$12^{3}-12$$
D. $$10^{3}-10$$

**Answer:** C

<details><summary>Solution</summary>

General term of $\left(2 x^2+\frac{1}{2 x}\right)^{11}$ is :

$$
\begin{aligned}
& \mathrm{T}_{\mathrm{r}+1}={ }^{11} \mathrm{C}_r\left(2 x^2\right){ }^{11-r}\left(\frac{1}{2 x}\right)^r \\\\
& ={ }^{11} \mathrm{C}_r 2^{11-r} x^{22-2 r} 2^{-r} x^{-r} \\\\
& ={ }^{11} \mathrm{C}_r 2^{11-r} x^{22-3 r}
\end{aligned}
$$

Now, $22-2 r=10$ and $22-3 r=7$

$$
\begin{array}{ll}
\Rightarrow 3 r=12 &&& \Rightarrow 3 r=15 \\\\
\Rightarrow r=4 &&& \Rightarrow r=5
\end{array}
$$

$\therefore$ Coeff. of $x^{10}={ }^{11} \mathrm{C}_4 \cdot 2^{11-8}={ }^{11} \mathrm{C}_4 \times 8$

Coeff. of $x^7={ }^{11} C_5 \cdot 2^{11-10}={ }^{11} C_4 \times 2$

Now, required difference

$$
\begin{aligned}
& ={ }^{11} \mathrm{C}_4 \times 8-{ }^{11} \mathrm{C}_5 \times 2 \\\\
& =\frac{11 \times 10 \times 9 \times 8 \times 7 !}{4 ! \times 7 !} \times 8-\frac{11 \times 10 \times 9 \times 8 \times 7 \times 6 ! \times 2}{5 ! 6 !}
\end{aligned}
$$

$$
\begin{aligned}
& =\frac{11 \times 10 \times 9 \times 8 \times 8}{24}-\frac{11 \times 10 \times 9 \times 8 \times 7 \times 2}{120} \\\\
& =11 \times 10 \times 8 \times 3-11 \times 3 \times 4 \times 7 \\\\
& =11 \times 3 \times 4[20-7] \\\\
& =11 \times 12 \times 13=(12-1) \times 12 \times(12+1) \\\\
& =12\left(12^2-1\right)=12^3-12
\end{aligned}
$$

</details>

---

### Q77. (JEE MAIN 2023 · medium)

If the coefficients of three consecutive terms in the expansion of $$(1+x)^{n}$$ are in the ratio $$1: 5: 20$$, then the coefficient of the fourth term is

A. 3654
B. 1827
C. 5481
D. 2436

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Given: }{ }^n \mathrm{C}_{r-1}:{ }^n \mathrm{C}_r:{ }^n \mathrm{C}_{r+1} \\\\
& =1: 5: 20 \\\\
& \Rightarrow \frac{n !}{(r-1) !(n-r+1) !} \times \frac{r !(n-r) !}{n !}=\frac{1}{5} \\\\
& \Rightarrow \frac{r}{(n-r+1)}=\frac{1}{5} \\\\
& \Rightarrow 5 r=n-r+1 \\\\
& \Rightarrow n=6 r-1 ........(i)
\end{aligned}
$$

$$
\begin{aligned}
& \text { Also, } \frac{n}{r !(n-r) !} \times \frac{(r+1) !(n-r-1) !}{n !}=\frac{5}{20}=\frac{1}{20} \\\\
& \Rightarrow \frac{(r+1)}{(n-r)}=\frac{1}{4} \\\\
& \Rightarrow 4 r+4=n-r \\\\
& \Rightarrow n=5 r+4 ..........(ii)
\end{aligned}
$$

From (i) and (ii), we get

$$
\begin{aligned}
& 6 r-1=5 r+4 \\\\
& \Rightarrow r=5 \\\\
& \text { So, } n=5(5)+4=29 \\\\
& \text { So, coefficient of } 4{ }^{\text {th }} \text { terms }={ }^n \mathrm{C}_3={ }^{29} \mathrm{C}_3 \\\\
& =\frac{29 !}{3 ! 26 !}=\frac{29 \times 28 \times 27}{3 \times 2}=3654
\end{aligned}
$$

</details>

---

### Q78. (JEE MAIN 2023 · medium)

If the coefficient of $${x^7}$$ in $${\left( {a{x^2} + {1 \over {2bx}}} \right)^{11}}$$ and $${x^{ - 7}}$$ in $${\left( {ax - {1 \over {3b{x^2}}}} \right)^{11}}$$ are equal, then :

A. $$243ab = 64$$
B. $$32ab = 729$$
C. $$64ab = 243$$
D. $$729ab = 32$$

**Answer:** D

<details><summary>Solution</summary>

General term of $\left(a x^2+\frac{1}{2 b x}\right)^{11}$ is

$$
T_{r+1}={ }^{11} C_r\left(a x^2\right)^{11-r}\left(\frac{1}{2 b x}\right)^r={ }^{11} C_r(a)^{11-r}\left(\frac{1}{2 b}\right)^r x^{22-3 r}
$$

$$
\begin{array}{rlrl}
&\text { Now, } 22-3 r  =7 \\\\
&\Rightarrow  15  =3 r \\\\
&\Rightarrow  r  =5
\end{array}
$$

and general term of $\left(a x-\frac{1}{3 b x^2}\right)^{11}$ is

$$
\begin{aligned}
T_{r+1} & ={ }^{11} C_r(a x)^{11-r}\left(-\frac{1}{3 b x^2}\right)^r \\\\
& ={ }^{11} C_r a^{11-r}\left(-\frac{1}{3 b}\right)^r x^{11-3 r}
\end{aligned}
$$

Now, $11-3 r=-7$

$$
\Rightarrow 18=3 r \Rightarrow r=6
$$

$\begin{aligned} & \text { Since, coefficient of } x^7 \text { in }\left(a x^2+\frac{1}{2 b x}\right)^{11} \\\\ & =\text { Coefficient of } x^{-7} \text { in }\left(a x-\frac{1}{3 b x^2}\right)^{11} \\\\ & \Rightarrow{ }^{11} C_5(a)^6\left(\frac{1}{2 b}\right)^5={ }^{11} C_6(a)^5\left(-\frac{1}{3 b}\right)^6 \\\\ & \Rightarrow \frac{a}{32 b^5}=\frac{1}{729 b^6} \Rightarrow 729 a b=32\end{aligned}$

</details>

---

### Q79. (JEE MAIN 2023 · hard)

Among the statements :

(S1) : $$2023^{2022}-1999^{2022}$$ is divisible by 8

(S2) : $$13(13)^{n}-12 n-13$$ is divisible by 144 for infinitely many $$n \in \mathbb{N}$$

A. both (S1) and (S2) are incorrect
B. only (S1) is correct
C. only (S2) is correct
D. both (S1) and (S2) are correct

**Answer:** D

<details><summary>Solution</summary>

We have, $S_1$ : $(2023)^{2022}-(1999)^{2022}$

$$
\begin{aligned}
& =(1999+24)^{2022}-(1999)^{2022}={ }^{2022} C_0(1999)^{2022}(24)^0 \\\\
& +{ }^{2022} C_1(1999)^{2021}(24)^1+{ }^{2022} C_2(1999)^{2020}(24)^2 \\\\
& +\ldots-(1999)^{2022} \\\\
& ={ }^{2022} C_1(1999)^{2021}(24)+{ }^{2022} C_2(1999)^{2022}(24)^2 \\\\
& =24\left({ }^{2022} C_1(1999)^{2021}+{ }^{2022} C_2(1999)^{2022}(24)+\ldots+\ldots\right) \\\\
& \Rightarrow S_1 \text { is divisible by } 24
\end{aligned}
$$

$$
\begin{aligned}
& \text { Now, } S_2: 13(13)^n-12 n-13 \\\\
& \text { Here, } 13^n=(1+12)^n \\\\
& \quad=1+{ }^n C_1 12+{ }^n C_2(12)^2+{ }^n C_3(12)^3 \\\\
& \begin{aligned}
\therefore S_2: & 13\left(1+{ }^n C_1(12)+{ }^n C_2(12)^2+{ }^n C_3(12)^3+\ldots\right)-12 n-13 \\\\
\quad= & 13+156 n+13\left({ }^n C_2(12)^2+{ }^n C_3(12)^3+\ldots\right)-12 n-13 \\\\
\quad= & 144 \times 13\left({ }^n C_2+{ }^n C_3(12)+\ldots\right)
\end{aligned}
\end{aligned}
$$

$\Rightarrow S_2$ is divisible by 144 for infinitely many $n \in N$

</details>

---

### Q80. (JEE MAIN 2023 · medium)

If $${ }^{2 n} C_{3}:{ }^{n} C_{3}=10: 1$$, then the ratio $$\left(n^{2}+3 n\right):\left(n^{2}-3 n+4\right)$$ is :

A. $$27: 11$$
B. $$2: 1$$
C. $$35: 16$$
D. $$65: 37$$

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text {We have, }{ }^{2 n} C_3:{ }^n C_3=10: 1 \\\\
& \Rightarrow \frac{{ }^{2 n} C_3}{{ }^n C_3}=\frac{10}{1} \\\\
& \Rightarrow \frac{(2 n) !}{3 !(2 n-3) !} \times \frac{3 !(n-3) !}{n !}=\frac{10}{1} \\\\
& \Rightarrow \frac{(2 n)(2 n-1)(2 n-2)}{(n)(n-1)(n-2)}=\frac{10}{1} \\\\
& \Rightarrow 4 n^2-6 n+2=5\left(n^2-3 n+2\right) \\\\
& \Rightarrow n^2-9 n+8=0 \\\\
& \Rightarrow n^2-8 n-n+8=0 \\\\
& \Rightarrow n(n-8)-1(n-8)=0 \\\\
& \Rightarrow (n-8)(n-1)=0 \\\\
& \Rightarrow n=8(n=1 \text { not valid })
\end{aligned}
$$

$$
\therefore \frac{n^2+3 n}{n^2-3 n+4}=\frac{88}{44}=\frac{2}{1}=2: 1
$$

</details>

---

### Q81. (JEE MAIN 2023 · medium)

If the ratio of the fifth term from the beginning to the fifth term from the end in the expansion of $$\left(\sqrt[4]{2}+\frac{1}{\sqrt[4]{3}}\right)^{\mathrm{n}}$$ is $$\sqrt{6}: 1$$, then the third term from the beginning is :

A. $$30 \sqrt{2}$$
B. $$60 \sqrt{3}$$
C. $$60 \sqrt{2}$$
D. $$30 \sqrt{3}$$

**Answer:** B

<details><summary>Solution</summary>

$$
\mathrm{T}_{r+1}={ }^n \mathrm{C}_r x^{n-r} a^r
$$

$$
\frac{T_5}{T_5^{\prime}}=\frac{{ }^n C_4 \times\left((2)^{\frac{1}{4}}\right)^{n-4}\left(\frac{1}{3^{1 / 4}}\right)^4}{{ }^n C_4\left(\frac{1}{3^{1 / 4}}\right)^{n-4}\left(2^{1 / 4}\right)^4}=\sqrt{6}
$$

$\left[\because r\right.$th term from end in the expansion of $(x+y)^n=r$th term from beginning in the expansion of $\left.(y+x)^n\right]$

$$
\Rightarrow \frac{{ }^n C_4(2)^{\frac{n-4}{4}}\left(\frac{1}{3}\right)^{4 / 4}}{{ }^n C_4\left(\frac{1}{3}\right)^{\frac{n-4}{4}}(2)^{4 / 4}}=\frac{\sqrt{6}}{1}
$$

$$
\begin{aligned}
&\Rightarrow  (2)^{\frac{n-8}{4}}(3)^{\frac{n-8}{4}} =6^{1 / 2} \\\\
&\Rightarrow  6^{\frac{n-8}{4}}  =6^{1 / 2} \\\\
&\Rightarrow  \frac{n-8}{4}  =\frac{1}{2} \\\\
&\Rightarrow  n-8=2 \Rightarrow n  =10
\end{aligned}
$$

$$
\therefore T_3={ }^{10} C_2(\sqrt[4]{2})^8\left(\frac{1}{\sqrt[4]{3}}\right)^2=45(2)^{\frac{8}{4}} \frac{1}{3^{1 / 2}}
$$

$$
=45(4) \times \frac{\sqrt{3}}{3}=60 \sqrt{3}
$$

</details>

---

### Q82. (JEE MAIN 2023 · medium)

Let $x=(8 \sqrt{3}+13)^{13}$ and $y=(7 \sqrt{2}+9)^9$. If $[t]$ denotes the greatest integer $\leq t$, then :

A. $[x]$ is odd but $[y]$ is even
B. $[x]$ and $[y]$ are both odd
C. $[x]+[y]$ is even
D. $[x]$ is even but $[y]$ is odd

**Answer:** C

<details><summary>Solution</summary>

If $${I_1} + f = {(8\sqrt 3  + 13)^{13}},f' = {(8\sqrt 3  - 13)^{13}}$$

$${I_1} + f - f'=$$ Even

$${I_1} = $$ Even

$${I_2} + f - f' = {(7\sqrt 2  + 9)^9} + {(7\sqrt 2  - 9)^9}$$

= Even

$${I_2} = $$ Even

</details>

---

### Q83. (JEE MAIN 2023 · medium)

If the coefficient of $$x^{15}$$ in the expansion of $$\left(\mathrm{a} x^{3}+\frac{1}{\mathrm{~b} x^{1 / 3}}\right)^{15}$$ is equal to the coefficient of $$x^{-15}$$ in the expansion of $$\left(a x^{1 / 3}-\frac{1}{b x^{3}}\right)^{15}$$, where $$a$$ and $$b$$ are positive real numbers, then for each such ordered pair $$(\mathrm{a}, \mathrm{b})$$ :

A. a = 3b
B. ab = 1
C. ab = 3
D. a = b

**Answer:** B

<details><summary>Solution</summary>

For $$\left( {a{x^3} + {1 \over {b{x^{{1 \over 3}}}}}} \right)$$

$${T_{r + 1}} = {}^{15}{C_r}{(a{x^3})^{15 - r}}{\left( {{1 \over {b{x^{{1 \over 3}}}}}} \right)^1}$$

$$\therefore$$ $${x^{15}} \to 3(15 - r) - {r \over 3} = 15$$

$$ \Rightarrow 30 = {{10r} \over 3} \Rightarrow r = 9$$

Similarly, for $${\left( {a{x^{{1 \over 3}}} - {1 \over {b{x^3}}}} \right)^{15}}$$

$${T_{r + 1}} = {}^{15}{C_r}{\left( {a{x^{{1 \over 3}}}} \right)^{15 - r}}{\left( { - {1 \over {b{x^3}}}} \right)^2}$$

$$\therefore$$ For $${x^{ - 15}} \to {{15 - r} \over 3} - 3r =  - 15 \Rightarrow r = 6$$

$$\therefore$$ $${}^{15}{C_9}{{{a^6}} \over {{b^9}}} = {}^{15}{C_6}{{{a^9}} \over {{b^6}}} \Rightarrow ab = 1$$

</details>

---

### Q84. (JEE MAIN 2023 · medium)

The coefficient of $${x^{301}}$$ in $${(1 + x)^{500}} + x{(1 + x)^{499}} + {x^2}{(1 + x)^{498}}\, + \,...\, + \,{x^{500}}$$ is :

A. $${}^{500}{C_{300}}$$
B. $${}^{501}{C_{200}}$$
C. $${}^{500}{C_{301}}$$
D. $${}^{501}{C_{302}}$$

**Answer:** B

<details><summary>Solution</summary>

The coefficient of $${x^{301}}$$ in 

$${(1 + x)^{500}} + x{(1 + x)^{499}} + {x^2}{(1 + x)^{498}}\, + \,...\, + \,{x^{500}}$$

$${}^{500}{C_{301}} + {}^{499}{C_{300}} + {}^{498}{C_{299}}\, + \,...\, + \,{}^{199}{C_0}$$

$$ = {}^{500}{C_{199}} + {}^{499}{C_{199}} + {}^{498}{C_{199}}\, + \,...\, + \,{}^{199}{C_{199}}$$

$$ = {}^{501}{C_{200}}$$

</details>

---

### Q85. (JEE MAIN 2023 · medium)

Let K be the sum of the coefficients of the odd powers of $$x$$ in the expansion of $$(1+x)^{99}$$. Let $$a$$ be the middle term in the expansion of $${\left( {2 + {1 \over {\sqrt 2 }}} \right)^{200}}$$. If $${{{}^{200}{C_{99}}K} \over a} = {{{2^l}m} \over n}$$, where m and n are odd numbers, then the ordered pair $$(l,\mathrm{n})$$ is equal to

A. (50, 101)
B. (50, 51)
C. (51, 101)
D. (51, 99)

**Answer:** A

<details><summary>Solution</summary>

$$K = {2^{98}}$$

$$a = {}^{200}{C_{100}}\,{2^{50}}$$

$$\therefore$$ $${{{}^{200}{C_{99}}\,.\,{2^{98}}} \over {{}^{200}{C_{100}}\,.\,{2^{50}}}} = {{{2^l}m} \over n}$$

$$ \Rightarrow {{100} \over {101}}\,.\,{2^{48}} = {{{2^l}m} \over n}$$

$$ \Rightarrow {{25} \over {101}}\,.\,{2^{50}} = {{{2^l}m} \over n}$$

$$\therefore$$ $$l = 50,m = 25,n = 101$$

</details>

---

### Q86. (JEE MAIN 2023 · medium)

If $$a_r$$ is the coefficient of $$x^{10-r}$$ in the Binomial expansion of $$(1 + x)^{10}$$, then $$\sum\limits_{r = 1}^{10} {{r^3}{{\left( {{{{a_r}} \over {{a_{r - 1}}}}} \right)}^2}} $$ is equal to

A. 3025
B. 4895
C. 5445
D. 1210

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{a}_{\mathrm{r}}={ }^{10} \mathrm{C}_{10-\mathrm{r}}={ }^{10} \mathrm{C}_{\mathrm{r}} \\\\
& \Rightarrow \sum_{\mathrm{r}=1}^{10} \mathrm{r}^3\left(\frac{{ }^{10} \mathrm{C}_{\mathrm{r}}}{{ }^{10} \mathrm{C}_{\mathrm{r}-1}}\right)^2=\sum_{\mathrm{r}=1}^{10} \mathrm{r}^3\left(\frac{11-\mathrm{r}}{\mathrm{r}}\right)^2=\sum_{\mathrm{r}=1}^{10} \mathrm{r}(11-\mathrm{r})^2 \\\\
& =\sum_{\mathrm{r}=1}^{10}\left(121 \mathrm{r}+\mathrm{r}^3-22 \mathrm{r}^2\right)=1210
\end{aligned}
$$

</details>

---

### Q87. (JEE MAIN 2023 · medium)

If $${({}^{30}{C_1})^2} + 2{({}^{30}{C_2})^2} + 3{({}^{30}{C_3})^2}\, + \,...\, + \,30{({}^{30}{C_{30}})^2} = {{\alpha 60!} \over {{{(30!)}^2}}}$$ then $$\alpha$$ is equal to :

A. 30
B. 10
C. 15
D. 60

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{S}=0 \cdot\left({ }^{30} \mathrm{C}_0\right)^2+1 \cdot\left({ }^{30} \mathrm{C}_1\right)^2+2 \cdot\left({ }^{30} \mathrm{C}_2\right)^2+\ldots \ldots+30 \cdot\left({ }^{30} \mathrm{C}_{30}\right)^2 \\\\
& \mathrm{S}=30 \cdot\left({ }^{30} \mathrm{C}_0\right)^2+29 \cdot\left({ }^{30} \mathrm{C}_1\right)^2+28 \cdot\left({ }^{30} \mathrm{C}_2\right)^2+\ldots . \cdot+0 \cdot\left({ }^{30} \mathrm{C}_0\right)^2 \\\\
& 2 \mathrm{~S}=30 \cdot\left({ }^{30} \mathrm{C}_0{ }^2+{ }^{30} \mathrm{C}_1{ }^2+\ldots \ldots . \cdot+{ }^{30} \mathrm{C}_{30}{ }^2\right) \\\\
& \mathrm{S}=15 \cdot{ }^{60} \mathrm{C}_{30}=15 \cdot \frac{60 !}{(30 !)^2} \\\\
& \frac{15 \cdot 10 !}{(30 !)^2}=\frac{\alpha \cdot 60 !}{(30 !)^2} \\\\
& \Rightarrow \alpha=15
\end{aligned}
$$

**Other Method :**

Given,

$$1\,.\,{\left( {{}^{30}{C_1}} \right)^2} + 2\,.\,{\left( {{}^{30}{C_2}} \right)^2} + 3\,.\,{\left( {{}^{30}{C_3}} \right)^2}\, + \,.....\, + \,30\,.\,{\left( {{}^{30}{C_{30}}} \right)^2}$$

$$ = \sum\limits_{r = 1}^{30} {r\,.\,{{\left( {{}^{30}{C_r}} \right)}^2}} $$

$$ = \sum\limits_{r = 1}^{30} {r\,.\,{}^{30}{C_r}\,.\,{}^{30}{C_r}} $$

$$ = \sum\limits_{r = 1}^{30} {r\,.\,{{30} \over r}\,.\,{}^{29}{C_{r - 1}}\,.\,{}^{30}{C_r}} $$

$$ = 30\sum\limits_{r = 1}^{30} {{}^{29}{C_{r - 1}}\,.\,{}^{30}{C_r}} $$

$$ = 30 \times $$ (Coefficient of $${x^{29}}$$ in $${(1 + x)^{59}}$$)

$$ = 30 \times \left( {{}^{59}{C_{29}}} \right)$$

$$ = 30 \times {{60} \over {30}} \times {}^{59}{C_{29}} \times {{30} \over {60}}$$

$$ = 30 \times {}^{60}{C_{30}} \times {{30} \over {60}}$$

$$ = 15 \times {{60!} \over {30!\,30!}}$$

$$\therefore$$ $$\alpha  = 15$$

</details>

---

### Q88. (JEE MAIN 2023 · medium)

The value of $$\sum\limits_{r = 0}^{22} {{}^{22}{C_r}{}^{23}{C_r}} $$ is

A. $${}^{44}{C_{23}}$$
B. $${}^{45}{C_{23}}$$
C. $${}^{44}{C_{22}}$$
D. $${}^{45}{C_{24}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\sum\limits_{r = 0}^{22} {{}^{22}{C_r}\,.\,{}^{23}{C_r}} $$

$$ = \sum\limits_{r = 0}^{22} {{}^{22}{C_r}\,{}^{23}{C_{23 - r}}} $$ [using $${}^n{C_r} = {}^n{C_{n - r}}$$]

$$ = {}^{22}{C_0}{}^{23}{C_{23}} + {}^{22}{C_1}{}^{23}{C_{22}}\, + \,...\, + \,{}^{22}{C_{21}}{}^{23}{C_2} + {}^{22}{C_{22}}{}^{23}{C_1}$$

We know,

$${(1 + x)^{22}} = {}^{22}{C_0} + {}^{22}{C_1}x + {}^{22}{C_2}{x^2} + {}^{22}{C_3}{x^3}\, + \,...\, + \,{}^{22}{C_{22}}{x^{22}}$$

and

$${(1 + x)^{23}} = {}^{23}{C_0} + {}^{23}{C_1}x + {}^{23}{C_2}{x^2}\, + \,...\, + \,{}^{23}{C_{22}}{x^{22}} + {}^{23}{C_{23}}{x^{23}}$$

Now coefficient of $${x^{23}}$$ in $${(1 + x)^{22}}{(1 + x)^{23}}$$ or $${(1 + x)^{45}}$$

$$ = {}^{22}{C_0}{}^{23}{C_{23}} + {}^{22}{C_1}{}^{23}{C_{22}}\, + \,...\, + \,{}^{22}{C_{21}}\,.\,{}^{23}{C_2} + {}^{22}{C_{22}}\,.\,{}^{23}{C_1}$$

$$ = \sum\limits_{r = 0}^{22} {{}^{22}{C_r}\,.\,{}^{23}{C_{23 - r}}} $$

$$\therefore$$ Coefficient of $${x^{23}}$$ in $${(1 + x)^{45}} = {}^{45}{C_{23}}$$

</details>

---

### Q89. (JEE MAIN 2023 · easy)

The remainder, when $$7^{103}$$ is divided by 17, is __________


**Answer:** 12

<details><summary>Solution</summary>

$7^{103}=7 \times 7^{102}$

$$
\begin{aligned}
& =7 \times(49)^{51} \\\\
& =7 \times(51-2)^{51}
\end{aligned}
$$

Remainder = $7 \times(-2)^{51}$

$$
\begin{aligned}
& =-7\left(2^3 \cdot(16)^{12}\right) \\\\
& =-56(17-1)^{12}
\end{aligned}
$$

Remainder $=-56 \times(-1)^{12}=-56+68=12$

</details>

---

### Q90. (JEE MAIN 2023 · hard)

Let $$\alpha$$ be the constant term in the binomial expansion of $$\left(\sqrt{x}-\frac{6}{x^{\frac{3}{2}}}\right)^{n}, n \leq 15$$. If the sum of the coefficients of the remaining terms in the expansion is 649 and the coefficient of $$x^{-n}$$ is $$\lambda \alpha$$, then $$\lambda$$ is equal to _____________.


**Answer:** 36

<details><summary>Solution</summary>

Given expression $(\sqrt{x}-\frac{6}{x^{3/2}})^n$. Here, $a = \sqrt{x}$ and $b = -\frac{6}{x^{3/2}}$.

The $r$-th term of the binomial expansion of $(a+b)^n$ is given by 

$T_{r} = {}^n{C_r}a^{n-r}b^{r}$.

Substitute $a$ and $b$ in this formula, we get:

$T_{r} = {}^n{C_r}(\sqrt{x})^{n-r}\left(-\frac{6}{x^{3/2}}\right)^r = {}^n{C_r}(-6)^r x^{\frac{n-4r}{2}}$.

The constant term in the binomial expansion is obtained when the power of $x$ in the terms equals zero. 

This happens when $\frac{n-4r}{2} = 0$, which gives $n = 4r$.

$$
\begin{aligned}
& { }^n C_{\frac{n}{4}}(-6)^{\frac{n}{4}}=\alpha \\\\
& (-5)^n-{ }^n C_{\frac{n}{4}}(-6)^{n / 4}=649 \\\\
& \text { By observation (625 + 24 = 649) , we get n = 4 } \\\\
&  \therefore \alpha=-24
\end{aligned}
$$

Now, for coefficient of $x^{-4}$

$$
\begin{aligned}
& \frac{n-4 r}{2}=-4 \\\\
& n=4 r-8 \Rightarrow r=3 \\\\
& \lambda(-24)=(-6)^3 \cdot{ }^4 C_3 \\\\
&  \Rightarrow \lambda=36
\end{aligned}
$$

</details>

---

### Q91. (JEE MAIN 2023 · medium)

The mean of the coefficients of $$x, x^{2}, \ldots, x^{7}$$ in the binomial expansion of $$(2+x)^{9}$$ is ___________.


**Answer:** 2736

<details><summary>Solution</summary>

We have, binomial coefficient, $(2+x)^9$

$$
T_{r+1}={ }^n C_r 2^{n-r} \times x^r
$$

Coefficient of $x\left(T_1\right)={ }^9 C_1 \times 2^8$

Coefficient of $x^2\left(T_2\right)={ }^9 C_2 \times 2^7$

Coefficient of $x^3\left(T_3\right)={ }^9 C_3 \times 2^6$

              .                    .

              .                    .

              .                    .

Coefficient of $x^7\left(T_7\right)={ }^9 C_7 \times 2^2$

$$
\text { Mean }=\frac{{ }^9 C_1 \times 2^8+{ }^9 C_2 \times 2^7+{ }^9 C_3 \times 2^6+\ldots+{ }^9 C_7 \times 2^2}{7}
$$

$$
\begin{aligned}
& { }^9 C_0 \times 2^9+{ }^9 C_1 \times 2^8+{ }^9 C_2 \times 2^7+{ }^9 C_3 \times 2^6+\ldots .+{ }^9 C_7 \times 2^2 \\
& =\frac{+{ }^9 C_8 \times 2^1+{ }^9 C_9 \times 2^0-{ }^9 C_0 \times 2^9-{ }^9 C_8 \times 2^1-{ }^9 C_9 \times 2^0}{7} 
\end{aligned}
$$

$$
=\frac{(1+2)^9-2^9-18-1}{7}=\frac{19152}{7}=2736
$$

</details>

---

### Q92. (JEE MAIN 2023 · medium)

The number of integral terms in the expansion of $$\left(3^{\frac{1}{2}}+5^{\frac{1}{4}}\right)^{680}$$ is equal to ___________.


**Answer:** 171

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { General term of the expansion }\left(3^{\frac{1}{2}}+5^{\frac{1}{4}}\right)^{680} \\\\
& \qquad={ }^{680} C_r\left(3^{1 / 2}\right)^{680-r}\left(5^{1 / 4}\right)^r={ }^{680} C_r \times 3^{\frac{680-r}{2}} \times 5^{\frac{r}{4}}
\end{aligned}
$$

The term will be integral if $r$ is a multiple of 4 .

$$
\begin{gathered}
\therefore r=0,4,8,12, \ldots, 680(\text { which is an } \mathrm{AP}) \\\\
680=0+(n-1) 4 \\\\
n=\frac{680}{4}+1=171
\end{gathered}
$$

</details>

---

### Q93. (JEE MAIN 2023 · medium)

The coefficient of $$x^7$$ in $${(1 - x + 2{x^3})^{10}}$$ is ___________.


**Answer:** 960

<details><summary>Solution</summary>

Given expression is $\left(1-x+2 x^3\right)^{10}$

So, general term is $\frac{10 !}{r_{1} ! r_{2} ! r_{3} !}(1)^{r_1}(-1)^{r_2} \cdot(2)^{r_3} \cdot(x)^{r_2+r_3}$

Where, $r_1+r_2+r_3=10$ and $r_2+3 r_3=7$

Now, for possibility,

$\begin{array}{ccc}r_1 & r_2 & r_3 \\ 3 & 7 & 0 \\ 7 & 1 & 2 \\ 5 & 4 & 1\end{array}$

Thus, required co-efficient

$$
\begin{aligned}
& =\frac{10 !}{3 ! 7 !}(-1)^7+\frac{10 !}{5 ! 4 !}(-1)^4(2)+\frac{10 !}{7 ! 2 !}(-1)^1(2)^2 \\\\
& =-120+2520-1440 \\\\
& =2520-1560=960
\end{aligned}
$$

</details>

---

### Q94. (JEE MAIN 2023 · medium)

Let $$[t]$$ denote the greatest integer $$\leq t$$. If the constant term in the expansion of $$\left(3 x^{2}-\frac{1}{2 x^{5}}\right)^{7}$$ is $$\alpha$$, then $$[\alpha]$$ is equal to ___________.


**Answer:** 1275

<details><summary>Solution</summary>

Let $\mathrm{T}_{r+1}$ be the constant term.

$$
\mathrm{T}_{r+1}={ }^7 \mathrm{C}_r\left(3 x^2\right)^{7-r}\left(\frac{-1}{2 x^5}\right)^r
$$

For constant term, power of $x$ should be zero.

$$
\begin{aligned}
& \text { i.e., } 14-2 r-5 r=0 \\\\
& \Rightarrow 14=7 r \Rightarrow r=2
\end{aligned}
$$

Now, constant term $=\alpha$

$$
\begin{aligned}
& \Rightarrow{ }^7 C_2(3)^5\left(\frac{-1}{2}\right)^2=\alpha \\\\
& \Rightarrow 21 \times 243 \times \frac{1}{4}=\alpha \\\\
& \Rightarrow[\alpha]=[1275.75]=1275
\end{aligned}
$$

</details>

---

### Q95. (JEE MAIN 2023 · easy)

The largest natural number $$n$$ such that $$3^{n}$$ divides $$66 !$$ is ___________.


**Answer:** 31

<details><summary>Solution</summary>

We have,

$$
\begin{aligned}
& {\left[\frac{66}{3}\right]=22} \\\\
& {\left[\frac{66}{3^2}\right]=7} \\\\
& {\left[\frac{66}{3^3}\right]=2}
\end{aligned}
$$

Highest powers of 3 is greater than 66. So, their g.i.f. is always 0.

$\therefore$ Required natural number $=22+7+2=31$

</details>

---

### Q96. (JEE MAIN 2023 · easy)

The coefficient of $$x^{18}$$ in the expansion of $$\left(x^{4}-\frac{1}{x^{3}}\right)^{15}$$ is __________.


**Answer:** 5005

<details><summary>Solution</summary>

$\begin{aligned} T_{r+1}= & { }^{15} C_r\left(x^4\right)^{15-r}\left(-\frac{1}{x^3}\right)^r={ }^{15} C_r(-1)^r x^{60-4 r-3 r} \\\\ = & { }^{15} C_r(-1)^r x^{60-7 r}\end{aligned}$

$\begin{aligned}  \therefore  60-7 r  =18 \\\\ \Rightarrow  7 r  =42 \\\\  \Rightarrow  r  =6\end{aligned}$

$\therefore$ The coefficient of $x^{18}$

$$
={ }^{15} C_6(-1)^6=\frac{15 \times 14 \times 13 \times 12 \times 11 \times 10}{6 \times 5 \times 4 \times 3 \times 2 \times 1}=5005
$$

</details>

---

### Q97. (JEE MAIN 2023 · medium)

Let the sixth term in the binomial expansion of $${\left( {\sqrt {{2^{{{\log }_2}\left( {10 - {3^x}} \right)}}}  + \root 5 \of {{2^{(x - 2){{\log }_2}3}}} } \right)^m}$$ in the increasing powers of $$2^{(x-2) \log _{2} 3}$$, be 21 . If the binomial coefficients of the second, third and fourth terms in the expansion are respectively the first, third and fifth terms of an A.P., then the sum of the squares of all possible values of $$x$$ is __________.


**Answer:** 4

<details><summary>Solution</summary>

${ }^m C_1,{ }^m C_2,{ }^m C_3$ are first, third and fifth term of $A P$

$$
\begin{aligned}
\therefore \quad & a={ }^m C_1 \\\\
& a+2 d={ }^m C_2 \\\\
& a+4 d={ }^m C_3 \\\\
\therefore \quad & 2{ }^m C_2-{ }^m C_3=m \\\\
\Rightarrow & m=7 \text { or } m=2 \\\\
\because & m=2 \text { is not possible } \\\\
\therefore & m=7
\end{aligned}
$$

$\mathrm{T}_6={ }^{\mathrm{m}} \mathrm{C}_5\left(10-3^{\mathrm{x}}\right)^{\frac{\mathrm{m}-5}{2}} \cdot\left(3^{\mathrm{x}-2}\right)=21$

Putting value of m = 7, we get

$\begin{aligned} & T_{5+1}={ }^7 C_5\left(10-3^x\right)^{\frac{7-5}{2}} 3^{x-2}=21 \\\\ & \Rightarrow \frac{10.3^x-\left(3^x\right)^2}{3^2}=1\end{aligned}$

$$
\begin{aligned}
& \Rightarrow \left(3^x\right)^2-10 \cdot 3^x+9=0 \\\\
& \Rightarrow 3^x=9,1 \\\\
& \Rightarrow x=0,2
\end{aligned}
$$

Sum of squares of values of x = 0^{2} + 2^{2} = 4

</details>

---

### Q98. (JEE MAIN 2023 · medium)

If the term without $$x$$ in the expansion of $$\left(x^{\frac{2}{3}}+\frac{\alpha}{x^{3}}\right)^{22}$$ is 7315 , then $$|\alpha|$$ is equal to ___________.


**Answer:** 1

<details><summary>Solution</summary>

Given expansion $\left(x^{\frac{2}{3}}+\frac{\alpha}{x^3}\right)^{22}$

$$
T_{r+1}={ }^{22} C_r\left(x^{\frac{2}{3}}\right)^{22-r}\left(\frac{\alpha}{x^3}\right)^r
$$

For constant term

$$
\begin{aligned}
& \frac{44-2 r}{3}-3 r=0 \\\\
& \Rightarrow r=4
\end{aligned}
$$

Now ${ }^{22} \mathrm{C}_4 \alpha^4=7315$

$$
\begin{aligned}
& \frac{22 \times 21 \times 20 \times 19}{4 \times 3 \times 2 \times 1} \alpha^4=7315 \\\\
& \therefore  \alpha^4=1 \\\\
& \therefore |\alpha|=1
\end{aligned}
$$

</details>

---

### Q99. (JEE MAIN 2023 · medium)

The remainder, when $$19^{200}+23^{200}$$ is divided by 49 , is ___________.


**Answer:** 29

<details><summary>Solution</summary>

$19^{200}+23^{200}$

= $(21-2)^{200}+(21+2)^{200}=49 \lambda+2^{201}$

Now, $2^{201}=8^{67}=(7+1)^{67}=49 \lambda+7 \times 67+1$

$=49 \lambda+470$

$=49(\lambda+9)+29$

$$ \therefore $$ Remainder $=29$

</details>

---

### Q100. (JEE MAIN 2023 · easy)

The coefficient of $x^{-6}$, in the 

expansion of $\left(\frac{4 x}{5}+\frac{5}{2 x^{2}}\right)^{9}$, is


**Answer:** 5040

<details><summary>Solution</summary>

Coeff of $x^{-6}$ in $\left(\frac{4 x}{5}+\frac{5}{2 x^{2}}\right)^{9}$

$$
\begin{aligned}
T_{r+1} & ={ }^{9} C_{r}\left(\frac{4 x}{5}\right)^{9-r}\left(\frac{5}{2 x^{2}}\right)^{r} \\\\
9-3 r & =-6 \\\\
r & =5
\end{aligned}
$$

Coeff of $x^{-6}={ }^{9} C_{5}\left(\frac{4}{5}\right)^{4}\left(\frac{5}{2}\right)^{5}$

$$
=5040
$$

</details>

---

### Q101. (JEE MAIN 2023 · medium)

If the constant term in the binomial expansion of $\left(\frac{x^{\frac{5}{2}}}{2}-\frac{4}{x^{l}}\right)^{9}$ is $-84$ and the coefficient of $x^{-3 l}$ is

$2^{\alpha} \beta$, where $\beta<0$ is an odd number, then $|\alpha l-\beta|$ is equal to ________.


**Answer:** 98

<details><summary>Solution</summary>

Given binomial expansion of $\left(\frac{x^{\frac{5}{2}}}{2}-\frac{4}{x^{l}}\right)^{9}$

$$
\begin{aligned}
T_{r+1} & ={ }^{9} C_{r}\left(\frac{x^{\frac{5}{2}}}{2}\right)^{9-r}\left(\frac{-4}{x^{l}}\right)^{r} \\
& ={ }^{9} C_{r} x^{\frac{45-5 r}{2}-lr} \cdot 2^{r-9} \cdot 4^{r} \cdot(-1)^{r}
\end{aligned}
$$

For constant term, power of x is zero.

So, $\frac{45-5 r}{2}=l r \Rightarrow 2 l r+5 r=45$

Now constant term $=-84$

and ${ }^{9} C_{r} \cdot 2^{3 r-9}(-1)^{r}=-84$

So, $r=3$ and $l=5$ 

Now for $x^{-15}, \frac{45-5 r}{2}-5 r=-15$

$$ \Rightarrow $$ $$
45-15 r=-30
$$

$$ \Rightarrow $$ $$
r=5
$$

$\therefore $ Coefficient $=-{ }^{9} C_{5} 2^{6}=-63.2^{7}$

$\therefore  \alpha=7, \beta=-63$

and $|\alpha l-\beta|=|7 \times 5+63|=98$

</details>

---

### Q102. (JEE MAIN 2023 · easy)

The remainder on dividing $$5^{99}$$ by 11 is ____________.


**Answer:** 9

<details><summary>Solution</summary>

$5^{99}=5^{4} .5^{95}$

$=625\left[5^{5}\right]^{19}$

$=625[3125]^{19}$

$=625[3124+1]^{19}$

$=625[11 \mathrm{k} \times 19+1]$

$=625 \times 11 \mathrm{k} \times 19+625$

$=11 \mathrm{k}_{1}+616+9$

$=11\left(\mathrm{k}_{2}\right)+9$

Remainder $=9$

</details>

---

### Q103. (JEE MAIN 2023 · medium)

Let $$\alpha>0$$, be the smallest number such that the expansion of $$\left(x^{\frac{2}{3}}+\frac{2}{x^{3}}\right)^{30}$$ has a term $$\beta x^{-\alpha}, \beta \in \mathbb{N}$$. Then $$\alpha$$ is equal to ___________.


**Answer:** 2

<details><summary>Solution</summary>

$\mathrm{T}_{\mathrm{r}+1}={ }^{30} \mathrm{C}_{\mathrm{r}}\left(\mathrm{x}^{2 / 3}\right)^{30-\mathrm{r}}\left(\frac{2}{\mathrm{x}^{3}}\right)^{\mathrm{r}}$

$={ }^{30} \mathrm{C}_{\mathrm{r}} \cdot 2^{\mathrm{r}} \cdot \mathrm{x}^{\frac{60-11 \mathrm{r}}{3}}$

$\frac{60-11 \mathrm{r}}{3}60 $

$\Rightarrow \mathrm{r}>\frac{60}{11} $

$\Rightarrow \mathrm{r}=6$

$\mathrm{T}_{7}={ }^{30} \mathrm{C}_{6} \cdot 2^{6} \mathrm{x}^{-2}$

We have also observed $\beta={ }^{30} \mathrm{C}_{6}(2)^{6}$ is a natural number.

$\therefore \alpha=2$

</details>

---

### Q104. (JEE MAIN 2023 · medium)

$50^{\text {th }}$ root of a number $x$ is 12 and $50^{\text {th }}$ root of another number $y$ is 18 . Then the remainder obtained on dividing $(x+y)$ by 25 is ____________.


**Answer:** 23

<details><summary>Solution</summary>

Given $${x^{{1 \over {50}}}} = 12 \Rightarrow x = {12^{50}}$$

$${y^{{1 \over {50}}}} = 18 \Rightarrow y = {18^{50}}$$

$$12\equiv13$$ (Mod 25)

$$12^2\equiv19$$ (Mod 25)

$$12^3\equiv-3$$ (Mod 25)

$$12^9\equiv-2$$ (Mod 25)

$$12^{10}\equiv-1$$ (Mod 25)

$$12^{50}\equiv-1$$ (Mod 25) ..... (i)

Now

$$18\equiv7$$ (Mod 25)

$$18^2\equiv-1$$ (Mod 25)

$$18^{-50}\equiv-1$$ (Mod 25) ..... (ii)

$$\therefore$$ $$12^{50}+18^{50}\equiv-2$$ (Mod 25)

$$\equiv23$$ (Mod 25)

$$\therefore$$ Answer = 23

</details>

---

### Q105. (JEE MAIN 2023 · medium)

Let the coefficients of three consecutive terms in the binomial expansion of $$(1+2x)^n$$ be in the ratio 2 : 5 : 8. Then the coefficient of the term, which is in the middle of those three terms, is __________.


**Answer:** 1120

<details><summary>Solution</summary>

$\mathrm{t}_{\mathrm{r}+1}={ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}}(2 \mathrm{x})^{\mathrm{r}}$

$$
\begin{aligned}
& \Rightarrow \frac{{ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}-1}(2)^{\mathrm{r}-1}}{{ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}}(2)^{\mathrm{r}}}=\frac{2}{5} \\\\
& \Rightarrow \frac{\frac{n !}{(r-1) !(n-r+1) !}}{\frac{n !(2)}{r !(n-r) !}}=\frac{2}{5} \\\\
& \Rightarrow \frac{\mathrm{r}}{\mathrm{n}-\mathrm{r}+1}=\frac{4}{5} \Rightarrow 5 \mathrm{r}=4 \mathrm{n}-4 \mathrm{r}+4 \\\\
& \Rightarrow 9 \mathrm{r}=4(\mathrm{n}+1) \quad\quad...(1)\\\\
& \Rightarrow \frac{{ }^{n} C_{r}(2)^{\mathrm{r}}}{{ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}+1}(2)^{\mathrm{r}+1}}=\frac{5}{8} \\\\
& \Rightarrow \frac{\frac{n !}{r !(n-r) !}}{\frac{n !}{(r+1) !(n-r-1) !}}=\frac{5}{4} \Rightarrow \frac{r+1}{n-r}=\frac{5}{4} \\\\
& \Rightarrow 4 \mathrm{r}+4=5 \mathrm{n}-5 \mathrm{r} \Rightarrow 5 \mathrm{n}-4=9 \mathrm{r} \quad\quad...(2)
\end{aligned}
$$

From (1) and (2)

$$
\Rightarrow 4 \mathrm{n}+4=5 \mathrm{n}-4 \Rightarrow \mathrm{n}=8
$$

$(1) \Rightarrow r=4$

so, coefficient of middle term is

$$
{ }^{8} \mathrm{C}_{4} 2^{4}=16 \times \frac{8 \times 7 \times 6 \times 5}{4 \times 3 \times 2 \times 1}=16 \times 70=1120
$$

</details>

---

### Q106. (JEE MAIN 2023 · medium)

If the co-efficient of $$x^9$$ in $${\left( {\alpha {x^3} + {1 \over {\beta x}}} \right)^{11}}$$ and the co-efficient of $$x^{-9}$$ in $${\left( {\alpha x - {1 \over {\beta {x^3}}}} \right)^{11}}$$ are equal, then $$(\alpha\beta)^2$$ is equal to ___________.


**Answer:** 1

<details><summary>Solution</summary>

Coefficient of $\mathrm{x}^{9}$ in $\left(\alpha x^{3}+\frac{1}{\beta x}\right)={ }^{11} C_{6} \cdot \frac{\alpha^{5}}{\beta^{6}}$

$\because$ Both are equal

$\therefore \frac{11}{C_{6}} \cdot \frac{\alpha^{5}}{\beta^{6}}=-\frac{11}{C_{5}} \cdot \frac{\alpha^{6}}{\beta^{5}}$

$\Rightarrow \frac{1}{\beta}=-\alpha$

$\Rightarrow \alpha \beta=-1$

$\Rightarrow(\alpha \beta)^{2}=1$

</details>

---

### Q107. (JEE MAIN 2023 · medium)

The remainder when (2023)$$^{2023}$$ is divided by 35 is __________.


**Answer:** 7

<details><summary>Solution</summary>

$$
\begin{aligned}
& (2023)^{2023} \\\\
& =(2030-7)^{2023} \\\\
& =(35 \mathrm{~K}-7)^{2023} \\\\
& ={ }^{2023} \mathrm{C}_0(35 \mathrm{~K})^{2023}(-7)^0+{ }^{2023} \mathrm{C}_1(35 \mathrm{~K})^{2022}(-7)+ \\\\
& \ldots . .+\ldots \ldots .+{ }^{2023} \mathrm{C}_{2023}(-7)^{2023} \\\\
& =35 \mathrm{~N}-7^{2023} \\\\
& \text { Now },-7^{2023}=-7 \times 7^{2022}=-7\left(7^2\right)^{1011} \\\\
& =-7(50-1)^{1011} \\\\
& =-7\left({ }^{1011} \mathrm{C}_0 50^{1011}-{ }^{1011} \mathrm{C}_1(50)^{1010}+\ldots \ldots{ }^{1011} \mathrm{C}_{1011}\right) \\\\
& =-7(5 \lambda-1) \\\\
& =-35 \lambda+7
\end{aligned}
$$

$\therefore$ when $(2023)^{2023}$ is divided by 35 remainder is 7

</details>

---

### Q108. (JEE MAIN 2023 · medium)

The constant term in the expansion of $${\left( {2x + {1 \over {{x^7}}} + 3{x^2}} \right)^5}$$ is ___________.


**Answer:** 1080

<details><summary>Solution</summary>

Constant term in the expansion of

$$
\begin{aligned}
& \left(2 x+\frac{1}{x^{7}}+3 x^{2}\right)^{5} \\\\
& \frac{1}{x^{35}}\left(2 x^{8}+1+3 x^{9}\right)^{5} \\\\
& \frac{1}{x^{35}}\left(1+x^{8}(3 x+2)\right)^{5}
\end{aligned}
$$

Term independent of $x=$ coefficient of $x^{35}$ in

$$
\begin{aligned}
& ^{5} C_{4}\left(x^{8}(3 x+2)\right)^{4} \\\\
= & { }^{5} C_{4} \text { coefficient of } x^{3} \text { in }(2+3 x)^{4} \\\\
= & { }^{5} C_{4} \times{ }^{4} C_{3}(2)^{1}(3)^{3} \\\\
= & 5 \times 4 \times 2 \times 27 \\\\
= & 1080
\end{aligned}
$$

</details>

---

### Q109. (JEE MAIN 2023 · medium)

Let the sum of the coefficients of the first three terms in the expansion of $${\left( {x - {3 \over {{x^2}}}} \right)^n},x \ne 0.~n \in \mathbb{N}$$, be 376. Then the coefficient of $$x^4$$ is __________.


**Answer:** 405

<details><summary>Solution</summary>

$S=1-3 n+\frac{9 n(n-1)}{2}=376$

$$
\begin{aligned}
& 3 n^{2}-5 n-250=0 \\\\
& n=10, \frac{-25}{3} \text { (Rejected) } \\\\
& T_{r+1}={ }^{n} C_{r} \cdot x^{n-r}\left(\frac{-3}{x^{2}}\right)^{r} \\\\
& ={ }^{n} C_{r} x x^{n-3 r}(-3)^{r} \\\\
& ={ }^{10} C_{r} x^{10-3 r}(-3)^{r}
\end{aligned}
$$

Here $r=2$

$$
\begin{aligned}
\text {Required coefficient } & ={ }^{10} \mathrm{C}_{2}(-3)^{2} \\\\
& =45 \times 9 \\\\
& =405
\end{aligned}
$$

</details>

---

### Q110. (JEE MAIN 2023 · medium)

Suppose $$\sum\limits_{r = 0}^{2023} {{r^2}{}~^{2023}{C_r} = 2023 \times \alpha  \times {2^{2022}}} $$. Then the value of $$\alpha$$ is ___________


**Answer:** 1012

<details><summary>Solution</summary>

Concept :

(1) $${}^n{C_r} = {n \over r}\,.\,{}^{n - 1}{C_{r - 1}}$$

Given,

$$\sum\limits_{r = 0}^{2023} {{r^2}\,.\,{}^{2023}{C_r}} $$

$$ = \sum\limits_{r = 0}^{2023} {{r^2}\,.\,{{2023} \over r}\,.{}^{2022}{C_{r - 1}}} $$

$$ = 2023\sum\limits_{r = 0}^{2023} {{r}\,.\,{}^{2022}{C_{r - 1}}} $$

$$ = 2023\sum\limits_{r = 0}^{2023} {[(r - 1) + 1]\,.\,{}^{2022}{C_{r - 1}}} $$

$$ = 2023\left[ {\sum\limits_{r = 0}^{2023} {(r - 1)\,.\,{}^{2022}{C_{r - 1}} + \sum\limits_{r = 0}^{2023} {{}^{2022}{C_{r - 1}}} } } \right]$$

$$ = 2023\left[ {\sum\limits_{r = 0}^{2023} {(r - 1)\,.\,{{2022} \over {(r - 1)}}\,.\,{}^{2021}{C_{r - 2}} + {2^{2022}}} } \right]$$

$$ = 2023\left[ {2022\sum\limits_{r = 0}^{2023} {{}^{2021}{C_{r - 2}} + {2^{2022}}} } \right]$$

$$ = 2023\left[ {2022\,.\,{2^{2021}} + {2^{2022}}} \right]$$

$$ = 2023\,.\,{2^{2021}}\left[ {2022 + 2} \right]$$

$$ = 2023\,.\,{2^{2021}}\,.\,2024$$

$$ = 2023\,.\,{{{2^{2022}}} \over {{2}}}\,.\,2024$$

$$ = 2023\,.\,{2^{2022}}\,.\,{1012}$$

$$\therefore$$ $$\alpha  = {1012}$$

</details>

---

### Q111. (JEE MAIN 2022 · hard)

$$\sum\limits_{r=1}^{20}\left(r^{2}+1\right)(r !)$$ is equal to

A. $$22 !-21 !$$
B. $$22 !-2(21 !)$$
C. $$21 !-2(20 !)$$
D. $$21 !-20$$ !

**Answer:** B

<details><summary>Solution</summary>

Given,

$$\sum\limits_{r = 1}^{20} {({r^2} + 1)(r!)} $$

Let, $$f(r) = ({r^2} + 1)(r!)$$

$$ = ({r^2})(r!) + r!$$

$$ = r(r\,r!) + r!$$

$$ = r[(r + 1 - 1)r!] + r!$$

$$ = r[(r + 1)r! - r!] + r!$$

$$ = r[(r + 1)! - (r!)] + r!$$

$$ = r(r + 1)! - r(r!) + r!$$

$$ = (r + 2 - 2)(r + 1)! - r(r!) + r!$$

$$ = (r + 2)(r + 1)! - 2(r + 1)! - [(r + 1 - 1)(r!)] + r!$$

$$ = (r + 2)! - 2(r + 1)! - (r + 1)! + r! + r!$$

$$ = (r + 2)! - 3(r + 1)! + 2r!$$

$$ = [(r + 2)! - (r + 1)!] - 2[(r + 1)! - r!]$$

$$\therefore$$ $$\sum\limits_{r = 1}^{20} {f(r)} $$

$$ = \sum\limits_{r = 1}^{20} {[(r + 2)! - (r + 1)!] - 2\sum\limits_{r = 1}^{20} {[(r + 1)! - r!]} } $$

$$ = [(22! + 21! + 20!\, + \,.....\, + \,4! + 3!) - (21! + 20! + 19!\, + \,....\, + \,3! + 2!] - 2[(21! + 20!\, + \,.....\, + \,3! + 2!) - (20! + 19!\, + \,.....\,1!)]$$

$$ = [(22!) - (2!)] - 2[(21)! - (1!)]$$

$$ = 22! - 2! - 2\,.\,(21)! + 2\,.\,1!$$

$$ = 22! - 2\,.\,(21)!$$

</details>

---

### Q112. (JEE MAIN 2022 · medium)

The remainder when $$7^{2022}+3^{2022}$$ is divided by 5 is :

A. 0
B. 2
C. 3
D. 4

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& 7^{2022}+3^{2022} \\\\
& =\left(7^2\right)^{1011}+\left(3^2\right)^{1011} \\\\
&=(50-1)^{1011}+(10-1)^{1011} \\\\
&= (50^{1011}-1011.50^{1010}+\ldots-1) \\\\
& + (10^{1011}-1011.10^{1010}+\ldots . .-1) \\\\
&= 5 m-1+5 n-1=5(m+n)-2 \\\\
&= 5(m+n)-5+3=5(m+n-1)+3 \\\\
&= 5 k+3 \\\\
& \therefore \text { Remainder }=3
\end{aligned}
$$

</details>

---

### Q113. (JEE MAIN 2022 · medium)

The remainder when $$(2021)^{2022}+(2022)^{2021}$$ is divided by 7 is

A. 0
B. 1
C. 2
D. 6

**Answer:** A

<details><summary>Solution</summary>

$${(2021)^{2022}} + {(2022)^{2021}}$$

$$ = {(7k - 2)^{2022}} + {(7{k_1} - 1)^{2021}}$$

$$ = {\left[ {{{(7k - 2)}^3}} \right]^{674}} + {(7{k_1})^{2021}} - 2021{(7{k_1})^{2020}}\, + \,....\, - 1$$

$$ = {(7{k_2} - 1)^{674}} + (7m - 1)$$

$$ = (7n + 1) + (7m - 1) = 7(m + n)$$ (multiple of 7)

$$\therefore$$ Remainder = 0

</details>

---

### Q114. (JEE MAIN 2022 · medium)

$$\sum\limits_{\matrix{
   {i,j = 0}  \cr 
   {i \ne j}  \cr 

 } }^n {{}^n{C_i}\,{}^n{C_j}} $$ is equal to

A. $$2^{2 n}-{ }^{2 n} C_{n}$$
B. $${2^{2n - 1}} - {}^{2n - 1}{C_{n - 1}}$$
C. $$2^{2 n}-\frac{1}{2}{ }^{2 n} C_{n}$$
D. $${2^{2n - 1}} + {}^{2n - 1}{C_n}$$

**Answer:** A

<details><summary>Solution</summary>

$$\sum\limits_{i,\,j = 0\,\,i \ne j}^n {{}^n{C_i}\,{}^n{C_j} = \sum\limits_{i,\,j = 0}^n {{}^n{C_i}\,{}^n{C_j} - \sum\limits_{i = j}^n {{}^n{C_i}\,{}^n{C_j}} } } $$

$$ = \sum\limits_{j = 0}^n {{}^n{C_i}\,\sum\limits_{j = 0}^n {{}^n{C_j} - \sum\limits_{i = 0}^n {{}^n{C_i}\,{C_i}} } } $$

$$ = {2^n}\,.\,{2^n} - {}^{2n}{C_n}$$

$$ = {2^{2n}} - {}^{2n}{C_n}$$

</details>

---

### Q115. (JEE MAIN 2022 · medium)

The remainder when $$(11)^{1011}+(1011)^{11}$$ is divided by 9 is

A. 1
B. 4
C. 6
D. 8

**Answer:** D

<details><summary>Solution</summary>

$${\mathop{\rm Re}\nolimits} \left( {{{{{(11)}^{1011}} + {{(1011)}^{11}}} \over 9}} \right) = {\mathop{\rm Re}\nolimits} \left( {{{{2^{1011}} + {3^{11}}} \over 9}} \right)$$

For $${\mathop{\rm Re}\nolimits} \left( {{{{2^{1011}}} \over 9}} \right)$$

$${2^{1011}} = {(9 - 1)^{337}} = {}^{337}{C_0}{9^{337}}{( - 1)^0} + {}^{337}{C_1}{9^{336}}{( - 1)^1} + {}^{337}{C_2}{9^{335}}{( - 1)^2} + \,\,.....\,\, + \,\,{}^{337}{C_{337}}{9^0}{( - 1)^{337}}$$

So, remainder is 8 

and $${\mathop{\rm Re}\nolimits} \left( {{{{3^{11}}} \over 9}} \right) = 0$$

So, remainder is 8

</details>

---

### Q116. (JEE MAIN 2022 · medium)

For two positive real numbers a and b such that $${1 \over {{a^2}}} + {1 \over {{b^3}}} = 4$$, then minimum value of the constant term in the expansion of $${\left( {a{x^{{1 \over 8}}} + b{x^{ - {1 \over {12}}}}} \right)^{10}}$$ is :

A. $${{105} \over 2}$$
B. $${{105} \over 4}$$
C. $${{105} \over 8}$$
D. $${{105} \over 16}$$

**Answer:** C

<details><summary>Solution</summary>

Given, Binomial expansion,

$${\left( {a{x^{{1 \over 8}}} + b{x^{ - {1 \over {12}}}}} \right)^{10}}$$

General term,

$${T_{r + 1}} = {}^{10}{C_r}\,.\,{\left( {a{x^{{1 \over 8}}}} \right)^{10 - r}}\,.\,{\left( {b{x^{ - {1 \over {12}}}}} \right)^r}$$

$$ = {}^{10}{C_r}\,.\,{a^{10 - r}}\,.\,{b^r}\,.\,{x^{{{10 - r} \over 8}}}\,.\,{x^{ - {r \over {12}}}}$$

$$ = {}^{10}{C_r}\,.\,{a^{10 - r}}\,.\,{b^r}\,.\,{x^{\left( {{{10 - r} \over 8} - {r \over {12}}} \right)}}$$

$$ = {}^{10}{C_r}\,.\,{a^{10 - r}}\,.\,{b^r}\,.\,{x^{{{30 - 3r - 2r} \over {24}}}}$$

$$ = {}^{10}{C_r}\,.\,{a^{10 - r}}\,.\,{b^r}\,.\,{x^{{{30 - 5r} \over {24}}}}$$

For constant term,

$${{30 - 5r} \over {24}} = 0$$

$$ \Rightarrow r = 6$$

$$\therefore$$ Constant term,

$${T_{r + 1}} = {T_{6 + 1}} = {}^{10}{C_6}\,.\,{a^4}\,.\,{b^6}$$

$$ = {{10!} \over {6!\,4!}}{a^4}\,.\,{b^6}$$

$$ = {{10 \times 9 \times 8 \times 7} \over {4 \times 3 \times 2 \times 1}}\,.\,{a^4}\,.\,{b^6}$$

$$ = 210{a^4}{b^6}$$

We know, $$GM \ge HM$$

For terms a^{2} and b^{3},

$$\sqrt {{a^2}{b^3}}  \ge {2 \over {{1 \over {{a^2}}} + {1 \over {{b^3}}}}}$$

$$ \Rightarrow \sqrt {{a^2}{b^3}}  \ge {2 \over 4}$$

$$ \Rightarrow {a^2}{b^3} \ge {1 \over 4}$$

$$ \Rightarrow {({a^2}{b^3})^2} \ge {1 \over {16}}$$

$$\therefore$$ $${a^4}{b^6} \ge {1 \over {16}}$$

$$\therefore$$ Minimum value of $${a^4}{b^6} = {1 \over {16}}$$

$$\therefore$$ Minimum value of constant term

$${T_7} = 210 \times {a^4}{b^6}$$

$$ = 210 \times {1 \over {16}}$$

$$ = {{105} \over 8}$$

</details>

---

### Q117. (JEE MAIN 2022 · medium)

Let n $$\ge$$ 5 be an integer. If 9^{n} $$-$$ 8n $$-$$ 1 = 64$$\alpha$$ and 6^{n} $$-$$ 5n $$-$$ 1 = 25$$\beta$$, then $$\alpha$$ $$-$$ $$\beta$$ is equal to

A. 1 + ^{n}C_{2} (8 $$-$$ 5) + ^{n}C_{3} (8^{2} $$-$$ 5^{2}) + ...... + ^{n}C_{n} (8^{n $$-$$ 1} $$-$$ 5^{n $$-$$ 1})
B. 1 + ^{n}C_{3} (8 $$-$$ 5) + ^{n}C_{4} (8^{2} $$-$$ 5^{2}) + ...... + ^{n}C_{n} (8^{n $$-$$ 2} $$-$$ 5^{n $$-$$ 2})
C. ^{n}C_{3} (8 $$-$$ 5) + ^{n}C_{4} (8^{2} $$-$$ 5^{2}) + ...... + ^{n}C_{n} (8^{n $$-$$ 2} $$-$$ 5^{n $$-$$ 2})
D. ^{n}C_{4} (8 $$-$$ 5) + ^{n}C_{5} (8^{2} $$-$$ 5^{2}) + ...... + ^{n}C_{n} (8^{n $$-$$ 3} $$-$$ 5^{n $$-$$ 3})

**Answer:** C

<details><summary>Solution</summary>

Given,

$${9^n} - 8n - 1 = 64\alpha $$

$$ \Rightarrow \alpha  = {{{{(1 + 8)}^n} - 8n - 1} \over {64}}$$

$$ = {{\left( {{}^n{C_0}\,.\,1 + {}^n{C_1}\,.\,{8^1} + {}^n{C_2}\,.\,{8^2}\,\, + \,\,.....\,\, + \,\,{}^n{C_n}\,.\,{8^n}} \right) - 8n - 1} \over {{8^2}}}$$

$$ = {{1 + 8n + {}^n{C_2}\,.\,{8^2}\,\, + \,\,....\,\, + \,\,{}^n{C_n}\,.\,{8^n} - 8n - 1} \over {{8^2}}}$$

$$ = {{{}^n{C_2}\,.\,{8^2} + {}^n{C_3}\,.\,{8^3}\,\, + \,\,.....\,\, + \,\,{}^n{C_n}\,.\,{8^n}} \over {{8^2}}}$$

$$ = {}^n{C_2} + {}^n{C_3}\,.\,8 + {}^n{C_4}\,.\,{8^2}\,\, + \,\,.....\,\,{}^n{C_n}\,.\,{8^{n - 2}}$$

Also given,

$${6^n} - 5n - 1 = 25\beta $$

$$ \Rightarrow \beta  = {{{{(1 + 5)}^n} - 5n - 1} \over {25}}$$

$$ = {{{}^n{C_0}\,.\,1 + {}^n{C_1}\,.\,5 + {}^n{C_2}\,.\,{5^2}\,\, + \,\,.....\,\, + \,\,{}^n{C_n}\,.\,{5^n} - 5n - 1} \over {{5^2}}}$$

$$ = {{1 + 5n + {}^n{C_2}\,.\,{5^2} + {}^n{C_3}\,.\,{5^3}\,\, + \,\,....\,\, + \,\,{}^n{C_n}\,.\,{5^2} - 5n - 1} \over {{5^2}}}$$

$$ = {{{}^n{C_2}\,.\,{5^2} + {}^n{C_3}\,.\,{5^3} + {}^n{C_4}\,.\,{5^4}\,\, + \,\,....\,\, + \,\,{}^n{C_n}\,.\,{5^n}} \over {{5^2}}}$$

$$ = {}^n{C_2} + {}^n{C_3}\,.\,5 + {}^n{C_4}\,.\,{5^2}\,\, + \,\,.....\,\, + \,\,{}^n{C_n}\,.\,{5^{n - 2}}$$

$$\therefore$$ $$\alpha  - \beta $$

$$ = \left( {{}^n{C_2} + {}^n{C_3}\,.\,8 + {}^n{C_4}\,.\,{8^2}\,\, + \,\,....\,\, + \,\,{}^n{C_n}\,.\,{8^{n - 2}}} \right) - \left( {{}^n{C_2} + {}^n{C_3}\,.\,5 + {}^n{C_4}\,.\,{5^2}\,\, + \,\,....\,\, + \,\,{}^n{C_n}\,.\,{5^{n - 2}}} \right)$$

$$ = {}^n{C_3}\,.\,(8 - 5) + {}^n{C_4}\,.\,({8^2} - {5^2})\,\, + \,\,....\,\, + \,\,{}^n{C_n}({8^{n - 2}} - {5^{n - 2}})$$

</details>

---

### Q118. (JEE MAIN 2022 · hard)

If the constant term in the expansion of 

$${\left( {3{x^3} - 2{x^2} + {5 \over {{x^5}}}} \right)^{10}}$$ is 2^{k}.l, where l is an odd integer, then the value of k is equal to:

A. 6
B. 7
C. 8
D. 9

**Answer:** D

<details><summary>Solution</summary>

**Note : ** **Multinomial Theorem : **

The general term of $${\left( {{x_1} + {x_2} + ... + {x_n}} \right)^n}$$ the expansion is 

$${{n!} \over {{n_1}!{n_2}!...{n_n}!}}x_1^{{n_1}}x_2^{{n_2}}...x_n^{{n_n}}$$

where n_{1} + n_{2} + ..... + n_{n} = n

Given,

$${\left( {3{x^2} - 2{x^2} + {5 \over {{x^5}}}} \right)^{10}}$$

$$ = {{{{(3{x^8} - 2{x^7} + 5)}^{10}}} \over {{x^{50}}}}$$

Now constant term in $${\left( {3{x^3} - 2{x^2} + {5 \over {{x^5}}}} \right)^{10}} = {x^{50}}$$ term in $${(3{x^8} - 2{x^7} + 5)^{10}}$$

General term in $${(3{x^8} - 2{x^7} + 5)^{10}}$$ is

$$ = {{10!} \over {{n_1}!\,{n_2}!\,{n_3}!}}{(3{x^8})^{{n_1}}}{( - 2{x^7})^{{n_2}}}{(5)^{{n_3}}}$$

$$ = {{10!} \over {{n_1}!\,{n_2}!\,{n_3}!}}{(3)^{{n^1}}}{( - 2)^{{n_2}}}{(5)^{{n^3}}}\,.\,{x^{8{n_1} + 7{n_2}}}$$

$$\therefore$$ Coefficient of $${x^{8{n_1} + 7{n_2}}}$$ is

$$ = {{10!} \over {{n_1}!\,{n_2}!\,{n_3}!}}{(3)^{{n_1}}}{( - 2)^{{n_2}}}{(5)^{{n_3}}}$$

where $${n_1} + {n_2} + {n_3} = 0$$

For coefficient of x^{50} :

$$8{n_1} + 7{n_2} = 50$$

$$\therefore$$ Possible values of n_{1}, n_{2} and n_{3} are

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    n$$_1$$
    n$$_2$$
    n$$_3$$
  

  
    1
    6
    3
  

$$\therefore$$ Coefficient of x^{50}

$$ = {{10!} \over {1!\,6!\,3!}}{(3)^1}{( - 2)^6}{(5)^3}$$

$$ = {{10 \times 9 \times 8 \times 7} \over 6} \times 3 \times {5^3} \times {2^6}$$

$$ = 5 \times 3 \times 8 \times 7 \times 3 \times {5^3} \times {2^6}$$

$$ = 7 \times {5^4} \times {3^2} \times {2^9}$$

$$ = {2^k}\,.\,l$$

$$\therefore$$ $$l = 7 \times {5^4} \times {3^2}$$ = An odd integer

and $${2^k} = {2^9}$$

$$ \Rightarrow k = 9$$

</details>

---

### Q119. (JEE MAIN 2022 · medium)

The term independent of x in the expansion of 

$$(1 - {x^2} + 3{x^3}){\left( {{5 \over 2}{x^3} - {1 \over {5{x^2}}}} \right)^{11}},\,x \ne 0$$ is :

A. $${7 \over {40}}$$
B. $${33 \over {200}}$$
C. $${39 \over {200}}$$
D. $${11 \over {50}}$$

**Answer:** B

<details><summary>Solution</summary>

General term of Binomial expansion $${\left( {{5 \over 2}{x^3} - {1 \over {5{x^2}}}} \right)^{11}}$$ is

$${T_{r + 1}} = {}^{11}{C_r}\,.\,{\left( {{5 \over 2}{x^3}} \right)^{11 - r}}\,.\,{\left( { - {1 \over {5{x^2}}}} \right)^r}$$

$$ = {}^{11}{C_r}\,.\,{\left( {{5 \over 2}} \right)^{11 - r}}\,.\,{\left( { - {1 \over 5}} \right)^r}\,.\,{x^{33 - 5r}}$$

In the term,

$$\left( {1 - {x^2} + 3{x^3}} \right){\left( {{5 \over 2}{x^3} - {1 \over {5{x^2}}}} \right)^{11}}$$

Term independent of x is when

(1) $$33 - 5r = 0$$

$$ \Rightarrow r = {{33} \over 5}\,\, \notin $$ integer

(2) $$33 - 5r = -2$$

$$ \Rightarrow 5r = 35$$

$$ \Rightarrow r = 7\,\, \in $$ integer

(3) $$33 - 5r =  - 3$$

$$ \Rightarrow 5r = 36$$

$$ \Rightarrow r = {{36} \over 5}\,\, \notin $$ integer

$$\therefore$$ Only for r = 7 independent of x term possible.

$$\therefore$$ Independent of x term

$$ =  - \left( {{}^{11}{C_7}{{\left( {{5 \over 2}} \right)}^4}\,.\,{{\left( { - {1 \over 5}} \right)}^7}} \right)$$

$$ =  - \left( {{{11\,.\,10\,.\,9\,.\,8} \over {4\,.\,3\,.\,2\,.\,1}}\,.\,{{{5^4}} \over {{2^4}}}\,.\, - {1 \over {{5^7}}}} \right)$$

$$ = {{11\,.\,10\,.\,3} \over {{2^4}\,.\,{5^3}}}$$

$$ = {{11\,.\,3} \over {{2^3}\,.\,{5^2}}}$$

$$ = {{33} \over {200}}$$

</details>

---

### Q120. (JEE MAIN 2022 · hard)

If 

$$\sum\limits_{k = 1}^{31} {\left( {{}^{31}{C_k}} \right)\left( {{}^{31}{C_{k - 1}}} \right) - \sum\limits_{k = 1}^{30} {\left( {{}^{30}{C_k}} \right)\left( {{}^{30}{C_{k - 1}}} \right) = {{\alpha (60!)} \over {(30!)(31!)}}} } $$, 

where $$\alpha$$ $$\in$$ R, then the value of 16$$\alpha$$ is equal to

A. 1411
B. 1320
C. 1615
D. 1855

**Answer:** A

<details><summary>Solution</summary>

Given,

$$\sum\limits_{k = 1}^{31} {\left( {{}^{31}{C_k}} \right)\left( {{}^{31}{C_{k - 1}}} \right) - \sum\limits_{k = 1}^{30} {\left( {{}^{30}{C_k}} \right)\left( {{}^{30}{C_{k - 1}}} \right) = {{\alpha (60!)} \over {(30!)(31!)}}} } $$

Now,

$$\sum\limits_{k = 1}^{31} {\left( {{}^{31}{C_k}} \right)\left( {{}^{31}{C_{k - 1}}} \right)} $$

$$ = \left( {{}^{31}{C_1}\,.\,{}^{31}{C_0} + {}^{31}{C_2}\,.\,{}^{31}{C_1} + {}^{31}{C_3}\,.\,{}^{31}{C_2} + \,\,......\,\, + \,\,{}^{31}{C_{31}}\,.\,{}^{31}{C_{30}}} \right)$$

$$ = \left( {{}^{31}{C_0}\,.\,{}^{31}{C_{31 - 1}} + {}^{31}{C_1}\,.\,{}^{31}{C_{31 - 2}} + \,\,.....\,\, + \,\,{}^{31}{C_{30}}\,.\,{}^{31}{C_{31 - 31}}} \right)$$

[using $${}^n{C_r} = {}^n{C_{n - r}}$$]

$$ = \left( {{}^{31}{C_0}\,.\,{}^{31}{C_{30}} + {}^{31}{C_1}\,.\,{}^{31}{C_{29}} + \,\,.....\,\, + \,\,{}^{31}{C_{30}}\,.\,{}^{31}{C_0}} \right)$$

$$ = {}^{62}{C_{30}}$$

Now, $$\sum\limits_{k = 1}^{30} {{}^{30}{C_k}\,.\,{}^{30}{C_{k - 1}}} $$

$$ = \left( {{}^{30}{C_1}\,.\,{}^{30}{C_0} + {}^{30}{C_2}\,.\,{}^{30}{C_1} + \,\,.....\,\, + \,\,{}^{30}{C_{30}}\,.\,{}^{30}{C_{29}}} \right)$$

$$ = \left( {{}^{30}{C_0}\,.\,{}^{30}{C_{29}} + {}^{30}{C_1}\,.\,{}^{30}{C_{28}} + \,\,....\,\, + \,\,{}^{30}{C_{29}}\,.\,{}^{30}{C_0}} \right)$$

$$ = {}^{60}{C_{29}}$$

$$\therefore$$ $${}^{60}{C_{30}} - {}^{60}{C_{29}} = {{\alpha (60!)} \over {30!\,31!}}$$

$$ \Rightarrow {{62\,.\,61\,.\,60!} \over {30!\,32!}} - {{60!} \over {29!\,31!}} = {{\alpha (60!)} \over {30!\,31!}}$$

$$ \Rightarrow {{62\,.\,61\,.\,60!} \over {30!\,32!}} - {{60!} \over {{{30!} \over {30}}\,.\,31!}} = {{\alpha (60!)} \over {30!\,31!}}$$

$$ \Rightarrow {{60!} \over {30!\,31!}}\left( {{{62\,.\,61} \over {32}} - 30} \right) = {{\alpha (60!)} \over {30!\,31!}}$$

$$ \Rightarrow \alpha  = {{62\,.\,61} \over {32}} - 30$$

$$ \Rightarrow 16\alpha  = {{62\,.\,61 - 30 \times 32} \over 2}$$

$$ \Rightarrow 16\alpha  = {{2822} \over 2} = 1411$$

</details>

---

### Q121. (JEE MAIN 2022 · medium)

The remainder when (2021)^{2023} is divided by 7 is :

A. 1
B. 2
C. 5
D. 6

**Answer:** C

<details><summary>Solution</summary>

(2021)^{2023}

= (2016 + 5)^{2023} [here 2016 is divisible by 7]

= ^{2023}C_{0} (2016)^{2023} + .......... + ^{2023}C_{2022} (2016) (5)^{2022} + ^{2023}C_{2023} (5)^{2023}

= 2016 [^{2023}C_{0} . (2016)^{2022} + ....... + ^{2023}C_{2022} . (5)^{2022}] + (5)^{2023}

= 2016$$\lambda$$ + (5)^{2023}

= 7 $$\times$$ 288$$\lambda$$ + (5)^{2023}

= 7K + (5)^{2023} ...... (1)

Now, (5)^{2023}

= (5)^{2022} . 5

= (5^{3})^{674} . 5

= (125)^{674} . 5

= (126 $$-$$ 1)^{674} . 5

= 5[^{674}C_{0} (126)^{674} + ......... $$-$$ ^{674}C_{673} (126) + ^{674}C_{674}]

= 5 $$\times$$ 126 [^{674}C_{0}(126)^{673} + ....... $$-$$ ^{674}C_{673}] + 5

= 5 . 7 . 18 [^{674}C_{0}(126)^{673} + ....... $$-$$ ^{674}C_{673}] + 5

= 7$$\lambda$$ + 5

Replacing (5)^{2023} in equation (1) with 7$$\lambda$$ + 5, we get,

(2021)^{2023} = 7K + 7$$\lambda$$ + 5

= 7(K + $$\lambda$$) + 5

$$\therefore$$ Remainer = 5

</details>

---

### Q122. (JEE MAIN 2022 · medium)

The coefficient of x^{101} in the expression $${(5 + x)^{500}} + x{(5 + x)^{499}} + {x^2}{(5 + x)^{498}} + \,\,.....\,\, + \,\,{x^{500}}$$, x > 0, is

A. ^{501}C_{101} (5)^{399}
B. ^{501}C_{101} (5)^{400}
C. ^{501}C_{100} (5)^{400}
D. ^{500}C_{101} (5)^{399}

**Answer:** A

<details><summary>Solution</summary>

Given,

$${(5 + x)^{500}} + x{(5 + x)^{499}} + {x^2}{(5 + x)^{498}}\,\, + $$ ...... $${x^{500}}$$

This is a G.P. with first term $${(5 + x)^{500}}$$

Common ratio $$ = {{x{{(5 + x)}^{499}}} \over {{{(5 + x)}^{500}}}} = {x \over {5 + x}}$$ and 501 terms present.

$$\therefore$$ Sum $$ = {{{{(5 + x)}^{500}}\left( {{{\left( {{x \over {5 + x}}} \right)}^{501}} - 1} \right)} \over {{x \over {5 + x}} - 1}}$$

$$ = {{{{(5 + x)}^{500}}\left( {{{{x^{501}} - {{(5 + x)}^{501}}} \over {{{(5 + x)}^{501}}}}} \right)} \over {{{x - 5 - x} \over {5 + x}}}}$$

$$ = {{{{{x^{501}} - {{(5 + x)}^{501}}} \over {5 + x}}} \over {{{ - 5} \over {5 + x}}}}$$

$$ = {1 \over 5}\left( {{{\left( {5 + x} \right)}^{501}} - {x^{501}}} \right)$$

Coefficient of x^{101} in $${(5 + x)^{501}}$$ is $$ = {}^{501}{C_{101}}\,.\,{5^{400}}$$

$$\therefore$$ In $${1 \over 5}\left( {{{(5 + x)}^{500}} - {x^{501}}} \right)$$ coefficient of x^{101} is $$ = {1 \over 5}\,.\,{}^{501}{C_{101}}\,.\,{5^{400}}$$

$$ = {}^{501}{C_{101}}\,.\,{5^{399}}$$

</details>

---

### Q123. (JEE MAIN 2022 · medium)

If $${1 \over {2\,.\,{3^{10}}}} + {1 \over {{2^2}\,.\,{3^9}}} + \,\,.....\,\, + \,\,{1 \over {{2^{10}}\,.\,3}} = {K \over {{2^{10}}\,.\,{3^{10}}}}$$, then the remainder when K is divided by 6 is :

A. 1
B. 2
C. 3
D. 5

**Answer:** D

<details><summary>Solution</summary>

$${1 \over {2\,.\,{3^{10}}}} + {1 \over {{2^2}\,.\,{3^9}}} + \,\,....\,\, + \,\,{1 \over {{2^{10}}\,.\,3}} = {K \over {{2^{10}}\,.\,{3^{10}}}}$$

$$ \Rightarrow {1 \over {2\,.\,{3^{10}}}}\left[ {{{{{\left( {{3 \over 2}} \right)}^{10}} - 1} \over {{3 \over 2} - 1}}} \right] = {K \over {{2^{10}}\,.\,{3^{10}}}}$$

$$ = {{{3^{10}} - {2^{10}}} \over {{2^{10}}\,.\,{3^{10}}}} = {K \over {{2^{10}}\,.\,{3^{10}}}} \Rightarrow K = {3^{10}} - {2^{10}}$$

Now $$K = {(1 + 2)^{10}} - {2^{10}}$$

$$ = {}^{10}{C_0} + {}^{10}{C_1}2 + {}^{10}{C_2}{2^3} + \,\,....\,\, + \,\,{}^{10}{C_{10}}{2^{10}} - {2^{10}}$$

$$ = {}^{10}{C_0} + {}^{10}{C_1}2 + 6\lambda  + {}^{10}{C_9}\,.\,{2^9}$$

$$ = 1 + 20 + 5120 + 6\lambda $$

$$ = 5136 + 6\lambda  + 5$$

$$ = 6\mu  + 5$$

$$\lambda ,\,\mu  \in N$$

$$\therefore$$ remainder = 5

</details>

---

### Q124. (JEE MAIN 2022 · easy)

The remainder when 3^{2022} is divided by 5 is :

A. 1
B. 2
C. 3
D. 4

**Answer:** D

<details><summary>Solution</summary>

$${3^{2022}}$$

$$ = {({3^2})^{1011}}$$

$$ = {(9)^{1011}}$$

$$ = {(10 - 1)^{1011}}$$

$$ = {}^{1011}{C_0}{(10)^{1011}} + \,\,.....\,\, + \,\,{}^{1011}{C_{1010}}\,.\,{(10)^1} - {}^{1011}{C_{1011}}$$

$$ = 10\left[ {{}^{1011}{C_0}{{(10)}^{1010}} + \,\,......\,\, + \,\,{}^{1011}{C_{1010}}} \right] - 1$$

$$ = 10\,K - 1$$

[As $$10\left[ {{}^{1011}{C_0}\,.\,{{(10)}^{1010}} + \,\,......\,\, + \,\,{}^{1011}{C_{1010}}} \right]$$ is multiple of 10]

$$ = 10K + 5 - 5 - 1$$

$$ = 10K - 5 + 5 - 1$$

$$ = 5(2K - 1) + 4$$

$$\therefore$$ Unit digit = 4 when divided by 5.

</details>

---

### Q125. (JEE MAIN 2022 · medium)

$$
\text { If } \sum\limits_{k=1}^{10} K^{2}\left(10_{C_{K}}\right)^{2}=22000 L \text {, then } L \text { is equal to }$$ ________.


**Answer:** 221

<details><summary>Solution</summary>

Given,

$$\sum\limits_{k = 1}^{10} {{k^2}{{\left( {{}^{10}{C_k}} \right)}^2} = 2200\,L} $$

$$ \Rightarrow \sum\limits_{k = 1}^{10} {{{\left( {k\,.\,{}^{10}{C_k}} \right)}^2} = 22000\,L} $$

$$ \Rightarrow \sum\limits_{k = 1}^{10} {{{\left( {k\,.\,{{10} \over k}\,.\,{}^9{C_{k - 1}}} \right)}^2} = 22000\,L} $$

$$ \Rightarrow \sum\limits_{k = 1}^{10} {{{\left( {10\,.\,{}^9{C_{k - 1}}} \right)}^2} = 22000\,L} $$

$$ \Rightarrow 100\,.\,\sum\limits_{k = 1}^{10} {{{\left( {{}^9{C_{k - 1}}} \right)}^2} = 22000\,L} $$

$$ \Rightarrow 100\left( {{{\left( {{}^9{C_0}} \right)}^2} + {{\left( {{}^9{C_1}} \right)}^2}\, + \,....\, + \,{{\left( {{}^9{C_9}} \right)}^2}} \right) = 22000\,L$$

$$ \Rightarrow 100\left( {{}^{18}{C_9}} \right) = 22000\,L$$

[Note : $${\left( {{}^n{C_1}} \right)^2} + {\left( {{}^n{C_2}} \right)^2}\, + \,....\, + \,{\left( {{}^n{C_n}} \right)^2} = {}^{2n}{C_n}$$]

$$ \Rightarrow 100 \times {{18!} \over {9!\,9!}} = 22000\,L$$

$$ \Rightarrow L = 221$$

</details>

---

### Q126. (JEE MAIN 2022 · medium)

Let the ratio of the fifth term from the beginning to the fifth term from the end in the binomial expansion of $$\left(\sqrt[4]{2}+\frac{1}{\sqrt[4]{3}}\right)^{\mathrm{n}}$$, in the increasing powers of $$\frac{1}{\sqrt[4]{3}}$$ be $$\sqrt[4]{6}: 1$$. If the sixth term from the beginning is $$\frac{\alpha}{\sqrt[4]{3}}$$, then $$\alpha$$ is equal to _________.


**Answer:** 84

<details><summary>Solution</summary>

Fifth term from beginning $$ = {}^n{C_4}{\left( {{2^{{1 \over 4}}}} \right)^{n - 4}}{\left( {{3^{{{ - 1} \over 4}}}} \right)^4}$$

Fifth term from end $$ = {(n - 5 + 1)^{th}}$$ term from begin $$ = {}^n{C_{n - 4}}{\left( {{2^{{1 \over 4}}}} \right)^3}{\left( {{3^{{{ - 1} \over 4}}}} \right)^{n - 4}}$$

Given $${{{}^n{C_4}{2^{{{n - 4} \over 4}}}\,.\,{3^{ - 1}}} \over {{}^n{C_{n - 3}}{2^{{4 \over 4}}}\,.\,{3^{ - \left( {{{n - 4} \over 4}} \right)}}}} = {6^{{1 \over 4}}}$$

$$ \Rightarrow {6^{{{n - 8} \over 4}}} = {6^{{1 \over 4}}}$$

$$ \Rightarrow {{n - 8} \over 4} = {1 \over 4} \Rightarrow n = 9$$

$${T_6} = {T_{5 + 1}} = {}^9{C_5}{\left( {{2^{{1 \over 4}}}} \right)^4}{\left( {{3^{{{ - 1} \over 4}}}} \right)^5}$$

$$ = {{{}^9{C_5}\,.\,2} \over {{3^{{1 \over 4}}}\,.\,3}} = {{84} \over {{3^{{1 \over 4}}}}} = {\alpha  \over {{3^{{1 \over 4}}}}}$$

$$ \Rightarrow \alpha  = 84.$$

</details>

---

### Q127. (JEE MAIN 2022 · hard)

Let the coefficients of the middle terms in the expansion of $$\left(\frac{1}{\sqrt{6}}+\beta x\right)^{4},(1-3 \beta x)^{2}$$ and $$\left(1-\frac{\beta}{2} x\right)^{6}, \beta>0$$, respectively form the first three terms of an A.P. If d is the common difference of this A.P. , then $$50-\frac{2 d}{\beta^{2}}$$ is equal to __________.


**Answer:** 57

<details><summary>Solution</summary>

Coefficients of middle terms of given expansions are $${}^4{C_2}{1 \over 6}{\beta ^2},\,{}^2{C_1}( - 3\beta ),\,{}^6{C_3}{\left( {{{ - \beta } \over 2}} \right)^3}$$ form an A.P.

$$\therefore$$ $$2.2( - 3\beta ) = {\beta ^2} - {{5{\beta ^3}} \over 2}$$

$$ \Rightarrow  - 24 = 2\beta  - 5{\beta ^2}$$

$$ \Rightarrow 5{\beta ^2} - 2\beta  - 24 = 0$$

$$ \Rightarrow 5{\beta ^2} - 12\beta  + 10\beta  - 24 = 0$$

$$ \Rightarrow \beta (5\beta  - 12) + 2(5\beta  - 12) = 0$$

$$\beta  = {{12} \over 5}$$

$$d =  - 6\beta  - {\beta ^2}$$

$$\therefore$$ $$50 - {{2d} \over {{\beta ^2}}} = 50 - 2{{( - 6\beta  - {\beta ^2})} \over {{\beta ^2}}} = 50 + {{12} \over \beta } + 2 = 57$$

</details>

---

### Q128. (JEE MAIN 2022 · medium)

If $$1 + (2 + {}^{49}{C_1} + {}^{49}{C_2} + \,\,...\,\, + \,\,{}^{49}{C_{49}})({}^{50}{C_2} + {}^{50}{C_4} + \,\,...\,\, + \,\,{}^{50}{C_{50}})$$ is equal to $$2^{\mathrm{n}} \cdot \mathrm{m}$$, where $$\mathrm{m}$$ is odd, then $$\mathrm{n}+\mathrm{m}$$ is equal to __________.


**Answer:** 99

<details><summary>Solution</summary>

$$l = 1 + (1 + {}^{49}{C_0} + {}^{49}{C_1}\, + \,....\, + \,{}^{49}{C_{49}})({}^{50}{C_2} + {}^{50}{C_4}\, + \,....\, + \,{}^{50}{C_{50}})$$

As $${}^{49}{C_0} + {}^{49}{C_1}\, + \,.....\, + \,{}^{49}{C_{49}} = {2^{49}}$$

and $${}^{50}{C_0} + {}^{50}{C_2}\, + \,....\, + \,{}^{50}{C_{50}} = {2^{49}}$$

$$ \Rightarrow {}^{50}{C_2} + {}^{50}{C_4}\, + \,....\, + \,{}^{50}{C_{50}} = {2^{49}} - 1$$

$$\therefore$$ $$l = 1 + ({2^{49}} + 1)({2^{49}} - 1)$$

$$ = {2^{98}}$$

$$\therefore$$ $$m = 1$$ and $$n = 98$$

$$m + n = 99$$

</details>

---

### Q129. (JEE MAIN 2022 · hard)

Let for the $$9^{\text {th }}$$ term in the binomial expansion of $$(3+6 x)^{\mathrm{n}}$$, in the increasing powers of $$6 x$$, to be the greatest for $$x=\frac{3}{2}$$, the least value of $$\mathrm{n}$$ is $$\mathrm{n}_{0}$$. If $$\mathrm{k}$$ is the ratio of the coefficient of $$x^{6}$$ to the coefficient of $$x^{3}$$, then $$\mathrm{k}+\mathrm{n}_{0}$$ is equal to :


**Answer:** 24

<details><summary>Solution</summary>

$${(3 + 6x)^n} = {3^n}{(1 + 2x)^n}$$

If T_{9} is numerically greatest term

$$\therefore$$ $${T_8} \le {T_9} \le {T_{10}}$$

$${}^n{C_7}{3^{n - 7}}{(6x)^7} \le {}^n{C_8}{3^{n - 8}}{(6x)^8} \ge {}^n{C_9}{3^{n - 9}}{(6x)^9}$$

$$ \Rightarrow {{n!} \over {(n - 7)!7!}}9 \le {{n!} \over {(n - 8)!8!}}3\,.\,(6x) \ge {{n!} \over {(n - 9)!9!}}{(6x)^2}$$

$$ \Rightarrow \underbrace {{9 \over {(n - 7)(n - 8)}}}_{} \le \underbrace {{{18\left( {{3 \over 2}} \right)} \over {(n - 8)8}} \ge {{36} \over {9.8}}{9 \over 4}}_{}$$

$$72 \le 27(n - 7)$$ and $$27 \ge 9(n - 8)$$

$${{29} \over 3} \le n$$and $$n \le 11$$

$$\therefore$$ $${n_0} = 10$$

For $${(3 + 6x)^{10}}$$

$${T_{r + 1}} = {}^{10}{C_r}$$

$${3^{10 - r}}{(6x)^r}$$

For coeff. of x^{6}

$$r = 6 \Rightarrow {}^{10}{C_6}{3^4}{.6^6}$$

For coeff. of x^{3}

$$r = 3 \Rightarrow {}^{10}{C_3}{3^7}{.6^3}$$

$$\therefore$$ $$k = {{{}^{10}{C_6}} \over {{}^{10}{C_3}}}.{{{3^4}{{.6}^6}} \over {{3^7}{{.6}^3}}} = {{10!7!3!} \over {6!4!10!}}.8$$

$$ \Rightarrow k = 14$$

$$\therefore$$ $$k + {n_0} = 24$$

</details>

---

### Q130. (JEE MAIN 2022 · medium)

If the coefficients of $$x$$ and $$x^{2}$$ in the expansion of $$(1+x)^{\mathrm{p}}(1-x)^{\mathrm{q}}, \mathrm{p}, \mathrm{q} \leq 15$$, are $$-3$$ and $$-5$$ respectively, then the coefficient of $$x^{3}$$ is equal to _____________.


**Answer:** 23

<details><summary>Solution</summary>

Coefficient of x in $${(1 + x)^p}{(1 - x)^q}$$

$$ - {}^p{C_0}\,{}^q{C_1} + {}^p{C_1}\,{}^q{C_0} =  - 3 \Rightarrow p - q =  - 3$$

Coefficient of x^{2} in $${(1 + x)^p}{(1 - x)^q}$$

$${}^p{C_0}\,{}^q{C_2} - {}^p{C_1}\,{}^q{C_1} + {}^p{C_2}\,{}^q{C_0} =  - 5$$

$${{q(q - 1)} \over 2} - pq + {{p(q - 1)} \over 2} =  - 5$$

$${{{q^2} - q} \over 2} - (q - 3)q + {{(q - 3)(q - 4)} \over 2} =  - 5$$

$$ \Rightarrow q = 11,\,p = 8$$

Coefficient of x^{3} in $${(1 + x)^8}{(1 - x)^{11}}$$

$$ =  - {}^{11}{C_3} + {}^8{C_1}\,{}^{11}{C_2} - {}^8{C_2}\,{}^{11}{C_1} + {}^8{C_3} = 23$$

</details>

---

### Q131. (JEE MAIN 2022 · medium)

If the maximum value of the term independent of $$t$$ in the expansion of $$\left(\mathrm{t}^{2} x^{\frac{1}{5}}+\frac{(1-x)^{\frac{1}{10}}}{\mathrm{t}}\right)^{15}, x \geqslant 0$$, is $$\mathrm{K}$$, then $$8 \mathrm{~K}$$ is equal to ____________.


**Answer:** 6006

<details><summary>Solution</summary>

General term of $${\left( {{t^2}{x^{{1 \over 5}}} + {{{{(1 - x)}^{{1 \over {10}}}}} \over t}} \right)^{15}}$$ is

$${T_{r + 1}} = {}^{15}{C_r}\,.\,{\left( {{t^2}{x^{{1 \over 5}}}} \right)^{15 - r}}\,.\,{\left( {{{{{(1 - x)}^{{1 \over {10}}}}} \over t}} \right)^r}$$

$$ = {}^{15}{C_r}\,.\,{t^{30 - 2r}}\,.\,{x^{{{15 - r} \over 5}}}\,.\,{\left( {1 - x} \right)^{{r \over {10}}}}\,.\,{t^{ - r}}$$

$$ = {}^{15}{C_r}\,.\,{t^{30 - 3r}}\,.\,{x^{{{15 - r} \over 5}}}\,.\,{\left( {1 - x} \right)^{{r \over {10}}}}$$

Term will be independent of $$\mathrm{t}$$ when $$30 - 3r = 0 \Rightarrow r = 10$$

$$\therefore$$ $${T_{10 + 1}} = {T_{11}}$$ will be independent of $$\mathrm{t}$$

$$\therefore$$ $${T_{11}} = {}^{15}{C_{10}}\,.\,{x^{{{15 - 10} \over 5}}}\,.\,{\left( {1 - x} \right)^{{{10} \over {10}}}}$$

$$ = {}^{15}{C_{10}}\,.\,{x^1}\,.\,{\left( {1 - x} \right)^1}$$

$$\mathrm{T_{11}}$$ will be maximum when $$x(1 - x)$$ is maximum.

Let $$f(x) = x(1 - x) = x - {x^2}$$

$$f(x)$$ is maximum or minimum when $$f'(x) = 0$$

$$\therefore$$ $$f'(x) = 1 - 2x$$

For maximum/minimum $$f'(x) = 0$$

$$\therefore$$ $$1 - 2x = 0$$

$$ \Rightarrow x = {1 \over 2}$$

Now, $$f''(x) =  - 2 $$\therefore$$ At $$ x = {1 \over 2}$$, $$f(x)$$ maximum

$$\therefore$$ Maximum value of $$\mathrm{T_{11}}$$ is

$$ = {}^{15}{C_{10}}\,.\,{1 \over 2}\left( {1 - {1 \over 2}} \right)$$

$$ = {}^{15}{C_{10}}\,.\,{1 \over 4}$$

Given $$K = {}^{15}{C_{10}}\,.\,{1 \over 4}$$

Now, $$8K = 2\left( {{}^{15}{C_{10}}} \right)$$

$$ = 6006$$

</details>

---

### Q132. (JEE MAIN 2022 · medium)

Let the coefficients of x^{$$-$$1} and x^{$$-$$3} in the expansion of $${\left( {2{x^{{1 \over 5}}} - {1 \over {{x^{{1 \over 5}}}}}} \right)^{15}},x > 0$$, be m and n respectively. If r is a positive integer such that $$m{n^2} = {}^{15}{C_r}\,.\,{2^r}$$, then the value of r is equal to __________.


**Answer:** 5

<details><summary>Solution</summary>

Given, Binomial expansion

$${\left( {2{x^{{1 \over 5}}} - {1 \over {{x^{{1 \over 5}}}}}} \right)^{15}}$$

$$\therefore$$ General Term

$${T_{r + 1}} = {}^{15}{C_r}\,.\,{\left( {2{x^{{1 \over 5}}}} \right)^{15 - r}}\,.\,{\left( { - {1 \over {{x^{{1 \over 5}}}}}} \right)^r}$$

$$ = {}^{15}{C_r}\,.\,{2^{15 - r}}\,.\,{x^{{1 \over 5}(15 - r - r)}}\,.\,{( - 1)^r}$$

For $${x^{ - 1}}$$ term;

$${1 \over 5}(15 - 2r) =  - 1$$

$$ \Rightarrow 15 - 2r =  - 5$$

$$ \Rightarrow 2r = 20$$

$$ \Rightarrow r = 10$$

m is the coefficient of $${x^{ - 1}}$$ term,

$$\therefore$$ $$m = {}^{15}{C_{10}}\,.\,{2^{15 - 10}}\,.\,{( - 1)^{10}}$$

$$ = {}^{15}{C_{10}}\,.\,{2^5}$$

For $${x^{ - 3}}$$ term;

$${1 \over 5}(15 - 2r) =  - 3$$

$$ \Rightarrow 15 - 2r =  - 15$$

$$ \Rightarrow 2r = 30$$

$$ \Rightarrow r = 15$$

n is the coefficient of $${x^{ - 3}}$$ term,

$$\therefore$$ $$n = {}^{15}{C_{15}}\,.\,{2^{15 - 15}}\,.\,{( - 1)^{15}}$$

$$ = 1\,.\,1\,.\, - 1$$

$$ =  - 1$$

Given,

$$m{n^2} = {}^{15}{C_r}\,.\,{2^r}$$

$$ \Rightarrow {}^{15}{C_{10}}\,.\,{2^5}\,.\,{(1)^2} = {}^{15}{C_r}\,.\,{2^r}$$ [putting value of m and n]

$$ \Rightarrow {}^{15}{C_{15 - 10}}\,.\,{2^5} = {}^{15}{C_r}\,.\,{2^r}$$

$$ \Rightarrow {}^{15}{C_5}\,.\,{2^5} = {}^{15}{C_r}.\,{2^r}$$

Comparing both side, we get

$$r = 5$$.

</details>

---

### Q133. (JEE MAIN 2022 · hard)

The number of positive integers k such that the constant term in the binomial expansion of $${\left( {2{x^3} + {3 \over {{x^k}}}} \right)^{12}}$$, x $$\ne$$ 0 is 2^{8} . l, where l is an odd integer, is ______________.


**Answer:** 2

<details><summary>Solution</summary>

Given Binomial expression is

$${\left( {2{x^3} + {3 \over {{x^k}}}} \right)^{12}}$$

General term,

$${T_{r + 1}} = {}^{12}{C_r}{(2{x^3})^r}\,.\,{\left( {{3 \over {{x^k}}}} \right)^{12 - r}}$$

$$ = \left( {{}^{12}{C_r}\,.\,{2^r}\,.\,{3^{12 - r}}} \right)\,.\,{x^{3r - 12k + kr}}$$

For constant term,

$$3r - 12k + kr = 0$$

$$ \Rightarrow k(12 - r) = 3r$$

$$ \Rightarrow k = {{3r} \over {12 - r}}$$

For r = 1, $$k = {3 \over {11}}$$ (not integer)

For r = 2, $$k = {6 \over {10}}$$ (not integer)

For r = 3, $$k = {9 \over {9}}=1$$  (integer)

For r = 6, $$k = {18 \over {6}}=3$$ (integer)

For r = 8, $$k = {24 \over {4}}=6$$ (integer)

For r = 9, $$k = {27 \over {3}}=9$$ (integer)

For r = 10, $$k = {30 \over {2}}=15$$ (integer)

For r = 11, $$k = {33 \over {1}}=33$$ (integer)

So, for r = 3, 6, 8, 9, 10 and 11 k is positive integer.

When k = 1 then r  = 3 and constant term is

$$ = {}^{12}{C_3}\,.\,{2^3}\,.\,{3^9}$$

$$ = {{12\,.\,11\,.\,10} \over {3\,.\,2\,.\,1}}\,.\,{2^3}\,.\,{3^9}$$

$$ = 2\,.\,11\,.\,2\,.\,5\,.\,{2^3}\,.\,{3^9}$$

$$ = 11\,.\,5\,.\,{2^5}\,.\,{3^9}$$

$$ = {2^5}\,.\,(55\,.\,{3^9})$$

$$ = {2^5}(l)$$

$$ \ne {2^8}\,.\,l$$

When x = 3 then r = 6 and constant term

$$ = {}^{12}{C_6}\,.\,{2^6}\,.\,{3^6}$$

$$ = {{12\,.\,11\,.\,10\,.\,9\,.\,8\,.\,7} \over {6\,.\,5\,.\,4\,.\,3\,.\,2\,.\,1}}\,.\,{2^6}\,.\,{3^6}$$

$$ = {2^8}\,.\,231\,.\,{3^6}$$

$$ = {2^8}(l)$$

When k = 6 then r = 8 and constant term

$$ = {}^{12}{C_8}\,.\,{2^8}\,.\,{3^4}$$

$$ = {{12\,.\,11\,.\,10\,.\,9} \over {4\,.\,3\,.\,2\,.\,1}}\,.\,{2^8}\,.\,{3^4}$$

$$ = {2^8}\,.\,55\,.\,{3^6}$$

$$ = {2^8}(l)$$

When x = 9 then r = 9 and constant term

$$ = {}^{12}{C_9}\,.\,{2^9}\,.\,{3^3}$$

$$ = {{12\,.\,11\,.\,10} \over {3\,.\,2\,.\,1}}\,.\,{2^9}\,.\,{3^3}$$

$$ = {2^{11}}\,.\,55\,.\,{3^3}$$

Here power of 2 is 11 which is greater than 8. So, k = 9 is not possible.

Similarly for k = 15 and k = 33, $${2^8}\,.\,l$$ form is not possible.

$$\therefore$$ k = 3 and k = 6 is accepted.

$$\therefore$$ For 2 positive integer value of k, $${2^8}\,.\,l$$ form of constant term possible.

</details>

---

### Q134. (JEE MAIN 2022 · hard)

If the sum of the coefficients of all the positive powers of x, in the Binomial expansion of $${\left( {{x^n} + {2 \over {{x^5}}}} \right)^7}$$ is 939, then the sum of all the possible integral values of n is _________.


**Answer:** 57

<details><summary>Solution</summary>

Given, Binomial expression is

$$ = {\left( {{x^n} + {2 \over {{x^5}}}} \right)^7}$$

$$\therefore$$ General term

$${T_{r + 1}} = {}^7{C_r}\,.\,{({x^n})^{7 - r}}\,.\,{\left( {{2 \over {{x^5}}}} \right)^r}$$

$$ = {}^7{C_r}\,.\,{x^{7n - nr - 5r}}\,.\,{2^r}$$

For positive power of x,

$$7n - nr - 5r > 0$$

$$ \Rightarrow 7n > r(n + 5)$$

$$ \Rightarrow r As r represent term of binomial expression so r is always integer.

Given that sum of coefficient is 939.

When $$r = 0$$,

sum of coefficient $$ = {}^7{C_0}\,.\,{2^0} = 1$$

when $$r = 1$$,

sum of coefficient $$ = {}^7{C_0}\,.\,{2^0} + {}^7{C_1}\,.\,{2^1} = 1 + 14 = 15$$

when $$r = 2$$,

sum of coefficient

$$ = {}^7{C_0}\,.\,{2^0} + {}^7{C_1}\,.\,{2^1} + {}^7{C_2}\,.\,{2^2}$$

$$ = 1 + 14 + 84$$

$$ = 99$$

when $$r = 3$$,

sum of coefficient

$$ = {}^7{C_0}\,.\,{2^0} + {}^7{C_1}\,.\,{2^1} + {}^7{C_2}\,.\,{2^2} + {}^7{C_3}\,.\,{2^3}$$

$$ = 1 + 14 + 84 + 280$$

$$ = 379$$

when $$r = 4$$,

sum of coefficient

$$ = {}^7{C_0}\,.\,{2^0} + {}^7{C_1}\,.\,{2^1} + {}^7{C_2}\,.\,{2^2} + {}^7{C_3}\,.\,{2^3} + {}^7{C_4}\,.\,{2^4}$$

$$ = 1 + 14 + 84 + 280 + 560$$

$$ = 939$$

$$\therefore$$ For r = 4 sum of coefficient = 939

To get value of r = 4, value of $${{7n} \over {n + 5}}$$ should be between 4 and 5.

$$\therefore$$ $$4 $$ \Rightarrow 4n + 20 $$\therefore$$ $$4n + 20 $$ \Rightarrow 3n > 20$$

$$ \Rightarrow n > {{20} \over 3}$$

$$ \Rightarrow n > 6.66$$

and

$$7n $$ \Rightarrow 2n $$ \Rightarrow n $$\therefore$$ $$6.66 $$\therefore$$ Possible integer values of $$n = 7,8,9,10,11,12$$

$$\therefore$$ Sum of values of $$n = 7 + 8 + 9 + 10 + 11 + 12$$

$$ = 57$$

</details>

---

### Q135. (JEE MAIN 2022 · hard)

If the coefficient of x^{10} in the binomial expansion of $${\left( {{{\sqrt x } \over {{5^{{1 \over 4}}}}} + {{\sqrt 5 } \over {{x^{{1 \over 3}}}}}} \right)^{60}}$$ is $${5^k}\,.\,l$$, where l, k $$\in$$ N and l is co-prime to 5, then k is equal to _____________.


**Answer:** 5

<details><summary>Solution</summary>

Given Binomial Expansion

$$ = {\left( {{{\sqrt x } \over {{5^{{1 \over 4}}}}} + {{\sqrt x } \over {{5^{{1 \over 3}}}}}} \right)^{60}}$$

$$\therefore$$ General term

$${T_{r + 1}} = {}^{60}{C_r}\,.\,{\left( {{{{x^{1/2}}} \over {{5^{1/4}}}}} \right)^{60 - r}}\,.\,{\left( {{{{5^{1/2}}} \over {{x^{1/3}}}}} \right)^r}$$

$$ = {}^{60}{C_r}\,.\,{5^{\left( {{r \over 4} - 15 + {r \over 2}} \right)}}\,.\,{x^{\left( {30 - {r \over 2} - {r \over 3}} \right)}}$$

$$ = {}^{60}{C_r}\,.\,{5^{\left( {{{3r - 60} \over 4}} \right)}}\,.\,{x^{\left( {{{180 - 5r} \over 6}} \right)}}$$

For x^{10} term,

$${{180 - 5r} \over 6} = 10$$

$$ \Rightarrow 5r = 120$$

$$ \Rightarrow r = 24$$

$$\therefore$$ Coefficient of $${x^{10}} = {}^{60}{C_{24}}\,.\,{5^{\left( {{{3 \times 24 - 60} \over 4}} \right)}}$$

$$ = {}^{60}{C_{24}}\,.\,{5^3}$$

$$ = {{60!} \over {24!\,\,36!}}\,.\,{5^3}$$

It is given that,

$${{60!} \over {24!\,\,36!}}\,.\,{5^3} = {5^k}\,.\,l$$ ...... (1)

Also given that, l is coprime to 5 means l can't be multiple of 5. So we have to find all the factors of 5 in 60!, 24! and 36!

[Note : Formula for exponent or degree of prime number in n!.

Exponent of p in $$n! = \left\lceil {{n \over p}} \right\rceil  + \left\lceil {{n \over {{p^2}}}} \right\rceil  + \left\lceil {{n \over {{p^3}}}} \right\rceil  + $$ ..... until 0 comes

here p is a prime number. ]

$$\therefore$$ Exponent of 5 in 60!

$$= \left\lceil {{{60} \over 5}} \right\rceil  + \left\lceil {{{60} \over {{5^2}}}} \right\rceil  + \left\lceil {{{60} \over {{5^3}}}} \right\rceil  + $$ .....

$$ = 12 + 2 + 0 + $$ .....

$$ = 14$$

Exponent of 5 in 24!

$$ = \left\lceil {{{24} \over 5}} \right\rceil  + \left\lceil {{{24} \over {{5^2}}}} \right\rceil  + \left\lceil {{{24} \over {{5^3}}}} \right\rceil  + $$ ......

$$ = 4 + 0 + 0$$ ......

$$ = 4$$

Exponent of 5 in 36!

$$ = \left\lceil {{{36} \over 5}} \right\rceil  + \left\lceil {{{36} \over {{5^2}}}} \right\rceil  + \left\lceil {{{36} \over {{5^3}}}} \right\rceil  + $$ .......

$$ = 7 + 1 + 0$$ ......

$$ = 8$$

$$\therefore$$ From equation (1), exponent of 5 overall

$${{{5^{14}}} \over {{5^4}\,.\,{5^8}}}\,.\,{5^3} = {5^k}$$

$$ \Rightarrow {5^5} = {5^k}$$

$$ \Rightarrow k = 5$$

</details>

---

### Q136. (JEE MAIN 2022 · medium)

If $$\left( {{}^{40}{C_0}} \right) + \left( {{}^{41}{C_1}} \right) + \left( {{}^{42}{C_2}} \right) + \,\,.....\,\, + \,\,\left( {{}^{60}{C_{20}}} \right) = {m \over n}{}^{60}{C_{20}}$$ m and n are coprime, then m + n is equal to ___________.


**Answer:** 102

<details><summary>Solution</summary>

Here property used is

$${}^n{C_r} + {}^n{C_{r + 1}} = {}^{n + 1}{C_{r + 1}}$$

Given, $${}^{40}{C_0} + {}^{41}{C_1} + {}^{42}{C_2} + \,\,....\,\, + \,\,{}^{60}{C_{20}} = {m \over n}{}^{60}{C_{20}}$$

As $${}^{40}{C_0} = {}^{41}{C_0} = 1$$

So, we replace $${}^{40}{C_0}$$ with $${}^{41}{C_0}$$.

$$ \Rightarrow {}^{41}{C_0} + {}^{41}{C_1} + {}^{42}{C_2} + \,\,.....\,\,\, + \,{}^{60}{C_{20}} = {m \over n}\,.\,{}^{60}{C_{20}}$$

$$ \Rightarrow {}^{42}{C_1} + {}^{42}{C_2} + \,\,.....\,\, + \,\,{}^{60}{C_{20}} = {m \over n}\,.\,{}^{60}{C_{20}}$$

$$ \Rightarrow {}^{43}{C_2} + {}^{43}{C_3} + \,\,.....\,\, + \,\,{}^{60}{C_{20}} = {m \over n}\,.\,{}^{60}{C_{20}}$$

$$ \Rightarrow {}^{44}{C_3} + {}^{44}{C_4} + \,\,.....\,\, + \,\,{}^{60}{C_{20}} = {m \over n}\,.\,{}^{60}{C_{20}}$$

$$ \Rightarrow {}^{45}{C_4} + {}^{45}{C_5} + \,\,.....\,\, + \,\,{}^{60}{C_{20}} = {m \over n}\,.\,{}^{60}{C_{20}}$$

$$ \vdots $$

$$ \Rightarrow {}^{60}{C_{19}} + {}^{60}{C_{20}} = {m \over n}\,.\,{}^{60}{C_{20}}$$

$$ \Rightarrow {}^{61}{C_{20}} = {m \over n}\,.\,{}^{60}{C_{20}}$$

$$ \Rightarrow {{61!} \over {20!\,41!}} = {m \over n}\,.\,{{60!} \over {20!\,40!}}$$

$$ \Rightarrow {{61} \over {41}} = {m \over n}$$

$$\therefore$$ m = 61 and n = 41

$$\therefore$$ m + n = 61 + 41 = 102

</details>

---

### Q137. (JEE MAIN 2022 · medium)

If the sum of the co-efficient of all the positive even powers of x in the binomial expansion of $${\left( {2{x^3} + {3 \over x}} \right)^{10}}$$ is $${5^{10}} - \beta \,.\,{3^9}$$, then $$\beta$$ is equal to ____________.


**Answer:** 83

<details><summary>Solution</summary>

Given, Binomial Expansion

$${\left( {2{x^3} + {3 \over x}} \right)^{10}}$$

General term

$${T_{r + 1}} = {}^{10}{C_r}\,.\,{(2{x^3})^{10 - r}}\,.\,{\left( {{3 \over x}} \right)^r}$$

$$ = {}^{10}{C_r}\,.\,{2^{10 - r}}\,.\,{3^r}\,.\,{x^{30 - 3r}}\,.\,{x^{ - r}}$$

$$ = {}^{10}{C_r}\,.\,{2^{10 - r}}\,.\,{3^r}\,.\,{x^{30 - 4r}}$$

For positive even power of x, 30 $$-$$ 4r should be even and positive.

For r = 0, 30 $$-$$ 4 $$\times$$ 0 = 30 (even and positive)

For r = 1, 30 $$-$$ 4 $$\times$$ 1 = 26 (even and positive)

For r = 2, 30 $$-$$ 4 $$\times$$ 2 = 22 (even and positive)

For r = 3, 30 $$-$$ 4 $$\times$$ 3 = 18 (even and positive)

For r = 4, 30 $$-$$ 4 $$\times$$ 4 = 14 (even and positive)

For r = 5, 30 $$-$$ 4 $$\times$$ 5 = 10 (even and positive)

For r = 6, 30 $$-$$ 4 $$\times$$ 6 = 6 (even and positive)

For r = 7, 30 $$-$$ 4 $$\times$$ 7 = 2 (even and positive)

For r = 8, 30 $$-$$ 4 $$\times$$ 8 = $$-$$2 (even but not positive)

So, for r = 1, 2, 3, 4, 5, 6 and 7 we can get positive even power of x.

$$\therefore$$ Sum of coefficient for positive even power of x

$$ = {}^{10}{C_0}\,.\,{2^{10}}\,.\,{3^0} + {}^{10}{C_1}\,.\,{2^9}\,.\,{3^1} + {}^{10}{C_2}\,.\,{2^8}\,.\,{3^2} + {}^{10}{C_3}\,.\,{2^7}\,.\,{3^3} + {}^{10}{C_4}\,.\,{2^6}\,.\,{3^4} + {}^{10}{C_5}\,.\,{2^5}\,.\,{3^5} + {}^{10}{C_6}\,.\,{2^4}\,.\,{3^6} + {}^{10}{C_7}\,.\,{2^3}\,.\,{3^7}$$

$$ = {}^{10}{C_{10}}\,.\,{2^{10}}\,.\,{3^0} + {}^{10}{C_1}\,.\,{2^9}\,.\,{3^1}\,\, + \,\,.....\,\, + \,\,{}^{10}{C_{10}}\,.\,{2^0}\,.\,{3^{10}} - \left[ {{}^{10}{C_8}\,.\,{2^2}\,.\,{3^8} + {}^{10}{C_9}\,.\,2\,.\,{3^9} + {}^{10}{C_{10}}\,.\,{2^0}\,.\,{3^{10}}} \right]$$

$$ = {(2 + 3)^{10}} - \left[ {45\,.\,4\,.\,{3^8} + 10\,.\,2\,.\,{3^9} + 1\,.\,1\,.\,{3^{10}}} \right]$$

$$ = {5^{10}} - \left[ {60 \times {3^9} + 20\,.\,{3^9} + 3\,.\,{3^9}} \right]$$

$$ = {5^{10}} - \left( {60 + 20 + 3} \right){3^9}$$

$$ = {5^{10}} - 83\,.\,{3^9}$$

$$\therefore$$ $$\beta  = 83$$

</details>

---

### Q138. (JEE MAIN 2022 · hard)

Let C_{r} denote the binomial coefficient of x^{r} in the expansion of $${(1 + x)^{10}}$$. If for $$\alpha$$, $$\beta$$ $$\in$$ R, $${C_1} + 3.2{C_2} + 5.3{C_3} + $$ ....... upto 10 terms $$ = {{\alpha  \times {2^{11}}} \over {{2^\beta } - 1}}\left( {{C_0} + {{{C_1}} \over 2} + {{{C_2}} \over 3} + \,\,.....\,\,upto\,10\,terms} \right)$$ then the value of $$\alpha$$ + $$\beta$$ is equal to ___________.


**Answer:** 286

<details><summary>Solution</summary>

Given,

$${C_1} + 3\,.\,2{C_2} + 5\,.\,3{C_3} + $$ ...... upto 10 terms

$$ = {{\alpha \,.\,{2^{11}}} \over {{2^\beta } - 1}}$$ ($${C_0} + {{{C_1}} \over 2} + {{{C_2}} \over 3}$$ + ..... upto 10 terms)

Now,

L.H.S. :-

$${C_1} + 3\,.\,2{C_2} + 5\,.\,3{C_3} + $$ ...... upto 10 terms

$$ = 1\,.\,1{C_1} + 3\,.\,2{C_2} + 5\,.\,3{C_3} + $$ ..... upto 10 terms

$$ = \sum\limits_{r = 1}^{10} {r\,.\,(2r - 1){}^{10}{C_r}} $$

$$ = \sum\limits_{r = 1}^{10} {(2{r^2} - r)\,.\,{}^{10}{C_r}} $$

$$ = 2\,.\,\sum\limits_{r = 1}^{10} {{r^2}\,.\,{}^{10}{C_r} - \sum\limits_{r = 1}^{10} {r\,.\,{}^n{C_r}} } $$

[We know, $$\sum\limits_{r = 1}^n {r\,.\,{}^n{C_r} = n\,.\,{2^{n - 1}}} $$

and $$\sum\limits_{r = 1}^n {{r^2}\,.\,{}^n{C_r} = \sum\limits_{r = 1}^n {(r\,.\,{}^n{C_r})\,.\,r} } $$

$$ = \sum\limits_{r = 1}^n {\left( {r\,.\,{n \over r}\,.\,{}^{n - 1}{C_{r - 1}}} \right)\,.\,r} $$

$$ = \sum\limits_{r = 1}^n {\left( {n\,.\,{}^{n - 1}{C_{r - 1}}} \right)\,.\,r} $$

$$ = n\sum\limits_{r = 1}^n {(r - 1 + 1){}^{n - 1}{C_{r - 1}}} $$

$$ = n\,.\,\sum\limits_{r = 1}^n {(r - 1)\,.\,{}^{n - 1}{C_{r - 1}} + n\,.\,\sum\limits_{r = 1}^n {{}^{n - 1}{C_{r - 1}}} } $$

$$ = n\,.\,(n - 1)\,.\,{2^{n - 2}} + n\,.\,{2^{n - 1}}$$]

$$ = 2\left( {n(n - 1){2^{n - 2}} + n\,.\,{2^{n - 1}}} \right) - n\,.\,{2^{n - 1}}$$

Put $$n = 10$$

$$ = 2\left( {10\,.\,9\,.\,{2^8} + 10\,.\,{2^9}} \right) - 10\,.\,{2^9}$$

$$ = 45\,.\,{2^{10}} + 10\,.\,{2^{10}} - 5\,.\,{2^{10}}$$

$$ = {2^{10}}(45 + 10 - 5)$$

$$ = {2^{10}}\,.\,(50)$$

$$ = 25\,.\,{2^{11}}$$

R.H.S. :-

$${{\alpha \,.\,{2^{11}}} \over {{2^\beta } - 1}}$$ ($${C_0} + {{{C_1}} \over 2} + {{{C_2}} \over 3} + $$ ..... upto 10 terms)

$${{\alpha \,.\,{2^{11}}} \over {{2^\beta } - 1}}$$ ($${{{C_0}} \over 1} + {{{C_1}} \over 2} + {{{C_2}} \over 3} + $$ ..... upto 10 terms)

$${{\alpha \,.\,{2^{11}}} \over {{2^\beta } - 1}}\left( {\sum\limits_{r = 0}^n {{{{}^n{C_r}} \over {r + 1}}} } \right)$$

$$ = {{\alpha \,.\,{2^{11}}} \over {{2^\beta } - 1}}\left( {\sum\limits_{r = 0}^n {{{{}^{n + 1}{C_{r + 1}}} \over {n + 1}}} } \right)$$

$$ = {{\alpha \,.\,{2^{11}}} \over {{2^\beta } - 1}}\left( {{{{}^{n + 1}{C_1} + {}^{n + 1}{C_2} + \,\,....\,\, + \,\,{}^{n + 1}{C_{n + 1}}} \over {n + 1}}} \right)$$

$$ = {{\alpha \,.\,{2^{11}}} \over {{2^\beta } - 1}}\left( {{{{}^{n + 1}{C_0} + {}^{n + 1}{C_2} + \,\,....\,\, + \,\,{}^{n + 1}{C_{n + 1}} - {}^{n + 1}{C_0}} \over {n + 1}}} \right)$$

$$ = {{\alpha \,.\,{2^{11}}} \over {{2^\beta } - 1}}\left( {{{{2^{n + 1}} - 1} \over {n + 1}}} \right)$$

Putting value of $$n = 10$$, we get

$$ = {{\alpha \,.\,{2^{11}}} \over {{2^\beta } - 1}}\left( {{{{2^{11}} - 1} \over {11}}} \right)$$

Using L.H.S. = R.H.S.

$$ \Rightarrow 25\,.\,{2^{11}} = {{\alpha \,.\,{2^{11}}} \over {{2^\beta } - 1}}\left( {{{{2^{11}} - 1} \over {11}}} \right)$$

$$ \Rightarrow 25\,.\,{2^{11}} = {2^{11}}\left( {{\alpha  \over {11}}} \right)\left( {{{{2^{11}} - 1} \over {{2^\beta } - 1}}} \right)$$

By comparing both sides,

$${\alpha  \over {11}} = 25 \Rightarrow \alpha  = 275$$

and $${{{2^{11}} - 1} \over {{2^\beta } - 1}} = 1$$

$$ \Rightarrow {2^{11}} = {2^\beta }$$

$$ \Rightarrow \beta  = 11$$

$$\therefore$$ $$\alpha  + \beta  = 275 + 11 = 286$$

</details>

---

### Q139. (JEE MAIN 2022 · medium)

The remainder on dividing 1 + 3 + 3^{2} + 3^{3} + ..... + 3^{2021} by 50 is _________.


**Answer:** 4

<details><summary>Solution</summary>

Given,

$$1 + 3 + {3^2} + {3^3} + \,\,.....\,\, + \,\,{3^{2021}}$$

$$ = {3^0} + {3^1} + {3^2} + {3^3} + \,\,....\,\, + \,\,{3^{2021}}$$

This is a G.P with common ratio = 3

$$\therefore$$ Sum $$ = {{1({3^{2022}} - 1)} \over {3 - 1}}$$

$$ = {{{3^{2022}} - 1} \over 2}$$

$$ = {{{{({3^2})}^{2011}} - 1} \over 2}$$

$$ = {{{{(10 - 1)}^{1011}} - 1} \over 2}$$

$$ = {{\left[ {{}^{1011}{C_0}\,.\,{{10}^{1011}} - {}^{1011}{C_1}\,.\,{{10}^{1010}} + \,\,.....\,\, - \,\,{}^{1011}{C_{1009}}\,.\,{{(10)}^2} + {}^{1011}{C_{1010}}\,.\,10 - {}^{1011}{C_{1011}}} \right] - 1} \over 2}$$

$$ = {{{{10}^2}\left[ {{}^{1011}{C_0}\,.\,{{(10)}^{1009}} - {}^{1011}{C_1}\,.\,(1008) + \,\,.....\,\,{}^{1011}{C_{1009}}} \right] + 10110 - 1 - 1} \over 2}$$

$$ = {{100k + 10110 - 2} \over 2}$$

$$ = {{100k + 10108} \over 2}$$

$$ = 50k + 5054$$

$$ = 50k + 50 \times 101 + 4$$

$$ = 50[k + 101] + 4$$

$$ = 50k' + 4$$

$$\therefore$$ By dividing 50 we get remainder as 4.

</details>

---

### Q140. (JEE MAIN 2021 · medium)

$$\sum\limits_{k = 0}^{20} {{{\left( {{}^{20}{C_k}} \right)}^2}} $$ is equal to :

A. $${}^{40}{C_{21}}$$
B. $${}^{40}{C_{19}}$$
C. $${}^{40}{C_{20}}$$
D. $${}^{41}{C_{20}}$$

**Answer:** C

<details><summary>Solution</summary>

$$\sum\limits_{k = 0}^{20} {{{\left( {{}^{20}{C_k}} \right)}^2}} $$ 

= $${\left( {{}^{20}{C_0}} \right)^2} + {\left( {{}^{20}{C_1}} \right)^2} + {\left( {{}^{20}{C_2}} \right)^2} + .... + {\left( {{}^{20}{C_{20}}} \right)^2}$$

= ^{40}C_{20}

**Using the formula :**

$${\left( {{}^n{C_0}} \right)^2} + {\left( {{}^n{C_1}} \right)^2} + {\left( {{}^n{C_2}} \right)^2} + .... + {\left( {{}^n{C_n}} \right)^2} = {}^{2n}{C_n}$$

</details>

---

### Q141. (JEE MAIN 2021 · medium)

If $${{}^{20}{C_r}}$$ is the co-efficient of x^{r} in the expansion of (1 + x)^{20}, then the value of $$\sum\limits_{r = 0}^{20} {{r^2}.{}^{20}{C_r}} $$ is equal to :

A. $$420 \times {2^{19}}$$
B. $$380 \times {2^{19}}$$
C. $$380 \times {2^{18}}$$
D. $$420 \times {2^{18}}$$

**Answer:** D

<details><summary>Solution</summary>

$$\sum\limits_{r = 0}^{20} {{r^2}.{}^{20}{C_r}} $$

$$\sum {(4(r - 1) + r).{}^{20}{C_r}} $$

$$\sum {r(r - 1).{{20 \times 19} \over {r(r - 1)}}} .{}^{18}{C_r} + r.{{20} \over r}.\sum {{}^{19}{C_{r - 1}}} $$

$$ \Rightarrow 20 \times {19.2^{18}} + {20.2^{19}}$$

$$ \Rightarrow 420 \times {2^{18}}$$

</details>

---

### Q142. (JEE MAIN 2021 · medium)

A possible value of 'x', for which the ninth term in the expansion of $${\left\{ {{3^{{{\log }_3}\sqrt {{{25}^{x - 1}} + 7} }} + {3^{\left( { - {1 \over 8}} \right){{\log }_3}({5^{x - 1}} + 1)}}} \right\}^{10}}$$ in the increasing powers of $${3^{\left( { - {1 \over 8}} \right){{\log }_3}({5^{x - 1}} + 1)}}$$ is equal to 180, is :

A. 0
B. $$-$$1
C. 2
D. 1

**Answer:** D

<details><summary>Solution</summary>

$${}^{10}{C_8}({25^{(x - 1)}} + 7) \times {({5^{(x - 1)}} + 1)^{ - 1}} = 180$$

$$ \Rightarrow {{{{25}^{x - 1}} + 7} \over {{5^{(x - 1)}} + 1}} = 4$$

$$ \Rightarrow {{{t^2} + 7} \over {t + 1}} = 4$$;

$$\Rightarrow$$ t = 1, 3 = 5^{x $$-$$ 1}

$$\Rightarrow$$ x $$-$$ 1 = 0 (one of the possible value).

$$\Rightarrow$$ x = 1

</details>

---

### Q143. (JEE MAIN 2021 · medium)

If the coefficients of x^{7} in $${\left( {{x^2} + {1 \over {bx}}} \right)^{11}}$$ and x^{$$-$$7} in $${\left( {{x} - {1 \over {bx^2}}} \right)^{11}}$$, b $$\ne$$ 0, are equal, then the value of b is equal to :

A. 2
B. $$-$$1
C. 1
D. $$-$$2

**Answer:** C

<details><summary>Solution</summary>

Coefficient of x^{7} in $${\left( {{x^2} + {1 \over {bx}}} \right)^{11}}$$ :

General Term = $${}^{11}{C_r}{({x^2})^{11 - r}}.{\left( {{1 \over {bx}}} \right)^r}$$

= $${}^{11}{C_r}{x^{22 - 3r}}.{1 \over {{b^r}}}$$

$$22 - 3r = 7$$

$$r = 5$$

$$\therefore$$ Required Term = $${}^{11}{C_5}.{1 \over {{b^5}}}.{x^7}$$

Coefficient of x^{$$-$$7} in $${\left( {x - {1 \over {b{x^2}}}} \right)^{11}}$$ :

General Term = $${}^{11}{C_r}{(x)^{11 - r}}.{\left( { - {1 \over {b{x^2}}}} \right)^r}$$

= $${}^{11}{C_r}{x^{11 - 3r}}.{{{{( - 1)}^r}} \over {{b^r}}}$$

$$11 - 3r =  - 7$$ $$\therefore$$ $$r = 6$$

$$ \therefore $$ Required Term = $${}^{11}{C_6}.{1 \over {{b^6}}}{x^{ - 7}}$$

According to the question,

$${}^{11}{C_5}.{1 \over {{b^5}}} = {}^{11}{C_6}.{1 \over {{b^6}}}$$

Since, b $$\ne$$ 0 $$\therefore$$ b = 1

</details>

---

### Q144. (JEE MAIN 2021 · medium)

The sum of all those terms which are rational numbers in the 

expansion of (2^{1/3} + 3^{1/4})^{12} is :

A. 89
B. 27
C. 35
D. 43

**Answer:** D

<details><summary>Solution</summary>

$${T_{r + 1}} = {}^{12}{C_r}{\left( {{2^{1/3}}} \right)^r}.{\left( {{3^{1/4}}} \right)^{12 - 4}}$$

T_{r + 1} will be rational number when r = 0, 3, 6, 9, 12 & r = 0, 4, 8, 12

$$\Rightarrow$$ r = 0, 12

T_{1} + T_{13} = 1 $$\times$$ 3^{3} + 1 $$\times$$ 2^{4} $$\times$$ 1

= 24 + 16 = 43

</details>

---

### Q145. (JEE MAIN 2021 · medium)

If the greatest value of the term independent of 'x' in the 

expansion of $${\left( {x\sin \alpha  + a{{\cos \alpha } \over x}} \right)^{10}}$$ is $${{10!} \over {{{(5!)}^2}}}$$, then the value of 'a' is equal to :

A. $$-$$1
B. 1
C. $$-$$2
D. 2

**Answer:** D

<details><summary>Solution</summary>

$${T_{r + 1}} = {}^{10}{C_r}{(x\sin \alpha )^{10 - r}}{\left( {{{a\cos \alpha } \over x}} \right)^r}$$

r = 0, 1, 2, ......., 10

T_{r + 1} will be independent of x when 10 $$-$$ 2r = 0 $$\Rightarrow$$ r = 5

$${T_6} = {}^{10}{C_5}{(x\sin \alpha )^5} \times {\left( {{{a\cos \alpha } \over x}} \right)^5}$$

$$ = {}^{10}{C_5} \times {a^5} \times {1 \over {{2^5}}}{(\sin 2\alpha )^5}$$

will be greatest when sin2$$\alpha$$ = 1

$$ \Rightarrow {}^{10}{C_5}{{{a^5}} \over {{2^5}}} = {}^{10}{C_5} \Rightarrow a = 2$$

</details>

---

### Q146. (JEE MAIN 2021 · hard)

The lowest integer which is greater 

than $${\left( {1 + {1 \over {{{10}^{100}}}}} \right)^{{{10}^{100}}}}$$ is ______________.

A. 3
B. 4
C. 2
D. 1

**Answer:** A

<details><summary>Solution</summary>

Let $$P = {\left( {1 + {1 \over {{{10}^{100}}}}} \right)^{{{10}^{100}}}}$$

Let $$x = {10^{100}}$$

$$ \Rightarrow P = {\left( {1 + {1 \over x}} \right)^x}$$

$$ \Rightarrow P = 1 + (x)\left( {{1 \over x}} \right) + {{(x)(x - 1)} \over {\left| \!{\underline {\,
  2 \,}} \right. }}.{1 \over {{x^2}}} + {{(x)(x - 1)(x - 2)} \over {\left| \!{\underline {\,
  3 \,}} \right. }}.{1 \over {{x^3}}} + ....$$

(upto 10^{100} + 1 terms)

$$ \Rightarrow P = 1 + 1 + \left( {{1 \over {\left| \!{\underline {\,
  2 \,}} \right. }} - {1 \over {\left| \!{\underline {\,
  2 \,}} \right. {x^2}}}} \right) + \left( {{1 \over {\left| \!{\underline {\,
  3 \,}} \right. }} - ...} \right) + ...$$ so on

$$ \Rightarrow P = 2 + \left( {Positive\,value\,less\,than\,{1 \over {\left| \!{\underline {\,
  2 \,}} \right. }} + {1 \over {\left| \!{\underline {\,
  3 \,}} \right. }} + {1 \over {\left| \!{\underline {\,
  4 \,}} \right. }} + ...} \right)$$

Also $$e = 1 + {1 \over {\left| \!{\underline {\,
  1 \,}} \right. }} + {1 \over {\left| \!{\underline {\,
  2 \,}} \right. }} + {1 \over {\left| \!{\underline {\,
  3 \,}} \right. }} + {1 \over {\left| \!{\underline {\,
  4 \,}} \right. }} + ...$$

$$ \Rightarrow {1 \over {\left| \!{\underline {\,
  2 \,}} \right. }} + {1 \over {\left| \!{\underline {\,
  3 \,}} \right. }} + {1 \over {\left| \!{\underline {\,
  4 \,}} \right. }} + ... = e - 2$$

$$\Rightarrow$$ P = 2 + (positive value less than e $$-$$ 2)

$$\Rightarrow$$ P $$\in$$ (2, 3)

$$\Rightarrow$$ least integer value of P is 3

</details>

---

### Q147. (JEE MAIN 2021 · medium)

If b is very small as compared to the value of a, so that the cube and other higher powers of $${b \over a}$$ can be neglected in the identity $${1 \over {a - b}} + {1 \over {a - 2b}} + {1 \over {a - 3b}} + ..... + {1 \over {a - nb}} = \alpha n + \beta {n^2} + \gamma {n^3}$$, then the value of $$\gamma$$ is :

A. $${{{a^2} + b} \over {3{a^3}}}$$
B. $${{a + b} \over {3{a^2}}}$$
C. $${{{b^2}} \over {3{a^3}}}$$
D. $${{a + {b^2}} \over {3{a^3}}}$$

**Answer:** C

<details><summary>Solution</summary>

$${(a - b)^{ - 1}} + {(a - 2b)^{ - 1}} + .... + {(a - nb)^{ - 1}}$$

$$ = {1 \over a}\sum\limits_{r = 1}^n {{{\left( {1 - {{rb} \over a}} \right)}^{ - 1}}} $$

$$ = {1 \over a}\sum\limits_{r = 1}^n {\left\{ {\left( {1 + {{rb} \over a} + {{{r^2}{b^2}} \over {{a^2}}}} \right) + (terms\,to\,be\,neglected)} \right\}} $$

$$ = {1 \over a}\left[ {n + {{n(n + 1)} \over 2}.{b \over a} + {{n(n + 1)(2n + 1)} \over 6}.{{{b^2}} \over {{a^2}}}} \right]$$

$$ = {1 \over a}\left[ {{n^3}\left( {{{{b^2}} \over {3{a^2}}}} \right) + .....} \right]$$

So, $$\gamma  = {{{b^2}} \over {3{a^3}}}$$

</details>

---

### Q148. (JEE MAIN 2021 · medium)

For the natural numbers m, n, if $${(1 - y)^m}{(1 + y)^n} = 1 + {a_1}y + {a_2}{y^2} + .... + {a_{m + n}}{y^{m + n}}$$ and $${a_1} = {a_2} = 10$$, then the value of (m + n) is equal to :

A. 88
B. 64
C. 100
D. 80

**Answer:** D

<details><summary>Solution</summary>

$${(1 - y)^m}{(1 + y)^n} = 1 + {a_1}y + {a_2}{y^2} + .... + {a_{m + n}}{y^{m + n}}$$

Given, ($${a_1} = {a_2} = 10$$)$$(1 - my + {}^m{C_2}{y^2} + .....)(1 + ny + {}^n{C_2}{y^2} + .....) = 1 + {a_1}y + {a_2}{y^2} + ....$$

$$ \Rightarrow n - m = 10$$ ..... (i)

$$ \Rightarrow {}^m{C_2} + {}^n{C_2} - mn = 10$$...... (ii)

$${{m(m - 1)} \over 2} + {{n(n - 1)} \over 2} - mn = 10$$

$$ \Rightarrow {{{m^2} - m} \over 2} + {{(10 + m)(9 + m)} \over 2} - m(10 + m) = 10$$

$$ \Rightarrow {m^2} - m + {m^2} + 19m + 90 - 2({m^2} + 10m) = 20$$

$$ \Rightarrow 18m + 90 - 20m = 20$$

$$ \Rightarrow 2m = 70$$

$$ \Rightarrow m = 35$$ & $$n = 45$$

$$m + n = 80$$

</details>

---

### Q149. (JEE MAIN 2021 · medium)

The coefficient of x^{256} in the expansion of 

(1 $$-$$ x)^{101} (x^{2} + x + 1)^{100} is :

A. $${}^{100}{C_{16}}$$
B. $${}^{100}{C_{15}}$$
C. $$-$$ $${}^{100}{C_{16}}$$
D. $$-$$ $${}^{100}{C_{15}}$$

**Answer:** B

<details><summary>Solution</summary>

$${(1 - x)^{101}}{({x^2} + x + 1)^{100}}$$

Coefficient of $${x^{256}} = {[(1 - x)(1 + x + {x^2})]^{100}}(1 - x) = {(1 - {x^3})^{100}}(1 - x)$$

$$ \Rightarrow ({}^{100}{C_0} - {}^{100}{C_1}{x^3} + {}^{100}{C_2}{x^6} - {}^{100}{C_3}{x^9}...)(1 - x)$$

$$\sum {{{( - 1)}^r}{}^{100}{C_r}{x^{3r}}(1 - x)} $$

$$ \Rightarrow 3r = 256$$ or $$255 \Rightarrow r = {{256} \over 3}$$ (Reject)

r = 85

Coefficient = $${}^{100}{C_{85}} = {}^{100}{C_{15}}$$

</details>

---

### Q150. (JEE MAIN 2021 · medium)

Let (1 + x + 2x^{2})^{20} = a_{0} + a_{1}x + a_{2}x^{2} + .... + a_{40}x^{40}. Then a_{1} + a_{3} + a_{5} + ..... + a_{37} is equal to

A. 2^{20}(2^{20} $$-$$ 21)
B. 2^{19}(2^{20} $$-$$ 21)
C. 2^{19}(2^{20} $$+$$ 21)
D. 2^{20}(2^{20} $$+$$ 21)

**Answer:** B

<details><summary>Solution</summary>

$${(1 + x + 2{x^2})^{20}} = {a_0} + {a_1}x + {a_2}{x^2} + .... + {a_{40}}{x^{40}}$$

Put x = 1

$$ \Rightarrow {4^{20}} = {a_0} + {a_1} + ....... + {a_{40}}$$ ..... (i)

Put x = $$-$$1

$$ \Rightarrow {2^{20}} = {a_0} - {a_1} + ....... +  - {a_{39}} + {a_{40}}$$ ..... (ii)

by (i) $$-$$ (ii) we get,

$${4^{20}} - {2^{20}} = 2({a_1} + {a_3} + ...... + {a_{37}} + {a_{39}})$$

$$ \Rightarrow {a_1} + {a_3} + ...... + {a_{37}} = {2^{39}} - {2^{19}} - {a_{39}}$$ ..... (iii)

a_{39} = coeff. x^{39} in (1 + x + 2x^{2})^{20}

$$ = {{20!} \over {0!1!9!}}{(1)^0}{(1)^1}{(2)^{19}}$$

$$ = {20.2^{19}}$$

$$ \therefore $$ $${a_1} + {a_3} + ...... + {a_{37}} = {2^{39}} - {2^{19}}.21$$

$$ \Rightarrow {2^{19}}({2^{20}} - 21)$$

</details>

---

### Q151. (JEE MAIN 2021 · medium)

The value of $$\sum\limits_{r = 0}^6 {\left( {{}^6{C_r}\,.\,{}^6{C_{6 - r}}} \right)} $$ is equal to :

A. 924
B. 1024
C. 1124
D. 1324

**Answer:** A

<details><summary>Solution</summary>

Given,

$$\sum\limits_{r = 0}^6 {{}^6{C_r}{}^6{C_{6 - r}}} $$

= $${}^6{C_0}.{}^6{C_6} + {}^6{C_1}.{}^6{C_5} + ... + {}^6{C_6}.{}^6{C_0}$$

Now,

$$\eqalign{
  &  = \left( {{}^6{C_0} + {}^6{C_1}x + {}^6{C_2}{x^2} + ... + {}^6{C_6}{x^6}} \right)  \cr 
  & \left( {{}^6{C_0} + {}^6{C_1}x + {}^6{C_2}{x^2} + ... + {}^6{C_6}{x^6}} \right) \cr} $$

Comparing coefficient of x^{6} both sides

$${}^6{C_0}.{}^6{C_6} + {}^6{C_1}.{}^6{C_5} + ... + {}^6{C_6}.{}^6{C_0}$$

= $${}^{12}{C_6}$$ = 924

</details>

---

### Q152. (JEE MAIN 2021 · medium)

If the fourth term in the expansion of $${(x + {x^{{{\log }_2}x}})^7}$$ is 4480, then the value of x where x$$\in$$N is equal to :

A. 3
B. 1
C. 4
D. 2

**Answer:** D

<details><summary>Solution</summary>

T_{4} = $${}^7{C_3}{x^4}{({x^{{{\log }_2}x}})^3} = 4480$$

$$ \Rightarrow 35{x^4}{({x^{{{\log }_2}x}})^3} = 4480$$

$$ \Rightarrow {x^4}{({x^{{{\log }_2}x}})^3} = 128$$

take log w.r.t. base 2 we get,

$$4{\log _2}x + 3{\log _2}({x^{{{\log }_2}x}}) = {\log _2}128$$

Let $${\log _2}x = y$$

$$4y + 3{y^2} = 7$$

$$ \Rightarrow y = 1,{{ - 7} \over 3}$$

$$ \Rightarrow {\log _2}x = 1,{{ - 7} \over 3}$$

$$ \Rightarrow $$ $$x = 2,x = {2^{ - 7/3}}$$

</details>

---

### Q153. (JEE MAIN 2021 · medium)

If n is the number of irrational terms in the 
expansion of $${\left( {{3^{1/4}} + {5^{1/8}}} \right)^{60}}$$, then (n $$-$$ 1) is divisible by :

A. 30
B. 8
C. 7
D. 26

**Answer:** D

<details><summary>Solution</summary>

$${T_{r + 1}} = {}^{60}{C_r}{\left( {{3^{1/4}}} \right)^{60 - r}}{\left( {{5^{1/8}}} \right)^r}$$

rational if $${{60 - r} \over 4},{r \over 8}$$, both are whole numbers, $$r \in \{ 0,1,2,......60\} $$

$${{60 - r} \over 4} \in W \Rightarrow r \in \{ 0,4,8,....60\} $$

and $${r \over 8} \in W \Rightarrow r \in \{ 0,8,16,.....56\} $$

$$ \therefore $$ Common terms $$r \in \{ 0,8,16,.....56\} $$

So, 8 terms are rational

Then Irrational terms = $$61 - 8 = 53 = n$$

$$ \therefore $$ $$n - 1 = 52 = 13 \times {2^2}$$

Factors 1, 2, 4, 13, 26, 52

</details>

---

### Q154. (JEE MAIN 2021 · easy)

Let [ x ] denote greatest integer less than or equal to x. If for n$$\in$$N, 

$${(1 - x + {x^3})^n} = \sum\limits_{j = 0}^{3n} {{a_j}{x^j}} $$, 

then $$\sum\limits_{j = 0}^{\left[ {{{3n} \over 2}} \right]} {{a_{2j}} + 4} \sum\limits_{j = 0}^{\left[ {{{3n - 1} \over 2}} \right]} {{a_{2j}} + 1} $$ is equal to :

A. 2^{n $$-$$ 1}
B. n
C. 2
D. 1

**Answer:** C

<details><summary>Solution</summary>

$${(1 - x + {x^3})^n} = \sum\limits_{j = 0}^{3n} {{a_j}{x^j}} $$

$$(1 - x + {x^3}) = {a_0} + {a_1}x + {a_2}{x^2} + ...... + {a_{3n}}{x^{3n}}$$

Put x = 1

$$1 = {a_0} + {a_1} + {a_2} + {a_3} + {a_4} + ........ + {a_{3n}}$$ ...... (1)

Put x = $$-$$1

$$1 = {a_0} - {a_1} + {a_2} - {a_3} + {a_4} + ........( - 1){}^{3n}{a_{3n}}$$ ..... (2)

Add (1) + (2)

$$ \Rightarrow {a_0} + {a_2} + {a_4} + {a_6} + ...... = 1$$

Sub (1) $$-$$ (2)

$$ \Rightarrow {a_1} + {a_3} + {a_5} + {a_7} + ...... = 0$$

Now, $$\sum\limits_{j = 0}^{\left[ {{{3n} \over 2}} \right]} {{a_{2j}}}  + 4\sum\limits_{j = 0}^{\left[ {{{3n - 1} \over 2}} \right]} {{a_{2j }}} + 1 $$

$$ = ({a_0} + {a_2} + {a_4} + ......) + 4({a_1} + {a_3} + .....)$$

$$ = 1 + 4 \times 0$$ + 1

$$ = 1 + 1 = 2$$

</details>

---

### Q155. (JEE MAIN 2021 · medium)

The maximum value of the term independent of 't' in the expansion 
of $${\left( {t{x^{{1 \over 5}}} + {{{{(1 - x)}^{{1 \over {10}}}}} \over t}} \right)^{10}}$$ where x$$\in$$(0, 1) is :

A. $${{10!} \over {\sqrt 3 {{(5!)}^2}}}$$
B. $${{2.10!} \over {3\sqrt 3 {{(5!)}^2}}}$$
C. $${{10!} \over {3{{(5!)}^2}}}$$
D. $${{2.10!} \over {3{{(5!)}^2}}}$$

**Answer:** B

<details><summary>Solution</summary>

$${T_{r + 1}} = {}^{10}{C_r}{(t{x^{1/5}})^{10 - r}}{\left[ {{{{{(1 - x)}^{1/10}}} \over t}} \right]^r}$$

$$ = {}^{10}{C_r}{t^{(10 - 2r)}} \times {x^{{{10 - r} \over 5}}} \times {(1 - x)^{{r \over {10}}}}$$

$$ \Rightarrow 10 - 2r = 0 \Rightarrow r = 5$$

$$ \therefore $$ $${T_6} = {}^{10}{C_5} \times x\sqrt {1 - x} $$

At maximum, $${{d{T_6}} \over {dx}} = {}^{10}{C_5}\left[ {\sqrt {1 - x}  - {x \over {2\sqrt {1 - x} }}} \right] = 0$$

$$ \Rightarrow $$ $$ 1 - x = x/2 \Rightarrow 3x = 2 \Rightarrow x = 2/3$$

$${T_6}{|_{\max }} = {{10!} \over {5!5!}} \times {2 \over {3\sqrt 3 }}$$ = $${{2.10!} \over {3\sqrt 3 {{(5!)}^2}}}$$

</details>

---

### Q156. (JEE MAIN 2021 · medium)

If $$n \ge 2$$ is a positive integer, then the sum of the series $${}^{n + 1}{C_2} + 2\left( {{}^2{C_2} + {}^3{C_2} + {}^4{C_2} + ... + {}^n{C_2}} \right)$$ is :

A. $${{n(2n + 1)(3n + 1)} \over 6}$$
B. $${{n(n + 1)(2n + 1)} \over 6}$$
C. $${{n{{(n + 1)}^2}(n + 2)} \over {12}}$$
D. $${{n(n - 1)(2n + 1)} \over 6}$$

**Answer:** B

<details><summary>Solution</summary>

$${}^{n + 1}{C_2} + 2\left( {{}^2{C_2} + {}^3{C_2} + {}^4{C_2} + ........ + {}^n{C_2}} \right)$$

$${}^{n + 1}{C_2} + 2\left( {{}^3{C_2} + {}^3{C_2} + {}^4{C_2} + ........ + {}^n{C_2}} \right)$$

use $$\left\{ {{}^n{C_{r + 1}} + {}^n{C_r} = {}^{n + 1}{C_r}} \right\}$$

$$ = {}^{n + 1}{C_2} + 2\left( {{}^4{C_3} + {}^4{C_2} + {}^5{C_3} + ........ + {}^n{C_2}} \right)$$

$$ = {}^{n + 1}{C_2} + 2\left( {{}^5{C_3} + {}^5{C_2} + ........ + {}^n{C_2}} \right)$$

$$\eqalign{
  & .  \cr 
  & .  \cr 
  & .  \cr 
  & .  \cr 
  & . \cr} $$

$$ = {}^{n + 1}{C_2} + 2\left( {{}^n{C_3} + {}^n{C_2}} \right)$$

$$ = {}^{n + 1}{C_2} + 2.{}^{n + 1}{C_3}$$

$$ = {{(n + 1)n} \over 2} + 2.{{(n + 1)(n)(n - 1)} \over {2.3}}$$

$$ = {{n(n + 1)(2n + 1)} \over 6}$$

</details>

---

### Q157. (JEE MAIN 2021 · medium)

The value of

-^{15}C_{1} + 2.^{15}C_{2} – 3.^{15}C_{3} + ... - 15.^{15}C_{15} + ^{14}C_{1} + ^{14}C_{3} + ^{14}C_{5} + ...+ ^{14}C_{11} is :

A. 2^{13} - 13
B. 2^{16} - 1
C. 2^{14}
D. 2^{13} - 14

**Answer:** D

<details><summary>Solution</summary>

$$ - {}^{15}{C_1} + 2.{}^{15}{C_2} - 3.{}^{15}{C_3} + ....\,. - 15.{}^{15}{C_{15}}$$

$$ = \sum\limits_{r = 1}^{15} {{{( - 1)}^r}.r.{}^{15}{C_r}} $$

$$ = \sum\limits_{r = 1}^{15} {{{( - 1)}^2}.r.{{15} \over r}} .{}^{14}{C_{r - 1}}$$

$$ = 15\sum\limits_{r = 1}^{15} {{{( - 1)}^2}.{}^{14}{C_{r - 1}}} $$

$$ = 15\left( { - {}^{14}{C_0} + {}^{14}{C_1} - {}^{14}{C_2} + .... - {}^{14}{C_{14}}} \right)$$

$$ = 15(0) = 0$$

We know,

$$ \Rightarrow $$2^{14 - 1}$$ =  {}^{14}{C_1} + {}^{14}{C_3} + {}^{14}{C_5} .... + {}^{14}{C_{13}}$$

$$ \Rightarrow $$2^{13}$$ =  {}^{14}{C_1} + {}^{14}{C_3} + {}^{14}{C_5} .... + {}^{14}{C_{13}}$$

Also let, S = ^{14}C_{1} + ^{14}C_{3} + ^{14}C_{5} + ...+ ^{14}C_{11}

$$ \Rightarrow $$ S  + ^{14}C_{13} = ^{14}C_{1} + ^{14}C_{3} + ^{14}C_{5} + ...+ ^{14}C_{11} + ^{14}C_{13}

$$ \Rightarrow $$ S  + ^{14}C_{13} = 2^{13}

$$ \Rightarrow $$ S + 14 = 2^{13}

$$ \Rightarrow $$ S = 2^{13} - 14

**Other Method :**

We know, $${(1 - x)^{15}} = {}^{15}{C_0} - {}^{15}{C_1}x + {}^{15}{C_2}{x^2} - ..... - {}^{15}{C_{15}}{x^{15}}$$

Differentiating both sides with respect to x, 

$$15{(1 - x)^{14}}( - 1) =  - {}^{15}{C_1} + 2{}^{15}{C_2}x - 3{}^{15}{C_3}{x^2} + ....... - 15{}^{15}{C_{15}}{x^{14}}$$

Put $$x = 1$$

$$ \Rightarrow 0 =  - {}^{15}{C_1} + 2{}^{15}{C_2} - 3{}^{15}{C_3} + .... - 15{}^{15}{C_{15}}$$

We know,

$$ \Rightarrow $$2^{14 - 1}$$ =  {}^{14}{C_1} + {}^{14}{C_3} + {}^{14}{C_5} .... + {}^{14}{C_{13}}$$

$$ \Rightarrow $$2^{13}$$ =  {}^{14}{C_1} + {}^{14}{C_3} + {}^{14}{C_5} .... + {}^{14}{C_{13}}$$

Also let, S = ^{14}C_{1} + ^{14}C_{3} + ^{14}C_{5} + ...+ ^{14}C_{11}

$$ \Rightarrow $$ S  + ^{14}C_{13} = ^{14}C_{1} + ^{14}C_{3} + ^{14}C_{5} + ...+ ^{14}C_{11} + ^{14}C_{13}

$$ \Rightarrow $$ S  + ^{14}C_{13} = 2^{13}

$$ \Rightarrow $$ S + 14 = 2^{13}

$$ \Rightarrow $$ S = 2^{13} - 14

</details>

---

### Q158. (JEE MAIN 2021 · easy)

If the sum of the coefficients in the expansion of (x + y)^{n} is 4096, then the greatest coefficient in the expansion is _____________.


**Answer:** 924

<details><summary>Solution</summary>

(x + y)^{n} $$\Rightarrow$$ 2^{n} = 4096

2^{10} = 1024 $$\times$$ 2

$$\Rightarrow$$ 2^{n} = 2^{12}

2^{11} = 2048

n = 12

2^{12} = 4096

$${}^{12}{C_6}={{12 \times 11 \times 10 \times 9 \times 8 \times 7} \over {6 \times 5 \times 4 \times 3 \times 2 \times 1}}$$

$$ = 11 \times 3 \times 4 \times 7$$

$$ = 924$$

</details>

---

### Q159. (JEE MAIN 2021 · medium)

If the coefficient of a^{7}b^{8} in the expansion of (a + 2b + 4ab)^{10} is K.2^{16}, then K is equal to _____________.


**Answer:** 315

<details><summary>Solution</summary>

$${{10!} \over {\alpha !\beta !\gamma !}}{a^\alpha }{(2b)^\beta }.{(4ab)^\gamma }$$

$${{10!} \over {\alpha !\beta !\gamma !}}{a^{\alpha  + \gamma }}.\,{b^{\beta  + \gamma }}\,.\,{2^\beta }\,.\,{4^\gamma }$$

$$\alpha  + \beta  + \gamma  = 10$$ ..... (1)

$$\alpha  + \gamma  = 7$$ .... (2)

$$\beta  + \gamma  = 8$$ ..... (3)

$$(2) + (3) - (1) \Rightarrow \gamma  = 5$$

$$\alpha  = 2$$

$$\beta  = 3$$

so coefficients = $${{10!} \over {2!3!5!}}{2^3}{.2^{10}}$$

$$ = {{10 \times 9 \times 8 \times 7 \times 6 \times 5} \over {2 \times 3 \times 2 \times 5!}} \times {2^{13}}$$

$$ = 315 \times {2^{16}} \Rightarrow k = 315$$

</details>

---

### Q160. (JEE MAIN 2021 · medium)

If $$\left( {{{{3^6}} \over {{4^4}}}} \right)k$$ is the term, independent of x, in the binomial expansion of $${\left( {{x \over 4} - {{12} \over {{x^2}}}} \right)^{12}}$$, then k is equal to ___________.


**Answer:** 55

<details><summary>Solution</summary>

$${\left( {{x \over 4} - {{12} \over {{x^2}}}} \right)^{12}}$$

$${T_{r + 1}} = {( - 1)^r}\,.\,{}^{12}{C_r}{\left( {{x \over 4}} \right)^{12 - r}}{\left( {{{12} \over {{x^2}}}} \right)^r}$$

$${T_{r + 1}} = {( - 1)^r}\,.\,{}^{12}{C_r}{\left( {{1 \over 4}} \right)^{12 - r}}{\left( {12} \right)^r}\,.\,{(x)^{12 - 3r}}$$

Term independent of x $$\Rightarrow$$ 12 $$-$$ 3r = 0 $$\Rightarrow$$ r = 4

$${T_5} = {( - 1)^r}\,.\,{}^{12}{C_r}{\left( {{1 \over 4}} \right)^8}{\left( {12} \right)^4} = {{{3^6}} \over {{4^4}}}.\,k$$

$$\Rightarrow$$ k = 55

</details>

---

### Q161. (JEE MAIN 2021 · medium)

3 $$\times$$ 7^{22} + 2 $$\times$$ 10^{22} $$-$$ 44 when divided by 18 leaves the remainder __________.


**Answer:** 15

<details><summary>Solution</summary>

3(1 + 6)^{22} + 2 . (1 + 9)^{22} $$-$$ 44 = (3 + 2 $$-$$ 44) = 18 . I

= $$-$$ 39 + 18 . I

= (54 $$-$$ 39) + 18(I $$-$$ 3)

= 15 + 18I_{1}

$$\Rightarrow$$ Remainder = 15

</details>

---

### Q162. (JEE MAIN 2021 · hard)

Let $$\left( {\matrix{
   n  \cr 
   k  \cr 

 } } \right)$$ denotes $${}^n{C_k}$$ and $$\left[ {\matrix{
   n  \cr 
   k  \cr 

 } } \right] = \left\{ {\matrix{
   {\left( {\matrix{
   n  \cr 
   k  \cr 

 } } \right),} & {if\,0 \le k \le n}  \cr 
   {0,} & {otherwise}  \cr 

 } } \right.$$

If $${A_k} = \sum\limits_{i = 0}^9 {\left( {\matrix{
   9  \cr 
   i  \cr 

 } } \right)\left[ {\matrix{
   {12}  \cr 
   {12 - k + i}  \cr 

 } } \right] + } \sum\limits_{i = 0}^8 {\left( {\matrix{
   8  \cr 
   i  \cr 

 } } \right)\left[ {\matrix{
   {13}  \cr 
   {13 - k + i}  \cr 

 } } \right]} $$ and A_{4} $$-$$ A_{3} = 190 p, then p is equal to :


**Answer:** 49

<details><summary>Solution</summary>

$${A_k} = \sum\limits_{i = 0}^9 {{}^9{C_i}} {}^{12}{C_{k - i}} + \sum\limits_{i = 0}^8 {{}^8{C_i}} {}^{13}{C_{k - i}}$$

$${A_k} = {}^{21}{C_k} + {}^{21}{C_k} = 2.{}^{21}{C_k}$$

$${A_4} - {A_3} = 2\left( {{}^{21}{C_4} - {}^{21}{C_3}} \right) = 2(5985 - 1330)$$

$$190p = 2(5985 - 1330) \Rightarrow p = 49$$

</details>

---

### Q163. (JEE MAIN 2021 · medium)

Let n$$\in$$N and [x] denote the greatest integer less than or equal to x. If the sum of (n + 1) terms $${}^n{C_0},3.{}^n{C_1},5.{}^n{C_2},7.{}^n{C_3},.....$$ is equal to 2^{100} . 101, then $$2\left[ {{{n - 1} \over 2}} \right]$$ is equal to _______________.


**Answer:** 98

<details><summary>Solution</summary>

1. $${}^n{C_0} + 3.{}^n{C_1} + 5.{}^n{C_2} + ... + (2n + 1).{}^n{C_n}$$

$${T_r} = (2r + 1){}^n{C_r}$$

$$S = \sum {{T_r}} $$

$$S = \sum {(2r + 1){}^n{C_r}}  = \sum {2r{}^n{C_r} + \sum {{}^n{C_r}} } $$

$$S = 2(n{.2^{n - 1}}) + {2^n} = {2^n}(n + 1)$$

$${2^n}(n + 1) = {2^{100}}.101 \Rightarrow n = 100$$

$$2\left[ {{{n - 1} \over 2}} \right] = 2\left[ {{{99} \over 2}} \right] = 98$$

</details>

---

### Q164. (JEE MAIN 2021 · easy)

If the co-efficient of x^{7} and x^{8} in the expansion of $${\left( {2 + {x \over 3}} \right)^n}$$ are equal, then the value of n is equal to _____________.


**Answer:** 55

<details><summary>Solution</summary>

$${}^n{C_7}{2^{n - 7}}{1 \over {{3^7}}} = {}^n{C_8}{2^{n - 8}}{1 \over {{3^8}}}$$

$$\Rightarrow$$ n $$-$$ 7 = 48 $$\Rightarrow$$ n = 55

</details>

---

### Q165. (JEE MAIN 2021 · easy)

The ratio of the coefficient of the middle term in the expansion of (1 + x)^{20} and the sum of the coefficients of two middle terms in expansion of (1 + x)^{19} is _____________.


**Answer:** 1

<details><summary>Solution</summary>

Coeff. of middle term in (1 + x)^{20} = $${}^{20}{C_{10}}$$ & Sum of coeff. of two middle terms in (1 + x)^{19} = $${}^{19}{C_{9}}$$ + $${}^{19}{C_{10}}$$

So required ratio = $${{{}^{20}{C_{10}}} \over {^{19}{C_9}{ + ^{19}}{C_{10}}}} = {{^{20}{C_{10}}} \over {^{20}{C_{10}}}} = 1$$

</details>

---

### Q166. (JEE MAIN 2021 · hard)

The term independent of 'x' in the expansion of 
$${\left( {{{x + 1} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{x - 1} \over {x - {x^{1/2}}}}} \right)^{10}}$$, where x $$\ne$$ 0, 1 is equal to ______________.


**Answer:** 210

<details><summary>Solution</summary>

$${\left( {{{x + 1} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{x - 1} \over {x - {x^{1/2}}}}} \right)^{10}}$$

= $${\left( {{{{{\left( {{x^{1/3}}} \right)}^3} + {{\left( {{1^{1/3}}} \right)}^3}} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{{{\left( {\sqrt x } \right)}^2} - {{\left( 1 \right)}^2}} \over {x - {x^{1/2}}}}} \right)^{10}}$$

= $${\left( {{{\left( {{x^{1/3}} + 1} \right)\left( {{x^{2/3}} - {x^{1/3}} + 1} \right)} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{\left( {\sqrt x  + 1} \right)\left( {\sqrt x  - 1} \right)} \over {\sqrt x \left( {\sqrt x  - 1} \right)}}} \right)^{10}}$$

= $${\left( {\left( {{x^{1/3}} + 1} \right) - {{\left( {\sqrt x  + 1} \right)} \over {\sqrt x }}} \right)^{10}}$$

= $${\left( {\left( {{x^{1/3}} + 1} \right) - \left( {1 + {1 \over {\sqrt x }}} \right)} \right)^{10}}$$

= $${\left( {{x^{1/3}} - {1 \over {{x^{1/2}}}}} \right)^{10}}$$

[**Note:**

For $${\left( {{x^\alpha } \pm {1 \over {{x^\beta }}}} \right)^n}$$ the $$\left( {r + 1} \right)$$^{th} term with power m of x is 

$$r = {{n\alpha  - m} \over {\alpha  + \beta }}$$]

Here $$\alpha  = {1 \over 3}$$, $$\beta  = {1 \over 2}$$ and m = 0

then $$r = {{10 \times {1 \over 3} - 0} \over {{1 \over 3} + {1 \over 2}}}$$ = $${{10} \over 3} \times {6 \over 5}$$ = 4

$$\therefore$$ T_{5} is the term independent of x.

$$\therefore$$ T_{5} = $${}^{10}{C_4}$$ = 210

</details>

---

### Q167. (JEE MAIN 2021 · medium)

If the constant term, in binomial expansion of $${\left( {2{x^r} + {1 \over {{x^2}}}} \right)^{10}}$$ is 180, then r is equal to __________________.


**Answer:** 8

<details><summary>Solution</summary>

$${\left( {2{x^r} + {1 \over {{x^2}}}} \right)^{10}}$$

General term $$ = {}^{10}{C_R}{(2{x^2})^{10 - R}}{x^{ - 2R}}$$

$$ \Rightarrow {2^{10 - R}}{}^{10}{C_R} = 180$$ ....... (1)

& (10 $$-$$ R)r $$-$$ 2R = 0

$$r = {{2R} \over {10 - R}}$$

$$r = {{2(R - 10)} \over {10 - R}} + {{20} \over {10 - R}}$$

$$ \Rightarrow r =  - 2 + {{20} \over {10 - R}}$$ ....... (2)

R = 8 or 5 reject equation (1) not satisfied

At R = 8

$$ \Rightarrow {2^{10 - R}}\times{}^{10}{C_R} = 180 \Rightarrow r = 8$$

</details>

---

### Q168. (JEE MAIN 2021 · medium)

The number of elements in the set {n $$\in$$ {1, 2, 3, ......., 100} | (11)^{n} > (10)^{n} + (9)^{n}} is ______________.


**Answer:** 96

<details><summary>Solution</summary>

$${11^n} > {10^n} + {9^n}$$

$$ \Rightarrow {11^n} - {9^n} > {10^n}$$

$$ \Rightarrow {(10 + 1)^n} - {(10 - 1)^n} > {10^n}$$

$$ \Rightarrow 2\{ {}^n{C_1}{.10^{n - 1}} + {}^n{C_3}{10^{n - 10}} + {}^n{C_5}{10^{n - 5}} + .....\}  > {10^n}$$

$$ \Rightarrow $$ $${1 \over 5}\left[ {{}^n{C_1}{{10}^n} + {}^n{C_3}{{10}^{n - 2}} + {}^n{C_5}{{10}^{n - 4}} + .....} \right] > {10^n}$$

$$ \Rightarrow $$ $${1 \over 5}\left[ {{}^n{C_1} + {}^n{C_3}{{10}^{ - 2}} + {}^n{C_5}{{10}^{ - 4}} + .....} \right] > 1$$

Clearly the above inequality is true for n $$ \ge $$ 5

For n = 4, we have $${1 \over 5}\left[ {4 + {4 \over {{{10}^2}}}} \right] = {4 \over 5}\left( {{{101} \over {100}}} \right) < 1$$

$$\Rightarrow$$ Inequality does not hold good for n = 1, 2, 3, 4

So, required number of elements ={5, 6, 7, ......., 100} = 96

</details>

---

### Q169. (JEE MAIN 2021 · medium)

The number of rational terms in the binomial expansion of $${\left( {{4^{{1 \over 4}}} + {5^{{1 \over 6}}}} \right)^{120}}$$ is _______________.


**Answer:** 21

<details><summary>Solution</summary>

$${\left( {{4^{{1 \over 4}}} + {5^{{1 \over 6}}}} \right)^{120}}$$

$${T_{r + 1}} = {}^{120}{C_r}{({2^{1/2}})^{120 - r}}{(5)^{r/6}}$$

for rational terms r = 6$$\lambda$$ 

0 $$\le$$ r $$\le$$ 120

So total no of terms are 21.

</details>

---

### Q170. (JEE MAIN 2021 · medium)

The term independent of x in the expansion of 

$${\left[ {{{x + 1} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{x - 1} \over {x - {x^{1/2}}}}} \right]^{10}}$$, x $$\ne$$ 1, is equal to ____________.


**Answer:** 210

<details><summary>Solution</summary>

$${\left( {{{x + 1} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{x - 1} \over {x - {x^{1/2}}}}} \right)^{10}}$$

= $${\left( {{{{{\left( {{x^{1/3}}} \right)}^3} + {{\left( {{1^{1/3}}} \right)}^3}} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{{{\left( {\sqrt x } \right)}^2} - {{\left( 1 \right)}^2}} \over {x - {x^{1/2}}}}} \right)^{10}}$$

= $${\left( {{{\left( {{x^{1/3}} + 1} \right)\left( {{x^{2/3}} - {x^{1/3}} + 1} \right)} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{\left( {\sqrt x  + 1} \right)\left( {\sqrt x  - 1} \right)} \over {\sqrt x \left( {\sqrt x  - 1} \right)}}} \right)^{10}}$$

= $${\left( {\left( {{x^{1/3}} + 1} \right) - {{\left( {\sqrt x  + 1} \right)} \over {\sqrt x }}} \right)^{10}}$$

= $${\left( {\left( {{x^{1/3}} + 1} \right) - \left( {1 + {1 \over {\sqrt x }}} \right)} \right)^{10}}$$

= $${\left( {{x^{1/3}} - {1 \over {{x^{1/2}}}}} \right)^{10}}$$

$${T_{r + 1}} = {}^{10}{C_r}{\left( {{x^{{1 \over 3}}}} \right)^{(10 - r)}}{\left( {{x^{ - {1 \over 2}}}} \right)^r}$$

For being independent of $$x:{{10 - r} \over 3} - {r \over 2} = 0 \Rightarrow r = 4$$

Term independent of $$x = {}^{10}{C_4} = 210$$

</details>

---

### Q171. (JEE MAIN 2021 · medium)

Let $${}^n{C_r}$$ denote the binomial coefficient of x^{r} in the expansion of (1 + x)^{n}. 
 If $$\sum\limits_{k = 0}^{10} {({2^2} + 3k)} {}^{10}{C_k} = \alpha {.3^{10}} + \beta {.2^{10}},\alpha ,\beta  \in R$$, then $$\alpha$$ + $$\beta$$ is equal to ___________.


**Answer:** 19

<details><summary>Solution</summary>

$$\sum\limits_{k = 0}^{10} {({2^2} + 3k){}^{10}{C_k}} $$

$$ = 4\sum\limits_{k = 0}^{10} {{}^{10}{C_k}}  + 3\sum\limits_{k = 0}^{10} {k.{}^{10}{C_k}} $$

$$ = 4({2^{10}}) + 3\sum\limits_{k = 0}^{10} {k.{{10} \over k}.{}^9{C_{k - 1}}} $$

= $$4({2^{10}}) + 3.10({2^9})$$

$$ = 4({2^{10}}) + {3.5.2^{10}}$$

$$ = {2^{10}}(19)$$

According to question,

$$19({2^{10}}) = \alpha {.3^{10}} + \beta {.2^{10}}$$

$$ \therefore $$ $$\alpha  = 0,\beta  = 19$$

$$ \Rightarrow \alpha  + \beta  = 19$$

</details>

---

### Q172. (JEE MAIN 2021 · medium)

Let the coefficients of third, fourth and fifth terms in the expansion of $${\left( {x + {a \over {{x^2}}}} \right)^n},x \ne 0$$, be in the ratio 12 : 8 : 3. Then the term independent of x in the expansion, is equal to ___________.


**Answer:** 4

<details><summary>Solution</summary>

$${T_{r + 1}} = {n_{C_r}}{x^{n - r}}.{\left( {{a \over {{x^2}}}} \right)^r}$$

$$ = {}^n{C_r}{a^r}{x^{n - 3r}}$$

$${T_3} = {}^n{C_2}{a^2}{x^{n - 6}}$$, $${T_4} = {}^n{C_3}{a^3}{x^{n - 9}}$$, $${T_5} = {}^n{C_4}{a^4}{x^{n - 12}}$$

Now, $${{coefficient\,of\,{T_3}} \over {coefficient\,of\,{T_4}}} = {{{}^n{C_4}.{a^2}} \over {{}^n{C_3}.{a^3}}} = {3 \over {a(n - 2)}} = {3 \over 2}$$

$$ \Rightarrow a(n - 2) = 2$$ .......... (i)

and $${{coefficient\,of\,{T_4}} \over {coefficient\,of\,{T_5}}} = {{{}^n{C_3}.{a^3}} \over {{}^n{C_4}.{a^4}}} = {4 \over {a(n - 3)}} = {8 \over 3}$$

$$ \Rightarrow a(n - 3) = {3 \over 2}$$ ........ (ii)

by (i) and (ii) $$n = 6,\,a = {1 \over 2}$$

for term independent of 'x'

$$n - 3r = 0 \Rightarrow r = {n \over 3} \Rightarrow r = {6 \over 3} = 2$$

$${T_3} = {}^6{C_2}{\left( {{1 \over 2}} \right)^2}{x^0} = {{15} \over 4} = 3.75 \approx 4$$

</details>

---

### Q173. (JEE MAIN 2021 · medium)

If (2021)^{3762} is divided by 17, then the remainder is __________.


**Answer:** 4

<details><summary>Solution</summary>

2021 = 17m - 2

(2021)^{3762} = (17m $$-$$ 2)^{3762} = multiple of 17 + 2^{3762}

= 17$$\lambda$$ + 2^{2} (2^{4})^{940}

= 17$$\lambda$$ + 4 (17 $$-$$ 1)^{940}

= 17$$\lambda$$ + 4 (17$$\mu$$ + 1)

= 17k + 4; (k $$\in$$ I)

$$ \therefore $$ Remainder = 4

</details>

---

### Q174. (JEE MAIN 2021 · medium)

Let n be a positive integer. Let 

$$A = \sum\limits_{k = 0}^n {{{( - 1)}^k}{}^n{C_k}\left[ {{{\left( {{1 \over 2}} \right)}^k} + {{\left( {{3 \over 4}} \right)}^k} + {{\left( {{7 \over 8}} \right)}^k} + {{\left( {{{15} \over {16}}} \right)}^k} + {{\left( {{{31} \over {32}}} \right)}^k}} \right]} $$. If 

$$63A = 1 - {1 \over {{2^{30}}}}$$, then n is equal to _____________.


**Answer:** 6

<details><summary>Solution</summary>

$$A = \sum {{{( - 1)}^k}{}^n{C_k}{{\left( {{1 \over 2}} \right)}^k}}  + \sum {{{( - 1)}^k}{}^n{C_k}{{\left( {{3 \over 4}} \right)}^k}}  + .....$$

$$ = {\left( {1 - {1 \over 2}} \right)^n} + {\left( {1 - {3 \over 4}} \right)^n} + ..... + {\left( {1 - {{31} \over {32}}} \right)^n}$$

$$ = {\left( {{1 \over 2}} \right)^n} + {\left( {{1 \over 2}} \right)^{2n}} + {\left( {{1 \over 2}} \right)^{3n}} + ..... + {\left( {{1 \over 2}} \right)^{5n}}$$

$$ = {\left( {{1 \over 2}} \right)^n}\left( {{{1 - {{\left( {{1 \over 2}} \right)}^{5n}}} \over {1 - {{\left( {{1 \over 2}} \right)}^n}}}} \right) = {{{2^{5n}} - 1} \over {{2^{5n}}({2^n} - 1)}}$$

$$ \therefore $$ $$63A = {{63\left( {{2^{5n}} - 1} \right)} \over {{2^{5n}}\left( {{2^n} - 1} \right)}}$$ = $${{63} \over {\left( {{2^n} - 1} \right)}}\left( {1 - {1 \over {{2^{5n}}}}} \right)$$

Given, $$63A = 1 - {1 \over {{2^{30}}}}$$

$$ \therefore $$ $${{63} \over {\left( {{2^n} - 1} \right)}}\left( {1 - {1 \over {{2^{5n}}}}} \right)$$ = $$1 - {1 \over {{2^{30}}}}$$

For n = 6, L.H.S = R.H.S

$$ \therefore $$ n = 6

</details>

---

### Q175. (JEE MAIN 2021 · medium)

Let m, n$$\in$$N and gcd (2, n) = 1. If $$30\left( {\matrix{
   {30}  \cr 
   0  \cr 

 } } \right) + 29\left( {\matrix{
   {30}  \cr 
   1  \cr 

 } } \right) + ...... + 2\left( {\matrix{
   {30}  \cr 
   {28}  \cr 

 } } \right) + 1\left( {\matrix{
   {30}  \cr 
   {29}  \cr 

 } } \right) = n{.2^m}$$, then n + m is equal to __________.

(Here $$\left( {\matrix{
   n  \cr 
   k  \cr 

 } } \right) = {}^n{C_k}$$)


**Answer:** 45

<details><summary>Solution</summary>

$$30({}^{30}{C_0}) + 29({}^{30}{C_1}) + .... + 2({}^{30}{C_{28}}) + 1({}^{30}{C_{29}})$$

$$ = 30({}^{30}{C_{30}}) + 29({}^{30}{C_{29}}) + ...... + 2({}^{30}{C_2}) + 1({}^{30}{C_1})$$

$$ = \sum\limits_{r = 1}^{30} {r({}^{30}{C_r})} $$

$$ = \sum\limits_{r = 1}^{30} {r\left( {{{30} \over r}} \right)({}^{29}{C_{r - 1}}} )$$

$$ = 30\sum\limits_{r = 1}^{30} {{}^{29}{C_{r - 1}}} $$

$$ = 30({}^{29}{C_0} + {}^{29}{C_1} + {}^{29}{C_2} + ..... + {}^{29}{C_{29}})$$

$$ = 30({2^{29}}) = 15{(2)^{30}} = n{(2)^m}$$

$$ \therefore $$ n = 15, m = 30

$$ \Rightarrow $$ n + m = 45

</details>

---

### Q176. (JEE MAIN 2021 · medium)

If the remainder when x is divided by 4 is 3, then the remainder when (2020 + x)^{2022} is divided by 8 is __________.


**Answer:** 1

<details><summary>Solution</summary>

Let x = 4k + 3

(2020 + x)^{2022}

= (2020 + 4k + 3)^{2022}

= (4(505) + 4k + 3)^{2022}

= (4P + 3)^{2022}

= (4P + 4 $$-$$ 1)^{2022}

= (4A $$-$$ 1)^{2022}

^{2022}C_{0}(4A)^{0}($$-$$1)^{2022} + ^{2022}C_{1}(4A)^{1}($$-$$1)^{2021} + ......

= 1 + 2022(4A)(-1) + .....

= 1 + 8$$\lambda$$

$$ \therefore $$ Reminder is 1.

</details>

---

### Q177. (JEE MAIN 2021 · medium)

The total number of two digit numbers 'n', such that 3^{n} + 7^{n} is a multiple of 10, is __________.


**Answer:** 45

<details><summary>Solution</summary>

$$ \because $$ $${7^n} = {(10 - 3)^n} = 10k + {( - 3)^n}$$

$${7^n} + {3^n} = 10k + {( - 3)^n} + {3^n}$$

![](https://imagex.cdn.examgoal.net/1kqzrz1im/fb2f5714-9c20-4d0c-b22e-0b0e008f7acb/47e098e0-e298-11eb-b56b-d3be10517f29/file-1kqzrz1in.png)

$$ \therefore $$ 3^{n} = 3^{2t} = (10 $$-$$ 1)^{t}

= 10p + ($$-$$1)^{t}

= 10p $$\pm$$ 1

$$ \therefore $$ if n = even then 7^{n} + 3^{n} will not be multiply of 10

So if n is odd then only 7^{n} + 3^{n} will be multiply of 10

$$ \therefore $$ n = 11, 13, 15, ..........., 99

$$ \therefore $$ Ans : 45

</details>

---

### Q178. (JEE MAIN 2021 · hard)

For integers n and r, let $$\left( {\matrix{
   n  \cr 
   r  \cr 

 } } \right) = \left\{ {\matrix{
   {{}^n{C_r},} & {if\,n \ge r \ge 0}  \cr 
   {0,} & {otherwise}  \cr 

 } } \right.$$ The maximum value of k for which the sum $$\sum\limits_{i = 0}^k {\left( {\matrix{
   {10}  \cr 
   i  \cr 

 } } \right)\left( {\matrix{
   {15}  \cr 
   {k - i}  \cr 

 } } \right)}  + \sum\limits_{i = 0}^{k + 1} {\left( {\matrix{
   {12}  \cr 
   i  \cr 

 } } \right)\left( {\matrix{
   {13}  \cr 
   {k + 1 - i}  \cr 

 } } \right)} $$ exists, is equal to _________.


**Answer:** 12

<details><summary>Solution</summary>

As k is unbounded so maximum value is not defined.

Question will be **BONUS**.

</details>

---

### Q179. (JEE MAIN 2020 · medium)

If the constant term in the binomial expansion
of 
$${\left( {\sqrt x  - {k \over {{x^2}}}} \right)^{10}}$$ is 405,  then |k| equals :

A. 3
B. 9
C. 1
D. 2

**Answer:** A

<details><summary>Solution</summary>

$${\left( {\sqrt x  - {k \over {{x^2}}}} \right)^{10}}$$

r^{th} term of the expansion,

T_{r+1} = ^{10}C_{r}$${\left( {\sqrt x } \right)^{10 - r}}{\left( {{{ - k} \over {{x^2}}}} \right)^r}$$

= ^{10}C_{r}.$${x^{{{10 - r} \over 2}}}.{\left( { - k} \right)^r}.{x^{ - 2r}}$$

= ^{10}C_{r}.$${x^{{{10 - 5r} \over 2}}}.{\left( { - k} \right)^r}$$

If it is constant term then 
$${{{10 - 5r} \over 2}}$$ = 0

$$ \Rightarrow $$ r = 2

T_{3} = ^{10}C_{2}.(-k)^{2} = 405

$$ \Rightarrow $$ k^{2} = $${{405} \over {45}}$$ = 9

$$ \Rightarrow $$ k = $$ \pm $$ 3

$$ \Rightarrow $$ |k| = 3

</details>

---

### Q180. (JEE MAIN 2020 · medium)

If {p} denotes the fractional part of the number p, then

$$\left\{ {{{{3^{200}}} \over 8}} \right\}$$, is equal to :

A. $${5 \over 8}$$
B. $${7 \over 8}$$
C. $${1 \over 8}$$
D. $${3 \over 8}$$

**Answer:** C

<details><summary>Solution</summary>

$$\left\{ {{{{3^{200}}} \over 8}} \right\}$$

= $$\left\{ {{{{{\left( {{3^2}} \right)}^{100}}} \over 8}} \right\}$$

= $$\left\{ {{{{{\left( {1 + 8} \right)}^{100}}} \over 8}} \right\}$$

= $$\left\{ {{{1 + {}^{100}{C_1}.8 + {}^{100}{C_2}{{.8}^2} + .... + {}^{100}{C_{100}}{{.8}^{100}}} \over 8}} \right\}$$

= $$\left\{ {{{1 + 8K} \over 8}} \right\}$$

= $$\left\{ {{1 \over 8} + K} \right\}$$ where K $$ \in $$ Integer

$$ \therefore $$ Fractional part = $${{1 \over 8}}$$

</details>

---

### Q181. (JEE MAIN 2020 · medium)

If for some positive integer n, the coefficients
 of three consecutive terms in the binomial
 expansion of (1 + x)^{n + 5} are in the ratio
 5 : 10 : 14, then the largest coefficient in this expansion is :

A. 330
B. 792
C. 252
D. 462

**Answer:** D

<details><summary>Solution</summary>

Consider the three consecutive coefficients as 

$$^{n + 5}{C_r},{\,^{n + 5}}{C_{r + 1}},{\,^{n + 5}}{C_{r + 2}}$$

$$ \because $$ $${{^{n + 5}{C_r}} \over {^{n + 5}{C_{r + 1}}}} = {1 \over 2}$$

$$ \Rightarrow {{r + 1} \over {n + 5 - r}} = {1 \over 2} \Rightarrow 3r = n + 3$$ ...(i)

and $${{^{n + 5}{C_{r + 1}}} \over {^{n + 5}{C_{r + 2}}}} = {5 \over 7}$$

$$ \Rightarrow $$ $$ \Rightarrow {{r + 2} \over {n + 4 - r}} = {5 \over 7} \Rightarrow 12r = 5n + 6$$ ...(ii)

From (i) and (ii) n = 6

Largest coefficient in the expansion is $${^{11}{C_6}}$$ = 462

</details>

---

### Q182. (JEE MAIN 2020 · medium)

The value of $$\sum\limits_{r = 0}^{20} {{}^{50 - r}{C_6}} $$ is equal to:

A. $${}^{50}{C_6} - {}^{30}{C_6}$$
B. $${}^{51}{C_7} - {}^{30}{C_7}$$
C. $${}^{50}{C_7} - {}^{30}{C_7}$$
D. $${}^{51}{C_7} + {}^{30}{C_7}$$

**Answer:** B

<details><summary>Solution</summary>

$$\sum\limits_{r = 0}^{20} {} {}^{50 - r}{C_6} = {}^{50}{C_6} + {}^{49}{C_6} + {}^{48}{C_6} + .... + {}^{30}{C_6}$$

$$ = {}^{50}{C_6} + {}^{49}{C_6} + .... + {}^{31}{C_6} + ({}^{30}{C_6} + {}^{30}{C_7}) - {}^{30}{C_7}$$

$$ = {}^{50}{C_6} + {}^{49}{C_6} + .... + ({}^{31}{C_6} + {}^{31}{C_7}) - {}^{30}{C_7}$$

$$ = {}^{50}{C_6} + {}^{50}{C_7} - {}^{30}{C_7}$$

$$ = {}^{51}{C_7} - {}^{30}{C_7}$$

[As $${{}^n{C_r} + {}^n{C_{r - 1}} = {}^{n + 1}{C_r}}$$]

</details>

---

### Q183. (JEE MAIN 2020 · easy)

If the term independent of x in the expansion of

$${\left( {{3 \over 2}{x^2} - {1 \over {3x}}} \right)^9}$$ is k, then 18 k is equal to :

A. 5
B. 9
C. 7
D. 11

**Answer:** C

<details><summary>Solution</summary>

General term,

$${T_{r + 1}} = {}^9{C_r}{\left[ {{3 \over 2}{x^2}} \right]^{9 - r}}{\left( { - {1 \over {3x}}} \right)^r}$$

$${T_{r + 1}} = {}^9{C_r}{\left[ {{3 \over 2}} \right]^{9 - r}}{\left( { - {1 \over 3}} \right)^r}{x^{18 - 3r}}$$

For independent of x 

18 $$ - $$ 3r = 0 $$ \Rightarrow $$ r = 6

$$ \therefore $$ $${T_7} = {}^9{C_6}{\left( {{3 \over 2}} \right)^3}{\left( { - {1 \over 3}} \right)^6} = {{21} \over {54}} = k$$

$$ \therefore $$ $$18k = {{21} \over {54}} \times 18 = 7$$

</details>

---

### Q184. (JEE MAIN 2020 · medium)

If the number of integral terms in the expansion

of (3^{1/2} + 5^{1/8})^{n} is exactly 33, then the least value
of n is :

A. 264
B. 256
C. 128
D. 248

**Answer:** B

<details><summary>Solution</summary>

General term of the expression,

$${T_{r + 1}} = {}^n{C_r}{\left( {{3^{{1 \over 2}}}} \right)^{n - r}}{\left( {{5^{{1 \over 8}}}} \right)^r}$$

$$ = {}^n{C_r}{\left( 3 \right)^{{{n - r} \over 2}}}{\left( 5 \right)^{{r \over 8}}}$$

We will get integral term when $${{n - r} \over 2}$$ and $${r \over 8}$$ are integer

$$ \therefore $$ **(1)** n $$-$$ r is multiple of 2

$$ \Rightarrow $$ n $$-$$ r = 0, 2, 4, ......

**(2)** r is multiple of 8

$$ \Rightarrow $$ r = 0, 8, 16, .......

From this two conditions common values are = 0, 8, 16, ....... which will becomes integral terms.

Given that there are 33 integral terms.

Here first integral term at 0^{th} position.

Second integral term at 8^{th} position.

$$ \therefore $$ 33^{th} integral term will be at = 0 + (33 $$-$$ 1)8 = 256

So, there should be at least 256 terms.

</details>

---

### Q185. (JEE MAIN 2020 · medium)

Let
$$\alpha $$ > 0,
$$\beta $$ > 0 be such that

$$\alpha $$^{3} + $$\beta $$^{2} = 4. If the
maximum value of the term independent of x in

the binomial expansion of
$${\left( {\alpha {x^{{1 \over 9}}} + \beta {x^{ - {1 \over 6}}}} \right)^{10}}$$
is 10k,

then k is equal to :

A. 176
B. 336
C. 352
D. 84

**Answer:** B

<details><summary>Solution</summary>

General term

T_{r + 1} = ^{10}C_{r}$${\alpha ^{10 - r}}.{\left( x \right)^{{{10 - r} \over 9}}}.{\beta ^r}{\left( x \right)^{ - {r \over 6}}}$$

= ^{10}C_{r}$${\alpha ^{10 - r}}{\beta ^r}.{\left( x \right)^{{{10 - r} \over 9} - {r \over 6}}}$$

If T_{r + 1} is independent of x

$$ \therefore $$ $${{{10 - r} \over 9} - {r \over 6}}$$ = 0

$$ \Rightarrow $$ r = 4

$$ \therefore $$ T_{5} = ^{10}C_{4} $${\alpha ^6}{\beta ^4}$$

Also given, $$\alpha $$^{3} + $$\beta $$^{2} = 4

By AM-GM inequality

$${{{\alpha ^3} + {\beta ^2}} \over 2} \ge {\left( {{\alpha ^3}{\beta ^2}} \right)^{{1 \over 2}}}$$

$$ \Rightarrow $$ (2)^{2} $$ \ge $$ $${{\alpha ^3}{\beta ^2}}$$

$$ \Rightarrow $$ $${\alpha ^6}{\beta ^4}$$ $$ \le $$ 16

$$ \therefore $$ 10k = ^{10}C_{4} (16)

$$ \Rightarrow $$ k = 336

</details>

---

### Q186. (JEE MAIN 2020 · hard)

In the expansion of $${\left( {{x \over {\cos \theta }} + {1 \over {x\sin \theta }}} \right)^{16}}$$, if $${\ell _1}$$ is
the least value of the term independent of x
when $${\pi  \over 8} \le \theta  \le {\pi  \over 4}$$ and $${\ell _2}$$ is the least value of the
term independent of x when $${\pi  \over {16}} \le \theta  \le {\pi  \over 8}$$, then
the ratio $${\ell _2}$$ : $${\ell _1}$$ is equal to :

A. 8 : 1
B. 16 : 1
C. 1 : 8
D. 1 : 16

**Answer:** B

<details><summary>Solution</summary>

T_{r + 1} = ^{16}C_{r}$${\left( {{x \over {\cos \theta }}} \right)^{16 - r}}{\left( {{1 \over {x\sin \theta }}} \right)^r}$$

= ^{16}C_{r}$${\left( x \right)^{16 - 2r}} \times {1 \over {{{\left( {\cos \theta } \right)}^{16 - r}}{{\left( {\sin \theta } \right)}^r}}}$$

term is independent of x when

$$ \therefore $$ 16 – 2r = 0

$$ \Rightarrow $$ r = 8

T_{9} = ^{16}C_{8} $$ \times $$ $${1 \over {{{\cos }^8}\theta {{\sin }^8}\theta }}$$

= ^{16}C_{8} $$ \times $$ $${{{2^8}} \over {{{\left( {\sin 2\theta } \right)}^8}}}$$

If $$\theta  \in \left[ {{\pi  \over 8},{\pi  \over 4}} \right]$$ then $$2\theta  \in \left[ {{\pi  \over 4},{\pi  \over 2}} \right]$$

In the range $$\left[ {{\pi  \over 4},{\pi  \over 2}} \right]$$, sin 2$$\theta $$ is increasing. 

And value of T_{9} is least when sin 2$$\theta $$ is maximum.

And sin 2$$\theta $$ is maximum in the range $$\left[ {{\pi  \over 4},{\pi  \over 2}} \right]$$ 
when 2$$\theta $$ = $${{\pi  \over 2}}$$

$$ \therefore $$ $${l_1}$$ = ^{16}C_{8} $$ \times $$ 2^{8}

AgainIf $$\theta  \in \left[ {{\pi  \over {16}},{\pi  \over 8}} \right]$$ then $$2\theta  \in \left[ {{\pi  \over 8},{\pi  \over 4}} \right]$$

In the range $$\left[ {{\pi  \over 8},{\pi  \over 4}} \right]$$, sin 2$$\theta $$ is increasing. 

And value of T_{9} is least when sin 2$$\theta $$ is maximum.

And sin 2$$\theta $$ is maximum in the range $$\left[ {{\pi  \over 8},{\pi  \over 4}} \right]$$ 
when 2$$\theta $$ = $${{\pi  \over 4}}$$

$$ \therefore $$ $${l_2}$$ = ^{16}C_{8} $$ \times $$ $${{{2^8}} \over {{{\left( {{1 \over {\sqrt 2 }}} \right)}^8}}}$$

 = ^{16}C_{8} $$ \times $$ $${{2^8}{2^4}}$$

$$ \therefore $$ $${{{l_2}} \over {{l_1}}}$$ = $${{{2^4}} \over 1}$$ = $${{16} \over 1}$$

</details>

---

### Q187. (JEE MAIN 2020 · medium)

If $$\alpha $$ and $$\beta $$ be the coefficients of x^{4} and x^{2}
respectively in the expansion of

$${\left( {x + \sqrt {{x^2} - 1} } \right)^6} + {\left( {x - \sqrt {{x^2} - 1} } \right)^6}$$, then

A. $$\alpha  + \beta  = 60$$
B. $$\alpha  - \beta  = 60$$
C. $$\alpha  + \beta  = -30$$
D. $$\alpha  - \beta  = -132$$

**Answer:** D

<details><summary>Solution</summary>

(x+a)^{n }+ (x – a)^{n}
 = 2(T_{1}
 + T_{3}
 + T_{5}
 +.....)

$${\left( {x + \sqrt {{x^2} - 1} } \right)^6} + {\left( {x - \sqrt {{x^2} - 1} } \right)^6}$$

= 2[T_{1}
 + T_{3}
 + T_{5}
 + T_{7}
]

= 2[^{6}C_{0}
 x^{6}
 + ^{6}C2

x^{4}(x^{2}
 – 1) + ^{6}C_{4}
x^{2}(x^{2}
 –1)^{2}
 + ^{6}C_{6}
x^{0}(x^{2}–1)^{3}]

= 2[x^{6}+ 15(x^{6}
 – x^{4}) + 15x^{2}
 (x^{4}
 + 1 –2x^{2}) + (x^{6}
 – 3x^{4}
 +3x^{2}
 –1)]

= 2[x^{6}(2 + 15 + 15 + 1) + x^{4}(–15 – 30 –3) + x^{2}(15 + 3)]

Coefficient of x^{4} = $$\alpha $$ = -96

And coefficient of x^{2} = $$\beta $$ = 36

$$ \therefore $$ $$\alpha  - \beta  =  - 96 - 36 =  -132$$

</details>

---

### Q188. (JEE MAIN 2020 · medium)

The coefficient of x^{7}
 in the expression 

(1 + x)^{10} + x(1 + x)^{9}
 + x^{2}(1 + x)^{8}
 + ......+ x^{10} is:

A. 120
B. 330
C. 420
D. 210

**Answer:** B

<details><summary>Solution</summary>

(1 + x)^{10} + x(1 + x)^{9}
 + x^{2}(1 + x)^{8}
 + ......+ x^{10}

This is a G.P where

First term, a = (1 + x)^{10}

common ratio, r = $${x \over {1 + x}}$$

Number of terms = 11

Sum of G.P

= $${{{{\left( {1 + x} \right)}^{10}}\left( {1 - {{\left( {{x \over {1 + x}}} \right)}^{11}}} \right)} \over {1 - {x \over {1 + x}}}}$$

=  (1 + x)^{11}
 – x^{11}

So Coefficient of x^{7}
 is ^{11}C_{7} = 330

</details>

---

### Q189. (JEE MAIN 2020 · medium)

The greatest positive integer k, for which 49^{k} + 1 is a factor of the sum 
49^{125} + 49^{124} + ..... + 49^{2} + 49 + 1, is:

A. 32
B. 60
C. 63
D. 65

**Answer:** C

<details><summary>Solution</summary>

1 + 49 + 49^{2}
 + ..... + 49^{125}

sum of G.P. = $${{1.\left( {{{49}^{126}} - 1} \right)} \over {49 - 1}}$$

= $${{\left( {{{49}^{63}} + 1} \right)\left( {{{49}^{63}} - 1} \right)} \over {48}}$$

Also 49^{63} - 1

= (1 + 48)^{63} - 1

= [^{63}C_{0}$$ \times $$1 + ^{63}C_{1}$$ \times $$ 48 + ^{63}C_{2}$$ \times $$ (48)^{2} + .... ] - 1

= [1 + 48$$\lambda $$] - 1 = 48$$\lambda $$

So $${{\left( {{{49}^{63}} - 1} \right)} \over {48}}$$ = integer

$$ \therefore $$ 49^{63} + 1 is a factor.

So k = 63.

</details>

---

### Q190. (JEE MAIN 2020 · medium)

The coefficient of x^{4}
 in the expansion of

(1 + x + x^{2}
 + x^{3})^{6}
 in powers of x, is ______.


**Answer:** 120

<details><summary>Solution</summary>

(1 + x + x^{2}
 + x^{3})^{6}

= ((1 + x) (1 + x^{2}))^{6}

= (1 + x)^{6}(1 + x^{2})^{6}

= $$\sum\limits_{r = 0}^6 {{}^6{C_r}.{x^r}} $$ $$\sum\limits_{r = 0}^6 {{}^6{C_r}.{x^{2r}}} $$

Coefficient of x^{4} = ^{6}C_{0}
^{6}C_{2} + ^{6}C_{2}
^{6}C_{1} + ^{6}C_{4}
^{6}C_{0} = 120

</details>

---

### Q191. (JEE MAIN 2020 · medium)

The natural number m, for which the coefficient of x in the binomial expansion of

$${\left( {{x^m} + {1 \over {{x^2}}}} \right)^{22}}$$ is 1540, is .............


**Answer:** 13

<details><summary>Solution</summary>

General term,

$${T_{r + 1}} = {}^{22}{C_r}{({x^m})^{22 - r}}{\left( {{1 \over {{x^2}}}} \right)^r} = {}^{22}{C_r}{x^{22m - mr - 2r}}$$

$$ \because $$ $${}^{22}{C_3} = {}^{22}{C_{19}} = 1540$$

$$ \therefore $$ $$r = 3\,or\,19$$

$$22m - mr - 2r = 1$$

$$m = {{2r + 1} \over {22 - 5}}$$

When $$r = 3$$, $$m = {7 \over {19}} \notin N$$

When $$r = 19$$, $$m = {{38 + 1} \over {22 - 19}} = {{39} \over 3} = 13$$

$$ \therefore $$ $$m = 13$$

</details>

---

### Q192. (JEE MAIN 2020 · hard)

Let $${\left( {2{x^2} + 3x + 4} \right)^{10}} = \sum\limits_{r = 0}^{20} {{a_r}{x^r}} $$

Then $${{{a_7}} \over {{a_{13}}}}$$ is equal to ______.


**Answer:** 8

<details><summary>Solution</summary>

**Note : ** **Multinomial Theorem : **

The general term of $${\left( {{x_1} + {x_2} + ... + {x_n}} \right)^n}$$ the expansion is 

$${{n!} \over {{n_1}!{n_2}!...{n_n}!}}x_1^{{n_1}}x_2^{{n_2}}...x_n^{{n_n}}$$

where n_{1} + n_{2} + ..... + n_{n} = n

Here, in $${(2{x^2} + 3x + 4)^{10}}$$ general term is 

$$ = {{10!} \over {{n_1}!{n_2}!{n_3}!}}{(2{x^2})^{{n_1}}}{(3x)^{{n_2}}}{(4)^{{n_3}}}$$

$$ = {{10!} \over {{n_1}!{n_2}!{n_3}!}}{.2^{{n_1}}}{.3^{{n_2}}}{.4^{{n_3}}}.{x^{2{n_1} + {n_2}}}$$

$$ \therefore $$ Coefficient of $$ {x^{2{n_1} + {n_2}}}$$  is 

$${{10!} \over {{n_1}!{n_2}!{n_3}!}}{.2^{{n_1}}}{.3^{{n_2}}}{.4^{{n_3}}}$$

where $${n_1} + {n_2} + {n_3} = 10$$

 For, Coefficient of x^{7} : 
2n_{1} + n_{2} = 7

Possible values of n_{1}, n_{2} and n_{3} are 

  
    $${n_1}$$
    $${n_2}$$
    $${n_3}$$
  

  
    3
    1
    6
  
  
    2
    3
    5
  
  
    1
    5
    4
  
  
    0
    7
    3
  

$$ \therefore $$ Coefficient of x^{7}

$$ = {{10!} \over {3!1!6!}}{(2)^3}{(3)^1}{(4)^6} + {{10!} \over {3!1!6!}}{(2)^2}{(3)^3}{(4)^5} + {{10!} \over {1!5!4!}}{(2)^1}{(3)^5}{(4)^4} + {{10!} \over {0!7!3!}}{(2)^0}{(3)^7}{(4)^3}$$

Coefficient of x^{13} = a_{13}

Here 2n_{1} + n_{2} = 13

possible values of n_{1}, n_{2} and n_{3} are

  
    $${n_1}$$
    $${n_2}$$
    $${n_3}$$
  

  
    6
    1
    3
  
  
    5
    3
    2
  
  
    4
    5
    1
  
  
    3
    7
    0
  

$$ \therefore $$ Coefficient of x^{13}

$$ = {{10!} \over {6!1!3!}}{(2)^6}{(3)^1}{(4)^3} + {{10!} \over {5!3!2!}}{(2)^5}{(3)^3}{(4)^2} + {{10!} \over {4!5!1!}}{(2)^4}{(3)^5}{(4)^1} + {{10!} \over {3!7!0!}}{(2)^3}{(3)^7}{(4)^0}$$

$$ \therefore $$ $${{{a_7}} \over {{a_{13}}}} = 8$$

</details>

---

### Q193. (JEE MAIN 2020 · medium)

For a positive integer n,

$${\left( {1 + {1 \over x}} \right)^n}$$ is expanded

in increasing powers of x. If three consecutive

coefficients in this expansion are in the ratio,

2 : 5 : 12, then n is equal to________.


**Answer:** 118

<details><summary>Solution</summary>

Let, three consecutive coefficients are

$${}^n{C_{r - 1}},{}^n{C_r},{}^n{C_{r + 1}}$$

$${}^n{C_{r - 1}}:{}^n{C_r}:{}^n{C_{r + 1}} = 2:5:12$$

Now, $${{{}^n{C_{r - 1}}} \over {{}^n{C_r}}} = {2 \over 5}$$

$$ \Rightarrow 7r = 2n + 2$$    ...(i)

$${{{}^n{C_r}} \over {{}^n{C_{r + 1}}}} = {5 \over {12}}$$

$$ \Rightarrow 7r = 5n - 12$$    ...(ii)

On solving (i) and (ii) we get n = 118

</details>

---

### Q194. (JEE MAIN 2020 · medium)

If C_{r} $$ \equiv $$ ^{25}C_{r} and

C_{0} + 5.C_{1} + 9.C_{2} + .... + (101).C_{25} = 2^{25}.k, then k is equal to _____.


**Answer:** 51

<details><summary>Solution</summary>

S = 1.^{25}C_{0} + 5.^{25}C_{1} + 9.^{25}C_{2} + .... + (101)^{25}C_{25}

S = (101).^{25}C_{25} + (97).^{25}C_{24} + .......... + (1).^{25}C_{0}

_________________________________________

2S = 102{^{25}C_{0} + ^{25}C_{1} + ......+ ^{25}C_{25}}

$$ \Rightarrow $$ S = 51 $$ \times $$ 2^{25} = k.2^{25}

$$ \Rightarrow $$ k = 51

</details>

---

### Q195. (JEE MAIN 2020 · medium)

The coefficient of x^{4} is the expansion of
(1 + x + x^{2})^{10} is _____.


**Answer:** 615

<details><summary>Solution</summary>

(1 + x + x^{2})^{10}

= ^{10}C_{0}(1 + x)^{10} + ^{10}C_{1}(1 + x)^{9}.x^{2} + ^{10}C_{2}(1 + x)^{8}.x^{4}+ .....

Coefficient of x^{4}

= ^{10}C_{0}.^{10}C_{4} + ^{10}C_{1}.^{9}C_{2} + ^{10}C_{2}.^{8}C_{0}

= 210 + 360 + 45

= 615

</details>

---

### Q196. (JEE MAIN 2020 · medium)

If the sum of the coefficients of all even powers of x in the product
 (1 + x + x^{2}
 + ....+ x^{2n})(1 - x + x^{2} - x^{3} + ...... + x^{2n}) is 61, then n is equal to _______.


**Answer:** 30

<details><summary>Solution</summary>

(1 + x + x^{2}
 + ....+ x^{2n})(1 - x + x^{2} - x^{3} + ...... + x^{2n}) 

= a_{0} + a_{1}x + a_{2}x^{2}
 + …..

put x = 1

 (2n + 1)$$ \times $$1 = a_{0} + a_{1} + a_{2} + …… (1)

put x = –1

 1$$ \times $$(2n + 1) = a_{0} – a_{1} + a_{2}+  …….. (2)

Adding (1) and (2)

4n + 2 = 2(a_{0} + a_{2} + ….. ) 

$$ \Rightarrow $$ 4n + 2 = 2 $$ \times $$ 61

$$ \Rightarrow $$ n = 30

</details>

---

### Q197. (JEE MAIN 2019 · medium)

The term independent of x in the expansion of

$$\left( {{1 \over {60}} - {{{x^8}} \over {81}}} \right).{\left( {2{x^2} - {3 \over {{x^2}}}} \right)^6}$$ is equal to :

A. 36
B. - 108
C. - 36
D. - 72

**Answer:** C

<details><summary>Solution</summary>

Given expression = $$\left( {{1 \over {60}} - {{{x^8}} \over {81}}} \right).{\left( {2{x^2} - {3 \over {{x^2}}}} \right)^6}$$

= $${1 \over {60}}{\left( {2{x^3} - {3 \over {{x^2}}}} \right)^6} - {{{x^8}} \over {81}}{\left( {2{x^2} - {3 \over {{x^2}}}} \right)^6}$$

So its general term is

T_{r + 1} = $${1 \over {60}}{}^6{C_r}{\left( {2{x^2}} \right)^{6 - r}}{\left( { - {3 \over {{x^2}}}} \right)^r} - {{{x^8}} \over {81}}{}^6{C_r}{\left( {2{x^2}} \right)^{6 - r}}{\left( { - {3 \over {{x^2}}}} \right)^r}$$

= $${1 \over {60}}{}^6{C_r}{\left( 2 \right)^{6 - r}}{\left( { - 3} \right)^r}{x^{12 - 4r}} - {1 \over {81}}{}^6{C_r}{\left( 2 \right)^{6 - r}}{\left( { - 3} \right)^r}{x^{20 - 4r}}$$  .....(i)

For this term to be independent of x, put r = 3 in
1^{st} part and r = 5 in 2^{nd} part.

So from (i) the term independent of
 x = $${1 \over {60}} \times {2^3} \times {\left( { - 3} \right)^3} \times {}^6{C_3} + \left( { - {1 \over {81}}} \right)(2){( - 3)^5} \times {}^6{C_5}$$

= -72 + 36 = **-36**

</details>

---

### Q198. (JEE MAIN 2019 · medium)

If ^{20}C_{1} + (2^{2}) ^{20}C_{2} + (3^{2}) ^{20}C_{3} + ..... + (20^{2}
)
^{20}C_{20} = A(2^{$$\beta $$}), then the ordered pair (A, $$\beta $$) is equal to :

A. (420, 19)
B. (420, 18)
C. (380, 18)
D. (380, 19)

**Answer:** B

<details><summary>Solution</summary>

S = $${1^2}\,{}^{20}{C_1} + {2^2}\,{}^{20}{C_2} + {3^2}\,{}^{20}{C_3} + .......... + {20^2}\,{}^{20}{C_{20}}$$

$$ \Rightarrow $$ $$\sum\limits_{r = 1}^{20} {{r^2}\,{}^{20}{C_r}} $$ 

$$ \Rightarrow $$ $$\sum\limits_{r = 1}^{20} {r\,.\left( {r.{}^{20}{C_r}} \right)} $$

$$ \Rightarrow $$ $$20\sum\limits_{r = 1}^{20} {r\,.} {}^{19}{C_{r - 1}}$$

$$ \Rightarrow $$ $$20\sum\limits_{r = 1}^{20} {(r - 1 + 1)\,.} {}^{19}{C_{r - 1}}$$

$$ \Rightarrow $$ $$20\sum\limits_{r = 1}^{20} {(r - 1)\,.} {}^{19}{C_{r - 1}} + 20\sum\limits_{r = 1}^{20} {{}^{19}{C_{r - 1}}} $$

$$ \Rightarrow $$ $$20 \times 19\sum\limits_{r = 2}^{20} {{}^{18}{C_{r - 2}}}  + 20 \times {2^{19}}$$

$$ \Rightarrow $$ 20 $$ \times $$ 19 $$ \times $$ 2^{18} + 20 $$ \times $$ 2^{19}

$$ \Rightarrow $$ $$20 \times {2^{18}}\left( {19 + 2} \right) = 20 \times 21 \times {2^{18}}$$

$$ \Rightarrow $$ $$420 \times {2^{18}}$$

</details>

---

### Q199. (JEE MAIN 2019 · medium)

The coefficient of x^{18} in the product

(1 + x) (1 – x)^{10} (1 + x + x^{2})^{9}
 is :

A. 126
B. - 84
C. - 126
D. 84

**Answer:** D

<details><summary>Solution</summary>

Coefficient of x^{18} in (1 + x) (1 - x)^{10} (1 + x +  x^{2})^{9}

$$ \Rightarrow $$ Coefficient of x^{18} in {(1 - x) (1 - x^{2}) (1 + x +  x^{2})}^{9}

$$ \Rightarrow $$ Coefficient of x^{18} in (1 - x^{2}) (1 - x^{3})^{9}

$$ \Rightarrow $$ ^{9}C_{6} - 0 = 84

</details>

---

### Q200. (JEE MAIN 2019 · medium)

The smallest natural number n, such that the coefficient of x in the expansion of $${\left( {{x^2} + {1 \over {{x^3}}}} \right)^n}$$ is ^{n}C_{23}, is :

A. 23
B. 58
C. 38
D. 35

**Answer:** C

<details><summary>Solution</summary>

General term

$${T_{r + 1}} = {}^n{C_r}{x^{2n - 2r}}.{x^{ - 3r}}$$

$$ \therefore $$ $$2n - 5r = 1 \Rightarrow 2n = 5r + 1$$

$$ \therefore $$ $$r = {{2n - 1} \over 5}$$

$$ \Rightarrow $$ Coefficient of x = $${}^n{C_{\left( {{{2n - 1} \over 5}} \right)}} = {}^n{C_{23}}$$

$$ \Rightarrow $$ $${{2n - 1} \over 5} = 23\,\,or\,\,n - \left( {{{2n - 1} \over 5}} \right) = 23$$

$$ \Rightarrow $$ 2n - 1 = 115 $$ \Rightarrow $$ n = 58

 and n = 38

$$ \therefore $$ smallest n = 38

</details>

---

### Q201. (JEE MAIN 2019 · medium)

If the coefficients of x^{2}
 and x^{3}
 are both zero, in the expansion of the expression (1 + ax + bx^{2}
) (1 – 3x)^{15} in
powers of x, then the ordered pair (a,b) is equal to :

A. (28, 861)
B. (28, 315)
C. (–21, 714)
D. (–54, 315)

**Answer:** B

<details><summary>Solution</summary>

(1 + ax + bx^{2})(1 – 3x)^{15}

Co-eff. of x^{2} = 1.^{15}C_{2}(–3)^{2} + a.^{15}C_{1}(–3) + b.^{15}C_{0}

$$ = {{15 \times 14} \over 2} \times 9 - 15 \times 3a + b = 0$$ (given)

$$ \Rightarrow $$ 945 – 45a + b = 0 ...(i)

Now co-eff. of x^{3} = 0

$$ \Rightarrow $$ ^{15}C_{3}(–3)^{3} + a.^{15}C_{2}(–3)^{2} + b.^{15}C_{1}(–3) = 0

$$ \Rightarrow {{15 \times 14 \times 13} \over {3 \times 2}} \times ( - 3 \times 3 \times 3) + a \times {{15 \times 14 \times 9} \over 2 } – b × 3 × 15 = 0$$

$$ \Rightarrow $$ 15 × 3[–3 × 7 × 13 + a × 7 × 3 – b] = 0

$$ \Rightarrow $$ 21a – b = 273 ...(ii)

From (i) and (ii)

a = +28, b = 315 $$ \equiv $$ (a, b) $$ \equiv $$ (28, 315)

</details>

---

### Q202. (JEE MAIN 2019 · medium)

If some three consecutive in the binomial
expansion of (x + 1)^{n} is powers of x are in the ratio
2 : 15 : 70, then the average of these three
coefficient is :-

A. 625
B. 227
C. 964
D. 232

**Answer:** D

<details><summary>Solution</summary>

Given $${}^n{C_{r - 1}}:{}^n{C_r}:{}^n{C_{r + 1}} = 2:15:70$$

$${{{}^n{C_{r - 1}}} \over {{}^n{C_r}}} = {2 \over {15}}$$

$$ \Rightarrow {r \over {n - r + 1}} = {2 \over {15}}$$

$$ \Rightarrow 15r = 2n - 2r + 2$$

$$ \Rightarrow 17r = 2n + 2$$  .... (i)

Now $${{{}^n{C_r}} \over {{}^n{C_{r + 1}}}} = {{15} \over {70}}$$

$$ \Rightarrow {{r + 1} \over {n - r}} = {3 \over {14}}$$

$$ \Rightarrow $$ 14r + 14 = 3n – 3r

$$ \Rightarrow $$ 17r = 3n – 14 ... (ii)

Now From (i) and (ii) equation

2n + 2 = 3n - 14 $$ \Rightarrow $$ n = 16

By putting n = 16 in equation (i)

$$ \Rightarrow $$ r = 2

$$ \therefore $$ Average of coefficient = $${{{}^{16}{C_1} + {}^{16}{C_2} + {}^{16}{C_3}} \over 3} $$

= $${{16 + 120 + 560} \over 3}$$

= $${{696} \over 3} = 232$$

</details>

---

### Q203. (JEE MAIN 2019 · medium)

If the fourth term in the binomial expansion of $${\left( {{2 \over x} + {x^{{{\log }_8}x}}} \right)^6}$$
 (x > 0) is 20 × 8^{7}, then a value of
x is :

A. 8^{–2}
B. 8^{2}
C. 8^{3}
D. 8

**Answer:** B

<details><summary>Solution</summary>

$${\left( {{2 \over x} + {x^{{{\log }_8}x}}} \right)^6}$$

Given T_{4} = 20 × 8^{7}

$$ \Rightarrow $$ $${}^6{C_3}{\left( {{2 \over x}} \right)^3}{\left( {{x^{{{\log }_8}x}}} \right)^3}$$ = 20 × 8^{7}

$$ \Rightarrow $$ 20$$ \times $$$${8 \over {{x^3}}} \times {x^{3{{\log }_8}x}}$$ = 20 × 8^{7}

$$ \Rightarrow $$ $${x^{3{{\log }_8}x - 3}}$$ = 8^{6}

Taking $${{{\log }_8}}$$ both side

$$ \Rightarrow $$ ($${3{{\log }_8}x - 3}$$) $$ \times $$ $${{{\log }_8}x}$$ = 6

$$ \Rightarrow $$ $$3{\left( {{{\log }_8}x} \right)^2}$$ - 3$${{{\log }_8}x}$$ = 6

$$ \Rightarrow $$ $${\left( {{{\log }_8}x} \right)^2}$$ - $${{{\log }_8}x}$$ = 2

$$ \Rightarrow $$ ($${{{\log }_8}x}$$ - 2)($${{{\log }_8}x}$$ + 1) = 0

$$ \Rightarrow $$ $${{{\log }_8}x}$$ = 2 or $${{{\log }_8}x}$$ = -1

$$ \Rightarrow $$ x = 8^{2} or x = $${1 \over 8}$$

</details>

---

### Q204. (JEE MAIN 2019 · medium)

If the fourth term in the binomial expansion of

$${\left( {\sqrt {{x^{\left( {{1 \over {1 + {{\log }_{10}}x}}} \right)}}}  + {x^{{1 \over {12}}}}} \right)^6}$$  is equal to 200, and x > 1,
then the value of x is :

A. 100
B. 10^{3}
C. 10
D. 10^{4}

**Answer:** C

<details><summary>Solution</summary>

Fourth term (T_{4})

= $${}^6{C_3}{\left( {\sqrt {{x^{\left( {{1 \over {1 + {{\log }_{10}}x}}} \right)}}} } \right)^3}{\left( {{x^{{1 \over {12}}}}} \right)^3}$$

= $$20{\left( {{x^{\left( {{1 \over {1 + {{\log }_{10}}x}}} \right)}}} \right)^{{3 \over 2}}}\left( {{x^{{1 \over 4}}}} \right)$$

= $$20 \times {x^{\left( {{1 \over {1 + {{\log }_{10}}x}}} \right){3 \over 2}}} \times {x^{{1 \over 4}}}$$

= $$20 \times {x^{\left( {{3 \over {2\left( {1 + {{\log }_{10}}x} \right)}} + {1 \over 4}} \right)}}$$

Given, T_{4} = 200

$$ \therefore $$ $$20 \times {x^{\left( {{3 \over {2\left( {1 + {{\log }_{10}}x} \right)}} + {1 \over 4}} \right)}}$$ = 200

$$ \Rightarrow $$ $${x^{\left( {{3 \over {2\left( {1 + {{\log }_{10}}x} \right)}} + {1 \over 4}} \right)}}$$ = 10

Taking log_{10} on both sides

$$\left( {{3 \over {2\left( {1 + {{\log }_{10}}x} \right)}} + {1 \over 4}} \right){\log _{10}}x$$ = 1

put log_{10} x = t

$$\left( {{3 \over {2\left( {1 + t} \right)}} + {1 \over 4}} \right)t$$ = 1

$$ \Rightarrow $$ $$\left( {{{\left( {1 + t} \right) + 6} \over {4\left( {1 + t} \right)}}} \right) \times t$$ = 1

$$ \Rightarrow $$ t^{2} + 7t = 4 + 4t

$$ \Rightarrow $$ t^{2} + 3t - 4 = 0

$$ \Rightarrow $$ (t + 4)(t - 1) = 0

$$ \Rightarrow $$ t = 1 or t = - 4

$$ \therefore $$ log_{10} x = 1

$$ \Rightarrow $$ x = 10

or log_{10} x = - 4

$$ \Rightarrow $$ x = 10^{-4}

But as x > 1 so x $$ \ne $$ 10^{-4}

$$ \therefore $$ x = 10

</details>

---

### Q205. (JEE MAIN 2019 · medium)

The sum of the co-efficients of all even
degree terms in x in the expansion of

$${\left( {x + \sqrt {{x^3} - 1} } \right)^6}$$ + $${\left( {x - \sqrt {{x^3} - 1} } \right)^6}$$, (x > 1) is equal to:

A. 32
B. 26
C. 29
D. 24

**Answer:** D

<details><summary>Solution</summary>

Let $${\left( {a + x} \right)^n}$$ = Odd trems(A) + Even terms(B)

So $${\left( {a - x} \right)^n}$$ = Odd terms(A) - Even terms(B)

$$\therefore$$ $${\left( {a + x} \right)^n} - {\left( {a - x} \right)^n}$$

= (A + B) + (A - B)

= 2A 

= 2[odd terms]

= 2[ T_{1} + T_{3} + T_{5} + ....... ]

So in case of 

$${\left( {x + \sqrt {{x^3} - 1} } \right)^6}$$ + $${\left( {x - \sqrt {{x^3} - 1} } \right)^6}$$

= 2[ T_{1} + T_{3} + T_{5} + T_{5}  ]

= 2[ $${}^6{C_0}{x^6} + {}^6{C_2}{x^4}\left( {{x^3} - 1} \right)$$

$$ + {}^6{C_4}{x^2}{\left( {{x^3} - 1} \right)^2} + {}^6{C_6}{\left( {{x^3} - 1} \right)^3}$$]

= 2[ $${x^6} + 15{x^4}\left( {{x^3} - 1} \right) + 15{x^2}{\left( {{x^3} - 1} \right)^2} + {\left( {{x^3} - 1} \right)^3}$$ ]

= 2[ $${x^6} + 15\left( {{x^7} - {x^4}} \right)$$

$$ + 15{x^2}\left( {{x^6} - 2{x^3} + 1} \right) + \left( {{x^9} - 3{x^6} + 3{x^3} - 1} \right)$$ ]

$$ \therefore $$ Sum of coefficient of all even degree terms

= 2[ 1 - 15 + 15 + 15 - 3 - 1 ] = 24

</details>

---

### Q206. (JEE MAIN 2019 · medium)

The sum of the series 

2.^{20}C_{0}
 + 5.^{20}C_{1} + 8.^{20}C_{2} + 11.^{20}C_{3} + ... +62.^{20}C_{20} is equal to :

A. 2^{25}
B. 2^{24}
C. 2^{26}
D. 2^{23}

**Answer:** A

<details><summary>Solution</summary>

Here general term = (3r + 2)^{20}C_{r}

$$ \therefore $$ Sum of the series = $$\sum\limits_{r = 0}^{20} {\left( {3r + 2} \right)} {}^{20}{C_r}$$

= $$3\sum\limits_{r = 0}^{20} {r.} {}^{20}{C_r} + 2\sum\limits_{r = 0}^{20} {{}^{20}{C_r}} $$

= 3 $$ \times $$ 20$$ \times $$2^{20 - 1} + 2$$ \times $$2^{20}

= 60$$ \times $$2^{19} + 2^{21}

= 2^{21} [15 + 1]

= 2^{21} $$ \times $$ 16

= 2^{25}

</details>

---

### Q207. (JEE MAIN 2019 · easy)

The total number of irrational terms in the binomial expansion of (7^{1/5} – 3^{1/10})^{60} is :

A. 54
B. 55
C. 49
D. 48

**Answer:** A

<details><summary>Solution</summary>

General term T_{r+1} = ^{60}^{}C_{r}, $${7^{{{60 - r} \over 5}}}{3^{{r \over {10}}}}$$

$$ \therefore $$  for rational term, r = 0, 10, 20, 30, 40, 50, 60

$$ \Rightarrow $$  no of rational terms = 7

$$ \therefore $$  number of irrational terms = 54

</details>

---

### Q208. (JEE MAIN 2019 · medium)

A ratio of the 5th term from the beginning to the 5th term from the end in the binomial expansion of $${\left( {{2^{1/3}} + {1 \over {2{{\left( 3 \right)}^{1/3}}}}} \right)^{10}}$$ is :

A. 1 : 2(6)^{1/3}
B. 1 : 4(6)^{1/3}
C. 2(36)^{1/3} : 1
D. 4(36)^{1/3} : 1

**Answer:** D

<details><summary>Solution</summary>

$${{{T_5}} \over {T_5^1}} = {{{}^{10}{C_4}{{\left( {{2^{1/3}}} \right)}^{10 - 4}}{{\left( {{1 \over {2{{\left( 3 \right)}^{1/3}}}}} \right)}^4}} \over {{}^{10}{C_4}{{\left( {{1 \over {2\left( {{3^{1/3}}} \right)}}} \right)}^{10 - 4}}{{\left( {{2^{1/3}}} \right)}^4}}} = 4.{\left( {36} \right)^{1/3}}$$

</details>

---

### Q209. (JEE MAIN 2019 · medium)

Let (x + 10)^{50} + (x $$-$$ 10)^{50} = a_{0} + a_{1}x + a_{2}x^{2} + . . . . + a_{50}x^{50}, for all x $$ \in $$ R; then $${{{a_2}} \over {{a_0}}}$$ is equal to

A. 12.25
B. 12.75
C. 12.00
D. 12.50

**Answer:** A

<details><summary>Solution</summary>

(10 + x)^{50} + (10 $$-$$ x)^{50}

$$ \Rightarrow $$  a_{2} = 2.^{50}C_{2} 10^{48}, a_{0} = 2.10^{50}

$${{{a_2}} \over {{a_0}}} = {{^{50}{C_2}} \over {{{10}^2}}} = 12.25$$

</details>

---

### Q210. (JEE MAIN 2019 · hard)

Let S_{n} = 1 + q + q^{2} + . . . . . + q^{n}  and  T_{n} = 1 + $$\left( {{{q + 1} \over 2}} \right) + {\left( {{{q + 1} \over 2}} \right)^2}$$ + . . . . . .+  $${\left( {{{q + 1} \over 2}} \right)^n}$$  where q is a real number and   q $$ \ne $$ 1. If   ^{101}C_{1} + ^{101}C_{2} . S_{1} + .... + ^{101}C_{101} . S_{100} = $$\alpha $$T_{100} then $$\alpha $$ is equal to

A. 202
B. 200
C. 2^{100}
D. 2^{99}

**Answer:** C

<details><summary>Solution</summary>

^{101}C_{1} + ^{101}C_{2}S_{1} + . . . . . . . + ^{101}C_{101}S_{100} 

$$=$$ $$\alpha $$T_{100}

^{101}C_{1} + ^{101}C_{2}(1 + q) + ^{101}C_{3}(1 + q + q^{2}) + 

         . . . . . .+^{101}C_{101}(1 + q + . . . . . + q^{100})

$$ = 2\alpha {{\left( {1 - {{\left( {{{1 + q} \over 2}} \right)}^{101}}} \right)} \over {\left( {1 - q} \right)}}$$

$$ \Rightarrow $$  ^{101}C_{1}(1 $$-$$ q) + ^{101}C_{2}(1 $$-$$ q^{2}) + 

         . . . . . .  + ^{101}C_{101}(1 $$-$$ q^{101})

$$ = 2\alpha \left( {1 - {{\left( {{{1 + q} \over 2}} \right)}^{101}}} \right)$$

$$ \Rightarrow $$  (2^{101} $$-$$ 1) $$-$$ ((1 + q)^{101} $$-$$ 1)

$$ = 2\alpha \left( {1 - {{\left( {{{1 + q} \over 2}} \right)}^{101}}} \right)$$

$$ \Rightarrow $$  $${2^{101}}\left( {1 - {{\left( {{{1 + q} \over 2}} \right)}^{101}}} \right) = 2\alpha \left( {1 - {{\left( {{{1 + q} \over 2}} \right)}^{101}}} \right)$$

$$ \Rightarrow $$  $$\alpha  = {2^{100}}$$

</details>

---

### Q211. (JEE MAIN 2019 · medium)

The value of r for which ^{20}C_{r} ^{20}C_{0} + ^{20}C_{r$$-$$1} ^{20}C_{1} + ^{20}C_{r$$-$$2} ^{20}C_{2} + . . . . .+ ^{20}C_{0} ^{20}C_{r}  is maximum, is

A. 20
B. 15
C. 10
D. 11

**Answer:** A

<details><summary>Solution</summary>

Given sum = coefficient of x^{r} in the expansion of 

(1 + x)^{20}(1 + x)^{20},

Which is equal to ^{40}C_{r}

It is maximum when r = 20

</details>

---

### Q212. (JEE MAIN 2019 · medium)

The sum of the real values of x for which the middle term in the binomial expansion of $${\left( {{{{x^3}} \over 3} + {3 \over x}} \right)^8}$$ equals 5670 is :

A. 0
B. 8
C. 6
D. 4

**Answer:** A

<details><summary>Solution</summary>

$${T_5} = {}^8{C_4}{{{x^{12}}} \over {81}} \times {{81} \over {{x^4}}} = 5670$$

$$ \Rightarrow 70{x^8} = 5670$$

$$ \Rightarrow x =  \pm \sqrt 3 $$

</details>

---

### Q213. (JEE MAIN 2019 · medium)

The positive value of $$\lambda $$ for which the co-efficient of x^{2}
 in the expression x^{2} $${\left( {\sqrt x  + {\lambda  \over {{x^2}}}} \right)^{10}}$$  is 720, is -

A. 4
B. $$2\sqrt 2 $$
C. 3
D. $$\sqrt 5 $$

**Answer:** A

<details><summary>Solution</summary>

The general term in the expansion of the binomial expression $(a+b)^n$ is

$$
T_{r+1}={ }^n C_r a^{n-r} b^r 
$$

Therefore, the general term in the expansion of the binomial expression 

$x^2\left(\sqrt{x}+\frac{\lambda}{x^2}\right)^{10}$ is

$$
\begin{aligned}
T_{r+1} & =x^2\left({ }^{10} C_r(\sqrt{x})^{10-r}\left(\frac{\lambda}{x^2}\right)^r\right) \\\\
& ={ }^{10} C_r x^2 \cdot x^{\frac{10-r}{2}} \lambda^r x^{-2 r} \\\\
& ={ }^{10} C_r \lambda^r x^{2+\frac{10-r}{2}-2 r}
\end{aligned}
$$

Now, for the coefficient of $x^2$,

$$
\begin{aligned}
 2+\frac{10-r}{2}-2 r =2 \\\\
\Rightarrow  \frac{10-r}{2}-2 r =0 \\\\
\Rightarrow  10-r =4 r \Rightarrow r=2
\end{aligned}
$$

So, the coefficient of $x^2$ is ${ }^{10} C_2 \lambda^2=720$

$$
\begin{aligned}
\Rightarrow & \frac{10 !}{2 ! 8 !} \lambda^2 =720 \\\\
\Rightarrow & \frac{10 \cdot 9 \cdot 8 !}{2 \cdot 8 !} \lambda^2 =720 \\\\
\Rightarrow & 45 \lambda^2 =720 \\\\
\Rightarrow & \lambda^2 =16 \\\\
\Rightarrow & \lambda = \pm 4
\end{aligned}
$$

Given the problem asks for the positive value of $\lambda$, $\lambda = 4$.

So, the correct option is (A) 4.

</details>

---

### Q214. (JEE MAIN 2019 · medium)

If  $${\sum\limits_{i = 1}^{20} {\left( {{{{}^{20}{C_{i - 1}}} \over {{}^{20}{C_i} + {}^{20}{C_{i - 1}}}}} \right)} ^3} = {k \over {21}}$$  then k is equal to

A. 100
B. 200
C. 50
D. 400

**Answer:** A

<details><summary>Solution</summary>

$${\sum\limits_{i = 1}^{20} {\left( {{{^{20}{C_{i - 1}}} \over {^{20}{C_i}{ + ^{20}}{C_{i - 1}}}}} \right)} ^3} = {k \over {21}}$$

$$ \Rightarrow \,\,\sum\limits_{i = 1}^{20} {{{\left( {{{{}^{20}{C_{i - 1}}} \over {{}^{21}{C_i}}}} \right)}^3}}  = {k \over {21}}$$

$$ \Rightarrow \,\,\sum\limits_{i = 1}^{20} {{{\left( {{i \over {21}}} \right)}^3}}  = {k \over {21}}$$

$$ \Rightarrow \,\,{1 \over {{{\left( {21} \right)}^3}}}{\left[ {{{20\left( {21} \right)} \over 2}} \right]^2} = {k \over {21}}$$

$$ \Rightarrow 100 = k$$

</details>

---

### Q215. (JEE MAIN 2019 · medium)

If the third term in the binomial expansion 
of $${\left( {1 + {x^{{{\log }_2}x}}} \right)^5}$$ equals 2560, then a possible value of x is -

A. $$2\sqrt 2 $$
B. $$4\sqrt 2 $$
C. $${1 \over 8}$$
D. $${1 \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

$${\left( {1 + {x^{{{\log }_2}x}}} \right)^5}$$

$${T_3} = {}^5{C_2}.{\left( {{x^{{{\log }_2}x}}} \right)^2} = 2560$$

$$ \Rightarrow \,\,10.{x^{2{{\log }_2}x}} = 2560$$

$$ \Rightarrow \,\,{x^{2\log 2x}} = 256$$

$$ \Rightarrow \,\,2{({\log _2}x)^2} = {\log _2}256$$

$$ \Rightarrow 2{({\log _2}x)^2} = 8$$

$$ \Rightarrow \,\,{({\log _2}x)^2} = 4$$

$$ \Rightarrow \,\,{\log _2}x = 2$$  or  $$-$$ 2

$$x = 4$$   or  $${1 \over 4}$$

</details>

---

### Q216. (JEE MAIN 2019 · medium)

The coefficient of t^{4} in the expansion of $${\left( {{{1 - {t^6}} \over {1 - t}}} \right)^3}$$ is :

A. 14
B. 15
C. 10
D. 12

**Answer:** B

<details><summary>Solution</summary>

$${\left( {{{1 - {t^6}} \over {1 - t}}} \right)^3}$$

=  (1 $$-$$ t^{6})^{3} (1 $$-$$ t)^{$$-$$3}

=  (1 $$-$$ ^{3}C_{1}t^{6} + ^{3}C_{2}t^{12} $$-$$ ^{3}C_{3}t^{18}) $$ \times $$ (1 $$-$$ t)^{$$-$$3}

coefficient of t^{4} is 1 $$ \times $$ coefficient of t^{4} in (1 $$-$$ t)^{$$-$$3}

=  1 $$ \times $$ ^{3+4$$-$$1}C_{4}  (By multinomial theorem)

= ^{6}C_{4} = 15

</details>

---

### Q217. (JEE MAIN 2019 · medium)

If the fractional part of the number $$\left\{ {{{{2^{403}}} \over {15}}} \right\} is \, {k \over {15}}$$, then k is equal to :

A. 8
B. 14
C. 6
D. 1

**Answer:** A

<details><summary>Solution</summary>

$${{{2^{403}}} \over {15}}$$

$$ = {{{2^3}\, \cdot \,{2^{400}}} \over {15}}$$

$$ = {8 \over {15}}{\left( {16} \right)^{100}}$$

$$ = {8 \over {15}}{\left( {15 + 1} \right)^{100}}$$

$$ = {8 \over {15}}\left( {{}^{100}{C_0} + {}^{100}{C_1}\,15 + {}^{100}{C_2}{{\left( {15} \right)}^2} + .....{{\left( {15} \right)}^{100}}} \right)$$

$$ = {8 \over {15}} + 8\left( {{}^{100}{C_1} + {}^{100}{C_2}\,\left( {15} \right) + ..... + {{\left( {15} \right)}^{99}}} \right)$$

$$ = {8 \over {15}} + 8$$ (integer)

$$ \therefore $$  Fractional part $$ = {8 \over {15}}$$

According to the question,

$${k \over {15}} = {8 \over {15}}$$

$$ \Rightarrow $$   K $$=$$ 8

</details>

---

### Q218. (JEE MAIN 2018 · medium)

The  coefficient of x^{2} in the expansion of the product 

(2$$-$$x^{2}) .((1 + 2x + 3x^{2})^{6} + (1 $$-$$ 4x^{2})^{6})  is :

A. 107
B. 106
C. 108
D. 155

**Answer:** B

<details><summary>Solution</summary>

Given, 

(2 $$-$$ x^{2}) . (1 + 2x + 3x^{2}) ^{6} + (1 $$-$$ 4x^{2})^{6})

Let, a = ((1 + 2x + 3x^{2})^{6} + (1 $$-$$ 4x^{2})^{6})

$$\therefore\,\,\,\,$$ Given statement becomes, 

(2 $$-$$ x^{2}) . (a)

=    2a $$-$$ x^{2} (a)

Here coefficients of x^{2} is 

=    2 (coefficient of x^{2} in a ) $$-$$ 1 (constant in a)

(1 + 2x + 3x^{2}) ^{6}   =   ^{6}C_{0} + ^{6}C_{1} (2x + 3x^{2}) + ^{6}C_{2} (2x + 3x^{2})^{2} 

      + . . . . . .+ (2x + 3x^{2})^{6}

(1 $$-$$ 4x^{2})^{6} = ^{6}C_{0} $$-$$ ^{6}C_{1} (4x^{2}) + ^{6}C_{2} (4x^{2})^{2} 

      + . . . . .+ (4x^{2})^{6}

Coefficient of x^{2} in (1 + 2x + 3x^{2})^{6}

= ^{6}C_{1} $$ \times $$ 3 + ^{6}C_{2} $$ \times $$ 4

= 18 + 60

Coefficient of x^{2} in (1 $$-$$ 4x^{2})^{6}

= $$-$$ ^{6}C_{1} $$ \times $$ 4

= $$-$$ 24 

Coefficient of x^{2} in ((1 + 2x + 3x^{2})^{6} + (1 $$-$$ 4x^{2})^{6})

= 60 + 18 $$-$$ 24

= 54

Constant term in (1 + 2x + 3x^{2})^{6} = ^{6}C_{0} = 1

Constant term in (1 $$-$$ 4x)^{6} = ^{6}C_{0} = 1

$$\therefore\,\,\,\,$$ Constant term in ((1 + 2x + 3x^{2})^{6} + (1 $$-$$ 4x)^{6})

= 1 + 1 = 2

$$\therefore\,\,\,\,$$ Coefficient of x^{2} in (2 $$-$$ x^{2}) ((1 + 2x + 3x^{2})^{6} + (1 $$-$$ 4x^{2})^{6})

= 2 (54) $$-$$ 1 (2)

= 108 $$-$$ 2

= 106

</details>

---

### Q219. (JEE MAIN 2018 · medium)

The sum of the co-efficients of all odd degree terms in the expansion of

$${\left( {x + \sqrt {{x^3} - 1} } \right)^5} + {\left( {x - \sqrt {{x^3} - 1} } \right)^5}$$, $$\left( {x > 1} \right)$$ is

A. 2
B. -1
C. 0
D. 1

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/AoFdiMyQL1VHgBjBP/xZ4yZeIaiAyMvy2CF0y8k7p3vNy4v/0OusbUVKriQjXeiTQWnTgX/image.png)

</details>

---

### Q220. (JEE MAIN 2018 · medium)

The coefficien of x^{10}  in the expansion of (1 + x)^{2}(1 + x^{2})^{3}(1 + x^{3})^{4} is equal to :

A. 52
B. 56
C. 50
D. 44

**Answer:** A

<details><summary>Solution</summary>

$$ \because $$$$\,\,\,$$ (1 + x)^{2} = 1 + 2x + x^{2},

(1 + x^{2})^{3} = 1 + 3x^{2} + 3x^{4} + x^{6}

and (1 + x^{3})^{4} = 1 + 4x^{3} + 6x^{6} + 4x^{9} + x^{12}

So, the possible combination for x^{10} are : 

x . x^{9},   x . x^{6}.  x^{3},  x^{2} . x^{2} . x^{6} , x^{4} . x^{6}

Corresponding coefficients are 2 $$ \times $$ 4, 2$$ \times $$ 1 $$ \times $$4, 1 $$ \times $$3$$ \times $$ 6,

3 $$ \times $$ 6   or   8, 8, 18, 18.

$$\therefore\,\,\,$$ Sum of the coefficient is 8 + 8 + 18 + 18 = 52

Therefore, the coefficient of x^{10} in the expansion of 

(1 + x)^{2} (1 + x^{2})^{3} (1 + x^{3})^{4} is 52.

</details>

---

### Q221. (JEE MAIN 2018 · medium)

If n is the degree of the polynomial, 

$${\left[ {{2 \over {\sqrt {5{x^3} + 1}  - \sqrt {5{x^3} - 1} }}} \right]^8} + $$ $${\left[ {{2 \over {\sqrt {5{x^3} + 1}  + \sqrt {5{x^3} - 1} }}} \right]^8}$$ 

and m is the coefficient of x^{n} in it,  then the ordered pair (n, m) is equal to :

A. (24, (10)^{8})
B. (8, 5(10)^{4})
C. (12, (20)^{4})
D. (12, 8(10)^{4})

**Answer:** C

<details><summary>Solution</summary>

Given, 

$${\left[ {{2 \over {\sqrt {5{x^3} + 1}  - \sqrt {5{x^3} - 1} }}} \right]^8}$$ +  $${\left[ {{2 \over {\sqrt {5{x^3} + 1}  + \sqrt {5{x^3} - 1} }}} \right]^8}$$

= $${\left[ {{2 \over {\sqrt {5{x^3} + 1}  - \sqrt {5{x^3} - 1} }} \times {{\sqrt {5{x^3} + 1}  + \sqrt {5{x^3} - 1} } \over {\sqrt {5{x^3} + 1}  + \sqrt {5{x^3} - 1} }}} \right]^8}$$

 + $${\left[ {{2 \over {\sqrt {5{x^3} + 1}  + \sqrt {5{x^3} - 1} }} \times {{\sqrt {5{x^3} + 1}  - \sqrt {5{x^3} - 1} } \over {\sqrt {5{x^3} + 1}  - \sqrt {5{x^3} - 1} }}} \right]^8}$$

= $${\left[ {{{2(\sqrt {5x^3 + 1}  + \sqrt {5x^3 - 1} } \over 2}} \right]^8}$$ + $${\left[ {{{2(\sqrt {5x^3 - 1}  - \sqrt {5x^3 - 1} } \over 2}} \right]^8}$$

= ($${\sqrt {5{x^3} + 1} }$$ + $${\sqrt {5{x^3} - 1} }$$)^{8} + ($${\sqrt {5{x^3} - 1} }$$ - $${\sqrt {5{x^3} - 1} }$$)^{8}

= 2 $$\left[ {{}^8{C_0}} \right.{(\sqrt {5{x^3} + 1} )^8}$$ +

      + $${}^8{C_2}{(\sqrt {5{x^3} + 1} )^6}\sqrt {5{x^3} - 1} $$ 

      + $${}^8{C_4}{(\sqrt {5{x^3} + 1} )^4}{(5{x^3} - 1)^2}$$

      + $${}^8{C_6}{(\sqrt {5{x^3} + 1} )^2}{(5{x^3} - 1)^3}$$

      + $$\left. {{}^8{C_8}{{(5{x^3} - 1)}^4}} \right]$$

 = 2$$[{}^8{C_0}{(5{x^3} + 1)^4}$$

   + $${}^8{C_2}{(5{x^3} + 1)^3}(5{x^3} - 1)$$

   + $${}^8{C_4}(5{x^3} + 1)^2{(5{x^3} - 1)^2}$$ 

   +  $${}^8{C_6}(5{x^3} + 1){(5{x^3} - 1)^3}$$ 

   +  $${}^8{C_8}{(5{x^3} - 1)^4}]$$ 

Here maximum power of x is 12 

$$ \therefore $$ Degree of polynomial = 12

Coefficient of x^{12}

= 2 [^{8}C_{0} 5^{4} + ^{8}C_{2} 
 $$\times$$ 5^{3} $$\times$$ 5 + ^{8}C_{4} 
 $$\times$$ 5^{2} $$\times$$ 5^{2} + ^{8}C_{6 }  $$\times$$ 5 $$\times$$ 5^{3} + ^{8}C_{8} $$\times$$ 5^{4}]

= 160000 = (20)^{4}

</details>

---

### Q222. (JEE MAIN 2017 · hard)

The coefficient of x^{−5} in the binomial expansion of 

$${\left( {{{x + 1} \over {{x^{{2 \over 3}}} - {x^{{1 \over 3}}} + 1}} - {{x - 1} \over {x - {x^{{1 \over 2}}}}}} \right)^{10}},$$  where x $$ \ne $$ 0, 1, is :

A. 1
B. 4
C. $$-$$ 4
D. $$-$$ 1

**Answer:** A

<details><summary>Solution</summary>

$${\left( {{{x + 1} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{x - 1} \over {x - {x^{1/2}}}}} \right)^{10}}$$

= $${\left( {{{{{\left( {{x^{1/3}}} \right)}^3} + {{\left( {{1^{1/3}}} \right)}^3}} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{{{\left( {\sqrt x } \right)}^2} - {{\left( 1 \right)}^2}} \over {x - {x^{1/2}}}}} \right)^{10}}$$

= $${\left( {{{\left( {{x^{1/3}} + 1} \right)\left( {{x^{2/3}} - {x^{1/3}} + 1} \right)} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{\left( {\sqrt x  + 1} \right)\left( {\sqrt x  - 1} \right)} \over {\sqrt x \left( {\sqrt x  - 1} \right)}}} \right)^{10}}$$

= $${\left( {\left( {{x^{1/3}} + 1} \right) - {{\left( {\sqrt x  + 1} \right)} \over {\sqrt x }}} \right)^{10}}$$

= $${\left( {\left( {{x^{1/3}} + 1} \right) - \left( {1 + {1 \over {\sqrt x }}} \right)} \right)^{10}}$$

= $${\left( {{x^{1/3}} - {1 \over {{x^{1/2}}}}} \right)^{10}}$$

[**Note:**

For $${\left( {{x^\alpha } \pm {1 \over {{x^\beta }}}} \right)^n}$$ the $$\left( {r + 1} \right)$$^{th} term with power m of x is 

$$r = {{n\alpha  - m} \over {\alpha  + \beta }}$$]

Here $$\alpha  = {1 \over 3}$$, $$\beta  = {1 \over 2}$$ and m = -5

then $$r = {{10 \times {1 \over 3} - (-5)} \over {{1 \over 3} + {1 \over 2}}}$$ = $${{25} \over 3} \times {6 \over 5}$$ = 10

$$\therefore$$ T_{11} is the term with x^{-5}.

$$\therefore$$ T_{11} = $${}^{10}{C_{10}}$$ = 1

</details>

---

### Q223. (JEE MAIN 2017 · easy)

If (27)^{999} is divided by 7, then the remainder is :

A. 1
B. 2
C. 3
D. 6

**Answer:** D

<details><summary>Solution</summary>

We have, 

$${{{{\left( {27} \right)}^{999}}} \over 7}$$

= $${{{{\left( {28 - 1} \right)}^{999}}} \over 7}$$

= $${{28\,\lambda  - 1} \over 7}$$

= $${{28\,\lambda  - 7 + 7 - 1} \over \lambda }$$

= $${{7\left( {4\lambda  - 1} \right) + 6} \over 7}$$

$$\therefore\,\,\,$$ Remainder = 6

</details>

---

### Q224. (JEE MAIN 2017 · medium)

The value of $$\left( {{}^{21}{C_1} - {}^{10}{C_1}} \right) + \left( {{}^{21}{C_2} - {}^{10}{C_2}} \right) + \left( {{}^{21}{C_3} - {}^{10}{C_3}} \right)$$

$$\left( {{}^{21}{C_4} - {}^{10}{C_4}} \right)$$$$ + .... + \left( {{}^{21}{C_{10}} - {}^{10}{C_{10}}} \right)$$ is

A. $${2^{21}} - {2^{10}}$$
B. $${2^{20}} - {2^{9}}$$
C. $${2^{20}} - {2^{10}}$$
D. $${2^{21}} - {2^{11}}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/VgM2ULSbqi5AhJikd/kN7YhrRJao0yIx9skBiNSEid7cUJ1/7vQgTJf0V31sJxMTL8I5wx/image.png)

</details>

---

### Q225. (JEE MAIN 2016 · medium)

If the coefficients of x^{−2} and x^{−4} in the expansion of $${\left( {{x^{{1 \over 3}}} + {1 \over {2{x^{{1 \over 3}}}}}} \right)^{18}},\left( {x > 0} \right),$$ are m and n respectively, then $${m \over n}$$ is equal to :

A. 182
B. $${4 \over 5}$$
C. $${5 \over 4}$$
D. 27

**Answer:** A

<details><summary>Solution</summary>

T_{r+1}  =  ^{18}C_{r}  $${\left( {{x^{{1 \over 3}}}} \right)^{18 - r}}$$  .  $${\left( {{1 \over {2{x^{{1 \over 3}}}}}} \right)^r}$$

=  ^{18}C_{r}  $${\left( {{1 \over 2}} \right)^r}\,\,.\,\,{x^{{{18 - 2r} \over 3}}}$$

For coefficient of x^{$$-$$2},

$${{18 - 2r} \over 3}$$   =   $$-$$2

$$ \Rightarrow $$   r  =  12

$$ \therefore $$   Coefficient of   x^{$$-$$2}     is  (m)  =  ^{18}C_{12}  $${\left( {{1 \over 2}} \right)^{12}}$$

For coefficient of x^{$$-$$4},

$${{18 - 2r} \over 3}$$ = $$-$$ 4

$$ \Rightarrow $$   r = 15

$$ \therefore $$   Coefficient of x^{$$-$$4} is (n) = ^{18}C_{15} $$\left( {{1 \over {2}}} \right)$$^{15}

$$ \therefore $$   $${m \over n} = {{^{18}{C_{12}}{{\left( {{1 \over 2}} \right)}^{12}}} \over {^{18}{C_{15}}{{\left( {{1 \over 2}} \right)}^{15}}}}$$

= $${{{}^{18}{C_6} \times {{\left( 2 \right)}^3}} \over {{}^{18}{C_3}}}$$

= 182

</details>

---

### Q226. (JEE MAIN 2016 · medium)

For x $$ \in $$ **R**, x $$ \ne $$ -1, 

if (1 + x)^{2016} + x(1 + x)^{2015} + x^{2}(1 + x)^{2014} + . . . . + x^{2016} = 

$$\sum\limits_{i = 0}^{2016} {{a_i}} \,{x^i},\,\,$$  then a_{17}  is equal to :

A. $${{2017!} \over {17!\,\,\,2000!}}$$
B. $${{2016!} \over {17!\,\,\,1999!}}$$
C. $${{2017!} \over {2000!}}$$
D. $${{2016!} \over {16!}}$$

**Answer:** A

<details><summary>Solution</summary>

Assume, 

P = (1 + x)^{2016} + x(1 + x)^{2015} + . . . . .+ x^{2015} . (1 + x) + x^{2016}    . . . . .(1)

Multiply this with $$\left( {{x \over {1 + x}}} \right),$$

$$\left( {{x \over {1 + x}}} \right)P = $$ x(1 + x)^{2015} + x^{2}(1 + x)^{2014} + 

        . . . . . . + x^{2016} + $${{{x^{2017}}} \over {1 + x}}$$ . . . . . (2)

Performing (1) $$-$$ (2), we get

$${P \over {1 + x}} = $$ (1 + x)^{2016} $$-$$ $${{{x^{2017}}} \over {1 + x}}$$

$$ \Rightarrow $$    P = (1 + x)^{2017} $$-$$ x^{2017}

$$ \therefore $$    a_{17} = coefficient of x^{17} $$=$$ ^{2017}C_{17} $$=$$ $${{2017!} \over {17!\,\,2000!}}$$

</details>

---

### Q227. (JEE MAIN 2016 · medium)

If the number of terms in the expansion of $${\left( {1 - {2 \over x} + {4 \over {{x^2}}}} \right)^n},\,x \ne 0,$$ is 28, then the sum of the coefficients of all the terms in this expansion, is :

A. 243
B. 729
C. 64
D. 2187

**Answer:** B

<details><summary>Solution</summary>

Total no of terms in $${\left( {1 - {2 \over x} + {4 \over {{x^2}}}} \right)^n}$$ = $${}^{n + 2}{C_2}$$ = 28

(n+2)(n+1) = 56

$$ \Rightarrow n = 6$$

Sum of coefficient = (1 - 2 + 4)^{6} = 3^{6} = 729

</details>

---

### Q228. (JEE MAIN 2015 · medium)

The sum of coefficients of integral power of $$x$$ in the binomial expansion $${\left( {1 - 2\sqrt x } \right)^{50}}$$ is :

A. $${1 \over 2}\left( {{3^{50}} - 1} \right)$$
B. $${1 \over 2}\left( {{2^{50}} + 1} \right)$$
C. $${1 \over 2}\left( {{3^{50}} + 1} \right)$$
D. $${1 \over 2}\left( {{3^{50}}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$${\left( {1 - 2\sqrt x } \right)^{50}}$$

= $${}^{50}{C_0} + {}^{50}{C_1}.\left( { - 2\sqrt x } \right) + {}^{50}{C_2}.{\left( { - 2\sqrt x } \right)^2} + ....$$

Now we need to find out those coefficient where degree of x is integer and you can see at odd terms power of x is integer.

Let $${\left( {1 - 2\sqrt x } \right)^{50}}$$ = Odd(A) - Even(B)

So $${\left( {1 + 2\sqrt x } \right)^{50}}$$ = A + B

$$\therefore$$ 2A = $${\left( {1 + 2\sqrt x } \right)^{50}}$$ + $${\left( {1 - 2\sqrt x } \right)^{50}}$$

$$ \Rightarrow A = {1 \over 2}\left[ {{{\left( {1 + 2\sqrt x } \right)}^{50}} + {{\left( {1 - 2\sqrt x } \right)}^{50}}} \right]$$

Now to find sum of coefficient of A, put x = 1.

$$\therefore$$ Sum of coefficient of A = $${1 \over 2}\left[ {{{\left( {1 + 2} \right)}^{50}} + {{\left( {1 - 2} \right)}^{50}}} \right]$$

= $${1 \over 2}\left[ {{{\left( 3 \right)}^{50}} + 1} \right]$$

</details>

---

### Q229. (JEE MAIN 2014 · medium)

If the coefficints of $${x^3}$$ and $${x^4}$$ in the expansion of $$\left( {1 + ax + b{x^2}} \right){\left( {1 - 2x} \right)^{18}}$$ in powers of $$x$$ are both zero, then $$\left( {a,\,b} \right)$$ is equal to:

A. $$\left( {14,{{272} \over 3}} \right)$$
B. $$\left( {16,{{272} \over 3}} \right)$$
C. $$\left( {16,{{251} \over 3}} \right)$$
D. $$\left( {14,{{251} \over 3}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$\left( {1 + ax + b{x^2}} \right){\left( {1 - 2x} \right)^{18}}$$

= $${\left( {1 - 2x} \right)^{18}} + ax{\left( {1 - 2x} \right)^{18}} + b{x^2}{\left( {1 - 2x} \right)^{18}}$$

= $$\left( {1 + ax + b{x^2}} \right)\left[ {{}^{18}{C_0} - {}^{18}{C_1}\left( {2x} \right) + {}^{18}{C_2}{{\left( {2x} \right)}^2} - {}^{18}{C_3}{{\left( {2x} \right)}^3} + ....} \right]$$

Coefficient of x^{3} is

$${\left( { - 2} \right)^3}.{}^{18}{C_3} + a{\left( { - 2} \right)^2}.{}^{18}{C_2} + b\left( { - 2} \right).{}^{18}{C_1}$$ = 0

$$ \Rightarrow 153a - 9b = 1632$$ ....... (1)

Coefficient of x^{4} is

$${\left( { - 2} \right)^4}.{}^{18}{C_4} + a{\left( { - 2} \right)^3}.{}^{18}{C_3} + b{\left( { - 2} \right)^2}.{}^{18}{C_2}$$ = 0

$$ \Rightarrow 3b - 32a = -240$$ ....... (2)

Solving (1) and (2), we get $$a$$ = 16, b = $${{172} \over 3}$$

</details>

---

### Q230. (JEE MAIN 2013 · hard)

The term independent  of $$x$$ in expansion of 

 $${\left( {{{x + 1} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{x - 1} \over {x - {x^{1/2}}}}} \right)^{10}}$$ is

A. 4
B. 120
C. 210
D. 310

**Answer:** C

<details><summary>Solution</summary>

$${\left( {{{x + 1} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{x - 1} \over {x - {x^{1/2}}}}} \right)^{10}}$$

= $${\left( {{{{{\left( {{x^{1/3}}} \right)}^3} + {{\left( {{1^{1/3}}} \right)}^3}} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{{{\left( {\sqrt x } \right)}^2} - {{\left( 1 \right)}^2}} \over {x - {x^{1/2}}}}} \right)^{10}}$$

= $${\left( {{{\left( {{x^{1/3}} + 1} \right)\left( {{x^{2/3}} - {x^{1/3}} + 1} \right)} \over {{x^{2/3}} - {x^{1/3}} + 1}} - {{\left( {\sqrt x  + 1} \right)\left( {\sqrt x  - 1} \right)} \over {\sqrt x \left( {\sqrt x  - 1} \right)}}} \right)^{10}}$$

= $${\left( {\left( {{x^{1/3}} + 1} \right) - {{\left( {\sqrt x  + 1} \right)} \over {\sqrt x }}} \right)^{10}}$$

= $${\left( {\left( {{x^{1/3}} + 1} \right) - \left( {1 + {1 \over {\sqrt x }}} \right)} \right)^{10}}$$

= $${\left( {{x^{1/3}} - {1 \over {{x^{1/2}}}}} \right)^{10}}$$

[**Note:**

For $${\left( {{x^\alpha } \pm {1 \over {{x^\beta }}}} \right)^n}$$ the $$\left( {r + 1} \right)$$^{th} term with power m of x is 

$$r = {{n\alpha  - m} \over {\alpha  + \beta }}$$]

Here $$\alpha  = {1 \over 3}$$, $$\beta  = {1 \over 2}$$ and m = 0

then $$r = {{10 \times {1 \over 3} - 0} \over {{1 \over 3} + {1 \over 2}}}$$ = $${{10} \over 3} \times {6 \over 5}$$ = 4

$$\therefore$$ T_{5} is the term independent of x.

$$\therefore$$ T_{5} = $${}^{10}{C_4}$$ = 210

</details>

---

### Q231. (JEE MAIN 2012 · medium)

If $$n$$ is a positive integer, then $${\left( {\sqrt 3  + 1} \right)^{2n}} - {\left( {\sqrt 3  - 1} \right)^{2n}}$$ is :

A. an irrational number
B. an odd positive integer
C. an even positive integer
D. a rational number other than positive integers

**Answer:** A

<details><summary>Solution</summary>

Let $${\left( {a + x} \right)^n}$$ = Odd trems(A) + Even terms(B)

So $${\left( {a - x} \right)^n}$$ = Odd terms(A) - Even terms(B)

$$\therefore$$ $${\left( {a + x} \right)^n} - {\left( {a - x} \right)^n}$$

= (A + B) - (A - B)

= 2B 

= 2[even terms]

= 2[ T_{2} + T_{4} + T_{6} + ....... ]

So in case of $${\left( {\sqrt 3  + 1} \right)^{2n}} - {\left( {\sqrt 3  - 1} \right)^{2n}}$$

= 2[ T_{2} + T_{4} + T_{6} + ....... ]

= 2[ $${}^{2n}{C_1}.{\left( {\sqrt 3 } \right)^{2n - 1}} + {}^{2n}{C_3}.{\left( {\sqrt 3 } \right)^{2n - 3}} + ...$$

Here in $${\left( {\sqrt 3 } \right)^{2n - 1}}$$, 2n - 1 is odd number. So there will be always $${\sqrt 3 }$$ in $${\left( {\sqrt 3 } \right)^{2n - 1}}$$.

So $${\left( {\sqrt 3  + 1} \right)^{2n}} - {\left( {\sqrt 3  - 1} \right)^{2n}}$$ will be always irrational number.

</details>

---

### Q232. (JEE MAIN 2011 · medium)

The coefficient of $${x^7}$$ in the expansion of $${\left( {1 - x - {x^2} + {x^3}} \right)^6}$$ is

A. $$-132$$
B. $$-144$$
C. $$132$$
D. $$144$$

**Answer:** B

<details><summary>Solution</summary>

Given, 

$${\left( {1 - x - {x^2} + {x^3}} \right)^6}$$

= $${\left[ {\left( {1 - x} \right) - {x^2}\left( {1 - x} \right)} \right]^6}$$

= $${\left( {1 - x} \right)^6}{\left( {1 - {x^2}} \right)^6}$$

= $$\left( {1 + {}^6{C_1}( - x) + {}^6{C_2}{{( - x)}^2} + {}^6{C_3}{{( - x)}^3} + .......} \right)\times$$

        $$\left( {1 + {}^6{C_1}( - {x^2}) + {}^6{C_2}{{( - {x^2})}^2} + {}^6{C_3}{{( - {x^2})}^3} + .......} \right)$$

$$\therefore$$ Coefficient of x^{7} = $$ - {}^6{C_1} \times  - {}^6{C_3} + \left( { - {}^6{C_3}} \right) \times {}^6{C_2} + \left( { - {}^6{C_5}} \right) \times  - {}^6{C_1}$$

= 120 - 300 + 36 = - 144

</details>

---

### Q233. (JEE MAIN 2010 · hard)

Let $${s_1} = \sum\limits_{j = 1}^{10} {j\left( {j - 1} \right){}^{10}} {C_j}$$,

$${{s_2} = \sum\limits_{j = 1}^{10} {} } j.{}^{10}{C_j}$$ and 

$${{s_3} = \sum\limits_{j = 1}^{10} {{j^2}.{}^{10}{C_j}.} }$$ 
**Statement-1 :** $${{S_3} = 55 \times {2^9}}$$.

**Statement-2 :** $${{S_1} = 90 \times {2^8}}$$ and $${{S_2} = 10 \times {2^8}}$$.

A. Statement - 1 is true, Statement- 2 is true; Statement - 2 is not a correct explanation for Statement - 1.
B. Statement - 1 is true, Statement-2 is false.
C. Statement - 1 is false, Statement-2 is true.
D. Statement - 1 is true, Statement-2 is true: -Statement - 2 is a correct explanation for Statement - 1.

**Answer:** B

<details><summary>Solution</summary>

**Note :**

$$\sum\limits_{r = 0}^n {r.{}^n{C_r}} $$ = $$ = n{.2^{n - 1}}$$

$$\sum\limits_{r = 0}^n {{r^2}.{}^n{C_r}}  = n\left( {n + 1} \right){2^{n - 2}}$$

Given that,

$${s_1} = \sum\limits_{j = 1}^{10} {j\left( {j - 1} \right){}^{10}} {C_j}$$

=$$\sum\limits_{j = 1}^{10} {{j^2}.{}^{10}} {C_j} - \sum\limits_{j = 1}^{10} {j.{}^{10}} {C_j}$$

= 10$$ \times $$11$$ \times $$$${2^{10 - 2}}$$ - 10$$ \times $$$${2^{10 - 1}}$$

= 10$$ \times $$$${2^{8}}$$(11 - 2)

= 10$$ \times $$9$$ \times $$$${2^{8}}$$

= 90$$ \times $$$${2^{8}}$$

$${{s_2} = \sum\limits_{j = 1}^{10} {} } j.{}^{10}{C_j}$$

= 10$$ \times $$$${2^{10-1}}$$

= 10$$ \times $$$${2^{9}}$$

$${{s_3} = \sum\limits_{j = 1}^{10} {{j^2}.{}^{10}{C_j}.} }$$

= 10$$ \times $$11$$ \times $$$${2^{10-2}}$$

= $${{110} \over 2} \times {2^9}$$

= 55 $$ \times $$ $$ {2^9}$$

</details>

---

### Q234. (JEE MAIN 2009 · medium)

The remainder left out when $${8^{2n}} - {\left( {62} \right)^{2n + 1}}$$ is divided by 9 is :

A. 2
B. 7
C. 8
D. 0

**Answer:** A

<details><summary>Solution</summary>

$${8^{2n}} - {\left( {62} \right)^{2n + 1}}$$

= $${\left( {{8^2}} \right)^n} - {\left( {62} \right)^{2n + 1}}$$

= $${\left( {1 + 63} \right)^n} - {\left( {1 - 63} \right)^{2n + 1}}$$

 = $$\left( {1 + n.63 + {}^n{C_2}{{.63}^2} + ......} \right)$$

         + $$\left( {1 + {}^{2n + 1}{C_1}.\left( { - 63} \right) + {}^{2n + 1}{C_2}.{{\left( { - 63} \right)}^2} + ......} \right)$$

= 2 + 63$$\left[ {\left( {n + {}^n{C_2} + ....} \right) + \left( { - {}^{2n + 1}{C_1} + {}^{2n + 1}{C_2}.63 + ......} \right)} \right]$$

= 63$$ \times $$[Some integral value] + 2

63$$ \times $$[Some integral value] + 2 by dividing with 9 we will get 2 as remainder as  63 is multiple of 9.

</details>

---

### Q235. (JEE MAIN 2008 · medium)

**Statement - 1 :** $$\sum\limits_{r = 0}^n {\left( {r + 1} \right)\,{}^n{C_r} = \left( {n + 2} \right){2^{n - 1}}.} $$

**Statement - 2 :** $$\sum\limits_{r = 0}^n {\left( {r + 1} \right)\,{}^n{C_r}{x^r} = {{\left( {1 + x} \right)}^n} + nx{{\left( {1 + x} \right)}^{n - 1}}.} $$

A. Statement - 1 is false, Statement - 2 is true
B. Statement - 1 is true, Statement - 2 is true; Statement - 2 is a correct explanation for Statement - 1
C. Statement - 1 is true, Statement - 2 is true; Statement - 2 is not a correct explanation for Statement - 1
D. Statement - 1 is true, Statement - 2 is false

**Answer:** B

<details><summary>Solution</summary>

**Check Statement - 1**

$$\sum\limits_{r = 0}^n {\left( {r + 1} \right)\,{}^n{C_r}}$$

= $$\sum\limits_{r = 0}^n {r.{}^n{C_r}} $$ + $$\sum\limits_{r = 0}^n {{}^n{C_r}} $$

= $$\sum\limits_{r = 1}^n {r.{n \over r}{}^{n - 1}{C_{r - 1}}} $$ $$ + {2^n}$$

= $$n\sum\limits_{r = 1}^n {{}^{n - 1}{C_{r - 1}}} $$ $$ + {2^n}$$

= $$n \times {2^{n - 1}}$$$$ + {2^n}$$

= $${2^{n - 1}}\left[ {n + 2} \right]$$

**Check Statement  2 :**

$$\sum\limits_{r = 0}^n {\left( {r + 1} \right)\,{}^n{C_r}{x^r}}$$

= $$\sum\limits_{r = 0}^n r .{}^n{C_r}.{x^r}$$ + $$\sum\limits_{r = 0}^n {{}^n{C_r}.{x^r}} $$

= $$n\sum\limits_{r = 1}^n {{}^{n - 1}{C_{r - 1}}.{x^r}} $$ $$ + {\left( {1 + x} \right)^n}$$

= $$nx\sum\limits_{r = 1}^n {{}^{n - 1}{C_{r - 1}}.{x^{r - 1}}}  + {\left( {1 + x} \right)^n}$$

= $$nx{\left( {1 + x} \right)^{n - 1}} + {\left( {1 + x} \right)^n}$$

Substitude x = 1 in the statement 2 and we get,

$$\sum\limits_{r = 0}^n {\left( {r + 1} \right)\,{}^n{C_r} = \left( {n + 2} \right){2^{n - 1}}.} $$

So Option B is correct.

</details>

---

### Q236. (JEE MAIN 2007 · medium)

The sum of the series $${}^{20}{C_0} - {}^{20}{C_1} + {}^{20}{C_2} - {}^{20}{C_3} + .....\, - \,.....\, + {}^{20}{C_{10}}$$ is

A. $$0$$
B. $${}^{20}{C_{10}}$$
C. $$ - {}^{20}{C_{10}}$$
D. $${1 \over 2}{}^{20}{C_{10}}$$

**Answer:** D

<details><summary>Solution</summary>

We know

$${}^{20}{C_0} - {}^{20}{C_1} + {}^{20}{C_2} - {}^{20}{C_3} + .... + {}^{20}{C_{10}} - {}^{20}{C_{11}}+ ...... + {}^{20}{C_{20}} = 0$$

$$ \Rightarrow $$ $$({}^{20}{C_0} - {}^{20}{C_1} + {}^{20}{C_2} - {}^{20}{C_3} + .... - {}^{20} {C_{9}})$$ $$+{}^{20}{C_{10}}$$ $$(-{}^{20}{C_{9}}+ {}^{20}{C_{8}}+...... + {}^{20}{C_{0}})$$

(As $${}^{20}{C_{11}} = {}^{20}{C_9}$$)

$$ \Rightarrow $$ $$2({}^{20}{C_0} - {}^{20}{C_1} + {}^{20}{C_2} - {}^{20}{C_3} + .... - {}^{20} {C_{9}})$$ $$+{}^{20}{C_{10}}$$ = 0

$$ \Rightarrow $$ $${}^{20}{C_0} - {}^{20}{C_1} + {}^{20}{C_2} - {}^{20}{C_3} + .... - {}^{20} {C_{9}}$$ = $$ - {1 \over 2}{}^{20}{C_{10}}$$

Adding $${}^{20}{C_{10}}$$ both sides,

$$ \Rightarrow $$ $${}^{20}{C_0} - {}^{20}{C_1} + {}^{20}{C_2} - {}^{20}{C_3} + .... - {}^{20} {C_{9}}$$ $$ + {}^{20}{C_{10}}$$ = $$ - {1 \over 2}{}^{20}{C_{10}}$$ $$ + {}^{20}{C_{10}}$$

$$ \Rightarrow $$ $${}^{20}{C_0} - {}^{20}{C_1} + {}^{20}{C_2} - {}^{20}{C_3} + .... - {}^{20} {C_{9}}$$ $$ + {}^{20}{C_{10}}$$ = $$  {1 \over 2}{}^{20}{C_{10}}$$

</details>

---

### Q237. (JEE MAIN 2007 · medium)

In the binomial expansion of $${\left( {a - b} \right)^n},\,\,\,n \ge 5,$$ the sum of $${5^{th}}$$ and $${6^{th}}$$ terms is zero, then $$a/b$$ equals

A. $${{n - 5} \over 6}$$
B. $${{n - 4} \over 5}$$
C. $${5 \over {n - 4}}$$
D. $${6 \over {n - 5}}$$

**Answer:** B

<details><summary>Solution</summary>

According to the question,

t_{5} + t_{6} = 0

$$\therefore$$ $${}^n{C_4}.{a^{n - 4}}.{b^4}$$ + $$\left( { - {}^n{C_5}.{a^{n - 5}}.{b^5}} \right)$$ = 0

By solving we get,

$${a \over b} = {{n - 4} \over 5}$$

</details>

---

### Q238. (JEE MAIN 2006 · medium)

If the expansion in powers of $$x$$ of the function $${1 \over {\left( {1 - ax} \right)\left( {1 - bx} \right)}}$$ is $${a_0} + {a_1}x + {a_2}{x^2} + {a_3}{x^3}.....$$ then $${a_n}$$ is

A. $${{{b^n} - {a^n}} \over {b - a}}$$
B. $${{{a^n} - {b^n}} \over {b - a}}$$
C. $${{{a^{n + 1}} - {b^{n + 1}}} \over {b - a}}$$
D. $${{{b^{n + 1}} - {a^{n + 1}}} \over {b - a}}$$

**Answer:** D

<details><summary>Solution</summary>

$${1 \over {\left( {1 - ax} \right)\left( {1 - bx} \right)}}$$

= $${\left( {1 - ax} \right)^{ - 1}}{\left( {1 - bx} \right)^{ - 1}}$$

= $$\left[ {1 + \left( { - 1} \right)\left( { - ax} \right) + {{\left( { - 1} \right)\left( { - 2} \right)} \over {1.2}}{{\left( { - ax} \right)}^2} + ...} \right]$$ - 

               $$\left[ {1 + \left( { - 1} \right)\left( { - bx} \right) + {{\left( { - 1} \right)\left( { - 2} \right)} \over {1.2}}{{\left( { - bx} \right)}^2} + ...} \right]$$

= $$\left[ {1 + ax + {a^2}{x^2} + ... + {a^{n - 1}}{x^{n - 1}} + {a^n}{x^n}}+.... \right]$$ - 

               $$\left[ {1 + bx + {b^2}{x^2} + ... + {b^{n - 1}}{x^{n - 1}} + {b^n}{x^n}}+.... \right]$$

Coefficient of x^{n} =

$${a^n} + {a^{n - 1}}b + {a^{n - 2}}{b^2} + .... + {b^n}$$

= $${a^n}\left[ {1 + {b \over a} + {{{b^2}} \over {{a^2}}} + ..... + {{{b^n}} \over {{a^n}}}} \right]$$

= $${a^n}\left[ {{{{{\left( {{b \over a}} \right)}^{n + 1}} - 1} \over {{b \over a} - 1}}} \right]$$

= $${a^n}\left[ {{{{b^{n + 1}} - {a^{n + 1}}} \over {{a^{n + 1}}\left( {{{b - a} \over a}} \right)}}} \right]$$

= $${{{{b^{n + 1}} - {a^{n + 1}}} \over {b - a}}}$$

</details>

---

### Q239. (JEE MAIN 2006 · medium)

For natural numbers $$m$$ , $$n$$,  if $${\left( {1 - y} \right)^m}{\left( {1 + y} \right)^n}\,\, = 1 + {a_1}y + {a_2}{y^2} + ..........$$ and $${a_1} = {a_2} = 10,$$ then $$\left( {m,\,n} \right)$$ is

A. $$\left( {20,\,45} \right)$$
B. $$\left( {35,\,20} \right)$$
C. $$\left( {45,\,35} \right)$$
D. $$\left( {35,\,45} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$${\left( {1 - y} \right)^m}{\left( {1 + y} \right)^n}\,\,$$

= $$\left( {{}^m{C_0} - {}^m{C_1}y + {}^m{C_2}{y^2} + ....} \right)$$ - 

                $$\left( {{}^n{C_0} + {}^n{C_1}y + {}^n{C_2}{y^2} + ....} \right)$$

$${a_1}$$ = Coefficient of y = $${{}^n{C_1}}$$ - $${{}^m{C_1}}$$ = 10

$$ \Rightarrow $$ n - m = 10

$${a_2}$$ = Coefficient of y^{2}

= $${}^n{C_2} + {}^n{C_1} \times {}^m{C_1} + {}^m{C_2} = 10$$

$$ \Rightarrow {{n\left( {n - 1} \right)} \over 2} - nm + {{m\left( {m - 1} \right)} \over 2} = 10$$

$$ \Rightarrow n\left( {n - 1} \right) - 2nm + m\left( {m - 1} \right) = 20$$

$$ \Rightarrow$$ (m + 10)(m + 9) - 2(m + 10)m + m(m - 1) = 20

$$ \Rightarrow$$ 90 + 19m + m^{2} - 2m^{2} - 20m + m^{2} - m - 20 = 0

$$ \Rightarrow$$ 70 - 2m = 0

$$ \Rightarrow$$ m = 35

$$\therefore$$ n = 10 + 35 = 45

</details>

---

### Q240. (JEE MAIN 2005 · medium)

If the coefficients of r^{th}, (r+1)^{th}, and (r + 2)^{th} terms in the binomial expansion of $${{\rm{(1  +  y )}}^m}$$ are in A.P., then m and r satisfy the equation

A. $${m^2} - m(4r - 1) + 4\,{r^2} - 2 = 0$$
B. $${m^2} - m(4r + 1) + 4\,{r^2} + 2 = 0$$
C. $${m^2} - m(4r + 1) + 4\,{r^2} - 2 = 0$$
D. $${m^2} - m(4r - 1) + 4\,{r^2} + 2 = 0$$

**Answer:** C

<details><summary>Solution</summary>

Let r = 2

$$\therefore$$ 2nd, 3rd and 4th terms are in AP.

2nd term = T_{2} = $${}^m{C_1}.y$$

Coefficient of T_{2} = $${}^m{C_1}$$

3rd term = T_{3} = $${}^m{C_2}.{y^2}$$

Coefficient of T_{3} = $${}^m{C_2}$$

4th term = T_{4} = $${}^m{C_3}.{y^3}$$

Coefficient of T_{2} = $${}^m{C_3}$$

$$\therefore$$ 2.$${}^m{C_2}$$ = $${}^m{C_1}$$ + $${}^m{C_3}$$

$$ \Rightarrow $$ $$2.{{m\left( {m - 1} \right)} \over {1.2}}$$ = $${m \over 1}$$ + $${{m\left( {m - 1} \right)\left( {m - 2} \right)} \over {1.2.3}}$$

$$ \Rightarrow $$ 6m^{2} - 6m = 6m +m(m^{2} - 3m + 2)

$$ \Rightarrow $$ 6m^{2} - 6m = 6m + m^{3} - 3m^{2} + 2m

$$ \Rightarrow $$ 6m - 6 = 6 + m^{2} - 3m + 2

$$ \Rightarrow $$ m^{2} - 9m + 14 = 0

Now put r = 2 at each option and find answer.

In option C, $${m^2} - m(4r + 1) + 4\,{r^2} - 2 = 0$$ putting r = 2 we get

m^{2} - 9m + 14 = 0. So Option C is correct.

</details>

---

### Q241. (JEE MAIN 2005 · medium)

If $$x$$ is so small that $${x^3}$$ and higher powers of $$x$$ may be neglected, then $${{{{\left( {1 + x} \right)}^{{3 \over 2}}} - {{\left( {1 + {1 \over 2}x} \right)}^3}} \over {{{\left( {1 - x} \right)}^{{1 \over 2}}}}}$$ may be approximated as

A. $$1 - {3 \over 8}{x^2}$$
B. $$3x + {3 \over 8}{x^2}$$
C. $$ - {3 \over 8}{x^2}$$
D. $${x \over 2} - {3 \over 8}{x^2}$$

**Answer:** C

<details><summary>Solution</summary>

$${\left( {1 + x} \right)^{{3 \over 2}}}$$ = 1 + $${3 \over 2}x + {{{3 \over 2}.{1 \over 2}} \over {1.2}}{x^2} + ...$$

= 1 + $${3 \over 2}x + {3 \over 8}{x^2}$$ (As $$x$$ is so small, so $${x^3}$$ and higher powers of $$x$$ neglected)

$${{{{\left( {1 + x} \right)}^{{3 \over 2}}} - {{\left( {1 + {1 \over 2}x} \right)}^3}} \over {{{\left( {1 - x} \right)}^{{1 \over 2}}}}}$$

= $${{\left( {1 + {3 \over 2}x + {3 \over 8}{x^2}} \right) - \left( {1 + {}^3{C_0}.{x \over 2} + {}^3{C_1}.{{\left( {{x \over 2}} \right)}^2}} \right)} \over {{{\left( {1 - x} \right)}^2}}}$$

= $${{{3 \over 8}{x^2} - {3 \over 4}{x^2}} \over {{{\left( {1 - x} \right)}^2}}}$$

= $${{x^2}\left( {{3 \over 8} - {3 \over 4}} \right){{\left( {1 - x} \right)}^{ - 2}}}$$

= $${ - {3 \over 8}{x^2}\left( {1 - {1 \over 2}\left( { - x} \right) + ....} \right)}$$

= $$ - {3 \over 8}{x^2} - {3 \over {16}}{x^3}$$

[ As x^{3} is so small we can ignore $$-{3 \over {16}}{x^3}$$]

= $$ - {3 \over 8}{x^2}$$

</details>

---

### Q242. (JEE MAIN 2005 · medium)

The value of $$\,{}^{50}{C_4} + \sum\limits_{r = 1}^6 {^{56 - r}} {C_3}$$ is

A. $${}^{55}{C_4}$$
B. $${}^{55}{C_3}$$
C. $${}^{56}{C_3}$$
D. $${}^{56}{C_4}$$

**Answer:** D

<details><summary>Solution</summary>

Given, $${}^{50}{C_4} + \sum\limits_{n = 1}^6 {{}^{56 - r}{C_3}} $$

$$ \Rightarrow $$ $${}^{50}{C_4}$$ + $${}^{55}{C_3}$$ + $${}^{54}{C_3}$$ + $${}^{53}{C_3}$$ + $${}^{52}{C_3}$$ + $${}^{51}{C_3}$$ + $${}^{50}{C_3}$$

Arrange those this way

$$ \Rightarrow $$ $${}^{50}{C_4}$$ + $${}^{50}{C_3}$$ + $${}^{51}{C_3}$$ + $${}^{52}{C_3}$$ + $${}^{53}{C_3}$$ + $${}^{54}{C_3}$$ + $${}^{55}{C_3}$$

We know this formula [ $${{}^n{C_r}}$$ + $${{}^n{C_{r - 1}}}$$ = $${{}^{n + 1}{C_r}}$$ ] which is used to solve this problem. 

$$ \Rightarrow $$ $${}^{51}{C_4}$$ + $${}^{51}{C_3}$$ + $${}^{52}{C_3}$$ + $${}^{53}{C_3}$$ + $${}^{54}{C_3}$$ + $${}^{55}{C_3}$$

$$ \Rightarrow $$ $${}^{52}{C_4}$$ + $${}^{52}{C_3}$$ + $${}^{53}{C_3}$$ + $${}^{54}{C_3}$$ + $${}^{55}{C_3}$$

$$ \Rightarrow $$$${}^{53}{C_4}$$ + $${}^{53}{C_3}$$ + $${}^{54}{C_3}$$ + $${}^{55}{C_3}$$

$$ \Rightarrow$$$$ {}^{54}{C_4}$$ + $${}^{54}{C_3}$$ + $${}^{55}{C_3}$$

$$ \Rightarrow $$$${}^{55}{C_4}$$ + $${}^{55}{C_3}$$

$$ \Rightarrow$$$$ {}^{56}{C_4}$$

</details>

---

### Q243. (JEE MAIN 2005 · medium)

If the coefficient of $${x^7}$$ in $${\left[ {a{x^2} + \left( {{1 \over {bx}}} \right)} \right]^{11}}$$   equals the coefficient of $${x^{ - 7}}$$ in $${\left[ {ax - \left( {{1 \over {b{x^2}}}} \right)} \right]^{11}}$$, then $$a$$ and $$b$$ satisfy the relation

A. $$a - b = 1$$
B. $$a + b = 1$$
C. $${a \over b} = 1$$
D. $$ab = 1$$

**Answer:** D

<details><summary>Solution</summary>

General term of $${\left[ {a{x^2} + \left( {{1 \over {bx}}} \right)} \right]^{11}}$$ is T_{r+1}.

T_{r+1} = $${}^{11}{C_r}{\left( {a{x^2}} \right)^{11 - r}}{\left( {{1 \over {bx}}} \right)^r}$$

= $${}^{11}{C_r}{\left( a \right)^{11 - r}}{\left( b \right)^{ - r}}{\left( x \right)^{22 - 3r}}$$

For the coefficient of x^{7},

$$ \Rightarrow $$ 22 - 3r = 7

$$ \Rightarrow $$ r = 5

So coefficient of x^{7} = $${}^{11}{C_5}{\left( a \right)^6}{\left( b \right)^{ - 5}}$$ ......(1)

Now General term of $${\left[ {ax - \left( {{1 \over {b{x^2}}}} \right)} \right]^{11}}$$ is T_{r+1}.

T_{r+1} = $${}^{11}{C_r}{\left( {a{x}} \right)^{11 - r}}{\left( { - {1 \over {bx}}} \right)^r}$$

= $${}^{11}{C_r}{\left( a \right)^{11 - r}}{\left( { - 1} \right)^r}{\left( b \right)^{ - r}}{\left( x \right)^{11 - r}}{\left( x \right)^{ - 2r}}$$

For the coefficient of x^{-7},

11 - 3r = -7

$$ \Rightarrow $$ r = 6

$$\therefore$$ Coefficient of x^{-7} = $${}^{11}{C_6}{\left( a \right)^5}{\left( { - 1} \right)^6}{\left( b \right)^{ - 6}}$$

According to question,

Coefficient of x^{7} = Coefficient of x^{-7}

$$ \Rightarrow $$ $${}^{11}{C_5}{\left( a \right)^6}{\left( b \right)^{ - 5}}$$ = $${}^{11}{C_6}{\left( a \right)^5}{\left( { - 1} \right)^6}{\left( b \right)^{ - 6}}$$

$$ \Rightarrow $$ $$ab = 1$$

</details>

---

### Q244. (JEE MAIN 2004 · easy)

The coefficient of the middle term in the binomial expansion in powers of $$x$$ of $${\left( {1 + \alpha x} \right)^4}$$ and $${\left( {1 - \alpha x} \right)^6}$$  is the same if $$\alpha $$ equals

A. $${3 \over 5}$$
B. $${10 \over 3}$$
C. $${{ - 3} \over {10}}$$
D. $${{ - 5} \over {3}}$$

**Answer:** C

<details><summary>Solution</summary>

For $${\left( {1 + \alpha x} \right)^4}$$ the middle term $${T_{{4 \over 2} + 1}}$$ = $${}^4{C_2}.{\alpha ^2}{x^2}$$

$$\therefore$$ Coefficient of middle term = $${}^4{C_2}.{\alpha ^2}$$

For $${\left( {1 - \alpha x} \right)^6}$$ the middle term $${T_{{6 \over 2} + 1}}$$ = $${}^6{C_3}.-{\alpha ^3}{x^3}$$

$$\therefore$$ Coefficient of middle term = $${}^6{C_3}.{-\alpha ^3}$$

$$\therefore$$ According to question,

$${}^4{C_2}.{\alpha ^2}$$ = $${}^6{C_3}.{-\alpha ^3}$$

$$ \Rightarrow 6 = 20 \times  - \alpha $$

$$ \Rightarrow \alpha  =  - {3 \over {10}}$$

</details>

---

### Q245. (JEE MAIN 2004 · easy)

The coefficient of $${x^n}$$ in expansion of $$\left( {1 + x} \right){\left( {1 - x} \right)^n}$$ is

A. $${\left( { - 1} \right)^{n - 1}}n$$
B. $${\left( { - 1} \right)^n}\left( {1 - n} \right)$$
C. $${\left( { - 1} \right)^{n - 1}}{\left( {n - 1} \right)^2}$$
D. $$\left( {n - 1} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Given $$\left( {1 + x} \right){\left( {1 - x} \right)^n}$$

= $${\left( {1 - x} \right)^n}$$ + $$x{\left( {1 - x} \right)^n}$$

General term of $${\left( {1 - x} \right)^n}$$ = $${}^n{C_r}.{\left( { - 1} \right)^r}.{x^r}$$

$$\therefore$$ Term containing $${x^n}$$ in $${\left( {1 - x} \right)^n}$$ = $${}^n{C_n}.{\left( { - 1} \right)^n}.{x^n}$$

So coefficient of $${x^n}$$ in $${\left( {1 - x} \right)^n}$$ = $${}^n{C_n}.{\left( { - 1} \right)^n}$$

General term of $$x{\left( {1 - x} \right)^n}$$ = $${}^n{C_r}.{\left( { - 1} \right)^r}.{x^{r + 1}}$$

$$\therefore$$ Term containing $${x^n}$$ in $$x{\left( {1 - x} \right)^n}$$ = $${}^n{C_{n - 1}}.{\left( { - 1} \right)^{n - 1}}.{x^n}$$

So coefficient of $${x^n}$$ in $$x{\left( {1 - x} \right)^n}$$ = $${}^n{C_{n - 1}}.{\left( { - 1} \right)^{n - 1}}$$

$$\therefore$$ coefficient of $${x^n}$$ in $${\left( {1 - x} \right)^n}$$ + $$x{\left( {1 - x} \right)^n}$$

= $${}^n{C_n}.{\left( { - 1} \right)^n}$$ + $${}^n{C_{n - 1}}.{\left( { - 1} \right)^{n - 1}}$$

= $${\left( { - 1} \right)^{n - 1}}\left[ {{}^n{C_{n - 1}} - {}^n{C_n}} \right]$$

= $${\left( { - 1} \right)^{n - 1}}\left[ {n - 1} \right]$$

= $${\left( { - 1} \right)^n}\left[ {1 - n} \right]$$

</details>

---

### Q246. (JEE MAIN 2004 · medium)

If $${S_n} = \sum\limits_{r = 0}^n {{1 \over {{}^n{C_r}}}} \,\,and\,\,{t_n} = \sum\limits_{r = 0}^n {{r \over {{}^n{C_r}}},\,} $$then $${{{t_{ n}}} \over {{S_n}}}$$ is equal to

A. $${{2n - 1} \over 2}$$
B. $${1 \over 2}n - 1$$
C. n - 1
D. $${1 \over 2}n$$

**Answer:** D

<details><summary>Solution</summary>

$${S_n} = \sum\limits_{r = 0}^n {{1 \over {{}^n{C_r}}}}$$

=$${1 \over {{}^n{C_0}}} + {1 \over {{}^n{C_1}}} + .... + {1 \over {{}^n{C_n}}}$$

$${t_n} = \sum\limits_{r = 0}^n {{r \over {{}^n{C_r}}}}$$

= $${0 \over {{}^n{C_0}}} + {1 \over {{}^n{C_1}}} + {2 \over {{}^n{C_2}}}.... + {n \over {{}^n{C_n}}}$$.........(1)

We can write $${t_n}$$ by rearranging like this,

$${t_n}$$ = $${n \over {{}^n{C_n}}} + {{n - 1} \over {{}^n{C_{n - 1}}}} + ... + {1 \over {{}^n{C_1}}} + {0 \over {{}^n{C_0}}}$$

= $${n \over {{}^n{C_0}}} + {{n - 1} \over {{}^n{C_1}}} + ... + {1 \over {{}^n{C_{n - 1}}}} + {0 \over {{}^n{C_n}}}$$.........(2)

[as $${{}^n{C_0}}$$ = $${{}^n{C_n}}$$, $${{}^n{C_1}}$$ = $${{}^n{C_{n - 1}}}$$......]

By adding  (1) and (2) we get,

$$2{t_n}$$ = $${n \over {{}^n{C_0}}} + {n \over {{}^n{C_1}}} + ... + {n \over {{}^n{C_{n - 1}}}} + {n \over {{}^n{C_n}}}$$

= $$n\left[ {{1 \over {{}^n{C_0}}} + {1 \over {{}^n{C_1}}} + ... + {1 \over {{}^n{C_{n - 1}}}} + {1 \over {{}^n{C_n}}}} \right]$$

= n$${S_n}$$

$$\therefore$$ $${{{t_n}} \over {{S_n}}} = {n \over 2}$$

</details>

---

### Q247. (JEE MAIN 2003 · medium)

If $$x$$ is positive, the first negative term in the expansion of $${\left( {1 + x} \right)^{27/5}}$$ is

A. 6th term
B. 7th term
C. 5th term
D. 8th term.

**Answer:** D

<details><summary>Solution</summary>

General term of $${\left( {1 + x} \right)^{n}}$$ is ($${T_{r + 1}}$$) = $${{n\left( {n - 1} \right).....\left( {n - r + 1} \right)} \over {1.2.3....r}}{x^r}$$

$$\therefore$$ General term of $${\left( {1 + x} \right)^{27/5}}$$ = $${{{{27} \over 5}\left( {{{27} \over 5} - 1} \right).....\left( {{{27} \over 5} - r + 1} \right)} \over {1.2.3....r}}{x^r}$$

For first negative term, $${\left( {{{27} \over 5} - r + 1} \right)}$$ < 0

$$ \Rightarrow r > {{27} \over 5} + 1$$

$$ \Rightarrow r > {{32} \over 5}$$ 

$$ \Rightarrow r > 6.4$$

$$\therefore$$ r = 7

$${T_{7 + 1}} = {T_8}$$ means 8^{th} term is the first negative term.

</details>

---

### Q248. (JEE MAIN 2003 · medium)

The number of integral terms in the expansion of $${\left( {\sqrt 3  + \root 8 \of 5 } \right)^{256}}$$ is

A. 35
B. 32
C. 33
D. 34

**Answer:** C

<details><summary>Solution</summary>

General term = $${}^{256}{C_r}.{\left( {\sqrt 3 } \right)^{256 - r}}.{\left( {\root 8 \of 5 } \right)^r}$$

= $${}^{256}{C_r}.{\left( 3 \right)^{{{256 - r} \over 2}}}.{\left( 5 \right)^{{r \over 8}}}$$

When $${{{256 - r} \over 2}}$$ is integer then $${\left( 3 \right)^{{{256 - r} \over 2}}}$$ is integer.

And when $${{r \over 8}}$$ is integer then $${\left( 5 \right)^{{r \over 8}}}$$ is integer.

Entire general term will be integer when $${{{256 - r} \over 2}}$$ and $${{r \over 8}}$$ both are integer.

$${{{256 - r} \over 2}}$$ is integer when r = 0, 2, 4, 6, ......, 256

$${{r \over 8}}$$ is integer when r = 0, 8, 16 ,......., 256

Now both $${{{256 - r} \over 2}}$$ and $${{r \over 8}}$$ will be integer when r = 0, 8, 16, ...., 256 (This is an AP)

$$\therefore$$ 256 = 0 + (n - 1)8 using formula of AP, t_{n} = a + (n - 1)d

$$\therefore$$ n = $${{256} \over 8} + 1$$ = 32 + 1 = 33

</details>

---

### Q249. (JEE MAIN 2002 · medium)

$$r$$ and $$n$$ are positive integers $$\,r > 1,\,n > 2$$ and coefficient of $$\,{\left( {r + 2} \right)^{th}}$$ term and $$3{r^{th}}$$ term in the expansion of $${\left( {1 + x} \right)^{2n}}$$ are equal, then $$n$$ equals

A. $$3r$$
B. $$3r + 1$$
C. $$2r$$
D. $$2r + 1$$

**Answer:** C

<details><summary>Solution</summary>

$$\,{\left( {r + 2} \right)^{th}}$$ term = $${}^{2n}{C_{r+1}}{\left( x \right)^r}$$

And coefficient of $$\,{\left( {r + 2} \right)^{th}}$$ = $${}^{2n}{C_{r+1}}$$

$$3{r^{th}}$$ term = $${}^{2n}{C_{3r - 1}}{\left( x \right)^{3r - 1}}$$

And coefficient of $$3{r^{th}}$$ term = $${}^{2n}{C_{3r - 1}}$$

According to the question,

$${}^{2n}{C_{r+1}}$$ = $${}^{2n}{C_{3r - 1}}$$

$$ \Rightarrow \left( {r + 1} \right) + \left( {3r - 1} \right) = 2n$$

[As if $${}^n{C_p} = {}^n{C_q}$$ then p + q = n]

$$ \Rightarrow 4r = 2n$$

$$ \Rightarrow n = 2r$$

</details>

---

### Q250. (JEE MAIN 2002 · easy)

The coefficients of $${x^p}$$ and $${x^q}$$ in the expansion of $${\left( {1 + x} \right)^{p + q}}$$ are

A. equal
B. equal with opposite signs
C. reciprocals of each other
D. none of these

**Answer:** A

<details><summary>Solution</summary>

Here in this expansion $${\left( {1 + x} \right)^{p + q}}$$

The general term = $${T_{r + 1}} = {}^{p + q}{C_r}.{\left( x \right)^r}$$

$$\therefore$$ $${x^p}$$ will be present in the term = $${}^{p + q}{C_p}.{\left( x \right)^p}$$

So coefficient of $${x^p}$$ = $${}^{p + q}{C_p}$$

And $${x^q}$$ will be present in the term = $${}^{p + q}{C_q}.{\left( x \right)^q}$$

$$\therefore$$ coefficient of $${x^q}$$ = $${}^{p + q}{C_q}$$

We know $${}^n{C_r}$$ = $${}^n{C_{n - r}}$$

$$\therefore$$ $${}^{p + q}{C_q}$$ = $${}^{p + q}{C_{\left( {p + q} \right) - q}}$$ = $${}^{p + q}{C_p}$$

So coefficients of $${x^p}$$ and $${x^q}$$ are equal.

</details>

---

### Q251. (JEE MAIN 2002 · medium)

If the sum of the coefficients in the expansion of $$\,{\left( {a + b} \right)^n}$$ is 4096, then the greatest coefficient in the expansion is

A. 1594
B. 792
C. 924
D. 2924

**Answer:** C

<details><summary>Solution</summary>

We know, $$\,{\left( {a + b} \right)^n}$$ = $${}^n{C_0}.{a^n} + {}^n{C_1}.{a^{n - 1}}.b + ... + {}^n{C_n}.{b^n}$$

Remember to find sum of coefficient of binomial expansion we ave to put 1 in place of all the variable.

So put $$a$$ = b = 1

$$\therefore$$ 2^{n} = $${}^n{C_0} + {}^n{C_1} + {}^n{C_2}... + {}^n{C_n}$$

According to question, 2^{n} = 4096 = 2^{12}

$$ \Rightarrow n = 12$$

So $$\,{\left( {a + b} \right)^n}$$ = $$\,{\left( {a + b} \right)^{12}}$$

Here n = 12 is even so formula for greatest term is

$${T_{{n \over 2} + 1}} = {}^n{C_{{n \over 2}}}.{a^{{n \over 2}}}.{b^{{n \over 2}}}$$

For n = 12,  greatest term $${T_{6 + 1}} = {}^{12}{C_6}.{a^6}.{b^6}$$

$$\therefore$$ Coefficient of the greatest term = $${}^{12}{C_6}$$ = $${{12!} \over {6!6!}}$$ = 924

</details>

---

### Q252. (JEE MAIN 2002 · medium)

The positive integer just greater than $${\left( {1 + 0.0001} \right)^{10000}}$$ is

A. 4
B. 5
C. 2
D. 3

**Answer:** D

<details><summary>Solution</summary>

$${\left( {1 + 0.0001} \right)^{10000}}$$  = $${\left( {1 + {1 \over {{{10}^4}}}} \right)^{10000}}$$

= 1 + 10000$${ \times {1 \over {{{10}^4}}}}$$ + $${{10000\left( {9999} \right)} \over {2!}} \times {\left( {{1 \over {{{10}^4}}}} \right)^2}$$+......$$\infty $$

< 1 + 1 + $${1 \over {2!}}$$ + $${1 \over {3!}}$$ + ...... $$\infty $$ = e = 2.71828 < 3

</details>

---

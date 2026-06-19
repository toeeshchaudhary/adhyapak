# Sets, Relations & Functions — Previous-Year Questions

_327 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

Consider the relation $R$ on the set $\{-2,-1,0,1,2\}$ defined by $(a, b) \in R$ if and only if $1+a b>0$. Then, among the statements :

I. The number of elements in R is 17

II. R is an equivalence relation

A. Only I is true
B. Only II is true
C. Both I and II are true
D. Neither I nor II is true

**Answer:** A

<details><summary>Solution</summary>

We first observe the relation $\boldsymbol{R}$ defined on 

$\boldsymbol{S} \times \boldsymbol{S} (\boldsymbol{a}, \boldsymbol{b})$ is an ordered pair $\in \boldsymbol{R}$ iff $(1+\boldsymbol{a} \boldsymbol{b})>0=\boldsymbol{a} \boldsymbol{b}>-1 \ldots \ldots(\boldsymbol{i})$ 

Refer the chart below :

  

    a

    b

    ab

    ∈ R

  

  

    −2

    −2

    4

    Yes

  

  

    −1

    −1

    2

    Yes

  

  

    0

    0

    0

    Yes

  

  

    1

    1

    2

    Yes

  

  

    2

    2

    4

    Yes

  

  

    −2

    −1

    2

    Yes

  

  

    .....

    .....

    .....

    Yes

  

  

    .....

    .....

    .....

    Yes

  

We also observe the mathematical relationship from $(\boldsymbol{i})$ : 

$a b>-1 \Rightarrow b a>-1 \equiv(a, b) \in R \Rightarrow(b, a) \in R \ldots \ldots(i i) \leftarrow$ symmetric 

We take 2 ordered pair entries from $\boldsymbol{R}$ :

$$ \begin{array}{|r|l|l|l|l|l|l|l|} \hline \text { Ordered pair }(\boldsymbol{a}, \boldsymbol{b}) & (2,0) & \boldsymbol{a} \boldsymbol{b}>-1 & (0,-2) & \boldsymbol{a} \boldsymbol{b}>-1 & (2,-2) & \boldsymbol{a} \boldsymbol{b} \ngtr-1 & \text { Transitive } \\ \hline \boldsymbol{a} \boldsymbol{b} & 0 & 0>-1 & 0 & 0>-1 & -4 & -4$$\therefore $$ $$ \begin{array}{|l|l|l|l|} \hline \text { Relation } & \text { Reflexive } & \text { Symmetric } & \text { Transitive } \\ \hline \boldsymbol{R} & \text { Yes } & \text { Yes } & \text { No } \\ \hline \end{array} $$

Now let us focus on the cardinality of 

$\boldsymbol{R} \in \boldsymbol{S} \times \boldsymbol{S} ;(\boldsymbol{a} \boldsymbol{b}>-1)$

  

    S

    R

    a

    b

    No of entries

    Cumulative Total

  

  

    { −2, −1, 0, 1, 2 }

    ab > −1

    −2

    ∈ { −2, −1, 0 }

    3

    3

  

  

    { −2, −1, 0, 1, 2 }

    ab > −1

    −1

    ∈ { −2, −1, 0 }

    3

    6

  

  

    { −2, −1, 0, 1, 2 }

    ab > −1

    0

    ∈ S

    5

    11

  

  

    { −2, −1, 0, 1, 2 }

    ab > −1

    1

    ∈ { 0, 1, 2 }

    3

    14

  

  

    { −2, −1, 0, 1, 2 }

    ab > −1

    2

    ∈ { 0, 1, 2 }

    3

    17

  

$$ \begin{array}{|l|l|l|l|} \hline \mathrm{I} & \text { The number of elements in } \mathrm{R} \text { is } 17 & \text { Valid } & \text { Option } \\ \hline \mathrm{II} & \mathrm{R} \text { is an equivalence relation } & \text { Invalid } & \mathrm{A} \\ \hline \end{array} $$

</details>

---

### Q2. (JEE MAIN 2026 · medium)

Let $R$ be a relation defined on the set $\{1,2,3,4\} \times\{1,2,3,4\}$ by

$$ \mathrm{R}=\{((a, b),(c, d)): 2 a+3 b=3 c+4 d\} . $$

Then the number of elements in R is

A. 6
B. 15
C. 12
D. 18

**Answer:** C

<details><summary>Solution</summary>

let $A=\{1,2,3,4\}$

$R$ is defined on $A \times A$ such that

$$ \begin{aligned} & R=\{((a, b),(c, d)): 2 a+3 b=3 c+4 d\} \\ & \text { since } a, b, c, d \in A \end{aligned} $$

$$ \text { Let possible values of } 2 a+3 b=L 1 \text { and possible values of } 3 c+4 d=L 2 $$

$$ \begin{array}{c|c|c|c} a & b & 2 a+3 b & 3 c+4 d \\ \hline 1 & 1 & 5 & 7 \\ 1 & 2 & 8 & 11 \\ 1 & 3 & 11 & 15 \\ 1 & 4 & 14 & 19 \\ 2 & 1 & 7 & 10 \\ 2 & 2 & 10 & 14 \\ 2 & 3 & 13 & 18 \\ 2 & 4 & 16 & 22 \\ 3 & 1 & 9 & 13 \\ 3 & 2 & 12 & 17 \\ 3 & 3 & 15 & 21 \\ 3 & 4 & 18 & 25 \\ 4 & 1 & 11 & 16 \\ 4 & 2 & 14 & 20 \\ 4 & 3 & 17 & 24 \\ 4 & 4 & 20 & 28 \end{array} $$

$$ \begin{aligned} &\text { Common values of } 2 a+3 b=3 c+4 d\\ &7,10,11,13,14,15,16,17,18,20 \end{aligned} $$

value $7,10,13,15,16,17,18,20$

occurs 1 time in L1 and 1 time in L2

e.g value 7 occurs 1 time in L1 $\&$ 1 time in L2 total $=1 \times 1=1$

so, total number of these types of elements

in $\mathrm{R}=8$--- (1)

value 11 and 14 occurs 2 times in L1

and 1 time in L2

e.g value 11 occurs 2 time in L1 $\&$ 1 time in L2 total

elements in $R$ is $2 \times 1=2$

so total number these type of elements $=2+2=4$--- (2)

total number of elements in R = 8+4 = 12

</details>

---

### Q3. (JEE MAIN 2026 · medium)

Consider two sets $\mathrm{A}=\{x \in \mathrm{Z}:|(|x-3|-3)| \leq 1\}$ and 

$\mathrm{B}=\left\{x \in \mathbb{R}-\{1,2\}: \frac{(x-2)(x-4)}{x-1} \log _e(|x-2|)=0\right\}$. Then the number of 

onto functions $f: \mathrm{A} \rightarrow \mathrm{B}$ is equal to :

A. 32
B. 81
C. 79
D. 62

**Answer:** D

<details><summary>Solution</summary>

$\begin{aligned} & \text { Set } A=\{x \in \mathbb{Z}:|(|x-3|-3)| \leq 1\} \\\\ & |(|x-3|-3)| \leq 1 \quad\{|x| \leq a \Rightarrow x \in[-a, a]\}\end{aligned}$

$$\Rightarrow $$ $(|x-3|-3) \in[-1,1]$

$$\Rightarrow $$ $ |x-3| \in[2,4] $

$  \text { Using }|x| \in[\alpha, \beta] \Rightarrow x \in[-\beta,-\alpha] \cup[\alpha, \beta] $

$  x-3 \in[-4,-2] \cup[2,4]$

$$\Rightarrow $$ $$ x \in[-1,1] \cup[5,7] $$

Since $x \in \mathbb{Z}$ (integers), $x=-1,0,1,5,6,7$

So set $A=\{-1,0,1,5,6,7\}$

Set $B=\left\{x \in \mathbb{R}-\{1,2\}, \frac{(x-2)(x-4)}{(x-1)} \log _e(|x-2|)=0\right\}$

$\frac{(x-2)(x-4)}{(x-1)} \log _e(|x-2|)=0$

$$\Rightarrow $$ $x-2=0 \Rightarrow x=2$ but $x \neq 2$

$$\Rightarrow $$ $x-4=0 \Rightarrow x=4$

$$\Rightarrow $$ $\log _e|x-2|=0 \Rightarrow|x-2|=1$

$$ \begin{aligned} & x-2= \pm 1 \Rightarrow x=3,1 \text { but } x \neq 1 \\ & \text { So set } B=\{3,4\} \\ & \text { Let } n(A) \& n(B) \text { be number of elements in set } A \text { and } B \\ & \text { respectively } \\ & n(A)=6, n(B)=2 \end{aligned} $$

Number of onto function $f: A \rightarrow B$ is

= Total function - Into function

Total function $=(n(B))^{n(A)}=2^6$

number of Into function can be find using inclusion-exclusion principle

Number of into function $={ }^2 C_1(1)^6$

${ }^2 C_1(1)^6=$ only one image or range left from set $B$.

Number of onto function $=2^6-{ }^2 C_1(1)^6$

$=64-2=62$

</details>

---

### Q4. (JEE MAIN 2026 · medium)

Let $\mathrm{A}=\{0,1,2, \ldots, 9\}$. Let R be a relation on A defined by $(x, y) \in \mathrm{R}$ if and only if $|x-y|$ is a multiple of 3.

Given below are two statements :

**Statement I :** $n(\mathrm{R})=36$.

**Statement II :** R is an equivalence relation.

In the light of the above statements, choose the **correct** answer from the options given below :

A. Statement I is correct but Statement II is incorrect
B. Both Statement I and Statement II are correct
C. Both Statement I and Statement II are incorrect
D. Statement I is incorrect but Statement II is correct

**Answer:** D

<details><summary>Solution</summary>

$$ A=\{0,1,2, \ldots 9\} $$

A relation $R$ on $A$

$R=|x-y|$ is multiple of 3

$0,3,6,9$ are $3 n$ type numbers

$1,4,7$ are $3 n+1$ type numbers

$2,5,8$ are $3 n+2$ type numbers

**Case 1 :** Relation $R$ is valid if $x \& y$ both are $3 n$ type.

$$ =4 \times 4=16 \text { pairs } $$

**Case 2 :** Relation $R$ is valid if $x$ is $3 n+1$ type $\& y$ is $3 n+2$ type. $=3 \times 3=9$ pairs

**Case 3 :** similarly relation $R$ is valid if $x$ is $3 n+2$ type $\& y$ is $3 n+1$ type. $=3 \times 3=9$ pair

$$ n(R)=16+9+9=34 \neq 36 $$

statement I is false.

A relation is an equivalence relation if it is reflexive, symmetric, and transitive.

Reflexive: For any $x \in A,|x-x|=0$. Since 0 is a multiple of $3,(x, x) \in R$.

Symmetric: If $(x, y) \in R$, then $|x-y|=3 k$. Since $|y-x|=|x-y|$, then $|y-x|= 3 k$, so $(y, x) \in R$.

Transitive: If $|x-y|$ and $|y-z|$ are multiples of 3 , then $x-y=3 k$ and $y-z=3 m$.

Adding these gives $x-z=3(k+m)$, so $|x-z|$ is a multiple of 3.

Statement II is correct.

</details>

---

### Q5. (JEE MAIN 2026 · medium)

Let $\mathrm{A}=\{-2,-1,0,1,2,3,4\}$. Let R be a relation on A defined by $x \mathrm{R} y$ if and only if $2 x+y \leqslant 2$. Let $l$ be the number of elements in R . Let m and n be the minimum number of elements required to be added in R to make it reflexive and symmetric relations respectively. Then $\mathrm{l}+\mathrm{m}+\mathrm{n}$ is equal to :

A. 34
B. 32
C. 33
D. 35

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{array}{|c|c|c|c|c|c|c|c|} \hline \frac{x}{y} & (-2) & (-1) & 0 & 1 & 2 & 3 & 4 \\ \hline-2 & P & P & P & P & P & A & A \\ \hline-1 & P & P & P & P & A & A & A \\ \hline 0 & P & P & P & P & A & & \\ \hline 1 & P & P & P & A & & & \\ \hline 2 & P & P & P & & A & & \\ \hline 3 & P & P & & & & A & \\ \hline 4 & P & P & & & & & A \\ \hline \end{array} $$

Here $P$ implies, $A$ implies absent

$\Rightarrow \quad 10$ elements to be added as $A=10, P=23$

$\Rightarrow A+P=33$

</details>

---

### Q6. (JEE MAIN 2026 · easy)

The number of elements in the relation $\mathrm{R}=\left\{(x, y): 4 x^2+y^2<52, x, y \in \mathbf{Z}\right\}$ is

A. 86
B. 67
C. 89
D. 77

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} &\underset{ \,\,\,\,\,\downarrow}{4} x^2+y_{\downarrow}^2<52, x, y \in Z \\ & 0 \quad 0, \pm 1, \pm 2, \pm 3, \pm 4, \pm 5, \pm 6, \pm 7 \rightarrow 1 \times 15=15 \\ & \pm 1 \quad 0, \pm 1, \pm 2, \pm 3 \ldots \ldots \ldots . \pm 6 \rightarrow 2 \times 13=26 \\ & +2 \quad 0, \pm 1 \pm 2 \pm 3 \ldots \ldots \ldots . \pm 5 \rightarrow 2 \times 11=22 \\ & \pm 3 \quad 0, \pm 1, \pm 2, \pm 3 \rightarrow 2 \times 7=14 \end{aligned}\\ &\text { Number of elements }=77 \end{aligned} $$

</details>

---

### Q7. (JEE MAIN 2026 · medium)

Let the relation R on the set $\mathrm{M}=\{1,2,3, \ldots, 16\}$ be given by $\mathrm{R}=\{(x, y): 4 y=5 x-3, x, y \in \mathrm{M}\}$.

Then the minimum number of elements required to be added in R , in order to make the relation symmetric, is equal to

A. 4
B. 3
C. 1
D. 2

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} & M=\{1,2,3 \ldots .16\} \\ & R=\{(x, y) / 4 y=5 x-3, x, y \in N\} \\ & 4 y=5 x-3 \\ & y=\frac{5 x-3}{4} \end{aligned}\\ &\text { No of order pairs }=4 \end{aligned} $$

</details>

---

### Q8. (JEE MAIN 2026 · medium)

Let $A = \{x : |x^2 - 10| \leq 6\}$ and $B = \{x : |x - 2| > 1\}$. Then

A. $A \cup B = (-\infty, 1] \cup (2, \infty)$
B. $B - A = (-\infty, -4) \cup (-2, 1) \cup (4, \infty)$
C. $A - B = [2, 3)$
D. $A \cap B = [-4, -2] \cup [3, 4]$

**Answer:** B

<details><summary>Solution</summary>

For set $A$, we have the inequality:

$$|x^2 - 10| \leq 6$$

This means that the expression inside the modulus lies between $-6$ and $6$:

$$-6 \leq x^2 - 10 \leq 6$$

By adding $10$ to all parts of the inequality, we get:

$$4 \leq x^2 \leq 16$$

Taking the square root gives us the range for $|x|$:

$$2 \leq |x| \leq 4$$

This tells us that the value of $x$ can be positive or negative, giving us the intervals:

$$A = [-4, -2] \cup [2, 4]$$

Now, let's find the elements of set $B$ from its inequality:

$$|x - 2| > 1$$

This breaks down into two conditions:

$$x - 2  1$$

Solving these, we get:

$$x  3$$

Writing this in interval notation, we have:

$$B = (-\infty, 1) \cup (3, \infty)$$

Now we check the options by performing the set operations. Let's find $B - A$, which represents the elements present in $B$ but not in $A$. 

We take the set $B$ and remove any overlapping parts from $A$. 

Looking at the first part of $B$, which is $(-\infty, 1)$, we need to remove the interval $[-4, -2]$ that belongs to $A$. Since the endpoints $-4$ and $-2$ are in $A$, they will be removed, leaving open brackets. This breaks the remaining interval into:

$$(-\infty, -4) \cup (-2, 1)$$

Next, looking at the second part of $B$, which is $(3, \infty)$, we need to remove the elements from $A$ that overlap here. The set $A$ contains $[2, 4]$. Removing this portion from $(3, \infty)$ cuts off everything up to $4$. Since $4$ is in $A$, it is removed, so we use an open bracket starting from $4$:

$$(4, \infty)$$

Combining these remaining parts together, we get:

$$B - A = (-\infty, -4) \cup (-2, 1) \cup (4, \infty)$$

This exactly matches Option B. 

Option B is the correct choice.

</details>

---

### Q9. (JEE MAIN 2026 · medium)

Let $A = \{2, 3, 5, 7, 9\}$. Let $R$ be the relation on $A$ defined by $xRy$ if and only if $2x \leq 3y$. Let $l$ be the number of elements in $R$, and $m$ be the minimum number of elements required to be added in $R$ to make it a symmetric relation. Then $l + m$ is equal to:

A. 21
B. 25
C. 23
D. 27

**Answer:** B

<details><summary>Solution</summary>

For $x=2$

$$ \begin{aligned} & 4 \leq 3 y \quad y \in\{2,3,5,7,9\} \\ & (2,2)(2,3)(2,5)(2,7)(2,5) \end{aligned} $$

For $x=3$

$$ \begin{aligned} & 6 \leq 3 y y \in\{2,3,5,7,9\} \\ & (3,2)(3,3)(3,5)(3,7)(3,5) \end{aligned} $$

For $x=5$

$$ 10 \leq 3 y y \in\{5,7,9\} $$

$$ \begin{aligned} & (5,5)(5,7)(5,5) \\ & \text { For } x=7 \\ & 14 \leq 3 y y \in\{5,7,9\} \\ & (7,5)(7,7)(7,9) \\ & \text { For } x=9 \\ & 18 \leq 3 y y \in\{7,9\} \\ & (9,7)(9,9) \\ & R=5+5+3+3+2=18 \\ & (2,3) \in R \text { but }(3,2) \in R(\operatorname{symmetric}) \\ & (2,5) \in R \text { but }(5,2) \notin R \operatorname{Add}(5,2) \\ & (2,7) \in R \text { but }(7,2) \notin R \operatorname{Add}(7,2) \\ & (2,9) \in R \text { but }(9,2) \notin R \operatorname{Add}(9,2) \\ & (3,5) \in R \text { but }(5,3) \notin R \operatorname{Add}(5,3) \\ & (3,7) \in R \text { but }(7,3) \notin R \operatorname{Add}(7,3) \\ & (3,9) \in R \text { but }(9,3) \notin R \operatorname{Add}(9,3) \\ & (5,7) \in R \text { but }(7,5) \in R \\ & (5,9) \in R \text { but }(9,5) \notin R \operatorname{Add}(9,5) \\ & (7,9) \in R \text { but }(9,7) \in R \\ & 18+7=25 \end{aligned} $$

</details>

---

### Q10. (JEE MAIN 2026 · medium)

The number of relations, defined on the set $\{\mathrm{a}, \mathrm{b}, \mathrm{c}, \mathrm{d}\}$, which are both reflexive and symmetric, is equal to:

A. 16
B. 64
C. 256
D. 1024

**Answer:** B

<details><summary>Solution</summary>

Number of such relations:

From $A \rightarrow A$ such that

$$ \begin{aligned} & n(A)=N \text { is } \\ & \Rightarrow 2^{\left(\frac{N^2-N}{2}\right)} \end{aligned} $$

for $N=4 \Rightarrow 2^6=64$

Alter :

$$ \begin{aligned} & {\left[\begin{array}{cccc} 0 & - & - & - \\ \Theta & 0 & - & - \\ \Theta & \Theta & 0 & - \\ \Theta & \Theta & \Theta & 0 \end{array}\right] \Rightarrow \text { each } \Theta \text { has two choices }} \\ & \Rightarrow 2^6=64 \end{aligned} $$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Let $\mathrm{R}=\left\{(x, y) \in \mathbf{N} \times \mathbf{N}: \log _{\mathrm{e}}(x+y) \leq 2\right\}$. Then the minimum number of elements, required to be added in $R$ to make it a transitive relation, is $\_\_\_\_$ .


**Answer:** 15

<details><summary>Solution</summary>

We have  

$$ R=\{(x,y)\in \mathbb{N}\times \mathbb{N}:\ln(x+y)\le 2\}. $$

To make the relation transitive, we first find all pairs already in $R$.

Since  

$$ \ln(x+y)\le 2 \iff x+y\le e^2. $$

Now,

$$ e^2 \approx 7.389. $$

So, for natural numbers $x,y$, we must have

$$ x+y\le 7. $$

Hence,

$$ R=\{(x,y)\in \mathbb{N}\times \mathbb{N}:x+y\le 7\}. $$

Now list all such pairs:

- For $x=1$: $(1,1),(1,2),(1,3),(1,4),(1,5),(1,6)$

- For $x=2$: $(2,1),(2,2),(2,3),(2,4),(2,5)$

- For $x=3$: $(3,1),(3,2),(3,3),(3,4)$

- For $x=4$: $(4,1),(4,2),(4,3)$

- For $x=5$: $(5,1),(5,2)$

- For $x=6$: $(6,1)$

So these are the elements of $R$.

A relation is transitive if whenever  

$$ (a,b)\in R \quad \text{and} \quad (b,c)\in R, $$

then  

$$ (a,c)\in R. $$

We need to find all pairs $(a,c)$ that must be present because of transitivity.

Step 1: Find which middle elements are possible

If $(a,b)\in R$, then

$$ a+b\le 7. $$

If $(b,c)\in R$, then

$$ b+c\le 7. $$

For a fixed $b$, this gives

$$ a\le 7-b,\qquad c\le 7-b. $$

So for each $b$, transitivity demands that all pairs

$$ (a,c)\quad \text{with } 1\le a\le 7-b,\; 1\le c\le 7-b $$

must be in the relation.

Taking union over all possible $b\in \mathbb{N}$ with at least one such pair, we get:

- For $b=1$: required pairs are all

$$   (a,c),\quad 1\le a\le 6,\; 1\le c\le 6.   $$

This is already the largest possible set forced by transitivity.

So, if relation is to be transitive, it must contain **every pair**

$$ (a,c)\in \{1,2,3,4,5,6\}\times \{1,2,3,4,5,6\}. $$

That means the transitive closure must at least contain all $36$ pairs

$$ (a,c),\quad 1\le a,c\le 6. $$

Step 2: Count how many of these are already in $R$

Among these $36$ pairs, $R$ already contains those with

$$ a+c\le 7. $$

Count them:

- $a=1$: $c=1$ to $6$  $\Rightarrow 6$

- $a=2$: $c=1$ to $5$  $\Rightarrow 5$

- $a=3$: $c=1$ to $4$  $\Rightarrow 4$

- $a=4$: $c=1$ to $3$  $\Rightarrow 3$

- $a=5$: $c=1$ to $2$  $\Rightarrow 2$

- $a=6$: $c=1$         $\Rightarrow 1$

Total:

$$ 6+5+4+3+2+1=21. $$

So the number of additional pairs needed is

$$ 36-21=15. $$

Step 3: Check that this is sufficient

If we add all missing pairs among

$$ \{1,2,3,4,5,6\}\times \{1,2,3,4,5,6\}, $$

then the relation becomes

$$ \{(a,c):1\le a\le 6,\;1\le c\le 6\}. $$

This is clearly transitive, because whenever

$$ (a,b)\in R \quad \text{and} \quad (b,c)\in R, $$

all three numbers lie in $\{1,2,3,4,5,6\}$, so $(a,c)$ is also in the relation.

Therefore, the minimum number of elements to be added is

$$ \boxed{15} $$

</details>

---

### Q12. (JEE MAIN 2026 · hard)

Let $\mathrm{A}=\{1,4,7\}$ and $\mathrm{B}=\{2,3,8\}$. Then the number of elements, in the relation $R=\left\{\left(\left(a_1, b_1\right),\left(a_2, b_2\right)\right) \in((A \times B) \times(A \times B)): a_1+b_2\right.$ divides $\left.a_2+b_1\right\}$ is $\_\_\_\_$ .


**Answer:** 18

<details><summary>Solution</summary>

We need to count the number of ordered pairs

$$ \left( (a_1,b_1),(a_2,b_2) \right) \in (A\times B)\times (A\times B) $$

such that

$$ a_1+b_2 \text{ divides } a_2+b_1. $$

Given

$$ A=\{1,4,7\}, \qquad B=\{2,3,8\} $$

first note that

$$ A\times B=\{(1,2),(1,3),(1,8),(4,2),(4,3),(4,8),(7,2),(7,3),(7,8)\} $$

So there are $9$ elements in $A\times B$, and hence $9\times 9=81$ ordered pairs in $(A\times B)\times(A\times B)$.

We now count only those for which

$$ a_1+b_2 \mid a_2+b_1. $$

Let

$$ x=a_1+b_2,\qquad y=a_2+b_1. $$

Since $a_1,a_2\in\{1,4,7\}$ and $b_1,b_2\in\{2,3,8\}$, possible values of such sums are:

$$ 1+2=3,\;1+3=4,\;1+8=9, $$

$$ 4+2=6,\;4+3=7,\;4+8=12, $$

$$ 7+2=9,\;7+3=10,\;7+8=15. $$

So possible values are

$$ 3,4,6,7,9,10,12,15. $$

Now we count how many times each value occurs as a sum of one element from $A$ and one from $B$:

- $3$ occurs once: $(1,2)$

- $4$ occurs once: $(1,3)$

- $6$ occurs once: $(4,2)$

- $7$ occurs once: $(4,3)$

- $9$ occurs twice: $(1,8),(7,2)$

- $10$ occurs once: $(7,3)$

- $12$ occurs once: $(4,8)$

- $15$ occurs once: $(7,8)$

Let this frequency be $f(s)$.

Now for each possible value of $x=a_1+b_2$, we count possible $y=a_2+b_1$ such that $x\mid y$.

Also, number of ways to get a given $x$ is $f(x)$, and number of ways to get a given $y$ is $f(y)$.

Hence total number required is

$$ \sum_{x\mid y} f(x)f(y) $$

where $x,y$ run over the above sums.

Now check each $x$:

1. For $x=3$

Multiples among the possible sums:

$$ 3,6,9,12,15 $$

So contribution is

$$ f(3)\big(f(3)+f(6)+f(9)+f(12)+f(15)\big) $$

$$ =1(1+1+2+1+1)=6 $$

2. For $x=4$

Multiples among possible sums:

$$ 4,12 $$

Contribution:

$$ 1(1+1)=2 $$

3. For $x=6$

Multiples among possible sums:

$$ 6,12 $$

Contribution:

$$ 1(1+1)=2 $$

4. For $x=7$

Multiples among possible sums:

$$ 7 $$

Contribution:

$$ 1\cdot 1=1 $$

5. For $x=9$

Multiples among possible sums:

$$ 9 $$

Contribution:

$$ 2\cdot 2=4 $$

6. For $x=10$

Multiples among possible sums:

$$ 10 $$

Contribution:

$$ 1\cdot 1=1 $$

7. For $x=12$

Multiples among possible sums:

$$ 12 $$

Contribution:

$$ 1\cdot 1=1 $$

8. For $x=15$

Multiples among possible sums:

$$ 15 $$

Contribution:

$$ 1\cdot 1=1 $$

Now add all contributions:

$$ 6+2+2+1+4+1+1+1=18 $$

Therefore, the number of elements in the relation $R$ is

$$ \boxed{18} $$

</details>

---

### Q13. (JEE MAIN 2026 · medium)

Let $A = \{2, 3, 4, 5, 6\}$. Let $R$ be a relation on the set $A \times A$ given by $(x, y)R(z, w)$ if and only if $x$ divides $z$ and $y \leq w$. Then the number of elements in $R$ is _________.


**Answer:** 120

<details><summary>Solution</summary>

We are given the set $A = \{2, 3, 4, 5, 6\}$.

The relation $R$ is defined on the Cartesian product $A \times A$, meaning its elements are ordered pairs of the form $((x, y), (z, w))$ where all $x, y, z, w \in A$.

The condition for the relation $(x, y) R (z, w)$ is: 

- $x$ divides $z$

- $y \leq w$

Notice that the condition on $x$ and $z$ is completely independent of the condition on $y$ and $w$. Therefore, by the Fundamental Principle of Counting, the total number of elements in $R$ will be the number of possible pairs for $(x, z)$ multiplied by the number of possible pairs for $(y, w)$.

** Find the number of pairs $(x, z)$ where $x$ divides $z$**

Let us list down the possible values for $z \in A$ for each $x \in A$.

- If $x = 2$, then $z$ can be $2, 4,$ or $6$. (This gives 3 pairs)

- If $x = 3$, then $z$ can be $3$ or $6$. (This gives 2 pairs)

- If $x = 4$, then $z$ can only be $4$. (This gives 1 pair)

- If $x = 5$, then $z$ can only be $5$. (This gives 1 pair)

- If $x = 6$, then $z$ can only be $6$. (This gives 1 pair)

Adding these up, the total number of pairs for $(x, z)$ is:

$$3 + 2 + 1 + 1 + 1 = 8$$

**Find the number of pairs $(y, w)$ where $y \leq w$**

Let us list down the possible values for $w \in A$ for each $y \in A$.

- If $y = 2$, then $w$ can be $2, 3, 4, 5,$ or $6$. (This gives 5 pairs)

- If $y = 3$, then $w$ can be $3, 4, 5,$ or $6$. (This gives 4 pairs)

- If $y = 4$, then $w$ can be $4, 5,$ or $6$. (This gives 3 pairs)

- If $y = 5$, then $w$ can be $5$ or $6$. (This gives 2 pairs)

- If $y = 6$, then $w$ can only be $6$. (This gives 1 pair)

Adding these up, the total number of pairs for $(y, w)$ is:

$$5 + 4 + 3 + 2 + 1 = 15$$

** Calculate the total number of elements in $R$**

Now, we multiply the number of possibilities for $(x, z)$ and $(y, w)$ together:

$$\text{Total elements in } R = 8 \times 15 = 120$$

Therefore, the number of elements in $R$ is $120$.

</details>

---

### Q14. (JEE MAIN 2026 · easy)

Let S be the set of the first 11 natural numbers. Then the number of elements in $A=\{B \subseteq S: n(B) \geqslant 2$ and the product of all elements of $B$ is even $\}$ is $\_\_\_\_$ .


**Answer:** 1979

<details><summary>Solution</summary>

Let $S=\{1,2,\dots,11\}$. The product of all elements of $B$ is even **iff** $B$ contains at least one even number.

- Evens in $S$: $5$ ($2,4,6,8,10$)

- Odds in $S$: $6$

Number of subsets containing at least one even:

$ 2^{11}-2^{6}=2048-64=1984 $

(we subtract the subsets made only of odds).

Now enforce $n(B)\ge 2$: subtract the 5 singleton subsets $\{2\},\{4\},\{6\},\{8\},\{10\}$.

$ 1984-5=1979 $

$ \boxed{1979} $

</details>

---

### Q15. (JEE MAIN 2026 · medium)

Let $f$ be a polynomial function such that $\log _2(f(x))=\left(\log _2\left(2+\frac{2}{3}+\frac{2}{9}+\ldots \ldots \infty\right)\right) \cdot \log _3\left(1+\frac{f(x)}{f(1 / x)}\right), x>0$ and $f(6)=37$. Then $\sum\limits_{\mathrm{n}=1}^{10} f(\mathrm{n})$ is equal to $\_\_\_\_$ .


**Answer:** 395

<details><summary>Solution</summary>

Statement of Work :

- 1. $\boldsymbol{f}(\boldsymbol{x})$ is a polynomial function

- 2. A logarithmic equation involving function $\left.f: \log _2[f(x)]=\left[\log _2\left(2+\frac{2}{3}+\frac{2}{9}+\ldots . . \infty\right)\right] \cdot \log _3\left\{1+\frac{\boldsymbol{f}(\boldsymbol{x})}{f\left(\frac{1}{\boldsymbol{x}}\right)}\right\}\right] ; x>0$ and $\boldsymbol{f}(6)=37$

- 3. To evaluate the sum : $\sum\limits_{n=1}^{10} \boldsymbol{f}(n)$

$\begin{aligned} \log _2[\boldsymbol{f}(\boldsymbol{x})] & =\left[\log _2\left(2+\frac{2}{3}+\frac{2}{9}+\ldots . \infty\right)\right] \cdot\left[\log _3\left\{1+\frac{\boldsymbol{f}(\boldsymbol{x})}{\boldsymbol{f}\left(\frac{1}{\boldsymbol{x}}\right)}\right\}\right] \\ & \left.=\left[\log _2 2\left\{1+\frac{1}{3}+\left(\frac{1}{3}\right)^2+\ldots . . \infty\right\}\right] \cdot \left\lvert\, \log _3\left\{1+\frac{\boldsymbol{f}(\boldsymbol{x})}{\boldsymbol{f}\left(\frac{1}{\boldsymbol{x}}\right)}\right\}\right.\right] . \\ & =\left[\log _2 2\left(\frac{1}{1-\frac{1}{3}}\right)\right] \cdot\left[\log _3\left\{1+\frac{\boldsymbol{f}(\boldsymbol{x})}{\boldsymbol{f}\left(\frac{1}{\boldsymbol{x}}\right)}\right\}\right] \\ & \left.=\left[\log _2 3\right] \cdot \left\lvert\, \log _3\left\{1+\frac{\boldsymbol{f}(\boldsymbol{x})}{\boldsymbol{f}\left(\frac{1}{\boldsymbol{x}}\right)}\right\}\right.\right]\end{aligned}$

$\frac{\log _2[f(x)]}{\log _2 3}=\left[\log _3\left\{1+\frac{f(x)}{f\left(\frac{1}{x}\right)}\right)\right]$

$\Rightarrow \log _3[f(x)]=\log _3\left\{1+\frac{\boldsymbol{f}(\boldsymbol{x})}{f\left(\frac{1}{\boldsymbol{x}}\right)}\right\}$

$\Rightarrow f(x)=1+\frac{f(x)}{f\left(\frac{1}{x}\right)}$

$$\Rightarrow $$ $f(x) \cdot f\left(\frac{1}{x}\right)=f(x)+f\left(\frac{1}{x}\right)$ .....(i)

The function $\boldsymbol{f}(\boldsymbol{x})$ is a polynomial function stated in SOW where $\boldsymbol{f}(6)=37=(6)^2+1 \ldots . .(\boldsymbol{i i})$ 

Equation (ii) on logical analysis reduces the polynomial $\boldsymbol{f}(\boldsymbol{x})$ to the possible form below : 

$f(x)=x^2+1 \ldots \ldots(i i i) \leftarrow$ Cubic powers of $x$ is not possible where $f(6)>216$ 

Now let us analyze the polynomial function $\boldsymbol{f}(\boldsymbol{x})$ from preconditions set in SOW :

$$f(x) \cdot f\left(\frac{1}{x}\right)=\left(1+x^2\right) \cdot\left(1+\frac{1}{x^2}\right)=1+\frac{1}{x^2}+x^2+1=\left(1+x^2\right)+\left(1+\frac{1}{x^2}\right)=f(x)+f\left(\frac{1}{x}\right) \ldots . (iv)$$

Equation $(i i),(i i i)$ and $(i v)$ mathematically certify the polynomial $f(x)=1+x^2$ :

$f(x)=1+x^2$

$\Rightarrow s_{10}=\sum\limits_{n=1}^{10} f(\boldsymbol{n})=\sum\limits_{\boldsymbol{n}=1}^{10}\left(1+\boldsymbol{n}^2\right)=\sum\limits_{\boldsymbol{n}=1}^{10}(1)+\sum\limits_{n=1}^{10}\left(n^2\right)$

$=10+\frac{(10) \cdot(10+1) \cdot\{(2) \cdot(10)+1\}}{6}=10+385=395$

</details>

---

### Q16. (JEE MAIN 2026 · medium)

Let $\mathrm{A}=\{1,2,3,4,5,6\}$. The number of one-one functions $f: \mathrm{A} \rightarrow \mathrm{A}$ such that $f(1) \geq 3, f(3) \leq 4$ and $f(2)+f(3)=5$, is $\_\_\_\_$ .


**Answer:** 72

<details><summary>Solution</summary>

We need the number of one-one functions $f : A \to A$, where

$$ A=\{1,2,3,4,5,6\} $$

and the conditions are:

- $f(1)\geq 3$

- $f(3)\leq 4$

- $f(2)+f(3)=5$

Since $f$ is one-one and domain and codomain are the same finite set, such a function is a permutation of $A$.

Now let us count carefully.

From

$$ f(2)+f(3)=5 $$

and since values are from $A=\{1,2,3,4,5,6\}$, the possible pairs are:

$$ (f(2),f(3))=(1,4),(2,3),(3,2),(4,1) $$

Also $f(3)\leq 4$, which is already satisfied by all these cases.

Now we use the condition that $f$ is one-one, so all function values must be distinct.

We also have:

$$ f(1)\geq 3 \implies f(1)\in \{3,4,5,6\} $$

But $f(1)$ must be different from both $f(2)$ and $f(3)$.

Case 1: $(f(2),f(3))=(1,4)$

Then $f(1)\in \{3,4,5,6\}$, but it cannot be $4$ because function is one-one.

So,

$$ f(1)\in \{3,5,6\} $$

Number of choices for $f(1)$ = $3$.

After fixing $f(1), f(2), f(3)$, the remaining $3$ elements of the domain can be mapped to the remaining $3$ elements of the codomain in

$$ 3! = 6 $$

ways.

So total in this case:

$$ 3\times 6 = 18 $$

Case 2: $(f(2),f(3))=(2,3)$

Then $f(1)\in \{3,4,5,6\}$, but it cannot be $3$.

So,

$$ f(1)\in \{4,5,6\} $$

Number of choices for $f(1)$ = $3$.

Remaining mappings can be done in

$$ 3!=6 $$

ways.

Total in this case:

$$ 3\times 6=18 $$

Case 3: $(f(2),f(3))=(3,2)$

Then $f(1)\in \{3,4,5,6\}$, but it cannot be $3$.

So again number of choices for $f(1)$ = $3$.

Remaining mappings:

$$ 3!=6 $$

Total:

$$ 3\times 6=18 $$

Case 4: $(f(2),f(3))=(4,1)$

Then $f(1)\in \{3,4,5,6\}$, but it cannot be $4$.

So number of choices for $f(1)$ = $3$.

Remaining mappings:

$$ 3!=6 $$

Total:

$$ 3\times 6=18 $$

Total number of functions

$$ 18+18+18+18=72 $$

Hence, the required number of one-one functions is

$$ \boxed{72} $$

</details>

---

### Q17. (JEE MAIN 2026 · hard)

If the domain of the function 

$f(x) = \sqrt{\log_{(0.6)} (\left| \frac{2x-5}{x^2-4} \right|)}$ is $(-\infty, a] \cup \{b\} \cup [c, d) \cup (e, \infty)$, then the value of $a + b + c + d + e$ is ________.


**Answer:** 4

<details><summary>Solution</summary>

For domain $\log _{0.6}\left|\frac{2 x-5}{x^2-4}\right| \geq 0$

$$\left|\frac{2x-5}{x^2-4}\right| \leq 1 \quad \& \quad x \neq \frac{5}{2} \qquad \ldots..\,(1)$$

$$-1 \leq \frac{2x-5}{x^2-4} \leq 1$$

$$\frac{2x-5}{x^2-4} + 1 \geq 0$$

$$\frac{x^2+2x-9}{x^2-4} \geq 0$$

$$\frac{(x+1)^2-10}{(x-2)(x+2)} \geq 0$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mp0207pu/39d71674-e565-4057-8955-396bfe9d49cb/a84ab630-4c96-11f1-9864-53d65aa0ef81/file-6y3zli1mp0207pv.png)
$$x \in \left(-\infty, -1-\sqrt{10}\right] \cup (-2,2) \cup \left[-1+\sqrt{10}, \infty\right) \qquad \ldots..(2)$$

$$\frac{2x-5}{x^2-4} - 1 \leq 0$$

$$\frac{2x-5-x^2+4}{x^2-4} \leq 0$$

$$\frac{x^2-2x+1}{x^2-4} \geq 0$$

$$\frac{(x-1)^2}{(x-2)(x+2)} \geq 0$$

$$x \in (-\infty,-2) \cup (2,\infty) \cup \{1\} \qquad \ldots..(3)$$

$$(1) \cap (2) \cap (3)$$

$$x \in \left(-\infty,-1-\sqrt{10}\right] \cup \{1\} \cup \left[-1+\sqrt{10}, \frac{5}{2}\right) \cup \left(\frac{5}{2}, \infty\right)$$

$$a+b+c+d+e=-2+1+5=4$$

</details>

---

### Q18. (JEE MAIN 2026 · medium)

Let $f: \mathbf{R} \rightarrow \mathbf{R}$ be defined as $f(x)=\frac{2 x^2-3 x+2}{3 x^2+x+3}$. Then $f$ is :

A. both one-one and onto
B. one-one but not onto
C. onto but not one-one
D. neither one-one nor onto

**Answer:** D

<details><summary>Solution</summary>

To determine the nature of the given function, let us carefully analyze it for both the one-one (injective) and onto (surjective) properties. The function is given by:

$$f(x)=\frac{2 x^2-3 x+2}{3 x^2+x+3}$$

where the domain is the set of real numbers $\mathbf{R}$ and the codomain is also $\mathbf{R}$.

**Checking if the function is one-one**

A function $f: \mathbf{R} \rightarrow \mathbf{R}$ is said to be one-one if every element in the domain has a distinct image in the codomain. That is, if $f(x_1) = f(x_2)$, then we must have $x_1 = x_2$.

Let us check if we can find two different real values of $x$ that give the same value for $f(x)$. Let us set $f(x) = 1$ and solve for $x$:

$$\frac{2 x^2-3 x+2}{3 x^2+x+3} = 1$$

Cross-multiplying, we obtain:

$$2 x^2-3 x+2 = 3 x^2+x+3$$

Bringing all terms to one side, we get:

$$x^2 + 4x + 1 = 0$$

Using the quadratic formula to find the roots:

$$x = \frac{-4 \pm \sqrt{16 - 4(1)(1)}}{2} = \frac{-4 \pm \sqrt{12}}{2} = -2 \pm \sqrt{3}$$

Since we found two distinct real values, $x_1 = -2 + \sqrt{3}$ and $x_2 = -2 - \sqrt{3}$, such that $f(x_1) = f(x_2) = 1$, the function is not one-one.

**Checking if the function is onto**

A function is onto if its range is equal to its codomain. Here, the codomain is $\mathbf{R}$. To find the range, let us set $f(x) = y$:

$$y = \frac{2 x^2-3 x+2}{3 x^2+x+3}$$

Cross-multiplying gives us:

$$y(3x^2 + x + 3) = 2x^2 - 3x + 2$$

$$3yx^2 + yx + 3y = 2x^2 - 3x + 2$$

Grouping the terms by the powers of $x$, we form a quadratic equation in $x$:

$$(3y - 2)x^2 + (y + 3)x + (3y - 2) = 0$$

Since $x$ is a real number, the discriminant ($D$) of this quadratic equation must be greater than or equal to zero ($D \geq 0$).

$$D = (y + 3)^2 - 4(3y - 2)(3y - 2) \geq 0$$

$$(y + 3)^2 - 4(3y - 2)^2 \geq 0$$

This is in the form of $a^2 - b^2 \geq 0$, which can be factored as $(a-b)(a+b) \geq 0$. Here, $a = y+3$ and $b = 2(3y-2) = 6y-4$:

$$[(y + 3) - (6y - 4)][(y + 3) + (6y - 4)] \geq 0$$

$$(-5y + 7)(7y - 1) \geq 0$$

To solve this inequality, we can multiply by $-1$ (which reverses the inequality sign):

$$(5y - 7)(7y - 1) \leq 0$$

The critical points are $y = \frac{1}{7}$ and $y = \frac{7}{5}$. Based on the inequality, $y$ must lie between these two values:

$$\frac{1}{7} \leq y \leq \frac{7}{5}$$

This means the range of the function is the closed interval $\left[ \frac{1}{7}, \frac{7}{5} \right]$. 

Because the range is a small subset of the real numbers and not equal to the entire codomain $\mathbf{R}$, the function is not onto.

**Conclusion:**

Since $f(x)$ is neither one-one nor onto, the correct statement is given by Option D.

Option D

</details>

---

### Q19. (JEE MAIN 2026 · medium)

Let [ • ] denote the greatest integer function. If the domain of the function $f(x)=\sin ^{-1}\left(\frac{x+[x]}{3}\right)$ is $[\alpha, \beta)$, then $\alpha^2+\beta^2$ is equal to:

A. 2
B. 5
C. 10
D. 13

**Answer:** B

<details><summary>Solution</summary>

For the function

$$ f(x)=\sin^{-1}\left(\frac{x+[x]}{3}\right), $$

the expression inside $\sin^{-1}$ must lie between $-1$ and $1$.

So, we need

$$ -1 \le \frac{x+[x]}{3} \le 1 $$

Multiplying throughout by $3$,

$$ -3 \le x+[x] \le 3 $$

Now let

$$ [x]=n $$

Then by definition of greatest integer function,

$$ n \le x and so

$$ x+[x]=x+n $$

Hence the condition becomes

$$ -3 \le x+n \le 3 $$

But since $x \in [n,n+1)$, let us check possible integer values of $n$.

Case 1: $n=-2$

Then

$$ x \in [-2,-1) $$

and

$$ x+[x]=x-2 $$

Since $x \in [-2,-1)$,

$$ x-2 \in [-4,-3) $$

This does not satisfy $-3 \le x+[x]$ except at $x=-1$, but $-1 \notin [-2,-1)$.

So no value from this interval is allowed.

Case 2: $n=-1$

Then

$$ x \in [-1,0) $$

and

$$ x+[x]=x-1 $$

So

$$ x-1 \in [-2,-1) $$

This lies completely within $[-3,3]$.

Hence all $x \in [-1,0)$ are allowed.

Case 3: $n=0$

Then

$$ x \in [0,1) $$

and

$$ x+[x]=x $$

So

$$ x \in [0,1) $$

This also lies within $[-3,3]$.

Hence all $x \in [0,1)$ are allowed.

Case 4: $n=1$

Then

$$ x \in [1,2) $$

and

$$ x+[x]=x+1 $$

So

$$ x+1 \in [2,3) $$

This lies within $[-3,3]$.

Hence all $x \in [1,2)$ are allowed.

Case 5: $n=2$

Then

$$ x \in [2,3) $$

and

$$ x+[x]=x+2 $$

So

$$ x+2 \in [4,5) $$

This exceeds $3$, so no value is allowed.

Now let us also check the boundary points:

- At $x=-\dfrac{3}{2}$, actually $[x]=-2$, so this does not help.

- Better to solve more carefully near the ends.

We want the full set of $x$ satisfying

$$ -3 \le x+[x] \le 3 $$

Let $x \in [n,n+1)$, so $[x]=n$.

Then

$$ -3 \le x+n \le 3 $$

which gives

$$ -3-n \le x \le 3-n $$

Together with $n \le x $$ [n,n+1) \cap [-3-n,\,3-n]. $$

Now check relevant integers:

For $n=-2$

$$ x \in [-2,-1) \cap [-1,5] = \{-1\} $$

but $-1$ is not included in $[-2,-1)$, so no solution.

For $n=-1$

$$ x \in [-1,0) \cap [-2,4] = [-1,0) $$

For $n=0$

$$ x \in [0,1) \cap [-3,3] = [0,1) $$

For $n=1$

$$ x \in [1,2) \cap [-4,2] = [1,2) $$

For $n=2$

$$ x \in [2,3) \cap [-5,1] = \varnothing $$

Thus domain is

$$ [-1,0)\cup [0,1)\cup [1,2)=[-1,2) $$

So,

$$ \alpha=-1,\qquad \beta=2 $$

Therefore,

$$ \alpha^2+\beta^2=(-1)^2+2^2=1+4=5 $$

Hence the correct answer is

$$ \boxed{5} $$

So, **Option B** is correct.

</details>

---

### Q20. (JEE MAIN 2026 · hard)

For the function $f:[1, \infty) \rightarrow[1, \infty)$ defined by $f(x)=(x-1)^4+1$, among the two statements:

(I) The set $\mathrm{S}=\left\{x \in[1, \infty): f(x)=f^{-1}(x)\right\}$ contains exactly two elements, and

(II) The set $\mathrm{S}=\left\{x \in[1, \infty): f(x)=f^{-1}(x+1)\right\}$ is an empty set,

A. only (I) is TRUE
B. only (II) is TRUE
C. both (I) and (II) are TRUE
D. neither (I) nor (II) is TRUE

**Answer:** A

<details><summary>Solution</summary>

For  

$$ f:[1,\infty)\to [1,\infty),\qquad f(x)=(x-1)^4+1, $$

we first find the inverse function.

Since for $x\ge 1$, the function $(x-1)^4+1$ is strictly increasing, $f$ is one-one and onto from $[1,\infty)$ to $[1,\infty)$.

Let

$$ y=(x-1)^4+1. $$

Then

$$ y-1=(x-1)^4. $$

Since $x\ge 1$, we take the positive fourth root:

$$ x-1=(y-1)^{1/4}. $$

Hence

$$ f^{-1}(y)=1+(y-1)^{1/4}. $$

So

$$ f^{-1}(x)=1+(x-1)^{1/4}. $$

Now check the two statements one by one.

Statement (I)

We need to solve

$$ f(x)=f^{-1}(x). $$

That is,

$$ (x-1)^4+1=1+(x-1)^{1/4}. $$

So

$$ (x-1)^4=(x-1)^{1/4}. $$

Put

$$ t=x-1 \quad \text{where } t\ge 0. $$

Then the equation becomes

$$ t^4=t^{1/4}. $$

Now solve:

$$ t^4-t^{1/4}=0. $$

This gives

$$ t^{1/4}\left(t^{15/4}-1\right)=0. $$

Hence

$$ t=0 \quad \text{or} \quad t^{15/4}=1. $$

Since $t\ge 0$, from $t^{15/4}=1$ we get

$$ t=1. $$

Therefore

$$ x-1=0 \Rightarrow x=1, $$

or

$$ x-1=1 \Rightarrow x=2. $$

So the set

$$ S=\{x\in[1,\infty): f(x)=f^{-1}(x)\} $$

contains exactly two elements:

$$ S=\{1,2\}. $$

Thus, Statement (I) is TRUE.

Statement (II)

We need to solve

$$ f(x)=f^{-1}(x+1). $$

Now

$$ f(x)=(x-1)^4+1, $$

and

$$ f^{-1}(x+1)=1+\big((x+1)-1\big)^{1/4}=1+x^{1/4}. $$

So the equation becomes

$$ (x-1)^4+1=1+x^{1/4}. $$

Hence

$$ (x-1)^4=x^{1/4}. $$

Again put

$$ t=x^{1/4}, \quad t\ge 1 \text{ since } x\ge 1. $$

Then

$$ x=t^4. $$

So the equation becomes

$$ (t^4-1)^4=t. $$

Instead of solving this directly, test simple values.

For $x=1$:

$$ f(1)=(1-1)^4+1=1, $$

and

$$ f^{-1}(1+1)=f^{-1}(2)=1+(2-1)^{1/4}=2. $$

So $x=1$ is not a solution.

For $x=2$:

$$ f(2)=(2-1)^4+1=2, $$

and

$$ f^{-1}(2+1)=f^{-1}(3)=1+(3-1)^{1/4}=1+2^{1/4}\neq 2. $$

So $x=2$ is not a solution.

Now define

$$ g(x)=(x-1)^4-x^{1/4}, \qquad x\ge 1. $$

We need to check whether $g(x)=0$ has any solution.

Observe:

$$ g(1)=0-1=-1and

$$ g(2)=1-2^{1/4}while

$$ g(3)=16-3^{1/4}>0. $$

Since $g$ is continuous, there is at least one root in $(2,3)$.

So the set

$$ S=\{x\in[1,\infty): f(x)=f^{-1}(x+1)\} $$

is not empty.

Thus, Statement (II) is FALSE.

Therefore, the correct option is

$$ \boxed{\text{Option A: only (I) is TRUE}} $$

</details>

---

### Q21. (JEE MAIN 2026 · medium)

Let for some $\alpha \in \mathbb{R}, f: \mathbb{R} \rightarrow \mathbb{R}$ be a function satisfying $f(x+y)=f(x)+2 y^2+y+\alpha x y$ for all $x, y \in \mathbb{R}$. If $f(0)=-1$ and $f(1)=2$, then the value of $\sum\limits_{n=1}^5(\alpha+f(n))$ is :

A. 110
B. 140
C. 150
D. 170

**Answer:** B

<details><summary>Solution</summary>

Given

$$ f(x+y)=f(x)+2y^2+y+\alpha xy \quad \text{for all } x,y\in \mathbb{R} $$

with

$$ f(0)=-1,\qquad f(1)=2. $$

We have to find

$$ \sum_{n=1}^5 (\alpha+f(n)). $$

Step 1: Use the given relation to find $\alpha$

Put $x=0$ in

$$ f(x+y)=f(x)+2y^2+y+\alpha xy. $$

Then

$$ f(y)=f(0)+2y^2+y+\alpha\cdot 0\cdot y $$

so

$$ f(y)=-1+2y^2+y. $$

Thus, for every real $y$,

$$ f(y)=2y^2+y-1. $$

Now use $f(1)=2$:

$$ f(1)=2(1)^2+1-1=2. $$

This is already satisfied, so now we must use the original equation to determine $\alpha$.

Substitute

$$ f(x+y)=2(x+y)^2+(x+y)-1 $$

and

$$ f(x)=2x^2+x-1 $$

into the given equation:

$$ 2(x+y)^2+(x+y)-1 = 2x^2+x-1+2y^2+y+\alpha xy. $$

Expand the left side:

$$ 2x^2+4xy+2y^2+x+y-1. $$

Right side is:

$$ 2x^2+x-1+2y^2+y+\alpha xy. $$

Comparing both sides,

$$ 4xy=\alpha xy. $$

Hence,

$$ \alpha=4. $$

Step 2: Find $f(n)$ for $n=1$ to $5$

Since

$$ f(n)=2n^2+n-1, $$

we get:

$$ f(1)=2(1)^2+1-1=2 $$

$$ f(2)=2(2)^2+2-1=8+2-1=9 $$

$$ f(3)=2(3)^2+3-1=18+3-1=20 $$

$$ f(4)=2(4)^2+4-1=32+4-1=35 $$

$$ f(5)=2(5)^2+5-1=50+5-1=54 $$

Step 3: Compute the required sum

We need

$$ \sum_{n=1}^5 (\alpha+f(n)). $$

Since $\alpha=4$,

$$ \alpha+f(1)=4+2=6 $$

$$ \alpha+f(2)=4+9=13 $$

$$ \alpha+f(3)=4+20=24 $$

$$ \alpha+f(4)=4+35=39 $$

$$ \alpha+f(5)=4+54=58 $$

Therefore,

$$ 6+13+24+39+58=140. $$

So the required value is

$$ \boxed{140}. $$

Hence, the correct option is **B**.

</details>

---

### Q22. (JEE MAIN 2026 · medium)

Let [•] denote the greatest integer function. If the domain of the function 

$f(x)=\cos ^{-1}\left(\frac{4 x+2[x]}{3}\right)$ is $[\alpha, \beta]$, then $12(\alpha+\beta)$ is equal to :

A. 6
B. 8
C. 9
D. 4

**Answer:** A

<details><summary>Solution</summary>

For the function  

$$ f(x)=\cos^{-1}\left(\frac{4x+2[x]}{3}\right), $$

the expression inside $\cos^{-1}$ must lie between $-1$ and $1$.

So, for domain:

$$ -1 \le \frac{4x+2[x]}{3} \le 1 $$

Multiplying by $3$:

$$ -3 \le 4x+2[x] \le 3 $$

Now let

$$ [x]=n $$

where $n$ is an integer and

$$ n \le x Then the inequality becomes

$$ -3 \le 4x+2n \le 3. $$

Subtracting $2n$:

$$ -3-2n \le 4x \le 3-2n $$

Dividing by $4$:

$$ \frac{-3-2n}{4} \le x \le \frac{3-2n}{4} $$

But also,

$$ n \le x So we find possible integer values of $n$ for which these intervals overlap.

Case 1: $n=-1$

Then

$$ [x]=-1,\quad -1 \le x and

$$ \frac{-3-2(-1)}{4} \le x \le \frac{3-2(-1)}{4} $$

$$ \frac{-1}{4} \le x \le \frac{5}{4} $$

Intersection with $[-1,0)$ gives

$$ -\frac14 \le x Case 2: $n=0$

Then

$$ 0 \le x and

$$ \frac{-3}{4} \le x \le \frac{3}{4} $$

Intersection gives

$$ 0 \le x \le \frac34. $$

Case 3: $n=-2$

Then

$$ -2 \le x and

$$ \frac{-3-2(-2)}{4} \le x \le \frac{3-2(-2)}{4} $$

$$ \frac14 \le x \le \frac74 $$

No intersection.

Case 4: $n=1$

Then

$$ 1 \le x and

$$ \frac{-5}{4} \le x \le \frac14 $$

No intersection.

So the domain is

$$ \left[-\frac14,0\right)\cup\left[0,\frac34\right] = \left[-\frac14,\frac34\right]. $$

Thus,

$$ \alpha=-\frac14,\quad \beta=\frac34. $$

Therefore,

$$ \alpha+\beta=\frac12 $$

and

$$ 12(\alpha+\beta)=12\cdot \frac12=6. $$

Hence the correct answer is  

$$ \boxed{6} $$

So, **Option A** is correct.

</details>

---

### Q23. (JEE MAIN 2026 · medium)

The number of functions $f:\{1,2,3,4\} \rightarrow\{a, b, c\}$, which are not onto, is :

A. 48
B. 45
C. 51
D. 35

**Answer:** B

<details><summary>Solution</summary>

Total number of functions from $\{1,2,3,4\}$ to $\{a,b,c\}$ is

$$ 3^4=81 $$

Now we find the number of onto functions.

For a function to be onto, all the three elements $a,b,c$ must appear as images of elements of $\{1,2,3,4\}$.

Using inclusion-exclusion principle:

- Total functions: $3^4=81$

Let

- $A$ = functions missing $a$

- $B$ = functions missing $b$

- $C$ = functions missing $c$

If one element is missing, then the function goes into only $2$ elements.

So,

$$ |A|=|B|=|C|=2^4=16 $$

Hence,

$$ |A|+|B|+|C|=3\times 16=48 $$

If two elements are missing, then all $4$ elements of domain must go to only one element of codomain.

So,

$$ |A\cap B|=|B\cap C|=|C\cap A|=1^4=1 $$

Thus,

$$ |A\cap B|+|B\cap C|+|C\cap A|=3 $$

If all three are missing, that is impossible, so

$$ |A\cap B\cap C|=0 $$

Therefore, number of functions which are not onto is

$$ |A\cup B\cup C|=48-3=45 $$

So the correct answer is

$$ \boxed{45} $$

Hence, **Option B** is correct.

</details>

---

### Q24. (JEE MAIN 2026 · medium)

Given below are two statements :

**Statement I :** The function $f: \mathbb{R} \to \mathbb{R}$ defined by $f(x) = \frac{x}{1 + |x|}$ is one-one.

**Statement II :** The function $f: \mathbb{R} \to \mathbb{R}$ defined by $f(x) = \frac{x^2 + 4x - 30}{x^2 - 8x + 18}$ is many-one.

In the light of the above statements, choose the **correct answer** from the options given below :

A. **Statement I** is true but **Statement II** is false
B. Both **Statement I** and **Statement II** are false
C. Both **Statement I** and **Statement II** are true
D. **Statement I** is false but **Statement II** is true

**Answer:** C

<details><summary>Solution</summary>

Statement I: $f(x)=\frac{x}{1+|x|}$ is one-one

To check if a function is one-one (injective), we can check its monotonicity (whether it's always increasing or always decreasing).

- For $x \geq 0: f(x)=\frac{x}{1+x}$. The derivative is $f^{\prime}(x)=\frac{1}{(1+x)^2}$, which is always positive.

- For $xSince the derivative is positive for all $x$ in the domain, the function is strictly increasing. A strictly monotonic function is always one-one.

Statement I is True.

Statement II: $f(x)=\frac{x^2+4 x-30}{x^2-8 x+18}$ is many-one

Discriminant of Denominator: For $x^2-8 x+18, D=(-8)^2-4(1)(18)=64- 72=-8$. Since $DBehavior at Infinity: As $x \rightarrow \infty$ and $x \rightarrow-\infty$, the value of $f(x)$ approaches 1 (the ratio of the leading coefficients).

Turning Points: Since the function starts near $y=1$ at $-\infty$, moves through various values, and returns toward $y=1$ at $+\infty$, it must have at least one local maximum or minimum. This means a horizontal line will intersect the graph at more than one point.

Also, let

$$ y=\frac{x^2+4 x-30}{x^2-8 x+18} $$

Cross multiply:

$$ y\left(x^2-8 x+18\right)=x^2+4 x-30 $$

Rearrange:

$$ (y-1) x^2+(-8 y-4) x+(18 y+30)=0 $$

This is a quadratic in $x$.

For many values of $y$, this quadratic has two distinct real solutions. Function is MANY-ONE

</details>

---

### Q25. (JEE MAIN 2026 · medium)

The sum of all the elements in the range of $f(x) = \text{Sgn}(\sin x) + \text{Sgn}(\cos x) + \text{Sgn}(\tan x) + \text{Sgn}(\cot x)$, $x \neq \frac{n\pi}{2}, n \in \mathbb{Z}$, where 

$\text{Sgn}(t) = \begin{cases} 1, & \text{if } t > 0 \\ -1, & \text{if } t is :

A. 4
B. 0
C. 2
D. -2

**Answer:** C

<details><summary>Solution</summary>

$$ f(x)=\operatorname{Sgn}(\sin x)+\operatorname{Sgn}(\cos x)+\operatorname{Sgn}(\tan x)+\operatorname{Sgn}(\cot x) $$

Since the trig functions change signs depending on which quadrant $x$ is in, we analyze the value of $f(x)$ quadrant by quadrant.

Given that $x \neq \frac{n \pi}{2}$, we don't have to worry about any of these terms being zero. Each Sgn term will simply be either 1 (if positive) or -1 (if negative).

  
    Quadrant
    Interval
    sin x
    cos x
    tan x
    cot x
    Sum of Sgn values
    f(x)
  

  
    I
    $0 
    +
    +
    +
    +
    1 + 1 + 1 + 1
    4
  

  
    II
    $\frac{\pi}{2} 
    +
    &minus;
    &minus;
    &minus;
    1 &minus; 1 &minus; 1 &minus; 1
    &minus;2
  

  
    III
    $\pi 
    &minus;
    &minus;
    +
    +
    &minus;1 &minus; 1 + 1 + 1
    0
  

  
    IV
    $\frac{3 \pi}{2} 
    &minus;
    +
    &minus;
    &minus;
    &minus;1 + 1 &minus; 1 &minus; 1
    &minus;2
  

**Range of $f(x)$ :**

From table, Range $=\{-2,0,4\}$

Sum of all elements in this range $=4+(-2)+0=2$

</details>

---

### Q26. (JEE MAIN 2026 · medium)

If $g(x)=3 x^2+2 x-3, f(0)=-3$ and $4 g(f(x))=3 x^2-32 x+72$, then $f(g(2))$ is equal to:

A. $\frac{7}{2}$
B. $-\frac{25}{6}$
C. $\frac{25}{6}$
D. $-\frac{7}{2}$

**Answer:** A

<details><summary>Solution</summary>

Given

$g(x)=3 x^2+2 x-3, f(0)=-3$, and $4 g(f(x))=3 x^2-32 x+72$

Since $g(x)$ is a quadratic function (degree 2) and the composite function $4 g(f(x))$ is also a quadratic expression $\left(3 x^2-32 x+72\right)$, $f(x)$ must be a linear function.

- Let $f(x)=a x+b$.

- Using $f(0)=-3: a(0)+b=-3 \Longrightarrow b=-3$.

- So, $f(x)=a x-3$.

First, find $g(f(x))$ by substituting $f(x)$ into $g(x)$ :

$$ g(f(x))=3(f(x))^2+2 f(x)-3 $$

Substitute this into the given equation $4 g(f(x))=3 x^2-32 x+72$ :

$$ 4\left[3(a x-3)^2+2(a x-3)-3\right]=3 x^2-32 x+72 $$

Solve for the Coefficient ' $a$ '

Expand the left side of the equation:

- $4\left[3\left(a^2 x^2-6 a x+9\right)+2 a x-6-3\right]=3 x^2-32 x+72$

- $4\left[3 a^2 x^2-18 a x+27+2 a x-9\right]=3 x^2-32 x+72$

- $4\left[3 a^2 x^2-16 a x+18\right]=3 x^2-32 x+72$

- $12 a^2 x^2-64 a x+72=3 x^2-32 x+72$

Compare the coefficients:

- For $x^2: 12 a^2=3 \Longrightarrow a^2=\frac{1}{4} \Longrightarrow a= \pm \frac{1}{2}$

- For $x$ : $-64 a=-32 \Longrightarrow a=\frac{32}{64}=\frac{1}{2}$ Thus, $f(x)=\frac{1}{2} x-3$. Calculate $f(g(2))$

Find $g(2)$

$$ g(2)=3(2)^2+2(2)-3=12+4-3=13 $$

Step B: Find $f(g(2))$ which is $f(13)$

$$ \begin{aligned} &f(13)=\frac{1}{2}(13)-3=6.5-3=3.5=\frac{7}{2} \end{aligned} $$

</details>

---

### Q27. (JEE MAIN 2026 · medium)

Let $f$ be a function such that $3 f(x)+2 f\left(\frac{m}{19 x}\right)=5 x, x \neq 0$, where $m=\sum\limits_{i=1}^9(i)^2$. Then $f(5)-f(2)$ is equal to

A. 36
B. 9
C. -9
D. 18

**Answer:** D

<details><summary>Solution</summary>

Given $m=\sum_{i=1}^9(i)^2=1^2+2^2+\cdots 9$

We know, $1^2+2^2+3^2+\cdots n^2=\frac{n(n+1)(2 n+1)}{6}$

so, $m=\frac{9 \times 10 \times 19}{6}=3 \times 5 \times 19=285$

Given equation

$$ 3 f(x)+2 f\left(\frac{m}{19 x}\right)=5 x, x \neq 0 $$

put $\mathrm{m}=285,3 f(x)+2 f\left(\frac{285}{19 x}\right)=5 x$

$$ 3 f(x)+2 f\left(\frac{15}{x}\right)=5 x-(1) $$

put $x=\frac{15}{x}$

$$ \begin{aligned} & 3 f\left(\frac{15}{x}\right)+2 f\left(\frac{15}{15 / x}\right)=5 \times \frac{15}{x} \\ & 3 f\left(\frac{15}{x}\right)+2 f(x)=\frac{75}{x}-(2) \end{aligned} $$

from (1) $f\left(\frac{15}{x}\right)=\frac{5 x-3 f(x)}{2}$ substitute in equation (2)

$$ \begin{aligned} & 3\left[\frac{5 x-3 f(x)}{2}\right]+2 f(x)=\frac{75}{x} \\ & 15 x-9 f(x)+4 f(x)=\frac{150}{x} \\ & 5 f(x)=15 x-\frac{150}{x} \\ & f(x)=3 x-\frac{30}{x} \end{aligned} $$

to find $f(5)-f(2)$

$$ \begin{aligned} & f(5)-f(2)=\left(3(5)-\frac{30}{5}\right)-\left(3 \times 2-\frac{30}{2}\right) \\ & =(15-6)-(6-15) \end{aligned} $$

= $9-(-9)=18$

</details>

---

### Q28. (JEE MAIN 2026 · medium)

Let $f(x)=[x]^2-[x+3]-3, x \in \mathbf{R}$, where [.] is the greatest integer funtion. Then

A. $f(x)=0$ for finitely many values of $x$
B. $f(x)<0$ only for $x \in[-1,3)$
C. $\int\limits_0^2 f(x) \mathrm{d} x=-6$
D. $f(x)>0$ only for $x \in[4, \infty)$

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} & \text { (3) } \Rightarrow f(x)=0 \Rightarrow[x]=3 \text { or }[x]=-2 \\ & \Rightarrow x \in[3,4) \cup[-2,-1) \Rightarrow f(x)=0 \text { has infinite solutions } \\ & f(x)=[x]^2-[x+3]-3 \\ & =\left[x^2\right]-[x]-6=([x]-3)([x]+2) \end{aligned} $$

$$ \begin{aligned} & (2) \Rightarrow \int_0^2 f(x) d x=\int_0^2\left([x]^2-[x]-6\right) d x \\ & \int_0^2 f(x) d x=\int_0^2\left([x]^2-[x]-6\right) d x=\int_0^2\left([x]^2-[x]\right) d x-12=-12 \\ & (4) \Rightarrow f(x)0 \Rightarrow[x]3 \Rightarrow x<-2 \text { or } x \geq 4 \Rightarrow x \in(-x,-2) 0[4, \infty] \end{aligned} $$

</details>

---

### Q29. (JEE MAIN 2026 · medium)

Let the domain of the function $f(x)=\log _3 \log _5\left(7-\log _2\left(x^2-10 x+85\right)\right)+\sin ^{-1}\left(\left|\frac{3 x-7}{17-x}\right|\right)$ be $(\alpha, \beta]$. Then $\alpha+\beta$ is equal to :

A. 12
B. 8
C. 10
D. 9

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & \text { let } x^2-10 x+85=\lambda \\ & \therefore \text { Domain for first term } \lambda>0 \ldots \ldots \ldots \ldots .(1) \\ & \& 7-\log _2 \lambda > 0 \Rightarrow \lambda  0 \Rightarrow \lambda From (A) \& (B), domain of function will be ( 3,6 ]

$$ \Rightarrow \alpha=3, \beta=6 \Rightarrow \alpha+\beta=9 $$

</details>

---

### Q30. (JEE MAIN 2026 · easy)

Let $f$ and $g$ be functions satisfying $f(x+y)=f(x) f(y), f(1)=7$ and $g(x+y)=g(x y), g(1)=1$, for all $x, y \in \mathbf{N}$. If $\sum\limits_{x=1}^{\mathrm{n}}\left(\frac{f(x)}{\mathrm{g}(x)}\right)=19607$, then n is equal to :

A. 6
B. 7
C. 4
D. 5

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & f(x+y)=f(x) \cdot f(y) \Rightarrow f(x)=a^x \\ & \left(\because f(1)=7 \Rightarrow a^1=7\right) \end{aligned} $$

So $f(x)=7^x$

Now

$$ g(x+y)=g(x y)(\text { put } y=1) \Rightarrow g(x+1)=g(x) $$

So $g(1)=g(2)=g(3)=\ldots \ldots \ldots=g(n)=1$

$$ \begin{aligned} & \text { Given } \sum_{x=1}^n \frac{f(x)}{g(x)}=19607 \\ & \sum_{x=1}^n \frac{7^x}{1}=19607 \Rightarrow 7\left(\frac{7^n-1}{7-1}\right)=19607 \\ & 7^n-1=\frac{6}{7} \times 19607 \\ & 7^n=16807 \Rightarrow n=5 \end{aligned} $$

</details>

---

### Q31. (JEE MAIN 2026 · hard)

If the domain of the function $f(x)=\sin ^{-1}\left(\frac{5-x}{3+2 x}\right)+\frac{1}{\log _e(10-x)}$ is $(-\infty, \alpha] \cup[\beta, \gamma)-\{\delta\}$, then $6(\alpha+\beta+\gamma+\delta)$ is equal to

A. 66
B. 68
C. 70
D. 67

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} & f(x)=\sin ^{-1}\left[\frac{5-x}{3+2 x}\right]+\frac{1}{\log _e(10-x)} \\ & -1 \leq \frac{5-x}{3+2 x} \leq 1 \\ & \frac{2-3 x}{3+2 x} \leq 0 \\ & (3 x-2)(2 x+3) \geq 0 \\ & (3 x-2)(2 x+3) \geq 0 x \in\left(-\infty,-\frac{3}{2}\right] \cup\left[\frac{2}{3}, \infty\right) \\ & \frac{8+x}{3+2 x} \geq 0 \\ & x \in(-\infty,-8] \cup\left[\frac{-3}{2}, \infty\right) \\ & x \in(-\infty,-8] \cup\left[\frac{2}{3}, 10\right)-\{9\}=6(\alpha+\beta+\gamma+\delta)=70 \end{aligned} $$

</details>

---

### Q32. (JEE ADVANCED 2026 · medium)

Let $\mathbb{N}$ denote the set of all positive integers. Consider the sets

$$ A=\{1,2,3,4,5\} \text { and } B=\{1,2,3,4,5,6,7\} . $$

Let $S$ be the set of all functions $f: A \rightarrow B$ such that $f(2) \neq 2$ and $f(4) \neq 4$. Consider the set $T=\left\{f \in S:\right.$ there exists a function $g: B \rightarrow \mathbb{N}$ such that $g(f(x))=2^x$ for all $\left.x \in A\right\}$.

Then the number of elements in the set $T$ is $\_\_\_\_$ .


**Answer:** 1860

<details><summary>Solution</summary>

From the condition $ g(f(x)) = 2^x $ for all $ x \in A $, we can see that if two different values of $ x $ had the same $ f(x) $, then $ g $ would have to assign the same value to two different powers of 2. This is not possible because each $ 2^x $ is unique. 

Therefore, $ f $ must be a **one-one (injective)** function from $ A $ to $ B $.

To find the total number of one-one functions from a set of 5 elements ($ A $) to a set of 7 elements ($ B $), we first choose any 5 elements from 7 and then arrange them. Hence,

$$ \text{Total one-one functions} = {}^7C_5 \times 5! = 21 \times 120 = 2520 $$

Now we subtract the functions that do not satisfy the given conditions: $ f(2) \neq 2 $ and $ f(4) \neq 4 $.

Functions where $ f(2)=2 $: choose images for remaining 4 elements of $ A $ from the remaining 6 elements of $ B $, and arrange them.

$$ {}^6C_4 \times 4! = 15 \times 24 = 360 $$

Similarly, functions where $ f(4)=4 $ are also $ 360 $ in number.

Functions where both $ f(2)=2 $ and $ f(4)=4 $: we choose images for the remaining 3 elements from the remaining 5 elements of $ B $, and arrange them.

$$ {}^5C_3 \times 3! = 10 \times 6 = 60 $$

By the principle of inclusion and exclusion:

$$ \text{Required number of functions} = 2520 - (360 + 360) + 60 = 1860 $$

</details>

---

### Q33. (JEE MAIN 2025 · medium)

Let **A** = {0, 1, 2, 3, 4, 5}. Let **R** be a relation on **A** defined by (x, y) ∈ **R** if and only if max{x, y} ∈ {3, 4}. Then among the statements

 (S_{1}): The number of elements in **R** is 18, and

 (S_{2}): The relation **R** is symmetric but neither reflexive nor transitive

A. both are false
B. only (S_{1}) is true
C. only (S_{2}) is true
D. both are true

**Answer:** C

<details><summary>Solution</summary>

To evaluate the relation $ R $ on the set $ A = \{0, 1, 2, 3, 4, 5\} $, we first need to understand the conditions for an element $(x, y)$ to be in $ R $. Specifically, $(x, y) \in R$ if and only if $\max\{x, y\} \in \{3, 4\}$.

Considering this, let's list the pairs:

For $\max\{x, y\} = 3$, the possible pairs are:

$(0, 3), (3, 0), (1, 3), (3, 1), (2, 3), (3, 2), (3, 3)$

For $\max\{x, y\} = 4$, the possible pairs are:

$(0, 4), (4, 0), (1, 4), (4, 1), (2, 4), (4, 2), (3, 4), (4, 3), (4, 4)$

Combining these, the set $ R $ consists of the following elements:

$  R = \{(0, 3), (3, 0), (1, 3), (3, 1), (2, 3), (3, 2), (3, 3), (0, 4), (4, 0), (1, 4), (4, 1), (2, 4), (4, 2), (3, 4), (4, 3), (4, 4)\}  $

This gives us a total of 16 elements in $ R $, not 18 as initially claimed in statement $ S_1 $.

Next, we analyze the properties of the relation $ R $:

**Reflexivity**: A relation is reflexive if $(x, x) \in R$ for all $ x \in A$. For example, $(0, 0), (1, 1), (2, 2)$ are not in $ R $, so $ R $ is not reflexive.

**Symmetry**: A relation is symmetric if whenever $(a, b) \in R$, then $(b, a) \in R$ as well. For all pairs $(x, y)$ listed, both $(x, y)$ and $(y, x)$ are present. Thus, $ R $ is symmetric.

**Transitivity**: A relation is transitive if whenever $(a, b) \in R$ and $(b, c) \in R$, then $(a, c) \in R$. An example where transitivity fails is $(0, 3)$ and $(3, 1)$ are in $ R $ but $(0, 1)$ is not in $ R$. Therefore, $ R $ is not transitive.

In conclusion, statement $ S_2 $ is correct as $ R $ is symmetric but neither reflexive nor transitive.

</details>

---

### Q34. (JEE MAIN 2025 · medium)

Let **A** = { ($\alpha, \beta$) $\in \mathbb{R} \times \mathbb{R}$ : |$\alpha$ - 1| $\leq 4$ and |$\beta$ - 5| $\leq 6$ } 

and **B** = { ($\alpha, \beta$) $\in \mathbb{R} \times \mathbb{R}$ : 16($\alpha$ - $2)^2 $+ 9($\beta$ - $6)^2$ $\leq 144$ }. 

Then

A. A $\subset$ B
B. B $\subset$ A
C. neither A $\subset$ B nor B $\subset$ A
D. $A \cup B=\{(x, y):-4 \leqslant x \leqslant 4,-1 \leqslant y \leqslant 11\}$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { A: }|x-1| \leq 4 \text { and }|y-5| \leq 6 \\
& \Rightarrow-4 \leq x-1 \leq 4 \Rightarrow-6 \leq y-5 \leq 6 \\
& \Rightarrow-3 \leq x \leq 5 \quad \Rightarrow-1 \leq y \leq 11 \\
& \text { B : } 16(x-2)^2+9(y-6)^2 \leq 144 \\
& \text { B : } \frac{(x-2)^2}{9}+\frac{(y-6)^2}{16} \leq 1
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9jgsjmf/ffe313a9-e2ee-4426-8fe2-2d1528961b20/ea3a6670-1a7f-11f0-b2bf-61e6e294e88a/file-jaoe38c1m9jgsjmg.png)

From Diagram $\mathrm{B} \subset \mathrm{A}$

</details>

---

### Q35. (JEE MAIN 2025 · medium)

Let $\mathrm{A}=\{-3,-2,-1,0,1,2,3\}$ and R be a relation on A defined by $x \mathrm{R} y$ if and only if $2 x-y \in\{0,1\}$. Let $l$ be the number of elements in $R$. Let $m$ and $n$ be the minimum number of elements required to be added in R to make it reflexive and symmetric relations, respectively. Then $l+\mathrm{m}+\mathrm{n}$ is equal to:

A. 17
B. 18
C. 15
D. 16

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& x R y \Leftrightarrow 2 x-y \in\{0,1\} \\
& \Rightarrow \quad y=2 x \text { or } y=2 x-1 \\
& A=\{-3,-2,-1,0,1,2,3\} \\
& \mathrm{R}=\{(-1,-2),(0,0),(1,2),(-1,-3),(0,-1),(1,1), \\
& (2,3)\} \\
& \Rightarrow \quad I=7
\end{aligned}\\
&\text { For } R \text { to be reflexive }(0,0),(1,1) \in R
\end{aligned}$$

But other $(a, a)$ such that $2 a-a \in\{0,1\}$

$$\Rightarrow \quad a \in\{0,1\}$$

5 other pairs needs to be added $\Rightarrow m=5$

$x R y \Rightarrow y R x$ to be symmetric

$(-1,-2) \Rightarrow(-2,-1)$

$(1,2) \Rightarrow(2,1)$

$(-1,-3) \Rightarrow(-3,-1)$

$(0,-1) \Rightarrow(-1,0)$

$(2,3) \Rightarrow(3,2) \Rightarrow 5$ needs to be added, $n=5$

$\Rightarrow \quad l+m+n=17$

</details>

---

### Q36. (JEE MAIN 2025 · hard)

Consider the sets $A=\left\{(x, y) \in \mathbb{R} \times \mathbb{R}: x^2+y^2=25\right\}, B=\left\{(x, y) \in \mathbb{R} \times \mathbb{R}: x^2+9 y^2=144\right\}$, $C=\left\{(x, y) \in \mathbb{Z} \times \mathbb{Z}: x^2+y^2 \leq 4\right\}$ and $D=A \cap B$. The total number of one-one functions from the set $D$ to the set $C$ is:

A. 15120
B. 18290
C. 17160
D. 19320

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& A=\left\{(x, y) \in R \times R: x^2+y^2=25\right\}, B=\{(x, y) \in \mathbb{R} \times \\
& \left.\mathbb{R}: x^2+9 y^2=144\right\} \\
& x^2+9 y^2-\left(x^2+y^2\right)=144-25 \\
& \text { Plug in } y^2=\frac{119}{8} \text { into either equation to find } x . \\
& x^2=25-\frac{119}{8} \\
& x^2=\frac{200-119}{8} \\
& x^2=\frac{81}{8} \\
& x= \pm \sqrt{\frac{81}{8}}, y= \pm \sqrt{\frac{119}{8}}
\end{aligned}$$

Now, $C=\left\{(x, y) \in \mathbb{Z} \times \mathbb{Z}: x^2+y^2 \leq 4\right\}$

Valid points are $(-2,0),(-1,-1),(-1,0),(-1,1)$, $(0,-2),(0,-1),(0,0),(0,1),(0,2),(1,-1),(1,0)$, $(1,1)$

$\therefore$ Total valid points in $C=13$

$\Rightarrow \quad$ There are 4 distinct real points in set $D$

$\therefore \quad$ The number of one-one functions from $D$ to $C$

$$\Rightarrow \quad 13 P_4 \Rightarrow \frac{13!}{(13-4)!}=\frac{13!}{9!}=17160$$

</details>

---

### Q37. (JEE MAIN 2025 · medium)

Let $A=\{-2,-1,0,1,2,3\}$. Let R be a relation on $A$ defined by $x \mathrm{R} y$ if and only if $y=\max \{x, 1\}$. Let $l$ be the number of elements in R . Let $m$ and $n$ be the minimum number of elements required to be added in R to make it reflexive and symmetric relations, respectively. Then $l+m+n$ is equal to

A. 11
B. 12
C. 14
D. 13

**Answer:** B

<details><summary>Solution</summary>

To solve the problem, we start by defining the set $A = \{-2, -1, 0, 1, 2, 3\}$ and the relation $R$ on set $A$, where an element $x$ is related to $y$ (written as $x \, R \, y$) if and only if $y = \max\{x, 1\}$.

This leads us to the following pairs in the relation $R$:

For $x = -2$, $y = \max\{-2, 1\} = 1$, so $(-2, 1)$ is in $R$.

For $x = -1$, $y = \max\{-1, 1\} = 1$, so $(-1, 1)$ is in $R$.

For $x = 0$, $y = \max\{0, 1\} = 1$, so $(0, 1)$ is in $R$.

For $x = 1$, $y = \max\{1, 1\} = 1$, so $(1, 1)$ is in $R$.

For $x = 2$, $y = \max\{2, 1\} = 2$, so $(2, 2)$ is in $R$.

For $x = 3$, $y = \max\{3, 1\} = 3$, so $(3, 3)$ is in $R$.

Thus, the relation $R$ consists of the pairs: $\{(-2, 1), (-1, 1), (0, 1), (1, 1), (2, 2), (3, 3)\}$, and there are $l = 6$ elements in $R$.

Making the Relation Reflexive

A relation is reflexive if every element in the set $A$ relates to itself. Therefore, the missing reflexive pairs are:

$(-2, -2)$

$(-1, -1)$

$(0, 0)$

Adding these three pairs will make the relation reflexive, so $m = 3$.

Making the Relation Symmetric

A relation is symmetric if whenever $(x, y)$ is in $R$, $(y, x)$ must also be in $R$. Therefore, the missing symmetric pairs are:

$(1, -2)$

$(1, -1)$

$(1, 0)$

Thus, we need to add these three pairs for symmetry, so $n = 3$.

Finally, we calculate the sum $l + m + n = 6 + 3 + 3 = 12$.

</details>

---

### Q38. (JEE MAIN 2025 · medium)

Let $\mathrm{A}=\{-3,-2,-1,0,1,2,3\}$. Let R be a relation on A defined by $x \mathrm{R} y$ if and only if $0 \leq x^2+2 y \leq 4$. Let $l$ be the number of elements in R and $m$ be the minimum number of elements required to be added in R to make it a reflexive relation. Then $l+m$ is equal to

A. 18
B. 20
C. 17
D. 19

**Answer:** A

<details><summary>Solution</summary>

The relation $ R $ is defined for the set $ \mathrm{A} = \{-3, -2, -1, 0, 1, 2, 3\} $ with the condition $ 0 \leq x^2 + 2y \leq 4 $. Let's determine the pairs $(x, y)$ that satisfy this condition.

**For $ y = -3 $:**

Solving $ x^2 + 2(-3) \leq 4 $, we find $ x = \{3, -3\} $.

**For $ y = -2 $:**

Solving $ x^2 + 2(-2) \leq 4 $, we find $ x = \{-2, 2\} $.

**For $ y = -1 $:**

Solving $ x^2 + 2(-1) \leq 4 $, we find $ x = \{-2, 2\} $.

**For $ y = 0 $:**

Solving $ x^2 + 0 \leq 4 $, we find $ x = \{-2, -1, 0, 1, 2\} $.

**For $ y = 1 $:**

Solving $ x^2 + 2(1) \leq 4 $, we find $ x = \{-1, 0, 1\} $.

**For $ y = 2 $:**

Solving $ x^2 + 2(2) \leq 4 $, we find $ x = \{0\} $.

The relation $ R $ consists of the following pairs:

$ R = \{(3, -3), (-3, -3), (-2, -2), (2, -2), (-2, -1), (2, -1), (-2, 0), (-1, 0), (0, 0), (1, 0), (2, 0), (-1, 1), (0, 1), (1, 1), (0, 2)\} $

Currently, $ R $ has $ l = 15 $ elements. To make $ R $ reflexive, it must include all pairs $(x, x)$ for every $ x \in \mathrm{A} $. We identify the missing reflexive pairs $(-1, -1)$, $(2, 2)$, and $(3, 3)$, which are required to satisfy reflexivity.

Thus, $ m = 3 $ more elements are needed. Therefore, the total $ l + m = 15 + 3 = 18 $.

</details>

---

### Q39. (JEE MAIN 2025 · hard)

Let $A=\{1,2,3, \ldots ., 100\}$ and $R$ be a relation on $A$ such that $R=\{(a, b): a=2 b+1\}$. Let $\left(a_1\right.$, $\left.a_2\right),\left(a_2, a_3\right),\left(a_3, a_4\right), \ldots .,\left(a_k, a_{k+1}\right)$ be a sequence of $k$ elements of $R$ such that the second entry of an ordered pair is equal to the first entry of the next ordered pair. Then the largest integer k , for which such a sequence exists, is equal to :

A. 6
B. 8
C. 7
D. 5

**Answer:** D

<details><summary>Solution</summary>

The relation $ R $ is defined on the set $ A = \{1, 2, 3, \ldots, 100\} $ such that $ R = \{(a, b): a = 2b + 1\} $. We need to find the largest integer $ k $ for which there exists a sequence of $ k $ ordered pairs from $ R $ where the second element of each pair is the first element of the next pair.

The sequence in terms of $ k $ is:

$ (a_1, a_2), (a_2, a_3), \ldots, (a_k, a_{k+1}) $

Here, each $ a_i $ satisfies the equation $ a_i = 2a_{i+1} + 1 $. Consequently, $ a_1 = 2a_2 + 1 $, making $ a_1 $ an odd number.

Let's examine the pattern:

$ a_2 = 2a_3 + 1 $, implying $ a_1 = 2(2a_3 + 1) + 1 = 4a_3 + 3 $.

$ a_3 = 2a_4 + 1 $, leading to $ a_1 = 4(2a_4 + 1) + 3 = 8a_4 + 7 $.

Continuing this pattern, we find:

$ a_k = 2a_{k+1} + 1 \implies a_1 = 2^k \cdot a_{k+1} + (2^k - 1) $

where $ a_{k+1} $ needs to be in set $ A $. This implies:

$ a_{k+1} = \frac{a_1 + 1 - 2^k}{2^k} $

Thus, $ 2^k \mid (a_1 + 1) $. The task is to find the highest $ k $ where $ 2^k $ divides any $ e_i $ in $ \{2, \ldots, 101\} $.

The largest power of 2 that divides an element within this range determines $ k $.

After computation, we find that $ k $ can be a maximum of 6 because $ 2^6 = 64 $ divides $ 95 + 1 = 96 $, but $ 2^7 = 128 $ does not divide any $ e_i $ for $ e_i \in A $. Therefore, the maximum $ k $ is 6.

The sequence corresponding to this maximum $ k $ is:

$ (95, 47), (47, 23), (23, 11), (11, 5), (5, 2) $

</details>

---

### Q40. (JEE MAIN 2025 · medium)

Let A be the set of all functions $f: \mathbf{Z} \rightarrow \mathbf{Z}$ and R be a relation on A such that $\mathrm{R}=\{(\mathrm{f}, \mathrm{g}): f(0)=\mathrm{g}(1)$ and $f(1)=\mathrm{g}(0)\}$. Then R is :

A. Symmetric and transitive but not reflective
B. Symmetric but neither reflective nor transitive
C. Transitive but neither reflexive nor symmetric
D. Reflexive but neither symmetric nor transitive

**Answer:** B

<details><summary>Solution</summary>

For $R$ to be reflexive, $(f, f)$ must be in $R$.

The means $f(0)=f(1)$ and $f(1)=f(0)$ must be true for all $f$.

But $f(0) \neq f(1)$ always

Therefore, $R$ is not reflexive

If $(f, g) \in R$, then $f(0)=g(1)$ and $f(1)=g(0)$

$$\begin{aligned}
& \because \quad f(0)=g(1) \Rightarrow g(1)=f(0) \\
& \text { and } f(1)=g(0) \Rightarrow g(0)=f(1)
\end{aligned}$$

$R$ is symmetric

If $(f, g) \in R$ and $(g, h) \in \mathrm{R}$, then $f(0)=g(1)$, $f(1)=g(0), g(0)=n(1) \& g(1)=h(0)$

Since, $f(0)=g(1)$ and $g(1)=h(0)$, then $f(0)$ is not necessarily equal to $h(0)$.

Therefore, $R$ is not transitive.

$\therefore \quad$ The relation $R$ is symmetric but not reflexive or transitive.

</details>

---

### Q41. (JEE MAIN 2025 · medium)

Let $\mathrm{S}=\mathbf{N} \cup\{0\}$. Define a relation R from S to $\mathbf{R}$ by :

$$ \mathrm{R}=\left\{(x, y): \log _{\mathrm{e}} y=x \log _{\mathrm{e}}\left(\frac{2}{5}\right), x \in \mathrm{~S}, y \in \mathbf{R}\right\} . $$

Then, the sum of all the elements in the range of $R$ is equal to :

A. $\frac{3}{2}$
B. $\frac{10}{9}$
C. $\frac{5}{2}$
D. $\frac{5}{3}$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& S=\{0,1,2,3 \ldots . .\} \\
& \log _{\mathrm{e}} \mathrm{y}=\log _{\mathrm{e}}\left(\frac{2}{5}\right) \\
& \Rightarrow \mathrm{y}=\left(\frac{2}{5}\right)^{\mathrm{x}}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m70m8u9u/aeed2128-8bc2-40da-a605-1231e6820cb4/e9f36220-e889-11ef-8e20-719b16a10be7/file-jaoe38c1m70m8u9v.png)

Required

$$\text { Sum }=1+\left(\frac{2}{5}\right)^1+\left(\frac{2}{5}\right)^2+\left(\frac{2}{5}\right)^3+\ldots . .-=\frac{1}{1-\frac{2}{5}}=\frac{5}{3}$$

</details>

---

### Q42. (JEE MAIN 2025 · medium)

Define a relation R on the interval $ \left[0, \frac{\pi}{2}\right) $ by $ x $ R $ y $ if and only if $ \sec^2x - \tan^2y = 1 $. Then R is :

A. both reflexive and symmetric but not transitive
B. both reflexive and transitive but not symmetric
C. reflexive but neither symmetric not transitive
D. an equivalence relation

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \sec ^2 x-\tan ^2 x=1 \quad(\text { on replacing } y \text { with } x) \\
& \Rightarrow \text { Reflexive } \\
& \sec ^2 x-\tan ^2 y=1 \\
& \Rightarrow 1+\tan ^2 x+1-\sec ^2 y=1 \\
& \Rightarrow \sec ^2 y-\tan ^2 x=1 \\
& \Rightarrow \operatorname{symmetric} \\
& \sec ^2 x-\tan ^2 y=1 \\
& \sec ^2 y-\tan ^2 z=1
\end{aligned}$$

Adding both

$$\begin{aligned}
& \Rightarrow \sec ^2 x-\tan ^2 y+\sec ^2 y-\tan ^2 z=1+1 \\
& \sec ^2 x+1-\tan ^2 z=2 \\
& \sec ^2 x-\tan ^2 z=1 \\
& \Rightarrow \text { Transitive }
\end{aligned}$$

hence equivalence relation

</details>

---

### Q43. (JEE MAIN 2025 · easy)

The relation $R=\{(x, y): x, y \in \mathbb{Z}$ and $x+y$ is even $\}$ is:

A. reflexive and transitive but not symmetric
B. reflexive and symmetric but not transitive
C. an equivalence relation
D. symmetric and transitive but not reflexive

**Answer:** C

<details><summary>Solution</summary>

$R=\{(x, y): x, y \in z$ and $x+y$ is even $\}$

reflexive $x+x=2 x$ even

symmetric of $x+y$ is even, then $(y+x)$ is also even

transitive of $\mathrm{x}+\mathrm{y}$ is even $\& \mathrm{y}+\mathrm{z}$ is even then $x+z$ is also even

So, relation is an equivalence relation.

</details>

---

### Q44. (JEE MAIN 2025 · hard)

Let $\mathrm{A}=\left\{x \in(0, \pi)-\left\{\frac{\pi}{2}\right\}: \log _{(2  /\pi)}|\sin x|+\log _{(2  / \pi)}|\cos x|=2\right\}$ and $\mathrm{B}=\{x \geqslant 0: \sqrt{x}(\sqrt{x}-4)-3|\sqrt{x}-2|+6=0\}$. Then $\mathrm{n}(\mathrm{A} \cup \mathrm{B})$ is equal to :

A. 4
B. 8
C. 6
D. 2

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{A}: \log _{2 /\pi}|\sin \mathrm{x}|+\log _{2 /\pi}|\cos \mathrm{x}|=2 \\
& \Rightarrow \log _{2 /\pi}(|\sin \mathrm{x} \cdot \cos \mathrm{x}|)=2 \\
& \Rightarrow|\sin 2 \mathrm{x}|=\frac{8}{\pi^2}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7c1k0n0/fefa6aa1-2afc-4b3f-979a-af5d46243752/68d977c0-eed2-11ef-81d9-610d814056f7/file-jaoe38c1m7c1k0n1.png)

Number of solution 4

B : let $\sqrt{\mathrm{x}}=\mathrm{t}<2$

Then $\sqrt{\mathrm{x}}(\sqrt{\mathrm{x}}-4)+3(\sqrt{\mathrm{x}}-2)+6=0$

$$\begin{aligned}
& \Rightarrow \mathrm{t}^2-4 \mathrm{t}+3 \mathrm{t}-6+6=0 \\
& \Rightarrow \mathrm{t}^2-\mathrm{t}=0, \mathrm{t}=0, \mathrm{t}=1 \\
& \mathrm{x}=0, \mathrm{x}=1
\end{aligned}$$

again let $\sqrt{x}=t>2$

then $\mathrm{t}^2-4 \mathrm{t}-3 \mathrm{t}+6+6=0$

$$\begin{aligned}
& \Rightarrow t^2-7 \mathrm{t}+12=0 \\
& \Rightarrow \mathrm{t}=3,4 \\
& \mathrm{x}=9,16
\end{aligned}$$

Total number of solutions

$$\mathrm{n}(\mathrm{~A} \cup \mathrm{~B})=4+4=8$$

</details>

---

### Q45. (JEE MAIN 2025 · medium)

Let $\mathrm{X}=\mathbf{R} \times \mathbf{R}$. Define a relation R on X as :

$$\left(a_1, b_1\right) R\left(a_2, b_2\right) \Leftrightarrow b_1=b_2$$

Statement I: $\quad \mathrm{R}$ is an equivalence relation.

Statement II : For some $(\mathrm{a}, \mathrm{b}) \in \mathrm{X}$, the $\operatorname{set} \mathrm{S}=\{(x, y) \in \mathrm{X}:(x, y) \mathrm{R}(\mathrm{a}, \mathrm{b})\}$ represents a line parallel to $y=x$.

In the light of the above statements, choose the correct answer from the options given below :

A. Both Statement I and Statement II are true
B. Statement I is true but Statement II is false
C. Both Statement I and Statement II are false
D. Statement I is false but Statement II is true

**Answer:** B

<details><summary>Solution</summary>

Statement - I :

Reflexive : $\left(a_1, b_1\right) R\left(a_1, b_1\right) \Rightarrow b_1=b_1 \quad$ True

$\left.\begin{array}{rl}\text { Symmetric : } & \left(\mathrm{a}_1, \mathrm{~b}_1\right) \mathrm{R}\left(\mathrm{a}_2, \mathrm{~b}_2\right) \Rightarrow \mathrm{b}_1=\mathrm{b}_2 \\ & \left(\mathrm{a}_2, \mathrm{~b}_2\right) \mathrm{R}\left(\mathrm{a}_1, \mathrm{~b}_1\right) \Rightarrow \mathrm{b}_2=\mathrm{b}_1\end{array}\right\}$ True

$\left.\begin{array}{ll}\text { Transitive: } & \left(a_1, b_1\right) R\left(a_2, b_2\right) \Rightarrow b_1=b_2 \\ & \&\left(a_2, b_2\right) R\left(a_3, b_3\right) b_2=b_3\end{array}\right\} b_1=b_3$

$$\Rightarrow\left(\mathrm{a}_1, \mathrm{~b}_1\right) \mathrm{R}\left(\mathrm{a}_3 \cdot \mathrm{~b}_3\right) \Rightarrow \text { True }$$

Hence Relation $R$ is an equivence relation Statement-I is true.

For statement - II $\Rightarrow \mathrm{y}=\mathrm{b}$ so False

</details>

---

### Q46. (JEE MAIN 2025 · medium)

Let $\mathrm{A}=\{(x, y) \in \mathbf{R} \times \mathbf{R}:|x+y| \geqslant 3\}$ and $\mathrm{B}=\{(x, y) \in \mathbf{R} \times \mathbf{R}:|x|+|y| \leq 3\}$.
If $\mathrm{C}=\{(x, y) \in \mathrm{A} \cap \mathrm{B}: x=0$ or $y=0\}$, then $\sum_{(x, y) \in \mathrm{C}}|x+y|$ is :

A. 18
B. 24
C. 15
D. 12

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7j60oli/2fba6627-d284-44f6-9fe1-a1e3238792f5/595d9260-f2bd-11ef-839d-2d40708f8cbd/file-jaoe38c1m7j60olj.png)

$$\begin{aligned}
& \mathrm{C}=\{(3,0),(-3,0),(0,3),(0,-3)\} \\
& \Sigma|\mathrm{x}+\mathrm{y}|=12
\end{aligned}$$

</details>

---

### Q47. (JEE MAIN 2025 · medium)

Let $\mathrm{R}=\{(1,2),(2,3),(3,3)\}$ be a relation defined on the set $\{1,2,3,4\}$. Then the minimum number of elements, needed to be added in R so that R becomes an equivalence relation, is:

A. 9
B. 8
C. 7
D. 10

**Answer:** C

<details><summary>Solution</summary>

$$\mathrm{A}=\{1,2,3,4\}$$

For relation to be reflexive

$$\mathrm{R}=\{(1,2),(2,3),(3,3)\}$$

Minimum elements added will be

$$\begin{aligned}
& (1,1),(2,2),(4,4)(2,1)(3,2)(3,2)(3,1)(1,3) \\
& \therefore \text { Minimum number of elements }=7
\end{aligned}$$

</details>

---

### Q48. (JEE MAIN 2025 · medium)

Let $A=\{1,2,3, \ldots, 10\}$ and $B=\left\{\frac{m}{n}: m, n \in A, m< n\right.$ and $\left.\operatorname{gcd}(m, n)=1\right\}$. Then $n(B)$ is equal to :

A. 29
B. 31
C. 37
D. 36

**Answer:** B

<details><summary>Solution</summary>

To find the number of elements in set $ B$, we consider pairs $\left(\frac{m}{n}\right)$ where $ m, n \in A $ with $ m Here's the breakdown for each possible $ m $:

**For $ m = 1 $:**  

Possible values for $ n $ are $ 2, 3, 4, 5, 6, 7, 8, 9, 10 $.  

Total pairs: $ 9 $.

**For $ m = 2 $:**  

Possible values for $ n $ are $ 3, 5, 7, 9 $ (since these have $\text{gcd}(2, n) = 1$).  

Total pairs: $ 4 $.

**For $ m = 3 $:**  

Possible values for $ n $ are $ 4, 5, 7, 8, 10 $.  

Total pairs: $ 5 $.

**For $ m = 4 $:**  

Possible values for $ n $ are $ 5, 7, 9 $.  

Total pairs: $ 3 $.

**For $ m = 5 $:**  

Possible values for $ n $ are $ 6, 7, 8, 9 $.  

Total pairs: $ 4 $.

**For $ m = 6 $:**  

Possible value for $ n $ is $ 7 $.  

Total pairs: $ 1 $.

**For $ m = 7 $:**  

Possible values for $ n $ are $ 8, 9, 10 $.  

Total pairs: $ 3 $.

**For $ m = 8 $:**  

Possible value for $ n $ is $ 9 $.  

Total pairs: $ 1 $.

**For $ m = 9 $:**  

Possible value for $ n $ is $ 10 $.  

Total pairs: $ 1 $.

Adding all these up, the total number of elements in set $ B $ is:

$ 9 + 4 + 5 + 3 + 4 + 1 + 3 + 1 + 1 = 31 $

</details>

---

### Q49. (JEE MAIN 2025 · medium)

The number of non-empty equivalence relations on the set $\{1,2,3\}$ is :

A. 7
B. 4
C. 5
D. 6

**Answer:** C

<details><summary>Solution</summary>

An equivalence relation on a finite set is uniquely determined by its partition into equivalence classes. Hence, counting the number of equivalence relations on a set is equivalent to counting the number of ways to partition that set.

Step: Counting partitions of $\{1,2,3\}$

We want all possible ways to split the set $\{1,2,3\}$ into nonempty subsets (its “blocks”).

**3 blocks (each element in its own block)**  

$    \{\{1\}, \{2\}, \{3\}\}.    $

**2 blocks**  

$\{\{1,2\}, \{3\}\}$  

$\{\{1,3\}, \{2\}\}$  

$\{\{2,3\}, \{1\}\}$

**1 block** (all elements together)  

$    \{\{1,2,3\}\}.    $

Counting these, there are a total of **5** distinct partitions, and thus **5** equivalence relations on the set $\{1,2,3\}$. 

All equivalence relations are automatically nonempty (they include at least $(1,1), (2,2), (3,3)$ because they are reflexive), so the answer to “the number of nonempty equivalence relations” is also **5**.

**Answer: Option C (5)**

</details>

---

### Q50. (JEE MAIN 2025 · hard)

The number of relations on the set $A=\{1,2,3\}$, containing at most 6 elements including $(1,2)$, which are reflexive and transitive but not symmetric, is __________.


**Answer:** 6

<details><summary>Solution</summary>

Since relation needs to be reflexive the ordered pairs $(1,1),(2,2),(3,3)$ need to be there and $(1,2)$ is also to be included.

Let's call $R_0=\{(1,1),(2,2),(3,3),(1,2)\}$ the base relation.

$\because A \times A$ contain $3 \times 3=9$ ordered pairs, remaining 5 ordered are

$$2,1),(1,3),(3,1),(2,3),(3,2)$$

We have to add at most two ordered pairs to $R_0$ such that resulting relation is reflexive, transitive but not symmetric.

Following are the only possibilities.

$$R=R_0 U\{(1,3)\}$$

OR $R_0 U\{(3,2)\}$

OR $R_0 U\{(1,3),(3,1)\}$

OR $R_0 U\{(1,3),(3,2)\}$

OR $R_0 U\{(3,1),(3,2)\}$

</details>

---

### Q51. (JEE MAIN 2025 · easy)

For $n \geq 2$, let $S_n$ denote the set of all subsets of $\{1,2, \ldots, n\}$ with no two consecutive numbers. For example $\{1,3,5\} \in S_6$, but $\{1,2,4\} \notin S_6$. Then $n\left(S_5\right)$ is equal to ________


**Answer:** 13

<details><summary>Solution</summary>

To find $ n(S_5) $, which is the number of subsets of $\{1, 2, 3, 4, 5\}$ with no consecutive numbers, we start by enumerating these subsets.

Let's denote the set $\{1, 2, 3, 4, 5\}$ as $A$. The subsets of $A$ that meet the criteria are:

The empty set: $\{\}$

Single-element sets: $\{1\}$, $\{2\}$, $\{3\}$, $\{4\}$, $\{5\}$

Two-element sets with no consecutive numbers: $\{1, 3\}$, $\{1, 4\}$, $\{1, 5\}$, $\{2, 4\}$, $\{2, 5\}$, $\{3, 5\}$

Three-element set with no consecutive numbers: $\{1, 3, 5\}$

Counting these subsets, we have:

1 subset with zero elements

5 subsets with one element

6 subsets with two elements

1 subset with three elements

Adding these counts, there are $1 + 5 + 6 + 1 = 13$ subsets in total.

Thus, $ n(S_5) = 13 $.

</details>

---

### Q52. (JEE MAIN 2025 · medium)

Let $S=\left\{p_1, p_2 \ldots, p_{10}\right\}$ be the set of first ten prime numbers. Let $A=S \cup P$, where $P$ is the set of all possible products of distinct elements of $S$. Then the number of all ordered pairs $(x, y), x \in S$, $y \in A$, such that $x$ divides $y$, is ________ .


**Answer:** 5120

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Let } \frac{\mathrm{y}}{\mathrm{x}}=\lambda \\
& \mathrm{y}=\lambda \mathrm{x} \\
& =10 \times\left({ }^9 \mathrm{C}_0+{ }^9 \mathrm{C}_1+{ }^9 \mathrm{C}_2+{ }^9 \mathrm{C}_3+\ldots .+{ }^9 \mathrm{C}_9\right) \\
& =10 \times\left(2^9\right) \\
& 10 \times 512 \\
& 5120
\end{aligned}$$

</details>

---

### Q53. (JEE MAIN 2025 · medium)

Let $A=\{1,2,3\}$. The number of relations on $A$, containing $(1,2)$ and $(2,3)$, which are reflexive and transitive but not symmetric, is _________.


**Answer:** 3

<details><summary>Solution</summary>

Transitivity

$$(1,2) \in \mathrm{R},(2,3) \in \mathrm{R} \Rightarrow(1,3) \in \mathrm{R}$$

For reflexive $(1,1),(2,2)(3,3) \in R$

Now $(2,1),(3,2),(3,1)$

$(3,1)$ cannot be taken

(1) $(2,1)$ taken and $(3,2)$ not taken

(2) $(3,2)$ taken and $(2,1)$ not taken

(3) Both not taken

therefore 3 relations are possible.

</details>

---

### Q54. (JEE MAIN 2025 · medium)

Let the domain of the function $f(x)=\cos ^{-1}\left(\frac{4 x+5}{3 x-7}\right)$ be $[\alpha, \beta]$ and the domain of $g(x)=\log _2\left(2-6 \log _{27}(2 x+5)\right)$ be $(\gamma, \delta)$.

Then $|7(\alpha+\beta)+4(\gamma+\delta)|$ is equal to ______________.


**Answer:** 96

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\cos ^{-1}\left(\frac{4 x+5}{3 x-7}\right) \\
& \Rightarrow-1 \leq\left(\frac{4 x+5}{3 x-7}\right) \leq 1 \\
& \left(\frac{4 x+5}{3 x-7}\right) \geq-1 \\
& \frac{4 x+5+3 x-7}{3 x-7} \geq 0 \\
& \Rightarrow \frac{7 x-2}{3 x-7} \geq 0
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9h0zwz3/b4b71195-d051-450c-95fd-4a437897d995/93d743f0-1928-11f0-aa66-05ee025e30bb/file-jaoe38c1m9h0zwz4.png)

$$\begin{aligned}
& x \in\left(-\infty, \frac{2}{7}\right] \cup\left(\frac{7}{3}, \infty\right) \\
& \& \frac{4 x+5}{3 x-7} \leq 1 \Rightarrow \frac{x+12}{3 x-7} \leq 0
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9h10zei/7fa06ba8-5ec6-4331-8223-962b65ed1efd/b18699a0-1928-11f0-aa66-05ee025e30bb/file-jaoe38c1m9h10zej.png)

$\therefore$ Domain of $\mathrm{f}(\mathrm{x})$ is

$$\left[-12, \frac{2}{7}\right] \alpha=-12, \beta=\frac{2}{7}$$

$$g(x)=\log _2\left(2-6 \log _{27}(2 x+5)\right)$$

Domain

$$2-6 \log _{27}(2 x+5)>0$$

$$\begin{array}{ll}
\Rightarrow & 6 \log _{27}(2 \mathrm{x}+5)<2 \\
\Rightarrow & \log _{27}(2 \mathrm{x}+5)<\frac{1}{3} \\
\Rightarrow & 2 \mathrm{x}+5<3 \\
\Rightarrow & \mathrm{x}<-1
\end{array}$$

$\& 2 x+5>0 \Rightarrow x>-\frac{5}{2}$

Domain is $\mathrm{x} \in\left(-\frac{5}{2},-1\right)$

$$\begin{aligned}
&\gamma=-\frac{5}{2}, \delta=-1\\
&\begin{aligned}
& |7(\alpha+\beta)+4(\gamma+\delta)|=\left\lvert\, 7\left(\left.-12+\frac{2}{7}+4\left(-\frac{5}{2}-1\right) \right\rvert\,\right.\right. \\
& |-82-14|=96
\end{aligned}
\end{aligned}$$

</details>

---

### Q55. (JEE MAIN 2025 · medium)

If the range of the function $ f(x) = \frac{5-x}{x^2 - 3x + 2} , \ x \neq 1, 2, $ is $ (-\infty , \alpha] \cup [\beta, \infty) $, then $ \alpha^2 + \beta^2 $ is equal to :

A. 188
B. 192
C. 190
D. 194

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& y=\frac{5-x}{x^2-3 x+2} \\
& y x^2-3 x y+2 y+x-5=0 \\
& y z^2+(-3 y+1) x+(2 y-5)=0
\end{aligned}$$

Case I : If $y=0$ (Accepted)

$$\Rightarrow x=5$$

Case II : If $y \neq 0$

$$\begin{aligned}
& \mathrm{D} \geq 0 \\
& (-3 y+1)^2-4(y)(2 y-5) \geq 0 \\
& 9 y^2+1-6 y-8 y^2+20 y \geq 0 \\
& y^2+14 y+1 \geq 0 \\
& (y+7)^2-48 \geq 0 \\
& |y+7| \geq 4 \sqrt{3} \\
& \Rightarrow y+7 \geq 4 \sqrt{3} \text { or } \mathrm{y}+7 \leq-4 \sqrt{3} \\
& \Rightarrow \mathrm{y} \geq 4 \sqrt{3}-7 \text { or } \mathrm{y} \leq-4 \sqrt{3}-7
\end{aligned}$$

From Case I and Case II

$$y \in(-\infty,-4 \sqrt{3}-7] \cup[4 \sqrt{3}-7, \infty)$$

$$\begin{aligned}
& \text { So } \alpha=-4 \sqrt{3}-7 \\
& \quad \beta=4 \sqrt{3}-7 \\
& \begin{aligned}
\Rightarrow a^2+b^2 & =(-4 \sqrt{3}-7)^2+(4 \sqrt{3}-7)^2 \\
& =2(48+49) \\
& =194
\end{aligned}
\end{aligned}$$

</details>

---

### Q56. (JEE MAIN 2025 · medium)

Let the domains of the functions $f(x)=\log _4 \log _3 \log _7\left(8-\log _2\left(x^2+4 x+5\right)\right)$ and $\mathrm{g}(x)=\sin ^{-1}\left(\frac{7 x+10}{x-2}\right)$ be $(\alpha, \beta)$ and $[\gamma, \delta]$, respectively. Then $\alpha^2+\beta^2+\gamma^2+\delta^2$ is equal to :

A. 15
B. 13
C. 16
D. 14

**Answer:** A

<details><summary>Solution</summary>

$f(x)=\log _4\left(\log _3\left(\log _7\left(8-\log _2\left(x^2+4 x+5\right)\right)\right)\right.$

$$\begin{aligned}
& \log _3\left(\log _1\left(8-\log _2\left(x^2+4 x+5\right)\right)\right)>0 \\
& \log _7\left(8-\log _2\left(x^2+4 x+5\right)\right)>1 \\
& 8-\log _2\left(x^2+4 x+5\right)>7 \\
& -\log _2\left(x^2+4 x+5\right)>-1 \\
& \log _2\left(x^2+4 x+5\right)<1 \\
& x^2+4 x+5<2 \\
& x^2+4 x+3<0 \\
& \Rightarrow(x+3)(x+1)<0 \quad \ldots(1) \\
& \log _7\left(8-\log _2\left(x^2+4 x+5\right)\right)>0 \\
& 8-\log _2\left(x^2+4 x+5\right)>1 \\
& \log _2\left(x^2+4 x+5\right)<9 \\
& x^2+4 x+5<2^9 \\
& x^2+4 x+5<512 \\
& \Rightarrow x^2+4 x-507<0 \\
& \Rightarrow x=-4 \pm \sqrt{16+2028}
\end{aligned}$$

$$\begin{aligned}
& x=\frac{-4 \pm \sqrt{2044}}{2} \quad\text{..... (2)}\\
& \Rightarrow\left(x-\left(\frac{-4+\sqrt{2044}}{2}\right)\right)\left(x-\left(\frac{-4-\sqrt{2044}}{2}\right)\right)<0 \\
& x^2+4 x+5>0 \\
& D>0 \\
& x \in R \\
& \text { Also, } 8-\log _2\left(x^2+4 x+5\right)>0 \\
& \log _2\left(x^2+4 x+5\right)<8 \\
& x^2+4 x+5<256 \\
& \Rightarrow x^2+4 x-251<0 \\
& \Rightarrow x=-4 \pm \sqrt{16+1004} \\
& \Rightarrow x=\frac{-4 \pm \sqrt{1020}}{2}
\end{aligned}$$

$$\begin{aligned}
&\Rightarrow\left(x-\left(\frac{-4+\sqrt{1020}}{2}\right)\right)\left(x-\left(\frac{-4-\sqrt{1020}}{2}\right)\right)<0\\
&\therefore \text { Intersection of (1), (2) and (3) }
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9ru2ml3/68caf361-57a0-47fe-8fb3-a58e292befc5/1e7bb580-1f1a-11f0-9588-0d31893f02ea/file-jaoe38c1m9ru2ml4.png)

$$\begin{aligned}
& \therefore x \in(-3,-1) \\
& -1 \leq \frac{7 x+10}{x-2} \leq 1 \\
& \Rightarrow x \in[-2,-1] \\
& \therefore \alpha^2+\beta^2+\gamma^2+\delta^2=(-3)^2+(-1)^2+(-2)^{-2}+(-1)^2 \\
& =9+1+4+1 \\
& =15
\end{aligned}$$

</details>

---

### Q57. (JEE MAIN 2025 · hard)

Let $f, g:(1, \infty) \rightarrow \mathbb{R}$ be defined as $f(x)=\frac{2 x+3}{5 x+2}$ and $g(x)=\frac{2-3 x}{1-x}$. If the range of the function fog: $[2,4] \rightarrow \mathbb{R}$ is $[\alpha, \beta]$, then $\frac{1}{\beta-\alpha}$ is equal to

A. 56
B. 2
C. 29
D. 68

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& g(2)=4, g(4)=\frac{10}{3} \\
& f \text { is decreasing in }\left(\frac{10}{3}, 4\right) \\
& \therefore \quad \alpha=f(4)=\frac{1}{2} \\
& \beta=f\left(\frac{10}{3}\right)=\frac{29}{56} \\
& \frac{1}{\beta-\alpha}=\frac{1}{\frac{29}{56}-\frac{1}{2}}=56
\end{aligned}$$

</details>

---

### Q58. (JEE MAIN 2025 · medium)

Let $f$ be a function such that $f(x)+3 f\left(\frac{24}{x}\right)=4 x, x \neq 0$. Then $f(3)+f(8)$ is equal to

A. 13
B. 11
C. 10
D. 12

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)+3 f\left(\frac{24}{x}\right)=4 x, x \neq 0 \quad \ldots(1)\\
& \text { replace } x \text { by } \frac{24}{x} \\
& f\left(\frac{24}{x}\right)+3 f\left(\frac{24}{24}\right)=4\left(\frac{24}{x}\right)=\frac{96}{x} \quad \ldots(2) \\
& 3 \times(2)-(1) \\
& \Rightarrow 8 f(x)=\frac{96.3}{x}-4 x \Rightarrow f(x)=\frac{36}{x}-\frac{x}{2} \\
& f(3)+f(8)=\left(12-\frac{3}{2}\right)+\left(\frac{36}{8}-4\right)
\end{aligned}$$

$=8+\frac{36}{8}-\frac{12}{8}=11$

</details>

---

### Q59. (JEE MAIN 2025 · medium)

If the domain of the function $f(x)=\log _7\left(1-\log _4\left(x^2-9 x+18\right)\right)$ is $(\alpha, \beta) \cup(\gamma, o)$, then $\alpha+\beta+\gamma+\hat{o}$ is equal to

A. 17
B. 15
C. 16
D. 18

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& 1-\log _4\left(x^2-9 x+18\right)>0 \\
& \log _4\left(x^2-9 x+18\right)<1 \\
& x^2-9 x+18<4 \\
& x^2-9 x+14<0 \\
& x \in(2,7) \\
& x^2-9 x+18>0 \\
& x \in(-\infty, 3) \cup(6, \infty)
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9z86fxm/15bd262e-33e2-4e2e-9ebe-ec599dc4489a/c4ef48a0-232a-11f0-99e8-5f2c09d57200/file-jaoe38c1m9z86fxn.png)

$$\begin{aligned}
& x \in(2,3) \cup(6,7) \\
& \alpha+\beta+\gamma+\delta=18
\end{aligned}$$

</details>

---

### Q60. (JEE MAIN 2025 · medium)

$$
\text { If the domain of the function } f(x)=\log _e\left(\frac{2 x-3}{5+4 x}\right)+\sin ^{-1}\left(\frac{4+3 x}{2-x}\right) \text { is }[\alpha, \beta) \text {, then } \alpha^2+4 \beta \text { is equal to }
$$

A. 4
B. 3
C. 7
D. 5

**Answer:** A

<details><summary>Solution</summary>

$\frac{2 x-3}{4 x+5}>0$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mal0i8hz/3ac1afe8-abf6-41e2-b7db-2851053ab864/0227c970-2f26-11f0-b439-af8bbc2a7b79/file-jaoe38c1mal0i8i0.png)

$\begin{aligned} & \therefore \quad x \in\left(-\infty,-\frac{5}{4}\right) \cup\left(\frac{3}{2}, \infty\right) ........(i) \\ & -1 \leq \frac{3 x+4}{2-x} \leq 1 \\ & \frac{3 x+4}{2-x} \leq 1 \\ & \Rightarrow \quad \frac{3 x+4}{2-x}-1 \leq 0\end{aligned}$

$\begin{aligned} & \Rightarrow \quad \frac{3 x+4-2+x}{x-2} \geq 0 \\ & \Rightarrow \quad \frac{4 x+2}{x-2} \geq 0 \\ & \Rightarrow \quad x \in\left(-\infty,-\frac{1}{2}\right] \cup(2, \infty)........(ii)\end{aligned}$

$$ \begin{aligned} & \frac{3 x+4}{2-x} \geq-1 \\ \Rightarrow & \frac{3 x+4}{2-x}+1 \geq 0 \\ \Rightarrow & \frac{3 x+4+2-x}{2-x} \geq 0 \\ \Rightarrow & \frac{2 x+6}{x-2} \leq 0 \\ \therefore & x \in[-3,2)........(iii) \end{aligned} $$

Taking intersection of (i), (ii) and (iii)

$$ \begin{aligned} & x \in\left[-3,-\frac{5}{4}\right) \\ & \alpha=-3, \beta=-\frac{5}{4} \\ & \alpha^2+4 \beta=4 \end{aligned} $$

</details>

---

### Q61. (JEE MAIN 2025 · medium)

If the domain of the function $f(x)=\frac{1}{\sqrt{10+3 x-x^2}}+\frac{1}{\sqrt{x+|x|}}$ is $(a, b)$, then $(1+a)^2+b^2$ is equal to :

A. 29
B. 30
C. 25
D. 26

**Answer:** D

<details><summary>Solution</summary>

$$x+|x|= \begin{cases}2 x, & x \geq 0 \\ 0, & x$\Rightarrow \frac{1}{\sqrt{x+|x|}}$, domain is $x>0$, as $2 x \neq 0$

Similarly,

$$\begin{aligned}
&\frac{1}{\sqrt{3 x+10-x^2}} \text { is defined when } 3 x+10-x^2>0\\
&\begin{aligned}
\Rightarrow & x^2-3 x-10<0 \\
& (x-5)(x+2)<0 \\
\Rightarrow & x \in(-2,5) \\
\Rightarrow & \text { Domain will be }(0, \infty) \cap(-2,5)=(0,5) \\
\Rightarrow & (1+a)^2+b^2=1+25=26
\end{aligned}
\end{aligned}$$

</details>

---

### Q62. (JEE MAIN 2025 · medium)

If the domain of the function $ \log_5(18x - x^2 - 77) $ is $ (\alpha, \beta) $ and the domain of the function $ \log_{(x-1)} \left( \frac{2x^2 + 3x - 2}{x^2 - 3x - 4} \right) $ is $(\gamma, \delta)$, then $ \alpha^2 + \beta^2 + \gamma^2 $ is equal to:

A. 186
B. 179
C. 195
D. 174

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& f_1(x)=\log _5\left(18 x-x^2-77\right) \\
& \therefore 18 x-x^2-77>0 \\
& \quad x^2-18 x+77<0 \\
& \quad x \in(7,11) \alpha=7, \beta=11 \\
& f_2(x)=\log _{(x-1)}\left(\frac{2 x^2+3 x-2}{x^2-3 x-4}\right) \\
& \therefore \quad x-1>0, x-1 \neq 1, \frac{2 x^2+3 x-2}{x^2-3 x-4}>0 \\
& \quad x>1, x \neq 2, \frac{(2 x-1)(x+2)}{(x-4)(x+1)}>0 \\
& \quad x>1, x \neq 2,
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m70k64ep/410bf002-1381-4dd8-9a7f-7ba053814aa1/cc17ed00-e881-11ef-9ef3-219db9e82920/file-jaoe38c1m70k64eq.png)

$$\begin{aligned}
& \therefore \quad x \in(4, \infty) \\
& \therefore \gamma=4 \\
& \therefore \alpha^2+\beta^2+\gamma^2=49+121+16 \\
& =186
\end{aligned}$$

</details>

---

### Q63. (JEE MAIN 2025 · medium)

Let $f:[0,3] \rightarrow$ A be defined by $f(x)=2 x^3-15 x^2+36 x+7$ and $g:[0, \infty) \rightarrow B$ be defined by $g(x)=\frac{x^{2025}}{x^{2025}+1}$, If both the functions are onto and $S=\{ x \in Z ; x \in A$ or $x \in B \}$, then $n(S)$ is equal to :

A. 29
B. 31
C. 30
D. 36

**Answer:** C

<details><summary>Solution</summary>

as $f(x)$ is onto hence $A$ is range of $f(x)$

$$\text { now } \begin{aligned}
f^{\prime}(x) & =6 x^2-30 x+36 \\
& =6(x-2)(x-3)
\end{aligned}$$

$$f(2)=16-60+72+7=35$$

$$\begin{aligned}
& \mathrm{f}(3)=54-135+108+7=34 \\
& \mathrm{f}(0)=7
\end{aligned}$$

hence range $\in[7,35]=\mathrm{A}$

also for range of $g(x)$

$$\begin{aligned}
& g(x)=1-\frac{1}{x^{2025}+1} \in[0,1)=B \\
& s=\{0,7,8, \ldots . .35\} \text { hence } n(s)=30
\end{aligned}$$

</details>

---

### Q64. (JEE MAIN 2025 · medium)

If $f(x)=\frac{2^x}{2^x+\sqrt{2}}, \mathrm{x} \in \mathbb{R}$, then $\sum_\limits{\mathrm{k}=1}^{81} f\left(\frac{\mathrm{k}}{82}\right)$ is equal to

A. $82$
B. $81 \sqrt{2}$
C. $41$
D. $\frac{81}{2}$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\frac{2^x}{2^x+\sqrt{2}} \\
& f(x)+f(1-x)=\frac{2^x}{2^x+\sqrt{2}}+\frac{2^{1-x}}{2^{1-x}+\sqrt{2}} \\
& =\frac{2^x}{2^x+\sqrt{2}}+\frac{2}{2+\sqrt{2} 2^x}=\frac{2^x+\sqrt{2}}{2^x+\sqrt{2}}=1
\end{aligned}$$

$$\begin{array}{r}
\text { Now, } \sum_{\mathrm{k}=1}^{81} \mathrm{f}\left(\frac{\mathrm{k}}{82}\right)=\mathrm{f}\left(\frac{1}{82}\right)+\mathrm{f}\left(\frac{2}{82}\right)+\ldots \ldots+\mathrm{f}\left(\frac{81}{82}\right) \\
=\mathrm{f}\left(\frac{1}{82}\right)+\mathrm{f}\left(\frac{2}{82}\right)+\ldots \ldots .+\mathrm{f}\left(1-\frac{2}{82}\right)+\mathrm{f}\left(1-\frac{1}{82}\right) \\
=\left[\mathrm{f}\left(\frac{1}{82}\right)+\mathrm{f}\left(1-\frac{1}{82}\right)\right]+\left[\mathrm{f}\left(\frac{2}{82}\right)+\mathrm{f}\left(1-\frac{2}{82}\right)\right]+\ldots . .40 \text { cases }+\mathrm{f}\left(\frac{41}{82}\right)
\end{array}$$

$$\begin{aligned}
& =(1+1+\ldots 40 \text { times })+\frac{2^{1 / 2}}{2^{1 / 2}+2^{1 / 2}} \\
& 40+\frac{1}{2}=\frac{81}{2}
\end{aligned}$$

</details>

---

### Q65. (JEE MAIN 2025 · medium)

Let $f: \mathbb{R} \rightarrow \mathbb{R}$ be a function defined by $f(x)=(2+3 a) x^2+\left(\frac{a+2}{a-1}\right) x+b, a \neq 1$. If $f(x+y)=f(x)+f(\mathrm{y})+1-\frac{2}{7} x \mathrm{y}$, then the value of $28 \sum\limits_{i=1}^5|f(i)|$ is

A. 735
B. 675
C. 715
D. 545

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=(3 a+2) x^2+\left(\frac{a+2}{a-1}\right) x+b \\
& f\left(x+\frac{1}{2}\right)=f(x)+f(y)+1-\frac{2}{7} x y\quad\text{.... (1)}
\end{aligned}$$

In (1) Put $x=y=0 \Rightarrow f(0)=2 f(0)+1 \Rightarrow f(0)=-1$

So, $\mathrm{f}(0)=0+0+\mathrm{b}=-1 \Rightarrow \mathrm{~b}=-1$

$$\begin{aligned}
& \text { In (1) Put } y=-x \Rightarrow f(0)=f(x)+f(-x)+1+\frac{2}{7} x^2 \\
& -1=2(3 a+2) x^2+2 b+1+\frac{2}{7} x^2
\end{aligned}$$

$$\begin{aligned}
& -1=\left(2(3 a+2)+\frac{2}{7}\right) x^2+1-2 \\
& \Rightarrow 6 a+4+\frac{2}{7}=0 \\
& a=-\frac{5}{7}
\end{aligned}$$

So $\mathrm{f}(\mathrm{x})=-\frac{1}{7} \mathrm{x}^2-\frac{3}{4} \mathrm{x}-1$

$$\Rightarrow|\mathrm{f}(\mathrm{x})|=\frac{1}{28}\left|4 \mathrm{x}^2+21 \mathrm{x}+28\right|$$

Now, $28 \sum_{i=1}^5|f(i)|=28(|f(1)|+|f(2)|+\ldots+|f(5)|)$

$28 \cdot \frac{1}{28} \cdot 675=675$

</details>

---

### Q66. (JEE MAIN 2025 · medium)

The function $f:(-\infty, \infty) \rightarrow(-\infty, 1)$, defined by $f(x)=\frac{2^x-2^{-x}}{2^x+2^{-x}}$ is :

A. One-one but not onto
B. Onto but not one-one
C. Both one-one and onto
D. Neither one-one nor onto

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\frac{2^{2 \mathrm{x}}-1}{2^{2 \mathrm{x}}+1} \\
& =1-\frac{2}{2^{2 \mathrm{x}}+1} \\
& \mathrm{f}^{\prime}(\mathrm{x})=\frac{2}{\left(2^{2 \mathrm{x}}+1\right)^2} \cdot 2 \cdot 2^{2 \mathrm{x}} \cdot \ln 2 \text { i.e always }+\mathrm{ve}
\end{aligned}$$

so $f(x)$ is $\uparrow$ function

$$\begin{aligned}
& \therefore \mathrm{f}(-\infty)=-1 \\
& \mathrm{f}(\infty)=1 \\
& \therefore \mathrm{f}(\mathrm{x}) \in(-1,1) \neq \text { co-domain }
\end{aligned}$$

so function is one-one but not onto

</details>

---

### Q67. (JEE MAIN 2025 · medium)

Let $f(x)=\frac{2^{x+2}+16}{2^{2 x+1}+2^{x+4}+32}$. Then the value of $8\left(f\left(\frac{1}{15}\right)+f\left(\frac{2}{15}\right)+\ldots+f\left(\frac{59}{15}\right)\right)$ is equal to

A. 108
B. 92
C. 118
D. 102

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\frac{42^x+16}{2.2^{2 x}+16.2^x+32} \\
& f(x)=\frac{2\left(2^x+4\right)}{2^{2 x}+8.2^x+16} \\
& f(x)=\frac{2}{2^x+4} \\
& f(4-x)=\frac{2^x}{2\left(2^x+4\right)} \\
& f(x)+f(4-x)=\frac{1}{2}
\end{aligned}$$

So, $\quad \mathrm{f}\left(\frac{1}{15}\right)+\mathrm{f}\left(\frac{59}{15}\right)=\frac{1}{2}$

$$\begin{aligned}
& \text { Similarly }=f\left(\frac{29}{15}\right)+f\left(\frac{31}{15}\right)=\frac{1}{2} \\
& f\left(\frac{30}{15}\right)=f(2)=\frac{2}{2^2+4}=\frac{2}{8}=\frac{1}{4} \\
& \Rightarrow 8\left(29 \times \frac{1}{2}+\frac{1}{4}\right)
\end{aligned}$$

Ans. 118

</details>

---

### Q68. (JEE MAIN 2025 · medium)

Let $f(x)=\log _{\mathrm{e}} x$ and $g(x)=\frac{x^4-2 x^3+3 x^2-2 x+2}{2 x^2-2 x+1}$. Then the domain of $f \circ g$ is

A. $(0, \infty)$
B. $[1, \infty)$
C. $\mathbb{R}$
D. $[0, \infty)$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\ln x \\
& g(x)=\frac{x^4-2 x^3+3 x^2-2 x+2}{2 x^2-2 x+1} \\
& D_g \in R \\
& D_f \in(0, \infty)
\end{aligned}$$

For $D_{f o g} \Rightarrow g(x)>0$

$$\begin{aligned}
& \frac{x^4-2 x^3+3 x^2-2 x+2}{2 x^2-2 x+1}>0 \\
& \Rightarrow x^4-2 x^3+3 x^2-2 x+2>0
\end{aligned}$$

Clearly $\mathrm{x}<0$ satisfies which are included in option (1) only.

</details>

---

### Q69. (JEE MAIN 2025 · medium)

Let $\mathrm{A}=\{1,2,3,4\}$ and $\mathrm{B}=\{1,4,9,16\}$. Then the number of many-one functions $f: \mathrm{A} \rightarrow \mathrm{B}$ such that $1 \in f(\mathrm{~A})$ is equal to :

A. 151
B. 139
C. 163
D. 127

**Answer:** A

<details><summary>Solution</summary>

$$ \textbf{Step 1: Total Functions with } 1 \in f(A) $$

Any function $ f: A \to B $ where $ A = \{1, 2, 3, 4\} $ and $ B = \{1, 4, 9, 16\} $ is defined by choosing one of the four elements of $ B $ for each element of $ A $. Thus, the total number of functions is

$$ 4^4 = 256. $$

To count those functions where $ 1 $ appears at least once in the set $ f(A) $, we can use the complementary counting method: subtract the functions that never use $ 1 $. If $ 1 $ is excluded, each element of $ A $ has only 3 choices (namely, $ \{4, 9, 16\} $), so the number of such functions is

$$ 3^4 = 81. $$

Thus, the number of functions such that $ 1 \in f(A) $ is

$$ 256 - 81 = 175. $$

$$ \textbf{Step 2: Counting Many-One Functions} $$

In this context, "many-one functions" are understood to be non-injective functions. Since an injective (one-to-one) function from $ A $ to $ B $ must be a permutation (because both sets have 4 elements), the number of one-to-one functions is

$$ 4! = 24. $$

It is important to note that every injective function $ f: A \to B $ has $ f(A) = B $ (a full permutation) which automatically means $ 1 \in f(A) $.

Thus, the number of many-one (non-injective) functions $ f: A \to B $ with $ 1 \in f(A) $ is found by subtracting the one-to-one functions from the total functions that include $ 1 $:

$$ 175 - 24 = 151. $$

$$ \boxed{151} $$

This detailed explanation shows that the number of many-one functions $ f: A \rightarrow B $ such that $ 1 \in f(A) $ is indeed $ 151 $.

</details>

---

### Q70. (JEE ADVANCED 2025 · medium)

Let $\mathbb{R}$ denote the set of all real numbers. Let $f: \mathbb{R} \rightarrow \mathbb{R}$ and $g: \mathbb{R} \rightarrow(0,4)$ be functions defined by

$$ f(x)=\log _e\left(x^2+2 x+4\right), \text { and } g(x)=\frac{4}{1+e^{-2 x}} $$

Define the composite function $f \circ g^{-1}$ by $\left(f \circ g^{-1}\right)(x)=f\left(g^{-1}(x)\right)$, where $g^{-1}$ is the inverse of the function $g$.

Then the value of the derivative of the composite function $f \circ g^{-1}$ at $x=2$ is ________________.


**Answer:** 0.2TO0.3

<details><summary>Solution</summary>

**Function $ f $:**

$    f(x) = \log_e\left(x^2 + 2x + 4\right) = \log_e\left[(x+1)^2 + 3\right]    $

**Function $ g $:**

$    g(x) = \frac{4}{1 + e^{-2x}}    $

To find the inverse of $ g $, $ g^{-1} $, we solve for $ x $:

Start with $ y = \frac{4}{1 + e^{-2x}} $.

Rearranging gives $ 1 + e^{-2x} = \frac{4}{y} $.

Solving for $ e^{-2x} $, we have $ e^{-2x} = \frac{4}{y} - 1 $.

Taking the natural logarithm, we find $ -2x = \ln\left(\frac{4}{y} - 1\right) $.

Thus, we solve for $ x $:

$   x = -\frac{1}{2} \ln\left(\frac{4-y}{y}\right) = \frac{1}{2} \ln\left(\frac{y}{4-y}\right)   $

So, the inverse function:

$ g^{-1}(x) = \frac{1}{2} \ln\left(\frac{x}{4-x}\right) $

Now, let's evaluate $ g^{-1}(2) $:

$ g^{-1}(2) = \frac{1}{2} \ln\left(\frac{2}{4-2}\right) = \frac{1}{2} \ln(1) = 0 $

Thus, $ f(g^{-1}(x)) = f\left(\frac{1}{2} \ln\left(\frac{x}{4-x}\right)\right) $.

Next, we differentiate $ f \circ g^{-1} $:

$ \frac{d}{dx}\left(f(g^{-1}(x))\right) = \frac{d}{dx}\left[\log_e\left(\left(g^{-1}(x) + 1\right)^2 + 3\right)\right] $

Using the chain rule, the derivative is:

$ \frac{1}{\left[\left(g^{-1}(x) + 1\right)^2 + 3\right]} \cdot 2 \left(g^{-1}(x) + 1\right) \cdot \frac{d}{dx}\left(g^{-1}(x)\right) $

Calculate the derivative of $ g^{-1}(x) $:

$ \frac{d}{dx}\left(\frac{1}{2} \ln\left(\frac{x}{4-x}\right)\right) = \frac{1}{2} \cdot \frac{1}{\frac{x}{4-x}} \cdot \left(\frac{(4-x)x' + x(4-x)'}{(4-x)^2}\right) $

Evaluate at $ x = 2 $:

$ g^{-1}(2) = 0 $ means $ \left(g^{-1}(2) + 1\right)^2 + 3 = 4 $.

At $ x = 2 $:

$ \frac{d}{dx} f(g^{-1}(x))\big|_{x=2} = \frac{2}{4} \cdot \frac{2}{4} = \frac{1}{4} = 0.25 $

Therefore, the value of the derivative of the composite function $ f \circ g^{-1} $ at $ x = 2 $ is $ 0.25 $.

</details>

---

### Q71. (JEE ADVANCED 2025 · medium)

Let **ℝ** denote the set of all real numbers. Let **f: ℝ → ℝ** be a function such that **f(x) > 0** for all **x ∈ ℝ**, and **f(x+y) = f(x)f(y)** for all **x, y ∈ ℝ**.

Let the real numbers **a₁, a₂, ..., a₅₀** be in an arithmetic progression. If **f(a₃₁) = 64f(a₂₅)**, and

$ \sum\limits_{i=1}^{50} f(a_i) = 3(2^{25}+1), $

then the value of

$ \sum\limits_{i=6}^{30} f(a_i) $

is ________________.


**Answer:** 96

---

### Q72. (JEE ADVANCED 2025 · hard)

Let **&#8469;** denote the set of all natural numbers, and **&#8484;** denote the set of all integers. Consider the functions f: &#8469; &rarr; &#8484; and g: &#8484; &rarr; &#8469; defined by

$$ f(n) = \begin{cases} \frac{(n + 1)}{2} & \text{if } n \text{ is odd,} \\ \frac{(4-n)}{2} & \text{if } n \text{ is even,} \end{cases} $$

and

$$ g(n) = \begin{cases} 3 + 2n & \text{if } n \ge 0 , \\ -2n & \text{if } n < 0 . \end{cases} $$ 

Define $$(g \circ f)(n) = g(f(n))$$ for all $n \in \mathbb{N}$, and $$(f \circ g)(n) = f(g(n))$$ for all $n \in \mathbb{Z}$.

Then which of the following statements is (are) TRUE?

A. **g $\circ $ f** is NOT one-one and **g $\circ $ f** is NOT onto
B. **f $\circ $ g** is NOT one-one but **f $\circ $ g** is onto
C. **g** is one-one and **g** is onto
D. **f** is NOT one-one but **f** is onto

**Answer:** A

---

### Q73. (JEE MAIN 2024 · medium)

Let $$A=\{2,3,6,8,9,11\}$$ and $$B=\{1,4,5,10,15\}$$. Let $$R$$ be a relation on $$A \times B$$ defined by
$$(a, b) R(c, d)$$ if and only if $$3 a d-7 b c$$ is an even integer. Then the relation $$R$$ is

A. reflexive but not symmetric.
B. an equivalence relation.
C. reflexive and symmetric but not transitive.
D. transitive but not symmetric.

**Answer:** C

<details><summary>Solution</summary>

$$(a, b) R(c, d) \Rightarrow 3 a d-7 b c \in$$ even

For reflexive

$$(a, b) R(a, b) \Rightarrow 3 a b-7 b a=-4 a b \in$$ even

For symmetric

$$(a, b) R(c, d)$$

![](https://app-content.cdn.examgoal.net/image/1lw4jkysz/b1310f77-4268-428b-aeb5-13316c958a9a/413519a0-10ec-11ef-8836-ed8ff380bbe9/file-1lw4jkyt6.png)

then

$$(c, d) R(a, b)=3 b c-7 a d$$

$$\in$$ even

Now check for transitive

$$\begin{aligned}
& \begin{array}{ll}
(a, b) R(c, d) \text { and }(c, d) R(e, f) \text { then }(a, b) R(e, f) \\
3 a d-7 b c=2 m \quad \Rightarrow (2,5) R(6,8) \text { and } \\
3 c f-7 e d=2 n \quad (6,8) R(9,4) \\
\text { then } 3 a f-7 e b \neq \text { even } \notin(2,5) R(9,4) \\
\Rightarrow \text { Not transitive option }(3)
\end{array}
\end{aligned}$$

</details>

---

### Q74. (JEE MAIN 2024 · medium)

Let $$\mathrm{A}=\{1,2,3,4,5\}$$. Let $$\mathrm{R}$$ be a relation on $$\mathrm{A}$$ defined by $$x \mathrm{R} y$$ if and only if $$4 x \leq 5 \mathrm{y}$$. Let $$\mathrm{m}$$ be the number of elements in $$\mathrm{R}$$ and $$\mathrm{n}$$ be the minimum number of elements from $$\mathrm{A} \times \mathrm{A}$$ that are required to be added to R to make it a symmetric relation. Then m + n is equal to :

A. 23
B. 26
C. 25
D. 24

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& A=\{1,2,3,4,5\} \\
& x R y \Leftrightarrow 4 x \leq 5 y \\
& 4 x \leq 5 y \quad \Rightarrow \quad \frac{x}{y} \leq \frac{5}{4} \quad \Rightarrow \frac{x}{y} \leq 1.25
\end{aligned}$$

$$\begin{aligned}
& R=\{(1,2),(1,3),(1,4),(1,5),(1,1),(2,2),(2,3),(2,4), \\
& (2,5),(3,3),(3,4),(3,5),(4,4),(4,5),(5,4),(5,5)\} \\
& \therefore \quad n(R)=m=16
\end{aligned}$$

Elements to be added to $$R$$ to make it symmetric

$$(1,2) \in R \quad \Rightarrow \quad(2,1)$$ should be added

Similarly, $$(3,1),(4,1),(5,1),(3,2),(4,2),(5,2),(4,3), (5,3)$$

$$\therefore 9$$ elements should be added

$$\begin{array}{ll}
\therefore & n=9 \\
\therefore & m+n=25
\end{array}$$

</details>

---

### Q75. (JEE MAIN 2024 · easy)

Let $$A=\{n \in[100,700] \cap \mathrm{N}: n$$ is neither a multiple of 3 nor a multiple of 4$$\}$$. Then the number of elements in $$A$$ is

A. 300
B. 310
C. 290
D. 280

**Answer:** A

<details><summary>Solution</summary>

$$n \in[100,700]$$

$$n(A)=$$ Total $$-$$ (multiple of $$3$$ + multiple of 4) + (multiple of 12)

Total $$=601$$

Multiple of $$3=102,105, \ldots, 699$$

$$\begin{aligned}
& n=699=102+(n-1) 3 \\
& \Rightarrow n=200
\end{aligned}$$

Multiple of $$4=100,104 \ldots ., 700$$

$$\begin{aligned}
& n=700=100+(n-1) 4 \\
& \frac{600}{4}+1=n \\
& \Rightarrow n=151
\end{aligned}$$

Multiple of $$12=108,120 \ldots .696$$

$$\begin{aligned}
& n=696=108+(n-1) 12 \\
& n=50 \\
& \therefore n(A)=601-(200+151)+50 \\
& =300
\end{aligned}$$

</details>

---

### Q76. (JEE MAIN 2024 · medium)

Let the relations $$R_1$$ and $$R_2$$ on the set $$X=\{1,2,3, \ldots, 20\}$$ be given by $$R_1=\{(x, y): 2 x-3 y=2\}$$ and $$R_2=\{(x, y):-5 x+4 y=0\}$$. If $$M$$ and $$N$$ be the minimum number of elements required to be added in $$R_1$$ and $$R_2$$, respectively, in order to make the relations symmetric, then $$M+N$$ equals

A. 16
B. 12
C. 8
D. 10

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& R_1=\{(x, y): 2 x-3 y=2\} \\
& R_2=\{(x, y):-5 x+4 y=0\} \\
& 2 x-3 y=2
\end{aligned}$$

So $$2 x$$ and $$3 y$$ both has to be even or odd simultaneously and $$2 x$$ can't be odd so $$2 x$$ and $$3 y$$ both will be even

$$R_1=\{(4,2),(7,4),(10,6),(13,8),(16,10),(19,12)\}$$

For symmetric we need to add 6 elements as

$$\begin{aligned}
& (2,4),(4,7),(6,10),(8,13),(10,16),(12,19) \\
& M=6
\end{aligned}$$

For $$R_2-5 x+4 y=0$$

$$5 x$$ and $$4 y$$ has to be equal $$4 y$$ is always even so $$5 x$$ will also be even

$$R_2=\{(4,5),(8,10),(12,15),(16,20)\}$$

For symmetric we need to add 4 element as

$$\begin{aligned}
& (5,4)(10,8)(15,12)(20,16) \\
& N=4 \\
& M+N=6+4=10
\end{aligned}$$

</details>

---

### Q77. (JEE MAIN 2024 · medium)

Let a relation $$\mathrm{R}$$ on $$\mathrm{N} \times \mathbb{N}$$ be defined as: $$\left(x_1, y_1\right) \mathrm{R}\left(x_2, y_2\right)$$ if and only if $$x_1 \leq x_2$$ or $$y_1 \leq y_2$$.
Consider the two statements:

(I) $$\mathrm{R}$$ is reflexive but not symmetric.

(II) $$\mathrm{R}$$ is transitive

Then which one of the following is true?

A. Only (II) is correct.
B. Both (I) and (II) are correct.
C. Neither (I) nor (II) is correct.
D. Only (I) is correct.

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \left(x_1, y_1\right) R\left(x_2, y_2\right) \\
& \text { If } x_1 \leq x_2 \text { or } y_1 \leq y_2
\end{aligned}$$

For reflexive;

$$\begin{aligned}
& \left(x_1, y_1\right) R\left(x_1, y_1\right) \\
& \Rightarrow x_1 \leq x_1 \text { or } y_1 \leq y_1
\end{aligned}$$

So, $$R$$ is reflexive

For symmetric

When $$\left(x_1, y_1\right) R\left(x_2, y_2\right)$$

$$\Rightarrow x_1 \leq x_2 \text { or } y_1 \leq y_2$$

For $$\left(x_2, y_2\right) R\left(x_1, y_1\right)$$

$$\Rightarrow x_2 \leq x_1 \text { or } y_2 \leq y_1$$

Not true for $$(1,2)$$ and $$(3,4)$$

For transitive

Take pairs as $$(3,9),(4,6),(2,7)$$

$$(3,9) R(4,6)$$

as $$4 \geq 3$$

$$(4,6) R(2,7)$$

As $$7 \geq 6$$

But $$(3,9) R(2,7)$$

As neither $$2 \geq 3$$ nor $$7 \geq 9$$

So not transitive

</details>

---

### Q78. (JEE MAIN 2024 · medium)

Consider the relations $R_1$ and $R_2$ defined as $a R_1 b \Leftrightarrow a^2+b^2=1$ for all $a, b \in \mathbf{R}$ and $(a, b) R_2(c, d) \Leftrightarrow$ $a+d=b+c$ for all $(a, b),(c, d) \in \mathbf{N} \times \mathbf{N}$. Then :

A. $R_1$ and $R_2$ both are equivalence relations
B. Only $R_1$ is an equivalence relation
C. Only $R_2$ is an equivalence relation
D. Neither $R_1$ nor $R_2$ is an equivalence relation

**Answer:** C

<details><summary>Solution</summary>

To determine if the given relations $R_1$ and $R_2$ are equivalence relations, we need to check whether each of them satisfies the three defining properties of an equivalence relation: reflexivity, symmetry, and transitivity.

Let's start by analysing $R_1$:

Reflexivity: A relation $R$ on a set $S$ is reflexive if every element is related to itself, that is, for every $a \in S$, the pair $(a,a)$ is in $R$. In the case of $R_1$, for an arbitrary $a \in \mathbf{R}$, we need to check if $a R_1 a$ holds, which translates to checking if $a^2 + a^2 = 1$. This would mean $2a^2 = 1$ or $a^2 = \frac{1}{2}$. Since this is not true for every real number $a$, $R_1$ is not reflexive.

Symmetry: A relation $R$ is symmetric if whenever $a R b$, then $b R a$. For $R_1$, if $a^2 + b^2 = 1$, then it is also true that $b^2 + a^2 = 1$. Thus, $R_1$ is symmetric.

Transitivity: A relation $R$ is transitive if whenever $a R b$ and $b R c$, then $a R c$. For $R_1$, suppose $a R_1 b$ and $b R_1 c$, this means $a^2 + b^2 = 1$ and $b^2 + c^2 = 1$. However, if we add these two, we get $a^2 + 2b^2 + c^2 = 2$. There is no guarantee that $a^2 + c^2 = 1$. Therefore, $R_1$ is not transitive.

Conclusion: Relation $R_1$ is not reflexive or transitive, and hence it is not an equivalence relation.

Now let's consider $R_2$:

Reflexivity: For any $(a, b) \in \mathbf{N} \times \mathbf{N}$, it's clear that $a + b = b + a$, which is just a reiteration of the commutative property of addition. Therefore, $(a, b) R_2 (a, b)$, and $R_2$ is reflexive.

Symmetry: If $(a, b) R_2 (c, d)$, meaning $a + d = b + c$, then by reordering the terms we can similarly have $c + b = d + a$, which means $(c, d) R_2 (a, b)$, so $R_2$ is symmetric.

Transitivity: Suppose $(a, b) R_2 (c, d)$ and $(c, d) R_2 (e, f)$, i.e., $a + d = b + c$ and $c + f = d + e$, we want to show that $(a, b) R_2 (e, f)$. Adding the two equations, we get $a + d + c + f = b + c + d + e$. By rearranging and simplifying, we get $a + f = b + e$, thus, $(a, b) R_2 (e, f)$.

So $R_2$ is reflexive, symmetric, and transitive, and therefore it is an equivalence relation.

Conclusion: According to the above examination, only $R_2$ is an equivalence relation. Thus, the correct answer is:

Option C: Only $R_2$ is an equivalence relation.

</details>

---

### Q79. (JEE MAIN 2024 · medium)

If R is the smallest equivalence relation on the set $$\{1,2,3,4\}$$ such that $$\{(1,2),(1,3)\} \subset \mathrm{R}$$, then the number of elements in $$\mathrm{R}$$ is __________.

A. 15
B. 10
C. 12
D. 8

**Answer:** B

<details><summary>Solution</summary>

Given set $$\{1,2,3,4\}$$

Minimum order pairs are

$$(1,1),(2,2),(3,3),(4,4),(3,1),(2,1),(2,3),(3,2),(1,3),(1,2)$$

Thus no. of elements $$=10$$

</details>

---

### Q80. (JEE MAIN 2024 · medium)

Let $$R$$ be a relation on $$Z \times Z$$ defined by $$(a, b) R(c, d)$$ if and only if $$a d-b c$$ is divisible by 5. Then $$R$$ is

A. Reflexive and transitive but not symmetric
B. Reflexive and symmetric but not transitive
C. Reflexive but neither symmetric nor transitive
D. Reflexive, symmetric and transitive

**Answer:** B

<details><summary>Solution</summary>

$$(a, b) R(a, b)$$ as $$a b-a b=0$$

Therefore reflexive

Let $$(a, b) R(c, d) \Rightarrow a d-b c$$ is divisible by 5

$$\Rightarrow \mathrm{bc}-\mathrm{ad}$$ is divisible by $$5 \Rightarrow(\mathrm{c}, \mathrm{d}) \mathrm{R}(\mathrm{a}, \mathrm{b})$$

Therefore symmetric

Relation not transitive as $$(3,1) \mathrm{R}(10,5)$$ and $$(10,5) \mathrm{R}(1,1)$$ but $$(3,1)$$ is not related to $$(1,1)$$

</details>

---

### Q81. (JEE MAIN 2024 · medium)

Let $$A$$ and $$B$$ be two finite sets with $$m$$ and $$n$$ elements respectively. The total number of subsets of the set $$A$$ is 56 more than the total number of subsets of $$B$$. Then the distance of the point $$P(m, n)$$ from the point $$Q(-2,-3)$$ is :

A. 8
B. 10
C. 4
D. 6

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& 2^{\mathrm{m}}-2^{\mathrm{n}}=56 \\
& 2^{\mathrm{n}}\left(2^{\mathrm{m}-\mathrm{n}}-1\right)=2^3 \times 7 \\
& 2^{\mathrm{n}}=2^3 \text { and } 2^{\mathrm{m}-\mathrm{n}}-1=7 \\
& \Rightarrow \mathrm{n}=3 \text { and } 2^{\mathrm{m}-\mathrm{n}}=8 \\
& \Rightarrow \mathrm{n}=3 \text { and } \mathrm{m}-\mathrm{n}=3 \\
& \Rightarrow \mathrm{n}=3 \text { and } \mathrm{m}=6 \\
& \mathrm{P}(6,3) \text { and } \mathrm{Q}(-2,-3) \\
& \mathrm{PQ}=\sqrt{8^2+6^2}=\sqrt{100}=10
\end{aligned}$$

Hence option (1) is correct

</details>

---

### Q82. (JEE MAIN 2024 · medium)

Let $S=\{1,2,3, \ldots, 10\}$. Suppose $M$ is the set of all the subsets of $S$, then the relation 

$\mathrm{R}=\{(\mathrm{A}, \mathrm{B}): \mathrm{A} \cap \mathrm{B} \neq \phi ; \mathrm{A}, \mathrm{B} \in \mathrm{M}\}$ is :

A. symmetric only
B. reflexive only
C. symmetric and reflexive only
D. symmetric and transitive only

**Answer:** A

<details><summary>Solution</summary>

Let $$S=\{1,2,3, \ldots, 10\}$$

$$R=\{(A, B): A \cap B \neq \phi ; A, B \in M\}$$

For Reflexive,

$$M$$ is subset of '$$S$$'

So $$\phi \in \mathrm{M}$$

for $$\phi \cap \phi=\phi$$

$$\Rightarrow$$ but relation is $$\mathrm{A} \cap \mathrm{B} \neq \phi$$

So it is not reflexive.

For symmetric,

$$\begin{array}{ll}
\text { ARB } & \mathrm{A} \cap \mathrm{B} \neq \phi, \\
\Rightarrow \mathrm{BRA} & \Rightarrow \mathrm{B} \cap \mathrm{A} \neq \phi,
\end{array}$$

So it is symmetric.

For transitive,

$$\begin{aligned}
\text { If } A & =\{(1,2),(2,3)\} \\
B & =\{(2,3),(3,4)\} \\
C & =\{(3,4),(5,6)\}
\end{aligned}$$

$$\mathrm{ARB}$$ & $$\mathrm{BRC}$$ but $$\mathrm{A}$$ does not relate to $$\mathrm{C}$$ So it not transitive

</details>

---

### Q83. (JEE MAIN 2024 · medium)

Let $$A=\{2,3,6,7\}$$ and $$B=\{4,5,6,8\}$$. Let $$R$$ be a relation defined on $$A \times B$$ by $$(a_1, b_1) R(a_2, b_2)$$ if and only if $$a_1+a_2=b_1+b_2$$. Then the number of elements in $$R$$ is __________.


**Answer:** 25

<details><summary>Solution</summary>

To find the number of elements in the relation $$R$$ defined on $$A \times B$$, we need to determine all pairs $$((a_1, b_1), (a_2, b_2))$$ such that $$a_1 + a_2 = b_1 + b_2$$, where $$a_1, a_2 \in A$$ and $$b_1, b_2 \in B$$.

First, consider all possible sums of pairs from set $$A$$ and set $$B$$.

Possible sums from set $$A = \{2, 3, 6, 7\}$$:

- $$2 + 2 = 4$$

- $$2 + 3 = 5$$

- $$2 + 6 = 8$$

- $$2 + 7 = 9$$

- $$3 + 2 = 5$$

- $$3 + 3 = 6$$

- $$3 + 6 = 9$$

- $$3 + 7 = 10$$

- $$6 + 2 = 8$$

- $$6 + 3 = 9$$

- $$6 + 6 = 12$$

- $$6 + 7 = 13$$

- $$7 + 2 = 9$$

- $$7 + 3 = 10$$

- $$7 + 6 = 13$$

- $$7 + 7 = 14$$

Possible sums from set $$B = \{4, 5, 6, 8\}$$:

- $$4 + 4 = 8$$

- $$4 + 5 = 9$$

- $$4 + 6 = 10$$

- $$4 + 8 = 12$$

- $$5 + 4 = 9$$

- $$5 + 5 = 10$$

- $$5 + 6 = 11$$

- $$5 + 8 = 13$$

- $$6 + 4 = 10$$

- $$6 + 5 = 11$$

- $$6 + 6 = 12$$

- $$6 + 8 = 14$$

- $$8 + 4 = 12$$

- $$8 + 5 = 13$$

- $$8 + 6 = 14$$

- $$8 + 8 = 16$$

Now, identify the common sums from both sets:

Common sums: $$8, 9, 10, 12, 13, 14$$

For each common sum, count the pairs from set $$A$$ and set $$B$$ that produce these sums:

- Sum = 8: From $$A$$: {(2,6), (6,2)} - 2 pairs; From $$B$$: {(4,4)} - 1 pair; Hence, 2 * 1 = 2 pairs

- Sum = 9: From $$A$$: {(2,7), (3,6), (6,3), (7,2)} - 4 pairs; From $$B$$: {(4,5), (5,4)} - 2 pairs; Hence, 4 * 2 = 8 pairs

- Sum = 10: From $$A$$: {(3,7), (7,3)} - 2 pairs; From $$B$$: {(4,6), (5,5), (6,4)} - 3 pairs; Hence, 2 * 3 = 6 pairs

- Sum = 12: From $$A$$: {(6,6)} - 1 pair; From $$B$$: {(4,8), (6,6), (8,4)} - 3 pairs; Hence, 1 * 3 = 3 pairs

- Sum = 13: From $$A$$: {(6,7), (7,6)} - 2 pairs; From $$B$$: {(5,8), (8,5)} - 2 pairs; Hence, 2 * 2 = 4 pairs

- Sum = 14: From $$A$$: {(7,7)} - 1 pair; From $$B$$: {(6,8), (8,6)} - 2 pairs; Hence, 1 * 2 = 2 pairs

Adding all these, we get the number of elements in the relation $$R$$:

2 + 8 + 6 + 3 + 4 + 2 = 25

Thus, the number of elements in $$R$$ is 25.

</details>

---

### Q84. (JEE MAIN 2024 · hard)

In a survey of 220 students of a higher secondary school, it was found that at least 125 and at most 130 students studied Mathematics; at least 85 and at most 95 studied Physics; at least 75 and at most 90 studied Chemistry; 30 studied both Physics and Chemistry; 50 studied both Chemistry and Mathematics; 40 studied both Mathematics and Physics and 10 studied none of these subjects. Let $$m$$ and $$n$$ respectively be the least and the most number of students who studied all the three subjects. Then $$\mathrm{m}+\mathrm{n}$$ is equal to ___________.


**Answer:** 45

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lx36wai5/74d61a18-6cda-4479-99f2-da165f8c36c1/14310dd0-23fa-11ef-9cd5-572f1863d2cb/file-6y3zli1lx36wai6.png)

$\begin{aligned} & 125 \leq \mathrm{m}+90-\mathrm{x} \leq 130 \\\\ & 85 \leq \mathrm{P}+70-\mathrm{x} \leq 95 \\\\ & 75 \leq \mathrm{C}+80-\mathrm{x} \leq 90 \\\\ & \mathrm{~m}+\mathrm{P}+\mathrm{C}+120-2 \mathrm{x}=210 \\\\ & \Rightarrow 15 \leq \mathrm{x} \leq 45 \& 30-\mathrm{x} \geq 0 \\\\ & \Rightarrow 15 \leq \mathrm{x} \leq 30 \\\\ & 30+15=45\end{aligned}$

</details>

---

### Q85. (JEE MAIN 2024 · medium)

Let $A=\{1,2,3, \ldots, 20\}$. Let $R_1$ and $R_2$ two relation on $A$ such that 

$R_1=\{(a, b): b$ is divisible by $a\}$

$R_2=\{(a, b): a$ is an integral multiple of $b\}$.

Then, number of elements in $R_1-R_2$ is equal to _____________.


**Answer:** 46

<details><summary>Solution</summary>

To determine the number of elements in $R_1 - R_2$, let's first articulate the meaning of both relations on set $A = \{1, 2, 3, \ldots, 20\}$:

$R_1$ includes pairs $(a, b)$ where $b$ is divisible by $a$. This includes pairs like $(1,1), (1,2), \ldots, (1,20)$ for $1$; similar series for $2$ up to $(2,20)$ (excluding odd numbers); for $3$ up to $(3,18)$; and so on, reflecting the divisibility condition.

$\begin{aligned} & R_1:\left\{\begin{array}{l}(1,1),(1,2) \ldots,(1,20), \\ (2,2),(2,4) \ldots,(2,20), \\ (3,3),(3,6) \ldots,(3,18), \\ (4,4),(4,8) \ldots,(4,20), \\ (5,5)(5,10) \ldots,(5,20), \\ (6,6),(6,12),(6,18),(7,7),(7,14), \\ (8,8),(8,16),(9,9),(9,18)(10,10), \\ (10,20),(11,11),(12,12) \ldots,(20,20)\end{array}\right\} \\\\ & n\left(R_1\right)=66\end{aligned}$

$R_2$ consists of pairs $(a, b)$ where $a$ is an integral multiple of $b$. Essentially, this relationship is the reverse of $R_1$. However, for the essence of $R_1 - R_2$, the key overlap comes with pairs where $a = b$, since those are the pairs that clearly reflect both conditions identically (i.e., a number is always divisible by itself, and it is always a multiple of itself). There are 20 such pairs corresponding to each integer in $A$ from 1 to 20, resulting in the common elements between $R_1$ and $R_2$ (the intersection $R_1 \cap R_2$) being 20 pairs.

$\begin{aligned} & \mathrm{R}_1 \cap \mathrm{R}_2=\{(1,1),(2,2), \ldots(20,20)\} \\\\ & \mathrm{n}\left(\mathrm{R}_1 \cap \mathrm{R}_2\right)=20 \end{aligned}$
The difference $R_1 - R_2$ seeks elements present in $R_1$ but not in $R_2$. Given that $R_1$ and $R_2$ share 20 elements that are identical, to find $R_1 - R_2$, we subtract these 20 common elements from the total in $R_1$, resulting in $66 - 20 = 46$ pairs.

$\begin{aligned} & \mathrm{n}\left(\mathrm{R}_1-\mathrm{R}_2\right)=\mathrm{n}\left(\mathrm{R}_1\right)-\mathrm{n}\left(\mathrm{R}_1 \cap \mathrm{R}_2\right) \\\\ & =\mathrm{n}\left(\mathrm{R}_1\right)-20 \\\\ & =66-20 \\\\ & \mathrm{R}_1-\mathrm{R}_2=46 \text { Pair }\end{aligned}$

</details>

---

### Q86. (JEE MAIN 2024 · easy)

Let $$A=\{1,2,3, \ldots \ldots \ldots \ldots, 100\}$$. Let $$R$$ be a relation on $$\mathrm{A}$$ defined by $$(x, y) \in R$$ if and only if $$2 x=3 y$$. Let $$R_1$$ be a symmetric relation on $$A$$ such that $$R \subset R_1$$ and the number of elements in $$R_1$$ is $$\mathrm{n}$$. Then, the minimum value of $$\mathrm{n}$$ is _________.


**Answer:** 66

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{R}=\{(3,2),(6,4),(9,6),(12,8), \ldots \ldots \ldots .(99,66)\} \\
& \mathrm{n}(\mathrm{R})=33 \\
& \therefore 66
\end{aligned}$$

</details>

---

### Q87. (JEE MAIN 2024 · medium)

Let $$A=\{1,2,3,4\}$$ and $$R=\{(1,2),(2,3),(1,4)\}$$ be a relation on $$\mathrm{A}$$. Let $$\mathrm{S}$$ be the equivalence relation on $$\mathrm{A}$$ such that $$R \subset S$$ and the number of elements in $$\mathrm{S}$$ is $$\mathrm{n}$$. Then, the minimum value of $$n$$ is __________.


**Answer:** 16

<details><summary>Solution</summary>

$$
\begin{aligned}
& A=\{1,2,3,4\} \\\\
& R=\{(1,2),(2,3),(1,4)\}
\end{aligned}
$$

$S$ is equivalence
for $R < S$ and reflexive

$$
\{(1,1),(2,2),(3,3),(4,4)\}
$$

for symmetric

$$
\{(2,1),(4,1),(3,2)\}
$$

for transitive

$$
\{(1,3),(3,1),(4,2),(2,4)\}
$$

Now set $S=\{(1,1),(2,2),(3,3),(4,4),(1,2)$, $(2, 3),(1,4),(4,3),(3,4),(2,1),(4,1),(3,2),(1,3),(3$, 1), $(4,2),(2,4)\}$

$$
n(S)=16
$$

</details>

---

### Q88. (JEE MAIN 2024 · medium)

The number of symmetric relations defined on the set $$\{1,2,3,4\}$$ which are not reflexive is _________.


**Answer:** 960

<details><summary>Solution</summary>

To find the number of symmetric relations on the set $$\{1,2,3,4\}$$ that are not reflexive, we first calculate the total number of symmetric relations and then subtract the count of those that are both symmetric and reflexive.

A symmetric relation involves pairs where if a pair (x, y) is in the relation, then (y, x) is also in the relation. For a set with $$n$$ elements, there are $$\frac{n(n+1)}{2}$$ slots in the relation matrix that can independently be occupied or not, corresponding to a total of $$2^{\frac{n(n+1)}{2}}$$ possible symmetric relations.

A relation is reflexive if every element is related to itself, requiring all diagonal slots of the relation matrix (n of them) to be filled. The remaining $$\frac{n(n-1)}{2}$$ slots can be filled in any manner, leading to $$2^{\frac{n(n-1)}{2}}$$ reflexive (and possibly symmetric) relations.

For the set $$\{1,2,3,4\}$$ ($$n=4$$):

- Total symmetric relations: $$2^{\frac{4(4+1)}{2}} = 2^{10} = 1024$$

- Symmetric and reflexive relations: $$2^{\frac{4(4-1)}{2}} = 2^{6} = 64$$

Therefore, the number of symmetric relations that are not reflexive: $$1024 - 64 = 960$$.

</details>

---

### Q89. (JEE MAIN 2024 · medium)

Let $$A=\{(x, y): 2 x+3 y=23, x, y \in \mathbb{N}\}$$ and $$B=\{x:(x, y) \in A\}$$. Then the number of one-one functions from $$A$$ to $$B$$ is equal to _________.


**Answer:** 24

<details><summary>Solution</summary>

$$\begin{aligned}
& A=\{(x, y) ; 2 x+3 y=23, x, y \in N\} \\
& A=\{(1,7),(4,5),(7,3),(10,1)\} \\
& B=\{x:(x, y) \in A\} \\
& B=\{1,4,7,10\}
\end{aligned}$$

So, total number of one-one functions from A to B is $$4!=24$$

</details>

---

### Q90. (JEE MAIN 2024 · medium)

If a function $$f$$ satisfies $$f(\mathrm{~m}+\mathrm{n})=f(\mathrm{~m})+f(\mathrm{n})$$ for all $$\mathrm{m}, \mathrm{n} \in \mathbf{N}$$ and $$f(1)=1$$, then the largest natural number $$\lambda$$ such that $$\sum_\limits{\mathrm{k}=1}^{2022} f(\lambda+\mathrm{k}) \leq(2022)^2$$ is equal to _________.


**Answer:** 1010

<details><summary>Solution</summary>

$$\begin{aligned}
& f(m+n)=f(m)+f(n) \\
& f(x)=k x \\
& \because f(1)=1 \\
& \Rightarrow k=1 \\
& \Rightarrow f(x)=x
\end{aligned}$$

$$\begin{aligned}
& \sum_{k=1}^{2022} f(\lambda+k)=\sum_{k=1}^{2022}(\lambda+k)=\underbrace{\lambda+\lambda+\ldots+\lambda}_{2022}+(1+2+\ldots+2022) \\
& =2022 \lambda+\frac{2022 \times 2023}{2} \leq(2022)^2 \\
& \Rightarrow \lambda \leq \frac{2021}{2} \\
& \text { largest } \lambda=1010
\end{aligned}$$

</details>

---

### Q91. (JEE MAIN 2024 · medium)

If the range of $$f(\theta)=\frac{\sin ^4 \theta+3 \cos ^2 \theta}{\sin ^4 \theta+\cos ^2 \theta}, \theta \in \mathbb{R}$$ is $$[\alpha, \beta]$$, then the sum of the infinite G.P., whose first term is 64 and the common ratio is $$\frac{\alpha}{\beta}$$, is equal to __________.


**Answer:** 96

<details><summary>Solution</summary>

To determine the range of the function $$f(\theta)=\frac{\sin ^4 \theta+3 \cos ^2 \theta}{\sin ^4 \theta+\cos ^2 \theta}$$, let's start by simplifying the expression. Let $$\sin^2 \theta = x$$, so $$\cos^2 \theta = 1 - x$$. The function then transforms into:

$$ f(x) = \frac{x^2 + 3(1-x)}{x^2 + (1-x)} $$

Simplify the numerator and denominator separately:

Numerator: $$ x^2 + 3 - 3x $$

Denominator: $$ x^2 + 1 - x $$

Thus, the function becomes:

$$ f(x) = \frac{x^2 + 3 - 3x}{x^2 + 1 - x} = \frac{x^2 - 3x + 3}{x^2 - x + 1} $$

Next, we need to find the range of this function. Let's analyze the function by testing specific values of $$x$$ in the interval $$[0, 1]$$ (since $$\sin^2 \theta$$ ranges from 0 to 1):

When $$x = 0$$:

$$ f(0) = \frac{0^2 - 3(0) + 3}{0^2 - 0 + 1} = \frac{3}{1} = 3 $$

When $$x = 1$$:

$$ f(1) = \frac{1^2 - 3(1) + 3}{1^2 - 1 + 1} = \frac{1 - 3 + 3}{1 - 1 + 1} = \frac{1}{1} = 1 $$

It appears that $$f(x)$$ achieves values within $$[1, 3]$$. To confirm this, we need to solve the quadratic inequality:

$$ 1 \leq \frac{x^2 - 3x + 3}{x^2 - x + 1} \leq 3 $$

By solving the inequalities, it can be confirmed that the function indeed ranges from 1 to 3 on the interval [0,1]. Hence, we have:

$$ \alpha = 1 $$

$$ \beta = 3 $$

The common ratio of the infinite geometric progression is:

$$ \frac{\alpha}{\beta} = \frac{1}{3} $$

Given the first term $a = 64$, the sum $S$ of the infinite geometric progression can be given as:

$$ S = \frac{a}{1 - r} $$

Substituting the values $a = 64$ and $r = \frac{1}{3}$, we get:

$$ S = \frac{64}{1 - \frac{1}{3}} = \frac{64}{\frac{2}{3}} = 64 \times \frac{3}{2} = 96 $$

Therefore, the sum of the infinite geometric progression is 96.

</details>

---

### Q92. (JEE MAIN 2024 · medium)

If $$S=\{a \in \mathbf{R}:|2 a-1|=3[a]+2\{a \}\}$$, where $$[t]$$ denotes the greatest integer less than or equal to $$t$$ and $$\{t\}$$ represents the fractional part of $$t$$, then $$72 \sum_\limits{a \in S} a$$ is equal to _________.


**Answer:** 18

<details><summary>Solution</summary>

$$\begin{aligned}
& S:\{a \in R:|2 a-1|=3[a]+2\{a\}\} \\
& |2 a-1|=3[a]+2(a-[a]) \\
& |2 a-1|=[a]+2 a
\end{aligned}$$

Case I: If $$0 $$\begin{aligned}
& 1-2 a=0+2 a \\
& \Rightarrow a=\frac{1}{4}
\end{aligned}$$

Case II: If $$\frac{1}{2} $$2 a-1=0+2 a$$

No solution

Case III: If $$1 \leq a$$2 a-1=1+2 a$$

$$\Rightarrow$$ No solution

$$\therefore$$ only solution is $$a=\frac{1}{4}$$

$$72 \sum_\limits{a \in S} a=72 \times \frac{1}{4}=18$$

</details>

---

### Q93. (JEE MAIN 2024 · hard)

Consider the function $$f: \mathbb{R} \rightarrow \mathbb{R}$$ defined by $$f(x)=\frac{2 x}{\sqrt{1+9 x^2}}$$. If the composition of $$f, \underbrace{(f \circ f \circ f \circ \cdots \circ f)}_{10 \text { times }}(x)=\frac{2^{10} x}{\sqrt{1+9 \alpha x^2}}$$, then the value of $$\sqrt{3 \alpha+1}$$ is equal to _______.


**Answer:** 1024

<details><summary>Solution</summary>

$$f(x)=\frac{2 x}{\sqrt{1+9 x^2}}$$

$$(f \circ f)(x)=\frac{2 f(x)}{\sqrt{1+9(f(x))^2}}=\frac{\frac{4 x}{\sqrt{1+9 x^2}}}{\sqrt{1+9 \times \frac{4 x^2}{1+9 x^2}}}=\frac{4 x}{\sqrt{1+45 x^2}}$$

$$(f \circ f \circ f)(x)=\frac{4 \times \frac{2 x}{\sqrt{1+9 x^2}}}{\sqrt{1+45 \times \frac{4 x^2}{1+9 x^2}}}=\frac{8 x}{\sqrt{1+21 \times 9 x^2}}$$

$$(f \circ f \circ f \circ f)(x)=\frac{16 x}{\sqrt{1+85 \times 9 x^2}}$$

$$\Rightarrow \alpha$$ is $$10^{\text {th }}$$ term of $$1,5,21,85, \ldots \alpha$$ is $$10^{\text {th }}$$ term of

$$\begin{aligned}
& \frac{\left(2^1\right)^2-1}{3}, \frac{\left(2^2\right)^2-1}{3}, \frac{\left(2^3\right)^2-1}{3}, \frac{\left(2^4\right)^2-1}{3}, \ldots \\
\Rightarrow \quad & \alpha=\frac{\left(2^{10}\right)^2-1}{3} \\
\Rightarrow \quad & \sqrt{3 \alpha+1}=2^{10}=1024
\end{aligned}$$

</details>

---

### Q94. (JEE MAIN 2024 · medium)

Let $$\mathrm{A}=\{1,2,3, \ldots, 7\}$$ and let $$\mathrm{P}(\mathrm{A})$$ denote the power set of $$\mathrm{A}$$. If the number of functions $$f: \mathrm{A} \rightarrow \mathrm{P}(\mathrm{A})$$ such that $$\mathrm{a} \in f(\mathrm{a}), \forall \mathrm{a} \in \mathrm{A}$$ is $$\mathrm{m}^{\mathrm{n}}, \mathrm{m}$$ and $$\mathrm{n} \in \mathrm{N}$$ and $$\mathrm{m}$$ is least, then $$\mathrm{m}+\mathrm{n}$$ is equal to _________.


**Answer:** 44

<details><summary>Solution</summary>

$$\begin{aligned}
& f: A \rightarrow P(A) \\
& a \in f(a)
\end{aligned}$$

That means '$$a$$' will connect with subset which contain element '$$a$$'.

Total options for 1 will be $$2^6$$. (Because $$2^6$$ subsets contains 1)

Similarly, for every other element

Hence, total is $$2^6 \times 2^6 \times 2^6 \times 2^6 \times 2^6 \times 2^6 \times 2^6=2^{42}$$

Ans. $$2+42=44$$

</details>

---

### Q95. (JEE MAIN 2024 · medium)

Let the range of the function $$f(x)=\frac{1}{2+\sin 3 x+\cos 3 x}, x \in \mathbb{R}$$ be $$[a, b]$$. If $$\alpha$$ and $$\beta$$ ar respectively the A.M. and the G.M. of $$a$$ and $$b$$, then $$\frac{\alpha}{\beta}$$ is equal to

A. $$\pi$$
B. $$\sqrt{\pi}$$
C. $$\sqrt{2}$$
D. 2

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& F(x)=\frac{1}{2+\sin 3 x+\cos 3 x}, x \in \mathbb{R} \\
& \sin 3 x+\cos 3 x \in[-\sqrt{2}, \sqrt{2}] \\
& 2+\sin 3 x+\cos 3 x \in[2-\sqrt{2}, 2+\sqrt{2}] \\
& \Rightarrow \frac{1}{2+\sin 3 x+\cos 3 x} \in\left[\frac{1}{2+\sqrt{2}}, \frac{1}{2-\sqrt{2}}\right] \\
& \Rightarrow a=\frac{1}{2+\sqrt{2}}, b=\frac{1}{2-\sqrt{2}} \\
& \alpha=\frac{a+b}{2}=\frac{\frac{1}{2+\sqrt{2}}+\frac{1}{2-\sqrt{2}}}{2} \\
& =\frac{4}{2 \times 2}=1 \\
& \beta=\sqrt{a b}=\sqrt{\left(\frac{1}{2+\sqrt{2}}\right) \times\left(\frac{1}{2-\sqrt{2}}\right)} \\
& =\sqrt{\frac{1}{2}}=\frac{1}{\sqrt{2}} \\
& \Rightarrow \frac{\alpha}{\beta}=\sqrt{2} \\
\end{aligned}$$

</details>

---

### Q96. (JEE MAIN 2024 · medium)

If the domain of the function $$f(x)=\sin ^{-1}\left(\frac{x-1}{2 x+3}\right)$$ is $$\mathbf{R}-(\alpha, \beta)$$, then $$12 \alpha \beta$$ is equal to :

A. 40
B. 36
C. 24
D. 32

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{array}{ll}
f(x)=\sin ^{-1}\left(\frac{x-1}{2 x+3}\right) & \\
-1 \leq \frac{x-1}{2 x+3} \leq 1 & \frac{x-1}{2 x+3}+1 \geq 0 \\
\frac{x-1}{2 x+3}-1 \leq 0 & \frac{x-1+2 x+3}{2 x+3} \geq 0 \\
\frac{x-1-2 x-3}{2 x+3} \leq 0 & \frac{3 x+2}{2 x+3} \geq 0
\end{array}
$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lw3c14xb/42504263-4110-4311-9e4d-11eb95a83473/f131dbf0-1041-11ef-9f6c-75804a813f04/file-jaoe38c1lw3c14xc.png)

$$\begin{aligned}
& \frac{-x-4}{2 x+3} \leq 0 \\
& \frac{x+4}{2 x+3} \geq 0
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lw3c32ar/ca8579c0-7ba5-4526-8059-fbf044a6256c/26c8bb30-1042-11ef-9f6c-75804a813f04/file-jaoe38c1lw3c32as.png)

$$\begin{aligned}
& x \in(-\infty,-4] \cup\left[\frac{-2}{3}, \infty\right) \\
& \text { Domain : } R-\left(-4, \frac{-2}{3}\right) \\
& \alpha=-4 \\
& \beta=\frac{-2}{3} \\
& 12 \times \alpha \beta=12 \times 4 \times \frac{2}{3}=32
\end{aligned}$$

</details>

---

### Q97. (JEE MAIN 2024 · medium)

Let $$f(x)=\left\{\begin{array}{ccc}-\mathrm{a} & \text { if } & -\mathrm{a} \leq x \leq 0 \\ x+\mathrm{a} & \text { if } & 0 0$$ and $$\mathrm{g}(x)=(f(|x|)-|f(x)|) / 2$$. Then the function $$g:[-a, a] \rightarrow[-a, a]$$ is

A. neither one-one nor onto.
B. both one-one and onto.
C. one-one.
D. onto

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\left\{\begin{array}{l}
-a \quad \text { if }-a \leq x \leq 0 \\
x+a \quad \text { if } 0< x \leq a
\end{array}\right. \\
& f(|x|)=\left\{\begin{array}{cc}
-a & -a \leq|x| \leq 0 \\
|x|+a & \text { if } 0 < |x| \leq a
\end{array}\right.
\end{aligned}$$

$$|x|<0$$ is not possible, so

$$\begin{aligned}
& f(|x|)= \begin{cases}x+a & -a \leq x \leq 0 \\
-x+a & 0 < x \leq a\end{cases} \\
& |f(x)|= \begin{cases}a & -a \leq x \leq 0 \\
x+a & 0 < x \leq a\end{cases} \\
& h(x)= \begin{cases}-\frac{x}{2} & -a \leq x \leq 0 \\
0 & 0 < x \leq a\end{cases}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lw4k23pz/525fa5bf-d94c-4b57-ab0f-dd8a7e2507fb/1dc1b670-10ee-11ef-8836-ed8ff380bbe9/file-1lw4k23q0.png)

Neither one-one nor onto.

</details>

---

### Q98. (JEE MAIN 2024 · medium)

If the function $$f(x)=\left(\frac{1}{x}\right)^{2 x} ; x>0$$ attains the maximum value at $$x=\frac{1}{\mathrm{e}}$$ then :

A. $$\mathrm{e}^\pi<\pi^{\mathrm{e}}$$
B. $$\mathrm{e}^{2 \pi}<(2 \pi)^{\mathrm{e}}$$
C. $$(2 e)^\pi>\pi^{(2 e)}$$
D. $$\mathrm{e}^\pi>\pi^{\mathrm{e}}$$

**Answer:** D

<details><summary>Solution</summary>

$$f\left(\frac{1}{\pi}\right)$$\begin{aligned}
& \Rightarrow\left(\frac{1}{1}\right)^{\frac{2}{\pi}}<\left(\frac{1}{\frac{1}{e}}\right)^{\frac{2}{e}} \\
& \Rightarrow(\pi)^{\frac{2}{\pi}}<(e)^{\frac{2}{e}} \\
& \Rightarrow \pi^e < e^\pi
\end{aligned}$$

</details>

---

### Q99. (JEE MAIN 2024 · easy)

Let $$f(x)=\frac{1}{7-\sin 5 x}$$ be a function defined on $$\mathbf{R}$$. Then the range of the function $$f(x)$$ is equal to :

A. $$\left[\frac{1}{8}, \frac{1}{5}\right]$$
B. $$\left[\frac{1}{7}, \frac{1}{6}\right]$$
C. $$\left[\frac{1}{7}, \frac{1}{5}\right]$$
D. $$\left[\frac{1}{8}, \frac{1}{6}\right]$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\frac{1}{7-\sin 5 x} \\\\
& -1 \leq \sin 5 x \leq 1 \\\\
& -1 \leq-\sin 5 x \leq 1 \\\\
& -1+7 \leq 7-\sin 5 x \leq 1+7 \\\\
& 6 \leq 7-\sin 5 x \leq 8 \\\\
& \frac{1}{8} \leq \frac{1}{7-\sin 5 x} \leq \frac{1}{6} \\\\
& \frac{1}{8} \leq f(x) \leq \frac{1}{6} \\\\
& \text { Range }=\left[\frac{1}{8}, \frac{1}{6}\right]
\end{aligned}$$

</details>

---

### Q100. (JEE MAIN 2024 · medium)

The function $$f(x)=\frac{x^2+2 x-15}{x^2-4 x+9}, x \in \mathbb{R}$$ is

A. both one-one and onto.
B. onto but not one-one.
C. neither one-one nor onto.
D. one-one but not onto.

**Answer:** C

<details><summary>Solution</summary>

The function $ f(x)=\frac{x^2+2x-15}{x^2-4x+9}, x \in \mathbb{R} $ can be simplified to $ f(x)=\frac{(x-3)(x+5)}{x^2-4x+9} $.

For $ x=3 $ and $ x=-5 $, $ f(x) $ equals 0. Therefore, $ f(x) $ is not one-one as it yields the same output for different input values.

The range of $ f(x) $ is $ [-2, 1.6] $, indicating that $ f(x) $ does not cover all possible real values. Consequently, $ f(x) $ is not onto.

Thus, the function is neither one-one nor onto.

</details>

---

### Q101. (JEE MAIN 2024 · medium)

Let $$f, g: \mathbf{R} \rightarrow \mathbf{R}$$ be defined as :

$$f(x)=|x-1| \text { and } g(x)= \begin{cases}\mathrm{e}^x, & x \geq 0 \\ x+1, & x \leq 0 .\end{cases}$$

Then the function $$f(g(x))$$ is

A. neither one-one nor onto.
B. one-one but not onto.
C. both one-one and onto.
D. onto but not one-one.

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)= \begin{cases}x-1, & x \geq 1 \\
1-x & x<0\end{cases} \\
& g(x)=\left\{\begin{array}{cc}
e^x & ; \quad x \geq 0 \\
x+1 & ; \quad x \leq 0
\end{array}\right.
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lwelk3uw/46e00973-b9cb-4a02-b3d4-b1b1a19ec9fa/d20cd080-1673-11ef-97a1-518a89cfb45d/file-1lwelk3ux.png)

$$\begin{aligned}
f(g(x)) & = \begin{cases}g(x)-1, & g(x) \geq 1 \\
1-g(x) & g(x)<1\end{cases} \\
& =\left\{\begin{array}{cl}
e^x-1 & x \geq 0 \\
-x & x<0
\end{array}\right.
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lwemmte7/0b8f7144-df01-42b2-8694-08cedef5dd1e/06860df0-1678-11ef-922a-09b27e16ac69/file-1lwemmte8.png)

</details>

---

### Q102. (JEE MAIN 2024 · medium)

Let $$A=\{1,3,7,9,11\}$$ and $$B=\{2,4,5,7,8,10,12\}$$. Then the total number of one-one maps $$f: A \rightarrow B$$, such that $$f(1)+f(3)=14$$, is :

A. 120
B. 180
C. 240
D. 480

**Answer:** C

<details><summary>Solution</summary>

$$f(1)+f(3)=14$$

Case I

$$\begin{aligned}
& f(1)=2, f(3)=12 \\
& f(1)=12, f(3)=2
\end{aligned}$$

Total one-one function

$$\begin{aligned}
& =2 \times 5 \times 4 \times 3 \\
& =120
\end{aligned}$$

Case II

$$\begin{aligned}
& f(1)=4, f(3)=10 \\
& f(1)=10, f(3)=4
\end{aligned}$$

Total one-one function

$$\begin{aligned}
& =2 \times 5 \times 4 \times 3 \\
& =120 \\
& \text { Total cases }=120+120=240
\end{aligned}$$

</details>

---

### Q103. (JEE MAIN 2024 · medium)

If the domain of the function 

$f(x)=\frac{\sqrt{x^2-25}}{\left(4-x^2\right)}+\log _{10}\left(x^2+2 x-15\right)$ is $(-\infty, \alpha) \cup[\beta, \infty)$, then $\alpha^2+\beta^3$ is equal to :

A. 140
B. 175
C. 125
D. 150

**Answer:** D

<details><summary>Solution</summary>

To find the domain of the function 
$$f(x) = \frac{\sqrt{x^2-25}}{(4-x^2)}+\log_{10}(x^2+2x-15),$$ 
we need to consider the domain conditions for both the square root function and the logarithmic function.

The square root function $\sqrt{x^2-25}$ requires that the argument of the square root be non-negative, so
$$x^2 - 25 \geq 0.$$
This inequality is satisfied when
$$x \leq -5 \quad \text{or} \quad x \geq 5.$$

The denominator of the rational part of $f(x)$, $(4-x^2)$, cannot be zero, otherwise, the function will become undefined due to division by zero. Thus, we must have
$$4 - x^2 \neq 0.$$
This inequality is violated when
$$x = \pm2.$$

Combining these conditions gives us the domain for the rational part of the function:
$$x \in (-\infty, -5] \cup (5, \infty) \quad \text{and} \quad x \neq 2,-2.$$

Moving on to the logarithmic function, $\log_{10}(x^2+2x-15)$, the argument must be positive:
$$x^2 + 2x - 15 > 0.$$
This is a quadratic inequality, which we can factor to find the solution:
$$(x+5)(x-3) > 0.$$
From this, we see that the inequality is satisfied for
$$x < -5 \quad \text{or} \quad x > 3.$$

The overall domain of $f(x)$ is the intersection of the domains for each piece. Taking the intersection of the two sets gives us:
$$x \in (-\infty, -5) \cup (5, \infty),$$

Since the question states that the domain is of the form $(-\infty, \alpha) \cup [\beta, \infty)$, we can infer that
$$\alpha = -5 \quad \text{and} \quad \beta = 5.$$

We calculate $\alpha^2 + \beta^3$ as follows:
$$\alpha^2 + \beta^3 = (-5)^2 + 5^3 = 25 + 125 = 150.$$

So the correct answer, representing the sum of $\alpha^2$ and $\beta^3$, is:
Option D $150$.

</details>

---

### Q104. (JEE MAIN 2024 · medium)

Let $f: \mathbf{R} \rightarrow \mathbf{R}$ and $g: \mathbf{R} \rightarrow \mathbf{R}$ be defined as 

$f(x)=\left\{\begin{array}{ll}\log _{\mathrm{e}} x, & x>0 \\ \mathrm{e}^{-x}, & x \leq 0\end{array}\right.$ and 

$g(x)=\left\{\begin{array}{ll}x, & x \geqslant 0 \\ \mathrm{e}^x, & x<0\end{array}\right.$. Then, gof : $\mathbf{R} \rightarrow \mathbf{R}$ is :

A. one-one but not onto
B. neither one-one nor onto
C. onto but not one-one
D. both one-one and onto

**Answer:** B

<details><summary>Solution</summary>

Given, $f(x)=\left\{\begin{array}{ll}\log _{\mathrm{e}} x, & x>0 \\ \mathrm{e}^{-x}, & x \leq 0\end{array}\right.$ and 

$g(x)=\left\{\begin{array}{ll}x, & x \geqslant 0 \\ \mathrm{e}^x, & x<0\end{array}\right.$

then $g \circ f(x)$ $=g(f(x))$

$\begin{aligned} & \mathrm{g}(\mathrm{f}(\mathrm{x}))=\left\{\begin{array}{l}f(x), f(x) \geq 0 \\ e^{f(x)}, f(x)<0\end{array}\right. \\\\ & \mathrm{g}(\mathrm{f}(\mathrm{x}))=\left\{\begin{array}{l}e^{-x},(-\infty, 0] \\ e^{\ln x},(0,1) \\ \ln x,[1, \infty)\end{array}\right.\end{aligned}$

$g(f(x))=\left\{\begin{array}{c}e^{-x},(-\infty, 0] \\ x,(0,1) \\ \ln x,[1, \infty)\end{array}\right.$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ltao3w7v/14f352dd-3dd6-4237-8545-8edf0028c3df/01db21c0-d8e6-11ee-a868-79761dafd483/file-6y3zli1ltao3w7w.png)

 From the graph of $g(f(x))$, we can say

$\mathrm{g}(\mathrm{f}(\mathrm{x})) \Rightarrow$ Many one into

</details>

---

### Q105. (JEE MAIN 2024 · medium)

If $$f(x)=\frac{4 x+3}{6 x-4}, x \neq \frac{2}{3}$$ and $$(f \circ f)(x)=g(x)$$, where $$g: \mathbb{R}-\left\{\frac{2}{3}\right\} \rightarrow \mathbb{R}-\left\{\frac{2}{3}\right\}$$, then $$(g ogog)(4)$$ is equal to

A. $$-4$$
B. $$\frac{19}{20}$$
C. $$-\frac{19}{20}$$
D. 4

**Answer:** D

<details><summary>Solution</summary>

To find $$(g \circ g \circ g)(4),$$ we first need to understand the composition of $$f$$ with itself, i.e., $$(f \circ f)(x) = f(f(x)) = g(x).$$ We can then repeatedly apply $$g$$ to get the given expression.

First, let's calculate $$(f \circ f)(x) = g(x):$$

$$g(x) = (f \circ f)(x) = f(f(x))$$

$$= f\left(\frac{4x+3}{6x-4}\right)$$

To evaluate this expression, we substitute $$\frac{4x+3}{6x-4}$$ for $$x$$ in the function $$f(x):$$

$$g(x) = f\left(\frac{4x+3}{6x-4}\right) = \frac{4\left(\frac{4x+3}{6x-4}\right) + 3}{6\left(\frac{4x+3}{6x-4}\right) - 4}$$

Now, we simplify the expression:

$$g(x) = \frac{4(4x+3) + 3(6x-4)}{6(4x+3) - 4(6x-4)}$$

$$= \frac{16x + 12 + 18x - 12}{24x + 18 - 24x + 16}$$

$$= \frac{34x}{34}$$

$$= x$$

So, $$g(x) = x$$ for all $$x$$ in the domain of $$g$$, which is $$\mathbb{R}-\left\{\frac{2}{3}\right\}$$. It's important to note that the domain restriction is preserved through the composition because $$f(x)$$ has a vertical asymptote at $$x = \frac{2}{3}$$ which doesn't intersect the graph.

So, $$g(x)$$ is the identity function on its domain, which means that applying $$g$$ any number of times will result in the same input for $$x$$ in the given domain. Hence, we have:

$$ (g \circ g \circ g \circ g)(4) = g(g(g(g(4)))) = g(g(g(4))) = g(g(4)) = g(4) = 4 $$

This corresponds to option D, which is $$4$$.

</details>

---

### Q106. (JEE MAIN 2024 · medium)

If the domain of the function $$f(x)=\log _e\left(\frac{2 x+3}{4 x^2+x-3}\right)+\cos ^{-1}\left(\frac{2 x-1}{x+2}\right)$$ is $$(\alpha, \beta]$$, then the value of $$5 \beta-4 \alpha$$ is equal to

A. 9
B. 12
C. 11
D. 10

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{2 x+3}{4 x^2+x-3}>0 \text { and }-1 \leq \frac{2 x-1}{x+2} \leq 1 \\
& \frac{2 x+3}{(4 x-3)(x+1)}>0 \quad \frac{3 x+1}{x+2} \geq 0 \& \frac{x-3}{x+2} \leq 0
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsoxumdb/8342ad24-c8e3-4299-8fcb-c60fcb809b21/dcf834f0-ccf2-11ee-a330-494dca5e9a63/file-6y3zli1lsoxumdc.png)

$$(-\infty,-2) \cup\left[\frac{-1}{3}, \infty\right)$$ ..... (1)

$$(-2,3]$$ ..... (2)

$$\left[\frac{-1}{3}, 3\right]$$ ..... (3) $$\quad (1) \cap(2) \cap(3)$$

$$\begin{aligned}
& \left(\frac{3}{4}, 3\right] \\
& \alpha=\frac{3}{4} \beta=3 \\
& 5 \beta-4 \alpha=15-3=12
\end{aligned}$$

</details>

---

### Q107. (JEE MAIN 2024 · medium)

If the domain of the function $$f(x)=\cos ^{-1}\left(\frac{2-|x|}{4}\right)+\left\{\log _e(3-x)\right\}^{-1}$$ is $$[-\alpha, \beta)-\{\gamma\}$$, then $$\alpha+\beta+\gamma$$ is equal to :

A. 11
B. 12
C. 9
D. 8

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& -1 \leq\left|\frac{2-|x|}{4}\right| \leq 1 \\
& \Rightarrow\left|\frac{2-|x|}{4}\right| \leq 1 \\
& -4 \leq 2-|x| \leq 4 \\
& -6 \leq-|x| \leq 2 \\
& -2 \leq|x| \leq 6 \\
& |x| \leq 6
\end{aligned}$$

$$\Rightarrow x \in[-6,6]$$ .... (1)

Now, $$3-x\ne 1$$

And $$x\ne2$$ .... (2)

and $$3-x>0$$

$$x$$\begin{aligned}
& \text { From (1), (2) and (3) } \\
& \Rightarrow x \in[-6,3)-\{2\} \\
& \alpha=6 \\
& \beta=3 \\
& \gamma=2 \\
& \alpha+\beta+\gamma=11
\end{aligned}$$

</details>

---

### Q108. (JEE MAIN 2024 · medium)

If $$f(x)=\left\{\begin{array}{cc}2+2 x, & -1 \leq x < 0 \\ 1-\frac{x}{3}, & 0 \leq x \leq 3\end{array} ; g(x)=\left\{\begin{array}{cc}-x, & -3 \leq x \leq 0 \\ x, & 0 < x \leq 1\end{array}\right.\right.$$, then range of $$(f o g)(x)$$ is

A. $$[0,1)$$
B. $$[0,3)$$
C. $$(0,1]$$
D. $$[0,1]$$

**Answer:** D

<details><summary>Solution</summary>

$$f(g(x)) = \left\{ {\matrix{
   {2 + 2g(x),} & { - 1 \le g(x) < 0} & {.....(1)}  \cr 
   {1 - {{g(x)} \over 3},} & {0 \le g(x) \le 3} & {.....(2)}  \cr 

 } } \right.$$

$$\text { By (1) } x \in \phi$$

And by (2) $$x \in[-3,0]$$ and $$x \in[0,1]$$

![](https://app-content.cdn.examgoal.net/image/1lt2y3n7n/57ad7e01-e1c9-4f79-b41c-30dff98ab61e/d0fe9930-d4a6-11ee-bdd1-01c80c3e2d9a/file-1lt2y3n7o.png)

Range of $$\mathrm{f(g(x))}$$ is $$[0,1]$$

</details>

---

### Q109. (JEE MAIN 2024 · medium)

Let $$f: \mathbf{R}-\left\{\frac{-1}{2}\right\} \rightarrow \mathbf{R}$$ and $$g: \mathbf{R}-\left\{\frac{-5}{2}\right\} \rightarrow \mathbf{R}$$ be defined as $$f(x)=\frac{2 x+3}{2 x+1}$$ and $$g(x)=\frac{|x|+1}{2 x+5}$$. Then, the domain of the function fog is :

A. $$\mathbf{R}-\left\{-\frac{7}{4}\right\}$$
B. $$\mathbf{R}$$
C. $$\mathbf{R}-\left\{-\frac{5}{2},-\frac{7}{4}\right\}$$
D. $$\mathbf{R}-\left\{-\frac{5}{2}\right\}$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& f(x)=\frac{2 x+3}{2 x+1} ; x \neq-\frac{1}{2} \\
& g(x)=\frac{|x|+1}{2 x+5}, x \neq-\frac{5}{2}
\end{aligned}$$

Domain of $$f(g(x))$$

$$f(g(x))=\frac{2 g(x)+3}{2 g(x)+1}$$

$$x \neq-\frac{5}{2}$$ and $$\frac{|x|+1}{2 x+5} \neq-\frac{1}{2}$$

$$x \in R-\left\{-\frac{5}{2}\right\}$$ and $$x \in R$$

$$\therefore$$ Domain will be $$\mathrm{R}-\left\{-\frac{5}{2}\right\}$$

</details>

---

### Q110. (JEE MAIN 2024 · medium)

The function $f: \mathbf{N}-\{1\} \rightarrow \mathbf{N}$; defined by $f(\mathrm{n})=$ the highest prime factor of $\mathrm{n}$, is :

A. one-one only
B. neither one-one nor onto
C. onto only
D. both one-one and onto

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{f}: \mathrm{N}-\{1\} \rightarrow \mathrm{N} \\
& \mathrm{f}(\mathrm{n})=\text { The highest prime factor of } \mathrm{n} . \\
& \mathrm{f}(2)=2 \\
& \mathrm{f}(4)=2 \\
& \Rightarrow \text { many one } \\
& 4 \text { is not image of any element } \\
& \Rightarrow \text { into }
\end{aligned}$$

Hence many one and into

Neither one-one nor onto.

</details>

---

### Q111. (JEE ADVANCED 2024 · hard)

Let $f: \mathbb{R} \rightarrow \mathbb{R}$ be a function such that $f(x+y)=f(x)+f(y)$ for all $x, y \in \mathbb{R}$, and $g: \mathbb{R} \rightarrow(0, \infty)$ be a function such that $g(x+y)=g(x) g(y)$ for all $x, y \in \mathbb{R}$. If $f\left(\frac{-3}{5}\right)=12$ and $g\left(\frac{-1}{3}\right)=2$, then the value of $\left(f\left(\frac{1}{4}\right)+g(-2)-8\right) g(0)$ is _________.


**Answer:** 51

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{f}(\mathrm{x}+\mathrm{y})=\mathrm{f}(\mathrm{x})+\mathrm{f}(\mathrm{y}) \quad \text{... (1)}\\
& \Rightarrow \quad \mathrm{f}(\mathrm{nx})=\operatorname{nf}(\mathrm{x}) \forall \mathrm{n} \in \mathrm{N} \quad \text{... (2)}
\end{aligned}$$

$$
\begin{array}{ll}
\text { Now } & \text { put } \mathrm{y}=-\mathrm{x} \text { in eq.(1) } \\
& \mathrm{f}(\mathrm{x})+\mathrm{f}(-\mathrm{x})=\mathrm{f}(0) \quad\{\mathrm{f}(0)=0\} \\
\Rightarrow \quad & \mathrm{f}(-\mathrm{x})=-\mathrm{f}(\mathrm{x}) \\
\Rightarrow \quad & \mathrm{f} \text { is odd function } \\
& \text { from eq. (2) } \\
& \mathrm{f}(-\mathrm{nx})=\mathrm{nf}(-\mathrm{x}) \\
\Rightarrow \quad & \mathrm{f}(-\mathrm{nx})=-\mathrm{nf}(\mathrm{x}) \\
\Rightarrow \quad & \mathrm{f}(\mathrm{mx})=\operatorname{mf}(\mathrm{x}) \forall \mathrm{m} \in \mathrm{Z}^{-} \quad \text{... (3)}\\
& \text {from eq. (2) and eq. (3) } \\
& \mathrm{f}(\mathrm{nx})=\mathrm{nf}(\mathrm{x}) \forall \mathrm{n} \in \mathrm{Z} \quad \text{... (4)}
\end{array}$$

$$\begin{aligned}
\text { Now } & \text { put } x=\frac{p}{q} \text { where } p, q \in Z, q \neq 0 \\
f\left(\frac{n p}{q}\right) & =n f\left(\frac{p}{q}\right) \forall n \in Z \\
\text { put } n & =q \\
& f(p)=q f\left(\frac{p}{q}\right)
\end{aligned}$$

$$\Rightarrow \quad \mathrm{pf}(1)=\mathrm{qf}\left(\frac{\mathrm{p}}{\mathrm{q}}\right) \quad \{\text{from eq.(4)}\}$$

Let $$f(1)=a$$

$$\begin{array}{ll}
\text { then } \quad & \mathrm{pa}=\mathrm{qf}\left(\frac{\mathrm{p}}{\mathrm{q}}\right) \\
& \mathrm{f}\left(\frac{\mathrm{p}}{\mathrm{q}}\right)=\frac{\mathrm{ap}}{\mathrm{q}} \\
\Rightarrow \quad & \mathrm{f}(\mathrm{x})=\mathrm{ax} \forall \mathrm{x} \in \mathbb{Q}
\end{array}$$

Now, $$f\left(\frac{-3}{5}\right)=a\left(\frac{-3}{5}\right)=12 \Rightarrow a=-20$$

$$\Rightarrow \quad \mathrm{f}(\mathrm{x})=-20 \mathrm{x} \forall \mathrm{x} \in \mathbb{Q} \quad \text{... (5)}$$

From the given functional equation it is not possible to find a unique function for irrational values of '$$x$$', there are infinitely many such functions satisfying given functional equation for irrational values of $$x$$, but in this problem we finally need the function at rational values of '$$x$$' only. So, for rational values of $$x$$ we are getting a unique function mentioned in (5).

Now, $$g(x+y)=g(x) \cdot g(y)$$

$$\begin{array}{ll}
\Rightarrow & \ln (\mathrm{g}(\mathrm{x}+\mathrm{y})=\ln (\mathrm{g}(\mathrm{x}))+\ln (\mathrm{g}(\mathrm{y})) \\
\text { Let } & \ln (\mathrm{g}(\mathrm{x}))=\mathrm{h}(\mathrm{x}) \\
\Rightarrow & \mathrm{h}(\mathrm{x}+\mathrm{y})=\mathrm{h}(\mathrm{x})+\mathrm{h}(\mathrm{y}) \\
\Rightarrow & \mathrm{h}(\mathrm{x})=\mathrm{kx} \forall \mathrm{x} \in \mathbb{Q} \\
\Rightarrow & \mathrm{g}(\mathrm{x})=\mathrm{e}^{\mathrm{kx}} \forall \mathrm{x} \in \mathbb{Q} \quad \text{... (6)}
\end{array}$$

$$\begin{aligned}
& \text { and } \quad \mathrm{g}\left(\frac{-1}{3}\right)=\mathrm{e}^{-\frac{\mathrm{K}}{3}}=2 \quad \Rightarrow \quad \mathrm{K}=-3 \ln 2 \\
& \Rightarrow \quad \mathrm{K}=\ln \left(\frac{1}{8}\right) \\
& \Rightarrow \quad \mathrm{g}(\mathrm{x})=\mathrm{e}^{\ln \left(\frac{1}{8}\right) \cdot \mathrm{x}}=\left(\frac{1}{8}\right)^x=2^{-3 \mathrm{x}} \forall \mathrm{x} \in \mathbb{Q}
\end{aligned}$$

Now, $$f\left(\frac{1}{4}\right)=-5, g(-2)=2^6=64$$

$$\mathrm{g}(0)=1$$

$$\begin{aligned}
\text{So} \quad & \left(\mathrm{f}\left(\frac{1}{4}\right)+\mathrm{g}(-2)-(8) \mathrm{g}(0)\right) \\
& =(-5+64-8)(1)=51
\end{aligned}$$

</details>

---

### Q112. (JEE ADVANCED 2024 · medium)

Let the function $f: \mathbb{R} \rightarrow \mathbb{R}$ be defined by

$$ f(x)=\frac{\sin x}{e^{\pi x}} \frac{\left(x^{2023}+2024 x+2025\right)}{\left(x^2-x+3\right)}+\frac{2}{e^{\pi x}} \frac{\left(x^{2023}+2024 x+2025\right)}{\left(x^2-x+3\right)} . $$

Then the number of solutions of $f(x)=0$ in $\mathbb{R}$ is _________.


**Answer:** 1

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{f}(\mathrm{x})=\frac{\left(\mathrm{x}^{2023}+2024 \mathrm{x}+2025\right)}{\mathrm{e}^{\pi \mathrm{x}}\left(\mathrm{x}^2-\mathrm{x}+3\right)}(\sin \mathrm{x}+2) \\
& \because(\sin \mathrm{x}+2) \text { is never zero } \\
& \therefore \text { for } \mathrm{x}^{2223}+2024 \mathrm{x}+2025=0 \\
& \text { let } \phi(\mathrm{x})=\mathrm{x}^{2023}+2024 \mathrm{x}+2025 \\
& \phi^{\prime}(\mathrm{x})=2023 \mathrm{x}^{2022}+2024>0 \forall \mathrm{x} \in \mathrm{R} \\
& \therefore \phi(\mathrm{x}) \text { is an Strictly Increasing function } \\
& \therefore \phi(\mathrm{x})=0 \text { for exactly one value of } \mathrm{x} \\
& \therefore \mathrm{f}(\mathrm{x})=0 \text { has one solution }
\end{aligned}$$

</details>

---

### Q113. (JEE MAIN 2023 · medium)

Let $$\mathrm{A}=\{1,3,4,6,9\}$$ and $$\mathrm{B}=\{2,4,5,8,10\}$$. Let $$\mathrm{R}$$ be a relation defined on $$\mathrm{A} \times \mathrm{B}$$ such that $$\mathrm{R}=\left\{\left(\left(a_{1}, b_{1}\right),\left(a_{2}, b_{2}\right)\right): a_{1} \leq b_{2}\right.$$ and $$\left.b_{1} \leq a_{2}\right\}$$. Then the number of elements in the set R is :

A. 180
B. 26
C. 52
D. 160

**Answer:** D

<details><summary>Solution</summary>

Given that the sets are $A = \{1, 3, 4, 6, 9\}$ and $B = \{2, 4, 5, 8, 10\}$, for the relation $\mathrm{R}$ on the set $A \times B$, we need to find the combinations of pairs that satisfy the conditions $a_1 \leq b_2$ and $b_1 \leq a_2$. 

We find the number of combinations by considering the possible values for $b_2$ for each $a_1$ and the possible values for $a_2$ for each $b_1$ :

For each $a_1$ in $A = \{1, 3, 4, 6, 9\}$, the number of valid $b_2$ values in $B = \{2, 4, 5, 8, 10\}$ are :

- For $a_1 = 1$, there are 5 choices for $b_2$.

- For $a_1 = 3$, there are 4 choices for $b_2$.

- For $a_1 = 4$, there are 4 choices for $b_2$.

- For $a_1 = 6$, there are 2 choices for $b_2$.

- For $a_1 = 9$, there is 1 choice for $b_2$.

This results in a total of $5+4+4+2+1 = 16$ possible pairs $(a_1, b_2)$.

Similarly, for each $b_1$ in $B$, the number of valid $a_2$ values in $A$ are :

- For $b_1 = 2$, there are 4 choices for $a_2$.

- For $b_1 = 4$, there are 3 choices for $a_2$.

- For $b_1 = 5$, there are 2 choices for $a_2$.

- For $b_1 = 8$, there is 1 choice for $a_2$.

- For $b_1 = 10$, there are no choices for $a_2$.

This results in a total of $4+3+2+1+0 = 10$ possible pairs $(b_1, a_2)$.

Therefore, the total number of elements in the relation $\mathrm{R}$, which satisfies the given conditions, is $16 \times 10 = 160$.

So, the correct answer is 160.

</details>

---

### Q114. (JEE MAIN 2023 · medium)

An organization awarded 48 medals in event 'A', 25 in event 'B' and 18 in event 'C'. If these medals went to total 60 men and only five men got medals in all the three events, then, how many received medals in exactly two of three events?

A. 10
B. 15
C. 21
D. 9

**Answer:** C

<details><summary>Solution</summary>

- We are given the number of medals for events A, B, and C which are 48, 25, and 18 respectively. We are also given that the total number of unique medal recipients across all events is 60 and that 5 people received a medal in all three events.

- Using the Principle of Inclusion and Exclusion (PIE), we know that the total number of unique medal recipients can be calculated by adding the number of medal recipients in each event, subtracting the number of people who received a medal in any two events (to correct for double counting), and then adding back the number of people who received a medal in all three events (since we subtracted these people too much). 

Mathematically, this can be represented as :

|A ∪ B ∪ C| = |A| + |B| + |C| - |A ∩ B| - |B ∩ C| - |C ∩ A| + |A ∩ B ∩ C|

However, we want to find the total number of people who received a medal in any two events (which is represented by |A ∩ B| + |B ∩ C| + |C ∩ A| in the equation).

![](https://app-content.cdn.examgoal.net/image/6y3zli1ljaginws/88d6b048-49b9-4f92-be73-c0b995c4c9c3/29c085b0-12ce-11ee-9fec-35dc3a4c73b2/file-6y3zli1ljaginwt.png)

- To find this, we rearrange the PIE formula to solve for |A ∩ B| + |B ∩ C| + |C ∩ A| :

|A ∩ B| + |B ∩ C| + |C ∩ A| = |A| + |B| + |C| + |A ∩ B ∩ C| - |A ∪ B ∪ C|

Substituting the given values, we find that the total number of people who received a medal in any two events is 48 + 25 + 18 + 5 - 60 = 36.

- However, this includes people who received a medal in all three events, and we want to find the number of people who received a medal in exactly two events. Therefore, we need to subtract the people who received a medal in all three events from our calculated value. 

Since each person who received a medal in all three events is counted three times in |A ∩ B| + |B ∩ C| + |C ∩ A| (once for each pair of events), we subtract three times the number of people who received a medal in all three events from our calculated value:

Number of people who received a medal in exactly two events = |A ∩ B| + |B ∩ C| + |C ∩ A| - 3 $$ \times $$ |A ∩ B ∩ C|

Substituting the values we know, we find that the number of people who received a medal in exactly two events is 36 - 3 $$ \times $$ 5 = 21.

Therefore, 21 people received a medal in exactly two of the three events.

</details>

---

### Q115. (JEE MAIN 2023 · medium)

Let $$\mathrm{A}=\{2,3,4\}$$ and $$\mathrm{B}=\{8,9,12\}$$. Then the number of elements in the relation

$$\mathrm{R}=\left\{\left(\left(a_{1}, \mathrm{~b}_{1}\right),\left(a_{2}, \mathrm{~b}_{2}\right)\right) \in(A \times B, A \times B): a_{1}\right.$$ divides $$\mathrm{b}_{2}$$ and $$\mathrm{a}_{2}$$ divides $$\left.\mathrm{b}_{1}\right\}$$ is :

A. 18
B. 24
C. 36
D. 12

**Answer:** C

<details><summary>Solution</summary>

Given sets :

$ A = {2,3,4} $

$ B = {8,9,12} $

We want to find the number of elements of the form $( (a_1, b_1), (a_2, b_2) )$ such that :

- $ a_1 $ divides $ b_2 $

- $ a_2 $ divides $ b_1 $

For the first condition :

$ a_1 $ divides $ b_2 $

Given $ a_1 \in A $ and $ b_2 \in B $, we can list the pairs:

$ (a_1, b_2) \in {(2,8),(2,12),(3,9),(3,12),(4,8),(4,12)} $

This gives 6 pairs.

For the second condition, the pairs are the same, because it's just the reversed relation. So :

$ a_2 $ divides $ b_1 $

Again has 6 valid pairs.

Now, for every pair from the first condition, we can have any pair from the second condition. This leads to :

$ 6 \times 6 = 36 $
relations.

</details>

---

### Q116. (JEE MAIN 2023 · easy)

Let $$\mathrm{A}=\{1,2,3,4,5,6,7\}$$. Then the relation $$\mathrm{R}=\{(x, y) \in \mathrm{A} \times \mathrm{A}: x+y=7\}$$ is :

A. reflexive but neither symmetric nor transitive
B. transitive but neither symmetric nor reflexive
C. symmetric but neither reflexive nor transitive
D. an equivalence relation

**Answer:** C

<details><summary>Solution</summary>

Here, $A=\{1,2,3,4,5,6,7\}$

Since, $x+y=7 \Rightarrow y=7-x$

So, $\mathrm{R}=\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\}$

$\because(a, b) \in \mathrm{R} \Rightarrow(b, a) \in \mathrm{R}$

$\therefore \mathrm{R}$ is symmetric only.

</details>

---

### Q117. (JEE MAIN 2023 · hard)

Let $$P(S)$$ denote the power set of $$S=\{1,2,3, \ldots ., 10\}$$. Define the relations $$R_{1}$$ and $$R_{2}$$ on $$P(S)$$ as $$\mathrm{AR}_{1} \mathrm{~B}$$ if $$\left(\mathrm{A} \cap \mathrm{B}^{\mathrm{c}}\right) \cup\left(\mathrm{B} \cap \mathrm{A}^{\mathrm{c}}\right)=\emptyset$$ and $$\mathrm{AR}_{2} \mathrm{~B}$$ if $$\mathrm{A} \cup \mathrm{B}^{\mathrm{c}}=\mathrm{B} \cup \mathrm{A}^{\mathrm{c}}, \forall \mathrm{A}, \mathrm{B} \in \mathrm{P}(\mathrm{S})$$. Then :

A. only $$R_{2}$$ is an equivalence relation
B. both $$R_{1}$$ and $$R_{2}$$ are not equivalence relations
C. both $$R_{1}$$ and $$R_{2}$$ are equivalence relations
D. only $$R_{1}$$ is an equivalence relation

**Answer:** C

<details><summary>Solution</summary>

$\begin{aligned} & \mathrm{S}=\{1,2,3, \ldots \ldots 10\} \\\\ & \mathrm{P}(\mathrm{S})=\text { power set of } \mathrm{S} \\\\ & \mathrm{AR}_1 \mathrm{B} \Rightarrow(\mathrm{A} \cap \overline{\mathrm{B}}) \cup(\overline{\mathrm{A}} \cap \mathrm{B})=\phi \\\\ & \mathrm{R}_1 \text { is reflexive, symmetric } \\\\ & \text { For transitive } \\\\ & (\mathrm{A} \cap \overline{\mathrm{B}}) \cup(\overline{\mathrm{A}} \cap \mathrm{B})=\phi ;\{\mathrm{a}\}=\phi=\{\mathrm{b}\} \therefore \mathrm{A}=\mathrm{B} \\\\ & (\mathrm{B} \cap \overline{\mathrm{C}}) \cup(\overline{\mathrm{B}} \cap \mathrm{C})=\phi \therefore \mathrm{B}=\mathrm{C} \\\\ & \therefore \mathrm{A}=\mathrm{C} \text { equivalence. }\end{aligned}$
![](https://app-content.cdn.examgoal.net/image/1le5faj1z/fe5f5c16-ed0d-474b-8146-8a10ec18f85d/5e420070-ad0c-11ed-a86d-8dfe0389db88/file-1le5faj20.png)

$$
\mathrm{R}_2 \equiv \mathrm{A} \cup \overline{\mathrm{B}}=\overline{\mathrm{A}} \cup \mathrm{B}
$$

$\mathrm{R}_2 \rightarrow$ Reflexive, symmetric

**For transitive :**

![](https://app-content.cdn.examgoal.net/image/1le5faj1z/fe5f5c16-ed0d-474b-8146-8a10ec18f85d/5e420070-ad0c-11ed-a86d-8dfe0389db88/file-1le5faj20.png)

$\begin{aligned} & \mathrm{A} \cup \overline{\mathrm{B}}=\overline{\mathrm{A}} \cup \mathrm{B} \Rightarrow\{\mathrm{a}, \mathrm{c}, \mathrm{d}\}=\{\mathrm{b}, \mathrm{c}, \mathrm{d}\} \\\\ & \{\mathrm{a}\}=\{\mathrm{b}\} \therefore \mathrm{A}=\mathrm{B} \\\\ & \mathrm{B} \cup \overline{\mathrm{C}}=\overline{\mathrm{B}} \cup \mathrm{C} \Rightarrow \mathrm{B}=\mathrm{C} \\\\ & \therefore \mathrm{A}=\mathrm{C} \quad \therefore \mathrm{A} \cup \overline{\mathrm{C}}=\overline{\mathrm{A}} \cup \mathrm{C} \therefore \text { Equivalence }\end{aligned}$

</details>

---

### Q118. (JEE MAIN 2023 · medium)

Let $$R$$ be a relation on $$\mathbb{R}$$, given by $$R=\{(a, b): 3 a-3 b+\sqrt{7}$$ is an irrational number $$\}$$. Then $$R$$ is

A. an equivalence relation
B. reflexive and symmetric but not transitive
C. reflexive and transitive but not symmetric
D. reflexive but neither symmetric nor transitive

**Answer:** D

<details><summary>Solution</summary>

**For reflexive :**

$3 a-3 a+\sqrt{7}$ is an irrational number $\forall a \in R R$ is reflexive

**For symmetric :**

Let $3 a-3 b+\sqrt{7}$ is an irrational number

$\Rightarrow 3 b-3 a+\sqrt{7}$ is an irrational number

For example, Let $3 a-3 b=\sqrt{7}$

$\sqrt{7}+\sqrt{7}$ is irrational but $-\sqrt{7}+\sqrt{7}$ is not.

$\therefore R$ is not symmetric

**For transitive :**

Let $3 a-3 b+\sqrt{7}$ is irrational and $3 b-3 c+\sqrt{7}$ is irrational.

$\Rightarrow 3 a-3 c+\sqrt{7}$ is irrational.

For example, take $a=0, b=-\sqrt{7}, c=\frac{\sqrt{7}}{3}$

$R$ is not transitive.

</details>

---

### Q119. (JEE MAIN 2023 · medium)

Among the relations

$\mathrm{S}=\left\{(\mathrm{a}, \mathrm{b}): \mathrm{a}, \mathrm{b} \in \mathbb{R}-\{0\}, 2+\frac{\mathrm{a}}{\mathrm{b}}>0\right\}$

 and $\mathrm{T}=\left\{(\mathrm{a}, \mathrm{b}): \mathrm{a}, \mathrm{b} \in \mathbb{R}, \mathrm{a}^{2}-\mathrm{b}^{2} \in \mathbb{Z}\right\}$,

A. $\mathrm{S}$ is transitive but $\mathrm{T}$ is not
B. both $\mathrm{S}$ and $\mathrm{T}$ are symmetric
C. neither $S$ nor $T$ is transitive
D. $T$ is symmetric but $S$ is not

**Answer:** D

<details><summary>Solution</summary>

For relation $\mathrm{T}=\mathrm{a}^{2}-\mathrm{b}^{2}=-\mathrm{I}$

Then, $(\mathrm{b}, \mathrm{a})$ on relation $\mathrm{R}$

$\Rightarrow \mathrm{b}^{2}-\mathrm{a}^{2}=-\mathrm{I}$

$\therefore \mathrm{T}$ is symmetric

$\mathrm{S}=\left\{(\mathrm{a}, \mathrm{b}): \mathrm{a}, \mathrm{b} \in \mathrm{R}-\{0\}, 2+\frac{\mathrm{a}}{\mathrm{b}}>0\right\}$

$2+\frac{\mathrm{a}}{\mathrm{b}}>0 \Rightarrow \frac{\mathrm{a}}{\mathrm{b}}>-2, \Rightarrow \frac{\mathrm{b}}{\mathrm{a}}<\frac{-1}{2}$

If $(b, a) \in \mathbf{S}$ then

$2+\frac{\mathrm{b}}{\mathrm{a}}$ not necessarily positive

$\therefore \mathrm{S}$ is not symmetric

</details>

---

### Q120. (JEE MAIN 2023 · medium)

Let $$\mathrm{R}$$ be a relation on $$\mathrm{N} \times \mathbb{N}$$ defined by $$(a, b) ~\mathrm{R}~(c, d)$$ if and only if $$a d(b-c)=b c(a-d)$$. Then $$\mathrm{R}$$ is

A. symmetric and transitive but not reflexive
B. reflexive and symmetric but not transitive
C. transitive but neither reflexive nor symmetric
D. symmetric but neither reflexive nor transitive

**Answer:** D

<details><summary>Solution</summary>

Given, $(a, b) R(c, d) \Rightarrow a d(b-c)=b c(a-d)$

**Symmetric :**

(c, d) $R(a, b) \Rightarrow \operatorname{cb}(\mathrm{d}-\mathrm{a})=\mathrm{da}(\mathrm{c}-\mathrm{b}) $

$\Rightarrow$ Symmetric.

**Reflexive :**

(a, b) R (a, b) $\Rightarrow a b(b-a) \neq b a(a-b) $

$\Rightarrow$ Not reflexive.

**Transitive : **

$(2,3) \mathrm{R}(3,2)$ and $(3,2) \mathrm{R}(5,30)$ but

$((2,3),(5,30)) \notin \mathrm{R} $

$\Rightarrow$ Not transitive.

</details>

---

### Q121. (JEE MAIN 2023 · medium)

The minimum number of elements that must be added to the relation $$ \mathrm{R}=\{(\mathrm{a}, \mathrm{b}),(\mathrm{b}, \mathrm{c})\}$$ on the set $$\{a, b, c\}$$ so that it becomes symmetric and transitive is :

A. 7
B. 3
C. 4
D. 5

**Answer:** A

<details><summary>Solution</summary>

For symmetric $$(b,a),(c,b)\in R$$

For transitive $$(a,c)\in R$$

$$\Rightarrow (c,a)\in R$$

$$\therefore (a,b),(b,a)\in R$$

$$\Rightarrow (a,a)\in R$$

$$(b,c),(c,b)\in R$$

$$\Rightarrow (b,b)\in R,(c,c)\in R$$

7 elements must be added

</details>

---

### Q122. (JEE MAIN 2023 · medium)

Let R be a relation defined on $$\mathbb{N}$$ as $$a\mathrm{R}b$$ if $$2a+3b$$ is a multiple of $$5,a,b\in \mathbb{N}$$. Then R is

A. an equivalence relation
B. non reflexive
C. symmetric but not transitive
D. transitive but not symmetric

**Answer:** A

<details><summary>Solution</summary>

a R b if 2a + 3b = 5m, m $$\in$$ $$l$$

(1) $$(a,a) \in R$$ as $$2a + 3a = 5a,a \in N$$

Hence, R is reflexive

(2) If $$(a,b) \in R$$ then $$2a + 3 = 5m$$

Now, $$5(a + b) = 5n$$

$$3a + 2b + 2a + 3b = 5n$$

$$\therefore$$ $$3a + 2b = 5(n - m)$$

$$\therefore$$ $$(b,a) \in R$$

$$\therefore$$ R is symmetric

(3) If $$(a,b) \in R$$ and $$(b,c) \in R$$ then

$$2a + 3b = 5m,2b + 3c = 5n$$

$$ \Rightarrow 2a + 5b + 3c = 5(m + n)$$

$$ \Rightarrow 2a + 3c = 5(m = n - b)$$

$$\therefore$$ $$(a,c) \in R$$

$$\therefore$$ R is transitive

Hence, R is equivalence relation.

Option (1) is correct.

</details>

---

### Q123. (JEE MAIN 2023 · medium)

The relation $$\mathrm{R = \{ (a,b):\gcd (a,b) = 1,2a \ne b,a,b \in \mathbb{Z}\}}$$ is :

A. reflexive but not symmetric
B. transitive but not reflexive
C. symmetric but not transitive
D. neither symmetric nor transitive

**Answer:** D

<details><summary>Solution</summary>

Given,

(a, b) belongs to relation R if $$\gcd (a,b) = 1, 2a \ne b$$.

Here $$\gcd $$ means greatest common divisor. $$\gcd $$ of two numbers is the largest number that divides both of them.

(1) For Reflexive,

In $$aRa,\,\gcd (a,a) = a$$

$$\therefore$$ This relation is not reflexive.

(2) For Symmetric:

Take $a=2, b=1 \Rightarrow \operatorname{gcd}(2,1)=1$
Also $2 a=4 \neq b$

Now $$\gcd (b,a) = 1$$ $ \Rightarrow \operatorname{gcd}(1,2)=1$

and 2b should not be equal to a

But here, $2 b=2=a$

$\Rightarrow \mathrm{R}$ is not Symmetric

(3) For Transitive:

Let $\mathrm{a}=14, \mathrm{~b}=19, \mathrm{c}=21$

$\operatorname{gcd}(\mathrm{a}, \mathrm{b})=1, 2a \ne b$

$\operatorname{gcd}(\mathrm{b}, \mathrm{c})=1, 2b \ne c$

$\operatorname{gcd}(\mathrm{a}, \mathrm{c})=7, 2a \ne c$

Hence not transitive

$\Rightarrow R$ is neither symmetric nor transitive.

</details>

---

### Q124. (JEE MAIN 2023 · medium)

The number of elements in the set 

$\left\{n \in \mathbb{N}: 10 \leq n \leq 100\right.$ and $3^{n}-3$ is a multiple of 7$\}$ is ___________.


**Answer:** 15

<details><summary>Solution</summary>

To determine the number of elements in the given set, we need to find how many natural numbers $n$ between $10$ and $100$ (inclusive) satisfy the condition that $3^n - 3$ is a multiple of $7$.

Recall that for any integers $a$ and $b$, $a$ is a multiple of $b$ if there exists an integer $k$ such that $a = bk$. So in our case, we need to find how many $n$ satisfy the equation $3^n - 3 = 7k$ for some integer $k$.

Notice that $3^n - 3 = 3(3^{n-1} - 1)$. We want this expression to be a multiple of 7. Let's explore a few powers of 3 modulo 7:

$3^1 \equiv 3 \pmod{7}$

$3^2 \equiv 9 \equiv 2 \pmod{7}$

$3^3 \equiv 27 \equiv 6 \pmod{7}$

$3^4 \equiv 81 \equiv 4 \pmod{7}$

$3^5 \equiv 243 \equiv 5 \pmod{7}$

$3^6 \equiv 729 \equiv 1 \pmod{7}$

We observe that $3^n \pmod{7}$ follows a cycle of length 6. So, $3^{n-1} \pmod{7}$ also follows the same cycle, but shifted:

$3^0 \equiv 1 \pmod{7}$

$3^1 \equiv 3 \pmod{7}$

$3^2 \equiv 2 \pmod{7}$

$3^3 \equiv 6 \pmod{7}$

$3^4 \equiv 4 \pmod{7}$

$3^5 \equiv 5 \pmod{7}$

We want $3(3^{n-1} - 1) \equiv 0 \pmod{7}$, which means that $3^{n-1} - 1 \equiv 0 \pmod{7}$. From the cycle above, we see that this is true when $n-1$ is a multiple of 6, or equivalently, when $n$ is one more than a multiple of 6.

Now let's find the multiples of 6 between 10 and 100:

$12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96$

Adding 1 to each of these values, we get the set of natural numbers $n$ that satisfy the given condition:

$13, 19, 25, 31, 37, 43, 49, 55, 61, 67, 73, 79, 85, 91, 97$

There are 15 elements in this set. Therefore, the number of elements in the given set is $\boxed{15}$.

</details>

---

### Q125. (JEE MAIN 2023 · medium)

Let $A=\{1,2,3,4\}$ and $\mathrm{R}$ be a relation on the set $A \times A$ defined by 

$R=\{((a, b),(c, d)): 2 a+3 b=4 c+5 d\}$. Then the number of elements in $\mathrm{R}$ is ____________.


**Answer:** 6

<details><summary>Solution</summary>

$$
2a + 3b = 4c + 5d
$$

Given A = {1, 2, 3, 4}, the maximum value of $2a + 3b$ is 20, when (a, b) = (4, 4), and the minimum value of $4c + 5d$ is 9, when (c, d) = (1, 1). Therefore, the possible values for $2a + 3b = 4c + 5d$ are 9, 13, 14, 17, 18, and 19.

Now, let's find the combinations of (a, b), (c, d) that satisfy the given equation:

1. $2a + 3b = 9 \Rightarrow (a, b) = (3, 1) \Rightarrow (c, d) = (1, 1)$

2. $2a + 3b = 13 \Rightarrow (a, b) = (2, 3) \Rightarrow (c, d) = (2, 1)$

3. $2a + 3b = 14 \Rightarrow (a, b) = (4, 2) \Rightarrow (c, d) = (1, 2)$

4. $2a + 3b = 14 \Rightarrow (a, b) = (1, 4) \Rightarrow (c, d) = (1, 2)$

5. $2a + 3b = 17 \Rightarrow (a, b) = (4, 3) \Rightarrow (c, d) = (3, 1)$

6. $2a + 3b = 18 \Rightarrow (a, b) = (3, 4) \Rightarrow (c, d) = (2, 2)$

There are a total of 6 elements in the relation R for the given equation with the specified values of a, b, c, and d.

</details>

---

### Q126. (JEE MAIN 2023 · medium)

Let $$\mathrm{A}=\{-4,-3,-2,0,1,3,4\}$$ and $$\mathrm{R}=\left\{(a, b) \in \mathrm{A} \times \mathrm{A}: b=|a|\right.$$ or $$\left.b^{2}=a+1\right\}$$ be a relation on $$\mathrm{A}$$. Then the minimum number of elements, that must be added to the relation $$\mathrm{R}$$ so that it becomes reflexive and symmetric, is __________


**Answer:** 7

<details><summary>Solution</summary>

$$
\begin{aligned}
A & =\{-4,-3,-2,0,1,3,4\} \\\\
R= & \{(-4,4),(-3,3),(0,0),(1,1) \\
& (3,3),(4,4),(0,1),(3,-2)\}
\end{aligned}
$$

Relation to be reflexive $(a, a) \in R \forall a \in A$

$\Rightarrow (-4,-4),(-3,-3),(-2,-2)$ also should be added in $R$.

Relation to be symmetric if $(a, b) \in R$, then $(b, a) \in R \forall a, b \in A$

$\Rightarrow (4,-4),(3,-3),(1,0),(-2,3)$ also should be added in $R$

$\Rightarrow$ Minimum number of elements to be added to $R=3+4=7$

</details>

---

### Q127. (JEE MAIN 2023 · medium)

The number of relations, on the set $$\{1,2,3\}$$ containing $$(1,2)$$ and $$(2,3)$$, which are reflexive and transitive but not symmetric, is __________.


**Answer:** 3

<details><summary>Solution</summary>

To find the number of such relations, let's first understand what it means for a relation to be reflexive, transitive, and not symmetric.

A relation $$R$$ on a set $$S$$ is **reflexive** if every element is related to itself. That is, $$(a, a) \in R$$ for all $$a \in S$$.

A relation is **transitive** if whenever $$(a, b) \in R$$ and $$(b, c) \in R$$, then it must also be the case that $$(a, c) \in R$$.

A relation is **symmetric** if whenever $$(a, b) \in R$$, then $$(b, a) \in R$$ also.

Since we are looking for relations that are reflexive and transitive but not symmetric, we will need to include certain elements and exclude others.

First, for the relation to be reflexive on the set $$\{1,2,3\}$$, it must contain $$(1,1), (2,2),$$ and $$(3,3)$$.

Given that the relation must contain $$(1,2)$$ and $$(2,3)$$ and be transitive, it must also contain $$(1,3)$$ because if $$(1,2)$$ and $$(2,3)$$ are included, then to maintain transitivity, $$(1,3)$$ must be included as well.

So far, the must-have elements of the desired relation are:

- For reflexivity: $$(1,1), (2,2), (3,3)$$

- Given in the problem: $$(1,2), (2,3)$$

- For transitivity (induced by given elements): $$(1,3)$$

"To maintain a relation that is reflexive, transitive, and not symmetric, we must carefully select additional pairs beyond the reflexive minimum $(1,1), (2,2), (3,3)$, and the given $(1,2), (2,3)$, which also necessitates $(1,3)$ due to transitivity. While including pairs such as $(2,1)$, $(3,1)$, or $(3,2)$ could potentially introduce symmetry, we can include some of these pairs as long as the resulting relation does not fulfill the condition for symmetry for all elements. This means we can include one or more of these pairs if doing so does not result in every pair being mirrored (i.e., for every $(a,b) \in R$, $(b,a) \in R$ is not required), thus keeping the relation not symmetric. The key is ensuring that the inclusion of any such pair does not lead to a situation where for every $(a,b)$ in the relation, the reverse $(b,a)$ also exists, which would make the relation symmetric, contradicting our requirement."

1. R_{1} = {(1,1), (2,2), (3,3), (1,2), (2,3), (1,3)}

  

 Here, none of (2,1), (3,2), (3,1) are in R_{1}. 

2. R_{2} = {(1,1), (2,2), (3,3), (1,2), (2,3), (1,3), (2,1)}

   Here, only (2,1) is in R_{2}, and neither (3,2) nor (3,1) are in R_{2}.

3. R_{3} = {(1,1), (2,2), (3,3), (1,2), (2,3), (1,3), (3,2)}

 

  Here, only (3,2) is in R_{3}, and neither (2,1) nor (3,1) are in R_{3}.

</details>

---

### Q128. (JEE MAIN 2023 · medium)

The number of elements in the set $$\{ n \in Z:|{n^2} - 10n + 19| < 6\} $$ is _________.


**Answer:** 6

<details><summary>Solution</summary>

Given, $\left|n^2-10 n+19\right| 0 & \text { and }\quad n^2-10 n+13  0 & \text { and }  n=\frac{10 \pm \sqrt{100-52}}{2}<0
\end{array}
$$

$\Rightarrow n \in \mathbb{Z}-\{5\}$

$$
\begin{array}{lr}
& \therefore n \in[5-2 \sqrt{3}, 5+2 \sqrt{3}] \\\\
& \therefore n \in[13,8.3] \\\\
& \therefore n=2,3,4,5,6,7,8
\end{array}
$$

Thus, number of element in the set is ' 6 '

</details>

---

### Q129. (JEE MAIN 2023 · medium)

Let $$A=\{0,3,4,6,7,8,9,10\}$$ and $$R$$ be the relation defined on $$A$$ such that $$R=\{(x, y) \in A \times A: x-y$$ is odd positive integer or $$x-y=2\}$$. The minimum number of elements that must be added to the relation $$R$$, so that it is a symmetric relation, is equal to ____________.


**Answer:** 19

<details><summary>Solution</summary>

We have, $A=\{0,3,4,6,7,8,9,10\}$

Case I : $x-y$ is odd, if one is odd and one is even and $x>y$. 

$\therefore$ Possibilites are $\{(3,0),(4,3),(6,3),(7,6),(7,4)$, $(7,0),(8,7),(8,3),(9,8),(9,6),(9,4),(9,0),(10,9),(10$, $7),(10,3)\}$ 

No. of cases $=15$ 

Case II : $x-y=2$ 

$\therefore$ Possibilities are $\{(6,4),(8,6),(9,7),(10,8)\}$ 

$\therefore$ No. of cases $=4$ 

So, minimum ordered pair to be added $=15+4=19$

</details>

---

### Q130. (JEE MAIN 2023 · medium)

Let $$\mathrm{A}=\{1,2,3,4, \ldots ., 10\}$$ and $$\mathrm{B}=\{0,1,2,3,4\}$$. The number of elements in the relation $$R=\left\{(a, b) \in A \times A: 2(a-b)^{2}+3(a-b) \in B\right\}$$ is ___________.


**Answer:** 18

<details><summary>Solution</summary>

Given sets :

A={1,2,3,4, ............,10}

 B={0,1,2,3,4}

We are looking for pairs $(a,b) \in A \times A$ such that :

$ 2(a-b)^2 + 3(a-b) \in B $

Let's break down the relation :

**Case 1 :** $ a-b = 0 $

$ 2(a-b)^2 + 3(a-b) = 0 $

Pairs : $(1,1), (2,2), (3,3), \ldots, (10,10)$ which gives 10 pairs.

**Case 2 :** $ a-b = 1 $

$ 2(a-b)^2 + 3(a-b) = 2(1) + 3(1) = 5 $

But 5 is not in B, so no pairs for this case.

**Case 3 :** $ a-b = -1 $

$ 2(a-b)^2 + 3(a-b) = 2(1) - 3(1) = -1 $

This value is not in B, so no pairs for this case.

**Case 4 :** $ a-b = 2 $

$ 2(a-b)^2 + 3(a-b) = 2(4) + 3(2) = 8+6 = 14 $

Again, 14 is not in B, so no pairs for this case.

**Case 5 :** $ a-b = -2 $

$ 2(a-b)^2 + 3(a-b) = 2(4) - 3(2) = 8 - 6 = 2 $

Pairs : $(1,3), (2,4), (3,5), (4,6), (5,7), (6,8), (7,9), (8,10)$ which gives 8 pairs.

For any other $ a-b $ value, the quadratic will grow larger than the maximum value in B, so we don't need to consider them.

In total, we have $ 10 + 8 = 18 $ pairs in the relation $ R $.

Therefore, the number of elements in the relation $ R $ is 18.

</details>

---

### Q131. (JEE MAIN 2023 · hard)

Let S = {1, 2, 3, 5, 7, 10, 11}. The number of non-empty subsets of S that have the sum of all elements a multiple of 3, is _____________.


**Answer:** 43

<details><summary>Solution</summary>

Elements of the type $3 \mathrm{k}=3$

Elements of the type $3 \mathrm{k}+1=1,7,9$

Elements of the type $3 \mathrm{k}+2=2,5,11$

Subsets containing one element $S_1=1$

Subsets containing two elements

$$
S_2={ }^3 C_1 \times{ }^3 C_1=9
$$

Subsets containing three elements

$$
\mathrm{S}_3={ }^3 \mathrm{C}_1 \times{ }^3 \mathrm{C}_1+1+1=11
$$

Subsets containing four elements

$$

\mathrm{S}_4={ }^3 \mathrm{C}_3+{ }^3 \mathrm{C}_3+{ }^3 \mathrm{C}_2 \times{ }^3 \mathrm{C}_2=11
$$

Subsets containing five elements

$$
\mathrm{S}_5={ }^3 \mathrm{C}_2 \times{ }^3 \mathrm{C}_2 \times 1=9
$$

Subsets containing six elements $\mathrm{S}_6=1$

Subsets containing seven elements $\mathrm{S}_7=1$

$$
\Rightarrow \text { sum }=43
$$

</details>

---

### Q132. (JEE MAIN 2023 · medium)

The minimum number of elements that must be added to the relation R = {(a, b), (b, c), (b, d)} on the set {a, b, c, d} so that it is an equivalence relation, is __________.


**Answer:** 13

<details><summary>Solution</summary>

$R=\{(a, b)(b, c)(b, d)\}$

$S:\{a, b, c, d\}$

Adding $(a, a),(b, b),(c, c),(d, d)$ make reflexive.

Adding $(b, a),(c, b),(d, b)$ make Symmetric

And adding $(a, d),(a, c)$ to make transitive

Further $(d, a) \&(c, a)$ to be added to make Symmetricity.

Further $(c, d) \&(d, c)$ also be added.

So total 13 elements to be added to make equivalence.

</details>

---

### Q133. (JEE MAIN 2023 · medium)

Let $$\mathrm{A}=\{1,2,3,4,5\}$$ and $$\mathrm{B}=\{1,2,3,4,5,6\}$$. Then the number of functions $$f: \mathrm{A} \rightarrow \mathrm{B}$$ satisfying $$f(1)+f(2)=f(4)-1$$ is equal to __________.


**Answer:** 360

<details><summary>Solution</summary>

Given that the function $$f : A \rightarrow B$$ satisfies the condition $$f(1) + f(2) = f(4) - 1$$, where the set $$A = \{1, 2, 3, 4, 5\}$$ and the set $$B = \{1, 2, 3, 4, 5, 6\}$$. 

We want to find out how many such functions exist.

First, observe that the condition $$f(1) + f(2) = f(4) - 1$$ can be rewritten as $$f(1) + f(2) + 1 = f(4)$$. So, the sum of $$f(1), f(2),$$ and 1 is equal to $$f(4)$$. Since $$f(4)$$ is a value in set B, it can take values from 1 to 6. 

The maximum value of $$f(1) + f(2) + 1$$ can be $$6 + 6 + 1 = 13$$, but this is more than 6 (the maximum value of $$f(4)$$), so it's not possible. Thus, the maximum value of $$f(4)$$ in this case can be 6.

Let's now analyze the number of functions for each value of $$f(4)$$ from 3 to 6 (we start from 3 because $$f(1)$$ and $$f(2)$$ take values from set B and their minimum sum plus 1 is 3):

1. When $$f(4) = 6$$, then $$f(1) + f(2) = 5$$. The pairs $$(f(1), f(2))$$ that satisfy this equation are $$(1, 4), (2, 3), (3, 2), (4, 1)$$. For each of these 4 cases, the functions $$f(3)$$ and $$f(5)$$ can each take 6 values from set B, resulting in $$4 \times 6 \times 6 = 144$$ functions.

2. When $$f(4) = 5$$, then $$f(1) + f(2) = 4$$. The pairs $$(f(1), f(2))$$ that satisfy this equation are $$(1, 3), (2, 2), (3, 1)$$. For each of these 3 cases, the functions $$f(3)$$ and $$f(5)$$ can each take 6 values from set B, resulting in $$3 \times 6 \times 6 = 108$$ functions.

3. When $$f(4) = 4$$, then $$f(1) + f(2) = 3$$. The pairs $$(f(1), f(2))$$ that satisfy this equation are $$(1, 2), (2, 1)$$. For each of these 2 cases, the functions $$f(3)$$ and $$f(5)$$ can each take 6 values from set B, resulting in $$2 \times 6 \times 6 = 72$$ functions.

4. When $$f(4) = 3$$, then $$f(1) + f(2) = 2$$. The only pair $$(f(1), f(2))$$ that satisfies this equation is $$(1, 1)$$. For this case, the functions $$f(3)$$ and $$f(5)$$ can each take 6 values from set B, resulting in $$1 \times 6 \times 6 = 36$$ functions.

Adding the numbers of functions from all these cases, we get a total of $$144 + 108 + 72 + 36 = 360$$ functions from $$A$$ to $$B$$ that satisfy the given condition.

Therefore, the number of functions $$f : A \rightarrow B$$ satisfying the condition $$f(1) + f(2) = f(4) - 1$$ is 360.

</details>

---

### Q134. (JEE MAIN 2023 · medium)

Let $$\mathrm{R}=\{\mathrm{a}, \mathrm{b}, \mathrm{c}, \mathrm{d}, \mathrm{e}\}$$ and $$\mathrm{S}=\{1,2,3,4\}$$. Total number of onto functions $$f: \mathrm{R} \rightarrow \mathrm{S}$$
such that $$f(\mathrm{a}) \neq 1$$, is equal to ______________.


**Answer:** 180

<details><summary>Solution</summary>

Total number of onto functions

$$
\begin{aligned}
& =\frac{5 !}{3 ! 2 !} \times 4 ! \\\\
& =\frac{5 \times 4}{2} \times 24=240
\end{aligned}
$$

When $f(a)=1$, number of onto functions

$$
\begin{aligned}
& =4 !+\frac{4 !}{2 ! 2 !} \times 3 ! \\\\
& =24+36=60
\end{aligned}
$$

So, required number of onto functions 

$=240-60=180$

</details>

---

### Q135. (JEE MAIN 2023 · medium)

If domain of the function $$\log _{e}\left(\frac{6 x^{2}+5 x+1}{2 x-1}\right)+\cos ^{-1}\left(\frac{2 x^{2}-3 x+4}{3 x-5}\right)$$ is $$(\alpha, \beta) \cup(\gamma, \delta]$$, then $$18\left(\alpha^{2}+\beta^{2}+\gamma^{2}+\delta^{2}\right)$$ is equal to ______________.


**Answer:** 20

<details><summary>Solution</summary>

Domain of $\log _e\left(\frac{6 x^2+5 x+1}{2 x-1}\right)$

So, $\frac{6 x^2+5 x+1}{2 x-1}>0$

$$
\begin{aligned}
& \Rightarrow \frac{(3 x+1)(2 x+1)}{2 x-1}>0 \\\\
& \Rightarrow x \in\left(\frac{-1}{2}, \frac{-1}{3}\right) \cup\left(\frac{1}{2}, \infty\right)
\end{aligned}
$$

Domain of
$$
\cos ^{-1} x \rightarrow[-1,1]
$$

$$
\text { For domain of } \cos ^{-1}\left(\frac{2 x^2-3 x+4}{3 x-5}\right)
$$

$$
\begin{aligned}
& -1 \leq \frac{2 x^2-3 x+4}{3 x-5} \leq 1 \\\\
& \frac{2 x^2-1}{3 x-5} \geq 0 \text { and } \frac{2 x^2-6 x+9}{3 x-5} \leq 0
\end{aligned}
$$

$$
\Rightarrow x \in\left[\frac{-1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right] \cup\left(\frac{5}{3}, \infty\right)
$$

So, common domain is $\left(\frac{-1}{2}, \frac{-1}{3}\right) \cup\left[\frac{1}{2}, \frac{1}{\sqrt{2}}\right]$

$$
\begin{aligned}
& \therefore 18\left(\alpha^2+\beta^2+\gamma^2+\delta^2\right)=18\left(\frac{1}{4}+\frac{1}{9}+\frac{1}{4}+\frac{1}{2}\right) \\\\
& =18\left(\frac{9+4+9+18}{36}\right)=\frac{1}{2}(40)=20
\end{aligned}
$$

</details>

---

### Q136. (JEE MAIN 2023 · medium)

Let $A=\{1,2,3,5,8,9\}$. Then the number of possible functions $f: A \rightarrow A$ such that $f(m \cdot n)=f(m) \cdot f(n)$ for every $m, n \in A$ with $m \cdot n \in A$ is equal to ___________.


**Answer:** 432

<details><summary>Solution</summary>

$$f(1.n)=f(1).f(n)\Rightarrow f(1)=1$$.

$$f(3.3)=(f(3))^2$$

Hence, the possibilities for $$(t(3),(9))$$ are $$(1,1)$$ and $$(3,9)$$.

Other three i.e. $$f(2),f(5),f(8)$$

Can be chosen in 6$$^3$$ ways.

Hence, total number of functions

$$6^3\times2=432$$

</details>

---

### Q137. (JEE MAIN 2023 · hard)

Let $$S=\{1,2,3,4,5,6\}$$. Then the number of one-one functions $$f: \mathrm{S} \rightarrow \mathrm{P}(\mathrm{S})$$, where $$\mathrm{P}(\mathrm{S})$$ denote the power set of $$\mathrm{S}$$, such that $$f(n) \subset f(\mathrm{~m})$$ where $$n < m$$ is ____________.


**Answer:** 3240

<details><summary>Solution</summary>

$$\because S={1,2,3,4,5,6}$$ and $$P(S) = \{ \phi ,\{ 1\} ,\{ 2\} ,....,\{ 1,2,3,4,5,6\} \} $$

$$f(n)$$ corresponding a set having m elements which belongs to P(S), should be a subset of $$f(n+1)$$, so $$f(n+1)$$ should be a subset of P(S) having at least $$m+1$$ elements.

Now, if f(1) has one element then f(2) has 3, f(3) has 3 and so on and f(6) has 6 elements. Total number of possible functions = 6! = 720 .... (1)

If f(1) has no elements (i.e. null set $$\phi$$) then

![](https://app-content.cdn.examgoal.net/image/1leq0kxw4/6ceb3c53-46ad-4822-99ec-6ae534f92aed/4c82d540-b85f-11ed-9fed-b1659a6c339b/file-1leq0kxw5.png)

Each index number represents the number of elements in respective rows

Taking every series of arrow and counting number of such possible functions (sets)

$$ = {}^6{C_2} \times {}^4{C_1} \times {}^3{C_1} \times {}^2{C_1} + {}^6{C_1} \times {}^5{C_2} \times {}^3{C_1} \times {}^2{C_1} + {}^6{C_1} \times {}^5{C_1} \times {}^4{C_2} \times {}^2{C_1} + {}^6{C_1} \times {}^5{C_1} \times {}^4{C_1} \times {}^3{C_2} + {}^6{C_1} \times {}^5{C_1} \times {}^4{C_1} \times {}^3{C_1} \times {}^2{C_2} + {}^6{C_1} \times {}^5{C_1} \times {}^4{C_1} \times {}^3{C_1} \times {}^2{C_1}$$

$$ = 2520$$ ..........(2)

From (1) and (2) : Total number of functions

= 2520 + 720 = 3240

</details>

---

### Q138. (JEE MAIN 2023 · medium)

Suppose $$f$$ is a function satisfying $$f(x + y) = f(x) + f(y)$$ for all $$x,y \in N$$ and $$f(1) = {1 \over 5}$$. If $$\sum\limits_{n = 1}^m {{{f(n)} \over {n(n + 1)(n + 2)}} = {1 \over {12}}} $$, then $$m$$ is equal to __________.


**Answer:** 10

<details><summary>Solution</summary>

$\because f(1)=\frac{1}{5} ~\therefore f(2)=f(1)+f(1)=\frac{2}{5}$

$f(2)=\frac{2}{5} \quad\quad f(3)=f(2)+f(1)=\frac{3}{5}$

$f(3)=\frac{3}{5}$

$\therefore \sum\limits_{n=1}^{m} \frac{f(n)}{n(n+1)(n+2)}$

$=\frac{1}{5} \sum\limits_{n=1}^{m}\left(\frac{1}{n+1}-\frac{1}{n+2}\right)$

$=\frac{1}{5}\left(\frac{1}{2}-\frac{1}{3}+\frac{1}{3}-\frac{1}{4}+\ldots .+\frac{1}{m+1}-\frac{1}{m+2}\right)$

$=\frac{1}{5}\left(\frac{1}{2}-\frac{1}{m+2}\right)=\frac{m}{10(m+2)}=\frac{1}{12}$

$\therefore m=10$

</details>

---

### Q139. (JEE MAIN 2023 · medium)

For some a, b, c $$\in\mathbb{N}$$, let $$f(x) = ax - 3$$ and $$\mathrm{g(x)=x^b+c,x\in\mathbb{R}}$$. If $${(fog)^{ - 1}}(x) = {\left( {{{x - 7} \over 2}} \right)^{1/3}}$$, then $$(fog)(ac) + (gof)(b)$$ is equal to ____________.


**Answer:** 2039

<details><summary>Solution</summary>

$f(x)=a x-3$

$g(x)=x^{b}+c$

$(fog)^{-1}=\left(\frac{x-7}{2}\right)^{\frac{1}{3}}$

$(fog)^{-1}(x)=\left(\frac{x+3-c a}{a}\right)^{\frac{1}{b}}=\left(\frac{x-7}{2}\right)^{\frac{1}{3}}$

$\Rightarrow a=2, b=3, c=5$

$fog(a c)+gof(b)$

$\because f(x)=2 x-3$

$g(x)=x^{3}+5$

$fog(10)+g o f(3)$

$=2007+32$

$=2039$

</details>

---

### Q140. (JEE MAIN 2023 · medium)

The range of $$f(x)=4 \sin ^{-1}\left(\frac{x^{2}}{x^{2}+1}\right)$$ is

A. $$[0,2 \pi]$$
B. $$[0,2 \pi)$$
C. $$[0, \pi)$$
D. $$[0, \pi]$$

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& \frac{x^2}{1+x^2}=1-\frac{1}{1+x^2}<1 \\\\
\therefore & 0 \leq \frac{x^2}{1+x^2}<1 \\\\
\Rightarrow & 0 \leq \sin ^{-1}\left(\frac{x^2}{1+x^2}\right)<\frac{\pi}{2} \\\\
\Rightarrow & 0 \leq 4 \sin ^{-1}\left(\frac{x^2}{1+x^2}\right)<2 \pi
\end{aligned}
$$

</details>

---

### Q141. (JEE MAIN 2023 · medium)

For $$x \in \mathbb{R}$$, two real valued functions $$f(x)$$ and $$g(x)$$ are such that, $$g(x)=\sqrt{x}+1$$ and $$f \circ g(x)=x+3-\sqrt{x}$$. Then $$f(0)$$ is equal to

A. 5
B. 0
C. $$-$$3
D. 1

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& g(x)=\sqrt{x}+1 \\\\
& \operatorname{fog}(x)=x+3-\sqrt{x} \\\\
& =(\sqrt{x}+1)^2-3(\sqrt{x}+1)+5 \\\\
& =g^2(x)-3 g(x)+5 \\\\
& \Rightarrow f(x)=x^2-3 x+5 \\\\
& \therefore f(0)=5
\end{aligned}
$$

But, if we consider the domain of the composite function $f \circ g(x)$ then in that case $f(0)$ will be not defined as $\mathrm{g}(\mathrm{x})$ cannot be equal to zero.

</details>

---

### Q142. (JEE MAIN 2023 · hard)

Let $$\mathrm{D}$$ be the domain of the function $$f(x)=\sin ^{-1}\left(\log _{3 x}\left(\frac{6+2 \log _{3} x}{-5 x}\right)\right)$$. If the range of the function $$\mathrm{g}: \mathrm{D} \rightarrow \mathbb{R}$$ defined by $$\mathrm{g}(x)=x-[x],([x]$$ is the greatest integer function), is $$(\alpha, \beta)$$, then $$\alpha^{2}+\frac{5}{\beta}$$ is equal to

A. 45
B. 136
C. 46
D. nearly 135

**Answer:** D

<details><summary>Solution</summary>

First, the function $f(x) = \sin^{-1}(\log_{3x}(\frac{6 + 2 \log_3{x}}{-5x}))$ has several restrictions :

- Since the arcsine function $\sin^{-1}(x)$ is only defined for $-1\leq x\leq 1$, this means that $\log_{3x}(\frac{6 + 2 \log _3 x}{-5 x})$ must be between -1 and 1.

- For the logarithm to be defined, $3x > 0 \Rightarrow x > 0$ .......(1)

 because the base of a logarithm must be greater than 0 and not equal to 1. Also, $x \neq \frac{1}{3}$ .......(2)

 as the base cannot be 1.

- Moreover, the inner function of the logarithm $\frac{6 + 2 \log_3{x}}{-5x}$ must be greater than 0. 

$$ \Rightarrow $$ $6+2 \log _3 x0)$

$$
\begin{aligned}
\Rightarrow & \log _3 xThe next step is to solve the inequality for $-1 \leq \log_{3x}(\frac{6+2 \log _3 x}{-5 x}) \leq 1$. To do this, we make the observation that for the logarithmic part to be within $[-1,1]$, it must be true that $3x \leq \frac{6+2 \log_3 x}{-5x} \leq \frac{1}{3x}$.

Solving the inequality $15x^2 + 6 + 2 \log_3 x \geq 0$, we find that $x \in(0, \frac{1}{27})$ ........(4)

Likewise, solving the inequality $6+2 \log_3 x + \frac{5}{3} \geq 0$, we find that $x \geq 3^{-\frac{23}{6}}$ ........(5)

Combining Equations (3), (4), and (5), the intersection of all these intervals is $x \in[3^{-\frac{23}{6}}, \frac{1}{27})$.

Now, consider the function $g(x) = x - [x]$, where $[x]$ is the greatest integer function. For this function, the range is the fractional part of $x$. In this case, the range $(\alpha, \beta)$ is given by the minimum and maximum possible values of $x$ in its domain. Hence, $\alpha = 3^{-\frac{23}{6}}$ and $\beta = \frac{1}{27}$.

Finally, substitute these values into the equation $\alpha^{2}+\frac{5}{\beta}$:

$\alpha^{2}+\frac{5}{\beta} = (3^{-\frac{23}{6}})^2 + \frac{5}{\frac{1}{27}} = 3^{-\frac{23}{3}} + 135$ = 135.0002198.

Since $3^{-\frac{23}{3}}$ = 0.0002198 is an extremely small number, it's approximately 0. So, $\alpha^{2}+\frac{5}{\beta} \approx 135$.

</details>

---

### Q143. (JEE MAIN 2023 · medium)

The domain of the function $$f(x)=\frac{1}{\sqrt{[x]^{2}-3[x]-10}}$$ is : ( where $$[\mathrm{x}]$$ denotes the greatest integer less than or equal to $$x$$ )

A. $$(-\infty,-2) \cup[6, \infty)$$
B. $$(-\infty,-3] \cup[6, \infty)$$
C. $$(-\infty,-2) \cup(5, \infty)$$
D. $$(-\infty,-3] \cup(5, \infty)$$

**Answer:** A

<details><summary>Solution</summary>

$$
f(x)=\frac{1}{\sqrt{[x]^2-3[x]-10}}
$$

For Domain $[x]^2-3[x]-10>0$

$$
\begin{aligned}
& \Rightarrow ([x]-5)([x]+2)>0 \\\\
& \Rightarrow [x] \in(-\infty,-2) \cup(5, \infty) \\\\
& \therefore  x \in(-\infty,-2) \cup[6, \infty)
\end{aligned}
$$

</details>

---

### Q144. (JEE MAIN 2023 · medium)

If $$f(x) = {{(\tan 1^\circ )x + {{\log }_e}(123)} \over {x{{\log }_e}(1234) - (\tan 1^\circ )}},x > 0$$, then the least value of $$f(f(x)) + f\left( {f\left( {{4 \over x}} \right)} \right)$$ is :

A. 2
B. 4
C. 0
D. 8

**Answer:** B

<details><summary>Solution</summary>

Given that $f(x)=\frac{\left(\tan 1^{\circ}\right) x+\log _e(123)}{x \log _e(1234)-\left(\tan 1^{\circ}\right)}$

Let us consider a similar function of $(x)$, 

$\therefore f(x)=\frac{A x+B}{C x-A}$

$\text { Now, } $

$$
\begin{aligned}
&f(f(x)) =\frac{A\left(\frac{A x+B}{C x-A}\right)+B}{C\left(\frac{A x+B}{C x-A}\right)-A} \\\\
& =\frac{A^2 x+A B+B C x-A B}{A C x+B C-A C x+A^2} \\\\
& =\frac{x\left(A^2+B C\right)}{\left(B C+A^2\right)}=x
\end{aligned}
$$

$$
\begin{aligned}
& \therefore \quad f(f(x))=x \\\\
& \text { Similarly, } f\left(f\left(\frac{4}{x}\right)\right)=\frac{4}{x} \\\\
& \text { Apply, AM } \geq \text { GM } \\\\
& \left(x+\frac{4}{x}\right) \geq 2 \sqrt{x \cdot \frac{4}{x}}=4(x>0) \\\\
& \Rightarrow f(f(x))+f\left(f\left(\frac{4}{x}\right)\right) \geq 4
\end{aligned}
$$

Hence, the least value is 4 .

</details>

---

### Q145. (JEE MAIN 2023 · medium)

Let the sets A and B denote the domain and range respectively of the function $$f(x)=\frac{1}{\sqrt{\lceil x\rceil-x}}$$, where $$\lceil x\rceil$$ denotes the smallest integer greater than or equal to $$x$$. Then among the statements

(S1) : $$A \cap B=(1, \infty)-\mathbb{N}$$ and

(S2) : $$A \cup B=(1, \infty)$$

A. only $$(\mathrm{S} 2)$$ is true
B. only (S1) is true
C. neither (S1) nor (S2) is true
D. both (S1) and (S2) are true

**Answer:** B

<details><summary>Solution</summary>

$$
f(x)=\frac{1}{\sqrt{\lceil x\rceil-x}}
$$

If $\mathrm{x} \in \mathrm{I},\lceil\mathrm{x}\rceil=[\mathrm{x}]$ (greatest integer function)

If $x \notin I,\lceil x\rceil=[x]+1$

$$
\begin{aligned}
& \Rightarrow \mathrm{f}(\mathrm{x})=\left\{\begin{array}{l}
\frac{1}{\sqrt{[\mathrm{x}]-\mathrm{x}}}, \mathrm{x} \in \mathrm{I} \\\\
\frac{1}{\sqrt{[\mathrm{x}]+1-\mathrm{x}}}, \mathrm{x} \notin \mathrm{I}
\end{array}\right. \\\\
& \Rightarrow \mathrm{f}(\mathrm{x})=\left\{\begin{array}{l}
\frac{1}{\sqrt{-\{\mathrm{x}\}}}, \mathrm{x} \in \mathrm{I}, \text { (does not exist) } \\\\
\frac{1}{\sqrt{1-\{\mathrm{x}\}}}, \mathrm{x} \notin \mathrm{I}
\end{array}\right. \\\\
& \Rightarrow \text { domain of } \mathrm{f}(\mathrm{x})=\mathrm{R}-\mathrm{I}
\end{aligned}
$$

$$
\begin{aligned}
& \text { Now, } \mathrm{f}(\mathrm{x})=\frac{1}{\sqrt{1-\{\mathrm{x}\}}}, \mathrm{x} \notin \mathrm{I} \\\\
& \Rightarrow 01 \\\\
& \Rightarrow \text { Range }=(1, \infty) \\\\
& \Rightarrow \mathrm{A}=\mathrm{R}-\mathrm{I}
\end{aligned}
$$

$$
\begin{aligned}
& B=(1, \infty) \\\\
& \text { So, } A \cap B=(1, \infty)-N \\\\
& A \cup B \neq(1, \infty) \\\\
& \Rightarrow S 1 \text { is only correct }
\end{aligned}
$$

</details>

---

### Q146. (JEE MAIN 2023 · medium)

Let $$f:\mathbb{R}-{0,1}\to \mathbb{R}$$ be a function such that $$f(x)+f\left(\frac{1}{1-x}\right)=1+x$$. Then $$f(2)$$ is equal to

A. $$\frac{9}{4}$$
B. $$\frac{7}{4}$$
C. $$\frac{7}{3}$$
D. $$\frac{9}{2}$$

**Answer:** A

<details><summary>Solution</summary>

$\begin{aligned} & \mathrm{f}(\mathrm{x})+\mathrm{f}\left(\frac{1}{1-\mathrm{x}}\right)=1+\mathrm{x} \\\\ & \mathrm{x}=2 \Rightarrow \mathrm{f}(2)+\mathrm{f}(-1)=3 ........(1) \\\\ & \mathrm{x}=-1 \Rightarrow \mathrm{f}(-1)+\mathrm{f}\left(\frac{1}{2}\right)=0 .........(2) \\\\ & \mathrm{x}=\frac{1}{2} \Rightarrow \mathrm{f}\left(\frac{1}{2}\right)+\mathrm{f}(2)=\frac{3}{2} ........(3) \\\\ & (1)+(3)-(2) \Rightarrow 2 \mathrm{f}(2)=\frac{9}{2} \\\\ & \therefore \mathrm{f}(2)=\frac{9}{4}\end{aligned}$

</details>

---

### Q147. (JEE MAIN 2023 · medium)

Let $$f(x) = \left| {\matrix{
   {1 + {{\sin }^2}x} & {{{\cos }^2}x} & {\sin 2x}  \cr 
   {{{\sin }^2}x} & {1 + {{\cos }^2}x} & {\sin 2x}  \cr 
   {{{\sin }^2}x} & {{{\cos }^2}x} & {1 + \sin 2x}  \cr 

 } } \right|,\,x \in \left[ {{\pi  \over 6},{\pi  \over 3}} \right]$$. If $$\alpha$$ and $$\beta$$ respectively are the maximum and the minimum values of $$f$$, then

A. $${\alpha ^2} - {\beta ^2} = 4\sqrt 3 $$
B. $${\beta ^2} - 2\sqrt \alpha   = {{19} \over 4}$$
C. $${\beta ^2} + 2\sqrt \alpha   = {{19} \over 4}$$
D. $${\alpha ^2} + {\beta ^2} = {9 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = \left| {\matrix{
   {1 + {{\sin }^2}x} & {{{\cos }^2}x} & {\sin 2x}  \cr 
   {{{\sin }^2}x} & {1 + {{\cos }^2}x} & {\sin 2x}  \cr 
   {{{\sin }^2}x} & {{{\cos }^2}x} & {1 + \sin 2x}  \cr 

 } } \right|$$

$C_{1} \rightarrow C_{1}+C_{2}+C_{3}$

$$
\begin{aligned}
& = (2+\sin 2 x)\left|\begin{array}{ccc}1 & \cos ^{2} x & \sin 2 x \\1 & 1+\cos ^{2} x & \sin 2 x \\1 & \cos ^{2} x & 1+\sin 2 x\end{array}\right| \\\\
& R_{2} \rightarrow R_{2} \rightarrow R_{1} ; R_{3} \rightarrow R_{3} \rightarrow R_{1} \\\\
& = (2+\sin 2 x)\left|\begin{array}{ccc}1 & \cos ^{2} x & \sin 2 x \\0 & 1 & 0 \\0 & 0 & 1\end{array}\right| \\\\
& f(x)=2+\sin 2 x ; x \in\left[\frac{\pi}{6}, \frac{\pi}{3}\right] \\\\
& f(x)_{\max }=2+1=3 \text { for } x=\frac{\pi}{4} \\\\
& f(x)_{\min }=2+\frac{\sqrt{3}}{2} \text { for } x=\frac{\pi}{6}, \frac{\pi}{3} \\\\
& \beta^{2}-2 \sqrt{\alpha}=4+\frac{3}{4}+2 \sqrt{3}-2 \sqrt{3} \\\\
& =\frac{19}{4}
\end{aligned}
$$

</details>

---

### Q148. (JEE MAIN 2023 · medium)

Let $f: \mathbb{R}-\{2,6\} \rightarrow \mathbb{R}$ be real valued function

 defined as $f(x)=\frac{x^2+2 x+1}{x^2-8 x+12}$.

Then range of $f$ is

A. $ \left(-\infty,-\frac{21}{4}\right] \cup[1, \infty) $
B. $\left(-\infty,-\frac{21}{4}\right) \cup(0, \infty) $
C. $\left(-\infty,-\frac{21}{4}\right] \cup[0, \infty) $
D. $\left(-\infty,-\frac{21}{4}\right] \cup\left[\frac{21}{4}, \infty\right)$

**Answer:** C

<details><summary>Solution</summary>

$y=\frac{x^{2}+2 x+1}{x^{2}-8 x+12}$

$\Rightarrow(y-1) x^{2}-(8 y+2) x+12 y-1=0$

Let $y \neq 1$, then $D \geq 0$

$$
4(4 y+1)^{2}-4(y-1)(12 y-1) \geq 0
$$

$\Rightarrow 16 y^{2}+1+8 y-\left(12 y^{2}-13 y+1\right) \geq 0$

$\Rightarrow 4 y^{2}+21 y \geq 0$

$\Rightarrow y \in\left(-\infty,-\frac{21}{4}\right) \cup[0, \infty)-\{1\}$

$$
\text { for } y=1 \text {, }
$$

$$
\begin{aligned}
& -8 x+12=2 x+1 \\\\
& x=\frac{11}{10} \quad \therefore I \in R
\end{aligned}
$$

$\therefore $ Range $=\left(-\infty,-\frac{21}{4}\right] \cup[0, \infty)$

</details>

---

### Q149. (JEE MAIN 2023 · medium)

The absolute minimum value, of the function

$f(x)=\left|x^{2}-x+1\right|+\left[x^{2}-x+1\right]$, 

where $[t]$ denotes the greatest integer function, in the interval $[-1,2]$, is :

A. $\frac{3}{4}$
B. $\frac{3}{2}$
C. $\frac{1}{4}$
D. $\frac{5}{4}$

**Answer:** A

<details><summary>Solution</summary>

$\mathrm{f}(\mathrm{x})=\left|\mathrm{x}^{2}-\mathrm{x}+1\right|+\left[\mathrm{x}^{2}-\mathrm{x}+1\right] ; \mathrm{x} \in[-1,2]$

Let $g(x)=x^{2}-x+1$

$$
=\left(x-\frac{1}{2}\right)^{2}+\frac{3}{4}
$$

$$
\because\left|\mathrm{x}^{2}-\mathrm{x}+1\right| \text { and }\left[\mathrm{x}^{2}-\mathrm{x}+1\right]
$$

Both have minimum value at $\mathrm{x}=1 / 2$

$\Rightarrow$ Minimum $\mathrm{f}(\mathrm{x})=\frac{3}{4}+0$

$=\frac{3}{4}$

</details>

---

### Q150. (JEE MAIN 2023 · medium)

If the domain of the function $$f(x)=\frac{[x]}{1+x^{2}}$$, where $$[x]$$ is greatest integer $$\leq x$$, is $$[2,6)$$, then its range is

A. $$\left(\frac{5}{37}, \frac{2}{5}\right]-\left\{\frac{9}{29}, \frac{27}{109}, \frac{18}{89}, \frac{9}{53}\right\}$$
B. $$\left(\frac{5}{37}, \frac{2}{5}\right]$$
C. $$\left(\frac{5}{26}, \frac{2}{5}\right]$$
D. $$\left(\frac{5}{26}, \frac{2}{5}\right]-\left\{\frac{9}{29}, \frac{27}{109}, \frac{18}{89}, \frac{9}{53}\right\}$$

**Answer:** B

<details><summary>Solution</summary>

$f(x)=\frac{k}{1+x^{2}}$ is a decreasing function where $k>0$

$$
\begin{gathered}
\therefore \quad x \in[2,3) \Rightarrow f(x)=\frac{2}{1+x^{2}} \in\left(\frac{2}{10}, \frac{2}{5}\right]=R_{1} \\\\
x \in[3,4) \Rightarrow f(x)=\frac{3}{1+x^{2}} \in\left(\frac{3}{17}, \frac{3}{10}\right]=R_{2} \\\\
x \in[4,5) \Rightarrow f(x)=\frac{4}{1+x^{2}} \in\left(\frac{4}{26}, \frac{4}{17}\right]=R_{3} \\\\
x \in[5,6) \Rightarrow f(x)=\frac{5}{1+x^{2}} \in\left(\frac{5}{37}, \frac{5}{26}\right]=R_{4} \\\\
\text { Range }=R_{1} \cup R_{2} \cup R_{3} \cup R_{4} \\\\
=\left(\frac{5}{37}, \frac{2}{5}\right]
\end{gathered}
$$

</details>

---

### Q151. (JEE MAIN 2023 · medium)

The range of the function $f(x)=\sqrt{3-x}+\sqrt{2+x}$ is :

A. $[2 \sqrt{2}, \sqrt{11}]$
B. $[\sqrt{5}, \sqrt{13}]$
C. $[\sqrt{2}, \sqrt{7}]$
D. $[\sqrt{5}, \sqrt{10}]$

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = \sqrt {3 - x}  + \sqrt {x + 2} $$

$$y' = {{ - 1} \over {2\sqrt 3  - x}} + {1 \over {2\sqrt {x + 2} }} = 0$$

$$ \Rightarrow \sqrt x  + 2 = \sqrt 3  - x$$

$$ \Rightarrow x = {1 \over 2}$$

$$y\left( {{1 \over 2}} \right) = \sqrt {{5 \over 2}}  + \sqrt {{5 \over 2}}  = \sqrt {10} $$

$${y_{\min }}$$ at $$x =  - 2$$ or $$x = 3$$, i.e., $$\sqrt 5 $$

$$\therefore$$ $$f(x) \in [\sqrt 5 ,\sqrt {10} ]$$

</details>

---

### Q152. (JEE MAIN 2023 · medium)

Consider a function $$f:\mathbb{N}\to\mathbb{R}$$, satisfying $$f(1)+2f(2)+3f(3)+....+xf(x)=x(x+1)f(x);x\ge2$$ with $$f(1)=1$$. Then $$\frac{1}{f(2022)}+\frac{1}{f(2028)}$$ is equal to

A. 8000
B. 8400
C. 8100
D. 8200

**Answer:** C

<details><summary>Solution</summary>

$$f(1) + 2f(2) + 3f(3)\, + \,...\, + \,nf(n) = n(n + 1) + (n)$$ ..... (i)

$$n \to n + 1$$

$$f(1) + 2f(2)\, + \,...\, + \,(n + 1)f(n + 1) = (n + 1)(n + 2)f(n + 1)$$ ...... (ii)

(i) and (ii) gives

$$3f(3) - 2f(2) = 0$$

$$4f(4) - 3f(3) = 0$$

$$ \vdots $$

$$(n + 1)f(n + 1) - nf(n) = 0$$

$$ \Rightarrow f(n + 1) = {{2f(2)} \over {n + 1}}$$

$$f(n) = {1 \over {2n}}$$

$${1 \over {f(2022)}} + {1 \over {f(2028)}} = 8100$$

</details>

---

### Q153. (JEE MAIN 2023 · medium)

The domain of $$f(x) = {{{{\log }_{(x + 1)}}(x - 2)} \over {{e^{2{{\log }_e}x}} - (2x + 3)}},x \in \mathbb{R}$$ is

A. $$( - 1,\infty ) - \{ 3\} $$
B. $$\mathbb{R} - \{  - 1,3)$$
C. $$(2,\infty ) - \{ 3\} $$
D. $$\mathbb{R} - \{ 3\} $$

**Answer:** C

<details><summary>Solution</summary>

$x-2>0 \Rightarrow x>2$

$\mathrm{x}+1>0 \Rightarrow \mathrm{x}>-1$

$x+1 \neq 1 \Rightarrow x \neq 0$ and $x>0$

Denominator

$\mathrm{x}^{2}-2 \mathrm{x}-3 \neq 0$

$(x-3)(x+1) \neq 0$

$\mathrm{x} \neq-1,3$

So Ans $(2, \infty)-\{3\}$

</details>

---

### Q154. (JEE MAIN 2023 · medium)

Let $$f:R \to R$$ be a function such that $$f(x) = {{{x^2} + 2x + 1} \over {{x^2} + 1}}$$. Then

A. $$f(x)$$ is many-one in $$( - \infty , - 1)$$
B. $$f(x)$$ is one-one in $$( - \infty ,\infty )$$
C. $$f(x)$$ is one-one in $$[1,\infty )$$ but not in $$( - \infty ,\infty )$$
D. $$f(x)$$ is many-one in $$(1,\infty )$$

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = {{{x^2} + 2x + 1} \over {({x^2} + 1)}}$$

$$ \Rightarrow f'(x) = {{({x^2} + 1)(2x + 2) - ({x^2} + 2x + 1)(2x)} \over {{{({x^2} + 1)}^2}}}$$

$$ \Rightarrow f'(x) = {{2 - 2{x^2}} \over {{{({x^2} + 1)}^2}}}$$

$$ = {{2\left( {1 + x} \right)\left( {1 - x} \right)} \over {{{\left( {{x^2} + 1} \right)}^2}}}$$

$$ \therefore $$ $$f'(x) = 0$$ at x = 1 and x = -1. So, x = 1 and x = -1 are point of maxima/minima.

**Option A :** $$f(x)$$ is many-one in $$( - \infty , - 1)$$.

As x = -1 is a point of maxima/minima. So it is a boundary point in the range $$( - \infty , - 1)$$. So, $$f(x)$$ is one-one in $$( - \infty , - 1)$$.

$$ \therefore $$ Option A is incorrect.

**Option B :** $$f(x)$$ is one-one in $$( - \infty ,\infty )$$.

As, x = 1 and x = -1 are point of maxima/minima which is present inside the range $$( - \infty ,\infty )$$. So, $$f(x)$$ is many-one function in $$( - \infty ,\infty )$$.

$$ \therefore $$ Option B is incorrect.

**Option C :** $$f(x)$$ is one-one in $$[1,\infty )$$ but not in $$( - \infty ,\infty )$$.

As x = 1 is a point of maxima/minima. So it is a boundary point in the range $$[1,\infty )$$. So, $$f(x)$$ is one-one in $$[1,\infty )$$.

As, x = 1 and x = -1 are point of maxima/minima which is present inside the range $$( - \infty ,\infty )$$. So, $$f(x)$$ is many-one function in $$( - \infty ,\infty )$$ .

$$ \therefore $$ Option C is correct.

**Option D :** $$f(x)$$ is many-one in $$(1,\infty )$$.

As x = 1 is a point of maxima/minima. So it is a boundary point in the range $$[1,\infty )$$. So, $$f(x)$$ is one-one in $$[1,\infty )$$.

$$ \therefore $$ Option D is incorrect.

**Note :**

**Methods to Check One-One Function :**

(i) If a function is one-one, any line parallel to $x$-axis cuts the graph of the function maximum at one point.

(ii) Any continuous function which is entirely increasing or decreasing (no maxima/minima is present) in whole domain will always be one-one function.

</details>

---

### Q155. (JEE MAIN 2023 · medium)

The number of functions

$$f:\{ 1,2,3,4\}  \to \{ a \in Z|a| \le 8\} $$

satisfying $$f(n) + {1 \over n}f(n + 1) = 1,\forall n \in \{ 1,2,3\} $$ is

A. 2
B. 3
C. 1
D. 4

**Answer:** A

<details><summary>Solution</summary>

$\because f:\{1,2,3,4\} \rightarrow\{a \in \mathbb{Z}:|9| \leq 8\}$

and $f(n)+\frac{1}{n} f(n+1)=1$

$\Rightarrow n f(n)+f(n+1)=n \quad \ldots$ (i)

$\therefore f(1)+f(2)=1 \Rightarrow f(2)=1-f(1)$

But $f(1) \in[-8,8]$

Hence, $f(2) \in[-8,8] \Rightarrow f(1) \in[-7,8] \quad\ldots(\mathrm{A})$

and $2 f(2)+f(3)=2 \Rightarrow f(3)=2 f(1)$

$\therefore 2 f(1) \in[-8,8] \Rightarrow f(1) \in[-4,4] \quad\ldots(\mathrm{B})$

and $3 f(3)+f(4)=3 \Rightarrow f(4)=3-6 f(1)$

$\therefore f(1) \in\left[-\frac{5}{6}, \frac{11}{6}\right]\quad...(C)$

From (A), (B) and (C) : $f(1)=0$ or 1

$\therefore$ Only two functions are possible.

</details>

---

### Q156. (JEE MAIN 2023 · medium)

Let $$f:\mathbb{R}\to\mathbb{R}$$ be a function defined by $$f(x) = {\log _{\sqrt m }}\{ \sqrt 2 (\sin x - \cos x) + m - 2\} $$, for some $$m$$, such that the range of $$f$$ is [0, 2]. Then the value of $$m$$ is _________

A. 4
B. 3
C. 5
D. 2

**Answer:** C

<details><summary>Solution</summary>

We know that $\sin x-\cos x \in[-\sqrt{2}, \sqrt{2}]$

$$
\begin{aligned}
& \log _{\sqrt{M}}(\sqrt{2}(\sin x-\cos ) +M-2) \\\\
&\quad\quad\in {\left[\log _{\sqrt{M}}(M-4), \log _{\sqrt{M}} M\right] }
\end{aligned}
$$

$\Rightarrow \log _{\sqrt{M}}(M-4)=0 \Rightarrow M=5$

</details>

---

### Q157. (JEE MAIN 2023 · medium)

Let $$f(x) = 2{x^n} + \lambda ,\lambda  \in R,n \in N$$, and $$f(4) = 133,f(5) = 255$$. Then the sum of all the positive integer divisors of $$(f(3) - f(2))$$ is

A. 60
B. 58
C. 61
D. 59

**Answer:** A

<details><summary>Solution</summary>

$f(x)=2 x^{n}+\lambda, \lambda \in \mathbb{R}, n \in \mathbb{N}$

$f(4)=2 \cdot 4^{n}+\lambda=133, f(5)=2 \cdot 5^{n}+\lambda=255$

$f(5)-f(4)=2 \cdot\left(5^{n} \cdot 4^{n}\right)=122 \Rightarrow n=3$

$\Rightarrow f(3)-f(2)=2 \cdot\left(3^{n} \cdot 2^{n}\right)=2 \cdot\left(3^{3}-2^{3}\right)=2 \times 19$

Required sum $=1+2+19+38=60$

</details>

---

### Q158. (JEE MAIN 2023 · medium)

Let $$f(x)$$ be a function such that $$f(x+y)=f(x).f(y)$$ for all $$x,y\in \mathbb{N}$$. If $$f(1)=3$$ and $$\sum\limits_{k = 1}^n {f(k) = 3279} $$, then the value of n is

A. 9
B. 7
C. 6
D. 8

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{f}(\mathrm{x}+\mathrm{y})=\mathrm{f}(\mathrm{x}) \cdot \mathrm{f}(\mathrm{y}) \forall \mathrm{x}, \mathrm{y} \in \mathrm{N}, \mathrm{f}(1)=3 \\\\
& \mathrm{f}(2)=\mathrm{f}^2(1)=3^2 \\\\
& \mathrm{f}(3)=\mathrm{f}(1) \mathrm{f}(2)=3^3 \\\\
& \mathrm{f}(4)=3^4 \\\\
& \mathrm{f}(\mathrm{k})=3^{\mathrm{k}} \\\\
& \sum_{\mathrm{k}=1}^{\mathrm{n}} \mathrm{f}(\mathrm{k})=3279 \\\\
& \mathrm{f}(1)+\mathrm{f}(2)+\mathrm{f}(3)+\ldots \ldots \ldots+\mathrm{f}(\mathrm{k})=3279 \\\\
& 3+3^2+3^3+\ldots \ldots \ldots 3^{\mathrm{k}}=3279 \\\\
& \frac{3\left(3^{\mathrm{k}}-1\right)}{3-1}=3279 \\\\
& \frac{3^{\mathrm{k}}-1}{2}=1093 \\\\
& 3^{\mathrm{k}}-1=2186 \\\\
& 3^{\mathrm{k}}=2187 \\\\
& \text{So, } \mathrm{k}=7
\end{aligned}
$$

</details>

---

### Q159. (JEE MAIN 2023 · medium)

If $$f(x) = {{{2^{2x}}} \over {{2^{2x}} + 2}},x \in \mathbb{R}$$, then $$f\left( {{1 \over {2023}}} \right) + f\left( {{2 \over {2023}}} \right)\, + \,...\, + \,f\left( {{{2022} \over {2023}}} \right)$$ is equal to

A. 2011
B. 2010
C. 1010
D. 1011

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& f(x)=\frac{4^x}{4^x+2} \\\\
& f(x)+f(1-x)=\frac{4^x}{4^x+2}+\frac{4^{1-x}}{4^{1-x}+2} \\\\
& =\frac{4^x}{4^x+2}+\frac{4}{4+2\left(4^x\right)} \\\\
& =\frac{4^x}{4^{\mathrm{x}}+2}+\frac{2}{2+4^{\mathrm{x}}} \\\\
& =1 \\\\
& \Rightarrow \mathrm{f}(\mathrm{x})+\mathrm{f}(1-\mathrm{x})=1 \\\\
& \text { Now } \mathrm{f}\left(\frac{1}{2023}\right)+\mathrm{f}\left(\frac{2}{2023}\right)+\mathrm{f}\left(\frac{3}{2023}\right)+\ldots \ldots .+ \\\\
& \ldots \ldots \ldots . .+\mathrm{f}\left(1-\frac{3}{2023}\right)+\mathrm{f}\left(1-\frac{2}{2023}\right)+\mathrm{f}\left(1-\frac{1}{2023}\right)
\end{aligned}
$$

Now sum of terms equidistant from beginning and end is 1

$$
\begin{aligned}
& \text { Sum }=1+1+1+\ldots \ldots \ldots+1 \text { (1011 times }) \\\\
& =1011
\end{aligned}
$$

</details>

---

### Q160. (JEE ADVANCED 2023 · hard)

Let $S=(0,1) \cup(1,2) \cup(3,4)$ and $T=\{0,1,2,3\}$. Then which of the following statements is(are) true?

A. There are infinitely many functions from $S$ to $T$
B. There are infinitely many strictly increasing functions from $S$ to $T$
C. The number of continuous functions from $S$ to $T$ is at most 120
D. Every continuous function from $S$ to $T$ is differentiable

**Answer:** A

<details><summary>Solution</summary>

$$
S=(0,1) \cup(1,2) \cup(3,4) \text { and } T=\{0,1,2,3\} \text {. }
$$

Let domain and co-domain of a function $y=f(x)$ are $S$ and $T$ respectively.

(A) There are infinitely many elements in domain and four elements in co-domain.

$\Rightarrow$ There are infinitely many functions from $S$ to $T$.

$\Rightarrow$ Option $(A)$ is correct

(B) If number of elements in domain is greater than number of elements in co-domain, then number of strictly increasing function is zero.

$\Rightarrow$ Option (B) is incorrect

(C) Maximum number of continuous functions = $4 \times 4 \times 4=64$

(Every subset $(0,1),(1,2),(3,4)$ has four choices)

$\because 64 < 120 \Rightarrow$ option (C) is correct.

(D) For every point at which $f(x)$ is continuous, $f(x)=0$

$\Rightarrow$ Every continuous function from $S$ to $T$ is differentiable.

Option (D) is correct.

</details>

---

### Q161. (JEE ADVANCED 2023 · hard)

Let $f:[0,1] \rightarrow[0,1]$ be the function defined by $f(x)=\frac{x^3}{3}-x^2+\frac{5}{9} x+\frac{17}{36}$. Consider the square region $S=[0,1] \times[0,1]$. Let $G=\{(x, y) \in S: y>f(x)\}$ be called the green region and $R=\{(x, y) \in S: y < f(x)\}$ be called the red region. Let $L_h=\{(x, h) \in S: x \in[0,1]\}$ be the horizontal line drawn at a height $h \in[0,1]$. Then which of the following statements is(are) true?

A. There exists an $h \in\left[\frac{1}{4}, \frac{2}{3}\right]$ such that the area of the green region above the line $L_h$ equals the area of the green region below the line $L_h$
B. There exists an $h \in\left[\frac{1}{4}, \frac{2}{3}\right]$ such that the area of the red region above the line $L_h$ equals the area of the red region below the line $L_h$
C. There exists an $h \in\left[\frac{1}{4}, \frac{2}{3}\right]$ such that the area of the green region above the line $L_h$ equals the area of the red region below the line $L_h$
D. There exists an $h \in\left[\frac{1}{4}, \frac{2}{3}\right]$ such that the area of the red region above the line $L_h$ equals the area of the green region below the line $L_k$

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} \text { Given } f:[0,1] & \rightarrow[0,1] \\\\ f(x) & =\frac{x^3}{3}-x^2+\frac{5}{9} x+\frac{17}{36} \\\\ f^{\prime}(x) & =\frac{3 x^2}{3}-2 x+\frac{5}{9}\end{aligned}$

$\begin{aligned} & \quad f^{\prime}(x)=0 \\\\ & 9 x^2-18 x+5=0 \\\\ & \Rightarrow 9 x^2-15 x-3 x+5=0 \\\\ & \Rightarrow 3 x(3 x-5)-1(3 x-5)=0 \\\\ & \Rightarrow(3 x-5)(3 x-1)=0 \\\\ & \Rightarrow x=\frac{1}{3} \text { or } \frac{5}{3} \\\\ & f^{\prime \prime}(x)=2 x-2 \\\\ & f^{\prime \prime}\left(\frac{1}{3}\right)=\frac{2}{3}-2<0 \text { point of maxima }\end{aligned}$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lrv25ety/8e2587a7-f07c-48d9-a4d6-0a07f84e84e8/2a14b850-bc84-11ee-ade3-e55b42dd57e0/file-6y3zli1lrv25etz.png)

$\begin{aligned} \text { Area }_{\text {red }} & =\int_0^1 f(x) d x \\\\ & =\left[\frac{x^4}{12}-\frac{x^3}{3}+\frac{5 x^2}{18}+\frac{17 x}{36}\right]_0^1 \\\\ & =\frac{1}{12}-\frac{1}{3}+\frac{5}{18}+\frac{17}{36} \\\\ & =\frac{3-12+10+17}{36} \\\\ & =\frac{18}{36}=\frac{1}{2}=0.5 \\\\ \therefore (\text { Area })_{\text {green }} & =1-\frac{1}{2}=0.5\end{aligned}$

(A) $1-h=h-\frac{1}{2} \Rightarrow h=\frac{3}{4}, \frac{3}{4}>\frac{2}{3}$ option (A) is incorrect

(B) $h=\frac{1}{2}-h \Rightarrow h=\frac{1}{4} \Rightarrow$ option (B) is correct.

(C) $\int\limits_0^1 f(x) d x=\frac{1}{2}, \int\limits_0^1 \frac{1}{2} d x=\frac{1}{2} \Rightarrow \int\limits_0^1\left(f(x)-\frac{1}{2}\right) d x=0$

$\Rightarrow h=\frac{1}{2} \Rightarrow$ option (C) is correct.

(D) $\because$ Option (C) is correct $\Rightarrow$ option (D) is also correct.

</details>

---

### Q162. (JEE MAIN 2022 · medium)

Let R be a relation from the set $$\{1,2,3, \ldots, 60\}$$ to itself such that $$R=\{(a, b): b=p q$$, where $$p, q \geqslant 3$$ are prime numbers}. Then, the number of elements in R is :

A. 600
B. 660
C. 540
D. 720

**Answer:** B

<details><summary>Solution</summary>

We have a set S = {1, 2, 3, ..., 60}, and a relation R defined on the set S. An element (a, b) belongs to the relation R if and only if b can be expressed as the product of two prime numbers p and q, where both p and q are greater than or equal to 3.

In terms of number theory, prime numbers are integers greater than 1 that have no divisors other than 1 and themselves. We are interested in prime numbers that are greater than or equal to 3, because p and q must both be greater than or equal to 3.

The primes greater than or equal to 3 and less than or equal to 60 are {3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59}.

We need to find all possible values of b = p $$ \times $$ q such that b belongs to the set S. We start by choosing the smallest prime number (which is 3) and keep multiplying it with all the prime numbers until the product exceeds 60 :

- 1. If we start with p = 3, we can choose q to be 3, 5, 7, 11, 13, 17, or 19. This gives us 7 valid products that are less than or equal to 60.

- 2. If we start with p = 5, we can choose q to be 5, 7, or 11. This gives us 3 valid products that are less than or equal to 60.

- 3. If we start with p = 7, we can choose q to be 7. This gives us 1 valid product that is less than or equal to 60.

So, we have a total of 7 + 3 + 1 = 11 possible values for b = p $$ \times $$ q that satisfy the conditions.

Since a can be any number in the set S, there are 60 possible values for a for each of the 11 values of b. Therefore, the total number of elements in the relation R is 60 $$ \times $$ 11 = 660.

</details>

---

### Q163. (JEE MAIN 2022 · medium)

For $$\alpha \in \mathbf{N}$$, consider a relation $$\mathrm{R}$$ on $$\mathbf{N}$$ given by $$\mathrm{R}=\{(x, y): 3 x+\alpha y$$ is a multiple of 7$$\}$$. The relation $$R$$ is an equivalence relation if and only if :

A. $$\alpha=14$$
B. $$\alpha$$ is a multiple of 4
C. 4 is the remainder when $$\alpha$$ is divided by 10
D. 4 is the remainder when $$\alpha$$ is divided by 7

**Answer:** D

<details><summary>Solution</summary>

$$R = \{ (x,y):3x + \alpha y$$ is multiple of 7$$\} $$, now R to be an equivalence relation

(1) R should be reflexive : $$(a,a) \in R\,\forall \,a \in N$$

$$\therefore$$ $$3a + a\alpha  = 7k$$

$$\therefore$$ $$(3 + \alpha )a = 7k$$

$$\therefore$$ $$3 + \alpha  = 7{k_1} \Rightarrow \alpha  = 7{k_1} - 3$$

$$ = 7{k_1} + 4$$

(2) R should be symmetric : $$aRb \Leftrightarrow bRa$$

$$aRb:3a + (7k - 3)b = 7\,m$$

$$ \Rightarrow 3(a - b) + 7kb = 7\,m$$

$$ \Rightarrow 3(b - a) + 7ka = 7\,m$$

So, $$aRb \Rightarrow bRa$$

$$\therefore$$ R will be symmetric for $$a = 7{k_1} - 3$$

(3) Transitive : Let $$(a,b) \in R,\,(b,c) \in R$$

$$ \Rightarrow 3a + (7k - 3)b = 7{k_1}$$ and

$$3b + (7{k_2} - 3)c = 7{k_3}$$

Adding $$3a + 7kb + (7{k_2} - 3)\,c = 7({k_1} + {k_3})$$

$$3a + (7{k_2} - 3)\,c = 7\,m$$

$$\therefore$$ $$(a,c) \in R$$

$$\therefore$$ R is transitive

$$\therefore$$ $$\alpha  = 7k - 3 = 7k + 4$$

</details>

---

### Q164. (JEE MAIN 2022 · easy)

Let $$R_{1}$$ and $$R_{2}$$ be two relations defined on $$\mathbb{R}$$ by

$$a \,R_{1} \,b \Leftrightarrow a b \geq 0$$ and $$a \,R_{2} \,b \Leftrightarrow a \geq b$$

Then,

A. $$R_{1}$$ is an equivalence relation but not $$R_{2}$$
B. $$R_{2}$$ is an equivalence relation but not $$R_{1}$$
C. both $$R_{1}$$ and $$R_{2}$$ are equivalence relations
D. neither $$R_{1}$$ nor $$R_{2}$$ is an equivalence relation

**Answer:** D

<details><summary>Solution</summary>

$$a\,{R_1}\,b \Leftrightarrow ab \ge 0$$

So, definitely $$(a,a) \in {R_1}$$ as $${a^2} \ge 0$$

If $$(a,b) \in {R_1} \Rightarrow (b,a) \in {R_1}$$

But if $$(a,b) \in {R_1},(b,c) \in {R_1}$$

$$\Rightarrow$$ Then $$(a,c)$$ may or may not belong to R_{1}

{Consider $$a =  - 5,b = 0,c = 5$$ so $$(a,b)$$ and $$(b,c) \in {R_1}$$ but $$ac So, R_{1} is not equivalence relation

$$a\,{R_2}\,b \Leftrightarrow a \ge b$$

$$(a,a) \in {R_2} \Rightarrow $$ so reflexive relation

If $$(a,b) \in {R_2}$$ then $$(b,a)$$ may or may not belong to R_{2}

$$\Rightarrow$$ So not symmetric

Hence it is not equivalence relation

</details>

---

### Q165. (JEE MAIN 2022 · medium)

Let a set A = A_{1} $$\cup$$ A_{2} $$\cup$$ ..... $$\cup$$ A_{k}, where A_{i} $$\cap$$ A_{j} = $$\phi$$ for i $$\ne$$ j, 1 $$\le$$ j, j $$\le$$ k. Define the relation R from A to A by R = {(x, y) : y $$\in$$ A_{i} if and only if x $$\in$$ A_{i}, 1 $$\le$$ i $$\le$$ k}. Then, R is :

A. reflexive, symmetric but not transitive.
B. reflexive, transitive but not symmetric.
C. reflexive but not symmetric and transitive.
D. an equivalence relation.

**Answer:** D

<details><summary>Solution</summary>

$$R = \{ (x,y):y \in {A_i},\,iff\,x \in {A_i}\,1 \le i \ge k\} $$

(1) Reflexive

(a, a) $$\Rightarrow$$ $$a \in {A_i}$$ iff $$a \in {A_i}$$

(2) Symmetric

(a, b) $$\Rightarrow$$ $$a \in {A_i}$$ iff $$b \in {A_i}$$

(b, a) $$\in$$R as $$b \in {A_i}$$ iff $$a \in {A_i}$$

(3) Transitive

(a, b) $$\in$$R & (b, c) $$\in$$R.

$$\Rightarrow$$ $$a \in {A_i}$$ iff $$b \in {A_i}$$ & $$b \in {A_i}$$ iff $$c \in {A_i}$$

$$\Rightarrow$$ $$a \in {A_i}$$ iff $$c \in {A_i}$$

$$\Rightarrow$$ (a, c) $$\in$$ R.

$$\Rightarrow$$ RElation is equivalnece.

</details>

---

### Q166. (JEE MAIN 2022 · medium)

Let R_{1} = {(a, b) $$\in$$ N $$\times$$ N : |a $$-$$ b| $$\le$$ 13} and

R_{2} = {(a, b) $$\in$$ N $$\times$$ N : |a $$-$$ b| $$\ne$$ 13}. Then on N :

A. Both R_{1} and R_{2} are equivalence relations
B. Neither R_{1} nor R_{2} is an equivalence relation
C. R_{1} is an equivalence relation but R_{2} is not
D. R_{2} is an equivalence relation but R_{1} is not

**Answer:** B

<details><summary>Solution</summary>

$R_{1}=\{(a, b) \in N \times N:|a-b| \leq 13\}$ and

$R_{2}=\{(a, b) \in N \times N:|a-b| \neq 13\}$

In $R_{1}: \because|2-11|=9 \leq 13$

$\therefore \quad(2,11) \in R_{1}$ and $(11,19) \in R_{1}$ but $(2,19) \notin R_{1}$

$\therefore \quad R_{1}$ is not transitive

Hence $R_{1}$ is not equivalence

In $R_{2}:(13,3) \in R_{2}$ and $(3,26) \in R_{2}$ but $(13,26) \notin R_{2}$
 
$(\because|13-26|=13)$

$\therefore R_{2}$ is not transitive

Hence $R_{2}$ is not equivalence.

</details>

---

### Q167. (JEE MAIN 2022 · hard)

Let $$S=\{4,6,9\}$$ and $$T=\{9,10,11, \ldots, 1000\}$$. If $$A=\left\{a_{1}+a_{2}+\ldots+a_{k}: k \in \mathbf{N}, a_{1}, a_{2}, a_{3}, \ldots, a_{k}\right.$$ $$\epsilon S\}$$, then the sum of all the elements in the set $$T-A$$ is equal to __________.


**Answer:** 11

<details><summary>Solution</summary>

Here $$S = \{ 4,6,9\} $$

And $$T = \{ 9,10,11,\,\,......,\,\,1000\} $$.

We have to find all numbers in the form of $$4x + 6y + 9z$$, where $$x,y,z \in \{ 0,1,2,\,......\} $$.

If a and b are coprime number then the least number from which all the number more than or equal to it can be express as $$ax + by$$ where $$x,y \in \{ 0,1,2,\,......\} $$ is $$(a - 1)\,.\,(b - 1)$$.

Then for $$6y + 9z = 3(2y + 3z)$$

All the number from $$(2 - 1)\,.\,(3 - 1) = 2$$ and above can be express as $$2x + 3z$$ (say t).

Now $$4x + 6y + 9z = 4x + 3(t + 2)$$

$$ = 4x + 3t + 6$$

again by same rule $$4x + 3t$$, all the number from $$(4 - 1)\,(3 - 1) = 6$$ and above can be express from $$4x + 3t$$.Then $$4x + 6y + 9z$$ express all the numbers from 12 and above.

again 9 and 10 can be express in form $$4x + 6y + 9z$$.

Then set $$A = \{ 9,10,12,13,\,....,\,1000\} .$$

Then $$T - A = \{ 11\} $$

Only one element 11 is there.

Sum of elements of $$T - A = 11$$

</details>

---

### Q168. (JEE MAIN 2022 · medium)

Let $$A=\{1,2,3,4,5,6,7\}$$ and $$B=\{3,6,7,9\}$$. Then the number of elements in the set $$\{C \subseteq A: C \cap B \neq \phi\}$$ is ___________.


**Answer:** 112

<details><summary>Solution</summary>

As C $$\cap$$ B $$\ne$$ $$\phi$$, c must be not be formed by {1, 2, 4, 5}

$$\therefore$$ Number of subsets of A = 2^{7} = 128

and number of subsets formed by {1, 2, 4, 5} = 16

$$\therefore$$ Required no. of subsets = 2^{7} $$-$$ 2^{4} = 128 $$-$$ 16 = 112

</details>

---

### Q169. (JEE MAIN 2022 · hard)

Let $$A=\{1,2,3,4,5,6,7\}$$. Define $$B=\{T \subseteq A$$ : either $$1 \notin T$$ or $$2 \in T\}$$ and $$C=\{T \subseteq A: T$$ the sum of all the elements of $$T$$ is a prime number $$\}$$. Then the number of elements in the set $$B \cup C$$ is ________________.


**Answer:** 107

<details><summary>Solution</summary>

$$\because$$ $$(B \cup C)' = B'\, \cap C'$$

B' is a set containing sub sets of A containing element 1 and not containing 2.

And C' is a set containing subsets of A whose sum of elements is not prime.

So, we need to calculate number of subsets of {3, 4, 5, 6, 7} whose sum of elements plus 1 is composite.

Number of such 5 elements subset = 1

Number of such 4 elements subset = 3 (except selecting 3 or 7)

Number of such 3 elements subset = 6 (except selecting {3, 4, 5}, {3, 6, 7}, {4, 5, 7} or {5, 6, 7})

Number of such 2 elements subset = 7 (except selecting {3, 7}, {4, 6}, {5, 7})

Number of such 1 elements subset = 3 (except selecting {4} or {6})

Number of such 0 elements subset = 1

$$n(B'\, \cap C') = 21 \Rightarrow n(B \cup C) = {2^7} - 21 = 107$$

</details>

---

### Q170. (JEE MAIN 2022 · medium)

Let R_{1} and R_{2} be relations on the set {1, 2, ......., 50} such that

R_{1} = {(p, p^{n}) : p is a prime and n $$\ge$$ 0 is an integer} and

R_{2} = {(p, p^{n}) : p is a prime and n = 0 or 1}.

Then, the number of elements in R_{1} $$-$$ R_{2} is _______________.


**Answer:** 8

<details><summary>Solution</summary>

Given, ${R}_1=\left\{\left(p, p^n\right): p\right.$ is a Prime and $n \geq 0$ is an integer $\}$

and, set $A=\{1,2,3 \ldots \ldots .50\}$

$p$ is a Prime number which can take 15 values $2,3,5,7,11,13,17,19,23,29,31,37,41,43$ and 47

$\therefore$ We can calculate no. of elements in $\mathrm{R}_1$

$$
\mathrm{R}_1=\left(2,2^0\right),\left(2,2^1\right),\left(2,2^2\right)\left(2,2^3\right) \ldots \ldots\left(2,2^5\right)=6$$ number of ordered pairs

$\left(3,3^0\right),\left(3,3^1\right),\left(3,3^2\right) \ldots \ldots . .\left(3,3^3\right)=4$ number of order paris

$\left(5,5^0\right),\left(5,5^1\right),\left(5,5^2\right) \ldots \ldots \ldots . .=3$ number of order paris

$\left(7,7^0\right) \ldots \ldots .\left(7,7^2\right) \ldots \ldots \ldots=3$ number of order paris

$\left(11,11^0\right)$ and $\left(11,11^1\right)=2$ number of order paris

$\left(13,13^0\right)$ and $\left(13,13^1\right)=2$ number of order paris

$$ \therefore $$ For the 11 prime numbers ($11,13,17,19,23,29,31,37,41,43$ and 47), $n$ can only be 0, 1 (two pairs each).

$$
\therefore n\left(\mathrm{R}_1\right)=6+4+3+3+(2 \times 11)=38
$$

$\mathrm{R}_2=\left(p, p^n\right) $, where n = 0 or 1

$$
\left(2,2^0\right),\left(2,2^1\right)\left(3,3^0\right)\left(3,3^1\right) \ldots . .\left(47,47^0\right)\left(47,47^1\right)
$$

Two ordered pairs of each element $n\left({R}_2\right)=2 \times 15=30$ elements 

Hence $ R_1-R_2=38-30=8$

</details>

---

### Q171. (JEE MAIN 2022 · medium)

Let A = {n $$\in$$ N : H.C.F. (n, 45) = 1} and

Let B = {2k : k $$\in$$ {1, 2, ......., 100}}. Then the sum of all the elements of A $$\cap$$ B is ____________.


**Answer:** 5264

<details><summary>Solution</summary>

Sum of all elements of A $$\cap$$ B = 2 [Sum of natural numbers upto 100 which are neither divisible by 3 nor by 5]

$$ = 2\left[ {{{100 \times 101} \over 2} - 3\left( {{{33 \times 34} \over 2}} \right) - 5\left( {{{20 \times 21} \over 2}} \right) + 15\left( {{{6 \times 7} \over 2}} \right)} \right]$$

$$ = 10100 - 3366 - 2100 + 630$$

$$ = 5264$$

</details>

---

### Q172. (JEE MAIN 2022 · medium)

Let $$A = \sum\limits_{i = 1}^{10} {\sum\limits_{j = 1}^{10} {\min \,\{ i,j\} } } $$ and $$B = \sum\limits_{i = 1}^{10} {\sum\limits_{j = 1}^{10} {\max \,\{ i,j\} } } $$. Then A + B is equal to _____________.


**Answer:** 1100

<details><summary>Solution</summary>

$$\sum\limits_{i = 1}^{10} {\sum\limits_{j = 1}^{10} {\{ i,\,j\} } } $$

= {1, 1} {1, 2} {1, 3} ..... {1, 10}

{2, 1} {2, 2} {2, 3} ..... {2, 10}

{3, 1} {3, 2} {3, 3} ..... {3, 10}

$$ \vdots $$

{10, 1} {10, 2} {10, 3} ..... {10, 10}

Now, $$A = \sum\limits_{i = 1}^{10} {\sum\limits_{j = 1}^{10} {min\{ i,\,j\} } } $$

= minimum between i and j in all sets and summation of all those values.

and $$B = \sum\limits_{i = 1}^{10} {\sum\limits_{j = 1}^{10} {\max \{ i,\,j\} } } $$

= maximum between i and j in all sets and summation of all those values.

For 1 :

1 is minimum in sets =

{1, 1}, {1, 2}, {1, 3}, {1, 4}, {1, 5}, {1, 6}, {1, 7}, {1, 8}, {1, 9}, {1, 10}, {2, 1}, {3, 1}, {4, 1}, {5, 1}, {6, 1}, {7, 1}, {8, 1}, {9, 1}, {10, 1}

$$\therefore$$ 1 is minimum in 19 sets

1 is maximum in {1, 1} sets.

$$\therefore$$ 1 is maximum and minimum in total 20 sets.

$$\therefore$$ Sum of 1 in all those sets = 1 $$\times$$ 20 = 20

For 2 :

2 is minimum in sets =

{2, 2}, {2, 3}, {2, 4}, {2, 5}, {2, 6}, {2, 7}, {2, 8}, {2, 9}, {2, 10}, {3, 2}, {4, 2}, {5, 2}, {6, 2}, {7, 2}, {8, 2}, {9, 2}, {10, 2}

$$\therefore$$ 2 is minimum in 17 sets

2 is maximum in sets = {1, 2}, {2, 1}, {2, 2}

$$\therefore$$ 2 is maximum and minimum in 20 sets.

$$\therefore$$ Sum of 2 in all those sets = 2 $$\times$$ 20 = 40

Similarly 3 is maximum and minimum in 20 sets.

$$\therefore$$ Sum of 3 in all those sets = 20 $$\times$$ 3 = 60

$$ \vdots $$

Similarly, 10 is maximum and minimum in 20 sets.

$$\therefore$$ Sum of 10 in all those sets = 20 $$\times$$ 10 = 200

$$\therefore$$ A + B = 20 + 20 $$\times$$ 2 + 20 $$\times$$ 3 + ....... + 20 $$\times$$ 10

= 20(1 + 2 + 3 + ...... + 10)

= 20 $$\times$$ $${{10 \times 11} \over 2}$$

= 1100

</details>

---

### Q173. (JEE MAIN 2022 · medium)

The sum of all the elements of the set $$\{ \alpha  \in \{ 1,2,.....,100\} :HCF(\alpha ,24) = 1\} $$ is __________.


**Answer:** 1633

<details><summary>Solution</summary>

The numbers upto 24 which gives g.c.d. with 24 equals to 1 are 1, 5, 7, 11, 13, 17, 19 and 23.

Sum of these numbers = 96

There are four such blocks and a number 97 is there upto 100.

$$\therefore$$ Complete sum

= 96 + (24 $$\times$$ 8 + 96) + (48 $$\times$$ 8 + 96) + (72 $$\times$$ 8 + 96) + 97

= 1633

</details>

---

### Q174. (JEE MAIN 2022 · medium)

For $$\mathrm{p}, \mathrm{q} \in \mathbf{R}$$, consider the real valued function $$f(x)=(x-\mathrm{p})^{2}-\mathrm{q}, x \in \mathbf{R}$$ and $$\mathrm{q}>0$$. Let $$\mathrm{a}_{1}$$, $$\mathrm{a}_{2^{\prime}}$$ $$\mathrm{a}_{3}$$ and $$\mathrm{a}_{4}$$ be in an arithmetic progression with mean $$\mathrm{p}$$ and positive common difference. If $$\left|f\left(\mathrm{a}_{i}\right)\right|=500$$ for all $$i=1,2,3,4$$, then the absolute difference between the roots of $$f(x)=0$$ is ___________.


**Answer:** 50

<details><summary>Solution</summary>

$$\because$$ $${a_1},{a_2},{a_3},{a_4}$$

$$\therefore$$ $${a_2} = p - 3d,\,{a_2} = p - d,\,{a_3} = p + d$$ and $${a_4} = p + 3d$$

Where $$d > 0$$

$$\because$$ $$\left| {f({a_i})} \right| = 500$$

$$ \Rightarrow |9{d^2} - q| = 500$$

and $$|{d^2} - q| = 500$$ ..... (i)

either $$9{d^2} - q = {d^2} - q$$

$$ \Rightarrow d = 0$$ not acceptable

$$\therefore$$ $$9{d^2} - q = q - {d^2}$$

$$\therefore$$ $$5{d^2} - q = 0$$ ..... (ii)

Roots of $$f(x) = 0$$ are $$p + \sqrt q $$ and $$p - \sqrt q $$

$$\therefore$$ absolute difference between roots $$ = \left| {2\sqrt q } \right| = 50$$

</details>

---

### Q175. (JEE MAIN 2022 · medium)

The number of functions $$f$$, from the set $$\mathrm{A}=\left\{x \in \mathbf{N}: x^{2}-10 x+9 \leq 0\right\}$$ to the set $$\mathrm{B}=\left\{\mathrm{n}^{2}: \mathrm{n} \in \mathbf{N}\right\}$$ such that $$f(x) \leq(x-3)^{2}+1$$, for every $$x \in \mathrm{A}$$, is ___________.


**Answer:** 1440

<details><summary>Solution</summary>

$$A = \left\{ {\matrix{
   {x \in N,} & {{x^2} - 10x + 9 \le 0}  \cr 

 } } \right\}$$

$$ = \{ 1,2,3,\,....,\,9\} $$

$$B = \{ 1,4,9,16,\,.....\} $$

$$f(x) \le {(x - 3)^2} + 1$$

$$f(1) \le 5,\,f(2) \le 2,\,\,..........\,f(9) \le 37$$

$$x = 1$$ has 2 choices

$$x = 2$$ has 1 choice

$$x = 3$$ has 1 choice

$$x = 4$$ has 1 choice

$$x = 5$$ has 2 choices

$$x = 6$$ has 3 choices

$$x = 7$$ has 4 choices

$$x = 8$$ has 5 choices

$$x = 9$$ has 6 choices

$$\therefore$$ Total functions = $$2\times1\times1\times1\times2\times3\times4\times5\times6=1440$$

</details>

---

### Q176. (JEE MAIN 2022 · medium)

Let $$f(x)=2 x^{2}-x-1$$ and $$\mathrm{S}=\{n \in \mathbb{Z}:|f(n)| \leq 800\}$$. Then, the value of $$\sum\limits_{n \in S} f(n)$$ is equal to ___________.


**Answer:** 10620

<details><summary>Solution</summary>

$$\because$$ $$\left| {f(n)} \right| \le 800$$

$$ \Rightarrow  - 800 \le 2{n^2} - n - 1 \le 800$$

$$ \Rightarrow 2{n^2} - n - 801 \le 0$$

$$\therefore$$ $$n \in \left[ {{{ - \sqrt {6409}  + 1} \over 4},{{\sqrt {6409}  + 1} \over 4}} \right]$$ and $$n \in z$$

$$\therefore$$ $$n =  - 19, - 18, - 17,\,..........,\,19,20.$$

$$\therefore$$ $$\sum {\left( {2{x^2} - x - 1} \right) = 2\sum {{x^2} - \sum {x - \sum 1 } } } $$.

$$ = 2\,.\,2\,.\,\left( {{1^2} + {2^2}\, + \,...\, + \,{{19}^2}} \right) + 2\,.\,{20^2} - 20 - 40$$

$$ = 10620$$

</details>

---

### Q177. (JEE MAIN 2022 · hard)

Let $$f(x)$$ be a quadratic polynomial with leading coefficient 1 such that $$f(0)=p, p \neq 0$$, and $$f(1)=\frac{1}{3}$$. If the equations $$f(x)=0$$ and $$f \circ f \circ f \circ f(x)=0$$ have a common real root, then $$f(-3)$$ is equal to ________________.


**Answer:** 25

<details><summary>Solution</summary>

Let $$f(x) = (x - \alpha )(x - \beta )$$

It is given that $$f(0) = p \Rightarrow \alpha \beta  = p$$

and $$f(1) = {1 \over 3} \Rightarrow (1 - \alpha )(1 - \beta ) = {1 \over 3}$$

Now, let us assume that, $$\alpha$$ is the common root of $$f(x) = 0$$ and $$fofofof(x) = 0$$

$$fofofof(x) = 0$$

$$ \Rightarrow fofof(0) = 0$$

$$ \Rightarrow fof(p) = 0$$

So, $$f(p)$$ is either $$\alpha$$ or $$\beta$$.

$$(p - \alpha )(p - \beta ) = \alpha $$

$$(\alpha \beta  - \alpha )(\alpha \beta  - \beta ) = \alpha  \Rightarrow (\beta  - 1)(\alpha  - 1)\beta  = 1$$ ($$\because$$ $$\alpha  \ne 0$$)

So, $$\beta  = 3$$

$$(1 - \alpha )(1 - 3) = {1 \over 3}$$

$$\alpha  = {7 \over 6}$$

$$f(x) = \left( {x - {7 \over 6}} \right)(x - 3)$$

$$f( - 3) = \left( { - 3 - {7 \over 6}} \right)(3 - 3) = 25$$

</details>

---

### Q178. (JEE MAIN 2022 · medium)

Let f(x) and g(x) be two real polynomials of degree 2 and 1 respectively. If $$f(g(x)) = 8{x^2} - 2x$$ and $$g(f(x)) = 4{x^2} + 6x + 1$$, then the value of $$f(2) + g(2)$$ is _________.


**Answer:** 18

<details><summary>Solution</summary>

$f(g(x))=8 x^{2}-2 x$

$$
g(f(x))=4 x^{2}+6 x+1
$$

let $f(x)=c x^{2}+d x+e$

$g(x)=a x+b$

$f(g(x))=c(a x+b)^{2}+d(a x+b)+e \equiv 8 x^{2}-2 x$

$g(f(x))=a\left(c x^{2}+d x+e\right)+b \equiv 4 x^{2}+6 x+1$

$\therefore \quad a c=4 \quad a d=6 \quad a e+b=1$

$a^{2} c=8 \quad 2 a b c+a d=-2 \quad c b^{2}+b d+e=0$

By solving

$a=2 \quad b=-1$

$c=2 \quad d=3 \quad e=1$

$\therefore \quad f(x)=2 x^{2}+3 x+1$

$g(x)=2 x-1$

$f(2)+g(2)=2(2)^{2}+3(2)+1+2(2)-1$

$=18$

</details>

---

### Q179. (JEE MAIN 2022 · hard)

Let c, k $$\in$$ R. If $$f(x) = (c + 1){x^2} + (1 - {c^2})x + 2k$$ and $$f(x + y) = f(x) + f(y) - xy$$, for all x, y $$\in$$ R, then the value of $$|2(f(1) + f(2) + f(3) + \,\,......\,\, + \,\,f(20))|$$ is equal to ____________.


**Answer:** 3395

<details><summary>Solution</summary>

f(x) is polynomial

Put y = 1/x in given functional equation we get

$$f\left( {x + {1 \over x}} \right) = f(x) + f\left( {{1 \over x}} \right) - 1$$

$$ \Rightarrow (c + 1){\left( {x + {1 \over x}} \right)^2} + (1 - {c^2})\left( {x + {1 \over x}} \right) + 2K$$

$$ = (c + 1){x^2} + (1 - {c^2})x + 2K + (c + 1){1 \over {{x^2}}} + (1 - {c^2}){1 \over x} + 2K - 1$$

$$ \Rightarrow 2(c + 1) = 2K - 1$$ ..... (1)

and put $$x = y = 0$$ we get

$$f(0) = 2 + f(0) - 0 \Rightarrow f(0) = 0 \Rightarrow k = 0$$

$$\therefore$$ $$k = 0$$ and $$2c =  - 3 \Rightarrow c =  - 3/2$$

$$f(x) =  - {{{x^2}} \over 2} - {{5x} \over 4} = {1 \over 4}(5x + 2{x^2})$$

$$\left| {2\sum\limits_{i = 1}^{20} {f(i)} } \right| = \left| {{{ - 2} \over 4}\left( {{{5.20.21} \over 2} + {{2.20.21.41} \over 6}} \right)} \right|$$

$$ = \left| {{{ - 1} \over 2}(2730 + 5740)} \right|$$

$$ = \left| { - {{6790} \over 2}} \right| = 3395$$.

</details>

---

### Q180. (JEE MAIN 2022 · hard)

Let S = {1, 2, 3, 4}. Then the number of elements in the set { f : S $$\times$$ S $$\to$$ S : f is onto and f (a, b) = f (b, a) $$\ge$$ a $$\forall$$ (a, b) $$\in$$ S $$\times$$ S } is ______________.


**Answer:** 37

<details><summary>Solution</summary>

There are 16 ordered pairs in $S \times S$. We write all these ordered pairs in 4 sets as follows.

$A=\{(1,1)\}$

$B=\{(1,4),(2,4),(3,4)(4,4),(4,3),(4,2),(4,1)\}$

$C=\{(1,3),(2,3),(3,3),(3,2),(3,1)\}$

$D=\{(1,2),(2,2),(2,1)\}$

All elements of set $B$ have image 4 and only element of $A$ has image 1.

All elements of set $C$ have image 3 or 4 and all elements of set $D$ have image 2 or 3 or 4 .

We will solve this question in two cases.

**Case I**: When no element of set $C$ has image 3.

Number of onto functions $=2$ (when elements of set $D$ have images 2 or 3$)$

**Case II**: When atleast one element of set $C$ has image 3.

 Number of onto functions $=\left(2^{3}-1\right)(1+2+2)$

$$
=35
$$

Total number of functions $=37$

</details>

---

### Q181. (JEE MAIN 2022 · medium)

Let S = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}. Define f : S $$\to$$ S as

$$f(n) = \left\{ {\matrix{
   {2n} & , & {if\,n = 1,2,3,4,5}  \cr 
   {2n - 11} & , & {if\,n = 6,7,8,9,10}  \cr 

 } } \right.$$.

Let g : S $$\to$$ S be a function such that $$fog(n) = \left\{ {\matrix{
   {n + 1} & , & {if\,n\,\,is\,odd}  \cr 
   {n - 1} & , & {if\,n\,\,is\,even}  \cr 

 } } \right.$$.

Then $$g(10)g(1) + g(2) + g(3) + g(4) + g(5))$$ is equal to _____________.


**Answer:** 190

<details><summary>Solution</summary>

$$\because$$ $$f(n) = \left\{ {\matrix{
   {2n,} & {n = 1,2,3,4,5}  \cr 
   {2n - 11,} & {n = 6,7,8,9,10}  \cr} } \right.$$

$$\therefore$$ f(1) = 2, f(2) = 4, ......, f(5) = 10

and f(6) = 1, f(7) = 3, f(8) = 5, ......, f(10) = 9

Now, $$f(g(n)) = \left\{ {\matrix{
   {n + 1,} & {if\,n\,is\,odd}  \cr 
   {n - 1,} & {if\,n\,is\,even}  \cr 

 } } \right.$$

$$\therefore$$ $$\matrix{
   {f(g(10)) = 9} & { \Rightarrow g(10) = 10}  \cr 
   {f(g(1)) = 2} & { \Rightarrow g(1) = 1}  \cr 
   {f(g(2)) = 1} & { \Rightarrow g(2) = 6}  \cr 
   {f(g(3)) = 4} & { \Rightarrow g(3) = 2}  \cr 
   {f(g(4)) = 3} & { \Rightarrow g(4) = 7}  \cr 
   {f(g(5)) = 6} & { \Rightarrow g(5) = 3}  \cr 

 } $$

$$\therefore$$ $$g(10)g(1) + g(2) + g(3) + g(4) + g(5)) = 190$$

</details>

---

### Q182. (JEE MAIN 2022 · medium)

Let f : R $$\to$$ R be a function defined by $$f(x) = {{2{e^{2x}}} \over {{e^{2x}} + e}}$$. Then $$f\left( {{1 \over {100}}} \right) + f\left( {{2 \over {100}}} \right) + f\left( {{3 \over {100}}} \right) + \,\,\,.....\,\,\, + \,\,\,f\left( {{{99} \over {100}}} \right)$$ is equal to ______________.


**Answer:** 99

<details><summary>Solution</summary>

Given,

$$f(x) = {{2{e^{2x}}} \over {{e^{2x}} + e}}$$

$$\therefore$$ $$f(1 - x) = {{2{e^{2(1 - x)}}} \over {{e^{2(1 - x)}} + e}}$$

$$ = {{2\,.\,{{{e^2}} \over {{e^{2x}}}}} \over {{{{e^2}} \over {{e^{2x}}}} + e}}$$

$$ = {{2{e^2}} \over {{e^2} + {e^{2x}}\,.\,e}}$$

$$ = {{2{e^2}} \over {e(e + {e^{2x}})}}$$

$$ = {{2e} \over {e + {e^{2x}}}}$$

$$\therefore$$ $$f(x) + f(1 - x) = {{2{e^{2x}}} \over {{e^{2x}} + e}} + {{2e} \over {{e^{2x}} + e}}$$

$$ = {{2({e^{2x}} + e)} \over {{e^{2x}} + e}}$$

$$ = 2$$ ...... (1)

Now,

$$f\left( {{1 \over {100}}} \right) + f\left( {{{99} \over {100}}} \right)$$

$$ = f\left( {{1 \over {100}}} \right) + f\left( {1 - {1 \over {100}}} \right)$$

$$ = 2$$ [as $$f(x) + f(1 - x) = 2$$]

Similarly,

$$f\left( {{2 \over {100}}} \right) + f\left( {1 - {2 \over {100}}} \right) = 2$$

$$ \vdots $$

$$f\left( {{{49} \over {100}}} \right) + f\left( {1 - {{49} \over {100}}} \right) = 2$$

$$\therefore$$ Total sum $$ = 49 \times 2$$

Remaining term $$ = f\left( {{{50} \over {100}}} \right) = f\left( {{1 \over 2}} \right)$$

Put $$x = {1 \over 2}$$ in equation (1), we get

$$f\left( {{1 \over 2}} \right) + f\left( {1 - {1 \over 2}} \right) = 2$$

$$ \Rightarrow 2f\left( {{1 \over 2}} \right) = 2$$

$$ \Rightarrow f\left( {{1 \over 2}} \right) = 1$$

$$\therefore$$ Sum $$ = 49 \times 2 + 1 = 99$$

</details>

---

### Q183. (JEE MAIN 2022 · medium)

Let $$f:R \to R$$ be a function defined by 

$$f(x) = {\left( {2\left( {1 - {{{x^{25}}} \over 2}} \right)(2 + {x^{25}})} \right)^{{1 \over {50}}}}$$. If the function $$g(x) = f(f(f(x))) + f(f(x))$$, then the greatest integer less than or equal to g(1) is ____________.


**Answer:** 2

<details><summary>Solution</summary>

Given,

$$f(x) = {\left( {2\left( {1 - {{{x^{25}}} \over 2}} \right)\left( {2 + {x^{25}}} \right)} \right)^{{1 \over {50}}}}$$

and $$g(x) = f\left( {f\left( {f\left( x \right)} \right)} \right) + f\left( {f\left( x \right)} \right)$$

$$\therefore$$ $$g(1) = f\left( {f\left( {f\left( 1 \right)} \right)} \right) + f\left( {f\left( 1 \right)} \right)$$

Now, $$f(1) = {\left( {2\left( {1 - {{{1^{25}}} \over 2}} \right)\left( {2 + {1^{25}}} \right)} \right)^{{1 \over {50}}}}$$

$$ = {\left( {2\left( {1 - {1 \over 2}} \right)\left( {2 + 1} \right)} \right)^{{1 \over {50}}}}$$

$$ = {\left( 3 \right)^{{1 \over {50}}}}$$

$$\therefore$$ $$f\left( {f\left( 1 \right)} \right) = f\left( {{3^{{1 \over {50}}}}} \right)$$

$$ = {\left( {2\left( {1 - {{{{\left( {{3^{{1 \over {50}}}}} \right)}^{25}}} \over 2}} \right)\left( {2 + {{\left( {{3^{{1 \over {50}}}}} \right)}^{25}}} \right)} \right)^{{1 \over {50}}}}$$

$$ = {\left( {2\left( {1 - {{{3^{{1 \over 2}}}} \over 2}} \right)\left( {2 + {3^{{1 \over 2}}}} \right)} \right)^{{1 \over {50}}}}$$

$$ = {\left( {2 \times \left( {{{2 - \sqrt 3 } \over 2}} \right)\left( {2 + \sqrt 3 } \right)} \right)^{{1 \over {50}}}}$$

$$ = {\left[ {\left( {2 - \sqrt 3 } \right)\left( {2 + \sqrt 3 } \right)} \right]^{{1 \over {50}}}}$$

$$ = {\left( {4 - 3} \right)^{{1 \over {50}}}}$$

$$ = {1^{{1 \over {50}}}} = 1$$

Now, $$f\left( {f\left( {f\left( 1 \right)} \right)} \right) = f(1) = {3^{{1 \over {50}}}}$$

$$\therefore$$ $$g(1) = f\left( {f\left( {f\left( 1 \right)} \right)} \right) + f\left( {f\left( 1 \right)} \right)$$

$$ = {3^{{1 \over {50}}}} + 1$$

Now, greatest integer less than or equal to $$g(1)$$

$$ = \left[ {g(1)} \right]$$

$$ = \left[ {{3^{{1 \over {50}}}} + 1} \right]$$

$$ = \left[ {{3^{{1 \over {50}}}}} \right] + \left[ 1 \right]$$

$$ = [1.02] + 1$$

$$ = 1 + 1 = 2$$

</details>

---

### Q184. (JEE MAIN 2022 · hard)

The number of one-one functions f : {a, b, c, d} $$\to$$ {0, 1, 2, ......, 10} such 

that 2f(a) $$-$$ f(b) + 3f(c) + f(d) = 0 is ___________.


**Answer:** 31

<details><summary>Solution</summary>

Given one-one function

$$f:\{ a,b,c,d\}  \to \{ 0,1,2,\,\,....\,\,10\} $$

and $$2f(a) - f(b) + 3f(c) + f(d) = 0$$

$$ \Rightarrow 3f(c) + 2f(a) + f(d) = f(b)$$

Case I:

(1) Now let $$f(c) = 0$$ and $$f(a) = 1$$ then

$$3 \times 0 + 2 \times 1 + f(d) = f(b)$$

$$ \Rightarrow 2 + f(d) = f(b)$$

Now possible value of $$f(d) = 2,3,4,5,6,7,$$ and $$8$$.

f(d) can't be 9 and 10 as if $$f(d) = 9$$ or 10 then $$f(b) = 2 + 9 = 11$$ or $$f(b) = 2 + 10 = 12$$, which is not possible as here any function's maximum value can be 10.

$$\therefore$$ Total possible functions when $$f(c) = 0$$ and $$f(a) = 1$$ are = 7

(2) When $$f(c) = 0$$ and $$f(a) = 2$$ then

$$3 \times 0 + 2 \times 2 + f(d) = f(b)$$

$$ \Rightarrow 4 + f(d) = f(b)$$

$$\therefore$$ possible value of $$f(d) = 1,3,4,5,6$$

$$\therefore$$ Total possible functions in this case = 5

(3) When $$f(c) = 0$$ and $$f(a) = 3$$ then

$$3 \times 0 + 2 \times 3 + f(d) = f(b)$$

$$ \Rightarrow 6 + f(d) = f(b)$$

$$\therefore$$ Possible value of $$f(d) = 1,2,4$$

$$\therefore$$ Total possible functions in this case = 3

(4) When $$f(c) = 0$$ and $$f(a) = 4$$ then

$$3 \times 0 + 2 \times 4 + f(d) = f(b)$$

$$ \Rightarrow 8 + f(d) = f(b)$$

$$\therefore$$ Possible value of $$f(d) = 1,2$$

$$\therefore$$ Total possible functions in this case = 2

(5) When $$f(c) = 0$$ and $$f(a) = 5$$ then

$$3 \times 0 + 2 \times 5 + f(d) = f(b)$$

$$ \Rightarrow 10 + f(d) = f(b)$$

Possible value of f(d) can be 0 but f(c) is already zero. So, no value to f(d) can satisfy.

$$\therefore$$ No function is possible in this case.

$$\therefore$$ Total possible functions when $$f(c) = 0$$ and $$f(a) = 1,2,3$$ and $$4$$ are $$ = 7 + 5 + 3 + 2 = 17$$

Case II:

(1) When $$f(c) = 1$$ and $$f(a) = 0$$ then

$$3 \times 1 + 2 \times 0 + f(d) = f(b)$$

$$ \Rightarrow 3 + f(d) = f(b)$$

$$\therefore$$ Possible value of $$f(d) = 2,3,4,5,6,7$$

$$\therefore$$ Total possible functions in this case = 6

(2) When $$f(c) = 1$$ and $$f(a) = 2$$ then

$$3 \times 1 + 2 \times 2 + f(d) = f(b)$$

$$ \Rightarrow 7 + f(d) = f(b)$$

$$\therefore$$ Possible value of $$f(d) = 0,3$$

$$\therefore$$ Total possible functions in this case = 2

(3) When $$f(c) = 1$$ and $$f(a) = 3$$ then

$$3 \times 1 + 2 \times 3 + f(d) = f(b)$$

$$ \Rightarrow 9 + f(d) = f(b)$$

$$\therefore$$ Possible value of $$f(d) = 0$$

$$\therefore$$ Total possible functions in this case = 1

$$\therefore$$ Total possible functions when $$f(c) = 1$$ and $$f(a) = 0,2$$ and $$3$$ are

$$ = 6 + 2 + 1 = 9$$

Case III:

(1) When $$f(c) = 2$$ and $$f(a) = 0$$ then

$$3 \times 2 + 2 \times 0 + f(d) = f(b)$$

$$ \Rightarrow 6 + f(d) = f(b)$$

$$\therefore$$ Possible values of $$f(d) = 1,3,4$$

$$\therefore$$ Total possible functions in this case = 3

(2) When $$f(c) = 2$$ and $$f(a) = 1$$ then,

$$3 \times 2 + 2 \times 1 + f(d) = f(b)$$

$$ \Rightarrow 8 + f(d) = f(b)$$

$$\therefore$$ Possible values of $$f(d) = 0$$

$$\therefore$$ Total possible function in this case = 1

$$\therefore$$ Total possible functions when $$f(c) = 2$$ and $$f(a) = 0,1$$ are

$$ = 3 + 1 = 4$$

Case IV:

(1) When $$f(c) = 3$$ and $$f(a) = 0$$ then

$$3 \times 3 + 2 \times 0 + f(d) = f(b)$$

$$ \Rightarrow 9 + f(d) = f(b)$$

$$\therefore$$ Possible values of $$f(d) = 1$$

$$\therefore$$ Total one-one functions from four cases

$$ = 17 + 9 + 4 + 1 = 31$$

</details>

---

### Q185. (JEE MAIN 2022 · medium)

$$
\text { Let } f(x)=a x^{2}+b x+c \text { be such that } f(1)=3, f(-2)=\lambda \text { and } $$ $$f(3)=4$$. If $$f(0)+f(1)+f(-2)+f(3)=14$$, then $$\lambda$$ is equal to :

A. $$-$$4
B. $$\frac{13}{2}$$
C. $$\frac{23}{2}$$
D. 4

**Answer:** D

<details><summary>Solution</summary>

$$f(1) = a + b + c = 3$$ ..... (i)

$$f(3) = 9a + 3b + c = 4$$ .... (ii)

$$f(0) + f(1) + f( - 2) + f(3) = 14$$

OR $$c + 3 + (4a - 2b + c) + 4 = 14$$

OR $$4a - 2b + 2c = 7$$ ..... (iii)

From (i) and (ii) $$8a + 2b = 1$$ ..... (iv)

From (iii) $$ - (2) \times $$ (i)

$$ \Rightarrow 2a - 4b = 1$$ ..... (v)

From (iv) and (v) $$a = {1 \over 6},\,b = {{ - 1} \over 6}$$ and $$c = 3$$

$$f( - 2) = 4a - 2b + c$$

$$ = {4 \over 6} + {2 \over 6} + 3 = 4$$

</details>

---

### Q186. (JEE MAIN 2022 · medium)

Let $$\alpha, \beta$$ and $$\gamma$$ be three positive real numbers. Let $$f(x)=\alpha x^{5}+\beta x^{3}+\gamma x, x \in \mathbf{R}$$ and $$g: \mathbf{R} \rightarrow \mathbf{R}$$ be such that $$g(f(x))=x$$ for all $$x \in \mathbf{R}$$. If $$\mathrm{a}_{1}, \mathrm{a}_{2}, \mathrm{a}_{3}, \ldots, \mathrm{a}_{\mathrm{n}}$$ be in arithmetic progression with mean zero, then the value of $$f\left(g\left(\frac{1}{\mathrm{n}} \sum\limits_{i=1}^{\mathrm{n}} f\left(\mathrm{a}_{i}\right)\right)\right)$$ is equal to :

A. 0
B. 3
C. 9
D. 27

**Answer:** A

<details><summary>Solution</summary>

$$f\left( {g\left( {{1 \over n}\sum\limits_{i = 1}^n {f({a_i})} } \right)} \right)$$

$${{{a_1} + {a_2} + {a_3}\, + \,......\, + \,{a_n}} \over n} = 0$$

$$\therefore$$ First and last term, second and second last and so on are equal in magnitude but opposite in sign.

$$f(x) = \alpha {x^5} + \beta {x^3} + \gamma x$$

$$\sum\limits_{i = 1}^n {f({a_i}) = \alpha \left( {a_1^5 + a_2^5 + a_3^5\, + \,.....\, + \,a_n^5} \right) + \beta \left( {a_1^3 + a_2^3\, + \,....\, + \,a_n^3} \right) + \gamma \left( {{a_1} + {a_2}\, + \,....\, + \,{a_n}} \right)} $$

$$ = 0\alpha  + 0\beta  + 0\gamma $$

$$ = 0$$

$$\therefore$$ $$f\left( {g\left( {{1 \over n}\sum\limits_{i = 1}^n {f({a_i})} } \right)} \right) = {1 \over n}\sum\limits_{i = 1}^n {f({a_i}) = 0} $$

</details>

---

### Q187. (JEE MAIN 2022 · medium)

Let $$f, g: \mathbb{N}-\{1\} \rightarrow \mathbb{N}$$ be functions defined by $$f(a)=\alpha$$, where $$\alpha$$ is the maximum of the powers of those primes $$p$$ such that $$p^{\alpha}$$ divides $$a$$, and $$g(a)=a+1$$, for all $$a \in \mathbb{N}-\{1\}$$. Then, the function $$f+g$$ is

A. one-one but not onto
B. onto but not one-one
C. both one-one and onto
D. neither one-one nor onto

**Answer:** D

<details><summary>Solution</summary>

$$f,g:N - \{ 1\}  \to N$$ defined as

$$f(a) = \alpha $$, where $$\alpha$$ is the maximum power of those primes p such that p^{$$\alpha$$} divides a.

$$g(a) = a + 1$$,

Now,

$$\matrix{
   {f(2) = 1,} & {g(2) = 3} &  \Rightarrow  & {(f + g)\,(2) = 4}  \cr 
   {f(3) = 1,} & {g(3) = 4} &  \Rightarrow  & {(f + g)\,(3) = 5}  \cr 
   {f(4) = 2,} & {g(4) = 5} &  \Rightarrow  & {(f + g)\,(4) = 7}  \cr 
   {f(5) = 1,} & {g(5) = 6} &  \Rightarrow  & {(f + g)\,(5) = 7}  \cr 

 } $$

$$\because$$ $$(f + g)\,(5) = (f + g)\,(4)$$

$$\therefore$$ $$f + g$$ is not one-one

Now, $$\because$$ $${f_{\min }} = 1,\,{g_{\min }} = 3$$

So, there does not exist any $$x \in N - \{ 1\} $$ such that $$(f + g)(x) = 1,2,3$$

$$\therefore$$ $$f + g$$ is not onto

</details>

---

### Q188. (JEE MAIN 2022 · hard)

The number of bijective functions $$f:\{1,3,5,7, \ldots, 99\} \rightarrow\{2,4,6,8, \ldots .100\}$$,  such that $$f(3) \geq f(9) \geq f(15) \geq f(21) \geq \ldots . . f(99)$$, is ____________.

A. $${ }^{50} P_{17}$$
B. $${ }^{50} P_{33}$$
C. $$33 ! \times 17$$!
D. $$\frac{50!}{2}$$

**Answer:** B

<details><summary>Solution</summary>

As function is one-one and onto, out of 50 elements of domain set 17 elements are following restriction $$f(3) > f(9) > f(15)\,.......\, > f(99)$$

So number of ways $$ = {}^{50}{C_{17}}\,.\,1\,.\,33!$$

$$ = {}^{50}{P_{33}}$$

</details>

---

### Q189. (JEE MAIN 2022 · medium)

The total number of functions,

$$
f:\{1,2,3,4\} \rightarrow\{1,2,3,4,5,6\}
$$
 such that $$f(1)+f(2)=f(3)$$, is equal to :

A. 60
B. 90
C. 108
D. 126

**Answer:** B

<details><summary>Solution</summary>

Given, $$f(1) + f(2) = f(3)$$

It means $$f(1),f(2)$$ and $$f(3)$$ are dependent on each other. But there is no condition on $$f(4)$$, so $$f(4)$$ can be $$f(4) = 1,2,3,4,5,6$$.

For $$f(1),f(2)$$ and we have to find how many functions possible which will satisfy the condition $$f(1) + f(2) = f(3)$$

Case 1 :

When $$f(3) = 2$$ then possible values of $$f(1)$$ and $$f(2)$$ which satisfy $$f(1) + f(2) = f(3)$$ is $$f(1) = 1$$ and $$f(2) = 1$$.

And $$f(4)$$ can be = 1, 2, 3, 4, 5, 6

$$\therefore$$ Total possible functions $$=1\times6=6$$

Case 2 :

When $$f(3) = 3$$ then possible values

(1) $$f(1) = 1$$ and $$f(2) = 2$$

(2) $$f(1) = 2$$ and $$f(2) = 1$$

And $$f(4)$$ can be = 1, 2, 3, 4, 5, 6.

$$\therefore$$ Total functions $$ = 2 \times 6 = 12$$

Case 3 :

When $$f(3) = 4$$ then

(1) $$f(1) = 1$$ and $$f(2) = 3$$

(2) $$f(1) = 2$$ and $$f(2) = 2$$

(3) $$f(1) = 3$$ and $$f(2) = 1$$

And $$f(4)$$ can be = 1, 2, 3, 4, 5, 6

$$\therefore$$ Total functions $$ = 3 \times 6 = 18$$

Case 4 :

When $$f(3) = 5$$ then

(1) $$f(1) = 1$$ and $$f(4) = 4$$

(2) $$f(1) = 2$$ and $$f(4) = 3$$

(3) $$f(1) = 3$$ and $$f(4) = 2$$

(4) $$f(1) = 4$$ and $$f(4) = 1$$

And $$f(4)$$ can be  = 1, 2, 3, 4, 5 and 6

$$\therefore$$ Total functions $$ = 4 \times 6 = 24$$

Case 5 :

When $$f(3) = 6$$ then

(1) $$f(1) = 1$$ and $$f(2) = 5$$

(2) $$f(1) = 2$$ and $$f(2) = 4$$

(3) $$f(1) = 3$$ and $$f(2) = 3$$

(4) $$f(1) = 4$$ and $$f(2) = 2$$

(5) $$f(1) = 5$$ and $$f(2) = 1$$

And $$f(4)$$ can be = 1, 2, 3, 4, 5 and 6

$$\therefore$$ Total possible functions $$ = 5 \times 6 = 30$$

$$\therefore$$ Total functions from those 5 cases we get

$$ = 6 + 12 + 18 + 24 + 30$$

$$ = 90$$

</details>

---

### Q190. (JEE MAIN 2022 · medium)

Let a function f : N $$\to$$ N be defined by

$$f(n) = \left[ {\matrix{
   {2n,} & {n = 2,4,6,8,......}  \cr 
   {n - 1,} & {n = 3,7,11,15,......}  \cr 
   {{{n + 1} \over 2},} & {n = 1,5,9,13,......}  \cr 

 } } \right.$$

then, f is

A. one-one but not onto
B. onto but not one-one
C. neither one-one nor onto
D. one-one and onto

**Answer:** D

<details><summary>Solution</summary>

When n = 1, 5, 9, 13 then $${{n + 1} \over 2}$$ will give all odd numbers.

When n = 3, 7, 11, 15 .....

n $$-$$ 1 will be even but not divisible by 4

When n = 2, 4, 6, 8 .....

Then 2n will give all multiples of 4

So range will be N.

And no two values of n give same y, so function is one-one and onto.

</details>

---

### Q191. (JEE MAIN 2022 · medium)

Let f : R $$\to$$ R be defined as f (x) = x $$-$$ 1 and g : R $$-$$ {1, $$-$$1} $$\to$$ R be defined as $$g(x) = {{{x^2}} \over {{x^2} - 1}}$$.

Then the function fog is :

A. one-one but not onto
B. onto but not one-one
C. both one-one and onto
D. neither one-one nor onto

**Answer:** D

<details><summary>Solution</summary>

$$f:R \to R$$ defined as

$$f(x) = x - 1$$ and $$g:R \to \{ 1, - 1\}  \to R,\,g(x) = {{{x^2}} \over {{x^2} - 1}}$$

Now $$fog(x) = {{{x^2}} \over {{x^2} - 1}} - 1 = {1 \over {{x^2} - 1}}$$

$$\therefore$$ Domain of $$fog(x) = R - \{  - 1,1\} $$

And range of $$fog(x) = ( - \infty , - 1] \cup (0,\infty )$$

Now, $${d \over {dx}}(fog(x)) = {{ - 1} \over {{x^2} - 1}}\,.\,2x = {{2x} \over {1 - {x^2}}}$$

$$\therefore$$ $${d \over {dx}}(fog(x)) > 0$$ for $${{2x} \over {(1 - x)(1 + x)}} > 0$$

$$ \Rightarrow {x \over {(x - 1)(x + 1)}} $$\therefore$$ $$x \in ( - \infty , - 1) \cup (0,1)$$

and $${d \over {dx}}(fog(x)) $$\therefore$$ $$fog(x)$$ is neither one-one nor onto.

</details>

---

### Q192. (JEE MAIN 2022 · medium)

Let $$f(x) = {{x - 1} \over {x + 1}},\,x \in R - \{ 0, - 1,1\} $$. If $${f^{n + 1}}(x) = f({f^n}(x))$$ for all n $$\in$$ N, then $${f^6}(6) + {f^7}(7)$$ is equal to :

A. $${7 \over 6}$$
B. $$ - {3 \over 2}$$
C. $${7 \over {12}}$$
D. $$ - {{11} \over {12}}$$

**Answer:** B

<details><summary>Solution</summary>

Given,

$$f(x) = {{x - 1} \over {x + 1}}$$

Also given,

$${f^{n + 1}}(x) = f({f^n}(x))$$ ..... (1)

$$\therefore$$ For $$n = 1$$

$${f^{1 + 1}}(x) = f({f^1}(x))$$

$$ \Rightarrow {f^2}(x) = f(f(x))$$

$$ = f\left( {{{x - 1} \over {x + 1}}} \right)$$

$$ = {{{{x - 1} \over {x + 1}} - 1} \over {{{x - 1} \over {x + 1}} + 1}}$$

$$ = {{{{x - 1 - x - 1} \over {x + 1}}} \over {{{x - 1 + x + 1} \over {x + 1}}}}$$

$$ = {{ - 2} \over {2x}}$$

$$ =  - {1 \over x}$$

From equation (1), when n = 2

$${f^{2 + 1}}(x) = f({f^2}(x))$$

$$ \Rightarrow {f^3}(x) = f({f^2}(x))$$

$$ = f\left( { - {1 \over x}} \right)$$

$$ = {{ - {1 \over x} - 1} \over { - {1 \over x} + 1}}$$

$$ = {{{{ - 1 - x} \over x}} \over {{{ - 1 + x} \over x}}}$$

$$ = {{ - 1 - x} \over { - 1 + x}} = {{ - (x + 1)} \over {x - 1}}$$

Similarly,

$${f^4}(x) = f({f^3}(x))$$

$$ = f\left( {{{ - x + 1} \over {x - 1}}} \right)$$

$$ = {{{{ - (x + 1)} \over {x - 1}} - 1} \over {{{ - (x + 1)} \over {x - 1}} + 1}}$$

$$ = {{{{ - x - 1 - x + 1} \over {x - 1}}} \over {{{ - x - 1 + x - 1} \over {x - 1}}}}$$

$$ = {{ - 2x} \over { - 2}} = x$$

$$\therefore$$ $${f^5}(x) = f({f^4}(x))$$

$$ = f(x)$$

$$ = {{x - 1} \over {x + 1}}$$

$${f^6}(x) = f({f^5}(x))$$

$$ = f\left( {{{x - 1} \over {x + 1}}} \right)$$

$$ =  - {1 \over x}$$ (Already calculated earlier)

$${f^7}(x) = f({f^6}(x))$$

$$ = f\left( { - {1 \over x}} \right)$$

$$ = {{ - {1 \over x} - 1} \over { - {1 \over x} + 1}}$$

$$ = {{ - (x + 1)} \over {x - 1}}$$

$$\therefore$$ $${f^6}(6) =  - {1 \over 6}$$

and $${f^7}(7) = {{ - (7 + 1)} \over {7 - 1}} =  - {8 \over 6}$$

So, $${f^6}(6) + {f^7}(7)$$

$$ =  - {1 \over 6} - {8 \over 6}$$

$$ =  - {3 \over 2}$$

</details>

---

### Q193. (JEE MAIN 2022 · medium)

Let f : N $$\to$$ R be a function such that $$f(x + y) = 2f(x)f(y)$$ for natural numbers x and y. If f(1) = 2, then the value of $$\alpha$$ for which

$$\sum\limits_{k = 1}^{10} {f(\alpha + k) = {{512} \over 3}({2^{20}} - 1)} $$

holds, is :

A. 2
B. 3
C. 4
D. 6

**Answer:** C

<details><summary>Solution</summary>

Given,

$$f(x + y) = 2f(x)f(y)$$

and $$f(1) = 2$$

For x = 1 and y = 1,

$$f(1 + 1) = 2f(1)f(1)$$

$$ \Rightarrow f(2) = 2{\left( {f(1)} \right)^2} = 2{(2)^2} = {2^3}$$

For x = 1, y = 2,

$$f(1 + 2) = 2f(1)y(2)$$

$$ \Rightarrow f(3) = 2\,.\,2\,.\,{2^3} = {2^5}$$

For x = 1, y = 3,

$$f(1 + 3) = 2f(1)f(3)$$

$$ \Rightarrow f(4) = 2\,.\,2\,.\,{2^5} = {2^7}$$

For x = 1, y = 4,

$$f(1 + 4) = 2f(1)f(4)$$

$$ \Rightarrow f(5) = 2\,.\,2\,.\,{2^7} = {2^9}$$ ..... (1)

Also given

$$\sum\limits_{k = 1}^{10} {f(\alpha  + k) = {{512} \over 3}({2^{20}} - 1)} $$

$$ \Rightarrow f(\alpha  + 1) + f(\alpha  + 2) + f(\alpha  + 3)\, + \,\,...\,\, + \,\,f(\alpha  + 10) = {{512} \over 3}({2^{20}} - 1)$$

$$ \Rightarrow f(\alpha  + 1) + f(\alpha  + 2) + f(\alpha  + 3)\, + \,\,....\,\, + f(\alpha  + 10) = {{{2^9}\left( {{{({2^2})}^{10}} - 1} \right)} \over {{2^2} - 1}}$$

This represent a G.P with first term = 2^{9} and common ratio = 2^{2}

$$\therefore$$ First term $$ = f(\alpha  + 1) = {2^9}$$ ..... (2)

From equation (1), $$f(5) = {2^9}$$

$$\therefore$$ From (1) and (2), we get

$$f(\alpha  + 1) = {2^9} = f(5)$$

$$ \Rightarrow f(\alpha  + 1) = f(5)$$

$$ \Rightarrow f(\alpha  + 1) = f(4 + 1)$$

Comparing both sides we get,

$$\alpha  = 4$$

</details>

---

### Q194. (JEE MAIN 2022 · medium)

Let $$f:R \to R$$ and $$g:R \to R$$ be two functions defined by $$f(x) = {\log _e}({x^2} + 1) - {e^{ - x}} + 1$$ and $$g(x) = {{1 - 2{e^{2x}}} \over {{e^x}}}$$. Then, for which of the following range of $$\alpha$$, the inequality $$f\left( {g\left( {{{{{(\alpha  - 1)}^2}} \over 3}} \right)} \right) > f\left( {g\left( {\alpha -{5 \over 3}} \right)} \right)$$ holds ?

A. (2, 3)
B. ($$-$$2, $$-$$1)
C. (1, 2)
D. ($$-$$1, 1)

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = {\log _e}({x^2} + 1) - {e^{ - x}} + 1$$

$$f'(x) = {{2x} \over {{x^2} + 1}} + {e^{ - x}}$$

$$ = {2 \over {x + {1 \over x}}} + {e^{ - x}} > 0\,\,\forall x \in R$$

$$g(x) = {e^{ - x}} - 2{e^x}$$

$$g'(x) -  - {e^{ - x}} - 2{e^x} $$\Rightarrow$$ f(x) is increasing and g(x) is decreasing function.

$$f\left( {g\left( {{{{{(\alpha  - 1)}^2}} \over 3}} \right)} \right) > f\left( {g\left( {\alpha  - {5 \over 3}} \right)} \right)$$

$$ \Rightarrow {{{{(\alpha  - 1)}^2}} \over 3} $$ = {\alpha ^2} - 5\alpha  + 6 $$ = (\alpha  - 2)(\alpha  - 3) $$ = \alpha  \in (2,\,3)$$

</details>

---

### Q195. (JEE ADVANCED 2022 · hard)

Let $$|M|$$ denote the determinant of a square matrix $$M$$. Let $$g:\left[0, \frac{\pi}{2}\right] \rightarrow \mathbb{R}$$ be the function defined by

$$
g(\theta)=\sqrt{f(\theta)-1}+\sqrt{f\left(\frac{\pi}{2}-\theta\right)-1}
$$

where

$$
f(\theta)=\frac{1}{2}\left|\begin{array}{ccc}
1 & \sin \theta & 1 \\
-\sin \theta & 1 & \sin \theta \\
-1 & -\sin \theta & 1
\end{array}\right|+\left|\begin{array}{ccc}
\sin \pi & \cos \left(\theta+\frac{\pi}{4}\right) & \tan \left(\theta-\frac{\pi}{4}\right) \\
\sin \left(\theta-\frac{\pi}{4}\right) & -\cos \frac{\pi}{2} & \log _{e}\left(\frac{4}{\pi}\right) \\
\cot \left(\theta+\frac{\pi}{4}\right) & \log _{e}\left(\frac{\pi}{4}\right) & \tan \pi
\end{array}\right| .
$$

Let $$p(x)$$ be a quadratic polynomial whose roots are the maximum and minimum values of the function $$g(\theta)$$, and $$p(2)=2-\sqrt{2}$$. Then, which of the following is/are TRUE ?

A. $$p\left(\frac{3+\sqrt{2}}{4}\right)<0$$
B. $$p\left(\frac{1+3 \sqrt{2}}{4}\right)>0$$
C. $$p\left(\frac{5 \sqrt{2}-1}{4}\right)>0$$
D. $$p\left(\frac{5-\sqrt{2}}{4}\right)<0$$

**Answer:** A

<details><summary>Solution</summary>

Given,
$$
f(\theta)=\frac{1}{2}\left|\begin{array}{ccc}
1 & \sin \theta & 1 \\
-\sin \theta & 1 & \sin \theta \\
-1 & -\sin \theta & 1
\end{array}\right|+\left|\begin{array}{ccc}
\sin \pi & \cos \left(\theta+\frac{\pi}{4}\right) & \tan \left(\theta-\frac{\pi}{4}\right) \\
\sin \left(\theta-\frac{\pi}{4}\right) & -\cos \frac{\pi}{2} & \log _{e}\left(\frac{4}{\pi}\right) \\
\cot \left(\theta+\frac{\pi}{4}\right) & \log _{e}\left(\frac{\pi}{4}\right) & \tan \pi
\end{array}\right|
$$

Here $\cos \left(\theta+\frac{\pi}{4}\right)=-\sin \left(\theta-\frac{\pi}{4}\right)$

 and $\tan \left(\theta-\frac{\pi}{4}\right)=-\cot \left(\theta+\frac{\pi}{4}\right)$

 and $\log _e\left(\frac{4}{\pi}\right)=-\log _e\left(\frac{\pi}{4}\right)$

Also $\sin \pi=-\cos \frac{\pi}{2}=\tan \pi=0$

$$ \Rightarrow $$ $$
f(\theta)=\frac{1}{2}\left|\begin{array}{ccc}
2 & \sin \theta & 1 \\
0 & 1 & \sin \theta \\
0 & -\sin \theta & 1
\end{array}\right|+\left|\begin{array}{ccc}
0 & -\sin \left(\theta-\frac{\pi}{4}\right) & \tan \left(\theta-\frac{\pi}{4}\right) \\
\sin \left(\theta-\frac{\pi}{4}\right) & 0 & \log _{\mathrm{e}}\left(\frac{4}{\pi}\right) \\
-\tan \left(\theta-\frac{\pi}{4}\right) & -\log _{\mathrm{e}}\left(\frac{4}{\pi}\right) & 0
\end{array}\right|
$$

$$
\begin{aligned}
& f(\theta)=\left(1+\sin ^2 \theta\right)+0 \text { (skew symmetric) } \\\\
& g(\theta)=\sqrt{f(\theta)-1}+\sqrt{f\left(\frac{\pi}{2}-\theta\right)-1} \\\\
& =|\sin \theta|+|\cos \theta| \quad  \\\\
& g(\theta) \in[1, \sqrt{2}] \text { for } \theta \in\left[0, \frac{\pi}{2}\right]
\end{aligned}
$$

Again let $\mathrm{P}(\mathrm{x})=\mathrm{k}(\mathrm{x}-\sqrt{2})(\mathrm{x}-1)$

$$
\begin{aligned}
& 2-\sqrt{2}=\mathrm{k}(2-\sqrt{2})(2-1) \\\\
& \Rightarrow \mathrm{k}=1 \quad(\mathrm{P}(2)=2-\sqrt{2} \text { given }) \\\\
& \therefore \mathrm{P}(\mathrm{x})=(\mathrm{x}-\sqrt{2})(\mathrm{x}-1)
\end{aligned}
$$

For option (A) $P\left(\frac{3+\sqrt{2}}{4}\right)0$ Correct.

For option (D) $P\left(\frac{5-\sqrt{2}}{4}\right)>0$ Incorrect.

</details>

---

### Q196. (JEE MAIN 2021 · medium)

Which of the following is not correct for relation R on the set of real numbers ?

A. (x, y) $$\in$$ R $$ \Leftrightarrow $$ 0 < |x| $$-$$ |y| $$\le$$ 1 is neither transitive nor symmetric.
B. (x, y) $$\in$$ R $$ \Leftrightarrow $$ 0 < |x $$-$$ y| $$\le$$ 1 is symmetric and transitive.
C. (x, y) $$\in$$ R $$ \Leftrightarrow $$ |x| $$-$$ |y| $$\le$$ 1 is reflexive but not symmetric.
D. (x, y) $$\in$$ R $$ \Leftrightarrow $$ |x $$-$$ y| $$\le$$ 1 is reflexive nd symmetric.

**Answer:** B

<details><summary>Solution</summary>

Note that (a, b) and (b, c) satisfy 0 < |x $$-$$ y| $$\le$$ 1 but (a, c) does not satisfy it so 0 $$\le$$ |x $$-$$ y| $$\le$$ 1 is symmetric but not transitive. 

For example,

x = 0.2, y = 0.9, z = 1.5

0 ≤ |x – y| = 0.7 ≤ 1

0 ≤ |y – z| = 0.6 ≤ 1

But |x – z| = 1.3 > 1

So, (b) is correct.

</details>

---

### Q197. (JEE MAIN 2021 · medium)

Out of all the patients in a hospital 89% are found to be suffering from heart ailment and 98% are suffering from lungs infection. If K% of them are suffering from both ailments, then K can not belong to the set :

A. {80, 83, 86, 89}
B. {84, 86, 88, 90}
C. {79, 81, 83, 85}
D. {84, 87, 90, 93}

**Answer:** C

<details><summary>Solution</summary>

This solution begins by applying the principle of inclusion and exclusion, which in the context of this problem, is represented by the formula : 

n(A ∪ B) ≥ n(A) + n(B) - n(A ∩ B)

Here, n(A ∪ B) represents the total number of patients in the hospital, which is 100%. n(A) represents the proportion of patients with a heart ailment (89%), and n(B) represents the proportion of patients with a lung infection (98%). 

By rearranging this formula, the solution establishes an inequality for n(A ∩ B), the proportion of patients suffering from both ailments :

100% ≥ 89% + 98% - n(A ∩ B)

Therefore, 

n(A ∩ B) ≥ 87%

Next, the solution notes that n(A ∩ B) cannot be greater than the smaller of n(A) and n(B), since it cannot be larger than the smallest group. Thus, we have another inequality :

n(A ∩ B) ≤ 89%

Combining these two inequalities gives :

87% ≤ n(A ∩ B) ≤ 89%

Hence, the proportion of patients suffering from both ailments must be a value between 87% and 89% inclusive. So, the set of values {79,81,83,85} which are all less than 87% are values that n(A ∩ B) cannot belong to. Therefore, option C is the correct answer.

</details>

---

### Q198. (JEE MAIN 2021 · easy)

Let N be the set of natural numbers and a relation R on N be defined by $$R = \{ (x,y) \in N \times N:{x^3} - 3{x^2}y - x{y^2} + 3{y^3} = 0\} $$. Then the relation R is :

A. symmetric but neither reflexive nor transitive
B. reflexive but neither symmetric nor transitive
C. reflexive and symmetric, but not transitive
D. an equivalence relation

**Answer:** B

<details><summary>Solution</summary>

$${x^3} - 3{x^2}y - x{y^2} + 3{y^3} = 0$$

$$ \Rightarrow x({x^2} - {y^2}) - 3y({x^2} - {y^2}) = 0$$

$$ \Rightarrow (x - 3y)(x - y)(x + y) = 0$$

Now, x = y $$\forall$$(x, y) $$\in$$N $$\times$$ N so reflexive but not symmetric & transitive.

See, (3, 1) satisfies but (1, 3) does not. Also (3, 1) & (1, $$-$$1) satisfies but (3, $$-$$1) does not.

</details>

---

### Q199. (JEE MAIN 2021 · medium)

Define a relation R over a class of n $$\times$$ n real matrices A and B as 

"ARB iff there exists a non-singular matrix P such that PAP^{$$-$$1} = B". 

Then which of the following is true?

A. R is reflexive, transitive but not symmetric
B. R is symmetric, transitive but not reflexive.
C. R is reflexive, symmetric but not transitive
D. R is an equivalence relation

**Answer:** D

<details><summary>Solution</summary>

For reflexive relation,

 $\forall(A, A) \in R$ for matrix $P$.

$\Rightarrow A=P A P^{-1}$ is true for $P=1$

So, $R$ is reflexive relation.

For symmetric relation,

Let $(A, B) \in R$ for matrix $P$.

$$
\Rightarrow \quad A=P B P^{-1}
$$

After pre-multiply by $P^{-1}$ and post-multiply by $P$, we get

$$
P^{-1} A P=B
$$

So, $(B, A) \in R$ for matrix $P^{-1}$.

So, $R$ is a symmetric relation.

For transitive relation,

Let $A R B$ and $B R C$

So, $A=P B P^{-1}$ and $B=P C P^{-1}$

Now, $A=P\left(P C P^{-1}\right) P^{-1}$

$\Rightarrow A=(P)^2 C\left(P^{-1}\right)^2 \Rightarrow A=(P)^2 \cdot C \cdot\left(P^2\right)^{-1}$

$\therefore(A, C) \in R$ for matrix $P^2$.

$\therefore R$ is transitive relation.

Hence, $R$ is an equivalence relation.

</details>

---

### Q200. (JEE MAIN 2021 · easy)

In a school, there are three types of games to be played. Some of the students play two types of games, but none play all the three games. Which Venn diagrams can justify the above statement?

![](https://imagex.cdn.examgoal.net/1kmk3jff2/ba92ec6c-7a0a-45d0-bead-2e141e995b5e/1b501ee0-8ac8-11eb-a550-a93c57882a34/file-1kmk3jff3.jpg)

A. Q and R
B. None of these
C. P and R
D. P and Q

**Answer:** B

<details><summary>Solution</summary>

As none play all three games the intersection of all
three circles must be zero.

Hence none of P, Q, R justify the given statement

</details>

---

### Q201. (JEE MAIN 2021 · medium)

Let A = {2, 3, 4, 5, ....., 30} and '$$ \simeq $$' be an equivalence relation on A $$\times$$ A, defined by (a, b) $$ \simeq $$ (c, d), if and only if ad = bc. Then the number of ordered pairs which satisfy this equivalence relation with ordered pair (4, 3) is equal to :

A. 5
B. 6
C. 8
D. 7

**Answer:** D

<details><summary>Solution</summary>

ad = bc

(a, b) R (4, 3) $$ \Rightarrow $$ 3a = 4b

a = $${4 \over 3}$$b

b must be multiple of 3

b = {3, 6, 9 ..... 30}

(a, b) = {(4, 3), (8, 16), (12, 9), (16, 12), (20, 15), (24, 18), (28, 21)}

$$ \Rightarrow $$ 7 ordered pair

</details>

---

### Q202. (JEE MAIN 2021 · medium)

The number of elements in the set {x $$\in$$ R : (|x| $$-$$ 3) |x + 4| = 6} is equal to :

A. 4
B. 2
C. 3
D. 1

**Answer:** B

<details><summary>Solution</summary>

**Case 1 :**

x $$ \le $$ $$-$$4

($$-$$x $$-$$ 3)($$-$$x $$-$$ 4) = 6

$$ \Rightarrow $$ (x + 3)(x + 4) = 6

$$ \Rightarrow $$ x^{2} + 7x + 6 = 0

$$ \Rightarrow $$ x = $$-$$1 or $$-$$6

but x $$ \le $$ $$-$$4

x = $$-$$6

**Case 2 :**

x $$\in$$ ($$-$$4, 0)

($$-$$x $$-$$ 3)(x + 4) = 6

$$ \Rightarrow $$ $$-$$x^{2} $$-$$ 7x $$-$$ 12 $$-$$ 6 = 0

$$ \Rightarrow $$ x^{2} + 7x + 18 = 0

D < 0 No solution

**Case 3 :**

x $$ \ge $$ 0

(x $$-$$ 3)(x + 4) = 6

$$ \Rightarrow $$ x^{2} + x $$-$$ 12 $$-$$ 6 = 0

$$ \Rightarrow $$ x^{2} + x $$-$$ 18 = 0

x = $${{ - 1 \pm \sqrt {1 + 72} } \over 2}$$

$$ \therefore $$ x = $${{\sqrt {73}  - 1} \over 2}$$ only

</details>

---

### Q203. (JEE MAIN 2021 · easy)

Let R = {(P, Q) | P and Q are at the same distance from the origin} be a relation, then the equivalence class of (1, $$-$$1) is the set :

A. $$S = \{ (x,y)|{x^2} + {y^2} = \sqrt 2 \} $$
B. $$S = \{ (x,y)|{x^2} + {y^2} = 2\} $$
C. $$S = \{ (x,y)|{x^2} + {y^2} = 1\} $$
D. $$S = \{ (x,y)|{x^2} + {y^2} = 4\} $$

**Answer:** B

<details><summary>Solution</summary>

Given R = {(P, Q) | P and Q are at the same distance from the origin}.

Then equivalence class of (1, $$-$$1) will contain al such points which lies on circumference of the circle of centre at origin and passing through point (1, $$-$$1).

i.e., radius of circle = $$\sqrt {{1^2} + {1^2}}  = \sqrt 2 $$

$$ \therefore $$ Required equivalence class of (S)

$$ = \{ (x,y)|{x^2} + {y^2} = 2\} $$.

</details>

---

### Q204. (JEE MAIN 2021 · medium)

If A = {x $$\in$$ R : |x $$-$$ 2| > 1}, 
B = {x $$\in$$ R : $$\sqrt {{x^2} - 3} $$ > 1}, 
C = {x $$\in$$ R : |x $$-$$ 4| $$\ge$$ 2} and Z is the set of all integers, then the number of subsets of the 
set (A $$\cap$$ B $$\cap$$ C)^{c} $$\cap$$ Z is ________________.


**Answer:** 256

<details><summary>Solution</summary>

A = ($$-$$$$\infty$$, 1) $$\cup$$ (3, $$\infty$$)

B = ($$-$$$$\infty$$, $$-$$2) $$\cup$$ (2, $$\infty$$)

C = ($$-$$$$\infty$$, 2] $$\cup$$ [6, $$\infty$$)

So, A $$\cap$$ B $$\cap$$ C = ($$-$$$$\infty$$, $$-$$2) $$\cup$$ [6, $$\infty$$)

z $$\cap$$ (A $$\cap$$ B $$\cap$$ C)' = {$$-$$2, $$-$$1, 0, $$-$$1, 2, 3, 4, 5}

Hence, no. of its subsets = 2^{8} = 256.

</details>

---

### Q205. (JEE MAIN 2021 · medium)

Let A = {n $$\in$$ N | n^{2} $$\le$$ n + 10,000}, B = {3k + 1 | k$$\in$$ N} an dC = {2k | k$$\in$$N}, then the sum of all the elements of the set A $$\cap$$(B $$-$$ C) is equal to _____________.


**Answer:** 832

<details><summary>Solution</summary>

B $$-$$ C $$ \equiv $$ {7, 13, 19, ......, 97, .......}

Now, n^{2} $$-$$ n $$\le$$ 100 $$\times$$ 100

$$\Rightarrow$$ n(n $$-$$ 1) $$\le$$ 100 $$\times$$ 100

$$\Rightarrow$$ A = {1, 2, ......., 100}.

So, A$$\cap$$(B $$-$$ C) = {7, 13, 19, ......., 97}

Hence, sum = $${{16} \over 2}(7 + 97) = 832$$

</details>

---

### Q206. (JEE MAIN 2021 · medium)

Let  A = {n $$ \in $$ N: n is a 3-digit number}

       B = {9k + 2: k $$ \in $$ N}

and C = {9k + $$l$$: k $$ \in $$ N} for some $$l ( 0 < l < 9)$$

If the sum of all the elements of the set A $$ \cap $$ (B $$ \cup $$ C) is 274 $$ \times $$ 400, then $$l$$ is equal to ________.


**Answer:** 5

<details><summary>Solution</summary>

In this problem, we're dealing with 3-digit numbers in set $A$, and subsets $B$ and $C$ which represent numbers of specific forms.

1. First, we consider the numbers of the form $9k + 2$ (Set $B$) within the 3-digit range, which starts at 101 and ends at 992.

2. We calculate the sum of these numbers, denoted as $s_1$. To calculate $s_1$, you use the formula for the sum of an arithmetic series : 

 

   $$(n/2) \times (\text{{first term}} + \text{{last term}})$$ 

 

  Here, $n$ is the total count of such numbers. These are 3-digit numbers of the form $9k + 2$, and we can find the total count by subtracting the smallest such number (101) from the largest (992), dividing the result by 9 (because we're considering numbers with a difference of 9), and then adding 1.

  

 The sum $s_1$ is calculated as follows :

 

  $$(100/2) \times (101 + 992) = 54650$$

3. According to the problem, the sum of all elements of the set $A \cap (B \cup C)$ is $274 \times 400 = 109600$. 

 

  Since the set $A \cap (B \cup C)$ is the union of two disjoint sets (the set of all three-digit numbers of form $9k + 2$ and the set of all three-digit numbers of form $9k + l$), we can write this sum as :

   $$s_1 $$(for numbers of the form  9k + 2) + $$s_2$$  (for numbers of the form  9k + l) = 109600

4. Solving this equation for $s_2$ (the sum of numbers of the form $9k + l$), we get :

 

  $$s_2 = 109600 - s_1 = 109600 - 54650 = 54950$$

5. The sum $s_2$ can be expressed as $(n/2) \times (\text{{first term}} + \text{{last term}})$, where $n$ is the count of numbers of the form $9k + l$. The first term here is the smallest 3-digit number of this form, which is $99 + l$, and the last term is the largest such number, which is $990 + l$.

 

  We equate this to $s_2$ to solve for $l$ :

   $$54950 = (100/2)[(99 + l) + (990 + l)]$$

6. Simplifying this equation, we get :

 

  $$2l + 1089 = 1099$$

 

  Solving for $l$, we find :

 

  $$l = 5$$

So, the correct answer is 5.

</details>

---

### Q207. (JEE MAIN 2021 · medium)

Let S = {1, 2, 3, 4, 5, 6, 7}. Then the number of possible functions f : S $$\to$$ S 
such that f(m . n) = f(m) . f(n) for every m, n $$\in$$ S and m . n $$\in$$ S is equal to _____________.


**Answer:** 490

<details><summary>Solution</summary>

F(mn) = f(m) . f(n)

Put m = 1 f(n) = f(1) . f(n) $$\Rightarrow$$ f(1) = 1

Put m = n = 2

$$f(4) = f(2).f(2)\left\{ \matrix{
  f(2) = 1 \Rightarrow f(4) = 1 \hfill \cr 
  or \hfill \cr 
  f(2) = 2 \Rightarrow f(4) = 4 \hfill \cr}  \right.$$

Put m = 2, n = 3

$$f(6) = f(2).f(3)\left\{ \matrix{
  when\,f(2) = 1 \hfill \cr 
  f(3) = 1\,to\,7 \hfill \cr 
   \hfill \cr 
  f(2) = 2 \hfill \cr 
  f(3) = 1\,or\,2\,or\,3 \hfill \cr}  \right.$$

f(5), f(7) can take any value 

Total = (1 $$\times$$ 1 $$\times$$ 7 $$\times$$ 1 $$\times$$ 7 $$\times$$ 1 $$\times$$ 7) + (1 $$\times$$ 1 $$\times$$ 3 $$\times$$ 1 $$\times$$ 7 $$\times$$ 1 $$\times$$ 7)

= 490

</details>

---

### Q208. (JEE MAIN 2021 · medium)

Let A = {0, 1, 2, 3, 4, 5, 6, 7}. Then the number of bijective functions f : A $$\to$$ A such that f(1) + f(2) = 3 $$-$$ f(3) is equal to


**Answer:** 720

<details><summary>Solution</summary>

f(1) + f(2) = 3 $$-$$ f(3)

$$\Rightarrow$$ f(1) + f(2) = 3 + f(3) = 3

The only possibility is : 0 + 1 + 2 = 3

$$\Rightarrow$$ Elements 1, 2, 3 in the domain can be mapped with 0, 1, 2 only.

So number of bijective functions.

$$\left| \!{\underline {\,
  3 \,}} \right. $$ $$\times$$ $$\left| \!{\underline {\,
  5 \,}} \right. $$ = 720

</details>

---

### Q209. (JEE MAIN 2021 · medium)

If f(x) and g(x) are two polynomials such that the polynomial P(x) = f(x^{3}) + x g(x^{3}) is divisible by x^{2} + x + 1, then P(1) is equal to ___________.


**Answer:** 0

<details><summary>Solution</summary>

Given, p(x) = f(x^{3}) + xg(x^{3})

We know, x^{2} + x + 1 = (x $$-$$ $$\omega$$) (x $$-$$ $$\omega$$^{2})

Given, p(x) is divisible by x^{2} + x + 1. So, roots of p(x) is $$\omega$$ and $$\omega$$^{2}.

As root satisfy the equation,

So, put x = $$\omega$$

p($$\omega$$) = f($$\omega$$^{3}) + $$\omega$$g($$\omega$$^{3}) = 0

= f(1) + $$\omega$$g(1) = 0 [$$\omega$$^{3} = 1]

= f(1) + $$\left( { - {1 \over 2} + {{i\sqrt 3 } \over 2}} \right)$$ g(1) = 0

$$ \Rightarrow $$ f(1) $$-$$ $${{g(1)} \over 2} + i\left( {{{\sqrt 3 g(1)} \over 2}} \right)$$ = 0 + i0

Comparing both sides, we get

f(1) $$-$$ $${{g(1)} \over 2}$$ = 0

and $${{{\sqrt 3 } \over 2}g(1) = 0}$$ $$ \Rightarrow $$ g(1) = 0

So, f(1) = 0

Now, p(1) = f(1) + 1 . g(1) = 0 + 0 = 0

</details>

---

### Q210. (JEE MAIN 2021 · medium)

If a + $$\alpha$$ = 1, b + $$\beta$$ = 2 and $$af(x) + \alpha f\left( {{1 \over x}} \right) = bx + {\beta  \over x},x \ne 0$$, then the value of the expression $${{f(x) + f\left( {{1 \over x}} \right)} \over {x + {1 \over x}}}$$ is __________.


**Answer:** 2

<details><summary>Solution</summary>

$$af(x) + \alpha f\left( {{1 \over x}} \right) = bx + {\beta  \over x}$$ ........(i)

Replace $$x $$ with $$ {1 \over x}$$

$$af\left( {{1 \over x}} \right) + af(x) = {b \over x} + \beta x$$ ..... (ii)

(i) + (ii)

$$(a + \alpha )\left[ {f(x) + f\left( {{1 \over x}} \right)} \right] = \left( {x + {1 \over x}} \right)(b + \beta )$$

$${{f(x) + f\left( {{1 \over x}} \right)} \over {x + {1 \over x}}} = {{\beta  + b} \over {a + \alpha }} = {2 \over 1} = 2$$

</details>

---

### Q211. (JEE MAIN 2021 · medium)

The range of the function, 

$$f(x) = {\log _{\sqrt 5 }}\left( {3 + \cos \left( {{{3\pi } \over 4} + x} \right) + \cos \left( {{\pi  \over 4} + x} \right) + \cos \left( {{\pi  \over 4} - x} \right) - \cos \left( {{{3\pi } \over 4} - x} \right)} \right)$$ is :

A. $$\left( {0,\sqrt 5 } \right)$$
B. [$$-$$2, 2]
C. $$\left[ {{1 \over {\sqrt 5 }},\sqrt 5 } \right]$$
D. [0, 2]

**Answer:** D

<details><summary>Solution</summary>

$$f(x) = {\log _{\sqrt 5 }}\left( {3 + \cos \left( {{{3\pi } \over 4} + x} \right) + \cos \left( {{\pi  \over 4} + x} \right) + \cos \left( {{\pi  \over 4} - x} \right) - \cos \left( {{{3\pi } \over 4} - x} \right)} \right)$$

$$f(x) = {\log _{\sqrt 5 }}\left[ {3 + 2\cos \left( {{\pi  \over 4}} \right)\cos (x) - 2\sin \left( {{{3\pi } \over 4}} \right)\sin (x)} \right]$$

$$f(x) = {\log _{\sqrt 5 }}\left[ {3 + \sqrt 2 (\cos x - \sin x)} \right]$$

Since $$ - \sqrt 2  \le \cos x - \sin x \le \sqrt 2 $$

$$ \Rightarrow {\log _{\sqrt 5 }}\left[ {3 + \sqrt 2 \left( { - \sqrt 2 } \right) \le f(x) \le {{\log }_{\sqrt 5 }}\left[ {3 + \sqrt 2 \left( {\sqrt 2 } \right)} \right]} \right]$$

$$ \Rightarrow {\log _{\sqrt 5 }}(1) \le f(x) \le {\log _{\sqrt 5 }}(5)$$

So, Range of f(x) is [0, 2]

Option (d)

</details>

---

### Q212. (JEE MAIN 2021 · medium)

Let f : N $$\to$$ N be a function such that f(m + n) = f(m) + f(n) for every m, n$$\in$$N. If f(6) = 18, then f(2) . f(3) is equal to :

A. 6
B. 54
C. 18
D. 36

**Answer:** B

<details><summary>Solution</summary>

f(m + n) = f(m) + f(n)

Put m  = 1, n = 1

f(2) = 2f(1)

Put m = 2, n = 1

f(3) = f(2) + f(1) = 3f(1)

Put m = 3, n = 3

f(6) = 2f(3) $$\Rightarrow$$ f(3) = 9

$$\Rightarrow$$ f(1) = 3, f(2) = 6

f(2) . f(3) = 6 $$\times$$ 9 = 54

</details>

---

### Q213. (JEE MAIN 2021 · medium)

Let f : R $$\to$$ R be defined as $$f(x + y) + f(x - y) = 2f(x)f(y),f\left( {{1 \over 2}} \right) =  - 1$$. Then, the value of $$\sum\limits_{k = 1}^{20} {{1 \over {\sin (k)\sin (k + f(k))}}} $$ is equal to :

A. cosec^{2}(21) cos(20) cos(2)
B. sec^{2}(1) sec(21) cos(20)
C. cosec^{2}(1) cosec(21) sin(20)
D. sec^{2}(21) sin(20) sin(2)

**Answer:** C

<details><summary>Solution</summary>

f(x) = cos$$\lambda$$x

$$\because$$ $$f\left( {{1 \over 2}} \right)$$ = $$-$$1

So, $$-$$1 = cos$${\lambda  \over 2}$$

$$\Rightarrow$$ $$\lambda$$ = 2$$\pi$$

Thus f(x) = cos2$$\pi$$x

Now k is natural number

Thus f(k) = 1

$$\sum\limits_{k = 1}^{20} {{1 \over {\sin k\sin (k + 1)}} = {1 \over {\sin 1}}\sum\limits_{k = 1}^{20} {\left[ {{{\sin \left( {(k + 1) - k} \right)} \over {\sin k.\sin (k + 1)}}} \right]} } $$

$$ = {1 \over {\sin 1}}\sum\limits_{k = 1}^{20} {(\cot k - \cot (k + 1)} $$)

$$ = {{\cot 1 - \cot 21} \over {\sin 1}} = \cos e{c^2}1\cos ec(21).\sin 20$$

</details>

---

### Q214. (JEE MAIN 2021 · medium)

Consider function f : A $$\to$$ B and g : B $$\to$$ C (A, B, C $$ \subseteq $$ R) such that (gof)^{$$-$$1} exists, then :

A. f and g both are one-one
B. f and g both are onto
C. f is one-one and g is onto
D. f is onto and g is one-one

**Answer:** C

<details><summary>Solution</summary>

$$\therefore$$ (gof)^{$$-$$1} exist $$\Rightarrow$$ gof is bijective

$$\Rightarrow$$ 'f' must be one-one and 'g' must be ONTO.

</details>

---

### Q215. (JEE MAIN 2021 · medium)

Let g : N $$\to$$ N be defined as

g(3n + 1) = 3n + 2,

g(3n + 2) = 3n + 3,

g(3n + 3) = 3n + 1, for all n $$\ge$$ 0. 

Then which of the following statements is true?

A. There exists an onto function f : N $$\to$$ N such that fog = f
B. There exists a one-one function f : N $$\to$$ N such that fog = f
C. gogog = g
D. There exists a function : f : N $$\to$$ N such that gof = f

**Answer:** A

<details><summary>Solution</summary>

g : N $$\to$$ N 

g(3n + 1) = 3n + 2,

g(3n + 2) = 3n + 3,

g(3n + 3) = 3n + 1

$$g(x) = \left[ {\matrix{
   {x + 1} & {x = 3k + 1}  \cr 
   {x + 1} & {x = 3k + 2}  \cr 
   {x - 2} & {x = 3k + 3}  \cr 

 } } \right.$$

$$g\left( {g(x)} \right) = \left[ {\matrix{
   {x + 2} & {x = 3k + 1}  \cr 
   {x - 1} & {x = 3k + 2}  \cr 
   {x - 1} & {x = 3k + 3}  \cr 

 } } \right.$$

$$g\left( {g\left( {g\left( x \right)} \right)} \right) = \left[ {\matrix{
   x & {x = 3k + 1}  \cr 
   x & {x = 3k + 2}  \cr 
   x & {x = 3k + 3}  \cr 

 } } \right.$$

If f : N $$\to$$ N, if is a one-one function such that f(g(x)) = f(x) $$\Rightarrow$$ g(x) = x, which is not the case

If f : N $$\to$$ N f is an onto function

such that f(g(x)) = f(x),

one possibility is 

$$f(x) = \left[ {\matrix{
   x & {x = 3n + 1}  \cr 
   x & {x = 3n + 2}  \cr 
   x & {x = 3n + 3}  \cr 

 } } \right.$$ n$$\in$$N_{0}

Here f(x) is onto, also f(g(x)) = f(x) $$\forall$$ x$$\in$$N

</details>

---

### Q216. (JEE MAIN 2021 · medium)

Let $$f:R - \left\{ {{\alpha  \over 6}} \right\} \to R$$ be defined by $$f(x) = {{5x + 3} \over {6x - \alpha }}$$. Then the value of $$\alpha$$ for which (fof)(x) = x, for all $$x \in R - \left\{ {{\alpha  \over 6}} \right\}$$, is :

A. No such $$\alpha$$ exists
B. 5
C. 8
D. 6

**Answer:** B

<details><summary>Solution</summary>

$$f(x) = {{5x + 3} \over {6x - \alpha }} = y$$ ..... (i)

$$5x + 3 = 6xy - \alpha y$$

$$x(6y - 5) = \alpha y + 3$$

$$x = {{\alpha y + 3} \over {6y - 5}}$$

$${f^{ - 1}}(x) = {{\alpha x + 3} \over {6x - 5}}$$ ...... (ii)

fo $$f(x) = x$$

$$f(x) = {f^{ - 1}}(x)$$

From eq^{n} (i) & (ii)

Clearly $$(\alpha  = 5)$$

</details>

---

### Q217. (JEE MAIN 2021 · medium)

Let [ x ] denote the greatest integer $$\le$$ x, where x $$\in$$ R. If the domain of the real valued function $$f(x) = \sqrt {{{\left| {[x]} \right| - 2} \over {\left| {[x]} \right| - 3}}} $$ is ($$-$$ $$\infty$$, a) $$]\cup$$ [b, c) $$\cup$$ [4, $$\infty$$), a < b < c, then the value of a + b + c is :

A. 8
B. 1
C. $$-$$2
D. $$-$$3

**Answer:** C

<details><summary>Solution</summary>

For domain,

$${{{\left| {[x]} \right| - 2} \over {\left| {[x]} \right| - 3}}}$$ $$\ge$$ 0

Case I :

When $${\left| {[x]} \right| - 2}$$ $$\ge$$ 0

and $${\left| {[x]} \right| - 3}$$ > 0

$$\therefore$$ x $$\in$$ ($$-$$ $$\infty$$, $$-$$3) $$\cup$$ [4, $$\infty$$) ...... (1)

Case II :

When $${\left| {[x]} \right| - 2}$$ $$\le$$ 0

and $${\left| {[x]} \right| - 3}$$ < 0

$$\therefore$$ x $$\in$$ [$$-$$2, 3) ..... (2)

So, from (1) and (2) we get

Domain of function

= ($$-$$ $$\infty$$, $$-$$3) $$\cup$$ [$$-$$2, 3) $$\cup$$ [4, $$\infty$$)

$$\therefore$$ (a + b + c) = $$-$$3 + ($$-$$2) + 3 = $$-$$2 (a < b < c)

$$\Rightarrow$$ Option (3) is correct.

</details>

---

### Q218. (JEE MAIN 2021 · medium)

Let f : R $$-$$ {3} $$ \to $$ R $$-$$ {1} be defined by f(x) = $${{x - 2} \over {x - 3}}$$.

Let g : R $$ \to $$ R be given as g(x) = 2x $$-$$ 3. Then, the sum of all the values of x for which f^{$$-$$1}(x) + g^{$$-$$1}(x) = $${{13} \over 2}$$ is equal to :

A. 3
B. 5
C. 2
D. 7

**Answer:** B

<details><summary>Solution</summary>

Finding inverse of f(x)

$$y = {{x - 2} \over {x - 3}} \Rightarrow xy - 3y = x - 2 \Rightarrow x(y - 1) = 3y - 2$$

$$ \therefore $$ $${f^{ - 1}}(x) = {{3x - 2} \over {x - 1}}$$

Similarly for $${g^{ - 1}}(x)$$

$$y = 2x - 3 \Rightarrow x = {{y + 3} \over 2} \Rightarrow {g^{ - 1}}(x) = {{x + 3} \over 2}$$

$$ \therefore $$ $${{3x - 2} \over {x - 1}} + {{x + 3} \over 2} = {{13} \over 2}$$

$$ \Rightarrow 6x - 4 + {x^2} + 2x - 3 = 13x - 13$$

$$ \Rightarrow {x^2} - 5x + 6 = 0$$

$$ \Rightarrow (x - 2)(x - 3) = 0$$

$$ \Rightarrow $$ x = 2 or 3

</details>

---

### Q219. (JEE MAIN 2021 · medium)

The real valued function 
$$f(x) = {{\cos e{c^{ - 1}}x} \over {\sqrt {x - [x]} }}$$, where [x] denotes the greatest integer less than or equal to x, is defined for all x belonging to :

A. all real except integers
B. all non-integers except the interval [ $$-$$1, 1 ]
C. all integers except 0, $$-$$1, 1
D. all real except the interval [ $$-$$1, 1 ]

**Answer:** B

<details><summary>Solution</summary>

Domain of $$\cos e{c^{ - 1}}x$$ :

$$x \in ( - \infty , - 1] \cup [1,\infty )$$

and, $$x - [x] > 0$$

$$ \Rightarrow \{ x\}  > 0$$

$$ \Rightarrow x \ne I$$

$$ \therefore $$ Required domain = $$( - \infty , - 1] \cup [1,\infty ) - I$$

</details>

---

### Q220. (JEE MAIN 2021 · medium)

If the functions are defined as $$f(x) = \sqrt x $$ and $$g(x) = \sqrt {1 - x} $$, then what is the common domain of the following functions :

f + g, f $$-$$ g, f/g, g/f, g $$-$$ f where $$(f \pm g)(x) = f(x) \pm g(x),(f/g)x = {{f(x)} \over {g(x)}}$$

A. $$0 \le x \le 1$$
B. $$0 \le x < 1$$
C. $$0 < x < 1$$
D. $$0 < x \le 1$$

**Answer:** C

<details><summary>Solution</summary>

$$f + g = \sqrt x  + \sqrt {1 - x} $$

$$ \Rightarrow x \ge 0$$ & $$1 - x \ge 0 \Rightarrow x \in [0,1]$$

$$f - g = \sqrt x  - \sqrt {1 - x} $$

$$ \Rightarrow x \ge 0$$ & $$1 - x \ge 0 \Rightarrow x \in [0,1]$$

$$f/g = {{\sqrt x } \over {\sqrt {1 - x} }}$$

$$ \Rightarrow x \ge 0$$ & $$1 - x > 0 \Rightarrow x \in [0,1)$$

$$g/f = {{\sqrt {1 - x} } \over {\sqrt x }}$$

$$ \Rightarrow 1 - x \ge 0$$ & $$x > 0 \Rightarrow x \in (0,1]$$

$$g - f = \sqrt {1 - x}  - \sqrt x $$

$$ \Rightarrow 1 - x \ge 0$$ & $$x \ge 0 \Rightarrow x \in [0,1]$$

$$ \Rightarrow $$ $$x \in (0,1)$$

</details>

---

### Q221. (JEE MAIN 2021 · medium)

The inverse of $$y = {5^{\log x}}$$ is :

A. $$x = {5^{\log y}}$$
B. $$x = {y^{{1 \over {\log 5}}}}$$
C. $$x = {5^{{1 \over {\log y}}}}$$
D. $$x = {y^{\log 5}}$$

**Answer:** B

<details><summary>Solution</summary>

$$y = {5^{\log x}}$$

$$ \Rightarrow \log y = \log x.log5$$

$$ \Rightarrow \log x = {{\log y} \over {\log 5}} = {\log _5}y$$

$$ \Rightarrow x = {e^{{{\log }_5}y}}$$

$$ \Rightarrow x = {y^{{{\log }_5}e}}$$

$$ \Rightarrow x = {y^{{1 \over {\log 5}}}}$$

</details>

---

### Q222. (JEE MAIN 2021 · medium)

The range of a$$\in$$R for which the 

function f(x) = (4a $$-$$ 3)(x + log_{e} 5) + 2(a $$-$$ 7) cot$$\left( {{x \over 2}} \right)$$ sin^{2}$$\left( {{x \over 2}} \right)$$, x $$\ne$$ 2n$$\pi$$, n$$\in$$N has critical points, is :

A. [1, $$\infty $$)
B. ($$-$$3, 1)
C. $$\left[ { - {4 \over 3},2} \right]$$
D. ($$-$$$$\infty $$, $$-$$1]

**Answer:** C

<details><summary>Solution</summary>

$$f(x) = (4a - 3)(x + \ln 5) + 2(a - 7)\left( {{{\cos {x \over 2}} \over {\sin {x \over 2}}}.{{\sin }^2}{x \over 2}} \right)$$

$$f(x) = (4a - 3)(x + \ln 5) + (a - 7)\sin x$$

$$f'(x) = (4a - 3) + (a - 7)\cos x = 0$$

$$\cos x = {{ - (4a - 3)} \over {a - 7}}$$

$$ - 1 \le  - {{4a - 3} \over {a - 7}} \le 1$$

$$ - 1 \le {{4a - 3} \over {a - 7}} \le 1$$

$${{4a - 3} \over {a - 7}} - 1 \le 0$$ and $${{4a - 3} \over {a - 7}} + 1 \ge 0$$

$$ \Rightarrow {{ - 4} \over 3} \le a \le 2$$

</details>

---

### Q223. (JEE MAIN 2021 · medium)

Let $$A = \{ 1,2,3,....,10\} $$ and $$f:A \to A$$ be defined as

$$f(k) = \left\{ {\matrix{
   {k + 1} & {if\,k\,is\,odd}  \cr 
   k & {if\,k\,is\,even}  \cr 

 } } \right.$$

Then the number of possible functions $$g:A \to A$$ such that $$gof = f$$ is :

A. 5^{5}
B. 10^{5}
C. 5!
D. ^{10}C_{5}

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1km3rz8wu/b3862445-fbfd-46c4-9089-0fedfe9d6f88/5b4ad8d0-81ce-11eb-9586-9d1634079c98/file-1km3rz8wv-680w.jpeg) 

f(1) = 2

f(2) = 2

f(3) = 4

f(4) = 4

f(5) = 6

f(6) = 6

f(7) = 8

f(8) = 8

f(9) = 10

f(10) = 10

$$ \therefore $$ f(1) = f(2) = 2

f(3) = f(4) = 4

f(5) = f(6) = 6

f(7) = f(8) = 8

f(9) = f(10) = 10

Given, g(f(x)) = f(x)

when x = 1, g(f(1)) = f(1) $$ \Rightarrow $$ g(2) = 2

when, x = 2, g(f(2)) = f(2) $$ \Rightarrow $$ g(2) = 2

$$ \therefore $$ x = 1, 2, g(2) = 2

Similarly, at x = 3, 4, g(4) = 4

at x = 5, 6, g(6) = 6

at x = 7, 8, g(8) = 8

at x = 9, 10, g(10) = 10

 ![](https://imagex.cdn.examgoal.net/1km3s0nj2/aa3ce4ee-c6bd-4c88-b025-f1e88351df17/8264c3e0-81ce-11eb-9586-9d1634079c98/file-1km3s0nj3-680w.jpeg) 

Here, you can see for even terms mapping is fixed. But far odd terms 1, 3, 5, 7, 9 we can map to any one of the 10 elements.

$$ \therefore $$ For 1, number of functions = 10

For 3, number of functions = 10

$$\eqalign{
  & .  \cr 
  & .  \cr 
  & .  \cr 
  
  &  \cr} $$
for 9, number of functions = 10

$$ \therefore $$ Total number of functions = 10 $$\times$$ 10 $$\times$$ 10 $$\times$$ 10 $$\times$$ 10 = 10^{5}

</details>

---

### Q224. (JEE MAIN 2021 · medium)

A function f(x) is given by $$f(x) = {{{5^x}} \over {{5^x} + 5}}$$, then the sum of the series $$f\left( {{1 \over {20}}} \right) + f\left( {{2 \over {20}}} \right) + f\left( {{3 \over {20}}} \right) + ....... + f\left( {{{39} \over {20}}} \right)$$ is equal to :

A. $${{{39} \over 2}}$$
B. $${{{19} \over 2}}$$
C. $${{{49} \over 2}}$$
D. $${{{29} \over 2}}$$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = {{{5^x}} \over {{5^x} + 5}}$$ ..... (i)

$$f(2 - x) = {{{5^{2 - x}}} \over {{5^{2 - x}} + 5}}$$

$$f(2 - x) = {5 \over {{5^x} + 5}}$$ .... (ii)

Adding equation (i) and (ii) 

$$f(x) + f(2 - x) = 1$$

$$f\left( {{1 \over {20}}} \right) + f\left( {{{39} \over {20}}} \right) = 1$$

$$f\left( {{2 \over {20}}} \right) + f\left( {{{38} \over {20}}} \right) = 1$$

$$\eqalign{
  & :  \cr 
  & : \cr} $$

$$f\left( {{{19} \over {20}}} \right) + f\left( {{{21} \over {20}}} \right) = 1$$

and $$f\left( {{{20} \over {20}}} \right) = f(1) = {1 \over 2}$$

$$ \therefore $$ Sum = $$19 + {1 \over 2} = {{39} \over 2}$$

</details>

---

### Q225. (JEE MAIN 2021 · medium)

Let x denote the total number of one-one functions from a set A with 3 elements to a set B with 5 elements and y denote the total number of one-one functions form the set A to the set A $$\times$$ B. Then :

A. 2y = 273x
B. y = 91x
C. 2y = 91x
D. y = 273x

**Answer:** C

<details><summary>Solution</summary>

Number of elements in A = 3

Number of elements in B = 5

Number of elements in A $$\times$$ B = 15

![](https://imagex.cdn.examgoal.net/1kr002q13/6ac8f5dd-779d-48d0-b474-0d133af0fbd9/f7461570-e2b7-11eb-bdd2-7fe09049309d/file-1kr002q14.png)

Number of one-one function

x = 5 $$\times$$ 4 $$\times$$ 3

x = 60

![](https://imagex.cdn.examgoal.net/1kr003ghu/61a54cb8-5862-4c40-a4d2-e1a4d7f876f4/0bb78b10-e2b8-11eb-9d24-7bc7e73961bf/file-1kr003ghv.png)

Number of one-one function

y = 15 $$\times$$ 14 $$\times$$ 13

y = 15 $$\times$$ 4 $$\times$$ $${{14} \over 4}$$ $$\times$$ 13

y = 60 $$\times$$ $${7 \over 2}$$ $$\times$$ 13

2y = (13)(7x)

2y = 91x

</details>

---

### Q226. (JEE MAIN 2021 · medium)

Let f, g : N $$ \to $$ N such that f(n + 1) = f(n) + f(1) $$\forall $$ n$$\in$$N and g be any arbitrary function. Which of the following statements is NOT true?

A. If g is onto, then fog is one-one
B. f is one-one
C. If f is onto, then f(n) = n $$\forall $$n$$\in$$N
D. If fog is one-one, then g is one-one

**Answer:** A

<details><summary>Solution</summary>

$$f(n + 1) = f(n) + 1$$

$$f(2) = 2f(1)$$

$$f(3) = 3f(1)$$

$$f(4) = 4f(1)$$

.....

$$f(n) = nf(1)$$

$$f(x)$$ is one-one

</details>

---

### Q227. (JEE MAIN 2021 · medium)

Let f : R → R be defined as f (x) = 2x – 1 and g : R - {1} → R be defined as g(x) =
$${{x - {1 \over 2}} \over {x - 1}}$$.
Then the composition function f(g(x)) is :

A. one-one but not onto
B. onto but not one-one
C. both one-one and onto
D. neither one-one nor onto

**Answer:** A

<details><summary>Solution</summary>

Given, f(x) = 2x $$-$$ 1; f : R $$\to$$ R

$$g(x) = {{x - 1/2} \over {x - 1}};g:R - \{ 1) \to R$$

$$f[g(x)] = 2g(x) - 1$$

$$ = 2 \times \left( {{{x - {1 \over 2}} \over {x - 1}}} \right) - 1 = 2 \times \left( {{{2x - 1} \over {2(x - 1)}}} \right) - 1$$

$$ = {{2x - 1} \over {x - 1}} - 1 = {{2x - 1 - x + 1} \over {x - 1}} = {x \over {x - 1}}$$

$$\therefore$$ $$f[g(x)] = 1 + {1 \over {x - 1}}$$

Now, draw the graph of $$1 + {1 \over {x - 1'}}$$

![](https://app-content.cdn.examgoal.net/image/1kxodylbv/0599df3d-1cd0-46d8-af57-05e82c944997/6012ada0-66ea-11ec-ad63-8320eb85293b/file-1kxodylbw.png)
$$\because$$ Any horizontal line does not cut the graph at more than one points, so it is one-one and here, co-domain and range are not equal, so it is into.

Hence, the required function is one-one into.

</details>

---

### Q228. (JEE MAIN 2020 · easy)

A survey shows that 73% of the persons working in an office like coffee, whereas 65% like tea. If x denotes the percentage of them, who like both coffee and tea, then x cannot be :

A. 63
B. 36
C. 54
D. 38

**Answer:** B

<details><summary>Solution</summary>

C $$ \to $$ person like coffee

T $$ \to $$ person like Tea

n(C) = 73

n(T) = 65

n(C $$ \cup $$ T) $$ \le $$ 100

n(C) + n(T) – n (C $$ \cap $$ T) $$ \le $$ 100

73 + 65 – x $$ \le $$ 100

x $$ \ge $$ 38

73 – x $$ \ge $$ 0 $$ \Rightarrow $$ x $$ \le $$ 73

65 – x $$ \ge $$ 0 $$ \Rightarrow $$ x $$ \le $$ 65

$$ \therefore $$ 38 $$ \le $$ x $$ \le $$ 65

</details>

---

### Q229. (JEE MAIN 2020 · medium)

Let $$\mathop  \cup \limits_{i = 1}^{50} {X_i} = \mathop  \cup \limits_{i = 1}^n {Y_i} = T$$  where each X_{i} contains 10 elements and each Y_{i} contains 5 elements. If each element of the set T is an element of exactly 20 of sets X_{i}’s and exactly 6 of sets Y_{i}’s, then n is equal to :

A. 30
B. 50
C. 15
D. 45

**Answer:** A

<details><summary>Solution</summary>

$$\mathop  \cup \limits_{i = 1}^{50} {X_i} = $$ X_{1}, X_{2},....., X_{50} = 50 sets. Given each sets having 10 elements.

So total elements = 50 $$ \times $$ 10

$$\mathop  \cup \limits_{i = 1}^n {Y_i} =$$ $$ Y_{1}, Y_{2},....., Y_{n} = n sets. Given each sets having 5 elements.

So total elements = 5 $$ \times $$ n

Now each element of set T contains exactly 20 of sets X_{i}.

So number of effective elements in set T = $${{50 \times 10} \over {20}}$$

Also each element of set T contains exactly 6 of sets Y_{i}.

So number of effective elements in set T = $${{50 \times 10} \over {20}}$$

$$ \therefore $$ $${{50 \times 10} \over {20}}$$ = $${{5 \times n} \over {20}}$$

$$ \Rightarrow $$ n = 30

</details>

---

### Q230. (JEE MAIN 2020 · medium)

A survey shows that 63% of the people in a city read newspaper A whereas 76% read
newspaper B. If x% of the people read both the newspapers, then a possible value of x can be:

A. 37
B. 65
C. 29
D. 55

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kk8xv7vi/127b95eb-ed54-46c6-9bcf-1548497416a1/de84fbe0-5d0c-11eb-af5a-adef84365b3f/file-1kk8xv7vj-680w.jpeg)

A $$ \cup $$ B = 63 - x + x + 76 - x = 139 - x

As 139 - x $$ \le $$ 100

$$ \Rightarrow $$ x $$ \ge $$ 39

From venn diagram, you can see x should be less than 76 and 63 otherwise only A newspaper or only B newspaper reader will be negative number.

Intersection of x $$ \le $$ 63 and x $$ \le $$76 is = x $$ \le $$ 63.

$$ \therefore $$ 39 $$ \le $$ x $$ \le $$ 63

From options possible value of x = 55.

</details>

---

### Q231. (JEE MAIN 2020 · hard)

Let R_{1}
 and R_{2}
 be two relation defined as
follows :

R_{1}
 = {(a, b) $$ \in $$ R^{2}
 : a^{2}
 + b^{2} $$ \in $$ Q} and

R_{2}
 = {(a, b) $$ \in $$ R^{2}
 : a^{2}
 + b^{2} $$ \notin $$ Q}, 

where Q is the
set of all rational numbers. Then :

A. Neither R_{1}
 nor R_{2}
 is transitive.
B. R_{2}
 is transitive but R_{1}
 is not transitive.
C. R_{1}
 and R_{2}
 are both transitive.
D. R_{1}
 is transitive but R_{2}
 is not transitive.

**Answer:** A

<details><summary>Solution</summary>

For R_{1} :

Let a = 1 + $$\sqrt 2 $$, b = 1 $$-$$ $$\sqrt 2 $$, c = $${8^{{1 \over 4}}}$$

aR_{1}b : a^{2} + b^{2} = 6 $$ \in $$ Q

bR_{1}c : b^{2} + c^{2} = 3 $$-$$ 2$$\sqrt 2 $$ + 2$$\sqrt 2 $$ = 3 $$ \in $$ Q

aR_{1}c : a^{2} + c^{2} = 3 + 2$$\sqrt 2 $$ + 2$$\sqrt 2 $$ $$ \notin $$ Q

$$ \therefore $$ R_{1} is not transitive.

For R_{2} : 

Let a = 1 + $$\sqrt 2 $$, b = $$\sqrt 2 $$, c = 1 $$-$$ $$\sqrt 2 $$

aR_{2}b : a^{2} + b^{2} = 5 + 2$$\sqrt 2 $$ $$ \notin $$ Q

bR_{2}c : b^{2} + c^{2} = 5 $$-$$ 2$$\sqrt 2 $$ $$ \notin $$ Q

aR_{2}c : a^{2} + c^{2} = 3 + 2$$\sqrt 2 $$ + 3 $$-$$ 2$$\sqrt 2 $$ = 6 $$ \in $$ Q

$$ \therefore $$ R_{2} is not transitive.

</details>

---

### Q232. (JEE MAIN 2020 · medium)

Consider the two sets :

A = {m $$ \in $$ R : both the roots of
 x^{2}
 – (m + 1)x + m + 4 = 0 are real} 

and B = [–3, 5).

Which of the following is not true?

A. A $$ \cap $$ B = {–3}
B. B – A = (–3, 5)
C. A $$ \cup $$ B = R
D. A - B = ($$ - $$$$ \propto $$, $$ - $$3) $$ \cup $$ (5, $$ \propto $$)

**Answer:** D

<details><summary>Solution</summary>

As roots are real so, $$D \ge 0$$

$${(m + 1)^2} - 4(m + 4) \ge 0$$

$$ \Rightarrow {m^2} - 2m - 15 \ge 0$$

$$ \Rightarrow $$ $$(m - 5)(m + 3) \ge 0$$

$$m\, \in \,$$($$ - $$$$ \propto $$, $$ - $$3] $$ \cup $$ [5, $$ \propto $$)

$$A= ( - $$$$ \propto $$, $$ - $$3] $$ \cup $$ [5, $$ \propto $$)

Given B = [$$ - $$3, 5)
Now, let's examine the options.

**Option A :** A ∩ B = {–3}
The intersection of sets A and B would be the set of elements common to both sets. In this case, the only common element is -3. So, option A is true.

**Option B :** B – A = (–3, 5)
The subtraction (or difference) of sets A from B is the set of elements that are in B but not in A. B is [–3, 5), and A is (-∞, -3] U [5, ∞). Subtracting A from B would leave an open interval (-3, 5), not including -3 and 5. So, option B is also true.

**Option C :** A ∪ B = R
The union of sets A and B is the set of elements that are in A, or B, or both. Here, A U B would cover all real numbers. So, option C is true.

**Option D :** A - B = (-∞, -3) ∪ (5, ∞)
The subtraction (or difference) of set B from A is the set of elements that are in A but not in B. B is [–3, 5), and A is (-∞, -3] U [5, ∞). Subtracting B from A would leave (-∞, -3) U [5, ∞), not including -3 and 5. But according to the convention for writing intervals, it should be (-∞, -3) U (5, ∞). So, option D is not true.

</details>

---

### Q233. (JEE MAIN 2020 · easy)

If R = {(x, y) : x, y
$$ \in $$ Z, x^{2} + 3y^{2}
$$ \le $$ 8} is a relation
on the set of integers Z, then the domain of R^{–1} is :

A. {0, 1}
B. {–2, –1, 1, 2}
C. {–1, 0, 1}
D. {–2, –1, 0, 1, 2}

**Answer:** C

<details><summary>Solution</summary>

Given R = {(x, y) : x, y
$$ \in $$ Z, x^{2} + 3y^{2}
$$ \le $$ 8}

So R =  {(0,1), (0,–1), (1,0), (–1,0), (1,1), (1,-1)

(-1,1), (-1,-1), (2,0), (-2,0), (-2,0), (2,1), (2,-1), (-2,1), (-2,-1)}

$$ \Rightarrow $$ R : { -2, -1, 0, 1, 2} $$ \to $$ {-1, 0, 1}

$$ \therefore $$ R^{-1} : {-1, 0, 1} $$ \to $$ { -2, -1, 0, 1, 2}

$$ \therefore $$ Domain of R^{–1} = {-1, 0, 1}

</details>

---

### Q234. (JEE MAIN 2020 · medium)

If A = {x $$ \in $$ R : |x| < 2} and B = {x $$ \in $$ R : |x – 2| $$ \ge $$ 3};
then :

A. A – B = [–1, 2)
B. A $$ \cup $$ B = R – (2, 5)
C. A $$ \cap $$ B = (–2, –1)
D. B – A = R – (–2, 5)

**Answer:** D

<details><summary>Solution</summary>

A : x $$ \in $$ (–2, 2); 

B : x $$ \in $$ (–$$\infty $$, –1] $$ \cup $$ [5, $$\infty $$)

$$ \Rightarrow $$ B – A = R – (–2, 5)

![](https://imagex.cdn.examgoal.net/7kd4dk5ycaaj4/a23fad51-3f39-43e6-9378-3edd267637c4/9b116d00-420d-11ea-b62d-51ccc5d4afb6/file-7kd4dk5ycaaj5-320w.jpg)

</details>

---

### Q235. (JEE MAIN 2020 · easy)

Set A has m elements and set B has n elements. If the total number of subsets of A is 112 more
than the total number of subsets of B, then the value of m.n is ______.


**Answer:** 28

<details><summary>Solution</summary>

Number of subsets of A = 2^{m}

Number of subsets of B = 2^{n}

Given = 2^{m} – 2^{n}
 = 112

$$ \therefore $$ m = 7, n = 4 (2^{7} – 2^{4}
 = 112)

$$ \therefore $$ m $$ \times $$ n = 7 $$ \times $$ 4 = 28

</details>

---

### Q236. (JEE MAIN 2020 · easy)

Let X = {n $$ \in $$ N : 1 $$ \le $$ n $$ \le $$ 50}. If

A = {n $$ \in $$ X: n is a multiple of 2} and

B = {n $$ \in $$ X: n is a multiple of 7}, then the number of elements in the smallest subset of X
containing both A and B is ________.


**Answer:** 29

<details><summary>Solution</summary>

X = {1, 2, 3, 4, …, 50}

A = {2, 4, 6, 8, …, 50} = 25 elements

B = {7, 14, 21, 28, 35, 42, 49} = 7 elements

Here n(A$$ \cup $$B) = n(A) + n(B) – n(A$$ \cap $$B)

= 25 + 7 – 3 = 29

</details>

---

### Q237. (JEE MAIN 2020 · medium)

Suppose that a function f : R $$ \to $$ R satisfies

f(x + y) = f(x)f(y) for all x, y $$ \in $$ R and f(1) = 3.
 If $$\sum\limits_{i = 1}^n {f(i)}  = 363$$  then n is equal to ________ .


**Answer:** 5

<details><summary>Solution</summary>

f(x + y) = f(x) f(y)

put x = y = 1 

$$ \therefore $$ f(2) = (ƒ(1))^{2}
 = 3^{2}

put x = 2, y = 1 

$$ \therefore $$ f(3) = (ƒ(1))^{3}
 = 3^{3}

Similarly f(x) = 3^{x}

$$ \Rightarrow $$ f(i) = 3^{i}

Given, $$\sum\limits_{i = 1}^n {f(i)}  = 363$$

$$ \Rightarrow $$ 3 + 3^{2}
 + 3^{3} +.... + 3^{n}
 = 363

$$ \Rightarrow $$ $${{3\left( {{3^n} - 1} \right)} \over {3 - 1}}$$ = 363

$$ \Rightarrow $$ 3^{n} - 1 = $${{363 \times 2} \over 3}$$ = 242

$$ \Rightarrow $$ 3^{n} = 243 = 3^{5}

$$ \Rightarrow $$ n = 5

</details>

---

### Q238. (JEE MAIN 2020 · medium)

Let A = {a, b, c} and B = {1, 2, 3, 4}. Then the
number of elements in the set 
C = {f : A $$ \to $$ B |
2 $$ \in $$ f(A) and f is not one-one} is ______.


**Answer:** 19

<details><summary>Solution</summary>

The desired functions will contain either one
element or two elements in its codomain of
which '2' always belongs to f(A).

**Case 1 :** When 2 is the image of all element of set A.

Number of ways this is possible  = 1

**Case 2 :** When one image is 2 and other one image is one of {1, 3, 4}.

Number of ways we can choose one of {1, 3, 4} is = ^{3}C_{1}.

Now divide 3 elements {a, b, c} of set A into two parts.

We can do this $${{3!} \over {2!1!}}$$ ways.

Now map one part of set A into the element 2 of set B and map other part of set A into one of {1, 3, 4} of set B.

We can do that 2! ways.

So number of functions in this case 

= ^{3}C_{1} $$ \times $$ $${{3!} \over {2!1!}}$$ $$ \times $$ 2! = 18

$$ \therefore $$ Total number of functions = 1 + 18 = 19

</details>

---

### Q239. (JEE MAIN 2020 · medium)

For a suitably chosen real constant a, let a

function, $$f:R - \left\{ { - a} \right\} \to R$$  be defined by

$$f(x) = {{a - x} \over {a + x}}$$. Further suppose that for any real
number $$x \ne  - a$$ and $$f(x) \ne  - a$$,

 (fof)(x) = x. Then $$f\left( { - {1 \over 2}} \right)$$ is equal to :

A. $$ {1 \over 3}$$
B. –3
C. $$ - {1 \over 3}$$
D. 3

**Answer:** D

<details><summary>Solution</summary>

Given, $$f(x) = {{a - x} \over {a + x}}$$

and (fof)(x) = x

$$ \Rightarrow $$ f(f(x)) = $${{a - f\left( x \right)} \over {a + f\left( x \right)}}$$ = x

$$ \Rightarrow $$ $${{a - \left( {{{a - x} \over {a + x}}} \right)} \over {a + \left( {{{a - x} \over {a + x}}} \right)}}$$ = x

$$ \Rightarrow $$ $${{{a^2} + ax - a + x} \over {{a^2} + ax + a + x}}$$ = x

$$ \Rightarrow $$ (a^{2}
 – a) + x(a + 1) = (a^{2}
 + a)x + x^{2}(a – 1)

$$ \Rightarrow $$ a(a – 1) + x(1 – a^{2}) – x^{2}(a – 1) = 0

$$ \Rightarrow $$ a = 1

$$ \therefore $$ f(x) = $${{1 - x} \over {1 + x}}$$

So, $$f\left( { - {1 \over 2}} \right)$$ = $${{1 + {1 \over 2}} \over {1 - {1 \over 2}}}$$ = 3

</details>

---

### Q240. (JEE MAIN 2020 · medium)

If f(x + y) = f(x)f(y) and $$\sum\limits_{x = 1}^\infty  {f\left( x \right)}  = 2$$ , x, y $$ \in $$ N, where N is the set of all natural number, then the
value of
$${{f\left( 4 \right)} \over {f\left( 2 \right)}}$$ is :

A. $${2 \over 3}$$
B. $${1 \over 9}$$
C. $${1 \over 3}$$
D. $${4 \over 9}$$

**Answer:** D

<details><summary>Solution</summary>

f(x + y) = f(x)f(y)

$$\sum\limits_{x = 1}^\infty  {f\left( x \right)}  = 2$$

$$ \Rightarrow $$ f(1) + f(2) + f(3) + ........$$\infty $$ = 2 ....(1)

On f(x + y) = f(x) f(y)

* Put x = 1, y = 1

f(2) = (f(1))^{2}

* Put x = 2, y = 1

f(3) = f(2). f(1) = f((1))^{3}

* Put x = 2, y = 2

f(4) = f((2))^{2} = f((1))^{4}

Now put these values in equation (1)

 f(1) + f((1))^{2} + f((1))^{3} + ....... = 2

$$ \Rightarrow $$ $${{f\left( 1 \right)} \over {1 - f\left( 1 \right)}}$$ = 2

$$ \Rightarrow $$ f(1) = $${2 \over 3}$$

Now f(2) = $${\left( {{2 \over 3}} \right)^2}$$

and f(4) = $${\left( {{2 \over 3}} \right)^4}$$

$$ \therefore $$ $${{f\left( 4 \right)} \over {f\left( 2 \right)}}$$

= $${{{{\left( {{2 \over 3}} \right)}^4}} \over {{{\left( {{2 \over 3}} \right)}^2}}}$$ = $${4 \over 9}$$

</details>

---

### Q241. (JEE MAIN 2020 · medium)

Let f : R $$ \to $$ R be a function which satisfies

f(x + y) = f(x) + f(y) $$\forall $$ x, y $$ \in $$ R. If f(1) = 2 and

g(n) = $$\sum\limits_{k = 1}^{\left( {n - 1} \right)} {f\left( k \right)} $$, n $$ \in $$ N then the value of n, for
which g(n) = 20, is :

A. 20
B. 9
C. 5
D. 4

**Answer:** C

<details><summary>Solution</summary>

Given f(1) = 2 ; 

f(x + y) = f(x) + f(y)

When x = y = 1 $$ \Rightarrow $$
f(2) = 2 + 2 = 4

When x = 2, y = 1 $$ \Rightarrow $$ f(3) = 4 + 2 = 6

 g(n) = $$\sum\limits_{k = 1}^{\left( {n - 1} \right)} {f\left( k \right)} $$

= f(1) + f(2) +.........+ f(n - 1)

= 2 + 4 + 6 + ......+ 2(n - 1)

= 2 $$ \times $$ $$\frac{\left( n-1\right)  \left( n\right)  }{2} $$

= n^{2} - n

 Given g(n) = 20

$$ \Rightarrow $$ n^{2}– n = 20

$$ \Rightarrow $$ n^{2} – n – 20 = 0

$$ \Rightarrow $$ n = 5

</details>

---

### Q242. (JEE MAIN 2020 · medium)

Let a – 2b + c = 1.

If $$f(x)=\left| {\matrix{
   {x + a} & {x + 2} & {x + 1}  \cr 
   {x + b} & {x + 3} & {x + 2}  \cr 
   {x + c} & {x + 4} & {x + 3}  \cr 

 } } \right|$$, then:

A. ƒ(50) = 1
B. ƒ(–50) = –1
C. ƒ(50) = –501
D. ƒ(–50) = 501

**Answer:** A

<details><summary>Solution</summary>

R_{1} $$ \to $$ R_{1} + R_{3} – 2R_{2}

f(x) = $$\left| {\matrix{
   {a + c - 2b} & 0 & 0  \cr 
   {x + b} & {x + 3} & {x + 2}  \cr 
   {x + c} & {x + 4} & {x + 3}  \cr 

 } } \right|$$

= (a + c – 2b) ((x + 3)^{2} – (x + 2)(x + 4))

= x^{2} + 6x + 9 – x^{2} – 6x – 8 = 1

$$ \therefore $$ f(x) = 1

$$ \Rightarrow $$  f(50) = 1

</details>

---

### Q243. (JEE MAIN 2020 · medium)

Let ƒ : (1, 3) $$ \to $$ R be a function defined by

$$f(x) = {{x\left[ x \right]} \over {1 + {x^2}}}$$ , where [x] denotes the greatest
integer $$ \le $$ x. Then the range of ƒ is

A. $$\left( {{2 \over 5},{1 \over 2}} \right) \cup \left( {{3 \over 4},{4 \over 5}} \right]$$
B. $$\left( {{3 \over 5},{4 \over 5}} \right)$$
C. $$\left( {{2 \over 5},{4 \over 5}} \right]$$
D. $$\left( {{2 \over 5},{3 \over 5}} \right] \cup \left( {{3 \over 4},{4 \over 5}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

f(x) = $$\left\{ {\matrix{
   {{x \over {{x^2} + 1}},} & {1 < x < 2}  \cr 
   {{{2x} \over {{x^2} + 1}},} & {2 \le x < 3}  \cr 

 } } \right.$$

$$ \therefore $$  f(x) is decreasing function

$$ \therefore $$ Range is $$\left( {{2 \over 5},{1 \over 2}} \right) \cup \left( {{3 \over 4},{4 \over 5}} \right]$$.

</details>

---

### Q244. (JEE MAIN 2020 · medium)

The inverse function of

f(x) = $${{{8^{2x}} - {8^{ - 2x}}} \over {{8^{2x}} + {8^{ - 2x}}}}$$, x $$ \in $$ (-1, 1), is :

A. $${1 \over 4}{\log _e}\left( {{{1 - x} \over {1 + x}}} \right)$$
B. $${1 \over 4}\left( {{{\log }_8}e} \right){\log _e}\left( {{{1 - x} \over {1 + x}}} \right)$$
C. $${1 \over 4}\left( {{{\log }_8}e} \right){\log _e}\left( {{{1 + x} \over {1 - x}}} \right)$$
D. $${1 \over 4}{\log _e}\left( {{{1 + x} \over {1 - x}}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

f(x) = $${{{8^{2x}} - {8^{ - 2x}}} \over {{8^{2x}} + {8^{ - 2x}}}}$$ = y

$$ \therefore $$ $${{y + 1} \over {y - 1}} = {{{{2.8}^{2x}}} \over { - {{2.8}^{ - 2x}}}}$$

$$ \Rightarrow $$ $${{1 + y} \over {1 - y}}$$ = 8^{4x}

$$ \Rightarrow $$ $${\log _e}\left( {{{1 + y} \over {1 - y}}} \right)$$ = 4x $${\log _e}8$$

$$ \Rightarrow $$ x = $${1 \over {4{{\log }_e}8}}{\log _e}\left( {{{1 + y} \over {1 - y}}} \right)$$

$$ \therefore $$ f^{-1}(x) = $${1 \over 4}\left( {{{\log }_8}e} \right){\log _e}\left( {{{1 + x} \over {1 - x}}} \right)$$

</details>

---

### Q245. (JEE MAIN 2020 · medium)

If g(x) = x^{2} + x - 1 and
 (goƒ) (x) = 4x^{2} - 10x + 5, then ƒ$$\left( {{5 \over 4}} \right)$$  is equal to:

A. $${1 \over 2}$$
B. $${3 \over 2}$$
C. -$${1 \over 2}$$
D. -$${3 \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

Given, (goƒ) (x) = 4x^{2} - 10x + 5

$$ \Rightarrow $$ g(f(x)) = 4x^{2} - 10x + 5

$$ \therefore $$ g(f($${5 \over 4}$$)) = $$4 \times {{25} \over {16}} - {{50} \over 4} + 5$$ = $$ - {5 \over 4}$$ ...(1)

Also given, g(x) = x^{2} + x - 1

$$ \therefore $$ g(f(x)) =  f^{2}(x) + f(x) –1

$$ \Rightarrow $$ g(f($${5 \over 4}$$)) = f^{2}($${5 \over 4}$$) + f($${5 \over 4}$$) –1 ....(2)

from (1) & (2) 

f^{2}($${5 \over 4}$$) + f($${5 \over 4}$$) –1 = $$ - {5 \over 4}$$

$$ \Rightarrow $$ f^{2}($${5 \over 4}$$) + f($${5 \over 4}$$) + $${1 \over 4}$$ = 0

$$ \Rightarrow $$ (f($${5 \over 4}$$) + $${1 \over 2}$$)^{2} = 0

$$ \Rightarrow $$ f($${5 \over 4}$$) = -$${1 \over 2}$$

</details>

---

### Q246. (JEE ADVANCED 2020 · medium)

Let the function f : [0, 1] $$ \to $$ R be defined by

$$f(x) = {{{4^x}} \over {{4^x} + 2}}$$

Then the value of $$f\left( {{1 \over {40}}} \right) + f\left( {{2 \over {40}}} \right) + f\left( {{3 \over {40}}} \right) + ... + f\left( {{{39} \over {40}}} \right) - f\left( {{1 \over 2}} \right)$$ is ..........


**Answer:** 19

<details><summary>Solution</summary>

The given function f : [0, 1] $$ \to $$ R be define by

$$f(x) = {{{4^x}} \over {{4^x} + 2}}$$

$$ \because $$ $$f(1 - x) = {{{4^{1 - x}}} \over {{4^{1 - x}} + 2}} = {2 \over {2 + {4^x}}}$$

$$ \therefore $$ $$f(x) + f(1 - x) = {{{4^x}} \over {{4^x} + 2}} + {2 \over {2 + {4^x}}}$$

$$ = {{{4^x} + 2} \over {{4^x} + 2}}$$

So, f(x) + f(1 $$-$$ x) = 1 .....(i)

$$ \therefore $$ $$f\left( {{1 \over {40}}} \right) + f\left( {{2 \over {40}}} \right) + f\left( {{3 \over {40}}} \right) + ... + f\left( {{{39} \over {40}}} \right) - f\left( {{1 \over 2}} \right)$$

$$ = \left[ {f\left( {{1 \over {40}}} \right) + f\left( {{{39} \over {40}}} \right)} \right] + \left[ {f\left( {{2 \over {40}}} \right) + f\left( {{{38} \over {40}}} \right)} \right] + ... + \left[ {f\left( {{{18} \over {40}}} \right) + f\left( {{{22} \over {40}}} \right)} \right] + \left[ {f\left( {{{19} \over {40}}} \right) + f\left( {{{21} \over {40}}} \right)} \right] + \left[ {f\left( {{{20} \over {40}}} \right) - f\left( {{1 \over 2}} \right)} \right]$$

$$ = \{ 1 + 1 + ... + 1 + 1\}  + f\left( {{1 \over 2}} \right) - f\left( {{1 \over 2}} \right)$$

 $$ = \{ 1 + 1 + ... + 1 + 1\}$$(19 times)
{from Eq. (i)}

= 19.

</details>

---

### Q247. (JEE ADVANCED 2020 · medium)

Let the function $$f:(0,\pi ) \to R$$ be defined by $$f(\theta ) = {(\sin \theta  + \cos \theta )^2} + {(\sin \theta  - \cos \theta )^4}$$

Suppose the function  f  has a local minimum at $$\theta $$ precisely when $$\theta  \in \{ {\lambda _1}\pi ,....,{\lambda _r}\pi \} $$, where $$0 < {\lambda _1} < ...{\lambda _r} < 1$$. Then the value of $${\lambda _1} + ... + {\lambda _r}$$ is .............


**Answer:** 0.5

<details><summary>Solution</summary>

The given function f : R $$ \to $$ R be defined by

$$f(\theta ) = {(\sin \theta  + \cos \theta )^2} + {(\sin \theta  - \cos \theta )^4}$$

$$ = 1 + \sin 2\theta  + {(1 - \sin 2\theta )^2}$$

$$ = 1 + \sin 2\theta  + 1 + {\sin ^2}2\theta  - 2\sin 2\theta $$

$$ = {\sin ^2}2\theta  - \sin 2\theta  + 2$$

$$ = {\left( {\sin 2\theta  - {1 \over 2}} \right)^2} + {7 \over 4}$$

The local minimum of function 'f' occurs when

$$\sin 2\theta  = {1 \over 2}$$

$$ \Rightarrow 2\theta  = {\pi  \over 6},\,{{5\pi } \over 6},\,{{13\pi } \over 6},\,...$$

$$ \Rightarrow \theta  = {\pi  \over {12}},\,{{5\pi } \over {12}},\,{{13\pi } \over {12}},\,...$$

but $$\theta  \in \{ {\lambda _1}\pi ,\,{\lambda _2}\pi ,\,...,\,{\lambda _r}\pi \} $$,

where $$0 < {\lambda _1} < .... < {\lambda _r} < 1$$.

$$ \therefore $$ $$\theta  = {\pi  \over {12}},\,{{5\pi } \over {12}}$$

So, $${\lambda _1} + ... + {\lambda _r} = {1 \over {12}} + {5 \over {12}} = 0.50$$

</details>

---

### Q248. (JEE ADVANCED 2020 · medium)

Let f : [0, 2] $$ \to $$ R be the function defined by

$$f(x) = (3 - \sin (2\pi x))\sin \left( {\pi x - {\pi  \over 4}} \right) - \sin \left( {3\pi x + {\pi  \over 4}} \right)$$

If $$\alpha ,\,\beta  \in [0,2]$$ are such that $$\{ x \in [0,2]:f(x) \ge 0\}  = [\alpha ,\beta ]$$, then the value of $$\beta  - \alpha $$ is ..........


**Answer:** 1

<details><summary>Solution</summary>

The given function f : [0, 2] $$ \to $$ R defined by

$$f(x) = (3 - \sin (2\pi x))\sin \left( {\pi x - {\pi  \over 4}} \right) - \sin \left( {3\pi x + {\pi  \over 4}} \right)$$

$$ = (3 - \sin (2\pi x))\left[ {{{\sin \pi x} \over {\sqrt 2 }} - {{\cos \pi x} \over {\sqrt 2 }}} \right] - \left\{ {{{\sin 3\pi x} \over {\sqrt 2 }} + {{\cos (3\pi x)} \over {\sqrt 2 }}} \right\}$$

$$ = (3 - \sin (2\pi x)){{[\sin (\pi x) - \cos (\pi x)} \over {\sqrt 2 }} - {1 \over {\sqrt 2 }}[3\sin (\pi x) - 4{\sin ^3}(\pi x) + 4{\cos ^3}(\pi x) - 3\cos (\pi x)]$$

$$ = {{\sin (\pi x) - \cos (\pi x)} \over {\sqrt 2 }}[3 - \sin (2\pi x) - 3 + 4\{ {\sin ^2}(\pi x) + {\cos ^2}(\pi x) + \sin (\pi x)\cos (\pi x)\} ]$$

$$ = {{\sin (\pi x) - \cos (\pi x)} \over {\sqrt 2 }}[4 + \sin (2\pi x)]$$

As, $$f(x) \ge 0\forall  \in [\alpha ,\beta ]$$, where $$\alpha ,\beta  \in [0,2]$$, so

$$\sin (\pi x) - \cos (\pi x) \ge 0$$

as $$4 + \sin (2\pi x) > 0\,\forall x \in R$$.

$$ \Rightarrow \pi x \in \left[ {{\pi  \over 4},{{5\pi } \over 4}} \right] \Rightarrow x \in \left[ {{1 \over 4},{5 \over 4}} \right]$$

$$ \therefore $$ $$\alpha  = {1 \over 4}$$ and $$\beta  = {5 \over 4}$$

Therefore the value of $$(\beta  - \alpha ) = 1$$

</details>

---

### Q249. (JEE ADVANCED 2020 · medium)

For a polynomial g(x) with real coefficients, let m_{g} denote the number of distinct real roots of g(x). Suppose S is the set of polynomials with real coefficients defined by 

$$S = \{ {({x^2} - 1)^2}({a_0} + {a_1}x + {a_2}{x^2} + {a_3}{x^3}):{a_0},{a_1},{a_2},{a_3} \in R\} $$;

For a polynomial f, let f' and f'' denote its first and second order derivatives, respectively. Then the minimum possible value of (m_{f'} + m_{f''}), where f $$ \in $$ S, is ..............


**Answer:** 5

<details><summary>Solution</summary>

Given set S of polynomials with real coefficients 

$$S = \{ {({x^2} - 1)^2}({a_0} + {a_1}x + {a_2}{x^2} + {a_3}{x^3}):{a_0},{a_1},{a_2},{a_3} \in R\} $$

and for a polynomial $$f \in S$$, Let

$$f(x) = {({x^2} - 1)^2}({a_0} + {a_1}x + {a_2}{x^2} + {a_3}{x^3})$$ 

it have $$-$$1 and 1 as repeated roots twice, so graph of f(x) touches the X-axis at x = $$-$$1 and x = 1, so f'(x) having at least three roots x = $$-$$1, 1 and $$\alpha $$. Where $$\alpha $$$$ \in $$($$-$$1, 1) and f''(x) having at least two roots in interval ($$-$$1, 1)

So, m_{f'} = 3 and m_{f''} = 2

$$ \therefore $$ Minimum possible value of (m_{f'} + m_{f''}) = 5

</details>

---

### Q250. (JEE ADVANCED 2020 · hard)

If the function f : R $$ \to $$ R is defined by f(x) = |x| (x $$-$$ sin x), then which of the following statements is TRUE?

A. f is one-one, but NOT onto
B. f is onto, but NOT one-one
C. f is BOTH one-one and onto
D. f is NEITHER one-one NOR onto

**Answer:** C

<details><summary>Solution</summary>

The given function f : R $$ \to $$ R is

$$f(x) = |x|(x - \sin x)$$ .....(i)

$$ \because $$ The function 'f' is a odd and continuous function and as $$\mathop {\lim }\limits_{x \to \infty } f(x) = \infty $$ and $$\mathop {\lim }\limits_{x \to \infty } f(x) =  - \infty $$, so range is R, therefore, 'f' is a onto function.

$$ \because $$ $$f(x) = \left[ \matrix{
  x(x - \sin x),\,x \ge \,0 \hfill \cr 
   - x(x - \sin x),\,x\, < \,0 \hfill \cr}  \right.$$

$$ \therefore $$ $$f'(x) = \left[ \matrix{
  2x - \sin x - x\cos x,\,x > \,0 \hfill \cr 
   - 2x + \sin x + x\cos x,\,x\, < \,0 \hfill \cr}  \right.$$

$$\left[ \matrix{
  (x - \sin x) + x(1 - \cos x),\,x > \,0 \hfill \cr 
  ( - x + \sin x) - x(1 - \cos x),\,x\, < \,0 \hfill \cr}  \right.$$

$$ \because $$ for x > 0, x $$-$$ sin x > 0 and x(1 $$-$$ cos x) > 0

$$ \therefore $$ $$f'(x) > 0\forall x \in (0,\infty )$$

$$ \Rightarrow $$ f is strictly increasing function. $$\forall x \in (0,\infty )$$.

Similarly, for x < 0, $$-$$x + sin x > 0 and ($$-$$ x) (1 $$-$$ cos x) > 0, therefore, $$f'(x) > 0\forall x \in ( - \infty ,0)$$

$$ \Rightarrow $$ f is strictly increasing function, $$\forall x \in $$(0, $$\infty $$)

Therefore 'f' is a strictly increasing function for x$$ \in $$R and it implies that f is one-one function.

</details>

---

### Q251. (JEE MAIN 2019 · medium)

Let A, B and C be sets such that $$\phi $$ $$ \ne $$ A $$ \cap $$ B $$ \subseteq $$  C. Then which of the following statements is not true ?

A. If (A – B) $$ \subseteq $$ C, then A $$ \subseteq $$ C
B. B $$ \cap $$ C $$ \ne $$ $$\phi $$
C. (C $$ \cup $$ A) $$ \cap $$ (C $$ \cup $$ B) = C
D. If (A – C) $$ \subseteq $$ B, then A $$ \subseteq $$ B

**Answer:** D

<details><summary>Solution</summary>

According to the question, we have the following Venn diagram.

Here, $A \cap B \subseteq C$ and $A \cap B \neq \phi$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lj7pt113/8d56bc6b-c920-4fcb-9e3c-2bea678573a5/22404c90-114c-11ee-b657-a1fe60b76246/file-6y3zli1lj7pt13t.png)

Now, from the Venn diagram, it is clear that $B \cap C \neq \phi$, is true

Also, $(C \cup A) \cap(C \cup B)=C \cup(A \cap B)=C$ is true.

If $(A-B) \subseteq C$, for this statement the Venn diagram is

![](https://app-content.cdn.examgoal.net/image/6y3zli1lj7pw2t5/50f84c21-de84-4885-acda-aeb2d0014e55/76fea290-114c-11ee-b657-a1fe60b76246/file-6y3zli1lj7pw2t6.png)

From the Venn diagram, it is clear that if $A-B \subseteq C$, then $A \subseteq C$. 

Now, if $(A-C) \subseteq B$, for this statement the Venn diagram.

![](https://app-content.cdn.examgoal.net/image/6y3zli1lj7pvyrh/71535ada-ad4c-4284-8e05-1212a5834ebf/73de76d0-114c-11ee-b657-a1fe60b76246/file-6y3zli1lj7pvyri.png)

From the Venn diagram, it is clear that 

$A \cap B \neq \phi, A \cap B \subseteq C$ and $A-C=\phi \subseteq B$ but $A \subseteq B$

</details>

---

### Q252. (JEE MAIN 2019 · easy)

Two newspapers A and B are published in a city.
It is known that 25% of the city populations reads
A and 20% reads B while 8% reads both A and
B. Further, 30% of those who read A but not B
look into advertisements and 40% of those who
read B but not A also look into advertisements,
while 50% of those who read both A and B look
into advertisements. Then the percentage of the
population who look into advertisement is :-

A. 13.5
B. 13
C. 12.8
D. 13.9

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek200l2t2/99668cdb-9d62-43f6-b06e-9da8468650c4/8d3c7870-f3c8-11e9-a7bc-b7b08ce8d541/file-7kejek200l2t3-680w.jpg)
The total population to be 100 (for simplicity's sake) and the percentages can be treated as actual numbers of people in this context.

The percentage of people who read newspaper A is given as 25. However, among these, there are people who read both newspapers A and B, given as 8. To find the number of people who read only newspaper A, we subtract the number of people who read both from the total number of people who read A. That is,

n(A only) = 25 – 8 = 17

Similarly, the number of people who read only newspaper B is calculated as :

n(B only) = 20 – 8 = 12

Now, we are given the percentage of each of these groups that look into the advertisements:

- 30% of those who read A but not B,

- 40% of those who read B but not A,

- 50% of those who read both A and B.

To find the total percentage of the population that looks into advertisements, we add up the contributions from each of these groups. We calculate each group's contribution by multiplying the size of the group by the percentage of that group that looks at advertisements :

= $${{30} \over {100}} \times 17$$ (from A only) + $${{40} \over {100}} \times 12 $$(from B only) + $${{50} \over {100}} \times 8 $$(from both A and B)

= 5.1 (from A only) + 4.8 (from B only) + 4 (from both A and B)

Adding these up, we get

= 13.9

This means that 13.9% of the total population looks into the advertisements.

So, the correct answer is :

Option D : 13.9.

</details>

---

### Q253. (JEE MAIN 2019 · easy)

Let Z be the set of integers. 

If A = {x $$ \in $$ Z : 2^{(x + 2) (x2} $$-$$ 5x + 6) = 1}  and  

B = {x $$ \in $$ Z : $$-$$ 3 < 2x $$-$$ 1 < 9}, 

then the number of subsets of the set A $$ \times $$ B, is

A. 2^{12}
B. 2^{18}
C. 2^{10}
D. 2^{15}

**Answer:** D

<details><summary>Solution</summary>

A ={x $$ \in $$ z : 2^{(x+2)(x2} $$-$$ 5x + 6)  = 1}

2^{(x+2)(x2} $$-$$ 5x + 6) = 2^{0} $$ \Rightarrow $$ x = $$-$$ 2, 2, 3

A = {$$-$$2, 2, 3}

B = {x $$\varepsilon $$ Z : $$-$$ < 2x $$-$$ 1 < 9}

B = {0, 1, 2, 3, 4}

A $$ \times $$ B has is 15 elements so number of subsets of A $$ \times $$ B is 2^{15}.

</details>

---

### Q254. (JEE MAIN 2019 · medium)

Let S = {1, 2, 3, … , 100}. The number of non-empty subsets A of S such that the product of elements in A is even is :

A. 2^{50} – 1
B. 2^{50} (2^{50} $$-$$ 1)
C. 2^{100} $$-$$ 1
D. 2^{50} + 1

**Answer:** B

<details><summary>Solution</summary>

S = {1,2,3, . . . .100}

= Total non empty subsets-subsets with product of element is odd

= 2^{100} $$-$$ 1 $$-$$ 1[(2^{50} $$-$$ 1)]

=  2^{100} $$-$$ 2^{50}

=  2^{50} (2^{50} $$-$$ 1)

</details>

---

### Q255. (JEE MAIN 2019 · medium)

In a class of 140 students numbered 1 to 140, all even numbered students opted Mathematics course, those whose number is divisible by 3 opted Physics course and those whose number is divisible by 5 opted Chemistry course. Then the number of students who did not opt for any of the three courses is

A. 42
B. 102
C. 1
D. 38

**Answer:** D

<details><summary>Solution</summary>

We're given that there are 140 students numbered from 1 to 140. 

1. Define the set $A$ to be the set of even numbered students. The cardinality of $A$ (the number of elements in $A$), denoted as $n(A)$, can be computed as the greatest integer less than or equal to $140/2$. Hence, $n(A) = \left[\frac{140}{2}\right] = 70$. ([.] denotes greatest integer function)

2. Similarly, let $B$ be the set of students whose number is divisible by 3. Hence, $n(B) = \left[\frac{140}{3}\right] = 46$. ([.] denotes greatest integer function)

3. Let $C$ be the set of students whose number is divisible by 5. Hence, $n(C) = \left[\frac{140}{5}\right] = 28$.

So far, we've found the number of students who opted for Mathematics ($n(A)$), Physics ($n(B)$), and Chemistry ($n(C)$).

We also need to consider the students who have opted for multiple subjects :

1. $n(A \cap B)$ represents the count of numbers that are divisible by both 2 and 3 (i.e., divisible by 6). 

So, $n(A \cap B) = \left[\frac{140}{6}\right] = 23$.

2. $n(B \cap C)$ represents the count of numbers that are divisible by both 3 and 5 (i.e., divisible by 15). 

So, $n(B \cap C) = \left[\frac{140}{15}\right] = 9$.

3. $n(C \cap A)$ represents the count of numbers that are divisible by both 2 and 5 (i.e., divisible by 10). 

So, $n(C \cap A) = \left[\frac{140}{10}\right] = 14$.

Finally, $n(A \cap B \cap C)$ represents the count of numbers that are divisible by 2, 3, and 5 (i.e., divisible by 30). 

So, $n(A \cap B \cap C) = \left[\frac{140}{30}\right] = 4$.

Now we use the principle of inclusion and exclusion to compute the number of students who have opted for at least one subject. The principle states :

$$n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A \cap B) - n(B \cap C) - n(C \cap A) + n(A \cap B \cap C)$$

Substituting the values we calculated above :

$$n(A \cup B \cup C) = (70+46+28) - (23+9+14) + 4 = 102$$

Hence, the number of students who opted for at least one subject is 102. Therefore, the number of students who did not opt for any of the subjects is 

Total $$-$$ n(A $$ \cup $$ B $$ \cup $$ C)

=  140 $$-$$ 102 = 38

</details>

---

### Q256. (JEE MAIN 2019 · medium)

For x $$ \in $$ (0, 3/2), let f(x) = $$\sqrt x $$ , g(x) = tan x and h(x) = $${{1 - {x^2}} \over {1 + {x^2}}}$$. If $$\phi $$ (x) =  ((hof)og)(x),  then $$\phi \left( {{\pi  \over 3}} \right)$$
 is equal to :

A. $$\tan {{7\pi } \over {12}}$$
B. $$\tan {{11\pi } \over {12}}$$
C. $$\tan {\pi  \over {12}}$$
D. $$\tan {{5\pi } \over {12}}$$

**Answer:** B

<details><summary>Solution</summary>

$$\phi \left( x \right) = \left( {\left( {hof} \right)og} \right)(x) = h\left( {\sqrt {\tan x} } \right)$$

$$ \Rightarrow \phi (x) = {{1 - \tan x} \over {1 + \tan x}} = \tan \left( {{\pi  \over 4} - 4} \right)$$

$$ \therefore $$ $$\phi \left( {{\pi  \over 3}} \right) = \tan \left( {{\pi  \over 4} - {\pi  \over 3}} \right)$$

$$ \Rightarrow \tan \left( { - {\pi  \over {12}}} \right) = \tan {{11\pi } \over {12}}$$

</details>

---

### Q257. (JEE MAIN 2019 · medium)

Let f(x) = e^{x} – x and g(x) = x^{2} – x, $$\forall $$ x $$ \in $$ R. Then the set of all x $$ \in $$ R, where the function h(x) = (fog) (x) is increasing, is :

A. [0, $$\infty $$)
B. $$\left[ { - 1, - {1 \over 2}} \right] \cup \left[ {{1 \over 2},\infty } \right)$$
C. $$\left[ { - {1 \over 2},0} \right] \cup \left[ {1,\infty } \right)$$
D. $$\left[ {0,{1 \over 2}} \right] \cup \left[ {1,\infty } \right)$$

**Answer:** D

<details><summary>Solution</summary>

f(x) = ex – x, g(x) = x^{2} – x

f(g(x)) = e^{(x2} - x) - (x^{2} - x)

If f(g(x)) is increasing function

(f (g(x)))^{x} = $${e^{\left( {{x^2} - x} \right)}} \times (2x - 1) - 2x + 1$$

$$ \Rightarrow \mathop {(2x - 1)}\limits_A \mathop {[{e^{\left( {{x^2} - x} \right)}} - 1]}\limits_B $$

A & B are either both positive or negative

![](https://imagex.cdn.examgoal.net/jf76dm0jz4xg23t/3be6206e-ee6e-45af-b1bb-fe28a62e1692/8b5ef990-bb17-11e9-98a9-d9fba6ebbc7e/file-jf76dm0jz4xg23u-680w.jpg)
for (f (g(x)))^{'} $$ \ge $$ 0,

$$x \in \left[ {0,{1 \over 2}} \right] \cup \left[ {1,\infty } \right)$$

</details>

---

### Q258. (JEE MAIN 2019 · medium)

Let f(x) = x^{2}
, x $$ \in $$ R. For any A $$ \subseteq $$ R, define g (A) = { x $$ \in $$ R : f(x) $$ \in $$ A}. If S = [0,4], then which one of the
following statements is not true ?

A. g(f(S)) $$ \ne $$ S
B. f(g(S)) = S
C. f(g(S)) $$ \ne $$ f(S)
D. g(f(S)) = g(S)

**Answer:** D

<details><summary>Solution</summary>

f(x) = x^{2}    x $$ \in $$  R

g(A) = {x $$ \in $$ R : f(x) $$ \in $$ A} S $$ \equiv $$ [0, 4]

g(S) = {x  $$ \in $$ R : f(x)  $$ \in $$ S}

= {x $$ \in $$ R : 0 $$ \le $$ x^{2} $$ \le $$ 4}

= {x $$ \in $$ R : –2 $$ \le $$ x $$ \le $$ 2}

$$ \therefore $$ g(S) $$ \ne $$ S

$$ \therefore $$ f(g(S)) $$ \ne $$ f(S)

g(f(S)) = {x $$ \in $$ R : f(x) $$ \in $$ f(S)}

= {x $$ \in $$ R : x^{2} $$ \in $$ S^{2}}

= {x $$ \in $$ R : 0 $$ \le $$ x^{2} $$ \le $$ 16}

= {x $$ \in $$ R : –4  $$ \le $$ x  $$ \le $$ 4}

$$ \therefore $$ g(f(S)) $$ \ne $$ g(S)

$$ \therefore $$ g(f(S)) = g(S) is incorrect

</details>

---

### Q259. (JEE MAIN 2019 · easy)

The domain of the definition of the function 

$$f(x) = {1 \over {4 - {x^2}}} + {\log _{10}}({x^3} - x)$$ is

A. (-1, 0) $$ \cup $$ (1, 2) $$ \cup $$ (2, $$\infty $$)
B. (-2, -1) $$ \cup $$ (-1,0) $$ \cup $$ (2, $$\infty $$)
C. (1, 2) $$ \cup $$ (2, $$\infty $$)
D. (-1, 0) $$ \cup $$ (1,2) $$ \cup $$ (3, $$\infty $$)

**Answer:** A

<details><summary>Solution</summary>

Given $$f(x) = {1 \over {4 - {x^2}}} + {\log _{10}}({x^3} - x)$$

Let f_{1}(x) = $${1 \over {4 - {x^2}}}$$ and f_{2}(x) = $${\log _{10}}({x^3} - x)$$

Here in f_{1}(x) denominator $$ \ne $$ 0

4 - x^{2} $$ \ne $$ 0

$$ \Rightarrow $$ x $$ \ne $$ $$ \pm $$ 2 ...........(1)

and x^{3} - x > 0

$$ \Rightarrow $$ x(x^{2} - 1) > 0

$$ \Rightarrow $$ x(x + 1)(x - 1) > 0

![](https://imagex.cdn.examgoal.net/7kejek201jhsg/94d4265b-795f-4c86-a44f-f6491a75f85f/4a520d00-f3cc-11e9-a7bc-b7b08ce8d541/file-7kejek201jhsh-680w.jpg)

x $$ \in $$ (-1, 0) $$ \cup $$ (1, $$\infty $$) ........(2)

Hence domain is intersection of (1) and (2)

x $$ \in $$ (-1, 0) $$ \cup $$ (1, 2) $$ \cup $$ (2, $$\infty $$)

</details>

---

### Q260. (JEE MAIN 2019 · medium)

Let $$\sum\limits_{k = 1}^{10} {f(a + k) = 16\left( {{2^{10}} - 1} \right)} $$ where the function
ƒ satisfies 

ƒ(x + y) = ƒ(x)ƒ(y) for all natural
numbers x, y and ƒ(1) = 2. then the natural
number 'a' is

A. 2
B. 16
C. 4
D. 3

**Answer:** D

<details><summary>Solution</summary>

Given ƒ(1) = 2

 and ƒ(x + y) = ƒ(x)ƒ(y)

When x = 1 and y = 1 then,

ƒ(1 + 1) = ƒ(1)ƒ(1)

$$ \Rightarrow $$ f(2) = (f(1))^{2} = 2^{2}

Also when x = 2 and y = 1 then,

ƒ(2 + 1) = ƒ(2)ƒ(1)

$$ \Rightarrow $$ f(3) = 2^{3}

$$ \therefore $$ Similarly f(4) = 2^{4}

.

.

.

.

f(x) = 2^{x}

$$ \therefore $$ f(a + k) = 2^{a + k}

Now given,

$$\sum\limits_{k = 1}^{10} {f(a + k) = 16\left( {{2^{10}} - 1} \right)} $$

$$ \Rightarrow $$ $$\sum\limits_{k = 1}^{10} {{2^{a + k}}} $$ = $$16\left( {{2^{10}} - 1} \right)$$

$$ \Rightarrow $$ $${2^{a + 1}} + {2^{a + 2}} + .... + {2^{a + 10}}$$ = $$16\left( {{2^{10}} - 1} \right)$$

$$ \Rightarrow $$ $${2^a}\left[ {2 + {2^2} + .... + {2^{10}}} \right]$$ =  $$16\left( {{2^{10}} - 1} \right)$$

$$ \Rightarrow $$ $${2^a} \times {{2\left( {{2^{10}} + 1} \right)} \over {2 - 1}}$$ = $$16\left( {{2^{10}} - 1} \right)$$

$$ \Rightarrow $$ $${2^a} = 8$$

$$ \Rightarrow $$ $$a$$ = 3

</details>

---

### Q261. (JEE MAIN 2019 · medium)

If the function ƒ : R – {1, –1} $$ \to $$ A defined by 

ƒ(x) = $${{{x^2}} \over {1 - {x^2}}}$$ , is surjective, then A is equal to

A. R – (–1, 0)
B. R – {–1}
C. R – [–1, 0)
D. [0, $$\infty $$)

**Answer:** C

<details><summary>Solution</summary>

Let ƒ(x) = $${{{x^2}} \over {1 - {x^2}}}$$ = y

$$ \Rightarrow $$ $$y\left( {1 - {x^2}} \right) = {x^2}$$

$$ \Rightarrow $$ $${x^2} = {y \over {1 + y}}$$

As $${x^2}$$ is always $$ \ge $$ 0.

$$ \therefore $$ $${y \over {1 + y}}$$ $$ \ge $$ 0

 y $$ \in $$ $$\left( { - \infty , - 1} \right) \cup \left[ {0,\left. \infty  \right)} \right.$$

For surjective function co-domain = Range

$$ \therefore $$ A is R – [–1, 0).

</details>

---

### Q262. (JEE MAIN 2019 · easy)

Let ƒ(x) = a^{x}
 (a > 0) be written as

ƒ(x) = ƒ_{1}
(x) + ƒ_{2}
(x), where ƒ_{1}
(x) is an even
function of ƒ_{2}
(x) is an odd function. 
Then
ƒ_{1}
(x + y) + ƒ_{1}
(x – y) equals

A. 2ƒ_{1}
(x)ƒ_{1}
(y)
B. 2ƒ_{1}
(x + y)ƒ_{1}
(x – y)
C. 2ƒ_{1}
(x)ƒ_{2}
(y)
D. 2ƒ_{1}
(x + y)ƒ_{2}
(x – y)

**Answer:** A

<details><summary>Solution</summary>

f(x) = a^{x}

As f_{1}(x) is even function then

f_{1}(x) = $${{{f\left( x \right) + f\left( { - x} \right)} \over 2}}$$

= $${{{a^x} + {a^{ - x}}} \over 2}$$

As f_{2}(x) is odd function then

f_{2}(x) = $${{{f\left( x \right) - f\left( { - x} \right)} \over 2}}$$

= $${{{a^x} - {a^{ - x}}} \over 2}$$

Now,

ƒ_{1}
(x + y) + ƒ_{1}
(x – y)

= $${{{a^{x + y}} + {a^{ - \left( {x + y} \right)}} + {a^{x + y}} - {a^{ - \left( {x - y} \right)}}} \over 2}$$

Also ƒ_{1}
(x)ƒ_{1}
(y) = $$\left( {{{{a^x} + {a^{ - x}}} \over 2}} \right)\left( {{{{a^y} + {a^{ - y}}} \over 2}} \right)$$

= $${{{a^{x + y}} + {a^{x - y}} + {a^{ - x + y}} + {a^{ - x - y}}} \over 4}$$

= $${{{{f_1}\left( {x + y} \right) + {f_2}\left( {x - y} \right)} \over 2}}$$

$$ \therefore $$  ƒ_{1}
(x + y) + ƒ_{1}
(x – y) = 2ƒ_{1}
(x)ƒ_{1}
(y)

</details>

---

### Q263. (JEE MAIN 2019 · easy)

If $$f(x) = {\log _e}\left( {{{1 - x} \over {1 + x}}} \right)$$, $$\left| x \right| < 1$$ then $$f\left( {{{2x} \over {1 + {x^2}}}} \right)$$ is equal to

A. 2f(x^{2})
B. 2f(x)
C. (f(x))^{2}
D. -2f(x)

**Answer:** B

<details><summary>Solution</summary>

Given, $$f(x) = {\log _e}\left( {{{1 - x} \over {1 + x}}} \right)$$

$$f\left( {{{2x} \over {1 + {x^2}}}} \right)$$ = $$\ln \left( {{{1 - {{2x} \over {1 + {x^2}}}} \over {1 + {{2x} \over {1 + {x^2}}}}}} \right)$$

= $$\ln \left( {{{{x^2} - 2x + 1} \over {{x^2} + 2x + 1}}} \right)$$

= $$\ln {\left( {{{1 - x} \over {1 + x}}} \right)^2}$$

= $$2\ln \left( {{{1 - x} \over {1 + x}}} \right)$$

= 2f(x)

</details>

---

### Q264. (JEE MAIN 2019 · medium)

The number of functions f from {1, 2, 3, ...., 20} onto {1, 2, 3, ...., 20} such that f(k) is a multiple of 3,
whenever k is a multiple of 4, is :

A. 6^{5} $$ \times $$ (15)!
B. 5^{6} $$ \times $$ 15
C. (15)! $$ \times $$ 6!
D. 5! $$ \times $$ 6!

**Answer:** C

<details><summary>Solution</summary>

Given that $f(k)$ is a multiple of 3 whenever $k$ is a multiple of 4, we need to consider how to map elements from the domain {1, 2, 3, ..., 20} to the codomain {1, 2, 3, ..., 20} following this rule.

1. We first consider the subset of the domain that consists of multiples of 4: {4, 8, 12, 16, 20}. There are 5 elements in this subset.

2. We then consider the subset of the codomain that consists of multiples of 3: {3, 6, 9, 12, 15, 18}. There are 6 elements in this subset.

3. According to the given condition, each of the 5 multiples of 4 must be mapped to a multiple of 3. This can be done in ${ }^6C_5 \cdot 5! = 6!$ ways, considering that there are 6 options for each of the 5 multiples of 4 (each choice constitutes a combination), and we then consider the permutations of these 5 choices.

4. The remaining 15 elements in the domain (20 original elements minus the 5 multiples of 4) can be mapped onto the remaining 15 elements in the codomain (20 original elements minus the 6 multiples of 3, plus one multiple of 3 that has been assigned to a multiple of 4). This can be done in $15!$ ways.

So, combining these two cases, the total number of onto functions $f$ is $6! \times 15!$, which corresponds to option C.

</details>

---

### Q265. (JEE MAIN 2019 · medium)

Let a function f : (0, $$\infty $$) $$ \to $$ (0, $$\infty $$) be defined by f(x) = $$\left| {1 - {1 \over x}} \right|$$. Then f is :

A. not injective but it is surjective
B. neiter injective nor surjective
C. injective only
D. both injective as well as surjective

**Answer:** B

<details><summary>Solution</summary>

$$f\left( x \right) = \left| {1 - {1 \over x}} \right| = {{\left| {x - 1} \right|} \over x} = \left\{ {\matrix{
   {{{1 - x} \over x}} & {0 < x \le 1}  \cr 
   {{{x - 1} \over x}} & {x \ge 1}  \cr 

 } } \right.$$

![](https://imagex.cdn.examgoal.net/kjF2yS4h7fHdXQeXU/EppaImhGgkvKhT9ejkbkqtAcnrkMc/93t4OUmEGS8vWXXj1fqOL9/image.png)

$$ \Rightarrow $$  f(x) is not injective

but range of function is $$\left[ {0,\infty } \right)$$

**Remarks :**  If co-domain is $$\left[ {0,\infty } \right)$$, then f(x) will be surjective.

</details>

---

### Q266. (JEE MAIN 2019 · medium)

Let f_{k}(x) = $${1 \over k}\left( {{{\sin }^k}x + {{\cos }^k}x} \right)$$ for k = 1, 2, 3, ... Then for all x $$ \in $$ R, the value of f_{4}(x) $$-$$ f_{6}(x) is equal to

A. $${1 \over 4}$$
B. $${5 \over {12}}$$
C. $${{ - 1} \over {12}}$$
D. $${1 \over {12}}$$

**Answer:** D

<details><summary>Solution</summary>

f_{4}(x) $$-$$ f_{6}(x)

=  $${1 \over 4}$$ (sin^{4} x + cos^{4} x) $$-$$ $${1 \over 6}$$ (sin^{6} x + cos^{6} x)

= $${1 \over 4}$$ (1$$-$$ $${1 \over 2}$$ sin^{2} 2x) $$-$$ $${1 \over 6}$$  (1 $$-$$ $${3 \over 4}$$ sin^{2} 2x) = $${1 \over 12}$$

</details>

---

### Q267. (JEE MAIN 2019 · medium)

Let f : R $$ \to $$ R be defined by f(x) = $${x \over {1 + {x^2}}},x \in R$$.   Then the range of f is  :

A. $$\left[ { - {1 \over 2},{1 \over 2}} \right]$$
B. $$R - \left[ { - {1 \over 2},{1 \over 2}} \right]$$
C. ($$-$$ 1, 1) $$-$$ {0}
D. R $$-$$ [$$-$$1, 1]

**Answer:** A

<details><summary>Solution</summary>

f(0)  = 0  &  f(x) is odd

Further, if x > 0 then

f(x) = $$f(x) = {1 \over {x + {1 \over x}}} \in \left( {0,{1 \over 2}} \right]$$

Hence,  $$f(x) \in \left[ { - {1 \over 2},{1 \over 2}} \right]$$

</details>

---

### Q268. (JEE MAIN 2019 · medium)

Let N be the set of natural numbers and two functions f and g be defined as f, g : N $$ \to $$ N such that

f(n) = $$\left\{ {\matrix{
   {{{n + 1} \over 2};} & {if\,\,n\,\,is\,\,odd}  \cr 
   {{n \over 2};} & {if\,\,n\,\,is\,\,even}  \cr 

 } \,\,} \right.$$; 

      and g(n) = n $$-$$($$-$$ 1)^{n}. 

Then fog is -

A. neither one-one nor onto
B. onto but not one-one
C. both one-one and onto
D. one-one but not onto

**Answer:** B

<details><summary>Solution</summary>

f(x) = $$\left\{ {\matrix{
   {{{n + 1} \over 2};} & {if\,\,n\,\,is\,\,odd}  \cr 
   {{n \over 2};} & {if\,\,n\,\,is\,\,even}  \cr 

 } \,\,} \right.$$; 

g(x) = n $$-$$ ($$-$$ 1)^{n} $$\left\{ {\matrix{
   {n + 1;\,\,\,\,n\,\,is\,\,odd}  \cr 
   {n - 1;\,\,\,\,n\,\,is\,\,even}  \cr 

 } } \right.$$

f(g(n)) = $$\left\{ {\matrix{
   {{n \over 2};\,\,\,\,n\,\,is\,\,even}  \cr 
   {{{n + 1} \over 2};\,\,\,\,n\,\,is\,\,odd}  \cr 

 } } \right.$$

$$ \therefore $$  many one but onto

</details>

---

### Q269. (JEE MAIN 2019 · medium)

Let A = {x $$ \in $$ **R** : x is not a positive integer}.

Define a function $$f$$ : A $$ \to $$  **R**   as  $$f(x)$$ = $${{2x} \over {x - 1}}$$,

then $$f$$ is :

A. not injective
B. neither injective nor surjective
C. surjective but not injective
D. injective but not surjective

**Answer:** D

<details><summary>Solution</summary>

f(x) = $${{2x} \over {x - 1}}$$

f(x) = 2 + $${2 \over {x - 1}}$$

f'(x) = $$-$$ $${2 \over {{{\left( {x - 1} \right)}^2}}}$$ < 0 $$\forall $$ x $$ \in $$ R

Hence f(x) is strictly decreasing 

So, f(x) is one-one

**Range : ** Let y = $${{2x} \over {x - 1}}$$

xy $$-$$ y = 2x

$$ \Rightarrow $$  x(y $$-$$ 2) = y

$$ \Rightarrow $$  x = $${y \over {y - 2}}$$

given that x $$ \in $$ R  : x is not a +ve integer

$$ \therefore $$  $${y \over {y - 2}} \ne $$ N    (N $$ \to $$ Natural number)

$$ \Rightarrow $$  y $$ \ne $$ Ny $$-$$ 2N

$$ \Rightarrow $$  y $$ \ne $$ $${{2N} \over {N - 1}}$$

So range $$ \notin $$ R (in to function)

</details>

---

### Q270. (JEE MAIN 2019 · medium)

For $$x \in R - \left\{ {0,1} \right\}$$, Let  f_{1}(x) = $$1\over x$$, f_{2} (x) = 1 – x 

and f_{3} (x) = $$1 \over {1 - x}$$
 be three given

 functions. If a function, J(x) satisfies 

(f_{2} o J o f_{1}) (x) = f_{3} (x)  then J(x) is equal to :

A. f_{1} (x)
B. $$1 \over x$$ f_{3} (x)
C. f_{2} (x)
D. f_{3} (x)

**Answer:** D

<details><summary>Solution</summary>

Given, 

f_{1}(x) = $${1 \over x}$$

f_{2}(x) = 1 $$-$$ x

f_{3}(x) = $${1 \over {1 - x}}$$

(f_{2} $$ \cdot $$ J $$ \cdot $$ f_{1}) (x) = f_{3}(x)

$$ \Rightarrow $$   f_{2} {J(f_{1}(x))} = f_{3}(x)

$$ \Rightarrow $$   f_{2}{J ($${1 \over x}$$)} = $${1 \over {1 - x}}$$

$$ \Rightarrow $$   1 $$-$$ J($${1 \over x}$$) = $${1 \over {1 - x}}$$

$$ \Rightarrow $$  J($${{1 \over x}}$$) = 1 $$-$$ $${{1 \over {1 - x}}}$$

$$ \Rightarrow $$   J ($${{1 \over { x}}}$$) = $${{ - x} \over {1 - x}}$$ = $${x \over {x - 1}}$$

Put x inplace of $${1 \over x}$$

$$ \therefore $$   J(x) = $${{{1 \over x}} \over {{1 \over x} - 1}}$$

= $${1 \over {1 - x}} = {f_3}\left( x \right)$$

</details>

---

### Q271. (JEE MAIN 2018 · medium)

Let **N** denote the set of all natural numbers. Define two binary relations on **N** as _{R} = {(x, y) $$ \in $$ **N $$ \times $$ N** : 2x + y = 10} and R_{2} = {(x, y) $$ \in $$ **N $$ \times $$ N**  :  x  +  2y = 10}. Then :

A. Range of R_{1} is {2, 4, 8).
B. Range of R_{2} is {1, 2, 3, 4}.
C. Both R_{1} and R_{2} are symmetric relations.
D. Both R_{1} and R_{2} are transitive relations.

**Answer:** B

<details><summary>Solution</summary>

For R_{1}; 2x + y = 10 and x, y $$ \in $$ N possible values for x and y are : 

x = 1, y = 8    i.e.   (1, 8);

x = 2, y = 6    i.e    (2, 6);

x = 3, y = 4    i.e    (3, 4);

x = 4, y = 2    i.e    (4, 2) 

$$\therefore\,\,\,$$ R_{1} = { (1, 8), (2, 6), (3, 4), (4, 2) }

$$\therefore\,\,\,$$ Range of R_{1} is {2, 4, 6, 8}

R_{1} is not symmetric.

R_{1} is not transitive also as 

(3, 4), (4, 2) $$ \in $$ R , but (3, 2) $$ \notin $$ R_{1}

For R_{2} : x + 2y = 10 and x, y $$ \in $$ N

Possible values of x, and y are : 

x = 8, y= 1    i.e    (8, 1)

x = 6, y = 2    i.e    (6, 2)

x = 4, y = 3    i.e    (4, 3) and

x = 2, y = 4    i.e    (2, 4)

$$\therefore\,\,\,$$ R_{2} = {(8, 1) (6, 2) (4, 3) (2, 4)}

$$\therefore\,\,\,$$ Range of R_{2} = $$\left\{ {1,2,3,4} \right\}$$

R_{2} is not symmetric and transitive

</details>

---

### Q272. (JEE MAIN 2018 · medium)

Two sets A and B are as under :

A = {($$a$$, b) $$ \in $$ R $$ \times $$ R : |$$a$$ - 5| < 1 and |b - 5| < 1};

B = {($$a$$, b) $$ \in $$ R $$ \times $$ R : 4($$a$$ - 6)^{2} + 9(b - 5)^{2} $$ \le $$ 36 };

Then

A. neither A $$ \subset $$ B nor B $$ \subset $$ A
B. B $$ \subset $$ A
C. A $$ \subset $$ B
D. A $$ \cap $$ B = $$\phi $$ ( an empty set )

**Answer:** C

<details><summary>Solution</summary>

Given,  

$$4{\left( {a - 6} \right)^2} + 9{\left( {b - 5} \right)^2} \le 36$$

Let $$a - 6 = x$$ and $$b - 5 = y$$

$$\therefore\,\,\,\,$$ $$4{x^2} + 9{y^2} \le 36$$

$$ \Rightarrow \,\,\,\,{{{x^2}} \over 9} + {{{y^2}} \over 4} \le 1$$

This is a equation of ellipse. 

This ellipse will look like this,

![](https://imagex.cdn.examgoal.net/BAsjkETcF2jxMTrbr/QCMXDUwQjCBw21r2nvYWUmnf0AR7U/g21njiDFem5pmRR0sw47JN/image.png)

According to set A, 

$$\left| {a - 5} \right| < 1$$

as $$a - 6 = x$$ then $$a - 5 = x + 1$$

$$\therefore\,\,\,$$ $$\left| {x + 1} \right| < 1$$

$$ \Rightarrow \,\,\, - 1 < x + 1 < 1$$

$$ \Rightarrow \,\,\, - 2 < x < 0$$

$$\left| {b - 5} \right| < 1$$

as $$b - 5 = y$$ 

$$\therefore\,\,\,$$ $$\left| y \right| < 1$$

$$ \Rightarrow \,\,\,\, - 1 < y < 1$$

This will look like this, 

![](https://imagex.cdn.examgoal.net/evFbo30mmyfN0mox1/dYedKgRTsDFN6LLTvtni78lXfKitT/ggrIE3XGUBi1FkRoXrmQbv/image.png)

By combining both those graphs it will look like this,

![](https://imagex.cdn.examgoal.net/FRBgOH7AnWQ0x7xeC/DhDBLttPjGT4OZ2XjjMe7W7pY4jBV/6UA2E1DEJr67u3ZFN8cQ4z/image.png)

To check entire set A is inside of B or not put any paint of set A on the equation $${{{x^2}} \over 9} + {{{y^2}} \over 4} \le 1$$ and  if this inequality satisfies, then it is inside B. 

By looking at the graph you can surely say  (0, 1)  or (0, $$-$$1) inside the graph. But to check point ($$-2$$, 1) or ($$-$$2, $$-$$1) is inside of the ellipse or not, put on the $${{{x^2}} \over 9} + {{{y^2}} \over 4} \le 1.$$ 

Putting ($$-$$2, 1) on the inequality, 

LHS $$ = {{\left( { - 2} \right){}^2} \over 9} + {{{1^2}} \over 4}$$ 

$$ = {4 \over 9} + {1 \over 4}$$ 

$$ = {{25} \over {36}} < 1$$ 

$$\therefore\,\,\,$$ Inequality holds.

So,  $$\left( { - 2,1} \right)$$ is inside the ellipse. 

Similarly by checking we can see $$\left( { - 2, - 1} \right)$$ is also inside the ellipse. 

Hence,  we can say entire set A is inside of the set B. 

$$\therefore\,\,\,\,$$ A $$ \subset $$ B

</details>

---

### Q273. (JEE MAIN 2018 · easy)

Consider the following two binary relations on the set A = {a, b, c} : 

R_{1} = {(c, a), (b, b), (a, c), (c, c), (b, c), (a, a)} and 

R_{2} = {(a, b), (b, a), (c, c), (c, a), (a, a), (b, b), (a, c)}. 

Then :

A. both R_{1} and R_{2} are not symmetric.
B. R_{1} is not symmetric but it is transitive.
C. R_{2} is symmetric but it is not transitive.
D. both R_{1} and R_{2} are transitive.

**Answer:** C

<details><summary>Solution</summary>

Here both R_{1} and R_{2} are symmetric as for any (x, y) $$ \in $$ R_{1}, we have (y, x) $$ \in $$ R_{1} and similarly for any (x, y) $$ \in $$ R_{2},  we have (y, x) $$ \in $$ R_{2}

In R_{1}, (b, c) $$ \in $$ R_{1}, (c, a) $$ \in $$ R_{1} but (b,a) $$ \notin $$ R_{1}

Similarly in R_{2}, (b, a) $$ \in $$ R_{2}, (a, c) $$ \in $$ R_{2} but (b, c) $$ \notin $$ R_{2}

$$ \therefore $$ R_{1} and R_{2} are not transitive.

</details>

---

### Q274. (JEE MAIN 2018 · medium)

Let  f : A $$ \to $$ B be a function defined as f(x) = $${{x - 1} \over {x - 2}},$$ Where A = **R** $$-$$ {2} and B = **R** $$-$$ {1}.  Then   f   is  :

A. invertible and  $${f^{ - 1}}(y) = $$ $${{3y - 1} \over {y - 1}}$$
B. invertible and $${f^{ - 1}}\left( y \right) = {{2y - 1} \over {y - 1}}$$
C. invertible and $${f^{ - 1}}\left( y \right) = {{2y + 1} \over {y - 1}}$$
D. not invertible

**Answer:** B

<details><summary>Solution</summary>

Assume,

y = f(x)

$$ \Rightarrow $$ y = $${{x - 1} \over {x - 2}}$$

$$ \Rightarrow $$ yx - 2y = x - 1

$$ \Rightarrow $$ (y - 1)x = 2y - 1

$$ \Rightarrow $$ x = $${{2y - 1} \over {y - 1}}$$ = f^{ -1}(y)

As on the given domain the function is invertible and its inverse can be computed as shown above.

</details>

---

### Q275. (JEE ADVANCED 2018 · medium)

Let X be a set with exactly 5 elements and Y be a set with exactly 7 elements. If $$\alpha $$ is the number of one-one functions from X to Y and $$\beta $$ is the number of onto functions from Y to X, then the value of $${1 \over {5!}}(\beta  - \alpha )$$ is ..................


**Answer:** 119

<details><summary>Solution</summary>

Given, X has exactly 5 elements and Y has exactly 7 elements.

$$ \therefore $$ n(X) = 5

and n(Y) = 7

Now, number of one-one functions from X to Y is

$$\alpha  = {}^7{P_5} = {}^7{C_5} \times 5!$$

Number of onto functions from Y to X is $$\beta $$

![](https://app-content.cdn.examgoal.net/image/1kx12yufz/e73a4071-db37-4777-aa93-746f250f3bb0/5bc1c2f0-5a19-11ec-9197-413c7acc42fc/file-1kx12yug0.png)
1, 1, 1, 1, 3 or 1, 1, 1, 2, 2

$$ \therefore $$ $$\beta  = {{7!} \over {3!4!}} \times 5! + {{7!} \over {{{(2!)}^3}3!}} \times 5!$$

$$ = ({}^7{C_3} + 3{}^7{C_3})5! = 4 \times {}^7{C_3} \times 5!$$

$$ \therefore $$ $${{\beta  - \alpha } \over {5!}} = {{(4 \times {}^7{C_3} - {}^7{C_5})5!} \over {5!}}$$

$$ = 4 \times 35 - 21 = 140 - 21 = 119$$

</details>

---

### Q276. (JEE ADVANCED 2018 · hard)

Let $${E_1} = \left\{ {x \in R:x \ne 1\,and\,{x \over {x - 1}} > 0} \right\}$$ and 

$${E_2} = \left\{ \matrix{
  x \in {E_1}:{\sin ^{ - 1}}\left( {{{\log }_e}\left( {{x \over {x - 1}}} \right)} \right) \hfill \cr 
  is\,a\,real\,number \hfill \cr}  \right\}$$ 

(Here, the inverse trigonometric function $${\sin ^{ - 1}}$$ x assumes values in $$\left[ { - {\pi  \over 2},{\pi  \over 2}} \right]$$.).

Let f : E_{1} $$ \to $$ R be the function defined by f(x) = $${{{\log }_e}\left( {{x \over {x - 1}}} \right)}$$ and g : E_{2} $$ \to $$ R be the function defined by g(x) = $${\sin ^{ - 1}}\left( {{{\log }_e}\left( {{x \over {x - 1}}} \right)} \right)$$.

 
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        th {
            background-color: blue;
            color: white;
            border: 1px solid black;
            padding: 10px;
        }
        td {
            border: 1px solid black;
            padding: 10px;
            text-align: left;
        }
    

    
        LIST-I
        LIST-II
    
    
        P. The range of $f$ is
        1. $\left( -\infty, \frac{1}{1-e} \right] \cup \left[ \frac{e}{e-1}, \infty \right)$
    
    
        Q. The range of $g$ contains
        2. $(0, 1)$
    
    
        R. The domain of $f$ contains
        3. $\left[ -\frac{1}{2}, \frac{1}{2} \right]$
    
    
        S. The domain of $g$ is
        4. $(-\infty, 0) \cup (0, \infty)$
    
    
        
        5. $\left( -\infty, \frac{e}{e-1} \right)$
    
    
        
        6. $(-\infty, 0) \cup \left( \frac{1}{2}, \frac{e}{e-1} \right]$
    
The correct option is :

A. P $$ \to $$ 4; Q $$ \to $$ 2; R $$ \to $$ 1 ; S $$ \to $$ 1
B. P $$ \to $$ 3; Q $$ \to $$ 3; R $$ \to $$ 6 ; S $$ \to $$ 5
C. P $$ \to $$ 4; Q $$ \to $$ 2; R $$ \to $$ 1 ; S $$ \to $$ 6
D. P $$ \to $$ 4; Q $$ \to $$ 3; R $$ \to $$ 6 ; S $$ \to $$ 5

**Answer:** A

<details><summary>Solution</summary>

We have,

$${E_1} = \left\{ {x \in R:x \ne 1\,and\,{x \over {x - 1}} > 0} \right\}$$

$$ \therefore $$ $${E_1} = {x \over {x - 1}} > 0$$

![](https://app-content.cdn.examgoal.net/image/1kx13g6z5/53a65f35-0d64-4508-a121-2823b8ac232b/3e317c10-5a1b-11ec-9197-413c7acc42fc/file-1kx13g6z6.png)

$${E_1} = x \in ( - \infty ,0) \cup (1,\infty )$$

and $${E_2} = \left\{ \matrix{
  x \in {E_1}:{\sin ^{ - 1}}\left( {{{\log }_e}\left( {{x \over {x - 1}}} \right)} \right) \hfill \cr 
  is\,a\,real\,number \hfill \cr}  \right\}$$

$${E_2} =  - 1 \le {\log _e}{x \over {x - 1}} \le 1$$

$$ \Rightarrow {e^{ - 1}} \le {x \over {x - 1}} \le e$$

Now, $${x \over {x - 1}} \ge {e^{ - 1}} \Rightarrow {x \over {x - 1}} - {1 \over e} \ge 0$$

$$ \Rightarrow {{ex - x + 1} \over {e(x - 1)}} \ge 0 \Rightarrow {{x(e - 1) + 1} \over {(x - 1)e}} \ge 0$$

![](https://app-content.cdn.examgoal.net/image/1kx13h996/f0f207a7-81ec-4124-8a83-1f50a710db54/5bc337a0-5a1b-11ec-9197-413c7acc42fc/file-1kx13h997.png)

$$ \Rightarrow x \in \left( { - \infty ,\,{1 \over {1 - e}}} \right) \cup (1,\infty )$$

Also, $${x \over {x - 1}} \le e$$

$$ \Rightarrow {{(e - 1)x - e} \over {x - 1}} \ge 0$$

![](https://app-content.cdn.examgoal.net/image/1kx13iisa/63110af1-7566-42aa-b0fc-b795326bccb6/7eef1fa0-5a1b-11ec-9197-413c7acc42fc/file-1kx13iisb.png)

$$ \Rightarrow x \in ( - \infty ,\,1) \cup \left[ {{e \over {e - 1}},\infty } \right)$$

So, $${E_2} = \left( { - \infty ,\,{1 \over {1 - e}}} \right] \cup \left[ {{e \over {e - 1}},\,\infty } \right)$$

$$ \therefore $$ The domain of f and g are

$$\left( { - \infty ,\,{1 \over {1 - e}}} \right] \cup \left[ {{e \over {e - 1}},\,\infty } \right)$$

and Range of $${x \over {x - 1}}$$ is R^{+} $$-$$ {1}

$$ \Rightarrow $$ Range of f is R $$-$$ {0} or ($$-$$$$\infty $$, 0) $$ \cup $$ (0, $$\infty $$)

Range of g is $$\left[ { - {\pi  \over 2},{\pi  \over 2}} \right] - \{ 0\} $$ or $$\left[ { - {\pi  \over 2},0} \right) \cup \left( {0,{\pi  \over 2}} \right]$$

Now, P $$ \to $$ 4, Q $$ \to $$ 2, R $$ \to $$ 1, S $$ \to $$ 1

Hence, option (a) is correct answer.

</details>

---

### Q277. (JEE MAIN 2017 · medium)

The function f : **N** $$ \to $$ **N** defined by f (x) = x $$-$$ 5 $$\left[ {{x \over 5}} \right],$$ Where **N** is the set of natural numbers and [x] denotes the greatest integer less than or equal to x, is :

A. one-one and onto
B. one-one but not onto.
C. onto but not one-one.
D. neither one-one nor onto.

**Answer:** D

<details><summary>Solution</summary>

f(1) = 1 - 5$$\left[ {{1 \over 5}} \right]$$ = 1

f(6) = 6 - 5$$\left[ {{6 \over 5}} \right]$$ = 1

So, this function is many to one.

f(10) = 10 - 5$$\left[ {{10 \over 5}} \right]$$ = 0 which is not present in the set of natural numbers.

So this function is neither one-one nor onto.

</details>

---

### Q278. (JEE MAIN 2017 · easy)

Let f(x) = 2^{10}.x + 1 and g(x)=3^{10}.x $$-$$ 1. If (fog) (x) = x,  then x is equal to :

A. $${{{3^{10}} - 1} \over {{3^{10}} - {2^{ - 10}}}}$$
B. $${{{2^{10}} - 1} \over {{2^{10}} - {3^{ - 10}}}}$$
C. $${{1 - {3^{ - 10}}} \over {{2^{10}} - {3^{ - 10}}}}$$
D. $${{1 - {2^{ - 10}}} \over {{3^{10}} - {2^{ - 10}}}}$$

**Answer:** D

<details><summary>Solution</summary>

(fog) (x)   =   x 

$$ \Rightarrow $$$$\,\,\,$$ f (g(x))   =   x

$$ \Rightarrow $$$$\,\,\,$$ f (3^{10}. x $$-$$ 1)   =   x    [ as    g(x) = 3^{10}. x $$-$$ 1]

$$ \Rightarrow $$$$\,\,\,$$ 2^{10} . (3^{10} . x $$-$$ 1) + 1   =   x

$$ \Rightarrow $$$$\,\,\,$$ 3^{10} . x $$-$$ 1 + 2^{$$-$$10}   =   x . 2^{$$-$$10}   [dividing by 2^{10}]

$$ \Rightarrow $$$$\,\,\,$$3^{10} . x $$-$$ 2^{$$-$$10} . x   =   1 $$-$$ 2^{$$-$$10}

$$ \Rightarrow $$$$\,\,\,$$ x (3^{10} $$-$$ 2^{$$-$$ 10})   =   1$$-$$ 2^{$$-$$10}

$$ \Rightarrow $$ $$\,\,\,$$ x = $${{1 - {2^{ - 10}}} \over {{3^{10}} - {2^{ - 10}}}}$$

</details>

---

### Q279. (JEE MAIN 2017 · medium)

Let $$a$$, b, c $$ \in R$$. If $$f$$(x) = ax^{2} + bx + c is such that

$$a$$ + b + c = 3 and $$f$$(x + y) = $$f$$(x) + $$f$$(y) + xy, $$\forall x,y \in R,$$

then $$\sum\limits_{n = 1}^{10} {f(n)} $$ is equal to

A. 165
B. 190
C. 255
D. 330

**Answer:** D

<details><summary>Solution</summary>

f(x) = ax^{2} + bx + c

f(1) = a + b + c = 3 $$ \Rightarrow $$ f (1) = 3

Now f(x + y) = f(x) + f(y) + xy ...(1)

Put x = y = 1 in eqn (1)

f(2) = f(1) + f(1) + 1

= 2f(1) + 1

$$ \Rightarrow $$ f(2) = 7

Similarly f(3) = 12

f(4) = 18

$$\sum\limits_{n = 1}^{10} {f(n)} $$ = 3 + 7 + 12 + 18 + 25 + 33 + 42 + 52 + 63 + 75 = 330

</details>

---

### Q280. (JEE MAIN 2017 · medium)

The function $$f:R \to \left[ { - {1 \over 2},{1 \over 2}} \right]$$ defined as

$$f\left( x \right) = {x \over {1 + {x^2}}}$$, is

A. invertible
B. injective but not surjective.
C. surjective but not injective
D. neither injective nor surjective.

**Answer:** C

<details><summary>Solution</summary>

$$f\left( x \right) = {x \over {1 + {x^2}}}$$

$$ \therefore $$ $$f\left( {{1 \over x}} \right) = {{{1 \over x}} \over {1 + {1 \over {{x^2}}}}} = {x \over {1 + {x^2}}} = f\left( x \right)$$

$$ \therefore $$ f(x) is many-one function.

Now let y = f(x) = $${x \over {1 + {x^2}}}$$

$$ \Rightarrow $$ y + x^{2}y = x

$$ \Rightarrow $$ yx  - x + y = 0

As x $$ \in $$ R

$$ \therefore $$ (-1)^{2} - 4(y)(y) $$ \ge $$ 0

$$ \Rightarrow $$ 1 - 4y^{2} $$ \ge $$ 0

$$ \Rightarrow $$ y $$ \in $$ $$\left[ { - {1 \over 2},{1 \over 2}} \right]$$

$$ \therefore $$ Range = Codomain = $$\left[ { - {1 \over 2},{1 \over 2}} \right]$$

So, f(x) is surjective.

$$ \therefore $$ f(x) is surjective but not injective

</details>

---

### Q281. (JEE ADVANCED 2017 · easy)

Let S = {1, 2, 3, .........., 9}. For k = 1, 2, .........., 5, let N_{k} be the number of subsets of S, each containing five elements out of which exactly k are odd. Then N_{1} + N_{2} + N_{3} + N_{4} + N_{5} =

A. 210
B. 252
C. 126
D. 125

**Answer:** C

<details><summary>Solution</summary>

$${N_i} = {}^5{C_k} \times {}^4{C_{5 - k}}$$

$$\eqalign{
  & {N_1} = 5 \times 1  \cr 
  & {N_2} = 10 \times 4  \cr 
  & {N_3} = 10 \times 6  \cr 
  & {N_4} = 5 \times 4  \cr 
  & {N_5} = 1  \cr 
  & {N_1} + {N_2} + {N_3} + {N_4} + {N_5} = 126 \cr} $$

</details>

---

### Q282. (JEE MAIN 2016 · easy)

Let P = {$$\theta $$ : sin$$\theta $$  $$-$$ cos$$\theta $$ = $$\sqrt 2 \,\cos \theta $$} 

and Q = {$$\theta $$ : sin$$\theta $$ + cos$$\theta $$ = $$\sqrt 2 \,\sin \theta $$} be two sets. Then

A. P $$ \subset $$ Q and Q $$-$$ P $$ \ne $$ $$\phi $$
B. Q $$ \not\subset $$ P
C. P $$ \not\subset $$ Q
D. P = Q

**Answer:** D

<details><summary>Solution</summary>

Given,

sin$$\theta $$ $$-$$ cos$$\theta $$ = $$\sqrt 2 $$cos$$\theta $$

$$ \Rightarrow $$   sin$$\theta $$  = $$\left( {\sqrt 2  + 1} \right)$$cos$$\theta $$

$$ \Rightarrow $$   sin$$\theta $$ = $${{2 - 1} \over {\sqrt 2  - 1}}$$cos$$\theta $$

$$ \Rightarrow $$   $$\left( {\sqrt 2  - 1} \right)$$sin$$\theta $$ = cos$$\theta $$      . . . (1)

This is for set P.

sin$$\theta $$ + cos$$\theta $$ = $${\sqrt 2 }$$sin$$\theta $$

$$ \Rightarrow $$   cos$$\theta $$ = $$\left( {\sqrt 2  - 1} \right)$$sin$$\theta $$      . . . .(2)

This is from set Q.

So,   P = Q

</details>

---

### Q283. (JEE MAIN 2016 · medium)

For x $$ \in $$ **R**, x $$ \ne $$ 0, Let f_{0}(x) = $${1 \over {1 - x}}$$ and 

f_{n+1} (x) = f_{0}(f_{n}(x)),  n = 0, 1, 2, . . . . 

Then the value of f_{100}_{}(3) + f_{1}$$\left( {{2 \over 3}} \right)$$ + f_{2}$$\left( {{3 \over 2}} \right)$$ is equal to :

A. $${8 \over 3}$$
B. $${5 \over 3}$$
C. $${4 \over 3}$$
D. $${1 \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

As   f_{n+1}(x) = f_{0}(f_{n}(x))

$$ \therefore $$   f_{1}(x) = f_{0+1}(x) = f_{0}(f_{0}(x)) = $${1 \over {1 - {1 \over {1 - x}}}}$$ = $${{x - 1} \over x}$$

f_{2}(x) = f_{1+1}(x)  = f_{0}(f_{1}(x)) =  $${1 \over {1 - {{x - 1} \over x}}}$$ = x

f_{3}(x) = f_{2+1}(x) = f_{0}(f_{2}(x)) = $${1 \over {1 - x}}$$

f_{4}(x) = f_{3+1}(x) = f_{0}(f_{3}(x)) = $${1 \over {1 - {1 \over {1 - x}}}}$$ = $${{x - 1} \over x}$$

$$ \therefore $$ f_{0}(x) = f_{3}(x) = f_{6}(x) = . . . . .  = $${1 \over {1 - x}}$$

f_{1}(x) = f_{4}(x) = f_{7}(x) =  . . . . . .= $${{x - 1} \over x}$$

f_{2}(x) = f_{5}(x) = f_{8}(x) = . . . . . .  = x

So, f_{100}(3) = $${{3 - 1} \over 3}$$ = $${2 \over 3}$$

f_{1}$$\left( {{2 \over 3}} \right)$$ = $${{{2 \over 3} - 1} \over {{2 \over 3}}}$$ = $$-$$ $${1 \over 2}$$

f_{2}$$\left( {{3 \over 2}} \right)$$ = $${{3 \over 2}}$$

$$ \therefore $$    f_{100}(3) + f_{1}$$\left( {{2 \over 3}} \right)$$ + f_{2}$$\left( {{3 \over 2}} \right)$$

= $${2 \over 3}$$ $$-$$ $${1 \over 2}$$ + $${3 \over 2}$$

= $${5 \over 3}$$

</details>

---

### Q284. (JEE MAIN 2016 · medium)

If $f(x)+2 f\left(\frac{1}{x}\right)=3 x, x \neq 0$, and $\mathrm{S}=\{x \in \mathbf{R}: f(x)=f(-x)\}$; then $\mathrm{S}:$

A. is an empty set.
B. contains exactly one element.
C. contains exactly two elements.
D. contains more than two elements.

**Answer:** C

<details><summary>Solution</summary>

We have, $f(x)+2 f\left(\frac{1}{x}\right)=3 x, \quad x \neq 0$
  $\ldots$ (i)

On replacing $x$ by $\frac{1}{x}$ in the above equation, we get

$$
\begin{aligned}
& f\left(\frac{1}{x}\right)+2 f(x) =\frac{3}{x} \\\\
\Rightarrow & \,\, 2 f(x)+f\left(\frac{1}{x}\right) =\frac{3}{x} \,\,\,\,\,...(ii)
\end{aligned}
$$

On multiplying Eq. (ii) by 2, we get

$$
4 f(x)+2 f\left(\frac{1}{x}\right)=\frac{6}{x}\quad...(iii)
$$

and subtracting Eq. (i) from Eq. (iii), we get

$$[4 f(x)+2 f\left(\frac{1}{x}\right)] - [f(x)+2 f\left(\frac{1}{x}\right)]=\frac{6}{x} - 3x$$

$\Rightarrow {3 f(x)=\frac{6}{x}-3 x}$

$\Rightarrow f(x)=\frac{2}{x}-x$

Now, consider $\quad f(x)=f(-x)$

$$
\begin{aligned}
&\Rightarrow \frac{2}{x}-x =-\frac{2}{x}+x \\\\
&\Rightarrow \frac{4}{x} =2 x \\\\
&\Rightarrow 2 x^2 =4 \\\\
&\Rightarrow x^2 =2 \\\\
&\Rightarrow x =\pm \sqrt{2}
\end{aligned}
$$

Hence, $S$ contains exactly two elements.

</details>

---

### Q285. (JEE MAIN 2015 · medium)

Let A and B be two sets containing four and
two elements respectively. Then, the number
of subsets of the set A $\times$ B , each having atleast
three elements are

A. 219
B. 256
C. 275
D. 510

**Answer:** A

<details><summary>Solution</summary>

Given,

$$
\begin{aligned}
&n(A)=4, n(B) =2 \\\\
&\Rightarrow n(A \times B) =8
\end{aligned}
$$

Total number of subsets of set $(A \times B)=2^8$

Number of subsets of set $A \times B$ having no element (i.e. $\phi)=1$

Number of subsets of set $A \times B$ having one element $={ }^8 C_1$

Number of subsets of set $A \times B$ having two elements $={ }^8 C_2$

$\therefore$ Number of subsets having atleast three elements

$$
\begin{aligned}
&=2^8-\left(1+{ }^8 C_1+{ }^8 C_2\right) \\\\
&=2^8-1-8-28 \\\\
&=2^8-37 \\\\
&=256-37=219
\end{aligned}
$$

</details>

---

### Q286. (JEE ADVANCED 2015 · medium)

Let $$f(x) = \sin \left( {{\pi  \over 6}\sin \left( {{\pi  \over 2}\sin x} \right)} \right)$$ for all $$x \in R$$ and g(x) = $${{\pi  \over 2}\sin x}$$ for all x$$\in$$R. Let $$(f \circ g)(x)$$ denote f(g(x)) and $$(g \circ f)(x)$$ denote g(f(x)). Then which of the following is/are true?

A. Range of f is $$\left[ { - {1 \over 2},{1 \over 2}} \right]$$.
B. Range of f $$\circ$$ g is $$\left[ { - {1 \over 2},{1 \over 2}} \right]$$.
C. $$\mathop {\lim }\limits_{x \to 0} {{f(x)} \over {g(x)}} = {\pi  \over 6}$$.
D. There is an x$$\in$$R such that (g $$\circ$$ f)(x) = 1.

**Answer:** A

<details><summary>Solution</summary>

(a) $$f(x) = \sin \left[ {{\pi  \over 6}\sin \left( {{\pi  \over 2}\sin x} \right)} \right],\,x \in R$$

$$ = \sin \left( {{\pi  \over 6}\sin \theta } \right),\,\theta  \in \left[ { - {\pi  \over 2},{\pi  \over 2}} \right]$$,

where, $$\theta  = {\pi  \over 2}\sin x$$

$$ = \sin \alpha ,\alpha  \in \left[ { - {\pi  \over 6},{\pi  \over 6}} \right]$$,

where, $$\alpha  = {\pi  \over 6}\sin \theta $$

$$\therefore$$ $$f(x) \in \left[ { - {1 \over 2},{1 \over 2}} \right]$$

Hence, range of $$f(x) \in \left[ { - {1 \over 2},{1 \over 2}} \right]$$

So, option (a) is correct.

(b) $$f\{ g(x)\}  = f(t),t \in \left[ { - {\pi  \over 2},{\pi  \over 2}} \right]$$

$$ \Rightarrow f(t) \in \left[ { - {1 \over 2},{1 \over 2}} \right]$$

$$\therefore$$ Option (b) is correct.

(c) $$\mathop {\lim }\limits_{x \to 0} {{f(x)} \over {g(x)}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{\sin \left[ {{\pi  \over 6}\sin \left( {{\pi  \over 2}\sin x} \right)} \right]} \over {{\pi  \over 2}(\sin x)}}$$

$$ = \mathop {\lim }\limits_{x \to 0} {{\sin \left[ {{\pi  \over 6}\sin \left( {{\pi  \over 2}\sin x} \right)} \right]} \over {{\pi  \over 6}\sin \left( {{\pi  \over 2}\sin x} \right)}}\,.\,{{{\pi  \over 6}\sin \left( {{\pi  \over 2}\sin x} \right)} \over {\left( {{\pi  \over 2}\sin x} \right)}}$$

$$ = 1 \times {\pi  \over 6} \times 1 = {\pi  \over 6}$$

$$\therefore$$ Option (c) is correct.

(d) $$g\{ f(x)\}  = 1$$

$$ \Rightarrow {\pi  \over 2}\sin \{ f(x)\}  = 1$$

$$ \Rightarrow \sin \{ f(x)\}  = {2 \over \pi }$$ ..... (i)

But, $$f(x) \in \left[ { - {1 \over 2},{1 \over 2}} \right] \subset \left[ { - {\pi  \over 6},{\pi  \over 6}} \right]$$

$$\therefore$$ $$\sin \{ f(x)\}  \in \left[ { - {1 \over 2},{1 \over 2}} \right]$$ ..... (ii)

$$ \Rightarrow \sin \{ f(x)\}  \ne {2 \over \pi }$$, [from Eqs. (i) and (ii)]

i.e. No solution.

$$\therefore$$ Option (d) is not correct.

</details>

---

### Q287. (JEE ADVANCED 2014 · medium)

For every pair of continuous function f, g : [0, 1] $$\to$$ R such that max {f(x) : x $$\in$$ [0, 1]} = max {g(x) : x $$\in$$ [0, 1]}. The correct statement(s) is (are)

A. [f(c)]^{2} + 3f(c) = [g(c)]^{2} + 3g(c) for some c $$\in$$ [0, 1]
B. [f(c)]^{2} + f(c) = [g(c)]^{2} + 3g(c) for some c $$\in$$ [0, 1]
C. [f(c)]^{2} + 3f(c) = [g(c)]^{2} + g(c) for some c $$\in$$ [0, 1]
D. [f(c)]^{2} = [g(c)]^{2} for some c $$\in$$ [0, 1]

**Answer:** A

<details><summary>Solution</summary>

Suppose f(x) is maximum at c_{1} and g(x) is maximum at c_{2}. When f(x) is maximum g(x) may or may not be maximum.

 ![](https://app-content.cdn.examgoal.net/image/1kyamujkg/e90a5b07-0eb6-4233-9ca0-480b4cdee1d4/5fecd1f0-7326-11ec-8f4d-d3aaef3fbc03/file-1kyamujkh.png) 
Therefore, in the function h(x) = f(x) $$-$$ g(x), we get

$$h({c_1}) = f({c_1}) - g({c_1}) \ge 0$$ and $$h({c_2}) = f({c_2}) - g({c_2}) \ge 0$$.

Therefore, h(x) = 0 for some c $$\in$$ [0, 1].

 ![](https://app-content.cdn.examgoal.net/image/1kyamwdpa/0bf8a3b9-cc66-4ef8-a384-e2a1b52ca29c/930347e0-7326-11ec-8f4d-d3aaef3fbc03/file-1kyamwdpb.png) 
Therefore, $$h(c) = 0 \Rightarrow f(c) - g(c) = 0$$.

Therefore, $$f(c) = g(c)$$.

Option (a) $$ \Rightarrow {f^2}(c) - {g^2}(c) + 3[f(c) - g(c)] = 0$$ which is true from Eq. (i).

Option (d) $$ \Rightarrow {f^2}(c) - {g^2}(c) = 0$$ which is true from Eq. (i)

Now, if we take 

f(x) = 1 and g(x) = 1, $$\forall$$x $$\in$$[0, 1]

Option (b) and (c) does not hold. Hence, option (a) and (d) are correct.

</details>

---

### Q288. (JEE ADVANCED 2014 · easy)

Let $$f:\left( { - {\pi  \over 2},{\pi  \over 2}} \right) \to R$$ be given by $$f(x) = {[\log (\sec x + \tan x)]^3}$$. Then,

A. f(x) is an odd function
B. f(x) is a one-one function
C. f(x) is an onto function
D. f(x) is an even function

**Answer:** A

<details><summary>Solution</summary>

$$f:\left( { - {\pi  \over 2},{\pi  \over 2}} \right) \to R$$

$$f(x) = {[\log (\sec x + \tan x)]^3}$$

$$f( - x) = {[\log (\sec x - \tan x)]^3}$$

$$ = {\left[ {\log \left( {{{(\sec x - \tan x)(\sec x + \tan x)} \over {\sec x + \tan x}}} \right)} \right]^3}$$

$$ = {\left[ {\log \left( {{1 \over {\sec x + \tan x}}} \right)} \right]^3} = {[ - \log (\sec x + \tan x)]^3}$$

$$ =  - {[\log (\sec x + \tan x)]^3} =  - f(x)$$

$$\therefore$$ f is an odd function. (a) is correct and (d) is not correct.

Also, 

$$f'(x) = 3{[\log (\sec x + \tan x)]^2}\,.\,{{\sec x\tan x + {{\sec }^2}x} \over {\sec x + \tan x}}$$

$$ = 3\sec x{[\log (\sec x + \tan x)]^2} > 0\,\forall x \in \left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$

$$\therefore$$ f is increasing on $$\left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$

We know that strictly increasing function is one one. 

$$\therefore$$ f is one one

$$\therefore$$ (b) is correct.

$$(\sec x + \tan x) = \tan \left( {{\pi  \over 4} + {\pi  \over 2}} \right)$$

as $$x \in \left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$, then

$$0 < \tan \left( {{\pi  \over 4} + {\pi  \over 2}} \right) < \infty $$

$$0 < \sec x + \tan x < \infty $$

$$ \Rightarrow  - \infty  < \ln (\sec x + \tan x) < \infty $$

$$ - \infty  < {[\ln (\sec x + \tan x)]^3} < \infty $$

$$ \Rightarrow  - \infty  < f(x) < \infty $$

Range of f(x) is R and thus f(x) is an onto function.

$$\therefore$$ (c) is correct.

</details>

---

### Q289. (JEE ADVANCED 2014 · hard)

Let f_{1} : R $$ \to $$ R, f_{2} : [0, $$\infty $$) $$ \to $$ R, f_{3} : R $$ \to $$ R, and f_{4} : R $$ \to $$ [0, $$\infty $$) be defined by
$${f_1}\left( x \right) = \left\{ {\matrix{
   {\left| x \right|} & {if\,x < 0,}  \cr 
   {{e^x}} & {if\,x \ge 0;}  \cr 

 } } \right.$$

f_{2}(x) = x^{2} ;

$${f_3}\left( x \right) = \left\{ {\matrix{
   {\sin x} & {if\,x < 0,}  \cr 
   x & {if\,x \ge 0;}  \cr 

 } } \right.$$
and

$${f_4}\left( x \right) = \left\{ {\matrix{
   {{f_2}\left( {{f_1}\left( x \right)} \right)} & {if\,x < 0,}  \cr 
   {{f_2}\left( {{f_1}\left( x \right)} \right) - 1} & {if\,x \ge 0;}  \cr 

 } } \right.$$

![](https://app-content.cdn.examgoal.net/image/1l1aapt42/96cebc15-689f-448f-b4bc-df01b3c97581/94d70820-ae5b-11ec-a458-a14cb955046d/file-1l1aapt43.png)

A. P - 3, Q - 1, R - 4, S - 2
B. P - 1, Q - 3, R - 4, S - 2
C. P - 3, Q - 1, R - 2, S - 4
D. P - 1, Q - 3, R - 2, S - 4

**Answer:** D

<details><summary>Solution</summary>

$$\text { Given } f_2(x)=x^2 \text { for } x \in[0, \infty) \text { and co-domain } \mathrm{R} \text {. }$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzqpm23j/ad58fb7a-2ae6-4a1e-9b66-4741762b00f1/bac14af0-5881-11ef-898f-a10dcec80905/file-jaoe38c1lzqpm23k.png)

It is clear that $$f_2(x)$$ is continuous, differential and one-one but not onto because range of $$f_2(x)$$ is $$[0, \infty)$$ and given co-domain is R.

Hence $$S$$ match with 4.

Given, $$f_3(x)=\left\{\begin{array}{cc}\sin x, & \text { if } x<0 \\ x, & \text { if } x \geq 0\end{array}\right.$$. Domain of $$f_2(x)$$ is $$R$$ and co-domain $$R$$.

Draw the graph of $$f_3(x)$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzqpnygo/cf5db5bf-6baa-4ed1-9d0a-5efea957aa00/ef90bb80-5881-11ef-898f-a10dcec80905/file-jaoe38c1lzqpnygp.png)

Range of $$f_3(x) \in(-\infty, 1] \neq$$ co-domain of $$f_3(x)$$

So, $$f_3(x)$$ is not onto.

$$\because \sin x$$ is not one-one function for $$x \geq 0$$

$$\therefore f_3(x)$$ is not one-one function.

We know $$y=\sin x$$ and $$y=x$$ both are continuous in the given domain.

At $$\quad x=0$$

$$\begin{aligned}
\lim _{x \rightarrow 0^{+}} f_3(x) & =\lim _{x \rightarrow 0^{+}} \sin x=0 \\
\lim _{x \rightarrow 0^{-}} f_3(x) & =\lim _{x \rightarrow 0^{-}} x=0 \\
f_3(0) & =\sin 0=0 \\
\Rightarrow \lim _{x \rightarrow 0^{+}} f_3(x) & =\lim _{x \rightarrow 0^{-}} f_3(x)=f_3(0)
\end{aligned}$$

$$\therefore f_3(x)$$ is continuous for all $$x \in \mathrm{R}$$.

We know that $$y=\sin x$$ and $$y=x$$ both are differentiable in the given domain R.H.D at $$x=0$$ is

$$\lim _\limits{h \rightarrow 0} \frac{f_3(0+h)-f_3(0)}{h}=\lim _\limits{h \rightarrow 0} \frac{\sin h-0}{h}=1$$

L.H.D at $$x=0$$ is

$$\lim _\limits{h \rightarrow 0} \frac{f_3(0-h)-f_3(0)}{-h}=\lim _\limits{h \rightarrow 0} \frac{-h-0}{-h}=1$$

$$\Rightarrow$$ R.H.D $$=$$ L.H.D at $$x=0$$

$$\therefore f_3(x)$$ is differentiable for all $$x \in R$$.

Hence, Q match with 3.

Now, $$f_2{ }^{\circ} f_1(x)= \begin{cases}x^2, & x<0 \\ e^{2 x}, & x \geq 0\end{cases}$$

Draw the graph of $$y=f_2{ }^{\circ} f_1(x)$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzqq0ms7/c2791b71-34fd-4374-bd3b-15cb53ce986f/500ffd80-5883-11ef-898f-a10dcec80905/file-jaoe38c1lzqq0ms8.png)

It is clear that $$f_2{ }^{\circ} f_1(x)$$ is neither continuous nor one-one.

Hence, R match with 2.

Given, $$f_4: \mathrm{R} \rightarrow[0, \infty)$$ and

$$f_4(x)=\left\{\begin{array}{l}
f_2\left(f_1(x)\right), \text { if } x<0 \\
f_2\left(f_1(x)\right)-1, \text { if } x \geq 0
\end{array}\right.$$

Draw the graph of $$y=f_4(x)$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzqq2cz2/ae0518f9-7c65-4bb6-83cd-1ecf46fea833/801a44e0-5883-11ef-898f-a10dcec80905/file-jaoe38c1lzqq2cz3.png)

Range of $$f_4(x)=$$ co-domain of $$f_4(x)=[0, \infty)$$

$$\therefore \quad f_4(x)$$ is an onto function

$$f_4(x)$$ is continuous, on to but not one-one.

Hence, P match with 1.

Hint:

(i) If $$f(x)$$ is continuous at $$x=a$$, if and only if $$\lim _\limits{x \rightarrow a^{+}} f(x)=\lim _\limits{x \rightarrow a^{-}} f(x)=f(a)$$.

(ii) If $$f(x)$$ is differentiable at $$x=a$$ if and only if $$\lim _\limits{h \rightarrow 0} \frac{f(a+h)-f(a)}{h}=\lim _\limits{h \rightarrow 0} \frac{f(a-h)-f(a)}{-h}$$.

(iii) If Range of $$f(x)=\operatorname{co-domain}$$ of $$f(x)$$, then $$f(x)$$ is called an onto function.

(iv) If $$f\left(x_1\right)=f\left(x_2\right)$$ is possible only for $$x_1=x_2$$, then $$f(x)$$ is called an one-one function.

</details>

---

### Q290. (JEE MAIN 2012 · medium)

Let X = {1, 2, 3, 4, 5}. The number of different ordered pairs (Y, Z) that can be formed such that Y $$ \subseteq $$ X, Z $$ \subseteq $$ X and Y $$ \cap $$ Z is empty, is :

A. 3^{5}
B. 2^{5}
C. 5^{3}
D. 5^{2}

**Answer:** A

<details><summary>Solution</summary>

For any element x_{i} present in X, 4 cases arises while making subsets Y and Z.

**Case- 1 :** x_{i} $$ \in $$ Y, x_{i} $$ \in $$ Z $$ \Rightarrow $$ Y $$ \cap $$ Z $$ \ne $$ $$\phi $$

**Case- 2 :** x_{i} $$ \in $$ Y, x_{i} $$ \notin $$ Z $$ \Rightarrow $$ Y $$ \cap $$ Z = $$\phi $$

**Case- 3 :** x_{i} $$ \notin $$ Y, x_{i} $$ \in $$ Z $$ \Rightarrow $$ Y $$ \cap $$ Z = $$\phi $$

**Case- 4 :** x_{i} $$ \notin $$ Y, x_{i} $$ \notin $$ Z $$ \Rightarrow $$ Y $$ \cap $$ Z = $$\phi $$

$$ \therefore $$ For every element, number of ways = 3 for which Y $$ \cap $$ Z = $$\phi $$

$$ \Rightarrow $$ Total ways = 3 × 3 × 3 × 3 × 3 [$$ \because $$ no. of elements in set X = 5]

= 3^{5}

</details>

---

### Q291. (JEE ADVANCED 2012 · hard)

Let $$f:( - 1,1) \to R$$ be such that $$f(\cos 4\theta ) = {2 \over {2 - {{\sec }^2}\theta }}$$ for $$\theta  \in \left( {0,{\pi  \over 4}} \right) \cup \left( {{\pi  \over 4},{\pi  \over 2}} \right)$$. Then the value(s) of $$f\left( {{1 \over 3}} \right)$$ is(are)

A. $$1 - \sqrt {{3 \over 2}} $$
B. $$1 + \sqrt {{3 \over 2}} $$
C. $$1 - \sqrt {{2 \over 3}} $$
D. $$1 + \sqrt {{2 \over 3}} $$

**Answer:** A

<details><summary>Solution</summary>

$$f(\cos 4\theta ) = {2 \over {2 - {{\sec }^2}\theta }}$$

Let $$\cos 4\theta  = t$$

$$ \Rightarrow 2{\cos ^2}2\theta  - 1 = t \Rightarrow {\cos ^2}2\theta  = {2 \over 3}$$

For $$t = {1 \over 3}$$ we have $${\cos ^2}2\theta  = {2 \over 3}$$

$$\cos 2\theta  = \sqrt {{2 \over 3}} $$ or $$\cos 2\theta  =  - \sqrt {{2 \over 3}} $$

$$f(\cos 4\theta ) = {2 \over {2 - {1 \over {{{\cos }^2}\theta }}}} = {{2{{\cos }^2}\theta } \over {2{{\cos }^2}\theta  - 1}} = {{1 + \cos 2\theta } \over {\cos 2\theta }} = 1 + {1 \over {\cos 2\theta }}$$

Hence, $$f\left( {{1 \over 3}} \right) = 1 + \sqrt {{3 \over 2}} $$ or $$1 - \sqrt {{3 \over 2}} $$

</details>

---

### Q292. (JEE ADVANCED 2012 · medium)

The function $$f:[0,3] \to [1,29]$$, defined by $$f(x) = 2{x^3} - 15{x^2} + 36x + 1$$, is

A. one-one and onto.
B. onto but not one-one.
C. one-one but not onto.
D. neither one-one nor onto.

**Answer:** B

<details><summary>Solution</summary>

The function $$f:[0,3] \to [1,29]$$, defined by $$f(x) = 2x^3 - 15x^2 + 36x + 1$$, is :

First, calculate the derivative of $ f $ :

$$ f'(x) = 6x^2 - 30x + 36 $$

Which simplifies to :

$$ f'(x) = 6(x^2 - 5x + 6) = 6(x - 2)(x - 3) $$

![](https://app-content.cdn.examgoal.net/image/1l2535w41/492b10fc-52e6-4c46-a0b7-09c3d3957add/57337d00-bf4a-11ec-8a13-c364d46c85d0/file-1l2535w42.png)

For the given domain $[0, 3]$, the function $ f(x) $ is both increasing and decreasing. Therefore, $ f(x) $ is many-to-one.

Setting $ f'(x) = 0 $ gives the critical points :

$$ x = 2, 3 $$

We now evaluate the function at these points within the domain to determine the range :

$$ f(0) = 1 $$

$$ f(2) = 29 $$

$$ f(3) = 28 $$

Thus, the range of $ f $ is $[1, 29]$, indicating that the function is onto.

</details>

---

### Q293. (JEE MAIN 2011 · medium)

Let $R$ be the set of real numbers.

**Statement I :** $A=\{(x, y) \in R \times R: y-x$ is an integer $\}$ is an equivalence relation on $R$.

**Statement II :** $ B=\{(x, y) \in R \times R: x=\alpha y$ for some rational number $\alpha\}$ is an equivalence relation on $R$.

A. Statement I is true, Statement II is true; Statement II is not a correct explanation for Statement I.
B. Statement I is true, Statement II is false.
C. Statement I is false, Statement II is true.
D. Statement I is true, Statement II is true; Statement II is a correct explanation for Statement I.

**Answer:** B

<details><summary>Solution</summary>

An equivalence relation on a set must satisfy three properties: reflexivity (every element is related to itself), symmetry (if an element is related to a second, the second is related to the first), and transitivity (if a first element is related to a second, and the second is related to a third, then the first is related to the third).

**Statement I :** $A={(x, y) \in R \times R: }$ y-x is an integer .

- Reflexivity : For all $x$ in $R$, $x - x = 0$ which is an integer. So, every element is related to itself.

- Symmetry : For all $x, y$ in $R$, if $y - x$ is an integer, then $x - y = - (y - x)$ is also an integer. So, if $x$ is related to $y$, then $y$ is related to $x$.

- Transitivity : For all $x, y, z$ in $R$, if $y - x$ and $z - y$ are integers, then $(z - y) + (y - x) = z - x$ is also an integer. So, if $x$ is related to $y$ and $y$ is related to $z$, then $x$ is related to $z$.

Therefore, $A$ is an equivalence relation on $R$.

**Statement II :** $ B={(x, y) \in R \times R: x=\alpha y}$ for some rational number $\alpha$.

- Reflexivity : For all $x$ in $R$, $x = 1x$. Since 1 is a rational number, every element is related to itself.

- Symmetry : For all $x, y$ in $R$, if $x = \alpha y$ for some rational $\alpha$, then $y = \frac{1}{\alpha}x$. However, if $\alpha = 0$, then $\frac{1}{\alpha}$ is undefined, and therefore, $B$ doesn't satisfy symmetry.

- Transitivity : If $x = \alpha y$ and $y = \beta z$ for some rational numbers $\alpha$ and $\beta$, then $x = (\alpha \beta)z$. Since the product of rational numbers is rational, if $x$ is related to $y$ and $y$ is related to $z$, then $x$ is related to $z$.

Therefore, $B$ is not an equivalence relation on $R$ since it does not satisfy the symmetry property.

In conclusion, the correct answer is 

**Option B :** Statement I is true, Statement II is false.

</details>

---

### Q294. (JEE MAIN 2011 · easy)

The domain of the function f(x) = $${1 \over {\sqrt {\left| x \right| - x} }}$$ is

A. $$\left( {0,\infty } \right)$$
B. $$\left( { - \infty ,0} \right)$$
C. $$\left( { - \infty ,\infty } \right) - \left\{ 0 \right\}$$
D. $$\left( { - \infty ,\infty } \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$f\left( x \right) = {1 \over {\sqrt {\left| x \right| - x} }},\,\,$$ define if $$\,\,\,\left| x \right| - x > 0$$

$$ \Rightarrow \left| x \right| > x,\,\,\, \Rightarrow x < 0$$

Hence domain of $$f\left( x \right)$$ is $$\left( { - \infty ,0} \right)$$

</details>

---

### Q295. (JEE ADVANCED 2011 · medium)

Let $$f:(0,1) \to R$$ be defined by $$f(x) = {{b - x} \over {1 - bx}}$$, where b is a constant such that $$0 < b < 1$$. Then

A. f is not invertible on (0, 1).
B. f $$\ne$$ f^{$$-$$1} on (0, 1) and $$f'(b) = {1 \over {f'(0)}}$$.
C. f = f^{$$-$$1} on (0, 1) and $$f'(b) = {1 \over {f'(0)}}$$.
D. f^{$$-$$1} is differentiable on (0, 1).

**Answer:** A

<details><summary>Solution</summary>

Here, $$f(x) = {{b - x} \over {1 - bx}}$$

where, 0 For function to be invertible it should be one-one onto.

$$\therefore$$ Check range :

Let $$f(x) = y \Rightarrow y = {{b - x} \over {1 - bx}}$$

$$ \Rightarrow y - bxy = b - x \Rightarrow x(1 - by) = b - y$$

$$ \Rightarrow x = {{b - y} \over {1 - by}}$$

where, 0 $$\therefore$$ $$0 $${{b - y} \over {1 - by}} > 0$$ and $${{b - y} \over {1 - by}} $$ \Rightarrow y  {1 \over b}$$ .... (i)
$${{(b - 1)(y + 1)} \over {1 - by}} From Eqs. (i) and (ii), we get

$$y \in \left( { - 1,{1 \over b}} \right) \subset $$ Codomain

Thus, f(x) is not invertible.

</details>

---

### Q296. (JEE ADVANCED 2011 · medium)

Let f(x) = x^{2} and g(x) = sin x for all x $$\in$$ R. Then the set of all x satisfying $$(f \circ g \circ g \circ f)(x) = (g \circ g \circ f)(x)$$, where $$(f \circ g)(x) = f(g(x))$$, is

A. $$ \pm \sqrt {n\pi } ,\,n \in \{ 0,1,2,....\} $$
B. $$ \pm \sqrt {n\pi } ,\,n \in \{ 1,2,....\} $$
C. $${\pi  \over 2} + 2n\pi ,\,n \in \{ ....., - 2, - 1,0,1,2,....\} $$
D. $$2n\pi ,n \in \{ ....., - 2, - 1,0,1,2,....\} $$

**Answer:** A

<details><summary>Solution</summary>

$$f(x) = {x^2}$$, $$g(x) = \sin x$$

$$(g \circ f)(x) = \sin {x^2}$$

$$g \circ (g \circ f)(x) = \sin (\sin {x^2})$$

$$(f \circ g \circ g \circ f)(x) = {(\sin (\sin {x^2}))^2}$$ ..... (i)

Again, $$(g \circ f)(x) = \sin {x^2}$$

$$(g \circ g \circ f)(x) = \sin (\sin {x^2})$$ ..... (ii)

Given, $$(f \circ g \circ g \circ f)(x) = (g \circ g \circ f)(x)$$

$$ \Rightarrow {(\sin (\sin {x^2}))^2} = \sin (\sin {x^2})$$

$$ \Rightarrow \sin (\sin {x^2})\{ \sin (\sin {x^2}) - 1\}  = 0$$

$$ \Rightarrow \sin (\sin {x^2}) = 0$$ or $$\sin (\sin {x^2}) = 1$$

$$ \Rightarrow \sin {x^2} = 0$$ or $$\sin {x^2} = {\pi  \over 2}$$

$$\therefore$$ $${x^2} = n\pi $$ (i.e. not possible as $$ - 1 \le \sin \theta  \le 1$$)

$$x =  \pm \sqrt {n\pi } $$

</details>

---

### Q297. (JEE ADVANCED 2011 · hard)

Match the statements given in Column I with the intervals/union of intervals given in Column II :

 ![](https://app-content.cdn.examgoal.net/image/1l2wrw242/079f1721-8416-43b8-a3af-41da6c7fc897/33828740-ce84-11ec-901b-8be36c28b5b2/file-1l2wrw244.png)

A. (A) $$\to$$ (S), (B) $$\to$$ (T), (C) $$\to$$ (P), (D) $$\to$$ (Q)
B. (A) $$\to$$ (S), (B) $$\to$$ (T), (C) $$\to$$ (R), (D) $$\to$$ (P)
C. (A) $$\to$$ (S), (B) $$\to$$ (T), (C) $$\to$$ (R), (D) $$\to$$ (R)
D. (A) $$\to$$ (P), (B) $$\to$$ (Q), (C) $$\to$$ (R), (D) $$\to$$ (R)

**Answer:** C

<details><summary>Solution</summary>

(A) $$z = {{2i(x + iy)} \over {1 - {{(x + iy)}^2}}} = {{2i(x + iy)} \over {1 - ({x^2} - {y^2} + 2ixy)}}$$

Using $$1 - {x^2} = {y^2}$$, we get

$$Z = {{2ix - 2y} \over {2{y^2} - 2ixy}} =  - {1 \over y}$$

Since $$ - 1 \le y \le 1 \Rightarrow  - {1 \over y} \le  - 1$$ or $$ - {1 \over y} \ge 1$$.

(B) For domain :

$$ - 1 \le {{8({3^{x - 2}})} \over {1 - {3^{2(x - 1)}}}} \le 1 \Rightarrow  - 1 \le {{{3^x} - {3^{x - 2}}} \over {1 - {3^{2x - 2}}}} \le 1$$

Case 1 : $${{{3^x} - {3^{x - 2}}} \over {1 - {3^{2x - 2}}}} - 1 \le 0$$.

$$ \Rightarrow {{({3^x} - 1)({3^{x - 2}} - 1)} \over {({3^{2x - 2}} - 1)}} \ge 0$$

$$ \Rightarrow x \in ( - \infty ,0] \cup (1,\infty )$$
Case 2 : $${{{3^x} - {3^{x - 2}}} \over {1 - {3^{2x}} - 2}} + 1 \ge 0$$

$$ \Rightarrow {{({x^{x - 2}} - 1)({3^x} + 1)} \over {({3^x}\,.\,{3^{x - 2}} - 1)}} \ge 0$$

$$ \Rightarrow x \in ( - \infty ,1) \cup [2,\infty )$$

So, $$x \in ( - \infty ,0] \cup [2,\infty )$$.
(C) R_{1} $$\to$$ R_{1} + R_{3} :

$$f(\theta ) = \left| {\matrix{
   0 & 0 & 2  \cr 
   { - \tan \theta } & 1 & {\tan \theta }  \cr 
   { - 1} & { - \tan \theta } & 1  \cr 

 } } \right| = 2({\tan ^2}\theta  + 1) = 2{\sec ^2}\theta $$

(D) $$f'(x) = {3 \over 2}{(x)^{1/2}}(3x - 10) + {(x)^{3/2}} \times 3 = {{15} \over 2}{(x)^{1/2}}(x - 2)$$

Increasing, when $$x \ge 2$$.

</details>

---

### Q298. (JEE MAIN 2010 · medium)

Consider the following relations 

$R=\{(x, y) \mid x, y$ are real numbers and $x=w y$ for some rational number $w\}$; 

$S=\left\{\left(\frac{m}{n}, \frac{p}{q}\right) \mid m, n, p\right.$ and $q$ are integers such that $n, q \neq 0$ and $q m=p m\}$. Then

A. $R$ is an equivalence relation but $S$ is not an equivalence relation
B. Neither $R$ nor $S$ is an equivalence relation
C. $S$ is an equivalence relation but $R$ is not an equivalence relation
D. $R$ and $S$ both are equivalence relations

**Answer:** C

<details><summary>Solution</summary>

Let's evaluate each relation for the properties of an equivalence relation: reflexivity, symmetry, and transitivity.

**Relation R :** $R=(x, y) \mid x, y$ are real numbers and $x=w y$ for some rational number $w$.

- Reflexivity : For all $x$ in $R$, $x = 1x$. Since 1 is a rational number, every element is related to itself.

- Symmetry : For all $x, y$ in $R$, if $x = w y$ for some rational $w$, then $y = \frac{1}{w}x$. However, if $w = 0$, then $\frac{1}{w}$ is undefined, and therefore, $R$ doesn't satisfy symmetry.

- Transitivity : If $x = w y$ and $y = v z$ for some rational numbers $w$ and $v$, then $x = (w v)z$. Since the product of rational numbers is rational, if $x$ is related to $y$ and $y$ is related to $z$, then $x$ is related to $z$.

Therefore, $R$ is not an equivalence relation on $R$ since it does not satisfy the symmetry property.

**Relation S :** $S=\left\{\left(\frac{m}{n}, \frac{p}{q}\right) \mid m, n, p\right.$ and $q$ are integers such that $n, q \neq 0$ and $q m=p m\}$

- Reflexivity : For all $\frac{m}{n}$, $\frac{m}{n} = \frac{m}{n}$. Since $n \neq 0$ and $m = m$, every element is related to itself.

- Symmetry : For all $\frac{m}{n}$, $\frac{p}{q}$, if $q m = p n$, then $n p = m n$. So if $\frac{m}{n}$ is related to $\frac{p}{q}$, then $\frac{p}{q}$ is related to $\frac{m}{n}$.

- Transitivity : 

$$
\begin{array}{rlr}
  \frac{m}{n} R \frac{p}{q} \text { and } \frac{p}{q} R \frac{r}{s} \\\\
\Rightarrow  m q=n p \text { and } p s=r q \\\\
\Rightarrow  m q \cdot p s=n p \cdot r q \\\\
\Rightarrow  \quad m s=n r \\\\
\Rightarrow  \frac{m}{n}=\frac{r}{s} \Rightarrow \frac{m}{n} R \frac{r}{s}
\end{array}
$$

 So if $\frac{m}{n}$ is related to $\frac{p}{q}$ and $\frac{p}{q}$ is related to $\frac{r}{s}$, then $\frac{m}{n}$ is related to $\frac{r}{s}$. The relation $S$ is transitive.

Therefore, $S$ is an equivalence relation on the set of all fractions where denominator is not zero.

In conclusion, the correct answer is 

**Option C :** $S$ is an equivalence relation but $R$ is not an equivalence relation.

</details>

---

### Q299. (JEE ADVANCED 2010 · medium)

Let $f, g$ and $h$ be real valued functions defined on the interval $[0,1]$ by 

$f(x)=e^{x^2}+e^{-x^2}$, 

$g(x)=x e^{x^2}+e^{-x^2}$ 

and $h(x)=x^2 e^{x^2}+e^{-x^2}$. 

If $a, b$ and $c$ denote, respectively, the absolute maximum of $f, g$ and $h$ on $[0,1]$, then :

A. $a=b$ and $c \neq b$
B. $a=c$ and $a \neq b$
C. $a \neq b$ and $c \neq b$
D. $a=b=c$

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & f(x)=e^{x^2}+e^{-x^2} \\\\ & \begin{aligned} f^{\prime}(x) & =e^{x^2} \frac{d}{d x}\left(x^2\right)+e^{-x^2} \frac{d}{d x}\left(-x^2\right) \\\\ & =e^{x^2}(2 x)+e^{-x^2}(-2 x) \\\\ & =2 x\left(e^{x^2}-e^{-x^2}\right) \geq 0 \forall x \in[0,1] \\\\ g(x) & =x e^{x^2}+e^{-x^2} \\\\ h(x) & =x^2 e^{x^2}+e^{-x^2} \end{aligned} \end{aligned} $$

Clearly for $0 \leq x \leq 1 \quad f(x) \geq g(x) \geq h(x)$

$\because f(1)=g(1)=h(1)=e+\frac{1}{e}$ and $f(1)$ is greatest

$$ \because a=b=c=e+\frac{1}{e} $$

</details>

---

### Q300. (JEE ADVANCED 2010 · medium)

Let $S=\{1,2,3,4\}$. The total number of unordered pairs of disjoint subsets of $S$ is equal to :

A. 25
B. 34
C. 42
D. 41

**Answer:** D

<details><summary>Solution</summary>

To solve this problem, we need to determine the total number of **unordered pairs** of **disjoint subsets** of the set $ S = \{1, 2, 3, 4\} $.

**Understanding the Problem:**

**Disjoint Subsets:** Two subsets $ A $ and $ B $ are disjoint if they have no elements in common, i.e., $ A \cap B = \emptyset $.

**Unordered Pairs:** Pairs where $ \{A, B\} $ is considered the same as $ \{B, A\} $.

**Approach:**

**Counting Ordered Pairs of Disjoint Subsets:**

For each element in $ S $, it can be in:

Subset $ A $ only,

Subset $ B $ only,

Neither $ A $ nor $ B $.

**Note:** An element cannot be in both $ A $ and $ B $ because $ A $ and $ B $ are disjoint.

Therefore, each element has **3 choices**.

Total number of **ordered pairs** $ (A, B) $ is $ 3^4 = 81 $.

**Identifying Ordered Pairs where $ A = B $:**

Since $ A $ and $ B $ are disjoint and $ A = B $, the only possibility is when both are the **empty set**.

So, there's **1 ordered pair** where $ A = B = \emptyset $.

**Calculating Unordered Pairs:**

**Ordered Pairs with $ A \ne B $:** $ 81 - 1 = 80 $.

**Unordered Pairs from Ordered Pairs with $ A \ne B $:** Each unordered pair corresponds to **2 ordered pairs** (since $ (A, B) $ and $ (B, A) $ are different but represent the same unordered pair).

Number of unordered pairs from $ A \ne B $ is $ \frac{80}{2} = 40 $.

**Include the pair where $ A = B = \emptyset $:** Add $ 1 $.

**Total Unordered Pairs:** $ 40 + 1 = 41 $.

**Conclusion:**

The total number of unordered pairs of disjoint subsets of $ S $ is **41**.

**Answer:** Option D

</details>

---

### Q301. (JEE ADVANCED 2010 · easy)

Consider the polynomial

$$f\left( x \right) = 1 + 2x + 3{x^2} + 4{x^3}.$$

Let $$s$$ be the sum of all distinct real roots of $$f(x)$$ and let $$t = \left| s \right|.$$

The real numbers lies in the interval

A. $$\left( { - {1 \over 4},0} \right)$$
B. $$\left( { - 11, - {3 \over 4}} \right)$$
C. $$\left( { - {3 \over 4}, - {1 \over 2}} \right)$$
D. $$\left( {0,{1 \over 4}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

Given, $$f(x) = 4{x^3} + 3{x^2} + 2x + 1$$

$$f'(x) = 2(6{x^2} + 3x + 1)$$

$$D = 9 - 24 Hence, f(x) = 0 has only one real root.

$$f\left( { - {1 \over 2}} \right) = 1 - 1 + {3 \over 4} - {4 \over 8} > 0$$

$$f\left( { - {3 \over 4}} \right) = 1 - {6 \over 4} + {{27} \over {16}} - {{108} \over {64}}$$

$$ = {{64 - 96 + 108 - 108} \over {64}} f(x) changes its sign in $$\left( { - {3 \over 4},{{ - 1} \over 2}} \right)$$,

hence f(x) = 0 has a root in $$\left( { - {3 \over 4},{{ - 1} \over 2}} \right)$$.

</details>

---

### Q302. (JEE ADVANCED 2010 · medium)

Consider the polynomial

$$f\left( x \right) = 1 + 2x + 3{x^2} + 4{x^3}.$$

Let $$s$$ be the sum of all distinct real roots of $$f(x)$$ and let $$t = \left| s \right|.$$ 

The function$$f'(x)$$ is

A. increasing in $$\left( { - t, - {1 \over 4}} \right)$$ and decreasing in $$\left( { - {1 \over 4},t} \right)$$
B. decreasing in $$\left( { - t, - {1 \over 4}} \right)$$ and increasing in $$\left( { - {1 \over 4},t} \right)$$
C. increasing in $$(-t, t)$$
D. decreasing in $$(-t, t)$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l6aoj36t/41130424-6e72-4616-a431-a5109c19442b/aea99150-118e-11ed-be43-e3f2ba4dcf27/file-1l6aoj36u.png)

</details>

---

### Q303. (JEE MAIN 2009 · easy)

If $A, B$ and $C$ are three sets such that $A \cap B=A \cap C$ and $A \cup B=A \cup C$, then :

A. $A=C$
B. $B=C$
C. $A \cap B=\phi$
D. $A=B$

**Answer:** B

<details><summary>Solution</summary>

From the given conditions, we have :

- A ∩ B = A ∩ C : The intersection of set A with set B is the same as the intersection of set A with set C. This indicates that all elements common to A and B are also common to A and C, and vice versa.

- A ∪ B = A ∪ C : The union of set A with set B is the same as the union of set A with set C. This indicates that all elements in A, B, and C are the same.

From these two conditions, we can infer that set B is equal to set C because every element of B is also an element of C and vice versa. Hence, **Option B :** B = C is the correct answer.

</details>

---

### Q304. (JEE MAIN 2009 · easy)

For real x, let f(x) = x^{3} + 5x + 1, then

A. f is one-one but not onto R
B. f is onto R but not one-one
C. f is one-one and onto R
D. f is neither one-one nor onto R

**Answer:** C

<details><summary>Solution</summary>

Given that $$f\left( x \right) = {x^3} + 5x + 1$$

$$\therefore$$  $$\,\,\,\,\,$$ $$f'\left( x \right) = 3{x^2} + 5 > 0,\,\,\,\forall x \in R$$

$$ \Rightarrow f\left( x \right)\,\,$$ is strictly increasing on $$R$$

$$ \Rightarrow f\left( x \right)$$ is one one 

$$\therefore$$ $$\,\,\,\,\,\,\,$$ Being a polynomial $$f(x)$$ is cont. and inc.

on $$R$$ with $$\mathop {\lim }\limits_{x \to \infty } \,f\left( x \right) =  - \infty $$

and $$\mathop {\lim }\limits_{x \to \infty } \,f\left( x \right) = \infty $$

$$\therefore$$ $$\,\,\,\,\,\,\,$$ Range of  $$f = \left( { - \infty ,\infty } \right) = R$$

Hence $$f$$ is onto also, So, $$f$$ is one and onto $$R.$$

</details>

---

### Q305. (JEE MAIN 2009 · medium)

Let $$f\left( x \right) = {\left( {x + 1} \right)^2} - 1,x \ge  - 1$$

**Statement - 1 :** The set $$\left\{ {x:f\left( x \right) = {f^{ - 1}}\left( x \right)} \right\} = \left\{ {0, - 1} \right\}$$.

**Statement - 2 :** $$f$$ is a bijection.

A. Statement - 1 is true, Statement - 2 is true; Statement - 2 is a correct explanation for Statement - 1
B. Statement - 1 is true, Statement - 2 is true; Statement - 2 is **not** a correct explanation for Statement - 1
C. Statement - 1 is true, Statement - 2 is false
D. Statement - 1 is false, Statement - 2 is true

**Answer:** C

<details><summary>Solution</summary>

Given that $$f\left( x \right) = {\left( {x + 1} \right)^2} - 1,\,x \ge  - 1$$

Clearly $${D_f} = \left[ { -1 ,\infty } \right)$$ but co-domain is not given

$$\therefore$$ $$f(x)$$ need not be necessarily onto.

But if $$f(x)$$ is onto then as $$f\left( x \right)$$ is one one also, 

$$(x+1)$$ being something $$+ve,$$ $${f^{ - 1}}\left( x \right)$$ will exist where

$${\left( {x + 1} \right)^2} - 1 = y$$

$$ \Rightarrow x + 1 = \sqrt {y + 1} $$ 

$$\,\,\,\,\,$$ $$\left( { + ve} \right.$$ square root as $$x + 1 \ge 0$$$$\left. {} \right)$$

$$ \Rightarrow x =  - 1 + \sqrt {y + 1} $$ 

$$ \Rightarrow {f^{ - 1}}\left( x \right) = \sqrt {x + 1}  - 1$$

Then $$\,\,\,\,\,\,\,\,$$ $$f\left( x \right) = {f^{ - 1}}\left( x \right)$$

$$ \Rightarrow {\left( {x + 1} \right)^2} - 1 = \sqrt {x + 1}  - 1$$

$$ \Rightarrow {\left( {x + 1} \right)^2} = \sqrt {x + 1} $$

$$ \Rightarrow {\left( {x + 1} \right)^4} = \left( {x + 1} \right)$$

$$ \Rightarrow \left( {x + 1} \right)\left[ {{{\left( {x + 1} \right)}^3} - 1} \right] = 0$$

$$ \Rightarrow x =  - 1,0$$

$$\therefore$$ The statement -$$1$$ is correct but statement- $$2$$ is false.

</details>

---

### Q306. (JEE ADVANCED 2009 · easy)

If the function $$f(x) = {x^3} + {e^{x/2}}$$ and $$g(x) = {f^{ - 1}}(x)$$, then the value of $$g'(1)$$ is _________.


**Answer:** 2

<details><summary>Solution</summary>

We have $$f(0) = 1,f'(x) = 3{x^2} + {1 \over 2}{e^{x/2}}$$

$$ \Rightarrow f'(g(x))g'(x) = 1$$

Substituting $$x = 0 \Rightarrow g'(1) = {1 \over {f'(0)}} = 2$$.

</details>

---

### Q307. (JEE MAIN 2008 · medium)

Let R be the real line. Consider the following subsets of the plane $$R \times R$$ :

 $$S = \left\{ {(x,y):y = x + 1\,\,and\,\,0 < x < 2} \right\}$$

 $$T = \left\{ {(x,y): x - y\,\,\,is\,\,an\,\,{\mathop{\rm int}} eger\,} \right\}$$,
 Which one of the following is true ?

A. Neither S nor T is an equivalence relation on R
B. Both S and T are equivalence relation on R
C. S is an equivalence relation on R but T is not
D. T is an equivalence relation on R but S is not

**Answer:** D

<details><summary>Solution</summary>

Given $$S = \left\{ {\left( {x,y} \right):y = x + 1\,\,} \right.\,$$ 

and $$\,\,\,\left. {0 < x < 2} \right\}$$

As $$\,\,\,\,x \ne x + 1\,\,\,$$ 

for any $$\,\,\,x \in \left( {0,2} \right) \Rightarrow \left( {x,x} \right) \notin S$$ 

$$\therefore$$ $$S$$ is not reflexive. 

Hence $$S$$ in not an equivalence relation. 

Also $$\,\,\,T = \left\{ {x,\left. y \right)} \right.:x - y$$ is an integer $$\left. {} \right\}$$ 

as $$x - x = 0$$ is an integer $$\forall x \in R$$ 

$$\therefore$$ $$T$$ is reflexive.

If $$x-y$$ is an integer then $$y-x$$ is also an integer 

$$\therefore$$ $$T$$ is symmetric 

If $$x-y$$ is an integer and $$y - z$$ is an integer then 

$$(x-y)+(y-z)=x-z$$ is also an integer. 

$$\therefore$$ $$T$$ is transitive 

Hence $$T$$ is an equivalence relation

</details>

---

### Q308. (JEE MAIN 2008 · easy)

Let $$f:N \to Y$$  be a function defined as f(x) = 4x + 3 where

Y = { y $$ \in $$ N, y = 4x + 3 for some x $$ \in $$ N }.

Show that f is invertible and its inverse is

A. $$g\left( y \right) = {{3y + 4} \over 4}$$
B. $$g\left( y \right) = 4 + {{y + 3} \over 4}$$
C. $$g\left( y \right) = {{y + 3} \over 4}$$
D. $$g\left( y \right) = {{y - 3} \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

Clearly $$f$$ is one one and onto, so invertible

Also $$f\left( x \right) = 4x + 3 = y \Rightarrow x = {{y - 3} \over 4}$$

$$\therefore$$ $$\,\,\,\,g\left( y \right) = {{y - 3} \over 4}$$

</details>

---

### Q309. (JEE MAIN 2007 · medium)

The largest interval lying in $$\left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$ for which the function

$$f\left( x \right) = {4^{ - {x^2}}} + {\cos ^{ - 1}}\left( {{x \over 2} - 1} \right)$$$$ + \log \left( {\cos x} \right)$$,

is defined, is

A. $$\left[ { - {\pi  \over 4},{\pi  \over 2}} \right)$$
B. $$\left[ {0,{\pi  \over 2}} \right)$$
C. $$\left[ {0,\pi } \right]$$
D. $$\left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

$$f\left( x \right) = {4^{ - {x^2}}} + {\cos ^{ - 1}}\left( {{x \over 2} - 1} \right) + \log \left( {\cos \,x} \right)$$

$$f\left( x \right)$$ is defined if $$ - 1 \le \left( {{x \over 2} - 1} \right) \le 1$$ and $$\cos \,x > 0$$

or $$\,\,\,\,0 \le {x \over 2} \le 2\,\,$$ and $$\,\, - {\pi  \over 2} < x < {\pi  \over 2}$$

or $$\,\,\,$$ $$0 \le x \le 4$$ $$\,\,$$ and $$\,\, - {\pi  \over 2} < x < {\pi  \over 2}$$

$$\therefore$$ $$\,\,\,\,\,x\, \in \left[ {0,{\pi  \over 2}} \right)$$

</details>

---

### Q310. (JEE MAIN 2006 · medium)

Let $W$ denote the words in the English dictionary. Define the relation $R$ by 

$R=\{(x, y) \in W \times W \mid$ the words $x$ and $y$ have at least one letter in common}. Then, $R$ is

A. reflexive, symmetric and not transitive
B. reflexive, symmetric and transitive
C. reflexive, not symmetric and transitive
D. not reflexive, symmetric and transitive

**Answer:** A

<details><summary>Solution</summary>

Let's evaluate the relation $R$ for the properties of reflexivity, symmetry, and transitivity.

**Relation R :** $R={(x, y) \in W \times W \mid}$ the words $x$ and $y$ have at least one letter in common}.

- Reflexivity : Each word in English obviously has at least one letter in common with itself, so the relation is reflexive.

- Symmetry : If a word $x$ has at least one letter in common with a word $y$, then $y$ necessarily has that same letter in common with $x$. So, the relation is symmetric.

- Transitivity : This property is not always satisfied. For instance, consider the three words 'cat', 'bat', and 'bee'. 'Cat' and 'bat' share a letter (the 'a'), and 'bat' and 'bee' share a letter (the 'b'), but 'cat' and 'bee' do not share any letters. Therefore, even though 'cat' is related to 'bat' and 'bat' is related to 'bee', 'cat' is not related to 'bee', so the relation is not transitive.

In conclusion, the correct answer is **Option A :** $R$ is reflexive, symmetric and not transitive.

</details>

---

### Q311. (JEE ADVANCED 2006 · )

If $$f''(x)=-f(x)$$ and $$g(x)=f'(x)$$ and $$\mathrm{F}(x)=\left(f\left(\frac{x}{2}\right)\right)^{2}+\left(g\left(\frac{x}{2}\right)\right)^{2}$$ and given that $$\mathrm{F}(5)=5$$, then $$\mathrm{F}(10)$$ is equal to :

A. 5
B. 10
C. 0
D. 15

**Answer:** A

<details><summary>Solution</summary>

If $$f''(x)=-f(x)$$

$$
f'(x)=g(x)$$

$$
f''(x) f'(x)=-f(x) \cdot g(x)$$

$$
f''(x) f'(x)+f(x) \cdot g(x)=0$$

$$f''(x) f'(x)+f(x) \cdot f'(x)=0 \quad \because f'(x)=g(x)$$

$$\frac{d}{d x}\left[\left(f^{\prime}(x)\right)^{2}+(f(x))^{2}\right]=c$$

$$\Rightarrow \quad\left[f^{\prime}(x)\right]^{2}+[f(x)]^{2}=c$$

$$\Rightarrow \quad[f(x)]^{2}+[g(x)]^{2}=$$ Constant

$$\Rightarrow \quad f(x)=$$ Constant

$$\because \quad f(5)=5$$

Therefore $$ f(10)=5$$

</details>

---

### Q312. (JEE MAIN 2005 · easy)

Let $R=\{(3,3),(6,6),(9,9),(12,12),(6,12)$, $(3,9),(3,12),(3,6)\}$ be a relation on the set $A=\{3,6,9,12\}$. The relation is :

A. reflexive and symmetric only
B. an equivalence relation
C. reflexive only
D. reflexive and transitive only

**Answer:** D

<details><summary>Solution</summary>

We have to examine whether the relation $R$ satisfies the properties of reflexivity, symmetry, and transitivity.

**Relation R :** $R=\{(3,3),(6,6),(9,9),(12,12),(6,12)$, $(3,9),(3,12),(3,6)\}$ on set $A=\{3,6,9,12\}$.

We will evaluate each of the three properties :

- Reflexivity : A relation is reflexive if all elements in the set are related to themselves. Here, (3,3), (6,6), (9,9), and (12,12) are all present in $R$, so $R$ is reflexive.

- Symmetry : A relation is symmetric if for every pair (a,b) in the relation, the pair (b,a) is also in the relation. In $R$, we have pairs such as (6,12) and (3,6), but their corresponding reverse pairs (12,6) and (6,3) are not in $R$, so $R$ is not symmetric.

- Transitivity : A relation is transitive if for every pair of pairs ((a,b), (b,c)) in the relation, the pair (a,c) is also in the relation. For the pairs (3,6) and (6,12) in $R$, we have (3,12) in $R$, and for the pairs (3,6) and (6,6) in $R$, we also have (3,6) in $R$. Therefore, $R$ is transitive.

Therefore, the relation $R$ is reflexive and transitive, but not symmetric.

So, the correct answer is **Option D :** $R$ is reflexive and transitive only.

</details>

---

### Q313. (JEE MAIN 2005 · medium)

Let $$f:( - 1,1) \to B$$, be a function defined by 

$$f\left( x \right) = {\tan ^{ - 1}}{{2x} \over {1 - {x^2}}}$$,

then $$f$$ is both one-one and onto when B is the interval

A. $$\left( {0,{\pi  \over 2}} \right)$$
B. $$\left[ {0,{\pi  \over 2}} \right)$$
C. $$\left[ { - {\pi  \over 2},{\pi  \over 2}} \right]$$
D. $$\left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

Given $$\,\,f\left( x \right) = {\tan ^{ - 1}}\left( {{{2x} \over {1 - {x^2}}}} \right) = 2{\tan ^{ - 1}}x$$

for $$x \in \left( { - 1,1} \right)$$

If$$\,\,x \in \left( { - 1,1} \right) \Rightarrow {\tan ^{ - 1}}x \in \left( {{{ - \pi } \over 4},{\pi  \over 4}} \right)$$ 

$$ \Rightarrow 2{\tan ^{ - 1}}x \in \left( {{{ - \pi } \over 2},{\pi  \over 2}} \right)$$

Clearly, range of $$f\left( x \right) = \left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$

For $$f$$ to be onto, co-domain $$=$$ range

$$\therefore$$ Co-domain of function $$ = B = \left( { - {\pi  \over 2},{\pi  \over 2}} \right).$$

</details>

---

### Q314. (JEE MAIN 2005 · medium)

A real valued function f(x) satisfies the functional equation

f(x - y) = f(x)f(y) - f(a - x)f(a + y)

where a is given constant and f(0) = 1, f(2a - x) is equal to

A. - f(x)
B. f(x)
C. f(a) + f(a - x)
D. f(- x)

**Answer:** A

<details><summary>Solution</summary>

$$f\left( {2a - x} \right) = f\left( {a - \left( {x - a} \right)} \right)$$

$$ = f\left( a \right)f\left( {x - a} \right) - f\left( 0 \right)f\left( x \right)$$

$$ = f\left( a \right)f\left( {x - a} \right) - f\left( x \right)$$

$$ =  - f\left( x \right)$$

$$\left[ {} \right.$$ as $$x = 0,y = 0,f\left( 0 \right) = {f^2}\left( 0 \right) - {f^2}\left( a \right)$$

$$\,\,\,\,\,\,\,\, \Rightarrow {f^2}\left( a \right) = 0 \Rightarrow f\left( a \right) = \left. 0 \right]$$

$$ \Rightarrow f\left( {2a - x} \right) =  - f\left( x \right)$$

</details>

---

### Q315. (JEE ADVANCED 2005 · )

Find the range of value of $$t$$ for which

$$2 \sin t=\frac{1-2 x+5 x^{2}}{3 x^{2}-2 x-1}, t \in\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$$

A. $$\left[ { - {\pi  \over 3},{{ - \pi } \over {10}}} \right] \cup \left[ {{{\pi } \over {10}},{\pi  \over 2}} \right]$$
B. $$\left[ { - {\pi  \over 2},{{ - \pi } \over {10}}} \right] \cup \left[ {{{3\pi } \over {10}},{\pi  \over 2}} \right]$$
C. $$\left[ { - {\pi  \over 2},{{ - \pi } \over {6}}} \right] \cup \left[ {{{3\pi } \over {10}},{\pi  \over 3}} \right]$$
D. $$\left[ { {\pi  \over 2},{{ - \pi } \over {10}}} \right] \cup \left[ {{{\pi } \over {10}},{\pi  \over 2}} \right]$$

**Answer:** B

<details><summary>Solution</summary>

Range of $$t:\left[-\frac{\pi}{2}, \frac{-\pi}{10}\right] \cup\left[\frac{3 \pi}{10}, \frac{\pi}{2}\right]$$.

$$2 \sin t=\frac{1-2 x+5 x^{2}}{3 x^{2}-2 x-1}, t \in\left[\frac{-\pi}{2}, \frac{\pi}{2}\right]$$

Let, $$y=2 \sin t$$

then, $$y=\frac{1-2 x+5 x^{2}}{3 x^{2}-2 x-1}$$

$$\Rightarrow y\left(3 x^{2}-2 x-1\right)=1-2 x+5 x^{2}$$

$$\Rightarrow x^{2}(5-3 y)-2 x(1-y)+(1+y)=0$$

Here, the roots of above quadratic must be real then Discriminant $$\geq 0$$

$$[-2(1-y)]^{2}-4(5-3 y)(1+y) \geq 0$$

$$\Rightarrow 1+y^{2}-2 y-\left(5-3 y^{2}+2 y\right) \geq 0$$

$$\Rightarrow 4 y^{2}-4 y-4 \geq 0$$

$$\Rightarrow y^{2}-y-1 \geq 0$$

$$\Rightarrow y \geq \frac{1 \pm \sqrt{5}}{2}$$

$$\Rightarrow\left[y-\left(\frac{1+\sqrt{5}}{2}\right)\right]\left[y-\left(\frac{1-\sqrt{5}}{2}\right)\right] \geq 0$$

$$\Rightarrow y \leq\left(\frac{1-\sqrt{5}}{2}\right) \text { and } y \geq\left(\frac{\sqrt{5}+1}{2}\right)$$

$$\Rightarrow 2 \sin t \leq\left(\frac{1-\sqrt{5}}{2}\right) \text { and } 2 \sin t \geq\left(\frac{\sqrt{5}+1}{2}\right)$$

$$\Rightarrow \sin t \leq\left(\frac{1-\sqrt{5}}{4}\right) \text { and } \sin t \geq\left(\frac{\sqrt{5}+1}{4}\right)$$

$$\Rightarrow t \leq-\sin 18^{\circ}$$ and $$t \geq \sin 54^{\circ}$$

or $$t \leq-\sin \frac{\pi}{10}$$ and $$t \geq \sin \left(\frac{3 \pi}{10}\right)$$

So, after plotting the point on graph

Range of $$t:\left[-\frac{\pi}{2}, \frac{-\pi}{10}\right] \cup\left[\frac{3 \pi}{10}, \frac{\pi}{2}\right]$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mhdqv0f0/b3adfe8d-20c2-4764-bf4b-3ee5b22991e7/513ee1c0-b5bc-11f0-951a-4917ed83fbe2/file-jaoe38c1mhdqv0f1.png)

</details>

---

### Q316. (JEE MAIN 2004 · easy)

Let $R=\{(1,3),(4,2),(2,4),(2,3),(3,1)\}$ be a relation on the set $A=\{1,2,3,4\}$. The relation $R$ is :

A. a function
B. transitive
C. not symmetric
D. reflexive

**Answer:** C

<details><summary>Solution</summary>

Let's evaluate each of the properties for the relation $R$.

**Relation R :** $R=\{(1,3),(4,2),(2,4),(2,3),(3,1)\}$

- A relation is a function if each element in the domain is related to exactly one element in the codomain. In this case, for example, 2 is related to both 4 and 3, so $R$ is not a function.

- A relation is transitive if for every pair of elements $(x,y)$ and $(y,z)$ in the relation, $(x,z)$ is also in the relation. In this case, for example, $(1,3)$ and $(3,1)$ are in the relation but $(1,1)$ is not, so $R$ is not transitive.

- A relation is symmetric if for every pair $(x,y)$ in the relation, $(y,x)$ is also in the relation. In this case, for example, $(1,3)$ is in the relation but $(3,1)$ is not, so $R$ is not symmetric.

- A relation is reflexive if every element is related to itself, i.e., if all pairs of the form $(x,x)$ are in the relation for all $x$ in the set. In this case, none of the pairs are of the form $(x,x)$, so $R$ is not reflexive.

Therefore, the correct answer is **Option C :** $R$ is not symmetric.

</details>

---

### Q317. (JEE MAIN 2004 · easy)

The graph of the function y = f(x) is symmetrical about the line x = 2, then

A. $$f\left( x \right) =  - f\left( { - x} \right)$$
B. $$f\left( {2 + x} \right) = f\left( {2 - x} \right)$$
C. $$f\left( x \right) =  f\left( { - x} \right)$$
D. $$f\left( {x + 2} \right) = f\left( {x - 2} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Let us consider a graph symm. with respect to line $$x=2$$ as shown in the figure.

![](https://imagex.cdn.examgoal.net/A2SHp4szHhTAUr0nK/H05yJIro3LzoLuY886IGtmqNWHVSw/CqPMuJTmGCIciTlyyg3ZNH/image.png) 

From the figure

$$f\left( {{x_1}} \right) = f\left( {{x_2}} \right),$$ 

where $${x_1} = 2 - x$$ and $${x_2} = 2 + x$$

$$\therefore$$ $$\,\,\,\,f\left( {2 - x} \right) = f\left( {2 + x} \right)$$

</details>

---

### Q318. (JEE MAIN 2004 · easy)

The range of the function f(x) = $${}^{7 - x}{P_{x - 3}}$$ is

A. {1, 2, 3, 4, 5}
B. {1, 2, 3, 4, 5, 6}
C. {1, 2, 3, 4}
D. {1, 2, 3}

**Answer:** D

<details><summary>Solution</summary>

The range of the function $f(x) = {}^{7-x}P_{x-3}$ can be found by considering the possible values of $f(x)$ as $x$ varies over its domain.

The domain of $f(x)$ is the set of all real numbers such that 

(i) $x \geq 3$ (since the permutation function is only defined for non-negative integers) 

(ii) 7 - x > 0 $$ \Rightarrow $$ x < 7 

(iii) x - 3 $$ \le $$ 7 - x $$ \Rightarrow $$ 2x $$ \le $$ 10 $$ \Rightarrow $$ x $$ \le $$ 5.

To find the range of $f(x)$, we need to consider what values the expression ${}^{7-x}P_{x-3}$ can take as $x$ varies over its domain.

For $x=3$, we have ${}^{7-x}P_{x-3} = {}^{4}P_{0} = 1$.

For $x=4$, we have ${}^{7-x}P_{x-3} = {}^{3}P_{1} = 3$.

For $x=5$, we have ${}^{7-x}P_{x-3} = {}^{2}P_{2} = 2$.

Therefore, the range of $f(x)$ is the set of all non-negative integers less than or equal to 3, i.e., ${1, 2, 3}$.

</details>

---

### Q319. (JEE MAIN 2004 · easy)

If $$f:R \to S$$, defined by

$$f\left( x \right) = \sin x - \sqrt 3 \cos x + 1$$,

is onto, then the interval of $$S$$ is

A. [-1, 3]
B. [-1, 1]
C. [0, 1]
D. [0, 3]

**Answer:** A

<details><summary>Solution</summary>

$$f\left( x \right)$$ is onto 

$$\therefore$$ $$S=$$ range of $$f(x)$$

Now $$f\left( x \right) = \sin \,x - \sqrt 3 \,\cos \,x + 1$$

$$ = 2\sin \left( {x - {\pi  \over 3}} \right) + 1$$

As $$1 -  \le \sin \left( {x - {\pi  \over 3}} \right) \le 1$$

$$ - 1 \le 2\sin \left( {x - {\pi  \over 3}} \right) + 1 \le 3$$

$$\therefore$$ $$f\left( x \right) \in \left[ { - 1,3} \right] = S$$

</details>

---

### Q320. (JEE MAIN 2004 · easy)

The domain of the function

$$f\left( x \right) = {{{{\sin }^{ - 1}}\left( {x - 3} \right)} \over {\sqrt {9 - {x^2}} }}$$

A. [1, 2]
B. [2, 3)
C. [1, 2)
D. [2, 3]

**Answer:** B

<details><summary>Solution</summary>

$$f\left( x \right) = {{{{\sin }^{ - 1}}\left( {x - 3} \right)} \over {\sqrt {9 - {x^2}} }}$$ is defined

if $$(i)$$ $$\,\,\, - 1 \le x - 3 \le 1 \Rightarrow 2 \le x \le 4$$

and $$(ii)$$ $$9 - {x^2} > 0 \Rightarrow  - 3 < x < 3$$

Taking common solution of $$\left( i \right)$$ and $$\left( {ii} \right),$$

we get $$2 \le x < 3$$

$$\therefore$$ Domain $$ = \left[ {2,\left. 3 \right)} \right.$$

</details>

---

### Q321. (JEE MAIN 2003 · medium)

A function $$f$$ from the set of natural numbers to integers defined by
$$$f\left( n \right) = \left\{ {\matrix{
   {{{n - 1} \over 2},\,when\,n\,is\,odd}  \cr 
   { - {n \over 2},\,when\,n\,is\,even}  \cr 

 } } \right.$$$
is

A. neither one -one  nor onto
B. one-one but not onto
C. onto but not one-one
D. one-one and onto both

**Answer:** D

<details><summary>Solution</summary>

We have $$f:N \to I$$

If $$x$$ and $$y$$ are two even natural numbers, 

then  $$f\left( x \right) = f\left( y \right) \Rightarrow {{ - x} \over 2} = {{ - y} \over 2} \Rightarrow x = y$$

Again if $$x$$ and $$y$$ are two odd natural numbers then 

$$f\left( x \right) = f\left( y \right) \Rightarrow {{x - 1} \over 2} = {{y - 1} \over 2} \Rightarrow x = y$$

$$\therefore$$ $$f$$ is onto. 

Also each negative integer is an image of even natural number and each positive integer is an image of odd natural number. 

$$\therefore$$ $$f$$ is onto. 

Hence $$f$$ is one one and onto both.

</details>

---

### Q322. (JEE MAIN 2003 · easy)

If $$f:R \to R$$ satisfies $$f$$(x + y) = $$f$$(x) + $$f$$(y), for all x, y $$ \in $$ R and $$f$$(1) = 7, then $$\sum\limits_{r = 1}^n {f\left( r \right)} $$ is

A. $${{7n\left( {n + 1} \right)} \over 2}$$
B. $${{7n} \over 2}$$
C. $${{7\left( {n + 1} \right)} \over 2}$$
D. $$7n + \left( {n + 1} \right)$$

**Answer:** A

<details><summary>Solution</summary>

$$f\left( {x + y} \right) = f\left( x \right) + f\left( y \right).$$

Function should be $$f(x)=mx$$ 

$$f\left( 1 \right) = 7;$$ 

$$\therefore$$  $$m=7,$$ $$f\left( x \right) = 7x$$

$$\sum\limits_{r = 1}^n {f\left( r \right)}  = 7\sum\limits_1^n {r = {{7n\left( {n + 1} \right)} \over 2}} $$

</details>

---

### Q323. (JEE MAIN 2003 · easy)

The function $$f\left( x \right)$$ $$ = \log \left( {x + \sqrt {{x^2} + 1} } \right)$$, is

A. neither an even nor an odd function
B. an even function
C. an odd function
D. a periodic function

**Answer:** C

<details><summary>Solution</summary>

$$f\left( x \right) = \log \left( {x + \sqrt {{x^2} + 1} } \right)$$

$$f\left( { - x} \right) = \log \left\{ { - x + \sqrt {{x^2} + 1} } \right\}$$

$$ = \log \left\{ {{{ - {x^2} + {x^2} + 1} \over {x + \sqrt {{x^2} + 1} }}} \right\}$$

$$ =  - \log \left( {x + \sqrt {{x^2} + 1} } \right) =  - f\left( x \right)$$

$$ \Rightarrow f\left( x \right)\,\,\,\,$$ is an odd function.

</details>

---

### Q324. (JEE MAIN 2003 · easy)

Domain of definition of the function f(x) = $${3 \over {4 - {x^2}}}$$ + $${\log _{10}}\left( {{x^3} - x} \right)$$, is

A. (-1, 0)$$ \cup $$(1, 2)$$ \cup $$(2, $$\infty $$)
B. (1, 2)
C. (-1, 0) $$ \cup $$ (1, 2)
D. (1, 2)$$ \cup $$(2, $$\infty $$)

**Answer:** A

<details><summary>Solution</summary>

$$f\left( x \right) = {3 \over {4 - {x^2}}} + {\log _{10}}\left( {{x^3} - x} \right)$$ 

$$4 - {x^2} \ne 0;\,\,\,{x^3} - x > 0;$$

$$x \ne  \pm \sqrt 4 $$ and $$ - 1 < x < 0$$

or $$\,\,\,1 < x < \infty $$

![](https://imagex.cdn.examgoal.net/560wctTK9mXdOqgCg/jSWBVmaarnrZvUWoRbvIPv12TxTXk/1TxpzLAMqK8aOsHjCdpjZV/image.png)

$$\therefore$$ $$D = \left( { - 1,0} \right) \cup \left( {1,\infty } \right) - \left\{ {\sqrt 4 } \right\}$$

$$D = \left( { - 1,0} \right) \cup \left( {1,2} \right) \cup \left( {2,\infty } \right).$$

</details>

---

### Q325. (JEE MAIN 2002 · easy)

The period of $${\sin ^2}\theta $$ is

A. $${\pi ^2}$$
B. $$\pi $$
C. $$2\pi $$
D. $$\pi /2$$

**Answer:** B

<details><summary>Solution</summary>

The period of $${\sin ^2}\theta $$ is = $$\pi $$

**Note :**

(1) When $$n$$ is odd then the period of $${\sin ^n}\theta $$, $${\cos ^n}\theta $$, $${\csc ^n}\theta $$, $${\sec ^n}\theta $$ = $$2\pi $$

(2) When $$n$$ is even then the period of $${\sin ^n}\theta $$, $${\cos ^n}\theta $$, $${\csc ^n}\theta $$, $${\sec ^n}\theta $$ = $$\pi $$

(3) When $$n$$ is even/odd then the period of $${\tan ^n}\theta $$, $${\cot ^n}\theta $$ = $$\pi $$

(3) When $$n$$ is even/odd then the period of $$\left| {{{\sin }^n}\theta } \right|$$, $$\left| {{{\cos }^n}\theta } \right|$$, $$\left| {{{\csc }^n}\theta } \right|$$, $$\left| {{{\sec }^n}\theta } \right|$$, $$\left| {{{\tan }^n}\theta } \right|$$, $$\left| {{{\cot }^n}\theta } \right|$$ = $$\pi $$

</details>

---

### Q326. (JEE MAIN 2002 · medium)

Which one is not periodic?

A. $$\left| {\sin 3x} \right| + {\sin ^2}x$$
B. $$\cos \sqrt x  + {\cos ^2}x$$
C. $$\cos \,4x + {\tan ^2}x$$
D. $$cos\,2x + \sin x$$

**Answer:** B

<details><summary>Solution</summary>

$$\sqrt x $$ is non periodic function and $$\cos \left( {something} \right)$$ is a periodic function so here in $$\cos \sqrt x $$ $$ \to $$ inside periodic function there is non periodic function which always produce non periodic function.

$${{{\cos }^2}x}$$ is a periodic function with period $$\pi $$

**Note :**

(1) When $$n$$ is odd then the period of $${\sin ^n}\theta $$, $${\cos ^n}\theta $$, $${\csc ^n}\theta $$, $${\sec ^n}\theta $$ = $$2\pi $$

(2) When $$n$$ is even then the period of $${\sin ^n}\theta $$, $${\cos ^n}\theta $$, $${\csc ^n}\theta $$, $${\sec ^n}\theta $$ = $$\pi $$

(3) When $$n$$ is even/odd then the period of $${\tan ^n}\theta $$, $${\cot ^n}\theta $$ = $$\pi $$

(3) When $$n$$ is even/odd then the period of $$\left| {{{\sin }^n}\theta } \right|$$, $$\left| {{{\cos }^n}\theta } \right|$$, $$\left| {{{\csc }^n}\theta } \right|$$, $$\left| {{{\sec }^n}\theta } \right|$$, $$\left| {{{\tan }^n}\theta } \right|$$, $$\left| {{{\cot }^n}\theta } \right|$$ = $$\pi $$

$$\cos \sqrt x  + {\cos ^2}x$$  = non periodic function + periodic function = non periodic function

</details>

---

### Q327. (JEE MAIN 2002 · easy)

The domain of $${\sin ^{ - 1}}\left[ {{{\log }_3}\left( {{x \over 3}} \right)} \right]$$ is

A. [1, 9]
B. [-1, 9]
C. [9, 1]
D. [-9, -1]

**Answer:** A

<details><summary>Solution</summary>

$$f\left( x \right) = {\sin ^{ - 1}}\left( {{{\log }_3}\left( {{x \over 3}} \right)} \right)$$ exists

if $$\,\,\,\, - 1 \le {\log _3}\left( {{x \over 3}} \right) \le 1$$

$$ \Leftrightarrow {3^{ - 1}} \le {x \over 3} \le {3^1}$$

$$ \Leftrightarrow 1 \le x \le 9$$

or $$\,\,\,\,x \in \left[ {1,9} \right]$$

</details>

---
